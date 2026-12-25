export type LabExperimentId =
  | 'foundations-staff'
  | 'foundations-chords'
  | 'foundations-scales'
  | 'bach-layers'
  | 'bach-stretto'
  | 'mahler-tempo'
  | 'brahms-hemiola'
  | 'liszt-transform'
  | 'modal-piano'
  | 'bartok-arch'
  | 'bartok-xray'
  | 'stage-haydn-surprise'
  | 'stage-vivaldi-weather'
  | 'stage-festive-palette'
  | 'repertoire-sacre-rhythm'
  | 'repertoire-ravel-palette'
  | 'repertoire-telemann-clarino'
  | 'repertoire-kodaly-ostinato'
  | 'spectrum-bolero-organ'
  | 'spectrum-tristan-prokofiev'
  | 'spectrum-zarathustra-cosmos'
  | 'spectrum-rachmaninoff-bells';

export type LabBadgeId =
  | 'badge-foundations'
  | 'fuga-epitesz'
  | 'ido-karmester'
  | 'tema-magus'
  | 'tukor-kutato'
  | 'badge-stage-festive'
  | 'badge-modern-repertoire'
  | 'badge-spectrum-cosmos';

export interface LabBadgeDef {
  readonly id: LabBadgeId;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly moduleAnchor: string;
  readonly requiredExperiments: readonly LabExperimentId[];
}

export type HaydnDynamicId = 'p' | 'mf' | 'ff';

export interface HaydnDynamicLevelDef {
  readonly id: HaydnDynamicId;
  readonly marking: string;
  readonly buttonLabel: string;
  readonly shortTitle: string;
  readonly needleAngleDeg: number;
  readonly shockwaveScale: number;
  readonly audienceJumpPx: number;
  readonly colorVar: string;
  readonly caption: string;
}

export type VivaldiSeasonLabId = 'spring' | 'summer' | 'autumn' | 'winter';

export interface VivaldiSeasonLabDef {
  readonly id: VivaldiSeasonLabId;
  readonly pillLabel: string;
  readonly title: string;
  readonly keySignature: string;
  readonly sonnetClue: string;
  readonly soundTrick: string;
  readonly colorVar: string;
  readonly seekSec: number;
}

export type FestiveStageVoiceLabId =
  | 'bach-trumpet'
  | 'corelli-pastorale'
  | 'puccini-clarinet'
  | 'dubrovay-cinema';

export interface FestiveStageVoiceDef {
  readonly id: FestiveStageVoiceLabId;
  readonly cardLabel: string;
  readonly composerLabel: string;
  readonly instrumentLabel: string;
  readonly moodTag: string;
  readonly description: string;
  readonly spotlightVar: string;
  readonly accentVar: string;
  readonly harmonicBars: readonly number[];
  readonly workId: string;
  readonly recordingId?: string;
  readonly seekSec?: number;
  readonly ctaLabel: string;
}

export type SacreRhythmPresetId =
  | 'augurs-1913'
  | 'sacrificial-dance'
  | 'regular-4-4';

export interface SacreRhythmPresetDef {
  readonly id: SacreRhythmPresetId;
  readonly label: string;
  readonly accentSteps: readonly number[];
  readonly tempoBpm: number;
  readonly eMajorLayer: boolean;
  readonly ebDom7Layer: boolean;
  readonly description: string;
}

export type RavelGalleryStationId = 'promenade' | 'castle' | 'chicks' | 'kiev';

export interface RavelOrchestrationBlend {
  readonly brass: boolean;
  readonly woodwinds: boolean;
  readonly strings: boolean;
  readonly bells: boolean;
}

export interface RavelGalleryStationDef {
  readonly id: RavelGalleryStationId;
  readonly title: string;
  readonly shortLabel: string;
  readonly soloInstrument: string;
  readonly moodTag: string;
  readonly colorVar: string;
  readonly description: string;
  readonly defaultBlend: RavelOrchestrationBlend;
  readonly workId: string;
  readonly recordingId: string;
  readonly seekSec: number;
  readonly ctaLabel: string;
}

export type TelemannClarinoZone = 'fanfare' | 'clarino';

export interface TelemannClarinoHarmonicDef {
  readonly n: number;
  readonly noteName: string;
  readonly freqHz: number;
  readonly zone: TelemannClarinoZone;
  readonly hint: string;
}

export type SpecialInstrumentWorldId =
  | 'kodaly-cimbalom'
  | 'tchaikovsky-celesta'
  | 'leontovych-bells';

export interface SpecialInstrumentWorldDef {
  readonly id: SpecialInstrumentWorldId;
  readonly tabLabel: string;
  readonly title: string;
  readonly composerLabel: string;
  readonly instrumentLabel: string;
  readonly colorVar: string;
  readonly description: string;
  readonly workId: string;
  readonly recordingId: string;
  readonly seekSec: number;
  readonly ctaLabel: string;
}

export type BoleroSpectralPartialId =
  | 'horn'
  | 'celesta'
  | 'piccolo2'
  | 'piccolo1';

export interface BoleroSpectralPartialDef {
  readonly id: BoleroSpectralPartialId;
  readonly partialLabel: string;
  readonly instrument: string;
  readonly intervalHint: string;
  readonly multiplier: number;
  readonly colorVar: string;
  readonly description: string;
}

export type TristanResolutionId = 'tristan-e7' | 'deceptive-f' | 'liebestod-b';

export interface TristanResolutionDef {
  readonly id: TristanResolutionId;
  readonly label: string;
  readonly chordFormula: string;
  readonly tensionPct: number;
  readonly colorVar: string;
  readonly explanation: string;
}

export interface ProkofievDisplacementDef {
  readonly pct: 0 | 50 | 100;
  readonly label: string;
  readonly shortLabel: string;
  readonly colorVar: string;
  readonly explanation: string;
}

export interface ZarathustraWaveDef {
  readonly wave: 1 | 2 | 3;
  readonly label: string;
  readonly harmonyTag: string;
  readonly colorVar: string;
  readonly explanation: string;
}

export interface InterstellarLayerDef {
  readonly level: 1 | 2 | 3 | 4;
  readonly label: string;
  readonly shortLabel: string;
  readonly colorVar: string;
  readonly explanation: string;
}

export type RachmaninoffBellSectionId =
  | 'lento'
  | 'agitato'
  | 'reprise-4staff';

export interface RachmaninoffBellSectionDef {
  readonly id: RachmaninoffBellSectionId;
  readonly label: string;
  readonly shortLabel: string;
  readonly staffCount: 2 | 4;
  readonly measureRange: string;
  readonly colorVar: string;
  readonly explanation: string;
}

export interface LabBridgeTarget {
  readonly workId: string;
  readonly recordingId: string;
  readonly seekSec: number;
  readonly ctaLabel: string;
}

export interface StaffNoteDef {
  readonly id: string;
  readonly label: string;
  readonly buttonLabel: string;
  readonly noteName: string;
  readonly solfege: string;
  readonly freqHz: number;
  readonly staffStep: number;
  readonly positionLabel: string;
  readonly needsLedgerLine: boolean;
  readonly stemUp: boolean;
  readonly hint: string;
}

export interface FoundationChordNote {
  readonly name: string;
  readonly shortName: string;
  readonly staffY: number;
  readonly freqHz: number;
  readonly accidental: '♭' | null;
  readonly isAltered: boolean;
}

export interface FoundationChordDef {
  readonly id: 'c-major' | 'c-minor' | 'c-dim' | 'c-dom7';
  readonly label: string;
  readonly shortLabel: string;
  readonly moodLabel: string;
  readonly moodAngleDeg: number;
  readonly colorVar: string;
  readonly notes: readonly FoundationChordNote[];
  readonly freqsHz: readonly number[];
  readonly intervalHint: string;
}

export interface FoundationScaleDef {
  readonly id: 'c-major' | 'a-minor' | 'pentatonic';
  readonly label: string;
  readonly shortLabel: string;
  readonly colorVar: string;
  readonly noteNames: readonly string[];
  readonly freqsHz: readonly number[];
  readonly semitonePositions: readonly number[];
  readonly stepLabels: readonly ('1' | '1/2' | '1,5')[];
  readonly explanation: string;
}

export interface ModalScaleDef {
  readonly id: 'e-major' | 'e-minor' | 'e-phrygian' | 'acoustic';
  readonly label: string;
  readonly composerHint: string;
  readonly character: string;
  readonly noteNames: readonly string[];
  readonly freqsHz: readonly number[];
  readonly halfStepAfterIndices: readonly number[];
}

export interface MythCardDef {
  readonly id: string;
  readonly sourceTag: string;
  readonly mythTitle: string;
  readonly mythStatement: string;
  readonly realityTitle: string;
  readonly realityExplanation: string;
}

export interface LabQuizOption {
  readonly id: string;
  readonly label: string;
  readonly isCorrect: boolean;
  readonly feedback: string;
}

export interface LabQuizQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly [LabQuizOption, LabQuizOption, LabQuizOption];
}

export const LAB_PROGRESS_STORAGE_KEY = 'zenei-szalon:v1:lab-progress' as const;

export const ALL_LAB_EXPERIMENTS: readonly LabExperimentId[] = [
  'foundations-staff',
  'foundations-chords',
  'foundations-scales',
  'bach-layers',
  'bach-stretto',
  'mahler-tempo',
  'brahms-hemiola',
  'liszt-transform',
  'modal-piano',
  'bartok-arch',
  'bartok-xray',
  'stage-haydn-surprise',
  'stage-vivaldi-weather',
  'stage-festive-palette',
  'repertoire-sacre-rhythm',
  'repertoire-ravel-palette',
  'repertoire-telemann-clarino',
  'repertoire-kodaly-ostinato',
  'spectrum-bolero-organ',
  'spectrum-tristan-prokofiev',
  'spectrum-zarathustra-cosmos',
  'spectrum-rachmaninoff-bells',
];

