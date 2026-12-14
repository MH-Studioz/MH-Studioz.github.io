import type { Vector3 } from 'three';

/**
 * Track geometry built the way TORCS and Speed Dreams describe a circuit: an
 * ordered chain of straights and constant-radius arcs. Real circuits are
 * designed that way, and the representation has a property a spline does not:
 * two consecutive segments share a tangent, so the ribbon can never kink,
 * overshoot or fold back on itself.
 *
 * The source circuit data is a coarse polygon (roughly 45 m between points on
 * a 5.8 km lap), which is far too sparse for a Catmull-Rom spline: the spline
 * overshoots every corner, and a 20 m chicane ends up inside a 13 m wide road.
 * Cutting a circular fillet at each polygon vertex produces the arc/straight
 * chain instead. The fillet always stays inside the polygon, so the result
 * follows the real layout without inventing geometry.
 */

interface P {
  x: number;
  z: number;
}

const TAU = Math.PI * 2;

function sub(a: P, b: P): P {
  return { x: a.x - b.x, z: a.z - b.z };
}

function len(a: P): number {
  return Math.hypot(a.x, a.z);
}

function norm(a: P): P {
  const l = len(a);
  return l < 1e-9 ? { x: 0, z: 0 } : { x: a.x / l, z: a.z / l };
}

function dist(a: P, b: P): number {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

/** Perpendicular distance from p to the segment a-b. */
function pointSegmentDistance(p: P, a: P, b: P): number {
  const ab = sub(b, a);
  const l2 = ab.x * ab.x + ab.z * ab.z;
  if (l2 < 1e-9) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * ab.x + (p.z - a.z) * ab.z) / l2));
  return Math.hypot(p.x - (a.x + ab.x * t), p.z - (a.z + ab.z * t));
}

/**
 * OSM ways occasionally double back on themselves for a metre (a junction spur
 * or a mis-split way). A 170-degree vertex over 0.7 m is not a corner; leaving
 * it in made the fillet builder cut a tiny loop that showed up as a fold in the
 * ribbon. Drop those cusps before the ring is resampled, while they are still a
 * single vertex: resampling first smears one cusp into two 60-degree corners
 * that no longer look like data errors.
 */
function removeCusps(input: P[]): P[] {
  // A GeoJSON ring repeats its first point at the end. resampleRing cannot
  // advance past a zero-length edge, so strip duplicates before anything else.
  let pts = input.slice().filter((p, i) => dist(p, input[(i + 1) % input.length]) > 2.0);
  for (let pass = 0; pass < 4; pass++) {
    const clean: P[] = [];
    let removed = 0;
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[(i - 1 + pts.length) % pts.length];
      const next = pts[(i + 1) % pts.length];
      const { angle } = deflection(prev, pts[i], next);
      if (Math.abs(angle) > 2.2) {
        removed++;
        continue;
      }
      clean.push(pts[i]);
    }
    if (removed === 0 || clean.length < 8) break;
    pts = clean;
  }
  return pts;
}

/**
 * Round a hairpin that the source ring crammed onto one or two vertices.
 * The Red Bull Ring's Remus corner turns 128 degrees at a single point with
 * 10 m edges. The cusp pass drops that apex, which leaves a 113 degree V, and
 * the fillet fitter can only cut a radius under 4 m from it - around half the
 * road width, so the ribbon folds and no car can hold the line. Averaging the
 * sharp vertices with their neighbours spreads the same total turn over enough
 * points for the fitter to cut a driveable arc. Two passes is the balance: more
 * passes round the apex further but narrow the road where the hairpin legs run
 * close together.
 */
