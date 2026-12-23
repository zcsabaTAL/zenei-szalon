import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import { LAB_PROGRESS_STORAGE_KEY } from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import {
  createManualOnlyPlayerController,
  createYoutubePlayerController,
  type PlayerControllerFactory,
  type YTNamespace,
  type YTPlayerConfig,
  type YTPlayerInstance,
} from '../../services/youtubePlayerAdapter';

const manualPlayerFactory: PlayerControllerFactory = (options) =>
  createManualOnlyPlayerController(options);

function createMockYoutubeFactory() {
  const players: Array<
    YTPlayerInstance & {
      currentTimeSec: number;
      playerState: number;
      emitStateChange: (state: number) => void;
    }
  > = [];

  const yt: YTNamespace = {
    Player: class {
      constructor(_element: HTMLElement | string, config: YTPlayerConfig) {
        const player = {
          currentTimeSec: 0,
          playerState: 5,
          playVideo() {
            player.playerState = 1;
          },
          pauseVideo() {
            player.playerState = 2;
          },
          seekTo(seconds: number) {
            player.currentTimeSec = seconds;
          },
          getCurrentTime() {
            return player.currentTimeSec;
          },
          getDuration() {
            return 761;
          },
          getPlayerState() {
            return player.playerState;
          },
          destroy() {
            // No-op in mock
          },
          emitStateChange(state: number) {
            player.playerState = state;
            config.events?.onStateChange?.({ target: player, data: state });
          },
        };
        players.push(player);
        queueMicrotask(() => {
          config.events?.onReady?.({ target: player });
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

describe('Wave 7-18: 5. Hanglabor (Alapozó + 5 mestermodul, 14 kísérlet, 6 jelvény, 9 mítosz kártya, 9 kérdéses mester-kvíz)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    labAudioEngine.setMuted(false);
    labAudioEngine.stopAll();
  });

  it('megnyitja az 5. Hanglabor nézetet, 0 / 14 HUD-ról feloldja mind a 6 jelvényt (14 / 14) 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      const navLab = screen.getByTestId('nav-lab');
      expect(navLab).toHaveTextContent('5. Hanglabor');
      await user.click(navLab);

      expect(screen.getByTestId('sound-lab-view')).toBeInTheDocument();
      expect(navLab).toHaveAttribute('aria-current', 'page');

      const hud = screen.getByTestId('lab-hud');
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 0 / 14 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-jump-lab-module-foundations'),
      ).toHaveTextContent('0. Alapok');
      expect(
        within(hud).getByTestId('lab-jump-lab-module-stage'),
      ).toHaveTextContent('5. Ünnep & Színpad');
      expect(
        within(hud).getByTestId('lab-badge-badge-foundations'),
      ).toHaveAttribute('data-unlocked', 'false');
      expect(within(hud).getByTestId('lab-badge-fuga-epitesz')).toHaveAttribute(
        'data-unlocked',
        'false',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-stage-festive'),
      ).toHaveAttribute('data-unlocked', 'false');
      expect(
        within(hud).getByTestId('lab-badge-badge-stage-festive'),
      ).toHaveTextContent('Színpad és Ünnep Mestere');

      // Mute toggle switches between Hang BE and Hang KI
      const muteBtn = within(hud).getByTestId('lab-mute-toggle');
      expect(muteBtn).toHaveTextContent('Hang BE');
      expect(muteBtn).toHaveAttribute('aria-pressed', 'true');
      await user.click(muteBtn);
      expect(muteBtn).toHaveTextContent('Hang KI');
      expect(muteBtn).toHaveAttribute('aria-pressed', 'false');
      await user.click(muteBtn);
      expect(muteBtn).toHaveTextContent('Hang BE');

      // Module 0: Foundations (3/14 -> unlocks Hang-felfedező badge)
      expect(screen.getByTestId('lab-module-foundations')).toBeInTheDocument();
      expect(screen.getByTestId('staff-ledger-line')).toBeInTheDocument();

      fireEvent.change(screen.getByTestId('staff-note-slider'), {
        target: { value: '4' },
      });
      expect(screen.getByTestId('staff-position-readout')).toHaveTextContent(
        '2. vonalon',
      );
      expect(screen.queryByTestId('staff-ledger-line')).not.toBeInTheDocument();
      expect(screen.getByTestId('lab-done-foundations-staff')).toHaveTextContent(
        'Teljesítve',
      );
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 1 / 14 kísérlet',
      );

      await user.click(screen.getByTestId('staff-note-btn-0'));
      expect(screen.getByTestId('staff-ledger-line')).toBeInTheDocument();

      const majorAngle = screen
        .getByTestId('chord-mood-needle')
        .getAttribute('data-angle');
      await user.click(screen.getByTestId('chord-select-c-minor'));
      expect(screen.getByTestId('chord-accidental-1')).toHaveTextContent('♭');
      expect(
        screen.getByTestId('chord-mood-needle').getAttribute('data-angle'),
      ).not.toBe(majorAngle);
      await user.click(screen.getByTestId('chord-play-arpeggio-btn'));
      await user.click(screen.getByTestId('chord-play-block-btn'));
      expect(
        screen.getByTestId('lab-done-foundations-chords'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 2 / 14 kísérlet',
      );

      await user.click(screen.getByTestId('foundations-scale-pentatonic'));
      await user.click(screen.getByTestId('scale-step-btn-2'));
      await user.click(screen.getByTestId('scale-play-btn'));
      expect(
        screen.getByTestId('lab-done-foundations-scales'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 3 / 14 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-foundations'),
      ).toHaveAttribute('data-unlocked', 'true');

      // Module 1: Bach experiments (5/14 -> unlocks Fúga-építész badge)
      await user.click(screen.getByTestId('bach-layer-toggle-harmony'));
      expect(screen.getByTestId('lab-done-bach-layers')).toHaveTextContent(
        'Teljesítve',
      );
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 4 / 14 kísérlet',
      );

      fireEvent.change(screen.getByTestId('bach-stretto-slider'), {
        target: { value: '2' },
      });
      expect(screen.getByTestId('lab-done-bach-stretto')).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 5 / 14 kísérlet',
      );
      expect(within(hud).getByTestId('lab-badge-fuga-epitesz')).toHaveAttribute(
        'data-unlocked',
        'true',
      );

      // Module 2: Mahler tempo + Brahms hemiola (7/14 -> unlocks Idő-karmester)
      await user.click(screen.getByTestId('mahler-preset-orozco'));
      expect(screen.getByTestId('mahler-tempo-readout')).toHaveTextContent(
        '10:34',
      );
      await user.click(screen.getByTestId('hemiola-mode-hemiola'));
      expect(screen.getByTestId('hemiola-svg-active')).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-badge-ido-karmester')).toHaveAttribute(
        'data-unlocked',
        'true',
      );

      // Module 3: Liszt transformation + Modal piano (9/14 -> unlocks Téma-mágus)
      await user.click(screen.getByTestId('liszt-char-lyrical'));
      await user.click(screen.getByTestId('modal-scale-acoustic'));
      await user.click(screen.getByTestId('modal-piano-key-3'));
      expect(within(hud).getByTestId('lab-badge-tema-magus')).toHaveAttribute(
        'data-unlocked',
        'true',
      );

      // Module 4: Bartok mirror bridge + X-ray lens (11/14 -> unlocks Tükör-kutató)
      fireEvent.change(screen.getByTestId('bartok-arch-slider-a'), {
        target: { value: '4' },
      });
      expect(screen.getByTestId("bartok-pillar-A'")).toHaveAttribute(
        'height',
        screen.getByTestId('bartok-pillar-A').getAttribute('height'),
      );
      await user.click(screen.getByTestId('bartok-lens-right'));
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 11 / 14 kísérlet',
      );
      expect(within(hud).getByTestId('lab-badge-tukor-kutato')).toHaveAttribute(
        'data-unlocked',
        'true',
      );

      // Module 5: Ünnep, Vihar és Színpad (14/14 -> unlocks Színpad és Ünnep Mestere)
      const stageModule = screen.getByTestId('lab-module-stage');
      expect(stageModule).toBeInTheDocument();

      // Experiment 12: Haydn Timpani Trap (SVG shockwave radius, needle, audience jump react to p/mf/ff)
      const initialRadius = screen
        .getByTestId('haydn-shockwave-ring')
        .getAttribute('r');
      await user.click(screen.getByTestId('haydn-boom-p'));
      expect(screen.getByTestId('haydn-dynamic-needle')).toHaveAttribute(
        'data-level',
        'p',
      );
      expect(screen.getByTestId('haydn-audience-center')).toHaveAttribute(
        'data-jump',
        '0',
      );
      expect(
        screen.getByTestId('haydn-shockwave-ring').getAttribute('r'),
      ).not.toBe(initialRadius);
      await user.click(screen.getByTestId('haydn-boom-ff'));
      await user.click(screen.getByTestId('haydn-surprise-play-btn'));
      expect(
        screen.getByTestId('lab-done-stage-haydn-surprise'),
      ).toHaveTextContent('Teljesítve');
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 12 / 14 kísérlet',
      );

      // Experiment 13: Vivaldi Weather Mixer (4 distinct SVG weather scenes)
      expect(screen.getByTestId('vivaldi-scene-spring')).toBeInTheDocument();
      await user.click(screen.getByTestId('vivaldi-season-summer'));
      expect(screen.getByTestId('vivaldi-scene-summer')).toBeInTheDocument();
      await user.click(screen.getByTestId('vivaldi-season-autumn'));
      expect(screen.getByTestId('vivaldi-scene-autumn')).toBeInTheDocument();
      await user.click(screen.getByTestId('vivaldi-season-winter'));
      expect(screen.getByTestId('vivaldi-scene-winter')).toBeInTheDocument();
      await user.click(screen.getByTestId('vivaldi-weather-play-btn'));
      expect(
        screen.getByTestId('lab-done-stage-vivaldi-weather'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 13 / 14 kísérlet',
      );

      // Experiment 14: Festive & Stage Timbre Palette (4 voices reshape SVG emblem + harmonic bars)
      const bachBar1Height = screen
        .getByTestId('festive-harmonic-bar-1')
        .getAttribute('height');
      await user.click(screen.getByTestId('festive-voice-puccini-clarinet'));
      expect(
        screen.getByTestId('festive-emblem-puccini-clarinet'),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId('festive-harmonic-bar-1').getAttribute('height'),
      ).not.toBe(bachBar1Height);
      await user.click(screen.getByTestId('festive-voice-corelli-pastorale'));
      expect(
        screen.getByTestId('festive-emblem-corelli-pastorale'),
      ).toBeInTheDocument();
      await user.click(screen.getByTestId('festive-voice-dubrovay-cinema'));
      expect(
        screen.getByTestId('festive-emblem-dubrovay-cinema'),
      ).toBeInTheDocument();
      await user.click(screen.getByTestId('festive-voice-play-btn'));
      expect(
        screen.getByTestId('lab-done-stage-festive-palette'),
      ).toBeInTheDocument();

      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 14 / 14 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-stage-festive'),
      ).toHaveAttribute('data-unlocked', 'true');

      // Progress persisted to localStorage (all 14 experiments)
      const stored = JSON.parse(
        window.localStorage.getItem(LAB_PROGRESS_STORAGE_KEY) ?? '[]',
      );
      expect(stored).toHaveLength(14);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('megfordítja a 9 Mítosz vs. Valóság kártyát, végigviszi a 9 kérdéses kvízt (elrontott kérdés újrapróbálásával) és a híd gombbal Mahler Adagiettójára ugrik', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-lab'));

    // Verify all 9 myth cards render and flip cleanly (including Wave 18 Vaughan Williams, Mozart & Max Richter)
    const mythSection = screen.getByTestId('lab-myth-cards');
    const allMythButtons = mythSection.querySelectorAll(
      '[data-testid^="myth-card-"]',
    );
    expect(allMythButtons).toHaveLength(9);

    const reppMythCard = screen.getByTestId('myth-card-myth-repp-beethoven');
    expect(reppMythCard).toHaveAttribute('data-flipped', 'false');
    await user.click(reppMythCard);
    expect(reppMythCard).toHaveAttribute('data-flipped', 'true');
    expect(reppMythCard).toHaveTextContent('Bruno Repp (1990)');

    const haydnMythCard = screen.getByTestId('myth-card-myth-haydn-timpani');
    await user.click(haydnMythCard);
    expect(haydnMythCard).toHaveAttribute('data-flipped', 'true');
    expect(haydnMythCard).toHaveTextContent('felugranak a hölgyek');

    const bachMythCard = screen.getByTestId('myth-card-myth-bach-parody');
    await user.click(bachMythCard);
    expect(bachMythCard).toHaveAttribute('data-flipped', 'true');
    expect(bachMythCard).toHaveTextContent('paródia-eljárással');

    const richterMythCard = screen.getByTestId(
      'myth-card-myth-richter-recomposed',
    );
    await user.click(richterMythCard);
    expect(richterMythCard).toHaveAttribute('data-flipped', 'true');
    expect(richterMythCard).toHaveTextContent('25%');

    // 9-question quiz: miss Q1 (option 1 is wrong), answer Q2..Q9 correctly
    const quizSection = screen.getByTestId('lab-quiz');
    expect(quizSection).toHaveTextContent('9 kérdéses kihívás');

    // Q1: wrong option (index 1) -> gentle warm feedback
    await user.click(within(quizSection).getByTestId('lab-quiz-option-1'));
    const q1Feedback = within(quizSection).getByTestId('lab-quiz-feedback');
    expect(q1Feedback).toHaveTextContent('Jó gondolat');
    await user.click(within(quizSection).getByTestId('lab-quiz-next-btn'));

    // Q2..Q9: click whichever option has data-correct="true"
    for (let step = 0; step < 8; step += 1) {
      const correctOption = [0, 1, 2]
        .map((idx) =>
          within(quizSection).getByTestId(`lab-quiz-option-${idx}`),
        )
        .find((btn) => btn.getAttribute('data-correct') === 'true');
      expect(correctOption).toBeDefined();
      await user.click(correctOption!);
      expect(
        within(quizSection).getByTestId('lab-quiz-feedback'),
      ).toHaveTextContent('Szuper, pontos válasz!');
      await user.click(within(quizSection).getByTestId('lab-quiz-next-btn'));
    }

    // Summary shows 8 / 9 and retry-missed button
    const summary = within(quizSection).getByTestId('lab-quiz-summary');
    expect(summary).toHaveTextContent('8 / 9');
    const retryMissedBtn = within(summary).getByTestId(
      'lab-quiz-retry-missed-btn',
    );
    await user.click(retryMissedBtn);

    // Retry queue has only Q1 -> now answer correctly (option 0)
    expect(within(quizSection).getByTestId('lab-quiz-prompt')).toHaveTextContent(
      'ostinato',
    );
    await user.click(within(quizSection).getByTestId('lab-quiz-option-0'));
    await user.click(within(quizSection).getByTestId('lab-quiz-next-btn'));

    expect(
      within(quizSection).getByTestId('lab-quiz-summary'),
    ).toHaveTextContent('Hibátlan Hanglabor Mester eredmény!');
    expect(
      within(quizSection).queryByTestId('lab-quiz-retry-missed-btn'),
    ).not.toBeInTheDocument();

    // Bridge button jumps directly to Mahler Adagietto on mahler-sym5-orozco (seekSec: 2779 -> 46:19)
    await user.click(screen.getByTestId('lab-bridge-mahler'));
    expect(screen.getByTestId('player-view')).toBeInTheDocument();
    expect(screen.getByTestId('player-view')).toHaveTextContent(
      'V. (cisz-moll) szimfónia',
    );
    await user.click(screen.getByTestId('player-tab-ab'));
    const orozcoRecordingOption = screen
      .getAllByTestId('recording-option')
      .find(
        (opt) =>
          opt.getAttribute('data-recording-id') === 'mahler-sym5-orozco',
      );
    expect(orozcoRecordingOption).toHaveAttribute('data-active', 'true');
    expect(screen.getByTestId('player-current-time')).toHaveTextContent('46:19');
    expect(screen.getByTestId('active-section-title')).toHaveTextContent(
      'IV. Adagietto',
    );
  });

  it('Wave 11: az 5. modul híd gombjai pontos fejezetre ugranak Haydn, Vivaldi, Corelli, Bach, Puccini és Dubrovay műveihez 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      // 1. Haydn II. Andante (haydn-sym94-fischer, seekSec: 540 -> 09:00)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('lab-bridge-haydn'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Üstdob-szimfónia',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '09:00',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'II. Andante',
      );

      // 2. Vivaldi Nyár (vivaldi-seasons-jansen, seekSec: 623 -> 10:23)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('vivaldi-season-summer'));
      await user.click(screen.getByTestId('lab-bridge-vivaldi'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'A négy évszak',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '10:23',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'Nyár',
      );

      // 3. Corelli Pastorale (corelli-op6-8-hr, seekSec: 660 -> 11:00)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('festive-voice-corelli-pastorale'));
      await user.click(screen.getByTestId('lab-bridge-festive'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Karácsonyi concerto',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '11:00',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'Pastorale',
      );

      // 4. Bach Karácsonyi oratórium
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('festive-voice-bach-trumpet'));
      await user.click(screen.getByTestId('lab-bridge-festive'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Karácsonyi oratórium',
      );

      // 5. Puccini Tosca
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('festive-voice-puccini-clarinet'));
      await user.click(screen.getByTestId('lab-bridge-festive'));
      expect(screen.getByTestId('player-view')).toHaveTextContent('Tosca');

      // 6. Dubrovay Hommage à Fellini
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('festive-voice-dubrovay-cinema'));
      await user.click(screen.getByTestId('lab-bridge-festive'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Hommage à Fellini',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('a Hanglabor hangindításakor automatikusan szünetelteti a háttérben futó YouTube-lejátszót', async () => {
    const user = userEvent.setup();
    const mockYt = createMockYoutubeFactory();
    render(<App playerControllerFactory={mockYt.factory} />);

    // Open Bach in Hallgatóterem and start playing
    const bachCard = screen
      .getAllByTestId('work-card')
      .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
    await user.click(within(bachCard).getByTestId('work-card-open-btn'));

    await vi.waitFor(() => {
      expect(mockYt.players.length).toBeGreaterThanOrEqual(1);
    });

    const ytPlayer = mockYt.players[0]!;
    await user.click(screen.getByTestId('player-toggle-play-btn'));
    act(() => {
      ytPlayer.currentTimeSec = 60;
      ytPlayer.emitStateChange(1);
    });

    // Switch to 5. Hanglabor -> Mini-player dock shows "Most szól"
    await user.click(screen.getByTestId('nav-lab'));
    const miniDock = screen.getByTestId('mini-player-dock');
    expect(miniDock).toHaveTextContent('Most szól');

    // Trigger Web Audio sound in Sound Lab -> background YT player pauses cleanly
    await user.click(screen.getByTestId('bach-layers-play-btn'));
    await vi.waitFor(() => {
      expect(miniDock).toHaveTextContent('Szüneteltetve');
    });
    expect(ytPlayer.playerState).toBe(2);
  });

  it('Wave 13: Bach Katedrális-építő 2.0 orgonaregiszterek, presetek, akusztikus tér, Picardiai C-dúr zárlat és élő gótikus SVG rétegek', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const playSpy = vi.spyOn(labAudioEngine, 'playPassacagliaLayers');
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      await user.click(screen.getByTestId('nav-lab'));

      // Gothic Cathedral SVG initial layer states (bass + counter active; harmony + fugue inactive)
      expect(screen.getByTestId('bach-cathedral-svg')).toBeInTheDocument();
      expect(screen.getByTestId('bach-arch-bass')).toHaveAttribute(
        'data-layer-active',
        'true',
      );
      expect(screen.getByTestId('bach-arch-counter')).toHaveAttribute(
        'data-layer-active',
        'true',
      );
      expect(screen.getByTestId('bach-arch-harmony')).toHaveAttribute(
        'data-layer-active',
        'false',
      );
      expect(screen.getByTestId('bach-arch-fugue')).toHaveAttribute(
        'data-layer-active',
        'false',
      );

      // Activate harmony and fugue -> Cathedral columns, rose window and twin spires light up
      await user.click(screen.getByTestId('bach-layer-toggle-harmony'));
      await user.click(screen.getByTestId('bach-layer-toggle-fugue'));
      expect(screen.getByTestId('bach-arch-harmony')).toHaveAttribute(
        'data-layer-active',
        'true',
      );
      expect(screen.getByTestId('bach-arch-fugue')).toHaveAttribute(
        'data-layer-active',
        'true',
      );

      // Organ stops console: toggle 8' Trombita on and verify pipe rank SVG attribute
      const stopsConsole = screen.getByTestId('bach-organ-stops');
      expect(stopsConsole).toBeInTheDocument();
      expect(screen.getByTestId('bach-stop-trumpet8')).toHaveAttribute(
        'aria-pressed',
        'false',
      );
      expect(screen.getByTestId('bach-pipe-rank-trumpet8')).toHaveAttribute(
        'data-stop-active',
        'false',
      );

      await user.click(screen.getByTestId('bach-stop-trumpet8'));
      expect(screen.getByTestId('bach-stop-trumpet8')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-pipe-rank-trumpet8')).toHaveAttribute(
        'data-stop-active',
        'true',
      );

      // Presets: Kamarafuvola -> 2 stops in chapel, then Dóm Tutti -> all 6 stops in cathedral
      await user.click(screen.getByTestId('bach-preset-chamber'));
      expect(screen.getByTestId('bach-stop-subbass16')).toHaveAttribute(
        'aria-pressed',
        'false',
      );
      expect(screen.getByTestId('bach-stop-principal8')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-stop-flute4')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-space-chapel')).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      await user.click(screen.getByTestId('bach-preset-tutti'));
      expect(screen.getByTestId('bach-stop-subbass16')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-stop-nazard223')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-stop-mixture')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-stop-trumpet8')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bach-space-cathedral')).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      // Variation selector + Picardy cadence toggle -> sunlit glow activates
      await user.click(screen.getByTestId('bach-variation-virtuoso'));
      expect(screen.getByTestId('bach-variation-virtuoso')).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      expect(screen.getByTestId('bach-picardy-glow')).toHaveAttribute(
        'data-active',
        'false',
      );
      const cadenceBtn = screen.getByTestId('bach-cadence-toggle');
      expect(cadenceBtn).toHaveTextContent('c-moll zárlat');
      await user.click(cadenceBtn);
      expect(cadenceBtn).toHaveAttribute('aria-pressed', 'true');
      expect(cadenceBtn).toHaveTextContent('Nápolyi szext + Picardiai C-dúr!');
      expect(screen.getByTestId('bach-picardy-glow')).toHaveAttribute(
        'data-active',
        'true',
      );

      // Play passes all upgraded options into labAudioEngine
      await user.click(screen.getByTestId('bach-layers-play-btn'));
      expect(playSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          space: 'cathedral',
          variation: 'virtuoso',
          cadence: 'picardy',
          stops: expect.arrayContaining([
            'subbass16',
            'principal8',
            'flute4',
            'nazard223',
            'mixture',
            'trumpet8',
          ]),
        }),
      );

      await user.click(screen.getByTestId('bach-layers-stop-btn'));
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      playSpy.mockRestore();
      consoleErrorSpy.mockRestore();
    }
  });

  it('Wave 15: Bartók Tükör-komponáló 2.0 presetek, inverzió, Fibonacci arányok, hangvilág, hangszerelés és Antifonális párbeszéd', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const playArchSpy = vi.spyOn(labAudioEngine, 'playArchMelody');
    const playDialogueSpy = vi.spyOn(
      labAudioEngine,
      'playBartokAntiphonalDialogue',
    );
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      await user.click(screen.getByTestId('nav-lab'));

      // 1. One-click preset: Éjszaka csillagai -> palindrome + night + celesta
      await user.click(screen.getByTestId('bartok-preset-night'));
      expect(screen.getByTestId('bartok-mode-palindrome')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-scale-night')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-timbre-celesta')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(playArchSpy).toHaveBeenLastCalledWith(
        2,
        5,
        expect.objectContaining({
          mirrorMode: 'palindrome',
          scaleWorld: 'night',
          timbre: 'celesta',
        }),
      );

      // 2. Preset: Bázeli fúga-tükör -> inversion mode visibly flips B' and A' pillar heights!
      await user.click(screen.getByTestId('bartok-preset-fugue'));
      expect(screen.getByTestId('bartok-mode-inversion')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-mirror-badge')).toHaveTextContent(
        'Tükörfordítás (Inverzió)',
      );
      // heightA=1 -> A' is 6-1=5, so A' height > A height
      expect(
        Number(screen.getByTestId("bartok-pillar-A'").getAttribute('height')),
      ).toBeGreaterThan(
        Number(screen.getByTestId('bartok-pillar-A').getAttribute('height')),
      );

      // 3. Preset: Népdal-finálé -> fibonacci mode with ratio badge and wider center C pillar
      await user.click(screen.getByTestId('bartok-preset-finale'));
      expect(screen.getByTestId('bartok-mode-fibonacci')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-scale-acoustic')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-timbre-piano')).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      expect(screen.getByTestId('bartok-mirror-badge')).toHaveTextContent(
        '1 · 2 · 3 · 5 · 8',
      );
      expect(
        Number(screen.getByTestId('bartok-pillar-C').getAttribute('width')),
      ).toBeGreaterThan(
        Number(screen.getByTestId('bartok-pillar-A').getAttribute('width')),
      );

      // Play and stop buttons work cleanly
      await user.click(screen.getByTestId('bartok-arch-play-btn'));
      await user.click(screen.getByTestId('bartok-arch-stop-btn'));

      // 4. Experiment 8: Antiphonal Dialogue button invokes stereo call-and-response
      await user.click(screen.getByTestId('bartok-antiphonal-play-btn'));
      expect(playDialogueSpy).toHaveBeenCalledTimes(1);
      expect(screen.getByTestId('lab-done-bartok-xray')).toBeInTheDocument();
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      playArchSpy.mockRestore();
      playDialogueSpy.mockRestore();
      consoleErrorSpy.mockRestore();
    }
  });

  it('Wave 16: összecsukható LabHud haladássáv, egyenként és tömegesen összecsukható modulok, valamint automatikus kinyitás HUD ugráskor', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-lab'));

    // 1. LabHud starts expanded and collapses cleanly to a slim strip
    const hud = screen.getByTestId('lab-hud');
    const hudCollapseBtn = screen.getByTestId('lab-hud-collapse-toggle');
    expect(hudCollapseBtn).toHaveAttribute('aria-expanded', 'true');
    expect(hudCollapseBtn).toHaveTextContent('Becsuk');
    expect(within(hud).getByTestId('lab-jump-lab-module-bach')).toBeInTheDocument();

    await user.click(hudCollapseBtn);
    expect(hudCollapseBtn).toHaveAttribute('aria-expanded', 'false');
    expect(hudCollapseBtn).toHaveTextContent('Kinyit');
    expect(hud).toHaveAttribute('data-collapsed', 'true');
    expect(
      within(hud).queryByTestId('lab-jump-lab-module-bach'),
    ).not.toBeInTheDocument();

    // Expand LabHud back
    await user.click(hudCollapseBtn);
    expect(hudCollapseBtn).toHaveAttribute('aria-expanded', 'true');
    expect(within(hud).getByTestId('lab-jump-lab-module-bach')).toBeInTheDocument();

    // 2. Collapse individual module (Bach) -> body hides while header + Kinyitás button remain visible
    const bachCollapseBtn = screen.getByTestId('lab-collapse-lab-module-bach');
    expect(bachCollapseBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('lab-exp-bach-layers')).toBeInTheDocument();

    await user.click(bachCollapseBtn);
    expect(bachCollapseBtn).toHaveAttribute('aria-expanded', 'false');
    expect(bachCollapseBtn).toHaveTextContent('Kinyitás');
    expect(screen.queryByTestId('lab-exp-bach-layers')).not.toBeInTheDocument();
    expect(screen.getByTestId('lab-module-bach')).toHaveTextContent(
      'Bach Katedrális-építő',
    );

    // 3. Clicking LabHud jump pill for a collapsed module automatically expands it!
    await user.click(screen.getByTestId('lab-jump-lab-module-bach'));
    expect(bachCollapseBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('lab-exp-bach-layers')).toBeInTheDocument();

    // 4. "Összes becsukása" folds all 8 modules; "Összes kinyitása" restores all 8
    const toggleAllBtn = screen.getByTestId('lab-toggle-all-modules');
    expect(toggleAllBtn).toHaveTextContent('Összes becsukása');
    await user.click(toggleAllBtn);
    expect(toggleAllBtn).toHaveTextContent('Összes kinyitása');
    expect(screen.queryByTestId('lab-exp-staff')).not.toBeInTheDocument();
    expect(screen.queryByTestId('lab-exp-bartok-arch')).not.toBeInTheDocument();
    expect(
      screen.getByTestId('lab-collapse-lab-module-myths'),
    ).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByTestId('lab-collapse-lab-module-quiz')).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    await user.click(toggleAllBtn);
    expect(toggleAllBtn).toHaveTextContent('Összes becsukása');
    expect(screen.getByTestId('lab-exp-staff')).toBeInTheDocument();
    expect(screen.getByTestId('lab-exp-bartok-arch')).toBeInTheDocument();
  });

  it('Wave 17: mobil nézetben (<= 720px) alapértelmezetten becsukva indul a LabHud, és egy koppintással kinyitható', async () => {
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        matches: query.includes('max-width: 720px'),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });

    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      await user.click(screen.getByTestId('nav-lab'));

      const hud = screen.getByTestId('lab-hud');
      const hudCollapseBtn = screen.getByTestId('lab-hud-collapse-toggle');
      expect(hud).toHaveAttribute('data-collapsed', 'true');
      expect(hudCollapseBtn).toHaveAttribute('aria-expanded', 'false');
      expect(hudCollapseBtn).toHaveTextContent('Kinyit');

      await user.click(hudCollapseBtn);
      expect(hud).toHaveAttribute('data-collapsed', 'false');
      expect(hudCollapseBtn).toHaveAttribute('aria-expanded', 'true');
      expect(
        within(hud).getByTestId('lab-jump-lab-module-bach'),
      ).toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });
});
