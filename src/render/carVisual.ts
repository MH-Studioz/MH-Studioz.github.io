import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAR_CLASSES, type CarConfig } from '../garage/carConfig';
import { COMPOUNDS, type CompoundId } from '../physics/tyres';
import { createCarbonWeaveTexture, createNumberTexture, createRubberBumpTexture, createSidewallTexture } from '../garage/liveryTextures';
import { CAR_KEYWORD_SPECS } from './carKeywords';
import { forgeCar, type ForgeContext } from './carForge';

export interface CarVisualState {
  speed: number;
  steer: number;
  drs: boolean;
  brake: number;
  damage?: { wingFL: number; wingFR: number; floor: number };
  compound?: CompoundId;
  /** Body attitude, radians: positive pitches the nose down. */
  pitch?: number;
  /** Body attitude, radians: positive lifts the right-hand side. */
  roll?: number;
}

interface WheelRig {
  pivot: THREE.Group;
  spin: THREE.Object3D;
  front: boolean;
  axis: 'x' | 'z';
  radius: number;
}

/** Where a wheel sits when the body is level, used to keep it planted as the body tilts. */
interface WheelRest {
  baseY: number;
  offsetX: number;
  offsetZ: number;
  /** Scale between the pivot's parent space and the car's own space. */
  scaleY: number;
}

interface LiveryUniforms {
  uCarInv: { value: THREE.Matrix4 };
  uMin: { value: THREE.Vector3 };
  uSize: { value: THREE.Vector3 };
  /** Greenhouse band (yMin, yMax, zMin, zMax) kept free of livery paint. */
  uCabin: { value: THREE.Vector4 };
  /** Up-facing threshold above which a panel is roof/bonnet and keeps paint. */
  uCabinFlat: { value: number };
  uPrimary: { value: THREE.Color };
  uSecondary: { value: THREE.Color };
  uAccent: { value: THREE.Color };
  uPattern: { value: number };
  uFinish: { value: number };
}

const CAR_LENGTH = 5.6;
const DRIVER_NUMBER_ON_NOSE = true;

const SIDEWALL_CACHE = new Map<CompoundId, THREE.CanvasTexture>();

/**
 * AI cars of one class are the same shape; only the paint differs. The merged
 * body geometry is cached per class, so a 20-car grid uploads one set of body
 * shapes instead of twenty identical copies.
 */
const SHARED_BODY_SHAPES = new Map<string, THREE.BufferGeometry[]>();
/** Carbon, bare metal, tyres and glass look identical on every car. */
const SHARED_MATERIALS = new Map<string, THREE.MeshStandardMaterial>();
/** Wheel parts are identical for every car of a class: build each shape once. */
const SHARED_GEOMETRY = new Map<string, THREE.BufferGeometry>();

function sharedGeometry(key: string, build: () => THREE.BufferGeometry): THREE.BufferGeometry {
  const cached = SHARED_GEOMETRY.get(key);
  if (cached) return cached;
  const geo = build();
  SHARED_GEOMETRY.set(key, geo);
  return geo;
}

function sidewallTexture(compound: CompoundId): THREE.CanvasTexture {
  const cached = SIDEWALL_CACHE.get(compound);
  if (cached) return cached;
  const tex = createSidewallTexture(compound, COMPOUNDS[compound].color);
  SIDEWALL_CACHE.set(compound, tex);
  return tex;
}

function finishParams(finish: CarConfig['livery']['finish']): { roughness: number; metalness: number } {
  // A near-mirror matte black roof reflected the pale horizon at grazing angles
  // and read as a silver panel. Matte paint is a diffuse finish, so it gets a
  // high roughness and no metallic response.
  if (finish === 'matte') return { roughness: 0.94, metalness: 0 };
  if (finish === 'carbon') return { roughness: 0.3, metalness: 0.72 };
  return { roughness: 0.22, metalness: 0.24 };
}

function createLiveryUniforms(config: CarConfig): LiveryUniforms {
  return {
    uCarInv: { value: new THREE.Matrix4() },
    uMin: { value: new THREE.Vector3(-1, 0, -2.8) },
    uSize: { value: new THREE.Vector3(2, 1.3, 5.6) },
    // zMin > zMax disables the band, so the procedural cars are unaffected.
    uCabin: { value: new THREE.Vector4(0, 0, 1, 0) },
    uCabinFlat: { value: 0.82 },
    uPrimary: { value: new THREE.Color(config.livery.primary) },
    uSecondary: { value: new THREE.Color(config.livery.secondary) },
    uAccent: { value: new THREE.Color(config.livery.accent) },
    uPattern: { value: ['classic', 'fade', 'chevron', 'halftone', 'minimal'].indexOf(config.livery.pattern) },
    uFinish: { value: config.livery.finish === 'carbon' ? 2 : config.livery.finish === 'matte' ? 1 : 0 },
  };
}

const LIVERY_VERTEX = `
varying vec3 vLiveryPos;
varying vec3 vLiveryNrm;
uniform mat4 uCarInv;
`;

const LIVERY_FRAGMENT = `
varying vec3 vLiveryPos;
varying vec3 vLiveryNrm;
uniform vec3 uMin;
uniform vec3 uSize;
uniform vec4 uCabin;
uniform float uCabinFlat;
uniform vec3 uPrimary;
uniform vec3 uSecondary;
uniform vec3 uAccent;
uniform float uPattern;
uniform float uFinish;
`;

const LIVERY_BODY = `
vec3 lp = clamp((vLiveryPos - uMin) / max(uSize, vec3(0.001)), 0.0, 1.0);
float px = abs(lp.x - 0.5) * 2.0;
float py = lp.y;
float pz = lp.z;
vec3 livery = uPrimary;
if (uPattern < 0.5) {
  // A narrow, 14% accent stripe. At 30% the near-white accent still turned
  // the rally's broad bonnet and front clip into one pale sheet in daylight;
  // the stripe now fades out before the nose so the bumper stays body colour.
  float stripe = 1.0 - smoothstep(0.03, 0.065, abs(px - 0.62));
  stripe *= 1.0 - smoothstep(0.78, 0.92, pz);
  livery = mix(livery, uAccent, stripe * 0.14);
  livery = mix(livery, uSecondary, smoothstep(0.42, 0.0, py) * 0.55);
} else if (uPattern < 1.5) {
  livery = mix(uPrimary, uSecondary, (1.0 - smoothstep(0.12, 0.82, pz)) * 0.88);
  livery = mix(livery, uAccent, smoothstep(0.88, 1.0, py) * 0.55);
  livery = mix(livery, uAccent, smoothstep(0.06, 0.0, abs(px - 0.3)) * 0.35);
} else if (uPattern < 2.5) {
  float band = fract(pz * 6.2 + px * 1.15);
  float chev = smoothstep(0.0, 0.05, band) * (1.0 - smoothstep(0.1, 0.19, band));
  livery = mix(livery, uAccent, chev * 0.82 * smoothstep(0.1, 0.55, py));
  livery = mix(livery, uSecondary, (1.0 - py) * 0.35);
} else if (uPattern < 3.5) {
  vec2 grid = vec2(px * 13.0, pz * 27.0 + py * 4.0);
  float dots = smoothstep(0.34, 0.16, length(fract(grid) - 0.5));
  livery = mix(livery, uAccent, dots * 0.5);
  livery = mix(livery, uSecondary, (1.0 - dots) * 0.2);
} else {
  livery = mix(uSecondary, uPrimary, smoothstep(0.08, 0.8, pz));
  livery = mix(livery, uAccent, (1.0 - smoothstep(0.018, 0.055, abs(px - 0.17))) * 0.9);
}
livery *= 1.0 - step(1.5, uFinish) * 0.36;
// Keep the livery out of the glazing. Flat, up-facing panels inside the band
// are roof and bonnet, so they stay painted; everything else reads as glass.
// The band fades over a few centimetres so it does not leave a hard rectangle
// across a flank or a quarter panel.
float cabinY = smoothstep(uCabin.x - 0.025, uCabin.x + 0.025, py) * (1.0 - smoothstep(uCabin.y - 0.025, uCabin.y + 0.025, py));
float cabinZ = smoothstep(uCabin.z - 0.025, uCabin.z + 0.025, pz) * (1.0 - smoothstep(uCabin.w - 0.025, uCabin.w + 0.025, pz));
// The default 0.82 keeps roofs (their faces average 0.86+) painted while a
// hatchback's heavily raked rear screen still counts as glazing.
float horizontal = step(uCabinFlat, abs(normalize(vLiveryNrm).y));
livery = mix(livery, vec3(0.014, 0.019, 0.026), cabinY * cabinZ * (1.0 - horizontal));
diffuseColor.rgb = livery;
`;

function createLiveryMaterial(config: CarConfig, uniforms: LiveryUniforms): THREE.MeshStandardMaterial {
  const finish = finishParams(config.livery.finish);
  const gloss = config.livery.finish === 'gloss';
  // Gloss paint gets a real clearcoat layer over the metallic base: a sharp
  // sky highlight on the bodywork, not just one broad roughness response.
  const mat = new THREE.MeshPhysicalMaterial({
    // The shader overrides this per-fragment; the base colour keeps the car
    // from flashing white if a driver/context rejects the custom livery shader.
    color: new THREE.Color(config.livery.primary),
    roughness: finish.roughness,
    metalness: finish.metalness,
    envMapIntensity: config.livery.finish === 'gloss' ? 1.3 : config.livery.finish === 'carbon' ? 0.7 : 0.12,
    clearcoat: gloss ? 1 : config.livery.finish === 'carbon' ? 0.45 : 0.04,
    clearcoatRoughness: gloss ? 0.055 : config.livery.finish === 'carbon' ? 0.22 : 0.65,
    reflectivity: 0.65,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uCarInv = uniforms.uCarInv;
    shader.uniforms.uMin = uniforms.uMin;
    shader.uniforms.uSize = uniforms.uSize;
    shader.uniforms.uCabin = uniforms.uCabin;
    shader.uniforms.uCabinFlat = uniforms.uCabinFlat;
    shader.uniforms.uPrimary = uniforms.uPrimary;
    shader.uniforms.uSecondary = uniforms.uSecondary;
    shader.uniforms.uAccent = uniforms.uAccent;
    shader.uniforms.uPattern = uniforms.uPattern;
    shader.uniforms.uFinish = uniforms.uFinish;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${LIVERY_VERTEX}`)
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\nvLiveryPos = (uCarInv * modelMatrix * vec4(transformed, 1.0)).xyz;\nvLiveryNrm = objectNormal;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${LIVERY_FRAGMENT}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${LIVERY_BODY}`);
  };
  mat.customProgramCacheKey = () => 'apex-gp-livery-v7';
  return mat;
}

function solidMaterial(color: string, roughness = 0.4, metalness = 0.2): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

/** Woven carbon-fibre: twill colour/bump texture plus a resin clearcoat. */
function carbonMaterial(): THREE.MeshStandardMaterial {
  const cached = SHARED_MATERIALS.get('carbon');
  if (cached) return cached;
  const weave = createCarbonWeaveTexture();
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#cfd5df',
    map: weave,
    bumpMap: weave,
    bumpScale: 0.045,
    roughness: 0.36,
    metalness: 0.58,
    envMapIntensity: 0.9,
    clearcoat: 0.6,
    clearcoatRoughness: 0.18,
  });
  SHARED_MATERIALS.set('carbon', mat);
  return mat;
}

/** Matte rubber with a fine grain bump: tread and sidewall read as rubber, not black plastic. */
function rubberMaterial(): THREE.MeshStandardMaterial {
  const cached = SHARED_MATERIALS.get('wheel');
  if (cached) return cached;
  const grain = createRubberBumpTexture();
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#111214',
    roughness: 0.9,
    metalness: 0,
    bumpMap: grain,
    bumpScale: 0.04,
    envMapIntensity: 0.3,
    clearcoat: 0.06,
    clearcoatRoughness: 0.8,
  });
  SHARED_MATERIALS.set('wheel', mat);
  return mat;
}

/** A paint-independent material, created once and used by every car on the grid. */
function sharedMaterial(key: string, color: string, roughness: number, metalness: number): THREE.MeshStandardMaterial {
  const cached = SHARED_MATERIALS.get(key);
  if (cached) return cached;
  const mat = new THREE.MeshStandardMaterial({ color, roughness, metalness });
  SHARED_MATERIALS.set(key, mat);
  return mat;
}

/** Glass is the same per class, so one tinted pane material serves every car of that class. */
function glassMaterial(
  key: string,
  color: string,
  roughness: number,
  metalness: number,
  opacity: number,
  envMapIntensity = 1,
): THREE.MeshStandardMaterial {
  const cacheKey = `glass-${key}`;
  const cached = SHARED_MATERIALS.get(cacheKey);
  if (cached) return cached;
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    transparent: true,
    opacity,
    envMapIntensity,
  });
  SHARED_MATERIALS.set(cacheKey, mat);
  return mat;
}

function roleForNode(name: string): 'body' | 'accent' | 'carbon' | 'titanium' | 'wheel' | 'metal' {
  const n = name.toLowerCase();
  if (n.includes('wheel')) return 'wheel';
  if (n.includes('wing') || n.includes('sidepod')) return n.includes('sidepod') ? 'body' : 'accent';
  if (n.includes('floor') || n.includes('suspension')) return 'carbon';
  if (n.includes('halo')) return 'titanium';
  if (n.includes('exhaust')) return 'metal';
  return 'body';
}

/** Paint role a scanned mesh is painted with. */
type ModelRole =
  | 'body'
  | 'carbon'
  | 'metal'
  | 'accent'
  | 'glass'
  | 'headlight'
  | 'taillight'
  | 'sidemarker';

/**
 * The uploaded scans are thin, often single-sided shells: with front-face culling
 * the far side of every panel shows through as a hole. Model cars therefore use a
 * double-sided copy of each non-paint role material — one copy per role for the
 * whole grid, so this costs no extra programmes.
 */
