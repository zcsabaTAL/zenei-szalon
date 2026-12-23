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
  | 'stage-festive-palette';

export type LabBadgeId =
  | 'badge-foundations'
  | 'fuga-epitesz'
  | 'ido-karmester'
  | 'tema-magus'
  | 'tukor-kutato'
  | 'badge-stage-festive';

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
];

export const LAB_QUICK_JUMPS = [
  { id: 'lab-module-foundations', label: '0. Alapok' },
  { id: 'lab-module-bach', label: '1. Bach' },
  { id: 'lab-module-rhythm', label: '2. Tempó' },
  { id: 'lab-module-melody', label: '3. Liszt' },
  { id: 'lab-module-bartok', label: '4. Bartók' },
  { id: 'lab-module-stage', label: '5. Ünnep & Színpad' },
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
];
