import { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Headphones,
  Play,
  ScanSearch,
} from 'lucide-react';
import type { LabExperimentId } from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';

export interface BartokMirrorModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWork: (workId: string) => void;
}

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
}: BartokMirrorModuleProps) {
  const [heightA, setHeightA] = useState<number>(2);
  const [heightB, setHeightB] = useState<number>(4);
  const [lensPct, setLensPct] = useState<number>(50);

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

  const handlePlayArch = () => {
    onBeforePlaySound();
    onCompleteExperiment('bartok-arch');
    labAudioEngine.playArchMelody(heightA, heightB);
  };

  const handleLensChange = (nextPct: number) => {
    setLensPct(Math.max(0, Math.min(100, nextPct)));
    onCompleteExperiment('bartok-xray');
  };

  const handlePlaySpatial = () => {
    onBeforePlaySound();
    onCompleteExperiment('bartok-xray');
    labAudioEngine.playSpatialStagePing(lensPct / 100);
  };

  // Arch pillar heights in SVG pixels (mirrored A - B - C - B' - A')
  const hA = 26 + heightA * 14;
  const hB = 26 + heightB * 14;
  const hC = 112;
  const baseY = 136;

  const pillars = [
    { label: 'A', x: 34, h: hA, fill: 'var(--lab-teal)' },
    { label: 'B', x: 96, h: hB, fill: 'var(--lab-amber)' },
    { label: 'C', x: 158, h: hC, fill: 'var(--lab-terracotta)' },
    { label: "B'", x: 220, h: hB, fill: 'var(--lab-amber)' },
    { label: "A'", x: 282, h: hA, fill: 'var(--lab-teal)' },
  ];

  const archCurve = `M ${pillars[0]!.x + 22} ${baseY - hA} Q ${pillars[1]!.x + 22} ${baseY - hB - 14}, ${pillars[2]!.x + 22} ${baseY - hC - 6} Q ${pillars[3]!.x + 22} ${baseY - hB - 14}, ${pillars[4]!.x + 22} ${baseY - hA}`;

  // X-ray lens center X on the 360px stage map
  const lensX = 48 + (lensPct / 100) * 264;
  const stageFocus = getStageFocusInfo(lensPct);

  return (
    <section
      id="lab-module-bartok"
      data-testid="lab-module-bartok"
      className="lab-module-card"
      aria-labelledby="lab-module-bartok-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__title-row">
          <span className="lab-module-pill lab-module-pill--emerald">
            4. modul · Bartók Béla
          </span>
          <h3 id="lab-module-bartok-title" className="lab-module-card__title">
            Bartók Tükör-híd és Röntgen-lencse
          </h3>
        </div>
        <p className="lab-micro-text">
          Bartók imádta a <strong>tükörszimmetriát</strong>: nemcsak a dallamok
          visszafelé olvasott <strong>hídformáját</strong> tervezte meg, hanem a
          zenekar két oldalát is tükörképbe ültette a színpadon.
        </p>
      </header>

      <div className="lab-experiments-grid">
        {/* Experiment 7: Mirror Bridge Builder */}
        <article
          data-testid="lab-exp-bartok-arch"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Compass size={18} aria-hidden="true" />
              <span>7. kísérlet: Tükör-híd szerkesztő</span>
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
            Mozgasd az <strong>A pillér</strong> és a <strong>B ív</strong>{' '}
            csúszkáját! A híd jobb oldala (<strong>B&apos;</strong> és{' '}
            <strong>A&apos;</strong>) automatikusan tükörben követi a bal
            oldalt.
          </p>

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
              viewBox="0 0 360 160"
              className="lab-svg"
              role="img"
              aria-label={`Bartók A-B-C-B'-A' tükörszimmetrikus hídforma, A=${heightA}, B=${heightB}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="160"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {/* Symmetry axis */}
              <line
                x1="180"
                y1="10"
                x2="180"
                y2="146"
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
              {pillars.map((p) => (
                <g key={p.label}>
                  <rect
                    data-testid={`bartok-pillar-${p.label}`}
                    x={p.x}
                    y={baseY - p.h}
                    width="44"
                    height={p.h}
                    rx="7"
                    fill={p.fill}
                  />
                  <text
                    x={p.x + 22}
                    y="153"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--text-primary)"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <button
            type="button"
            data-testid="bartok-arch-play-btn"
            className="lab-btn lab-btn--emerald"
            onClick={handlePlayArch}
          >
            <Play size={16} aria-hidden="true" />
            <span>Tükördallam lejátszása</span>
          </button>
        </article>

        {/* Experiment 8: Stage X-Ray Lens */}
        <article
          data-testid="lab-exp-bartok-xray"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <ScanSearch size={18} aria-hidden="true" />
              <span>8. kísérlet: Színpadi Röntgen-lencse</span>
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
            bázeli színpadrajzán! Fülessel még a bal-közép-jobb{' '}
            <strong>sztereó teret</strong> is hallod.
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

          <button
            type="button"
            data-testid="bartok-xray-play-btn"
            className="lab-btn lab-btn--teal"
            onClick={handlePlaySpatial}
          >
            <Play size={16} aria-hidden="true" />
            <span>Hangzó próba (sztereó)</span>
          </button>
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
    </section>
  );
}