const MODEL_ROLE_MATERIALS = new Map<string, THREE.MeshStandardMaterial>();

function modelRoleMaterial(key: string, base: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  const cached = MODEL_ROLE_MATERIALS.get(key);
  if (cached) return cached;
  const material = base.clone();
  material.side = THREE.DoubleSide;
  MODEL_ROLE_MATERIALS.set(key, material);
  return material;
}

/**
 * Lamps are the one part of a scanned shell that must not take body paint: the
 * stock scan carries its headlamps and tail lamps as `mm_lights` nodes, and a
 * body-coloured lamp is an invisible one. Rear clusters are told apart by the
 * usual English/French exporter markers (`r_light`, `redlight`, `boot`, …).
 */
function lightRoleForNode(name: string): 'headlight' | 'taillight' | 'sidemarker' | null {
  const n = name.toLowerCase();
  if (!/light|lamp|phare|headlamp|drl|indicator|blinker|feu/.test(n)) return null;
  if (/tail|rear|r.?light|red.?light|stop|boot|feu.?arriere/.test(n)) return 'taillight';
  // Side/turn markers and hood lamps are small amber lenses. Sending them to
  // the white headlamp material put a glowing white disc on the stock's rear
  // quarter, which read as a hole in the livery instead of a marker lamp.
  if (/body|side|marker|hood|bonnet|turn|indicator|blinker|clignotant|wing/.test(n)) return 'sidemarker';
  return 'headlight';
}

/** Paint roles for the uploaded closed-wheel scans, whose node names are a mix of
 *  languages and exporters. Anything unrecognised becomes bodywork. */
function modelRoleForNode(name: string): ModelRole {
  const n = name.toLowerCase();
  if (/window|glass|vitre|glace|windscreen|cristal|windshield|pare.?brise|lunette|fenetre/.test(n)) return 'glass';
  // Trim, underbody and cabin furniture read as carbon/black plastic. Without
  // this the V10's `Black_*` parts and every interior picked up body paint.
  if (/carbon|cabonne|kevlar|black|noir|schwarz|negro|plastic|plastique|interior|interieur|cockpit|seat|siege|dashboard/.test(n)) {
    return 'carbon';
  }
  if (/rim|jant|llanta|chrome|chrom|metal|exhaust|echapp|brake|disc|disque|rotor|moyeu/.test(n)) return 'metal';
  // The GT scan calls its white roof stripe mesh "whitelight"; sending that to
  // the headlamp lens painted the whole roof in glowing white. Only a mesh
  // whose name is about a lamp can take lens material.
  if (/whitelight|white_light/.test(n)) return 'body';
  const lamp = lightRoleForNode(n);
  if (lamp) return lamp;
  if (/badge|logo|stripe|decal|mirror|miroir/.test(n)) return 'accent';
  return 'body';
}

function ancestorName(obj: THREE.Object3D | null): string {
  let cur = obj;
  while (cur) {
    if (cur.name) return cur.name;
    cur = cur.parent;
  }
  return '';
}

/**
 * Exact world-space bounds. `Box3.setFromObject` trusts each geometry's cached
 * bounding box, and these uploads arrive with boxes that do not match their
 * vertices (interleaved, then rebuilt), which put the car half a metre above the
 * road. Reading the vertices is slower but never lies.
 */
function vertexBounds(root: THREE.Object3D): THREE.Box3 {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const point = new THREE.Vector3();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const position = mesh.geometry.getAttribute('position');
    if (!position) return;
    for (let i = 0; i < position.count; i += 1) {
      point.fromBufferAttribute(position as THREE.BufferAttribute, i).applyMatrix4(mesh.matrixWorld);
      box.expandByPoint(point);
    }
  });
  return box;
}

function taperedBoxGeometry(wRear: number, wFront: number, hRear: number, hFront: number, len: number): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(1, 1, len, 2, 2, 10);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const t = z / len + 0.5;
    const w = THREE.MathUtils.lerp(wRear, wFront, t);
    const h = THREE.MathUtils.lerp(hRear, hFront, t);
    pos.setX(i, pos.getX(i) * w);
    pos.setY(i, pos.getY(i) * h);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function tubeBetween(a: THREE.Vector3, b: THREE.Vector3, radius: number, material: THREE.Material): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 8);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/** A car of any class, forged in code from its keyword blueprint. */
export class CarVisual {
  readonly group = new THREE.Group();
  readonly config: CarConfig;
  readonly wheels: WheelRig[] = [];
  readonly brakeMaterials: THREE.MeshStandardMaterial[] = [];
  readonly ringMaterials: THREE.MeshStandardMaterial[] = [];
  readonly endplates: THREE.Object3D[] = [];

  private uniforms: LiveryUniforms;
  private readonly wheelRest = new Map<WheelRig, WheelRest>();
  private modelRoot: THREE.Group | null = null;
  private drsFlap: THREE.Object3D | null = null;
  private drsAxis: 'x' = 'x';
  private drsCurrent = 0;
  private drsMax = Math.PI * (65 / 180);
  private wheelSpin = 0;
  /** Radius the tyres roll on, averaged over the four wheels (metres). */
  private spinRadius = 0.36;
  private frontWingNode: THREE.Object3D | null = null;
  private rearWingNode: THREE.Object3D | null = null;
  private helmetVisor: THREE.MeshStandardMaterial | null = null;
  private usingGlb = false;
  /** True when the shell came from an uploaded class scan rather than a builder. */
  private usingModel = false;
  private modelScale = 1;
  private mergeAfterBuild = false;
  private readonly lowDetail: boolean;
  /** One material per body role for this car, shared by every panel using it. */
  private readonly roleMaterials = new Map<string, THREE.Material>();
  /** One lens material per light type, shared by every lamp on this car. */
  private readonly lightMaterials = new Map<'head' | 'drl' | 'tail' | 'marker', THREE.MeshStandardMaterial>();
  private sidewallMat: THREE.MeshStandardMaterial | null = null;
  private compoundRingMat: THREE.MeshStandardMaterial | null = null;
  private brakeDiscMat: THREE.MeshStandardMaterial | null = null;

  constructor(config: CarConfig, template: THREE.Group | null = null, lowDetail = false) {
    this.config = config;
    this.lowDetail = lowDetail;
    this.uniforms = createLiveryUniforms(config);
    this.buildFromKeywords();
    this.mergeStaticBody();
    this.group.updateMatrixWorld(true);
    this.addNumberDecals();
    this.updateLiveryBounds();
    this.setCompound(config.livery.compound);
    this.captureWheelRest();
    const radii = this.wheels.map((wheel) => wheel.radius).filter((radius) => radius > 0);
    if (radii.length) {
      this.spinRadius = radii.reduce((sum, radius) => sum + radius, 0) / radii.length;
    }
  }

  /** Every class is forged in code from its keyword blueprint. */
  private buildFromKeywords(): void {
    const spec = CAR_KEYWORD_SPECS[this.config.carClass];
    this.usingGlb = false;
    this.usingModel = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const ctx: ForgeContext = {
      body: this.getMaterial('body') as THREE.MeshStandardMaterial,
      accent: this.getMaterial('accent') as THREE.MeshStandardMaterial,
      secondary: this.getMaterial('secondary') as THREE.MeshStandardMaterial,
      carbon: this.getMaterial('carbon') as THREE.MeshStandardMaterial,
      titanium: this.getMaterial('titanium') as THREE.MeshStandardMaterial,
      metal: this.getMaterial('metal') as THREE.MeshStandardMaterial,
      wheel: this.getMaterial('wheel') as THREE.MeshStandardMaterial,
      dark: sharedMaterial('forge-dark', '#07090c', 0.9, 0.05),
      glass: (key, color, roughness, metalness, opacity, env = 1) =>
        glassMaterial(`forge-${key}`, color, roughness, metalness, opacity, env),
      light: (kind) => this.lightMaterial(kind),
      addWheel: (parent, front, x, z, width, radius, style = 'road') =>
        this.addWheelRig(parent, front, x, z, width, radius, style),
      addHelmet: (x, y, z) => this.addHelmet(x, y, z),
    };
    const result = forgeCar(spec, ctx);
    this.modelRoot = result.root;
    this.group.add(result.root);
    if (result.frontWing) this.frontWingNode = result.frontWing;
    if (result.rearWing) this.rearWingNode = result.rearWing;
    if (result.drsFlap) this.drsFlap = result.drsFlap;
    for (const plate of result.endplates) this.endplates.push(plate);
  }

  /** Procedural geometry for the classes that have no uploaded scan. */
  private buildFromBuilder(template: THREE.Group | null): void {
    const category = CAR_CLASSES[this.config.carClass].category;
    if (this.config.carClass === 'hypercar') {
      this.buildHypercar();
    } else if (this.config.carClass === 'stock') {
      this.buildStock();
    } else if (this.config.carClass === 'truck') {
      this.buildTruck();
    } else if (category === 'gt') {
      this.buildGT();
    } else if (category === 'prototype') {
      this.buildPrototype();
    } else if (category === 'kart') {
      this.buildKart();
    } else if (template) {
      try {
        this.buildFromTemplate(template);
      } catch (err) {
        console.warn('[car] GLB setup failed, falling back to procedural.', err);
        this.buildProcedural();
      }
    } else {
      this.buildProcedural();
    }
  }

  /**
   * Body attitude rotates the whole car, which lifted the tail wheels clear of
   * the road (25 cm at full dive) and made the car look like it was see-sawing.
   * Remember each wheel's rest position so `update` can drop it by exactly the
   * amount the tilt raises it, leaving the shell to move on its suspension.
   */
  private captureWheelRest(): void {
    this.wheelRest.clear();
    this.group.updateMatrixWorld(true);
    const world = new THREE.Vector3();
    for (const wheel of this.wheels) {
      wheel.pivot.getWorldPosition(world);
      const local = this.group.worldToLocal(world.clone());
      this.wheelRest.set(wheel, {
        baseY: wheel.pivot.position.y,
        offsetX: local.x,
        offsetZ: local.z,
        // Uploaded scans keep their wheel rigs on the unscaled holder, so the
        // pivot already speaks car-local metres; only the template path sits
        // inside the scaled scene and needs the conversion.
        scaleY: this.usingModel ? 1 : this.modelScale || 1,
      });
    }
  }

  /**
   * Materials are cached per role. Every panel that asks for carbon gets the
   * same instance, so `mergeStaticBody` can collapse the car into a handful of
   * draw calls and a 20-car grid holds a fixed material count, not one per mesh.
   */
  private getMaterial(kind: 'body' | 'accent' | 'carbon' | 'titanium' | 'wheel' | 'metal' | 'secondary'): THREE.Material {
    const cached = this.roleMaterials.get(kind);
    if (cached) return cached;
    const created = this.createRoleMaterial(kind);
    this.roleMaterials.set(kind, created);
    return created;
  }

  private createRoleMaterial(kind: 'body' | 'accent' | 'carbon' | 'titanium' | 'wheel' | 'metal' | 'secondary'): THREE.Material {
    const finish = finishParams(this.config.livery.finish);
    switch (kind) {
      case 'body':
        return createLiveryMaterial(this.config, this.uniforms);
      case 'accent':
        return solidMaterial(this.config.livery.accent, finish.roughness, finish.metalness);
      case 'secondary':
        return solidMaterial(this.config.livery.secondary, finish.roughness, finish.metalness);
      case 'carbon':
        return carbonMaterial();
      case 'titanium':
        return sharedMaterial('titanium', '#5a5f66', 0.3, 0.85);
      case 'wheel':
        return rubberMaterial();
      case 'metal':
        return sharedMaterial('metal', '#565b63', 0.3, 0.9);
    }
  }

