import * as THREE from 'three';
import { surfaceMaps, tiledSurface, type PbrSurface } from './surfaceTextures';
import { inRangeWrap } from '../tracks/trackMath';
import type { TrackData } from '../tracks/types';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

type Palette = 'park' | 'desert' | 'urban' | 'forest';

function paletteFor(track: TrackData): Palette {
  const key = `${track.id} ${track.name} ${track.location}`.toLowerCase();
  if (/(vegas|bahrain|sakhir|jeddah|lusail|qatar|abu dhabi|yas marina)/.test(key)) return 'desert';
  if (/(monaco|singapore|baku|miami|las vegas|madrid)/.test(key)) return 'urban';
  if (/(spa|zandvoort|austria|spielberg|nurburg|mugello|imola|portim|monza|autodromo nazionale)/.test(key)) return 'forest';
  return 'park';
}

const GROUND_COLORS: Record<Palette, string> = {
  park: '#3c5030',
  desert: '#88734f',
  urban: '#383d45',
  forest: '#253c27',
};

/** Hill height in metres at full distance from the circuit, per palette. */
const TERRAIN_AMPLITUDE: Record<Palette, number> = {
  park: 26,
  desert: 20,
  urban: 6,
  forest: 36,
};

/** Grass tint per palette, used as vertex colour under the shared grass texture. */
const GROUND_TINTS: Record<Palette, [number, number, number]> = {
  park: [0.5, 0.72, 0.38],
  desert: [0.82, 0.72, 0.52],
  urban: [0.55, 0.58, 0.62],
  forest: [0.38, 0.59, 0.33],
};

interface TerrainField {
  heightAt(x: number, z: number): number;
}

/**
 * Height field for the displaced ground: flat in the track corridor (the
 * circuit's own terrain ribbon and run-off live there), then rolling hills
 * rise from about 150 m out and carry on to the edge of the map.
 */
function makeTerrainField(track: TrackData, palette: Palette): TerrainField {
  const samples = track.samples;
  const stride = Math.max(1, Math.floor(samples.length / 96));
  const coarse: Array<{ x: number; z: number }> = [];
  for (let i = 0; i < samples.length; i += stride) coarse.push({ x: samples[i].pos.x, z: samples[i].pos.z });
  const seed = ((seedFrom(track.id) % 1000) / 1000) * Math.PI * 2;
  const amplitude = TERRAIN_AMPLITUDE[palette];
  const rampStart = 146;
  const rampEnd = 360;
  const nearest = (x: number, z: number): number => {
    let best = Infinity;
    for (let i = 0; i < coarse.length; i++) {
      const dx = coarse[i].x - x;
      const dz = coarse[i].z - z;
      const d2 = dx * dx + dz * dz;
      if (d2 < best) best = d2;
    }
    return Math.sqrt(best);
  };
  return {
    heightAt(x: number, z: number): number {
      const d = nearest(x, z);
      if (d <= rampStart) return -0.06;
      const t = Math.min(1, (d - rampStart) / (rampEnd - rampStart));
      const ease = t * t * (3 - 2 * t);
      // Broad ridges and valleys from three non-aligned wave trains.
      const a = Math.sin(x * 0.011 + seed) * Math.sin(z * 0.013 - seed * 0.7);
      const b = Math.sin((x + z) * 0.0062 + seed * 1.7);
      const c = Math.sin((x - z) * 0.019 + seed * 2.3);
      const hill = 0.56 + 0.44 * (a * 0.62 + b * 0.28 + c * 0.1);
      return -0.06 + ease * amplitude * hill;
    },
  };
}

