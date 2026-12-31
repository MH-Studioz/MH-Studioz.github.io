import type { CarClass } from '../garage/carConfig';

/**
 * Keyword blueprints for every car class. The forge reads these keywords and
 * numbers to build each model in code: no uploaded scans, no shared GLB files.
 * Add or remove a keyword (for example `halo` or `shark-fin`) and the matching
 * part appears or disappears on that class.
 */
export type CarBlueprint = 'open-wheel' | 'coupe' | 'hypercar' | 'prototype' | 'hatch' | 'sedan' | 'pickup' | 'kart';

export interface WheelBlueprint {
  frontZ: number;
  rearZ: number;
  x: number;
  frontRadius: number;
  rearRadius: number;
  frontWidth: number;
  rearWidth: number;
  style: 'open' | 'road' | 'kart';
}

export interface OpenWheelBlueprint {
  length: number;
  floorHalf: number;
  cockpitTop: number;
  engineTop: number;
  tailTop: number;
  noseTipTop: number;
  airboxTop: number;
  airboxZ: number;
  helmetY: number;
  helmetZ: number;
  sidepod: {
    x: number;
    frontZ: number;
    rearZ: number;
    halfWidth: number;
    bottom: number;
    top: number;
  };
  frontWing: { elements: number; span: number; chord: number; y: number; z: number };
  rearWing: { span: number; chord: number; y: number; z: number; endplateH: number; endplateD: number };
}

export interface KeywordCarSpec {
  id: CarClass;
  label: string;
  blueprint: CarBlueprint;
  keywords: string[];
  wheel: WheelBlueprint;
  open?: OpenWheelBlueprint;
}

