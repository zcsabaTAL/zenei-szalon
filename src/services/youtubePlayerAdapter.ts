import { extractYoutubeVideoId } from '../utils/youtubeLinks';

export type PlayerMode = 'loading' | 'youtube' | 'fallback';

export type PlayerPlaybackStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'error';

export type PlayerFallbackReason =
  | 'embed-restricted'
  | 'api-load-failed'
  | 'api-timeout'
  | 'yt-error-2'
  | 'yt-error-5'
  | 'yt-error-100'
  | 'yt-error-101'
  | 'yt-error-150'
  | 'yt-error-unknown'
  | 'manual-only';

export interface PlayerSnapshot {
  readonly mode: PlayerMode;
  readonly status: PlayerPlaybackStatus;
  readonly videoId: string;
  readonly currentTimeSec: number;
  readonly durationSec: number;
  readonly isPlaying: boolean;
  readonly fallbackReason: PlayerFallbackReason | null;
  readonly fallbackMessage: string | null;
  readonly errorCode: number | null;
}

export interface PlayerLoadRequest {
  readonly container: HTMLElement | null;
  readonly videoId: string;
  readonly durationSec: number;
  readonly startSec?: number;
  readonly embedRestricted?: boolean;
  readonly autoplay?: boolean;
}

export interface YTPlayerInstance {
  playVideo?: () => void;
  pauseVideo?: () => void;
  seekTo?: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime?: () => number;
  getDuration?: () => number;
  getPlayerState?: () => number;
  destroy?: () => void;
}

export interface YTPlayerConfig {
  readonly host?: string;
  readonly videoId: string;
  readonly width?: string | number;
  readonly height?: string | number;
  readonly playerVars?: Readonly<Record<string, string | number>>;
  readonly events?: {
    readonly onReady?: (event: { target: YTPlayerInstance }) => void;
    readonly onStateChange?: (event: {
      target: YTPlayerInstance;
      data: number;
    }) => void;
    readonly onError?: (event: {
      target: YTPlayerInstance;
      data: number;
    }) => void;
  };
}

export interface YTNamespace {
  readonly Player: new (
    element: HTMLElement | string,
    config: YTPlayerConfig,
  ) => YTPlayerInstance;
  readonly PlayerState?: {
    readonly UNSTARTED?: number;
    readonly ENDED?: number;
    readonly PLAYING?: number;
    readonly PAUSED?: number;
    readonly BUFFERING?: number;
    readonly CUED?: number;
  };
}

export type YoutubeApiScriptLoader = (
  timeoutMs: number,
) => Promise<YTNamespace>;

export interface YoutubePlayerControllerOptions {
  readonly pollIntervalMs?: number;
  readonly apiTimeoutMs?: number;
  readonly scriptLoader?: YoutubeApiScriptLoader;
  readonly now?: () => number;
  readonly forceFallbackReason?: PlayerFallbackReason;
}

export interface YoutubePlayerController {
  readonly load: (request: PlayerLoadRequest) => void;
  readonly play: () => void;
  readonly pause: () => void;
  readonly togglePlay: () => void;
  readonly seekTo: (targetSec: number) => void;
  readonly enterManualSyncMode: () => void;
  readonly getSnapshot: () => PlayerSnapshot;
  readonly subscribe: (listener: (snapshot: PlayerSnapshot) => void) => () => void;
  readonly destroy: () => void;
}

export type PlayerControllerFactory = (
  options?: YoutubePlayerControllerOptions,
) => YoutubePlayerController;

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const YOUTUBE_IFRAME_API_SRC = 'https://www.youtube.com/iframe_api';
const YOUTUBE_EMBED_HOST = 'https://www.youtube.com';
const DEFAULT_POLL_INTERVAL_MS = 250;
const DEFAULT_API_TIMEOUT_MS = 5000;

const YT_STATE_ENDED = 0;
const YT_STATE_PLAYING = 1;
const YT_STATE_PAUSED = 2;
const YT_STATE_BUFFERING = 3;
const YT_STATE_CUED = 5;