/** A displaced, vertex-coloured ground plane with real rolling hills. */
function buildTerrainGround(
  track: TrackData,
  palette: Palette,
  terrain: TerrainField,
  ground: PbrSurface | null,
): THREE.Mesh {
  const segments = 196;
  const span = 5200;
  const geo = new THREE.PlaneGeometry(span, span, segments, segments);
  geo.rotateX(-Math.PI / 2);
  geo.translate(track.center.x, 0, track.center.z);
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const tint = GROUND_TINTS[palette];
  const amplitude = TERRAIN_AMPLITUDE[palette];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = terrain.heightAt(x, z);
    pos.setY(i, h);
    const rise = Math.max(0, Math.min(1, (h + 0.06) / Math.max(1, amplitude * 0.9)));
    const ripple = 0.92 + 0.08 * Math.sin(x * 0.045 + z * 0.06) + 0.04 * Math.sin(x * 0.019 - z * 0.027);
    const shade = (0.82 + 0.22 * rise) * ripple;
    colors[i * 3] = Math.min(1, tint[0] * shade + rise * 0.08);
    colors[i * 3 + 1] = Math.min(1, tint[1] * shade + rise * 0.06);
    colors[i * 3 + 2] = Math.min(1, tint[2] * shade * (1 - rise * 0.15));
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: ground?.map ?? null,
    normalMap: ground?.normalMap ?? null,
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughnessMap: ground?.roughnessMap ?? null,
    vertexColors: true,
    roughness: 1,
    metalness: 0.01,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'terrain-ground';
  mesh.receiveShadow = true;
  return mesh;
}

interface SkyLook {
  top: string;
  horizon: string;
  bottom: string;
  cloudLit: string;
  cloudShade: string;
  sunColor: string;
  cover: number;
  glow: number;
}

function skyLook(night: boolean, wet: boolean): SkyLook {
  if (night) {
    return wet
      ? {
          top: '#03060f',
          horizon: '#0e1726',
          bottom: '#04060a',
          cloudLit: '#1a2538',
          cloudShade: '#060a12',
          sunColor: '#7f95c2',
          cover: 0.4,
          glow: 0.35,
        }
      : {
          top: '#030714',
          horizon: '#131f36',
          bottom: '#05070b',
          cloudLit: '#24324d',
          cloudShade: '#070c16',
          sunColor: '#a9c2ee',
          cover: 0.53,
          glow: 0.5,
        };
  }
  if (wet) {
    return {
      top: '#3a4c60',
      horizon: '#9eb3c2',
      bottom: '#a9b7bf',
      cloudLit: '#eef2f6',
      cloudShade: '#59667a',
      sunColor: '#dfe7ef',
      cover: 0.4,
      glow: 0.2,
    };
  }
  return {
    top: '#21619f',
    horizon: '#cfe1ee',
    bottom: '#d9e4e2',
    cloudLit: '#fffaf0',
    cloudShade: '#7486a4',
    sunColor: '#fff0cc',
    cover: 0.56,
    glow: 1,
  };
}

/**
 * Sky dome with ray-marched volumetric clouds.
 *
 * Each sky pixel marches a short ray through a cloud slab (520 m to 1650 m),
 * samples a drifting fractal noise for density and a second sample towards the
 * sun for self-shadowing. Density is accumulated front to back with Beer's
 * law, so cloud edges stay soft, tops catch the sun and bases fall into shade.
 * The step count drops on coarse pointers and when adaptive quality kicks in.
 */
