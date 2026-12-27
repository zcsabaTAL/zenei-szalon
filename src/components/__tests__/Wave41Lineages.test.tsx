import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  IMSLP_SCORE_ITEMS,
  LIBRARY_SOURCES,
  getWorkExternalSources,
} from '../../data/librarySources';
import {
  LINEAGE_THREADS,
  UPCOMING_LINEAGE_PREVIEWS,
} from '../../data/lineageThreads';
import { getWorkById } from '../../data/salonCatalog';
import { getSectionSeekTargetSec } from '../../services/structureSync';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 41: Hatáslánc #13 (Az opera 300 éve), #14 (Sors, szabadság és történelem), Hamarosan kártyák és Sosztakovics EU szerzői jogi védelem', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('megjeleníti a #13 és #14 hatásláncot, tételszinten lejátssza Beethoven IX. és Sosztakovics V. szimfóniáját, és hiba nélkül indítja az Előadás módot', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-lineage'));

    expect(screen.getAllByTestId('lineage-thread-pill')).toHaveLength(
      LINEAGE_THREADS.length,
    );

    // 1. Switch to #13: Az opera 300 éve
    const operaPill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') === 'lineage-opera-300-years',
      );
    expect(operaPill).toBeDefined();
    await user.click(operaPill!);

    const operaDetail = screen.getByTestId('lineage-thread-detail');
    expect(operaDetail).toHaveAttribute(
      'data-thread-id',
      'lineage-opera-300-years',
    );
    expect(operaDetail).toHaveTextContent(
      'Az opera 300 éve: a firenzei udvartól a bel cantón át a verizmóig',
    );
    expect(within(operaDetail).getAllByTestId('lineage-step-card')).toHaveLength(
      8,
    );
    const operaTable = within(operaDetail).getByTestId(
      'lineage-comparison-table',
    );
    expect(
      operaTable.querySelectorAll('table.lineage-comparison-table tbody tr'),
    ).toHaveLength(8);

    // 2. Switch to #14: A Sors, a szabadság és a történelem szimfóniái
    const fatePill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') ===
          'lineage-fate-freedom-history',
      );
    expect(fatePill).toBeDefined();
    await user.click(fatePill!);

    const fateDetail = screen.getByTestId('lineage-thread-detail');
    expect(fateDetail).toHaveAttribute(
      'data-thread-id',
      'lineage-fate-freedom-history',
    );
    expect(fateDetail).toHaveTextContent(
      'A Sors, a szabadság és a történelem szimfóniái: sötétségtől a fényig és a 20. századi kérdőjelig',
    );
    expect(within(fateDetail).getAllByTestId('lineage-step-card')).toHaveLength(
      6,
    );

    // 3. Inline 4-movement playback on Beethoven IX (step ffh-beethoven-sym9)
    const beethoven9 = getWorkById('beethoven-sym9')!;
    const beethovenStepCard = within(fateDetail)
      .getAllByTestId('lineage-step-card')
      .find(
        (card) => card.getAttribute('data-step-id') === 'ffh-beethoven-sym9',
      )!;
    expect(beethovenStepCard).toBeDefined();
    const beethovenSectionBtns = within(beethovenStepCard).getAllByTestId(
      'lineage-section-play-btn',
    );
    expect(beethovenSectionBtns).toHaveLength(4);

    // Click 4th movement (Örömóda)
    const beethovenMvt4 = beethoven9.formalSections[3]!;
    const beethovenMvt4Btn = beethovenSectionBtns.find(
      (btn) => btn.getAttribute('data-section-id') === beethovenMvt4.id,
    )!;
    await user.click(beethovenMvt4Btn);

    const beethovenIframe = within(beethovenStepCard).getByTestId(
      'lineage-inline-iframe',
    );
    const expectedBeethovenStart = Math.floor(
      getSectionSeekTargetSec(beethoven9.recordings[0]!, beethovenMvt4.id)!,
    );
    expect(beethovenIframe.getAttribute('src')).toContain(
      `https://www.youtube.com/embed/${beethoven9.recordings[0]!.youtubeVideoId}`,
    );
    expect(beethovenIframe.getAttribute('src')).toContain(
      `start=${expectedBeethovenStart}`,
    );

    // 4. Inline 4-movement playback on Shostakovich V (step ffh-shostakovich-sym5)
    const shost5 = getWorkById('shostakovich-sym5')!;
    const shostStepCard = within(fateDetail)
      .getAllByTestId('lineage-step-card')
      .find(
        (card) => card.getAttribute('data-step-id') === 'ffh-shostakovich-sym5',
      )!;
    expect(shostStepCard).toBeDefined();
    const shostSectionBtns = within(shostStepCard).getAllByTestId(
      'lineage-section-play-btn',
    );
    expect(shostSectionBtns).toHaveLength(4);

    // Click 3rd movement (Largo)
    const shostMvt3 = shost5.formalSections[2]!;
    const shostMvt3Btn = shostSectionBtns.find(
      (btn) => btn.getAttribute('data-section-id') === shostMvt3.id,
    )!;
    await user.click(shostMvt3Btn);

    const shostIframe = within(shostStepCard).getByTestId(
      'lineage-inline-iframe',
    );
    const expectedShostStart = Math.floor(
      getSectionSeekTargetSec(shost5.recordings[0]!, shostMvt3.id)!,
    );
    expect(shostIframe.getAttribute('src')).toContain(
      `https://www.youtube.com/embed/${shost5.recordings[0]!.youtubeVideoId}`,
    );
    expect(shostIframe.getAttribute('src')).toContain(
      `start=${expectedShostStart}`,
    );

    // 5. Launch Előadás mód on #14 and navigate cleanly with 0 console errors
    await user.click(screen.getByTestId('lineage-presentation-open-btn'));
    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute(
      'data-thread-id',
      'lineage-fate-freedom-history',
    );
    expect(overlay).toHaveAttribute('data-slide-number', '1');
    await user.click(screen.getByTestId('lineage-presentation-start-btn'));
    expect(overlay).toHaveAttribute('data-slide-number', '2');
    await user.keyboard('{Escape}');
    expect(
      screen.queryByTestId('lineage-presentation-overlay'),
    ).not.toBeInTheDocument();

    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });

  it('megjeleníti a 3 „Hamarosan” készülő hatáslánc kártyát, és meglévő mű gombra kattintva megnyitja a Hallgatótermet', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-lineage'));

    const upcomingSection = screen.getByTestId('upcoming-lineage-previews');
    expect(upcomingSection).toHaveTextContent(
      'Készülőben lévő hatásláncok (Hamarosan)',
    );
    const cards = within(upcomingSection).getAllByTestId(
      'upcoming-lineage-card',
    );
    expect(cards).toHaveLength(UPCOMING_LINEAGE_PREVIEWS.length);
    expect(cards).toHaveLength(3);

    expect(cards[0]).toHaveAttribute(
      'data-upcoming-id',
      'upcoming-concerto-soloist',
    );
    expect(cards[0]).toHaveTextContent('A versenymű és a szólista születése');
    expect(cards[0]).toHaveTextContent('Hamarosan');

    expect(cards[1]).toHaveAttribute(
      'data-upcoming-id',
      'upcoming-symphonic-storytelling',
    );
    expect(cards[2]).toHaveAttribute(
      'data-upcoming-id',
      'upcoming-night-nature-timbre',
    );

    // Click an existing work pill ("vivaldi-four-seasons") to jump directly to Hallgatóterem
    const vivaldiBtn = within(cards[0]!)
      .getAllByTestId('upcoming-lineage-work-btn')
      .find(
        (btn) => btn.getAttribute('data-work-id') === 'vivaldi-four-seasons',
      );
    expect(vivaldiBtn).toBeDefined();
    await user.click(vivaldiBtn!);

    const playerView = screen.getByTestId('player-view');
    expect(playerView).toHaveAttribute('data-visible', 'true');
    expect(playerView).toHaveTextContent('A négy évszak');
  });

  it('szigorúan betartja az EU 70 éves szerzői jogi szabályt: Sosztakovicshoz 0 IMSLP bejegyzés van, az 5 közkincs v41 műnek viszont van hiteles IMSLP linkje', () => {
    const shostImslpInLibrary = LIBRARY_SOURCES.filter(
      (item) =>
        item.shelf === 'scores' &&
        (item.relatedComposerId === 'shostakovich' ||
          item.relatedWorkIds.includes('shostakovich-sym5') ||
          item.id.includes('shostakovich')),
    );
    expect(shostImslpInLibrary).toHaveLength(0);
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.relatedComposerId === 'shostakovich' ||
          item.relatedWorkIds.includes('shostakovich-sym5'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('shostakovich-sym5').some(
        (link) => link.kind === 'imslp',
      ),
    ).toBe(false);

    const publicDomainV41Works: ReadonlyArray<{
      readonly workId: string;
      readonly expectedUrl: string;
    }> = [
      {
        workId: 'purcell-dido-lament',
        expectedUrl:
          'https://imslp.org/wiki/Dido_and_Aeneas,_Z.626_(Purcell,_Henry)',
      },
      {
        workId: 'rossini-barber-overture',
        expectedUrl:
          'https://imslp.org/wiki/Il_barbiere_di_Siviglia_(Rossini,_Gioacchino)',
      },
      {
        workId: 'bizet-carmen-overture-habanera',
        expectedUrl: 'https://imslp.org/wiki/Carmen_(Bizet,_Georges)',
      },
      {
        workId: 'beethoven-sym9',
        expectedUrl:
          'https://imslp.org/wiki/Symphony_No.9,_Op.125_(Beethoven,_Ludwig_van)',
      },
      {
        workId: 'verdi-nabucco-va-pensiero',
        expectedUrl: 'https://imslp.org/wiki/Nabucco_(Verdi,_Giuseppe)',
      },
    ];

    for (const entry of publicDomainV41Works) {
      const imslpLinks = getWorkExternalSources(entry.workId).filter(
        (link) => link.kind === 'imslp',
      );
      expect(imslpLinks).toHaveLength(1);
      expect(imslpLinks[0]!.url).toBe(entry.expectedUrl);
    }
  });
});
