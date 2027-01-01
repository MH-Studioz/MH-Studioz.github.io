import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAR_CLASSES, type CarConfig } from '../garage/carConfig';
import { COMPOUNDS, type CompoundId } from '../physics/tyres';
import { createCarbonWeaveTexture, createNumberTexture, createRubberBumpTexture, createSidewallTexture } from '../garage/liveryTextures';
import { CAR_KEYWORD_SPECS } from './carKeywords';
import { forgeCar, type ExhaustOutlet, type ForgeContext } from './carForge';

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
}

interface LiveryUniforms {
  uCarInv: { value: THREE.Matrix4 };
  uMin: { value: THREE.Vector3 };
  uSize: { value: THREE.Vector3 };
  uPrimary: { value: THREE.Color };
  uSecondary: { value: THREE.Color };
  uAccent: { value: THREE.Color };
  uPattern: { value: number };
  uFinish: { value: number };
}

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
vec3 ln = normalize(vLiveryNrm);
// 0 on the bonnet, roof and deck; 1 on a flank. Patterns choose their axis
// from this: px barely changes across a flat side, and py is constant on a
// roof, so a pattern that reads on one surface disappears on the other.
float side = clamp(abs(ln.x) / max(0.15, abs(ln.x) + abs(ln.y)), 0.0, 1.0);
vec3 livery = uPrimary;
if (uPattern < 0.5) {
  // Classic stripes: narrow twin secondary stripes with an accent pinstripe
  // on the inside edge. They run along the deck and continue as a band along
  // both flanks, so the pattern reads from the front, the side and the top.
  // The deck stripes stay close to the centre line: wide enough to read from
  // the chase camera, narrow enough to leave the base colour on the shoulders.
  float topStripe = smoothstep(0.13, 0.155, px) * (1.0 - smoothstep(0.235, 0.26, px));
  float topLine = smoothstep(0.09, 0.103, px) * (1.0 - smoothstep(0.117, 0.13, px));
  float sideStripe = smoothstep(0.42, 0.46, py) * (1.0 - smoothstep(0.60, 0.64, py));
  float sideLine = smoothstep(0.655, 0.67, py) * (1.0 - smoothstep(0.695, 0.71, py));
  livery = mix(livery, uSecondary, mix(topStripe, sideStripe, side) * 0.96);
  livery = mix(livery, uAccent, mix(topLine, sideLine, side) * 0.92);
  livery = mix(livery, uSecondary, (1.0 - smoothstep(0.0, 0.16, py)) * 0.35);
} else if (uPattern < 1.5) {
  // Fade: the nose starts in the primary colour and blends through the
  // secondary colour into an accent tail, with a soft accent sheen on the roof.
  livery = mix(uPrimary, uSecondary, (1.0 - smoothstep(0.25, 0.80, pz)) * 0.92);
  livery = mix(livery, uAccent, (1.0 - smoothstep(0.0, 0.26, pz)) * 0.55);
  livery = mix(livery, uAccent, smoothstep(0.82, 0.98, py) * 0.18);
} else if (uPattern < 2.5) {
  // Chevron: diagonal accent and secondary bands. px turns them into V shapes
  // over the deck, and py tilts them on the flanks.
  float band = fract(pz * 5.2 + px * 1.15 + py * 0.9);
  float accentBand = smoothstep(0.0, 0.05, band) * (1.0 - smoothstep(0.09, 0.15, band));
  float secondaryBand = smoothstep(0.24, 0.30, band) * (1.0 - smoothstep(0.46, 0.52, band));
  livery = mix(livery, uSecondary, secondaryBand * 0.92);
  livery = mix(livery, uAccent, accentBand * 0.86);
  livery = mix(livery, uSecondary, (1.0 - py) * 0.25);
} else if (uPattern < 3.5) {
  // Halftone: dots of primary over a secondary-to-accent wash. The dot grid
  // switches axis on the flanks so the pattern shows from the side as well.
  livery = mix(uSecondary, uAccent, smoothstep(0.1, 0.95, pz) * 0.42);
  float gridX = mix(px * 12.0, py * 15.0, side);
  vec2 grid = vec2(gridX, pz * 27.0);
  float dots = smoothstep(0.36, 0.20, length(fract(grid) - 0.5));
  livery = mix(livery, uPrimary, dots * 0.82);
  livery = mix(livery, uAccent, smoothstep(0.86, 0.98, py) * (1.0 - dots) * 0.16);
} else {
  // Minimal: secondary lower body, primary upper body and an accent belt line,
  // plus one thin accent stripe down the centre of the deck.
  livery = mix(uSecondary, uPrimary, smoothstep(0.44, 0.48, py));
  float belt = 1.0 - smoothstep(0.010, 0.022, abs(py - 0.505));
  livery = mix(livery, uAccent, belt * 0.94);
  float deckStripe = (1.0 - smoothstep(0.025, 0.055, px)) * smoothstep(0.55, 0.75, abs(ln.y));
  livery = mix(livery, uAccent, deckStripe * 0.85);
}
livery *= 1.0 - step(1.5, uFinish) * 0.36;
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
    shader.uniforms.uPrimary = uniforms.uPrimary;
    shader.uniforms.uSecondary = uniforms.uSecondary;
    shader.uniforms.uAccent = uniforms.uAccent;
    shader.uniforms.uPattern = uniforms.uPattern;
    shader.uniforms.uFinish = uniforms.uFinish;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${LIVERY_VERTEX}`)
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>\nmat4 liveryM = uCarInv * modelMatrix;\nvLiveryPos = (liveryM * vec4(transformed, 1.0)).xyz;\nvLiveryNrm = mat3(liveryM) * objectNormal;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${LIVERY_FRAGMENT}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${LIVERY_BODY}`);
  };
  mat.customProgramCacheKey = () => 'apex-gp-livery-v9';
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

