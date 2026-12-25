export type PassacagliaLayerId = 'bass' | 'counter' | 'harmony' | 'fugue';

export type OrganStopId =
  | 'subbass16'
  | 'principal8'
  | 'flute4'
  | 'nazard223'
  | 'mixture'
  | 'trumpet8';

export type CathedralSpaceId = 'chapel' | 'salon' | 'cathedral';

export type PassacagliaVariationId = 'foundation' | 'flowing' | 'virtuoso';

export type PassacagliaCadenceId = 'minor' | 'picardy';

export interface PassacagliaPlayOptions {
  readonly layers: readonly PassacagliaLayerId[];
  readonly strettoOffsetBeats: 1 | 2 | 4;
  readonly stops?: readonly OrganStopId[];
  readonly space?: CathedralSpaceId;
  readonly variation?: PassacagliaVariationId;
  readonly cadence?: PassacagliaCadenceId;
  readonly tempoBpm?: number;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type LisztCharacterId = 'stormy' | 'lyrical' | 'triumphant';

export type ChordPlayMode = 'block' | 'arpeggio';

export type HaydnBoomLevel = 'p' | 'mf' | 'ff';

export type VivaldiSeasonCueId = 'spring' | 'summer' | 'autumn' | 'winter';

export type FestiveStageVoiceId =
  | 'bach-trumpet'
  | 'corelli-pastorale'
  | 'puccini-clarinet'
  | 'dubrovay-cinema';

export type FeedbackChimeKind = 'badge' | 'correct' | 'gentle';

export type BartokMirrorMode = 'palindrome' | 'inversion' | 'fibonacci';

export type BartokScaleWorld = 'chromatic' | 'acoustic' | 'night';

export type BartokTimbreId = 'strings' | 'celesta' | 'piano';

export interface BartokArchPlayOptions {
  readonly heightA: number;
  readonly heightB: number;
  readonly mirrorMode?: BartokMirrorMode;
  readonly scaleWorld?: BartokScaleWorld;
  readonly timbre?: BartokTimbreId;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export interface SacreRhythmPlayOptions {
  readonly accentSteps: readonly number[];
  readonly tempoBpm: number;
  readonly eMajorLayer: boolean;
  readonly ebDom7Layer: boolean;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type RavelStationId = 'promenade' | 'castle' | 'chicks' | 'kiev';
export type RavelScoreMode = 'piano-1874' | 'orchestra-1922';

export interface RavelPalettePlayOptions {
  readonly station: RavelStationId;
  readonly mode: RavelScoreMode;
  readonly brass: boolean;
  readonly woodwinds: boolean;
  readonly strings: boolean;
  readonly bells: boolean;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type ClarinoPhraseMode = 'fanfare' | 'clarino-scale' | 'allegro';

export interface TelemannClarinoPlayOptions {
  readonly mode: ClarinoPhraseMode;
  readonly continuo: boolean;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type SpecialInstrumentWorldId =
  | 'kodaly-cimbalom'
  | 'tchaikovsky-celesta'
  | 'leontovych-bells';

export interface SpecialInstrumentPlayOptions {
  readonly world: SpecialInstrumentWorldId;
  readonly tempoBpm?: number;
  readonly bokazoSnap?: boolean;
  readonly sparkleBalance?: number;
  readonly bellVoices?: 1 | 2 | 3 | 4;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type BoleroModulationId = 'c-major' | 'e-major';

export interface BoleroSpectralPlayOptions {
  readonly horn: boolean;
  readonly celesta: boolean;
  readonly piccolo2: boolean;
  readonly piccolo1: boolean;
  readonly snareOstinato: boolean;
  readonly modulation: BoleroModulationId;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type TristanResolutionId = 'tristan-e7' | 'deceptive-f' | 'liebestod-b';
export type ProkofievDisplacementPct = 0 | 50 | 100;

export interface TristanProkofievPlayOptions {
  readonly mode: 'tristan' | 'prokofiev';
  readonly resolution?: TristanResolutionId;
  readonly displacementPct?: ProkofievDisplacementPct;
  readonly julietWindow?: boolean;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type CosmosLabModeId =
  | 'zarathustra-sunrise'
  | 'zarathustra-bitonal'
  | 'interstellar';

export interface CosmosLabPlayOptions {
  readonly mode: CosmosLabModeId;
  readonly sunriseWave?: 1 | 2 | 3;
  readonly natureC?: boolean;
  readonly spiritBMajor?: boolean;
  readonly interstellarLayers?: 1 | 2 | 3 | 4;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

export type RachmaninoffBellSectionId = 'lento' | 'agitato' | 'reprise-4staff';
export type RachmaninoffBellPitchId = 'A' | 'G#' | 'C#';

export interface RachmaninoffBellsPlayOptions {
  readonly section: RachmaninoffBellSectionId;
  readonly pedalResonancePct: number;
  readonly onStepChange?: (stepIndex: number | null) => void;
}

type WindowWithWebkitAudio = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

interface ScheduledSource {
  readonly source: AudioScheduledSourceNode;
  readonly gain?: GainNode;
}

interface MasterAudioBus {
  readonly dryInput: GainNode;
  readonly reverbSends: Partial<Record<CathedralSpaceId, GainNode>>;
}

interface SpaceAcousticProfile {
  readonly durationSec: number;
  readonly decayRate: number;
  readonly dampingHz: number;
  readonly wetReturnGain: number;
  readonly defaultMix: number;
}

const SPACE_PROFILES: Readonly<Record<CathedralSpaceId, SpaceAcousticProfile>> =
  {
    chapel: {
      durationSec: 1.1,
      decayRate: 4.2,
      dampingHz: 4600,
      wetReturnGain: 0.42,
      defaultMix: 0.28,
    },
    salon: {
      durationSec: 1.85,
      decayRate: 3.1,
      dampingHz: 4000,
      wetReturnGain: 0.5,
      defaultMix: 0.36,
    },
    cathedral: {
      durationSec: 3.4,
      decayRate: 2.15,
      dampingHz: 3200,
      wetReturnGain: 0.62,
      defaultMix: 0.52,
    },
  };

const DEFAULT_ORGAN_STOPS: readonly OrganStopId[] = [
  'subbass16',
  'principal8',
  'flute4',
];

// Bach BWV 582 C minor 8-note passacaglia ostinato (C3 - G2 - C3 - D3 - Eb3 - F3 - G2 - C3)
const BACH_OSTINATO_HZ: readonly number[] = [
  130.81, 98.0, 130.81, 146.83, 155.56, 174.61, 98.0, 130.81,
];

// Baroque counter-melody above the C minor bass
const BACH_COUNTER_HZ: readonly number[] = [
  392.0, 349.23, 311.13, 293.66, 311.13, 349.23, 392.0, 523.25,
];

// Running eighth-note passing tones between counter-melody beats (flowing variation)
const BACH_FLOWING_PASSING_HZ: readonly number[] = [
  369.99, 329.63, 293.66, 311.13, 349.23, 392.0, 466.16, 493.88,
];

// Virtuoso sixteenth-note baroque figuration cells per ostinato beat
const BACH_VIRTUOSO_FIGURES_HZ: readonly (readonly [
  number,
  number,
  number,
  number,
])[] = [
  [392.0, 466.16, 523.25, 392.0],
  [349.23, 392.0, 493.88, 392.0],
  [311.13, 392.0, 523.25, 392.0],
  [293.66, 349.23, 493.88, 349.23],
  [311.13, 392.0, 523.25, 622.25],
  [349.23, 415.3, 523.25, 415.3],
  [392.0, 493.88, 587.33, 493.88],
  [523.25, 622.25, 587.33, 523.25],
];

// Warm chordal harmony voice
const BACH_HARMONY_HZ: readonly number[] = [
  261.63, 246.94, 261.63, 293.66, 311.13, 261.63, 246.94, 261.63,
];

// Fugue answer transposed a fifth higher (G minor)
const BACH_FUGUE_ANSWER_HZ: readonly number[] = [
  392.0, 293.66, 392.0, 440.0, 466.16, 523.25, 293.66, 392.0,
];

// Third stretto entry an octave above the bass (C4)
const BACH_FUGUE_THIRD_HZ: readonly number[] = [
  261.63, 196.0, 261.63, 293.66, 311.13, 349.23, 196.0, 261.63,
];

// Cadence voicings for BWV 582
const BACH_MINOR_CADENCE_HZ: readonly number[] = [
  65.41, 130.81, 196.0, 311.13, 392.0, 523.25,
];
const BACH_NEAPOLITAN_6TH_HZ: readonly number[] = [
  87.31, 138.59, 207.65, 349.23, 415.3,
];
const BACH_PICARDY_MAJOR_HZ: readonly number[] = [
  65.41, 130.81, 196.0, 261.63, 329.63, 392.0, 523.25,
];

// Mahler V. Adagietto opening F major string melody arch
const MAHLER_ADAGIETTO_MELODY_HZ: readonly number[] = [
  329.63, 349.23, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 261.63,
];

const MAHLER_HARP_CHORD_HZ: readonly number[] = [174.61, 220.0, 261.63, 349.23];

// Bartok arch-form pitch worlds (heights 1..5)
const BARTOK_SCALE_TABLES: Readonly<
  Record<
    BartokScaleWorld,
    {
      readonly pillarA: readonly number[];
      readonly pillarB: readonly number[];
      readonly centerC: number;
    }
  >
> = {
  // Sz. 106 I. movement chromatic fugue world centered on A - Eb tritone pole
  chromatic: {
    pillarA: [220.0, 233.08, 246.94, 261.63, 277.18],
    pillarB: [293.66, 311.13, 329.63, 349.23, 369.99],
    centerC: 622.25, // Eb5 tritone pole
  },
  // Bartokian Lydian-Mixolydian acoustic scale (A - B - C# - D# - E - F# - G)
  acoustic: {
    pillarA: [220.0, 246.94, 277.18, 311.13, 329.63],
    pillarB: [329.63, 369.99, 392.0, 440.0, 493.88],
    centerC: 622.25, // D#5 bright Lydian peak
  },
  // Atmospheric Night Music wide intervals with high crystalline shimmer
  night: {
    pillarA: [220.0, 261.63, 311.13, 369.99, 440.0],
    pillarB: [369.99, 440.0, 523.25, 622.25, 739.99],
    centerC: 880.0, // A5 starlight peak
  },
};

// Stravinsky: The Rite of Spring (Augurs of Spring, Rehearsal 13) iconic polychord layers:
// Lower strings hold Fb/E major (E2-B2-E3-G#3) beneath upper violins/violas/horns Eb7 (Eb4-G4-Bb4-Db5)
const SACRE_E_MAJOR_HZ: readonly number[] = [82.41, 123.47, 164.81, 207.65];
const SACRE_EB_DOM7_HZ: readonly number[] = [311.13, 392.0, 466.16, 554.37];

// Mussorgsky / Ravel: Pictures at an Exhibition 8-step station motifs
const RAVEL_STATION_DATA: Readonly<
  Record<
    RavelStationId,
    {
      readonly melodyHz: readonly number[];
      readonly bassHz: readonly number[];
      readonly stepSec: number;
    }
  >
> = {
  promenade: {
    melodyHz: [392.0, 349.23, 466.16, 523.25, 698.46, 587.33, 523.25, 466.16],
    bassHz: [116.54, 174.61, 116.54, 130.81, 174.61, 146.83, 130.81, 116.54],
    stepSec: 0.36,
  },
  castle: {
    melodyHz: [293.66, 311.13, 392.0, 369.99, 293.66, 261.63, 233.08, 196.0],
    bassHz: [98.0, 98.0, 98.0, 146.83, 98.0, 130.81, 116.54, 98.0],
    stepSec: 0.44,
  },
  chicks: {
    melodyHz: [932.33, 880.0, 698.46, 587.33, 932.33, 1046.5, 880.0, 698.46],
    bassHz: [174.61, 261.63, 174.61, 233.08, 174.61, 261.63, 220.0, 174.61],
    stepSec: 0.21,
  },
  kiev: {
    melodyHz: [311.13, 466.16, 392.0, 415.3, 349.23, 392.0, 311.13, 622.25],
    bassHz: [77.78, 116.54, 98.0, 103.83, 116.54, 98.0, 77.78, 77.78],
    stepSec: 0.48,
  },
};

// Telemann natural Baroque trumpet in D fundamental (D2 = 73.42 Hz)
const NATURAL_TRUMPET_D2_HZ = 73.42;

const TELEMANN_CLARINO_PHRASES: Readonly<
  Record<
    ClarinoPhraseMode,
    {
      readonly partials: readonly number[];
      readonly stepSec: number;
      readonly finalDurSec: number;
    }
  >
> = {
  fanfare: {
    partials: [2, 3, 4, 5, 6, 8],
    stepSec: 0.34,
    finalDurSec: 0.72,
  },
  'clarino-scale': {
    partials: [8, 9, 10, 11, 12, 13, 15, 16],
    stepSec: 0.25,
    finalDurSec: 0.64,
  },
  allegro: {
    partials: [8, 10, 12, 16, 15, 12, 10, 8],
    stepSec: 0.22,
    finalDurSec: 0.58,
  },
};

// Special instrument worlds motifs
const KODALY_VERBUNKOS_HZ: readonly number[] = [
  293.66, 329.63, 349.23, 415.3, 440.0, 466.16, 415.3, 440.0,
];
const KODALY_BASS_HZ: readonly number[] = [
  73.42, 110.0, 73.42, 110.0, 146.83, 110.0, 110.0, 73.42,
];

const TCHAIKOVSKY_CELESTA_HZ: readonly number[] = [
  783.99, 659.25, 783.99, 739.99, 622.25, 659.25, 587.33, 587.33,
];
const TCHAIKOVSKY_BASS_CLARINET_HZ: readonly number[] = [
  164.81, 123.47, 164.81, 146.83, 123.47, 164.81, 123.47, 164.81,
];

const LEONTOVYCH_SOPRANO_CELL_HZ: readonly number[] = [
  466.16, 440.0, 466.16, 392.0,
];
const LEONTOVYCH_ALTO_CELL_HZ: readonly number[] = [
  392.0, 349.23, 392.0, 311.13,
];
const LEONTOVYCH_TENOR_LINE_HZ: readonly number[] = [
  293.66, 261.63, 233.08, 220.0,
];
const LEONTOVYCH_BASS_BELLS_HZ: readonly number[] = [
  98.0, 87.31, 77.78, 73.42,
];

// Wave 32 (v32) acoustic laboratory pitch tables
// Ravel Bolero Rehearsal 8 Theme A in C major (transposed up a major third for E major)
const BOLERO_C_MAJOR_HZ: readonly number[] = [
  261.63, 246.94, 261.63, 293.66, 261.63, 246.94, 220.0, 261.63,
];
const MAJOR_THIRD_RATIO = Math.pow(2, 4 / 12);

// Wagner Tristan und Isolde Prelude: cello motif, Tristan chord, oboe chromatic sigh, resolutions
const TRISTAN_CHORD_HZ: readonly number[] = [174.61, 246.94, 311.13, 415.3];
const TRISTAN_OBOE_SIGH_HZ: readonly number[] = [415.3, 440.0, 466.16, 493.88];
const TRISTAN_E7_CHORD_HZ: readonly number[] = [164.81, 207.65, 246.94, 293.66];
const TRISTAN_DECEPTIVE_F_HZ: readonly number[] = [
  87.31, 130.81, 174.61, 220.0, 261.63,
];
const TRISTAN_LIEBESTOD_B_HZ: readonly number[] = [
  123.47, 185.0, 246.94, 311.13, 369.99, 493.88,
];

// Prokofiev Romeo and Juliet: Dance of the Knights (e-moll) + Juliet B-section window
const PROKOFIEV_DIATONIC_HZ: readonly number[] = [
  329.63, 392.0, 493.88, 392.0, 329.63, 246.94, 293.66, 329.63,
];
const PROKOFIEV_HALF_DISPLACED_HZ: readonly number[] = [
  329.63, 392.0, 523.25, 392.0, 311.13, 246.94, 311.13, 329.63,
];
const PROKOFIEV_FULL_DISPLACED_HZ: readonly number[] = [
  329.63, 392.0, 523.25, 493.88, 311.13, 233.08, 311.13, 329.63,
];
const PROKOFIEV_BASS_OSTINATO_HZ: readonly number[] = [
  82.41, 123.47, 98.0, 123.47, 82.41, 116.54, 73.42, 82.41,
];
const PROKOFIEV_TENOR_SAX_HZ: readonly number[] = [
  164.81, 196.0, 233.08, 246.94, 155.56, 185.0, 155.56, 164.81,
];
const PROKOFIEV_JULIET_FLUTE_HZ: readonly number[] = [
  493.88, 587.33, 739.99, 659.25, 587.33, 554.37, 493.88, 369.99,
];
const PROKOFIEV_JULIET_BASS_HZ: readonly number[] = [
  123.47, 146.83, 185.0, 164.81, 146.83, 138.59, 123.47, 185.0,
];

// Richard Strauss Also sprach Zarathustra + Hans Zimmer Interstellar pitch tables
const ZARATHUSTRA_TRUMPET_FANFARE_HZ: readonly number[] = [
  261.63, 392.0, 523.25,
];
const ZARATHUSTRA_SPIRIT_B_HZ: readonly number[] = [
  493.88, 622.25, 739.99, 987.77,
];
const ZARATHUSTRA_NATURE_C_HZ: readonly number[] = [
  65.41, 98.0, 65.41, 65.41,
];

const INTERSTELLAR_MOTIF_HZ: readonly number[] = [
  440.0, 659.25, 493.88, 659.25, 523.25, 659.25, 493.88, 659.25,
];
const INTERSTELLAR_PEDAL_HZ: readonly number[] = [
  43.65, 43.65, 49.0, 49.0, 55.0, 55.0, 41.2, 41.2,
];
const INTERSTELLAR_ARPEGGIO_CHORDS_HZ: readonly (readonly number[])[] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63], // G6
  [220.0, 261.63, 329.63, 440.0], // Am
  [196.0, 246.94, 329.63, 392.0], // Em/G
];

// Rachmaninoff Prelude in C-sharp minor Op. 3 No. 2 Russian bell octaves
const RACHMANINOFF_BELL_OCTAVES: Readonly<
  Record<
    RachmaninoffBellPitchId,
    {
      readonly subHz: number;
      readonly lowHz: number;
      readonly highHz: number;
    }
  >
> = {
  A: { subHz: 55.0, lowHz: 110.0, highHz: 220.0 },
  'G#': { subHz: 51.91, lowHz: 103.83, highHz: 207.65 },
  'C#': { subHz: 34.65, lowHz: 69.3, highHz: 138.59 },
};
const RACHMANINOFF_AGITATO_TOP_HZ: readonly number[] = [
  277.18, 311.13, 329.63, 369.99, 392.0, 415.3, 440.0, 523.25, 554.37,
];
const RACHMANINOFF_AGITATO_INNER_HZ: readonly number[] = [
  207.65, 220.0, 246.94, 277.18, 293.66, 311.13, 329.63, 415.3, 415.3,
];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function setParamValue(
  param: AudioParam | undefined,
  value: number,
  time: number,
): void {
  if (!param) {
    return;
  }
  if (typeof param.setValueAtTime === 'function') {
    param.setValueAtTime(value, time);
  } else {
    param.value = value;
  }
}

function createHallImpulseResponse(
  ctx: AudioContext,
  durationSec: number,
  decayRate: number,
  dampingHz: number,
): AudioBuffer | null {
  if (typeof ctx.createBuffer !== 'function') {
    return null;
  }
  try {
    const sampleRate = clamp(ctx.sampleRate || 44100, 8000, 96000);
    const length = Math.max(64, Math.floor(sampleRate * durationSec));
    const buffer = ctx.createBuffer(2, length, sampleRate);

    // Deterministic stereo early-reflection taps (in seconds, amplitude, stereo bias)
    const earlyTaps: readonly {
      readonly delaySec: number;
      readonly gain: number;
      readonly leftBias: number;
    }[] = [
      { delaySec: 0.014, gain: 0.48, leftBias: 0.65 },
      { delaySec: 0.023, gain: 0.42, leftBias: 0.35 },
      { delaySec: 0.034, gain: 0.34, leftBias: 0.62 },
      { delaySec: 0.047, gain: 0.28, leftBias: 0.38 },
      { delaySec: 0.061, gain: 0.22, leftBias: 0.58 },
      { delaySec: 0.076, gain: 0.17, leftBias: 0.42 },
    ];

    const baseAlpha = clamp((2 * Math.PI * dampingHz) / sampleRate, 0.04, 0.82);

    for (let ch = 0; ch < 2; ch += 1) {
      const channel = buffer.getChannelData(ch);
      // Simple deterministic LCG per channel for warm decorrelated stereo diffusion
      let seed = ch === 0 ? 0x1a2b3c4d : 0x5e6f7a8b;
      let lpState = 0;
      let lpState2 = 0;

      for (let i = 0; i < length; i += 1) {
        const progress = i / length;
        const envelope = Math.exp(-decayRate * progress);
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        const white = (seed / 0xffffffff) * 2 - 1;

        // Progressive high-frequency air absorption over the reverb tail
        const dynamicAlpha = baseAlpha * (1 - 0.62 * progress);
        lpState += dynamicAlpha * (white - lpState);
        lpState2 += dynamicAlpha * 0.75 * (lpState - lpState2);

        // Smooth fade-in over first 10ms so diffuse tail never clicks
        const fadeIn = i < sampleRate * 0.01 ? i / (sampleRate * 0.01) : 1;
        channel[i] = lpState2 * envelope * fadeIn * 0.52;
      }

      for (const tap of earlyTaps) {
        const tapIdx = Math.floor(tap.delaySec * sampleRate);
        if (tapIdx > 0 && tapIdx < length - 2) {
          const chGain = ch === 0 ? tap.leftBias : 1 - tap.leftBias;
          const amp = tap.gain * chGain * 0.55;
          channel[tapIdx] = (channel[tapIdx] ?? 0) + amp;
          channel[tapIdx + 1] = (channel[tapIdx + 1] ?? 0) + amp * 0.45;
        }
      }
    }

    return buffer;
  } catch {
    return null;
  }
}

class SoundLabAudioEngine {
  private ctx: AudioContext | null = null;
  private busCtx: AudioContext | null = null;
  private masterBus: MasterAudioBus | null = null;
  private noiseBufferCtx: AudioContext | null = null;
  private sharedNoiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private readonly activeSources = new Set<ScheduledSource>();
  private readonly activeTimers = new Set<ReturnType<typeof setTimeout>>();
  private activeStepClearCallback: (() => void) | null = null;

  private getAudioContextConstructor(): typeof AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const win = window as WindowWithWebkitAudio;
    return win.AudioContext ?? win.webkitAudioContext ?? null;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted) {
      return null;
    }
    if (!this.ctx) {
      const AudioCtor = this.getAudioContextConstructor();
      if (!AudioCtor) {
        return null;
      }
      try {
        this.ctx = new AudioCtor();
      } catch {
        return null;
      }
    }
    if (
      this.ctx.state === 'suspended' &&
      typeof this.ctx.resume === 'function'
    ) {
      void this.ctx.resume().catch(() => {
        // Ignore browser autoplay resume rejection when triggered outside gesture.
      });
    }
    return this.ctx;
  }

  private ensureMasterBus(ctx: AudioContext): MasterAudioBus | null {
    if (this.masterBus && this.busCtx === ctx) {
      return this.masterBus;
    }

    try {
      const dryInput = ctx.createGain();
      dryInput.gain.value = 1;

      const masterOut = ctx.createGain();
      masterOut.gain.value = 0.92;
      masterOut.connect(ctx.destination);

      let glueTarget: AudioNode = masterOut;

      if (typeof ctx.createBiquadFilter === 'function') {
        const airLowpass = ctx.createBiquadFilter();
        airLowpass.type = 'lowpass';
        setParamValue(airLowpass.frequency, 8800, ctx.currentTime);
        setParamValue(airLowpass.Q, 0.65, ctx.currentTime);
        airLowpass.connect(masterOut);

        const warmLowShelf = ctx.createBiquadFilter();
        warmLowShelf.type = 'lowshelf';
        setParamValue(warmLowShelf.frequency, 160, ctx.currentTime);
        setParamValue(warmLowShelf.gain, 2.2, ctx.currentTime);
        warmLowShelf.connect(airLowpass);

        glueTarget = warmLowShelf;
      }

      if (typeof ctx.createDynamicsCompressor === 'function') {
        const compressor = ctx.createDynamicsCompressor();
        setParamValue(compressor.threshold, -14, ctx.currentTime);
        setParamValue(compressor.knee, 18, ctx.currentTime);
        setParamValue(compressor.ratio, 4, ctx.currentTime);
        setParamValue(compressor.attack, 0.006, ctx.currentTime);
        setParamValue(compressor.release, 0.16, ctx.currentTime);
        compressor.connect(glueTarget);
        glueTarget = compressor;
      }

      dryInput.connect(glueTarget);

      const reverbSends: Partial<Record<CathedralSpaceId, GainNode>> = {};
      if (
        typeof ctx.createConvolver === 'function' &&
        typeof ctx.createBuffer === 'function'
      ) {
        const spaces: readonly CathedralSpaceId[] = [
          'chapel',
          'salon',
          'cathedral',
        ];
        for (const spaceId of spaces) {
          const profile = SPACE_PROFILES[spaceId];
          const ir = createHallImpulseResponse(
            ctx,
            profile.durationSec,
            profile.decayRate,
            profile.dampingHz,
          );
          if (!ir) {
            continue;
          }
          const sendGain = ctx.createGain();
          sendGain.gain.value = 1;
          const convolver = ctx.createConvolver();
          convolver.buffer = ir;
          const wetReturn = ctx.createGain();
          wetReturn.gain.value = profile.wetReturnGain;

          sendGain.connect(convolver);
          convolver.connect(wetReturn);
          wetReturn.connect(glueTarget);
          reverbSends[spaceId] = sendGain;
        }
      }

      this.busCtx = ctx;
      this.masterBus = { dryInput, reverbSends };
      return this.masterBus;
    } catch {
      return null;
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
    if (this.sharedNoiseBuffer && this.noiseBufferCtx === ctx) {
      return this.sharedNoiseBuffer;
    }
    if (typeof ctx.createBuffer !== 'function') {
      return null;
    }
    try {
      const sampleRate = clamp(ctx.sampleRate || 44100, 8000, 96000);
      const length = Math.max(64, Math.floor(sampleRate * 0.25));
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const channel = buffer.getChannelData(0);
      let seed = 0x2468ace1;
      for (let i = 0; i < length; i += 1) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        channel[i] = (seed / 0xffffffff) * 2 - 1;
      }
      this.noiseBufferCtx = ctx;
      this.sharedNoiseBuffer = buffer;
      return buffer;
    } catch {
      return null;
    }
  }

  private registerSource(
    source: AudioScheduledSourceNode,
    gain?: GainNode,
  ): void {
    const entry: ScheduledSource = { source, gain };
    this.activeSources.add(entry);
    source.onended = () => {
      this.activeSources.delete(entry);
    };
  }

  private scheduleTimer(delayMs: number, fn: () => void): void {
    const timer = setTimeout(() => {
      this.activeTimers.delete(timer);
      fn();
    }, Math.max(0, Math.round(delayMs)));
    this.activeTimers.add(timer);
  }

  private routeOutput(
    ctx: AudioContext,
    node: AudioNode,
    options?: {
      readonly startAt?: number;
      readonly pan?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
    },
  ): void {
    let tailNode: AudioNode = node;
    const startAt = options?.startAt ?? ctx.currentTime;

    if (
      typeof options?.pan === 'number' &&
      typeof ctx.createStereoPanner === 'function'
    ) {
      try {
        const panner = ctx.createStereoPanner();
        setParamValue(panner.pan, clamp(options.pan, -1, 1), startAt);
        tailNode.connect(panner);
        tailNode = panner;
      } catch {
        // Ignore stereo panner failure on partial mocks.
      }
    }

    const bus = this.ensureMasterBus(ctx);
    if (!bus) {
      tailNode.connect(ctx.destination);
      return;
    }

    tailNode.connect(bus.dryInput);

    const space = options?.space ?? 'salon';
    const reverbMix = options?.reverbMix ?? SPACE_PROFILES[space].defaultMix;
    const reverbSend = bus.reverbSends[space];
    if (reverbSend && reverbMix > 0.001) {
      try {
        const send = ctx.createGain();
        setParamValue(send.gain, clamp(reverbMix, 0, 1), startAt);
        tailNode.connect(send);
        send.connect(reverbSend);
      } catch {
        // Ignore send routing failure on partial mocks.
      }
    }
  }

  private scheduleNoiseTransient(
    ctx: AudioContext,
    options: {
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly filterType: BiquadFilterType;
      readonly filterFreqHz: number;
      readonly filterQ?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
      readonly pan?: number;
    },
  ): void {
    if (
      typeof ctx.createBufferSource !== 'function' ||
      typeof ctx.createBiquadFilter !== 'function'
    ) {
      return;
    }
    const noiseBuffer = this.getNoiseBuffer(ctx);
    if (!noiseBuffer) {
      return;
    }
    try {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = options.filterType;
      setParamValue(
        filter.frequency,
        clamp(options.filterFreqHz, 80, 12000),
        options.startAt,
      );
      if (typeof options.filterQ === 'number') {
        setParamValue(filter.Q, options.filterQ, options.startAt);
      }

      const gain = ctx.createGain();
      const peak = Math.max(0.0008, options.peakGain);
      const dur = Math.max(0.008, options.durationSec);
      gain.gain.setValueAtTime(0.0001, options.startAt);
      gain.gain.linearRampToValueAtTime(
        peak,
        options.startAt + Math.min(0.004, dur * 0.25),
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, options.startAt + dur);

      src.connect(filter);
      filter.connect(gain);
      this.routeOutput(ctx, gain, {
        startAt: options.startAt,
        pan: options.pan,
        space: options.space ?? 'salon',
        reverbMix: options.reverbMix ?? 0.16,
      });

      this.registerSource(src, gain);
      src.start(options.startAt);
      src.stop(options.startAt + dur + 0.015);
    } catch {
      // Gracefully ignore noise-transient failure in minimal mocks.
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopAll();
    }
  }

  stopAll(): void {
    for (const timer of this.activeTimers) {
      clearTimeout(timer);
    }
    this.activeTimers.clear();

    if (this.activeStepClearCallback) {
      const clearStep = this.activeStepClearCallback;
      this.activeStepClearCallback = null;
      try {
        clearStep();
      } catch {
        // Ignore callback cleanup error during unmount.
      }
    }

    const now = this.ctx?.currentTime ?? 0;
    for (const entry of this.activeSources) {
      try {
        if (entry.gain) {
          entry.gain.gain.cancelScheduledValues(now);
          if (typeof entry.gain.gain.setTargetAtTime === 'function') {
            entry.gain.gain.setTargetAtTime(0.0001, now, 0.015);
          } else {
            entry.gain.gain.setValueAtTime(0.0001, now);
          }
        }
        entry.source.stop(now + 0.055);
      } catch {
        // Ignore already stopped sources.
      }
    }
    this.activeSources.clear();
  }

  private scheduleTone(
    ctx: AudioContext,
    options: {
      readonly freqHz: number;
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly wave: OscillatorType;
      readonly attackSec?: number;
      readonly releaseSec?: number;
      readonly detuneCents?: number;
      readonly pan?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
    },
  ): void {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = options.wave;
      setParamValue(osc.frequency, options.freqHz, options.startAt);
      if (typeof options.detuneCents === 'number' && osc.detune) {
        setParamValue(osc.detune, options.detuneCents, options.startAt);
      }

      const attack = Math.min(
        options.attackSec ?? 0.03,
        options.durationSec * 0.4,
      );
      const release = Math.min(
        options.releaseSec ?? 0.08,
        options.durationSec * 0.5,
      );
      const sustainEnd = Math.max(
        options.startAt + attack,
        options.startAt + options.durationSec - release,
      );

      gain.gain.setValueAtTime(0.0001, options.startAt);
      gain.gain.linearRampToValueAtTime(
        Math.max(0.001, options.peakGain),
        options.startAt + attack,
      );
      gain.gain.setValueAtTime(Math.max(0.001, options.peakGain), sustainEnd);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        options.startAt + options.durationSec,
      );

      osc.connect(gain);
      this.routeOutput(ctx, gain, {
        startAt: options.startAt,
        pan: options.pan,
        space: options.space ?? 'salon',
        reverbMix: options.reverbMix ?? 0.24,
      });

      this.registerSource(osc, gain);
      osc.start(options.startAt);
      osc.stop(options.startAt + options.durationSec + 0.02);
    } catch {
      // Gracefully ignore partial Web Audio implementations.
    }
  }

  private schedulePianoVoice(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    options?: {
      readonly brightness?: number;
      readonly pan?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
    },
  ): void {
    const safeDuration = Math.max(0.18, durationSec);
    const brightness = options?.brightness ?? 1.0;
    const space = options?.space ?? 'salon';
    const reverbMix = options?.reverbMix ?? 0.26;

    try {
      const voiceGain = ctx.createGain();
      const attack = 0.008;
      const decayTarget = Math.max(0.001, peakGain * 0.52);

      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + attack,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        decayTarget,
        startAt + Math.min(0.28, safeDuration * 0.45),
      );
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const toneFilter = ctx.createBiquadFilter();
        toneFilter.type = 'lowpass';
        const openHz = clamp(freqHz * 6.0 * brightness, 900, 9600);
        const warmHz = clamp(freqHz * 2.2 * brightness, 420, 4200);
        toneFilter.frequency.setValueAtTime(openHz, startAt);
        toneFilter.frequency.exponentialRampToValueAtTime(
          warmHz,
          startAt + Math.min(0.55, safeDuration * 0.72),
        );
        setParamValue(toneFilter.Q, 0.7, startAt);
        toneFilter.connect(voiceGain);
        inputTarget = toneFilter;
      }

      const partials: readonly {
        readonly ratio: number;
        readonly detuneCents: number;
        readonly wave: OscillatorType;
        readonly level: number;
        readonly lenScale: number;
      }[] = [
        {
          ratio: 1,
          detuneCents: -1.8,
          wave: 'triangle',
          level: 0.44,
          lenScale: 1.0,
        },
        {
          ratio: 1,
          detuneCents: 1.8,
          wave: 'triangle',
          level: 0.42,
          lenScale: 1.0,
        },
        {
          ratio: 1,
          detuneCents: 0,
          wave: 'sine',
          level: 0.34,
          lenScale: 0.96,
        },
        {
          ratio: 2,
          detuneCents: 0.7,
          wave: 'sine',
          level: 0.22,
          lenScale: 0.62,
        },
        {
          ratio: 3,
          detuneCents: -0.9,
          wave: 'sine',
          level: 0.08,
          lenScale: 0.42,
        },
      ];

      for (const partial of partials) {
        const osc = ctx.createOscillator();
        const pGain = ctx.createGain();
        osc.type = partial.wave;
        setParamValue(osc.frequency, freqHz * partial.ratio, startAt);
        if (osc.detune) {
          setParamValue(osc.detune, partial.detuneCents, startAt);
        }
        pGain.gain.setValueAtTime(partial.level, startAt);
        osc.connect(pGain);
        pGain.connect(inputTarget);

        this.registerSource(osc, voiceGain);
        osc.start(startAt);
        osc.stop(startAt + safeDuration * partial.lenScale + 0.025);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan: options?.pan,
        space,
        reverbMix,
      });
    } catch {
      // Fallback to simple tone if partial Web Audio mock lacks features.
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'triangle',
        attackSec: 0.01,
        releaseSec: safeDuration * 0.48,
        pan: options?.pan,
        space,
        reverbMix,
      });
    }

    // Subtle 10ms felt-hammer attack transient
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.012,
      peakGain: peakGain * 0.14 * brightness,
      filterType: 'bandpass',
      filterFreqHz: clamp(freqHz * 3.5, 900, 3200),
      filterQ: 1.6,
      space,
      reverbMix: reverbMix * 0.6,
      pan: options?.pan,
    });
  }

  private schedulePipeOrganNote(
    ctx: AudioContext,
    options: {
      readonly freqHz: number;
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly stops?: readonly OrganStopId[];
      readonly space?: CathedralSpaceId;
      readonly pan?: number;
    },
  ): void {
    const activeStops =
      options.stops && options.stops.length > 0
        ? options.stops
        : DEFAULT_ORGAN_STOPS;
    const stopSet = new Set(activeStops);
    const space = options.space ?? 'cathedral';
    const reverbMix = SPACE_PROFILES[space].defaultMix;
    const safeDuration = Math.max(0.14, options.durationSec);
    // Gentle polyphonic stop normalization so 6-stop Tutti sounds grand without harshness
    const stopScale = 1 / Math.sqrt(Math.max(1, stopSet.size * 0.62));
    const scaledGain = options.peakGain * stopScale;

    try {
      const voiceGain = ctx.createGain();
      const attack = Math.min(0.032, safeDuration * 0.28);
      const release = Math.min(0.095, safeDuration * 0.42);
      const sustainEnd = Math.max(
        options.startAt + attack,
        options.startAt + safeDuration - release,
      );

      voiceGain.gain.setValueAtTime(0.0001, options.startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, scaledGain),
        options.startAt + attack,
      );
      voiceGain.gain.setValueAtTime(Math.max(0.001, scaledGain), sustainEnd);
      voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        options.startAt + safeDuration,
      );

      const addPipeOsc = (
        freq: number,
        wave: OscillatorType,
        level: number,
        detuneCents: number,
        target: AudioNode,
      ) => {
        if (freq < 28 || freq > 14000) {
          return;
        }
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        setParamValue(osc.frequency, freq, options.startAt);
        if (osc.detune) {
          setParamValue(osc.detune, detuneCents, options.startAt);
        }
        g.gain.setValueAtTime(level, options.startAt);
        osc.connect(g);
        g.connect(target);
        this.registerSource(osc, voiceGain);
        osc.start(options.startAt);
        osc.stop(options.startAt + safeDuration + 0.03);
      };

      const canFilter = typeof ctx.createBiquadFilter === 'function';

      // 16' Subbass: octave-below wooden foundation
      if (stopSet.has('subbass16')) {
        let subTarget: AudioNode = voiceGain;
        if (canFilter) {
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          setParamValue(
            lp.frequency,
            clamp(options.freqHz * 2.6, 320, 1800),
            options.startAt,
          );
          lp.connect(voiceGain);
          subTarget = lp;
        }
        addPipeOsc(options.freqHz * 0.5, 'sine', 0.56, 0, subTarget);
        addPipeOsc(options.freqHz * 0.5, 'triangle', 0.24, 1.5, subTarget);
      }

      // 8' Principal: warm baroque chorus rank (detuned unison + 2x/3x harmonics)
      if (stopSet.has('principal8')) {
        let prinTarget: AudioNode = voiceGain;
        if (canFilter) {
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          setParamValue(
            lp.frequency,
            clamp(options.freqHz * 5.2, 1200, 5200),
            options.startAt,
          );
          setParamValue(lp.Q, 0.75, options.startAt);
          lp.connect(voiceGain);
          prinTarget = lp;
        }
        addPipeOsc(options.freqHz, 'triangle', 0.48, -2.0, prinTarget);
        addPipeOsc(options.freqHz, 'triangle', 0.46, 2.0, prinTarget);
        addPipeOsc(options.freqHz * 2, 'sine', 0.26, 0.5, prinTarget);
        addPipeOsc(options.freqHz * 3, 'sine', 0.11, -0.8, prinTarget);
      }

      // 4' Oktav / Flute: airy wooden octave pipe
      if (stopSet.has('flute4')) {
        let fluteTarget: AudioNode = voiceGain;
        if (canFilter) {
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          setParamValue(lp.frequency, 4600, options.startAt);
          lp.connect(voiceGain);
          fluteTarget = lp;
        }
        addPipeOsc(options.freqHz * 2, 'sine', 0.42, 0.9, fluteTarget);
        addPipeOsc(options.freqHz * 4, 'sine', 0.06, -1.1, fluteTarget);
      }

      // 2 2/3' Nazard: colorful baroque quint mutation
      if (stopSet.has('nazard223')) {
        addPipeOsc(options.freqHz * 3, 'sine', 0.18, 1.4, voiceGain);
      }

      // Mixtura: shimmering cathedral crown (4x + 6x sculpted to sparkle smoothly)
      if (stopSet.has('mixture')) {
        let mixTarget: AudioNode = voiceGain;
        if (canFilter) {
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          setParamValue(lp.frequency, 6200, options.startAt);
          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          setParamValue(hp.frequency, 850, options.startAt);
          hp.connect(lp);
          lp.connect(voiceGain);
          mixTarget = hp;
        }
        addPipeOsc(options.freqHz * 4, 'sine', 0.12, -1.5, mixTarget);
        addPipeOsc(options.freqHz * 6, 'sine', 0.065, 2.2, mixTarget);
      }

      // 8' Trombita: fiery baroque reed rank with nasal brass formant
      if (stopSet.has('trumpet8')) {
        let reedTarget: AudioNode = voiceGain;
        if (canFilter) {
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          setParamValue(lp.frequency, 3600, options.startAt);
          lp.connect(voiceGain);

          const formant = ctx.createBiquadFilter();
          formant.type = 'peaking';
          setParamValue(formant.frequency, 1350, options.startAt);
          setParamValue(formant.Q, 2.2, options.startAt);
          setParamValue(formant.gain, 5.5, options.startAt);
          formant.connect(lp);
          reedTarget = formant;
        }
        addPipeOsc(options.freqHz, 'sawtooth', 0.34, -1.2, reedTarget);
        addPipeOsc(options.freqHz, 'sawtooth', 0.24, 1.4, reedTarget);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt: options.startAt,
        pan: options.pan,
        space,
        reverbMix,
      });
    } catch {
      this.scheduleTone(ctx, {
        freqHz: options.freqHz,
        startAt: options.startAt,
        durationSec: safeDuration,
        peakGain: scaledGain,
        wave: 'triangle',
        attackSec: 0.035,
        releaseSec: 0.09,
        pan: options.pan,
        space,
        reverbMix,
      });
    }

    // Subtle 16ms baroque pipe-speech "chiff" breath transient
    this.scheduleNoiseTransient(ctx, {
      startAt: options.startAt,
      durationSec: 0.016,
      peakGain: scaledGain * 0.16,
      filterType: 'bandpass',
      filterFreqHz: clamp(options.freqHz * 2.4, 650, 4200),
      filterQ: 2.6,
      space,
      reverbMix: reverbMix * 0.7,
      pan: options.pan,
    });
  }

  private scheduleBowedStringNote(
    ctx: AudioContext,
    options: {
      readonly freqHz: number;
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly attackSec?: number;
      readonly releaseSec?: number;
      readonly lowpassHz?: number;
      readonly vibrato?: boolean;
      readonly pan?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
    },
  ): void {
    const safeDuration = Math.max(0.08, options.durationSec);
    const space = options.space ?? 'salon';
    const reverbMix = options.reverbMix ?? 0.34;

    try {
      const voiceGain = ctx.createGain();
      const attack = Math.min(options.attackSec ?? 0.075, safeDuration * 0.42);
      const release = Math.min(options.releaseSec ?? 0.14, safeDuration * 0.48);
      const sustainEnd = Math.max(
        options.startAt + attack,
        options.startAt + safeDuration - release,
      );

      voiceGain.gain.setValueAtTime(0.0001, options.startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, options.peakGain),
        options.startAt + attack,
      );
      voiceGain.gain.setValueAtTime(
        Math.max(0.001, options.peakGain),
        sustainEnd,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        options.startAt + safeDuration,
      );

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const silkyLp = ctx.createBiquadFilter();
        silkyLp.type = 'lowpass';
        setParamValue(
          silkyLp.frequency,
          options.lowpassHz ?? 2400,
          options.startAt,
        );
        setParamValue(silkyLp.Q, 0.7, options.startAt);
        silkyLp.connect(voiceGain);

        const bodyFormant = ctx.createBiquadFilter();
        bodyFormant.type = 'peaking';
        setParamValue(bodyFormant.frequency, 420, options.startAt);
        setParamValue(bodyFormant.Q, 1.2, options.startAt);
        setParamValue(bodyFormant.gain, 3.5, options.startAt);
        bodyFormant.connect(silkyLp);

        inputTarget = bodyFormant;
      }

      const oscLeft = ctx.createOscillator();
      const oscRight = ctx.createOscillator();
      const oscBody = ctx.createOscillator();
      oscLeft.type = 'sawtooth';
      oscRight.type = 'sawtooth';
      oscBody.type = 'triangle';

      setParamValue(oscLeft.frequency, options.freqHz, options.startAt);
      setParamValue(oscRight.frequency, options.freqHz, options.startAt);
      setParamValue(oscBody.frequency, options.freqHz, options.startAt);
      if (oscLeft.detune) {
        setParamValue(oscLeft.detune, -5.0, options.startAt);
      }
      if (oscRight.detune) {
        setParamValue(oscRight.detune, 5.0, options.startAt);
      }

      const gLeft = ctx.createGain();
      const gRight = ctx.createGain();
      const gBody = ctx.createGain();
      gLeft.gain.setValueAtTime(0.38, options.startAt);
      gRight.gain.setValueAtTime(0.38, options.startAt);
      gBody.gain.setValueAtTime(0.28, options.startAt);

      oscLeft.connect(gLeft);
      oscRight.connect(gRight);
      oscBody.connect(gBody);
      gLeft.connect(inputTarget);
      gRight.connect(inputTarget);
      gBody.connect(inputTarget);

      // Expressive delayed vibrato LFO on longer singing notes
      if ((options.vibrato ?? true) && safeDuration >= 0.28) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        setParamValue(lfo.frequency, 5.2, options.startAt);
        const vibratoDepthHz = options.freqHz * 0.0075;
        lfoGain.gain.setValueAtTime(0.0001, options.startAt);
        lfoGain.gain.linearRampToValueAtTime(
          vibratoDepthHz,
          options.startAt + Math.min(0.22, safeDuration * 0.45),
        );
        lfo.connect(lfoGain);
        lfoGain.connect(oscLeft.frequency);
        lfoGain.connect(oscRight.frequency);
        this.registerSource(lfo);
        lfo.start(options.startAt);
        lfo.stop(options.startAt + safeDuration + 0.03);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt: options.startAt,
        pan: options.pan,
        space,
        reverbMix,
      });

      this.registerSource(oscLeft, voiceGain);
      this.registerSource(oscRight, voiceGain);
      this.registerSource(oscBody, voiceGain);
      oscLeft.start(options.startAt);
      oscRight.start(options.startAt);
      oscBody.start(options.startAt);
      oscLeft.stop(options.startAt + safeDuration + 0.03);
      oscRight.stop(options.startAt + safeDuration + 0.03);
      oscBody.stop(options.startAt + safeDuration + 0.03);
    } catch {
      this.scheduleTone(ctx, {
        freqHz: options.freqHz,
        startAt: options.startAt,
        durationSec: safeDuration,
        peakGain: options.peakGain,
        wave: 'triangle',
        attackSec: options.attackSec ?? 0.06,
        releaseSec: options.releaseSec ?? 0.14,
        pan: options.pan,
        space,
        reverbMix,
      });
    }
  }

  private scheduleHarpPluck(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.35, durationSec);
    try {
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.012,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        Math.max(0.001, peakGain * 0.32),
        startAt + safeDuration * 0.36,
      );
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const pluckFilter = ctx.createBiquadFilter();
        pluckFilter.type = 'lowpass';
        pluckFilter.frequency.setValueAtTime(3200, startAt);
        pluckFilter.frequency.exponentialRampToValueAtTime(
          550,
          startAt + Math.min(0.65, safeDuration * 0.65),
        );
        pluckFilter.connect(voiceGain);
        inputTarget = pluckFilter;
      }

      const oscTri = ctx.createOscillator();
      const oscSine = ctx.createOscillator();
      oscTri.type = 'triangle';
      oscSine.type = 'sine';
      setParamValue(oscTri.frequency, freqHz, startAt);
      setParamValue(oscSine.frequency, freqHz * 2, startAt);

      const gTri = ctx.createGain();
      const gSine = ctx.createGain();
      gTri.gain.setValueAtTime(0.74, startAt);
      gSine.gain.setValueAtTime(0.26, startAt);

      oscTri.connect(gTri);
      oscSine.connect(gSine);
      gTri.connect(inputTarget);
      gSine.connect(inputTarget);

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan,
        space: 'salon',
        reverbMix: 0.42,
      });

      this.registerSource(oscTri, voiceGain);
      this.registerSource(oscSine, voiceGain);
      oscTri.start(startAt);
      oscSine.start(startAt);
      oscTri.stop(startAt + safeDuration + 0.03);
      oscSine.stop(startAt + safeDuration * 0.6 + 0.03);
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sine',
        attackSec: 0.015,
        releaseSec: safeDuration * 0.6,
        pan,
        space: 'salon',
        reverbMix: 0.42,
      });
    }
  }

  private scheduleCelestaNote(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.18, durationSec);
    try {
      const partials: readonly {
        readonly ratio: number;
        readonly level: number;
        readonly lenScale: number;
      }[] = [
        { ratio: 1.0, level: 0.72, lenScale: 1.0 },
        { ratio: 2.0, level: 0.28, lenScale: 0.62 },
        { ratio: 4.01, level: 0.1, lenScale: 0.34 },
      ];

      for (const partial of partials) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        setParamValue(osc.frequency, freqHz * partial.ratio, startAt);
        const dur = safeDuration * partial.lenScale;
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(
          Math.max(0.001, peakGain * partial.level),
          startAt + 0.006,
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
        osc.connect(gain);
        this.routeOutput(ctx, gain, {
          startAt,
          pan,
          space: 'salon',
          reverbMix: 0.38,
        });
        this.registerSource(osc, gain);
        osc.start(startAt);
        osc.stop(startAt + dur + 0.02);
      }
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sine',
        attackSec: 0.006,
        releaseSec: safeDuration * 0.7,
        pan,
        space: 'salon',
        reverbMix: 0.38,
      });
    }

    // Delicate felt-mallet tine tap
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.009,
      peakGain: peakGain * 0.14,
      filterType: 'bandpass',
      filterFreqHz: clamp(freqHz * 3.2, 1800, 6200),
      filterQ: 2.4,
      space: 'salon',
      reverbMix: 0.2,
      pan,
    });
  }

  private scheduleBaroqueTrumpetNote(
    ctx: AudioContext,
    options: {
      readonly freqHz: number;
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly space?: CathedralSpaceId;
      readonly pan?: number;
      readonly warmHorn?: boolean;
    },
  ): void {
    const safeDuration = Math.max(0.12, options.durationSec);
    const space = options.space ?? 'cathedral';
    const reverbMix = options.warmHorn ? 0.36 : 0.46;

    try {
      const voiceGain = ctx.createGain();
      const attack = 0.018;
      const release = Math.min(0.1, safeDuration * 0.4);
      const sustainEnd = Math.max(
        options.startAt + attack,
        options.startAt + safeDuration - release,
      );

      voiceGain.gain.setValueAtTime(0.0001, options.startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, options.peakGain),
        options.startAt + attack,
      );
      voiceGain.gain.setValueAtTime(
        Math.max(0.001, options.peakGain),
        sustainEnd,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        options.startAt + safeDuration,
      );

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const brassFilter = ctx.createBiquadFilter();
        brassFilter.type = 'lowpass';
        const peakCutoff = options.warmHorn ? 2100 : 3200;
        const holdCutoff = options.warmHorn ? 1400 : 2100;
        brassFilter.frequency.setValueAtTime(800, options.startAt);
        brassFilter.frequency.exponentialRampToValueAtTime(
          peakCutoff,
          options.startAt + 0.045,
        );
        brassFilter.frequency.exponentialRampToValueAtTime(
          holdCutoff,
          options.startAt + Math.min(0.24, safeDuration * 0.8),
        );
        setParamValue(brassFilter.Q, 1.3, options.startAt);
        brassFilter.connect(voiceGain);
        inputTarget = brassFilter;
      }

      const oscSaw = ctx.createOscillator();
      const oscTri = ctx.createOscillator();
      oscSaw.type = 'sawtooth';
      oscTri.type = 'triangle';
      setParamValue(oscSaw.frequency, options.freqHz, options.startAt);
      setParamValue(oscTri.frequency, options.freqHz, options.startAt);
      if (oscTri.detune) {
        setParamValue(oscTri.detune, 1.6, options.startAt);
      }

      const gSaw = ctx.createGain();
      const gTri = ctx.createGain();
      gSaw.gain.setValueAtTime(options.warmHorn ? 0.45 : 0.65, options.startAt);
      gTri.gain.setValueAtTime(options.warmHorn ? 0.58 : 0.42, options.startAt);

      oscSaw.connect(gSaw);
      oscTri.connect(gTri);
      gSaw.connect(inputTarget);
      gTri.connect(inputTarget);

      if (safeDuration >= 0.25) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        setParamValue(lfo.frequency, 5.4, options.startAt);
        lfoGain.gain.setValueAtTime(0.0001, options.startAt);
        lfoGain.gain.linearRampToValueAtTime(
          options.freqHz * 0.006,
          options.startAt + 0.14,
        );
        lfo.connect(lfoGain);
        lfoGain.connect(oscSaw.frequency);
        lfoGain.connect(oscTri.frequency);
        this.registerSource(lfo);
        lfo.start(options.startAt);
        lfo.stop(options.startAt + safeDuration + 0.03);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt: options.startAt,
        pan: options.pan,
        space,
        reverbMix,
      });

      this.registerSource(oscSaw, voiceGain);
      this.registerSource(oscTri, voiceGain);
      oscSaw.start(options.startAt);
      oscTri.start(options.startAt);
      oscSaw.stop(options.startAt + safeDuration + 0.03);
      oscTri.stop(options.startAt + safeDuration + 0.03);
    } catch {
      this.scheduleTone(ctx, {
        freqHz: options.freqHz,
        startAt: options.startAt,
        durationSec: safeDuration,
        peakGain: options.peakGain,
        wave: 'sawtooth',
        attackSec: 0.016,
        releaseSec: 0.09,
        pan: options.pan,
        space,
        reverbMix,
      });
    }
  }

  private scheduleClarinetNote(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.14, durationSec);
    try {
      const voiceGain = ctx.createGain();
      const attack = Math.min(0.045, safeDuration * 0.35);
      const release = Math.min(0.11, safeDuration * 0.4);
      const sustainEnd = Math.max(
        startAt + attack,
        startAt + safeDuration - release,
      );

      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + attack,
      );
      voiceGain.gain.setValueAtTime(Math.max(0.001, peakGain), sustainEnd);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        setParamValue(lp.frequency, 2600, startAt);
        lp.connect(voiceGain);

        const woody = ctx.createBiquadFilter();
        woody.type = 'peaking';
        setParamValue(woody.frequency, 950, startAt);
        setParamValue(woody.Q, 1.4, startAt);
        setParamValue(woody.gain, 3.8, startAt);
        woody.connect(lp);
        inputTarget = woody;
      }

      // True chalumeau odd-harmonic woodwind spectrum: 1x + 3x + subtle 5x
      const harmonics: readonly { readonly ratio: number; readonly level: number }[] =
        [
          { ratio: 1, level: 0.78 },
          { ratio: 3, level: 0.24 },
          { ratio: 5, level: 0.07 },
        ];

      const oscs: OscillatorNode[] = [];
      for (const h of harmonics) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        setParamValue(osc.frequency, freqHz * h.ratio, startAt);
        g.gain.setValueAtTime(h.level, startAt);
        osc.connect(g);
        g.connect(inputTarget);
        this.registerSource(osc, voiceGain);
        osc.start(startAt);
        osc.stop(startAt + safeDuration + 0.03);
        oscs.push(osc);
      }

      if (safeDuration >= 0.24 && oscs[0]) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        setParamValue(lfo.frequency, 4.8, startAt);
        lfoGain.gain.setValueAtTime(0.0001, startAt);
        lfoGain.gain.linearRampToValueAtTime(freqHz * 0.0055, startAt + 0.14);
        lfo.connect(lfoGain);
        lfoGain.connect(oscs[0].frequency);
        this.registerSource(lfo);
        lfo.start(startAt);
        lfo.stop(startAt + safeDuration + 0.03);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan,
        space: 'salon',
        reverbMix: 0.34,
      });
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sine',
        attackSec: 0.045,
        releaseSec: 0.1,
        pan,
        space: 'salon',
        reverbMix: 0.34,
      });
    }

    // Delicate breath-reed attack puff
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.022,
      peakGain: peakGain * 0.11,
      filterType: 'bandpass',
      filterFreqHz: 1600,
      filterQ: 2.0,
      space: 'salon',
      reverbMix: 0.22,
      pan,
    });
  }

  private schedulePizzicatoHit(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    isAccent: boolean,
  ): void {
    const safeDuration = Math.max(0.1, durationSec);
    try {
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.005,
      );
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(isAccent ? 3000 : 1800, startAt);
        filter.frequency.exponentialRampToValueAtTime(
          420,
          startAt + safeDuration * 0.85,
        );
        filter.connect(voiceGain);
        inputTarget = filter;
      }

      const oscMain = ctx.createOscillator();
      const oscWood = ctx.createOscillator();
      oscMain.type = 'triangle';
      oscWood.type = 'sine';
      setParamValue(oscMain.frequency, freqHz, startAt);
      setParamValue(oscWood.frequency, freqHz * 2.76, startAt);

      const gMain = ctx.createGain();
      const gWood = ctx.createGain();
      gMain.gain.setValueAtTime(0.8, startAt);
      gWood.gain.setValueAtTime(isAccent ? 0.24 : 0.12, startAt);

      oscMain.connect(gMain);
      oscWood.connect(gWood);
      gMain.connect(inputTarget);
      gWood.connect(inputTarget);

      this.routeOutput(ctx, voiceGain, {
        startAt,
        space: 'salon',
        reverbMix: 0.24,
      });

      this.registerSource(oscMain, voiceGain);
      this.registerSource(oscWood, voiceGain);
      oscMain.start(startAt);
      oscWood.start(startAt);
      oscMain.stop(startAt + safeDuration + 0.02);
      oscWood.stop(startAt + safeDuration * 0.55 + 0.02);
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: isAccent ? 'triangle' : 'sine',
        attackSec: 0.006,
        releaseSec: 0.08,
        space: 'salon',
        reverbMix: 0.24,
      });
    }

    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.008,
      peakGain: peakGain * (isAccent ? 0.22 : 0.12),
      filterType: 'bandpass',
      filterFreqHz: isAccent ? 2100 : 1400,
      filterQ: 2.2,
      space: 'salon',
      reverbMix: 0.14,
    });
  }

  private scheduleTubularBellNote(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.32, durationSec);
    try {
      // Metallic inharmonic bell partials (1, 2.0, 2.76, 4.07) plus subtle bronze shimmer twin
      const partials: readonly {
        readonly ratio: number;
        readonly detuneCents: number;
        readonly level: number;
        readonly lenScale: number;
      }[] = [
        { ratio: 1.0, detuneCents: 0, level: 0.62, lenScale: 1.0 },
        { ratio: 1.0, detuneCents: 2.6, level: 0.24, lenScale: 0.92 },
        { ratio: 2.0, detuneCents: -1.4, level: 0.34, lenScale: 0.72 },
        { ratio: 2.76, detuneCents: 1.8, level: 0.18, lenScale: 0.48 },
        { ratio: 4.07, detuneCents: -2.1, level: 0.09, lenScale: 0.3 },
      ];

      for (const partial of partials) {
        const partialFreq = freqHz * partial.ratio;
        if (partialFreq > 12500) {
          continue;
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        setParamValue(osc.frequency, partialFreq, startAt);
        if (osc.detune) {
          setParamValue(osc.detune, partial.detuneCents, startAt);
        }
        const dur = safeDuration * partial.lenScale;
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(
          Math.max(0.001, peakGain * partial.level),
          startAt + 0.006,
        );
        gain.gain.exponentialRampToValueAtTime(
          Math.max(0.0006, peakGain * partial.level * 0.34),
          startAt + dur * 0.35,
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);

        osc.connect(gain);
        this.routeOutput(ctx, gain, {
          startAt,
          pan,
          space: 'cathedral',
          reverbMix: 0.54,
        });
        this.registerSource(osc, gain);
        osc.start(startAt);
        osc.stop(startAt + dur + 0.03);
      }
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sine',
        attackSec: 0.006,
        releaseSec: safeDuration * 0.72,
        pan,
        space: 'cathedral',
        reverbMix: 0.54,
      });
    }

    // Crisp metallic mallet strike clang
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.015,
      peakGain: peakGain * 0.22,
      filterType: 'bandpass',
      filterFreqHz: clamp(freqHz * 3.8, 1600, 6800),
      filterQ: 2.8,
      space: 'cathedral',
      reverbMix: 0.38,
      pan,
    });
  }

  private scheduleCimbalomNote(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.22, durationSec);
    try {
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.005,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        Math.max(0.001, peakGain * 0.42),
        startAt + Math.min(0.26, safeDuration * 0.38),
      );
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const stringFilter = ctx.createBiquadFilter();
        stringFilter.type = 'lowpass';
        const openHz = clamp(freqHz * 8.2, 2200, 9200);
        const ringHz = clamp(freqHz * 2.8, 900, 3800);
        stringFilter.frequency.setValueAtTime(openHz, startAt);
        stringFilter.frequency.exponentialRampToValueAtTime(
          ringHz,
          startAt + Math.min(0.65, safeDuration * 0.72),
        );
        setParamValue(stringFilter.Q, 0.9, startAt);
        stringFilter.connect(voiceGain);
        inputTarget = stringFilter;
      }

      // Twin detuned hammered strings + bright sawtooth bite + shimmering 2nd/3rd harmonics
      const partials: readonly {
        readonly ratio: number;
        readonly detuneCents: number;
        readonly wave: OscillatorType;
        readonly level: number;
        readonly lenScale: number;
      }[] = [
        { ratio: 1.0, detuneCents: -3.2, wave: 'triangle', level: 0.42, lenScale: 1.0 },
        { ratio: 1.0, detuneCents: 3.2, wave: 'triangle', level: 0.42, lenScale: 1.0 },
        { ratio: 1.0, detuneCents: 0.6, wave: 'sawtooth', level: 0.18, lenScale: 0.56 },
        { ratio: 2.0, detuneCents: -1.4, wave: 'sine', level: 0.28, lenScale: 0.72 },
        { ratio: 3.0, detuneCents: 1.8, wave: 'sine', level: 0.13, lenScale: 0.46 },
      ];

      for (const partial of partials) {
        const pFreq = freqHz * partial.ratio;
        if (pFreq > 12500) {
          continue;
        }
        const osc = ctx.createOscillator();
        const pGain = ctx.createGain();
        osc.type = partial.wave;
        setParamValue(osc.frequency, pFreq, startAt);
        if (osc.detune) {
          setParamValue(osc.detune, partial.detuneCents, startAt);
        }
        pGain.gain.setValueAtTime(partial.level, startAt);
        osc.connect(pGain);
        pGain.connect(inputTarget);

        this.registerSource(osc, voiceGain);
        osc.start(startAt);
        osc.stop(startAt + safeDuration * partial.lenScale + 0.03);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan,
        space: 'salon',
        reverbMix: 0.34,
      });
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'triangle',
        attackSec: 0.005,
        releaseSec: safeDuration * 0.65,
        pan,
        space: 'salon',
        reverbMix: 0.34,
      });
    }

    // Crisp wooden/cotton mallet strike transient
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.011,
      peakGain: peakGain * 0.24,
      filterType: 'bandpass',
      filterFreqHz: clamp(freqHz * 4.2, 1400, 5600),
      filterQ: 2.2,
      space: 'salon',
      reverbMix: 0.22,
      pan,
    });
  }

  private scheduleHarpsichordPluck(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
    pan = 0,
  ): void {
    const safeDuration = Math.max(0.16, durationSec);
    try {
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.004,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        Math.max(0.001, peakGain * 0.28),
        startAt + safeDuration * 0.42,
      );
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, startAt + safeDuration);

      let inputTarget: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(clamp(freqHz * 9, 2400, 5200), startAt);
        filter.frequency.exponentialRampToValueAtTime(
          clamp(freqHz * 2.6, 700, 1600),
          startAt + safeDuration * 0.78,
        );
        setParamValue(filter.Q, 1.1, startAt);
        filter.connect(voiceGain);
        inputTarget = filter;
      }

      const oscSaw = ctx.createOscillator();
      const oscTri = ctx.createOscillator();
      oscSaw.type = 'sawtooth';
      oscTri.type = 'triangle';
      setParamValue(oscSaw.frequency, freqHz, startAt);
      setParamValue(oscTri.frequency, freqHz * 2, startAt);

      const gSaw = ctx.createGain();
      const gTri = ctx.createGain();
      gSaw.gain.setValueAtTime(0.68, startAt);
      gTri.gain.setValueAtTime(0.24, startAt);

      oscSaw.connect(gSaw);
      oscTri.connect(gTri);
      gSaw.connect(inputTarget);
      gTri.connect(inputTarget);

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan,
        space: 'cathedral',
        reverbMix: 0.3,
      });

      this.registerSource(oscSaw, voiceGain);
      this.registerSource(oscTri, voiceGain);
      oscSaw.start(startAt);
      oscTri.start(startAt);
      oscSaw.stop(startAt + safeDuration + 0.02);
      oscTri.stop(startAt + safeDuration * 0.65 + 0.02);
    } catch {
      this.scheduleTone(ctx, {
        freqHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sawtooth',
        attackSec: 0.005,
        releaseSec: safeDuration * 0.55,
        pan,
        space: 'cathedral',
        reverbMix: 0.3,
      });
    }

    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.007,
      peakGain: peakGain * 0.2,
      filterType: 'bandpass',
      filterFreqHz: 3200,
      filterQ: 2.0,
      space: 'cathedral',
      reverbMix: 0.16,
      pan,
    });
  }

  playPianoNote(freqHz: number, durationSec = 0.65): void {
    const ctx = this.ensureContext();
    if (!ctx || !Number.isFinite(freqHz) || freqHz <= 0) {
      return;
    }

    this.stopAll();
    const startAt = ctx.currentTime + 0.015;
    this.schedulePianoVoice(ctx, freqHz, startAt, durationSec, 0.19);
  }

  playChord(freqsHz: readonly number[], mode: ChordPlayMode): void {
    const ctx = this.ensureContext();
    const validFreqs = freqsHz.filter((f) => Number.isFinite(f) && f > 0);
    if (!ctx || validFreqs.length === 0) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const perNoteGain = Math.min(0.13, 0.34 / validFreqs.length);

    if (mode === 'block') {
      validFreqs.forEach((freq, idx) => {
        const pan =
          validFreqs.length > 1
            ? (idx / (validFreqs.length - 1)) * 0.4 - 0.2
            : 0;
        this.schedulePianoVoice(ctx, freq, base + idx * 0.006, 1.15, perNoteGain, {
          pan,
        });
      });
      return;
    }

    // Arpeggio mode: notes bloom ~180ms apart and sustain together cleanly
    const stepSec = 0.18;
    const totalSpan = (validFreqs.length - 1) * stepSec;
    validFreqs.forEach((freq, idx) => {
      const startAt = base + idx * stepSec;
      const sustainRemaining = totalSpan - idx * stepSec + 0.78;
      const pan =
        validFreqs.length > 1
          ? (idx / (validFreqs.length - 1)) * 0.44 - 0.22
          : 0;
      this.schedulePianoVoice(ctx, freq, startAt, sustainRemaining, perNoteGain, {
        pan,
      });
    });
  }

  playPassacagliaLayers({
    layers,
    strettoOffsetBeats,
    stops = DEFAULT_ORGAN_STOPS,
    space = 'cathedral',
    variation = 'foundation',
    cadence,
    tempoBpm = 108,
    onStepChange,
  }: PassacagliaPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx || layers.length === 0) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;
    const clampedBpm = clamp(tempoBpm, 60, 180);
    const beatSec = (60 / clampedBpm) * 0.66;
    const layerSet = new Set(layers);
    const activeStops = stops.length > 0 ? stops : DEFAULT_ORGAN_STOPS;

    if (layerSet.has('bass')) {
      BACH_OSTINATO_HZ.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: base + idx * beatSec,
          durationSec: beatSec * 0.96,
          peakGain: 0.145,
          stops: activeStops,
          space,
          pan: 0,
        });
      });
    }

    if (layerSet.has('harmony')) {
      const nonSubbassStops = activeStops.filter((s) => s !== 'subbass16');
      const harmonyStops =
        nonSubbassStops.length > 0 ? nonSubbassStops : activeStops;
      BACH_HARMONY_HZ.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: base + idx * beatSec,
          durationSec: beatSec * 0.95,
          peakGain: 0.085,
          stops: harmonyStops,
          space,
          pan: -0.22,
        });
      });
    }

    if (layerSet.has('counter')) {
      if (variation === 'foundation') {
        BACH_COUNTER_HZ.forEach((freq, idx) => {
          this.schedulePipeOrganNote(ctx, {
            freqHz: freq,
            startAt: base + idx * beatSec + 0.015,
            durationSec: beatSec * 0.9,
            peakGain: 0.105,
            stops: activeStops,
            space,
            pan: 0.24,
          });
        });
      } else if (variation === 'flowing') {
        BACH_COUNTER_HZ.forEach((freq, idx) => {
          const halfBeat = beatSec * 0.5;
          this.schedulePipeOrganNote(ctx, {
            freqHz: freq,
            startAt: base + idx * beatSec,
            durationSec: halfBeat * 0.94,
            peakGain: 0.105,
            stops: activeStops,
            space,
            pan: 0.24,
          });
          const passingFreq = BACH_FLOWING_PASSING_HZ[idx] ?? freq;
          this.schedulePipeOrganNote(ctx, {
            freqHz: passingFreq,
            startAt: base + idx * beatSec + halfBeat,
            durationSec: halfBeat * 0.92,
            peakGain: 0.085,
            stops: activeStops,
            space,
            pan: 0.28,
          });
        });
      } else {
        // Virtuoso sixteenth-note baroque cascades
        BACH_VIRTUOSO_FIGURES_HZ.forEach((cell, idx) => {
          const sixteenth = beatSec * 0.25;
          cell.forEach((freq, subIdx) => {
            this.schedulePipeOrganNote(ctx, {
              freqHz: freq,
              startAt: base + idx * beatSec + subIdx * sixteenth,
              durationSec: sixteenth * 0.92,
              peakGain: subIdx === 0 ? 0.1 : 0.078,
              stops: activeStops,
              space,
              pan: 0.18 + subIdx * 0.06,
            });
          });
        });
      }
    } else if (variation !== 'foundation' && layerSet.has('bass')) {
      // Even if only bass is toggled on, let flowing/virtuoso variation shimmer softly above
      BACH_COUNTER_HZ.forEach((freq, idx) => {
        if (variation === 'flowing') {
          this.schedulePipeOrganNote(ctx, {
            freqHz: freq,
            startAt: base + idx * beatSec + beatSec * 0.5,
            durationSec: beatSec * 0.45,
            peakGain: 0.07,
            stops: activeStops,
            space,
            pan: 0.2,
          });
        } else {
          const cell = BACH_VIRTUOSO_FIGURES_HZ[idx];
          if (cell) {
            cell.forEach((cFreq, subIdx) => {
              this.schedulePipeOrganNote(ctx, {
                freqHz: cFreq,
                startAt: base + idx * beatSec + subIdx * beatSec * 0.25,
                durationSec: beatSec * 0.23,
                peakGain: 0.065,
                stops: activeStops,
                space,
                pan: 0.2,
              });
            });
          }
        }
      });
    }

    let totalBeats = 8;

    if (layerSet.has('fugue')) {
      const offsetSec = strettoOffsetBeats * beatSec;
      const fugueNotes = cadence
        ? BACH_FUGUE_ANSWER_HZ.slice(0, Math.max(1, 8 - strettoOffsetBeats))
        : BACH_FUGUE_ANSWER_HZ;

      fugueNotes.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: base + offsetSec + idx * beatSec,
          durationSec: beatSec * 0.88,
          peakGain: 0.105,
          stops: activeStops,
          space,
          pan: -0.32,
        });
      });

      // In Stretto mode (no explicit cadence), schedule the 3rd overlapping entry!
      if (!cadence) {
        const thirdOffsetSec = strettoOffsetBeats * 2 * beatSec;
        BACH_FUGUE_THIRD_HZ.forEach((freq, idx) => {
          this.schedulePipeOrganNote(ctx, {
            freqHz: freq,
            startAt: base + thirdOffsetSec + idx * beatSec,
            durationSec: beatSec * 0.86,
            peakGain: 0.095,
            stops: activeStops,
            space,
            pan: 0.34,
          });
        });
        totalBeats = Math.max(8, strettoOffsetBeats * 2 + 8);
      }
    }

    // Schedule cadence resolution when requested
    let totalDurationSec = totalBeats * beatSec;
    if (cadence === 'minor') {
      const cadenceStart = base + 8 * beatSec;
      const cadenceDur = 1.35;
      BACH_MINOR_CADENCE_HZ.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: cadenceStart + idx * 0.006,
          durationSec: cadenceDur,
          peakGain: idx === 0 ? 0.13 : 0.078,
          stops: activeStops,
          space,
          pan: (idx / (BACH_MINOR_CADENCE_HZ.length - 1)) * 0.5 - 0.25,
        });
      });
      totalDurationSec = 8 * beatSec + cadenceDur;
    } else if (cadence === 'picardy') {
      // Iconic BWV 582 Neapolitan 6th -> dramatic cathedral pause -> sunlit C major Picardy resolution
      const neapStart = base + 8 * beatSec;
      const neapDur = beatSec * 1.15;
      const pauseSec = 0.18;
      const picardyStart = neapStart + neapDur + pauseSec;
      const picardyDur = 1.65;

      BACH_NEAPOLITAN_6TH_HZ.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: neapStart + idx * 0.007,
          durationSec: neapDur,
          peakGain: idx === 0 ? 0.125 : 0.082,
          stops: activeStops,
          space,
          pan: (idx / (BACH_NEAPOLITAN_6TH_HZ.length - 1)) * 0.48 - 0.24,
        });
      });

      BACH_PICARDY_MAJOR_HZ.forEach((freq, idx) => {
        this.schedulePipeOrganNote(ctx, {
          freqHz: freq,
          startAt: picardyStart + idx * 0.008,
          durationSec: picardyDur,
          peakGain: idx === 0 ? 0.14 : 0.08,
          stops: activeStops,
          space,
          pan: (idx / (BACH_PICARDY_MAJOR_HZ.length - 1)) * 0.64 - 0.32,
        });
      });

      totalDurationSec = 8 * beatSec + neapDur + pauseSec + picardyDur;
    }

    if (onStepChange) {
      this.activeStepClearCallback = () => onStepChange(null);
      const visualSteps = cadence ? 8 : totalBeats;
      for (let step = 0; step < visualSteps; step += 1) {
        this.scheduleTimer(step * beatSec * 1000 + 25, () => {
          onStepChange(step);
        });
      }
      if (cadence) {
        this.scheduleTimer(8 * beatSec * 1000 + 25, () => {
          onStepChange(8);
        });
      }
      this.scheduleTimer(totalDurationSec * 1000 + 80, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playAdagiettoMotif(durationMinutes: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const clampedMin = clamp(durationMinutes, 7, 14);
    // Proportional tempo mapping: 7 min -> brisk 0.24s/step, 14 min -> solemn 0.56s/step
    const stepSec = 0.24 + ((clampedMin - 7) / 7) * 0.32;
    const base = ctx.currentTime + 0.03;

    // Lush F major harp arpeggio
    MAHLER_HARP_CHORD_HZ.forEach((freq, idx) => {
      this.scheduleHarpPluck(
        ctx,
        freq,
        base + idx * (stepSec * 0.35),
        stepSec * 4.8,
        0.085,
        -0.3 + idx * 0.16,
      );
    });

    // Singing bowed chamber string arch melody
    MAHLER_ADAGIETTO_MELODY_HZ.forEach((freq, idx) => {
      const noteLen = idx === 3 || idx === 8 ? stepSec * 1.55 : stepSec * 1.02;
      const startAt =
        base +
        stepSec * 0.3 +
        idx * stepSec +
        (idx > 3 ? stepSec * 0.45 : 0);
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt,
        durationSec: noteLen,
        peakGain: 0.135,
        attackSec: Math.min(0.12, noteLen * 0.32),
        releaseSec: Math.min(0.18, noteLen * 0.36),
        lowpassHz: 2250,
        vibrato: true,
        pan: 0.12,
        space: 'salon',
        reverbMix: 0.38,
      });
    });
  }

  playHemiolaPattern(hemiolaEnabled: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;
    const beatSec = 0.24;
    const accentIndices = hemiolaEnabled ? new Set([0, 2, 4]) : new Set([0, 3]);

    // Repeat the 6-beat measure twice so the cross-rhythm pops clearly
    for (let cycle = 0; cycle < 2; cycle += 1) {
      for (let beat = 0; beat < 6; beat += 1) {
        const isAccent = accentIndices.has(beat);
        const startAt = base + (cycle * 6 + beat) * beatSec;
        this.schedulePizzicatoHit(
          ctx,
          isAccent ? 587.33 : 293.66,
          startAt,
          isAccent ? 0.19 : 0.12,
          isAccent ? 0.19 : 0.095,
          isAccent,
        );
      }
    }
  }

  playLisztTransformation(character: LisztCharacterId): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;

    if (character === 'stormy') {
      // Jagged low B minor / diminished drive on weighted concert grand bass octaves
      const notes = [123.47, 146.83, 138.59, 185.0, 123.47, 116.54, 123.47];
      notes.forEach((freq, idx) => {
        const startAt = base + idx * 0.16;
        this.schedulePianoVoice(ctx, freq, startAt, 0.22, 0.15, {
          brightness: 1.35,
          pan: -0.18,
        });
        this.schedulePianoVoice(ctx, freq * 2, startAt + 0.004, 0.19, 0.11, {
          brightness: 1.4,
          pan: 0.12,
        });
      });
      return;
    }

    if (character === 'lyrical') {
      // Singing legato cantando in warm D major on concert grand piano
      const notes = [293.66, 369.99, 329.63, 440.0, 369.99];
      notes.forEach((freq, idx) => {
        this.schedulePianoVoice(ctx, freq, base + idx * 0.42, 0.68, 0.15, {
          brightness: 0.78,
          reverbMix: 0.34,
        });
      });
      return;
    }

    // Triumphant B major grandioso concert piano chords
    const melody = [246.94, 311.13, 277.18, 369.99, 493.88];
    melody.forEach((freq, idx) => {
      const startAt = base + idx * 0.34;
      this.schedulePianoVoice(ctx, freq * 0.5, startAt, 0.46, 0.13, {
        brightness: 1.15,
        pan: -0.22,
      });
      this.schedulePianoVoice(ctx, freq, startAt + 0.005, 0.46, 0.13, {
        brightness: 1.25,
        pan: 0,
      });
      this.schedulePianoVoice(ctx, freq * 1.5, startAt + 0.01, 0.44, 0.095, {
        brightness: 1.2,
        pan: 0.22,
      });
    });
  }

  playScaleNote(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !Number.isFinite(freqHz) || freqHz <= 0) {
      return;
    }

    const now = ctx.currentTime + 0.01;
    this.schedulePianoVoice(ctx, freqHz, now, 0.52, 0.17);
  }

  playScaleSequence(freqsHz: readonly number[]): void {
    const ctx = this.ensureContext();
    if (!ctx || freqsHz.length === 0) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.02;
    const stepSec = 0.21;

    freqsHz.forEach((freq, idx) => {
      const startAt = base + idx * stepSec;
      const pan =
        freqsHz.length > 1 ? (idx / (freqsHz.length - 1)) * 0.44 - 0.22 : 0;
      this.schedulePianoVoice(
        ctx,
        freq,
        startAt,
        idx === freqsHz.length - 1 ? 0.62 : 0.32,
        0.155,
        { pan },
      );
    });
  }

  playArchMelody(
    heightA: number,
    heightB: number,
    options?: Omit<BartokArchPlayOptions, 'heightA' | 'heightB'>,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const mirrorMode: BartokMirrorMode = options?.mirrorMode ?? 'palindrome';
    const scaleWorld: BartokScaleWorld = options?.scaleWorld ?? 'chromatic';
    const timbre: BartokTimbreId = options?.timbre ?? 'strings';
    const onStepChange = options?.onStepChange;

    const table = BARTOK_SCALE_TABLES[scaleWorld];
    const idxA = clamp(Math.round(heightA) - 1, 0, 4);
    const idxB = clamp(Math.round(heightB) - 1, 0, 4);
    const invIdxA = 4 - idxA;
    const invIdxB = 4 - idxB;

    const pitchA = table.pillarA[idxA] ?? 261.63;
    const pitchB = table.pillarB[idxB] ?? 369.99;
    const pitchC = table.centerC;
    const pitchBPrime =
      mirrorMode === 'inversion'
        ? (table.pillarB[invIdxB] ?? pitchB)
        : pitchB;
    const pitchAPrime =
      mirrorMode === 'inversion'
        ? (table.pillarA[invIdxA] ?? pitchA)
        : pitchA;

    const sequence: readonly number[] = [
      pitchA,
      pitchB,
      pitchC,
      pitchBPrime,
      pitchAPrime,
    ];

    // Golden-Ratio / Fibonacci proportional swell (1 : 2 : 3 : 2 : 1) vs balanced mirror steps
    const stepDurations: readonly number[] =
      mirrorMode === 'fibonacci'
        ? [0.18, 0.34, 0.56, 0.34, 0.24]
        : mirrorMode === 'inversion'
          ? [0.3, 0.3, 0.48, 0.3, 0.38]
          : [0.3, 0.3, 0.48, 0.3, 0.36];

    const base = ctx.currentTime + 0.025;
    let cursorOffsetSec = 0;
    const stepStartOffsetsSec: number[] = [];

    sequence.forEach((freq, idx) => {
      const stepDur = stepDurations[idx] ?? 0.3;
      const startAt = base + cursorOffsetSec;
      stepStartOffsetsSec.push(cursorOffsetSec);
      const pan = idx < 2 ? -0.38 : idx === 2 ? 0 : 0.38;

      if (timbre === 'celesta') {
        this.scheduleCelestaNote(ctx, freq * 2, startAt, stepDur + 0.24, 0.145, pan);
        this.scheduleHarpPluck(ctx, freq, startAt + 0.01, stepDur + 0.35, 0.085, -pan * 0.5);
      } else if (timbre === 'piano') {
        this.schedulePianoVoice(ctx, freq, startAt, stepDur + 0.22, 0.165, {
          brightness: idx === 2 ? 1.25 : 1.0,
          pan,
          space: 'salon',
          reverbMix: 0.34,
        });
        if (idx === 2) {
          this.scheduleTimpaniBoom(ctx, startAt, 0.14, 118, 88, 0.42);
        }
      } else {
        // Bowed strings framing crystalline celesta halo on center C
        if (idx === 2) {
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: stepDur + 0.14,
            peakGain: 0.125,
            attackSec: 0.05,
            releaseSec: 0.16,
            pan: 0,
            space: 'salon',
            reverbMix: 0.38,
          });
          this.scheduleCelestaNote(ctx, freq * 2, startAt + 0.015, stepDur + 0.24, 0.095, 0);
        } else {
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: stepDur + 0.08,
            peakGain: 0.125,
            attackSec: 0.045,
            releaseSec: 0.12,
            pan,
            space: 'salon',
            reverbMix: 0.34,
          });
        }
      }

      // Atmospheric Night Music overtones & soft nocturnal timpani pulse
      if (scaleWorld === 'night') {
        if (timbre !== 'celesta') {
          this.scheduleCelestaNote(
            ctx,
            freq * 2,
            startAt + 0.04,
            stepDur + 0.18,
            0.06,
            -pan * 0.6,
          );
        }
        if (idx === 2 && timbre !== 'piano') {
          this.scheduleTimpaniBoom(ctx, startAt, 0.11, 110, 78, 0.45);
        }
      }

      cursorOffsetSec += stepDur;
    });

    if (onStepChange) {
      this.activeStepClearCallback = () => onStepChange(null);
      stepStartOffsetsSec.forEach((offsetSec, idx) => {
        this.scheduleTimer(offsetSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      });
      this.scheduleTimer((cursorOffsetSec + 0.22) * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playBartokAntiphonalDialogue(
    onZoneChange?: (zone: 'left' | 'center' | 'right' | null) => void,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      onZoneChange?.(null);
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;

    // 1. Left String Orchestra I call (hard-panned left)
    const leftMotif = [220.0, 261.63, 311.13, 293.66];
    leftMotif.forEach((freq, idx) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: base + idx * 0.15,
        durationSec: idx === leftMotif.length - 1 ? 0.28 : 0.17,
        peakGain: 0.125,
        attackSec: 0.024,
        releaseSec: 0.09,
        lowpassHz: 2500,
        vibrato: false,
        pan: -0.85,
        space: 'salon',
        reverbMix: 0.34,
      });
    });

    // 2. Center Celesta + Timpani + Harp bridge (center)
    const centerAt = base + 0.72;
    this.scheduleTimpaniBoom(ctx, centerAt, 0.15, 124, 92, 0.44);
    this.scheduleHarpPluck(ctx, 220.0, centerAt + 0.04, 0.65, 0.09, 0);
    [622.25, 880.0, 1046.5].forEach((freq, idx) => {
      this.scheduleCelestaNote(
        ctx,
        freq,
        centerAt + 0.08 + idx * 0.13,
        0.48,
        0.115,
        0,
      );
    });

    // 3. Right String Orchestra II answering higher (hard-panned right)
    const rightAt = base + 1.44;
    const rightMotif = [329.63, 392.0, 466.16, 440.0];
    rightMotif.forEach((freq, idx) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: rightAt + idx * 0.15,
        durationSec: idx === rightMotif.length - 1 ? 0.28 : 0.17,
        peakGain: 0.125,
        attackSec: 0.024,
        releaseSec: 0.09,
        lowpassHz: 2800,
        vibrato: false,
        pan: 0.85,
        space: 'salon',
        reverbMix: 0.34,
      });
    });

    // 4. Full Stereo Tutti resolution uniting left + center + right
    const tuttiAt = base + 2.16;
    this.scheduleTimpaniBoom(ctx, tuttiAt, 0.16, 110, 82.41, 0.58);
    [220.0, 329.63].forEach((freq) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: tuttiAt,
        durationSec: 0.82,
        peakGain: 0.11,
        attackSec: 0.04,
        releaseSec: 0.26,
        pan: -0.78,
        space: 'salon',
        reverbMix: 0.4,
      });
    });
    [440.0, 622.25].forEach((freq) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: tuttiAt,
        durationSec: 0.82,
        peakGain: 0.105,
        attackSec: 0.04,
        releaseSec: 0.26,
        pan: 0.78,
        space: 'salon',
        reverbMix: 0.4,
      });
    });
    this.scheduleCelestaNote(ctx, 880.0, tuttiAt + 0.04, 0.75, 0.11, 0);

    if (onZoneChange) {
      this.activeStepClearCallback = () => onZoneChange(null);
      this.scheduleTimer(20, () => onZoneChange('left'));
      this.scheduleTimer(740, () => onZoneChange('center'));
      this.scheduleTimer(1460, () => onZoneChange('right'));
      this.scheduleTimer(2180, () => onZoneChange('center'));
      this.scheduleTimer(3050, () => {
        this.activeStepClearCallback = null;
        onZoneChange(null);
      });
    }
  }

  playSpatialStagePing(lensPosition01: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const pos = clamp(lensPosition01, 0, 1);
    const pan = pos * 2 - 1;
    const base = ctx.currentTime + 0.02;

    if (pos < 0.35) {
      // Left: String Orchestra I warm low-mid bowed chord
      [196.0, 246.94, 293.66].forEach((freq, idx) => {
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.035,
          durationSec: 0.72,
          peakGain: 0.105,
          attackSec: 0.07,
          releaseSec: 0.25,
          pan,
          space: 'salon',
          reverbMix: 0.36,
        });
      });
      return;
    }

    if (pos <= 0.65) {
      // Center: Silvery celesta shimmer + orchestral timpani pulse
      this.scheduleTimpaniBoom(ctx, base, 0.15, 118, 98, 0.44);
      [1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
        this.scheduleCelestaNote(
          ctx,
          freq,
          base + 0.08 + idx * 0.12,
          0.54,
          0.11,
          pan,
        );
      });
      return;
    }

    // Right: String Orchestra II answering upper bowed chord
    [329.63, 392.0, 493.88].forEach((freq, idx) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: base + idx * 0.035,
        durationSec: 0.72,
        peakGain: 0.105,
        attackSec: 0.07,
        releaseSec: 0.25,
        pan,
        space: 'salon',
        reverbMix: 0.36,
      });
    });
  }

  private scheduleTimpaniBoom(
    ctx: AudioContext,
    startAt: number,
    peakGain: number,
    startHz = 98,
    endHz = 65,
    durationSec = 0.55,
  ): void {
    const safeDuration = Math.max(0.18, durationSec);
    // Multi-mode circular drumhead resonances: fundamental (1.0x) + overtones (1.5x, 1.98x)
    const drumModes: readonly {
      readonly ratio: number;
      readonly level: number;
      readonly lenScale: number;
    }[] = [
      { ratio: 1.0, level: 1.0, lenScale: 1.0 },
      { ratio: 1.5, level: 0.26, lenScale: 0.65 },
      { ratio: 1.98, level: 0.12, lenScale: 0.42 },
    ];

    for (const mode of drumModes) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(startHz * mode.ratio, startAt);
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(30, endHz * mode.ratio),
          startAt + Math.min(0.22, safeDuration * 0.6),
        );

        const modeDur = safeDuration * mode.lenScale;
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.linearRampToValueAtTime(
          Math.max(0.001, peakGain * mode.level),
          startAt + 0.012,
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + modeDur);

        osc.connect(gain);
        this.routeOutput(ctx, gain, {
          startAt,
          space: 'salon',
          reverbMix: 0.34,
        });

        this.registerSource(osc, gain);
        osc.start(startAt);
        osc.stop(startAt + modeDur + 0.03);
      } catch {
        // Gracefully ignore partial Web Audio implementations.
      }
    }

    // Soft filtered felt-mallet strike burst for realistic kettle attack
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.085,
      peakGain: peakGain * 0.44,
      filterType: 'lowpass',
      filterFreqHz: 340,
      space: 'salon',
      reverbMix: 0.3,
    });
  }

  playHaydnSurprisePhrase(boomLevel: HaydnBoomLevel): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;
    const stepSec = 0.21;

    // Haydn Sym. 94 II. Andante tiptoeing C-major string pizzicato/staccato motif
    const motifHz: readonly number[] = [
      261.63, 261.63, 329.63, 329.63, 392.0, 392.0, 329.63,
    ];
    motifHz.forEach((freq, idx) => {
      this.schedulePizzicatoHit(ctx, freq, base + idx * stepSec, 0.14, 0.075, false);
    });

    // Beat 8 surprise G-H-D orchestral chord + timpani kettle boom scaled by boomLevel
    const boomAt = base + motifHz.length * stepSec + 0.03;
    const chordGain =
      boomLevel === 'ff' ? 0.14 : boomLevel === 'mf' ? 0.08 : 0.04;
    const timpaniGain =
      boomLevel === 'ff' ? 0.26 : boomLevel === 'mf' ? 0.12 : 0.04;

    // G3, G4, H4, D5 tutti chord
    [196.0, 392.0, 493.88, 587.33].forEach((freq, idx) => {
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt: boomAt + idx * 0.004,
        durationSec: boomLevel === 'ff' ? 0.68 : 0.4,
        peakGain: idx === 0 ? chordGain * 0.95 : chordGain * 0.78,
        attackSec: 0.014,
        releaseSec: 0.24,
        lowpassHz: boomLevel === 'ff' ? 3800 : 2200,
        vibrato: false,
        pan: (idx / 3) * 0.5 - 0.25,
        space: 'salon',
        reverbMix: 0.38,
      });
    });

    this.scheduleTimpaniBoom(
      ctx,
      boomAt,
      timpaniGain,
      98,
      65,
      boomLevel === 'ff' ? 0.68 : 0.38,
    );
  }

  playVivaldiSeasonCue(season: VivaldiSeasonCueId): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;

    if (season === 'spring') {
      // Bright E-major solo violin bird-trill alternation: H5-C#6-H5-C#6-E5
      const trillNotes: readonly number[] = [
        987.77, 1108.73, 987.77, 1108.73, 987.77, 1108.73, 659.25,
      ];
      trillNotes.forEach((freq, idx) => {
        const isFinal = idx === trillNotes.length - 1;
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.1,
          durationSec: isFinal ? 0.48 : 0.095,
          peakGain: isFinal ? 0.13 : 0.105,
          attackSec: 0.012,
          releaseSec: isFinal ? 0.2 : 0.035,
          lowpassHz: 3400,
          vibrato: isFinal,
          pan: idx % 2 === 0 ? -0.14 : 0.14,
          space: 'salon',
          reverbMix: 0.34,
        });
      });
      return;
    }

    if (season === 'summer') {
      // Rapid dramatic G-minor storm string tremolo + descending scale flash + thunder timpani
      const stormScale: readonly number[] = [
        392.0, 440.0, 466.16, 523.25, 587.33, 523.25, 466.16, 440.0, 392.0,
      ];
      stormScale.forEach((freq, idx) => {
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.085,
          durationSec: 0.11,
          peakGain: 0.125,
          attackSec: 0.012,
          releaseSec: 0.045,
          lowpassHz: 3600,
          vibrato: false,
          pan: (idx / (stormScale.length - 1)) * 0.6 - 0.3,
          space: 'salon',
          reverbMix: 0.36,
        });
      });
      // Storm rumble on G2
      this.scheduleTimpaniBoom(ctx, base, 0.17, 110, 98, 0.48);
      this.scheduleTimpaniBoom(ctx, base + 0.42, 0.2, 98, 73.42, 0.54);
      return;
    }

    if (season === 'autumn') {
      // Buoyant F-major 3/8 baroque hunting-horn fifths: F4-C5-A4-F4-C5
      const hornPattern: readonly {
        readonly freq: number;
        readonly delay: number;
        readonly dur: number;
      }[] = [
        { freq: 349.23, delay: 0.0, dur: 0.19 },
        { freq: 523.25, delay: 0.19, dur: 0.19 },
        { freq: 440.0, delay: 0.38, dur: 0.19 },
        { freq: 349.23, delay: 0.57, dur: 0.19 },
        { freq: 523.25, delay: 0.76, dur: 0.48 },
      ];
      hornPattern.forEach((note, idx) => {
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: note.freq,
          startAt: base + note.delay,
          durationSec: note.dur,
          peakGain: 0.125,
          space: 'salon',
          pan: idx % 2 === 0 ? -0.18 : 0.18,
          warmHorn: true,
        });
      });
      return;
    }

    // 'winter': crisp icy detached F-minor spiccato strings + frost shimmer
    const winterNotes: readonly number[] = [
      349.23, 349.23, 392.0, 392.0, 415.3, 415.3, 523.25,
    ];
    winterNotes.forEach((freq, idx) => {
      const startAt = base + idx * 0.145;
      this.scheduleBowedStringNote(ctx, {
        freqHz: freq,
        startAt,
        durationSec: idx === winterNotes.length - 1 ? 0.3 : 0.09,
        peakGain: 0.125,
        attackSec: 0.008,
        releaseSec: 0.04,
        lowpassHz: 3200,
        vibrato: false,
        space: 'salon',
        reverbMix: 0.3,
      });
      this.scheduleCelestaNote(ctx, freq * 2, startAt, 0.14, 0.045, 0.15);
    });
  }

  playFestiveStageVoice(voice: FestiveStageVoiceId): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;

    if (voice === 'bach-trumpet') {
      // Jubilant D-major Baroque clarino trumpet fanfare (D5-F#5-A5-D6) + festive timpani
      const fanfare: readonly {
        readonly freq: number;
        readonly delay: number;
        readonly dur: number;
      }[] = [
        { freq: 587.33, delay: 0.0, dur: 0.18 },
        { freq: 739.99, delay: 0.18, dur: 0.18 },
        { freq: 880.0, delay: 0.36, dur: 0.18 },
        { freq: 1174.66, delay: 0.54, dur: 0.58 },
      ];
      fanfare.forEach((note) => {
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: note.freq,
          startAt: base + note.delay,
          durationSec: note.dur,
          peakGain: 0.125,
          space: 'cathedral',
          pan: 0.12,
        });
      });
      this.scheduleTimpaniBoom(ctx, base, 0.17, 146.83, 146.83, 0.28);
      this.scheduleTimpaniBoom(ctx, base + 0.36, 0.15, 110.0, 110.0, 0.28);
      this.scheduleTimpaniBoom(ctx, base + 0.54, 0.2, 146.83, 146.83, 0.5);
      return;
    }

    if (voice === 'corelli-pastorale') {
      // Gentle rocking G-major 12/8 pastorale thirds over warm bowed G3 drone
      this.scheduleBowedStringNote(ctx, {
        freqHz: 196.0,
        startAt: base,
        durationSec: 1.62,
        peakGain: 0.085,
        attackSec: 0.14,
        releaseSec: 0.36,
        lowpassHz: 1500,
        vibrato: false,
        pan: 0,
        space: 'chapel',
        reverbMix: 0.34,
      });
      const thirds: readonly (readonly [number, number])[] = [
        [392.0, 493.88],
        [440.0, 523.25],
        [493.88, 587.33],
        [392.0, 493.88],
      ];
      thirds.forEach(([low, high], idx) => {
        const startAt = base + idx * 0.34;
        const dur = idx === thirds.length - 1 ? 0.58 : 0.37;
        this.scheduleBowedStringNote(ctx, {
          freqHz: low,
          startAt,
          durationSec: dur,
          peakGain: 0.095,
          attackSec: 0.06,
          releaseSec: 0.14,
          lowpassHz: 2200,
          vibrato: true,
          pan: -0.2,
          space: 'chapel',
          reverbMix: 0.34,
        });
        this.scheduleBowedStringNote(ctx, {
          freqHz: high,
          startAt,
          durationSec: dur,
          peakGain: 0.09,
          attackSec: 0.06,
          releaseSec: 0.14,
          lowpassHz: 2400,
          vibrato: true,
          pan: 0.2,
          space: 'chapel',
          reverbMix: 0.34,
        });
      });
      return;
    }

    if (voice === 'puccini-clarinet') {
      // Warm expressive B-minor solo operatic clarinet lyrical phrase
      const melody: readonly number[] = [
        369.99, 293.66, 246.94, 277.18, 293.66, 369.99, 329.63, 293.66,
      ];
      melody.forEach((freq, idx) => {
        const startAt = base + idx * 0.24;
        const dur = idx === melody.length - 1 ? 0.62 : 0.28;
        this.scheduleClarinetNote(ctx, freq, startAt, dur, 0.145, 0);
      });
      return;
    }

    // 'dubrovay-cinema': playful staccato concert piano motif -> shimmering wide-pedaled overtone chord
    const motif: readonly number[] = [329.63, 466.16, 739.99];
    motif.forEach((freq, idx) => {
      this.schedulePianoVoice(ctx, freq, base + idx * 0.13, 0.22, 0.15, {
        brightness: 1.25,
        pan: -0.2 + idx * 0.2,
      });
    });
    const overtoneChord: readonly number[] = [
      130.81, 196.0, 293.66, 440.0, 659.25,
    ];
    const chordStart = base + 0.45;
    overtoneChord.forEach((freq, idx) => {
      this.schedulePianoVoice(
        ctx,
        freq,
        chordStart + idx * 0.03,
        1.28,
        0.095,
        {
          brightness: 1.1,
          pan: (idx / (overtoneChord.length - 1)) * 0.6 - 0.3,
          reverbMix: 0.36,
        },
      );
    });
  }

  playFeedbackChime(kind: FeedbackChimeKind): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    const base = ctx.currentTime + 0.01;
    if (kind === 'badge') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        this.scheduleCelestaNote(
          ctx,
          freq,
          base + idx * 0.085,
          0.34,
          0.095,
          -0.2 + idx * 0.13,
        );
      });
      return;
    }

    if (kind === 'correct') {
      [440.0, 554.37].forEach((freq, idx) => {
        this.scheduleCelestaNote(
          ctx,
          freq,
          base + idx * 0.08,
          0.26,
          0.085,
          idx === 0 ? -0.1 : 0.1,
        );
      });
      return;
    }

    // Gentle neutral celesta tap for learning explanations
    this.scheduleCelestaNote(ctx, 392.0, base, 0.2, 0.075, 0);
  }

  playSacreRhythmMatrix(options: SacreRhythmPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const bpm = clamp(options.tempoBpm, 80, 168);
    const stepSec = 30 / bpm;
    const accentSet = new Set(options.accentSteps.map((step) => Math.round(step)));
    const base = ctx.currentTime + 0.025;
    const hasAnyLayer = options.eMajorLayer || options.ebDom7Layer;

    for (let idx = 0; idx < 16; idx += 1) {
      const startAt = base + idx * stepSec;
      const isAccent = accentSet.has(idx);
      const chordDur = isAccent
        ? Math.max(0.11, stepSec * 0.86)
        : Math.max(0.085, stepSec * 0.54);

      if (!hasAnyLayer) {
        // Gentle solo rhythmic pulse fallback when both polychord layers are disabled
        this.schedulePizzicatoHit(
          ctx,
          isAccent ? 329.63 : 196.0,
          startAt,
          isAccent ? 0.16 : 0.1,
          isAccent ? 0.17 : 0.09,
          isAccent,
        );
        if (isAccent) {
          this.scheduleTimpaniBoom(ctx, startAt, 0.19, 112, 77.78, 0.34);
        }
        continue;
      }

      if (options.eMajorLayer) {
        SACRE_E_MAJOR_HZ.forEach((freq, voiceIdx) => {
          const pan = -0.4 + (voiceIdx / (SACRE_E_MAJOR_HZ.length - 1)) * 0.56;
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: chordDur,
            peakGain: isAccent ? 0.078 : 0.042,
            attackSec: 0.009,
            releaseSec: isAccent ? 0.085 : 0.045,
            lowpassHz: isAccent ? 2350 : 1450,
            vibrato: false,
            pan,
            space: 'salon',
            reverbMix: isAccent ? 0.3 : 0.18,
          });
        });
      }

      if (options.ebDom7Layer) {
        SACRE_EB_DOM7_HZ.forEach((freq, voiceIdx) => {
          const pan = -0.34 + (voiceIdx / (SACRE_EB_DOM7_HZ.length - 1)) * 0.68;
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: chordDur,
            peakGain: isAccent ? 0.072 : 0.038,
            attackSec: 0.008,
            releaseSec: isAccent ? 0.075 : 0.04,
            lowpassHz: isAccent ? 4100 : 2400,
            vibrato: false,
            pan,
            space: 'salon',
            reverbMix: isAccent ? 0.28 : 0.17,
          });
        });
      }

      if (isAccent) {
        // Explosive sfz accent: timpani + brass stab + sharp bow-bite transient
        this.scheduleTimpaniBoom(ctx, startAt, 0.21, 116.54, 82.41, 0.38);
        const brassFreqs = options.ebDom7Layer
          ? [311.13, 392.0]
          : [164.81, 207.65];
        brassFreqs.forEach((freq, bIdx) => {
          this.scheduleBaroqueTrumpetNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: Math.max(0.12, stepSec * 0.72),
            peakGain: 0.072,
            space: 'salon',
            pan: bIdx === 0 ? -0.18 : 0.18,
            warmHorn: true,
          });
        });
        this.scheduleNoiseTransient(ctx, {
          startAt,
          durationSec: 0.022,
          peakGain: 0.13,
          filterType: 'bandpass',
          filterFreqHz: 2450,
          filterQ: 1.5,
          space: 'salon',
          reverbMix: 0.2,
          pan: 0,
        });
      } else {
        // Crisp dry staccato bow pulse on unaccented eighths
        this.scheduleNoiseTransient(ctx, {
          startAt,
          durationSec: 0.011,
          peakGain: 0.04,
          filterType: 'bandpass',
          filterFreqHz: 1900,
          filterQ: 1.8,
          space: 'salon',
          reverbMix: 0.12,
        });
      }
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      for (let idx = 0; idx < 16; idx += 1) {
        this.scheduleTimer(idx * stepSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      }
      this.scheduleTimer((16 * stepSec + 0.14) * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playRavelPalette(options: RavelPalettePlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const stationData = RAVEL_STATION_DATA[options.station];
    const { melodyHz, bassHz, stepSec } = stationData;
    const base = ctx.currentTime + 0.025;
    const totalSteps = melodyHz.length;

    if (options.mode === 'piano-1874') {
      // Mussorgsky 1874 raw solo concert grand piano (left hand bass + right hand melody)
      const isChicks = options.station === 'chicks';
      const isKiev = options.station === 'kiev';
      const isCastle = options.station === 'castle';

      melodyHz.forEach((freq, idx) => {
        const startAt = base + idx * stepSec;
        const isFinal = idx === totalSteps - 1;
        const melDur = isChicks
          ? isFinal
            ? 0.28
            : 0.18
          : isFinal
            ? stepSec * 1.95
            : stepSec * 1.15;
        const bassFreq = bassHz[idx] ?? freq * 0.25;

        this.schedulePianoVoice(ctx, freq, startAt, melDur, isKiev ? 0.16 : 0.145, {
          brightness: isChicks ? 1.3 : isCastle ? 0.82 : 1.15,
          pan: 0.16,
          space: 'salon',
          reverbMix: isKiev ? 0.34 : 0.26,
        });

        this.schedulePianoVoice(
          ctx,
          bassFreq,
          startAt + 0.004,
          isChicks ? 0.18 : melDur * 1.05,
          isKiev ? 0.135 : 0.1,
          {
            brightness: isCastle ? 0.72 : 1.05,
            pan: -0.24,
            space: 'salon',
            reverbMix: 0.28,
          },
        );

        if (isKiev || (options.station === 'promenade' && idx % 2 === 0)) {
          this.schedulePianoVoice(
            ctx,
            bassFreq * 2,
            startAt + 0.007,
            melDur * 0.95,
            0.085,
            {
              brightness: 1.05,
              pan: -0.08,
              space: 'salon',
              reverbMix: 0.28,
            },
          );
        }
      });
    } else {
      // Ravel 1922 lush multi-family orchestration
      const allOff =
        !options.brass && !options.woodwinds && !options.strings && !options.bells;
      const useStrings = options.strings || allOff;
      const activeFamilyCount =
        (options.brass ? 1 : 0) +
        (options.woodwinds ? 1 : 0) +
        (useStrings ? 1 : 0) +
        (options.bells ? 1 : 0);
      const mixScale = 1 / Math.sqrt(Math.max(1, activeFamilyCount * 0.75));
      const isChicks = options.station === 'chicks';
      const isCastle = options.station === 'castle';
      const isKiev = options.station === 'kiev';
      const orchSpace: CathedralSpaceId = isKiev ? 'cathedral' : 'salon';

      melodyHz.forEach((freq, idx) => {
        const startAt = base + idx * stepSec;
        const isFinal = idx === totalSteps - 1;
        const noteDur = isChicks
          ? isFinal
            ? 0.26
            : stepSec * 0.68
          : isFinal
            ? stepSec * 2.0
            : stepSec * 1.08;
        const bassFreq = bassHz[idx] ?? freq * 0.25;

        if (options.brass) {
          if (isChicks) {
            if (idx === 0 || idx === 4 || isFinal) {
              this.scheduleBaroqueTrumpetNote(ctx, {
                freqHz: bassFreq * 2,
                startAt,
                durationSec: Math.max(0.14, stepSec * 0.85),
                peakGain: 0.08 * mixScale,
                space: orchSpace,
                pan: 0.28,
                warmHorn: true,
              });
            }
          } else if (isCastle) {
            // Warm distant French horn sustaining the dark siciliano bass
            if (idx % 2 === 0 || isFinal) {
              this.scheduleBaroqueTrumpetNote(ctx, {
                freqHz: bassFreq * 2,
                startAt,
                durationSec: noteDur * 1.4,
                peakGain: 0.075 * mixScale,
                space: orchSpace,
                pan: -0.26,
                warmHorn: true,
              });
            }
          } else {
            // Noble Promenade trumpet or grand Great Gate of Kiev brass choir
            this.scheduleBaroqueTrumpetNote(ctx, {
              freqHz: freq,
              startAt,
              durationSec: noteDur,
              peakGain: (isKiev ? 0.125 : 0.115) * mixScale,
              space: orchSpace,
              pan: 0.22,
              warmHorn: false,
            });
            if (isKiev || idx % 2 === 0) {
              this.scheduleBaroqueTrumpetNote(ctx, {
                freqHz: isKiev ? bassFreq * 2 : freq * 0.5,
                startAt: startAt + 0.006,
                durationSec: noteDur,
                peakGain: (isKiev ? 0.095 : 0.075) * mixScale,
                space: orchSpace,
                pan: -0.24,
                warmHorn: true,
              });
            }
          }
        }

        if (options.woodwinds) {
          // Star alto-sax / clarinet reed voice on Castle, chirping high winds on Chicks
          const wwGain = isCastle
            ? 0.145
            : isChicks
              ? 0.13
              : 0.095;
          this.scheduleClarinetNote(
            ctx,
            freq,
            startAt,
            Math.max(0.14, isChicks ? stepSec * 0.65 : noteDur),
            wwGain * mixScale,
            isCastle ? 0 : -0.16,
          );
          if (isChicks && idx % 2 === 0) {
            this.scheduleClarinetNote(
              ctx,
              freq * 0.75,
              startAt + 0.015,
              0.14,
              0.065 * mixScale,
              0.2,
            );
          }
        }

        if (useStrings) {
          if (isChicks) {
            // Crisp short pizzicato plucks under the chirping chicks
            this.schedulePizzicatoHit(
              ctx,
              allOff ? freq : bassFreq * 2,
              startAt,
              0.14,
              (allOff ? 0.11 : 0.1) * mixScale,
              idx === 0 || idx === 4,
            );
          } else {
            // Lush bowed string harmonic bed (bass + singing upper strings)
            this.scheduleBowedStringNote(ctx, {
              freqHz: bassFreq,
              startAt,
              durationSec: noteDur * 1.12,
              peakGain: 0.095 * mixScale,
              attackSec: 0.055,
              releaseSec: 0.14,
              lowpassHz: 1850,
              vibrato: false,
              pan: -0.34,
              space: orchSpace,
              reverbMix: isKiev ? 0.44 : 0.36,
            });
            this.scheduleBowedStringNote(ctx, {
              freqHz: freq,
              startAt,
              durationSec: noteDur,
              peakGain: (allOff ? 0.105 : 0.1) * mixScale,
              attackSec: isCastle ? 0.08 : 0.045,
              releaseSec: 0.15,
              lowpassHz: isCastle ? 2200 : 2800,
              vibrato: !isChicks,
              pan: 0.32,
              space: orchSpace,
              reverbMix: isKiev ? 0.44 : 0.36,
            });
          }
        }

        if (options.bells) {
          const ringStep = isKiev
            ? idx === 0 || idx === 2 || idx === 4 || idx === 6 || isFinal
            : isChicks
              ? idx === 0 || idx === 2 || idx === 4 || idx === 5 || isFinal
              : isCastle
                ? idx === 0 || idx === 4 || isFinal
                : idx === 0 || idx === 3 || idx === 4 || isFinal;
          if (ringStep) {
            const bellFreq = isKiev ? bassFreq * 2 : freq;
            this.scheduleTubularBellNote(
              ctx,
              bellFreq,
              startAt,
              isChicks ? 0.65 : Math.max(1.25, stepSec * 3.1),
              (isKiev ? 0.145 : isChicks ? 0.085 : 0.11) * mixScale,
              idx % 2 === 0 ? -0.18 : 0.18,
            );
            if (isKiev && (idx === 0 || isFinal)) {
              this.scheduleTubularBellNote(
                ctx,
                freq,
                startAt + 0.025,
                1.95,
                0.105 * mixScale,
                0.24,
              );
            }
          }
        }
      });
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      for (let idx = 0; idx < totalSteps; idx += 1) {
        this.scheduleTimer(idx * stepSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      }
      const tailSec = options.station === 'chicks' ? 0.32 : stepSec * 1.4;
      this.scheduleTimer(((totalSteps - 1) * stepSec + tailSec) * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playClarinoHarmonic(partialNumber: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const n = clamp(Math.round(partialNumber), 2, 16);
    const freqHz = NATURAL_TRUMPET_D2_HZ * n;
    const startAt = ctx.currentTime + 0.02;

    this.scheduleBaroqueTrumpetNote(ctx, {
      freqHz,
      startAt,
      durationSec: 0.92,
      peakGain: 0.145,
      space: 'cathedral',
      pan: 0,
      warmHorn: false,
    });
  }

  playTelemannClarinoPhrase(options: TelemannClarinoPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const phrase = TELEMANN_CLARINO_PHRASES[options.mode];
    const base = ctx.currentTime + 0.025;
    const totalSteps = phrase.partials.length;

    phrase.partials.forEach((partial, idx) => {
      const startAt = base + idx * phrase.stepSec;
      const isFinal = idx === totalSteps - 1;
      const noteDur = isFinal ? phrase.finalDurSec : phrase.stepSec * 0.92;
      const freqHz = NATURAL_TRUMPET_D2_HZ * partial;

      this.scheduleBaroqueTrumpetNote(ctx, {
        freqHz,
        startAt,
        durationSec: noteDur,
        peakGain: isFinal ? 0.14 : 0.125,
        space: 'cathedral',
        pan: 0.16,
        warmHorn: false,
      });

      if (options.continuo) {
        // Dominant A-major harmony on odd upper partials (9, 11, 13, 15), D-major tonic otherwise
        const isDominant =
          partial === 9 || partial === 11 || partial === 13 || partial === 15;
        const bassHz = isDominant ? 110.0 : 146.83;
        const chordHz = isDominant
          ? [110.0, 220.0, 277.18, 329.63]
          : [146.83, 220.0, 293.66, 369.99];

        // Warm cello basso continuo
        this.scheduleBowedStringNote(ctx, {
          freqHz: bassHz,
          startAt,
          durationSec: isFinal ? noteDur * 1.05 : phrase.stepSec * 0.96,
          peakGain: 0.085,
          attackSec: 0.025,
          releaseSec: 0.09,
          lowpassHz: 1450,
          vibrato: false,
          pan: -0.28,
          space: 'cathedral',
          reverbMix: 0.34,
        });

        // Crisp Baroque harpsichord continuo chord on strong beats (every 2 steps + final)
        if (idx % 2 === 0 || isFinal) {
          chordHz.forEach((cFreq, cIdx) => {
            this.scheduleHarpsichordPluck(
              ctx,
              cFreq,
              startAt + cIdx * 0.008,
              isFinal ? 0.56 : Math.max(0.22, phrase.stepSec * 1.25),
              0.048,
              -0.22 + cIdx * 0.08,
            );
          });
        }
      }
    });

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      for (let idx = 0; idx < totalSteps; idx += 1) {
        this.scheduleTimer(idx * phrase.stepSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      }
      const totalDurationSec =
        (totalSteps - 1) * phrase.stepSec + phrase.finalDurSec + 0.14;
      this.scheduleTimer(totalDurationSec * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playSpecialInstrumentWorld(options: SpecialInstrumentPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const stepOffsetsSec: number[] = [];
    let endOffsetSec = 0;

    if (options.world === 'kodaly-cimbalom') {
      const bpm = clamp(options.tempoBpm ?? 108, 72, 156);
      const unitSec = (60 / bpm) * 0.68;
      const useBokazo = options.bokazoSnap ?? false;
      let cursorSec = 0;

      KODALY_VERBUNKOS_HZ.forEach((freq, idx) => {
        const isFinal = idx === KODALY_VERBUNKOS_HZ.length - 1;
        const stepDur = useBokazo
          ? idx % 2 === 0
            ? unitSec * 0.55
            : unitSec * 1.45
          : unitSec;
        const startAt = base + cursorSec;
        stepOffsetsSec.push(cursorSec);

        const ringDur = isFinal ? Math.max(0.95, stepDur * 2.1) : stepDur * 1.45;
        const pan = -0.22 + (idx / (KODALY_VERBUNKOS_HZ.length - 1)) * 0.44;
        this.scheduleCimbalomNote(
          ctx,
          freq,
          startAt,
          ringDur,
          isFinal ? 0.165 : 0.145,
          pan,
        );

        // Sympathetic upper octave resonance on accented verbunkos notes
        if (idx === 3 || idx === 4 || isFinal) {
          this.scheduleCimbalomNote(
            ctx,
            freq * 2,
            startAt + 0.012,
            ringDur * 0.72,
            0.068,
            pan * 0.6,
          );
        }

        if (useBokazo) {
          const bassHz = KODALY_BASS_HZ[idx] ?? 73.42;
          if (idx % 2 === 0 || isFinal) {
            this.scheduleCimbalomNote(
              ctx,
              bassHz,
              startAt,
              Math.max(0.35, stepDur * 1.6),
              0.115,
              -0.32,
            );
            this.schedulePizzicatoHit(
              ctx,
              bassHz * 2,
              startAt,
              0.16,
              0.095,
              idx === 6 || isFinal,
            );
          }
          // Authentic bokazo heel-click snap accent on final closing pair
          if (idx === 6 || isFinal) {
            this.scheduleNoiseTransient(ctx, {
              startAt,
              durationSec: 0.014,
              peakGain: 0.11,
              filterType: 'bandpass',
              filterFreqHz: 2600,
              filterQ: 2.4,
              space: 'salon',
              reverbMix: 0.18,
              pan: 0,
            });
          }
        } else if (idx % 2 === 0) {
          const bassHz = KODALY_BASS_HZ[idx] ?? 73.42;
          this.scheduleCimbalomNote(
            ctx,
            bassHz * 2,
            startAt,
            unitSec * 1.7,
            0.075,
            -0.28,
          );
        }

        cursorSec += stepDur;
      });
      endOffsetSec = cursorSec + 0.45;
    } else if (options.world === 'tchaikovsky-celesta') {
      const bpm = clamp(options.tempoBpm ?? 104, 72, 156);
      const stepSec = (60 / bpm) * 0.54;
      const sparkle = clamp(options.sparkleBalance ?? 65, 0, 100) / 100;
      const celestaGain = 0.03 + sparkle * 0.14;
      const clarinetGain = 0.03 + (1 - sparkle) * 0.135;

      TCHAIKOVSKY_CELESTA_HZ.forEach((freq, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        const isFinal = idx === TCHAIKOVSKY_CELESTA_HZ.length - 1;
        stepOffsetsSec.push(offsetSec);

        // Crystalline Paris Mustel celesta in high register
        if (sparkle > 0.02) {
          this.scheduleCelestaNote(
            ctx,
            freq,
            startAt,
            isFinal ? 0.72 : stepSec * 1.45,
            celestaGain,
            0.22,
          );
          if (sparkle > 0.55) {
            this.scheduleCelestaNote(
              ctx,
              freq * 2,
              startAt + 0.01,
              0.38,
              celestaGain * 0.28 * (sparkle - 0.45),
              0.32,
            );
          }
        }

        // Dark velvety bass clarinet dialogue in E3/B2 chalumeau register
        if (sparkle < 0.98) {
          const bcFreq = TCHAIKOVSKY_BASS_CLARINET_HZ[idx] ?? 164.81;
          this.scheduleClarinetNote(
            ctx,
            bcFreq,
            startAt + 0.018,
            isFinal ? 0.62 : Math.max(0.18, stepSec * 0.96),
            clarinetGain,
            -0.26,
          );
        }

        // Tiptoeing pizzicato string accompaniment pulse
        const pizzFreq = idx % 2 === 0 ? 164.81 : 123.47;
        this.schedulePizzicatoHit(
          ctx,
          pizzFreq,
          startAt,
          0.14,
          0.072,
          idx === 0 || idx === 4,
        );
      });

      endOffsetSec = TCHAIKOVSKY_CELESTA_HZ.length * stepSec + 0.35;
    } else {
      // 'leontovych-bells': 16 steps = 4 bars of 3/4 (authentic quarter-eighth-eighth-quarter cell)
      // Tenor (D4-C4-Bb3-A3) and Bass (G2-F2-Eb2-D2) change cleanly on every bar downbeat (idx % 4 === 0)
      const bpm = clamp(options.tempoBpm ?? 138, 72, 168);
      const beatSec = 60 / bpm;
      const barSec = beatSec * 3;
      const cellBeatDurs: readonly number[] = [1.0, 0.5, 0.5, 1.0];
      const voices = clamp(Math.round(options.bellVoices ?? 4), 1, 4);
      const voiceNorm = 1 / Math.sqrt(Math.max(1, voices * 0.72));

      let cursorSec = 0;
      for (let idx = 0; idx < 16; idx += 1) {
        const beatInCell = cellBeatDurs[idx % 4] ?? 1.0;
        const noteStepSec = beatSec * beatInCell;
        const offsetSec = cursorSec;
        cursorSec += noteStepSec;

        const startAt = base + offsetSec;
        const isFinal = idx === 15;
        stepOffsetsSec.push(offsetSec);

        // Voice 1: crisp celesta + bell soprano ostinato (Bb4 - A4 - Bb4 - G4)
        const sopFreq = LEONTOVYCH_SOPRANO_CELL_HZ[idx % 4] ?? 466.16;
        this.scheduleCelestaNote(
          ctx,
          sopFreq,
          startAt,
          isFinal ? 0.85 : noteStepSec * 1.35,
          0.135 * voiceNorm,
          0.26,
        );
        if (idx % 4 === 0 || isFinal) {
          this.scheduleTubularBellNote(
            ctx,
            sopFreq,
            startAt,
            isFinal ? 1.35 : barSec * 0.72,
            0.078 * voiceNorm,
            0.3,
          );
        }

        // Voice 2: alto harmony a third below (G4 - F4 - G4 - Eb4)
        if (voices >= 2) {
          const altoFreq = LEONTOVYCH_ALTO_CELL_HZ[idx % 4] ?? 392.0;
          this.scheduleCelestaNote(
            ctx,
            altoFreq,
            startAt + 0.006,
            isFinal ? 0.82 : noteStepSec * 1.3,
            0.105 * voiceNorm,
            -0.22,
          );
        }

        // Voice 3: tenor counter-chime descending tetrachord on each bar downbeat (D4 -> C4 -> Bb3 -> A3)
        if (voices >= 3 && idx % 4 === 0) {
          const barIdx = Math.floor(idx / 4) % LEONTOVYCH_TENOR_LINE_HZ.length;
          const tenorFreq = LEONTOVYCH_TENOR_LINE_HZ[barIdx] ?? 293.66;
          this.scheduleTubularBellNote(
            ctx,
            tenorFreq,
            startAt,
            barSec * 1.05,
            0.105 * voiceNorm,
            -0.12,
          );
        }

        // Voice 4: resonant cathedral tubular bass bells on each bar downbeat (G2 - F2 - Eb2 - D2)
        if (voices >= 4 && idx % 4 === 0) {
          const barIdx = Math.floor(idx / 4) % LEONTOVYCH_BASS_BELLS_HZ.length;
          const bassBellFreq = LEONTOVYCH_BASS_BELLS_HZ[barIdx] ?? 98.0;
          this.scheduleTubularBellNote(
            ctx,
            bassBellFreq,
            startAt,
            barSec * 1.18,
            0.13 * voiceNorm,
            0,
          );
        }
      }

      endOffsetSec = cursorSec + 0.65;
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      stepOffsetsSec.forEach((offsetSec, idx) => {
        this.scheduleTimer(offsetSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      });
      this.scheduleTimer(endOffsetSec * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  private schedulePiccoloFluteNote(
    ctx: AudioContext,
    options: {
      readonly freqHz: number;
      readonly startAt: number;
      readonly durationSec: number;
      readonly peakGain: number;
      readonly pan?: number;
      readonly space?: CathedralSpaceId;
      readonly reverbMix?: number;
      readonly airyLevel?: number;
    },
  ): void {
    const safeFreq = clamp(options.freqHz, 220, 12500);
    const safeDuration = Math.max(0.12, options.durationSec);
    const space = options.space ?? 'salon';
    const reverbMix = options.reverbMix ?? 0.36;

    try {
      const voiceGain = ctx.createGain();
      const attack = Math.min(0.032, safeDuration * 0.32);
      const release = Math.min(0.095, safeDuration * 0.42);
      const sustainEnd = Math.max(
        options.startAt + attack,
        options.startAt + safeDuration - release,
      );

      voiceGain.gain.setValueAtTime(0.0001, options.startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, options.peakGain),
        options.startAt + attack,
      );
      voiceGain.gain.setValueAtTime(
        Math.max(0.001, options.peakGain),
        sustainEnd,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        options.startAt + safeDuration,
      );

      const oscMain = ctx.createOscillator();
      const oscOver = ctx.createOscillator();
      oscMain.type = 'sine';
      oscOver.type = 'sine';
      setParamValue(oscMain.frequency, safeFreq, options.startAt);
      setParamValue(
        oscOver.frequency,
        clamp(safeFreq * 2, 440, 13000),
        options.startAt,
      );

      const gMain = ctx.createGain();
      const gOver = ctx.createGain();
      gMain.gain.setValueAtTime(0.84, options.startAt);
      gOver.gain.setValueAtTime(0.16, options.startAt);

      oscMain.connect(gMain);
      oscOver.connect(gOver);
      gMain.connect(voiceGain);
      gOver.connect(voiceGain);

      if (safeDuration >= 0.24) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        setParamValue(lfo.frequency, 5.6, options.startAt);
        lfoGain.gain.setValueAtTime(0.0001, options.startAt);
        lfoGain.gain.linearRampToValueAtTime(
          safeFreq * 0.005,
          options.startAt + 0.12,
        );
        lfo.connect(lfoGain);
        lfoGain.connect(oscMain.frequency);
        this.registerSource(lfo);
        lfo.start(options.startAt);
        lfo.stop(options.startAt + safeDuration + 0.03);
      }

      this.routeOutput(ctx, voiceGain, {
        startAt: options.startAt,
        pan: options.pan,
        space,
        reverbMix,
      });

      this.registerSource(oscMain, voiceGain);
      this.registerSource(oscOver, voiceGain);
      oscMain.start(options.startAt);
      oscOver.start(options.startAt);
      oscMain.stop(options.startAt + safeDuration + 0.03);
      oscOver.stop(options.startAt + safeDuration + 0.03);
    } catch {
      this.scheduleTone(ctx, {
        freqHz: safeFreq,
        startAt: options.startAt,
        durationSec: safeDuration,
        peakGain: options.peakGain,
        wave: 'sine',
        attackSec: 0.03,
        releaseSec: 0.09,
        pan: options.pan,
        space,
        reverbMix,
      });
    }

    // Airy embouchure jet chiff
    this.scheduleNoiseTransient(ctx, {
      startAt: options.startAt,
      durationSec: 0.026,
      peakGain: options.peakGain * (options.airyLevel ?? 0.16),
      filterType: 'bandpass',
      filterFreqHz: clamp(safeFreq * 1.4, 1600, 6400),
      filterQ: 2.2,
      space,
      reverbMix: reverbMix * 0.7,
      pan: options.pan,
    });
  }

  private scheduleBoleroSnareHit(
    ctx: AudioContext,
    startAt: number,
    peakGain: number,
    isAccent: boolean,
  ): void {
    // Crisp filtered snare wire burst
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: isAccent ? 0.092 : 0.056,
      peakGain: peakGain * (isAccent ? 1.0 : 0.72),
      filterType: 'bandpass',
      filterFreqHz: isAccent ? 2850 : 3250,
      filterQ: 1.15,
      space: 'salon',
      reverbMix: 0.24,
      pan: -0.08,
    });

    // Tight snare drum shell body resonance (also ensures audible pulse on minimal mocks)
    this.scheduleTone(ctx, {
      freqHz: isAccent ? 192 : 206,
      startAt,
      durationSec: isAccent ? 0.068 : 0.044,
      peakGain: peakGain * (isAccent ? 0.42 : 0.26),
      wave: 'triangle',
      attackSec: 0.003,
      releaseSec: 0.036,
      pan: -0.08,
      space: 'salon',
      reverbMix: 0.2,
    });
  }

  private scheduleTromboneGlissando(
    ctx: AudioContext,
    startAt: number,
    startHz: number,
    endHz: number,
    durationSec: number,
    peakGain: number,
    pan = 0.2,
  ): void {
    const safeDuration = Math.max(0.24, durationSec);
    try {
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.0001, startAt);
      voiceGain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.025,
      );
      voiceGain.gain.setValueAtTime(
        Math.max(0.001, peakGain * 0.92),
        startAt + safeDuration * 0.72,
      );
      voiceGain.gain.exponentialRampToValueAtTime(
        0.0001,
        startAt + safeDuration,
      );

      let target: AudioNode = voiceGain;
      if (typeof ctx.createBiquadFilter === 'function') {
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2200, startAt);
        lp.frequency.exponentialRampToValueAtTime(
          780,
          startAt + safeDuration * 0.92,
        );
        setParamValue(lp.Q, 1.5, startAt);
        lp.connect(voiceGain);
        target = lp;
      }

      const oscSaw = ctx.createOscillator();
      const oscTri = ctx.createOscillator();
      oscSaw.type = 'sawtooth';
      oscTri.type = 'triangle';
      oscSaw.frequency.setValueAtTime(startHz, startAt);
      oscSaw.frequency.exponentialRampToValueAtTime(
        Math.max(40, endHz),
        startAt + safeDuration * 0.86,
      );
      oscTri.frequency.setValueAtTime(startHz, startAt);
      oscTri.frequency.exponentialRampToValueAtTime(
        Math.max(40, endHz),
        startAt + safeDuration * 0.86,
      );

      const gSaw = ctx.createGain();
      const gTri = ctx.createGain();
      gSaw.gain.setValueAtTime(0.68, startAt);
      gTri.gain.setValueAtTime(0.42, startAt);

      oscSaw.connect(gSaw);
      oscTri.connect(gTri);
      gSaw.connect(target);
      gTri.connect(target);

      this.routeOutput(ctx, voiceGain, {
        startAt,
        pan,
        space: 'cathedral',
        reverbMix: 0.42,
      });

      this.registerSource(oscSaw, voiceGain);
      this.registerSource(oscTri, voiceGain);
      oscSaw.start(startAt);
      oscTri.start(startAt);
      oscSaw.stop(startAt + safeDuration + 0.03);
      oscTri.stop(startAt + safeDuration + 0.03);
    } catch {
      this.scheduleTone(ctx, {
        freqHz: endHz,
        startAt,
        durationSec: safeDuration,
        peakGain,
        wave: 'sawtooth',
        attackSec: 0.02,
        releaseSec: 0.1,
        pan,
        space: 'cathedral',
        reverbMix: 0.42,
      });
    }
  }

  private scheduleClockTick(
    ctx: AudioContext,
    startAt: number,
    peakGain: number,
    isAccent: boolean,
  ): void {
    this.scheduleNoiseTransient(ctx, {
      startAt,
      durationSec: 0.012,
      peakGain: peakGain * (isAccent ? 1.0 : 0.68),
      filterType: 'bandpass',
      filterFreqHz: isAccent ? 3600 : 2800,
      filterQ: 3.4,
      space: 'chapel',
      reverbMix: 0.14,
      pan: isAccent ? 0.14 : -0.14,
    });
    this.scheduleTone(ctx, {
      freqHz: isAccent ? 2280 : 1760,
      startAt,
      durationSec: 0.018,
      peakGain: peakGain * (isAccent ? 0.28 : 0.18),
      wave: 'sine',
      attackSec: 0.002,
      releaseSec: 0.012,
      pan: isAccent ? 0.14 : -0.14,
      space: 'chapel',
      reverbMix: 0.12,
    });
  }

  playBoleroSpectralOrgan(options: BoleroSpectralPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const stepSec = 0.34;
    const isEMajor = options.modulation === 'e-major';
    const transpose = isEMajor ? MAJOR_THIRD_RATIO : 1;

    const allHarmonicLayersOff =
      !options.horn &&
      !options.celesta &&
      !options.piccolo2 &&
      !options.piccolo1;
    const useHorn =
      options.horn || (allHarmonicLayersOff && !options.snareOstinato);
    const useSnare = options.snareOstinato || allHarmonicLayersOff;

    const activeSpectralCount =
      (useHorn ? 1 : 0) +
      (options.celesta ? 1 : 0) +
      (options.piccolo2 ? 1 : 0) +
      (options.piccolo1 ? 1 : 0);
    const mixScale = 1 / Math.sqrt(Math.max(1, activeSpectralCount * 0.72));

    BOLERO_C_MAJOR_HZ.forEach((rawFreq, idx) => {
      const freq = rawFreq * transpose;
      const startAt = base + idx * stepSec;
      const isFinal = idx === BOLERO_C_MAJOR_HZ.length - 1;
      const noteDur = isFinal ? stepSec * 2.05 : stepSec * 0.94;

      // 1st harmonic: warm French horn fundamental (Rehearsal 8)
      if (useHorn) {
        const hornGain =
          allHarmonicLayersOff && !options.snareOstinato
            ? 0.095
            : (isFinal ? 0.145 : 0.13) * mixScale;
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: freq,
          startAt,
          durationSec: noteDur,
          peakGain: hornGain,
          space: 'salon',
          pan: -0.18,
          warmHorn: true,
        });
      }

      // 2nd and 4th harmonics: crystalline celesta octave + double-octave
      if (options.celesta) {
        this.scheduleCelestaNote(
          ctx,
          freq * 2,
          startAt + 0.004,
          isFinal ? 0.88 : stepSec * 1.28,
          0.11 * mixScale,
          0.08,
        );
        this.scheduleCelestaNote(
          ctx,
          freq * 4,
          startAt + 0.008,
          isFinal ? 0.68 : stepSec * 0.96,
          0.058 * mixScale,
          0.14,
        );
      }

      // 3rd harmonic: Piccolo 2 in G (duodecima = octave + fifth)
      if (options.piccolo2) {
        this.schedulePiccoloFluteNote(ctx, {
          freqHz: freq * 3,
          startAt: startAt + 0.006,
          durationSec: noteDur * 0.92,
          peakGain: 0.082 * mixScale,
          pan: -0.06,
          space: 'salon',
          reverbMix: 0.34,
        });
      }

      // 5th harmonic: Piccolo 1 in E (two octaves + major third)
      if (options.piccolo1) {
        this.schedulePiccoloFluteNote(ctx, {
          freqHz: freq * 5,
          startAt: startAt + 0.008,
          durationSec: noteDur * 0.88,
          peakGain: 0.064 * mixScale,
          pan: 0.22,
          space: 'salon',
          reverbMix: 0.36,
          airyLevel: 0.2,
        });
      }

      // Authentic 3/4 Bolero snare ostinato with triplet subdivisions
      if (useSnare) {
        const snareLevel =
          allHarmonicLayersOff && !options.snareOstinato ? 0.068 : 0.092;
        const beatInBar = idx % 3;
        this.scheduleBoleroSnareHit(ctx, startAt, snareLevel, beatInBar === 0);

        if (beatInBar === 0 || beatInBar === 1) {
          // Crisp Bolero sixteenth-triplet figure leading into next beat
          const tripBase = startAt + stepSec * 0.5;
          const tripStep = (stepSec * 0.5) / 3;
          this.scheduleBoleroSnareHit(ctx, tripBase, snareLevel * 0.62, false);
          this.scheduleBoleroSnareHit(
            ctx,
            tripBase + tripStep,
            snareLevel * 0.58,
            false,
          );
          this.scheduleBoleroSnareHit(
            ctx,
            tripBase + tripStep * 2,
            snareLevel * 0.68,
            false,
          );
        } else if (!isFinal) {
          this.scheduleBoleroSnareHit(
            ctx,
            startAt + stepSec * 0.5,
            snareLevel * 0.72,
            false,
          );
        }
      }

      // Dramatic E-major finale trombone glissando + bass drum accent on final beat
      if (isEMajor && isFinal) {
        this.scheduleTromboneGlissando(
          ctx,
          startAt + 0.04,
          164.81,
          82.41,
          0.66,
          0.165,
          0.22,
        );
        this.scheduleTimpaniBoom(ctx, startAt, 0.18, 112, 52, 0.68);
      }
    });

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      const totalSteps = BOLERO_C_MAJOR_HZ.length;
      for (let idx = 0; idx < totalSteps; idx += 1) {
        this.scheduleTimer(idx * stepSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      }
      this.scheduleTimer(((totalSteps - 1) * stepSec + 0.76) * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playTristanProkofievLab(options: TristanProkofievPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const stepOffsetsSec: number[] = [];
    let endOffsetSec = 0;

    if (options.mode === 'tristan') {
      const resolution = options.resolution ?? 'tristan-e7';
      const offsets: readonly number[] = [0, 1.05, 2.25, 3.45];
      offsets.forEach((sec) => stepOffsetsSec.push(sec));

      // Step 0: Cello rising minor sixth (A2 -> F3 -> E3)
      const celloNotes: readonly {
        readonly freq: number;
        readonly offset: number;
        readonly dur: number;
      }[] = [
        { freq: 110.0, offset: 0, dur: 0.42 },
        { freq: 174.61, offset: 0.36, dur: 0.44 },
        { freq: 164.81, offset: 0.74, dur: 0.34 },
      ];
      for (const note of celloNotes) {
        this.scheduleBowedStringNote(ctx, {
          freqHz: note.freq,
          startAt: base + note.offset,
          durationSec: note.dur,
          peakGain: 0.135,
          attackSec: 0.06,
          releaseSec: 0.12,
          lowpassHz: 1500,
          vibrato: true,
          pan: -0.22,
          space: 'cathedral',
          reverbMix: 0.42,
        });
      }

      // Step 1: Iconic Tristan chord (F3 - B3 - D#4 - G#4)
      const tristanAt = base + offsets[1];
      TRISTAN_CHORD_HZ.forEach((freq, idx) => {
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt: tristanAt + idx * 0.012,
          durationSec: 1.22,
          peakGain: 0.092,
          attackSec: 0.085,
          releaseSec: 0.2,
          lowpassHz: 2350,
          vibrato: idx >= 2,
          pan: -0.24 + idx * 0.16,
          space: 'cathedral',
          reverbMix: 0.48,
        });
        if (idx >= 2) {
          this.scheduleClarinetNote(
            ctx,
            freq,
            tristanAt + 0.02,
            1.14,
            0.068,
            idx === 2 ? -0.06 : 0.14,
          );
        }
      });

      // Step 2: Oboe chromatic sigh (G#4 -> A4 -> A#4 -> B4) into unresolved E7
      const sighAt = base + offsets[2];
      TRISTAN_E7_CHORD_HZ.forEach((freq, idx) => {
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt: sighAt,
          durationSec: 1.24,
          peakGain: 0.084,
          attackSec: 0.07,
          releaseSec: 0.18,
          lowpassHz: 2200,
          vibrato: idx >= 2,
          pan: -0.26 + idx * 0.17,
          space: 'cathedral',
          reverbMix: 0.46,
        });
      });
      TRISTAN_OBOE_SIGH_HZ.forEach((freq, idx) => {
        const isLast = idx === TRISTAN_OBOE_SIGH_HZ.length - 1;
        this.scheduleClarinetNote(
          ctx,
          freq,
          sighAt + idx * 0.26,
          isLast ? 0.54 : 0.29,
          isLast ? 0.115 : 0.098,
          0.12,
        );
      });

      // Step 3: Resolution branch
      const resAt = base + offsets[3];
      if (resolution === 'tristan-e7') {
        const e7Spread: readonly number[] = [
          82.41, 164.81, 207.65, 246.94, 293.66, 493.88,
        ];
        e7Spread.forEach((freq, idx) => {
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt: resAt + idx * 0.01,
            durationSec: 1.62,
            peakGain: idx === 0 ? 0.095 : 0.078,
            attackSec: 0.09,
            releaseSec: 0.34,
            lowpassHz: 2300,
            vibrato: idx >= 3,
            pan: -0.3 + idx * 0.12,
            space: 'cathedral',
            reverbMix: 0.54,
          });
        });
        this.scheduleClarinetNote(ctx, 493.88, resAt + 0.03, 1.48, 0.088, 0.14);
      } else if (resolution === 'deceptive-f') {
        TRISTAN_DECEPTIVE_F_HZ.forEach((freq, idx) => {
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt: resAt + idx * 0.01,
            durationSec: 1.6,
            peakGain: idx === 0 ? 0.115 : 0.088,
            attackSec: 0.07,
            releaseSec: 0.32,
            lowpassHz: 2500,
            vibrato: idx >= 2,
            pan: -0.28 + idx * 0.14,
            space: 'cathedral',
            reverbMix: 0.5,
          });
        });
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: 174.61,
          startAt: resAt + 0.02,
          durationSec: 1.4,
          peakGain: 0.088,
          space: 'cathedral',
          pan: -0.14,
          warmHorn: true,
        });
      } else {
        // 'liebestod-b': radiant B major (H-dur) transfiguration with harp and celesta halo
        TRISTAN_LIEBESTOD_B_HZ.forEach((freq, idx) => {
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt: resAt + idx * 0.014,
            durationSec: 1.78,
            peakGain: idx === 0 ? 0.105 : 0.082,
            attackSec: 0.11,
            releaseSec: 0.38,
            lowpassHz: 2900,
            vibrato: idx >= 2,
            pan: -0.32 + idx * 0.13,
            space: 'cathedral',
            reverbMix: 0.58,
          });
          this.scheduleHarpPluck(
            ctx,
            freq,
            resAt + idx * 0.065,
            1.35,
            0.056,
            -0.25 + idx * 0.1,
          );
        });
        [493.88, 622.25, 739.99, 987.77].forEach((freq, idx) => {
          this.scheduleCelestaNote(
            ctx,
            freq,
            resAt + 0.12 + idx * 0.09,
            1.15,
            0.062,
            0.08 + idx * 0.08,
          );
        });
      }

      endOffsetSec = 5.15;
    } else if (options.julietWindow) {
      // Prokofiev B-section Moderato tranquillo: solo flute, celesta, translucent strings
      const stepSec = 0.36;
      PROKOFIEV_JULIET_FLUTE_HZ.forEach((freq, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        const isFinal = idx === PROKOFIEV_JULIET_FLUTE_HZ.length - 1;
        const noteDur = isFinal ? stepSec * 2.1 : stepSec * 1.04;
        stepOffsetsSec.push(offsetSec);

        this.schedulePiccoloFluteNote(ctx, {
          freqHz: freq,
          startAt,
          durationSec: noteDur,
          peakGain: 0.12,
          pan: 0.1,
          space: 'salon',
          reverbMix: 0.42,
        });

        this.scheduleCelestaNote(
          ctx,
          freq * (idx % 2 === 0 ? 1 : 2),
          startAt + 0.015,
          isFinal ? 0.92 : stepSec * 1.35,
          0.066,
          0.26,
        );

        const bassHz = PROKOFIEV_JULIET_BASS_HZ[idx] ?? 123.47;
        this.scheduleBowedStringNote(ctx, {
          freqHz: bassHz,
          startAt,
          durationSec: noteDur * 1.08,
          peakGain: 0.082,
          attackSec: 0.065,
          releaseSec: 0.16,
          lowpassHz: 1800,
          vibrato: true,
          pan: -0.26,
          space: 'salon',
          reverbMix: 0.42,
        });
        if (idx % 2 === 0 || isFinal) {
          this.scheduleHarpPluck(ctx, bassHz * 2, startAt, 0.72, 0.06, -0.14);
        }
      });

      endOffsetSec = PROKOFIEV_JULIET_FLUTE_HZ.length * stepSec + 0.55;
    } else {
      // Prokofiev Dance of the Knights (Allegro pesante, e-moll)
      const displacement = options.displacementPct ?? 100;
      const melodyTable =
        displacement === 0
          ? PROKOFIEV_DIATONIC_HZ
          : displacement === 50
            ? PROKOFIEV_HALF_DISPLACED_HZ
            : PROKOFIEV_FULL_DISPLACED_HZ;
      let cursorSec = 0;

      melodyTable.forEach((freq, idx) => {
        const isHeavyBeat = idx % 2 === 0;
        const isFinal = idx === melodyTable.length - 1;
        const stepDur = isFinal ? 0.54 : isHeavyBeat ? 0.44 : 0.24;
        const startAt = base + cursorSec;
        stepOffsetsSec.push(cursorSec);
        cursorSec += stepDur;

        const bassHz = PROKOFIEV_BASS_OSTINATO_HZ[idx] ?? 82.41;

        // Heavy low brass / tuba ostinato
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: bassHz,
          startAt,
          durationSec: Math.max(0.18, stepDur * 0.88),
          peakGain: isHeavyBeat ? 0.135 : 0.105,
          space: 'salon',
          pan: -0.24,
          warmHorn: true,
        });

        // Pounding low strings & timpani weight on dotted downbeats
        this.schedulePizzicatoHit(
          ctx,
          bassHz * 2,
          startAt,
          0.18,
          isHeavyBeat ? 0.11 : 0.08,
          isHeavyBeat,
        );
        if (isHeavyBeat || isFinal) {
          this.scheduleTimpaniBoom(
            ctx,
            startAt,
            isFinal ? 0.145 : 0.115,
            bassHz * 1.45,
            bassHz,
            0.34,
          );
        }

        // Biting angular violin theme
        this.scheduleBowedStringNote(ctx, {
          freqHz: freq,
          startAt,
          durationSec: isFinal ? 0.68 : stepDur * 0.92,
          peakGain: isHeavyBeat ? 0.12 : 0.098,
          attackSec: 0.022,
          releaseSec: 0.08,
          lowpassHz: 3100,
          vibrato: false,
          pan: 0.24,
          space: 'salon',
          reverbMix: 0.3,
        });

        // Chromatic/octatonic crunch layers scaled by displacementPct
        if (displacement >= 50 && (idx === 2 || idx === 4 || idx === 6)) {
          this.scheduleBaroqueTrumpetNote(ctx, {
            freqHz: freq * 0.5,
            startAt: startAt + 0.008,
            durationSec: stepDur * 0.84,
            peakGain: displacement === 100 ? 0.09 : 0.062,
            space: 'salon',
            pan: 0.16,
            warmHorn: false,
          });
        }

        if (displacement === 100) {
          // Distinctive Prokofiev reedy tenor-sax middle layer + Capulet semitone crunch
          const saxHz = PROKOFIEV_TENOR_SAX_HZ[idx] ?? 164.81;
          this.scheduleClarinetNote(
            ctx,
            saxHz,
            startAt + 0.006,
            Math.max(0.16, stepDur * 0.88),
            0.105,
            0.04,
          );
        }
      });

      endOffsetSec = cursorSec + 0.42;
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      stepOffsetsSec.forEach((offsetSec, idx) => {
        this.scheduleTimer(offsetSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      });
      this.scheduleTimer(endOffsetSec * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playZarathustraInterstellarCosmos(options: CosmosLabPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const stepOffsetsSec: number[] = [];
    let endOffsetSec = 0;

    if (options.mode === 'zarathustra-sunrise') {
      const wave = options.sunriseWave ?? 1;
      const offsets: readonly number[] = [0, 0.62, 1.22, 1.82, 2.52];
      offsets.forEach((sec) => stepOffsetsSec.push(sec));

      // Step 0: 32-foot C1/C2 organ pedal + double bass drone
      this.schedulePipeOrganNote(ctx, {
        freqHz: 65.41,
        startAt: base,
        durationSec: wave === 3 ? 4.4 : 3.9,
        peakGain: 0.14,
        stops: ['subbass16', 'principal8'],
        space: 'cathedral',
        pan: 0,
      });
      this.scheduleTone(ctx, {
        freqHz: 32.7,
        startAt: base,
        durationSec: wave === 3 ? 4.35 : 3.85,
        peakGain: 0.085,
        wave: 'sine',
        attackSec: 0.18,
        releaseSec: 0.45,
        space: 'cathedral',
        reverbMix: 0.45,
      });
      this.scheduleBowedStringNote(ctx, {
        freqHz: 65.41,
        startAt: base + 0.04,
        durationSec: 2.5,
        peakGain: 0.085,
        attackSec: 0.16,
        releaseSec: 0.28,
        lowpassHz: 900,
        vibrato: false,
        pan: -0.25,
        space: 'cathedral',
        reverbMix: 0.5,
      });

      // Steps 1..3: 4 trumpets playing C4 - G4 - C5 fanfare
      ZARATHUSTRA_TRUMPET_FANFARE_HZ.forEach((freq, idx) => {
        const startAt = base + offsets[idx + 1];
        const dur = idx === 2 ? 0.68 : 0.58;
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: freq,
          startAt,
          durationSec: dur,
          peakGain: 0.125,
          space: 'cathedral',
          pan: -0.14,
          warmHorn: false,
        });
        this.scheduleBaroqueTrumpetNote(ctx, {
          freqHz: freq,
          startAt: startAt + 0.008,
          durationSec: dur,
          peakGain: 0.11,
          space: 'cathedral',
          pan: 0.14,
          warmHorn: false,
        });
      });

      // Timpani C - G thunder under the C5 arrival
      const timpAt = base + offsets[3];
      this.scheduleTimpaniBoom(ctx, timpAt, 0.15, 78, 65.41, 0.42);
      this.scheduleTimpaniBoom(ctx, timpAt + 0.28, 0.16, 112, 98.0, 0.42);

      // Step 4: Sunrise wave harmonic climax
      const climaxAt = base + offsets[4];
      const scheduleChordTutti = (
        chordHz: readonly number[],
        startAt: number,
        dur: number,
        fullOrgan: boolean,
      ) => {
        chordHz.forEach((freq, cIdx) => {
          this.scheduleBaroqueTrumpetNote(ctx, {
            freqHz: freq,
            startAt: startAt + cIdx * 0.006,
            durationSec: dur,
            peakGain: 0.088,
            space: 'cathedral',
            pan: -0.26 + (cIdx / Math.max(1, chordHz.length - 1)) * 0.52,
            warmHorn: freq < 220,
          });
          this.scheduleBowedStringNote(ctx, {
            freqHz: freq,
            startAt,
            durationSec: dur * 1.06,
            peakGain: 0.074,
            attackSec: 0.05,
            releaseSec: 0.26,
            lowpassHz: 3000,
            vibrato: freq >= 260,
            pan: 0.24 - (cIdx / Math.max(1, chordHz.length - 1)) * 0.48,
            space: 'cathedral',
            reverbMix: 0.56,
          });
          if (fullOrgan && cIdx < 5) {
            this.schedulePipeOrganNote(ctx, {
              freqHz: freq,
              startAt,
              durationSec: dur * 1.15,
              peakGain: 0.09,
              stops: [
                'subbass16',
                'principal8',
                'flute4',
                'nazard223',
                'mixture',
                'trumpet8',
              ],
              space: 'cathedral',
              pan: -0.18 + cIdx * 0.09,
            });
          }
        });
      };

      if (wave === 1) {
        // Wave 1: C major -> C minor
        scheduleChordTutti([130.81, 261.63, 329.63, 392.0, 523.25], climaxAt, 0.62, false);
        scheduleChordTutti([130.81, 261.63, 311.13, 392.0, 523.25], climaxAt + 0.64, 1.15, false);
        this.scheduleTimpaniBoom(ctx, climaxAt + 0.64, 0.175, 82, 65.41, 0.58);
        endOffsetSec = 4.45;
      } else if (wave === 2) {
        // Wave 2: C minor -> C major
        scheduleChordTutti([130.81, 261.63, 311.13, 392.0, 523.25], climaxAt, 0.62, false);
        scheduleChordTutti([130.81, 261.63, 329.63, 392.0, 523.25], climaxAt + 0.64, 1.2, false);
        this.scheduleTimpaniBoom(ctx, climaxAt + 0.64, 0.18, 114, 98.0, 0.55);
        this.scheduleTimpaniBoom(ctx, climaxAt + 0.92, 0.19, 82, 65.41, 0.65);
        endOffsetSec = 4.55;
      } else {
        // Wave 3: A minor -> diatonic surge -> huge C major cathedral organ + brass tutti
        scheduleChordTutti([110.0, 220.0, 261.63, 329.63, 440.0], climaxAt, 0.48, false);
        scheduleChordTutti([123.47, 246.94, 293.66, 349.23, 493.88], climaxAt + 0.5, 0.46, false);
        scheduleChordTutti(
          [130.81, 196.0, 261.63, 329.63, 392.0, 523.25],
          climaxAt + 0.98,
          1.45,
          true,
        );
        this.scheduleTimpaniBoom(ctx, climaxAt + 0.98, 0.2, 86, 65.41, 0.72);
        endOffsetSec = 5.15;
      }
    } else if (options.mode === 'zarathustra-bitonal') {
      const requestedSpirit = options.spiritBMajor ?? true;
      const requestedNature = options.natureC ?? true;
      const useSpirit = requestedSpirit;
      const useNature = requestedNature || !requestedSpirit;
      const stepSec = 0.72;

      for (let idx = 0; idx < 4; idx += 1) {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        stepOffsetsSec.push(offsetSec);

        if (useSpirit && (idx === 0 || idx === 2)) {
          ZARATHUSTRA_SPIRIT_B_HZ.forEach((freq, sIdx) => {
            this.schedulePiccoloFluteNote(ctx, {
              freqHz: freq,
              startAt: startAt + sIdx * 0.014,
              durationSec: stepSec * 1.48,
              peakGain: 0.056,
              pan: -0.2 + sIdx * 0.14,
              space: 'cathedral',
              reverbMix: 0.58,
            });
            this.scheduleBowedStringNote(ctx, {
              freqHz: freq,
              startAt: startAt + 0.02,
              durationSec: stepSec * 1.56,
              peakGain: 0.048,
              attackSec: 0.14,
              releaseSec: 0.28,
              lowpassHz: 3200,
              vibrato: true,
              pan: 0.22 - sIdx * 0.14,
              space: 'cathedral',
              reverbMix: 0.62,
            });
          });
        }

        if (useNature && (idx >= 1 || !useSpirit)) {
          const natureHz = ZARATHUSTRA_NATURE_C_HZ[idx] ?? 65.41;
          this.schedulePizzicatoHit(
            ctx,
            natureHz,
            startAt,
            0.46,
            idx === 3 ? 0.145 : 0.125,
            idx === 3,
          );
          if (idx === 3) {
            this.scheduleTimpaniBoom(ctx, startAt, 0.095, 74, 65.41, 0.52);
          }
        }
      }

      endOffsetSec = 4 * stepSec + 0.65;
    } else {
      // 'interstellar': 8-step additive Hans Zimmer a-moll modal cycle (Fmaj7 - G6 - Am - Em/G)
      const layers = clamp(Math.round(options.interstellarLayers ?? 4), 1, 4);
      const stepSec = 0.42;
      const layerNorm = 1 / Math.sqrt(Math.max(1, layers * 0.72));

      INTERSTELLAR_MOTIF_HZ.forEach((motifHz, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        const isFinal = idx === INTERSTELLAR_MOTIF_HZ.length - 1;
        stepOffsetsSec.push(offsetSec);

        // Layer 1: intimate 2-note piano/organ motif
        if (layers >= 1) {
          this.schedulePianoVoice(
            ctx,
            motifHz,
            startAt,
            isFinal ? 1.1 : stepSec * 1.65,
            0.135 * layerNorm,
            {
              brightness: 0.92,
              pan: idx % 2 === 0 ? -0.14 : 0.14,
              space: 'cathedral',
              reverbMix: 0.48,
            },
          );
          this.schedulePipeOrganNote(ctx, {
            freqHz: motifHz,
            startAt: startAt + 0.008,
            durationSec: isFinal ? 0.98 : stepSec * 1.2,
            peakGain: 0.048 * layerNorm,
            stops: ['flute4'],
            space: 'cathedral',
            pan: 0,
          });
        }

        // Layer 2: crisp relativistic ticking clock sixteenth-note ostinato
        if (layers >= 2) {
          for (let sub = 0; sub < 4; sub += 1) {
            this.scheduleClockTick(
              ctx,
              startAt + sub * (stepSec / 4),
              0.088 * layerNorm,
              sub === 0,
            );
          }
        }

        // Layer 3: swirling additive organ arpeggios
        if (layers >= 3) {
          const chordIdx = Math.floor(idx / 2) % INTERSTELLAR_ARPEGGIO_CHORDS_HZ.length;
          const chord = INTERSTELLAR_ARPEGGIO_CHORDS_HZ[chordIdx] ?? [
            220.0, 261.63, 329.63, 440.0,
          ];
          for (let aIdx = 0; aIdx < 3; aIdx += 1) {
            const arpFreq = chord[(idx + aIdx) % chord.length] ?? 220.0;
            this.schedulePipeOrganNote(ctx, {
              freqHz: arpFreq,
              startAt: startAt + aIdx * (stepSec / 3),
              durationSec: stepSec * 0.62,
              peakGain: 0.072 * layerNorm,
              stops: ['principal8', 'flute4', 'nazard223'],
              space: 'cathedral',
              pan: -0.22 + aIdx * 0.22,
            });
          }
        }

        // Layer 4: 32-foot Temple Church organ pedal (F1 - G1 - A1 - E1) + lush strings tutti
        if (layers >= 4 && idx % 2 === 0) {
          const pedalHz = INTERSTELLAR_PEDAL_HZ[idx] ?? 43.65;
          const barDur = idx === 6 ? stepSec * 2.6 : stepSec * 2.08;
          this.schedulePipeOrganNote(ctx, {
            freqHz: pedalHz * 2,
            startAt,
            durationSec: barDur,
            peakGain: 0.145 * layerNorm,
            stops: ['subbass16', 'principal8', 'mixture', 'trumpet8'],
            space: 'cathedral',
            pan: 0,
          });
          this.scheduleTone(ctx, {
            freqHz: pedalHz,
            startAt,
            durationSec: barDur,
            peakGain: 0.095 * layerNorm,
            wave: 'sine',
            attackSec: 0.08,
            releaseSec: 0.28,
            space: 'cathedral',
            reverbMix: 0.5,
          });

          const chordIdx = Math.floor(idx / 2) % INTERSTELLAR_ARPEGGIO_CHORDS_HZ.length;
          const chord = INTERSTELLAR_ARPEGGIO_CHORDS_HZ[chordIdx] ?? [
            220.0, 261.63, 329.63, 440.0,
          ];
          chord.forEach((sFreq, sIdx) => {
            this.scheduleBowedStringNote(ctx, {
              freqHz: sFreq,
              startAt: startAt + 0.015,
              durationSec: barDur * 1.04,
              peakGain: 0.068 * layerNorm,
              attackSec: 0.11,
              releaseSec: 0.28,
              lowpassHz: 2700,
              vibrato: sIdx >= 2,
              pan: -0.32 + sIdx * 0.21,
              space: 'cathedral',
              reverbMix: 0.58,
            });
          });
        }
      });

      endOffsetSec = INTERSTELLAR_MOTIF_HZ.length * stepSec + 0.72;
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      stepOffsetsSec.forEach((offsetSec, idx) => {
        this.scheduleTimer(offsetSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      });
      this.scheduleTimer(endOffsetSec * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playRachmaninoffBells(options: RachmaninoffBellsPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const resonance = clamp(options.pedalResonancePct, 0, 100) / 100;
    const sustainScale = 0.65 + resonance * 1.15;
    const reverbMix = 0.08 + resonance * 0.48;
    const space: CathedralSpaceId = resonance > 0.55 ? 'cathedral' : 'salon';
    const brightness = 1.12 - resonance * 0.22;

    const stepOffsetsSec: number[] = [];
    let endOffsetSec = 0;

    if (options.section === 'lento') {
      const stepSec = 0.62;
      const bellOrder: readonly RachmaninoffBellPitchId[] = ['A', 'G#', 'C#'];

      // Steps 0..2: Heavy descending A - G# - C# bass bell octaves
      bellOrder.forEach((pitchId, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        stepOffsetsSec.push(offsetSec);
        const bell = RACHMANINOFF_BELL_OCTAVES[pitchId];
        const ringDur = (idx === 2 ? 1.55 : 1.05) * sustainScale;

        this.schedulePianoVoice(ctx, bell.lowHz, startAt, ringDur, 0.165, {
          brightness,
          pan: -0.18,
          space,
          reverbMix,
        });
        this.schedulePianoVoice(
          ctx,
          bell.highHz,
          startAt + 0.008,
          ringDur * 0.94,
          0.145,
          {
            brightness: brightness * 0.96,
            pan: 0.12,
            space,
            reverbMix,
          },
        );
        if (resonance > 0.12) {
          this.scheduleTubularBellNote(
            ctx,
            bell.highHz,
            startAt + 0.01,
            ringDur * 0.85,
            0.032 + resonance * 0.055,
            0,
          );
        }
      });

      // Steps 3..5: Hushed pp alternating-hand cisz-moll echo chords
      const echoChords: readonly (readonly number[])[] = [
        [277.18, 329.63, 415.3],
        [138.59, 207.65, 329.63],
        [277.18, 329.63, 415.3, 554.37],
      ];
      echoChords.forEach((chord, cIdx) => {
        const idx = cIdx + 3;
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        stepOffsetsSec.push(offsetSec);
        const chordDur = (cIdx === 2 ? 1.25 : 0.72) * sustainScale;
        const handPan = cIdx % 2 === 0 ? 0.2 : -0.2;

        chord.forEach((freq, nIdx) => {
          this.schedulePianoVoice(
            ctx,
            freq,
            startAt + nIdx * 0.01,
            chordDur,
            0.068,
            {
              brightness: brightness * 0.82,
              pan: handPan + (nIdx - 1) * 0.06,
              space,
              reverbMix,
            },
          );
        });
      });

      endOffsetSec = 6 * stepSec + 0.75 * sustainScale;
    } else if (options.section === 'agitato') {
      // 9 steps of urgent 4/4 continuous eighth-note triplet chromatic surging waves
      const stepSec = 0.22;
      RACHMANINOFF_AGITATO_TOP_HZ.forEach((topHz, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        const isFinal = idx === RACHMANINOFF_AGITATO_TOP_HZ.length - 1;
        stepOffsetsSec.push(offsetSec);

        const innerHz = RACHMANINOFF_AGITATO_INNER_HZ[idx] ?? 207.65;
        const swell = 0.85 + (idx / 8) * 0.35;
        const tripDur = (isFinal ? 0.85 : 0.36) * sustainScale;

        // Triplet 1: urgent chromatic top surge
        this.schedulePianoVoice(ctx, topHz, startAt, tripDur, 0.125 * swell, {
          brightness: brightness * 1.08,
          pan: 0.18,
          space,
          reverbMix: reverbMix * 0.85,
        });
        // Triplet 2: inner harmonic pivot
        this.schedulePianoVoice(
          ctx,
          innerHz,
          startAt + stepSec / 3,
          tripDur * 0.82,
          0.088 * swell,
          {
            brightness,
            pan: -0.06,
            space,
            reverbMix: reverbMix * 0.8,
          },
        );
        // Triplet 3: upper octave rebound
        this.schedulePianoVoice(
          ctx,
          topHz * 0.75,
          startAt + (stepSec * 2) / 3,
          tripDur * 0.78,
          0.082 * swell,
          {
            brightness,
            pan: 0.08,
            space,
            reverbMix: reverbMix * 0.8,
          },
        );

        // Driving bass pulse on each triplet beat group (0, 3, 6)
        if (idx % 3 === 0 || isFinal) {
          const bassHz = idx === 0 ? 69.3 : idx === 3 ? 103.83 : 110.0;
          this.schedulePianoVoice(
            ctx,
            bassHz,
            startAt,
            0.55 * sustainScale,
            0.135 * swell,
            {
              brightness: brightness * 0.92,
              pan: -0.26,
              space,
              reverbMix,
            },
          );
        }
      });

      endOffsetSec = RACHMANINOFF_AGITATO_TOP_HZ.length * stepSec + 0.65 * sustainScale;
    } else {
      // 'reprise-4staff': monumental sfff 4-staff cathedral-bell return (6 steps)
      const stepSec = 0.66;
      const bellOrder: readonly RachmaninoffBellPitchId[] = ['A', 'G#', 'C#'];
      const upperRepriseChords: readonly (readonly number[])[] = [
        [220.0, 277.18, 329.63, 440.0],
        [207.65, 246.94, 329.63, 415.3],
        [277.18, 329.63, 415.3, 554.37],
      ];

      // Steps 0..2: Towering 4-staff A - G# - C# bass octaves + full upper harmonic chords + bell halo
      bellOrder.forEach((pitchId, idx) => {
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        stepOffsetsSec.push(offsetSec);
        const bell = RACHMANINOFF_BELL_OCTAVES[pitchId];
        const ringDur = (idx === 2 ? 1.85 : 1.3) * sustainScale;

        // Deep 4-staff bass octaves (sub + low + high)
        this.schedulePianoVoice(ctx, bell.subHz, startAt, ringDur, 0.145, {
          brightness: brightness * 0.85,
          pan: -0.28,
          space: 'cathedral',
          reverbMix: Math.max(0.22, reverbMix),
        });
        this.schedulePianoVoice(
          ctx,
          bell.lowHz,
          startAt + 0.005,
          ringDur,
          0.17,
          {
            brightness,
            pan: -0.14,
            space: 'cathedral',
            reverbMix: Math.max(0.22, reverbMix),
          },
        );
        this.schedulePianoVoice(
          ctx,
          bell.highHz,
          startAt + 0.009,
          ringDur * 0.96,
          0.155,
          {
            brightness: brightness * 1.05,
            pan: 0.1,
            space: 'cathedral',
            reverbMix: Math.max(0.22, reverbMix),
          },
        );

        // Full upper staff sfff chords
        const upperChord = upperRepriseChords[idx] ?? [277.18, 329.63, 415.3];
        upperChord.forEach((cFreq, cIdx) => {
          this.schedulePianoVoice(
            ctx,
            cFreq,
            startAt + 0.012 + cIdx * 0.006,
            ringDur * 0.9,
            0.095,
            {
              brightness: brightness * 1.08,
              pan: -0.08 + cIdx * 0.1,
              space: 'cathedral',
              reverbMix: Math.max(0.22, reverbMix),
            },
          );
        });

        // Resonant cathedral tubular bell overtone halo
        this.scheduleTubularBellNote(
          ctx,
          bell.highHz,
          startAt + 0.006,
          ringDur * 1.05,
          0.075 + resonance * 0.075,
          0,
        );
      });

      // Steps 3..5: Monumental sfff cisz-moll cathedral-bell cadence chords
      const cadenceChords: readonly (readonly number[])[] = [
        [69.3, 138.59, 277.18, 329.63, 415.3, 554.37],
        [103.83, 207.65, 246.94, 311.13, 415.3, 493.88],
        [69.3, 138.59, 207.65, 277.18, 329.63, 415.3, 554.37],
      ];
      cadenceChords.forEach((chord, cIdx) => {
        const idx = cIdx + 3;
        const offsetSec = idx * stepSec;
        const startAt = base + offsetSec;
        stepOffsetsSec.push(offsetSec);
        const chordDur = (cIdx === 2 ? 1.95 : 1.15) * sustainScale;

        chord.forEach((freq, nIdx) => {
          this.schedulePianoVoice(
            ctx,
            freq,
            startAt + nIdx * 0.007,
            chordDur,
            nIdx < 2 ? 0.13 : 0.088,
            {
              brightness: brightness * 1.05,
              pan: -0.26 + (nIdx / Math.max(1, chord.length - 1)) * 0.52,
              space: 'cathedral',
              reverbMix: Math.max(0.22, reverbMix),
            },
          );
        });
        this.scheduleTubularBellNote(
          ctx,
          cIdx === 1 ? 207.65 : 138.59,
          startAt + 0.01,
          chordDur * 1.08,
          0.072 + resonance * 0.07,
          cIdx === 1 ? 0.16 : -0.16,
        );
      });

      endOffsetSec = 6 * stepSec + 1.05 * sustainScale;
    }

    if (options.onStepChange) {
      const onStepChange = options.onStepChange;
      this.activeStepClearCallback = () => onStepChange(null);
      stepOffsetsSec.forEach((offsetSec, idx) => {
        this.scheduleTimer(offsetSec * 1000 + 20, () => {
          onStepChange(idx);
        });
      });
      this.scheduleTimer(endOffsetSec * 1000, () => {
        this.activeStepClearCallback = null;
        onStepChange(null);
      });
    }
  }

  playSingleRachmaninoffBell(
    bell: RachmaninoffBellPitchId,
    pedalResonancePct: number,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const startAt = ctx.currentTime + 0.02;
    const resonance = clamp(pedalResonancePct, 0, 100) / 100;
    const spec = RACHMANINOFF_BELL_OCTAVES[bell];
    const durationSec = 1.1 + resonance * 1.8;
    const reverbMix = 0.1 + resonance * 0.48;
    const space: CathedralSpaceId = resonance > 0.5 ? 'cathedral' : 'salon';
    const brightness = 1.1 - resonance * 0.2;

    // Rich Russian cathedral-piano octave strike + subtle sub-octave body
    this.schedulePianoVoice(ctx, spec.subHz, startAt, durationSec, 0.105, {
      brightness: brightness * 0.85,
      pan: -0.22,
      space,
      reverbMix,
    });
    this.schedulePianoVoice(
      ctx,
      spec.lowHz,
      startAt + 0.004,
      durationSec,
      0.175,
      {
        brightness,
        pan: -0.1,
        space,
        reverbMix,
      },
    );
    this.schedulePianoVoice(
      ctx,
      spec.highHz,
      startAt + 0.008,
      durationSec * 0.96,
      0.16,
      {
        brightness: brightness * 1.04,
        pan: 0.12,
        space,
        reverbMix,
      },
    );

    // Metallic bell overtone shimmer scaled smoothly by pedalResonancePct
    this.scheduleTubularBellNote(
      ctx,
      spec.highHz,
      startAt + 0.008,
      durationSec * 0.95,
      0.03 + resonance * 0.085,
      0,
    );
    if (resonance > 0.25) {
      this.scheduleTubularBellNote(
        ctx,
        spec.highHz * 2,
        startAt + 0.016,
        durationSec * 0.72,
        0.02 + resonance * 0.048,
        0.18,
      );
    }
  }
}

export const labAudioEngine = new SoundLabAudioEngine();
