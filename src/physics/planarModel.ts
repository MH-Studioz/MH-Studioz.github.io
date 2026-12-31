import type { TrackData, TrackSample } from '../tracks/types';

/**
 * Planar two-axle handling model, used when the experimental physics flag is
 * on. It is deliberately much smaller than the raycast vehicle:
 *
 * - steering is normalised to the grip the tyres actually have, so full lock
 *   at 200 km/h is ~1.2 deg instead of 9;
 * - the yaw rate is produced by front and rear axle forces, not by a kinematic
 *   bicycle model, so the front can wash out (understeer) and the rear can go
 *   (oversteer) independently;
 * - the slip curve peaks at `PLANAR_PEAK_SLIP` and then falls away, so a slide
 *   is a real state rather than a flat plateau.
 *
 * Everything here is in the car frame: x = forward, y = right, yaw positive to
 * the right, matching `RaceCar` and `TrackSample.right`.
 */

/** Peak lateral slip the tyres make force at, radians (~6.6 deg). */
export const PLANAR_PEAK_SLIP = 0.115;
/** How fast force falls past the peak; 0.42 keeps ~60% at 4x peak slip. */
const FALLOFF = 0.3;
/** Yaw damping from the carcass and aero, 1/s. */
const YAW_DAMPING = 0.95;
/** The car may never rotate faster than this multiple of the grip-limited yaw. */
const YAW_CEILING = 1.6;

/** Peak-then-falloff normalised lateral force. Sign follows the slip angle. */
export function planarTyreCurve(slipAngle: number): number {
  const a = Math.abs(slipAngle);
  if (a < 1e-6) return 0;
  const s = a / PLANAR_PEAK_SLIP;
  const B = 6.5;
  const C = 1.5;
  const E = 0.85;
  const x = B * s;
  const raw = Math.sin(C * Math.atan(x - E * (x - Math.atan(x))));
  const px = B;
  const peak = Math.sin(C * Math.atan(px - E * (px - Math.atan(px))));
  const normalised = Math.max(0, raw / Math.max(1e-6, peak));
  const falloff = s <= 1 ? 1 : Math.pow(Math.min(s, 4), -FALLOFF);
  return Math.sign(slipAngle) * normalised * falloff;
}

export interface PlanarSteerOptions {
  /** Driver stick, -1..1. */
  input: number;
  /** Forward speed, m/s. */
  speed: number;
  /** Largest lock the geometry allows at this speed, radians. */
  mechanical: number;
  /** Lateral acceleration the tyres can hold right now, m/s². */
  lateralAccel: number;
  wheelbase: number;
  /** 1 means full lock asks for exactly the grip limit. */
  authority?: number;
}

/**
 * Grip-normalised steering. At any speed the wheel stops at the angle that asks
 * for the grip available, so the whole travel is usable instead of the outer
 * 85% being an instant spin.
 */
export function planarSteerAngle(opts: PlanarSteerOptions): number {
  const v2 = Math.max(25, opts.speed * opts.speed);
  const gripAngle = Math.atan((opts.wheelbase * opts.lateralAccel * (opts.authority ?? 1)) / v2);
  // The top of the travel asks past the grip angle, as the sim does. Without
  // it full lock was exactly the grip limit: the car cornered at the limit and
  // never scrubbed, so a 200 km/h full-lock moment ended at 169 km/h instead
  // of washing speed off. 60% past peak is enough to make the front give up.
  const pastGrip = 1 + 0.6 * Math.max(0, Math.min(1, (Math.abs(opts.input) - 0.78) / 0.22));
  const max = Math.min(opts.mechanical, gripAngle * pastGrip);
  // Linear stick: the old 1.15 exponent shaved the first quarter of the travel,
  // which read as a dead zone on a pad or a wheel.
  return opts.input * max;
}

/**
 * Inverse of `planarSteerAngle`: the stick (-1..1) that places the front
 * wheels at `angle`. Controllers that work in wheel angle (the AI) use this so
 * the past-grip tail at the end of the travel does not add lock they did not
 * ask for.
 */
export function planarSteerInputFor(angle: number, opts: Omit<PlanarSteerOptions, 'input'>): number {
  if (Math.abs(angle) < 1e-5) return 0;
  const v2 = Math.max(25, opts.speed * opts.speed);
  const gripAngle = Math.atan((opts.wheelbase * opts.lateralAccel * (opts.authority ?? 1)) / v2);
  if (gripAngle < 1e-5) return angle < 0 ? -1 : 1;
  const a = Math.abs(angle);
  const fullAngle = Math.min(opts.mechanical, gripAngle * 1.6);
  let input: number;
  if (a <= 0.78 * gripAngle) {
    // Linear part of the travel: angle = input * min(mechanical, gripAngle).
    input = a / Math.max(1e-5, Math.min(opts.mechanical, gripAngle));
  } else if (a >= fullAngle) {
    input = 1;
  } else {
    let lo = 0.78;
    let hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      const max = Math.min(opts.mechanical, gripAngle * (1 + 0.6 * ((mid - 0.78) / 0.22)));
      if (mid * max < a) lo = mid;
      else hi = mid;
    }
    input = (lo + hi) / 2;
  }
  return angle < 0 ? -input : input;
}