function skyMaterial(night: boolean, wet: boolean, sunDir: THREE.Vector3): THREE.ShaderMaterial {
  const look = skyLook(night, wet);
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(look.top) },
      horizonColor: { value: new THREE.Color(look.horizon) },
      bottomColor: { value: new THREE.Color(look.bottom) },
      uSunDir: { value: sunDir.clone() },
      uSunColor: { value: new THREE.Color(look.sunColor) },
      uCloudLit: { value: new THREE.Color(look.cloudLit) },
      uCloudShade: { value: new THREE.Color(look.cloudShade) },
      uSunGlow: { value: look.glow },
      uCover: { value: look.cover },
      uTime: { value: 0 },
      uSteps: { value: 9 },
      uOctaves: { value: 3 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vDir;
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      uniform float uSunGlow;
      uniform float uCover;
      uniform float uTime;
      uniform float uSteps;
      uniform float uOctaves;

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
        float norm = 0.0;
        for (int i = 0; i < 4; i++) {
          if (float(i) >= uOctaves) break;
          sum += valueNoise(p) * amp;
          norm += amp;
          p = p * 2.03 + vec2(17.1, 9.2);
          amp *= 0.5;
        }
        return sum / max(0.001, norm);
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = dir.y;
        vec3 col = mix(bottomColor, horizonColor, smoothstep(-0.18, 0.08, h));
        col = mix(col, topColor, smoothstep(0.02, 0.72, h));

        float sunDot = max(dot(dir, uSunDir), 0.0);
        col += uSunColor * (pow(sunDot, 900.0) * 1.8 + pow(sunDot, 24.0) * 0.2 + pow(sunDot, 4.0) * 0.06) * uSunGlow;

        if (h > 0.008) {
          const float BASE = 520.0;
          const float TOP = 1650.0;
          float t0 = (BASE - cameraPosition.y) / max(0.008, h);
          float t1 = min((TOP - cameraPosition.y) / max(0.008, h), 9000.0);
          if (t0 < t1) {
            float dt = (t1 - t0) / max(1.0, uSteps);
            vec2 wind = vec2(uTime * 0.022, uTime * 0.009);
            float trans = 1.0;
            vec3 cloudCol = vec3(0.0);
            float rim = pow(sunDot, 6.0);
            for (int i = 0; i < 12; i++) {
              if (float(i) >= uSteps) break;
              float t = t0 + dt * (float(i) + 0.5);
              vec3 p = cameraPosition + dir * t;
              float hf = clamp((p.y - BASE) / (TOP - BASE), 0.0, 1.0);
              // Flat, soft base, thick middle and a rounded top.
              float profile = smoothstep(0.0, 0.1, hf) * (1.0 - smoothstep(0.5, 0.96, hf));
              vec2 uv = p.xz * 0.0011 + wind + vec2(hf * 0.3, hf * 0.12);
              float n = fbm(uv);
              float density = smoothstep(uCover, uCover + 0.14, n) * profile;
              if (density > 0.002) {
                // Second sample towards the sun gives the cloud its own shadow.
                float ln = fbm(uv + uSunDir.xz * 0.14);
                float shade = smoothstep(uCover - 0.02, uCover + 0.17, ln);
                float light = clamp(1.0 - shade * 0.94, 0.08, 1.0) * (0.45 + 0.55 * hf);
                vec3 c = mix(uCloudShade, uCloudLit, light);
                c += uSunColor * rim * 0.5 * light;
                float a = 1.0 - exp(-density * dt * 0.0011);
                cloudCol += trans * a * c;
                trans *= 1.0 - a;
                if (trans < 0.03) break;
              }
            }
            float fade = smoothstep(0.008, 0.11, h);
            col = mix(col, cloudCol + col * trans, fade);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

function makeCrowdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1a1d23';
    ctx.fillRect(0, 0, 256, 128);
    const colors = ['#e9e9e9', '#d94b3d', '#3f7ed8', '#f0c14b', '#4fa86a', '#b05cc7', '#ff7b39'];
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 30; col++) {
        if (Math.random() < 0.18) continue;
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.fillRect(4 + col * 8.3 + Math.random() * 2, 5 + row * 12, 5.4, 6.5);
      }
    }
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    for (let row = 0; row < 10; row++) ctx.fillRect(0, 2 + row * 12, 256, 1.2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  // Short terrace segments are used now, so one crowd panel fills each one.
  tex.repeat.set(1, 1);
  return tex;
}

function addGrandstands(group: THREE.Group, track: TrackData, crowd: THREE.CanvasTexture): void {
  const crowdMat = new THREE.MeshStandardMaterial({ map: crowd, roughness: 0.82, metalness: 0.03 });
  const frameMat = new THREE.MeshStandardMaterial({ color: '#7d838c', roughness: 0.6, metalness: 0.35 });
  const samples = track.samples;
  const n = samples.length;
  const ds = track.length / n;
  const tiers = 5;
  // A stand is a run of short terraces, one at each sample, so it follows the
  // wall through a bend. The old single 28 m plank was laid along one tangent,
  // so on any curved section its ends cut straight across the barrier.
  const segmentStep = Math.max(1, Math.round(3.2 / Math.max(0.4, ds)));
  const segmentCount = 9;
  const span = segmentCount * segmentStep;

  const windowRadius = (start: number): number => {
    let minR = Infinity;
    for (let k = 0; k < span; k++) {
      minR = Math.min(minR, samples[(start + k) % n].radius);
      if (minR < 70) break;
    }
    return minR;
  };

  // Reject a site whose stand would sit on top of another part of the lap.
  const clearOfTrack = (start: number, side: 1 | -1): boolean => {
    const middle = samples[(start + Math.floor(span / 2)) % n];
    const cx = middle.pos.x + middle.right.x * side * (middle.barrier + 5);
    const cz = middle.pos.z + middle.right.z * side * (middle.barrier + 5);
    for (let i = 0; i < n; i++) {
      if (((i - start + n) % n) < span + 8) continue;
      const p = samples[i].pos;
      if (Math.hypot(p.x - cx, p.z - cz) < 30) return false;
    }
    return true;
  };

  // Six slots around the lap; each takes the straightest site inside it.
  const sites: Array<{ start: number; side: 1 | -1 }> = [];
  const bins = 6;
  const scanStep = Math.max(1, Math.round(2.5 / Math.max(0.4, ds)));
  for (let b = 0; b < bins; b++) {
    const lo = Math.round((b / bins) * n);
    const hi = Math.round(((b + 1) / bins) * n) - span;
    let bestStart = -1;
    let bestRadius = 0;
    for (let i = lo; i <= hi; i += scanStep) {
      const r = windowRadius(i);
      if (r > bestRadius) {
        bestRadius = r;
        bestStart = i;
      }
    }
    if (bestStart < 0 || bestRadius < 90) continue;

    const middle = samples[(bestStart + Math.floor(span / 2)) % n];
    // Grandstands go on the outside of a corner; on a straight, alternate.
    let side: 1 | -1 = middle.turnSign !== 0 ? (middle.turnSign > 0 ? 1 : -1) : b % 2 === 0 ? 1 : -1;
    // Never put a stand on the pit lane.
    if (inRangeWrap(middle.u, track.pitEntryU, track.pitExitU) && side === track.pitSide) side = side === 1 ? -1 : 1;
    if (!clearOfTrack(bestStart, side)) {
      const flipped: 1 | -1 = side === 1 ? -1 : 1;
      if (!clearOfTrack(bestStart, flipped)) continue;
      side = flipped;
    }
    sites.push({ start: bestStart, side });
  }

  const tierGeo = new THREE.BoxGeometry(1.9, 1.05, 1);
  const roofGeo = new THREE.BoxGeometry(7.4, 0.3, 1);
  const postGeo = new THREE.BoxGeometry(0.32, 5.9, 0.32);
  const tierMatrices: THREE.Matrix4[][] = Array.from({ length: tiers }, () => []);
  const roofMatrices: THREE.Matrix4[] = [];
  const postMatrices: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  for (const { start, side } of sites) {
    for (let k = 0; k < segmentCount; k++) {
      const sample = samples[(start + k * segmentStep) % n];
      const yaw = Math.atan2(sample.tangent.x, sample.tangent.z);
      const length = Math.max(3.4, ds * segmentStep * 1.2);
      // Front of the stand starts 1.6 m beyond the barrier and the first tier
      // is another 0.05 m out from that, so nothing can reach the wall.
      const inner = sample.barrier + 1.6;
      for (let t = 0; t < tiers; t++) {
        const lateral = inner + 1.0 + t * 1.15;
        dummy.position.set(
          sample.pos.x + sample.right.x * side * lateral,
          sample.pos.y + 0.55 + t * 0.9,
          sample.pos.z + sample.right.z * side * lateral,
        );
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, 1, length);
        dummy.updateMatrix();
        tierMatrices[t].push(dummy.matrix.clone());
      }
      const roofLateral = inner + 3.3;
      dummy.position.set(
        sample.pos.x + sample.right.x * side * roofLateral,
        sample.pos.y + 5.9,
        sample.pos.z + sample.right.z * side * roofLateral,
      );
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(1, 1, length);
      dummy.updateMatrix();
      roofMatrices.push(dummy.matrix.clone());
      if (k % 2 === 0 || k === segmentCount - 1) {
        const postLateral = inner + 6.2;
        dummy.position.set(
          sample.pos.x + sample.right.x * side * postLateral,
          sample.pos.y + 2.95,
          sample.pos.z + sample.right.z * side * postLateral,
        );
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postMatrices.push(dummy.matrix.clone());
      }
    }
  }

  tierMatrices.forEach((matrices) => addInstanced(group, tierGeo, crowdMat, matrices));
  addInstanced(group, roofGeo, frameMat, roofMatrices);
  addInstanced(group, postGeo, frameMat, postMatrices);
}

