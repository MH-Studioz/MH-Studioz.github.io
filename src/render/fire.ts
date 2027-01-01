import * as THREE from 'three';
import { CAR_CLASSES } from '../garage/carConfig';
import type { RaceCar } from '../physics/vehicle';
import type { CarVisual } from './carVisual';
import type { SmokeSystem } from './smoke';
import type { SparkSystem } from './sparks';

/**
 * Exhaust fire: hot blue jets while the engine is on load, orange afterfire on
 * upshifts, downshift blips, throttle lifts and the rev limiter. Every tongue
 * is a camera-facing streamer that is bent along its velocity, so flames trail
 * the pipe, curl up with buoyancy and break into torn licks at the tip.
 */
const MAX_FLAMES = 720;
/** Lower particle cap for coarse-pointer devices. */
const LOW_FLAMES = 300;

interface Flame {
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  width: number;
  length: number;
  heat: number;
  alpha: number;
  seed: number;
  drag: number;
  buoyancy: number;
}

interface FlameCarState {
  prevGear: number;
  prevThrottle: number;
  prevRpm: number;
  shiftGap: number;
  liftCooldown: number;
  limiterCooldown: number;
  jetAcc: number[];
}

const FLAME_VERTEX = `
  attribute vec2 aUv;
  attribute float aSeed;
  attribute float aHeat;
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vSeed;
  varying float vHeat;
  varying float vAlpha;
  void main() {
    vUv = aUv;
    vSeed = aSeed;
    vHeat = aHeat;
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLAME_FRAGMENT = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vSeed;
  varying float vHeat;
  varying float vAlpha;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    for (int i = 0; i < __OCTAVES__; i++) {
      sum += valueNoise(p) * amp;
      p = p * 2.03 + vec2(11.7, 7.3);
      amp *= 0.5;
    }
    return sum / __NORM__;
  }

  void main() {
    // vUv.x runs across the streamer, vUv.y from the nozzle (0) to the tip (1).
    float ny = clamp(vUv.y, 0.0, 1.0);
    float nx = (vUv.x - 0.5) * 2.0;
    float t = uTime * (3.4 + 2.8 * vHeat);

    // Turbulent flow travelling toward the tip. Bend the streamer centre line
    // with low-frequency noise, then erode its edges with finer noise.
    vec2 q = vec2(nx * 1.55 + vSeed * 13.7, ny * 2.5 - t * 1.9 + vSeed * 5.1);
    float warp = fbm(q) - 0.5;
    float fine = fbm(q * 1.75 + vec2(4.2, t * 0.85));
    float centred = nx + warp * 0.62 * (0.22 + ny * 0.95);

    // Flame silhouette: anchored at the pipe, swelling just outside it and
    // tapering into a point. Noise widens and narrows the body as it flickers.
    float profile = pow(max(0.0, 1.0 - ny), 0.72) * (0.7 + 0.3 * smoothstep(0.0, 0.22, ny));
    float halfWidth = profile * (0.72 + 0.42 * fine);
    float d = halfWidth - abs(centred);
    float body = smoothstep(0.0, 0.2, d);
    body *= smoothstep(0.0, 0.055, ny);
    body *= 1.0 - smoothstep(0.86, 1.0, ny);

    // Torn tongues at the tail instead of a clean cone.
    float lick = smoothstep(0.24, 0.6, fine + (1.0 - ny) * 0.52);
    body *= mix(1.0, lick, smoothstep(0.26, 0.96, ny));

    // Hot inner core close to the nozzle.
    float core = smoothstep(0.27, 0.02, d) * (1.0 - smoothstep(0.0, 0.74, ny));

    vec3 deepRed = vec3(0.45, 0.04, 0.005);
    vec3 orange = vec3(1.3, 0.32, 0.03);
    vec3 amber = vec3(1.55, 0.8, 0.2);
    vec3 blueHot = vec3(0.28, 0.58, 1.3);
    vec3 whiteHot = vec3(1.25, 1.3, 1.4);

    vec3 col = mix(amber, orange, smoothstep(0.0, 0.38, ny));
    col = mix(col, deepRed, smoothstep(0.42, 1.0, ny) * 0.82);
    vec3 coreCol = mix(whiteHot, blueHot, vHeat * 0.85);
    col = mix(col, coreCol, clamp(core * (0.45 + vHeat * 0.45), 0.0, 1.0));
    // A blue collar where a hot jet leaves the pipe.
    col = mix(col, blueHot, (1.0 - smoothstep(0.0, 0.2, ny)) * (0.18 + 0.55 * vHeat) * smoothstep(0.0, 0.26, d));

    float alpha = body * (0.5 + 0.4 * core) * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export class FlameSystem {
  readonly object = new THREE.Group();
  private readonly mesh: THREE.Mesh;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly positions: Float32Array;
  private readonly uvs: Float32Array;
  private readonly seeds: Float32Array;
  private readonly heats: Float32Array;
  private readonly alphas: Float32Array;
  private readonly positionAttribute: THREE.BufferAttribute;
  private readonly uvAttribute: THREE.BufferAttribute;
  private readonly seedAttribute: THREE.BufferAttribute;
  private readonly heatAttribute: THREE.BufferAttribute;
  private readonly alphaAttribute: THREE.BufferAttribute;
  private readonly flames: Flame[] = [];
  private readonly states: FlameCarState[] = [];
  private readonly flashLight: THREE.PointLight;
  private capacity: number;
  private lowDetail: boolean;
  private cursor = 0;
  private time = 0;
  private flash = 0;
  private flashPeak = 0;
  private readonly flashPosition = new THREE.Vector3();
  private readonly camPos = new THREE.Vector3();
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();

  constructor(lowDetail = false) {
    this.object.name = 'exhaust-fire';
    this.lowDetail = lowDetail;
    this.capacity = lowDetail ? LOW_FLAMES : MAX_FLAMES;
    this.positions = new Float32Array(MAX_FLAMES * 4 * 3);
    this.uvs = new Float32Array(MAX_FLAMES * 4 * 2);
    this.seeds = new Float32Array(MAX_FLAMES * 4);
    this.heats = new Float32Array(MAX_FLAMES * 4);
    this.alphas = new Float32Array(MAX_FLAMES * 4);
    this.geometry = new THREE.BufferGeometry();
    this.positionAttribute = new THREE.BufferAttribute(this.positions, 3);
    this.uvAttribute = new THREE.BufferAttribute(this.uvs, 2);
    this.seedAttribute = new THREE.BufferAttribute(this.seeds, 1);
    this.heatAttribute = new THREE.BufferAttribute(this.heats, 1);
    this.alphaAttribute = new THREE.BufferAttribute(this.alphas, 1);
    this.positionAttribute.setUsage(THREE.DynamicDrawUsage);
    this.uvAttribute.setUsage(THREE.DynamicDrawUsage);
    this.seedAttribute.setUsage(THREE.DynamicDrawUsage);
    this.heatAttribute.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttribute.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.positionAttribute);
    this.geometry.setAttribute('aUv', this.uvAttribute);
    this.geometry.setAttribute('aSeed', this.seedAttribute);
    this.geometry.setAttribute('aHeat', this.heatAttribute);
    this.geometry.setAttribute('aAlpha', this.alphaAttribute);
    const indices = new Uint32Array(MAX_FLAMES * 6);
    for (let i = 0; i < MAX_FLAMES; i++) {
      const v = i * 4;
      const o = i * 6;
      indices[o] = v;
      indices[o + 1] = v + 1;
      indices[o + 2] = v + 2;
      indices[o + 3] = v;
      indices[o + 4] = v + 2;
      indices[o + 5] = v + 3;
    }
    this.geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    this.geometry.setDrawRange(0, 0);
    const fragmentShader = FLAME_FRAGMENT
      .replace('__OCTAVES__', lowDetail ? '2' : '3')
      .replace('__NORM__', lowDetail ? '0.75' : '0.875');
    this.material = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: FLAME_VERTEX,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'flame-streamers';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.flashLight = new THREE.PointLight('#ff8a3a', 0, 10, 2);
    this.object.add(this.mesh);
    this.object.add(this.flashLight);
  }

  update(
    dt: number,
    cars: RaceCar[],
    playerIndex: number,
    visuals: CarVisual[],
    camera: THREE.Camera,
    sparks: SparkSystem,
    smoke: SmokeSystem,
  ): void {
    const step = Math.min(0.05, Math.max(0.001, dt));
    this.time += step;
    this.material.uniforms.uTime.value = this.time;
    camera.getWorldPosition(this.camPos);

    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      const visual = visuals[i];
      if (!car || !visual) continue;
      let st = this.states[i];
      if (!st) {
        st = {
          prevGear: car.gear,
          prevThrottle: car.throttle,
          prevRpm: car.rpm,
          shiftGap: 0,
          liftCooldown: 0,
          limiterCooldown: 0,
          jetAcc: [],
        };
        this.states[i] = st;
      }
      st.shiftGap = Math.max(0, st.shiftGap - step);
      st.liftCooldown = Math.max(0, st.liftCooldown - step);
      st.limiterCooldown = Math.max(0, st.limiterCooldown - step);

      const spec = CAR_CLASSES[car.config.carClass];
      const maxRpm = spec.maxRpm;
      const kmh = Math.abs(car.speedKmh);
      const dxCam = car.pos.x - this.camPos.x;
      const dzCam = car.pos.z - this.camPos.z;
      const cameraDistance = Math.hypot(dxCam, dzCam);
      const visible = cameraDistance < 520;

      const fx = Math.sin(car.heading);
      const fz = Math.cos(car.heading);
      const rx = Math.cos(car.heading);
      const rz = -Math.sin(car.heading);
      const carVx = fx * car.vx + rx * car.vy;
      const carVz = fz * car.vx + rz * car.vy;

      if (visible) {
        // A gear change unloads the exhaust and lights unburnt fuel on the way
        // out. Downshifts and high-rev upshifts give the biggest pops.
        const gearChanged = car.gear !== st.prevGear && kmh > 8 && st.shiftGap <= 0;
        let burst = 0;
        let burstHeat = 0.34;
        if (gearChanged) {
          st.shiftGap = 0.045;
          if (
            car.gear > st.prevGear &&
            st.prevThrottle > 0.35 &&
            st.prevRpm > maxRpm * 0.42 &&
            Math.random() < 0.78
          ) {
            burst = 0.45 + 0.35 * Math.min(1, st.prevRpm / maxRpm);
            burstHeat = 0.34;
            st.liftCooldown = Math.max(st.liftCooldown, 0.1);
          } else if (car.gear < st.prevGear && st.prevRpm > maxRpm * 0.4 && Math.random() < 0.84) {
            burst = 0.8 + 0.45 * Math.min(1, st.prevRpm / maxRpm);
            burstHeat = 0.28;
            st.liftCooldown = Math.max(st.liftCooldown, 0.14);
          }
        }
        const lifted =
          st.prevThrottle > 0.6 && car.throttle < 0.2 && st.prevRpm > maxRpm * 0.48 && kmh > 35;
        if (lifted && st.liftCooldown <= 0) {
          burst = Math.max(burst, 0.85);
          burstHeat = 0.42;
          st.liftCooldown = 0.34;
        }
        if (
          car.throttle > 0.82 &&
          car.rpm > maxRpm * 0.985 &&
          kmh > 12 &&
          st.limiterCooldown <= 0
        ) {
          burst = Math.max(burst, 0.3);
          burstHeat = 0.58;
          st.limiterCooldown = 0.055 + Math.random() * 0.075;
        }
        if (burst > 0) {
          this.emitBurst(
            i,
            playerIndex,
            car,
            visual,
            burst,
            burstHeat,
            carVx,
            carVz,
            rx,
            rz,
            cameraDistance,
            sparks,
            smoke,
          );
        }

        // Continuous jet on load: thin, blue and flickering. ERS deployment
        // adds a hotter, slightly longer cone.
        const outletCount = Math.max(1, visual.exhausts.length);
        while (st.jetAcc.length < outletCount) st.jetAcc.push(Math.random());
        if (kmh > 6 && car.throttle > 0.32) {
          const rpmNorm = Math.min(1.08, car.rpm / maxRpm);
          const rpmHeat = THREE.MathUtils.smoothstep(rpmNorm, 0.3, 0.92);
          const load = car.throttle * (0.2 + 0.8 * rpmHeat);
          const ers =
            spec.ers && car.ers > 0.01 && car.throttle > 0.65 && car.speed > 16 ? 1 : 0;
          // Far AI jets are tiny on a phone, so slow them down there.
          const jetScale = this.lowDetail && i !== playerIndex && cameraDistance > 45 ? 0.45 : 1;
          const rate = (5 + 28 * load) * (0.8 + 0.35 * ers) * jetScale;
          for (let e = 0; e < outletCount; e++) {
            st.jetAcc[e] += rate * step;
            let made = 0;
            while (st.jetAcc[e] >= 1 && made < 4) {
              st.jetAcc[e] -= 1;
              made++;
              this.emitJet(visual, e, carVx, carVz, rx, rz, load, ers);
            }
            if (st.jetAcc[e] > 0.95) st.jetAcc[e] = 0.95;
          }
        }
      }

      st.prevGear = car.gear;
      st.prevThrottle = car.throttle;
      st.prevRpm = car.rpm;
    }

    this.updateParticles(step);

    this.flash = Math.max(0, this.flash - step);
    const flashNow = this.flash > 0 ? Math.pow(Math.min(1, this.flash / 0.26), 1.4) : 0;
    this.flashLight.intensity = flashNow * this.flashPeak;
    this.flashLight.position.copy(this.flashPosition);
  }

  private emitJet(
    visual: CarVisual,
    outlet: number,
    carVx: number,
    carVz: number,
    rx: number,
    rz: number,
    load: number,
    ers: number,
  ): void {
    visual.exhaustPose(outlet, this.tmpPos, this.tmpDir);
    const scale = THREE.MathUtils.clamp((visual.exhausts[outlet]?.radius ?? 0.045) / 0.045, 0.72, 1.42);
    const dir = this.tmpDir;
    const jx = (Math.random() - 0.5) * 0.16;
    const jy = 0.08 + Math.random() * 0.12;
    const jz = (Math.random() - 0.5) * 0.16;
    const dx = dir.x + jx;
    const dy = dir.y + jy;
    const dz = dir.z + jz;
    const dl = Math.hypot(dx, dy, dz) || 1;
    const nx = dx / dl;
    const ny = dy / dl;
    const nz = dz / dl;
    const outSpeed = (5.5 + Math.random() * 4.5 + load * 5.5) * (0.9 + 0.25 * ers);
    const lateral = (Math.random() - 0.5) * 1.5;
    this.spawnFlame(
      this.tmpPos.x + nx * 0.02,
      this.tmpPos.y + ny * 0.02,
      this.tmpPos.z + nz * 0.02,
      carVx * 0.9 + nx * outSpeed + rx * lateral,
      ny * outSpeed * 0.35 + 0.25 + Math.random() * 0.4,
      carVz * 0.9 + nz * outSpeed + rz * lateral,
      (0.06 + Math.random() * 0.03) * scale * (0.8 + load * 0.3 + ers * 0.2),
      (0.16 + Math.random() * 0.14 + load * 0.3) * scale * (1 + ers * 0.15),
      0.06 + Math.random() * 0.04 + load * 0.02,
      Math.min(1, 0.78 + ers * 0.2 + (Math.random() - 0.5) * 0.12),
      0.16 + load * 0.22 + ers * 0.12,
      4.2,
      1.2,
    );
  }

  private emitBurst(
    carIndex: number,
    playerIndex: number,
    car: RaceCar,
    visual: CarVisual,
    strength: number,
    heat: number,
    carVx: number,
    carVz: number,
    rx: number,
    rz: number,
    cameraDistance: number,
    sparks: SparkSystem,
    smoke: SmokeSystem,
  ): void {
    const outlets = Math.max(1, visual.exhausts.length);
    for (let e = 0; e < outlets; e++) {
      visual.exhaustPose(e, this.tmpPos, this.tmpDir);
      const scale = THREE.MathUtils.clamp((visual.exhausts[e]?.radius ?? 0.045) / 0.045, 0.76, 1.5);
      const dir = this.tmpDir;
      const posX = this.tmpPos.x;
      const posY = this.tmpPos.y;
      const posZ = this.tmpPos.z;
      const speedOut = (6.5 + 9 * strength + Math.random() * 3.5) * (0.85 + 0.2 * scale);

      // Bright white-blue kernel right at the pipe mouth.
      this.spawnFlame(
        posX + dir.x * 0.03,
        posY + dir.y * 0.03,
        posZ + dir.z * 0.03,
        carVx * 0.92 + dir.x * speedOut * 0.65,
        0.2 + dir.y * speedOut * 0.4,
        carVz * 0.92 + dir.z * speedOut * 0.65,
        0.065 * scale * (0.9 + 0.3 * strength),
        0.24 * scale * (0.8 + 0.5 * strength),
        0.06 + Math.random() * 0.04,
        1,
        0.95,
        4,
        1.8,
      );

      const count = this.lowDetail && carIndex !== playerIndex
        ? Math.max(1, Math.round(1 + strength * 2.5))
        : Math.max(2, Math.round(2 + strength * 4));
      for (let k = 0; k < count; k++) {
        const spread = (Math.random() - 0.5) * (0.38 + 0.25 * strength);
        const ddx = dir.x + rx * spread + (Math.random() - 0.5) * 0.2;
        const ddy = dir.y + 0.12 + Math.random() * 0.26;
        const ddz = dir.z + rz * spread + (Math.random() - 0.5) * 0.2;
        const dl = Math.hypot(ddx, ddy, ddz) || 1;
        const nx = ddx / dl;
        const ny = ddy / dl;
        const nz = ddz / dl;
        const outSpeed = speedOut * (0.55 + Math.random() * 0.65);
        this.spawnFlame(
          posX,
          posY,
          posZ,
          carVx * 0.92 + nx * outSpeed + (Math.random() - 0.5) * 1.2,
          0.22 + ny * outSpeed * 0.35 + Math.random() * 0.8,
          carVz * 0.92 + nz * outSpeed + (Math.random() - 0.5) * 1.2,
          (0.09 + Math.random() * 0.06) * scale * (0.8 + strength * 0.3),
          (0.36 + Math.random() * 0.32 + strength * 0.3) * scale,
          0.08 + Math.random() * 0.1 + strength * 0.03,
          THREE.MathUtils.clamp(heat + (Math.random() - 0.5) * 0.22, 0.12, 0.85),
          0.62 + Math.random() * 0.25,
          3.1,
          2.8,
        );
      }

      sparks.burst(
        posX,
        posY,
        posZ,
        dir.x,
        dir.y + 0.3,
        dir.z,
        carVx,
        0,
        carVz,
        car.pos.y + 0.02,
        Math.round(2 + strength * 3),
        0.8 + 0.4 * scale,
      );
      if ((!this.lowDetail || carIndex === playerIndex) && (Math.random() < 0.75 || strength > 0.6)) {
        smoke.exhaustPuff(
          posX + dir.x * 0.15,
          posY + 0.05,
          posZ + dir.z * 0.15,
          carVx * 0.68 + dir.x * 3.2,
          0.35,
          carVz * 0.68 + dir.z * 3.2,
          scale * (0.9 + 0.35 * strength),
        );
      }
      if (carIndex === playerIndex || cameraDistance < 22) {
        const life = 0.14 + strength * 0.14;
        if (life >= this.flash) {
          this.flash = life;
          this.flashPeak = strength * (carIndex === playerIndex ? 7 : 2.5);
          this.flashPosition.set(posX + dir.x * 0.35, posY + 0.12, posZ + dir.z * 0.35);
        }
      }
    }
  }

  private spawnFlame(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    width: number,
    length: number,
    life: number,
    heat: number,
    alpha: number,
    drag: number,
    buoyancy: number,
  ): void {
    let flame: Flame;
    if (this.flames.length < this.capacity) {
      flame = {
        life: 0, maxLife: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
        width: 0.1, length: 0.4, heat: 0.5, alpha: 0.6, seed: 0, drag: 3, buoyancy: 2,
      };
      this.flames.push(flame);
    } else {
      flame = this.flames[this.cursor % this.capacity];
      this.cursor = (this.cursor + 1) % this.capacity;
      for (let n = 0; n < 40; n++) {
        const candidate = this.flames[(this.cursor + n) % this.capacity];
        if (candidate.life <= 0) {
          flame = candidate;
          break;
        }
      }
    }
    flame.x = x;
    flame.y = y;
    flame.z = z;
    flame.vx = vx;
    flame.vy = vy;
    flame.vz = vz;
    flame.width = width;
    flame.length = length;
    flame.maxLife = life;
    flame.life = life;
    flame.heat = heat;
    flame.alpha = alpha;
    flame.seed = Math.random();
    flame.drag = drag;
    flame.buoyancy = buoyancy;
  }

  private updateParticles(step: number): void {
    let quads = 0;
    for (const f of this.flames) {
      if (f.life <= 0) continue;
      f.life -= step;
      if (f.life <= 0) continue;
      const drag = Math.exp(-f.drag * step);
      f.vx *= drag;
      f.vz *= drag;
      f.vy = f.vy * drag + f.buoyancy * step;
      f.x += f.vx * step;
      f.y += f.vy * step;
      f.z += f.vz * step;
      if (f.y < 0.03) {
        f.y = 0.03;
        f.vy = Math.abs(f.vy) * 0.25;
      }

      const age = 1 - f.life / f.maxLife;
      const fade = Math.min(1, age / 0.1) * Math.pow(1 - age, 1.15);
      if (fade <= 0.002) continue;
      if (quads >= this.capacity) break;

      // Streamer axis: along the flame's own motion, lifted slightly so the
      // tip curls up as the gas slows.
      let dx = f.vx;
      let dy = f.vy + 0.9;
      let dz = f.vz;
      const dl = Math.hypot(dx, dy, dz) || 1;
      dx /= dl;
      dy /= dl;
      dz /= dl;

      // Camera-facing ribbon: side = direction x (camera - flame).
      let vx = this.camPos.x - f.x;
      let vy = this.camPos.y - f.y;
      let vz = this.camPos.z - f.z;
      const vl = Math.hypot(vx, vy, vz) || 1;
      vx /= vl;
      vy /= vl;
      vz /= vl;
      let sx = dy * vz - dz * vy;
      let sy = dz * vx - dx * vz;
      let sz = dx * vy - dy * vx;
      let sl = Math.hypot(sx, sy, sz);
      if (sl < 0.03) {
        // Looking straight down the flame: fall back to a horizontal side.
        sx = -dz;
        sy = 0;
        sz = dx;
        sl = Math.hypot(sx, sz) || 1;
      }
      sx /= sl;
      sy /= sl;
      sz /= sl;

      const halfWidth = f.width * (0.86 + age * 0.5);
      const length = f.length * (0.7 + age * 0.55);
      const alpha = f.alpha * fade;
      const bx = f.x - dx * length * 0.2;
      const by = f.y - dy * length * 0.2;
      const bz = f.z - dz * length * 0.2;
      const tx = bx + dx * length;
      const ty = by + dy * length;
      const tz = bz + dz * length;

      const v = quads * 4;
      const o = v * 3;
      this.positions[o] = bx - sx * halfWidth;
      this.positions[o + 1] = by - sy * halfWidth;
      this.positions[o + 2] = bz - sz * halfWidth;
      this.positions[o + 3] = bx + sx * halfWidth;
      this.positions[o + 4] = by + sy * halfWidth;
      this.positions[o + 5] = bz + sz * halfWidth;
      this.positions[o + 6] = tx + sx * halfWidth;
      this.positions[o + 7] = ty + sy * halfWidth;
      this.positions[o + 8] = tz + sz * halfWidth;
      this.positions[o + 9] = tx - sx * halfWidth;
      this.positions[o + 10] = ty - sy * halfWidth;
      this.positions[o + 11] = tz - sz * halfWidth;

      const u = v * 2;
      this.uvs[u] = 0;
      this.uvs[u + 1] = 0;
      this.uvs[u + 2] = 1;
      this.uvs[u + 3] = 0;
      this.uvs[u + 4] = 1;
      this.uvs[u + 5] = 1;
      this.uvs[u + 6] = 0;
      this.uvs[u + 7] = 1;
      for (let k = 0; k < 4; k++) {
        this.seeds[v + k] = f.seed;
        this.heats[v + k] = f.heat;
        this.alphas[v + k] = alpha;
      }
      quads++;
    }
    this.positionAttribute.needsUpdate = true;
    this.uvAttribute.needsUpdate = true;
    this.seedAttribute.needsUpdate = true;
    this.heatAttribute.needsUpdate = true;
    this.alphaAttribute.needsUpdate = true;
    this.geometry.setDrawRange(0, quads * 6);
  }

  /** Cut or restore flame detail when device or adaptive quality changes. */
  setLowDetail(low: boolean): void {
    this.lowDetail = low;
    this.capacity = low ? LOW_FLAMES : MAX_FLAMES;
  }

  clear(): void {
    for (const flame of this.flames) flame.life = 0;
    this.states.length = 0;
    this.flash = 0;
    this.geometry.setDrawRange(0, 0);
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
