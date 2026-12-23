import { useState } from 'react';
import { CheckCircle2, Headphones, Music, Play, Sparkles } from 'lucide-react';
import {
  MODAL_SCALES,
  type LabExperimentId,
  type ModalScaleDef,
} from '../../data/soundLabContent';
import {
  labAudioEngine,
  type LisztCharacterId,
} from '../../services/labAudioEngine';

import { LabCollapseButton } from './LabCollapseButton';

export interface MelodyModalModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly onOpenWork: (workId: string) => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

interface CharacterDef {
  readonly id: LisztCharacterId;
  readonly label: string;
  readonly description: string;
  readonly colorVar: string;
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly pathD: string;
}

const LISZT_CHARACTERS: readonly CharacterDef[] = [
  {
    id: 'stormy',
    label: 'Viharos démoni',
    description: 'Mély, szaggatott, éles ritmus: mint egy villámcsapás a viharban.',
    colorVar: 'var(--lab-terracotta)',
    points: [
      { x: 40, y: 120 },
      { x: 110, y: 42 },
      { x: 180, y: 114 },
      { x: 250, y: 30 },
      { x: 320, y: 124 },
    ],
    pathD: 'M 40 120 L 110 42 L 180 114 L 250 30 L 320 124',
  },
  {
    id: 'lyrical',
    label: 'Lírai szerelmes',
    description: 'Ugyanaz az 5 hang lassan, selymes ívben énekelve: tiszta gyengédség.',
    colorVar: 'var(--lab-teal)',
    points: [
      { x: 40, y: 102 },
      { x: 110, y: 74 },
      { x: 180, y: 84 },
      { x: 250, y: 54 },
      { x: 320, y: 76 },
    ],
    pathD: 'M 40 102 C 75 74, 85 74, 110 74 C 145 74, 155 88, 180 84 C 215 78, 225 54, 250 54 C 285 54, 295 76, 320 76',
  },
  {
    id: 'triumphant',
    label: 'Diadalmas fenséges',
    description: 'Magas, harangozó akkordoszlopok: hősies győzelmi himnusz!',
    colorVar: 'var(--lab-amber)',
    points: [
      { x: 40, y: 88 },
      { x: 110, y: 66 },
      { x: 180, y: 74 },
      { x: 250, y: 44 },
      { x: 320, y: 26 },
    ],
    pathD: 'M 40 88 L 110 66 L 180 74 L 250 44 L 320 26',
  },
];

