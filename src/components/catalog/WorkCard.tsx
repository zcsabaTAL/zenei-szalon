import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Disc3,
  Play,
} from 'lucide-react';
import {
  ERA_LABELS,
  GENRE_LABELS,
  getComposerById,
} from '../../data/salonCatalog';
import { getWorkVisualMedia } from '../../data/visualMedia';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { formatMinutesHu } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface WorkCardProps {
  readonly work: MusicalWork;
}

export function WorkCard({ work }: WorkCardProps) {
  const {
    state,
    isWorkListened,
    toggleWorkListened,
    openWorkInPlayer,
  } = useSalonState();

  const [coverFailed, setCoverFailed] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
    setIsDetailsOpen(false);
  }, [work.id]);

  const composer = getComposerById(work.composerId);
  const listened = isWorkListened(work.id);
  const media = getWorkVisualMedia(work.id);
  const showCover = Boolean(media && !coverFailed);
  const detailsPanelId = `work-details-${work.id}`;

  return (
    <article
      data-testid="work-card"
      data-work-id={work.id}
      className="work-card"
    >
      {showCover && media && (
        <button
          type="button"
          data-testid="work-card-cover-btn"
          className="work-card__cover-btn"
          aria-label={`${work.title} megnyitása a Hallgatóteremben`}
          onClick={() => openWorkInPlayer(work.id)}
        >
          <span
            data-testid={`work-cover-${work.id}`}
            className="work-card__cover"
          >
            <img
              src={media.coverPath}
              alt={media.coverAlt}
              loading="lazy"
              decoding="async"
              className="work-card__cover-img"
              style={{
                objectPosition: media.coverObjectPosition ?? 'center center',
              }}
              onError={() => setCoverFailed(true)}
            />
            <span className="work-card__cover-vignette" aria-hidden="true" />
            <span className="work-card__cover-overlay">
              <span className="work-card__pills">
                <span className="salon-badge work-card__cover-pill">
                  {ERA_LABELS[work.era]}
                </span>
                <span className="salon-badge work-card__cover-pill work-card__cover-pill--genre">
                  {GENRE_LABELS[work.genre]}
                </span>
              </span>

              {listened && (
                <span
                  data-testid="work-card-listened-badge"
                  className="salon-badge work-card__cover-pill work-card__cover-pill--listened"
                >
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Meghallgatva</span>
                </span>
              )}
            </span>

            <span className="work-card__cover-play" aria-hidden="true">
              <Play size={18} />
              <span>Megnyitás</span>
            </span>

            <span className="work-card__cover-caption">
              {media.coverCaption}
            </span>
          </span>
        </button>
      )}

      <div className="work-card__body">
        {!showCover && (
          <div className="work-card__top-meta">
            <div className="work-card__pills">
              <span className="salon-badge salon-badge--era">
                {ERA_LABELS[work.era]}
              </span>
              <span className="salon-badge salon-badge--genre">
                {GENRE_LABELS[work.genre]}
              </span>
            </div>

            {listened && (
              <span
                data-testid="work-card-listened-badge"
                className="salon-badge salon-badge--listened"
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>Meghallgatva</span>
              </span>
            )}
          </div>
        )}

        <div className="work-card__heading-group">
          {composer && (
            <div className="work-card__composer-row">
              <PortraitAvatar
                name={composer.fullName}
                portrait={composer.portrait}
                size="sm"
              />
              <p className="work-card__composer">
                {composer.fullName} ({work.compositionYear})
              </p>
            </div>
          )}
          <h3 data-testid="work-card-title" className="work-card__title">
            <button
              type="button"
              data-testid="work-card-title-btn"
              className="work-card__title-btn"
              onClick={() => openWorkInPlayer(work.id)}
            >
              {work.title}
            </button>
          </h3>
        </div>

        <div className="work-card__actions">
          <button
            type="button"
            data-testid="work-card-open-btn"
            className="salon-btn salon-btn--primary work-card__open-btn"
            onClick={() => openWorkInPlayer(work.id)}
          >
            <Play size={18} aria-hidden="true" />
            <span>Hallgatás</span>
          </button>

          <button
            type="button"
            data-testid="work-card-details-toggle"
            className="salon-btn work-card__details-btn"
            aria-expanded={isDetailsOpen}
            aria-controls={detailsPanelId}
            data-active={String(isDetailsOpen)}
            onClick={() => setIsDetailsOpen((prev) => !prev)}
          >
            <span>{isDetailsOpen ? 'Kevesebb' : 'Részletek'}</span>
            <ChevronDown
              size={17}
              aria-hidden="true"
              className="work-card__details-chevron"
              data-open={String(isDetailsOpen)}
            />
          </button>
        </div>

        <div
          id={detailsPanelId}
          className="work-card__details-host"
          hidden={!isDetailsOpen}
        >
          {isDetailsOpen && (
            <div data-testid="work-card-details" className="work-card__details">
              <dl className="work-card__facts tabular-nums">
                <div className="work-card__fact">
                  <dt>Hangnem</dt>
                  <dd>{work.keySignature}</dd>
                </div>
                <div className="work-card__fact">
                  <dt>Időtartam</dt>
                  <dd>{formatMinutesHu(work.estimatedDurationMin)}</dd>
                </div>
                <div className="work-card__fact">
                  <dt>Felvételek</dt>
                  <dd>
                    <Disc3 size={15} aria-hidden="true" />
                    <span>
                      {work.recordings.length} hitelesített felvétel (
                      {work.formalSections.length} formai egység)
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="work-card__synopses">
                <div className="work-card__musicological">
                  <span className="work-card__layer-label">
                    Zenetudományi szinopszis
                  </span>
                  <p className="essay-prose work-card__synopsis-text">
                    {work.synopsisMusicological}
                  </p>
                </div>

                {state.showLaymanLayer && (
                  <aside
                    data-testid="work-card-layman-synopsis"
                    className="work-card__layman"
                    aria-label="Közérthető kalauz"
                  >
                    <div className="work-card__layman-header">
                      <BookOpen size={16} aria-hidden="true" />
                      <span>Közérthető kalauz</span>
                    </div>
                    <p className="essay-prose work-card__layman-text">
                      {work.synopsisLayman}
                    </p>
                  </aside>
                )}
              </div>

              <button
                type="button"
                data-testid="work-card-listened-toggle"
                className="salon-btn work-card__listened-btn"
                aria-pressed={listened}
                data-active={String(listened)}
                onClick={() => toggleWorkListened(work.id)}
              >
                {listened ? (
                  <>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>Meghallgatottként jelölve</span>
                  </>
                ) : (
                  <>
                    <Circle size={18} aria-hidden="true" />
                    <span>Megjelölés meghallgatottként</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