export const LAB_BADGES: readonly LabBadgeDef[] = [
  {
    id: 'badge-foundations',
    label: 'Hang-felfedező',
    shortLabel: 'Alapok',
    description:
      'Kipróbáltad az ötvonalas kotta-liftet, az akkordok hangulatváltását és a skálalépcsőket!',
    moduleAnchor: 'lab-module-foundations',
    requiredExperiments: [
      'foundations-staff',
      'foundations-chords',
      'foundations-scales',
    ],
  },
  {
    id: 'fuga-epitesz',
    label: 'Fúga-építész',
    shortLabel: 'Bach',
    description:
      'Összeépítetted Bach passacaglia szólamait és kipróbáltad a stretto torlódását!',
    moduleAnchor: 'lab-module-bach',
    requiredExperiments: ['bach-layers', 'bach-stretto'],
  },
  {
    id: 'ido-karmester',
    label: 'Idő-karmester',
    shortLabel: 'Tempó',
    description:
      'Kézbe vetted Mahler Adagietto tempóját és Brahms hemiola ritmusjátékát!',
    moduleAnchor: 'lab-module-rhythm',
    requiredExperiments: ['mahler-tempo', 'brahms-hemiola'],
  },
  {
    id: 'tema-magus',
    label: 'Téma-mágus',
    shortLabel: 'Liszt',
    description:
      'Átöltöztetted Liszt dallammagját és megszólaltattad a modális zongorát!',
    moduleAnchor: 'lab-module-melody',
    requiredExperiments: ['liszt-transform', 'modal-piano'],
  },
  {
    id: 'tukor-kutato',
    label: 'Tükör-kutató',
    shortLabel: 'Bartók',
    description:
      'Megépítetted Bartók tükör-hídját és bejártad a bázeli színpad Röntgen-lencséjét!',
    moduleAnchor: 'lab-module-bartok',
    requiredExperiments: ['bartok-arch', 'bartok-xray'],
  },
  {
    id: 'badge-stage-festive',
    label: 'Színpad és Ünnep Mestere',
    shortLabel: 'Színpad',
    description:
      'Kipróbáltad Haydn üstdob-tréfáját, Vivaldi időjárás-festését és a karácsonyi-operai hangszíneket!',
    moduleAnchor: 'lab-module-stage',
    requiredExperiments: [
      'stage-haydn-surprise',
      'stage-vivaldi-weather',
      'stage-festive-palette',
    ],
  },
  {
    id: 'badge-modern-repertoire',
    label: 'Zenekar- és Kánonmester',
    shortLabel: 'Mesterlabor',
    description:
      'Megszelídítetted Stravinsky ritmusgépét, Ravel hangszerelő palettáját, Telemann barokk trombitáját és a cimbalom-harang stúdiót!',
    moduleAnchor: 'lab-module-repertoire',
    requiredExperiments: [
      'repertoire-sacre-rhythm',
      'repertoire-ravel-palette',
      'repertoire-telemann-clarino',
      'repertoire-kodaly-ostinato',
    ],
  },
  {
    id: 'badge-spectrum-cosmos',
    label: 'Spektrum- és Kozmoszmester',
    shortLabel: 'Kozmosz',
    description:
      'Kikeverted Ravel Boléro orgona-felhangjait, a Trisztán-akkordot, Strauss C/H bitonalitását, Zimmer űrorgonáját és Rahmanyinov moszkvai harangjait!',
    moduleAnchor: 'lab-module-spectrum',
    requiredExperiments: [
      'spectrum-bolero-organ',
      'spectrum-tristan-prokofiev',
      'spectrum-zarathustra-cosmos',
      'spectrum-rachmaninoff-bells',
    ],
  },
];

export const LAB_QUICK_JUMPS = [
  { id: 'lab-module-foundations', label: '0. Alapok' },
  { id: 'lab-module-bach', label: '1. Bach' },
  { id: 'lab-module-rhythm', label: '2. Tempó' },
  { id: 'lab-module-melody', label: '3. Liszt' },
  { id: 'lab-module-bartok', label: '4. Bartók' },
  { id: 'lab-module-stage', label: '5. Ünnep & Színpad' },
  { id: 'lab-module-repertoire', label: '6. Mesterlabor' },
  { id: 'lab-module-spectrum', label: '7. Spektrum & Kozmosz' },
  { id: 'lab-myths', label: 'Tévhitek' },
  { id: 'lab-quiz', label: 'Kvíz' },
] as const;

export const FOUNDATIONS_STAFF_NOTES: readonly StaffNoteDef[] = [
  {
    id: 'c4',
    label: 'C4 (dó)',
    buttonLabel: 'C / dó',
    noteName: 'C4',
    solfege: 'dó',
    freqHz: 261.63,
    staffStep: 0,
    positionLabel: 'alsó segédvonalon',
    needsLedgerLine: true,
    stemUp: true,
    hint: 'A C4 saját kis segédvonalon ül az 5 vonal alatt, mint a földszinti lépcsőfok.',
  },
  {
    id: 'd4',
    label: 'D4 (ré)',
    buttonLabel: 'D / ré',
    noteName: 'D4',
    solfege: 'ré',
    freqHz: 293.66,
    staffStep: 1,
    positionLabel: '1. vonal alatt',
    needsLedgerLine: false,
    stemUp: true,
    hint: 'Közvetlenül a legalsó kottavonal alá bújik be, már egy emelettel feljebb.',
  },
  {
    id: 'e4',
    label: 'E4 (mi)',
    buttonLabel: 'E / mi',
    noteName: 'E4',
    solfege: 'mi',
    freqHz: 329.63,
    staffStep: 2,
    positionLabel: '1. vonalon',
    needsLedgerLine: false,
    stemUp: true,
    hint: 'Az ötemeletes kottaház legalsó, 1. vonalán áll meg.',
  },
  {
    id: 'f4',
    label: 'F4 (fá)',
    buttonLabel: 'F / fá',
    noteName: 'F4',
    solfege: 'fá',
    freqHz: 349.23,
    staffStep: 3,
    positionLabel: '1. vonalközben',
    needsLedgerLine: false,
    stemUp: true,
    hint: 'Az 1. és a 2. vonal közötti ablakban, az 1. vonalközben lakik.',
  },
  {
    id: 'g4',
    label: 'G4 (szó)',
    buttonLabel: 'G / szó',
    noteName: 'G4',
    solfege: 'szó',
    freqHz: 392.0,
    staffStep: 4,
    positionLabel: '2. vonalon',
    needsLedgerLine: false,
    stemUp: true,
    hint: 'A violinkulcs csigája pont erre a 2. vonalra tekeredik, ezért hívják G-kulcsnak is!',
  },
  {
    id: 'a4',
    label: 'A4 (lá)',
    buttonLabel: 'A / lá',
    noteName: 'A4',
    solfege: 'lá',
    freqHz: 440.0,
    staffStep: 5,
    positionLabel: '2. vonalközben',
    needsLedgerLine: false,
    stemUp: true,
    hint: 'Ez a híres 440 Hz-es hangolóhang: koncert előtt ehhez igazodik az egész zenekar!',
  },
  {
    id: 'h4',
    label: 'H4 (ti)',
    buttonLabel: 'H / ti',
    noteName: 'H4',
    solfege: 'ti',
    freqHz: 493.88,
    staffStep: 6,
    positionLabel: '3. (középső) vonalon',
    needsLedgerLine: false,
    stemUp: false,
    hint: 'A 3. vonaltól felfelé a hangjegy szára már lefelé fordul, hogy ne lógjon ki a kottából.',
  },
  {
    id: 'c5',
    label: 'C5 (dó)',
    buttonLabel: 'C5 / dó',
    noteName: 'C5',
    solfege: 'dó',
    freqHz: 523.25,
    staffStep: 7,
    positionLabel: '3. vonalközben',
    needsLedgerLine: false,
    stemUp: false,
    hint: 'Teljes oktávot tettél meg: a C5 pontosan kétszer olyan gyorsan rezeg, mint a C4!',
  },
];

export const FOUNDATIONS_CHORDS: readonly FoundationChordDef[] = [
  {
    id: 'c-major',
    label: 'C-dúr (Napsütéses)',
    shortLabel: 'C-dúr',
    moodLabel: 'Napsütéses, nyitott',
    moodAngleDeg: -46,
    colorVar: 'var(--lab-amber)',
    notes: [
      { name: 'C4', shortName: 'C', staffY: 112, freqHz: 261.63, accidental: null, isAltered: false },
      { name: 'E4', shortName: 'E', staffY: 96, freqHz: 329.63, accidental: null, isAltered: false },
      { name: 'G4', shortName: 'G', staffY: 80, freqHz: 392.0, accidental: null, isAltered: false },
    ],
    freqsHz: [261.63, 329.63, 392.0],
    intervalHint:
      'Alul nagy terc (4 félhang), felül kis terc (3 félhang): tiszta, napfényes, magabiztos hangulat.',
  },
  {
    id: 'c-minor',
    label: 'c-moll (Töprengő)',
    shortLabel: 'c-moll',
    moodLabel: 'Töprengő, mély',
    moodAngleDeg: -10,
    colorVar: 'var(--lab-teal)',
    notes: [
      { name: 'C4', shortName: 'C', staffY: 112, freqHz: 261.63, accidental: null, isAltered: false },
      { name: 'Esz4', shortName: 'Esz', staffY: 96, freqHz: 311.13, accidental: '♭', isAltered: true },
      { name: 'G4', shortName: 'G', staffY: 80, freqHz: 392.0, accidental: null, isAltered: false },
    ],
    freqsHz: [261.63, 311.13, 392.0],
    intervalHint:
      'Csak a középső hang csúszik fél hanggal lejjebb (E helyett Esz, ♭ előjegyzéssel), és máris elmélyül az egész akkord!',
  },
  {
    id: 'c-dim',
    label: 'Szűkített (Feszült)',
    shortLabel: 'Szűkített',
    moodLabel: 'Feszült, sejtelmes',
    moodAngleDeg: 48,
    colorVar: 'var(--lab-terracotta)',
    notes: [
      { name: 'C4', shortName: 'C', staffY: 112, freqHz: 261.63, accidental: null, isAltered: false },
      { name: 'Esz4', shortName: 'Esz', staffY: 96, freqHz: 311.13, accidental: '♭', isAltered: true },
      { name: 'Gesz4', shortName: 'Gesz', staffY: 80, freqHz: 369.99, accidental: '♭', isAltered: true },
    ],
    freqsHz: [261.63, 311.13, 369.99],
    intervalHint:
      'A középső (Esz) és a felső hang (Gesz) is lejjebb lép: két kis terc feszül egymásnak, mint egy krimijelenetben!',
  },
  {
    id: 'c-dom7',
    label: 'C7 Szeptim (Továbbhúzó)',
    shortLabel: 'C7 Szeptim',
    moodLabel: 'Továbbhúzó, várakozó',
    moodAngleDeg: 22,
    colorVar: 'var(--lab-emerald)',
    notes: [
      { name: 'C4', shortName: 'C', staffY: 112, freqHz: 261.63, accidental: null, isAltered: false },
      { name: 'E4', shortName: 'E', staffY: 96, freqHz: 329.63, accidental: null, isAltered: false },
      { name: 'G4', shortName: 'G', staffY: 80, freqHz: 392.0, accidental: null, isAltered: false },
      { name: 'B4', shortName: 'B', staffY: 64, freqHz: 466.16, accidental: '♭', isAltered: true },
    ],
    freqsHz: [261.63, 329.63, 392.0, 466.16],
    intervalHint:
      'A 4. hang (B / Bb) kérdőjelet tesz a hármashangzat tetejére: lendületesen húzza tovább a zenét a következő akkordba!',
  },
];