class ScriptLoadError extends Error {
  readonly reason: 'api-load-failed' | 'api-timeout';

  constructor(reason: 'api-load-failed' | 'api-timeout', message: string) {
    super(message);
    this.name = 'ScriptLoadError';
    this.reason = reason;
  }
}

export function mapYoutubeErrorCodeToReason(
  errorCode: number,
): PlayerFallbackReason {
  switch (errorCode) {
    case 2:
      return 'yt-error-2';
    case 5:
      return 'yt-error-5';
    case 100:
      return 'yt-error-100';
    case 101:
      return 'yt-error-101';
    case 150:
      return 'yt-error-150';
    default:
      return 'yt-error-unknown';
  }
}

export function getFallbackReasonMessage(
  reason: PlayerFallbackReason,
  errorCode?: number | null,
): string {
  switch (reason) {
    case 'embed-restricted':
      return 'Ez a felvétel beágyazási korlátozás alatt áll. Nyisd meg a YouTube-on a pontos időbélyeggel, és kövesd a formai térképet a kézi időmérővel.';
    case 'api-load-failed':
      return 'A YouTube lejátszó jelenleg nem érhető el (offline vagy blokkolt kapcsolat). A kézi szinkronizáló időmérővel zavartalanul követhető az elemzés.';
    case 'api-timeout':
      return 'A YouTube lejátszó betöltése túllépte az időkorlátot. Átváltottunk kézi szinkronizáló módra.';
    case 'yt-error-2':
      return 'Érvénytelen YouTube videóparaméter (hibakód: 2). A kézi időmérővel folytatható a formai követés.';
    case 'yt-error-5':
      return 'A HTML5 lejátszó nem tudta elindítani a videót (hibakód: 5). A felvétel külön YouTube lapon nyitható meg, és a kézi időmérővel követhető.';
    case 'yt-error-100':
      return 'A YouTube videó nem található vagy privátra állították (hibakód: 100). Használd a videócsere mezőt vagy a kézi időmérőt.';
    case 'yt-error-101':
      return 'A jogtulajdonos nem engedélyezi a beágyazott lejátszást (hibakód: 101). Nyisd meg a felvételt a YouTube-on, és kövesd a szakaszokat a kézi időmérővel.';
    case 'yt-error-150':
      return 'A jogtulajdonos letiltotta a beágyazott lejátszást ezen a felületen (hibakód: 150). Nyisd meg a felvételt a YouTube-on, és kövesd a szakaszokat a kézi időmérővel.';
    case 'manual-only':
      return 'Kézi szinkronizáló mód aktív. Nyisd meg a felvételt külső YouTube lapon, és indítsd el a kézi időmérőt a formai térkép követéséhez.';
    case 'yt-error-unknown':
    default: {
      const codeText =
        typeof errorCode === 'number' ? ` (hibakód: ${errorCode})` : '';
      return `YouTube lejátszási hiba${codeText}. Átváltottunk kézi szinkronizáló módra.`;
    }
  }
}

function defaultNow(): number {
  if (
    typeof performance !== 'undefined' &&
    typeof performance.now === 'function'
  ) {
    return performance.now();
  }
  return Date.now();
}

function clampTime(sec: number, durationSec: number): number {
  if (!Number.isFinite(sec) || sec < 0) {
    return 0;
  }
  if (Number.isFinite(durationSec) && durationSec > 0) {
    return Math.min(sec, durationSec);
  }
  return sec;
}

let inFlightYoutubeApiPromise: Promise<YTNamespace> | null = null;

