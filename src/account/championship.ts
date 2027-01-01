import { TEAM_PRESETS, type CarClass } from '../garage/carConfig';
import { recordOwner } from './records';

export type ChampionshipAiDifficulty = 'rookie' | 'club' | 'pro' | 'ace';

export interface ChampionshipRound {
  trackId: string;
  trackName: string;
}

export interface ChampionshipDriver {
  /** 'player' for the local driver, `ai:<TAG>` for a grid team. */
  id: string;
  name: string;
  tag: string;
  isPlayer: boolean;
  points: number;
  wins: number;
  podiums: number;
}

export interface ChampionshipLastRound {
  round: number;
  trackName: string;
  winner: string;
  playerPosition: number;
  playerPoints: number;
}

export interface ChampionshipSeason {
  id: string;
  createdAt: number;
  aiCount: number;
  aiDifficulty: ChampionshipAiDifficulty;
  carClass: CarClass | null;
  rounds: ChampionshipRound[];
  /** Laps every round of this season runs. */
  laps: number;
  /** Points for 1st, 2nd, 3rd ... as chosen when the season is saved. */
  points: number[];
  /** Index of the next round to race; equals rounds.length when the season is over. */
  nextRound: number;
  drivers: ChampionshipDriver[];
  lastRound: ChampionshipLastRound | null;
}

export interface ChampionshipStanding extends ChampionshipDriver {
  position: number;
  gap: number;
}

export interface ChampionshipRoundInput {
  round: number;
  /** Every driver's finishing position, one entry per driver. */
  classification: Array<{ driverId: string; position: number }>;
}

export interface ChampionshipRoundOutcome {
  season: ChampionshipSeason;
  round: number;
  playerPosition: number;
  playerPoints: number;
  seasonComplete: boolean;
  /** Standings leader after this round (the champion once the season is complete). */
  leader: ChampionshipDriver;
}

interface SeasonStore {
  owners: Record<string, ChampionshipSeason>;
}

/** Standard points for the top ten finishers. */
export const CHAMPIONSHIP_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

/** Ready-made points tables for the season builder. */
export const CHAMPIONSHIP_POINT_PRESETS: Array<{ id: string; label: string; points: number[] }> = [
  { id: 'standard', label: 'Standard', points: CHAMPIONSHIP_POINTS },
  { id: 'classic', label: 'Classic', points: [10, 6, 4, 3, 2, 1] },
  { id: 'podium', label: 'Podium', points: [5, 3, 1] },
];

/** Laps a custom championship round can run: same range as the race setup slider. */
export const MIN_CHAMPIONSHIP_LAPS = 1;
export const MAX_CHAMPIONSHIP_LAPS = 50;
export const DEFAULT_CHAMPIONSHIP_LAPS = 10;
/** Most finishers a custom points table can pay. */
export const MAX_POINTS_PLACES = 21;

/** Eight-round calendar, run in this order. */
export const CHAMPIONSHIP_CALENDAR: ChampionshipRound[] = [
  { trackId: 'it-1922', trackName: 'Autodromo Nazionale Monza' },
  { trackId: 'mc-1929', trackName: 'Circuit de Monaco' },
  { trackId: 'gb-1948', trackName: 'Silverstone Circuit' },
  { trackId: 'be-1925', trackName: 'Circuit de Spa-Francorchamps' },
  { trackId: 'jp-1962', trackName: 'Suzuka International Racing Course' },
  { trackId: 'br-1940', trackName: 'Autódromo José Carlos Pace - Interlagos' },
  { trackId: 'us-2012', trackName: 'Circuit of the Americas' },
  { trackId: 'at-1969', trackName: 'Red Bull Ring' },
];

const STORE_KEY = 'gp2026.championship.v1';
const DIFFICULTIES: ChampionshipAiDifficulty[] = ['rookie', 'club', 'pro', 'ace'];

