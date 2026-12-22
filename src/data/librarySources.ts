import { LITERATURE_CITATIONS } from './salonKnowledgeGraph';

export type LibraryShelfId =
  | 'all'
  | 'journals'
  | 'monographs'
  | 'wikipedia'
  | 'scores';

export type LibraryItemShelf = Exclude<LibraryShelfId, 'all'>;

export type LibraryExternalLinkKind =
  | 'doi'
  | 'archive'
  | 'catalog'
  | 'wikipedia-en'
  | 'wikipedia-hu'
  | 'wikipedia-nl'
  | 'imslp';

export interface LibraryExternalLink {
  readonly label: string;
  readonly url: string;
  readonly kind: LibraryExternalLinkKind;
}

export interface LibrarySourceItem {
  readonly id: string;
  readonly shelf: LibraryItemShelf;
  readonly categoryBadge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly yearLabel?: string;
  readonly formattedCitation?: string;
  readonly summary: string;
  readonly laymanSummary?: string;
  readonly externalLinks: readonly LibraryExternalLink[];
  readonly citationId?: string;
  readonly relatedWorkIds: readonly string[];
  readonly relatedComposerId?: string;
  readonly relatedPerformerId?: string;
  readonly relatedConceptIds: readonly string[];
}

export const LIBRARY_SHELF_LABELS: Readonly<Record<LibraryShelfId, string>> = {
  all: 'Összes forrás',
  journals: 'Szakfolyóirat-cikkek',
  monographs: 'Monográfiák',
  wikipedia: 'Wikipédia EN/HU',
  scores: 'IMSLP Partitúrák',
};

const JOURNAL_CITATION_IDS = new Set<string>([
  'kovacs-2013',
  'merrick-2011',
  'repp-1990',
  'loges-2012',
  'zychowicz-2011',
  'stauffer-2024',
]);

function buildWorldCatUrl(author: string, title: string): string {
  const cleanTitle = title.replace(/\.$/, '');
  return `https://search.worldcat.org/search?q=${encodeURIComponent(`${author} ${cleanTitle}`)}`;
}

const CITATION_BY_ID = new Map(
  LITERATURE_CITATIONS.map((citation) => [citation.id, citation]),
);

function getCitationWorldCatLink(citationId: string): LibraryExternalLink {
  const citation = CITATION_BY_ID.get(citationId);
  const url = citation
    ? buildWorldCatUrl(citation.author, citation.title)
    : 'https://search.worldcat.org/';
  return {
    label: 'Keresés könyvtári katalógusban (WorldCat)',
    url,
    kind: 'catalog',
  };
}

export const CITATION_SOURCE_LINKS: Readonly<
  Record<string, readonly LibraryExternalLink[]>
> = {
  'kovacs-2013': [
    {
      label: 'Magyar Zene archívum (MTA REAL-J)',
      url: 'https://real-j.mtak.hu/view/journal/Magyar_Zene.html',
      kind: 'archive',
    },
    {
      label: 'Magyar Zene folyóirat',
      url: 'https://magyarzene.eu/',
      kind: 'archive',
    },
  ],
  'merrick-2011': [
    {
      label: 'Magyar Zene archívum (MTA REAL-J)',
      url: 'https://real-j.mtak.hu/view/journal/Magyar_Zene.html',
      kind: 'archive',
    },
    {
      label: 'Magyar Zene folyóirat',
      url: 'https://magyarzene.eu/',
      kind: 'archive',
    },
  ],
  'repp-1990': [
    {
      label: 'Eredeti cikk (JASA / DOI)',
      url: 'https://doi.org/10.1121/1.399766',
      kind: 'doi',
    },
  ],
  'loges-2012': [
    {
      label: 'Eredeti cikk (Music & Letters, OUP / DOI)',
      url: 'https://doi.org/10.1093/ml/gcs036',
      kind: 'doi',
    },
  ],
  'zychowicz-2011': [
    {
      label: 'Eredeti cikk (Notes, Project MUSE / DOI)',
      url: 'https://doi.org/10.1353/not.2011.0002',
      kind: 'doi',
    },
  ],
  'stauffer-2024': [
    {
      label: 'Oxford University Press kiadás (DOI)',
      url: 'https://doi.org/10.1093/oso/9780195108026.001.0001',
      kind: 'doi',
    },
  ],
  'williams-2003': [
    {
      label: 'Cambridge University Press (DOI)',
      url: 'https://doi.org/10.1017/CBO9780511481871',
      kind: 'doi',
    },
  ],
  'frisch-2003': [
    {
      label: 'Yale University Press (DOI)',
      url: 'https://doi.org/10.12987/9780300185782',
      kind: 'doi',
    },
  ],
  'lendvai-1955': [getCitationWorldCatLink('lendvai-1955')],
  'kroo-1980': [getCitationWorldCatLink('kroo-1980')],
  'somfai-1996': [getCitationWorldCatLink('somfai-1996')],
  'rosen-1977': [getCitationWorldCatLink('rosen-1977')],
  'harnoncourt-1989': [getCitationWorldCatLink('harnoncourt-1989')],
  'hamburger-1986': [getCitationWorldCatLink('hamburger-1986')],
  'walker-1989': [getCitationWorldCatLink('walker-1989')],
  'adorno-1960': [getCitationWorldCatLink('adorno-1960')],
};