export const FOUNDATIONS_SCALES: readonly FoundationScaleDef[] = [
  {
    id: 'c-major',
    label: 'C-dúr (2-2-1-2-2-2-1)',
    shortLabel: 'C-dúr',
    colorVar: 'var(--lab-teal)',
    noteNames: ['C', 'D', 'E', 'F', 'G', 'A', 'H', 'C'],
    freqsHz: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25],
    semitonePositions: [0, 2, 4, 5, 7, 9, 11, 12],
    stepLabels: ['1', '1', '1/2', '1', '1', '1', '1/2'],
    explanation:
      'Ahol nagy (1) lépést látsz, ott egy fekete billentyű bújik meg a két fehér között. Az E-F és a H-C között eleve csak kis (1/2) lépés van, ezért ott nincs fekete billentyű!',
  },
  {
    id: 'a-minor',
    label: 'a-moll (2-1-2-2-1-2-2)',
    shortLabel: 'a-moll',
    colorVar: 'var(--lab-amber)',
    noteNames: ['A', 'H', 'C', 'D', 'E', 'F', 'G', 'A'],
    freqsHz: [220.0, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0, 440.0],
    semitonePositions: [0, 2, 3, 5, 7, 8, 10, 12],
    stepLabels: ['1', '1/2', '1', '1', '1/2', '1', '1'],
    explanation:
      'Ugyanazok a fehér billentyűk, csak A hangról indulva! Mivel a két 1/2-es kisfok már előrébb kerül (H-C és E-F), a lépcső azonnal komolyabb moll színt kap.',
  },
  {
    id: 'pentatonic',
    label: 'Népdal-pentaton (5 hang)',
    shortLabel: 'Népdal-pentaton',
    colorVar: 'var(--lab-emerald)',
    noteNames: ['A', 'C', 'D', 'E', 'G', 'A'],
    freqsHz: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
    semitonePositions: [0, 3, 5, 7, 10, 12],
    stepLabels: ['1,5', '1', '1', '1,5', '1'],
    explanation:
      'A magyar népdalok 5 hangos pentaton lépcsőjében nincsenek is félhang-lépések (1/2)! Ezért hangzik minden népdal olyan nyitottan és természetesen.',
  },
];

export const MODAL_SCALES: readonly ModalScaleDef[] = [
  {
    id: 'e-major',
    label: 'E-dúr',
    composerHint: 'Világos alapskála',
    character:
      'Napfényes, nyitott hangzás: a 3-4. és a 7-8. fok között bújik meg a két félhang.',
    noteNames: ['E', 'F#', 'G#', 'A', 'H', 'C#', 'D#', 'E'],
    freqsHz: [329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 622.25, 659.25],
    halfStepAfterIndices: [2, 6],
  },
  {
    id: 'e-minor',
    label: 'e-moll',
    composerHint: 'Klasszikus moll',
    character:
      'Borongósabb, komolyabb szín: a 3. fok (G) lejjebb lép, így elmélyül a hangulat.',
    noteNames: ['E', 'F#', 'G', 'A', 'H', 'C', 'D', 'E'],
    freqsHz: [329.63, 369.99, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25],
    halfStepAfterIndices: [1, 4],
  },
  {
    id: 'e-phrygian',
    label: 'e-fríg (Brahms)',
    composerHint: 'Brahms IV. szimfónia II. tétel',
    character:
      'Már az 1. és 2. hang (E és F) között félhang van! Ettől ősi, balladai feszültséget kap.',
    noteNames: ['E', 'F', 'G', 'A', 'H', 'C', 'D', 'E'],
    freqsHz: [329.63, 349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25],
    halfStepAfterIndices: [0, 4],
  },
  {
    id: 'acoustic',
    label: 'Akusztikus (Bartók)',
    composerHint: 'Bartók Sz. 106 (C alapról)',
    character:
      'Emelt 4. fok (F#) és leszállított 7. fok (B / Bb): fényes, mégis természetközeli, népdalszerű csillogás.',
    noteNames: ['C', 'D', 'E', 'F#', 'G', 'A', 'B', 'C'],
    freqsHz: [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 466.16, 523.25],
    halfStepAfterIndices: [3, 5],
  },
];

export const HAYDN_DYNAMIC_LEVELS: readonly HaydnDynamicLevelDef[] = [
  {
    id: 'p',
    marking: 'p',
    buttonLabel: 'p: Halkan marad',
    shortTitle: 'Piano (halk)',
    needleAngleDeg: -48,
    shockwaveScale: 0.38,
    audienceJumpPx: 0,
    colorVar: 'var(--lab-teal)',
    caption:
      'Így békés altatódal marad az egész: a londoni közönség nyugodtan hátradől, semmi meglepetés nem történik.',
  },
  {
    id: 'mf',
    marking: 'mf',
    buttonLabel: 'mf: Közepes koppanás',
    shortTitle: 'Mezzoforte (közepes)',
    needleAngleDeg: 0,
    shockwaveScale: 0.72,
    audienceJumpPx: 7,
    colorVar: 'var(--lab-amber)',
    caption:
      'Egy barátságos koppanás a 16. ütem végén: néhányan felkapják a fejüket, de még nem ugrik meg a terem.',
  },
  {
    id: 'ff',
    marking: 'ff',
    buttonLabel: 'ff: Haydn-féle ÓRIÁSI meglepetés!',
    shortTitle: 'Fortissimo (ütős csattanás)',
    needleAngleDeg: 48,
    shockwaveScale: 1.15,
    audienceJumpPx: 18,
    colorVar: 'var(--lab-terracotta)',
    caption:
      'DURR! A halk lábujjhegyezés végén egyszerre csap le az üstdob és a teljes zenekar: Haydn világhírű 1791-es tréfája!',
  },
];

export const VIVALDI_SEASONS_LAB: readonly VivaldiSeasonLabDef[] = [
  {
    id: 'spring',
    pillLabel: 'Tavasz · Madárdal',
    title: 'Tavasz (E-dúr): madárcsicsergés és patak',
    keySignature: 'E-dúr',
    sonnetClue: '„Megjött a tavasz, s vígan üdvözlik a madarak énekeikkel.”',
    soundTrick:
      'Magas, csillogó trilla-váltások utánozzák a madarakat, a hullámzó tizenhatodok pedig a csobogó patakot.',
    colorVar: 'var(--lab-emerald)',
    seekSec: 0,
  },
  {
    id: 'summer',
    pillLabel: 'Nyár · Zivatar',
    title: 'Nyár (g-moll): tomboló nyári vihar',
    keySignature: 'g-moll',
    sonnetClue: '„Dörög az ég, villám hasít, s jégeső veri le a kalászokat.”',
    soundTrick:
      'Szédítő sebességű tremoló és lefelé zuhanó skálavillámok festik meg a hirtelen lecsapó jégesőt!',
    colorVar: 'var(--lab-terracotta)',
    seekSec: 623,
  },
  {
    id: 'autumn',
    pillLabel: 'Ősz · Vadászat',
    title: 'Ősz (F-dúr): hajnali vadászkürtök',
    keySignature: 'F-dúr',
    sonnetClue: '„Kürtökkel és kutyákkal indul hajnalban a vadászat.”',
    soundTrick:
      'Pattogó 3/8-os ritmus és tiszta kvintugrások idézik meg az erdőben zengő vadászkürtök hangját.',
    colorVar: 'var(--lab-amber)',
    seekSec: 1270,
  },
  {
    id: 'winter',
    pillLabel: 'Tél · Fogvacogás',
    title: 'Tél (f-moll): jeges szél és fogvacogás',
    keySignature: 'f-moll',
    sonnetClue: '„Fagyos remegés a csillogó hóban, a dermesztő szélben.”',
    soundTrick:
      'Rövid, éles, elválasztott (staccato) nyolcad-ismétlések szólaltatják meg a téli didergést és lábtopogást.',
    colorVar: 'var(--lab-teal)',
    seekSec: 1940,
  },
];

export const FESTIVE_STAGE_VOICES: readonly FestiveStageVoiceDef[] = [
  {
    id: 'bach-trumpet',
    cardLabel: 'Bach: Ünnepi trombita',
    composerLabel: 'J. S. Bach · Karácsonyi oratórium',
    instrumentLabel: 'Barokk D-dúr trombita és üstdob',
    moodTag: 'Ragyogó ünnepi fanfár',
    description:
      'A szelepek nélküli barokk trombita magas, csillogó felhangokkal és pattogó üstdobbal hirdeti ki a karácsonyi örömöt!',
    spotlightVar: 'var(--lab-amber-soft)',
    accentVar: 'var(--lab-amber)',
    harmonicBars: [72, 92, 86, 78, 90, 68, 54, 42],
    workId: 'bach-bwv248',
    ctaLabel: 'Hallgasd meg Bach Karácsonyi oratóriumában!',
  },
  {
    id: 'corelli-pastorale',
    cardLabel: 'Corelli: Karácsonyi ringatás',
    composerLabel: 'A. Corelli · Karácsonyi concerto',
    instrumentLabel: 'Két szólóhegedű és pásztorduda-basszus',
    moodTag: 'Meleg 12/8-os altatódal',
    description:
      'Két hegedű édes tercekben ringatózik egy hosszan búgó mély hang felett, mint a régi itáliai pásztordudák éjfélkor.',
    spotlightVar: 'var(--lab-emerald-soft)',
    accentVar: 'var(--lab-emerald)',
    harmonicBars: [94, 76, 62, 46, 34, 24, 18, 12],
    workId: 'corelli-op6-8',
    recordingId: 'corelli-op6-8-hr',
    seekSec: 660,
    ctaLabel: 'Ugrás Corelli G-dúr Pastoraléjához!',
  },
  {
    id: 'puccini-clarinet',
    cardLabel: 'Puccini: Angyalvári klarinét',
    composerLabel: 'G. Puccini · Tosca (III. felvonás)',
    instrumentLabel: 'Bársonyos h-moll szólóklarinét',
    moodTag: 'Bensőséges operai emlék',
    description:
      'A klarinét különleges, páratlan felhangokban gazdag hangja szinte emberi suttogásként idézi fel a csillagos római éjszakát.',
    spotlightVar: 'var(--accent-burgundy-soft)',
    accentVar: 'var(--accent-burgundy)',
    harmonicBars: [96, 28, 84, 22, 62, 18, 38, 14],
    workId: 'puccini-tosca',
    ctaLabel: 'Hallgasd meg Puccini Tosca áriájában!',
  },
  {
    id: 'dubrovay-cinema',
    cardLabel: 'Dubrovay: Filmes zongora',
    composerLabel: 'Dubrovay László · Hommage à Fellini',
    instrumentLabel: 'Kortárs koncertzongora pedál-felhangokkal',
    moodTag: 'Vágásszerű filmes csillogás',
    description:
      'Egyetlen pillanat alatt vált pattogó cirkuszi poénból tágas, pedállal megnyitott felhangmezőbe, mint egy filmvágás!',
    spotlightVar: 'var(--lab-teal-soft)',
    accentVar: 'var(--lab-teal)',
    harmonicBars: [88, 66, 80, 74, 58, 72, 64, 52],
    workId: 'dubrovay-fellini',
    ctaLabel: 'Hallgasd meg Dubrovay Fellini-zongoraművében!',
  },
];