export const CAR_KEYWORD_SPECS: Record<CarClass, KeywordCarSpec> = {
  hybrid: {
    id: 'hybrid',
    label: 'GP Hybrid',
    blueprint: 'open-wheel',
    keywords: [
      'open-wheel',
      'halo',
      'airbox',
      'three-element-front-wing',
      'swan-neck-rear-wing',
      'drs-flap',
      'shark-fin',
      'sidepod-undercut',
      'cooling-louvres',
      'floor-fences',
      'camera-pods',
      'twin-exhaust',
    ],
    wheel: { frontZ: 1.62, rearZ: -1.72, x: 0.81, frontRadius: 0.36, rearRadius: 0.36, frontWidth: 0.33, rearWidth: 0.4, style: 'open' },
    open: {
      length: 5.55,
      floorHalf: 0.78,
      cockpitTop: 0.82,
      engineTop: 0.95,
      tailTop: 0.54,
      noseTipTop: 0.34,
      airboxTop: 1.07,
      airboxZ: -0.22,
      helmetY: 0.94,
      helmetZ: 0.26,
      sidepod: { x: 0.63, frontZ: 0.56, rearZ: -1.1, halfWidth: 0.25, bottom: 0.2, top: 0.58 },
      frontWing: { elements: 3, span: 1.9, chord: 0.5, y: 0.16, z: 2.48 },
      rearWing: { span: 1.02, chord: 0.35, y: 1.04, z: -2.52, endplateH: 0.62, endplateD: 0.5 },
    },
  },
  v10: {
    id: 'v10',
    label: 'GP V10',
    blueprint: 'open-wheel',
    keywords: [
      'open-wheel',
      'low-nose',
      'slim-sidepods',
      'low-rear-wing',
      'three-element-front-wing',
      'twin-exhaust',
      'roll-hoop-intakes',
      'floor-fences',
      'no-halo',
    ],
    wheel: { frontZ: 1.6, rearZ: -1.68, x: 0.8, frontRadius: 0.36, rearRadius: 0.36, frontWidth: 0.34, rearWidth: 0.42, style: 'open' },
    open: {
      length: 5.35,
      floorHalf: 0.76,
      cockpitTop: 0.78,
      engineTop: 0.9,
      tailTop: 0.48,
      noseTipTop: 0.32,
      airboxTop: 0.95,
      airboxZ: -0.26,
      helmetY: 0.9,
      helmetZ: 0.22,
      sidepod: { x: 0.58, frontZ: 0.5, rearZ: -1.0, halfWidth: 0.21, bottom: 0.19, top: 0.5 },
      frontWing: { elements: 3, span: 1.88, chord: 0.46, y: 0.15, z: 2.38 },
      rearWing: { span: 0.95, chord: 0.32, y: 0.93, z: -2.43, endplateH: 0.5, endplateD: 0.42 },
    },
  },
  junior: {
    id: 'junior',
    label: 'GP Junior',
    blueprint: 'open-wheel',
    keywords: [
      'open-wheel',
      'compact',
      'halo',
      'airbox',
      'two-element-front-wing',
      'single-plane-rear-wing',
      'round-nose',
      'twin-exhaust',
    ],
    wheel: { frontZ: 1.35, rearZ: -1.45, x: 0.73, frontRadius: 0.33, rearRadius: 0.33, frontWidth: 0.28, rearWidth: 0.34, style: 'open' },
    open: {
      length: 4.6,
      floorHalf: 0.66,
      cockpitTop: 0.72,
      engineTop: 0.82,
      tailTop: 0.42,
      noseTipTop: 0.3,
      airboxTop: 0.9,
      airboxZ: -0.16,
      helmetY: 0.84,
      helmetZ: 0.2,
      sidepod: { x: 0.53, frontZ: 0.42, rearZ: -0.86, halfWidth: 0.2, bottom: 0.18, top: 0.48 },
      frontWing: { elements: 2, span: 1.62, chord: 0.38, y: 0.14, z: 2.04 },
      rearWing: { span: 0.9, chord: 0.3, y: 0.88, z: -2.06, endplateH: 0.5, endplateD: 0.4 },
    },
  },
  gt: {
    id: 'gt',
    label: 'GP GT',
    blueprint: 'coupe',
    keywords: [
      'closed-wheel',
      'long-hood',
      'fastback',
      'wide-fenders',
      'quad-headlights',
      'front-splitter',
      'canards',
      'swan-neck-rear-wing',
      'side-exit-exhaust',
      'hood-vents',
      'rear-diffuser',
    ],
    wheel: { frontZ: 1.42, rearZ: -1.4, x: 0.88, frontRadius: 0.34, rearRadius: 0.35, frontWidth: 0.3, rearWidth: 0.34, style: 'road' },
  },
  prototype: {
    id: 'prototype',
    label: 'GP Prototype',
    blueprint: 'prototype',
    keywords: [
      'closed-wheel',
      'closed-canopy',
      'low-nose',
      'shark-fin',
      'roof-scoop',
      'twin-element-high-wing',
      'louvred-fenders',
      'endurance-light-strips',
      'dive-planes',
      'side-intakes',
      'centre-exhaust',
    ],
    wheel: { frontZ: 1.52, rearZ: -1.5, x: 0.92, frontRadius: 0.35, rearRadius: 0.36, frontWidth: 0.33, rearWidth: 0.35, style: 'road' },
  },
  hypercar: {
    id: 'hypercar',
    label: 'GP Hypercar',
    blueprint: 'hypercar',
    keywords: [
      'closed-wheel',
      'cab-forward',
      'teardrop-canopy',
      'roof-scoop',
      'louvred-deck',
      'active-rear-wing',
      'deep-side-intakes',
      'y-shaped-drl',
      'hood-vents',
      'wide-haunches',
      'centre-exhaust',
      'diffuser-fins',
    ],
    wheel: { frontZ: 1.48, rearZ: -1.46, x: 0.92, frontRadius: 0.35, rearRadius: 0.36, frontWidth: 0.31, rearWidth: 0.35, style: 'road' },
  },
  stock: {
    id: 'stock',
    label: 'GP Stock',
    blueprint: 'sedan',
    keywords: [
      'closed-wheel',
      'full-size-sedan',
      'long-hood',
      'short-deck',
      'upright-cabin',
      'deck-spoiler',
      'chrome-grille',
      'square-headlights',
      'side-exit-exhaust',
      'hood-pins',
      'rear-diffuser',
    ],
    wheel: { frontZ: 1.52, rearZ: -1.5, x: 0.9, frontRadius: 0.37, rearRadius: 0.38, frontWidth: 0.34, rearWidth: 0.38, style: 'road' },
  },
  truck: {
    id: 'truck',
    label: 'GP Truck',
    blueprint: 'pickup',
    keywords: [
      'pickup',
      'crew-cab',
      'long-bed',
      'tall-chrome-grille',
      'chrome-bumpers',
      'hood-bulge',
      'flared-arches',
      'side-steps',
      'towing-mirrors',
      'bed-rails',
      'tailgate',
      'trailer-hitch',
    ],
    wheel: { frontZ: 1.85, rearZ: -1.85, x: 0.93, frontRadius: 0.42, rearRadius: 0.42, frontWidth: 0.36, rearWidth: 0.36, style: 'road' },
  },
  rally: {
    id: 'rally',
    label: 'GP Rally',
    blueprint: 'hatch',
    keywords: [
      'closed-wheel',
      'hatchback',
      'wedge-nose',
      'widebody-fenders',
      'big-hatch-wing',
      'roof-scoop',
      'hood-vents',
      'rally-light-pod',
      'mudflaps',
      'side-exit-exhaust',
      'rear-diffuser',
    ],
    wheel: { frontZ: 1.32, rearZ: -1.32, x: 0.82, frontRadius: 0.34, rearRadius: 0.34, frontWidth: 0.24, rearWidth: 0.25, style: 'road' },
  },
  kart: {
    id: 'kart',
    label: 'GP Kart',
    blueprint: 'kart',
    keywords: [
      'go-kart',
      'exposed-tube-frame',
      'bucket-seat',
      'front-fairing',
      'side-pods',
      'rear-bumper',
      'rear-deflector',
      'direct-drive-engine',
      'small-wheels',
      'no-suspension',
    ],
    wheel: { frontZ: 0.74, rearZ: -0.76, x: 0.6, frontRadius: 0.14, rearRadius: 0.15, frontWidth: 0.12, rearWidth: 0.17, style: 'kart' },
  },
};
