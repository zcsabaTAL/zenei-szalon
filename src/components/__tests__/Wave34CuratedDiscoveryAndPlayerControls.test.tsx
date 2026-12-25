import { fireEvent, render, screen, within } from '@testing-library/react';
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
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 34 (v34): Kurátori főoldal és Hallgatóterem gyorsvezérlés', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('1. 7 korszakos gyors-sáv, rendezésválasztó és kurátori Esti Zenei Ösvények sáv a főoldalon', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Fresh guest has no unfinished playback -> resume card hidden
    expect(
      screen.queryByTestId('catalog-resume-card'),
    ).not.toBeInTheDocument();

    // 7-era ribbon shows All + 7 eras
    const eraRibbon = screen.getByTestId('era-quick-filter');
    expect(
      within(eraRibbon).getByTestId('era-quick-filter-all'),
    ).toHaveAttribute('data-active', 'true');
    const eraBtns = within(eraRibbon).getAllByTestId('era-quick-filter-btn');
    expect(eraBtns).toHaveLength(7);

    // Filter by Ókor (2 works)
    const okorBtn = eraBtns.find(
      (btn) => btn.getAttribute('data-era-id') === 'okor',
    )!;
    await user.click(okorBtn);
    expect(okorBtn).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '2 / 50 mű',
    );
    expect(screen.getAllByTestId('work-card')).toHaveLength(2);

    // Clicking active era toggles back to all 50 works
    await user.click(okorBtn);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent(
      '50 / 50 mű',
    );

    // Sort selector switches chronological -> duration-asc -> title
    const sortSelect = screen.getByTestId(
      'catalog-sort-select',
    ) as HTMLSelectElement;
    expect(sortSelect.value).toBe('chronological');
    expect(screen.getAllByTestId('work-card')[0]).toHaveAttribute(
      'data-work-id',
      'hurrian-hymn-h6',
    );

    await user.selectOptions(sortSelect, 'duration-desc');
    expect(screen.getAllByTestId('work-card')[0]).toHaveAttribute(
      'data-work-id',
      'bach-bwv988',
    );

    // Curated Lineage strip: 4 featured cards + All 11 button
    const lineageStrip = screen.getByTestId('catalog-lineage-strip');
    const lineageCards = within(lineageStrip).getAllByTestId(
      'catalog-lineage-card',
    );
    expect(lineageCards).toHaveLength(4);

    // Clicking Haláltánc & Carmina Burana opens KnowledgeGraphView directly on that lineage thread
    const macabreCard = lineageCards.find(
      (card) =>
        card.getAttribute('data-lineage-id') ===
        'lineage-macabre-goliard-revival',
    )!;
    await user.click(macabreCard);

    expect(
      await screen.findByTestId('knowledge-graph-view'),
    ).toBeInTheDocument();
    expect(screen.getByTestId('lineage-thread-detail')).toHaveTextContent(
      'Haláltánc',
    );
  }, 15000);

  it('2. Főoldali „Folytasd a hallgatást” kártya 1 kattintással pontos másodpercről folytatja a legutóbbi félbehagyott művet', async () => {
    const user = userEvent.setup();
    let seeded = createDefaultListenerState();
    seeded = savePlaybackPosition(seeded, {
      workId: 'beethoven-sym7',
      recordingId: 'beethoven-sym7-haitink',
      positionSec: 345,
      durationSec: 2340,
      updatedAtIso: '2026-12-25T11:45:00.000Z',
    });
    saveListenerState(seeded, window.localStorage);
    expect(window.localStorage.getItem(LISTENER_STORAGE_KEY)).not.toBeNull();

    render(<App playerControllerFactory={manualPlayerFactory} />);

    const resumeCard = screen.getByTestId('catalog-resume-card');
    expect(resumeCard).toHaveTextContent('VII. (A-dúr) szimfónia');
    expect(resumeCard).toHaveTextContent('05:45');

    await user.click(screen.getByTestId('catalog-resume-btn'));

    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '05:45',
    );
    const activeQuickAb = screen
      .getAllByTestId('player-quick-ab-btn')
      .find((btn) => btn.getAttribute('data-active') === 'true');
    expect(activeQuickAb).toHaveAttribute(
      'data-recording-id',
      'beethoven-sym7-haitink',
    );
  }, 15000);

  it('3. Hallgatóterem videó alatti -15/+15 mp gombok, billentyűparancsok, gyors A/B váltó és időbélyeges pillanat-megosztás', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open Beethoven Sym 7
    const beethovenCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'beethoven-sym7')!;
    await user.click(within(beethovenCard).getByTestId('work-card-open-btn'));

    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '00:00',
    );

    // -15s clamps safely at 00:00
    await user.click(screen.getByTestId('player-seek-back-15-btn'));
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '00:00',
    );

    // +15s twice -> 00:30, then keyboard 'l' -> 00:45, then keyboard 'j' -> 00:30
    await user.click(screen.getByTestId('player-seek-forward-15-btn'));
    await user.click(screen.getByTestId('player-seek-forward-15-btn'));
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '00:30',
    );

    fireEvent.keyDown(window, { key: 'l' });
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '00:45',
    );
    fireEvent.keyDown(window, { key: 'j' });
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      '00:30',
    );

    // Under-video moment share button reflects 00:30 and copies exact timestamp deeplink
    const momentShareBtn = screen.getByTestId('player-moment-share-btn');
    expect(momentShareBtn).toHaveTextContent('Pillanat megosztása (00:30)');
    await user.click(momentShareBtn);
    expect(writeTextMock).toHaveBeenCalledTimes(1);
    const copiedUrl = String(writeTextMock.mock.calls[0]?.[0] ?? '');
    expect(copiedUrl).toContain('#/mu/beethoven-sym7?');
    expect(copiedUrl).toContain('felvetel=beethoven-sym7-kleiber');
    expect(copiedUrl).toContain('t=30');

    // Under-video quick A/B switcher switches Kleiber (A) -> Haitink (B) without opening A/B tab!
    const quickAbBar = screen.getByTestId('player-quick-ab-bar');
    const quickAbBtns = within(quickAbBar).getAllByTestId('player-quick-ab-btn');
    expect(quickAbBtns).toHaveLength(3);
    expect(quickAbBtns[0]).toHaveAttribute('data-active', 'true');
    expect(quickAbBtns[1]).toHaveAttribute('data-active', 'false');

    await user.click(quickAbBtns[1]!);
    expect(quickAbBtns[1]).toHaveAttribute('data-active', 'true');
    expect(
      screen.getByTestId('player-quick-ab-sync-note'),
    ).toBeInTheDocument();
  }, 15000);
});