export const SACRE_RHYTHM_PRESETS: readonly SacreRhythmPresetDef[] = [
  {
    id: 'augurs-1913',
    label: '1913: Tavaszi jóslatok',
    accentSteps: [0, 9, 11, 15],
    tempoBpm: 126,
    eMajorLayer: true,
    ebDom7Layer: true,
    description:
      'Stravinsky híres kiszámíthatatlan akcentusai és egymásra rakott két akkordja 1913-ban felrobbantotta a párizsi bemutatót!',
  },
  {
    id: 'sacrificial-dance',
    label: 'Áldozati tánc (3+2+5)',
    accentSteps: [0, 3, 5, 10, 13],
    tempoBpm: 140,
    eMajorLayer: true,
    ebDom7Layer: true,
    description:
      'Aszimmetrikus, ugráló hangsúlycsoportok: mintha a talaj minden másodpercben megindulna a táncos lába alatt!',
  },
  {
    id: 'regular-4-4',
    label: 'Szabályos 4/4 (Kontraszt)',
    accentSteps: [0, 4, 8, 12],
    tempoBpm: 116,
    eMajorLayer: true,
    ebDom7Layer: false,
    description:
      'Hallgasd meg szabályos négynegyedben egyetlen tiszta E-dúr akkorddal: rögtön érzed, mennyivel vadabb Stravinsky eredetije!',
  },
];

export const SACRE_BRIDGE_TARGET = {
  workId: 'stravinsky-sacre',
  recordingId: 'stravinsky-sacre-bernstein',
  seekSec: 208,
} as const;

export const RAVEL_GALLERY_STATIONS: readonly RavelGalleryStationDef[] = [
  {
    id: 'promenade',
    title: '1. Promenád (Séta a képek között)',
    shortLabel: 'Promenád',
    soloInstrument: 'Szólótrombita és méltóságteljes rézfúvósok',
    moodTag: '11/4-es büszke séta',
    colorVar: 'var(--lab-amber)',
    description:
      'Muszorgszkij páratlan 11/4-es sétáját Ravel ragyogó szólótrombitára bízta, mintha egy kiállítás főkapuján lépnél be.',
    defaultBlend: { brass: true, woodwinds: false, strings: true, bells: false },
    workId: 'mussorgsky-pictures',
    recordingId: 'mussorgsky-pictures-solti',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg a Promenádot Solti Györggyel!',
  },
  {
    id: 'castle',
    title: '2. Az ódon várkastély',
    shortLabel: 'Várkastély',
    soloInstrument: 'Melankolikus altszaxofon és fagott',
    moodTag: 'Ábrándos trubadúrdal',
    colorVar: 'var(--lab-teal)',
    description:
      'Ravel merész ötlete volt, hogy az akkor még ritka altszaxofonra bízta a középkori várkastély előtt éneklő trubadúr hangját!',
    defaultBlend: { brass: false, woodwinds: true, strings: true, bells: false },
    workId: 'mussorgsky-pictures',
    recordingId: 'mussorgsky-pictures-solti',
    seekSec: 310,
    ctaLabel: 'Ugrás Az ódon várkastély altszaxofon-szólójához!',
  },
  {
    id: 'chicks',
    title: '3. Kiscsibék tánca a tojáshéjban',
    shortLabel: 'Kiscsibék',
    soloInstrument: 'Csipogó fafúvósok és pizzicato vonósok',
    moodTag: 'Játékos csipogás',
    colorVar: 'var(--lab-emerald)',
    description:
      'Magas fafúvósok és ujjheggyel pengetett vonósok festik meg Viktor Hartmann apró jelmeztervét!',
    defaultBlend: { brass: false, woodwinds: true, strings: true, bells: false },
    workId: 'mussorgsky-pictures',
    recordingId: 'mussorgsky-pictures-solti',
    seekSec: 863,
    ctaLabel: 'Ugrás a Kiscsibék táncához!',
  },
  {
    id: 'kiev',
    title: '4. A kijevi nagykapu',
    shortLabel: 'Nagykapu',
    soloInstrument: 'Teljes nagyzenekar és zengő csőharangok',
    moodTag: 'Monumentális harangfinálé',
    colorVar: 'var(--lab-terracotta)',
    description:
      'Ravel minden hangszercsoportot és valódi koncert-csőharangokat is bevet, hogy kőből és aranyból épült kapuvá nőjön a zongoradarab!',
    defaultBlend: { brass: true, woodwinds: true, strings: true, bells: true },
    workId: 'mussorgsky-pictures',
    recordingId: 'mussorgsky-pictures-solti',
    seekSec: 1628,
    ctaLabel: 'Ugrás A kijevi nagykapu fináléjához!',
  },
];

// Natural harmonic series over fundamental D2 = 73.42 Hz (Baroque D natural trumpet)
export const TELEMANN_CLARINO_HARMONICS: readonly TelemannClarinoHarmonicDef[] =
  [
    {
      n: 2,
      noteName: 'D3',
      freqHz: 146.84,
      zone: 'fanfare',
      hint: 'Alaphang oktávja: mély, öblös indulóhang.',
    },
    {
      n: 3,
      noteName: 'A3',
      freqHz: 220.26,
      zone: 'fanfare',
      hint: 'Tiszta kvint ugrás: már indul a barokk fanfár!',
    },
    {
      n: 4,
      noteName: 'D4',
      freqHz: 293.68,
      zone: 'fanfare',
      hint: 'Két oktávval feljebb: itt még nagyok a hézagok a hangok között.',
    },
    {
      n: 5,
      noteName: 'F#4',
      freqHz: 367.1,
      zone: 'fanfare',
      hint: 'Tiszta nagyterc: összeáll a ragyogó D-dúr hármashangzat!',
    },
    {
      n: 6,
      noteName: 'A4',
      freqHz: 440.52,
      zone: 'fanfare',
      hint: 'A mély fanfár-zóna teteje: szelepek nélkül eddig csak akkordhangok szólnak.',
    },
    {
      n: 8,
      noteName: 'D5',
      freqHz: 587.36,
      zone: 'clarino',
      hint: 'Beléptél a Clarino-zónába! Itt már egymás mellett sorakoznak a dallamhangok.',
    },
    {
      n: 9,
      noteName: 'E5',
      freqHz: 660.78,
      zone: 'clarino',
      hint: 'Az első valódi lépésfok (D5 -> E5), ami szelepek nélkül is megszólal!',
    },
    {
      n: 10,
      noteName: 'F#5',
      freqHz: 734.2,
      zone: 'clarino',
      hint: 'Ragyogó F#5: Telemann D-dúr dallamainak egyik legfényesebb hangja.',
    },
    {
      n: 11,
      noteName: 'G5*',
      freqHz: 807.62,
      zone: 'clarino',
      hint: 'Különleges természetes 11. felhang: a barokk trombitás ajakkal finomítja tisztára!',
    },
    {
      n: 12,
      noteName: 'A5',
      freqHz: 881.04,
      zone: 'clarino',
      hint: 'Tiszta kvint a magasban: innen szárnyal ki a versenymű Allegro témája.',
    },
    {
      n: 15,
      noteName: 'C#6',
      freqHz: 1101.3,
      zone: 'clarino',
      hint: 'Vezetőhang a magasban: feszülten húz felfelé a csúcs-D felé!',
    },
    {
      n: 16,
      noteName: 'D6',
      freqHz: 1174.72,
      zone: 'clarino',
      hint: 'A barokk clarino koronaékszere: négy oktávval a cső alaphangja felett!',
    },
  ];

export const TELEMANN_BRIDGE_TARGET = {
  workId: 'telemann-trumpet-d',
  recordingId: 'telemann-td-score',
  seekSec: 104,
} as const;

export const SPECIAL_INSTRUMENT_WORLDS: readonly SpecialInstrumentWorldDef[] = [
  {
    id: 'kodaly-cimbalom',
    tabLabel: 'Kodály · Cimbalom',
    title: 'Kodály: Háry János verbunkos és koncertcimbalom',
    composerLabel: 'Kodály Zoltán · Háry János-szvit (V. Intermezzo)',
    instrumentLabel: 'Magyar koncertcimbalom verőkkel',
    colorVar: 'var(--lab-terracotta)',
    description:
      'A magyar verbunkos büszke Lassú lépésből tüzes Friss táncba gyorsul, a csillogó koncertcimbalom pedig éles bokázó ritmussal fűszerezi meg!',
    workId: 'kodaly-hary-janos',
    recordingId: 'kodaly-hary-valcuha',
    seekSec: 1005,
    ctaLabel: 'Ugrás a Háry János tüzes Intermezzójához!',
  },
  {
    id: 'tchaikovsky-celesta',
    tabLabel: 'Csajkovszkij · Cseleszta',
    title: 'Csajkovszkij: A cukortündér tánca (Cseleszta vs. Basszusklarinét)',
    composerLabel: 'P. I. Csajkovszkij · A diótörő-szvit (III. tétel)',
    instrumentLabel: 'Párizsi Mustel-cseleszta és mély basszusklarinét',
    colorVar: 'var(--lab-teal)',
    description:
      'Húzd a csillogás-mérleget: a kalapácsos acéllemezek fagyos, mesebeli hangja egyetlen pillanat alatt csap össze a sötét basszusklarinéttal!',
    workId: 'tchaikovsky-nutcracker',
    recordingId: 'tchaikovsky-nutcracker-nesterowicz',
    seekSec: 349,
    ctaLabel: 'Ugrás A cukortündér táncához!',
  },
  {
    id: 'leontovych-bells',
    tabLabel: 'Leontovych · Harang-ostinato',
    title: 'Leontovych: Carol of the Bells (4-hangos harang-ostinato)',
    composerLabel: 'Mykola Leontovych · Scsedrik / Carol of the Bells',
    instrumentLabel: '4 szólamú a cappella kórus- és harangrétegek',
    colorVar: 'var(--lab-amber)',
    description:
      'Kapcsold be egymás után mind a 4 szólamot: egyetlen pörgő 4-hangos ukrán dallammagra egész ünnepi harangkatedrális épül rá!',
    workId: 'leontovych-carol',
    recordingId: 'leontovych-carol-shchedryk',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg a Scsedrik / Carol of the Bells kórusát!',
  },
];

