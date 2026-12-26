import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  LISTENER_STORAGE_KEY,
  createDefaultListenerState,
  saveListenerState,
  savePlaybackPosition,
} from '../../services/listenerStorage';
import {
  createManualOnlyPlayerController,
  createYoutubePlayerController,
  type PlayerControllerFactory,
  type YTNamespace,
  type YTPlayerConfig,
  type YTPlayerInstance,
} from '../../services/youtubePlayerAdapter';

interface ControllableYtPlayer extends YTPlayerInstance {
  currentTimeSec: number;
  durationSec: number;
  playerState: number;
  readonly seekCalls: number[];
  emitReady: () => void;
  emitStateChange: (state: number) => void;
  emitError: (code: number) => void;
}

function createMockYoutubeFactory() {
  const players: ControllableYtPlayer[] = [];

  const yt: YTNamespace = {
    Player: class {
      constructor(_element: HTMLElement | string, config: YTPlayerConfig) {
        const startSec =
          typeof config.playerVars?.start === 'number'
            ? config.playerVars.start
            : 0;
        const player: ControllableYtPlayer = {
          currentTimeSec: startSec,
          durationSec: 0,
          playerState: 5,
          seekCalls: [],
          playVideo() {
            player.playerState = 1;
          },
          pauseVideo() {
            player.playerState = 2;
          },
          seekTo(seconds: number) {
            player.seekCalls.push(seconds);
            player.currentTimeSec = seconds;
          },
          getCurrentTime() {
            return player.currentTimeSec;
          },
          getDuration() {
            return player.durationSec;
          },
          getPlayerState() {
            return player.playerState;
          },
          destroy() {
            // No-op in mock
          },
          emitReady() {
            config.events?.onReady?.({ target: player });
          },
          emitStateChange(state: number) {
            player.playerState = state;
            config.events?.onStateChange?.({ target: player, data: state });
          },
          emitError(code: number) {
            config.events?.onError?.({ target: player, data: code });
          },
        };
        players.push(player);
        // Emit ready asynchronously on microtask just like the real YouTube API
        queueMicrotask(() => {
          player.emitReady();
        });
        return player;
      }
    } as unknown as YTNamespace['Player'],
  };

  const factory: PlayerControllerFactory = (options) =>
    createYoutubePlayerController({
      ...options,
      pollIntervalMs: 50,
      scriptLoader: () => Promise.resolve(yt),
    });

  return {
    factory,
    players,
    getLatestPlayer: () => {
      const latest = players[players.length - 1];
      if (!latest) {
        throw new Error('Mock YT player has not been created yet.');
      }
      return latest;
    },
  };
}

async function openWorkCard(
  user: ReturnType<typeof userEvent.setup>,
  workId: string,
) {
  const card = screen
    .getAllByTestId('work-card')
    .find((element) => element.getAttribute('data-work-id') === workId);
  expect(card).toBeDefined();
  await user.click(within(card!).getByTestId('work-card-open-btn'));
  expect(screen.getByTestId('player-view')).toBeInTheDocument();
}

