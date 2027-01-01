import type { CarConfig } from '../garage/carConfig';
import { currentAccount } from './account';

export type CarClassId = CarConfig['carClass'];
export type LapMode = 'timetrial' | 'race' | 'weekend' | 'party';

/** One ghost frame: x, y, z, heading and track sample index, recorded at 20 Hz. */
export type GhostSample = [number, number, number, number, number];

export interface BestLapRecord {
  /** Best lap in seconds for this circuit and car class, set in any session. */
  time: number;
  mode: LapMode;
  carClass: CarClassId;
  trackName: string;
  date: number;
  /** Lap time of the saved time-trial ghost, if one is stored. */
  ghostTime?: number;
  ghostDate?: number;
  /** Sector times (S1, S2, S3) of the best lap, when they were recorded. */
  sectors?: number[];
}

export interface DriverRecords {
  /** Keyed by `trackId:carClass`. */
  bestLaps: Record<string, BestLapRecord>;
  wins: number;
  podiums: number;
  fastestLaps: number;
  lapsDriven: number;
}

export interface LapRecordInput {
  trackId: string;
  trackName: string;
  carClass: CarClassId;
  time: number;
  mode: LapMode;
  /** Sector times (S1, S2, S3) of the lap that just finished. */
  sectors?: number[] | null;
  /** Ghost samples from the time-trial lap that just finished. */
  ghost?: GhostSample[] | null;
}

export interface LapRecordResult {
  /** True when this lap is the new best for the circuit and car class. */
  best: boolean;
  /** True when the time-trial ghost was replaced. */
  ghost: boolean;
  previousBest: number;
  record: BestLapRecord;
}

export interface RaceFinishInput {
  position: number;
  fieldSize: number;
  fastestLap: boolean;
}

export interface RaceFinishResult {
  win: boolean;
  podium: boolean;
  fastestLap: boolean;
  records: DriverRecords;
}

const RECORDS_KEY = 'gp2026.records.v1';
const GHOST_PREFIX = 'gp2026.ghost.v1:';
/** Records made without a driver profile belong to this local owner. */
const LOCAL_OWNER = 'local';
/** Saved ghosts are capped so old laps cannot fill local storage. */
const MAX_GHOSTS = 16;
const MAX_GHOST_SAMPLES = 20000;
const MODES: LapMode[] = ['timetrial', 'race', 'weekend', 'party'];

interface RecordsStore {
  owners: Record<string, DriverRecords>;
}

interface GhostEntry {
  owner: string;
  trackId: string;
  carClass: CarClassId;
  key: string;
  date: number;
}

function emptyRecords(): DriverRecords {
  return { bestLaps: {}, wins: 0, podiums: 0, fastestLaps: 0, lapsDriven: 0 };
}

function positive(value: unknown, fallback = 0): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function count(value: unknown): number {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Three positive sector times, or null when the input is missing or bad. */
function validSectors(value: unknown): number[] | null {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const sectors = value.map((v) => Number(v));
  if (sectors.some((n) => !Number.isFinite(n) || n <= 0)) return null;
  return sectors;
}

function sanitizeRecords(value: unknown): DriverRecords {
  const records = emptyRecords();
  if (!value || typeof value !== 'object') return records;
  const raw = value as Partial<DriverRecords>;
  records.wins = count(raw.wins);
  records.podiums = count(raw.podiums);
  records.fastestLaps = count(raw.fastestLaps);
  records.lapsDriven = count(raw.lapsDriven);
  if (raw.bestLaps && typeof raw.bestLaps === 'object') {
    for (const [key, entry] of Object.entries(raw.bestLaps)) {
      if (!entry || typeof entry !== 'object') continue;
      const e = entry as Partial<BestLapRecord>;
      const time = positive(e.time);
      if (time < 5) continue;
      const date = positive(e.date, Date.now());
      const ghostTime = positive(e.ghostTime);
      const record: BestLapRecord = {
        time,
        mode: MODES.includes(e.mode as LapMode) ? (e.mode as LapMode) : 'race',
        carClass: String(e.carClass ?? '') as CarClassId,
        trackName: String(e.trackName ?? ''),
        date,
      };
      if (ghostTime > 5) {
        record.ghostTime = ghostTime;
        record.ghostDate = positive(e.ghostDate, date);
      }
      const sectors = validSectors(e.sectors);
      if (sectors) record.sectors = sectors;
      records.bestLaps[key] = record;
    }
  }
  return records;
}

function readStore(): RecordsStore {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return { owners: {} };
    const parsed = JSON.parse(raw) as { owners?: Record<string, unknown> };
    const owners: Record<string, DriverRecords> = {};
    if (parsed && typeof parsed === 'object' && parsed.owners && typeof parsed.owners === 'object') {
      for (const [owner, value] of Object.entries(parsed.owners)) {
        owners[owner] = sanitizeRecords(value);
      }
    }
    return { owners };
  } catch {
    return { owners: {} };
  }
}

