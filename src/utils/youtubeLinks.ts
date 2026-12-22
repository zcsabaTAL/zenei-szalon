export const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
  'www.youtu.be',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
]);

export function isValidYoutubeVideoId(candidate: string): boolean {
  return YOUTUBE_VIDEO_ID_PATTERN.test(candidate);
}

export function extractYoutubeVideoId(input: string): string | null {
  if (typeof input !== 'string') {
    return null;
  }

  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  if (isValidYoutubeVideoId(trimmed)) {
    return trimmed;
  }

  const normalizedUrlCandidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^(www\.|m\.|music\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(
          trimmed,
        )
      ? `https://${trimmed}`
      : null;

  if (!normalizedUrlCandidate) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalizedUrlCandidate);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  if (host === 'youtu.be' || host === 'www.youtu.be') {
    const firstSegment = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    return isValidYoutubeVideoId(firstSegment) ? firstSegment : null;
  }

  const vParam = parsed.searchParams.get('v');
  if (vParam && isValidYoutubeVideoId(vParam)) {
    return vParam;
  }

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (
    segments.length >= 2 &&
    (segments[0] === 'embed' ||
      segments[0] === 'shorts' ||
      segments[0] === 'live' ||
      segments[0] === 'v')
  ) {
    const idCandidate = segments[1] ?? '';
    return isValidYoutubeVideoId(idCandidate) ? idCandidate : null;
  }

  return null;
}

export function buildYoutubeWatchUrl(videoId: string, startSec?: number): string {
  const safeId = extractYoutubeVideoId(videoId);
  if (!safeId) {
    throw new Error(`Invalid YouTube video ID: ${videoId}`);
  }

  const url = new URL('https://www.youtube.com/watch');
  url.searchParams.set('v', safeId);

  if (typeof startSec === 'number' && Number.isFinite(startSec) && startSec > 0) {
    url.searchParams.set('t', `${Math.floor(startSec)}s`);
  }

  return url.toString();
}

export interface YoutubeEmbedUrlOptions {
  readonly startSec?: number;
  readonly autoplay?: boolean;
  readonly enableJsApi?: boolean;
  readonly origin?: string;
}

export function buildYoutubeEmbedUrl(
  videoId: string,
  options?: YoutubeEmbedUrlOptions,
): string {
  const safeId = extractYoutubeVideoId(videoId);
  if (!safeId) {
    throw new Error(`Invalid YouTube video ID: ${videoId}`);
  }

  const url = new URL(`https://www.youtube-nocookie.com/embed/${safeId}`);
  url.searchParams.set('rel', '0');
  url.searchParams.set('modestbranding', '1');
  url.searchParams.set('playsinline', '1');

  if (options?.enableJsApi !== false) {
    url.searchParams.set('enablejsapi', '1');
  }
  if (
    typeof options?.startSec === 'number' &&
    Number.isFinite(options.startSec) &&
    options.startSec > 0
  ) {
    url.searchParams.set('start', String(Math.floor(options.startSec)));
  }
  if (options?.autoplay) {
    url.searchParams.set('autoplay', '1');
  }
  if (options?.origin) {
    url.searchParams.set('origin', options.origin);
  }

  return url.toString();
}
