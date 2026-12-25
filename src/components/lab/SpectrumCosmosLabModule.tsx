import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bell,
  CheckCircle2,
  Compass,
  Drum,
  Flame,
  Headphones,
  Play,
  Sliders,
  Sparkles,
  Square,
  Sun,
} from 'lucide-react';
import {
  BOLERO_SPECTRAL_PARTIALS,
  INTERSTELLAR_LAYERS,
  PROKOFIEV_DISPLACEMENT_LEVELS,
  RACHMANINOFF_BELL_SECTIONS,
  SPECTRUM_COSMOS_BRIDGES,
  TRISTAN_RESOLUTIONS,
  ZARATHUSTRA_SUNRISE_WAVES,
  type LabExperimentId,
} from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import type { OpenWorkInPlayerOptions } from '../../state/SalonStateContext';
import { LabCollapseButton } from './LabCollapseButton';

export interface SpectrumCosmosLabModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWorkAt: (
    workId: string,
    options?: OpenWorkInPlayerOptions,
  ) => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

type BoleroPartialId = 'horn' | 'celesta' | 'piccolo2' | 'piccolo1';
type BoleroModulation = 'c-major' | 'e-major';
type TristanProkofievMode = 'tristan' | 'prokofiev';
type TristanResolutionId = 'tristan-e7' | 'deceptive-f' | 'liebestod-b';
type ProkofievDisplacementPct = 0 | 50 | 100;
type CosmosMode = 'zarathustra-sunrise' | 'zarathustra-bitonal' | 'interstellar';
type SunriseWave = 1 | 2 | 3;
type InterstellarLevel = 1 | 2 | 3 | 4;
type RachmaninoffSectionId = 'lento' | 'agitato' | 'reprise-4staff';
type RachmaninoffBellId = 'A' | 'G#' | 'C#';

interface BoleroChannelState {
  readonly horn: boolean;
  readonly celesta: boolean;
  readonly piccolo2: boolean;
  readonly piccolo1: boolean;
}

const RACH_BELL_LIST: readonly {
  readonly id: RachmaninoffBellId;
  readonly label: string;
  readonly shortNote: string;
  readonly cx: number;
  readonly bellWidth: number;
  readonly bellHeight: number;
}[] = [
  {
    id: 'A',
    label: 'A harang',
    shortNote: 'A',
    cx: 84,
    bellWidth: 44,
    bellHeight: 42,
  },
  {
    id: 'G#',
    label: 'Gisz harang',
    shortNote: 'Gisz',
    cx: 180,
    bellWidth: 48,
    bellHeight: 46,
  },
  {
    id: 'C#',
    label: 'Cisz harang',
    shortNote: 'Cisz',
    cx: 276,
    bellWidth: 54,
    bellHeight: 52,
  },
];

const PROKOFIEV_KNIGHT_BARS: readonly {
  readonly baseHeight: number;
  readonly wrongNoteDir: -1 | 0 | 1;
}[] = [
  { baseHeight: 74, wrongNoteDir: 0 },
  { baseHeight: 52, wrongNoteDir: -1 },
  { baseHeight: 68, wrongNoteDir: 1 },
  { baseHeight: 46, wrongNoteDir: 0 },
  { baseHeight: 82, wrongNoteDir: 1 },
  { baseHeight: 58, wrongNoteDir: -1 },
  { baseHeight: 72, wrongNoteDir: 1 },
  { baseHeight: 60, wrongNoteDir: -1 },
];