function writeStore(store: RecordsStore): boolean {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify({ version: 1, owners: store.owners }));
    return true;
  } catch {
    return false;
  }
}

function sanitizeGhost(value: unknown): GhostSample[] | null {
  if (!Array.isArray(value)) return null;
  const out: GhostSample[] = [];
  for (const frame of value) {
    if (!Array.isArray(frame) || frame.length < 5) continue;
    const nums = frame.slice(0, 5).map((v) => Number(v));
    if (nums.some((n) => !Number.isFinite(n))) continue;
    out.push([nums[0], nums[1], nums[2], nums[3], Math.max(0, Math.round(nums[4]))]);
    if (out.length >= MAX_GHOST_SAMPLES) break;
  }
  return out.length > 2 ? out : null;
}

function ghostKey(owner: string, trackId: string, carClass: CarClassId): string {
  return `${GHOST_PREFIX}${owner}:${trackId}:${carClass}`;
}

function existingGhostKeys(): string[] {
  const keys: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(GHOST_PREFIX)) keys.push(key);
    }
  } catch {
    /* storage may be unavailable */
  }
  return keys;
}

function ownerOf(store: RecordsStore, owner: string): DriverRecords {
  let records = store.owners[owner];
  if (!records) {
    records = emptyRecords();
    store.owners[owner] = records;
  }
  return records;
}

function ghostEntries(store: RecordsStore, live: Set<string>): GhostEntry[] {
  const entries: GhostEntry[] = [];
  for (const [owner, records] of Object.entries(store.owners)) {
    for (const [key, record] of Object.entries(records.bestLaps)) {
      if (!record.ghostTime) continue;
      const split = key.lastIndexOf(':');
      if (split < 0) continue;
      const trackId = key.slice(0, split);
      const carClass = key.slice(split + 1) as CarClassId;
      const ghost = ghostKey(owner, trackId, carClass);
      if (!live.has(ghost)) continue;
      entries.push({ owner, trackId, carClass, key: ghost, date: record.ghostDate ?? record.date });
    }
  }
  return entries;
}

/** Keep only the newest MAX_GHOSTS saved ghosts and drop orphaned ghost keys. */
function pruneGhosts(store: RecordsStore): void {
  const live = new Set(existingGhostKeys());
  const entries = ghostEntries(store, live);
  const known = new Set(entries.map((entry) => entry.key));
  for (const key of live) {
    if (known.has(key)) continue;
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }
  if (entries.length <= MAX_GHOSTS) return;
  entries.sort((a, b) => a.date - b.date);
  let changed = false;
  for (let i = 0; i < entries.length - MAX_GHOSTS; i++) {
    const old = entries[i];
    try {
      localStorage.removeItem(old.key);
    } catch {
      /* ignore */
    }
    const record = store.owners[old.owner]?.bestLaps[bestLapKey(old.trackId, old.carClass)];
    if (record) {
      delete record.ghostTime;
      delete record.ghostDate;
      changed = true;
    }
  }
  if (changed) writeStore(store);
}

/** Storage is full: give up the oldest other ghost so the new one can be saved. */
function dropOldestGhost(store: RecordsStore, keepKey: string): boolean {
  const live = new Set(existingGhostKeys());
  live.delete(keepKey);
  const entries = ghostEntries(store, live);
  if (entries.length === 0) return false;
  entries.sort((a, b) => a.date - b.date);
  const old = entries[0];
  try {
    localStorage.removeItem(old.key);
  } catch {
    return false;
  }
  const record = store.owners[old.owner]?.bestLaps[bestLapKey(old.trackId, old.carClass)];
  if (record) {
    delete record.ghostTime;
    delete record.ghostDate;
    writeStore(store);
  }
  return true;
}