/** A car of any class, forged in code from its keyword blueprint. */
export class CarVisual {
  readonly group = new THREE.Group();
  readonly config: CarConfig;
  readonly wheels: WheelRig[] = [];
  readonly brakeMaterials: THREE.MeshStandardMaterial[] = [];
  readonly ringMaterials: THREE.MeshStandardMaterial[] = [];
  readonly endplates: THREE.Object3D[] = [];
  readonly exhausts: ExhaustOutlet[] = [];

  private uniforms: LiveryUniforms;
  private readonly wheelRest = new Map<WheelRig, WheelRest>();
  private modelRoot: THREE.Group | null = null;
  private drsFlap: THREE.Object3D | null = null;
  private drsCurrent = 0;
  private drsMax = Math.PI * (65 / 180);
  private wheelSpin = 0;
  /** Radius the tyres roll on, averaged over the four wheels (metres). */
  private spinRadius = 0.36;
  private frontWingNode: THREE.Object3D | null = null;
  private rearWingNode: THREE.Object3D | null = null;
  private helmetVisor: THREE.MeshStandardMaterial | null = null;
  private readonly lowDetail: boolean;
  /** One material per body role for this car, shared by every panel using it. */
  private readonly roleMaterials = new Map<string, THREE.Material>();
  /** One lens material per light type, shared by every lamp on this car. */
  private readonly lightMaterials = new Map<'head' | 'drl' | 'tail' | 'marker', THREE.MeshStandardMaterial>();
  private sidewallMat: THREE.MeshStandardMaterial | null = null;
  private brakeDiscMat: THREE.MeshStandardMaterial | null = null;

  constructor(config: CarConfig, lowDetail = false) {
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
    for (const outlet of result.exhausts) this.exhausts.push(outlet);
  }

  /** World-space nozzle pose for one exhaust, after the body pose is applied. */
  exhaustPose(index: number, position: THREE.Vector3, direction: THREE.Vector3): void {
    this.group.updateMatrixWorld();
    const outlet = this.exhausts[index];
    if (outlet) {
      position.set(outlet.x, outlet.y, outlet.z).applyMatrix4(this.group.matrixWorld);
      direction.set(outlet.dx, outlet.dy, outlet.dz).transformDirection(this.group.matrixWorld);
      return;
    }
    // Safety net if a new blueprint forgets to register a tailpipe.
    position.set(0, 0.42, -2.1).applyMatrix4(this.group.matrixWorld);
    direction.set(0, 0, -1).transformDirection(this.group.matrixWorld);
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

  /**
   * Collapse static body meshes by material. The wheels, DRS flap and damage
   * endplates stay separate because they animate; everything else becomes a
   * handful of draw calls instead of dozens per car.
   */
  private mergeStaticBody(): void {
    if (!this.modelRoot) return;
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
    if (!this.modelRoot) return;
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
    // as if they were 0.36 m ones.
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
        w.pivot.position.y = rest.baseY - lift;
      }
    }

    const target = state.drs ? this.drsMax : 0;
    this.drsCurrent += (target - this.drsCurrent) * Math.min(1, dt * 12);
    if (this.drsFlap) this.drsFlap.rotation.x = -this.drsCurrent;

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

}

