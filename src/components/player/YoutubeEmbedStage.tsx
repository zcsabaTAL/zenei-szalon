import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Star,
  Timer,
} from 'lucide-react';
import { formatShortPerformerLabel } from '../../services/catalogDiscovery';
import type { ResolvedRecording } from '../../services/structureSync';
import type { PlayerSnapshot } from '../../services/youtubePlayerAdapter';
import { formatTime } from '../../utils/formatTime';
import { buildYoutubeWatchUrl } from '../../utils/youtubeLinks';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { EmbedFallbackPanel } from './EmbedFallbackPanel';
import '../../styles/v34-curated-discovery.css';

export interface YoutubeEmbedStageProps {
  readonly stageContainerRef: RefObject<HTMLDivElement | null>;
  readonly recording: ResolvedRecording;
  readonly recordings?: readonly ResolvedRecording[];
  readonly favoriteRecordingId?: string | null;
  readonly structureSyncMessage?: string;
  readonly momentShareUrl?: string;
  readonly workTitle: string;
  readonly composerName: string;
  readonly snapshot: PlayerSnapshot;
  readonly effectiveDurationSec: number;
  readonly onTogglePlay: () => void;
  readonly onSeek: (targetSec: number) => void;
  readonly onSwitchRecording?: (recordingId: string) => void;
  readonly onToggleFavoriteRecording?: (recordingId: string) => void;
  readonly onSwitchToManualSync: () => void;
  readonly onReturnToEmbedded: () => void;
  readonly onSaveCustomVideo: (urlOrId: string) => boolean;
  readonly onResetCustomVideo: () => void;
}