function count(value: unknown): number {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Clean a points table: whole numbers from 0 to 999, at most 21 places, one score must be positive. */
export function cleanPoints(value: unknown): number[] | null {
  if (!Array.isArray(value)) return null;
  const points: number[] = [];
  for (const entry of value) {
    if (points.length >= MAX_POINTS_PLACES) break;
    const n = Number(entry);
    if (!Number.isFinite(n) || n < 0) return null;
    points.push(Math.min(999, Math.round(n)));
  }
  if (points.length === 0 || !points.some((n) => n > 0)) return null;
  return points;
}

function cleanLaps(value: unknown): number {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return DEFAULT_CHAMPIONSHIP_LAPS;
  return Math.max(MIN_CHAMPIONSHIP_LAPS, Math.min(MAX_CHAMPIONSHIP_LAPS, n));
}

/** Clean a season's round list; returns an empty list when nothing usable is left. */
function cleanRounds(value: unknown): ChampionshipRound[] {
  if (!Array.isArray(value)) return [];
  const rounds: ChampionshipRound[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== 'object') continue;
    const r = entry as Partial<ChampionshipRound>;
    if (typeof r.trackId !== 'string' || !r.trackId) continue;
    const trackId = r.trackId.slice(0, 40);
    if (rounds.some((round) => round.trackId === trackId)) continue;
    rounds.push({ trackId, trackName: String(r.trackName ?? r.trackId).slice(0, 80) });
    if (rounds.length >= 50) break;
  }
  return rounds;
}

function sanitizeDriver(value: unknown): ChampionshipDriver | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Partial<ChampionshipDriver>;
  if (typeof raw.id !== 'string' || !raw.id) return null;
  return {
    id: raw.id.slice(0, 40),
    name: String(raw.name ?? raw.tag ?? 'DRIVER').slice(0, 24),
    tag: String(raw.tag ?? '').slice(0, 4),
    isPlayer: Boolean(raw.isPlayer),
    points: count(raw.points),
    wins: count(raw.wins),
    podiums: count(raw.podiums),
  };
}

function sanitizeSeason(value: unknown): ChampionshipSeason | null {
  if (!value || typeof value !== 'object') return null;
  const raw = value as Partial<ChampionshipSeason>;
  const rounds = cleanRounds(raw.rounds);
  if (rounds.length === 0) return null;
  const laps = cleanLaps(raw.laps);
  const points = cleanPoints(raw.points) ?? [...CHAMPIONSHIP_POINTS];
  if (!Array.isArray(raw.drivers)) return null;
  const drivers: ChampionshipDriver[] = [];
  for (const entry of raw.drivers) {
    const driver = sanitizeDriver(entry);
    if (driver) drivers.push(driver);
  }
  if (drivers.length === 0) return null;
  const nextRound = Math.max(0, Math.min(rounds.length, Math.round(Number(raw.nextRound) || 0)));
  let lastRound: ChampionshipLastRound | null = null;
  if (raw.lastRound && typeof raw.lastRound === 'object') {
    const l = raw.lastRound as Partial<ChampionshipLastRound>;
    lastRound = {
      round: Math.max(0, Math.round(Number(l.round) || 0)),
      trackName: String(l.trackName ?? '').slice(0, 80),
      winner: String(l.winner ?? '').slice(0, 24),
      playerPosition: Math.max(1, Math.round(Number(l.playerPosition) || 1)),
      playerPoints: count(l.playerPoints),
    };
  }
  return {
    id: String(raw.id ?? `season-${Date.now()}`),
    createdAt: count(raw.createdAt) || Date.now(),
    aiCount: Math.max(0, Math.min(TEAM_PRESETS.length, Math.round(Number(raw.aiCount) || 0))),
    aiDifficulty: DIFFICULTIES.includes(raw.aiDifficulty as ChampionshipAiDifficulty)
      ? (raw.aiDifficulty as ChampionshipAiDifficulty)
      : 'pro',
    carClass: typeof raw.carClass === 'string' ? (raw.carClass as CarClass) : null,
    rounds,
    laps,
    points,
    nextRound,
    drivers,
    lastRound,
  };
}

function readStore(): SeasonStore {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { owners: {} };
    const parsed = JSON.parse(raw) as { owners?: Record<string, unknown> };
    const owners: Record<string, ChampionshipSeason> = {};
    if (parsed && typeof parsed === 'object' && parsed.owners && typeof parsed.owners === 'object') {
      for (const [owner, value] of Object.entries(parsed.owners)) {
        const season = sanitizeSeason(value);
        if (season) owners[owner] = season;
      }
    }
    return { owners };
  } catch {
    return { owners: {} };
  }
}

function writeStore(store: SeasonStore): boolean {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ version: 1, owners: store.owners }));
    return true;
  } catch {
    return false;
  }
}

/** The saved season for the current driver, or null when none has started. */
export function loadChampionshipSeason(owner = recordOwner()): ChampionshipSeason | null {
  return readStore().owners[owner] ?? null;
}

export function isSeasonComplete(season: ChampionshipSeason): boolean {
  return season.nextRound >= season.rounds.length;
}

