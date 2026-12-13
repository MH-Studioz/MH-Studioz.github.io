import { Vector3 } from 'three';
import type { TrackData, TrackSample } from './types';

export const TRACK_BARRIER_MARGIN = 6.15;

export function wrapU(u: number): number {
  return ((u % 1) + 1) % 1;
}

export function uDistance(a: number, b: number): number {
  const d = Math.abs(wrapU(a) - wrapU(b));
  return Math.min(d, 1 - d);
}

/**
 * Length of a pit lane in u, in the direction of travel.
 *
 * A lane that ends after the start line has an exit u below its entry u and
 * wraps (0.86 -> 0.055 is 0.195 of a lap). A lane that ends before the line
 * has an exit above its entry u and must not wrap (Monza: 0.885 -> 0.993 is
 * 0.108, not a full lap).
 */
export function pitSpan(entryU: number, exitU: number): number {
  return exitU > entryU ? exitU - entryU : 1 + exitU - entryU;
}

export function inRangeWrap(u: number, start: number, end: number): boolean {
  const x = wrapU(u);
  const s = wrapU(start);
  const e = wrapU(end);
  if (s <= e) return x >= s && x <= e;
  return x >= s || x <= e;
}

export function sampleAtU(track: TrackData, u: number): TrackSample {
  const n = track.samples.length;
  const idx = Math.round(wrapU(u) * n) % n;
  return track.samples[idx];
}

export function indexAtU(track: TrackData, u: number): number {
  const n = track.samples.length;
  return Math.round(wrapU(u) * n) % n;
}

/**
 * Local nearest-sample search. Physics calls this every substep, so the hint
 * window keeps it O(1) instead of scanning thousands of samples.
 */
export function nearestSampleIndex(track: TrackData, x: number, z: number, hint?: number, window = 45): number {
  const samples = track.samples;
  const n = samples.length;
  let best = -1;
  let bestD = Infinity;
  if (hint === undefined) {
    for (let i = 0; i < n; i++) {
      const p = samples[i].pos;
      const dx = p.x - x;
      const dz = p.z - z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }
  for (let k = -window; k <= window; k++) {
    const i = (hint + k + n) % n;
    const p = samples[i].pos;
    const dx = p.x - x;
    const dz = p.z - z;
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  // If the car left the local window (respawn, teleport, huge physics step),
  // fall back to a global scan so it can never get lost.
  if (bestD > 400 * 400) {
    for (let i = 0; i < n; i++) {
      const p = samples[i].pos;
      const dx = p.x - x;
      const dz = p.z - z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
  }
  return best;
}

export function lateralOffset(sample: TrackSample, x: number, z: number): number {
  return (x - sample.pos.x) * sample.right.x + (z - sample.pos.z) * sample.right.z;
}

/** Height of the banked surface at a lateral offset from the centerline. */
export function surfaceHeight(sample: TrackSample, lateral: number): number {
  return sample.pos.y + lateral * sample.right.y;
}

/**
 * Surface height for a world-space point, interpolated along the centreline.
 *
 * `surfaceHeight(nearestSample, ...)` steps by the full sample spacing on a
 * gradient: COTA's Turn 1 climb rises about 1.25 m every 5 m, so the chassis
 * rode a staircase and visibly bobbed even though the elevation profile was
 * smooth. Project the point onto the segment before/after its nearest sample
 * and interpolate both the centreline height and the banking.
 */
export function trackSurfaceHeight(
  track: TrackData,
  x: number,
  z: number,
  hint?: number,
  window = 16,
): number {
  const samples = track.samples;
  const n = samples.length;
  if (n === 0) return 0;
  if (n === 1) return samples[0].pos.y;
  const index = nearestSampleIndex(track, x, z, hint, window);
  const sample = samples[index];
  const prev = samples[(index + n - 1) % n];
  const next = samples[(index + 1) % n];
  const along = (x - sample.pos.x) * sample.tangent.x + (z - sample.pos.z) * sample.tangent.z;
  const a = along >= 0 ? sample : prev;
  const b = along >= 0 ? next : sample;
  const dx = b.pos.x - a.pos.x;
  const dz = b.pos.z - a.pos.z;
  const lengthSq = dx * dx + dz * dz;
  const projected =
    lengthSq > 1e-8 ? ((x - a.pos.x) * dx + (z - a.pos.z) * dz) / lengthSq : along >= 0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, projected));
  const centreY = a.pos.y + (b.pos.y - a.pos.y) * t;
  const rightY = a.right.y + (b.right.y - a.right.y) * t;
  return centreY + lateralOffset(sample, x, z) * rightY;
}

export function progressDelta(prevU: number, u: number): number {
  let d = u - prevU;
  if (d > 0.5) d -= 1;
  if (d < -0.5) d += 1;
  return d;
}

export function projectedForward(sample: TrackSample, out = new Vector3()): Vector3 {
  out.set(sample.tangent.x, 0, sample.tangent.z);
  if (out.lengthSq() < 1e-8) out.set(0, 0, 1);
  return out.normalize();
}

export function projectedRight(sample: TrackSample, out = new Vector3()): Vector3 {
  out.set(sample.right.x, 0, sample.right.z);
  if (out.lengthSq() < 1e-8) out.set(1, 0, 0);
  return out.normalize();
}