function writeGhost(
  owner: string,
  trackId: string,
  carClass: CarClassId,
  samples: GhostSample[],
  store: RecordsStore,
): boolean {
  const key = ghostKey(owner, trackId, carClass);
  const compact: GhostSample[] = samples.slice(0, MAX_GHOST_SAMPLES).map(([x, y, z, heading, index]) => [
    Math.round(x * 100) / 100,
    Math.round(y * 100) / 100,
    Math.round(z * 100) / 100,
    Math.round(heading * 1000) / 1000,
    Math.round(index),
  ]);
  const payload = JSON.stringify(compact);
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      localStorage.setItem(key, payload);
      return true;
    } catch {
      if (!dropOldestGhost(store, key)) return false;
    }
  }
  return false;
}

/** Driver id that owns the records: the signed-in driver, or the local device user. */
export function recordOwner(): string {
  return currentAccount()?.id ?? LOCAL_OWNER;
}

export function bestLapKey(trackId: string, carClass: CarClassId): string {
  return `${trackId}:${carClass}`;
}

export function loadDriverRecords(owner = recordOwner()): DriverRecords {
  return readStore().owners[owner] ?? emptyRecords();
}

/** Every best lap for a driver, sorted by circuit then car class. */
export function listBestLaps(owner = recordOwner()): BestLapRecord[] {
  return Object.values(loadDriverRecords(owner).bestLaps).sort(
    (a, b) => a.trackName.localeCompare(b.trackName) || a.carClass.localeCompare(b.carClass),
  );
}

export function getBestLap(trackId: string, carClass: CarClassId, owner = recordOwner()): BestLapRecord | null {
  return loadDriverRecords(owner).bestLaps[bestLapKey(trackId, carClass)] ?? null;
}

/** The saved time-trial ghost for a circuit and car class, if one can be read. */
export function getGhostLap(
  trackId: string,
  carClass: CarClassId,
  owner = recordOwner(),
): { samples: GhostSample[]; time: number } | null {
  const record = getBestLap(trackId, carClass, owner);
  if (!record?.ghostTime) return null;
  try {
    const raw = localStorage.getItem(ghostKey(owner, trackId, carClass));
    if (!raw) return null;
    const samples = sanitizeGhost(JSON.parse(raw));
    if (!samples) return null;
    return { samples, time: record.ghostTime };
  } catch {
    return null;
  }
}

/**
 * Save a completed lap. The best lap is kept for every circuit and car class;
 * a faster time-trial lap also replaces the saved ghost.
 */
export function recordLap(input: LapRecordInput): LapRecordResult {
  const owner = recordOwner();
  const key = bestLapKey(input.trackId, input.carClass);
  const store = readStore();
  const records = ownerOf(store, owner);
  const existing = records.bestLaps[key];
  const now = Date.now();
  const previousBest = existing?.time ?? 0;
  let best = false;
  let ghost = false;
  let record: BestLapRecord;

  if (!existing || input.time < existing.time) {
    record = {
      time: input.time,
      mode: input.mode,
      carClass: input.carClass,
      trackName: input.trackName,
      date: now,
    };
    if (existing?.ghostTime) {
      record.ghostTime = existing.ghostTime;
      record.ghostDate = existing.ghostDate ?? existing.date;
    }
    const sectors = validSectors(input.sectors);
    if (sectors) record.sectors = sectors;
    best = true;
  } else {
    record = { ...existing };
  }

  if (
    input.mode === 'timetrial' &&
    input.ghost &&
    input.ghost.length > 2 &&
    (!record.ghostTime || input.time < record.ghostTime) &&
    writeGhost(owner, input.trackId, input.carClass, input.ghost, store)
  ) {
    record.ghostTime = input.time;
    record.ghostDate = now;
    ghost = true;
  }

  if (best || ghost) {
    records.bestLaps[key] = record;
    writeStore(store);
    if (ghost) pruneGhosts(store);
  }

  return { best, ghost, previousBest, record };
}

/** Count one finished race: a win or podium needs at least one other car. */
export function recordRaceFinish(input: RaceFinishInput): RaceFinishResult {
  const owner = recordOwner();
  const store = readStore();
  const records = ownerOf(store, owner);
  const contested = input.fieldSize >= 2;
  const win = contested && input.position === 1;
  const podium = contested && input.position >= 1 && input.position <= 3;
  const fastestLap = Boolean(input.fastestLap);
  if (win) records.wins += 1;
  if (podium) records.podiums += 1;
  if (fastestLap) records.fastestLaps += 1;
  writeStore(store);
  return { win, podium, fastestLap, records };
}

/** Add completed laps to the driver's career distance. */
export function addLapsDriven(laps = 1): void {
  const add = Math.floor(laps);
  if (add <= 0) return;
  const owner = recordOwner();
  const store = readStore();
  ownerOf(store, owner).lapsDriven += add;
  writeStore(store);
}