function roundSpikes(input: P[]): P[] {
  let pts = input.slice();
  for (let pass = 0; pass < 2; pass++) {
    const n = pts.length;
    if (n < 8) break;
    const out = pts.map((p) => ({ x: p.x, z: p.z }));
    let changed = false;
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n];
      const here = pts[i];
      const next = pts[(i + 1) % n];
      const { angle } = deflection(prev, here, next);
      // Only short, sharp spikes: a real hairpin is built from many points, and
      // a wide-angle bend must keep its shape.
      const shortEdge = Math.min(dist(prev, here), dist(here, next)) < 30;
      if (Math.abs(angle) < 1.4 || !shortEdge) continue;
      out[i] = { x: (prev.x + 2 * here.x + next.x) / 4, z: (prev.z + 2 * here.z + next.z) / 4 };
      changed = true;
    }
    pts = out;
    if (!changed) break;
  }
  return pts;
}

/**
 * Drop duplicate and near-collinear vertices. Collinear noise is what makes a
 * fillet flicker between segments, and duplicate points create a zero-length
 * edge whose tangent is undefined.
 */
function simplifyRing(input: P[], tolerance: number): P[] {
  // Sub-2 m nodes are noise at the game's 5 m physics spacing, and a run of
  // them was how a five-metre out-and-back spur at the Red Bull Ring start
  // line survived the cusp pass.
  let pts = removeCusps(input);
  for (let pass = 0; pass < 4; pass++) {
    let removed = 0;
    const out: P[] = [];
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[(i - 1 + pts.length) % pts.length];
      const next = pts[(i + 1) % pts.length];
      if (pts.length > 8 && pointSegmentDistance(pts[i], prev, next) < tolerance) {
        removed++;
        continue;
      }
      out.push(pts[i]);
    }
    pts = out;
    if (removed === 0) break;
  }
  return pts;
}

/**
 * Signed angle change at vertex b travelling a -> b -> c. Positive turns right
 * (towards +right / clockwise seen from above), matching the game's sign
 * convention where positive curvature bends towards `sample.right`.
 */
function deflection(a: P, b: P, c: P): { angle: number; dir: P; dir2: P } {
  const dir = norm(sub(b, a));
  const dir2 = norm(sub(c, b));
  const cross = dir.x * dir2.z - dir.z * dir2.x;
  const dot = dir.x * dir2.x + dir.z * dir2.z;
  return { angle: Math.atan2(cross, dot), dir, dir2 };
}

export interface ArcChain {
  /** Closed ring sampled at a fixed arc-length step. */
  points: P[];
  /** Exact lap length of the chain, metres. */
  length: number;
  /** Radius of the tightest arc in the chain, metres. */
  minRadius: number;
}

/**
 * Build the arc/straight chain. `minRadius` is the tightest geometry the road
 * can legally describe: a centreline tighter than half the road width plus a
 * margin makes the inside edge of the ribbon cross itself.
 */
