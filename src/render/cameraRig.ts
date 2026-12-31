import * as THREE from 'three';

export type CameraMode = 'chase' | 'interior' | 'hood' | 'tv';

export const CAMERA_MODES: CameraMode[] = ['chase', 'interior', 'hood', 'tv'];

/**
 * Onboard cameras ride with the car, so they take their offset in car-local
 * metres and are placed rigidly on the car each frame. Smoothing their position
 * made them lag behind the cockpit and clip into the body when the car moved.
 */
interface OnboardCamera {
  eye: [number, number, number];
  look: [number, number, number];
  fov: number;
}

const ONBOARD: Record<'interior' | 'hood', OnboardCamera> = {
  // Driver's eye: low, behind the windscreen, level with the wheel rim.
  interior: { eye: [0, 1.14, -0.55], look: [0, 0.95, 40], fov: 72 },
  // Bonnet: just ahead of the screen, low over the nose.
  hood: { eye: [0, 1.02, 1.78], look: [0, 0.72, 36], fov: 76 },
};

/** Frame-rate independent smoothing toward a target value. */
function damp(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

/** Shortest signed angle from `from` to `to`, in (-PI, PI]. */
function angleDelta(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function dampAngle(current: number, target: number, rate: number, dt: number): number {
  return current + angleDelta(current, target) * (1 - Math.exp(-rate * dt));
}

/**
 * Camera rig for the race views.
 *
 * The chase view is built from a smoothed yaw around the car, not from a
 * smoothed world position. The old rig lerped its position toward a target
 * ahead of the car and added a speed-based lead to hide the resulting lag. The
 * two terms fought each other in corners and under braking, so the camera
 * surged and swung, and the lag changed with frame time. Here the mount stays
 * a fixed distance behind the car, the yaw trails the heading a little, and the
 * view direction leads gently toward the track ahead. Onboard views are rigid.
 * Shake is a smooth sine rumble instead of random per-frame offsets.
 */
export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'chase';
  /** Smoothed camera heading, radians. */
  private yaw = 0;
  /** Smoothed view direction, radians. */
  private lookYaw = 0;
  /** Smoothed chase distance, metres. */
  private back = 5.8;
  /** Smoothed chase height, metres. */
  private height = 1.68;
  private roll = 0;
  private fov = 64;
  private shake = 0;
  private time = 0;
  private initialised = false;
  private readonly pos = new THREE.Vector3();
  private readonly look = new THREE.Vector3();

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(64, aspect, 0.1, 6000);
    this.camera.position.set(0, 8, -12);
  }

  cycle(): CameraMode {
    const idx = CAMERA_MODES.indexOf(this.mode);
    this.mode = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
    return this.mode;
  }

  addShake(amount: number): void {
    this.shake = Math.min(1, this.shake + amount);
  }

  /**
   * `clearBehind` is the distance to the nearest car directly behind, if any.
   * The chase camera pulls in just enough to clear that car's nose and eases
   * back out as the gap opens. With nobody behind it stays at its full mount.
   */
  update(
    dt: number,
    carPos: THREE.Vector3,
    heading: number,
    speed: number,
    clearBehind = Number.POSITIVE_INFINITY,
    longCar = false,
    steerAngle = 0,
    yawRate = 0,
    onKerb = false,
    ahead?: THREE.Vector3,
  ): void {
    const step = Math.max(0, Math.min(0.1, dt));
    this.time += step;
    const speedAbs = Math.abs(speed);
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const rx = Math.cos(heading);
    const rz = -Math.sin(heading);

    if (!this.initialised) {
      this.yaw = heading;
      this.lookYaw = heading;
      this.back = longCar ? 9.8 : 5.8;
      this.height = longCar ? 3.2 : 1.68;
      this.fov = 62;
      this.initialised = true;
    }

    // Direction to the point on the track ahead, relative to the car heading.
    let aheadRel = 0;
    if (ahead) {
      const dx = ahead.x - carPos.x;
      const dz = ahead.z - carPos.z;
      if (dx * dx + dz * dz > 4) aheadRel = angleDelta(heading, Math.atan2(dx, dz));
    }

    let wantFov = 62;
    let wantRoll = 0;

    if (this.mode === 'chase') {
      // Follow the car's heading with a small, frame-rate independent lag.
      this.yaw = dampAngle(this.yaw, heading, 8.5, step);

      // Pull in for a car close behind on the grid, ease back out when clear.
      const minBack = longCar ? 8.0 : 4.6;
      const maxBack = longCar ? 9.8 : 5.8;
      const gap = longCar ? clearBehind - 3.2 : clearBehind - 2.9;
      const wantBack = Number.isFinite(gap) ? Math.max(minBack, Math.min(maxBack, gap)) : maxBack;
      this.back = damp(this.back, wantBack, 5.5, step);

      this.height = damp(this.height, longCar ? 3.2 : 1.68, 5.5, step);
      this.pos.set(
        carPos.x - Math.sin(this.yaw) * this.back,
        carPos.y + this.height,
        carPos.z - Math.cos(this.yaw) * this.back,
      );

      // Aim part-way toward the road ahead and add a small corner lead. Both
      // are angles around the car, so the target cannot overshoot or surge.
      const aheadWeight = 0.26 + Math.min(0.22, speedAbs * 0.003);
      const cornerLead = Math.max(-0.22, Math.min(0.22, yawRate * 0.22 + steerAngle * 0.12));
      const wantLook = heading + Math.max(-0.85, Math.min(0.85, aheadRel)) * aheadWeight + cornerLead;
      this.lookYaw = dampAngle(this.lookYaw, wantLook, 7.5, step);

      const lookDist = (longCar ? 15 : 12) + Math.min(14, speedAbs * 0.16);
      this.look.set(
        carPos.x + Math.sin(this.lookYaw) * lookDist,
        carPos.y + (longCar ? 1.05 : 0.72),
        carPos.z + Math.cos(this.lookYaw) * lookDist,
      );

      // The view opens up with speed: the main cue for how fast the car is going.
      wantFov = 62 + Math.min(18, speedAbs * 0.22);
      wantRoll = Math.max(-0.026, Math.min(0.026, yawRate * 0.05 + steerAngle * 0.04));
    } else if (this.mode === 'interior' || this.mode === 'hood') {
      const rig = ONBOARD[this.mode];
      // Keep the smoothing state near the car so switching back to chase is calm.
      this.yaw = dampAngle(this.yaw, heading, 12, step);
      this.lookYaw = dampAngle(this.lookYaw, heading, 12, step);
      // Rigid mount: no positional lag, so the view never drifts into the body.
      this.pos.set(
        carPos.x + fx * rig.eye[2] + rx * rig.eye[0],
        carPos.y + rig.eye[1],
        carPos.z + fz * rig.eye[2] + rz * rig.eye[0],
      );
      this.look.set(
        carPos.x + fx * rig.look[2] + rx * rig.look[0],
        carPos.y + rig.look[1],
        carPos.z + fz * rig.look[2] + rz * rig.look[0],
      );
      wantFov = rig.fov;
    } else {
      // Broadcast view: high, wide and slower to swing around the car.
      this.yaw = dampAngle(this.yaw, heading, 3.0, step);
      const wantLook = heading + Math.max(-0.7, Math.min(0.7, aheadRel)) * 0.35;
      this.lookYaw = dampAngle(this.lookYaw, wantLook, 3.2, step);
      this.pos.set(
        carPos.x - Math.sin(this.yaw) * 16,
        carPos.y + 17,
        carPos.z - Math.cos(this.yaw) * 16,
      );
      this.look.set(
        carPos.x + Math.sin(this.lookYaw) * 10,
        carPos.y + 0.8,
        carPos.z + Math.cos(this.lookYaw) * 10,
      );
      wantFov = 70;
    }

    // Kerb rumble: a small, speed-scaled shake while a wheel is on a kerb.
    if (onKerb && speedAbs > 8) {
      this.shake = Math.max(this.shake, Math.min(0.42, 0.12 + speedAbs * 0.003));
    }
    this.shake *= Math.exp(-step * 2.6);
    if (this.shake < 0.001) this.shake = 0;
    if (this.shake > 0) {
      // Smooth rumble: two detuned sines per axis, so it stays continuous
      // from frame to frame instead of firing random offsets at frame rate.
      const amp = this.shake * 0.11;
      const t = this.time;
      const nx = Math.sin(t * 53.0) * 0.6 + Math.sin(t * 79.0 + 1.3) * 0.4;
      const ny = Math.sin(t * 67.0 + 0.6) * 0.6 + Math.sin(t * 97.0 + 2.1) * 0.4;
      this.pos.x += Math.cos(this.yaw) * nx * amp;
      this.pos.z += -Math.sin(this.yaw) * nx * amp;
      this.pos.y += ny * amp * 0.55;
    }

    this.fov = damp(this.fov, wantFov, 5, step);
    this.roll = damp(this.roll, wantRoll, 4.5, step);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    if (Math.abs(this.roll) > 0.0002) this.camera.rotateZ(this.roll);
    this.camera.fov = this.fov;
    this.camera.updateProjectionMatrix();
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
