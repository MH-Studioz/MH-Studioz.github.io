import {
  CAR_CLASS_ORDER,
  CAR_CLASSES,
  loadCarConfig,
  saveCarConfig,
  type CarClass,
  type CarConfig,
} from '../garage/carConfig';
import {
  AI_AGGRESSION_LABELS,
  AI_DIFFICULTY_LABELS,
  loadRaceSettings,
  MAX_AI_OPPONENTS,
  MAX_LAPS,
  saveRaceSettings,
  type AiAggression,
  type AiDifficulty,
  type RaceSelection,
  type RaceSettings,
  type TimeOfDay,
  type WeatherMode,
} from '../app/raceOptions';
import { getTrackMeta } from '../tracks/trackMetadata';
import type { TrackFeature } from '../tracks/types';
import { currentAccount } from '../account/account';
import {
  CHAMPIONSHIP_CALENDAR,
  CHAMPIONSHIP_POINT_PRESETS,
  CHAMPIONSHIP_POINTS,
  DEFAULT_CHAMPIONSHIP_LAPS,
  MAX_CHAMPIONSHIP_LAPS,
  MIN_CHAMPIONSHIP_LAPS,
  championshipStandings,
  cleanPoints,
  createChampionshipSeason,
  loadChampionshipSeason,
  resetChampionshipSeason,
  type ChampionshipRound,
  type ChampionshipSeason,
} from '../account/championship';
import type { TrackLibrary } from './trackLibrary';
import { createTrackPreviewSvg } from '../tracks/geojsonLoader';

export type RaceSetupTab = 'type' | 'car' | 'circuit' | 'conditions' | 'rules';

type RaceFormat = 'quick' | 'weekend' | 'championship';

export interface RaceSetupCallbacks {
  onBack: () => void;
  onEditCar: () => void;
  onStart: (selection: RaceSelection) => void;
  onTrackChanged: (feature: TrackFeature) => void;
  /** Run or stop the turntable, depending on which tab is showing. */
  onTabChanged?: (tab: RaceSetupTab) => void;
  /** The chosen class changed, so the turntable can rebuild the model. */
  onCarChanged?: (config: CarConfig) => void;
}

const CLASS_TOP_SPEED: Record<CarClass, number> = {
  hybrid: 341,
  v10: 350,
  junior: 289,
  gt: 305,
  prototype: 330,
  hypercar: 352,
  stock: 310,
  truck: 200,
  rally: 205,
  kart: 115,
};

const CATEGORY_LABEL: Record<string, string> = {
  'open-wheel': 'OPEN WHEEL',
  gt: 'GT RACING',
  prototype: 'PROTOTYPE',
  rally: 'RALLY',
  kart: 'KART',
};

const TABS: Array<{ id: RaceSetupTab; step: string; label: string }> = [
  { id: 'type', step: '01', label: 'RACE TYPE' },
  { id: 'car', step: '02', label: 'CAR' },
  { id: 'circuit', step: '03', label: 'CIRCUIT' },
  { id: 'conditions', step: '04', label: 'CONDITIONS' },
  { id: 'rules', step: '05', label: 'RULES' },
];

function escapeText(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);
}

function element<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing race setup element #${id}`);
  return el as T;
}

/** Points from the builder's text box: numbers only, separated by commas or spaces. */
function parsePointsInput(text: string): number[] | null {
  const parts = text.split(/[^0-9]+/).filter(Boolean);
  if (parts.length === 0) return null;
  return cleanPoints(parts.map((part) => Number(part)));
}

/** "1st 25 · 2nd 18 · 3rd 15" for the points preview. */
function pointsSummary(points: number[]): string {
  const suffix = (n: number): string => (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
  return points.map((p, i) => `${i + 1}${suffix(i + 1)} ${p}`).join(' · ');
}

function segment<T extends string | number>(
  options: Array<{ label: string; value: T }>,
  current: T,
  onChange: (value: T) => void,
): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'gp-seg';
  for (const option of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option.label;
    button.dataset.value = String(option.value);
    if (option.value === current) button.classList.add('active');
    button.addEventListener('click', () => {
      for (const child of wrap.querySelectorAll('button')) child.classList.remove('active');
      button.classList.add('active');
      onChange(option.value);
    });
    wrap.appendChild(button);
  }
  return wrap;
}

function slider(
  min: number,
  max: number,
  step: number,
  value: number,
  format: (v: number) => string,
  onChange: (v: number) => void,
): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'gp-slider';
  const out = document.createElement('b');
  out.className = 'gp-slider-value';
  out.textContent = format(value);
  const input = document.createElement('input');
  input.type = 'range';
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  input.addEventListener('input', () => {
    const v = Number(input.value);
    out.textContent = format(v);
    onChange(v);
  });
  wrap.append(out, input);
  return wrap;
}

function field(label: string, control: HTMLElement, hint = ''): HTMLElement {
  const row = document.createElement('div');
  row.className = 'gp-field';
  const copy = document.createElement('div');
  copy.className = 'gp-field-label';
  copy.innerHTML = `<span>${label}</span>${hint ? `<small>${hint}</small>` : ''}`;
  row.append(copy, control);
  return row;
}