export interface PlanarAxleInput {
  /** Forward speed, m/s (signed). */
  vLong: number;
  /** Lateral speed, m/s (right positive). */
  vLat: number;
  /** Current yaw rate, rad/s. */
  yawRate: number;
  /** Current road-wheel angle, radians. */
  steerAngle: number;
  /** Lateral capacity of each axle after longitudinal use, newtons. */
  frontGrip: number;
  rearGrip: number;
  wheelbase: number;
  cgToFront: number;
  yawInertia: number;
  mass: number;
  /** Stability assist, 0..1. */
  stability: number;
  /** Extra yaw rate added by a handbrake or a deliberate power slide, rad/s². */
  yawKick?: number;
}

export interface PlanarAxleOutput {
  /** Lateral force at the contact patches, newtons (right positive). */
  latForce: number;
  /** New yaw rate, rad/s. */
  yawRate: number;
  /** Body slip angle at the centre of gravity, radians. */
  slipAngle: number;
  /** Front axle slip angle, radians. */
  frontSlip: number;
  /** Rear axle slip angle, radians. */
  rearSlip: number;
  /** Yaw acceleration used by the caller, rad/s². */
  yawAccel: number;
}

/**
 * One step of the two-axle model. Front and rear slip angles are measured from
 * the wheel speed, turned into forces by the peak-and-falloff curve, and the
 * yaw rate integrates their moments. Losing rear grip (power, handbrake) drops
 * the rear force and the car rotates: that is where throttle-on oversteer comes
 * from, rather than from a scripted yaw boost.
 */
export function stepPlanarAxles(input: PlanarAxleInput, dt: number): PlanarAxleOutput {
  const v = Math.max(2.5, Math.abs(input.vLong));
  const cgToRear = Math.max(0.4, input.wheelbase - input.cgToFront);
  const alphaFront = Math.atan2(input.vLat + input.yawRate * input.cgToFront, v) - input.steerAngle;
  const alphaRear = Math.atan2(input.vLat - input.yawRate * cgToRear, v);

  const frontForce = -planarTyreCurve(alphaFront) * input.frontGrip;
  const rearForce = -planarTyreCurve(alphaRear) * input.rearGrip;
  const latForce = frontForce + rearForce;

  const yawTorque = frontForce * input.cgToFront * Math.cos(input.steerAngle) - rearForce * cgToRear;
  let yawRate = input.yawRate + (yawTorque / Math.max(200, input.yawInertia)) * dt;
  yawRate *= 1 - dt * YAW_DAMPING;
  if (input.yawKick) yawRate += input.yawKick * dt;

  const slipAngle = Math.atan2(input.vLat, v);
  // Stability assist pulls the nose back towards the direction of travel.
  // It starts just below peak slip so a slide is caught before the rear lets
  // go, and scales with the assist strength (0 = none).
  const assistStart = PLANAR_PEAK_SLIP * 0.7;
  if (Math.abs(slipAngle) > assistStart) {
    yawRate += Math.sign(slipAngle) * (Math.abs(slipAngle) - assistStart) * input.stability * 4.4 * dt;
  }

  // Hard ceiling: even with no assists the car cannot spin faster than the
  // tyres could ever support. This is what keeps a keyboard slide recoverable.
  const gripYaw = ((input.frontGrip + input.rearGrip) / Math.max(1, input.mass)) / v;
  const ceiling = gripYaw * YAW_CEILING;
  yawRate = Math.max(-ceiling, Math.min(ceiling, yawRate));

  return {
    latForce,
    yawRate,
    slipAngle,
    frontSlip: alphaFront,
    rearSlip: alphaRear,
    yawAccel: (yawRate - input.yawRate) / Math.max(1e-4, dt),
  };
}

export interface PlanarSurface {
  /** Multiplier on the car's mechanical grip. */
  grip: number;
  wetness: number;
  /** DRS may open on this sample. */
  drsAllowed: boolean;
  /** Gravity along the direction of travel, m/s² (positive = uphill). */
  grade: number;
  /** Lateral gravity from banking, m/s² (positive = to the right). */
  bank: number;
}

/**
 * TrackData bridge: everything the planar model needs to know about where the
 * car is, read from the circuit rather than from a flat test plane.
 */
export function planarSurface(
  track: TrackData,
  sample: TrackSample,
  opts: { wetness: number; offTrack: boolean; onKerb: boolean },
): PlanarSurface {
  const gravel = track.surface === 'gravel';
  const rallySurface = gravel ? 0.76 : 1;
  const wetSurface = 1 - opts.wetness * 0.1;
  const kerbGrip = opts.onKerb ? 0.94 : 1;
  const offGrip = gravel ? 0.58 : 0.63;
  const bankRad = (sample.bankDeg * Math.PI) / 180;
  return {
    grip: (opts.offTrack ? offGrip : kerbGrip) * rallySurface * wetSurface,
    wetness: opts.wetness,
    drsAllowed: sample.drs,
    grade: -sample.tangent.y * 9.81,
    bank: -sample.turnSign * 9.81 * Math.sin(bankRad),
  };
}
