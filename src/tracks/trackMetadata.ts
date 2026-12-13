import type { TrackMeta } from './types';

/**
 * Real-world overlays that the raw GPS trace cannot carry: elevation, banking,
 * night lighting, pit lane placement and official DRS zones.
 * Keys are circuit IDs from circuits.geojson.
 */
export const TRACK_METADATA: Record<string, TrackMeta> = {
  // ---- Signature elevation / banking circuits -------------------------
  'nl-1948': {
    width: 11.8,
    // Zandvoort: 18 degrees at Turn 3 (Hugenholtzbocht) and 18 degrees at
    // Turn 14 (Arie Luyendykbocht), snapped onto the real corner geometry.
    banking: [
      { at: 0.13, deg: 18, spread: 0.032, snapWindow: 0.06 },
      { at: 0.94, deg: 18, spread: 0.03, snapWindow: 0.07 },
    ],
    elevation: [
      { at: 0.0, height: 6 },
      { at: 0.16, height: 13 },
      { at: 0.34, height: 19 },
      { at: 0.52, height: 12 },
      { at: 0.7, height: 21 },
      { at: 0.86, height: 11 },
      { at: 1.0, height: 6 },
    ],
    drs: [
      [0.02, 0.1],
      [0.52, 0.6],
    ],
  },
  'be-1925': {
    width: 14,
    // Spa's pit lane runs the length of the main straight, from the exit of the
    // Bus Stop chicane to the merge before Eau Rouge. The default entry (0.86)
    // started before the chicane, so the lane followed the track through it and
    // folded back on itself at a 5 m radius. Open the lane after the chicane
    // has unwound (0.93) and keep the long run to the exit.
    pitEntry: 0.93,
    pitBox: 0.972,
    // Spa: the Eau Rouge / Raidillon climb, 30 m of vertical gain in ~600 m,
    // then the long descent to Les Combes and the Ardennes roll.
    elevation: [
      { at: 0.0, height: 28 },
      { at: 0.08, height: 28 },
      { at: 0.14, height: 39 },
      { at: 0.21, height: 79 },
      { at: 0.3, height: 92 },
      { at: 0.42, height: 87 },
      { at: 0.55, height: 68 },
      { at: 0.68, height: 61 },
      { at: 0.8, height: 47 },
      { at: 0.9, height: 33 },
      { at: 1.0, height: 28 },
    ],
    drs: [
      [0.12, 0.21],
      [0.61, 0.69],
    ],
  },
  'us-2012': {
    width: 13.5,
    // The OSM ring starts at the final loop, so the default box (0.972) sat on
    // the tight loop and the lane turned at about 11 m radius. Run the lane
    // down the main straight instead, where it is a straight 9 m road: entry
    // after the last hairpin, box in the middle, and a long merge before the
    // final corners.
    pitEntry: 0.73,
    pitExit: 0.93,
    pitBox: 0.86,
    // COTA: 41 m climb from the start/finish into the Turn 1 hairpin.
    elevation: [
      { at: 0.0, height: 0 },
      { at: 0.035, height: 5 },
      { at: 0.075, height: 40 },
      { at: 0.12, height: 39 },
      { at: 0.2, height: 28 },
      { at: 0.34, height: 19 },
      { at: 0.5, height: 12 },
      { at: 0.66, height: 17 },
      { at: 0.8, height: 9 },
      { at: 0.92, height: 4 },
      { at: 1.0, height: 0 },
    ],
    banking: [{ at: 0.62, deg: 6, spread: 0.02 }],
    drs: [
      [0.02, 0.07],
      [0.51, 0.59],
    ],
  },
  'jp-1962': {
    width: 12.6,
    overpass: true,
    // Suzuka's true figure-of-eight: the back straight passes over the
    // start/finish straight at 7.5 m before diving into 130R.
    elevation: [
      { at: 0.0, height: 5 },
      { at: 0.1, height: 12 },
      { at: 0.22, height: 7 },
      { at: 0.36, height: 18 },
      { at: 0.5, height: 13 },
      { at: 0.62, height: 22 },
      { at: 0.78, height: 11 },
      { at: 0.9, height: 16 },
      { at: 1.0, height: 5 },
    ],
    drs: [
      [0.45, 0.53],
      [0.05, 0.11],
    ],
  },
  'mc-1929': {
    width: 10.4,
    elevation: [
      { at: 0.0, height: 18 },
      { at: 0.12, height: 28 },
      { at: 0.26, height: 49 },
      { at: 0.36, height: 31 },
      { at: 0.52, height: 44 },
      { at: 0.64, height: 21 },
      { at: 0.78, height: 37 },
      { at: 0.9, height: 24 },
      { at: 1.0, height: 18 },
    ],
    drs: [[0.88, 0.957]],
  },
  'it-1922': {
    width: 13,
    // Monza's pit lane runs from the exit of Parabolica to the end of the
    // main straight. This outline puts the timing line inside the Rettifilo
    // kink, so a lane that ran on to 0.048 had to follow the track through
    // Turn 1 and Curva Grande: the offset folded back on itself at a 4 m
    // radius and the car was thrown across the chicane. End the lane on the
    // straight, before the turn-in.
    // Open the lane after the Parabolica has unwound, not on its exit kerb.
    pitEntry: 0.885,
    pitExit: 0.993,
    pitBox: 0.974,
    // Real Monza run-off: a wide gravel trap at the Rettifilo, the two
    // Lesmos, Ascari and Parabolica, instead of one 6.5 m strip everywhere.
    // These follow the ten shipped circuit outlines and name the outside of
    // each corner explicitly; the old entries were centred on the imported
    // OSM geometry and applied to both sides, which put a 25 m gravel fan
    // across the pit lane at the Parabolica exit and a trap on the back
    // straight where Monza has none.
    runoffZones: [
      { at: 0.113, width: 15, spread: 0.008, side: -1 },
      { at: 0.318, width: 11, spread: 0.0065, side: -1 },
      { at: 0.383, width: 11, spread: 0.0065, side: -1 },
      { at: 0.645, width: 13, spread: 0.008, side: 1 },
      { at: 0.855, width: 15, spread: 0.009, side: -1 },
    ],
    banking: [{ at: 0.9, deg: 7, spread: 0.025, snapWindow: 0.05 }],
    elevation: [
      { at: 0.0, height: 10 },
      { at: 0.25, height: 8 },
      { at: 0.55, height: 12 },
      { at: 0.78, height: 9 },
      { at: 1.0, height: 10 },
    ],
    drs: [
      [0.55, 0.62],
      [0.88, 0.94],
    ],
  },
  'az-2016': {
    width: 12,
    elevation: [
      { at: 0.0, height: -2 },
      { at: 0.12, height: 2 },
      { at: 0.32, height: 8 },
      { at: 0.5, height: 1 },
      { at: 0.68, height: 19 },
      { at: 0.8, height: 6 },
      { at: 1.0, height: -2 },
    ],
    drs: [[0.85, 0.94]],
  },
  'at-1969': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 19 },
      { at: 0.18, height: 34 },
      { at: 0.4, height: 17 },
      { at: 0.62, height: 36 },
      { at: 0.82, height: 24 },
      { at: 1.0, height: 19 },
    ],
  },
  'br-1940': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 10 },
      { at: 0.14, height: 28 },
      { at: 0.3, height: 17 },
      { at: 0.46, height: 8 },
      { at: 0.62, height: 20 },
      { at: 0.78, height: 11 },
      { at: 1.0, height: 10 },
    ],
    drs: [
      [0.06, 0.12],
      [0.7, 0.76],
    ],
  },
  'it-1953': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 9 },
      { at: 0.2, height: 23 },
      { at: 0.45, height: 16 },
      { at: 0.62, height: 31 },
      { at: 0.8, height: 19 },
      { at: 1.0, height: 9 },
    ],
    drs: [
      [0.05, 0.11],
      [0.42, 0.49],
    ],
  },
  'mx-1962': {
    width: 13,
    elevation: [
      { at: 0.0, height: 12 },
      { at: 0.2, height: 6 },
      { at: 0.5, height: 10 },
      { at: 0.8, height: 4 },
      { at: 1.0, height: 12 },
    ],
  },
  'gb-1948': {
    width: 14,
    elevation: [
      { at: 0.0, height: 12 },
      { at: 0.16, height: 20 },
      { at: 0.38, height: 13 },
      { at: 0.58, height: 22 },
      { at: 0.8, height: 15 },
      { at: 1.0, height: 12 },
    ],
    drs: [
      [0.06, 0.13],
      [0.48, 0.55],
    ],
  },
  'sg-2008': {
    width: 11,
    night: true,
    elevation: [{ at: 0, height: 3 }, { at: 0.5, height: 5 }, { at: 1, height: 3 }],
  },
  'bh-2002': {
    width: 13,
    night: true,
    elevation: [
      { at: 0, height: 5 },
      { at: 0.25, height: 7 },
      { at: 0.5, height: 4 },
      { at: 1, height: 5 },
    ],
  },
  'ae-2009': { width: 12.5, night: true },
  'sa-2021': {
    width: 12.2,
    night: true,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.22, height: 9 },
      { at: 0.4, height: 5 },
      { at: 0.62, height: 12 },
      { at: 0.8, height: 6 },
      { at: 1.0, height: 2 },
    ],
    drs: [
      [0.2, 0.29],
      [0.58, 0.65],
    ],
  },
  'qa-2004': {
    width: 12,
    night: true,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.3, height: 3 },
      { at: 0.6, height: 2 },
      { at: 0.85, height: 4 },
      { at: 1.0, height: 2 },
    ],
  },
  'us-2023': {
    width: 12.5,
    night: true,
    elevation: [{ at: 0, height: 2 }, { at: 0.5, height: 3 }, { at: 1, height: 2 }],
    drs: [[0.36, 0.44]],
  },
  'fr-1969': {
    width: 13.5,
    // Paul Ricard is cut into the Provençal plateau; the long Mistral straight
    // runs almost level while the infield dips a few metres.
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.18, height: 3 },
      { at: 0.38, height: 2.5 },
      { at: 0.58, height: 4 },
      { at: 0.8, height: 3 },
      { at: 1.0, height: 2 },
    ],
  },
  'ru-2014': {
    width: 13,
    // Sochi is built on flat parkland around the Olympic village.
    elevation: [
      { at: 0.0, height: 1 },
      { at: 0.25, height: 2 },
      { at: 0.5, height: 1.5 },
      { at: 0.75, height: 3 },
      { at: 1.0, height: 1 },
    ],
  },
  'tr-2005': {
    width: 12.5,
    // Istanbul: the long back straight falls away from Turn 8 and climbs back
    // towards the start/finish, about 18 m of relief.
    elevation: [
      { at: 0.0, height: 18 },
      { at: 0.15, height: 26 },
      { at: 0.3, height: 22 },
      { at: 0.46, height: 34 },
      { at: 0.62, height: 36 },
      { at: 0.78, height: 27 },
      { at: 0.9, height: 21 },
      { at: 1.0, height: 18 },
    ],
  },
  'my-1999': {
    width: 13,
    // Sepang rolls through palm plantations: a long rise to Turn 5 then a
    // downhill sweep to the final hairpin.
    elevation: [
      { at: 0.0, height: 10 },
      { at: 0.16, height: 16 },
      { at: 0.32, height: 24 },
      { at: 0.48, height: 18 },
      { at: 0.64, height: 26 },
      { at: 0.8, height: 17 },
      { at: 1.0, height: 10 },
    ],
  },
  'es-1991': {
    width: 12.8,
    // Barcelona: a shallow dip through Turn 2 and the climb up to Turn 9.
    elevation: [
      { at: 0.0, height: 0 },
      { at: 0.12, height: 2 },
      { at: 0.3, height: 1 },
      { at: 0.5, height: 8 },
      { at: 0.68, height: 6 },
      { at: 0.85, height: 2 },
      { at: 1.0, height: 0 },
    ],
  },
  'de-1927': {
    width: 13,
    // The modern Nürburgring GP loop drops into the valley and climbs back to
    // the Mercedes-Arena section.
    elevation: [
      { at: 0.0, height: 8 },
      { at: 0.18, height: 15 },
      { at: 0.36, height: 11 },
      { at: 0.55, height: 20 },
      { at: 0.72, height: 14 },
      { at: 0.88, height: 10 },
      { at: 1.0, height: 8 },
    ],
  },
  'de-1932': {
    width: 12.5,
    // Hockenheim sits in the flat Rhine valley.
    elevation: [
      { at: 0.0, height: 1 },
      { at: 0.3, height: 2 },
      { at: 0.55, height: 1.5 },
      { at: 0.8, height: 2.5 },
      { at: 1.0, height: 1 },
    ],
  },
  'pt-2008': {
    width: 12.5,
    // Portimão is the rollercoaster: the crest into Turn 1 then the plunge to
    // the hairpin and the climb back up the final corner.
    elevation: [
      { at: 0.0, height: 18 },
      { at: 0.14, height: 30 },
      { at: 0.28, height: 22 },
      { at: 0.46, height: 38 },
      { at: 0.62, height: 26 },
      { at: 0.8, height: 32 },
      { at: 1.0, height: 18 },
    ],
  },
  'it-1914': {
    width: 13,
    // Mugello climbs and falls through the Tuscan hills all lap long.
    elevation: [
      { at: 0.0, height: 18 },
      { at: 0.16, height: 30 },
      { at: 0.34, height: 22 },
      { at: 0.52, height: 42 },
      { at: 0.7, height: 32 },
      { at: 0.86, height: 24 },
      { at: 1.0, height: 18 },
    ],
  },
  'es-2026': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 4 },
      { at: 0.2, height: 9 },
      { at: 0.42, height: 6 },
      { at: 0.62, height: 13 },
      { at: 0.82, height: 8 },
      { at: 1.0, height: 4 },
    ],
  },
  'au-1953': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 3 },
      { at: 0.22, height: 5 },
      { at: 0.45, height: 4 },
      { at: 0.68, height: 6 },
      { at: 0.86, height: 4 },
      { at: 1.0, height: 3 },
    ],
  },
  'ca-1978': {
    width: 13.5,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.3, height: 3 },
      { at: 0.55, height: 2.5 },
      { at: 0.8, height: 4 },
      { at: 1.0, height: 2 },
    ],
  },
  'cn-2004': {
    width: 13,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.24, height: 3 },
      { at: 0.5, height: 2 },
      { at: 0.74, height: 3.5 },
      { at: 1.0, height: 2 },
    ],
  },
  'hu-1986': {
    width: 12.5,
    // The Hungaroring sits in a natural bowl, so every lap dips and climbs.
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.18, height: 8 },
      { at: 0.36, height: 4 },
      { at: 0.54, height: 12 },
      { at: 0.72, height: 7 },
      { at: 0.88, height: 4 },
      { at: 1.0, height: 2 },
    ],
  },
  'br-1977': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 1 },
      { at: 0.28, height: 2 },
      { at: 0.55, height: 1.5 },
      { at: 0.8, height: 2.5 },
      { at: 1.0, height: 1 },
    ],
  },
  'us-2022': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.2, height: 4 },
      { at: 0.42, height: 3 },
      { at: 0.66, height: 5 },
      { at: 0.85, height: 3 },
      { at: 1.0, height: 2 },
    ],
  },
  'ar-1952': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 1 },
      { at: 0.3, height: 2 },
      { at: 0.6, height: 1.5 },
      { at: 0.85, height: 2.5 },
      { at: 1.0, height: 1 },
    ],
  },
  'us-1956': {
    width: 13,
    // Watkins Glen drops through the Esses and climbs back up the boot.
    elevation: [
      { at: 0.0, height: 8 },
      { at: 0.18, height: 15 },
      { at: 0.36, height: 11 },
      { at: 0.55, height: 24 },
      { at: 0.72, height: 16 },
      { at: 0.88, height: 11 },
      { at: 1.0, height: 8 },
    ],
  },
  'za-1961': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 6 },
      { at: 0.2, height: 10 },
      { at: 0.4, height: 7 },
      { at: 0.6, height: 13 },
      { at: 0.8, height: 9 },
      { at: 1.0, height: 6 },
    ],
  },
  'us-1909': {
    width: 13,
    elevation: [
      { at: 0.0, height: 1 },
      { at: 0.3, height: 2 },
      { at: 0.6, height: 1 },
      { at: 0.85, height: 2 },
      { at: 1.0, height: 1 },
    ],
  },
  'fr-1960': {
    width: 13,
    elevation: [
      { at: 0.0, height: 2 },
      { at: 0.22, height: 4 },
      { at: 0.45, height: 3 },
      { at: 0.68, height: 5 },
      { at: 0.86, height: 3 },
      { at: 1.0, height: 2 },
    ],
  },
  'pt-1972': {
    width: 12.5,
    elevation: [
      { at: 0.0, height: 8 },
      { at: 0.22, height: 14 },
      { at: 0.44, height: 10 },
      { at: 0.66, height: 18 },
      { at: 0.84, height: 12 },
      { at: 1.0, height: 8 },
    ],
  },
  'rally-silverpine': {
    width: 8.8,
    surface: 'gravel',
    elevation: [
      { at: 0.0, height: 18 },
      { at: 0.12, height: 34 },
      { at: 0.28, height: 26 },
      { at: 0.45, height: 42 },
      { at: 0.63, height: 31 },
      { at: 0.8, height: 48 },
      { at: 1.0, height: 18 },
    ],
  },
  'rally-red-mesa': {
    width: 9.2,
    surface: 'gravel',
    elevation: [
      { at: 0.0, height: 26 },
      { at: 0.18, height: 38 },
      { at: 0.36, height: 22 },
      { at: 0.54, height: 46 },
      { at: 0.72, height: 34 },
      { at: 0.9, height: 52 },
      { at: 1.0, height: 26 },
    ],
  },
};

