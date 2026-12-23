import { useState } from 'react';
import {
  CheckCircle2,
  CloudLightning,
  Drum,
  Headphones,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  FESTIVE_STAGE_VOICES,
  HAYDN_DYNAMIC_LEVELS,
  VIVALDI_SEASONS_LAB,
  type FestiveStageVoiceLabId,
  type HaydnDynamicId,
  type LabExperimentId,
  type VivaldiSeasonLabId,
} from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import type { OpenWorkInPlayerOptions } from '../../state/SalonStateContext';

import { LabCollapseButton } from './LabCollapseButton';

export interface StageAndFestiveModuleProps {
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

export function StageAndFestiveModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWorkAt,
  isCollapsed = false,
  onToggleCollapse,
}: StageAndFestiveModuleProps) {
  const [boomLevel, setBoomLevel] = useState<HaydnDynamicId>('ff');
  const [activeSeason, setActiveSeason] = useState<VivaldiSeasonLabId>('spring');
  const [activeVoice, setActiveVoice] =
    useState<FestiveStageVoiceLabId>('bach-trumpet');

  const exp12Done = completedExperiments.has('stage-haydn-surprise');
  const exp13Done = completedExperiments.has('stage-vivaldi-weather');
  const exp14Done = completedExperiments.has('stage-festive-palette');

  const activeHaydn =
    HAYDN_DYNAMIC_LEVELS.find((lvl) => lvl.id === boomLevel) ??
    HAYDN_DYNAMIC_LEVELS[2]!;
  const activeSeasonData =
    VIVALDI_SEASONS_LAB.find((s) => s.id === activeSeason) ??
    VIVALDI_SEASONS_LAB[0]!;
  const activeVoiceData =
    FESTIVE_STAGE_VOICES.find((v) => v.id === activeVoice) ??
    FESTIVE_STAGE_VOICES[0]!;

  const handleSelectHaydnLevel = (nextLevel: HaydnDynamicId) => {
    setBoomLevel(nextLevel);
    onBeforePlaySound();
    onCompleteExperiment('stage-haydn-surprise');
    labAudioEngine.playHaydnSurprisePhrase(nextLevel);
  };

  const handlePlayHaydn = () => {
    onBeforePlaySound();
    onCompleteExperiment('stage-haydn-surprise');
    labAudioEngine.playHaydnSurprisePhrase(boomLevel);
  };

  const handleSelectSeason = (nextSeason: VivaldiSeasonLabId) => {
    setActiveSeason(nextSeason);
    onBeforePlaySound();
    onCompleteExperiment('stage-vivaldi-weather');
    labAudioEngine.playVivaldiSeasonCue(nextSeason);
  };

  const handlePlaySeason = () => {
    onBeforePlaySound();
    onCompleteExperiment('stage-vivaldi-weather');
    labAudioEngine.playVivaldiSeasonCue(activeSeason);
  };

  const handleSelectVoice = (nextVoice: FestiveStageVoiceLabId) => {
    setActiveVoice(nextVoice);
    onBeforePlaySound();
    onCompleteExperiment('stage-festive-palette');
    labAudioEngine.playFestiveStageVoice(nextVoice);
  };

  const handlePlayVoice = () => {
    onBeforePlaySound();
    onCompleteExperiment('stage-festive-palette');
    labAudioEngine.playFestiveStageVoice(activeVoice);
  };

  // Haydn SVG dynamic geometry
  const ringCount = boomLevel === 'ff' ? 3 : boomLevel === 'mf' ? 2 : 1;
  const ringBaseR = Math.round(24 * activeHaydn.shockwaveScale);
  const audienceJump = activeHaydn.audienceJumpPx;
  const malletLiftDeg = boomLevel === 'ff' ? -34 : boomLevel === 'mf' ? -18 : -4;
  const audienceSlots = [226, 266, 306];

  const stageCompletedCount =
    Number(exp12Done) + Number(exp13Done) + Number(exp14Done);

  return (
    <section
      id="lab-module-stage"
      data-testid="lab-module-stage"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-stage-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--terracotta">
              5. modul · Ünnep, Vihar és Színpad
            </span>
            <h3 id="lab-module-stage-title" className="lab-module-card__title">
              5. Ünnep, Vihar és Színpad
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-stage"
              moduleTitle="5. Ünnep, Vihar és Színpad"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={stageCompletedCount}
              totalCount={3}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            A hangszerek szavak nélkül is képesek <strong>tréfálni</strong>,{' '}
            <strong>időjárást festeni</strong> és{' '}
            <strong>színpadi fényt</strong> varázsolni. Próbáld ki Haydn
            üstdobját, Vivaldi négy évszakát, majd az ünnepi és operai hangszíneket!
          </p>
        )}
      </header>

      {!isCollapsed && (
      <div className="lab-experiments-grid">
        {/* Experiment 12: Haydn Timpani Trap */}
        <article
          data-testid="lab-exp-haydn-surprise"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Drum size={18} aria-hidden="true" />
              <span>12. kísérlet: Haydn Üstdob-csapdája</span>
            </h4>
            {exp12Done && (
              <span
                data-testid="lab-done-stage-haydn-surprise"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Haydn 94. szimfóniájában egy ártatlan, halkan lépkedő dallam után
            csattan le a <strong>dinamikai meglepetés</strong>. Válassz
            hangerőt (<strong>p</strong>, <strong>mf</strong> vagy{' '}
            <strong>ff</strong>), és figyeld a lökéshullámot és a közönséget!
          </p>

          <div
            className="lab-segmented"
            role="group"
            aria-label="Haydn üstdobütés dinamikai fokozatai"
          >
            {HAYDN_DYNAMIC_LEVELS.map((level) => {
              const isSelected = boomLevel === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  data-testid={`haydn-boom-${level.id}`}
                  aria-pressed={isSelected}
                  className={`lab-seg-btn${isSelected ? ' lab-seg-btn--active' : ''}`}
                  onClick={() => handleSelectHaydnLevel(level.id)}
                >
                  {level.buttonLabel}
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 170"
              className="lab-svg"
              role="img"
              aria-label={`Haydn londoni koncertterem és üstdob lökéshullám, aktív hangerő: ${activeHaydn.shortTitle}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="170"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Stage floor & concert hall backdrop line */}
              <rect
                x="12"
                y="128"
                width="336"
                height="28"
                rx="6"
                fill="var(--lab-surface-alt)"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1"
              />

              {/* Concentric golden shockwave rings above timpani */}
              {Array.from({ length: ringCount }, (_, idx) => {
                const radius = ringBaseR + idx * 18;
                const opacity = Math.max(0.24, 0.85 - idx * 0.22);
                return (
                  <circle
                    key={idx}
                    data-testid={
                      idx === 0 ? 'haydn-shockwave-ring' : undefined
                    }
                    cx="92"
                    cy="86"
                    r={radius}
                    fill="none"
                    stroke={activeHaydn.colorVar}
                    strokeWidth={boomLevel === 'ff' ? 3 : 2}
                    strokeDasharray={idx === 2 ? '6 4' : undefined}
                    opacity={opacity}
                  />
                );
              })}

              {/* Timpani kettle drum */}
              <path
                d="M 58 96 Q 62 132 92 134 Q 122 132 126 96 Z"
                fill="var(--lab-amber)"
                stroke="var(--lab-amber-depth)"
                strokeWidth="2"
              />
              <ellipse
                cx="92"
                cy="96"
                rx="34"
                ry="10"
                fill="var(--lab-key-white)"
                stroke="var(--lab-amber-depth)"
                strokeWidth="2"
              />
              {/* Drum mallets reacting to boomLevel */}
              <g transform={`translate(92, 92) rotate(${malletLiftDeg})`}>
                <line
                  x1="-30"
                  y1="-24"
                  x2="-4"
                  y2="-2"
                  stroke="var(--text-primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="-4" cy="-2" r="4.5" fill="var(--lab-terracotta)" />
              </g>
              <g transform={`translate(92, 92) rotate(${-malletLiftDeg})`}>
                <line
                  x1="30"
                  y1="-24"
                  x2="4"
                  y2="-2"
                  stroke="var(--text-primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="4" cy="-2" r="4.5" fill="var(--lab-terracotta)" />
              </g>
              <text
                x="92"
                y="148"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                Üstdob ({activeHaydn.marking})
              </text>

              {/* Dynamic gauge dial in top center */}
              <g transform="translate(174, 48)">
                <path
                  d="M -28 0 A 28 28 0 0 1 28 0"
                  fill="none"
                  stroke="var(--lab-svg-grid)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <text
                  x="-30"
                  y="14"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--lab-teal)"
                >
                  p
                </text>
                <text
                  x="0"
                  y="-32"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--lab-amber)"
                >
                  mf
                </text>
                <text
                  x="30"
                  y="14"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--lab-terracotta)"
                >
                  ff
                </text>
                <line
                  data-testid="haydn-dynamic-needle"
                  data-level={boomLevel}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-23"
                  stroke={activeHaydn.colorVar}
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${activeHaydn.needleAngleDeg})`}
                />
                <circle cx="0" cy="0" r="4" fill="var(--text-primary)" />
              </g>

              {/* London audience silhouettes jumping with musical exclamation marks */}
              {audienceSlots.map((cx, idx) => {
                const liftY =
                  boomLevel === 'ff'
                    ? audienceJump + (idx === 1 ? 5 : 0)
                    : audienceJump;
                return (
                  <g
                    key={cx}
                    transform={`translate(0, ${-liftY})`}
                    data-testid={
                      idx === 1 ? 'haydn-audience-center' : undefined
                    }
                    data-jump={String(liftY)}
                  >
                    <circle
                      cx={cx}
                      cy="96"
                      r="9"
                      fill="var(--text-secondary)"
                    />
                    <path
                      d={`M ${cx - 13} 126 Q ${cx} 105 ${cx + 13} 126 Z`}
                      fill="var(--text-secondary)"
                    />
                    {boomLevel !== 'p' && (
                      <text
                        x={cx}
                        y="78"
                        textAnchor="middle"
                        fontSize={boomLevel === 'ff' ? '15' : '11'}
                        fontWeight="800"
                        fill={activeHaydn.colorVar}
                      >
                        {boomLevel === 'ff'
                          ? idx === 1
                            ? '!'
                            : '♪!'
                          : '♪'}
                      </text>
                    )}
                  </g>
                );
              })}
              <text
                x="266"
                y="148"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                Londoni közönség
              </text>
            </svg>
          </div>

          <p className="lab-caption-note">
            <strong>{activeHaydn.shortTitle}:</strong> {activeHaydn.caption}
          </p>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="haydn-surprise-play-btn"
              className="lab-btn lab-btn--terracotta"
              onClick={handlePlayHaydn}
            >
              <Play size={16} aria-hidden="true" />
              <span>Hallgasd meg a tréfát!</span>
            </button>

            <button
              type="button"
              data-testid="lab-bridge-haydn"
              className="lab-btn lab-btn--bridge"
              onClick={() =>
                onOpenWorkAt('haydn-sym94', {
                  recordingId: 'haydn-sym94-fischer',
                  seekSec: 540,
                })
              }
            >
              <Headphones size={16} aria-hidden="true" />
              <span>Hallgasd meg Haydn II. tételét!</span>
            </button>
          </div>
        </article>

        {/* Experiment 13: Vivaldi Weather Mixer */}
        <article
          data-testid="lab-exp-vivaldi-weather"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <CloudLightning size={18} aria-hidden="true" />
              <span>13. kísérlet: Vivaldi Időjárás-keverője</span>
            </h4>
            {exp13Done && (
              <span
                data-testid="lab-done-stage-vivaldi-weather"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Vivaldi 1725-ben négy <strong>szonettet</strong> írt a kottája fölé,
            és hegedűvel festette meg a természetet. Kattints az évszakokra, és
            nézd, hogyan változik át a velencei színpad és a zenei trükk!
          </p>

          <div
            className="lab-preset-row"
            role="group"
            aria-label="Vivaldi négy évszak választó"
          >
            {VIVALDI_SEASONS_LAB.map((season) => {
              const isSelected = activeSeason === season.id;
              return (
                <button
                  key={season.id}
                  type="button"
                  data-testid={`vivaldi-season-${season.id}`}
                  aria-pressed={isSelected}
                  className={`lab-preset-btn${isSelected ? ' lab-preset-btn--active' : ''}`}
                  onClick={() => handleSelectSeason(season.id)}
                >
                  {season.pillLabel}
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              data-testid="vivaldi-weather-svg"
              data-season={activeSeason}
              viewBox="0 0 360 170"
              className="lab-svg"
              role="img"
              aria-label={`Vivaldi időjárás-színház: ${activeSeasonData.title}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="170"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {activeSeason === 'spring' && (
                <g data-testid="vivaldi-scene-spring">
                  {/* Golden sun and rays */}
                  <circle cx="62" cy="42" r="20" fill="var(--lab-amber)" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line
                      key={deg}
                      x1="62"
                      y1="42"
                      x2={62 + Math.cos((deg * Math.PI) / 180) * 32}
                      y2={42 + Math.sin((deg * Math.PI) / 180) * 32}
                      stroke="var(--lab-amber)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Singing birds + trill arcs */}
                  {[152, 212, 272].map((bx, idx) => (
                    <g key={bx}>
                      <path
                        d={`M ${bx - 12} ${46 + idx * 8} Q ${bx - 5} ${36 + idx * 8} ${bx} ${46 + idx * 8} Q ${bx + 5} ${36 + idx * 8} ${bx + 12} ${46 + idx * 8}`}
                        fill="none"
                        stroke="var(--lab-teal)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <text
                        x={bx + 16}
                        y={40 + idx * 8}
                        fontSize="11"
                        fontWeight="700"
                        fill="var(--lab-amber)"
                      >
                        ♪
                      </text>
                    </g>
                  ))}
                  {/* Rolling emerald meadow & wavy brook */}
                  <path
                    d="M 0 124 Q 90 98 180 118 T 360 112 L 360 170 L 0 170 Z"
                    fill="var(--lab-emerald-soft)"
                    stroke="var(--lab-emerald)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 18 144 Q 58 130 98 144 T 178 144 T 258 144 T 342 144"
                    fill="none"
                    stroke="var(--lab-teal)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {activeSeason === 'summer' && (
                <g data-testid="vivaldi-scene-summer">
                  {/* Dark storm clouds */}
                  <path
                    d="M 54 64 Q 44 38 74 36 Q 92 18 122 30 Q 154 20 174 42 Q 198 44 190 64 Z"
                    fill="var(--lab-surface-alt)"
                    stroke="var(--text-muted)"
                    strokeWidth="2"
                  />
                  <path
                    d="M 192 66 Q 186 42 214 40 Q 236 22 268 34 Q 298 28 312 52 Q 326 56 318 66 Z"
                    fill="var(--lab-surface-alt)"
                    stroke="var(--text-muted)"
                    strokeWidth="2"
                  />
                  {/* Bold amber lightning zigzag */}
                  <polyline
                    points="182,58 164,96 184,96 160,138"
                    fill="none"
                    stroke="var(--lab-amber)"
                    strokeWidth="5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {/* Slanted hail / rain streaks */}
                  {[52, 88, 124, 224, 260, 296].map((rx, idx) => (
                    <line
                      key={rx}
                      x1={rx}
                      y1={74 + (idx % 2) * 10}
                      x2={rx - 14}
                      y2={114 + (idx % 2) * 10}
                      stroke="var(--lab-terracotta)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Jagged storm tremolo waveform */}
                  <polyline
                    points="24,150 42,134 60,154 78,132 96,154 114,136 132,152 224,152 242,132 260,154 278,134 296,154 314,136 334,150"
                    fill="none"
                    stroke="var(--lab-terracotta)"
                    strokeWidth="2.5"
                  />
                </g>
              )}

              {activeSeason === 'autumn' && (
                <g data-testid="vivaldi-scene-autumn">
                  {/* Warm autumn trees */}
                  {[56, 114, 304].map((tx, idx) => (
                    <g key={tx}>
                      <rect
                        x={tx - 5}
                        y="108"
                        width="10"
                        height="44"
                        rx="3"
                        fill="var(--lab-amber-depth)"
                      />
                      <circle
                        cx={tx}
                        cy="88"
                        r={idx === 1 ? 26 : 22}
                        fill={
                          idx === 1
                            ? 'var(--lab-terracotta)'
                            : 'var(--lab-amber)'
                        }
                        opacity="0.88"
                      />
                    </g>
                  ))}
                  {/* Curved golden hunting horn */}
                  <g transform="translate(206, 86)">
                    <circle
                      cx="0"
                      cy="0"
                      r="26"
                      fill="none"
                      stroke="var(--lab-amber)"
                      strokeWidth="5"
                    />
                    <path
                      d="M 16 18 L 42 30 L 42 8 L 22 12 Z"
                      fill="var(--lab-amber)"
                    />
                    <path
                      d="M -22 -16 Q -34 -24 -42 -18"
                      fill="none"
                      stroke="var(--lab-amber)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </g>
                  {/* Buoyant 3/8 hunting-call rhythm arcs */}
                  <path
                    d="M 176 34 Q 196 20 216 34 Q 236 20 256 34"
                    fill="none"
                    stroke="var(--lab-terracotta)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text
                    x="216"
                    y="22"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="var(--lab-amber)"
                  >
                    3/8 vadászkürt-kvint
                  </text>
                </g>
              )}

              {activeSeason === 'winter' && (
                <g data-testid="vivaldi-scene-winter">
                  {/* Sharp hanging icicles along the top */}
                  {[36, 76, 122, 174, 224, 276, 322].map((ix, idx) => (
                    <polygon
                      key={ix}
                      points={`${ix - 10},8 ${ix + 10},8 ${ix},${34 + (idx % 3) * 12}`}
                      fill="var(--lab-teal-soft)"
                      stroke="var(--lab-teal)"
                      strokeWidth="1.5"
                    />
                  ))}
                  {/* Falling snowflakes */}
                  {[62, 118, 166, 214, 266, 308].map((sx, idx) => (
                    <text
                      key={sx}
                      x={sx}
                      y={66 + (idx % 2) * 26}
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="700"
                      fill="var(--lab-teal)"
                    >
                      ❄
                    </text>
                  ))}
                  {/* Crisp icy staccato bar pulses */}
                  {[42, 74, 106, 138, 170, 202, 234, 266, 298].map(
                    (bx, idx) => {
                      const barH = 18 + (idx % 3) * 14;
                      return (
                        <rect
                          key={bx}
                          x={bx}
                          y={152 - barH}
                          width="16"
                          height={barH}
                          rx="3"
                          fill="var(--lab-teal)"
                          opacity={idx % 2 === 0 ? 0.95 : 0.6}
                        />
                      );
                    },
                  )}
                </g>
              )}

              {/* Bottom season badge label inside SVG */}
              <rect
                x="12"
                y="142"
                width="126"
                height="20"
                rx="10"
                fill="var(--lab-surface)"
                stroke={activeSeasonData.colorVar}
                strokeWidth="1.5"
              />
              <text
                x="75"
                y="156"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                {activeSeasonData.pillLabel} ({activeSeasonData.keySignature})
              </text>
            </svg>
          </div>

          <p className="lab-caption-note">
            <strong>Szonett-nyom:</strong> {activeSeasonData.sonnetClue}{' '}
            {activeSeasonData.soundTrick}
          </p>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="vivaldi-weather-play-btn"
              className="lab-btn lab-btn--teal"
              onClick={handlePlaySeason}
            >
              <Play size={16} aria-hidden="true" />
              <span>Évszak hangjának lejátszása</span>
            </button>

            <button
              type="button"
              data-testid="lab-bridge-vivaldi"
              className="lab-btn lab-btn--bridge"
              onClick={() =>
                onOpenWorkAt('vivaldi-four-seasons', {
                  recordingId: 'vivaldi-seasons-jansen',
                  seekSec: activeSeasonData.seekSec,
                })
              }
            >
              <Headphones size={16} aria-hidden="true" />
              <span>Ugrás ehhez az évszakhoz Vivaldinál!</span>
            </button>
          </div>
        </article>

        {/* Experiment 14: Festive & Stage Timbre Palette (Full Width) */}
        <article
          data-testid="lab-exp-festive-palette"
          className="lab-experiment-box lab-experiment-box--wide"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Sparkles size={18} aria-hidden="true" />
              <span>14. kísérlet: Karácsonyi és Színházi Hangszínpaletta</span>
            </h4>
            {exp14Done && (
              <span
                data-testid="lab-done-stage-festive-palette"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Miért szól teljesen másképp egy <strong>barokk trombita</strong>,
            egy <strong>karácsonyi vonóskar</strong>, egy{' '}
            <strong>operai klarinét</strong> és egy{' '}
            <strong>filmes zongora</strong>? A titok a{' '}
            <strong>felhangok</strong> aránya: kattints a 4 hangszínkártyára!
          </p>

          <div
            className="lab-toggle-grid"
            role="group"
            aria-label="Karácsonyi és színházi hangszínek"
          >
            {FESTIVE_STAGE_VOICES.map((voice) => {
              const isSelected = activeVoice === voice.id;
              return (
                <button
                  key={voice.id}
                  type="button"
                  data-testid={`festive-voice-${voice.id}`}
                  aria-pressed={isSelected}
                  className={`lab-toggle-chip${isSelected ? ' lab-toggle-chip--active' : ''}`}
                  onClick={() => handleSelectVoice(voice.id)}
                >
                  <span className="lab-toggle-chip__title">
                    {voice.cardLabel}
                  </span>
                  <span className="lab-toggle-chip__sub">{voice.moodTag}</span>
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              data-testid="festive-palette-svg"
              data-voice={activeVoice}
              viewBox="0 0 440 176"
              className="lab-svg"
              role="img"
              aria-label={`Akusztikai színpad és felhang-spektrum: ${activeVoiceData.cardLabel}`}
            >
              <rect
                x="0"
                y="0"
                width="440"
                height="176"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Stage spotlight cone reacting to selected voice */}
              <polygon
                data-testid="festive-spotlight-cone"
                points="94,8 22,158 174,158"
                fill={activeVoiceData.spotlightVar}
              />
              <circle cx="94" cy="14" r="7" fill={activeVoiceData.accentVar} />

              {/* Left stage proscenium & instrument emblem */}
              <rect
                x="22"
                y="148"
                width="152"
                height="14"
                rx="5"
                fill="var(--lab-surface-alt)"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1"
              />

              {activeVoice === 'bach-trumpet' && (
                <g data-testid="festive-emblem-bach-trumpet">
                  <line
                    x1="44"
                    y1="96"
                    x2="118"
                    y2="78"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <polygon
                    points="114,70 150,58 156,92 118,86"
                    fill={activeVoiceData.accentVar}
                  />
                  <text
                    x="156"
                    y="62"
                    fontSize="14"
                    fontWeight="800"
                    fill={activeVoiceData.accentVar}
                  >
                    ★
                  </text>
                </g>
              )}

              {activeVoice === 'corelli-pastorale' && (
                <g data-testid="festive-emblem-corelli-pastorale">
                  <ellipse
                    cx="78"
                    cy="94"
                    rx="18"
                    ry="28"
                    fill="none"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="4"
                  />
                  <ellipse
                    cx="114"
                    cy="94"
                    rx="18"
                    ry="28"
                    fill="none"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="4"
                  />
                  <path
                    d="M 48 128 Q 96 112 144 128"
                    fill="none"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {activeVoice === 'puccini-clarinet' && (
                <g data-testid="festive-emblem-puccini-clarinet">
                  <line
                    x1="60"
                    y1="52"
                    x2="130"
                    y2="124"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  {[76, 90, 104, 116].map((kx) => (
                    <circle
                      key={kx}
                      cx={kx}
                      cy={kx - 8}
                      r="3"
                      fill="var(--lab-key-white)"
                    />
                  ))}
                  <text
                    x="132"
                    y="62"
                    fontSize="13"
                    fontWeight="700"
                    fill="var(--lab-amber)"
                  >
                    ✦ ✦
                  </text>
                </g>
              )}

              {activeVoice === 'dubrovay-cinema' && (
                <g data-testid="festive-emblem-dubrovay-cinema">
                  <rect
                    x="44"
                    y="78"
                    width="104"
                    height="44"
                    rx="6"
                    fill="var(--lab-key-white)"
                    stroke={activeVoiceData.accentVar}
                    strokeWidth="2.5"
                  />
                  {[60, 76, 104, 120, 134].map((kx) => (
                    <rect
                      key={kx}
                      x={kx}
                      y="78"
                      width="9"
                      height="25"
                      rx="2"
                      fill="var(--lab-key-black)"
                    />
                  ))}
                </g>
              )}

              <text
                x="98"
                y="141"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                {activeVoiceData.composerLabel}
              </text>

              {/* Right side: 8 reactive harmonic overtone bars */}
              <text
                x="306"
                y="26"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                Felhang-spektrum (1. alaphang -&gt; 8. felhang)
              </text>

              <line
                x1="196"
                y1="146"
                x2="420"
                y2="146"
                stroke="var(--lab-svg-grid)"
                strokeWidth="1.5"
              />

              {activeVoiceData.harmonicBars.map((pct, idx) => {
                const barHeight = Math.max(10, Math.round((pct / 100) * 102));
                const x = 204 + idx * 27;
                return (
                  <g key={idx}>
                    <rect
                      data-testid={`festive-harmonic-bar-${idx}`}
                      x={x}
                      y={146 - barHeight}
                      width="18"
                      height={barHeight}
                      rx="4"
                      fill={activeVoiceData.accentVar}
                      opacity={idx % 2 === 0 ? 0.96 : 0.72}
                    />
                    <text
                      x={x + 9}
                      y="162"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--text-muted)"
                    >
                      {idx + 1}.
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="lab-caption-note">
            <strong>{activeVoiceData.instrumentLabel}:</strong>{' '}
            {activeVoiceData.description}
          </p>

          <div className="lab-btn-row">
            <button
              type="button"
              data-testid="festive-voice-play-btn"
              className="lab-btn lab-btn--amber"
              onClick={handlePlayVoice}
            >
              <Play size={16} aria-hidden="true" />
              <span>Hangszín megszólaltatása</span>
            </button>

            <button
              type="button"
              data-testid="lab-bridge-festive"
              className="lab-btn lab-btn--bridge"
              onClick={() =>
                onOpenWorkAt(
                  activeVoiceData.workId,
                  activeVoiceData.recordingId ||
                    activeVoiceData.seekSec !== undefined
                    ? {
                        recordingId: activeVoiceData.recordingId,
                        seekSec: activeVoiceData.seekSec,
                      }
                    : undefined,
                )
              }
            >
              <Headphones size={16} aria-hidden="true" />
              <span>{activeVoiceData.ctaLabel}</span>
            </button>
          </div>
        </article>
      </div>
      )}
    </section>
  );
}
