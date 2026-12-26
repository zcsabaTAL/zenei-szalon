import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GitBranch,
  Library,
  Network,
  Sparkles,
  User,
  Users,
  X,
} from 'lucide-react';
import type { LineageThread } from '../../data/lineageThreads';
import {
  buildLineagePresentationDeck,
  clampPresentationSlide,
} from '../../services/lineagePresentationDeck';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import {
  useSalonState,
  type OpenWorkInPlayerOptions,
} from '../../state/SalonStateContext';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { RelatedVideosSection } from '../common/RelatedVideosSection';
import { ShareLinkButton } from '../common/ShareLinkButton';
import {
  LineageStepPlayer,
  type LineageInlineActivation,
} from './LineageStepPlayer';

export interface LineagePresentationOverlayProps {
  readonly thread: LineageThread;
  readonly slideNumber: number;
  readonly showLaymanLayer: boolean;
  readonly onSlideChange: (nextSlide: number) => void;
  readonly onSelectNextThread: (nextThreadId: string) => void;
  readonly onClose: () => void;
  readonly onOpenComposer: (id: string) => void;
  readonly onOpenPerformer: (id: string) => void;
  readonly onOpenWork: (id: string, options?: OpenWorkInPlayerOptions) => void;
  readonly onOpenConcept: (id: string) => void;
  readonly onOpenCitation: (id: string) => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (element) =>
      !element.hasAttribute('disabled') &&
      element.getAttribute('aria-hidden') !== 'true' &&
      element.tabIndex !== -1,
  );
}

function isEditableOrEmbeddedTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) {
    return false;
  }
  const tagName = target.tagName.toLowerCase();
  if (
    tagName === 'input' ||
    tagName === 'textarea' ||
    tagName === 'select' ||
    tagName === 'iframe'
  ) {
    return true;
  }
  return Boolean(target.isContentEditable);
}

