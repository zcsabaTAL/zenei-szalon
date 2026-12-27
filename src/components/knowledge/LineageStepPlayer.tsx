import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Headphones,
  Landmark,
  Play,
  Star,
  X,
} from 'lucide-react';
import {
  RECORDING_DOSSIER_KIND_LABELS,
  getRecordingDossier,
} from '../../data/recordingDossiers';
import {
  getSectionSeekTargetSec,
  resolveRecordingEffectiveState,
  type ResolvedRecording,
} from '../../services/structureSync';
import {
  useSalonState,
  type OpenWorkInPlayerOptions,
} from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeWatchUrl,
} from '../../utils/youtubeLinks';

export interface LineageInlineActivation {
  readonly stepId: string;
  readonly workId: string;
  readonly recordingId: string;
  readonly sectionId: string | null;
}

export interface LineageStepPlayerProps {
  readonly stepId: string;
  readonly work: MusicalWork;
  readonly isActive: boolean;
  readonly activeRecordingId?: string | null;
  readonly activeSectionId?: string | null;
  readonly onActivate: (activation: LineageInlineActivation) => void;
  readonly onClose: () => void;
  readonly onOpenInHallgatoterem: (
    workId: string,
    options?: OpenWorkInPlayerOptions,
  ) => void;
  readonly maxVisibleSections?: number;
  readonly compact?: boolean;
}

function selectDefaultRecording(
  recordings: readonly ResolvedRecording[],
  favoriteRecordingId: string | null,
): ResolvedRecording | undefined {
  if (favoriteRecordingId) {
    const favorite = recordings.find((rec) => rec.id === favoriteRecordingId);
    if (favorite) {
      return favorite;
    }
  }
  return recordings.find((rec) => !rec.embedRestricted) ?? recordings[0];
}

