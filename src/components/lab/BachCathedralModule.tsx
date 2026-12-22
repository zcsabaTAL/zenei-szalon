import { useState } from 'react';
import { CheckCircle2, Headphones, Layers, Play } from 'lucide-react';
import type { LabExperimentId } from '../../data/soundLabContent';
import {
  labAudioEngine,
  type PassacagliaLayerId,
} from '../../services/labAudioEngine';

export interface BachCathedralModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWork: (workId: string) => void;
}

interface LayerDef {
  readonly id: PassacagliaLayerId;
  readonly label: string;
  readonly shortRole: string;
  readonly colorVar: string;
  readonly blocks: readonly { readonly x: number; readonly w: number; readonly h: number }[];
}

const PASSACAGLIA_LAYERS: readonly LayerDef[] = [
  {
    id: 'bass',
    label: 'Basszus téma',
    shortRole: '8 ütemes kőalap (ostinato)',
    colorVar: 'var(--lab-teal)',
    blocks: [
      { x: 0, w: 34, h: 16 },
      { x: 38, w: 34, h: 12 },
      { x: 76, w: 34, h: 16 },
      { x: 114, w: 34, h: 18 },
      { x: 152, w: 34, h: 20 },
      { x: 190, w: 34, h: 22 },
      { x: 228, w: 34, h: 12 },
      { x: 266, w: 34, h: 16 },
    ],
  },
  {
    id: 'counter',
    label: 'Ellendallam',
    shortRole: 'Felső éneklő ív',
    colorVar: 'var(--lab-terracotta)',
    blocks: [
      { x: 4, w: 28, h: 22 },
      { x: 40, w: 30, h: 18 },
      { x: 78, w: 28, h: 15 },
      { x: 116, w: 30, h: 14 },
      { x: 154, w: 30, h: 17 },
      { x: 192, w: 28, h: 20 },
      { x: 230, w: 30, h: 23 },
      { x: 268, w: 28, h: 26 },
    ],
  },
  {
    id: 'harmony',
    label: 'Harmónia',
    shortRole: 'Középső tartóoszlopok',
    colorVar: 'var(--lab-amber)',
    blocks: [
      { x: 0, w: 68, h: 14 },
      { x: 76, w: 68, h: 16 },
      { x: 152, w: 68, h: 18 },
      { x: 228, w: 72, h: 16 },
    ],
  },
  {
    id: 'fugue',
    label: 'Fúga-válasz',
    shortRole: 'Késleltetett téma-visszhang',
    colorVar: 'var(--lab-emerald)',
    blocks: [
      { x: 76, w: 32, h: 19 },
      { x: 114, w: 32, h: 15 },
      { x: 152, w: 32, h: 19 },
      { x: 190, w: 32, h: 22 },
      { x: 228, w: 32, h: 24 },
      { x: 266, w: 34, h: 20 },
    ],
  },
];

const STRETTO_OPTIONS: readonly (4 | 2 | 1)[] = [4, 2, 1];

