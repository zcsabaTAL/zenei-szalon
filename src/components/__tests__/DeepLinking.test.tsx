import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  createDefaultListenerState,
  saveListenerState,
  savePlaybackPosition,
} from '../../services/listenerStorage';
import {
  createYoutubePlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

function createDeterministicPlayerFactory(): PlayerControllerFactory {
  return () =>
    createYoutubePlayerController({
      forceFallbackReason: 'manual-only',
      pollIntervalMs: 100,
    });
}

describe('Wave 19: Hash-alapú mélyhivatkozások (#/...), előzmények és 1 kattintásos Link másolása', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    );
    document.title = 'Zenei Szalon';
  });

  it('a #/mu/richter-recomposed?felvetel=richter-hope-2012&t=583 link közvetlenül 09:43-nál nyitja Max Richtert, felülírva a korábbi localStorage pozíciót', async () => {
    // Seed a different saved playback position (120s) in localStorage before loading the deeplink
    const seededState = savePlaybackPosition(createDefaultListenerState(), {
      workId: 'richter-recomposed',
      recordingId: 'richter-hope-2012',
      positionSec: 120,
      durationSec: 2640,
      updatedAtIso: '2026-12-23T10:00:00.000Z',
    });
    saveListenerState(seededState, window.localStorage);

    window.history.replaceState(
      null,
      '',
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583',
    );

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    const playerView = screen.getByTestId('player-view');
    expect(playerView).toHaveAttribute('data-visible', 'true');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Recomposed by Max Richter: Vivaldi - A négy évszak',
    );

    // Must open at 09:43 (583s -> Nyár: Summer 1), overriding saved 120s and hiding resume banner
    await waitFor(() => {
      expect(screen.getByTestId('player-share-link-btn')).toHaveTextContent(
        'Link másolása (09:43)',
      );
    });
    expect(screen.queryByTestId('resume-playback-banner')).not.toBeInTheDocument();
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'Nyár: Summer 1',
    );
    expect(document.title).toBe(
      'Recomposed: Vivaldi - A négy évszak - Max Richter | Zenei Szalon',
    );
  });

  it('a #/eloado/kirill-petrenko link közvetlenül Kirill Petrenko portréját nyitja meg és frissíti a document.title-t', async () => {
    window.history.replaceState(null, '', '#/eloado/kirill-petrenko');

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();
    const detailPanel = screen.getByTestId('performer-detail-panel');
    expect(detailPanel).toHaveTextContent('Kirill Petrenko');
    expect(screen.getByTestId('performer-share-link-btn')).toBeInTheDocument();
    expect(document.title).toBe('Kirill Petrenko | Zenei Szalon');
  });

  it('a #/konyvtar?polc=mek link közvetlenül a MEK OSZK polcot nyitja meg, és S30-01: a kiemelt tétel (tetel=) is belekerül a másolt Könyvtár linkbe', async () => {
    window.history.replaceState(
      null,
      '',
      '#/konyvtar?polc=mek&tetel=mek-kodaly-galanta',
    );

    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('library-shelf-filter-mek')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('library-results-count')).toHaveTextContent(
      '60 / 468 forrás',
    );
    const shareBtn = screen.getByTestId('library-share-link-btn');
    expect(shareBtn).toBeInTheDocument();
    await user.click(shareBtn);
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(writeText.mock.calls[0]?.[0]).toContain(
      '#/konyvtar?polc=mek&tetel=mek-kodaly-galanta',
    );
    expect(document.title).toBe('Könyvtár | Zenei Szalon');
  });

  it('Wave 26: a #/konyvtar?polc=portals&tetel=portal-oszk-hangtar link közvetlenül a 7. polcot (Adatbázisok és szakportálok) nyitja meg', async () => {
    window.history.replaceState(
      null,
      '',
      '#/konyvtar?polc=portals&tetel=portal-oszk-hangtar',
    );

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    expect(screen.getByTestId('library-shelf-filter-portals')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('library-results-count')).toHaveTextContent(
      '12 / 468 forrás',
    );
    expect(document.title).toBe('Adatbázisok és szakportálok | Zenei Szalon');
    const activeCard = screen
      .getAllByTestId('library-card')
      .find(
        (card) => card.getAttribute('data-library-id') === 'portal-oszk-hangtar',
      );
    expect(activeCard).toHaveAttribute('data-active', 'true');
  });

  it('a #/hanglabor link megnyitja az 5. Hanglabort, és ZERO megosztás / link másolás gomb található benne', async () => {
    window.history.replaceState(null, '', '#/hanglabor');

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    const labView = await screen.findByTestId('sound-lab-view');
    expect(labView).toBeInTheDocument();
    expect(document.title).toBe('Hanglabor | Zenei Szalon');
    expect(within(labView).queryByText(/Link másolása/i)).not.toBeInTheDocument();
    expect(
      within(labView).queryByTestId(/share-link-btn/i),
    ).not.toBeInTheDocument();
  });

  it('hashchange eseményre simán vált nézetet anélkül, hogy leállítaná vagy unmountolná a háttérben futó Hallgatótermet', async () => {
    window.history.replaceState(
      null,
      '',
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583&ful=forrasok',
    );

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    const playerViewBefore = screen.getByTestId('player-view');
    expect(playerViewBefore).toHaveAttribute('data-visible', 'true');
    // ?ful=forrasok opened the Kézirat és források tab with the clickable DG YouTube album link (S29-01)
    expect(screen.getByTestId('player-tabpanel-sources')).toBeInTheDocument();
    const dgLink = screen.getByTestId('player-external-source-archive');
    expect(dgLink).toHaveAttribute(
      'href',
      'https://www.youtube.com/playlist?list=OLAK5uy_nlVsyX0dWJn0qJiTWyyxgw7nu_Z7AjeYU',
    );
    expect(dgLink).toHaveTextContent('Hivatalos DG YouTube-album (18 tétel)');

    // Navigate via browser hashchange to Performers -> PlayerView stays mounted in background!
    act(() => {
      window.history.replaceState(null, '', '#/eloado/kirill-petrenko');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('performer-detail-panel')).toHaveTextContent(
        'Kirill Petrenko',
      );
    });
    const playerViewAfter = screen.getByTestId('player-view');
    expect(playerViewAfter).toBe(playerViewBefore);
    expect(playerViewAfter).toHaveAttribute('data-visible', 'false');
    expect(screen.getByTestId('mini-player-dock')).toBeInTheDocument();
  });

  it('a Hallgatóterem Link másolása gombja a pontos időbélyeges abszolút hash URL-t másolja a vágólapra és Link másolva! visszajelzést mutat', async () => {
    window.history.replaceState(
      null,
      '',
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583',
    );

    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);
    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    const shareBtn = await screen.findByTestId('player-share-link-btn');
    await waitFor(() => {
      expect(shareBtn).toHaveTextContent('Link másolása (09:43)');
    });

    await user.click(shareBtn);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    const copiedUrl = writeText.mock.calls[0]?.[0] as string;
    expect(copiedUrl).toContain(
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583',
    );
    expect(copiedUrl).toMatch(/^https?:\/\//);
    expect(shareBtn).toHaveTextContent('Link másolva!');
    expect(shareBtn).toHaveAttribute('data-copied', 'true');
  });

  it('a #/hataslanc/lineage-hungarian-arc link közvetlenül az 5. pillér adott hatásláncát nyitja meg, frissíti a document.title-t és másolható linket ad', async () => {
    window.history.replaceState(
      null,
      '',
      '#/hataslanc/lineage-hungarian-arc',
    );

    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, 'writeText')
      .mockResolvedValue(undefined);

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-lineage')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const detail = screen.getByTestId('lineage-thread-detail');
    expect(detail).toHaveAttribute('data-thread-id', 'lineage-hungarian-arc');
    expect(detail).toHaveTextContent(
      'A magyar zenetörténeti ív és a Zeneakadémia öröksége',
    );
    expect(document.title).toBe(
      'A magyar zenetörténeti ív és a Zeneakadémia öröksége | Zenei Szalon',
    );

    const timeline = screen.getByTestId('composer-chronology-timeline');
    const kodalyChip = within(timeline)
      .getAllByTestId('chronology-composer-chip')
      .find((chip) => chip.getAttribute('data-composer-id') === 'kodaly');
    expect(kodalyChip).toHaveAttribute('data-in-active-thread', 'true');

    const shareBtn = screen.getByTestId('lineage-share-link-btn');
    await user.click(shareBtn);
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
    });
    expect(writeText.mock.calls[0]?.[0]).toContain(
      '#/hataslanc/lineage-hungarian-arc',
    );
  });

  it('a #/hataslanc/lineage-bach-modern-legacy link közvetlenül a 6. Bach hatásláncot nyitja meg az összehasonlító táblázattal és forráskritikai jegyzetekkel', () => {
    window.history.replaceState(
      null,
      '',
      '#/hataslanc/lineage-bach-modern-legacy',
    );

    render(<App playerControllerFactory={createDeterministicPlayerFactory()} />);

    expect(screen.getByTestId('knowledge-graph-view')).toBeInTheDocument();
    expect(screen.getByTestId('pillar-tab-lineage')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const detail = screen.getByTestId('lineage-thread-detail');
    expect(detail).toHaveAttribute(
      'data-thread-id',
      'lineage-bach-modern-legacy',
    );
    expect(detail).toHaveTextContent(
      'Bach szerkezeti öröksége: a barokk ellenponttól a jazzig, a rockig és az elektronikáig',
    );
    expect(document.title).toBe(
      'Bach szerkezeti öröksége: a barokk ellenponttól a jazzig, a rockig és az elektronikáig | Zenei Szalon',
    );

    const comparisonBlock = screen.getByTestId('lineage-comparison-table');
    expect(
      comparisonBlock.querySelectorAll('table.lineage-comparison-table tbody tr'),
    ).toHaveLength(10);
    expect(comparisonBlock).toHaveTextContent('The Beatles');
    expect(comparisonBlock).toHaveTextContent('Switched-On Bach');

    const footnotesBox = screen.getByTestId('lineage-scholarly-footnotes');
    expect(
      footnotesBox.querySelectorAll('ul.lineage-footnotes-list li'),
    ).toHaveLength(3);

    const timeline = screen.getByTestId('composer-chronology-timeline');
    const bachChip = within(timeline)
      .getAllByTestId('chronology-composer-chip')
      .find((chip) => chip.getAttribute('data-composer-id') === 'bach');
    expect(bachChip).toHaveAttribute('data-in-active-thread', 'true');
  });
});
