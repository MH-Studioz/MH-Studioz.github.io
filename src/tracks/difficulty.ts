import type { TrackFeature } from './types';

export interface TrackDifficulty {
  /** 1 (flat out) to 5 (walls everywhere). */
  level: number;
  label: string;
}

const LABELS = ['EASY', 'MODERATE', 'TECHNICAL', 'HARD', 'EXPERT'];

interface Point {
  x: number;
  z: number;
}

/** Lon/lat to metres, good enough over a single circuit. */
function project(coordinates: Array<[number, number]>): Point[] {
  const lat0 = coordinates[0]?.[1] ?? 0;
  const mPerLon = 111320 * Math.cos((lat0 * Math.PI) / 180);
  const mPerLat = 111320;
  return coordinates.map(([lon, lat]) => ({ x: lon * mPerLon, z: lat * mPerLat }));
}

/** Radius of the circle through three points; Infinity on a straight. */
function radius(a: Point, b: Point, c: Point): number {
  const ab = Math.hypot(b.x - a.x, b.z - a.z);
  const bc = Math.hypot(c.x - b.x, c.z - b.z);
  const ca = Math.hypot(a.x - c.x, a.z - c.z);
  const area = Math.abs((b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)) / 2;
  if (area < 1e-6) return Number.POSITIVE_INFINITY;
  return (ab * bc * ca) / (4 * area);
}

function pointAt(points: Point[], cumulative: number[], distance: number): Point {
  const total = cumulative[cumulative.length - 1];
  let d = ((distance % total) + total) % total;
  let lo = 0;
  let hi = cumulative.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cumulative[mid] <= d) lo = mid;
    else hi = mid;
  }
  const span = cumulative[hi] - cumulative[lo] || 1;
  const t = (d - cumulative[lo]) / span;
  return {
    x: points[lo].x + (points[hi].x - points[lo].x) * t,
    z: points[lo].z + (points[hi].z - points[lo].z) * t,
  };
}

/**
 * How hard a circuit is to drive cleanly, from its own trace: the share of the
 * lap spent in tight (under 50 m radius) and medium corners, with a nudge for
 * long laps and for street circuits whose walls sit right on the asphalt.
 */
export function trackDifficulty(feature: TrackFeature, street = false): TrackDifficulty {
  const points = project(feature.coordinates);
  if (points.length < 12) return { level: 3, label: LABELS[2] };
  const cumulative: number[] = [0];
  for (let i = 1; i < points.length; i++) {
    cumulative.push(cumulative[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z));
  }
  const total = cumulative[cumulative.length - 1];
  if (!Number.isFinite(total) || total < 200) return { level: 2, label: LABELS[1] };

  const samples = Math.max(24, Math.round(total / 10));
  let tight = 0;
  for (let i = 0; i < samples; i++) {
    const at = (i / samples) * total;
    const r = radius(
      pointAt(points, cumulative, at - 20),
      pointAt(points, cumulative, at),
      pointAt(points, cumulative, at + 20),
    );
    if (r < 50) tight++;
  }
  const tightShare = tight / samples;

  // Total direction change per kilometre: a lap can be wall-to-wall straights
  // and hairpins, or one long flowing sequence of fast corners, and only this
  // separates the two. Monaco turns ~1100°/km, Monza ~325°/km.
  const step = Math.max(2, Math.round(points.length / 300));
  let turn = 0;
  for (let i = step; i + step < points.length; i += Math.max(1, Math.round(step / 2))) {
    const h1 = Math.atan2(points[i].x - points[i - step].x, points[i].z - points[i - step].z);
    const h2 = Math.atan2(points[i + step].x - points[i].x, points[i + step].z - points[i].z);
    let d = h2 - h1;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    turn += Math.abs(d);
  }
  const km = total / 1000;
  const turnPerKm = (turn * 180) / Math.PI / km;
  const score = turnPerKm / 250 + tightShare * 5 + (street ? 0.9 : 0) + (km > 6 ? 0.6 : 0);
  const level = score >= 4.2 ? 5 : score >= 3 ? 4 : score >= 2 ? 3 : score >= 1.7 ? 2 : 1;
  return { level, label: LABELS[level - 1] };
}
