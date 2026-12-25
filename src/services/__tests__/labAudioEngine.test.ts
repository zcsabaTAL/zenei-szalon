import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  labAudioEngine,
  type OrganStopId,
} from '../labAudioEngine';

function createMockAudioParam(initialValue = 0) {
  return {
    value: initialValue,
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    setTargetAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(),
  };
}

function createFullMockAudioContextCtor() {
  const stats = {
    oscillators: 0,
    gains: 0,
    filters: 0,
    convolvers: 0,
    compressors: 0,
    panners: 0,
    bufferSources: 0,
    stops: 0,
  };

  class FullMockAudioContext {
    currentTime = 1.0;
    sampleRate = 16000;
    state: AudioContextState = 'running';
    destination = { connect: vi.fn() };

    resume = vi.fn(() => Promise.resolve());

    createOscillator() {
      stats.oscillators += 1;
      const osc = {
        type: 'sine' as OscillatorType,
        frequency: createMockAudioParam(440),
        detune: createMockAudioParam(0),
        onended: null as (() => void) | null,
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(() => {
          stats.stops += 1;
        }),
      };
      return osc;
    }

    createGain() {
      stats.gains += 1;
      return {
        gain: createMockAudioParam(1),
        connect: vi.fn(),
      };
    }

    createBiquadFilter() {
      stats.filters += 1;
      return {
        type: 'lowpass' as BiquadFilterType,
        frequency: createMockAudioParam(1000),
        Q: createMockAudioParam(1),
        gain: createMockAudioParam(0),
        connect: vi.fn(),
      };
    }

    createDynamicsCompressor() {
      stats.compressors += 1;
      return {
        threshold: createMockAudioParam(-24),
        knee: createMockAudioParam(30),
        ratio: createMockAudioParam(12),
        attack: createMockAudioParam(0.003),
        release: createMockAudioParam(0.25),
        connect: vi.fn(),
      };
    }

    createConvolver() {
      stats.convolvers += 1;
      return {
        buffer: null as AudioBuffer | null,
        connect: vi.fn(),
      };
    }

    createStereoPanner() {
      stats.panners += 1;
      return {
        pan: createMockAudioParam(0),
        connect: vi.fn(),
      };
    }

    createBuffer(channels: number, length: number, sampleRate: number) {
      const data = Array.from({ length: channels }, () => new Float32Array(length));
      return {
        numberOfChannels: channels,
        length,
        sampleRate,
        getChannelData: (ch: number) => data[ch] ?? new Float32Array(length),
      };
    }

    createBufferSource() {
      stats.bufferSources += 1;
      return {
        buffer: null as AudioBuffer | null,
        onended: null as (() => void) | null,
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(() => {
          stats.stops += 1;
        }),
      };
    }
  }

  return { Ctor: FullMockAudioContext, stats };
}

function createMinimalMockAudioContextCtor() {
  const stats = {
    oscillators: 0,
    stops: 0,
  };

  class MinimalMockAudioContext {
    currentTime = 0.5;
    state: AudioContextState = 'running';
    destination = { connect: vi.fn() };

    createOscillator() {
      stats.oscillators += 1;
      return {
        type: 'sine' as OscillatorType,
        frequency: createMockAudioParam(440),
        onended: null as (() => void) | null,
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(() => {
          stats.stops += 1;
        }),
      };
    }

    createGain() {
      return {
        gain: createMockAudioParam(1),
        connect: vi.fn(),
      };
    }
  }

  return { Ctor: MinimalMockAudioContext, stats };
}

function resetEngineInternalContext() {
  labAudioEngine.stopAll();
  labAudioEngine.setMuted(false);
  const internal = labAudioEngine as unknown as {
    ctx: AudioContext | null;
    busCtx: AudioContext | null;
    masterBus: unknown;
    noiseBufferCtx: AudioContext | null;
    sharedNoiseBuffer: AudioBuffer | null;
  };
  internal.ctx = null;
  internal.busCtx = null;
  internal.masterBus = null;
  internal.noiseBufferCtx = null;
  internal.sharedNoiseBuffer = null;
}

