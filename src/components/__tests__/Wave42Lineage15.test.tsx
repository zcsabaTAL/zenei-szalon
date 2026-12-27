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
import { SHOSTAKOVICH_SYM5 } from '../../data/works/shostakovich-sym5';
import { getSectionSeekTargetSec } from '../../services/structureSync';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';
import {
  ConceptDiagram,
  getConceptDiagramId,
} from '../knowledge/ConceptDiagram';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 42 (v42): Hatáslánc #15 (A versenymű, a szólista születése és az individuum útja), 4 új versenymű, 15. SVG ábra és EU szerzői jogi védelem', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('igazolja a v42 katalógus- és dosszié-lefedettséget (70 mű, 49/49 portrés zeneszerző, 148 előadó, 157/157 dosszié, 15 aktív + 2 készülő hatáslánc)', () => {
    expect(SALON_WORKS).toHaveLength(70);
    expect(COMPOSERS).toHaveLength(49);
    expect(COMPOSERS.every((composer) => Boolean(composer.portrait))).toBe(
      true,
    );
    expect(PERFORMERS).toHaveLength(148);

    const allRecordings = SALON_WORKS.flatMap((work) => work.recordings);
    expect(allRecordings).toHaveLength(157);
    expect(Object.keys(RECORDING_DOSSIERS)).toHaveLength(157);

    expect(LINEAGE_THREADS).toHaveLength(15);
    expect(UPCOMING_LINEAGE_PREVIEWS).toHaveLength(2);
    expect(UPCOMING_LINEAGE_PREVIEWS.map((preview) => preview.id)).toEqual([
      'upcoming-symphonic-storytelling',
      'upcoming-night-nature-timbre',
    ]);

    const thread15 = getLineageThreadById('lineage-concerto-soloist');
    expect(thread15).toBeDefined();
    expect(thread15!.kicker).toBe('15. Szólista és individuum');
    expect(thread15!.eraSpan).toBe('1690 - 2026');
    expect(thread15!.steps).toHaveLength(10);
    expect(thread15!.comparisonTable).toHaveLength(10);
    expect(thread15!.scholarlyFootnotes).toHaveLength(4);
    expect(thread15!.relatedVideoIds).toEqual([
      'vid-hendrix-woodstock-anthem',
      'vid-santana-live-black-magic',
      'vid-prince-purple-rain-london',
      'vid-manuel-gardner-fernandes-age',
      'vid-mezerg-welcome-theremin',
    ]);
  });

  it('a #/hataslanc/lineage-concerto-soloist mélylink megjeleníti a 10 állomásos ívet, helyi tétel-lejátszót Mozart/Paganini/Dvořák/Rahmanyinov lépésein, az 5 kapcsolódó videót és az Előadás módot', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const user = userEvent.setup();
    window.location.hash = '#/hataslanc/lineage-concerto-soloist';
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const detail = await screen.findByTestId('lineage-thread-detail');
    expect(detail).toHaveAttribute(
      'data-thread-id',
      'lineage-concerto-soloist',
    );
    expect(detail).toHaveTextContent(
      'A versenymű, a szólista születése és az individuum útja',
    );

    const stepCards = within(detail).getAllByTestId('lineage-step-card');
    expect(stepCards).toHaveLength(10);

    // Verify inline LineageStepPlayer on all 4 new Wave 42 works
    const workStepChecks: ReadonlyArray<{
      readonly stepId: string;
      readonly workId: string;
      readonly sectionIndex: number;
    }> = [
      {
        stepId: 'cs-mozart-pc20',
        workId: 'mozart-piano-concerto-20',
        sectionIndex: 1,
      },
      {
        stepId: 'cs-paganini-cap24',
        workId: 'paganini-caprice-24',
        sectionIndex: 0,
      },
      {
        stepId: 'cs-dvorak-cello',
        workId: 'dvorak-cello-concerto',
        sectionIndex: 2,
      },
      {
        stepId: 'cs-rachmaninoff-pc2',
        workId: 'rachmaninoff-piano-concerto-2',
        sectionIndex: 1,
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

    // Verify 5 related videos (Hendrix, Santana, Prince, Manuel Gardner Fernandes, Mezerg)
    const relatedVideos = within(detail).getByTestId('lineage-related-videos');
    expect(
      within(relatedVideos).getAllByTestId('related-video-thumb-btn'),
    ).toHaveLength(5);

    // Launch Előadás mód cleanly
    await user.click(screen.getByTestId('lineage-presentation-open-btn'));
    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute(
      'data-thread-id',
      'lineage-concerto-soloist',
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

  it('a ConceptDiagram rendereli a 15. SVG ábrát (node-concerto-double-exposition-cadenza), a ComposersPillar pedig Paganini és Dvořák portréján megjeleníti a #15 hatáslánc gombot', async () => {
    expect(
      getConceptDiagramId('node-concerto-double-exposition-cadenza'),
    ).toBe('concerto-double-exposition');

    const { unmount } = render(
      <ConceptDiagram conceptId="node-concerto-double-exposition-cadenza" />,
    );
    const diagram = screen.getByTestId('concept-diagram');
    expect(diagram).toHaveAttribute(
      'data-diagram-id',
      'concerto-double-exposition',
    );
    expect(diagram).toHaveTextContent('KADENCIA');
    unmount();

    const user = userEvent.setup();
    window.location.hash = '#/zeneszerzo/paganini';
    render(<App playerControllerFactory={manualPlayerFactory} />);
    expect(
      await screen.findByTestId('composer-concerto-soloist-lineage-btn'),
    ).toBeInTheDocument();

    const dvorakBtn = screen
      .getAllByTestId('composer-card')
      .find((card) => card.getAttribute('data-composer-id') === 'dvorak')!;
    await user.click(dvorakBtn);
    const jumpBtn = screen.getByTestId('composer-concerto-soloist-lineage-btn');
    await user.click(jumpBtn);

    expect(screen.getByTestId('lineage-thread-detail')).toHaveAttribute(
      'data-thread-id',
      'lineage-concerto-soloist',
    );
  });

  it('betartja az EU 70 éves p.m.a. IMSLP szabályt (4 új v42 közkincs műhöz VAN IMSLP, a 8 védett szerzőhöz 0), és a Sosztakovics-szinopszisban helyes magyar idézőjel szerepel', () => {
    const newPublicDomainWorkIds = [
      'mozart-piano-concerto-20',
      'paganini-caprice-24',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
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
      'kodaly',
      'stravinsky',
      'vaughan-williams',
      'dubrovay',
      'max-richter',
    ]);
    for (const item of IMSLP_SCORE_ITEMS) {
      if (item.relatedComposerId) {
        expect(protectedComposerIds.has(item.relatedComposerId)).toBe(false);
      }
    }
    const protectedScoresInLibrary = LIBRARY_SOURCES.filter(
      (item) =>
        item.shelf === 'scores' &&
        item.relatedComposerId !== undefined &&
        protectedComposerIds.has(item.relatedComposerId),
    );
    expect(protectedScoresInLibrary).toHaveLength(0);

    // v41 cosmetic cleanup check on Shostakovich V
    expect(SHOSTAKOVICH_SYM5.synopsisMusicological).toContain(
      '„Tanúvallomás” („Testimony”)',
    );
    expect(SHOSTAKOVICH_SYM5.synopsisMusicological).not.toContain(
      '*Tanúvallomás*',
    );
  });
});
