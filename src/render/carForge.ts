import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { KeywordCarSpec } from './carKeywords';

/**
 * The keyword forge. Every class model is built here from its blueprint and
 * keyword list: no uploaded scans. Each helper returns plain meshes parented to
 * a root group, which CarVisual merges by material for a cheap grid.
 */
export interface ForgeContext {
  body: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  secondary: THREE.MeshStandardMaterial;
  carbon: THREE.MeshStandardMaterial;
  titanium: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  wheel: THREE.MeshStandardMaterial;
  dark: THREE.MeshStandardMaterial;
  glass: (key: string, color: string, roughness: number, metalness: number, opacity: number, env?: number) => THREE.MeshStandardMaterial;
  light: (kind: 'head' | 'drl' | 'tail' | 'marker') => THREE.MeshStandardMaterial;
  addWheel: (parent: THREE.Group, front: boolean, x: number, z: number, width: number, radius: number, style?: 'road' | 'open' | 'kart') => void;
  addHelmet: (x: number, y: number, z: number) => void;
}

export interface ExhaustOutlet {
  x: number;
  y: number;
  z: number;
  dx: number;
  dy: number;
  dz: number;
  radius: number;
}

export interface ForgeResult {
  root: THREE.Group;
  frontWing?: THREE.Object3D;
  rearWing?: THREE.Object3D;
  drsFlap?: THREE.Object3D;
  endplates: THREE.Object3D[];
  /** Tailpipe exits in the car's local frame, used by the flame system. */
  exhausts: ExhaustOutlet[];
}

type Mat = THREE.Material;
type Vec3 = [number, number, number];

