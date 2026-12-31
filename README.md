# MH Studioz — Games

Five browser games in one repository, served from the domain root at **https://mh-studioz.github.io/games/**. No accounts, no API keys and no backend: every game runs entirely in the browser and keeps its records on the device.

The site root is a redirect to the shelf, and the repository is published as `MH-Studioz.github.io`, so Pages serves the shelf at `/games/` rather than under a `/repository/` prefix.

**Play:** https://mh-studioz.github.io/games/

| # | Game | What it is | Facts |
| --- | --- | --- | --- |
| 01 | [**DEEP ATLAS**](games/deep-atlas/) | Geography rarity game — name the most obscure real place that fits the prompt | 7,970 places · 5 modes · 3 clocks · daily · party |
| 02 | [**GP 2026**](games/gp26/) | Open-wheel, GT, prototype, hypercar, stock, truck, rally and kart racing | 41 circuits · 10 cars · 2 rally stages · time trial · party |
| 03 | [**BLIND RUN**](public/games/blind-run/) | Procedural ski descent — race friends on one seeded mountain, or ski blind with a navigator | 4 tiers · 13 routes · 8-rider rooms · challenge links |
| 04 | [**TRACE**](games/trace/) | Circuit recognition — one unlabeled centerline, one name | 140 circuits · 10 championships · 3 difficulties · podium archive · daily · party |
| 05 | [**OFF-BEDWARS**](public/games/Off-bedwars/) | Block bed war — break the enemy bed, keep yours, buy from the shop | 3 maps · 7 bots · third person · room codes |

DEEP ATLAS, GP 2026 and TRACE share the same shape: pick a mode, get a seeded set of rounds, answer against a clock, and copy an emoji result grid when the run ends. BLIND RUN is a single-file ski descent with four tiers, thirteen procedural routes and live rooms. Scores, streaks and settings live in `localStorage`; private parties and rooms in every game use a six-digit code over PeerJS, with no account and no server of ours.

## GP 2026

A racing simulator built with TypeScript, Vite and Three.js, shipped in the browser and as a Windows desktop app. Shelf label: **BETA 0.2**.

**Circuits and cars**

- **41 real circuits plus two gravel rally stages** generated from GeoJSON outlines, with elevation, banking, kerbs, run-off, tyre walls, sponsor boards, marshal posts, camera cranes, flag poles, paddock awnings, start lights, a painted grid, rubbered-in racing line, grandstands and DRS zones.
- **Monza rebuilt as a park circuit:** five gravel traps at Rettifilo, both Lesmos, Ascari and Parabolica with the barriers pushed out behind them, a continuous gravel apron, and 870 park trees, cypresses and umbrella pines behind the run-off.
- **Barriers, pit wall and terrain:** each barrier is three stacked bands — concrete plinth, painted red/white/blue panel and steel rail — and follows its own side offset, so it stays closed at gravel traps and tapers. The pit lane has a continuous concrete wall. The terrain edge meets the environment ground without a seam. Flags, cranes, awnings, marshal posts and braking, DRS and sponsor boards are placed from the barrier line and stay out of the pit lane.
- **PBR track surfaces:** asphalt, grass, gravel and concrete each use a procedural PBR set — albedo, normal and roughness maps built in `src/render/surfaceTextures.ts` — with metre-scaled UVs on the road ribbon, run-off, terrain, pit lane and barriers.
- **Ten car classes** with genuinely different physics and their own liveries:
  - **GP Hybrid** — 798 kg turbo-hybrid, maximum downforce.
  - **GP V10** — 760 kg high-revving V10, less aero, higher top speed; shares the 2026 open-wheel shell with the hybrid, scaled to its shorter wheelbase.
  - **GP Junior** — 620 kg entry formula, lower power and grip.
  - **GP GT** — 1,364 kg GT3-style coupe with closed cockpit, ABS-friendly braking and sequential gears.
  - **GP Prototype** — 1,030 kg closed-cockpit hybrid endurance prototype with high-downforce bodywork and ERS.
  - **GP Hypercar** — 1,450 kg road-based hybrid hypercar with active aero, wide bodywork and ERS.
  - **GP Stock** — 1,550 kg full-size stock car with a big rear wing, four-speed gearbox and mechanical grip.
  - **GP Truck** — 2,450 kg Ford F-150-style pickup, rear-wheel drive with a six-speed automatic, a long wheelbase and a high centre of gravity.
  - **GP Rally** — 1,230 kg all-wheel-drive rally hatch with long-travel suspension for the gravel stages.
  - **GP Kart** — 175 kg direct-drive kart, single gear, 115 km/h and no DRS or ERS.