  private buildFromTemplate(template: THREE.Group): void {
    this.usingGlb = true;
    const scene = template.clone(true);
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const name = ancestorName(mesh);
      const role = roleForNode(name);
      mesh.material = this.getMaterial(role);
    });

    scene.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(scene);
    let size = box.getSize(new THREE.Vector3());
    if (size.x > size.z) {
      scene.rotation.y = Math.PI / 2;
      scene.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(scene);
      size = box.getSize(new THREE.Vector3());
    }
    const length = Math.max(size.x, size.z, 0.001);
    // The 2026 scan is shared by the three open-wheel classes. Scale it from the
    // class wheelbase so a junior is a visibly smaller car than a hybrid and the
    // mesh matches the footprint the contact solver uses.
    const spec = CAR_CLASSES[this.config.carClass];
    const targetLength = CAR_LENGTH * (spec.wheelbase / CAR_CLASSES.hybrid.wheelbase);
    const scale = targetLength / length;
    scene.scale.multiplyScalar(scale);
    scene.updateMatrixWorld(true);

    // Front wing must point at +Z (our forward axis).
    const fw = scene.getObjectByName('front-wing');
    const rw = scene.getObjectByName('rear-wing');
    if (fw && rw) {
      const fwPos = new THREE.Box3().setFromObject(fw).getCenter(new THREE.Vector3());
      const rwPos = new THREE.Box3().setFromObject(rw).getCenter(new THREE.Vector3());
      if (fwPos.z < rwPos.z) {
        scene.rotation.y += Math.PI;
        scene.updateMatrixWorld(true);
      }
    }

    box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.x -= center.x;
    scene.position.z -= center.z;
    scene.position.y -= box.min.y;
    scene.updateMatrixWorld(true);
    this.modelScale = scene.scale.x || 1;
    this.modelRoot = scene;
    this.group.add(scene);

    // Wrap named wheels so steering and spin never fight each other.
    const wheelNames: Array<[string, boolean]> = [
      ['front-left-wheel', true],
      ['front-right-wheel', true],
      ['rear-left-wheel', false],
      ['rear-right-wheel', false],
    ];
    for (const [name, front] of wheelNames) {
      const node = scene.getObjectByName(name);
      if (!node || !node.parent) continue;
      const parent = node.parent;
      const pivot = new THREE.Group();
      pivot.position.copy(node.position);
      pivot.quaternion.copy(node.quaternion);
      parent.add(pivot);
      pivot.add(node);
      node.position.set(0, 0, 0);
      node.quaternion.identity();
      const worldBox = new THREE.Box3().setFromObject(node);
      const ws = worldBox.getSize(new THREE.Vector3());
      const worldRadius = Math.max(ws.x, ws.y, ws.z) / 2 || 0.36;
      this.addWheelDetails(pivot, front, worldRadius, 'z');
      this.wheels.push({ pivot, spin: node, front, axis: 'z', radius: worldRadius });
    }

    this.frontWingNode = scene.getObjectByName('front-wing') ?? null;
    this.rearWingNode = scene.getObjectByName('rear-wing') ?? null;
    if (this.rearWingNode) {
      this.drsFlap = this.rearWingNode;
      this.drsAxis = 'x';
    }

    const cockpitY = box.max.y * 0.72;
    this.addHelmet(0, cockpitY, 0.22);
    this.addMirrorGlass();

    // The scanned car has no UVs: paint roles come from named nodes and the
    // livery stripe shader works from car-local position.
  }

  /**
   * Builds a class from its uploaded scan. The scan is painted with the game's
   * role palette, scaled to the class footprint, and split into four wheel rigs
   * by position — the uploads name their wheels inconsistently, so geometry near
   * a corner is the only reliable signal. Everything left over goes through
   * mergeStaticBody, which shares one merged shape set across the whole grid.
   */
  private buildFromModel(model: THREE.Group, spec: { yaw: number; glass?: { yMin: number; yMax: number; zMin: number; zMax: number; flat?: number } }): void {
    this.usingGlb = true;
    this.usingModel = true;
    // Normalisation goes on the inner scene, never on the holder: mergeStaticBody
    // bakes `rootInverse * meshWorld` into the merged shape and then parents it to
    // the root, so a transformed root applied the offset twice.
    const holder = new THREE.Group();
    const scene = model.clone(true);
    holder.add(scene);
    scene.rotation.y += spec.yaw;

    const paint = this.getMaterial('body') as THREE.MeshStandardMaterial;
    paint.side = THREE.DoubleSide;
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.material = this.modelMaterial(modelRoleForNode(ancestorName(mesh)));
    });

    // Longest axis to Z, scale to the class footprint, then sit on the road.
    holder.updateMatrixWorld(true);
    let box = vertexBounds(holder);
    let size = box.getSize(new THREE.Vector3());
    if (size.x > size.z) {
      scene.rotation.y += Math.PI / 2;
      holder.updateMatrixWorld(true);
      box = vertexBounds(holder);
      size = box.getSize(new THREE.Vector3());
    }
    if (spec.glass) {
      this.uniforms.uCabin.value.set(spec.glass.yMin, spec.glass.yMax, spec.glass.zMin, spec.glass.zMax);
      this.uniforms.uCabinFlat.value = spec.glass.flat ?? 0.82;
    }
    const classSpec = CAR_CLASSES[this.config.carClass];
    const targetLength = classSpec.collisionHalfLength * 2 * 1.02;
    const scale = targetLength / Math.max(size.z, 0.001);
    scene.scale.multiplyScalar(scale);
    holder.updateMatrixWorld(true);
    box = vertexBounds(holder);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(new THREE.Vector3(center.x, box.min.y, center.z));
    holder.updateMatrixWorld(true);

    // Several scans model their side glazing (and the junior's whole sidepod)
    // as an opening with no interior behind it, so a side view looked straight
    // through the car to the barrier, which read as a pale patch on the flank.
    // Re-read the bounds after seating the shell on y = 0 so the liner sits
    // inside the body instead of hanging below it.
    box = vertexBounds(holder);
    const bodyHeight = box.max.y - box.min.y;
    const bodyWidth = box.max.x - box.min.x;
    const bodyLength = box.max.z - box.min.z;
    const linerMaterial = sharedMaterial('cockpit-liner', '#0a0e14', 0.82, 0.06);
    if (this.config.carClass === 'junior') {
      // The junior's whole sidepod is an opening with no inner skin, and its
      // cockpit is open. A full-width box showed its flat top as a black deck
      // across the car. A low central tub plus one inner wall per sidepod
      // fills the holes at their own depth, so the side view reads as a
      // cockpit and sidepod interior instead of a slab laid over the body.
      const tub = new THREE.Mesh(
        new RoundedBoxGeometry(bodyWidth * 0.44, bodyHeight * 0.22, bodyLength * 0.46, 4, 0.06),
        linerMaterial,
      );
      tub.position.set(0, box.min.y + bodyHeight * 0.34, (box.min.z + box.max.z) / 2 - bodyLength * 0.02);
      tub.castShadow = false;
      tub.receiveShadow = true;
      holder.add(tub);
      for (const side of [-1, 1]) {
        const wall = new THREE.Mesh(
          new RoundedBoxGeometry(bodyWidth * 0.11, bodyHeight * 0.44, bodyLength * 0.52, 4, 0.05),
          linerMaterial,
        );
        wall.position.set(side * bodyWidth * 0.31, box.min.y + bodyHeight * 0.42, (box.min.z + box.max.z) / 2);
        wall.castShadow = false;
        wall.receiveShadow = true;
        holder.add(wall);
      }
    }
    // The closed scans used to get a full-length dark box behind the glass.
    // Its top stood above the bonnet and rear deck, so every GT, stock and
    // rally car wore a black slab across its roof; the bodywork's two-sided
    // paint fills the window openings without any extra geometry. The junior
    // keeps its shaped tub and sidepod walls above because its cockpit is open.

    this.modelScale = scale;
    this.modelRoot = holder;

    // Every class scan is split offline into four `wheel-*` nodes with the axle
    // at the node origin, so the rig only has to turn. A scan without them would
    // build a car with no wheels, which reads as broken; throw so the constructor
    // falls back to the procedural car instead.
    if (!this.bindNamedWheels(holder)) {
      throw new Error(
        `[car] ${this.config.carClass} scan has no split wheel nodes; run scripts/split-car-wheels.mjs`,
      );
    }
    this.group.add(holder);
    this.group.updateMatrixWorld(true);
    this.mergeAfterBuild = true;
    return;
  }

  /**
   * Binds the offline-split wheel nodes of a scan as steer/spin rigs. Every
   * class scan is split by scripts/split-car-wheels.mjs, so false means the
   * upload was replaced with an unsplit one and the car falls back to procedural.
   */
  private bindNamedWheels(holder: THREE.Group): boolean {
    const nodes: THREE.Object3D[] = [];
    holder.traverse((o) => {
      if (/^wheel-(lf|rf|lr|rr)$/.test(o.name)) nodes.push(o);
    });
    if (nodes.length !== 4) return false;

    const holderInverse = holder.matrixWorld.clone().invert();
    const toLocal = new THREE.Matrix4();
    const centre = new THREE.Vector3();
    let radiusTotal = 0;

    for (const node of nodes) {
      node.updateWorldMatrix(true, true);
      toLocal.multiplyMatrices(holderInverse, node.matrixWorld);
      centre.setFromMatrixPosition(toLocal);
      const meshes: THREE.Mesh[] = [];
      node.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) meshes.push(mesh);
      });
      if (!meshes.length) return false;

      // A scan may be yawed in its spec to put the nose at +Z, so the split
      // script's `lf/rf`/`lr/rr` names describe the authoring axes, not the
      // car's. The holder-space position is the reliable signal after yaw.
      const front = centre.z > 0;
      const outboard = centre.x < 0 ? -1 : 1;
      const steer = new THREE.Group();
      steer.position.copy(centre);
      steer.userData.wheelRig = true;
      const spin = new THREE.Group();
      steer.add(spin);
      let radius = 0;
      let lowest = Infinity;
      let minX = 0;
      let maxX = 0;
      // Scanned wheels include tyre and rim in one mesh. Carbon's polished
      // metalness turned the whole wheel into a flat grey disc in daylight,
      // which read as a missing tyre; matte rubber lets the scanned rim shading
      // show while the tread reads black.
      const wheelMat = modelRoleMaterial('model-wheel-rubber', this.getMaterial('wheel') as THREE.MeshStandardMaterial);
      for (const mesh of meshes) {
        const geometry = mesh.geometry.clone();
        mesh.updateWorldMatrix(true, false);
        geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(holderInverse, mesh.matrixWorld));
        geometry.translate(-centre.x, -centre.y, -centre.z);
        const position = geometry.getAttribute('position');
        for (let i = 0; i < position.count; i += 1) {
          radius = Math.max(radius, Math.hypot(position.getY(i), position.getZ(i)));
          lowest = Math.min(lowest, position.getY(i));
          minX = Math.min(minX, position.getX(i));
          maxX = Math.max(maxX, position.getX(i));
        }
        const part = new THREE.Mesh(geometry, wheelMat);
        part.castShadow = true;
        part.receiveShadow = true;
        spin.add(part);
      }
      // Scanned wheels carry tyre and rim in one mesh, so without this every
      // class reads as four black blobs. A compound stripe on the outer sidewall
      // shows the tyre it is running and recolours with `setCompound`. Only the
      // outboard face: a ring on both sides reads as a hoop from most angles.
      const ringRadius = Math.max(0.08, radius * 0.9);
      const ringX = Math.max(Math.abs(minX), Math.abs(maxX)) * 0.96;
      if (ringX > 0.02) {
        const ringGeo = sharedGeometry(
          `model-ring-${radius.toFixed(3)}`,
          () => new THREE.TorusGeometry(ringRadius, Math.max(0.005, radius * 0.02), 8, 40),
        );
        const ring = new THREE.Mesh(ringGeo, this.compoundRingMaterial());
        ring.rotation.y = Math.PI / 2;
        ring.position.x = outboard * ringX;
        spin.add(ring);
        // The scan's tyre and rim share one black mesh, so a matte tyre left the
        // wheel reading as a flat black disc. A metal face on the outboard side
        // restores a rim inside the coloured compound ring.
        const rimRadius = Math.max(0.06, radius * 0.52);
        const rimGeo = sharedGeometry(`model-rim-${radius.toFixed(3)}`, () => {
          const geo = new THREE.CylinderGeometry(rimRadius, rimRadius, 0.02, 20);
          geo.rotateZ(Math.PI / 2);
          return geo;
        });
        const rim = new THREE.Mesh(rimGeo, this.modelMaterial('metal'));
        rim.position.x = outboard * ringX * 0.86;
        spin.add(rim);
      }
      // Brake disc inside the rim, hot under braking like the procedural cars.
      const discGeo = sharedGeometry(`model-disc-${radius.toFixed(3)}`, () => {
        const geo = new THREE.CylinderGeometry(radius * 0.5, radius * 0.5, 0.022, 24);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      const disc = new THREE.Mesh(discGeo, this.brakeDiscMaterial());
      steer.add(disc);
      // The split nodes are not always centred on the axle, so a wheel could
      // hover above the road (the prototype's rear pair sat 8 cm clear). Drop
      // the rig until the lowest tread vertex touches y = 0 in car space.
      if (Number.isFinite(lowest)) steer.position.y = -lowest;
      holder.add(steer);
      radiusTotal += Math.max(0.1, radius);
      this.wheels.push({ pivot: steer, spin, front, axis: 'x', radius: Math.max(0.1, radius) });
      node.parent?.remove(node);
    }

    if (this.wheels.length === 4 && radiusTotal > 0) this.spinRadius = radiusTotal / 4;
    return this.wheels.length === 4;
  }

  /**
   * Cuts the four wheels out of a scan so they can steer and spin. Whole-mesh
   * wheels take a fast path; meshes that hold both wheels of an axle (several
   * uploads do) are split triangle by triangle. The leftover bodywork is put back
   * as plain meshes for mergeStaticBody. Wheel geometry is cached per class, so a
   * twenty-car grid shares four sets of wheel meshes.
   */
  /** Double-sided material for a scanned body part (paint is per car, rest shared). */
  private modelMaterial(role: ModelRole): THREE.Material {
    // Scanned bodies are painted as one shell: a node called "stripe", "logo",
    // "mirror" or "chrome" is a part of that shell, not a decal. Giving those
    // nodes the flat accent/metal colour left bright patches stuck to the flank
    // of the prototype, hypercar and stock, so anything that is bodywork on a
    // scan is painted with the livery like the rest of the panel. Lamps are the
    // exception: they keep their lens material so the lights still read.
    if (role === 'body' || role === 'accent') return this.getMaterial('body');
    if (role === 'headlight' || role === 'taillight') {
      const lens = this.lightMaterial(role === 'headlight' ? 'head' : 'tail');
      return modelRoleMaterial(`model-${role}`, lens);
    }
    if (role === 'sidemarker') {
      return modelRoleMaterial('model-sidemarker', this.lightMaterial('marker'));
    }
    const base =
      role === 'glass'
        // Scanned glass often includes the roof: a mirror finish reflected the
        // whole sky and turned the GT's roof silver. Keep it a dark tint with
        // almost no environment reflection.
        ? glassMaterial('model', '#04070a', 0.6, 0, 0.95, 0.12)
        : (this.getMaterial(role) as THREE.MeshStandardMaterial);
    return modelRoleMaterial(`model-${role}`, base);
  }

    private addWheelDetails(pivot: THREE.Group, front: boolean, worldRadius: number, axis: 'x' | 'z'): void {
    const localR = worldRadius / this.modelScale;
    const halfWidth = (front ? 0.17 : 0.2) / this.modelScale;
    const ringMat = this.compoundRingMaterial();
    for (const side of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(localR * 0.9, 0.011 / this.modelScale, 8, 44), ringMat);
      if (axis === 'z') {
        ring.position.z = side * halfWidth;
      } else {
        ring.rotation.y = Math.PI / 2;
        ring.position.x = side * halfWidth;
      }
      pivot.add(ring);
    }
    const brakeMat = this.brakeDiscMaterial();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(localR * 0.56, localR * 0.56, 0.014 / this.modelScale, 24), brakeMat);
    if (axis === 'z') disc.rotation.x = Math.PI / 2;
    else disc.rotation.z = Math.PI / 2;
    pivot.add(disc);
  }

  private addHelmet(x: number, y: number, z: number): void {
    const helmet = new THREE.Group();
    helmet.position.set(x, y, z);
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.145, 24, 18),
      solidMaterial(this.config.livery.accent, 0.24, 0.35),
    );
    shell.scale.set(1, 1.02, 1.08);
    helmet.add(shell);
    const visorMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(this.config.livery.visorTint),
      metalness: 0.95,
      roughness: 0.08,
      emissive: new THREE.Color(this.config.livery.visorTint).multiplyScalar(0.15),
    });
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.148, 20, 12, -0.9, 1.8, 1.0, 0.6), visorMat);
    visor.rotation.y = 0;
    helmet.add(visor);
    this.helmetVisor = visorMat;
    this.group.add(helmet);
  }

  private addMirrorGlass(): void {
    const glass = sharedMaterial('mirror-glass', '#b9c8d2', 0.1, 0.9);
    for (const side of [-1, 1]) {
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.055, 0.02), glass);
      mirror.position.set(side * 0.58, 0.86, 0.55);
      this.group.add(mirror);
    }
  }

  private addWheelRig(
    root: THREE.Group,
    front: boolean,
    x: number,
    z: number,
    width: number,
    radius: number,
    style: 'road' | 'open' | 'kart' = 'road',
  ): void {
    const tireMat = this.getMaterial('wheel');
    const metalMat = this.getMaterial('metal');
    const secondaryMat = this.getMaterial('secondary');
    const steer = new THREE.Group();
    steer.position.set(x, radius, z);
    steer.userData.wheelRig = true;
    root.add(steer);
    const spin = new THREE.Group();
    steer.add(spin);
    const side = x < 0 ? -1 : 1;
    const wheelKey = `${style}-${front ? 'f' : 'r'}-${radius.toFixed(3)}-${width.toFixed(3)}`;
    const tireGeo = sharedGeometry(`tire-${wheelKey}`, () => {
      const geo = new THREE.CylinderGeometry(radius, radius, width, 28, 1, false);
      geo.rotateZ(Math.PI / 2);
      return geo;
    });
    spin.add(new THREE.Mesh(tireGeo, tireMat));
    const rimSize = style === 'open' ? 0.66 : style === 'kart' ? 0.7 : 0.62;
    const rimGeo = sharedGeometry(`rim-${wheelKey}`, () => {
      const geo = new THREE.CylinderGeometry(radius * rimSize, radius * rimSize, width + 0.008, 20);
      geo.rotateZ(Math.PI / 2);
      return geo;
    });
    spin.add(new THREE.Mesh(rimGeo, metalMat));
    if (style === 'road' && !this.lowDetail) {
      // Dark spoke recess on the road rim so it reads as a wheel, not a hubcap.
      const recessGeo = sharedGeometry(`rim-recess-${wheelKey}`, () => {
        const geo = new THREE.CylinderGeometry(radius * 0.5, radius * 0.5, 0.012, 20);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      for (const facing of [-1, 1]) {
        const recess = new THREE.Mesh(recessGeo, this.getMaterial('carbon'));
        recess.position.x = facing * (width / 2 + 0.005);
        spin.add(recess);
      }
    }
    if (style === 'open') {
      // Centre-lock nut on the outboard face and a carbon brake duct inboard.
      const nutGeo = sharedGeometry(`centre-nut-${wheelKey}`, () => {
        const geo = new THREE.CylinderGeometry(radius * 0.15, radius * 0.19, 0.05, 10);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      const nut = new THREE.Mesh(nutGeo, metalMat);
      nut.position.x = side * (width / 2 + 0.024);
      spin.add(nut);
      const ductGeo = sharedGeometry(`brake-duct-${wheelKey}`, () => {
        const geo = new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, 0.026, 16);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      const duct = new THREE.Mesh(ductGeo, this.getMaterial('carbon'));
      duct.position.x = -side * (width / 2 + 0.012);
      spin.add(duct);
    }
    if (!this.lowDetail) {
      const sidewallMat = this.sidewallMaterial();
      const wallGeo = sharedGeometry(`wall-${wheelKey}`, () => new THREE.CircleGeometry(radius * 0.92, 32));
      for (const facing of [-1, 1]) {
        const wall = new THREE.Mesh(wallGeo, sidewallMat);
        wall.rotation.y = facing > 0 ? Math.PI / 2 : -Math.PI / 2;
        wall.position.x = facing * (width / 2 + 0.002);
        spin.add(wall);
      }
      const brakeMat = this.brakeDiscMaterial();
      const discGeo = sharedGeometry(`disc-${wheelKey}`, () => {
        const geo = new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, 0.026, 20);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      const disc = new THREE.Mesh(discGeo, brakeMat);
      steer.add(disc);
      if (style !== 'kart') {
        const caliper = new THREE.Mesh(sharedGeometry('caliper', () => new THREE.BoxGeometry(0.1, 0.12, 0.18)), secondaryMat);
        caliper.position.set(front ? 0.12 : -0.12, 0.12, 0);
        steer.add(caliper);
      }
    }
    this.wheels.push({ pivot: steer, spin, front, axis: 'x', radius });
  }

  /**
   * One lens material per light type for the whole car. Headlights, DRLs and
   * tail lamps each share a single instance, so a full grid adds two lit
   * programmes per car instead of a fresh material for every lamp.
   */
  private lightMaterial(kind: 'head' | 'drl' | 'tail' | 'marker'): THREE.MeshStandardMaterial {
    const cached = this.lightMaterials.get(kind);
    if (cached) return cached;
    const mat = new THREE.MeshStandardMaterial({
      color: kind === 'tail' ? '#ff1a1a' : kind === 'marker' ? '#7a3a00' : '#ffffff',
      emissive: new THREE.Color(
        kind === 'tail' ? '#ff0000' : kind === 'drl' ? '#cfe9ff' : kind === 'marker' ? '#ff8a1a' : '#bfe6ff',
      ),
      emissiveIntensity: kind === 'tail' ? 1.4 : kind === 'drl' ? 2.6 : kind === 'marker' ? 0.3 : 2.2,
      roughness: 0.22,
      metalness: 0.08,
    });
    this.lightMaterials.set(kind, mat);
    // The shared tail material is what the brake glow drives.
    if (kind === 'tail') this.brakeMaterials.push(mat);
    return mat;
  }

  /** Tyre sidewalls, compound rings and discs are shared by all four wheels. */
  private sidewallMaterial(): THREE.MeshStandardMaterial {
    if (this.sidewallMat) return this.sidewallMat;
    const rubber = rubberMaterial();
    const mat = new THREE.MeshStandardMaterial({
      map: sidewallTexture(this.config.livery.compound),
      bumpMap: rubber.bumpMap ?? null,
      bumpScale: 0.025,
      roughness: 0.78,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    this.sidewallMat = mat;
    this.ringMaterials.push(mat);
    return mat;
  }

  private compoundRingMaterial(): THREE.MeshStandardMaterial {
    if (this.compoundRingMat) return this.compoundRingMat;
    const compound = COMPOUNDS[this.config.livery.compound];
    const mat = new THREE.MeshStandardMaterial({
      color: compound.color,
      emissive: new THREE.Color(compound.color).multiplyScalar(0.16),
      roughness: 0.45,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    this.compoundRingMat = mat;
    this.ringMaterials.push(mat);
    return mat;
  }

  private brakeDiscMaterial(): THREE.MeshStandardMaterial {
    if (this.brakeDiscMat) return this.brakeDiscMat;
    const mat = new THREE.MeshStandardMaterial({
      color: '#3a1008',
      emissive: new THREE.Color('#ff4d00'),
      emissiveIntensity: 0.22,
      roughness: 0.42,
      metalness: 0.32,
    });
    this.brakeDiscMat = mat;
    this.brakeMaterials.push(mat);
    return mat;
  }

  /** Rear light bar wired into the brake glow, so it flares under braking. */
  private addTailBar(root: THREE.Group, width: number, height: number, y: number, z: number): void {
    const mat = this.lightMaterial('tail');
    const bar = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.045), mat);
    bar.position.set(0, y, z);
    root.add(bar);
  }

  /** Round projector lamp in a chrome bezel: a real headlight unit. */
  private addProjector(root: THREE.Group, x: number, y: number, z: number, size: number): void {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(size * 1.3, size * 1.3, 0.03, 16), this.getMaterial('metal'));
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(x, y, z);
    root.add(bezel);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(size, size, 0.04, 16), this.lightMaterial('head'));
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, y, z + 0.016);
    root.add(lens);
  }

  /** GT: road-car face, canards, door crease and a swan-neck wing. */
  private addGTDetails(root: THREE.Group): void {
    const accentMat = this.getMaterial('accent');
    const carbonMat = this.getMaterial('carbon');
    for (const side of [-1, 1]) {
      this.addProjector(root, side * 0.72, 0.77, 2.19, 0.06);
      this.addProjector(root, side * 0.5, 0.77, 2.19, 0.048);
      const drl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.024, 0.026), this.lightMaterial('drl'));
      drl.position.set(side * 0.62, 0.66, 2.19);
      root.add(drl);
      for (let i = 0; i < 3; i++) {
        const canard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.11), carbonMat);
        canard.position.set(side * 0.97, 0.46 + i * 0.055, 1.86 - i * 0.15);
        canard.rotation.z = side * 0.14;
        root.add(canard);
      }
      const crease = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.045, 2.3), accentMat);
      crease.position.set(side * 0.93, 0.62, -0.12);
      root.add(crease);
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.045, 1.9), carbonMat);
      skirt.position.set(side * 0.95, 0.25, -0.05);
      root.add(skirt);
      // Swan-neck arm rising from the deck to the wing plane.
      root.add(
        tubeBetween(
          new THREE.Vector3(side * 0.46, 0.86, -1.86),
          new THREE.Vector3(side * 0.46, 1.14, -2.05),
          0.032,
          carbonMat,
        ),
      );
    }
    this.addTailBar(root, 1.52, 0.07, 0.72, -2.21);
    const gurney = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.045, 0.028), carbonMat);
    gurney.position.set(0, 1.2, -2.21);
    root.add(gurney);
  }

  /** Prototype: endurance light strips, shark fin and a twin-element high wing. */
  private addPrototypeDetails(root: THREE.Group): void {
    const carbonMat = this.getMaterial('carbon');
    const accentMat = this.getMaterial('accent');
    const stripMat = this.lightMaterial('drl');
    for (const side of [-1, 1]) {
      for (const z of [1.78, 1.6]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.17, 0.03), stripMat);
        strip.position.set(side * 1.19, 0.67, z);
        root.add(strip);
      }
      // Vertical fence along the front fender crown.
      const fence = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.16, 1.2), accentMat);
      fence.position.set(side * 1.16, 0.76, 1.5);
      root.add(fence);
    }
    // Shark fin: the endurance silhouette cue.
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(1.2, 0);
    finShape.lineTo(0.2, 0.4);
    finShape.lineTo(0, 0.4);
    const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.024, bevelEnabled: false }), carbonMat);
    fin.rotation.y = Math.PI / 2;
    // Sits on the engine cover and stops at the wing: no overhang past the tail.
    fin.position.set(0.012, 1.0, -1.15);
    root.add(fin);
    // Second wing element under the main plane.
    const second = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.05, 0.34), carbonMat);
    second.position.set(0, 1.36, -2.02);
    second.rotation.x = -0.18;
    root.add(second);
    // Twin swan-neck pylons.
    for (const side of [-1, 1]) {
      root.add(
        tubeBetween(
          new THREE.Vector3(side * 0.36, 0.92, -1.86),
          new THREE.Vector3(side * 0.36, 1.5, -2.06),
          0.038,
          carbonMat,
        ),
      );
    }
    this.addTailBar(root, 1.56, 0.08, 0.78, -2.24);
  }

  /** Hypercar: louvred engine deck, side intakes and a narrow active wing. */
  private addHypercarDetails(root: THREE.Group): void {
    const carbonMat = this.getMaterial('carbon');
    const secondaryMat = this.getMaterial('secondary');
    const trimMat = this.getMaterial('metal');
    // Engine-deck louvres.
    for (let i = 0; i < 6; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.022, 0.1), carbonMat);
      slat.position.set(0, 0.985, -2.02 + i * 0.17);
      slat.rotation.x = 0.42;
      root.add(slat);
    }
    for (const side of [-1, 1]) {
      // Deep side intake with a dark mesh panel.
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.26, 0.62), carbonMat);
      intake.position.set(side * 1.0, 0.6, -0.28);
      root.add(intake);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.5), solidMaterial('#05070a', 0.9, 0.1));
      mesh.position.set(side * 1.04, 0.6, -0.28);
      root.add(mesh);
      // Y-shaped daytime running light.
      const armA = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.022, 0.026), this.lightMaterial('drl'));
      armA.position.set(side * 0.66, 0.74, 2.22);
      armA.rotation.z = side * -0.24;
      root.add(armA);
      const armB = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 0.026), this.lightMaterial('drl'));
      armB.position.set(side * 0.58, 0.68, 2.22);
      armB.rotation.z = side * 0.4;
      root.add(armB);
      // Single centre-pylon support per side of the active wing.
      root.add(
        tubeBetween(
          new THREE.Vector3(side * 0.28, 1.0, -2.0),
          new THREE.Vector3(side * 0.28, 1.24, -2.08),
          0.03,
          trimMat,
        ),
      );
    }
    const centrePylon = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.12), secondaryMat);
    centrePylon.position.set(0, 1.1, -2.04);
    root.add(centrePylon);
    this.addTailBar(root, 1.58, 0.06, 0.7, -2.13);
  }

  /** Stock: square lamps, chrome grille, side exhausts and a deck spoiler. */
  private addStockDetails(root: THREE.Group): void {
    const chromeMat = this.getMaterial('metal');
    const carbonMat = this.getMaterial('carbon');
    // Chrome grille surround with a dark mesh insert.
    const surround = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.26, 0.04), chromeMat);
    surround.position.set(0, 0.54, 2.26);
    root.add(surround);
    const insert = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.18, 0.03), solidMaterial('#08090b', 0.92, 0.05));
    insert.position.set(0, 0.54, 2.28);
    root.add(insert);
    for (const side of [-1, 1]) {
      // Two square sealed-beam lamps per side, stock-car style.
      for (const dx of [0.16, 0.42]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.03), this.lightMaterial('head'));
        lamp.position.set(side * dx, 0.76, 2.27);
        root.add(lamp);
      }
      // Side-exit exhausts.
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 12), chromeMat);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(side * 0.98, 0.36, -0.5);
      root.add(pipe);
    }
    this.addTailBar(root, 1.56, 0.11, 0.74, -2.22);
    // Rear bumper under the light bar.
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.16, 0.12), carbonMat);
    bumper.position.set(0, 0.44, -2.2);
    root.add(bumper);
  }

  /** Kart: front fairing with a number panel, wide rear bumper and deflector. */
  private addKartDetails(root: THREE.Group): void {
    const accentMat = this.getMaterial('accent');
    const carbonMat = this.getMaterial('carbon');
    const secondaryMat = this.getMaterial('secondary');
    // Front fairing panel.
    const fairing = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.3, 0.12, 3, 0.04), accentMat);
    fairing.position.set(0, 0.36, 1.04);
    fairing.rotation.x = -0.18;
    root.add(fairing);
    // Wide rear bumper bar.
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.1, 0.1), carbonMat);
    bumper.position.set(0, 0.3, -1.02);
    root.add(bumper);
    for (const side of [-1, 1]) {
      const stay = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.3), carbonMat);
      stay.position.set(side * 0.44, 0.3, -0.92);
      root.add(stay);
    }
    // Rear deflector: a kart's only real "wing".
    const deflector = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.03, 0.22), secondaryMat);
    deflector.position.set(0, 0.4, -1.0);
    deflector.rotation.x = -0.32;
    root.add(deflector);
  }

  private buildGT(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const glassMat = glassMaterial('gt', '#101820', 0.16, 0.65, 0.88);

    // Wide, low GT3 silhouette with a proper roof and fenders.
    const floor = new THREE.Mesh(new RoundedBoxGeometry(1.86, 0.16, 4.35, 3, 0.07), carbonMat);
    floor.position.set(0, 0.22, -0.05);
    root.add(floor);
    const shell = new THREE.Mesh(taperedBoxGeometry(1.8, 1.54, 0.68, 0.5, 3.95), bodyMat);
    shell.position.set(0, 0.63, 0.02);
    root.add(shell);
    // Long front-engine hood, cabin pushed back: the GT signature.
    const hood = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.2, 1.5, 3, 0.08), bodyMat);
    hood.position.set(0, 0.91, 1.16);
    root.add(hood);
    const cabin = new THREE.Mesh(taperedBoxGeometry(1.46, 1.2, 0.68, 0.52, 1.45), bodyMat);
    cabin.position.set(0, 1.15, -0.62);
    root.add(cabin);
    const roof = new THREE.Mesh(new RoundedBoxGeometry(1.28, 0.1, 0.95, 3, 0.05), bodyMat);
    roof.position.set(0, 1.48, -0.66);
    root.add(roof);

    const windscreen = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.34, 0.05), glassMat);
    windscreen.position.set(0, 1.29, 0.34);
    windscreen.rotation.x = -0.34;
    root.add(windscreen);
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.3, 1.02), glassMat);
      window.position.set(side * 0.73, 1.29, -0.3);
      root.add(window);
      const fender = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.34, 1.12, 3, 0.1), bodyMat);
      fender.position.set(side * 0.87, 0.69, 1.35);
      root.add(fender);
      const rearFender = fender.clone();
      rearFender.position.z = -1.35;
      root.add(rearFender);
    }

    // Aero and lights.
    const splitter = new THREE.Mesh(new RoundedBoxGeometry(1.96, 0.06, 0.5, 2, 0.03), carbonMat);
    splitter.position.set(0, 0.22, 2.13);
    root.add(splitter);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.2, 0.06), carbonMat);
    grille.position.set(0, 0.58, 2.16);
    root.add(grille);
    for (const side of [-1, 1]) {
      const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), this.lightMaterial('head'));
      headlight.position.set(side * 0.55, 0.77, 2.17);
      root.add(headlight);
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.09, 0.08, 2, 0.02), accentMat);
      mirror.position.set(side * 0.8, 1.0, 0.34);
      root.add(mirror);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 0.05), this.lightMaterial('tail'));
    tail.position.set(0, 0.72, -2.18);
    root.add(tail);
    const rearWing = new THREE.Group();
    rearWing.position.set(0, 1.15, -2.02);
    root.add(rearWing);
    const rearPlane = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.055, 0.42), accentMat);
    rearWing.add(rearPlane);
    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.46, 0.5), secondaryMat);
      plate.position.set(side * 0.91, -0.02, 0.02);
      rearWing.add(plate);
    }
    for (const side of [-1, 1]) {
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.1), carbonMat);
      support.position.set(side * 0.45, -0.22, -2.0);
      root.add(support);
    }
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.24, 0.48), carbonMat);
    diffuser.position.set(0, 0.24, -2.18);
    root.add(diffuser);

    this.addWheelRig(root, true, -0.86, 1.42, 0.3, 0.34);
    this.addWheelRig(root, true, 0.86, 1.42, 0.3, 0.34);
    this.addWheelRig(root, false, -0.88, -1.4, 0.34, 0.35);
    this.addWheelRig(root, false, 0.88, -1.4, 0.34, 0.35);
    this.addGTDetails(root);
    this.addHelmet(0, 1.2, -0.3);
  }

  private buildHypercar(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const glassMat = glassMaterial('hypercar', '#0a1118', 0.12, 0.8, 0.9);

    // Wide, low road-based hypercar with a cab-forward canopy.
    const floor = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.11, 4.5, 3, 0.055), carbonMat);
    floor.position.set(0, 0.2, -0.03);
    root.add(floor);
    const shell = new THREE.Mesh(taperedBoxGeometry(1.94, 1.6, 0.58, 0.4, 4.18), bodyMat);
    shell.position.set(0, 0.55, 0.03);
    root.add(shell);
    const nose = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.22, 1.1, 3, 0.07), bodyMat);
    nose.position.set(0, 0.68, 1.55);
    root.add(nose);
    const hood = new THREE.Mesh(new RoundedBoxGeometry(1.52, 0.16, 1.0, 3, 0.06), bodyMat);
    hood.position.set(0, 0.84, 0.88);
    root.add(hood);

    const cabin = new THREE.Mesh(taperedBoxGeometry(1.34, 1.08, 0.68, 0.38, 1.72), bodyMat);
    cabin.position.set(0, 1.08, -0.22);
    root.add(cabin);
    const roof = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.1, 1.18, 3, 0.05), bodyMat);
    roof.position.set(0, 1.4, -0.28);
    root.add(roof);
    const windscreen = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.34, 0.045), glassMat);
    windscreen.position.set(0, 1.23, 0.58);
    windscreen.rotation.x = -0.5;
    root.add(windscreen);
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.28, 0.86), glassMat);
      window.position.set(side * 0.65, 1.17, -0.24);
      root.add(window);
      const fender = new THREE.Mesh(new RoundedBoxGeometry(0.46, 0.3, 1.18, 3, 0.1), bodyMat);
      fender.position.set(side * 0.94, 0.56, 1.5);
      root.add(fender);
      const rearFender = fender.clone();
      rearFender.position.z = -1.48;
      root.add(rearFender);
      const sideIntake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.7), carbonMat);
      sideIntake.position.set(side * 0.97, 0.63, 0.02);
      root.add(sideIntake);
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.19, 0.08, 0.08, 2, 0.02), accentMat);
      mirror.position.set(side * 0.7, 1.07, 0.34);
      root.add(mirror);
    }
    const roofScoop = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.12, 0.62, 3, 0.04), carbonMat);
    roofScoop.position.set(0, 1.47, -0.66);
    root.add(roofScoop);

    const splitter = new THREE.Mesh(new RoundedBoxGeometry(2.06, 0.05, 0.52, 2, 0.02), carbonMat);
    splitter.position.set(0, 0.2, 2.18);
    root.add(splitter);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.15, 0.035), carbonMat);
    grille.position.set(0, 0.5, 2.19);
    root.add(grille);
    for (const side of [-1, 1]) {
      const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.09, 0.035), this.lightMaterial('head'));
      headlight.position.set(side * 0.55, 0.7, 2.2);
      root.add(headlight);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.075, 0.035), this.lightMaterial('tail'));
    tail.position.set(0, 0.7, -2.12);
    root.add(tail);

    const rearWing = new THREE.Group();
    rearWing.position.set(0, 1.23, -2.0);
    root.add(rearWing);
    const rearPlane = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.46), accentMat);
    rearWing.add(rearPlane);
    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.42, 0.56), secondaryMat);
      plate.position.set(side * 0.76, -0.02, 0.02);
      rearWing.add(plate);
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.6, 0.1), carbonMat);
      support.position.set(side * 0.5, -0.28, 0.02);
      rearWing.add(support);
    }
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.22, 0.52), carbonMat);
    diffuser.position.set(0, 0.22, -2.13);
    root.add(diffuser);

    this.addHypercarDetails(root);
    this.addWheelRig(root, true, -0.91, 1.48, 0.31, 0.35);
    this.addWheelRig(root, true, 0.91, 1.48, 0.31, 0.35);
    this.addWheelRig(root, false, -0.93, -1.46, 0.35, 0.36);
    this.addWheelRig(root, false, 0.93, -1.46, 0.35, 0.36);
    this.addHelmet(0, 1.17, -0.24);
  }

  private buildStock(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const glassMat = glassMaterial('stock', '#0d151b', 0.2, 0.6, 0.9);

    // Long, tall sedan silhouette with a short deck and a big rear wing.
    const floor = new THREE.Mesh(new RoundedBoxGeometry(1.92, 0.14, 4.68, 3, 0.06), carbonMat);
    floor.position.set(0, 0.25, -0.02);
    root.add(floor);
    const shell = new THREE.Mesh(taperedBoxGeometry(1.88, 1.68, 0.84, 0.62, 4.36), bodyMat);
    shell.position.set(0, 0.69, 0.04);
    root.add(shell);
    const hood = new THREE.Mesh(new RoundedBoxGeometry(1.56, 0.24, 1.28, 3, 0.06), bodyMat);
    hood.position.set(0, 0.98, 1.38);
    root.add(hood);
    const deck = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.2, 0.92, 3, 0.06), bodyMat);
    deck.position.set(0, 0.98, -1.55);
    root.add(deck);

    const cabin = new THREE.Mesh(taperedBoxGeometry(1.62, 1.52, 0.92, 0.78, 1.9), bodyMat);
    cabin.position.set(0, 1.22, -0.18);
    root.add(cabin);
    const roof = new THREE.Mesh(new RoundedBoxGeometry(1.38, 0.1, 1.54, 3, 0.04), bodyMat);
    roof.position.set(0, 1.73, -0.26);
    root.add(roof);
    const windscreen = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.4, 0.045), glassMat);
    windscreen.position.set(0, 1.48, 0.72);
    windscreen.rotation.x = -0.4;
    root.add(windscreen);
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.34, 0.045), glassMat);
    rearGlass.position.set(0, 1.49, -1.08);
    rearGlass.rotation.x = 0.48;
    root.add(rearGlass);
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.34, 1.28), glassMat);
      window.position.set(side * 0.8, 1.43, -0.26);
      root.add(window);
      const fender = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.38, 1.16, 3, 0.08), bodyMat);
      fender.position.set(side * 0.9, 0.72, 1.5);
      root.add(fender);
      const rearFender = fender.clone();
      rearFender.position.z = -1.5;
      root.add(rearFender);
    }

    const splitter = new THREE.Mesh(new RoundedBoxGeometry(2.02, 0.07, 0.5, 2, 0.025), carbonMat);
    splitter.position.set(0, 0.23, 2.24);
    root.add(splitter);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.05), carbonMat);
    grille.position.set(0, 0.54, 2.25);
    root.add(grille);
    for (const side of [-1, 1]) {
      const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.05), this.lightMaterial('head'));
      headlight.position.set(side * 0.56, 0.74, 2.26);
      root.add(headlight);
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.09, 0.08, 2, 0.02), accentMat);
      mirror.position.set(side * 0.82, 1.16, 0.35);
      root.add(mirror);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 0.05), this.lightMaterial('tail'));
    tail.position.set(0, 0.75, -2.2);
    root.add(tail);

    // A deck-mounted spoiler instead of a wing on endplates: the silhouette cue
    // that separates the stock car from the GT.
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 0.42), accentMat);
    spoiler.position.set(0, 1.62, -2.02);
    spoiler.rotation.x = -0.5;
    root.add(spoiler);
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.1), carbonMat);
      post.position.set(side * 0.5, 1.47, -2.05);
      root.add(post);
      const fence = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.4), secondaryMat);
      fence.position.set(side * 0.86, 1.6, -2.02);
      fence.rotation.x = -0.5;
      root.add(fence);
    }
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 0.48), carbonMat);
    diffuser.position.set(0, 0.27, -2.18);
    root.add(diffuser);

    this.addStockDetails(root);
    this.addWheelRig(root, true, -0.88, 1.52, 0.34, 0.37);
    this.addWheelRig(root, true, 0.88, 1.52, 0.34, 0.37);
    this.addWheelRig(root, false, -0.9, -1.5, 0.38, 0.38);
    this.addWheelRig(root, false, 0.9, -1.5, 0.38, 0.38);
    this.addHelmet(0, 1.5, -0.26);
  }

  /** Ford F-150-style full-size pickup: crew cab, long bed, big grille. */
  private buildTruck(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const metalMat = this.getMaterial('metal');
    const glassMat = glassMaterial('truck', '#0d151b', 0.18, 0.5, 0.88);

    // Chassis, lower body and a long flat hood.
    const frame = new THREE.Mesh(new RoundedBoxGeometry(1.9, 0.2, 5.55, 2, 0.05), carbonMat);
    frame.position.set(0, 0.5, 0);
    root.add(frame);
    const lower = new THREE.Mesh(new RoundedBoxGeometry(2.04, 0.62, 5.4, 3, 0.12), bodyMat);
    lower.position.set(0, 0.8, 0);
    root.add(lower);
    const hood = new THREE.Mesh(new RoundedBoxGeometry(1.92, 0.24, 1.55, 3, 0.07), bodyMat);
    hood.position.set(0, 1.1, 1.8);
    root.add(hood);
    const nose = new THREE.Mesh(taperedBoxGeometry(1.98, 1.86, 0.5, 0.34, 0.62), bodyMat);
    nose.position.set(0, 1.02, 2.62);
    root.add(nose);

    // Front fascia: dark grille with chrome bars, headlights and bumper.
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.36, 0.05), carbonMat);
    grille.position.set(0, 0.96, 2.9);
    root.add(grille);
    for (let bar = 0; bar < 3; bar++) {
      const chrome = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.04, 0.035), metalMat);
      chrome.position.set(0, 0.84 + bar * 0.12, 2.925);
      root.add(chrome);
    }
    for (const side of [-1, 1]) {
      const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.17, 0.05), this.lightMaterial('head'));
      headlight.position.set(side * 0.74, 1.08, 2.9);
      root.add(headlight);
      const fog = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.04), this.lightMaterial('drl'));
      fog.position.set(side * 0.76, 0.68, 2.93);
      root.add(fog);
    }
    const frontBumper = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.2, 0.2, 2, 0.04), metalMat);
    frontBumper.position.set(0, 0.6, 2.94);
    root.add(frontBumper);

    // Crew cab with a near-vertical screen and a flat roof.
    const cab = new THREE.Mesh(taperedBoxGeometry(1.96, 2.0, 0.9, 0.84, 2.15), bodyMat);
    cab.position.set(0, 1.6, 0.35);
    root.add(cab);
    const roof = new THREE.Mesh(new RoundedBoxGeometry(1.92, 0.09, 1.98, 3, 0.04), bodyMat);
    roof.position.set(0, 2.06, 0.3);
    root.add(roof);
    const windscreen = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.52, 0.045), glassMat);
    windscreen.position.set(0, 1.76, 1.39);
    windscreen.rotation.x = -0.34;
    root.add(windscreen);
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 1.66), glassMat);
      window.position.set(side * 0.995, 1.77, 0.25);
      root.add(window);
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 0.07), secondaryMat);
      pillar.position.set(side * 1.0, 1.76, -0.42);
      root.add(pillar);
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.15, 0.1, 2, 0.03), bodyMat);
      mirror.position.set(side * 1.12, 1.63, 1.18);
      root.add(mirror);
      root.add(
        tubeBetween(
          new THREE.Vector3(side * 1.0, 1.56, 1.2),
          new THREE.Vector3(side * 1.12, 1.6, 1.18),
          0.022,
          carbonMat,
        ),
      );
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.26), accentMat);
      handle.position.set(side * 1.025, 1.34, 0.42);
      root.add(handle);
      const rearHandle = handle.clone();
      rearHandle.position.z = -0.55;
      root.add(rearHandle);
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 1.9), metalMat);
      step.position.set(side * 1.02, 0.55, 0.05);
      root.add(step);
    }
    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.42, 0.045), glassMat);
    rearGlass.position.set(0, 1.76, -0.79);
    rearGlass.rotation.x = 0.22;
    root.add(rearGlass);

    // Long bed with tall sides, dark liner and tailgate.
    const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.08, 2.02), carbonMat);
    bedFloor.position.set(0, 1.02, -1.78);
    root.add(bedFloor);
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.5, 2.04, 2, 0.04), bodyMat);
      wall.position.set(side * 0.96, 1.3, -1.78);
      root.add(wall);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 2.06), accentMat);
      rail.position.set(side * 0.99, 1.57, -1.78);
      root.add(rail);
    }
    const bedFront = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.5, 0.09), bodyMat);
    bedFront.position.set(0, 1.3, -0.75);
    root.add(bedFront);
    const tailgate = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.5, 0.09), bodyMat);
    tailgate.position.set(0, 1.3, -2.8);
    root.add(tailgate);
    const tailgateTrim = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 0.02), metalMat);
    tailgateTrim.position.set(0, 1.32, -2.855);
    root.add(tailgateTrim);
    for (const side of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.05), this.lightMaterial('tail'));
      tail.position.set(side * 0.82, 1.18, -2.85);
      root.add(tail);
    }
    const rearBumper = new THREE.Mesh(new RoundedBoxGeometry(2.1, 0.2, 0.2, 2, 0.04), metalMat);
    rearBumper.position.set(0, 0.6, -2.94);
    root.add(rearBumper);
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10), metalMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(0.62, 0.46, -2.92);
    root.add(exhaust);

    // Fender flares and the four big pickup wheels.
    for (const side of [-1, 1]) {
      for (const z of [1.85, -1.85]) {
        const flare = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.24, 1.16, 3, 0.06), secondaryMat);
        flare.position.set(side * 1.01, 0.98, z);
        root.add(flare);
      }
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.7), accentMat);
      badge.position.set(side * 1.03, 1.05, 0.95);
      root.add(badge);
    }
    this.addWheelRig(root, true, -0.92, 1.85, 0.36, 0.42);
    this.addWheelRig(root, true, 0.92, 1.85, 0.36, 0.42);
    this.addWheelRig(root, false, -0.92, -1.85, 0.36, 0.42);
    this.addWheelRig(root, false, 0.92, -1.85, 0.36, 0.42);
  }

  private buildKart(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const carbonMat = this.getMaterial('carbon');
    const secondaryMat = this.getMaterial('secondary');
    const chromeMat = this.getMaterial('metal');

    const pan = new THREE.Mesh(new RoundedBoxGeometry(0.82, 0.05, 1.55, 2, 0.02), carbonMat);
    pan.position.set(0, 0.18, -0.02);
    root.add(pan);
    const nose = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.16, 0.5, 3, 0.06), bodyMat);
    nose.position.set(0, 0.28, 0.85);
    root.add(nose);
    // A kart seat is a dark bucket, not a painted box: in the accent colour it
    // read as a white fridge sitting on the pan.
    const seat = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.46, 0.36, 3, 0.09), carbonMat);
    seat.position.set(0, 0.44, -0.28);
    seat.rotation.x = -0.16;
    root.add(seat);
    // The driver: without one the kart looked parked and empty. A carbon torso
    // disappeared into the carbon seat, leaving the helmet floating, so the
    // suit carries the livery's second colour and gets arms to the wheel.
    const torso = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.44, 0.26, 3, 0.07), secondaryMat);
    torso.position.set(0, 0.72, -0.24);
    torso.rotation.x = -0.12;
    root.add(torso);
    for (const side of [-1, 1]) {
      root.add(
        tubeBetween(
          new THREE.Vector3(side * 0.16, 0.84, -0.16),
          new THREE.Vector3(side * 0.1, 0.74, 0.31),
          0.035,
          secondaryMat,
        ),
      );
    }
    for (const side of [-1, 1]) {
      const pod = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.2, 0.82, 3, 0.05), bodyMat);
      pod.position.set(side * 0.44, 0.28, -0.06);
      root.add(pod);
    }

    // Exposed tube frame.
    for (const side of [-1, 1]) {
      root.add(tubeBetween(new THREE.Vector3(side * 0.48, 0.22, -0.78), new THREE.Vector3(side * 0.48, 0.22, 0.72), 0.025, chromeMat));
      root.add(tubeBetween(new THREE.Vector3(side * 0.48, 0.22, 0.72), new THREE.Vector3(side * 0.25, 0.32, 1.02), 0.023, chromeMat));
      root.add(tubeBetween(new THREE.Vector3(side * 0.48, 0.22, -0.78), new THREE.Vector3(side * 0.2, 0.42, -0.9), 0.023, chromeMat));
    }
    root.add(tubeBetween(new THREE.Vector3(-0.48, 0.22, 0.72), new THREE.Vector3(0.48, 0.22, 0.72), 0.023, chromeMat));
    root.add(tubeBetween(new THREE.Vector3(-0.48, 0.22, -0.78), new THREE.Vector3(0.48, 0.22, -0.78), 0.023, chromeMat));
    const bumper = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 6, 20, Math.PI), chromeMat);
    bumper.rotation.x = Math.PI / 2;
    bumper.position.set(0, 0.25, 0.92);
    root.add(bumper);

    const engine = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.36), secondaryMat);
    engine.position.set(0, 0.43, -0.66);
    root.add(engine);
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 10), chromeMat);
    cylinder.rotation.z = Math.PI / 2;
    cylinder.position.set(0, 0.52, -0.7);
    root.add(cylinder);
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 10), chromeMat);
    exhaust.rotation.x = Math.PI / 2;
    exhaust.position.set(0.12, 0.3, -0.95);
    root.add(exhaust);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.025, 8, 28), carbonMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(0, 0.72, 0.35);
    root.add(wheel);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 8), chromeMat);
    column.position.set(0, 0.56, 0.45);
    column.rotation.x = 0.5;
    root.add(column);

    this.addKartDetails(root);
    this.addWheelRig(root, true, -0.6, 0.74, 0.12, 0.14);
    this.addWheelRig(root, true, 0.6, 0.74, 0.12, 0.14);
    this.addWheelRig(root, false, -0.62, -0.76, 0.17, 0.15);
    this.addWheelRig(root, false, 0.62, -0.76, 0.17, 0.15);
    this.addHelmet(0, 0.99, -0.26);
  }

  private buildPrototype(): void {
    this.usingGlb = false;
    this.modelScale = 1;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const glassMat = glassMaterial('prototype', '#0b141d', 0.12, 0.72, 0.9);
    const headlightMat = this.lightMaterial('head');
    const tailMat = this.lightMaterial('tail');

    // Low, wide endurance-prototype body with a closed canopy.
    const floor = new THREE.Mesh(new RoundedBoxGeometry(1.96, 0.12, 4.72, 3, 0.06), carbonMat);
    floor.position.set(0, 0.2, -0.02);
    root.add(floor);
    const shell = new THREE.Mesh(taperedBoxGeometry(1.78, 1.92, 0.58, 0.42, 4.42), bodyMat);
    shell.position.set(0, 0.53, 0);
    root.add(shell);
    const nose = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.23, 1.28, 3, 0.08), bodyMat);
    nose.position.set(0, 0.66, 1.6);
    root.add(nose);
    const deck = new THREE.Mesh(taperedBoxGeometry(1.42, 1.18, 0.28, 0.34, 1.82), bodyMat);
    deck.position.set(0, 0.84, -1.0);
    root.add(deck);

    for (const side of [-1, 1]) {
      const frontFender = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.31, 1.3, 3, 0.1), bodyMat);
      frontFender.position.set(side * 0.99, 0.7, 1.5);
      root.add(frontFender);
      const rearFender = new THREE.Mesh(new RoundedBoxGeometry(0.47, 0.34, 1.38, 3, 0.11), bodyMat);
      rearFender.position.set(side * 1.0, 0.68, -1.5);
      root.add(rearFender);
      const sidepod = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.33, 1.62, 3, 0.08), secondaryMat);
      sidepod.position.set(side * 0.94, 0.47, 0.02);
      root.add(sidepod);
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.19, 0.52), carbonMat);
      intake.position.set(side * 1.04, 0.53, 0.34);
      root.add(intake);
      const divePlane = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.035, 0.5, 2, 0.015), accentMat);
      divePlane.position.set(side * 0.93, 0.3, 2.1);
      root.add(divePlane);
    }

    const cabin = new THREE.Mesh(taperedBoxGeometry(1.28, 1.02, 0.66, 0.44, 1.5), bodyMat);
    cabin.position.set(0, 1.17, -0.18);
    root.add(cabin);
    const roof = new THREE.Mesh(new RoundedBoxGeometry(1.03, 0.11, 1.03, 3, 0.045), bodyMat);
    roof.position.set(0, 1.55, -0.28);
    root.add(roof);
    const windscreen = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.38, 0.045), glassMat);
    windscreen.position.set(0, 1.37, 0.52);
    windscreen.rotation.x = -0.55;
    root.add(windscreen);
    for (const side of [-1, 1]) {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.31, 0.86), glassMat);
      window.position.set(side * 0.635, 1.3, -0.16);
      root.add(window);
    }
    const scoop = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.2, 0.55, 3, 0.05), carbonMat);
    scoop.position.set(0, 1.66, -0.55);
    root.add(scoop);

    const splitter = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.055, 0.58, 2, 0.025), carbonMat);
    splitter.position.set(0, 0.23, 2.24);
    root.add(splitter);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.16, 0.045), carbonMat);
    grille.position.set(0, 0.56, 2.2);
    root.add(grille);
    for (const side of [-1, 1]) {
      const headlight = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.045), headlightMat);
      headlight.position.set(side * 0.56, 0.76, 2.21);
      root.add(headlight);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.09, 0.045), tailMat);
    tail.position.set(0, 0.76, -2.22);
    root.add(tail);

    const rearWing = new THREE.Group();
    rearWing.position.set(0, 1.52, -2.08);
    root.add(rearWing);
    const rearPlane = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.055, 0.46), accentMat);
    rearWing.add(rearPlane);
    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.55, 0.62), secondaryMat);
      plate.position.set(side * 0.98, -0.02, 0.03);
      rearWing.add(plate);
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.55, 0.1), carbonMat);
      support.position.set(side * 0.48, 0.95, -2.03);
      root.add(support);
    }
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.24, 0.54), carbonMat);
    diffuser.position.set(0, 0.27, -2.2);
    root.add(diffuser);

    this.addPrototypeDetails(root);
    this.addWheelRig(root, true, -0.9, 1.52, 0.33, 0.35);
    this.addWheelRig(root, true, 0.9, 1.52, 0.33, 0.35);
    this.addWheelRig(root, false, -0.94, -1.5, 0.34, 0.36);
    this.addWheelRig(root, false, 0.94, -1.5, 0.34, 0.36);
  }

  private buildProcedural(): void {
    this.usingGlb = false;
    this.mergeAfterBuild = true;
    const root = new THREE.Group();
    this.modelRoot = root;
    this.group.add(root);

    const bodyMat = this.getMaterial('body');
    const accentMat = this.getMaterial('accent');
    const secondaryMat = this.getMaterial('secondary');
    const carbonMat = this.getMaterial('carbon');
    const titaniumMat = this.getMaterial('titanium');
    const tireMat = this.getMaterial('wheel');
    const metalMat = this.getMaterial('metal');

    // Floor and plank.
    const floor = new THREE.Mesh(new RoundedBoxGeometry(1.64, 0.055, 4.55, 2, 0.025), carbonMat);
    floor.position.set(0, 0.14, -0.15);
    root.add(floor);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.014, 3.4), solidMaterial('#2a2118', 0.9, 0));
    plank.position.set(0, 0.105, -0.25);
    root.add(plank);

    // Monocoque, nose and engine cover.
    const chassis = new THREE.Mesh(taperedBoxGeometry(0.82, 0.52, 0.64, 0.48, 2.25), bodyMat);
    chassis.position.set(0, 0.5, 0.05);
    root.add(chassis);
    const nose = new THREE.Mesh(taperedBoxGeometry(0.48, 0.17, 0.34, 0.15, 1.95), bodyMat);
    nose.position.set(0, 0.4, 1.68);
    root.add(nose);
    const noseTip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 12), accentMat);
    noseTip.rotation.x = Math.PI / 2;
    noseTip.position.set(0, 0.4, 2.72);
    root.add(noseTip);
    const cover = new THREE.Mesh(taperedBoxGeometry(0.2, 0.56, 0.16, 0.72, 1.85), bodyMat);
    cover.position.set(0, 0.55, -1.5);
    root.add(capCover(cover));
    const airbox = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.32, 0.62, 3, 0.09), secondaryMat);
    airbox.position.set(0, 1.0, -0.22);
    root.add(airbox);
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.05), solidMaterial('#050607', 0.9, 0));
    intake.position.set(0, 1.04, 0.09);
    root.add(intake);

    // Shark fin.
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(1.05, 0);
    finShape.lineTo(0.16, 0.42);
    finShape.lineTo(0, 0.42);
    const fin = new THREE.Mesh(new THREE.ExtrudeGeometry(finShape, { depth: 0.022, bevelEnabled: false }), bodyMat);
    fin.rotation.y = Math.PI / 2;
    fin.position.set(0.011, 0.94, -2.3);
    root.add(fin);

    // Sidepods with undercut and inlets.
    for (const side of [-1, 1]) {
      const pod = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.4, 1.94, 3, 0.13), bodyMat);
      pod.position.set(side * 0.62, 0.4, -0.5);
      pod.scale.set(1, 1, 1);
      root.add(pod);
      const undercut = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.28, 1.25, 2, 0.1), carbonMat);
      undercut.position.set(side * 0.44, 0.27, -0.42);
      root.add(undercut);
      const inlet = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.05), solidMaterial('#060708', 0.95, 0));
      inlet.position.set(side * 0.62, 0.46, 0.48);
      root.add(inlet);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.1, 1.6), accentMat);
      stripe.position.set(side * 0.88, 0.36, -0.5);
      root.add(stripe);
      // Floor-edge fences and bargeboards channel air around the sidepod.
      const fence = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.09, 1.45), carbonMat);
      fence.position.set(side * 0.82, 0.2, 0.05);
      root.add(fence);
      const bargeboard = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.2, 0.38), carbonMat);
      bargeboard.position.set(side * 0.72, 0.28, 0.72);
      bargeboard.rotation.z = side * -0.18;
      root.add(bargeboard);
      // Cooling louvres along the top of each sidepod.
      for (let k = 0; k < 5; k++) {
        const louvre = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.018, 0.075), carbonMat);
        louvre.position.set(side * 0.62, 0.61 - k * 0.008, -1.08 + k * 0.13);
        louvre.rotation.x = -0.22;
        root.add(louvre);
      }
    }

    // Cockpit opening, rain light, exhaust.
    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.7), solidMaterial('#060708', 0.95, 0));
    cockpit.position.set(0, 0.83, 0.36);
    root.add(cockpit);
    const rainLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.08, 0.035),
      new THREE.MeshStandardMaterial({ color: '#ff1010', emissive: '#ff0000', emissiveIntensity: 2.4 }),
    );
    rainLight.position.set(0, 0.5, -2.62);
    root.add(rainLight);
    // Twin exhaust outlets in the diffuser, open at the rear.
    for (const side of [-1, 1]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.05, 0.24, 12, 1, true), metalMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(side * 0.09, 0.55, -2.56);
      root.add(pipe);
      const bore = new THREE.Mesh(new THREE.CircleGeometry(0.036, 12), solidMaterial('#040404', 0.95, 0));
      bore.position.set(side * 0.09, 0.55, -2.682);
      bore.rotation.y = Math.PI;
      root.add(bore);
    }

    // Halo: titanium ring and centre pillar.
    const haloCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.46, 0.9, 0.72),
      new THREE.Vector3(-0.48, 1.02, 0.32),
      new THREE.Vector3(-0.3, 1.06, 0.02),
      new THREE.Vector3(0, 1.055, -0.08),
      new THREE.Vector3(0.3, 1.06, 0.02),
      new THREE.Vector3(0.48, 1.02, 0.32),
      new THREE.Vector3(0.46, 0.9, 0.72),
    ]);
    const halo = new THREE.Mesh(new THREE.TubeGeometry(haloCurve, 48, 0.036, 10, false), titaniumMat);
    root.add(halo);
    const haloPillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.09), titaniumMat);
    haloPillar.position.set(0, 0.96, 0.66);
    haloPillar.rotation.x = 0.55;
    root.add(haloPillar);
    for (const side of [-1, 1]) {
      const haloMount = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.075, 0.1), titaniumMat);
      haloMount.position.set(side * 0.43, 0.865, 0.62);
      root.add(haloMount);
    }
    this.addHelmet(0, 0.94, 0.27);

    // Mirrors.
    for (const side of [-1, 1]) {
      const mirror = new THREE.Mesh(new RoundedBoxGeometry(0.17, 0.08, 0.05, 2, 0.02), accentMat);
      mirror.position.set(side * 0.56, 0.86, 0.42);
      root.add(mirror);
      const stalk = tubeBetween(
        new THREE.Vector3(side * 0.44, 0.76, 0.42),
        new THREE.Vector3(side * 0.53, 0.84, 0.42),
        0.012,
        carbonMat,
      );
      root.add(stalk);
    }

    // Front wing: multi-element, aero package changes chord and angles.
    const pkg = this.config.livery.aero;
    const frontChord = pkg === 'low-drag' ? 0.38 : pkg === 'balanced' ? 0.5 : 0.58;
    const frontSpan = pkg === 'low-drag' ? 2.0 : pkg === 'balanced' ? 1.9 : 1.8;
    const flapAngles = pkg === 'low-drag' ? [0.05, 0.12, 0.18] : pkg === 'balanced' ? [0.12, 0.22, 0.3] : [0.2, 0.34, 0.44];
    const frontWing = new THREE.Group();
    frontWing.position.set(0, 0.16, 2.48);
    root.add(frontWing);
    this.frontWingNode = frontWing;

    const mainPlane = new THREE.Mesh(new THREE.BoxGeometry(frontSpan, 0.028, frontChord), accentMat);
    mainPlane.position.y = 0;
    frontWing.add(mainPlane);
    for (let i = 0; i < 3; i++) {
      const flap = new THREE.Mesh(
        new THREE.BoxGeometry(frontSpan * (0.98 - i * 0.035), 0.022, frontChord * (0.42 - i * 0.06)),
        i === 0 ? secondaryMat : accentMat,
      );
      flap.position.set(0, 0.035 + i * 0.032, -frontChord * 0.25 - i * 0.06);
      flap.rotation.x = -flapAngles[i];
      frontWing.add(flap);
    }
    for (const side of [-1, 1]) {
      const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.37, frontChord * 1.35), accentMat);
      endplate.position.set(side * frontSpan * 0.5, 0.12, -frontChord * 0.15);
      endplate.userData.side = side;
      frontWing.add(endplate);
      this.endplates.push(endplate);
      for (let i = 0; i < 2; i++) {
        const vane = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.12), carbonMat);
        vane.position.set(side * (frontSpan * 0.5 + 0.05), 0.2 + i * 0.06, -frontChord * 0.1 + i * 0.18);
        vane.rotation.z = side * (0.32 + i * 0.16);
        frontWing.add(vane);
      }
    }
    const pylons = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.3, 0.32), carbonMat);
    pylons.position.set(0, 0.12, 2.18);
    root.add(pylons);

    // Rear wing + DRS flap.
    const rearWing = new THREE.Group();
    rearWing.position.set(0, 1.02, -2.5);
    root.add(rearWing);
    this.rearWingNode = rearWing;
    const rearSpan = pkg === 'high-downforce' ? 1.1 : 1.02;
    const rearChord = pkg === 'high-downforce' ? 0.42 : pkg === 'low-drag' ? 0.3 : 0.35;
    const rearMain = new THREE.Mesh(new THREE.BoxGeometry(rearSpan, 0.03, rearChord), accentMat);
    rearMain.position.z = 0;
    rearWing.add(rearMain);
    for (const side of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.62, rearChord * 1.6), secondaryMat);
      plate.position.set(side * rearSpan * 0.5, -0.12, -0.02);
      rearWing.add(plate);
      const numberPlate = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.3, 0.36), accentMat);
      numberPlate.position.set(side * (rearSpan * 0.5 + 0.016), -0.02, 0.02);
      rearWing.add(numberPlate);
    }
    const flapPivot = new THREE.Group();
    flapPivot.position.set(0, 0.06, 0.12);
    rearWing.add(flapPivot);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(rearSpan * 0.95, 0.022, rearChord * 0.62), accentMat);
    flap.position.set(0, 0, -rearChord * 0.31);
    flapPivot.add(flap);
    this.drsFlap = flapPivot;
    const beamWing = new THREE.Mesh(new THREE.BoxGeometry(rearSpan * 0.8, 0.025, 0.2), carbonMat);
    beamWing.position.set(0, -0.42, 0.02);
    rearWing.add(beamWing);
    const swan = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.55, 0.14), carbonMat);
    swan.position.set(0, -0.3, 0.06);
    rearWing.add(swan);

    // Wheels, brakes, suspension.
    const wheelPos: Array<[boolean, number, number]> = [
      [true, -0.78, 1.62],
      [true, 0.78, 1.62],
      [false, -0.8, -1.72],
      [false, 0.8, -1.72],
    ];
    for (const [front, x, z] of wheelPos) {
      const steer = new THREE.Group();
      steer.position.set(x, 0.36, z);
      root.add(steer);
      const spin = new THREE.Group();
      steer.add(spin);
      const width = front ? 0.33 : 0.4;
      const tireGeo = new THREE.CylinderGeometry(0.36, 0.36, width, 32, 1, false);
      tireGeo.rotateZ(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      spin.add(tire);
      const rimGeo = new THREE.CylinderGeometry(0.225, 0.225, width + 0.008, 24);
      rimGeo.rotateZ(Math.PI / 2);
      const rim = new THREE.Mesh(rimGeo, metalMat);
      spin.add(rim);
      const nutGeo = sharedGeometry(`f1-centre-nut-${width}`, () => {
        const geo = new THREE.CylinderGeometry(0.055, 0.072, 0.05, 10);
        geo.rotateZ(Math.PI / 2);
        return geo;
      });
      const nut = new THREE.Mesh(nutGeo, metalMat);
      nut.position.x = Math.sign(x) * (width / 2 + 0.022);
      spin.add(nut);
      if (!this.lowDetail) {
        const duct = new THREE.Mesh(
          sharedGeometry('f1-brake-duct', () => {
            const geo = new THREE.CylinderGeometry(0.19, 0.19, 0.025, 16);
            geo.rotateZ(Math.PI / 2);
            return geo;
          }),
          carbonMat,
        );
        duct.position.x = -Math.sign(x) * (width / 2 + 0.012);
        spin.add(duct);
        const sidewallMat = new THREE.MeshStandardMaterial({
          map: sidewallTexture(this.config.livery.compound),
          roughness: 0.7,
          metalness: 0.05,
          side: THREE.DoubleSide,
        });
        this.ringMaterials.push(sidewallMat);
        for (const side of [-1, 1]) {
          const wall = new THREE.Mesh(new THREE.CircleGeometry(0.33, 40), sidewallMat);
          wall.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
          wall.position.x = side * (width / 2 + 0.002);
          spin.add(wall);
        }
        const brakeMat = new THREE.MeshStandardMaterial({
          color: '#411208',
          emissive: new THREE.Color('#ff4d00'),
          emissiveIntensity: 0.25,
          roughness: 0.4,
          metalness: 0.35,
        });
        this.brakeMaterials.push(brakeMat);
        const discGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.026, 24);
        discGeo.rotateZ(Math.PI / 2);
        const disc = new THREE.Mesh(discGeo, brakeMat);
        disc.position.x = front ? -width * 0.08 : width * 0.08;
        steer.add(disc);
        const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.18), secondaryMat);
        caliper.position.set(front ? 0.12 : -0.12, 0.12, 0);
        steer.add(caliper);
      }

      this.wheels.push({ pivot: steer, spin, front, axis: 'x', radius: 0.36 });

      // Suspension wishbones and the pushrod up to the chassis.
      for (const dz of [-0.35, 0.32]) {
        const inner = new THREE.Vector3(x * 0.35, 0.24, z + dz * 0.6);
        const outer = new THREE.Vector3(x, 0.36, z + dz * 0.45);
        root.add(tubeBetween(inner, outer, 0.016, carbonMat));
      }
      root.add(
        tubeBetween(
          new THREE.Vector3(x, 0.45, z + (front ? 0.1 : -0.1)),
          new THREE.Vector3(x * 0.34, 0.64, z),
          0.015,
          carbonMat,
        ),
      );
    }

    // Front camera pods.
    for (const side of [-1, 1]) {
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.12), secondaryMat);
      cam.position.set(side * 0.2, 1.17, -0.35);
      root.add(cam);
    }

    // Diffuser.
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 0.5), carbonMat);
    diffuser.position.set(0, 0.16, -2.3);
    diffuser.rotation.x = -0.28;
    root.add(diffuser);

    // Floor and wing fasteners: the small hardware that makes the shell read as
    // engineered metal instead of a smooth toy.
    const boltGeo = sharedGeometry('f1-floor-bolt', () => new THREE.CylinderGeometry(0.016, 0.019, 0.014, 6));
    for (const side of [-1, 1]) {
      for (let k = 0; k < 7; k++) {
        const bolt = new THREE.Mesh(boltGeo, metalMat);
        bolt.position.set(side * 0.77, 0.172, 1.52 - k * 0.62);
        root.add(bolt);
      }
      for (let k = 0; k < 2; k++) {
        const bolt = new THREE.Mesh(boltGeo, metalMat);
        bolt.position.set(side * (frontSpan * 0.5), 0.31, 2.38 + k * 0.16);
        root.add(bolt);
      }
    }

    // Number plate on the engine cover side (canvas texture added later).
    this.modelScale = 1;
  }

  /**
   * Collapse static body meshes by material. The wheels, DRS flap and damage
   * endplates stay separate because they animate; everything else becomes a
   * handful of draw calls instead of dozens per car.
   */
  private mergeStaticBody(): void {
    if (!this.modelRoot || !this.mergeAfterBuild) return;
    const root = this.modelRoot;
    root.updateMatrixWorld(true);
    const protectedNodes = new Set<THREE.Object3D>();
    for (const w of this.wheels) protectedNodes.add(w.pivot);
    if (this.frontWingNode) protectedNodes.add(this.frontWingNode);
    if (this.rearWingNode) protectedNodes.add(this.rearWingNode);
    if (this.drsFlap) protectedNodes.add(this.drsFlap);
    const isProtected = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur && cur !== root) {
        if (protectedNodes.has(cur)) return true;
        cur = cur.parent;
      }
      return false;
    };
    const rootInv = root.matrixWorld.clone().invert();
    const groups = new Map<THREE.Material, THREE.Mesh[]>();
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || isProtected(mesh) || mesh.userData.noMerge) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      if (mats.length !== 1) return;
      const list = groups.get(mats[0]) ?? [];
      list.push(mesh);
      groups.set(mats[0], list);
    });
    const mergeable = [...groups.entries()].filter(([, meshes]) => meshes.length >= 2);
    const classKey = this.config.carClass;
    const cachedShapes = SHARED_BODY_SHAPES.get(classKey);
    // Only reuse when the class builds exactly the same number of shape groups,
    // otherwise a cached shape could be paired with the wrong material.
    const reuseShapes = cachedShapes && cachedShapes.length === mergeable.length ? cachedShapes : null;
    const builtShapes: THREE.BufferGeometry[] = [];
    mergeable.forEach(([material, meshes], index) => {
      const shared = reuseShapes ? reuseShapes[index] : null;
      if (shared) {
        for (const mesh of meshes) mesh.parent?.remove(mesh);
        const mesh = new THREE.Mesh(shared, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        root.add(mesh);
        builtShapes.push(shared);
        return;
      }
      const geos: THREE.BufferGeometry[] = [];
      for (const mesh of meshes) {
        mesh.updateMatrixWorld(true);
        const rel = new THREE.Matrix4().multiplyMatrices(rootInv, mesh.matrixWorld);
        const cloned = mesh.geometry.clone().applyMatrix4(rel);
        geos.push(cloned.index ? cloned.toNonIndexed() : cloned);
      }
      try {
        const merged = mergeGeometries(geos, false);
        if (merged) {
          for (const mesh of meshes) mesh.parent?.remove(mesh);
          const mesh = new THREE.Mesh(merged, material);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          root.add(mesh);
          builtShapes.push(merged);
          return;
        }
      } catch {
        // Keep the original meshes if a material has mismatched attributes.
      } finally {
        for (const geo of geos) geo.dispose();
      }
    });
    if (!reuseShapes && builtShapes.length === mergeable.length) {
      SHARED_BODY_SHAPES.set(classKey, builtShapes);
    }
  }

  private addNumberDecals(): void {
    // The scans have their own bodywork; the decal positions below are authored
    // for the procedural shells and would float in mid-air on a model car.
    if (!this.modelRoot || this.usingModel) return;
    const category = CAR_CLASSES[this.config.carClass].category;
    this.group.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(this.modelRoot);
    const height = bounds.max.y - bounds.min.y;
    const noseTex = createNumberTexture(this.config.livery.number, this.config.livery.accent, null);
    const tagTex = createNumberTexture(this.config.livery.number, this.config.livery.accent, this.config.livery.tag);

    const ray = new THREE.Raycaster();
    const origin = new THREE.Vector3();

    const surfaceY = (x: number, z: number, fallback: number): number => {
      origin.set(x, bounds.max.y + 4, z);
      ray.set(origin, new THREE.Vector3(0, -1, 0));
      ray.far = 12;
      const hits = ray.intersectObject(this.modelRoot as THREE.Object3D, true);
      return hits.length ? hits[0].point.y : fallback;
    };

    if (category === 'gt' || category === 'prototype') {
      // Roof roundel, plus one door roundel per flank. The door decal is
      // raycast sideways at a few heights and takes the widest hit, so it sits
      // on the real body flank of every closed-wheel blueprint.
      const roofY = surfaceY(0, -0.24, bounds.max.y);
      const roof = this.createDecal(tagTex, 0.58, 0.58);
      roof.position.set(0, roofY + 0.018, -0.24);
      roof.rotation.x = -Math.PI / 2;
      this.group.add(roof);
      for (const side of [-1, 1]) {
        let bestX = 0;
        let bestY = bounds.min.y + height * 0.34;
        for (const fraction of [0.26, 0.32, 0.4]) {
          const y = bounds.min.y + height * fraction;
          origin.set(side * 8, y, 0.08);
          ray.set(origin, new THREE.Vector3(-side, 0, 0));
          ray.far = 16;
          const hits = ray.intersectObject(this.modelRoot as THREE.Object3D, true);
          if (hits.length && Math.abs(hits[0].point.x) > bestX) {
            bestX = Math.abs(hits[0].point.x);
            bestY = y;
          }
        }
        const door = this.createDecal(noseTex, 0.46, 0.46);
        door.position.set(side * (bestX > 0.1 ? bestX + 0.012 : bounds.max.x * 0.92), bestY, 0.08);
        door.rotation.y = side * Math.PI / 2;
        this.group.add(door);
      }
      return;
    }
    if (category === 'kart') {
      const nose = this.createDecal(tagTex, 0.3, 0.3);
      nose.position.set(0, 0.365, 1.108);
      nose.rotation.x = -0.18;
      this.group.add(nose);
      return;
    }

    const noseZ = bounds.max.z - 0.95;
    const engineZ = bounds.min.z + 1.55;
    const engineTex = tagTex;

    if (DRIVER_NUMBER_ON_NOSE) {
      const nose = this.createDecal(noseTex, 0.62, 0.62);
      nose.position.set(0, surfaceY(0, noseZ, bounds.min.y + height * 0.45) + 0.012, noseZ);
      nose.rotation.x = -Math.PI / 2 + 0.035;
      this.group.add(nose);
    }
    const engine = this.createDecal(engineTex, 0.7, 0.7);
    engine.position.set(0, surfaceY(0, engineZ, bounds.min.y + height * 0.8) + 0.014, engineZ);
    engine.rotation.x = -Math.PI / 2 + 0.02;
    this.group.add(engine);

    // Tag repeated on both rear-wing endplates, readable from the side. The
    // fore-aft and vertical centre come from the wing bounds, so it suits any
    // wing span the keyword blueprint asks for.
    const wingBox = this.rearWingNode ? new THREE.Box3().setFromObject(this.rearWingNode) : null;
    for (const side of [-1, 1]) {
      const decal = this.createDecal(tagTex, 0.36, 0.36);
      if (wingBox) {
        const maxX = Math.max(Math.abs(wingBox.min.x), Math.abs(wingBox.max.x));
        decal.position.set(side * (maxX + 0.014), (wingBox.min.y + wingBox.max.y) / 2, (wingBox.min.z + wingBox.max.z) / 2);
      } else {
        decal.position.set(side * 0.56, bounds.min.y + height * 0.74, bounds.min.z + 0.55);
      }
      decal.rotation.y = side * Math.PI / 2;
      this.group.add(decal);
    }
  }

  private createDecal(
    texture: THREE.Texture,
    width: number,
    height: number,
  ): THREE.Mesh {
    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      roughness: 0.35,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    mesh.renderOrder = 3;
    return mesh;
  }

  private updateLiveryBounds(): void {
    if (!this.modelRoot) return;
    const box = new THREE.Box3().setFromObject(this.modelRoot);
    this.uniforms.uMin.value.copy(box.min);
    this.uniforms.uSize.value.subVectors(box.max, box.min);
    this.group.updateMatrixWorld(true);
    this.uniforms.uCarInv.value.copy(this.group.matrixWorld).invert();
  }

  setCompound(compound: CompoundId): void {
    const color = new THREE.Color(COMPOUNDS[compound].color);
    for (const mat of this.ringMaterials) {
      if ('color' in mat) (mat as THREE.MeshStandardMaterial).color.copy(color);
      if ('emissive' in mat) {
        (mat as THREE.MeshStandardMaterial).emissive.copy(color).multiplyScalar(0.12);
      }
    }
  }

  update(dt: number, state: CarVisualState): void {
    const speed = state.speed;
    // Roll at the rate the car's own tyres would: a kart's 0.15 m wheels turned
    // as if they were 0.36 m ones, and the scanned cars keep their measured radii.
    this.wheelSpin += (speed * dt) / this.spinRadius;
    const sinPitch = Math.sin(state.pitch ?? 0);
    const sinRoll = Math.sin(state.roll ?? 0);
    for (const w of this.wheels) {
      if (w.front) w.pivot.rotation.y = state.steer * 0.9;
      if (w.axis === 'x') w.spin.rotation.x = this.wheelSpin;
      else w.spin.rotation.z = this.wheelSpin;
      const rest = this.wheelRest.get(w);
      if (rest) {
        // Lift the tilt gives this wheel's position, cancelled so the tyre stays
        // on the road while the body dives and leans over it.
        const lift = -rest.offsetZ * sinPitch + rest.offsetX * sinRoll;
        w.pivot.position.y = rest.baseY - lift / (rest.scaleY || 1);
      }
    }

    const target = state.drs ? this.drsMax : 0;
    this.drsCurrent += (target - this.drsCurrent) * Math.min(1, dt * 12);
    if (this.drsFlap) {
      if (this.usingGlb) {
        // The scanned wing is a single assembly; rotate it around its span axis
        // as an active-aero element.
        this.drsFlap.rotation.x = -this.drsCurrent * 0.28;
      } else {
        this.drsFlap.rotation.x = -this.drsCurrent;
      }
    }

    const glow = 0.15 + Math.min(1, state.brake) * 2.6;
    for (const mat of this.brakeMaterials) {
      mat.emissiveIntensity = glow;
    }

    if (state.damage) {
      const wingSum = state.damage.wingFL + state.damage.wingFR;
      if (this.endplates.length >= 2) {
        this.endplates[0].visible = state.damage.wingFL > 0.3;
        this.endplates[1].visible = state.damage.wingFR > 0.3;
      }
      if (this.frontWingNode) {
        this.frontWingNode.visible = wingSum > 0.15;
        this.frontWingNode.scale.x = 0.88 + 0.12 * Math.min(1, wingSum / 2);
        this.frontWingNode.rotation.z = (1 - state.damage.wingFL) * 0.06 - (1 - state.damage.wingFR) * 0.06;
      }
    }

    this.group.updateMatrixWorld();
    this.uniforms.uCarInv.value.copy(this.group.matrixWorld).invert();
  }

  /** Switch the livery on a live car (garage turntable). */
  setConfig(config: CarConfig): void {
    this.uniforms.uPrimary.value.set(config.livery.primary);
    this.uniforms.uSecondary.value.set(config.livery.secondary);
    this.uniforms.uAccent.value.set(config.livery.accent);
    this.uniforms.uPattern.value = ['classic', 'fade', 'chevron', 'halftone', 'minimal'].indexOf(config.livery.pattern);
    this.uniforms.uFinish.value = config.livery.finish === 'carbon' ? 2 : config.livery.finish === 'matte' ? 1 : 0;
    this.setCompound(config.livery.compound);
    if (this.helmetVisor) this.helmetVisor.color.set(config.livery.visorTint);
  }

  get isGlb(): boolean {
    return this.usingGlb;
  }
}

// Small helper to keep the long procedural chain readable.
function capCover(mesh: THREE.Mesh): THREE.Mesh {
  mesh.castShadow = true;
  return mesh;
}
