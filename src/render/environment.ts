import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

/**
 * Displaced, vertex-coloured ground with real rolling hills. It is split into
 * square tiles so each carries a tight bounding sphere and the camera can cull
 * the ground behind it instead of drawing the whole 5.2 km plane every frame.
 */
function buildTerrainGround(
  track: TrackData,
  palette: Palette,
  terrain: TerrainField,
  ground: PbrSurface | null,
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'terrain-ground';
  const tiles = 4;
  const segments = 196;
  const span = 5200;
  const tileSpan = span / tiles;
  const tileSegments = Math.round(segments / tiles);
  const tint = GROUND_TINTS[palette];
  const amplitude = TERRAIN_AMPLITUDE[palette];
  const originX = track.center.x - span / 2;
  const originZ = track.center.z - span / 2;
  const mat = new THREE.MeshStandardMaterial({
    map: ground?.map ?? null,
    normalMap: ground?.normalMap ?? null,
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughnessMap: ground?.roughnessMap ?? null,
    vertexColors: true,
    roughness: 1,
    metalness: 0.01,
  });
  for (let tx = 0; tx < tiles; tx++) {
    for (let tz = 0; tz < tiles; tz++) {
      const cx = originX + (tx + 0.5) * tileSpan;
      const cz = originZ + (tz + 0.5) * tileSpan;
      const geo = new THREE.PlaneGeometry(tileSpan, tileSpan, tileSegments, tileSegments);
      geo.rotateX(-Math.PI / 2);
      geo.translate(cx, 0, cz);
      const pos = geo.getAttribute('position') as THREE.BufferAttribute;
      const uv = geo.getAttribute('uv') as THREE.BufferAttribute;
      const colors = new Float32Array(pos.count * 3);
      const normals = new Float32Array(pos.count * 3);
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
        // Keep the shared grass texture continuous across tile seams.
        uv.setXY(i, (x - originX) / span, (z - originZ) / span);
        // Normals from the height field, so tile borders shade without a seam.
        const eps = 4;
        const nx = terrain.heightAt(x - eps, z) - terrain.heightAt(x + eps, z);
        const nz = terrain.heightAt(x, z - eps) - terrain.heightAt(x, z + eps);
        const len = Math.hypot(nx, eps * 2, nz) || 1;
        normals[i * 3] = nx / len;
        normals[i * 3 + 1] = (eps * 2) / len;
        normals[i * 3 + 2] = nz / len;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      group.add(mesh);
    }
  }
  return group;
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

interface CrowdUniforms {
  uTime: { value: number };
  uExcite: { value: number };
}

const SHIRT_HEX = [
  '#e23b3b', '#f3f1ea', '#2f6fd8', '#ffd23f', '#ff7a2f', '#29b3a6',
  '#9b59d0', '#e858a6', '#3fbf6a', '#1e2430', '#c8102e', '#f5e6cf',
  '#183b66', '#ffb21c', '#78c7ff', '#d94a2b',
];
const SKIN_HEX = ['#f2c9a0', '#e0a97e', '#c58b62', '#9c6b47', '#6f4a2f', '#4f3422'];
const SEAT_HEX = ['#20375f', '#b61f2c', '#1d4f3f', '#3d4450', '#7a2530', '#1c3d6b'];
const SHIRT_COLORS = SHIRT_HEX.map((hex) => new THREE.Color(hex));
const SKIN_COLORS = SKIN_HEX.map((hex) => new THREE.Color(hex));
const SEAT_COLORS = SEAT_HEX.map((hex) => new THREE.Color(hex));

/** A material whose instances bob and sway together, driven by two uniforms. */
function crowdMaterial(uniforms: CrowdUniforms, role: string, vertexColors = false): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.86,
    metalness: 0.02,
    vertexColors,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uExcite = uniforms.uExcite;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uExcite;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 gp26CrowdOrigin = instanceMatrix[3].xz;
          float gp26CrowdPhase = gp26CrowdOrigin.x * 1.91 + gp26CrowdOrigin.y * 2.63;
          float gp26CrowdWave = sin(uTime * (3.4 + uExcite * 2.8) + gp26CrowdPhase);
          float gp26CrowdJump = max(0.0, gp26CrowdWave);
          transformed.y += gp26CrowdJump * gp26CrowdJump * (0.03 + 0.11 * uExcite);
          transformed.x += sin(uTime * 2.1 + gp26CrowdPhase * 0.7) * 0.02 * (0.35 + uExcite);
        #endif`,
      );
  };
  mat.customProgramCacheKey = () => `gp26-crowd-${role}`;
  return mat;
}

