import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { RacingLineMode } from '../physics/settings';
import { gridSlotPose } from '../physics/vehicle';
import { inRangeWrap, lateralOffset, sampleAtU, surfaceHeight } from '../tracks/trackMath';
import type { TrackData, TrackSample } from '../tracks/types';
import { createSignTexture } from '../garage/liveryTextures';
import { surfaceMaps } from './surfaceTextures';

// Shared procedural PBR sets: albedo, normal and roughness maps for every
// track surface. Anisotropy, mip maps and wrapping are set once when built.
const ASPHALT = surfaceMaps('asphalt');
const GRASS = surfaceMaps('grass');
const GRAVEL = surfaceMaps('gravel');
const CONCRETE = surfaceMaps('concrete');

function basisFor(sample: TrackSample): THREE.Matrix4 {
  return new THREE.Matrix4().makeBasis(sample.right, sample.up, sample.tangent);
}

function placeOnTrack(obj: THREE.Object3D, sample: TrackSample, lateral: number, lift = 0): void {
  obj.position.copy(sample.pos).addScaledVector(sample.right, lateral).addScaledVector(sample.up, lift);
  obj.quaternion.setFromRotationMatrix(basisFor(sample));
}

/** Distance to the barrier on one side; run-off is not always symmetric. */
function barrierAt(sample: TrackSample, side: 1 | -1): number {
  return side > 0 ? sample.barrierRight : sample.barrierLeft;
}

/** Cumulative lap distance at each sample row (row n wraps back to sample 0). */
function cumulativeDistances(track: TrackData): Float64Array {
  const n = track.samples.length;
  const dist = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    dist[i] = dist[i - 1] + track.samples[i - 1].pos.distanceTo(track.samples[i % n].pos);
  }
  return dist;
}

/**
 * Ribbon that follows the per-sample width, so a stretch narrowed to fit
 * beside another part of the lap keeps its asphalt inside its own barriers.
 * `edges` returns the left and right lateral offsets for a sample.
 */
function buildRibbon(
  track: TrackData,
  edges: (s: TrackSample) => [number, number],
  lift: number,
  material: THREE.Material,
  uvScale = 7,
): THREE.Mesh {
  const samples = track.samples;
  const n = samples.length;
  const positions = new Float32Array((n + 1) * 2 * 3);
  const uvs = new Float32Array((n + 1) * 2 * 2);
  const indices: number[] = [];
  let distance = 0;
  for (let i = 0; i <= n; i++) {
    const s = samples[i % n];
    if (i > 0) distance += samples[(i - 1) % n].pos.distanceTo(s.pos);
    const [left, right] = edges(s);
    const a = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, left).addScaledVector(s.up, lift);
    const b = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, right).addScaledVector(s.up, lift);
    positions.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    // Both UV axes are in metres / uvScale, so a 7 m tile stays square across
    // the road and along it instead of stretching one texture across the width.
    uvs.set([left / uvScale, distance / uvScale, right / uvScale, distance / uvScale], i * 4);
    if (i < n) {
      const k = i * 2;
      indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * The full-lap ribbon split into sections, each with its own bounds so the
 * renderer culls the road behind the camera and on the far side of the lap.
 */
function buildRibbonChunks(
  track: TrackData,
  edges: (s: TrackSample) => [number, number],
  lift: number,
  material: THREE.Material,
  uvScale = 7,
  maxChunks = 4,
): THREE.Group {
  const group = new THREE.Group();
  const samples = track.samples;
  const n = samples.length;
  const dist = cumulativeDistances(track);
  const chunks = Math.max(1, Math.min(maxChunks, Math.floor(n / 48)));
  for (let c = 0; c < chunks; c++) {
    const from = Math.floor((c * n) / chunks);
    const to = c === chunks - 1 ? n : Math.floor(((c + 1) * n) / chunks);
    const rows = to - from + 1;
    const positions = new Float32Array(rows * 2 * 3);
    const uvs = new Float32Array(rows * 2 * 2);
    const indices: number[] = [];
    for (let r = 0; r < rows; r++) {
      const i = from + r;
      const s = samples[i % n];
      const [left, right] = edges(s);
      const a = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, left).addScaledVector(s.up, lift);
      const b = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, right).addScaledVector(s.up, lift);
      positions.set([a.x, a.y, a.z, b.x, b.y, b.z], r * 6);
      uvs.set([left / uvScale, dist[i] / uvScale, right / uvScale, dist[i] / uvScale], r * 4);
      if (r < rows - 1) {
        const k = r * 2;
        indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

/**
 * A single run of apron between the asphalt edge and the barrier. `indexes`
 * lists the samples in order and may run past the end of the lap; the modulo
 * wraps them, so a trap that spans the start line is one continuous ribbon.
 * Long runs are split into sections so they can be culled too.
 */
function buildApronRibbon(
  track: TrackData,
  side: 1 | -1,
  indexes: number[],
  lift: number,
  material: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();
  const samples = track.samples;
  const n = samples.length;
  const count = indexes.length;
  if (count < 2) return group;
  const distAt = new Float64Array(count);
  for (let k = 1; k < count; k++) {
    const prev = samples[((indexes[k - 1] % n) + n) % n];
    const cur = samples[((indexes[k] % n) + n) % n];
    distAt[k] = distAt[k - 1] + prev.pos.distanceTo(cur.pos);
  }
  const segments = count - 1;
  const chunks = Math.max(1, Math.min(4, Math.floor(segments / 48)));
  let from = 0;
  for (let c = 0; c < chunks; c++) {
    const to = c === chunks - 1 ? count - 1 : Math.floor(((c + 1) * segments) / chunks);
    const rows = to - from + 1;
    const positions = new Float32Array(rows * 2 * 3);
    const uvs = new Float32Array(rows * 2 * 2);
    const indices: number[] = [];
    for (let r = 0; r < rows; r++) {
      const k = from + r;
      const s = samples[((indexes[k] % n) + n) % n];
      const edge = s.width / 2;
      const outer = Math.max(edge + 0.2, barrierAt(s, side));
      const [lo, hi] = side > 0 ? [edge, outer] : [-outer, -edge];
      const a = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, lo).addScaledVector(s.up, lift);
      const b = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, hi).addScaledVector(s.up, lift);
      positions.set([a.x, a.y, a.z, b.x, b.y, b.z], r * 6);
      uvs.set([lo / 8, distAt[k] / 8, hi / 8, distAt[k] / 8], r * 4);
      if (r < rows - 1) {
        const q = r * 2;
        indices.push(q, q + 2, q + 1, q + 1, q + 2, q + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    group.add(mesh);
    from = to;
  }
  return group;
}

/** Contiguous sample runs where one side's barrier stands off further than the base run-off. */
function runoffRuns(track: TrackData, side: 1 | -1): Array<[number, number]> {
  const n = track.samples.length;
  const flags = track.samples.map((s) => barrierAt(s, side) > s.width / 2 + track.runoff + 0.4);
  let start = flags.findIndex((flag) => !flag);
  if (start < 0) return [[0, n - 1]];
  const runs: Array<[number, number]> = [];
  let from = -1;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (flags[i] && from < 0) from = i;
    else if (!flags[i] && from >= 0) {
      runs.push([from, (i - 1 + n) % n]);
      from = -1;
    }
  }
  if (from >= 0) runs.push([from, (start - 1 + n) % n]);
  return runs;
}

function buildKerbs(track: TrackData): THREE.Mesh {
  const samples = track.samples;
  const n = samples.length;
  const positions: number[] = [];
  const colors: number[] = [];
  const red = new THREE.Color('#d3161d');
  const white = new THREE.Color('#f2f2f2');
  const addQuad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, color: THREE.Color) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, b.x, b.y, b.z, d.x, d.y, d.z, c.x, c.y, c.z);
    for (let i = 0; i < 6; i++) colors.push(color.r, color.g, color.b);
  };
  for (const side of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      const s = samples[i];
      const next = samples[(i + 1) % n];
      if (!s.kerb && !next.kerb) continue;
      const edge = s.width / 2;
      const inner = edge - 0.04;
      const outer = edge + 0.95;
      const a = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, side * inner).addScaledVector(s.up, 0.028);
      const b = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, side * outer).addScaledVector(s.up, 0.028);
      const c = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, side * inner).addScaledVector(next.up, 0.028);
      const d = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, side * outer).addScaledVector(next.up, 0.028);
      const color = Math.floor(i / 2) % 2 === 0 ? red : white;
      addQuad(a, b, c, d, color);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  // The left and right kerb runs are built from the same quad order with
  // opposite lateral directions, so one side faces down and disappears from the
  // chase camera. Kerbs are thin decals on the road; render both faces rather
  // than letting half the lap lose its red-and-white edge.
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/** True when both ends of a barrier segment fall inside the pit-lane gap. */
function barrierGap(track: TrackData, s: TrackSample, next: TrackSample, side: 1 | -1): boolean {
  if (track.pitLane.length <= 1 || side !== track.pitSide) return false;
  return (
    inRangeWrap(s.u, track.pitEntryU, track.pitExitU) && inRangeWrap(next.u, track.pitEntryU, track.pitExitU)
  );
}

