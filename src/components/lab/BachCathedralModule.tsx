import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Layers,
  Play,
  Sparkles,
  Square,
} from 'lucide-react';
import type { LabExperimentId } from '../../data/soundLabContent';
import {
  labAudioEngine,
  type CathedralSpaceId,
  type OrganStopId,
  type PassacagliaCadenceId,
  type PassacagliaLayerId,
  type PassacagliaVariationId,
} from '../../services/labAudioEngine';

import { LabCollapseButton } from './LabCollapseButton';

export interface BachCathedralModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWork: (workId: string) => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

interface LayerDef {
  readonly id: PassacagliaLayerId;
  readonly label: string;
  readonly shortLabel: string;
  readonly shortRole: string;
  readonly colorVar: string;
  readonly blocks: readonly {
    readonly x: number;
    readonly w: number;
    readonly h: number;
  }[];
}

interface OrganStopDef {
  readonly id: OrganStopId;
  readonly footLabel: string;
  readonly label: string;
  readonly role: string;
  readonly colorVar: string;
  readonly leftPipeX: number;
  readonly rightPipeX: number;
  readonly pipeWidth: number;
  readonly activeHeight: number;
}

interface OrganPresetDef {
  readonly id: 'chamber' | 'plenum' | 'tutti';
  readonly label: string;
  readonly stops: readonly OrganStopId[];
  readonly space: CathedralSpaceId;
}

interface SpaceDef {
  readonly id: CathedralSpaceId;
  readonly label: string;
}

interface VariationDef {
  readonly id: PassacagliaVariationId;
  readonly label: string;
}

const OSTINATO_NOTE_LABELS: readonly string[] = [
  'C',
  'G',
  'C',
  'D',
  'Esz',
  'F',
  'G',
  'C',
];

const PASSACAGLIA_LAYERS: readonly LayerDef[] = [
  {
    id: 'bass',
    label: 'Basszus téma',
    shortLabel: 'Bassz.',
    shortRole: '8 ütemes kőalap (ostinato)',
    colorVar: 'var(--lab-teal)',
    blocks: [
      { x: 0, w: 34, h: 10 },
      { x: 38, w: 34, h: 8 },
      { x: 76, w: 34, h: 10 },
      { x: 114, w: 34, h: 11 },
      { x: 152, w: 34, h: 12 },
      { x: 190, w: 34, h: 13 },
      { x: 228, w: 34, h: 8 },
      { x: 266, w: 34, h: 10 },
    ],
  },
  {
    id: 'counter',
    label: 'Ellendallam',
    shortLabel: 'Ellen.',
    shortRole: 'Felső éneklő ív',
    colorVar: 'var(--lab-terracotta)',
    blocks: [
      { x: 2, w: 30, h: 11 },
      { x: 40, w: 30, h: 10 },
      { x: 78, w: 30, h: 9 },
      { x: 116, w: 30, h: 8 },
      { x: 154, w: 30, h: 10 },
      { x: 192, w: 30, h: 11 },
      { x: 230, w: 30, h: 12 },
      { x: 268, w: 30, h: 13 },
    ],
  },
  {
    id: 'harmony',
    label: 'Harmónia',
    shortLabel: 'Harm.',
    shortRole: 'Középső tartóoszlopok',
    colorVar: 'var(--lab-amber)',
    blocks: [
      { x: 0, w: 70, h: 9 },
      { x: 76, w: 70, h: 10 },
      { x: 152, w: 70, h: 11 },
      { x: 228, w: 72, h: 10 },
    ],
  },
  {
    id: 'fugue',
    label: 'Fúga-válasz',
    shortLabel: 'Fúga',
    shortRole: 'Késleltetett téma-visszhang',
    colorVar: 'var(--lab-emerald)',
    blocks: [
      { x: 76, w: 34, h: 10 },
      { x: 114, w: 34, h: 8 },
      { x: 152, w: 34, h: 10 },
      { x: 190, w: 34, h: 11 },
      { x: 228, w: 34, h: 12 },
      { x: 266, w: 34, h: 11 },
    ],
  },
];

