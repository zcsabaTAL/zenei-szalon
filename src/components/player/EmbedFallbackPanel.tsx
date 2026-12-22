import {
  AlertTriangle,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Tv,
} from 'lucide-react';
import { formatTime } from '../../utils/formatTime';
import { buildYoutubeWatchUrl } from '../../utils/youtubeLinks';

export interface EmbedFallbackPanelProps {
  readonly videoId: string;
  readonly currentTimeSec: number;
  readonly durationSec: number;
  readonly isPlaying: boolean;
  readonly fallbackMessage: string;
  readonly canReturnToEmbed?: boolean;
  readonly onTogglePlay: () => void;
  readonly onSeek: (targetSec: number) => void;
  readonly onReturnToEmbedded?: () => void;
}

function buildWatchUrlWithTimestamp(videoId: string, currentSec: number): string {
  const safeSec = Math.max(0, Math.floor(Number.isFinite(currentSec) ? currentSec : 0));
  try {
    const base = buildYoutubeWatchUrl(videoId, safeSec);
    const parsed = new URL(base);
    parsed.searchParams.set('t', `${safeSec}s`);
    return parsed.toString();
  } catch {
    const url = new URL('https://www.youtube.com/watch');
    if (videoId.trim()) {
      url.searchParams.set('v', videoId.trim());
    }
    url.searchParams.set('t', `${safeSec}s`);
    return url.toString();
  }
}

export function EmbedFallbackPanel({
  videoId,
  currentTimeSec,
  durationSec,
  isPlaying,
  fallbackMessage,
  canReturnToEmbed = false,
  onTogglePlay,
  onSeek,
  onReturnToEmbedded,
}: EmbedFallbackPanelProps) {
  const safeMax = Math.max(1, Math.floor(durationSec));
  const safeValue = Math.min(safeMax, Math.max(0, Math.floor(currentTimeSec)));
  const externalUrl = buildWatchUrlWithTimestamp(videoId, safeValue);

  return (
    <div
      data-testid="embed-fallback-banner"
      role="alert"
      className="embed-fallback"
    >
      <div className="embed-fallback__header">
        <AlertTriangle
          size={22}
          aria-hidden="true"
          className="embed-fallback__icon"
        />
        <div className="embed-fallback__copy">
          <h3 className="embed-fallback__title">
            Kézi szinkronizáló mód aktív
          </h3>
          <p className="embed-fallback__message">{fallbackMessage}</p>
        </div>
      </div>

      <div className="embed-fallback__actions">
        <a
          data-testid="embed-fallback-external-link"
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="salon-btn salon-btn--primary embed-fallback__link"
        >
          <ExternalLink size={16} aria-hidden="true" />
          <span className="tabular-nums">
            Megnyitás a YouTube-on ({formatTime(safeValue, { padMinutes: true })})
          </span>
        </a>

        <button
          type="button"
          data-testid="manual-timer-toggle-btn"
          className="salon-btn"
          onClick={onTogglePlay}
        >
          {isPlaying ? (
            <>
              <Pause size={16} aria-hidden="true" />
              <span>Kézi időmérő szüneteltetése</span>
            </>
          ) : (
            <>
              <Play size={16} aria-hidden="true" />
              <span>Kézi időmérő indítása</span>
            </>
          )}
        </button>

        <button
          type="button"
          className="salon-btn"
          onClick={() => onSeek(Math.max(0, safeValue - 15))}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>-15 mp</span>
        </button>

        {canReturnToEmbed && onReturnToEmbedded && (
          <button
            type="button"
            data-testid="return-to-embed-btn"
            className="salon-btn"
            onClick={onReturnToEmbedded}
          >
            <Tv size={16} aria-hidden="true" />
            <span>Vissza a beágyazott lejátszóhoz</span>
          </button>
        )}
      </div>

      <div className="embed-fallback__scrubber">
        <label
          htmlFor="manual-timer-seek-range"
          className="embed-fallback__scrubber-label"
        >
          <span>Kézi időmérő pozíciója</span>
          <span className="tabular-nums">
            {formatTime(safeValue, { padMinutes: true })} /{' '}
            {formatTime(safeMax, { padMinutes: true })}
          </span>
        </label>
        <input
          id="manual-timer-seek-range"
          type="range"
          data-testid="manual-timer-seek-input"
          className="embed-fallback__range"
          min={0}
          max={safeMax}
          step={1}
          value={safeValue}
          aria-label="Kézi időmérő pozíciója másodpercben"
          onChange={(event) => onSeek(Number(event.target.value))}
        />
      </div>
    </div>
  );
}
