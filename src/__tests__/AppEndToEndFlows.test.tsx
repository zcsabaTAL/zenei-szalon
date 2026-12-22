import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { LISTENER_STORAGE_KEY } from '../services/listenerStorage';
import {
  createManualOnlyPlayerController,
  createYoutubePlayerController,
  type PlayerControllerFactory,
  type YTNamespace,
  type YTPlayerConfig,
  type YTPlayerInstance,
} from '../services/youtubePlayerAdapter';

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
            // No-op in test mock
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

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

function getWorkCard(workId: string): HTMLElement {
  const card = screen
    .getAllByTestId('work-card')
    .find((element) => element.getAttribute('data-work-id') === workId);
  expect(card).toBeDefined();
  return card!;
}

async function openWorkFromCatalog(
  user: ReturnType<typeof userEvent.setup>,
  workId: string,
) {
  const card = getWorkCard(workId);
  await user.click(within(card).getByTestId('work-card-open-btn'));
  expect(screen.getByTestId('player-view')).toBeInTheDocument();
}

async function readBlobText(blob: Blob): Promise<string> {
  if (typeof blob.text === 'function') {
    return blob.text();
  }
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      reject(new Error('Blob beolvasasi hiba'));
    };
    reader.readAsText(blob);
  });
}

describe('WP5: Teljes alkalmazasszintu folyamat-integracios tesztek (US-01..US-06, R3, Kurator)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('Folyamat 1 (US-01 + US-06): katalogus szures, meghallgatva jeloles, ures allapot, reset es localStorage ujratoltes', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <App playerControllerFactory={manualPlayerFactory} />,
    );

    expect(screen.getByTestId('catalog-view')).toBeInTheDocument();
    expect(screen.getAllByTestId('work-card')).toHaveLength(6);

    // 1. Mark Bach BWV 582 as listened
    const bachCard = getWorkCard('bach-bwv582');
    const listenedToggle = within(bachCard).getByTestId(
      'work-card-listened-toggle',
    );
    expect(listenedToggle).toHaveAttribute('aria-pressed', 'false');
    expect(
      within(bachCard).queryByTestId('work-card-listened-badge'),
    ).not.toBeInTheDocument();

    await user.click(listenedToggle);
    expect(listenedToggle).toHaveAttribute('aria-pressed', 'true');
    expect(
      within(bachCard).getByTestId('work-card-listened-badge'),
    ).toHaveTextContent('Meghallgatva');

    // 2. Open advanced filters and filter by "Meg nem hallgatott" (unlistened) -> 5 remaining works
    await user.click(screen.getByTestId('catalog-filters-toggle-btn'));
    const statusFilter = screen.getByTestId(
      'filter-listened-status',
    ) as HTMLSelectElement;
    expect(
      Array.from(statusFilter.options).map((option) => option.text),
    ).toEqual(['Összes', 'Még nem hallgatott', 'Már meghallgatott']);

    await user.selectOptions(statusFilter, 'unlistened');
    expect(screen.getAllByTestId('work-card')).toHaveLength(5);
    expect(
      screen
        .getAllByTestId('work-card')
        .map((card) => card.getAttribute('data-work-id')),
    ).not.toContain('bach-bwv582');

    // 3. Filter by "Mar meghallgatott" (listened) + free-text search matching Bach
    await user.selectOptions(statusFilter, 'listened');
    expect(screen.getAllByTestId('work-card')).toHaveLength(1);
    expect(screen.getByTestId('work-card-title')).toHaveTextContent(
      'c-moll passacaglia és fúga, BWV 582',
    );

    const searchInput = screen.getByTestId('catalog-search-input');
    await user.type(searchInput, 'Passacaglia');
    expect(screen.getAllByTestId('work-card')).toHaveLength(1);

    // 4. Conflicting free-text search produces empty state, then reset restores full catalog
    await user.clear(searchInput);
    await user.type(searchInput, 'celesta');
    expect(screen.getByTestId('catalog-empty-state')).toBeInTheDocument();
    expect(screen.queryAllByTestId('work-card')).toHaveLength(0);

    await user.click(screen.getByTestId('filter-reset-btn'));
    expect(screen.queryByTestId('catalog-empty-state')).not.toBeInTheDocument();
    expect(screen.getAllByTestId('work-card')).toHaveLength(6);
    expect(statusFilter).toHaveValue('all');
    expect(searchInput).toHaveValue('');

    // 5. Simulate full browser reload via unmount + remount from localStorage
    expect(window.localStorage.getItem(LISTENER_STORAGE_KEY)).toBeTruthy();
    unmount();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const reloadedBachCard = getWorkCard('bach-bwv582');
    expect(
      within(reloadedBachCard).getByTestId('work-card-listened-badge'),
    ).toHaveTextContent('Meghallgatva');
    expect(
      within(reloadedBachCard).getByTestId('work-card-listened-toggle'),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('Folyamat 2 (US-02 + US-03 + US-06): Hallgatoterem szakasz-ugras, A/B strukturahoz kotott felvetelvaltas es 85% feletti automatikus meghallgatva jeloles', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // Open Bartok Sz. 106 from CatalogView
    await openWorkFromCatalog(user, 'bartok-sz106');
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    // Click III. Adagio (sz106-mvt3: Reiner 848s - 1270s -> 14:08)
    const adagioPill = screen
      .getAllByTestId('form-section-pill')
      .find((pill) => pill.getAttribute('data-section-id') === 'sz106-mvt3');
    expect(adagioPill).toBeDefined();
    await user.click(adagioPill!);

    expect(adagioPill).toHaveAttribute('data-active', 'true');
    const activeSectionCard = screen.getByTestId('active-section-card');
    expect(
      within(activeSectionCard).getByTestId('active-section-title'),
    ).toHaveTextContent('III. Adagio');
    expect(
      within(activeSectionCard).getByTestId('active-section-key'),
    ).toHaveTextContent('Fisz-központ');
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '14:08',
    );

    // Advance halfway into Reiner's III. Adagio (848 + 211 = 1059s -> 17:39)
    const reinerPlayer = mockYt.getLatestPlayer();
    act(() => {
      reinerPlayer.currentTimeSec = 1059;
      reinerPlayer.emitStateChange(1);
    });
    await vi.waitFor(() => {
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '17:39',
      );
    });

    // Switch A/B recording to Vasily Petrenko (2054s total; III. Adagio: 1104s - 1563s, 50% = 1333.5s -> 22:13)
    const recordingOptions = screen.getAllByTestId('recording-option');
    expect(recordingOptions).toHaveLength(2);
    const petrenkoOption = recordingOptions.find(
      (opt) => opt.getAttribute('data-recording-id') === 'bartok-sz106-petrenko',
    );
    expect(petrenkoOption).toBeDefined();
    await user.click(petrenkoOption!);

    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(2);
    });

    const syncIndicator = screen.getByTestId('structure-sync-indicator');
    expect(syncIndicator).toHaveAttribute('role', 'status');
    expect(syncIndicator).toHaveTextContent('Vasily Petrenko');
    expect(syncIndicator).toHaveTextContent('III. Adagio');

    // Same formal section (III. Adagio) stays active despite different tempo
    const petrenkoAdagioPill = screen
      .getAllByTestId('form-section-pill')
      .find((pill) => pill.getAttribute('data-section-id') === 'sz106-mvt3');
    expect(petrenkoAdagioPill).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'III. Adagio',
    );
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '22:13',
    );

    // Advance playback past >= 85% of Petrenko recording (2054 * 0.85 = 1745.9s -> 1760s = 29:20)
    const petrenkoPlayer = mockYt.getLatestPlayer();
    act(() => {
      petrenkoPlayer.currentTimeSec = 1760;
      petrenkoPlayer.emitStateChange(1);
    });

    await vi.waitFor(() => {
      expect(
        screen.getByTestId('player-work-listened-badge'),
      ).toHaveTextContent('Meghallgatva');
    });
    expect(
      within(petrenkoOption!).getByTestId('recording-listened-toggle'),
    ).toHaveAttribute('aria-pressed', 'true');

    // Navigate back to CatalogView and verify Bartok work card displays the listened badge
    await user.click(screen.getByTestId('player-back-to-catalog-btn'));
    expect(screen.getByTestId('catalog-view')).toBeInTheDocument();
    const bartokCard = getWorkCard('bartok-sz106');
    expect(
      within(bartokCard).getByTestId('work-card-listened-badge'),
    ).toHaveTextContent('Meghallgatva');
  });

  it('Folyamat 3 (R3 hibaag + US-02): Error 150 beagyazasi korlatozasnal fallback banner, pontos t= link es kezi seek szinkron', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // Open Beethoven Symphony No. 7 (Kleiber, QYVHvaFI6LM)
    await openWorkFromCatalog(user, 'beethoven-sym7');
    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    // Advance into II. Allegretto (900s = 15:00) and emit YouTube Error 150
    const ytPlayer = mockYt.getLatestPlayer();
    act(() => {
      ytPlayer.currentTimeSec = 900;
      ytPlayer.emitStateChange(1);
      ytPlayer.emitError(150);
    });

    const fallbackBanner = await screen.findByTestId('embed-fallback-banner');
    expect(fallbackBanner).toHaveAttribute('role', 'alert');
    expect(fallbackBanner).toHaveTextContent('150');

    const externalLink = screen.getByTestId('embed-fallback-external-link');
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(externalLink.getAttribute('href')).toContain('v=QYVHvaFI6LM');
    expect(externalLink.getAttribute('href')).toContain('t=900s');

    // Step manual timer slider into III. Presto, Assai meno presto (1400s = 23:20)
    const manualSeekInput = screen.getByTestId('manual-timer-seek-input');
    fireEvent.change(manualSeekInput, { target: { value: '1400' } });

    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '23:20',
    );
    expect(externalLink.getAttribute('href')).toContain('t=1400s');

    const formMap = screen.getByTestId('form-map');
    const mvt3Pill = within(formMap)
      .getAllByTestId('form-section-pill')
      .find((pill) => pill.getAttribute('data-section-id') === 'sym7-mvt3');
    expect(mvt3Pill).toHaveAttribute('data-active', 'true');

    const activeCard = screen.getByTestId('active-section-card');
    expect(
      within(activeCard).getByTestId('active-section-title'),
    ).toHaveTextContent('III. Presto, Assai meno presto');
  });

  it('Folyamat 4 (US-04 + US-05 + EBSCO): kereszt-navigacio a Tudasgrafba, pillervaltas, EBSCO szakirodalom, laikus reteg es sotet szalon tema megmaradasa', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <App playerControllerFactory={manualPlayerFactory} />,
    );

    // Open Bartok in PlayerView and cross-navigate via a concept chip to KnowledgeGraphView
    await openWorkFromCatalog(user, 'bartok-sz106');
    const archConceptChip = screen
      .getAllByTestId('active-section-concept-chip')
      .find(
        (chip) => chip.getAttribute('data-concept-id') === 'node-arch-form-bartok',
      );
    expect(archConceptChip).toBeDefined();
    await user.click(archConceptChip!);

    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('nav-knowledge-graph')).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByTestId('pillar-tab-concepts')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('concept-detail-panel')).toHaveTextContent(
      'Tükörszimmetrikus hídforma és arányszerkesztés',
    );

    // Switch to Performers pillar
    await user.click(screen.getByTestId('pillar-tab-performers'));
    expect(screen.getByTestId('pillar-tab-performers')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('performer-detail-panel')).toBeInTheDocument();
    expect(screen.getAllByTestId('performer-card')).toHaveLength(11);

    // Switch to Literature pillar and verify EBSCO verified citations
    await user.click(screen.getByTestId('pillar-tab-literature'));
    expect(screen.getByTestId('pillar-tab-literature')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const litCards = screen.getAllByTestId('literature-card');
    const kovacsCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'kovacs-2013',
    );
    const staufferCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'stauffer-2024',
    );
    const reppCard = litCards.find(
      (card) => card.getAttribute('data-citation-id') === 'repp-1990',
    );

    expect(kovacsCard).toBeDefined();
    expect(staufferCard).toBeDefined();
    expect(reppCard).toBeDefined();
    expect(
      within(kovacsCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Kovács Sándor (2013)');
    expect(
      within(staufferCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('George B. Stauffer (2024)');
    expect(
      within(reppCard!).getByTestId('literature-citation'),
    ).toHaveTextContent('Bruno H. Repp (1990)');

    // Layman callouts hidden initially, theme is parchment
    expect(screen.queryByTestId('layman-callout')).not.toBeInTheDocument();
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );

    // Enable layman layer and dark-salon theme
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.click(screen.getByTestId('theme-toggle'));

    expect(screen.getAllByTestId('layman-callout').length).toBeGreaterThan(0);
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );

    // Simulate reload (unmount + remount) and verify dark-salon + layman layer persist
    unmount();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Open KnowledgeGraph via nav-knowledge-graph and confirm layman-callout renders immediately
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    expect(screen.getByTestId('layman-callout')).toBeInTheDocument();
  });

  it('Folyamat 5 (SettingsDrawer + Kurator kalibralo + JSON mentes): kurator kalibracio, hibas JSON elutasitas es ervenyes exportalt JSON visszatoltes', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open Bach BWV 582 in PlayerView; curator panel must be hidden by default
    await openWorkFromCatalog(user, 'bach-bwv582');
    expect(
      screen.queryByTestId('curator-calibrator-panel'),
    ).not.toBeInTheDocument();

    // Open SettingsDrawer, select 'edesapa' profile, enable curator mode, and close
    await user.click(screen.getByTestId('settings-toggle-btn'));
    expect(screen.getByTestId('settings-drawer')).toBeInTheDocument();

    await user.selectOptions(screen.getByTestId('profile-selector'), 'edesapa');
    await user.click(screen.getByTestId('curator-mode-toggle'));
    expect(screen.getByTestId('curator-mode-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.click(screen.getByTestId('settings-close-btn'));

    // Calibrate section 2 (bwv582-fuga) start to 470s (07:50) in CuratorCalibratorPanel
    const calibratorPanel = screen.getByTestId('curator-calibrator-panel');
    fireEvent.change(screen.getByTestId('manual-timer-seek-input'), {
      target: { value: '470' },
    });

    const stampButtons = within(calibratorPanel).getAllByTestId(
      'curator-stamp-section-btn',
    );
    expect(stampButtons[1]).toHaveTextContent('Kezdet rögzítése itt (07:50)');
    await user.click(stampButtons[1]!);

    const stampedTimings = JSON.parse(
      screen.getByTestId('curator-json-output').textContent ?? '[]',
    );
    expect(stampedTimings).toEqual([
      { sectionId: 'bwv582-passacaglia', startSec: 7, endSec: 470 },
      { sectionId: 'bwv582-fuga', startSec: 470, endSec: 761 },
    ]);

    // Reopen SettingsDrawer and export current state JSON by capturing the generated Blob
    await user.click(screen.getByTestId('settings-toggle-btn'));

    let capturedBlob: Blob | null = null;
    const originalCreateObjectUrl = URL.createObjectURL;
    const originalRevokeObjectUrl = URL.revokeObjectURL;
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      writable: true,
      value: vi.fn((blob: Blob) => {
        capturedBlob = blob;
        return 'blob:zenei-szalon-wp5-export';
      }),
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });

    let exportedJsonText = '';
    try {
      await user.click(screen.getByTestId('state-export-btn'));
      expect(capturedBlob).not.toBeNull();
      exportedJsonText = await readBlobText(capturedBlob!);
    } finally {
      anchorClickSpy.mockRestore();
      Object.defineProperty(URL, 'createObjectURL', {
        configurable: true,
        writable: true,
        value: originalCreateObjectUrl,
      });
      Object.defineProperty(URL, 'revokeObjectURL', {
        configurable: true,
        writable: true,
        value: originalRevokeObjectUrl,
      });
    }

    const importInput = screen.getByTestId(
      'state-import-input',
    ) as HTMLInputElement;

    // 1. Corrupt JSON import must show error feedback and preserve active profile + curator mode
    const corruptFile = new File(['{ broken json'], 'hibas-mentes.json', {
      type: 'application/json',
    });
    await user.upload(importInput, corruptFile);

    const feedback = screen.getByTestId('state-import-feedback');
    await vi.waitFor(() => {
      expect(feedback).toHaveAttribute('data-feedback-kind', 'error');
    });
    expect(feedback).toHaveTextContent(
      'A megadott JSON fájl nem értelmezhető.',
    );
    expect(screen.getByTestId('profile-selector')).toHaveValue('edesapa');
    expect(screen.getByTestId('curator-mode-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // 2. Mutate state (switch profile to 'nagybatyam', turn off curator mode), then restore from exported JSON
    await user.selectOptions(
      screen.getByTestId('profile-selector'),
      'nagybatyam',
    );
    await user.click(screen.getByTestId('curator-mode-toggle'));
    expect(screen.getByTestId('profile-selector')).toHaveValue('nagybatyam');
    expect(screen.getByTestId('curator-mode-toggle')).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    const validExportFile = new File(
      [exportedJsonText],
      'zenei-szalon-mentes.json',
      { type: 'application/json' },
    );
    await user.upload(importInput, validExportFile);

    await vi.waitFor(() => {
      expect(screen.getByTestId('state-import-feedback')).toHaveAttribute(
        'data-feedback-kind',
        'success',
      );
    });
    expect(screen.getByTestId('state-import-feedback')).toHaveTextContent(
      'A biztonsági mentés sikeresen betöltve.',
    );
    expect(screen.getByTestId('profile-selector')).toHaveValue('edesapa');
    expect(screen.getByTestId('curator-mode-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Close drawer and verify restored curator calibration timing (07:50 boundary)
    await user.click(screen.getByTestId('settings-close-btn'));
    const restoredCalibrator = screen.getByTestId('curator-calibrator-panel');
    const restoredTimings = JSON.parse(
      within(restoredCalibrator).getByTestId('curator-json-output')
        .textContent ?? '[]',
    );
    expect(restoredTimings).toEqual(stampedTimings);
  });
});