export const BOLERO_SPECTRAL_PARTIALS: readonly BoleroSpectralPartialDef[] = [
  {
    id: 'horn',
    partialLabel: '1. felhang (Alaphang)',
    instrument: 'Kürt (F)',
    intervalHint: 'C4 alaphang',
    multiplier: 1,
    colorVar: 'var(--lab-amber)',
    description:
      'A kürt viszi a Boléro 8. próbajelének (149. ütem) meleg fődallamát C4-en. Erre az alaphangra épül rá a többi hangszer felhang-szintézise!',
  },
  {
    id: 'celesta',
    partialLabel: '2. és 4. felhang',
    instrument: 'Cseleszta',
    intervalHint: 'Oktáv + kettős oktáv (C5, C6)',
    multiplier: 2,
    colorVar: 'var(--lab-teal)',
    description:
      'A cseleszta acéllemezei egyszerre szólnak egy és két oktávval feljebb. Ettől üveges, orgonaszerű csillogást kap a dallam!',
  },
  {
    id: 'piccolo2',
    partialLabel: '3. felhang',
    instrument: '2. Pikoló (G)',
    intervalHint: 'Duodecima = oktáv + kvint (G5)',
    multiplier: 3,
    colorVar: 'var(--lab-emerald)',
    description:
      'A 2. pikoló párhuzamosan egy oktávval és egy kvinttel feljebb kíséri a kürtöt. A füled már nem külön dallamnak, hanem dús felhangnak hallja!',
  },
  {
    id: 'piccolo1',
    partialLabel: '5. felhang',
    instrument: '1. Pikoló (E)',
    intervalHint: 'Kettős oktáv fölötti nagyterc (E6)',
    multiplier: 5,
    colorVar: 'var(--lab-terracotta)',
    description:
      'Az 1. pikoló egészen fenn, kettős oktáv fölötti nagytercen ragyog. Mind a négy hangszer együtt egy misztikus orgonasíppá olvad össze!',
  },
];

export const TRISTAN_RESOLUTIONS: readonly TristanResolutionDef[] = [
  {
    id: 'tristan-e7',
    label: 'Trisztán-akkord -> E7',
    chordFormula: 'f - h - disz - gisz -> E7',
    tensionPct: 88,
    colorVar: 'var(--lab-terracotta)',
    explanation:
      'A híres Trisztán-akkord (f - h - disz - gisz) elhúzott gisz előkehanggal siklik át E7-be, de az a-moll hazaérkezés elmarad. A vágyakozás már a 4. ütemben nyitva marad!',
  },
  {
    id: 'deceptive-f',
    label: 'Álzárlat (F-dúr kitérés)',
    chordFormula: 'E7 -> F-dúr (VI. fok)',
    tensionPct: 72,
    colorVar: 'var(--lab-amber)',
    explanation:
      'Amikor a füled biztosan a-mollt várna, Wagner a 17. ütemben F-dúrra (VI. fok) tér ki. Ez az álzárlat hajtja tovább a „végtelen dallam” hullámait!',
  },
  {
    id: 'liebestod-b',
    label: 'Liebestod (H-dúr feloldás)',
    chordFormula: 'e-moll (iv) -> H-dúr (I)',
    tensionPct: 14,
    colorVar: 'var(--lab-emerald)',
    explanation:
      'Az opera legvégén, a Szerelmi halál utolsó két ütemében a fafúvósok végre békés H-dúr megdicsőülésbe oldják a többórás kromatikus feszültséget.',
  },
];

export const PROKOFIEV_DISPLACEMENT_LEVELS: readonly ProkofievDisplacementDef[] =
  [
    {
      pct: 0,
      label: '0%: Tiszta klasszikus e-moll',
      shortLabel: '0% Tiszta',
      colorVar: 'var(--lab-teal)',
      explanation:
        'Így szól a Lovagok táncának alapképlete tiszta, szabályos e-mollban. Feszes és komoly, de még hiányzik belőle Prokofjev csípős, modern éle.',
    },
    {
      pct: 50,
      label: '50%: Félreütéses kromatika',
      shortLabel: '50% Csípős',
      colorVar: 'var(--lab-amber)',
      explanation:
        'Prokofjev egy-egy hangot direkt félhanggal elcsúsztat („wrong-note” technika). Az e-moll alap megmarad, de a dallam már gőgös, fémes feszültséget kap!',
    },
    {
      pct: 100,
      label: '100%: Teljes Capulet-oktatonika',
      shortLabel: '100% Capulet',
      colorVar: 'var(--lab-terracotta)',
      explanation:
        'Oktatonikus hangtöredékek és félhangos eltolások teljes erővel: megérkezett a veronai bál páncélos, kérlelhetetlen Capulet-hatalma!',
    },
  ];

export const ZARATHUSTRA_SUNRISE_WAVES: readonly ZarathustraWaveDef[] = [
  {
    wave: 1,
    label: '1. hullám: Fényből árnyékba',
    harmonyTag: 'C-dúr -> c-moll',
    colorVar: 'var(--lab-teal)',
    explanation:
      'A 32 lábas mély C-orgonapont fölött felzeng a trombiták C - G - C felhangsor-motívuma. A zenekar fényes C-dúrból váratlanul sötét c-mollba billenti a horizontot!',
  },
  {
    wave: 2,
    label: '2. hullám: Árnyékból fénybe',
    harmonyTag: 'c-moll -> C-dúr',
    colorVar: 'var(--lab-amber)',
    explanation:
      'Megfordul a tükör: most komor c-mollból nyílik ki ragyogó C-dúrba a hangzás. Az üstdob kvint-ütései már előkészítik a végső kozmikus áttörést.',
  },
  {
    wave: 3,
    label: '3. hullám: Kozmikus napkelte',
    harmonyTag: 'a-moll -> Teljes C-dúr Orgona-áttörés',
    colorVar: 'var(--lab-terracotta)',
    explanation:
      'A harmadik emelkedés a-mollból feszül fel elsöprő C-dúr csúcspontba. A zenekar elnémulása után még magányosan továbbzeng a hatalmas koncertorgona!',
  },
];

export const INTERSTELLAR_LAYERS: readonly InterstellarLayerDef[] = [
  {
    level: 1,
    label: '1. réteg: Apa-lánya nyitómotívum',
    shortLabel: '1. Motívum',
    colorVar: 'var(--lab-teal)',
    explanation:
      'Mindössze két-három halk, tiszta zongora- és orgonahang indul el a-mollban. Ebből a meghitt, emberi magból nő ki az egész űr-univerzum.',
  },
  {
    level: 2,
    label: '2. réteg: Relativisztikus idő-ostinato',
    shortLabel: '2. Idő-ketyegés',
    colorVar: 'var(--lab-emerald)',
    explanation:
      'Finom, óraketyegésre emlékeztető lüktetés és zárlatkerülő akkordkör (Fmaj7 - G - a-moll - e-moll) lebegteti a zenét gravitáció nélkül.',
  },
  {
    level: 3,
    label: '3. réteg: Additív arpeggiók és vonósok',
    shortLabel: '3. Arpeggiók',
    colorVar: 'var(--lab-amber)',
    explanation:
      'Philip Glass minimalizmusát idéző, egyre sűrűbb triolás és tizenhatod-arpeggiók, valamint széles vonóshullámok építik fel a megállíthatatlan crescendót.',
  },
  {
    level: 4,
    label: '4. réteg: Temple Church űrorgona tutti',
    shortLabel: '4. Űrorgona tutti',
    colorVar: 'var(--lab-terracotta)',
    explanation:
      'Megnyílnak a londoni Temple Church 32 és 16 lábas mély pedálsípjai és trombitaregiszterei. A levegőáram egyszerre jelképezi az oxigént és a kozmosz erejét!',
  },
];

export const RACHMANINOFF_BELL_SECTIONS: readonly RachmaninoffBellSectionDef[] =
  [
    {
      id: 'lento',
      label: 'A: Lento (Nagyharang és visszhang)',
      shortLabel: 'A · Lento (2 sor)',
      staffCount: 2,
      measureRange: '1-13. ütem',
      colorVar: 'var(--lab-teal)',
      explanation:
        'Három sötét, fortissimo basszushang (A - Gisz - Cisz) megkondítja a moszkvai nagyharangot. Utána váltott kézzel, pianissimóban suttognak vissza a felhang-visszhangok.',
    },
    {
      id: 'agitato',
      label: 'B: Agitato (4/4-es triolás vihar)',
      shortLabel: 'B · Agitato (2 sor)',
      staffCount: 2,
      measureRange: '14-44. ütem',
      colorVar: 'var(--lab-amber)',
      explanation:
        'Hirtelen felkavarodik a zene: 4/4-es, folyamatos nyolcadtriolás kromatikus hullámok gyorsulnak fel, míg egy zuhanó akkord-lavina be nem robbantja a csúcspontot!',
    },
    {
      id: 'reprise-4staff',
      label: "A': Négysoros sfff katedrális-repríz",
      shortLabel: "A' · Repríz (4 sor)",
      staffCount: 4,
      measureRange: '45-62. ütem',
      colorVar: 'var(--lab-terracotta)',
      explanation:
        'Rahmanyinovnak négy külön kottasorra van szüksége a sfff (sforzatissimo) erővel zúgó, kétkezes oktáv- és akkordtömbökhöz! A végén a harangzúgás távoli suttogásba hal el.',
    },
  ];

export const SPECTRUM_COSMOS_BRIDGES = {
  bolero: {
    workId: 'ravel-bolero',
    recordingId: 'ravel-bolero-altinoglu',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Ravel Boléróját (Altinoglu)!',
  },
  tristan: {
    workId: 'wagner-tristan',
    recordingId: 'wagner-tristan-barenboim',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Wagner Trisztánját (Barenboim)!',
  },
  prokofiev: {
    workId: 'prokofiev-romeo-juliet',
    recordingId: 'prokofiev-rj-gergiev',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Prokofjev Lovagok táncát (Gergiev)!',
  },
  zarathustraSunrise: {
    workId: 'strauss-zarathustra',
    recordingId: 'strauss-zarathustra-orozco',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Strauss Napkeltéjét (I. fejezet)!',
  },
  zarathustraBitonal: {
    workId: 'strauss-zarathustra',
    recordingId: 'strauss-zarathustra-orozco',
    seekSec: 1766,
    ctaLabel: 'Ugorj Strauss C/H bitonális zárására (IX. fejezet)!',
  },
  interstellar: {
    workId: 'zimmer-interstellar',
    recordingId: 'zimmer-interstellar-imperial',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Zimmer Interstellar-szvitjét!',
  },
  rachmaninoff: {
    workId: 'rachmaninoff-op3-2',
    recordingId: 'rachmaninoff-op3-2-gilels',
    seekSec: 0,
    ctaLabel: 'Hallgasd meg Rahmanyinov cisz-moll prelűdjét!',
  },
} as const satisfies Record<string, LabBridgeTarget>;