const ORGAN_STOPS: readonly OrganStopDef[] = [
  {
    id: 'subbass16',
    footLabel: "16'",
    label: "16' Subbass",
    role: 'Mély pedál-alap',
    colorVar: 'var(--lab-teal)',
    leftPipeX: 130,
    rightPipeX: 278,
    pipeWidth: 12,
    activeHeight: 40,
  },
  {
    id: 'principal8',
    footLabel: "8'",
    label: "8' Principal",
    role: 'Fő orgonahang',
    colorVar: 'var(--accent-brass)',
    leftPipeX: 146,
    rightPipeX: 264,
    pipeWidth: 10,
    activeHeight: 35,
  },
  {
    id: 'flute4',
    footLabel: "4'",
    label: "4' Oktáv",
    role: 'Világos fafuvola',
    colorVar: 'var(--lab-emerald)',
    leftPipeX: 160,
    rightPipeX: 251,
    pipeWidth: 9,
    activeHeight: 30,
  },
  {
    id: 'nazard223',
    footLabel: "2 2/3'",
    label: "2 2/3' Kvint",
    role: 'Barokk felhangszín',
    colorVar: 'var(--lab-amber)',
    leftPipeX: 173,
    rightPipeX: 239,
    pipeWidth: 8,
    activeHeight: 25,
  },
  {
    id: 'mixture',
    footLabel: 'Mixt.',
    label: 'Mixtúra',
    role: 'Csillogó korona',
    colorVar: 'var(--lab-teal-hover)',
    leftPipeX: 185,
    rightPipeX: 228,
    pipeWidth: 7,
    activeHeight: 21,
  },
  {
    id: 'trumpet8',
    footLabel: "8' Tr.",
    label: "8' Trombita",
    role: 'Tüzes nyelvsíp',
    colorVar: 'var(--lab-terracotta)',
    leftPipeX: 196,
    rightPipeX: 215,
    pipeWidth: 9,
    activeHeight: 29,
  },
];

const ORGAN_PRESETS: readonly OrganPresetDef[] = [
  {
    id: 'chamber',
    label: 'Kamarafuvola',
    stops: ['principal8', 'flute4'],
    space: 'chapel',
  },
  {
    id: 'plenum',
    label: 'Barokk Plénum',
    stops: ['subbass16', 'principal8', 'flute4', 'nazard223', 'mixture'],
    space: 'salon',
  },
  {
    id: 'tutti',
    label: 'Dóm Tutti',
    stops: [
      'subbass16',
      'principal8',
      'flute4',
      'nazard223',
      'mixture',
      'trumpet8',
    ],
    space: 'cathedral',
  },
];

const SPACE_OPTIONS: readonly SpaceDef[] = [
  { id: 'chapel', label: 'Kápolna' },
  { id: 'salon', label: 'Koncertterem' },
  { id: 'cathedral', label: 'Utrechti Dóm' },
];

const VARIATION_OPTIONS: readonly VariationDef[] = [
  { id: 'foundation', label: 'Alap' },
  { id: 'flowing', label: 'Folyó nyolcadok' },
  { id: 'virtuoso', label: 'Ünnepi 16-odok' },
];

const STRETTO_OPTIONS: readonly (4 | 2 | 1)[] = [4, 2, 1];

function hasSameStops(
  a: readonly OrganStopId[],
  b: readonly OrganStopId[],
): boolean {
  if (a.length !== b.length) {
    return false;
  }
  const setA = new Set(a);
  return b.every((stop) => setA.has(stop));
}

