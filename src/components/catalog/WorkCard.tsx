import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Play, Star } from 'lucide-react';
import {
  ERA_LABELS,
  GENRE_LABELS,
  formatWorkComposers,
  getComposerById,
} from '../../data/salonCatalog';
import { getWorkVisualMedia } from '../../data/visualMedia';
import { formatHistoricalYear } from '../../services/historicalDate';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface WorkCardProps {
  readonly work: MusicalWork;
  readonly onOpenDetails: (
    work: MusicalWork,
    triggerEl: HTMLButtonElement | null,
  ) => void;
}

export function WorkCard({ work, onOpenDetails }: WorkCardProps) {
  const { isWorkListened, isWorkFavorite, toggleWorkFavorite, openWorkInPlayer } =
    useSalonState();
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
  }, [work.id]);

  const composer = getComposerById(work.composerId);
  const listened = isWorkListened(work.id);
  const favorite = isWorkFavorite(work.id);
  const media = getWorkVisualMedia(work.id);
  const showCover = Boolean(media && !coverFailed);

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

              {favorite && (
                <span
                  data-testid="work-card-favorite-badge"
                  className="salon-badge work-card__cover-pill work-card__cover-pill--favorite"
                >
                  <Star
                    size={14}
                    aria-hidden="true"
                    className="favorite-star-icon--filled"
                  />
                  <span>Kedvenc</span>
                </span>
              )}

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
                {formatWorkComposers(work, 'full')} (
                {formatHistoricalYear(work.compositionYear)})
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
            aria-haspopup="dialog"
            onClick={(event) => onOpenDetails(work, event.currentTarget)}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>Részletek</span>
          </button>

          <button
            type="button"
            data-testid="work-card-favorite-toggle"
            className="salon-btn work-card__favorite-btn"
            aria-pressed={favorite}
            data-active={String(favorite)}
            aria-label={
              favorite
                ? `${work.shortTitle} eltávolítása a kedvencekből`
                : `${work.shortTitle} hozzáadása a kedvencekhez`
            }
            title={favorite ? 'Eltávolítás a kedvencekből' : 'Hozzáadás a kedvencekhez'}
            onClick={() => toggleWorkFavorite(work.id)}
          >
            <Star
              size={17}
              aria-hidden="true"
              className={favorite ? 'favorite-star-icon--filled' : undefined}
            />
          </button>
        </div>
      </div>
    </article>
  );
}
