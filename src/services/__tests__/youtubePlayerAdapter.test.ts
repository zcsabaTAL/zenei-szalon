import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createManualOnlyPlayerController,
  createYoutubePlayerController,
  loadYoutubeIframeApiScript,
  mapYoutubeErrorCodeToReason,
  type YTNamespace,
  type YTPlayerConfig,
  type YTPlayerInstance,
} from '../youtubePlayerAdapter';

interface FakeYtHarness {
  readonly yt: YTNamespace;
  readonly createdConfigs: YTPlayerConfig[];
  readonly instances: FakeYtPlayer[];
  getLatest: () => FakeYtPlayer;
}

class FakeYtPlayer implements YTPlayerInstance {
  currentTimeSec: number;
  durationSec: number;
  playerState = 5;
  destroyed = false;
  readonly seekCalls: Array<{ seconds: number; allowSeekAhead?: boolean }> = [];
  readonly playCalls = vi.fn();
  readonly pauseCalls = vi.fn();
  readonly destroyCalls = vi.fn();
  readonly config: YTPlayerConfig;

  constructor(config: YTPlayerConfig, initialDurationSec = 761) {
    this.config = config;
    const rawStart = config.playerVars?.start;
    this.currentTimeSec = typeof rawStart === 'number' ? rawStart : 0;
    this.durationSec = initialDurationSec;
  }

  playVideo(): void {
    this.playCalls();
    this.playerState = 1;
  }

  pauseVideo(): void {
    this.pauseCalls();
    this.playerState = 2;
  }

  seekTo(seconds: number, allowSeekAhead?: boolean): void {
    this.seekCalls.push({ seconds, allowSeekAhead });
    this.currentTimeSec = seconds;
  }

  getCurrentTime(): number {
    return this.currentTimeSec;
  }

  getDuration(): number {
    return this.durationSec;
  }

  getPlayerState(): number {
    return this.playerState;
  }

  destroy(): void {
    this.destroyed = true;
    this.destroyCalls();
  }

  emitReady(): void {
    this.config.events?.onReady?.({ target: this });
  }

  emitStateChange(state: number): void {
    this.playerState = state;
    this.config.events?.onStateChange?.({ target: this, data: state });
  }

  emitError(code: number): void {
    this.config.events?.onError?.({ target: this, data: code });
  }
}

function createFakeYtHarness(initialDurationSec = 761): FakeYtHarness {
  const createdConfigs: YTPlayerConfig[] = [];
  const instances: FakeYtPlayer[] = [];

  const yt: YTNamespace = {
    Player: class {
      constructor(_element: HTMLElement | string, config: YTPlayerConfig) {
        createdConfigs.push(config);
        const instance = new FakeYtPlayer(config, initialDurationSec);
        instances.push(instance);
        return instance;
      }
    } as unknown as YTNamespace['Player'],
  };

  return {
    yt,
    createdConfigs,
    instances,
    getLatest: () => {
      const latest = instances[instances.length - 1];
      if (!latest) {
        throw new Error('No FakeYtPlayer instance created yet.');
      }
      return latest;
    },
  };
}

