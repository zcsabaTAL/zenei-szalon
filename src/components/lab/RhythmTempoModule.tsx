import { useState } from 'react';
import { CheckCircle2, Clock, Disc3, Headphones, Play } from 'lucide-react';
import type { LabExperimentId } from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';

import { LabCollapseButton } from './LabCollapseButton';

export interface RhythmTempoModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenMahlerAdagietto: () => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

function formatDurationMinutes(minutes: number): string {
  const totalSec = Math.round(minutes * 60);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function getAdagiettoMood(minutes: number): string {
  if (minutes < 9.2) {
    return 'Áramló, intim szerelmi vallomás (Mahler / Mengelberg tempó)';
  }
  if (minutes <= 11.2) {
    return 'Elmélyült, lélegző líra (Rattle és Orozco-Estrada világa)';
  }
  return 'Lassú, tágas rekviem-meditáció (Halál Velencében hangulat)';
}

// 6 points arranged on a circle of radius 58 around (100, 82)
const WHEEL_POINTS = [0, 1, 2, 3, 4, 5].map((index) => {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / 6;
  return {
    beat: index + 1,
    x: Math.round((100 + 58 * Math.cos(angle)) * 10) / 10,
    y: Math.round((82 + 58 * Math.sin(angle)) * 10) / 10,
  };
});

export function RhythmTempoModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenMahlerAdagietto,
  isCollapsed = false,
  onToggleCollapse,
}: RhythmTempoModuleProps) {
  const [durationMin, setDurationMin] = useState<number>(9.55);
  const [hemiolaEnabled, setHemiolaEnabled] = useState<boolean>(false);

  const exp3Done = completedExperiments.has('mahler-tempo');
  const exp4Done = completedExperiments.has('brahms-hemiola');

  const handleTempoChange = (nextMin: number) => {
    setDurationMin(Math.max(7, Math.min(14, nextMin)));
    onCompleteExperiment('mahler-tempo');
  };

  const handlePlayAdagietto = () => {
    onBeforePlaySound();
    onCompleteExperiment('mahler-tempo');
    labAudioEngine.playAdagiettoMotif(durationMin);
  };

  const handleSetHemiola = (enabled: boolean) => {
    setHemiolaEnabled(enabled);
    onCompleteExperiment('brahms-hemiola');
  };

  const handlePlayHemiola = () => {
    onBeforePlaySound();
    onCompleteExperiment('brahms-hemiola');
    labAudioEngine.playHemiolaPattern(hemiolaEnabled);
  };

  // Dynamic SVG wave stretch: faster (7 min) = tighter ripples, slower (14 min) = long broad arch
  const norm = (durationMin - 7) / 7; // 0..1
  const archSpanX = 150 + norm * 165;
  const archHeight = 32 + norm * 28;
  const wavePath = `M 20 105 Q ${20 + archSpanX * 0.25} ${105 - archHeight}, ${20 + archSpanX * 0.5} ${105 - archHeight * 0.85} T ${20 + archSpanX} 105`;
  const pulseCount = Math.round(12 - norm * 6);
  const bpmEstimate = Math.round(62 - norm * 28);

  const accentBeats = hemiolaEnabled ? new Set([1, 3, 5]) : new Set([1, 4]);

  const rhythmCompletedCount = Number(exp3Done) + Number(exp4Done);

  return (
    <section
      id="lab-module-rhythm"
      data-testid="lab-module-rhythm"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-rhythm-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--amber">
              2. modul · Mahler &amp; Brahms
            </span>
            <h3 id="lab-module-rhythm-title" className="lab-module-card__title">
              Idő- és Ritmus-gép
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-rhythm"
              moduleTitle="Idő- és Ritmus-gép"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={rhythmCompletedCount}
              totalCount={2}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            A zene anyaga maga az <strong>idő</strong>: egyetlen karmesteri
            tempódöntés vagy eltolt hangsúly képes ugyanabból a kottából teljesen
            más történetet varázsolni.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <>
      <div className="lab-experiments-grid">
        {/* Experiment 3: Adagietto Conductor Slider */}
        <article
          data-testid="lab-exp-mahler-tempo"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Clock size={18} aria-hidden="true" />
              <span>3. kísérlet: Adagietto Karmester-csúszka</span>
            </h4>
            {exp3Done && (
              <span
                data-testid="lab-done-mahler-tempo"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Állj a karmesteri pultra! Húzd a csúszkát <strong>7 és 14 perc</strong>{' '}
            között, és figyeld, hogyan nyúlik meg Mahler híres vonós dallamíve.
          </p>

          <div className="lab-preset-row">
            <button
              type="button"
              data-testid="mahler-preset-rattle"
              className="lab-preset-btn"
              onClick={() => handleTempoChange(9.55)}
            >
              Rattle 9:33
            </button>
            <button
              type="button"
              data-testid="mahler-preset-orozco"
              className="lab-preset-btn"
              onClick={() => handleTempoChange(10.57)}
            >
              Orozco-Estrada 10:34
            </button>
          </div>

          <div className="lab-slider-block">
            <label htmlFor="mahler-tempo-slider" className="lab-slider-label">
              <span>Tétel hossza:</span>
              <strong data-testid="mahler-tempo-readout" className="tabular-nums">
                {formatDurationMinutes(durationMin)} (~{bpmEstimate} BPM)
              </strong>
            </label>
            <input
              id="mahler-tempo-slider"
              data-testid="mahler-tempo-slider"
              type="range"
              min={7}
              max={14}
              step={0.1}
              value={durationMin}
              className="lab-range"
              aria-label="Mahler Adagietto időtartama percben"
              onChange={(event) =>
                handleTempoChange(Number(event.target.value))
              }
            />
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 156"
              className="lab-svg"
              role="img"
              aria-label={`Mahler Adagietto dallamív ${formatDurationMinutes(durationMin)} tempón`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="156"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {/* Pulse markers along baseline */}
              {Array.from({ length: pulseCount }).map((_, idx) => {
                const cx = 24 + idx * (312 / Math.max(1, pulseCount - 1));
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy="118"
                    r="4"
                    fill="var(--lab-amber)"
                    opacity="0.7"
                  />
                );
              })}
              <line
                x1="20"
                y1="105"
                x2="340"
                y2="105"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1.5"
              />
              <path
                data-testid="mahler-tempo-wave"
                d={wavePath}
                fill="none"
                stroke="var(--lab-teal)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle
                cx={20 + archSpanX}
                cy="105"
                r="6"
                fill="var(--lab-terracotta)"
              />
              <text
                x="18"
                y="24"
                fontSize="11"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                {getAdagiettoMood(durationMin)}
              </text>
              <text
                x="18"
                y="144"
                fontSize="10"
                fontWeight="600"
                fill="var(--text-secondary)"
              >
                Szívverés-pulzus: {pulseCount} ütés / szakasz
              </text>
            </svg>
          </div>

          <button
            type="button"
            data-testid="mahler-tempo-play-btn"
            className="lab-btn lab-btn--teal"
            onClick={handlePlayAdagietto}
          >
            <Play size={16} aria-hidden="true" />
            <span>Előnézet hallgatása ({formatDurationMinutes(durationMin)})</span>
          </button>
        </article>

        {/* Experiment 4: Brahms Hemiola Rhythm Wheel */}
        <article
          data-testid="lab-exp-brahms-hemiola"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Disc3 size={18} aria-hidden="true" />
              <span>4. kísérlet: Hemiola ritmus-kerék</span>
            </h4>
            {exp4Done && (
              <span
                data-testid="lab-done-brahms-hemiola"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            A <strong>hemiola</strong> olyan, mint egy optikai illúzió a
            fülednek: ugyanazt a <strong>6 ütést</strong> Brahms egyszer{' '}
            <strong>3+3</strong> keringőként, máskor <strong>2+2+2</strong>{' '}
            lépésként hangsúlyozza!
          </p>

          <div
            className="lab-segmented"
            role="group"
            aria-label="Ritmuscsoportosítás váltó"
          >
            <button
              type="button"
              data-testid="hemiola-mode-normal"
              aria-pressed={!hemiolaEnabled}
              className={`lab-seg-btn${!hemiolaEnabled ? ' lab-seg-btn--active' : ''}`}
              onClick={() => handleSetHemiola(false)}
            >
              Normál 3/4 (3+3)
            </button>
            <button
              type="button"
              data-testid="hemiola-mode-hemiola"
              aria-pressed={hemiolaEnabled}
              className={`lab-seg-btn${hemiolaEnabled ? ' lab-seg-btn--active' : ''}`}
              onClick={() => handleSetHemiola(true)}
            >
              Hemiola (2+2+2)
            </button>
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 164"
              className="lab-svg"
              role="img"
              aria-label={
                hemiolaEnabled
                  ? 'Hemiola 6 pontos ritmuskerék 2+2+2 hangsúllyal'
                  : 'Normál 6 pontos ritmuskerék 3+3 hangsúllyal'
              }
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="164"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {/* Outer ring */}
              <circle
                cx="100"
                cy="82"
                r="58"
                fill="none"
                stroke="var(--lab-svg-grid)"
                strokeWidth="2"
              />

              {/* Dynamic accent geometry */}
              {!hemiolaEnabled ? (
                <g data-testid="hemiola-svg-normal">
                  <polygon
                    points={`${WHEEL_POINTS[0]!.x},${WHEEL_POINTS[0]!.y} ${WHEEL_POINTS[1]!.x},${WHEEL_POINTS[1]!.y} ${WHEEL_POINTS[2]!.x},${WHEEL_POINTS[2]!.y}`}
                    fill="var(--lab-teal-soft)"
                    stroke="var(--lab-teal)"
                    strokeWidth="2.5"
                  />
                  <polygon
                    points={`${WHEEL_POINTS[3]!.x},${WHEEL_POINTS[3]!.y} ${WHEEL_POINTS[4]!.x},${WHEEL_POINTS[4]!.y} ${WHEEL_POINTS[5]!.x},${WHEEL_POINTS[5]!.y}`}
                    fill="var(--lab-amber-soft)"
                    stroke="var(--lab-amber)"
                    strokeWidth="2.5"
                  />
                </g>
              ) : (
                <g data-testid="hemiola-svg-active">
                  <line
                    x1={WHEEL_POINTS[0]!.x}
                    y1={WHEEL_POINTS[0]!.y}
                    x2={WHEEL_POINTS[1]!.x}
                    y2={WHEEL_POINTS[1]!.y}
                    stroke="var(--lab-terracotta)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={WHEEL_POINTS[2]!.x}
                    y1={WHEEL_POINTS[2]!.y}
                    x2={WHEEL_POINTS[3]!.x}
                    y2={WHEEL_POINTS[3]!.y}
                    stroke="var(--lab-amber)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={WHEEL_POINTS[4]!.x}
                    y1={WHEEL_POINTS[4]!.y}
                    x2={WHEEL_POINTS[5]!.x}
                    y2={WHEEL_POINTS[5]!.y}
                    stroke="var(--lab-emerald)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${WHEEL_POINTS[0]!.x},${WHEEL_POINTS[0]!.y} ${WHEEL_POINTS[2]!.x},${WHEEL_POINTS[2]!.y} ${WHEEL_POINTS[4]!.x},${WHEEL_POINTS[4]!.y}`}
                    fill="var(--lab-terracotta-soft)"
                    stroke="var(--lab-terracotta)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                </g>
              )}

              {/* 6 beat nodes */}
              {WHEEL_POINTS.map((pt) => {
                const isAccent = accentBeats.has(pt.beat);
                return (
                  <g key={pt.beat}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isAccent ? 13 : 9}
                      fill={
                        isAccent
                          ? hemiolaEnabled
                            ? 'var(--lab-terracotta)'
                            : 'var(--lab-teal)'
                          : 'var(--lab-surface)'
                      }
                      stroke="var(--border-strong)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={
                        isAccent ? 'var(--lab-on-accent)' : 'var(--text-primary)'
                      }
                    >
                      {pt.beat}
                    </text>
                  </g>
                );
              })}

              {/* Legend on right side */}
              <text x="190" y="54" fontSize="12" fontWeight="700" fill="var(--text-primary)">
                {hemiolaEnabled ? 'Hemiola: 2 + 2 + 2' : 'Normál 3/4: 3 + 3'}
              </text>
              <text x="190" y="78" fontSize="11" fill="var(--text-secondary)">
                {hemiolaEnabled
                  ? 'Hangsúly: 1., 3. és 5. ütés'
                  : 'Hangsúly: 1. és 4. ütés'}
              </text>
              <text x="190" y="102" fontSize="10" fontWeight="600" fill="var(--lab-amber)">
                {hemiolaEnabled
                  ? 'Széles, megdőlő keresztritmus!'
                  : 'Egyenletes, lebegő hármas lüktetés'}
              </text>
            </svg>
          </div>

          <button
            type="button"
            data-testid="hemiola-play-btn"
            className="lab-btn lab-btn--amber"
            onClick={handlePlayHemiola}
          >
            <Play size={16} aria-hidden="true" />
            <span>Ritmus indítása</span>
          </button>
        </article>
      </div>

      <footer className="lab-module-card__footer">
        <button
          type="button"
          data-testid="lab-bridge-mahler"
          className="lab-btn lab-btn--bridge"
          onClick={onOpenMahlerAdagietto}
        >
          <Headphones size={17} aria-hidden="true" />
          <span>Ugrás Mahler Adagiettójához!</span>
        </button>
      </footer>
      </>
      )}
    </section>
  );
}