interface BarrierBandOptions {
  colors?: (i: number) => THREE.Color;
  uvScale?: number;
}

/**
 * One vertical band of a barrier wall (plinth, painted panel or top rail).
 * Each quad takes its own sample's barrier offset at both ends: reusing the
 * current sample's offset for the next vertex made the wall kink and fall
 * short of the physics barrier wherever a gravel trap or a tapered section
 * moved the wall out.
 */
function buildBarrierBand(
  track: TrackData,
  side: 1 | -1,
  bottom: number,
  top: number,
  material: THREE.Material,
  options?: BarrierBandOptions,
): THREE.Group {
  const group = new THREE.Group();
  const samples = track.samples;
  const n = samples.length;
  const uvScale = options?.uvScale ?? 4;
  const dist = cumulativeDistances(track);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const edge = (s: TrackSample, y: number, out: THREE.Vector3): THREE.Vector3 =>
    out.copy(s.pos).addScaledVector(s.right, side * barrierAt(s, side)).addScaledVector(s.up, y);
  const chunks = Math.max(1, Math.min(4, Math.floor(n / 48)));
  for (let ch = 0; ch < chunks; ch++) {
    const from = Math.floor((ch * n) / chunks);
    const to = ch === chunks - 1 ? n : Math.floor(((ch + 1) * n) / chunks);
    const positions: number[] = [];
    const uvs: number[] = [];
    const colors: number[] = [];
    for (let i = from; i < to; i++) {
      const s = samples[i];
      const next = samples[(i + 1) % n];
      const length = s.pos.distanceTo(next.pos);
      if (barrierGap(track, s, next, side)) continue;
      edge(s, bottom, a);
      edge(s, top, b);
      edge(next, bottom, c);
      edge(next, top, d);
      const u0 = dist[i] / uvScale;
      const u1 = (dist[i] + length) / uvScale;
      const v1 = (top - bottom) / uvScale;
      positions.push(
        a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z,
        b.x, b.y, b.z, d.x, d.y, d.z, c.x, c.y, c.z,
      );
      uvs.push(u0, 0, u0, v1, u1, 0, u0, v1, u1, v1, u1, 0);
      if (options?.colors) {
        const col = options.colors(i);
        for (let k = 0; k < 6; k++) colors.push(col.r, col.g, col.b);
      }
    }
    if (positions.length === 0) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    if (options?.colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

function buildBarriers(track: TrackData): THREE.Group {
  const group = new THREE.Group();
  group.name = 'barriers';
  const white = new THREE.Color('#eceae5');
  const red = new THREE.Color('#c8102e');
  const blue = new THREE.Color('#1f4fa3');
  const panelMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    normalMap: CONCRETE.normalMap,
    roughnessMap: CONCRETE.roughnessMap,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.92,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    map: CONCRETE.map,
    normalMap: CONCRETE.normalMap,
    roughnessMap: CONCRETE.roughnessMap,
    color: '#b9bbbd',
    roughness: 1.0,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const railMat = new THREE.MeshStandardMaterial({
    color: '#464d57',
    normalMap: CONCRETE.normalMap,
    roughnessMap: CONCRETE.roughnessMap,
    roughness: 0.62,
    metalness: 0.72,
    side: THREE.DoubleSide,
  });
  // Concrete plinth, painted safety panel and a steel top rail. The old wall
  // was one flat coloured quad with no footing and no top edge.
  for (const side of [-1, 1] as const) {
    group.add(buildBarrierBand(track, side, 0, 0.22, plinthMat, { uvScale: 2 }));
    group.add(
      buildBarrierBand(track, side, 0.22, 1.12, panelMat, {
        uvScale: 2.4,
        colors: (i) => {
          const band = Math.floor(i / 10) % 4;
          return band === 0 ? red : band === 2 ? blue : white;
        },
      }),
    );
    group.add(buildBarrierBand(track, side, 1.12, 1.24, railMat, { uvScale: 2 }));
  }
  return group;
}

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function buildPitLane(track: TrackData): THREE.Group {
  const group = new THREE.Group();
  const pts = track.pitLane;
  if (pts.length < 2) return group;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const width = 9;
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i];
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const tangent = new THREE.Vector3().subVectors(next, prev).setY(0).normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tangent).normalize();
    // Widen the first ~70 m into an apron on the pit-wall side only. The old
    // fixed ribbon started at full offset, so the entry was a step off the
    // track edge; the flare gives a wide, gentle entry without covering the
    // racing surface.
    const t = i / Math.max(1, pts.length - 1);
    const flare = 1 - smoothstep(Math.min(1, t / 0.06));
    const inner = new THREE.Vector3().copy(cur).addScaledVector(right, -track.pitSide * width / 2);
    const outer = new THREE.Vector3().copy(cur).addScaledVector(right, track.pitSide * (width / 2 + 5 * flare));
    const a = inner;
    const b = outer;
    positions.push(a.x, a.y + 0.03, a.z, b.x, b.y + 0.03, b.z);
    uvs.push(0, (i * 4) / 6, (width + 5 * flare) / 6, (i * 4) / 6);
    if (i < pts.length - 1) {
      const k = i * 2;
      indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // DoubleSide: the entry apron is built from the track edge outward, so the
  // vertex order flips between left- and right-side lanes.
  group.add(
    new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        map: ASPHALT.map,
        normalMap: ASPHALT.normalMap,
        roughnessMap: ASPHALT.roughnessMap,
        color: '#c9cdd2',
        roughness: 0.95,
        metalness: 0.03,
        side: THREE.DoubleSide,
      }),
    ),
  );

  // Pit wall: a continuous concrete wall on the track side of the lane, with
  // gaps at the entry and the exit. The old version was a 34 m box floating at
  // the box, so most of the lane had no wall at all.
  const innerPts: THREE.Vector3[] = [];
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i];
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const tangent = new THREE.Vector3().subVectors(next, prev).setY(0).normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), tangent).normalize();
    innerPts.push(new THREE.Vector3().copy(cur).addScaledVector(right, -track.pitSide * (width / 2 + 0.1)));
  }
  {
    const wallPositions: number[] = [];
    const wallUvs: number[] = [];
    const wallHeight = 1.05;
    const from = 2;
    const to = Math.max(from + 2, innerPts.length - 8);
    let along = 0;
    for (let i = from; i < to; i++) {
      const p0 = innerPts[i];
      const p1 = innerPts[i + 1];
      const seg = p0.distanceTo(p1);
      const u0 = along / 3;
      const u1 = (along + seg) / 3;
      wallPositions.push(
        p0.x, p0.y, p0.z, p0.x, p0.y + wallHeight, p0.z, p1.x, p1.y, p1.z,
        p0.x, p0.y + wallHeight, p0.z, p1.x, p1.y + wallHeight, p1.z, p1.x, p1.y, p1.z,
      );
      wallUvs.push(u0, 0, u0, 0.35, u1, 0, u0, 0.35, u1, 0.35, u1, 0);
      along += seg;
    }
    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPositions, 3));
    wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wallUvs, 2));
    wallGeo.computeVertexNormals();
    const pitWall = new THREE.Mesh(
      wallGeo,
      new THREE.MeshStandardMaterial({
        map: CONCRETE.map,
        normalMap: CONCRETE.normalMap,
        roughnessMap: CONCRETE.roughnessMap,
        color: '#e4e6e8',
        roughness: 0.96,
        metalness: 0.04,
        side: THREE.DoubleSide,
      }),
    );
    pitWall.receiveShadow = true;
    group.add(pitWall);
  }

  // Garages and a lit pit box marker.
  const boxSample = track.samples[Math.round(track.pitBoxU * track.samples.length) % track.samples.length];
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1a1e26', roughness: 0.4, metalness: 0.35 });
  // Everything here is mirrored onto the side the lane actually runs on.
  const side = track.pitSide;
  const garageGroup = new THREE.Group();
  placeOnTrack(garageGroup, boxSample, side * (track.width / 2 + 10.0), 0);
  // Long along the pit lane (local Z), shallow across it (local X).
  const row = new THREE.Mesh(new THREE.BoxGeometry(8, 5.2, 44), darkMat);
  row.position.set(side * 5.2, 2.6, 0);
  garageGroup.add(row);
  for (let i = 0; i < 9; i++) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 2.7), new THREE.MeshStandardMaterial({ color: '#2c3542', roughness: 0.35, metalness: 0.35 }));
    door.position.set(side * 1.15, 1.6, -16 + i * 4.0);
    garageGroup.add(door);
  }
  const roofLine = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, 44), new THREE.MeshStandardMaterial({ color: '#e10600', emissive: '#e10600', emissiveIntensity: 0.5 }));
  roofLine.position.set(side * 1.1, 5.1, 0);
  garageGroup.add(roofLine);
  group.add(garageGroup);

  const pitSign = makeBoard('PIT', '#e10600', '#ffffff');
  pitSign.scale.setScalar(0.7);
  placeOnTrack(pitSign, boxSample, side * (track.width / 2 + 10.5), 2.2);
  group.add(pitSign);
  return group;
}

