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
  getLineageThreadById,
} from '../../data/lineageThreads';
import { RECORDING_DOSSIERS } from '../../data/recordingDossiers';
import {
  COMPOSERS,
  PERFORMERS,
  SALON_WORKS,
  getWorkById,
} from '../../data/salonCatalog';
import { getSectionSeekTargetSec } from '../../services/structureSync';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';
import {
  CONCEPT_DIAGRAM_MAP,
  ConceptDiagram,
  getConceptDiagramId,
} from '../knowledge/ConceptDiagram';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 43 (v43): Hatáslánc #16 (Szimfonikus mesemondás), 4 új mestermű, 16. SVG ábra és John Williams EU szerzői jogi védelem', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('igazolja a v43 katalógus-, dosszié- és hatáslánc-lefedettséget (74 mű, 53/53 portrés zeneszerző, 154 előadó, 165/165 dosszié, 16 aktív + 1 készülő hatáslánc)', () => {
    expect(SALON_WORKS).toHaveLength(74);
    expect(COMPOSERS).toHaveLength(53);
    expect(COMPOSERS.every((composer) => Boolean(composer.portrait))).toBe(
      true,
    );
    expect(PERFORMERS).toHaveLength(154);

    const allRecordings = SALON_WORKS.flatMap((work) => work.recordings);
    expect(allRecordings).toHaveLength(165);
    expect(Object.keys(RECORDING_DOSSIERS)).toHaveLength(165);

    expect(LINEAGE_THREADS).toHaveLength(16);
    expect(UPCOMING_LINEAGE_PREVIEWS).toHaveLength(1);
    expect(UPCOMING_LINEAGE_PREVIEWS.map((preview) => preview.id)).toEqual([
      'upcoming-night-nature-timbre',
    ]);

    const thread16 = getLineageThreadById('lineage-symphonic-storytelling');
    expect(thread16).toBeDefined();
    expect(thread16!.kicker).toBe(
      '16. Programzene, filmzene és interaktivitás',
    );
    expect(thread16!.eraSpan).toBe('1725 - 2026');
    expect(thread16!.steps).toHaveLength(10);
    expect(thread16!.comparisonTable).toHaveLength(10);
    expect(thread16!.scholarlyFootnotes).toHaveLength(4);
    expect(thread16!.relatedVideoIds).toEqual([
      'vid-morricone-once-upon-west',
      'vid-shore-lotr-suite',
      'vid-wintory-journey-live',
      'vid-zelda-orchestra-live',
      'vid-uematsu-ffvii-live',
    ]);
  });

  it('a #/hataslanc/lineage-symphonic-storytelling mélylink megjeleníti a 10 állomást, helyi tétel-lejátszót a 4 új v43 művön, az összehasonlító táblázatot, 4 forráskritikai jegyzetet, 5 videót és az Előadás módot', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const user = userEvent.setup();
    window.location.hash = '#/hataslanc/lineage-symphonic-storytelling';
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const detail = await screen.findByTestId('lineage-thread-detail');
    expect(detail).toHaveAttribute(
      'data-thread-id',
      'lineage-symphonic-storytelling',
    );
    expect(detail).toHaveTextContent(
      'Szimfonikus mesemondás: programzenétől a filmzenéig és az interaktív világokig',
    );

    const stepCards = within(detail).getAllByTestId('lineage-step-card');
    expect(stepCards).toHaveLength(10);

    // Verify inline LineageStepPlayer on all 4 new Wave 43 works
    const workStepChecks: ReadonlyArray<{
      readonly stepId: string;
      readonly workId: string;
      readonly sectionIndex: number;
    }> = [
      {
        stepId: 'ss-berlioz',
        workId: 'berlioz-symphonie-fantastique',
        sectionIndex: 3,
      },
      {
        stepId: 'ss-smetana',
        workId: 'smetana-moldau',
        sectionIndex: 4,
      },
      {
        stepId: 'ss-holst',
        workId: 'holst-planets',
        sectionIndex: 6,
      },
      {
        stepId: 'ss-hollywood-williams',
        workId: 'williams-star-wars-suite',
        sectionIndex: 2,
      },
    ];

    for (const check of workStepChecks) {
      const work = getWorkById(check.workId)!;
      const stepCard = stepCards.find(
        (card) => card.getAttribute('data-step-id') === check.stepId,
      )!;
      expect(stepCard).toBeDefined();

      const targetSection = work.formalSections[check.sectionIndex]!;
      const sectionBtn = within(stepCard)
        .getAllByTestId('lineage-section-play-btn')
        .find(
          (btn) => btn.getAttribute('data-section-id') === targetSection.id,
        )!;
      expect(sectionBtn).toBeDefined();
      await user.click(sectionBtn);

      const iframe = within(stepCard).getByTestId('lineage-inline-iframe');
      const expectedStart = Math.floor(
        getSectionSeekTargetSec(work.recordings[0]!, targetSection.id)!,
      );
      expect(iframe.getAttribute('src')).toContain(
        `https://www.youtube.com/embed/${work.recordings[0]!.youtubeVideoId}`,
      );
      if (expectedStart > 0) {
        expect(iframe.getAttribute('src')).toContain(`start=${expectedStart}`);
      }
    }

    // Verify 10-row comparison table, 4 scholarly footnotes, and 5 related videos
    const comparisonTable = within(detail).getByTestId(
      'lineage-comparison-table',
    );
    expect(comparisonTable.querySelectorAll('tbody tr')).toHaveLength(10);

    const footnotes = within(detail).getByTestId('lineage-scholarly-footnotes');
    expect(footnotes.querySelectorAll('li')).toHaveLength(4);

    const relatedVideos = within(detail).getByTestId('lineage-related-videos');
    expect(
      within(relatedVideos).getAllByTestId('related-video-thumb-btn'),
    ).toHaveLength(5);

    // Launch Előadás mód cleanly
    await user.click(screen.getByTestId('lineage-presentation-open-btn'));
    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute(
      'data-thread-id',
      'lineage-symphonic-storytelling',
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

  it('a ConceptDiagram rendereli a 16. SVG ábrát mindkét v43 fogalomhoz (ZERO hardcoded hex/rgb), a ComposersPillar pedig megjeleníti a #16 hatáslánc gombot Berlioz, Smetana, Holst és John Williams portréján', async () => {
    expect(new Set(Object.values(CONCEPT_DIAGRAM_MAP)).size).toBe(16);
    expect(Object.keys(CONCEPT_DIAGRAM_MAP)).toHaveLength(41);

    for (const conceptId of [
      'node-program-vs-absolute-music',
      'node-film-leitmotif-adaptive-scoring',
    ]) {
      expect(getConceptDiagramId(conceptId)).toBe(
        'program-music-leitmotif-arc',
      );
      const { container, unmount } = render(
        <ConceptDiagram conceptId={conceptId} />,
      );
      const diagram = screen.getByTestId('concept-diagram');
      expect(diagram).toHaveAttribute(
        'data-diagram-id',
        'program-music-leitmotif-arc',
      );
      expect(diagram).toHaveTextContent('1. PROGRAMZENE');
      expect(diagram).toHaveTextContent('2. SZIMFONIKUS FILMZENE');
      expect(diagram).toHaveTextContent('3. ADAPTÍV JÁTÉKZENE');
      const svgMarkup = container.querySelector('svg')!.outerHTML;
      expect(svgMarkup).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(svgMarkup).not.toMatch(/\brgba?\s*\(/i);
      unmount();
    }

    const user = userEvent.setup();
    window.location.hash = '#/zeneszerzo/berlioz';
    render(<App playerControllerFactory={manualPlayerFactory} />);
    expect(
      await screen.findByTestId('composer-storytelling-lineage-btn'),
    ).toBeInTheDocument();

    for (const composerId of ['smetana', 'holst', 'john-williams']) {
      const btn = screen
        .getAllByTestId('composer-card')
        .find((card) => card.getAttribute('data-composer-id') === composerId)!;
      await user.click(btn);
      expect(
        screen.getByTestId('composer-storytelling-lineage-btn'),
      ).toBeInTheDocument();
    }

    await user.click(screen.getByTestId('composer-storytelling-lineage-btn'));
    expect(screen.getByTestId('lineage-thread-detail')).toHaveAttribute(
      'data-thread-id',
      'lineage-symphonic-storytelling',
    );
  });

  it('szigorúan betartja az EU 70 éves p.m.a. IMSLP szabályt: John Williamshez 0 IMSLP link van, míg Berlioz, Smetana és Holst közkincs műveihez 1-1 hiteles IMSLP link tartozik', () => {
    const newPublicDomainWorkIds = [
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'holst-planets',
    ];
    for (const workId of newPublicDomainWorkIds) {
      const imslpLinks = getWorkExternalSources(workId).filter(
        (link) => link.kind === 'imslp',
      );
      expect(imslpLinks).toHaveLength(1);
      expect(imslpLinks[0]!.url).toMatch(/^https:\/\/imslp\.org\/wiki\//);
    }

    // Strict zero IMSLP for living composer John Williams
    expect(
      getWorkExternalSources('williams-star-wars-suite').some(
        (link) => link.kind === 'imslp',
      ),
    ).toBe(false);
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.relatedComposerId === 'john-williams' ||
          item.relatedWorkIds.includes('williams-star-wars-suite') ||
          item.id.includes('williams'),
      ),
    ).toBe(false);

    const protectedComposerIds = new Set([
      'carl-orff',
      'shostakovich',
      'hans-zimmer',
      'john-williams',
      'kodaly',
      'stravinsky',
      'vaughan-williams',
      'dubrovay',
      'max-richter',
    ]);
    const protectedScoresInLibrary = LIBRARY_SOURCES.filter(
      (item) =>
        item.shelf === 'scores' &&
        item.relatedComposerId !== undefined &&
        protectedComposerIds.has(item.relatedComposerId),
    );
    expect(protectedScoresInLibrary).toHaveLength(0);
  });
});
