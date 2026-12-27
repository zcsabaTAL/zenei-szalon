import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  IMSLP_SCORE_ITEMS,
  LIBRARY_SOURCES,
  VIDEO_LIBRARY_ITEMS,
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

describe('Wave 44 (v44): Hatáslánc #17 (Éjszaka, természet és hangszín-költészet), 7 új mestermű, 17. SVG ábra és 17/17 befejezett gyűjtemény', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('igazolja a v44 katalógus-, dosszié-, videó-, könyvtári- és hatáslánc-lefedettséget (81 mű, 57/57 portrés zeneszerző, 166 előadó, 179/179 dosszié, 17 aktív + 0 készülő hatáslánc, 635 forrás, 68 IMSLP)', () => {
    expect(SALON_WORKS).toHaveLength(81);
    expect(COMPOSERS).toHaveLength(57);
    expect(COMPOSERS.every((composer) => Boolean(composer.portrait))).toBe(
      true,
    );
    expect(PERFORMERS).toHaveLength(166);

    const allRecordings = SALON_WORKS.flatMap((work) => work.recordings);
    expect(allRecordings).toHaveLength(179);
    expect(Object.keys(RECORDING_DOSSIERS)).toHaveLength(179);

    expect(LINEAGE_THREADS).toHaveLength(17);
    expect(UPCOMING_LINEAGE_PREVIEWS).toHaveLength(0);

    expect(VIDEO_LIBRARY_ITEMS).toHaveLength(30);
    expect(IMSLP_SCORE_ITEMS).toHaveLength(68);
    expect(LIBRARY_SOURCES).toHaveLength(635);

    const thread17 = getLineageThreadById('lineage-night-nature-timbre');
    expect(thread17).toBeDefined();
    expect(thread17!.kicker).toBe('17. Éjszaka, természet és hangszín');
    expect(thread17!.eraSpan).toBe('1717 - 2026');
    expect(thread17!.steps).toHaveLength(12);
    expect(thread17!.comparisonTable).toHaveLength(12);
    expect(thread17!.scholarlyFootnotes).toHaveLength(4);
    expect(thread17!.relatedVideoIds).toEqual([
      'vid-eno-ambient-interview',
      'vid-richter-tiny-desk',
      'vid-hisaishi-mononoke-vienna',
      'vid-c418-minecraft-sweden-live',
      'vid-schafer-listen-soundscape',
      'vid-messiaen-catalogue-oiseaux',
    ]);
  });

  it('a #/hataslanc/lineage-night-nature-timbre mélylink megjeleníti a 12 állomást, helyi tétel-lejátszót a 7 új v44 és meglévő művön, a 12 soros táblázatot, 4 jegyzetet, 6 videót, Előadás módot, és a készülő sáv nincs a DOM-ban', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const user = userEvent.setup();
    window.location.hash = '#/hataslanc/lineage-night-nature-timbre';
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const detail = await screen.findByTestId('lineage-thread-detail');
    expect(detail).toHaveAttribute(
      'data-thread-id',
      'lineage-night-nature-timbre',
    );
    expect(detail).toHaveTextContent(
      'Éjszaka, természet és hangszín-költészet: a temzei bárkától az impresszionista tengerig és a 21. századi csendig',
    );

    expect(
      screen.queryByTestId('upcoming-lineage-previews'),
    ).not.toBeInTheDocument();

    const stepCards = within(detail).getAllByTestId('lineage-step-card');
    expect(stepCards).toHaveLength(12);

    // Verify inline LineageStepPlayer on all 7 new Wave 44 works + existing works
    const workStepChecks: ReadonlyArray<{
      readonly stepId: string;
      readonly workId: string;
      readonly sectionIndex: number;
    }> = [
      {
        stepId: 'nn-handel-water',
        workId: 'handel-water-music',
        sectionIndex: 0,
      },
      {
        stepId: 'nn-mozart-eine-kleine',
        workId: 'mozart-eine-kleine',
        sectionIndex: 1,
      },
      {
        stepId: 'nn-schubert-erlkonig',
        workId: 'schubert-erlkonig',
        sectionIndex: 0,
      },
      {
        stepId: 'nn-schubert-winterreise',
        workId: 'schubert-winterreise',
        sectionIndex: 5,
      },
      {
        stepId: 'nn-chopin-nocturnes',
        workId: 'chopin-nocturnes-op9',
        sectionIndex: 1,
      },
      {
        stepId: 'nn-dvorak-sym9',
        workId: 'dvorak-sym9',
        sectionIndex: 1,
      },
      {
        stepId: 'nn-satie-gymnopedies',
        workId: 'satie-gymnopedies',
        sectionIndex: 0,
      },
      {
        stepId: 'nn-debussy-clair-de-lune',
        workId: 'debussy-suite-bergamasque',
        sectionIndex: 2,
      },
      {
        stepId: 'nn-debussy-la-mer',
        workId: 'debussy-la-mer',
        sectionIndex: 2,
      },
      {
        stepId: 'nn-vaughan-williams-lark',
        workId: 'vaughan-williams-lark',
        sectionIndex: 0,
      },
      {
        stepId: 'nn-bartok-night-music',
        workId: 'bartok-sz106',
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

    // Verify 12-row comparison table, 4 scholarly footnotes, and 6 related videos
    const comparisonTable = within(detail).getByTestId(
      'lineage-comparison-table',
    );
    expect(comparisonTable.querySelectorAll('tbody tr')).toHaveLength(12);

    const footnotes = within(detail).getByTestId('lineage-scholarly-footnotes');
    expect(footnotes.querySelectorAll('li')).toHaveLength(4);

    const relatedVideos = within(detail).getByTestId('lineage-related-videos');
    expect(
      within(relatedVideos).getAllByTestId('related-video-thumb-btn'),
    ).toHaveLength(6);

    // Launch Előadás mód cleanly
    await user.click(screen.getByTestId('lineage-presentation-open-btn'));
    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute(
      'data-thread-id',
      'lineage-night-nature-timbre',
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

  it('a ConceptDiagram rendereli a 17. SVG ábrát mindhárom v44 fogalomhoz (ZERO hardcoded hex/rgb), a ComposersPillar pedig megjeleníti a #17 hatáslánc gombot Schubert, Chopin, Satie, Debussy és Vaughan Williams portréján', async () => {
    expect(new Set(Object.values(CONCEPT_DIAGRAM_MAP)).size).toBe(17);
    expect(Object.keys(CONCEPT_DIAGRAM_MAP)).toHaveLength(44);

    for (const conceptId of [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
      'node-basel-1936-night-music',
    ]) {
      expect(getConceptDiagramId(conceptId)).toBe(
        'timbre-harmony-night-spectrum',
      );
      const { container, unmount } = render(
        <ConceptDiagram conceptId={conceptId} />,
      );
      const diagram = screen.getByTestId('concept-diagram');
      expect(diagram).toHaveAttribute(
        'data-diagram-id',
        'timbre-harmony-night-spectrum',
      );
      const svgMarkup = container.querySelector('svg')!.outerHTML;
      expect(svgMarkup).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(svgMarkup).not.toMatch(/\brgba?\s*\(/i);
      unmount();
    }

    const user = userEvent.setup();
    window.location.hash = '#/zeneszerzo/schubert';
    render(<App playerControllerFactory={manualPlayerFactory} />);
    expect(
      await screen.findByTestId('composer-night-nature-lineage-btn'),
    ).toBeInTheDocument();

    for (const composerId of [
      'chopin',
      'satie',
      'debussy',
      'vaughan-williams',
    ]) {
      const btn = screen
        .getAllByTestId('composer-card')
        .find((card) => card.getAttribute('data-composer-id') === composerId)!;
      await user.click(btn);
      expect(
        screen.getByTestId('composer-night-nature-lineage-btn'),
      ).toBeInTheDocument();
    }

    await user.click(screen.getByTestId('composer-night-nature-lineage-btn'));
    expect(screen.getByTestId('lineage-thread-detail')).toHaveAttribute(
      'data-thread-id',
      'lineage-night-nature-timbre',
    );
  });

  it('szigorúan betartja az EU 70 éves p.m.a. IMSLP szabályt: mind a 7 új közkincs műhöz tartozik IMSLP link, míg a védett szerzőkhöz és a 12. állomás modern alkotóihoz szigorúan 0 IMSLP tétel van', () => {
    const newPublicDomainWorkIds = [
      'schubert-erlkonig',
      'schubert-winterreise',
      'chopin-nocturnes-op9',
      'dvorak-sym9',
      'satie-gymnopedies',
      'debussy-suite-bergamasque',
      'debussy-la-mer',
    ];
    for (const workId of newPublicDomainWorkIds) {
      const imslpLinks = getWorkExternalSources(workId).filter(
        (link) => link.kind === 'imslp',
      );
      expect(imslpLinks).toHaveLength(1);
      expect(imslpLinks[0]!.url).toMatch(/^https:\/\/imslp\.org\/wiki\//);
    }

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

    const modernStep12Keywords = [
      'messiaen',
      'eno',
      'hisaishi',
      'c418',
      'schafer',
    ];
    for (const kw of modernStep12Keywords) {
      expect(
        IMSLP_SCORE_ITEMS.some(
          (item) =>
            item.id.toLowerCase().includes(kw) ||
            item.title.toLowerCase().includes(kw) ||
            (item.relatedComposerId?.toLowerCase().includes(kw) ?? false),
        ),
      ).toBe(false);
    }
  });
});