function makeBoard(text: string, bg: string, fg: string): THREE.Group {
  const group = new THREE.Group();
  const tex = createSignTexture(text, bg, fg);
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.DoubleSide });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), mat);
  panel.position.y = 1.55;
  panel.rotation.y = Math.PI;
  group.add(panel);
  const legMat = new THREE.MeshStandardMaterial({ color: '#50555c', metalness: 0.6, roughness: 0.4 });
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.06), legMat);
    leg.position.set(side * 0.5, 0.65, 0);
    group.add(leg);
  }
  return group;
}

function addStartGantry(group: THREE.Group, track: TrackData): void {
  const sample = track.samples[0];
  const gantry = new THREE.Group();
  placeOnTrack(gantry, sample, 0, 0);
  const postMat = new THREE.MeshStandardMaterial({ color: '#30353d', metalness: 0.65, roughness: 0.35 });
  const span = track.width + 4;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span, 0.55, 0.6), postMat);
  beam.position.y = 6.1;
  gantry.add(beam);
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 6.2, 0.42), postMat);
    post.position.set(side * span * 0.5, 3.1, 0);
    gantry.add(post);
  }
  // A conventional five-lamp race-light bridge. The old oversized GP 2026
  // sign sat directly in the driver's eyeline and made the start feel like a
  // menu card rather than a race starter.
  const lightHousing = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 0.82, 0.28),
    new THREE.MeshStandardMaterial({ color: '#080a0d', roughness: 0.62, metalness: 0.3 }),
  );
  lightHousing.position.set(0, 5.74, -0.08);
  gantry.add(lightHousing);
  const lip = new THREE.Mesh(
    new THREE.BoxGeometry(5.3, 0.08, 0.55),
    new THREE.MeshStandardMaterial({ color: '#20252c', roughness: 0.4, metalness: 0.55 }),
  );
  lip.position.set(0, 6.18, -0.08);
  gantry.add(lip);

  // Five start lights under the gantry beam, with dark bezels so the red
  // lamps read as race lights instead of glowing dots on a billboard.
  const lightMat = new THREE.MeshStandardMaterial({
    color: '#260000',
    emissive: '#ff1200',
    emissiveIntensity: 0,
    roughness: 0.3,
  });
  for (let i = 0; i < 5; i++) {
    const bezel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.31, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: '#181b20', roughness: 0.35, metalness: 0.5 }),
    );
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set((i - 2) * 0.82, 5.74, 0.12);
    gantry.add(bezel);
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), lightMat.clone());
    light.name = `start-light-${i}`;
    light.position.set((i - 2) * 0.82, 5.74, 0.2);
    gantry.add(light);
  }

  // Checkered start/finish strip.
  const check = document.createElement('canvas');
  check.width = 256;
  check.height = 64;
  const ctx = check.getContext('2d');
  if (ctx) {
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 4; y++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f5f5f5' : '#121417';
        ctx.fillRect(x * 16, y * 16, 16, 16);
      }
    }
  }
  const checkTex = new THREE.CanvasTexture(check);
  checkTex.colorSpace = THREE.SRGBColorSpace;
  const strip = new THREE.Mesh(
    new THREE.PlaneGeometry(track.width, 1.3),
    new THREE.MeshBasicMaterial({ map: checkTex, side: THREE.DoubleSide }),
  );
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(0, 0.035, 0.4);
  gantry.add(strip);
  group.add(gantry);
}

