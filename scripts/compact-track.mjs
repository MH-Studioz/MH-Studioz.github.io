// Compact a raw circuit GeoJSON before adding it to GP 2026.
//
// A GPS/OSM export can carry tens of thousands of points, but the game samples
// the centreline every 5 m and only needs enough vertices to describe the
// corners. This script keeps the longest LineString, simplifies it in metres,
// rounds to six decimal places (~0.1 m) and writes a small FeatureCollection.
//
// Usage:
//   node scripts/compact-track.mjs raw.geojson --id us-2012 \
//     --name "Circuit of the Americas" --location Austin --opened 2012 \
//     --length 5513 --tolerance 1 --out public/assets/tracks/us-2012.geojson
//
// Add --catalog public/assets/tracks/circuits.geojson to upsert the feature
// into the main catalog instead of writing a separate file. Afterwards add the
// id to F1_TRACK_IDS in src/tracks/geojsonLoader.ts and give it width, run-off,
// elevation and DRS data in src/tracks/trackMetadata.ts.
import { readFile, writeFile, stat } from 'node:fs/promises';

const args = process.argv.slice(2);
const input = args.find((arg) => !arg.startsWith('--') && !args[args.indexOf(arg) - 1]?.startsWith('--'));
if (!input) {
  console.error(
    'Usage: node scripts/compact-track.mjs <raw.geojson> --id <id> [--name ...] [--length m] [--tolerance m] [--out file | --catalog file]',
  );
  process.exit(1);
}

function option(name, fallback = '') {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] && !args[index + 1].startsWith('--') ? args[index + 1] : fallback;
}

const id = option('id');
if (!id) {
  console.error('--id is required: it is the key used by F1_TRACK_IDS and TRACK_METADATA.');
  process.exit(1);
}
const tolerance = Math.max(0, Number(option('tolerance', '1')) || 0);
const catalogPath = option('catalog');
const outPath = option('out', catalogPath ? '' : `public/assets/tracks/${id}.geojson`);

const raw = JSON.parse(await readFile(input, 'utf8'));
const candidates = [];
function collect(value) {
  if (!value || typeof value !== 'object') return;
  if (value.type === 'FeatureCollection') {
    for (const feature of value.features ?? []) collect(feature);
    return;
  }
  if (value.type === 'Feature') {
    collect(value.geometry);
    return;
  }
  if (value.type === 'LineString') {
    const coords = value.coordinates;
    if (Array.isArray(coords) && coords.length >= 3) candidates.push(coords);
    return;
  }
  if (value.type === 'MultiLineString') {
    for (const line of value.coordinates ?? []) collect({ type: 'LineString', coordinates: line });
    return;
  }
  if (value.type === 'GeometryCollection') {
    for (const geometry of value.geometries ?? []) collect(geometry);
  }
}
collect(raw);
if (candidates.length === 0) {
  console.error('No LineString found in the input. Export the track as a LineString or MultiLineString.');
  process.exit(1);
}

const R = 6371000;
const RAD = Math.PI / 180;
function project(coords) {
  let lon0 = 0;
  let lat0 = 0;
  for (const [lon, lat] of coords) {
    lon0 += lon;
    lat0 += lat;
  }
  lon0 /= coords.length;
  lat0 /= coords.length;
  const mx = R * RAD * Math.cos(lat0 * RAD);
  const mz = R * RAD;
  return coords.map(([lon, lat]) => ({ x: (lon - lon0) * mx, z: (lat - lat0) * mz, lon, lat }));
}

function ringLength(points) {
  let length = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    length += Math.hypot(b.x - a.x, b.z - a.z);
  }
  return length;
}

// Ramer-Douglas-Peucker: keep the vertices that carry the shape, drop the rest.
function simplify(points, epsilon) {
  if (points.length <= 2) return points;
  let maxDistance = 0;
  let best = 0;
  const a = points[0];
  const b = points[points.length - 1];
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const lengthSq = dx * dx + dz * dz;
  for (let i = 1; i < points.length - 1; i += 1) {
    const p = points[i];
    let t = lengthSq > 0 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / lengthSq : 0;
    t = Math.max(0, Math.min(1, t));
    const distance = Math.hypot(p.x - (a.x + dx * t), p.z - (a.z + dz * t));
    if (distance > maxDistance) {
      maxDistance = distance;
      best = i;
    }
  }
  if (maxDistance <= epsilon) return [a, b];
  const left = simplify(points.slice(0, best + 1), epsilon);
  const right = simplify(points.slice(best), epsilon);
  return [...left.slice(0, -1), ...right];
}

const measured = candidates
  .map((coords) => ({ coords, points: project(coords), length: ringLength(project(coords)) }))
  .sort((a, b) => b.length - a.length);
const chosen = measured[0];
let ring = chosen.coords;
const first = ring[0];
const last = ring[ring.length - 1];
const closed = Math.abs(first[0] - last[0]) < 1e-9 && Math.abs(first[1] - last[1]) < 1e-9;
if (closed) ring = ring.slice(0, -1);

const projected = project(ring);
const kept = simplify(projected, tolerance);
const simplified = kept.map((p) => [Number(p.lon.toFixed(6)), Number(p.lat.toFixed(6))]);
// The loader closes the ring itself; keeping the first point at the end would
// create a zero-length segment at the start/finish line.
const coordinates = simplified;
const officialLength = Number(option('length', '0')) || Math.round(ringLength(project(coordinates)));

const feature = {
  type: 'Feature',
  properties: {
    id,
    Name: option('name', id),
    Location: option('location', ''),
    opened: Number(option('opened', '0')) || 0,
    length: officialLength,
  },
  geometry: { type: 'LineString', coordinates },
};

if (outPath) {
  await writeFile(outPath, `${JSON.stringify({ type: 'FeatureCollection', features: [feature] }, null, 0)}\n`);
  const size = (await stat(outPath)).size;
  console.log(
    `${id}: ${ring.length} -> ${coordinates.length} points (${tolerance} m tolerance), ` +
      `${(Buffer.byteLength(JSON.stringify(raw)) / 1024).toFixed(0)} KiB -> ${(size / 1024).toFixed(1)} KiB`,
  );
  console.log(`wrote ${outPath}`);
}

if (catalogPath) {
  let catalog;
  try {
    catalog = JSON.parse(await readFile(catalogPath, 'utf8'));
  } catch {
    catalog = { type: 'FeatureCollection', features: [] };
  }
  const features = Array.isArray(catalog.features) ? catalog.features : [];
  const index = features.findIndex((f) => String(f.properties?.id ?? '') === id);
  if (index >= 0) features[index] = feature;
  else features.push(feature);
  catalog.type = 'FeatureCollection';
  catalog.features = features;
  await writeFile(catalogPath, `${JSON.stringify(catalog, null, 0)}\n`);
  const size = (await stat(catalogPath)).size;
  console.log(`upserted ${id} in ${catalogPath} (${(size / 1024).toFixed(1)} KiB total)`);
}

if (!outPath && !catalogPath) {
  console.error('Choose either --out <file> or --catalog <file>.');
  process.exit(1);
}
console.log('Next: add the id to F1_TRACK_IDS and add width/run-off/elevation/DRS to TRACK_METADATA.');
