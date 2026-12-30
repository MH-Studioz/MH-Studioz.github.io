import * as THREE from 'three';

export type CameraMode = 'chase' | 'interior' | 'hood' | 'tv';

export const CAMERA_MODES: CameraMode[] = ['chase', 'interior', 'hood', 'tv'];

/**
 * Onboard cameras ride with the car, so they take their offset in car-local
 * units (metres) and look straight down the road rather than lagging behind.
 */
interface OnboardCamera {
  eye: [number, number, number];
  look: [number, number, number];
  follow: number;
  fov: number;
}

const ONBOARD: Record<'interior' | 'hood', OnboardCamera> = {
  // Driver's eye: low, behind the windscreen, level with the wheel rim.
  interior: { eye: [0, 1.14, -0.55], look: [0, 0.95, 40], follow: 42, fov: 72 },
  // Bonnet: just ahead of the screen, low over the nose.
  hood: { eye: [0, 1.02, 1.78], look: [0, 0.72, 36], follow: 46, fov: 76 },
};

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  mode: CameraMode = 'chase';
  private look = new THREE.Vector3();
  private pos = new THREE.Vector3();
  private shake = 0;
  /** Smoothed look-into-the-corner offset, metres. */
  private steerLook = 0;
  /** Smoothed camera bank into fast corners, radians. */
  private roll = 0;
  private initialised = false;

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
   * The chase camera normally sits 7.4 m back, which is inside a car sitting on
   * the grid row behind; it pulls in just enough to clear that car's nose and
   * eases back out as the gap opens. With nobody behind it never moves.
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
    const forward = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading));
    const right = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading));
    // The camera opens up with speed. 62 degrees at rest is already a wide
    // chase view; the extra 18 degrees by 300 km/h is the main speed cue.
    const speedFov = 62 + Math.min(18, Math.abs(speed) * 0.22);
    const c = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

    if (!this.initialised) {
      this.pos.copy(carPos).addScaledVector(forward, -8).add(new THREE.Vector3(0, 3.4, 0));
      this.look.copy(carPos).addScaledVector(forward, 8);
      this.initialised = true;
    }

    if (this.mode === 'chase') {
      // Close and low: just behind the rear wing, at the height of the engine
      // cover. The old 7.4 m / 2.7 m perch made a 300 km/h straight look like
      // a drive in a road car.
      // Low, just behind the rear wing, so wing angle and every yaw correction
      // read large. The camera pulls in for a car close behind on the grid.
      const desired = new THREE.Vector3().copy(carPos);
      desired.add(new THREE.Vector3(0, longCar ? 3.2 : 1.68, 0));
      const back = longCar
        ? Math.min(9.8, Math.max(8.0, clearBehind - 3.2))
        : Math.min(5.8, Math.max(4.6, clearBehind - 2.9));
      desired.addScaledVector(forward, -back);
      const followRate = 8.2;
      // Smoothing alone leaves the camera trailing by speed / rate: at
      // 300 km/h that was 10 m behind the 6 m mount, so the car shrank into
      // the distance. Feed the lag back in so the mount stays 6 m back.
      desired.addScaledVector(forward, Math.min(13, Math.abs(speed) / followRate));
      this.pos.lerp(desired, 1 - Math.exp(-dt * followRate));

      const lookTarget = new THREE.Vector3().copy(carPos);
      lookTarget.add(new THREE.Vector3(0, longCar ? 1.05 : 0.72, 0));
      lookTarget.addScaledVector(forward, longCar ? 15 : 12);
      // Aim part-way down the road instead of straight out of the nose. On a
      // straight this is the same line; into a corner it leads the turn and
      // stops the camera swinging after every small heading correction.
      if (ahead) {
        // Lead the corner more at speed; at walking pace keep the car near the
        // centre of the frame instead of aiming across the apex.
        const aheadWeight = 0.3 + Math.min(0.22, Math.abs(speed) * 0.003);
        lookTarget.lerp(
          new THREE.Vector3(ahead.x, carPos.y + (longCar ? 1.4 : 1.0), ahead.z),
          aheadWeight,
        );
      }
      // A small extra lean into the corner. Yaw rate dominates at speed; the
      // steering angle shows the turn at walking pace.
      const wantLean = c(yawRate * 10 + steerAngle * 0.6, -1.8, 1.8);
      this.steerLook += (wantLean - this.steerLook) * Math.min(1, dt * 3.2);
      lookTarget.addScaledVector(right, this.steerLook);
      const lookRate = 7.5;
      lookTarget.addScaledVector(forward, Math.min(14, Math.abs(speed) / lookRate));
      this.look.lerp(lookTarget, 1 - Math.exp(-dt * lookRate));
      this.camera.fov += (speedFov - this.camera.fov) * Math.min(1, dt * 6);
    } else if (this.mode === 'interior' || this.mode === 'hood') {
      const rig = ONBOARD[this.mode];
      const desired = new THREE.Vector3().copy(carPos);
      desired.addScaledVector(forward, rig.eye[2]);
      desired.addScaledVector(right, rig.eye[0]);
      desired.y += rig.eye[1];
      this.pos.lerp(desired, 1 - Math.exp(-dt * rig.follow));
      const lookTarget = new THREE.Vector3().copy(carPos);
      lookTarget.addScaledVector(forward, rig.look[2]);
      lookTarget.y += rig.look[1];
      this.look.lerp(lookTarget, 1 - Math.exp(-dt * (rig.follow - 6)));
      this.camera.fov += (rig.fov - this.camera.fov) * Math.min(1, dt * 6);
    } else {
      const desired = new THREE.Vector3().copy(carPos).addScaledVector(forward, -16);
      desired.y += 17;
      this.pos.lerp(desired, 1 - Math.exp(-dt * 2.4));
      const lookTarget = new THREE.Vector3().copy(carPos).addScaledVector(forward, 9);
      lookTarget.y += 0.8;
      this.look.lerp(lookTarget, 1 - Math.exp(-dt * 4.5));
      this.camera.fov += (70 - this.camera.fov) * Math.min(1, dt * 3);
    }

    // Kerb rumble: a small, speed-scaled shake while a wheel is on a kerb. It
    // is a physical cue, not a random wobble on the straights.
    if (onKerb && Math.abs(speed) > 8) {
      this.shake = Math.max(this.shake, Math.min(0.42, 0.12 + Math.abs(speed) * 0.003));
    }
    this.shake = Math.max(0, this.shake - dt * 2.2);
    const jitter = this.shake * 0.16;
    this.camera.position.copy(this.pos);
    if (jitter > 0.001) {
      this.camera.position.x += (Math.random() - 0.5) * jitter;
      this.camera.position.y += (Math.random() - 0.5) * jitter * 0.6;
    }
    // A faint high-speed buzz and a bank into quick corners make the camera
    // feel bolted to the car instead of gliding behind it.
    const rush = this.mode === 'chase' ? Math.min(0.012, Math.max(0, Math.abs(speed) - 35) * 0.00035) : 0;
    if (rush > 0.0001) {
      this.camera.position.x += (Math.random() - 0.5) * rush;
      this.camera.position.y += (Math.random() - 0.5) * rush;
    }
    this.camera.lookAt(this.look);
    const wantRoll = this.mode === 'tv' ? 0 : Math.max(-0.055, Math.min(0.055, yawRate * 0.085 + steerAngle * 0.16));
    this.roll += (wantRoll - this.roll) * Math.min(1, dt * 6);
    if (Math.abs(this.roll) > 0.0005) this.camera.rotateZ(this.roll);
    this.camera.updateProjectionMatrix();
  }

  resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }
}