export const MYTH_CARDS: readonly MythCardDef[] = [
  {
    id: 'myth-repp-beethoven',
    sourceTag: 'Repp (1990) · Beethoven',
    mythTitle: 'Mítosz: „Egyetlen tökéletes tempó létezik Beethovenhez.”',
    mythStatement:
      'Sokan hiszik, hogy aki milliméterre követi a metronómszámot, annak az előadása biztosan a legjobb.',
    realityTitle: 'Valóság: A hallgatók négy teljesen külön szempontot figyelnek!',
    realityExplanation:
      'Bruno Repp (1990) kutatása kimutatta, hogy Beethoven VII. szimfóniájában a tempó csak az egyik tényező: az erő, az egyéniség és a mélység egyformán döntő a nagy karmestereknél.',
  },
  {
    id: 'myth-kovacs-bartok',
    sourceTag: 'Kovács (2013) · Bartók',
    mythTitle: 'Mítosz: „Bartók eleve kőbe véste az aranymetszést a celestával.”',
    mythStatement:
      'Gyakori legenda, hogy Bartók Sz. 106-os művében az ezüstös celesta belépése kezdettől matematikai képlet volt.',
    realityTitle: 'Valóság: A kézirat-nyomozás izgalmas fordulatot tárt fel!',
    realityExplanation:
      'Kovács Sándor (2013) kéziratkutatása szerint Bartók a celestát csak utólag, hangszerelés közben írta bele több helyre. Az arányok így is lenyűgözőek, de élő művészi füllel születtek!',
  },
  {
    id: 'myth-liszt-virtuoso',
    sourceTag: 'Walker (1989) & Merrick (2011) · Liszt',
    mythTitle: 'Mítosz: „Liszt zenéje csak villogó, felszínes zongoracirkusz.”',
    mythStatement:
      'Sokan csak a szélsebes futamokat és a „Lisztománia” koncerttermi rajongását ismerik róla.',
    realityTitle: 'Valóság: Liszt zseniális formaépítész volt!',
    realityExplanation:
      'A h-moll szonátában mindössze néhány apró dallammagból épített fel egy félórás, négytételes szimfóniával felérő egytételes építményt, amely utat nyitott a 20. század felé.',
  },
  {
    id: 'myth-haydn-timpani',
    sourceTag: 'Robbins Landon (1976) · Haydn',
    mythTitle:
      'Mítosz: „Haydn azért tette a hangos üstdobütést a 94. szimfóniába, hogy felébressze a horkoló közönséget.”',
    mythStatement:
      'Elterjedt anekdota, hogy a londoni urak vacsora után mindig elaludtak, ezért csapott le a dob.',
    realityTitle: 'Valóság: Haydn maga nevetve cáfolta ezt!',
    realityExplanation:
      'Igazából csak egy szellemes zenei tréfával akarta meglepni a londoni hallgatóságot, és tréfásan azt mondta: ettől majd felugranak a hölgyek!',
  },
  {
    id: 'myth-bach-parody',
    sourceTag: 'Wolff (2000) · Bach',
    mythTitle:
      'Mítosz: „Bach minden egyes karácsonyi tételt teljesen új dallamból írt meg 1734 telén.”',
    mythStatement:
      'Sokan úgy gondolják, hogy a Karácsonyi oratórium összes ünnepi kórusa és áriája teljesen nulláról született.',
    realityTitle: 'Valóság: Mesteri barokk zenei újrahasznosítás!',
    realityExplanation:
      'Bach mesterien újrahasznosította (paródia-eljárással átdolgozta) saját korábbi világi ünnepi kantátáit, és még ragyogóbb, trombitás karácsonyi mesterművet teremtett belőlük!',
  },
  {
    id: 'myth-vivaldi-form',
    sourceTag: 'Talbot (2000) · Vivaldi',
    mythTitle:
      'Mítosz: „Vivaldi A négy évszaka csak szabad hangfestészet, szigorú forma nélkül.”',
    mythStatement:
      'A madárdal és a vihar miatt sokan hiszik, hogy Vivaldi teljesen szabálytalanul improvizált a kottában.',
    realityTitle: 'Valóság: Kristálytiszta ritornell-építészet és kottába írt versek!',
    realityExplanation:
      'Mind a négy hegedűverseny szigorú barokk ritornell-formára (visszatérő zenekari refrén és szólóepizódok) épül, Vivaldi pedig saját olasz szonettjeinek sorait betűjelekkel rendelte az ütemekhez!',
  },
  {
    id: 'myth-vw-lark',
    sourceTag: 'Kennedy (1964) · Vaughan Williams',
    mythTitle:
      'Mítosz: „A felröppenő pacsirta egy régi angol népdalt játszik el hagyományos versenymű-formában.”',
    mythStatement:
      'Mivel annyira természetközeli és népdalszerű a dallama, sokan hiszik, hogy Vaughan Williams egy kész falusi dallamot dolgozott fel háromtételes hegedűversenyként.',
    realityTitle: 'Valóság: Saját dallam, modális-pentaton szabadság és egyetlen ív!',
    realityExplanation:
      'Vaughan Williams egyetlen konkrét népdalt sem idézett benne: saját angol népdalgyűjtéseinek modális-pentaton szelleméből alkotott eredeti, egytételes románcot, amelyet ütemvonal nélküli szólóhegedű-kadenciák fognak keretbe!',
  },
  {
    id: 'myth-mozart-ave-verum',
    sourceTag: 'Einstein (1945) · Mozart',
    mythTitle:
      'Mítosz: „A mindössze 46 ütemes Ave verum corpus egy félbemaradt, sietősen odavetett vázlat 1791-ből.”',
    mythStatement:
      'Rövidsége és halála évében való keletkezése miatt sokan összekeverik a befejezetlen Requiemmel.',
    realityTitle: 'Valóság: Teljes, tökéletes mestermű, amelyet Liszt Ferenc is átdolgozott!',
    realityExplanation:
      'Mozart 1791. június 17-én Badenben tudatosan, teljes és tökéletesen lezárt formában írta meg ezt a 46 ütemes motettát Anton Stoll barátja számára. Annyira megrendítő volt a harmóniai tisztasága, hogy 1862-ben Liszt Ferenc is feldolgozta!',
  },
  {
    id: 'myth-richter-recomposed',
    sourceTag: 'Fink (2005) & Talbot (2000) · Max Richter',
    mythTitle:
      'Mítosz: „Max Richter Recomposed ciklusa csak egy modern pop-remix vagy feldolgozás Vivaldi hangjaiból.”',
    mythStatement:
      'A cím miatt sokan azt várják, hogy egyszerűen elektronikus dobalap került az eredeti 1725-ös hegedűverseny alá.',
    realityTitle: 'Valóság: Radikális újrakomponálás Vivaldi hangjainak kb. 25%-ából!',
    realityExplanation:
      'Richter elhagyta Vivaldi partitúrájának nagyjából 75%-át, a megmaradt emblematikus motívumokból pedig posztminimalista hurkokkal, 7/8-os fáziseltolódásokkal és kamaravonós rétegekkel teljesen új művet komponált!',
  },
  {
    id: 'myth-stravinsky-riot',
    sourceTag: 'Taruskin (1996) · Stravinsky',
    mythTitle:
      'Mítosz: „Az 1913-as Tavaszi áldozat botránya csak azért tört ki, mert a közönség gyűlölte a hangos disszonanciát.”',
    mythStatement:
      'Gyakori legenda, hogy a párizsi nézők pusztán a szokatlan, nyers akkordok miatt fütyülték ki Stravinsky balettjét.',
    realityTitle:
      'Valóság: Nizsinszkij koreográfiája és a ritmusbomba kettészakította a nézőteret!',
    realityExplanation:
      'Vaszlav Nizsinszkij befelé fordított lábfejű, súlyosan topogó tánca és a Tavaszi jóslatok kiszámíthatatlan akcentusú kettős akkordja egyszerre váltott ki rajongó ujjongást az avantgárd híveiből és hangos tiltakozást a hagyományos balettet váró nézőkből!',
  },
  {
    id: 'myth-ravel-pictures',
    sourceTag: 'Russ (1992) · Muszorgszkij - Ravel',
    mythTitle:
      'Mítosz: „Az Egy kiállítás képei eredetileg is hatalmas szimfonikus zenekarra készült.”',
    mythStatement:
      'A ragyogó szólótrombita, az altszaxofon és a kijevi csőharangok miatt sokan hiszik, hogy Muszorgszkij nagyzenekari partitúrának írta a ciklust.',
    realityTitle:
      'Valóság: Muszorgszkij szólózongorára írta, Ravel hangszerelte 48 évvel később!',
    realityExplanation:
      'Muszorgszkij 1874-ben, elhunyt barátja, Viktor Hartmann emlékére szólózongorára komponálta a tíz festményt és a Promenádokat. Maurice Ravel 48 évvel később, 1922-ben öltöztette szimfonikus zenekari ruhába, amely világhírűvé tette a művet!',
  },
  {
    id: 'myth-telemann-valves',
    sourceTag: 'Zohn (2008) · Telemann',
    mythTitle:
      'Mítosz: „A barokk trombitaversenyeket már modern, nyomógombos szelepekkel játszották.”',
    mythStatement:
      'Mivel Telemann D-dúr trombitaversenyében szélsebes skálák és teljes dallamok szólnak, sokan úgy sejtik, hogy a korabeli trombitán is voltak billentyűs szelepek.',
    realityTitle:
      'Valóság: Egyetlen szelep sem volt rajta, a varázslat a Clarino-felhangsorban rejlett!',
    realityExplanation:
      'Telemann idejében a natúrtrombitán egyáltalán nem voltak szelepek! A szólista kizárólag az ajka és a levegő finom feszítésével kapaszkodott fel a természetes felhangsor 8-16. hangja közé (Clarino-regiszter), ahol a hangok már sűrűn egymás mellett sorakoznak.',
  },
  {
    id: 'myth-ravel-bolero-organ',
    sourceTag: 'Gurminder Kaur Bhogal (2020) · Stephen McAdams (2022)',
    mythTitle:
      'Mítosz: „A Boléro közepén egy valódi templomi orgona szólal meg, vagy Ravel csak egyre hangosabban játszatja ugyanazt.”',
    mythStatement:
      'Sokan úgy hallják a 8. próbajel (149. ütem) szakaszát, mintha orgonasíp lépne be, mások pedig puszta hangerő-fokozásnak hiszik a művet.',
    realityTitle:
      'Valóság: Akusztikai orgona-fúzió négy hangszerből és precíz „zenekari szövet”!',
    realityExplanation:
      'Ravel egyáltalán nem írt orgonát a Boléróba! A 8. próbajelnél (149. ütem, a 9. dallamállítás) a kürt (1. felhang) mellé a cseleszta (2. és 4. felhang) és két pikoló (3. és 5. felhang) lép be párhuzamosan, így a füled mesterséges orgonasíppá olvasztja össze őket.',
  },
  {
    id: 'myth-wagner-strauss-ending',
    sourceTag: 'John Rothgeb (1995) · Bianca Teodora Băilă (2024)',
    mythTitle:
      'Mítosz: „Minden romantikus mű végén egyetlen tiszta, megnyugtató záróakkord adja meg a választ.”',
    mythStatement:
      'Gyakori elképzelés, hogy a 19. századi nagyzenekari és operai művek végül mindig hagyományos, vitathatatlan hármashangzatban nyugszanak meg.',
    realityTitle:
      'Valóság: Wagner órákig halogatja a feloldást, Strauss pedig nyitott kérdőjellel zár!',
    realityExplanation:
      'Wagner a Trisztán-akkord feszültségét álzárlatokkal csak a legutolsó H-dúr ütemekben engedi el. Richard Strauss még tovább ment: a Zarathustra végén fent éteri H-dúr, lent pedig három sötét, pengetett C-hang marad feloldatlan bitonális rejtélyben!',
  },
  {
    id: 'myth-rachmaninoff-1919-tempo',
    sourceTag: 'Blair Johnston (2014) · 1919 Ampico rekonstrukció',
    mythTitle:
      'Mítosz: „Rahmanyinov cisz-moll prelűdjét csak lomhán, túlzott szentimentalizmussal szabad eljátszani.”',
    mythStatement:
      'A sötét harangütések miatt sokan azt hiszik, maga a szerző is végtelenül elnyújtott tempóban zongorázta leghíresebb darabját.',
    realityTitle:
      'Valóság: Az 1919-es szerzői felvétel meglepően feszes, acélos és célratörő!',
    realityExplanation:
      'Rahmanyinov 1919-es Ampico gépzongora-tekercsének Bösendorfer-rekonstrukcióján mindössze 3 perc 46 másodperc alatt, rendkívüli ritmikai fegyelemmel és kristálytiszta rubatóval vezeti végig a drámát a négysoros sfff csúcspontig.',
  },
];