describe('Wave 13: Acoustic Web Audio Engine 2.0 (labAudioEngine)', () => {
  const originalAudioContext = window.AudioContext;

  beforeEach(() => {
    resetEngineInternalContext();
  });

  afterEach(() => {
    resetEngineInternalContext();
    vi.useRealTimers();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: originalAudioContext,
    });
  });

  it('felépíti a master buszt, kompresszort és 3 konvolúciós visszhangteret, és minden akusztikus hangszert hiba nélkül megszólaltat', () => {
    vi.useFakeTimers();
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const { Ctor, stats } = createFullMockAudioContextCtor();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: Ctor,
    });

    try {
      const allStops: readonly OrganStopId[] = [
        'subbass16',
        'principal8',
        'flute4',
        'nazard223',
        'mixture',
        'trumpet8',
      ];
      const stepEvents: Array<number | null> = [];

      // 1. Baroque pipe organ with all 6 stops, cathedral reverb, virtuoso variation, Neapolitan -> Picardy cadence
      labAudioEngine.playPassacagliaLayers({
        layers: ['bass', 'counter', 'harmony', 'fugue'],
        strettoOffsetBeats: 2,
        stops: allStops,
        space: 'cathedral',
        variation: 'virtuoso',
        cadence: 'picardy',
        onStepChange: (step) => {
          stepEvents.push(step);
        },
      });

      expect(stats.compressors).toBe(1);
      expect(stats.convolvers).toBe(3);
      expect(stats.filters).toBeGreaterThan(10);
      expect(stats.bufferSources).toBeGreaterThan(0);

      // Step callbacks progress 0..7, cadence 8, and finish with null
      vi.advanceTimersByTime(8000);
      expect(stepEvents).toContain(0);
      expect(stepEvents).toContain(7);
      expect(stepEvents).toContain(8);
      expect(stepEvents[stepEvents.length - 1]).toBeNull();

      // 2. Flowing variation + minor cadence + chapel space
      labAudioEngine.playPassacagliaLayers({
        layers: ['bass', 'counter'],
        strettoOffsetBeats: 4,
        stops: ['principal8', 'flute4'],
        space: 'chapel',
        variation: 'flowing',
        cadence: 'minor',
      });

      // 3. Stretto 3-voice chase without explicit cadence
      labAudioEngine.playPassacagliaLayers({
        layers: ['bass', 'fugue', 'counter'],
        strettoOffsetBeats: 1,
        stops: ['subbass16', 'principal8', 'trumpet8'],
        space: 'salon',
      });

      // 4. Concert Grand Piano & Scales
      labAudioEngine.playPianoNote(440);
      labAudioEngine.playChord([261.63, 329.63, 392.0], 'block');
      labAudioEngine.playChord([261.63, 311.13, 392.0], 'arpeggio');
      labAudioEngine.playScaleNote(293.66);
      labAudioEngine.playScaleSequence([261.63, 293.66, 329.63, 392.0]);

      // 5. Mahler Harp + Bowed Strings, Beethoven Hemiola, Liszt Piano Transformations
      labAudioEngine.playAdagiettoMotif(10.5);
      labAudioEngine.playHemiolaPattern(false);
      labAudioEngine.playHemiolaPattern(true);
      labAudioEngine.playLisztTransformation('stormy');
      labAudioEngine.playLisztTransformation('lyrical');
      labAudioEngine.playLisztTransformation('triumphant');

      // 6. Bartok Arch 2.0 (palindrome, inversion, fibonacci, night/acoustic/chromatic, strings/celesta/piano) & Antiphonal Dialogue
      labAudioEngine.playArchMelody(4, 2);
      const archSteps: Array<number | null> = [];
      labAudioEngine.playArchMelody(1, 4, {
        mirrorMode: 'inversion',
        scaleWorld: 'chromatic',
        timbre: 'strings',
        onStepChange: (step) => archSteps.push(step),
      });
      vi.advanceTimersByTime(3000);
      expect(archSteps).toContain(0);
      expect(archSteps).toContain(4);
      expect(archSteps[archSteps.length - 1]).toBeNull();

      labAudioEngine.playArchMelody(2, 5, {
        mirrorMode: 'palindrome',
        scaleWorld: 'night',
        timbre: 'celesta',
      });
      labAudioEngine.playArchMelody(3, 5, {
        mirrorMode: 'fibonacci',
        scaleWorld: 'acoustic',
        timbre: 'piano',
      });

      const antiphonalZones: Array<'left' | 'center' | 'right' | null> = [];
      labAudioEngine.playBartokAntiphonalDialogue((zone) =>
        antiphonalZones.push(zone),
      );
      vi.advanceTimersByTime(3500);
      expect(antiphonalZones).toEqual([
        'left',
        'center',
        'right',
        'center',
        null,
      ]);

      labAudioEngine.playSpatialStagePing(0.1);
      labAudioEngine.playSpatialStagePing(0.5);
      labAudioEngine.playSpatialStagePing(0.9);

      // 7. Haydn Surprise Timpani, Vivaldi 4 Seasons, Festive & Stage Voices, Chimes
      labAudioEngine.playHaydnSurprisePhrase('p');
      labAudioEngine.playHaydnSurprisePhrase('mf');
      labAudioEngine.playHaydnSurprisePhrase('ff');
      labAudioEngine.playVivaldiSeasonCue('spring');
      labAudioEngine.playVivaldiSeasonCue('summer');
      labAudioEngine.playVivaldiSeasonCue('autumn');
      labAudioEngine.playVivaldiSeasonCue('winter');
      labAudioEngine.playFestiveStageVoice('bach-trumpet');
      labAudioEngine.playFestiveStageVoice('corelli-pastorale');
      labAudioEngine.playFestiveStageVoice('puccini-clarinet');
      labAudioEngine.playFestiveStageVoice('dubrovay-cinema');
      labAudioEngine.playFeedbackChime('badge');
      labAudioEngine.playFeedbackChime('correct');
      labAudioEngine.playFeedbackChime('gentle');

      labAudioEngine.stopAll();
      expect(stats.oscillators).toBeGreaterThan(100);
      expect(stats.stops).toBeGreaterThan(0);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('minimális Web Audio mock mellett is biztonságosan lefut visszhang és szűrők nélkül (0 hiba)', () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const { Ctor, stats } = createMinimalMockAudioContextCtor();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: Ctor,
    });

    try {
      expect(() => {
        labAudioEngine.playPassacagliaLayers({
          layers: ['bass', 'counter', 'harmony', 'fugue'],
          strettoOffsetBeats: 2,
          stops: ['subbass16', 'principal8', 'trumpet8'],
          space: 'cathedral',
          variation: 'flowing',
          cadence: 'picardy',
        });
        labAudioEngine.playPianoNote(261.63);
        labAudioEngine.playAdagiettoMotif(9);
        labAudioEngine.playHemiolaPattern(true);
        labAudioEngine.playLisztTransformation('triumphant');
        labAudioEngine.playArchMelody(2, 5, {
          mirrorMode: 'fibonacci',
          scaleWorld: 'night',
          timbre: 'celesta',
        });
        labAudioEngine.playBartokAntiphonalDialogue();
        labAudioEngine.playSpatialStagePing(0.5);
        labAudioEngine.playHaydnSurprisePhrase('ff');
        labAudioEngine.playVivaldiSeasonCue('summer');
        labAudioEngine.playFestiveStageVoice('puccini-clarinet');
        labAudioEngine.playFestiveStageVoice('bach-trumpet');
        labAudioEngine.playFeedbackChime('badge');
        labAudioEngine.stopAll();
      }).not.toThrow();

      expect(stats.oscillators).toBeGreaterThan(20);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('némításkor (setMuted) nem indít új hangokat és leállítja a futó időzítőket', () => {
    vi.useFakeTimers();
    const { Ctor, stats } = createFullMockAudioContextCtor();
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      writable: true,
      value: Ctor,
    });

    const stepCb = vi.fn();
    labAudioEngine.playPassacagliaLayers({
      layers: ['bass'],
      strettoOffsetBeats: 2,
      cadence: 'minor',
      onStepChange: stepCb,
    });

    const oscAfterPlay = stats.oscillators;
    labAudioEngine.setMuted(true);
    vi.advanceTimersByTime(5000);
    // stopAll() immediately clears the UI playhead via onStepChange(null) and cancels all future beat timers
    expect(stepCb).toHaveBeenCalledTimes(1);
    expect(stepCb).toHaveBeenLastCalledWith(null);

    labAudioEngine.playPianoNote(440);
    expect(stats.oscillators).toBe(oscAfterPlay);
  });

  describe('WP30-A: v30 Sound Lab Audio Engine Methods', () => {
    it('playSacreRhythmMatrix megszólaltatja a polikordot, szinkronizálja a 16 lépést, és működik üres réteg-fallbackkel is', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        const steps: Array<number | null> = [];
        labAudioEngine.playSacreRhythmMatrix({
          accentSteps: [0, 3, 7, 9, 13],
          tempoBpm: 120,
          eMajorLayer: true,
          ebDom7Layer: true,
          onStepChange: (step) => steps.push(step),
        });

        expect(stats.oscillators).toBeGreaterThan(80);
        expect(stats.filters).toBeGreaterThan(20);
        expect(stats.convolvers).toBe(3);
        expect(stats.bufferSources).toBeGreaterThan(0);

        vi.advanceTimersByTime(5000);
        expect(steps[0]).toBe(0);
        expect(steps).toContain(15);
        expect(steps[steps.length - 1]).toBeNull();
        expect(steps.length).toBe(17);

        // Both layers disabled -> fallback pulse still schedules oscillators cleanly
        const oscBeforeFallback = stats.oscillators;
        labAudioEngine.playSacreRhythmMatrix({
          accentSteps: [0, 8],
          tempoBpm: 140,
          eMajorLayer: false,
          ebDom7Layer: false,
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeFallback);

        // Mid-playback stopAll cancels future steps and emits null immediately
        const cancelSteps: Array<number | null> = [];
        labAudioEngine.playSacreRhythmMatrix({
          accentSteps: [0, 4, 8, 12],
          tempoBpm: 100,
          eMajorLayer: true,
          ebDom7Layer: false,
          onStepChange: (step) => cancelSteps.push(step),
        });
        vi.advanceTimersByTime(100);
        labAudioEngine.stopAll();
        vi.advanceTimersByTime(6000);
        expect(cancelSteps[cancelSteps.length - 1]).toBeNull();
        expect(cancelSteps).not.toContain(15);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playRavelPalette mind a 4 állomáson lejátssza a zongora és a zenekari palettát (fallbackkel és haranggal)', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        const stations = ['promenade', 'castle', 'chicks', 'kiev'] as const;
        for (const station of stations) {
          const oscBeforePiano = stats.oscillators;
          labAudioEngine.playRavelPalette({
            station,
            mode: 'piano-1874',
            brass: false,
            woodwinds: false,
            strings: false,
            bells: false,
          });
          expect(stats.oscillators).toBeGreaterThan(oscBeforePiano);

          const steps: Array<number | null> = [];
          const oscBeforeOrch = stats.oscillators;
          labAudioEngine.playRavelPalette({
            station,
            mode: 'orchestra-1922',
            brass: true,
            woodwinds: true,
            strings: true,
            bells: true,
            onStepChange: (step) => steps.push(step),
          });
          expect(stats.oscillators).toBeGreaterThan(oscBeforeOrch);
          vi.advanceTimersByTime(6000);
          expect(steps[0]).toBe(0);
          expect(steps).toContain(7);
          expect(steps[steps.length - 1]).toBeNull();
        }

        // All 4 orchestration families off -> soft strings fallback still plays audio
        const oscBeforeFallback = stats.oscillators;
        labAudioEngine.playRavelPalette({
          station: 'kiev',
          mode: 'orchestra-1922',
          brass: false,
          woodwinds: false,
          strings: false,
          bells: false,
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeFallback);
        expect(stats.convolvers).toBe(3);
        expect(stats.filters).toBeGreaterThan(20);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playClarinoHarmonic és playTelemannClarinoPhrase pontos felhangokat és continuót ütemez', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        labAudioEngine.playClarinoHarmonic(8);
        expect(stats.oscillators).toBeGreaterThan(0);
        expect(stats.convolvers).toBe(3);

        // Clamping extreme partial numbers works safely without error
        labAudioEngine.playClarinoHarmonic(1);
        labAudioEngine.playClarinoHarmonic(22);

        const oscBeforeSolo = stats.oscillators;
        const fanfareSteps: Array<number | null> = [];
        labAudioEngine.playTelemannClarinoPhrase({
          mode: 'fanfare',
          continuo: false,
          onStepChange: (step) => fanfareSteps.push(step),
        });
        const soloDelta = stats.oscillators - oscBeforeSolo;
        vi.advanceTimersByTime(4000);
        expect(fanfareSteps).toEqual([0, 1, 2, 3, 4, 5, null]);

        const oscBeforeContinuo = stats.oscillators;
        const scaleSteps: Array<number | null> = [];
        labAudioEngine.playTelemannClarinoPhrase({
          mode: 'clarino-scale',
          continuo: true,
          onStepChange: (step) => scaleSteps.push(step),
        });
        const continuoDelta = stats.oscillators - oscBeforeContinuo;
        expect(continuoDelta).toBeGreaterThan(soloDelta);
        vi.advanceTimersByTime(4000);
        expect(scaleSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        const allegroSteps: Array<number | null> = [];
        labAudioEngine.playTelemannClarinoPhrase({
          mode: 'allegro',
          continuo: true,
          onStepChange: (step) => allegroSteps.push(step),
        });
        vi.advanceTimersByTime(4000);
        expect(allegroSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playSpecialInstrumentWorld mindhárom hangszervilágot lejátssza és szinkronizálja a lépéseket', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        // 1. Kodaly cimbalom (straight + bokazo snap)
        const cimbalomSteps: Array<number | null> = [];
        labAudioEngine.playSpecialInstrumentWorld({
          world: 'kodaly-cimbalom',
          tempoBpm: 112,
          bokazoSnap: true,
          onStepChange: (step) => cimbalomSteps.push(step),
        });
        vi.advanceTimersByTime(6000);
        expect(cimbalomSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        labAudioEngine.playSpecialInstrumentWorld({
          world: 'kodaly-cimbalom',
          tempoBpm: 96,
          bokazoSnap: false,
        });

        // 2. Tchaikovsky celesta / bass clarinet crossfade
        const celestaSteps: Array<number | null> = [];
        labAudioEngine.playSpecialInstrumentWorld({
          world: 'tchaikovsky-celesta',
          sparkleBalance: 75,
          onStepChange: (step) => celestaSteps.push(step),
        });
        vi.advanceTimersByTime(5000);
        expect(celestaSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        labAudioEngine.playSpecialInstrumentWorld({
          world: 'tchaikovsky-celesta',
          sparkleBalance: 0,
        });
        labAudioEngine.playSpecialInstrumentWorld({
          world: 'tchaikovsky-celesta',
          sparkleBalance: 100,
        });

        // 3. Leontovych bells (1 voice vs 4 voices, 16 steps = 4 authentic 3/4 bars)
        const oscBefore1 = stats.oscillators;
        labAudioEngine.playSpecialInstrumentWorld({
          world: 'leontovych-bells',
          bellVoices: 1,
        });
        const delta1 = stats.oscillators - oscBefore1;

        const oscBefore4 = stats.oscillators;
        const bellSteps: Array<number | null> = [];
        labAudioEngine.playSpecialInstrumentWorld({
          world: 'leontovych-bells',
          bellVoices: 4,
          onStepChange: (step) => bellSteps.push(step),
        });
        const delta4 = stats.oscillators - oscBefore4;
        expect(delta4).toBeGreaterThan(delta1);

        vi.advanceTimersByTime(8000);
        expect(bellSteps).toEqual([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, null,
        ]);
        expect(stats.convolvers).toBe(3);
        expect(stats.bufferSources).toBeGreaterThan(0);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('az 5 új publikus metódus tiszteletben tartja a setMuted(true) némítást és biztonságos minimális Web Audio mockkal is', () => {
      vi.useFakeTimers();
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      labAudioEngine.setMuted(true);
      const mutedCb = vi.fn();

      labAudioEngine.playSacreRhythmMatrix({
        accentSteps: [0, 4],
        tempoBpm: 120,
        eMajorLayer: true,
        ebDom7Layer: true,
        onStepChange: mutedCb,
      });
      labAudioEngine.playRavelPalette({
        station: 'promenade',
        mode: 'orchestra-1922',
        brass: true,
        woodwinds: true,
        strings: true,
        bells: true,
        onStepChange: mutedCb,
      });
      labAudioEngine.playClarinoHarmonic(10);
      labAudioEngine.playTelemannClarinoPhrase({
        mode: 'allegro',
        continuo: true,
        onStepChange: mutedCb,
      });
      labAudioEngine.playSpecialInstrumentWorld({
        world: 'leontovych-bells',
        bellVoices: 4,
        onStepChange: mutedCb,
      });

      vi.advanceTimersByTime(6000);
      expect(stats.oscillators).toBe(0);
      expect(mutedCb).not.toHaveBeenCalled();

      // Verify minimal mock fallback safety
      resetEngineInternalContext();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const minimal = createMinimalMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: minimal.Ctor,
      });

      try {
        expect(() => {
          labAudioEngine.playSacreRhythmMatrix({
            accentSteps: [0, 3, 9],
            tempoBpm: 132,
            eMajorLayer: true,
            ebDom7Layer: true,
          });
          labAudioEngine.playRavelPalette({
            station: 'kiev',
            mode: 'orchestra-1922',
            brass: true,
            woodwinds: true,
            strings: true,
            bells: true,
          });
          labAudioEngine.playClarinoHarmonic(12);
          labAudioEngine.playTelemannClarinoPhrase({
            mode: 'clarino-scale',
            continuo: true,
          });
          labAudioEngine.playSpecialInstrumentWorld({
            world: 'kodaly-cimbalom',
            bokazoSnap: true,
          });
          labAudioEngine.playSpecialInstrumentWorld({
            world: 'leontovych-bells',
            bellVoices: 4,
          });
          labAudioEngine.stopAll();
        }).not.toThrow();

        expect(minimal.stats.oscillators).toBeGreaterThan(20);
        expect(minimal.stats.stops).toBeGreaterThan(0);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });
  });

  describe('WP32-A: v32 Sound Lab Audio Engine Methods', () => {
    it('playBoleroSpectralOrgan megszólaltatja a 4 felhang-réteget, a kisdob-osztinátót, az E-dúr modulációt, a fallbacket és a stopAll megszakítást', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        const cSteps: Array<number | null> = [];
        const oscBeforeC = stats.oscillators;
        labAudioEngine.playBoleroSpectralOrgan({
          horn: true,
          celesta: true,
          piccolo2: true,
          piccolo1: true,
          snareOstinato: true,
          modulation: 'c-major',
          onStepChange: (step) => cSteps.push(step),
        });
        const cDelta = stats.oscillators - oscBeforeC;
        expect(cDelta).toBeGreaterThan(60);
        expect(stats.convolvers).toBe(3);
        expect(stats.bufferSources).toBeGreaterThan(0);

        vi.advanceTimersByTime(5000);
        expect(cSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        // E-major modulation adds finale trombone glissando + bass drum accent
        const eSteps: Array<number | null> = [];
        const oscBeforeE = stats.oscillators;
        labAudioEngine.playBoleroSpectralOrgan({
          horn: true,
          celesta: true,
          piccolo2: true,
          piccolo1: true,
          snareOstinato: true,
          modulation: 'e-major',
          onStepChange: (step) => eSteps.push(step),
        });
        const eDelta = stats.oscillators - oscBeforeE;
        expect(eDelta).toBeGreaterThan(cDelta);
        vi.advanceTimersByTime(5000);
        expect(eSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        // All 4 harmonic layers off -> graceful fallback with snare solo or soft horn + snare
        const oscBeforeSnareOnly = stats.oscillators;
        labAudioEngine.playBoleroSpectralOrgan({
          horn: false,
          celesta: false,
          piccolo2: false,
          piccolo1: false,
          snareOstinato: true,
          modulation: 'c-major',
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeSnareOnly);

        const oscBeforeAllOff = stats.oscillators;
        labAudioEngine.playBoleroSpectralOrgan({
          horn: false,
          celesta: false,
          piccolo2: false,
          piccolo1: false,
          snareOstinato: false,
          modulation: 'c-major',
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeAllOff);

        // Mid-playback stopAll cancels future steps and emits null immediately
        const cancelSteps: Array<number | null> = [];
        labAudioEngine.playBoleroSpectralOrgan({
          horn: true,
          celesta: false,
          piccolo2: false,
          piccolo1: false,
          snareOstinato: true,
          modulation: 'c-major',
          onStepChange: (step) => cancelSteps.push(step),
        });
        vi.advanceTimersByTime(100);
        labAudioEngine.stopAll();
        vi.advanceTimersByTime(5000);
        expect(cancelSteps[cancelSteps.length - 1]).toBeNull();
        expect(cancelSteps).not.toContain(7);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playTristanProkofievLab lejátssza a 3 Trisztán-feloldást, a Prokofjev eltolási fokozatokat és a Júlia-ablakot', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        // Tristan mode: all 3 resolution branches
        const e7Steps: Array<number | null> = [];
        const oscBeforeE7 = stats.oscillators;
        labAudioEngine.playTristanProkofievLab({
          mode: 'tristan',
          resolution: 'tristan-e7',
          onStepChange: (step) => e7Steps.push(step),
        });
        const e7Delta = stats.oscillators - oscBeforeE7;
        vi.advanceTimersByTime(6000);
        expect(e7Steps).toEqual([0, 1, 2, 3, null]);

        const deceptiveSteps: Array<number | null> = [];
        labAudioEngine.playTristanProkofievLab({
          mode: 'tristan',
          resolution: 'deceptive-f',
          onStepChange: (step) => deceptiveSteps.push(step),
        });
        vi.advanceTimersByTime(6000);
        expect(deceptiveSteps).toEqual([0, 1, 2, 3, null]);

        const liebestodSteps: Array<number | null> = [];
        const oscBeforeLiebestod = stats.oscillators;
        labAudioEngine.playTristanProkofievLab({
          mode: 'tristan',
          resolution: 'liebestod-b',
          onStepChange: (step) => liebestodSteps.push(step),
        });
        const liebestodDelta = stats.oscillators - oscBeforeLiebestod;
        expect(liebestodDelta).toBeGreaterThan(e7Delta);
        vi.advanceTimersByTime(6000);
        expect(liebestodSteps).toEqual([0, 1, 2, 3, null]);

        // Prokofiev mode: 0%, 50%, 100% wrong-note displacement + Juliet window
        const oscBeforeD0 = stats.oscillators;
        const prokSteps0: Array<number | null> = [];
        labAudioEngine.playTristanProkofievLab({
          mode: 'prokofiev',
          displacementPct: 0,
          onStepChange: (step) => prokSteps0.push(step),
        });
        const d0Delta = stats.oscillators - oscBeforeD0;
        vi.advanceTimersByTime(5000);
        expect(prokSteps0).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        const oscBeforeD50 = stats.oscillators;
        labAudioEngine.playTristanProkofievLab({
          mode: 'prokofiev',
          displacementPct: 50,
        });
        const d50Delta = stats.oscillators - oscBeforeD50;
        expect(d50Delta).toBeGreaterThan(d0Delta);

        const oscBeforeD100 = stats.oscillators;
        const prokSteps100: Array<number | null> = [];
        labAudioEngine.playTristanProkofievLab({
          mode: 'prokofiev',
          displacementPct: 100,
          onStepChange: (step) => prokSteps100.push(step),
        });
        const d100Delta = stats.oscillators - oscBeforeD100;
        expect(d100Delta).toBeGreaterThan(d50Delta);
        vi.advanceTimersByTime(5000);
        expect(prokSteps100).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        const julietSteps: Array<number | null> = [];
        const oscBeforeJuliet = stats.oscillators;
        labAudioEngine.playTristanProkofievLab({
          mode: 'prokofiev',
          julietWindow: true,
          onStepChange: (step) => julietSteps.push(step),
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeJuliet);
        vi.advanceTimersByTime(5000);
        expect(julietSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);

        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playZarathustraInterstellarCosmos megszólaltatja a 3 Zarathustra-hullámot, a bitonális zárlatot és a 4 Interstellar réteget', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        // 1. Zarathustra Sunrise waves 1, 2, 3
        const w1Steps: Array<number | null> = [];
        const oscBeforeW1 = stats.oscillators;
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-sunrise',
          sunriseWave: 1,
          onStepChange: (step) => w1Steps.push(step),
        });
        const w1Delta = stats.oscillators - oscBeforeW1;
        vi.advanceTimersByTime(6000);
        expect(w1Steps).toEqual([0, 1, 2, 3, 4, null]);

        const w2Steps: Array<number | null> = [];
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-sunrise',
          sunriseWave: 2,
          onStepChange: (step) => w2Steps.push(step),
        });
        vi.advanceTimersByTime(6000);
        expect(w2Steps).toEqual([0, 1, 2, 3, 4, null]);

        const w3Steps: Array<number | null> = [];
        const oscBeforeW3 = stats.oscillators;
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-sunrise',
          sunriseWave: 3,
          onStepChange: (step) => w3Steps.push(step),
        });
        const w3Delta = stats.oscillators - oscBeforeW3;
        expect(w3Delta).toBeGreaterThan(w1Delta);
        vi.advanceTimersByTime(6500);
        expect(w3Steps).toEqual([0, 1, 2, 3, 4, null]);

        // 2. Zarathustra Bitonal ending (solo B major, solo C pizzicato, both clashing, both-off fallback)
        const bitonalSteps: Array<number | null> = [];
        const oscBeforeSpirit = stats.oscillators;
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-bitonal',
          spiritBMajor: true,
          natureC: false,
        });
        const spiritDelta = stats.oscillators - oscBeforeSpirit;
        expect(spiritDelta).toBeGreaterThan(0);

        const oscBeforeNature = stats.oscillators;
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-bitonal',
          spiritBMajor: false,
          natureC: true,
        });
        expect(stats.oscillators).toBeGreaterThan(oscBeforeNature);

        const oscBeforeBoth = stats.oscillators;
        labAudioEngine.playZarathustraInterstellarCosmos({
          mode: 'zarathustra-bitonal',
          spiritBMajor: true,
          natureC: true,
          onStepChange: (step) => bitonalSteps.push(step),
        });
        expect(stats.oscillators - oscBeforeBoth).toBeGreaterThan(spiritDelta);
        vi.advanceTimersByTime(5000);
        expect(bitonalSteps).toEqual([0, 1, 2, 3, null]);

        // 3. Interstellar additive layers 1 -> 2 -> 3 -> 4
        const layerDeltas: number[] = [];
        const interSteps: Array<number | null> = [];
        for (const layerCount of [1, 2, 3, 4] as const) {
          const oscBefore = stats.oscillators;
          labAudioEngine.playZarathustraInterstellarCosmos({
            mode: 'interstellar',
            interstellarLayers: layerCount,
            onStepChange:
              layerCount === 4 ? (step) => interSteps.push(step) : undefined,
          });
          layerDeltas.push(stats.oscillators - oscBefore);
        }
        expect(layerDeltas[1]).toBeGreaterThan(layerDeltas[0]);
        expect(layerDeltas[2]).toBeGreaterThan(layerDeltas[1]);
        expect(layerDeltas[3]).toBeGreaterThan(layerDeltas[2]);

        vi.advanceTimersByTime(6000);
        expect(interSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, null]);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('playRachmaninoffBells és playSingleRachmaninoffBell kezeli a 3 szekciót, a 3 haranghangot és a pedálrezonancia-skálát', () => {
      vi.useFakeTimers();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      try {
        // Lento dry (0%) vs lush (100%)
        const lentoStepsDry: Array<number | null> = [];
        const oscBeforeDry = stats.oscillators;
        labAudioEngine.playRachmaninoffBells({
          section: 'lento',
          pedalResonancePct: 0,
          onStepChange: (step) => lentoStepsDry.push(step),
        });
        const dryDelta = stats.oscillators - oscBeforeDry;
        vi.advanceTimersByTime(7000);
        expect(lentoStepsDry).toEqual([0, 1, 2, 3, 4, 5, null]);

        const oscBeforeLush = stats.oscillators;
        labAudioEngine.playRachmaninoffBells({
          section: 'lento',
          pedalResonancePct: 100,
        });
        expect(stats.oscillators - oscBeforeLush).toBeGreaterThan(dryDelta);

        // Agitato 9-step continuous triplet surge
        const agitatoSteps: Array<number | null> = [];
        labAudioEngine.playRachmaninoffBells({
          section: 'agitato',
          pedalResonancePct: 65,
          onStepChange: (step) => agitatoSteps.push(step),
        });
        vi.advanceTimersByTime(6000);
        expect(agitatoSteps).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, null]);

        // Reprise 4-staff monumental sfff return
        const repriseSteps: Array<number | null> = [];
        labAudioEngine.playRachmaninoffBells({
          section: 'reprise-4staff',
          pedalResonancePct: 90,
          onStepChange: (step) => repriseSteps.push(step),
        });
        vi.advanceTimersByTime(8000);
        expect(repriseSteps).toEqual([0, 1, 2, 3, 4, 5, null]);

        // Single Russian bell strikes (A, G#, C#) at low vs high pedal resonance
        for (const pitch of ['A', 'G#', 'C#'] as const) {
          const oscLow = stats.oscillators;
          labAudioEngine.playSingleRachmaninoffBell(pitch, 0);
          const lowDelta = stats.oscillators - oscLow;
          expect(lowDelta).toBeGreaterThan(0);

          const oscHigh = stats.oscillators;
          labAudioEngine.playSingleRachmaninoffBell(pitch, 100);
          const highDelta = stats.oscillators - oscHigh;
          expect(highDelta).toBeGreaterThan(lowDelta);
        }

        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it('a WP32-A 5 új metódusa tiszteletben tartja a setMuted(true) némítást és hiba nélkül fut minimális Web Audio mockkal is', () => {
      vi.useFakeTimers();
      const { Ctor, stats } = createFullMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: Ctor,
      });

      labAudioEngine.setMuted(true);
      const mutedCb = vi.fn();

      labAudioEngine.playBoleroSpectralOrgan({
        horn: true,
        celesta: true,
        piccolo2: true,
        piccolo1: true,
        snareOstinato: true,
        modulation: 'e-major',
        onStepChange: mutedCb,
      });
      labAudioEngine.playTristanProkofievLab({
        mode: 'tristan',
        resolution: 'liebestod-b',
        onStepChange: mutedCb,
      });
      labAudioEngine.playZarathustraInterstellarCosmos({
        mode: 'interstellar',
        interstellarLayers: 4,
        onStepChange: mutedCb,
      });
      labAudioEngine.playRachmaninoffBells({
        section: 'reprise-4staff',
        pedalResonancePct: 80,
        onStepChange: mutedCb,
      });
      labAudioEngine.playSingleRachmaninoffBell('C#', 80);

      vi.advanceTimersByTime(8000);
      expect(stats.oscillators).toBe(0);
      expect(mutedCb).not.toHaveBeenCalled();

      // Verify minimal mock fallback safety across all 5 methods
      resetEngineInternalContext();
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      const minimal = createMinimalMockAudioContextCtor();
      Object.defineProperty(window, 'AudioContext', {
        configurable: true,
        writable: true,
        value: minimal.Ctor,
      });

      try {
        expect(() => {
          labAudioEngine.playBoleroSpectralOrgan({
            horn: true,
            celesta: true,
            piccolo2: true,
            piccolo1: true,
            snareOstinato: true,
            modulation: 'e-major',
          });
          labAudioEngine.playTristanProkofievLab({
            mode: 'tristan',
            resolution: 'liebestod-b',
          });
          labAudioEngine.playTristanProkofievLab({
            mode: 'prokofiev',
            displacementPct: 100,
          });
          labAudioEngine.playZarathustraInterstellarCosmos({
            mode: 'zarathustra-sunrise',
            sunriseWave: 3,
          });
          labAudioEngine.playZarathustraInterstellarCosmos({
            mode: 'interstellar',
            interstellarLayers: 4,
          });
          labAudioEngine.playRachmaninoffBells({
            section: 'reprise-4staff',
            pedalResonancePct: 100,
          });
          labAudioEngine.playSingleRachmaninoffBell('A', 75);
          labAudioEngine.stopAll();
        }).not.toThrow();

        expect(minimal.stats.oscillators).toBeGreaterThan(40);
        expect(minimal.stats.stops).toBeGreaterThan(0);
        expect(consoleErrorSpy).not.toHaveBeenCalled();
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });
  });
});
