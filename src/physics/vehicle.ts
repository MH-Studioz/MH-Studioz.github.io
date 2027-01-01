import { Vector3 } from 'three';
import { CAR_CLASSES, type CarConfig } from '../garage/carConfig';
import type { TrackData, TrackSample } from '../tracks/types';
import {
  inRangeWrap,
  lateralOffset,
  nearestSampleIndex,
  pitSpan,
  sampleAtU,
  surfaceHeight,
  trackSurfaceHeight,
  wrapU,
} from '../tracks/trackMath';
import { computeAero, type AeroState } from './aero';
import { planarSteerAngle, planarSteerInputFor, planarSurface, stepPlanarAxles } from './planarModel';
import { clampFrictionCircle, suspensionForce } from './raycastVehicle';
import type { AssistSettings, SimSettings } from './settings';
import {
  COMPOUNDS,
  createTyreSet,
  loadSensitivity,
  reMount,
  tyreGrip,
  updateTyre,
  type CompoundId,
  type TyreState,
} from './tyres';

const GRAVITY = 9.81;
const PIT_LIMIT = 80 / 3.6;

/**
 * Suspension geometry. The car runs on four raycast springs exactly as
 * `btRaycastVehicle` does; the only difference is that the ray is cast against
 * the circuit surface instead of a triangle mesh.
 */
const WHEEL_REST_LENGTH = 0.2;
const WHEEL_TRAVEL = 0.11;
const STATIC_COMPRESSION = 0.062;
/** Spring rate in Bullet's per-chassis-mass units: mass*g/4 per corner. */
const SPRING_UNITS = GRAVITY / (4 * STATIC_COMPRESSION);
const WHEEL_INERTIA = 1.6;

/** Peak slip values of the tyre, radians and ratio. */
const PEAK_SLIP_ANGLE = 0.115;
const PEAK_SLIP_RATIO = 0.105;
/**
 * Visible body attitude. The chassis leans by at most these angles, reached as
 * the smoothed acceleration approaches the reference value: 0.055 rad is 3.2°
 * of dive and 0.05 rad is 2.9° of roll, which reads clearly in the chase cam
 * without tipping the wheels off the road.
 */
// The front wing sits ~9 cm off the road, so anything past ~2.5 degrees of dive
// pushes it through the tarmac. This lands the wing on the surface at full
// braking: readable, and the limit before it looks broken.
const PITCH_GAIN = 0.04;
const PITCH_REF = 22;
const ROLL_GAIN = 0.09;
const ROLL_REF = 17;

export interface DriverInput {
  throttle: number;
  brake: number;
  steer: number;
  shiftUp?: boolean;
  shiftDown?: boolean;
  /** Select reverse instead of drive. Used by the AI to back out of trouble. */
  reverse?: boolean;
}

export interface VehicleDamage {
  wingFL: number;
  wingFR: number;
  floor: number;
  suspension: number;
}

export interface VehicleTelemetry {
  speedKmh: number;
  gear: number;
  rpm: number;
  throttle: number;
  brake: number;
  drsOpen: boolean;
  drsAvailable: boolean;
  drsEquipped: boolean;
  ersEquipped: boolean;
  ers: number;
  fuel: number;
  lateral: number;
  u: number;
  inPitLane: boolean;
  pitLimiter: boolean;
  servicing: boolean;
  pitTimer: number;
  wingFL: number;
  wingFR: number;
  floor: number;
  suspension: number;
  understeer: number;
  gLat: number;
  gLong: number;
  compound: CompoundId;
  trackLimitStrikes: number;
  pendingPenalty: number;
  tyres: Array<{
    position: string;
    compound: CompoundId;
    color: string;
    life: number;
    surfaceTemp: number;
    coreTemp: number;
    load: number;
    slipAngle: number;
    locked: boolean;
  }>;
}

/** Pole position per track, found once and reused for every car. */
const GRID_ANCHOR = new WeakMap<TrackData, number>();

/**
 * Which lap fraction pole sits on. Normally just behind the line, but on the
 * circuits whose polygon starts in the middle of a bend (Monaco, Buddh) a
 * 20-car field laid out there curled through the corner with 44 degrees of
 * heading across the grid. Move the whole field back to the straightest spot
 * within 10% of the lap if the road behind the line is that bent.
 */
function gridAnchor(track: TrackData): number {
  const cached = GRID_ANCHOR.get(track);
  if (cached !== undefined) return cached;
  const n = track.samples.length;
  const ds = track.length / n;
  const span = Math.max(4, Math.round(92 / ds));
  const windowRadius = (index: number): number => {
    let minR = Infinity;
    for (let k = 0; k <= span; k++) minR = Math.min(minR, track.samples[(index - k + n) % n].radius);
    return minR;
  };
  const baseIndex = Math.round(0.992 * n) % n;
  let bestIndex = baseIndex;
  let bestR = windowRadius(baseIndex);
  if (bestR < 150) {
    // Candidates must stay behind the line, or pole starts a lap up.
    for (let i = Math.round(0.9 * n); i <= baseIndex; i++) {
      const r = windowRadius(i);
      if (r > bestR) {
        bestR = r;
        bestIndex = i;
      }
    }
  }
  const u = bestIndex / n;
  GRID_ANCHOR.set(track, u);
  return u;
}

/** Lateral offset of each grid column from the centreline, metres. */
export const GRID_LATERAL = 2.55;
/** Longitudinal gap between grid rows, metres. */
export const GRID_ROW_GAP = 8.4;

/**
 * Lap fraction and lateral offset of a grid slot. The painted boxes and the
 * physics spawn both read this, so a car always starts inside its box.
 */
export function gridSlotPlacement(track: TrackData, slot: number): { u: number; lateral: number } {
  const row = Math.floor(slot / 2);
  const lateral = slot % 2 === 0 ? -GRID_LATERAL : GRID_LATERAL;
  // Two cars per row, 8.4 m apart, with the right-hand car staggered slightly
  // forward like a real grid box. The spacing scales with short circuits so
  // karts and junior cars still fit behind the line.
  const rowGap = Math.min(0.006, GRID_ROW_GAP / Math.max(1, track.length));
  const stagger = slot % 2 === 1 ? rowGap * 0.16 : 0;
  return { u: wrapU(gridAnchor(track) - row * rowGap - stagger), lateral };
}

/**
 * Exact grid pose. `placeAt` snaps to the nearest track sample (5 m apart), so an
 * 8.4 m row gap rounded to 5 or 10 m and the stagger vanished. The leftover
 * distance is applied along the tangent, which keeps the spacing real.
 */
export function gridSlotPose(
  track: TrackData,
  slot: number,
): { u: number; lateral: number; shift: number; pos: Vector3; heading: number } {
  const { u, lateral } = gridSlotPlacement(track, slot);
  const sample = sampleAtU(track, u);
  let delta = u - sample.u;
  if (delta > 0.5) delta -= 1;
  if (delta < -0.5) delta += 1;
  const shift = delta * track.length;
  const heading = Math.atan2(sample.tangent.x, sample.tangent.z);
  const pos = sample.pos.clone().addScaledVector(sample.right, lateral);
  pos.x += Math.sin(heading) * shift;
  pos.z += Math.cos(heading) * shift;
  pos.y = surfaceHeight(sample, lateral);
  return { u: wrapU(u), lateral, shift, pos, heading };
}

interface WheelSim {
  /** Connection point in the chassis frame: x = right, z = forward. */
  localX: number;
  localZ: number;
  front: boolean;
  radius: number;
  /** Current suspension length, metres. */
  length: number;
  previousLength: number;
  lengthVelocity: number;
  /** Vertical load carried by this tyre, newtons. */
  load: number;
  /** Wheel angular speed, rad/s. */
  omega: number;
  slipAngle: number;
  /** Relaxed lateral slip: the carcass takes a distance to build side force. */
  lateralSlip: number;
  slipRatio: number;
  contact: boolean;
  groundY: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function approach(current: number, target: number, maxDelta: number): number {
  return current + clamp(target - current, -maxDelta, maxDelta);
}

/**
 * Combined-slip curve with a peak at s = 1. `s` is the length of the
 * normalised slip vector (slip ratio over peak, tan(slip angle) over peak),
 * which is how TORCS / Speed Dreams simuv2 combines longitudinal and lateral
 * slip into one friction demand.
 */
function slipCurve(s: number): number {
  if (s <= 1e-6) return 0;
  const B = 6.5;
  const C = 1.5;
  const E = 0.85;
  const x = B * s;
  const raw = Math.sin(C * Math.atan(x - E * (x - Math.atan(x))));
  const peakX = B;
  const peak = Math.sin(C * Math.atan(peakX - E * (peakX - Math.atan(peakX))));
  const normalized = Math.max(0, raw / Math.max(1e-6, peak));
  // Past the peak a real tyre keeps shedding force. The bare curve still held
  // ~90% of peak grip at three times peak slip, so a car sliding at any angle
  // kept cornering as if nothing had happened. This falloff gives the slide a
  // real cost and lets the front wash out when a corner is over-driven. It is
  // clamped at 4x slip: a fully spinning or locked tyre still carries roughly
  // 40% of peak force, and without that floor a standing start would never
  // hook up because the wheel could spin up faster than the car moved.
  return normalized * (s <= 1 ? 1 : Math.pow(Math.min(s, 4), -0.42));
}

/**
 * Wheeled car on the track surface.
 *
 * The chassis is driven by four suspensions raycast onto the circuit
 * (Bullet's `btRaycastVehicle`, ported in `raycastVehicle.ts`) and by a
 * per-wheel slip model that TORCS and Speed Dreams use in simuv2: each wheel
 * has its own angular speed, so wheelspin and brake lockups are simulated
 * rather than scripted.
 */
export class RaceCar {
  readonly track: TrackData;
  readonly config: CarConfig;
  readonly assists: AssistSettings;
  readonly sim: SimSettings;
  /** Track water under this car, 0..1. The session updates it as the track dries. */
  wetness: number;
  /** Experimental planar handling model, selected with `?physics=v3`. */
  readonly planar: boolean;
  /** Excess drive ratio from the planar model, 0..1. */
  planarSpin = 0;
  /** Body slip the planar axles last measured, radians. */
  planarSlip = 0;
  /** Axle slip angles the planar model last measured, radians. */
  planarFrontSlip = 0;
  planarRearSlip = 0;

