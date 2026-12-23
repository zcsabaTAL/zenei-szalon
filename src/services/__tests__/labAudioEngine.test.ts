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
});
