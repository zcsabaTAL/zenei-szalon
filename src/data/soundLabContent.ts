export type LabExperimentId =
  | 'bach-layers'
  | 'bach-stretto'
  | 'mahler-tempo'
  | 'brahms-hemiola'
  | 'liszt-transform'
  | 'modal-piano'
  | 'bartok-arch'
  | 'bartok-xray';

export type LabBadgeId =
  | 'fuga-epitesz'
  | 'ido-karmester'
  | 'tema-magus'
  | 'tukor-kutato';

export interface LabBadgeDef {
  readonly id: LabBadgeId;
  readonly label: string;
  readonly moduleAnchor: string;
  readonly requiredExperiments: readonly [LabExperimentId, LabExperimentId];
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
  'bach-layers',
  'bach-stretto',
  'mahler-tempo',
  'brahms-hemiola',
  'liszt-transform',
  'modal-piano',
  'bartok-arch',
  'bartok-xray',
];

export const LAB_BADGES: readonly LabBadgeDef[] = [
  {
    id: 'fuga-epitesz',
    label: 'Fúga-építész',
    moduleAnchor: 'lab-module-bach',
    requiredExperiments: ['bach-layers', 'bach-stretto'],
  },
  {
    id: 'ido-karmester',
    label: 'Idő-karmester',
    moduleAnchor: 'lab-module-rhythm',
    requiredExperiments: ['mahler-tempo', 'brahms-hemiola'],
  },
  {
    id: 'tema-magus',
    label: 'Téma-mágus',
    moduleAnchor: 'lab-module-melody',
    requiredExperiments: ['liszt-transform', 'modal-piano'],
  },
  {
    id: 'tukor-kutato',
    label: 'Tükör-kutató',
    moduleAnchor: 'lab-module-bartok',
    requiredExperiments: ['bartok-arch', 'bartok-xray'],
  },
];

export const LAB_QUICK_JUMPS = [
  { id: 'lab-module-bach', label: '1. Bach' },
  { id: 'lab-module-rhythm', label: '2. Tempó' },
  { id: 'lab-module-melody', label: '3. Liszt' },
  { id: 'lab-module-bartok', label: '4. Bartók' },
  { id: 'lab-myths', label: 'Mítoszok' },
  { id: 'lab-quiz', label: 'Kvíz' },
] as const;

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
];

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
];
