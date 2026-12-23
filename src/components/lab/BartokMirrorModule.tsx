import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Compass,
  Headphones,
  Play,
  ScanSearch,
  Sparkles,
  Square,
} from 'lucide-react';
import type { LabExperimentId } from '../../data/soundLabContent';
import {
  labAudioEngine,
  type BartokMirrorMode,
  type BartokScaleWorld,
  type BartokTimbreId,
} from '../../services/labAudioEngine';

import { LabCollapseButton } from './LabCollapseButton';

export interface BartokMirrorModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWork: (workId: string) => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

interface BartokPreset {
  readonly id: 'night' | 'fugue' | 'finale';
  readonly label: string;
  readonly heightA: number;
  readonly heightB: number;
  readonly mirrorMode: BartokMirrorMode;
  readonly scaleWorld: BartokScaleWorld;
  readonly timbre: BartokTimbreId;
}

const BARTOK_PRESETS: readonly BartokPreset[] = [
  {
    id: 'night',
    label: 'Éjszaka csillagai',
    heightA: 2,
    heightB: 5,
    mirrorMode: 'palindrome',
    scaleWorld: 'night',
    timbre: 'celesta',
  },
  {
    id: 'fugue',
    label: 'Bázeli fúga-tükör',
    heightA: 1,
    heightB: 4,
    mirrorMode: 'inversion',
    scaleWorld: 'chromatic',
    timbre: 'strings',
  },
  {
    id: 'finale',
    label: 'Népdal-finálé',
    heightA: 3,
    heightB: 5,
    mirrorMode: 'fibonacci',
    scaleWorld: 'acoustic',
    timbre: 'piano',
  },
];

const MIRROR_MODE_OPTIONS: readonly {
  readonly id: BartokMirrorMode;
  readonly label: string;
}[] = [
  { id: 'palindrome', label: 'Tükör-híd (Palindrom)' },
  { id: 'inversion', label: 'Tükörfordítás (Inverzió)' },
  { id: 'fibonacci', label: 'Aranymetszés (Fibonacci)' },
];

const SCALE_WORLD_OPTIONS: readonly {
  readonly id: BartokScaleWorld;
  readonly label: string;
}[] = [
  { id: 'chromatic', label: 'Kromatikus' },
  { id: 'acoustic', label: 'Akusztikus skála' },
  { id: 'night', label: 'Éjszaka zenéje' },
];

const TIMBRE_OPTIONS: readonly {
  readonly id: BartokTimbreId;
  readonly label: string;
}[] = [
  { id: 'strings', label: 'Vonószenekar' },
  { id: 'celesta', label: 'Celesta & Hárfa' },
  { id: 'piano', label: 'Zongora & Ütős' },
];

function getStageFocusInfo(lensPct: number): {
  readonly zone: 'left' | 'center' | 'right';
  readonly title: string;
  readonly detail: string;
} {
  if (lensPct < 35) {
    return {
      zone: 'left',
      title: 'Bal oldal: I. Vonószenekar',
      detail:
        'Hegedűk, brácsák, csellók és nagybőgő balról indítják az antifonális párbeszédet.',
    };
  }
  if (lensPct <= 65) {
    return {
      zone: 'center',
      title: 'Közép: Celesta, Üstdob, Hárfa és Zongora',
      detail:
        'A színpad szívéből szól az ezüstös celesta, az üstdob glissando és a hárfa.',
    };
  }
  return {
    zone: 'right',
    title: 'Jobb oldal: II. Vonószenekar',
    detail:
      'Tükörképszerűen felállított második vonóskar válaszol jobbról, sztereó visszhangban!',
  };
}

