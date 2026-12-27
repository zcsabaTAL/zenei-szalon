import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Clock,
  GitBranch,
  Headphones,
  Library,
  Network,
  Presentation,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import {
  CHRONOLOGICAL_COMPOSERS,
  LINEAGE_THREADS,
  UPCOMING_LINEAGE_PREVIEWS,
  getLineageThreadById,
} from '../../data/lineageThreads';
import {
  getRelatedVideoById,
  type RelatedVideoItem,
} from '../../data/relatedVideos';
import {
  ERA_LABELS,
  getComposerById,
  getPerformerById,
  getWorkById,
  getWorkComposerIds,
} from '../../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import { getWorkVisualMedia, type WorkVisualMedia } from '../../data/visualMedia';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import {
  useSalonState,
  type OpenWorkInPlayerOptions,
} from '../../state/SalonStateContext';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { RelatedVideosSection } from '../common/RelatedVideosSection';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import { ShareLinkButton } from '../common/ShareLinkButton';
import {
  LineageStepPlayer,
  type LineageInlineActivation,
} from './LineageStepPlayer';
import '../../styles/v29-visual-illustrations.css';

const LineagePresentationOverlay = lazy(() =>
  import('./LineagePresentationOverlay').then((module) => ({
    default: module.LineagePresentationOverlay,
  })),
);

export interface LineagePillarProps {
  readonly activeThreadId: string;
  readonly presentationSlide?: number | null;
  readonly showLaymanLayer: boolean;
  readonly onSelectThread: (threadId: string) => void;
  readonly onSetPresentationSlide: (
    slide: number | null,
    threadId?: string,
  ) => void;
  readonly onOpenComposer: (id: string) => void;
  readonly onOpenPerformer: (id: string) => void;
  readonly onOpenWork: (id: string, options?: OpenWorkInPlayerOptions) => void;
  readonly onOpenConcept: (id: string) => void;
  readonly onOpenCitation: (id: string) => void;
}

