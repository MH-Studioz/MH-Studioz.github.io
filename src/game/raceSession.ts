import { addLapsDriven, getBestLap, getGhostLap, loadDriverRecords, recordLap, recordRaceFinish } from '../account/records';
import { championshipStandings, recordChampionshipRound, type ChampionshipRoundOutcome } from '../account/championship';
import type { CarConfig } from '../garage/carConfig';
import { TEAM_PRESETS, teamConfig } from '../garage/carConfig';
import { AIDriver } from '../ai/aiDriver';
import { EngineAudio } from '../audio/engineAudio';
import { carContact } from '../physics/collisionBox';
import { COMPOUNDS, type CompoundId } from '../physics/tyres';
import { RaceCar } from '../physics/vehicle';
import type { DriverInput } from '../physics/vehicle';
import { clamp, type DifficultySettings } from '../physics/settings';
import { AI_AGGRESSION_SCALE, type AiAggression } from '../app/raceOptions';
import type { PartyCarFrame, PartyRaceMember } from '../net/party';
import { RaceRenderer } from '../render/raceRenderer';
import type { TrackData } from '../tracks/types';
import { progressDelta, uDistance } from '../tracks/trackMath';
import { formatTime, HUD, type SectorDelta, type SectorMark, type SessionSnapshot, type TimingEntry } from '../ui/hud';
import { Minimap } from '../ui/minimap';

const FIXED_STEP = 1 / 120;
const MAX_FRAME = 0.08;

export type RaceMode = 'quick' | 'timetrial' | 'weekend' | 'party' | 'championship';

export interface RaceSessionOptions {
  canvas: HTMLCanvasElement;
  track: TrackData;
  playerConfig: CarConfig;
  difficulty: DifficultySettings;
  mode: RaceMode;
  laps: number;
  aiCount?: number;
  /** Party races: people on the grid, and which grid box is the local player's. */
  partySize?: number;
  partyIndex?: number;
  /** Party race roster and the shared lights-out time (local epoch ms). */
  party?: { selfId: string; members: PartyRaceMember[]; startAt?: number };
  /** Championship: round index (0-based) and season length. */
  championship?: { round: number; rounds: number };
  /** Championship: called by the results screen's next-round button. */
  onNextRound?: () => void;
  aiAggression?: AiAggression;
  aiMistakes?: boolean;
  weather?: 'dry' | 'wet';
  /** Weekend only: free-practice length, minutes (0 skips practice). */
  practiceMinutes?: number;
  /** Weekend only: timed qualifying length, minutes. */
  qualifyingMinutes?: number;
  flags?: boolean;
  /** Track limits rule. 'off' also switches off the jump-start rule. */
  trackLimits?: 'off' | 'lenient' | 'strict';
  onExit: () => void;
  /** Emits the local car pose for party races. */
  onCarFrame?: (frame: PartyCarFrame) => void;
}

interface Racer {
  car: RaceCar;
  ai: AIDriver | null;
  config: CarConfig;
  name: string;
  tag: string;
  isPlayer: boolean;
  laps: number;
  distance: number;
  prevU: number;
  hasCrossedStart: boolean;
  lapStart: number;
  lastLap: number;
  bestLap: number;
  finished: boolean;
  finishTime: number;
  /** Invisible pit-lane time loss, folded into the finish time. */
  pitLoss: number;
  penalty: number;
  penaltyApplied: number;
  position: number;
  topSpeed: number;
  compounds: CompoundId[];
  prevPitCount: number;
  wasServicing: boolean;
  gridSlot: number;
  /** Championship driver id: 'player' or `ai:<TAG>`. */
  driverId: string;
  /** Sector split tracking: current sector, sector start clock, lap and last sector times. */
  sector: number;
  sectorStart: number;
  lapSectors: number[];
  lastSectors: number[];
  sectorMarks: SectorMark[];
  bestSectors: number[];
  sectorDeltas: Array<number | null>;
}

const NO_SECTORS: SectorMark[] = ['none', 'none', 'none'];

/** Another party member: no local physics, just the state relayed over the network. */
interface RemoteRacer {
  id: string;
  name: string;
  tag: string;
  isPlayer: false;
  gridSlot: number;
  laps: number;
  distance: number;
  lastLap: number;
  bestLap: number;
  finished: boolean;
  finishTime: number;
  penalty: number;
  pitCount: number;
  compound: CompoundId;
  position: number;
}

type Phase =
  | 'practice'
  | 'qualifying'
  | 'qualifying_complete'
  | 'countdown'
  | 'running'
  | 'finished';

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}

function dryCompounds(compounds: CompoundId[]): Set<CompoundId> {
  return new Set(compounds.filter((c) => c === 'soft' || c === 'medium' || c === 'hard'));
}

export class RaceSession {
  private opts: RaceSessionOptions;
  private renderer: RaceRenderer;
  private hud: HUD;
  private minimap: Minimap;
  private audio = new EngineAudio();
  private racers: Racer[] = [];
  private playerIndex = 0;
  private phase: Phase = 'countdown';
  private paused = false;
  private disposed = false;
  private clock = 0;
  private countdown = 0;
  private greenTimer = -1;
  private lightsOutDelay = 1.35;
  private transitionTimer = 0;
  private accumulator = 0;
  private lastTime = 0;
  private raf = 0;
  private hudTimer = 0;
  private keys = new Set<string>();
  private shiftUpQueued = false;
  private shiftDownQueued = false;
  private qualifyingTime = 180;
  private qualifyingBest = 0;
  private qualifyingLaps = 0;
  /** Session lengths from race setup, seconds. */
  private qualifyingLimit = 180;
  private qualifyingLapsLimit = 3;
  private practiceTime = 0;
  private qualifyingTimes = new Map<Racer, number>();
  private lastDelta = 0;
  private deltaIsBest = false;
  private audioMuted = false;
  private resultsBuilt = false;
  /** Time-trial target lap for this track and car: the saved record, then the best lap of this session. */
  private ttBestLap = 0;
  private netTimer = 0;
  private remoteFrames = new Map<string, PartyCarFrame>();
  private remotes: RemoteRacer[] = [];
  private partyStartAt = 0;
  private partyWaitStart = 0;
  /** Seconds of running in a wet session; the track dries as it climbs. */
  private wetClock = 0;
  private condTimer = 0;
  private remoteSignature = '';
  /** Race control flags. */
  private flagsEnabled = false;
  /** Jump-start rule: needs race flags on and track limits not set to off. */
  private jumpStartRule = false;
  private yellowTimer = 0;
  private yellowU = 0;
  private yellowSector = 1;
  private greenFlagTimer = 0;
  private stoppedTimers = new Map<Racer, number>();
  private playerBlueFlag: Racer | null = null;
  private jumpFlagged = false;
  private flagKey = '';
  private championshipOutcome: ChampionshipRoundOutcome | null = null;
  /** Fastest sector time seen so far this session, per sector (seeded by the time-trial record). */
  private sectorBest: number[] = [Infinity, Infinity, Infinity];
  /** Sector times of the player's best lap this session: the target for split deltas. */
  private playerBestSectors: number[] | null = null;
  /** Sector times of the saved time-trial record: the target for split deltas. */
  private ttTargetSectors: number[] | null = null;