export function BachCathedralModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWork,
}: BachCathedralModuleProps) {
  const [activeLayers, setActiveLayers] = useState<readonly PassacagliaLayerId[]>([
    'bass',
    'counter',
  ]);
  const [strettoStepIdx, setStrettoStepIdx] = useState<number>(0);

  const strettoOffsetBeats = STRETTO_OPTIONS[strettoStepIdx] ?? 4;
  const exp1Done = completedExperiments.has('bach-layers');
  const exp2Done = completedExperiments.has('bach-stretto');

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

  const handlePlayLayers = () => {
    onBeforePlaySound();
    onCompleteExperiment('bach-layers');
    labAudioEngine.playPassacagliaLayers({
      layers: activeLayers,
      strettoOffsetBeats: 2,
    });
  };

  const handleStrettoChange = (nextIdx: number) => {
    const safeIdx = Math.max(0, Math.min(2, nextIdx));
    setStrettoStepIdx(safeIdx);
    onCompleteExperiment('bach-stretto');
  };

  const handlePlayStretto = () => {
    onBeforePlaySound();
    onCompleteExperiment('bach-stretto');
    labAudioEngine.playPassacagliaLayers({
      layers: ['bass', 'fugue', 'counter'],
      strettoOffsetBeats,
    });
  };

  // Visual stretto coordinates: voices slide closer as offset decreases (4 -> 2 -> 1)
  const shiftPx = strettoOffsetBeats === 4 ? 72 : strettoOffsetBeats === 2 ? 36 : 18;
  const tensionPct = strettoOffsetBeats === 4 ? 32 : strettoOffsetBeats === 2 ? 66 : 96;
  const tensionLabel =
    strettoOffsetBeats === 4
      ? 'Nyugodt párbeszéd (4 ütem távolság)'
      : strettoOffsetBeats === 2
        ? 'Sűrűsödő kergetőzés (2 ütem távolság)'
        : 'Csúcsponti feszültség! (1 ütem stretto)';

  return (
    <section
      id="lab-module-bach"
      data-testid="lab-module-bach"
      className="lab-module-card"
      aria-labelledby="lab-module-bach-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__title-row">
          <span className="lab-module-pill lab-module-pill--teal">
            1. modul · Bach
          </span>
          <h3 id="lab-module-bach-title" className="lab-module-card__title">
            Bach Katedrális-építő
          </h3>
        </div>
        <p className="lab-micro-text">
          Bach úgy építette a <strong>passacagliát</strong>, mint egy gótikus
          katedrálist: alul egy <strong>8 ütemes kőalap (ostinato)</strong>{' '}
          ismétlődik, fölé pedig önálló dallamszólamok emelkednek.
        </p>
      </header>

      <div className="lab-experiments-grid">
        {/* Experiment 1: Ostinato Layer Builder */}
        <article
          data-testid="lab-exp-bach-layers"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Layers size={18} aria-hidden="true" />
              <span>1. kísérlet: Ostinato rétegező</span>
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
            Kapcsold be vagy ki a <strong>4 orgonaszólamot</strong>, és figyeld,
            hogyan épül fel a többszólamú szerkezet a kottasávon!
          </p>

          <div className="lab-toggle-grid" role="group" aria-label="Bach orgonaszólamok">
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
                  <span className="lab-toggle-chip__sub">{layer.shortRole}</span>
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 168"
              className="lab-svg"
              role="img"
              aria-label={`Többszólamú orgona sávdiagram, ${activeLayers.length} aktív réteggel`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="168"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((beat) => (
                <line
                  key={beat}
                  x1={52 + beat * 38}
                  y1="10"
                  x2={52 + beat * 38}
                  y2="156"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              ))}
              {PASSACAGLIA_LAYERS.map((layer, rowIdx) => {
                const isOn = activeLayers.includes(layer.id);
                const yBase = 16 + rowIdx * 36;
                return (
                  <g
                    key={layer.id}
                    opacity={isOn ? 1 : 0.2}
                    data-layer-active={String(isOn)}
                  >
                    <text
                      x="8"
                      y={yBase + 18}
                      fontSize="10"
                      fontWeight="700"
                      fill="var(--text-secondary)"
                    >
                      {layer.id === 'bass'
                        ? 'Bassz.'
                        : layer.id === 'counter'
                          ? 'Ellen.'
                          : layer.id === 'harmony'
                            ? 'Harm.'
                            : 'Fúga'}
                    </text>
                    <rect
                      x="52"
                      y={yBase}
                      width="298"
                      height="28"
                      rx="6"
                      fill="var(--lab-surface-alt)"
                    />
                    {layer.blocks.map((block, bIdx) => (
                      <rect
                        key={bIdx}
                        x={52 + block.x}
                        y={yBase + (28 - block.h) / 2}
                        width={block.w}
                        height={block.h}
                        rx="4"
                        fill={layer.colorVar}
                      />
                    ))}
                  </g>
                );
              })}
            </svg>
          </div>

          <button
            type="button"
            data-testid="bach-layers-play-btn"
            className="lab-btn lab-btn--teal"
            onClick={handlePlayLayers}
          >
            <Play size={16} aria-hidden="true" />
            <span>Megszólaltatás ({activeLayers.length} szólam)</span>
          </button>
        </article>

        {/* Experiment 2: Stretto Slider */}
        <article
          data-testid="lab-exp-bach-stretto"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <span>2. kísérlet: Stretto-csúszka</span>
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
            befejezte volna. Húzd a csúszkát 4-ről 1 ütemre!
          </p>

          <div className="lab-slider-block">
            <label htmlFor="bach-stretto-slider" className="lab-slider-label">
              <span>Belépési távolság:</span>
              <strong className="tabular-nums">{strettoOffsetBeats} ütem</strong>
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
              <text x="10" y="34" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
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
              <text x="82" y="34" fontSize="10" fontWeight="700" fill="var(--lab-on-accent)">
                Téma (Dux)
              </text>

              {/* Voice 2 slides dynamically */}
              <text x="10" y="70" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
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
              <text x="10" y="106" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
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
                Belépés!
              </text>

              {/* Tension gauge bar */}
              <text x="10" y="140" fontSize="10" fontWeight="700" fill="var(--text-primary)">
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

          <button
            type="button"
            data-testid="bach-stretto-play-btn"
            className="lab-btn lab-btn--terracotta"
            onClick={handlePlayStretto}
          >
            <Play size={16} aria-hidden="true" />
            <span>Stretto megszólaltatása</span>
          </button>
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
    </section>
  );
}