**Modes and setup**

- **Driver Hub:** four routes — Race, Car, Time Trial and Multiplayer — with a local driver profile or guest identity and a live car showcase on the home screen.
- **Car studio:** team and driver identity, paint, five livery patterns, race number, visor tint, aero package, wing angles, brake bias, differential, suspension, ride height and starting compound. The default livery is black and blue, and everything persists locally.
- **Race builder:** choose the race type first (Quick Race, a Weekend with practice, qualifying and a feature race, or a Championship season), then choose the car, tune it in the studio, pick a circuit, and set weather, time of day, AI count (0, 5 or 9), AI difficulty, track-limit strictness, race distance (1–50 laps) and race flags before the standing start.
- **Time Trial:** ideal conditions — dry, daylight, no AI, limits off — with the current car and circuit, a saved best lap and ghost recorded at 20 Hz for each circuit and car class, and a live delta against the stored best.
- **Driver records:** the driver profile keeps race wins, podiums, fastest laps, laps driven and the best lap per circuit and car class on this device; time-trial ghosts replay on the next visit and the record book opens from the profile.
- **Multiplayer:** host a private party and share a six-digit code, or join with one. The host launches the race with the party's circuit and car; every guest enters the same session, and car poses are relayed over PeerJS/WebRTC so party cars appear on track. Party races are humans only, each member starts in a grid box of their own, and every client runs the same lamps against one shared lights-out time. Remote cars are drawn from a short buffer that blends poses so they glide instead of jumping. Lap count, distance, lap times, finishes and penalties travel in the same frames, so every client builds the same timing tower, positions and results, and the results screen updates as the last cars finish.
- **Championship:** an eight-round season — Monza, Monaco, Silverstone, Spa, Suzuka, Interlagos, COTA and the Red Bull Ring — with a fixed roster of the player plus the AI teams. Points go to the top ten (25-18-15-12-10-8-6-4-2-1). The setup panel shows the calendar, the next round and the standings, the results screen shows the points gained and the new table, and NEXT ROUND builds the next circuit. Standings are saved for each driver profile on this device, and NEW SEASON starts again.

**Driving**