/** Begin a new season: the player plus the first `aiCount` grid teams. */
export function createChampionshipSeason(input: {
  playerName: string;
  aiCount: number;
  aiDifficulty: ChampionshipAiDifficulty;
  carClass?: CarClass | null;
  rounds?: ChampionshipRound[];
  laps?: number;
  points?: number[];
}): ChampionshipSeason {
  const owner = recordOwner();
  const aiCount = Math.max(0, Math.min(TEAM_PRESETS.length, Math.round(input.aiCount)));
  const drivers: ChampionshipDriver[] = [
    {
      id: 'player',
      name: (input.playerName || 'YOU').slice(0, 24),
      tag: 'YOU',
      isPlayer: true,
      points: 0,
      wins: 0,
      podiums: 0,
    },
  ];
  for (const team of TEAM_PRESETS.slice(0, aiCount)) {
    drivers.push({
      id: `ai:${team.tag}`,
      name: team.name,
      tag: team.tag,
      isPlayer: false,
      points: 0,
      wins: 0,
      podiums: 0,
    });
  }
  const now = Date.now();
  const customRounds = cleanRounds(input.rounds);
  const season: ChampionshipSeason = {
    id: `season-${now}`,
    createdAt: now,
    aiCount,
    aiDifficulty: input.aiDifficulty,
    carClass: input.carClass ?? null,
    rounds: customRounds.length > 0 ? customRounds : CHAMPIONSHIP_CALENDAR.map((round) => ({ ...round })),
    laps: cleanLaps(input.laps),
    points: cleanPoints(input.points) ?? [...CHAMPIONSHIP_POINTS],
    nextRound: 0,
    drivers,
    lastRound: null,
  };
  const store = readStore();
  store.owners[owner] = season;
  writeStore(store);
  return season;
}

export function resetChampionshipSeason(owner = recordOwner()): void {
  const store = readStore();
  if (!store.owners[owner]) return;
  delete store.owners[owner];
  writeStore(store);
}

/** Drivers ordered by points, then wins, then season order. */
export function championshipStandings(season: ChampionshipSeason): ChampionshipStanding[] {
  const order = new Map(season.drivers.map((driver, index) => [driver.id, index]));
  const sorted = [...season.drivers].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.podiums !== a.podiums) return b.podiums - a.podiums;
    return (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0);
  });
  const leaderPoints = sorted[0]?.points ?? 0;
  return sorted.map((driver, index) => ({
    ...driver,
    position: index + 1,
    gap: leaderPoints - driver.points,
  }));
}

/**
 * Apply a finished championship race to the saved season: award points and
 * wins, then move to the next round. Ignored when no season is on that round.
 */
export function recordChampionshipRound(input: ChampionshipRoundInput): ChampionshipRoundOutcome | null {
  const owner = recordOwner();
  const store = readStore();
  const season = store.owners[owner];
  if (!season) return null;
  if (input.round !== season.nextRound || input.round >= season.rounds.length) return null;
  const byId = new Map(season.drivers.map((driver) => [driver.id, driver]));
  const points = season.points;
  for (const finisher of input.classification) {
    const driver = byId.get(finisher.driverId);
    if (!driver) continue;
    const position = Math.max(1, Math.round(finisher.position));
    driver.points += points[position - 1] ?? 0;
    if (position === 1) driver.wins += 1;
    if (position <= 3) driver.podiums += 1;
  }
  const round = season.rounds[input.round];
  const standings = championshipStandings(season);
  const player = season.drivers.find((driver) => driver.isPlayer);
  const playerResult = input.classification.find((entry) => entry.driverId === player?.id);
  const playerPosition = Math.max(1, Math.round(playerResult?.position ?? (season.drivers.length || 1)));
  const playerPoints = points[playerPosition - 1] ?? 0;
  const winner = [...input.classification].sort((a, b) => a.position - b.position)[0];
  const winnerDriver = winner ? byId.get(winner.driverId) : undefined;
  season.nextRound = input.round + 1;
  season.lastRound = {
    round: input.round,
    trackName: round.trackName,
    winner: winnerDriver ? `${winnerDriver.tag} · ${winnerDriver.name}` : '—',
    playerPosition,
    playerPoints,
  };
  store.owners[owner] = season;
  writeStore(store);
  return {
    season,
    round: input.round,
    playerPosition,
    playerPoints,
    seasonComplete: season.nextRound >= season.rounds.length,
    leader: standings[0],
  };
}