/** Low-poly spectator parts: torso, head with hair, and a pair of raised arms. */
function buildCrowdGeometry(lowDetail = false): { torso: THREE.BufferGeometry; head: THREE.BufferGeometry; arms: THREE.BufferGeometry } {
  const torso = new THREE.CapsuleGeometry(0.155, 0.2, 1, lowDetail ? 4 : 5);
  torso.scale(1.12, 0.86, 0.74);
  torso.translate(0, 0.29, 0);

  const head = new THREE.SphereGeometry(0.105, lowDetail ? 5 : 6, lowDetail ? 3 : 4);
  head.translate(0, 0.61, 0);
  const hair = new THREE.SphereGeometry(0.112, lowDetail ? 5 : 6, 2, 0, Math.PI * 2, 0, 1.45);
  hair.translate(0, 0.62, 0);
  const white = new Float32Array(head.attributes.position.count * 3).fill(1);
  head.setAttribute('color', new THREE.BufferAttribute(white, 3));
  const hairColor = new Float32Array(hair.attributes.position.count * 3);
  for (let i = 0; i < hair.attributes.position.count; i++) {
    hairColor[i * 3] = 0.1;
    hairColor[i * 3 + 1] = 0.08;
    hairColor[i * 3 + 2] = 0.07;
  }
  hair.setAttribute('color', new THREE.BufferAttribute(hairColor, 3));
  const headWithHair = mergeGeometries([head, hair], false) ?? head;

  const armL = new THREE.CapsuleGeometry(0.04, 0.22, 1, 4);
  armL.rotateZ(0.55);
  armL.translate(-0.2, 0.57, 0);
  const armR = new THREE.CapsuleGeometry(0.04, 0.22, 1, 4);
  armR.rotateZ(-0.55);
  armR.translate(0.2, 0.57, 0);
  const arms = mergeGeometries([armL, armR], false) ?? armL;
  return { torso, head: headWithHair, arms };
}