function buildBoleroFourierPath(
  channels: BoleroChannelState,
  modulation: BoleroModulation,
): string {
  const sampleCount = 96;
  const startX = 20;
  const spanX = 320;
  const centerY = 148;
  const maxAmp = 24;

  const a1 = channels.horn ? 1.0 : 0.08;
  const a2 = channels.celesta ? 0.56 : 0;
  const a3 = channels.piccolo2 ? 0.44 : 0;
  const a4 = channels.celesta ? 0.3 : 0;
  const a5 = channels.piccolo1 ? 0.36 : 0;
  const totalWeight = Math.max(0.25, a1 + a2 + a3 + a4 + a5);
  const cycles = modulation === 'e-major' ? 2.5 : 2.0;

  const points: string[] = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    const u = i / sampleCount;
    const t = u * Math.PI * 2 * cycles;
    const raw =
      a1 * Math.sin(t) +
      a2 * Math.sin(2 * t) +
      a3 * Math.sin(3 * t) +
      a4 * Math.sin(4 * t) +
      a5 * Math.sin(5 * t);
    const x = startX + u * spanX;
    const y = centerY - (raw / totalWeight) * maxAmp;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

function buildJulietFlutePath(): string {
  const sampleCount = 72;
  const startX = 20;
  const spanX = 320;
  const centerY = 92;
  const points: string[] = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    const u = i / sampleCount;
    const x = startX + u * spanX;
    const y =
      centerY -
      Math.sin(u * Math.PI * 3.0) * 20 -
      Math.sin(u * Math.PI * 6.0) * 5;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

export function SpectrumCosmosLabModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWorkAt,
  isCollapsed = false,
  onToggleCollapse,
}: SpectrumCosmosLabModuleProps) {
  // Experiment 19: Ravel Bolero Spectral Organ
  const [boleroChannels, setBoleroChannels] = useState<BoleroChannelState>({
    horn: true,
    celesta: true,
    piccolo2: false,
    piccolo1: false,
  });
  const [boleroSnare, setBoleroSnare] = useState<boolean>(true);
  const [boleroModulation, setBoleroModulation] =
    useState<BoleroModulation>('c-major');
  const [boleroActiveStep, setBoleroActiveStep] = useState<number | null>(null);

  // Experiment 20: Wagner Tristan & Prokofiev Wrong-Note Lab
  const [tpMode, setTpMode] = useState<TristanProkofievMode>('tristan');
  const [tristanRes, setTristanRes] =
    useState<TristanResolutionId>('tristan-e7');
  const [prokofievDisp, setProkofievDisp] =
    useState<ProkofievDisplacementPct>(100);
  const [julietWindow, setJulietWindow] = useState<boolean>(false);
  const [tpActiveStep, setTpActiveStep] = useState<number | null>(null);

  // Experiment 21: Strauss Zarathustra & Zimmer Interstellar Cosmos
  const [cosmosMode, setCosmosMode] = useState<CosmosMode>(
    'zarathustra-sunrise',
  );
  const [sunriseWave, setSunriseWave] = useState<SunriseWave>(1);
  const [natureC, setNatureC] = useState<boolean>(true);
  const [spiritBMajor, setSpiritBMajor] = useState<boolean>(true);
  const [interstellarLayers, setInterstellarLayers] =
    useState<InterstellarLevel>(2);
  const [cosmosActiveStep, setCosmosActiveStep] = useState<number | null>(null);

  // Experiment 22: Rachmaninoff Moscow Bells (4-staff Piano)
  const [rachSection, setRachSection] =
    useState<RachmaninoffSectionId>('lento');
  const [pedalResonancePct, setPedalResonancePct] = useState<number>(70);
  const [struckBell, setStruckBell] = useState<RachmaninoffBellId | null>(null);
  const [rachActiveStep, setRachActiveStep] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      labAudioEngine.stopAll();
    };
  }, []);

  const exp19Done = completedExperiments.has('spectrum-bolero-organ');
  const exp20Done = completedExperiments.has('spectrum-tristan-prokofiev');
  const exp21Done = completedExperiments.has('spectrum-zarathustra-cosmos');
  const exp22Done = completedExperiments.has('spectrum-rachmaninoff-bells');

  const completedCount =
    Number(exp19Done) +
    Number(exp20Done) +
    Number(exp21Done) +
    Number(exp22Done);
  const isModuleBadgeUnlocked = completedCount === 4;

  // --- Derived Data ---
  const boleroWaveformPath = useMemo(
    () => buildBoleroFourierPath(boleroChannels, boleroModulation),
    [boleroChannels, boleroModulation],
  );
  const julietFlutePath = useMemo(() => buildJulietFlutePath(), []);

  const boleroPipes = useMemo(
    () => [
      {
        id: 'pipe-1',
        label: '1. Kürt',
        sub: 'C alap (1x)',
        active: boleroChannels.horn,
        height: 70,
        colorVar: 'var(--lab-amber)',
      },
      {
        id: 'pipe-2',
        label: '2. Cseleszta',
        sub: 'Oktáv (2x)',
        active: boleroChannels.celesta,
        height: 58,
        colorVar: 'var(--lab-teal)',
      },
      {
        id: 'pipe-3',
        label: '3. Pikoló 2 (G)',
        sub: 'Kvint (3x)',
        active: boleroChannels.piccolo2,
        height: 48,
        colorVar: 'var(--lab-emerald)',
      },
      {
        id: 'pipe-4',
        label: '4. Cseleszta 4x',
        sub: 'Dupla oktáv (4x)',
        active: boleroChannels.celesta,
        height: 40,
        colorVar: 'var(--lab-teal)',
      },
      {
        id: 'pipe-5',
        label: '5. Pikoló 1 (E)',
        sub: 'Terc (5x)',
        active: boleroChannels.piccolo1,
        height: 34,
        colorVar: 'var(--lab-terracotta)',
      },
    ],
    [boleroChannels],
  );

  const activeBoleroPipeCount = boleroPipes.filter((p) => p.active).length;

  const activeTristan =
    TRISTAN_RESOLUTIONS.find((r) => r.id === tristanRes) ??
    TRISTAN_RESOLUTIONS[0]!;
  const tristanNeedleAngle = -72 + (activeTristan.tensionPct / 100) * 144;

  const activeProkofiev =
    PROKOFIEV_DISPLACEMENT_LEVELS.find((d) => d.pct === prokofievDisp) ??
    PROKOFIEV_DISPLACEMENT_LEVELS[0]!;

  const activeSunriseWave =
    ZARATHUSTRA_SUNRISE_WAVES.find((w) => w.wave === sunriseWave) ??
    ZARATHUSTRA_SUNRISE_WAVES[0]!;

  const activeInterstellar =
    INTERSTELLAR_LAYERS.find((l) => l.level === interstellarLayers) ??
    INTERSTELLAR_LAYERS[0]!;

  const activeRachSection =
    RACHMANINOFF_BELL_SECTIONS.find((s) => s.id === rachSection) ??
    RACHMANINOFF_BELL_SECTIONS[0]!;

  const activeTpBridge =
    tpMode === 'tristan'
      ? SPECTRUM_COSMOS_BRIDGES.tristan
      : SPECTRUM_COSMOS_BRIDGES.prokofiev;

  const activeCosmosBridge =
    cosmosMode === 'zarathustra-sunrise'
      ? SPECTRUM_COSMOS_BRIDGES.zarathustraSunrise
      : cosmosMode === 'zarathustra-bitonal'
        ? SPECTRUM_COSMOS_BRIDGES.zarathustraBitonal
        : SPECTRUM_COSMOS_BRIDGES.interstellar;

  // --- Handlers: Experiment 19 (Bolero) ---
  const triggerBoleroPlay = (
    nextChannels: BoleroChannelState,
    nextSnare: boolean,
    nextMod: BoleroModulation,
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('spectrum-bolero-organ');
    labAudioEngine.playBoleroSpectralOrgan({
      horn: nextChannels.horn,
      celesta: nextChannels.celesta,
      piccolo2: nextChannels.piccolo2,
      piccolo1: nextChannels.piccolo1,
      snareOstinato: nextSnare,
      modulation: nextMod,
      onStepChange: (step) => setBoleroActiveStep(step),
    });
  };

  const handleToggleBoleroPartial = (partialId: BoleroPartialId) => {
    const nextChannels: BoleroChannelState = {
      ...boleroChannels,
      [partialId]: !boleroChannels[partialId],
    };
    setBoleroChannels(nextChannels);
    triggerBoleroPlay(nextChannels, boleroSnare, boleroModulation);
  };

  const handleToggleBoleroSnare = () => {
    const nextSnare = !boleroSnare;
    setBoleroSnare(nextSnare);
    triggerBoleroPlay(boleroChannels, nextSnare, boleroModulation);
  };

  const handleSelectBoleroModulation = (nextMod: BoleroModulation) => {
    setBoleroModulation(nextMod);
    triggerBoleroPlay(boleroChannels, boleroSnare, nextMod);
  };

  const handleStopBolero = () => {
    labAudioEngine.stopAll();
    setBoleroActiveStep(null);
  };

  // --- Handlers: Experiment 20 (Wagner & Prokofiev) ---
  const triggerTpPlay = (
    nextMode: TristanProkofievMode,
    overrides?: {
      readonly resolution?: TristanResolutionId;
      readonly displacementPct?: ProkofievDisplacementPct;
      readonly julietWindow?: boolean;
    },
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('spectrum-tristan-prokofiev');
    if (nextMode === 'tristan') {
      labAudioEngine.playTristanProkofievLab({
        mode: 'tristan',
        resolution: overrides?.resolution ?? tristanRes,
        onStepChange: (step) => setTpActiveStep(step),
      });
    } else {
      labAudioEngine.playTristanProkofievLab({
        mode: 'prokofiev',
        displacementPct: overrides?.displacementPct ?? prokofievDisp,
        julietWindow: overrides?.julietWindow ?? julietWindow,
        onStepChange: (step) => setTpActiveStep(step),
      });
    }
  };

  const handleSelectTpMode = (nextMode: TristanProkofievMode) => {
    setTpMode(nextMode);
    triggerTpPlay(nextMode);
  };

  const handleSelectTristanRes = (nextRes: TristanResolutionId) => {
    setTristanRes(nextRes);
    triggerTpPlay('tristan', { resolution: nextRes });
  };

  const handleSelectProkofievDisp = (nextDisp: ProkofievDisplacementPct) => {
    setProkofievDisp(nextDisp);
    triggerTpPlay('prokofiev', { displacementPct: nextDisp });
  };

  const handleToggleJulietWindow = () => {
    const nextJuliet = !julietWindow;
    setJulietWindow(nextJuliet);
    triggerTpPlay('prokofiev', { julietWindow: nextJuliet });
  };

  const handleStopTp = () => {
    labAudioEngine.stopAll();
    setTpActiveStep(null);
  };

  // --- Handlers: Experiment 21 (Strauss & Zimmer) ---
  const triggerCosmosPlay = (
    nextMode: CosmosMode,
    overrides?: {
      readonly sunriseWave?: SunriseWave;
      readonly natureC?: boolean;
      readonly spiritBMajor?: boolean;
      readonly interstellarLayers?: InterstellarLevel;
    },
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('spectrum-zarathustra-cosmos');
    if (nextMode === 'zarathustra-sunrise') {
      labAudioEngine.playZarathustraInterstellarCosmos({
        mode: 'zarathustra-sunrise',
        sunriseWave: overrides?.sunriseWave ?? sunriseWave,
        onStepChange: (step) => setCosmosActiveStep(step),
      });
    } else if (nextMode === 'zarathustra-bitonal') {
      labAudioEngine.playZarathustraInterstellarCosmos({
        mode: 'zarathustra-bitonal',
        natureC: overrides?.natureC ?? natureC,
        spiritBMajor: overrides?.spiritBMajor ?? spiritBMajor,
        onStepChange: (step) => setCosmosActiveStep(step),
      });
    } else {
      labAudioEngine.playZarathustraInterstellarCosmos({
        mode: 'interstellar',
        interstellarLayers:
          overrides?.interstellarLayers ?? interstellarLayers,
        onStepChange: (step) => setCosmosActiveStep(step),
      });
    }
  };

  const handleSelectCosmosMode = (nextMode: CosmosMode) => {
    setCosmosMode(nextMode);
    triggerCosmosPlay(nextMode);
  };

  const handleSelectSunriseWave = (nextWave: SunriseWave) => {
    setSunriseWave(nextWave);
    triggerCosmosPlay('zarathustra-sunrise', { sunriseWave: nextWave });
  };

  const handleToggleNatureC = () => {
    const nextC = !natureC;
    setNatureC(nextC);
    triggerCosmosPlay('zarathustra-bitonal', { natureC: nextC });
  };

  const handleToggleSpiritB = () => {
    const nextB = !spiritBMajor;
    setSpiritBMajor(nextB);
    triggerCosmosPlay('zarathustra-bitonal', { spiritBMajor: nextB });
  };

  const handleSelectInterstellarLevel = (nextLevel: InterstellarLevel) => {
    setInterstellarLayers(nextLevel);
    triggerCosmosPlay('interstellar', { interstellarLayers: nextLevel });
  };

  const handleStopCosmos = () => {
    labAudioEngine.stopAll();
    setCosmosActiveStep(null);
  };

  // --- Handlers: Experiment 22 (Rachmaninoff) ---
  const triggerRachPlay = (
    nextSection: RachmaninoffSectionId,
    nextPedal: number,
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('spectrum-rachmaninoff-bells');
    labAudioEngine.playRachmaninoffBells({
      section: nextSection,
      pedalResonancePct: nextPedal,
      onStepChange: (step) => setRachActiveStep(step),
    });
  };

  const handleSelectRachSection = (nextSection: RachmaninoffSectionId) => {
    setRachSection(nextSection);
    triggerRachPlay(nextSection, pedalResonancePct);
  };

  const handleStrikeRachBell = (bell: RachmaninoffBellId) => {
    setStruckBell(bell);
    onBeforePlaySound();
    onCompleteExperiment('spectrum-rachmaninoff-bells');
    labAudioEngine.playSingleRachmaninoffBell(bell, pedalResonancePct);
  };

  const handleStopRach = () => {
    labAudioEngine.stopAll();
    setRachActiveStep(null);
    setStruckBell(null);
  };

  // --- Sunrise SVG geometry ---
  const sunCy = sunriseWave === 1 ? 128 : sunriseWave === 2 ? 102 : 76;
  const sunR = sunriseWave === 1 ? 22 : sunriseWave === 2 ? 32 : 42;
  const sunRayCount = sunriseWave === 1 ? 6 : sunriseWave === 2 ? 10 : 14;
  const sunOrbFill =
    sunriseWave === 1
      ? 'var(--lab-teal)'
      : sunriseWave === 2
        ? 'var(--lab-amber-soft)'
        : 'var(--lab-amber)';
  const sunOrbStroke =
    sunriseWave === 1 ? 'var(--lab-teal)' : 'var(--lab-amber)';

  // --- Rachmaninoff resonance rings count (1..4) ---
  const pedalRingCount =
    pedalResonancePct < 20
      ? 1
      : pedalResonancePct < 55
        ? 2
        : pedalResonancePct < 85
          ? 3
          : 4;
  const pedalRingBaseRadius = 14 + (pedalResonancePct / 100) * 18;
  const isFourStaff = activeRachSection.staffCount === 4;

  // --- Interstellar clock hand angle ---
  const clockAngleDeg =
    interstellarLayers * 42 + ((cosmosActiveStep ?? 0) % 12) * 30;

  return (
    <article
      id="lab-module-spectrum"
      data-testid="lab-module-spectrum"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card lab-module-card--spectrum${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-spectrum-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--teal">
              7. modul · Spektrum &amp; Kozmosz
            </span>
            <span
              data-testid="spectrum-module-badge-pill"
              className={`lab-spectrum-badge-pill${isModuleBadgeUnlocked ? ' lab-spectrum-badge-pill--unlocked' : ''}`}
            >
              <Award size={14} aria-hidden="true" />
              <span>Spektrum- és Kozmoszmester</span>
            </span>
            <h3
              id="lab-module-spectrum-title"
              className="lab-module-card__title"
            >
              7. Mesterlabor: Spektrum, Vágy és Kozmosz
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-spectrum"
              moduleTitle="7. Mesterlabor: Spektrum, Vágy és Kozmosz"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={completedCount}
              totalCount={4}
              countUnitLabel="kísérlet"
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Négy új nagyzenekari és akusztikai műhely: keverd ki{' '}
            <strong>Ravel spektrális orgonáját</strong>, teszteld{' '}
            <strong>Wagner Trisztán-vágyát és Prokofjev félreütéseit</strong>,
            lépj be <strong>Strauss és Zimmer kozmoszába</strong>, végül kongasd
            meg <strong>Rahmanyinov 4 kottasoros moszkvai harangjait</strong>!
          </p>
        )}
      </header>

      {!isCollapsed && (
        <div className="lab-spectrum-grid">
          {/* ==================== EXPERIMENT 19: RAVEL BOLERO ==================== */}
          <div
            data-testid="lab-exp-bolero-organ"
            className="lab-experiment-box lab-spectrum-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Sliders size={18} aria-hidden="true" />
                <span>
                  19. kísérlet: Ravel Boléro: Spektrális Orgona-keverő
                </span>
              </h4>
              {exp19Done && (
                <span
                  data-testid="lab-done-spectrum-bolero-organ"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Ravel a <strong>149. ütemben</strong> egyetlen óriási
              orgonasípként rétegezte össze a kürtöt, a cselesztát és a két
              pikolót. Kapcsold be a felhang-csatornákat, figyeld a{' '}
              <strong>Fourier-hullámformát</strong>, majd válts a 326. ütem{' '}
              <strong>E-dúr sokkjára</strong>!
            </p>

            {/* 4 Spectral Partial Toggles */}
            <div
              className="bolero-partials-grid"
              role="group"
              aria-label="Ravel Boléro spektrális felhang csatornák"
            >
              {BOLERO_SPECTRAL_PARTIALS.map((item) => {
                const isActive = boleroChannels[item.id as BoleroPartialId];
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`bolero-partial-${item.id}`}
                    aria-pressed={isActive}
                    className={`bolero-partial-btn bolero-partial-btn--${item.id}${isActive ? ' bolero-partial-btn--active' : ''}`}
                    onClick={() =>
                      handleToggleBoleroPartial(item.id as BoleroPartialId)
                    }
                  >
                    <span className="bolero-partial-btn__head">
                      <span>
                        {item.partialLabel}: {item.instrument}
                      </span>
                      <span className="tabular-nums">
                        {isActive ? 'BE' : 'KI'}
                      </span>
                    </span>
                    <span className="bolero-partial-btn__sub">
                      {item.intervalHint} (
                      {item.id === 'celesta' ? '2x + 4x' : `${item.multiplier}x`}
                      )
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Snare + Modulation Controls */}
            <div
              className="bolero-controls-row"
              role="group"
              aria-label="Pergődob és moduláció kapcsolók"
            >
              <button
                type="button"
                data-testid="bolero-snare-toggle"
                aria-pressed={boleroSnare}
                className={`bolero-switch-btn${boleroSnare ? ' bolero-switch-btn--snare-active' : ''}`}
                onClick={handleToggleBoleroSnare}
              >
                <Drum size={15} aria-hidden="true" />
                <span>Pergődob: {boleroSnare ? 'BE' : 'KI'}</span>
              </button>

              <button
                type="button"
                data-testid="bolero-mod-c-major"
                aria-pressed={boleroModulation === 'c-major'}
                className={`bolero-switch-btn${boleroModulation === 'c-major' ? ' bolero-switch-btn--cmajor-active' : ''}`}
                onClick={() => handleSelectBoleroModulation('c-major')}
              >
                <span>C-dúr (1-325. ütem)</span>
              </button>

              <button
                type="button"
                data-testid="bolero-mod-e-major"
                aria-pressed={boleroModulation === 'e-major'}
                className={`bolero-switch-btn${boleroModulation === 'e-major' ? ' bolero-switch-btn--emajor-active' : ''}`}
                onClick={() => handleSelectBoleroModulation('e-major')}
              >
                <span>326. ütem: E-dúr sokk!</span>
              </button>
            </div>

            {/* Live SVG: 5 Harmonic Pipe Columns + Real-time Fourier Composite Waveform */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 196"
                className="lab-svg"
                data-testid="bolero-spectral-svg"
                data-modulation={boleroModulation}
                data-active-partials={activeBoleroPipeCount}
                data-snare={String(boleroSnare)}
                role="img"
                aria-label={`Ravel Boléro spektrális orgona és Fourier-hullámforma, ${activeBoleroPipeCount} aktív felhangsíp, ${boleroModulation === 'e-major' ? 'E-dúr moduláció' : 'C-dúr alap'}`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="196"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* Top Harmonic Pipe Rack */}
                <rect
                  x="12"
                  y="10"
                  width="336"
                  height="96"
                  rx="7"
                  fill={
                    boleroModulation === 'e-major'
                      ? 'var(--lab-terracotta-soft)'
                      : 'var(--lab-surface-alt)'
                  }
                  stroke={
                    boleroModulation === 'e-major'
                      ? 'var(--lab-terracotta)'
                      : 'var(--lab-svg-grid)'
                  }
                  strokeWidth="1.2"
                  opacity="0.9"
                />

                {boleroPipes.map((pipe, idx) => {
                  const x = 24 + idx * 64;
                  const pipeY = 86 - pipe.height;
                  const isStepped =
                    boleroActiveStep !== null && boleroActiveStep % 5 === idx;
                  const activeFill =
                    boleroModulation === 'e-major'
                      ? 'var(--lab-terracotta)'
                      : pipe.colorVar;
                  return (
                    <g
                      key={pipe.id}
                      data-testid={`bolero-pipe-${idx + 1}`}
                      data-active={String(pipe.active)}
                    >
                      <rect
                        className="spectrum-svg-transition"
                        x={x + 12}
                        y={pipeY}
                        width="32"
                        height={pipe.height}
                        rx="4"
                        fill={pipe.active ? activeFill : 'var(--lab-surface)'}
                        stroke={
                          pipe.active ? activeFill : 'var(--lab-svg-grid)'
                        }
                        strokeWidth={isStepped ? 2.5 : 1.4}
                        opacity={pipe.active ? 0.94 : 0.35}
                      />
                      {/* Pipe mouth slit */}
                      <rect
                        x={x + 18}
                        y={74}
                        width="20"
                        height="4"
                        rx="1.5"
                        fill="var(--lab-svg-bg)"
                        opacity={pipe.active ? 0.85 : 0.3}
                      />
                      {/* Pipe foot cone */}
                      <polygon
                        points={`${x + 16},86 ${x + 40},86 ${x + 28},94`}
                        fill={pipe.active ? activeFill : 'var(--lab-svg-grid)'}
                        opacity={pipe.active ? 0.85 : 0.3}
                      />
                      <text
                        x={x + 28}
                        y={102}
                        textAnchor="middle"
                        fill={
                          pipe.active
                            ? 'var(--text-primary)'
                            : 'var(--text-muted)'
                        }
                        fontSize="7.8"
                        fontWeight={pipe.active ? '700' : '500'}
                      >
                        {pipe.label}
                      </text>
                    </g>
                  );
                })}

                {/* E-major Trombone Glissando Surge Arrow */}
                {boleroModulation === 'e-major' && (
                  <g data-testid="bolero-emajor-surge">
                    <path
                      d="M 244 82 Q 288 60 332 22"
                      fill="none"
                      stroke="var(--lab-amber)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <polygon
                      points="336,18 324,22 331,30"
                      fill="var(--lab-amber)"
                    />
                    <rect
                      x="228"
                      y="14"
                      width="98"
                      height="16"
                      rx="4"
                      fill="var(--lab-terracotta)"
                    />
                    <text
                      x="277"
                      y="25"
                      textAnchor="middle"
                      fill="var(--lab-on-accent)"
                      fontSize="8.5"
                      fontWeight="800"
                    >
                      E-dúr glissando!
                    </text>
                  </g>
                )}

                {/* Bottom Fourier Oscilloscope Box */}
                <rect
                  x="12"
                  y="114"
                  width="336"
                  height="72"
                  rx="7"
                  fill="var(--lab-surface)"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1"
                />
                <line
                  x1="20"
                  y1="148"
                  x2="340"
                  y2="148"
                  stroke="var(--lab-svg-grid)"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text
                  x="20"
                  y="126"
                  fill="var(--text-muted)"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  FOURIER-HULLÁM ({boleroModulation === 'e-major' ? 'E-dúr +4 félhang' : 'C-dúr alap'})
                </text>
                <path
                  data-testid="bolero-waveform-path"
                  d={boleroWaveformPath}
                  fill="none"
                  stroke={
                    boleroModulation === 'e-major'
                      ? 'var(--lab-terracotta)'
                      : 'var(--lab-amber)'
                  }
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {/* Snare ostinato pulse markers */}
                {boleroSnare &&
                  [0, 1, 2, 3, 4, 5, 6, 7].map((dot) => {
                    const isAccent = dot === 0 || dot === 3 || dot === 6;
                    const isHit =
                      boleroActiveStep !== null && boleroActiveStep % 8 === dot;
                    return (
                      <circle
                        key={dot}
                        cx={36 + dot * 41}
                        cy={177}
                        r={isHit ? 4.2 : isAccent ? 3.2 : 2.1}
                        fill={
                          isHit
                            ? 'var(--lab-amber)'
                            : isAccent
                              ? 'var(--lab-emerald)'
                              : 'var(--lab-svg-grid)'
                        }
                      />
                    );
                  })}
              </svg>
            </div>

            <div className="lab-spectrum-readout">
              <span>
                Aktív orgonasípok:{' '}
                <strong className="tabular-nums">
                  {activeBoleroPipeCount} / 5 felhang
                </strong>
              </span>
              <span
                className={`lab-spectrum-pill ${
                  boleroModulation === 'e-major'
                    ? 'lab-spectrum-pill--terracotta'
                    : 'lab-spectrum-pill--amber'
                }`}
              >
                {boleroModulation === 'e-major'
                  ? '326. ütem: E-dúr sokk'
                  : 'C-dúr spektrum'}
              </span>
            </div>

            <p className="lab-caption-note">
              {boleroModulation === 'e-major'
                ? 'A 326. ütemben 14 perc C-dúr hipnózis után Ravel hirtelen E-dúrba robbant, a harsonák pedig csúszó glissandóval tépik szét a feszültséget!'
                : 'Amikor csak a kürt szól, a hullám szinte tiszta szinusz. A cseleszta és a két pikoló felhangjai fokozatosan csipkézett, ragyogó orgona-spektrummá alakítják!'}
            </p>

            <div className="lab-spectrum-actions">
              <button
                type="button"
                data-testid="bolero-play-btn"
                className="lab-btn lab-btn--amber"
                onClick={() =>
                  triggerBoleroPlay(
                    boleroChannels,
                    boleroSnare,
                    boleroModulation,
                  )
                }
              >
                <Play size={16} aria-hidden="true" />
                <span>Spektrum lejátszása</span>
              </button>
              <button
                type="button"
                data-testid="bolero-stop-btn"
                className="lab-btn lab-spectrum-stop-btn"
                onClick={handleStopBolero}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-spectrum-bridge-wrap">
                <button
                  type="button"
                  data-testid="bolero-bridge-btn"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(SPECTRUM_COSMOS_BRIDGES.bolero.workId, {
                      recordingId: SPECTRUM_COSMOS_BRIDGES.bolero.recordingId,
                      seekSec: SPECTRUM_COSMOS_BRIDGES.bolero.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{SPECTRUM_COSMOS_BRIDGES.bolero.ctaLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ==================== EXPERIMENT 20: WAGNER & PROKOFIEV ==================== */}
          <div
            data-testid="lab-exp-tristan-prokofiev"
            className="lab-experiment-box lab-spectrum-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Flame size={18} aria-hidden="true" />
                <span>
                  20. kísérlet: Wagner Trisztán-akkord &amp; Prokofjev
                  „Félreütés” Labor
                </span>
              </h4>
              {exp20Done && (
                <span
                  data-testid="lab-done-spectrum-tristan-prokofiev"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Két mesteri trükk a harmónia felforgatására: Wagner{' '}
              <strong>négy órán át halogatja</strong> a végső feloldást,
              Prokofjev pedig <strong>félhanggal elcsúsztatott hangokkal</strong>{' '}
              teszi élesen groteszkké a Capulet-lovagokat!
            </p>

            {/* 2 Mode Tabs */}
            <div
              className="spectrum-tabs-2"
              role="group"
              aria-label="Wagner vagy Prokofjev mód választó"
            >
              <button
                type="button"
                data-testid="tristan-prokofiev-tab-tristan"
                aria-pressed={tpMode === 'tristan'}
                className={`spectrum-mode-tab${tpMode === 'tristan' ? ' spectrum-mode-tab--active-terracotta' : ''}`}
                onClick={() => handleSelectTpMode('tristan')}
              >
                <span>Wagner: Trisztán-akkord</span>
              </button>
              <button
                type="button"
                data-testid="tristan-prokofiev-tab-prokofiev"
                aria-pressed={tpMode === 'prokofiev'}
                className={`spectrum-mode-tab${tpMode === 'prokofiev' ? ' spectrum-mode-tab--active-teal' : ''}`}
                onClick={() => handleSelectTpMode('prokofiev')}
              >
                <span>Prokofjev: Lovagok tánca</span>
              </button>
            </div>

            {tpMode === 'tristan' ? (
              <div className="spectrum-subpanel">
                <div
                  className="tristan-res-grid"
                  role="group"
                  aria-label="Trisztán-akkord feloldásai"
                >
                  {TRISTAN_RESOLUTIONS.map((res) => {
                    const isSelected = tristanRes === res.id;
                    const activeClass =
                      res.id === 'tristan-e7'
                        ? ' tristan-res-btn--active-terracotta'
                        : res.id === 'deceptive-f'
                          ? ' tristan-res-btn--active-amber'
                          : ' tristan-res-btn--active-emerald';
                    return (
                      <button
                        key={res.id}
                        type="button"
                        data-testid={`tristan-res-${res.id}`}
                        aria-pressed={isSelected}
                        className={`tristan-res-btn${isSelected ? activeClass : ''}`}
                        onClick={() =>
                          handleSelectTristanRes(res.id as TristanResolutionId)
                        }
                      >
                        <span className="tristan-res-btn__label">
                          {res.label}
                        </span>
                        <span className="tristan-res-btn__meta">
                          {res.chordFormula} · {res.tensionPct}%
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Wagner SVG: 4 Voice-Leading Tracks + Tension Arc Gauge */}
                <div className="lab-svg-stage">
                  <svg
                    viewBox="0 0 360 184"
                    className="lab-svg"
                    data-testid="tristan-svg"
                    data-resolution={tristanRes}
                    data-tension={activeTristan.tensionPct}
                    role="img"
                    aria-label={`Wagner Trisztán-akkord szólamvezetés és feszültségmérő: ${activeTristan.label}, feszültség ${activeTristan.tensionPct}%`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="184"
                      rx="10"
                      fill="var(--lab-svg-bg)"
                    />

                    {/* 4 Chromatic Voice-Leading Tracks */}
                    {[
                      {
                        label: 'Oboa',
                        path:
                          tristanRes === 'liebestod-b'
                            ? 'gisz -> a -> aisz -> H!'
                            : tristanRes === 'deceptive-f'
                              ? 'gisz -> a (F-dúr kitérő)'
                              : 'gisz -> a -> aisz -> h',
                        y: 34,
                        arrowEndX:
                          tristanRes === 'liebestod-b'
                            ? 222
                            : tristanRes === 'deceptive-f'
                              ? 182
                              : 214,
                        color: activeTristan.colorVar,
                      },
                      {
                        label: 'Angolkürt',
                        path:
                          tristanRes === 'liebestod-b'
                            ? 'disz (tiszta terc)'
                            : 'disz -> d (félhang)',
                        y: 72,
                        arrowEndX: tristanRes === 'liebestod-b' ? 222 : 196,
                        color: 'var(--lab-amber)',
                      },
                      {
                        label: 'Fagott',
                        path:
                          tristanRes === 'deceptive-f'
                            ? 'h -> c (álzárlat)'
                            : 'h (közös tengely)',
                        y: 110,
                        arrowEndX: 204,
                        color: 'var(--lab-teal)',
                      },
                      {
                        label: 'Cselló',
                        path:
                          tristanRes === 'liebestod-b'
                            ? 'fisz -> H (megérkezés)'
                            : tristanRes === 'deceptive-f'
                              ? 'f -> f (késleltetés)'
                              : 'f -> e (lefelé csúszás)',
                        y: 148,
                        arrowEndX: tristanRes === 'liebestod-b' ? 222 : 196,
                        color: 'var(--lab-terracotta)',
                      },
                    ].map((voice, idx) => {
                      const isStepped =
                        tpActiveStep !== null && tpActiveStep % 4 === idx;
                      return (
                        <g key={voice.label}>
                          <line
                            x1="16"
                            y1={voice.y}
                            x2="232"
                            y2={voice.y}
                            stroke="var(--lab-svg-grid)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                          <rect
                            x="14"
                            y={voice.y - 12}
                            width="60"
                            height="22"
                            rx="5"
                            fill="var(--lab-surface-alt)"
                            stroke={
                              isStepped ? voice.color : 'var(--border-subtle)'
                            }
                            strokeWidth={isStepped ? 1.8 : 1}
                          />
                          <text
                            x="44"
                            y={voice.y + 3}
                            textAnchor="middle"
                            fill="var(--text-primary)"
                            fontSize="9"
                            fontWeight="700"
                          >
                            {voice.label}
                          </text>
                          <line
                            className="spectrum-svg-transition"
                            x1="82"
                            y1={voice.y}
                            x2={voice.arrowEndX}
                            y2={voice.y}
                            stroke={voice.color}
                            strokeWidth={isStepped ? 3.2 : 2.2}
                            strokeLinecap="round"
                          />
                          <circle
                            cx={voice.arrowEndX}
                            cy={voice.y}
                            r={isStepped ? 5.2 : 4}
                            fill={voice.color}
                          />
                          <text
                            x="84"
                            y={voice.y - 6}
                            fill={voice.color}
                            fontSize="8.5"
                            fontWeight="700"
                          >
                            {voice.path}
                          </text>
                        </g>
                      );
                    })}

                    {/* Tension Arc Gauge (Right Side) */}
                    <rect
                      x="244"
                      y="16"
                      width="104"
                      height="152"
                      rx="8"
                      fill="var(--lab-surface)"
                      stroke="var(--lab-svg-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x="296"
                      y="33"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      FESZÜLTSÉGMÉRŐ
                    </text>
                    {/* Semicircular gauge track */}
                    <path
                      d="M 258 116 A 38 38 0 0 1 334 116"
                      fill="none"
                      stroke="var(--lab-svg-grid)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 258 116 A 38 38 0 0 1 284 80"
                      fill="none"
                      stroke="var(--lab-emerald)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                    <path
                      d="M 308 80 A 38 38 0 0 1 334 116"
                      fill="none"
                      stroke="var(--lab-terracotta)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                    {/* Animated Tension Needle */}
                    <line
                      data-testid="tristan-tension-needle"
                      data-tension={activeTristan.tensionPct}
                      className="spectrum-svg-transition"
                      x1="296"
                      y1="116"
                      x2="296"
                      y2="78"
                      stroke={activeTristan.colorVar}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      transform={`rotate(${tristanNeedleAngle.toFixed(1)} 296 116)`}
                    />
                    <circle
                      cx="296"
                      cy="116"
                      r="5.5"
                      fill={activeTristan.colorVar}
                    />
                    <text
                      x="296"
                      y="142"
                      textAnchor="middle"
                      fill={activeTristan.colorVar}
                      fontSize="16"
                      fontWeight="800"
                    >
                      {activeTristan.tensionPct}%
                    </text>
                    <text
                      x="296"
                      y="158"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      {tristanRes === 'liebestod-b'
                        ? 'H-dúr béke'
                        : tristanRes === 'deceptive-f'
                          ? 'F-dúr kitérő'
                          : 'Örök vágyakozás'}
                    </text>
                  </svg>
                </div>

                <p className="lab-caption-note">
                  <strong>{activeTristan.label}:</strong>{' '}
                  {activeTristan.explanation}
                </p>
              </div>
            ) : (
              <div className="spectrum-subpanel">
                <div
                  className="tristan-res-grid"
                  role="group"
                  aria-label="Prokofjev félreütés-szintek"
                >
                  {PROKOFIEV_DISPLACEMENT_LEVELS.map((lvl) => {
                    const isSelected = prokofievDisp === lvl.pct;
                    const activeClass =
                      lvl.pct === 0
                        ? ' tristan-res-btn--active-emerald'
                        : lvl.pct === 50
                          ? ' tristan-res-btn--active-amber'
                          : ' tristan-res-btn--active-terracotta';
                    return (
                      <button
                        key={lvl.pct}
                        type="button"
                        data-testid={`prokofiev-disp-${lvl.pct}`}
                        aria-pressed={isSelected}
                        className={`tristan-res-btn${isSelected ? activeClass : ''}`}
                        onClick={() =>
                          handleSelectProkofievDisp(
                            lvl.pct as ProkofievDisplacementPct,
                          )
                        }
                      >
                        <span className="tristan-res-btn__label">
                          {lvl.shortLabel}
                        </span>
                        <span className="tristan-res-btn__meta">
                          {lvl.pct}% elcsúszás
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  data-testid="prokofiev-juliet-toggle"
                  aria-pressed={julietWindow}
                  className={`prokofiev-juliet-btn${julietWindow ? ' prokofiev-juliet-btn--active' : ''}`}
                  onClick={handleToggleJulietWindow}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>
                    Júlia fuvola-ablak (középrész kontraszt):{' '}
                    {julietWindow ? 'NYITVA' : 'ZÁRVA'}
                  </span>
                </button>

                {/* Live Prokofiev SVG: Angular Capulet Knights vs Calm Floating Juliet Flute */}
                <div className="lab-svg-stage">
                  <svg
                    viewBox="0 0 360 184"
                    className="lab-svg"
                    data-testid="prokofiev-svg"
                    data-displacement={prokofievDisp}
                    data-juliet={String(julietWindow)}
                    role="img"
                    aria-label={
                      julietWindow
                        ? 'Prokofjev Júlia fuvola-ablak: lebegő fuvolahullám és cseleszta csillagok'
                        : `Prokofjev Capulet lovagok tánca: ${prokofievDisp}% kromatikus félreütés`
                    }
                  >
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="184"
                      rx="10"
                      fill="var(--lab-svg-bg)"
                    />

                    {/* Reference harmonic grid */}
                    {[42, 74, 106, 138].map((gy) => (
                      <line
                        key={gy}
                        x1="14"
                        y1={gy}
                        x2="346"
                        y2={gy}
                        stroke="var(--lab-svg-grid)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                        opacity={julietWindow ? 0.35 : 0.75}
                      />
                    ))}

                    {julietWindow ? (
                      <g data-testid="prokofiev-juliet-scene">
                        <rect
                          x="14"
                          y="14"
                          width="332"
                          height="156"
                          rx="8"
                          fill="var(--lab-teal-soft)"
                          stroke="var(--lab-teal)"
                          strokeWidth="1.4"
                        />
                        <text
                          x="26"
                          y="32"
                          fill="var(--lab-teal)"
                          fontSize="9.5"
                          fontWeight="800"
                        >
                          JÚLIA FUVOLA-ABLAK · LÉGIES SZÓLÓ ÉS CSELESZTA
                        </text>
                        <path
                          d={julietFlutePath}
                          fill="none"
                          stroke="var(--lab-teal)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        {[
                          { cx: 64, cy: 58, r: 5 },
                          { cx: 128, cy: 48, r: 4 },
                          { cx: 196, cy: 62, r: 5.5 },
                          { cx: 264, cy: 50, r: 4.5 },
                          { cx: 312, cy: 68, r: 4 },
                        ].map((star, sIdx) => (
                          <g key={sIdx}>
                            <circle
                              cx={star.cx}
                              cy={star.cy}
                              r={star.r}
                              fill="var(--lab-amber)"
                              opacity="0.88"
                            />
                            <circle
                              cx={star.cx}
                              cy={star.cy}
                              r={star.r + 4}
                              fill="none"
                              stroke="var(--lab-emerald)"
                              strokeWidth="1.2"
                              opacity="0.6"
                            />
                          </g>
                        ))}
                        <text
                          x="180"
                          y="152"
                          textAnchor="middle"
                          fill="var(--text-secondary)"
                          fontSize="9"
                          fontWeight="600"
                        >
                          A súlyos lovagi topogás elnémul, a magányos fuvola
                          lebeg.
                        </text>
                      </g>
                    ) : (
                      <g data-testid="prokofiev-knights-scene">
                        <text
                          x="20"
                          y="26"
                          fill={
                            prokofievDisp === 100
                              ? 'var(--lab-terracotta)'
                              : 'var(--lab-amber)'
                          }
                          fontSize="9"
                          fontWeight="800"
                        >
                          CAPULET LOVAGOK · FÉLREÜTÉS: {prokofievDisp}%
                        </text>

                        {PROKOFIEV_KNIGHT_BARS.map((bar, idx) => {
                          const x = 24 + idx * 41;
                          const shiftPx =
                            (prokofievDisp / 100) * 18 * bar.wrongNoteDir;
                          const barY = 160 - bar.baseHeight;
                          const noteY = barY + 12 - shiftPx;
                          const isDisplaced =
                            prokofievDisp > 0 && bar.wrongNoteDir !== 0;
                          const isStepped =
                            tpActiveStep !== null && tpActiveStep % 8 === idx;

                          return (
                            <g key={idx}>
                              {/* Angular knight rhythm column */}
                              <rect
                                className="spectrum-svg-transition"
                                x={x}
                                y={barY}
                                width="26"
                                height={bar.baseHeight}
                                rx="3"
                                fill={
                                  isDisplaced
                                    ? 'var(--lab-terracotta-soft)'
                                    : 'var(--lab-amber-soft)'
                                }
                                stroke={
                                  isStepped
                                    ? 'var(--lab-teal)'
                                    : isDisplaced
                                      ? 'var(--lab-terracotta)'
                                      : 'var(--lab-amber)'
                                }
                                strokeWidth={isStepped ? 2.4 : 1.5}
                              />

                              {/* Wrong-note displacement arrow */}
                              {isDisplaced && (
                                <line
                                  data-testid={`prokofiev-disp-arrow-${idx}`}
                                  x1={x + 13}
                                  y1={barY + 12}
                                  x2={x + 13}
                                  y2={noteY}
                                  stroke="var(--lab-terracotta)"
                                  strokeWidth="2.2"
                                />
                              )}

                              {/* Notehead */}
                              <ellipse
                                className="spectrum-svg-transition"
                                cx={x + 13}
                                cy={noteY}
                                rx="6.5"
                                ry="4.8"
                                fill={
                                  isDisplaced
                                    ? 'var(--lab-terracotta)'
                                    : 'var(--lab-emerald)'
                                }
                              />
                              <text
                                x={x + 13}
                                y="174"
                                textAnchor="middle"
                                fill="var(--text-muted)"
                                fontSize="8.5"
                                fontWeight="700"
                              >
                                {idx + 1}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}
                  </svg>
                </div>

                <p className="lab-caption-note">
                  <strong>
                    {julietWindow
                      ? 'Júlia fuvola-ablaka:'
                      : `${activeProkofiev.label}:`}
                  </strong>{' '}
                  {julietWindow
                    ? 'A vaskos Capulet-bál közepén hirtelen kinyílik a csendes ablak: légies fuvola és áttetsző cseleszta idézi meg Júlia törékenységét.'
                    : activeProkofiev.explanation}
                </p>
              </div>
            )}

            <div className="lab-spectrum-actions">
              <button
                type="button"
                data-testid="tristan-prokofiev-play-btn"
                className={`lab-btn ${tpMode === 'tristan' ? 'lab-btn--terracotta' : 'lab-btn--teal'}`}
                onClick={() => triggerTpPlay(tpMode)}
              >
                <Play size={16} aria-hidden="true" />
                <span>
                  {tpMode === 'tristan'
                    ? 'Trisztán-akkord lejátszása'
                    : 'Lovagok tánca lejátszása'}
                </span>
              </button>
              <button
                type="button"
                data-testid="tristan-prokofiev-stop-btn"
                className="lab-btn lab-spectrum-stop-btn"
                onClick={handleStopTp}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-spectrum-bridge-wrap">
                <button
                  type="button"
                  data-testid="tristan-prokofiev-bridge-btn"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(activeTpBridge.workId, {
                      recordingId: activeTpBridge.recordingId,
                      seekSec: activeTpBridge.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{activeTpBridge.ctaLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ==================== EXPERIMENT 21: STRAUSS & ZIMMER COSMOS ==================== */}
          <div
            data-testid="lab-exp-zarathustra-cosmos"
            className="lab-experiment-box lab-spectrum-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Sun size={18} aria-hidden="true" />
                <span>
                  21. kísérlet: Strauss Zarathustra &amp; Zimmer Interstellar
                  Kozmikus Labor
                </span>
              </h4>
              {exp21Done && (
                <span
                  data-testid="lab-done-spectrum-zarathustra-cosmos"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Mi köti össze <strong>1896 napkeltéjét</strong> és{' '}
              <strong>2014 űrhajóját</strong>? A mély orgonapedál, a tiszta
              felhangok és az idő tágulása: válassz kozmikus nézetet!
            </p>

            {/* 3 Cosmos Mode Tabs */}
            <div
              className="spectrum-tabs-3"
              role="group"
              aria-label="Kozmikus labor módok"
            >
              <button
                type="button"
                data-testid="cosmos-tab-zarathustra-sunrise"
                aria-pressed={cosmosMode === 'zarathustra-sunrise'}
                className={`spectrum-mode-tab${cosmosMode === 'zarathustra-sunrise' ? ' spectrum-mode-tab--active-amber' : ''}`}
                onClick={() => handleSelectCosmosMode('zarathustra-sunrise')}
              >
                <span>Strauss: Napkelte</span>
              </button>
              <button
                type="button"
                data-testid="cosmos-tab-zarathustra-bitonal"
                aria-pressed={cosmosMode === 'zarathustra-bitonal'}
                className={`spectrum-mode-tab${cosmosMode === 'zarathustra-bitonal' ? ' spectrum-mode-tab--active-terracotta' : ''}`}
                onClick={() => handleSelectCosmosMode('zarathustra-bitonal')}
              >
                <span>Strauss: C/H Bitonalitás</span>
              </button>
              <button
                type="button"
                data-testid="cosmos-tab-interstellar"
                aria-pressed={cosmosMode === 'interstellar'}
                className={`spectrum-mode-tab${cosmosMode === 'interstellar' ? ' spectrum-mode-tab--active-teal' : ''}`}
                onClick={() => handleSelectCosmosMode('interstellar')}
              >
                <span>Zimmer: Interstellar</span>
              </button>
            </div>

            {/* Mode A: Strauss Sunrise */}
            {cosmosMode === 'zarathustra-sunrise' && (
              <div className="spectrum-subpanel">
                <div
                  className="tristan-res-grid"
                  role="group"
                  aria-label="Zarathustra napkelte hullámok"
                >
                  {ZARATHUSTRA_SUNRISE_WAVES.map((w) => {
                    const isSelected = sunriseWave === w.wave;
                    return (
                      <button
                        key={w.wave}
                        type="button"
                        data-testid={`zarathustra-wave-${w.wave}`}
                        aria-pressed={isSelected}
                        className={`tristan-res-btn${isSelected ? ' tristan-res-btn--active-amber' : ''}`}
                        onClick={() =>
                          handleSelectSunriseWave(w.wave as SunriseWave)
                        }
                      >
                        <span className="tristan-res-btn__label">
                          {w.label}
                        </span>
                        <span className="tristan-res-btn__meta">
                          {w.harmonyTag}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="lab-svg-stage">
                  <svg
                    viewBox="0 0 360 184"
                    className="lab-svg"
                    data-testid="zarathustra-sunrise-svg"
                    data-wave={sunriseWave}
                    role="img"
                    aria-label={`Strauss Zarathustra napkelte: ${activeSunriseWave.label}, ${activeSunriseWave.harmonyTag}`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="184"
                      rx="10"
                      fill="var(--lab-svg-bg)"
                    />

                    {/* Sun rays */}
                    {Array.from({ length: sunRayCount }, (_, rIdx) => {
                      const angle =
                        -Math.PI +
                        (rIdx / Math.max(1, sunRayCount - 1)) * Math.PI;
                      const x1 = 180 + Math.cos(angle) * (sunR + 6);
                      const y1 = sunCy + Math.sin(angle) * (sunR + 6);
                      const x2 = 180 + Math.cos(angle) * (sunR + 22);
                      const y2 = sunCy + Math.sin(angle) * (sunR + 22);
                      return (
                        <line
                          key={rIdx}
                          x1={x1.toFixed(1)}
                          y1={y1.toFixed(1)}
                          x2={x2.toFixed(1)}
                          y2={y2.toFixed(1)}
                          stroke={sunOrbStroke}
                          strokeWidth={sunriseWave === 3 ? 2.4 : 1.6}
                          strokeLinecap="round"
                          opacity="0.82"
                        />
                      );
                    })}

                    {/* Rising Sun Orb */}
                    <circle
                      data-testid="zarathustra-sun-orb"
                      className="spectrum-svg-transition"
                      cx="180"
                      cy={sunCy}
                      r={sunR}
                      fill={sunOrbFill}
                      stroke={sunOrbStroke}
                      strokeWidth="2.5"
                    />
                    <text
                      x="180"
                      y={sunCy + 4}
                      textAnchor="middle"
                      fill={
                        sunriseWave === 3
                          ? 'var(--lab-on-accent)'
                          : 'var(--text-primary)'
                      }
                      fontSize="10"
                      fontWeight="800"
                    >
                      {sunriseWave === 1
                        ? 'C -> c'
                        : sunriseWave === 2
                          ? 'c -> C'
                          : 'C-dúr!'}
                    </text>

                    {/* 3 Trumpet C - G - C Harmonic Beams */}
                    {[
                      { label: 'C', x: 76, topY: 112 },
                      { label: 'G', x: 180, topY: sunCy + sunR + 8 },
                      { label: 'C2', x: 284, topY: 84 },
                    ].map((beam, bIdx) => (
                      <g key={beam.label}>
                        <line
                          x1={beam.x}
                          y1="152"
                          x2={beam.x}
                          y2={Math.min(142, beam.topY)}
                          stroke="var(--lab-amber)"
                          strokeWidth={
                            cosmosActiveStep === bIdx + 1 ? 4.2 : 2.4
                          }
                          strokeLinecap="round"
                        />
                        <circle
                          cx={beam.x}
                          cy={Math.min(142, beam.topY)}
                          r="9"
                          fill="var(--lab-surface-alt)"
                          stroke="var(--lab-amber)"
                          strokeWidth="1.6"
                        />
                        <text
                          x={beam.x}
                          y={Math.min(142, beam.topY) + 3.5}
                          textAnchor="middle"
                          fill="var(--lab-amber)"
                          fontSize="9"
                          fontWeight="800"
                        >
                          {beam.label}
                        </text>
                      </g>
                    ))}

                    {/* Deep 32' Organ Pedal Foundation */}
                    <rect
                      x="14"
                      y="152"
                      width="332"
                      height="22"
                      rx="5"
                      fill="var(--lab-surface-alt)"
                      stroke="var(--lab-teal)"
                      strokeWidth="1.4"
                    />
                    <text
                      x="180"
                      y="167"
                      textAnchor="middle"
                      fill="var(--lab-teal)"
                      fontSize="9"
                      fontWeight="800"
                    >
                      32&apos; ORGONAPEDÁL + NAGYBŐGŐK (MÉLY C ALAP, 32,7 Hz)
                    </text>
                  </svg>
                </div>

                <p className="lab-caption-note">
                  <strong>{activeSunriseWave.label}:</strong>{' '}
                  {activeSunriseWave.explanation}
                </p>
              </div>
            )}

            {/* Mode B: Strauss C/H Bitonality */}
            {cosmosMode === 'zarathustra-bitonal' && (
              <div className="spectrum-subpanel">
                <div
                  className="bitonal-toggle-grid"
                  role="group"
                  aria-label="Strauss C és H-dúr bitonális rétegek"
                >
                  <button
                    type="button"
                    data-testid="zarathustra-layer-c"
                    aria-pressed={natureC}
                    className={`bitonal-layer-btn bitonal-layer-btn--c${natureC ? ' bitonal-layer-btn--active' : ''}`}
                    onClick={handleToggleNatureC}
                  >
                    <span className="bitonal-layer-btn__title">
                      Természet (mély pizzicato C): {natureC ? 'BE' : 'KI'}
                    </span>
                    <span className="bitonal-layer-btn__sub">
                      Mély cselló-bőgő alaphang
                    </span>
                  </button>

                  <button
                    type="button"
                    data-testid="zarathustra-layer-b"
                    aria-pressed={spiritBMajor}
                    className={`bitonal-layer-btn bitonal-layer-btn--b${spiritBMajor ? ' bitonal-layer-btn--active' : ''}`}
                    onClick={handleToggleSpiritB}
                  >
                    <span className="bitonal-layer-btn__title">
                      Emberi szellem (éteri H-dúr):{' '}
                      {spiritBMajor ? 'BE' : 'KI'}
                    </span>
                    <span className="bitonal-layer-btn__sub">
                      Magas fafúvósok és vonósok
                    </span>
                  </button>
                </div>

                <div className="lab-svg-stage">
                  <svg
                    viewBox="0 0 360 184"
                    className="lab-svg"
                    data-testid="zarathustra-bitonal-svg"
                    data-nature-c={String(natureC)}
                    data-spirit-b={String(spiritBMajor)}
                    data-clash={String(natureC && spiritBMajor)}
                    role="img"
                    aria-label={`Strauss Zarathustra C és H-dúr bitonalitás: Természet C ${natureC ? 'aktív' : 'némítva'}, Emberi szellem H-dúr ${spiritBMajor ? 'aktív' : 'némítva'}`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="184"
                      rx="10"
                      fill="var(--lab-svg-bg)"
                    />

                    {/* Left Orbit: Nature C */}
                    <circle
                      className="spectrum-svg-transition"
                      cx="132"
                      cy="94"
                      r="60"
                      fill={natureC ? 'var(--lab-teal-soft)' : 'none'}
                      stroke={
                        natureC ? 'var(--lab-teal)' : 'var(--lab-svg-grid)'
                      }
                      strokeWidth={natureC ? 2.5 : 1.2}
                      strokeDasharray={natureC ? 'none' : '4 4'}
                      opacity={natureC ? 0.95 : 0.4}
                    />
                    <circle
                      cx="104"
                      cy="94"
                      r="18"
                      fill={
                        natureC ? 'var(--lab-teal)' : 'var(--lab-surface-alt)'
                      }
                      opacity={natureC ? 0.95 : 0.45}
                    />
                    <text
                      x="104"
                      y="98"
                      textAnchor="middle"
                      fill={
                        natureC ? 'var(--lab-on-accent)' : 'var(--text-muted)'
                      }
                      fontSize="13"
                      fontWeight="800"
                    >
                      C
                    </text>
                    <text
                      x="104"
                      y="168"
                      textAnchor="middle"
                      fill={natureC ? 'var(--lab-teal)' : 'var(--text-muted)'}
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      TERMÉSZET (C)
                    </text>

                    {/* Right Orbit: Human Spirit B Major */}
                    <circle
                      className="spectrum-svg-transition"
                      cx="228"
                      cy="94"
                      r="60"
                      fill={spiritBMajor ? 'var(--lab-amber-soft)' : 'none'}
                      stroke={
                        spiritBMajor
                          ? 'var(--lab-amber)'
                          : 'var(--lab-svg-grid)'
                      }
                      strokeWidth={spiritBMajor ? 2.5 : 1.2}
                      strokeDasharray={spiritBMajor ? 'none' : '4 4'}
                      opacity={spiritBMajor ? 0.95 : 0.4}
                    />
                    <circle
                      cx="256"
                      cy="94"
                      r="18"
                      fill={
                        spiritBMajor
                          ? 'var(--lab-amber)'
                          : 'var(--lab-surface-alt)'
                      }
                      opacity={spiritBMajor ? 0.95 : 0.45}
                    />
                    <text
                      x="256"
                      y="98"
                      textAnchor="middle"
                      fill={
                        spiritBMajor
                          ? 'var(--lab-on-accent)'
                          : 'var(--text-muted)'
                      }
                      fontSize="12"
                      fontWeight="800"
                    >
                      H-dúr
                    </text>
                    <text
                      x="256"
                      y="168"
                      textAnchor="middle"
                      fill={
                        spiritBMajor ? 'var(--lab-amber)' : 'var(--text-muted)'
                      }
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      SZELLEM (H-DÚR)
                    </text>

                    {/* Semitone Tension Lightning Bridge when BOTH active */}
                    {natureC && spiritBMajor && (
                      <g data-testid="zarathustra-bitonal-clash">
                        <polyline
                          points="180,48 172,76 188,88 174,112 184,138"
                          fill="none"
                          stroke="var(--lab-terracotta)"
                          strokeWidth="3.2"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                        />
                        <rect
                          x="130"
                          y="12"
                          width="100"
                          height="18"
                          rx="5"
                          fill="var(--lab-terracotta)"
                        />
                        <text
                          x="180"
                          y="24"
                          textAnchor="middle"
                          fill="var(--lab-on-accent)"
                          fontSize="8.5"
                          fontWeight="800"
                        >
                          1 félhang feszültség!
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                <p className="lab-caption-note">
                  {natureC && spiritBMajor
                    ? 'A záróütemek világhírű rejtélye: a magas éteri H-dúr (emberi szellem) és a mély pizzicato C (természet) 1 félhang távolságból néz farkasszemet, feloldás nélkül!'
                    : 'Kapcsold be egyszerre mindkét pályát, hogy meghalld Strauss 1896-os megoldatlan kozmikus kérdőjelét!'}
                </p>
              </div>
            )}

            {/* Mode C: Zimmer Interstellar */}
            {cosmosMode === 'interstellar' && (
              <div className="spectrum-subpanel">
                <div className="lab-slider-block">
                  <label
                    htmlFor="interstellar-layer-slider-input"
                    className="lab-slider-label"
                  >
                    <span>
                      <Compass size={14} aria-hidden="true" /> Kozmikus
                      orgona-rétegek
                    </span>
                    <span className="tabular-nums">
                      {interstellarLayers} / 4 réteg
                    </span>
                  </label>
                  <input
                    id="interstellar-layer-slider-input"
                    data-testid="interstellar-layer-slider"
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={interstellarLayers}
                    className="lab-range"
                    onChange={(e) =>
                      handleSelectInterstellarLevel(
                        Number(e.target.value) as InterstellarLevel,
                      )
                    }
                  />
                </div>

                <div
                  className="interstellar-levels-grid"
                  role="group"
                  aria-label="Interstellar réteg gyorsgombok"
                >
                  {INTERSTELLAR_LAYERS.map((lvl) => {
                    const isSelected = interstellarLayers === lvl.level;
                    return (
                      <button
                        key={lvl.level}
                        type="button"
                        data-testid={`interstellar-layer-btn-${lvl.level}`}
                        aria-pressed={isSelected}
                        className={`interstellar-level-btn${isSelected ? ' interstellar-level-btn--active' : ''}`}
                        onClick={() =>
                          handleSelectInterstellarLevel(
                            lvl.level as InterstellarLevel,
                          )
                        }
                      >
                        {lvl.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="lab-svg-stage">
                  <svg
                    viewBox="0 0 360 184"
                    className="lab-svg"
                    data-testid="interstellar-svg"
                    data-layers={interstellarLayers}
                    role="img"
                    aria-label={`Hans Zimmer Interstellar kozmikus rétegező: ${interstellarLayers} / 4 aktív réteg, ${activeInterstellar.label}`}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="360"
                      height="184"
                      rx="10"
                      fill="var(--lab-svg-bg)"
                    />

                    {/* 1..4 Concentric Spacetime Rings */}
                    {([4, 3, 2, 1] as const).map((lvl) => {
                      const isActive = lvl <= interstellarLayers;
                      const radius = 18 + lvl * 14;
                      const ringColor =
                        lvl === 4
                          ? 'var(--lab-amber)'
                          : lvl === 3
                            ? 'var(--lab-terracotta)'
                            : lvl === 2
                              ? 'var(--lab-teal)'
                              : 'var(--lab-emerald)';
                      return (
                        <circle
                          key={lvl}
                          data-testid={`interstellar-ring-${lvl}`}
                          data-active={String(isActive)}
                          className="spectrum-svg-transition"
                          cx="126"
                          cy="94"
                          r={radius}
                          fill={
                            isActive && lvl === 1
                              ? 'var(--lab-surface-alt)'
                              : 'none'
                          }
                          stroke={isActive ? ringColor : 'var(--lab-svg-grid)'}
                          strokeWidth={isActive ? 2.6 : 1}
                          strokeDasharray={isActive ? 'none' : '3 5'}
                          opacity={isActive ? 0.92 : 0.3}
                        />
                      );
                    })}

                    {/* Relativistic Ticking Clock Hand */}
                    <line
                      className="spectrum-svg-transition"
                      x1="126"
                      y1="94"
                      x2="126"
                      y2="34"
                      stroke="var(--lab-amber)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      transform={`rotate(${clockAngleDeg} 126 94)`}
                    />
                    <circle cx="126" cy="94" r="6" fill="var(--lab-amber)" />
                    <text
                      x="126"
                      y="174"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      TÉRIDŐ-ÓRA · 1,25 mp / KATTANÁS
                    </text>

                    {/* Temple Church Cathedral Organ Pipes (Right Side) */}
                    <rect
                      x="228"
                      y="16"
                      width="118"
                      height="152"
                      rx="8"
                      fill="var(--lab-surface)"
                      stroke="var(--lab-svg-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x="287"
                      y="32"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="8"
                      fontWeight="700"
                    >
                      TEMPLE CHURCH ORGONA
                    </text>
                    {[0, 1, 2, 3, 4, 5].map((pIdx) => {
                      const pipeLevel = pIdx < 2 ? 2 : pIdx < 4 ? 3 : 4;
                      const isLit = interstellarLayers >= pipeLevel;
                      const pipeH = 38 + (pIdx % 3) * 22 + (isLit ? 20 : 0);
                      const px = 238 + pIdx * 17;
                      return (
                        <rect
                          key={pIdx}
                          className="spectrum-svg-transition"
                          x={px}
                          y={154 - pipeH}
                          width="12"
                          height={pipeH}
                          rx="3"
                          fill={
                            isLit
                              ? pipeLevel === 4
                                ? 'var(--lab-amber)'
                                : pipeLevel === 3
                                  ? 'var(--lab-terracotta)'
                                  : 'var(--lab-teal)'
                              : 'var(--lab-surface-alt)'
                          }
                          stroke="var(--lab-svg-grid)"
                          strokeWidth="1"
                          opacity={isLit ? 0.95 : 0.35}
                        />
                      );
                    })}
                  </svg>
                </div>

                <p className="lab-caption-note">
                  <strong>{activeInterstellar.label}:</strong>{' '}
                  {activeInterstellar.explanation}
                </p>
              </div>
            )}

            <div className="lab-spectrum-actions">
              <button
                type="button"
                data-testid="cosmos-play-btn"
                className="lab-btn lab-btn--teal"
                onClick={() => triggerCosmosPlay(cosmosMode)}
              >
                <Play size={16} aria-hidden="true" />
                <span>Kozmosz megszólaltatása</span>
              </button>
              <button
                type="button"
                data-testid="cosmos-stop-btn"
                className="lab-btn lab-spectrum-stop-btn"
                onClick={handleStopCosmos}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-spectrum-bridge-wrap">
                <button
                  type="button"
                  data-testid="cosmos-bridge-btn"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(activeCosmosBridge.workId, {
                      recordingId: activeCosmosBridge.recordingId,
                      seekSec: activeCosmosBridge.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{activeCosmosBridge.ctaLabel}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ==================== EXPERIMENT 22: RACHMANINOFF BELLS ==================== */}
          <div
            data-testid="lab-exp-rachmaninoff-bells"
            className="lab-experiment-box lab-spectrum-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Bell size={18} aria-hidden="true" />
                <span>
                  22. kísérlet: Rahmanyinov Moszkvai Harangok: 4 Kottasoros
                  Zongora
                </span>
              </h4>
              {exp22Done && (
                <span
                  data-testid="lab-done-spectrum-rachmaninoff-bells"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Az <strong>A - Gisz - Cisz</strong> háromhangos harang-motívum a
              visszatérésben olyan sűrűvé duzzad, hogy Rahmanyinovnak{' '}
              <strong>4 külön kottasort</strong> kellett rajzolnia egyetlen
              zongorára! Próbáld ki a szakaszokat és a pedál-rezonanciát!
            </p>

            {/* 3 Section Buttons */}
            <div
              className="tristan-res-grid"
              role="group"
              aria-label="Rahmanyinov cisz-moll prelűd szakaszai"
            >
              {RACHMANINOFF_BELL_SECTIONS.map((sec) => {
                const isSelected = rachSection === sec.id;
                const activeClass =
                  sec.id === 'reprise-4staff'
                    ? ' tristan-res-btn--active-terracotta'
                    : sec.id === 'agitato'
                      ? ' tristan-res-btn--active-amber'
                      : ' tristan-res-btn--active-emerald';
                return (
                  <button
                    key={sec.id}
                    type="button"
                    data-testid={`rach-section-${sec.id}`}
                    aria-pressed={isSelected}
                    className={`tristan-res-btn${isSelected ? activeClass : ''}`}
                    onClick={() =>
                      handleSelectRachSection(sec.id as RachmaninoffSectionId)
                    }
                  >
                    <span className="tristan-res-btn__label">
                      {sec.shortLabel}
                    </span>
                    <span className="tristan-res-btn__meta">
                      {sec.staffCount} sor · {sec.measureRange}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Pedal Resonance Slider */}
            <div className="lab-slider-block">
              <label
                htmlFor="rach-pedal-slider-input"
                className="lab-slider-label"
              >
                <span>Pedál-rezonancia (zengés hossza)</span>
                <span className="tabular-nums">{pedalResonancePct}%</span>
              </label>
              <input
                id="rach-pedal-slider-input"
                data-testid="rach-pedal-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={pedalResonancePct}
                className="lab-range"
                onChange={(e) => {
                  setPedalResonancePct(Number(e.target.value));
                  onCompleteExperiment('spectrum-rachmaninoff-bells');
                }}
              />
              <div className="lab-slider-ticks">
                <span>0% Szikár 1919</span>
                <span>50% Koncertterem</span>
                <span>100% Zengő katedrális</span>
              </div>
            </div>

            {/* 3 Direct Clickable Bronze Bell Buttons */}
            <div
              className="rach-bells-pad-row"
              role="group"
              aria-label="Közvetlen moszkvai bronzharang ütők"
            >
              {RACH_BELL_LIST.map((bell) => {
                const isStruck = struckBell === bell.id;
                return (
                  <button
                    key={bell.id}
                    type="button"
                    data-testid={`rach-bell-${bell.id}`}
                    aria-pressed={isStruck}
                    className={`rach-bell-strike-btn${isStruck ? ' rach-bell-strike-btn--struck' : ''}`}
                    onClick={() => handleStrikeRachBell(bell.id)}
                  >
                    <Bell size={14} aria-hidden="true" />
                    <span>{bell.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live SVG: 3 Suspended Moscow Bronze Bells + 2/4 Staff Expansion Visualizer */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 226"
                className="lab-svg"
                data-testid="rachmaninoff-bells-svg"
                data-section={rachSection}
                data-pedal={pedalResonancePct}
                role="img"
                aria-label={`Rahmanyinov moszkvai harangok és ${activeRachSection.staffCount} kottasoros zongorakép, pedál-rezonancia ${pedalResonancePct}%`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="226"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* Belfry Top Timber Beam */}
                <rect
                  x="22"
                  y="14"
                  width="316"
                  height="8"
                  rx="3"
                  fill="var(--border-strong)"
                />

                {/* 3 Suspended Moscow Bronze Bells with Concentric Acoustic Resonance Rings */}
                {RACH_BELL_LIST.map((bell, idx) => {
                  const isStepped =
                    rachActiveStep !== null && rachActiveStep % 3 === idx;
                  const isStruck = struckBell === bell.id || isStepped;
                  const swingDeg = isStruck ? (idx === 1 ? -11 : 11) : 0;
                  const bellColor = isFourStaff
                    ? 'var(--lab-terracotta)'
                    : 'var(--lab-amber)';

                  return (
                    <g
                      key={bell.id}
                      data-testid={`rach-svg-bell-${bell.id}`}
                      data-struck={String(isStruck)}
                    >
                      {/* Concentric Pedal Resonance Rings */}
                      {Array.from({ length: pedalRingCount }, (_, rIdx) => {
                        const ringRadius =
                          pedalRingBaseRadius +
                          rIdx * 8 +
                          (isStruck ? 4 : 0);
                        return (
                          <circle
                            key={rIdx}
                            className="spectrum-svg-transition"
                            cx={bell.cx}
                            cy={66}
                            r={ringRadius}
                            fill="none"
                            stroke={
                              isStruck ? 'var(--lab-terracotta)' : bellColor
                            }
                            strokeWidth={isStruck ? 1.8 : 1.1}
                            opacity={Math.max(
                              0.14,
                              0.62 - rIdx * 0.14 + (isStruck ? 0.18 : 0),
                            )}
                          />
                        );
                      })}

                      {/* Swinging Bronze Bell */}
                      <g
                        className="spectrum-svg-transition"
                        transform={`rotate(${swingDeg} ${bell.cx} 22)`}
                      >
                        <line
                          x1={bell.cx}
                          y1="22"
                          x2={bell.cx}
                          y2="34"
                          stroke="var(--text-muted)"
                          strokeWidth="2.5"
                        />
                        <path
                          d={`M ${bell.cx - bell.bellWidth * 0.34} 38 Q ${bell.cx} 28 ${bell.cx + bell.bellWidth * 0.34} 38 L ${bell.cx + bell.bellWidth * 0.5} ${38 + bell.bellHeight * 0.72} L ${bell.cx - bell.bellWidth * 0.5} ${38 + bell.bellHeight * 0.72} Z`}
                          fill={
                            isStruck
                              ? 'var(--lab-terracotta)'
                              : 'var(--lab-amber-soft)'
                          }
                          stroke={bellColor}
                          strokeWidth="2"
                        />
                        <circle
                          cx={bell.cx}
                          cy={42 + bell.bellHeight * 0.72}
                          r="4.5"
                          fill={bellColor}
                        />
                        <text
                          x={bell.cx}
                          y={62}
                          textAnchor="middle"
                          fill={
                            isStruck
                              ? 'var(--lab-on-accent)'
                              : 'var(--text-primary)'
                          }
                          fontSize="10"
                          fontWeight="800"
                        >
                          {bell.shortNote}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Staff Expansion Visualizer (2 Staves vs 4 Full Staves sfff) */}
                <g
                  data-testid="rach-staff-visualizer"
                  data-staff-count={activeRachSection.staffCount}
                >
                  <rect
                    x="14"
                    y="112"
                    width="332"
                    height="104"
                    rx="7"
                    fill={
                      isFourStaff
                        ? 'var(--lab-terracotta-soft)'
                        : 'var(--lab-surface)'
                    }
                    stroke={
                      isFourStaff
                        ? 'var(--lab-terracotta)'
                        : 'var(--lab-svg-grid)'
                    }
                    strokeWidth={isFourStaff ? 1.8 : 1.1}
                  />

                  <text
                    x="24"
                    y="126"
                    fill={
                      isFourStaff
                        ? 'var(--lab-terracotta)'
                        : 'var(--text-muted)'
                    }
                    fontSize="8.5"
                    fontWeight="800"
                  >
                    ZONGORA KOTTASOROK: {activeRachSection.staffCount} SOR{' '}
                    {isFourStaff ? '(sfff VISSZATÉRÉS!)' : '(KLASSZIKUS 2 SOR)'}
                  </text>

                  {/* Grand staff vertical bracket */}
                  <line
                    x1="24"
                    y1={isFourStaff ? 133 : 144}
                    x2="24"
                    y2={isFourStaff ? 209 : 196}
                    stroke={
                      isFourStaff ? 'var(--lab-terracotta)' : 'var(--lab-amber)'
                    }
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  {(isFourStaff
                    ? [133, 154, 175, 196]
                    : [144, 178]
                  ).map((topY, sIdx) => (
                    <g
                      key={sIdx}
                      data-testid={`rach-staff-row-${sIdx + 1}`}
                    >
                      {[0, 3.2, 6.4, 9.6, 12.8].map((dy, lIdx) => (
                        <line
                          key={lIdx}
                          x1="28"
                          y1={topY + dy}
                          x2="334"
                          y2={topY + dy}
                          stroke={
                            isFourStaff
                              ? 'var(--lab-terracotta)'
                              : 'var(--lab-svg-grid)'
                          }
                          strokeWidth="0.9"
                          opacity={isFourStaff ? 0.85 : 0.9}
                        />
                      ))}
                      {/* Chord cluster blocks across the staff */}
                      {[66, 134, 202, 270].map((nx, nIdx) => (
                        <circle
                          key={nIdx}
                          cx={nx}
                          cy={topY + 6.4}
                          r={isFourStaff ? 3.4 : 2.8}
                          fill={
                            isFourStaff
                              ? 'var(--lab-terracotta)'
                              : 'var(--lab-amber)'
                          }
                        />
                      ))}
                    </g>
                  ))}

                  {isFourStaff && (
                    <g data-testid="rach-sfff-badge">
                      <rect
                        x="284"
                        y="115"
                        width="54"
                        height="16"
                        rx="4"
                        fill="var(--lab-terracotta)"
                      />
                      <text
                        x="311"
                        y="126"
                        textAnchor="middle"
                        fill="var(--lab-on-accent)"
                        fontSize="9"
                        fontWeight="800"
                      >
                        sfff
                      </text>
                    </g>
                  )}
                </g>
              </svg>
            </div>

            <p className="lab-caption-note">
              <strong>{activeRachSection.label}:</strong>{' '}
              {activeRachSection.explanation}
            </p>

            <div className="lab-spectrum-actions">
              <button
                type="button"
                data-testid="rach-play-btn"
                className="lab-btn lab-btn--amber"
                onClick={() => triggerRachPlay(rachSection, pedalResonancePct)}
              >
                <Play size={16} aria-hidden="true" />
                <span>Harang-prelűd lejátszása</span>
              </button>
              <button
                type="button"
                data-testid="rach-stop-btn"
                className="lab-btn lab-spectrum-stop-btn"
                onClick={handleStopRach}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-spectrum-bridge-wrap">
                <button
                  type="button"
                  data-testid="rach-bridge-btn"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(SPECTRUM_COSMOS_BRIDGES.rachmaninoff.workId, {
                      recordingId:
                        SPECTRUM_COSMOS_BRIDGES.rachmaninoff.recordingId,
                      seekSec: SPECTRUM_COSMOS_BRIDGES.rachmaninoff.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{SPECTRUM_COSMOS_BRIDGES.rachmaninoff.ctaLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