function mesh(geo: THREE.BufferGeometry, mat: Mat): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function box(w: number, h: number, d: number, mat: Mat, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Mesh {
  const m = mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}

function rbox(w: number, h: number, d: number, r: number, mat: Mat, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Mesh {
  const safe = Math.max(0.004, Math.min(r, w * 0.45, h * 0.45, d * 0.45));
  const m = mesh(new RoundedBoxGeometry(w, h, d, 3, safe), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  return m;
}

function tube(a: Vec3, b: Vec3, radius: number, mat: Mat, radial = 8): THREE.Mesh {
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const m = mesh(new THREE.CylinderGeometry(radius, radius, len, radial), mat);
  m.position.copy(va).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

function projector(x: number, y: number, z: number, size: number, ctx: ForgeContext, root: THREE.Group): void {
  const bezel = mesh(new THREE.CylinderGeometry(size * 1.35, size * 1.35, 0.04, 16), ctx.metal);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.set(x, y, z);
  root.add(bezel);
  const lens = mesh(new THREE.CylinderGeometry(size, size, 0.05, 16), ctx.light('head'));
  lens.rotation.x = Math.PI / 2;
  lens.position.set(x, y, z + 0.014);
  root.add(lens);
}

interface Station {
  z: number;
  /** Half width. */
  w: number;
  y0: number;
  y1: number;
  /** Superellipse exponent: higher is boxier. */
  round?: number;
}

/** Smooth closed hull lofted through superellipse stations along Z. */
function loftGeometry(stations: Station[], seg = 20): THREE.BufferGeometry {
  const sorted = [...stations].sort((a, b) => a.z - b.z);
  const zmin = sorted[0].z;
  const zmax = sorted[sorted.length - 1].z;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (const s of sorted) {
    const cy = (s.y0 + s.y1) / 2;
    const hy = Math.max(0.004, (s.y1 - s.y0) / 2);
    const n = s.round ?? 3.4;
    for (let k = 0; k < seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      const c = Math.cos(a);
      const sn = Math.sin(a);
      const px = s.w * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      const py = cy + hy * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n);
      positions.push(px, py, s.z);
      uvs.push(k / seg, (s.z - zmin) / Math.max(0.001, zmax - zmin));
    }
  }
  for (let si = 0; si < sorted.length - 1; si++) {
    for (let k = 0; k < seg; k++) {
      const a = si * seg + k;
      const b = si * seg + ((k + 1) % seg);
      const c = (si + 1) * seg + k;
      const d = (si + 1) * seg + ((k + 1) % seg);
      indices.push(a, c, b, b, c, d);
    }
  }
  const firstCenter = sorted.length * seg;
  positions.push(0, (sorted[0].y0 + sorted[0].y1) / 2, sorted[0].z);
  uvs.push(0.5, 0);
  const lastCenter = firstCenter + 1;
  const last = sorted[sorted.length - 1];
  positions.push(0, (last.y0 + last.y1) / 2, last.z);
  uvs.push(0.5, 1);
  for (let k = 0; k < seg; k++) {
    const k2 = (k + 1) % seg;
    indices.push(firstCenter, k, k2);
    const base = (sorted.length - 1) * seg;
    indices.push(lastCenter, base + k, base + k2);
  }
  // Closed hull: flip the winding if the signed volume is negative.
  let volume = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3;
    const b = indices[i + 1] * 3;
    const c = indices[i + 2] * 3;
    volume +=
      positions[a] * (positions[b + 1] * positions[c + 2] - positions[b + 2] * positions[c + 1]) -
      positions[a + 1] * (positions[b] * positions[c + 2] - positions[b + 2] * positions[c]) +
      positions[a + 2] * (positions[b] * positions[c + 1] - positions[b + 1] * positions[c]);
  }
  if (volume < 0) {
    for (let i = 0; i < indices.length; i += 3) {
      const t = indices[i + 1];
      indices[i + 1] = indices[i + 2];
      indices[i + 2] = t;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Thin vertical fin (shark fin / rally wing profile) on the centreline. */
function addFin(root: THREE.Group, mat: Mat, zFront: number, zRear: number, yBase: number, height: number, thickness = 0.024, x = 0): void {
  const len = zFront - zRear;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(len, 0);
  shape.lineTo(len * 0.68, height * 0.36);
  shape.lineTo(len * 0.17, height);
  shape.lineTo(0, height * 0.84);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  const fin = mesh(geo, mat);
  fin.rotation.y = Math.PI / 2;
  fin.position.set(x - thickness / 2, yBase, zFront);
  root.add(fin);
}

/** Body-coloured wheel-arch lip wrapped over the top of a tyre. */
function addArch(root: THREE.Group, mat: Mat, side: number, x: number, z: number, wheelRadius: number, tube = 0.04): void {
  const arch = mesh(new THREE.TorusGeometry(wheelRadius + 0.08, tube, 8, 24, Math.PI), mat);
  arch.rotation.y = Math.PI / 2;
  arch.position.set(side * x, wheelRadius, z);
  root.add(arch);
}

function redRainLight(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: '#ff1010', emissive: '#ff0000', emissiveIntensity: 2.2, roughness: 0.3 });
}

function makeResult(root: THREE.Group): ForgeResult {
  return { root, endplates: [], exhausts: [] };
}

/** Entry point: pick the builder named by the class blueprint. */
export function forgeCar(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  switch (spec.blueprint) {
    case 'open-wheel':
      return buildOpenWheel(spec, ctx);
    case 'coupe':
      return buildCoupe(spec, ctx);
    case 'hypercar':
      return buildHypercar(spec, ctx);
    case 'prototype':
      return buildPrototype(spec, ctx);
    case 'sedan':
      return buildSedan(spec, ctx);
    case 'hatch':
      return buildHatch(spec, ctx);
    case 'pickup':
      return buildPickup(spec, ctx);
    case 'kart':
      return buildKart(spec, ctx);
  }
}

function buildOpenWheel(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const o = spec.open!;
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, titanium, dark } = ctx;
  const half = o.length / 2;
  const tipZ = half - 0.06;
  const cyl = o.cockpitTop;

  // Floor, plank and diffuser.
  root.add(rbox(o.floorHalf * 2, 0.055, o.length * 0.8, 0.025, carbon, 0, 0.14, -0.12));
  root.add(box(o.floorHalf * 0.42, 0.016, o.length * 0.62, dark, 0, 0.105, -0.2));
  root.add(rbox(o.floorHalf * 1.5, 0.26, 0.5, 0.04, carbon, 0, 0.17, -half + 0.38, -0.25));
  for (let i = 0; i < 4; i++) {
    root.add(box(0.025, 0.22, 0.42, carbon, -0.42 + i * 0.28, 0.19, -half + 0.32, -0.25));
  }

  // Monocoque and nose.
  const mono = loftGeometry([
    { z: -0.58, w: o.floorHalf * 0.52, y0: 0.16, y1: cyl - 0.05, round: 3.2 },
    { z: 0.22, w: o.floorHalf * 0.56, y0: 0.15, y1: cyl, round: 3.2 },
    { z: 0.76, w: o.floorHalf * 0.46, y0: 0.155, y1: cyl * 0.82, round: 3.0 },
    { z: spec.wheel.frontZ - 0.05, w: o.floorHalf * 0.31, y0: 0.17, y1: cyl * 0.65, round: 2.8 },
    { z: spec.wheel.frontZ + (tipZ - spec.wheel.frontZ) * 0.45, w: o.floorHalf * 0.18, y0: 0.2, y1: o.noseTipTop + 0.05, round: 2.6 },
    { z: tipZ, w: o.floorHalf * 0.085, y0: 0.24, y1: o.noseTipTop, round: 2.4 },
  ]);
  root.add(mesh(mono, body));

  // Engine cover and airbox.
  const engine = loftGeometry([
    { z: -0.58, w: o.floorHalf * 0.5, y0: 0.2, y1: cyl - 0.06, round: 3.0 },
    { z: -0.95, w: o.floorHalf * 0.4, y0: 0.22, y1: o.engineTop, round: 2.6 },
    { z: -o.length * 0.33, w: o.floorHalf * 0.27, y0: 0.24, y1: o.engineTop * 0.8, round: 2.4 },
    { z: -half + 0.22, w: o.floorHalf * 0.14, y0: 0.28, y1: o.tailTop, round: 2.3 },
  ]);
  root.add(mesh(engine, body));
  const airLen = 0.62;
  const airH = Math.max(0.16, o.airboxTop - cyl + 0.06);
  const airW = o.floorHalf * 0.48;
  root.add(rbox(airW, airH, airLen, 0.08, secondary, 0, cyl - 0.06 + airH / 2, o.airboxZ));
  if (kw.has('airbox')) {
    root.add(rbox(airW * 0.6, airH * 0.45, 0.035, 0.015, dark, 0, cyl - 0.06 + airH * 0.62, o.airboxZ + airLen / 2 + 0.004));
  }
  if (kw.has('roll-hoop-intakes')) {
    for (const side of [-1, 1]) {
      root.add(rbox(airW * 0.36, airH * 0.4, 0.34, 0.03, secondary, side * airW * 0.55, cyl + 0.05, o.airboxZ - 0.16));
      root.add(rbox(airW * 0.22, airH * 0.26, 0.03, 0.01, dark, side * airW * 0.55, cyl + 0.06, o.airboxZ + 0.014));
    }
    root.add(box(airW * 0.5, 0.02, 0.3, accent, 0, cyl + 0.04, o.airboxZ - 0.08));
  }

  // Cockpit opening, headrests, driver and optional halo.
  root.add(rbox(o.floorHalf * 0.74, 0.025, 0.6, 0.012, dark, 0, cyl + 0.008, 0.26));
  for (const side of [-1, 1]) {
    root.add(rbox(0.1, 0.09, 0.42, 0.035, accent, side * o.floorHalf * 0.56, cyl + 0.025, 0.1));
  }
  ctx.addHelmet(0, o.helmetY, o.helmetZ);
  const hw = o.floorHalf / 0.78;
  if (kw.has('halo')) {
    const yTop = o.helmetY + 0.11;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.46 * hw, o.helmetY - 0.02, 0.68 * hw),
      new THREE.Vector3(-0.47 * hw, yTop - 0.02, 0.31 * hw),
      new THREE.Vector3(-0.3 * hw, yTop, 0.02),
      new THREE.Vector3(0, yTop - 0.01, -0.09),
      new THREE.Vector3(0.3 * hw, yTop, 0.02),
      new THREE.Vector3(0.47 * hw, yTop - 0.02, 0.31 * hw),
      new THREE.Vector3(0.46 * hw, o.helmetY - 0.02, 0.68 * hw),
    ]);
    root.add(mesh(new THREE.TubeGeometry(curve, 44, 0.034, 9, false), titanium));
    root.add(box(0.06, 0.26, 0.08, titanium, 0, yTop - 0.16, 0.63 * hw, 0.55));
    for (const side of [-1, 1]) root.add(box(0.055, 0.07, 0.1, titanium, side * 0.43 * hw, o.helmetY - 0.05, 0.62 * hw));
  }
  // Mirrors on stalks.
  for (const side of [-1, 1]) {
    root.add(rbox(0.16 * hw, 0.075, 0.05, 0.018, accent, side * 0.52 * hw, cyl + 0.055, 0.46));
    root.add(tube([side * 0.37 * hw, cyl - 0.035, 0.44], [side * 0.49 * hw, cyl + 0.03, 0.45], 0.012, carbon));
  }

  // Sidepods with inlets, undercut, louvres and stripes.
  const sp = o.sidepod;
  const spLen = sp.frontZ - sp.rearZ;
  for (const side of [-1, 1]) {
    const pod = loftGeometry([
      { z: sp.rearZ, w: sp.halfWidth * 0.34, y0: sp.bottom + 0.04, y1: sp.top * 0.62, round: 2.6 },
      { z: sp.rearZ + spLen * 0.35, w: sp.halfWidth * 0.72, y0: sp.bottom + 0.02, y1: sp.top * 0.8, round: 3.0 },
      { z: sp.rearZ + spLen * 0.62, w: sp.halfWidth, y0: sp.bottom, y1: sp.top, round: 3.2 },
      { z: sp.frontZ - 0.14, w: sp.halfWidth * 0.95, y0: sp.bottom, y1: sp.top * 0.93, round: 3.2 },
      { z: sp.frontZ, w: sp.halfWidth * 0.8, y0: sp.bottom + 0.02, y1: sp.top * 0.74, round: 3.0 },
    ]);
    pod.translate(side * sp.x, 0, 0);
    root.add(mesh(pod, body));
    const inletY = sp.bottom + (sp.top - sp.bottom) * 0.56;
    root.add(rbox(sp.halfWidth * 1.25, (sp.top - sp.bottom) * 0.34, 0.05, 0.018, dark, side * sp.x, inletY, sp.frontZ + 0.012));
    root.add(box(sp.halfWidth * 1.4, 0.022, 0.06, accent, side * sp.x, sp.top * 0.82, sp.frontZ + 0.012));
    if (kw.has('sidepod-undercut')) {
      root.add(rbox(sp.halfWidth * 0.8, 0.2, 1.0, 0.04, carbon, side * (sp.x - 0.12), sp.bottom + 0.09, sp.rearZ + spLen * 0.55));
    }
    if (kw.has('cooling-louvres')) {
      for (let k = 0; k < 5; k++) {
        root.add(box(sp.halfWidth * 0.9, 0.018, 0.07, dark, side * sp.x, sp.top - 0.035 - k * 0.008, sp.rearZ + 0.36 + k * 0.12, -0.2));
      }
    }
    root.add(box(0.02, 0.055, spLen * 0.56, secondary, side * (sp.x + sp.halfWidth * 0.97), (sp.bottom + sp.top) / 2 - 0.02, sp.rearZ + spLen * 0.45));
    if (kw.has('floor-fences')) {
      for (let k = 0; k < 3; k++) {
        root.add(box(0.025, 0.09, 0.36, carbon, side * (o.floorHalf - 0.03), 0.19, 0.25 - k * 0.46));
      }
    }
  }

  // Shark fin.
  if (kw.has('shark-fin')) {
    addFin(root, body, -0.82, -half + 0.42, o.engineTop - 0.04, 0.22, 0.022);
  }

  // Front wing: a main plane with keyword-counted stacked flaps.
  const fw = o.frontWing;
  const wing = new THREE.Group();
  wing.position.set(0, fw.y, fw.z);
  root.add(wing);
  out.frontWing = wing;
  wing.add(rbox(fw.span, 0.032, fw.chord, 0.014, secondary, 0, 0, 0));
  for (let i = 0; i < fw.elements; i++) {
    const span = fw.span * (0.97 - i * 0.035);
    const chord = Math.max(0.1, fw.chord * (0.42 - i * 0.06));
    const flap = rbox(span, 0.022, chord, 0.01, i % 2 === 0 ? accent : carbon, 0, 0.034 + i * 0.032, -fw.chord * 0.22 - i * 0.065 - chord * 0.35);
    flap.rotation.x = -(0.12 + i * 0.1);
    wing.add(flap);
  }
  for (const side of [-1, 1]) {
    const endplate = box(0.025, 0.3, fw.chord * 1.2, secondary, side * fw.span * 0.5, 0.09, -fw.chord * 0.15);
    wing.add(endplate);
    out.endplates.push(endplate);
    if (kw.has('floor-fences')) {
      for (let i = 0; i < 2; i++) {
        wing.add(box(0.16, 0.018, 0.12, carbon, side * (fw.span * 0.5 + 0.05), 0.2 + i * 0.06, -fw.chord * 0.1 + i * 0.17, 0, 0, side * (0.32 + i * 0.16)));
      }
    }
  }
  for (const side of [-1, 1]) root.add(box(0.045, 0.26, 0.3, carbon, side * 0.09, fw.y + 0.14, fw.z - 0.24));

  // Wheels and suspension.
  for (const front of [true, false]) {
    const wz = front ? spec.wheel.frontZ : spec.wheel.rearZ;
    const radius = front ? spec.wheel.frontRadius : spec.wheel.rearRadius;
    const width = front ? spec.wheel.frontWidth : spec.wheel.rearWidth;
    for (const side of [-1, 1]) {
      const wx = side * spec.wheel.x;
      const hubX = side * (spec.wheel.x - width * 0.42);
      const innerX = side * o.floorHalf * 0.42;
      for (const dz of front ? [0.34, -0.32] : [0.3, -0.3]) {
        root.add(tube([innerX, 0.27, wz + dz], [hubX, radius * 0.95, wz + dz * 0.45], 0.015, carbon));
      }
      root.add(tube([side * o.floorHalf * 0.38, 0.55, wz], [hubX, radius + 0.08, wz], 0.013, carbon));
      ctx.addWheel(root, front, wx, wz, width, radius, 'open');
    }
  }

  // Rear wing, beam wing, flap and supports.
  const rw = o.rearWing;
  const rearWing = new THREE.Group();
  rearWing.position.set(0, rw.y, rw.z);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(rw.span, 0.032, rw.chord, 0.014, accent, 0, 0, 0));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.028, rw.endplateH, rw.endplateD, secondary, side * rw.span * 0.5, -0.06, -0.02));
    rearWing.add(box(0.006, 0.3, 0.32, accent, side * (rw.span * 0.5 + 0.017), -0.04, 0));
  }
  if (!kw.has('single-plane-rear-wing')) {
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.055, rw.chord * 0.22);
    rearWing.add(pivot);
    pivot.add(rbox(rw.span * 0.95, 0.022, rw.chord * 0.62, 0.01, accent, 0, 0, -rw.chord * 0.25));
    out.drsFlap = pivot;
  }
  rearWing.add(rbox(rw.span * 0.8, 0.025, 0.2, 0.01, carbon, 0, -0.38, 0.04));
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.3, rw.y - 0.48, rw.z + 0.14], [side * 0.3, rw.y - 0.01, rw.z + 0.02], 0.03, carbon));
  }
  if (kw.has('swan-neck-rear-wing')) {
    root.add(box(0.05, 0.48, 0.14, carbon, 0, rw.y - 0.24, rw.z + 0.08, -0.22));
  }

  // Tail lights and exhausts.
  const tailZ = -half + 0.2;
  root.add(box(0.09, 0.07, 0.03, redRainLight(), 0, Math.max(0.36, o.tailTop * 0.9), -half + 0.09));
  const exhaustY = Math.max(0.36, o.tailTop + 0.02);
  for (const side of kw.has('twin-exhaust') ? [-1, 1] : [0]) {
    const pipe = mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.26, 12, 1, true), ctx.metal);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(side * 0.09, exhaustY, tailZ);
    root.add(pipe);
    const bore = mesh(new THREE.CircleGeometry(0.038, 12), dark);
    bore.position.set(side * 0.09, exhaustY, tailZ - 0.132);
    bore.rotation.y = Math.PI;
    root.add(bore);
    out.exhausts.push({ x: side * 0.09, y: exhaustY, z: tailZ - 0.142, dx: 0, dy: 0, dz: -1, radius: 0.048 });
  }
  if (kw.has('camera-pods')) {
    for (const side of [-1, 1]) root.add(box(0.09, 0.05, 0.12, secondary, side * 0.2, o.airboxTop + 0.035, o.airboxZ - 0.1));
  }
  return out;
}