export class RaceSetupUI {
  private readonly library: TrackLibrary;
  private readonly callbacks: RaceSetupCallbacks;
  private settings: RaceSettings;
  private laps = 10;
  private mode: RaceFormat = 'quick';
  private championshipPanel: HTMLElement | null = null;
  private weekendGrid: HTMLElement | null = null;
  /** Custom championship builder state: rounds, laps and points before the season is saved. */
  private champDraftReady = false;
  private editingChampSeason = false;
  private draftRounds: string[] = [];
  private draftLaps = DEFAULT_CHAMPIONSHIP_LAPS;
  private draftPoints: number[] = [...CHAMPIONSHIP_POINTS];
  private draftError = '';
  private config: CarConfig;
  private classCards: HTMLButtonElement[] = [];
  private typeCards: HTMLButtonElement[] = [];
  private weekendFields: HTMLElement[] = [];
  private tabButtons: HTMLButtonElement[] = [];
  private tabPanels: HTMLElement[] = [];
  private currentTab: RaceSetupTab = 'type';

  constructor(library: TrackLibrary, callbacks: RaceSetupCallbacks) {
    this.library = library;
    this.callbacks = callbacks;
    this.settings = loadRaceSettings();
    this.config = loadCarConfig();
    this.library.subscribe((feature) => {
      this.refreshTrack(feature);
      this.callbacks.onTrackChanged(feature);
    });
    this.buildClassGrid();
    this.buildSettings();
    this.buildTabs();
    this.bind();
  }

  /** The tab currently on screen, so the host knows when to run the 3D stage. */
  get activeTab(): RaceSetupTab {
    return this.currentTab;
  }

  open(): void {
    this.config = loadCarConfig();
    this.settings = loadRaceSettings();
    this.refreshChampionshipPanel();
    this.refresh();
    if (this.mode === 'championship') this.syncChampionshipTrack();
    // Re-notify so a re-opened screen restarts the turntable on the Car tab.
    this.selectTab(this.currentTab);
  }

  /** Switch to the championship format and show a fresh season builder. */
  buildNewChampionship(): void {
    this.mode = 'championship';
    this.resetChampDraft();
    this.refreshFormat();
    this.syncChampLaps();
    this.refreshSummary();
    this.updateTabLabels();
  }

  private bind(): void {
    element('race-back').addEventListener('click', () => this.callbacks.onBack());
    element('race-edit-car').addEventListener('click', () => this.callbacks.onEditCar());
    element('race-track-card').addEventListener('click', () => this.library.open());
    element('race-track-change').addEventListener('click', () => this.library.open());
    const laps = element<HTMLInputElement>('race-laps');
    laps.max = String(MAX_LAPS);
    laps.value = String(this.laps);
    laps.addEventListener('input', () => {
      this.laps = Math.max(1, Math.min(MAX_LAPS, Number(laps.value)));
      if (this.mode === 'championship') {
        const active = this.activeChampSeason();
        if (active) {
          this.laps = active.laps;
          laps.value = String(active.laps);
        } else {
          if (!this.champDraftReady) this.resetChampDraft();
          this.draftLaps = this.laps;
          const input = this.championshipPanel?.querySelector<HTMLInputElement>('#champ-laps');
          if (input) input.value = String(this.laps);
        }
        this.syncChampLaps();
      } else {
        element('race-lap-value').textContent = `${this.laps} LAPS`;
      }
      this.refreshSummary();
      this.updateTabLabels();
    });
    element('race-start').addEventListener('click', () => {
      // A gravel stage is a solo run against the clock, so the whole grid and
      // the track-limit rules are dropped for it.
      const rally = this.isRally;
      const settings: RaceSettings = { ...this.settings };
      if (rally) {
        settings.aiCount = 0;
        settings.trackLimits = 'off';
        settings.flags = false;
      }
      if (this.mode === 'championship' && !rally) {
        if (!this.activeChampSeason()) {
          if (!this.champDraftReady) this.resetChampDraft();
          if (this.draftRounds.length === 0) {
            this.draftError = 'Pick at least one round for the season.';
            this.refreshChampionshipPanel();
            return;
          }
        }
        const season = this.ensureSeason();
        const round = season.rounds[season.nextRound];
        // The season roster is fixed when it starts, so its grid size and
        // difficulty come from the saved season rather than the sliders.
        settings.aiCount = Math.max(0, season.drivers.length - 1);
        settings.aiDifficulty = season.aiDifficulty;
        this.callbacks.onStart({
          mode: 'championship',
          featureId: round?.trackId ?? this.library.selected.id,
          laps: season.laps,
          settings,
        });
        this.refreshChampionshipPanel();
        return;
      }
      this.callbacks.onStart({
        mode: rally ? 'timetrial' : this.mode,
        featureId: this.library.selected.id,
        laps: rally ? 1 : this.laps,
        settings,
      });
    });
  }