export function YoutubeEmbedStage({
  stageContainerRef,
  recording,
  recordings,
  favoriteRecordingId = null,
  structureSyncMessage,
  momentShareUrl,
  workTitle,
  composerName,
  snapshot,
  effectiveDurationSec,
  onTogglePlay,
  onSeek,
  onSwitchRecording,
  onToggleFavoriteRecording,
  onSwitchToManualSync,
  onReturnToEmbedded,
  onSaveCustomVideo,
  onResetCustomVideo,
}: YoutubeEmbedStageProps) {
  const [videoInput, setVideoInput] = useState('');
  const [overrideFeedback, setOverrideFeedback] = useState<{
    readonly tone: 'idle' | 'success' | 'error';
    readonly text: string;
  }>({ tone: 'idle', text: '' });
  const [isAdvancedToolsOpen, setIsAdvancedToolsOpen] = useState(false);
  const [isManuallyCollapsed, setIsManuallyCollapsed] = useState(false);

  const isFallback = snapshot.mode === 'fallback';
  const autoOpenAdvanced =
    isFallback ||
    recording.hasCustomVideoOverride ||
    overrideFeedback.tone !== 'idle';

  useEffect(() => {
    setVideoInput('');
    setOverrideFeedback({ tone: 'idle', text: '' });
    setIsAdvancedToolsOpen(false);
    setIsManuallyCollapsed(false);
  }, [recording.id]);

  useEffect(() => {
    if (autoOpenAdvanced) {
      setIsManuallyCollapsed(false);
    }
  }, [autoOpenAdvanced]);

  const showAdvancedTools = isManuallyCollapsed
    ? false
    : isAdvancedToolsOpen || autoOpenAdvanced;
  const searchQuery = encodeURIComponent(
    `${composerName} ${workTitle} ${recording.performerSummary}`,
  );
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
  let directYoutubeUrl: string;
  try {
    directYoutubeUrl = buildYoutubeWatchUrl(
      recording.youtubeVideoId,
      snapshot.currentTimeSec,
    );
  } catch {
    directYoutubeUrl = youtubeSearchUrl;
  }

  const handleVideoOverrideSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const ok = onSaveCustomVideo(videoInput);
    if (!ok) {
      setOverrideFeedback({
        tone: 'error',
        text: 'Érvénytelen YouTube-hivatkozás vagy videóazonosító. Adj meg 11 karakteres ID-t vagy youtube.com / youtu.be linket.',
      });
      return;
    }

    setVideoInput('');
    setOverrideFeedback({
      tone: 'success',
      text: 'Az egyéni YouTube-felvétel mentve és betöltve ezen a böngészőn.',
    });
  };

  const handleResetVideo = () => {
    onResetCustomVideo();
    setVideoInput('');
    setOverrideFeedback({
      tone: 'success',
      text: 'Az eredeti kurátori YouTube-felvétel visszaállítva.',
    });
  };

  const roundedCurrentSec = Math.floor(snapshot.currentTimeSec);
  const momentShareLabel =
    roundedCurrentSec > 0
      ? `Pillanat megosztása (${formatTime(roundedCurrentSec, { padMinutes: true })})`
      : 'Pillanat megosztása';

  const handleSeekRelative = (deltaSec: number) => {
    const nextSec = Math.min(
      effectiveDurationSec,
      Math.max(0, Math.floor(snapshot.currentTimeSec) + deltaSec),
    );
    onSeek(nextSec);
  };

  return (
    <section
      className="youtube-stage"
      aria-label="Videólejátszó és időszinkron"
    >
      <div
        data-testid="youtube-player-container"
        className={`youtube-stage__frame${isFallback ? ' youtube-stage__frame--fallback' : ''}`}
      >
        <div
          ref={stageContainerRef}
          className="youtube-stage__embed-mount"
          hidden={isFallback}
        />

        {snapshot.mode === 'loading' && (
          <div className="youtube-stage__loading" aria-live="polite">
            <p className="youtube-stage__loading-text">
              YouTube koncertfelvétel betöltése...
            </p>
          </div>
        )}

        {isFallback && (
          <EmbedFallbackPanel
            videoId={recording.youtubeVideoId}
            currentTimeSec={snapshot.currentTimeSec}
            durationSec={effectiveDurationSec}
            isPlaying={snapshot.isPlaying}
            fallbackMessage={
              snapshot.fallbackMessage ??
              'A beágyazott videó nem érhető el. Használd a külső YouTube-megnyitást és a kézi időmérőt.'
            }
            canReturnToEmbed={
              snapshot.fallbackReason === 'manual-only' &&
              !recording.embedRestricted
            }
            onTogglePlay={onTogglePlay}
            onSeek={onSeek}
            onReturnToEmbedded={onReturnToEmbedded}
          />
        )}
      </div>

      <div className="youtube-stage__toolbar">
        <div className="youtube-stage__time-group">
          <button
            type="button"
            data-testid="player-toggle-play-btn"
            className="salon-btn"
            onClick={onTogglePlay}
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
            data-testid="player-seek-back-15-btn"
            className="salon-btn youtube-stage__seek-btn"
            aria-label="Visszaugrás 15 másodperccel"
            title="Vissza 15 mp (J vagy Shift+Balra)"
            onClick={() => handleSeekRelative(-15)}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span className="tabular-nums">-15 mp</span>
          </button>

          <button
            type="button"
            data-testid="player-seek-forward-15-btn"
            className="salon-btn youtube-stage__seek-btn"
            aria-label="Előreugrás 15 másodperccel"
            title="Előre 15 mp (L vagy Shift+Jobbra)"
            onClick={() => handleSeekRelative(15)}
          >
            <RotateCw size={15} aria-hidden="true" />
            <span className="tabular-nums">+15 mp</span>
          </button>

          <div className="youtube-stage__clock" aria-label="Lejátszási idő">
            <span
              data-testid="player-current-time"
              className="youtube-stage__time-current tabular-nums"
            >
              {formatTime(snapshot.currentTimeSec, { padMinutes: true })}
            </span>
            <span className="youtube-stage__time-sep" aria-hidden="true">
              /
            </span>
            <span
              data-testid="player-total-duration"
              className="youtube-stage__time-total tabular-nums"
            >
              {formatTime(effectiveDurationSec, { padMinutes: true })}
            </span>
          </div>
        </div>

        <div className="youtube-stage__links">
          {momentShareUrl && (
            <ShareLinkButton
              url={momentShareUrl}
              label={momentShareLabel}
              copiedLabel={
                roundedCurrentSec > 0 ? 'Időbélyeg másolva!' : 'Link másolva!'
              }
              testId="player-moment-share-btn"
              ariaLabel={`Aktuális pillanat linkjének másolása: ${workTitle}`}
              className="youtube-stage__moment-share-btn"
            />
          )}

          <a
            data-testid="youtube-open-direct-link"
            href={directYoutubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="salon-btn youtube-stage__external-link"
          >
            <ExternalLink size={15} aria-hidden="true" />
            <span>Megnyitás a YouTube-on</span>
          </a>
        </div>
      </div>

      {recordings && recordings.length >= 2 && onSwitchRecording && (
        <div
          data-testid="player-quick-ab-bar"
          className="player-quick-ab"
          role="region"
          aria-label="Gyors előadóváltás (A/B)"
        >
          <div className="player-quick-ab__header">
            <span className="player-quick-ab__label">
              <ArrowLeftRight size={14} aria-hidden="true" />
              <span>Gyors előadóváltás (A/B)</span>
            </span>

            <div className="player-quick-ab__header-right">
              <span className="player-quick-ab__hint">
                1 kattintás: ugyanerre a szakaszra ugrik
              </span>
              {onToggleFavoriteRecording && (
                <button
                  type="button"
                  data-testid="player-quick-ab-set-default-btn"
                  className="salon-btn player-quick-ab__default-btn"
                  aria-pressed={favoriteRecordingId === recording.id}
                  data-active={String(favoriteRecordingId === recording.id)}
                  onClick={() => onToggleFavoriteRecording(recording.id)}
                >
                  <Star
                    size={14}
                    aria-hidden="true"
                    className={
                      favoriteRecordingId === recording.id
                        ? 'favorite-star-icon--filled'
                        : undefined
                    }
                  />
                  <span>
                    {favoriteRecordingId === recording.id
                      ? 'Kedvenc alapértelmezett'
                      : 'Beállítás alapértelmezettnek'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div
            className="player-quick-ab__pills"
            role="group"
            aria-label="Előadások közötti gyors váltás"
          >
            {recordings.map((candidate, index) => {
              const isActive = candidate.id === recording.id;
              const isFavoriteDefault = candidate.id === favoriteRecordingId;
              const letter = String.fromCharCode(65 + index);
              return (
                <button
                  key={candidate.id}
                  type="button"
                  data-testid="player-quick-ab-btn"
                  data-recording-id={candidate.id}
                  data-active={String(isActive)}
                  data-favorite-default={String(isFavoriteDefault)}
                  aria-pressed={isActive}
                  title={
                    candidate.embedRestricted
                      ? `${candidate.performerSummary} (${candidate.recordingYear}) · kiadói korlátozás miatt csak a YouTube-on játszható le`
                      : `${candidate.performerSummary} (${candidate.recordingYear})`
                  }
                  className="player-quick-ab__btn"
                  onClick={() => {
                    if (!isActive) {
                      onSwitchRecording(candidate.id);
                    }
                  }}
                >
                  <span className="player-quick-ab__letter" aria-hidden="true">
                    {letter}
                  </span>
                  {isFavoriteDefault && (
                    <>
                      <Star
                        size={13}
                        aria-hidden="true"
                        className="player-quick-ab__fav-star"
                      />
                      <span className="sr-only">
                        {' '}
                        (kedvenc alapértelmezett felvétel)
                      </span>
                    </>
                  )}
                  <span className="player-quick-ab__name">
                    {formatShortPerformerLabel(candidate.performerSummary)}
                  </span>
                  <span className="player-quick-ab__year tabular-nums">
                    ({candidate.recordingYear})
                  </span>
                  {candidate.embedRestricted && (
                    <span
                      data-testid="player-quick-ab-youtube-only-badge"
                      className="player-quick-ab__yt-badge"
                    >
                      <ExternalLink
                        size={12}
                        aria-hidden="true"
                        className="player-quick-ab__ext-icon"
                      />
                      <span>Csak YouTube-on</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {structureSyncMessage && (
            <p
              data-testid="player-quick-ab-sync-note"
              className="player-quick-ab__sync-note"
              role="status"
              aria-live="polite"
            >
              {structureSyncMessage}
            </p>
          )}
        </div>
      )}

      <div className="youtube-stage__advanced">
        <button
          type="button"
          data-testid="youtube-advanced-tools-toggle"
          className="youtube-stage__advanced-toggle"
          aria-expanded={showAdvancedTools}
          aria-controls="youtube-advanced-tools-panel"
          onClick={() => {
            if (showAdvancedTools) {
              setIsAdvancedToolsOpen(false);
              setIsManuallyCollapsed(autoOpenAdvanced);
            } else {
              setIsAdvancedToolsOpen(true);
              setIsManuallyCollapsed(false);
            }
          }}
        >
          <span className="youtube-stage__advanced-toggle-label">
            <span>Lejátszási opciók / egyéni link</span>
            {recording.hasCustomVideoOverride && (
              <span className="salon-badge salon-badge--era">
                Egyéni link aktív
              </span>
            )}
          </span>
          {showAdvancedTools ? (
            <ChevronUp size={16} aria-hidden="true" />
          ) : (
            <ChevronDown size={16} aria-hidden="true" />
          )}
        </button>

        {showAdvancedTools && (
          <div
            id="youtube-advanced-tools-panel"
            data-testid="youtube-advanced-tools-panel"
            className="youtube-stage__advanced-panel"
          >
            <div className="youtube-stage__advanced-actions">
              {!isFallback && (
                <button
                  type="button"
                  data-testid="youtube-switch-manual-sync-btn"
                  className="salon-btn youtube-stage__manual-sync-btn"
                  onClick={onSwitchToManualSync}
                >
                  <Timer size={15} aria-hidden="true" />
                  <span>Külső YouTube + szinkron időmérő</span>
                </button>
              )}

              <a
                data-testid="youtube-search-more-link"
                href={youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-stage__search-link"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>További előadások a YouTube-on</span>
              </a>
            </div>

            <form
              className="video-override-bar"
              onSubmit={handleVideoOverrideSubmit}
              aria-label="Egyéni YouTube-link csere"
            >
              <div className="video-override-bar__header">
                <label
                  htmlFor="custom-video-url-field"
                  className="video-override-bar__label"
                >
                  <Link2 size={15} aria-hidden="true" />
                  <span>
                    Egyéni YouTube-link csere (ha a felvétel elérhetetlenné
                    válna)
                  </span>
                </label>
                {recording.hasCustomVideoOverride && (
                  <span className="salon-badge salon-badge--era">
                    Egyéni link aktív
                  </span>
                )}
              </div>

              <div className="video-override-bar__controls">
                <input
                  id="custom-video-url-field"
                  type="text"
                  data-testid="custom-video-url-input"
                  className="salon-input video-override-bar__input"
                  placeholder="https://www.youtube.com/watch?v=... vagy 11 karakteres ID"
                  value={videoInput}
                  onChange={(event) => setVideoInput(event.target.value)}
                />
                <button
                  type="submit"
                  data-testid="custom-video-url-save-btn"
                  className="salon-btn"
                >
                  Link mentése
                </button>
                {recording.hasCustomVideoOverride && (
                  <button
                    type="button"
                    data-testid="custom-video-url-reset-btn"
                    className="salon-btn"
                    onClick={handleResetVideo}
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    <span>Visszaállítás</span>
                  </button>
                )}
              </div>

              {overrideFeedback.tone !== 'idle' && (
                <p
                  role="status"
                  data-testid="custom-video-url-feedback"
                  className={`video-override-bar__feedback video-override-bar__feedback--${overrideFeedback.tone}`}
                >
                  {overrideFeedback.text}
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