function addInstanced(
  group: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  transforms: THREE.Matrix4[],
  castShadow = false,
): void {
  if (transforms.length === 0) return;
  const mesh = new THREE.InstancedMesh(geometry, material, transforms.length);
  transforms.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  group.add(mesh);
}

function addScenery(
  group: THREE.Group,
  track: TrackData,
  palette: Palette,
  terrainHeight: (x: number, z: number) => number,
): void {
  const rng = mulberry32(seedFrom(track.id));
  const size = Math.max(track.bounds.maxX - track.bounds.minX, track.bounds.maxZ - track.bounds.minZ);
  const center = track.center;
  const samples = track.samples;

  if (palette === 'urban') {
    const buildingMats = ['#3a4049', '#4c525c', '#2b3038', '#555c66'].map(
      (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.72, metalness: 0.18 }),
    );
    const boxes = buildingMats.map(() => [] as THREE.Matrix4[]);
    const lights: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 130; i++) {
      const angle = rng() * Math.PI * 2;
      const radius = size * (0.58 + rng() * 0.95);
      const x = center.x + Math.cos(angle) * radius;
      const z = center.z + Math.sin(angle) * radius;
      let closest = Infinity;
      for (let k = 0; k < samples.length; k += 5) {
        const p = samples[k].pos;
        closest = Math.min(closest, Math.hypot(p.x - x, p.z - z));
        if (closest < 32) break;
      }
      if (closest < 32) continue;
      const height = 12 + rng() * 55;
      const w = 8 + rng() * 16;
      const d = 8 + rng() * 16;
      dummy.position.set(x, height / 2, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(w, height, d);
      dummy.updateMatrix();
      boxes[i % boxes.length].push(dummy.matrix.clone());
      if (track.night) {
        dummy.position.set(x, height * 0.55, z + d / 2);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(w * 0.9, 0.15, 0.1);
        dummy.updateMatrix();
        lights.push(dummy.matrix.clone());
      }
    }
    boxes.forEach((transforms, i) => addInstanced(group, new THREE.BoxGeometry(1, 1, 1), buildingMats[i], transforms));
    addInstanced(
      group,
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: '#ffe6a3', toneMapped: false }),
      lights,
    );
    return;
  }

  if (palette === 'desert') {
    const rockMat = new THREE.MeshStandardMaterial({ color: '#8b7658', roughness: 1, flatShading: true });
    const rocks: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 46; i++) {
      const angle = rng() * Math.PI * 2;
      const radius = size * (0.75 + rng() * 0.8);
      const h = 15 + rng() * 60;
      dummy.position.set(center.x + Math.cos(angle) * radius, h / 2 - 4, center.z + Math.sin(angle) * radius);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(h * 0.9, h, h * (0.9 + rng() * 0.3));
      dummy.updateMatrix();
      rocks.push(dummy.matrix.clone());
    }
    addInstanced(group, new THREE.ConeGeometry(1, 1, 6), rockMat, rocks);
    return;
  }

  // Batched trees and bushes: hundreds of objects, only a handful of draws.
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3524', roughness: 0.95 });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: '#2b4a26', roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ color: '#365b2c', roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ color: '#1f3a20', roughness: 0.95 }),
  ];
  const trunks: THREE.Matrix4[] = [];
  const crowns: THREE.Matrix4[][] = [[], [], []];
  const bushes: THREE.Matrix4[] = [];
  const hills: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();
  const monza = /monza/i.test(`${track.name} ${track.location}`);
  // Monza is a park circuit: pack the Royal Park with trees instead of the
  // sparse ring used by the other permanent tracks.
  const count = monza ? 620 : palette === 'forest' ? 420 : 260;
  const clearOfTrack = (x: number, z: number): boolean => {
    for (let k = 0; k < samples.length; k += 4) {
      const p = samples[k].pos;
      if (Math.hypot(p.x - x, p.z - z) < 9) return false;
    }
    return true;
  };
  for (let i = 0; i < count; i++) {
    const sample = samples[Math.floor(rng() * samples.length)];
    const side = rng() < 0.5 ? -1 : 1;
    // Keep the treeline behind the barriers and the grandstands, not in the
    // run-off area where trunks used to poke through the walls.
    const offset = sample.barrier + (monza ? 8 : 10) + rng() * (monza ? 130 : 86);
    const x = sample.pos.x + sample.right.x * side * offset;
    const z = sample.pos.z + sample.right.z * side * offset;
    if (Math.hypot(x - center.x, z - center.z) > size * 1.6) continue;
    if (!clearOfTrack(x, z)) continue;
    const h = 4 + rng() * 8;
    const groundY = Math.max(sample.pos.y * Math.max(0, 1 - (offset - 6) / 115) - 0.06, terrainHeight(x, z));
    dummy.position.set(x, groundY + h * 0.25, z);
    dummy.rotation.set(0, rng() * Math.PI, 0);
    dummy.scale.set(1, h * 0.5, 1);
    dummy.updateMatrix();
    trunks.push(dummy.matrix.clone());
    dummy.position.set(x, groundY + h * 0.72, z);
    dummy.scale.set(h * 0.55, h, h * 0.55);
    dummy.updateMatrix();
    crowns[i % 3].push(dummy.matrix.clone());
    if (i % 5 === 0) {
      dummy.position.set(x + (rng() - 0.5) * 8, groundY + 0.35, z + (rng() - 0.5) * 8);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(0.7 + rng() * 0.8, 0.45 + rng() * 0.5, 0.7 + rng() * 0.8);
      dummy.updateMatrix();
      bushes.push(dummy.matrix.clone());
    }
  }
  addInstanced(group, new THREE.CylinderGeometry(0.18, 0.26, 1, 5), trunkMat, trunks, true);
  crowns.forEach((transforms, i) => addInstanced(group, new THREE.ConeGeometry(0.34, 1, 6), leafMats[i], transforms, true));
  addInstanced(
    group,
    new THREE.SphereGeometry(1, 7, 5),
    new THREE.MeshStandardMaterial({ color: '#31502b', roughness: 0.95 }),
    bushes,
  );

  if (monza) {
    // Tall cypress rows and umbrella pines: the two silhouettes that make the
    // Royal Park read as Monza from any camera angle.
    const cypress: THREE.Matrix4[] = [];
    const pineTrunks: THREE.Matrix4[] = [];
    const pineCrowns: THREE.Matrix4[] = [];
    for (let i = 0; i < 180; i++) {
      const sample = samples[Math.floor(rng() * samples.length)];
      const side = rng() < 0.5 ? -1 : 1;
      const offset = sample.barrier + 6 + rng() * 46;
      const x = sample.pos.x + sample.right.x * side * offset;
      const z = sample.pos.z + sample.right.z * side * offset;
      if (Math.hypot(x - center.x, z - center.z) > size * 1.5) continue;
      if (!clearOfTrack(x, z)) continue;
      const h = 9 + rng() * 8;
      const groundY = Math.max(sample.pos.y * Math.max(0, 1 - (offset - 6) / 115) - 0.06, terrainHeight(x, z));
      dummy.position.set(x, groundY + h * 0.5, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(h * 0.19, h, h * 0.19);
      dummy.updateMatrix();
      cypress.push(dummy.matrix.clone());
    }
    for (let i = 0; i < 70; i++) {
      const sample = samples[Math.floor(rng() * samples.length)];
      const side = rng() < 0.5 ? -1 : 1;
      const offset = sample.barrier + 10 + rng() * 55;
      const x = sample.pos.x + sample.right.x * side * offset;
      const z = sample.pos.z + sample.right.z * side * offset;
      if (Math.hypot(x - center.x, z - center.z) > size * 1.5) continue;
      if (!clearOfTrack(x, z)) continue;
      const h = 12 + rng() * 9;
      const groundY = Math.max(sample.pos.y * Math.max(0, 1 - (offset - 6) / 115) - 0.06, terrainHeight(x, z));
      dummy.position.set(x, groundY + h * 0.32, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(0.5, h * 0.64, 0.5);
      dummy.updateMatrix();
      pineTrunks.push(dummy.matrix.clone());
      dummy.position.set(x, groundY + h * 0.78, z);
      dummy.scale.set(h * 0.62, h * 0.24, h * 0.62);
      dummy.updateMatrix();
      pineCrowns.push(dummy.matrix.clone());
    }
    const darkLeaf = new THREE.MeshStandardMaterial({ color: '#17351f', roughness: 0.96 });
    addInstanced(group, new THREE.ConeGeometry(0.5, 1, 5), darkLeaf, cypress, true);
    addInstanced(group, new THREE.CylinderGeometry(0.16, 0.24, 1, 5), trunkMat, pineTrunks, true);
    addInstanced(
      group,
      new THREE.SphereGeometry(1, 8, 6),
      new THREE.MeshStandardMaterial({ color: '#2c4a28', roughness: 0.95 }),
      pineCrowns,
      true,
    );
  }
  const hillMat = new THREE.MeshStandardMaterial({ color: '#3d5237', roughness: 1, flatShading: true });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + rng() * 0.2;
    const radius = size * (1.2 + rng() * 0.5);
    const h = 55 + rng() * 90;
    const hx = center.x + Math.cos(angle) * radius;
    const hz = center.z + Math.sin(angle) * radius;
    dummy.position.set(hx, terrainHeight(hx, hz) + h / 2 - 8, hz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(h * 1.7, h, h * 1.7);
    dummy.updateMatrix();
    hills.push(dummy.matrix.clone());
  }
  addInstanced(group, new THREE.ConeGeometry(1, 1, 7), hillMat, hills);
}

function addFloodlights(group: THREE.Group, track: TrackData): THREE.Group {
  const lights = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: '#5f666f', metalness: 0.7, roughness: 0.35 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#fff4d6', toneMapped: false });
  const count = 10;
  for (let i = 0; i < count; i++) {
    const sample = track.samples[Math.round((i / count) * track.samples.length) % track.samples.length];
    const side = i % 2 === 0 ? 1 : -1;
    const pole = new THREE.Group();
    const base = sample.pos.clone().addScaledVector(sample.right, side * (sample.barrier + 13));
    pole.position.set(base.x, 0, base.z);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, 21, 8), poleMat);
    mast.position.y = 10.5;
    pole.add(mast);
    const head = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 0.6), poleMat);
    head.position.y = 21;
    pole.add(head);
    for (let k = -2; k <= 2; k++) {
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.12), bulbMat);
      bulb.position.set(k * 0.42, 21, 0.35);
      pole.add(bulb);
    }
    lights.add(pole);
  }
  // A handful of real spotlights, enough to read the track without killing FPS.
  for (let i = 0; i < 6; i++) {
    const sample = track.samples[Math.round((i / 6) * track.samples.length) % track.samples.length];
    const side = i % 2 === 0 ? 1 : -1;
    const spot = new THREE.SpotLight('#fff1cf', 900, 260, 0.55, 0.65, 1.2);
    spot.position.copy(sample.pos).addScaledVector(sample.right, side * (sample.barrier + 12));
    spot.position.y = 22;
    spot.target.position.copy(sample.pos);
    spot.castShadow = false;
    lights.add(spot);
    lights.add(spot.target);
  }
  group.add(lights);
  return lights;
}