function addBrakingBoards(group: THREE.Group, track: TrackData): void {
  const ds = track.length / track.samples.length;
  const major = track.corners.filter((c) => c.radius < 190).slice(0, 7);
  // Street circuits put the boards on the wall, not in a run-off area that does
  // not exist; on a permanent circuit they stand on the gravel.
  const offsetFor = (sample: TrackSample) =>
    track.runoff < 4.5 ? sample.barrier + 1.0 : sample.width / 2 + 2.4;
  for (const corner of major) {
    for (const distance of [300, 200, 100]) {
      const back = Math.round(distance / ds);
      const idx = (corner.index - back + track.samples.length) % track.samples.length;
      const sample = track.samples[idx];
      const board = makeBoard(String(distance), distance === 100 ? '#e10600' : '#f8f8f8', distance === 100 ? '#ffffff' : '#0a0b0d');
      let side: 1 | -1 = corner.direction;
      if (track.pitLane.length > 1 && side === track.pitSide && inRangeWrap(sample.u, track.pitEntryU, track.pitExitU)) {
        side = side === 1 ? -1 : 1;
      }
      placeOnTrack(board, sample, side * offsetFor(sample), 0);
      board.scale.setScalar(distance === 100 ? 0.9 : 0.8);
      group.add(board);
    }
  }
}

function addDrsBoards(group: THREE.Group, track: TrackData): void {
  for (const zone of track.drsZones) {
    const idx = Math.round(zone.start * track.samples.length) % track.samples.length;
    const sample = track.samples[idx];
    const board = makeBoard('DRS', '#0b1f3a', '#38e8ff');
    // Keep the board off the pit lane: on the pit side it would stand in the
    // lane or on top of the pit wall.
    let side: 1 | -1 = 1;
    if (track.pitLane.length > 1 && side === track.pitSide && inRangeWrap(sample.u, track.pitEntryU, track.pitExitU)) {
      side = -1;
    }
    placeOnTrack(board, sample, side * (sample.width / 2 + 2.8), 0);
    group.add(board);
    // Painted DRS line across the asphalt.
    const line = new THREE.Mesh(
      new THREE.PlaneGeometry(track.width, 0.35),
      new THREE.MeshBasicMaterial({ color: '#38e8ff', transparent: true, opacity: 0.6 }),
    );
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.045, 0);
    const holder = new THREE.Group();
    placeOnTrack(holder, sample, 0, 0);
    holder.add(line);
    group.add(holder);
  }
}

function addOverpass(group: THREE.Group, track: TrackData): void {
  if (!track.overpass) return;
  const sample = track.samples[track.overpass.index];
  const concrete = new THREE.MeshStandardMaterial({ color: '#8f9197', roughness: 0.85, metalness: 0.05 });
  const dark = new THREE.MeshStandardMaterial({ color: '#4b4e55', roughness: 0.8 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(15, 0.9, 60), concrete);
  deck.position.copy(sample.pos).addScaledVector(sample.up, -0.55);
  deck.quaternion.setFromRotationMatrix(basisFor(sample));
  group.add(deck);
  for (const side of [-1, 1]) {
    for (const along of [-18, 18]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, Math.max(1, sample.pos.y - 1), 12), dark);
      const p = new THREE.Vector3().copy(sample.pos).addScaledVector(sample.right, side * 6.2).addScaledVector(sample.tangent, along);
      pillar.position.set(p.x, Math.max(0.5, sample.pos.y / 2 - 0.5), p.z);
      group.add(pillar);
    }
  }
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.1, 60), new THREE.MeshStandardMaterial({ color: '#dfe2e5', roughness: 0.5 }));
    rail.position.copy(sample.pos).addScaledVector(sample.right, side * 7.2).addScaledVector(sample.up, 0.6);
    rail.quaternion.setFromRotationMatrix(basisFor(sample));
    group.add(rail);
  }
}

function addPitEntryLines(group: THREE.Group, track: TrackData): void {
  if (track.pitLane.length < 2) return;
  const mat = new THREE.MeshBasicMaterial({ color: '#f2f2f2', transparent: true, opacity: 0.75 });
  for (const u of [track.pitEntryU, track.pitExitU]) {
    const sample = track.samples[Math.round(u * track.samples.length) % track.samples.length];
    const line = new THREE.Mesh(new THREE.PlaneGeometry(track.width * 0.9, 1.4), mat);
    line.rotation.x = -Math.PI / 2;
    const holder = new THREE.Group();
    placeOnTrack(holder, sample, 0, 0);
    holder.add(line);
    group.add(holder);
  }
}

const WIND_FLAG_WIDTH = 1.4;

