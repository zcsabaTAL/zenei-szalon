import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileMusic,
  Globe,
  Headphones,
  Network,
  Pause,
  Play,
} from 'lucide-react';
import { getWorkExternalSources } from '../../data/librarySources';
import {
  ERA_LABELS,
  GENRE_LABELS,
  getComposerById,
} from '../../data/salonCatalog';
import { useSynchronizedPlayer } from '../../hooks/useSynchronizedPlayer';
import type { PlayerControllerFactory } from '../../services/youtubePlayerAdapter';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { ActiveSectionCard } from './ActiveSectionCard';
import { CuratorCalibratorPanel } from './CuratorCalibratorPanel';
import { FormMapTimeline } from './FormMapTimeline';
import { InterpretationLab } from './InterpretationLab';
import { ResumePlaybackBanner } from './ResumePlaybackBanner';
import { YoutubeEmbedStage } from './YoutubeEmbedStage';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface PlayerViewProps {
  readonly work: MusicalWork;
  readonly isVisible?: boolean;
  readonly playerControllerFactory?: PlayerControllerFactory;
}

export function PlayerView({
  work,
  isVisible = true,
  playerControllerFactory,
}: PlayerViewProps) {
  const {
    state,
    isWorkListened,
    isRecordingListened,
    toggleRecordingListened,
    openCatalog,
    openWorkInPlayer,
    openKnowledgeGraph,
  } = useSalonState();

  const playerSectionRef = useRef<HTMLElement | null>(null);
  const backToCatalogBtnRef = useRef<HTMLButtonElement | null>(null);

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
    togglePlay,
    seekTo,
    seekToSection,
    switchRecording,
    switchToManualSyncMode,
    returnToEmbeddedMode,
    resumePlayback,
    dismissResumeBanner,
    saveCustomVideoUrl,
    resetCustomVideoUrl,
    stampSectionStart,
    resetTimings,
  } = useSynchronizedPlayer(work, playerControllerFactory);

  const composer = getComposerById(work.composerId);
  const workListened = isWorkListened(work.id);
  const externalSources = getWorkExternalSources(work.id);
  const miniPlayerTitle = work.shortTitle || work.title;
  const miniPlayerSectionTitle =
    sectionSync.activeSection?.title ??
    sectionSync.nextSection?.title ??
    work.formalSections[0]?.title ??
    '';

  return (
    <>
      <section
        ref={playerSectionRef}
        data-testid="player-view"
        data-visible={String(isVisible)}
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
          onClick={openCatalog}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Vissza a műtárhoz</span>
        </button>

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

      <header className="player-header">
        <div className="player-header__badges">
          <span className="salon-badge salon-badge--era">
            {ERA_LABELS[work.era]}
          </span>
          <span className="salon-badge salon-badge--genre">
            {GENRE_LABELS[work.genre]}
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

        {composer && (
          <div className="player-header__composer-row">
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
                {composer.fullName} ({composer.birthYear} - {composer.deathYear})
              </span>
            </button>
          </div>
        )}

        <h2 id="player-work-title" className="player-header__title">
          {work.title}
        </h2>

        <dl className="player-header__facts">
          <div className="player-header__fact">
            <dt>Műjegyzék</dt>
            <dd>{work.catalogNumber}</dd>
          </div>
          <div className="player-header__fact">
            <dt>Keletkezés</dt>
            <dd className="tabular-nums">{work.compositionYear}</dd>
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

        {externalSources.length > 0 && (
          <div
            data-testid="player-external-sources"
            className="player-header__sources"
            aria-label="További olvasnivaló és kotta"
          >
            <span className="player-header__sources-label">
              További olvasnivaló és kotta:
            </span>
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
                    <FileMusic size={14} aria-hidden="true" />
                  ) : (
                    <Globe size={14} aria-hidden="true" />
                  )}
                  <span>{source.label}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {resumeCandidate && (
        <ResumePlaybackBanner
          candidate={resumeCandidate}
          performerSummary={activeRecording.performerSummary}
          onResume={resumePlayback}
          onDismiss={dismissResumeBanner}
        />
      )}

      <div className="player-layout">
        <div className="player-layout__primary">
          <div className="player-stage-group">
            <p data-testid="player-step-1-cue" className="player-step-cue">
              <span className="player-step-cue__badge">1. lépés</span>
              <span className="player-step-cue__text">
                Indítsd el a lejátszást a videón, vagy az alatta lévő gombbal
              </span>
            </p>

            <YoutubeEmbedStage
              stageContainerRef={stageContainerRef}
              recording={activeRecording}
              workTitle={work.title}
              composerName={composer?.fullName ?? ''}
              snapshot={snapshot}
              effectiveDurationSec={effectiveDurationSec}
              onTogglePlay={togglePlay}
              onSeek={seekTo}
              onSwitchToManualSync={switchToManualSyncMode}
              onReturnToEmbedded={returnToEmbeddedMode}
              onSaveCustomVideo={saveCustomVideoUrl}
              onResetCustomVideo={resetCustomVideoUrl}
            />
          </div>

          <FormMapTimeline
            formalSections={work.formalSections}
            sectionTimings={activeRecording.sectionTimings}
            sectionSync={sectionSync}
            onSeekToSection={seekToSection}
          />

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

          {state.curatorMode && (
            <CuratorCalibratorPanel
              formalSections={work.formalSections}
              recording={activeRecording}
              currentTimeSec={snapshot.currentTimeSec}
              onStampSectionStart={stampSectionStart}
              onResetTimings={resetTimings}
            />
          )}
        </div>

        <aside
          className="player-layout__secondary"
          aria-label="Interpretációs labor és összevető elemzés"
        >
          <InterpretationLab
            work={work}
            recordings={resolvedRecordings}
            activeRecordingId={activeRecording.id}
            structureSyncMessage={structureSyncMessage}
            showLaymanLayer={state.showLaymanLayer}
            isRecordingListened={isRecordingListened}
            onSwitchRecording={switchRecording}
            onToggleRecordingListened={(recordingId) =>
              toggleRecordingListened(recordingId, work.id)
            }
          />
        </aside>
      </div>
      </section>

      {!isVisible && (
        <aside
          data-testid="mini-player-dock"
          className="mini-player-dock"
          aria-label="Háttérben futó lejátszó"
        >
          <div className="mini-player-dock__inner">
            <div className="mini-player-dock__identity">
              {composer && (
                <PortraitAvatar
                  name={composer.fullName}
                  portrait={composer.portrait}
                  size="sm"
                />
              )}
              <div className="mini-player-dock__meta">
                <div className="mini-player-dock__title-row">
                  <strong className="mini-player-dock__work">
                    {miniPlayerTitle}
                  </strong>
                  <span className="mini-player-dock__performer">
                    {activeRecording.performerSummary}
                  </span>
                </div>
                <div className="mini-player-dock__status-row">
                  <span
                    className={`mini-player-dock__status-badge${
                      snapshot.isPlaying
                        ? ' mini-player-dock__status-badge--playing'
                        : ' mini-player-dock__status-badge--paused'
                    }`}
                  >
                    {snapshot.isPlaying ? 'Most szól' : 'Szüneteltetve'}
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
                </div>
              </div>
            </div>

            <div className="mini-player-dock__actions">
              <button
                type="button"
                data-testid="mini-player-toggle-btn"
                className="salon-btn mini-player-dock__toggle-btn"
                onClick={togglePlay}
              >
                {snapshot.isPlaying ? (
                  <>
                    <Pause size={16} aria-hidden="true" />
                    <span>Szünet</span>
                  </>
                ) : (
                  <>
                    <Play size={16} aria-hidden="true" />
                    <span>Lejátszás</span>
                  </>
                )}
              </button>

              <button
                type="button"
                data-testid="mini-player-return-btn"
                className="salon-btn salon-btn--primary mini-player-dock__return-btn"
                onClick={() => {
                  openWorkInPlayer(work.id);
                  requestAnimationFrame(() => {
                    backToCatalogBtnRef.current?.focus();
                  });
                }}
              >
                <Headphones size={16} aria-hidden="true" />
                <span>Vissza a Hallgatóterembe</span>
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
