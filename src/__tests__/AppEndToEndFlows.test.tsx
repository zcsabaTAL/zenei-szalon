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
  readonly host?: string;
  readonly seekCalls: number[];
  readonly destroyCalls: ReturnType<typeof vi.fn>;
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
        const destroyCalls = vi.fn();
        const player: ControllableYtPlayer = {
          currentTimeSec: startSec,
          durationSec: 0,
          playerState: 5,
          host: config.host,
          seekCalls: [],
          destroyCalls,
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
            destroyCalls();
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
    expect(screen.getAllByTestId('work-card')).toHaveLength(50);

    // 1. Mark Bach BWV 582 as listened inside the centered editorial WorkDetailModal
    const bachCard = getWorkCard('bach-bwv582');
    await user.click(
      within(bachCard).getByTestId('work-card-details-toggle'),
    );
    const bachModal = screen.getByTestId('work-detail-modal');
    const listenedToggle = within(bachModal).getByTestId(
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
    await user.click(within(bachModal).getByTestId('work-detail-modal-close'));

    // 2. Open advanced filters and filter by "Meg nem hallgatott" (unlistened) -> 49 remaining works
    await user.click(screen.getByTestId('catalog-filters-toggle-btn'));
    const statusFilter = screen.getByTestId(
      'filter-listened-status',
    ) as HTMLSelectElement;
    expect(
      Array.from(statusFilter.options).map((option) => option.text),
    ).toEqual(['Összes', 'Még nem hallgatott', 'Már meghallgatott']);

    await user.selectOptions(statusFilter, 'unlistened');
    expect(screen.getAllByTestId('work-card')).toHaveLength(49);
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
    expect(screen.getAllByTestId('work-card')).toHaveLength(50);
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
    await user.click(
      within(reloadedBachCard).getByTestId('work-card-details-toggle'),
    );
    expect(
      within(screen.getByTestId('work-detail-modal')).getByTestId(
        'work-card-listened-toggle',
      ),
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

    // Switch A/B recording to Vasily Petrenko (Tab 2: Másik előadó A/B; 2054s total; III. Adagio: 1104s - 1563s, 50% = 1333.5s -> 22:13)
    await user.click(screen.getByTestId('player-tab-ab'));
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

    // Confirm Formai térkép tab shows the final section active at 29:20
    await user.click(screen.getByTestId('player-tab-structure'));
    const petrenkoMvt4Pill = screen
      .getAllByTestId('form-section-pill')
      .find((pill) => pill.getAttribute('data-section-id') === 'sz106-mvt4');
    expect(petrenkoMvt4Pill).toHaveAttribute('data-active', 'true');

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

    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();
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
    expect(screen.getAllByTestId('performer-card')).toHaveLength(110);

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

    // Layman callouts hidden initially, default theme is dark-salon
    expect(screen.queryByTestId('layman-callout')).not.toBeInTheDocument();
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );

    // Enable layman layer and switch dark-salon -> parchment (via ProfileMenu)
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('layman-layer-toggle'));
    await user.click(screen.getByTestId('theme-toggle'));
    await user.keyboard('{Escape}');

    expect(screen.getAllByTestId('layman-callout').length).toBeGreaterThan(0);
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );

    // Simulate reload (unmount + remount) and verify parchment + layman layer persist
    unmount();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );
    await user.click(screen.getByTestId('profile-menu-trigger'));
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Switch back parchment -> dark-salon and verify
    await user.click(screen.getByTestId('theme-toggle'));
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );
    await user.keyboard('{Escape}');

    // Open KnowledgeGraph via nav-knowledge-graph and confirm layman-callout renders immediately
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    expect(screen.getAllByTestId('layman-callout').length).toBeGreaterThan(0);
  });

  it('Folyamat 5 (SettingsDrawer + Kurator kalibralo + JSON mentes): kurator kalibracio, hibas JSON elutasitas es ervenyes exportalt JSON visszatoltes', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open Bach BWV 582 in PlayerView; curator panel must be hidden by default
    await openWorkFromCatalog(user, 'bach-bwv582');
    expect(
      screen.queryByTestId('curator-calibrator-panel'),
    ).not.toBeInTheDocument();

    // Open SettingsDrawer via ProfileMenu, select 'edesapa' profile, enable curator mode, and close
    await user.click(screen.getByTestId('profile-menu-trigger'));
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

    // Reopen SettingsDrawer via ProfileMenu and export current state JSON by capturing the generated Blob
    await user.click(screen.getByTestId('profile-menu-trigger'));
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

  it('Folyamat 6 (Wave 5): folyamatos hatterlejatszas nezetvaltaskor, Mini-lejatszo sav es megszakitas nelkuli visszateres a Hallgatoterembe', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // Before opening PlayerView, no YT player or mini-player dock is mounted
    expect(mockYt.players).toHaveLength(0);
    expect(screen.queryByTestId('player-view')).not.toBeInTheDocument();
    expect(screen.queryByTestId('mini-player-dock')).not.toBeInTheDocument();

    // Open Bach BWV 582 in Hallgatóterem
    await openWorkFromCatalog(user, 'bach-bwv582');
    await vi.waitFor(() => {
      expect(mockYt.players).toHaveLength(1);
    });

    const ytPlayer = mockYt.getLatestPlayer();
    expect(ytPlayer.host).toBe('https://www.youtube.com');

    // Start playback and advance mock YT player to 120s (02:00, playing)
    await user.click(screen.getByTestId('player-toggle-play-btn'));
    act(() => {
      ytPlayer.currentTimeSec = 120;
      ytPlayer.emitStateChange(1);
    });
    await vi.waitFor(() => {
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '02:00',
      );
    });
    expect(screen.getByTestId('player-toggle-play-btn')).toHaveTextContent(
      'Szünet',
    );

    // Switch to 3. Portrék és Tudástár -> Szakirodalom és források tab
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(screen.getByTestId('pillar-tab-literature'));
    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-literature')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    // YT player MUST NOT be destroyed and MUST stay playing at 120s in background
    expect(ytPlayer.destroyCalls).not.toHaveBeenCalled();
    expect(mockYt.players).toHaveLength(1);
    expect(ytPlayer.playerState).toBe(1);
    expect(ytPlayer.currentTimeSec).toBe(120);

    const backgroundPlayerView = screen.getByTestId('player-view');
    expect(backgroundPlayerView).toHaveAttribute('data-visible', 'false');
    expect(backgroundPlayerView).toHaveAttribute('aria-hidden', 'true');
    expect(backgroundPlayerView).toHaveAttribute('inert');
    expect(backgroundPlayerView).toHaveClass('player-view--background');
    expect(document.querySelector('.salon-main')).toHaveClass(
      'salon-main--with-mini-player',
    );

    // Mini-player dock is visible with live status, 02:00, Szünet, and return button
    const miniDock = screen.getByTestId('mini-player-dock');
    expect(miniDock).toBeInTheDocument();
    expect(miniDock).toHaveTextContent('Most szól');
    expect(miniDock).toHaveTextContent('02:00');
    expect(miniDock).toHaveTextContent('Reitze Smits');
    expect(within(miniDock).getByTestId('mini-player-toggle-btn')).toHaveTextContent(
      'Szünet',
    );
    expect(within(miniDock).getByTestId('mini-player-return-btn')).toHaveTextContent(
      'Vissza a Hallgatóterembe',
    );

    // Mini-player toggle pauses and resumes without destroying the YT player
    await user.click(within(miniDock).getByTestId('mini-player-toggle-btn'));
    expect(miniDock).toHaveTextContent('Szüneteltetve');
    expect(within(miniDock).getByTestId('mini-player-toggle-btn')).toHaveTextContent(
      'Lejátszás',
    );
    await user.click(within(miniDock).getByTestId('mini-player-toggle-btn'));
    expect(miniDock).toHaveTextContent('Most szól');
    expect(within(miniDock).getByTestId('mini-player-toggle-btn')).toHaveTextContent(
      'Szünet',
    );

    // Return to Hallgatóterem via mini-player-return-btn
    await user.click(within(miniDock).getByTestId('mini-player-return-btn'));

    // Focus returns to Hallgatóterem back-to-catalog button so keyboard users do not lose focus
    await vi.waitFor(() => {
      expect(screen.getByTestId('player-back-to-catalog-btn')).toHaveFocus();
    });

    // No new YT.Player instance created; playback continues uninterrupted at 120s (02:00)
    expect(mockYt.players).toHaveLength(1);
    expect(ytPlayer.destroyCalls).not.toHaveBeenCalled();
    expect(ytPlayer.playerState).toBe(1);
    expect(ytPlayer.currentTimeSec).toBe(120);
    expect(screen.queryByTestId('mini-player-dock')).not.toBeInTheDocument();

    const visiblePlayerView = screen.getByTestId('player-view');
    expect(visiblePlayerView).toHaveAttribute('data-visible', 'true');
    expect(visiblePlayerView).toHaveAttribute('aria-hidden', 'false');
    expect(visiblePlayerView).not.toHaveAttribute('inert');
    expect(visiblePlayerView).not.toHaveClass('player-view--background');
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '02:00',
    );
    expect(screen.getByTestId('player-toggle-play-btn')).toHaveTextContent(
      'Szünet',
    );

    // Jumping from Concepts pillar to a timestamp on the ALREADY loaded recording seeks in-place without recreating YT.Player
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(screen.getByTestId('pillar-tab-concepts'));
    const doubleFugueCard = screen
      .getAllByTestId('concept-card')
      .find(
        (card) =>
          card.getAttribute('data-concept-id') ===
          'node-double-fugue-permutation',
      );
    expect(doubleFugueCard).toBeDefined();
    await user.click(doubleFugueCard!);

    const fugaJumpBtn = screen
      .getAllByTestId('concept-section-jump-btn')
      .find((btn) => btn.getAttribute('data-section-id') === 'bwv582-fuga');
    expect(fugaJumpBtn).toBeDefined();
    await user.click(fugaJumpBtn!);

    expect(mockYt.players).toHaveLength(1);
    expect(ytPlayer.destroyCalls).not.toHaveBeenCalled();
    expect(ytPlayer.seekCalls).toContain(446);
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '07:26',
    );
  });

  it('Folyamat 7 (Wave 10): elrejtheto utmutato, galeria-kartya boritokepes megnyitasa es 3 fules Hallgatoterem 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      // 1. Dismiss the 3-step guide and verify compact restore button
      expect(screen.getByTestId('catalog-guide')).toBeInTheDocument();
      await user.click(screen.getByTestId('guide-dismiss-btn'));
      expect(screen.queryByTestId('catalog-guide')).not.toBeInTheDocument();
      expect(screen.getByTestId('guide-restore-btn')).toBeInTheDocument();

      // 2. Gallery WorkCard + WorkDetailModal: synopses open in centered dialog, launch Hallgatóterem cleanly
      const bachCard = getWorkCard('bach-bwv582');
      expect(
        within(bachCard).queryByTestId('work-card-details'),
      ).not.toBeInTheDocument();
      await user.click(within(bachCard).getByTestId('work-card-details-toggle'));
      expect(screen.getByTestId('work-detail-modal')).toHaveTextContent(
        'Zenetudományi szinopszis',
      );
      await user.click(screen.getByTestId('work-detail-modal-open-btn'));

      // 3. Focused 3-tab PlayerView: structure (default) -> ab -> sources
      expect(screen.getByTestId('player-view')).toBeInTheDocument();
      expect(screen.getByTestId('active-section-card')).toBeInTheDocument();
      expect(screen.getByTestId('player-tab-structure')).toHaveAttribute(
        'aria-selected',
        'true',
      );
      expect(screen.getByTestId('form-map')).toBeInTheDocument();

      await user.click(screen.getByTestId('player-tab-ab'));
      expect(screen.getByTestId('interpretation-lab')).toBeInTheDocument();

      await user.click(screen.getByTestId('player-tab-sources'));
      expect(screen.getByTestId('player-work-synopsis')).toBeInTheDocument();
      expect(screen.getByTestId('player-visual-showcase')).toBeInTheDocument();
      expect(screen.getByTestId('player-external-sources')).toBeInTheDocument();

      // 4. Return to catalog and restore guide
      await user.click(screen.getByTestId('player-back-to-catalog-btn'));
      await user.click(screen.getByTestId('guide-restore-btn'));
      expect(screen.getByTestId('catalog-guide')).toBeInTheDocument();

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('Folyamat 8 (Wave 13): nezetvaltaskor gorgetes az oldal tetejere (Catalog, WorkDetailModal, MiniPlayerDock) es a MiniPlayerDock bezarasa/visszaallitasa', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    const scrollToSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => {});

    try {
      render(<App playerControllerFactory={mockYt.factory} />);

      // 1. Open work from Catalog -> window.scrollTo resets to top
      scrollToSpy.mockClear();
      await openWorkFromCatalog(user, 'bach-bwv582');
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });

      await vi.waitFor(() => {
        expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
      });
      const ytPlayer = mockYt.getLatestPlayer();
      await user.click(screen.getByTestId('player-toggle-play-btn'));
      act(() => {
        ytPlayer.currentTimeSec = 45;
        ytPlayer.emitStateChange(1);
      });

      // 2. Navigate to Catalog -> MiniPlayerDock is visible and salon-main has mini-player padding
      scrollToSpy.mockClear();
      await user.click(screen.getByTestId('player-back-to-catalog-btn'));
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });
      expect(screen.getByTestId('mini-player-dock')).toBeInTheDocument();
      expect(document.querySelector('.salon-main')).toHaveClass(
        'salon-main--with-mini-player',
      );

      // 3. Return to PlayerView via MiniPlayerDock -> scrolls back to top
      scrollToSpy.mockClear();
      await user.click(screen.getByTestId('mini-player-return-btn'));
      expect(screen.getByTestId('player-view')).toHaveAttribute(
        'data-visible',
        'true',
      );
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });

      // 4. Switch to Library -> MiniPlayerDock appears, then Dismiss pauses YT and hides dock + padding
      await user.click(screen.getByTestId('nav-library'));
      const miniDock = screen.getByTestId('mini-player-dock');
      expect(miniDock).toBeInTheDocument();
      expect(ytPlayer.playerState).toBe(1);

      const dismissBtn = within(miniDock).getByTestId(
        'mini-player-dismiss-btn',
      );
      await user.click(dismissBtn);

      expect(screen.queryByTestId('mini-player-dock')).not.toBeInTheDocument();
      expect(document.querySelector('.salon-main')).not.toHaveClass(
        'salon-main--with-mini-player',
      );
      expect(ytPlayer.playerState).toBe(2);

      // 5. Open a work via WorkDetailModal -> scrolls to top and resets dismissed state
      await user.click(screen.getByTestId('nav-catalog'));
      const bartokCard = getWorkCard('bartok-sz106');
      await user.click(
        within(bartokCard).getByTestId('work-card-details-toggle'),
      );
      scrollToSpy.mockClear();
      await user.click(screen.getByTestId('work-detail-modal-open-btn'));
      expect(screen.getByTestId('player-view')).toHaveAttribute(
        'data-visible',
        'true',
      );
      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        left: 0,
        behavior: 'instant',
      });

      // Leaving Hallgatóterem again cleanly restores the MiniPlayerDock
      await user.click(screen.getByTestId('nav-knowledge-graph'));
      expect(screen.getByTestId('mini-player-dock')).toBeInTheDocument();
      expect(document.querySelector('.salon-main')).toHaveClass(
        'salon-main--with-mini-player',
      );
    } finally {
      scrollToSpy.mockRestore();
    }
  });
});