export function BartokMirrorModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWork,
  isCollapsed = false,
  onToggleCollapse,
}: BartokMirrorModuleProps) {
  const [heightA, setHeightA] = useState<number>(2);
  const [heightB, setHeightB] = useState<number>(4);
  const [mirrorMode, setMirrorMode] = useState<BartokMirrorMode>('palindrome');
  const [scaleWorld, setScaleWorld] = useState<BartokScaleWorld>('chromatic');
  const [timbre, setTimbre] = useState<BartokTimbreId>('strings');
  const [activeArchStep, setActiveArchStep] = useState<number | null>(null);
  const [lensPct, setLensPct] = useState<number>(50);
  const [dialogueActive, setDialogueActive] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      labAudioEngine.stopAll();
    };
  }, []);

  const exp7Done = completedExperiments.has('bartok-arch');
  const exp8Done = completedExperiments.has('bartok-xray');

  const handleHeightAChange = (nextVal: number) => {
    setHeightA(Math.max(1, Math.min(5, nextVal)));
    onCompleteExperiment('bartok-arch');
  };

  const handleHeightBChange = (nextVal: number) => {
    setHeightB(Math.max(1, Math.min(5, nextVal)));
    onCompleteExperiment('bartok-arch');
  };

  const handleSelectMirrorMode = (nextMode: BartokMirrorMode) => {
    setMirrorMode(nextMode);
    onCompleteExperiment('bartok-arch');
  };

  const handleSelectScaleWorld = (nextScale: BartokScaleWorld) => {
    setScaleWorld(nextScale);
    onCompleteExperiment('bartok-arch');
  };

  const handleSelectTimbre = (nextTimbre: BartokTimbreId) => {
    setTimbre(nextTimbre);
    onCompleteExperiment('bartok-arch');
  };

  const handleApplyPreset = (preset: BartokPreset) => {
    setHeightA(preset.heightA);
    setHeightB(preset.heightB);
    setMirrorMode(preset.mirrorMode);
    setScaleWorld(preset.scaleWorld);
    setTimbre(preset.timbre);
    onBeforePlaySound();
    onCompleteExperiment('bartok-arch');
    labAudioEngine.playArchMelody(preset.heightA, preset.heightB, {
      mirrorMode: preset.mirrorMode,
      scaleWorld: preset.scaleWorld,
      timbre: preset.timbre,
      onStepChange: (step) => setActiveArchStep(step),
    });
  };

  const handlePlayArch = () => {
    onBeforePlaySound();
    onCompleteExperiment('bartok-arch');
    labAudioEngine.playArchMelody(heightA, heightB, {
      mirrorMode,
      scaleWorld,
      timbre,
      onStepChange: (step) => setActiveArchStep(step),
    });
  };

  const handleStopAudio = () => {
    labAudioEngine.stopAll();
    setActiveArchStep(null);
    setDialogueActive(false);
  };

  const handleLensChange = (nextPct: number) => {
    setLensPct(Math.max(0, Math.min(100, nextPct)));
    onCompleteExperiment('bartok-xray');
  };

  const handlePlaySpatial = () => {
    onBeforePlaySound();
    onCompleteExperiment('bartok-xray');
    setDialogueActive(false);
    labAudioEngine.playSpatialStagePing(lensPct / 100);
  };

  const handlePlayAntiphonalDialogue = () => {
    onBeforePlaySound();
    onCompleteExperiment('bartok-xray');
    setDialogueActive(true);
    labAudioEngine.playBartokAntiphonalDialogue((zone) => {
      if (zone === 'left') {
        setLensPct(15);
      } else if (zone === 'center') {
        setLensPct(50);
      } else if (zone === 'right') {
        setLensPct(85);
      } else {
        setDialogueActive(false);
      }
    });
  };

  // Arch pillar heights in SVG pixels (mirrored A - B - C - B' - A' or inverted B' = 6 - B, A' = 6 - A)
  const rightLevelB = mirrorMode === 'inversion' ? 6 - heightB : heightB;
  const rightLevelA = mirrorMode === 'inversion' ? 6 - heightA : heightA;

  const hA = 26 + heightA * 14;
  const hB = 26 + heightB * 14;
  const hC = 108;
  const hBPrime = 26 + rightLevelB * 14;
  const hAPrime = 26 + rightLevelA * 14;
  const baseY = 142;

  const pillarWidths =
    mirrorMode === 'fibonacci'
      ? [28, 40, 62, 40, 28]
      : [44, 44, 44, 44, 44];
  const pillarXs =
    mirrorMode === 'fibonacci'
      ? [28, 76, 149, 244, 304]
      : [34, 96, 158, 220, 282];
  const fibonacciTags = ['1', '2', '3 · 5', '2', '1'];

  const pillars = [
    {
      label: 'A',
      x: pillarXs[0]!,
      w: pillarWidths[0]!,
      h: hA,
      fill: 'var(--lab-teal)',
      fib: fibonacciTags[0]!,
    },
    {
      label: 'B',
      x: pillarXs[1]!,
      w: pillarWidths[1]!,
      h: hB,
      fill: 'var(--lab-amber)',
      fib: fibonacciTags[1]!,
    },
    {
      label: 'C',
      x: pillarXs[2]!,
      w: pillarWidths[2]!,
      h: hC,
      fill: 'var(--lab-terracotta)',
      fib: fibonacciTags[2]!,
    },
    {
      label: "B'",
      x: pillarXs[3]!,
      w: pillarWidths[3]!,
      h: hBPrime,
      fill: 'var(--lab-amber)',
      fib: fibonacciTags[3]!,
    },
    {
      label: "A'",
      x: pillarXs[4]!,
      w: pillarWidths[4]!,
      h: hAPrime,
      fill: 'var(--lab-teal)',
      fib: fibonacciTags[4]!,
    },
  ];

  const cx = (idx: number) => pillars[idx]!.x + pillars[idx]!.w / 2;
  const archCurve = `M ${cx(0)} ${baseY - hA} Q ${cx(1)} ${baseY - hB - 14}, ${cx(2)} ${baseY - hC - 6} Q ${cx(3)} ${baseY - hBPrime - 14}, ${cx(4)} ${baseY - hAPrime}`;

  const activePresetId =
    BARTOK_PRESETS.find(
      (preset) =>
        preset.heightA === heightA &&
        preset.heightB === heightB &&
        preset.mirrorMode === mirrorMode &&
        preset.scaleWorld === scaleWorld &&
        preset.timbre === timbre,
    )?.id ?? null;

  // X-ray lens center X on the 360px stage map
  const lensX = 48 + (lensPct / 100) * 264;
  const stageFocus = getStageFocusInfo(lensPct);

  const bartokCompletedCount = Number(exp7Done) + Number(exp8Done);

  return (
    <section
      id="lab-module-bartok"
      data-testid="lab-module-bartok"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-bartok-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--emerald">
              4. modul · Bartók Béla
            </span>
            <h3 id="lab-module-bartok-title" className="lab-module-card__title">
              Bartók Tükör-komponáló és Röntgen-lencse
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-bartok"
              moduleTitle="Bartók Tükör-komponáló és Röntgen-lencse"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={bartokCompletedCount}
              totalCount={2}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Bartók imádta a <strong>tükörszimmetriát</strong>: nemcsak a dallamok
            visszafelé olvasott <strong>hídformáját</strong> és tükörfordítását
            tervezte meg, hanem a zenekar két oldalát is tükörképbe ültette a
            színpadon.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <>
      <div className="lab-experiments-grid">
        {/* Experiment 7: Bartok Mirror Composer 2.0 */}
        <article
          data-testid="lab-exp-bartok-arch"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Compass size={18} aria-hidden="true" />
              <span>7. kísérlet: Bartók Tükör-komponáló</span>
            </h4>
            {exp7Done && (
              <span
                data-testid="lab-done-bartok-arch"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Állítsd be az <strong>A</strong> és <strong>B</strong> pillért,
            válassz <strong>tükör-szabályt</strong>, <strong>hangvilágot</strong>{' '}
            és <strong>hangszerelést</strong>, vagy próbálj ki egyetlen
            kattintással egy kész Bartók-képet!
          </p>

          {/* 1-click Bartok Presets */}
          <div className="lab-bartok-selector-group">
            <span className="lab-organ-console__label">
              Gyors Bartók-hangképek
            </span>
            <div className="lab-preset-row">
              {BARTOK_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-testid={`bartok-preset-${preset.id}`}
                  aria-pressed={activePresetId === preset.id}
                  className={`lab-preset-btn${activePresetId === preset.id ? ' lab-preset-btn--active' : ''}`}
                  onClick={() => handleApplyPreset(preset)}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3 compact tactile selector groups */}
          <div className="lab-bartok-controls-grid">
            <div className="lab-bartok-selector-group">
              <span className="lab-organ-console__label">Tükör-szabály</span>
              <div className="lab-preset-row">
                {MIRROR_MODE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    data-testid={`bartok-mode-${option.id}`}
                    aria-pressed={mirrorMode === option.id}
                    className={`lab-preset-btn${mirrorMode === option.id ? ' lab-preset-btn--active' : ''}`}
                    onClick={() => handleSelectMirrorMode(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-bartok-selector-group">
              <span className="lab-organ-console__label">Hangvilág</span>
              <div className="lab-preset-row">
                {SCALE_WORLD_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    data-testid={`bartok-scale-${option.id}`}
                    aria-pressed={scaleWorld === option.id}
                    className={`lab-preset-btn${scaleWorld === option.id ? ' lab-preset-btn--active' : ''}`}
                    onClick={() => handleSelectScaleWorld(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-bartok-selector-group">
              <span className="lab-organ-console__label">Hangszerelés</span>
              <div className="lab-preset-row">
                {TIMBRE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    data-testid={`bartok-timbre-${option.id}`}
                    aria-pressed={timbre === option.id}
                    className={`lab-preset-btn${timbre === option.id ? ' lab-preset-btn--active' : ''}`}
                    onClick={() => handleSelectTimbre(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lab-dual-sliders">
            <div className="lab-slider-block">
              <label htmlFor="bartok-arch-a" className="lab-slider-label">
                <span>A pillér magassága:</span>
                <strong className="tabular-nums">{heightA} / 5</strong>
              </label>
              <input
                id="bartok-arch-a"
                data-testid="bartok-arch-slider-a"
                type="range"
                min={1}
                max={5}
                step={1}
                value={heightA}
                className="lab-range"
                aria-label="A pillér magassága"
                onChange={(event) =>
                  handleHeightAChange(Number(event.target.value))
                }
              />
            </div>

            <div className="lab-slider-block">
              <label htmlFor="bartok-arch-b" className="lab-slider-label">
                <span>B ív magassága:</span>
                <strong className="tabular-nums">{heightB} / 5</strong>
              </label>
              <input
                id="bartok-arch-b"
                data-testid="bartok-arch-slider-b"
                type="range"
                min={1}
                max={5}
                step={1}
                value={heightB}
                className="lab-range"
                aria-label="B ív magassága"
                onChange={(event) =>
                  handleHeightBChange(Number(event.target.value))
                }
              />
            </div>
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 172"
              className="lab-svg"
              role="img"
              aria-label={`Bartók A-B-C-B'-A' tükörszimmetrikus hídforma, mód: ${mirrorMode}, A=${heightA}, B=${heightB}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="172"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Mode badge inside SVG */}
              <text
                data-testid="bartok-mirror-badge"
                x="180"
                y="16"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="var(--lab-terracotta)"
              >
                {mirrorMode === 'inversion'
                  ? `Tükörfordítás (Inverzió): B'=${rightLevelB}, A'=${rightLevelA}`
                  : mirrorMode === 'fibonacci'
                    ? 'Aranymetszés-arány: 1 · 2 · 3 · 5 · 8'
                    : `Tükör-híd (Palindrom): A=${heightA}, B=${heightB}`}
              </text>

              {/* Horizontal reflection axis in inversion mode */}
              {mirrorMode === 'inversion' && (
                <line
                  x1="18"
                  y1="74"
                  x2="342"
                  y2="74"
                  stroke="var(--lab-amber)"
                  strokeWidth="1.25"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
              )}

              {/* Central vertical symmetry axis */}
              <line
                x1="180"
                y1="22"
                x2="180"
                y2="152"
                stroke="var(--lab-terracotta)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Connecting arch curve */}
              <path
                d={archCurve}
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />

              {/* Pillars */}
              {pillars.map((p, idx) => {
                const isActive = activeArchStep === idx;
                return (
                  <g key={p.label}>
                    <rect
                      data-testid={`bartok-pillar-${p.label}`}
                      data-active-step={isActive ? 'true' : 'false'}
                      className={`lab-bartok-pillar${isActive ? ' lab-bartok-pillar--active' : ''}`}
                      x={p.x}
                      y={baseY - p.h}
                      width={p.w}
                      height={p.h}
                      rx="7"
                      fill={p.fill}
                      stroke={isActive ? 'var(--text-primary)' : 'none'}
                      strokeWidth={isActive ? 3 : 0}
                    />
                    {mirrorMode === 'fibonacci' && (
                      <text
                        x={p.x + p.w / 2}
                        y={baseY - p.h + 15}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill="var(--lab-on-accent)"
                      >
                        {p.fib}
                      </text>
                    )}
                    <text
                      x={p.x + p.w / 2}
                      y="160"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--text-primary)"
                    >
                      {p.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="bartok-arch-play-btn"
              className="lab-btn lab-btn--emerald"
              onClick={handlePlayArch}
            >
              <Play size={16} aria-hidden="true" />
              <span>Tükördallam lejátszása</span>
            </button>
            <button
              type="button"
              data-testid="bartok-arch-stop-btn"
              className="lab-btn lab-btn--stop"
              onClick={handleStopAudio}
            >
              <Square size={15} aria-hidden="true" />
              <span>Leállítás</span>
            </button>
          </div>
        </article>

        {/* Experiment 8: Stage X-Ray Lens & Antiphonal Dialogue */}
        <article
          data-testid="lab-exp-bartok-xray"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <ScanSearch size={18} aria-hidden="true" />
              <span>8. kísérlet: Színpadi Röntgen-lencse és Antifonális Párbeszéd</span>
            </h4>
            {exp8Done && (
              <span
                data-testid="lab-done-bartok-xray"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Csúsztasd végig a <strong>Röntgen-lencsét</strong> Bartók 1936-os
            bázeli színpadrajzán, vagy indítsd el az élő{' '}
            <strong>antifonális párbeszédet</strong>, és nézd meg fülessel,
            hogyan válaszol egymásnak a bal és jobb vonóskar!
          </p>

          <div className="lab-preset-row">
            <button
              type="button"
              data-testid="bartok-lens-left"
              className={`lab-preset-btn${stageFocus.zone === 'left' ? ' lab-preset-btn--active' : ''}`}
              onClick={() => handleLensChange(15)}
            >
              Bal vonóskar I.
            </button>
            <button
              type="button"
              data-testid="bartok-lens-center"
              className={`lab-preset-btn${stageFocus.zone === 'center' ? ' lab-preset-btn--active' : ''}`}
              onClick={() => handleLensChange(50)}
            >
              Közép: Celesta &amp; Üstdob
            </button>
            <button
              type="button"
              data-testid="bartok-lens-right"
              className={`lab-preset-btn${stageFocus.zone === 'right' ? ' lab-preset-btn--active' : ''}`}
              onClick={() => handleLensChange(85)}
            >
              Jobb vonóskar II.
            </button>
          </div>

          <div className="lab-slider-block">
            <label htmlFor="bartok-xray-slider" className="lab-slider-label">
              <span>Röntgen-lencse pozíció:</span>
              <strong className="tabular-nums">{lensPct}%</strong>
            </label>
            <input
              id="bartok-xray-slider"
              data-testid="bartok-xray-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={lensPct}
              className="lab-range"
              aria-label="Színpadi Röntgen-lencse pozíciója balról jobbra"
              onChange={(event) =>
                handleLensChange(Number(event.target.value))
              }
            />
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 156"
              className="lab-svg"
              role="img"
              aria-label={`Bartók 1936-os színpadi elrendezés, fókusz: ${stageFocus.title}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="156"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Left String Orchestra I */}
              <g opacity={stageFocus.zone === 'left' ? 1 : 0.45}>
                <rect
                  x="16"
                  y="24"
                  width="96"
                  height="108"
                  rx="10"
                  fill="var(--lab-teal-soft)"
                  stroke="var(--lab-teal)"
                  strokeWidth={stageFocus.zone === 'left' ? 3 : 1.5}
                />
                <text x="64" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">
                  Vonóskar I.
                </text>
                <text x="64" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  Hegedű, Brácsa
                </text>
                <text x="64" y="94" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  Cselló, Bőgő
                </text>
              </g>

              {/* Center Percussion & Celesta */}
              <g opacity={stageFocus.zone === 'center' ? 1 : 0.45}>
                <rect
                  x="126"
                  y="20"
                  width="108"
                  height="116"
                  rx="10"
                  fill="var(--lab-amber-soft)"
                  stroke="var(--lab-amber)"
                  strokeWidth={stageFocus.zone === 'center' ? 3 : 1.5}
                />
                <text x="180" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">
                  Celesta
                </text>
                <text x="180" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-secondary)">
                  Üstdob &amp; Xilofon
                </text>
                <text x="180" y="90" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
                  Hárfa &amp; Zongora
                </text>
                <text x="180" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--lab-terracotta)">
                  Színpad közepe
                </text>
              </g>

              {/* Right String Orchestra II */}
              <g opacity={stageFocus.zone === 'right' ? 1 : 0.45}>
                <rect
                  x="248"
                  y="24"
                  width="96"
                  height="108"
                  rx="10"
                  fill="var(--lab-emerald-soft)"
                  stroke="var(--lab-emerald)"
                  strokeWidth={stageFocus.zone === 'right' ? 3 : 1.5}
                />
                <text x="296" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">
                  Vonóskar II.
                </text>
                <text x="296" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  Hegedű, Brácsa
                </text>
                <text x="296" y="94" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  Cselló, Bőgő
                </text>
              </g>

              {/* Movable X-Ray Lens circle */}
              <circle
                data-testid="bartok-xray-lens-circle"
                cx={lensX}
                cy="78"
                r="38"
                fill="var(--lab-lens-fill)"
                stroke="var(--lab-teal)"
                strokeWidth="3"
              />
              <circle
                cx={lensX}
                cy="78"
                r="4"
                fill="var(--lab-terracotta)"
              />
            </svg>
          </div>

          <p className="lab-caption-note">
            <strong>{stageFocus.title}:</strong> {stageFocus.detail}
          </p>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="bartok-xray-play-btn"
              className="lab-btn lab-btn--teal"
              onClick={handlePlaySpatial}
            >
              <Play size={16} aria-hidden="true" />
              <span>Hangzó próba (sztereó)</span>
            </button>
            <button
              type="button"
              data-testid="bartok-antiphonal-play-btn"
              aria-pressed={dialogueActive}
              className="lab-btn lab-btn--amber"
              onClick={handlePlayAntiphonalDialogue}
            >
              <ArrowLeftRight size={16} aria-hidden="true" />
              <span>Antifonális párbeszéd (Bal -&gt; Közép -&gt; Jobb)</span>
            </button>
          </div>
        </article>
      </div>

      <footer className="lab-module-card__footer">
        <button
          type="button"
          data-testid="lab-bridge-bartok"
          className="lab-btn lab-btn--bridge"
          onClick={() => onOpenWork('bartok-sz106')}
        >
          <Headphones size={17} aria-hidden="true" />
          <span>Hallgasd meg Bartók Sz. 106-ban!</span>
        </button>
      </footer>
      </>
      )}
    </section>
  );
}
