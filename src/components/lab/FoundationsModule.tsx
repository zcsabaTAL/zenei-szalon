import { useState } from 'react';
import {
  CheckCircle2,
  Music2,
  Play,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  FOUNDATIONS_CHORDS,
  FOUNDATIONS_SCALES,
  FOUNDATIONS_STAFF_NOTES,
  type FoundationChordDef,
  type FoundationScaleDef,
  type LabExperimentId,
} from '../../data/soundLabContent';
import {
  labAudioEngine,
  type ChordPlayMode,
} from '../../services/labAudioEngine';
import { LabCollapseButton } from './LabCollapseButton';

export interface FoundationsModuleProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly onCompleteExperiment: (id: LabExperimentId) => void;
  readonly onBeforePlaySound: () => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

const STAFF_LINE_Y: readonly number[] = [32, 48, 64, 80, 96];

export function FoundationsModule({
  completedExperiments,
  onCompleteExperiment,
  onBeforePlaySound,
  isCollapsed = false,
  onToggleCollapse,
}: FoundationsModuleProps) {
  const [staffNoteIdx, setStaffNoteIdx] = useState<number>(0);
  const [chordId, setChordId] = useState<FoundationChordDef['id']>('c-major');
  const [lastChordMode, setLastChordMode] = useState<ChordPlayMode>('block');
  const [scaleId, setScaleId] = useState<FoundationScaleDef['id']>('c-major');
  const [activeScaleStepIdx, setActiveScaleStepIdx] = useState<number | null>(
    null,
  );

  const activeStaffNote =
    FOUNDATIONS_STAFF_NOTES[staffNoteIdx] ?? FOUNDATIONS_STAFF_NOTES[0]!;
  const activeChord =
    FOUNDATIONS_CHORDS.find((c) => c.id === chordId) ?? FOUNDATIONS_CHORDS[0]!;
  const activeScale =
    FOUNDATIONS_SCALES.find((s) => s.id === scaleId) ?? FOUNDATIONS_SCALES[0]!;

  const staffDone = completedExperiments.has('foundations-staff');
  const chordsDone = completedExperiments.has('foundations-chords');
  const scalesDone = completedExperiments.has('foundations-scales');

  const handleSelectStaffNote = (nextIdx: number) => {
    const safeIdx = Math.max(
      0,
      Math.min(FOUNDATIONS_STAFF_NOTES.length - 1, nextIdx),
    );
    const chosenNote =
      FOUNDATIONS_STAFF_NOTES[safeIdx] ?? FOUNDATIONS_STAFF_NOTES[0]!;
    setStaffNoteIdx(safeIdx);
    onBeforePlaySound();
    onCompleteExperiment('foundations-staff');
    labAudioEngine.playPianoNote(chosenNote.freqHz);
  };

  const handleSelectChord = (nextChordId: FoundationChordDef['id']) => {
    const chosenChord =
      FOUNDATIONS_CHORDS.find((c) => c.id === nextChordId) ??
      FOUNDATIONS_CHORDS[0]!;
    setChordId(nextChordId);
    setLastChordMode('block');
    onBeforePlaySound();
    onCompleteExperiment('foundations-chords');
    labAudioEngine.playChord(chosenChord.freqsHz, 'block');
  };

  const handlePlayChord = (mode: ChordPlayMode) => {
    setLastChordMode(mode);
    onBeforePlaySound();
    onCompleteExperiment('foundations-chords');
    labAudioEngine.playChord(activeChord.freqsHz, mode);
  };

  const handleSelectScale = (nextScaleId: FoundationScaleDef['id']) => {
    const chosenScale =
      FOUNDATIONS_SCALES.find((s) => s.id === nextScaleId) ??
      FOUNDATIONS_SCALES[0]!;
    setScaleId(nextScaleId);
    setActiveScaleStepIdx(null);
    onBeforePlaySound();
    onCompleteExperiment('foundations-scales');
    labAudioEngine.playScaleSequence(chosenScale.freqsHz);
  };

  const handlePressScaleStep = (idx: number, freqHz: number) => {
    setActiveScaleStepIdx(idx);
    onBeforePlaySound();
    onCompleteExperiment('foundations-scales');
    labAudioEngine.playPianoNote(freqHz, 0.55);
  };

  const handlePlayScale = () => {
    setActiveScaleStepIdx(null);
    onBeforePlaySound();
    onCompleteExperiment('foundations-scales');
    labAudioEngine.playScaleSequence(activeScale.freqsHz);
  };

  // Experiment 1: staff note coordinates (C4 at y=112 -> C5 at y=56, 8px per staff step)
  const activeNoteX = 112 + activeStaffNote.staffStep * 36;
  const activeNoteY = 112 - activeStaffNote.staffStep * 8;

  // Experiment 3: staircase layout
  const scaleStepCount = activeScale.noteNames.length;
  const staircaseLeftX = 18;
  const staircaseWidth = 324;
  const stepSlotW = staircaseWidth / scaleStepCount;
  const stepBarW = Math.max(26, stepSlotW - 8);
  const staircaseBaseY = 152;
  const pxPerSemitone = 8.4;

  const foundationsCompletedCount =
    Number(staffDone) + Number(chordsDone) + Number(scalesDone);

  return (
    <section
      id="lab-module-foundations"
      data-testid="lab-module-foundations"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card lab-module-card--foundations${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-module-foundations-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--amber">
              0. Alapozó modul · Kotta és Hangok
            </span>
            <h3
              id="lab-module-foundations-title"
              className="lab-module-card__title"
            >
              Kotta, Hangok és Akkordok
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-foundations"
              moduleTitle="Kotta, Hangok és Akkordok"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={foundationsCompletedCount}
              totalCount={3}
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Kezdd itt, ha még barátkozol a kottával: a <strong>kotta</strong>{' '}
            olyan, mint egy <strong>ötemeletes ház lépcsőháza</strong>, ahol
            minden emelet egy magasabb hang. Az <strong>akkord</strong> pedig
            három vagy négy hang közös hangulata, amelyet egyetlen mozdulattal
            átfesthetsz!
          </p>
        )}
      </header>

      {!isCollapsed && (
      <div className="lab-experiments-grid">
        {/* Experiment 1: Staff Note Lift (full-width hero box on desktop) */}
        <article
          data-testid="lab-exp-staff"
          className="lab-experiment-box lab-experiment-box--wide"
        >
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <SlidersHorizontal size={18} aria-hidden="true" />
              <span>1. alapozó kísérlet: Kottaolvasó: Ötvonalas hang-lift</span>
            </h4>
            {staffDone && (
              <span
                data-testid="lab-done-foundations-staff"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Húzd a <strong>hang-lift csúszkát</strong>, vagy kattints a{' '}
            <strong>hangjegygombokra</strong>! Minél feljebb utazik a hangjegy
            az 5 vonalon, annál gyorsabban rezeg és annál magasabban szól.
          </p>

          <div className="lab-slider-block">
            <label htmlFor="staff-note-slider" className="lab-slider-label">
              <span>Aktív hang a liftben:</span>
              <strong
                data-testid="staff-position-readout"
                className="tabular-nums"
              >
                {activeStaffNote.label} · {activeStaffNote.positionLabel} (
                {Math.round(activeStaffNote.freqHz)} Hz)
              </strong>
            </label>
            <input
              id="staff-note-slider"
              data-testid="staff-note-slider"
              type="range"
              min={0}
              max={FOUNDATIONS_STAFF_NOTES.length - 1}
              step={1}
              value={staffNoteIdx}
              className="lab-range"
              aria-label="Ötvonalas hang-lift csúszka C4 és C5 között"
              onChange={(event) =>
                handleSelectStaffNote(Number(event.target.value))
              }
            />
            <div className="lab-slider-ticks">
              <span>C4 (alsó segédvonal)</span>
              <span>G4 (2. vonal, G-kulcs)</span>
              <span>C5 (3. vonalköz)</span>
            </div>
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 420 172"
              className="lab-svg"
              role="img"
              aria-label={`Ötvonalas violinkulcsos kotta: ${activeStaffNote.label}, ${activeStaffNote.positionLabel}`}
            >
              <rect
                x="0"
                y="0"
                width="420"
                height="172"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* 5 staff lines (top 5th line y=32 down to 1st line y=96) */}
              {STAFF_LINE_Y.map((lineY, idx) => {
                const lineNumber = 5 - idx;
                const isGLine = lineNumber === 2;
                return (
                  <g key={lineY}>
                    <line
                      x1="24"
                      y1={lineY}
                      x2="394"
                      y2={lineY}
                      stroke={
                        isGLine ? 'var(--lab-amber)' : 'var(--border-strong)'
                      }
                      strokeWidth={isGLine ? '2' : '1.5'}
                      opacity={isGLine ? 0.9 : 0.85}
                    />
                    <text
                      x="404"
                      y={lineY + 3.5}
                      fontSize="10"
                      fontWeight="700"
                      fill={
                        isGLine ? 'var(--lab-amber)' : 'var(--text-muted)'
                      }
                    >
                      {lineNumber}
                    </text>
                  </g>
                );
              })}

              {/* Stylized pure-SVG treble clef (violinkulcs) centered on Line 2 (G4, y=80) */}
              <g
                fill="none"
                stroke="var(--text-primary)"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M 52 114 C 44 114, 42 106, 47 104 C 52 102, 54 108, 52 114 L 54 18 C 54 12, 62 14, 62 24 C 62 38, 38 56, 38 78 C 38 94, 52 100, 62 92 C 70 86, 68 72, 56 72 C 47 72, 44 82, 52 86"
                  strokeWidth="3.2"
                />
                <circle
                  cx="54"
                  cy="80"
                  r="3"
                  fill="var(--lab-amber)"
                  stroke="none"
                />
              </g>

              {/* Ghost stops along the 8-note staircase so learner sees the whole lift */}
              {FOUNDATIONS_STAFF_NOTES.map((note, idx) => {
                const gx = 112 + note.staffStep * 36;
                const gy = 112 - note.staffStep * 8;
                const isActive = idx === staffNoteIdx;
                return (
                  <g key={note.id}>
                    {note.needsLedgerLine && !isActive && (
                      <line
                        x1={gx - 12}
                        y1={gy}
                        x2={gx + 12}
                        y2={gy}
                        stroke="var(--lab-svg-grid)"
                        strokeWidth="1.5"
                      />
                    )}
                    <circle
                      cx={gx}
                      cy={gy}
                      r={isActive ? 14 : 4.5}
                      fill={
                        isActive ? 'var(--lab-teal-soft)' : 'var(--lab-svg-grid)'
                      }
                      className="lab-svg-key"
                      onClick={() => handleSelectStaffNote(idx)}
                    />
                  </g>
                );
              })}

              {/* Vertical guide to floor badge */}
              <line
                x1={activeNoteX}
                y1={activeNoteY + 12}
                x2={activeNoteX}
                y2="136"
                stroke="var(--lab-teal)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Lower ledger line when C4 is active */}
              {activeStaffNote.needsLedgerLine && (
                <line
                  data-testid="staff-ledger-line"
                  x1={activeNoteX - 20}
                  y1="112"
                  x2={activeNoteX + 20}
                  y2="112"
                  stroke="var(--text-primary)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              )}

              {/* Active note stem */}
              {activeStaffNote.stemUp ? (
                <line
                  x1={activeNoteX + 9.5}
                  y1={activeNoteY - 1}
                  x2={activeNoteX + 9.5}
                  y2={activeNoteY - 36}
                  stroke="var(--lab-teal)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              ) : (
                <line
                  x1={activeNoteX - 9.5}
                  y1={activeNoteY + 1}
                  x2={activeNoteX - 9.5}
                  y2={activeNoteY + 36}
                  stroke="var(--lab-teal)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              )}

              {/* Active tilted note head */}
              <ellipse
                data-testid="staff-active-notehead"
                cx={activeNoteX}
                cy={activeNoteY}
                rx="10.5"
                ry="7.4"
                transform={`rotate(-18 ${activeNoteX} ${activeNoteY})`}
                fill="var(--lab-teal)"
                stroke="var(--lab-surface)"
                strokeWidth="1.5"
              />

              {/* Bottom readout pill inside SVG */}
              <rect
                x="62"
                y="138"
                width="296"
                height="24"
                rx="12"
                fill="var(--lab-surface)"
                stroke="var(--lab-teal)"
                strokeWidth="1.5"
              />
              <text
                x="210"
                y="154"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                {activeStaffNote.label}: {activeStaffNote.positionLabel}
              </text>
            </svg>
          </div>

          <div
            className="lab-staff-note-grid"
            role="group"
            aria-label="Kattintható hangjegygombok C4 és C5 között"
          >
            {FOUNDATIONS_STAFF_NOTES.map((note, idx) => {
              const isSelected = idx === staffNoteIdx;
              return (
                <button
                  key={note.id}
                  type="button"
                  data-testid={`staff-note-btn-${idx}`}
                  aria-pressed={isSelected}
                  className={`lab-piano-key-btn${isSelected ? ' lab-piano-key-btn--active' : ''}`}
                  onClick={() => handleSelectStaffNote(idx)}
                >
                  {note.buttonLabel}
                </button>
              );
            })}
          </div>

          <p className="lab-caption-note">
            <strong>Kottatipp:</strong> {activeStaffNote.hint}
          </p>
        </article>

        {/* Experiment 2: Major and Minor Chord Mixer */}
        <article data-testid="lab-exp-chords" className="lab-experiment-box">
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <Music2 size={18} aria-hidden="true" />
              <span>2. alapozó kísérlet: Dúr és Moll Akkord-keverő</span>
            </h4>
            {chordsDone && (
              <span
                data-testid="lab-done-foundations-chords"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            Válassz egy <strong>akkordot</strong>, és figyeld a középső hangot!
            Egyetlen félhangnyi elmozdulás (<strong>♭</strong>) teljesen
            átfordítja a hangulat-tűt.
          </p>

          <div
            className="lab-toggle-grid"
            role="group"
            aria-label="Akkord típus választó"
          >
            {FOUNDATIONS_CHORDS.map((chord) => {
              const isSelected = chord.id === activeChord.id;
              return (
                <button
                  key={chord.id}
                  type="button"
                  data-testid={`chord-select-${chord.id}`}
                  aria-pressed={isSelected}
                  className={`lab-toggle-chip${isSelected ? ' lab-toggle-chip--active' : ''}`}
                  onClick={() => handleSelectChord(chord.id)}
                >
                  <span className="lab-toggle-chip__title">
                    {chord.shortLabel}
                  </span>
                  <span className="lab-toggle-chip__sub">
                    {chord.moodLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 172"
              className="lab-svg"
              role="img"
              aria-label={`Akkord-kotta és hangulat-tű: ${activeChord.label}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="172"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Left zone: Mini 5-line chord staff */}
              <text
                x="14"
                y="19"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                Kotta ({activeChord.notes.length} hang)
              </text>
              {STAFF_LINE_Y.map((lineY) => (
                <line
                  key={`chord-line-${lineY}`}
                  x1="14"
                  y1={lineY}
                  x2="146"
                  y2={lineY}
                  stroke="var(--border-strong)"
                  strokeWidth="1.3"
                />
              ))}

              {/* C4 ledger line */}
              <line
                x1="78"
                y1="112"
                x2="116"
                y2="112"
                stroke="var(--text-primary)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Chord stem */}
              <line
                x1="106"
                y1={activeChord.notes[activeChord.notes.length - 1]?.staffY ?? 64}
                x2="106"
                y2="112"
                stroke={activeChord.colorVar}
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Stacked chord noteheads + flat accidentals */}
              {activeChord.notes.map((note, idx) => (
                <g key={`${activeChord.id}-${note.name}`}>
                  {note.accidental && (
                    <g data-testid={`chord-accidental-${idx}`}>
                      <rect
                        x="42"
                        y={note.staffY - 10}
                        width="24"
                        height="19"
                        rx="6"
                        fill={activeChord.colorVar}
                      />
                      <text
                        x="54"
                        y={note.staffY + 4}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="700"
                        fill="var(--lab-on-accent)"
                      >
                        {note.accidental}
                      </text>
                    </g>
                  )}
                  <ellipse
                    data-testid={`chord-notehead-${idx}`}
                    cx="97"
                    cy={note.staffY}
                    rx="9.5"
                    ry="6.6"
                    transform={`rotate(-16 97 ${note.staffY})`}
                    fill={
                      note.isAltered
                        ? activeChord.colorVar
                        : 'var(--text-primary)'
                    }
                    stroke="var(--lab-surface)"
                    strokeWidth="1.4"
                  />
                  <text
                    x="114"
                    y={note.staffY + 3.5}
                    fontSize="9.5"
                    fontWeight="700"
                    fill={
                      note.isAltered
                        ? activeChord.colorVar
                        : 'var(--text-secondary)'
                    }
                  >
                    {note.shortName}
                  </text>
                </g>
              ))}

              {/* Middle zone: Colored note columns */}
              <text
                x="162"
                y="19"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                Hangoszlopok
              </text>
              {activeChord.notes.map((note, idx) => {
                const colSlot = 88 / activeChord.notes.length;
                const colW = Math.max(15, colSlot - 5);
                const colX = 162 + idx * colSlot;
                const colH = Math.round(((note.freqHz - 210) / 280) * 86) + 26;
                const colY = 136 - colH;
                return (
                  <g key={`col-${activeChord.id}-${idx}`}>
                    <rect
                      data-testid={`chord-col-${idx}`}
                      x={colX}
                      y={colY}
                      width={colW}
                      height={colH}
                      rx="5"
                      fill={activeChord.colorVar}
                      opacity={note.isAltered ? 1 : 0.78}
                    />
                    <text
                      x={colX + colW / 2}
                      y="151"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="var(--text-primary)"
                    >
                      {note.shortName}
                    </text>
                  </g>
                );
              })}

              {/* Right zone: Mood gauge + pivoting needle */}
              <text
                x="306"
                y="19"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                Hangulat-tű
              </text>
              {/* Arc segments: sunny (amber), reflective (teal), tense (terracotta) */}
              <path
                d="M 268 106 A 38 38 0 0 1 292 70"
                fill="none"
                stroke="var(--lab-amber)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M 296 69 A 38 38 0 0 1 316 69"
                fill="none"
                stroke="var(--lab-teal)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M 320 70 A 38 38 0 0 1 344 106"
                fill="none"
                stroke="var(--lab-terracotta)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <text
                x="266"
                y="122"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="var(--lab-amber)"
              >
                Derűs
              </text>
              <text
                x="345"
                y="122"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fill="var(--lab-terracotta)"
              >
                Feszült
              </text>

              {/* Pivoting needle */}
              <g
                data-testid="chord-mood-needle"
                data-angle={String(activeChord.moodAngleDeg)}
                transform={`rotate(${activeChord.moodAngleDeg} 306 106)`}
              >
                <line
                  x1="306"
                  y1="106"
                  x2="306"
                  y2="72"
                  stroke="var(--text-primary)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="306" cy="106" r="5.5" fill={activeChord.colorVar} />
              </g>

              <rect
                x="260"
                y="134"
                width="92"
                height="24"
                rx="12"
                fill="var(--lab-surface)"
                stroke={activeChord.colorVar}
                strokeWidth="1.5"
              />
              <text
                x="306"
                y="150"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="var(--text-primary)"
              >
                {activeChord.shortLabel}
              </text>
            </svg>
          </div>

          <p className="lab-caption-note">
            <strong>{activeChord.label}:</strong> {activeChord.intervalHint}
          </p>

          <div
            className="lab-btn-row"
            role="group"
            aria-label="Akkord lejátszási mód"
          >
            <button
              type="button"
              data-testid="chord-play-block-btn"
              aria-pressed={lastChordMode === 'block'}
              className="lab-btn lab-btn--amber"
              onClick={() => handlePlayChord('block')}
            >
              <Play size={16} aria-hidden="true" />
              <span>Együtt (akkord)</span>
            </button>
            <button
              type="button"
              data-testid="chord-play-arpeggio-btn"
              aria-pressed={lastChordMode === 'arpeggio'}
              className="lab-btn lab-btn--teal"
              onClick={() => handlePlayChord('arpeggio')}
            >
              <Play size={16} aria-hidden="true" />
              <span>Bontva (arpeggio)</span>
            </button>
          </div>
        </article>

        {/* Experiment 3: Scale Staircase (Whole and Half Steps) */}
        <article data-testid="lab-exp-scales" className="lab-experiment-box">
          <div className="lab-experiment-box__head">
            <h4 className="lab-experiment-box__title">
              <TrendingUp size={18} aria-hidden="true" />
              <span>
                3. alapozó kísérlet: Skála-lépcső: Miért van fekete billentyű?
              </span>
            </h4>
            {scalesDone && (
              <span
                data-testid="lab-done-foundations-scales"
                className="lab-done-badge"
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Teljesítve</span>
              </span>
            )}
          </div>

          <p className="lab-micro-text">
            A <strong>skála</strong> olyan lépcsősor, ahol az{' '}
            <strong>egész (1)</strong> lépés kétszer magasabb fok, mint a{' '}
            <strong>fél (1/2)</strong> lépés. Nézd meg, mi történik a magyar
            népdalok pentaton lépcsőjén!
          </p>

          <div
            className="lab-preset-row"
            role="group"
            aria-label="Alapozó skála választó"
          >
            {FOUNDATIONS_SCALES.map((scale) => {
              const isSelected = scale.id === activeScale.id;
              return (
                <button
                  key={scale.id}
                  type="button"
                  data-testid={`foundations-scale-${scale.id}`}
                  aria-pressed={isSelected}
                  className={`lab-preset-btn${isSelected ? ' lab-preset-btn--active' : ''}`}
                  onClick={() => handleSelectScale(scale.id)}
                >
                  {scale.label}
                </button>
              );
            })}
          </div>

          <div className="lab-svg-stage">
            <svg
              viewBox="0 0 360 176"
              className="lab-svg"
              role="img"
              aria-label={`Skála-lépcső ábra: ${activeScale.label}`}
            >
              <rect
                x="0"
                y="0"
                width="360"
                height="176"
                rx="10"
                fill="var(--lab-svg-bg)"
              />

              {/* Subtle horizontal semitone guide lines */}
              {[0, 4, 8, 12].map((semi) => {
                const gy = staircaseBaseY - 14 - semi * pxPerSemitone;
                return (
                  <line
                    key={`semi-${semi}`}
                    x1="12"
                    y1={gy}
                    x2="348"
                    y2={gy}
                    stroke="var(--lab-svg-grid)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                );
              })}

              {/* Rising staircase steps + step interval badges */}
              {activeScale.noteNames.map((noteName, idx) => {
                const semitone = activeScale.semitonePositions[idx] ?? 0;
                const x = staircaseLeftX + idx * stepSlotW;
                const topY = staircaseBaseY - 14 - semitone * pxPerSemitone;
                const barH = staircaseBaseY - topY;
                const isPressed = activeScaleStepIdx === idx;
                const nextStepLabel = activeScale.stepLabels[idx];
                const nextSemitone = activeScale.semitonePositions[idx + 1];
                const nextTopY =
                  typeof nextSemitone === 'number'
                    ? staircaseBaseY - 14 - nextSemitone * pxPerSemitone
                    : topY;

                return (
                  <g key={`${activeScale.id}-step-${idx}`}>
                    <rect
                      data-testid={`scale-step-bar-${idx}`}
                      x={x}
                      y={topY}
                      width={stepBarW}
                      height={barH}
                      rx="5"
                      fill={
                        isPressed
                          ? 'var(--lab-terracotta)'
                          : activeScale.colorVar
                      }
                      opacity={isPressed ? 1 : 0.88}
                      className="lab-svg-key"
                      onClick={() =>
                        handlePressScaleStep(
                          idx,
                          activeScale.freqsHz[idx] ?? 261.63,
                        )
                      }
                    />
                    <text
                      x={x + stepBarW / 2}
                      y={staircaseBaseY + 14}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--text-primary)"
                    >
                      {noteName}
                    </text>

                    {/* Interval badge above each riser */}
                    {nextStepLabel && (
                      <g>
                        <rect
                          x={x + stepBarW - 8}
                          y={Math.min(topY, nextTopY) - 22}
                          width={nextStepLabel === '1' ? 20 : 26}
                          height="17"
                          rx="8.5"
                          fill={
                            nextStepLabel === '1/2'
                              ? 'var(--lab-terracotta)'
                              : nextStepLabel === '1,5'
                                ? 'var(--lab-emerald)'
                                : 'var(--lab-surface)'
                          }
                          stroke={
                            nextStepLabel === '1'
                              ? activeScale.colorVar
                              : 'none'
                          }
                          strokeWidth="1.5"
                        />
                        <text
                          x={
                            x +
                            stepBarW -
                            8 +
                            (nextStepLabel === '1' ? 10 : 13)
                          }
                          y={Math.min(topY, nextTopY) - 10}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="700"
                          fill={
                            nextStepLabel === '1'
                              ? 'var(--text-primary)'
                              : 'var(--lab-on-accent)'
                          }
                        >
                          {nextStepLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            className="lab-scale-keys-bar"
            role="group"
            aria-label="Egyenként kattintható skálahangok"
          >
            {activeScale.noteNames.map((noteName, idx) => (
              <button
                key={`${activeScale.id}-btn-${idx}`}
                type="button"
                data-testid={`scale-step-btn-${idx}`}
                className={`lab-piano-key-btn${activeScaleStepIdx === idx ? ' lab-piano-key-btn--active' : ''}`}
                onClick={() =>
                  handlePressScaleStep(idx, activeScale.freqsHz[idx] ?? 261.63)
                }
              >
                {noteName}
              </button>
            ))}
          </div>

          <p className="lab-caption-note">{activeScale.explanation}</p>

          <button
            type="button"
            data-testid="scale-play-btn"
            className="lab-btn lab-btn--emerald"
            onClick={handlePlayScale}
          >
            <Play size={16} aria-hidden="true" />
            <span>Skála lejátszása ({activeScale.shortLabel})</span>
          </button>
        </article>
      </div>
      )}
    </section>
  );
}
