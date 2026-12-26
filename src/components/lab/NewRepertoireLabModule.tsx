import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Flame,
  Headphones,
  Palette,
  Play,
  Sparkles,
  Square,
  Waves,
} from 'lucide-react';
import {
  RAVEL_GALLERY_STATIONS,
  SACRE_BRIDGE_TARGET,
  SACRE_RHYTHM_PRESETS,
  SPECIAL_INSTRUMENT_WORLDS,
  TELEMANN_BRIDGE_TARGET,
  TELEMANN_CLARINO_HARMONICS,
  type LabExperimentId,
  type RavelGalleryStationId,
  type RavelOrchestrationBlend,
  type SacreRhythmPresetDef,
  type SpecialInstrumentWorldId,
} from '../../data/soundLabContent';
import {
  labAudioEngine,
  type ClarinoPhraseMode,
  type RavelScoreMode,
} from '../../services/labAudioEngine';
import type { OpenWorkInPlayerOptions } from '../../state/SalonStateContext';
import { LabCollapseButton } from './LabCollapseButton';

export interface NewRepertoireLabModuleProps {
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

const TOTAL_SACRE_STEPS = 16;

const TELEMANN_MODES: readonly {
  readonly id: ClarinoPhraseMode;
  readonly label: string;
}[] = [
  { id: 'fanfare', label: 'Fanfár (alul)' },
  { id: 'clarino-scale', label: 'Clarino skála' },
  { id: 'allegro', label: 'II. Allegro' },
];

const LEONTOVYCH_VOICE_LABELS: readonly string[] = [
  'Szoprán (ostinato)',
  'Alt (visszhang)',
  'Tenor (ellenmozgás)',
  'Basszus (mély harang)',
];

function arraysEqual(a: readonly number[], b: readonly number[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  return a.every((val, idx) => val === b[idx]);
}

function buildStandingWavePath(
  partial: number,
  sign: 1 | -1,
  startX: number,
  endX: number,
  centerY: number,
  amplitude: number,
): string {
  const sampleCount = 72;
  const spanX = endX - startX;
  const points: string[] = [];
  for (let i = 0; i <= sampleCount; i += 1) {
    const t = i / sampleCount;
    const x = startX + t * spanX;
    // Slight conical flare envelope along the Baroque trumpet bore
    const flare = 0.72 + t * 0.42;
    const y = centerY + sign * Math.sin(partial * Math.PI * t) * amplitude * flare;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

export function NewRepertoireLabModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWorkAt,
  isCollapsed = false,
  onToggleCollapse,
}: NewRepertoireLabModuleProps) {
  // Experiment 15: Stravinsky Sacre Rhythm Matrix
  const defaultSacrePreset = SACRE_RHYTHM_PRESETS[0]!;
  const [accentSteps, setAccentSteps] = useState<readonly number[]>(
    () => defaultSacrePreset.accentSteps,
  );
  const [sacreTempoBpm, setSacreTempoBpm] = useState<number>(
    defaultSacrePreset.tempoBpm,
  );
  const [eMajorLayer, setEMajorLayer] = useState<boolean>(
    defaultSacrePreset.eMajorLayer,
  );
  const [ebDom7Layer, setEbDom7Layer] = useState<boolean>(
    defaultSacrePreset.ebDom7Layer,
  );
  const [sacreActiveStep, setSacreActiveStep] = useState<number | null>(null);

  // Experiment 16: Ravel Orchestration Palette
  const [scoreMode, setScoreMode] = useState<RavelScoreMode>('orchestra-1922');
  const [activeStation, setActiveStation] =
    useState<RavelGalleryStationId>('promenade');
  const [ravelBlend, setRavelBlend] = useState<RavelOrchestrationBlend>(
    () => RAVEL_GALLERY_STATIONS[0]!.defaultBlend,
  );
  const [ravelActiveStep, setRavelActiveStep] = useState<number | null>(null);

  // Experiment 17: Telemann Clarino Harmonics
  const [selectedHarmonicIdx, setSelectedHarmonicIdx] = useState<number>(2); // n = 4 (D4, fanfare)
  const [telemannMode, setTelemannMode] =
    useState<ClarinoPhraseMode>('allegro');
  const [telemannContinuo, setTelemannContinuo] = useState<boolean>(true);
  const [telemannActiveStep, setTelemannActiveStep] = useState<number | null>(
    null,
  );

  // Experiment 18: Special Instrument Studio
  const [activeWorld, setActiveWorld] =
    useState<SpecialInstrumentWorldId>('kodaly-cimbalom');
  const [kodalyTempoBpm, setKodalyTempoBpm] = useState<number>(112);
  const [bokazoSnap, setBokazoSnap] = useState<boolean>(true);
  const [sparkleBalance, setSparkleBalance] = useState<number>(65);
  const [bellVoices, setBellVoices] = useState<1 | 2 | 3 | 4>(3);
  const [specialActiveStep, setSpecialActiveStep] = useState<number | null>(
    null,
  );

  useEffect(() => {
    return () => {
      labAudioEngine.stopAll();
    };
  }, []);

  const exp15Done = completedExperiments.has('repertoire-sacre-rhythm');
  const exp16Done = completedExperiments.has('repertoire-ravel-palette');
  const exp17Done = completedExperiments.has('repertoire-telemann-clarino');
  const exp18Done = completedExperiments.has('repertoire-kodaly-ostinato');

  const repertoireCompletedCount =
    Number(exp15Done) +
    Number(exp16Done) +
    Number(exp17Done) +
    Number(exp18Done);

  const activeSacrePreset = useMemo(
    () =>
      SACRE_RHYTHM_PRESETS.find(
        (preset) =>
          arraysEqual(preset.accentSteps, accentSteps) &&
          preset.eMajorLayer === eMajorLayer &&
          preset.ebDom7Layer === ebDom7Layer,
      ) ?? null,
    [accentSteps, eMajorLayer, ebDom7Layer],
  );

  const activeStationData =
    RAVEL_GALLERY_STATIONS.find((st) => st.id === activeStation) ??
    RAVEL_GALLERY_STATIONS[0]!;

  const activeHarmonic =
    TELEMANN_CLARINO_HARMONICS[selectedHarmonicIdx] ??
    TELEMANN_CLARINO_HARMONICS[0]!;
  const selectedPartial = activeHarmonic.n;

  const activeWorldData =
    SPECIAL_INSTRUMENT_WORLDS.find((w) => w.id === activeWorld) ??
    SPECIAL_INSTRUMENT_WORLDS[0]!;

  // --- Handlers: Experiment 15 (Stravinsky) ---
  const triggerSacrePlay = (
    nextAccents: readonly number[],
    nextTempo: number,
    nextEMajor: boolean,
    nextEbDom7: boolean,
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('repertoire-sacre-rhythm');
    labAudioEngine.playSacreRhythmMatrix({
      accentSteps: nextAccents,
      tempoBpm: nextTempo,
      eMajorLayer: nextEMajor,
      ebDom7Layer: nextEbDom7,
      onStepChange: (step) => setSacreActiveStep(step),
    });
  };

  const handleSelectSacrePreset = (preset: SacreRhythmPresetDef) => {
    setAccentSteps(preset.accentSteps);
    setSacreTempoBpm(preset.tempoBpm);
    setEMajorLayer(preset.eMajorLayer);
    setEbDom7Layer(preset.ebDom7Layer);
    triggerSacrePlay(
      preset.accentSteps,
      preset.tempoBpm,
      preset.eMajorLayer,
      preset.ebDom7Layer,
    );
  };

  const handleToggleSacreStep = (stepIdx: number) => {
    const nextAccents = accentSteps.includes(stepIdx)
      ? accentSteps.filter((idx) => idx !== stepIdx)
      : [...accentSteps, stepIdx].sort((a, b) => a - b);
    setAccentSteps(nextAccents);
    onCompleteExperiment('repertoire-sacre-rhythm');
  };

  const handleToggleEMajor = () => {
    setEMajorLayer((prev) => !prev);
    onCompleteExperiment('repertoire-sacre-rhythm');
  };

  const handleToggleEbDom7 = () => {
    setEbDom7Layer((prev) => !prev);
    onCompleteExperiment('repertoire-sacre-rhythm');
  };

  const handleStopSacre = () => {
    labAudioEngine.stopAll();
    setSacreActiveStep(null);
  };

  // --- Handlers: Experiment 16 (Ravel) ---
  const triggerRavelPlay = (
    station: RavelGalleryStationId,
    mode: RavelScoreMode,
    blend: RavelOrchestrationBlend,
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('repertoire-ravel-palette');
    labAudioEngine.playRavelPalette({
      station,
      mode,
      brass: blend.brass,
      woodwinds: blend.woodwinds,
      strings: blend.strings,
      bells: blend.bells,
      onStepChange: (step) => setRavelActiveStep(step),
    });
  };

  const handleSelectRavelMode = (nextMode: RavelScoreMode) => {
    setScoreMode(nextMode);
    triggerRavelPlay(activeStation, nextMode, ravelBlend);
  };

  const handleSelectRavelStation = (stationId: RavelGalleryStationId) => {
    const found =
      RAVEL_GALLERY_STATIONS.find((s) => s.id === stationId) ??
      RAVEL_GALLERY_STATIONS[0]!;
    setActiveStation(found.id);
    setRavelBlend(found.defaultBlend);
    triggerRavelPlay(found.id, scoreMode, found.defaultBlend);
  };

  const handleToggleRavelFamily = (family: keyof RavelOrchestrationBlend) => {
    const nextBlend: RavelOrchestrationBlend = {
      ...ravelBlend,
      [family]: !ravelBlend[family],
    };
    setRavelBlend(nextBlend);
    if (scoreMode !== 'orchestra-1922') {
      setScoreMode('orchestra-1922');
    }
    onCompleteExperiment('repertoire-ravel-palette');
  };

  const handleStopRavel = () => {
    labAudioEngine.stopAll();
    setRavelActiveStep(null);
  };

  // --- Handlers: Experiment 17 (Telemann) ---
  const handleSelectHarmonicByIndex = (nextIdx: number) => {
    const clamped = Math.max(
      0,
      Math.min(TELEMANN_CLARINO_HARMONICS.length - 1, nextIdx),
    );
    const target = TELEMANN_CLARINO_HARMONICS[clamped]!;
    setSelectedHarmonicIdx(clamped);
    onBeforePlaySound();
    onCompleteExperiment('repertoire-telemann-clarino');
    labAudioEngine.playClarinoHarmonic(target.n);
  };

  const handlePlayTelemannPhrase = (
    nextMode: ClarinoPhraseMode = telemannMode,
    nextContinuo: boolean = telemannContinuo,
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('repertoire-telemann-clarino');
    labAudioEngine.playTelemannClarinoPhrase({
      mode: nextMode,
      continuo: nextContinuo,
      onStepChange: (step) => setTelemannActiveStep(step),
    });
  };

  const handleSelectTelemannMode = (nextMode: ClarinoPhraseMode) => {
    setTelemannMode(nextMode);
    handlePlayTelemannPhrase(nextMode, telemannContinuo);
  };

  const handleToggleTelemannContinuo = () => {
    const nextContinuo = !telemannContinuo;
    setTelemannContinuo(nextContinuo);
    onCompleteExperiment('repertoire-telemann-clarino');
  };

  const handleStopTelemann = () => {
    labAudioEngine.stopAll();
    setTelemannActiveStep(null);
  };

  // --- Handlers: Experiment 18 (Special Instrument Studio) ---
  const triggerSpecialWorldPlay = (
    world: SpecialInstrumentWorldId,
    overrides?: {
      readonly tempoBpm?: number;
      readonly bokazoSnap?: boolean;
      readonly sparkleBalance?: number;
      readonly bellVoices?: 1 | 2 | 3 | 4;
    },
  ) => {
    onBeforePlaySound();
    onCompleteExperiment('repertoire-kodaly-ostinato');
    labAudioEngine.playSpecialInstrumentWorld({
      world,
      tempoBpm: overrides?.tempoBpm ?? kodalyTempoBpm,
      bokazoSnap: overrides?.bokazoSnap ?? bokazoSnap,
      sparkleBalance: overrides?.sparkleBalance ?? sparkleBalance,
      bellVoices: overrides?.bellVoices ?? bellVoices,
      onStepChange: (step) => setSpecialActiveStep(step),
    });
  };

  const handleSelectSpecialWorld = (nextWorld: SpecialInstrumentWorldId) => {
    setActiveWorld(nextWorld);
    triggerSpecialWorldPlay(nextWorld);
  };

  const handleStopSpecialWorld = () => {
    labAudioEngine.stopAll();
    setSpecialActiveStep(null);
  };

  // --- Derived SVG Geometry: Experiment 15 (Stravinsky) ---
  const sacrePolylinePoints = useMemo(() => {
    return Array.from({ length: TOTAL_SACRE_STEPS }, (_, idx) => {
      const x = 28 + idx * 20.5;
      const isAccented = accentSteps.includes(idx);
      const baseSpike =
        eMajorLayer && ebDom7Layer ? 28 : eMajorLayer || ebDom7Layer ? 20 : 10;
      const height = isAccented ? 68 : baseSpike;
      const y = 148 - height;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  }, [accentSteps, eMajorLayer, ebDom7Layer]);

  // --- Derived SVG Geometry: Experiment 17 (Telemann) ---
  const waveColor =
    activeHarmonic.zone === 'clarino'
      ? 'var(--lab-amber)'
      : 'var(--lab-terracotta)';
  const waveSoftColor =
    activeHarmonic.zone === 'clarino'
      ? 'var(--lab-amber-soft)'
      : 'var(--lab-terracotta-soft)';
  const waveUpperPath = useMemo(
    () => buildStandingWavePath(selectedPartial, -1, 44, 294, 78, 22),
    [selectedPartial],
  );
  const waveLowerPath = useMemo(
    () => buildStandingWavePath(selectedPartial, 1, 44, 294, 78, 22),
    [selectedPartial],
  );
  const waveNodeCount = Math.min(selectedPartial + 1, 17);

  // --- Derived SVG Geometry: Experiment 18 (Kodaly / Tchaikovsky / Leontovych) ---
  const kodalyPhaseLabel =
    kodalyTempoBpm < 100
      ? 'Büszke Lassú'
      : kodalyTempoBpm < 130
        ? 'Élénk Verbunkos'
        : 'Tüzes Friss!';
  const hammerSpread = bokazoSnap ? 44 : 26;
  const hammerTiltDeg =
    Math.round(((kodalyTempoBpm - 72) / 84) * 24) + (bokazoSnap ? 12 : 0);
  const celestaRatio = sparkleBalance / 100;
  const clarinetRatio = 1 - celestaRatio;

  return (
    <section
      id="lab-module-repertoire"
      data-testid="lab-module-repertoire"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card lab-module-card--repertoire${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-repertoire-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--amber">
              6. modul · Mesterlabor
            </span>
            <h3
              id="lab-module-repertoire-title"
              className="lab-module-card__title"
            >
              6. Mesterlabor: Ritmus, Szín és Kánon
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-repertoire"
              moduleTitle="6. Mesterlabor: Ritmus, Szín és Kánon"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={repertoireCompletedCount}
              totalCount={4}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Négy új zenei labor a Szalon legizgalmasabb darabjaihoz: robbantsd
            be <strong>Stravinsky ritmusgépét</strong>, fess zenekarral{' '}
            <strong>Ravel galériájában</strong>, teszteld{' '}
            <strong>Telemann barokk trombitáját</strong>, és próbáld ki a{' '}
            <strong>cimbalom, cseleszta és harang-ostinato</strong> stúdiót!
          </p>
        )}
      </header>

      {!isCollapsed && (
        <div className="lab-repertoire-grid">
          {/* ==================== EXPERIMENT 15: STRAVINSKY ==================== */}
          <article
            data-testid="lab-exp-sacre-rhythm"
            className="lab-experiment-box lab-repertoire-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Flame size={18} aria-hidden="true" />
                <span>
                  15. kísérlet: Stravinsky Ritmusgépe (Tavaszi áldozat, 1913)
                </span>
              </h4>
              {exp15Done && (
                <span
                  data-testid="lab-done-repertoire-sacre-rhythm"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Az apró nyolcad-lüktetés végig gépiesen pontos marad, mint egy
              futószalag. A <strong>kiszámíthatatlan akcentusok (&gt;)</strong>{' '}
              és a <strong>két ütköző akkordréteg</strong> együtt robbantották
              ki 1913 leghíresebb botrányát!
            </p>

            {/* 3 Presets */}
            <div
              className="lab-preset-row"
              role="group"
              aria-label="Stravinsky ritmus-presetek"
            >
              {SACRE_RHYTHM_PRESETS.map((preset) => {
                const isSelected = activeSacrePreset?.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`sacre-preset-${preset.id}`}
                    aria-pressed={isSelected}
                    className={`lab-preset-btn${isSelected ? ' lab-preset-btn--active' : ''}`}
                    onClick={() => handleSelectSacrePreset(preset)}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Polytonal chord-layer toggles */}
            <div
              className="sacre-layer-row"
              role="group"
              aria-label="Politonális akkordrétegek"
            >
              <button
                type="button"
                data-testid="sacre-layer-ebdom7"
                aria-pressed={ebDom7Layer}
                className={`sacre-layer-chip sacre-layer-chip--ebdom7${ebDom7Layer ? ' sacre-layer-chip--active' : ''}`}
                onClick={handleToggleEbDom7}
              >
                <span className="sacre-layer-chip__title">
                  Esz7 felső kürtök és vonósok {ebDom7Layer ? 'BE' : 'KI'}
                </span>
                <span className="sacre-layer-chip__sub">
                  Felső domináns szeptim súrlódása
                </span>
              </button>

              <button
                type="button"
                data-testid="sacre-layer-emajor"
                aria-pressed={eMajorLayer}
                className={`sacre-layer-chip sacre-layer-chip--emajor${eMajorLayer ? ' sacre-layer-chip--active' : ''}`}
                onClick={handleToggleEMajor}
              >
                <span className="sacre-layer-chip__title">
                  Fesz-dúr (E-dúr) mély vonósok {eMajorLayer ? 'BE' : 'KI'}
                </span>
                <span className="sacre-layer-chip__sub">
                  Mély cselló-bőgő hármashangzat-alap
                </span>
              </button>
            </div>

            {/* Live SVG Seismic Accent Graph */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 176"
                className="lab-svg"
                data-testid="sacre-seismograph-svg"
                data-accent-count={accentSteps.length}
                data-emajor={String(eMajorLayer)}
                data-ebdom7={String(ebDom7Layer)}
                role="img"
                aria-label={`Stravinsky szeizmográf akcentus-mátrix: ${accentSteps.length} erős hangsúly 16 nyolcadlépésen`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="176"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* Overlapping Polytonal Chord-Stack Bands (score order: Eb7 upper over Fb/E major lower) */}
                <rect
                  data-testid="sacre-band-ebdom7"
                  data-layer-active={String(ebDom7Layer)}
                  x="14"
                  y="14"
                  width="332"
                  height="22"
                  rx="5"
                  fill={
                    ebDom7Layer
                      ? 'var(--lab-terracotta-soft)'
                      : 'var(--lab-surface-alt)'
                  }
                  stroke={
                    ebDom7Layer
                      ? 'var(--lab-terracotta)'
                      : 'var(--lab-svg-grid)'
                  }
                  strokeWidth={ebDom7Layer ? 1.8 : 1}
                  opacity={ebDom7Layer ? 0.98 : 0.35}
                />
                <text
                  x="22"
                  y="29"
                  fill={
                    ebDom7Layer ? 'var(--lab-terracotta)' : 'var(--text-muted)'
                  }
                  fontSize="10"
                  fontWeight="700"
                >
                  ESZ7 FELSŐ RÉTEG {ebDom7Layer ? '(AKTÍV)' : '(NÉMÍTVA)'}
                </text>

                <rect
                  data-testid="sacre-band-emajor"
                  data-layer-active={String(eMajorLayer)}
                  x="14"
                  y="39"
                  width="332"
                  height="22"
                  rx="5"
                  fill={
                    eMajorLayer
                      ? 'var(--lab-teal-soft)'
                      : 'var(--lab-surface-alt)'
                  }
                  stroke={eMajorLayer ? 'var(--lab-teal)' : 'var(--lab-svg-grid)'}
                  strokeWidth={eMajorLayer ? 1.8 : 1}
                  opacity={eMajorLayer ? 0.98 : 0.35}
                />
                <text
                  x="22"
                  y="54"
                  fill={eMajorLayer ? 'var(--lab-teal)' : 'var(--text-muted)'}
                  fontSize="10"
                  fontWeight="700"
                >
                  FESZ-DÚR (E-DÚR) MÉLY RÉTEG{' '}
                  {eMajorLayer ? '(AKTÍV)' : '(NÉMÍTVA)'}
                </text>

                {/* Seismic baseline & grid */}
                <line
                  x1="14"
                  y1="148"
                  x2="346"
                  y2="148"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1.5"
                />
                <line
                  x1="14"
                  y1="108"
                  x2="346"
                  y2="108"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* 16 vertical seismic bars */}
                {Array.from({ length: TOTAL_SACRE_STEPS }, (_, idx) => {
                  const isAccented = accentSteps.includes(idx);
                  const isPlaying = sacreActiveStep === idx;
                  const x = 21 + idx * 20.5;
                  const baseH =
                    eMajorLayer && ebDom7Layer
                      ? 28
                      : eMajorLayer || ebDom7Layer
                        ? 20
                        : 10;
                  const barH = isAccented ? 68 : baseH;
                  const barY = 148 - barH;
                  const fill = isPlaying
                    ? 'var(--lab-amber)'
                    : isAccented
                      ? 'var(--lab-terracotta)'
                      : eMajorLayer
                        ? 'var(--lab-teal)'
                        : 'var(--text-muted)';

                  return (
                    <g key={idx}>
                      {isPlaying && (
                        <rect
                          x={x - 3}
                          y="66"
                          width="20"
                          height="86"
                          rx="4"
                          fill="var(--lab-amber-soft)"
                          stroke="var(--lab-amber)"
                          strokeWidth="1.4"
                        />
                      )}
                      <rect
                        className="sacre-svg-bar"
                        x={x}
                        y={barY}
                        width="14"
                        height={barH}
                        rx="3"
                        fill={fill}
                        opacity={isAccented || isPlaying ? 1 : 0.65}
                      />
                      {isAccented && (
                        <text
                          x={x + 7}
                          y={barY - 4}
                          textAnchor="middle"
                          fill="var(--lab-terracotta)"
                          fontSize="11"
                          fontWeight="800"
                        >
                          &gt;
                        </text>
                      )}
                      <text
                        x={x + 7}
                        y="164"
                        textAnchor="middle"
                        fill={
                          isPlaying
                            ? 'var(--lab-amber)'
                            : isAccented
                              ? 'var(--text-primary)'
                              : 'var(--text-muted)'
                        }
                        fontSize="9"
                        fontWeight={isAccented || isPlaying ? '700' : '500'}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}

                {/* Seismic envelope polyline */}
                <polyline
                  points={sacrePolylinePoints}
                  fill="none"
                  stroke="var(--lab-amber)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
              </svg>
            </div>

            {/* 16-step clickable Accent Grid */}
            <div className="lab-repertoire-subhead">
              <span>16 nyolcadlépés: kattints az sfz akcentusokhoz!</span>
              <span className="lab-repertoire-badge lab-repertoire-badge--terracotta tabular-nums">
                {accentSteps.length} db sfz (&gt;)
              </span>
            </div>
            <div
              className="sacre-step-grid"
              role="group"
              aria-label="16 lépéses Stravinsky akcentus-mátrix"
            >
              {Array.from({ length: TOTAL_SACRE_STEPS }, (_, idx) => {
                const isAccented = accentSteps.includes(idx);
                const isPlaying = sacreActiveStep === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`sacre-step-${idx}`}
                    aria-pressed={isAccented}
                    aria-label={`${idx + 1}. nyolcadlépés ${isAccented ? 'hangsúlyos' : 'alap'}`}
                    className={`sacre-step-pad${isAccented ? ' sacre-step-pad--accent' : ''}${isPlaying ? ' sacre-step-pad--playing' : ''}`}
                    onClick={() => handleToggleSacreStep(idx)}
                  >
                    <span>{idx + 1}</span>
                    <span className="sacre-step-pad__mark" aria-hidden="true">
                      {isAccented ? '>' : '.'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tempo Slider */}
            <div className="lab-slider-block">
              <label
                htmlFor="sacre-tempo-slider-input"
                className="lab-slider-label"
              >
                <span>Tempó (nyolcad-pulzus)</span>
                <span className="tabular-nums">{sacreTempoBpm} BPM</span>
              </label>
              <input
                id="sacre-tempo-slider-input"
                data-testid="sacre-tempo-slider"
                type="range"
                min={96}
                max={148}
                step={2}
                value={sacreTempoBpm}
                className="lab-range"
                onChange={(e) => {
                  setSacreTempoBpm(Number(e.target.value));
                  onCompleteExperiment('repertoire-sacre-rhythm');
                }}
              />
              <div className="lab-slider-ticks">
                <span>96 BPM (súlyos)</span>
                <span>126 BPM (1913)</span>
                <span>148 BPM (vad)</span>
              </div>
            </div>

            <p className="lab-caption-note">
              {activeSacrePreset
                ? activeSacrePreset.description
                : 'Saját ritmusmátrix! A két politonális réteg súrlódása és a szabálytalanul becsapó hangsúlyok azonnal megbontják a megszokott négynegyedet.'}
            </p>

            {/* Play / Stop / Bridge */}
            <div className="lab-repertoire-actions">
              <button
                type="button"
                data-testid="sacre-play-btn"
                className="lab-btn lab-btn--terracotta"
                onClick={() =>
                  triggerSacrePlay(
                    accentSteps,
                    sacreTempoBpm,
                    eMajorLayer,
                    ebDom7Layer,
                  )
                }
              >
                <Play size={16} aria-hidden="true" />
                <span>Ritmusgép indítása</span>
              </button>
              <button
                type="button"
                data-testid="sacre-stop-btn"
                className="lab-btn lab-repertoire-stop-btn"
                onClick={handleStopSacre}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-repertoire-bridge-wrap">
                <button
                  type="button"
                  data-testid="lab-bridge-sacre"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(SACRE_BRIDGE_TARGET.workId, {
                      recordingId: SACRE_BRIDGE_TARGET.recordingId,
                      seekSec: SACRE_BRIDGE_TARGET.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>
                    Hallgasd meg a Tavaszi jóslatok robbanását (03:12)!
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* ==================== EXPERIMENT 16: RAVEL ==================== */}
          <article
            data-testid="lab-exp-ravel-palette"
            className="lab-experiment-box lab-repertoire-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Palette size={18} aria-hidden="true" />
                <span>
                  16. kísérlet: Ravel Hangszerelő Palettája (1874 -&gt; 1922)
                </span>
              </h4>
              {exp16Done && (
                <span
                  data-testid="lab-done-repertoire-ravel-palette"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Muszorgszkij <strong>fekete-fehér zongoravázlatként</strong> írta
              meg 1874-ben. Maurice Ravel 1922-ben{' '}
              <strong>színes szimfonikus palettával</strong> festette ki a
              képeket: válts A/B-ben a zongora és a zenekar között!
            </p>

            {/* Piano (1874) <-> Orchestra (1922) A/B Switch */}
            <div
              className="ravel-mode-switch"
              role="group"
              aria-label="Muszorgszkij zongora vagy Ravel zenekari változat"
            >
              <button
                type="button"
                data-testid="ravel-mode-piano"
                aria-pressed={scoreMode === 'piano-1874'}
                className={`ravel-mode-btn${scoreMode === 'piano-1874' ? ' ravel-mode-btn--active-piano' : ''}`}
                onClick={() => handleSelectRavelMode('piano-1874')}
              >
                <span>Zongora (1874, vázlat)</span>
              </button>
              <button
                type="button"
                data-testid="ravel-mode-orchestra"
                aria-pressed={scoreMode === 'orchestra-1922'}
                className={`ravel-mode-btn${scoreMode === 'orchestra-1922' ? ' ravel-mode-btn--active-orchestra' : ''}`}
                onClick={() => handleSelectRavelMode('orchestra-1922')}
              >
                <span>Zenekar (1922, Ravel)</span>
              </button>
            </div>

            {/* 4 Museum Gallery Stations */}
            <div
              className="ravel-stations-grid"
              role="group"
              aria-label="Galéria állomások"
            >
              {RAVEL_GALLERY_STATIONS.map((station) => {
                const isSelected = activeStation === station.id;
                return (
                  <button
                    key={station.id}
                    type="button"
                    data-testid={`ravel-station-${station.id}`}
                    aria-pressed={isSelected}
                    className={`ravel-station-card${isSelected ? ' ravel-station-card--active' : ''}`}
                    onClick={() => handleSelectRavelStation(station.id)}
                  >
                    <span className="ravel-station-card__title">
                      {station.shortLabel}
                    </span>
                    <span className="ravel-station-card__solo">
                      {station.moodTag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live SVG Exhibition Canvas */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 184"
                className="lab-svg"
                data-testid="ravel-canvas-svg"
                data-mode={scoreMode}
                data-station={activeStation}
                role="img"
                aria-label={`Kiállítótermi festmény: ${activeStationData.title}, mód: ${scoreMode === 'piano-1874' ? 'Zongora 1874' : 'Ravel zenekar 1922'}`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="184"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* Orchestral lighting beams (visible in Orchestra mode) */}
                {scoreMode === 'orchestra-1922' && (
                  <g data-testid="ravel-orchestra-beams">
                    <polygon
                      points="46,10 10,148 92,148"
                      fill="var(--lab-amber-soft)"
                      opacity={ravelBlend.brass ? 0.9 : 0.1}
                    />
                    <polygon
                      points="135,10 95,148 180,148"
                      fill="var(--lab-emerald-soft)"
                      opacity={ravelBlend.woodwinds ? 0.9 : 0.1}
                    />
                    <polygon
                      points="225,10 180,148 268,148"
                      fill="var(--lab-teal-soft)"
                      opacity={ravelBlend.strings ? 0.9 : 0.1}
                    />
                    <polygon
                      points="314,10 268,148 350,148"
                      fill="var(--lab-terracotta-soft)"
                      opacity={ravelBlend.bells ? 0.9 : 0.1}
                    />
                  </g>
                )}

                {/* Museum Frame */}
                <rect
                  x="24"
                  y="16"
                  width="216"
                  height="126"
                  rx="6"
                  fill={
                    scoreMode === 'piano-1874'
                      ? 'var(--lab-surface-alt)'
                      : 'var(--lab-surface)'
                  }
                  stroke={
                    scoreMode === 'piano-1874'
                      ? 'var(--text-muted)'
                      : activeStationData.colorVar
                  }
                  strokeWidth={scoreMode === 'piano-1874' ? 2 : 3}
                />
                <rect
                  x="31"
                  y="23"
                  width="202"
                  height="112"
                  rx="3"
                  fill="none"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1"
                  strokeDasharray={scoreMode === 'piano-1874' ? '4 3' : undefined}
                />

                {/* Station-specific Artwork Motifs */}
                {activeStation === 'promenade' && (
                  <g data-testid="ravel-motif-promenade">
                    <path
                      d="M 48 122 L 48 72 A 24 24 0 0 1 96 72 L 96 122 M 108 122 L 108 64 A 24 24 0 0 1 156 64 L 156 122 M 168 122 L 168 72 A 24 24 0 0 1 216 72 L 216 122"
                      fill="none"
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-amber)'
                      }
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="72"
                      cy="108"
                      r="5"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-teal)'
                      }
                    />
                    <circle
                      cx="132"
                      cy="102"
                      r="6"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-amber)'
                      }
                    />
                    <circle
                      cx="192"
                      cy="108"
                      r="5"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-terracotta)'
                      }
                    />
                  </g>
                )}

                {activeStation === 'castle' && (
                  <g data-testid="ravel-motif-castle">
                    <path
                      d="M 52 126 L 52 62 L 64 62 L 64 72 L 76 72 L 76 62 L 88 62 L 88 84 L 122 84 L 122 46 L 136 34 L 150 46 L 150 84 L 182 84 L 182 66 L 208 66 L 208 126 Z"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'none'
                          : 'var(--lab-teal-soft)'
                      }
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-teal)'
                      }
                      strokeWidth="2.4"
                    />
                    <circle
                      cx="194"
                      cy="44"
                      r="11"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'none'
                          : 'var(--lab-amber-soft)'
                      }
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-amber)'
                      }
                      strokeWidth="2"
                    />
                    <rect
                      x="128"
                      y="96"
                      width="16"
                      height="30"
                      rx="8"
                      fill="var(--lab-svg-bg)"
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-emerald)'
                      }
                      strokeWidth="2"
                    />
                  </g>
                )}

                {activeStation === 'chicks' && (
                  <g data-testid="ravel-motif-chicks">
                    {[78, 132, 186].map((cx, idx) => (
                      <g key={cx}>
                        <path
                          d={`M ${cx - 18} 102 L ${cx - 10} 92 L ${cx} 100 L ${cx + 10} 92 L ${cx + 18} 102 A 18 18 0 0 1 ${cx - 18} 102 Z`}
                          fill={
                            scoreMode === 'piano-1874'
                              ? 'none'
                              : 'var(--lab-amber-soft)'
                          }
                          stroke={
                            scoreMode === 'piano-1874'
                              ? 'var(--text-muted)'
                              : 'var(--lab-amber)'
                          }
                          strokeWidth="2"
                        />
                        <circle
                          cx={cx}
                          cy={idx === 1 ? 72 : 80}
                          r="11"
                          fill={
                            scoreMode === 'piano-1874'
                              ? 'none'
                              : 'var(--lab-emerald-soft)'
                          }
                          stroke={
                            scoreMode === 'piano-1874'
                              ? 'var(--text-muted)'
                              : 'var(--lab-emerald)'
                          }
                          strokeWidth="2"
                        />
                        <polygon
                          points={`${cx + 10},${idx === 1 ? 70 : 78} ${cx + 17},${idx === 1 ? 73 : 81} ${cx + 10},${idx === 1 ? 76 : 84}`}
                          fill={
                            scoreMode === 'piano-1874'
                              ? 'var(--text-muted)'
                              : 'var(--lab-terracotta)'
                          }
                        />
                      </g>
                    ))}
                  </g>
                )}

                {activeStation === 'kiev' && (
                  <g data-testid="ravel-motif-kiev">
                    <path
                      d="M 132 28 C 110 46 106 60 112 72 L 152 72 C 158 60 154 46 132 28 Z"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'none'
                          : 'var(--lab-amber-soft)'
                      }
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-amber)'
                      }
                      strokeWidth="2.4"
                    />
                    <path
                      d="M 64 126 L 64 72 L 200 72 L 200 126 M 98 126 L 98 92 A 34 34 0 0 1 166 92 L 166 126"
                      fill="none"
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-terracotta)'
                      }
                      strokeWidth="2.8"
                    />
                    <circle
                      cx="132"
                      cy="98"
                      r="9"
                      fill={
                        scoreMode === 'piano-1874'
                          ? 'none'
                          : 'var(--lab-terracotta)'
                      }
                      stroke={
                        scoreMode === 'piano-1874'
                          ? 'var(--text-muted)'
                          : 'var(--lab-amber)'
                      }
                      strokeWidth="2"
                      opacity={
                        scoreMode === 'orchestra-1922' && ravelBlend.bells
                          ? 1
                          : 0.45
                      }
                    />
                  </g>
                )}

                {/* Right panel: Piano Sketch Keys OR Orchestra Spectrum Bars */}
                <rect
                  x="252"
                  y="16"
                  width="94"
                  height="126"
                  rx="6"
                  fill="var(--lab-surface-alt)"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1.2"
                />
                {scoreMode === 'piano-1874' ? (
                  <g data-testid="ravel-piano-keys">
                    <text
                      x="299"
                      y="33"
                      textAnchor="middle"
                      fill="var(--text-muted)"
                      fontSize="9"
                      fontWeight="700"
                    >
                      ZONGORA 1874
                    </text>
                    {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                      <rect
                        key={k}
                        x={260 + k * 11}
                        y="44"
                        width="10"
                        height="86"
                        rx="2"
                        fill="var(--lab-key-white)"
                        stroke="var(--border-strong)"
                        strokeWidth="1"
                      />
                    ))}
                    {[0, 1, 3, 4, 5].map((k) => (
                      <rect
                        key={k}
                        x={267 + k * 11}
                        y="44"
                        width="6"
                        height="52"
                        rx="1"
                        fill="var(--lab-key-black)"
                      />
                    ))}
                  </g>
                ) : (
                  <g data-testid="ravel-orchestra-spectrum">
                    <text
                      x="299"
                      y="33"
                      textAnchor="middle"
                      fill="var(--lab-amber)"
                      fontSize="9"
                      fontWeight="700"
                    >
                      RAVEL PALETTA
                    </text>
                    {[
                      {
                        key: 'brass',
                        label: 'Réz',
                        active: ravelBlend.brass,
                        fill: 'var(--lab-amber)',
                        h: 72,
                      },
                      {
                        key: 'woodwinds',
                        label: 'Fa',
                        active: ravelBlend.woodwinds,
                        fill: 'var(--lab-emerald)',
                        h: 60,
                      },
                      {
                        key: 'strings',
                        label: 'Von',
                        active: ravelBlend.strings,
                        fill: 'var(--lab-teal)',
                        h: 66,
                      },
                      {
                        key: 'bells',
                        label: 'Har',
                        active: ravelBlend.bells,
                        fill: 'var(--lab-terracotta)',
                        h: 78,
                      },
                    ].map((bar, idx) => {
                      const barH = bar.active ? bar.h : 14;
                      const bx = 260 + idx * 20;
                      return (
                        <g key={bar.key}>
                          <rect
                            data-testid={`ravel-spectrum-${bar.key}`}
                            data-active={String(bar.active)}
                            x={bx}
                            y={122 - barH}
                            width="14"
                            height={barH}
                            rx="3"
                            fill={bar.active ? bar.fill : 'var(--lab-svg-grid)'}
                            opacity={bar.active ? 1 : 0.4}
                          />
                          <text
                            x={bx + 7}
                            y="135"
                            textAnchor="middle"
                            fill={bar.active ? 'var(--text-primary)' : 'var(--text-muted)'}
                            fontSize="8"
                            fontWeight="700"
                          >
                            {bar.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* 8-step live Promenade gallery floor lights */}
                {Array.from({ length: 8 }, (_, stepIdx) => {
                  const isLit = ravelActiveStep === stepIdx;
                  return (
                    <circle
                      key={stepIdx}
                      cx={42 + stepIdx * 39}
                      cy="163"
                      r={isLit ? 6 : 4}
                      fill={
                        isLit
                          ? scoreMode === 'piano-1874'
                            ? 'var(--text-primary)'
                            : activeStationData.colorVar
                          : 'var(--lab-svg-grid)'
                      }
                      opacity={isLit ? 1 : 0.6}
                    />
                  );
                })}
              </svg>
            </div>

            {/* 4 Orchestral Family Blend Toggles */}
            <div className="lab-repertoire-subhead">
              <span>Hangszercsoportok keverése (Zenekar mód)</span>
              <span className="lab-repertoire-badge lab-repertoire-badge--amber">
                {scoreMode === 'piano-1874' ? 'Zongora 1874' : 'Ravel 1922'}
              </span>
            </div>
            <div
              className="ravel-blend-grid"
              role="group"
              aria-label="Ravel zenekari hangszercsoport kapcsolók"
            >
              <button
                type="button"
                data-testid="ravel-blend-brass"
                aria-pressed={ravelBlend.brass}
                className={`ravel-blend-chip${ravelBlend.brass ? ' ravel-blend-chip--active-brass' : ''}${scoreMode === 'piano-1874' ? ' ravel-blend-chip--dimmed' : ''}`}
                onClick={() => handleToggleRavelFamily('brass')}
              >
                Rézfúvósok
              </button>
              <button
                type="button"
                data-testid="ravel-blend-woodwinds"
                aria-pressed={ravelBlend.woodwinds}
                className={`ravel-blend-chip${ravelBlend.woodwinds ? ' ravel-blend-chip--active-woodwinds' : ''}${scoreMode === 'piano-1874' ? ' ravel-blend-chip--dimmed' : ''}`}
                onClick={() => handleToggleRavelFamily('woodwinds')}
              >
                Fafúvósok
              </button>
              <button
                type="button"
                data-testid="ravel-blend-strings"
                aria-pressed={ravelBlend.strings}
                className={`ravel-blend-chip${ravelBlend.strings ? ' ravel-blend-chip--active-strings' : ''}${scoreMode === 'piano-1874' ? ' ravel-blend-chip--dimmed' : ''}`}
                onClick={() => handleToggleRavelFamily('strings')}
              >
                Vonósok
              </button>
              <button
                type="button"
                data-testid="ravel-blend-bells"
                aria-pressed={ravelBlend.bells}
                className={`ravel-blend-chip${ravelBlend.bells ? ' ravel-blend-chip--active-bells' : ''}${scoreMode === 'piano-1874' ? ' ravel-blend-chip--dimmed' : ''}`}
                onClick={() => handleToggleRavelFamily('bells')}
              >
                Harangok
              </button>
            </div>

            <p className="lab-caption-note">
              <strong>{activeStationData.soloInstrument}:</strong>{' '}
              {activeStationData.description}
            </p>

            {/* Play / Stop / Dynamic Bridge */}
            <div className="lab-repertoire-actions">
              <button
                type="button"
                data-testid="ravel-play-btn"
                className="lab-btn lab-btn--amber"
                onClick={() =>
                  triggerRavelPlay(activeStation, scoreMode, ravelBlend)
                }
              >
                <Play size={16} aria-hidden="true" />
                <span>
                  {scoreMode === 'piano-1874'
                    ? 'Zongora vázlat (1874)'
                    : 'Ravel zenekar (1922)'}
                </span>
              </button>
              <button
                type="button"
                data-testid="ravel-stop-btn"
                className="lab-btn lab-repertoire-stop-btn"
                onClick={handleStopRavel}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-repertoire-bridge-wrap">
                <button
                  type="button"
                  data-testid="lab-bridge-ravel"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(activeStationData.workId, {
                      recordingId: activeStationData.recordingId,
                      seekSec: activeStationData.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{activeStationData.ctaLabel}</span>
                </button>
              </div>
            </div>
          </article>

          {/* ==================== EXPERIMENT 17: TELEMANN ==================== */}
          <article
            data-testid="lab-exp-telemann-clarino"
            className="lab-experiment-box lab-repertoire-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Waves size={18} aria-hidden="true" />
                <span>
                  17. kísérlet: Telemann Barokk Clarino Felhangsor-laborja
                </span>
              </h4>
              {exp17Done && (
                <span
                  data-testid="lab-done-repertoire-telemann-clarino"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              A barokk natúrtrombitán <strong>egyetlen szelep sem volt</strong>!
              Húzd feljebb az ajakszorítást: alul csak fanfár-ugrások szólnak, a
              magas <strong>Clarino-zónában (8 - 16. felhang)</strong> viszont
              teljes dallam áll össze!
            </p>

            {/* Interactive Standing-Wave Brass Trumpet Tube SVG */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 170"
                className="lab-svg"
                data-testid="telemann-wave-svg"
                data-partial={selectedPartial}
                data-zone={activeHarmonic.zone}
                role="img"
                aria-label={`Barokk trombita állóhullám: ${selectedPartial}. felhang (${activeHarmonic.noteName}), zóna: ${activeHarmonic.zone === 'clarino' ? 'Clarino skála' : 'Mélységi fanfár'}`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="170"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* Zone Header Tag inside SVG */}
                <rect
                  x="14"
                  y="12"
                  width="174"
                  height="22"
                  rx="11"
                  fill={waveSoftColor}
                  stroke={waveColor}
                  strokeWidth="1.2"
                />
                <text
                  x="101"
                  y="27"
                  textAnchor="middle"
                  fill={waveColor}
                  fontSize="10"
                  fontWeight="700"
                >
                  {activeHarmonic.zone === 'clarino'
                    ? 'CLARINO SKÁLA (n = 8..16)'
                    : 'MÉLYSÉGI FANFÁR (n = 2..6)'}
                </text>

                <text
                  x="346"
                  y="27"
                  textAnchor="end"
                  fill="var(--text-secondary)"
                  fontSize="10"
                  fontWeight="700"
                >
                  n = {selectedPartial} · {activeHarmonic.noteName} (
                  {Math.round(activeHarmonic.freqHz)} Hz)
                </text>

                {/* Stylized Baroque Natural Trumpet Bore + Bell */}
                <path
                  d="M 18 70 L 38 70 L 44 62 L 292 54 C 314 52 332 46 344 38 L 344 118 C 332 110 314 104 292 102 L 44 94 L 38 86 L 18 86 Z"
                  fill={waveSoftColor}
                  stroke={waveColor}
                  strokeWidth="2.2"
                  opacity="0.92"
                />

                {/* Mouthpiece ring */}
                <rect
                  x="14"
                  y="66"
                  width="8"
                  height="24"
                  rx="3"
                  fill={waveColor}
                />

                {/* Center equilibrium axis */}
                <line
                  x1="44"
                  y1="78"
                  x2="294"
                  y2="78"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Standing Wave +sin and -sin loops */}
                <path
                  data-testid="telemann-wave-path"
                  d={waveUpperPath}
                  fill="none"
                  stroke={waveColor}
                  strokeWidth="2.4"
                />
                <path
                  d={waveLowerPath}
                  fill="none"
                  stroke={waveColor}
                  strokeWidth="1.8"
                  opacity="0.65"
                />

                {/* Glowing pressure nodes along the bore */}
                {Array.from({ length: waveNodeCount }, (_, nodeIdx) => {
                  const nx = 44 + (nodeIdx / (waveNodeCount - 1)) * 250;
                  const isStepLit =
                    telemannActiveStep !== null &&
                    nodeIdx % 4 === telemannActiveStep % 4;
                  return (
                    <circle
                      key={nodeIdx}
                      cx={nx}
                      cy="78"
                      r={isStepLit ? 4.5 : 3}
                      fill={isStepLit ? 'var(--lab-emerald)' : waveColor}
                    />
                  );
                })}

                {/* Basso Continuo indicator strip */}
                <rect
                  data-testid="telemann-continuo-strip"
                  data-active={String(telemannContinuo)}
                  x="14"
                  y="138"
                  width="332"
                  height="20"
                  rx="5"
                  fill={
                    telemannContinuo
                      ? 'var(--lab-emerald-soft)'
                      : 'var(--lab-surface-alt)'
                  }
                  stroke={
                    telemannContinuo
                      ? 'var(--lab-emerald)'
                      : 'var(--lab-svg-grid)'
                  }
                  strokeWidth="1.2"
                />
                <text
                  x="180"
                  y="152"
                  textAnchor="middle"
                  fill={
                    telemannContinuo
                      ? 'var(--lab-emerald)'
                      : 'var(--text-muted)'
                  }
                  fontSize="9.5"
                  fontWeight="700"
                >
                  BASSO CONTINUO (CSEMBALÓ + CSELLÓ):{' '}
                  {telemannContinuo ? 'KÍSÉRET AKTÍV' : 'CSAK SZÓLÓTROMBITA'}
                </text>
              </svg>
            </div>

            {/* Lip-Tension / Partial Slider */}
            <div className="lab-slider-block">
              <label
                htmlFor="telemann-partial-slider-input"
                className="lab-slider-label"
              >
                <span>Ajakszorítás / Felhang-szint</span>
                <span className="tabular-nums">
                  {selectedPartial}. felhang ({activeHarmonic.noteName})
                </span>
              </label>
              <input
                id="telemann-partial-slider-input"
                data-testid="telemann-partial-slider"
                type="range"
                min={0}
                max={TELEMANN_CLARINO_HARMONICS.length - 1}
                step={1}
                value={selectedHarmonicIdx}
                className="lab-range"
                onChange={(e) =>
                  handleSelectHarmonicByIndex(Number(e.target.value))
                }
              />
              <div className="lab-slider-ticks">
                <span>n=2 (D3, fanfár)</span>
                <span>n=8 (D5, Clarino határ)</span>
                <span>n=16 (D6, csúcs)</span>
              </div>
            </div>

            {/* Clickable Harmonic Ladder */}
            <div
              className="telemann-harmonic-ladder"
              role="group"
              aria-label="Természetes D-dúr felhangsor hangjai"
            >
              {TELEMANN_CLARINO_HARMONICS.map((h, idx) => {
                const isSelected = selectedPartial === h.n;
                return (
                  <button
                    key={h.n}
                    type="button"
                    data-testid={`telemann-harmonic-${h.n}`}
                    aria-pressed={isSelected}
                    className={`telemann-harmonic-btn telemann-harmonic-btn--${h.zone}${isSelected ? ' telemann-harmonic-btn--active' : ''}`}
                    onClick={() => handleSelectHarmonicByIndex(idx)}
                  >
                    <span className="telemann-harmonic-btn__num">n={h.n}</span>
                    <span>{h.noteName}</span>
                  </button>
                );
              })}
            </div>

            <div className="lab-repertoire-readout">
              <span>
                <strong>{activeHarmonic.noteName}:</strong>{' '}
                {activeHarmonic.hint}
              </span>
            </div>

            {/* 3 Playable Baroque Modes + Continuo Toggle */}
            <div
              className="lab-segmented"
              role="group"
              aria-label="Barokk trombita játékmódok"
            >
              {TELEMANN_MODES.map((m) => {
                const isSelected = telemannMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    data-testid={`telemann-mode-${m.id}`}
                    aria-pressed={isSelected}
                    className={`lab-seg-btn${isSelected ? ' lab-seg-btn--active' : ''}`}
                    onClick={() => handleSelectTelemannMode(m.id)}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              data-testid="telemann-continuo-toggle"
              aria-pressed={telemannContinuo}
              className={`telemann-continuo-toggle${telemannContinuo ? ' telemann-continuo-toggle--active' : ''}`}
              onClick={handleToggleTelemannContinuo}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                Basso Continuo (Csembaló + cselló):{' '}
                {telemannContinuo ? 'BE' : 'KI'}
              </span>
            </button>

            {/* Play / Stop / Bridge */}
            <div className="lab-repertoire-actions">
              <button
                type="button"
                data-testid="telemann-play-btn"
                className="lab-btn lab-btn--amber"
                onClick={() => handlePlayTelemannPhrase()}
              >
                <Play size={16} aria-hidden="true" />
                <span>Barokk frázis megszólaltatása</span>
              </button>
              <button
                type="button"
                data-testid="telemann-stop-btn"
                className="lab-btn lab-repertoire-stop-btn"
                onClick={handleStopTelemann}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-repertoire-bridge-wrap">
                <button
                  type="button"
                  data-testid="lab-bridge-telemann"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(TELEMANN_BRIDGE_TARGET.workId, {
                      recordingId: TELEMANN_BRIDGE_TARGET.recordingId,
                      seekSec: TELEMANN_BRIDGE_TARGET.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>
                    Ugrás Telemann II. Allegro clarino-tűzijátékához (01:44)!
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* ==================== EXPERIMENT 18: SPECIAL INSTRUMENTS ==================== */}
          <article
            data-testid="lab-exp-kodaly-ostinato"
            className="lab-experiment-box lab-repertoire-box"
          >
            <div className="lab-experiment-box__head">
              <h4 className="lab-experiment-box__title">
                <Bell size={18} aria-hidden="true" />
                <span>
                  18. kísérlet: Cimbalom, Cseleszta és Harang-ostinato Stúdió
                </span>
              </h4>
              {exp18Done && (
                <span
                  data-testid="lab-done-repertoire-kodaly-ostinato"
                  className="lab-done-badge"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Teljesítve</span>
                </span>
              )}
            </div>

            <p className="lab-micro-text">
              Három különleges hangvilág egyetlen stúdióban: válts{' '}
              <strong>Kodály magyar cimbalma</strong>,{' '}
              <strong>Csajkovszkij párizsi cselesztája</strong> és{' '}
              <strong>Leontovych 4-szólamú harang-ostinatója</strong> között!
            </p>

            {/* 3 Instrument World Tabs */}
            <div
              className="special-world-tabs"
              role="group"
              aria-label="Különleges hangszerek és ostinato világok"
            >
              {SPECIAL_INSTRUMENT_WORLDS.map((world) => {
                const isSelected = activeWorld === world.id;
                return (
                  <button
                    key={world.id}
                    type="button"
                    data-testid={`special-world-${world.id}`}
                    aria-pressed={isSelected}
                    className={`special-world-tab${isSelected ? ' special-world-tab--active' : ''}`}
                    onClick={() => handleSelectSpecialWorld(world.id)}
                  >
                    <span>{world.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Interactive SVG Stage per World */}
            <div className="lab-svg-stage">
              <svg
                viewBox="0 0 360 176"
                className="lab-svg"
                data-testid="special-world-svg"
                data-world={activeWorld}
                data-kodaly-tempo={String(kodalyTempoBpm)}
                data-bokazo={String(bokazoSnap)}
                data-sparkle={String(sparkleBalance)}
                data-bell-voices={String(bellVoices)}
                role="img"
                aria-label={`Interaktív hangszerszínpad: ${activeWorldData.title}`}
              >
                <rect
                  x="0"
                  y="0"
                  width="360"
                  height="176"
                  rx="10"
                  fill="var(--lab-svg-bg)"
                />

                {/* WORLD 1: KODALY CIMBALOM */}
                {activeWorld === 'kodaly-cimbalom' && (
                  <g data-testid="special-scene-kodaly">
                    <text
                      x="180"
                      y="22"
                      textAnchor="middle"
                      fill="var(--lab-terracotta)"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      KONCERTCIMBALOM · {kodalyPhaseLabel.toUpperCase()} (
                      {kodalyTempoBpm} BPM)
                    </text>

                    {/* Trapezoid Concert Cimbalom Body */}
                    <polygon
                      points="72,40 288,40 332,144 28,144"
                      fill="var(--lab-surface-alt)"
                      stroke="var(--lab-terracotta)"
                      strokeWidth="2.4"
                    />

                    {/* 7 Glowing Horizontal Strings */}
                    {[0, 1, 2, 3, 4, 5, 6].map((sIdx) => {
                      const sy = 54 + sIdx * 13;
                      const leftX = 72 - sIdx * 6.5;
                      const rightX = 288 + sIdx * 6.5;
                      const isHit =
                        specialActiveStep !== null &&
                        specialActiveStep % 7 === sIdx;
                      return (
                        <line
                          key={sIdx}
                          x1={leftX}
                          y1={sy}
                          x2={rightX}
                          y2={sy}
                          stroke={
                            isHit
                              ? 'var(--lab-amber)'
                              : sIdx % 2 === 0
                                ? 'var(--lab-terracotta)'
                                : 'var(--lab-teal)'
                          }
                          strokeWidth={isHit ? 3 : 1.5}
                          opacity={isHit ? 1 : 0.78}
                        />
                      );
                    })}

                    {/* Left & Right Wooden Cimbalom Hammers */}
                    <g
                      data-testid="kodaly-hammer-left"
                      transform={`translate(${168 - hammerSpread}, 88) rotate(${-hammerTiltDeg})`}
                    >
                      <line
                        x1="-44"
                        y1="-32"
                        x2="0"
                        y2="0"
                        stroke="var(--accent-brass)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx="0" cy="0" r="6" fill="var(--lab-amber)" />
                    </g>

                    <g
                      data-testid="kodaly-hammer-right"
                      transform={`translate(${192 + hammerSpread}, 102) rotate(${hammerTiltDeg})`}
                    >
                      <line
                        x1="44"
                        y1="-32"
                        x2="0"
                        y2="0"
                        stroke="var(--accent-brass)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <circle cx="0" cy="0" r="6" fill="var(--lab-amber)" />
                    </g>

                    {/* Bokazo Rhythm Marker Strip */}
                    <text
                      x="180"
                      y="163"
                      textAnchor="middle"
                      fill={
                        bokazoSnap
                          ? 'var(--lab-amber)'
                          : 'var(--text-secondary)'
                      }
                      fontSize="10"
                      fontWeight="700"
                    >
                      {bokazoSnap
                        ? 'BOKÁZÓ RITMUS AKTÍV: rövid - HOSSZÚ! (ti - TÁ!)'
                        : 'Egyenletes verbunkos léptek (bokázó kikapcsolva)'}
                    </text>
                  </g>
                )}

                {/* WORLD 2: TCHAIKOVSKY CELESTA VS BASS CLARINET */}
                {activeWorld === 'tchaikovsky-celesta' && (
                  <g data-testid="special-scene-tchaikovsky">
                    <text
                      x="180"
                      y="22"
                      textAnchor="middle"
                      fill="var(--lab-teal)"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      BASSZUSKLARINÉT ({100 - sparkleBalance}%) vs. CSELESZTA (
                      {sparkleBalance}%)
                    </text>

                    {/* Split Divider */}
                    <line
                      x1="180"
                      y1="32"
                      x2="180"
                      y2="146"
                      stroke="var(--lab-svg-grid)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />

                    {/* Left: Dark Bass Clarinet Low Waves */}
                    <rect
                      x="16"
                      y="36"
                      width="154"
                      height="108"
                      rx="6"
                      fill="var(--accent-burgundy-soft)"
                      opacity={0.25 + clarinetRatio * 0.7}
                    />
                    {[0, 1, 2].map((wIdx) => {
                      const amp = 6 + clarinetRatio * 18;
                      const wy = 66 + wIdx * 24;
                      return (
                        <path
                          key={wIdx}
                          d={`M 26 ${wy} Q 60 ${wy - amp}, 93 ${wy} T 160 ${wy}`}
                          fill="none"
                          stroke="var(--accent-burgundy)"
                          strokeWidth={1.6 + clarinetRatio * 2}
                          opacity={0.35 + clarinetRatio * 0.65}
                        />
                      );
                    })}
                    <text
                      x="93"
                      y="136"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      Sötét basszusklarinét
                    </text>

                    {/* Right: Shimmering Paris Mustel Celesta Starlight Bars */}
                    <rect
                      x="190"
                      y="36"
                      width="154"
                      height="108"
                      rx="6"
                      fill="var(--lab-teal-soft)"
                      opacity={0.25 + celestaRatio * 0.75}
                    />
                    {[0, 1, 2, 3, 4, 5].map((barIdx) => {
                      const h = Math.round(
                        18 + celestaRatio * (26 + ((barIdx * 17) % 38)),
                      );
                      const bx = 202 + barIdx * 22;
                      const isLit =
                        specialActiveStep !== null &&
                        specialActiveStep % 6 === barIdx;
                      return (
                        <g key={barIdx}>
                          <rect
                            x={bx}
                            y={116 - h}
                            width="14"
                            height={h}
                            rx="3"
                            fill={
                              isLit ? 'var(--lab-amber)' : 'var(--lab-teal)'
                            }
                            opacity={0.35 + celestaRatio * 0.65}
                          />
                          <circle
                            cx={bx + 7}
                            cy={110 - h}
                            r={2 + celestaRatio * 3}
                            fill="var(--lab-amber)"
                            opacity={celestaRatio}
                          />
                        </g>
                      );
                    })}
                    <text
                      x="267"
                      y="136"
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      Mustel-cseleszta csillogás
                    </text>

                    <text
                      x="180"
                      y="163"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Csillogás-mérleg: {sparkleBalance} / 100
                    </text>
                  </g>
                )}

                {/* WORLD 3: LEONTOVYCH BELL OSTINATO */}
                {activeWorld === 'leontovych-bells' && (
                  <g data-testid="special-scene-leontovych">
                    <text
                      x="180"
                      y="22"
                      textAnchor="middle"
                      fill="var(--lab-amber)"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      4-HANGOS HARANG-OSTINATO · {bellVoices} AKTÍV SZÓLAM
                    </text>

                    {/* Left: Concentric 4-Ring Cathedral Bell Waves */}
                    {[4, 3, 2, 1].map((ringNum) => {
                      const isRingActive = ringNum <= bellVoices;
                      const r = 12 + ringNum * 11;
                      const isPulsing =
                        specialActiveStep !== null &&
                        specialActiveStep % bellVoices === ringNum - 1;
                      return (
                        <circle
                          key={ringNum}
                          data-testid={`leontovych-ring-${ringNum}`}
                          data-active={String(isRingActive)}
                          cx="86"
                          cy="94"
                          r={r}
                          fill={
                            isRingActive && ringNum === 1
                              ? 'var(--lab-amber)'
                              : 'none'
                          }
                          stroke={
                            isPulsing
                              ? 'var(--lab-emerald)'
                              : isRingActive
                                ? 'var(--lab-amber)'
                                : 'var(--lab-svg-grid)'
                          }
                          strokeWidth={isRingActive ? 2.5 : 1}
                          opacity={isRingActive ? 0.95 : 0.35}
                        />
                      );
                    })}
                    <text
                      x="86"
                      y="98"
                      textAnchor="middle"
                      fill="var(--lab-on-accent)"
                      fontSize="9"
                      fontWeight="800"
                    >
                      {bellVoices}x
                    </text>

                    {/* Right: 4 Vocal Ostinato Lanes */}
                    {LEONTOVYCH_VOICE_LABELS.map((label, idx) => {
                      const voiceNum = idx + 1;
                      const isLaneActive = voiceNum <= bellVoices;
                      const laneY = 40 + idx * 27;
                      const laneColor =
                        idx === 0
                          ? 'var(--lab-amber)'
                          : idx === 1
                            ? 'var(--lab-teal)'
                            : idx === 2
                              ? 'var(--lab-emerald)'
                              : 'var(--lab-terracotta)';
                      return (
                        <g key={label}>
                          <rect
                            data-testid={`leontovych-lane-${voiceNum}`}
                            data-active={String(isLaneActive)}
                            x="156"
                            y={laneY}
                            width="188"
                            height="21"
                            rx="5"
                            fill={
                              isLaneActive
                                ? 'var(--lab-surface-alt)'
                                : 'var(--lab-svg-bg)'
                            }
                            stroke={
                              isLaneActive ? laneColor : 'var(--lab-svg-grid)'
                            }
                            strokeWidth={isLaneActive ? 1.8 : 1}
                            opacity={isLaneActive ? 1 : 0.4}
                          />
                          <text
                            x="166"
                            y={laneY + 14}
                            fill={
                              isLaneActive ? laneColor : 'var(--text-muted)'
                            }
                            fontSize="9.5"
                            fontWeight="700"
                          >
                            {voiceNum}. {label}
                          </text>
                        </g>
                      );
                    })}

                    <text
                      x="180"
                      y="163"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Motívum: B - A - B - G (3/4-es ukrán scsedrivka)
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* World-specific Interactive Controls */}
            <div className="special-world-panel">
              {activeWorld === 'kodaly-cimbalom' && (
                <>
                  <div className="lab-slider-block">
                    <label
                      htmlFor="kodaly-tempo-slider-input"
                      className="lab-slider-label"
                    >
                      <span>Lassú -&gt; Friss verbunkos tempó</span>
                      <span className="tabular-nums">
                        {kodalyTempoBpm} BPM ({kodalyPhaseLabel})
                      </span>
                    </label>
                    <input
                      id="kodaly-tempo-slider-input"
                      data-testid="kodaly-tempo-slider"
                      type="range"
                      min={72}
                      max={156}
                      step={4}
                      value={kodalyTempoBpm}
                      className="lab-range"
                      onChange={(e) => {
                        setKodalyTempoBpm(Number(e.target.value));
                        onCompleteExperiment('repertoire-kodaly-ostinato');
                      }}
                    />
                    <div className="lab-slider-ticks">
                      <span>72 BPM (Lassú)</span>
                      <span>112 BPM (Verbunkos)</span>
                      <span>156 BPM (Friss!)</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="kodaly-bokazo-toggle"
                    aria-pressed={bokazoSnap}
                    className={`telemann-continuo-toggle${bokazoSnap ? ' telemann-continuo-toggle--active' : ''}`}
                    onClick={() => {
                      setBokazoSnap((prev) => !prev);
                      onCompleteExperiment('repertoire-kodaly-ostinato');
                    }}
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    <span>
                      Magyar bokázó ritmus (ti - TÁ!):{' '}
                      {bokazoSnap ? 'BE' : 'KI'}
                    </span>
                  </button>
                </>
              )}

              {activeWorld === 'tchaikovsky-celesta' && (
                <div className="lab-slider-block">
                  <label
                    htmlFor="tchaikovsky-sparkle-slider-input"
                    className="lab-slider-label"
                  >
                    <span>Csillogás-mérleg (Basszusklarinét vs. Cseleszta)</span>
                    <span className="tabular-nums">{sparkleBalance}%</span>
                  </label>
                  <input
                    id="tchaikovsky-sparkle-slider-input"
                    data-testid="tchaikovsky-sparkle-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={sparkleBalance}
                    className="lab-range"
                    onChange={(e) => {
                      setSparkleBalance(Number(e.target.value));
                      onCompleteExperiment('repertoire-kodaly-ostinato');
                    }}
                  />
                  <div className="lab-slider-ticks">
                    <span>0% (Sötét klarinét)</span>
                    <span>50% (Párbeszéd)</span>
                    <span>100% (Cseleszta jégfény)</span>
                  </div>
                </div>
              )}

              {activeWorld === 'leontovych-bells' && (
                <>
                  <div className="lab-repertoire-subhead">
                    <span>Rétegezd egymásra a kórus-szólamokat!</span>
                    <span className="lab-repertoire-badge lab-repertoire-badge--amber tabular-nums">
                      {bellVoices} / 4 szólam
                    </span>
                  </div>
                  <div
                    className="leontovych-voices-group"
                    role="group"
                    aria-label="Leontovych kórus-szólamok száma"
                  >
                    {([1, 2, 3, 4] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        data-testid={`leontovych-voices-${n}`}
                        aria-pressed={bellVoices === n}
                        className={`leontovych-voice-btn${bellVoices === n ? ' leontovych-voice-btn--active' : ''}`}
                        onClick={() => {
                          setBellVoices(n);
                          triggerSpecialWorldPlay('leontovych-bells', {
                            bellVoices: n,
                          });
                        }}
                      >
                        {n} szólam
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <p className="lab-caption-note">
              <strong>{activeWorldData.instrumentLabel}:</strong>{' '}
              {activeWorldData.description}
            </p>

            {/* Play / Stop / Dynamic Bridge */}
            <div className="lab-repertoire-actions">
              <button
                type="button"
                data-testid="special-world-play-btn"
                className="lab-btn lab-btn--teal"
                onClick={() => triggerSpecialWorldPlay(activeWorld)}
              >
                <Play size={16} aria-hidden="true" />
                <span>Hangvilág lejátszása</span>
              </button>
              <button
                type="button"
                data-testid="special-world-stop-btn"
                className="lab-btn lab-repertoire-stop-btn"
                onClick={handleStopSpecialWorld}
              >
                <Square size={15} aria-hidden="true" />
                <span>Állj</span>
              </button>
              <div className="lab-repertoire-bridge-wrap">
                <button
                  type="button"
                  data-testid="lab-bridge-special-world"
                  className="lab-btn lab-btn--bridge"
                  onClick={() =>
                    onOpenWorkAt(activeWorldData.workId, {
                      recordingId: activeWorldData.recordingId,
                      seekSec: activeWorldData.seekSec,
                    })
                  }
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>{activeWorldData.ctaLabel}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