export function buildEnvironment(track: TrackData, wet = false): THREE.Group {
  const group = new THREE.Group();
  group.name = 'environment';
  const palette = paletteFor(track);
  const night = track.night;
  const size = Math.max(track.bounds.maxX - track.bounds.minX, track.bounds.maxZ - track.bounds.minZ);

  // Sun direction (from the track centre) drives the light, the sun disc and
  // the cloud shading, so compute it once before building the sky.
  const sunOffset = new THREE.Vector3(size * 0.72, Math.max(60, size * 0.2), size * 0.5);
  const sunDir = sunOffset.clone().normalize();
  const skyMat = skyMaterial(night, wet, sunDir);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(3200, 32, 20), skyMat);
  sky.name = 'sky';
  group.add(sky);
  (group.userData as { skyMaterial?: THREE.ShaderMaterial }).skyMaterial = skyMat;

  if (wet) {
    // Rain reads as streaks, not dots: 900 points spread over 760 m looked like
    // distant snow and were invisible from the cockpit. This field is dense,
    // made of short vertical lines, and follows the car (see RaceRenderer).
    const rainGeo = new THREE.BufferGeometry();
    const rainPos: number[] = [];
    const rainRng = mulberry32(seedFrom(track.id) + 991);
    const spread = 150;
    for (let i = 0; i < 2400; i++) {
      const x = (rainRng() - 0.5) * spread * 2;
      const y = 1 + rainRng() * 55;
      const z = (rainRng() - 0.5) * spread * 2;
      rainPos.push(x, y, z, x - 0.5, y + 1.7, z - 0.12);
    }
    rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(rainPos, 3));
    const rain = new THREE.LineSegments(
      rainGeo,
      new THREE.LineBasicMaterial({ color: '#dceef8', transparent: true, opacity: 0.42, depthWrite: false }),
    );
    rain.name = 'rain';
    rain.position.set(track.center.x, 0, track.center.z);
    rain.frustumCulled = false;
    group.userData.rain = rain;
    group.add(rain);
  }

  if (night) {
    const starGeo = new THREE.BufferGeometry();
    const starPos: number[] = [];
    const rng = mulberry32(seedFrom(track.id) + 77);
    for (let i = 0; i < 1200; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(rng() * 0.9 + 0.05);
      const r = 2600;
      starPos.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    group.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: '#dfe9ff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0.8 }),
      ),
    );
  }

  group.add(new THREE.HemisphereLight(night ? '#1b2b4a' : '#cfe6ff', night ? '#050608' : GROUND_COLORS[palette], night ? 0.75 : 1.15));

  // A low, warm sun: it sits near the horizon in the chase view, throws long
  // shadows across the circuit and gives the lens flare a chance to fire.
  const sun = new THREE.DirectionalLight(night ? '#a9c7ff' : '#ffe6bd', night ? 0.9 : 2.4);
  sun.position.set(track.center.x + sunOffset.x, sunOffset.y, track.center.z + sunOffset.z);
  if (!night) {
    const disc = new THREE.Mesh(
      new THREE.SphereGeometry(42, 20, 12),
      new THREE.MeshBasicMaterial({ color: '#fff4cf', fog: false, toneMapped: false }),
    );
    disc.position.copy(track.center).addScaledVector(sunDir, 3000);
    group.add(disc);
    (group.userData as { sunPosition?: THREE.Vector3 }).sunPosition = disc.position.clone();
  }
  sun.target.position.copy(track.center);
  sun.castShadow = !night;
  const shadowSize = Math.min(320, size * 0.9 + 120);
  sun.shadow.camera.left = -shadowSize;
  sun.shadow.camera.right = shadowSize;
  sun.shadow.camera.top = shadowSize;
  sun.shadow.camera.bottom = -shadowSize;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 900;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  group.add(sun);
  group.add(sun.target);

  if (night) addFloodlights(group, track);
  else {
    const fill = new THREE.DirectionalLight('#b9d7ff', 0.35);
    fill.position.set(track.center.x - size, 160, track.center.z - size);
    group.add(fill);
  }

  // Ground: flat around the circuit, displaced into rolling hills farther out.
  const groundMaps =
    palette === 'desert'
      ? tiledSurface(surfaceMaps('gravel'), 90)
      : palette === 'urban'
        ? null
        : tiledSurface(surfaceMaps('grass'), 180);
  const terrain = makeTerrainField(track, palette);
  group.add(buildTerrainGround(track, palette, terrain, groundMaps));

  addScenery(group, track, palette, (x, z) => terrain.heightAt(x, z));
  addGrandstands(group, track, makeCrowdTexture());

  const fogColor = wet ? (night ? '#07101a' : '#9eb3c2') : night ? '#050912' : palette === 'desert' ? '#c6b28d' : '#b9cedb';
  const fog = new THREE.Fog(fogColor, Math.max(220, size * 0.35), Math.max(1200, size * 2.4));
  (group.userData as { fog?: THREE.Fog }).fog = fog;

  if (night) {
    const glow = new THREE.PointLight('#ffb15a', 30, 80, 2);
    glow.position.copy(track.samples[0].pos).add(new THREE.Vector3(0, 4, 0));
    group.add(glow);
  }
  return group;
}
