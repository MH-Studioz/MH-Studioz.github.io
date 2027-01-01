import * as THREE from 'three';
import type { RaceCar } from '../physics/vehicle';

/** A fixed pool of soft camera-facing particles: tyre smoke, dust and wet spray. */
const MAX_PUFFS = 300;

type PuffKind = 'smoke' | 'dust' | 'spray';

interface Puff {
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size0: number;
  size1: number;
  alpha: number;
  tintR: number;
  tintG: number;
  tintB: number;
  drag: number;
  rise: number;
}

export class SmokeSystem {
  readonly object: THREE.Points;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private readonly sizes: Float32Array;
  private readonly alphas: Float32Array;
  private readonly positionAttribute: THREE.BufferAttribute;
  private readonly colorAttribute: THREE.BufferAttribute;
  private readonly sizeAttribute: THREE.BufferAttribute;
  private readonly alphaAttribute: THREE.BufferAttribute;
  private readonly puffs: Puff[] = [];
  private readonly emit = new Map<number, number>();
  private readonly wetWeather: boolean;
  private cursor = 0;

  constructor(wetWeather = false) {
    this.wetWeather = wetWeather;
    this.positions = new Float32Array(MAX_PUFFS * 3);
    this.colors = new Float32Array(MAX_PUFFS * 3);
    this.sizes = new Float32Array(MAX_PUFFS);
    this.alphas = new Float32Array(MAX_PUFFS);
    this.geometry = new THREE.BufferGeometry();
    this.positionAttribute = new THREE.BufferAttribute(this.positions, 3);
    this.colorAttribute = new THREE.BufferAttribute(this.colors, 3);
    this.sizeAttribute = new THREE.BufferAttribute(this.sizes, 1);
    this.alphaAttribute = new THREE.BufferAttribute(this.alphas, 1);
    this.positionAttribute.setUsage(THREE.DynamicDrawUsage);
    this.colorAttribute.setUsage(THREE.DynamicDrawUsage);
    this.sizeAttribute.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttribute.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.positionAttribute);
    this.geometry.setAttribute('aColor', this.colorAttribute);
    this.geometry.setAttribute('aSize', this.sizeAttribute);
    this.geometry.setAttribute('aAlpha', this.alphaAttribute);
    this.geometry.setDrawRange(0, 0);
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = aColor;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * 700.0 / max(0.6, -mv.z), 1.0, 240.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          if (d > 0.5) discard;
          float falloff = clamp(1.0 - d * 2.0, 0.0, 1.0);
          float a = falloff * falloff * (3.0 - 2.0 * falloff) * vAlpha;
          if (a < 0.004) discard;
          gl_FragColor = vec4(vColor, a);
        }
      `,
    });
    this.object = new THREE.Points(this.geometry, this.material);
    this.object.name = 'smoke';
    this.object.frustumCulled = false;
    this.object.renderOrder = 3;
  }

  /**
   * Emit smoke when tyres lock or slide, dust when a car runs wide, and spray
   * in wet conditions. All three share one soft-particle pool.
   */
  update(dt: number, cars: RaceCar[], playerIndex = 0): void {
    const step = Math.min(0.05, Math.max(0.001, dt));
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      if (!car) continue;
      const kmh = Math.abs(car.speedKmh);
      const wet = this.wetWeather || car.wetness > 0.12;
      let rate = 0;
      if (wet) {
        if (kmh > 35) rate += Math.min(85, ((kmh - 35) / 165) * 110);
      } else {
        if (kmh > 68 && car.brake > 0.5) {
          rate += (24 + (car.brake - 0.5) * 115) * Math.min(1, 0.4 + (kmh - 68) / 80);
        }
        if (kmh > 48 && Math.abs(car.yawRate) > 0.6) rate += 16;
        if (kmh > 60 && car.onKerb) rate += 8;
        if (kmh > 1.5 && kmh < 40 && car.throttle > 0.85 && car.brake < 0.1) rate += 11;
      }
      if (car.offTrack && kmh > 16) rate += Math.min(34, 8 + (kmh - 16) * 0.12);
      if (i === playerIndex) rate *= 1.1;
      if (rate <= 0) {
        this.emit.set(i, 0);
        continue;
      }
      let budget = Math.min(6, (this.emit.get(i) ?? 0) + rate * step);
      let made = 0;
      while (budget >= 1 && made < 5) {
        budget -= 1;
        made++;
        let kind: PuffKind = 'smoke';
        if (car.offTrack && kmh > 16 && Math.random() < 0.65) kind = 'dust';
        else if (car.onKerb && kmh > 60 && Math.random() < 0.3) kind = 'dust';
        else if (wet) kind = 'spray';
        this.spawn(car, kmh, kind);
      }
      this.emit.set(i, budget);
    }

    let active = 0;
    for (const puff of this.puffs) {
      if (puff.life <= 0) continue;
      puff.life -= step;
      if (puff.life <= 0) continue;
      const drag = Math.exp(-puff.drag * step);
      puff.vx *= drag;
      puff.vz *= drag;
      puff.vy += puff.rise * step;
      puff.x += puff.vx * step;
      puff.y += puff.vy * step;
      puff.z += puff.vz * step;
      if (puff.y < 0.04) {
        puff.y = 0.04;
        puff.vy = Math.abs(puff.vy) * 0.2;
      }
      const age = 1 - puff.life / puff.maxLife;
      const grow = 1 - (1 - age) * (1 - age);
      const fade = Math.min(1, age / 0.12) * Math.pow(1 - age, 1.25);
      const o = active * 3;
      this.positions[o] = puff.x;
      this.positions[o + 1] = puff.y;
      this.positions[o + 2] = puff.z;
      const lift = 0.9 + age * 0.18;
      this.colors[o] = Math.min(1, puff.tintR * lift);
      this.colors[o + 1] = Math.min(1, puff.tintG * lift);
      this.colors[o + 2] = Math.min(1, puff.tintB * lift);
      this.sizes[active] = puff.size0 + (puff.size1 - puff.size0) * grow;
      this.alphas[active] = puff.alpha * fade;
      active++;
      if (active >= MAX_PUFFS) break;
    }
    this.positionAttribute.needsUpdate = true;
    this.colorAttribute.needsUpdate = true;
    this.sizeAttribute.needsUpdate = true;
    this.alphaAttribute.needsUpdate = true;
    this.geometry.setDrawRange(0, active);
  }

  private allocatePuff(): Puff {
    let puff: Puff;
    if (this.puffs.length < MAX_PUFFS) {
      puff = {
        life: 0, maxLife: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
        size0: 0.2, size1: 0.8, alpha: 0.3, tintR: 0.8, tintG: 0.8, tintB: 0.82,
        drag: 2, rise: 0.4,
      };
      this.puffs.push(puff);
    } else {
      puff = this.puffs[this.cursor % MAX_PUFFS];
      this.cursor = (this.cursor + 1) % MAX_PUFFS;
      for (let n = 0; n < 30; n++) {
        const candidate = this.puffs[(this.cursor + n) % MAX_PUFFS];
        if (candidate.life <= 0) {
          puff = candidate;
          break;
        }
      }
    }
    return puff;
  }

  /** Dark, lazy smoke left behind by an exhaust backfire. */
  exhaustPuff(x: number, y: number, z: number, vx: number, vy: number, vz: number, scale = 1): void {
    const puff = this.allocatePuff();
    puff.x = x;
    puff.y = y;
    puff.z = z;
    puff.vx = vx + (Math.random() - 0.5) * 0.9;
    puff.vy = vy + 0.25 + Math.random() * 0.5;
    puff.vz = vz + (Math.random() - 0.5) * 0.9;
    puff.tintR = 0.16 + Math.random() * 0.07;
    puff.tintG = 0.17 + Math.random() * 0.07;
    puff.tintB = 0.2 + Math.random() * 0.07;
    puff.alpha = 0.24 + Math.random() * 0.12;
    puff.size0 = 0.12 * scale;
    puff.size1 = (0.8 + Math.random() * 0.55) * scale;
    puff.maxLife = 0.45 + Math.random() * 0.5;
    puff.drag = 1.8;
    puff.rise = 0.85;
    puff.life = puff.maxLife;
  }

  private spawn(car: RaceCar, kmh: number, kind: PuffKind): void {
    const puff = this.allocatePuff();
    const fx = Math.sin(car.heading);
    const fz = Math.cos(car.heading);
    const rx = Math.cos(car.heading);
    const rz = -Math.sin(car.heading);
    const speed = Math.max(0, car.speed);
    let along: number;
    let lateral: number;
    if (kind === 'dust') {
      along = (Math.random() < 0.55 ? -1 : 1) * (1.35 + Math.random() * 0.2);
      lateral = (Math.random() < 0.5 ? -1 : 1) * 0.76;
      puff.tintR = 0.6 + Math.random() * 0.08;
      puff.tintG = 0.5 + Math.random() * 0.07;
      puff.tintB = 0.34 + Math.random() * 0.06;
      puff.alpha = 0.34 + Math.random() * 0.12;
      puff.size0 = 0.26;
      puff.size1 = 1.35 + Math.random() * 0.55;
      puff.maxLife = 0.75 + Math.random() * 0.6;
      puff.drag = 1.7;
      puff.rise = 0.5;
    } else if (kind === 'spray') {
      along = -1.62 + Math.random() * 0.1;
      lateral = (Math.random() < 0.5 ? -1 : 1) * (0.72 + Math.random() * 0.12);
      puff.tintR = 0.78 + Math.random() * 0.08;
      puff.tintG = 0.85 + Math.random() * 0.07;
      puff.tintB = 0.92 + Math.random() * 0.06;
      puff.alpha = 0.2 + Math.random() * 0.12;
      puff.size0 = 0.18;
      puff.size1 = 0.8 + Math.random() * 0.55;
      puff.maxLife = 0.35 + Math.random() * 0.4;
      puff.drag = 2.4;
      puff.rise = 0.2;
    } else {
      const frontWheel = Math.random() < 0.5;
      along = frontWheel ? 1.45 : -1.62 + Math.random() * 0.15;
      lateral = (Math.random() < 0.5 ? -1 : 1) * (frontWheel ? 0.78 : 0.72 + Math.random() * 0.1);
      puff.tintR = 0.82 + Math.random() * 0.07;
      puff.tintG = 0.82 + Math.random() * 0.07;
      puff.tintB = 0.84 + Math.random() * 0.07;
      puff.alpha = 0.36 + Math.random() * 0.14;
      puff.size0 = 0.18;
      puff.size1 = 1.1 + Math.random() * 0.65;
      puff.maxLife = 0.55 + Math.random() * 0.45;
      puff.drag = 2.1;
      puff.rise = 0.55;
    }
    puff.x = car.pos.x + fx * along + rx * lateral + (Math.random() - 0.5) * 0.2;
    puff.z = car.pos.z + fz * along + rz * lateral + (Math.random() - 0.5) * 0.2;
    puff.y = car.pos.y + 0.08 + Math.random() * 0.12;
    const carry = kind === 'spray' ? 0.55 : 0.3;
    const scatter = kind === 'dust' ? 1.6 : 0.9;
    puff.vx = fx * speed * carry + rx * ((Math.random() - 0.5) * scatter) + (Math.random() - 0.5) * 0.4;
    puff.vz = fz * speed * carry + rz * ((Math.random() - 0.5) * scatter) + (Math.random() - 0.5) * 0.4;
    puff.vy = (kind === 'dust' ? 0.8 : kind === 'spray' ? 0.5 : 0.9) + Math.random() * 0.8 + Math.min(1.4, kmh * 0.004);
    puff.life = puff.maxLife;
  }

  clear(): void {
    for (const puff of this.puffs) puff.life = 0;
    this.emit.clear();
    this.geometry.setDrawRange(0, 0);
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
