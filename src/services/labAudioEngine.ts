export type PassacagliaLayerId = 'bass' | 'counter' | 'harmony' | 'fugue';

export interface PassacagliaPlayOptions {
  readonly layers: readonly PassacagliaLayerId[];
  readonly strettoOffsetBeats: 1 | 2 | 4;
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

type WindowWithWebkitAudio = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

interface ScheduledVoice {
  readonly osc: OscillatorNode;
  readonly gain: GainNode;
}

// Bach BWV 582 C minor 8-note passacaglia ostinato (C3 - G2 - C3 - D3 - Eb3 - F3 - G2 - C3)
const BACH_OSTINATO_HZ: readonly number[] = [
  130.81, 98.0, 130.81, 146.83, 155.56, 174.61, 98.0, 130.81,
];

// Baroque counter-melody above the C minor bass
const BACH_COUNTER_HZ: readonly number[] = [
  392.0, 349.23, 311.13, 293.66, 311.13, 349.23, 392.0, 523.25,
];

// Warm chordal harmony voice
const BACH_HARMONY_HZ: readonly number[] = [
  261.63, 246.94, 261.63, 293.66, 311.13, 261.63, 246.94, 261.63,
];

// Fugue answer transposed a fifth higher (G minor)
const BACH_FUGUE_ANSWER_HZ: readonly number[] = [
  392.0, 293.66, 392.0, 440.0, 466.16, 523.25, 293.66, 392.0,
];

// Mahler V. Adagietto opening F major string melody arch
const MAHLER_ADAGIETTO_MELODY_HZ: readonly number[] = [
  329.63, 349.23, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 261.63,
];

const MAHLER_HARP_CHORD_HZ: readonly number[] = [174.61, 220.0, 261.63, 349.23];

// Bartok arch-form modal pitch table (heights 1..5)
const BARTOK_PILLAR_A_HZ: readonly number[] = [
  220.0, 246.94, 261.63, 293.66, 329.63,
];
const BARTOK_PILLAR_B_HZ: readonly number[] = [
  293.66, 329.63, 369.99, 392.0, 440.0,
];
const BARTOK_CENTER_C_HZ = 554.37; // C#5 / tritone pole shimmer

class SoundLabAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private readonly activeVoices = new Set<ScheduledVoice>();
  private readonly activeTimers = new Set<ReturnType<typeof setTimeout>>();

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
    if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
      void this.ctx.resume().catch(() => {
        // Ignore browser autoplay resume rejection when triggered outside gesture.
      });
    }
    return this.ctx;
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

    const now = this.ctx?.currentTime ?? 0;
    for (const voice of this.activeVoices) {
      try {
        voice.gain.gain.cancelScheduledValues(now);
        voice.gain.gain.setTargetAtTime(0.0001, now, 0.015);
        voice.osc.stop(now + 0.06);
      } catch {
        // Ignore already stopped oscillators.
      }
    }
    this.activeVoices.clear();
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
      readonly pan?: number;
    },
  ): void {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = options.wave;
      osc.frequency.setValueAtTime(options.freqHz, options.startAt);

      const attack = Math.min(options.attackSec ?? 0.03, options.durationSec * 0.4);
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

      if (
        typeof options.pan === 'number' &&
        typeof ctx.createStereoPanner === 'function'
      ) {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(
          Math.max(-1, Math.min(1, options.pan)),
          options.startAt,
        );
        gain.connect(panner);
        panner.connect(ctx.destination);
      } else {
        gain.connect(ctx.destination);
      }

      const voice: ScheduledVoice = { osc, gain };
      this.activeVoices.add(voice);

      osc.onended = () => {
        this.activeVoices.delete(voice);
      };

      osc.start(options.startAt);
      osc.stop(options.startAt + options.durationSec + 0.02);
    } catch {
      // Gracefully ignore partial Web Audio implementations.
    }
  }

  private scheduleOrganNote(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
  ): void {
    // Warm pipe-organ timbre: fundamental triangle + soft octave sine
    this.scheduleTone(ctx, {
      freqHz,
      startAt,
      durationSec,
      peakGain,
      wave: 'triangle',
      attackSec: 0.04,
      releaseSec: 0.09,
    });
    this.scheduleTone(ctx, {
      freqHz: freqHz * 2,
      startAt,
      durationSec,
      peakGain: peakGain * 0.25,
      wave: 'sine',
      attackSec: 0.05,
      releaseSec: 0.09,
    });
  }

  private schedulePianoVoice(
    ctx: AudioContext,
    freqHz: number,
    startAt: number,
    durationSec: number,
    peakGain: number,
  ): void {
    // Warm acoustic piano-like envelope: fundamental triangle + soft body sine + gentle 2nd harmonic
    const safeDuration = Math.max(0.18, durationSec);
    this.scheduleTone(ctx, {
      freqHz,
      startAt,
      durationSec: safeDuration,
      peakGain: peakGain * 0.72,
      wave: 'triangle',
      attackSec: 0.012,
      releaseSec: safeDuration * 0.48,
    });
    this.scheduleTone(ctx, {
      freqHz,
      startAt,
      durationSec: safeDuration * 0.92,
      peakGain: peakGain * 0.42,
      wave: 'sine',
      attackSec: 0.016,
      releaseSec: safeDuration * 0.46,
    });
    this.scheduleTone(ctx, {
      freqHz: freqHz * 2,
      startAt,
      durationSec: safeDuration * 0.55,
      peakGain: peakGain * 0.16,
      wave: 'sine',
      attackSec: 0.01,
      releaseSec: safeDuration * 0.26,
    });
  }

  playPianoNote(freqHz: number, durationSec = 0.65): void {
    const ctx = this.ensureContext();
    if (!ctx || !Number.isFinite(freqHz) || freqHz <= 0) {
      return;
    }

    this.stopAll();
    const startAt = ctx.currentTime + 0.015;
    this.schedulePianoVoice(ctx, freqHz, startAt, durationSec, 0.16);
  }

  playChord(freqsHz: readonly number[], mode: ChordPlayMode): void {
    const ctx = this.ensureContext();
    const validFreqs = freqsHz.filter((f) => Number.isFinite(f) && f > 0);
    if (!ctx || validFreqs.length === 0) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.025;
    const perNoteGain = Math.min(0.105, 0.27 / validFreqs.length);

    if (mode === 'block') {
      validFreqs.forEach((freq, idx) => {
        // Tiny 5ms acoustic micro-spread prevents phase spikes and sounds warm
        this.schedulePianoVoice(ctx, freq, base + idx * 0.005, 1.05, perNoteGain);
      });
      return;
    }

    // Arpeggio mode: notes bloom ~180ms apart and sustain together cleanly
    const stepSec = 0.18;
    const totalSpan = (validFreqs.length - 1) * stepSec;
    validFreqs.forEach((freq, idx) => {
      const startAt = base + idx * stepSec;
      const sustainRemaining = totalSpan - idx * stepSec + 0.68;
      this.schedulePianoVoice(ctx, freq, startAt, sustainRemaining, perNoteGain);
    });
  }

  playPassacagliaLayers({
    layers,
    strettoOffsetBeats,
  }: PassacagliaPlayOptions): void {
    const ctx = this.ensureContext();
    if (!ctx || layers.length === 0) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;
    const beatSec = 0.34;
    const layerSet = new Set(layers);

    if (layerSet.has('bass')) {
      BACH_OSTINATO_HZ.forEach((freq, idx) => {
        this.scheduleOrganNote(ctx, freq, base + idx * beatSec, beatSec * 0.94, 0.14);
      });
    }

    if (layerSet.has('counter')) {
      BACH_COUNTER_HZ.forEach((freq, idx) => {
        this.scheduleOrganNote(
          ctx,
          freq,
          base + idx * beatSec + 0.02,
          beatSec * 0.88,
          0.085,
        );
      });
    }

    if (layerSet.has('harmony')) {
      BACH_HARMONY_HZ.forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * beatSec,
          durationSec: beatSec * 0.95,
          peakGain: 0.065,
          wave: 'sine',
          attackSec: 0.05,
          releaseSec: 0.08,
        });
      });
    }

    if (layerSet.has('fugue')) {
      const offsetSec = strettoOffsetBeats * beatSec;
      BACH_FUGUE_ANSWER_HZ.forEach((freq, idx) => {
        this.scheduleOrganNote(
          ctx,
          freq,
          base + offsetSec + idx * beatSec,
          beatSec * 0.86,
          0.095,
        );
      });
    }
  }

  playAdagiettoMotif(durationMinutes: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const clampedMin = Math.max(7, Math.min(14, durationMinutes));
    // Proportional tempo mapping: 7 min -> brisk 0.24s/step, 14 min -> solemn 0.56s/step
    const stepSec = 0.24 + ((clampedMin - 7) / 7) * 0.32;
    const base = ctx.currentTime + 0.03;

    // Gentle harp arpeggio in F major
    MAHLER_HARP_CHORD_HZ.forEach((freq, idx) => {
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: base + idx * (stepSec * 0.35),
        durationSec: stepSec * 4.5,
        peakGain: 0.05,
        wave: 'sine',
        attackSec: 0.02,
        releaseSec: stepSec * 2.5,
      });
    });

    // Singing string arch melody
    MAHLER_ADAGIETTO_MELODY_HZ.forEach((freq, idx) => {
      const noteLen = idx === 3 || idx === 8 ? stepSec * 1.45 : stepSec * 0.96;
      const startAt =
        base +
        stepSec * 0.3 +
        idx * stepSec +
        (idx > 3 ? stepSec * 0.45 : 0);
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt,
        durationSec: noteLen,
        peakGain: 0.11,
        wave: 'triangle',
        attackSec: Math.min(0.11, noteLen * 0.3),
        releaseSec: Math.min(0.16, noteLen * 0.35),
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
        this.scheduleTone(ctx, {
          freqHz: isAccent ? 587.33 : 293.66,
          startAt,
          durationSec: isAccent ? 0.16 : 0.1,
          peakGain: isAccent ? 0.17 : 0.075,
          wave: isAccent ? 'triangle' : 'sine',
          attackSec: 0.008,
          releaseSec: 0.09,
        });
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
      // Jagged low B minor / diminished drive
      const notes = [123.47, 146.83, 138.59, 185.0, 123.47, 116.54, 123.47];
      notes.forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.16,
          durationSec: 0.14,
          peakGain: 0.14,
          wave: 'sawtooth',
          attackSec: 0.01,
          releaseSec: 0.06,
        });
      });
      return;
    }

    if (character === 'lyrical') {
      // Singing legato cantando in warm D major
      const notes = [293.66, 369.99, 329.63, 440.0, 369.99];
      notes.forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.42,
          durationSec: 0.5,
          peakGain: 0.11,
          wave: 'sine',
          attackSec: 0.08,
          releaseSec: 0.2,
        });
      });
      return;
    }

    // Triumphant B major grandioso chords
    const melody = [246.94, 311.13, 277.18, 369.99, 493.88];
    melody.forEach((freq, idx) => {
      const startAt = base + idx * 0.34;
      this.scheduleOrganNote(ctx, freq, startAt, 0.32, 0.11);
      this.scheduleTone(ctx, {
        freqHz: freq * 1.5,
        startAt,
        durationSec: 0.32,
        peakGain: 0.06,
        wave: 'triangle',
        attackSec: 0.02,
        releaseSec: 0.1,
      });
    });
  }

  playScaleNote(freqHz: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    const now = ctx.currentTime + 0.01;
    this.scheduleTone(ctx, {
      freqHz,
      startAt: now,
      durationSec: 0.42,
      peakGain: 0.14,
      wave: 'triangle',
      attackSec: 0.012,
      releaseSec: 0.24,
    });
    this.scheduleTone(ctx, {
      freqHz: freqHz * 2,
      startAt: now,
      durationSec: 0.24,
      peakGain: 0.035,
      wave: 'sine',
      attackSec: 0.01,
      releaseSec: 0.16,
    });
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
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt,
        durationSec: idx === freqsHz.length - 1 ? 0.5 : 0.26,
        peakGain: 0.13,
        wave: 'triangle',
        attackSec: 0.012,
        releaseSec: 0.15,
      });
    });
  }

  playArchMelody(heightA: number, heightB: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const idxA = Math.max(0, Math.min(4, Math.round(heightA) - 1));
    const idxB = Math.max(0, Math.min(4, Math.round(heightB) - 1));
    const pitchA = BARTOK_PILLAR_A_HZ[idxA] ?? 261.63;
    const pitchB = BARTOK_PILLAR_B_HZ[idxB] ?? 369.99;

    // Palindromic A - B - C - B' - A'
    const sequence = [pitchA, pitchB, BARTOK_CENTER_C_HZ, pitchB, pitchA];
    const base = ctx.currentTime + 0.02;

    sequence.forEach((freq, idx) => {
      const isCenter = idx === 2;
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: base + idx * 0.3,
        durationSec: isCenter ? 0.44 : 0.28,
        peakGain: isCenter ? 0.14 : 0.11,
        wave: isCenter ? 'sine' : 'triangle',
        attackSec: 0.02,
        releaseSec: 0.14,
      });
    });
  }

  playSpatialStagePing(lensPosition01: number): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const pos = Math.max(0, Math.min(1, lensPosition01));
    const pan = pos * 2 - 1;
    const base = ctx.currentTime + 0.02;

    if (pos < 0.35) {
      // Left: String Orchestra I warm low-mid chord
      [196.0, 246.94, 293.66].forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.04,
          durationSec: 0.65,
          peakGain: 0.09,
          wave: 'triangle',
          attackSec: 0.06,
          releaseSec: 0.25,
          pan,
        });
      });
      return;
    }

    if (pos <= 0.65) {
      // Center: Silvery celesta shimmer + soft timpani pulse
      this.scheduleTone(ctx, {
        freqHz: 110.0,
        startAt: base,
        durationSec: 0.35,
        peakGain: 0.12,
        wave: 'sine',
        attackSec: 0.01,
        releaseSec: 0.22,
        pan: 0,
      });
      [1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + 0.08 + idx * 0.12,
          durationSec: 0.45,
          peakGain: 0.08,
          wave: 'sine',
          attackSec: 0.008,
          releaseSec: 0.3,
          pan,
        });
      });
      return;
    }

    // Right: String Orchestra II answering upper chord
    [329.63, 392.0, 493.88].forEach((freq, idx) => {
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: base + idx * 0.04,
        durationSec: 0.65,
        peakGain: 0.09,
        wave: 'triangle',
        attackSec: 0.06,
        releaseSec: 0.25,
        pan,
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
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startHz, startAt);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(30, endHz),
        startAt + Math.min(0.22, durationSec * 0.6),
      );

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(
        Math.max(0.001, peakGain),
        startAt + 0.012,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);

      const voice: ScheduledVoice = { osc, gain };
      this.activeVoices.add(voice);
      osc.onended = () => {
        this.activeVoices.delete(voice);
      };

      osc.start(startAt);
      osc.stop(startAt + durationSec + 0.03);
    } catch {
      // Gracefully ignore partial Web Audio implementations.
    }

    // Soft filtered mallet-strike noise burst for realistic kettle attack
    try {
      if (
        typeof ctx.createBuffer === 'function' &&
        typeof ctx.createBufferSource === 'function' &&
        typeof ctx.createBiquadFilter === 'function'
      ) {
        const sampleRate = ctx.sampleRate || 44100;
        const length = Math.max(1, Math.floor(sampleRate * 0.09));
        const buffer = ctx.createBuffer(1, length, sampleRate);
        const channel = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
          const decay = 1 - i / length;
          channel[i] = (Math.random() * 2 - 1) * decay;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(340, startAt);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(Math.max(0.001, peakGain * 0.42), startAt);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.085);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);

        noise.start(startAt);
        noise.stop(startAt + 0.1);
      }
    } catch {
      // Ignore noise-burst failure in minimal audio mocks.
    }
  }

  playHaydnSurprisePhrase(boomLevel: HaydnBoomLevel): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }

    this.stopAll();
    const base = ctx.currentTime + 0.03;
    const stepSec = 0.21;

    // Haydn Sym. 94 II. Andante tiptoeing C-major motif: C4-C4-E4-E4-G4-G4-E4
    const motifHz: readonly number[] = [
      261.63, 261.63, 329.63, 329.63, 392.0, 392.0, 329.63,
    ];
    motifHz.forEach((freq, idx) => {
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: base + idx * stepSec,
        durationSec: 0.14,
        peakGain: 0.055,
        wave: 'triangle',
        attackSec: 0.01,
        releaseSec: 0.07,
      });
    });

    // Beat 8 surprise G-H-D chord + timpani kettle boom scaled by boomLevel
    const boomAt = base + motifHz.length * stepSec + 0.03;
    const chordGain =
      boomLevel === 'ff' ? 0.12 : boomLevel === 'mf' ? 0.07 : 0.035;
    const timpaniGain =
      boomLevel === 'ff' ? 0.24 : boomLevel === 'mf' ? 0.11 : 0.035;
    const chordWave: OscillatorType = boomLevel === 'ff' ? 'sawtooth' : 'triangle';

    // G3, G4, H4, D5 chord
    [196.0, 392.0, 493.88, 587.33].forEach((freq, idx) => {
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: boomAt + idx * 0.004,
        durationSec: boomLevel === 'ff' ? 0.62 : 0.36,
        peakGain: idx === 0 ? chordGain * 0.9 : chordGain * 0.72,
        wave: idx === 0 ? 'triangle' : chordWave,
        attackSec: 0.008,
        releaseSec: 0.22,
      });
    });

    this.scheduleTimpaniBoom(
      ctx,
      boomAt,
      timpaniGain,
      98,
      65,
      boomLevel === 'ff' ? 0.65 : 0.35,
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
      // Bright E-major bird-trill alternation: H5-C#6-H5-C#6-E5
      const trillNotes: readonly number[] = [
        987.77, 1108.73, 987.77, 1108.73, 987.77, 1108.73, 659.25,
      ];
      trillNotes.forEach((freq, idx) => {
        const isFinal = idx === trillNotes.length - 1;
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.1,
          durationSec: isFinal ? 0.42 : 0.095,
          peakGain: isFinal ? 0.12 : 0.095,
          wave: isFinal ? 'triangle' : 'sine',
          attackSec: 0.008,
          releaseSec: isFinal ? 0.18 : 0.04,
        });
      });
      return;
    }

    if (season === 'summer') {
      // Rapid dramatic G-minor storm tremolo + descending scale flash
      const stormScale: readonly number[] = [
        392.0, 440.0, 466.16, 523.25, 587.33, 523.25, 466.16, 440.0, 392.0,
      ];
      stormScale.forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.085,
          durationSec: 0.1,
          peakGain: 0.11,
          wave: 'sawtooth',
          attackSec: 0.008,
          releaseSec: 0.045,
        });
      });
      // Storm rumble on G2
      this.scheduleTimpaniBoom(ctx, base, 0.15, 110, 98, 0.45);
      this.scheduleTimpaniBoom(ctx, base + 0.42, 0.18, 98, 73.42, 0.5);
      return;
    }

    if (season === 'autumn') {
      // Buoyant F-major 3/8 hunting-horn fifths: F4-C5-A4-F4-C5
      const hornPattern: readonly { freq: number; delay: number; dur: number }[] = [
        { freq: 349.23, delay: 0.0, dur: 0.18 },
        { freq: 523.25, delay: 0.19, dur: 0.18 },
        { freq: 440.0, delay: 0.38, dur: 0.18 },
        { freq: 349.23, delay: 0.57, dur: 0.18 },
        { freq: 523.25, delay: 0.76, dur: 0.44 },
      ];
      hornPattern.forEach((note) => {
        this.scheduleTone(ctx, {
          freqHz: note.freq,
          startAt: base + note.delay,
          durationSec: note.dur,
          peakGain: 0.12,
          wave: 'triangle',
          attackSec: 0.015,
          releaseSec: 0.08,
        });
        this.scheduleTone(ctx, {
          freqHz: note.freq * 1.5,
          startAt: base + note.delay,
          durationSec: note.dur * 0.9,
          peakGain: 0.045,
          wave: 'sine',
          attackSec: 0.02,
          releaseSec: 0.07,
        });
      });
      return;
    }

    // 'winter': crisp icy detached F-minor staccato repeated eighth notes
    const winterNotes: readonly number[] = [
      349.23, 349.23, 392.0, 392.0, 415.3, 415.3, 523.25,
    ];
    winterNotes.forEach((freq, idx) => {
      this.scheduleTone(ctx, {
        freqHz: freq,
        startAt: base + idx * 0.145,
        durationSec: idx === winterNotes.length - 1 ? 0.28 : 0.08,
        peakGain: 0.12,
        wave: 'triangle',
        attackSec: 0.006,
        releaseSec: 0.035,
      });
      this.scheduleTone(ctx, {
        freqHz: freq * 2,
        startAt: base + idx * 0.145,
        durationSec: 0.065,
        peakGain: 0.035,
        wave: 'sine',
        attackSec: 0.005,
        releaseSec: 0.03,
      });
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
      // Jubilant D-major Baroque trumpet fanfare (D5-F#5-A5-D6) + festive timpani
      const fanfare: readonly { freq: number; delay: number; dur: number }[] = [
        { freq: 587.33, delay: 0.0, dur: 0.18 },
        { freq: 739.99, delay: 0.18, dur: 0.18 },
        { freq: 880.0, delay: 0.36, dur: 0.18 },
        { freq: 1174.66, delay: 0.54, dur: 0.52 },
      ];
      fanfare.forEach((note) => {
        this.scheduleTone(ctx, {
          freqHz: note.freq,
          startAt: base + note.delay,
          durationSec: note.dur,
          peakGain: 0.095,
          wave: 'sawtooth',
          attackSec: 0.014,
          releaseSec: 0.1,
        });
        this.scheduleTone(ctx, {
          freqHz: note.freq,
          startAt: base + note.delay,
          durationSec: note.dur,
          peakGain: 0.08,
          wave: 'triangle',
          attackSec: 0.012,
          releaseSec: 0.1,
        });
      });
      this.scheduleTimpaniBoom(ctx, base, 0.16, 146.83, 146.83, 0.24);
      this.scheduleTimpaniBoom(ctx, base + 0.36, 0.14, 110.0, 110.0, 0.24);
      this.scheduleTimpaniBoom(ctx, base + 0.54, 0.18, 146.83, 146.83, 0.45);
      return;
    }

    if (voice === 'corelli-pastorale') {
      // Gentle rocking G-major 12/8 pastorale thirds over warm G3 bagpipe drone
      this.scheduleTone(ctx, {
        freqHz: 196.0,
        startAt: base,
        durationSec: 1.55,
        peakGain: 0.07,
        wave: 'sine',
        attackSec: 0.12,
        releaseSec: 0.35,
      });
      const thirds: readonly (readonly [number, number])[] = [
        [392.0, 493.88],
        [440.0, 523.25],
        [493.88, 587.33],
        [392.0, 493.88],
      ];
      thirds.forEach(([low, high], idx) => {
        const startAt = base + idx * 0.34;
        const dur = idx === thirds.length - 1 ? 0.52 : 0.36;
        this.scheduleTone(ctx, {
          freqHz: low,
          startAt,
          durationSec: dur,
          peakGain: 0.08,
          wave: 'triangle',
          attackSec: 0.05,
          releaseSec: 0.12,
        });
        this.scheduleTone(ctx, {
          freqHz: high,
          startAt,
          durationSec: dur,
          peakGain: 0.075,
          wave: 'sine',
          attackSec: 0.05,
          releaseSec: 0.12,
        });
      });
      return;
    }

    if (voice === 'puccini-clarinet') {
      // Warm expressive B-minor solo clarinet lyrical phrase: F#4-D4-H3-C#4-D4-F#4-E4-D4
      const melody: readonly number[] = [
        369.99, 293.66, 246.94, 277.18, 293.66, 369.99, 329.63, 293.66,
      ];
      melody.forEach((freq, idx) => {
        const startAt = base + idx * 0.24;
        const dur = idx === melody.length - 1 ? 0.58 : 0.27;
        // Clarinet character: strong fundamental + subtle 3rd odd harmonic
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt,
          durationSec: dur,
          peakGain: 0.12,
          wave: 'sine',
          attackSec: 0.045,
          releaseSec: 0.1,
        });
        this.scheduleTone(ctx, {
          freqHz: freq * 3,
          startAt,
          durationSec: dur * 0.85,
          peakGain: 0.028,
          wave: 'sine',
          attackSec: 0.05,
          releaseSec: 0.09,
        });
      });
      return;
    }

    // 'dubrovay-cinema': playful staccato motif (E4-Bb4-F#5) -> shimmering wide-pedaled overtone chord
    const motif: readonly number[] = [329.63, 466.16, 739.99];
    motif.forEach((freq, idx) => {
      this.schedulePianoVoice(ctx, freq, base + idx * 0.13, 0.18, 0.13);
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
        1.15,
        0.075,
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
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.09,
          durationSec: 0.26,
          peakGain: 0.08,
          wave: 'sine',
          attackSec: 0.01,
          releaseSec: 0.15,
        });
      });
      return;
    }

    if (kind === 'correct') {
      [440.0, 554.37].forEach((freq, idx) => {
        this.scheduleTone(ctx, {
          freqHz: freq,
          startAt: base + idx * 0.08,
          durationSec: 0.2,
          peakGain: 0.07,
          wave: 'sine',
          attackSec: 0.01,
          releaseSec: 0.12,
        });
      });
      return;
    }

    // Gentle neutral tap for learning explanations
    this.scheduleTone(ctx, {
      freqHz: 329.63,
      startAt: base,
      durationSec: 0.16,
      peakGain: 0.06,
      wave: 'sine',
      attackSec: 0.01,
      releaseSec: 0.1,
    });
  }
}

export const labAudioEngine = new SoundLabAudioEngine();
