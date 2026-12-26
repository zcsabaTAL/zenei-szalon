import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  FileMusic,
  Globe,
  Headphones,
  Landmark,
  ListMusic,
  Network,
  Pause,
  Play,
  Star,
  X,
} from 'lucide-react';
import { getHungarianConnectionForWork } from '../../data/hungarianConnections';
import { getWorkExternalSources } from '../../data/librarySources';
import {
  RECORDING_DOSSIER_KIND_LABELS,
  getRecordingDossier,
} from '../../data/recordingDossiers';
import { getRelatedVideosForWork } from '../../data/relatedVideos';
import {
  ERA_LABELS,
  GENRE_LABELS,
  getComposerById,
} from '../../data/salonCatalog';
import { getSourceCriticismForWork } from '../../data/sourceCriticism';
import {
  getWorkVisualMedia,
  type WorkVisualMedia,
} from '../../data/visualMedia';
import { useSynchronizedPlayer } from '../../hooks/useSynchronizedPlayer';
import {
  formatComposerLifespan,
  formatHistoricalYear,
} from '../../services/historicalDate';
import {
  buildAbsoluteSalonUrl,
  type PlayerTabId,
} from '../../services/salonRouter';
import type { PlayerControllerFactory } from '../../services/youtubePlayerAdapter';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { ActiveSectionCard } from './ActiveSectionCard';
import { CuratorCalibratorPanel } from './CuratorCalibratorPanel';
import { FormMapTimeline } from './FormMapTimeline';
import { InterpretationLab } from './InterpretationLab';
import { ResumePlaybackBanner } from './ResumePlaybackBanner';
import { SourceCriticismCard } from './SourceCriticismCard';
import { YoutubeEmbedStage } from './YoutubeEmbedStage';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { RelatedVideosSection } from '../common/RelatedVideosSection';
import { ShareLinkButton } from '../common/ShareLinkButton';

interface PlayerTabDefinition {
  readonly id: PlayerTabId;
  readonly testId: string;
  readonly panelTestId: string;
  readonly label: string;
}

const PLAYER_TABS: readonly PlayerTabDefinition[] = [
  {
    id: 'structure',
    testId: 'player-tab-structure',
    panelTestId: 'player-tabpanel-structure',
    label: 'Formai térkép',
  },
  {
    id: 'ab',
    testId: 'player-tab-ab',
    panelTestId: 'player-tabpanel-ab',
    label: 'Másik előadó (A/B)',
  },
  {
    id: 'sources',
    testId: 'player-tab-sources',
    panelTestId: 'player-tabpanel-sources',
    label: 'Kézirat és források',
  },
];

interface ShowcaseMediaItem {
  readonly key: 'gallery' | 'cover';
  readonly path: string;
  readonly alt: string;
  readonly title?: string;
  readonly caption: string;
  readonly credit: string;
  readonly sourceUrl: string;
  readonly objectPosition?: string;
}

