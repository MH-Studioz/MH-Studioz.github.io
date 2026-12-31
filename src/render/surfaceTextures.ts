import * as THREE from 'three';

/**
 * Procedural PBR surface sets: an albedo map plus a matching tangent-space
 * normal map and a roughness map, generated once per surface and shared by
 * every material that uses it. No image files are shipped; everything is built
 * from seeded tileable noise so the tracks stay a few kilobytes of code.
 */
export type SurfaceKind = 'asphalt' | 'grass' | 'gravel' | 'concrete';

export interface PbrSurface {
  map: THREE.CanvasTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.DataTexture;
}

const SIZE: Record<SurfaceKind, number> = {
  asphalt: 512,
  grass: 512,
  gravel: 512,
  concrete: 256,
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seamlessly tileable value noise with `cells` lattice points per tile. */
function tileNoise(seed: number, cells: number): (u: number, v: number) => number {
  const rnd = mulberry32(seed);
  const g = new Float32Array(cells * cells);
  for (let i = 0; i < g.length; i++) g[i] = rnd();
  const at = (x: number, y: number): number => {
    const xi = ((x % cells) + cells) % cells;
    const yi = ((y % cells) + cells) % cells;
    return g[yi * cells + xi];
  };
  return (u: number, v: number): number => {
    const x = u * cells;
    const y = v * cells;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const tx = x - x0;
    const ty = y - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = at(x0, y0);
    const b = at(x0 + 1, y0);
    const c = at(x0, y0 + 1);
    const d = at(x0 + 1, y0 + 1);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  };
}

interface SurfaceSample {
  r: number;
  g: number;
  b: number;
  height: number;
  rough: number;
}

const noiseCache = new Map<string, (u: number, v: number) => number>();
function n(seed: number, cells: number): (u: number, v: number) => number {
  const key = `${seed}:${cells}`;
  let fn = noiseCache.get(key);
  if (!fn) {
    fn = tileNoise(seed, cells);
    noiseCache.set(key, fn);
  }
  return fn;
}

/** Sum of noise fields; `octaves` is a list of [seed, cells]. */
function fbm(u: number, v: number, octaves: Array<[number, number]>): number {
  let sum = 0;
  for (const [seed, cells] of octaves) sum += n(seed, cells)(u, v);
  return sum / octaves.length;
}

function smooth(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function asphaltPixel(u: number, v: number): SurfaceSample {
  const patches = fbm(u, v, [[101, 4], [102, 8], [103, 16]]);
  const mid = n(104, 48)(u, v);
  const grain = n(105, 128)(u, v) * 0.6 + n(106, 192)(u, v) * 0.4;
  // Scattered light aggregate stones sit proud of the dark bitumen.
  const stone = smooth(0.62, 0.86, grain) * 46;
  const base = 38 + (patches - 0.5) * 20 + (mid - 0.5) * 14;
  return {
    r: Math.max(0, Math.min(255, base + 4 + stone)),
    g: Math.max(0, Math.min(255, base + 6 + stone)),
    b: Math.max(0, Math.min(255, base + 10 + stone)),
    height: 0.35 * patches + 0.35 * mid + 0.3 * grain,
    rough: 0.8 + 0.16 * grain - 0.1 * (patches - 0.5),
  };
}

function grassPixel(u: number, v: number): SurfaceSample {
  const patches = fbm(u, v, [[201, 4], [202, 8], [203, 16]]);
  const tufts = n(204, 40)(u, v);
  const blades = n(205, 160)(u, v) * 0.7 + n(206, 210)(u, v) * 0.3;
  const dry = smooth(0.66, 0.92, n(207, 12)(u, v)) * 0.5;
  const light = 0.55 + patches * 0.45 + (tufts - 0.5) * 0.3 + (blades - 0.5) * 0.35;
  return {
    r: Math.max(0, Math.min(255, 44 + light * 46 + dry * 34)),
    g: Math.max(0, Math.min(255, 74 + light * 62 + dry * 20)),
    b: Math.max(0, Math.min(255, 30 + light * 22)),
    height: 0.3 * patches + 0.25 * tufts + 0.45 * blades,
    rough: 0.86 + 0.12 * blades,
  };
}

function gravelPixel(u: number, v: number): SurfaceSample {
  const patches = fbm(u, v, [[301, 4], [302, 10], [303, 20]]);
  const grain = n(304, 64)(u, v) * 0.55 + n(305, 128)(u, v) * 0.45;
  // Rounded pebbles: a thresholded field with soft edges and dark gaps.
  const pebble = smooth(0.42, 0.6, grain);
  const glint = smooth(0.78, 0.95, grain);
  const sand = 116 + (patches - 0.5) * 44;
  const warm = 0.5 + patches * 0.5;
  const r = sand * (0.86 + 0.24 * pebble) + glint * 44;
  const g = sand * (0.76 + 0.22 * pebble) * (0.94 + warm * 0.08) + glint * 40;
  const b = sand * (0.62 + 0.2 * pebble) + glint * 32;
  return {
    r: Math.max(0, Math.min(255, r)),
    g: Math.max(0, Math.min(255, g)),
    b: Math.max(0, Math.min(255, b)),
    height: 0.25 * patches + 0.75 * pebble,
    rough: 0.82 + 0.16 * (1 - pebble) + 0.04 * glint,
  };
}

function concretePixel(u: number, v: number): SurfaceSample {
  const blotch = fbm(u, v, [[401, 3], [402, 6], [403, 12]]);
  const fine = n(404, 64)(u, v);
  const pores = n(405, 128)(u, v);
  const stain = n(406, 8)(u, v);
  const pore = smooth(0.78, 0.94, pores) * 28;
  const base = 138 + (blotch - 0.5) * 34 + (fine - 0.5) * 16 + (stain - 0.5) * 14 - pore;
  return {
    r: Math.max(0, Math.min(255, base + 4)),
    g: Math.max(0, Math.min(255, base + 3)),
    b: Math.max(0, Math.min(255, base - 1)),
    height: 0.45 * blotch + 0.3 * fine + 0.25 * (1 - smooth(0.78, 0.94, pores)),
    rough: 0.68 + 0.24 * fine + 0.06 * (1 - blotch),
  };
}

const PIXEL: Record<SurfaceKind, (u: number, v: number) => SurfaceSample> = {
  asphalt: asphaltPixel,
  grass: grassPixel,
  gravel: gravelPixel,
  concrete: concretePixel,
};

/** Height field to tangent-space normal map (OpenGL +Y up). */
function normalTexture(height: Float32Array, size: number, strength: number): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  const at = (x: number, y: number): number => {
    const xi = ((x % size) + size) % size;
    const yi = ((y % size) + size) % size;
    return height[yi * size + xi];
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      let nx = -dx;
      let ny = -dy;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;
      const i = (y * size + x) * 4;
      data[i] = Math.round((nx * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function roughnessTexture(rough: Float32Array, size: number): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    // roughnessMap is read from the green channel.
    const b = Math.round(Math.max(0, Math.min(1, rough[i])) * 255);
    data[i * 4] = b;
    data[i * 4 + 1] = b;
    data[i * 4 + 2] = b;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const cache = new Map<SurfaceKind, PbrSurface>();

/** Shared albedo, normal and roughness maps for one surface kind. */
export function surfaceMaps(kind: SurfaceKind): PbrSurface {
  const cached = cache.get(kind);
  if (cached) return cached;
  const size = SIZE[kind];
  const pixel = PIXEL[kind];
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  const img = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  const rough = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const s = pixel((x + 0.5) / size, (y + 0.5) / size);
      const i = y * size + x;
      img.data[i * 4] = s.r;
      img.data[i * 4 + 1] = s.g;
      img.data[i * 4 + 2] = s.b;
      img.data[i * 4 + 3] = 255;
      height[i] = s.height;
      rough[i] = s.rough;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const strength = kind === 'asphalt' ? 2.3 : kind === 'gravel' ? 4.2 : kind === 'grass' ? 3.4 : 2.2;
  const surface: PbrSurface = {
    map,
    normalMap: normalTexture(height, size, strength),
    roughnessMap: roughnessTexture(rough, size),
  };
  cache.set(kind, surface);
  return surface;
}

/** Copies of a surface's maps tiled `repeat` times across their UV space. */
export function tiledSurface(surface: PbrSurface, repeatX: number, repeatY = repeatX): PbrSurface {
  const retile = <T extends THREE.Texture>(tex: T): T => {
    const copy = tex.clone() as T;
    copy.wrapS = THREE.RepeatWrapping;
    copy.wrapT = THREE.RepeatWrapping;
    copy.repeat.set(repeatX, repeatY);
    copy.anisotropy = 8;
    copy.needsUpdate = true;
    return copy;
  };
  return {
    map: retile(surface.map),
    normalMap: retile(surface.normalMap),
    roughnessMap: retile(surface.roughnessMap),
  };
}