export const JOURNAL_LIBRARY_ITEMS: readonly LibrarySourceItem[] =
  LITERATURE_CITATIONS.filter((citation) =>
    JOURNAL_CITATION_IDS.has(citation.id),
  ).map((citation) => ({
    id: citation.id,
    shelf: 'journals' as const,
    categoryBadge: 'Szakfolyóirat és forrástanulmány',
    title: citation.title,
    subtitle: `${citation.author} (${citation.year}) · ${citation.publisher}`,
    yearLabel: String(citation.year),
    formattedCitation: citation.formattedCitation,
    summary: citation.relevanceSummary,
    laymanSummary: citation.laymanSummary,
    externalLinks: CITATION_SOURCE_LINKS[citation.id] ?? [],
    citationId: citation.id,
    relatedWorkIds: citation.relatedWorkIds,
    relatedConceptIds: citation.relatedConceptIds,
  }));

export const MONOGRAPH_LIBRARY_ITEMS: readonly LibrarySourceItem[] =
  LITERATURE_CITATIONS.filter(
    (citation) => !JOURNAL_CITATION_IDS.has(citation.id),
  ).map((citation) => ({
    id: citation.id,
    shelf: 'monographs' as const,
    categoryBadge: 'Kanonikus monográfia',
    title: citation.title,
    subtitle: `${citation.author} (${citation.year}) · ${citation.publisher}`,
    yearLabel: String(citation.year),
    formattedCitation: citation.formattedCitation,
    summary: citation.relevanceSummary,
    laymanSummary: citation.laymanSummary,
    externalLinks: CITATION_SOURCE_LINKS[citation.id] ?? [],
    citationId: citation.id,
    relatedWorkIds: citation.relatedWorkIds,
    relatedConceptIds: citation.relatedConceptIds,
  }));

