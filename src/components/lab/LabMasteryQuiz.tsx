import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  LAB_BADGES,
  LAB_QUIZ_QUESTIONS,
  type LabBadgeId,
  type LabQuizOption,
  type LabQuizQuestion,
} from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import { LabCollapseButton } from './LabCollapseButton';

export interface LabMasteryQuizProps {
  readonly unlockedBadges: ReadonlySet<LabBadgeId>;
  readonly onBeforePlaySound: () => void;
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

export function LabMasteryQuiz({
  unlockedBadges,
  onBeforePlaySound,
  isCollapsed = false,
  onToggleCollapse,
}: LabMasteryQuizProps) {
  const [questionQueue, setQuestionQueue] = useState<readonly LabQuizQuestion[]>(
    () => LAB_QUIZ_QUESTIONS,
  );
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [correctIds, setCorrectIds] = useState<readonly string[]>([]);
  const [missedIds, setMissedIds] = useState<readonly string[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = questionQueue[currentIdx];
  const selectedOption: LabQuizOption | undefined = currentQuestion?.options.find(
    (opt) => opt.id === selectedOptionId,
  );

  const handleChooseOption = (option: LabQuizOption) => {
    if (!currentQuestion || selectedOptionId !== null) {
      return;
    }
    setSelectedOptionId(option.id);
    onBeforePlaySound();
    if (option.isCorrect) {
      labAudioEngine.playFeedbackChime('correct');
      setCorrectIds((prev) =>
        prev.includes(currentQuestion.id)
          ? prev
          : [...prev, currentQuestion.id],
      );
      setMissedIds((prev) => prev.filter((id) => id !== currentQuestion.id));
    } else {
      labAudioEngine.playFeedbackChime('gentle');
      setMissedIds((prev) =>
        prev.includes(currentQuestion.id)
          ? prev
          : [...prev, currentQuestion.id],
      );
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questionQueue.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRetryMissed = () => {
    const missedQuestions = LAB_QUIZ_QUESTIONS.filter((q) =>
      missedIds.includes(q.id),
    );
    if (missedQuestions.length === 0) {
      handleRestartAll();
      return;
    }
    setQuestionQueue(missedQuestions);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setIsFinished(false);
  };

  const handleRestartAll = () => {
    setQuestionQueue(LAB_QUIZ_QUESTIONS);
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setCorrectIds([]);
    setMissedIds([]);
    setIsFinished(false);
  };

  const totalMasterCount = LAB_QUIZ_QUESTIONS.length;
  const masterScore = correctIds.length;

  return (
    <section
      id="lab-quiz"
      data-testid="lab-quiz"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card lab-quiz-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-quiz-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--teal">
              {totalMasterCount} kérdéses kihívás
            </span>
            <h3 id="lab-quiz-title" className="lab-module-card__title">
              Hanglabor Mester-kvíz
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-quiz"
              moduleTitle="Hanglabor Mester-kvíz"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={masterScore}
              totalCount={totalMasterCount}
              countUnitLabel="helyes"
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Nincs időkorlát és nincs csapda! Minden válasz után rögtön megkapod az{' '}
            <strong>„aha!” magyarázatot</strong>, a végén pedig csak az elrontott
            kérdéseket is újrapróbálhatod.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <>

      {!isFinished && currentQuestion ? (
        <div className="lab-quiz-stage">
          <div className="lab-quiz-status-row">
            <div
              className="lab-quiz-dots"
              aria-label={`Kérdés ${currentIdx + 1} / ${questionQueue.length}`}
            >
              {questionQueue.map((q, idx) => (
                <span
                  key={q.id}
                  className={`lab-quiz-dot${
                    idx === currentIdx
                      ? ' lab-quiz-dot--current'
                      : idx < currentIdx
                        ? ' lab-quiz-dot--done'
                        : ''
                  }`}
                />
              ))}
            </div>
            <span
              data-testid="lab-quiz-score"
              className="lab-quiz-score tabular-nums"
            >
              Pontszám: {masterScore} / {totalMasterCount}
            </span>
          </div>

          <h4 data-testid="lab-quiz-prompt" className="lab-quiz-prompt">
            {currentQuestion.prompt}
          </h4>

          <div
            className="lab-quiz-options"
            role="group"
            aria-label="Válaszlehetőségek"
          >
            {currentQuestion.options.map((option, optIdx) => {
              const isChosen = selectedOptionId === option.id;
              const isRevealed = selectedOptionId !== null;
              let stateClass = '';
              if (isRevealed) {
                if (option.isCorrect) {
                  stateClass = ' lab-quiz-option--correct';
                } else if (isChosen) {
                  stateClass = ' lab-quiz-option--gentle';
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  data-testid={`lab-quiz-option-${optIdx}`}
                  data-correct={String(option.isCorrect)}
                  disabled={isRevealed}
                  className={`lab-quiz-option${stateClass}`}
                  onClick={() => handleChooseOption(option)}
                >
                  <span className="lab-quiz-option__letter">
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="lab-quiz-option__text">{option.label}</span>
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              data-testid="lab-quiz-feedback"
              role="status"
              aria-live="polite"
              className={`lab-quiz-feedback${
                selectedOption.isCorrect
                  ? ' lab-quiz-feedback--correct'
                  : ' lab-quiz-feedback--gentle'
              }`}
            >
              <div className="lab-quiz-feedback__title">
                {selectedOption.isCorrect ? (
                  <>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Szuper, pontos válasz!</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} aria-hidden="true" />
                    <span>Jó gondolat, nézzük meg a titkát:</span>
                  </>
                )}
              </div>
              <p className="lab-quiz-feedback__text">
                {selectedOption.feedback}
              </p>

              <button
                type="button"
                data-testid="lab-quiz-next-btn"
                className="lab-btn lab-btn--teal"
                onClick={handleNext}
              >
                <span>
                  {currentIdx + 1 < questionQueue.length
                    ? 'Következő kérdés'
                    : 'Eredmény megtekintése'}
                </span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          data-testid="lab-quiz-summary"
          className="lab-quiz-summary"
          role="region"
          aria-label="Kvíz összegzés"
        >
          <div className="lab-quiz-summary__hero">
            <Trophy size={32} aria-hidden="true" className="lab-quiz-summary__icon" />
            <div>
              <h4 className="lab-quiz-summary__title">
                {masterScore === totalMasterCount
                  ? 'Hibátlan Hanglabor Mester eredmény!'
                  : `Remek munka! Eredményed: ${masterScore} / ${totalMasterCount}`}
              </h4>
              <p className="lab-micro-text">
                {missedIds.length > 0
                  ? `Már csak ${missedIds.length} kérdést érdemes még egyszer kipróbálnod a 100%-hoz.`
                  : 'Minden zenei titkot sikeresen megfejtettél!'}
              </p>
            </div>
          </div>

          <div className="lab-quiz-summary__badges">
            <span className="lab-quiz-summary__badges-label">
              Megszerzett jelvényeid ({unlockedBadges.size} / {LAB_BADGES.length}):
            </span>
            <div className="lab-hud__badges">
              {LAB_BADGES.map((badge) => {
                const unlocked = unlockedBadges.has(badge.id);
                return (
                  <span
                    key={badge.id}
                    className={`lab-badge-chip${unlocked ? ' lab-badge-chip--unlocked' : ''}`}
                  >
                    <Award size={14} aria-hidden="true" />
                    <span>{badge.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="lab-quiz-summary__actions">
            {missedIds.length > 0 && (
              <button
                type="button"
                data-testid="lab-quiz-retry-missed-btn"
                className="lab-btn lab-btn--amber"
                onClick={handleRetryMissed}
              >
                <RefreshCw size={16} aria-hidden="true" />
                <span>Elrontott kérdések újrapróbálása ({missedIds.length})</span>
              </button>
            )}

            <button
              type="button"
              data-testid="lab-quiz-restart-btn"
              className="lab-btn lab-btn--teal"
              onClick={handleRestartAll}
            >
              <RefreshCw size={16} aria-hidden="true" />
              <span>Kvíz újrakezdése</span>
            </button>
          </div>
        </div>
      )}
      </>
      )}
    </section>
  );
}