export function loadYoutubeIframeApiScript(
  timeoutMs: number = DEFAULT_API_TIMEOUT_MS,
): Promise<YTNamespace> {
  if (
    typeof window !== 'undefined' &&
    window.YT &&
    typeof window.YT.Player === 'function'
  ) {
    return Promise.resolve(window.YT);
  }

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(
      new ScriptLoadError(
        'api-load-failed',
        'A böngésző DOM környezet nem érhető el a YouTube API betöltéséhez.',
      ),
    );
  }

  if (inFlightYoutubeApiPromise !== null) {
    return inFlightYoutubeApiPromise;
  }

  inFlightYoutubeApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    let settled = false;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;
    let scriptElement: HTMLScriptElement | null = null;

    const previousReadyHandler = window.onYouTubeIframeAPIReady;

    const cleanup = (removeBrokenScript: boolean) => {
      if (timeoutHandle !== null) {
        clearTimeout(timeoutHandle);
        timeoutHandle = null;
      }
      inFlightYoutubeApiPromise = null;
      if (window.onYouTubeIframeAPIReady === ourReadyHandler) {
        if (previousReadyHandler === undefined) {
          delete window.onYouTubeIframeAPIReady;
        } else {
          window.onYouTubeIframeAPIReady = previousReadyHandler;
        }
      }
      if (removeBrokenScript && scriptElement) {
        scriptElement.onerror = null;
        scriptElement.remove();
        scriptElement = null;
      }
    };

    const resolveOnce = (yt: YTNamespace) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup(false);
      resolve(yt);
    };

    const rejectOnce = (error: ScriptLoadError) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup(true);
      reject(error);
    };

    const ourReadyHandler = () => {
      if (typeof previousReadyHandler === 'function') {
        try {
          previousReadyHandler();
        } catch {
          // Ignore errors from external ready handlers.
        }
      }
      if (window.YT && typeof window.YT.Player === 'function') {
        resolveOnce(window.YT);
      } else {
        rejectOnce(
          new ScriptLoadError(
            'api-load-failed',
            'A YouTube API inicializálása nem hozott létre YT.Player osztályt.',
          ),
        );
      }
    };

    window.onYouTubeIframeAPIReady = ourReadyHandler;

    timeoutHandle = setTimeout(() => {
      if (window.YT && typeof window.YT.Player === 'function') {
        resolveOnce(window.YT);
        return;
      }
      rejectOnce(
        new ScriptLoadError(
          'api-timeout',
          'A YouTube IFrame API betöltése túllépte az időkorlátot.',
        ),
      );
    }, Math.max(50, timeoutMs));

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${YOUTUBE_IFRAME_API_SRC}"]`,
    );

    if (existingScript) {
      scriptElement = existingScript;
      existingScript.addEventListener(
        'error',
        () => {
          rejectOnce(
            new ScriptLoadError(
              'api-load-failed',
              'A YouTube IFrame API script betöltése sikertelen volt.',
            ),
          );
        },
        { once: true },
      );
      return;
    }

    const script = document.createElement('script');
    script.src = YOUTUBE_IFRAME_API_SRC;
    script.async = true;
    scriptElement = script;
    script.onerror = () => {
      rejectOnce(
        new ScriptLoadError(
          'api-load-failed',
          'A YouTube IFrame API script betöltése sikertelen volt.',
        ),
      );
    };
    document.head.appendChild(script);
  });

  return inFlightYoutubeApiPromise;
}

class ManualSyncTimer {
  private intervalHandle: ReturnType<typeof setInterval> | null = null;
  private running = false;
  private anchorSec = 0;
  private anchorWallMs = 0;
  private durationSec = 0;

  constructor(
    private readonly pollIntervalMs: number,
    private readonly now: () => number,
    private readonly onTick: (currentSec: number, ended: boolean) => void,
  ) {}

  configure(initialSec: number, durationSec: number): void {
    this.stop();
    this.durationSec = Math.max(0, Number.isFinite(durationSec) ? durationSec : 0);
    this.anchorSec = clampTime(initialSec, this.durationSec);
    this.anchorWallMs = this.now();
  }