- **120 Hz fixed-step physics:** load-sensitive tyre grip, wet and gravel surface grip, tyre temperatures and wear, fuel burn, DRS, ERS, brake bias, differential, suspension and banked corners. Suspension starts at its static settlement so a grid placement or reset never fires a load spike; traction control keeps its lateral margin in corners but lets the rear tyres use almost all their grip on a straight; and turning ABS off really locks the axles under full braking, costing steering and lateral grip.
- **Racecraft and contact:** pure-pursuit AI with braking-distance planning, a follow-the-leader cap that squeezes the field cleanly into the first braking zone, traffic awareness that passes stopped cars even in braking zones, staggered start-lane holding, and a beached-car reset after 4.5 s off track at walking pace. AI steering goes from the requested wheel angle through the planar handling model, with signed yaw and curvature feedback and speed-scaled lookahead. Two-circle capsule hitboxes, bodywork-aware barrier contact and a barrier at the visible edge of the run-off.
- **Standing starts and flags:** five gantry lamps illuminate in sequence, hold red for an unpredictable beat, then go out together; the race clock starts on lights out. Every grid slot has its own painted box, and the field lines up on 8.4 m rows with the right-hand column staggered back. A jump start — moving on the grid before lights out — sends the car back to its box and adds a 5-second penalty. A car stopped on the racing surface raises a yellow flag: nearby AI slows to 55% and the HUD shows a yellow indicator until the sector clears, then a green flag. A lapped car gets a blue flag when a car at least a lap ahead closes within 110 m; the player sees a blue indicator with the passing car's tag, and AI lifts to let it through. Race flags can be switched off in setup, and Time Trial never runs them.
- **Pit stops:** Monza's pit entry, exit and box are explicitly calibrated; pit-lane ribbons stay outside the racing surface, with pit-box detection, speed limiter, tyre changes, wing and brake repairs. AI cars now make real stops: worn tyres or the wrong tyre for the track send them down the pit lane at the 80 km/h limiter, into their box for a 2.6-second service, and back out onto the circuit on the new compound. The stop costs real track time instead of a hidden time addition.
- **Weather:** wet sessions start fully wet with rain and standing water, and the player keeps intermediate or wet tyres when those are chosen. The racing line dries first: a dry-line ribbon appears along it, the water under a car is lower on the line than beside it, rain fades and the asphalt turns from wet gloss to dry. AI starts on full wets and re-plans grip and speed as water drops under its car. When the line dries below half water, the AI on wets comes in for intermediates; it switches to slicks once the track is nearly dry. Slicks lose grip in water, tyres run cooler, and AI pace drops.
- **Driver aids:** traction control, ABS, stability control, automatic gearbox, racing line, difficulty presets, camera modes and full remapping-free keyboard controls. ABS and traction control both act on the default planar handling model: ABS caps braking at axle grip and lets all four wheels turn, while switching it off lets a full pedal demand lock the axle and slide the car straight on.
- **Presentation:** procedural cars are built down to floor fasteners, wing vanes and suspension pushrods; clearcoat paint, woven carbon-fibre and grained rubber use PBR materials; the chase camera sits low behind the rear wing and banks into corners; speed-driven radial motion blur runs through a post-processing chain; sparks spray from the floor at speed, on kerbs, under braking and in gravel; and the ground is displaced into rolling hills whose trees sit on the terrain; soft tyre smoke, dust and wet-weather spray hang behind the cars, flags ripple in the wind, highlights bloom, and a lens pass adds solar flare, soft vignette, fine grain and edge chromatic aberration. The sky is a ray-marched cloud layer: each pixel marches through a drifting noise volume with sun-shadow samples, so cloud bases sit in shade, tops catch the light and the deck changes with weather and time of day; fewer steps run on phones and when adaptive quality lowers. The interface uses the Race Control theme (`src/ui-overhaul.css`): carbon-fibre panels with chamfered corners, condensed italic display type, a red race accent with lime telemetry highlights, a bento-style driver hub, and an SVG speed arc with a gear tile in the telemetry strip. Phone layouts restack the tower, minimap and telemetry clear of the touch pads. Instanced scenery, merged car bodies, low-detail AI wheels, a resolution cap and adaptive pixel ratio keep a full grid smooth; engine, tyre, wind and kerb audio is synthesised with Web Audio.
- **Windows packaging:** Electron build with an NSIS installer and a portable EXE.

| Input | Action |
| --- | --- |
| W / Up | Throttle |
| S / Down | Brake |
| A / D | Steer |
| Shift + A / D | Manual gear down / up |
| Space | DRS (in a DRS zone) |
| C | Camera |
| M | Mute |
| R | Reset to track |
| Esc | Pause |

Manual gearbox and clutch are optional in Settings.

## BLIND RUN

A single-file ski descent at [`/games/blind-run/`](public/games/blind-run/): procedurally generated mountains, live race rooms and the original blind-navigator mode. The whole game is `public/games/blind-run/index.html`; there is no build step, no dependency install and no external asset.

**Four tiers, thirteen routes**

Every descent is built from a six-digit seed and one route style from its tier. The same seed rebuilds the same route, palette, gates, trees, rocks, chutes, grade, fog and snow on every screen, so a room or a challenge link hands everyone the exact same line.

| Tier | Routes | Length | Gates | Fog | Signature terrain |
| --- | --- | --- | --- | --- | --- |
| **EASY** | Glade, Forest, Traverse | 900–1,020 m | 7–9 | 28 m | Wide and forgiving; sunlit rollers, tree bands or long open swings |
| **INTERMEDIATE** | Forest, Traverse, Glade | 1,220–1,380 m | 9–11 | 20 m | Balanced gates, denser tree bands and rolling snow |
| **HARD** | Rock Garden, Couloir, Traverse | 1,520–1,680 m | 12–13 | 16 m | Steep and tight; boulder fields, walled chutes and exposed turns |
| **EXPERT** | Night Ridge, Ice Couloir, Whiteout, Ridge | 1,780–1,940 m | 15 | 8–13 m | Long and dark; blue ice, night silhouettes, deep snow and cliff-edge ridges |

Gate count can trim on a very short seed. Generated length, grade, route style, gate swing, obstacle placement and palette all come from the seed.

**Modes**