  pos = new Vector3();
  heading = 0;
  /** Body velocity in the car frame: vx forward, vy to the right. */
  vx = 0;
  vy = 0;
  yawRate = 0;
  index = 0;
  u = 0;
  lateral = 0;
  speed = 0;
  gear = 1;
  rpm = 4200;
  throttle = 0;
  brake = 0;
  steerInput = 0;
  steerAngle = 0;
  ax = 0;
  ay = 0;

  wheels: TyreState[];
  ambient = 26;

  fuel = 100; // litres
  ers = 1;
  drsAllowed = false;
  drsOpen = false;
  dirtyAir = 0;
  inPitLane = false;
  /** Set only after joining the lane at the pit entry, so running wide at the
   * pit exit does not count as a pit lap. */
  pitArmed = false;
  pitLimiter = false;
  servicing = false;
  pitTimer = 0;
  /** Bridges a one-frame lane-projection drop at the start/finish line. */
  pitGrace = 0;
  pitCompound: CompoundId;
  pitCount = 0;
  stintCompounds: CompoundId[];

  damage: VehicleDamage = { wingFL: 1, wingFR: 1, floor: 1, suspension: 0 };
  offTrack = false;
  onKerb = false;
  trackLimitStrikes = 0;
  pendingPenalty = 0;
  impactPulse = 0;
  lastImpactSpeed = 0;

  /** Body pitch from weight transfer: positive = nose down, radians. */
  bodyPitch = 0;
  /** Body roll from lateral transfer: positive = right-hand side lifts. */
  bodyRoll = 0;

  private input: DriverInput = { throttle: 0, brake: 0, steer: 0 };
  private shiftCooldown = 0;
  /** Time left before an automatic downshift may undo a wheelspin upshift. */
  private upshiftHold = 0;
  private impactCooldown = 0;
  private offTimer = 0;
  private limitCooldown = 0;
  private servicedThisStop = false;
  private aeroState: AeroState = { cla: 0, cda: 0, drag: 0, downforce: 0, drsEffect: 0 };
  private gLatSmoothed = 0;
  private gLongSmoothed = 0;
  /** Suspension-filtered load transfer, m/s². */
  private transferAy = 0;
  private transferAx = 0;
  private steerCommand = 0;
  private rigidWheels: WheelSim[] = [];
  /** Mean tyre friction available, refreshed every substep. */
  private muLat = 1.5;
  /** Lock available at the current speed, radians. Refreshed every substep. */
  private steerLimit = 0.2;

  constructor(track: TrackData, config: CarConfig, assists: AssistSettings, sim: SimSettings, wetness = 0) {
    this.track = track;
    this.config = config;
    this.assists = assists;
    this.sim = sim;
    this.wetness = Math.max(0, Math.min(1, wetness));
    this.planar = sim.physicsModel === 'v3';
    this.ambient = track.night ? 19 : this.wetness > 0 ? 14 : 27;
    this.wheels = createTyreSet(config.livery.compound, this.ambient);
    this.pitCompound = config.livery.compound;
    this.stintCompounds = [config.livery.compound];
    this.fuel = sim.fuel ? this.spec.fuelCapacity : this.spec.fuelCapacity * 0.45;
    this.buildWheels();
    this.placeAt(0.982, -2.2, 0);
  }

  get speedKmh(): number {
    return Math.abs(this.vx) * 3.6;
  }

  private get spec() {
    return CAR_CLASSES[this.config.carClass];
  }

  get mass(): number {
    return this.spec.mass + this.fuel * this.spec.fuelDensity;
  }

  get collisionHalfLength(): number {
    return this.spec.collisionHalfLength;
  }

  get collisionHalfWidth(): number {
    return this.spec.collisionHalfWidth;
  }

  get collisionCenterZ(): number {
    return this.spec.collisionCenterZ;
  }

  get carCategory() {
    return this.spec.category;
  }

  private buildWheels(): void {
    const spec = this.spec;
    const halfTrack = spec.trackWidth / 2;
    const halfBase = spec.wheelbase / 2;
    this.rigidWheels = [
      { localX: -halfTrack, localZ: halfBase, front: true },
      { localX: halfTrack, localZ: halfBase, front: true },
      { localX: -halfTrack, localZ: -halfBase, front: false },
      { localX: halfTrack, localZ: -halfBase, front: false },
    ].map((w) => ({
      ...w,
      radius: spec.wheelRadius,
      // Start at the static settlement, not at full droop. Starting fully
      // extended made the first substep see a 6 cm jump in length, and the
      // damper answered with a ~45 kN load spike through every tyre.
      length: WHEEL_REST_LENGTH - STATIC_COMPRESSION,
      previousLength: WHEEL_REST_LENGTH - STATIC_COMPRESSION,
      lengthVelocity: 0,
      load: 0,
      omega: 0,
      slipAngle: 0,
      lateralSlip: 0,
      slipRatio: 0,
      contact: true,
      groundY: 0,
    }));
  }

  /** Re-seat the car on the nearest sample after a contact resolution. */
  refreshTrackPose(): void {
    const sample = this.track.samples[nearestSampleIndex(this.track, this.pos.x, this.pos.z, this.index)];
    this.index = sample.index;
    this.u = sample.u;
    this.lateral = lateralOffset(sample, this.pos.x, this.pos.z);
    this.pos.y = trackSurfaceHeight(this.track, this.pos.x, this.pos.z, this.index);
    this.offTrack = !this.inPitLane && Math.abs(this.lateral) > sample.width / 2 + 0.35;
  }

  get sample(): TrackSample {
    return this.track.samples[this.index];
  }

  /**
   * Nearest point on the pit lane and the track sample it was built from.
   *
   * The global nearest-sample search can pick a different part of the circuit
   * that happens to run close to the lane (COTA's final corner sits beside the
   * pit straight). Projecting there flips the lateral sign, drops the car out
   * of the pit lane and lets the barrier stop it before the exit. While a car
   * is on the lane, its position must be measured against the lane instead.
   */
  private pitLaneProjection(): { sample: TrackSample; distance: number } | null {
    const lane = this.track.pitLane;
    if (lane.length < 2) return null;
    // Distance to the nearest lane *segment*, not the nearest point: the lane
    // points sit 5-7 m apart on the longer circuits, so a car driving exactly
    // down the middle of the lane can be several metres from the closest point
    // and would be judged to have left it.
    let best = 0;
    let bestT = 0;
    let bestD = Infinity;
    for (let i = 0; i < lane.length - 1; i++) {
      const ax = lane[i].x;
      const az = lane[i].z;
      const ex = lane[i + 1].x - ax;
      const ez = lane[i + 1].z - az;
      const len2 = ex * ex + ez * ez;
      const t = len2 > 0 ? clamp(((this.pos.x - ax) * ex + (this.pos.z - az) * ez) / len2, 0, 1) : 0;
      const dx = this.pos.x - (ax + ex * t);
      const dz = this.pos.z - (az + ez * t);
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
        bestT = t;
      }
    }
    const f = (best + bestT) / (lane.length - 1);
    const span = pitSpan(this.track.pitEntryU, this.track.pitExitU);
    const u = wrapU(this.track.pitEntryU + f * span);
    return { sample: sampleAtU(this.track, u), distance: Math.sqrt(bestD) };
  }

  setInput(input: DriverInput): void {
    // A NaN from an AI controller or a modded input source used to propagate
    // through steering, yaw and position within two substeps, leaving a car
    // that could never be recovered. Sanitise at the boundary instead.
    const finite = (value: number | undefined): number =>
      typeof value === 'number' && Number.isFinite(value) ? value : 0;
    this.input = {
      throttle: clamp(finite(input.throttle), 0, 1),
      brake: clamp(finite(input.brake), 0, 1),
      steer: clamp(finite(input.steer), -1, 1),
      shiftUp: Boolean(input.shiftUp),
      shiftDown: Boolean(input.shiftDown),
      reverse: Boolean(input.reverse),
    };
  }

  setDirtyAir(amount: number): void {
    this.dirtyAir = clamp(amount, 0, 1);
  }