export function buildArcChain(points: Vector3[], step: number, minRadius: number): ArcChain {
  // The tolerance has to stay well below the chord sagitta of a real corner.
  // At 0.9 m an entire 20 m radius bend was erased (its sagitta over a 46 m
  // gap is only 0.4 m), which flattened Monza's chicanes and Monaco's hairpin.
  // The fillet fitter assumes a coarse polygon: a vertex consumes at most 45%
  // of each adjoining edge. OSM rings have nodes every 2-5 m through corners,
  // so a smooth 30 m bend arrived as forty 6-degree vertices and each one got
  // its own 5 m-radius fillet. Resampling the source at a consistent spacing
  // first lets a whole corner share one arc; the cusp pass has to run before
  // this or a data spur is smeared across two ordinary-looking corners.
  const source = removeCusps(points.map((p) => ({ x: p.x, z: p.z })));
  const rounded = roundSpikes(source);
  const ring = simplifyRing(resampleRing(rounded, Math.max(12, step * 2.4)), 0.15);
  const n = ring.length;
  if (n < 4) {
    const flat = points.map((p) => ({ x: p.x, z: p.z }));
    return { points: resampleRing(flat, step), length: ringLength(flat), minRadius };
  }

  const fillets: Array<{
    start: P;
    end: P;
    center: P;
    radius: number;
    from: number;
    sweep: number;
  }> = [];

  for (let i = 0; i < n; i++) {
    const prev = ring[(i - 1 + n) % n];
    const here = ring[i];
    const next = ring[(i + 1) % n];
    const { angle, dir, dir2 } = deflection(prev, here, next);
    const turn = Math.abs(angle);
    if (turn < 0.035) {
      fillets.push({ start: here, end: here, center: here, radius: Infinity, from: 0, sweep: 0 });
      continue;
    }
    // Each vertex may consume at most 49% of the shorter adjoining edge, so
    // two neighbouring fillets can never overlap on the same edge. The old 45%
    // cap could not fit a hairpin: on a 12 m edge it limited the radius to 10 m
    // and forced the hairpin back into a fold. 49% leaves a 0.2 m straight
    // between two fillets on the same edge, which is enough to keep the join.
    const maxTangent = 0.49 * Math.min(dist(prev, here), dist(here, next));
    // The radius has to be derived from the tangent, not the other way round.
    // Clamping the radius afterwards (the old 7.7 m floor and 900 m cap) left
    // the arc ending short of the straight it was supposed to join; resampling
    // then bridged the gap with a sub-metre segment that turned 70 degrees in
    // one step. That was the kink at Lesmo 1 and the last-corner exit at Monza.
    const radius = maxTangent / Math.tan(turn / 2);
    if (!Number.isFinite(radius) || radius < 0.2) {
      fillets.push({ start: here, end: here, center: here, radius: Infinity, from: 0, sweep: 0 });
      continue;
    }
    const tangent = maxTangent;
    const start = { x: here.x - dir.x * tangent, z: here.z - dir.z * tangent };
    const end = { x: here.x + dir2.x * tangent, z: here.z + dir2.z * tangent };
    const sign = Math.sign(angle) || 1;
    // Centre sits on the inside of the turn: rotate the incoming direction by
    // +/- 90 degrees and step one radius to that side.
    const nx = -dir.z * sign;
    const nz = dir.x * sign;
    const center = { x: start.x + nx * radius, z: start.z + nz * radius };
    const from = Math.atan2(start.z - center.z, start.x - center.x);
    fillets.push({ start, end, center, radius, from, sweep: angle });
  }

  // Walk the chain: straight into each fillet, then the arc itself.
  const out: P[] = [];
  const push = (p: P) => {
    const last = out[out.length - 1];
    if (!last || dist(last, p) > 1e-6) out.push(p);
  };
  for (let i = 0; i < n; i++) {
    const f = fillets[i];
    if (!Number.isFinite(f.radius)) {
      push({ x: f.start.x, z: f.start.z });
      continue;
    }
    const steps = Math.max(2, Math.ceil((Math.abs(f.sweep) * f.radius) / Math.min(step, 2)));
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const a = f.from + f.sweep * t;
      push({ x: f.center.x + Math.cos(a) * f.radius, z: f.center.z + Math.sin(a) * f.radius });
    }
  }

  out.push(out[0]);
  const resampled = resampleRing(out, step);
  const minR = fillets.reduce((m, f) => Math.min(m, f.radius), Infinity);
  return { points: resampled, length: ringLength(resampled), minRadius: minR };
}

function ringLength(points: P[]): number {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    total += dist(points[i], points[(i + 1) % points.length]);
  }
  return total;
}

/** Resample a closed polyline at a constant arc-length step. */
function resampleRing(points: P[], step: number): P[] {
  const n = points.length;
  if (n < 3) return points.slice();
  const total = ringLength(points);
  const count = Math.max(16, Math.round(total / Math.max(0.5, step)));
  const ds = total / count;
  const out: P[] = [];
  let target = 0;
  let travelled = 0;
  let i = 0;
  for (let k = 0; k < count; k++) {
    while (i < n) {
      const a = points[i];
      const b = points[(i + 1) % n];
      const segLen = dist(a, b);
      if (travelled + segLen >= target || segLen < 1e-9) {
        const t = segLen < 1e-9 ? 0 : (target - travelled) / segLen;
        out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
        break;
      }
      travelled += segLen;
      i++;
    }
    target += ds;
  }
  return out;
}

export type { P as ArcPoint };
export const ARC_TAU = TAU;
