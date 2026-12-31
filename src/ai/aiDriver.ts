import { CAR_CLASSES } from '../garage/carConfig';
import { computeAero } from '../physics/aero';
import type { CompoundId } from '../physics/tyres';
import type { DriverInput, RaceCar } from '../physics/vehicle';
import { pitSpan } from '../tracks/trackMath';
import type { TrackData } from '../tracks/types';

const GRAVITY = 9.81;
const AIR_DENSITY = 1.225;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function wrapAngle(a: number): number {
  let x = a;
  while (x > Math.PI) x -= Math.PI * 2;
  while (x < -Math.PI) x += Math.PI * 2;
  return x;
}

function sign(v: number): number {
  return v < 0 ? -1 : 1;
}

/**
 * PID controller, ported from Speed Dreams' `TPidController`
 * (`src/drivers/simplix/src/unitpidctrl.cpp`, GPL-2.0). The algorithm is the
 * same: proportional term, optional integral term with a clamped accumulator
 * and an optional rate-limited total, optional derivative term.
 */
class PidController {
  p = 1;
  i = 0;
  d = 0;
  maxTotal = 100;
  minTotal = -100;
  totalRate = 0;
  private total = 0;
  private last = 0;

  sample(value: number, diff: number): number {
    this.last = value;
    let control = value * this.p;
    if (this.d !== 0) control += diff * this.d;
    if (this.i !== 0) {
      this.total = this.totalRate === 0 ? this.total + value : this.total + (value - this.total) * this.totalRate;
      this.total = clamp(this.total, this.minTotal, this.maxTotal);
      control += this.total * this.i;
    }
    return control;
  }

  sampleAuto(value: number): number {
    return this.sample(value, value - this.last);
  }
}

/**
 * AI driver, ported from Speed Dreams' Simplix robot (`src/drivers/simplix`,
 * GPL-2.0, Wolf-Dieter Beelitz, itself derived from Tim Foden's mouse_2006).
 *
 * Three parts of that driver are reproduced here:
 *  - `TDriver::BrakingForceController`: a PID on the cube of the normalised
 *    speed error, which is what gives simplix its smooth brake release instead
 *    of an on/off pedal.
 *  - `TDriver::SteerAngle`: pure pursuit whose lookahead grows with speed,
 *    plus a yaw-rate feedback term (0.08 * (v*k - yawRate)), a curvature
 *    feed-forward term for the corner ahead, and a P/D controller on the
 *    offset from the racing line.
 *  - `TDriver::Runaround`: lateral avoidance as an accel/velocity limited
 *    ramp between the racing line and an offset around the car ahead.
 *
 * The reference implementation talks to TORCS through its car and track
 * handles. Here the same quantities come from this game's own car and track
 * sample data, and the target speed comes from the racing line solve in
 * `tracks/racingLine.ts` rather than simplix's precomputed line file.
 */
export class AIDriver {
  readonly car: RaceCar;
  readonly name: string;
  readonly team: string;
  readonly pace: number;
  readonly aggression: number;
  readonly skill: number;
  private track: TrackData;
  /** Target speed per sample, m/s. */
  private profile: Float32Array;
  private readonly ds: number;
  /** Current track water at this car, 0..1 (rain sessions dry out as it runs). */
  private wetness: number;
  /** Race control: slow for a yellow flag, yield for a blue flag. */
  caution = false;
  blueFlag = false;
  /** Visible pit stop state machine. */
  private pitPhase: 'none' | 'lane' = 'none';
  private pitRequested = false;
  private pitTimer = 0;
  private pitStopped = false;
  private pitServiced = false;
  private pitBoxIndex = 0;
  private laneSpacing = 4;
  private decisionTimer = 0;
  private cachedInput: DriverInput = { throttle: 0, brake: 0, steer: 0 };
  private targetLateral = 0;
  private overtakeSide = 0;
  private overtakeTimer = 0;
  private mistakeTimer = 0;
  private mistakeSteer = 0;
  private launchTimer = 6;
  /** Seconds since this driver first took green. */
  private raceTimer = 0;
  /** Lateral of the grid box, captured on the first update. */
  private gridLane: number | null = null;
  /** Absolute lateral target while passing traffic, or null on a clear road. */
  private aimOverride: number | null = null;
  /** Reaction delay based on how far back the grid box is, seconds. */
  private launchDelay = 0;
  private classPace: number;
  private latMu: number;
  private readonly cla: number;
  private readonly cda: number;
  private readonly mass: number;
  private readonly topSpeed: number;
  private state: 'race' | 'reverse' = 'race';
  private reverseTimer = 0;
  private stuckTimer = 0;
  private offTimer = 0;
  private reverseCooldown = 0;
  /** Continuous seconds spent beached off the track and barely moving. */
  private beachedTimer = 0;
  private mistakesEnabled = true;
  /** Rate-limited steering command, so the wheel cannot go lock-to-lock. */
  private steerOutput = 0;
  private readonly brakePid = new PidController();
  private readonly linePid = new PidController();
  /** Simplix's avoidance ramp: how far to the side, and how fast it moves. */
  private avoidOffset = 0;
  private avoidOffsetDelta = 0;
  private lastBrakeDemand = 0;
  private lastLineError = 0;
  /** Dev telemetry: the terms the controller actually used this step. */
  debug = { targetSpeed: 0, aimOffset: 0, headingError: 0, steerAngle: 0, avoid: 0 };

