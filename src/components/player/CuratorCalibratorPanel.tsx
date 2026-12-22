import { useEffect, useMemo, useState } from 'react';
import { ClipboardCopy, Clock, RotateCcw, Sliders } from 'lucide-react';
import type { StampSectionResult } from '../../hooks/useSynchronizedPlayer';
import type { ResolvedRecording } from '../../services/structureSync';
import type { FormalSection } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';

export interface CuratorCalibratorPanelProps {
  readonly formalSections: readonly FormalSection[];
  readonly recording: ResolvedRecording;
  readonly currentTimeSec: number;
  readonly onStampSectionStart: (sectionId: string) => StampSectionResult;
  readonly onResetTimings: () => void;
}

export function CuratorCalibratorPanel({
  formalSections,
  recording,
  currentTimeSec,
  onStampSectionStart,
  onResetTimings,
}: CuratorCalibratorPanelProps) {
  const [feedback, setFeedback] = useState<{
    readonly tone: 'idle' | 'success' | 'error';
    readonly text: string;
  }>({ tone: 'idle', text: '' });

  useEffect(() => {
    setFeedback({ tone: 'idle', text: '' });
  }, [recording.id]);

  const timingBySectionId = useMemo(
    () =>
      new Map(
        recording.sectionTimings.map((timing) => [timing.sectionId, timing]),
      ),
    [recording.sectionTimings],
  );

  const jsonOutput = useMemo(
    () => JSON.stringify(recording.sectionTimings, null, 2),
    [recording.sectionTimings],
  );

  const formattedCurrentTime = formatTime(currentTimeSec, { padMinutes: true });

  const handleStamp = (sectionId: string) => {
    const result = onStampSectionStart(sectionId);
    setFeedback({
      tone: result.ok ? 'success' : 'error',
      text: result.message,
    });
  };

  const handleCopyJson = async () => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(jsonOutput);
        setFeedback({
          tone: 'success',
          text: 'Az időbélyeg-konfiguráció a vágólapra másolva.',
        });
        return;
      }
      setFeedback({
        tone: 'success',
        text: 'A konfiguráció készen áll másolásra az alábbi JSON dobozból.',
      });
    } catch {
      setFeedback({
        tone: 'error',
        text: 'A vágólapra másolás nem engedélyezett, másolja ki a lenti mezőből.',
      });
    }
  };

  const handleReset = () => {
    onResetTimings();
    setFeedback({
      tone: 'success',
      text: 'Az alapértelmezett kurátori időbélyegek visszaállítva.',
    });
  };

  return (
    <section
      data-testid="curator-calibrator-panel"
      className="curator-panel"
      aria-labelledby="curator-panel-heading"
    >
      <header className="curator-panel__header">
        <div>
          <span className="salon-kicker">Kurátori műhely</span>
          <h3 id="curator-panel-heading" className="curator-panel__title">
            <Sliders size={18} aria-hidden="true" />
            <span>Időbélyeg-kalibráló ({recording.performerSummary})</span>
          </h3>
        </div>
        <span className="curator-panel__clock tabular-nums">
          <Clock size={15} aria-hidden="true" />
          <span>Aktuális pozíció: {formattedCurrentTime}</span>
        </span>
      </header>

      <p className="curator-panel__desc">
        Hallgatás közben egyetlen kattintással rögzítheti az aktuális lejátszási
        pozíciót bármely formai szakasz kezdeteként. A rendszer automatikusan
        hozzáigazítja az előző szakasz végét, és elmenti a helyi böngészőbe.
      </p>

      <div className="curator-panel__rows">
        {formalSections.map((section) => {
          const timing = timingBySectionId.get(section.id);
          const startLabel = timing
            ? formatTime(timing.startSec, { padMinutes: true })
            : '00:00';
          const endLabel = timing
            ? formatTime(timing.endSec, { padMinutes: true })
            : '00:00';

          return (
            <div key={section.id} className="curator-panel__row">
              <div className="curator-panel__row-info">
                <strong className="curator-panel__section-name">
                  {section.order}. {section.title}
                </strong>
                <span className="curator-panel__section-times tabular-nums">
                  Kezdet: {startLabel} · Vég: {endLabel}
                </span>
              </div>

              <button
                type="button"
                data-testid="curator-stamp-section-btn"
                data-section-id={section.id}
                className="salon-btn"
                onClick={() => handleStamp(section.id)}
              >
                <span className="tabular-nums">
                  Kezdet rögzítése itt ({formattedCurrentTime})
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="curator-panel__actions">
        <button
          type="button"
          data-testid="curator-copy-json-btn"
          className="salon-btn salon-btn--primary"
          onClick={() => void handleCopyJson()}
        >
          <ClipboardCopy size={16} aria-hidden="true" />
          <span>Időbélyeg-konfiguráció másolása (TS/JSON)</span>
        </button>

        <button
          type="button"
          data-testid="curator-reset-timings-btn"
          className="salon-btn"
          disabled={!recording.hasCustomTimingOverride}
          onClick={handleReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Alapértelmezett időbélyegek visszaállítása</span>
        </button>
      </div>

      {feedback.tone !== 'idle' && (
        <p
          role="status"
          data-testid="curator-feedback"
          className={`curator-panel__feedback curator-panel__feedback--${feedback.tone}`}
        >
          {feedback.text}
        </p>
      )}

      <div className="curator-panel__code-wrap">
        <span className="curator-panel__code-label">
          Aktuális sectionTimings konfiguráció (JSON / TypeScript):
        </span>
        <pre
          data-testid="curator-json-output"
          className="curator-panel__code tabular-nums"
        >
          {jsonOutput}
        </pre>
      </div>
    </section>
  );
}