function buildCoupe(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-gt', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Long-hood body shell.
  root.add(rbox(1.88, 0.12, 4.5, 0.05, carbon, 0, 0.2, -0.03));
  root.add(mesh(loftGeometry([
    { z: -2.32, w: 0.56, y0: 0.34, y1: 0.64, round: 3.2 },
    { z: -2.12, w: 0.84, y0: 0.28, y1: 0.82, round: 3.2 },
    { z: -1.45, w: 0.94, y0: 0.22, y1: 0.94, round: 3.4 },
    { z: -0.5, w: 0.89, y0: 0.22, y1: 0.86, round: 3.4 },
    { z: 0.35, w: 0.88, y0: 0.22, y1: 0.86, round: 3.4 },
    { z: 1.0, w: 0.92, y0: 0.22, y1: 0.8, round: 3.4 },
    { z: 1.55, w: 0.93, y0: 0.22, y1: 0.74, round: 3.4 },
    { z: 2.08, w: 0.82, y0: 0.24, y1: 0.62, round: 3.2 },
    { z: 2.3, w: 0.56, y0: 0.3, y1: 0.5, round: 3.0 },
  ]), body));

  // Glasshouse, painted roof and pillars.
  root.add(mesh(loftGeometry([
    { z: 0.72, w: 0.6, y0: 0.8, y1: 0.86, round: 3.2 },
    { z: 0.35, w: 0.68, y0: 0.8, y1: 1.12, round: 3.2 },
    { z: -0.15, w: 0.72, y0: 0.8, y1: 1.32, round: 3.2 },
    { z: -0.65, w: 0.72, y0: 0.8, y1: 1.36, round: 3.2 },
    { z: -1.15, w: 0.66, y0: 0.82, y1: 1.24, round: 3.2 },
    { z: -1.6, w: 0.54, y0: 0.82, y1: 0.94, round: 3.0 },
  ], 18), glassMat));
  root.add(rbox(1.1, 0.055, 0.72, 0.025, body, 0, 1.345, -0.42));
  root.add(box(0.03, 0.44, 0.06, carbon, 0.724, 1.06, -0.52));
  root.add(box(0.03, 0.44, 0.06, carbon, -0.724, 1.06, -0.52));
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.66, 0.85, 0.64], [side * 0.58, 1.33, -0.14], 0.024, body));
    root.add(tube([side * 0.67, 0.85, -1.52], [side * 0.6, 1.33, -0.74], 0.026, body));
    root.add(tube([side * 0.72, 0.87, -0.3], [side * 0.64, 1.35, -0.3], 0.018, body));
  }

  // Wheel-arch lips and flank vents.
  for (const side of [-1, 1]) {
    addArch(root, body, side, 0.935, 1.42, 0.34, 0.04);
    addArch(root, body, side, 0.945, -1.4, 0.35, 0.04);
    for (let i = 0; i < 3; i++) {
      root.add(box(0.025, 0.04, 0.3, carbon, side * 0.915, 0.52 + i * 0.07, 0.8));
    }
  }

  // Aero, lights and bumpers.
  root.add(rbox(1.98, 0.05, 0.56, 0.025, carbon, 0, 0.2, 2.28));
  root.add(box(0.09, 0.06, 1.85, carbon, 0.92, 0.21, -0.02));
  root.add(box(0.09, 0.06, 1.85, carbon, -0.92, 0.21, -0.02));
  root.add(rbox(1.02, 0.2, 0.07, 0.03, dark, 0, 0.46, 2.33));
  root.add(rbox(1.3, 0.12, 0.06, 0.02, dark, 0, 0.3, 2.34));
  if (kw.has('canards')) {
    for (const side of [-1, 1]) {
      root.add(rbox(0.22, 0.018, 0.3, 0.008, carbon, side * 0.92, 0.37, 2.08, 0, side * -0.25, side * 0.1));
    }
  }
  for (const side of [-1, 1]) {
    root.add(rbox(0.28, 0.085, 0.055, 0.03, ctx.light('head'), side * 0.65, 0.64, 2.31, 0, side * 0.12, side * 0.05));
    root.add(box(0.24, 0.02, 0.03, ctx.light('drl'), side * 0.65, 0.585, 2.335));
    if (kw.has('quad-headlights')) {
      root.add(rbox(0.14, 0.075, 0.05, 0.025, ctx.light('head'), side * 0.43, 0.64, 2.337));
    }
    root.add(rbox(0.18, 0.08, 0.08, 0.03, accent, side * 0.86, 0.96, 0.48));
    root.add(tube([side * 0.72, 0.88, 0.46], [side * 0.84, 0.94, 0.48], 0.014, carbon));
  }
  if (kw.has('hood-vents')) {
    for (const side of [-1, 1]) root.add(box(0.24, 0.02, 0.34, carbon, side * 0.32, 0.795, 1.35, -0.08));
  }
  root.add(box(1.48, 0.075, 0.05, ctx.light('tail'), 0, 0.72, -2.34));
  root.add(rbox(1.5, 0.24, 0.5, 0.04, carbon, 0, 0.25, -2.2));
  for (let i = -1; i <= 1; i++) root.add(box(0.03, 0.18, 0.42, carbon, i * 0.36, 0.22, -2.28));
  if (kw.has('side-exit-exhaust')) {
    for (const side of [-1, 1]) {
      const pipe = mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.2, 12), metal);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(side * 0.96, 0.33, -0.94);
      root.add(pipe);
      out.exhausts.push({ x: side * 1.07, y: 0.33, z: -0.94, dx: side, dy: 0, dz: 0, radius: 0.054 });
    }
  }

  // Swan-neck rear wing.
  const rearWing = new THREE.Group();
  rearWing.position.set(0, 1.17, -2.16);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(1.84, 0.045, 0.42, 0.02, accent, 0, 0, 0));
  rearWing.add(box(1.78, 0.035, 0.025, accent, 0, 0.07, -0.21));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.035, 0.34, 0.44, carbon, side * 0.92, 0.0, 0));
    rearWing.add(box(0.04, 0.03, 0.46, accent, side * 0.92, 0.17, 0));
    root.add(tube([side * 0.38, 0.86, -1.98], [side * 0.38, 1.16, -2.12], 0.03, carbon));
  }

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildHypercar(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-hypercar', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Cab-forward wedge body.
  root.add(rbox(2.0, 0.11, 4.55, 0.05, carbon, 0, 0.19, -0.03));
  root.add(mesh(loftGeometry([
    { z: -2.3, w: 0.62, y0: 0.34, y1: 0.66, round: 3.2 },
    { z: -2.08, w: 0.9, y0: 0.26, y1: 0.86, round: 3.4 },
    { z: -1.5, w: 0.98, y0: 0.22, y1: 1.0, round: 3.5 },
    { z: -0.55, w: 0.92, y0: 0.2, y1: 0.82, round: 3.4 },
    { z: 0.35, w: 0.9, y0: 0.2, y1: 0.78, round: 3.4 },
    { z: 1.0, w: 0.94, y0: 0.2, y1: 0.7, round: 3.4 },
    { z: 1.55, w: 0.95, y0: 0.2, y1: 0.62, round: 3.4 },
    { z: 2.1, w: 0.82, y0: 0.22, y1: 0.52, round: 3.2 },
    { z: 2.4, w: 0.54, y0: 0.26, y1: 0.4, round: 3.0 },
  ]), body));

  // Teardrop canopy, painted roof, roof scoop and pillars.
  root.add(mesh(loftGeometry([
    { z: 1.05, w: 0.5, y0: 0.64, y1: 0.72, round: 3.2 },
    { z: 0.7, w: 0.64, y0: 0.66, y1: 1.02, round: 3.2 },
    { z: 0.2, w: 0.72, y0: 0.7, y1: 1.3, round: 3.2 },
    { z: -0.4, w: 0.7, y0: 0.72, y1: 1.36, round: 3.2 },
    { z: -0.95, w: 0.58, y0: 0.74, y1: 1.2, round: 3.2 },
    { z: -1.35, w: 0.42, y0: 0.78, y1: 0.92, round: 3.0 },
  ], 18), glassMat));
  root.add(rbox(0.98, 0.05, 0.68, 0.022, body, 0, 1.34, -0.2));
  if (kw.has('roof-scoop')) {
    root.add(rbox(0.34, 0.12, 0.52, 0.04, carbon, 0, 1.4, -0.3));
    root.add(rbox(0.26, 0.07, 0.035, 0.012, dark, 0, 1.4, 0.005));
  }
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.55, 0.7, 1.0], [side * 0.47, 1.31, 0.14], 0.022, body));
    root.add(tube([side * 0.64, 0.78, -1.25], [side * 0.47, 1.33, -0.56], 0.026, body));
    root.add(tube([side * 0.71, 0.74, -0.25], [side * 0.64, 1.34, -0.2], 0.016, body));
  }

  // Wheel-arch lips, side intakes and vents.
  for (const side of [-1, 1]) {
    addArch(root, body, side, 0.96, 1.48, 0.35, 0.042);
    addArch(root, body, side, 0.985, -1.46, 0.36, 0.044);
    if (kw.has('deep-side-intakes')) {
      root.add(rbox(0.1, 0.26, 0.66, 0.04, carbon, side * 0.9, 0.6, -0.32));
      root.add(rbox(0.03, 0.2, 0.5, 0.012, dark, side * 0.955, 0.6, -0.3));
      root.add(box(0.02, 0.055, 0.62, accent, side * 0.956, 0.46, -0.32));
    }
    if (kw.has('hood-vents')) {
      root.add(box(0.22, 0.02, 0.38, carbon, side * 0.38, 0.66, 1.52, -0.06));
    }
  }

  // Splitter, front fascia and Y-shaped lights.
  root.add(rbox(2.08, 0.05, 0.5, 0.025, carbon, 0, 0.19, 2.24));
  root.add(box(0.08, 0.06, 1.85, carbon, 0.94, 0.21, -0.02));
  root.add(box(0.08, 0.06, 1.85, carbon, -0.94, 0.21, -0.02));
  root.add(rbox(0.95, 0.11, 0.05, 0.02, dark, 0, 0.32, 2.39));
  root.add(box(1.15, 0.025, 0.05, accent, 0, 0.27, 2.42));
  for (const side of [-1, 1]) {
    root.add(rbox(0.26, 0.065, 0.05, 0.022, ctx.light('head'), side * 0.48, 0.47, 2.29, 0, side * 0.16, 0));
    if (kw.has('y-shaped-drl')) {
      root.add(box(0.22, 0.02, 0.03, ctx.light('drl'), side * 0.58, 0.545, 2.22, 0, 0, side * -0.3));
      root.add(box(0.16, 0.02, 0.03, ctx.light('drl'), side * 0.52, 0.5, 2.25, 0, 0, side * 0.42));
    }
    root.add(rbox(0.18, 0.08, 0.08, 0.03, accent, side * 0.78, 1.0, 0.55));
    root.add(tube([side * 0.68, 0.88, 0.6], [side * 0.77, 0.98, 0.55], 0.014, carbon));
  }
  if (kw.has('louvred-deck')) {
    for (let i = 0; i < 5; i++) {
      root.add(box(0.84, 0.022, 0.1, carbon, 0, 1.0 - i * 0.04, -1.3 - i * 0.17, 0.42));
    }
  }

  // Active narrow wing and centre pylon.
  const rearWing = new THREE.Group();
  rearWing.position.set(0, 1.23, -2.08);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(1.5, 0.045, 0.44, 0.02, accent, 0, 0, 0));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.03, 0.3, 0.44, carbon, side * 0.76, -0.01, 0));
    rearWing.add(box(0.035, 0.025, 0.46, accent, side * 0.76, 0.15, 0));
    root.add(tube([side * 0.32, 0.94, -1.98], [side * 0.32, 1.2, -2.06], 0.024, carbon));
  }
  root.add(box(0.06, 0.28, 0.12, carbon, 0, 1.08, -2.04));

  // Tail, diffuser and centre exhaust.
  root.add(box(1.5, 0.065, 0.04, ctx.light('tail'), 0, 0.78, -2.33));
  root.add(rbox(1.58, 0.22, 0.5, 0.04, carbon, 0, 0.23, -2.18));
  if (kw.has('diffuser-fins')) {
    for (const x of [-0.46, -0.15, 0.15, 0.46]) root.add(box(0.03, 0.18, 0.42, carbon, x, 0.22, -2.28));
  }
  if (kw.has('centre-exhaust')) {
    const pipe = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.2, 12, 1, true), metal);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(0, 0.5, -2.35);
    root.add(pipe);
    const bore = mesh(new THREE.CircleGeometry(0.045, 12), dark);
    bore.position.set(0, 0.5, -2.452);
    bore.rotation.y = Math.PI;
    root.add(bore);
    out.exhausts.push({ x: 0, y: 0.5, z: -2.462, dx: 0, dy: 0, dz: -1, radius: 0.06 });
  }

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildPrototype(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-prototype', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Low endurance body.
  root.add(rbox(1.96, 0.12, 4.6, 0.05, carbon, 0, 0.2, -0.02));
  root.add(mesh(loftGeometry([
    { z: -2.4, w: 0.56, y0: 0.34, y1: 0.58, round: 3.2 },
    { z: -2.15, w: 0.88, y0: 0.26, y1: 0.74, round: 3.3 },
    { z: -1.55, w: 0.93, y0: 0.22, y1: 0.78, round: 3.4 },
    { z: -0.6, w: 0.84, y0: 0.2, y1: 0.72, round: 3.4 },
    { z: 0.3, w: 0.82, y0: 0.2, y1: 0.7, round: 3.4 },
    { z: 0.95, w: 0.86, y0: 0.2, y1: 0.64, round: 3.4 },
    { z: 1.55, w: 0.9, y0: 0.2, y1: 0.6, round: 3.4 },
    { z: 2.1, w: 0.78, y0: 0.22, y1: 0.5, round: 3.2 },
    { z: 2.48, w: 0.48, y0: 0.26, y1: 0.38, round: 3.0 },
  ]), body));

  // Closed canopy, painted roof, scoop and pillars.
  root.add(mesh(loftGeometry([
    { z: 0.95, w: 0.48, y0: 0.6, y1: 0.66, round: 3.2 },
    { z: 0.6, w: 0.58, y0: 0.62, y1: 0.94, round: 3.2 },
    { z: 0.05, w: 0.62, y0: 0.64, y1: 1.16, round: 3.2 },
    { z: -0.55, w: 0.6, y0: 0.66, y1: 1.22, round: 3.2 },
    { z: -1.05, w: 0.48, y0: 0.68, y1: 1.12, round: 3.2 },
    { z: -1.35, w: 0.34, y0: 0.7, y1: 0.84, round: 3.0 },
  ], 18), glassMat));
  root.add(rbox(0.94, 0.05, 0.66, 0.022, body, 0, 1.2, -0.27));
  if (kw.has('roof-scoop')) {
    root.add(rbox(0.36, 0.16, 0.42, 0.05, carbon, 0, 1.26, -0.3));
    root.add(rbox(0.28, 0.08, 0.03, 0.012, dark, 0, 1.27, -0.086));
  }
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.55, 0.64, 0.9], [side * 0.46, 1.16, 0.08], 0.022, body));
    root.add(tube([side * 0.48, 0.7, -1.15], [side * 0.4, 1.16, -0.62], 0.024, body));
    root.add(box(0.025, 0.36, 0.06, carbon, side * 0.615, 0.94, -0.4));
  }

  // Fender pods, louvres, sidepods and dive planes.
  for (const side of [-1, 1]) {
    const frontPod = loftGeometry([
      { z: 2.24, w: 0.12, y0: 0.5, y1: 0.6, round: 2.8 },
      { z: 1.92, w: 0.19, y0: 0.45, y1: 0.68, round: 3.2 },
      { z: 1.52, w: 0.23, y0: 0.42, y1: 0.72, round: 3.4 },
      { z: 1.1, w: 0.18, y0: 0.42, y1: 0.64, round: 3.2 },
      { z: 0.78, w: 0.09, y0: 0.45, y1: 0.54, round: 3.0 },
    ]);
    frontPod.translate(side * 0.91, 0, 0);
    root.add(mesh(frontPod, body));
    const rearPod = loftGeometry([
      { z: -2.04, w: 0.11, y0: 0.46, y1: 0.56, round: 2.8 },
      { z: -1.8, w: 0.18, y0: 0.43, y1: 0.66, round: 3.2 },
      { z: -1.5, w: 0.24, y0: 0.4, y1: 0.74, round: 3.4 },
      { z: -1.12, w: 0.2, y0: 0.42, y1: 0.68, round: 3.2 },
      { z: -0.82, w: 0.1, y0: 0.45, y1: 0.53, round: 3.0 },
    ]);
    rearPod.translate(side * 0.93, 0, 0);
    root.add(mesh(rearPod, body));
    if (kw.has('louvred-fenders')) {
      for (let i = 0; i < 4; i++) {
        root.add(box(0.22, 0.02, 0.07, dark, side * 0.91, 0.732, 1.28 + i * 0.13, -0.1));
      }
      for (let i = 0; i < 3; i++) {
        root.add(box(0.23, 0.02, 0.07, dark, side * 0.93, 0.744, -1.38 - i * 0.12, 0.1));
      }
    }
    root.add(rbox(0.18, 0.2, 1.45, 0.05, secondary, side * 0.84, 0.4, -0.25));
    root.add(rbox(0.16, 0.16, 0.05, 0.02, dark, side * 0.84, 0.44, 0.485));
    root.add(box(0.03, 0.07, 1.1, accent, side * 0.935, 0.36, -0.3));
    if (kw.has('dive-planes')) {
      root.add(rbox(0.22, 0.025, 0.38, 0.01, carbon, side * 0.86, 0.27, 2.26, 0, side * 0.12, 0));
    }
    if (kw.has('endurance-light-strips')) {
      root.add(box(0.05, 0.18, 0.035, ctx.light('drl'), side * 0.83, 0.63, 2.185));
      root.add(box(0.045, 0.12, 0.03, ctx.light('drl'), side * 0.92, 0.57, 2.1));
    }
    root.add(rbox(0.14, 0.06, 0.07, 0.02, accent, side * 0.88, 0.82, 0.55));
    root.add(tube([side * 0.74, 0.74, 0.58], [side * 0.87, 0.8, 0.55], 0.012, carbon));
  }

  // Shark fin.
  if (kw.has('shark-fin')) {
    addFin(root, body, -0.9, -2.15, 0.76, 0.37, 0.024);
  }

  // Splitter, front fascia and lamps.
  root.add(rbox(2.02, 0.05, 0.55, 0.025, carbon, 0, 0.19, 2.32));
  root.add(box(0.075, 0.06, 1.85, carbon, 0.93, 0.21, -0.02));
  root.add(box(0.075, 0.06, 1.85, carbon, -0.93, 0.21, -0.02));
  root.add(rbox(0.75, 0.08, 0.05, 0.02, dark, 0, 0.31, 2.455));
  for (const side of [-1, 1]) {
    root.add(rbox(0.28, 0.085, 0.05, 0.025, ctx.light('head'), side * 0.46, 0.425, 2.38, 0, side * 0.16, 0));
  }

  // Twin-element high wing.
  const rearWing = new THREE.Group();
  rearWing.position.set(0, 1.48, -2.12);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(1.96, 0.045, 0.42, 0.02, accent, 0, 0, 0));
  rearWing.add(rbox(1.82, 0.035, 0.2, 0.012, carbon, 0, -0.12, 0.08, 0.28));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.035, 0.4, 0.5, carbon, side * 0.98, -0.02, 0));
    rearWing.add(box(0.04, 0.025, 0.52, accent, side * 0.98, 0.19, 0));
    root.add(tube([side * 0.38, 0.78, -1.98], [side * 0.38, 1.45, -2.1], 0.032, carbon));
  }

  // Tail, diffuser and centre exhaust.
  root.add(box(1.48, 0.075, 0.04, ctx.light('tail'), 0, 0.7, -2.42));
  root.add(rbox(1.52, 0.24, 0.54, 0.04, carbon, 0, 0.25, -2.2));
  for (const x of [-0.4, 0, 0.4]) root.add(box(0.03, 0.18, 0.45, carbon, x, 0.22, -2.32));
  const pipe = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.2, 12, 1, true), metal);
  pipe.rotation.x = Math.PI / 2;
  pipe.position.set(0, 0.48, -2.42);
  root.add(pipe);
  const bore = mesh(new THREE.CircleGeometry(0.045, 12), dark);
  bore.position.set(0, 0.48, -2.522);
  bore.rotation.y = Math.PI;
  root.add(bore);
  out.exhausts.push({ x: 0, y: 0.48, z: -2.532, dx: 0, dy: 0, dz: -1, radius: 0.06 });

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildSedan(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-stock', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Long-hood, short-deck sedan shell.
  root.add(rbox(1.9, 0.14, 4.6, 0.05, carbon, 0, 0.23, -0.02));
  root.add(mesh(loftGeometry([
    { z: -2.35, w: 0.62, y0: 0.32, y1: 0.8, round: 3.3 },
    { z: -2.2, w: 0.86, y0: 0.26, y1: 0.92, round: 3.5 },
    { z: -1.5, w: 0.92, y0: 0.24, y1: 0.98, round: 3.6 },
    { z: -0.6, w: 0.91, y0: 0.23, y1: 0.98, round: 3.6 },
    { z: 0.5, w: 0.9, y0: 0.23, y1: 0.94, round: 3.6 },
    { z: 1.1, w: 0.93, y0: 0.23, y1: 0.9, round: 3.6 },
    { z: 1.52, w: 0.94, y0: 0.23, y1: 0.86, round: 3.6 },
    { z: 2.15, w: 0.86, y0: 0.26, y1: 0.78, round: 3.4 },
    { z: 2.35, w: 0.6, y0: 0.32, y1: 0.7, round: 3.2 },
  ]), body));

  // Upright cabin, painted roof and pillars.
  root.add(mesh(loftGeometry([
    { z: 0.58, w: 0.64, y0: 0.9, y1: 0.96, round: 3.4 },
    { z: 0.36, w: 0.72, y0: 0.9, y1: 1.28, round: 3.4 },
    { z: -0.1, w: 0.76, y0: 0.9, y1: 1.42, round: 3.4 },
    { z: -0.85, w: 0.76, y0: 0.9, y1: 1.42, round: 3.4 },
    { z: -1.3, w: 0.72, y0: 0.9, y1: 1.32, round: 3.4 },
    { z: -1.6, w: 0.62, y0: 0.9, y1: 0.96, round: 3.2 },
  ], 18), glassMat));
  root.add(rbox(1.26, 0.055, 0.94, 0.022, body, 0, 1.405, -0.43));
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.69, 0.93, 0.47], [side * 0.6, 1.38, -0.15], 0.025, body));
    root.add(tube([side * 0.7, 0.92, -1.35], [side * 0.63, 1.38, -0.9], 0.028, body));
    root.add(box(0.02, 0.46, 0.06, carbon, side * 0.768, 1.15, -0.4));
  }

  // Wheel-arch lips, lights, bumpers.
  for (const side of [-1, 1]) {
    addArch(root, body, side, 0.95, 1.52, 0.37, 0.042);
    addArch(root, body, side, 0.94, -1.5, 0.38, 0.044);
    root.add(rbox(0.2, 0.08, 0.08, 0.03, accent, side * 0.85, 1.02, 0.55));
    root.add(tube([side * 0.73, 0.95, 0.53], [side * 0.83, 1.0, 0.55], 0.014, carbon));
    for (const dx of [0.5, 0.72]) {
      root.add(rbox(0.17, 0.13, 0.05, 0.025, ctx.light('head'), side * dx, 0.72, 2.35));
    }
  }
  root.add(rbox(1.96, 0.045, 0.4, 0.02, carbon, 0, 0.2, 2.3));
  root.add(box(1.4, 0.15, 0.05, dark, 0, 0.33, 2.37));
  root.add(rbox(1.14, 0.3, 0.035, 0.02, metal, 0, 0.56, 2.35));
  root.add(rbox(1.04, 0.22, 0.035, 0.02, dark, 0, 0.56, 2.37));
  for (let i = 0; i < 3; i++) root.add(box(1.0, 0.018, 0.02, metal, 0, 0.48 + i * 0.08, 2.392));
  if (kw.has('hood-pins')) {
    for (const side of [-1, 1]) {
      const pin = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 8), metal);
      pin.position.set(side * 0.34, 0.83, 1.9);
      root.add(pin);
    }
  }
  root.add(box(1.5, 0.1, 0.05, ctx.light('tail'), 0, 0.78, -2.37));
  root.add(rbox(1.86, 0.16, 0.12, 0.03, carbon, 0, 0.38, -2.35));
  root.add(rbox(1.5, 0.2, 0.45, 0.035, carbon, 0, 0.24, -2.24));
  for (const x of [-0.4, 0, 0.4]) root.add(box(0.03, 0.16, 0.4, carbon, x, 0.22, -2.34));
  if (kw.has('side-exit-exhaust')) {
    for (const side of [-1, 1]) {
      const pipe = mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.2, 12), metal);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(side * 0.96, 0.33, -1.0);
      root.add(pipe);
      out.exhausts.push({ x: side * 1.07, y: 0.33, z: -1.0, dx: side, dy: 0, dz: 0, radius: 0.054 });
    }
  }

  // Deck spoiler with end fences.
  const rearWing = new THREE.Group();
  rearWing.position.set(0, 1.04, -2.18);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(1.68, 0.24, 0.045, 0.014, secondary, 0, 0, 0, -0.22));
  rearWing.add(rbox(1.5, 0.03, 0.03, 0.01, accent, 0, 0.135, 0.03, -0.22));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.03, 0.2, 0.26, carbon, side * 0.85, -0.01, 0.06, -0.22));
    root.add(box(0.06, 0.2, 0.1, carbon, side * 0.5, 0.9, -2.16));
  }

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildHatch(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-rally', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Compact wedge hatchback shell.
  root.add(rbox(1.72, 0.13, 3.95, 0.05, carbon, 0, 0.23, 0));
  root.add(mesh(loftGeometry([
    { z: -2.1, w: 0.56, y0: 0.34, y1: 0.82, round: 3.3 },
    { z: -1.95, w: 0.84, y0: 0.28, y1: 0.94, round: 3.5 },
    { z: -1.35, w: 0.87, y0: 0.24, y1: 1.0, round: 3.6 },
    { z: -0.5, w: 0.86, y0: 0.23, y1: 0.98, round: 3.6 },
    { z: 0.45, w: 0.86, y0: 0.23, y1: 0.96, round: 3.6 },
    { z: 1.05, w: 0.87, y0: 0.23, y1: 0.92, round: 3.6 },
    { z: 1.35, w: 0.87, y0: 0.23, y1: 0.86, round: 3.6 },
    { z: 1.85, w: 0.83, y0: 0.25, y1: 0.76, round: 3.4 },
    { z: 2.12, w: 0.56, y0: 0.3, y1: 0.64, round: 3.2 },
  ]), body));

  // Hatchback glasshouse, roof, scoop and pillars.
  root.add(mesh(loftGeometry([
    { z: 0.72, w: 0.64, y0: 0.9, y1: 0.98, round: 3.4 },
    { z: 0.46, w: 0.7, y0: 0.9, y1: 1.28, round: 3.4 },
    { z: 0.02, w: 0.74, y0: 0.9, y1: 1.46, round: 3.4 },
    { z: -0.6, w: 0.75, y0: 0.9, y1: 1.48, round: 3.4 },
    { z: -1.15, w: 0.72, y0: 0.9, y1: 1.44, round: 3.4 },
    { z: -1.62, w: 0.66, y0: 0.9, y1: 1.14, round: 3.4 },
    { z: -1.9, w: 0.56, y0: 0.9, y1: 0.96, round: 3.2 },
  ], 18), glassMat));
  root.add(rbox(1.22, 0.055, 0.72, 0.024, body, 0, 1.45, -0.3));
  if (kw.has('roof-scoop')) {
    root.add(rbox(0.36, 0.11, 0.46, 0.035, carbon, 0, 1.5, -0.3));
    root.add(rbox(0.28, 0.07, 0.03, 0.012, dark, 0, 1.49, -0.065));
  }
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.66, 0.94, 0.59], [side * 0.58, 1.44, 0.02], 0.025, body));
    root.add(tube([side * 0.66, 0.94, -1.62], [side * 0.56, 1.44, -0.66], 0.027, body));
    root.add(box(0.025, 0.48, 0.07, carbon, side * 0.76, 1.15, -0.45));
  }

  // Widebody arches, mudflaps and skirts.
  for (const side of [-1, 1]) {
    addArch(root, body, side, 0.895, 1.32, 0.34, 0.045);
    addArch(root, body, side, 0.895, -1.32, 0.34, 0.045);
    root.add(box(0.08, 0.07, 1.8, carbon, side * 0.87, 0.22, 0));
    if (kw.has('mudflaps')) {
      for (const z of [0.95, -1.68]) {
        root.add(box(0.26, 0.3, 0.035, dark, side * 0.82, 0.3, z));
        root.add(box(0.24, 0.035, 0.045, accent, side * 0.82, 0.17, z));
      }
    }
    root.add(rbox(0.18, 0.08, 0.08, 0.03, accent, side * 0.85, 1.02, 0.68));
    root.add(tube([side * 0.73, 0.95, 0.64], [side * 0.83, 1.0, 0.67], 0.014, carbon));
    if (kw.has('hood-vents')) root.add(rbox(0.24, 0.02, 0.36, 0.01, carbon, side * 0.28, 0.87, 1.32, -0.1));
    if (kw.has('side-exit-exhaust')) {
      const pipe = mesh(new THREE.CylinderGeometry(0.045, 0.048, 0.18, 12), metal);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(side * 0.93, 0.32, 0.76);
      root.add(pipe);
      out.exhausts.push({ x: side * 1.03, y: 0.32, z: 0.76, dx: side, dy: 0, dz: 0, radius: 0.05 });
    }
  }

  // Front bumper, splitter, headlights and rally lamp pod.
  root.add(rbox(1.86, 0.045, 0.34, 0.02, carbon, 0, 0.22, 2.18));
  root.add(rbox(1.72, 0.34, 0.18, 0.07, body, 0, 0.48, 2.1));
  root.add(rbox(1.0, 0.16, 0.04, 0.02, dark, 0, 0.38, 2.198));
  root.add(rbox(0.62, 0.11, 0.04, 0.02, dark, 0, 0.63, 2.14));
  for (const side of [-1, 1]) {
    root.add(rbox(0.3, 0.11, 0.05, 0.025, ctx.light('head'), side * 0.56, 0.68, 2.11, 0, side * 0.2, 0));
    root.add(box(0.22, 0.02, 0.03, ctx.light('drl'), side * 0.56, 0.61, 2.145));
    if (kw.has('rally-light-pod')) {
      for (const dx of [0.2, 0.44]) projector(side * dx, 0.56, 2.19, 0.068, ctx, root);
    }
    root.add(rbox(0.14, 0.28, 0.05, 0.025, ctx.light('tail'), side * 0.72, 0.8, -2.05));
  }

  // Rear bumper, diffuser and tail lamps.
  root.add(rbox(1.78, 0.2, 0.16, 0.045, carbon, 0, 0.36, -2.06));
  root.add(rbox(1.3, 0.16, 0.35, 0.03, carbon, 0, 0.25, -2.1));
  for (const x of [-0.34, 0.34]) root.add(box(0.03, 0.13, 0.3, carbon, x, 0.24, -2.16));

  // Big hatch wing.
  const rearWing = new THREE.Group();
  rearWing.position.set(0, 1.58, -1.86);
  root.add(rearWing);
  out.rearWing = rearWing;
  rearWing.add(rbox(1.52, 0.045, 0.32, 0.02, accent, 0, 0, 0));
  rearWing.add(rbox(1.46, 0.03, 0.16, 0.012, accent, 0, 0.075, -0.12, -0.25));
  for (const side of [-1, 1]) {
    rearWing.add(box(0.03, 0.28, 0.36, carbon, side * 0.77, -0.02, -0.02));
    root.add(box(0.06, 0.34, 0.12, carbon, side * 0.48, 1.38, -1.82));
  }

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildPickup(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;
  const glassMat = ctx.glass('forge-truck', '#04090f', 0.2, 0.4, 0.94, 0.3);

  // Ladder frame and front clip.
  root.add(rbox(1.86, 0.18, 5.6, 0.05, carbon, 0, 0.5, 0));
  root.add(mesh(loftGeometry([
    { z: 0.86, w: 0.98, y0: 0.44, y1: 1.32, round: 3.6 },
    { z: 1.35, w: 1.01, y0: 0.44, y1: 1.33, round: 3.6 },
    { z: 2.15, w: 1.0, y0: 0.44, y1: 1.32, round: 3.6 },
    { z: 2.78, w: 0.99, y0: 0.46, y1: 1.28, round: 3.5 },
    { z: 2.92, w: 0.88, y0: 0.52, y1: 1.14, round: 3.3 },
  ]), body));
  if (kw.has('hood-bulge')) root.add(rbox(1.48, 0.06, 1.4, 0.03, body, 0, 1.34, 1.82));

  // Cab lower body, glasshouse, roof and pillars.
  root.add(rbox(2.0, 0.9, 1.75, 0.08, body, 0, 0.89, 0.01));
  root.add(mesh(loftGeometry([
    { z: 0.82, w: 0.8, y0: 1.28, y1: 1.36, round: 3.5 },
    { z: 0.58, w: 0.86, y0: 1.3, y1: 1.9, round: 3.5 },
    { z: 0.2, w: 0.9, y0: 1.32, y1: 2.04, round: 3.5 },
    { z: -0.72, w: 0.9, y0: 1.32, y1: 2.04, round: 3.5 },
    { z: -0.86, w: 0.84, y0: 1.3, y1: 1.94, round: 3.4 },
  ], 18), glassMat));
  root.add(rbox(1.6, 0.06, 0.98, 0.026, body, 0, 2.055, -0.26));
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.87, 1.34, 0.68], [side * 0.72, 2.055, 0.18], 0.035, body));
    root.add(tube([side * 0.86, 1.34, -0.78], [side * 0.74, 2.055, -0.66], 0.035, body));
    root.add(tube([side * 0.88, 1.34, -0.18], [side * 0.78, 2.04, -0.18], 0.032, secondary));
  }

  // Bed: tall outer walls, floor, tailgate and rails.
  root.add(rbox(1.86, 0.07, 2.0, 0.02, carbon, 0, 0.98, -1.88));
  root.add(rbox(0.1, 0.95, 2.04, 0.04, body, 0.96, 1.1, -1.88));
  root.add(rbox(0.1, 0.95, 2.04, 0.04, body, -0.96, 1.1, -1.88));
  root.add(rbox(1.86, 0.95, 0.09, 0.035, body, 0, 1.1, -0.9));
  root.add(rbox(1.94, 1.0, 0.09, 0.04, body, 0, 1.09, -2.9));
  root.add(rbox(1.5, 0.13, 0.02, 0.012, metal, 0, 1.36, -2.95));
  for (const side of [-1, 1]) {
    root.add(box(0.07, 0.05, 2.06, accent, side * 0.995, 1.6, -1.88));
    root.add(rbox(0.24, 0.36, 0.05, 0.025, ctx.light('tail'), side * 0.84, 1.24, -2.965));
  }

  // Front fascia: tall chrome grille, lamps, bumper and fog lights.
  root.add(rbox(1.9, 0.62, 0.16, 0.06, body, 0, 0.86, 2.9));
  root.add(rbox(1.34, 0.4, 0.055, 0.02, metal, 0, 1.0, 2.985));
  root.add(rbox(1.22, 0.32, 0.04, 0.02, dark, 0, 1.0, 3.0));
  for (let i = 0; i < 3; i++) root.add(box(1.24, 0.045, 0.03, metal, 0, 0.88 + i * 0.11, 3.02));
  for (const side of [-1, 1]) {
    root.add(rbox(0.42, 0.16, 0.05, 0.03, ctx.light('head'), side * 0.74, 1.02, 2.985));
    root.add(box(0.045, 0.24, 0.04, ctx.light('drl'), side * 0.95, 0.98, 2.985));
    root.add(box(0.16, 0.08, 0.04, ctx.light('drl'), side * 0.72, 0.66, 3.035));
  }
  root.add(rbox(2.1, 0.2, 0.2, 0.04, metal, 0, 0.56, 3.0));
  root.add(box(1.4, 0.12, 0.05, dark, 0, 0.48, 3.04));

  // Rear chrome bumper, hitch and exhaust.
  root.add(rbox(2.1, 0.2, 0.2, 0.04, metal, 0, 0.56, -2.98));
  if (kw.has('trailer-hitch')) {
    root.add(box(0.16, 0.12, 0.18, metal, 0, 0.42, -3.02));
    const ball = mesh(new THREE.SphereGeometry(0.055, 12, 10), metal);
    ball.position.set(0, 0.5, -3.08);
    root.add(ball);
  }
  const exhaust = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), metal);
  exhaust.rotation.x = Math.PI / 2;
  exhaust.position.set(0.62, 0.46, -2.96);
  root.add(exhaust);
  out.exhausts.push({ x: 0.62, y: 0.46, z: -3.08, dx: 0, dy: 0, dz: -1, radius: 0.062 });

  // Flares, side steps, handles, mirrors and badges.
  for (const side of [-1, 1]) {
    for (const z of [spec.wheel.frontZ, spec.wheel.rearZ]) {
      addArch(root, secondary, side, 1.01, z, 0.42, 0.06);
    }
    root.add(rbox(0.26, 0.08, 1.9, 0.025, metal, side * 1.02, 0.52, 0.05));
    root.add(box(0.035, 0.06, 0.26, accent, side * 1.01, 1.26, 0.35));
    if (kw.has('crew-cab')) root.add(box(0.035, 0.06, 0.26, accent, side * 1.01, 1.26, -0.4));
    root.add(rbox(0.24, 0.17, 0.1, 0.04, body, side * 1.15, 1.63, 0.78));
    root.add(tube([side * 0.99, 1.58, 0.78], [side * 1.13, 1.62, 0.78], 0.022, carbon));
    root.add(tube([side * 0.99, 1.48, 0.78], [side * 1.12, 1.55, 0.78], 0.02, carbon));
    root.add(box(0.02, 0.09, 0.62, accent, side * 1.008, 1.0, 0.95));
  }

  for (const front of [true, false]) {
    for (const side of [-1, 1]) {
      ctx.addWheel(
        root,
        front,
        side * spec.wheel.x,
        front ? spec.wheel.frontZ : spec.wheel.rearZ,
        front ? spec.wheel.frontWidth : spec.wheel.rearWidth,
        front ? spec.wheel.frontRadius : spec.wheel.rearRadius,
        'road',
      );
    }
  }
  return out;
}