  constructor(
    car: RaceCar,
    name: string,
    team: string,
    pace: number,
    options?: { aggression?: number; mistakes?: boolean },
  ) {
    this.car = car;
    this.track = car.track;
    this.name = name;
    this.team = team;
    this.pace = clamp(pace, 50, 110);
    this.aggression = clamp(clamp((pace - 50) / 60, 0, 1) * (options?.aggression ?? 1), 0, 1);
    this.skill = this.aggression;
    this.mistakesEnabled = options?.mistakes !== false;
    const carClass = car.config.carClass;
    this.wetness = car.wetness;
    this.classPace = 1 - car.wetness * 0.08;
    const pitLane = car.track.pitLane;
    if (pitLane.length > 1) {
      const step = pitLane[0].distanceTo(pitLane[1]);
      if (step > 0.1) this.laneSpacing = step;
      else this.laneSpacing = Math.max(1, car.track.length / 1000);
    }
    const surface = car.track.surface === 'gravel' ? 0.82 : 1;
    this.latMu = CAR_CLASSES[carClass].grip * this.tyrePeak() * surface * (1 - car.wetness * 0.16);
    const aero = computeAero(
      {
        aeroPackage: car.config.livery.aero,
        carClass,
        frontWingAngle: car.config.setup.frontWingAngle,
        rearWingAngle: car.config.setup.rearWingAngle,
        rideHeight: car.config.setup.rideHeight,
      },
      60,
      false,
      0,
      0,
      0,
    );
    this.cla = aero.cla;
    this.cda = aero.cda;
    this.mass = car.mass;
    this.topSpeed =
      carClass === 'kart'
        ? 30
        : carClass === 'stock'
          ? 80
          : carClass === 'truck'
            ? 60
            : carClass === 'gt'
            ? 78
            : carClass === 'junior'
              ? 76
              : carClass === 'hypercar'
                ? 88
                : carClass === 'rally'
                  ? 70
                  : 94;
    this.ds = car.track.length / car.track.samples.length;
    this.profile = this.buildProfile();

    // Simplix's brake controller shape (BC_P / BC_D), rescaled because this
    // controller feeds it a normalised error rather than its raw speed error.
    this.brakePid.p = 1;
    this.brakePid.i = 0;
    this.brakePid.d = 0.6;
    this.brakePid.maxTotal = 0;
    this.brakePid.minTotal = 0;
    // TDriver::SteerAngle's line controller gains, with the derivative scaled
    // for an error that is already normalised by the road width.
    this.linePid.p = 1.2;
    this.linePid.d = 0.8;
  }

  /**
   * How much of the tyre's peak mu the speed profile plans with. The planar
   * model runs the real compound mu (about 1.6-1.9 g before downforce), so
   * planning on 1.05 g made the AI corner at little over half the grip the car
   * had: every lap was slow and the field queued instead of racing. The planar
   * car carries its downforce inside muLat, so its cornering reserve is smaller
   * than the sim's: 1.55 put corner targets at ~90% of the real grip and the
   * field ran wide on entry, and 1.26 was still too much for Monaco's slow
   * corners. 1.16 plans about two thirds of the real grip: the Monza lap drops
   * from ~103 s to ~97 s and the field keeps its wheels on the road.
   */
  private tyrePeak(): number {
    if (this.car.planar) return 1.16;
    const carClass = this.car.config.carClass;
    return carClass === 'kart' ? 1.0 : carClass === 'truck' ? 1.15 : 1.42;
  }

  /** Downforce-assisted lateral acceleration at a given speed, m/s². */
  private gripAt(v: number): number {
    const q = 0.5 * AIR_DENSITY * v * v;
    return this.latMu * (GRAVITY + (q * this.cla) / this.mass);
  }

  /** Racing line -> target speed for every sample, m/s. */
  private buildProfile(): Float32Array {
    const track = this.track;
    const n = track.samples.length;
    const ds = this.ds;
    const profile = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      const sample = track.samples[i];
      const widthFactor = Math.min(1, sample.width / Math.max(6, track.width));
      const lineR = track.racingLine.lineRadius[i] ?? sample.peakRadius;
      const radius = Math.max(9, Math.min(lineR, sample.peakRadius * 1.8)) * (0.93 + widthFactor * 0.07);
      let v = Math.min(this.topSpeed, Math.sqrt(this.latMu * GRAVITY * radius));
      for (let k = 0; k < 4; k++) {
        v = Math.min(this.topSpeed, Math.sqrt(this.gripAt(v) * radius));
      }
      profile[i] = v > 55 ? v * 0.96 : v;
    }

    const classBrake = CAR_CLASSES[this.car.config.carClass].brakeDecel;
    for (let pass = 0; pass < 2; pass++) {
      for (let k = 0; k < n; k++) {
        const i = n - 1 - k;
        const next = (i + 1) % n;
        const vNext = profile[next];
        const q = 0.5 * AIR_DENSITY * vNext * vNext;
        // The friction circle already reserves grip for cornering, so a little
        // more of the same grip is fair for straight-line braking.
        const tyreDecel = this.gripAt(vNext) * 1.05;
        // Do not plan on more braking than the car can actually use. A kart's
        // nominal brake figure is well above what its small tyres can put down,
        // so the old profile only started braking at the corner; the 0.55 cap
        // keeps the plan inside what the brakes and tyres deliver together.
        const decel = Math.min(tyreDecel, classBrake * 0.55);
        const limit = Math.sqrt(vNext * vNext + 2 * Math.max(4, decel) * ds);
        if (profile[i] > limit) profile[i] = limit;
      }
    }

