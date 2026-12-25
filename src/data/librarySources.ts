import { buildYoutubeWatchUrl } from '../utils/youtubeLinks';
import { RELATED_VIDEOS } from './relatedVideos';
import { LITERATURE_CITATIONS } from './salonKnowledgeGraph';

export type LibraryShelfId =
  | 'all'
  | 'journals'
  | 'monographs'
  | 'wikipedia'
  | 'scores'
  | 'mek'
  | 'videos'
  | 'portals';

export type LibraryItemShelf = Exclude<LibraryShelfId, 'all'>;

export type LibraryPortalAccessLevel = 'open-access' | 'library-card';

export type LibraryExternalLinkKind =
  | 'doi'
  | 'archive'
  | 'catalog'
  | 'wikipedia-en'
  | 'wikipedia-hu'
  | 'wikipedia-nl'
  | 'imslp'
  | 'mek-oszk'
  | 'youtube'
  | 'portal';

export interface LibraryExternalLink {
  readonly label: string;
  readonly url: string;
  readonly kind: LibraryExternalLinkKind;
}

export interface LibrarySourceItem {
  readonly id: string;
  readonly shelf: LibraryItemShelf;
  readonly categoryBadge: string;
  readonly portalAccess?: LibraryPortalAccessLevel;
  readonly title: string;
  readonly subtitle: string;
  readonly yearLabel?: string;
  readonly formattedCitation?: string;
  readonly summary: string;
  readonly laymanSummary?: string;
  readonly youtubeVideoId?: string;
  readonly externalLinks: readonly LibraryExternalLink[];
  readonly citationId?: string;
  readonly relatedWorkIds: readonly string[];
  readonly relatedComposerId?: string;
  readonly relatedComposerIds?: readonly string[];
  readonly relatedPerformerId?: string;
  readonly relatedConceptIds: readonly string[];
}

export const LIBRARY_SHELF_LABELS: Readonly<Record<LibraryShelfId, string>> = {
  all: 'Összes forrás',
  journals: 'Szakfolyóirat-cikkek',
  monographs: 'Monográfiák',
  wikipedia: 'Wikipédia EN/HU',
  scores: 'IMSLP Partitúrák',
  mek: 'MEK OSZK',
  videos: 'Videótár és archívum',
  portals: 'Adatbázisok és szakportálok',
};

const OPEN_ACCESS_JOURNAL_IDS = new Set<string>([
  'peach-2015',
  'marlowe-2020',
  'caplin-2010',
  'wells-2017',
  'petersen-2013',
  'baileyshea-2012',
  'horlacher-2001',
  'baragwanath-2008',
  'grabocz-2006',
  'mastic-2015',
  'melamed-2015',
  'braunschweig-2023',
  'woodruff-2006',
  'beavers-2021',
  'rector-2021',
  'suurpaa-2024',
  'izergina-2020',
  'peresunko-2019',
  'pavai-2022',
  'komarov-2025',
  'willner-1996',
  'pakozdi-2013',
  'horez-2020',
  'boyle-2017',
  'coca-2013',
  'remes-2020',
  'lebel-1996',
  // Wave 31: 6 live-verified Open Access scholarly articles
  'bhogal-2020',
  'bazayev-2018',
  'rothgeb-1995',
  'baila-2024',
  'lehman-2013',
  'johnston-2014',
]);

const OPEN_TEXTBOOK_CITATION_IDS = new Set<string>([
  'omt-sonata-theory',
  'omt-modal-mixture',
  'omt-meter-rhythm',
]);

const JOURNAL_CITATION_IDS = new Set<string>([
  'kovacs-2013',
  'merrick-2011',
  'repp-1990',
  'loges-2012',
  'zychowicz-2011',
  'stauffer-2024',
  'solymosi-tari-2015',
  'smith-2016',
  'van-boer-2017',
  'hodgson-2020',
  'friedman-2025',
  'proksch-2009',
  'mcadams-2022',
  'weir-2013',
  'jarvinen-2013',
  ...OPEN_ACCESS_JOURNAL_IDS,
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
  'budden-2002': [getCitationWorldCatLink('budden-2002')],
  'talbot-2000': [getCitationWorldCatLink('talbot-2000')],
  'landon-1976': [getCitationWorldCatLink('landon-1976')],
  'allsop-1999': [getCitationWorldCatLink('allsop-1999')],
  'wolff-2000': [getCitationWorldCatLink('wolff-2000')],
  'dubrovay-mma-wiki': [
    {
      label: 'Dubrovay László (Magyar Wikipédia)',
      url: 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3',
      kind: 'wikipedia-hu',
    },
  ],
  'solymosi-tari-2015': [
    {
      label: 'EBSCO / Wikipédia Könyvtár rekord (könyvtári hozzáféréssel)',
      url: 'https://research.ebsco.com/plink/6b272287-068d-325f-9f53-d3fad506508e',
      kind: 'archive',
    },
    getCitationWorldCatLink('solymosi-tari-2015'),
  ],
  'smith-2016': [getCitationWorldCatLink('smith-2016')],
  'van-boer-2017': [getCitationWorldCatLink('van-boer-2017')],
  'hodgson-2020': [getCitationWorldCatLink('hodgson-2020')],
  'friedman-2025': [
    {
      label: 'Eredeti cikk (Music & Letters, OUP / DOI)',
      url: 'https://doi.org/10.1093/ml/gcaf024',
      kind: 'doi',
    },
  ],
  'proksch-2009': [
    {
      label: 'Eredeti cikk (Journal of Musicological Research / DOI)',
      url: 'https://doi.org/10.1080/01411890902913131',
      kind: 'doi',
    },
  ],
  'taruskin-1996': [getCitationWorldCatLink('taruskin-1996')],
  'hill-2000': [getCitationWorldCatLink('hill-2000')],
  'russ-1992': [getCitationWorldCatLink('russ-1992')],
  'williams-2001': [getCitationWorldCatLink('williams-2001')],
  'mcadams-2022': [
    {
      label: 'Nyílt hozzáférésű cikk és hangpéldák (Music Theory Online)',
      url: 'https://www.mtosmt.org/issues/mto.22.28.3/mto.22.28.3.mcadams.php',
      kind: 'archive',
    },
    getCitationWorldCatLink('mcadams-2022'),
  ],
  'weir-2013': [
    {
      label: 'EBSCO / Wikipédia Könyvtár rekord (könyvtári hozzáféréssel)',
      url: 'https://research.ebsco.com/plink/caf22dee-a311-352b-a133-f9f4fce47229',
      kind: 'archive',
    },
    getCitationWorldCatLink('weir-2013'),
  ],
  'jarvinen-2013': [
    {
      label: 'EBSCO / Wikipédia Könyvtár rekord (könyvtári hozzáféréssel)',
      url: 'https://research.ebsco.com/plink/5a96e4d4-b17b-3baa-9482-7e571d79f0b0',
      kind: 'archive',
    },
    getCitationWorldCatLink('jarvinen-2013'),
  ],
  'kennedy-1964': [getCitationWorldCatLink('kennedy-1964')],
  'einstein-1945': [getCitationWorldCatLink('einstein-1945')],
  'fink-2005': [getCitationWorldCatLink('fink-2005')],
  'eosze-1977': [getCitationWorldCatLink('eosze-1977')],
  'burrows-1991': [getCitationWorldCatLink('burrows-1991')],
  'wiley-1985': [getCitationWorldCatLink('wiley-1985')],
  'studwell-1995': [getCitationWorldCatLink('studwell-1995')],
  'zohn-2008': [getCitationWorldCatLink('zohn-2008')],
  'durr-2005': [getCitationWorldCatLink('durr-2005')],
  // Wave 27: 30 live-verified Open Access scholarly articles and Open Music Theory chapters
  'peach-2015': [
    {
      label: 'Teljes cikk (DOAJ / De Musica Disserenda)',
      url: 'https://ojs.zrc-sazu.si/dmd/article/view/2099',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.3986/dmd06.2.02',
      kind: 'doi',
    },
  ],
  'marlowe-2020': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.20.26.3/mto.20.26.3.marlowe.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.26.3.5',
      kind: 'doi',
    },
  ],
  'caplin-2010': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.10.16.2/mto.10.16.2.caplin.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.16.2.6',
      kind: 'doi',
    },
  ],
  'wells-2017': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.17.23.4/mto.17.23.4.wells.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.23.4.9',
      kind: 'doi',
    },
  ],
  'petersen-2013': [
    {
      label: 'Teljes cikk (ZGMTH / DOAJ)',
      url: 'https://www.gmth.de/zeitschrift/artikel/710.aspx',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31751/710',
      kind: 'doi',
    },
  ],
  'baileyshea-2012': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.12.18.3/mto.12.18.3.baileyshea.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.18.3.2',
      kind: 'doi',
    },
  ],
  'horlacher-2001': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.01.7.1/mto.01.7.1.horlacher.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.7.1.1',
      kind: 'doi',
    },
  ],
  'baragwanath-2008': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.08.14.2/mto.08.14.2.baragwanath.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.14.2.1',
      kind: 'doi',
    },
  ],
  'grabocz-2006': [
    {
      label: 'Teljes cikk (Muzikologija / DOAJ)',
      url: 'https://doiserbia.nb.rs/Article.aspx?ID=1450-98140606219G',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.2298/MUZ0606219G',
      kind: 'doi',
    },
  ],
  'mastic-2015': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.15.21.2/mto.15.21.2.mastic.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.21.2.7',
      kind: 'doi',
    },
  ],
  'melamed-2015': [
    {
      label: 'Teljes cikk (Yale Journal of Music & Religion)',
      url: 'https://elischolar.library.yale.edu/yjmr/vol1/iss1/6/',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.17132/2377-231x.1011',
      kind: 'doi',
    },
  ],
  'braunschweig-2023': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.23.29.4/mto.23.29.4.braunschweig.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.29.4.1',
      kind: 'doi',
    },
  ],
  'woodruff-2006': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.06.12.1/mto.06.12.1.woodruff.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.12.1.1',
      kind: 'doi',
    },
  ],
  'beavers-2021': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://www.mtosmt.org/issues/mto.21.27.1/mto.21.27.1.beavers.php',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.27.1.2',
      kind: 'doi',
    },
  ],
  'rector-2021': [
    {
      label: 'Teljes cikk (ZGMTH / DOAJ)',
      url: 'https://www.gmth.de/zeitschrift/artikel/1121.aspx',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31751/1121',
      kind: 'doi',
    },
  ],
  'suurpaa-2024': [
    {
      label: 'Teljes PDF (Uniarts Helsinki Taju OA)',
      url: 'https://taju.uniarts.fi/bitstreams/d696f1aa-d70d-4676-8216-1671d0577b54/download',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.1017/S1478570623000258',
      kind: 'doi',
    },
  ],
  'izergina-2020': [
    {
      label: 'Teljes cikk (Manuscript OA)',
      url: 'https://manuscript-journal.ru/en/article/mns20200184/fulltext',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30853/manuscript.2020.4.34',
      kind: 'doi',
    },
  ],
  'peresunko-2019': [
    {
      label: 'Teljes cikk (Kyiv-Mohyla Humanities Journal)',
      url: 'https://kmhj.ukma.edu.ua/article/view/189010',
      kind: 'archive',
    },
  ],
  'pavai-2022': [
    {
      label: 'Teljes cikk (Studia Musicologica OA)',
      url: 'https://www.akjournals.com/view/journals/6/62/3-4/article-p309.xml',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.1556/6.2021.00020',
      kind: 'doi',
    },
  ],
  'komarov-2025': [
    {
      label: 'Teljes PDF (DOAJ / IMTI)',
      url: 'https://imti.sias.ru/upload/iblock/f6d/7mtjkvire7oq8fv0my9qo8tfszsdbqrd/imti_2025_33_35.pdf',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.51678/2307-5015-2025-33-34-73',
      kind: 'doi',
    },
  ],
  'willner-1996': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.96.2.3/mto.96.2.3.willner.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.2.3.1',
      kind: 'doi',
    },
  ],
  'pakozdi-2013': [
    {
      label: 'Teljes magyar cikk (MTA REAL)',
      url: 'https://real.mtak.hu/23890/',
      kind: 'archive',
    },
  ],
  'horez-2020': [
    {
      label: 'Teljes cikk (DOAJ / Review of Artistic Education)',
      url: 'https://reference-global.com/article/10.2478/rae-2020-0016',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.2478/rae-2020-0016',
      kind: 'doi',
    },
  ],
  'boyle-2017': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.17.23.2/mto.17.23.2.boyle.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.23.2.1',
      kind: 'doi',
    },
  ],
  'coca-2013': [
    {
      label: 'Teljes cikk (SUBB Musica / DOAJ)',
      url: 'https://studia.reviste.ubbcluj.ro/index.php/subbmusica/article/view/8859',
      kind: 'archive',
    },
  ],
  'remes-2020': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.20.26.3/mto.20.26.3.remes.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.26.3.7',
      kind: 'doi',
    },
  ],
  'lebel-1996': [
    {
      label: 'Teljes cikk (Érudit OA)',
      url: 'https://www.erudit.org/fr/revues/cd/1996-n47-cd1041940/8235ac/',
      kind: 'archive',
    },
  ],
  'omt-sonata-theory': [
    {
      label: 'Online fejezet (Open Music Theory)',
      url: 'https://openmusictheory.github.io/SonataTheory-intro.html',
      kind: 'portal',
    },
    {
      label: 'Expozíciótípusok (P-TR-MC-S-EEC-C)',
      url: 'https://openmusictheory.github.io/SonataTheory-exposition.html',
      kind: 'portal',
    },
    {
      label: 'Érkezési pontok (MC és EEC)',
      url: 'https://openmusictheory.github.io/sonataStructuralPointsOfArrival.html',
      kind: 'portal',
    },
    {
      label: 'Tematikus modulok (P, TR, S, C, RT)',
      url: 'https://openmusictheory.github.io/sonataThematicModules.html',
      kind: 'portal',
    },
    {
      label: 'Keretmodulok (Bevezetés és Kóda)',
      url: 'https://openmusictheory.github.io/sonataFramingModules.html',
      kind: 'portal',
    },
  ],
  'omt-modal-mixture': [
    {
      label: 'Online fejezet (Open Music Theory)',
      url: 'https://openmusictheory.github.io/modalMixture.html',
      kind: 'portal',
    },
    {
      label: 'Alterált szubdominánsok (N6, bővített szextek)',
      url: 'https://openmusictheory.github.io/alteredSubdominants.html',
      kind: 'portal',
    },
  ],
  'omt-meter-rhythm': [
    {
      label: 'Online fejezet (Open Music Theory)',
      url: 'https://openmusictheory.github.io/meter.html',
      kind: 'portal',
    },
    {
      label: 'Ritmusértékek, pontozás és átkötés',
      url: 'https://openmusictheory.github.io/rhythmicValues.html',
      kind: 'portal',
    },
  ],
  // Wave 31: 6 live-verified Open Access scholarly articles
  'bhogal-2020': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.20.26.2/mto.20.26.2.bhogal.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.26.2.2',
      kind: 'doi',
    },
  ],
  'bazayev-2018': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.18.24.2/mto.18.24.2.bazayev.html',
      kind: 'archive',
    },
  ],
  'rothgeb-1995': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.95.1.1/mto.95.1.1.rothgeb.art',
      kind: 'archive',
    },
  ],
  'baila-2024': [
    {
      label: 'Teljes cikk (Cultural Analysis / DOI OA)',
      url: 'https://doi.org/10.61215/ca.2024.1.05',
      kind: 'doi',
    },
  ],
  'lehman-2013': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.13.19.4/mto.13.19.4.lehman.html',
      kind: 'archive',
    },
    {
      label: 'Katarzyna Lisiecka (2021): Interstellar elemzés (DOAJ / Pressto OA)',
      url: 'https://pressto.amu.edu.pl/index.php/i/article/view/27650',
      kind: 'archive',
    },
  ],
  'johnston-2014': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.14.20.4/mto.14.20.4.johnston.html',
      kind: 'archive',
    },
  ],
};