- **Solo:** pick a tier, ski the mountain with gate calls, then replay the run or copy a challenge link.
- **Race room:** the host picks the tier and owns the seed and roster. Up to eight riders join with a six-digit code; a 4.2-second countdown starts everyone together. Each browser simulates its own skier and streams position at 10 Hz, with a live placing panel and a final table of times, gates and crashes. **Rematch** keeps the mountain; **New mountain** rebuilds the same code with a fresh seed.
- **Blind pair:** the host skis with the tier's fog and no map; the navigator joins with the same code and sees the whole seeded mountain. The host drops in, the navigator talks them through the gates.
- **Challenge links:** a solo finish can copy `?d=<tier>&s=<seed>&t=<time>`. Opening it sets the tier, rebuilds that seed and compares the finisher against the target time.
- **One file:** no build, no package install and no assets; rooms use PeerJS/WebRTC and the game keeps names and records in `localStorage`.

| Input | Action |
| --- | --- |
| Touch pad | Steer, brake and tuck on touch devices |
| A / D or Left / Right | Steer |
| W / Up | Tuck |
| S / Down | Brake |
| 1–4 | Pick a difficulty on the title screen |
| R | Host a race room; again or rematch on results |
| Enter | Host a blind pair; start the room |
| J | Join a room |
| S | Solo run on the title screen |
| Space | Watch the replay; change replay speed |
| M | Mute |
| Esc | Back, leave the room, or bail out of a run |

## DEEP ATLAS

A self-contained geography rarity game at [`/games/deep-atlas/`](games/deep-atlas/): seven timed prompts per round, five modes plus a private party, three difficulty clocks, typo-tolerant answers, inverse-rarity depth scoring and a shareable emoji scorecard.

The bundled database holds **7,970 places** — 195 countries, 5,082 cities, 1,060 rivers, 744 lakes, 627 peaks and 262 islands — and needs no API keys. The atlas is loaded after first paint, so the home screen appears from a small entry chunk while the geography tables stream in behind it. Day #1 is Monday 23 November, and the daily set rolls over at local midnight.

## TRACE

A circuit-recognition game at [`/games/trace/`](games/trace/): one unlabeled centerline, one name.

- **140 circuits** across F1, F2, F3, F4, WEC, NASCAR and IndyCar — 40 real GPS traces from the racing game's track data plus 100 hand-traced ovals, airfield, street, historic and national road courses.
- **Ten championships:** each series on its own, plus **MIXED** (all seven), **FEEDER** (F2/F3/F4) and **AMERICAN** (NASCAR/IndyCar). A championship run draws eight circuits from its pool in a fresh order.
- **Podium archive:** every round of the 2024 and 2025 F1 seasons with its top three, teams and gaps, next to the circuit outline. Pick a season, pick a Grand Prix.
- **Four modes:** championship, the shared daily trace (a date seed, so everyone reads the same eight outlines until local midnight), private parties and the podium archive. The host picks the championship and difficulty, the six-digit code admits guests, every browser starts the same eight circuit ids, and scores stream into a live board and final standings.
- **Three difficulties** — ROOKIE, PRO and LEGEND, which rotates and flips the line — changing guesses, clock, country hint and score multiplier. Answers are typo-tolerant and accept city and short-name aliases.
- **Results** copy out as an emoji share grid; streak and best-run records stay in `localStorage`.

The schematic outlines are hand-traced from the real layouts and normalised to a common box; `scripts/gen-trace-circuits.mjs` rebuilds `games/trace/data/circuits.json` from the GPS GeoJSON plus those traces. Podium results come from the Wikipedia race classifications. **TRACE 1.0** is tagged `trace-v1` and the Tab/autofill fix is `trace-v1.0.1`; this build widens the circuit set and adds the podium archive. It ships as the Pages build — there are no downloadable assets, the browser game is the release.

## Development

Requires Node.js 20+.

```bash
npm ci
npm run dev        # Vite dev server on http://127.0.0.1:5173
npm run typecheck  # tsc --noEmit
npm run build      # typecheck, then build every page into dist/
npm run preview    # serve the built bundle
```

GP 2026, DEEP ATLAS and TRACE are separate Vite inputs, so one `npm run dev` serves the whole site; BLIND RUN is a single static page copied from `public/`.

| Page | Dev URL |
| --- | --- |
| Shelf | `http://127.0.0.1:5173/games/` |
| GP 2026 | `http://127.0.0.1:5173/games/gp26/` |
| DEEP ATLAS | `http://127.0.0.1:5173/games/deep-atlas/` |
| TRACE | `http://127.0.0.1:5173/games/trace/` |
| BLIND RUN | `http://127.0.0.1:5173/games/blind-run/` |