export function LineagePresentationOverlay({
  thread,
  slideNumber,
  showLaymanLayer,
  onSlideChange,
  onSelectNextThread,
  onClose,
  onOpenComposer,
  onOpenPerformer,
  onOpenWork,
  onOpenConcept,
  onOpenCitation,
}: LineagePresentationOverlayProps) {
  const { requestPauseBackgroundPlayer } = useSalonState();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const deck = useMemo(() => buildLineagePresentationDeck(thread), [thread]);
  const totalSlides = deck.length;
  const currentSlideNum = clampPresentationSlide(slideNumber, totalSlides);
  const activeSlide = deck[currentSlideNum - 1] ?? deck[0];

  const [activeInlinePlayer, setActiveInlinePlayer] =
    useState<LineageInlineActivation | null>(null);
  const [failedTriptychWorkIds, setFailedTriptychWorkIds] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const [failedStepCoverWorkId, setFailedStepCoverWorkId] = useState<
    string | null
  >(null);

  // Sync out-of-range deep link slide numbers cleanly to the clamped value.
  useEffect(() => {
    if (slideNumber !== currentSlideNum) {
      onSlideChange(currentSlideNum);
    }
  }, [slideNumber, currentSlideNum, onSlideChange]);

  // Reset triptych image errors when thread changes.
  useEffect(() => {
    setFailedTriptychWorkIds({});
  }, [thread.id]);

  // Close inline player, reset step cover error state, and scroll stage to top on slide/thread change.
  useEffect(() => {
    setActiveInlinePlayer(null);
    setFailedStepCoverWorkId(null);
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
    }
  }, [thread.id, currentSlideNum]);

  // Focus dialog on mount and lock background document scroll while open.
  useEffect(() => {
    overlayRef.current?.focus();
    if (typeof document === 'undefined') {
      return undefined;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard navigation and modal Tab/Shift+Tab focus trap.
  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const overlay = overlayRef.current;
        if (!overlay) {
          return;
        }

        const overlayFocusable = getFocusableElements(overlay);
        const miniDock =
          typeof document !== 'undefined'
            ? document.querySelector<HTMLElement>('.mini-player-dock')
            : null;
        const miniDockFocusable = miniDock
          ? getFocusableElements(miniDock)
          : [];

        if (overlayFocusable.length === 0 && miniDockFocusable.length === 0) {
          event.preventDefault();
          return;
        }

        const firstOverlay = overlayFocusable[0] ?? miniDockFocusable[0]!;
        const lastOverlay =
          overlayFocusable[overlayFocusable.length - 1] ??
          miniDockFocusable[miniDockFocusable.length - 1]!;
        const firstDock = miniDockFocusable[0] ?? null;
        const lastDock = miniDockFocusable[miniDockFocusable.length - 1] ?? null;
        const active = document.activeElement as HTMLElement | null;

        const isInOverlay = Boolean(
          active && active !== overlay && overlay.contains(active),
        );
        const isInDock = Boolean(
          active && miniDock && miniDock.contains(active),
        );

        if (event.shiftKey) {
          if (!isInOverlay && !isInDock) {
            event.preventDefault();
            (lastDock ?? lastOverlay).focus();
          } else if (isInOverlay && active === firstOverlay) {
            event.preventDefault();
            (lastDock ?? lastOverlay).focus();
          } else if (isInDock && active === firstDock) {
            event.preventDefault();
            lastOverlay.focus();
          }
        } else if (!isInOverlay && !isInDock) {
          event.preventDefault();
          firstOverlay.focus();
        } else if (isInOverlay && active === lastOverlay) {
          event.preventDefault();
          (firstDock ?? firstOverlay).focus();
        } else if (isInDock && active === lastDock) {
          event.preventDefault();
          firstOverlay.focus();
        }
        return;
      }

      if (isEditableOrEmbeddedTarget(event.target)) {
        return;
      }

      if (event.key === 'ArrowRight') {
        if (currentSlideNum < totalSlides) {
          event.preventDefault();
          onSlideChange(currentSlideNum + 1);
        }
      } else if (event.key === 'ArrowLeft') {
        if (currentSlideNum > 1) {
          event.preventDefault();
          onSlideChange(currentSlideNum - 1);
        }
      } else if (event.key === 'Home') {
        if (currentSlideNum !== 1) {
          event.preventDefault();
          onSlideChange(1);
        }
      } else if (event.key === 'End') {
        if (currentSlideNum !== totalSlides) {
          event.preventDefault();
          onSlideChange(totalSlides);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlideNum, totalSlides, onSlideChange, onClose]);

  if (!activeSlide) {
    return null;
  }

  const shareUrl = buildAbsoluteSalonUrl({
    view: 'knowledge-graph',
    pillarTab: 'lineage',
    entityId: thread.id,
    presentationSlide: currentSlideNum,
  });

  const progressPercent = Math.round((currentSlideNum / totalSlides) * 100);

  const handleActivateInlinePlayer = (activation: LineageInlineActivation) => {
    requestPauseBackgroundPlayer();
    setActiveInlinePlayer(activation);
  };

  return (
    <div
      ref={overlayRef}
      tabIndex={-1}
      data-testid="lineage-presentation-overlay"
      data-thread-id={thread.id}
      data-slide-number={String(currentSlideNum)}
      data-slide-kind={activeSlide.kind}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lineage-presentation-heading"
      className="lineage-presentation-overlay"
    >
      <header className="lineage-presentation__topbar">
        <div className="lineage-presentation__topbar-inner">
          <div className="lineage-presentation__identity">
            <span className="salon-kicker lineage-presentation__kicker">
              {thread.kicker}
            </span>
            <h2
              id="lineage-presentation-heading"
              className="lineage-presentation__thread-title"
            >
              {thread.title}
            </h2>
          </div>

          <div className="lineage-presentation__topbar-actions">
            <span
              data-testid="lineage-presentation-counter"
              className="lineage-presentation__counter tabular-nums"
              aria-live="polite"
            >
              {currentSlideNum} / {totalSlides}
            </span>

            <ShareLinkButton
              url={shareUrl}
              testId="lineage-presentation-share-btn"
              ariaLabel={`Előadás ${currentSlideNum}. diájának linkje: ${thread.title}`}
            />

            <button
              type="button"
              data-testid="lineage-presentation-close-btn"
              className="salon-btn lineage-presentation__close-btn"
              onClick={onClose}
            >
              <X size={16} aria-hidden="true" />
              <span>Bezárás</span>
              <span className="lineage-presentation__kbd" aria-hidden="true">
                Esc
              </span>
            </button>
          </div>
        </div>

        <div
          data-testid="lineage-presentation-progress"
          role="progressbar"
          aria-label="Előadás előrehaladása"
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          aria-valuenow={currentSlideNum}
          className="lineage-presentation__progress"
        >
          <div
            className="lineage-presentation__progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <div ref={stageRef} className="lineage-presentation__stage">
        <article
          data-testid="lineage-presentation-slide"
          data-slide-kind={activeSlide.kind}
          className={`lineage-presentation__card lineage-presentation__card--${activeSlide.kind}`}
        >
          {activeSlide.kind === 'title' && (
            <div className="lineage-presentation__title-slide">
              <div className="lineage-presentation__badges">
                <span className="salon-badge salon-badge--era">
                  <GitBranch size={14} aria-hidden="true" />
                  <span>{activeSlide.kicker}</span>
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  {activeSlide.eraSpan}
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  {activeSlide.stepCount} állomás
                </span>
              </div>

              <h3 className="lineage-presentation__display-title">
                {activeSlide.title}
              </h3>

              {activeSlide.triptychItems.length > 0 && (
                <div
                  data-testid="lineage-presentation-triptych"
                  data-count={String(activeSlide.triptychItems.length)}
                  className="lineage-presentation__triptych"
                >
                  {activeSlide.triptychItems.map((item) => {
                    const hasFailed = Boolean(
                      failedTriptychWorkIds[item.work.id],
                    );

                    return (
                      <figure
                        key={item.work.id}
                        className="lineage-presentation__triptych-item"
                      >
                        <div className="lineage-presentation__triptych-media">
                          {!hasFailed ? (
                            <img
                              src={item.media.coverPath}
                              alt={item.media.coverAlt}
                              className="lineage-presentation__triptych-img"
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
                          ) : (
                            <div className="lineage-presentation__triptych-fallback">
                              <Sparkles size={20} aria-hidden="true" />
                              <span>{item.work.shortTitle}</span>
                            </div>
                          )}
                          <span
                            className="lineage-presentation__triptych-vignette"
                            aria-hidden="true"
                          />
                          <span className="lineage-presentation__triptych-period tabular-nums">
                            {item.yearOrPeriod}
                          </span>
                        </div>
                        <figcaption className="lineage-presentation__triptych-caption">
                          {item.work.shortTitle}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              <p className="essay-prose lineage-presentation__thesis">
                {activeSlide.thesis}
              </p>

              {showLaymanLayer && (
                <div
                  data-testid="lineage-presentation-layman"
                  className="knowledge-layman-callout"
                >
                  <div className="knowledge-layman-callout__header">
                    <BookOpen size={17} aria-hidden="true" />
                    <span>Közérthető kalauz a hatáslánchoz</span>
                  </div>
                  <p className="knowledge-layman-callout__text">
                    {activeSlide.laymanGuide}
                  </p>
                </div>
              )}

              <div className="lineage-presentation__start-row">
                <button
                  type="button"
                  data-testid="lineage-presentation-start-btn"
                  className="salon-btn salon-btn--primary lineage-presentation__start-btn"
                  onClick={() =>
                    onSlideChange(clampPresentationSlide(2, totalSlides))
                  }
                >
                  <span>Előadás indítása</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activeSlide.kind === 'step' && (
            <div className="lineage-presentation__step-slide">
              <div className="lineage-presentation__step-header">
                <div className="lineage-presentation__badges">
                  <span
                    data-testid="lineage-presentation-step-badge"
                    className="lineage-presentation__step-badge tabular-nums"
                  >
                    {String(activeSlide.stepIndex).padStart(2, '0')} /{' '}
                    {String(activeSlide.stepTotal).padStart(2, '0')}
                  </span>
                  <span className="salon-badge salon-badge--genre tabular-nums">
                    {activeSlide.step.yearOrPeriod}
                  </span>
                  <span className="salon-badge salon-badge--era">
                    {activeSlide.step.roleBadge}
                  </span>
                </div>

                {(activeSlide.composer || activeSlide.performer) && (
                  <div className="lineage-presentation__step-avatars">
                    {activeSlide.composer && (
                      <PortraitAvatar
                        name={activeSlide.composer.fullName}
                        portrait={activeSlide.composer.portrait}
                        size="sm"
                      />
                    )}
                    {activeSlide.performer && (
                      <PortraitAvatar
                        name={activeSlide.performer.name}
                        portrait={activeSlide.performer.portrait}
                        size="sm"
                      />
                    )}
                  </div>
                )}
              </div>

              <h3 className="lineage-presentation__step-title">
                {activeSlide.step.title}
              </h3>

              <div className="lineage-presentation__step-grid">
                <div className="lineage-presentation__step-visual">
                  {activeSlide.work &&
                  activeSlide.workMedia &&
                  failedStepCoverWorkId !== activeSlide.work.id ? (
                    <figure className="lineage-presentation__cover-frame">
                      <div className="lineage-presentation__cover-mat">
                        <img
                          src={activeSlide.workMedia.coverPath}
                          alt={activeSlide.workMedia.coverAlt}
                          className="lineage-presentation__cover-img"
                          style={{
                            objectPosition:
                              activeSlide.workMedia.coverObjectPosition ??
                              'center',
                          }}
                          onError={() =>
                            setFailedStepCoverWorkId(
                              activeSlide.work?.id ?? null,
                            )
                          }
                        />
                      </div>
                      <figcaption className="lineage-presentation__cover-caption">
                        <strong>{activeSlide.work.shortTitle}</strong>
                        <span>{activeSlide.workMedia.coverCaption}</span>
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="lineage-presentation__portrait-showcase">
                      {activeSlide.composer && (
                        <div className="lineage-presentation__portrait-figure">
                          <PortraitAvatar
                            name={activeSlide.composer.fullName}
                            portrait={activeSlide.composer.portrait}
                            size="lg"
                          />
                          <span className="lineage-presentation__portrait-name">
                            {activeSlide.composer.fullName}
                          </span>
                        </div>
                      )}
                      {activeSlide.performer && (
                        <div className="lineage-presentation__portrait-figure">
                          <PortraitAvatar
                            name={activeSlide.performer.name}
                            portrait={activeSlide.performer.portrait}
                            size="lg"
                          />
                          <span className="lineage-presentation__portrait-name">
                            {activeSlide.performer.name}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="lineage-presentation__step-narrative">
                  <p className="essay-prose lineage-presentation__prose">
                    {activeSlide.step.scholarlyNote}
                  </p>

                  {showLaymanLayer && (
                    <div
                      data-testid="lineage-presentation-step-layman"
                      className="lineage-step-card__layman"
                    >
                      <BookOpen size={16} aria-hidden="true" />
                      <p className="lineage-step-card__layman-text">
                        {activeSlide.step.laymanNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {activeSlide.work && (
                <LineageStepPlayer
                  stepId={activeSlide.step.id}
                  work={activeSlide.work}
                  isActive={
                    activeInlinePlayer?.stepId === activeSlide.step.id
                  }
                  activeRecordingId={
                    activeInlinePlayer?.stepId === activeSlide.step.id
                      ? activeInlinePlayer.recordingId
                      : null
                  }
                  activeSectionId={
                    activeInlinePlayer?.stepId === activeSlide.step.id
                      ? activeInlinePlayer.sectionId
                      : null
                  }
                  onActivate={handleActivateInlinePlayer}
                  onClose={() => setActiveInlinePlayer(null)}
                  onOpenInHallgatoterem={(workId, options) =>
                    onOpenWork(workId, options)
                  }
                  compact
                />
              )}

              {activeSlide.step.connectionToNext && (
                <aside
                  data-testid="lineage-presentation-bridge"
                  className="lineage-presentation__bridge"
                  aria-label="Átvezetés a következő állomáshoz"
                >
                  <div className="lineage-presentation__bridge-top">
                    <span className="salon-kicker">Mi következik?</span>
                    <span className="lineage-bridge__badge">
                      {activeSlide.step.connectionToNext.relationBadge}
                    </span>
                  </div>
                  <p className="lineage-presentation__bridge-text">
                    {activeSlide.step.connectionToNext.bridgeFact}
                  </p>
                </aside>
              )}

              {(activeSlide.composer ||
                activeSlide.performer ||
                activeSlide.concept ||
                activeSlide.citation) && (
                <div className="lineage-presentation__entity-links">
                  {activeSlide.composer && (
                    <button
                      type="button"
                      data-testid="lineage-presentation-open-composer-btn"
                      data-composer-id={activeSlide.composer.id}
                      className="knowledge-chip-btn"
                      onClick={() => onOpenComposer(activeSlide.composer!.id)}
                    >
                      <User size={14} aria-hidden="true" />
                      <span>
                        Zeneszerző: {activeSlide.composer.shortName}
                      </span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}

                  {activeSlide.performer && (
                    <button
                      type="button"
                      data-testid="lineage-presentation-open-performer-btn"
                      data-performer-id={activeSlide.performer.id}
                      className="knowledge-chip-btn"
                      onClick={() => onOpenPerformer(activeSlide.performer!.id)}
                    >
                      <Users size={14} aria-hidden="true" />
                      <span>Előadó: {activeSlide.performer.name}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}

                  {activeSlide.concept && (
                    <button
                      type="button"
                      data-testid="lineage-presentation-open-concept-btn"
                      data-concept-id={activeSlide.concept.id}
                      className="knowledge-chip-btn"
                      onClick={() => onOpenConcept(activeSlide.concept!.id)}
                    >
                      <Network size={14} aria-hidden="true" />
                      <span>Fogalom: {activeSlide.concept.title}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}

                  {activeSlide.citation && (
                    <button
                      type="button"
                      data-testid="lineage-presentation-open-citation-btn"
                      data-citation-id={activeSlide.citation.id}
                      className="knowledge-chip-btn"
                      onClick={() => onOpenCitation(activeSlide.citation!.id)}
                    >
                      <Library size={14} aria-hidden="true" />
                      <span>
                        Forrás: {activeSlide.citation.author} (
                        {activeSlide.citation.year})
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {activeSlide.kind === 'comparison' && (
            <div className="lineage-presentation__comparison-slide">
              <div className="lineage-comparison-block__header">
                <span className="salon-kicker">Összehasonlító áttekintés</span>
                <h3 className="lineage-presentation__section-title">
                  {activeSlide.title}
                </h3>
              </div>

              <div className="lineage-comparison-scroll">
                <table className="lineage-comparison-table">
                  <thead>
                    <tr>
                      <th scope="col">Előadó</th>
                      <th scope="col">Mű / album</th>
                      <th scope="col">Év</th>
                      <th scope="col">{activeSlide.connectionColumnLabel}</th>
                      <th scope="col">Műfaj</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeSlide.rows.map((row) => (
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
            </div>
          )}

          {activeSlide.kind === 'videos' && (
            <div className="lineage-presentation__videos-slide">
              <RelatedVideosSection
                videos={activeSlide.videos}
                kicker="KAPCSOLÓDÓ ÉLŐ KONCERTEK ÉS ELEMZÉSEK"
                heading="Hallgasd és nézd meg a hatáslánc videópéldáit"
                lead="A videó elindításakor a háttérben szóló Hallgatóterem automatikusan szünetre vált."
                showLaymanLayer={showLaymanLayer}
                testId="lineage-presentation-related-videos"
              />
            </div>
          )}

          {activeSlide.kind === 'summary' && (
            <div className="lineage-presentation__summary-slide">
              <div className="lineage-presentation__summary-header">
                <span className="salon-kicker">
                  Összefoglaló és továbbindulás
                </span>
                <h3 className="lineage-presentation__section-title">
                  {activeSlide.title}
                </h3>
                <p className="lineage-presentation__summary-lead">
                  Válassz bármelyik érintett zeneszerzőt vagy zenei fogalmat a
                  részletes portré megnyitásához, vagy lapozz közvetlenül a
                  következő kurátori hatásláncra!
                </p>
              </div>

              {activeSlide.composers.length > 0 && (
                <section
                  className="lineage-presentation__summary-group"
                  aria-label="A hatáslánc zeneszerzői"
                >
                  <h4 className="lineage-presentation__summary-heading">
                    Érintett zeneszerzők ({activeSlide.composers.length})
                  </h4>
                  <div className="lineage-presentation__chip-row">
                    {activeSlide.composers.map((composer) => (
                      <button
                        key={composer.id}
                        type="button"
                        data-testid="lineage-presentation-summary-composer"
                        data-composer-id={composer.id}
                        className="knowledge-chip-btn lineage-presentation__composer-chip"
                        onClick={() => onOpenComposer(composer.id)}
                      >
                        <PortraitAvatar
                          name={composer.fullName}
                          portrait={composer.portrait}
                          size="sm"
                        />
                        <span>{composer.shortName}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {activeSlide.concepts.length > 0 && (
                <section
                  className="lineage-presentation__summary-group"
                  aria-label="A hatáslánc zenei fogalmai"
                >
                  <h4 className="lineage-presentation__summary-heading">
                    Kapcsolódó zenei fogalmak ({activeSlide.concepts.length})
                  </h4>
                  <div className="lineage-presentation__chip-row">
                    {activeSlide.concepts.map((concept) => (
                      <button
                        key={concept.id}
                        type="button"
                        data-testid="lineage-presentation-summary-concept"
                        data-concept-id={concept.id}
                        className="knowledge-chip-btn"
                        onClick={() => onOpenConcept(concept.id)}
                      >
                        <Network size={14} aria-hidden="true" />
                        <span>{concept.title}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {activeSlide.scholarlyFootnotes &&
                activeSlide.scholarlyFootnotes.length > 0 && (
                  <aside
                    data-testid="lineage-presentation-footnotes"
                    className="lineage-footnotes-box"
                    aria-label="Zenetudományi pontosítások"
                  >
                    <h4 className="lineage-footnotes-box__title">
                      Zenetudományi pontosítások és forráskritikai jegyzetek
                    </h4>
                    <ul className="lineage-footnotes-list">
                      {activeSlide.scholarlyFootnotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </aside>
                )}

              <div className="lineage-presentation__next-thread-card">
                <div className="lineage-presentation__next-thread-meta">
                  <span className="salon-kicker">
                    {activeSlide.nextThread.kicker}
                  </span>
                  <span className="lineage-presentation__next-thread-span tabular-nums">
                    {activeSlide.nextThread.eraSpan} ·{' '}
                    {activeSlide.nextThread.stepCount} állomás
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="lineage-presentation-next-thread-btn"
                  data-next-thread-id={activeSlide.nextThread.id}
                  className="salon-btn salon-btn--primary lineage-presentation__next-thread-btn"
                  onClick={() => onSelectNextThread(activeSlide.nextThread.id)}
                >
                  <span>
                    Következő hatáslánc: {activeSlide.nextThread.title}
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </article>
      </div>

      <nav
        className="lineage-presentation__bottombar"
        aria-label="Előadás diák közötti lapozás"
      >
        <div className="lineage-presentation__bottombar-inner">
          <button
            type="button"
            data-testid="lineage-presentation-prev-btn"
            className="salon-btn lineage-presentation__nav-btn"
            disabled={currentSlideNum <= 1}
            onClick={() => onSlideChange(currentSlideNum - 1)}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Előző dia</span>
          </button>

          <div
            className="lineage-presentation__dots"
            role="group"
            aria-label="Ugrás adott diára"
          >
            {deck.map((slide) => {
              const isCurrent = slide.slideNumber === currentSlideNum;
              return (
                <button
                  key={slide.id}
                  type="button"
                  data-testid="lineage-presentation-dot"
                  data-slide-number={String(slide.slideNumber)}
                  data-active={String(isCurrent)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`${slide.slideNumber}. dia: ${slide.label}`}
                  title={`${slide.slideNumber}. dia: ${slide.label}`}
                  className={`lineage-presentation__dot${isCurrent ? ' lineage-presentation__dot--active' : ''}`}
                  onClick={() => onSlideChange(slide.slideNumber)}
                >
                  <span
                    className="lineage-presentation__dot-pip"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-testid="lineage-presentation-next-btn"
            className="salon-btn salon-btn--primary lineage-presentation__nav-btn"
            disabled={currentSlideNum >= totalSlides}
            onClick={() => onSlideChange(currentSlideNum + 1)}
          >
            <span>Következő dia</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </div>
  );
}
