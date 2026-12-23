import type { SectionSyncSnapshot } from '../../services/structureSync';
import type { FormalSection, SectionTiming } from '../../types/musicology';
import { formatTimeRange } from '../../utils/formatTime';

export interface FormMapTimelineProps {
  readonly formalSections: readonly FormalSection[];
  readonly sectionTimings: readonly SectionTiming[];
  readonly sectionSync: SectionSyncSnapshot;
  readonly onSeekToSection: (sectionId: string) => void;
}

export function FormMapTimeline({
  formalSections,
  sectionTimings,
  sectionSync,
  onSeekToSection,
}: FormMapTimelineProps) {
  const timingBySectionId = new Map<string, SectionTiming>(
    sectionTimings.map((timing) => [timing.sectionId, timing]),
  );

  const totalMappedDuration = sectionTimings.reduce(
    (sum, item) => sum + Math.max(1, item.endSec - item.startSec),
    0,
  );
  const isDense = formalSections.length > 8;

  return (
    <section
      data-testid="form-map"
      className="form-map"
      aria-label="Formai térkép és szakasznavigáció"
    >
      <div className="form-map__header">
        <div className="form-map__header-top">
          <div>
            <span className="salon-kicker">Formai térkép</span>
            <h3 className="form-map__title">
              Tételek és szerkezeti szakaszok ({formalSections.length})
            </h3>
          </div>
          <span className="form-map__progress-label tabular-nums">
            Összesített haladás: {Math.round(sectionSync.overallProgressRatio * 100)}%
          </span>
        </div>

        {formalSections.length > 1 && (
          <p
            data-testid="player-step-2-cue"
            className="player-step-cue player-step-cue--inline"
          >
            <span className="player-step-cue__badge">2. lépés</span>
            <span className="player-step-cue__text">
              Kattints bármelyik tételre vagy szakaszra az azonnali ugráshoz
            </span>
          </p>
        )}
      </div>

      <div
        className={`form-map__pills${isDense ? ' form-map__pills--dense' : ''}`}
        data-dense={String(isDense)}
        role="group"
        aria-label="Formai szakaszok"
      >
        {formalSections.map((section) => {
          const timing = timingBySectionId.get(section.id);
          const isActive = sectionSync.activeSection?.id === section.id;
          const durationSec = timing
            ? Math.max(1, timing.endSec - timing.startSec)
            : 1;
          const proportionalWeight =
            totalMappedDuration > 0
              ? Math.max(1, Math.round((durationSec / totalMappedDuration) * 10))
              : 1;

          return (
            <button
              key={section.id}
              type="button"
              data-testid="form-section-pill"
              data-section-id={section.id}
              data-active={isActive ? 'true' : 'false'}
              aria-current={isActive ? 'step' : undefined}
              className="form-map__pill"
              style={isDense ? undefined : { flexGrow: proportionalWeight }}
              onClick={() => onSeekToSection(section.id)}
            >
              <span className="form-map__pill-top">
                <span className="form-map__pill-order tabular-nums">
                  {section.order}.
                </span>
                <span className="form-map__pill-time tabular-nums">
                  {timing
                    ? formatTimeRange(timing.startSec, timing.endSec, {
                        padMinutes: true,
                      })
                    : '00:00 - 00:00'}
                </span>
              </span>

              <span className="form-map__pill-title">{section.title}</span>
              <span className="form-map__pill-key">{section.keySignature}</span>

              <span className="form-map__pill-bar" aria-hidden="true">
                <span
                  className="form-map__pill-bar-fill"
                  style={{
                    width: isActive
                      ? `${Math.round(sectionSync.sectionProgressRatio * 100)}%`
                      : '0%',
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