export function MelodyModalModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  onOpenWork,
  isCollapsed = false,
  onToggleCollapse,
}: MelodyModalModuleProps) {
  const [characterId, setCharacterId] = useState<LisztCharacterId>('stormy');
  const [scaleId, setScaleId] = useState<ModalScaleDef['id']>('e-phrygian');
  const [lastPressedKeyIdx, setLastPressedKeyIdx] = useState<number | null>(null);

  const activeCharacter =
    LISZT_CHARACTERS.find((c) => c.id === characterId) ?? LISZT_CHARACTERS[0]!;
  const activeScale =
    MODAL_SCALES.find((s) => s.id === scaleId) ?? MODAL_SCALES[0]!;

  const exp5Done = completedExperiments.has('liszt-transform');
  const exp6Done = completedExperiments.has('modal-piano');

  const handleSelectCharacter = (nextId: LisztCharacterId) => {
    setCharacterId(nextId);
    onBeforePlaySound();
    onCompleteExperiment('liszt-transform');
    labAudioEngine.playLisztTransformation(nextId);
  };

  const handleSelectScale = (nextScaleId: ModalScaleDef['id']) => {
    setScaleId(nextScaleId);
    setLastPressedKeyIdx(null);
    onCompleteExperiment('modal-piano');
  };

  const handlePressKey = (idx: number, freqHz: number) => {
    setLastPressedKeyIdx(idx);
    onBeforePlaySound();
    onCompleteExperiment('modal-piano');
    labAudioEngine.playScaleNote(freqHz);
  };

  const handlePlayScale = () => {
    onBeforePlaySound();
    onCompleteExperiment('modal-piano');
    labAudioEngine.playScaleSequence(activeScale.freqsHz);
  };

  const melodyCompletedCount = Number(exp5Done) + Number(exp6Done);

  return (
    <section
      id="lab-module-melody"
      data-testid="lab-module-melody"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-melody-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--terracotta">
              3. modul · Liszt &amp; Brahms
            </span>
            <h3 id="lab-module-melody-title" className="lab-module-card__title">
              Téma-mágus és Modális Zongora
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-melody"
              moduleTitle="Téma-mágus és Modális Zongora"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={melodyCompletedCount}
              totalCount={2}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Liszt egyetlen <strong>5 hangos dallammagot</strong> öltöztet át
            három különböző jelmezbe, Brahms és Bartók pedig különleges{' '}
            <strong>modális hangsorokkal</strong> varázsol új színeket.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <>
      <div className="lab-experiments-grid">
        {/* Experiment 5: Liszt Thematic Transformation */}
        <article
          data-testid="lab-exp-liszt-transform"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Sparkles size={18} aria-hidden="true" />
              <span>5. kísérlet: Egy motívum, 3 arc</span>
            </h4>
            {exp5Done && (
              <span
                data-testid="lab-done-liszt-transform"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Kattints a három karakterre! Az <strong>5 alaphang pontja</strong>{' '}
            ugyanaz a motivikus mag, mégis más lesz a dallam arca és hangja.
          </p>

          <div
            className="lab-segmented"
            role="group"
            aria-label="Liszt karakterválasztó"
          >
            {LISZT_CHARACTERS.map((char) => {
              const isSelected = char.id === activeCharacter.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  data-testid={`liszt-char-${char.id}`}
                  aria-pressed={isSelected}
                  className={`lab-seg-btn${isSelected ? ' lab-seg-btn--active' : ''}`}
                  onClick={() => handleSelectCharacter(char.id)}
                >
                  {char.label}
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 154"
              className="lab-svg"
              role="img"
              aria-label={`Liszt dallamkontúr: ${activeCharacter.label}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="154"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {/* Triumphant columns if active */}
              {activeCharacter.id === 'triumphant' &&
                activeCharacter.points.map((pt, idx) => (
                  <rect
                    key={idx}
                    x={pt.x - 14}
                    y={pt.y}
                    width="28"
                    height={138 - pt.y}
                    rx="4"
                    fill="var(--lab-amber-soft)"
                    stroke="var(--lab-amber)"
                    strokeWidth="1.5"
                  />
                ))}

              <path
                data-testid="liszt-contour-path"
                d={activeCharacter.pathD}
                fill="none"
                stroke={activeCharacter.colorVar}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {activeCharacter.points.map((pt, idx) => (
                <g key={idx}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="8"
                    fill={activeCharacter.colorVar}
                    stroke="var(--lab-surface)"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 3.5}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="var(--lab-on-accent)"
                  >
                    {idx + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <p className="lab-caption-note">{activeCharacter.description}</p>
        </article>

        {/* Experiment 6: Modal Mini-Piano */}
        <article
          data-testid="lab-exp-modal-piano"
          className="lab-experiment-box"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Music size={18} aria-hidden="true" />
              <span>6. kísérlet: Modális mini-zongora</span>
            </h4>
            {exp6Done && (
              <span
                data-testid="lab-done-modal-piano"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Válassz egy <strong>hangsort</strong>, majd kattints a billentyűkre!
            A <strong>1/2</strong> jelzés mutatja, hol bújnak meg a különleges
            félhang-lépések.
          </p>

          <div
            className="lab-preset-row"
            role="group"
            aria-label="Modális hangsor választó"
          >
            {MODAL_SCALES.map((scale) => {
              const isSelected = scale.id === activeScale.id;
              return (
                <button
                  key={scale.id}
                  type="button"
                  data-testid={`modal-scale-${scale.id}`}
                  aria-pressed={isSelected}
                  className={`lab-preset-btn${isSelected ? ' lab-preset-btn--active' : ''}`}
                  onClick={() => handleSelectScale(scale.id)}
                >
                  {scale.label}
                </button>
              );
            })}
          </div>

          <div className="lab-piano-wrap">
            <svg
              viewBox="0 0 360 152"
              className="lab-svg"
              role="img"
              aria-label={`8 billentyűs modális mini-zongora: ${activeScale.label}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="152"
                rx="10"
                fill="var(--lab-svg-bg)"
              />
              {activeScale.noteNames.map((noteName, idx) => {
                const keyX = 12 + idx * 42;
                const isPressed = lastPressedKeyIdx === idx;
                const isHalfStepStart =
                  activeScale.halfStepAfterIndices.includes(idx);
                return (
                  <g key={`${activeScale.id}-${idx}`}>
                    <rect
                      x={keyX}
                      y="18"
                      width="38"
                      height="96"
                      rx="6"
                      fill={
                        isPressed
                          ? 'var(--lab-teal)'
                          : isHalfStepStart
                            ? 'var(--lab-key-white-active)'
                            : 'var(--lab-key-white)'
                      }
                      stroke={
                        isPressed ? 'var(--lab-teal)' : 'var(--border-strong)'
                      }
                      strokeWidth="2"
                      className="lab-svg-key"
                      onClick={() =>
                        handlePressKey(idx, activeScale.freqsHz[idx] ?? 440)
                      }
                    />
                    <text
                      x={keyX + 19}
                      y="98"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill={
                        isPressed
                          ? 'var(--lab-on-accent)'
                          : 'var(--text-primary)'
                      }
                    >
                      {noteName}
                    </text>
                    {isHalfStepStart && (
                      <g>
                        <rect
                          x={keyX + 26}
                          y="120"
                          width="28"
                          height="18"
                          rx="9"
                          fill="var(--lab-terracotta)"
                        />
                        <text
                          x={keyX + 40}
                          y="133"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fill="var(--lab-on-accent)"
                        >
                          1/2
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            <div
              className="lab-piano-keys-bar"
              role="group"
              aria-label="Kattintható zongorabillentyűk"
            >
              {activeScale.noteNames.map((noteName, idx) => (
                <button
                  key={`${activeScale.id}-key-${idx}`}
                  type="button"
                  data-testid={`modal-piano-key-${idx}`}
                  className={`lab-piano-key-btn${lastPressedKeyIdx === idx ? ' lab-piano-key-btn--active' : ''}`}
                  onClick={() =>
                    handlePressKey(idx, activeScale.freqsHz[idx] ?? 440)
                  }
                >
                  {noteName}
                </button>
              ))}
            </div>
          </div>

          <p className="lab-caption-note">
            <strong>{activeScale.composerHint}:</strong> {activeScale.character}
          </p>

          <button
            type="button"
            data-testid="modal-scale-play-btn"
            className="lab-btn lab-btn--emerald"
            onClick={handlePlayScale}
          >
            <Play size={16} aria-hidden="true" />
            <span>Hangsor lejátszása</span>
          </button>
        </article>
      </div>

      <footer className="lab-module-card__footer">
        <button
          type="button"
          data-testid="lab-bridge-liszt"
          className="lab-btn lab-btn--bridge"
          onClick={() => onOpenWork('liszt-sonata-bminor')}
        >
          <Headphones size={17} aria-hidden="true" />
          <span>Hallgasd meg Liszt h-moll szonátájában!</span>
        </button>
      </footer>
      </>
      )}
    </section>
  );
}