export const WIKIPEDIA_LIBRARY_ITEMS: readonly LibrarySourceItem[] = [
  // 6 Composers (EN + HU)
  {
    id: 'wiki-composer-bach',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Johann Sebastian Bach (1685 - 1750)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1685 - 1750',
    summary:
      'Átfogó életrajzi és műjegyzéki háttér Bach eisenachi, arnstadti, weimari, kötheni és lipcsei korszakához, orgonaművészetéhez és utóéletéhez.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Johann_Sebastian_Bach',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Johann_Sebastian_Bach',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: ['node-passacaglia-ostinato', 'node-fugue-architecture'],
  },
  {
    id: 'wiki-composer-beethoven',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Ludwig van Beethoven (1770 - 1827)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1770 - 1827',
    summary:
      'Beethoven bonni ifjúsága, bécsi klasszikus pályája, három alkotói korszaka és szimfonikus újításainak enciklopédikus összefoglalása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Ludwig_van_Beethoven',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ludwig_van_Beethoven',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-vienna-1812-apotheosis',
    ],
  },
  {
    id: 'wiki-composer-liszt',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Liszt Ferenc (1811 - 1886)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1811 - 1886',
    summary:
      'Liszt virtuóz koncertévei, weimari alkotóműhelye, római korszaka és a budapesti Zeneakadémia megalapítása két nyelven.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Liszt_Ferenc',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Franz_Liszt',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: [
      'node-double-function-sonata',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'wiki-composer-brahms',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Johannes Brahms (1833 - 1897)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1833 - 1897',
    summary:
      'Brahms hamburgi és bécsi pályája, kapcsolata a Schumann családdal, valamint szimfonikus és kamarazenei életművének összefoglalása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Johannes_Brahms',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Johannes_Brahms',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'wiki-composer-mahler',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Gustav Mahler (1860 - 1911)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1860 - 1911',
    summary:
      'Mahler karmesteri karrierje Budapesttől a Bécsi Udvari Operáig és New Yorkig, valamint kilenc befejezett szimfóniájának háttere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gustav_Mahler',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gustav_Mahler',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mahler',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: ['node-late-romantic-polyphony-adagietto'],
  },
  {
    id: 'wiki-composer-bartok',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Bartók Béla (1881 - 1945)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1881 - 1945',
    summary:
      'Bartók zeneszerzői, zongoraművészi és népzenekutatói életpályája a Zeneakadémiától a bázeli sikereken át az amerikai évekig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bart%C3%B3k_B%C3%A9la_(zeneszerz%C5%91)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/B%C3%A9la_Bart%C3%B3k',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bartok',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-ethnomusicology-folk-research',
    ],
  },
  // 6 Works (6 EN + 4 verified HU)
  {
    id: 'wiki-work-bach-bwv582',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Bach: c-moll passacaglia és fúga, BWV 582',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    yearLabel: '1710',
    summary:
      'A BWV 582 keletkezési körülményei, André Raison témájához fűződő kapcsolata, a húsz variáció és a kettősfúga áttekintése.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Passacaglia_and_Fugue_in_C_minor,_BWV_582',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: ['node-passacaglia-ostinato', 'node-raison-weimar-organ'],
  },
  {
    id: 'wiki-work-beethoven-sym7',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Beethoven: VII. (A-dúr) szimfónia, op. 92',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1812',
    summary:
      'A VII. szimfónia 1813-as bécsi ősbemutatója, négytételes felépítése, hangszerelése és zenetörténeti fogadtatása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/7._szimf%C3%B3nia_(Beethoven)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._7_(Beethoven)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: ['node-sonata-slow-intro', 'node-vienna-1812-apotheosis'],
  },
  {
    id: 'wiki-work-liszt-sonata-bminor',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Liszt: h-moll zongoraszonáta, S. 178',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1853',
    summary:
      'A weimari h-moll szonáta keletkezéstörténete, Schumann-ajánlása, kettős funkciójú szerkezete és korabeli kritikai visszhangja.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/H-moll_szon%C3%A1ta_(Liszt)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Piano_Sonata_in_B_minor_(Liszt)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-double-function-sonata'],
  },
  {
    id: 'wiki-work-brahms-sym4',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Brahms: IV. (e-moll) szimfónia, op. 98',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1885',
    summary:
      'A mürzzuschlagi komponálás, a meiningeni ősbemutató, a négy tétel szerkezete és a záró passacaglia bachi előképe.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/4._szimf%C3%B3nia_(Brahms)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._4_(Brahms)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-chaconne-vs-passacaglia',
    ],
  },
  {
    id: 'wiki-work-mahler-sym5',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Mahler: V. (cisz-moll) szimfónia',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    yearLabel: '1902',
    summary:
      'Az V. szimfónia öttételes, háromrészes felépítése, a maierniggi keletkezés, a kölni ősbemutató és az Adagietto előadástörténete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._5_(Mahler)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mahler',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [
      'node-late-romantic-polyphony-adagietto',
      'node-scherzo-trio-landler',
    ],
  },
  {
    id: 'wiki-work-bartok-sz106',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Bartók: Zene húros hangszerekre, ütőkre és celestára, Sz. 106',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1936',
    summary:
      'Paul Sacher bázeli felkérése, a két vonószenekar színpadi elrendezése, a négy tétel elemzése és a mű utóélete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Zene_h%C3%BAros_hangszerekre,_%C3%BCt%C5%91kre_%C3%A9s_cseleszt%C3%A1ra',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Music_for_Strings,_Percussion_and_Celesta',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bartok',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-antiphonal-spatial-orchestra',
    ],
  },
  // 5 Key Concepts (5 EN + 4 verified HU)
  {
    id: 'wiki-concept-sonata-form',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kulcsfogalom',
    title: 'Szonátaforma (Sonata form)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    summary:
      'A klasszikus és romantikus szonátaforma története, expozíciója, kidolgozása, visszatérése és variánsai kottapéldákkal.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Szon%C3%A1taforma',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sonata_form',
        kind: 'wikipedia-en',
      },
    ],
    relatedWorkIds: ['beethoven-sym7', 'liszt-sonata-bminor', 'brahms-sym4'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-double-function-sonata',
    ],
  },
  {
    id: 'wiki-concept-fugue',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kulcsfogalom',
    title: 'Fúga (Fugue)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    summary:
      'A fúga szerkezeti elemei (dux, comes, kontraszubjektum, epizód, stretto) és története a barokktól a 20. századig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/F%C3%BAga',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Fugue',
        kind: 'wikipedia-en',
      },
    ],
    relatedWorkIds: ['bach-bwv582', 'liszt-sonata-bminor', 'bartok-sz106'],
    relatedConceptIds: [
      'node-fugue-architecture',
      'node-double-fugue-permutation',
    ],
  },
  {
    id: 'wiki-concept-passacaglia',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kulcsfogalom',
    title: 'Passacaglia',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    summary:
      'A spanyol eredetű passacaglia fejlődése a barokk basso ostinato formáktól Brahms szimfonikus fináléjáig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Passacaglia',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Passacaglia',
        kind: 'wikipedia-en',
      },
    ],
    relatedWorkIds: ['bach-bwv582', 'brahms-sym4'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-chaconne-vs-passacaglia',
    ],
  },
  {
    id: 'wiki-concept-war-of-the-romantics',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kulcsfogalom',
    title: 'A romantikusok háborúja (War of the Romantics)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    summary:
      'A 19. századi nagy esztétikai vita a weimari Újnémet iskola (Liszt, Wagner) és a konzervatív abszolút zenei tábor (Brahms, Joachim, Hanslick) között.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/War_of_the_Romantics',
        kind: 'wikipedia-en',
      },
    ],
    relatedWorkIds: ['liszt-sonata-bminor', 'brahms-sym4'],
    relatedConceptIds: ['node-war-of-romantics'],
  },
  {
    id: 'wiki-concept-ethnomusicology',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kulcsfogalom',
    title: 'Népzenekutatás és etnomuzikológia (Ethnomusicology)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    summary:
      'Az összehasonlító zenetudomány és a népzenekutatás története, módszertana és Bartók Béla úttörő szerepe.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/N%C3%A9pzenekutat%C3%A1s',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ethnomusicology',
        kind: 'wikipedia-en',
      },
    ],
    relatedWorkIds: ['bartok-sz106', 'brahms-sym4'],
    relatedConceptIds: ['node-ethnomusicology-folk-research'],
  },
  // 11 Performers (7 HU+EN, 3 EN, 1 NL)
  {
    id: 'wiki-performer-reitze-smits',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Reitze Smits (orgonaművész)',
    subtitle: 'Holland nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1956 -',
    summary:
      'A holland historikus orgonaművész, csembalista és zeneszerző pályafutása, a zaltbommeli és vianeni templomi orgonistai évei, valamint az All of Bach felvételei.',
    externalLinks: [
      {
        label: 'Holland Wikipédia',
        url: 'https://nl.wikipedia.org/wiki/Reitze_Smits',
        kind: 'wikipedia-nl',
      },
    ],
    relatedPerformerId: 'reitze-smits',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: ['node-historic-organ-registration'],
  },
  {
    id: 'wiki-performer-david-goode',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'David Goode (orgonaművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    yearLabel: '1971 -',
    summary:
      'A brit orgonaművész cambridge-i, oxfordi és etoni pályája, valamint Bach teljes orgonaéletművének lemezfelvételei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/David_Goode_(organist)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'david-goode',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: ['node-historic-organ-registration'],
  },
  {
    id: 'wiki-performer-carlos-kleiber',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Carlos Kleiber (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1930 - 2004',
    summary:
      'A 20. század egyik legnagyobb hatású karmesterlegendájának életrajza, próbamódszerei és a Bécsi Filharmonikusokkal készült etalon Beethoven-felvétele.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Carlos_Kleiber',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Carlos_Kleiber',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'carlos-kleiber',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-bernard-haitink',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Bernard Haitink (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1929 - 2021',
    summary:
      'A holland karmesteróriás pályája az amszterdami Királyi Concertgebouw Zenekar, a London Philharmonic és a Royal Opera House élén.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bernard_Haitink',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Bernard_Haitink',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bernard-haitink',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-andres-orozco-estrada',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Andrés Orozco-Estrada (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1977 -',
    summary:
      'A Bécsben képzett kolumbiai-osztrák karmester pályafutása a frankfurti hr-Sinfonieorchester, a Houston Symphony és európai zenekarok élén.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Andr%C3%A9s_Orozco-Estrada',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andr%C3%A9s_Orozco-Estrada',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'andres-orozco-estrada',
    relatedWorkIds: ['beethoven-sym7', 'brahms-sym4', 'mahler-sym5'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-vladimir-horowitz',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Vladimir Horowitz (zongoraművész)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1903 - 1989',
    summary:
      'A legendás orosz-amerikai zongoravirtuóz kijevi indulása, amerikai hangversenyévei és 1932-es ikonikus Liszt h-moll szonáta felvétele.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Vladimir_Horowitz',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Vladimir_Horowitz',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'vladimir-horowitz',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-rubato-agogics'],
  },
  {
    id: 'wiki-performer-emil-gilels',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Emil Gilels (zongoraművész)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1916 - 1985',
    summary:
      'Az odesszai és moszkvai zongoraiskola mesterének életrajza, nemzetközi koncertpályája és monumentális romantikus felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Emil_Grigorjevics_Gilelsz',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Emil_Gilels',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'emil-gilels',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-double-function-sonata'],
  },
  {
    id: 'wiki-performer-claudio-arrau',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Claudio Arrau (zongoraművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    yearLabel: '1903 - 1991',
    summary:
      'A chilei-amerikai zongoraművész berlini évei Martin Krause (Liszt tanítványa) mellett és átfogó klasszikus-romantikus lemezéletműve.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Claudio_Arrau',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'claudio-arrau',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  {
    id: 'wiki-performer-simon-rattle',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Sir Simon Rattle (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1955 -',
    summary:
      'A brit karmester birminghami, berlini filharmonikus, londoni és müncheni korszakai, valamint jelentős Brahms- és Mahler-interpretációi.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Simon_Rattle',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Simon_Rattle',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'simon-rattle',
    relatedWorkIds: ['brahms-sym4', 'mahler-sym5'],
    relatedConceptIds: ['node-late-romantic-polyphony-adagietto'],
  },
  {
    id: 'wiki-performer-fritz-reiner',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Fritz Reiner / Reiner Frigyes (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1888 - 1963',
    summary:
      'A Budapesten született, a Zeneakadémián nevelkedett karmester amerikai karrierje és a Chicago Symphony Orchestrával készített Bartók-referenciafelvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Reiner_Frigyes',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Fritz_Reiner',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'fritz-reiner',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  {
    id: 'wiki-performer-vasily-petrenko',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Vasily Petrenko (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (magyar szócikk jelenleg nincs)',
    yearLabel: '1976 -',
    summary:
      'A szentpétervári születésű karmester liverpooli, oslói és londoni (Royal Philharmonic Orchestra) munkássága és 20. századi repertoárja.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Vasily_Petrenko',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'vasily-petrenko',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: ['node-antiphonal-spatial-orchestra'],
  },
];

export const IMSLP_SCORE_ITEMS: readonly LibrarySourceItem[] = [
  {
    id: 'imslp-bach-bwv582',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'J. S. Bach: c-moll passacaglia és fúga, BWV 582 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / szabadon letölthető orgonakották)',
    yearLabel: '1710',
    summary:
      'Történeti orgonakiadások, Bach-Gesellschaft összkiadás és kéziratos források a BWV 582 húsz variációjának és kettősfúgájának kottából történő követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Passacaglia_in_C_minor,_BWV_582_(Bach,_Johann_Sebastian)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: ['node-passacaglia-ostinato', 'node-fugue-architecture'],
  },
  {
    id: 'imslp-beethoven-sym7',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'L. van Beethoven: VII. (A-dúr) szimfónia, op. 92 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / teljes partitúra és szólamok)',
    yearLabel: '1812',
    summary:
      'Teljes zenekari partitúra, első kiadások és zongorakivonatok a négy tétel, a 62 ütemes bevezetés és az Allegretto fugato tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.7,_Op.92_(Beethoven,_Ludwig_van)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: ['node-sonata-slow-intro', 'node-third-relations-pedal'],
  },
  {
    id: 'imslp-liszt-sonata-bminor',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Liszt Ferenc: h-moll zongoraszonáta, S. 178 (zongorakotta)',
    subtitle: 'Petrucci Music Library (IMSLP / első kiadás és kritikai kották)',
    yearLabel: '1853',
    summary:
      'Breitkopf & Härtel első kiadás (1854) és klasszikus közreadások az öt motivikus mag és a kettős funkciójú forma kottából való követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Piano_Sonata_in_B_minor,_S.178_(Liszt,_Franz)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-double-function-sonata'],
  },
  {
    id: 'imslp-brahms-sym4',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'J. Brahms: IV. (e-moll) szimfónia, op. 98 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / teljes partitúra és négykezes átirat)',
    yearLabel: '1885',
    summary:
      'Simrock első kiadás, Brahms összkiadás és kétzongorás átirat a terc-láncos I. tétel, az e-fríg II. tétel és a 30 variációs passacaglia elemzéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.4,_Op.98_(Brahms,_Johannes)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'imslp-mahler-sym5',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. Mahler: V. (cisz-moll) szimfónia (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Peters partitúra és tanulmánykotta)',
    yearLabel: '1902',
    summary:
      'C. F. Peters kiadású zenekari partitúra az öt tétel, az obligát szólókürt, az Adagietto vonós-hárfa szövete és a finálé kettős fúgái követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.5_(Mahler,_Gustav)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mahler',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [
      'node-late-romantic-polyphony-adagietto',
      'node-scherzo-trio-landler',
    ],
  },
  {
    id: 'imslp-bartok-sz106',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Bartók Béla: Zene húros hangszerekre, ütőkre és celestára, Sz. 106',
    subtitle: 'Petrucci Music Library (IMSLP / Universal Edition partitúra-adatlap)',
    yearLabel: '1936',
    summary:
      'A két szimmetrikus vonószenekar pódiumrajza és a négy tétel partitúra-adatai (az elérhetőség joghatóságonként a helyi szerzői jogi szabályoktól függ).',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Music_for_Strings,_Percussion_and_Celesta,_Sz.106_(Bart%C3%B3k,_B%C3%A9la)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bartok',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-antiphonal-spatial-orchestra',
    ],
  },
];

export const LIBRARY_SOURCES: readonly LibrarySourceItem[] = [
  ...JOURNAL_LIBRARY_ITEMS,
  ...MONOGRAPH_LIBRARY_ITEMS,
  ...WIKIPEDIA_LIBRARY_ITEMS,
  ...IMSLP_SCORE_ITEMS,
];

export function getLibraryItemsByShelf(
  shelf: LibraryShelfId,
): readonly LibrarySourceItem[] {
  if (shelf === 'all') {
    return LIBRARY_SOURCES;
  }
  return LIBRARY_SOURCES.filter((item) => item.shelf === shelf);
}

export const CONCEPT_WIKIPEDIA_LINKS: Readonly<
  Record<string, readonly LibraryExternalLink[]>
> = {
  'node-passacaglia-ostinato': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Ostinato',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Ostinato',
      kind: 'wikipedia-en',
    },
  ],
  'node-double-fugue-permutation': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Ellenpont',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Counterpoint',
      kind: 'wikipedia-en',
    },
  ],
  'node-sonata-slow-intro': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Szon%C3%A1taforma',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Sonata_form',
      kind: 'wikipedia-en',
    },
  ],
  'node-arch-form-bartok': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Arch_form',
      kind: 'wikipedia-en',
    },
  ],
  'node-double-function-sonata': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Thematic_transformation',
      kind: 'wikipedia-en',
    },
  ],
  'node-symphonic-passacaglia-variation': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Developing_variation',
      kind: 'wikipedia-en',
    },
  ],
  'node-neapolitan-picardy': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Neapolitan_chord',
      kind: 'wikipedia-en',
    },
  ],
  'node-third-relations-pedal': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Chromatic_mediant',
      kind: 'wikipedia-en',
    },
  ],
  'node-axis-system-chromatic-diatonic': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Tengelyrendszer',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Axis_system',
      kind: 'wikipedia-en',
    },
  ],
  'node-historic-organ-registration': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Organ_stop',
      kind: 'wikipedia-en',
    },
  ],
  'node-symphonic-tempo-dramaturgy': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Temp%C3%B3',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Tempo',
      kind: 'wikipedia-en',
    },
  ],
  'node-antiphonal-spatial-orchestra': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Antif%C3%B3na',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Antiphon',
      kind: 'wikipedia-en',
    },
  ],
  'node-late-romantic-polyphony-adagietto': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Symphony_No._5_(Mahler)',
      kind: 'wikipedia-en',
    },
  ],
  'node-raison-weimar-organ': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Andr%C3%A9_Raison',
      kind: 'wikipedia-en',
    },
  ],
  'node-vienna-1812-apotheosis': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/7._szimf%C3%B3nia_(Beethoven)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Symphony_No._7_(Beethoven)',
      kind: 'wikipedia-en',
    },
  ],
  'node-basel-1936-night-music': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Night_music_(Bart%C3%B3k)',
      kind: 'wikipedia-en',
    },
  ],
  'node-liszt-academy-tradition': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Liszt_Ferenc_Zenem%C5%B1v%C3%A9szeti_Egyetem',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Franz_Liszt_Academy_of_Music',
      kind: 'wikipedia-en',
    },
  ],
  'node-sonata-form-architecture': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Szon%C3%A1taforma',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Sonata_form',
      kind: 'wikipedia-en',
    },
  ],
  'node-fugue-architecture': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/F%C3%BAga',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Fugue',
      kind: 'wikipedia-en',
    },
  ],
  'node-chaconne-vs-passacaglia': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Chaconne',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Chaconne',
      kind: 'wikipedia-en',
    },
  ],
  'node-scherzo-trio-landler': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Scherzo',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Scherzo',
      kind: 'wikipedia-en',
    },
  ],
  'node-modal-scales-phrygian-acoustic': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Acoustic_scale',
      kind: 'wikipedia-en',
    },
  ],
  'node-chromaticism-enharmony-tritone': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Tritone',
      kind: 'wikipedia-en',
    },
  ],
  'node-hemiola-polyrhythm': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Hemiola',
      kind: 'wikipedia-en',
    },
  ],
  'node-rubato-agogics': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Tempo_rubato',
      kind: 'wikipedia-en',
    },
  ],
  'node-string-techniques': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Extended_technique',
      kind: 'wikipedia-en',
    },
  ],
  'node-war-of-romantics': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/War_of_the_Romantics',
      kind: 'wikipedia-en',
    },
  ],
  'node-ethnomusicology-folk-research': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/N%C3%A9pzenekutat%C3%A1s',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Ethnomusicology',
      kind: 'wikipedia-en',
    },
  ],
};

export function getWorkExternalSources(
  workId: string,
): readonly LibraryExternalLink[] {
  const wikiWorkItem = WIKIPEDIA_LIBRARY_ITEMS.find(
    (item) => item.id === `wiki-work-${workId}`,
  );
  const imslpItem = IMSLP_SCORE_ITEMS.find(
    (item) => item.id === `imslp-${workId}`,
  );
  const links: LibraryExternalLink[] = [];
  if (wikiWorkItem) {
    links.push(...wikiWorkItem.externalLinks);
  }
  if (imslpItem) {
    for (const scoreLink of imslpItem.externalLinks) {
      links.push({
        ...scoreLink,
        label: 'IMSLP Partitúra',
      });
    }
  }
  return links;
}

export function getLibraryItemById(
  itemId: string,
): LibrarySourceItem | undefined {
  return LIBRARY_SOURCES.find((item) => item.id === itemId);
}
