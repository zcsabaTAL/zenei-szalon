import {
  Award,
  BookOpen,
  Clock,
  Disc3,
  ExternalLink,
  Headphones,
  UserCheck,
} from 'lucide-react';
import {
  PERFORMERS,
  SALON_WORKS,
  getComposerById,
} from '../../data/salonCatalog';
import type { MusicalWork, Recording } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface PerformersPillarProps {
  readonly selectedPerformerId: string;
  readonly showLaymanLayer: boolean;
  readonly onSelectPerformer: (performerId: string) => void;
  readonly onOpenRecording: (workId: string, recordingId: string) => void;
}

interface PerformerRecordingItem {
  readonly work: MusicalWork;
  readonly recording: Recording;
}

function getRecordingsForPerformer(
  performerId: string,
): readonly PerformerRecordingItem[] {
  const items: PerformerRecordingItem[] = [];
  for (const work of SALON_WORKS) {
    for (const recording of work.recordings) {
      if (recording.performerIds.includes(performerId)) {
        items.push({ work, recording });
      }
    }
  }
  return items;
}

function formatPerformerYears(birthYear: number, deathYear?: number): string {
  return deathYear ? `${birthYear} - ${deathYear}` : `${birthYear} -`;
}

export function PerformersPillar({
  selectedPerformerId,
  showLaymanLayer,
  onSelectPerformer,
  onOpenRecording,
}: PerformersPillarProps) {
  const activePerformer =
    PERFORMERS.find((performer) => performer.id === selectedPerformerId) ??
    PERFORMERS[0];

  if (!activePerformer) {
    return null;
  }

  const activeRecordings = getRecordingsForPerformer(activePerformer.id);

  return (
    <div className="knowledge-master-detail">
      <div
        className="knowledge-master-list"
        role="region"
        aria-label="Karmesterek és előadók listája"
      >
        {PERFORMERS.map((performer) => {
          const isSelected = performer.id === activePerformer.id;
          const recordingCount = getRecordingsForPerformer(performer.id).length;

          return (
            <button
              key={performer.id}
              type="button"
              data-testid="performer-card"
              data-performer-id={performer.id}
              data-active={String(isSelected)}
              aria-pressed={isSelected}
              className={`knowledge-list-card${isSelected ? ' knowledge-list-card--active' : ''}`}
              onClick={() => onSelectPerformer(performer.id)}
            >
              <div className="knowledge-list-card__media-row">
                <PortraitAvatar
                  name={performer.name}
                  portrait={performer.portrait}
                  size="md"
                />
                <div className="knowledge-list-card__media-body">
                  <div className="knowledge-list-card__top">
                    <span className="salon-badge salon-badge--era">
                      {performer.role}
                    </span>
                    <span className="knowledge-list-card__meta tabular-nums">
                      {formatPerformerYears(
                        performer.birthYear,
                        performer.deathYear,
                      )}
                    </span>
                  </div>
                  <h3 className="knowledge-list-card__title">
                    {performer.name}
                  </h3>
                </div>
              </div>
              <p className="knowledge-list-card__excerpt">
                {performer.activeTradition}
              </p>
              <span className="knowledge-list-card__footer">
                <Disc3 size={14} aria-hidden="true" />
                <span>{recordingCount} felvétel az Interpretációs laborban</span>
              </span>
            </button>
          );
        })}
      </div>

      <article
        data-testid="performer-detail-panel"
        className="knowledge-detail-panel"
        aria-labelledby="performer-detail-heading"
      >
        <header className="knowledge-detail-panel__header knowledge-detail-panel__header--with-portrait">
          <div className="knowledge-detail-hero">
            <PortraitAvatar
              name={activePerformer.name}
              portrait={activePerformer.portrait}
              size="lg"
              showCaption
              className="knowledge-detail-hero__portrait"
            />
            <div className="knowledge-detail-hero__meta">
              <div className="knowledge-detail-panel__badges">
                <span className="salon-badge salon-badge--era">
                  {activePerformer.role}
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  {formatPerformerYears(
                    activePerformer.birthYear,
                    activePerformer.deathYear,
                  )}
                </span>
              </div>
              <h3
                id="performer-detail-heading"
                className="knowledge-detail-panel__title"
              >
                {activePerformer.name}
              </h3>
              <p className="knowledge-detail-panel__tradition">
                <UserCheck size={16} aria-hidden="true" />
                <span>{activePerformer.activeTradition}</span>
              </p>
              <dl className="knowledge-bio-facts knowledge-bio-facts--compact">
                <div className="knowledge-bio-facts__item">
                  <dt>Származás</dt>
                  <dd>{activePerformer.nationalityOrOrigin}</dd>
                </div>
                <div className="knowledge-bio-facts__item">
                  <dt>Életévek</dt>
                  <dd className="tabular-nums">
                    {formatPerformerYears(
                      activePerformer.birthYear,
                      activePerformer.deathYear,
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <section className="knowledge-detail-section">
          <span className="knowledge-layer-label">Művészi portré</span>
          <p className="essay-prose knowledge-detail-prose">
            {activePerformer.artisticProfile}
          </p>
        </section>

        {showLaymanLayer && (
          <div
            data-testid="layman-callout"
            className="knowledge-layman-callout"
          >
            <div className="knowledge-layman-callout__header">
              <BookOpen size={17} aria-hidden="true" />
              <span>Közérthető megközelítés</span>
            </div>
            <p className="knowledge-layman-callout__text">
              {activePerformer.laymanProfile}
            </p>
          </div>
        )}

        <section
          data-testid="performer-career-highlights"
          className="knowledge-detail-section"
        >
          <h4 className="knowledge-subheading">
            <Award size={16} aria-hidden="true" />
            <span>Pályafutás és művészi állomások</span>
          </h4>
          <ul className="knowledge-bullet-list">
            {activePerformer.careerHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>

        <section className="knowledge-detail-section">
          <h4 className="knowledge-subheading">
            <Disc3 size={16} aria-hidden="true" />
            <span>Felvételei az Interpretációs laborban</span>
          </h4>
          <div className="knowledge-work-link-list">
            {activeRecordings.map(({ work, recording }) => {
              const composer = getComposerById(work.composerId);

              return (
                <div
                  key={recording.id}
                  className="knowledge-work-link-card"
                >
                  <div className="knowledge-work-link-card__info">
                    <div className="knowledge-work-link-card__meta">
                      <span className="salon-badge salon-badge--era tabular-nums">
                        {recording.recordingYear}
                      </span>
                      <span className="salon-badge salon-badge--genre">
                        {composer?.shortName ?? work.composerId}
                      </span>
                      <span className="knowledge-duration-meta tabular-nums">
                        <Clock size={14} aria-hidden="true" />
                        <span>
                          {formatTime(recording.totalDurationSec, {
                            padMinutes: true,
                          })}
                        </span>
                      </span>
                    </div>
                    <h5 className="knowledge-work-link-card__title">
                      {work.title}
                    </h5>
                    <p className="knowledge-work-link-card__venue">
                      {recording.ensembleOrInstrument} · {recording.labelOrVenue}
                    </p>
                    <p className="knowledge-work-link-card__context">
                      {recording.interpretationCharacter}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-testid="performer-open-recording-btn"
                    data-recording-id={recording.id}
                    className="salon-btn salon-btn--primary"
                    onClick={() => onOpenRecording(work.id, recording.id)}
                  >
                    <Headphones size={16} aria-hidden="true" />
                    <span>Felvétel megnyitása az Interpretációs laborban</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <footer
          data-testid="performer-wikipedia-attribution"
          className="knowledge-wiki-footer"
        >
          <div className="knowledge-wiki-footer__info">
            <Award size={16} aria-hidden="true" />
            <span>
              Életrajzi adatok forrása: Wikipédia (CC BY-SA 4.0)
            </span>
          </div>
          <a
            href={activePerformer.wikipediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="performer-wikipedia-link"
            className="knowledge-wiki-footer__link"
          >
            <span>Wikipédia szócikk</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </footer>
      </article>
    </div>
  );
}