export function LineagePillar({
  activeThreadId,
  presentationSlide = null,
  showLaymanLayer,
  onSelectThread,
  onSetPresentationSlide,
  onOpenComposer,
  onOpenPerformer,
  onOpenWork,
  onOpenConcept,
  onOpenCitation,
}: LineagePillarProps) {
  const { requestPauseBackgroundPlayer } = useSalonState();
  const [failedTriptychWorkIds, setFailedTriptychWorkIds] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const [activeInlinePlayer, setActiveInlinePlayer] =
    useState<LineageInlineActivation | null>(null);
  const primaryPresentationBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastPresentationTriggerRef = useRef<HTMLButtonElement | null>(null);

  const isPresentationOpen =
    typeof presentationSlide === 'number' && presentationSlide >= 1;

  useEffect(() => {
    setActiveInlinePlayer(null);
    setFailedTriptychWorkIds({});
  }, [activeThreadId]);

  useEffect(() => {
    if (isPresentationOpen) {
      setActiveInlinePlayer(null);
    }
  }, [isPresentationOpen]);

  const handleOpenPresentation = (triggerButton: HTMLButtonElement | null) => {
    lastPresentationTriggerRef.current =
      triggerButton ?? primaryPresentationBtnRef.current;
    setActiveInlinePlayer(null);
    onSetPresentationSlide(1);
  };

  const handleClosePresentation = () => {
    onSetPresentationSlide(null);
    requestAnimationFrame(() => {
      const target =
        lastPresentationTriggerRef.current ??
        primaryPresentationBtnRef.current;
      target?.focus();
    });
  };

  const handleActivateInlinePlayer = (activation: LineageInlineActivation) => {
    requestPauseBackgroundPlayer();
    setActiveInlinePlayer(activation);
  };

  const activeThread =
    getLineageThreadById(activeThreadId) ?? LINEAGE_THREADS[0];

  if (!activeThread) {
    return null;
  }

  const activeThreadComposerIds = new Set<string>();
  for (const step of activeThread.steps) {
    if (step.composerId) {
      activeThreadComposerIds.add(step.composerId);
      if (step.workId) {
        const work = getWorkById(step.workId);
        if (work) {
          const workComposerIds = getWorkComposerIds(work);
          if (workComposerIds.includes(step.composerId)) {
            for (const cid of workComposerIds) {
              activeThreadComposerIds.add(cid);
            }
          }
        }
      }
    }
  }

  const shareUrl = buildAbsoluteSalonUrl({
    view: 'knowledge-graph',
    pillarTab: 'lineage',
    entityId: activeThread.id,
  });

  const seenWorkIds = new Set<string>();
  const triptychItems: Array<{
    readonly work: NonNullable<ReturnType<typeof getWorkById>>;
    readonly media: WorkVisualMedia;
    readonly yearOrPeriod: string;
  }> = [];

  for (const step of activeThread.steps) {
    if (triptychItems.length >= 3) {
      break;
    }
    if (!step.workId || seenWorkIds.has(step.workId)) {
      continue;
    }
    const work = getWorkById(step.workId);
    const media = getWorkVisualMedia(step.workId);
    if (work && media) {
      seenWorkIds.add(step.workId);
      triptychItems.push({
        work,
        media,
        yearOrPeriod: step.yearOrPeriod,
      });
    }
  }

  const threadRelatedVideos: readonly RelatedVideoItem[] = (
    activeThread.relatedVideoIds ?? []
  )
    .map((videoId) => getRelatedVideoById(videoId))
    .filter((video): video is RelatedVideoItem => Boolean(video));

  return (
    <div className="lineage-pillar">
      <section
        data-testid="composer-chronology-timeline"
        className="lineage-timeline-card"
        aria-labelledby="lineage-timeline-heading"
      >
        <div className="lineage-timeline-card__header">
          <div className="lineage-timeline-card__intro">
            <span className="salon-kicker">
              Zenetörténeti idővonal (Kr. e. 1400 - 2026)
            </span>
            <h3
              id="lineage-timeline-heading"
              className="lineage-timeline-card__title"
            >
              A Szalon {CHRONOLOGICAL_COMPOSERS.length} zeneszerzője időrendben
            </h3>
            <p className="lineage-timeline-card__lead">
              A réz kerettel kiemelt zeneszerzők az alább kiválasztott
              hatásláncban is szerepelnek. Kattints bármelyik portréra a teljes
              életrajz megnyitásához!
            </p>
          </div>
          <span className="salon-badge salon-badge--era tabular-nums">
            <Clock size={14} aria-hidden="true" />
            <span>
              {activeThreadComposerIds.size} / {CHRONOLOGICAL_COMPOSERS.length}{' '}
              kiemelve
            </span>
          </span>
        </div>

        <ScrollableRibbon
          id="chronology-timeline"
          ariaLabel={`Zenetörténeti idővonal: ${CHRONOLOGICAL_COMPOSERS.length} zeneszerző időrendben`}
          itemCount={CHRONOLOGICAL_COMPOSERS.length}
          trackClassName="lineage-timeline-ribbon"
          role="region"
        >
          {CHRONOLOGICAL_COMPOSERS.map((entry) => {
            const isInActiveThread = activeThreadComposerIds.has(
              entry.composer.id,
            );

            return (
              <button
                key={entry.composer.id}
                type="button"
                data-testid="chronology-composer-chip"
                data-composer-id={entry.composer.id}
                data-in-active-thread={String(isInActiveThread)}
                className={`lineage-timeline-chip${isInActiveThread ? ' lineage-timeline-chip--in-thread' : ''}`}
                onClick={() => onOpenComposer(entry.composer.id)}
              >
                <PortraitAvatar
                  name={entry.composer.fullName}
                  portrait={entry.composer.portrait}
                  size="sm"
                />
                <span className="lineage-timeline-chip__text">
                  <span className="lineage-timeline-chip__years tabular-nums">
                    {entry.spanLabel}
                  </span>
                  <span className="lineage-timeline-chip__name">
                    {entry.composer.shortName}
                  </span>
                  <span className="lineage-timeline-chip__era">
                    {ERA_LABELS[entry.composer.era]}
                  </span>
                  {isInActiveThread && (
                    <span className="sr-only">
                      {' '}
                      (szerepel a kiválasztott hatásláncban)
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </ScrollableRibbon>
      </section>

      <section
        className="lineage-threads-section"
        aria-labelledby="lineage-threads-heading"
      >
        <div className="lineage-threads-section__top">
          <div className="lineage-threads-section__heading-group">
            <span className="salon-kicker">
              {LINEAGE_THREADS.length} kurátori hatáslánc
            </span>
            <h3
              id="lineage-threads-heading"
              className="lineage-threads-section__title"
            >
              Élő zenei hagyományok és átadási láncok
            </h3>
          </div>
          <div className="lineage-threads-section__actions">
            <button
              ref={primaryPresentationBtnRef}
              type="button"
              data-testid="lineage-presentation-open-btn"
              className="salon-btn salon-btn--primary lineage-presentation-trigger"
              onClick={(event) => handleOpenPresentation(event.currentTarget)}
            >
              <Presentation size={16} aria-hidden="true" />
              <span>Előadás mód</span>
            </button>
            <ShareLinkButton
              url={shareUrl}
              testId="lineage-share-link-btn"
              ariaLabel={`Hatáslánc linkjének másolása: ${activeThread.title}`}
            />
          </div>
        </div>

        <div
          data-testid="lineage-thread-selector"
          className="lineage-thread-selector"
          role="group"
          aria-label="Kurátori hatásláncok választója"
        >
          {LINEAGE_THREADS.map((thread) => {
            const isSelected = thread.id === activeThread.id;

            return (
              <button
                key={thread.id}
                type="button"
                data-testid="lineage-thread-pill"
                data-thread-id={thread.id}
                data-active={String(isSelected)}
                aria-pressed={isSelected}
                className={`lineage-thread-pill${isSelected ? ' lineage-thread-pill--active' : ''}`}
                onClick={() => onSelectThread(thread.id)}
              >
                <span className="lineage-thread-pill__kicker">
                  {thread.kicker}
                </span>
                <span className="lineage-thread-pill__title">
                  {thread.title}
                </span>
                <span className="lineage-thread-pill__meta tabular-nums">
                  {thread.eraSpan} · {thread.steps.length} állomás
                </span>
              </button>
            );
          })}
        </div>

        <article
          data-testid="lineage-thread-detail"
          data-thread-id={activeThread.id}
          className="knowledge-detail-panel knowledge-detail-panel--full lineage-thread-detail"
          aria-labelledby="lineage-active-thread-heading"
        >
          <header className="lineage-thread-detail__header">
            <div className="lineage-thread-detail__top-row">
              <div className="lineage-thread-detail__badges">
                <span className="salon-badge salon-badge--era">
                  <GitBranch size={14} aria-hidden="true" />
                  <span>{activeThread.kicker}</span>
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  {activeThread.eraSpan}
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  {activeThread.steps.length} állomás
                </span>
              </div>
              <button
                type="button"
                data-testid="lineage-detail-presentation-open-btn"
                className="salon-btn salon-btn--primary lineage-presentation-trigger"
                onClick={(event) => handleOpenPresentation(event.currentTarget)}
              >
                <Presentation size={16} aria-hidden="true" />
                <span>Előadás mód</span>
              </button>
            </div>
            <h4
              id="lineage-active-thread-heading"
              className="knowledge-detail-panel__title"
            >
              {activeThread.title}
            </h4>
            <p className="essay-prose knowledge-detail-prose">
              {activeThread.thesis}
            </p>
          </header>

          {triptychItems.length > 0 && (
            <div
              data-testid="lineage-artwork-triptych"
              data-count={String(triptychItems.length)}
              className="lineage-artwork-triptych"
              role="group"
              aria-label={`A hatáslánc kiemelt művei: ${activeThread.title}`}
            >
              {triptychItems.map((item) => (
                <button
                  key={item.work.id}
                  type="button"
                  data-testid="lineage-triptych-card"
                  data-work-id={item.work.id}
                  className="lineage-triptych-card"
                  onClick={() => onOpenWork(item.work.id)}
                >
                  <span className="lineage-triptych-card__media">
                    {!failedTriptychWorkIds[item.work.id] && (
                      <img
                        src={item.media.coverPath}
                        alt={item.media.coverAlt}
                        loading="lazy"
                        className="lineage-triptych-card__img"
                        style={{
                          objectPosition:
                            item.media.coverObjectPosition ?? 'center',
                        }}
                        onError={() =>
                          setFailedTriptychWorkIds((prev) =>
                            prev[item.work.id]
                              ? prev
                              : { ...prev, [item.work.id]: true },
                          )
                        }
                      />
                    )}
                    <span
                      className="lineage-triptych-card__vignette"
                      aria-hidden="true"
                    />
                    <span className="lineage-triptych-card__period tabular-nums">
                      {item.yearOrPeriod}
                    </span>
                  </span>
                  <span className="lineage-triptych-card__footer">
                    <span className="lineage-triptych-card__caption">
                      {item.work.shortTitle}
                    </span>
                    <span
                      className="lineage-triptych-card__cue"
                      aria-hidden="true"
                    >
                      <Headphones size={14} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {showLaymanLayer && (
            <div
              data-testid="layman-callout"
              className="knowledge-layman-callout"
            >
              <div className="knowledge-layman-callout__header">
                <BookOpen size={17} aria-hidden="true" />
                <span>Közérthető kalauz a hatáslánchoz</span>
              </div>
              <p className="knowledge-layman-callout__text">
                {activeThread.laymanGuide}
              </p>
            </div>
          )}

          <ol className="lineage-steps-list">
            {activeThread.steps.map((step) => {
              const composer = step.composerId
                ? getComposerById(step.composerId)
                : undefined;
              const performer = step.performerId
                ? getPerformerById(step.performerId)
                : undefined;
              const work = step.workId ? getWorkById(step.workId) : undefined;
              const concept = step.conceptId
                ? KNOWLEDGE_NODES.find((node) => node.id === step.conceptId)
                : undefined;
              const citation = step.citationId
                ? LITERATURE_CITATIONS.find(
                    (item) => item.id === step.citationId,
                  )
                : undefined;

              const stepNumber = String(step.order).padStart(2, '0');

              return (
                <li key={step.id} className="lineage-step-item">
                  <div
                    data-testid="lineage-step-card"
                    data-step-id={step.id}
                    className="lineage-step-card"
                  >
                    <div className="lineage-step-card__header">
                      <div className="lineage-step-card__lead-meta">
                        <span className="lineage-step-card__order tabular-nums">
                          {stepNumber}
                        </span>
                        <span className="salon-badge salon-badge--genre tabular-nums">
                          {step.yearOrPeriod}
                        </span>
                        <span className="salon-badge salon-badge--era">
                          {step.roleBadge}
                        </span>
                      </div>

                      {(composer || performer) && (
                        <div className="lineage-step-card__avatars">
                          {composer && (
                            <PortraitAvatar
                              name={composer.fullName}
                              portrait={composer.portrait}
                              size="sm"
                            />
                          )}
                          {performer && (
                            <PortraitAvatar
                              name={performer.name}
                              portrait={performer.portrait}
                              size="sm"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <h5 className="lineage-step-card__title">{step.title}</h5>

                    <p className="essay-prose lineage-step-card__scholarly">
                      {step.scholarlyNote}
                    </p>

                    {showLaymanLayer && (
                      <div
                        data-testid="lineage-step-layman"
                        className="lineage-step-card__layman"
                      >
                        <BookOpen size={15} aria-hidden="true" />
                        <p className="lineage-step-card__layman-text">
                          {step.laymanNote}
                        </p>
                      </div>
                    )}

                    {work && (
                      <LineageStepPlayer
                        stepId={step.id}
                        work={work}
                        isActive={activeInlinePlayer?.stepId === step.id}
                        activeRecordingId={
                          activeInlinePlayer?.stepId === step.id
                            ? activeInlinePlayer.recordingId
                            : null
                        }
                        activeSectionId={
                          activeInlinePlayer?.stepId === step.id
                            ? activeInlinePlayer.sectionId
                            : null
                        }
                        onActivate={handleActivateInlinePlayer}
                        onClose={() => setActiveInlinePlayer(null)}
                        onOpenInHallgatoterem={(workId, options) =>
                          onOpenWork(workId, options)
                        }
                      />
                    )}

                    <div className="lineage-step-card__actions">
                      {work && (
                        <button
                          type="button"
                          data-testid="lineage-open-work-btn"
                          data-work-id={work.id}
                          className="knowledge-chip-btn knowledge-chip-btn--work"
                          onClick={() => onOpenWork(work.id)}
                        >
                          <Headphones size={14} aria-hidden="true" />
                          <span>Meghallgatás: {work.shortTitle}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}

                      {composer && (
                        <button
                          type="button"
                          data-testid="lineage-open-composer-btn"
                          data-composer-id={composer.id}
                          className="knowledge-chip-btn"
                          onClick={() => onOpenComposer(composer.id)}
                        >
                          <User size={14} aria-hidden="true" />
                          <span>Zeneszerzői portré: {composer.shortName}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}

                      {performer && (
                        <button
                          type="button"
                          data-testid="lineage-open-performer-btn"
                          data-performer-id={performer.id}
                          className="knowledge-chip-btn"
                          onClick={() => onOpenPerformer(performer.id)}
                        >
                          <Users size={14} aria-hidden="true" />
                          <span>Előadói portré: {performer.name}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}

                      {concept && (
                        <button
                          type="button"
                          data-testid="lineage-open-concept-btn"
                          data-concept-id={concept.id}
                          className="knowledge-chip-btn"
                          onClick={() => onOpenConcept(concept.id)}
                        >
                          <Network size={14} aria-hidden="true" />
                          <span>Fogalom: {concept.title}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}

                      {citation && (
                        <button
                          type="button"
                          data-testid="lineage-open-citation-btn"
                          data-citation-id={citation.id}
                          className="knowledge-chip-btn"
                          onClick={() => onOpenCitation(citation.id)}
                        >
                          <Library size={14} aria-hidden="true" />
                          <span>
                            Forrás: {citation.author} ({citation.year})
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {step.connectionToNext && (
                    <div
                      data-testid="lineage-bridge"
                      className="lineage-bridge"
                    >
                      <div className="lineage-bridge__rail" aria-hidden="true">
                        <span className="lineage-bridge__line" />
                        <span className="lineage-bridge__icon">
                          <ArrowDown size={15} />
                        </span>
                        <span className="lineage-bridge__line" />
                      </div>
                      <div className="lineage-bridge__body">
                        <span className="lineage-bridge__badge">
                          {step.connectionToNext.relationBadge}
                        </span>
                        <p className="lineage-bridge__fact">
                          {step.connectionToNext.bridgeFact}
                        </p>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {activeThread.comparisonTable &&
            activeThread.comparisonTable.length > 0 && (
              <section
                data-testid="lineage-comparison-table"
                className="lineage-comparison-block"
                aria-labelledby="lineage-comparison-heading"
              >
                <div className="lineage-comparison-block__header">
                  <span className="salon-kicker">
                    Összehasonlító áttekintés
                  </span>
                  <h5
                    id="lineage-comparison-heading"
                    className="lineage-comparison-block__title"
                  >
                    {activeThread.comparisonTableTitle ??
                      'Bach-kapcsolatok a jazzben, a rockban és az elektronikában'}
                  </h5>
                </div>
                <div className="lineage-comparison-scroll">
                  <table className="lineage-comparison-table">
                    <thead>
                      <tr>
                        <th scope="col">Előadó</th>
                        <th scope="col">Mű / album</th>
                        <th scope="col">Év</th>
                        <th scope="col">
                          {activeThread.comparisonConnectionColumnLabel ??
                            'Bach-kapcsolat'}
                        </th>
                        <th scope="col">Műfaj</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeThread.comparisonTable.map((row) => (
                        <tr key={`${row.artist}-${row.year}`}>
                          <th scope="row">{row.artist}</th>
                          <td>{row.workOrAlbum}</td>
                          <td className="tabular-nums">{row.year}</td>
                          <td>{row.connection}</td>
                          <td>{row.genre}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

          {threadRelatedVideos.length > 0 && (
            <RelatedVideosSection
              videos={threadRelatedVideos}
              kicker="KAPCSOLÓDÓ ÉLŐ KONCERTEK ÉS ELEMZÉSEK"
              heading="Hallgasd és nézd meg a hatáslánc videópéldáit"
              lead="A videó elindításakor a háttérben szóló Hallgatóterem automatikusan szünetre vált."
              showLaymanLayer={showLaymanLayer}
              testId="lineage-related-videos"
            />
          )}

          {activeThread.scholarlyFootnotes &&
            activeThread.scholarlyFootnotes.length > 0 && (
              <aside
                data-testid="lineage-scholarly-footnotes"
                className="lineage-footnotes-box"
                aria-labelledby="lineage-footnotes-heading"
              >
                <h5
                  id="lineage-footnotes-heading"
                  className="lineage-footnotes-box__title"
                >
                  Zenetudományi pontosítások és forráskritikai jegyzetek
                </h5>
                <ul className="lineage-footnotes-list">
                  {activeThread.scholarlyFootnotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </aside>
            )}
        </article>
      </section>

      {UPCOMING_LINEAGE_PREVIEWS.length > 0 && (
        <section
          className="upcoming-lineages-section"
          data-testid="upcoming-lineage-previews"
          aria-labelledby="upcoming-lineages-heading"
        >
          <div className="upcoming-lineages-section__header">
            <div className="upcoming-lineages-section__intro">
              <span className="salon-kicker">Következő bővítések</span>
              <h3
                id="upcoming-lineages-heading"
                className="upcoming-lineages-section__title"
              >
                Készülőben lévő hatásláncok (Hamarosan)
              </h3>
              <p className="upcoming-lineages-section__lead">
                A következő kurátori körökben ezekkel az ívekkel bővül a Szalon.
                A már katalógusban lévő műveket egy kattintással máris
                meghallgathatod a Hallgatóteremben!
              </p>
            </div>
            <span className="salon-badge salon-badge--era tabular-nums">
              <Sparkles size={14} aria-hidden="true" />
              <span>{UPCOMING_LINEAGE_PREVIEWS.length} készülő ív</span>
            </span>
          </div>

          <div className="upcoming-lineages-grid">
            {UPCOMING_LINEAGE_PREVIEWS.map((preview) => {
              const existingWorks = preview.existingWorkIds
                .map((workId) => getWorkById(workId))
                .filter(
                  (work): work is NonNullable<ReturnType<typeof getWorkById>> =>
                    Boolean(work),
                );

              return (
                <article
                  key={preview.id}
                  data-testid="upcoming-lineage-card"
                  data-upcoming-id={preview.id}
                  className="upcoming-lineage-card"
                >
                  <div className="upcoming-lineage-card__top">
                    <span className="upcoming-lineage-card__kicker">
                      {preview.kicker}
                    </span>
                    <span className="upcoming-lineage-card__badge">
                      Hamarosan
                    </span>
                  </div>

                  <div className="upcoming-lineage-card__heading-row">
                    <h4 className="upcoming-lineage-card__title">
                      {preview.title}
                    </h4>
                    <span className="salon-badge salon-badge--genre tabular-nums">
                      {preview.eraSpan}
                    </span>
                  </div>

                  <p className="upcoming-lineage-card__description">
                    {showLaymanLayer
                      ? preview.laymanDescription
                      : preview.description}
                  </p>

                  <div className="upcoming-lineage-card__group">
                    <span className="upcoming-lineage-card__group-label">
                      Már meghallgatható művek ({existingWorks.length})
                    </span>
                    <div className="upcoming-lineage-card__pills">
                      {existingWorks.map((work) => (
                        <button
                          key={work.id}
                          type="button"
                          data-testid="upcoming-lineage-work-btn"
                          data-work-id={work.id}
                          className="knowledge-chip-btn knowledge-chip-btn--work upcoming-lineage-card__work-btn"
                          onClick={() => onOpenWork(work.id)}
                        >
                          <Headphones size={13} aria-hidden="true" />
                          <span>{work.shortTitle}</span>
                          <ArrowRight size={12} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="upcoming-lineage-card__group">
                    <span className="upcoming-lineage-card__group-label">
                      Következő bővítéssel érkezik
                    </span>
                    <div className="upcoming-lineage-card__arriving">
                      {preview.arrivingHighlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="upcoming-lineage-card__arriving-chip"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {isPresentationOpen && (
        <Suspense
          fallback={
            <div
              data-testid="lineage-presentation-loading"
              className="lineage-presentation-overlay lineage-presentation-overlay--loading"
              role="status"
              aria-live="polite"
            >
              <span>Előadás mód betöltése...</span>
            </div>
          }
        >
          <LineagePresentationOverlay
            thread={activeThread}
            slideNumber={presentationSlide}
            showLaymanLayer={showLaymanLayer}
            onSlideChange={(nextSlide) => onSetPresentationSlide(nextSlide)}
            onSelectNextThread={(nextThreadId) =>
              onSetPresentationSlide(1, nextThreadId)
            }
            onClose={handleClosePresentation}
            onOpenComposer={onOpenComposer}
            onOpenPerformer={onOpenPerformer}
            onOpenWork={onOpenWork}
            onOpenConcept={onOpenConcept}
            onOpenCitation={onOpenCitation}
          />
        </Suspense>
      )}
    </div>
  );
}
