import { useEffect, useId, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Disc3,
  ExternalLink,
  Landmark,
  Play,
  Star,
  X,
} from 'lucide-react';
import { getHungarianConnectionForWork } from '../../data/hungarianConnections';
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
import { formatMinutesHu } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface WorkDetailModalProps {
  readonly work: MusicalWork | null;
  readonly onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function WorkDetailModal({ work, onClose }: WorkDetailModalProps) {
  const {
    state,
    isWorkListened,
    toggleWorkListened,
    isWorkFavorite,
    toggleWorkFavorite,
    openWorkInPlayer,
  } = useSalonState();

  const [coverFailed, setCoverFailed] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    setCoverFailed(false);
  }, [work?.id]);

  useEffect(() => {
    if (!work) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const modal = modalRef.current;
      if (!modal) {
        return;
      }

      const focusable = Array.from(
        modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (element) =>
          !element.hasAttribute('disabled') &&
          element.getAttribute('aria-hidden') !== 'true' &&
          element.tabIndex !== -1,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !modal.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !modal.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [work, onClose]);

  if (!work) {
    return null;
  }

  const composer = getComposerById(work.composerId);
  const listened = isWorkListened(work.id);
  const favorite = isWorkFavorite(work.id);
  const media = getWorkVisualMedia(work.id);
  const showCover = Boolean(media && !coverFailed);
  const hungarianConnection = getHungarianConnectionForWork(work.id);

  const handleOpenInPlayer = () => {
    onClose();
    openWorkInPlayer(work.id);
  };

  return (
    <div
      data-testid="work-detail-backdrop"
      className="work-detail-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        data-testid="work-detail-modal"
        data-work-id={work.id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="work-detail-modal"
      >
        <div className="work-detail-modal__scroll">
          {showCover && media ? (
            <div className="work-detail-modal__cover">
              <img
                src={media.coverPath}
                alt={media.coverAlt}
                decoding="async"
                className="work-detail-modal__cover-img"
                style={{
                  objectPosition: media.coverObjectPosition ?? 'center center',
                }}
                onError={() => setCoverFailed(true)}
              />
              <span
                className="work-detail-modal__cover-vignette"
                aria-hidden="true"
              />
              <div className="work-detail-modal__cover-top">
                <div className="work-card__pills">
                  <span className="salon-badge work-card__cover-pill">
                    {ERA_LABELS[work.era]}
                  </span>
                  <span className="salon-badge work-card__cover-pill work-card__cover-pill--genre">
                    {GENRE_LABELS[work.genre]}
                  </span>
                  {listened && (
                    <span
                      data-testid="work-detail-listened-badge"
                      className="salon-badge work-card__cover-pill work-card__cover-pill--listened"
                    >
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>Meghallgatva</span>
                    </span>
                  )}
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  data-testid="work-detail-modal-close"
                  className="salon-btn work-detail-modal__close-btn work-detail-modal__close-btn--over-cover"
                  aria-label="Mű részleteinek bezárása"
                  onClick={onClose}
                >
                  <X size={18} aria-hidden="true" />
                  <span>Bezárás</span>
                </button>
              </div>

              <p className="work-detail-modal__cover-caption">
                {media.coverCaption}
              </p>
            </div>
          ) : (
            <div className="work-detail-modal__fallback-header">
              <div className="work-card__pills">
                <span className="salon-badge salon-badge--era">
                  {ERA_LABELS[work.era]}
                </span>
                <span className="salon-badge salon-badge--genre">
                  {GENRE_LABELS[work.genre]}
                </span>
                {listened && (
                  <span
                    data-testid="work-detail-listened-badge"
                    className="salon-badge salon-badge--listened"
                  >
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>Meghallgatva</span>
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                data-testid="work-detail-modal-close"
                className="salon-btn work-detail-modal__close-btn"
                aria-label="Mű részleteinek bezárása"
                onClick={onClose}
              >
                <X size={18} aria-hidden="true" />
                <span>Bezárás</span>
              </button>
            </div>
          )}

          <div className="work-detail-modal__body">
            <header className="work-detail-modal__heading-group">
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
              <h2 id={titleId} className="work-detail-modal__title">
                {work.title}
              </h2>
            </header>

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

            {hungarianConnection && (
              <section
                data-testid="modal-hungarian-connection"
                className="work-detail-modal__hungarian"
                aria-labelledby="modal-hungarian-heading"
              >
                <div className="work-detail-modal__hungarian-head">
                  <span className="work-detail-modal__hungarian-kicker">
                    <Landmark size={15} aria-hidden="true" />
                    <span>Magyar vonatkozás</span>
                  </span>
                  <h3
                    id="modal-hungarian-heading"
                    className="work-detail-modal__hungarian-title"
                  >
                    {hungarianConnection.headline}
                  </h3>
                </div>

                <ul className="work-detail-modal__hungarian-list">
                  {hungarianConnection.triviaBullets
                    .slice(0, 2)
                    .map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                </ul>

                {hungarianConnection.sources[0] && (
                  <a
                    href={hungarianConnection.sources[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="modal-hungarian-source-link"
                    className="work-detail-modal__hungarian-link"
                  >
                    <span className="work-detail-modal__hungarian-tag">
                      {hungarianConnection.sources[0].sourceType === 'mek-oszk'
                        ? 'MEK OSZK'
                        : 'Wikipédia HU'}
                    </span>
                    <span>{hungarianConnection.sources[0].label}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </section>
            )}
          </div>
        </div>

        <footer className="work-detail-modal__footer">
          <button
            type="button"
            data-testid="work-detail-modal-open-btn"
            className="salon-btn salon-btn--primary work-detail-modal__open-btn"
            onClick={handleOpenInPlayer}
          >
            <Play size={18} aria-hidden="true" />
            <span>Hallgatás és elemzés indítása</span>
          </button>

          <button
            type="button"
            data-testid="work-detail-favorite-toggle"
            className="salon-btn work-detail-modal__favorite-btn"
            aria-pressed={favorite}
            data-active={String(favorite)}
            onClick={() => toggleWorkFavorite(work.id)}
          >
            <Star
              size={18}
              aria-hidden="true"
              className={favorite ? 'favorite-star-icon--filled' : undefined}
            />
            <span>{favorite ? 'Kedvencek között' : 'Kedvencnek jelölés'}</span>
          </button>

          <button
            type="button"
            data-testid="work-card-listened-toggle"
            className="salon-btn work-card__listened-btn work-detail-modal__listened-btn"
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
        </footer>
      </div>
    </div>
  );
}