  start(fromSec: number, durationSec: number): void {
    this.durationSec = Math.max(0, Number.isFinite(durationSec) ? durationSec : 0);
    const startSec = clampTime(fromSec, this.durationSec);
    if (this.durationSec > 0 && startSec >= this.durationSec) {
      this.anchorSec = this.durationSec;
      this.running = false;
      this.clearIntervalOnly();
      this.onTick(this.durationSec, true);
      return;
    }

    this.anchorSec = startSec;
    this.anchorWallMs = this.now();
    this.running = true;
    this.clearIntervalOnly();

    this.intervalHandle = setInterval(() => {
      if (!this.running) {
        return;
      }
      const nextSec = this.computeCurrentSec();
      const reachedEnd = this.durationSec > 0 && nextSec >= this.durationSec;
      if (reachedEnd) {
        this.anchorSec = this.durationSec;
        this.running = false;
        this.clearIntervalOnly();
        this.onTick(this.durationSec, true);
        return;
      }
      this.onTick(nextSec, false);
    }, this.pollIntervalMs);
  }

  pause(): number {
    const current = this.computeCurrentSec();
    this.anchorSec = current;
    this.running = false;
    this.clearIntervalOnly();
    return current;
  }

  seek(targetSec: number): number {
    const clamped = clampTime(targetSec, this.durationSec);
    this.anchorSec = clamped;
    this.anchorWallMs = this.now();
    if (this.running && this.durationSec > 0 && clamped >= this.durationSec) {
      this.running = false;
      this.clearIntervalOnly();
    }
    return clamped;
  }

  stop(): void {
    this.running = false;
    this.clearIntervalOnly();
  }

  isRunning(): boolean {
    return this.running;
  }

  private computeCurrentSec(): number {
    if (!this.running) {
      return this.anchorSec;
    }
    const elapsedSec = Math.max(0, (this.now() - this.anchorWallMs) / 1000);
    return clampTime(this.anchorSec + elapsedSec, this.durationSec);
  }

  private clearIntervalOnly(): void {
    if (this.intervalHandle !== null) {
      clearInterval(this.intervalHandle);
      this.intervalHandle = null;
    }
  }
}