export function LineageStepPlayer({
  stepId,
  work,
  isActive,
  activeRecordingId = null,
  activeSectionId = null,
  onActivate,
  onClose,
  onOpenInHallgatoterem,
  maxVisibleSections = 6,
  compact = false,
}: LineageStepPlayerProps) {
  const { state, getFavoriteRecordingIdForWork } = useSalonState();
  const [showAllSections, setShowAllSections] = useState(false);

  useEffect(() => {
    setShowAllSections(false);
  }, [stepId, work.id]);

  const resolvedRecordings = useMemo(
    () =>
      work.recordings.map((rec) => resolveRecordingEffectiveState(rec, state)),
    [work.recordings, state],
  );

  const favoriteRecordingId = getFavoriteRecordingIdForWork(work.id);

  const defaultRecording = useMemo(
    () => selectDefaultRecording(resolvedRecordings, favoriteRecordingId),
    [resolvedRecordings, favoriteRecordingId],
  );

  const activeRec = useMemo(() => {
    if (isActive && activeRecordingId) {
      const matched = resolvedRecordings.find(
        (rec) => rec.id === activeRecordingId,
      );
      if (matched) {
        return matched;
      }
    }
    return defaultRecording;
  }, [isActive, activeRecordingId, resolvedRecordings, defaultRecording]);

  if (!activeRec) {
    return null;
  }

  const effectiveSectionId =
    isActive && activeSectionId
      ? activeSectionId
      : (work.formalSections[0]?.id ?? null);

  const resolvedStartSec = effectiveSectionId
    ? (getSectionSeekTargetSec(activeRec, effectiveSectionId) ??
      activeRec.sectionTimings[0]?.startSec ??
      0)
    : 0;
  const startSec = Math.max(0, Math.floor(resolvedStartSec));

  const hasLongSectionList = work.formalSections.length > 8;
  const visibleSections =
    hasLongSectionList && !showAllSections
      ? work.formalSections.slice(0, maxVisibleSections)
      : work.formalSections;
  const hiddenSectionsCount = Math.max(
    0,
    work.formalSections.length - visibleSections.length,
  );

  const activeDossier = getRecordingDossier(activeRec.id);
  const activeSectionObj = effectiveSectionId
    ? work.formalSections.find((section) => section.id === effectiveSectionId)
    : undefined;

  const handleTogglePlay = () => {
    if (isActive) {
      onClose();
      return;
    }
    onActivate({
      stepId,
      workId: work.id,
      recordingId: activeRec.id,
      sectionId: work.formalSections[0]?.id ?? null,
    });
  };

  const handlePlaySection = (sectionId: string) => {
    onActivate({
      stepId,
      workId: work.id,
      recordingId: activeRec.id,
      sectionId,
    });
  };

  const handleSwitchRecording = (recordingId: string) => {
    onActivate({
      stepId,
      workId: work.id,
      recordingId,
      sectionId: effectiveSectionId,
    });
  };

  return (
    <div
      data-testid="lineage-step-player"
      data-step-id={stepId}
      data-work-id={work.id}
      data-active={String(isActive)}
      className={`lineage-step-player${isActive ? ' lineage-step-player--active' : ''}${compact ? ' lineage-step-player--compact' : ''}`}
    >
      <div className="lineage-step-player__bar">
        <div className="lineage-step-player__bar-info">
          <span className="lineage-step-player__work-label">
            <Headphones size={14} aria-hidden="true" />
            <span>{work.shortTitle}</span>
          </span>
          <span className="lineage-step-player__rec-meta tabular-nums">
            {activeRec.performerSummary.includes(
              String(activeRec.recordingYear),
            )
              ? activeRec.performerSummary
              : `${activeRec.performerSummary} (${activeRec.recordingYear})`}
          </span>
        </div>

        <button
          type="button"
          data-testid="lineage-inline-play-btn"
          data-step-id={stepId}
          data-work-id={work.id}
          aria-expanded={isActive}
          className={`salon-btn lineage-step-player__toggle-btn${isActive ? '' : ' salon-btn--primary'}`}
          onClick={handleTogglePlay}
        >
          {isActive ? (
            <>
              <X size={15} aria-hidden="true" />
              <span>Lejátszó bezárása</span>
            </>
          ) : (
            <>
              <Play size={15} aria-hidden="true" />
              <span>Itt lejátszás</span>
            </>
          )}
        </button>
      </div>

      {work.formalSections.length > 0 && (
        <div
          className="lineage-step-player__sections"
          aria-label={`Tételek és szakaszok: ${work.shortTitle}`}
        >
          <span className="lineage-step-player__sections-label">
            Tételek és szakaszok ({work.formalSections.length})
          </span>
          <div className="lineage-step-player__section-pills">
            {visibleSections.map((section) => {
              const secStart =
                getSectionSeekTargetSec(activeRec, section.id) ?? 0;
              const isSectionActive =
                isActive && effectiveSectionId === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  data-testid="lineage-section-play-btn"
                  data-step-id={stepId}
                  data-section-id={section.id}
                  data-active={String(isSectionActive)}
                  aria-pressed={isSectionActive}
                  className={`lineage-section-pill${isSectionActive ? ' lineage-section-pill--active' : ''}`}
                  onClick={() => handlePlaySection(section.id)}
                >
                  <span className="lineage-section-pill__play" aria-hidden="true">
                    <Play size={11} />
                  </span>
                  <span className="lineage-section-pill__title">
                    {section.title}
                  </span>
                  <span className="lineage-section-pill__time tabular-nums">
                    {formatTime(secStart, { padMinutes: true })}
                  </span>
                </button>
              );
            })}

            {hasLongSectionList && (
              <button
                type="button"
                data-testid="lineage-sections-expand-btn"
                data-step-id={stepId}
                aria-expanded={showAllSections}
                className="lineage-section-expand-btn"
                onClick={() => setShowAllSections((prev) => !prev)}
              >
                {showAllSections ? (
                  <>
                    <ChevronUp size={14} aria-hidden="true" />
                    <span>Kevesebb szakasz</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={14} aria-hidden="true" />
                    <span>
                      További {hiddenSectionsCount} szakasz mutatása
                    </span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {isActive && (
        <div
          data-testid="lineage-inline-stage"
          data-step-id={stepId}
          data-work-id={work.id}
          data-recording-id={activeRec.id}
          className="lineage-step-player__stage"
        >
          {resolvedRecordings.length >= 2 && (
            <div
              className="lineage-step-player__recordings"
              role="group"
              aria-label={`Felvétel választása: ${work.shortTitle}`}
            >
              <span className="lineage-step-player__recordings-label">
                Előadások összehasonlítása
              </span>
              <div className="lineage-step-player__recording-pills">
                {resolvedRecordings.map((rec, index) => {
                  const isSelectedRec = rec.id === activeRec.id;
                  const letter = String.fromCharCode(65 + index);
                  const isFav = rec.id === favoriteRecordingId;

                  return (
                    <button
                      key={rec.id}
                      type="button"
                      data-testid="lineage-inline-recording-btn"
                      data-recording-id={rec.id}
                      data-active={String(isSelectedRec)}
                      aria-pressed={isSelectedRec}
                      className={`lineage-recording-pill${isSelectedRec ? ' lineage-recording-pill--active' : ''}`}
                      onClick={() => handleSwitchRecording(rec.id)}
                    >
                      <span className="lineage-recording-pill__letter">
                        {letter}
                      </span>
                      <span className="lineage-recording-pill__name">
                        {rec.performerSummary}
                      </span>
                      {!rec.performerSummary.includes(
                        String(rec.recordingYear),
                      ) && (
                        <span className="lineage-recording-pill__year tabular-nums">
                          {rec.recordingYear}
                        </span>
                      )}
                      {isFav && (
                        <span
                          className="lineage-recording-pill__star"
                          aria-label="Kedvenc alapértelmezett"
                        >
                          <Star
                            size={12}
                            aria-hidden="true"
                            className="favorite-star-icon--filled"
                          />
                        </span>
                      )}
                      {rec.embedRestricted && (
                        <span className="lineage-recording-pill__restricted">
                          <ExternalLink size={11} aria-hidden="true" />
                          <span>Csak YouTube-on</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeSectionObj && (
            <div className="lineage-step-player__now-playing">
              <span className="lineage-step-player__now-label">
                Kiválasztott szakasz:
              </span>
              <strong className="lineage-step-player__now-title">
                {activeSectionObj.title}
              </strong>
              <span className="lineage-step-player__now-time tabular-nums">
                ({formatTime(startSec, { padMinutes: true })})
              </span>
            </div>
          )}

          {activeRec.embedRestricted ? (
            <div
              data-testid="lineage-inline-restricted-notice"
              className="lineage-step-player__restricted-box"
            >
              <p className="lineage-step-player__restricted-text">
                Ez a felvétel kiadói korlátozás miatt közvetlenül a YouTube
                felületén indul el a kiválasztott pontról.
              </p>
              <a
                href={buildYoutubeWatchUrl(activeRec.youtubeVideoId, startSec)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="lineage-inline-youtube-link"
                className="salon-btn salon-btn--primary"
              >
                <span>Megnyitás YouTube-on</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="lineage-step-player__embed-wrap">
              <iframe
                key={`${activeRec.id}-${startSec}`}
                data-testid="lineage-inline-iframe"
                className="lineage-step-player__iframe"
                src={buildYoutubeEmbedUrl(activeRec.youtubeVideoId, {
                  startSec,
                  autoplay: true,
                  enableJsApi: false,
                })}
                title={`${work.shortTitle} - ${activeRec.performerSummary}`}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          {activeDossier && (
            <section
              data-testid="lineage-inline-dossier"
              data-recording-id={activeRec.id}
              className="lineage-inline-dossier"
              aria-label={`Előadás-dosszié: ${activeRec.performerSummary}`}
            >
              <div className="lineage-inline-dossier__header">
                <span className="lineage-inline-dossier__title">
                  <Landmark size={15} aria-hidden="true" />
                  <span>Előadás-dosszié</span>
                </span>
                <span
                  className={`recording-dossier__kind-badge recording-dossier__kind-badge--${activeDossier.recordingKind}`}
                >
                  {RECORDING_DOSSIER_KIND_LABELS[activeDossier.recordingKind]}
                </span>
                <span className="recording-dossier__source-pill">
                  {activeDossier.sourceLabel}
                </span>
              </div>

              <div className="lineage-inline-dossier__grid">
                <div className="recording-dossier__section">
                  <p className="recording-dossier__heading lineage-step-player__dossier-title">
                    Alkalom és háttér
                  </p>
                  <p className="recording-dossier__text">
                    {activeDossier.occasionAndContext}
                  </p>
                </div>

                <div className="recording-dossier__section">
                  <p className="recording-dossier__heading lineage-step-player__dossier-title">
                    Fogadtatás és értékelés
                  </p>
                  <p className="recording-dossier__text">
                    {activeDossier.receptionAndImpact}
                  </p>
                </div>
              </div>

              <div className="recording-dossier__spotlight">
                <p className="recording-dossier__spotlight-heading lineage-step-player__dossier-title">
                  <Headphones size={14} aria-hidden="true" />
                  <span>Mire figyelj?</span>
                </p>
                <p className="recording-dossier__spotlight-text">
                  {activeDossier.listeningSpotlight}
                </p>
              </div>
            </section>
          )}

          <div className="lineage-step-player__footer">
            <button
              type="button"
              data-testid="lineage-inline-open-player-btn"
              data-work-id={work.id}
              data-recording-id={activeRec.id}
              className="salon-btn salon-btn--primary"
              onClick={() =>
                onOpenInHallgatoterem(work.id, {
                  recordingId: activeRec.id,
                  seekSec: startSec,
                })
              }
            >
              <Headphones size={15} aria-hidden="true" />
              <span>Teljes Hallgatóterem</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>

            {!activeRec.embedRestricted && (
              <a
                href={buildYoutubeWatchUrl(activeRec.youtubeVideoId, startSec)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="lineage-inline-youtube-link"
                className="salon-btn"
              >
                <span>Megnyitás YouTube-on</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
