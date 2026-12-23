export interface RelatedVideoItem {
  readonly id: string;
  readonly youtubeVideoId: string;
  readonly title: string;
  readonly channel: string;
  readonly durationLabel: string;
  readonly categoryBadge: string;
  readonly description: string;
  readonly laymanHint: string;
  readonly relatedComposerIds: readonly string[];
  readonly relatedWorkIds: readonly string[];
  readonly relatedConceptIds: readonly string[];
}

export const RELATED_VIDEOS: readonly RelatedVideoItem[] = [
  {
    id: 'vid-liszt-eszmelet',
    youtubeVideoId: 'L224-qCnjH0',
    title: 'Tilos a Tánc & Sziget Ági: Eszmélet (Liszt 200)',
    channel: 'zeneonpalyazat',
    durationLabel: '02:46',
    categoryBadge: 'Kortárs Liszt-feldolgozás',
    description:
      'Liszt Ferenc 200. születési évfordulójára készült kortárs magyar zenei feldolgozás és videó.',
    laymanHint:
      'Nézd meg, hogyan inspirálta Liszt Ferenc szellemisége a mai magyar alternatív zenészeket a 200. születési évforduló alkalmából.',
    relatedComposerIds: ['liszt'],
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: [
      'node-double-function-sonata',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'vid-kodaly-opera-cafe',
    youtubeVideoId: '62b16452CjA',
    title: 'Opera Café 336: Kodály Zoltán',
    channel: 'Opera Café archív',
    durationLabel: '25:56',
    categoryBadge: 'Archív portréműsor',
    description:
      'A Magyar Állami Operaház heti magazinműsorának Kodály Zoltán életművét és örökségét bemutató, közel félórás portréadása.',
    laymanHint:
      'Ha egyetlen magyar műsorban szeretnéd átlátni, mit adott Kodály Zoltán a magyar zenének és az operaszínpadnak, ezzel érdemes kezdened.',
    relatedComposerIds: ['kodaly'],
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'vid-kodaly-about-bartok',
    youtubeVideoId: 'PbJj7jRLUjk',
    title: 'Kodály Zoltán beszél Bartók Béláról (1980, Hungaroton)',
    channel: 'Zoltán Kodály - Topic',
    durationLabel: '08:39',
    categoryBadge: 'Archív hangfelvétel',
    description:
      'Felbecsülhetetlen értékű történelmi dokumentum az 1980-as „Így láttuk Bartókot” Hungaroton-kiadványból: Kodály Zoltán saját hangján emlékezik alkotótársára és barátjára, Bartók Bélára.',
    laymanHint:
      'Ritka történelmi élmény: itt magát Kodály Zoltánt hallhatod saját hangján mesélni barátjáról és alkotótársáról, Bartók Béláról.',
    relatedComposerIds: ['kodaly', 'bartok'],
    relatedWorkIds: ['kodaly-galanta', 'bartok-sz106'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-axis-system-chromatic-diatonic',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'vid-kodaly-interview-en',
    youtubeVideoId: 'dow-m3BuuNk',
    title: 'Interview with Zoltán Kodály (angol archív interjú)',
    channel: 'mrfrederickmusic',
    durationLabel: '30:05',
    categoryBadge: 'Archív interjú (EN)',
    description:
      'Félórás, eredeti angol nyelvű archív interjú, amelyben maga Kodály Zoltán beszél a zenei nevelés szerepéről, a népdalkincsről és a zenepedagógiáról.',
    laymanHint:
      'Eredeti angol nyelvű beszélgetés: hallgasd meg, milyen nyugodt, közérthető szavakkal magyarázza el Kodály, miért minden emberé a zene.',
    relatedComposerIds: ['kodaly'],
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'vid-kodaly-mindenkie',
    youtubeVideoId: '9VuZl8hW0I8',
    title: 'Kodály Mindenkié (Zeneakadémia dokumentumfilm)',
    channel: 'Liszt Academy Budapest',
    durationLabel: '1:24:52',
    categoryBadge: 'Dokumentumfilm',
    description:
      'A budapesti Zeneakadémia egész estés dokumentumfilmje a Kodály-koncepció világméretű hatásáról és nemzetközi zenepedagógiai sikereiről.',
    laymanHint:
      'Egész estés dokumentumfilm arról, hogyan hódította meg a magyar ének-zenei nevelés módszere a világ kórusait és iskoláit.',
    relatedComposerIds: ['kodaly'],
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'vid-remenyhez-verbunkos',
    youtubeVideoId: 'Fu1Qko4tl7c',
    title: 'Reményhez+ (Csokonai kortárs verbunkos újragondolás)',
    channel: 'Zixus',
    durationLabel: '04:06',
    categoryBadge: 'Kortárs verbunkos',
    description:
      'Csokonai Vitéz Mihály 1803-as költeményének kortárs alternatív hip-hop és pontozott verbunkos feldolgozása (96 BPM, 2/4, c-moll és C-dúr váltásokkal), amely megmutatja, hogyan él tovább a Galántai táncokból ismert verbunkos ritmikai nyelv a 21. században.',
    laymanHint:
      'Hallgasd meg ezt a négyperces kortárs kísérletet, és rögtön ráismersz ugyanarra a pontozott, lüktető verbunkos ritmusra, amelyet Kodály a Galántai táncokban is feldolgozott.',
    relatedComposerIds: ['kodaly'],
    relatedWorkIds: ['kodaly-galanta'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'vid-bartok-opera-cafe',
    youtubeVideoId: 'H_dyUwHTfog',
    title: 'Bartók Béla (Opera Café portré)',
    channel: 'Opera Café archív',
    durationLabel: '05:49',
    categoryBadge: 'Portréfilm',
    description:
      'Rövid, átfogó portré Bartók Béla gyermekkoráról, népzenekutatásáról és 20. századi színpadi művészetéről.',
    laymanHint:
      'Kevesebb mint hat percben összefoglalja, hogyan formálta a gyűjtőutak népzenéje Bartók Béla összetéveszthetetlen modern hangját.',
    relatedComposerIds: ['bartok'],
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-axis-system-chromatic-diatonic',
      'node-basel-1936-night-music',
    ],
  },
  {
    id: 'vid-bartok-elete',
    youtubeVideoId: 'JLNSEckOFFE',
    title: 'Bartók Béla élete (Opera Café)',
    channel: 'Opera Café archív',
    durationLabel: '04:03',
    categoryBadge: 'Életrajzi kisfilm',
    description:
      'Bartók Béla zeneszerzői, zongoraművészi és népzenekutatói pályájának tömör bemutatása a magyar népdal és a modern európai irányzatok találkozásáról.',
    laymanHint:
      'Gyors, látványos négyperces bevezető Bartók életútjához, mielőtt elindítod a Zene húros hangszerekre, ütőkre és celestára című művét.',
    relatedComposerIds: ['bartok'],
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-axis-system-chromatic-diatonic',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'vid-balett-tortenete-hu',
    youtubeVideoId: 'pOzAqzrJF5c',
    title: 'A balett története Magyarországon',
    channel: 'Opera Café archív',
    durationLabel: '02:57',
    categoryBadge: 'Magyar balett-történet',
    description:
      'Az Opera Café kisfilmje a Magyar Nemzeti Balett történetéről, hagyományairól és nemzetközi rangjáról, amelynek repertoárjában Csajkovszkij karácsonyi balettjei is kiemelt helyet foglalnak el.',
    laymanHint:
      'Három percben megmutatja, hogyan vált Budapesten is ünnepi hagyománnyá a klasszikus balett, köztük Csajkovszkij A diótörője.',
    relatedComposerIds: ['tchaikovsky'],
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'vid-hattyuk-tava',
    youtubeVideoId: 'FB1v00hMgYs',
    title: 'A Hattyúk tava története',
    channel: 'Opera Café archív',
    durationLabel: '01:31',
    categoryBadge: 'Balett-történet',
    description:
      'Rövid háttérfilm Csajkovszkij másik világhírű balettjéről, annak zenei és koreográfiai születéséről, kiváló kiegészítőként A diótörő-szvit mellé.',
    laymanHint:
      'Másfél perces kedvcsináló Csajkovszkij szimfonikus balettvilágához, amely segít megérteni A diótörő hangszerelési varázsát is.',
    relatedComposerIds: ['tchaikovsky'],
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'vid-becsi-klasszika',
    youtubeVideoId: 'Bk6qthLVs5k',
    title: 'Aranykor: Bécsi klasszika (OPERA-Zenekar, Káli Gábor)',
    channel: 'Opera Café archív',
    durationLabel: '05:10',
    categoryBadge: 'Koncertmagazin',
    description:
      'A Magyar Állami Operaház Zenekarának és Káli Gábor karmesternek a bécsi klasszika hármasát (Mozart Don Giovanni-nyitány, Haydn Esz-dúr trombitaverseny és Beethoven VII. szimfóniája) ünneplő koncertriportja.',
    laymanHint:
      'Nézd meg, hogyan beszél Káli Gábor karmester Haydn, Mozart és Beethoven közös bécsi klasszikus műhelyéről egyetlen ötperces riportban.',
    relatedComposerIds: ['haydn', 'mozart', 'beethoven'],
    relatedWorkIds: ['haydn-sym94', 'mozart-ave-verum', 'beethoven-sym7'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-classical-surprise-variation',
    ],
  },
];

export function getRelatedVideosForWork(
  workId: string,
): readonly RelatedVideoItem[] {
  return RELATED_VIDEOS.filter((video) =>
    video.relatedWorkIds.includes(workId),
  );
}

export function getRelatedVideosForComposer(
  composerId: string,
): readonly RelatedVideoItem[] {
  return RELATED_VIDEOS.filter((video) =>
    video.relatedComposerIds.includes(composerId),
  );
}

export function getRelatedVideoById(
  videoId: string,
): RelatedVideoItem | undefined {
  return RELATED_VIDEOS.find((video) => video.id === videoId);
}