  private buildTabs(): void {
    const bar = element('race-tabs');
    bar.innerHTML = '';
    this.tabButtons = [];
    for (const tab of TABS) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'race-tab';
      button.dataset.tab = tab.id;
      button.setAttribute('role', 'tab');
      button.innerHTML = `<span class="race-tab-step">${tab.step}</span><span class="race-tab-copy"><b>${tab.label}</b><small></small></span>`;
      button.addEventListener('click', () => this.selectTab(tab.id));
      bar.appendChild(button);
      this.tabButtons.push(button);
    }
    this.tabPanels = Array.from(
      document.querySelectorAll<HTMLElement>('#screen-race-setup .race-panel'),
    );
    this.selectTab(this.currentTab, false);
    this.updateTabLabels();
  }

  private selectTab(tab: RaceSetupTab, notify = true): void {
    this.currentTab = tab;
    for (const button of this.tabButtons) button.classList.toggle('active', button.dataset.tab === tab);
    for (const panel of this.tabPanels) panel.classList.toggle('active', panel.dataset.panel === tab);
    if (notify) this.callbacks.onTabChanged?.(tab);
  }

  /** Every class in the game, with what it costs you on track. */
  private buildClassGrid(): void {
    const grid = element('race-car-class-grid');
    grid.innerHTML = '';
    this.classCards = [];
    CAR_CLASS_ORDER.forEach((value, index) => {
      const spec = CAR_CLASSES[value];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'race-class-card';
      button.dataset.value = value;
      button.innerHTML = `
        <span class="race-class-index">${String(index + 1).padStart(2, '0')}</span>
        <span class="race-class-body">
          <b>${spec.label}</b>
          <small>${spec.categoryLabel ?? CATEGORY_LABEL[spec.category] ?? spec.category.toUpperCase()}</small>
          <em>${spec.blurb}</em>
        </span>
        <span class="race-class-speed"><b>${CLASS_TOP_SPEED[value]}</b><small>KM/H</small></span>
      `;
      button.addEventListener('click', () => {
        this.config.carClass = value;
        saveCarConfig(this.config);
        this.refresh();
        this.callbacks.onCarChanged?.(this.config);
      });
      grid.appendChild(button);
      this.classCards.push(button);
    });
    const count = document.getElementById('race-class-count');
    if (count) count.textContent = `${CAR_CLASS_ORDER.length} CLASSES`;
  }

  private buildSettings(): void {
    const panel = element('race-settings-panel');
    const rulesPanel = element('race-rules-panel');
    const typePanel = element('race-type-panel');
    panel.innerHTML = '';
    rulesPanel.innerHTML = '';
    typePanel.innerHTML = '';
    this.weekendFields = [];
    this.typeCards = [];
    const s = this.settings;

    // Step 01: the race format leads the builder. Each card explains what
    // the session looks like before the car and circuit steps.
    const typeGrid = document.createElement('div');
    typeGrid.className = 'race-type-grid';
    const typeOptions: Array<{ value: RaceFormat; tag: string; label: string; blurb: string }> = [
      { value: 'quick', tag: 'SINGLE RACE', label: 'QUICK RACE', blurb: 'One race, straight to the grid.' },
      { value: 'weekend', tag: 'PRACTICE + QUALIFY + RACE', label: 'RACE WEEKEND', blurb: 'Build up to the race with practice and qualifying.' },
      { value: 'championship', tag: 'POINTS SEASON', label: 'CHAMPIONSHIP', blurb: 'Race the calendar for points. Standings and rounds are saved.' },
    ];
    typeOptions.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'race-type-card';
      button.dataset.value = option.value;
      button.innerHTML = `<span class="race-type-top"><span class="race-type-index">${String(index + 1).padStart(2, '0')}</span><span class="race-type-tag">${option.tag}</span></span><strong>${option.label}</strong><small>${option.blurb}</small><span class="race-type-pick">SELECT →</span>`;
      button.addEventListener('click', () => {
        this.mode = option.value;
        this.refreshFormat();
      });
      typeGrid.appendChild(button);
      this.typeCards.push(button);
    });
    typePanel.appendChild(typeGrid);

    const practice = slider(
      0,
      30,
      1,
      s.practiceMinutes,
      (v) => (v === 0 ? 'SKIP' : `${v} MIN`),
      (value) => this.updateSetting('practiceMinutes', value),
    );
    const qualifying = slider(
      3,
      30,
      1,
      s.qualifyingMinutes,
      (v) => `${v} MIN`,
      (value) => this.updateSetting('qualifyingMinutes', value),
    );
    const practiceField = field('PRACTICE', practice, 'FREE RUNNING BEFORE QUALIFYING');
    const qualifyingField = field('QUALIFYING', qualifying, 'TIMED SESSION · SETS THE GRID');
    this.weekendFields = [practiceField, qualifyingField];
    const weekendGrid = document.createElement('div');
    weekendGrid.className = 'race-type-weekend gp-settings-grid';
    weekendGrid.append(practiceField, qualifyingField);
    this.weekendGrid = weekendGrid;
    typePanel.appendChild(weekendGrid);

    const weather = segment<WeatherMode>(
      [
        { label: 'DRY', value: 'dry' },
        { label: 'WET', value: 'wet' },
      ],
      s.weather,
      (value) => this.updateSetting('weather', value),
    );
    const time = segment<TimeOfDay>(
      [
        { label: 'DAY', value: 'day' },
        { label: 'NIGHT', value: 'night' },
      ],
      s.timeOfDay,
      (value) => this.updateSetting('timeOfDay', value),
    );
    const ai = slider(
      0,
      MAX_AI_OPPONENTS,
      1,
      s.aiCount,
      (v) => (v === 0 ? 'SOLO' : `${v} CARS`),
      (value) => this.updateSetting('aiCount', value),
    );
    const difficulty = segment<AiDifficulty>(
      (['rookie', 'club', 'pro', 'ace'] as AiDifficulty[]).map((value) => ({
        label: AI_DIFFICULTY_LABELS[value].toUpperCase(),
        value,
      })),
      s.aiDifficulty,
      (value) => this.updateSetting('aiDifficulty', value),
    );
    const aggression = segment<AiAggression>(
      (['low', 'normal', 'high'] as AiAggression[]).map((value) => ({
        label: AI_AGGRESSION_LABELS[value].toUpperCase(),
        value,
      })),
      s.aiAggression,
      (value) => this.updateSetting('aiAggression', value),
    );
    const mistakes = segment<'on' | 'off'>(
      [
        { label: 'ON', value: 'on' },
        { label: 'OFF', value: 'off' },
      ],
      s.aiMistakes ? 'on' : 'off',
      (value) => this.updateSetting('aiMistakes', value === 'on'),
    );
    const limits = segment<RaceSettings['trackLimits']>(
      [
        { label: 'OFF', value: 'off' },
        { label: 'LENIENT', value: 'lenient' },
        { label: 'STRICT', value: 'strict' },
      ],
      s.trackLimits,
      (value) => this.updateSetting('trackLimits', value),
    );
    const flags = segment<'on' | 'off'>(
      [
        { label: 'ON', value: 'on' },
        { label: 'OFF', value: 'off' },
      ],
      s.flags ? 'on' : 'off',
      (value) => this.updateSetting('flags', value === 'on'),
    );

    const conditionsGrid = document.createElement('div');
    conditionsGrid.className = 'gp-settings-grid';
    conditionsGrid.append(
      field('WEATHER', weather, 'DRY GRIP OR WET TYRES'),
      field('TIME OF DAY', time, 'LIGHTING & VISIBILITY'),
      field('AI OPPONENTS', ai, 'SLIDER · UP TO 20 CARS'),
      field('AI DIFFICULTY', difficulty, 'PACE OF THE GRID'),
      field('AI AGGRESSION', aggression, 'OVERTAKING AND DEFENDING'),
      field('AI MISTAKES', mistakes, 'SMALL HUMAN ERRORS'),
    );
    panel.appendChild(conditionsGrid);

    const rulesGrid = document.createElement('div');
    rulesGrid.className = 'gp-settings-grid';
    rulesGrid.append(
      field('TRACK LIMITS', limits, 'OFF, LENIENT OR STRICT'),
      field('RACE FLAGS', flags, 'RACE CONTROL MESSAGES'),
    );
    rulesPanel.appendChild(rulesGrid);
    const champPanel = document.createElement('div');
    champPanel.id = 'champ-panel';
    champPanel.className = 'champ-panel hidden';
    typePanel.appendChild(champPanel);
    this.championshipPanel = champPanel;
    this.refreshFormat();
  }

  private syncTypeCards(): void {
    for (const card of this.typeCards) {
      const active = card.dataset.value === this.mode;
      card.classList.toggle('active', active);
      const pick = card.querySelector<HTMLElement>('.race-type-pick');
      if (pick) pick.textContent = active ? 'SELECTED ✓' : 'SELECT →';
    }
  }

  /** Show the weekend sessions and season panel for the active race type. */
  private refreshFormat(): void {
    const weekend = this.mode === 'weekend';
    for (const row of this.weekendFields) {
      row.style.display = weekend ? '' : 'none';
    }
    if (this.weekendGrid) this.weekendGrid.style.display = weekend ? '' : 'none';
    this.syncTypeCards();
    this.refreshChampionshipPanel();
    if (this.mode === 'championship') {
      this.syncChampLaps();
      this.syncChampionshipTrack();
    } else {
      element('race-lap-value').textContent = this.isRally ? 'STAGE' : `${this.laps} LAPS`;
      element<HTMLInputElement>('race-laps').value = String(this.laps);
    }
    const startLabel = element('race-start').querySelector('span');
    if (startLabel) {
      startLabel.textContent = this.isRally
        ? 'START STAGE'
        : this.mode === 'championship'
          ? 'START ROUND'
          : this.mode === 'weekend'
            ? 'START WEEKEND'
            : 'START RACE';
    }
    this.updateTabLabels();
    this.refreshSummary();
  }

  /** Race circuits that can be picked for the championship (the gravel stages stay solo runs). */
  private championshipCircuits(): TrackFeature[] {
    return this.library.catalog.features.filter(
      (feature) => (getTrackMeta(feature.id, feature.name).surface ?? 'asphalt') !== 'gravel',
    );
  }

  /** The saved season that is still racing rounds, or null when none is active. */
  private activeChampSeason(): ChampionshipSeason | null {
    if (this.mode !== 'championship') return null;
    const season = loadChampionshipSeason();
    return season && season.nextRound < season.rounds.length ? season : null;
  }

  private resetChampDraft(): void {
    const ids = new Set(this.championshipCircuits().map((feature) => feature.id));
    const defaults = CHAMPIONSHIP_CALENDAR.map((round) => round.trackId).filter((id) => ids.has(id));
    this.draftRounds = defaults.length > 0 ? defaults : [...ids].slice(0, 8);
    this.draftLaps = DEFAULT_CHAMPIONSHIP_LAPS;
    this.draftPoints = [...CHAMPIONSHIP_POINTS];
    this.draftError = '';
    this.editingChampSeason = false;
    this.champDraftReady = true;
  }

  private loadChampDraftFromSeason(season: ChampionshipSeason): void {
    const ids = new Set(this.championshipCircuits().map((feature) => feature.id));
    const rounds = season.rounds.map((round) => round.trackId).filter((id) => ids.has(id));
    this.draftRounds = rounds.length > 0 ? rounds : CHAMPIONSHIP_CALENDAR.map((round) => round.trackId).filter((id) => ids.has(id));
    this.draftLaps = season.laps;
    this.draftPoints = [...season.points];
    this.draftError = '';
    this.editingChampSeason = true;
    this.champDraftReady = true;
  }

  /** Rounds chosen in the builder, in the order the circuit list shows them. */
  private draftRoundList(): ChampionshipRound[] {
    const chosen = new Set(this.draftRounds);
    return this.championshipCircuits()
      .filter((feature) => chosen.has(feature.id))
      .map((feature) => ({ trackId: feature.id, trackName: feature.name }));
  }

  /** Show the saved season's lap count in the summary and slider without changing the season. */
  private syncChampLaps(): void {
    if (this.mode !== 'championship') return;
    const active = this.activeChampSeason();
    if (!active && !this.champDraftReady) this.resetChampDraft();
    const n = active ? active.laps : this.draftLaps;
    element('race-lap-value').textContent = `${n} LAPS`;
    const slider = element<HTMLInputElement>('race-laps');
    if (slider.value !== String(n)) slider.value = String(n);
    const input = this.championshipPanel?.querySelector<HTMLInputElement>('#champ-laps');
    if (input && input.value !== String(n)) input.value = String(n);
  }

  /** Season for a championship start: continues the saved season or saves the builder's season. */
  private ensureSeason(): ChampionshipSeason {
    let season = loadChampionshipSeason();
    if (!season || season.nextRound >= season.rounds.length) {
      if (!this.champDraftReady) this.resetChampDraft();
      season = createChampionshipSeason({
        playerName: currentAccount()?.name ?? this.config.driverName,
        aiCount: this.settings.aiCount,
        aiDifficulty: this.settings.aiDifficulty,
        carClass: this.config.carClass,
        rounds: this.draftRoundList(),
        laps: this.draftLaps,
        points: this.draftPoints,
      });
      this.champDraftReady = false;
      this.editingChampSeason = false;
    }
    return season;
  }

  /** Championship rounds run on the chosen calendar circuit, not the library pick. */
  private syncChampionshipTrack(): void {
    if (this.mode !== 'championship') return;
    const season = loadChampionshipSeason();
    let round: ChampionshipRound | undefined;
    if (season && season.nextRound < season.rounds.length) {
      round = season.rounds[season.nextRound];
    } else {
      if (!this.champDraftReady) this.resetChampDraft();
      const firstId = this.draftRounds[0];
      const feature = firstId ? this.library.catalog.features.find((f) => f.id === firstId) : undefined;
      if (feature) round = { trackId: feature.id, trackName: feature.name };
    }
    if (!round) round = CHAMPIONSHIP_CALENDAR[0];
    if (!round || this.library.selected.id === round.trackId) return;
    const feature = this.library.catalog.features.find((f) => f.id === round!.trackId);
    if (feature) this.library.select(feature);
  }

  private refreshChampionshipPanel(): void {
    const panel = this.championshipPanel;
    if (!panel) return;
    if (this.mode !== 'championship') {
      panel.classList.add('hidden');
      panel.onclick = null;
      panel.onchange = null;
      panel.oninput = null;
      return;
    }
    panel.classList.remove('hidden');
    const saved = loadChampionshipSeason();
    const active = saved && saved.nextRound < saved.rounds.length ? saved : null;
    const showBuilder = !active || this.editingChampSeason;
    if (showBuilder) {
      if (!this.champDraftReady) this.resetChampDraft();
      this.renderChampBuilder(panel, this.editingChampSeason ? active : null);
      return;
    }
    this.renderChampSeason(panel, active!);
  }

  /** The new-season builder: pick rounds, laps and points, then save. */
  private renderChampBuilder(panel: HTMLElement, editing: ChampionshipSeason | null): void {
    const circuits = this.championshipCircuits();
    const selected = new Set(this.draftRounds);
    const roundsHtml = circuits
      .map(
        (feature) => `<label class="champ-round-option${selected.has(feature.id) ? ' on' : ''}">
          <input type="checkbox" value="${escapeText(feature.id)}"${selected.has(feature.id) ? ' checked' : ''} />
          <span>${escapeText(feature.name.toUpperCase())}</span>
          <small>${escapeText(feature.location.toUpperCase())}</small>
        </label>`,
      )
      .join('');
    const presets = CHAMPIONSHIP_POINT_PRESETS.map(
      (preset) => `<button type="button" class="champ-preset" data-points="${preset.points.join(',')}">${preset.label}</button>`,
    ).join('');
    panel.innerHTML = `
      <div class="champ-head"><b>${editing ? 'EDIT CHAMPIONSHIP SEASON' : 'NEW CHAMPIONSHIP SEASON'}</b><small>CHOOSE THE ROUNDS, LAPS AND POINTS · THEN SAVE</small></div>
      <div class="champ-builder">
        <div class="champ-field">
          <div class="champ-label"><span>ROUNDS</span><small id="champ-round-count">${this.draftRounds.length} SELECTED</small></div>
          <div class="champ-quick">
            <button type="button" id="champ-default">DEFAULT 8</button>
            <button type="button" id="champ-all">ALL ${circuits.length}</button>
          </div>
          <div class="champ-rounds" id="champ-rounds">${roundsHtml}</div>
        </div>
        <div class="champ-grid">
          <div class="champ-field">
            <div class="champ-label"><span>LAPS PER ROUND</span><small>1 TO ${MAX_CHAMPIONSHIP_LAPS}</small></div>
            <input id="champ-laps" class="champ-input" type="number" min="${MIN_CHAMPIONSHIP_LAPS}" max="${MAX_CHAMPIONSHIP_LAPS}" step="1" value="${this.draftLaps}" />
          </div>
          <div class="champ-field">
            <div class="champ-label"><span>POINTS BY FINISH</span><small id="champ-points-note">${escapeText(pointsSummary(this.draftPoints))}</small></div>
            <div class="champ-presets">${presets}</div>
            <input id="champ-points" class="champ-input" type="text" inputmode="numeric" value="${this.draftPoints.join(', ')}" placeholder="25, 18, 15, 12, 10" />
          </div>
        </div>
        <div class="champ-error" id="champ-error">${escapeText(this.draftError)}</div>
        <div class="champ-actions">
          ${editing ? '<button id="champ-cancel" class="btn-ghost small" type="button">CANCEL</button>' : ''}
          <button id="champ-save" class="btn-primary small" type="button">SAVE SEASON</button>
        </div>
      </div>`;
    const errorEl = panel.querySelector<HTMLElement>('#champ-error');
    const showError = (text: string): void => {
      this.draftError = text;
      if (errorEl) errorEl.textContent = text;
    };
    const syncRoundState = (): void => {
      const boxes = [...panel.querySelectorAll<HTMLInputElement>('#champ-rounds input')];
      this.draftRounds = boxes.filter((box) => box.checked).map((box) => box.value);
      for (const box of boxes) box.closest('.champ-round-option')?.classList.toggle('on', box.checked);
      const count = panel.querySelector<HTMLElement>('#champ-round-count');
      if (count) count.textContent = `${this.draftRounds.length} SELECTED`;
      showError('');
    };
    panel.onchange = (event) => {
      const target = event.target as HTMLElement;
      if (target.closest('#champ-rounds')) syncRoundState();
      if (target.id === 'champ-laps') {
        const value = Number((target as HTMLInputElement).value);
        this.draftLaps = Number.isFinite(value) ? Math.round(value) : this.draftLaps;
        showError('');
      }
    };
    panel.oninput = (event) => {
      const target = event.target as HTMLInputElement;
      if (target.id === 'champ-laps') {
        const value = Number(target.value);
        if (Number.isFinite(value)) this.draftLaps = Math.round(value);
      } else if (target.id === 'champ-points') {
        const parsed = parsePointsInput(target.value);
        if (parsed) this.draftPoints = parsed;
        const note = panel.querySelector<HTMLElement>('#champ-points-note');
        if (note) note.textContent = parsed ? pointsSummary(parsed) : 'WHOLE NUMBERS · ONE SCORE PER PLACE';
      }
    };
    panel.onclick = (event) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('button');
      if (!target) return;
      if (target.id === 'champ-default' || target.id === 'champ-all') {
        const ids = new Set(target.id === 'champ-all' ? circuits.map((f) => f.id) : CHAMPIONSHIP_CALENDAR.map((r) => r.trackId));
        for (const box of panel.querySelectorAll<HTMLInputElement>('#champ-rounds input')) box.checked = ids.has(box.value);
        syncRoundState();
        return;
      }
      if (target.classList.contains('champ-preset')) {
        const points = (target.dataset.points ?? '').split(',').map((v) => Number(v)).filter((n) => Number.isFinite(n) && n >= 0);
        const clean = cleanPoints(points);
        if (!clean) return;
        this.draftPoints = clean;
        const input = panel.querySelector<HTMLInputElement>('#champ-points');
        if (input) input.value = clean.join(', ');
        const note = panel.querySelector<HTMLElement>('#champ-points-note');
        if (note) note.textContent = pointsSummary(clean);
        showError('');
        return;
      }
      if (target.id === 'champ-cancel') {
        this.champDraftReady = false;
        this.editingChampSeason = false;
        this.draftError = '';
        this.refreshChampionshipPanel();
        this.syncChampLaps();
        this.syncChampionshipTrack();
        return;
      }
      if (target.id === 'champ-save') {
        const rounds = this.draftRoundList();
        if (rounds.length === 0) {
          showError('Pick at least one round for the season.');
          return;
        }
        const lapsValue = Number(panel.querySelector<HTMLInputElement>('#champ-laps')?.value);
        if (!Number.isFinite(lapsValue) || lapsValue < MIN_CHAMPIONSHIP_LAPS || lapsValue > MAX_CHAMPIONSHIP_LAPS) {
          showError(`Laps per round must be a whole number from ${MIN_CHAMPIONSHIP_LAPS} to ${MAX_CHAMPIONSHIP_LAPS}.`);
          return;
        }
        const points = parsePointsInput(panel.querySelector<HTMLInputElement>('#champ-points')?.value ?? '');
        if (!points) {
          showError('Points must be whole numbers, for example 25, 18, 15, 12, 10.');
          return;
        }
        const previous = loadChampionshipSeason();
        const roster = editing ?? (previous && previous.nextRound === 0 ? previous : null);
        createChampionshipSeason({
          playerName: roster ? (roster.drivers.find((driver) => driver.isPlayer)?.name ?? currentAccount()?.name ?? this.config.driverName) : (currentAccount()?.name ?? this.config.driverName),
          aiCount: roster ? roster.aiCount : this.settings.aiCount,
          aiDifficulty: roster ? roster.aiDifficulty : this.settings.aiDifficulty,
          carClass: roster ? roster.carClass : this.config.carClass,
          rounds,
          laps: Math.round(lapsValue),
          points,
        });
        this.champDraftReady = false;
        this.editingChampSeason = false;
        this.draftError = '';
        this.refreshChampionshipPanel();
        this.syncChampLaps();
        this.refreshSummary();
        this.updateTabLabels();
        this.syncChampionshipTrack();
      }
    };
  }

  /** An active season: calendar, standings and the rounds/laps/points it was saved with. */
  private renderChampSeason(panel: HTMLElement, season: ChampionshipSeason): void {
    const calendar = season.rounds;
    const complete = season.nextRound >= season.rounds.length;
    const nextIndex = complete ? -1 : season.nextRound;
    const roundName = (id: string, fallback: string): string =>
      this.library.catalog.features.find((f) => f.id === id)?.name ?? fallback;
    const roundsHtml = calendar
      .map((round, i) => {
        const cls = i < season.nextRound ? 'done' : i === nextIndex ? 'next' : '';
        return `<span class="champ-round ${cls}">R${i + 1} · ${escapeText(roundName(round.trackId, round.trackName).toUpperCase())}</span>`;
      })
      .join('');
    let status: string;
    if (complete) {
      const leader = championshipStandings(season)[0];
      status = `SEASON COMPLETE · CHAMPION: ${leader.tag} · ${leader.name.toUpperCase()} · PRESS START FOR A NEW SEASON`;
    } else {
      const nextRound = calendar[season.nextRound];
      status = `ROUND ${season.nextRound + 1} OF ${season.rounds.length} · NEXT: ${roundName(nextRound.trackId, nextRound.trackName).toUpperCase()}`;
    }
    const body = `<div class="champ-standings">${championshipStandings(season)
      .map(
        (d) =>
          `<div class="result-stat-row champ-row${d.isPlayer ? ' player' : ''}"><span>${d.position}. ${escapeText(d.tag)} · ${escapeText(d.name)}</span><b>${d.points} PTS</b></div>`,
      )
      .join('')}</div>`;
    const points = season.points.map((p, i) => `${i + 1}:${p}`).join(' ');
    panel.innerHTML = `
      <div class="champ-head"><b>CHAMPIONSHIP SEASON</b><small>${calendar.length} ROUND${calendar.length === 1 ? '' : 'S'} · ${season.laps} LAP${season.laps === 1 ? '' : 'S'} · POINTS ${escapeText(points)}</small></div>
      <div class="champ-status">${escapeText(status)}</div>
      <div class="champ-calendar">${roundsHtml}</div>
      ${body}
      <div class="champ-actions">
        ${season.nextRound === 0 ? '<button id="champ-edit" class="btn-ghost small" type="button">EDIT SETUP</button>' : ''}
        <button id="champ-reset" class="btn-ghost small" type="button">NEW SEASON</button>
      </div>
    `;
    panel.onclick = (event) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('button');
      if (!target) return;
      if (target.id === 'champ-edit') {
        this.loadChampDraftFromSeason(season);
        this.refreshChampionshipPanel();
        return;
      }
      if (target.id === 'champ-reset') {
        resetChampionshipSeason();
        this.resetChampDraft();
        this.refreshChampionshipPanel();
        this.syncChampLaps();
        this.refreshSummary();
        this.updateTabLabels();
        this.syncChampionshipTrack();
      }
    };
  }

  private updateSetting<K extends keyof RaceSettings>(key: K, value: RaceSettings[K]): void {
    this.settings[key] = value;
    saveRaceSettings(this.settings);
    this.refreshSummary();
    this.updateTabLabels();
  }

  refresh(): void {
    this.config = loadCarConfig();
    const spec = CAR_CLASSES[this.config.carClass];
    for (const card of this.classCards) card.classList.toggle('active', card.dataset.value === this.config.carClass);
    const carName = element('race-car-title');
    carName.textContent = `${this.config.driverName.toUpperCase()} · ${spec.label.toUpperCase()}`;
    element('race-car-team').textContent = `${this.config.teamName.toUpperCase()} · ${this.config.livery.tag} · ${spec.blurb.toUpperCase()}`;
    const caption = spec.categoryLabel ?? CATEGORY_LABEL[spec.category] ?? spec.category.toUpperCase();
    const specLine = `${CLASS_TOP_SPEED[this.config.carClass]} KM/H · ${caption.toUpperCase()} · ${this.config.livery.aero.toUpperCase()}`;
    element('race-car-spec').textContent = specLine;
    element('race-car-class-label').textContent = spec.label;
    element('race-car-stage-spec').textContent = specLine;
    const liveryBar = `linear-gradient(90deg, ${this.config.livery.primary} 0 34%, ${this.config.livery.secondary} 34% 70%, ${this.config.livery.accent} 70%)`;
    element<HTMLElement>('race-car-swatch').style.background = `linear-gradient(135deg, ${this.config.livery.primary}, ${this.config.livery.secondary} 62%, ${this.config.livery.accent})`;
    element<HTMLElement>('race-livery-bar').style.background = liveryBar;
    this.refreshFacts();
    element('race-lap-value').textContent = `${this.laps} LAPS`;
    element<HTMLInputElement>('race-laps').value = String(this.laps);
    this.refreshTrack(this.library.selected);
    if (this.mode === 'championship') this.syncChampLaps();
    this.refreshSummary();
    this.updateTabLabels();
  }

  private refreshFacts(): void {
    const facts = document.getElementById('race-car-facts');
    if (!facts) return;
    const spec = CAR_CLASSES[this.config.carClass];
    const rows: Array<[string, string]> = [
      ['MASS', `${spec.mass} KG`],
      ['GRIP', `${Math.round(spec.grip * 100)}%`],
      ['WHEELBASE', `${spec.wheelbase.toFixed(2)} M`],
      ['AERO', spec.drs ? 'DRS' : spec.ers ? 'ERS' : spec.aero >= 0.8 ? 'HIGH' : 'LOW'],
    ];
    facts.innerHTML = rows.map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join('');
  }

  private get isRally(): boolean {
    const feature = this.library.selected;
    return (getTrackMeta(feature.id, feature.name).surface ?? 'asphalt') === 'gravel';
  }

  refreshTrack(feature: TrackFeature): void {
    const rally = (getTrackMeta(feature.id, feature.name).surface ?? 'asphalt') === 'gravel';
    element('race-track-map').innerHTML = createTrackPreviewSvg(feature, 430, 210);
    element('race-track-name').textContent = feature.name;
    element('race-track-meta').textContent = `${feature.location.toUpperCase()} · ${(feature.length / 1000).toFixed(3)} KM · ${rally ? 'GRAVEL STAGE' : `OPENED ${feature.opened || '—'}`}`;
    element('race-lap-value').textContent = rally ? 'STAGE' : `${this.laps} LAPS`;
    this.refreshFormat();
    this.updateTabLabels();
  }

  /** Each tab carries the current choice, so the screen reads at a glance. */
  private updateTabLabels(): void {
    const spec = CAR_CLASSES[this.config.carClass];
    const settings = this.settings;
    const rally = this.isRally;
    const meta: Record<RaceSetupTab, string> = {
      type: rally
        ? 'STAGE RUN'
        : this.mode === 'championship'
          ? 'CHAMPIONSHIP'
          : this.mode === 'weekend'
            ? 'RACE WEEKEND'
            : 'QUICK RACE',
      car: spec.label.toUpperCase(),
      // The city keeps this caption readable in a narrow tab.
      circuit: (this.library.selected.location || this.library.selected.name).toUpperCase(),
      conditions: rally
        ? `${settings.weather.toUpperCase()} · ${settings.timeOfDay.toUpperCase()} · STAGE`
        : `${settings.weather.toUpperCase()} · ${settings.timeOfDay.toUpperCase()} · ${settings.aiCount === 0 ? 'SOLO' : `${settings.aiCount} AI`}`,
      rules: rally
        ? 'LIMITS OFF · SOLO'
        : `LIMITS ${settings.trackLimits.toUpperCase()} · FLAGS ${settings.flags ? 'ON' : 'OFF'}`,
    };
    for (const button of this.tabButtons) {
      const small = button.querySelector('small');
      const key = button.dataset.tab as RaceSetupTab;
      if (small) small.textContent = meta[key];
    }
  }

  private refreshSummary(): void {
    const spec = CAR_CLASSES[this.config.carClass];
    const settings = this.settings;
    const rally = this.isRally;
    const champActive = this.activeChampSeason();
    const champRounds = champActive
      ? champActive.rounds.length
      : this.champDraftReady
        ? this.draftRoundList().length
        : CHAMPIONSHIP_CALENDAR.length;
    const champLaps = champActive ? champActive.laps : this.champDraftReady ? this.draftLaps : this.laps;
    const champPoints = champActive ? champActive.points : this.draftPoints;
    const champDriverCount = champActive ? champActive.drivers.length - 1 : settings.aiCount;
    element('race-summary-type').textContent = rally
      ? 'STAGE RUN'
      : this.mode === 'championship'
        ? 'CHAMPIONSHIP'
        : this.mode === 'weekend'
          ? 'RACE WEEKEND'
          : 'QUICK RACE';
    element('race-summary-car').textContent = `${this.config.livery.tag} · ${spec.label.toUpperCase()}`;
    element('race-summary-track').textContent = this.library.selected.name.toUpperCase();
    element('race-summary-conditions').textContent = rally
      ? `${settings.weather.toUpperCase()} · ${settings.timeOfDay.toUpperCase()} · STAGE SOLO`
      : this.mode === 'championship'
        ? `${settings.weather.toUpperCase()} · ${settings.timeOfDay.toUpperCase()} · ${champDriverCount === 0 ? 'SOLO' : `${champDriverCount} AI`}`
        : `${settings.weather.toUpperCase()} · ${settings.timeOfDay.toUpperCase()} · ${settings.aiCount === 0 ? 'SOLO' : `${settings.aiCount} AI`}`;
    element('race-summary-rules').textContent = rally
      ? 'STAGE TIME TRIAL · NO TRAFFIC · LIMITS OFF'
      : this.mode === 'championship'
        ? `${champRounds} ROUND${champRounds === 1 ? '' : 'S'} · ${AI_DIFFICULTY_LABELS[champActive ? champActive.aiDifficulty : settings.aiDifficulty].toUpperCase()} · POINTS ${champPoints[0] ?? 0}/${champPoints[1] ?? 0}/${champPoints[2] ?? 0}${champPoints.length > 3 ? '/…' : ''} · LIMITS ${settings.trackLimits.toUpperCase()}`
        : this.mode === 'weekend'
          ? `P ${settings.practiceMinutes === 0 ? 'SKIP' : `${settings.practiceMinutes} MIN`} · Q ${settings.qualifyingMinutes} MIN · LIMITS ${settings.trackLimits.toUpperCase()}`
          : `${AI_DIFFICULTY_LABELS[settings.aiDifficulty].toUpperCase()} · ${AI_AGGRESSION_LABELS[settings.aiAggression].toUpperCase()} AGGRO · LIMITS ${settings.trackLimits.toUpperCase()} · FLAGS ${settings.flags ? 'ON' : 'OFF'}`;
    element('race-summary-laps').textContent = rally
      ? 'STAGE RUN'
      : this.mode === 'championship'
        ? `${champLaps} LAP${champLaps === 1 ? '' : 'S'}`
        : this.mode === 'weekend'
          ? `${this.laps} LAP GP`
          : `${this.laps} LAPS`;
  }
}