function addColoredInstances(
  group: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  transforms: THREE.Matrix4[],
  colors: THREE.Color[],
): THREE.InstancedMesh | null {
  if (transforms.length === 0) return null;
  const mesh = new THREE.InstancedMesh(geometry, material, transforms.length);
  for (let i = 0; i < transforms.length; i++) {
    mesh.setMatrixAt(i, transforms[i]);
    mesh.setColorAt(i, colors[i]);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

interface StandSite {
  start: number;
  side: 1 | -1;
  segments: number;
  main: boolean;
}

/** Wide roof banner for the main grandstand; the text scales down to fit. */
function makeStandSignTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#e10600');
  grad.addColorStop(1, '#a40000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const family = '"Arial Black", "Segoe UI", system-ui, sans-serif';
  ctx.font = `900 128px ${family}`;
  const width = ctx.measureText(text).width;
  if (width > 440) ctx.font = `900 ${Math.floor((128 * 440) / width)}px ${family}`;
  ctx.fillText(text, 256, 132);
  ctx.fillRect(96, 202, 320, 8);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Roofed grandstands around the lap, each with raked concrete terraces, seat
 * backs and a full field of low-poly spectators. The front row sits a little
 * beyond the barrier and the whole stand follows the curve of the wall.
 * Coarse-pointer devices get a lighter crowd: fewer spectators, simpler parts
 * and no wave arms, so phones keep their frame budget.
 */
function addGrandstands(group: THREE.Group, track: TrackData, uniforms: CrowdUniforms, lowDetail = false): THREE.Vector3[] {
  const samples = track.samples;
  const n = samples.length;
  const ds = track.length / n;
  const rng = mulberry32(seedFrom(track.id) + 4242);
  const gravel = track.surface === 'gravel';
  const tiers = 6;
  const tierDepth = 1.0;
  const tierRise = 0.58;
  const baseTop = 0.48;
  const standDepth = tiers * tierDepth;
  const maxTop = baseTop + (tiers - 1) * tierRise;
  const roofY = maxTop + 2.55;
  const segmentStep = Math.max(1, Math.round(3.05 / Math.max(0.4, ds)));
  const mainSegments = gravel ? 8 : 12;
  const sideSegments = gravel ? 5 : 9;
  const innerOffset = 1.9;
  const scanStep = Math.max(1, Math.round(4 / Math.max(0.4, ds)));

  const clearOfTrack = (start: number, side: 1 | -1, segCount: number): boolean => {
    const span = segCount * segmentStep;
    for (const f of [0.05, 0.5, 0.95]) {
      const s = samples[(((start + Math.round(span * f)) % n) + n) % n];
      for (const [lateral, need] of [[3.4, 11], [standDepth * 0.75, 15]] as const) {
        const cx = s.pos.x + s.right.x * side * (s.barrier + innerOffset + lateral);
        const cz = s.pos.z + s.right.z * side * (s.barrier + innerOffset + lateral);
        for (let i = 0; i < n; i++) {
          const fwd = (i - start + n) % n;
          if (fwd < span + 8 || fwd > n - 4) continue;
          const p = samples[i].pos;
          if (Math.hypot(p.x - cx, p.z - cz) < need) return false;
        }
      }
    }
    return true;
  };

  const crossesPit = (start: number, side: 1 | -1, segCount: number): boolean => {
    if (track.pitLane.length <= 1 || side !== track.pitSide) return false;
    for (let k = 0; k <= segCount; k++) {
      const s = samples[(((start + k * segmentStep) % n) + n) % n];
      if (inRangeWrap(s.u, track.pitEntryU, track.pitExitU)) return true;
    }
    return false;
  };

  const findSite = (
    lo: number,
    hi: number,
    sidePref: 1 | -1,
    segCount: number,
    minRadius: number,
  ): StandSite | null => {
    const span = segCount * segmentStep;
    let best = -1;
    let bestScore = -Infinity;
    let bestSide: 1 | -1 = sidePref;
    for (let i = lo; i <= hi; i += scanStep) {
      const start = ((i % n) + n) % n;
      let minR = Infinity;
      const stepK = Math.max(1, Math.floor(span / 10));
      for (let k = 0; k < span; k += stepK) {
        const s = samples[(start + k) % n];
        if (s.radius < minR) minR = s.radius;
        if (minR < minRadius) break;
      }
      if (minR < minRadius) continue;
      let side = sidePref;
      if (crossesPit(start, side, segCount)) side = side === 1 ? -1 : 1;
      if (!clearOfTrack(start, side, segCount)) {
        const flipped: 1 | -1 = side === 1 ? -1 : 1;
        if (crossesPit(start, flipped, segCount) || !clearOfTrack(start, flipped, segCount)) continue;
        side = flipped;
      }
      if (minR > bestScore) {
        bestScore = minR;
        best = start;
        bestSide = side;
      }
    }
    return best >= 0 ? { start: best, side: bestSide, segments: segCount, main: false } : null;
  };

  // Main grandstand: try to centre it on the start/finish line, opposite the
  // pit lane. If the start is hemmed in, step back to a shorter stand so every
  // circuit still gets one.
  const lineSample = samples[0];
  const preferredSide: 1 | -1 =
    track.pitLane.length > 1
      ? track.pitSide === 1
        ? -1
        : 1
      : lineSample.turnSign !== 0
        ? lineSample.turnSign > 0
          ? 1
          : -1
        : 1;
  let main: StandSite | null = null;
  let fallbackMain: StandSite | null = null;
  for (const segs of [mainSegments, Math.max(6, mainSegments - 3), 5]) {
    const halfSpan = Math.floor((segs * segmentStep) / 2);
    const back = Math.round(10 / Math.max(0.4, ds));
    const ahead = Math.round(5 / Math.max(0.4, ds));
    const site = findSite(n - halfSpan - back, n - halfSpan + ahead, preferredSide, segs, 30);
    if (site) {
      main = { ...site, main: true };
      break;
    }
    if (!fallbackMain) {
      const start = ((n - halfSpan + n) % n + n) % n;
      let side = preferredSide;
      if (crossesPit(start, side, segs)) side = side === 1 ? -1 : 1;
      fallbackMain = { start, side, segments: segs, main: true };
    }
  }
  if (!main) main = fallbackMain!;

  const sites: StandSite[] = [main];
  const isTooClose = (start: number, segCount: number): boolean => {
    const span = segCount * segmentStep;
    for (const site of sites) {
      const siteSpan = site.segments * segmentStep;
      const d = (start - site.start + n) % n;
      const minGap = Math.round(6 / Math.max(0.4, ds));
      if (d < span + minGap || d > n - (siteSpan + minGap)) return true;
    }
    return false;
  };

  // More stands around the lap, each on the straightest clear site in its bin.
  const bins = gravel ? 3 : 7;
  for (let b = 0; b < bins; b++) {
    const lo = Math.round((b / bins) * n);
    const hi = Math.round(((b + 1) / bins) * n) - sideSegments * segmentStep;
    if (hi <= lo) continue;
    const binSample = samples[Math.min(n - 1, lo % n)];
    const sidePref: 1 | -1 =
      binSample.turnSign !== 0 ? (binSample.turnSign > 0 ? 1 : -1) : b % 2 === 0 ? 1 : -1;
    let site = findSite(lo, hi, sidePref, sideSegments, gravel ? 35 : 55);
    if (!site) site = findSite(lo, hi, sidePref, Math.max(4, sideSegments - 3), gravel ? 22 : 35);
    if (!site || isTooClose(site.start, site.segments)) continue;
    sites.push(site);
  }

  const dummy = new THREE.Object3D();
  const concreteColor = new THREE.Color('#c3c6cb');
  const frameColor = new THREE.Color('#6f757e');
  const wallColor = new THREE.Color('#969ba2');
  const centers: THREE.Vector3[] = [];
  const accentCycle = ['#d90429', '#f2f2f2', '#1f4fa3', '#f2f2f2', '#111418', '#ffd23f'];
  const accentColors = accentCycle.map((hex) => new THREE.Color(hex));
  const concreteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0.04 });
  const seatMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.66, metalness: 0.08 });
  const frameMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.52, metalness: 0.5 });
  const wallMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86, metalness: 0.05 });
  const fasciaMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.52, metalness: 0.12 });
  const stripMat = new THREE.MeshBasicMaterial({ color: '#fff1cf', toneMapped: false });
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const crowd = buildCrowdGeometry(lowDetail);
  const torsoMat = crowdMaterial(uniforms, 'body');
  const headMat = crowdMaterial(uniforms, 'head', true);
  const armMat = crowdMaterial(uniforms, 'arms');
  const crowdArms: THREE.InstancedMesh[] = [];
  // Structure stays in one set of instanced meshes: it is only a few thousand
  // low-poly boxes, so its draw calls cost more than always drawing it. The
  // crowd is the heavy part and is split per stand below.
  const tierMatrices: THREE.Matrix4[] = [];
  const tierColors: THREE.Color[] = [];
  const seatMatrices: THREE.Matrix4[] = [];
  const seatColors: THREE.Color[] = [];
  const roofMatrices: THREE.Matrix4[] = [];
  const roofColors: THREE.Color[] = [];
  const postMatrices: THREE.Matrix4[] = [];
  const postColors: THREE.Color[] = [];
  const wallMatrices: THREE.Matrix4[] = [];
  const wallColors: THREE.Color[] = [];
  const fasciaMatrices: THREE.Matrix4[] = [];
  const fasciaColors: THREE.Color[] = [];
  const hoardingMatrices: THREE.Matrix4[] = [];
  const hoardingColors: THREE.Color[] = [];
  const lightMatrices: THREE.Matrix4[] = [];

  for (let si = 0; si < sites.length; si++) {
    const site = sites[si];
    const { start, side } = site;
    // One crowd chunk per stand: every mesh has bounds around this stand only,
    // so spectators behind the camera or far out of view are skipped instead
    // of being drawn with the rest of the circuit.
    const siteGroup = new THREE.Group();
    siteGroup.name = `grandstand-${si}`;
    const torsoMatrices: THREE.Matrix4[] = [];
    const torsoColors: THREE.Color[] = [];
    const headMatrices: THREE.Matrix4[] = [];
    const headColors: THREE.Color[] = [];
    const armMatrices: THREE.Matrix4[] = [];
    const armColors: THREE.Color[] = [];
    const seatA = SEAT_COLORS[si % SEAT_COLORS.length];
    const seatB = SEAT_COLORS[(si + 2) % SEAT_COLORS.length];
    const occupancy = lowDetail
      ? site.main ? 0.72 : gravel ? 0.48 : 0.5
      : site.main ? 0.93 : gravel ? 0.8 : 0.86;
    for (let k = 0; k < site.segments; k++) {
      const sample = samples[(start + k * segmentStep) % n];
      const yaw = Math.atan2(sample.tangent.x, sample.tangent.z);
      const length = Math.max(3.4, ds * segmentStep * 1.18);
      const inner = sample.barrier + innerOffset;
      const baseY = sample.pos.y;
      const place = (
        matrices: THREE.Matrix4[],
        lateral: number,
        y: number,
        sx: number,
        sy: number,
        sz: number,
        along = 0,
      ): THREE.Matrix4 => {
        dummy.position.set(
          sample.pos.x + sample.right.x * side * lateral + sample.tangent.x * along,
          baseY + y,
          sample.pos.z + sample.right.z * side * lateral + sample.tangent.z * along,
        );
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        matrices.push(dummy.matrix.clone());
        return dummy.matrix;
      };

      for (let t = 0; t < tiers; t++) {
        const topY = baseTop + t * tierRise;
        place(tierMatrices, inner + tierDepth * (t + 0.5), topY / 2, tierDepth + 0.02, topY, length + 0.04);
        tierColors.push(concreteColor.clone().multiplyScalar(0.9 + ((t + k) % 2) * 0.07));

        // Seat backs give the row a clear colour band behind the crowd.
        place(seatMatrices, inner + tierDepth * (t + 0.92), topY + 0.25, 0.09, 0.5, length * 0.96);
        seatColors.push((t + k) % 2 === 0 ? seatA : seatB);

        const slotCount = Math.max(1, Math.floor((length - 0.42) / 0.64));
        const usable = length - 0.72;
        for (let j = 0; j < slotCount; j++) {
          if (rng() > occupancy) continue;
          // Leave a narrow gap every eight seats so aisles read in the crowd.
          if (j === Math.floor(slotCount / 2)) continue;
          const along = -usable / 2 + (j + 0.5) * (usable / Math.max(1, slotCount - 1)) + (rng() - 0.5) * 0.07;
          const personLateral = inner + tierDepth * (t + 0.46) + (rng() - 0.5) * 0.14;
          const scale = 0.92 + rng() * 0.14;
          dummy.position.set(
            sample.pos.x + sample.right.x * side * personLateral + sample.tangent.x * along,
            baseY + topY,
            sample.pos.z + sample.right.z * side * personLateral + sample.tangent.z * along,
          );
          dummy.rotation.set(0, yaw + (rng() - 0.5) * 0.6, 0);
          dummy.scale.set(scale, scale * (0.94 + rng() * 0.12), scale);
          dummy.updateMatrix();
          const shirt = SHIRT_COLORS[Math.floor(rng() * SHIRT_COLORS.length)];
          torsoMatrices.push(dummy.matrix.clone());
          torsoColors.push(shirt);
          headMatrices.push(dummy.matrix.clone());
          headColors.push(SKIN_COLORS[Math.floor(rng() * SKIN_COLORS.length)]);
          if (!lowDetail && rng() < 0.32) {
            armMatrices.push(dummy.matrix.clone());
            armColors.push(shirt);
          }
        }
      }

      // Cantilever roof, front fascia, steel posts, back wall and hoarding.
      place(roofMatrices, inner + standDepth / 2 + 0.2, roofY, standDepth + 1.1, 0.18, length + 0.1);
      roofColors.push(frameColor);
      place(fasciaMatrices, inner - 0.34, roofY - 0.08, 0.24, 0.56, length + 0.12);
      fasciaColors.push(accentColors[(si + k) % accentColors.length]);
      place(hoardingMatrices, inner - 0.12, 0.52, 0.16, 1.04, length + 0.05);
      hoardingColors.push(accentColors[(si * 2 + k) % accentColors.length]);
      const wallHeight = maxTop + 0.85;
      place(wallMatrices, inner + standDepth + 0.45, wallHeight / 2, 0.22, wallHeight, length + 0.06);
      wallColors.push(wallColor);
      if (track.night) {
        place(lightMatrices, inner + 2.4, roofY - 0.22, 0.14, 0.06, length * 0.92);
      }
      if (k % 2 === 0 || k === site.segments - 1) {
        const postH = roofY - 0.08;
        for (const postLateral of [inner + 0.12, inner + standDepth + 0.55]) {
          place(postMatrices, postLateral, postH / 2, 0.26, postH, 0.26);
          postColors.push(frameColor);
        }
      }
    }

    const middle = samples[(start + Math.floor((site.segments * segmentStep) / 2)) % n];
    centers.push(
      middle.pos
        .clone()
        .addScaledVector(middle.right, side * (middle.barrier + innerOffset + standDepth * 0.5)),
    );

    if (site.main) {
      // Big circuit sign on the main stand roof, facing the track.
      const signMat = new THREE.MeshBasicMaterial({
        map: makeStandSignTexture('GP 2026'),
        toneMapped: false,
        side: THREE.DoubleSide,
      });
      const signGroup = new THREE.Group();
      const signInner = middle.barrier + innerOffset;
      signGroup.position
        .copy(middle.pos)
        .addScaledVector(middle.right, side * (signInner - 0.45))
        .addScaledVector(middle.up, roofY + 1.0);
      const normal = middle.right.clone().multiplyScalar(-side);
      signGroup.rotation.y = Math.atan2(normal.x, normal.z);
      const backing = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 1.35, 0.14),
        new THREE.MeshStandardMaterial({ color: '#1b1e24', roughness: 0.55, metalness: 0.35 }),
      );
      backing.position.z = -0.02;
      signGroup.add(backing);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15), signMat);
      face.position.z = 0.06;
      signGroup.add(face);
      siteGroup.add(signGroup);
    }

    addColoredInstances(siteGroup, crowd.torso, torsoMat, torsoMatrices, torsoColors);
    addColoredInstances(siteGroup, crowd.head, headMat, headMatrices, headColors);
    const armsMesh = addColoredInstances(siteGroup, crowd.arms, armMat, armMatrices, armColors);
    if (armsMesh) crowdArms.push(armsMesh);
    group.add(siteGroup);
  }

  addColoredInstances(group, unitBox, concreteMat, tierMatrices, tierColors);
  addColoredInstances(group, unitBox, seatMat, seatMatrices, seatColors);
  addColoredInstances(group, unitBox, frameMat, roofMatrices, roofColors);
  addColoredInstances(group, unitBox, frameMat, postMatrices, postColors);
  addColoredInstances(group, unitBox, wallMat, wallMatrices, wallColors);
  addColoredInstances(group, unitBox, fasciaMat, fasciaMatrices, fasciaColors);
  addColoredInstances(group, unitBox, fasciaMat, hoardingMatrices, hoardingColors);
  if (lightMatrices.length > 0) addInstanced(group, unitBox, stripMat, lightMatrices);

  (group.userData as { crowdArms?: THREE.InstancedMesh[] }).crowdArms = crowdArms;
  return centers;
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
  mesh.computeBoundingSphere();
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
  // Trees are grouped into lap sectors so each sector gets its own bounds and
  // the ones behind the camera are culled.
  const sectorCount = 6;
  const freshBuckets = (): THREE.Matrix4[][] =>
    Array.from({ length: sectorCount }, () => [] as THREE.Matrix4[]);
  const trunks = freshBuckets();
  const crowns = Array.from({ length: sectorCount }, () => [[], [], []] as THREE.Matrix4[][]);
  const bushes = freshBuckets();
  const hills: THREE.Matrix4[] = [];
  const sectorOfSample = (index: number): number =>
    Math.min(sectorCount - 1, Math.floor((index / samples.length) * sectorCount));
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
    const sec = sectorOfSample(sample.index);
    dummy.position.set(x, groundY + h * 0.25, z);
    dummy.rotation.set(0, rng() * Math.PI, 0);
    dummy.scale.set(1, h * 0.5, 1);
    dummy.updateMatrix();
    trunks[sec].push(dummy.matrix.clone());
    dummy.position.set(x, groundY + h * 0.72, z);
    dummy.scale.set(h * 0.55, h, h * 0.55);
    dummy.updateMatrix();
    crowns[sec][i % 3].push(dummy.matrix.clone());
    if (i % 5 === 0) {
      dummy.position.set(x + (rng() - 0.5) * 8, groundY + 0.35, z + (rng() - 0.5) * 8);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(0.7 + rng() * 0.8, 0.45 + rng() * 0.5, 0.7 + rng() * 0.8);
      dummy.updateMatrix();
      bushes[sec].push(dummy.matrix.clone());
    }
  }
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.26, 1, 5);
  const crownGeo = new THREE.ConeGeometry(0.34, 1, 6);
  const bushGeo = new THREE.SphereGeometry(1, 7, 5);
  const bushMat = new THREE.MeshStandardMaterial({ color: '#31502b', roughness: 0.95 });
  for (let s = 0; s < sectorCount; s++) {
    addInstanced(group, trunkGeo, trunkMat, trunks[s], true);
    crowns[s].forEach((transforms, i) => addInstanced(group, crownGeo, leafMats[i], transforms, true));
    addInstanced(group, bushGeo, bushMat, bushes[s]);
  }

  if (monza) {
    // Tall cypress rows and umbrella pines: the two silhouettes that make the
    // Royal Park read as Monza from any camera angle.
    const cypress = freshBuckets();
    const pineTrunks = freshBuckets();
    const pineCrowns = freshBuckets();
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
      const sec = sectorOfSample(sample.index);
      dummy.position.set(x, groundY + h * 0.5, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(h * 0.19, h, h * 0.19);
      dummy.updateMatrix();
      cypress[sec].push(dummy.matrix.clone());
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
      const sec = sectorOfSample(sample.index);
      dummy.position.set(x, groundY + h * 0.32, z);
      dummy.rotation.set(0, rng() * Math.PI, 0);
      dummy.scale.set(0.5, h * 0.64, 0.5);
      dummy.updateMatrix();
      pineTrunks[sec].push(dummy.matrix.clone());
      dummy.position.set(x, groundY + h * 0.78, z);
      dummy.scale.set(h * 0.62, h * 0.24, h * 0.62);
      dummy.updateMatrix();
      pineCrowns[sec].push(dummy.matrix.clone());
    }
    const darkLeaf = new THREE.MeshStandardMaterial({ color: '#17351f', roughness: 0.96 });
    const pineCrownMat = new THREE.MeshStandardMaterial({ color: '#2c4a28', roughness: 0.95 });
    const cypressGeo = new THREE.ConeGeometry(0.5, 1, 5);
    const pineTrunkGeo = new THREE.CylinderGeometry(0.16, 0.24, 1, 5);
    const pineCrownGeo = new THREE.SphereGeometry(1, 8, 6);
    for (let s = 0; s < sectorCount; s++) {
      addInstanced(group, cypressGeo, darkLeaf, cypress[s], true);
      addInstanced(group, pineTrunkGeo, trunkMat, pineTrunks[s], true);
      addInstanced(group, pineCrownGeo, pineCrownMat, pineCrowns[s], true);
    }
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

export function buildEnvironment(track: TrackData, wet = false, lowDetail = false): THREE.Group {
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
  const crowdUniforms: CrowdUniforms = { uTime: { value: 0 }, uExcite: { value: 0.35 } };
  const crowdCenters = addGrandstands(group, track, crowdUniforms, lowDetail);
  (group.userData as { crowdUniforms?: CrowdUniforms; crowdCenters?: THREE.Vector3[] }).crowdUniforms = crowdUniforms;
  (group.userData as { crowdUniforms?: CrowdUniforms; crowdCenters?: THREE.Vector3[] }).crowdCenters = crowdCenters;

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
