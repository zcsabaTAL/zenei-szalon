import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  SalonStateProvider,
  useSalonState,
} from '../../state/SalonStateContext';
import {
  LISTENER_STORAGE_KEY,
  createDefaultListenerState,
  exportListenerStateJson,
  markWorkListened,
  setActiveProfile,
  setShowLaymanLayer,
  setTheme,
} from '../../services/listenerStorage';

describe('WP2: AppShell, TopSalonBar, SettingsDrawer és CatalogView', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('zajmentes TopSalonBar-t jelenít meg, és navigál a három fő nézet között', async () => {
    const user = userEvent.setup();
    render(<App />);

    const shell = screen.getByTestId('app-shell');
    expect(shell).toHaveAttribute('data-theme', 'dark-salon');

    // Noise-free TopSalonBar: only profile trigger sits in the utility corner, while layman toggle, theme, settings & version badge live inside profile-menu-panel
    expect(screen.getByTestId('profile-menu-trigger')).toBeInTheDocument();
    expect(screen.queryByTestId('profile-menu-panel')).not.toBeInTheDocument();
    expect(screen.queryByTestId('layman-layer-toggle')).not.toBeInTheDocument();
    expect(screen.queryByTestId('theme-toggle')).not.toBeInTheDocument();
    expect(screen.queryByTestId('settings-toggle-btn')).not.toBeInTheDocument();
    expect(screen.queryByTestId('profile-selector')).not.toBeInTheDocument();
    expect(screen.queryByTestId('state-export-btn')).not.toBeInTheDocument();
    expect(screen.queryByTestId('state-import-input')).not.toBeInTheDocument();

    const navCatalog = screen.getByTestId('nav-catalog');
    const navPlayer = screen.getByTestId('nav-player');
    const navGraph = screen.getByTestId('nav-knowledge-graph');

    expect(navCatalog).toHaveAttribute('aria-current', 'page');
    expect(navPlayer).not.toHaveAttribute('aria-current');
    expect(navGraph).not.toHaveAttribute('aria-current');

    // Open Beethoven Sym 7 in PlayerView via WorkCard CTA
    const cards = screen.getAllByTestId('work-card');
    const beethovenCard = cards.find(
      (card) => card.getAttribute('data-work-id') === 'beethoven-sym7',
    );
    expect(beethovenCard).toBeDefined();

    await user.click(
      within(beethovenCard!).getByTestId('work-card-open-btn'),
    );

    expect(screen.getByTestId('player-view')).toHaveTextContent(
      'VII. (A-dúr) szimfónia, op. 92',
    );
    expect(navPlayer).toHaveAttribute('aria-current', 'page');
    expect(navCatalog).not.toHaveAttribute('aria-current');

    // Navigate to KnowledgeGraphView
    await user.click(navGraph);
    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toHaveTextContent('VII. (A-dúr) szimfónia, op. 92');
    expect(navGraph).toHaveAttribute('aria-current', 'page');

    // Return to CatalogView
    await user.click(navCatalog);
    expect(screen.getByTestId('catalog-view')).toBeInTheDocument();
    expect(navCatalog).toHaveAttribute('aria-current', 'page');
  });

  it('kombinálja a 6 ÉS-szűrőt és a keresőt, kezeli az üres találatot és visszaállítja a szűrőket', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '74 / 74 mű',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(74);

    // Open advanced filters (collapsed by default in Wave 4)
    expect(
      screen.queryByTestId('catalog-search-input'),
    ).not.toBeInTheDocument();
    await user.click(screen.getByTestId('catalog-filters-toggle-btn'));

    // Check exact option texts on listened-status filter
    const listenedSelect = screen.getByTestId(
      'filter-listened-status',
    ) as HTMLSelectElement;
    const optionTexts = Array.from(listenedSelect.options).map(
      (opt) => `${opt.value}:${opt.text}`,
    );
    expect(optionTexts).toEqual([
      'all:Összes',
      'unlistened:Még nem hallgatott',
      'listened:Már meghallgatott',
    ]);

    // Filter by shared concept (Ostinato -> Bach + Beethoven + Brahms + Holst + Leontovych + Purcell = 6 works)
    await user.selectOptions(
      screen.getByTestId('filter-concept'),
      'node-passacaglia-ostinato',
    );
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '6 / 74 mű',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(6);

    // Narrow further with performer (Carlos Kleiber -> Beethoven only = 1 work)
    await user.selectOptions(
      screen.getByTestId('filter-performer'),
      'carlos-kleiber',
    );
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '1 / 74 mű',
    );
    expect(screen.getByTestId('work-card-title')).toHaveTextContent(
      'VII. (A-dúr) szimfónia, op. 92',
    );

    // Combine era + genre + composer + search query matching Beethoven
    await user.selectOptions(screen.getByTestId('filter-era'), 'klasszika');
    await user.selectOptions(screen.getByTestId('filter-genre'), 'szimfonia');
    await user.selectOptions(
      screen.getByTestId('filter-composer'),
      'beethoven',
    );
    await user.type(screen.getByTestId('catalog-search-input'), 'Allegretto');
    expect(screen.getAllByTestId('work-card')).toHaveLength(1);

    // Conflicting filter triggers empty state
    await user.selectOptions(screen.getByTestId('filter-composer'), 'bach');
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '0 / 74 mű',
    );
    const emptyState = screen.getByTestId('catalog-empty-state');
    expect(emptyState).toBeInTheDocument();

    // Reset via filter-reset-btn restores all 74 works and clears inputs
    await user.click(screen.getByTestId('filter-reset-btn'));
    expect(screen.queryByTestId('catalog-empty-state')).not.toBeInTheDocument();
    expect(screen.getAllByTestId('work-card')).toHaveLength(74);
    expect(screen.getByTestId('catalog-search-input')).toHaveValue('');
    expect(screen.getByTestId('filter-composer')).toHaveValue('all');
    expect(screen.getByTestId('filter-era')).toHaveValue('all');
    expect(screen.getByTestId('filter-genre')).toHaveValue('all');
    expect(screen.getByTestId('filter-concept')).toHaveValue('all');
    expect(screen.getByTestId('filter-performer')).toHaveValue('all');
    expect(screen.getByTestId('filter-listened-status')).toHaveValue('all');
  });

  it('elmenti és újratöltés után is megőrzi a meghallgatva jelölést, a témát és a közérthető réteget', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // Layman layer is initially hidden; WorkDetailModal is closed by default (Wave 11)
    expect(
      screen.queryByTestId('work-detail-modal'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('work-card-layman-synopsis'),
    ).not.toBeInTheDocument();
    // Open ProfileMenu to check & toggle layman layer
    await user.click(screen.getByTestId('profile-menu-trigger'));
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'data-active',
      'false',
    );

    // Enable layman layer: synopses stay out of gallery cards until "Részletek" opens WorkDetailModal
    await user.click(screen.getByTestId('layman-layer-toggle'));
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'data-active',
      'true',
    );
    await user.keyboard('{Escape}');
    expect(
      screen.queryByTestId('work-card-layman-synopsis'),
    ).not.toBeInTheDocument();

    const bachCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
    await user.click(
      within(bachCard).getByTestId('work-card-details-toggle'),
    );
    const bachModal = screen.getByTestId('work-detail-modal');
    expect(
      within(bachModal).getByTestId('work-card-layman-synopsis'),
    ).toBeInTheDocument();

    // Mark Bach BWV 582 as listened inside WorkDetailModal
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

    // Close modal before toggling theme in ProfileMenu
    await user.click(within(bachModal).getByTestId('work-detail-modal-close'));
    expect(screen.queryByTestId('work-detail-modal')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('profile-menu-trigger'));
    const profilePanel = screen.getByTestId('profile-menu-panel');
    const themeBtn = within(profilePanel).getByTestId('theme-toggle');
    expect(themeBtn).toHaveTextContent('Meleg pergamen');
    await user.click(themeBtn);
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );
    expect(themeBtn).toHaveTextContent('Sötét szalon');
    await user.click(themeBtn);
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );
    expect(themeBtn).toHaveTextContent('Meleg pergamen');
    await user.click(themeBtn);
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );
    await user.keyboard('{Escape}');

    // Open advanced filters and filter by listened / unlistened
    await user.click(screen.getByTestId('catalog-filters-toggle-btn'));
    await user.selectOptions(
      screen.getByTestId('filter-listened-status'),
      'listened',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(1);
    expect(screen.getByTestId('work-card-title')).toHaveTextContent(
      'c-moll passacaglia és fúga, BWV 582',
    );

    await user.selectOptions(
      screen.getByTestId('filter-listened-status'),
      'unlistened',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(73);

    // Simulate full browser reload by unmounting and mounting a fresh <App />
    unmount();
    render(<App />);

    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );
    await user.click(screen.getByTestId('profile-menu-trigger'));
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.keyboard('{Escape}');

    const reloadedBachCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
    expect(
      within(reloadedBachCard).getByTestId('work-card-listened-badge'),
    ).toHaveTextContent('Meghallgatva');
    await user.click(
      within(reloadedBachCard).getByTestId('work-card-details-toggle'),
    );
    const reloadedModal = screen.getByTestId('work-detail-modal');
    expect(
      within(reloadedModal).getByTestId('work-card-layman-synopsis'),
    ).toBeInTheDocument();
    expect(
      within(reloadedModal).getByTestId('work-card-listened-toggle'),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('megnyitja és bezárja a SettingsDrawer panelt (gomb és Escape), valamint kapcsolja a Kurátor módot', async () => {
    const user = userEvent.setup();
    render(<App />);

    const profileTrigger = screen.getByTestId('profile-menu-trigger');
    expect(screen.queryByTestId('settings-drawer')).not.toBeInTheDocument();

    // Open ProfileMenu, then open SettingsDrawer
    await user.click(profileTrigger);
    const settingsBtn = within(screen.getByTestId('profile-menu-panel')).getByTestId(
      'settings-toggle-btn',
    );
    expect(settingsBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(settingsBtn);
    expect(screen.queryByTestId('profile-menu-panel')).not.toBeInTheDocument();
    const drawer = screen.getByTestId('settings-drawer');
    expect(drawer).toHaveAttribute('role', 'dialog');
    expect(drawer).toHaveAttribute('aria-modal', 'true');
    const premiumInfo = within(drawer).getByTestId('youtube-premium-info');
    expect(premiumInfo).toHaveTextContent(
      'Reklámmentes hallgatás (YouTube Premium)',
    );
    expect(premiumInfo).toHaveTextContent('youtube.com');

    // Toggle curator mode inside drawer
    const curatorToggle = screen.getByTestId('curator-mode-toggle');
    expect(curatorToggle).toHaveAttribute('aria-pressed', 'false');
    expect(curatorToggle).toHaveAttribute('data-active', 'false');

    await user.click(curatorToggle);
    expect(curatorToggle).toHaveAttribute('aria-pressed', 'true');
    expect(curatorToggle).toHaveAttribute('data-active', 'true');

    // Close with Escape
    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('settings-drawer')).not.toBeInTheDocument();

    // Reopen via ProfileMenu and verify curator mode stayed active, then close via settings-close-btn
    await user.click(profileTrigger);
    await user.click(screen.getByTestId('settings-toggle-btn'));
    expect(screen.getByTestId('curator-mode-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.click(screen.getByTestId('settings-close-btn'));
    expect(screen.queryByTestId('settings-drawer')).not.toBeInTheDocument();
  });

  it('elkülöníti a hallgatói profilokat közös családi eszközön, és létrehoz egyéni profilt', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Mark Bach as listened on default profile
    const getWorkCard = (workId: string) =>
      screen
        .getAllByTestId('work-card')
        .find((card) => card.getAttribute('data-work-id') === workId)!;

    await user.click(
      within(getWorkCard('bach-bwv582')).getByTestId(
        'work-card-details-toggle',
      ),
    );
    await user.click(
      within(screen.getByTestId('work-detail-modal')).getByTestId(
        'work-card-listened-toggle',
      ),
    );
    await user.click(screen.getByTestId('work-detail-modal-close'));
    expect(
      within(getWorkCard('bach-bwv582')).getByTestId(
        'work-card-listened-badge',
      ),
    ).toBeInTheDocument();

    // Open SettingsDrawer via ProfileMenu and verify local-only notice
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));
    expect(
      screen.getByText(
        /Helyi mentés ezen a böngészőn: nem szinkronizál más eszközökkel\./i,
      ),
    ).toBeInTheDocument();

    const profileSelect = screen.getByTestId(
      'profile-selector',
    ) as HTMLSelectElement;
    expect(profileSelect).toHaveValue('default');

    // Switch to built-in 'edesapa' profile
    await user.selectOptions(profileSelect, 'edesapa');
    expect(profileSelect).toHaveValue('edesapa');

    // Bach should NOT be listened under 'edesapa'
    expect(
      within(getWorkCard('bach-bwv582')).queryByTestId(
        'work-card-listened-badge',
      ),
    ).not.toBeInTheDocument();

    // Mark Bartók as listened under 'edesapa'
    await user.click(screen.getByTestId('settings-close-btn'));
    await user.click(
      within(getWorkCard('bartok-sz106')).getByTestId(
        'work-card-details-toggle',
      ),
    );
    await user.click(
      within(screen.getByTestId('work-detail-modal')).getByTestId(
        'work-card-listened-toggle',
      ),
    );
    await user.click(screen.getByTestId('work-detail-modal-close'));
    expect(
      within(getWorkCard('bartok-sz106')).getByTestId(
        'work-card-listened-badge',
      ),
    ).toBeInTheDocument();

    // Reopen SettingsDrawer to create custom profile 'Nagymama'
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));
    const reopenedProfileSelect = screen.getByTestId(
      'profile-selector',
    ) as HTMLSelectElement;

    // Create a custom profile 'Nagymama'
    await user.click(screen.getByTestId('profile-add-btn'));
    await user.type(screen.getByTestId('profile-name-input'), 'Nagymama');
    await user.click(screen.getByTestId('profile-save-btn'));

    expect(reopenedProfileSelect).toHaveValue('custom-nagymama');
    expect(
      within(getWorkCard('bach-bwv582')).queryByTestId(
        'work-card-listened-badge',
      ),
    ).not.toBeInTheDocument();
    expect(
      within(getWorkCard('bartok-sz106')).queryByTestId(
        'work-card-listened-badge',
      ),
    ).not.toBeInTheDocument();

    // Switch back to 'default' and verify Bach is still listened while Bartók is not
    await user.selectOptions(reopenedProfileSelect, 'default');
    expect(
      within(getWorkCard('bach-bwv582')).getByTestId(
        'work-card-listened-badge',
      ),
    ).toBeInTheDocument();
    expect(
      within(getWorkCard('bartok-sz106')).queryByTestId(
        'work-card-listened-badge',
      ),
    ).not.toBeInTheDocument();
  });

  it('exportálja az állapotot JSON-ba, elutasítja a hibás JSON importot állapotvesztés nélkül, és betölti az érvényes mentést', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Mark Beethoven as listened first so we have existing state to protect
    const beethovenCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'beethoven-sym7')!;
    await user.click(
      within(beethovenCard).getByTestId('work-card-details-toggle'),
    );
    await user.click(
      within(screen.getByTestId('work-detail-modal')).getByTestId(
        'work-card-listened-toggle',
      ),
    );
    await user.click(screen.getByTestId('work-detail-modal-close'));

    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));

    // 0a. Export works safely even when URL.createObjectURL is absent in jsdom
    await user.click(screen.getByTestId('state-export-btn'));

    // 0b. Export triggers Blob download when URL.createObjectURL is provided
    const originalCreateObjectUrl = URL.createObjectURL;
    const originalRevokeObjectUrl = URL.revokeObjectURL;
    const createObjectUrlMock = vi.fn(() => 'blob:zenei-szalon-test');
    const revokeObjectUrlMock = vi.fn();
    const anchorClickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      writable: true,
      value: createObjectUrlMock,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      writable: true,
      value: revokeObjectUrlMock,
    });

    try {
      await user.click(screen.getByTestId('state-export-btn'));
      expect(createObjectUrlMock).toHaveBeenCalledTimes(1);
      expect(anchorClickSpy).toHaveBeenCalledTimes(1);
      expect(revokeObjectUrlMock).toHaveBeenCalledWith('blob:zenei-szalon-test');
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

    // 1. Corrupt JSON import must leave existing state untouched
    const invalidJsonFile = new File(['{ broken json'], 'hibas.json', {
      type: 'application/json',
    });
    await user.upload(importInput, invalidJsonFile);

    const feedback = await screen.findByTestId('state-import-feedback');
    await vi.waitFor(() => {
      expect(feedback).toHaveTextContent(
        'A megadott JSON fájl nem értelmezhető.',
      );
    });
    expect(feedback).toHaveAttribute('role', 'status');

    // Verify Beethoven is STILL marked as listened and theme is still dark-salon
    expect(
      within(beethovenCard).getByTestId('work-card-listened-badge'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );

    // 2. Valid v1 JSON import updates theme, layman layer, active profile, and localStorage
    let importedState = createDefaultListenerState();
    importedState = setTheme(importedState, 'parchment');
    importedState = setShowLaymanLayer(importedState, true);
    importedState = setActiveProfile(importedState, 'nagybatyam');
    importedState = markWorkListened(importedState, 'bartok-sz106');
    const validJsonText = exportListenerStateJson(importedState);

    const validJsonFile = new File(
      [validJsonText],
      'zenei-szalon-mentes.json',
      { type: 'application/json' },
    );
    await user.upload(importInput, validJsonFile);

    await vi.waitFor(() => {
      expect(screen.getByTestId('state-import-feedback')).toHaveTextContent(
        'A biztonsági mentés sikeresen betöltve.',
      );
    });

    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'parchment',
    );
    expect(screen.getByTestId('profile-selector')).toHaveValue('nagybatyam');
    await user.click(screen.getByTestId('settings-close-btn'));
    await user.click(screen.getByTestId('profile-menu-trigger'));
    expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await user.keyboard('{Escape}');

    const bartokCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'bartok-sz106')!;
    expect(
      within(bartokCard).getByTestId('work-card-listened-badge'),
    ).toBeInTheDocument();

    // Verify persisted in localStorage under canonical key
    const storedRaw = window.localStorage.getItem(LISTENER_STORAGE_KEY);
    expect(storedRaw).toBeTruthy();
    expect(JSON.parse(storedRaw!)).toMatchObject({
      schemaVersion: 1,
      theme: 'parchment',
      showLaymanLayer: true,
      activeProfileId: 'nagybatyam',
    });
  });

  it('biztosítja a WP3 és WP4 számára szükséges SalonStateContext ugrási és kalibrációs szerződéseket', async () => {
    const user = userEvent.setup();

    function ContextHarness() {
      const ctx = useSalonState();
      const pos = ctx.getPosition('rec-bach-smits');
      return (
        <div>
          <span data-testid="harness-view">{ctx.activeView}</span>
          <span data-testid="harness-work">{ctx.selectedWorkId}</span>
          <span data-testid="harness-rec">{ctx.selectedRecordingId ?? ''}</span>
          <span data-testid="harness-seek">
            {ctx.pendingSeekSec ?? 'none'}
          </span>
          <span data-testid="harness-pillar">
            {ctx.knowledgeFocus.pillarTab}:{ctx.knowledgeFocus.entityId ?? ''}
          </span>
          <span data-testid="harness-pos">{pos ? pos.positionSec : -1}</span>
          <span data-testid="harness-rec-listened">
            {String(ctx.isRecordingListened('rec-bach-smits'))}
          </span>
          <span data-testid="harness-video">
            {ctx.state.customVideoOverrides['rec-bach-smits'] ?? ''}
          </span>
          <button
            type="button"
            data-testid="btn-jump-player"
            onClick={() =>
              ctx.openWorkInPlayer('bartok-sz106', {
                recordingId: 'rec-bartok-reiner',
                seekSec: 412,
              })
            }
          >
            Jump
          </button>
          <button
            type="button"
            data-testid="btn-clear-seek"
            onClick={ctx.clearPendingSeek}
          >
            ClearSeek
          </button>
          <button
            type="button"
            data-testid="btn-jump-graph"
            onClick={() =>
              ctx.openKnowledgeGraph({
                pillarTab: 'literature',
                entityId: 'lendvai-1955',
              })
            }
          >
            Graph
          </button>
          <button
            type="button"
            data-testid="btn-save-pos"
            onClick={() => {
              ctx.savePosition({
                workId: 'bach-bwv582',
                recordingId: 'rec-bach-smits',
                positionSec: 185,
                durationSec: 840,
                updatedAtIso: '2026-12-22T18:00:00.000Z',
              });
              ctx.markRecordingAsListened('rec-bach-smits', 'bach-bwv582');
              ctx.saveCustomVideo('rec-bach-smits', 'https://youtu.be/Chkr59sB75c');
              ctx.saveCustomTimings('rec-bach-smits', [
                { sectionId: 'bwv582-passacaglia', startSec: 0, endSec: 470 },
                { sectionId: 'bwv582-fuga', startSec: 470, endSec: 840 },
              ]);
            }}
          >
            SavePlayerData
          </button>
        </div>
      );
    }

    render(
      <SalonStateProvider>
        <ContextHarness />
      </SalonStateProvider>,
    );

    expect(screen.getByTestId('harness-view')).toHaveTextContent('catalog');
    expect(screen.getByTestId('harness-work')).toHaveTextContent('bach-bwv582');

    await user.click(screen.getByTestId('btn-jump-player'));
    expect(screen.getByTestId('harness-view')).toHaveTextContent('player');
    expect(screen.getByTestId('harness-work')).toHaveTextContent('bartok-sz106');
    expect(screen.getByTestId('harness-rec')).toHaveTextContent(
      'rec-bartok-reiner',
    );
    expect(screen.getByTestId('harness-seek')).toHaveTextContent('412');

    await user.click(screen.getByTestId('btn-clear-seek'));
    expect(screen.getByTestId('harness-seek')).toHaveTextContent('none');

    await user.click(screen.getByTestId('btn-jump-graph'));
    expect(screen.getByTestId('harness-view')).toHaveTextContent(
      'knowledge-graph',
    );
    expect(screen.getByTestId('harness-pillar')).toHaveTextContent(
      'literature:lendvai-1955',
    );

    await user.click(screen.getByTestId('btn-save-pos'));
    expect(screen.getByTestId('harness-pos')).toHaveTextContent('185');
    expect(screen.getByTestId('harness-rec-listened')).toHaveTextContent(
      'true',
    );
    expect(screen.getByTestId('harness-video')).toHaveTextContent(
      'Chkr59sB75c',
    );
  });

  it('W-03 és W-04 regresszió: SettingsDrawer fókuszcsapda, háttér aria-hidden/inert és >1 MB JSON import elutasítás', async () => {
    const user = userEvent.setup();
    render(<App />);

    const salonShell = document.querySelector('.salon-shell');
    expect(salonShell).not.toBeNull();
    expect(salonShell).toHaveAttribute('aria-hidden', 'false');
    expect(salonShell).not.toHaveAttribute('inert');

    // Open SettingsDrawer via ProfileMenu
    await user.click(screen.getByTestId('profile-menu-trigger'));
    await user.click(screen.getByTestId('settings-toggle-btn'));
    expect(salonShell).toHaveAttribute('aria-hidden', 'true');
    expect(salonShell).toHaveAttribute('inert');

    const closeBtn = screen.getByTestId('settings-close-btn');
    const importInput = screen.getByTestId('state-import-input');
    expect(closeBtn).toHaveFocus();

    // Shift+Tab on first focusable element wraps to last focusable element inside drawer
    await user.keyboard('{Shift>}{Tab}{/Shift}');
    expect(importInput).toHaveFocus();

    // Tab on last focusable element wraps back to first focusable element inside drawer
    await user.keyboard('{Tab}');
    expect(closeBtn).toHaveFocus();

    // Oversized (> 1 MB) JSON file is rejected before parsing
    const oversizedPayload = 'x'.repeat(1024 * 1024 + 16);
    const oversizedFile = new File([oversizedPayload], 'tul-nagy.json', {
      type: 'application/json',
    });
    await user.upload(importInput as HTMLInputElement, oversizedFile);

    const feedback = screen.getByTestId('state-import-feedback');
    expect(feedback).toHaveAttribute('data-feedback-kind', 'error');
    expect(feedback).toHaveTextContent(/1 MB/i);

    // Closing drawer restores background accessibility
    await user.click(closeBtn);
    expect(salonShell).toHaveAttribute('aria-hidden', 'false');
    expect(salonShell).not.toHaveAttribute('inert');
  });

  it('Wave 3: a WorkCard és a PlayerView fejléc megjeleníti a kisméretű zeneszerző-portrét, a PlayerView portré gombja pedig a szerző életrajzára ugrik', async () => {
    const user = userEvent.setup();
    render(<App />);

    const lisztCard = screen
      .getAllByTestId('work-card')
      .find(
        (card) => card.getAttribute('data-work-id') === 'liszt-sonata-bminor',
      );
    expect(lisztCard).toBeDefined();

    const smallAvatar = within(lisztCard!).getByTestId('portrait-avatar-sm');
    const avatarImg = within(smallAvatar).getByRole('img');
    expect(avatarImg).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/liszt.jpg'),
    );
    expect(avatarImg).toHaveAttribute(
      'alt',
      expect.stringContaining('Liszt Ferenc'),
    );

    // Open Liszt Sonata in PlayerView and verify small portrait button
    await user.click(within(lisztCard!).getByTestId('work-card-open-btn'));
    const playerPortraitBtn = screen.getByTestId('player-composer-portrait-btn');
    expect(
      within(playerPortraitBtn).getByRole('img'),
    ).toHaveAttribute('src', expect.stringContaining('portraits/liszt.jpg'));

    // Clicking the composer portrait in PlayerView opens Liszt's full biography in ComposersPillar
    await user.click(playerPortraitBtn);
    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-composers')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByTestId('composer-detail-panel')).toHaveTextContent(
      'Doborján',
    );
  });

  it('Wave 4: számozott fő navigáció, BE/KI jelvény, 3 lépéses útmutató, portrés gyorsválasztó (csak szűr) és összecsukható részletes szűrők', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 1. Numbered top navigation labels (4 views), GlobalSearchBar and layman toggle BE/KI pill
    expect(screen.getByTestId('nav-catalog')).toHaveTextContent('1. Művek');
    expect(screen.getByTestId('nav-player')).toHaveTextContent(
      '2. Hallgatóterem',
    );
    expect(screen.getByTestId('nav-knowledge-graph')).toHaveTextContent(
      '3. Portrék és Fogalmak',
    );
    expect(screen.getByTestId('nav-library')).toHaveTextContent('4. Könyvtár');
    expect(screen.getByTestId('global-search-input')).toBeInTheDocument();

    await user.click(screen.getByTestId('profile-menu-trigger'));
    const laymanToggle = screen.getByTestId('layman-layer-toggle');
    expect(laymanToggle).toHaveTextContent('Közérthető magyarázat');
    expect(laymanToggle).toHaveTextContent('KI');
    await user.click(laymanToggle);
    expect(laymanToggle).toHaveTextContent('BE');
    await user.click(laymanToggle);
    expect(laymanToggle).toHaveTextContent('KI');
    await user.keyboard('{Escape}');

    // 2. Dismissible 3-step how-to guide (<ol> with 3 items)
    const howToGuide = screen.getByTestId('catalog-guide');
    expect(howToGuide).toHaveTextContent('Így használd a Szalont');
    const stepList = within(howToGuide).getByRole('list');
    expect(stepList.tagName).toBe('OL');
    expect(within(stepList).getAllByRole('listitem')).toHaveLength(3);
    expect(howToGuide).toHaveTextContent('Válassz egy művet');
    expect(howToGuide).toHaveTextContent('Hallgatás');
    expect(howToGuide).toHaveTextContent('Indítsd el a felvételt');
    expect(howToGuide).toHaveTextContent('Kövesd az élő elemzést');

    // 3. Portrait quick-filter has "Összes mű (74)" + 53 composer portrait buttons
    const quickFilter = screen.getByTestId('composer-quick-filter');
    const allBtn = within(quickFilter).getByTestId('composer-quick-filter-all');
    expect(allBtn).toHaveTextContent('Összes mű (74)');
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');

    const composerBtns = within(quickFilter).getAllByTestId(
      'composer-quick-filter-btn',
    );
    expect(composerBtns).toHaveLength(53);

    // Advanced filter bar is collapsed by default
    const filtersToggle = screen.getByTestId('catalog-filters-toggle-btn');
    expect(filtersToggle).toHaveAttribute('aria-expanded', 'false');
    expect(filtersToggle).toHaveAttribute(
      'aria-controls',
      'catalog-advanced-filters',
    );
    expect(
      screen.queryByTestId('catalog-search-input'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('catalog-quick-reset-btn'),
    ).not.toBeInTheDocument();

    // Clicking Liszt quick-filter ONLY filters (2 / 60 mű: Sonata in B minor + Totentanz) and does NOT open PlayerView
    const lisztBtn = composerBtns.find(
      (btn) => btn.getAttribute('data-composer-id') === 'liszt',
    );
    expect(lisztBtn).toBeDefined();
    expect(lisztBtn).toHaveTextContent('Liszt Ferenc');
    expect(within(lisztBtn!).getByRole('img')).toHaveAttribute(
      'src',
      expect.stringContaining('portraits/liszt.jpg'),
    );

    await user.click(lisztBtn!);
    expect(screen.queryByTestId('player-view')).not.toBeInTheDocument();
    expect(screen.getByTestId('catalog-view')).toBeInTheDocument();
    expect(lisztBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '2 / 74 mű',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(2);
    const lisztTitles = screen
      .getAllByTestId('work-card-title')
      .map((el) => el.textContent);
    expect(lisztTitles).toEqual(
      expect.arrayContaining([
        expect.stringContaining('h-moll zongoraszonáta, S. 178'),
        expect.stringContaining('S. 126'),
      ]),
    );
    expect(screen.getByTestId('catalog-active-filters-badge')).toHaveTextContent(
      '1 aktív szűrő',
    );
    expect(screen.getByTestId('catalog-quick-reset-btn')).toBeInTheDocument();

    // Clicking the active Liszt button again restores 66 / 66 mű
    await user.click(lisztBtn!);
    expect(lisztBtn).toHaveAttribute('aria-pressed', 'false');
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '74 / 74 mű',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(74);

    // Filter to Ravel (2 canonical works: mussorgsky-pictures + ravel-bolero)
    const ravelBtn = composerBtns.find(
      (btn) => btn.getAttribute('data-composer-id') === 'ravel',
    )!;
    expect(ravelBtn).toBeDefined();
    await user.click(ravelBtn);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '2 / 74 mű',
    );
    const ravelTitles = screen
      .getAllByTestId('work-card-title')
      .map((el) => el.textContent);
    expect(ravelTitles).toEqual(
      expect.arrayContaining([
        expect.stringContaining('Egy kiállítás képei'),
        expect.stringContaining('Boléro'),
      ]),
    );

    // Filter to Vivaldi (2 canonical works via coComposerIds: Vivaldi Four Seasons + Richter Recomposed)
    const vivaldiBtn = composerBtns.find(
      (btn) => btn.getAttribute('data-composer-id') === 'vivaldi',
    )!;
    expect(vivaldiBtn).toBeDefined();
    await user.click(vivaldiBtn);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '2 / 74 mű',
    );

    // Filter to Bach (5 canonical works: BWV 582 + BWV 248 + BWV 988 + BWV 243 + BWV 140), then restore via "Összes mű (66)"
    const bachBtn = composerBtns.find(
      (btn) => btn.getAttribute('data-composer-id') === 'bach',
    )!;
    await user.click(bachBtn);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '5 / 74 mű',
    );
    await user.click(allBtn);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '74 / 74 mű',
    );

    // Expand advanced filters via toggle button
    await user.click(filtersToggle);
    expect(filtersToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('catalog-search-input')).toBeInTheDocument();
    expect(screen.getByTestId('filter-composer')).toBeInTheDocument();

    // WorkCard primary CTA uses concise action-oriented wording
    const openBtns = screen.getAllByTestId('work-card-open-btn');
    expect(openBtns[0]).toHaveTextContent('Hallgatás');
  });

  it('Wave 9A: minden műkártya 16:9-es borítóképet jelenít meg helyi ./covers/*.jpg forrással, onError visszalépéssel és Sötét szalon alapértelmezett témával', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('app-shell')).toHaveAttribute(
      'data-theme',
      'dark-salon',
    );

    const expectedCovers: Record<string, string> = {
      'bach-bwv582': './covers/bach-bwv582.jpg',
      'beethoven-sym7': './covers/beethoven-sym7.jpg',
      'liszt-sonata-bminor': './covers/liszt-sonata-s178.jpg',
      'brahms-sym4': './covers/brahms-sym4.jpg',
      'mahler-sym5': './covers/mahler-sym5.jpg',
      'bartok-sz106': './covers/bartok-sz106.jpg',
      'puccini-tosca': './covers/puccini-tosca.jpg',
      'dubrovay-fellini': './covers/dubrovay-fellini.jpg',
      'vivaldi-four-seasons': './covers/vivaldi-four-seasons.jpg',
      'haydn-sym94': './covers/haydn-sym94.jpg',
      'bach-bwv248': './covers/bach-bwv248.jpg',
      'corelli-op6-8': './covers/corelli-op6-8.jpg',
      'stravinsky-sacre': './covers/stravinsky-sacre.jpg',
      'mussorgsky-pictures': './covers/mussorgsky-pictures.jpg',
      'bach-bwv988': './covers/bach-bwv988.jpg',
      'vaughan-williams-lark': './covers/vaughan-williams-lark.jpg',
      'mozart-ave-verum': './covers/mozart-ave-verum.jpg',
      'richter-recomposed': './covers/richter-recomposed.jpg',
      'handel-messiah-part1': './covers/handel-messiah-part1.jpg',
      'telemann-trumpet-d': './covers/telemann-trumpet-d.jpg',
      'telemann-hirten': './covers/telemann-hirten.jpg',
      'bach-bwv243': './covers/bach-bwv243.jpg',
      'bach-bwv140': './covers/bach-bwv140.jpg',
      'adam-o-holy-night': './covers/adam-o-holy-night.jpg',
    };

    for (const [workId, expectedSrc] of Object.entries(expectedCovers)) {
      const coverEl = screen.getByTestId(`work-cover-${workId}`);
      const img = within(coverEl).getByRole('img');
      expect(img).toHaveAttribute('src', expectedSrc);
      expect(img).toHaveAttribute('loading', 'lazy');
    }

    // Marking Bach as listened shows listened badge cleanly on the cover overlay
    const bachCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
    await user.click(
      within(bachCard).getByTestId('work-card-details-toggle'),
    );
    await user.click(
      within(screen.getByTestId('work-detail-modal')).getByTestId(
        'work-card-listened-toggle',
      ),
    );
    await user.click(screen.getByTestId('work-detail-modal-close'));
    expect(
      within(screen.getByTestId('work-cover-bach-bwv582')).getByTestId(
        'work-card-listened-badge',
      ),
    ).toHaveTextContent('Meghallgatva');

    // Image load error hides cover gracefully while preserving era & listened badges in card body
    const bachImg = within(
      screen.getByTestId('work-cover-bach-bwv582'),
    ).getByRole('img');
    fireEvent.error(bachImg);
    expect(
      screen.queryByTestId('work-cover-bach-bwv582'),
    ).not.toBeInTheDocument();
    expect(
      within(bachCard).getByTestId('work-card-listened-badge'),
    ).toHaveTextContent('Meghallgatva');
    expect(bachCard).toHaveTextContent('Barokk');
  });

  it('Wave 10-11: elrejthető 3 lépéses útmutató (WCAG Label-in-Name), egységes galéria műkártyák és középre igazított WorkDetailModal', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      const { unmount } = render(<App />);

      // 1. Guide is visible initially, restore button is absent, S21-02 Label-in-Name aria-label matches visible text
      expect(screen.getByTestId('catalog-guide')).toBeInTheDocument();
      expect(screen.getByTestId('guide-dismiss-btn')).toHaveAttribute(
        'aria-label',
        'Útmutató elrejtése',
      );
      expect(
        screen.queryByTestId('guide-restore-btn'),
      ).not.toBeInTheDocument();

      // Dismiss guide -> persists in localStorage and shows compact restore button
      await user.click(screen.getByTestId('guide-dismiss-btn'));
      expect(screen.queryByTestId('catalog-guide')).not.toBeInTheDocument();
      expect(screen.getByTestId('guide-restore-btn')).toHaveTextContent(
        'Segítség megjelenítése',
      );
      expect(
        window.localStorage.getItem('zenei-szalon:v1:guide-dismissed'),
      ).toBe('true');

      // Reload preserves dismissed guide state
      unmount();
      render(<App />);
      expect(screen.queryByTestId('catalog-guide')).not.toBeInTheDocument();
      expect(screen.getByTestId('guide-restore-btn')).toBeInTheDocument();

      // Restore guide in 1 click -> removes localStorage key
      await user.click(screen.getByTestId('guide-restore-btn'));
      expect(screen.getByTestId('catalog-guide')).toBeInTheDocument();
      expect(
        screen.queryByTestId('guide-restore-btn'),
      ).not.toBeInTheDocument();
      expect(
        window.localStorage.getItem('zenei-szalon:v1:guide-dismissed'),
      ).toBeNull();

      // 2. Uniform gallery WorkCard + centered editorial WorkDetailModal (no downward accordion!)
      const bachCard = screen
        .getAllByTestId('work-card')
        .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
      expect(
        within(bachCard).queryByTestId('work-card-details'),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId('work-detail-modal'),
      ).not.toBeInTheDocument();

      const detailsToggle = within(bachCard).getByTestId(
        'work-card-details-toggle',
      );
      expect(detailsToggle).toHaveAttribute('aria-haspopup', 'dialog');
      expect(detailsToggle).toHaveTextContent('Részletek');

      // Open WorkDetailModal -> moves focus to Close button and displays synopsis + facts + actions
      await user.click(detailsToggle);
      const modal = screen.getByTestId('work-detail-modal');
      expect(modal).toHaveAttribute('role', 'dialog');
      expect(modal).toHaveAttribute('aria-modal', 'true');
      expect(modal).toHaveTextContent('Zenetudományi szinopszis');
      expect(modal).toHaveTextContent('c-moll');
      expect(modal).toHaveTextContent('2 hitelesített felvétel');
      const closeBtn = within(modal).getByTestId('work-detail-modal-close');
      const listenedBtn = within(modal).getByTestId('work-card-listened-toggle');
      expect(closeBtn).toHaveFocus();

      // Focus trap: Shift+Tab wraps from Close to last button (listened toggle); Tab wraps back to Close
      await user.keyboard('{Shift>}{Tab}{/Shift}');
      expect(listenedBtn).toHaveFocus();
      await user.keyboard('{Tab}');
      expect(closeBtn).toHaveFocus();

      // Close via Escape -> returns focus to the exact Részletek button
      await user.keyboard('{Escape}');
      expect(screen.queryByTestId('work-detail-modal')).not.toBeInTheDocument();
      expect(detailsToggle).toHaveFocus();

      // Reopen and close via backdrop click -> returns focus to Részletek button
      await user.click(detailsToggle);
      expect(screen.getByTestId('work-detail-modal')).toBeInTheDocument();
      await user.click(screen.getByTestId('work-detail-backdrop'));
      expect(screen.queryByTestId('work-detail-modal')).not.toBeInTheDocument();
      expect(detailsToggle).toHaveFocus();

      // Reopen and launch Hallgatóterem directly via primary modal CTA
      await user.click(detailsToggle);
      await user.click(screen.getByTestId('work-detail-modal-open-btn'));
      expect(screen.queryByTestId('work-detail-modal')).not.toBeInTheDocument();
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'c-moll passacaglia és fúga, BWV 582',
      );

      // 3. Return to catalog, click the 16:9 artwork cover -> opens Hallgatóterem directly
      await user.click(screen.getByTestId('player-back-to-catalog-btn'));
      const mahlerCard = screen
        .getAllByTestId('work-card')
        .find((card) => card.getAttribute('data-work-id') === 'mahler-sym5')!;
      await user.click(
        within(mahlerCard).getByTestId('work-card-cover-btn'),
      );
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'V. (cisz-moll) szimfónia',
      );

      // Return to catalog and click the work title button -> opens Hallgatóterem directly
      await user.click(screen.getByTestId('player-back-to-catalog-btn'));
      const vivaldiCard = screen
        .getAllByTestId('work-card')
        .find(
          (card) => card.getAttribute('data-work-id') === 'vivaldi-four-seasons',
        )!;
      await user.click(
        within(vivaldiCard).getByTestId('work-card-title-btn'),
      );
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'A négy évszak',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });
});