/**
 * Run-off width per circuit, metres from the asphalt edge to the barrier.
 * Street circuits put the wall a couple of metres off the racing line; a
 * permanent circuit leaves gravel or tarmac run-off. Circuits not listed fall
 * back to the old 6.15 m constant.
 */
const TRACK_RUNOFF: Record<string, number> = {
  'mc-1929': 2.4,
  'sg-2008': 2.2,
  'az-2016': 2.6,
  'sa-2021': 3.4,
  'us-2023': 3.2,
  'us-2022': 3.8,
  'es-2026': 4.0,
  'nl-1948': 6.0,
  'be-1925': 7.5,
  'us-2012': 7.0,
  'jp-1962': 6.0,
  'it-1922': 6.5,
  'at-1969': 6.5,
  'br-1940': 5.5,
  'it-1953': 5.0,
  'mx-1962': 6.0,
  'gb-1948': 7.5,
  'bh-2002': 8.0,
  'ae-2009': 6.0,
  'qa-2004': 7.0,
  'fr-1969': 8.5,
  'ru-2014': 6.0,
  'tr-2005': 7.0,
  'my-1999': 7.0,
  'es-1991': 6.0,
  'de-1927': 6.5,
  'de-1932': 6.0,
  'pt-2008': 7.0,
  'it-1914': 6.5,
  'au-1953': 6.5,
  'ca-1978': 5.5,
  'cn-2004': 7.0,
  'hu-1986': 5.5,
  'br-1977': 5.5,
  'ar-1952': 6.0,
  'us-1909': 6.5,
  'us-1956': 7.0,
  'za-1961': 6.0,
  'fr-1960': 6.5,
  'pt-1972': 6.5,
  'in-2011': 7.0,
  'rally-silverpine': 9.5,
  'rally-red-mesa': 9.5,
};

/** Metadata lookup that tolerates name matching for supplemental circuits. */
export function getTrackMeta(id: string, name: string): TrackMeta {
  let meta: TrackMeta;
  if (TRACK_METADATA[id]) {
    meta = TRACK_METADATA[id];
  } else {
    const lower = name.toLowerCase();
    if (lower.includes('buddh')) {
      meta = {
        width: 12.5,
        elevation: [
          { at: 0, height: 8 },
          { at: 0.22, height: 16 },
          { at: 0.45, height: 9 },
          { at: 0.7, height: 14 },
          { at: 1, height: 8 },
        ],
        drs: [[0.94, 0.99]],
      };
    } else if (lower.includes('madrid')) {
      meta = { width: 12.5 };
    } else {
      meta = {};
    }
  }
  return { ...meta, runoff: meta.runoff ?? TRACK_RUNOFF[id] ?? 6.15 };
}
