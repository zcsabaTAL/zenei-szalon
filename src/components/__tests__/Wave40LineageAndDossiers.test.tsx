import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import {
  RECORDING_DOSSIER_KIND_LABELS,
  getRecordingDossier,
} from '../../data/recordingDossiers';
import { getWorkById } from '../../data/salonCatalog';
import { getSectionSeekTargetSec } from '../../services/structureSync';
import {
  createManualOnlyPlayerController,
  createYoutubePlayerController,
  type PlayerControllerFactory,
  type YTNamespace,
  type YTPlayerConfig,
  type YTPlayerInstance,
} from '../../services/youtubePlayerAdapter';
import { formatTime } from '../../utils/formatTime';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

interface SpyYtPlayer extends YTPlayerInstance {
  currentTimeSec: number;
  playerState: number;
  pauseCalls: number;
  emitReady: () => void;
  emitStateChange: (state: number) => void;
}

function createSpyYoutubeFactory() {
  const players: SpyYtPlayer[] = [];

  const yt: YTNamespace = {
    Player: class {
      constructor(_element: HTMLElement | string, config: YTPlayerConfig) {
        const startSec =
          typeof config.playerVars?.start === 'number'
            ? config.playerVars.start
            : 0;
        const player: SpyYtPlayer = {
          currentTimeSec: startSec,
          playerState: 5,
          pauseCalls: 0,
          playVideo() {
            player.playerState = 1;
          },
          pauseVideo() {
            player.pauseCalls += 1;
            player.playerState = 2;
          },
          seekTo(seconds: number) {
            player.currentTimeSec = seconds;
          },
          getCurrentTime() {
            return player.currentTimeSec;
          },
          getDuration() {
            return 900;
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

  return { factory, players };
}

async function openWorkFromCatalog(
  user: ReturnType<typeof userEvent.setup>,
  workId: string,
) {
  const card = screen
    .getAllByTestId('work-card')
    .find((element) => element.getAttribute('data-work-id') === workId);
  expect(card).toBeDefined();
  await user.click(within(card!).getByTestId('work-card-open-btn'));
  expect(screen.getByTestId('player-view')).toBeInTheDocument();
}

describe('Wave 40: Hallgatóterem Előadás-dosszié és Hatáslánc beépített tétel-lejátszó', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '';
    delete document.documentElement.dataset.theme;
  });

  it('a Hallgatóterem Formai térkép fülén és az A/B laborban is megjeleníti az Előadás-dossziét, és a másik felvétel dosszié-gombja nem vált felvételt', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await openWorkFromCatalog(user, 'bach-bwv582');

    const smitsDossier = getRecordingDossier('bach-bwv582-smits');
    const goodeDossier = getRecordingDossier('bach-bwv582-goode');
    expect(smitsDossier).toBeDefined();
    expect(goodeDossier).toBeDefined();

    // 1. Main structure tab: active-recording-dossier-card starts collapsed and expands on 1 click
    const activeCard = screen.getByTestId('active-recording-dossier-card');
    expect(activeCard).toHaveAttribute('data-recording-id', 'bach-bwv582-smits');
    const activeToggle = within(activeCard).getByTestId(
      'active-recording-dossier-toggle',
    );
    expect(activeToggle).toHaveAttribute('aria-expanded', 'false');
    expect(activeToggle).toHaveTextContent(
      'Az aktuális előadás háttere és fogadtatása',
    );
    expect(activeToggle).toHaveTextContent(
      RECORDING_DOSSIER_KIND_LABELS[smitsDossier!.recordingKind],
    );
    expect(activeToggle).toHaveTextContent(smitsDossier!.sourceLabel);
    expect(
      within(activeCard).queryByTestId('active-recording-dossier-body'),
    ).not.toBeInTheDocument();

    await user.click(activeToggle);
    expect(activeToggle).toHaveAttribute('aria-expanded', 'true');
    const activeBody = within(activeCard).getByTestId(
      'active-recording-dossier-body',
    );
    expect(activeBody).toHaveTextContent(smitsDossier!.occasionAndContext);
    expect(activeBody).toHaveTextContent(smitsDossier!.receptionAndImpact);
    expect(activeBody).toHaveTextContent(smitsDossier!.listeningSpotlight);

    // 2. Switch to A/B tab (InterpretationLab)
    await user.click(screen.getByTestId('player-tab-ab'));

    const recordingCards = screen.getAllByTestId('recording-option');
    const smitsCard = recordingCards.find(
      (card) => card.getAttribute('data-recording-id') === 'bach-bwv582-smits',
    );
    const goodeCard = recordingCards.find(
      (card) => card.getAttribute('data-recording-id') === 'bach-bwv582-goode',
    );
    expect(smitsCard).toBeDefined();
    expect(goodeCard).toBeDefined();
    expect(smitsCard).toHaveAttribute('data-active', 'true');
    expect(goodeCard).toHaveAttribute('data-active', 'false');

    // Active recording dossier is expanded by default
    const smitsDossierBox = within(smitsCard!).getByTestId(
      'recording-dossier-box',
    );
    const smitsToggle = within(smitsDossierBox).getByTestId(
      'recording-dossier-toggle',
    );
    expect(smitsToggle).toHaveAttribute('aria-expanded', 'true');
    expect(smitsDossierBox).toHaveTextContent(smitsDossier!.occasionAndContext);
    expect(smitsDossierBox).toHaveTextContent(smitsDossier!.receptionAndImpact);
    expect(smitsDossierBox).toHaveTextContent(smitsDossier!.listeningSpotlight);

    // Non-active recording dossier starts collapsed
    const goodeDossierBox = within(goodeCard!).getByTestId(
      'recording-dossier-box',
    );
    const goodeToggle = within(goodeDossierBox).getByTestId(
      'recording-dossier-toggle',
    );
    expect(goodeToggle).toHaveAttribute('aria-expanded', 'false');
    expect(
      within(goodeDossierBox).queryByTestId('recording-dossier-body'),
    ).not.toBeInTheDocument();

    // Toggling non-active recording dossier expands it side-by-side WITHOUT switching recordings
    await user.click(goodeToggle);
    expect(goodeToggle).toHaveAttribute('aria-expanded', 'true');
    expect(goodeDossierBox).toHaveTextContent(goodeDossier!.occasionAndContext);
    expect(goodeDossierBox).toHaveTextContent(goodeDossier!.receptionAndImpact);
    expect(goodeDossierBox).toHaveTextContent(goodeDossier!.listeningSpotlight);
    expect(smitsToggle).toHaveAttribute('aria-expanded', 'true');
    expect(smitsCard).toHaveAttribute('data-active', 'true');
    expect(goodeCard).toHaveAttribute('data-active', 'false');
  });

  it('a Hatáslánc lépésein tételszinten indít inline YouTube lejátszót, szünetelteti a háttérzenét, A/B váltáskor megtartja a szakaszt, egyidejűleg csak egy lépés aktív és pontos időponttal nyitja a Hallgatótermet', async () => {
    const user = userEvent.setup();
    const spyYt = createSpyYoutubeFactory();
    render(<App playerControllerFactory={spyYt.factory} />);

    // Open a work in PlayerView first so background playback exists
    await openWorkFromCatalog(user, 'bach-bwv582');
    await vi.waitFor(() => {
      expect(spyYt.players.length).toBeGreaterThanOrEqual(1);
    });
    const bgPlayer = spyYt.players[0]!;
    act(() => {
      bgPlayer.emitStateChange(1);
    });
    const pauseCallsBefore = bgPlayer.pauseCalls;

    // Navigate to KnowledgeGraph -> Lineage pillar
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-lineage'));

    const lisztWork = getWorkById('liszt-sonata-bminor');
    expect(lisztWork).toBeDefined();
    const targetSection = lisztWork!.formalSections[1]!;
    expect(targetSection).toBeDefined();

    const firstRec = lisztWork!.recordings[0]!;
    const secondRec = lisztWork!.recordings[1]!;
    const thirdRec = lisztWork!.recordings[2]!;
    const firstRecStartSec = getSectionSeekTargetSec(firstRec, targetSection.id)!;
    const secondRecStartSec = getSectionSeekTargetSec(
      secondRec,
      targetSection.id,
    )!;
    const thirdRecStartSec = getSectionSeekTargetSec(thirdRec, targetSection.id)!;
    expect(firstRecStartSec).toBeGreaterThan(0);
    expect(secondRecStartSec).toBeGreaterThan(0);

    // Find step 1 card (mp-liszt-arrau)
    const step1Card = screen
      .getAllByTestId('lineage-step-card')
      .find((card) => card.getAttribute('data-step-id') === 'mp-liszt-arrau');
    expect(step1Card).toBeDefined();

    // Click the 2nd formal section button directly
    const step1SectionBtn = within(step1Card!)
      .getAllByTestId('lineage-section-play-btn')
      .find(
        (btn) => btn.getAttribute('data-section-id') === targetSection.id,
      );
    expect(step1SectionBtn).toBeDefined();
    await user.click(step1SectionBtn!);

    // Background player was paused automatically
    expect(bgPlayer.pauseCalls).toBeGreaterThan(pauseCallsBefore);

    // Inline iframe renders with exact start=<sec>&autoplay=1 URL
    const iframe = within(step1Card!).getByTestId('lineage-inline-iframe');
    const iframeSrc = iframe.getAttribute('src') ?? '';
    expect(iframeSrc).toContain(
      `https://www.youtube.com/embed/${firstRec.youtubeVideoId}`,
    );
    expect(iframeSrc).toContain(`start=${Math.floor(firstRecStartSec)}`);
    expect(iframeSrc).toContain('autoplay=1');
    expect(iframe).toHaveAttribute(
      'referrerpolicy',
      'strict-origin-when-cross-origin',
    );

    // Inline recording dossier renders for the active recording
    const firstDossier = getRecordingDossier(firstRec.id)!;
    const inlineDossier = within(step1Card!).getByTestId(
      'lineage-inline-dossier',
    );
    expect(inlineDossier).toHaveAttribute('data-recording-id', firstRec.id);
    expect(inlineDossier).toHaveTextContent(firstDossier.occasionAndContext);
    expect(inlineDossier).toHaveTextContent(firstDossier.receptionAndImpact);
    expect(inlineDossier).toHaveTextContent(firstDossier.listeningSpotlight);

    // Switch to B recording -> preserves selected section and recalculates startSec
    const bRecBtn = within(step1Card!)
      .getAllByTestId('lineage-inline-recording-btn')
      .find((btn) => btn.getAttribute('data-recording-id') === secondRec.id);
    expect(bRecBtn).toBeDefined();
    await user.click(bRecBtn!);

    expect(step1SectionBtn).toHaveAttribute('data-active', 'true');
    const updatedIframe = within(step1Card!).getByTestId(
      'lineage-inline-iframe',
    );
    const updatedSrc = updatedIframe.getAttribute('src') ?? '';
    expect(updatedSrc).toContain(
      `https://www.youtube.com/embed/${secondRec.youtubeVideoId}`,
    );
    expect(updatedSrc).toContain(`start=${Math.floor(secondRecStartSec)}`);
    expect(updatedSrc).toContain('autoplay=1');

    const secondDossier = getRecordingDossier(secondRec.id)!;
    expect(
      within(step1Card!).getByTestId('lineage-inline-dossier'),
    ).toHaveTextContent(secondDossier.occasionAndContext);

    // Long section list (> 8 sections, Goldberg Variations in mp-bach-modern-piano) shows 6 initially + expand toggle
    const goldbergCard = screen
      .getAllByTestId('lineage-step-card')
      .find(
        (card) => card.getAttribute('data-step-id') === 'mp-bach-modern-piano',
      );
    expect(goldbergCard).toBeDefined();
    expect(
      within(goldbergCard!).getAllByTestId('lineage-section-play-btn'),
    ).toHaveLength(6);
    const expandBtn = within(goldbergCard!).getByTestId(
      'lineage-sections-expand-btn',
    );
    expect(expandBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(expandBtn);
    expect(expandBtn).toHaveAttribute('aria-expanded', 'true');
    const goldbergWork = getWorkById('bach-bwv988')!;
    expect(
      within(goldbergCard!).getAllByTestId('lineage-section-play-btn'),
    ).toHaveLength(goldbergWork.formalSections.length);

    // Opening a second step closes the first step's inline player (single-active rule)
    const step2Card = screen
      .getAllByTestId('lineage-step-card')
      .find((card) => card.getAttribute('data-step-id') === 'mp-kodaly-solti');
    expect(step2Card).toBeDefined();
    await user.click(
      within(step2Card!).getByTestId('lineage-inline-play-btn'),
    );
    expect(
      within(step1Card!).queryByTestId('lineage-inline-iframe'),
    ).not.toBeInTheDocument();
    expect(screen.getAllByTestId('lineage-inline-iframe')).toHaveLength(1);
    expect(
      within(step2Card!).getByTestId('lineage-inline-iframe'),
    ).toBeInTheDocument();

    // Re-open step 1 on targetSection with 3rd recording (Arrau), then click Teljes Hallgatóterem
    await user.click(step1SectionBtn!);
    const cRecBtn = within(step1Card!)
      .getAllByTestId('lineage-inline-recording-btn')
      .find((btn) => btn.getAttribute('data-recording-id') === thirdRec.id);
    expect(cRecBtn).toBeDefined();
    await user.click(cRecBtn!);

    await user.click(
      within(step1Card!).getByTestId('lineage-inline-open-player-btn'),
    );

    const playerView = screen.getByTestId('player-view');
    expect(playerView).toHaveAttribute('data-visible', 'true');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'h-moll zongoraszonáta',
    );
    expect(screen.getByTestId('player-current-time')).toHaveTextContent(
      formatTime(Math.floor(thirdRecStartSec), { padMinutes: true }),
    );

    await user.click(screen.getByTestId('player-tab-ab'));
    const arrauOption = screen
      .getAllByTestId('recording-option')
      .find((opt) => opt.getAttribute('data-recording-id') === thirdRec.id);
    expect(arrauOption).toHaveAttribute('data-active', 'true');
  });

  it('a Hatáslánc Lapozható Előadás mód megnyílik, gombokkal és billentyűzettel lapozható, dián belül játszik le tételt, továbblép a következő hatásláncra és a Teljes Hallgatóterem -> Vissza pontosan ugyanarra a diára tér vissza', async () => {
    const user = userEvent.setup();
    const spyYt = createSpyYoutubeFactory();
    render(<App playerControllerFactory={spyYt.factory} />);

    // Open KnowledgeGraph -> Lineage pillar
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-lineage'));

    // Open Előadás mód via primary trigger button
    const openPresentationBtn = screen.getByTestId(
      'lineage-presentation-open-btn',
    );
    await user.click(openPresentationBtn);

    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute('role', 'dialog');
    expect(overlay).toHaveAttribute('aria-modal', 'true');
    expect(overlay).toHaveAttribute('data-slide-number', '1');
    expect(overlay).toHaveAttribute('data-slide-kind', 'title');
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-master-pupil?eloadas=1',
    );

    // Start presentation -> advances to slide 2 (first step: Liszt -> Arrau)
    await user.click(screen.getByTestId('lineage-presentation-start-btn'));
    expect(overlay).toHaveAttribute('data-slide-number', '2');
    expect(overlay).toHaveAttribute('data-slide-kind', 'step');
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-master-pupil?eloadas=1&dia=2',
    );

    // Play a movement inline inside the step slide
    const lisztWork = getWorkById('liszt-sonata-bminor')!;
    const secondSection = lisztWork.formalSections[1]!;
    const slideSectionBtn = within(overlay)
      .getAllByTestId('lineage-section-play-btn')
      .find(
        (btn) => btn.getAttribute('data-section-id') === secondSection.id,
      );
    expect(slideSectionBtn).toBeDefined();
    await user.click(slideSectionBtn!);

    expect(
      within(overlay).getByTestId('lineage-inline-iframe'),
    ).toBeInTheDocument();
    expect(
      within(overlay).getByTestId('lineage-inline-dossier'),
    ).toBeInTheDocument();

    // Keyboard ArrowRight advances to slide 3 and closes previous slide's inline player cleanly
    await user.keyboard('{ArrowRight}');
    expect(overlay).toHaveAttribute('data-slide-number', '3');
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-master-pupil?eloadas=1&dia=3',
    );
    expect(
      within(overlay).queryByTestId('lineage-inline-iframe'),
    ).not.toBeInTheDocument();

    // Keyboard ArrowLeft returns to slide 2
    await user.keyboard('{ArrowLeft}');
    expect(overlay).toHaveAttribute('data-slide-number', '2');

    // Open Teljes Hallgatóterem from slide 2 inline player -> Vissza returns to EXACT slide 2!
    const slide2SectionBtn = within(overlay)
      .getAllByTestId('lineage-section-play-btn')
      .find(
        (btn) => btn.getAttribute('data-section-id') === secondSection.id,
      );
    await user.click(slide2SectionBtn!);
    await user.click(
      within(overlay).getByTestId('lineage-inline-open-player-btn'),
    );

    expect(screen.getByTestId('player-view')).toHaveAttribute(
      'data-visible',
      'true',
    );
    const backBtn = screen.getByTestId('player-back-to-catalog-btn');
    expect(backBtn).toHaveTextContent('Vissza a Hatáslánc előadáshoz');
    await user.click(backBtn);

    const returnedOverlay = await screen.findByTestId(
      'lineage-presentation-overlay',
    );
    expect(returnedOverlay).toHaveAttribute('data-slide-number', '2');
    expect(returnedOverlay).toHaveAttribute(
      'data-thread-id',
      'lineage-master-pupil',
    );
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-master-pupil?eloadas=1&dia=2',
    );

    // Jump to last (summary) slide via End key -> verify nextThread CTA jumps to slide 1 of thread 2
    await user.keyboard('{End}');
    expect(returnedOverlay).toHaveAttribute('data-slide-kind', 'summary');
    const nextThreadBtn = within(returnedOverlay).getByTestId(
      'lineage-presentation-next-thread-btn',
    );
    expect(nextThreadBtn).toHaveAttribute(
      'data-next-thread-id',
      'lineage-variation-passacaglia',
    );
    await user.click(nextThreadBtn);

    expect(returnedOverlay).toHaveAttribute(
      'data-thread-id',
      'lineage-variation-passacaglia',
    );
    expect(returnedOverlay).toHaveAttribute('data-slide-number', '1');
    expect(returnedOverlay).toHaveAttribute('data-slide-kind', 'title');
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-variation-passacaglia?eloadas=1',
    );

    // Escape closes overlay cleanly
    await user.keyboard('{Escape}');
    expect(
      screen.queryByTestId('lineage-presentation-overlay'),
    ).not.toBeInTheDocument();
    expect(window.location.hash).toBe(
      '#/hataslanc/lineage-variation-passacaglia',
    );
  });

  it('a #/hataslanc/<id>?eloadas=1&dia=3 mélylink közvetlenül a 3. dián nyitja meg az Előadás módot', async () => {
    window.location.hash = '#/hataslanc/lineage-master-pupil?eloadas=1&dia=3';
    render(<App playerControllerFactory={manualPlayerFactory} />);

    const overlay = await screen.findByTestId('lineage-presentation-overlay');
    expect(overlay).toHaveAttribute('data-thread-id', 'lineage-master-pupil');
    expect(overlay).toHaveAttribute('data-slide-number', '3');
    expect(overlay).toHaveAttribute('data-slide-kind', 'step');
  });
});