  placeAt(u: number, lateral: number, speed: number): void {
    const sample = sampleAtU(this.track, u);
    this.index = sample.index;
    this.u = sample.u;
    this.pos.set(
      sample.pos.x + sample.right.x * lateral,
      surfaceHeight(sample, lateral),
      sample.pos.z + sample.right.z * lateral,
    );
    this.heading = Math.atan2(sample.tangent.x, sample.tangent.z);
    this.vx = speed;
    this.vy = 0;
    this.yawRate = 0;
    this.bodyPitch = 0;
    this.bodyRoll = 0;
    this.transferAy = 0;
    this.transferAx = 0;
    this.gear = Math.min(
      this.spec.gearRatios.length,
      speed > 55 ? 5 : speed > 35 ? 4 : speed > 20 ? 3 : speed > 8 ? 2 : 1,
    );
    this.lateral = lateral;
    this.steerInput = 0;
    this.steerAngle = 0;
    this.steerCommand = 0;
    this.throttle = 0;
    this.brake = 0;
    this.input = { throttle: 0, brake: 0, steer: 0 };
    for (const wheel of this.rigidWheels) {
      wheel.omega = speed / Math.max(0.05, wheel.radius);
      wheel.slipAngle = 0;
      wheel.lateralSlip = 0;
      wheel.slipRatio = 0;
      wheel.load = 0;
      // Re-seat the suspension at its static length so the first step after a
      // grid placement or a reset does not fire a damper load spike.
      wheel.length = WHEEL_REST_LENGTH - STATIC_COMPRESSION;
      wheel.previousLength = wheel.length;
      wheel.lengthVelocity = 0;
    }
    // Clear the filtered acceleration state: a stale ay from before a reset
    // fed straight into weight transfer and kicked the car sideways.
    this.ax = 0;
    this.ay = 0;
    this.gLatSmoothed = 0;
    this.gLongSmoothed = 0;
    this.planarSpin = 0;
    this.planarSlip = 0;
    this.planarFrontSlip = 0;
    this.planarRearSlip = 0;
    this.impactPulse = 0;
  }

  placeOnGrid(slot: number): void {
    const pose = gridSlotPose(this.track, slot);
    this.placeAt(pose.u, pose.lateral, 0);
    this.pos.copy(pose.pos);
    this.heading = pose.heading;
    this.u = pose.u;
    this.throttle = 0;
    this.brake = 0;
    this.input = { throttle: 0, brake: 0, steer: 0 };
  }

  /** Recover the car onto the racing surface after a spin or a gravel trap. */
  resetToTrack(): void {
    this.placeAt(this.u, 0, 0);
    this.vx = 0;
    this.vy = 0;
    this.yawRate = 0;
    this.steerCommand = 0;
    this.steerAngle = 0;
    this.gear = 1;
    this.throttle = 0;
    this.brake = 0;
  }

  resetSession(compound: CompoundId = this.config.livery.compound): void {
    this.wheels = createTyreSet(compound, this.ambient);
    this.fuel = this.sim.fuel ? this.spec.fuelCapacity : this.spec.fuelCapacity * 0.45;
    this.ers = 1;
    this.damage = { wingFL: 1, wingFR: 1, floor: 1, suspension: 0 };
    this.trackLimitStrikes = 0;
    this.pendingPenalty = 0;
    this.pitCount = 0;
    this.stintCompounds = [compound];
    this.pitCompound = compound;
    this.u = 0.982;
    this.lateral = 0;
    this.vx = 0;
    this.vy = 0;
    this.yawRate = 0;
    this.steerCommand = 0;
    this.steerAngle = 0;
    this.buildWheels();
  }

  private damageScale(): number {
    if (this.sim.damage === 'full') return 1;
    if (this.sim.damage === 'reduced') return 0.55;
    return 0; // visual / off do not change the physics
  }

