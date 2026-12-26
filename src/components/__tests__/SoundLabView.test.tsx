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

describe('Wave 7-32: 5. Hanglabor (Alapozó + 7 mestermodul, 22 kísérlet, 8 jelvény, 15 mítosz kártya, 15 kérdéses mester-kvíz)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    labAudioEngine.setMuted(false);
    labAudioEngine.stopAll();
  });

  it('megnyitja az 5. Hanglabor nézetet, 0 / 22 HUD-ról feloldja mind a 8 jelvényt (22 / 22) 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      const navLab = screen.getByTestId('nav-lab');
      expect(navLab).toHaveTextContent('5. Hanglabor');
      await user.click(navLab);

      expect(await screen.findByTestId('sound-lab-view')).toBeInTheDocument();
      expect(navLab).toHaveAttribute('aria-current', 'page');

      const hud = screen.getByTestId('lab-hud');
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 0 / 22 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-jump-lab-module-foundations'),
      ).toHaveTextContent('0. Alapok');
      expect(
        within(hud).getByTestId('lab-jump-lab-module-stage'),
      ).toHaveTextContent('5. Ünnep & Színpad');
      expect(
        within(hud).getByTestId('lab-jump-lab-module-repertoire'),
      ).toHaveTextContent('6. Mesterlabor');
      expect(
        within(hud).getByTestId('lab-jump-lab-module-spectrum'),
      ).toHaveTextContent('7. Spektrum & Kozmosz');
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
      expect(
        within(hud).getByTestId('lab-badge-badge-modern-repertoire'),
      ).toHaveAttribute('data-unlocked', 'false');
      expect(
        within(hud).getByTestId('lab-badge-badge-modern-repertoire'),
      ).toHaveTextContent('Zenekar- és Kánonmester');
      expect(
        within(hud).getByTestId('lab-badge-badge-spectrum-cosmos'),
      ).toHaveAttribute('data-unlocked', 'false');
      expect(
        within(hud).getByTestId('lab-badge-badge-spectrum-cosmos'),
      ).toHaveTextContent('Spektrum- és Kozmoszmester');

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
        'Felfedezve: 1 / 22 kísérlet',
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
        'Felfedezve: 2 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('foundations-scale-pentatonic'));
      await user.click(screen.getByTestId('scale-step-btn-2'));
      await user.click(screen.getByTestId('scale-play-btn'));
      expect(
        screen.getByTestId('lab-done-foundations-scales'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 3 / 22 kísérlet',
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
        'Felfedezve: 4 / 22 kísérlet',
      );

      fireEvent.change(screen.getByTestId('bach-stretto-slider'), {
        target: { value: '2' },
      });
      expect(screen.getByTestId('lab-done-bach-stretto')).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 5 / 22 kísérlet',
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
        'Felfedezve: 11 / 22 kísérlet',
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
        'Felfedezve: 12 / 22 kísérlet',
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
        'Felfedezve: 13 / 22 kísérlet',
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
        'Felfedezve: 14 / 22 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-stage-festive'),
      ).toHaveAttribute('data-unlocked', 'true');

      // Module 6: Mesterlabor: Ritmus, Szín és Kánon (18/22 -> unlocks Zenekar- és Kánonmester)
      expect(screen.getByTestId('lab-module-repertoire')).toBeInTheDocument();

      await user.click(screen.getByTestId('sacre-step-2'));
      expect(
        screen.getByTestId('lab-done-repertoire-sacre-rhythm'),
      ).toHaveTextContent('Teljesítve');
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 15 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('ravel-station-castle'));
      expect(
        screen.getByTestId('lab-done-repertoire-ravel-palette'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 16 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('telemann-harmonic-12'));
      expect(
        screen.getByTestId('lab-done-repertoire-telemann-clarino'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 17 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('special-world-leontovych-bells'));
      expect(
        screen.getByTestId('lab-done-repertoire-kodaly-ostinato'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 18 / 22 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-modern-repertoire'),
      ).toHaveAttribute('data-unlocked', 'true');

      // Module 7: Mesterlabor: Spektrum, Vágy és Kozmosz (22/22 -> unlocks Spektrum- és Kozmoszmester)
      expect(screen.getByTestId('lab-module-spectrum')).toBeInTheDocument();

      await user.click(screen.getByTestId('bolero-partial-piccolo2'));
      expect(
        screen.getByTestId('lab-done-spectrum-bolero-organ'),
      ).toHaveTextContent('Teljesítve');
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 19 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('tristan-res-liebestod-b'));
      expect(
        screen.getByTestId('lab-done-spectrum-tristan-prokofiev'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 20 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('zarathustra-wave-3'));
      expect(
        screen.getByTestId('lab-done-spectrum-zarathustra-cosmos'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 21 / 22 kísérlet',
      );

      await user.click(screen.getByTestId('rach-section-reprise-4staff'));
      expect(
        screen.getByTestId('lab-done-spectrum-rachmaninoff-bells'),
      ).toBeInTheDocument();
      expect(within(hud).getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 22 / 22 kísérlet',
      );
      expect(
        within(hud).getByTestId('lab-badge-badge-spectrum-cosmos'),
      ).toHaveAttribute('data-unlocked', 'true');

      // Progress persisted to localStorage (all 22 experiments)
      const stored = JSON.parse(
        window.localStorage.getItem(LAB_PROGRESS_STORAGE_KEY) ?? '[]',
      );
      expect(stored).toHaveLength(22);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('megfordítja a 15 Mítosz vs. Valóság kártyát, végigviszi a 15 kérdéses kvízt (elrontott kérdés újrapróbálásával) és a híd gombbal Mahler Adagiettójára ugrik', async () => {
    const user = userEvent.setup();
    render(<App playerControllerFactory={manualPlayerFactory} />);

    await user.click(screen.getByTestId('nav-lab'));

    // Verify all 15 myth cards render and flip cleanly (including Wave 30 & Wave 32)
    const mythSection = await screen.findByTestId('lab-myth-cards');
    const allMythButtons = mythSection.querySelectorAll(
      '[data-testid^="myth-card-"]',
    );
    expect(allMythButtons).toHaveLength(15);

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

    const stravinskyMythCard = screen.getByTestId(
      'myth-card-myth-stravinsky-riot',
    );
    await user.click(stravinskyMythCard);
    expect(stravinskyMythCard).toHaveAttribute('data-flipped', 'true');
    expect(stravinskyMythCard).toHaveTextContent('Nizsinszkij');

    const ravelMythCard = screen.getByTestId('myth-card-myth-ravel-pictures');
    await user.click(ravelMythCard);
    expect(ravelMythCard).toHaveAttribute('data-flipped', 'true');
    expect(ravelMythCard).toHaveTextContent('48 évvel később');

    const telemannMythCard = screen.getByTestId(
      'myth-card-myth-telemann-valves',
    );
    await user.click(telemannMythCard);
    expect(telemannMythCard).toHaveAttribute('data-flipped', 'true');
    expect(telemannMythCard).toHaveTextContent('Clarino');

    // 15-question quiz: miss Q1 (option 1 is wrong), answer Q2..Q15 correctly
    const quizSection = screen.getByTestId('lab-quiz');
    expect(quizSection).toHaveTextContent('15 kérdéses kihívás');

    // Q1: wrong option (index 1) -> gentle warm feedback
    await user.click(within(quizSection).getByTestId('lab-quiz-option-1'));
    const q1Feedback = within(quizSection).getByTestId('lab-quiz-feedback');
    expect(q1Feedback).toHaveTextContent('Jó gondolat');
    await user.click(within(quizSection).getByTestId('lab-quiz-next-btn'));

    // Q2..Q15: click whichever option has data-correct="true"
    for (let step = 0; step < 14; step += 1) {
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

    // Summary shows 14 / 15 and retry-missed button
    const summary = within(quizSection).getByTestId('lab-quiz-summary');
    expect(summary).toHaveTextContent('14 / 15');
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
      await user.click(await screen.findByTestId('lab-bridge-haydn'));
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
    await user.click(await screen.findByTestId('bach-layers-play-btn'));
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
      expect(await screen.findByTestId('bach-cathedral-svg')).toBeInTheDocument();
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
      await user.click(await screen.findByTestId('bartok-preset-night'));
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

    // 4. "Összes becsukása" folds all 9 modules; "Összes kinyitása" restores all 9
    const toggleAllBtn = screen.getByTestId('lab-toggle-all-modules');
    expect(toggleAllBtn).toHaveTextContent('Összes becsukása');
    await user.click(toggleAllBtn);
    expect(toggleAllBtn).toHaveTextContent('Összes kinyitása');
    expect(screen.queryByTestId('lab-exp-staff')).not.toBeInTheDocument();
    expect(screen.queryByTestId('lab-exp-bartok-arch')).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('lab-exp-sacre-rhythm'),
    ).not.toBeInTheDocument();
    expect(
      screen.getByTestId('lab-collapse-lab-module-repertoire'),
    ).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByTestId('lab-collapse-lab-module-spectrum'),
    ).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByTestId('lab-exp-bolero-organ'),
    ).not.toBeInTheDocument();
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
    expect(screen.getByTestId('lab-exp-sacre-rhythm')).toBeInTheDocument();
    expect(screen.getByTestId('lab-exp-bolero-organ')).toBeInTheDocument();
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

  it('Wave 30: 6. Mesterlabor (Stravinsky, Ravel, Telemann, Kodály/Csajkovszkij/Leontovych) SVG reakciók, audio engine hívások és pontos fejezet-hidak 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const sacreSpy = vi.spyOn(labAudioEngine, 'playSacreRhythmMatrix');
    const ravelSpy = vi.spyOn(labAudioEngine, 'playRavelPalette');
    const clarinoHarmonicSpy = vi.spyOn(labAudioEngine, 'playClarinoHarmonic');
    const telemannPhraseSpy = vi.spyOn(
      labAudioEngine,
      'playTelemannClarinoPhrase',
    );
    const specialWorldSpy = vi.spyOn(
      labAudioEngine,
      'playSpecialInstrumentWorld',
    );
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      await user.click(screen.getByTestId('nav-lab'));

      // --- Experiment 15: Stravinsky Sacre Rhythm Matrix ---
      const sacreSvg = screen.getByTestId('sacre-seismograph-svg');
      expect(sacreSvg).toHaveAttribute('data-accent-count', '4');
      await user.click(screen.getByTestId('sacre-step-2'));
      expect(sacreSvg).toHaveAttribute('data-accent-count', '5');
      await user.click(screen.getByTestId('sacre-layer-ebdom7'));
      expect(sacreSvg).toHaveAttribute('data-ebdom7', 'false');
      await user.click(screen.getByTestId('sacre-preset-sacrificial-dance'));
      expect(sacreSvg).toHaveAttribute('data-accent-count', '5');
      expect(sacreSvg).toHaveAttribute('data-ebdom7', 'true');
      fireEvent.change(screen.getByTestId('sacre-tempo-slider'), {
        target: { value: '132' },
      });
      await user.click(screen.getByTestId('sacre-play-btn'));
      expect(sacreSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          tempoBpm: 132,
          eMajorLayer: true,
          ebDom7Layer: true,
        }),
      );
      await user.click(screen.getByTestId('sacre-stop-btn'));

      // --- Experiment 16: Ravel Orchestration Palette ---
      const ravelSvg = screen.getByTestId('ravel-canvas-svg');
      expect(ravelSvg).toHaveAttribute('data-mode', 'orchestra-1922');
      expect(ravelSvg).toHaveAttribute('data-station', 'promenade');
      await user.click(screen.getByTestId('ravel-mode-piano'));
      expect(ravelSvg).toHaveAttribute('data-mode', 'piano-1874');
      expect(screen.getByTestId('ravel-piano-keys')).toBeInTheDocument();
      await user.click(screen.getByTestId('ravel-mode-orchestra'));
      expect(ravelSvg).toHaveAttribute('data-mode', 'orchestra-1922');
      await user.click(screen.getByTestId('ravel-station-castle'));
      expect(ravelSvg).toHaveAttribute('data-station', 'castle');
      expect(screen.getByTestId('ravel-motif-castle')).toBeInTheDocument();
      await user.click(screen.getByTestId('ravel-blend-bells'));
      await user.click(screen.getByTestId('ravel-play-btn'));
      expect(ravelSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          station: 'castle',
          mode: 'orchestra-1922',
          bells: true,
        }),
      );
      await user.click(screen.getByTestId('ravel-stop-btn'));

      // --- Experiment 17: Telemann Clarino Harmonics ---
      const telemannSvg = screen.getByTestId('telemann-wave-svg');
      expect(telemannSvg).toHaveAttribute('data-partial', '4');
      expect(telemannSvg).toHaveAttribute('data-zone', 'fanfare');
      await user.click(screen.getByTestId('telemann-harmonic-12'));
      expect(telemannSvg).toHaveAttribute('data-partial', '12');
      expect(telemannSvg).toHaveAttribute('data-zone', 'clarino');
      expect(clarinoHarmonicSpy).toHaveBeenCalledWith(12);
      fireEvent.change(screen.getByTestId('telemann-partial-slider'), {
        target: { value: '11' },
      });
      expect(telemannSvg).toHaveAttribute('data-partial', '16');
      await user.click(screen.getByTestId('telemann-continuo-toggle'));
      await user.click(screen.getByTestId('telemann-mode-clarino-scale'));
      expect(telemannPhraseSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'clarino-scale',
          continuo: false,
        }),
      );
      await user.click(screen.getByTestId('telemann-play-btn'));
      await user.click(screen.getByTestId('telemann-stop-btn'));

      // --- Experiment 18: Special Instrument Studio ---
      const specialSvg = screen.getByTestId('special-world-svg');
      expect(specialSvg).toHaveAttribute('data-world', 'kodaly-cimbalom');
      fireEvent.change(screen.getByTestId('kodaly-tempo-slider'), {
        target: { value: '140' },
      });
      await user.click(screen.getByTestId('kodaly-bokazo-toggle'));
      await user.click(screen.getByTestId('special-world-play-btn'));
      expect(specialWorldSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          world: 'kodaly-cimbalom',
          tempoBpm: 140,
          bokazoSnap: false,
        }),
      );

      await user.click(screen.getByTestId('special-world-tchaikovsky-celesta'));
      expect(specialSvg).toHaveAttribute('data-world', 'tchaikovsky-celesta');
      fireEvent.change(screen.getByTestId('tchaikovsky-sparkle-slider'), {
        target: { value: '85' },
      });
      await user.click(screen.getByTestId('special-world-play-btn'));
      expect(specialWorldSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          world: 'tchaikovsky-celesta',
          sparkleBalance: 85,
        }),
      );

      await user.click(screen.getByTestId('special-world-leontovych-bells'));
      expect(specialSvg).toHaveAttribute('data-world', 'leontovych-bells');
      await user.click(screen.getByTestId('leontovych-voices-4'));
      expect(specialSvg).toHaveAttribute('data-bell-voices', '4');
      expect(specialWorldSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          world: 'leontovych-bells',
          bellVoices: 4,
        }),
      );
      await user.click(screen.getByTestId('special-world-stop-btn'));

      // --- Exact Chapter-Level Bridge Jumps ---
      // 1. Stravinsky Tavaszi áldozat -> Tavaszi jóslatok (Măcelaru 2022, 03:12)
      await user.click(screen.getByTestId('lab-bridge-sacre'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Tavaszi áldozat',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '03:12',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'Tavaszi jóslatok',
      );

      // 2. Mussorgsky / Ravel -> Az ódon várkastély (05:10) & A kijevi nagykapu (27:08)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('ravel-station-castle'));
      await user.click(screen.getByTestId('lab-bridge-ravel'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Egy kiállítás képei',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '05:10',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'Az ódon várkastély',
      );

      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('ravel-station-kiev'));
      await user.click(screen.getByTestId('lab-bridge-ravel'));
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '27:08',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'A kijevi nagykapu',
      );

      // 3. Telemann D-dúr trombitaverseny -> II. Allegro (01:44)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('lab-bridge-telemann'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'D-dúr trombitaverseny',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '01:44',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'II. Allegro',
      );

      // 4. Kodály Háry János-szvit -> V. Intermezzo (16:45)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('special-world-kodaly-cimbalom'));
      await user.click(screen.getByTestId('lab-bridge-special-world'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Háry János-szvit',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '16:45',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'Intermezzo',
      );

      // 5. Tchaikovsky A diótörő-szvit -> III. A cukortündér tánca (05:49)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('special-world-tchaikovsky-celesta'));
      await user.click(screen.getByTestId('lab-bridge-special-world'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'A diótörő-szvit',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '05:49',
      );
      expect(screen.getByTestId('active-section-title')).toHaveTextContent(
        'A cukortündér tánca',
      );

      // 6. Leontovych Carol of the Bells (00:00)
      await user.click(screen.getByTestId('nav-lab'));
      await user.click(screen.getByTestId('special-world-leontovych-bells'));
      await user.click(screen.getByTestId('lab-bridge-special-world'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Carol of the Bells',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '00:00',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      sacreSpy.mockRestore();
      ravelSpy.mockRestore();
      clarinoHarmonicSpy.mockRestore();
      telemannPhraseSpy.mockRestore();
      specialWorldSpy.mockRestore();
      consoleErrorSpy.mockRestore();
    }
  });

  it('Wave 32: 7. Mesterlabor (Ravel Boléro, Wagner/Prokofjev, Strauss/Zimmer, Rahmanyinov) SVG reakciók, Web Audio hívások és fejezet-hidak 0 console.error mellett', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const boleroSpy = vi.spyOn(labAudioEngine, 'playBoleroSpectralOrgan');
    const tristanProkofievSpy = vi.spyOn(
      labAudioEngine,
      'playTristanProkofievLab',
    );
    const cosmosSpy = vi.spyOn(
      labAudioEngine,
      'playZarathustraInterstellarCosmos',
    );
    const rachBellsSpy = vi.spyOn(labAudioEngine, 'playRachmaninoffBells');
    const rachSingleBellSpy = vi.spyOn(
      labAudioEngine,
      'playSingleRachmaninoffBell',
    );
    try {
      const user = userEvent.setup();
      render(<App playerControllerFactory={manualPlayerFactory} />);

      await user.click(screen.getByTestId('nav-lab'));

      // --- Experiment 19: Ravel Bolero Spectral Organ ---
      const boleroSvg = screen.getByTestId('bolero-spectral-svg');
      expect(boleroSvg).toHaveAttribute('data-modulation', 'c-major');
      const initialWavePath = screen
        .getByTestId('bolero-waveform-path')
        .getAttribute('d');

      await user.click(screen.getByTestId('bolero-partial-piccolo2'));
      const waveAfterPiccolo2 = screen
        .getByTestId('bolero-waveform-path')
        .getAttribute('d');
      expect(waveAfterPiccolo2).not.toBe(initialWavePath);

      await user.click(screen.getByTestId('bolero-partial-piccolo1'));
      await user.click(screen.getByTestId('bolero-snare-toggle'));
      await user.click(screen.getByTestId('bolero-mod-e-major'));
      expect(boleroSvg).toHaveAttribute('data-modulation', 'e-major');
      expect(screen.getByTestId('bolero-emajor-surge')).toBeInTheDocument();
      expect(
        screen.getByTestId('bolero-waveform-path').getAttribute('d'),
      ).not.toBe(waveAfterPiccolo2);

      await user.click(screen.getByTestId('bolero-play-btn'));
      expect(boleroSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          horn: true,
          celesta: true,
          piccolo2: true,
          piccolo1: true,
          snareOstinato: false,
          modulation: 'e-major',
        }),
      );
      await user.click(screen.getByTestId('bolero-stop-btn'));

      // --- Experiment 20: Wagner Tristan & Prokofiev Lab ---
      const tristanNeedle = screen.getByTestId('tristan-tension-needle');
      expect(tristanNeedle).toHaveAttribute('data-tension', '88');
      await user.click(screen.getByTestId('tristan-res-liebestod-b'));
      expect(screen.getByTestId('tristan-tension-needle')).toHaveAttribute(
        'data-tension',
        '14',
      );
      expect(tristanProkofievSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'tristan',
          resolution: 'liebestod-b',
        }),
      );

      await user.click(screen.getByTestId('tristan-prokofiev-tab-prokofiev'));
      const prokofievSvg = screen.getByTestId('prokofiev-svg');
      expect(prokofievSvg).toHaveAttribute('data-displacement', '100');
      expect(screen.getByTestId('prokofiev-disp-arrow-1')).toBeInTheDocument();

      await user.click(screen.getByTestId('prokofiev-disp-0'));
      expect(prokofievSvg).toHaveAttribute('data-displacement', '0');
      expect(
        screen.queryByTestId('prokofiev-disp-arrow-1'),
      ).not.toBeInTheDocument();

      await user.click(screen.getByTestId('prokofiev-disp-50'));
      expect(prokofievSvg).toHaveAttribute('data-displacement', '50');
      await user.click(screen.getByTestId('prokofiev-juliet-toggle'));
      expect(prokofievSvg).toHaveAttribute('data-juliet', 'true');
      expect(screen.getByTestId('prokofiev-juliet-scene')).toBeInTheDocument();
      expect(tristanProkofievSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'prokofiev',
          displacementPct: 50,
          julietWindow: true,
        }),
      );

      // --- Experiment 21: Strauss Zarathustra & Zimmer Interstellar Cosmos ---
      const sunriseSvg = screen.getByTestId('zarathustra-sunrise-svg');
      expect(sunriseSvg).toHaveAttribute('data-wave', '1');
      const wave1SunR = screen
        .getByTestId('zarathustra-sun-orb')
        .getAttribute('r');
      await user.click(screen.getByTestId('zarathustra-wave-3'));
      expect(sunriseSvg).toHaveAttribute('data-wave', '3');
      expect(
        Number(screen.getByTestId('zarathustra-sun-orb').getAttribute('r')),
      ).toBeGreaterThan(Number(wave1SunR));
      expect(cosmosSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'zarathustra-sunrise',
          sunriseWave: 3,
        }),
      );

      await user.click(screen.getByTestId('cosmos-tab-zarathustra-bitonal'));
      const bitonalSvg = screen.getByTestId('zarathustra-bitonal-svg');
      expect(bitonalSvg).toHaveAttribute('data-clash', 'true');
      expect(
        screen.getByTestId('zarathustra-bitonal-clash'),
      ).toBeInTheDocument();
      await user.click(screen.getByTestId('zarathustra-layer-c'));
      expect(bitonalSvg).toHaveAttribute('data-nature-c', 'false');
      expect(
        screen.queryByTestId('zarathustra-bitonal-clash'),
      ).not.toBeInTheDocument();
      expect(cosmosSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'zarathustra-bitonal',
          natureC: false,
          spiritBMajor: true,
        }),
      );

      // Interstellar 1..4 concentric spacetime rings
      await user.click(screen.getByTestId('cosmos-tab-interstellar'));
      const interstellarSvg = screen.getByTestId('interstellar-svg');
      expect(interstellarSvg).toHaveAttribute('data-layers', '2');
      expect(screen.getByTestId('interstellar-ring-4')).toHaveAttribute(
        'data-active',
        'false',
      );
      fireEvent.change(screen.getByTestId('interstellar-layer-slider'), {
        target: { value: '4' },
      });
      expect(interstellarSvg).toHaveAttribute('data-layers', '4');
      expect(screen.getByTestId('interstellar-ring-4')).toHaveAttribute(
        'data-active',
        'true',
      );
      expect(cosmosSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          mode: 'interstellar',
          interstellarLayers: 4,
        }),
      );

      // --- Experiment 22: Rachmaninoff Moscow Bells ---
      const staffVisualizer = screen.getByTestId('rach-staff-visualizer');
      expect(staffVisualizer).toHaveAttribute('data-staff-count', '2');
      await user.click(screen.getByTestId('rach-section-reprise-4staff'));
      expect(staffVisualizer).toHaveAttribute('data-staff-count', '4');
      expect(screen.getByTestId('rach-sfff-badge')).toBeInTheDocument();
      expect(rachBellsSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          section: 'reprise-4staff',
          pedalResonancePct: 70,
        }),
      );

      fireEvent.change(screen.getByTestId('rach-pedal-slider'), {
        target: { value: '95' },
      });
      await user.click(screen.getByTestId('rach-bell-C#'));
      expect(rachSingleBellSpy).toHaveBeenLastCalledWith('C#', 95);

      // --- Bridge Jump Check: Strauss C/H Bitonality jumps directly to 1766s (29:26) ---
      await user.click(screen.getByTestId('cosmos-tab-zarathustra-bitonal'));
      await user.click(screen.getByTestId('cosmos-bridge-btn'));
      expect(screen.getByTestId('player-view')).toHaveTextContent(
        'Imígyen szóla Zarathustra',
      );
      expect(screen.getByTestId('player-current-time')).toHaveTextContent(
        '29:26',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      boleroSpy.mockRestore();
      tristanProkofievSpy.mockRestore();
      cosmosSpy.mockRestore();
      rachBellsSpy.mockRestore();
      rachSingleBellSpy.mockRestore();
      consoleErrorSpy.mockRestore();
    }
  });
});