/** Cloth flag material whose free edge ripples in the wind. */
function windFlagMaterial(color: string): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float flagWeight = clamp(position.x / ${WIND_FLAG_WIDTH.toFixed(2)}, 0.0, 1.0);
        vec3 flagWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        float flagPhase = flagWorld.x * 0.37 + flagWorld.z * 0.41;
        transformed.z += (
          sin(position.x * 5.2 - uTime * 7.5 + flagPhase) * 0.17 +
          sin(position.x * 9.0 - uTime * 11.0 + flagPhase * 1.7) * 0.05
        ) * flagWeight;
        transformed.y += cos(position.x * 4.1 - uTime * 6.0 + flagPhase) * 0.06 * flagWeight;`,
      );
    material.userData.shader = shader;
  };
  material.customProgramCacheKey = () => 'gp26-wind-flag';
  return material;
}

/** Trackside furniture that makes a circuit read as a real venue, not a ribbon. */
function addTracksideDecor(group: THREE.Group, track: TrackData, windFlags: THREE.MeshStandardMaterial[]): void {
  const samples = track.samples;
  const n = samples.length;
  const poleMat = new THREE.MeshStandardMaterial({ color: '#59616b', roughness: 0.5, metalness: 0.55 });
  const cameraMat = new THREE.MeshStandardMaterial({ color: '#171b21', roughness: 0.55, metalness: 0.45 });
  const flagMats = ['#e10600', '#f5f5f5', '#2f7dff', '#ffd400'].map((color) => {
    const material = windFlagMaterial(color);
    windFlags.push(material);
    return material;
  });
  const flagGeo = new THREE.PlaneGeometry(1.4, 0.78, 10, 4);
  flagGeo.translate(0.7, 0, 0);

  // Flag poles at regular marshal points.
  for (let i = 0; i < 14; i++) {
    const sample = samples[Math.round(((i + 0.45) / 14) * n) % n];
    const side = i % 2 === 0 ? 1 : -1;
    const flag = new THREE.Group();
    placeOnTrack(flag, sample, side * (barrierAt(sample, side) + 1.3), 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 5.2, 6), poleMat);
    mast.position.y = 2.6;
    flag.add(mast);
    const cloth = new THREE.Mesh(flagGeo, flagMats[i % flagMats.length]);
    cloth.position.set(0.02, 4.8, 0);
    flag.add(cloth);
    group.add(flag);
  }

  // Broadcast camera cranes overlooking the main corners.
  for (const [index, u] of [0.12, 0.34, 0.58, 0.82].entries()) {
    const sample = samples[Math.round(u * n) % n];
    const side = index % 2 === 0 ? 1 : -1;
    const crane = new THREE.Group();
    placeOnTrack(crane, sample, side * (barrierAt(sample, side) + 9.5), 0);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.35, 8.5, 0.35), poleMat);
    tower.position.y = 4.25;
    crane.add(tower);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 4.2), poleMat);
    arm.position.set(0, 8.1, -1.2);
    crane.add(arm);
    const camera = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.42), cameraMat);
    camera.position.set(0, 7.95, -3.1);
    crane.add(camera);
    group.add(crane);
  }

  // Team awnings / paddock tents around the start and the middle of the lap.
  for (const [index, u] of [0.985, 0.31, 0.73].entries()) {
    const sample = samples[Math.round(u * n) % n];
    const side = index === 0 ? 1 : -1;
    const awning = new THREE.Group();
    placeOnTrack(awning, sample, side * (barrierAt(sample, side) + 15), 0);
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(10, 2.4, 14),
      new THREE.MeshStandardMaterial({ color: '#d4d8dc', roughness: 0.7, metalness: 0.1 }),
    );
    base.position.y = 1.2;
    awning.add(base);
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.24, 14.8),
      new THREE.MeshStandardMaterial({ color: index === 0 ? '#e10600' : '#2f7dff', roughness: 0.5, metalness: 0.2 }),
    );
    roof.position.y = 2.55;
    awning.add(roof);
    group.add(awning);
  }

  // Small reflective marker posts keep the edge readable at speed and at night.
  const markerGeo = new THREE.BoxGeometry(0.16, 0.8, 0.16);
  const markerMat = new THREE.MeshStandardMaterial({ color: '#f4f4f4', emissive: '#4b5157', emissiveIntensity: 0.18 });
  const markerCount = 72;
  const markers = new THREE.InstancedMesh(markerGeo, markerMat, markerCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < markerCount; i++) {
    const sample = samples[Math.round((i / markerCount) * n) % n];
    const side: 1 | -1 = i % 2 === 0 ? 1 : -1;
    // Stand just behind the wall; on the pit side inside the pit lane zone the
    // old width-based offset put the post in the middle of the lane.
    const inPitLane =
      track.pitLane.length > 1 &&
      side === track.pitSide &&
      inRangeWrap(sample.u, track.pitEntryU, track.pitExitU);
    const markerLateral = inPitLane ? sample.width / 2 + 11.5 : barrierAt(sample, side) + 0.55;
    const p = new THREE.Vector3().copy(sample.pos).addScaledVector(sample.right, side * markerLateral);
    dummy.position.set(p.x, p.y + 0.4, p.z);
    dummy.rotation.set(0, Math.atan2(sample.tangent.x, sample.tangent.z), 0);
    dummy.updateMatrix();
    markers.setMatrixAt(i, dummy.matrix);
  }
  markers.instanceMatrix.needsUpdate = true;
  group.add(markers);
}

/** Straw bales, stage boards and service tents turn the gravel loops into rallies. */
function addRallyDecor(group: THREE.Group, track: TrackData): void {
  const samples = track.samples;
  const n = samples.length;
  const hayMat = new THREE.MeshStandardMaterial({ color: '#c8a55b', roughness: 1 });
  const hay = new THREE.InstancedMesh(new RoundedBoxGeometry(1.3, 0.78, 0.82, 2, 0.08), hayMat, 80);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 80; i++) {
    const sample = samples[Math.round((i / 80) * n) % n];
    const side = i % 2 === 0 ? 1 : -1;
    const p = new THREE.Vector3().copy(sample.pos).addScaledVector(sample.right, side * (sample.width / 2 + 7.3));
    dummy.position.set(p.x, p.y + 0.38, p.z);
    dummy.rotation.set(0, Math.atan2(sample.tangent.x, sample.tangent.z), 0);
    dummy.updateMatrix();
    hay.setMatrixAt(i, dummy.matrix);
  }
  hay.instanceMatrix.needsUpdate = true;
  group.add(hay);

  const boardText = ['STAGE', 'CAUTION', 'GRAVEL', 'JUMP', 'SERVICE'];
  for (let i = 0; i < 10; i++) {
    const sample = samples[Math.round(((i + 0.5) / 10) * n) % n];
    const side = i % 2 === 0 ? 1 : -1;
    const board = makeBoard(boardText[i % boardText.length], i % 3 === 0 ? '#e10600' : '#1e2a35', '#ffffff');
    board.scale.setScalar(1.15);
    placeOnTrack(board, sample, side * (sample.width / 2 + 10.5), 0);
    group.add(board);
  }

  for (let i = 0; i < 5; i++) {
    const sample = samples[Math.round(((i + 0.25) / 5) * n) % n];
    const side = i % 2 === 0 ? 1 : -1;
    const tent = new THREE.Group();
    placeOnTrack(tent, sample, side * (sample.width / 2 + 19), 0);
    const canvas = new THREE.Mesh(
      new THREE.BoxGeometry(8, 3.2, 11),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? '#e7e2d4' : '#c7d8e4', roughness: 0.9 }),
    );
    canvas.position.y = 1.6;
    tent.add(canvas);
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(6.8, 2.1, 4),
      new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? '#a33b2b' : '#2d5a78', roughness: 0.9 }),
    );
    roof.position.y = 4.1;
    roof.rotation.y = Math.PI / 4;
    tent.add(roof);
    group.add(tent);
  }
}

function buildTerrain(track: TrackData): THREE.Group {
  const group = new THREE.Group();
  group.name = 'terrain';
  const samples = track.samples;
  const n = samples.length;
  const columns = [0, 12, 30, 65, 120];
  const lapDist = cumulativeDistances(track);
  const color = new THREE.Color();
  const maps = track.surface === 'gravel' ? GRAVEL : GRASS;
  const mat = new THREE.MeshStandardMaterial({
    map: maps.map,
    normalMap: maps.normalMap,
    normalScale: new THREE.Vector2(0.8, 0.8),
    roughnessMap: maps.roughnessMap,
    vertexColors: true,
    roughness: 1,
    metalness: 0,
    // A steep cut beside an elevated straight is still a ground surface; never
    // let a single back-facing triangle turn it into a hole.
    side: THREE.DoubleSide,
  });
  // One section of the lap per chunk, so the terrain behind and ahead of the
  // camera is culled instead of drawn as one full-lap ribbon.
  const chunks = Math.max(1, Math.min(4, Math.floor(n / 48)));
  for (let ch = 0; ch < chunks; ch++) {
    const rowFrom = Math.floor((ch * n) / chunks);
    const rowTo = ch === chunks - 1 ? n : Math.floor(((ch + 1) * n) / chunks);
    const rows = rowTo - rowFrom + 1;
    const positions: number[] = [];
    const colors: number[] = [];
    const uvs: number[] = [];
    const noiseAt: number[] = [];
    const indices: number[] = [];
    for (const side of [-1, 1]) {
      const base = positions.length / 3;
      for (let r = 0; r < rows; r++) {
        const i = rowFrom + r;
        const s = samples[i % n];
        const along = lapDist[i];
        for (let col = 0; col < columns.length; col++) {
          const lateral = side * (s.width / 2 + 3.05 + columns[col]);
          const t = col / (columns.length - 1);
          const noise =
            Math.sin(i * 0.13 + col * 1.7) * 0.7 * t +
            Math.sin(i * 0.031 + col * 3.1) * 1.8 * t;
          positions.push(
            s.pos.x + s.right.x * lateral,
            0,
            s.pos.z + s.right.z * lateral,
          );
          noiseAt.push(noise);
          // UVs in 10 m tiles along the lap and across it: the old i/n * 18
          // stretched one grass tile along 300 m of track.
          uvs.push(along / 10, lateral / 10);
          // The map now carries the surface colour, so vertex colour is a soft
          // light/dark tint instead of a second green or tan multiplying it.
          const shade = 0.86 + Math.sin(i * 0.19 + col) * 0.07 + t * 0.04;
          if (track.surface === 'gravel') color.setRGB(0.95 * shade, 0.9 * shade, 0.82 * shade);
          else color.setRGB(0.82 * shade, 0.94 * shade, 0.78 * shade);
          colors.push(color.r, color.g, color.b);
          if (r < rows - 1 && col < columns.length - 1) {
            const k = base + r * columns.length + col;
            indices.push(k, k + 1, k + columns.length, k + columns.length, k + 1, k + columns.length + 1);
          }
        }
      }
    }

    // A terrain ribbon built from its own sample's elevation runs straight over
    // any lower part of the lap it reaches: COTA's 40 m climb into Turn 1 is a
    // shelf whose outer edge hangs above the start straight. Build every vertex
    // from the nearest track section instead, so a hillside follows the road it
    // is actually beside. Inside a road's footprint the terrain is dropped just
    // below the asphalt, which also stops it poking through a banked or elevated
    // corner.
    for (let v = 0; v < positions.length / 3; v += 1) {
      const x = positions[v * 3];
      const z = positions[v * 3 + 2];
      let nearest = samples[0];
      let nearestDistSq = Infinity;
      for (let i = 0; i < n; i += 1) {
        const s = samples[i];
        const dx = s.pos.x - x;
        const dz = s.pos.z - z;
        const d2 = dx * dx + dz * dz;
        if (d2 < nearestDistSq) {
          nearestDistSq = d2;
          nearest = s;
        }
      }
      const dist = Math.sqrt(nearestDistSq);
      const lateral = lateralOffset(nearest, x, z);
      const surface = surfaceHeight(nearest, lateral);
      const lip = nearest.width / 2 + 3.05;
      // The nearest sample is not always the right one at a tight loop: beside
      // COTA's start/finish the nearest section is the higher final corner, and
      // the terrain sat over the start straight. Drop the inner edge below the
      // lowest road within 35 m so it can never cover asphalt.
      let lowSurface = surface;
      for (let i = 0; i < n; i += 1) {
        const s = samples[i];
        const dx = s.pos.x - x;
        const dz = s.pos.z - z;
        if (dx * dx + dz * dz < 30 * 30) lowSurface = Math.min(lowSurface, s.pos.y);
      }
      let y: number;
      // A 120 m-wide ribbon on the inside of a tight loop can fold back over the
      // next straight. Lower the whole near corridor, not just the first column.
      if (dist <= 25) {
        y = lowSurface - 0.3;
      } else {
        const t = Math.min(1, (dist - lip) / 120);
        const ease = t * t * (3 - 2 * t);
        // Fade the rolling noise out by the outer edge and meet the wider
        // terrain at -0.06 m, so the ribbon no longer ends in a ridge or a hole.
        const hillFade = 1 - smoothstep(Math.min(1, Math.max(0, (t - 0.55) / 0.45)));
        y = surface * (1 - ease) - 0.06 * ease + noiseAt[v] * ease * hillFade;
      }
      positions[v * 3 + 1] = y;
    }

    // Both sides of a ribbon share one index pattern, but their lateral direction
    // reverses, so one side's triangles face down and vanish when seen from the
    // chase camera. Flip any face whose normal points below the horizon.
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i];
      const b = indices[i + 1];
      const c = indices[i + 2];
      const ux = positions[b * 3] - positions[a * 3];
      const uz = positions[b * 3 + 2] - positions[a * 3 + 2];
      const vx = positions[c * 3] - positions[a * 3];
      const vz = positions[c * 3 + 2] - positions[a * 3 + 2];
      if (uz * vx - ux * vz < 0) {
        indices[i + 1] = c;
        indices[i + 2] = b;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

function buildTireWalls(track: TrackData): THREE.Group {
  const group = new THREE.Group();
  const samples = track.samples;
  const n = samples.length;
  const geo = new THREE.CylinderGeometry(0.38, 0.43, 0.3, 10);
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.94, metalness: 0.02 });
  // One instanced chunk per lap sector, so tyre walls on the far side cull.
  const sectors = 4;
  const matrixBuckets: THREE.Matrix4[][] = Array.from({ length: sectors }, () => []);
  const colorBuckets: THREE.Color[][] = Array.from({ length: sectors }, () => []);
  const dummy = new THREE.Object3D();
  const black = new THREE.Color('#181a1d');
  const red = new THREE.Color('#b31119');
  const white = new THREE.Color('#e9e9e9');
  for (const side of [-1, 1] as const) {
    for (let i = 0; i < n; i += 6) {
      const s = samples[i];
      // A continuous three-high tyre wall around the whole lap looks like a kart
      // track. Stack them at the corners, and leave street circuits to their
      // concrete barriers.
      if (track.runoff < 4.5) continue;
      if (!s.kerb && s.radius > 240) continue;
      if (track.pitLane.length > 1 && side === track.pitSide && inRangeWrap(s.u, track.pitEntryU, track.pitExitU)) continue;
      const offset = side * (barrierAt(s, side) + 0.4);
      const x = s.pos.x + s.right.x * offset;
      const z = s.pos.z + s.right.z * offset;
      const y = s.pos.y + offset * s.right.y;
      const sector = Math.min(sectors - 1, Math.floor((i / n) * sectors));
      for (let stack = 0; stack < 3; stack++) {
        dummy.position.set(x, y + 0.16 + stack * 0.29, z);
        dummy.rotation.set(0, (i / 6) * 0.37, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        matrixBuckets[sector].push(dummy.matrix.clone());
        const band = Math.floor(i / 6) % 9;
        colorBuckets[sector].push(stack === 2 && band < 2 ? (band === 0 ? red : white) : black);
      }
    }
  }
  // Street circuits skip every tyre stack (their concrete walls do the job), so
  // there is nothing to instance. Without this guard `instanceColor` is null and
  // setting needsUpdate threw, which stopped every Monaco/Singapore race from
  // starting at all.
  for (let s = 0; s < sectors; s++) {
    const matrices = matrixBuckets[s];
    if (matrices.length === 0) continue;
    const instanced = new THREE.InstancedMesh(geo, mat, matrices.length);
    for (let i = 0; i < matrices.length; i++) {
      instanced.setMatrixAt(i, matrices[i]);
      instanced.setColorAt(i, colorBuckets[s][i]);
    }
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    instanced.computeBoundingSphere();
    instanced.castShadow = false;
    instanced.receiveShadow = true;
    group.add(instanced);
  }
  return group;
}

function buildMarshalPosts(track: TrackData, windFlags: THREE.MeshStandardMaterial[]): THREE.Group {
  const group = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ color: '#d9dde2', roughness: 0.55, metalness: 0.15 });
  const hutMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.7, metalness: 0.2 });
  const flagMat = windFlagMaterial('#ffb000');
  windFlags.push(flagMat);
  const flagGeo = new THREE.PlaneGeometry(1.3, 0.72, 10, 4);
  flagGeo.translate(0.65, 0, 0);
  const corners = track.corners.filter((c) => c.radius < 200).slice(0, 8);
  for (const corner of corners) {
    const sample = track.samples[corner.index];
    const side = corner.direction;
    const post = new THREE.Group();
    placeOnTrack(post, sample, side * (barrierAt(sample, side) + 1.9), 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.2, 6), postMat);
    mast.position.y = 2.1;
    post.add(mast);
    const hut = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.05, 1.1), hutMat);
    hut.position.set(0, 0.55, 0.1);
    post.add(hut);
    const flag = new THREE.Mesh(flagGeo, flagMat);
    flag.position.set(0.02, 3.55, 0);
    post.add(flag);
    group.add(post);
  }
  return group;
}

function buildSponsorBoards(track: TrackData): THREE.Group {
  const group = new THREE.Group();
  const texts = ['GP 2026', 'GRID', 'PULSE', 'NITRO', 'VELOCITY', 'RACE'];
  for (let i = 0; i < 12; i++) {
    const sample = track.samples[Math.round(((i + 0.5) / 12) * track.samples.length) % track.samples.length];
    let side: 1 | -1 = i % 2 === 0 ? 1 : -1;
    if (track.pitLane.length > 1 && side === track.pitSide && inRangeWrap(sample.u, track.pitEntryU, track.pitExitU)) {
      side = side === 1 ? -1 : 1;
    }
    const board = makeBoard(texts[i % texts.length], i % 3 === 0 ? '#e10600' : '#16202c', i % 3 === 0 ? '#ffffff' : '#8fe8ff');
    board.scale.setScalar(1.35);
    placeOnTrack(board, sample, side * (barrierAt(sample, side) + 1.8), 0);
    group.add(board);
  }
  return group;
}

function buildRubberLine(track: TrackData): THREE.Mesh {
  const samples = track.samples;
  const n = samples.length;
  const offsets = track.racingLine.offsets;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i < n; i++) {
    const s = samples[i];
    const next = samples[(i + 1) % n];
    const width = 0.55;
    const a = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, offsets[i] - width).addScaledVector(s.up, 0.026);
    const b = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, offsets[i] + width).addScaledVector(s.up, 0.026);
    const c = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, offsets[(i + 1) % n] - width).addScaledVector(next.up, 0.026);
    const d = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, offsets[(i + 1) % n] + width).addScaledVector(next.up, 0.026);
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, b.x, b.y, b.z, d.x, d.y, d.z, c.x, c.y, c.z);
    if (i < n - 1) {
      const k = i * 6;
      indices.push(k, k + 1, k + 2, k + 2, k + 3, k + 4);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({
    color: '#111216',
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1;
  return mesh;
}

function addStartGrid(group: THREE.Group, track: TrackData): void {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, 128, 256);
  ctx.strokeStyle = 'rgba(245,245,245,0.80)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 112, 240);
  ctx.fillStyle = 'rgba(245,245,245,0.70)';
  ctx.fillRect(22, 214, 84, 6);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(2.7, 5.2);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false });
  // One box per grid slot, from the same placement the cars spawn on. The old
  // single 50 m decal started at a fixed 0.986 and ran straight, so half the
  // field sat ahead of its box and the boxes curled off the road on banked and
  // curved starts.
  for (let slot = 0; slot < 20; slot++) {
    const pose = gridSlotPose(track, slot);
    const sample = sampleAtU(track, pose.u);
    const holder = new THREE.Group();
    placeOnTrack(holder, sample, pose.lateral, 0);
    // Same sub-sample correction the car gets, or the box sits up to 2.5 m off.
    holder.position.addScaledVector(sample.tangent, pose.shift);
    const box = new THREE.Mesh(geo, mat);
    box.rotation.x = -Math.PI / 2;
    box.position.y = 0.03;
    holder.add(box);
    group.add(holder);
  }
}

export function buildTrackGroup(track: TrackData, wet = false): THREE.Group {
  const group = new THREE.Group();
  group.name = 'circuit';
  const windFlags: THREE.MeshStandardMaterial[] = [];
  (group.userData as { windFlags?: THREE.MeshStandardMaterial[] }).windFlags = windFlags;

  const roadMaps = track.surface === 'gravel' ? GRAVEL : ASPHALT;
  const roadNormal = track.surface === 'gravel' ? 1.25 : 0.85;
  const asphalt = new THREE.MeshStandardMaterial({
    map: roadMaps.map,
    normalMap: roadMaps.normalMap,
    normalScale: new THREE.Vector2(roadNormal, roadNormal),
    roughnessMap: roadMaps.roughnessMap,
    color: wet ? '#8b9198' : track.night ? '#8d9096' : '#ffffff',
    roughness: track.surface === 'gravel' ? 1.0 : wet ? 0.62 : 1.0,
    metalness: wet ? 0.06 : 0.02,
    // A few circuit polygons reverse their sample winding through the start
    // loop. A single-sided ribbon then vanishes there and the car looks like it
    // is parked on the grass; the road is a flat surface, so draw both faces.
    side: THREE.DoubleSide,
  });
  group.add(buildRibbonChunks(track, (s) => [-s.width / 2, s.width / 2], 0.01, asphalt, 7));

  // Run-off aprons. The physics barrier sits on the outside edge of this
  // surface, so there is no invisible wall short of the wall. Street circuits
  // get tarmac right up to the barrier; permanent circuits get gravel.
  const street = track.runoff < 4.5;
  const runoffMat = street
    ? new THREE.MeshStandardMaterial({
        map: ASPHALT.map,
        normalMap: ASPHALT.normalMap,
        normalScale: new THREE.Vector2(0.7, 0.7),
        roughnessMap: ASPHALT.roughnessMap,
        color: track.night ? '#565b63' : '#787e88',
        roughness: 0.96,
        metalness: 0.02,
      })
    : new THREE.MeshStandardMaterial({
        map: GRAVEL.map,
        normalMap: GRAVEL.normalMap,
        normalScale: new THREE.Vector2(1.2, 1.2),
        roughnessMap: GRAVEL.roughnessMap,
        color: track.night ? '#6b6d70' : '#e9e2d6',
        roughness: 1.0,
      });
  const trapRuns = { left: runoffRuns(track, -1), right: runoffRuns(track, 1) };
  if (trapRuns.left.length === 0 && trapRuns.right.length === 0) {
    for (const side of [-1, 1] as const) {
      group.add(
        buildRibbon(
          track,
          (s) => {
            const edge = s.width / 2;
            // Fill all the way to this sample's barrier so the corner gravel
            // traps are visible and match where the physics wall actually is.
            const apron = Math.max(1.4, barrierAt(s, side) - edge + 0.05);
            return side > 0 ? [edge, edge + apron] : [-edge - apron, -edge];
          },
          -0.005,
          runoffMat,
          8,
        ),
      );
    }
  } else {
    // A circuit with named gravel traps gets grass from the white line to the
    // barrier, with the gravel laid over it only where the barrier stands off.
    // Keeping one continuous apron meant Monza was ringed with tan all lap, so
    // the five traps did not read as traps at all.
    const vergeMat = new THREE.MeshStandardMaterial({
      map: GRASS.map,
      normalMap: GRASS.normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: GRASS.roughnessMap,
      color: '#e6f0d6',
      roughness: 1,
      metalness: 0,
    });
    const n = track.samples.length;
    const loop = Array.from({ length: n + 1 }, (_, i) => i % n);
    for (const side of [-1, 1] as const) {
      group.add(buildApronRibbon(track, side, loop, -0.014, vergeMat));
      const runs = side > 0 ? trapRuns.right : trapRuns.left;
      for (const [from, to] of runs) {
        const length = ((to - from + n) % n) + 1;
        const indexes: number[] = [];
        // One sample either side lets the gravel taper into the verge instead
        // of ending on a step where the barrier reaches its base offset.
        for (let k = -1; k <= length; k++) indexes.push(from + k);
        group.add(buildApronRibbon(track, side, indexes, -0.004, runoffMat));
      }
    }
  }
  group.add(buildTerrain(track));

  if (track.surface === 'asphalt') {
    const white = new THREE.MeshStandardMaterial({ color: '#efefef', roughness: 0.6, side: THREE.DoubleSide });
    for (const side of [-1, 1]) {
      group.add(
        buildRibbonChunks(
          track,
          (s) => {
            const edge = s.width / 2;
            return side > 0 ? [edge - 0.29, edge - 0.15] : [-edge + 0.15, -edge + 0.29];
          },
          0.022,
          white,
          4,
        ),
      );
    }
    group.add(buildKerbs(track));
  }
  group.add(buildBarriers(track));
  group.add(buildPitLane(track));
  group.add(buildTireWalls(track));
  group.add(buildMarshalPosts(track, windFlags));
  group.add(buildSponsorBoards(track));
  group.add(buildRubberLine(track));
  group.userData.asphalt = asphalt;
  if (wet && track.surface === 'asphalt') {
    // The drying line: a ribbon along the racing line that fades in as the
    // session dries the line and the surrounding asphalt stays wet.
    const dryMaterial = new THREE.MeshStandardMaterial({
      color: track.night ? '#b6bac0' : '#e8e4d8',
      roughness: 0.92,
      metalness: 0.02,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const dryLine = buildRibbon(
      track,
      (s) => {
        const off = (track.racingLine.offsets[s.index] ?? 0) * 0.85;
        const w = Math.min(2.4, Math.max(1.1, s.width * 0.18));
        return [off - w, off + w];
      },
      0.02,
      dryMaterial,
      9,
    );
    dryLine.name = 'dry-line';
    dryLine.visible = false;
    dryLine.renderOrder = 1;
    group.userData.dryLine = dryLine;
    group.add(dryLine);
  }
  addStartGantry(group, track);
  addStartGrid(group, track);
  addBrakingBoards(group, track);
  addDrsBoards(group, track);
  addOverpass(group, track);
  addPitEntryLines(group, track);
  addTracksideDecor(group, track, windFlags);
  if (track.surface === 'gravel') addRallyDecor(group, track);
  return group;
}

export function buildRacingLineMesh(track: TrackData, mode: RacingLineMode): THREE.Object3D | null {
  if (mode === 'off') return null;
  const samples = track.samples;
  const n = samples.length;
  const positions: number[] = [];
  const colors: number[] = [];
  const green = new THREE.Color('#21ff9d');
  const yellow = new THREE.Color('#ffe04a');
  const red = new THREE.Color('#ff2e2e');
  const color = new THREE.Color();
  const pushVertex = (p: THREE.Vector3, c: THREE.Color) => {
    positions.push(p.x, p.y, p.z);
    colors.push(c.r, c.g, c.b);
  };
  for (let i = 0; i < n; i++) {
    const next = samples[(i + 1) % n];
    const s = samples[i];
    const braking = Math.max(track.racingLine.braking[i], track.racingLine.braking[(i + 1) % n]);
    const show = mode === 'full' || braking > 0.015 || s.radius < 260 || next.radius < 260;
    if (!show) continue;
    const t = Math.min(1, braking * 1.8);
    color.copy(green).lerp(yellow, Math.min(1, t * 2));
    if (t > 0.5) color.lerp(red, (t - 0.5) * 2);
    const offA = track.racingLine.offsets[i];
    const offB = track.racingLine.offsets[(i + 1) % n];
    const a1 = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, offA - 0.09).addScaledVector(s.up, 0.055);
    const a2 = new THREE.Vector3().copy(s.pos).addScaledVector(s.right, offA + 0.09).addScaledVector(s.up, 0.055);
    const b1 = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, offB - 0.09).addScaledVector(next.up, 0.055);
    const b2 = new THREE.Vector3().copy(next.pos).addScaledVector(next.right, offB + 0.09).addScaledVector(next.up, 0.055);
    pushVertex(a1, color);
    pushVertex(b1, color);
    pushVertex(a2, color);
    pushVertex(b1, color);
    pushVertex(b2, color);
    pushVertex(a2, color);
  }
  if (positions.length === 0) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 2;
  return mesh;
}