  update(dt: number): void {
    // A zero, negative or NaN step divides the load model by zero downstream.
    if (!Number.isFinite(dt) || dt <= 0) return;
    this.shiftCooldown = Math.max(0, this.shiftCooldown - dt);
    this.upshiftHold = Math.max(0, this.upshiftHold - dt);
    this.impactCooldown = Math.max(0, this.impactCooldown - dt);
    this.limitCooldown = Math.max(0, this.limitCooldown - dt);

    if (this.servicing) {
      this.vx = Math.max(0, this.vx - dt * 14);
      this.vy *= 0.5;
      this.yawRate *= 0.5;
      this.pitTimer -= dt;
      this.lateral = lateralOffset(this.sample, this.pos.x, this.pos.z);
      this.pos.y = trackSurfaceHeight(this.track, this.pos.x, this.pos.z, this.index);
      this.speed = this.vx;
      if (this.pitTimer <= 0) this.completePitStop();
      return;
    }

    if (this.servicedThisStop && !this.inPitLane) this.servicedThisStop = false;

    const laneProjection = this.pitLaneProjection();
    let sample =
      this.inPitLane && laneProjection
        ? laneProjection.sample
        : this.track.samples[nearestSampleIndex(this.track, this.pos.x, this.pos.z, this.index)];
    this.index = sample.index;
    this.u = sample.u;
    let lateral = lateralOffset(sample, this.pos.x, this.pos.z);
    const speedAbs = Math.abs(this.vx);
    if (this.planar) {
      // The planar model rolls its wheels with the road: it has no per-wheel
      // spin state of its own, but the gearbox and rev counter still need one.
      for (const wheel of this.rigidWheels) wheel.omega = this.vx / Math.max(0.05, wheel.radius);
    }

    // ------- driver inputs, braking assist --------------------------------
    // A keyboard is already an on/off switch; a long ramp on top of it made the
    // car feel late. 18/s reaches full throttle in 55 ms and 16/s reaches full
    // brake in 62 ms, quick enough to feel connected without a step.
    this.throttle = approach(this.throttle, this.input.throttle, dt * 18);
    this.brake = approach(this.brake, this.input.brake, dt * 16);

    if (this.assists.brakingAssist !== 'off' && speedAbs > 4) {
      const count = this.track.samples.length;
      const ds = this.track.length / count;
      const strength = this.assists.brakingAssist === 'high' ? 1 : 0.6;
      // Ask the same question a driver asks: "given the corner ahead, how fast
      // may I be *now*?". Walk the braking curve of every point inside the
      // stopping distance rather than comparing against one lookahead point.
      const usable = Math.max(6, this.brakeAccel * 0.55);
      const horizon = Math.min(
        count - 2,
        Math.max(6, Math.round((20 + (speedAbs * speedAbs) / (2 * usable)) / ds)),
      );
      let allowedNow = Infinity;
      for (let k = 3; k <= horizon; k += 2) {
        const target = this.track.racingLine.targetSpeed[(this.index + k) % count];
        const limit = Math.sqrt(target * target + 2 * usable * (k * ds));
        if (limit < allowedNow) allowedNow = limit;
      }
      const excess = speedAbs - allowedNow;
      if (excess > 0.4) {
        const auto = clamp(excess / 6, 0, 1) * strength;
        if (auto > this.brake) this.brake = approach(this.brake, auto, dt * 11);
        this.throttle = Math.min(this.throttle, 1 - auto * 0.95);
      }
    }

    // Keyboard steering is binary, so ramp the command at speed instead of
    // applying full lock in a single physics step.
    const mechanicalSteer = (0.38 * this.spec.steerScale) / (1 + speedAbs * 0.045) + 0.05;
    const availableLat = this.muLat * (GRAVITY + this.aeroState.downforce / this.mass);
    // muLat already carries the downforce multiplier, so the planar grip angle
    // must not apply it a second time: doing so asked for ~38% more lock than
    // the tyres had, and the front sat past peak slip all the way round.
    const planarLat = this.muLat * GRAVITY;
    const gripSteerLimit = Math.atan((availableLat * this.spec.wheelbase) / Math.max(1, this.vx * this.vx));
    const planarSteerLimit = Math.atan((planarLat * this.spec.wheelbase) / Math.max(1, this.vx * this.vx));
    // The lock must reach *past* the grip limit: asking for more than the front
    // tyres can hold is what makes a car understeer. Clamping the wheel to the
    // grip angle meant the front tyres could never exceed peak slip, so every
    // corner could be taken flat with the wheel held at full lock. The ceiling
    // still stops a keyboard from asking for many times peak slip at 300 km/h.
    const maxSteer = Math.min(mechanicalSteer, Math.max(0.055, gripSteerLimit * 1.8 + 0.03));
    // The AI normalises its steering command by this. In planar mode the real
    // lock is the grip angle (plus the full-lock past-grip tail), not the
    // sim's deliberately over-large 1.8x, so report that instead.
    this.steerLimit = this.planar
      ? Math.min(mechanicalSteer, planarSteerLimit)
      : maxSteer;
    // Quick rack: full stick in ~85 ms at any speed. The old 5.4/s ramp took
    // 185 ms and read as a heavy, disconnected wheel.
    const steerRate = 12 - Math.min(4, speedAbs * 0.02);
    this.steerCommand = approach(this.steerCommand, this.input.steer, dt * steerRate);
    // The planar model stops the wheel at the grip angle, so all of the travel
    // is usable; the sim deliberately asks past it so the front can wash out.
    const targetSteer = this.planar
      ? planarSteerAngle({
          input: this.steerCommand,
          speed: speedAbs,
          mechanical: mechanicalSteer,
          lateralAccel: planarLat,
          wheelbase: this.spec.wheelbase,
        })
      : this.steerCommand * maxSteer;
    this.steerAngle = approach(this.steerAngle, targetSteer, dt * 14);
    if (this.damage.suspension > 0.01) {
      this.steerAngle += Math.sin(this.u * 200) * 0.006 * this.damage.suspension * this.damageScale();
    }

    // Pit lane / limiter ---------------------------------------------------
    const pitZone = inRangeWrap(sample.u, this.track.pitEntryU, this.track.pitExitU);
    const laneDistance = laneProjection?.distance ?? Infinity;
    // Stay on the lane until the car is off its surface. The drawn lane is
    // 9 m wide, so 3.2 m from its centre keeps a wobbling car inside it through
    // the merge while a car that has driven away is no longer on a pit lap.
    const inLane = laneDistance < 3.2;
    const onPitSide = lateral * this.track.pitSide > this.track.width / 2 + 1.6;
    const pitApproach = inRangeWrap(
      sample.u,
      this.track.pitEntryU,
      Math.min(0.998, this.track.pitBoxU + 0.004),
    );
    // Only a car that joins the lane between the entry line and the box is on a
    // pit lap. A car running wide at the pit exit is on the run-off: without
    // this it was swallowed by the limiter and could not rejoin.
    if (onPitSide && pitApproach) this.pitArmed = true;
    if (!inLane || !pitZone) this.pitArmed = false;
    this.inPitLane = this.track.pitLane.length > 1 && pitZone && inLane && this.pitArmed;
    this.pitLimiter = this.inPitLane;
    if (this.inPitLane) this.pitGrace = 0.5;
    this.pitGrace = Math.max(0, this.pitGrace - dt);
    if (this.inPitLane && this.vx > PIT_LIMIT) {
      this.vx = Math.max(PIT_LIMIT, this.vx - 16 * dt);
    }
    // A car that is on a pit lap is inside the pit-side barrier gap. If the
    // lane projection loses it for a single frame at the start/finish line,
    // the global nearest sample can be a different section on the far side of
    // the track; clamping to that barrier teleports it across the circuit.
    const onPitLap = (this.pitArmed && pitZone) || this.pitGrace > 0;

    // ------- aero / DRS ---------------------------------------------------
    if (!this.spec.drs || !this.drsAllowed || speedAbs < 62 || this.brake > 0.25) this.drsOpen = false;
    else this.drsOpen = true;

    const avgWing = (this.damage.wingFL + this.damage.wingFR) / 2;
    this.aeroState = computeAero(
      {
        aeroPackage: this.config.livery.aero,
        carClass: this.config.carClass,
        frontWingAngle: this.config.setup.frontWingAngle,
        rearWingAngle: this.config.setup.rearWingAngle,
        rideHeight: this.config.setup.rideHeight,
      },
      speedAbs,
      this.drsOpen,
      this.dirtyAir,
      1 - this.damage.floor,
      (1 - avgWing) * 0.6,
      this.aeroState,
    );

    // ------- surfaces and grip -------------------------------------------
    // Read through the TrackData bridge so the apex, kerb, wetness, gradient
    // and banking all come from the circuit rather than a flat test plane.
    const surface = planarSurface(this.track, sample, {
      wetness: this.wetness,
      offTrack: this.offTrack,
      onKerb: this.onKerb,
    });
    const gravel = this.track.surface === 'gravel';
    const surfaceGrip = surface.grip;
    const mechGrip = (1 + (this.config.setup.suspensionStiffness - 50) * 0.00055) * this.spec.grip;
    const wingPenalty = 1 - (1 - avgWing) * 0.3 * this.damageScale();
    const susPenalty = 1 - this.damage.suspension * 0.16 * this.damageScale();

    // ------- chassis frame and suspension ---------------------------------
    const h = this.heading;
    const fxDir = { x: Math.sin(h), z: Math.cos(h) };
    const rgDir = { x: Math.cos(h), z: -Math.sin(h) };
    const worldX = fxDir.x * this.vx + rgDir.x * this.vy;
    const worldZ = fxDir.z * this.vx + rgDir.z * this.vy;

    const mass = this.mass;
    const spec = this.spec;
    const bodyOffset = spec.wheelRadius + WHEEL_REST_LENGTH - STATIC_COMPRESSION;
    const springUnits = SPRING_UNITS * (0.85 + this.config.setup.suspensionStiffness * 0.003);
    const maxSuspensionForce = mass * GRAVITY * 2.6;

    // ------- where the road sits under each wheel -------------------------
    // The chassis rides on its four contact patches, not on the centre line.
    // Sampling only the centre left the body level while the road pitched, so
    // on any gradient the lower axle carried the whole car (at 200 km/h the
    // rears were down to 306 N each) and the car lost half its grip on hills.
    for (let i = 0; i < 4; i++) {
      const wheel = this.rigidWheels[i];
      const wx = this.pos.x + wheel.localZ * fxDir.x + wheel.localX * rgDir.x;
      const wz = this.pos.z + wheel.localZ * fxDir.z + wheel.localX * rgDir.z;
      wheel.groundY = trackSurfaceHeight(this.track, wx, wz, this.index, 16);
    }
    const frontGround = (this.rigidWheels[0].groundY + this.rigidWheels[1].groundY) / 2;
    const rearGround = (this.rigidWheels[2].groundY + this.rigidWheels[3].groundY) / 2;
    const leftGround = (this.rigidWheels[0].groundY + this.rigidWheels[2].groundY) / 2;
    const rightGround = (this.rigidWheels[1].groundY + this.rigidWheels[3].groundY) / 2;
    this.pos.y = (frontGround + rearGround) / 2;
    const bodyY = this.pos.y + bodyOffset;
    // A rigid chassis sits parallel to the ground under it. Without these
    // slopes the body stayed level while the road was banked or cross-sloped,
    // so one side compressed to the bump stop and the other lifted off: near a
    // barrier the car balanced on two tyres and the driven axle lost all load.
    const rollSlope = clamp((rightGround - leftGround) / Math.max(0.8, spec.trackWidth), -0.5, 0.5);
    const pitchSlope = clamp((frontGround - rearGround) / Math.max(1, spec.wheelbase), -0.5, 0.5);

    // ------- corner loads: springs plus weight transfer -------------------
    // A car with no load transfer has the same grip on all four corners, which
    // is why it cornered like it was on rails and then washed out all at once.
    // The transfer takes a few tens of milliseconds to build as the springs and
    // dampers take up the roll couple, so it is filtered rather than applied
    // instantly, and it uses each car's real centre-of-gravity height instead
    // of one height shared by a kart and a stock car.
    const transferTime = 0.055;
    this.transferAy += (clamp(this.ay, -60, 60) - this.transferAy) * Math.min(1, dt / transferTime);
    this.transferAx += (clamp(this.ax, -70, 35) - this.transferAx) * Math.min(1, dt / transferTime);
    const transferLat = (mass * this.transferAy * spec.cgHeight) / spec.trackWidth;
    const transferLong = (mass * this.transferAx * spec.cgHeight) / spec.wheelbase;

    let totalFz = 0;
    for (let i = 0; i < 4; i++) {
      const wheel = this.rigidWheels[i];
      const perchY = bodyY + wheel.localX * rollSlope + wheel.localZ * pitchSlope;
      const freeLength = perchY - wheel.groundY - wheel.radius;
      wheel.previousLength = wheel.length;
      let springLoad = 0;
      if (freeLength >= WHEEL_REST_LENGTH + WHEEL_TRAVEL) {
        wheel.contact = false;
        wheel.length = WHEEL_REST_LENGTH + WHEEL_TRAVEL;
        wheel.lengthVelocity = 0;
        wheel.load = 0;
        continue;
      }
      wheel.contact = true;
      wheel.length = Math.max(WHEEL_REST_LENGTH - WHEEL_TRAVEL, freeLength);
      wheel.lengthVelocity = (wheel.length - wheel.previousLength) / Math.max(1e-4, dt);
      springLoad = suspensionForce({
        stiffness: springUnits,
        dampingCompression: 2 * Math.sqrt(springUnits) * 0.6,
        dampingRelaxation: 2 * Math.sqrt(springUnits) * 0.95,
        restLength: WHEEL_REST_LENGTH,
        length: wheel.length,
        lengthVelocity: wheel.lengthVelocity,
        chassisMass: mass,
        maxForce: maxSuspensionForce,
      });
      const lateralShare = -Math.sign(wheel.localX || 1) * transferLat * (wheel.front ? 0.55 : 0.45) * 0.5;
      const longitudinalShare = wheel.front ? -transferLong * 0.5 : transferLong * 0.5;
      // Downforce presses the tyres into the road: 45% front, 55% rear.
      const aeroShare = this.aeroState.downforce * (wheel.front ? 0.225 : 0.275);
      wheel.load = Math.max(0, springLoad + lateralShare + longitudinalShare + aeroShare);
      totalFz += wheel.load;
    }

    // ------- tyre forces --------------------------------------------------
    const tyreMu = (i: number): number => {
      const wheel = this.rigidWheels[i];
      const load = Math.max(120, wheel.load);
      const rearReserve = wheel.front ? 1 : 1.045;
      return (
        tyreGrip(this.wheels[i], this.wetness) *
        surfaceGrip *
        mechGrip *
        wingPenalty *
        susPenalty *
        rearReserve *
        loadSensitivity(load)
      );
    };

    // Drivetrain -----------------------------------------------------------
    const gearCount = spec.gearRatios.length;
    const wheelCircumference = 2 * Math.PI * spec.wheelRadius;
    // The ratio the engine is currently turning through, before any shift below.
    const rpmRatio = spec.gearRatios[this.gear - 1] * spec.finalDrive;
    // An automatic shifts on road speed, but the engine is bolted to the driven
    // wheels: wheelspin has to show on the rev counter, hit the limiter and pull
    // power. Deriving RPM from road speed let a spinning rear keep full torque.
    const roadRpm = ((speedAbs / wheelCircumference) * 60) * rpmRatio;
    const drivenOmega = spec.awd
      ? (this.rigidWheels[0].omega + this.rigidWheels[1].omega + this.rigidWheels[2].omega + this.rigidWheels[3].omega) / 4
      : (this.rigidWheels[2].omega + this.rigidWheels[3].omega) / 2;
    const drivenRpm = (Math.abs(drivenOmega) * 60 * rpmRatio) / (2 * Math.PI);
    this.rpm = clamp(Math.max(spec.idleRpm, drivenRpm), spec.idleRpm, spec.maxRpm);

    const upshiftRpm = spec.maxRpm * 0.95;
    if (this.assists.gearbox === 'manual') {
      if (this.shiftCooldown <= 0) {
        if (this.input.shiftUp && this.gear < gearCount) {
          this.gear++;
          this.shiftCooldown = 0.11;
        } else if (this.input.shiftDown && this.gear > 1) {
          this.gear--;
          this.shiftCooldown = 0.11;
        }
      }
      if (this.gear > 1 && roadRpm < spec.maxRpm * 0.32 && this.shiftCooldown <= 0) {
        this.gear--;
        this.shiftCooldown = 0.18;
      }
    } else if (this.shiftCooldown <= 0 && gearCount > 1) {
      // Upshift on road speed, or at the redline when the driven wheels are
      // spinning faster than the car is travelling. Without the second test a
      // spinning car could sit on the limiter in a gear whose road-speed
      // upshift point it could never reach, with the torque cut to 35%.
      const atLimiter = this.rpm > spec.maxRpm * 0.985;
      if (this.gear < gearCount && (roadRpm > upshiftRpm || atLimiter)) {
        this.gear++;
        this.shiftCooldown = 0.09;
        // A wheelspin upshift can happen well below the gear's road-speed
        // shift point. Let it settle before the box is allowed to change back.
        this.upshiftHold = 0.45;
      } else if (
        this.gear > 1 &&
        this.upshiftHold <= 0 &&
        roadRpm < spec.maxRpm * (spec.mass > 2000 ? 0.5 : 0.68)
      ) {
        // Refuse a downshift that would put the engine over its rev limit. The
        // stock car's tall 4-speed would otherwise drop from 2nd to 1st, have
        // its driven wheels clamped by 1st's rev limit, and hunt there forever.
        const lowerRatio = spec.gearRatios[this.gear - 2] / spec.gearRatios[this.gear - 1];
        // Downshifting must also leave the lower gear below its own shift
        // point. The 4-speed's 4th sits at 67% of the limit at 204 km/h, just
        // inside the old 68% rule, so every wheelspin upshift to 4th was
        // immediately followed by a downshift to 3rd: 220 changes a lap on
        // Monza's straights instead of the 60 or so the corners need.
        if (roadRpm * lowerRatio < spec.maxRpm * 0.78) {
          this.gear--;
          this.shiftCooldown = 0.09;
        }
      }
    }
    if (speedAbs < 1.5) this.gear = 1;

    const rpmNorm = clamp(this.rpm / spec.maxRpm, 0, 1.08);
    const torque = spec.torquePeak * (0.74 + 0.26 * Math.exp(-Math.pow((rpmNorm - 0.78) / 0.2, 2)));
    const limiter = this.rpm > spec.maxRpm * 0.988 ? 0.35 : 1;
    const deploying = spec.ers && this.ers > 0.005 && this.throttle > 0.45 && speedAbs > 18;
    const ersPower = deploying ? 165000 : 0;
    if (deploying) this.ers = Math.max(0, this.ers - dt * 0.052);
    else if (spec.ers) {
      this.ers = Math.min(1, this.ers + dt * (this.brake > 0.15 ? 0.075 : 0.018));
    } else {
      this.ers = 1;
    }

    const gearRatio = spec.gearRatios[this.gear - 1] * spec.finalDrive;
    const reversing = Boolean(this.input.reverse);
    // Force demand at the contact patch; the tyres decide how much of it the
    // car can actually use, so a first-gear launch spins the rears.
    let driveForce =
      ((torque * gearRatio * 0.9) / spec.wheelRadius) * this.throttle * limiter +
      ersPower / Math.max(15, speedAbs);
    if (reversing) driveForce = -this.throttle * mass * 3.4;
    // Traction control cuts engine torque when the driven axle spins. Clamping
    // each wheel's speed separately made one rear sit at +10% slip and the
    // other at -11%: the fast wheel was capped while the slow one was dragged
    // backwards by its own tyre, and the stock car held a steady 15-20 km/h on
    // full throttle. Measure the axle instead and trim the drive demand.
    const drivenMaxOmega = spec.awd
      ? Math.max(
          this.rigidWheels[0].omega,
          this.rigidWheels[1].omega,
          this.rigidWheels[2].omega,
          this.rigidWheels[3].omega,
        )
      : Math.max(this.rigidWheels[2].omega, this.rigidWheels[3].omega);
    const drivenSlipNow =
      (drivenMaxOmega * spec.wheelRadius - speedAbs) / Math.max(1.2, Math.abs(speedAbs));
    const tcTarget = this.assists.tractionControl === 'full' ? 0.1 : 0.16;
    if (this.assists.tractionControl !== 'off' && speedAbs > 1 && drivenSlipNow > tcTarget) {
      driveForce *= clamp(1 - (drivenSlipNow - tcTarget) * 2.5, 0.15, 1);
    }

    const brakeTotal = this.brake * mass * spec.brakeDecel;
    const bias = this.config.setup.brakeBias / 100;
    // The rally car is the one AWD class; the rest drive the rear axle. Sharing
    // the drive across all four contact patches is what lets it pull out of a
    // gravel hairpin instead of spinning one axle.
    const driven = spec.awd ? [0, 1, 2, 3] : [2, 3];
    const drivePerWheel = driveForce / driven.length;
    // A standing start is the only place the launch force applies. From rest the
    // slip ratio is measured against its 1.2 m/s floor, so the tyre model cannot
    // produce drive and a heavy car sat on the grid. Above walking pace the tyre
    // model owns the contact patch again, which restores wheelspin under power.
    // Carry the launch assist past walking pace, fading it out by 5 m/s. The
    // hard 2.5 m/s cut-off left the stock car balanced exactly on the boundary:
    // the launch force pushed it to 2.56 m/s, the low-speed tyre model produced
    // a negative rear slip and dragged it back, and it sat at 9 km/h forever.
    const launchSpeed = Math.abs(this.vx);
    // A 2.45 t pickup cannot hand over from the launch assist to the tyre
    // model at 5 m/s the way a 1.5 t car can: it settles exactly on the
    // cut-off at 18 km/h. Hold the assist until 12 m/s for the heavy classes.
    const launchCutoff = spec.mass > 2000 ? 12 : 5.0;
    const standingStart =
      !this.input.reverse && this.throttle > 0.05 && launchSpeed < launchCutoff;
    // Clutch-type limited-slip differential: the rear wheels resist turning at
    // different speeds, so the loaded wheel receives the torque the spinning
    // one cannot use instead of both rears being driven independently. The
    // setup's diff-on-throttle value sets the locking ratio.
    const diffLock = clamp(0.15 + (this.config.setup.diffOnThrottle / 100) * 0.7, 0.15, 0.85);
    const rearSlip = this.rigidWheels[2].omega - this.rigidWheels[3].omega;
    const lsdTorque = clamp(75 * diffLock * rearSlip, -1000 * diffLock, 1000 * diffLock);
    // Closed throttle drags the engine: at racing RPM this is a real braking
    // force through the driveline, not the token 55 Nm the old model used.
    const coastTorque =
      this.throttle < 0.05 && !reversing
        ? ((this.rpm / spec.maxRpm) * spec.torquePeak * 0.18 * gearRatio * 0.9) / driven.length
        : 0;

    // Ackermann geometry: the inside front wheel turns tighter than the outside
    // one. Computed once per step rather than once per wheel.
    const steerSign = Math.sign(this.steerAngle) || 1;
    const turnRadius = spec.wheelbase / Math.tan(Math.abs(this.steerAngle));
    const halfTrack = spec.trackWidth / 2;
    const innerSteer = Math.atan(spec.wheelbase / Math.max(0.4, turnRadius - halfTrack)) * steerSign;
    const outerSteer = Math.atan(spec.wheelbase / (turnRadius + halfTrack)) * steerSign;
    const leftSteer = steerSign > 0 ? outerSteer : innerSteer;
    const rightSteer = steerSign > 0 ? innerSteer : outerSteer;

    let sumFx = 0;
    let sumFy = 0;
    let yawAcc = 0;

    for (let i = 0; i < 4; i++) {
      const wheel = this.rigidWheels[i];
      const rx = wheel.localZ * fxDir.x + wheel.localX * rgDir.x;
      const rz = wheel.localZ * fxDir.z + wheel.localX * rgDir.z;
      // Velocity of the contact patch.
      const vpx = worldX + this.yawRate * rz;
      const vpz = worldZ - this.yawRate * rx;
      // Wheel heading: the front wheels are steered onto different lock angles.
      const delta = wheel.front ? (wheel.localX < 0 ? leftSteer : rightSteer) : 0;
      const cosD = Math.cos(delta);
      const sinD = Math.sin(delta);
      const wfx = fxDir.x * cosD + rgDir.x * sinD;
      const wfz = fxDir.z * cosD + rgDir.z * sinD;
      const wrx = rgDir.x * cosD - fxDir.x * sinD;
      const wrz = rgDir.z * cosD - fxDir.z * sinD;
      const vLong = vpx * wfx + vpz * wfz;
      const vLat = vpx * wrx + vpz * wrz;

      const mu = tyreMu(i);
      const load = Math.max(0, wheel.load);

      const axleBrake = (wheel.front ? bias : 1 - bias) / 2;
      const brakeTorque = brakeTotal * axleBrake * wheel.radius;
      const wheelDriven = driven.includes(i);
      const driveTorque = wheelDriven
        ? drivePerWheel * wheel.radius + (!wheel.front ? (i === 2 ? -lsdTorque : lsdTorque) : 0)
        : 0;
      const coast = wheelDriven ? coastTorque : 0;

      if (!wheel.contact || load <= 1) {
        wheel.slipAngle = 0;
        wheel.lateralSlip = 0;
        wheel.slipRatio = 0;
        wheel.omega += ((driveTorque - coast) / WHEEL_INERTIA) * dt;
        continue;
      }

      if (this.planar) {
        // The planar model makes one axle force pair below. Running the
        // per-wheel tyre and friction-circle pass as well would be a second
        // force pass whose totals are thrown away, so keep only the wheel
        // state the HUD, audio and tyre temperatures read.
        wheel.omega = vLong / Math.max(0.05, wheel.radius);
        const axleSlip = wheel.front ? this.planarFrontSlip : this.planarRearSlip;
        wheel.slipAngle = axleSlip;
        wheel.lateralSlip = axleSlip;
        wheel.slipRatio = wheelDriven ? this.planarSpin * 0.45 : 0;
        continue;
      }

      // Slip is measured from the wheel speed left over by the last step; the
      // tyre then reacts on the wheel and spins it down (or up) this step.
      wheel.slipRatio =
        (wheel.omega * wheel.radius - vLong) / Math.max(1.2, Math.abs(vLong));
      // The carcass needs a little distance to build side force, so the slip
      // the tyre reacts to lags the geometric slip by roughly a relaxation
      // length over speed. This is what softens turn-in instead of the car
      // snapping to peak force within one 120 Hz substep.
      const measuredSlip = Math.atan2(vLat, Math.max(0.6, Math.abs(vLong)));
      const relaxTime = Math.max(0.012, 0.55 / Math.max(4, Math.abs(vLong)));
      wheel.lateralSlip += (measuredSlip - wheel.lateralSlip) * Math.min(1, dt / relaxTime);
      wheel.slipAngle = wheel.lateralSlip;

      // Combined slip: one friction demand for both directions.
      const sx = wheel.slipRatio / PEAK_SLIP_RATIO;
      const sy = Math.tan(wheel.slipAngle) / Math.tan(PEAK_SLIP_ANGLE);
      const s = Math.hypot(sx, sy);
      const curve = slipCurve(s);
      const gripForce = mu * load;
      let fxTyre = s > 1e-6 ? (sx / s) * curve * gripForce : 0;
      let fyTyre = s > 1e-6 ? -(sy / s) * curve * gripForce : 0;
      // Driven wheels take the drive force the tyre can hold (capped at grip)
      // on the grid, instead of relying on the slip model at low speed: there
      // the low-speed regularisation kept the slip near zero, the wheel was
      // dragged back through zero, and the resulting drag cancelled the drive.
      // A heavy car could sit on the grid with the throttle open and never
      // move. Once the car is rolling the tyre model takes over again.
      const launching = standingStart && wheelDriven;
      if (launching) {
        const launchBlend = clamp((launchCutoff - launchSpeed) / (launchCutoff * 0.5), 0, 1);
        fxTyre = Math.max(fxTyre, clamp(drivePerWheel, 0, gripForce) * launchBlend);
      }

      // Bullet's friction circle, applied per wheel and per step.
      const maxImpulse = load * mu * dt;
      const clamped = clampFrictionCircle(fxTyre * dt, fyTyre * dt, maxImpulse);
      fxTyre = clamped.forward / dt;
      fyTyre = clamped.side / dt;

      // Wheel spin: engine torque in, brake torque and tyre reaction out.
      const spinDirection = Math.sign(wheel.omega) || Math.sign(vLong) || 1;
      const brakeTorqueSigned = brakeTorque * spinDirection;
      // Under the launch force the wheel is not taking a slip reaction: the
      // drive demand is what the tyre gets, so let the wheel spin up freely
      // (traction control still trims it) instead of dragging itself back
      // through zero slip and cancelling the force.
      const nextOmega =
        wheel.omega +
        ((driveTorque - coast - brakeTorqueSigned - (launching ? 0 : fxTyre * wheel.radius)) /
          WHEEL_INERTIA) *
          dt;
      if (brakeTorque > 0 && Math.sign(nextOmega) !== Math.sign(wheel.omega || spinDirection) && Math.abs(vLong) > 0.5) {
        wheel.omega = 0; // locked: the tyre is now sliding, not rolling
      } else if (brakeTorque <= 0 && this.throttle < 0.05 && Math.abs(vLong) < 1.5) {
        wheel.omega = vLong / wheel.radius;
      } else {
        wheel.omega = nextOmega;
      }
      // The rev limiter caps how fast a driven wheel can spin. Without this an
      // unloaded wheel could reach tens of thousands of rad/s, because engine
      // torque is scheduled from road speed rather than wheel speed.
      const maxWheelOmega = (spec.maxRpm * Math.PI * 2) / 60 / Math.max(0.5, gearRatio);
      wheel.omega = clamp(wheel.omega, -maxWheelOmega, maxWheelOmega);

      // The axle-level torque cut above does the traction control work. Keep a
      // loose wheel-speed ceiling only as a runaway guard; clamping at the
      // target itself was what split the rear axle into one spinning and one
      // dragging wheel.
      if (this.assists.tractionControl !== 'off' && wheelDriven && vLong > 1) {
        const target = this.assists.tractionControl === 'full' ? 0.1 : 0.16;
        const limit = (vLong * (1 + target + 0.12)) / wheel.radius;
        if (wheel.omega > limit) wheel.omega = limit;
      }
      if (this.assists.abs && vLong > 2) {
        const lock = (vLong * (1 - 0.1)) / wheel.radius;
        if (wheel.omega < lock) wheel.omega = lock;
      }
      // A free-rolling wheel has no engine or brake torque, so the only torque
      // on it is the tyre reaction. Integrating that as a flywheel made the
      // stock's front wheels oscillate between 14 and 29 rad/s at 20 km/h;
      // the resulting drag pinned two AI cars there for the whole straight.
      // Roll the wheel at road speed instead, which is what a free wheel does.
      if (!wheelDriven && brakeTorque <= 0.01) {
        wheel.omega = vLong / Math.max(0.05, wheel.radius);
      }

      const fwx = fxTyre * wfx + fyTyre * wrx;
      const fwz = fxTyre * wfz + fyTyre * wrz;
      sumFx += fwx;
      sumFy += fwz;
      // Torque about the yaw axis from a force applied at the contact patch.
      yawAcc += (fwx * rz - fwz * rx) / spec.yawInertia;
    }

    this.muLat =
      ((tyreMu(0) + tyreMu(1) + tyreMu(2) + tyreMu(3)) / 4) *
      (1 + this.aeroState.downforce / Math.max(1, mass * GRAVITY));

    if (this.planar) {
      // ------- planar model (experimental, ?physics=v3) -------------------
      // Runs after the raycast pass and takes over the force totals. The
      // per-wheel loop still updates wheel state for the HUD, audio and tyres.
      const muFront = (tyreMu(0) + tyreMu(1)) / 2;
      const muRear = (tyreMu(2) + tyreMu(3)) / 2;
      const frontGrip =
        (Math.max(120, this.rigidWheels[0].load) + Math.max(120, this.rigidWheels[1].load)) * muFront;
      const rearGrip =
        (Math.max(120, this.rigidWheels[2].load) + Math.max(120, this.rigidWheels[3].load)) * muRear;

      // ABS decides whether a locked wheel is allowed. With ABS on, brake
      // force is capped at each axle's grip. With it off, a pedal demand past
      // grip locks that axle: it still brakes at the limit, but keeps almost
      // no steering or lateral force, so the car runs straight on.
      const frontDemand = brakeTotal * bias;
      const rearDemand = brakeTotal * (1 - bias);
      const frontLocked = !this.assists.abs && frontDemand > frontGrip * 0.98;
      const rearLocked = !this.assists.abs && rearDemand > rearGrip * 0.92;
      const frontBrakeForce = Math.min(frontDemand, frontGrip * 0.98);
      const rearBrakeForce = Math.min(rearDemand, rearGrip * 0.92);
      const brakeForce = frontBrakeForce + rearBrakeForce;

      // Traction control is a real cap here: with it off the engine may demand
      // more than the rear tyres can put down, and the surplus becomes spin.
      // The cap used to leave 22-32% of rear grip unused at all times, which
      // made every standing start and straight sluggish. It now eases to 98%
      // of rear grip when the wheel is straight and falls back to the
      // lateral-preserving share as cornering demand grows, so TCS keeps a
      // corner exit tidy without strangling straight-line drive. Full keeps
      // ~71% lateral in a corner, medium ~63%.
      const cornerShare = this.assists.tractionControl === 'full' ? 0.6 : 0.7;
      const straightShare = this.assists.tractionControl === 'full' ? 0.97 : 0.98;
      const cornerUse = clamp(
        (Math.abs(this.steerAngle) * speedAbs * speedAbs) / Math.max(4, this.spec.wheelbase * planarLat),
        0,
        1,
      );
      const tcsShare =
        this.assists.tractionControl === 'off'
          ? 1
          : cornerShare + (straightShare - cornerShare) * (1 - cornerUse);
      const drive = Math.min(driveForce, Math.max(200, rearGrip * tcsShare));
      this.planarSpin =
        this.assists.tractionControl === 'off'
          ? clamp(driveForce / Math.max(200, rearGrip * 0.98) - 1, 0, 1)
          : 0;

      // Friction circle per axle: longitudinal demand eats lateral capacity.
      // Under power the rear loses grip, its force drops, and the car rotates.
      const frontLong = clamp(frontBrakeForce / Math.max(120, frontGrip), 0, 1);
      const rearLong = clamp(Math.max(drive, rearBrakeForce) / Math.max(120, rearGrip), 0, 1);
      const frontLat = frontGrip * (frontLocked ? 0.08 : Math.sqrt(Math.max(0.04, 1 - frontLong * frontLong)));
      // A spinning rear tyre keeps some lateral bite. The old 4% floor (20%
      // grip) made a TCS-off hairpin exit snap to 48 deg; braking still locks.
      // 10% leaves ~32% lateral grip under full wheelspin.
      const rearFloor = rearBrakeForce > drive ? 0.05 : 0.16;
      const rearLat = rearGrip * (rearLocked ? 0.1 : Math.sqrt(Math.max(rearFloor, 1 - rearLong * rearLong)));

      const axle = stepPlanarAxles(
        {
          vLong: this.vx,
          vLat: this.vy,
          yawRate: this.yawRate,
          steerAngle: this.steerAngle,
          frontGrip: frontLat,
          rearGrip: rearLat,
          wheelbase: spec.wheelbase,
          cgToFront: spec.wheelbase * 0.46,
          yawInertia: spec.yawInertia,
          mass,
          stability:
            this.assists.tractionControl === 'off'
              ? 0.45
              : this.assists.tractionControl === 'full'
                ? 0.9
                : 0.78,
        },
        dt,
      );

      const netLong = drive - Math.sign(this.vx || 1) * brakeForce;
      // The shared integrator carries the velocity round with the body, so the
      // body-frame centripetal term (vx * yawRate) has to come out of the force
      // budget here. Without it a yawing car turns for free: the front axle sat
      // at zero slip, made no force, and v3 could hold a corner on 70 N.
      const latNet = axle.latForce - mass * this.vx * this.yawRate;
      sumFx = fxDir.x * netLong + rgDir.x * latNet;
      sumFy = fxDir.z * netLong + rgDir.z * latNet;
      yawAcc = axle.yawAccel;
      this.planarSlip = axle.slipAngle;
      this.planarFrontSlip = axle.frontSlip;
      this.planarRearSlip = axle.rearSlip;
      this.muLat = ((muFront + muRear) / 2) * (1 + this.aeroState.downforce / Math.max(1, mass * GRAVITY));
    }

    // ------- longitudinal resistance and gravity along the slope ----------
    const speedNow = Math.hypot(worldX, worldZ);
    // Grass and run-off drag scale with the car and with speed: a car that
    // leaves the road at racing speed sheds speed hard, while a slow car can
    // still pull back out (the old fixed 2.4 kN was too much for a kart).
    const offTrackDrag = this.offTrack ? mass * (2.2 + Math.min(5, speedNow * 0.09)) : 0;
    const roadDrag =
      0.013 * mass * GRAVITY +
      offTrackDrag +
      (gravel && !this.offTrack ? mass * 1.15 : 0) +
      // A sliding tyre scrubs speed. Without this a v3 car could hold 200 km/h
      // with the body 26 deg sideways, which read as driving on rails.
      (this.planar ? mass * GRAVITY * 0.95 * Math.abs(Math.sin(this.planarSlip)) : 0) +
      this.damage.suspension * 240 * this.damageScale() +
      this.aeroState.drag;
    const vLongBody = this.vx;
    const dragX = speedNow > 0.4 ? -(worldX / speedNow) * roadDrag : 0;
    const dragZ = speedNow > 0.4 ? -(worldZ / speedNow) * roadDrag : 0;
    // Gravity pulls along the gradient of the surface.
    const gradeLong = surface.grade * mass;
    const bankAssist = surface.bank * mass;

    let axWorld = (sumFx + dragX + fxDir.x * gradeLong) / mass;
    let azWorld = (sumFy + dragZ + fxDir.z * gradeLong) / mass;
    // Banked corners carry load and add a small sideways pull.
    azWorld += rgDir.z * (bankAssist / mass);
    axWorld += rgDir.x * (bankAssist / mass);

    const lowSpeed = speedAbs < 3;
    let yawAccel = yawAcc;
    if (lowSpeed) {
      // Kinematic steering below walking pace, so the car can be parked and
      // reversed precisely instead of relying on tyre slip.
      const targetYaw = (this.vx * Math.tan(this.steerAngle)) / spec.wheelbase;
      this.yawRate = approach(this.yawRate, targetYaw, dt * 6);
      this.vy *= 0.85;
      yawAccel = 0;
    } else {
      // Only aerodynamic yaw damping is left. On-throttle stability now comes
      // from the limited-slip differential transferring real torque between the
      // rear wheels, not from a synthetic yaw damper tied to the setup slider.
      this.yawRate *= 1 - dt * (0.05 + Math.min(0.1, speedAbs * 0.0012));
    }

    let nwx = worldX + axWorld * dt;
    let nwz = worldZ + azWorld * dt;
    this.yawRate += yawAccel * dt;

    const newVx = nwx * fxDir.x + nwz * fxDir.z;
    const newVy = nwx * rgDir.x + nwz * rgDir.z;
    const vyBefore = this.vy;
    this.vx = newVx;
    this.vy = newVy;
    this.ax = (newVx - vLongBody) / Math.max(1e-4, dt);
    // Measured lateral acceleration in the body frame, not the kinematic
    // v*r estimate: the old number understated a sliding car by half and drove
    // the weight-transfer model with it.
    this.ay = (newVy - vyBefore) / Math.max(1e-4, dt) + this.vx * this.yawRate;
    this.gLatSmoothed += (this.ay / GRAVITY - this.gLatSmoothed) * Math.min(1, dt * 8);
    this.gLongSmoothed += (this.ax / GRAVITY - this.gLongSmoothed) * Math.min(1, dt * 8);

    // Visible attitude from the same filtered accelerations that drive the
    // corner loads. The body used to sit flat and the weight transfer was
    // invisible; now a stop dives the nose, an exit squats it and a corner
    // rolls the outside down. tanh saturates, so even a 5 g braking event
    // leans the shell instead of tipping it onto its side.
    const pitchTarget = PITCH_GAIN * Math.tanh((-this.gLongSmoothed * GRAVITY) / PITCH_REF);
    const rollTarget = ROLL_GAIN * Math.tanh((this.gLatSmoothed * GRAVITY) / ROLL_REF);
    this.bodyPitch += (pitchTarget - this.bodyPitch) * Math.min(1, dt * 12);
    this.bodyRoll += (rollTarget - this.bodyRoll) * Math.min(1, dt * 10);
    if (this.vx < 0 && !reversing) this.vx = 0;
    if (this.vx < -9) this.vx = -9;
    this.vy = clamp(this.vy, -30, 30);

    this.heading += this.yawRate * dt;
    this.pos.x += (Math.sin(h) * this.vx + Math.cos(h) * this.vy) * dt;
    this.pos.z += (Math.cos(h) * this.vx - Math.sin(h) * this.vy) * dt;

    // ------- track position, surfaces and barriers ------------------------
    const laneAfter = this.pitLaneProjection();
    sample =
      this.inPitLane && laneAfter
        ? laneAfter.sample
        : this.track.samples[nearestSampleIndex(this.track, this.pos.x, this.pos.z, this.index)];
    this.index = sample.index;
    this.u = sample.u;
    lateral = lateralOffset(sample, this.pos.x, this.pos.z);
    this.lateral = lateral;
    this.pos.y = trackSurfaceHeight(this.track, this.pos.x, this.pos.z, this.index);

    this.offTrack = !this.inPitLane && !onPitLap && Math.abs(lateral) > sample.width / 2 + 0.35;
    this.onKerb = !this.offTrack && Math.abs(lateral) > sample.width / 2 - 0.55 && sample.kerb;

    const relativeHeading = this.heading - Math.atan2(sample.tangent.x, sample.tangent.z);
    const bodyHalfWidth =
      Math.abs(Math.cos(relativeHeading)) * this.collisionHalfWidth +
      Math.abs(Math.sin(relativeHeading)) * this.collisionHalfLength;
    // A car sideways against a narrow barrier can be wider than the gap between
    // the centre line and the wall. Leaving the limit negative flipped the
    // barrier side every substep and teleported the car across the road.
    let barrierDistance = lateral >= 0 ? sample.barrierRight : sample.barrierLeft;
    // The pit lane sits outside the normal barrier line. On the pit side,
    // between the entry and the exit, the lane is the run-off: without this the
    // wall stopped the car 4 m short of the lane at Monaco and Singapore, whose
    // run-off is narrower than the lane offset, so their pit lanes could not be
    // entered at all. 9.1 m is the outer edge of the 9 m lane ribbon.
    if (
      this.track.pitLane.length > 1 &&
      lateral * this.track.pitSide >= 0 &&
      inRangeWrap(sample.u, this.track.pitEntryU, this.track.pitExitU)
    ) {
      barrierDistance = Math.max(barrierDistance, this.track.width / 2 + 9.1);
    }
    const barrierLimit = Math.max(0.6, barrierDistance - bodyHalfWidth - 0.02);
    if (!this.inPitLane && !onPitLap && Math.abs(lateral) > barrierLimit) {
      this.hitBarrier(lateral, sample, speedAbs, barrierLimit, dt);
    }

    if (
      this.sim.trackLimits !== 'off' &&
      !this.inPitLane &&
      Math.abs(lateral) > this.track.width / 2 + 1.35 &&
      speedAbs > 3
    ) {
      this.offTimer += dt;
      if (this.offTimer > 0.65 && this.limitCooldown <= 0) {
        this.trackLimitStrikes++;
        this.limitCooldown = 3;
        this.offTimer = 0;
        if (this.sim.trackLimits === 'strict' && this.trackLimitStrikes % 3 === 0) {
          this.pendingPenalty += 5;
        }
      }
    } else {
      this.offTimer = Math.max(0, this.offTimer - dt * 2);
    }

    if (
      this.inPitLane &&
      !this.servicedThisStop &&
      Math.abs(wrapU(sample.u) - this.track.pitBoxU) < 0.008 &&
      Math.abs(this.vx) < 3
    ) {
      this.servicing = true;
      this.servicedThisStop = true;
      this.pitTimer = 2.6;
      this.vx = 0;
      this.vy = 0;
    }

    this.updateTyresAndFuel(dt, mass);
    this.speed = this.vx;
  }