describe('WP3: PlayerView, Formai térkép, R3 Fallback, A/B labor és Kurátor kalibráló', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('szinkronizálja a formai térképet és az aktív szakasz kártyát lejátszás és kattintás során, valamint kapcsolja a kétrétegű szöveget', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    await openWorkCard(user, 'bach-bwv582');

    // Wait for mock YT player creation
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    expect(screen.getByTestId('youtube-player-container')).toBeInTheDocument();
    expect(screen.getByTestId('player-total-duration')).toHaveTextContent(
      '12:41',
    );
    const directYoutubeLink = screen.getByTestId('youtube-open-direct-link');
    expect(directYoutubeLink).toHaveTextContent('Megnyitás a YouTube-on');
    expect(directYoutubeLink).toHaveAttribute('target', '_blank');
    expect(directYoutubeLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(directYoutubeLink.getAttribute('href')).toContain(
      'https://www.youtube.com/watch?v=zzBXZ__LN_M',
    );
    // Wave 17: Advanced tools drawer starts collapsed on normal embed
    const advancedToggle = screen.getByTestId('youtube-advanced-tools-toggle');
    expect(advancedToggle).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByTestId('youtube-advanced-tools-panel'),
    ).not.toBeInTheDocument();
    await user.click(advancedToggle);
    expect(advancedToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('youtube-search-more-link')).toHaveAttribute(
      'target',
      '_blank',
    );
    await user.click(advancedToggle);
    expect(advancedToggle).toHaveAttribute('aria-expanded', 'false');

    const pills = screen.getAllByTestId('form-section-pill');
    expect(pills).toHaveLength(2);
    expect(pills[0]).toHaveAttribute('data-section-id', 'bwv582-passacaglia');
    expect(pills[1]).toHaveAttribute('data-section-id', 'bwv582-fuga');

    // Layman layer is initially hidden in ActiveSectionCard and ComparisonEssayCard
    expect(
      screen.queryByTestId('active-section-layman-text'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('comparison-essay-layman'),
    ).not.toBeInTheDocument();

    // Toggle layman layer on via ProfileMenu
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(screen.getByTestId('active-section-layman-text')).toHaveTextContent(
      'Mit érdemes itt megfigyelni?',
    );
    await user.click(screen.getByTestId('player-tab-ab'));
    expect(screen.getByTestId('comparison-essay-layman')).toBeInTheDocument();
    await user.click(screen.getByTestId('player-tab-structure'));

    // Toggle layman layer back off via ProfileMenu
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(
      screen.queryByTestId('active-section-layman-text'),
    ).not.toBeInTheDocument();

    // Click second formal section pill (Thema fugatum starts at 446s -> 07:26)
    const structurePills = screen.getAllByTestId('form-section-pill');
    await user.click(structurePills[1]!);

    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '07:26',
    );
    expect(
      screen.getByTestId('youtube-open-direct-link').getAttribute('href'),
    ).toBe('https://www.youtube.com/watch?v=zzBXZ__LN_M&t=446s');
    expect(structurePills[1]).toHaveAttribute('data-active', 'true');
    expect(structurePills[1]).toHaveAttribute('aria-current', 'step');
    expect(structurePills[0]).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Thema fugatum: Kettősfúga az ostinato témára',
    );
    expect(screen.getByTestId('active-section-key')).toHaveTextContent(
      'c-moll -> C-dúr zárlat',
    );

    // Simulate YT player advancing back into section 1 via polling (e.g. 120s -> 02:00)
    const latestPlayer = mockYt.getLatestPlayer();
    act(() => {
      latestPlayer.currentTimeSec = 120;
      latestPlayer.emitStateChange(1);
    });

    await vi.waitFor(() => {
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '02:00',
      );
    });
    expect(structurePills[0]).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'I. Passacaglia: Ostinato téma és húsz folyamatos variáció',
    );
  });

  it('R3 Error 101/150 esetén fallback panelre vált pontos t=<sec>s linkkel, és kézi időmérővel léptethető', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    await openWorkCard(user, 'bach-bwv582');
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    // Advance to 105s before YT triggers Error 150
    const ytPlayer = mockYt.getLatestPlayer();
    act(() => {
      ytPlayer.currentTimeSec = 105;
      ytPlayer.emitStateChange(1);
      ytPlayer.emitError(150);
    });

    const fallbackBanner = await screen.findByTestId('embed-fallback-banner');
    expect(fallbackBanner).toHaveAttribute('role', 'alert');
    expect(fallbackBanner).toHaveTextContent('150');

    const externalLink = screen.getByTestId('embed-fallback-external-link');
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(externalLink.getAttribute('href')).toContain('v=zzBXZ__LN_M');
    expect(externalLink.getAttribute('href')).toContain('t=105s');

    // Seek via manual range slider to 500s (in Thema fugatum)
    const rangeInput = screen.getByTestId('manual-timer-seek-input');
    fireEvent.change(rangeInput, { target: { value: '500' } });

    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '08:20',
    );
    expect(externalLink.getAttribute('href')).toContain('t=500s');
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Thema fugatum',
    );

    // Toggle manual timer start & pause
    const timerBtn = screen.getByTestId('manual-timer-toggle-btn');
    expect(timerBtn).toHaveTextContent('Kézi időmérő indítása');
    await user.click(timerBtn);
    expect(timerBtn).toHaveTextContent('Kézi időmérő szüneteltetése');
    await user.click(timerBtn);
    expect(timerBtn).toHaveTextContent('Kézi időmérő indítása');
  });

  it('offline YouTube API hiba esetén is működő fallback módot nyújt', async () => {
    const user = userEvent.setup();
    const offlineFactory: PlayerControllerFactory = (options) =>
      createYoutubePlayerController({
        ...options,
        scriptLoader: () => Promise.reject(new Error('Offline')),
      });

    render(<App playerControllerFactory={offlineFactory} />);
    await openWorkCard(user, 'bartok-sz106');

    const fallbackBanner = await screen.findByTestId('embed-fallback-banner');
    expect(fallbackBanner).toHaveAttribute('role', 'alert');
    expect(fallbackBanner).toHaveTextContent(/offline/i);
  });

  it('A/B felvételváltáskor azonos S_i formai szakaszon tartja a hallgatót és frissíti a structure-sync-indicator státuszt', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'beethoven-sym7');

    // Kleiber II. Allegretto: 817s - 1305s (midpoint = 1061s)
    const rangeInput = screen.getByTestId('manual-timer-seek-input');
    fireEvent.change(rangeInput, { target: { value: '1061' } });

    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Allegretto',
    );

    // Switch to Tab 2: Másik előadó (A/B)
    await user.click(screen.getByTestId('player-tab-ab'));
    const recordingCards = screen.getAllByTestId('recording-option');
    expect(recordingCards).toHaveLength(3);
    expect(recordingCards[0]).toHaveAttribute(
      'data-recording-id',
      'beethoven-sym7-kleiber',
    );
    expect(recordingCards[0]).toHaveAttribute('data-active', 'true');

    // Switch to Haitink (II. Allegretto: 886s - 1366s, 50% = 1126s -> 18:46)
    await user.click(recordingCards[1]!);

    expect(recordingCards[1]).toHaveAttribute('data-active', 'true');
    expect(recordingCards[0]).toHaveAttribute('data-active', 'false');

    const syncIndicator = screen.getByTestId('structure-sync-indicator');
    expect(syncIndicator).toHaveAttribute('role', 'status');
    expect(syncIndicator).toHaveTextContent('Bernard Haitink');
    expect(syncIndicator).toHaveTextContent('II. Allegretto');

    // Must remain strictly inside Haitink's II. Allegretto (886s - 1366s -> 1126s = 18:46)
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '18:46',
    );
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Allegretto',
    );

    // Switch back to Tab 1 (Formai térkép) and confirm II. Allegretto pill is active
    await user.click(screen.getByTestId('player-tab-structure'));
    const activePill = screen
      .getAllByTestId('form-section-pill')
      .find((pill) => pill.getAttribute('data-section-id') === 'sym7-mvt2');
    expect(activePill).toHaveAttribute('data-active', 'true');
  });

  it('85% felett automatikusan meghallgatottnak jelöli a felvételt és a művet', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'bach-bwv582');

    await user.click(screen.getByTestId('player-tab-ab'));
    const firstRecordingCard = screen.getAllByTestId('recording-option')[0]!;
    const listenedBtn = within(firstRecordingCard).getByTestId(
      'recording-listened-toggle',
    );
    expect(listenedBtn).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.queryByTestId('player-work-listened-badge'),
    ).not.toBeInTheDocument();

    // Bach Smits totalDurationSec = 761s; 85% = 646.85s -> seek to 650s
    fireEvent.change(screen.getByTestId('manual-timer-seek-input'), {
      target: { value: '650' },
    });

    await vi.waitFor(() => {
      expect(listenedBtn).toHaveAttribute('aria-pressed', 'true');
    });
    expect(
      screen.getByTestId('player-work-listened-badge'),
    ).toHaveTextContent('Meghallgatva');

    const stored = JSON.parse(
      window.localStorage.getItem(LISTENER_STORAGE_KEY) ?? '{}',
    );
    expect(stored.profiles[0].listenedRecordingIds).toContain(
      'bach-bwv582-smits',
    );
    expect(stored.profiles[0].listenedWorkIds).toContain('bach-bwv582');
  });

  it('felajánlja a mentett pozíció folytatását (ResumePlaybackBanner) és a gombra kattintva odaugrik', async () => {
    const user = userEvent.setup();
    let seeded = createDefaultListenerState();
    seeded = savePlaybackPosition(seeded, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: 252,
      durationSec: 761,
      updatedAtIso: '2026-12-22T18:00:00.000Z',
    });
    saveListenerState(seeded);

    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'bach-bwv582');

    const resumeBanner = screen.getByTestId('resume-playback-banner');
    expect(resumeBanner).toBeInTheDocument();

    const resumeBtn = screen.getByTestId('resume-playback-btn');
    expect(resumeBtn).toHaveTextContent('Folytatás innen (04:12)');

    await user.click(resumeBtn);

    expect(
      screen.queryByTestId('resume-playback-banner'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '04:12',
    );
  });

  it('támogatja az egyéni YouTube-link cserét és visszaállítást', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'bach-bwv582');

    const urlInput = screen.getByTestId('custom-video-url-input');
    const saveBtn = screen.getByTestId('custom-video-url-save-btn');

    // Invalid URL shows error feedback
    await user.type(urlInput, 'https://example.com/not-youtube');
    await user.click(saveBtn);
    expect(screen.getByTestId('custom-video-url-feedback')).toHaveTextContent(
      /érvénytelen/i,
    );

    // Valid URL saves override and updates external watch link
    await user.clear(urlInput);
    await user.type(urlInput, 'https://youtu.be/Chkr59sB75c');
    await user.click(saveBtn);

    expect(screen.getByTestId('custom-video-url-feedback')).toHaveTextContent(
      /mentve/i,
    );
    expect(
      screen.getByTestId('embed-fallback-external-link').getAttribute('href'),
    ).toContain('v=Chkr59sB75c');

    // Reset restores original Smits video ID
    await user.click(screen.getByTestId('custom-video-url-reset-btn'));
    expect(
      screen.getByTestId('embed-fallback-external-link').getAttribute('href'),
    ).toContain('v=zzBXZ__LN_M');
  });

  it('Kurátor módban megjeleníti a CuratorCalibratorPanel-t, élőben rögzíti a szakaszkezdetet, JSON-t másol és visszaállít', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'bach-bwv582');

    // CuratorCalibratorPanel must be hidden when curatorMode is false
    expect(
      screen.queryByTestId('curator-calibrator-panel'),
    ).not.toBeInTheDocument();

    // Enable curator mode via ProfileMenu -> SettingsDrawer
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));
    await user.click(screen.getByTestId('curator-mode-toggle'));
    await user.click(screen.getByTestId('settings-close-btn'));

    const panel = screen.getByTestId('curator-calibrator-panel');
    expect(panel).toBeInTheDocument();

    // Seek to 460s (07:40) and stamp section 2 (bwv582-fuga) start
    fireEvent.change(screen.getByTestId('manual-timer-seek-input'), {
      target: { value: '460' },
    });

    const stampButtons = within(panel).getAllByTestId(
      'curator-stamp-section-btn',
    );
    expect(stampButtons).toHaveLength(2);
    expect(stampButtons[1]).toHaveTextContent('Kezdet rögzítése itt (07:40)');

    await user.click(stampButtons[1]!);

    // JSON output reflects adjusted timings (previous section endSec = 460, fuga startSec = 460)
    const jsonOutput = screen.getByTestId('curator-json-output').textContent;
    const parsedTimings = JSON.parse(jsonOutput ?? '[]');
    expect(parsedTimings).toEqual([
      { sectionId: 'bwv582-passacaglia', startSec: 7, endSec: 460 },
      { sectionId: 'bwv582-fuga', startSec: 460, endSec: 761 },
    ]);

    // FormMapTimeline immediately reflects new range
    const formPills = screen.getAllByTestId('form-section-pill');
    expect(formPills[0]).toHaveTextContent('00:07 - 07:40');
    expect(formPills[1]).toHaveTextContent('07:40 - 12:41');

    // Recording authenticity badge updates to Kurátori kalibráció in Tab 2 (A/B)
    await user.click(screen.getByTestId('player-tab-ab'));
    expect(screen.getAllByTestId('recording-option')[0]).toHaveTextContent(
      'Kurátori kalibráció',
    );

    // Copy JSON button writes formatted JSON to clipboard
    await user.click(screen.getByTestId('curator-copy-json-btn'));
    expect(writeTextMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(writeTextMock.mock.calls[0]![0] as string)).toEqual(
      parsedTimings,
    );

    // Reset button restores original timings (446s boundary)
    await user.click(screen.getByTestId('curator-reset-timings-btn'));
    const restoredTimings = JSON.parse(
      screen.getByTestId('curator-json-output').textContent ?? '[]',
    );
    expect(restoredTimings).toEqual([
      { sectionId: 'bwv582-passacaglia', startSec: 7, endSec: 446 },
      { sectionId: 'bwv582-fuga', startSec: 446, endSec: 761 },
    ]);
  });

  it('W-06 és S-02 regresszió: profilváltás nem szivárogtatja át az aktív pozíciót/meghallgatottságot, és felvételváltáskor törlődik a feedback', async () => {
    const user = userEvent.setup();

    // Seed 'edesapa' with a saved resume position (200s -> 03:20)
    let seeded = createDefaultListenerState();
    seeded = { ...seeded, activeProfileId: 'edesapa' };
    seeded = savePlaybackPosition(seeded, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: 200,
      durationSec: 761,
      updatedAtIso: '2026-12-22T18:00:00.000Z',
    });
    seeded = { ...seeded, activeProfileId: 'default' };
    saveListenerState(seeded);

    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);
    await openWorkCard(user, 'bach-bwv582');

    // On 'default' profile, seek past 85% (650s) -> marks 'default' as listened
    fireEvent.change(screen.getByTestId('manual-timer-seek-input'), {
      target: { value: '650' },
    });
    await vi.waitFor(() => {
      expect(screen.getByTestId('player-work-listened-badge')).toBeInTheDocument();
    });

    // Switch profile to 'edesapa' while PlayerView stays mounted
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));
    await user.selectOptions(screen.getByTestId('profile-selector'), 'edesapa');
    await user.click(screen.getByTestId('settings-close-btn'));

    // 'edesapa' must NOT inherit 'default' listened mark or 650s position, and should see its own 03:20 resume banner
    expect(
      screen.queryByTestId('player-work-listened-badge'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent('00:00');
    expect(screen.getByTestId('resume-playback-btn')).toHaveTextContent(
      'Folytatás innen (03:20)',
    );

    const stored = JSON.parse(
      window.localStorage.getItem(LISTENER_STORAGE_KEY) ?? '{}',
    );
    const edesapaStored = stored.profiles.find(
      (p: { id: string }) => p.id === 'edesapa',
    );
    expect(edesapaStored.listenedRecordingIds).not.toContain('bach-bwv582-smits');
    expect(edesapaStored.playbackPositions['bach-bwv582-smits'].positionSec).toBe(
      200,
    );

    // S-02: Trigger custom video error feedback on Smits, then switch recording to Goode -> feedback clears
    await user.type(
      screen.getByTestId('custom-video-url-input'),
      'invalid-link',
    );
    await user.click(screen.getByTestId('custom-video-url-save-btn'));
    expect(screen.getByTestId('custom-video-url-feedback')).toBeInTheDocument();

    await user.click(screen.getByTestId('player-tab-ab'));
    const goodeOption = screen
      .getAllByTestId('recording-option')
      .find((opt) => opt.getAttribute('data-recording-id') === 'bach-bwv582-goode');
    expect(goodeOption).toBeDefined();
    await user.click(goodeOption!);

    expect(
      screen.queryByTestId('custom-video-url-feedback'),
    ).not.toBeInTheDocument();
  });

  it('Wave 10: a Hallgatóterem 3 tiszta fülbe rendezi a Formai térképet, a Másik előadó (A/B) labort és a Kézirat és forrásokat, billentyűzettel is vezérelhetően', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      const manualFactory: PlayerControllerFactory = (options) =>
        createManualOnlyPlayerController(options);

      render(<App playerControllerFactory={manualFactory} />);
      await openWorkCard(user, 'beethoven-sym7');

      // Live commentary (ActiveSectionCard) is always visible alongside the video stage
      expect(screen.getByTestId('active-section-card')).toBeInTheDocument();

      const tabStructure = screen.getByTestId('player-tab-structure');
      const tabAb = screen.getByTestId('player-tab-ab');
      const tabSources = screen.getByTestId('player-tab-sources');

      // Default tab is Formai térkép
      expect(tabStructure).toHaveAttribute('aria-selected', 'true');
      expect(tabStructure).toHaveTextContent('Formai térkép');
      expect(tabAb).toHaveAttribute('aria-selected', 'false');
      expect(tabAb).toHaveTextContent('Másik előadó (A/B)');
      expect(tabSources).toHaveAttribute('aria-selected', 'false');
      expect(tabSources).toHaveTextContent('Kézirat és források');

      expect(screen.getByTestId('player-tabpanel-structure')).toBeInTheDocument();
      expect(screen.getByTestId('form-map')).toBeInTheDocument();
      expect(
        screen.queryByTestId('player-tabpanel-ab'),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId('player-tabpanel-sources'),
      ).not.toBeInTheDocument();

      // Keyboard navigation across tabs (ArrowRight -> End -> ArrowLeft -> Home)
      tabStructure.focus();
      await user.keyboard('{ArrowRight}');
      expect(tabAb).toHaveAttribute('aria-selected', 'true');
      expect(tabAb).toHaveFocus();
      expect(screen.getByTestId('player-tabpanel-ab')).toBeInTheDocument();

      const recordingOptions = screen.getAllByTestId('recording-option');
      expect(recordingOptions[0]).toHaveTextContent('Jelenleg ez szól');
      expect(recordingOptions[1]).toHaveTextContent(
        'Hallgatás ezzel az előadóval',
      );
      await user.click(recordingOptions[1]!);
      expect(recordingOptions[1]).toHaveTextContent('Jelenleg ez szól');
      expect(recordingOptions[0]).toHaveTextContent(
        'Hallgatás ezzel az előadóval',
      );

      tabAb.focus();
      await user.keyboard('{End}');
      expect(tabSources).toHaveAttribute('aria-selected', 'true');
      expect(tabSources).toHaveFocus();
      expect(screen.getByTestId('player-tabpanel-sources')).toBeInTheDocument();
      expect(screen.getByTestId('player-work-synopsis')).toBeInTheDocument();
      expect(screen.getByTestId('player-visual-showcase')).toBeInTheDocument();
      expect(screen.getByTestId('player-external-sources')).toBeInTheDocument();

      await user.keyboard('{Home}');
      expect(tabStructure).toHaveAttribute('aria-selected', 'true');
      expect(tabStructure).toHaveFocus();

      // Switching to another work resets activeTab back to structure
      await user.click(tabSources);
      expect(tabSources).toHaveAttribute('aria-selected', 'true');
      await user.click(screen.getByTestId('player-back-to-catalog-btn'));
      await openWorkCard(user, 'bach-bwv582');
      expect(screen.getByTestId('player-tab-structure')).toHaveAttribute(
        'aria-selected',
        'true',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('Wave 7: 1 kattintásos Külső YouTube + szinkron időmérő átváltás, visszatérés beágyazott módba, és hitelesített Wikipédia + IMSLP források a Kézirat és források fülön', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // Open Beethoven Sym 7 (has HU + EN Wikipedia + IMSLP score)
    await openWorkCard(user, 'beethoven-sym7');
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    // Verify player-external-sources inside Tab 3: Kézirat és források (HU + EN + IMSLP)
    await user.click(screen.getByTestId('player-tab-sources'));
    const externalSources = screen.getByTestId('player-external-sources');
    expect(
      within(externalSources).getByTestId('player-external-source-wikipedia-hu'),
    ).toHaveAttribute(
      'href',
      'https://hu.wikipedia.org/wiki/7._szimf%C3%B3nia_(Beethoven)',
    );
    expect(
      within(externalSources).getByTestId('player-external-source-wikipedia-en'),
    ).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Symphony_No._7_(Beethoven)',
    );
    expect(
      within(externalSources).getByTestId('player-external-source-imslp'),
    ).toHaveAttribute(
      'href',
      'https://imslp.org/wiki/Symphony_No.7,_Op.92_(Beethoven,_Ludwig_van)',
    );

    // Advance embedded player to 900s (15:00)
    const ytPlayer = mockYt.getLatestPlayer();
    act(() => {
      ytPlayer.currentTimeSec = 900;
      ytPlayer.emitStateChange(1);
    });
    await vi.waitFor(() => {
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '15:00',
      );
    });

    // Open advanced playback options drawer and click 1-click "Külső YouTube + szinkron időmérő" button
    await user.click(screen.getByTestId('youtube-advanced-tools-toggle'));
    const switchManualBtn = screen.getByTestId('youtube-switch-manual-sync-btn');
    expect(switchManualBtn).toHaveTextContent('Külső YouTube + szinkron időmérő');
    await user.click(switchManualBtn);

    // Fallback panel opens preserving 15:00 timestamp and offers return-to-embed button
    const fallbackBanner = await screen.findByTestId('embed-fallback-banner');
    expect(fallbackBanner).toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent('15:00');
    expect(
      screen.getByTestId('embed-fallback-external-link').getAttribute('href'),
    ).toContain('t=900s');

    const returnEmbedBtn = screen.getByTestId('return-to-embed-btn');
    expect(returnEmbedBtn).toHaveTextContent('Vissza a beágyazott lejátszóhoz');

    // Return to embedded player preserves timestamp and recreates YT player
    await user.click(returnEmbedBtn);
    await vi.waitFor(() => {
      expect(
        screen.queryByTestId('embed-fallback-banner'),
      ).not.toBeInTheDocument();
    });
    expect(mockYt.players.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByTestId('player-current-time')).toHaveTextContent('15:00');
  });

  it('Wave 9A: a Hallgatóterem megjeleníti a Korabeli látvány és kézirat kártyát hitelesített Wikimedia Commons forráslinkekkel és hibakezeléssel', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);

    // Open Bach BWV 582 (has galleryItem Thomaskirche + cover baroque organ)
    await openWorkCard(user, 'bach-bwv582');
    await user.click(screen.getByTestId('player-tab-sources'));

    const showcase = screen.getByTestId('player-visual-showcase');
    expect(showcase).toHaveTextContent('Korabeli látvány és kézirat');

    const galleryFigure = within(showcase).getByTestId(
      'player-visual-showcase-item-gallery',
    );
    expect(within(galleryFigure).getByRole('img')).toHaveAttribute(
      'src',
      './media/thomaskirche-leipzig.jpg',
    );
    expect(galleryFigure).toHaveTextContent('A lipcsei Tamás-templom');
    const galleryLink = within(galleryFigure).getByTestId(
      'player-visual-showcase-link-gallery',
    );
    expect(galleryLink).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Leipzig_Thomaskirche.jpg',
    );
    expect(galleryLink).toHaveAttribute('target', '_blank');
    expect(galleryLink).toHaveAttribute('rel', 'noopener noreferrer');

    const coverFigure = within(showcase).getByTestId(
      'player-visual-showcase-item-cover',
    );
    expect(within(coverFigure).getByRole('img')).toHaveAttribute(
      'src',
      './covers/bach-bwv582.jpg',
    );

    // Simulating an error on gallery image hides only the failed figure gracefully
    fireEvent.error(within(galleryFigure).getByRole('img'));
    expect(
      within(showcase).queryByTestId('player-visual-showcase-item-gallery'),
    ).not.toBeInTheDocument();
    expect(
      within(showcase).getByTestId('player-visual-showcase-item-cover'),
    ).toBeInTheDocument();

    // Switch back to catalog and open Mahler Sym 5 (v29: both Caspar David Friedrich cover and Wiener Musikverein gallery)
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    await openWorkCard(user, 'mahler-sym5');
    await user.click(screen.getByTestId('player-tab-sources'));

    const mahlerShowcase = screen.getByTestId('player-visual-showcase');
    const mahlerGallery = within(mahlerShowcase).getByTestId(
      'player-visual-showcase-item-gallery',
    );
    expect(within(mahlerGallery).getByRole('img')).toHaveAttribute(
      'src',
      './media/musikverein-vienna.jpg',
    );
    expect(mahlerGallery).toHaveTextContent('A bécsi Musikverein');
    const mahlerCover = within(mahlerShowcase).getByTestId(
      'player-visual-showcase-item-cover',
    );
    expect(within(mahlerCover).getByRole('img')).toHaveAttribute(
      'src',
      './covers/mahler-sym5.jpg',
    );
    expect(mahlerCover).toHaveTextContent('Caspar David Friedrich');
  });

  it('Wave 16: megjeleníti a Magyar vonatkozás kártyát a WorkDetailModalban és a PlayerView Kézirat és források fülén hitelesített MEK OSZK linkekkel és közérthető réteggel', async () => {
    const user = userEvent.setup();
    render(
      <App
        playerControllerFactory={(options) =>
          createManualOnlyPlayerController(options)
        }
      />,
    );

    // 1. Compact preview inside WorkDetailModal (Puccini: Tosca)
    const toscaCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'puccini-tosca')!;
    await user.click(within(toscaCard).getByTestId('work-card-details-toggle'));
    const modal = screen.getByTestId('work-detail-modal');
    const modalHungarian = within(modal).getByTestId(
      'modal-hungarian-connection',
    );
    expect(modalHungarian).toHaveTextContent('Nádasdy Kálmán');
    expect(modalHungarian).toHaveTextContent('Sümegi Eszter');
    const modalMekLink = within(modalHungarian).getByTestId(
      'modal-hungarian-source-link',
    );
    expect(modalMekLink).toHaveAttribute(
      'href',
      'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
    );
    expect(modalMekLink).toHaveAttribute('target', '_blank');

    // 2. Open in PlayerView and inspect Kézirat és források tab
    await user.click(within(modal).getByTestId('work-detail-modal-open-btn'));
    await user.click(screen.getByTestId('player-tab-sources'));

    const playerHungarian = screen.getByTestId('player-hungarian-connection');
    expect(playerHungarian).toHaveTextContent('Nádasdy Kálmán');
    expect(playerHungarian).toHaveTextContent('Oláh Gusztáv');
    expect(playerHungarian).toHaveTextContent('Sümegi Eszter');
    expect(playerHungarian).toHaveTextContent('Plácido Domingo');
    expect(
      within(playerHungarian).queryByTestId('player-hungarian-layman'),
    ).not.toBeInTheDocument();

    const sourceLinks = within(playerHungarian).getAllByTestId(
      'player-hungarian-source-link',
    );
    expect(sourceLinks.length).toBeGreaterThanOrEqual(3);
    for (const link of sourceLinks) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/mek\.oszk\.hu\//);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveTextContent('MEK OSZK');
    }

    // 3. Turning ON Közérthető magyarázat via ProfileMenu reveals player-hungarian-layman
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');
    expect(
      within(playerHungarian).getByTestId('player-hungarian-layman'),
    ).toBeInTheDocument();
  });

  it('Wave 17: alapértelmezetten összecsukott YouTube haladó fiók (hiba/egyéni link esetén automatikusan nyílik), okos alapértelmezett fül egyszakaszos műveknél és kompakt sűrű formatérkép hosszú ciklusoknál', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // 1. Multi-section long cycle: Bach Goldberg (32 sections > 8) -> defaults to structure tab with dense scrollable grid
    await openWorkCard(user, 'bach-bwv988');
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });
    expect(screen.getByTestId('player-tab-structure')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    const goldbergFormMap = screen.getByTestId('form-map');
    expect(
      within(goldbergFormMap).getByTestId('player-step-2-cue'),
    ).toBeInTheDocument();
    const goldbergPillsContainer =
      goldbergFormMap.querySelector('.form-map__pills');
    expect(goldbergPillsContainer).toHaveClass('form-map__pills--dense');
    expect(goldbergPillsContainer).toHaveAttribute('data-dense', 'true');

    // Advanced tools drawer starts collapsed on normal embed and auto-opens on fallback error
    const advToggle = screen.getByTestId('youtube-advanced-tools-toggle');
    expect(advToggle).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByTestId('youtube-advanced-tools-panel'),
    ).not.toBeInTheDocument();

    act(() => {
      mockYt.getLatestPlayer().emitError(150);
    });
    await screen.findByTestId('embed-fallback-banner');
    expect(advToggle).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByTestId('youtube-advanced-tools-panel'),
    ).toBeInTheDocument();

    // 2. Single-section work with 2 recordings: Puccini Tosca -> smart default tab is 'ab' (Másik előadó)
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    await openWorkCard(user, 'puccini-tosca');
    expect(screen.getByTestId('player-tab-ab')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('interpretation-lab')).toBeInTheDocument();

    // Clicking Formai térkép on 1-section work hides the "2. lépés" jump cue
    await user.click(screen.getByTestId('player-tab-structure'));
    expect(
      screen.queryByTestId('player-step-2-cue'),
    ).not.toBeInTheDocument();

    // 3. Single-section work with 1 recording: Dubrovay Hommage a Fellini -> smart default tab is 'sources' (Kézirat és források)
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    await openWorkCard(user, 'dubrovay-fellini');
    expect(screen.getByTestId('player-tab-sources')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('player-hungarian-connection')).toBeInTheDocument();

    // 4. Saving custom video override keeps advanced tools drawer open automatically
    await user.click(screen.getByTestId('youtube-advanced-tools-toggle'));
    await user.type(
      screen.getByTestId('custom-video-url-input'),
      'https://youtu.be/Chkr59sB75c',
    );
    await user.click(screen.getByTestId('custom-video-url-save-btn'));
    expect(
      screen.getByTestId('youtube-advanced-tools-toggle'),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByTestId('youtube-advanced-tools-panel'),
    ).toBeInTheDocument();
  });

  it('Wave 21A: megjeleníti az Interpretációs boncasztal tempó- és aránytérképet, megnyitja a mm:ss táblát, és 1 kattintással pontos tételkezdetre vált másik felvételen is', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);

    // 1. Multi-section work with 2 recordings: Mahler Sym 5
    await openWorkCard(user, 'mahler-sym5');
    await user.click(screen.getByTestId('player-tab-ab'));

    const chart = screen.getByTestId('interpretation-proportion-chart');
    expect(chart).toBeInTheDocument();
    expect(chart).toHaveTextContent('Tempó- és aránytérkép');

    const rows = within(chart).getAllByTestId('proportion-recording-row');
    expect(rows).toHaveLength(2);
    expect(rows[0]).toHaveAttribute('data-recording-id', 'mahler-sym5-orozco');
    expect(rows[0]).toHaveAttribute('data-active', 'true');
    expect(rows[1]).toHaveAttribute('data-recording-id', 'mahler-sym5-nelsons');
    expect(rows[1]).toHaveAttribute('data-active', 'false');

    // Opening applause spacer rendered for Orozco-Estrada (33s), not for Nelsons (0s)
    expect(
      within(rows[0]!).getByTestId('proportion-opening-offset'),
    ).toHaveAttribute('title', 'Nyitó taps / hangolás: 00:33');
    expect(
      within(rows[1]!).queryByTestId('proportion-opening-offset'),
    ).not.toBeInTheDocument();

    // Highlight strip shows V. Rondo-Finale tempo divergence (+21%, +03:25)
    const divergences = within(chart).getByTestId('proportion-divergences');
    expect(divergences).toHaveTextContent('Legnagyobb tempóeltérések');
    expect(divergences).toHaveTextContent('V. Rondo-Finale');
    expect(divergences).toHaveTextContent('+21%');
    expect(divergences).toHaveTextContent('+03:25');

    // Tabular breakdown starts collapsed and expands on click
    const tableToggle = within(chart).getByTestId('proportion-table-toggle');
    expect(tableToggle).toHaveAttribute('aria-expanded', 'false');
    expect(
      within(chart).queryByTestId('proportion-table'),
    ).not.toBeInTheDocument();

    await user.click(tableToggle);
    expect(tableToggle).toHaveAttribute('aria-expanded', 'true');
    const table = within(chart).getByTestId('proportion-table');
    expect(table).toHaveTextContent('10:34');
    expect(table).toHaveTextContent('11:11');

    await user.click(tableToggle);
    expect(tableToggle).toHaveAttribute('aria-expanded', 'false');

    // Clicking Nelsons's IV. Adagietto segment switches recording AND seeks directly to exact startSec (2919s -> 48:39)
    const nelsonsAdagiettoSegment = within(rows[1]!)
      .getAllByTestId('proportion-segment')
      .find((seg) => seg.getAttribute('data-section-id') === 'mahler5-mvt4');
    expect(nelsonsAdagiettoSegment).toBeDefined();
    await user.click(nelsonsAdagiettoSegment!);

    expect(rows[1]).toHaveAttribute('data-active', 'true');
    expect(rows[0]).toHaveAttribute('data-active', 'false');
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '48:39',
    );
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'IV. Adagietto',
    );
    expect(screen.getByTestId('structure-sync-indicator')).toHaveTextContent(
      'Andris Nelsons',
    );
    expect(screen.getByTestId('structure-sync-indicator')).toHaveTextContent(
      '48:39',
    );

    // Clicking another segment on the already-active recording seeks directly to its startSec (mvt2 = 850s -> 14:10)
    const nelsonsMvt2Segment = within(rows[1]!)
      .getAllByTestId('proportion-segment')
      .find((seg) => seg.getAttribute('data-section-id') === 'mahler5-mvt2');
    expect(nelsonsMvt2Segment).toBeDefined();
    await user.click(nelsonsMvt2Segment!);
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '14:10',
    );
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'II. Stürmisch bewegt',
    );

    // 2. Single-section multi-recording work: Kodály Galántai táncok
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    await openWorkCard(user, 'kodaly-galanta');
    expect(screen.getByTestId('player-tab-ab')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    const galantaChart = screen.getByTestId('interpretation-proportion-chart');
    expect(
      within(galantaChart).getAllByTestId('proportion-recording-row'),
    ).toHaveLength(2);
    expect(
      within(galantaChart).getByTestId('proportion-divergences'),
    ).toHaveTextContent('+06:39');
    expect(
      within(galantaChart).queryByTestId('proportion-table-toggle'),
    ).not.toBeInTheDocument();

    // 3. Single-recording work: Dubrovay Hommage a Fellini hides the chart
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    await openWorkCard(user, 'dubrovay-fellini');
    await user.click(screen.getByTestId('player-tab-ab'));
    expect(
      screen.queryByTestId('interpretation-proportion-chart'),
    ).not.toBeInTheDocument();
  });

  it('Wave 23: megjeleníti a Forrás-, kézirat- és kiadástörténeti műhely kártyát mérföldkövekkel, közérthető réteggel és szakirodalmi ugrással', async () => {
    const user = userEvent.setup();
    const manualFactory: PlayerControllerFactory = (options) =>
      createManualOnlyPlayerController(options);

    render(<App playerControllerFactory={manualFactory} />);

    // Open Bach Goldberg Variations (BWV 988) and switch to Kézirat és források tab
    await openWorkCard(user, 'bach-bwv988');
    await user.click(screen.getByTestId('player-tab-sources'));

    const sourcesPanel = screen.getByTestId('player-tabpanel-sources');
    const hungarianCard = within(sourcesPanel).getByTestId(
      'player-hungarian-connection',
    );
    const sourceCriticism = within(sourcesPanel).getByTestId(
      'player-source-criticism',
    );
    const visualShowcase = within(sourcesPanel).getByTestId(
      'player-visual-showcase',
    );

    // Order in DOM: player-hungarian-connection -> player-source-criticism -> player-visual-showcase
    expect(
      hungarianCard.compareDocumentPosition(sourceCriticism) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      sourceCriticism.compareDocumentPosition(visualShowcase) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Autograph box, chronological milestones and interpretive crux
    expect(
      within(sourceCriticism).getByTestId('source-autograph-box'),
    ).toHaveTextContent('1974');
    expect(
      within(sourceCriticism).getByTestId('source-autograph-box'),
    ).toHaveTextContent('Balthasar Schmid');

    const milestones = within(sourceCriticism).getAllByTestId(
      'source-edition-milestone',
    );
    expect(milestones.length).toBeGreaterThanOrEqual(3);
    expect(milestones[0]).toHaveTextContent('1741');
    expect(milestones[1]).toHaveTextContent('1974');
    expect(milestones[1]).toHaveTextContent('BWV 1087');

    expect(
      within(sourceCriticism).getByTestId('source-interpretive-crux'),
    ).toHaveTextContent('al tempo di Giga');

    // Layman takeaway starts hidden and reveals when toggling Közérthető magyarázat
    expect(
      within(sourceCriticism).queryByTestId('source-criticism-layman'),
    ).not.toBeInTheDocument();

    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.keyboard('{Escape}');

    expect(
      within(sourceCriticism).getByTestId('source-criticism-layman'),
    ).toHaveTextContent('14 addig ismeretlen');

    // Clicking a verified citation chip jumps directly to KnowledgeGraphView -> Szakirodalom és források
    const citationButtons = within(sourceCriticism).getAllByTestId(
      'source-criticism-citation-btn',
    );
    expect(citationButtons.length).toBeGreaterThanOrEqual(2);
    expect(citationButtons[0]).toHaveAttribute(
      'data-citation-id',
      'williams-2001',
    );
    await user.click(citationButtons[0]!);

    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-literature')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(
      screen.getByTestId('knowledge-graph-view'),
    ).toHaveTextContent('Bach: The Goldberg Variations');
  });
});