describe('youtubePlayerAdapter (R3: YouTube szinkron és fallback időmérő)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('normál YouTube módban youtube-nocookie.com hosttal tölt be, 250ms-onként pollol és kezeli a seekTo hívást', async () => {
    const harness = createFakeYtHarness(761);
    const scriptLoader = vi.fn().mockResolvedValue(harness.yt);
    const container = document.createElement('div');

    const controller = createYoutubePlayerController({
      scriptLoader,
      pollIntervalMs: 250,
    });

    const snapshots: ReturnType<typeof controller.getSnapshot>[] = [];
    controller.subscribe((snap) => snapshots.push(snap));

    controller.load({
      container,
      videoId: 'zzBXZ__LN_M',
      durationSec: 761,
      startSec: 12,
    });

    await Promise.resolve();
    await Promise.resolve();

    expect(scriptLoader).toHaveBeenCalledTimes(1);
    expect(harness.createdConfigs).toHaveLength(1);
    expect(harness.createdConfigs[0]?.host).toBe(
      'https://www.youtube-nocookie.com',
    );
    expect(harness.createdConfigs[0]?.videoId).toBe('zzBXZ__LN_M');
    expect(harness.createdConfigs[0]?.playerVars?.start).toBe(12);

    const player = harness.getLatest();
    player.emitReady();
    expect(controller.getSnapshot().mode).toBe('youtube');
    expect(controller.getSnapshot().durationSec).toBe(761);

    controller.play();
    expect(player.playCalls).toHaveBeenCalledTimes(1);
    expect(controller.getSnapshot().isPlaying).toBe(true);

    // Simulate YT time advancing and verify 250ms polling reads it
    player.currentTimeSec = 450;
    vi.advanceTimersByTime(250);
    expect(controller.getSnapshot().currentTimeSec).toBe(450);

    // Seek to target section
    controller.seekTo(446);
    expect(player.seekCalls).toEqual([
      { seconds: 446, allowSeekAhead: true },
    ]);
    expect(controller.getSnapshot().currentTimeSec).toBe(446);

    // Pause and togglePlay
    controller.pause();
    expect(player.pauseCalls).toHaveBeenCalledTimes(1);
    expect(controller.getSnapshot().isPlaying).toBe(false);

    controller.togglePlay();
    expect(player.playCalls).toHaveBeenCalledTimes(2);
    expect(controller.getSnapshot().isPlaying).toBe(true);

    // State change ENDED
    player.emitStateChange(0);
    expect(controller.getSnapshot().status).toBe('ended');
    expect(controller.getSnapshot().isPlaying).toBe(false);

    expect(snapshots.length).toBeGreaterThan(2);
    controller.destroy();
    expect(player.destroyed).toBe(true);
  });

  it('embedRestricted === true esetén azonnal fallback módba lép a script betöltése nélkül', () => {
    const scriptLoader = vi.fn();
    const container = document.createElement('div');
    const controller = createYoutubePlayerController({ scriptLoader });

    controller.load({
      container,
      videoId: 'zzBXZ__LN_M',
      durationSec: 761,
      startSec: 95,
      embedRestricted: true,
    });

    expect(scriptLoader).not.toHaveBeenCalled();
    const snap = controller.getSnapshot();
    expect(snap.mode).toBe('fallback');
    expect(snap.fallbackReason).toBe('embed-restricted');
    expect(snap.currentTimeSec).toBe(95);
    expect(snap.fallbackMessage).toContain('beágyazási korlátozás');
    controller.destroy();
  });

  it('YT onError 101 és 150 esetén megőrzi a pozíciót és elindítható a drift-mentes ManualSyncTimer', async () => {
    let fakeNowMs = 1000;
    const harness = createFakeYtHarness(761);
    const controller = createYoutubePlayerController({
      scriptLoader: () => Promise.resolve(harness.yt),
      pollIntervalMs: 250,
      now: () => fakeNowMs,
    });

    const container = document.createElement('div');
    controller.load({
      container,
      videoId: 'zzBXZ__LN_M',
      durationSec: 761,
      startSec: 0,
    });

    await Promise.resolve();
    await Promise.resolve();

    const player = harness.getLatest();
    player.emitReady();
    player.currentTimeSec = 128;
    vi.advanceTimersByTime(250);
    expect(controller.getSnapshot().currentTimeSec).toBe(128);

    // Trigger Error 150
    player.emitError(150);
    const afterErr = controller.getSnapshot();
    expect(afterErr.mode).toBe('fallback');
    expect(afterErr.fallbackReason).toBe('yt-error-150');
    expect(afterErr.errorCode).toBe(150);
    expect(afterErr.currentTimeSec).toBe(128);
    expect(afterErr.isPlaying).toBe(false);
    expect(player.destroyed).toBe(true);

    // Start ManualSyncTimer and advance wall clock by 2.5 seconds
    controller.play();
    expect(controller.getSnapshot().isPlaying).toBe(true);

    fakeNowMs += 2500;
    vi.advanceTimersByTime(250);
    expect(controller.getSnapshot().currentTimeSec).toBeCloseTo(130.5, 2);

    // Seek while manual timer is running
    controller.seekTo(446);
    expect(controller.getSnapshot().currentTimeSec).toBe(446);
    expect(controller.getSnapshot().isPlaying).toBe(true);

    fakeNowMs += 1000;
    vi.advanceTimersByTime(250);
    expect(controller.getSnapshot().currentTimeSec).toBeCloseTo(447, 2);

    // Pause preserves exact wall-clock position
    fakeNowMs += 500;
    controller.pause();
    expect(controller.getSnapshot().isPlaying).toBe(false);
    expect(controller.getSnapshot().currentTimeSec).toBeCloseTo(447.5, 2);

    controller.destroy();
  });

  it('minden YT hibakódot (2, 5, 100, 101, 150, ismeretlen) pontos fallbackReason okká képez le', () => {
    expect(mapYoutubeErrorCodeToReason(2)).toBe('yt-error-2');
    expect(mapYoutubeErrorCodeToReason(5)).toBe('yt-error-5');
    expect(mapYoutubeErrorCodeToReason(100)).toBe('yt-error-100');
    expect(mapYoutubeErrorCodeToReason(101)).toBe('yt-error-101');
    expect(mapYoutubeErrorCodeToReason(150)).toBe('yt-error-150');
    expect(mapYoutubeErrorCodeToReason(999)).toBe('yt-error-unknown');
  });

  it('offline / sikertelen scriptLoader hiba esetén fallback módba vált és megőrzi a kezdőpozíciót', async () => {
    const controller = createYoutubePlayerController({
      scriptLoader: () => Promise.reject(new Error('Network offline')),
    });

    const container = document.createElement('div');
    controller.load({
      container,
      videoId: 'BVGHaffwJJs',
      durationSec: 793,
      startSec: 210,
    });

    await Promise.resolve();
    await Promise.resolve();

    const snap = controller.getSnapshot();
    expect(snap.mode).toBe('fallback');
    expect(snap.fallbackReason).toBe('api-load-failed');
    expect(snap.currentTimeSec).toBe(210);
    controller.destroy();
  });

  it('createManualOnlyPlayerController determinisztikusan léptet és megáll a felvétel végén', () => {
    let fakeNowMs = 0;
    const controller = createManualOnlyPlayerController({
      pollIntervalMs: 250,
      now: () => fakeNowMs,
    });

    controller.load({
      container: null,
      videoId: 'QElT9KD4uX8',
      durationSec: 100,
      startSec: 98,
    });

    expect(controller.getSnapshot().mode).toBe('fallback');
    expect(controller.getSnapshot().fallbackReason).toBe('manual-only');
    expect(controller.getSnapshot().currentTimeSec).toBe(98);

    controller.play();
    fakeNowMs += 3000;
    vi.advanceTimersByTime(250);

    expect(controller.getSnapshot().currentTimeSec).toBe(100);
    expect(controller.getSnapshot().isPlaying).toBe(false);
    expect(controller.getSnapshot().status).toBe('ended');
    controller.destroy();
  });

  it('W-05 regresszió: érvénytelen videoId esetén azonnal yt-error-2 fallback módba vált scriptLoader hívás nélkül', () => {
    const scriptLoader = vi.fn();
    const container = document.createElement('div');
    const controller = createYoutubePlayerController({ scriptLoader });

    controller.load({
      container,
      videoId: 'not-valid',
      durationSec: 500,
      startSec: 45,
    });

    expect(scriptLoader).not.toHaveBeenCalled();
    const snap = controller.getSnapshot();
    expect(snap.mode).toBe('fallback');
    expect(snap.fallbackReason).toBe('yt-error-2');
    expect(snap.errorCode).toBe(2);
    expect(snap.currentTimeSec).toBe(45);
    controller.destroy();
  });

  it('W-05 regresszió: ha a YT.Player létrejön, de az onReady 5000 ms-on belül nem hívódik meg, api-timeout fallback módba vált', async () => {
    const harness = createFakeYtHarness(761);
    const controller = createYoutubePlayerController({
      scriptLoader: () => Promise.resolve(harness.yt),
      apiTimeoutMs: 5000,
    });

    const container = document.createElement('div');
    controller.load({
      container,
      videoId: 'zzBXZ__LN_M',
      durationSec: 761,
      startSec: 30,
    });

    await Promise.resolve();
    await Promise.resolve();

    const player = harness.getLatest();
    expect(player.destroyed).toBe(false);

    // Advance just below timeout: still not timed out
    vi.advanceTimersByTime(4999);
    expect(controller.getSnapshot().mode).toBe('youtube');

    // Cross 5000ms without onReady -> switches to api-timeout fallback and destroys hung player
    vi.advanceTimersByTime(1);
    const snap = controller.getSnapshot();
    expect(snap.mode).toBe('fallback');
    expect(snap.fallbackReason).toBe('api-timeout');
    expect(snap.currentTimeSec).toBe(30);
    expect(player.destroyed).toBe(true);
    controller.destroy();
  });

  it('W-05 regresszió: loadYoutubeIframeApiScript singleton in-flight ígéretet ad, hiba után eltávolítja a hibás script taget és tisztán újrapróbálható', async () => {
    delete window.YT;
    delete window.onYouTubeIframeAPIReady;
    document
      .querySelectorAll('script[src="https://www.youtube.com/iframe_api"]')
      .forEach((node) => node.remove());

    try {
      const firstPromise = loadYoutubeIframeApiScript(5000);
      const secondPromise = loadYoutubeIframeApiScript(5000);
      expect(secondPromise).toBe(firstPromise);

      const scripts = document.querySelectorAll(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      expect(scripts).toHaveLength(1);

      // Simulate script load error
      const scriptEl = scripts[0] as HTMLScriptElement;
      scriptEl.onerror?.(new Event('error'));
      await expect(firstPromise).rejects.toThrow(/sikertelen/i);

      // Broken script tag is removed and ready handler is restored
      expect(
        document.querySelectorAll(
          'script[src="https://www.youtube.com/iframe_api"]',
        ),
      ).toHaveLength(0);
      expect(window.onYouTubeIframeAPIReady).toBeUndefined();

      // Retry creates a fresh script tag and resolves cleanly when API becomes ready
      const retryPromise = loadYoutubeIframeApiScript(5000);
      expect(
        document.querySelectorAll(
          'script[src="https://www.youtube.com/iframe_api"]',
        ),
      ).toHaveLength(1);

      const harness = createFakeYtHarness(761);
      window.YT = harness.yt;
      const readyCallback = (
        window as { onYouTubeIframeAPIReady?: () => void }
      ).onYouTubeIframeAPIReady;
      expect(typeof readyCallback).toBe('function');
      readyCallback?.();

      await expect(retryPromise).resolves.toBe(harness.yt);
      expect(
        (window as { onYouTubeIframeAPIReady?: () => void })
          .onYouTubeIframeAPIReady,
      ).toBeUndefined();
    } finally {
      delete window.YT;
      delete window.onYouTubeIframeAPIReady;
      document
        .querySelectorAll('script[src="https://www.youtube.com/iframe_api"]')
        .forEach((node) => node.remove());
    }
  });
});