  private updateTyresAndFuel(dt: number, _mass: number): void {
    const wearMultiplier = this.sim.tyreWear === 'off' ? 0 : this.sim.tyreWear === '2x' ? 2 : 1;
    const speed = Math.abs(this.vx);
    for (let i = 0; i < 4; i++) {
      const wheel = this.rigidWheels[i];
      updateTyre(this.wheels[i], {
        load: wheel.load,
        slipAngle: wheel.slipAngle,
        slipRatio: Math.min(1, Math.abs(wheel.slipRatio)),
        braking: this.brake,
        speed,
        dt,
        wearMultiplier,
        ambient: this.ambient,
        wetness: this.wetness,
      });
    }

    if (this.sim.fuel) {
      const burn = (0.006 + this.throttle * 0.028 + (this.ers < 1 ? 0.004 : 0)) * dt;
      this.fuel = Math.max(0, this.fuel - burn);
    } else {
      this.fuel = this.spec.fuelCapacity * 0.45;
    }
    if (this.sim.damage === 'full' && this.offTrack && speed > 25) {
      this.damage.floor = Math.max(0.2, this.damage.floor - dt * 0.002);
    }
    this.impactPulse = Math.max(0, this.impactPulse - dt * 2.2);
  }

  private hitBarrier(lateral: number, sample: TrackSample, impactSpeed: number, limit: number, dt: number): void {
    const side = Math.sign(lateral) || 1;
    // Correct only the lateral part of the position. Rebuilding it from the
    // sample centre line threw away the distance travelled along the track, so
    // a car held against a wall was snapped back to the same cross-section
    // every step and could never slide along it or drive out.
    const along =
      (this.pos.x - sample.pos.x) * sample.tangent.x + (this.pos.z - sample.pos.z) * sample.tangent.z;
    this.pos.x = sample.pos.x + sample.tangent.x * along + sample.right.x * side * limit;
    this.pos.z = sample.pos.z + sample.tangent.z * along + sample.right.z * side * limit;
    this.pos.y = surfaceHeight(sample, side * limit);
    this.lateral = side * limit;

    const h = this.heading;
    let wx = Math.sin(h) * this.vx + Math.cos(h) * this.vy;
    let wz = Math.cos(h) * this.vx - Math.sin(h) * this.vy;
    const nx = sample.right.x * side;
    const nz = sample.right.z * side;
    const into = wx * nx + wz * nz;
    if (into > 0) {
      wx -= nx * into * 1.1;
      wz -= nz * into * 1.1;
      this.vx = Math.sin(h) * wx + Math.cos(h) * wz;
      this.vy = Math.cos(h) * wx - Math.sin(h) * wz;
    }

    const wallHeading = Math.atan2(sample.tangent.x, sample.tangent.z);
    const align = Math.atan2(Math.sin(wallHeading - h), Math.cos(wallHeading - h));
    if (Math.abs(align) < 1.4) this.yawRate += clamp(align, -0.7, 0.7) * dt * 9;
    this.yawRate *= 0.88;

    if (into < 1.2) return;
    if (this.impactCooldown > 0) return;
    this.impactCooldown = 0.5;
    this.lastImpactSpeed = impactSpeed;
    this.impactPulse = 1;
    const severity = clamp(into / 34, 0.12, 1.4);
    if (this.sim.damage === 'off') return;
    if (side > 0) this.damage.wingFR = Math.max(0, this.damage.wingFR - (0.2 + severity * 0.4));
    else this.damage.wingFL = Math.max(0, this.damage.wingFL - (0.2 + severity * 0.4));
    this.damage.floor = Math.max(0.15, this.damage.floor - severity * 0.12);
    if (severity > 0.45) this.damage.suspension = Math.min(1, this.damage.suspension + severity * 0.16);
  }

