import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import {
  CONCEPT_DIAGRAM_MAP,
  getConceptDiagramId,
} from '../knowledge/ConceptDiagram';
import { getWorkById } from '../../data/salonCatalog';
import { KNOWLEDGE_NODES } from '../../data/salonKnowledgeGraph';
import { SACRE_BRIDGE_TARGET } from '../../data/soundLabContent';
import {
  createDefaultListenerState,
  saveListenerState,
  toggleExclusiveFavoriteRecording,
} from '../../services/listenerStorage';
import {
  createManualOnlyPlayerController,
  type PlayerControllerFactory,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

describe('Wave 37 (v37): Vizuális gazdagítás, 14 SVG ábra, közvetlen linkes kedvenc előadás és Sacre karbantartás', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '#/');
  });

  it('V1: a főoldali 4 Esti Zenei Ösvény kártya 3 festményes vizuális triptichont jelenít meg', () => {
    render(<App playerControllerFactory={manualPlayerFactory} />);
    const lineageCards = screen.getAllByTestId('catalog-lineage-card');
    expect(lineageCards).toHaveLength(4);
    const triptychs = screen.getAllByTestId('catalog-lineage-triptych');
    expect(triptychs).toHaveLength(4);
    for (const triptych of triptychs) {
      expect(triptych.querySelectorAll('img')).toHaveLength(3);
    }
  });

  it('V2: mind a 24 videókártyán kattintható 16:9 YouTube előnézeti kép jelenik meg a Könyvtárban és a 12. hatásláncon', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Library -> Videótár
    await user.click(screen.getByTestId('nav-library'));
    expect(await screen.findByTestId('library-view')).toBeInTheDocument();
    await user.click(screen.getByTestId('library-shelf-filter-videos'));
    const libThumbs = screen.getAllByTestId('library-video-thumb-btn');
    expect(libThumbs).toHaveLength(24);
    expect(libThumbs[0]?.querySelector('img')).toHaveAttribute(
      'src',
      expect.stringMatching(/^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/hqdefault\.jpg$/),
    );
    // Clicking the thumbnail mounts the inline iframe
    await user.click(libThumbs[0]!);
    expect(screen.getByTestId('library-video-iframe')).toBeInTheDocument();

    // 12th Lineage -> RelatedVideosSection thumbnails
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-lineage'));
    const metalPill = screen
      .getAllByTestId('lineage-thread-pill')
      .find(
        (pill) =>
          pill.getAttribute('data-thread-id') ===
          'lineage-rhythm-percussive-strings',
      )!;
    await user.click(metalPill);
    const lineageVideos = screen.getByTestId('lineage-related-videos');
    const relThumbs = within(lineageVideos).getAllByTestId(
      'related-video-thumb-btn',
    );
    expect(relThumbs).toHaveLength(3);
    await user.click(relThumbs[0]!);
    expect(
      within(lineageVideos).getByTestId('related-video-iframe'),
    ).toBeInTheDocument();
  });

  it('V3: a Mini-lejátszó műborítót mutat, az 5. Hanglabor mind a 8 modulja pedig vizuális fejlécet kap', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    // Open a work in Player, then navigate to Sound Lab -> Mini-player appears with cover art
    const playButtons = screen.getAllByTestId('work-card-open-btn');
    await user.click(playButtons[0]!);
    await user.click(screen.getByTestId('nav-lab'));
    expect(await screen.findByTestId('sound-lab-view')).toBeInTheDocument();

    const miniDock = screen.getByTestId('mini-player-dock');
    expect(within(miniDock).getByTestId('mini-player-cover')).toBeInTheDocument();

    const labBanners = screen.getAllByTestId('lab-visual-banner');
    expect(labBanners).toHaveLength(8);
  });

  it('V4: a ConceptDiagram 17 egyedi SVG ábrát (köztük a Wave 37, Wave 42, Wave 43 és Wave 44 ábrákat) renderel, és minden kulcs létező KNOWLEDGE_NODES azonosító', async () => {
    const validNodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));
    for (const conceptId of Object.keys(CONCEPT_DIAGRAM_MAP)) {
      expect(validNodeIds.has(conceptId)).toBe(true);
    }
    const uniqueDiagrams = new Set(Object.values(CONCEPT_DIAGRAM_MAP));
    expect(uniqueDiagrams.size).toBe(17);
    expect(Object.keys(CONCEPT_DIAGRAM_MAP)).toHaveLength(44);
    expect(getConceptDiagramId('node-cuneiform-diatonic-tuning')).toBe(
      'ancient-diatonic-lyre',
    );
    expect(getConceptDiagramId('node-notre-dame-organum')).toBe(
      'notre-dame-organum-layers',
    );
    expect(getConceptDiagramId('node-baroque-ritornello-program-music')).toBe(
      'baroque-ritornello-map',
    );
    expect(getConceptDiagramId('node-clarino-baroque-trumpet-telemann')).toBe(
      'baroque-ritornello-map',
    );
    expect(getConceptDiagramId('node-chromaticism-enharmony-tritone')).toBe(
      'tritone-axis-symmetry',
    );
    expect(getConceptDiagramId('node-polyrhythm-ostinato-sacre')).toBe(
      'sacre-additive-rhythm',
    );
    expect(getConceptDiagramId('node-danse-macabre-dies-irae')).toBe(
      'dies-irae-lineage-motif',
    );

    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);
    await user.click(screen.getByTestId('nav-knowledge-graph'));
    await user.click(await screen.findByTestId('pillar-tab-concepts'));

    const sacreNodeCard = screen
      .getAllByTestId('concept-card')
      .find(
        (el) =>
          el.getAttribute('data-concept-id') === 'node-polyrhythm-ostinato-sacre',
      )!;
    await user.click(sacreNodeCard);
    expect(screen.getByTestId('concept-diagram')).toHaveAttribute(
      'data-diagram-id',
      'sacre-additive-rhythm',
    );
  });

  it('U1 (S51-02): közvetlen #/mu/<workId> link (?felvetel= nélkül) a mentett ★ kedvenc alapértelmezett előadást nyitja meg, de az explicit ?felvetel= felülírja', async () => {
    const goldberg = getWorkById('bach-bwv988')!;
    const baseState = createDefaultListenerState();
    const withFavorite = toggleExclusiveFavoriteRecording(
      baseState,
      'bach-bwv988-gould-1955',
      goldberg.recordings.map((r) => r.id),
    );
    saveListenerState(withFavorite);

    // 1. Direct hash WITHOUT ?felvetel= -> resolves favorite default (Glenn Gould 1955)
    window.history.replaceState(null, '', '#/mu/bach-bwv988');
    const { unmount } = render(
      <App playerControllerFactory={manualPlayerFactory} />,
    );
    const activeChip = await waitFor(() =>
      screen
        .getAllByTestId('player-quick-ab-btn')
        .find((btn) => btn.getAttribute('aria-pressed') === 'true'),
    );
    expect(activeChip).toHaveAttribute(
      'data-recording-id',
      'bach-bwv988-gould-1955',
    );
    unmount();

    // 2. Direct hash WITH explicit ?felvetel=bach-bwv988-schiff -> explicit param wins!
    window.history.replaceState(
      null,
      '',
      '#/mu/bach-bwv988?felvetel=bach-bwv988-schiff',
    );
    render(<App playerControllerFactory={manualPlayerFactory} />);
    const explicitChip = await waitFor(() =>
      screen
        .getAllByTestId('player-quick-ab-btn')
        .find((btn) => btn.getAttribute('aria-pressed') === 'true'),
    );
    expect(explicitChip).toHaveAttribute(
      'data-recording-id',
      'bach-bwv988-schiff',
    );
  });

  it('U2 (v37-v38): a Tavaszi áldozat A/B verziói (Măcelaru + Rattle BRSO) belső lejátszásúak, míg a szerzői C felvétel Csak YouTube-on jelvényt kap; az Alfonso X Cantigas mindkét verziója hibamentesen lejátszható', async () => {
    const sacre = getWorkById('stravinsky-sacre')!;
    expect(sacre.recordings).toHaveLength(3);
    expect(sacre.recordings[0]?.id).toBe('stravinsky-sacre-macelaru');
    expect(sacre.recordings[0]?.youtubeVideoId).toBe('5iP3jjNDb4o');
    expect(sacre.recordings[0]?.embedRestricted).toBe(false);
    expect(sacre.recordings[0]?.embedVerified).toBe(true);
    expect(sacre.recordings[1]?.id).toBe('stravinsky-sacre-rattle-brso');
    expect(sacre.recordings[1]?.youtubeVideoId).toBe('KKk8gr1chTc');
    expect(sacre.recordings[1]?.embedRestricted).toBe(false);
    expect(sacre.recordings[1]?.embedVerified).toBe(true);
    expect(sacre.recordings[2]?.id).toBe('stravinsky-sacre-stravinsky');
    expect(sacre.recordings[2]?.embedRestricted).toBe(true);
    expect(SACRE_BRIDGE_TARGET.recordingId).toBe('stravinsky-sacre-macelaru');
    expect(SACRE_BRIDGE_TARGET.seekSec).toBe(192);

    const cantigas = getWorkById('alfonso-cantigas')!;
    expect(cantigas.recordings).toHaveLength(2);
    expect(cantigas.recordings.every((r) => !r.embedRestricted)).toBe(true);

    // Verify clean "Csak YouTube-on" badge appears ONLY on restricted C recording, NOT on A/B
    const user = userEvent.setup();
    window.history.replaceState(null, '', '#/mu/stravinsky-sacre');
    render(<App playerControllerFactory={manualPlayerFactory} />);
    const ytBadges = await screen.findAllByTestId(
      'player-quick-ab-youtube-only-badge',
    );
    expect(ytBadges).toHaveLength(1);
    expect(ytBadges[0]).toHaveTextContent('Csak YouTube-on');

    await user.click(screen.getByTestId('player-tab-ab'));
    expect(screen.getAllByTestId('recording-youtube-only-badge')).toHaveLength(
      1,
    );
    expect(screen.getAllByTestId('recording-youtube-only-note')).toHaveLength(1);
  });
});