function PlayerVisualShowcase({
  workId,
  media,
}: {
  readonly workId: string;
  readonly media: WorkVisualMedia;
}) {
  const [failedKeys, setFailedKeys] = useState<readonly string[]>([]);

  useEffect(() => {
    setFailedKeys([]);
  }, [workId]);

  const items: ShowcaseMediaItem[] = [];
  if (media.galleryItem) {
    items.push({
      key: 'gallery',
      path: media.galleryItem.path,
      alt: media.galleryItem.alt,
      title: media.galleryItem.title,
      caption: media.galleryItem.caption,
      credit: media.galleryItem.credit,
      sourceUrl: media.galleryItem.sourceUrl,
      objectPosition: media.galleryItem.objectPosition,
    });
  }
  items.push({
    key: 'cover',
    path: media.coverPath,
    alt: media.coverAlt,
    caption: media.coverCaption,
    credit: media.coverCredit,
    sourceUrl: media.coverSourceUrl,
    objectPosition: media.coverObjectPosition,
  });

  const visibleItems = items.filter((item) => !failedKeys.includes(item.key));
  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section
      data-testid="player-visual-showcase"
      className="player-visual-showcase"
      aria-labelledby="player-visual-showcase-heading"
    >
      <div className="player-visual-showcase__header">
        <span className="salon-kicker">Történeti vizuális műhely</span>
        <h3
          id="player-visual-showcase-heading"
          className="player-visual-showcase__title"
        >
          <Landmark size={18} aria-hidden="true" />
          <span>Korabeli látvány és kézirat</span>
        </h3>
      </div>

      <div className="player-visual-showcase__list">
        {visibleItems.map((item) => (
          <figure
            key={item.key}
            data-testid={`player-visual-showcase-item-${item.key}`}
            className="player-visual-showcase__figure"
          >
            <div className="player-visual-showcase__frame">
              <img
                src={item.path}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="player-visual-showcase__img"
                style={{
                  objectPosition: item.objectPosition ?? 'center center',
                }}
                onError={() =>
                  setFailedKeys((prev) =>
                    prev.includes(item.key) ? prev : [...prev, item.key],
                  )
                }
              />
            </div>
            <figcaption className="player-visual-showcase__caption">
              {item.title && (
                <strong className="player-visual-showcase__item-title">
                  {item.title}
                </strong>
              )}
              <span className="player-visual-showcase__caption-text">
                {item.caption}
              </span>
              <div className="player-visual-showcase__attribution">
                <span className="player-visual-showcase__credit">
                  {item.credit}
                </span>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`player-visual-showcase-link-${item.key}`}
                  className="player-visual-showcase__source-link"
                >
                  <span>Forrás és licenc</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function getDefaultPlayerTab(work: MusicalWork): PlayerTabId {
  if (work.formalSections.length > 1) {
    return 'structure';
  }
  if (work.recordings.length >= 2) {
    return 'ab';
  }
  return 'sources';
}

export interface PlayerViewProps {
  readonly work: MusicalWork;
  readonly isVisible?: boolean;
  readonly isMiniPlayerDismissed?: boolean;
  readonly onDismissMiniPlayer?: () => void;
  readonly playerControllerFactory?: PlayerControllerFactory;
}

export function PlayerView({
  work,
  isVisible = true,
  isMiniPlayerDismissed = false,
  onDismissMiniPlayer,
  playerControllerFactory,
}: PlayerViewProps) {
  const {
    state,
    requestedPlayerTab,
    clearRequestedPlayerTab,
    isWorkListened,
    toggleWorkListened,
    isWorkFavorite,
    toggleWorkFavorite,
    getFavoriteRecordingIdForWork,
    toggleDefaultRecordingForWork,
    isRecordingListened,
    toggleRecordingListened,
    previousViewLabel,
    goBack,
    openWorkInPlayer,
    openKnowledgeGraph,
    pauseBackgroundPlayerSignal,
  } = useSalonState();

  const playerSectionRef = useRef<HTMLElement | null>(null);
  const backToCatalogBtnRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeTab, setActiveTab] = useState<PlayerTabId>(
    () => requestedPlayerTab ?? getDefaultPlayerTab(work),
  );
  const [miniCoverFailed, setMiniCoverFailed] = useState(false);
  const [isActiveDossierOpen, setIsActiveDossierOpen] = useState(false);
  const previousWorkIdRef = useRef<string>(work.id);

  useEffect(() => {
    setMiniCoverFailed(false);
    setIsActiveDossierOpen(false);
  }, [work.id]);

  useEffect(() => {
    if (requestedPlayerTab) {
      setActiveTab(requestedPlayerTab);
      clearRequestedPlayerTab();
      previousWorkIdRef.current = work.id;
      return;
    }
    if (previousWorkIdRef.current !== work.id) {
      previousWorkIdRef.current = work.id;
      setActiveTab(getDefaultPlayerTab(work));
    }
  }, [work, requestedPlayerTab, clearRequestedPlayerTab]);

  useEffect(() => {
    const sectionElement = playerSectionRef.current;
    if (!sectionElement) {
      return;
    }
    const isBackground = !isVisible;
    if ('inert' in sectionElement) {
      (sectionElement as HTMLElement & { inert: boolean }).inert = isBackground;
    }
    if (isBackground) {
      sectionElement.setAttribute('inert', '');
    } else {
      sectionElement.removeAttribute('inert');
    }
  }, [isVisible]);

  const {
    activeRecording,
    resolvedRecordings,
    snapshot,
    effectiveDurationSec,
    sectionSync,
    stageContainerRef,
    resumeCandidate,
    structureSyncMessage,
    pause,
    togglePlay,
    seekTo,
    seekToSection,
    switchRecording,
    switchRecordingToSection,
    switchToManualSyncMode,
    returnToEmbeddedMode,
    resumePlayback,
    dismissResumeBanner,
    saveCustomVideoUrl,
    resetCustomVideoUrl,
    stampSectionStart,
    resetTimings,
  } = useSynchronizedPlayer(work, playerControllerFactory);

  const lastPauseSignalRef = useRef<number>(pauseBackgroundPlayerSignal);
  useEffect(() => {
    if (pauseBackgroundPlayerSignal === lastPauseSignalRef.current) {
      return;
    }
    lastPauseSignalRef.current = pauseBackgroundPlayerSignal;
    pause();
  }, [pauseBackgroundPlayerSignal, pause]);

  // Wave 34: Keyboard quick-seek shortcuts (J / Shift+ArrowLeft = -15s, L / Shift+ArrowRight = +15s)
  const currentTimeSecRef = useRef<number>(snapshot.currentTimeSec);
  currentTimeSecRef.current = snapshot.currentTimeSec;
  const effectiveDurationRef = useRef<number>(effectiveDurationSec);
  effectiveDurationRef.current = effectiveDurationSec;

  useEffect(() => {
    if (!isVisible || typeof window === 'undefined') {
      return;
    }
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'j' || (event.shiftKey && event.key === 'ArrowLeft')) {
        event.preventDefault();
        seekTo(Math.max(0, Math.floor(currentTimeSecRef.current) - 15));
      } else if (key === 'l' || (event.shiftKey && event.key === 'ArrowRight')) {
        event.preventDefault();
        seekTo(
          Math.min(
            effectiveDurationRef.current,
            Math.floor(currentTimeSecRef.current) + 15,
          ),
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, seekTo]);

  const composer = getComposerById(work.composerId);
  const coComposers = (work.coComposerIds ?? [])
    .map((coId) => getComposerById(coId))
    .filter((profile): profile is NonNullable<typeof profile> =>
      Boolean(profile),
    );
  const workListened = isWorkListened(work.id);
  const workFavorite = isWorkFavorite(work.id);
  const favoriteRecordingId = getFavoriteRecordingIdForWork(work.id);
  const externalSources = getWorkExternalSources(work.id);
  const relatedVideos = getRelatedVideosForWork(work.id);
  const visualMedia = getWorkVisualMedia(work.id);
  const hungarianConnection = getHungarianConnectionForWork(work.id);
  const sourceCriticism = getSourceCriticismForWork(work.id);
  const activeRecordingDossier = getRecordingDossier(activeRecording.id);
  const miniPlayerTitle = work.shortTitle || work.title;
  const miniPlayerSectionTitle =
    sectionSync.activeSection?.title ??
    sectionSync.nextSection?.title ??
    work.formalSections[0]?.title ??
    '';

  const roundedCurrentSec = Math.floor(snapshot.currentTimeSec);
  const playerShareUrl = buildAbsoluteSalonUrl({
    view: 'player',
    workId: work.id,
    recordingId: activeRecording.id,
    seekSec: roundedCurrentSec > 0 ? roundedCurrentSec : undefined,
  });
  const playerShareLabel =
    roundedCurrentSec > 0
      ? `Link másolása (${formatTime(roundedCurrentSec, { padMinutes: true })})`
      : 'Link másolása';

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PLAYER_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + PLAYER_TABS.length) % PLAYER_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PLAYER_TABS.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const targetTab = PLAYER_TABS[nextIndex];
    if (targetTab) {
      setActiveTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleReturnFromMiniPlayer = () => {
    openWorkInPlayer(work.id);
    requestAnimationFrame(() => {
      backToCatalogBtnRef.current?.focus({ preventScroll: true });
    });
  };

  const handleDismissMiniPlayer = () => {
    pause();
    onDismissMiniPlayer?.();
  };

  return (
    <>
      <section
        ref={playerSectionRef}
        data-testid="player-view"
        data-visible={String(isVisible)}
        data-show-guidance-tips={String(state.showGuidanceTips)}
        aria-hidden={!isVisible}
        className={`player-view${!isVisible ? ' player-view--background' : ''}`}
        aria-labelledby="player-work-title"
      >
        <div className="player-view__top-bar">
          <button
            ref={backToCatalogBtnRef}
            type="button"
            data-testid="player-back-to-catalog-btn"
            className="salon-btn"
            onClick={goBack}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{previousViewLabel}</span>
          </button>

          <div className="player-view__top-actions">
            <button
              type="button"
              data-testid="player-work-favorite-toggle"
              className="salon-btn player-view__favorite-btn"
              aria-pressed={workFavorite}
              data-active={String(workFavorite)}
              onClick={() => toggleWorkFavorite(work.id)}
            >
              <Star
                size={17}
                aria-hidden="true"
                className={
                  workFavorite ? 'favorite-star-icon--filled' : undefined
                }
              />
              <span>{workFavorite ? 'Kedvenc' : 'Kedvencekbe'}</span>
            </button>

            <button
              type="button"
              data-testid="player-work-listened-toggle"
              className="salon-btn player-view__listened-btn"
              aria-pressed={workListened}
              data-active={String(workListened)}
              onClick={() => toggleWorkListened(work.id)}
            >
              {workListened ? (
                <>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Meghallgatva</span>
                </>
              ) : (
                <>
                  <Circle size={17} aria-hidden="true" />
                  <span>Megjelölés meghallgatottként</span>
                </>
              )}
            </button>

            <ShareLinkButton
              url={playerShareUrl}
              label={playerShareLabel}
              testId="player-share-link-btn"
              ariaLabel={`Mű linkjének másolása: ${work.shortTitle}`}
            />

            <button
              type="button"
              className="salon-btn"
              onClick={() =>
                openKnowledgeGraph({
                  pillarTab: 'composers',
                  entityId: work.composerId,
                })
              }
            >
              <Network size={18} aria-hidden="true" />
              <span>Portrék és Fogalmak</span>
            </button>
          </div>
        </div>

        <header className="player-header player-header--compact">
          <div className="player-header__top-row">
            <div className="player-header__identity">
              {composer && (
                <button
                  type="button"
                  data-testid="player-composer-portrait-btn"
                  className="player-header__composer-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'composers',
                      entityId: work.composerId,
                    })
                  }
                >
                  <PortraitAvatar
                    name={composer.fullName}
                    portrait={composer.portrait}
                    size="sm"
                  />
                  <span className="player-header__composer">
                    {composer.fullName} (
                    {formatComposerLifespan(
                      composer.birthYear,
                      composer.deathYear,
                    )}
                    )
                  </span>
                </button>
              )}

              {coComposers.map((coComposer) => (
                <button
                  key={coComposer.id}
                  type="button"
                  data-testid={`player-cocomposer-portrait-btn-${coComposer.id}`}
                  className="player-header__composer-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'composers',
                      entityId: coComposer.id,
                    })
                  }
                >
                  <PortraitAvatar
                    name={coComposer.fullName}
                    portrait={coComposer.portrait}
                    size="sm"
                  />
                  <span className="player-header__composer">
                    {work.id === 'mussorgsky-pictures'
                      ? 'Hangszerelés'
                      : 'Eredeti mű'}
                    : {coComposer.fullName} (
                    {formatComposerLifespan(
                      coComposer.birthYear,
                      coComposer.deathYear,
                    )}
                    )
                  </span>
                </button>
              ))}

              <h2 id="player-work-title" className="player-header__title">
                {work.title}
              </h2>
            </div>

            <div className="player-header__badges">
              <span className="salon-badge salon-badge--era">
                {ERA_LABELS[work.era]}
              </span>
              <span className="salon-badge salon-badge--genre">
                {GENRE_LABELS[work.genre]}
              </span>
              <span className="salon-badge salon-badge--genre tabular-nums">
                {activeRecording.performerSummary} ({activeRecording.recordingYear})
              </span>
              {workListened && (
                <span
                  data-testid="player-work-listened-badge"
                  className="salon-badge salon-badge--listened"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>Meghallgatva</span>
                </span>
              )}
            </div>
          </div>

          <dl className="player-header__facts player-header__facts--compact">
            <div className="player-header__fact">
              <dt>Műjegyzék</dt>
              <dd>{work.catalogNumber}</dd>
            </div>
            <div className="player-header__fact">
              <dt>Keletkezés</dt>
              <dd className="tabular-nums">
                {formatHistoricalYear(work.compositionYear)}
              </dd>
            </div>
            <div className="player-header__fact">
              <dt>Hangnem</dt>
              <dd>{work.keySignature}</dd>
            </div>
            <div className="player-header__fact player-header__fact--wide">
              <dt>Hangszerelés</dt>
              <dd>{work.instrumentationSummary}</dd>
            </div>
          </dl>
        </header>

        <div className="player-stage">
          <div className="player-stage__video">
            {resumeCandidate && (
              <ResumePlaybackBanner
                candidate={resumeCandidate}
                performerSummary={activeRecording.performerSummary}
                onResume={resumePlayback}
                onDismiss={dismissResumeBanner}
              />
            )}

            <YoutubeEmbedStage
              stageContainerRef={stageContainerRef}
              recording={activeRecording}
              recordings={resolvedRecordings}
              favoriteRecordingId={favoriteRecordingId}
              structureSyncMessage={structureSyncMessage}
              momentShareUrl={playerShareUrl}
              workTitle={work.title}
              composerName={composer?.fullName ?? ''}
              snapshot={snapshot}
              effectiveDurationSec={effectiveDurationSec}
              onTogglePlay={togglePlay}
              onSeek={seekTo}
              onSwitchRecording={switchRecording}
              onToggleFavoriteRecording={(recordingId) =>
                toggleDefaultRecordingForWork(work.id, recordingId)
              }
              onSwitchToManualSync={switchToManualSyncMode}
              onReturnToEmbedded={returnToEmbeddedMode}
              onSaveCustomVideo={saveCustomVideoUrl}
              onResetCustomVideo={resetCustomVideoUrl}
            />
          </div>

          <div className="player-stage__analysis">
            <ActiveSectionCard
              formalSections={work.formalSections}
              sectionSync={sectionSync}
              showLaymanLayer={state.showLaymanLayer}
              onOpenConcept={(conceptId) =>
                openKnowledgeGraph({
                  pillarTab: 'concepts',
                  entityId: conceptId,
                })
              }
            />
          </div>
        </div>

        <section
          className="player-tabs-dock"
          aria-label="Műelemzés és háttérfülek"
        >
          <div
            data-testid="player-tabs"
            role="tablist"
            aria-label="Műelemzés és háttérfülek"
            className="player-tabs-dock__tablist"
          >
            {PLAYER_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              const pillCount =
                tab.id === 'structure'
                  ? work.formalSections.length
                  : tab.id === 'ab'
                    ? resolvedRecordings.length
                    : null;

              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={tab.testId}
                  type="button"
                  role="tab"
                  data-testid={tab.testId}
                  aria-selected={isSelected}
                  aria-controls={tab.panelTestId}
                  tabIndex={isSelected ? 0 : -1}
                  data-active={String(isSelected)}
                  className="player-tabs-dock__tab"
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {tab.id === 'structure' && (
                    <ListMusic size={17} aria-hidden="true" />
                  )}
                  {tab.id === 'ab' && (
                    <ArrowLeftRight size={17} aria-hidden="true" />
                  )}
                  {tab.id === 'sources' && (
                    <Landmark size={17} aria-hidden="true" />
                  )}
                  <span>{tab.label}</span>
                  {pillCount !== null && (
                    <span className="player-tabs-dock__count tabular-nums">
                      {pillCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeTab === 'structure' && (
            <div
              id="player-tabpanel-structure"
              role="tabpanel"
              aria-labelledby="player-tab-structure"
              data-testid="player-tabpanel-structure"
              className="player-tabs-dock__panel player-structure-panel"
            >
              <FormMapTimeline
                formalSections={work.formalSections}
                sectionTimings={activeRecording.sectionTimings}
                sectionSync={sectionSync}
                onSeekToSection={seekToSection}
              />

              {activeRecordingDossier && (
                <article
                  data-testid="active-recording-dossier-card"
                  data-recording-id={activeRecording.id}
                  data-expanded={String(isActiveDossierOpen)}
                  className="active-recording-dossier-card"
                  aria-label="Az aktuális előadás háttere és fogadtatása"
                >
                  <button
                    type="button"
                    data-testid="active-recording-dossier-toggle"
                    className="active-recording-dossier-card__toggle"
                    aria-expanded={isActiveDossierOpen}
                    aria-controls="active-recording-dossier-panel"
                    onClick={() =>
                      setIsActiveDossierOpen((prev) => !prev)
                    }
                  >
                    <span className="active-recording-dossier-card__header-main">
                      <span className="active-recording-dossier-card__kicker-row">
                        <span className="salon-kicker">
                          Előadás-dosszié
                        </span>
                        <span
                          className={`recording-dossier__kind-badge recording-dossier__kind-badge--${activeRecordingDossier.recordingKind}`}
                        >
                          {
                            RECORDING_DOSSIER_KIND_LABELS[
                              activeRecordingDossier.recordingKind
                            ]
                          }
                        </span>
                      </span>
                      <span className="active-recording-dossier-card__title">
                        Az aktuális előadás háttere és fogadtatása
                      </span>
                      <span className="active-recording-dossier-card__meta">
                        <span className="active-recording-dossier-card__performer">
                          {activeRecording.performerSummary} (
                          {activeRecording.recordingYear})
                        </span>
                        <span className="recording-dossier__source-pill">
                          {activeRecordingDossier.sourceLabel}
                        </span>
                      </span>
                    </span>
                    <span
                      className="active-recording-dossier-card__chevron"
                      aria-hidden="true"
                    >
                      {isActiveDossierOpen ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </span>
                  </button>

                  {isActiveDossierOpen && (
                    <div
                      id="active-recording-dossier-panel"
                      data-testid="active-recording-dossier-body"
                      className="active-recording-dossier-card__body"
                    >
                      <div className="recording-dossier__section">
                        <h4 className="recording-dossier__heading">
                          Alkalom és háttér
                        </h4>
                        <p className="recording-dossier__text">
                          {activeRecordingDossier.occasionAndContext}
                        </p>
                      </div>

                      <div className="recording-dossier__section">
                        <h4 className="recording-dossier__heading">
                          Fogadtatás és értékelés
                        </h4>
                        <p className="recording-dossier__text">
                          {activeRecordingDossier.receptionAndImpact}
                        </p>
                      </div>

                      <div className="recording-dossier__spotlight">
                        <h4 className="recording-dossier__spotlight-heading">
                          <Headphones size={14} aria-hidden="true" />
                          <span>Mire figyelj?</span>
                        </h4>
                        <p className="recording-dossier__spotlight-text">
                          {activeRecordingDossier.listeningSpotlight}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              )}
            </div>
          )}

          {activeTab === 'ab' && (
            <div
              id="player-tabpanel-ab"
              role="tabpanel"
              aria-labelledby="player-tab-ab"
              data-testid="player-tabpanel-ab"
              className="player-tabs-dock__panel"
            >
              <InterpretationLab
                work={work}
                recordings={resolvedRecordings}
                activeRecordingId={activeRecording.id}
                favoriteRecordingId={favoriteRecordingId}
                activeSectionId={sectionSync.activeSection?.id ?? null}
                structureSyncMessage={structureSyncMessage}
                showLaymanLayer={state.showLaymanLayer}
                isRecordingListened={isRecordingListened}
                onSwitchRecording={switchRecording}
                onToggleFavoriteRecording={(recordingId) =>
                  toggleDefaultRecordingForWork(work.id, recordingId)
                }
                onJumpToRecordingSection={switchRecordingToSection}
                onToggleRecordingListened={(recordingId) =>
                  toggleRecordingListened(recordingId, work.id)
                }
              />
            </div>
          )}

          {activeTab === 'sources' && (
            <div
              id="player-tabpanel-sources"
              role="tabpanel"
              aria-labelledby="player-tab-sources"
              data-testid="player-tabpanel-sources"
              className="player-tabs-dock__panel player-sources-panel"
            >
              <article
                data-testid="player-work-synopsis"
                className="player-synopsis-card"
                aria-labelledby="player-work-synopsis-heading"
              >
                <span className="salon-kicker">Műismertető</span>
                <h3
                  id="player-work-synopsis-heading"
                  className="player-synopsis-card__title"
                >
                  Zenetudományi szinopszis
                </h3>
                <p className="essay-prose player-synopsis-card__prose">
                  {work.synopsisMusicological}
                </p>

                {state.showLaymanLayer && (
                  <aside
                    data-testid="player-work-synopsis-layman"
                    className="player-synopsis-card__layman"
                    aria-label="Közérthető kalauz"
                  >
                    <div className="player-synopsis-card__layman-header">
                      <BookOpen size={16} aria-hidden="true" />
                      <span>Közérthető kalauz</span>
                    </div>
                    <p className="essay-prose player-synopsis-card__layman-text">
                      {work.synopsisLayman}
                    </p>
                  </aside>
                )}
              </article>

              {hungarianConnection && (
                <article
                  data-testid="player-hungarian-connection"
                  className="player-hungarian-card"
                  aria-labelledby="player-hungarian-connection-heading"
                >
                  <span className="salon-kicker">
                    MAGYAR VONATKOZÁS · TRIVIA ÉS ZENETÖRTÉNET
                  </span>
                  <h3
                    id="player-hungarian-connection-heading"
                    className="player-hungarian-card__title"
                  >
                    {hungarianConnection.headline}
                  </h3>

                  <div className="player-hungarian-card__section">
                    <h4 className="player-hungarian-card__subhead">
                      Érdekességek
                    </h4>
                    <ul className="player-hungarian-card__list">
                      {hungarianConnection.triviaBullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="player-hungarian-card__item"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="player-hungarian-card__section">
                    <h4 className="player-hungarian-card__subhead">
                      Zenetörténeti háttér
                    </h4>
                    <p className="essay-prose player-hungarian-card__prose">
                      {hungarianConnection.historicalAnalysis}
                    </p>
                  </div>

                  {state.showLaymanLayer && (
                    <aside
                      data-testid="player-hungarian-layman"
                      className="layman-callout player-hungarian-card__layman"
                      aria-label="Közérthető magyar vonatkozás"
                    >
                      <div className="player-synopsis-card__layman-header">
                        <BookOpen size={16} aria-hidden="true" />
                        <span>Közérthető összefoglaló</span>
                      </div>
                      <p className="essay-prose player-synopsis-card__layman-text">
                        {hungarianConnection.laymanSummary}
                      </p>
                    </aside>
                  )}

                  {hungarianConnection.sources.length > 0 && (
                    <div className="player-hungarian-card__sources">
                      <span className="player-hungarian-card__sources-label">
                        Hitelesített magyar források
                      </span>
                      <div className="player-header__sources-links">
                        {hungarianConnection.sources.map((source) => (
                          <a
                            key={source.url}
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="player-hungarian-source-link"
                            className="player-header__source-link player-hungarian-card__source-link"
                          >
                            <span className="player-hungarian-card__source-tag">
                              {source.sourceType === 'mek-oszk'
                                ? 'MEK OSZK'
                                : 'Wikipédia HU'}
                            </span>
                            <span>{source.label}</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              )}

              {sourceCriticism && (
                <SourceCriticismCard
                  data={sourceCriticism}
                  showLaymanLayer={state.showLaymanLayer}
                  onOpenCitation={(citationId) =>
                    openKnowledgeGraph({
                      pillarTab: 'literature',
                      entityId: citationId,
                    })
                  }
                />
              )}

              {visualMedia && (
                <PlayerVisualShowcase workId={work.id} media={visualMedia} />
              )}

              {relatedVideos.length > 0 && (
                <RelatedVideosSection
                  videos={relatedVideos}
                  kicker="ARCHÍV FELVÉTELEK, PORTRÉK ÉS KORTÁRS FELDOLGOZÁSOK"
                  heading="Kapcsolódó videók és dokumentumfilmek"
                  lead="Elindításukkor a Hallgatóterem fő lejátszója automatikusan szünetre vált, így nyugodtan megnézheted a háttéranyagokat itt az oldalon."
                  showLaymanLayer={state.showLaymanLayer}
                  isParentVisible={isVisible}
                  testId="player-related-videos"
                />
              )}

              {externalSources.length > 0 && (
                <section
                  data-testid="player-external-sources"
                  className="player-sources-card"
                  aria-labelledby="player-external-sources-heading"
                >
                  <div className="player-sources-card__header">
                    <span className="salon-kicker">Hitelesített hivatkozások</span>
                    <h3
                      id="player-external-sources-heading"
                      className="player-sources-card__title"
                    >
                      További olvasmányok és források
                    </h3>
                  </div>

                  <div className="player-header__sources-links">
                    {externalSources.map((source) => (
                      <a
                        key={source.url}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`player-external-source-${source.kind}`}
                        className="player-header__source-link"
                      >
                        {source.kind === 'imslp' ? (
                          <FileMusic size={15} aria-hidden="true" />
                        ) : (
                          <Globe size={15} aria-hidden="true" />
                        )}
                        <span>{source.label}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </section>

        {state.curatorMode && (
          <CuratorCalibratorPanel
            formalSections={work.formalSections}
            recording={activeRecording}
            currentTimeSec={snapshot.currentTimeSec}
            onStampSectionStart={stampSectionStart}
            onResetTimings={resetTimings}
          />
        )}
      </section>

      {!isVisible && !isMiniPlayerDismissed && (
        <aside
          data-testid="mini-player-dock"
          className="mini-player-dock"
          aria-label="Háttérben futó lejátszó"
        >
          <div className="mini-player-dock__inner">
            <button
              type="button"
              className="mini-player-dock__identity"
              onClick={handleReturnFromMiniPlayer}
              aria-label={`Vissza a Hallgatóterembe: ${miniPlayerTitle}`}
            >
              {visualMedia && !miniCoverFailed ? (
                <img
                  src={visualMedia.coverPath}
                  alt={visualMedia.coverAlt}
                  data-testid="mini-player-cover"
                  className="mini-player-dock__cover"
                  style={{
                    objectPosition:
                      visualMedia.coverObjectPosition ?? 'center',
                  }}
                  onError={() => setMiniCoverFailed(true)}
                />
              ) : (
                composer && (
                  <PortraitAvatar
                    name={composer.fullName}
                    portrait={composer.portrait}
                    size="sm"
                    className="mini-player-dock__avatar"
                  />
                )
              )}
              <span className="mini-player-dock__meta">
                <span className="mini-player-dock__title-row">
                  <strong className="mini-player-dock__work">
                    {miniPlayerTitle}
                  </strong>
                </span>
                <span className="mini-player-dock__status-row">
                  <span
                    className={`mini-player-dock__status-dot${
                      snapshot.isPlaying
                        ? ' mini-player-dock__status-dot--playing'
                        : ' mini-player-dock__status-dot--paused'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`mini-player-dock__status-badge${
                      snapshot.isPlaying
                        ? ' mini-player-dock__status-badge--playing'
                        : ' mini-player-dock__status-badge--paused'
                    }`}
                  >
                    {snapshot.isPlaying ? 'Most szól' : 'Szüneteltetve'}
                  </span>
                  <span className="mini-player-dock__performer">
                    {activeRecording.performerSummary}
                  </span>
                  {miniPlayerSectionTitle && (
                    <span className="mini-player-dock__section">
                      {miniPlayerSectionTitle}
                    </span>
                  )}
                  <span className="mini-player-dock__time tabular-nums">
                    {formatTime(snapshot.currentTimeSec, { padMinutes: true })}{' '}
                    / {formatTime(effectiveDurationSec, { padMinutes: true })}
                  </span>
                </span>
              </span>
            </button>

            <div className="mini-player-dock__actions">
              <button
                type="button"
                data-testid="mini-player-toggle-btn"
                className="salon-btn mini-player-dock__toggle-btn"
                aria-label={
                  snapshot.isPlaying
                    ? 'Lejátszás szüneteltetése'
                    : 'Lejátszás indítása'
                }
                title={snapshot.isPlaying ? 'Szünet' : 'Lejátszás'}
                onClick={togglePlay}
              >
                {snapshot.isPlaying ? (
                  <>
                    <Pause size={16} aria-hidden="true" />
                    <span className="mini-player-dock__btn-label">Szünet</span>
                  </>
                ) : (
                  <>
                    <Play size={16} aria-hidden="true" />
                    <span className="mini-player-dock__btn-label">
                      Lejátszás
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="mini-player-return-btn"
                className="salon-btn salon-btn--primary mini-player-dock__return-btn"
                aria-label="Vissza a Hallgatóterembe"
                title="Vissza a Hallgatóterembe"
                onClick={handleReturnFromMiniPlayer}
              >
                <Headphones size={16} aria-hidden="true" />
                <span className="mini-player-dock__btn-label">
                  Vissza a Hallgatóterembe
                </span>
              </button>

              <button
                type="button"
                data-testid="mini-player-dismiss-btn"
                className="salon-btn mini-player-dock__dismiss-btn"
                aria-label="Lejátszósáv bezárása"
                title="Lejátszósáv bezárása"
                onClick={handleDismissMiniPlayer}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
