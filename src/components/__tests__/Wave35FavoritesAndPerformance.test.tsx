import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import {
  buildCloudUserProfileDoc,
  mergeLocalAndCloudSalonData,
  parseCloudUserProfileDoc,
} from '../../cloud/cloudMerge';
import {
  LISTENER_STORAGE_KEY,
  createDefaultListenerState,
  saveListenerState,
  savePlaybackPosition,
  toggleExclusiveFavoriteRecording,
  toggleFavoriteWork,
} from '../../services/listenerStorage';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 35 (v35): Kedvencek, alapértelmezett kedvenc előadás, felhő-merge és Könyvtár lapozás', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('1. Kedvenc művek jelölése kártyán/modálban/lejátszóban és ★ Kedvencek (N) gyorsfül + üres állapot', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const favTabBtn = screen.getByTestId('favorites-quick-filter-btn');
    expect(favTabBtn).toHaveTextContent('Kedvencek');
    expect(favTabBtn).toHaveTextContent('(0)');

    // Clicking Kedvencek with 0 favorites shows friendly empty state
    await user.click(favTabBtn);
    expect(favTabBtn).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('catalog-empty-state')).toHaveTextContent(
      'Még nincs kedvencnek jelölt műved',
    );

    // Return to all works
    await user.click(screen.getByTestId('era-quick-filter-all'));
    expect(screen.getAllByTestId('work-card')).toHaveLength(50);

    // Star Beethoven Sym 7 and Bach BWV 582 directly on WorkCard
    const beethovenCard = screen
      .getAllByTestId('work-card')
      .find((c) => c.getAttribute('data-work-id') === 'beethoven-sym7')!;
    const bachCard = screen
      .getAllByTestId('work-card')
      .find((c) => c.getAttribute('data-work-id') === 'bach-bwv582')!;

    await user.click(
      within(beethovenCard).getByTestId('work-card-favorite-toggle'),
    );
    await user.click(within(bachCard).getByTestId('work-card-favorite-toggle'));
    expect(favTabBtn).toHaveTextContent('(2)');

    // Filter to Kedvencek -> exactly 2 cards
    await user.click(favTabBtn);
    const favCards = screen.getAllByTestId('work-card');
    expect(favCards).toHaveLength(2);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '2 / 50 mű',
    );

    // Open WorkDetailModal for Bach and unstar it -> drops to 1 favorite
    const favBachCard = favCards.find(
      (c) => c.getAttribute('data-work-id') === 'bach-bwv582',
    )!;
    await user.click(
      within(favBachCard).getByTestId('work-card-details-toggle'),
    );
    const modalFavBtn = screen.getByTestId('work-detail-favorite-toggle');
    expect(modalFavBtn).toHaveAttribute('aria-pressed', 'true');
    await user.click(modalFavBtn);
    expect(modalFavBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(screen.getByTestId('work-detail-modal-close'));

    expect(screen.getAllByTestId('work-card')).toHaveLength(1);
    expect(favTabBtn).toHaveTextContent('(1)');
  }, 15000);

  it('2. Művenként egyetlen kedvenc előadás beállítása alapértelmezettként (Quick A/B + A/B labor), megőrizve a Resume/deeplink prioritást', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open Beethoven Sym 7 -> default curator A is Kleiber
    const openBeethoven = async () => {
      const card = screen
        .getAllByTestId('work-card')
        .find((c) => c.getAttribute('data-work-id') === 'beethoven-sym7')!;
      await user.click(within(card).getByTestId('work-card-open-btn'));
    };

    await openBeethoven();
    let quickAbBtns = screen.getAllByTestId('player-quick-ab-btn');
    expect(quickAbBtns[0]).toHaveAttribute(
      'data-recording-id',
      'beethoven-sym7-kleiber',
    );
    expect(quickAbBtns[0]).toHaveAttribute('data-active', 'true');

    // Switch to Haitink (B) and mark it as favorite default right under the video
    await user.click(quickAbBtns[1]!);
    const setDefaultBtn = screen.getByTestId('player-quick-ab-set-default-btn');
    expect(setDefaultBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(setDefaultBtn);
    expect(setDefaultBtn).toHaveAttribute('aria-pressed', 'true');
    expect(setDefaultBtn).toHaveTextContent('Kedvenc alapértelmezett');

    // Open A/B tab and confirm Haitink has the default badge and switching default to C replaces B exclusively
    await user.click(screen.getByTestId('player-tab-ab'));
    const defaultToggles = screen.getAllByTestId('recording-default-toggle');
    expect(defaultToggles).toHaveLength(3);
    expect(defaultToggles[1]).toHaveAttribute('aria-pressed', 'true');
    await user.click(defaultToggles[2]!);
    expect(defaultToggles[1]).toHaveAttribute('aria-pressed', 'false');
    expect(defaultToggles[2]).toHaveAttribute('aria-pressed', 'true');

    // Switch back to Haitink (B) as default, leave to another work, then return to Beethoven -> opens on Haitink automatically!
    await user.click(defaultToggles[1]!);
    await user.click(screen.getByTestId('nav-catalog'));

    // Open Bach first so prevRecordingId belongs to Bach, not Beethoven
    const bachCard = screen
      .getAllByTestId('work-card')
      .find((c) => c.getAttribute('data-work-id') === 'bach-bwv582')!;
    await user.click(within(bachCard).getByTestId('work-card-open-btn'));
    expect(screen.getByTestId('player-view')).toHaveTextContent(
      'c-moll passacaglia és fúga',
    );

    // Return to Catalog and open Beethoven -> MUST open directly on user's default Haitink!
    await user.click(screen.getByTestId('nav-catalog'));
    await openBeethoven();
    quickAbBtns = screen.getAllByTestId('player-quick-ab-btn');
    expect(quickAbBtns[1]).toHaveAttribute(
      'data-recording-id',
      'beethoven-sym7-haitink',
    );
    expect(quickAbBtns[1]).toHaveAttribute('data-active', 'true');
    expect(quickAbBtns[1]).toHaveAttribute('data-favorite-default', 'true');

    // Verify player-work-favorite-toggle works too
    const playerFavBtn = screen.getByTestId('player-work-favorite-toggle');
    await user.click(playerFavBtn);
    expect(playerFavBtn).toHaveAttribute('aria-pressed', 'true');
  }, 15000);

  it('3. Resume kártya tiszteletben tartja a félbehagyott felvételt akkor is, ha másik verzió a kedvenc alapértelmezett', async () => {
    const user = userEvent.setup();
    let seeded = createDefaultListenerState();
    seeded = toggleExclusiveFavoriteRecording(
      seeded,
      'beethoven-sym7-haitink',
      [
        'beethoven-sym7-kleiber',
        'beethoven-sym7-haitink',
        'beethoven-sym7-orozco-estrada',
      ],
    );
    seeded = savePlaybackPosition(seeded, {
      workId: 'beethoven-sym7',
      recordingId: 'beethoven-sym7-kleiber',
      positionSec: 195,
      durationSec: 2317,
      updatedAtIso: '2026-12-25T12:20:00.000Z',
    });
    saveListenerState(seeded, window.localStorage);
    expect(window.localStorage.getItem(LISTENER_STORAGE_KEY)).not.toBeNull();

    render(<App playerControllerFactory={manualPlayerFactory} />);
    await user.click(screen.getByTestId('catalog-resume-btn'));

    const activeQuickAb = screen
      .getAllByTestId('player-quick-ab-btn')
      .find((btn) => btn.getAttribute('data-active') === 'true');
    expect(activeQuickAb).toHaveAttribute(
      'data-recording-id',
      'beethoven-sym7-kleiber',
    );
  }, 15000);

  it('4. Cloud merge szinkronizálja a favoriteWorkIds és favoriteRecordingIds mezőket és visszafelé kompatibilis a régi 10-kulcsos dokumentumokkal', () => {
    // Legacy 10-key cloud doc (without favoriteWorkIds / favoriteRecordingIds) parses cleanly
    const legacyParsed = parseCloudUserProfileDoc({
      version: 1,
      displayName: 'Édesapa',
      photoURL: null,
      theme: 'dark-salon',
      showLaymanLayer: false,
      listenedWorkIds: ['bach-bwv582'],
      listenedRecordingIds: ['bach-bwv582-smits'],
      playbackPositions: {},
      labCompletedExperiments: [],
      updatedAt: '2026-12-25T10:00:00.000Z',
    });
    expect(legacyParsed).not.toBeNull();
    expect(legacyParsed?.favoriteWorkIds).toEqual([]);
    expect(legacyParsed?.favoriteRecordingIds).toEqual([]);

    // v35 12-key doc round-trips & merges favorites losslessly
    let local = createDefaultListenerState();
    local = toggleFavoriteWork(local, 'bach-bwv582');
    local = toggleExclusiveFavoriteRecording(local, 'bach-bwv582-goode', [
      'bach-bwv582-smits',
      'bach-bwv582-goode',
    ]);

    const built = buildCloudUserProfileDoc(local, [], {
      displayName: 'Zoli',
      photoURL: null,
    });
    expect(built.favoriteWorkIds).toEqual(['bach-bwv582']);
    expect(built.favoriteRecordingIds).toEqual(['bach-bwv582-goode']);

    const cloudDoc = parseCloudUserProfileDoc({
      ...built,
      favoriteWorkIds: ['mahler-sym5'],
      favoriteRecordingIds: ['beethoven-sym7-haitink'],
    });
    const merged = mergeLocalAndCloudSalonData(local, [], cloudDoc);
    const mergedProfile = merged.nextState.profiles.find(
      (p) => p.id === merged.nextState.activeProfileId,
    )!;
    expect(mergedProfile.favoriteWorkIds).toEqual([
      'bach-bwv582',
      'mahler-sym5',
    ]);
    expect(mergedProfile.favoriteRecordingIds).toEqual([
      'beethoven-sym7-haitink',
      'bach-bwv582-goode',
    ]);
  });

  it('5. Könyvtár 24-es fokozatos betöltése, További 24 / Összes gomb és mélyhivatkozás automatikus kibontása', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-library'));
    const libraryView = await screen.findByTestId('library-view');
    expect(libraryView).toBeInTheDocument();

    // Total count is still 406, but only first 24 DOM cards rendered initially!
    expect(screen.getByTestId('library-results-count')).toHaveTextContent(
      '406 / 406 forrás',
    );
    expect(screen.getAllByTestId('library-card')).toHaveLength(24);
    expect(screen.getByTestId('library-pagination-bar')).toHaveTextContent(
      'Megjelenítve: 24 / 406 forrás',
    );

    // Load 24 more -> 48 cards
    await user.click(screen.getByTestId('library-load-more-btn'));
    expect(screen.getAllByTestId('library-card')).toHaveLength(48);

    // Show all -> all 406 cards, pagination bar disappears
    await user.click(screen.getByTestId('library-show-all-btn'));
    expect(screen.getAllByTestId('library-card')).toHaveLength(406);
    expect(
      screen.queryByTestId('library-pagination-bar'),
    ).not.toBeInTheDocument();
  }, 15000);
});