  private completePitStop(): void {
    reMount(this.wheels, this.pitCompound, this.ambient);
    this.damage.wingFL = 1;
    this.damage.wingFR = 1;
    this.damage.floor = Math.min(1, this.damage.floor + 0.35);
    this.damage.suspension = Math.max(0, this.damage.suspension - 0.4);
    if (this.sim.fuel) this.fuel = this.spec.fuelCapacity;
    this.ers = 1;
    this.pitCount++;
    this.stintCompounds.push(this.pitCompound);
    this.servicing = false;
    this.vx = 0;
  }

  getTelemetry(): VehicleTelemetry {
    const wingLoss = 1 - (this.damage.wingFL + this.damage.wingFR) / 2;
    return {
      speedKmh: this.speedKmh,
      gear: this.gear,
      rpm: this.rpm,
      throttle: this.throttle,
      brake: this.brake,
      drsOpen: this.drsOpen,
      drsAvailable: this.drsAllowed,
      drsEquipped: this.spec.drs,
      ersEquipped: this.spec.ers,
      ers: this.ers,
      fuel: this.fuel,
      lateral: this.lateral,
      u: this.u,
      inPitLane: this.inPitLane,
      pitLimiter: this.pitLimiter,
      servicing: this.servicing,
      pitTimer: this.pitTimer,
      wingFL: this.damage.wingFL,
      wingFR: this.damage.wingFR,
      floor: this.damage.floor,
      suspension: this.damage.suspension,
      understeer: wingLoss,
      gLat: this.gLatSmoothed,
      gLong: this.gLongSmoothed,
      compound: this.wheels[0].compound.id,
      trackLimitStrikes: this.trackLimitStrikes,
      pendingPenalty: this.pendingPenalty,
      tyres: this.wheels.map((t) => ({
        position: t.position,
        compound: t.compound.id,
        color: t.compound.color,
        life: t.life,
        surfaceTemp: t.surfaceTemp,
        coreTemp: t.coreTemp,
        load: t.load,
        slipAngle: (t.slipAngle * 180) / Math.PI,
        locked: t.locked,
      })),
    };
  }

