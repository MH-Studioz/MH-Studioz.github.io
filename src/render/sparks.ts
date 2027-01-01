import * as THREE from 'three';
import type { RaceCar } from '../physics/vehicle';

/** A fixed pool of bright additive streaks under the cars, like titanium skid blocks. */
const MAX_SPARKS = 480;

interface Spark {
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ground: number;
  heat: number;
}

export class SparkSystem {
  readonly object: THREE.LineSegments;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.LineBasicMaterial;
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private readonly positionAttribute: THREE.BufferAttribute;
  private readonly colorAttribute: THREE.BufferAttribute;
  private readonly sparks: Spark[] = [];
  private readonly emit = new Map<number, number>();
  private cursor = 0;

  constructor() {
    this.positions = new Float32Array(MAX_SPARKS * 6);
    this.colors = new Float32Array(MAX_SPARKS * 6);
    this.geometry = new THREE.BufferGeometry();
    this.positionAttribute = new THREE.BufferAttribute(this.positions, 3);
    this.colorAttribute = new THREE.BufferAttribute(this.colors, 3);
    this.positionAttribute.setUsage(THREE.DynamicDrawUsage);
    this.colorAttribute.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.positionAttribute);
    this.geometry.setAttribute('color', this.colorAttribute);
    this.geometry.setDrawRange(0, 0);
    this.material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    this.object = new THREE.LineSegments(this.geometry, this.material);
    this.object.name = 'sparks';
    this.object.frustumCulled = false;
    this.object.renderOrder = 4;
  }

  /**
   * Spawn sparks where the plank or a wheel touches the road at speed, on kerbs,
   * under braking and in the gravel, then move them as short falling streaks.
   */
  update(dt: number, cars: RaceCar[], playerIndex = 0): void {
    const step = Math.min(0.05, Math.max(0.001, dt));
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      if (!car) continue;
      const kmh = Math.abs(car.speedKmh);
      let rate = 0;
      if (kmh > 65) rate += ((kmh - 65) / 250) * 64;
      if (kmh > 90 && car.brake > 0.55) rate += 28;
      if (car.onKerb && kmh > 25) rate += 36;
      if (car.offTrack && kmh > 12) rate += 22;
      if (i === playerIndex) rate *= 1.18;
      if (rate <= 0) {
        this.emit.set(i, 0);
        continue;
      }
      let budget = Math.min(8, (this.emit.get(i) ?? 0) + rate * step);
      let made = 0;
      while (budget >= 1 && made < 8) {
        budget -= 1;
        made++;
        this.spawn(car, kmh);
      }
      this.emit.set(i, budget);
    }

    let lines = 0;
    for (const spark of this.sparks) {
      if (spark.life <= 0) continue;
      spark.life -= step;
      if (spark.life <= 0) continue;
      spark.vy -= 17 * step;
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      spark.z += spark.vz * step;
      if (spark.y <= spark.ground) {
        spark.y = spark.ground;
        if (spark.vy < 0) spark.vy *= -0.34;
        spark.vx *= 0.7;
        spark.vz *= 0.7;
        spark.life -= step * 1.6;
      }
      const fade = Math.max(0, Math.min(1, spark.life / spark.maxLife));
      let dx = -spark.vx * 0.036;
      let dy = -spark.vy * 0.036;
      let dz = -spark.vz * 0.036;
      const length = Math.hypot(dx, dy, dz);
      if (length > 1.35) {
        const scale = 1.35 / length;
        dx *= scale;
        dy *= scale;
        dz *= scale;
      }
      const o = lines * 6;
      this.positions[o] = spark.x;
      this.positions[o + 1] = spark.y;
      this.positions[o + 2] = spark.z;
      this.positions[o + 3] = spark.x + dx;
      this.positions[o + 4] = spark.y + dy;
      this.positions[o + 5] = spark.z + dz;
      const bright = fade * fade * (0.75 + spark.heat * 0.65);
      this.colors[o] = Math.min(1.6, 1.45 * bright + 0.12);
      this.colors[o + 1] = Math.min(1.4, (0.72 + spark.heat * 0.22) * bright + 0.06);
      this.colors[o + 2] = Math.min(1.1, (0.22 + spark.heat * 0.4) * bright);
      this.colors[o + 3] = 0.9 * bright;
      this.colors[o + 4] = 0.24 * bright;
      this.colors[o + 5] = 0.03 * bright;
      lines++;
      if (lines >= MAX_SPARKS) break;
    }
    this.positionAttribute.needsUpdate = true;
    this.colorAttribute.needsUpdate = true;
    this.geometry.setDrawRange(0, lines * 2);
  }

  private allocateSpark(): Spark {
    let spark: Spark;
    if (this.sparks.length < MAX_SPARKS) {
      spark = { life: 0, maxLife: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, ground: 0, heat: 1 };
      this.sparks.push(spark);
    } else {
      // Prefer a dead slot; otherwise recycle the oldest in the pool.
      spark = this.sparks[this.cursor % MAX_SPARKS];
      this.cursor = (this.cursor + 1) % MAX_SPARKS;
      for (let n = 0; n < 24; n++) {
        const candidate = this.sparks[(this.cursor + n) % MAX_SPARKS];
        if (candidate.life <= 0) {
          spark = candidate;
          break;
        }
      }
    }
    return spark;
  }

  /** A short burst of hot embers from an exhaust backfire. */
  burst(
    x: number,
    y: number,
    z: number,
    dirX: number,
    dirY: number,
    dirZ: number,
    baseVx: number,
    baseVy: number,
    baseVz: number,
    ground: number,
    count: number,
    speed = 1,
  ): void {
    for (let k = 0; k < count; k++) {
      const spark = this.allocateSpark();
      const speedOut = (2.2 + Math.random() * 5.5) * speed;
      spark.x = x + (Math.random() - 0.5) * 0.08;
      spark.y = y + (Math.random() - 0.5) * 0.08;
      spark.z = z + (Math.random() - 0.5) * 0.08;
      spark.ground = ground;
      spark.vx = baseVx * 0.72 + dirX * speedOut + (Math.random() - 0.5) * 2.2;
      spark.vz = baseVz * 0.72 + dirZ * speedOut + (Math.random() - 0.5) * 2.2;
      spark.vy = baseVy * 0.6 + dirY * speedOut + 0.8 + Math.random() * 2.2;
      spark.maxLife = 0.16 + Math.random() * 0.26;
      spark.life = spark.maxLife;
      spark.heat = 0.55 + Math.random() * 0.45;
    }
  }

  private spawn(car: RaceCar, kmh: number): void {
    const spark = this.allocateSpark();
    const fx = Math.sin(car.heading);
    const fz = Math.cos(car.heading);
    const rx = Math.cos(car.heading);
    const rz = -Math.sin(car.heading);
    const lateral = (Math.random() - 0.5) * (car.onKerb ? 2.0 : 1.6);
    const back = -1.5 - Math.random() * 1.1;
    const speed = Math.max(0, car.speed);
    spark.x = car.pos.x + fx * back + rx * lateral;
    spark.z = car.pos.z + fz * back + rz * lateral;
    spark.y = car.pos.y + 0.06 + Math.random() * 0.09;
    spark.ground = car.pos.y + 0.012;
    // Carry most of the car's speed, then let the spark be swept back and out
    // so the streaks stay in the chase view instead of vanishing past the camera.
    const forward = speed * (0.54 + Math.random() * 0.18);
    const sideways = (Math.random() - 0.5) * (5 + kmh * 0.04);
    spark.vx = fx * forward + rx * sideways;
    spark.vz = fz * forward + rz * sideways;
    spark.vy = 1.4 + Math.random() * (car.onKerb || car.offTrack ? 4.0 : 3.2);
    spark.maxLife = 0.3 + Math.random() * 0.36;
    spark.life = spark.maxLife;
    spark.heat = Math.random();
  }

  clear(): void {
    for (const spark of this.sparks) spark.life = 0;
    this.emit.clear();
    this.geometry.setDrawRange(0, 0);
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