    const drive = CAR_CLASSES[this.car.config.carClass].brakeDecel * 0.26;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n; i++) {
        const next = (i + 1) % n;
        const limit = Math.sqrt(profile[i] * profile[i] + 2 * drive * ds);
        if (profile[next] > limit) profile[next] = limit;
      }
    }
    return profile;
  }

  private paceFactor(): number {
    return (0.8 + ((this.pace - 50) / 60) * 0.3) * this.classPace;
  }

  /** True while the car is committed to a pit stop or driving through the lane. */
  get pitting(): boolean {
    return this.pitRequested || this.pitPhase !== 'none' || this.car.inPitLane || this.car.servicing;
  }

  /**
   * Pit call: worn tyres, or the wrong tyre for the water left on the track.
   * Rain sessions start on wets, dry out along the racing line and the AI has
   * to come in for intermediates, then slicks, like everyone else.
   */
  get wantsPit(): boolean {
    if (this.car.pitCount >= 3) return false;
    if (this.car.tyreLife < 0.26) return true;
    const compound = this.car.getCompound();
    const w = this.car.wetness;
    if (compound === 'wet' && w < 0.5) return true;
    if (compound === 'intermediate' && (w < 0.2 || w > 0.85)) return true;
    if ((compound === 'soft' || compound === 'medium' || compound === 'hard') && w > 0.35) return true;
    return false;
  }

  /** Queue a visible pit stop for the compound chosen by the pit wall. */
  requestPit(compound: CompoundId): void {
    if (this.pitting) return;
    this.pitRequested = true;
    this.pitPhase = 'none';
    this.pitTimer = 0;
    this.pitStopped = false;
    this.pitServiced = false;
    this.car.pitCompound = compound;
  }

  /** Track water changed: re-plan grip, pace and the speed profile. */
  updateTrackWetness(wetness: number): void {
    const w = clamp(wetness, 0, 1);
    if (Math.abs(w - this.wetness) < 0.012) return;
    this.wetness = w;
    const carClass = this.car.config.carClass;
    this.classPace = 1 - w * 0.08;
    const surface = this.track.surface === 'gravel' ? 0.82 : 1;
    this.latMu = CAR_CLASSES[carClass].grip * this.tyrePeak() * surface * (1 - w * 0.16);
    this.profile = this.buildProfile();
  }

  /** Line offset at a sample, blended with the current avoidance offset. */
  private lineOffset(index: number): number {
    const n = this.track.samples.length;
    const sample = this.track.samples[index];
    // On a straight do not chase the line all the way to the edge. Monza's
    // start straight line sits 4.9 m off centre on a 13 m road, and running
    // that close at 200+ km/h put a wheel on the grass whenever the car moved
    // a fraction; corners still use the full corridor.
    const straight = Math.abs(sample.curvature) < 0.004;
    const limit = sample.width * (straight ? 0.22 : 0.36);
    return clamp(this.track.racingLine.offsets[index % n] * 0.85 + this.avoidOffset * limit, -limit, limit);
  }

  /** Clear per-race state so a restart is a real restart, not a rolling start. */
  reset(): void {
    this.raceTimer = 0;
    this.gridLane = null;
    this.aimOverride = null;
    this.launchDelay = 0;
    this.launchTimer = 8;
    this.decisionTimer = 0;
    this.targetLateral = 0;
    this.overtakeSide = 0;
    this.overtakeTimer = 0;
    this.mistakeTimer = 0;
    this.mistakeSteer = 0;
    this.state = 'race';
    this.reverseTimer = 0;
    this.stuckTimer = 0;
    this.offTimer = 0;
    this.reverseCooldown = 0;
    this.beachedTimer = 0;
    this.steerOutput = 0;
    this.avoidOffset = 0;
    this.avoidOffsetDelta = 0;
    this.lastBrakeDemand = 0;
    this.lastLineError = 0;
    this.cachedInput = { throttle: 0, brake: 0, steer: 0 };
    this.debug = { targetSpeed: 0, aimOffset: 0, headingError: 0, steerAngle: 0, avoid: 0 };
    this.caution = false;
    this.blueFlag = false;
    this.pitPhase = 'none';
    this.pitRequested = false;
    this.pitTimer = 0;
    this.pitStopped = false;
    this.pitServiced = false;
  }

  update(dt: number, opponents: RaceCar[]): DriverInput {
    const car = this.car;
    const speed = Math.abs(car.vx);
    this.raceTimer += dt;
    this.decisionTimer -= dt;
    this.overtakeTimer = Math.max(0, this.overtakeTimer - dt);
    this.mistakeTimer = Math.max(0, this.mistakeTimer - dt);
    this.launchTimer = Math.max(0, this.launchTimer - dt);
    if (this.state === 'reverse') this.reverseTimer -= dt;
    // Recovery timers used to advance only on the 30 Hz decision tick while
    // being fed the 120 Hz frame dt, so a beached car waited four times as long
    // as intended before it tried to reverse and spent the rest of the race
    // parked in the gravel. Advance them on every physics step.
    this.reverseCooldown = Math.max(0, this.reverseCooldown - dt);
    this.offTimer = car.offTrack ? this.offTimer + dt : 0;
    // A car crawling at walking pace in a gravel trap is beached. The old
    // 4 km/h limit missed cars that rocked between forward and reverse at
    // 4-8 km/h forever, so they never reached the marshal reset. Anything
    // under 14 km/h off the road for a few seconds gets recovered.
    this.beachedTimer = car.offTrack && speed < 14 ? this.beachedTimer + dt : 0;
    // A standing start is not a stuck car: every grid box waits up to a second
    // for its reaction time before the throttle opens. With the timers now on
    // real seconds, counting that hold put the slowest starters straight into
    // reverse on the grid.
    this.stuckTimer =
      speed < 2.2 && this.raceTimer > 2.5
        ? this.stuckTimer + dt
        : Math.max(0, this.stuckTimer - dt * 2);
    if (this.decisionTimer > 0) return this.cachedInput;
    this.decisionTimer = 1 / 30;

    const track = this.track;
    const n = track.samples.length;
    const ds = this.ds;
    const index = car.index;
    const pace = this.paceFactor();
    if (this.gridLane === null) {
      this.gridLane = car.lateral;
      // A few tenths between rows, like real reaction times, lets the car in
      // front clear its grid box before the next one arrives. Without it the
      // whole field launched into the same 8 m gap and the heavy stock class
      // spent half the straight pushing itself along in one lump.
      let behind = 0.997 - car.u;
      behind -= Math.floor(behind);
      this.launchDelay = clamp((behind * this.track.length) / 55, 0, 1.0);
    }
    const startT = Math.max(0, this.raceTimer - this.launchDelay);
    // The fastest classes need a longer grid-lane hold because they reach the
    // car in front in half the time. The stock and GT packs are still doing
    // 50 km/h at six seconds; holding them two-by-two that long only made the
    // release happen with more cars in the same place.
    const gridHold =
      car.config.carClass === 'prototype' || car.config.carClass === 'hypercar' ? 6.0 : 4.2;

    // ------- recovery: reverse out, then rejoin under power ---------------
    if (this.state === 'reverse') {
      const ahead = track.samples[(index + Math.max(2, Math.round(12 / ds))) % n];
      const toRoad = Math.atan2(ahead.pos.x - car.pos.x, ahead.pos.z - car.pos.z);
      const err = wrapAngle(toRoad - car.heading);
      // In reverse a positive steering command turns the nose right, so the
      // sign flips: backing up with opposite lock swings the nose at the road.
      const steer = clamp(-err * 1.5, -1, 1);
      if (this.reverseTimer <= 0 || speed > 5.5) {
        this.state = 'race';
        this.stuckTimer = 0;
        this.reverseCooldown = 2.2;
      }
      // Full reverse, not 62%: the off-track drag is 2.4 kN, so a part-throttle
      // reverse could not pull a beached prototype out of the gravel and the
      // car sat at 1.6 km/h until the race was over.
      this.cachedInput = { throttle: 1, brake: 0, steer, reverse: true };
      return this.cachedInput;
    }

    if (this.beachedTimer > 4.5) {
      // A car wedged between the grass and a pit wall can rock between forward
      // and reverse until the race ends. Four and a half seconds is long enough
      // for the normal recovery to work; after that, put it back on the road the
      // way a marshal would, instead of leaving it parked for the rest of the race.
      this.beachedTimer = 0;
      this.state = 'race';
      this.reverseTimer = 0;
      this.reverseCooldown = 1;
      this.stuckTimer = 0;
      this.offTimer = 0;
      car.resetToTrack();
      this.cachedInput = { throttle: 0, brake: 0, steer: 0 };
      return this.cachedInput;
    }
    const canReverse = this.reverseCooldown <= 0;
    const beached = canReverse && car.offTrack && this.offTimer > 1.8 && speed < 9;
    const trackHeading = Math.atan2(car.sample.tangent.x, car.sample.tangent.z);
    const facingWrong = canReverse && Math.abs(wrapAngle(trackHeading - car.heading)) > 1.9 && speed < 6;
    if ((canReverse && this.stuckTimer > 2.0) || beached || facingWrong) {
      this.stuckTimer = 0;
      this.offTimer = 0;
      this.state = 'reverse';
      // A car in the gravel needs long enough on the reverse to actually climb
      // out; the 1.4-2.1 s road-recovery timer ended before it had moved and it
      // spent the rest of the race rocking between reverse and the barrier.
      this.reverseTimer = car.offTrack ? 3.2 + Math.random() * 0.8 : 1.4 + Math.random() * 0.7;
      this.cachedInput = { throttle: 1, brake: 0, steer: 0, reverse: true };
      return this.cachedInput;
    }

    // ------- visible pit stop ---------------------------------------------
    if (this.pitPhase === 'none' && this.pitRequested) {
      const toEntry = (((this.track.pitEntryU - car.u) % 1) + 1) % 1 * this.track.length;
      // Leave enough room to slow to the limiter and move over to the lane.
      if (toEntry > 0.5 && toEntry < 220 + speed * 7) this.pitPhase = 'lane';
    }
    if (this.pitPhase === 'lane') {
      this.cachedInput = this.updatePit(speed);
      return this.cachedInput;
    }

    // ------- target speed -------------------------------------------------
    let targetSpeed = this.profile[index] * pace;
    // Apex a couple of car lengths ahead may be slower than here even though
    // the profile already brakes for it; clamping against the live brake
    // capability keeps the car honest when grip drops mid-corner.
    const horizon = Math.max(4, Math.round((30 + speed * 1.6) / ds));
    const decelAvailable = Math.max(5, car.brakeAccel * 0.55);
    for (let k = 2; k <= horizon; k += 2) {
      const apex = this.profile[(index + k) % n] * pace;
      const limit = Math.sqrt(apex * apex + 2 * decelAvailable * (k * ds));
      if (limit < targetSpeed) targetSpeed = limit;
    }
    // Race control flags: lift for a yellow flag, yield when a lap down.
    if (this.caution) targetSpeed = Math.min(targetSpeed, Math.max(8, targetSpeed * 0.55));
    if (this.blueFlag) targetSpeed = Math.min(targetSpeed, Math.max(9, targetSpeed * 0.88));

    // ------- avoidance (simplix Runaround) --------------------------------
    let closing: RaceCar | null = null;
    let closest = 60;
    let closestSide = 99;
    let closestForward = 0;
    let alongside = false;
    for (const other of opponents) {
      if (other === car) continue;
      const dx = other.pos.x - car.pos.x;
      const dz = other.pos.z - car.pos.z;
      const dist = Math.hypot(dx, dz);
      const forward = Math.sin(car.heading) * dx + Math.cos(car.heading) * dz;
      const side = Math.abs(Math.cos(car.heading) * dx - Math.sin(car.heading) * dz);
      if (forward > 0.5 && dist < closest && side < 3.2) {
        closest = dist;
        closestSide = side;
        closestForward = forward;
        closing = other;
      }
      if (Math.abs(forward) < 8 && side > 0.2 && side < car.collisionHalfWidth + other.collisionHalfWidth + 0.9) {
        alongside = true;
      }
    }

    // Follow-the-leader speed cap. Braking only for a car that is closing was
    // not enough: when the whole field arrives at a chicane together the
    // follower still aims at its own corner speed and runs into the gearbox
    // ahead. Cap the target to the leader's speed plus the gap so the queue
    // compresses smoothly instead of concertinaing into a spin.
    if (closing) {
      const sameLane =
        closestSide < car.collisionHalfWidth + closing.collisionHalfWidth * 0.85 &&
        closestForward > car.collisionHalfLength * 0.7;
      if (sameLane && closest < 30) {
        const bumperGap = closest - car.collisionHalfLength - closing.collisionHalfLength;
        // A stopped car ahead is passed, not queued behind: keep enough speed
        // to steer around it instead of matching its zero speed.
        const leaderSpeed = closing.speed < 4.5 ? 5.5 : closing.speed;
        const followLimit = leaderSpeed + Math.max(0, bumperGap - 2.5) * 0.9;
        targetSpeed = Math.min(targetSpeed, Math.max(5, followLimit));
      }
    }

    let avoidTarget = 0;
    let trafficBrake = 0;
    this.aimOverride = null;
    // The launch is about getting away cleanly, not about picking a fight with
    // the car in the next grid box. Hold the lane and let the field stretch.
    // Hold the grid lane for six seconds, not four: the prototype and hypercar
    // reach the next car's gearbox in half that time, and releasing the pack
    // onto the racing line while it was still two-by-two put cars in the wall
    // before the first corner.
    const holdingGridLane = this.launchTimer > 0 && startT < gridHold && speed < 40;
    if (closing && closest < 60) {
      const closingSpeed = car.speed - closing.speed;
      // Only change lane when there is a real reason to: catching the car ahead
      // or close enough that a pass has to start now. Swerving at every car in
      // sight made the whole pack fan out on the straight and rub door to door.
      // The grid-lane hold suppresses the lane change, not the following brake:
      // skipping both let every car in a column drive straight into the one in
      // front of it, which was the stock-class first-corner pile-up.
      // No lane-change passes in a braking zone. At Monza the whole v10 field
      // arrived at the first chicane within a second of each other and every
      // car tried to out-brake the one ahead, fanning four-wide and putting
      // half the field in the gravel. Queue up and follow until the corner is
      // done.
      // A car that has almost stopped in a corner is an obstacle, not a
      // reason to queue: let followers steer around it even in a braking zone,
      // or a single stalled car causes a full-course traffic jam.
      const stalledAhead = closing.speed < 4.5 && closest < 18;
      const inBrakeZone = targetSpeed < 50 && !stalledAhead;
      const wantPass =
        !holdingGridLane &&
        !inBrakeZone &&
        (closingSpeed > 1.5 || (closest < 10 && closingSpeed > 0.5) || stalledAhead);
      if (wantPass) {
        // Move just far enough to clear the car ahead. Prefer the side the
        // passer is already on: crossing the other car's nose at 220 km/h was
        // the other half of the start crashes.
        const limit = car.sample.width * 0.36;
        const clearance = car.collisionHalfWidth + closing.collisionHalfWidth + 0.9;
        const left = clamp(closing.lateral - clearance, -limit, limit);
        const right = clamp(closing.lateral + clearance, -limit, limit);
        const leftRoom = Math.abs(left - closing.lateral);
        const rightRoom = Math.abs(right - closing.lateral);
        const prefersRight = car.lateral >= closing.lateral;
        const preferred = prefersRight ? right : left;
        const preferredRoom = prefersRight ? rightRoom : leftRoom;
        this.aimOverride =
          preferredRoom >= 1.6
            ? preferred
            : leftRoom >= rightRoom
              ? left
              : right;
        const lineHere = this.track.racingLine.offsets[index % n] * 0.85;
        avoidTarget = clamp((this.aimOverride - lineHere) / Math.max(1, limit), -1, 1);
      }
      // Follow at a real gap instead of waiting for the bumper to touch. A time
      // gap avoids braking for a car that is merely sitting 8 m ahead at the
      // same speed, which is exactly what the grid does for the first seconds.
      // A car alongside in the next lane is not a reason to slow down. The
      // close-gap brake used centre distance only, so a pass at 2.5 m lateral
      // and half a metre ahead put the pole car on the brakes at 110 km/h and
      // dropped it into the pack. Only brake for a car actually in this lane.
      const sameLane =
        closestSide < car.collisionHalfWidth + 0.45 && closestForward > car.collisionHalfLength * 0.8;
      if (closingSpeed > 0.2 || (sameLane && closest < 5)) {
        const ttc = closest / Math.max(0.5, closingSpeed);
        if (closingSpeed > 0.2 && ttc < 0.7) trafficBrake = 0.45;
        else if (closingSpeed > 0.2 && ttc < 1.4) trafficBrake = 0.2;
        // A five-metre gap at 20 km/h is a grid box, not a reason to brake.
        // The old unconditional close-gap brake had the whole stock field
        // leaning on each other at 20 km/h for the first half of the straight.
        else if (sameLane && closest < 5 && car.speed > 15) trafficBrake = 0.2;
        else if (sameLane && closest < 7 && car.speed > 15) trafficBrake = 0.1;
      }
    }
    if (holdingGridLane) {
      // `avoidTarget` is a fraction of the lateral limit, so convert the car's
      // grid lane into that fraction instead of adding the two (which steered
      // the whole field across the road as soon as they moved). The lane is
      // captured at green, so a nudge cannot make the car chase the edge.
      avoidTarget = clamp((this.gridLane ?? car.lateral) / Math.max(1, car.sample.width * 0.36), -1, 1);
    }

    // Ramp the offset with limited acceleration and velocity, as `Runaround`
    // does, so the car slides across the road instead of stepping sideways.
    const offsetAccMax = 0.0009;
    const offsetVelMax = 0.06;
    const dist = avoidTarget - this.avoidOffset;
    let accel = dist > 0 ? offsetAccMax : -offsetAccMax;
    // Brake the ramp so it stops on the target. The distance must keep its
    // sign here: clamping it positive made the deceleration push the same way
    // as the movement, and the offset ran to full lock with no car in sight.
    if (
      this.avoidOffsetDelta * dist > 0 &&
      Math.abs(dist) > 1e-4 &&
      Math.abs(dist) <= (this.avoidOffsetDelta * this.avoidOffsetDelta) / (2 * offsetAccMax)
    ) {
      accel = -(this.avoidOffsetDelta * this.avoidOffsetDelta) / (2 * dist);
    }
    this.avoidOffsetDelta = clamp(this.avoidOffsetDelta + accel, -offsetVelMax, offsetVelMax);
    this.avoidOffset = clamp(this.avoidOffset + this.avoidOffsetDelta, -1, 1);
    if (Math.abs(dist) < 0.002) this.avoidOffsetDelta = 0;
    if ((this.avoidOffset <= -0.999 && avoidTarget < 0) || (this.avoidOffset >= 0.999 && avoidTarget > 0)) {
      this.avoidOffsetDelta = 0;
    }

    // ------- steering (simplix SteerAngle) --------------------------------
    // Simplix's `AheadDist = oLookBase + v * oLookScale`, but with a shorter
    // base and slope than the reference. The old 12 + 0.42 v looked 26 m ahead
    // at 120 km/h; on Monaco's 10 m road the aim point that far round a corner
    // sat near the white line, so the car cut the corner and ran wide at the
    // exit. Every lap left the road for about 4 s, always at the same corners.
    // At 9 + 0.30 v the car holds the line and is faster everywhere: Monaco
    // 3 s a lap quicker, and no off-track time at Marina Bay or COTA either.
    const aheadDist = clamp(8 + speed * 0.28, 8, 34);
    const aimIndex = (index + Math.max(2, Math.round(aheadDist / ds))) % n;
    const aim = track.samples[aimIndex];
    // At walking pace the car should not lunge at a line that is several metres
    // to one side; blend the aim offset in as it gets moving.
    let aimOffset = this.lineOffset(aimIndex) * Math.min(1, 0.3 + speed / 18);
    if (startT < gridHold + 1.5) {
      // Ease out of the grid lane instead of snapping onto the racing line the
      // moment the hold expires; the abrupt release put four cars on the same
      // piece of road at once.
      const lane = clamp(this.gridLane ?? car.lateral, -car.sample.width * 0.36, car.sample.width * 0.36);
      const blend = clamp((startT - gridHold) / 1.5, 0, 1);
      aimOffset = lane * (1 - blend) + aimOffset * blend;
    }
    if (alongside && startT < 12) {
      // A car alongside on the run to the first corner: hold the lane instead
      // of converging on the racing line. Both columns aimed at the same 4 m
      // offset and rubbed door to door at 100 km/h while the pack was still
      // tight; keeping the current lateral until the road clears lets one of
      // them pull ahead first.
      aimOffset = clamp(car.lateral, -car.sample.width * 0.36, car.sample.width * 0.36);
    }
    if (this.aimOverride !== null) aimOffset = this.aimOverride;
    // Edge guard: if the car is already drifting to the outside of the road,
    // pull the target back towards the middle so there is something to chase
    // before the white line arrives.
    const halfWidth = car.sample.width * 0.5;
    const edgeMargin = Math.abs(car.lateral) - halfWidth * 0.62;
    if (edgeMargin > 0) {
      const inward = car.lateral > 0 ? -1 : 1;
      // Nudge the target back in proportion to how far over the margin the car
      // is. A fixed 0.34 * halfWidth step (2.2 m at Monza) snapped the aim
      // across the road the instant the guard switched on, and the field wove
      // down the straight as the target jumped in and out of the margin.
      aimOffset = clamp(
        aimOffset + inward * Math.min(1.4 * edgeMargin + 0.15, halfWidth * 0.5),
        -car.sample.width * 0.36,
        car.sample.width * 0.36,
      );
    }
    const aimX = aim.pos.x + aim.right.x * aimOffset;
    const aimZ = aim.pos.z + aim.right.z * aimOffset;

    const headingError = wrapAngle(Math.atan2(aimX - car.pos.x, aimZ - car.pos.z) - car.heading);

    // Simplix works in radians of steering command and divides by the car's
    // full lock at the very end. Here the pursuit term is turned into a wheel
    // angle first, so the car's own speed-dependent lock limit still applies.
    const aimDistance = Math.max(5, Math.hypot(aimX - car.pos.x, aimZ - car.pos.z));
    const wheelbase = CAR_CLASSES[car.config.carClass].wheelbase;
    const curvatureCommand = (2 * Math.sin(headingError)) / aimDistance;
    let steerAngle = Math.atan(wheelbase * curvatureCommand);

    if (speed >= 6) {
      // Rotational velocity control: drive the yaw rate the corner asks for.
      // Curvature is stored unsigned, so the corner's turn sign must be
      // applied: without it every left-hander read as a right-hander and the
      // feedback term steered out of the corner. The gain is in radians of
      // wheel angle and also damps pure-pursuit overshoot in slow chicanes.
      const omegaIndex = (index + Math.max(1, Math.round((3 + speed * 0.12) / ds))) % n;
      const here = track.samples[index];
      const ahead = track.samples[omegaIndex];
      const signedK = (-here.turnSign * here.curvature - ahead.turnSign * ahead.curvature) / 2;
      const omega = speed * signedK;
      steerAngle += 0.38 * (omega - car.yawRate);
      // Offset from the line, through simplix's P/D line controller. The
      // error is normalised to half a road width: feeding metres straight into
      // a D gain of 12 at 30 Hz commanded half a turn of lock on a straight.
      const lineError = (this.targetLateral - car.lateral) / Math.max(3, car.sample.width * 0.5);
      const lineCommand = this.linePid.sample(lineError, lineError - this.lastLineError);
      this.lastLineError = lineError;
      // Positive error means the target line is to the right, so this adds
      // right lock. (Subtracting it drove the car away from its own line.)
      steerAngle += clamp(0.1 * Math.atan(lineCommand), -0.09, 0.09);
    }
    this.targetLateral += (aimOffset - this.targetLateral) * Math.min(1, dt * 6);
    this.debug = {
      targetSpeed,
      aimOffset,
      headingError,
      steerAngle,
      avoid: this.avoidOffset,
    };

    // Never ask for more lock than the tyres can hold: the past-grip tail at
    // full stick only scrubs the front tyres and starts the low-speed wobble
    // that ended in the gravel.
    steerAngle = clamp(steerAngle, -car.maxSteerAngle, car.maxSteerAngle);
    // Invert the car's own stick-to-wheel-angle map (grip-scaled in planar
    // mode, linear lock in the sim), so the front wheels reach the angle the
    // controller asked for instead of overshooting in the full-lock tail.
    let steer = clamp(car.steerInputForAngle(steerAngle), -1, 1);
    this.steerOutput += clamp(steer - this.steerOutput, -0.11, 0.11);
    steer = this.steerOutput;

    // ------- brake controller (simplix BrakingForceController) ------------
    // Simplix runs a PID on the cube of the speed error, scaled by a per-speed
    // brake coefficient, so small overshoots barely touch the pedal and large
    // ones go straight to full pressure. The coefficient is expressed here as
    // "metres per second of overspeed that means full brake".
    const overspeed = speed - targetSpeed;
    const fullBrakeError = 2.2;
    let brake = 0;
    let throttle = this.throttleForSpeed(overspeed, speed);

    if (overspeed > 0.15) {
      const demand = Math.pow(overspeed / fullBrakeError, 3);
      brake = clamp(0.15 + this.brakePid.sample(demand, demand - this.lastBrakeDemand), 0, 1);
      this.lastBrakeDemand = demand;
      if (overspeed < 0.35) {
        brake = 0.12;
        throttle = 0.06;
      }
    } else {
      this.lastBrakeDemand = 0;
    }
    if (brake > 0.05) throttle = 0;

    if (trafficBrake > 0 && speed > 9) {
      brake = Math.max(brake, trafficBrake);
      throttle *= 0.4;
    }

    // Grip budget: a slip-based tyre loses lateral grip as longitudinal force
    // rises, so the AI must not ask for full power while the corner needs the
    // whole friction circle sideways.
    const lateralDemand = speed * speed * Math.abs(car.sample.curvature);
    const throttleCap = clamp(1 - 0.9 * (lateralDemand / Math.max(5, car.lateralAccel)), 0.1, 1);
    throttle = Math.min(throttle, throttleCap);
    // The stock class is heavy and low-powered; holding it to 90% throttle at
    // 20 km/h kept it from ever getting rolling. Traction control already
    // handles wheelspin, so let the AI use the full pedal at low speed.
    // Standing start: the launch force ends at walking pace and the low-speed
    // tyre model cannot pull a heavy car on a part-throttle launch. Hold full
    // drive until the car is properly rolling, but only when the road ahead is
    // straight enough to use it (so a start on a short circuit does not put the
    // field in the wall).
    const startStraight = this.profile[index] * pace > 30;
    if (startT < 4 && speed < 22 && startStraight && brake < 0.05) throttle = 1;
    if (startT <= 0) {
      throttle = 0;
      brake = 0;
    }
    if (car.tyreLife < 0.3) throttle = Math.min(throttle, 0.92);

    if (car.offTrack) {
      // Rejoin toward the road ahead, not toward the racing line on the far
      // side of the circuit. Reduced grip does the rest.
      const rejoin = track.samples[(index + Math.max(2, Math.round(14 / ds))) % n];
      const toRoad = Math.atan2(rejoin.pos.x - car.pos.x, rejoin.pos.z - car.pos.z);
      steer = clamp(wrapAngle(toRoad - car.heading) * 2.4 - car.yawRate * 0.25, -1, 1);
      throttle = speed > 16 ? 0.5 : 1;
      brake = speed > 22 ? 0.25 : 0;
    }

    if (car.inPitLane && !this.wantsPit) {
      // A car nudged over the pit line used to be handed full throttle and no
      // brake, which sent it sailing down the pit lane instead of back to the
      // circuit. Treat an accidental entry like an off-track moment and rejoin
      // at the next safe gap.
      const rejoin = track.samples[(index + Math.max(2, Math.round(16 / ds))) % n];
      const toRoad = Math.atan2(rejoin.pos.x - car.pos.x, rejoin.pos.z - car.pos.z);
      steer = clamp(wrapAngle(toRoad - car.heading) * 2.2 - car.yawRate * 0.2, -1, 1);
      throttle = speed > 12 ? 0.5 : 0.9;
      brake = speed > 18 ? 0.2 : 0;
    }

    // A big yaw angle at low speed is a spin, not a corner. Without this the
    // AI kept its foot in it and did donuts at 20 km/h while the field left;
    // lift, point the nose down the road and let the tyres hook up again.
    const headingOff = wrapAngle(trackHeading - car.heading);
    // A big heading error against the track tangent is normal through a chicane;
    // what marks a slide is the car travelling sideways. The old branch fired at
    // 0.55 rad of tangent error at racing speed and answered with full lock,
    // which turned a small slide into a spin and a barrier hit in the faster
    // classes. Watch the body slip instead: countersteer with the direction of
    // travel and get off the power before the rear tyres let go completely.
    // Holding full throttle through a 100 km/h side rub was what sent both cars
    // in a pair off the road.
    const bodySlip = Math.atan2(car.vy, Math.max(1, Math.abs(car.vx)));
    const slipAbs = Math.abs(bodySlip);
    if (slipAbs > 0.1 && !car.offTrack && !car.inPitLane) {
      steer = clamp(steer + clamp(bodySlip * 2, -0.5, 0.5), -1, 1);
      // Only lift once the car is properly sideways. Cutting power at 0.16 rad
      // made a kart pack brake mid-chicane and concertina into one pile.
      if (slipAbs > 0.22) {
        throttle = Math.min(throttle, speed > 10 ? 0.2 : 0.55);
        brake = Math.max(brake, 0.06);
      }
      if (slipAbs > 0.45) {
        throttle = 0;
        brake = Math.max(brake, speed > 15 ? 0.25 : 0.1);
      }
    } else if (Math.abs(headingOff) > 1.25 && speed < 12 && !car.offTrack && !car.inPitLane) {
      // Facing the wrong way at walking pace: turn the nose back to the road.
      steer = clamp(headingOff * 1.4, -0.9, 0.9);
      throttle = Math.min(throttle, 0.6);
    }

    if (this.mistakesEnabled && this.mistakeTimer <= 0 && Math.random() < 0.0007) {
      this.mistakeTimer = 0.55;
      this.mistakeSteer = (Math.random() - 0.5) * 0.2 * (1 - this.skill);
      if (Math.random() < 0.35) throttle *= 0.45;
    }
    if (this.mistakeTimer > 0) steer = clamp(steer + this.mistakeSteer, -1, 1);

    this.cachedInput = { throttle, brake, steer };
    return this.cachedInput;
  }

  /**
   * Drive the pit lane: brake to the 80 km/h limiter, follow the lane ribbon,
   * stop in the box while the crew works, then rejoin at the lane exit. The
   * time spent here is the real cost of the stop.
   */
  private updatePit(speed: number): DriverInput {
    const car = this.car;
    const track = this.track;
    const lane = track.pitLane;
    // The pit controller runs on the 30 Hz decision tick.
    this.pitTimer += 1 / 30;
    if (car.servicing) this.pitStopped = true;
    if (this.pitStopped && !car.servicing) this.pitServiced = true;
    const release = (): DriverInput => {
      this.pitPhase = 'none';
      this.pitRequested = false;
      this.pitTimer = 0;
      this.pitStopped = false;
      this.pitServiced = false;
      this.steerOutput = 0;
      this.car.pitCompound = this.car.getCompound();
      return { throttle: 0, brake: 0, steer: 0 };
    };
    if (lane.length < 4) return release();
    if (this.pitServiced && !car.servicing && !car.inPitLane && !car.pitArmed) return release();
    if ((!this.pitServiced && this.pitTimer > 45) || this.pitTimer > 90) return release();

    let k = 0;
    let best = Infinity;
    for (let i = 0; i < lane.length; i++) {
      const dx = lane[i].x - car.pos.x;
      const dz = lane[i].z - car.pos.z;
      const d = dx * dx + dz * dz;
      if (d < best) {
        best = d;
        k = i;
      }
    }
    const spacing = Math.max(1, this.laneSpacing);
    const span = Math.max(0.0001, pitSpan(track.pitEntryU, track.pitExitU));
    const boxIndex = Math.round((pitSpan(track.pitEntryU, track.pitBoxU) / span) * (lane.length - 1));
    const toBox = (boxIndex - k) * spacing;
    const forwardToEntry = (((track.pitEntryU - car.u) % 1) + 1) % 1 * track.length;
    // Just past the entry line the wrap-around distance is nearly a full lap;
    // that is not "before the entry", it is already in the entry zone.
    const pastEntry = forwardToEntry > track.length * 0.9;
    if (!this.pitServiced && toBox < -20) return release();

    const aheadM = clamp(9 + speed * 0.3, 9, 30);
    const steps = Math.max(2, Math.round(aheadM / spacing));
    const limiter = 80 / 3.6 - 0.6;
    let targetSpeed = limiter;
    let tx: number;
    let tz: number;
    if (forwardToEntry > 4 && !pastEntry && !car.inPitLane) {
      // Still on the circuit: hold the limiter at the entry line and move to
      // the pit-side edge so the lane can be joined without hitting the wall.
      const toEntry = forwardToEntry;
      const stopDist = Math.max(0, toEntry - 4);
      const entrySpeed = Math.sqrt(limiter * limiter + 2 * 5.5 * stopDist);
      targetSpeed = Math.min(this.profile[car.index] * this.paceFactor(), entrySpeed);
      const blend = clamp(1 - (toEntry - 6) / 80, 0, 1);
      const aheadIndex = (car.index + Math.max(2, Math.round(aheadM / this.ds))) % track.samples.length;
      const s = track.samples[aheadIndex];
      const preLat = track.pitSide * Math.max(0, s.width / 2 - 0.6) * blend;
      tx = s.pos.x + s.right.x * preLat;
      tz = s.pos.z + s.right.z * preLat;
    } else {
      // In the lane: chase a point a few car lengths further down the lane.
      const point = lane[Math.min(lane.length - 1, k + steps)];
      tx = point.x;
      tz = point.z;
      if (!this.pitServiced) {
        if (toBox > 0) {
          targetSpeed = Math.min(limiter, Math.sqrt(2 * 4.2 * Math.max(0, toBox - 2)) + 1.0);
        }
        if (toBox < 14 && car.inPitLane) {
          // Roll gently into the box; once the car is in the window the crew
          // takes over and the physics holds it stationary.
          targetSpeed = car.servicing ? 0 : clamp(Math.max(1.4, toBox * 0.45), 1.4, limiter);
        }
      }
    }

    let throttle = 0;
    let brake = 0;
    const overspeed = speed - targetSpeed;
    if (targetSpeed <= 0.01) {
      throttle = 0;
      brake = speed > 0.2 ? 0.7 : 1;
    } else if (overspeed > 0.15) {
      const demand = Math.pow(overspeed / 2.0, 3);
      brake = clamp(0.12 + this.brakePid.sample(demand, demand - this.lastBrakeDemand), 0, 1);
      this.lastBrakeDemand = demand;
      throttle = 0;
    } else {
      this.lastBrakeDemand = 0;
      throttle = clamp(0.4 + (targetSpeed - speed) * 0.3, 0.3, 0.75);
    }
    if (car.servicing) {
      throttle = 0;
      brake = 1;
    }

    const headingError = wrapAngle(Math.atan2(tx - car.pos.x, tz - car.pos.z) - car.heading);
    const aimDistance = Math.max(4, Math.hypot(tx - car.pos.x, tz - car.pos.z));
    const wheelbase = CAR_CLASSES[car.config.carClass].wheelbase;
    let steerAngle = Math.atan((wheelbase * 2 * Math.sin(headingError)) / aimDistance);
    if (speed >= 4) {
      const signedK = -car.sample.turnSign * car.sample.curvature;
      steerAngle += 0.22 * (speed * signedK - car.yawRate);
    }
    steerAngle = clamp(steerAngle, -car.maxSteerAngle, car.maxSteerAngle);
    let steer = clamp(car.steerInputForAngle(steerAngle), -1, 1);
    this.steerOutput += clamp(steer - this.steerOutput, -0.16, 0.16);
    steer = this.steerOutput;
    this.debug = {
      targetSpeed,
      aimOffset: car.lateral,
      headingError,
      steerAngle,
      avoid: 0,
    };
    return { throttle, brake, steer };
  }

  /** Throttle from the sign and size of the speed error, m/s. */
  private throttleForSpeed(overspeed: number, speed: number): number {
    if (overspeed > 0.15) return 0;
    // Coming up to speed: more error, more throttle, but never a step to full
    // throttle at low speed where the rear tyres would simply spin.
    const urgency = clamp(-overspeed / 6, 0, 1);
    const base = speed < 12 ? 0.6 : 0.78;
    return clamp(base + urgency * (1 - base), 0, 1);
  }
}