  getAero(): AeroState {
    return this.aeroState;
  }

  /** Steering lock the car can actually use at its current speed, radians. */
  get maxSteerAngle(): number {
    return this.steerLimit;
  }

  /**
   * Stick input (-1..1) that puts the front wheels at a wheel angle. In planar
   * mode the stick is not proportional to lock past 78% travel, so controllers
   * that think in wheel angle must invert the real mapping.
   */
  steerInputForAngle(angle: number): number {
    const speedAbs = Math.abs(this.vx);
    if (this.planar) {
      const mechanical = (0.38 * this.spec.steerScale) / (1 + speedAbs * 0.045) + 0.05;
      return planarSteerInputFor(angle, {
        speed: speedAbs,
        mechanical,
        lateralAccel: this.muLat * GRAVITY,
        wheelbase: this.spec.wheelbase,
      });
    }
    return Math.max(-1, Math.min(1, angle / Math.max(0.02, this.steerLimit)));
  }

  /** Lateral acceleration the tyres can hold right now, m/s². */
  get lateralAccel(): number {
    // muLat already carries the downforce multiplier, so the planar model must
    // not apply it twice: the AI's throttle budget read ~38% high and kept its
    // foot in it through the corners.
    return this.planar
      ? this.muLat * GRAVITY
      : this.muLat * (GRAVITY + this.aeroState.downforce / this.mass);
  }

  /** Braking deceleration available right now, m/s². */
  get brakeAccel(): number {
    return this.lateralAccel * 0.94 + this.aeroState.drag / this.mass;
  }

  /** Percent of tyre life remaining across the set. */
  get tyreLife(): number {
    return (this.wheels[0].life + this.wheels[1].life + this.wheels[2].life + this.wheels[3].life) / 4;
  }

  getCompound(): CompoundId {
    return this.wheels[0].compound.id;
  }

  getCompoundColor(): string {
    return COMPOUNDS[this.getCompound()].color;
  }
}
