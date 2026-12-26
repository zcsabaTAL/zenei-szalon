import { useEffect, useId, useState } from 'react';
import {
  BookOpen,
  Clock,
  ExternalLink,
  Library,
  Play,
  Video,
  X,
} from 'lucide-react';
import type { RelatedVideoItem } from '../../data/relatedVideos';
import { useSalonState } from '../../state/SalonStateContext';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeWatchUrl,
} from '../../utils/youtubeLinks';

export interface RelatedVideosSectionProps {
  readonly videos: readonly RelatedVideoItem[];
  readonly kicker?: string;
  readonly heading?: string;
  readonly lead?: string;
  readonly showLaymanLayer?: boolean;
  readonly isParentVisible?: boolean;
  readonly testId?: string;
}

export function RelatedVideosSection({
  videos,
  kicker = 'ARCHÍV INTERJÚK, PORTRÉK ÉS FELDOLGOZÁSOK',
  heading = 'Kapcsolódó videók és dokumentumfilmek',
  lead = 'A videó elindításakor a háttérben szóló Hallgatóterem automatikusan szünetre vált.',
  showLaymanLayer = false,
  isParentVisible = true,
  testId = 'related-videos-section',
}: RelatedVideosSectionProps) {
  const { requestPauseBackgroundPlayer, openLibrary } = useSalonState();
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);
  const [failedThumbIds, setFailedThumbIds] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const headingId = useId();

  const videoSignature = videos.map((video) => video.id).join('|');
  useEffect(() => {
    setActiveEmbedId(null);
    setFailedThumbIds({});
  }, [videoSignature]);

  useEffect(() => {
    if (!isParentVisible) {
      setActiveEmbedId(null);
    }
  }, [isParentVisible]);

  if (videos.length === 0) {
    return null;
  }

  const handleToggleEmbed = (videoId: string) => {
    if (activeEmbedId === videoId) {
      setActiveEmbedId(null);
      return;
    }
    requestPauseBackgroundPlayer();
    setActiveEmbedId(videoId);
  };

  return (
    <section
      data-testid={testId}
      className="related-videos-section"
      aria-labelledby={headingId}
    >
      <div className="related-videos-section__header">
        <div className="related-videos-section__intro">
          <span className="salon-kicker">{kicker}</span>
          <h3 id={headingId} className="related-videos-section__title">
            <Video size={18} aria-hidden="true" />
            <span>{heading}</span>
          </h3>
          {lead && <p className="related-videos-section__lead">{lead}</p>}
        </div>

        <button
          type="button"
          data-testid="related-videos-open-library-btn"
          className="salon-btn"
          onClick={() => openLibrary({ shelf: 'videos' })}
        >
          <Library size={16} aria-hidden="true" />
          <span>Teljes Videótár</span>
        </button>
      </div>

      <div className="related-videos-grid">
        {videos.map((video) => {
          const isPlayingHere = activeEmbedId === video.id;
          const watchUrl = buildYoutubeWatchUrl(video.youtubeVideoId);

          return (
            <article
              key={video.id}
              data-testid="related-video-card"
              data-video-id={video.id}
              data-playing={String(isPlayingHere)}
              className={`related-video-card${isPlayingHere ? ' related-video-card--playing' : ''}`}
            >
              <div className="related-video-card__meta">
                <span className="salon-badge salon-badge--era">
                  {video.categoryBadge}
                </span>
                <span className="salon-badge salon-badge--genre tabular-nums">
                  <Clock size={13} aria-hidden="true" />
                  <span>{video.durationLabel}</span>
                </span>
              </div>

              <h4 className="related-video-card__title">{video.title}</h4>
              <p className="related-video-card__channel">
                Csatorna: {video.channel}
              </p>
              <p className="related-video-card__summary">{video.description}</p>

              {showLaymanLayer && video.laymanHint && (
                <div
                  data-testid="related-video-layman"
                  className="related-video-card__layman"
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>{video.laymanHint}</span>
                </div>
              )}

              {isPlayingHere ? (
                <div
                  data-testid="related-video-embed"
                  className="related-video-card__embed-wrap"
                >
                  <iframe
                    data-testid="related-video-iframe"
                    className="related-video-card__iframe"
                    src={buildYoutubeEmbedUrl(video.youtubeVideoId, {
                      autoplay: true,
                      enableJsApi: false,
                    })}
                    title={video.title}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <button
                  type="button"
                  data-testid="related-video-thumb-btn"
                  data-video-id={video.id}
                  className="video-thumb-btn"
                  aria-label={`Videó lejátszása itt: ${video.title}`}
                  onClick={() => handleToggleEmbed(video.id)}
                >
                  {!failedThumbIds[video.id] && (
                    <img
                      src={`https://i.ytimg.com/vi/${video.youtubeVideoId}/hqdefault.jpg`}
                      alt={`${video.title} videó előnézeti kép`}
                      loading="lazy"
                      className="video-thumb-btn__img"
                      onError={() =>
                        setFailedThumbIds((prev) =>
                          prev[video.id] ? prev : { ...prev, [video.id]: true },
                        )
                      }
                    />
                  )}
                  <span className="video-thumb-btn__scrim" aria-hidden="true" />
                  <span className="video-thumb-btn__play" aria-hidden="true">
                    <Play size={22} />
                  </span>
                  <span className="video-thumb-btn__channel">
                    {video.channel}
                  </span>
                  <span className="video-thumb-btn__duration tabular-nums">
                    {video.durationLabel}
                  </span>
                </button>
              )}

              <div className="related-video-card__actions">
                <button
                  type="button"
                  data-testid="related-video-play-btn"
                  data-video-id={video.id}
                  aria-expanded={isPlayingHere}
                  className="salon-btn salon-btn--primary"
                  onClick={() => handleToggleEmbed(video.id)}
                >
                  {isPlayingHere ? (
                    <>
                      <X size={16} aria-hidden="true" />
                      <span>Lejátszó bezárása</span>
                    </>
                  ) : (
                    <>
                      <Play size={16} aria-hidden="true" />
                      <span>Lejátszás itt</span>
                    </>
                  )}
                </button>

                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="related-video-youtube-link"
                  className="salon-btn"
                >
                  <span>Megnyitás YouTube-on</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