  constructor(opts: RaceSessionOptions) {
    this.opts = opts;
    this.partyStartAt = opts.party?.startAt ?? 0;
    this.flagsEnabled = opts.flags !== false && opts.mode !== 'timetrial';
    this.jumpStartRule = this.flagsEnabled && opts.trackLimits !== 'off';
    // Wet sessions fit wets unless the driver already chose intermediates or wets.
    if (opts.weather === 'wet' && opts.playerConfig.livery.compound !== 'intermediate' && opts.playerConfig.livery.compound !== 'wet') {
      opts.playerConfig.livery.compound = 'wet';
    }
    const aiCount = opts.mode === 'timetrial' ? 0 : clamp(Math.round(opts.aiCount ?? 9), 0, 20);
    const aiConfigs = TEAM_PRESETS.slice(0, aiCount).map((team) => teamConfig(team, opts.playerConfig.carClass));
    if (opts.weather === 'wet') {
      for (const config of aiConfigs) config.livery.compound = 'wet';
    }
    this.renderer = new RaceRenderer(
      opts.canvas,
      opts.track,
      opts.playerConfig,
      aiConfigs,
      opts.weather,
    );

    const hudCallbacks = {
      onPitCompound: (compound: CompoundId) => {
        const car = this.playerRacer.car;
        car.pitCompound = compound;
        this.hud.setPitCompound(compound);
        this.hud.toast(`PIT TYRE SELECTED: ${COMPOUNDS[compound].label.toUpperCase()}`);
      },
      onMute: () => {
        this.audioMuted = !this.audioMuted;
        this.audio.setMuted(this.audioMuted);
        this.hud.setMuted(this.audioMuted);
      },
      onPause: () => this.togglePause(),
    };
    this.hud = new HUD(opts.track, hudCallbacks);
    this.minimap = new Minimap(document.getElementById('minimap') as HTMLElement, opts.track);
    this.hud.setPitCompound(opts.playerConfig.livery.compound);

    this.buildRacers();
    this.bindUi();
    this.bindInput();
    this.prepareMode();
    if (opts.weather === 'wet') this.renderer.setTrackConditions(this.trackBaseWetness, this.dryLineAmount);
    this.hud.show();
    // Fill the HUD labels now, so a slow first frame cannot show stale text
    // (the mode label used to read QUICK RACE until the first frame landed).
    this.updateHud();
    void this.audio.start();
    // Browsers start an AudioContext suspended until the first real gesture.
    // Without this the race ran silent even though start() had been called.
    window.addEventListener('pointerdown', this.unlockAudio, { once: true });
    window.addEventListener('keydown', this.unlockAudio, { once: true });
    this.audio.setMuted(this.audioMuted);
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private get playerRacer(): Racer {
    return this.racers[this.playerIndex];
  }

  /** Add a party member's lightweight car visual, parked in its own grid box. */
  addRemoteCar(id: string, config: CarConfig, slot = -1): void {
    this.renderer.addRemoteCar(id, config, slot);
  }

  /**
   * Store the latest network pose and race state for a party member. The pose
   * is buffered for smooth drawing; the progress fields feed the shared
   * timing tower, positions and results.
   */
  updateRemoteCar(id: string, frame: PartyCarFrame): void {
    this.remoteFrames.set(id, frame);
    this.renderer.receiveRemoteCar(id, frame);
    const remote = this.remotes.find((r) => r.id === id);
    if (!remote) return;
    if (typeof frame.laps === 'number' && Number.isFinite(frame.laps)) remote.laps = Math.max(0, Math.floor(frame.laps));
    if (typeof frame.distance === 'number' && Number.isFinite(frame.distance)) remote.distance = frame.distance;
    if (typeof frame.bestLap === 'number' && Number.isFinite(frame.bestLap)) remote.bestLap = Math.max(0, frame.bestLap);
    if (typeof frame.lastLap === 'number' && Number.isFinite(frame.lastLap)) remote.lastLap = Math.max(0, frame.lastLap);
    if (typeof frame.finished === 'boolean') remote.finished = frame.finished;
    if (typeof frame.finishTime === 'number' && Number.isFinite(frame.finishTime)) remote.finishTime = Math.max(0, frame.finishTime);
    if (typeof frame.penalty === 'number' && Number.isFinite(frame.penalty)) remote.penalty = Math.max(0, frame.penalty);
    if (typeof frame.pitCount === 'number' && Number.isFinite(frame.pitCount)) remote.pitCount = Math.max(0, Math.floor(frame.pitCount));
    if (typeof frame.compound === 'string' && frame.compound in COMPOUNDS) remote.compound = frame.compound as CompoundId;
    this.updateStandings();
    if (this.phase === 'finished') this.refreshFinishedResults();
  }

  /** Party race: set the shared lights-out time (local epoch ms). */
  setPartyStart(localEpochMs: number): void {
    if (this.opts.mode !== 'party') return;
    this.partyStartAt = localEpochMs;
  }

  removeRemoteCar(id: string): void {
    this.remoteFrames.delete(id);
    this.renderer.removeRemoteCar(id);
  }

  private buildRacers(): void {
    const opts = this.opts;
    const wetness = opts.weather === 'wet' ? 1 : 0;
    const playerCar = new RaceCar(opts.track, opts.playerConfig, opts.difficulty.assists, opts.difficulty.sim, wetness);
    playerCar.pitCompound = opts.playerConfig.livery.compound;
    this.racers.push({
      car: playerCar,
      ai: null,
      config: opts.playerConfig,
      name: opts.playerConfig.driverName || 'YOU',
      tag: opts.playerConfig.livery.tag,
      isPlayer: true,
      laps: 0,
      distance: 0,
      prevU: playerCar.u,
      hasCrossedStart: false,
      lapStart: 0,
      lastLap: 0,
      bestLap: 0,
      finished: false,
      finishTime: 0,
      pitLoss: 0,
      penalty: 0,
      penaltyApplied: 0,
      position: 1,
      topSpeed: 0,
      compounds: [opts.playerConfig.livery.compound],
      prevPitCount: 0,
      wasServicing: false,
      gridSlot: 4,
      driverId: 'player',
      sector: playerCar.sample.sector,
      sectorStart: 0,
      lapSectors: [],
      lastSectors: [],
      sectorMarks: ['none', 'none', 'none'],
      bestSectors: [0, 0, 0],
      sectorDeltas: [null, null, null],
    });

    if (opts.mode !== 'timetrial') {
      const aiAssists = { brakingAssist: 'off' as const, abs: true, tractionControl: 'full' as const, racingLine: 'off' as const, gearbox: 'auto' as const };
      const aiSim = { ...opts.difficulty.sim, damage: 'off' as const };
      const aiCount = clamp(Math.round(opts.aiCount ?? 9), 0, 20);
      TEAM_PRESETS.slice(0, aiCount).forEach((team, i) => {
        const config = teamConfig(team, opts.playerConfig.carClass);
        if (opts.weather === 'wet') config.livery.compound = 'wet';
        const spread = [1.5, -1, 2.5, 0, -2, 3, -1.5, 1, -0.5, 2, -2.5, 0.5, 1.2, -1.2, 2.2, -0.2, 0.8, -1.8, 1.8, -0.8];
        const pace = clamp(opts.difficulty.aiPace + spread[i % spread.length], 50, 110);
        const car = new RaceCar(opts.track, config, aiAssists, aiSim, wetness);
        const ai = new AIDriver(car, team.tag, team.name, pace, {
          aggression: AI_AGGRESSION_SCALE[opts.aiAggression ?? 'normal'],
          mistakes: opts.aiMistakes !== false,
        });
        this.racers.push({
          car,
          ai,
          config,
          name: team.name,
          tag: team.tag,
          isPlayer: false,
          laps: 0,
          distance: 0,
          prevU: car.u,
          hasCrossedStart: false,
          lapStart: 0,
          lastLap: 0,
          bestLap: 0,
          finished: false,
          finishTime: 0,
          pitLoss: 0,
          penalty: 0,
          penaltyApplied: 0,
          position: i + 2,
          topSpeed: 0,
          compounds: [config.livery.compound],
          prevPitCount: 0,
          wasServicing: false,
          gridSlot: i + 1,
          driverId: `ai:${team.tag}`,
          sector: car.sample.sector,
          sectorStart: 0,
          lapSectors: [],
          lastSectors: [],
          sectorMarks: ['none', 'none', 'none'],
          bestSectors: [0, 0, 0],
          sectorDeltas: [null, null, null],
        });
        const base = opts.track.length / 55;
        const time = base * (1.06 - ((pace - 50) / 60) * 0.14) + (Math.random() - 0.5) * 1.2;
        this.qualifyingTimes.set(this.racers[this.racers.length - 1], time);
      });
    }

    if (opts.mode === 'party' && opts.party) {
      // Every other member joins the classification as a remote entrant.
      opts.party.members.forEach((member, slot) => {
        if (member.id === opts.party?.selfId) return;
        this.remotes.push({
          id: member.id,
          name: member.name || 'GUEST',
          tag: member.car?.livery?.tag ?? 'GST',
          isPlayer: false,
          gridSlot: slot,
          laps: 0,
          distance: 0,
          lastLap: 0,
          bestLap: 0,
          finished: false,
          finishTime: 0,
          penalty: 0,
          pitCount: 0,
          compound: (member.car?.livery?.compound ?? 'medium') as CompoundId,
          position: slot + 1,
        });
      });
    }
  }

  private bindUi(): void {
    // onclick (not addEventListener) because the buttons persist between sessions.
    const resume = document.getElementById('pause-resume');
    const restart = document.getElementById('pause-restart');
    const quit = document.getElementById('pause-quit');
    const again = document.getElementById('btn-race-again');
    const back = document.getElementById('btn-results-menu');
    if (resume) resume.onclick = () => this.togglePause(false);
    if (restart) restart.onclick = () => this.restart();
    if (quit) quit.onclick = () => this.exit();
    if (again) again.onclick = () => (this.opts.onNextRound ? this.opts.onNextRound() : this.restart());
    if (back) back.onclick = () => this.exit();
  }

  private bindInput(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('resize', this.onResize);
  }

  private onResize = (): void => {
    this.renderer.resize();
  };

  private unlockAudio = (): void => {
    void this.audio.start();
  };

  private onBlur = (): void => {
    this.keys.clear();
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    const code = event.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) event.preventDefault();
    if (event.repeat) {
      this.keys.add(code);
      return;
    }
    this.keys.add(code);
    if (code === 'Escape') {
      if (this.phase !== 'finished') this.togglePause();
      return;
    }
    if (this.phase === 'finished' || this.paused) return;
    if (code === 'KeyC') {
      const mode = this.renderer.cycleCamera();
      this.hud.toast(`CAMERA: ${mode.toUpperCase()}`);
    } else if (code === 'KeyM') {
      this.hud.toggleMfd();
    } else if (code === 'KeyR') {
      this.playerRacer.car.resetToTrack();
      this.hud.toast('CAR RECOVERED TO TRACK');
    } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
      this.shiftUpQueued = true;
    } else if (code === 'ControlLeft' || code === 'ControlRight') {
      this.shiftDownQueued = true;
    }
  };

  private onKeyUp = (event: KeyboardEvent): void => {
    this.keys.delete(event.code);
  };

  private prepareMode(): void {
    const mode = this.opts.mode;
    // Real starts hold the five red lamps for an unpredictable beat before
    // they go out. Deriving the hold from the circuit keeps it deterministic
    // for a given track while still avoiding a fixed countdown feel.
    this.lightsOutDelay = 1.05 + ((this.opts.track.length % 997) / 997) * 0.95;
    this.hud.setStartLights(0, 'GET READY');
    this.hud.hideStartLights();
    this.hud.setPitCompound(this.opts.playerConfig.livery.compound);
    this.lastDelta = 0;
    this.deltaIsBest = false;
    this.greenTimer = -1;
    this.resultsBuilt = false;
    this.jumpFlagged = false;
    this.yellowTimer = 0;
    this.greenFlagTimer = 0;
    this.stoppedTimers.clear();
    this.playerBlueFlag = null;
    this.setFlag('none', '');
    this.championshipOutcome = null;
    this.sectorBest = [Infinity, Infinity, Infinity];
    this.playerBestSectors = null;
    this.ttTargetSectors = null;
    if (mode === 'weekend') {
      // Both sessions are set from race setup. The lap cap is one flying lap
      // per qualifying minute, so a longer session is not cut short at three
      // laps while the clock still has ten minutes on it.
      this.qualifyingLimit = Math.max(60, Math.round((this.opts.qualifyingMinutes ?? 3) * 60));
      this.qualifyingLapsLimit = Math.max(1, Math.round(this.qualifyingLimit / 60));
      const practice = Math.max(0, Math.round((this.opts.practiceMinutes ?? 0) * 60));
      if (practice > 0) this.beginPractice(practice);
      else this.beginQualifying();
    } else if (mode === 'timetrial') {
      const car = this.playerRacer.car;
      car.resetSession(this.opts.playerConfig.livery.compound);
      car.placeAt(0.003, 0, 0);
      this.resetPlayerLapState();
      this.playerRacer.hasCrossedStart = true;
      this.playerRacer.lapStart = 0;
      this.phase = 'countdown';
      this.countdown = 0;
      this.clock = 0;
      const record = getBestLap(this.opts.track.id, this.opts.playerConfig.carClass);
      this.ttBestLap = record?.time ?? 0;
      if (record?.sectors && record.sectors.length === 3) {
        this.ttTargetSectors = [...record.sectors];
        this.sectorBest = [...record.sectors];
      }
      this.renderer.createGhost(this.opts.playerConfig);
      // Replay the stored ghost straight away, so the target lap is on track
      // from the first lap instead of only after a session lap has been set.
      const savedGhost = getGhostLap(this.opts.track.id, this.opts.playerConfig.carClass);
      if (savedGhost) this.renderer.loadGhostLap(savedGhost.samples, savedGhost.time);
      this.renderer.beginGhostLap();
    } else {
      // Quick race: player starts from the middle of the grid. A party race has
      // one box per member in the front row, so the host and the guest never
      // spawn in the same place; the AI field starts behind the party.
      const ai = this.racers.slice(1);
      const members = this.opts.mode === 'party' ? this.opts.party?.members : undefined;
      const partySize =
        this.opts.mode === 'party' ? clamp(Math.round(members?.length ?? this.opts.partySize ?? 1), 1, 20) : 0;
      if (partySize > 0) {
        this.partyWaitStart = Date.now();
        const found = members ? members.findIndex((m) => m.id === this.opts.party?.selfId) : -1;
        const mySlot = clamp(Math.round(found >= 0 ? found : (this.opts.partyIndex ?? 0)), 0, partySize - 1);
        this.lineUpGrid([this.playerRacer], mySlot);
        this.lineUpGrid(ai, partySize);
        // Remote entrants start in their own grid boxes, matching their cars.
        for (const remote of this.remotes) {
          const slot = clamp(remote.gridSlot, 0, partySize - 1);
          remote.gridSlot = slot;
          remote.position = slot + 1;
        }
      } else {
        const order: Racer[] = [...ai.slice(0, 4), this.playerRacer, ...ai.slice(4)];
        this.lineUpGrid(order);
      }
      this.phase = 'countdown';
      this.countdown = 0;
      this.clock = 0;
      this.hud.setStartLights(0, 'FORMATION COMPLETE');
      this.renderer.setStartLights(0, false);
    }
  }

  /** FREE PRACTICE: the whole field runs until the session clock hits zero. */
  private beginPractice(seconds: number): void {
    this.phase = 'practice';
    this.practiceTime = seconds;
    this.clock = 0;
    this.qualifyingBest = 0;
    this.qualifyingLaps = 0;
    this.lineUpGrid(this.racers);
    const car = this.playerRacer.car;
    car.placeAt(0.003, 0, 0);
    this.resetPlayerLapState();
    this.playerRacer.hasCrossedStart = true;
    this.playerRacer.lapStart = 0;
    this.hud.showMessage(`PRACTICE · ${Math.round(seconds / 60)} MIN`, 'flag-yellow', 3200);
  }

  /** Single-car timed qualifying before the feature race. */
  private beginQualifying(): void {
    this.phase = 'qualifying';
    this.clock = 0;
    this.qualifyingTime = this.qualifyingLimit;
    this.qualifyingLaps = 0;
    this.qualifyingBest = 0;
    this.playerRacer.car.resetSession(this.opts.playerConfig.livery.compound);
    this.playerRacer.car.placeAt(0.003, 0, 0);
    this.resetPlayerLapState();
    this.playerRacer.hasCrossedStart = true;
    this.playerRacer.lapStart = 0;
    this.racers.forEach((r, i) => {
      if (i === this.playerIndex) return;
      this.renderer.setCarVisible(i, false);
      r.car.placeOnGrid(r.gridSlot);
    });
    this.hud.showMessage(`QUALIFYING · ${Math.round(this.qualifyingLimit / 60)} MIN`, 'flag-yellow', 3200);
  }

  private stepPractice(dt: number): void {
    this.clock += dt;
    if (this.opts.weather === 'wet') this.wetClock += dt;
    this.practiceTime -= dt;
    const cars = this.racers.map((r) => r.car);
    this.racers.forEach((racer) => {
      const car = racer.car;
      if (racer.isPlayer) car.setInput(this.playerInput());
      else if (racer.ai) car.setInput(racer.ai.update(dt, cars));
      this.applyTrackWater(car, racer.ai);
      car.setDirtyAir(this.dirtyAirFor(racer));
      car.drsAllowed = this.drsAllowedFor(racer);
      car.update(dt);
      racer.topSpeed = Math.max(racer.topSpeed, car.speedKmh);
      this.consumePenalty(racer);
    });
    this.resolveCarContacts();
    this.racers.forEach((racer) => this.updateLapProgress(racer));
    this.updateStandings();
    if (this.practiceTime <= 0) this.beginQualifying();
  }

  private resetPlayerLapState(): void {
    const p = this.playerRacer;
    p.laps = 0;
    p.distance = 0;
    p.bestLap = 0;
    p.lastLap = 0;
    p.finished = false;
    p.finishTime = 0;
    p.pitLoss = 0;
    p.penalty = 0;
    p.penaltyApplied = 0;
    p.topSpeed = 0;
    p.compounds = [this.opts.playerConfig.livery.compound];
    p.prevPitCount = 0;
    p.wasServicing = false;
    p.prevU = p.car.u;
    this.resetRacerSectors(p);
  }

  /** Clear one racer's sector split tracking for a fresh run. */
  private resetRacerSectors(racer: Racer): void {
    racer.sector = racer.car.sample.sector;
    racer.sectorStart = 0;
    racer.lapSectors = [];
    racer.lastSectors = [];
    racer.sectorMarks = ['none', 'none', 'none'];
    racer.bestSectors = [0, 0, 0];
    racer.sectorDeltas = [null, null, null];
  }

  private lineUpGrid(order: Racer[], firstSlot = 0): void {
    order.forEach((racer, index) => {
      const slot = firstSlot + index;
      racer.gridSlot = slot;
      racer.ai?.reset();
      racer.car.resetSession(racer.config.livery.compound);
      racer.car.placeOnGrid(slot);
      racer.car.pitCompound = racer.config.livery.compound;
      racer.laps = 0;
      racer.distance = 0;
      racer.prevU = racer.car.u;
      racer.hasCrossedStart = false;
      racer.lapStart = 0;
      racer.lastLap = 0;
      racer.bestLap = 0;
      racer.finished = false;
      racer.finishTime = 0;
      racer.pitLoss = 0;
      racer.penalty = 0;
      racer.penaltyApplied = 0;
      racer.topSpeed = 0;
      racer.compounds = [racer.config.livery.compound];
      racer.prevPitCount = 0;
      racer.wasServicing = false;
      this.resetRacerSectors(racer);
    });
    this.racers.forEach((_, i) => this.renderer.setCarVisible(i, true));
    this.hud.hideStartLights();
    this.updateStandings();
  }

  private startRaceFromQualifying(): void {
    const entries = this.racers.map((racer) => ({
      racer,
      time: racer.isPlayer ? (this.qualifyingBest > 0 ? this.qualifyingBest : Number.POSITIVE_INFINITY) : (this.qualifyingTimes.get(racer) ?? Number.POSITIVE_INFINITY),
    }));
    entries.sort((a, b) => a.time - b.time);
    this.lineUpGrid(entries.map((e) => e.racer));
    this.phase = 'countdown';
    this.countdown = 0;
    this.clock = 0;
    this.greenTimer = -1;
    this.resultsBuilt = false;
    this.hud.setStartLights(0, 'GRID SET');
    this.renderer.setStartLights(0, false);
    this.hud.showMessage('QUALIFYING COMPLETE · GRID SET', 'flag-green', 2400);
  }

  private restart(): void {
    document.getElementById('screen-pause')?.classList.add('hidden');
    document.getElementById('screen-results')?.classList.remove('active');
    this.paused = false;
    this.phase = 'countdown';
    this.accumulator = 0;
    this.lastDelta = 0;
    this.resultsBuilt = false;
    this.racers.forEach((r) => {
      r.car.damage = { wingFL: 1, wingFR: 1, floor: 1, suspension: 0 };
      r.car.pendingPenalty = 0;
      r.car.pitCount = 0;
    });
    this.remotes.forEach((r) => {
      r.laps = 0;
      r.distance = 0;
      r.lastLap = 0;
      r.bestLap = 0;
      r.finished = false;
      r.finishTime = 0;
      r.penalty = 0;
      r.pitCount = 0;
    });
    this.audio.start();
    this.renderer.removeGhost();
    this.prepareMode();
    this.hud.show();
    this.hud.hideMessage();
    this.lastTime = performance.now();
  }

  private exit(): void {
    this.opts.onExit();
  }

  private togglePause(force?: boolean): void {
    if (this.phase === 'finished') return;
    const next = force ?? !this.paused;
    this.paused = next;
    const modal = document.getElementById('screen-pause');
    if (!modal) return;
    modal.classList.toggle('hidden', !next);
    if (next) {
      this.keys.clear();
      this.audio.stop();
      const session = document.getElementById('pause-session');
      if (session) {
        session.textContent = `${this.opts.track.name.toUpperCase()} · LAP ${Math.min(this.playerRacer.laps + 1, this.opts.laps)} / ${this.opts.laps}`;
      }
    } else {
      this.lastTime = performance.now();
      void this.audio.start();
    }
  }

  private frame = (now: number): void => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(MAX_FRAME, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    if (this.paused) {
      this.renderer.render();
      return;
    }
    if (this.phase === 'finished') {
      // Keep announcing the final state so every party client gets the result.
      this.sendNet(dt);
      this.renderer.updateRemoteCars(dt);
      this.renderer.render();
      return;
    }
    this.accumulator += dt;
    let steps = 0;
    while (this.accumulator >= FIXED_STEP && steps < 12) {
      this.step(FIXED_STEP);
      this.accumulator -= FIXED_STEP;
      steps++;
    }
    if (steps === 12) this.accumulator = 0;

    if (this.opts.mode === 'timetrial' && this.phase === 'running') {
      this.renderer.updateGhost(dt);
    }
    this.renderer.updateRemoteCars(dt);
    this.renderer.update(dt, this.racers.map((r) => r.car), this.playerIndex);
    this.sendNet(dt);
    if (this.opts.weather === 'wet') {
      this.condTimer += dt;
      if (this.condTimer >= 0.25) {
        this.condTimer = 0;
        this.renderer.setTrackConditions(this.trackBaseWetness, this.dryLineAmount);
      }
    }

    this.hudTimer += dt;
    if (this.hudTimer > 0.075) {
      this.hudTimer = 0;
      this.updateHud();
      this.minimap.update(this.racers.map((r) => r.car), this.playerIndex);
    }
    this.updateAudio();
  };

  /** Party race: broadcast the local pose, progress and race state at 20 Hz. */
  private sendNet(dt: number): void {
    if (!this.opts.onCarFrame) return;
    this.netTimer += dt;
    if (this.netTimer < 0.05) return;
    this.netTimer = 0;
    const car = this.playerRacer.car;
    const p = this.playerRacer;
    this.opts.onCarFrame({
      index: car.index,
      u: car.u,
      lateral: car.lateral,
      heading: car.heading,
      speed: car.speedKmh,
      pos: [car.pos.x, car.pos.y, car.pos.z],
      compound: car.getCompound(),
      laps: p.laps,
      distance: p.distance,
      lastLap: p.lastLap,
      bestLap: p.bestLap,
      finished: p.finished,
      finishTime: p.finishTime,
      penalty: p.penalty,
      pitCount: car.pitCount,
      steer: car.steerInput,
      brake: car.brake,
    });
  }

  private step(dt: number): void {
    if (this.phase === 'finished') return;

    if (this.phase === 'practice') {
      this.stepPractice(dt);
      return;
    }
    if (this.phase === 'qualifying') {
      this.stepQualifying(dt);
      this.updateStandings();
      return;
    }
    if (this.phase === 'qualifying_complete') {
      this.transitionTimer -= dt;
      this.racers[this.playerIndex].car.setInput({ throttle: 0, brake: 1, steer: 0 });
      this.racers[this.playerIndex].car.update(dt);
      if (this.transitionTimer <= 0) this.startRaceFromQualifying();
      return;
    }
    if (this.phase === 'countdown') {
      this.stepCountdown(dt);
      return;
    }

    // Running.
    this.clock += dt;
    if (this.opts.weather === 'wet') this.wetClock += dt;
    if (this.greenTimer > 0) {
      this.greenTimer -= dt;
      if (this.greenTimer <= 0) this.hud.hideStartLights();
    }
    if (this.flagsEnabled) this.updateRaceControl(dt);

    const cars = this.racers.map((r) => r.car);
    this.racers.forEach((racer) => {
      const car = racer.car;
      if (racer.finished) {
        car.setInput({ throttle: 0, brake: 0.6, steer: 0 });
      } else if (racer.isPlayer) {
        car.setInput(this.playerInput());
      } else if (racer.ai) {
        car.setInput(racer.ai.update(dt, cars));
      }
      this.applyTrackWater(car, racer.ai);
      car.setDirtyAir(this.dirtyAirFor(racer));
      car.drsAllowed = this.drsAllowedFor(racer);
      car.update(dt);
      racer.topSpeed = Math.max(racer.topSpeed, car.speedKmh);
      this.consumePenalty(racer);
      this.checkPit(racer);
    });

    this.resolveCarContacts();
    this.racers.forEach((racer) => this.updateLapProgress(racer));
    this.updateStandings();

    if (this.opts.mode === 'timetrial') {
      this.renderer.recordGhost(dt, this.playerRacer.car);
    }

    if (this.playerRacer.finished) {
      this.finishRace();
    }
  }

  private stepCountdown(dt: number): void {
    const firstLightAt = 0.55;
    const interval = 0.82;
    const allOnAt = firstLightAt + interval * 4;
    const releaseAt = allOnAt + this.lightsOutDelay;
    if (this.opts.mode === 'party') {
      // Party race: every client runs the same lamps against the shared start
      // time, so the whole field launches together.
      if (!this.partyStartAt) {
        this.hud.setStartLights(0, 'SYNCING GRID…');
        // Never leave a guest stranded if the host's go message is lost.
        if (Date.now() - this.partyWaitStart > 12000) this.partyStartAt = Date.now() + 1500;
        return;
      }
      const remaining = (this.partyStartAt - Date.now()) / 1000;
      this.countdown = releaseAt - remaining;
    } else {
      this.countdown += dt;
    }
    const lights = clamp(Math.floor((this.countdown - firstLightAt) / interval) + 1, 0, 5);
    if (this.countdown < releaseAt) {
      if (lights > 0) {
        this.hud.setStartLights(lights, lights >= 5 ? (this.jumpStartRule ? 'HOLD… DO NOT JUMP THE START' : 'HOLD…') : 'LIGHTS ON');
        this.renderer.setStartLights(lights, false);
      }
    }
    this.racers.forEach((racer) => {
      if (racer.isPlayer && this.jumpStartRule && this.countdown < releaseAt) {
        // The throttle is live on the grid, so a jump start can happen (and be punished).
        racer.car.setInput(this.playerInput());
      } else {
        racer.car.setInput({ throttle: 0, brake: 0, steer: 0 });
      }
      racer.car.update(dt);
      racer.prevU = racer.car.u;
    });
    if (this.jumpStartRule && this.countdown < releaseAt) this.checkJumpStart();
    this.updateStandings();
    if (this.countdown >= releaseAt) {
      this.phase = 'running';
      this.clock = 0;
      this.greenTimer = 1.5;
      this.hud.setStartLights(0, 'LIGHTS OUT', true);
      this.renderer.setStartLights(0, true);
      this.hud.showMessage('LIGHTS OUT AND AWAY WE GO', 'flag-green', 1800);
      // Replay any saved target ghost from this instant, in step with the clock.
      if (this.opts.mode === 'timetrial') this.renderer.startGhostPlayback();
      this.racers.forEach((racer) => {
        racer.lapStart = 0;
        racer.prevU = racer.car.u;
      });
    }
  }

  /** Moving before lights out is a jump start: back to the box plus a time penalty. */
  private checkJumpStart(): void {
    const p = this.playerRacer;
    const moved = Math.abs(p.car.vx) > 1.2 || Math.abs(p.car.speed) > 1.2;
    if (!moved) return;
    if (!this.jumpFlagged) {
      this.jumpFlagged = true;
      p.penalty += 5;
      this.hud.showMessage('JUMP START · +5s PENALTY', 'flag-red', 2300);
      this.hud.toast('JUMP START · CAR RETURNED TO THE GRID');
    }
    p.car.placeOnGrid(p.gridSlot);
    p.prevU = p.car.u;
  }

  private stepQualifying(dt: number): void {
    this.clock += dt;
    if (this.opts.weather === 'wet') this.wetClock += dt;
    this.qualifyingTime -= dt;
    const car = this.playerRacer.car;
    this.applyTrackWater(car, null);
    car.setInput(this.playerInput());
    car.update(dt);
    this.consumePenalty(this.playerRacer);
    this.playerRacer.topSpeed = Math.max(this.playerRacer.topSpeed, car.speedKmh);
    this.updateLapProgress(this.playerRacer);

    if (this.qualifyingLaps >= this.qualifyingLapsLimit || this.qualifyingTime <= 0) {
      this.phase = 'qualifying_complete';
      this.transitionTimer = 2.6;
      this.qualifyingTime = Math.max(0, this.qualifyingTime);
      this.hud.showMessage('QUALIFYING COMPLETE', 'flag-checkered', 2400);
      this.hud.hideStartLights();
    }
  }

  private playerInput(): DriverInput {
    if (
      this.phase !== 'running' &&
      this.phase !== 'qualifying' &&
      this.phase !== 'practice' &&
      this.phase !== 'countdown'
    ) {
      return { throttle: 0, brake: 0, steer: 0 };
    }
    const throttle = this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0;
    let brake = this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0;
    if (this.keys.has('Space')) brake = 1;
    // Screen-right is -X in this world basis, so the camera-relative stick is inverted.
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0;
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0;
    const steer = left - right;
    const input: DriverInput = { throttle, brake, steer };
    if (this.shiftUpQueued) {
      input.shiftUp = true;
      this.shiftUpQueued = false;
    }
    if (this.shiftDownQueued) {
      input.shiftDown = true;
      this.shiftDownQueued = false;
    }
    return input;
  }

  private dirtyAirFor(racer: Racer): number {
    const car = racer.car;
    let closest = Infinity;
    for (const other of this.racers) {
      if (other === racer) continue;
      const dx = other.car.pos.x - car.pos.x;
      const dz = other.car.pos.z - car.pos.z;
      const forward = Math.sin(car.heading) * dx + Math.cos(car.heading) * dz;
      const side = Math.abs(Math.cos(car.heading) * dx - Math.sin(car.heading) * dz);
      if (forward > 2 && forward < 60 && side < 3) closest = Math.min(closest, forward);
    }
    if (!Number.isFinite(closest)) return 0;
    const timeGap = closest / Math.max(12, Math.abs(car.vx));
    return clamp(1 - timeGap / 1.2, 0, 1);
  }

  private drsAllowedFor(racer: Racer): boolean {
    const car = racer.car;
    if (!car.sample.drs) return false;
    if (this.opts.mode === 'timetrial') return true;
    let closest = Infinity;
    for (const other of this.racers) {
      if (other === racer) continue;
      const dx = other.car.pos.x - car.pos.x;
      const dz = other.car.pos.z - car.pos.z;
      const forward = Math.sin(car.heading) * dx + Math.cos(car.heading) * dz;
      const side = Math.abs(Math.cos(car.heading) * dx - Math.sin(car.heading) * dz);
      if (forward > 0 && forward < 80 && side < 3.5) closest = Math.min(closest, forward);
    }
    if (!Number.isFinite(closest)) return false;
    return closest / Math.max(10, Math.abs(car.vx)) <= 1.0;
  }

  private consumePenalty(racer: Racer): void {
    const pending = racer.car.pendingPenalty;
    if (pending > racer.penaltyApplied) {
      const extra = pending - racer.penaltyApplied;
      racer.penalty += extra;
      racer.penaltyApplied = pending;
      if (racer.isPlayer) {
        this.hud.showMessage(`TRACK LIMITS · +${Math.round(extra)}s PENALTY`, 'flag-yellow', 2200);
        this.hud.toast(`PENALTY ADDED: +${Math.round(extra)}s`);
      }
    }
  }

  private checkPit(racer: Racer): void {
    const car = racer.car;
    if (car.servicing && !racer.wasServicing && racer.isPlayer) {
      this.hud.showMessage('PIT STOP · TYRES + REPAIRS', '', 2000);
    }
    if (car.pitCount > racer.prevPitCount) {
      racer.prevPitCount = car.pitCount;
      const compound = car.getCompound();
      racer.compounds.push(compound);
      if (racer.isPlayer) {
        this.hud.toast(`TYRES FITTED: ${COMPOUNDS[compound].label.toUpperCase()} · WING REPAIRED`);
        this.hud.setPitCompound(car.pitCompound);
      }
    }
    racer.wasServicing = car.servicing;
    if (!racer.isPlayer && racer.ai && !racer.finished) {
      // Visible pit stop: the AI calls in as soon as its tyres are worn or the
      // compound does not suit the water left on track, then drives the pit
      // lane itself. The stop is real track time, not a number added later.
      if (
        racer.ai.wantsPit &&
        !racer.ai.pitting &&
        !car.inPitLane &&
        !car.servicing &&
        racer.laps < this.opts.laps
      ) {
        racer.ai.requestPit(this.aiPitCompound(car));
      }
    }
  }

  private resolveCarContacts(): void {
    // Oriented boxes at the drawn body extents. The previous two-circle capsule
    // was shorter and narrower than the mesh (a 5.6 m car sat in a 4.9 m shape),
    // so cars sank into each other nose-to-tail and wheel-to-wheel.
    //
    // One pass only pushes the shallowest pair clear; in a three-car scrum that
    // left up to ~0.4 m of visible interpenetration, so relax the pairs a few
    // times per substep. Three passes converge without overshooting.
    const touches: Array<[RaceCar, RaceCar, number, number, number]> = [];
    for (let pass = 0; pass < 3; pass++) {
      let anyContact = false;
      for (let i = 0; i < this.racers.length; i++) {
        for (let j = i + 1; j < this.racers.length; j++) {
          const a = this.racers[i].car;
          const b = this.racers[j].car;
          const contact = carContact(
            {
              x: a.pos.x,
              z: a.pos.z,
              heading: a.heading,
              halfLength: a.collisionHalfLength,
              halfWidth: a.collisionHalfWidth,
              centerOffset: a.collisionCenterZ,
            },
            {
              x: b.pos.x,
              z: b.pos.z,
              heading: b.heading,
              halfLength: b.collisionHalfLength,
              halfWidth: b.collisionHalfWidth,
              centerOffset: b.collisionCenterZ,
            },
          );
          if (!contact) continue;
          anyContact = true;
          // Correct only the shallowest axis, split between the pair, and cap the
          // step so a restart overlap cannot fling a car across the track.
          const push = Math.min(contact.overlap, 0.8) * 0.52;
          a.pos.x -= contact.nx * push;
          a.pos.z -= contact.nz * push;
          b.pos.x += contact.nx * push;
          b.pos.z += contact.nz * push;
          if (pass === 0) {
            const relativeSpeed = Math.abs(a.vx - b.vx) + Math.abs(a.vy - b.vy) * 0.5;
            touches.push([a, b, relativeSpeed, contact.nx, contact.nz]);
          }
        }
      }
      if (!anyContact) break;
    }

    for (const [a, b, relativeSpeed, nx, nz] of touches) {
      // Cancel the closing velocity along the contact normal, not each car's
      // absolute speed. Scrubbing both cars' vx by 0.8% every 120 Hz substep
      // removed 62% of a shared launch speed per second: a tight start pack
      // pushed into itself and locked at walking pace even at full throttle,
      // while the unopposed polesitter escaped. Equal and opposite impulses
      // let a queue of cars roll and feed force forward.
      const aWorldX = Math.sin(a.heading) * a.vx + Math.cos(a.heading) * a.vy;
      const aWorldZ = Math.cos(a.heading) * a.vx - Math.sin(a.heading) * a.vy;
      const bWorldX = Math.sin(b.heading) * b.vx + Math.cos(b.heading) * b.vy;
      const bWorldZ = Math.cos(b.heading) * b.vx - Math.sin(b.heading) * b.vy;
      const closing = (bWorldX - aWorldX) * nx + (bWorldZ - aWorldZ) * nz;
      if (closing < 0) {
        // Cap the impulse, and cap a side-swipe harder than a rear-end bump: a
        // shallow side contact used to turn a 60 m/s closing speed into a car
        // launched clean over the barrier.
        const forwardness = Math.abs(nx * Math.sin(a.heading) + nz * Math.cos(a.heading));
        const impulse = Math.min(2.5 + 3.5 * forwardness, -closing * 0.48);
        a.vx -= impulse * (Math.sin(a.heading) * nx + Math.cos(a.heading) * nz);
        a.vy -= impulse * (Math.cos(a.heading) * nx - Math.sin(a.heading) * nz);
        b.vx += impulse * (Math.sin(b.heading) * nx + Math.cos(b.heading) * nz);
        b.vy += impulse * (Math.cos(b.heading) * nx - Math.sin(b.heading) * nz);
      }
      // A little lateral scrub stops a glancing rub from jittering forever,
      // but it no longer touches the forward component.
      a.vy *= 0.995;
      b.vy *= 0.995;
      a.yawRate *= 0.994;
      b.yawRate *= 0.994;
      a.impactPulse = Math.max(a.impactPulse, Math.min(0.6, 0.1 + relativeSpeed / 90));
      b.impactPulse = Math.max(b.impactPulse, Math.min(0.6, 0.1 + relativeSpeed / 90));
    }
    this.resolveRemoteContacts();
    for (const racer of this.racers) racer.car.refreshTrackPose();
  }

  /**
   * Party cars arrive as poses, not simulations, so the local car used to drive
   * straight through a guest (and the guest through us). Treat every received
   * pose as a solid box and push our car out of it. Both clients run this on
   * their own car, so a pair separates from both ends instead of ghosting.
   */
  private resolveRemoteContacts(): void {
    if (this.remoteFrames.size === 0) return;
    const car = this.playerRacer.car;
    const body = {
      halfLength: car.collisionHalfLength,
      halfWidth: car.collisionHalfWidth,
      centerOffset: car.collisionCenterZ,
    };
    for (const frame of this.remoteFrames.values()) {
      const contact = carContact(
        { x: car.pos.x, z: car.pos.z, heading: car.heading, ...body },
        { x: frame.pos[0], z: frame.pos[2], heading: frame.heading, ...body },
      );
      if (!contact) continue;
      const push = Math.min(contact.overlap, 1.2);
      car.pos.x -= contact.nx * push;
      car.pos.z -= contact.nz * push;
      car.vx *= 0.985;
      car.vy *= 0.94;
      car.impactPulse = Math.max(car.impactPulse, 0.22);
    }
  }

  /** Record one finished sector time, its colour and (for the player) its delta to the target. */
  private completeSector(racer: Racer, index: number, time: number): void {
    racer.lapSectors[index] = time;
    const prevOverall = this.sectorBest[index] ?? Infinity;
    const prevPersonal = racer.bestSectors[index] ?? 0;
    let mark: SectorMark = 'yellow';
    if (time < prevOverall) {
      mark = 'purple';
      this.sectorBest[index] = time;
    } else if (!prevPersonal || time < prevPersonal) {
      mark = 'green';
    }
    racer.bestSectors[index] = !prevPersonal || time < prevPersonal ? time : prevPersonal;
    racer.sectorMarks[index] = mark;
    if (racer.isPlayer) {
      const target = this.opts.mode === 'timetrial' ? (this.ttTargetSectors ?? this.playerBestSectors) : this.playerBestSectors;
      const reference = target?.[index];
      racer.sectorDeltas[index] = reference && reference > 0 ? time - reference : null;
    }
  }

  private updateLapProgress(racer: Racer): void {
    const car = racer.car;
    const prev = racer.prevU;
    const u = car.u;
    const delta = progressDelta(prev, u);
    if (Math.abs(delta) < 0.5) racer.distance += delta;

    const crossed = prev > 0.8 && u < 0.2 && car.vx > 0.5;
    if (crossed) {
      if (!racer.hasCrossedStart) {
        racer.hasCrossedStart = true;
        racer.lapStart = this.clock;
        racer.sector = 1;
        racer.sectorStart = this.clock;
        racer.lapSectors = [];
      } else {
        const lapTime = this.clock - racer.lapStart;
        if (lapTime > 8) {
          // Close sector 3 at the line before the next lap starts.
          const thirdTime = this.clock - racer.sectorStart;
          if (racer.lapSectors.length >= 2 && thirdTime > 0) {
            this.completeSector(racer, 2, thirdTime);
            racer.lastSectors = racer.lapSectors.slice(0, 3);
          } else {
            racer.lastSectors = [];
          }
          racer.lastLap = lapTime;
          const sessionBest = !racer.bestLap || lapTime < racer.bestLap;
          if (sessionBest) racer.bestLap = lapTime;
          if (racer.isPlayer) {
            if (this.opts.mode === 'timetrial') {
              // Time trial compares against the saved best lap, so the very
              // first lap out already carries a delta to beat.
              const target = this.ttBestLap;
              this.deltaIsBest = !target || lapTime < target;
              this.lastDelta = target ? lapTime - target : lapTime;
              if (!target || lapTime < target) this.ttBestLap = lapTime;
            } else if (sessionBest) {
              this.deltaIsBest = true;
              this.lastDelta = lapTime;
            } else {
              this.deltaIsBest = false;
              this.lastDelta = lapTime - racer.bestLap;
            }
          }
          if (racer.isPlayer && sessionBest && this.opts.mode !== 'timetrial' && racer.lastSectors.length === 3) {
            this.playerBestSectors = racer.lastSectors.slice();
          }
        }
        racer.laps++;
        racer.lapStart = this.clock;
        racer.sector = 1;
        racer.sectorStart = this.clock;
        racer.lapSectors = [];
        this.onLapCompleted(racer, lapTime);
      }
    } else if (racer.hasCrossedStart) {
      const sec = car.sample.sector;
      if (sec > racer.sector && sec <= 3 && racer.sector >= 1) {
        if (sec === racer.sector + 1) {
          const sectorTime = this.clock - racer.sectorStart;
          if (sectorTime > 0.2) {
            this.completeSector(racer, racer.sector - 1, sectorTime);
            racer.sectorStart = this.clock;
          }
        }
        racer.sector = sec;
      } else if (sec < racer.sector) {
        // Reversed over a sector line: that sector must be driven again.
        racer.sector = sec;
        racer.sectorStart = this.clock;
        if (racer.lapSectors.length > sec - 1) racer.lapSectors.length = sec - 1;
      }
    }
    racer.prevU = u;
  }

  private onLapCompleted(racer: Racer, lapTime: number): void {
    if (racer.isPlayer) {
      const sectors = racer.lastSectors.length === 3 && racer.lastSectors.every((n) => n > 0) ? racer.lastSectors.slice() : null;
      if (this.opts.mode === 'timetrial') {
        // Keep the fastest lap as the ghost, save the best lap for this track
        // and car, and send the target ghost back to the line for the next lap.
        if (lapTime > 8) {
          const improved = this.renderer.completeGhostLap(lapTime);
          const saved = recordLap({
            trackId: this.opts.track.id,
            trackName: this.opts.track.name,
            carClass: this.opts.playerConfig.carClass,
            time: lapTime,
            mode: 'timetrial',
            sectors,
            ghost: improved ? this.renderer.exportGhostLap() : null,
          });
          if (saved.best && sectors) this.ttTargetSectors = sectors.slice();
          addLapsDriven(1);
          this.hud.showMessage(
            saved.best ? `NEW BEST LAP · ${formatTime(lapTime)}` : `LAP ${racer.laps} · ${formatTime(lapTime)}`,
            'flag-checkered',
            1900,
          );
        }
        this.renderer.beginGhostLap();
      } else if (lapTime > 8) {
        const label =
          this.phase !== 'practice' && racer.laps >= this.opts.laps
            ? 'RACE FINISH'
            : `LAP ${racer.laps} COMPLETE`;
        const saved = recordLap({
          trackId: this.opts.track.id,
          trackName: this.opts.track.name,
          carClass: this.opts.playerConfig.carClass,
          time: lapTime,
          mode: this.opts.mode === 'weekend' ? 'weekend' : this.opts.mode === 'party' ? 'party' : 'race',
          sectors,
        });
        addLapsDriven(1);
        this.hud.showMessage(
          `${label} · ${formatTime(lapTime)}${saved.best ? ' · NEW BEST' : ''}`,
          'flag-checkered',
          1900,
        );
      }
      if (this.opts.mode === 'weekend' && this.phase === 'qualifying') {
        if (lapTime > 8 && (!this.qualifyingBest || lapTime < this.qualifyingBest)) this.qualifyingBest = lapTime;
        this.qualifyingLaps++;
        if (this.qualifyingLaps >= this.qualifyingLapsLimit) {
          this.phase = 'qualifying_complete';
          this.transitionTimer = 2.4;
          this.hud.showMessage('QUALIFYING COMPLETE', 'flag-checkered', 2200);
        }
      }
    }

    const total = this.opts.mode === 'weekend' ? this.opts.laps : this.opts.mode === 'timetrial' ? 0 : this.opts.laps;
    if (this.phase === 'running' && total > 0 && racer.laps >= total && !racer.finished) {
      racer.finished = true;
      racer.finishTime = this.clock + racer.pitLoss;
      if (racer.isPlayer) {
        this.hud.showMessage('CHEQUERED FLAG', 'flag-checkered', 2200);
      }
    }
  }

  private updateStandings(): void {
    const sorted = this.sortedEntries();
    sorted.forEach((r, i) => {
      r.position = i + 1;
    });
  }

  /** Every car in the classification: local physics entries and party remotes. */
  private sortedEntries(): Array<Racer | RemoteRacer> {
    const all: Array<Racer | RemoteRacer> = [...this.racers, ...this.remotes];
    return all.sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime + a.penalty - (b.finishTime + b.penalty);
      if (a.finished) return -1;
      if (b.finished) return 1;
      if (this.phase === 'countdown') return a.gridSlot - b.gridSlot;
      return b.distance - a.distance || a.gridSlot - b.gridSlot;
    });
  }

  private get fieldSize(): number {
    return this.racers.length + this.remotes.length;
  }

  private entryColor(entry: Racer | RemoteRacer): string {
    return 'car' in entry ? entry.car.getCompoundColor() : COMPOUNDS[entry.compound].color;
  }

  private entryLife(entry: Racer | RemoteRacer): number {
    return 'car' in entry ? entry.car.tyreLife : 1;
  }

  private entryPitCount(entry: Racer | RemoteRacer): number {
    return 'car' in entry ? entry.car.pitCount : entry.pitCount;
  }

  /** Standing water on the track, 0..1. Rain sessions dry towards 30%. */
  private get trackBaseWetness(): number {
    if (this.opts.weather !== 'wet') return 0;
    return Math.max(0.3, 1 - (this.wetClock / 900) * 0.7);
  }

  /** How much of the racing line has dried, 0..1 (about four minutes to full). */
  private get dryLineAmount(): number {
    if (this.opts.weather !== 'wet') return 0;
    return clamp(this.wetClock / 240, 0, 1);
  }

  /** Water at a point on the circuit: the racing line dries first. */
  private wetnessAt(index: number, lateral: number): number {
    const base = this.trackBaseWetness;
    if (base <= 0) return 0;
    const offsets = this.opts.track.racingLine.offsets;
    const n = offsets.length;
    const lineOffset = (offsets[((index % n) + n) % n] ?? 0) * 0.85;
    const d = lateral - lineOffset;
    const lineWeight = Math.exp(-(d * d) / (1.6 * 1.6));
    return clamp(base * (1 - this.dryLineAmount * 0.6 * lineWeight), 0, 1);
  }

  /** Give a car the water level under it and tell its AI controller to re-plan. */
  private applyTrackWater(car: RaceCar, ai: AIDriver | null): void {
    if (this.opts.weather !== 'wet') {
      car.wetness = 0;
      return;
    }
    const water = this.wetnessAt(car.index, car.lateral);
    car.wetness = water;
    if (ai) ai.updateTrackWetness(water);
  }

  /** Which tyre the AI's next stop should put on, given wear and track water. */
  private aiPitCompound(car: RaceCar): CompoundId {
    const w = car.wetness;
    const current = car.getCompound();
    if (this.opts.weather === 'wet' || w > 0.05) {
      // Match the water under the car to the tyre window: slicks below 0.2,
      // intermediates from 0.2 to 0.85, full wets above that.
      if (w < 0.2) return 'medium';
      if (w < 0.85) return 'intermediate';
      return 'wet';
    }
    if (current === 'intermediate' || current === 'wet') return 'medium';
    return current === 'medium' ? 'hard' : 'medium';
  }

  /**
   * Race control: yellow flag when a car is stopped on the racing surface (AI
   * slows through that sector), blue flag when a lapped car has a faster car a
   * lap ahead closing from behind (AI lifts to let it through).
   */
  private updateRaceControl(dt: number): void {
    const track = this.opts.track;
    let yellowEnded = false;
    if (this.yellowTimer > 0) {
      this.yellowTimer -= dt;
      if (this.yellowTimer <= 0) {
        this.yellowTimer = 0;
        yellowEnded = true;
      }
    } else if (this.greenFlagTimer > 0) {
      this.greenFlagTimer -= dt;
    }
    for (const racer of this.racers) {
      const car = racer.car;
      const parked =
        !racer.finished &&
        !car.offTrack &&
        !car.inPitLane &&
        !car.servicing &&
        this.clock > 4 &&
        Math.abs(car.vx) < 1.5;
      const t = parked ? (this.stoppedTimers.get(racer) ?? 0) + dt : 0;
      this.stoppedTimers.set(racer, t);
      if (t > 2.4 && this.yellowTimer <= 0) {
        this.stoppedTimers.set(racer, 0);
        if (racer.finished) continue;
        const anyNear = this.racers.some((other) => other !== racer && uDistance(other.car.u, car.u) < 0.25);
        if (!anyNear) continue;
        this.yellowTimer = 9;
        this.yellowU = car.u;
        this.yellowSector = car.sample.sector;
        this.hud.showMessage(`YELLOW FLAG · SECTOR ${car.sample.sector}`, 'flag-yellow', 2600);
        this.hud.toast('YELLOW FLAG · SLOW DOWN IN THE SECTOR');
      }
    }
    if (yellowEnded && this.yellowTimer <= 0) {
      // Only call the track clear if no other parked car re-triggered yellow.
      this.greenFlagTimer = 2.5;
      this.hud.showMessage('GREEN FLAG · TRACK CLEAR', 'flag-green', 1800);
    }
    this.playerBlueFlag = null;
    for (const racer of this.racers) {
      let lapper: Racer | null = null;
      if (!racer.finished) {
        for (const other of this.racers) {
          if (other === racer || other.finished) continue;
          if (other.laps - racer.laps < 1) continue;
          const behind = ((racer.car.u - other.car.u + 1) % 1) * track.length;
          if (behind < 1 || behind > 110) continue;
          if (Math.abs(other.car.vx) < Math.abs(racer.car.vx) + 2) continue;
          if (lapper) {
            const best = ((racer.car.u - lapper.car.u + 1) % 1) * track.length;
            if (behind >= best) continue;
          }
          lapper = other;
        }
      }
      if (racer.isPlayer) this.playerBlueFlag = lapper;
      if (racer.ai) {
        racer.ai.blueFlag = lapper !== null;
        racer.ai.caution = this.yellowTimer > 0 && uDistance(racer.car.u, this.yellowU) < 0.035;
      }
    }
    let kind: 'none' | 'yellow' | 'blue' | 'green' = 'none';
    let text = '';
    if (this.yellowTimer > 0) {
      kind = 'yellow';
      text = `YELLOW FLAG · SECTOR ${this.yellowSector}`;
    } else if (this.playerBlueFlag) {
      kind = 'blue';
      text = `BLUE FLAG · LET ${this.playerBlueFlag.tag} THROUGH`;
    } else if (this.greenFlagTimer > 0) {
      kind = 'green';
      text = 'GREEN FLAG · TRACK CLEAR';
    }
    this.setFlag(kind, text);
  }

  private setFlag(kind: 'none' | 'yellow' | 'blue' | 'green', text: string): void {
    const key = kind === 'none' ? 'none' : `${kind}:${text}`;
    if (key === this.flagKey) return;
    this.flagKey = key;
    this.hud.setFlag(kind, text);
    if (kind === 'blue') this.hud.showMessage(text, 'flag-blue', 1900);
  }

  /** Party race: rebuild the classification as other members cross the line. */
  private refreshFinishedResults(): void {
    if (this.phase !== 'finished') return;
    const signature = this.remotes
      .map(
        (r) =>
          `${r.id}:${r.laps}:${r.finished ? 1 : 0}:${r.finishTime.toFixed(3)}:${r.penalty}:${r.distance.toFixed(3)}:${r.bestLap.toFixed(3)}:${r.pitCount}`,
      )
      .join('|');
    if (signature === this.remoteSignature) return;
    this.remoteSignature = signature;
    this.resultsBuilt = false;
    this.buildResults();
  }

  private finishRace(): void {
    if (this.phase === 'finished') return;
    this.phase = 'finished';
    this.paused = false;
    document.getElementById('screen-pause')?.classList.add('hidden');
    this.audio.stop();

    const player = this.playerRacer;
    if (this.opts.mode === 'weekend') {
      const dry = dryCompounds(player.compounds);
      if (dry.size < 2) player.penalty += 30;
    }
    // Driver records are written once per race, after the flag.
    const sorted = this.sortedEntries();
    const position = sorted.indexOf(player) + 1;
    let fastest = 0;
    for (const entry of sorted) {
      if (entry.bestLap > 8 && (!fastest || entry.bestLap < fastest)) fastest = entry.bestLap;
    }
    const gotFastest = player.bestLap > 8 && fastest > 0 && player.bestLap <= fastest + 1e-6;
    recordRaceFinish({ position, fieldSize: this.fieldSize, fastestLap: gotFastest });
    if (this.opts.mode === 'championship' && this.opts.championship) {
      // Award points from the finishing order and save the season.
      this.championshipOutcome = recordChampionshipRound({
        round: this.opts.championship.round,
        classification: sorted
          .filter((entry): entry is Racer => 'car' in entry)
          .map((entry) => ({ driverId: entry.driverId, position: sorted.indexOf(entry) + 1 })),
      });
    }
    this.hud.hide();
    this.buildResults();
  }

  private buildResults(): void {
    if (this.resultsBuilt) return;
    this.resultsBuilt = true;
    const sorted = this.sortedEntries();
    const player = this.playerRacer;
    const position = sorted.indexOf(player) + 1;
    const winner = sorted[0];
    const screen = document.getElementById('screen-results');
    const championship = this.opts.mode === 'championship' && Boolean(this.opts.championship);
    const outcome = this.championshipOutcome;
    fillText('results-eyebrow', championship ? 'CHAMPIONSHIP ROUND' : this.opts.mode === 'weekend' ? 'RACE CLASSIFICATION' : 'RACE RESULT');
    fillText(
      'results-title',
      championship
        ? `ROUND ${(this.opts.championship?.round ?? 0) + 1} OF ${this.opts.championship?.rounds ?? 0}`
        : this.opts.mode === 'weekend'
          ? 'FEATURE RACE'
          : 'RACE RESULT',
    );
    fillText('results-sub', `${this.opts.track.name.toUpperCase()} · ${this.opts.laps} LAPS`);
    fillText('results-stat-label', player.finished ? 'YOUR RACE TIME' : 'CLASSIFIED');
    fillText('results-stat-value', player.finished ? formatTime(player.finishTime + player.penalty) : `P${position}`);
    fillText('results-stat-note', `P${position} OF ${this.fieldSize} · ${COMPOUNDS[player.car.getCompound()].label.toUpperCase()}`);

    const table = document.getElementById('results-table');
    if (table) {
      let html = '<thead><tr><th>POS</th><th>DRIVER</th><th>TIME / GAP</th><th>BEST LAP</th><th>STOPS</th><th>TYRES</th></tr></thead><tbody>';
      sorted.forEach((racer, i) => {
        let timeText = '';
        if (racer.finished) {
          const total = racer.finishTime + racer.penalty;
          timeText = i === 0 ? formatTime(total) : `+${(total - (winner.finishTime + winner.penalty)).toFixed(3)}s`;
        } else {
          const gapLaps = Math.max(0, winner.distance - racer.distance);
          timeText = gapLaps >= 1 ? `+${Math.floor(gapLaps)} LAP` : `+${(gapLaps * (racer.bestLap || 92)).toFixed(1)}s`;
        }
        if (racer.penalty > 0) timeText += ` · +${Math.round(racer.penalty)}s`;
        const compound = COMPOUNDS['car' in racer ? racer.car.getCompound() : racer.compound];
        html += `<tr class="${racer.isPlayer ? 'player' : ''}">
          <td>${i + 1}</td>
          <td><span class="rt-name">${escapeHtml(racer.tag)}</span> ${escapeHtml(racer.name)}</td>
          <td class="rt-gap">${timeText}</td>
          <td class="rt-gap">${racer.bestLap ? formatTime(racer.bestLap) : '—'}</td>
          <td>${this.entryPitCount(racer)}</td>
          <td><span class="rt-dot" style="color:${compound.color}"></span>${compound.short}</td>
        </tr>`;
      });
      html += '</tbody>';
      table.innerHTML = html;
    }

    let fastest = 0;
    let fastestTag = '';
    for (const racer of sorted) {
      if (racer.bestLap && (!fastest || racer.bestLap < fastest)) {
        fastest = racer.bestLap;
        fastestTag = racer.tag;
      }
    }
    const dry = [...dryCompounds(player.compounds)].map((c) => COMPOUNDS[c].short).join(' · ') || 'NONE';
    const trackRecord = getBestLap(this.opts.track.id, this.opts.playerConfig.carClass);
    const newTrackBest = Boolean(
      trackRecord && player.bestLap > 8 && Math.abs(trackRecord.time - player.bestLap) < 1e-6,
    );
    const driverRecords = loadDriverRecords();
    let championshipCard = '';
    if (championship && this.opts.championship && outcome) {
      const standings = championshipStandings(outcome.season);
      const rows = standings
        .map(
          (d) =>
            `<div class="result-stat-row champ-row${d.isPlayer ? ' player' : ''}"><span>${d.position}. ${escapeHtml(d.tag)} · ${escapeHtml(d.name)}</span><b>${d.points} PTS</b></div>`,
        )
        .join('');
      const next = outcome.seasonComplete
        ? 'SEASON COMPLETE'
        : `NEXT ROUND: ${escapeHtml((outcome.season.rounds[outcome.season.nextRound]?.trackName ?? '').toUpperCase())}`;
      championshipCard = `
        <div class="result-card">
          <h4>CHAMPIONSHIP · ROUND ${outcome.round + 1} / ${outcome.season.rounds.length}</h4>
          <div class="result-stat-row"><span>Your points</span><b>+${outcome.playerPoints}</b></div>
          <div class="result-stat-row"><span>Championship lead</span><b>${escapeHtml(outcome.leader.tag)} · ${outcome.leader.points} PTS</b></div>
          <div class="champ-standings">${rows}</div>
          <div class="champ-next">${next}</div>
        </div>`;
    }
    const side = document.getElementById('results-side');
    if (side) {
      side.innerHTML = `${championshipCard}
        <div class="result-card">
          <h4>YOUR RACE</h4>
          <div class="result-stat-row"><span>Best lap</span><b>${player.bestLap ? formatTime(player.bestLap) : '—'}</b></div>
          <div class="result-stat-row"><span>All-time best</span><b>${trackRecord ? `${formatTime(trackRecord.time)}${newTrackBest ? ' · NEW' : ''}` : '—'}</b></div>
          <div class="result-stat-row"><span>Top speed</span><b>${Math.round(player.topSpeed)} KM/H</b></div>
          <div class="result-stat-row"><span>Pit stops</span><b>${player.car.pitCount}</b></div>
          <div class="result-stat-row"><span>Dry compounds</span><b>${dry}</b></div>
          <div class="result-stat-row"><span>Penalties</span><b>${player.penalty > 0 ? `+${Math.round(player.penalty)}s` : 'NONE'}</b></div>
        </div>
        <div class="result-card">
          <h4>SESSION</h4>
          <div class="result-stat-row"><span>Fastest lap</span><b>${fastest ? `${formatTime(fastest)} · ${fastestTag}` : '—'}</b></div>
          <div class="result-stat-row"><span>Circuit</span><b>${(this.opts.track.length / 1000).toFixed(3)} KM</b></div>
          <div class="result-stat-row"><span>Conditions</span><b>${this.opts.weather === 'wet' ? `WET · ${Math.round(this.trackBaseWetness * 100)}% TRACK WATER` : this.opts.track.night ? 'NIGHT' : 'DRY'}</b></div>
          <div class="result-stat-row"><span>AI pace</span><b>${Math.round(this.opts.difficulty.aiPace)}%</b></div>
        </div>
        <div class="result-card">
          <h4>DRIVER RECORDS</h4>
          <div class="result-stat-row"><span>Race wins</span><b>${driverRecords.wins}</b></div>
          <div class="result-stat-row"><span>Podiums</span><b>${driverRecords.podiums}</b></div>
          <div class="result-stat-row"><span>Fastest laps</span><b>${driverRecords.fastestLaps}</b></div>
          <div class="result-stat-row"><span>Laps driven</span><b>${driverRecords.lapsDriven}</b></div>
        </div>
        <div class="result-highlight">
          <b>${championship ? (outcome?.seasonComplete ? 'Season complete.' : 'Championship round complete.') : this.opts.mode === 'weekend' ? 'Race weekend complete.' : 'Race complete.'}</b>
          ${outcome?.seasonComplete ? ` Champion: ${escapeHtml(outcome.leader.tag)} · ${escapeHtml(outcome.leader.name)} with ${outcome.leader.points} points.` : ''}
          ${this.opts.mode === 'weekend' ? ' The mandatory two-compound rule applies to the Feature Race distance.' : ''}
          ${player.penalty > 0 ? ` Stewards added ${Math.round(player.penalty)}s to your time.` : ' Clean race — no time penalties.'}
        </div>
      `;
    }
    const againButton = document.getElementById('btn-race-again');
    const againLabel = againButton?.querySelector('span');
    if (againLabel) {
      if (championship) againLabel.textContent = outcome?.seasonComplete ? 'START NEW SEASON' : 'NEXT ROUND';
      else if (this.opts.mode !== 'timetrial') againLabel.textContent = 'RACE AGAIN';
    }
    screen?.classList.add('active');
  }

  private updateHud(): void {
    const player = this.playerRacer;
    const telemetry = player.car.getTelemetry();
    const inTimedSession = this.phase === 'qualifying' || this.phase === 'practice';
    const lapTime = inTimedSession ? 0 : Math.max(0, this.clock - player.lapStart);
    const total =
      this.opts.mode === 'timetrial' || this.phase === 'practice'
        ? 0
        : this.opts.mode === 'weekend' && this.phase === 'qualifying'
          ? this.qualifyingLapsLimit
          : this.opts.laps;
    const leader = this.sortedEntries()[0];
    const dry = [...dryCompounds(player.compounds)].map((c) => COMPOUNDS[c].short).join(', ') || 'NONE';
    const notes =
      this.phase === 'practice'
        ? `FREE PRACTICE · ${formatTime(Math.max(0, this.practiceTime))} LEFT · PIT ANY TIME`
        : this.phase === 'qualifying'
          ? `TIMED QUALIFYING · ${formatTime(Math.max(0, this.qualifyingTime))} LEFT · ${player.laps} LAP(S)`
          : this.opts.mode === 'weekend'
            ? `2-COMPOUND RULE · DRY SETS: ${dry} · ${player.car.pitCount} STOP(S)`
            : this.opts.mode === 'timetrial'
          ? `GHOST CAR · BEST LAP ${this.ttBestLap ? formatTime(this.ttBestLap) : '—'} · SPACE BRAKES`
          : `DRS: WITHIN 1.0S IN ZONES · TYRES: ${COMPOUNDS[player.car.getCompound()].label.toUpperCase()} · ${Math.round(player.car.tyreLife * 100)}% LIFE`;

    const timingEntries = this.timings(leader);
    const session: SessionSnapshot = {
      modeLabel:
        this.phase === 'practice'
          ? 'PRACTICE'
          : this.phase === 'qualifying'
            ? 'QUALIFYING'
            : this.opts.mode === 'weekend'
            ? 'FEATURE RACE'
            : this.opts.mode === 'timetrial'
              ? 'TIME TRIAL'
              : this.opts.mode === 'party'
                ? 'PARTY RACE'
                : this.opts.mode === 'championship'
                  ? `CHAMPIONSHIP · R${(this.opts.championship?.round ?? 0) + 1}`
                  : 'QUICK RACE',
      trackName: this.opts.track.name.toUpperCase(),
      lap: this.phase === 'qualifying' ? Math.min(this.qualifyingLapsLimit, player.laps + 1) : player.laps + 1,
      totalLaps: total,
      position: player.position,
      fieldSize: this.fieldSize,
      time:
        this.phase === 'qualifying'
          ? formatTime(Math.max(0, this.qualifyingTime))
          : this.phase === 'practice'
            ? formatTime(Math.max(0, this.practiceTime))
            : formatTime(lapTime),
      delta: this.deltaString(),
      deltaSlow: !this.deltaIsBest && this.lastDelta > 0,
      sectors: this.sectorDeltaList(player),
      weather:
        this.opts.weather === 'wet'
          ? `RAIN · WATER ${Math.round(this.trackBaseWetness * 100)}% · DRY LINE ${Math.round(this.dryLineAmount * 100)}%`
          : this.opts.track.night
            ? 'NIGHT · 19°C'
            : 'DRY · 27°C',
      notes: `${notes}${this.opts.flags === false ? ' · FLAGS OFF' : ''}`,
      penalty: player.penalty > 0 ? `STEWARDS +${Math.round(player.penalty)}s` : '',
      status: this.phase,
    };
    this.hud.update(telemetry, session, timingEntries);
  }

  private timings(leader: Racer | RemoteRacer): TimingEntry[] {
    if (this.phase === 'qualifying') {
      const p = this.playerRacer;
      return [
        {
          position: 1,
          name: p.name,
          tag: p.tag,
          gap: this.qualifyingBest ? formatTime(this.qualifyingBest) : 'NO TIME',
          compoundColor: p.car.getCompoundColor(),
          isPlayer: true,
          life: p.car.tyreLife,
          sectors: p.sectorMarks,
        },
      ];
    }
    return this.sortedEntries().map((racer) => {
      let gap = 'LEADER';
      if (racer !== leader) {
        if (racer.finished && leader.finished) {
          gap = `+${(racer.finishTime + racer.penalty - (leader.finishTime + leader.penalty)).toFixed(1)}`;
        } else {
          const laps = Math.max(0, leader.distance - racer.distance);
          gap = laps >= 1 ? `+${Math.floor(laps)} LAP` : `+${(laps * (racer.bestLap || 92)).toFixed(1)}`;
        }
      }
      return {
        position: racer.position,
        name: racer.name,
        tag: racer.tag,
        gap,
        compoundColor: this.entryColor(racer),
        isPlayer: racer.isPlayer,
        life: this.entryLife(racer),
        sectors: 'car' in racer ? racer.sectorMarks : NO_SECTORS,
      };
    });
  }

  /** The player's three sector split deltas, for the HUD strip. */
  private sectorDeltaList(player: Racer): SectorDelta[] {
    return [0, 1, 2].map((i) => {
      const raw = player.sectorDeltas[i];
      const delta = typeof raw === 'number' && Number.isFinite(raw) ? `${raw > 0 ? '+' : ''}${raw.toFixed(3)}` : '—';
      return { label: `S${i + 1}`, delta, mark: player.sectorMarks[i] ?? 'none' };
    });
  }

  private deltaString(): string {
    if (this.opts.mode === 'timetrial') {
      if (this.deltaIsBest) return 'BEST';
      if (!this.lastDelta) return '—';
      return `${this.lastDelta > 0 ? '+' : ''}${this.lastDelta.toFixed(3)}`;
    }
    const player = this.playerRacer;
    if (!player.bestLap) return '—';
    if (this.deltaIsBest) return 'BEST';
    return this.lastDelta !== 0 ? `${this.lastDelta > 0 ? '+' : ''}${this.lastDelta.toFixed(3)}` : '—';
  }

  private updateAudio(): void {
    const player = this.playerRacer;
    const telemetry = player.car.getTelemetry();
    // Tyre noise starts after a real slide (4 degrees), not on every loaded
    // corner, and fades in with speed. The old max-slip-times-speed formula
    // screamed at 5 degrees on a 300 km/h straight.
    const slipDeg = telemetry.tyres.reduce((max, tyre) => Math.max(max, Math.abs(tyre.slipAngle)), 0);
    const slip = clamp((slipDeg - 4) / 12, 0, 1) * clamp(telemetry.speedKmh / 160, 0, 1);
    this.audio.update({
      rpm: telemetry.rpm,
      throttle: telemetry.throttle,
      speed: telemetry.speedKmh,
      slip,
      brake: telemetry.brake,
      kerb: player.car.onKerb ? 1 : 0,
    });
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('pointerdown', this.unlockAudio);
    window.removeEventListener('keydown', this.unlockAudio);
    this.audio.dispose();
    this.hud.hide();
    this.renderer.dispose();
    document.getElementById('screen-pause')?.classList.add('hidden');
    document.getElementById('screen-results')?.classList.remove('active');
  }
}

function fillText(id: string, text: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