The site root (`/`) is a redirect page to the shelf, matching GitHub Pages. The production bundle uses relative asset paths and is written to `dist/`.

Adding a Vite page means adding it to the `rollupOptions.input` list in `vite.config.ts`; a page that is not listed there is simply absent from the build. Static pages such as BLIND RUN live under `public/` and are copied as-is. Either way, a new page needs its shelf link.

### Windows desktop (GP 2026)

```bash
npm run desktop:dev
npm run desktop:build
```

`desktop:build` writes the NSIS installer and a portable `.exe` to `release/`. GP 2026 is in beta: the shelf labels it BETA 0.2, the release tagged `v0.1.0-beta.2` carries `GP2026-0.1.0-beta.2-setup.exe` and `GP2026-0.1.0-beta.2-portable.exe`, and TRACE is the release tagged `trace-v1.0.1`, the bug-fix pass on top of `trace-v1`.

## Deployment

`.github/workflows/deploy.yml` builds `dist/` and publishes it to GitHub Pages on every push to `main`, at **https://mh-studioz.github.io/**. The repository name is what gives the site the domain root, so Pages serves `/games/` instead of a repository prefix.

The workflow needs **Settings → Pages → Source: GitHub Actions** once. It runs `npm ci`, `npm run build`, `actions/configure-pages`, then uploads `dist/` and deploys it. Because the whole site is one artifact, a push that only touches one game still rebuilds and redeploys all five.

Old `mh-studioz.github.io/apex-gp-2026/...` links, and bare `/deep-atlas/` links, return `public/404.html`, which forwards them to the matching new path (`/games/`, `/games/deep-atlas/`, `/games/gp26/` or `/assets/...`).

## Project layout

```
src/            GP 2026 source
  ai/           opponent drivers and racecraft
  audio/        Web Audio synthesis
  game/         session flow, timing, results, ghosts
  garage/       config, liveries, preview
  physics/      vehicle, tyres, aero, setup, settings
  render/       track mesh, cars, environment, cameras
  tracks/       GeoJSON loading and track maths
  ui/           driver hub, race builder, garage, HUD, minimap, pause, multiplayer
electron/       desktop main process and preload
games/
  index.html    the shelf
  gp26/         GP 2026 page and entry
  deep-atlas/   DEEP ATLAS page, its atlas data and source
  trace/        TRACE page, source, data/circuits.json and data/podiums.json
scripts/        gen-trace-circuits.mjs (rebuilds the TRACE dataset)
public/        circuits, car model, audio, share images, the one-file BLIND RUN game and 404.html (old-link forwarder)
```

## Privacy

There are no accounts, no analytics and no server. Names, settings, streaks, best runs, ski seeds, challenge times and party identity are stored in the browser's `localStorage`. Party features and BLIND RUN rooms open a PeerJS/WebRTC connection directly between the players' browsers, brokered by the public PeerJS signalling service; nothing is stored remotely.

## Credits

- Circuit outlines: [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits), MIT, © 2019–2025 Tomislav Bacinger.
- Car model: [“F1 2026 concept (polygon model)”](https://sketchfab.com/3d-models/f1-2026-concept-polygon-model-ea3bde709b1e4dc9b0ec8557d106ed42) by [Qvist_designs](https://sketchfab.com/Qvist_designs), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), sourced via [BadCodesGG/interactive-f1](https://github.com/BadCodesGG/interactive-f1).
- Engine loop: OpenGameArt, CC0.
- TRACE circuit outlines reuse the repository's GPS circuit data, plus hand-traced schematics for ovals, street courses and road courses the GeoJSON does not carry. Podium results are derived from Wikipedia's Formula One race classifications (CC BY-SA 4.0).
- Everything else, including the procedural fallback car, the tyre-screech audio, the DEEP ATLAS place database, the BLIND RUN procedural mountains and skier renderer, and the TRACE outlines, was created for these projects.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for full attribution.

## Trademark notice

These are original, unofficial projects. They are not associated with, approved by or endorsed by Formula One Licensing B.V., the FIA, any racing series, team, circuit operator or mapping provider. “F1”, “FORMULA 1”, “FIA FORMULA ONE WORLD CHAMPIONSHIP”, “GRAND PRIX” and related marks are trademarks of their respective owners. Real circuit, city and country names are used only as factual geographic references. All teams, drivers, car classes and party names in the games are fictional.

## License

The source code is released under the [MIT License](LICENSE). Third-party assets keep their own licenses as listed above.
