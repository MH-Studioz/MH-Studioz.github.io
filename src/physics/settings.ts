export type DifficultyPresetId = 'rookie' | 'club' | 'pro' | 'ace' | 'master' | 'custom';
export type BrakingAssist = 'off' | 'low' | 'high';
export type TractionControl = 'off' | 'medium' | 'full';
export type RacingLineMode = 'off' | 'corners' | 'full';
export type GearboxMode = 'auto' | 'manual';
export type DamageMode = 'off' | 'visual' | 'reduced' | 'full';
export type TyreWearRate = '1x' | '2x' | 'off';
export type TrackLimitsMode = 'off' | 'lenient' | 'strict';
/** Handling model: the raycast sim, or the experimental planar model. */
export type PhysicsModel = 'sim' | 'v3';

export interface AssistSettings {
  brakingAssist: BrakingAssist;
  abs: boolean;
  tractionControl: TractionControl;
  racingLine: RacingLineMode;
  gearbox: GearboxMode;
}

export interface SimSettings {
  damage: DamageMode;
  tyreWear: TyreWearRate;
  fuel: boolean;
  trackLimits: TrackLimitsMode;
  /** Selected with the `?physics=v3` URL flag; not written to each preset. */
  physicsModel: PhysicsModel;
}

export interface DifficultySettings {
  preset: DifficultyPresetId;
  aiPace: number; // 50..110 (%)
  assists: AssistSettings;
  sim: SimSettings;
}

export interface DifficultyPreset {
  id: DifficultyPresetId;
  label: string;
  blurb: string;
  aiPace: number;
  assists: AssistSettings;
  sim: SimSettings;
}

export const DIFFICULTY_PRESETS: DifficultyPreset[] = [
  {
    id: 'rookie',
    label: 'Rookie',
    blurb: 'Full assists, forgiving limits, 60% AI pace.',
    aiPace: 60,
    assists: { brakingAssist: 'high', abs: true, tractionControl: 'full', racingLine: 'full', gearbox: 'auto' },
    sim: { damage: 'off', tyreWear: 'off', fuel: false, trackLimits: 'lenient', physicsModel: 'sim' },
  },
  {
    id: 'club',
    label: 'Club',
    blurb: 'Light assists with visual damage.',
    aiPace: 72,
    assists: { brakingAssist: 'low', abs: true, tractionControl: 'full', racingLine: 'full', gearbox: 'auto' },
    sim: { damage: 'visual', tyreWear: '1x', fuel: true, trackLimits: 'lenient', physicsModel: 'sim' },
  },
  {
    id: 'pro',
    label: 'Pro',
    blurb: 'ABS only. Wear, fuel and reduced damage.',
    aiPace: 84,
    assists: { brakingAssist: 'off', abs: true, tractionControl: 'medium', racingLine: 'corners', gearbox: 'auto' },
    sim: { damage: 'reduced', tyreWear: '1x', fuel: true, trackLimits: 'strict', physicsModel: 'sim' },
  },
  {
    id: 'ace',
    label: 'Ace',
    blurb: 'No braking help. Manual paddles, full damage.',
    aiPace: 94,
    assists: { brakingAssist: 'off', abs: false, tractionControl: 'off', racingLine: 'off', gearbox: 'manual' },
    sim: { damage: 'full', tyreWear: '1x', fuel: true, trackLimits: 'strict', physicsModel: 'sim' },
  },
  {
    id: 'master',
    label: 'Master / 110%',
    blurb: 'Maximum AI, zero assists, 2x tyre wear.',
    aiPace: 110,
    assists: { brakingAssist: 'off', abs: false, tractionControl: 'off', racingLine: 'off', gearbox: 'manual' },
    sim: { damage: 'full', tyreWear: '2x', fuel: true, trackLimits: 'strict', physicsModel: 'sim' },
  },
];

export function preset(id: DifficultyPresetId): DifficultyPreset {
  return DIFFICULTY_PRESETS.find((p) => p.id === id) ?? DIFFICULTY_PRESETS[2];
}

export function defaultDifficulty(): DifficultySettings {
  const p = preset('pro');
  return {
    preset: 'pro',
    aiPace: p.aiPace,
    assists: { ...p.assists },
    sim: { ...p.sim },
  };
}

const STORAGE_KEY = 'apex-gp-2026.difficulty.v1';

export function loadDifficulty(): DifficultySettings {
  const base = defaultDifficulty();
  let settings = base;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DifficultySettings>;
      settings = {
        preset: parsed.preset ?? base.preset,
        aiPace: clamp(Number(parsed.aiPace) || base.aiPace, 50, 110),
        assists: { ...base.assists, ...(parsed.assists ?? {}) },
        sim: { ...base.sim, ...(parsed.sim ?? {}) },
      };
    }
  } catch {
    settings = defaultDifficulty();
  }
  // Always read the flag, including on a first visit with no saved settings:
  // returning the default early here made `?physics=v3` do nothing until a
  // difficulty had been stored.
  settings.sim.physicsModel = physicsFlag();
  return settings;
}

/**
 * Experimental handling model. `?physics=v3` selects it for that page load;
 * `localStorage` keeps it on so a reload does not drop back to the sim.
 */
export function physicsFlag(): PhysicsModel {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('physics');
    if (fromUrl === 'v3' || fromUrl === 'sim') {
      localStorage.setItem(PHYSICS_KEY, fromUrl);
      return fromUrl;
    }
    return localStorage.getItem(PHYSICS_KEY) === 'v3' ? 'v3' : 'sim';
  } catch {
    return 'sim';
  }
}

const PHYSICS_KEY = 'apex-gp-2026.physics.v1';

export function saveDifficulty(settings: DifficultySettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* storage may be unavailable */
  }
}

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}