export const LAB_MYTH_CARDS = MYTH_CARDS;

export const LAB_QUIZ_QUESTIONS: readonly LabQuizQuestion[] = [
  {
    id: 'q-bach-ostinato',
    prompt:
      '1. Mi az ostinato basszus szerepe Bach c-moll passacagliájában?',
    options: [
      {
        id: 'a',
        label: 'Egy 8 ütemes, sziklaszilárd alaptéma, amely újra és újra visszatér.',
        isCorrect: true,
        feedback:
          'Telitalálat! Az ostinato olyan, mint egy katedrális kőalapja: mindig ugyanarra a 8 ütemes basszusra épülnek rá az egyre gazdagabb szólamok.',
      },
      {
        id: 'b',
        label: 'Egyetlen rövid dobszóló a darab legvégén.',
        isCorrect: false,
        feedback:
          'Jó próbálkozás, de az orgonán nincs dob: az ostinato egy 8 ütemes, mély pedálbasszus-dallam, amely végig tartja az egész darabot.',
      },
      {
        id: 'c',
        label: 'Egy olyan rész, ahol az orgonista teljesen elnémítja a mély hangokat.',
        isCorrect: false,
        feedback:
          'Pont fordítva történik: az ostinato a mély basszusban indul, és az adja a biztos támaszt a felső szólamok játékához.',
      },
    ],
  },
  {
    id: 'q-mahler-tempo',
    prompt:
      '2. Mi változik meg drámaian Mahler V. szimfóniájának Adagietto tételében, ha 9:33 helyett 12-14 percig játsszák?',
    options: [
      {
        id: 'a',
        label: 'A kottában lévő hangjegyek teljesen kicserélődnek.',
        isCorrect: false,
        feedback:
          'A kotta hangjegyei pontosan ugyanazok maradnak! A különbséget egyedül a karmester tempóválasztása adja.',
      },
      {
        id: 'b',
        label: 'Az áramló szerelmi vallomásból lassú, meditatív rekviem-hangulat lesz.',
        isCorrect: true,
        feedback:
          'Pontosan így van! Ugyanaz a 103 ütem gyorsabban (Rattle 9:33) intim szerelmi vallomás, lassabban pedig tágas, fájdalmas búcsúdal.',
      },
      {
        id: 'c',
        label: 'A vonósok helyett trombiták és dobok veszik át a dallamot.',
        isCorrect: false,
        feedback:
          'Az Adagiettóban végig csak vonósok és hárfa szólnak. A tempó az, amely gyökeresen átformálja a tétel hangulatát.',
      },
    ],
  },
  {
    id: 'q-brahms-hemiola',
    prompt:
      '3. Hogyan tréfálja meg a füledet Brahms egy 6 ütéses hemiola ritmussal?',
    options: [
      {
        id: 'a',
        label: 'Két hármas (3+3) helyett három kettes (2+2+2) hangsúlyt játszik ugyanannyi idő alatt.',
        isCorrect: true,
        feedback:
          'Szuper fül! A 6 ütés hossza nem változik, csak a hangsúlyok csoportosítása billen át 3+3-ról 2+2+2-re, amitől megdől a táncos lüktetés.',
      },
      {
        id: 'b',
        label: 'Hirtelen fél percre teljesen leállítja a zenekart.',
        isCorrect: false,
        feedback:
          'A hemiola közben nem áll meg a zene: a 6 ütés egyenletesen pörög tovább, csak 3+3 helyett 2+2+2 hangsúllyal.',
      },
      {
        id: 'c',
        label: 'Minden hangszer csak egyetlen hangot játszik egyszerre.',
        isCorrect: false,
        feedback:
          'A hemiola ritmikai játék, nem hangmagasság-kérdés: a hangsúlyok áthelyezésével kelt izgalmas keresztritmust.',
      },
    ],
  },
  {
    id: 'q-liszt-transform',
    prompt:
      '4. Mit jelent a „tematikus transzformáció” Liszt h-moll zongoraszonátájában?',
    options: [
      {
        id: 'a',
        label: 'A zongorista játék közben másik hangszerre ül át.',
        isCorrect: false,
        feedback:
          'Végig egyetlen zongora szól! A „transzformáció” magával a dallammaggal történik.',
      },
      {
        id: 'b',
        label: 'Ugyanaz a pár hangos motívum viharos, lírai vagy diadalmas karaktert ölt magára.',
        isCorrect: true,
        feedback:
          'Igazi Téma-mágus válasz! Liszt úgy öltözteti át ugyanazt az 5 hangos magot, mint egy színész különböző jelmezekben.',
      },
      {
        id: 'c',
        label: 'Minden egyes percben teljesen új, egymáshoz nem kapcsolódó dallam jön.',
        isCorrect: false,
        feedback:
          'Liszt zsenialitása pont a takarékosság: pár közös motivikus magból születik meg az egész félórás szonáta.',
      },
    ],
  },
  {
    id: 'q-bartok-stage',
    prompt:
      '5. Miért ültette Bartók két külön vonóskarba (balra és jobbra) a zenészeket a Sz. 106-ban?',
    options: [
      {
        id: 'a',
        label: 'Hogy a két oldal sztereó párbeszédet vívjon, középen az ütőkkel és a celestával.',
        isCorrect: true,
        feedback:
          'Ragyogó! Bartók térbeli hangszínházat tervezett: balról és jobbról felelgetnek a vonósok, középről pedig ezüstösen cseng át a celesta.',
      },
      {
        id: 'b',
        label: 'Mert a bázeli színpad közepén egy nagy oszlop állt.',
        isCorrect: false,
        feedback:
          'Ez egy nagyon szellemes tipp, de Bartók tudatos kottarajzzal kérte a szimmetrikus felállást, hogy térbeli visszhangot hallj.',
      },
      {
        id: 'c',
        label: 'Hogy a két vonóskar soha ne hallja egymást.',
        isCorrect: false,
        feedback:
          'Épp ellenkezőleg: a két vonóskar folyamatosan felelget egymásnak, mint két kórus egy katedrális két oldalán.',
      },
    ],
  },
  {
    id: 'q-haydn-vivaldi-stage',
    prompt:
      '6. Hogyan okoz meglepetést Haydn 94. szimfóniája, és hogyan fest időjárást Vivaldi A négy évszaka?',
    options: [
      {
        id: 'a',
        label:
          'A karmester mikrofonba meséli el a történetet, miközben a zenekar végig azonos hangerőn játszik.',
        isCorrect: false,
        feedback:
          'A klasszikus és barokk zenekar beszéd nélkül mesél! Haydn váratlan fortissimo üstdobütéssel, Vivaldi pedig zenei hangfestéssel (trillákkal, tremolóval, staccatóval) kelti életre a képeket.',
      },
      {
        id: 'b',
        label:
          'Haydn a halk dallam végén váratlan ff üstdobütéssel lep meg, Vivaldi pedig trillákkal, tremolóval és staccatóval fest természeti képeket.',
        isCorrect: true,
        feedback:
          'Igazi Színpad és Ünnep Mestere vagy! Haydn a dinamika (p -> ff) erejével tréfál, Vivaldi pedig a hegedű játékmódjaival varázsol madárdalt, nyári vihart és téli fagyot.',
      },
      {
        id: 'c',
        label:
          'Mindkét műben csak dobfelszerelés és elektromos hangszerek szólalnak meg.',
        isCorrect: false,
        feedback:
          'Még 18. századi akusztikus hangszereket hallasz! Haydn üstdobja és klasszikus zenekara, valamint Vivaldi szólóhegedűje és barokk vonóskara önmagában képes erre a varázslatra.',
      },
    ],
  },
  {
    id: 'q-vw-lark-flight',
    prompt:
      '7. Hogyan kelti a magasba szálló madár érzetét Vaughan Williams A felröppenő pacsirta (The Lark Ascending) nyitányában?',
    options: [
      {
        id: 'a',
        label:
          'Harsány rézfúvós fanfárral és katonai pergődobbal indítja a versenyművet.',
        isCorrect: false,
        feedback:
          'A pacsirta épp a csendből száll fel! Vaughan Williams minden harsányságot elkerül, és egyetlen magányos hegedűt enged szárnyra.',
      },
      {
        id: 'b',
        label:
          'Ütemvonal és kíséret nélküli, pentaton-modális szólóhegedű-kadenciával, amely szabadon emelkedik a magasba.',
        isCorrect: true,
        feedback:
          'Gyönyörű megfigyelés! Az ütemvonal nélküli (senza misura) pentaton és e-dór kadencia súlytalan szabadsága adja meg a magasba csavarodó madár varázsát.',
      },
      {
        id: 'c',
        label:
          'Valódi madárhang-felvételt játszik be magnóról a zenekar mögött.',
        isCorrect: false,
        feedback:
          'Nincs benne magnófelvétel: 1914-ben pusztán a szólóhegedű és az angol népdalokból ihletett modális skálák teremtik meg ezt a természeti képet!',
      },
    ],
  },
  {
    id: 'q-mozart-ave-verum',
    prompt:
      '8. Mi teszi olyan megrendítővé Mozart mindössze 46 ütemes Ave verum corpus, K. 618 motettájának középső szakaszát?',
    options: [
      {
        id: 'a',
        label:
          'A halk sotto voce áhítatból váratlan, mély kromatikus és enharmonikus moduláció sötétíti el az akkordokat, mielőtt imitatív polifónia visszahozná a D-dúr békét.',
        isCorrect: true,
        feedback:
          'Tökéletes fül! A „Cuius latus perforatum” szakasznál Mozart csupán néhány finom kromatikus-enharmonikus fordulattal megrendítő mélységet nyit meg, majd az „Esto nobis” kánonszerű szólamai újra fénybe emelik.',
      },
      {
        id: 'b',
        label:
          'A kórus hirtelen abbahagyja az éneklést, és tízperces zongoraszóló következik.',
        isCorrect: false,
        feedback:
          'A mű egészében alig három perc, és végig a vegyeskar, a vonósok és az orgona meghitt, összefüggő egységére épül.',
      },
      {
        id: 'c',
        label:
          'Minden énekes végig fortissimóban, egyetlen D-dúr akkordot ismételget.',
        isCorrect: false,
        feedback:
          'Épp ellenkezőleg: Mozart végig halk, suttogó sotto voce hangot ír elő, és a nyugodt D-dúrból merész harmóniai kitérővel teszi felejthetetlenné a 46 ütemet.',
      },
    ],
  },
  {
    id: 'q-richter-recomposed',
    prompt:
      '9. Hogyan viszonyul Max Richter 2012-es Recomposed ciklusa Vivaldi 1725-ös A négy évszak partitúrájához?',
    options: [
      {
        id: 'a',
        label:
          'Hangról hangra ugyanazt a kottát játssza el, csak gyorsabb tempóban.',
        isCorrect: false,
        feedback:
          'Ha összeveted a két művet a Szalonban, rögtön hallani fogod, hogy Richter merészen átformálta a szerkezetet és a ritmust is!',
      },
      {
        id: 'b',
        label:
          'Semmilyen dallamot nem vesz át Vivalditól, csak a címe azonos.',
        isCorrect: false,
        feedback:
          'Nagyon is felismerhetők Vivaldi leghíresebb motívumai (a Tavasz madárdala, a Nyár zivatara, a Tél esőcseppjei), csak teljesen új posztminimalista szerkezetbe építve.',
      },
      {
        id: 'c',
        label:
          'Vivaldi hangjainak kb. 25%-át tartja meg, és posztminimalista hurkokkal, fáziseltolódással és kortárs hangszínekkel újrakomponálja őket.',
        isCorrect: true,
        feedback:
          'Zseniális! Richter radikálisan újragondolta a barokk kottát: a megmaradt ikonikus Vivaldi-magokból aszimmetrikus ritmushurkokkal és modern vonóshullámokkal önálló 21. századi művet épített.',
      },
    ],
  },
  {
    id: 'q-stravinsky-polychord',
    prompt:
      '10. Mi teszi olyan feszültté és robbanékonnyá Stravinsky Tavaszi jóslatok akkordját?',
    options: [
      {
        id: 'a',
        label:
          'Csak egyetlen halk, lágyan kitartott C-dúr hármashangzat szól végig szabályos négynegyedben.',
        isCorrect: false,
        feedback:
          'Pont a szabályos, tiszta egyakkordos hangzás az, amit Stravinsky szétzúzott! A feszültséget két ütköző akkord és a váratlan hangsúlyok adják.',
      },
      {
        id: 'b',
        label:
          'Két különböző akkordot (E/Fesz-dúr és Esz7) rak egymásra, miközben kiszámíthatatlan akcentusok bontják meg a lüktetést.',
        isCorrect: true,
        feedback:
          'Bámulatos ritmusérzék! A politonális kettős akkord súrlódása és a szabálytalanul becsapó kürt-akcentusok együtt teremtették meg 1913 leghíresebb zenei robbanását!',
      },
      {
        id: 'c',
        label:
          'A vonósok végig szünetet tartanak, és csak egyetlen magányos fuvola játszik benne.',
        isCorrect: false,
        feedback:
          'A szólófagott az előző Bevezetésben hallható, itt viszont az egész vonóskar kalapálja az egyenletes nyolcadokat a két egymásra rakott akkorddal!',
      },
    ],
  },
  {
    id: 'q-telemann-clarino',
    prompt:
      '11. Hogyan tudott teljes dallamot játszani a barokk trombita szelepek nélkül Telemann versenyművében?',
    options: [
      {
        id: 'a',
        label:
          'A természetes felhangsor magas Clarino-regiszterében (8-16. felhang), ahol a hangok már közvetlenül egymás mellett sorakoznak.',
        isCorrect: true,
        feedback:
          'Tökéletes fizikai és zenei találat! Míg alul nagyok az ugrások a fanfár-felhangok között, fenn a Clarino-zónában szelepek nélkül is ragyogó dallamokat és skálákat tudott formálni a trombitás!',
      },
      {
        id: 'b',
        label:
          'A zenész minden hang előtt gyorsan kicserélte a trombita csövét egy másik hangszerre.',
        isCorrect: false,
        feedback:
          'Gyors tizenhatod-futam közben erre egyáltalán nem lett volna idő! A megoldást a cső fizikája, a magas Clarino-felhangsor adta.',
      },
      {
        id: 'c',
        label:
          'Telemann egyáltalán nem írt dallamot a trombitának, csak egyetlen mély búgó hangot.',
        isCorrect: false,
        feedback:
          'Hallgasd csak meg a II. Allegro szárnyalását: Telemann káprázatos, skálázó szólódallamokat írt a barokk natúrtrombita magas regiszterébe!',
      },
    ],
  },
  {
    id: 'q-kodaly-cimbalom',
    prompt:
      '12. Melyik jellegzetes, verőkkel megszólaltatott magyar hangszert emelte be Kodály Zoltán a nagyzenekarba a Háry János-szvitben?',
    options: [
      {
        id: 'a',
        label: 'A nagy templomi sípos orgonát.',
        isCorrect: false,
        feedback:
          'Az orgona Bach katedrálisának a királya! Kodály a Háry Jánosban egy csillogó, verőkkel megszólaltatott magyar húros hangszert tett világhírűvé.',
      },
      {
        id: 'b',
        label: 'A klasszikus gitárt.',
        isCorrect: false,
        feedback:
          'Közel jársz annyiban, hogy húros hangszer, de nem pengetik ujjal: két kézben tartott verőkkel ütik meg a húrjait a nagyzenekar élén!',
      },
      {
        id: 'c',
        label: 'A magyar koncertcimbalmot.',
        isCorrect: true,
        feedback:
          'Igazi Mesterlabor-válasz! Kodály Zoltán a III. tétel Tisza-parti népdalában és az V. tétel tüzes verbunkos Intermezzójában is főszerephez juttatta a csillogó magyar koncertcimbalmot!',
      },
    ],
  },
  {
    id: 'q-ravel-bolero-harmonics',
    prompt:
      '13. Mely hangszerekből „épít” Ravel mesterséges orgonasípot a Boléro 8. próbajelénél (149. ütem)?',
    options: [
      {
        id: 'a',
        label: 'Egyetlen hatalmas katedrálisorgonát és két tubát szólaltat meg együtt.',
        isCorrect: false,
        feedback:
          'A Boléro partitúrájában nincs orgona! Ravel négy különálló zenekari hangszer természetes felhangjaiból keverte ki ezt a hangszínt.',
      },
      {
        id: 'b',
        label:
          'Kürt (alaphang), cseleszta (2. és 4. felhang) és két pikoló (3. és 5. felhang) párhuzamos spektrális fúziójából.',
        isCorrect: true,
        feedback:
          'Bravó, igazi Spektrummester vagy! Ravel pontosan az orgonasíp felhangsorát utánozta le kürttel, cselesztával és két magas pikolóval!',
      },
      {
        id: 'c',
        label:
          'Csak pergődobból és pizzicato nagybőgőkből, dallamhangszer nélkül.',
        isCorrect: false,
        feedback:
          'A pergődob adja a hipnotikus ritmust, de a 8. próbajel (149. ütem) orgona-trükkjét a kürt, a cseleszta és a két pikoló közös felhangjai teremtik meg!',
      },
    ],
  },
  {
    id: 'q-strauss-zarathustra-bitonality',
    prompt:
      '14. Miért olyan rejtélyes Richard Strauss Imígyen szóla Zarathustra című művének legvége (IX. fejezet)?',
    options: [
      {
        id: 'a',
        label:
          'Mert két félhangra feszülő hangnemben marad nyitva: fent éteri H-dúr (emberi szellem), lent pedig sötét, pengetett C-hangok (természet).',
        isCorrect: true,
        feedback:
          'Tökéletes hallás! Strauss nem ad olcsó lezárást: a természet (C) és az emberi szellem (H-dúr) feloldatlan bitonális kérdőjelként lebeg tovább!',
      },
      {
        id: 'b',
        label:
          'Mert pontosan ugyanazzal a harsány C-dúr trombitafanfárral zárul, mint amellyel a Napfelkelte indult.',
        isCorrect: false,
        feedback:
          'A zárófejezet épp ellenkezőleg elcsendesedik: tizenkét éjféli harangütés után fent H-dúr ragyog, lent pedig három halk, pengetett C-hang felel.',
      },
      {
        id: 'c',
        label:
          'Mert a zenekar közepén hirtelen megszólal egy bécsi keringő teljes hangerővel.',
        isCorrect: false,
        feedback:
          'A ragyogó bécsi keringő a VIII. fejezetben (A táncdal) hallható! A IX. fejezet végén a C-dúr és a H-dúr feszül egymásnak suttogva.',
      },
    ],
  },
  {
    id: 'q-zimmer-interstellar-organ',
    prompt:
      '15. Mi adja Hans Zimmer Interstellar-szvitjének különleges, időtlen és lebegő hangzásvilágát?',
    options: [
      {
        id: 'a',
        label:
          'Hagyományos wagneri rézfúvós csataindulók és szigorú klasszikus V-I zárlatok sora.',
        isCorrect: false,
        feedback:
          'Zimmer tudatosan elkerülte a harsány űrcsata-fanfárokat és a hagyományos V-I zárlatokat, hogy súlytalan kozmikus lebegést teremtsen.',
      },
      {
        id: 'b',
        label:
          'Kizárólag elektronikus dobgép, akusztikus hangszerek nélkül.',
        isCorrect: false,
        feedback:
          'Épp ellenkezőleg: a partitúra szíve egy igazi, évszázados akusztikus templomi sípos orgona és nagy vonószenekar!',
      },
      {
        id: 'c',
        label:
          'A londoni Temple Church nagyorgonája és a zárlatkerülő, fokozatosan rétegzett (additív) minimalista ostinato.',
        isCorrect: true,
        feedback:
          'Kozmikus telitalálat! A Temple Church 1926-os nagyorgonája és az egyre sűrűsödő, zárlatkerülő minimalista akkordkörök kötik össze Bach világát a 21. századi űrfilmmel!',
      },
    ],
  },
];