export const JOURNAL_LIBRARY_ITEMS: readonly LibrarySourceItem[] =
  LITERATURE_CITATIONS.filter((citation) =>
    JOURNAL_CITATION_IDS.has(citation.id),
  ).map((citation) => ({
    id: citation.id,
    shelf: 'journals' as const,
    categoryBadge: OPEN_ACCESS_JOURNAL_IDS.has(citation.id)
      ? 'Szakfolyóirat · Nyílt hozzáférés'
      : 'Szakfolyóirat és forrástanulmány',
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
    categoryBadge: OPEN_TEXTBOOK_CITATION_IDS.has(citation.id)
      ? 'Nyílt tankönyv · Open Music Theory'
      : 'Kanonikus monográfia',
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
  // 11 Composers (EN + HU)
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
    relatedWorkIds: ['bach-bwv582', 'bach-bwv248', 'bach-bwv988'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-fugue-architecture',
      'node-oratorio-parody-chorale',
      'node-goldberg-canon-architecture',
    ],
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
  // Wave 9B: 5 New Composers
  {
    id: 'wiki-composer-corelli',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Arcangelo Corelli (1653 - 1713)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1653 - 1713',
    summary:
      'A bolognai és római hegedűiskola, a triószonáta és az op. 6-os concerto grosso kötet atyjának életrajza és zenetörténeti hatása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Arcangelo_Corelli',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Arcangelo_Corelli',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  {
    id: 'wiki-composer-vivaldi',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Antonio Vivaldi (1678 - 1741)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1678 - 1741',
    summary:
      'A velencei „Vörös Pap” életútja, az Ospedale della Pietà műhelye, versenyművei, operái és 20. századi újrafelfedezése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Antonio_Vivaldi',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Antonio_Vivaldi',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'vivaldi',
    relatedWorkIds: ['vivaldi-four-seasons', 'richter-recomposed'],
    relatedConceptIds: [
      'node-baroque-ritornello-program-music',
      'node-postminimalism-recomposition',
    ],
  },
  {
    id: 'wiki-composer-haydn',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Joseph Haydn (1732 - 1809)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1732 - 1809',
    summary:
      'A szimfónia és a vonósnégyes atyjának pályája Kismartontól és Eszterházától (Fertőd) a diadalmas londoni hangversenyekig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Joseph_Haydn',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Joseph_Haydn',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'haydn',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: ['node-classical-surprise-variation', 'node-sonata-form-architecture'],
  },
  {
    id: 'wiki-composer-puccini',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Giacomo Puccini (1858 - 1924)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1858 - 1924',
    summary:
      'A késő romantikus és verista olasz opera legnagyobb mesterének élete és színpadi remekművei a Bohémélettől a Toscán át a Turandotig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Giacomo_Puccini',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Giacomo_Puccini',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'puccini',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-composer-dubrovay',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Dubrovay László (szül. 1943)',
    subtitle: 'Magyar nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1943',
    summary:
      'A Kossuth-díjas magyar zeneszerző budapesti és kölni tanulmányai, akusztikai felhang-kutatásai, díjai és műjegyzéke.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3',
        kind: 'wikipedia-hu',
      },
    ],
    relatedComposerId: 'dubrovay',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  // Wave 9B: 6 New Works
  {
    id: 'wiki-work-puccini-tosca',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'G. Puccini: Tosca és az „E lucevan le stelle” ária',
    subtitle: 'Magyar és angol enciklopédia-szócikkek (CC BY-SA 4.0)',
    yearLabel: '1900',
    summary:
      'A Tosca cselekménye, 1900-as római ősbemutatója, történelmi háttere és a III. felvonás „E lucevan le stelle” áriájának elemzése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia (Tosca)',
        url: 'https://hu.wikipedia.org/wiki/Tosca',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia (Tosca)',
        url: 'https://en.wikipedia.org/wiki/Tosca',
        kind: 'wikipedia-en',
      },
      {
        label: 'Angol Wikipédia (E lucevan le stelle)',
        url: 'https://en.wikipedia.org/wiki/E_lucevan_le_stelle',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'puccini',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy', 'node-rubato-agogics'],
  },
  {
    id: 'wiki-work-dubrovay-fellini',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kortárs háttér',
    title: 'Dubrovay László és Balázs János (Hommage à Fellini; Parafrázis)',
    subtitle: 'Magyar nyelvű enciklopédia-források (CC BY-SA 4.0)',
    yearLabel: '2000 / 2021',
    summary:
      'Háttérinformációk Dubrovay László kortárs magyar zongorastílusához és az MMA-hangversenyt megszólaltató Balázs János művészi pályájához.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia (Dubrovay László)',
        url: 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Magyar Wikipédia (Balázs János)',
        url: 'https://hu.wikipedia.org/wiki/Bal%C3%A1zs_J%C3%A1nos_(zongoram%C5%B1v%C3%A9sz,_1988)',
        kind: 'wikipedia-hu',
      },
    ],
    relatedComposerId: 'dubrovay',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: ['node-liszt-academy-tradition', 'node-double-function-sonata'],
  },
  {
    id: 'wiki-work-vivaldi-four-seasons',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'A. Vivaldi: A négy évszak (Le quattro stagioni), op. 8',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1725',
    summary:
      'A négy hegedűverseny (RV 269, 315, 293, 297) tételsora, a négy eredeti olasz szonett szövege és a hangszeres programzene története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_n%C3%A9gy_%C3%A9vszak_(Vivaldi)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Four_Seasons_(Vivaldi)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'vivaldi',
    relatedWorkIds: ['vivaldi-four-seasons'],
    relatedConceptIds: ['node-baroque-ritornello-program-music', 'node-string-techniques'],
  },
  {
    id: 'wiki-work-haydn-sym94',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'J. Haydn: 94. (G-dúr) „Üstdob-szimfónia”, Hob. I:94',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1791',
    summary:
      'Az 1791-es londoni szimfónia keletkezése, 1792-es ősbemutatója, a híres II. tétel üstdobütésének története és formai szerkezete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._94_(Haydn)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'haydn',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: ['node-classical-surprise-variation', 'node-sonata-slow-intro'],
  },
  {
    id: 'wiki-work-bach-bwv248',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'J. S. Bach: Karácsonyi oratórium, BWV 248',
    subtitle: 'Angol műszócikk és magyar oratórium-háttér (CC BY-SA 4.0)',
    yearLabel: '1734',
    summary:
      'A hat ünnepi kantáta 1734-35-ös lipcsei bemutatója, paródiaforrásai (BWV 213, 214) és az evangélikus oratórium műfajtörténete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia (Christmas Oratorio)',
        url: 'https://en.wikipedia.org/wiki/Christmas_Oratorio',
        kind: 'wikipedia-en',
      },
      {
        label: 'Magyar Wikipédia (Oratórium)',
        url: 'https://hu.wikipedia.org/wiki/Orat%C3%B3rium',
        kind: 'wikipedia-hu',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv248'],
    relatedConceptIds: ['node-oratorio-parody-chorale', 'node-baroque-ritornello-program-music'],
  },
  {
    id: 'wiki-work-corelli-op6-8',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'A. Corelli: g-moll „Karácsonyi concerto”, op. 6 Nr. 8',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1714',
    summary:
      'A „Fatto per la notte di Natale” concerto grosso története, tételsora és a záró G-dúr Pastorale ad libitum hagyománya.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Christmas_Concerto',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  // Wave 9B: 10 New Performers
  {
    id: 'wiki-performer-luciano-pavarotti',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Luciano Pavarotti (tenor)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1935 - 2007',
    summary:
      'A világhírű modenai olasz tenor operapályája, Puccini-szerepei és 1993-as Central Park-i koncertje.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Luciano_Pavarotti',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Luciano_Pavarotti',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'luciano-pavarotti',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-placido-domingo',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Plácido Domingo (tenor)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1941',
    summary:
      'A spanyol operaénekes és karmester több mint százötven operaszerepet átfogó pályája, köztük az 1976-os római Tosca-film.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Pl%C3%A1cido_Domingo',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Pl%C3%A1cido_Domingo',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'placido-domingo',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-balazs-janos',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Balázs János (zongoraművész)',
    subtitle: 'Magyar nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1988',
    summary:
      'A Kossuth- és Liszt-díjas magyar zongoraművész pályája, a Cziffra Fesztivál és a budapesti Zeneakadémia parafrázis-hagyománya.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bal%C3%A1zs_J%C3%A1nos_(zongoram%C5%B1v%C3%A9sz,_1988)',
        kind: 'wikipedia-hu',
      },
    ],
    relatedPerformerId: 'balazs-janos',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  {
    id: 'wiki-performer-janine-jansen',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Janine Jansen (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1978',
    summary:
      'A holland hegedűművész nemzetközi szólistapályája, utrechti kamarazenei fesztiválja és Vivaldi-felvételei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Janine_Jansen',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'janine-jansen',
    relatedWorkIds: ['vivaldi-four-seasons'],
    relatedConceptIds: ['node-baroque-ritornello-program-music'],
  },
  {
    id: 'wiki-performer-voices-of-music',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Voices of Music: historikus régizenei előadásmód',
    subtitle: 'Angol nyelvű háttér-szócikk a korabeli hangszeres gyakorlatról (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2007',
    summary:
      'A bélhúros, barokk vonós és basso continuós historikus előadási gyakorlat (Historically Informed Performance) háttere a Voices of Music felvételeihez.',
    externalLinks: [
      {
        label: 'Historikus előadásmód (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Historically_informed_performance',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'voices-of-music',
    relatedWorkIds: ['vivaldi-four-seasons', 'corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale', 'node-baroque-ritornello-program-music'],
  },
  {
    id: 'wiki-performer-adam-fischer',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Fischer Ádám (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1949',
    summary:
      'A Kossuth-díjas magyar karmester Haydn-összkiadása, a Danish Chamber Orchestra élén végzett munkája és nemzetközi operapályája.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Fischer_%C3%81d%C3%A1m',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/%C3%81d%C3%A1m_Fischer',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'adam-fischer',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: ['node-classical-surprise-variation', 'node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-andris-nelsons',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Andris Nelsons (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1978',
    summary:
      'A rigai születésű karmester bostoni (BSO), lipcsei (Gewandhausorchester) és luzerni fesztiválkoncertjei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andris_Nelsons',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'andris-nelsons',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-shunske-sato',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Shunske Sato (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1984',
    summary:
      'A japán-holland historikus hegedűművész munkássága a Netherlands Bach Society (All of Bach) és a Concerto Köln élén.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Shunske_Sato',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'shunske-sato',
    relatedWorkIds: ['bach-bwv248'],
    relatedConceptIds: ['node-oratorio-parody-chorale'],
  },
  {
    id: 'wiki-performer-john-eliot-gardiner',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Sir John Eliot Gardiner (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1943',
    summary:
      'A Monteverdi Choir és az English Baroque Soloists alapítójának régizenei életműve és Bach-kantátazarándoklata.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/John_Eliot_Gardiner',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'john-eliot-gardiner',
    relatedWorkIds: ['bach-bwv248'],
    relatedConceptIds: ['node-oratorio-parody-chorale'],
  },
  {
    id: 'wiki-performer-hr-sinfonieorchester-baroque',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'hr-Sinfonieorchester (Frankfurt Radio Symphony)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1929',
    summary:
      'A Frankfurti Rádió Szimfonikus Zenekarának története, vezető karmesterei és szabadon hozzáférhető koncertarchívuma.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Frankfurt_Radio_Symphony',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'hr-sinfonieorchester-baroque',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  // Wave 14: 3 New Composers
  {
    id: 'wiki-composer-stravinsky',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző és karmester',
    title: 'Igor Stravinsky (1882 - 1971)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1882 - 1971',
    summary:
      'Igor Sztravinszkij orosz balettkorszaka (Tavaszi áldozat), neoklasszicista és szeriális alkotásai, valamint saját műveinek karmesteri lemezöröksége.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Igor_Stravinsky',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Igor_Stravinsky',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'stravinsky',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'wiki-composer-mussorgsky',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Modeszt Petrovics Muszorgszkij (1839 - 1881)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1839 - 1881',
    summary:
      'Az orosz „Ötök” realista zeneszerzőjének élete, a Borisz Godunov és az 1874-es Egy kiállítás képei zongoraciklus keletkezéstörténete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Modeszt_Petrovics_Muszorgszkij',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Modest_Mussorgsky',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mussorgsky',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'wiki-composer-ravel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző és hangszerelő',
    title: 'Maurice Ravel (1875 - 1937)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1875 - 1937',
    summary:
      'A francia mester pályája, zongora- és zenekari életműve (Daphnis et Chloé, Boléro), valamint Muszorgszkij Egy kiállítás képei című művének 1922-es hangszerelése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Maurice_Ravel',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Maurice_Ravel',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'ravel',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: ['node-orchestration-promenade-pictures'],
  },
  // Wave 14: 3 New Works
  {
    id: 'wiki-work-stravinsky-sacre',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'I. Stravinsky: Tavaszi áldozat (Le Sacre du printemps)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1913',
    summary:
      'Az 1913-as párizsi Orosz Balett-bemutató botránya, Nyikolaj Rerih és Vaszlav Nyizsinszkij közreműködése, a két felvonás felépítése és a mű 20. századi hatása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Tavaszi_%C3%A1ldozat',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Rite_of_Spring',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'stravinsky',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'wiki-work-mussorgsky-pictures',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'M. Muszorgszkij - M. Ravel: Egy kiállítás képei',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1874 / 1922',
    summary:
      'Viktor Hartmann 1874-es emlékkiállításának festményei és tervei, a tíz kép és a Promenádok sorrendje, valamint Maurice Ravel 1922-es zenekari hangszerelése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Egy_ki%C3%A1ll%C3%ADt%C3%A1s_k%C3%A9pei',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Pictures_at_an_Exhibition',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mussorgsky',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'wiki-work-bach-bwv988',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'J. S. Bach: Goldberg-variációk, BWV 988',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1741',
    summary:
      'A Clavier-Übung IV. kötetének 1741-es megjelenése, a 32 ütemes Ária basszusváza, a harminc variáció kánonrendje és az előadástörténet.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Goldberg-vari%C3%A1ci%C3%B3k_(Bach)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Goldberg_Variations',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: [
      'node-goldberg-canon-architecture',
      'node-chaconne-vs-passacaglia',
    ],
  },
  // Wave 14: 7 New Performers
  {
    id: 'wiki-performer-bernstein',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Leonard Bernstein (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1918 - 1990',
    summary:
      'A világhírű amerikai karmester, zeneszerző és zenepedagógus pályája a New York Philharmonic és európai zenekarok élén.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Leonard_Bernstein',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Leonard_Bernstein',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bernstein',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-solti',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Solti György / Sir Georg Solti (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1912 - 1997',
    summary:
      'A budapesti Zeneakadémián nevelkedett, 31-szeres Grammy-díjas magyar-brit karmester élete a Covent Gardentől a Chicago Symphony Orchestra aranykoráig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Solti_Gy%C3%B6rgy',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Georg_Solti',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'solti',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'wiki-performer-schiff',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Schiff András / Sir András Schiff (zongoraművész)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1953',
    summary:
      'A Kossuth-díjas magyar-brit zongoraművész és karmester zeneakadémiai gyökerei, nemzetközi karrierje és korszakos Bach-felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Schiff_Andr%C3%A1s',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andr%C3%A1s_Schiff',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'schiff',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: ['node-goldberg-canon-architecture'],
  },
  {
    id: 'wiki-performer-ishizaka',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Kimiko Ishizaka (zongoraművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1976',
    summary:
      'A német-japán zongoraművész pályája és a közkinccsé tett (CC0) Open Goldberg Variations projekt története.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Kimiko_Ishizaka',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ishizaka',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: ['node-goldberg-canon-architecture'],
  },
  {
    id: 'wiki-performer-bychkov',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Semyon Bychkov (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1952',
    summary:
      'A szentpétervári Muszin-iskolából induló karmester párizsi, kölni és prágai (Cseh Filharmonikusok) munkássága.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Semyon_Bychkov_(conductor)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bychkov',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: ['node-orchestration-promenade-pictures'],
  },
  {
    id: 'wiki-performer-altinoglu',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Alain Altinoglu (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1975',
    summary:
      'A francia karmester párizsi tanulmányai, a brüsszeli La Monnaie és a frankfurti hr-Sinfonieorchester élén végzett munkája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Alain_Altinoglu',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'altinoglu',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: ['node-orchestration-promenade-pictures'],
  },
  {
    id: 'wiki-performer-fedoseyev',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Vladimir Fedoseyev (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1932',
    summary:
      'Az orosz karmester fél évszázados pályája a moszkvai Csajkovszkij Szimfonikus Zenekar és a Bécsi Szimfonikusok élén.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Vladimir_Fedoseyev',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'fedoseyev',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: ['node-orchestration-promenade-pictures'],
  },
  // Wave 18: 3 New Composers
  {
    id: 'wiki-composer-vaughan-williams',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Ralph Vaughan Williams (1872 - 1958)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1872 - 1958',
    summary:
      'A 20. századi angol zenei reneszánsz központi mesterének élete, népdalgyűjtései, szimfóniái és A felröppenő pacsirta keletkezéstörténete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Ralph_Vaughan_Williams',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ralph_Vaughan_Williams',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'vaughan-williams',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: [
      'node-english-pastoral-modality',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-composer-mozart',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Wolfgang Amadeus Mozart (1756 - 1791)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1756 - 1791',
    summary:
      'A bécsi klasszika géniuszának salzburgi és bécsi évei, több mint hatszáz művet átfogó Köchel-jegyzéke és 1791-es kései mesterművei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: [
      'node-classical-motet-sotto-voce',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-composer-max-richter',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Max Richter (szül. 1966)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1966',
    summary:
      'A német-brit posztminimalista zeneszerző pályája Luciano Berio műhelyétől a The Blue Notebooks, a Sleep és a 2012-es Recomposed világsikeréig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Max_Richter',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Max_Richter',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'max-richter',
    relatedWorkIds: ['richter-recomposed'],
    relatedConceptIds: ['node-postminimalism-recomposition'],
  },
  // Wave 18: 3 New Works
  {
    id: 'wiki-work-vaughan-williams-lark',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'R. Vaughan Williams: A felröppenő pacsirta (The Lark Ascending)',
    subtitle: 'Angol műszócikk és magyar szerzői háttér (CC BY-SA 4.0)',
    yearLabel: '1914 / 1920',
    summary:
      'George Meredith versének hatása, az 1914-es és 1920-as változat, Marie Hall ősbemutatója és a mű modális-pentaton szerkezete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia (The Lark Ascending)',
        url: 'https://en.wikipedia.org/wiki/The_Lark_Ascending_(Vaughan_Williams)',
        kind: 'wikipedia-en',
      },
      {
        label: 'Magyar Wikipédia (Vaughan Williams)',
        url: 'https://hu.wikipedia.org/wiki/Ralph_Vaughan_Williams',
        kind: 'wikipedia-hu',
      },
    ],
    relatedComposerId: 'vaughan-williams',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: [
      'node-english-pastoral-modality',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-work-mozart-ave-verum',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'W. A. Mozart: Ave verum corpus, K. 618',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1791',
    summary:
      'A 46 ütemes D-dúr motetta 1791. június 17-i badeni keletkezése, Anton Stoll kántor alakja, latin himnuszszövege és utóélete (köztük Liszt Ferenc átirata).',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Ave_verum_corpus_(Mozart)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ave_verum_corpus_(Mozart)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: [
      'node-classical-motet-sotto-voce',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-work-richter-recomposed',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Max Richter: Recomposed (Vivaldi - A négy évszak)',
    subtitle: 'Angol műszócikk és magyar szerzői háttér (CC BY-SA 4.0)',
    yearLabel: '2012',
    summary:
      'A 2012-es Deutsche Grammophon Recomposed album keletkezése, Daniel Hope ősbemutatója és a Vivaldi-partitúra 25%-ából épített posztminimalista szerkezet.',
    externalLinks: [
      {
        label: 'Angol Wikipédia (Recomposed)',
        url: 'https://en.wikipedia.org/wiki/Recomposed_by_Max_Richter:_Vivaldi_%E2%80%93_The_Four_Seasons',
        kind: 'wikipedia-en',
      },
      {
        label: 'Magyar Wikipédia (Max Richter)',
        url: 'https://hu.wikipedia.org/wiki/Max_Richter',
        kind: 'wikipedia-hu',
      },
    ],
    relatedComposerId: 'max-richter',
    relatedWorkIds: ['richter-recomposed'],
    relatedConceptIds: [
      'node-postminimalism-recomposition',
      'node-baroque-ritornello-program-music',
    ],
  },
  // Wave 18: 10 New Performers
  {
    id: 'wiki-performer-tasmin-little',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Tasmin Little (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1965',
    summary:
      'A brit hegedűművész pályája, Chandos lemezfelvételei és angol hegedűrepertoárja (Vaughan Williams, Elgar, Delius).',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Tasmin_Little',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'tasmin-little',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-andrew-davis',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Sir Andrew Davis (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1944 - 2024',
    summary:
      'A brit karmester munkássága a BBC Symphony Orchestra, a Toronto Symphony, a Glyndebourne és a BBC Philharmonic élén.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andrew_Davis_(conductor)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'andrew-davis',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-iona-brown',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Iona Brown (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1941 - 2004',
    summary:
      'Az Academy of St Martin in the Fields legendás szólóhegedűse és az 1972-es etalon The Lark Ascending felvétel szólistája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Iona_Brown',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'iona-brown',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-neville-marriner',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Sir Neville Marriner (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1924 - 2016',
    summary:
      'Az Academy of St Martin in the Fields alapítójának hat évtizedes karmesteri pályája és több száz lemezfelvétele.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Neville_Marriner',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'neville-marriner',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-hilary-hahn',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Hilary Hahn (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1979',
    summary:
      'A háromszoros Grammy-díjas amerikai hegedűművész pályája, Bach- és 20. századi versenymű-felvételei és nemzetközi koncertjei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hilary_Hahn',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'hilary-hahn',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-stephen-cleobury',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Sir Stephen Cleobury (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1948 - 2019',
    summary:
      "A Choir of King's College, Cambridge harminchét éven át működő karnagyának élete és kórusművészeti öröksége.",
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Stephen_Cleobury',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'stephen-cleobury',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: ['node-classical-motet-sotto-voce'],
  },
  {
    id: 'wiki-performer-kirill-petrenko',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Kirill Petrenko (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1972',
    summary:
      'A Berlini Filharmonikusok vezető karmesterének bécsi tanulmányai, müncheni operaházi évei és 2023-as barcelonai Europakonzertje.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Kirill_Petrenko',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'kirill-petrenko',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: ['node-classical-motet-sotto-voce'],
  },
  {
    id: 'wiki-performer-seraphic-fire',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Seraphic Fire (kamarakórus)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2002',
    summary:
      'A miami professzionális amerikai kamarakórus története, Grammy-jelölt lemezei és áttetsző vokális hangzásideálja.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Seraphic_Fire',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'seraphic-fire',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: ['node-classical-motet-sotto-voce'],
  },
  {
    id: 'wiki-performer-daniel-hope',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Daniel Hope (hegedűművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1973',
    summary:
      'A brit-ír hegedűművész pályája Yehudi Menuhin pártfogoltjaként, a Zürcher Kammerorchester élén és Max Richter Recomposed albumának szólistájaként.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Daniel_Hope_(violinist)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'daniel-hope',
    relatedWorkIds: ['richter-recomposed'],
    relatedConceptIds: ['node-postminimalism-recomposition'],
  },
  {
    id: 'wiki-performer-unsung-collective',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'The Unsung Collective: Recomposed élő és kottás előadás',
    subtitle: 'Angol nyelvű háttér-szócikk a 2012-es Recomposed ciklusról (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2020',
    summary:
      'Háttérforrás a harlemi The Unsung Collective kamarazenekar 2022-es élő és szinkronizált partitúravideós Max Richter-előadásához.',
    externalLinks: [
      {
        label: 'Recomposed (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Recomposed_by_Max_Richter:_Vivaldi_%E2%80%93_The_Four_Seasons',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'unsung-collective',
    relatedWorkIds: ['richter-recomposed'],
    relatedConceptIds: ['node-postminimalism-recomposition'],
  },
  // Wave 20: 5 New Composers (EN + HU)
  {
    id: 'wiki-composer-kodaly',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Kodály Zoltán (1882 - 1967)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1882 - 1967',
    summary:
      'Kodály Zoltán galántai gyermekévei, népzenekutatása Bartók Bélával, a Háry János, a Galántai táncok és a világhírű Kodály-koncepció áttekintése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Kod%C3%A1ly_Zolt%C3%A1n',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Zolt%C3%A1n_Kod%C3%A1ly',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'kodaly',
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-composer-leontovych',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Mykola Leontovych (1877 - 1921)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1877 - 1921',
    summary:
      'Az ukrán kórusmester és népzenekutató életpályája, több mint százötven népdalfeldolgozása és a világhírű Scsedrik (Carol of the Bells) története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Mikola_Dmitrovics_Leontovics',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Mykola_Leontovych',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'leontovych',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-composer-tchaikovsky',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Pjotr Iljics Csajkovszkij (1840 - 1893)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1840 - 1893',
    summary:
      'Csajkovszkij szentpétervári és moszkvai pályája, szimfóniái, versenyművei és három korszakalkotó klasszikus balettje (köztük A diótörő).',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Pjotr_Iljics_Csajkovszkij',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Pyotr_Ilyich_Tchaikovsky',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'tchaikovsky',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: [
      'node-ballet-suite-celesta-tchaikovsky',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-composer-handel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Georg Friedrich Händel (1685 - 1759)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1685 - 1759',
    summary:
      'Händel hallei, hamburgi, itáliai és londoni pályája, több mint negyven olasz operája, valamint az angol oratórium és a Messiás megteremtése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Georg_Friedrich_H%C3%A4ndel',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/George_Frideric_Handel',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah', 'handel-messiah-part1'],
    relatedConceptIds: [
      'node-baroque-oratorio-chorus-handel',
      'node-oratorio-parody-chorale',
    ],
  },
  {
    id: 'wiki-composer-gruber',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Franz Xaver Gruber (1787 - 1863)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1787 - 1863',
    summary:
      'Az arnsdorfi, oberndorfi és halleini osztrák kántor-orgonista élete, egyházzenei munkássága és a Stille Nacht (Csendes éj) 1818-as születése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Franz_Xaver_Gruber',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Franz_Xaver_Gruber',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'gruber',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-concerto-grosso-pastorale',
    ],
  },
  // Wave 20: 6 New Works (EN + HU where verified)
  {
    id: 'wiki-work-leontovych-carol',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Leontovych: Carol of the Bells (Scsedrik / Shchedryk)',
    subtitle: 'Angol nyelvű enciklopédia-szócikkek (CC BY-SA 4.0)',
    yearLabel: '1916',
    summary:
      'Az 1916-os kijevi Scsedrik ukrán népdalfeldolgozás és Peter J. Wilhousky 1936-os angol Carol of the Bells változatának zenetörténeti háttere.',
    externalLinks: [
      {
        label: 'Carol of the Bells (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Carol_of_the_Bells',
        kind: 'wikipedia-en',
      },
      {
        label: 'Shchedryk (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Shchedryk_(song)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'leontovych',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-passacaglia-ostinato',
    ],
  },
  {
    id: 'wiki-work-kodaly-galanta',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Kodály Zoltán: Galántai táncok (1933)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1933',
    summary:
      'A Budapesti Filharmóniai Társaság 80. jubileumára írt Galántai táncok 1800 körüli verbunkos-forrásai, felépítése és 1933-as ősbemutatója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gal%C3%A1ntai_t%C3%A1ncok',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dances_of_Gal%C3%A1nta',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'kodaly',
    relatedWorkIds: ['kodaly-galanta'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'wiki-work-kodaly-hary-janos',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Kodály Zoltán: Háry János és Háry János-szvit, op. 15',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1927',
    summary:
      'Az 1926-os operaházi daljáték és az 1927-es hattételes zenekari szvit (zenekari tüsszentés, Bécsi harangjáték, cimbalmos Dal és Intermezzo) története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/H%C3%A1ry_J%C3%A1nos_(dalj%C3%A1t%C3%A9k)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/H%C3%A1ry_J%C3%A1nos',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'kodaly',
    relatedWorkIds: ['kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-orchestration-promenade-pictures',
    ],
  },
  {
    id: 'wiki-work-tchaikovsky-nutcracker',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Csajkovszkij: A diótörő és A diótörő-szvit, op. 71a',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1892',
    summary:
      'Az 1892-es szentpétervári mesebalett és az op. 71a nyolcrészes koncertszvit keletkezéstörténete, hangszerelése és a cseleszta világpremierje.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_di%C3%B3t%C3%B6r%C5%91',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Nutcracker',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'tchaikovsky',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: [
      'node-ballet-suite-celesta-tchaikovsky',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-work-handel-messiah',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'G. F. Händel: Messiás (Messiah), HWV 56',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1741',
    summary:
      'Händel 1741-es oratóriumának 24 napos megkomponálása, az 1742-es dublini bemutató, Charles Jennens bibliai szövegkönyve és a Halleluja kórus története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Messi%C3%A1s_(H%C3%A4ndel)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Messiah_(Handel)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah'],
    relatedConceptIds: [
      'node-baroque-oratorio-chorus-handel',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'wiki-work-gruber-silent-night',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'F. X. Gruber - J. Mohr: Csendes éj (Stille Nacht)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1818',
    summary:
      'Az 1818. december 24-i oberndorfi ősbemutató, a tiroli énekescsaládok európai turnéja, a több mint 300 nyelvű fordítás és az UNESCO-örökségi elismerés.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Csendes_%C3%A9j_(dal)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Silent_Night',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'gruber',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-concerto-grosso-pastorale',
    ],
  },
  // Wave 20: 15 New Performers
  {
    id: 'wiki-performer-jean-rondeau',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Jean Rondeau (csembalóművész)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1991',
    summary:
      'A brugge-i győztes francia csembalóművész pályája és kétmanuálos Bach Goldberg-variációk (BWV 988) tolmácsolásai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Jean_Rondeau_(musician)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'jean-rondeau',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: ['node-goldberg-canon-architecture'],
  },
  {
    id: 'wiki-performer-glenn-gould',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Glenn Gould (zongoraművész)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1932 - 1982',
    summary:
      'A legendás kanadai zongoraművész életrajza, stúdióesztétikája, valamint 1955-ös és 1981-es korszakalkotó Goldberg-variációk felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Glenn_Gould',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Glenn_Gould',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'glenn-gould',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: ['node-goldberg-canon-architecture'],
  },
  {
    id: 'wiki-performer-ivan-fischer',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Fischer Iván (karmester)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1951',
    summary:
      'A Kossuth-díjas magyar karmester pályája, a Budapesti Fesztiválzenekar 1983-as megalapítása és nemzetközi Kodály- és Bartók-felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Fischer_Iv%C3%A1n',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Iv%C3%A1n_Fischer',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ivan-fischer',
    relatedWorkIds: ['kodaly-galanta'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'wiki-performer-john-williams',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'John Williams (karmester és zeneszerző)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1932',
    summary:
      'Az ötszörös Oscar-díjas zeneszerző és a Boston Pops egykori karmesterének pályafutása, valamint 1990-es Home Alone Carol of the Bells hangszerelése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/John_Williams_(zeneszerz%C5%91)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/John_Williams',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'john-williams',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'wiki-performer-voces8',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'VOCES8 (brit vokálegyüttes)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2005',
    summary:
      'A Grammy-jelölt londoni nyolctagú a cappella együttes története, nemzetközi kórusprogramja és korhű barokk Händel-előadása.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/VOCES8',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'voces8',
    relatedWorkIds: ['handel-messiah'],
    relatedConceptIds: ['node-baroque-oratorio-chorus-handel'],
  },
  {
    id: 'wiki-performer-vienna-boys-choir',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Bécsi Fiúkórus (Wiener Sängerknaben)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1498',
    summary:
      'Az 1498-ban alapított bécsi fiúkórus ötszáz éves története, klasszikus zenei kapcsolatai és autentikus Stille Nacht karácsonyi hagyománya.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/B%C3%A9csi_Fi%C3%BAk%C3%B3rus',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: "https://en.wikipedia.org/wiki/Vienna_Boys'_Choir",
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'vienna-boys-choir',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'wiki-performer-pentatonix',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Pentatonix (modern a cappella együttes)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2011',
    summary:
      'A háromszoros Grammy-díjas amerikai vokálegyüttes története és világsikerű 2012-es Carol of the Bells a cappella feldolgozása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Pentatonix',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Pentatonix',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'pentatonix',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'wiki-performer-constantinos-carydis',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Constantinos Carydis (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1974',
    summary:
      'Az athéni születésű görög karmester európai operaházi és szimfonikus pályája, valamint 2024-es frankfurti Galántai táncok koncertje.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Constantinos_Carydis',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'constantinos-carydis',
    relatedWorkIds: ['kodaly-galanta'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'wiki-performer-juraj-valcuha',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadó',
    title: 'Juraj Valčuha (karmester)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1976',
    summary:
      'A pozsonyi születésű szlovák karmester (a Houston Symphony zeneigazgatója) cimbalomtanulmányai és frankfurti Háry János-szvit előadása.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Juraj_Val%C4%8Duha',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'juraj-valcuha',
    relatedWorkIds: ['kodaly-hary-janos'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'wiki-performer-michal-nesterowicz',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Michał Nesterowicz (karmesteri és bázeli zenekari háttér)',
    subtitle: 'Angol nyelvű zenekari háttér-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1974',
    summary:
      'A lengyel karmester európai szimfonikus működésének háttere (Sinfonieorchester Basel és frankfurti A diótörő-szvit koncertfelvétel).',
    externalLinks: [
      {
        label: 'Sinfonieorchester Basel (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Sinfonieorchester_Basel',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'michal-nesterowicz',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'wiki-performer-royal-choral-society',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Royal Choral Society (London)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1871',
    summary:
      'Az 1871-ben a Royal Albert Hall megnyitására alapított londoni oratóriumkórus története és több mint 150 éves Messiás-hagyománya.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Royal_Choral_Society',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'royal-choral-society',
    relatedWorkIds: ['handel-messiah'],
    relatedConceptIds: ['node-baroque-oratorio-chorus-handel'],
  },
  {
    id: 'wiki-performer-kings-singers',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: "The King's Singers (brit a cappella együttes)",
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1968',
    summary:
      "A cambridge-i King's College-ból 1968-ban indult kétszeres Grammy-díjas hattagú a cappella együttes története és karácsonyi lemezkánonja.",
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: "https://en.wikipedia.org/wiki/The_King's_Singers",
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'kings-singers',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: ['node-classical-motet-sotto-voce'],
  },
  {
    id: 'wiki-performer-ukrainian-choir-shchedryk',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Ukrán kórus (eredeti Scsedrik, 1916-os hagyomány)',
    subtitle: 'Angol nyelvű mű- és előadástörténeti szócikk (CC BY-SA 4.0)',
    yearLabel: '1916',
    summary:
      'Háttérforrás az eredeti ukrán nyelvű Scsedrik 1916-os kijevi bemutatójához és az Ukrán Köztársasági Kórus történelmi turnéjához.',
    externalLinks: [
      {
        label: 'Shchedryk (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Shchedryk_(song)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ukrainian-choir-shchedryk',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'wiki-performer-altoclef-score-vpo',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Partitúra-háttér',
    title: 'Szinkronizált zenekari partitúravideó (A diótörő-szvit)',
    subtitle: 'Angol nyelvű mű- és hangszerelési háttér-szócikk (CC BY-SA 4.0)',
    yearLabel: '1892',
    summary:
      'Enciklopédikus háttér Csajkovszkij A diótörő-szvitjének teljes zenekari partitúravideóval kísért hangszerelés-elemzéséhez.',
    externalLinks: [
      {
        label: 'The Nutcracker (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/The_Nutcracker',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'altoclef-score-vpo',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'wiki-performer-ms-scores-orchestra',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Partitúra-háttér',
    title: 'Szinkronizált zenekari partitúravideó (Háry János-szvit)',
    subtitle: 'Angol nyelvű mű- és hangszerelési háttér-szócikk (CC BY-SA 4.0)',
    yearLabel: '1927',
    summary:
      'Enciklopédikus háttér Kodály Zoltán 1927-es Háry János-szvitjének teljes zenekari partitúrával követhető elemzéséhez.',
    externalLinks: [
      {
        label: 'Háry János (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/H%C3%A1ry_J%C3%A1nos',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ms-scores-orchestra',
    relatedWorkIds: ['kodaly-hary-janos'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  // Wave 25: +2 Composers, +6 Works, +10 Performers
  {
    id: 'wiki-composer-telemann',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Georg Philipp Telemann (1681 - 1767)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1681 - 1767',
    summary:
      'A késő barokk és a gáláns stílus legtermékenyebb német mesterének magdeburgi, lipcsei, frankfurti és hamburgi életútja, műjegyzéke és kortársi kapcsolatai Bachhal és Händellel.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Georg_Philipp_Telemann',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Georg_Philipp_Telemann',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-trumpet-d', 'telemann-hirten'],
    relatedConceptIds: [
      'node-clarino-baroque-trumpet-telemann',
      'node-oratorio-parody-chorale',
    ],
  },
  {
    id: 'wiki-composer-adam',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Adolphe Adam (1803 - 1856)',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1803 - 1856',
    summary:
      'A párizsi romantikus balett (Giselle), az opéra-comique és az 1847-es Cantique de Noël (O Holy Night) francia zeneszerzőjének életrajza és munkássága.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Adolphe_Adam',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Adolphe_Adam',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'adam',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk', 'node-rubato-agogics'],
  },
  {
    id: 'wiki-work-handel-messiah-part1',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'G. F. Händel: Messiás, HWV 56 - I. (Karácsonyi) rész',
    subtitle: 'Angol és magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1741',
    summary:
      'A Messiás teljes karácsonyi I. részének tételfelépítése az e-moll Francia nyitánytól és a Comfort ye áriától a For unto us a Child is born, Pifa és Glory to God tételekig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Messi%C3%A1s_(H%C3%A4ndel)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Messiah_(Handel)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedConceptIds: [
      'node-messiah-part1-prophecy-pastorale',
      'node-baroque-oratorio-chorus-handel',
    ],
  },
  {
    id: 'wiki-work-telemann-trumpet-d',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'G. Ph. Telemann: D-dúr trombitaverseny, TWV 51:D7 (műjegyzék és clarino)',
    subtitle: 'Angol nyelvű műjegyzéki és hangszertörténeti szócikkek (CC BY-SA 4.0)',
    yearLabel: '1714',
    summary:
      'Enciklopédikus háttér Telemann hangszeres versenyműveihez (TWV 51) és a szelepek nélküli barokk clarino-natúrtrombita akusztikájához.',
    externalLinks: [
      {
        label: 'Telemann műjegyzék (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/List_of_compositions_by_Georg_Philipp_Telemann',
        kind: 'wikipedia-en',
      },
      {
        label: 'Baroque trumpet (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Baroque_trumpet',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'wiki-work-telemann-hirten',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'G. Ph. Telemann: A pásztorok a betlehemi jászolnál (TWV 1:797)',
    subtitle: 'Angol nyelvű zeneszerzői és szövegírói szócikkek (CC BY-SA 4.0)',
    yearLabel: '1759',
    summary:
      'Történeti háttér Telemann 1759-es hamburgi karácsonyi pásztorkantátájához és szövegírójához, Karl Wilhelm Ramlerhez.',
    externalLinks: [
      {
        label: 'Georg Philipp Telemann (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Georg_Philipp_Telemann',
        kind: 'wikipedia-en',
      },
      {
        label: 'Karl Wilhelm Ramler (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Karl_Wilhelm_Ramler',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-hirten'],
    relatedConceptIds: [
      'node-oratorio-parody-chorale',
      'node-concerto-grosso-pastorale',
    ],
  },
  {
    id: 'wiki-work-bach-bwv243',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'J. S. Bach: Magnificat D-dúr, BWV 243',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1723 / 1733',
    summary:
      'Bach 1723-as Esz-dúr karácsonyi ősváltozatának (BWV 243a) és 1733-as D-dúr átdolgozásának (BWV 243) keletkezéstörténete, tételszerkezete és ötszólamú polifóniája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Magnificat_(Bach)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: ['node-magnificat-five-voice-polyphony'],
  },
  {
    id: 'wiki-work-bach-bwv140',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'J. S. Bach: Wachet auf, ruft uns die Stimme, BWV 140',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1731',
    summary:
      'Bach 1731. november 25-én bemutatott szimmetrikus korálkantátájának története, Philipp Nicolai 1599-es éneke, a violino piccolo és a BWV 645 Schübler-orgonaátirat.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Wachet_auf,_ruft_uns_die_Stimme,_BWV_140',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv140'],
    relatedConceptIds: ['node-chorale-cantata-wachet-auf'],
  },
  {
    id: 'wiki-work-adam-o-holy-night',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Adolphe Adam: O Holy Night (Cantique de Noël)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1847',
    summary:
      'Placide Cappeau 1847-es francia verse, Adolphe Adam dallama, John Sullivan Dwight 1855-ös angol fordítása és Reginald Fessenden 1906-os történelmi karácsonyi rádióadása.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/O_Holy_Night',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'adam',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'wiki-performer-american-bach-soloists',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'American Bach Soloists (San Francisco)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1989',
    summary:
      'Jeffrey Thomas San Franciscó-i korabeli hangszeres barokk zenekarának és énekkarának története és Grace Cathedral Messiás-hagyománya.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/American_Bach_Soloists',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'american-bach-soloists',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedConceptIds: ['node-messiah-part1-prophecy-pastorale'],
  },
  {
    id: 'wiki-performer-academy-of-ancient-music',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Academy of Ancient Music (Cambridge / London)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1973',
    summary:
      'A Christopher Hogwood által 1973-ban újjáalapított világhírű brit korabeli hangszeres régizenei zenekar története és diszkográfiája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Academy_of_Ancient_Music',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'academy-of-ancient-music',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedConceptIds: ['node-messiah-part1-prophecy-pastorale'],
  },
  {
    id: 'wiki-performer-brabants-kamerorkest',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Brabants Kamerorkest és Huug Steketee (Telemann partitúravideó)',
    subtitle: 'Angol nyelvű zeneszerzői háttér-szócikk (CC BY-SA 4.0)',
    yearLabel: '1714 / 2010',
    summary:
      'Enciklopédikus háttér Georg Philipp Telemann D-dúr trombitaversenyének szinkronizált kottás előadásához.',
    externalLinks: [
      {
        label: 'Georg Philipp Telemann (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Georg_Philipp_Telemann',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'brabants-kamerorkest',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'wiki-performer-telemann-score-ensemble',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Barokk kamaraegyüttes (Clarino-trombita előadási hagyomány)',
    subtitle: 'Angol nyelvű hangszertörténeti szócikk (CC BY-SA 4.0)',
    yearLabel: '2020',
    summary:
      'Háttérforrás a barokk natúrtrombita (clarino) és a kamarazenei basso continuo játék hagyományához Telemann D-dúr versenyművében.',
    externalLinks: [
      {
        label: 'Baroque trumpet (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Baroque_trumpet',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'telemann-score-ensemble',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'wiki-performer-ludger-remy',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Ludger Rémy (1949 - 2017)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1949 - 2017',
    summary:
      'A német csembalista, karmester és Telemann-kutató életútja, valamint a Telemann-Kammerorchester Michaelstein úttörő lemezfelvételei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ludger_R%C3%A9my',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ludger-remy',
    relatedWorkIds: ['telemann-hirten'],
    relatedConceptIds: ['node-oratorio-parody-chorale'],
  },
  {
    id: 'wiki-performer-jos-van-veldhoven',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Jos van Veldhoven (szül. 1952)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1952',
    summary:
      'A Netherlands Bach Society egykori művészeti vezetője és az All of Bach digitális projekt megálmodója, Bach BWV 243 és BWV 140 felvételeinek karmestere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Jos_van_Veldhoven',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'jos-van-veldhoven',
    relatedWorkIds: ['bach-bwv243', 'bach-bwv140'],
    relatedConceptIds: [
      'node-magnificat-five-voice-polyphony',
      'node-chorale-cantata-wachet-auf',
    ],
  },
  {
    id: 'wiki-performer-emmanuelle-haim',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Emmanuelle Haïm (szül. 1962)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1962',
    summary:
      "A Le Concert d'Astrée alapító francia csembalistájának és karmesterének pályája, valamint Bach D-dúr Magnificatjának frankfurti koncertelőadása.",
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Emmanuelle_Ha%C3%AFm',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'emmanuelle-haim',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: ['node-magnificat-five-voice-polyphony'],
  },
  {
    id: 'wiki-performer-emoke-barath',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán',
    title: 'Baráth Emőke (szül. 1985)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1985',
    summary:
      'A budapesti Liszt Ferenc Zeneművészeti Egyetemen nevelkedett Liszt Ferenc-díjas magyar barokk szoprán nemzetközi pályafutása és Bach-felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bar%C3%A1th_Em%C5%91ke',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Em%C5%91ke_Bar%C3%A1th',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'emoke-barath',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: ['node-magnificat-five-voice-polyphony'],
  },
  {
    id: 'wiki-performer-makris-orfelin',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Előadói háttér',
    title: 'Makris Szimfonikus Zenekar és Orfelin Kórus (BWV 140 előadás)',
    subtitle: 'Angol nyelvű kantáta háttér-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2015',
    summary:
      'Háttérforrás a belgrádi Makris Szimfonikus Zenekar és az újvidéki Orfelin Kórus Bach Wachet auf (BWV 140) koncertelőadásához.',
    externalLinks: [
      {
        label: 'Wachet auf, BWV 140 (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Wachet_auf,_ruft_uns_die_Stimme,_BWV_140',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'makris-orfelin',
    relatedWorkIds: ['bach-bwv140'],
    relatedConceptIds: ['node-chorale-cantata-wachet-auf'],
  },
  {
    id: 'wiki-performer-kings-college-choir',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: "Choir of King's College, Cambridge",
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1441',
    summary:
      "Az 1441-ben alapított cambridge-i King's College fiúkórusának története és a világhírű karácsonyi Nine Lessons and Carols szertartás hagyománya.",
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: "https://en.wikipedia.org/wiki/Choir_of_King's_College,_Cambridge",
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'kings-college-choir',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  // Wave 31: +5 Composers, +6 Works, +8 Performers
  {
    id: 'wiki-composer-prokofiev',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Szergej Prokofjev (1891 - 1953)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1891 - 1953',
    summary:
      'Szergej Prokofjev szentpétervári tanulmányai, párizsi emigrációs évei, szovjet hazatérése, balettjei (Rómeó és Júlia), szimfóniái és zongoraművei két nyelven.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Szergej_Szergejevics_Prokofjev',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sergei_Prokofiev',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'prokofiev',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'wiki-composer-wagner',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Richard Wagner (1813 - 1883)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1813 - 1883',
    summary:
      'Richard Wagner zenedrámai reformja, a Gesamtkunstwerk és a vezérmotívum rendszere, kapcsolata Liszt Ferenccel, a Trisztán és Izolda és a Bayreuthi Ünnepi Játékok története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Richard_Wagner',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Richard_Wagner',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'wagner',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'wiki-composer-richard-strauss',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Richard Strauss (1864 - 1949)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1864 - 1949',
    summary:
      'A késő romantika szimfonikus költeményeinek és operáinak mestere, Liszt és Wagner örököse, az Imígyen szóla Zarathustra, a Salome és A rózsalovag alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Richard_Strauss',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Richard_Strauss',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-zarathustra'],
    relatedConceptIds: ['node-tone-poem-bitonality-zarathustra'],
  },
  {
    id: 'wiki-composer-hans-zimmer',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Hans Zimmer (szül. 1957)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1957',
    summary:
      'A kétszeres Oscar-díjas kortárs filmzeneszerző életútja, az akusztikus nagyzenekar, a katedrális-orgona és a szintetizátorok összefonása az Interstellar és más főművek tükrében.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Hans_Zimmer',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hans_Zimmer',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hans-zimmer',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedConceptIds: ['node-film-organ-minimalism-zimmer'],
  },
  {
    id: 'wiki-composer-rachmaninoff',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Szergej Rahmanyinov (1873 - 1943)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1873 - 1943',
    summary:
      'A késő romantika orosz zeneszerzője, karmestere és 20. századi zongoravirtuóza: moszkvai indulása, a cisz-moll prelűd világsikere, zongoraversenyei és amerikai emigrációja.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Szergej_Vasziljevics_Rahmanyinov',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sergei_Rachmaninoff',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  {
    id: 'wiki-work-ravel-bolero',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Maurice Ravel: Boléro',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1928',
    summary:
      'Ravel 1928-as egytételes zenekari balettjének története, Ida Rubinstein megrendelése, a kisdob-ostinato, a 18 hangszerelési variáció és az egyetlen nagy E-dúr modulációs kirobbanás.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bol%C3%A9ro_(Ravel)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Bol%C3%A9ro',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'ravel',
    relatedWorkIds: ['ravel-bolero'],
    relatedConceptIds: ['node-bolero-ostinato-crescendo'],
  },
  {
    id: 'wiki-work-prokofiev-romeo-juliet',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Szergej Prokofjev: Rómeó és Júlia, op. 64',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1935 / 1938',
    summary:
      'Prokofjev Shakespeare-balettjének keletkezéstörténete, brnói ősbemutatója, a 2. szvit felépítése és a Montague-k és Capuletek (A lovagok tánca) vezérmotívuma.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Romeo_and_Juliet_(Prokofiev)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'prokofiev',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'wiki-work-wagner-tristan',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Richard Wagner: Trisztán és Izolda, WWV 90',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1859 / 1865',
    summary:
      'Wagner 1865-ös müncheni zenedrámájának története, a nyitó Trisztán-akkord, a végtelen dallam és a záró Szerelmi halál (Liebestod) késleltetett H-dúr feloldása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Triszt%C3%A1n_%C3%A9s_Izolda_(opera)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Tristan_und_Isolde',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'wagner',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'wiki-work-strauss-zarathustra',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Richard Strauss: Imígyen szóla Zarathustra, op. 30',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1896',
    summary:
      'Friedrich Nietzsche műve nyomán született kilencszakaszos szimfonikus költemény: a C-G-C természeti felhang-fanfártól a tizenkétfokú fúgán át a C-dúr és H-dúr bitonális zárásig.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Also_sprach_Zarathustra_(Strauss)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-zarathustra'],
    relatedConceptIds: ['node-tone-poem-bitonality-zarathustra'],
  },
  {
    id: 'wiki-work-zimmer-interstellar',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Hans Zimmer: Interstellar (filmzene és szvit)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '2014',
    summary:
      'Christopher Nolan filmjéhez komponált zene története: a londoni Temple Church 1926-os Harrison & Harrison nagyorgonája, a minimalista arpeggio-építkezés és a Cornfield Chase motívuma.',
    externalLinks: [
      {
        label: 'Csillagok között (Magyar Wikipédia)',
        url: 'https://hu.wikipedia.org/wiki/Csillagok_k%C3%B6z%C3%B6tt',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Interstellar soundtrack (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Interstellar_(soundtrack)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hans-zimmer',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedConceptIds: ['node-film-organ-minimalism-zimmer'],
  },
  {
    id: 'wiki-work-rachmaninoff-op3-2',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Műszócikk',
    title: 'Szergej Rahmanyinov: cisz-moll prelűd, op. 3 Nr. 2',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1892',
    summary:
      'Az 1892-es Morceaux de fantaisie sorozat világhírű nyitóharang-prelűdjének háromtagú formája, négyszólamú (négy sorra írt) kottázása és a szerző saját 1919-es felvétele.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Prelude_in_C-sharp_minor_(Rachmaninoff)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  {
    id: 'wiki-performer-jean-christophe-spinosi',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Jean-Christophe Spinosi (szül. 1964)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1964',
    summary:
      'A francia hegedűművész, karmester és az Ensemble Matheus alapítója, aki temperamentumos ritmikai feszességgel vezényli Ravel Boléróját.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Jean-Christophe_Spinosi',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'jean-christophe-spinosi',
    relatedWorkIds: ['ravel-bolero'],
    relatedConceptIds: ['node-bolero-ostinato-crescendo'],
  },
  {
    id: 'wiki-performer-valery-gergiev',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Valery Gergiev (szül. 1953)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1953',
    summary:
      'Az orosz szimfonikus és operarepertoár, különösen Prokofjev és a Mariinszkij-hagyomány karmesterének életrajza és a London Symphony Orchestrával készült Prokofjev-felvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Valerij_Abiszalovics_Gergijev',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Valery_Gergiev',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'valery-gergiev',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'wiki-performer-lorin-maazel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Lorin Maazel (1930 - 2014)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1930 - 2014',
    summary:
      'A Cleveland Orchestra, a Bécsi Állami Operaház és a New York Philharmonic legendás karmestere, akinek 1973-as clevelandi Prokofjev Rómeó és Júlia összfelvétele etalon.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Lorin_Maazel',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Lorin_Maazel',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'lorin-maazel',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'wiki-performer-daniel-barenboim',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Daniel Barenboim (szül. 1942)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1942',
    summary:
      'A zongoraművész és karmester több évtizedes bayreuthi Wagner-hagyománya, a Berlini Állami Operaház és a West-Eastern Divan Orchestra vezetése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Daniel_Barenboim',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Daniel_Barenboim',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'daniel-barenboim',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'wiki-performer-danish-national-symphony',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Együttes',
    title: 'Danish National Symphony Orchestra (Koppenhága)',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1925',
    summary:
      'A koppenhágai DR Koncerthuset 1925-ben alapított szimfonikus zenekara, amely világszínvonalú élő filmzenei koncertsorozataival (köztük Hans Zimmer Interstellar-szvitjével) vált híressé.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Danish_National_Symphony_Orchestra',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'danish-national-symphony',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedConceptIds: ['node-film-organ-minimalism-zimmer'],
  },
  {
    id: 'wiki-performer-richard-mcveigh',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Orgonaművész és hangszer',
    title: 'Richard McVeigh és a Salisbury-katedrális nagyorgonája',
    subtitle: 'Angol nyelvű hangszertörténeti és helyszín-szócikkek (CC BY-SA 4.0)',
    yearLabel: 'Salisbury / Father Willis',
    summary:
      'Háttérforrások a brit katedrális-orgona hagyományhoz és a Salisbury-katedrális 1877-es Henry Willis nagyorgonájához, amelyen Richard McVeigh az Interstellar orgonaátiratát szólaltatja meg.',
    externalLinks: [
      {
        label: 'Salisbury Cathedral (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Salisbury_Cathedral',
        kind: 'wikipedia-en',
      },
      {
        label: 'Pipe organ (Angol Wikipédia)',
        url: 'https://en.wikipedia.org/wiki/Pipe_organ',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'richard-mcveigh',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedConceptIds: ['node-film-organ-minimalism-zimmer'],
  },
  {
    id: 'wiki-performer-rachmaninoff-pianist',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Szergej Rahmanyinov mint zongoraművész (1873 - 1943)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1873 - 1943',
    summary:
      'A 20. század egyik legnagyobb zongoravirtuózának előadói profilja és saját 1919-es Edison-felvétele a cisz-moll prelűdről.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Szergej_Vasziljevics_Rahmanyinov',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sergei_Rachmaninoff',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'rachmaninoff-pianist',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  {
    id: 'wiki-performer-vladimir-ashkenazy',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Vladimir Ashkenazy (szül. 1937)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1937',
    summary:
      'Az orosz-izlandi zongoraművész és karmester pályája, valamint meghatározó Rahmanyinov összfelvételei.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Vladimir_Ashkenazy',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Vladimir_Ashkenazy',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'vladimir-ashkenazy',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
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
    relatedWorkIds: ['bach-bwv582', 'bach-bwv248', 'bach-bwv988'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-fugue-architecture',
      'node-oratorio-parody-chorale',
      'node-goldberg-canon-architecture',
    ],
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
  {
    id: 'imslp-puccini-tosca',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. Puccini: Tosca, SC 69 (operapartitúra és zongorakivonat)',
    subtitle: 'Petrucci Music Library (IMSLP / Ricordi partitúra és III. felvonás)',
    yearLabel: '1900',
    summary:
      'Ricordi első kiadású operapartitúra és zongorakivonat a III. felvonás „E lucevan le stelle” áriájának és szólóklarinét-előjátékának követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Tosca%2C_SC_69_(Puccini%2C_Giacomo)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'puccini',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy', 'node-rubato-agogics'],
  },
  {
    id: 'imslp-vivaldi-four-seasons',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'A. Vivaldi: A négy évszak (Le quattro stagioni), op. 8 Nr. 1-4',
    subtitle: 'Petrucci Music Library (IMSLP / négy hegedűverseny és szonettek)',
    yearLabel: '1725',
    summary:
      'Teljes partitúrák, szólóhegedű-szólamok és az eredeti 1725-ös szonettek a Tavasz, Nyár, Ősz és Tél tizenkét tételéhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Le_quattro_stagioni_(Vivaldi%2C_Antonio)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'vivaldi',
    relatedWorkIds: ['vivaldi-four-seasons'],
    relatedConceptIds: [
      'node-baroque-ritornello-program-music',
      'node-string-techniques',
    ],
  },
  {
    id: 'imslp-haydn-sym94',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'J. Haydn: 94. (G-dúr) „Üstdob-szimfónia”, Hob. I:94 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / teljes zenekari partitúra és szólamok)',
    yearLabel: '1791',
    summary:
      'Zenekari partitúra és korabeli kiadások a négy tétel, a II. tétel híres üstdobütéses variációsorozata és a szonátarondó finálé elemzéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.94_in_G_major%2C_Hob.I%3A94_(Haydn%2C_Joseph)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'haydn',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: [
      'node-classical-surprise-variation',
      'node-sonata-slow-intro',
    ],
  },
  {
    id: 'imslp-bach-bwv248',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'J. S. Bach: Karácsonyi oratórium, BWV 248 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Bach-Gesellschaft összkiadás és zongorakivonat)',
    yearLabel: '1734',
    summary:
      'A Karácsonyi oratórium teljes partitúrája és I. kantátájának kórus-, ária- és korálkottái a trombitás nyitókórus és szólótételek követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Weihnachtsoratorium%2C_BWV_248_(Bach%2C_Johann_Sebastian)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv248'],
    relatedConceptIds: [
      'node-oratorio-parody-chorale',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'imslp-corelli-op6-8',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'A. Corelli: g-moll „Karácsonyi concerto”, op. 6 Nr. 8 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / concertino, ripieno és continuo partitúra)',
    yearLabel: '1714',
    summary:
      'Amszterdami első kiadás és modern közreadások a concertino-ripieno párbeszéd és a záró G-dúr Pastorale kottából való tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: "https://imslp.org/wiki/Concerto_grosso_in_G_minor_'Fatto_per_la_Notte_di_Natale'%2C_Op.6_No.8_(Corelli%2C_Arcangelo)",
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  {
    id: 'imslp-bach-bwv988',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'J. S. Bach: Goldberg-variációk, BWV 988 (billentyűs kotta)',
    subtitle:
      'Petrucci Music Library (IMSLP / 1741-es első kiadás és Bach-Gesellschaft összkiadás)',
    yearLabel: '1741',
    summary:
      'Balthasar Schmid 1741-es nürnbergi első kiadása, a Bach-Gesellschaft összkiadás és modern közreadások az Ária és a 30 variáció kánonjainak követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Goldberg-Variationen,_BWV_988_(Bach,_Johann_Sebastian)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: [
      'node-goldberg-canon-architecture',
      'node-chaconne-vs-passacaglia',
    ],
  },
  {
    id: 'imslp-mussorgsky-pictures',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs zongorakotta (1874)',
    title: 'M. Muszorgszkij: Egy kiállítás képei (1874-es eredeti zongorakotta)',
    subtitle:
      'Petrucci Music Library (IMSLP / az 1874-es zongoraszvit közkincs; Ravel 1922-es zenekari átirata a Boosey & Hawkes kiadásában érhető el)',
    yearLabel: '1874',
    summary:
      'Muszorgszkij eredeti, 1874-es zongoraciklusának közkincs kottái és Pavel Lamm kritikai kiadása (fontos jogi pontosítás: Maurice Ravel 1922-es zenekari hangszerelése több országban még kiadói védelem alatt áll, hivatalos kiadója a Boosey & Hawkes).',
    externalLinks: [
      {
        label: 'Zongorakotta megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Pictures_at_an_Exhibition_(Mussorgsky,_Modest)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mussorgsky',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'imslp-mozart-ave-verum',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'W. A. Mozart: Ave verum corpus, K. 618 (partitúra és kóruskotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Neue Mozart-Ausgabe és autográf források)',
    yearLabel: '1791',
    summary:
      'A 46 ütemes D-dúr motetta teljes zenekari, orgona- és kóruspartitúrája a sotto voce homofónia, a kromatikus középrész és az imitatív zárlat követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Ave_verum_corpus,_K.618_(Mozart,_Wolfgang_Amadeus)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: [
      'node-classical-motet-sotto-voce',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'imslp-handel-messiah',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. F. Händel: Messiás, HWV 56 (partitúra és Halleluja kóruskotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Chrysander összkiadás és kóruskották)',
    yearLabel: '1741',
    summary:
      'Teljes oratóriumpartitúra és zongorakivonatok a Halleluja kórus (II. rész, 44. tétel) homofon, unisono és fúgaszakaszainak követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Messiah,_HWV_56_(Handel,_George_Frideric)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah'],
    relatedConceptIds: [
      'node-baroque-oratorio-chorus-handel',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'imslp-tchaikovsky-nutcracker',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'P. I. Csajkovszkij: A diótörő-szvit, op. 71a (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Jurgenson első kiadás és teljes partitúra)',
    yearLabel: '1892',
    summary:
      'Az 1892-es nyolctételes koncertszvit teljes zenekari partitúrája a Kis nyitány, a cselesztás Cukortündér tánca és a Virágkeringő elemzéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/The_Nutcracker_(suite),_Op.71a_(Tchaikovsky,_Pyotr)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'tchaikovsky',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: [
      'node-ballet-suite-celesta-tchaikovsky',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'imslp-gruber-silent-night',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'F. X. Gruber: Csendes éj (Stille Nacht, heilige Nacht, kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / eredeti és kóruskiadások)',
    yearLabel: '1818',
    summary:
      'Franz Xaver Gruber 1818-as karácsonyi énekének történeti kottakiadásai és kórusfeldolgozásai a 12 ütemes 6/8-os pasztorál-ív tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Stille_Nacht,_heilige_Nacht_(Gruber,_Franz_Xaver)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'gruber',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-concerto-grosso-pastorale',
    ],
  },
  {
    id: 'imslp-leontovych-carol',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kóruskotta',
    title: 'M. Leontovych: Scsedrik (Shchedryk / Carol of the Bells, kóruskotta)',
    subtitle: 'Petrucci Music Library (IMSLP / eredeti 1916-os ukrán a cappella SATB kotta)',
    yearLabel: '1916',
    summary:
      'Mykola Leontovych eredeti, közkincs ukrán négyszólamú vegyeskari (SATB) kottája a négyhangos ostinato és az ellenpontos szólamok kottából való követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Shchedryk_(Leontovych,_Mykola)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'leontovych',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-passacaglia-ostinato',
    ],
  },
  {
    id: 'imslp-handel-messiah-part1',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. F. Händel: Messiás, HWV 56 - I. (Karácsonyi) rész (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Chrysander összkiadás és kóruskották)',
    yearLabel: '1741',
    summary:
      'A Messiás teljes karácsonyi I. részének (Nr. 1 - 21) zenekari és vokális partitúrája az e-moll Francia nyitánytól a Pifa pasztorálon és a Glory to God trombitás kórusán át a His Yoke is easy fináléig.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Messiah,_HWV_56_(Handel,_George_Frideric)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedConceptIds: [
      'node-messiah-part1-prophecy-pastorale',
      'node-baroque-oratorio-chorus-handel',
    ],
  },
  {
    id: 'imslp-telemann-trumpet-d',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. Ph. Telemann: D-dúr trombitaverseny, TWV 51:D7 (partitúra és szólamok)',
    subtitle: 'Petrucci Music Library (IMSLP / drezdai források alapján)',
    yearLabel: '1714',
    summary:
      'Telemann négytételes D-dúr trombitaversenyének közkincs partitúrája a clarino-regiszter skálafutamainak és a trombita nélküli III. Grave tételnek a kottakövetéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Trumpet_Concerto_in_D_major,_TWV_51:D7_(Telemann,_Georg_Philipp)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'imslp-telemann-hirten',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kottatár',
    title: 'G. Ph. Telemann: A pásztorok a betlehemi jászolnál, TWV 1:797 (Telemann IMSLP katalógus)',
    subtitle: 'Petrucci Music Library (IMSLP / Georg Philipp Telemann közkincs gyűjtemény)',
    yearLabel: '1759',
    summary:
      'Georg Philipp Telemann egyházi kantátáinak és karácsonyi műveinek (TWV 1 sorozat) közkincs IMSLP gyűjtőoldala a 18. századi források és korálok böngészéséhez.',
    externalLinks: [
      {
        label: 'Telemann kottatár megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Category:Telemann,_Georg_Philipp',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-hirten'],
    relatedConceptIds: [
      'node-oratorio-parody-chorale',
      'node-clarino-baroque-trumpet-telemann',
    ],
  },
  {
    id: 'imslp-bach-bwv243',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'J. S. Bach: Magnificat D-dúr, BWV 243 (teljes partitúra és BGA kiadás)',
    subtitle: 'Petrucci Music Library (IMSLP / Bach-Gesellschaft Ausgabe)',
    yearLabel: '1733',
    summary:
      'Az ötszólamú (SSATB) D-dúr Magnificat teljes zenekari és kóruspartitúrája az Omnes generationes fúga, a Suscepit Israel tonus peregrinus és a ciklikus Gloria Patri követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Magnificat_in_D_major,_BWV_243_(Bach,_Johann_Sebastian)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: [
      'node-magnificat-five-voice-polyphony',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'imslp-bach-bwv140',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'J. S. Bach: Wachet auf, ruft uns die Stimme, BWV 140 (kantátapartitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Bach-Gesellschaft Ausgabe)',
    yearLabel: '1731',
    summary:
      'A héttételes Esz-dúr korálkantáta teljes közkincs partitúrája a nyitó korálfantázia, a violino piccolo duett és a világhírű IV. tétel („Zion hört die Wächter singen”) tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Wachet_auf,_ruft_uns_die_Stimme,_BWV_140_(Bach,_Johann_Sebastian)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv140'],
    relatedConceptIds: [
      'node-chorale-cantata-wachet-auf',
      'node-oratorio-parody-chorale',
    ],
  },
  {
    id: 'imslp-adam-o-holy-night',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Adolphe Adam: Cantique de Noël (O Holy Night, eredeti és kóruskották)',
    subtitle: 'Petrucci Music Library (IMSLP / 19. századi közkincs kiadások)',
    yearLabel: '1847',
    summary:
      'Adolphe Adam 1847-es Cantique de Noël (Minuit, chrétiens / O Holy Night) énekének eredeti francia és későbbi kórus-zongora közkincs kottakiadásai.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Cantique_de_No%C3%ABl_(Adam,_Adolphe)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'adam',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-rubato-agogics',
    ],
  },
  // Wave 31: +5 EU public-domain IMSLP scores (STRICT ZERO IMSLP for living composer Hans Zimmer!)
  {
    id: 'imslp-ravel-bolero',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Maurice Ravel: Boléro (zenekari partitúra és átiratok)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs: Ravel elhunyt 1937)',
    yearLabel: '1928',
    summary:
      'Ravel 1928-as Bolérójának közkincs zenekari partitúrája és kétzongorás átirata a kisdob-ostinato és a tizennyolc hangszerelési réteg kottából történő követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Bol%C3%A9ro_(Ravel,_Maurice)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'ravel',
    relatedWorkIds: ['ravel-bolero'],
    relatedConceptIds: ['node-bolero-ostinato-crescendo'],
  },
  {
    id: 'imslp-prokofiev-romeo-juliet',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Szergej Prokofjev: Rómeó és Júlia, op. 64 (balett- és szvitkották)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs: Prokofjev elhunyt 1953)',
    yearLabel: '1935',
    summary:
      'Prokofjev Rómeó és Júlia balettjének és szvitjeinek közkincs kottakiadásai a Montague-k és Capuletek (A lovagok tánca) vezérmotívumának és rézfúvós hangszerelésének tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Romeo_and_Juliet,_Op.64_(Prokofiev,_Sergey)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'prokofiev',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'imslp-wagner-tristan',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Richard Wagner: Trisztán és Izolda, WWV 90 (partitúra és zongorakivonat)',
    subtitle: 'Petrucci Music Library (IMSLP / Breitkopf & Härtel első kiadás)',
    yearLabel: '1859',
    summary:
      'A Trisztán és Izolda teljes zenekari partitúrája és Hans von Bülow klasszikus zongorakivonata a nyitó Trisztán-akkord, a kromatikus vágy-motívum és a Liebestod elemzéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Tristan_und_Isolde,_WWV_90_(Wagner,_Richard)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'wagner',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'imslp-strauss-zarathustra',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Richard Strauss: Imígyen szóla Zarathustra, op. 30 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Jos. Aibl első kiadás)',
    yearLabel: '1896',
    summary:
      'Az 1896-os szimfonikus költemény teljes közkincs zenekari partitúrája a C-G-C nyitó orgona-trombita fanfár, a tudomány-fúga és a C-dúr / H-dúr bitonális befejezés követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Also_sprach_Zarathustra,_Op.30_(Strauss,_Richard)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-zarathustra'],
    relatedConceptIds: ['node-tone-poem-bitonality-zarathustra'],
  },
  {
    id: 'imslp-rachmaninoff-op3-2',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Szergej Rahmanyinov: Morceaux de fantaisie, op. 3 (cisz-moll prelűd)',
    subtitle: 'Petrucci Music Library (IMSLP / Gutheil 1893 első kiadás)',
    yearLabel: '1892',
    summary:
      'A cisz-moll prelűd (op. 3 Nr. 2) közkincs első és kritikai zongorakiadásai a harang-ostinato és a négysoros, sfffz visszatérés pontos kottaképének követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Morceaux_de_fantaisie,_Op.3_(Rachmaninoff,_Sergei)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
];

export const MEK_LIBRARY_ITEMS: readonly LibrarySourceItem[] = [
  {
    id: 'mek-bartok-bela',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Bartók Béla (Magyar Életrajzi és Színházművészeti Lexikon)',
    subtitle: 'Országos Széchényi Könyvtár · Magyar Elektronikus Könyvtár',
    summary:
      'Hitelesített magyar lexikonszócikkek Bartók Béla budapesti zeneakadémiai éveiről, népzenekutatói munkásságáról és 1936-os budapesti főművéről (Sz. 106).',
    laymanSummary:
      'Innen egy kattintással elolvashatod a magyar nemzeti könyvtár online lexikonjában Bartók Béla teljes pályafutását.',
    externalLinks: [
      {
        label: 'Magyar Életrajzi Lexikon (MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz02/270.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'bartok',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-liszt-ferenc',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Liszt Ferenc (Magyar Életrajzi Lexikon)',
    subtitle: 'Országos Széchényi Könyvtár · Magyar Elektronikus Könyvtár',
    summary:
      'Liszt Ferenc doborjáni származása, az 1838-as pesti jótékonysági hangversenyek, az 1875-ös Zeneakadémia-alapítás és a magyar Bach- és zongoraiskola megteremtése.',
    laymanSummary:
      'Megismerheted belőle, hogyan alapította meg Liszt Ferenc a budapesti Zeneakadémiát és hogyan indította el a magyar Bach-kultuszt.',
    externalLinks: [
      {
        label: 'Magyar Életrajzi Lexikon (MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-sonata-bminor', 'bach-bwv582'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-brunszvik-terez',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Brunszvik Teréz (Beethoven martonvásári köre)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Brunszvik Teréz életrajza, a martonvásári kastély szellemi köre és Beethoven 1800 és 1808 közötti magyarországi látogatásainak kultúrtörténeti háttere.',
    laymanSummary:
      'Elolvashatod, kik voltak Beethoven kedves magyar barátai Martonvásáron, akikhez többször is ellátogatott.',
    externalLinks: [
      {
        label: 'Magyar Életrajzi Lexikon (MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-esterhazy-miklos',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Esterházy Miklós József herceg („Fényes” Miklós)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'A fertődi Eszterháza építtetője és Joseph Haydn közel három évtizedes mecénása, akinek udvari zenekara európai rangú barokk és klasszikus központtá tette Magyarországot.',
    laymanSummary:
      'Ő volt az a híres magyar herceg, aki megépíttette a fertődi kastélyt, és közel harminc évig támogatta Haydn alkotómunkáját.',
    externalLinks: [
      {
        label: 'Magyar Életrajzi Lexikon (MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'haydn',
    relatedWorkIds: ['haydn-sym94', 'vivaldi-four-seasons', 'corelli-op6-8'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-brahms-magyar-baratai',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Joachim József és Reményi Ede (Brahms magyar zenei szövetségesei)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Reményi Ede ismertette meg az ifjú Brahmsot a magyar verbunkossal, a köpcsényi születésű Joachim József pedig élete végéig legfontosabb zenei bizalmasa maradt.',
    laymanSummary:
      'Két legendás magyar hegedűművész életrajza, akik nélkül Brahms soha nem szeretett volna bele ennyire a magyar zenébe.',
    externalLinks: [
      {
        label: 'Joachim József (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Reményi Ede (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12878.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-mahler-budapest',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Színházi lexikon',
    title: 'Gustav Mahler budapesti operaházi korszaka (1888 - 1891)',
    subtitle: 'Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Gustav Mahler két és fél éve a budapesti Magyar Királyi Operaház igazgatójaként: Mozart- és Wagner-reformok, valamint az I. szimfónia 1889-es pesti ősbemutatója.',
    laymanSummary:
      'Részletes magyar szócikk arról a különleges korszakról, amikor Gustav Mahler vezette a budapesti Operaházat.',
    externalLinks: [
      {
        label: 'Gustav Mahler (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/82.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mahler',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-magyar-allami-operahaz',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Színházi lexikon',
    title: 'Magyar Állami Operaház (történet és repertoár)',
    subtitle: 'Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Az 1884-ben megnyílt budapesti Operaház története Erkel Ferenctől Gustav Mahlerig, Nádasdy Kálmánig, Oláh Gusztávig és Solti Györgyig.',
    laymanSummary:
      'A budapesti Operaház teljes története, ahol Mahler, Puccini, Solti György és a magyar opera legnagyobbjai is alkotói nyomokat hagytak.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: [
      'puccini-tosca',
      'mahler-sym5',
      'mussorgsky-pictures',
      'stravinsky-sacre',
    ],
    relatedConceptIds: [],
  },
  {
    id: 'mek-nadasdy-olah-puccini',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Nádasdy Kálmán és Oláh Gusztáv (a budapesti Puccini-iskola)',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Nádasdy Kálmán rendező-igazgató és Oláh Gusztáv díszlettervező-főrendező életműve, akik megteremtették az Operaház világhírű Tosca- és Bohémélet-hagyományát.',
    laymanSummary:
      'Két legendás magyar színházi alkotó portréja, akik a budapesti Operaházban világszínvonalú Puccini-előadásokat teremtettek.',
    externalLinks: [
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz16/7.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz18/18.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'puccini',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-solti-gyorgy',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Színházi lexikon',
    title: 'Solti György (Sir Georg Solti)',
    subtitle: 'Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'A budapesti Zeneakadémián Bartók, Kodály, Dohnányi és Weiner irányításával nevelkedett, majd az Operaházból a Chicago Symphony Orchestra élére jutott világhírű karmester.',
    laymanSummary:
      'A Szalonban hallható Muszorgszkij-felvétel világhírű budapesti karmesterének hazai életrajza.',
    externalLinks: [
      {
        label: 'Solti György (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
    ],
    relatedPerformerId: 'solti',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-reiner-frigyes',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Reiner Frigyes (Fritz Reiner)',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Bartók Béla budapesti zeneakadémiai pályatársa, a Chicago Symphony Orchestra legendás zeneigazgatója és az 1958-as Sz. 106 referencia-felvétel karmestere.',
    laymanSummary:
      'Ismerd meg a budapesti születésű karmestert, aki Bartók zenéjének egyik legnagyobb amerikai nagykövete lett.',
    externalLinks: [
      {
        label: 'Reiner Frigyes (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12842.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Reiner Frigyes (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz22/117.html',
        kind: 'mek-oszk',
      },
    ],
    relatedPerformerId: 'fritz-reiner',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-dohnanyi-erno',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Dohnányi Ernő (Zeneakadémia, Bach és Beethoven-hagyomány)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Zongoraművész, karmester és a budapesti Zeneakadémia főigazgatója, a magyar Bach-, Beethoven- és Brahms-előadói iskola egyik legfontosabb megteremtője.',
    laymanSummary:
      'Dohnányi Ernő nemzedékeket tanított Budapesten Bach, Beethoven és Brahms szeretetére.',
    externalLinks: [
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'bach-bwv582',
      'bach-bwv988',
    ],
    relatedConceptIds: [],
  },
  {
    id: 'mek-erkel-ferenc',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Erkel Ferenc (Filharmóniai Társaság és magyar operakultúra)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'A magyar nemzeti opera megteremtője, a Zeneakadémia első igazgatója és az 1853-as Budapesti Filharmóniai Társaság alapító karmestere.',
    laymanSummary:
      'Erkel Ferenc alapította az első nagy budapesti szimfonikus zenekart, amellyel Beethoven és az európai klasszikusok itthon is otthonra találtak.',
    externalLinks: [
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: ['beethoven-sym7', 'mussorgsky-pictures'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-kodaly-ferencsik',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Kodály Zoltán és Ferencsik János (kórus- és karmesteri hagyomány)',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Kodály Zoltán magyar kórus- és zenepedagógiai iskolája, valamint Ferencsik János korszakos budapesti Bach-, Haydn-, Beethoven- és Bartók-előadásai.',
    laymanSummary:
      'Két óriási alakja a 20. századi magyar zenei életnek, akiknek a mai hazai kórus- és koncertkultúrát köszönhetjük.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: ['bach-bwv248', 'haydn-sym94'],
    relatedConceptIds: [],
  },
  {
    id: 'mek-szabolcsi-bence',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Lexikon',
    title: 'Szabolcsi Bence (a magyar zenetudomány alapító mestere)',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'A magyar zenetörténet-írás atyja, aki az európai barokk (Bach, Vivaldi, Corelli) és a magyar zenekultúra összefüggéseit klasszikus monográfiákban tárta fel.',
    laymanSummary:
      'Szabolcsi Bence írta meg a legolvasmányosabb magyar zenetörténeti könyveket, amelyekből generációk ismerték meg a barokk és a modern mestereket.',
    externalLinks: [
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: [
      'bach-bwv582',
      'bach-bwv988',
      'vivaldi-four-seasons',
      'corelli-op6-8',
      'dubrovay-fellini',
    ],
    relatedConceptIds: [],
  },
  {
    id: 'mek-magyarorszag-xx-szazad-zene',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Kézikönyv',
    title: 'Magyarország a XX. században: Zene- és táncművészeti fejezetek',
    subtitle: 'OSZK MEK digitális kézikönyv (539, 541, 543, 544. fejezetek)',
    summary:
      'Átfogó magyar zenetörténeti kézikönyv a századfordulótól (Dohnányi, Bartók, Kodály, Mahler hatása) a II. világháború utáni magyar zeneszerzésig (Dubrovay László) és a modern balettig.',
    laymanSummary:
      'Négy szabadon olvasható fejezet az OSZK digitális kézikönyvéből arról, hogyan alakult a 20. századi magyar zene és táncművészet.',
    externalLinks: [
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók és Kodály pályája csúcsán (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Táncművészet (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
    ],
    relatedWorkIds: [
      'mahler-sym5',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'dubrovay-fellini',
      'stravinsky-sacre',
    ],
    relatedConceptIds: [],
  },
  {
    id: 'mek-vaughan-williams-folk-parallel',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Népzenei párhuzam',
    title:
      'Angol és magyar népzenekutatás (Vaughan Williams, Bartók és Kodály párhuzama)',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Hitelesített magyar források Bartók Béla és Kodály Zoltán 1905-től induló népzenekutatásáról, amely szoros időbeli és szellemi párhuzamban áll Ralph Vaughan Williams 1903-ban kezdődött angol népdalgyűjtésével.',
    laymanSummary:
      'Innen olvashatod el a magyar népzenekutatás történetét, amely ugyanabban az évtizedben virágzott ki, mint Vaughan Williams angol népdalgyűjtése.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók és Kodály pályája csúcsán (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'vaughan-williams',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: [
      'node-english-pastoral-modality',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'mek-mozart-liszt-ave-verum',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Kórus és átirat',
    title:
      'Liszt Ave verum-átirata, a Kodály-kórusiskola és Ferencsik János Mozart-öröksége',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar lexikonforrások Liszt Ferenc 1862-es Evocation à la Chapelle Sixtine átiratának, Kodály Zoltán kórusmozgalmának és Ferencsik János budapesti Mozart-hagyományának hátteréhez.',
    laymanSummary:
      'Ismerd meg, hogyan kapcsolódik össze Mozart 46 ütemes csodája Liszt Ferenccel, Kodály Zoltán magyar kórusiskolájával és Ferencsik Jánossal.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: ['node-classical-motet-sotto-voce'],
  },
  {
    id: 'mek-richter-baroque-minimalism',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Kortárs párhuzam',
    title:
      'Barokk Vivaldi-örökség és repetitív-kortárs zene a magyar zenetörténetben',
    subtitle: 'OSZK MEK digitális kézikönyv és Magyar Életrajzi Lexikon',
    summary:
      'Magyar források a 18. századi Esterházy-udvar barokk hagyományától Szabolcsi Bence elemzésein át a II. világháború utáni magyar repetitív és kortárs zenei műhelyekig.',
    laymanSummary:
      'Olvasd el, hogyan kapcsolódik a magyarországi Vivaldi-hagyomány és a modern repetitív zene világa Max Richter 2012-es újrakomponálásához.',
    externalLinks: [
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Esterházy Miklós József herceg (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'max-richter',
    relatedWorkIds: ['richter-recomposed'],
    relatedConceptIds: ['node-postminimalism-recomposition'],
  },
  {
    id: 'mek-kodaly-galanta',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Verbunkos-örökség',
    title: 'Kodály Zoltán: Galántai táncok és az 1933-as jubileumi ősbemutató',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar források Kodály Zoltán galántai gyermekéveiről, a Budapesti Filharmóniai Társaság 80. jubileumi díszhangversenyéről (Dohnányi Ernő vezényletével) és a magyar verbunkos-hagyományról.',
    laymanSummary:
      'Innen olvashatod el a nemzeti könyvtár hiteles szócikkeiben, hogyan születtek meg Kodály Galántai táncai gyermekkori emlékeiből.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók és Kodály pályája csúcsán (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'kodaly',
    relatedWorkIds: ['kodaly-galanta'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'mek-kodaly-hary-janos',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Operaház és cimbalom',
    title: 'Háry János (1926-os operaházi ősbemutató és a magyar koncertcimbalom)',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar lexikonforrások Kodály Zoltán 1926-os daljátékáról, a Magyar Állami Operaház ősbemutatójáról, Ferencsik János előadásairól és a szimfonikus koncertcimbalom hagyományáról.',
    laymanSummary:
      'Megismerheted belőle a budapesti Operaház 1926-os Háry János-bemutatójának és a magyar cimbalom szimfonikus sikerének történetét.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'kodaly',
    relatedWorkIds: ['kodaly-hary-janos'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'mek-tchaikovsky-nutcracker-opera',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Balett-hagyomány',
    title: 'A budapesti Operaház több mint 70 éves karácsonyi Diótörő-hagyománya',
    subtitle: 'Magyar Színházművészeti Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar tánc- és színháztörténeti források a Magyar Állami Operaház karácsonyi Diótörő-előadásairól, valamint a cseleszta Csajkovszkijtól Bartókig ívelő útjáról.',
    laymanSummary:
      'Elolvashatod, miért vált a budapesti Operaház Diótörő-balettje több mint hét évtizede a magyar karácsonyok egyik legszebb családi hagyományává.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Táncművészet (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'tchaikovsky',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'mek-handel-messiah-korus',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Oratórium-hagyomány',
    title: 'Händel Messiása, a magyar kórusmozgalom és Ferencsik János oratóriumai',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Hitelesített magyar források Kodály kórusmozgalmáról, Ferencsik János budapesti oratórium-estjeiről és Szabolcsi Bence barokk oratórium-értékeléséről.',
    laymanSummary:
      'Megmutatja, hogyan vált Händel Messiása és a Halleluja kórus a magyar kórusélet és a budapesti adventi koncertek egyik legnagyobb ünnepévé.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah'],
    relatedConceptIds: ['node-baroque-oratorio-chorus-handel'],
  },
  {
    id: 'mek-gruber-csendes-ej',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Karácsonyi örökség',
    title: 'Az osztrák-magyar kulturális térség karácsonyi énekkincse és a Csendes éj',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Kultúrtörténeti magyar lexikonforrások a 19-20. századi közép-európai és hazai egyházi-családi énekkultúráról, amelyben a Csendes éj szentesti hagyománnyá vált.',
    laymanSummary:
      'Háttérforrások ahhoz, hogyan fonódott össze a salzburgi Csendes éj a 19. századtól a magyar otthonok és templomok karácsonyestéjével.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'gruber',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  {
    id: 'mek-leontovych-nepzenekutatas',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Népdalpolifónia',
    title: 'Kelet- és közép-európai népdalpolifónia: Leontovych, Bartók és Kodály',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar zenetörténeti források a 20. század eleji közép- és kelet-európai népzenekutatásról és kóruspolifóniáról, párhuzamban Leontovych 1916-os Scsedrikjével.',
    laymanSummary:
      'Megismerheted a közös 20. század eleji népzenei felfedezést, amely Ukrajnában a Scsedriket, Magyarországon pedig Bartók és Kodály remekműveit adta a világnak.',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók és Kodály pályája csúcsán (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'leontovych',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'mek-handel-messiah-part1',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Adventi oratórium',
    title: 'Adventi Messiás-hagyomány Budapesten: Ferencsik János és a magyar kórusiskola',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Hitelesített magyar források Ferencsik János oratórium-estjeiről, Szabolcsi Bence Händel-értékeléséről és Kodály Zoltán magyar kóruskultúrájáról a Messiás I. részéhez.',
    laymanSummary:
      'Megismerheted, hogyan vált a Messiás teljes karácsonyi első része a budapesti adventi hangversenyek ünnepi csúcspontjává.',
    externalLinks: [
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedConceptIds: ['node-messiah-part1-prophecy-pastorale'],
  },
  {
    id: 'mek-telemann-trumpet-d',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Barokk udvari zene',
    title: 'Telemann, a 18. századi magyar főúri udvarok és a hazai fúvósiskola',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar zenetörténeti források az Esterházy-udvar barokk hangszeres kultúrájáról és a II. világháború utáni hazai régizenei-kamarazenekari mozgalomról.',
    laymanSummary:
      'Háttérforrások arról, hogyan jutott el Telemann barokk világa a magyar kastélyokba és a mai Zeneakadémia trombitaművészeihez.',
    externalLinks: [
      {
        label: 'Esterházy Miklós József herceg (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'mek-telemann-hirten',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Barokk pásztorkantáta',
    title: 'Magyarországi barokk karácsonyi pásztorénekek és Telemann kései kantátája',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Hitelesített magyar zenetörténeti források a 18. századi Kárpát-medencei protestáns korálhagyományról és a 20. századi magyar kamarakórus-reneszánszról.',
    laymanSummary:
      'Megmutatja a szoros rokonságot a régi magyarországi templomi pásztorénekek és Telemann meghitt 1759-es betlehemi kantátája között.',
    externalLinks: [
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'telemann',
    relatedWorkIds: ['telemann-hirten'],
    relatedConceptIds: ['node-oratorio-parody-chorale'],
  },
  {
    id: 'mek-bach-bwv243-barath-emoke',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Zeneakadémiai énekiskola',
    title: 'Baráth Emőke, a budapesti Zeneakadémia és Bach D-dúr Magnificatjának hazai hagyománya',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Hitelesített magyar források Liszt Ferenc Zeneakadémia-alapításáról, Kodály kórusmozgalmáról és Ferencsik János Bach-előadásairól, amelyek talaján Baráth Emőke nemzetközi régizenei sikerei is megszülettek.',
    laymanSummary:
      'Háttérforrások a budapesti Zeneakadémia világhírű ének- és régizenei iskolájához, amelyet Baráth Emőke ragyogóan képvisel Bach Magnificatjában.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'bach',
    relatedPerformerId: 'emoke-barath',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: ['node-magnificat-five-voice-polyphony'],
  },
  {
    id: 'mek-bach-bwv140-koral',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Korál- és orgonahagyomány',
    title: 'A „Wachet auf” (BWV 140 / 645) a magyar protestáns korál- és orgonakultúrában',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti lexikonforrások a Zeneakadémia orgona- és kórusiskolájáról, valamint Bach adventi korálkantátáinak hazai recepciójáról.',
    laymanSummary:
      'Megmutatja, hogyan lett a Wachet auf dallama orgonán és kórusban egyaránt a magyar adventi templomok egyik legkedveltebb Bach-műve.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'bach',
    relatedWorkIds: ['bach-bwv140'],
    relatedConceptIds: ['node-chorale-cantata-wachet-auf'],
  },
  {
    id: 'mek-adam-o-holy-night',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Romantikus balett és himnusz',
    title: 'Adolphe Adam budapesti Giselle-hagyománya és az „Ó, szent éj” (O Holy Night)',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar színház- és zenetörténeti források a Magyar Állami Operaház romantikus balett- és énekhagyományáról Adolphe Adam korától napjainkig.',
    laymanSummary:
      'Háttérforrások Adolphe Adam magyarországi jelenlétéhez a budapesti Operaház Giselle-előadásaitól a karácsonyi Ó, szent éj koncertekig.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Táncművészet (Magyarország a XX. században, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'adam',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: ['node-carol-ostinato-shchedryk'],
  },
  // Wave 31: +6 curated Hungarian verified MEK OSZK sources
  {
    id: 'mek-ravel-bolero',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Táncművészet és hangszerelés',
    title: 'Ravel Bolérója, a budapesti Operaház balettje és a 20. századi magyar zenekari színérzék',
    subtitle: 'Magyar Színházművészeti Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar színház- és zenetörténeti források a 20. századi budapesti táncművészetről, a Magyar Állami Operaház modern balettrepertoárjáról és Bartók párizsi-impresszionista kapcsolódásairól.',
    laymanSummary:
      'Megmutatja, hogyan találkozott Ravel párizsi balettvilága és hangszerelő művészete a magyar Operaház színpadával és Bartók zenekari gondolkodásával.',
    externalLinks: [
      {
        label: 'Táncművészet (Magyarország a XX. században, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'ravel',
    relatedWorkIds: ['ravel-bolero'],
    relatedConceptIds: ['node-bolero-ostinato-crescendo'],
  },
  {
    id: 'mek-prokofiev-romeo-juliet',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Budapesti baletthagyomány',
    title: 'Prokofjev Rómeó és Júliája a magyar balettművészet és az Operaház történetében',
    subtitle: 'Magyar Színházművészeti Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Hitelesített magyar színház- és zenetörténeti források a Magyar Állami Operaház 20. századi balettműhelyéről, Seregi László korszakáról és a hazai zenekari Prokofjev-előadásokról.',
    laymanSummary:
      'Háttérforrások arról, miért vált Prokofjev Rómeó és Júliája a budapesti Operaház egyik legnagyobb hatású balett-előadásává.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Táncművészet (Magyarország a XX. században, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'prokofiev',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: ['node-prokofiev-ballet-leitmotif'],
  },
  {
    id: 'mek-wagner-tristan',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Wagner és Liszt',
    title: 'Richard Wagner, Liszt Ferenc és a budapesti Trisztán és Izolda hagyomány',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források Liszt Ferenc és Richard Wagner szoros művészi-családi kapcsolatáról, Wagner 1863-as és 1875-ös pesti hangversenyeiről, valamint a budapesti Operaház Wagner-előadásairól.',
    laymanSummary:
      'Kiderül belőle, milyen mély szálak fűzték Wagnert Liszt Ferenchez és Budapesthez a Trisztán és Izolda születésétől a magyar operaszínpadig.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (SZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'wagner',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'mek-strauss-zarathustra',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Bartók és a szimfonikus költemény',
    title: 'Richard Strauss Zarathustrája, Liszt műfajteremtése és Bartók 1902-es budapesti fordulópontja',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Hitelesített magyar lexikonforrások arról, hogyan indította el Bartók Béla alkotói megújulását Richard Strauss Imígyen szóla Zarathustra 1902-es budapesti bemutatója, Liszt szimfonikus költeményeinek örökségén.',
    laymanSummary:
      'Elolvashatod a magyar lexikonokban, miként adott a fiatal Bartóknak villámcsapásszerű zenei élményt Strauss Zarathustrája 1902-ben Budapesten.',
    externalLinks: [
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-zarathustra'],
    relatedConceptIds: ['node-tone-poem-bitonality-zarathustra'],
  },
  {
    id: 'mek-zimmer-interstellar',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Modern hangverseny- és filmkultúra',
    title: 'A szimfonikus filmzene, az orgonahangzás és a modern magyar hangversenyélet',
    subtitle: 'Magyarország a XX. században és Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti összefoglalók a 20. század második felének hazai szimfonikus, elektroakusztikus és filmzenei kultúrájáról, amelyben Hans Zimmer budapesti arénakoncertjei is visszhangra találtak.',
    laymanSummary:
      'Kontextusba helyezi, hogyan nőtt össze a klasszikus nagyzenekar és az orgona világa a mai filmzenei hangversenyekkel Magyarországon is.',
    externalLinks: [
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'hans-zimmer',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedConceptIds: ['node-film-organ-minimalism-zimmer'],
  },
  {
    id: 'mek-rachmaninoff-op3-2',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Zongoraiskola és hangversenyélet',
    title: 'Rahmanyinov cisz-moll prelűdje és a budapesti romantikus zongorahagyomány',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar források a Liszt Ferenc alapította budapesti zongoraiskoláról és a 20. századi magyar hangversenyéletről, amelyben Rahmanyinov művei és lemezei alapvető repertoárdarabbá váltak.',
    laymanSummary:
      'Bemutatja a hidat Liszt zongoraiskolája és az orosz romantikus zongorairodalom, köztük Rahmanyinov világhírű cisz-moll prelűdje között.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Hangversenyélet és zenei intézmények (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
];

export const VIDEO_LIBRARY_ITEMS: readonly LibrarySourceItem[] =
  RELATED_VIDEOS.map((video) => ({
    id: video.id,
    shelf: 'videos' as const,
    categoryBadge: `Videó · ${video.categoryBadge}`,
    title: video.title,
    subtitle: `${video.channel} · ${video.durationLabel}`,
    yearLabel: video.durationLabel,
    summary: video.description,
    laymanSummary: video.laymanHint,
    youtubeVideoId: video.youtubeVideoId,
    externalLinks: [
      {
        label: 'Megnyitás YouTube-on',
        url: buildYoutubeWatchUrl(video.youtubeVideoId),
        kind: 'youtube' as const,
      },
    ],
    relatedComposerId: video.relatedComposerIds[0],
    relatedComposerIds: video.relatedComposerIds,
    relatedWorkIds: video.relatedWorkIds,
    relatedConceptIds: video.relatedConceptIds,
  }));

export const PORTAL_LIBRARY_ITEMS: readonly LibrarySourceItem[] = [
  {
    id: 'portal-doaj',
    shelf: 'portals',
    categoryBadge: 'Nemzetközi folyóirat-adatbázis · Ingyenes',
    portalAccess: 'open-access',
    title: 'DOAJ (Directory of Open Access Journals)',
    subtitle: 'Nyílt hozzáférésű tudományos folyóirat-adatbázis · doaj.org',
    summary:
      'Lektorált, teljes szöveggel és ingyenesen olvasható tudományos folyóiratok nemzetközi jegyzéke, köztük zenetudományi és előadó-művészeti (pl. Trio), valamint zenepszichológiai, etnomuzikológiai és zeneszociológiai (Music & Science) lapokkal.',
    laymanSummary:
      'Ingyenes, nemzetközi tudományos cikk-kereső, ahol előfizetés nélkül olvashatsz komolyzenei, zenepszichológiai és előadó-művészeti tanulmányokat.',
    externalLinks: [
      {
        label: 'DOAJ adatbázis megnyitása',
        url: 'https://doaj.org/',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-ethnomusicology-folk-research',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'portal-loamj',
    shelf: 'portals',
    categoryBadge: 'Zenei folyóirat-jegyzék · Ingyenes',
    portalAccess: 'open-access',
    title: 'List of Open-Access Music Journals (LOAMJ - Matthew Franke)',
    subtitle:
      'Kereshető zenei folyóirat- és szaklap-jegyzék · matthewfrankemusicology.com',
    yearLabel: '513 tétel',
    summary:
      'Matthew Franke zenetudós kereshető adatbázisa több mint 500 szabadon elérhető zenei kiadvánnyal (513 tétel): külön főlistában a lektorált tudományos folyóiratok, kiegészítő listában a kritikák, interjúk, szakmai magazinok és zenetudományi blogok.',
    laymanSummary:
      'Több mint ötszáz ingyenesen olvasható zenei újság, tudományos szaklap és zenetudományi blog rendszerezett, kereshető listája.',
    externalLinks: [
      {
        label: 'LOAMJ folyóirat-jegyzék megnyitása',
        url: 'https://matthewfrankemusicology.com/list-of-open-access-journals/',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-war-of-romantics',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'portal-open-music-theory',
    shelf: 'portals',
    categoryBadge: 'Egyetemi tankönyv · Ingyenes',
    portalAccess: 'open-access',
    title: 'Open Music Theory (nyílt egyetemi zeneelmélet-tankönyv)',
    subtitle: 'Interaktív egyetemi zeneelmélet és formatan · 1. és 2. kiadás',
    summary:
      'Nyílt forráskódú, egyetemi szintű online zeneelméleti és formatani tankönyv interaktív kottapéldákkal, hanganyagokkal és beágyazott videókkal a harmóniától az ellenponton át a formai elemzésig.',
    laymanSummary:
      'Ingyenes online zeneelmélet-tankönyv rengeteg meghallgatható kottapéldával, amely a kottaolvasástól a harmóniáig és a zenei formákig vezet.',
    externalLinks: [
      {
        label: '1. kiadás (GitHub)',
        url: 'https://openmusictheory.github.io/',
        kind: 'portal',
      },
      {
        label: '2. kiadás (Pressbooks)',
        url: 'https://viva.pressbooks.pub/openmusictheory/',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-fugue-architecture',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'portal-openlearn-music-theory',
    shelf: 'portals',
    categoryBadge: 'Alapozó kurzus · Ingyenes',
    portalAccess: 'open-access',
    title: 'Open University OpenLearn: An introduction to music theory',
    subtitle: 'Önellenőrző alapozó online tananyag (kb. 8 óra) · open.edu',
    yearLabel: 'kb. 8 óra',
    summary:
      'A brit Open University mintegy 8 órás, ingyenes, önellenőrző kérdésekkel ellátott alapozó zeneelméleti tananyaga kottaolvasáshoz, skálákhoz és ritmikához.',
    laymanSummary:
      'Rövid, saját tempóban elvégezhető brit egyetemi alapozó kurzus kvízkérdésekkel, ha szeretnéd biztos alapokra helyezni a kotta- és ritmusolvasást.',
    externalLinks: [
      {
        label: 'OpenLearn kurzus megnyitása',
        url: 'https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-0',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-modal-scales-phrygian-acoustic',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'portal-open-library-music-theory',
    shelf: 'portals',
    categoryBadge: 'Digitális szakkönyvtár · Ingyenes / Kölcsönözhető',
    portalAccess: 'open-access',
    title: 'Open Library: Music Theory gyűjtemény',
    subtitle: 'Internet Archive digitális zenei szakkönyvtár · openlibrary.org',
    summary:
      'Több ezer zenetörténeti, esztétikai, ellenpont-, hangszerelés- és elemzéstechnikai szakkönyv gyűjteménye, részben azonnal böngészőben olvasható, részben ingyenes digitális kölcsönzéssel elérhető formában.',
    laymanSummary:
      'Óriási ingyenes online könyvespolc több ezer zenetörténeti és zeneelméleti könyvvel, amelyek egy része azonnal, másik része ingyenes kölcsönzéssel olvasható.',
    externalLinks: [
      {
        label: 'Open Library gyűjtemény megnyitása',
        url: 'https://openlibrary.org/subjects/music_theory',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-fugue-architecture',
      'node-timbral-blend-stratification',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'portal-uva-music-theory-guide',
    shelf: 'portals',
    categoryBadge: 'Egyetemi forrásajánló · Ingyenes',
    portalAccess: 'open-access',
    title: 'University of Virginia Library: Free Online Resources (Music Theory)',
    subtitle:
      'Tematikus egyetemi zenetudományi kutatási útmutató · guides.lib.virginia.edu',
    summary:
      'A University of Virginia könyvtárának tematikus fülekre bontott kutatási útmutatója, amely külön gyűjti a szabad zenetörténeti, szerzői jogi, világzenei, e-folyóiratos és zenetudományi blogos forrásokat.',
    laymanSummary:
      'Könyvtárosok által összeválogatott ingyenes linkgyűjtemény zenetörténethez, kottákhoz, világzenéhez és megbízható zenei blogokhoz.',
    externalLinks: [
      {
        label: 'UVA forrásajánló megnyitása',
        url: 'https://guides.lib.virginia.edu/c.php?g=515223&p=3520589',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-ethnomusicology-folk-research',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'portal-imslp',
    shelf: 'portals',
    categoryBadge: 'Nemzetközi kottatár · Közkincs',
    portalAccess: 'open-access',
    title: 'IMSLP / Petrucci Music Library (Kottatár és mobilalkalmazás)',
    subtitle: 'Nemzetközi közkincs partitúra- és hangfelvétel-tár · imslp.org',
    summary:
      'A világ legnagyobb ingyenes közkincs partitúra- és hangfelvétel-gyűjteménye (teljes zenekari partitúrákkal, első kiadásokkal és kézirat-fakszimilékkel; az EU-ban a szerző halála után 70 évvel válnak szabadon hozzáférhetővé).',
    laymanSummary:
      'A klasszikus zene ingyenes kottatára böngészőben és mobilon is: teljes partitúrák, első kiadások és történelmi kéziratok nyithatók meg rajta.',
    externalLinks: [
      {
        label: 'IMSLP webes kottatár',
        url: 'https://imslp.org/',
        kind: 'portal',
      },
      {
        label: 'IMSLP alkalmazás (Google Play)',
        url: 'https://play.google.com/store/apps/details?id=com.imslp.app&hl=hu',
        kind: 'portal',
      },
    ],
    relatedWorkIds: ['bach-bwv582', 'beethoven-sym7', 'bach-bwv988'],
    relatedConceptIds: [
      'node-goldberg-canon-architecture',
      'node-passacaglia-ostinato',
    ],
  },
  {
    id: 'portal-oszk-zenemutar',
    shelf: 'portals',
    categoryBadge: 'Magyar nemzeti gyűjtemény · Ingyenes',
    portalAccess: 'open-access',
    title: 'OSZK Zeneműtár (Országos Széchényi Könyvtár)',
    subtitle: 'A magyar nemzeti könyvtár zeneműtári gyűjteménye · oszk.hu',
    summary:
      'A magyar nemzeti könyvtár zeneműtári portálja nyomtatott kottákkal, zeneszerzői autográf kéziratokkal, hagyatékokkal és magyar zenetörténeti forrásokkal.',
    laymanSummary:
      'Az Országos Széchényi Könyvtár zenei kincstára, ahol hazai kéziratokról, régi kottákról és magyar zeneszerzők hagyatékairól tájékozódhatsz.',
    externalLinks: [
      {
        label: 'OSZK Zeneműtár megnyitása',
        url: 'https://oszk.hu/zenemuvek',
        kind: 'portal',
      },
    ],
    relatedComposerIds: ['liszt', 'bartok', 'kodaly'],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'portal-oszk-hangtar',
    shelf: 'portals',
    categoryBadge: 'Magyar hangarchívum · Ingyenes',
    portalAccess: 'open-access',
    title: 'OSZK Hangtár (Digitalizált történeti gramofonfelvételek)',
    subtitle: 'Online magyar történeti hangarchívum · hangtar.oszk.hu',
    summary:
      'Az Országos Széchényi Könyvtár ingyenesen hallgatható online hangarchívuma több mint kétezer digitalizált gramofonlemez négyezer történeti hangfelvételével, köztük Liszt Ferenc, Bartók Béla és Lehár Ferenc műveivel.',
    laymanSummary:
      'Ingyenes magyar időutazás a korai lemezfelvételek világába: több ezer régi gramofonfelvétel hallgatható meg közvetlenül a böngészőben.',
    externalLinks: [
      {
        label: 'OSZK Hangtár megnyitása',
        url: 'https://hangtar.oszk.hu/',
        kind: 'portal',
      },
    ],
    relatedComposerIds: ['liszt', 'bartok'],
    relatedWorkIds: ['liszt-sonata-bminor', 'bartok-sz106'],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  {
    id: 'portal-fszek-zgy',
    shelf: 'portals',
    categoryBadge: 'Magyar zenei könyvtár · Részben olvasójeggyel',
    portalAccess: 'library-card',
    title: 'Fővárosi Szabó Ervin Könyvtár: Zenei Gyűjtemény',
    subtitle:
      'FSZEK digitális zenei tartalmak és távoli adatbázis-elérés · fszek.hu',
    summary:
      'Az FSZEK Zenei Gyűjteményének digitális tartalmai és távoli elérésű szakirodalmi adatbázisai (a szabad tartalmak mellett érvényes könyvtári olvasójeggyel többek között az Oxford Music Online is elérhető).',
    laymanSummary:
      'A budapesti Szabó Ervin Könyvtár zenei portálja: a szabad gyűjtemények mellett érvényes könyvtári olvasójeggyel otthonról is megnyithatók prémium zenei lexikonok (pl. Oxford Music Online).',
    externalLinks: [
      {
        label: 'FSZEK Zenei Gyűjtemény megnyitása',
        url: 'https://fszek.hu/music/zgy-digitalis-tartalmak',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-verbunkos-cimbalom-kodaly',
    ],
  },
  {
    id: 'portal-lfze-adatbazisok-2025',
    shelf: 'portals',
    categoryBadge: 'Zeneakadémiai adatbázis-lista · PDF · Ingyenes',
    portalAccess: 'open-access',
    title: 'LFZE Könyvtár: Ingyenesen elérhető zenei adatbázisok (2025)',
    subtitle: 'Liszt Ferenc Zeneművészeti Egyetem Könyvtára · PDF útmutató',
    yearLabel: '2025',
    summary:
      'A Liszt Ferenc Zeneművészeti Egyetem Könyvtárának hivatalos, 2025-ös PDF-összefoglalója a hazai és nemzetközi szabadon hozzáférhető zenei digitális tárakról, lexikonokról és folyóiratokról.',
    laymanSummary:
      'A Zeneakadémia könyvtárosainak 2025-ös hivatalos PDF-listája a legjobb ingyenes magyar és külföldi zenei adatbázisokról.',
    externalLinks: [
      {
        label: 'LFZE 2025 PDF-lista megnyitása',
        url: 'https://lfze.hu/data/LFZE.HU/konyvtar/adatbazisok/ingyenesen_elerheto_zenei_adatbazisok_2025.pdf',
        kind: 'portal',
      },
    ],
    relatedComposerIds: ['liszt', 'kodaly'],
    relatedWorkIds: [],
    relatedConceptIds: ['node-liszt-academy-tradition'],
  },
  {
    id: 'portal-zeneigyujtemeny-szakkonyvek',
    shelf: 'portals',
    categoryBadge: 'Magyar szakkönyv-kalauz · Ingyenes',
    portalAccess: 'open-access',
    title: 'Online olvasható zenei szakkönyvek (Zenei Gyűjtemény áttekintés)',
    subtitle:
      'Magyar könyvtárosi válogatás digitális szakkönyvekről · zeneigyujtemeny.wordpress.com',
    yearLabel: '2020',
    summary:
      'Praktikus hazai könyvtárosi összefoglaló az online olvasható magyar és nemzetközi zenei szakkönyvekről, lexikonokról és digitalizált kézikönyvekről.',
    laymanSummary:
      'Közérthető magyar könyvtárosi kalauz ahhoz, hol találhatsz teljesen ingyen, online lapozható zenei kézikönyveket és lexikonokat.',
    externalLinks: [
      {
        label: 'Szakkönyv-kalauz megnyitása',
        url: 'https://zeneigyujtemeny.wordpress.com/2020/03/23/online-olvashato-zenei-szakkonyvek/',
        kind: 'portal',
      },
    ],
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-ethnomusicology-folk-research',
    ],
  },
];

export const LIBRARY_SOURCES: readonly LibrarySourceItem[] = [
  ...JOURNAL_LIBRARY_ITEMS,
  ...MONOGRAPH_LIBRARY_ITEMS,
  ...WIKIPEDIA_LIBRARY_ITEMS,
  ...IMSLP_SCORE_ITEMS,
  ...MEK_LIBRARY_ITEMS,
  ...VIDEO_LIBRARY_ITEMS,
  ...PORTAL_LIBRARY_ITEMS,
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
  'node-verismo-aria-dramaturgy': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Verizmus',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Verismo_(music)',
      kind: 'wikipedia-en',
    },
  ],
  'node-baroque-ritornello-program-music': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Ritornello',
      kind: 'wikipedia-en',
    },
  ],
  'node-concerto-grosso-pastorale': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Concerto_grosso',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Concerto_grosso',
      kind: 'wikipedia-en',
    },
  ],
  'node-oratorio-parody-chorale': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Orat%C3%B3rium',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Oratorio',
      kind: 'wikipedia-en',
    },
  ],
  'node-classical-surprise-variation': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/Vari%C3%A1ci%C3%B3_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Variation_(music)',
      kind: 'wikipedia-en',
    },
  ],
  'node-polyrhythm-ostinato-sacre': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Polyrhythm',
      kind: 'wikipedia-en',
    },
  ],
  'node-orchestration-promenade-pictures': [
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Orchestration',
      kind: 'wikipedia-en',
    },
  ],
  'node-goldberg-canon-architecture': [
    {
      label: 'Magyar Wikipédia',
      url: 'https://hu.wikipedia.org/wiki/K%C3%A1non_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia',
      url: 'https://en.wikipedia.org/wiki/Canon_(music)',
      kind: 'wikipedia-en',
    },
  ],
  'node-octatonic-polytonality': [
    {
      label: 'Angol Wikipédia · Octatonic scale',
      url: 'https://en.wikipedia.org/wiki/Octatonic_scale',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Polytonality',
      url: 'https://en.wikipedia.org/wiki/Polytonality',
      kind: 'wikipedia-en',
    },
  ],
  'node-timbral-blend-stratification': [
    {
      label: 'Magyar Wikipédia · Hangszerelés',
      url: 'https://hu.wikipedia.org/wiki/Hangszerel%C3%A9s',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Orchestration',
      url: 'https://en.wikipedia.org/wiki/Orchestration',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Timbre',
      url: 'https://en.wikipedia.org/wiki/Timbre',
      kind: 'wikipedia-en',
    },
  ],
  'node-canon-quodlibet-french-overture': [
    {
      label: 'Magyar Wikipédia · Kánon (zene)',
      url: 'https://hu.wikipedia.org/wiki/K%C3%A1non_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Canon (music)',
      url: 'https://en.wikipedia.org/wiki/Canon_(music)',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Quodlibet',
      url: 'https://en.wikipedia.org/wiki/Quodlibet',
      kind: 'wikipedia-en',
    },
  ],
  'node-english-pastoral-modality': [
    {
      label: 'Magyar Wikipédia · Pentatónia',
      url: 'https://hu.wikipedia.org/wiki/Pentat%C3%B3nia',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Pentatonic scale',
      url: 'https://en.wikipedia.org/wiki/Pentatonic_scale',
      kind: 'wikipedia-en',
    },
  ],
  'node-classical-motet-sotto-voce': [
    {
      label: 'Magyar Wikipédia · Motetta',
      url: 'https://hu.wikipedia.org/wiki/Motetta',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Motet',
      url: 'https://en.wikipedia.org/wiki/Motet',
      kind: 'wikipedia-en',
    },
  ],
  'node-postminimalism-recomposition': [
    {
      label: 'Angol Wikipédia · Postminimalism',
      url: 'https://en.wikipedia.org/wiki/Postminimalism',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Minimal music',
      url: 'https://en.wikipedia.org/wiki/Minimal_music',
      kind: 'wikipedia-en',
    },
  ],
  'node-verbunkos-cimbalom-kodaly': [
    {
      label: 'Magyar Wikipédia · Verbunkos',
      url: 'https://hu.wikipedia.org/wiki/Verbunkos',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Cimbalom',
      url: 'https://hu.wikipedia.org/wiki/Cimbalom',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Verbunkos',
      url: 'https://en.wikipedia.org/wiki/Verbunkos',
      kind: 'wikipedia-en',
    },
  ],
  'node-baroque-oratorio-chorus-handel': [
    {
      label: 'Magyar Wikipédia · Oratórium',
      url: 'https://hu.wikipedia.org/wiki/Orat%C3%B3rium',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Messiah (Handel)',
      url: 'https://en.wikipedia.org/wiki/Messiah_(Handel)',
      kind: 'wikipedia-en',
    },
  ],
  'node-ballet-suite-celesta-tchaikovsky': [
    {
      label: 'Magyar Wikipédia · Cseleszta',
      url: 'https://hu.wikipedia.org/wiki/Cseleszta',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Celesta',
      url: 'https://en.wikipedia.org/wiki/Celesta',
      kind: 'wikipedia-en',
    },
  ],
  'node-carol-ostinato-shchedryk': [
    {
      label: 'Magyar Wikipédia · Ostinato',
      url: 'https://hu.wikipedia.org/wiki/Ostinato',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Carol of the Bells',
      url: 'https://en.wikipedia.org/wiki/Carol_of_the_Bells',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Silent Night',
      url: 'https://en.wikipedia.org/wiki/Silent_Night',
      kind: 'wikipedia-en',
    },
  ],
  'node-messiah-part1-prophecy-pastorale': [
    {
      label: 'Magyar Wikipédia · Messiás (Händel)',
      url: 'https://hu.wikipedia.org/wiki/Messi%C3%A1s_(H%C3%A4ndel)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Messiah (Handel)',
      url: 'https://en.wikipedia.org/wiki/Messiah_(Handel)',
      kind: 'wikipedia-en',
    },
  ],
  'node-clarino-baroque-trumpet-telemann': [
    {
      label: 'Magyar Wikipédia · Trombita',
      url: 'https://hu.wikipedia.org/wiki/Trombita',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Baroque trumpet',
      url: 'https://en.wikipedia.org/wiki/Baroque_trumpet',
      kind: 'wikipedia-en',
    },
  ],
  'node-magnificat-five-voice-polyphony': [
    {
      label: 'Angol Wikipédia · Magnificat (Bach)',
      url: 'https://en.wikipedia.org/wiki/Magnificat_(Bach)',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Tonus peregrinus',
      url: 'https://en.wikipedia.org/wiki/Tonus_peregrinus',
      kind: 'wikipedia-en',
    },
  ],
  'node-chorale-cantata-wachet-auf': [
    {
      label: 'Angol Wikipédia · Wachet auf, ruft uns die Stimme, BWV 140',
      url: 'https://en.wikipedia.org/wiki/Wachet_auf,_ruft_uns_die_Stimme,_BWV_140',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Chorale cantata',
      url: 'https://en.wikipedia.org/wiki/Chorale_cantata',
      kind: 'wikipedia-en',
    },
  ],
  // Wave 31: 6 new concepts
  'node-bolero-ostinato-crescendo': [
    {
      label: 'Magyar Wikipédia · Ostinato',
      url: 'https://hu.wikipedia.org/wiki/Ostinato',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Boléro (Ravel)',
      url: 'https://hu.wikipedia.org/wiki/Bol%C3%A9ro_(Ravel)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Boléro',
      url: 'https://en.wikipedia.org/wiki/Bol%C3%A9ro',
      kind: 'wikipedia-en',
    },
  ],
  'node-prokofiev-ballet-leitmotif': [
    {
      label: 'Magyar Wikipédia · Vezérmotívum',
      url: 'https://hu.wikipedia.org/wiki/Vez%C3%A9rmot%C3%ADvum',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Leitmotif',
      url: 'https://en.wikipedia.org/wiki/Leitmotif',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Romeo and Juliet (Prokofiev)',
      url: 'https://en.wikipedia.org/wiki/Romeo_and_Juliet_(Prokofiev)',
      kind: 'wikipedia-en',
    },
  ],
  'node-tristan-chord-chromaticism': [
    {
      label: 'Magyar Wikipédia · Trisztán és Izolda (opera)',
      url: 'https://hu.wikipedia.org/wiki/Triszt%C3%A1n_%C3%A9s_Izolda_(opera)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Tristan chord',
      url: 'https://en.wikipedia.org/wiki/Tristan_chord',
      kind: 'wikipedia-en',
    },
  ],
  'node-tone-poem-bitonality-zarathustra': [
    {
      label: 'Magyar Wikipédia · Szimfonikus költemény',
      url: 'https://hu.wikipedia.org/wiki/Szimfonikus_k%C3%B6ltem%C3%A9ny',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Symphonic poem',
      url: 'https://en.wikipedia.org/wiki/Symphonic_poem',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Polytonality',
      url: 'https://en.wikipedia.org/wiki/Polytonality',
      kind: 'wikipedia-en',
    },
  ],
  'node-film-organ-minimalism-zimmer': [
    {
      label: 'Magyar Wikipédia · Filmzene',
      url: 'https://hu.wikipedia.org/wiki/Filmzene',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Film score',
      url: 'https://en.wikipedia.org/wiki/Film_score',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Pipe organ',
      url: 'https://en.wikipedia.org/wiki/Pipe_organ',
      kind: 'wikipedia-en',
    },
  ],
  'node-russian-bell-prelude-rachmaninoff': [
    {
      label: 'Magyar Wikipédia · Prelúdium (zene)',
      url: 'https://hu.wikipedia.org/wiki/Prel%C3%BAdium_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Prelude (music)',
      url: 'https://en.wikipedia.org/wiki/Prelude_(music)',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Prelude in C-sharp minor (Rachmaninoff)',
      url: 'https://en.wikipedia.org/wiki/Prelude_in_C-sharp_minor_(Rachmaninoff)',
      kind: 'wikipedia-en',
    },
  ],
};

export const WORK_SUPPLEMENTAL_LINKS: Readonly<
  Record<string, readonly LibraryExternalLink[]>
> = {
  'richter-recomposed': [
    {
      label: 'Hivatalos DG YouTube-album (18 tétel)',
      url: 'https://www.youtube.com/playlist?list=OLAK5uy_nlVsyX0dWJn0qJiTWyyxgw7nu_Z7AjeYU',
      kind: 'archive',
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
  const supplementalLinks = WORK_SUPPLEMENTAL_LINKS[workId] ?? [];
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
  if (supplementalLinks.length > 0) {
    links.push(...supplementalLinks);
  }
  return links;
}

export function getLibraryItemById(
  itemId: string,
): LibrarySourceItem | undefined {
  return LIBRARY_SOURCES.find((item) => item.id === itemId);
}
