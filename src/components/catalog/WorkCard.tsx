import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Disc3,
  Play,
} from 'lucide-react';
import {
  ERA_LABELS,
  GENRE_LABELS,
  getComposerById,
} from '../../data/salonCatalog';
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

  const composer = getComposerById(work.composerId);
  const listened = isWorkListened(work.id);

  return (
    <article
      data-testid="work-card"
      data-work-id={work.id}
      className="work-card"
    >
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
          {work.title}
        </h3>
      </div>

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
          <span className="work-card__layer-label">Zenetudományi szinopszis</span>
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

      <div className="work-card__actions">
        <button
          type="button"
          data-testid="work-card-open-btn"
          className="salon-btn salon-btn--primary work-card__open-btn"
          onClick={() => openWorkInPlayer(work.id)}
        >
          <Play size={19} aria-hidden="true" />
          <span>Hallgatás és elemzés indítása</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>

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
    </article>
  );
}