export function createYoutubePlayerController(
  options: YoutubePlayerControllerOptions = {},
): YoutubePlayerController {
  const pollIntervalMs = Math.max(
    50,
    options.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS,
  );
  const apiTimeoutMs = Math.max(
    50,
    options.apiTimeoutMs ?? DEFAULT_API_TIMEOUT_MS,
  );
  const scriptLoader = options.scriptLoader ?? loadYoutubeIframeApiScript;
  const now = options.now ?? defaultNow;
  const forceFallbackReason = options.forceFallbackReason;

  let destroyed = false;
  let loadGeneration = 0;
  let ytPlayer: YTPlayerInstance | null = null;
  let ytPollHandle: ReturnType<typeof setInterval> | null = null;
  let readyTimeoutHandle: ReturnType<typeof setTimeout> | null = null;
  let isYtReady = false;
  let pendingYtSeekSec: number | null = null;
  let pendingYtPlay = false;

  const listeners = new Set<(snapshot: PlayerSnapshot) => void>();

  let snapshot: PlayerSnapshot = {
    mode: 'loading',
    status: 'idle',
    videoId: '',
    currentTimeSec: 0,
    durationSec: 0,
    isPlaying: false,
    fallbackReason: null,
    fallbackMessage: null,
    errorCode: null,
  };

  const emit = () => {
    if (destroyed) {
      return;
    }
    for (const listener of listeners) {
      listener(snapshot);
    }
  };

  const updateSnapshot = (partial: Partial<PlayerSnapshot>) => {
    const next: PlayerSnapshot = {
      ...snapshot,
      ...partial,
    };

    const unchanged =
      next.mode === snapshot.mode &&
      next.status === snapshot.status &&
      next.videoId === snapshot.videoId &&
      next.currentTimeSec === snapshot.currentTimeSec &&
      next.durationSec === snapshot.durationSec &&
      next.isPlaying === snapshot.isPlaying &&
      next.fallbackReason === snapshot.fallbackReason &&
      next.fallbackMessage === snapshot.fallbackMessage &&
      next.errorCode === snapshot.errorCode;

    if (unchanged) {
      return;
    }

    snapshot = next;
    emit();
  };

  const manualTimer = new ManualSyncTimer(
    pollIntervalMs,
    now,
    (currentSec, ended) => {
      if (destroyed || snapshot.mode !== 'fallback') {
        return;
      }
      updateSnapshot({
        currentTimeSec: currentSec,
        isPlaying: !ended,
        status: ended ? 'ended' : 'playing',
      });
    },
  );

  const clearReadyTimeout = () => {
    if (readyTimeoutHandle !== null) {
      clearTimeout(readyTimeoutHandle);
      readyTimeoutHandle = null;
    }
  };

  const stopYoutubePolling = () => {
    if (ytPollHandle !== null) {
      clearInterval(ytPollHandle);
      ytPollHandle = null;
    }
  };

  const destroyYoutubePlayer = () => {
    clearReadyTimeout();
    stopYoutubePolling();
    isYtReady = false;
    pendingYtSeekSec = null;
    pendingYtPlay = false;

    if (ytPlayer) {
      try {
        ytPlayer.destroy?.();
      } catch {
        // Ignore player teardown errors during fallback or unmount.
      }
      ytPlayer = null;
    }
  };

  const readYoutubeTimeSafely = (): number | null => {
    if (!ytPlayer || typeof ytPlayer.getCurrentTime !== 'function') {
      return null;
    }
    try {
      const value = ytPlayer.getCurrentTime();
      return typeof value === 'number' && Number.isFinite(value) && value >= 0
        ? value
        : null;
    } catch {
      return null;
    }
  };

  const readYoutubeDurationSafely = (): number | null => {
    if (!ytPlayer || typeof ytPlayer.getDuration !== 'function') {
      return null;
    }
    try {
      const value = ytPlayer.getDuration();
      return typeof value === 'number' && Number.isFinite(value) && value > 0
        ? value
        : null;
    } catch {
      return null;
    }
  };

  const enterFallback = (
    reason: PlayerFallbackReason,
    errorCode: number | null = null,
    preservedTimeSec?: number,
  ) => {
    const liveYtSec = readYoutubeTimeSafely();
    const preservedSec = clampTime(
      preservedTimeSec ?? liveYtSec ?? snapshot.currentTimeSec,
      snapshot.durationSec,
    );

    destroyYoutubePlayer();
    manualTimer.configure(preservedSec, snapshot.durationSec);

    updateSnapshot({
      mode: 'fallback',
      status: 'paused',
      currentTimeSec: preservedSec,
      isPlaying: false,
      fallbackReason: reason,
      fallbackMessage: getFallbackReasonMessage(reason, errorCode),
      errorCode,
    });
  };

  const startYoutubePolling = () => {
    stopYoutubePolling();
    ytPollHandle = setInterval(() => {
      if (destroyed || snapshot.mode !== 'youtube' || !ytPlayer) {
        return;
      }

      const polledDuration = readYoutubeDurationSafely();
      const effectiveDuration = polledDuration ?? snapshot.durationSec;
      const polledTime = readYoutubeTimeSafely();

      let nextPlaying = snapshot.isPlaying;
      let nextStatus = snapshot.status;

      if (typeof ytPlayer.getPlayerState === 'function') {
        try {
          const ytState = ytPlayer.getPlayerState();
          if (ytState === YT_STATE_PLAYING) {
            nextPlaying = true;
            nextStatus = 'playing';
          } else if (ytState === YT_STATE_PAUSED || ytState === YT_STATE_CUED) {
            nextPlaying = false;
            nextStatus = 'paused';
          } else if (ytState === YT_STATE_ENDED) {
            nextPlaying = false;
            nextStatus = 'ended';
          } else if (ytState === YT_STATE_BUFFERING) {
            nextStatus = 'loading';
          }
        } catch {
          // Ignore transient state read errors.
        }
      }

      updateSnapshot({
        durationSec: effectiveDuration,
        currentTimeSec:
          polledTime !== null
            ? clampTime(polledTime, effectiveDuration)
            : snapshot.currentTimeSec,
        isPlaying: nextPlaying,
        status: nextStatus,
      });
    }, pollIntervalMs);
  };

  const load = (request: PlayerLoadRequest) => {
    if (destroyed) {
      return;
    }

    loadGeneration += 1;
    const currentGeneration = loadGeneration;

    destroyYoutubePlayer();
    manualTimer.stop();

    const safeDuration =
      Number.isFinite(request.durationSec) && request.durationSec > 0
        ? request.durationSec
        : 0;
    const safeStart = clampTime(request.startSec ?? 0, safeDuration);
    const extractedVideoId = extractYoutubeVideoId(request.videoId);
    const cleanVideoId = extractedVideoId ?? request.videoId.trim();

    if (forceFallbackReason) {
      snapshot = {
        mode: 'fallback',
        status: 'paused',
        videoId: cleanVideoId,
        currentTimeSec: safeStart,
        durationSec: safeDuration,
        isPlaying: false,
        fallbackReason: forceFallbackReason,
        fallbackMessage: getFallbackReasonMessage(forceFallbackReason, null),
        errorCode: null,
      };
      manualTimer.configure(safeStart, safeDuration);
      emit();
      return;
    }

    if (extractedVideoId === null) {
      snapshot = {
        mode: 'fallback',
        status: 'paused',
        videoId: cleanVideoId,
        currentTimeSec: safeStart,
        durationSec: safeDuration,
        isPlaying: false,
        fallbackReason: 'yt-error-2',
        fallbackMessage: getFallbackReasonMessage('yt-error-2', 2),
        errorCode: 2,
      };
      manualTimer.configure(safeStart, safeDuration);
      emit();
      return;
    }

    if (request.embedRestricted === true) {
      snapshot = {
        mode: 'fallback',
        status: 'paused',
        videoId: cleanVideoId,
        currentTimeSec: safeStart,
        durationSec: safeDuration,
        isPlaying: false,
        fallbackReason: 'embed-restricted',
        fallbackMessage: getFallbackReasonMessage('embed-restricted', null),
        errorCode: null,
      };
      manualTimer.configure(safeStart, safeDuration);
      emit();
      return;
    }

    if (!request.container) {
      snapshot = {
        mode: 'fallback',
        status: 'paused',
        videoId: cleanVideoId,
        currentTimeSec: safeStart,
        durationSec: safeDuration,
        isPlaying: false,
        fallbackReason: 'api-load-failed',
        fallbackMessage: getFallbackReasonMessage('api-load-failed', null),
        errorCode: null,
      };
      manualTimer.configure(safeStart, safeDuration);
      emit();
      return;
    }

    snapshot = {
      mode: 'loading',
      status: 'loading',
      videoId: cleanVideoId,
      currentTimeSec: safeStart,
      durationSec: safeDuration,
      isPlaying: false,
      fallbackReason: null,
      fallbackMessage: null,
      errorCode: null,
    };
    pendingYtPlay = Boolean(request.autoplay);
    emit();

    const mountContainer = request.container;

    scriptLoader(apiTimeoutMs)
      .then((yt) => {
        if (destroyed || currentGeneration !== loadGeneration) {
          return;
        }

        if (!yt || typeof yt.Player !== 'function') {
          enterFallback('api-load-failed', null, snapshot.currentTimeSec);
          return;
        }

        try {
          const mountNode = document.createElement('div');
          mountNode.className = 'youtube-stage__iframe-host';
          mountContainer.replaceChildren(mountNode);

          const origin =
            typeof window !== 'undefined' &&
            window.location &&
            /^https?:\/\//i.test(window.location.origin)
              ? window.location.origin
              : undefined;

          const playerVars: Record<string, string | number> = {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
          };

          if (safeStart > 0) {
            playerVars.start = Math.floor(safeStart);
          }
          if (origin) {
            playerVars.origin = origin;
          }

          ytPlayer = new yt.Player(mountNode, {
            host: YOUTUBE_EMBED_HOST,
            videoId: cleanVideoId,
            width: '100%',
            height: '100%',
            playerVars,
            events: {
              onReady: (event) => {
                if (destroyed || currentGeneration !== loadGeneration) {
                  return;
                }
                clearReadyTimeout();
                isYtReady = true;
                const reportedDuration = readYoutubeDurationSafely();
                const effectiveDuration =
                  reportedDuration ?? snapshot.durationSec;

                const targetSeek = pendingYtSeekSec;
                pendingYtSeekSec = null;

                if (targetSeek !== null) {
                  event.target.seekTo?.(targetSeek, true);
                }

                updateSnapshot({
                  mode: 'youtube',
                  durationSec: effectiveDuration,
                  currentTimeSec:
                    targetSeek !== null
                      ? clampTime(targetSeek, effectiveDuration)
                      : snapshot.currentTimeSec,
                  status: pendingYtPlay ? 'playing' : 'paused',
                  isPlaying: pendingYtPlay,
                });

                if (pendingYtPlay) {
                  pendingYtPlay = false;
                  event.target.playVideo?.();
                }
              },
              onStateChange: (event) => {
                if (
                  destroyed ||
                  currentGeneration !== loadGeneration ||
                  snapshot.mode !== 'youtube'
                ) {
                  return;
                }

                const reportedDuration =
                  readYoutubeDurationSafely() ?? snapshot.durationSec;
                const reportedTime = readYoutubeTimeSafely();

                switch (event.data) {
                  case YT_STATE_PLAYING:
                    updateSnapshot({
                      status: 'playing',
                      isPlaying: true,
                      durationSec: reportedDuration,
                      currentTimeSec:
                        reportedTime !== null
                          ? clampTime(reportedTime, reportedDuration)
                          : snapshot.currentTimeSec,
                    });
                    break;
                  case YT_STATE_PAUSED:
                  case YT_STATE_CUED:
                    updateSnapshot({
                      status: 'paused',
                      isPlaying: false,
                      durationSec: reportedDuration,
                      currentTimeSec:
                        reportedTime !== null
                          ? clampTime(reportedTime, reportedDuration)
                          : snapshot.currentTimeSec,
                    });
                    break;
                  case YT_STATE_ENDED:
                    updateSnapshot({
                      status: 'ended',
                      isPlaying: false,
                      durationSec: reportedDuration,
                      currentTimeSec: reportedDuration,
                    });
                    break;
                  case YT_STATE_BUFFERING:
                    updateSnapshot({
                      status: 'loading',
                      durationSec: reportedDuration,
                    });
                    break;
                  default:
                    break;
                }
              },
              onError: (event) => {
                if (destroyed || currentGeneration !== loadGeneration) {
                  return;
                }
                clearReadyTimeout();
                const errorCode =
                  typeof event?.data === 'number' ? event.data : -1;
                const reason = mapYoutubeErrorCodeToReason(errorCode);
                enterFallback(reason, errorCode, snapshot.currentTimeSec);
              },
            },
          });

          if (!isYtReady && snapshot.mode !== 'fallback') {
            clearReadyTimeout();
            readyTimeoutHandle = setTimeout(() => {
              readyTimeoutHandle = null;
              if (destroyed || currentGeneration !== loadGeneration || isYtReady) {
                return;
              }
              enterFallback('api-timeout', null, snapshot.currentTimeSec);
            }, apiTimeoutMs);
          }

          if (snapshot.mode !== 'fallback') {
            updateSnapshot({
              mode: 'youtube',
              status: isYtReady ? snapshot.status : 'paused',
            });
            startYoutubePolling();
          }
        } catch {
          enterFallback('api-load-failed', null, snapshot.currentTimeSec);
        }
      })
      .catch((error: unknown) => {
        if (destroyed || currentGeneration !== loadGeneration) {
          return;
        }
        const reason: PlayerFallbackReason =
          error instanceof ScriptLoadError && error.reason === 'api-timeout'
            ? 'api-timeout'
            : 'api-load-failed';
        enterFallback(reason, null, snapshot.currentTimeSec);
      });
  };

  const play = () => {
    if (destroyed) {
      return;
    }

    if (snapshot.mode === 'fallback') {
      const startFrom =
        snapshot.durationSec > 0 &&
        snapshot.currentTimeSec >= snapshot.durationSec
          ? 0
          : snapshot.currentTimeSec;
      manualTimer.start(startFrom, snapshot.durationSec);
      updateSnapshot({
        currentTimeSec: startFrom,
        isPlaying: true,
        status: 'playing',
      });
      return;
    }

    if (snapshot.mode === 'youtube' && ytPlayer && isYtReady) {
      ytPlayer.playVideo?.();
      updateSnapshot({
        isPlaying: true,
        status: 'playing',
      });
      return;
    }

    pendingYtPlay = true;
  };

  const pause = () => {
    if (destroyed) {
      return;
    }

    if (snapshot.mode === 'fallback') {
      const pausedAt = manualTimer.pause();
      updateSnapshot({
        currentTimeSec: pausedAt,
        isPlaying: false,
        status: 'paused',
      });
      return;
    }

    pendingYtPlay = false;
    if (snapshot.mode === 'youtube' && ytPlayer && isYtReady) {
      ytPlayer.pauseVideo?.();
      const current = readYoutubeTimeSafely();
      updateSnapshot({
        currentTimeSec:
          current !== null
            ? clampTime(current, snapshot.durationSec)
            : snapshot.currentTimeSec,
        isPlaying: false,
        status: 'paused',
      });
    }
  };

  const togglePlay = () => {
    if (snapshot.isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const seekTo = (targetSec: number) => {
    if (destroyed) {
      return;
    }

    const clamped = clampTime(targetSec, snapshot.durationSec);

    if (snapshot.mode === 'fallback') {
      const updatedSec = manualTimer.seek(clamped);
      const reachedEnd =
        snapshot.durationSec > 0 && updatedSec >= snapshot.durationSec;
      updateSnapshot({
        currentTimeSec: updatedSec,
        isPlaying: reachedEnd ? false : manualTimer.isRunning(),
        status: reachedEnd
          ? 'ended'
          : manualTimer.isRunning()
            ? 'playing'
            : 'paused',
      });
      return;
    }

    if (snapshot.mode === 'youtube' && ytPlayer && isYtReady) {
      ytPlayer.seekTo?.(clamped, true);
      updateSnapshot({
        currentTimeSec: clamped,
      });
      return;
    }

    pendingYtSeekSec = clamped;
    updateSnapshot({
      currentTimeSec: clamped,
    });
  };

  const enterManualSyncMode = () => {
    if (destroyed) {
      return;
    }
    loadGeneration += 1;
    enterFallback(
      'manual-only',
      null,
      readYoutubeTimeSafely() ?? snapshot.currentTimeSec,
    );
  };

  const getSnapshot = (): PlayerSnapshot => snapshot;

  const subscribe = (listener: (next: PlayerSnapshot) => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const destroy = () => {
    if (destroyed) {
      return;
    }
    destroyed = true;
    loadGeneration += 1;
    destroyYoutubePlayer();
    manualTimer.stop();
    listeners.clear();
  };

  return {
    load,
    play,
    pause,
    togglePlay,
    seekTo,
    enterManualSyncMode,
    getSnapshot,
    subscribe,
    destroy,
  };
}

export function createManualOnlyPlayerController(
  options: Omit<YoutubePlayerControllerOptions, 'forceFallbackReason'> = {},
): YoutubePlayerController {
  return createYoutubePlayerController({
    ...options,
    forceFallbackReason: 'manual-only',
  });
}