function buildKart(spec: KeywordCarSpec, ctx: ForgeContext): ForgeResult {
  const kw = new Set(spec.keywords);
  const root = new THREE.Group();
  const out = makeResult(root);
  const { body, accent, secondary, carbon, metal, dark } = ctx;

  // Pan, nose, side pods and fairing.
  root.add(rbox(0.82, 0.05, 1.55, 0.02, carbon, 0, 0.18, -0.02));
  root.add(rbox(0.55, 0.16, 0.5, 0.06, body, 0, 0.28, 0.85));
  if (kw.has('front-fairing')) root.add(rbox(0.62, 0.3, 0.12, 0.04, accent, 0, 0.36, 1.04, -0.18));
  if (kw.has('side-pods')) {
    for (const side of [-1, 1]) root.add(rbox(0.22, 0.2, 0.82, 0.05, body, side * 0.44, 0.28, -0.06));
  }

  // Bucket seat and driver.
  root.add(rbox(0.42, 0.46, 0.36, 0.09, carbon, 0, 0.44, -0.28, -0.16));
  root.add(rbox(0.3, 0.44, 0.26, 0.07, secondary, 0, 0.72, -0.24, -0.12));
  for (const side of [-1, 1]) {
    root.add(tube([side * 0.16, 0.84, -0.16], [side * 0.1, 0.74, 0.31], 0.035, secondary));
    root.add(tube([side * 0.09, 0.52, -0.08], [side * 0.1, 0.34, 0.55], 0.05, secondary));
  }

  // Exposed tube frame.
  if (kw.has('exposed-tube-frame')) {
    for (const side of [-1, 1]) {
      root.add(tube([side * 0.48, 0.22, -0.78], [side * 0.48, 0.22, 0.72], 0.025, metal));
      root.add(tube([side * 0.48, 0.22, 0.72], [side * 0.25, 0.32, 1.02], 0.023, metal));
      root.add(tube([side * 0.48, 0.22, -0.78], [side * 0.2, 0.42, -0.9], 0.023, metal));
    }
    root.add(tube([-0.48, 0.22, 0.72], [0.48, 0.22, 0.72], 0.023, metal));
    root.add(tube([-0.48, 0.22, -0.78], [0.48, 0.22, -0.78], 0.023, metal));
  }
  const bumper = mesh(new THREE.TorusGeometry(0.36, 0.025, 6, 20, Math.PI), metal);
  bumper.rotation.x = Math.PI / 2;
  bumper.position.set(0, 0.25, 0.92);
  root.add(bumper);

  // Direct-drive engine, exhaust and steering.
  if (kw.has('direct-drive-engine')) {
    root.add(rbox(0.34, 0.3, 0.36, 0.04, secondary, 0, 0.43, -0.66));
    const cylinder = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 10), metal);
    cylinder.rotation.z = Math.PI / 2;
    cylinder.position.set(0, 0.52, -0.7);
    root.add(cylinder);
    const exhaust = mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 10), metal);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(0.12, 0.3, -0.95);
    root.add(exhaust);
    const exhaustBore = mesh(new THREE.CircleGeometry(0.03, 10), dark);
    exhaustBore.position.set(0.12, 0.3, -1.161);
    exhaustBore.rotation.y = Math.PI;
    root.add(exhaustBore);
    out.exhausts.push({ x: 0.12, y: 0.3, z: -1.17, dx: 0, dy: 0, dz: -1, radius: 0.042 });
  }
  const wheel = mesh(new THREE.TorusGeometry(0.19, 0.025, 8, 28), carbon);
  wheel.rotation.x = Math.PI / 2;
  wheel.position.set(0, 0.72, 0.35);
  root.add(wheel);
  const column = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 8), metal);
  column.position.set(0, 0.56, 0.45);
  column.rotation.x = 0.5;
  root.add(column);

  // Rear bumper, stays and deflector.
  if (kw.has('rear-bumper')) {
    root.add(rbox(1.06, 0.1, 0.1, 0.02, carbon, 0, 0.3, -1.02));
    for (const side of [-1, 1]) root.add(box(0.06, 0.06, 0.3, carbon, side * 0.44, 0.3, -0.92));
  }
  if (kw.has('rear-deflector')) root.add(rbox(0.86, 0.03, 0.22, 0.01, secondary, 0, 0.4, -1.0, -0.32));

  ctx.addHelmet(0, 0.99, -0.26);
  ctx.addWheel(root, true, -spec.wheel.x, spec.wheel.frontZ, spec.wheel.frontWidth, spec.wheel.frontRadius, 'kart');
  ctx.addWheel(root, true, spec.wheel.x, spec.wheel.frontZ, spec.wheel.frontWidth, spec.wheel.frontRadius, 'kart');
  ctx.addWheel(root, false, -spec.wheel.x, spec.wheel.rearZ, spec.wheel.rearWidth, spec.wheel.rearRadius, 'kart');
  ctx.addWheel(root, false, spec.wheel.x, spec.wheel.rearZ, spec.wheel.rearWidth, spec.wheel.rearRadius, 'kart');
  return out;
}