export function BachCathedralModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWork,
  isCollapsed = false,
  onToggleCollapse,
}: BachCathedralModuleProps) {
  const [activeLayers, setActiveLayers] = useState<
    readonly PassacagliaLayerId[]
  >(['bass', 'counter']);
  const [activeStops, setActiveStops] = useState<readonly OrganStopId[]>([
    'subbass16',
    'principal8',
    'flute4',
    'mixture',
  ]);
  const [space, setSpace] = useState<CathedralSpaceId>('cathedral');
  const [variation, setVariation] =
    useState<PassacagliaVariationId>('foundation');
  const [cadence, setCadence] = useState<PassacagliaCadenceId>('minor');
  const [activeLayerStep, setActiveLayerStep] = useState<number | null>(null);

  const [strettoStepIdx, setStrettoStepIdx] = useState<number>(0);
  const [activeStrettoStep, setActiveStrettoStep] = useState<number | null>(
    null,
  );

  useEffect(() => {
    return () => {
      labAudioEngine.stopAll();
    };
  }, []);

  const strettoOffsetBeats = STRETTO_OPTIONS[strettoStepIdx] ?? 4;
  const exp1Done = completedExperiments.has('bach-layers');
  const exp2Done = completedExperiments.has('bach-stretto');

  const hasBass = activeLayers.includes('bass');
  const hasHarmony = activeLayers.includes('harmony');
  const hasCounter = activeLayers.includes('counter');
  const hasFugue = activeLayers.includes('fugue');
  const isPicardy = cadence === 'picardy';
  const isCadencePlaying = activeLayerStep === 8;

  const toggleLayer = (layerId: PassacagliaLayerId) => {
    const exists = activeLayers.includes(layerId);
    if (exists && activeLayers.length === 1) {
      return;
    }
    const next = exists
      ? activeLayers.filter((item) => item !== layerId)
      : [...activeLayers, layerId];
    setActiveLayers(next);
    onCompleteExperiment('bach-layers');
  };

  const toggleStop = (stopId: OrganStopId) => {
    const exists = activeStops.includes(stopId);
    if (exists && activeStops.length === 1) {
      return;
    }
    const next = exists
      ? activeStops.filter((item) => item !== stopId)
      : [...activeStops, stopId];
    setActiveStops(next);
    onCompleteExperiment('bach-layers');
  };

  const applyPreset = (preset: OrganPresetDef) => {
    setActiveStops(preset.stops);
    setSpace(preset.space);
    onCompleteExperiment('bach-layers');
  };

  const handlePlayLayers = () => {
    onBeforePlaySound();
    onCompleteExperiment('bach-layers');
    setActiveStrettoStep(null);
    labAudioEngine.playPassacagliaLayers({
      layers: activeLayers,
      strettoOffsetBeats: 2,
      stops: activeStops,
      space,
      variation,
      cadence,
      onStepChange: (step) => {
        setActiveLayerStep(step);
      },
    });
  };

  const handleStopAudio = () => {
    labAudioEngine.stopAll();
    setActiveLayerStep(null);
    setActiveStrettoStep(null);
  };

  const handleStrettoChange = (nextIdx: number) => {
    const safeIdx = Math.max(0, Math.min(2, nextIdx));
    setStrettoStepIdx(safeIdx);
    onCompleteExperiment('bach-stretto');
  };

  const handlePlayStretto = () => {
    onBeforePlaySound();
    onCompleteExperiment('bach-stretto');
    setActiveLayerStep(null);
    labAudioEngine.playPassacagliaLayers({
      layers: ['bass', 'fugue', 'counter'],
      strettoOffsetBeats,
      stops: activeStops,
      space,
      onStepChange: (step) => {
        setActiveStrettoStep(step);
      },
    });
  };

  // Visual stretto coordinates: voices slide closer as offset decreases (4 -> 2 -> 1)
  const shiftPx =
    strettoOffsetBeats === 4 ? 72 : strettoOffsetBeats === 2 ? 36 : 18;
  const totalStrettoBeats = Math.max(8, strettoOffsetBeats * 2 + 8);
  const strettoPlayheadX =
    activeStrettoStep !== null
      ? Math.min(346, 72 + (activeStrettoStep / totalStrettoBeats) * 270)
      : null;
  const tensionPct =
    strettoOffsetBeats === 4 ? 32 : strettoOffsetBeats === 2 ? 66 : 96;
  const tensionLabel =
    strettoOffsetBeats === 4
      ? 'Nyugodt párbeszéd (4 ütem távolság)'
      : strettoOffsetBeats === 2
        ? 'Sűrűsödő kergetőzés (2 ütem távolság)'
        : 'Csúcsponti feszültség! (1 ütem stretto)';

  const activeSpaceLabel =
    SPACE_OPTIONS.find((item) => item.id === space)?.label ?? 'Utrechti Dóm';

  const bachCompletedCount = Number(exp1Done) + Number(exp2Done);

  return (
    <section
      id="lab-module-bach"
      data-testid="lab-module-bach"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-bach-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--teal">
              1. modul · Bach
            </span>
            <h3 id="lab-module-bach-title" className="lab-module-card__title">
              Bach Katedrális-építő
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-bach"
              moduleTitle="Bach Katedrális-építő"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={bachCompletedCount}
              totalCount={2}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Bach úgy építette a <strong>passacagliát</strong>, mint egy gótikus
            katedrálist: alul egy <strong>8 ütemes kőalap (ostinato)</strong>{' '}
            ismétlődik, fölé pedig önálló dallamszólamok és csillogó
            orgonaregiszterek emelkednek.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <>
      <div className="lab-experiments-grid">
        {/* Experiment 1: Cathedral & Baroque Organ Builder 2.0 */}
        <article
          data-testid="lab-exp-bach-layers"
          className="lab-experiment-box lab-experiment-box--wide"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Layers size={18} aria-hidden="true" />
              <span>1. kísérlet: Katedrális- és orgonaépítő</span>
            </h4>
            {exp1Done && (
              <span
                data-testid="lab-done-bach-layers"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Kapcsold be a <strong>4 polifonikus szólamot</strong>, húzd ki a{' '}
            <strong>barokk orgonaregisztereket</strong>, válassz akusztikus
            teret, és figyeld, hogyan épül fel a katedrális!
          </p>

          {/* Step 1: 4 Polyphonic Voices */}
          <div
            className="lab-toggle-grid"
            role="group"
            aria-label="Bach orgonaszólamok"
          >
            {PASSACAGLIA_LAYERS.map((layer) => {
              const isOn = activeLayers.includes(layer.id);
              return (
                <button
                  key={layer.id}
                  type="button"
                  data-testid={`bach-layer-toggle-${layer.id}`}
                  aria-pressed={isOn}
                  className={`lab-toggle-chip${isOn ? ' lab-toggle-chip--active' : ''}`}
                  onClick={() => toggleLayer(layer.id)}
                >
                  <span className="lab-toggle-chip__title">{layer.label}</span>
                  <span className="lab-toggle-chip__sub">
                    {layer.shortRole}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step 2: Baroque Organ Stop Console + Presets */}
          <div
            data-testid="bach-organ-stops"
            className="lab-organ-console"
            aria-label="Barokk orgonaregiszter-pult"
          >
            <div className="lab-organ-console__header">
              <span className="lab-organ-console__label">
                Barokk orgonaregiszterek ({activeStops.length} / 6 kihúzva)
              </span>
              <div
                className="lab-preset-row"
                role="group"
                aria-label="Gyors orgonaregisztrációk"
              >
                {ORGAN_PRESETS.map((preset) => {
                  const isActivePreset =
                    hasSameStops(activeStops, preset.stops) &&
                    space === preset.space;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-testid={`bach-preset-${preset.id}`}
                      aria-pressed={isActivePreset}
                      className={`lab-preset-btn${isActivePreset ? ' lab-preset-btn--active' : ''}`}
                      onClick={() => applyPreset(preset)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="lab-organ-stops-grid"
              role="group"
              aria-label="Orgonasíp regiszterek"
            >
              {ORGAN_STOPS.map((stop) => {
                const isOn = activeStops.includes(stop.id);
                return (
                  <button
                    key={stop.id}
                    type="button"
                    data-testid={`bach-stop-${stop.id}`}
                    aria-pressed={isOn}
                    className={`lab-organ-stop-btn${isOn ? ' lab-organ-stop-btn--active' : ''}`}
                    onClick={() => toggleStop(stop.id)}
                  >
                    <span
                      className="lab-organ-stop-btn__knob"
                      aria-hidden="true"
                    >
                      {stop.footLabel}
                    </span>
                    <span className="lab-organ-stop-btn__name">
                      {stop.label}
                    </span>
                    <span className="lab-organ-stop-btn__role">
                      {stop.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Variation Density, Acoustic Space, and Baroque Cadence */}
          <div className="lab-bach-controls-row">
            <div className="lab-bach-control-group">
              <span className="lab-organ-console__label">
                Variáció-sűrűség
              </span>
              <div
                className="lab-preset-row"
                role="group"
                aria-label="Variáció sűrűsége"
              >
                {VARIATION_OPTIONS.map((opt) => {
                  const isOn = variation === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`bach-variation-${opt.id}`}
                      aria-pressed={isOn}
                      className={`lab-preset-btn${isOn ? ' lab-preset-btn--active' : ''}`}
                      onClick={() => {
                        setVariation(opt.id);
                        onCompleteExperiment('bach-layers');
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lab-bach-control-group">
              <span className="lab-organ-console__label">Akusztikus tér</span>
              <div
                className="lab-preset-row"
                role="group"
                aria-label="Akusztikus tér választó"
              >
                {SPACE_OPTIONS.map((opt) => {
                  const isOn = space === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`bach-space-${opt.id}`}
                      aria-pressed={isOn}
                      className={`lab-preset-btn${isOn ? ' lab-preset-btn--active' : ''}`}
                      onClick={() => {
                        setSpace(opt.id);
                        onCompleteExperiment('bach-layers');
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lab-bach-control-group">
              <span className="lab-organ-console__label">
                Barokk csúcspont (zárlat)
              </span>
              <button
                type="button"
                data-testid="bach-cadence-toggle"
                aria-pressed={isPicardy}
                className={`lab-cadence-btn${isPicardy ? ' lab-cadence-btn--picardy' : ''}`}
                onClick={() => {
                  setCadence((prev) =>
                    prev === 'minor' ? 'picardy' : 'minor',
                  );
                  onCompleteExperiment('bach-layers');
                }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {isPicardy
                    ? 'Nápolyi szext + Picardiai C-dúr!'
                    : 'c-moll zárlat'}
                </span>
              </button>
            </div>
          </div>

          {/* Live Gothic Cathedral + Pipe Organ + 8-Beat Score SVG */}
          <div className="lab-svg-stage">
            <svg
              data-testid="bach-cathedral-svg"
              viewBox="0 0 420 230"
              className="lab-svg"
              role="img"
              aria-label={`Dinamikus gótikus katedrális és orgonasíp ábra, ${activeLayers.length} aktív szólammal, ${activeStops.length} orgonaregiszterrel, ${activeSpaceLabel} akusztikában`}
            >
              <rect
                x="0"
                y="0"
                width="420"
                height="230"
                rx="12"
                fill="var(--lab-svg-bg)"
              />

              {/* Picardy golden sunlit glow behind rose window and vaults */}
              <g
                data-testid="bach-picardy-glow"
                data-active={String(isPicardy)}
                opacity={isPicardy ? (isCadencePlaying ? 0.42 : 0.18) : 0}
              >
                <circle cx="210" cy="48" r="64" fill="var(--lab-amber)" />
                <circle cx="210" cy="48" r="38" fill="var(--accent-brass)" />
              </g>

              {/* Subtle gothic nave backdrop */}
              <line
                x1="18"
                y1="122"
                x2="402"
                y2="122"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1.5"
              />

              {/* Architecture Layer 1: Bass -> Stone Crypt & Foundation Arches */}
              <g
                data-testid="bach-arch-bass"
                data-layer-active={String(hasBass)}
                opacity={hasBass ? 1 : 0.16}
              >
                <rect
                  x="26"
                  y="105"
                  width="368"
                  height="17"
                  rx="3"
                  fill="var(--lab-surface-alt)"
                  stroke="var(--lab-teal)"
                  strokeWidth="1.5"
                />
                {[42, 108, 174, 240, 306].map((archX) => (
                  <path
                    key={archX}
                    d={`M ${archX} 122 L ${archX} 113 Q ${archX + 24} 104 ${archX + 48} 113 L ${archX + 48} 122 Z`}
                    fill="var(--lab-teal)"
                    opacity="0.72"
                  />
                ))}
              </g>

              {/* Architecture Layer 2: Harmony -> Tall Ribbed Gothic Columns */}
              <g
                data-testid="bach-arch-harmony"
                data-layer-active={String(hasHarmony)}
                opacity={hasHarmony ? 1 : 0.16}
              >
                {[40, 92, 314, 366].map((colX) => (
                  <g key={colX}>
                    <rect
                      x={colX}
                      y="44"
                      width="14"
                      height="61"
                      rx="2"
                      fill="var(--lab-amber)"
                      opacity="0.88"
                    />
                    <line
                      x1={colX + 4}
                      y1="47"
                      x2={colX + 4}
                      y2="102"
                      stroke="var(--lab-svg-bg)"
                      strokeWidth="1.2"
                      opacity="0.55"
                    />
                    <line
                      x1={colX + 10}
                      y1="47"
                      x2={colX + 10}
                      y2="102"
                      stroke="var(--lab-svg-bg)"
                      strokeWidth="1.2"
                      opacity="0.55"
                    />
                    <rect
                      x={colX - 3}
                      y="41"
                      width="20"
                      height="4"
                      rx="1.5"
                      fill="var(--accent-brass)"
                    />
                  </g>
                ))}
              </g>

              {/* Architecture Layer 3: Counter -> Pointed Vaulted Arches & Triforium Gallery */}
              <g
                data-testid="bach-arch-counter"
                data-layer-active={String(hasCounter)}
                opacity={hasCounter ? 1 : 0.16}
              >
                {/* Left and right side pointed arches */}
                <path
                  d="M 47 44 Q 60 22 73 16 Q 86 22 99 44"
                  fill="none"
                  stroke="var(--lab-terracotta)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 321 44 Q 334 22 347 16 Q 360 22 373 44"
                  fill="none"
                  stroke="var(--lab-terracotta)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Grand central gothic vault */}
                <path
                  d="M 99 44 Q 150 10 210 7 Q 270 10 321 44"
                  fill="none"
                  stroke={
                    isPicardy ? 'var(--lab-amber)' : 'var(--lab-terracotta)'
                  }
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Triforium gallery arches */}
                {[55, 73, 329, 347].map((gx) => (
                  <path
                    key={gx}
                    d={`M ${gx} 64 L ${gx} 54 Q ${gx + 6} 47 ${gx + 12} 54 L ${gx + 12} 64`}
                    fill="none"
                    stroke="var(--lab-terracotta)"
                    strokeWidth="1.6"
                  />
                ))}
              </g>

              {/* Architecture Layer 4: Fugue -> Stained-Glass Rose Window & Twin Spires */}
              <g
                data-testid="bach-arch-fugue"
                data-layer-active={String(hasFugue)}
                opacity={hasFugue ? 1 : 0.16}
              >
                {/* Twin gothic spire pinnacles */}
                <polygon
                  points="38,41 47,10 56,41"
                  fill="var(--lab-emerald)"
                  opacity="0.88"
                />
                <polygon
                  points="364,41 373,10 382,41"
                  fill="var(--lab-emerald)"
                  opacity="0.88"
                />
                <line
                  x1="47"
                  y1="4"
                  x2="47"
                  y2="12"
                  stroke="var(--accent-brass)"
                  strokeWidth="1.8"
                />
                <line
                  x1="373"
                  y1="4"
                  x2="373"
                  y2="12"
                  stroke="var(--accent-brass)"
                  strokeWidth="1.8"
                />
                {/* Rose window */}
                <circle
                  cx="210"
                  cy="38"
                  r="20"
                  fill="var(--lab-surface-alt)"
                  stroke={
                    isPicardy ? 'var(--lab-amber)' : 'var(--lab-emerald)'
                  }
                  strokeWidth="2.4"
                />
                <circle
                  cx="210"
                  cy="38"
                  r="13"
                  fill={
                    isPicardy
                      ? 'var(--lab-amber)'
                      : 'var(--lab-emerald-soft)'
                  }
                  opacity={isPicardy ? 0.85 : 1}
                />
                {[0, 45, 90, 135].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const dx = Math.cos(rad) * 19;
                  const dy = Math.sin(rad) * 19;
                  return (
                    <line
                      key={angle}
                      x1={210 - dx}
                      y1={38 - dy}
                      x2={210 + dx}
                      y2={38 + dy}
                      stroke={
                        isPicardy ? 'var(--lab-svg-bg)' : 'var(--accent-brass)'
                      }
                      strokeWidth="1.4"
                    />
                  );
                })}
                <circle cx="210" cy="38" r="5" fill="var(--accent-brass)" />
              </g>

              {/* Central Baroque Pipe Organ Array: 6 symmetric pipe ranks */}
              <g aria-label="Orgonasíp-sorok">
                <rect
                  x="124"
                  y="98"
                  width="172"
                  height="7"
                  rx="2"
                  fill="var(--border-strong)"
                />
                {ORGAN_STOPS.map((stop) => {
                  const isStopOn = activeStops.includes(stop.id);
                  const h = isStopOn ? stop.activeHeight : 10;
                  const yTop = 98 - h;
                  return (
                    <g
                      key={stop.id}
                      data-testid={`bach-pipe-rank-${stop.id}`}
                      data-stop-active={String(isStopOn)}
                      opacity={isStopOn ? 1 : 0.22}
                    >
                      <rect
                        x={stop.leftPipeX}
                        y={yTop}
                        width={stop.pipeWidth}
                        height={h}
                        rx="2"
                        fill={stop.colorVar}
                      />
                      <rect
                        x={stop.rightPipeX}
                        y={yTop}
                        width={stop.pipeWidth}
                        height={h}
                        rx="2"
                        fill={stop.colorVar}
                      />
                      {isStopOn && (
                        <>
                          <line
                            x1={stop.leftPipeX + 2}
                            y1={yTop + 4}
                            x2={stop.leftPipeX + stop.pipeWidth - 2}
                            y2={yTop + 4}
                            stroke="var(--lab-svg-bg)"
                            strokeWidth="1.2"
                          />
                          <line
                            x1={stop.rightPipeX + 2}
                            y1={yTop + 4}
                            x2={stop.rightPipeX + stop.pipeWidth - 2}
                            y2={yTop + 4}
                            stroke="var(--lab-svg-bg)"
                            strokeWidth="1.2"
                          />
                        </>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Divider between Cathedral Facade and 8-Beat Score Grid */}
              <line
                x1="12"
                y1="128"
                x2="408"
                y2="128"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1"
              />

              {/* Ostinato 8-beat pitch labels + Cadence label */}
              {OSTINATO_NOTE_LABELS.map((note, beat) => (
                <g key={`${note}-${beat}`}>
                  <line
                    x1={54 + beat * 38}
                    y1="134"
                    x2={54 + beat * 38}
                    y2="222"
                    stroke="var(--lab-svg-grid)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={71 + beat * 38}
                    y="144"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={
                      activeLayerStep === beat
                        ? 'var(--lab-teal)'
                        : 'var(--text-muted)'
                    }
                  >
                    {note}
                  </text>
                </g>
              ))}
              <text
                x="385"
                y="144"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={
                  isPicardy ? 'var(--lab-amber)' : 'var(--text-secondary)'
                }
              >
                {isPicardy ? 'C-dúr!' : 'c-moll'}
              </text>

              {/* Live beat / cadence playhead highlight */}
              {activeLayerStep !== null && (
                <rect
                  data-testid="bach-playhead"
                  x={
                    activeLayerStep < 8
                      ? 53 + activeLayerStep * 38
                      : 361
                  }
                  y="133"
                  width={activeLayerStep < 8 ? 36 : 48}
                  height="90"
                  rx="6"
                  fill={
                    activeLayerStep === 8 && isPicardy
                      ? 'var(--lab-amber-soft)'
                      : 'var(--lab-teal-soft)'
                  }
                  stroke={
                    activeLayerStep === 8 && isPicardy
                      ? 'var(--lab-amber)'
                      : 'var(--lab-teal)'
                  }
                  strokeWidth="1.5"
                />
              )}

              {/* 4-Voice Passacaglia Score Rows */}
              {PASSACAGLIA_LAYERS.map((layer, rowIdx) => {
                const isOn = activeLayers.includes(layer.id);
                const yBase = 150 + rowIdx * 18;
                return (
                  <g
                    key={layer.id}
                    opacity={isOn ? 1 : 0.2}
                    data-layer-active={String(isOn)}
                  >
                    <text
                      x="10"
                      y={yBase + 11}
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--text-secondary)"
                    >
                      {layer.shortLabel}
                    </text>
                    <rect
                      x="54"
                      y={yBase}
                      width="302"
                      height="15"
                      rx="4"
                      fill="var(--lab-surface-alt)"
                    />
                    {layer.id === 'counter' && variation === 'flowing'
                      ? layer.blocks.map((block, bIdx) => (
                          <g key={bIdx}>
                            <rect
                              x={54 + block.x}
                              y={yBase + (15 - block.h) / 2}
                              width={14}
                              height={block.h}
                              rx="3"
                              fill={layer.colorVar}
                            />
                            <rect
                              x={54 + block.x + 16}
                              y={yBase + (15 - Math.max(6, block.h - 2)) / 2}
                              width={14}
                              height={Math.max(6, block.h - 2)}
                              rx="3"
                              fill={layer.colorVar}
                              opacity="0.8"
                            />
                          </g>
                        ))
                      : layer.id === 'counter' && variation === 'virtuoso'
                        ? layer.blocks.map((block, bIdx) => (
                            <g key={bIdx}>
                              {[0, 1, 2, 3].map((sub) => (
                                <rect
                                  key={sub}
                                  x={54 + block.x + sub * 7.8}
                                  y={
                                    yBase +
                                    (15 - Math.max(5, block.h - (sub % 2) * 3)) /
                                      2
                                  }
                                  width={6.2}
                                  height={Math.max(5, block.h - (sub % 2) * 3)}
                                  rx="2"
                                  fill={layer.colorVar}
                                />
                              ))}
                            </g>
                          ))
                        : layer.blocks.map((block, bIdx) => (
                            <rect
                              key={bIdx}
                              x={54 + block.x}
                              y={yBase + (15 - block.h) / 2}
                              width={block.w}
                              height={block.h}
                              rx="3"
                              fill={layer.colorVar}
                            />
                          ))}
                  </g>
                );
              })}

              {/* Cadence pillar column on the right */}
              <g aria-label="Zárlat akkord">
                <rect
                  x="363"
                  y="150"
                  width="44"
                  height="69"
                  rx="6"
                  fill={
                    isPicardy
                      ? 'var(--lab-amber-soft)'
                      : 'var(--lab-surface-alt)'
                  }
                  stroke={
                    isPicardy ? 'var(--lab-amber)' : 'var(--border-strong)'
                  }
                  strokeWidth="1.4"
                />
                {isPicardy ? (
                  <>
                    <rect
                      x="368"
                      y="158"
                      width="14"
                      height="52"
                      rx="3"
                      fill="var(--lab-terracotta)"
                    />
                    <rect
                      x="386"
                      y="155"
                      width="16"
                      height="58"
                      rx="3"
                      fill="var(--lab-amber)"
                    />
                  </>
                ) : (
                  <rect
                    x="372"
                    y="158"
                    width="26"
                    height="53"
                    rx="4"
                    fill="var(--lab-teal)"
                  />
                )}
              </g>
            </svg>
          </div>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="bach-layers-play-btn"
              className="lab-btn lab-btn--teal"
              onClick={handlePlayLayers}
            >
              <Play size={16} aria-hidden="true" />
              <span>
                Megszólaltatás ({activeLayers.length} szólam ·{' '}
                {activeStops.length} regiszter)
              </span>
            </button>

            <button
              type="button"
              data-testid="bach-layers-stop-btn"
              className="lab-btn lab-btn--stop"
              onClick={handleStopAudio}
            >
              <Square size={15} aria-hidden="true" />
              <span>Leállítás</span>
            </button>
          </div>
        </article>

        {/* Experiment 2: Fugue Stretto Slider */}
        <article
          data-testid="lab-exp-bach-stretto"
          className="lab-experiment-box lab-experiment-box--wide"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <span>2. kísérlet: Fúga Stretto-csúszka</span>
            </h4>
            {exp2Done && (
              <span
                data-testid="lab-done-bach-stretto"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            A <strong>stretto</strong> olyan, mint egy izgalmas fogócska: a
            következő szólam már azelőtt belép a témával, hogy az előző
            befejezte volna. A fent kiválasztott{' '}
            <strong>
              {activeStops.length} orgonaregiszterrel ({activeSpaceLabel})
            </strong>{' '}
            szólal meg!
          </p>

          <div className="lab-slider-block">
            <label htmlFor="bach-stretto-slider" className="lab-slider-label">
              <span>Belépési távolság:</span>
              <strong className="tabular-nums">
                {strettoOffsetBeats} ütem
              </strong>
            </label>
            <input
              id="bach-stretto-slider"
              data-testid="bach-stretto-slider"
              type="range"
              min={0}
              max={2}
              step={1}
              value={strettoStepIdx}
              className="lab-range"
              aria-label="Stretto belépési távolság (4, 2 vagy 1 ütem)"
              onChange={(event) =>
                handleStrettoChange(Number(event.target.value))
              }
            />
            <div className="lab-slider-ticks">
              <span>4 ütem (tágas)</span>
              <span>2 ütem (sűrű)</span>
              <span>1 ütem (stretto!)</span>
            </div>
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 154"
              className="lab-svg"
              role="img"
              aria-label={`Fúga stretto ábra ${strettoOffsetBeats} ütem belépési különbséggel`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="154"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {/* Voice 1 */}
              <text
                x="10"
                y="34"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                1. szólam
              </text>
              <rect
                x="72"
                y="18"
                width="136"
                height="24"
                rx="6"
                fill="var(--lab-teal)"
              />
              <text
                x="82"
                y="34"
                fontSize="10"
                fontWeight="700"
                fill="var(--lab-on-accent)"
              >
                Téma (Dux)
              </text>

              {/* Voice 2 slides dynamically */}
              <text
                x="10"
                y="70"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                2. szólam
              </text>
              <rect
                data-testid="bach-stretto-voice2"
                x={72 + shiftPx}
                y="54"
                width="136"
                height="24"
                rx="6"
                fill="var(--lab-terracotta)"
              />
              <text
                x={82 + shiftPx}
                y="70"
                fontSize="10"
                fontWeight="700"
                fill="var(--lab-on-accent)"
              >
                Válasz (Comes)
              </text>

              {/* Voice 3 slides twice as much */}
              <text
                x="10"
                y="106"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                3. szólam
              </text>
              <rect
                x={72 + shiftPx * 2}
                y="90"
                width="136"
                height="24"
                rx="6"
                fill="var(--lab-amber)"
              />
              <text
                x={82 + shiftPx * 2}
                y="106"
                fontSize="10"
                fontWeight="700"
                fill="var(--lab-on-accent)"
              >
                3. belépés!
              </text>

              {/* Live animated vertical playhead during Stretto playback */}
              {strettoPlayheadX !== null && (
                <line
                  data-testid="bach-stretto-playhead"
                  x1={strettoPlayheadX}
                  y1="12"
                  x2={strettoPlayheadX}
                  y2="120"
                  stroke="var(--accent-brass)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}

              {/* Tension gauge bar */}
              <text
                x="10"
                y="140"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                Feszültség: {tensionLabel}
              </text>
              <rect
                x="252"
                y="129"
                width="96"
                height="14"
                rx="7"
                fill="var(--lab-surface-alt)"
              />
              <rect
                x="252"
                y="129"
                width={(96 * tensionPct) / 100}
                height="14"
                rx="7"
                fill={
                  strettoOffsetBeats === 1
                    ? 'var(--lab-terracotta)'
                    : 'var(--lab-teal)'
                }
              />
            </svg>
          </div>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="bach-stretto-play-btn"
              className="lab-btn lab-btn--terracotta"
              onClick={handlePlayStretto}
            >
              <Play size={16} aria-hidden="true" />
              <span>Stretto megszólaltatása</span>
            </button>

            <button
              type="button"
              className="lab-btn lab-btn--stop"
              onClick={handleStopAudio}
            >
              <Square size={15} aria-hidden="true" />
              <span>Leállítás</span>
            </button>
          </div>
        </article>
      </div>

      <footer className="lab-module-card__footer">
        <button
          type="button"
          data-testid="lab-bridge-bach"
          className="lab-btn lab-btn--bridge"
          onClick={() => onOpenWork('bach-bwv582')}
        >
          <Headphones size={17} aria-hidden="true" />
          <span>Hallgasd meg az igazi Bach-orgonán!</span>
        </button>
      </footer>
      </>
      )}
    </section>
  );
}
