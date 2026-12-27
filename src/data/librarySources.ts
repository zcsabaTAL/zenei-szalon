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
  // Wave 33: 16 live-verified Open Access scholarly articles
  'rahn-2022',
  'nikolsky-2016',
  'bergua-cavero-2013',
  'campbell-2013',
  'poirier-quinot-2025',
  'nunes-le-page-2022',
  'brea-lopez-2004',
  'linklater-2000',
  'lehtonen-1996',
  'greenia-sanchez-2021',
  'wibberley-1996',
  'pahl-2025',
  'wieczorek-2023',
  'duerhammer-2011',
  'brooks-2003',
  'kertz-welzel-2023',
  // Wave 36: 2 live-verified Music Theory Online Open Access articles (Stravinsky/Bartok -> Prog Rock & Metal)
  'mccandless-2013',
  'lucas-2018',
  // Wave 39: 9 live-verified Open Access scholarly articles (10 canonical works)
  'blaszkiewicz-2022',
  'rothstein-2008',
  'platt-2012',
  'kolkowski-2015',
  'comen-2018',
  'bakulina-2017',
  'durand-2017',
  'macneil-2010',
  'grebneva-2018',
  // Wave 41: 10 live-verified Open Access scholarly articles
  'ockelford-2009',
  'shea-2020',
  'milella-2022',
  'pipas-2025',
  'robin-2020',
  'noorduin-2020',
  'stayer-1995',
  'bonomi-2013',
  'hussey-2003',
  'brown-2009',
  // Wave 42: 11 live-verified Open Access scholarly & philosophical citations
  'maliniak-2025',
  'leitmeir-2023',
  'zhou-2012',
  'bian-2017',
  'chung-1988',
  'turner-2015',
  'till-2010',
  'bristow-sep-enlightenment',
  'ginsborg-sep-kant-aesthetics',
  'thornton-iep-freud',
  'bell-sep-communitarianism',
  // Wave 43: 11 live-verified Open Access scholarly & philosophical citations
  'kania-2017',
  'gorodeisky-2016',
  'fodor-2011',
  'lee-2023',
  'salmonson-2019',
  'santoso-2023',
  'doge-2018',
  'veenstra-2017',
  'lisi-2026',
  'atkinson-2019',
  'medina-gray-2019',
  // Wave 44: 15 live-verified Open Access scholarly citations (+ 1 Open Music Theory v2 textbook chapter below)
  'coca-2010',
  'loges-2021',
  'rusch-2014',
  'rothstein-2005',
  'lehner-2010',
  'unlu-dinc-2024',
  'vejvodova-2019',
  'schick-1994',
  'dayan-2009',
  'marion-2007',
  'mcfarland-2009',
  'stankis-2015',
  'taylor-hurley-2015',
  'garcia-quinones-2022',
  'lundblad-2022',
]);

const OPEN_TEXTBOOK_CITATION_IDS = new Set<string>([
  'omt-sonata-theory',
  'omt-modal-mixture',
  'omt-meter-rhythm',
  'omt-collections-2021',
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
  'parker-2012',
  'fairclough-2018',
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
      label: 'Teljes cikk (Colloquia Artium / DOI OA)',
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
  // Wave 33: 16 live-verified Open Access scholarly articles
  'rahn-2022': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.22.28.1/mto.22.28.1.rahn.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.28.1.7',
      kind: 'doi',
    },
  ],
  'nikolsky-2016': [
    {
      label: 'Teljes cikk (PubMed Central OA)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4776054/',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI (Frontiers in Psychology)',
      url: 'https://doi.org/10.3389/fpsyg.2016.00211',
      kind: 'doi',
    },
  ],
  'bergua-cavero-2013': [
    {
      label: 'Teljes cikk (OpenEdition / Anabases OA)',
      url: 'https://journals.openedition.org/anabases/4347',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.4000/anabases.4347',
      kind: 'doi',
    },
  ],
  'campbell-2013': [
    {
      label: 'Teljes cikk (Eikón / Imago, UCM OA)',
      url: 'https://revistas.ucm.es/index.php/EIKO/article/view/73380',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.5209/eiko.73380',
      kind: 'doi',
    },
  ],
  'poirier-quinot-2025': [
    {
      label: 'Teljes cikk (MDPI Acoustics OA)',
      url: 'https://www.mdpi.com/2624-599X/7/4/66',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.3390/acoustics7040066',
      kind: 'doi',
    },
  ],
  'nunes-le-page-2022': [
    {
      label: 'Teljes tanulmány (HAL Open Science)',
      url: 'https://hal.science/hal-03778963',
      kind: 'archive',
    },
  ],
  'brea-lopez-2004': [
    {
      label: 'Teljes cikk (Universidad de Sevilla idUS OA)',
      url: 'https://idus.us.es/handle/11441/82498',
      kind: 'archive',
    },
  ],
  'linklater-2000': [
    {
      label: 'Teljes tanulmány (uO Research / DOI OA)',
      url: 'https://doi.org/10.20381/ruor-16253',
      kind: 'doi',
    },
  ],
  'lehtonen-1996': [
    {
      label: 'Teljes cikk (Historiallinen Aikakauskirja / DOI OA)',
      url: 'https://doi.org/10.54331/haik.172777',
      kind: 'doi',
    },
  ],
  'greenia-sanchez-2021': [
    {
      label: 'Teljes cikk (Ad limina / DOI OA)',
      url: 'https://doi.org/10.61890/adlimina/12.2021/10',
      kind: 'doi',
    },
  ],
  'wibberley-1996': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.96.2.5/mto.96.2.5.wibberley.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.2.5.1',
      kind: 'doi',
    },
  ],
  'pahl-2025': [
    {
      label: 'Hivatalos DOI (Musical Offerings, Cedarville OA)',
      url: 'https://doi.org/10.15385/jmo.2025.16.1.2',
      kind: 'doi',
    },
  ],
  'wieczorek-2023': [
    {
      label: 'Teljes cikk (Muzyka / IS PAN OA)',
      url: 'https://czasopisma.ispan.pl/index.php/m/article/view/1686',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.36744/m.1686',
      kind: 'doi',
    },
  ],
  'duerhammer-2011': [
    {
      label: 'Teljes cikk (Nota Bene, Western University OA)',
      url: 'https://ojs.lib.uwo.ca/index.php/notabene/article/view/6558',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.5206/notabene.v3i1.6558',
      kind: 'doi',
    },
  ],
  'brooks-2003': [
    {
      label: 'Teljes cikk (ScholarWorks@UARK OA)',
      url: 'https://scholarworks.uark.edu/inquiry/vol4/iss1/5/',
      kind: 'archive',
    },
  ],
  'kertz-welzel-2023': [
    {
      label: 'Teljes cikk (Nordic Research in Music Education OA)',
      url: 'https://nrme.no/index.php/nrme/article/view/5431',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.23865/nrme.v4.5431',
      kind: 'doi',
    },
  ],
  'mccandless-2013': [
    {
      label: 'Teljes cikk (Music Theory Online 19.2 OA)',
      url: 'https://mtosmt.org/issues/mto.13.19.2/mto.13.19.2.mccandless.html',
      kind: 'archive',
    },
  ],
  'lucas-2018': [
    {
      label: 'Teljes cikk (Music Theory Online 24.3 OA)',
      url: 'https://mtosmt.org/issues/mto.18.24.3/mto.18.24.3.lucas.html',
      kind: 'archive',
    },
  ],
  // Wave 39: 9 live-verified Open Access scholarly articles
  'blaszkiewicz-2022': [
    {
      label: 'Teljes cikk (Cambridge Opera Journal OA)',
      url: 'https://www.cambridge.org/core/journals/cambridge-opera-journal/article/verdi-auber-and-the-aidatype/D6BFD05EB942EA991598947B5DD497CF',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.1017/S0954586722000118',
      kind: 'doi',
    },
  ],
  'rothstein-2008': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.08.14.1/mto.08.14.1.rothstein.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.14.1.3',
      kind: 'doi',
    },
  ],
  'platt-2012': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.12.18.2/mto.12.18.2.platt.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.18.2.9',
      kind: 'doi',
    },
  ],
  'kolkowski-2015': [
    {
      label: 'Teljes cikk (Science Museum Group Journal OA)',
      url: 'https://journal.sciencemuseum.ac.uk/article/acoustic-recording/',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.15180/150302',
      kind: 'doi',
    },
  ],
  'comen-2018': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.18.24.3/mto.18.24.3.comen.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.24.3.12',
      kind: 'doi',
    },
  ],
  'bakulina-2017': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://mtosmt.org/issues/mto.17.23.4/mto.17.23.4.bakulina.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.23.4.2',
      kind: 'doi',
    },
  ],
  'durand-2017': [
    {
      label: 'Teljes cikk (OpenEdition / Cahiers d\'études germaniques OA)',
      url: 'https://journals.openedition.org/ceg/431',
      kind: 'archive',
    },
  ],
  'macneil-2010': [
    {
      label: 'Teljes tanulmány (UBC cIRcle OA)',
      url: 'https://open.library.ubc.ca/soa/cIRcle/collections/ubctheses/24/items/1.0095178',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.14288/1.0095178',
      kind: 'doi',
    },
  ],
  'grebneva-2018': [
    {
      label: 'Teljes PDF (Intermusic Kharkiv OA)',
      url: 'https://intermusic.kh.ua/vypusk49/Vip_49_8_Grebneva.pdf',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.34064/khnum1-49.08',
      kind: 'doi',
    },
  ],
  // Wave 41: 12 verified scholarly citations (10 Open Access + 2 DOI journal articles)
  'ockelford-2009': [
    {
      label: 'Teljes cikk (ZGMTH OA)',
      url: 'https://www.gmth.de/zeitschrift/artikel/400.aspx',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31751/400',
      kind: 'doi',
    },
  ],
  'shea-2020': [
    {
      label: 'Teljes cikk (Empirical Musicology Review OA)',
      url: 'https://emusicology.org/article/id/4537/',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.18061/emr.v14i3-4.6790',
      kind: 'doi',
    },
  ],
  'milella-2022': [
    {
      label: 'Teljes cikk (Cambridge Opera Journal OA / DOI)',
      url: 'https://doi.org/10.1017/S0954586722000295',
      kind: 'doi',
    },
  ],
  'pipas-2025': [
    {
      label: 'Teljes cikk (Transilvania University of Braşov OA)',
      url: 'https://webbut.unitbv.ro/index.php/Series_VIII/article/view/8788',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31926/but.pa.2024.17.66.2.12',
      kind: 'doi',
    },
  ],
  'robin-2020': [
    {
      label: 'Teljes cikk (Anales de Filología Francesa OA)',
      url: 'https://revistas.um.es/analesff/article/view/401511',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.6018/analesff.401511',
      kind: 'doi',
    },
  ],
  'noorduin-2020': [
    {
      label: 'Teljes cikk (Oxford University Research Archive OA)',
      url: 'https://ora.ox.ac.uk/objects/uuid:a8aac0f6-2063-4cd7-8842-e2f8a9a48bd9',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.1017/S1479409820000026',
      kind: 'doi',
    },
  ],
  'stayer-1995': [
    {
      label: 'Teljes cikk (Loyola University Chicago eCommons OA)',
      url: 'https://ecommons.luc.edu/english_facpubs/110/',
      kind: 'archive',
    },
  ],
  'bonomi-2013': [
    {
      label: 'Teljes cikk (Istituto Lombardo OA)',
      url: 'https://www.ilasl.org/index.php/Incontri/article/view/122',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.4081/incontri.2013.122',
      kind: 'doi',
    },
  ],
  'parker-2012': [
    {
      label: 'Eredeti cikk (Journal of Modern Italian Studies / DOI)',
      url: 'https://doi.org/10.1080/1354571X.2012.702581',
      kind: 'doi',
    },
  ],
  'hussey-2003': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://www.mtosmt.org/issues/mto.03.9.1/mto.03.9.1.hussey.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.9.1.2',
      kind: 'doi',
    },
  ],
  'brown-2009': [
    {
      label: 'Teljes cikk (Music Theory Online)',
      url: 'https://www.mtosmt.org/issues/mto.09.15.2/mto.09.15.2.brown.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.15.2.2',
      kind: 'doi',
    },
  ],
  'fairclough-2018': [
    {
      label: 'Eredeti cikk (Journal of Musicology / DOI)',
      url: 'https://doi.org/10.1525/jm.2018.35.3.336',
      kind: 'doi',
    },
  ],
  'maliniak-2025': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.25.31.3/mto.25.31.3.maliniak.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.31.3.5',
      kind: 'doi',
    },
  ],
  'leitmeir-2023': [
    {
      label: 'Teljes cikk (Cambridge Core OA)',
      url: 'https://www.cambridge.org/core/journals/nineteenth-century-music-review/article/creativity-performance-and-problems-of-authorship-clara-schumanns-cadenzas-for-mozarts-d-minor-concerto-k466/0CD8C283163A239709A7A788DCF86F39',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.1017/S1479409823000046',
      kind: 'doi',
    },
  ],
  'zhou-2012': [
    {
      label: 'Teljes dolgozat PDF (Rice University Digital Scholarship OA)',
      url: 'https://repository.rice.edu/bitstreams/4240fb70-c51d-4d49-89aa-74ad714d3442/download',
      kind: 'archive',
    },
  ],
  'bian-2017': [
    {
      label: 'Teljes dolgozat (UBC cIRcle OA)',
      url: 'https://open.library.ubc.ca/soa/cIRcle/collections/ubctheses/24/items/1.0355143',
      kind: 'archive',
    },
  ],
  'chung-1988': [
    {
      label: 'Teljes disszertáció (OhioLINK ETD OA)',
      url: 'https://etd.ohiolink.edu/acprod/odb_etd/r/etd/search/10?p10_accession_num=osu1487591658173218',
      kind: 'archive',
    },
  ],
  'turner-2015': [
    {
      label: 'Teljes disszertáció (White Rose eTheses OA)',
      url: 'https://etheses.whiterose.ac.uk/id/eprint/12685/',
      kind: 'archive',
    },
  ],
  'till-2010': [
    {
      label: 'Teljes cikk PDF (University of Huddersfield Repository OA)',
      url: 'https://eprints.hud.ac.uk/id/eprint/13251/1/TillPrince_Iconography_RT.pdf',
      kind: 'archive',
    },
  ],
  'bristow-sep-enlightenment': [
    {
      label: 'Teljes szócikk (Stanford Encyclopedia of Philosophy OA)',
      url: 'https://plato.stanford.edu/entries/enlightenment/',
      kind: 'archive',
    },
  ],
  'ginsborg-sep-kant-aesthetics': [
    {
      label: 'Teljes szócikk (Stanford Encyclopedia of Philosophy OA)',
      url: 'https://plato.stanford.edu/entries/kant-aesthetics/',
      kind: 'archive',
    },
  ],
  'thornton-iep-freud': [
    {
      label: 'Teljes szócikk (Internet Encyclopedia of Philosophy OA)',
      url: 'https://iep.utm.edu/freud/',
      kind: 'archive',
    },
  ],
  'bell-sep-communitarianism': [
    {
      label: 'Teljes szócikk (Stanford Encyclopedia of Philosophy OA)',
      url: 'https://plato.stanford.edu/entries/communitarianism/',
      kind: 'archive',
    },
  ],
  // Wave 43: 11 live-verified Open Access citations
  'kania-2017': [
    {
      label: 'Teljes szócikk (Stanford Encyclopedia of Philosophy OA)',
      url: 'https://plato.stanford.edu/entries/music/',
      kind: 'archive',
    },
  ],
  'gorodeisky-2016': [
    {
      label: 'Teljes szócikk (Stanford Encyclopedia of Philosophy OA)',
      url: 'https://plato.stanford.edu/entries/aesthetics-19th-romantic/',
      kind: 'archive',
    },
  ],
  'fodor-2011': [
    {
      label: 'Teljes cikk (Studia UBB Musica OA)',
      url: 'https://studia.reviste.ubbcluj.ro/index.php/subbmusica/article/view/8948',
      kind: 'archive',
    },
  ],
  'lee-2023': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.23.29.4/mto.23.29.4.lee.html',
      kind: 'archive',
    },
  ],
  'salmonson-2019': [
    {
      label: 'Teljes cikk (Nota Bene, Western University OA)',
      url: 'https://ojs.lib.uwo.ca/index.php/notabene/article/view/8144',
      kind: 'archive',
    },
  ],
  'santoso-2023': [
    {
      label: 'Teljes cikk (Jurnal Seni Musik OA)',
      url: 'https://ojs.uph.edu/index.php/JSM/article/view/6782',
      kind: 'archive',
    },
  ],
  'doge-2018': [
    {
      label: 'Teljes cikk (Musicologica Olomucensia OA)',
      url: 'https://musicologica.upol.cz/artkey/mus-201801-0009.php',
      kind: 'archive',
    },
  ],
  'veenstra-2017': [
    {
      label: 'Teljes dolgozat (Utrecht University Repository OA)',
      url: 'https://studenttheses.uu.nl/handle/20.500.12932/27955',
      kind: 'archive',
    },
  ],
  'lisi-2026': [
    {
      label: 'Teljes dolgozat (University of Auckland ResearchSpace OA)',
      url: 'https://hdl.handle.net/2292/75666',
      kind: 'archive',
    },
  ],
  'atkinson-2019': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.19.25.2/mto.19.25.2.atkinson.html',
      kind: 'archive',
    },
  ],
  'medina-gray-2019': [
    {
      label: 'Teljes cikk PDF (Music Theory Online OA)',
      url: 'https://www.mtosmt.org/issues/mto.19.25.3/mto.19.25.3.medina.gray.pdf',
      kind: 'archive',
    },
  ],
  // Wave 44: 16 live-verified Open Access scholarly & Open Music Theory v2 links
  'coca-2010': [
    {
      label: 'Teljes cikk (Studia UBB Musica OA)',
      url: 'https://studia.reviste.ubbcluj.ro/index.php/subbmusica/article/view/9010',
      kind: 'archive',
    },
  ],
  'loges-2021': [
    {
      label: 'Teljes cikk (ZGMTH OA)',
      url: 'https://www.gmth.de/zeitschrift/artikel/1130.aspx',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31751/1130',
      kind: 'doi',
    },
  ],
  'rusch-2014': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.14.20.3/mto.14.20.3.rusch.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.20.3.12',
      kind: 'doi',
    },
  ],
  'rothstein-2005': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.05.11.1/mto.05.11.1.rothstein.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.11.1.3',
      kind: 'doi',
    },
  ],
  'lehner-2010': [
    {
      label: 'Teljes cikk (ZGMTH OA)',
      url: 'https://www.gmth.de/zeitschrift/artikel/600.aspx',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.31751/600',
      kind: 'doi',
    },
  ],
  'unlu-dinc-2024': [
    {
      label: 'Teljes cikk (Studia UBB Musica OA)',
      url: 'https://studia.reviste.ubbcluj.ro/index.php/subbmusica/article/view/7267',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.24193/subbmusica.2024.1.12',
      kind: 'doi',
    },
  ],
  'vejvodova-2019': [
    {
      label: 'Teljes cikk PDF (Musicalia, National Museum Prague OA)',
      url: 'https://publikace.nm.cz/en/file/416d7564fa55bb3c51f09126dab333b5/20595/Musicalia%202019%2005%20114-149%20web.pdf',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.37520/muscz.2019.004',
      kind: 'doi',
    },
  ],
  'schick-1994': [
    {
      label: 'Teljes tanulmány (LMU Open Access, München)',
      url: 'https://epub.ub.uni-muenchen.de/5755/',
      kind: 'archive',
    },
  ],
  'dayan-2009': [
    {
      label: 'Teljes tanulmány PDF (Edinburgh Research Explorer OA)',
      url: 'https://www.pure.ed.ac.uk/ws/files/9197272/Truth_in_Art_and_Erik_Saties_Judgement.pdf',
      kind: 'archive',
    },
  ],
  'marion-2007': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.07.13.1/mto.07.13.1.marion.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.13.1.1',
      kind: 'doi',
    },
  ],
  'mcfarland-2009': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.09.15.2/mto.09.15.2.mcfarland.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.15.2.7',
      kind: 'doi',
    },
  ],
  'stankis-2015': [
    {
      label: 'Teljes cikk (Music Theory Online OA)',
      url: 'https://mtosmt.org/issues/mto.15.21.1/mto.15.21.1.stankis.html',
      kind: 'archive',
    },
    {
      label: 'Hivatalos DOI',
      url: 'https://doi.org/10.30535/mto.15.21.1.7',
      kind: 'doi',
    },
  ],
  'taylor-hurley-2015': [
    {
      label: 'Teljes cikk (Journal of Music Research Online OA)',
      url: 'https://www.jmro.org.au/index.php/main/article/view/22',
      kind: 'archive',
    },
  ],
  'garcia-quinones-2022': [
    {
      label: 'Teljes cikk (Transposition / OpenEdition OA)',
      url: 'https://journals.openedition.org/transposition/7314',
      kind: 'archive',
    },
  ],
  'lundblad-2022': [
    {
      label: 'Teljes cikk (Swedish Journal of Music Research OA)',
      url: 'https://publicera.kb.se/stm-sjm/article/view/8896',
      kind: 'archive',
    },
  ],
  'omt-collections-2021': [
    {
      label: 'Collections: Pentatonic, Whole-Tone, Octatonic (Open Music Theory v2)',
      url: 'https://viva.pressbooks.pub/openmusictheory/chapter/collections/',
      kind: 'archive',
    },
    {
      label: 'Diatonic Modes (Open Music Theory v2)',
      url: 'https://viva.pressbooks.pub/openmusictheory/chapter/diatonic-modes/',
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
    relatedWorkIds: [
      'beethoven-sym7',
      'beethoven-sym5',
      'beethoven-egmont',
      'beethoven-sym9',
    ],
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
    relatedWorkIds: ['brahms-sym4', 'brahms-hungarian-dances'],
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
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'mahler-sym5',
      'beethoven-sym5',
      'beethoven-egmont',
    ],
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
    relatedWorkIds: ['corelli-op6-8', 'corelli-op6-4'],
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
    relatedWorkIds: ['vivaldi-four-seasons', 'corelli-op6-8', 'corelli-op6-4'],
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
    relatedWorkIds: ['mussorgsky-pictures', 'strauss-till-eulenspiegel'],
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
    relatedWorkIds: ['mussorgsky-pictures', 'rachmaninoff-piano-concerto-2'],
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
    relatedWorkIds: [
      'mozart-ave-verum',
      'mozart-eine-kleine',
      'mozart-zauberflote-overture',
      'mozart-zauberflote-queen',
      'mozart-piano-concerto-20',
    ],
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
    relatedWorkIds: ['vaughan-williams-lark', 'paganini-caprice-24'],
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
    relatedWorkIds: ['handel-messiah', 'handel-messiah-part1', 'handel-water-music'],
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
    relatedWorkIds: ['kodaly-galanta', 'beethoven-sym5'],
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
    relatedWorkIds: ['strauss-zarathustra', 'strauss-till-eulenspiegel'],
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
    relatedWorkIds: ['rachmaninoff-op3-2', 'rachmaninoff-piano-concerto-2'],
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
    id: 'wiki-performer-imperial-orchestra',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Filmzenei szimfonikus műhely',
    title: 'Imperial Orchestra · Interstellar filmzenei kontextus',
    subtitle: 'Angol nyelvű enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2018',
    summary:
      'Az Imperial Orchestra 2018-ban alapított szimfonikus filmzenei együttesének élő koncertkontextusa és Hans Zimmer 2014-es Interstellar filmzenéjének enciklopédikus áttekintése.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Interstellar_(soundtrack)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'imperial-orchestra',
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
  // Wave 33: +13 Composers, +14 Works, +30 Performers (verified EN/HU Wikipedia links)
  {
    id: 'wiki-composer-hurrian-scribe',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Ókori forrás',
    title: 'Ugariti hurrita himnuszok (Kr. e. 1400 körül)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Kr. e. 1400 körül',
    summary:
      'Az ugariti királyi palotában feltárt hurrita agyagtáblák (köztük a h.6 Nikkal-himnusz), az akkád hangköznevek és az ókori babilóniai lírahangolás enciklopédikus áttekintése.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hurrian_songs',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hurrian-scribe',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: [
      'node-cuneiform-diatonic-tuning',
      'node-ancient-modal-notation',
    ],
  },
  {
    id: 'wiki-composer-mesomedes',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Krétai Meszomédész és Szeikilosz (Kr. u. 130 körül)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Kr. u. 130 körül',
    summary:
      'Hadrianus császár udvari kitharódoszának fennmaradt antik görög himnuszai és Szeikilosz kis-ázsiai sírverse.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Szeikilosz sírverse',
        url: 'https://hu.wikipedia.org/wiki/Szeikilosz_s%C3%ADrverse',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Mesomedes',
        url: 'https://en.wikipedia.org/wiki/Mesomedes',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mesomedes',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: [
      'node-ancient-modal-notation',
      'node-roman-hydraulis-acoustics',
    ],
  },
  {
    id: 'wiki-composer-hildegard',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Bingeni Szent Hildegárd (1098 - 1179)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1098 - 1179',
    summary:
      'A 12. századi látnok apátnő élete, teológiai és természettudományi művei, valamint a Symphonia liturgikus énekgyűjtemény.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bingeni_Szent_Hildeg%C3%A1rd',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hildegard_of_Bingen',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hildegard',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'wiki-composer-perotin',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Pérotin / Perotinus (1160 - 1230 körül)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1160 - 1230',
    summary:
      'A párizsi Notre-Dame iskola nagymesterének munkássága és a három- és négyszólamú organum (Viderunt omnes) születése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Perotinus',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/P%C3%A9rotin',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'perotin',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'wiki-composer-alfonso-x',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Uralkodó és mecénás',
    title: 'X. (Bölcs) Alfonz kasztíliai király (1221 - 1284)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1221 - 1284',
    summary:
      'A toledói és sevillai többkultúrájú királyi udvar és a 420 galíciai-portugál éneket tartalmazó Cantigas de Santa Maria kódex története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/X._Alfonz_kaszt%C3%ADliai_kir%C3%A1ly',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Alfonso_X_of_Castile',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'alfonso-x',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'wiki-composer-machaut',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Guillaume de Machaut (1300 - 1377)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1300 - 1377',
    summary:
      'A 14. századi francia Ars nova legnagyobb zeneszerzője és költője, a Messe de Nostre Dame alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Guillaume_de_Machaut',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Guillaume_de_Machaut',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'machaut',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'wiki-composer-codex-buranus',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Középkori forrás',
    title: 'Codex Buranus és a Carmina Burana vágánsköltői (1230 körül)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1230 körül',
    summary:
      'A bajorországi Benediktbeuern kolostorából származó 13. századi kézirat és a középkori goliard költészet áttekintése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Carmina_Burana_(versgy%C5%B1jtem%C3%A9ny)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Carmina_Burana',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'codex-buranus',
    relatedWorkIds: ['carmina-burana-medieval'],
    relatedConceptIds: ['node-goliard-carmina-burana'],
  },
  {
    id: 'wiki-composer-llibre-vermell',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Középkori kódex',
    title: 'Llibre Vermell de Montserrat (1399 körül)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1399 körül',
    summary:
      'A katalóniai Montserrat kolostorának 14. századi „Vörös Könyve”, benne a zarándokok énekeivel és az Ad mortem festinamus haláltánccal.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'llibre-vermell',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-composer-josquin',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Josquin des Prez (1450 - 1521)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1450 - 1521',
    summary:
      'A franko-flamand reneszánsz polifónia legnagyobb mestere, az átható imitáció és a motettaművészet megújítója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Josquin_des_Prez',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Josquin_des_Prez',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'josquin',
    relatedWorkIds: ['josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-composer-palestrina',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Giovanni Pierluigi da Palestrina (1525 - 1594)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1525 - 1594',
    summary:
      'A római késő reneszánsz vokális polifónia klasszikusa, a Missa Papae Marcelli és a stilus antiquus ellenpont megteremtője.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Giovanni_Pierluigi_da_Palestrina',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Giovanni_Pierluigi_da_Palestrina',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'palestrina',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-composer-bakfark',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Bakfark Bálint (1507 - 1576)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1507 - 1576',
    summary:
      'Az erdélyi brassói születésű magyar lantművész és zeneszerző európai pályája, a Lyoni és a Krakkói lantkönyv története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bakfark_B%C3%A1lint',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/B%C3%A1lint_Bakfark',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bakfark',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'wiki-composer-monteverdi',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Claudio Monteverdi (1567 - 1643)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1567 - 1643',
    summary:
      'A mantovai és velencei mester élete, a seconda pratica esztétikája és az 1607-es L\'Orfeo operatörténeti jelentősége.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Claudio_Monteverdi',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Claudio_Monteverdi',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'monteverdi',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'wiki-composer-carl-orff',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Carl Orff (1895 - 1982)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1895 - 1982',
    summary:
      'A 20. századi német zeneszerző és zenepedagógus (Orff-Schulwerk) pályája, a Carmina Burana keletkezése és történeti kontextusa.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Carl_Orff',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Carl_Orff',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'carl-orff',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: ['node-orff-elemental-ostinato'],
  },
  // +14 Works
  {
    id: 'wiki-work-hurrian-hymn-h6',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Hurrita himnusz Nikkal istennőhöz (h.6)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Kr. e. 1400 körül',
    summary:
      'Az ugariti h.6 agyagtábla felfedezése, ékírásos hangköz-jelölései és modern archeomuzikológiai olvasatai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hurrian_songs',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hurrian-scribe',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: [
      'node-cuneiform-diatonic-tuning',
      'node-ancient-modal-notation',
    ],
  },
  {
    id: 'wiki-work-greco-roman-seikilos-mesomedes',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Szeikilosz sírverse és Meszomédész himnuszai',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Kr. u. 1 - 2. század',
    summary:
      'A legteljesebben fennmaradt antik görög-római kottás emlékek (Szeikilosz oszlopa és Meszomédész himnuszai) szövege és dallama.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Szeikilosz sírverse',
        url: 'https://hu.wikipedia.org/wiki/Szeikilosz_s%C3%ADrverse',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Seikilos epitaph',
        url: 'https://en.wikipedia.org/wiki/Seikilos_epitaph',
        kind: 'wikipedia-en',
      },
      {
        label: 'Angol Wikipédia · Mesomedes',
        url: 'https://en.wikipedia.org/wiki/Mesomedes',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mesomedes',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: [
      'node-ancient-modal-notation',
      'node-roman-hydraulis-acoustics',
    ],
  },
  {
    id: 'wiki-work-hildegard-o-ignis',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Bingeni Szent Hildegárd: O ignis Spiritus Paracliti',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1150 körül',
    summary:
      'Hildegárd Szentlélekhez írt szekvenciájának kéziratos forrásai, modális ívei és szellemi háttere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Bingeni Szent Hildegárd',
        url: 'https://hu.wikipedia.org/wiki/Bingeni_Szent_Hildeg%C3%A1rd',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Hildegard of Bingen',
        url: 'https://en.wikipedia.org/wiki/Hildegard_of_Bingen',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'hildegard',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'wiki-work-perotin-viderunt-omnes',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Pérotin: Viderunt omnes (négyszólamú organum)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1198 körül',
    summary:
      'A Notre-Dame katedrális ünnepi négyszólamú karácsonyi organumának (quadruplum) keletkezése és szerkezete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Perotinus',
        url: 'https://hu.wikipedia.org/wiki/Perotinus',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Viderunt omnes',
        url: 'https://en.wikipedia.org/wiki/Viderunt_omnes',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'perotin',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'wiki-work-alfonso-cantigas',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Cantigas de Santa Maria (CSM 100: Santa Maria, Strela do dia)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1280 körül',
    summary:
      'X. Alfonz galíciai-portugál Mária-énekeinek kódexei, hangszerminiatúrái és virelai/zajal formája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Cantigas de Santa Maria',
        url: 'https://en.wikipedia.org/wiki/Cantigas_de_Santa_Maria',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'alfonso-x',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'wiki-work-machaut-messe-nostre-dame',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Guillaume de Machaut: Messe de Nostre Dame',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1360 körül',
    summary:
      'A 14. századi Ars nova legnagyobb miseciklusának tételrendje, izoritmikus építkezése és reimsi liturgiája.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Guillaume de Machaut',
        url: 'https://hu.wikipedia.org/wiki/Guillaume_de_Machaut',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Messe de Nostre Dame',
        url: 'https://en.wikipedia.org/wiki/Messe_de_Nostre_Dame',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'machaut',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'wiki-work-carmina-burana-medieval',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Középkori Carmina Burana (Codex Buranus)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1230 körül',
    summary:
      'A 13. századi Benediktbeuern-kódex vágánsversei, neumái és régizenei dallam-rekonstrukciói.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Carmina Burana (versgyűjtemény)',
        url: 'https://hu.wikipedia.org/wiki/Carmina_Burana_(versgy%C5%B1jtem%C3%A9ny)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Carmina Burana',
        url: 'https://en.wikipedia.org/wiki/Carmina_Burana',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'codex-buranus',
    relatedWorkIds: ['carmina-burana-medieval'],
    relatedConceptIds: ['node-goliard-carmina-burana'],
  },
  {
    id: 'wiki-work-danse-macabre-medieval',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Középkori Haláltánc (Llibre Vermell: Ad mortem festinamus)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1399 körül',
    summary:
      'A középkori haláltánc (Danse Macabre) ikonográfiája és legkorábbi kottázott emléke a montserrati Vörös Könyvben.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Haláltánc (műfaj)',
        url: 'https://hu.wikipedia.org/wiki/Hal%C3%A1lt%C3%A1nc_(m%C5%B1faj)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Llibre Vermell de Montserrat',
        url: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
        kind: 'wikipedia-en',
      },
      {
        label: 'Angol Wikipédia · Danse macabre',
        url: 'https://en.wikipedia.org/wiki/Danse_macabre',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'llibre-vermell',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-work-josquin-ave-maria',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Josquin des Prez: Ave Maria ... virgo serena',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1485 körül',
    summary:
      'A reneszánsz motettaművészet legismertebb, négyszólamú imitatív remekművének formai és forrástörténeti áttekintése.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Ave Maria ... virgo serena',
        url: 'https://en.wikipedia.org/wiki/Ave_Maria_..._virgo_serena',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'josquin',
    relatedWorkIds: ['josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-work-palestrina-missa-papae-marcelli',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Palestrina: Missa Papae Marcelli',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1562 körül',
    summary:
      'Palestrina hatszólamú miséjének története, a trienti zsinat körüli legenda forráskritikája és polifonikus szerkezete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Missa Papae Marcelli',
        url: 'https://en.wikipedia.org/wiki/Missa_Papae_Marcelli',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'palestrina',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-work-bakfark-fantasia',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Bakfark Bálint: IX. Lantfantázia (Krakkói lantkönyv, 1565)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1565',
    summary:
      'Bakfark Bálint reneszánsz lantfantáziáinak és négyszólamú hangszeres polifóniájának zenetörténeti háttere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Bakfark Bálint',
        url: 'https://hu.wikipedia.org/wiki/Bakfark_B%C3%A1lint',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Bálint Bakfark',
        url: 'https://en.wikipedia.org/wiki/B%C3%A1lint_Bakfark',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bakfark',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'wiki-work-monteverdi-orfeo',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: "Claudio Monteverdi: L'Orfeo (SV 318)",
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1607',
    summary:
      'Az 1607-es mantovai ősbemutató, Alessandro Striggio librettója, a korabeli hangszerelés és a seconda pratica születése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/L%E2%80%99Orfeo',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: "https://en.wikipedia.org/wiki/L'Orfeo",
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'monteverdi',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'wiki-work-liszt-totentanz',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Liszt Ferenc: Totentanz (Haláltánc), S. 126',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1849',
    summary:
      'Liszt Dies irae parafrázisának keletkezéstörténete, a pisai Camposanto freskó és Holbein hatása, valamint a mű változatai.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Hal%C3%A1lt%C3%A1nc_(Liszt)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Totentanz_(Liszt)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: [
      'node-danse-macabre-dies-irae',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'wiki-work-orff-carmina-burana',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Carl Orff: Carmina Burana (1936)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1936',
    summary:
      'A 24 tételes szcenikus kantáta szerkezete, a frankfurti ősbemutató (1937) és az O Fortuna nemzetközi hatástörténete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Carmina_Burana_(zenem%C5%B1)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Carmina_Burana_(Orff)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'carl-orff',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: [
      'node-goliard-carmina-burana',
      'node-orff-elemental-ostinato',
    ],
  },
  // +30 Performers
  {
    id: 'wiki-performer-michael-levy',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó és hangszer',
    title: 'Michael Levy · Ókori líra-rekonstrukció',
    subtitle: 'Angol hangszertörténeti szócikk (CC BY-SA 4.0)',
    yearLabel: 'Ókori lírák',
    summary:
      'Az ókori közel-keleti és görög lírák hangszertörténeti háttere Michael Levy hurrita és antik görög-római felvételeihez.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Hurrian songs',
        url: 'https://en.wikipedia.org/wiki/Hurrian_songs',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'michael-levy',
    relatedWorkIds: ['hurrian-hymn-h6', 'greco-roman-seikilos-mesomedes'],
    relatedConceptIds: ['node-cuneiform-diatonic-tuning'],
  },
  {
    id: 'wiki-performer-richard-dumbrill',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Archeomuzikológus',
    title: 'Richard Dumbrill',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'ICONÉA',
    summary:
      'A brit archeomuzikológus kutatásai a babilóniai és ugariti ékírásos zeneelméleti táblák megfejtésében.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Richard_Dumbrill',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'richard-dumbrill',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: ['node-cuneiform-diatonic-tuning'],
  },
  {
    id: 'wiki-performer-peter-pringle',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'Peter Pringle · Ókori közel-keleti húros hangszerek',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Historikus líra',
    summary:
      'Ókori mezopotámiai és mediterrán húros hangszerek történelmi kontextusa Peter Pringle hurrita himnusz előadásához.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Hurrian songs',
        url: 'https://en.wikipedia.org/wiki/Hurrian_songs',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'peter-pringle',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: ['node-cuneiform-diatonic-tuning'],
  },
  {
    id: 'wiki-performer-seikilo-ensemble',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Seikilo Ancient World Music · Antik görög hangszerek',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Theszaloniki',
    summary:
      'Az antik görög hangszerek (kithara, líra, aulosz) és a Szeikilosz-sírvers görög régizenei rekonstrukciós háttere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Music of ancient Greece',
        url: 'https://en.wikipedia.org/wiki/Music_of_ancient_Greece',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'seikilo-ensemble',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: ['node-ancient-modal-notation'],
  },
  {
    id: 'wiki-performer-farya-faraji',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'Farya Faraji · Római császárkori zenei rekonstrukció',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Antik prozódia',
    summary:
      'Az ókori görög-római költői metrika és vokális betűkotta háttere Farya Faraji Meszomédész- és Szeikilosz-felvételeihez.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Music of ancient Greece',
        url: 'https://en.wikipedia.org/wiki/Music_of_ancient_Greece',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'farya-faraji',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: ['node-roman-hydraulis-acoustics'],
  },
  {
    id: 'wiki-performer-harpa-dei',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szakrális együttes',
    title: 'Harpa Dei · Középkori liturgikus ének',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Szakrális énekegyüttes',
    summary:
      'A Harpa Dei énekegyüttes szakrális repertoárjának és a középkori egyszólamú éneknek a háttere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Gregorian chant',
        url: 'https://en.wikipedia.org/wiki/Gregorian_chant',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'harpa-dei',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'wiki-performer-gregorian-chant-academy',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Gregorián műhely',
    title: 'Gregorian Chant Academy · Középkori monofónia',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Solesmes-hagyomány',
    summary:
      'A gregorián és középkori neuma-éneklés történeti gyakorlata a Gregorian Chant Academy előadásához.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Gregorián ének',
        url: 'https://hu.wikipedia.org/wiki/Gregori%C3%A1n_%C3%A9nek',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Gregorian chant',
        url: 'https://en.wikipedia.org/wiki/Gregorian_chant',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'gregorian-chant-academy',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'wiki-performer-david-munrow',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'David Munrow (1942 - 1976)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1942 - 1976',
    summary:
      'A brit régizenei reneszánsz úttörője és az Early Music Consort of London alapítója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/David_Munrow',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'david-munrow',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'wiki-performer-notre-dame-score-ensemble',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei műhely',
    title: 'Notre-Dame Polyphony Ensemble · Párizsi organum-iskola',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Notre-Dame iskola',
    summary:
      'A 12 - 13. századi párizsi Notre-Dame polifonikus iskola történeti és előadói háttere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Notre-Dame school',
        url: 'https://en.wikipedia.org/wiki/Notre-Dame_school',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'notre-dame-score-ensemble',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'wiki-performer-apollos-fire',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: "Apollo's Fire (Cleveland Baroque Orchestra)",
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1992',
    summary:
      'Jeannette Sorrell Grammy-díjas korhű hangszeres együttesének története és mediterrán régizenei programjai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: "https://en.wikipedia.org/wiki/Apollo's_Fire",
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'apollos-fire',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'wiki-performer-arany-zoltan',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'Arany Zoltán · Középkori trubadúr-hagyomány',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Magyar régizene',
    summary:
      'A középkori trubadúrének és historikus hangszerjáték háttere Arany Zoltán Cantigas-előadásához.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Trubadúr',
        url: 'https://hu.wikipedia.org/wiki/Trubad%C3%BAr',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Early music',
        url: 'https://en.wikipedia.org/wiki/Early_music',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'arany-zoltan',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'wiki-performer-dominique-vellard',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'Dominique Vellard (szül. 1953)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1953',
    summary:
      'A francia tenor, zenetudós és az Ensemble Gilles Binchois alapítójának munkássága.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dominique_Vellard',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'dominique-vellard',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'wiki-performer-ensemble-organum',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Ensemble Organum (Marcel Pérès)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1982',
    summary:
      'Marcel Pérès 1982-ben alapított francia régizenei együttesének középkori liturgikus kutatásai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ensemble_Organum',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ensemble-organum',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'wiki-performer-ensemble-micrologus',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Ensemble Micrologus',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1984',
    summary:
      'Az olaszországi Assisiben alapított, nemzetközi hírű középkori régizenei együttes munkássága.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ensemble_Micrologus',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ensemble-micrologus',
    relatedWorkIds: ['carmina-burana-medieval'],
    relatedConceptIds: ['node-goliard-carmina-burana'],
  },
  {
    id: 'wiki-performer-eric-boulanger-consort',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Goliard Medieval Consort · Középkori vágánszene',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Középkori együttes',
    summary:
      'A középkori vágánsköltészet (goliardok) és hangszeres előadói gyakorlat enciklopédikus háttere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Vágánsköltészet',
        url: 'https://hu.wikipedia.org/wiki/V%C3%A1g%C3%A1nsk%C3%B6lt%C3%A9szet',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Goliards',
        url: 'https://en.wikipedia.org/wiki/Goliards',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'eric-boulanger-consort',
    relatedWorkIds: ['carmina-burana-medieval'],
    relatedConceptIds: ['node-goliard-carmina-burana'],
  },
  {
    id: 'wiki-performer-jordi-savall',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei előadó',
    title: 'Jordi Savall (szül. 1941)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1941',
    summary:
      'A katalán viola da gamba művész, karmester és kutató (Hespèrion XXI, La Capella Reial) pályája.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Jordi_Savall',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Jordi_Savall',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'jordi-savall',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-performer-montserrat-pilgrim-ensemble',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Montserrat Pilgrim Consort · Llibre Vermell zarándokzene',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Montserrat-hagyomány',
    summary:
      'A katalóniai Montserrat kolostorának 14. századi zarándok-körtánc hagyománya.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Llibre Vermell de Montserrat',
        url: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'montserrat-pilgrim-ensemble',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-performer-stile-antico',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kamarakórus',
    title: 'Stile Antico',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2001',
    summary:
      'A karmester nélkül működő, többszörösen Grammy-jelölt brit reneszánsz énekegyüttes története.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Stile_Antico',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'stile-antico',
    relatedWorkIds: ['josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-performer-tallis-scholars',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kamarakórus',
    title: 'The Tallis Scholars (Peter Phillips)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1973',
    summary:
      'Peter Phillips világhírű brit reneszánsz a cappella együttesének története és Palestrina-felvételei.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Tallis_Scholars',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'tallis-scholars',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-performer-dresdner-kammerchor',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kamarakórus',
    title: 'Dresdner Kammerchor',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1985',
    summary:
      'Hans-Christoph Rademann 1985-ben alapított drezdai kamarakórusának reneszánsz és barokk repertoárja.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dresdner_Kammerchor',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'dresdner-kammerchor',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wiki-performer-benko-daniel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Lantművész',
    title: 'Benkő Dániel (1947 - 2019)',
    subtitle: 'Magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1947 - 2019',
    summary:
      'A magyar lantművész, a Bakfark Consort alapítója és a Hungaroton Bakfark-összkiadásának alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Benk%C5%91_D%C3%A1niel_(lantm%C5%B1v%C3%A9sz)',
        kind: 'wikipedia-hu',
      },
    ],
    relatedPerformerId: 'benko-daniel',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'wiki-performer-kecskes-egyuttes',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei együttes',
    title: 'Kecskés Együttes',
    subtitle: 'Magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1981',
    summary:
      'Kecskés András 1981-ben alapított magyar régizenei együttesének története és reneszánsz hangszerparkja.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Kecsk%C3%A9s_Egy%C3%BCttes',
        kind: 'wikipedia-hu',
      },
    ],
    relatedPerformerId: 'kecskes-egyuttes',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'wiki-performer-natalie-dessay',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán',
    title: 'Natalie Dessay (szül. 1965)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1965',
    summary:
      'A világhírű francia szopránénekesnő pályája és kora barokk operai szerepei (Monteverdi: L\'Orfeo).',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Natalie_Dessay',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Natalie_Dessay',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'natalie-dessay',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'wiki-performer-rinaldo-alessandrini',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Régizenei karmester',
    title: 'Rinaldo Alessandrini (szül. 1960)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1960',
    summary:
      'Az olasz csembalista, karmester és a Concerto Italiano alapítójának Monteverdi-életműve.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Rinaldo_Alessandrini',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'rinaldo-alessandrini',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'wiki-performer-garsington-opera',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Operafesztivál',
    title: 'Garsington Opera',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1989',
    summary:
      'Az angliai Garsington Opera nyári fesztiváljának története és korhű barokk színpadi produkciói.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Garsington_Opera',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'garsington-opera',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'wiki-performer-bertrand-chamayou',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Bertrand Chamayou (szül. 1981)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1981',
    summary:
      'A többszörösen díjazott francia zongoraművész Liszt-, Ravel- és Saint-Saëns-repertoárja.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Bertrand_Chamayou',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bertrand-chamayou',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-performer-denis-matsuev',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Denis Matsuev (szül. 1975)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1975',
    summary:
      'A Csajkovszkij-verseny győztes orosz zongoravirtuóz pályája és Liszt-interpretációi.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gyenyisz_Leonyidovics_Macujev',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Denis_Matsuev',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'denis-matsuev',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'wiki-performer-kocsis-zoltan',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester és zongoraművész',
    title: 'Kocsis Zoltán (1952 - 2016)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1952 - 2016',
    summary:
      'A kétszeres Kossuth-díjas magyar zongoraművész, zeneszerző és a Nemzeti Filharmonikusok főzeneigazgatójának életműve.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Kocsis_Zolt%C3%A1n',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Zolt%C3%A1n_Kocsis',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'kocsis-zoltan',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: ['node-thematic-transformation'],
  },
  {
    id: 'wiki-performer-cristian-macelaru',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Cristian Măcelaru (szül. 1980)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1980',
    summary:
      'A Grammy-díjas román-amerikai karmester pályája a WDR Sinfonieorchester Köln és az Orchestre National de France élén.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Cristian_M%C4%83celaru',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'cristian-macelaru',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: ['node-orff-elemental-ostinato'],
  },
  {
    id: 'wiki-performer-uc-davis-symphony',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Egyetemi szimfonikus zenekar',
    title: 'UC Davis Symphony Orchestra & Chorus (Mondavi Center)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Kaliforniai Egyetem',
    summary:
      'A Kaliforniai Egyetem (UC Davis) koncertműhelye és a Mondavi Center szimfonikus-oratóriumi előadásai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · University of California, Davis',
        url: 'https://en.wikipedia.org/wiki/University_of_California,_Davis',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'uc-davis-symphony',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: ['node-orff-elemental-ostinato'],
  },
  // Wave 39: +1 Composer (Verdi), +10 Canonical Works, +17 Performers
  {
    id: 'wiki-composer-verdi',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Giuseppe Verdi (1813 - 1901)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1813 - 1901',
    summary:
      'Az olasz romantikus opera legnagyobb mesterének pályája a Nabuccótól és a Rigolettótól az Aidáig, az Otellóig és a Falstaffig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Giuseppe_Verdi',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Giuseppe_Verdi',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-aida', 'verdi-nabucco-va-pensiero'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-work-verdi-aida',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Giuseppe Verdi: Aida (1871)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1871',
    summary:
      'Az 1871-es kairói és 1872-es milánói Scala-ősbemutató, a négyfelvonásos egyiptomi dráma cselekménye és a „Ritorna vincitor!” jelenet dramaturgiája.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Aida_(opera)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Aida',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-work-brahms-hungarian-dances',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Johannes Brahms: 21 Magyar tánc, WoO 1 (1869)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1869',
    summary:
      'A 21 Magyar tánc keletkezése Reményi Ede hatására, a négykezes Simrock-kiadás, Kéler Béla Bártfai emlék csárdása és a zenekari hangszerelések története.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hungarian_Dances_(Brahms)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-rubato-agogics',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-work-beethoven-sym5',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Ludwig van Beethoven: V. (c-moll) szimfónia, op. 67 (1808)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1808',
    summary:
      'A c-moll -> C-dúr szimfónia 1808-as ősbemutatója, a négyhangos sorsmotívum ciklikus architektúrája és a II. világháborús BBC-hagyomány.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/5._szimf%C3%B3nia_(Beethoven)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._5_(Beethoven)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym5'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-third-relations-pedal',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'wiki-work-beethoven-egmont',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Ludwig van Beethoven: Egmont-nyitány, op. 84 (1810)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1810',
    summary:
      'Goethe Egmont-tragédiájának 1810-es bécsi kísérőzenéje, az f-moll -> F-dúr szabadság-nyitány és az 1956-os magyar forradalmi hagyomány.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Egmont_(Beethoven)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-egmont'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
      'node-third-relations-pedal',
    ],
  },
  {
    id: 'wiki-work-mozart-eine-kleine',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'W. A. Mozart: Kis éji zene (Eine kleine Nachtmusik), K. 525 (1787)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1787',
    summary:
      'Az 1787-es G-dúr vonósszerenád négy tétele, az elveszett első menüett története és az 1827-es posztumusz kiadás háttere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Kis_%C3%A9ji_zene',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Eine_kleine_Nachtmusik',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-eine-kleine'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-string-techniques',
      'node-classical-surprise-variation',
    ],
  },
  {
    id: 'wiki-work-mozart-zauberflote-overture',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'W. A. Mozart: A varázsfuvola, K. 620 - Nyitány (1791)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1791',
    summary:
      'A varázsfuvola 1791-es bécsi ősbemutatója, a nyitány szabadkőműves hármas akkordjai és a fúga-szonátaforma felépítése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_var%C3%A1zsfuvola_(opera)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Magic_Flute',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'wiki-work-mozart-zauberflote-queen',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'W. A. Mozart: Az Éj királynőjének áriája („Der Hölle Rache”), K. 620',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1791',
    summary:
      'A II. felvonás d-moll bosszúáriájának vokális követelményei (F6 csúcshangok), Josepha Hofer ősbemutatója és modern színpadi értelmezései.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Queen_of_the_Night_aria',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-queen'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-work-handel-water-music',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'G. F. Händel: Vízizene (Water Music), HWV 348 - 350 (1717)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1717',
    summary:
      'Az 1717. július 17-i temzei királyi vízi ünnepély, a három zenekari szvit hangszerelése és a D-dúr Alla Hornpipe története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/V%C3%ADzizene',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Water_Music',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-water-music'],
    relatedConceptIds: [
      'node-canon-quodlibet-french-overture',
      'node-clarino-baroque-trumpet-telemann',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'wiki-work-strauss-till-eulenspiegel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Richard Strauss: Till Eulenspiegel vidám csínyjei, op. 28 (1895)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1895',
    summary:
      'A szimfonikus költemény 1895-ös kölni ősbemutatója, szonátarondó-szerkezete, a szólókürt és a D-klarinét (ma gyakran Esz-klarinéton játszva) karaktermotívumai és Till csínyeinek programja.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Till_Eulenspiegel%27s_Merry_Pranks',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-till-eulenspiegel'],
    relatedConceptIds: [
      'node-thematic-transformation',
      'node-tone-poem-bitonality-zarathustra',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-work-corelli-op6-4',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Arcangelo Corelli: 12 Concerto grosso, op. 6 (Nr. 4, D-dúr, 1714)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1714',
    summary:
      'Corelli 1714-es amszterdami op. 6-os sorozatának története, a templomi és kamarai concertók felépítése és a D-dúr Nr. 4 ünnepi karaktere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Twelve_concerti_grossi,_Op._6_(Corelli)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-4'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
      'node-baroque-ritornello-program-music',
    ],
  },
  // +17 Performers (Wave 39)
  {
    id: 'wiki-performer-sumegi-eszter',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán énekművész',
    title: 'Sümegi Eszter (szül. 1965)',
    subtitle: 'Magyar enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1965',
    summary:
      'A Kossuth-díjas és Kiváló művész magyar szoprán pályafutása a Magyar Állami Operaházban és nemzetközi Verdi-, Puccini- és Wagner-szerepeiben.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/S%C3%BCmegi_Eszter',
        kind: 'wikipedia-hu',
      },
    ],
    relatedPerformerId: 'sumegi-eszter',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-maria-jose-siri',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán énekművész',
    title: 'María José Siri (szül. 1976)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1976',
    summary:
      'Az uruguayi spinto-drámai szoprán nemzetközi pályafutása a milánói Teatro alla Scalában, a Veronai Arénában és Verdi Aida-előadásaiban.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Mar%C3%ADa_Jos%C3%A9_Siri',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'maria-jose-siri',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-sonya-yoncheva',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán énekművész',
    title: 'Sonya Yoncheva (szül. 1981)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1981',
    summary:
      'A bolgár szoprán nemzetközi operapályája a Metropolitan Operától a milánói Scaláig, Verdi és Puccini vezető hősnőiben.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sonya_Yoncheva',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'sonya-yoncheva',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-dorati-antal',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Doráti Antal (1906 - 1988)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1906 - 1988',
    summary:
      'Bartók és Kodály tanítványa, a London Symphony Orchestra, a Philharmonia Hungarica és a Mercury Living Presence felvételek világhírű magyar-amerikai karmestere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Dor%C3%A1ti_Antal',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Antal_Dor%C3%A1ti',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'dorati-antal',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'wiki-performer-kurt-masur',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Kurt Masur (1927 - 2015)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1927 - 2015',
    summary:
      'A lipcsei Gewandhausorchester és a New York-i Filharmonikusok legendás karmestere, az 1989-es békés lipcsei rendszerváltás meghatározó erkölcsi alakja.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Kurt_Masur',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Kurt_Masur',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'kurt-masur',
    relatedWorkIds: ['beethoven-egmont'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'wiki-performer-colin-davis',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Sir Colin Davis (1927 - 2013)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1927 - 2013',
    summary:
      'A London Symphony Orchestra, a Covent Garden és a Bajor Rádió Szimfonikus Zenekara nagy hatású brit karmestere, kiváló Mozart- és Berlioz-tolmácsoló.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Colin_Davis_(karmester)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Colin_Davis',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'colin-davis',
    relatedWorkIds: ['mozart-eine-kleine'],
    relatedConceptIds: ['node-sonata-form-architecture'],
  },
  {
    id: 'wiki-performer-miklosa-erika',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán énekművész',
    title: 'Miklósa Erika (szül. 1970)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1970',
    summary:
      'A Kossuth- és Liszt Ferenc-díjas magyar koloratúrszoprán, az Éj királynője szerepének világhírű tolmácsolója a Metropolitan Operától Budapestig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Mikl%C3%B3sa_Erika',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Erika_Mikl%C3%B3sa',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'miklosa-erika',
    relatedWorkIds: ['mozart-zauberflote-queen'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-diana-damrau',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Szoprán énekművész',
    title: 'Diana Damrau (szül. 1971)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1971',
    summary:
      'A német koloratúrszoprán nemzetközi karrierje, legendás Covent Garden-i és Met-beli Éj királynője-alakításai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Diana_Damrau',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'diana-damrau',
    relatedWorkIds: ['mozart-zauberflote-queen'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'wiki-performer-benjamin-zander',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Benjamin Zander (szül. 1939)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1939',
    summary:
      'A Boston Philharmonic Orchestra alapító karmestere és világhírű zenepedagógus, aki Beethoven-, Mahler- és Mozart-elemzéseivel vált ismertté.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Benjamin_Zander',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'benjamin-zander',
    relatedWorkIds: ['mozart-zauberflote-overture'],
    relatedConceptIds: ['node-sonata-form-architecture'],
  },
  {
    id: 'wiki-performer-brahms-fourhands-duo',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Négykezes zongoraduó',
    title: 'Négykezes zongoraduó (WoO 1) · Brahms Magyar táncai',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2015',
    summary:
      'Brahms 21 Magyar táncának eredeti 1869-es és 1880-as négykezes zongorakiadása és forrástörténete.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Hungarian Dances (Brahms)',
        url: 'https://en.wikipedia.org/wiki/Hungarian_Dances_(Brahms)',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'brahms-fourhands-duo',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'wiki-performer-piano-ensemble-yus',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kamarazenei együttes',
    title: 'Piano Ensemble Y us · Négykezes zongorajáték',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2015',
    summary:
      'A dél-koreai négykezes zongoraduó koncert-előadásához kapcsolódó négykezes (piano four hands) szalonzenei hagyomány.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Piano four hands',
        url: 'https://en.wikipedia.org/wiki/Piano_four_hands',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'piano-ensemble-yus',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: ['node-rubato-agogics'],
  },
  {
    id: 'wiki-performer-akademie-fuer-alte-musik-berlin',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Barokk együttes',
    title: 'Akademie für Alte Musik Berlin (Akamus)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1982',
    summary:
      'Az 1982-ben alapított berlini korabeli hangszeres barokk zenekar nemzetközi pályája, Grammy-díjas lemezei és Händel-interpretációi.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Akademie_f%C3%BCr_Alte_Musik_Berlin',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'akademie-fuer-alte-musik-berlin',
    relatedWorkIds: ['handel-water-music'],
    relatedConceptIds: ['node-baroque-ritornello-program-music'],
  },
  {
    id: 'wiki-performer-gewandhaus-quartet',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Kamarazenei együttes',
    title: 'Gewandhaus-Quartett (alapítva: 1808)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1808',
    summary:
      'A világ legrégebbi, 1808 óta megszakítás nélkül működő lipcsei vonósnégyesének több mint kétszáz éves kamarazenei hagyománya.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gewandhaus_Quartet',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'gewandhaus-quartet',
    relatedWorkIds: ['mozart-eine-kleine'],
    relatedConceptIds: ['node-string-techniques'],
  },
  {
    id: 'wiki-performer-tarmo-peltokoski',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Tarmo Peltokoski (szül. 2000)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 2000',
    summary:
      'A fiatal finn karmestergeneráció üstököse, a Deutsche Kammerphilharmonie Bremen és a Toulouse-i Nemzeti Zenekar ünnepelt dirigense.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Tarmo_Peltokoski',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'tarmo-peltokoski',
    relatedWorkIds: ['mozart-zauberflote-overture'],
    relatedConceptIds: ['node-sonata-form-architecture'],
  },
  {
    id: 'wiki-performer-finnish-baroque-orchestra',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Barokk együttes',
    title: 'Finnish Baroque Orchestra (FiBO) · Vízizene-hagyomány',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 1989',
    summary:
      'A helsinki korhű barokk zenekar és Händel 1717-es Vízizenéjének historikus előadói kontextusa.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Water Music',
        url: 'https://en.wikipedia.org/wiki/Water_Music',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'finnish-baroque-orchestra',
    relatedWorkIds: ['handel-water-music'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'wiki-performer-sebastian-weigle',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Sebastian Weigle (szül. 1961)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1961',
    summary:
      'A Frankfurti Opera egykori főzeneigazgatója és a Yomiuri Nippon Szimfonikus Zenekar karmestere, elismert Richard Strauss- és Wagner-specialista.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Sebastian_Weigle',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'sebastian-weigle',
    relatedWorkIds: ['strauss-till-eulenspiegel'],
    relatedConceptIds: ['node-timbral-blend-stratification'],
  },
  {
    id: 'wiki-performer-bremer-barockorchester',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Barokk együttes',
    title: 'Bremer Barockorchester · Historikus előadópraxis',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'alapítva: 2015',
    summary:
      'A brémai korhű barokk zenekar műhelye és a historikus előadóművészet (HIP) elvei Corelli op. 6-os concertóinak tolmácsolásában.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Historically informed performance',
        url: 'https://en.wikipedia.org/wiki/Historically_informed_performance',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bremer-barockorchester',
    relatedWorkIds: ['corelli-op6-4'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  // Wave 41: 4 new composers + 6 new works (Wikipedia EN/HU)
  {
    id: 'wiki-composer-purcell',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Henry Purcell (1659 - 1695)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1659 - 1695',
    summary:
      'Az angol barokk „Orpheus Britannicusának” pályája a Westminster Abbey orgonájától a Dido és Aeneasig és a királyi színházi zenékig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Henry_Purcell',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Henry_Purcell',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'purcell',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-seconda-pratica-early-opera',
    ],
  },
  {
    id: 'wiki-composer-rossini',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Gioachino Rossini (1792 - 1868)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1792 - 1868',
    summary:
      'Az olasz bel canto és az opera buffa nagymesterének életútja A sevillai borbélytól a Tell Vilmosig és a párizsi szalonévekig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gioachino_Rossini',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gioachino_Rossini',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'rossini',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-bolero-ostinato-crescendo',
    ],
  },
  {
    id: 'wiki-composer-bizet',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Georges Bizet (1838 - 1875)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1838 - 1875',
    summary:
      'A francia romantikus opera és szimfonikus színgazdagság rövid életű zsenijének pályája a C-dúr szimfóniától a Gyöngyhalászokon át a Carmenig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Georges_Bizet',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Georges_Bizet',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bizet',
    relatedWorkIds: ['bizet-carmen-overture-habanera'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-composer-shostakovich',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Dmitrij Sosztakovics (1906 - 1975)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1906 - 1975',
    summary:
      'A 20. század egyik legnagyobb szimfonikusának és vonósnégyes-mesterének életműve az 1936-os Pravda-támadástól az V. és VII. szimfónián át a kései kamarazenei vallomásokig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Dmitrij_Dmitrijevics_Sosztakovics',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dmitri_Shostakovich',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'shostakovich',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: [
      'node-chromaticism-enharmony-tritone',
      'node-axis-system-chromatic-diatonic',
    ],
  },
  {
    id: 'wiki-work-purcell-dido-lament',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Henry Purcell: Dido és Aeneas (Z. 626, 1689)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1689',
    summary:
      'Az 1689-es chelsea-i leányiskolai bemutató története, Nahum Tate librettója és Dido III. felvonásbeli kromatikus passacaglia-sirámának elemzése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Dido_%C3%A9s_Aeneas',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dido_and_Aeneas',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'purcell',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-chaconne-vs-passacaglia',
      'node-seconda-pratica-early-opera',
    ],
  },
  {
    id: 'wiki-work-rossini-barber-overture',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Gioachino Rossini: A sevillai borbély (1816)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1816',
    summary:
      'Az 1816-os római Teatro Argentina-ősbemutató, Beaumarchais vígjátéka és a két korábbi komoly operából átmentett világhírű nyitány keletkezéstörténete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_sevillai_borb%C3%A9ly_(Rossini)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Barber_of_Seville',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'rossini',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
      'node-bolero-ostinato-crescendo',
    ],
  },
  {
    id: 'wiki-work-bizet-carmen-overture-habanera',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Georges Bizet: Carmen (1875)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1875',
    summary:
      'Az 1875-ös párizsi Opéra-Comique ősbemutató botránya, Prosper Mérimée novellája és a kubai ritmusra épülő Habanera („L\'amour est un oiseau rebelle”) története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Carmen_(opera)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Carmen',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'bizet',
    relatedWorkIds: ['bizet-carmen-overture-habanera'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'wiki-work-beethoven-sym9',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Ludwig van Beethoven: IX. (d-moll) szimfónia, op. 125 (1824)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1824',
    summary:
      'Az 1824-es bécsi ősbemutató, Schiller „Örömódájának” kórusfináléja, az UNESCO Világemlékezet-kézirat és az európai himnusszá válás története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/9._szimf%C3%B3nia_(Beethoven)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._9_(Beethoven)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-symphonic-tempo-dramaturgy',
      'node-symphonic-passacaglia-variation',
    ],
  },
  {
    id: 'wiki-work-verdi-nabucco-va-pensiero',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Giuseppe Verdi: Nabucco (1842)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1842',
    summary:
      'Verdi 1842-es milánói Scala-áttörése, Temistocle Solera szövegkönyve és a III. felvonásbeli rabszolgakórus („Va, pensiero”) zenetörténeti utóélete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Nabucco',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Nabucco',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-nabucco-va-pensiero'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-baroque-oratorio-chorus-handel',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'wiki-work-shostakovich-sym5',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Dmitrij Sosztakovics: V. (d-moll) szimfónia, op. 47 (1937)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1937',
    summary:
      'Az 1937-es leningrádi ősbemutató, az 1936-os Pravda-támadás utáni politikai háttér, a négytételes architektúra és a kétértelmű D-dúr finálé vitája.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._5_(Shostakovich)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'shostakovich',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-symphonic-tempo-dramaturgy',
      'node-axis-system-chromatic-diatonic',
    ],
  },
  // Wave 42: 2 new composers + 4 new works + 11 new performers (Wikipedia EN/HU)
  {
    id: 'wiki-composer-paganini',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Niccolò Paganini (1782 - 1840)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1782 - 1840',
    summary:
      'A 19. századi hegedűvirtuozitás és a romantikus pódium-hős megteremtőjének életútja Genovától a 24 caprice-on át párizsi és európai diadalútjáig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Niccol%C3%B2_Paganini',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Niccol%C3%B2_Paganini',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'paganini',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-string-techniques',
    ],
  },
  {
    id: 'wiki-composer-dvorak',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Antonín Dvořák (1841 - 1904)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1841 - 1904',
    summary:
      'A cseh nemzeti romantika világhírű mesterének élete és életműve a Szláv táncoktól a New York-i évekig, „Az Újvilágból” szimfóniáig és a h-moll csellóversenyig.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Anton%C3%ADn_Dvo%C5%99%C3%A1k',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Anton%C3%ADn_Dvo%C5%99%C3%A1k',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'wiki-work-mozart-piano-concerto-20',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Wolfgang Amadeus Mozart: 20. (d-moll) zongoraverseny, K. 466 (1785)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1785',
    summary:
      'Az 1785-ös bécsi Mehlgrube-ősbemutató, a viharos d-moll dramaturgia, a három tétel szerkezete és Beethoven (WoO 58) kadenciáinak története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/20._zongoraverseny_(Mozart)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Piano_Concerto_No._20_(Mozart)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'wiki-work-paganini-caprice-24',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Niccolò Paganini: 24. (a-moll) caprice, op. 1 Nr. 24 (1820)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1820',
    summary:
      'A tizenhat ütemes a-moll téma, a tizenegy technikai variáció (oktávok, decimák, balkezes pizzicato) és Liszt, Brahms, valamint Rahmanyinov híres feldolgozásai.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Caprice_No._24_(Paganini)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'paganini',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-string-techniques',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'wiki-work-dvorak-cello-concerto',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Antonín Dvořák: h-moll csellóverseny, op. 104 (1895)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1895',
    summary:
      'Az 1894 - 1895-ös New York-i komponálás, a „Lasst mich allein” idézet Josefina Kaunitzová emlékére és az átdolgozott elégikus finálékóda története.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Cello_Concerto_(Dvo%C5%99%C3%A1k)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-thematic-transformation',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'wiki-work-rachmaninoff-piano-concerto-2',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Szergej Rahmanyinov: 2. (c-moll) zongoraverseny, op. 18 (1901)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1901',
    summary:
      'A hároméves alkotói válság utáni újjászületés dr. Nyikolaj Dahl hipnoterápiájával, a nyitó orosz harangakkordok, az E-dúr Adagio és a diadalmas C-dúr finálé.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Piano_Concerto_No._2_(Rachmaninoff)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-russian-bell-prelude-rachmaninoff',
      'node-concerto-double-exposition-cadenza',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'wiki-performer-emanuel-ax',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Emanuel Ax (szül. 1949)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1949',
    summary:
      'Hét Grammy-díjas amerikai zongoraművész és a Juilliard School professzora, Mozart, Beethoven, Brahms és Chopin műveinek elismert tolmácsolója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Emanuel_Ax',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'emanuel-ax',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'wiki-performer-stefan-vladar',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Stefan Vladar (szül. 1965)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1965',
    summary:
      'Bécsi zongoraművész és karmester, a bécsi Beethoven-verseny győztese és a Bécsi Kamarazenekar egykori vezető dirigense.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Stefan_Vladar',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'stefan-vladar',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'wiki-performer-hartmut-haenchen',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Hartmut Haenchen (szül. 1943)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1943',
    summary:
      'Német karmester, a berlini Kammerorchester C. P. E. Bach sokéves művészeti vezetője és a 18. századi forráskritika elismert szakértője.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hartmut_Haenchen',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'hartmut-haenchen',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'wiki-performer-david-garrett',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Hegedűművész',
    title: 'David Garrett (szül. 1980)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1980',
    summary:
      'Német-amerikai hegedűművész, Itzhak Perlman Juilliard-növendéke és a 2013-as Paganini-film főszereplője.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/David_Garrett',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/David_Garrett',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'david-garrett',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'wiki-performer-anastasia-kobekina',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Csellóművész',
    title: 'Anastasia Kobekina (szül. 1994)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1994',
    summary:
      'A Kronberg Academy növendéke, a Csajkovszkij Verseny bronzérmese és a 2024-es Leonard Bernstein-díj kitüntetett csellóművésze.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Anastasia_Kobekina',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'anastasia-kobekina',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: ['node-rubato-agogics'],
  },
  {
    id: 'wiki-performer-paavo-jarvi',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Paavo Järvi (szül. 1962)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1962',
    summary:
      'Észt-amerikai karmester, a Tonhalle-Orchester Zürich főzeneigazgatója és a Deutsche Kammerphilharmonie Bremen művészeti vezetője.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Paavo_J%C3%A4rvi',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Paavo_J%C3%A4rvi',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'paavo-jarvi',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: ['node-sonata-form-architecture'],
  },
  {
    id: 'wiki-performer-marie-elisabeth-hecker',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Csellóművész',
    title: 'Marie-Elisabeth Hecker (szül. 1987)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1987',
    summary:
      'A 2005-ös párizsi Rostropovich Nemzetközi Csellóverseny győztese, Heinrich Schiff tanítványa és a drezdai Zeneművészeti Főiskola professzora.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Marie-Elisabeth_Hecker',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'marie-elisabeth-hecker',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: ['node-rubato-agogics'],
  },
  {
    id: 'wiki-performer-yakov-kreizberg',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Yakov Kreizberg (1959 - 2011)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1959 - 2011',
    summary:
      'Leningrádi születésű amerikai-orosz karmester, a berlini Komische Oper, a Nederlands Philharmonisch Orkest és az Orchestre Philharmonique de Monte-Carlo egykori főzeneigazgatója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Yakov_Kreizberg',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'yakov-kreizberg',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: ['node-sonata-form-architecture'],
  },
  {
    id: 'wiki-performer-anna-fedorova',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Anna Fedorova (szül. 1990)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1990',
    summary:
      'Kijevi születésű ukrán zongoraművész, akinek 2013-as amszterdami Concertgebouw-beli Rahmanyinov 2. zongoraverseny-előadása világszerte közönségkedvenccé vált.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Anna_Fedorova',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'anna-fedorova',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  {
    id: 'wiki-performer-martin-panteleev',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester és zenekar',
    title: 'Martin Panteleev · Nordwestdeutsche Philharmonie',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1976',
    summary:
      'A német Nordwestdeutsche Philharmonie és bolgár vendégkarmestere, Martin Panteleev közös amszterdami Rahmanyinov-koncertjének intézményi háttere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Nordwestdeutsche Philharmonie',
        url: 'https://en.wikipedia.org/wiki/Nordwestdeutsche_Philharmonie',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'martin-panteleev',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'wiki-performer-hayato-sumino',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Hayato Sumino / Cateen (szül. 1995)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1995',
    summary:
      'Japán zongoraművész, a Tokiói Egyetem végzett hangmérnök-kutatója és a 2021-es Chopin-verseny középdöntőse, Rahmanyinov op. 18 kortárs tolmácsolója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hayato_Sumino',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'hayato-sumino',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  // Wave 43: 4 composers + 4 works + 6 performers (14 verified Wikipedia items)
  {
    id: 'wiki-composer-berlioz',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Hector Berlioz (1803 - 1869)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1803 - 1869',
    summary:
      'A francia romantika látnoki szimfonikusa, a modern hangszereléstan és az 1830-as Fantasztikus szimfónia idée fixe technikájának megteremtője.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Hector_Berlioz',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hector_Berlioz',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'berlioz',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'wiki-composer-smetana',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Bedřich Smetana (1824 - 1884)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1824 - 1884',
    summary:
      'A cseh nemzeti zeneiskola megteremtője, Az eladott menyasszony és a teljes siketségben komponált Hazám (Moldva) szimfonikus ciklus szerzője.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Bed%C5%99ich_Smetana',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Bed%C5%99ich_Smetana',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'smetana',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-composer-holst',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Gustav Holst (1874 - 1934)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1874 - 1934',
    summary:
      'Angol zeneszerző és zenetanár, Ralph Vaughan Williams barátja és az 1914 - 1916-os A bolygók szimfonikus szvit alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gustav_Holst',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gustav_Holst',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'holst',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-english-pastoral-modality',
    ],
  },
  {
    id: 'wiki-composer-john-williams',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'John Williams (szül. 1932)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1932',
    summary:
      'Ötszörös Oscar-díjas amerikai zeneszerző és karmester, a Star Wars-szvit, a Schindler listája, az Indiana Jones és számos koncertmű szerzője.',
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
    relatedComposerId: 'john-williams',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  {
    id: 'wiki-work-berlioz-symphonie-fantastique',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Hector Berlioz: Fantasztikus szimfónia, op. 14 (1830)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1830',
    summary:
      'Az 1830-as párizsi bemutató, Harriet Smithson ihletése, az öt tétel programja, az idée fixe és a boszorkányszombati Dies irae története.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Fantasztikus_szimf%C3%B3nia',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphonie_fantastique',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'berlioz',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-danse-macabre-dies-irae',
    ],
  },
  {
    id: 'wiki-work-smetana-moldau',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Bedřich Smetana: Hazám (Má vlast) - Moldva / Vltava (1874)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1874',
    summary:
      'A hattételes Hazám szimfonikus költemény-ciklus és második darabja, a Moldva (Vltava) kilenc tájképi jelenetének és keletkezésének áttekintése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia · Hazám',
        url: 'https://hu.wikipedia.org/wiki/Haz%C3%A1m',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia · Má vlast',
        url: 'https://en.wikipedia.org/wiki/M%C3%A1_vlast',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'smetana',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'wiki-work-holst-planets',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Gustav Holst: A bolygók (The Planets), op. 32 (1914 - 1916)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1916',
    summary:
      'A hét asztrológiai tétel keletkezése, hatalmas hangszerelése, az 1918-as és 1920-as londoni bemutatók és a Neptunusz néma lezárása.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_bolyg%C3%B3k_(szvit)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/The_Planets',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'holst',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-passacaglia-ostinato',
    ],
  },
  {
    id: 'wiki-work-williams-star-wars-suite',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'John Williams: Star Wars-szvit (Csillagok háborúja filmzene, 1977 - 1980)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1977',
    summary:
      'Az 1977-es londoni London Symphony Orchestra-felvétel, a wagneri vezérmotívum-rendszer és az öttételes szimfonikus koncertszvit története.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Star_Wars_(soundtrack)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'john-williams',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-performer-esa-pekka-salonen',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Esa-Pekka Salonen (szül. 1958)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1958',
    summary:
      'Világhírű finn karmester és zeneszerző, a Los Angeles Philharmonic, a Philharmonia Orchestra és a San Francisco Symphony korábbi főzeneigazgatója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Esa-Pekka_Salonen',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'esa-pekka-salonen',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: ['node-timbral-blend-stratification'],
  },
  {
    id: 'wiki-performer-roland-boer',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Roland Böer (szül. 1970)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1970',
    summary:
      'Német karmester, a Staatsphilharmonie Nürnberg főzeneigazgatója és vezető európai operaházak vendégdirigense.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Roland_B%C3%B6er',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'roland-boer',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: ['node-program-vs-absolute-music'],
  },
  {
    id: 'wiki-performer-andrew-manze',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Andrew Manze (szül. 1965)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1965',
    summary:
      'Brit karmester és barokk hegedűművész, az NDR Radiophilharmonie (Hannover) egykori vezető karmestere és a brit szimfonikus zene elismert tolmácsolója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andrew_Manze',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'andrew-manze',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'wiki-performer-salvatore-di-vittorio',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Salvatore Di Vittorio (szül. 1967)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1967',
    summary:
      'Palermói születésű olasz karmester és zeneszerző, a Chamber Orchestra of New York zeneigazgatója és Respighi-kutató.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Salvatore_Di_Vittorio',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'salvatore-di-vittorio',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  {
    id: 'wiki-performer-hugh-wolff',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester',
    title: 'Hugh Wolff (szül. 1953)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1953',
    summary:
      'Amerikai karmester, a frankfurti hr-Sinfonieorchester és a Belgian National Orchestra egykori vezető karmestere, a New England Conservatory professzora.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Hugh_Wolff',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'hugh-wolff',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: ['node-timbral-blend-stratification'],
  },
  {
    id: 'wiki-performer-bastien-stil',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Karmester és zenekar',
    title: 'Bastien Stil · Orchestre Philharmonique de Radio France',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'Párizs',
    summary:
      'A párizsi Orchestre Philharmonique de Radio France és francia vendégkarmestere, Bastien Stil 2025-ös John Williams Star Wars-estjének intézményi háttere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia · Orchestre Philharmonique de Radio France',
        url: 'https://en.wikipedia.org/wiki/Orchestre_Philharmonique_de_Radio_France',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bastien-stil',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  // Wave 44: 4 new composers, 7 new canonical works, and 9 new performers with verified Wikipedia entries
  {
    id: 'wiki-composer-schubert',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Franz Schubert (1797 - 1828)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1797 - 1828',
    summary:
      'Osztrák zeneszerző, a romantikus műdal (Kunstlied) megteremtője, több mint 600 dal (köztük A rémkirály és a Téli utazás), szimfóniák és kamarazenei főművek alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Franz_Schubert',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Franz_Schubert',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-erlkonig', 'schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-composer-chopin',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Frédéric Chopin (1810 - 1849)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1810 - 1849',
    summary:
      'Lengyel-francia romantikus zeneszerző és zongoraművész, a „zongora költője”, a noktürn, ballada, mazurka és polonéz halhatatlan mestere.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Chopin',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Chopin',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'chopin',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto', 'node-rubato-agogics'],
  },
  {
    id: 'wiki-composer-satie',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Erik Satie (1866 - 1925)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1866 - 1925',
    summary:
      'Francia zeneszerző és zongoraművész, a Három Gymnopédie, a Gnossienne-ek és a „bútorzene” (musique d\'ameublement) megalkotója, a modern minimalizmus és ambient előfutára.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Erik_Satie',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Erik_Satie',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'satie',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
    ],
  },
  {
    id: 'wiki-composer-debussy',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zeneszerző',
    title: 'Claude Debussy (1862 - 1918)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1862 - 1918',
    summary:
      'Francia zeneszerző, a 20. századi hangszín-harmónia megújítója, a Suite bergamasque (Clair de lune), A tenger (La mer) és a Pelléas et Mélisande alkotója.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Claude_Debussy',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Claude_Debussy',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-suite-bergamasque', 'debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'wiki-work-schubert-erlkonig',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Franz Schubert: A rémkirály (Erlkönig), op. 1, D. 328 (1815)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1815',
    summary:
      'Goethe balladájának keletkezése, Schubert négy kéziratos változata, a négy szereplő zenei ábrázolása és az 1821-es bécsi ősbemutató.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_r%C3%A9mkir%C3%A1ly',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Erlk%C3%B6nig_(Schubert)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'wiki-work-schubert-winterreise',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Franz Schubert: Téli utazás (Winterreise), op. 89, D. 911 (1827)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1827',
    summary:
      'Wilhelm Müller 24 versének kétlépcsős megzenésítése, a ciklus dalainak listája, hangnemi íve és a Der Leiermann utóélete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/T%C3%A9li_utaz%C3%A1s_(dalciklus)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Winterreise',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'wiki-work-chopin-nocturnes-op9',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Frédéric Chopin: Három noktürn, op. 9 (1830 - 1832)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1832',
    summary:
      'A b-moll (op. 9/1), a világhírű Esz-dúr (op. 9/2) és a H-dúr (op. 9/3) noktürn szerkezete, Marie Pleyel ajánlása és kiadástörténete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Nokt%C3%BCrn%C3%B6k,_op._9_(Chopin)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Nocturnes,_Op._9_(Chopin)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'chopin',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto', 'node-rubato-agogics'],
  },
  {
    id: 'wiki-work-dvorak-sym9',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Antonín Dvořák: IX. („Az Újvilágból”) szimfónia, op. 95 (1893)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1893',
    summary:
      'Az 1893-as Carnegie Hall-ősbemutató, a négy tétel elemzése, a II. tétel angolkürt-szólója és a mű amerikai-cseh ihletése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/IX._szimf%C3%B3nia_(Dvo%C5%99%C3%A1k)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Symphony_No._9_(Dvo%C5%99%C3%A1k)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-thematic-transformation',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'wiki-work-satie-gymnopedies',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Erik Satie: Három Gymnopédie (Trois Gymnopédies, 1888)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1888',
    summary:
      'A három montmartre-i zongoradarab keletkezése, antikizáló elnevezése, Debussy 1896-os zenekari átirata és 20. századi ambient-utóélete.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Gymnop%C3%A9dies',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gymnop%C3%A9dies',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'satie',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
    ],
  },
  {
    id: 'wiki-work-debussy-suite-bergamasque',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Claude Debussy: Suite bergamasque (Clair de lune, 1890 - 1905)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1905',
    summary:
      'A négytételes zongoraszvit (Prélude, Menuet, Clair de lune, Passepied) Verlaine-ihletése, 1905-ös átdolgozása és a Holdfény elemzése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Suite_bergamasque',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Suite_bergamasque',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-suite-bergamasque'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'wiki-work-debussy-la-mer',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zenemű',
    title: 'Claude Debussy: A tenger (La mer, 1905)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1905',
    summary:
      'A három szimfonikus vázlat keletkezése Bourgogne-ban és Eastbourne-ben, Hokusai Nagy hullám borítója, 1905-ös ősbemutatója és hangszerelése.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/A_tenger_(Debussy)',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/La_mer_(Debussy)',
        kind: 'wikipedia-en',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'wiki-performer-matthias-goerne',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Énekművész',
    title: 'Matthias Goerne (szül. 1967)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1967',
    summary:
      'Német bariton, Dietrich Fischer-Dieskau és Elisabeth Schwarzkopf tanítványa, a harmonia mundi tizenkét lemezes Schubert-dalösszkiadásának főszereplője.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Matthias_Goerne',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'matthias-goerne',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-andreas-haefliger',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Andreas Haefliger (szül. 1962)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1962',
    summary:
      'Svájci zongoraművész, a bécsi klasszika és romantika nemzetközi szólistája és Matthias Goerne állandó Schubert-kamarapartnere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Andreas_Haefliger',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'andreas-haefliger',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-konstantin-krimmel',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Énekművész',
    title: 'Konstantin Krimmel (szül. 1993)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1993',
    summary:
      'Német-román lírai-drámai bariton, a Bajor Állami Operaház tagja és az Alpha Classics Schubert- és balladalemezeinek ünnepelt dalénekese.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Konstantin_Krimmel',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'konstantin-krimmel',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-ammiel-bushakevitz',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Ammiel Bushakevitz (szül. 1986)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1986',
    summary:
      'Izraeli-dél-afrikai születésű zongoraművész, Dietrich Fischer-Dieskau egyik utolsó magántanítványa és elismert Schubert-specialista.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Ammiel_Bushakevitz',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'ammiel-bushakevitz',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-thomas-quasthoff',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Énekművész',
    title: 'Thomas Quasthoff (szül. 1959)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1959',
    summary:
      'Háromszoros Grammy-díjas német basszbariton, a német Lieder- és oratóriumirodalom korszakos tolmácsolója (2005-ös élő Winterreise Daniel Barenboimmal).',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Thomas_Quasthoff',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'thomas-quasthoff',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-dietrich-fischer-dieskau',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Énekművész',
    title: 'Dietrich Fischer-Dieskau (1925 - 2012)',
    subtitle: 'Magyar és angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1925 - 2012',
    summary:
      'A 20. század egyik legnagyobb hatású német bariton dalénekese, akinek Gerald Moore-ral készült 1955-ös Téli utazása generációk etalonja.',
    externalLinks: [
      {
        label: 'Magyar Wikipédia',
        url: 'https://hu.wikipedia.org/wiki/Dietrich_Fischer-Dieskau',
        kind: 'wikipedia-hu',
      },
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Dietrich_Fischer-Dieskau',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'dietrich-fischer-dieskau',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-gerald-moore',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Gerald Moore (1899 - 1987)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1899 - 1987',
    summary:
      'Legendás brit dalzongorista, aki a zongorakíséretet egyenrangú kamarazenei művészetté emelte Dietrich Fischer-Dieskau és a 20. század nagy énekesei oldalán.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Gerald_Moore',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'gerald-moore',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'wiki-performer-reinbert-de-leeuw',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Reinbert de Leeuw (1938 - 2020)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: '1938 - 2020',
    summary:
      'Holland zongoraművész, karmester és zeneszerző, a Schönberg Ensemble alapítója és Erik Satie zongorazenéjének korszakos tolmácsolója.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Reinbert_de_Leeuw',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'reinbert-de-leeuw',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: ['node-ambient-soundscape-active-listening'],
  },
  {
    id: 'wiki-performer-bruno-canino',
    shelf: 'wikipedia',
    categoryBadge: 'Wikipédia · Zongoraművész',
    title: 'Bruno Canino (szül. 1935)',
    subtitle: 'Angol enciklopédia-szócikk (CC BY-SA 4.0)',
    yearLabel: 'szül. 1935',
    summary:
      'Olasz zongoraművész és zeneszerző, a milánói Konzervatórium professzora és a 20. századi olasz kamarazene nagymestere.',
    externalLinks: [
      {
        label: 'Angol Wikipédia',
        url: 'https://en.wikipedia.org/wiki/Bruno_Canino',
        kind: 'wikipedia-en',
      },
    ],
    relatedPerformerId: 'bruno-canino',
    relatedWorkIds: ['debussy-suite-bergamasque'],
    relatedConceptIds: ['node-impressionist-timbre-whole-tone'],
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

  // Wave 33: +10 EU public-domain IMSLP scores (STRICT ZERO IMSLP for Carl Orff d. 1982, protected in EU until 2053, and none for ancient clay/stone works!)
  {
    id: 'imslp-hildegard-o-ignis',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Bingeni Szent Hildegárd: O ignis Spiritus Paracliti',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs középkori kotta)',
    yearLabel: '1150 körül',
    summary:
      'Hildegárd Szentlélek-szekvenciájának modern átiratai és neuma-alapú kottakiadásai a tág ívű monofónia követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/O_ignis_Spiritus_paracliti_(Hildegard)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'hildegard',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'imslp-perotin-viderunt-omnes',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Pérotin: Viderunt omnes (négyszólamú organum)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs középkori kotta)',
    yearLabel: '1198 körül',
    summary:
      'A Notre-Dame iskola monumentális négyszólamú organumának modern partitúraátiratai a ritmikus móduszok és a kitartott tenor követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Viderunt_omnes_(P%C3%A9rotin)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'perotin',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'imslp-alfonso-cantigas',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'X. Alfonz: Cantigas de Santa Maria (gyűjtemény)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs kódex-átiratok)',
    yearLabel: '1280 körül',
    summary:
      'A Cantigas de Santa Maria (köztük a CSM 100 Santa Maria, Strela do dia) közkincs átiratai a virelai-zajal refrénforma tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Cantigas_de_Santa_Maria_(Alfonso_X_of_Castile)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'alfonso-x',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'imslp-machaut-messe-nostre-dame',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Guillaume de Machaut: Messe de Nostre Dame',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs kóruspartitúra)',
    yearLabel: '1360 körül',
    summary:
      'A teljes négyszólamú Ars nova miseciklus közkincs kottakiadásai az izoritmikus szerkezet és a dupla vezetőhangos zárlatok követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Messe_de_Nostre_Dame_(Machaut,_Guillaume_de)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'machaut',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'imslp-danse-macabre-medieval',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Llibre Vermell de Montserrat (Ad mortem festinamus)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs kódex-átiratok)',
    yearLabel: '1399 körül',
    summary:
      'A montserrati Vörös Könyv énekei és a legkorábbi kottázott haláltánc (Ad mortem festinamus) közkincs átiratai.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Llibre_Vermell_de_Montserrat_(Anonymous)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'llibre-vermell',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'imslp-josquin-ave-maria',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Josquin des Prez: Ave Maria ... virgo serena (műjegyzék és kották)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs reneszánsz kiadások)',
    yearLabel: '1485 körül',
    summary:
      'Josquin des Prez négyszólamú motettáinak közkincs kiadásai az átható imitáció és a musica ficta gyakorlatának tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Category:Josquin_Desprez',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'josquin',
    relatedWorkIds: ['josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'imslp-palestrina-missa-papae-marcelli',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Palestrina: Missa Papae Marcelli (hatszólamú partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Breitkopf & Härtel összkiadás)',
    yearLabel: '1562 körül',
    summary:
      'A Missa Papae Marcelli klasszikus hatszólamú kóruspartitúrája a reneszánsz ellenpont és szövegérthetőség vizsgálatához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Missa_Papae_Marcelli_(Palestrina,_Giovanni_Pierluigi_da)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'palestrina',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'imslp-bakfark-fantasia',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Bakfark Bálint: Lantfantáziák és lantkönyvek (műjegyzék)',
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs lantkiadások)',
    yearLabel: '1565',
    summary:
      'Bakfark Bálint reneszánsz lantműveinek közkincs kiadásai és tabulatúra-átiratai a négyszólamú hangszeres polifónia követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Category:Bakfark,_B%C3%A1lint',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bakfark',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'imslp-monteverdi-orfeo',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: "Claudio Monteverdi: L'Orfeo, SV 318 (1609-es első kiadás és partitúrák)",
    subtitle: 'Petrucci Music Library (IMSLP / EU közkincs operapartitúra)',
    yearLabel: '1607',
    summary:
      'A mantovai L\'Orfeo teljes partitúrája és historikus kiadásai a nyitó Toccatától a Prológuson át a drámai recitativókig.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/L%27Orfeo,_SV_318_(Monteverdi,_Claudio)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'monteverdi',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'imslp-liszt-totentanz',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Liszt Ferenc: Totentanz (Haláltánc), S. 126 (zenekari és zongorakotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Siegel 1865 első kiadás)',
    yearLabel: '1849',
    summary:
      'Liszt Totentanzának közkincs zenekari partitúrája és kétzongorás kivonata a Dies irae variációk és a középső fúga-kánon tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Totentanz,_S.126_(Liszt,_Franz)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: [
      'node-danse-macabre-dies-irae',
      'node-thematic-transformation',
    ],
  },
  // Wave 39: +10 EU public-domain works (all 7 composers died <= 1949)
  {
    id: 'imslp-verdi-aida',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Giuseppe Verdi: Aida (teljes partitúra és „Ritorna vincitor!” zongorakivonat)',
    subtitle: 'Petrucci Music Library (IMSLP / Ricordi 1872 közkincs kiadások)',
    yearLabel: '1871',
    summary:
      'Az Aida teljes zenekari partitúrája és Ricordi zongorakivonata az I. felvonás „Ritorna vincitor!” és „Numi, pietà” jelenetének tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Aida_(Verdi,_Giuseppe)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'imslp-brahms-hungarian-dances',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Johannes Brahms: 21 Magyar tánc, WoO 1 (négykezes és zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Simrock közkincs kiadások)',
    yearLabel: '1869',
    summary:
      'A 21 Magyar tánc eredeti négykezes zongorakottája, Brahms saját 1. tánc-partitúrája és az 5. magyar tánc zenekari kiadásai.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/21_Hungarian_Dances,_WoO_1_(Brahms,_Johannes)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'imslp-beethoven-sym5',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'L. van Beethoven: V. (c-moll) szimfónia, op. 67 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Breitkopf & Härtel összkiadás)',
    yearLabel: '1808',
    summary:
      'Az V. szimfónia teljes zenekari partitúrája és első kiadásai a c-moll sorsmotívum, a Scherzo-átmenet és a C-dúr finálé követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.5,_Op.67_(Beethoven,_Ludwig_van)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym5'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-third-relations-pedal',
    ],
  },
  {
    id: 'imslp-beethoven-egmont',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'L. van Beethoven: Egmont-nyitány, op. 84 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Breitkopf & Härtel összkiadás)',
    yearLabel: '1810',
    summary:
      'Az Egmont-kísérőzene és a nyitány teljes partitúrája az f-moll sarabande bevezetéstől az F-dúr Győzelmi szimfóniáig.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Egmont,_Op.84_(Beethoven,_Ludwig_van)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-egmont'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'imslp-mozart-eine-kleine',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'W. A. Mozart: Kis éji zene (Eine kleine Nachtmusik), K. 525 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Neue Mozart-Ausgabe és első kiadások)',
    yearLabel: '1787',
    summary:
      'A G-dúr vonósszerenád (K. 525) négy tételének teljes partitúrája és szólamai kamarazenei és vonószenekari követéshez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Eine_kleine_Nachtmusik,_K.525_(Mozart,_Wolfgang_Amadeus)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-eine-kleine'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-string-techniques',
    ],
  },
  {
    id: 'imslp-mozart-zauberflote-overture',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'W. A. Mozart: A varázsfuvola, K. 620 - Nyitány (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Neue Mozart-Ausgabe és Simrock)',
    yearLabel: '1791',
    summary:
      'A varázsfuvola teljes operapartitúrája az Esz-dúr nyitány hármas akkordjainak és fúga-szonátaformájának elemzéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Die_Zauberfl%C3%B6te,_K.620_(Mozart,_Wolfgang_Amadeus)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'imslp-mozart-zauberflote-queen',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'W. A. Mozart: A varázsfuvola, K. 620 - Éj királynője ária (Nr. 14 partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Neue Mozart-Ausgabe és zongorakivonat)',
    yearLabel: '1791',
    summary:
      'A II. felvonás d-moll bosszúáriájának („Der Hölle Rache”) eredeti zenekari és énekszólam-kottája a magas F6 koloratúrák követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Die_Zauberfl%C3%B6te,_K.620_(Mozart,_Wolfgang_Amadeus)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-queen'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'imslp-handel-water-music',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'G. F. Händel: Vízizene (Water Music), HWV 348 - 350 (zenekari partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Chrysander és historikus kiadások)',
    yearLabel: '1717',
    summary:
      'A három zenekari szvit (F-dúr, D-dúr Alla Hornpipe, G-dúr) teljes partitúrája kürt-, clarino-trombita- és fafúvós szólamokkal.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Water_Music,_HWV_348-350_(Handel,_George_Frideric)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-water-music'],
    relatedConceptIds: [
      'node-canon-quodlibet-french-overture',
      'node-clarino-baroque-trumpet-telemann',
    ],
  },
  {
    id: 'imslp-strauss-till-eulenspiegel',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Richard Strauss: Till Eulenspiegel vidám csínyjei, op. 28 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Joseph Aibl 1895 első kiadás)',
    yearLabel: '1895',
    summary:
      'Az 1895-ös szimfonikus költemény nagyzenekari partitúrája a híres F-dúr szólókürt-téma és a D-klarinét (ma gyakran Esz-klarinéton játszva) csínyeinek kottából követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Till_Eulenspiegels_lustige_Streiche,_Op.28_(Strauss,_Richard)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-till-eulenspiegel'],
    relatedConceptIds: [
      'node-thematic-transformation',
      'node-tone-poem-bitonality-zarathustra',
    ],
  },
  {
    id: 'imslp-corelli-op6-4',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Arcangelo Corelli: D-dúr concerto grosso, op. 6 Nr. 4 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / 1714 Estienne Roger és Chrysander)',
    yearLabel: '1714',
    summary:
      'Corelli op. 6-os sorozatának (benne a D-dúr Nr. 4 concerto grosso) eredeti amszterdami kiadása és modern vonóspartitúrája.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/12_Concerti_Grossi,_Op.6_(Corelli,_Arcangelo)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-4'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
    ],
  },
  // Wave 41: 5 EU public-domain IMSLP scores (STRICTLY ZERO for Shostakovich, protected in EU until 2046!)
  {
    id: 'imslp-purcell-dido-lament',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Henry Purcell: Dido és Aeneas, Z. 626 (partitúra és zongorakivonat)',
    subtitle: 'Petrucci Music Library (IMSLP / Purcell Society és korai kiadások)',
    yearLabel: '1689',
    summary:
      'Purcell kamaraoperájának teljes közkincs partitúrája, benne a III. felvonás „Thy hand, Belinda” recitatívójával és a „When I am laid in earth” kromatikus passacaglia-sirámmal.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Dido_and_Aeneas,_Z.626_(Purcell,_Henry)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'purcell',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-seconda-pratica-early-opera',
    ],
  },
  {
    id: 'imslp-rossini-barber-overture',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Gioachino Rossini: A sevillai borbély - Nyitány (operapartitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Ricordi és korai olasz kiadások)',
    yearLabel: '1816',
    summary:
      'Rossini Il barbiere di Siviglia operájának és E-dúr nyitányának közkincs zenekari partitúrája a kettős Rossini-crescendo kottából követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Il_barbiere_di_Siviglia_(Rossini,_Gioacchino)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'rossini',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-bolero-ostinato-crescendo',
    ],
  },
  {
    id: 'imslp-bizet-carmen-overture-habanera',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Georges Bizet: Carmen - I. felvonás, Habanera (operapartitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Choudens és Peters partitúrák)',
    yearLabel: '1875',
    summary:
      'A Carmen teljes operapartitúrája és zongorakivonata az I. felvonás 5. számának (Habanera: cselló-ostinato, kromatikus d-moll dallam és D-dúr refrén) tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Carmen_(Bizet,_Georges)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'bizet',
    relatedWorkIds: ['bizet-carmen-overture-habanera'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'imslp-beethoven-sym9',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Ludwig van Beethoven: IX. (d-moll) szimfónia, op. 125 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Schott 1826 és Breitkopf összkiadás)',
    yearLabel: '1824',
    summary:
      'A IX. szimfónia teljes nagyzenekari és kóruspartitúrája mind a négy tétellel és az „Örömóda” finálé énekszólamainak, fúgáinak kottájával.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.9,_Op.125_(Beethoven,_Ludwig_van)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'imslp-verdi-nabucco-va-pensiero',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Giuseppe Verdi: Nabucco - „Va, pensiero” (partitúra és kóruskotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Ricordi partitúra és zongorakivonat)',
    yearLabel: '1842',
    summary:
      'A Nabucco teljes operapartitúrája és zongorakivonata a III. felvonásbeli Fisz-dúr rabszolgakórus unisono és négyszólamú csúcspontjának követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Nabucco_(Verdi,_Giuseppe)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-nabucco-va-pensiero'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-baroque-oratorio-chorus-handel',
    ],
  },
  // Wave 42: 4 verified EU public-domain IMSLP scores (Mozart d.1791, Paganini d.1840, Dvorak d.1904, Rachmaninoff d.1943)
  {
    id: 'imslp-mozart-piano-concerto-20',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Wolfgang Amadeus Mozart: 20. (d-moll) zongoraverseny, K. 466 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / AMA összkiadás és Beethoven WoO 58 kadenciák)',
    yearLabel: '1785',
    summary:
      'Teljes zenekari és zongorapartitúra, szólamok és Beethoven híres WoO 58 kadenciái Mozart d-moll zongoraversenyének kottából történő követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Piano_Concerto_No.20_in_D_minor,_K.466_(Mozart,_Wolfgang_Amadeus)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'imslp-paganini-caprice-24',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Niccolò Paganini: 24 caprice szólóhegedűre, op. 1 (Nr. 24 a-moll kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Ricordi első kiadás és urtext kották)',
    yearLabel: '1820',
    summary:
      'A 24 caprice teljes szólóhegedű-kottája, benne a 24. (a-moll) caprice témájával, mind a tizenegy technikai variációval (oktávok, balkezes pizzicato) és a Fináléval.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/24_Caprices_for_Solo_Violin,_Op.1_(Paganini,_Niccol%C3%B2)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'paganini',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-string-techniques',
    ],
  },
  {
    id: 'imslp-dvorak-cello-concerto',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Antonín Dvořák: h-moll csellóverseny, op. 104 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Simrock 1896 és teljes partitúra)',
    yearLabel: '1895',
    summary:
      'Teljes zenekari partitúra és szólócselló-szólam az I. tétel kürtszólójának, a II. tétel „Lasst mich allein” idézetének és az 1895 nyarán átdolgozott finálékódának követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Cello_Concerto,_Op.104_(Dvo%C5%99%C3%A1k,_Anton%C3%ADn)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'imslp-rachmaninoff-piano-concerto-2',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Szergej Rahmanyinov: 2. (c-moll) zongoraverseny, op. 18 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Gutheil 1901 első kiadás, EU közkincs)',
    yearLabel: '1901',
    summary:
      'Teljes zenekari partitúra és kétzongorás kivonat (Rahmanyinov halála: 1943, EU-ban közkincs) a nyitó harangakkordok, az E-dúr Adagio és a C-dúr finálé követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Piano_Concerto_No.2,_Op.18_(Rachmaninoff,_Sergei)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-russian-bell-prelude-rachmaninoff',
      'node-concerto-double-exposition-cadenza',
    ],
  },
  // Wave 43: 3 EU public-domain IMSLP scores ONLY (Berlioz d.1869, Smetana d.1884, Holst d.1934; STRICTLY 0 IMSLP for living composer John Williams!)
  {
    id: 'imslp-berlioz-symphonie-fantastique',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Hector Berlioz: Fantasztikus szimfónia, op. 14 / H. 48 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / teljes zenekari partitúra és Liszt-zongoraátirat)',
    yearLabel: '1830',
    summary:
      'Teljes zenekari partitúra (Berlioz halála: 1869, EU közkincs) mind az öt tétel, az idée fixe, a két hárfa, a négy üstdobos és a boszorkányszombati Dies irae követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphonie_fantastique,_H_48_(Berlioz,_Hector)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'berlioz',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-thematic-transformation',
      'node-danse-macabre-dies-irae',
    ],
  },
  {
    id: 'imslp-smetana-moldau',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Bedřich Smetana: Hazám (Má vlast) - Moldva / Vltava, JB 1:112 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Urbánek 1880 és teljes partitúra)',
    yearLabel: '1874',
    summary:
      'Teljes zenekari partitúra (Smetana halála: 1884, EU közkincs) a két forrástól a Moldva-főtémán, a polkán, a holdfényen és a Szent János-zuhatagon át a Vyšehrad-kódáig.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/M%C3%A1_vlast,_JB_1:112_(Smetana,_Bed%C5%99ich)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'smetana',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'imslp-holst-planets',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Gustav Holst: A bolygók (The Planets), op. 32 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Goodwin & Tabb 1921, EU közkincs)',
    yearLabel: '1916',
    summary:
      'Teljes nagyzenekari partitúra és kétzongorás változat (Holst halála: 1934, EU közkincs) a Mars 5/4-es ostinatójának, a Jupiter himnuszának és a Neptunusz színpadon kívüli női karának kottakövetéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/The_Planets,_Op.32_(Holst,_Gustav)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'holst',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-passacaglia-ostinato',
      'node-octatonic-polytonality',
    ],
  },
  // Wave 44: 7 EU public-domain IMSLP scores (Schubert d.1828, Chopin d.1849, Dvorak d.1904, Debussy d.1918, Satie d.1925; ZERO IMSLP for any protected related-video composer!)
  {
    id: 'imslp-schubert-erlkonig',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Franz Schubert: A rémkirály (Erlkönig), op. 1, D. 328 (kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / első kiadás és összkiadás, EU közkincs)',
    yearLabel: '1815',
    summary:
      'Ének-zongora kotta és mind a négy történeti változat (Schubert halála: 1828, EU közkincs) a triolás oktáv-vágta és a négy szereplő követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Erlk%C3%B6nig%2C_D.328_(Schubert%2C_Franz)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'imslp-schubert-winterreise',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Franz Schubert: Téli utazás (Winterreise), op. 89, D. 911 (kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Haslinger 1828 és összkiadás, EU közkincs)',
    yearLabel: '1827',
    summary:
      'A teljes 24 dalos ciklus eredeti magas és transzponált mély hangú kottái (Schubert halála: 1828, EU közkincs) a Gute Nachttól a Der Leiermannig.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Winterreise%2C_D.911_(Schubert%2C_Franz)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'imslp-chopin-nocturnes-op9',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Frédéric Chopin: Három noktürn, op. 9 (kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / első kiadások és zongora-összkiadás, EU közkincs)',
    yearLabel: '1832',
    summary:
      'Szólózongora-kották mindhárom op. 9 noktürnhöz (b-moll, Esz-dúr, H-dúr; Chopin halála: 1849, EU közkincs) a bel canto díszítések és pedáljelzések tanulmányozásához.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Nocturnes%2C_Op.9_(Chopin%2C_Fr%C3%A9d%C3%A9ric)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'chopin',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto', 'node-rubato-agogics'],
  },
  {
    id: 'imslp-dvorak-sym9',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Antonín Dvořák: IX. („Az Újvilágból”) szimfónia, op. 95 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Simrock 1894 és teljes partitúra, EU közkincs)',
    yearLabel: '1893',
    summary:
      'Teljes zenekari partitúra (Dvořák halála: 1904, EU közkincs) az I. tétel kürt-főtémájának, a II. tétel angolkürt-szólójának és a IV. tétel ciklikus fináléjának követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Symphony_No.9%2C_Op.95_(Dvo%C5%99%C3%A1k%2C_Anton%C3%ADn)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-thematic-transformation',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'imslp-satie-gymnopedies',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Erik Satie: Három Gymnopédie (3 Gymnopédies, 1888, kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / zongorakotta és Debussy-átirat, EU közkincs)',
    yearLabel: '1888',
    summary:
      'A három eredeti zongoradarab kottája és autográf forrásai (Satie halála: 1925, EU közkincs) a Gmaj7 - Dmaj7 akkord-inga és a modális dallamok követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/3_Gymnop%C3%A9dies_(Satie%2C_Erik)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'satie',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
    ],
  },
  {
    id: 'imslp-debussy-suite-bergamasque',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs kotta',
    title: 'Claude Debussy: Suite bergamasque, CD 82 (Clair de lune, kotta)',
    subtitle: 'Petrucci Music Library (IMSLP / Fromont 1905 első kiadás, EU közkincs)',
    yearLabel: '1905',
    summary:
      'A teljes négytételes zongoraszvit kottája (Debussy halála: 1918, EU közkincs) a Prélude, a Menuet, a Desz-dúr Clair de lune és a Passepied követéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/Suite_bergamasque%2C_CD_82_(Debussy%2C_Claude)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-suite-bergamasque'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'imslp-debussy-la-mer',
    shelf: 'scores',
    categoryBadge: 'IMSLP · Közkincs partitúra',
    title: 'Claude Debussy: A tenger (La mer), CD 111 (partitúra)',
    subtitle: 'Petrucci Music Library (IMSLP / Durand 1905 és 1909 partitúra, EU közkincs)',
    yearLabel: '1905',
    summary:
      'Teljes nagyzenekari partitúra (Debussy halála: 1918, EU közkincs) a 16 szólócselló, a két hárfa, a harangjáték és az egészhangú tengeri harmóniák kottakövetéséhez.',
    externalLinks: [
      {
        label: 'Partitúra megnyitása (IMSLP)',
        url: 'https://imslp.org/wiki/La_mer%2C_CD_111_(Debussy%2C_Claude)',
        kind: 'imslp',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-timbral-blend-stratification',
    ],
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
  // Wave 33: +14 content-verified MEK OSZK entries (36 -> 50 total MEK items)
  {
    id: 'mek-hurrian-hymn-h6',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Szabolcsi Bence keleti dallamtörténete és a magyar ókortudomány',
    subtitle: 'Magyar Életrajzi Lexikon és Magyarország a XX. században · MEK OSZK',
    summary:
      'Magyar zenetudományi és ókortudományi háttér Szabolcsi Bence dallamtörténetéről és Ritoók Zsigmond ókori zenefilológiai kutatásairól.',
    laymanSummary:
      'Megmutatja, hogyan kötötték össze magyar zenetudósok a világ legrégebbi mezopotámiai agyagtáblás dallamát az egyetemes zenetörténettel.',
    externalLinks: [
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ókortudomány - Ritoók Zsigmond (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/1287.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'hurrian-scribe',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: ['node-cuneiform-diatonic-tuning'],
  },
  {
    id: 'mek-greco-roman-seikilos-mesomedes',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Az aquincumi római víziorgona (Kr. u. 228) és Nagy Lajos feltárása',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Hiteles magyar régészeti és ókortudományi források a budapesti Aquincumban feltárt, Kr. u. 228-ból származó római víziorgonáról (hydraulis) és a császárkori zeneéletről.',
    laymanSummary:
      'Budapest világszenzációja: Óbudán találták meg a világ egyetlen viszonylag épségben fennmaradt római kori orgonáját!',
    externalLinks: [
      {
        label: 'Nagy Lajos régész (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/11042.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ókortudomány - Ritoók Zsigmond (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/1287.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Régészet - Ilon Gábor (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/1315.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mesomedes',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: ['node-roman-hydraulis-acoustics'],
  },
  {
    id: 'mek-hildegard-o-ignis',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Pray-kódex, esztergomi rítus és Rajeczky Benjámin középkori kutatásai',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források a 12. századi magyarországi bencés kottaírásról (Pray-kódex) és Rajeczky Benjámin gregorián kutatásairól.',
    laymanSummary:
      'Mialatt Szent Hildegárd a Rajnánál írt szekvenciákat, itthon megszületett a kottás Pray-kódex és az esztergomi énekhagyomány.',
    externalLinks: [
      {
        label: 'Rajeczky Benjámin (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'hildegard',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'mek-perotin-viderunt-omnes',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'III. Béla párizsi diákjai és a korai magyarországi többszólamúság',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források a 12. század végi párizsi-esztergomi egyetemi kapcsolatokról és a korai hazai organum-hagyomány kutatásáról.',
    laymanSummary:
      'Pérotin 1198-as Notre-Dame-beli bemutatójakor III. Béla magyar diákjai is Párizsban tanultak, és hazahozták a többszólamúság hírét.',
    externalLinks: [
      {
        label: 'Rajeczky Benjámin (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'perotin',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: ['node-notre-dame-organum'],
  },
  {
    id: 'mek-alfonso-cantigas',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Árpád-házi Jolán spanyolországi öröksége és a magyar régizenei reneszánsz',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Források X. Alfonz kasztíliai udvarának magyar dinasztikus száláról (Aragóniai Jolán, II. András unokája) és a hazai régizenei előadóművészetről.',
    laymanSummary:
      'X. Bölcs Alfonz felesége II. András magyar király unokája volt, a Szalon A-felvételén pedig Arany Zoltán magyar régizenész szólaltatja meg a Cantigát.',
    externalLinks: [
      {
        label: 'Rajeczky Benjámin (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'alfonso-x',
    relatedWorkIds: ['alfonso-cantigas'],
    relatedConceptIds: ['node-medieval-secular-cantigas'],
  },
  {
    id: 'mek-machaut-messe-nostre-dame',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A 14. századi Anjou-udvar, az Ars Nova és a Szalkai-kódex polifóniája',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források Machaut közép-európai Anjou-kori párhuzamairól és a hazai menzurális polifónia kutatásáról (Rajeczky Benjámin, Bárdos Lajos).',
    laymanSummary:
      'Machaut Luxemburgi János cseh király szolgálatában alkotott a visegrádi királytalálkozó korában, miséjének szelleme a hazai kórusiskolákig elért.',
    externalLinks: [
      {
        label: 'Rajeczky Benjámin (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bárdos Lajos (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01046.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'machaut',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'mek-carmina-burana-medieval',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Középkori vágáns-diákok a Kárpát-medencében és a Carmina Burana magyar fordításai',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Források a középkori magyar egyetemi diákkultúráról és a Codex Buranus verseinek hazai irodalmi-zenetörténeti befogadásáról.',
    laymanSummary:
      'A Carmina Burana lázadó vándordiákjai rokonai a régi magyar deákoknak, verseiket pedig Radnóti és Weöres Sándor is lefordította.',
    externalLinks: [
      {
        label: 'Rajeczky Benjámin (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'codex-buranus',
    relatedWorkIds: ['carmina-burana-medieval'],
    relatedConceptIds: ['node-goliard-carmina-burana'],
  },
  {
    id: 'mek-danse-macabre-medieval',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A haláltánc-motívum útja a középkori zarándoktánctól Liszt Ferencig',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar források a középkori memento mori és haláltánc-hagyomány továbbéléséről Liszt Ferenc Haláltáncáig és a modern hazai táncművészetig.',
    laymanSummary:
      'A montserrati zarándoktánc ugyanazt a középkori haláltánc-gondolatot indította el, amely később Liszt Ferenc Totentanzát is megihlette.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Táncművészet - Magyarország a XX. században (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'llibre-vermell',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: ['node-danse-macabre-dies-irae'],
  },
  {
    id: 'mek-josquin-ave-maria',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Mátyás király budai reneszánsz udvara és a franko-flamand polifónia',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Források Hunyadi Mátyás és Beatrix királyné budai reneszánsz zenei udvaráról, valamint Bakfark Bálint Josquin-átiratairól.',
    laymanSummary:
      'Josquin itáliai fénykorában Mátyás király budai várában is Európa élvonalába tartozó reneszánsz kórus énekelt.',
    externalLinks: [
      {
        label: 'I. Mátyás király (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09732/10229.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bakfark Bálint (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/00627.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'josquin',
    relatedWorkIds: ['josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'mek-palestrina-missa-papae-marcelli',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Kodály Zoltán és Bárdos Lajos Palestrina-kultusza Magyarországon',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források a budapesti Palestrina Kórusról (Bárdos Lajos), Kodály Zoltán ellenpont-tanításáról és Liszt római Palestrina-tiszteletéről.',
    laymanSummary:
      'A magyar kóruskultúra két alappillére Kodály szerint a magyar népdal és Palestrina tiszta többszólamúsága.',
    externalLinks: [
      {
        label: 'Bárdos Lajos (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01046.htm',
        kind: 'mek-oszk',
      },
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
    ],
    relatedComposerId: 'palestrina',
    relatedWorkIds: ['palestrina-missa-papae-marcelli'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'mek-bakfark-fantasia',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Bakfark Bálint (1507 - 1576): az európai hírű magyar lantvirtuóz',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Hiteles magyar források a brassói születésű, budai, krakkói és padovai működésű Bakfark Bálint életéről és műveinek 20. századi magyar újjászületéséről.',
    laymanSummary:
      'Bakfark Bálint volt a reneszánsz Magyarország első európai világsztárja: egyetlen lanton játszott négyszólamú polifóniát.',
    externalLinks: [
      {
        label: 'Bakfark Bálint (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/00627.htm',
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
    relatedComposerId: 'bakfark',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'mek-monteverdi-orfeo',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Monteverdi L Orfeója és a magyar korhű barokk opera-újjászületés',
    subtitle: 'Magyar Színházművészeti Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Források a magyar operajátszás történetéről és a hazai historikus régizenei együttesek (Capella Savaria, budapesti Orfeo Zenekar) működéséről.',
    laymanSummary:
      'A budapesti Orfeo Zenekar 1991-ben pontosan erről a Monteverdi-operáról kapta a nevét, elindítva a hazai barokk opera reneszánszát.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'monteverdi',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'mek-liszt-totentanz',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Liszt Ferenc Totentanza, a budapesti Zeneakadémia és a magyar zongoraiskola',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források Liszt Ferenc zongorás-zenekari örökségéről és a Totentanz perkusszív hatásáról Bartók Béla és Dohnányi Ernő művészetére.',
    laymanSummary:
      'Liszt legvadabb zongorás variációsorozata közvetlen előfutára volt Bartók zongoraversenyeinek, és ma is a magyar zongoraiskola csúcsdarabja.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók Béla (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'liszt',
    relatedWorkIds: ['liszt-totentanz'],
    relatedConceptIds: [
      'node-danse-macabre-dies-irae',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'mek-orff-carmina-burana',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Carl Orff Schulwerk módszere, Kodály Zoltán párhuzama és budapesti sikerek',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar források Carl Orff és Kodály Zoltán zenepedagógiai rokonságáról, valamint a Carmina Burana hazai koncert- és táncszínházi sikereiről.',
    laymanSummary:
      'Az iskolákból ismert Orff-ütőhangszerek ugyanennek a Carl Orffnak a találmányai, aki Kodály Zoltánnal együtt újította meg a zeneoktatást.',
    externalLinks: [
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
      {
        label: 'Táncművészet - Magyarország a XX. században (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'carl-orff',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: [
      'node-goliard-carmina-burana',
      'node-orff-elemental-ostinato',
    ],
  },
  // Wave 39: +10 MEK OSZK Hungarian connection items (50 -> 60)
  {
    id: 'mek-verdi-aida',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Verdi Aida budapesti hagyománya, Erkel Ferenc, Nádasdy Kálmán és Oláh Gusztáv',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források az Aida 1875-ös pesti bemutatójáról, a Magyar Állami Operaház legendás produkcióiról és a hazai Verdi-hagyományról.',
    laymanSummary:
      'Az Aida Budapesten már 1875 óta a közönség kedvence: itt olvashatsz Erkel Ferenc, Nádasdy Kálmán, Oláh Gusztáv és az Operaház Verdi-örökségéről.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-aida'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'mek-brahms-hungarian-dances',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Brahms Magyar táncai: Reményi Ede, Joachim József és Doráti Antal',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Hiteles magyar lexikonforrások Brahms 1853-as magyar turnépartnereiről (Reményi Ede, Joachim József) és Doráti Antal világhírű tolmácsolásairól.',
    laymanSummary:
      'Itt megismerheted azt a két magyar hegedűvirtuózt (Reményi Edét és Joachim Józsefet), akik megszerettették Brahmsszal a magyar csárdást.',
    externalLinks: [
      {
        label: 'Reményi Ede (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12878.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Joachim József (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Doráti Antal (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'brahms',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: ['node-verbunkos-cimbalom-kodaly'],
  },
  {
    id: 'mek-beethoven-sym5',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A magyar Beethoven-karmesteriskola: Ferencsik, Solti, Doráti és Brunszvik Teréz',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Források Beethoven magyar baráti köréről és a 20. századi magyar karmesteróriások (Ferencsik János, Solti György, Doráti Antal) Beethoven-hagyományáról.',
    laymanSummary:
      'Olvass tovább Beethoven magyar kapcsolatairól és azokról a magyar karmesterekről, akik a világ élvonalába emelték az V. szimfónia tolmácsolását!',
    externalLinks: [
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Doráti Antal (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Brunszvik Teréz (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym5'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'mek-beethoven-egmont',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Az Egmont-nyitány 1956-os magyar emlékezete és Ferencsik János',
    subtitle: 'Magyar Színházművészeti Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Történeti háttér az 1956-os magyar zeneéletről, Ferencsik János 1956. december 31-i zeneakadémiai emlékkoncertjéről és Beethoven magyar kötődéséről.',
    laymanSummary:
      'Tudd meg többet 1956 igazi zenei himnuszáról és Ferencsik János felejthetetlen szilveszteri zeneakadémiai emlékkoncertjéről.',
    externalLinks: [
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Brunszvik Teréz (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-egmont'],
    relatedConceptIds: ['node-sonata-slow-intro'],
  },
  {
    id: 'mek-mozart-eine-kleine',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A magyar Mozart-kamaraiskola: Dohnányi Ernő, Szabolcsi Bence és Joachim József',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források a budapesti Zeneakadémia kamarazenei Mozart-hagyományáról és Szabolcsi Bence klasszikus Mozart-stíluselemzéseiről.',
    laymanSummary:
      'Ismerd meg, hogyan tették a magyar kamarazenészek és zenetörténészek élő, szellemes párbeszéddé a Kis éji zenét.',
    externalLinks: [
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Joachim József (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-eine-kleine'],
    relatedConceptIds: ['node-string-techniques'],
  },
  {
    id: 'mek-mozart-zauberflote-overture',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A varázsfuvola magyar operatörténete: Operaház, Nádasdy Kálmán és Ferencsik János',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források A varázsfuvola hazai színpadi hagyományáról, a budapesti Operaház rendezéseiről és Ferencsik János Mozart-örökségéről.',
    laymanSummary:
      'Olvass a magyar nyelvű Varázsfuvola-előadások történetéről és a budapesti Operaház legendás Mozart-mestereiről!',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-overture'],
    relatedConceptIds: ['node-fugue-architecture'],
  },
  {
    id: 'mek-mozart-zauberflote-queen',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Az Éj királynője a magyar operaszínpadon és Miklósa Erika nemzetközi hagyománya',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források a budapesti Operaház Mozart-koloratúrhagyományáról, Nádasdy Kálmán és Oláh Gusztáv legendás Varázsfuvola-látványvilágáról.',
    laymanSummary:
      'Innen tovább olvashatsz a budapesti Operaház Varázsfuvola-hagyományáról, amelyből Miklósa Erika világhírű Éj királynője is kinőtt.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-zauberflote-queen'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'mek-handel-water-music',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Händel Vízizenéje, a 18. századi Esterházy-udvar és a magyar barokk régizene',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Források a 18. századi magyar főúri kastélyzenekarokról, Szabolcsi Bence barokk írásairól és a hazai historikus barokk együttesekről.',
    laymanSummary:
      'Nézd meg, hogyan élt ugyanaz az ünnepi szabadtéri barokk hangzás a 18. századi magyar főúri kastélyokban és a mai hazai barokk koncerteken!',
    externalLinks: [
      {
        label: 'Esterházy Miklós József, herceg (MEL, MEK OSZK)',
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
    relatedComposerId: 'handel',
    relatedWorkIds: ['handel-water-music'],
    relatedConceptIds: ['node-baroque-ritornello-program-music'],
  },
  {
    id: 'mek-strauss-till-eulenspiegel',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Richard Strauss és a századfordulós Budapest: Mahler, Dohnányi és Solti György',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források a századfordulós budapesti koncertéletről, Strauss hazai hatásáról és a magyar karmesteriskola Strauss-hagyományáról.',
    laymanSummary:
      'Fedezd fel a századfordulós Budapest pezsgő szimfonikus világát, ahol Richard Strauss művei még a fiatal Bartókot is fellelkesítették.',
    externalLinks: [
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Gustav Mahler (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/82.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'richard-strauss',
    relatedWorkIds: ['strauss-till-eulenspiegel'],
    relatedConceptIds: ['node-thematic-transformation'],
  },
  {
    id: 'mek-corelli-op6-4',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Corelli op. 6 a 18. századi magyar kastélyoktól a hazai kamarazenekarokig',
    subtitle: 'Magyar Életrajzi Lexikon és XX. századi kézikönyv · MEK OSZK',
    summary:
      'Magyar források Corelli barokk vonóseszményének hazai jelenlétéről az Esterházy-udvartól Szabolcsi Bence írásain át a mai korhű barokk együttesekig.',
    laymanSummary:
      'Tudd meg, hogyan lett Corelli római barokk vonószenekara a 18. századi magyar kastélyok és a mai hazai kamarazenekarok kedvence.',
    externalLinks: [
      {
        label: 'Esterházy Miklós József, herceg (MEL, MEK OSZK)',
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
    relatedComposerId: 'corelli',
    relatedWorkIds: ['corelli-op6-4'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  // Wave 41: 6 verified MEK OSZK entries for the 6 new works
  {
    id: 'mek-purcell-dido-lament',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Purcell Dido és Aeneasa: a budapesti Operaház és a magyar régizenei műhely',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Hitelesített magyar források a Magyar Állami Operaház régizenei törekvéseiről, Ferencsik János és Nádasdy Kálmán műhelyéről és a II. világháború utáni hazai régizenei reneszánszról.',
    laymanSummary:
      'Olvasd el a magyar nemzeti könyvtár forrásaiban, hogyan nőtt ki itthon a barokk opera szeretete és a budapesti Purcell Kórus világa.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'purcell',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: ['node-passacaglia-ostinato'],
  },
  {
    id: 'mek-rossini-barber-overture',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Rossini A sevillai borbélya Pesten: Erkel Ferenc, Nádasdy Kálmán és Oláh Gusztáv',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar színház- és zenetörténeti források a reformkori pesti Nemzeti Színház Rossini-hagyományáról, Erkel Ferenc korszakáról és az Operaház 20. századi előadásairól.',
    laymanSummary:
      'Fedezd fel, hogyan vált Figaro pesti története Erkel Ferenc korától Nádasdy Kálmán rendezéseiig a budapesti Operaház örök kedvencévé.',
    externalLinks: [
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'rossini',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: ['node-sonata-slow-intro'],
  },
  {
    id: 'mek-bizet-carmen-overture-habanera',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Bizet Carmenje Budapesten: 1876-os pesti siker, Oláh Gusztáv, Nádasdy Kálmán és Solti György',
    subtitle: 'Magyar Színházművészeti és Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források a Carmen korai budapesti diadaláról, a századfordulós pesti operakultúráról és a magyar rendezői-karmesteri Carmen-hagyományról.',
    laymanSummary:
      'Nézd meg a nemzeti könyvtár forrásaiban, miért rajongott Budapest már 1876-ban a Carmenért, és kik formálták a legendás magyar előadásait.',
    externalLinks: [
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Oláh Gusztáv (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Nádasdy Kálmán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'bizet',
    relatedWorkIds: ['bizet-carmen-overture-habanera'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'mek-beethoven-sym9',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Beethoven IX. szimfóniája Magyarországon: Brunszvik Teréz, Ferencsik János, Solti és Doráti',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források Beethoven martonvásári Brunszvik-kapcsolatáról, Ferencsik János legendás budapesti IX. szimfóniáiról, valamint Solti György és Doráti Antal Beethoven-örökségéről.',
    laymanSummary:
      'Ismerd meg a magyar Beethoven-hagyományt Martonvásártól Ferencsik János ünnepi pesti koncertjein át Solti György és Doráti Antal világhírű felvételeiig.',
    externalLinks: [
      {
        label: 'Brunszvik Teréz (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Doráti Antal (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'beethoven',
    relatedWorkIds: ['beethoven-sym9'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'mek-verdi-nabucco-va-pensiero',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Verdi Nabuccója a reformkori Pesten: Erkel Ferenc 1847-es bemutatója és a magyar Verdi-kultusz',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források Erkel Ferenc 1847-es pesti Nabucco-premierjéről, az 1848-as szabadságharc szellemi párhuzamairól és az Operaház Verdi-hagyományáról.',
    laymanSummary:
      'Olvass utána, hogyan találkozott Verdi Nabuccója Erkel Ferenc reformkori pesti színházával közvetlenül 1848 előestéjén.',
    externalLinks: [
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'verdi',
    relatedWorkIds: ['verdi-nabucco-va-pensiero'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy'],
  },
  {
    id: 'mek-shostakovich-sym5',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Sosztakovics V. szimfóniája a II. világháború utáni magyar szimfonikus életben',
    subtitle: 'Magyarország a XX. században és Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források a II. világháború utáni hazai szimfonikus repertoárról, a kultúrpolitikai párhuzamokról, valamint Ferencsik János, Solti György és Doráti Antal Sosztakovics-hagyományáról.',
    laymanSummary:
      'Tudd meg, miért értette olyan mélyen a magyar közönség Sosztakovics V. szimfóniájának feszültségét, és kik voltak a legjelentősebb magyar karmesterei.',
    externalLinks: [
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Doráti Antal (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'shostakovich',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'mek-mozart-piano-concerto-20',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Mozart d-moll zongoraversenye (K. 466) a magyar zongoraiskolában: Dohnányi Ernő és Szabolcsi Bence',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források Dohnányi Ernő Mozart-hagyományáról és Szabolcsi Bence felvilágosodás-kori bécsi klasszika értelmezéséről.',
    laymanSummary:
      'Tudd meg, miért vált Mozart viharos d-moll zongoraversenye a budapesti Zeneakadémia zongoristáinak egyik legfontosabb próbakövévé.',
    externalLinks: [
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'mozart',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'mek-paganini-caprice-24',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Paganini 24. caprice-ának magyar visszhangja: Liszt Ferenc, Joachim József és Reményi Ede',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar lexikonforrások Liszt Ferenc 1832-es párizsi Paganini-élményéről és a 19. századi magyar hegedűvirtuóz-iskola (Joachim, Reményi) örökségéről.',
    laymanSummary:
      'Olvass utána, hogyan változtatta meg Paganini hegedűjátéka Liszt Ferenc életét és a 19. századi magyar hegedűművészetet.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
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
    relatedComposerId: 'paganini',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'mek-dvorak-cello-concerto',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Dvořák és a századforduló magyar hangversenyélete (közép-európai párhuzamok)',
    subtitle: 'Magyarország a XX. században és Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti háttér a századforduló budapesti koncertéletéről, Dvořák magyarországi fogadtatásáról és Dohnányi kortársi közegéről.',
    laymanSummary:
      'Ismerd meg azt a századfordulós budapesti zenei világot, ahol Dvořák h-moll csellóversenye azonnal a hazai csellóiskola kedvence lett.',
    externalLinks: [
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: ['node-concerto-double-exposition-cadenza'],
  },
  {
    id: 'mek-rachmaninoff-piano-concerto-2',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Rahmanyinov 2. zongoraversenye a 20. századi magyar koncertéletben',
    subtitle: 'Magyarország a XX. században · MEK OSZK',
    summary:
      'Magyar zenetörténeti áttekintés a 20. századi budapesti hangversenyéletről és a Liszt-hagyományból kinövő magyar zongoraiskola Rahmanyinov-befogadásáról.',
    laymanSummary:
      'Tudd meg, hogyan lett Rahmanyinov c-moll 2. zongoraversenye a 20. századi budapesti zongoraestek egyik legünnepeltebb darabja.',
    externalLinks: [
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
    ],
    relatedComposerId: 'rachmaninoff',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  // Wave 43: 4 verified MEK OSZK Hungarian connection items
  {
    id: 'mek-berlioz-symphonie-fantastique',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Berlioz 1846-os pesti látogatása, a Rákóczi-induló és Liszt Ferenc barátsága',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar lexikonforrások Liszt Ferenc 1830-as párizsi Berlioz-rajongásáról, Erkel Ferenc pesti korszakáról és Szabolcsi Bence zenetörténeti értékeléséről.',
    laymanSummary:
      'Olvasd el a Magyar Elektronikus Könyvtárban, hogyan fogadta Pest 1846-ban Berliozt és hogyan kötötte össze életre szóló barátság Liszt Ferenccel.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Erkel Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Szabolcsi Bence (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'berlioz',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: ['node-program-vs-absolute-music'],
  },
  {
    id: 'mek-smetana-moldau',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Smetana Moldvája, Liszt prágai pártfogása és a magyar karmesterhagyomány',
    subtitle: 'Magyar Életrajzi és Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források Liszt Ferenc prágai támogatásáról, valamint Ferencsik János és Solti György legendás Smetana-interpretációiról.',
    laymanSummary:
      'Tudd meg a magyar lexikonokból, hogyan segítette Liszt Ferenc Smetana indulását, és kik voltak a Moldva legnagyobb magyar karmesterei.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Ferencsik János (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'smetana',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: ['node-program-vs-absolute-music'],
  },
  {
    id: 'mek-holst-planets',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Gustav Holst századfordulós párhuzamai és a magyar karmesterek londoni Holst-hagyománya',
    subtitle: 'Magyarország a XX. században és Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar források a századforduló népdal-reneszánszáról, valamint Doráti Antal és Solti György londoni szimfonikus pályájáról.',
    laymanSummary:
      'Ismerd meg a századforduló angol-magyar zenei párhuzamait és Doráti Antal valamint Solti György londoni szimfonikus örökségét.',
    externalLinks: [
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Doráti Antal (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Solti György (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'holst',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: ['node-english-pastoral-modality'],
  },
  {
    id: 'mek-williams-star-wars-suite',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A közép-európai operahagyomány továbbélése és a 21. századi budapesti filmzenei élet',
    subtitle: 'Magyarország a XX. században és Magyar Színházművészeti Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti háttér a II. világháború utáni hazai szimfonikus kultúráról és a budapesti Operaház romantikus vezérmotívum-hagyományáról.',
    laymanSummary:
      'Nézd meg a magyar nemzeti könyvtár forrásaiban azt a gazdag budapesti zenekari és operai hagyományt, amely John Williams filmzenéjével is rokonságban áll.',
    externalLinks: [
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Magyar Állami Operaház (MSZL, MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'john-williams',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  // Wave 44: 7 new MEK OSZK entries matching hungarianConnections.ts
  {
    id: 'mek-schubert-erlkonig',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Schubert balladahagyománya: Arany János és Weiner Leó magyar kamaraiskolája',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar lexikonforrások a 19. századi balladaművészet párhuzamairól (Arany János) és a budapesti Zeneakadémia Schubert-kamaraiskolájáról (Weiner Leó).',
    laymanSummary:
      'Fedezd fel a magyar nemzeti könyvtár forrásaiban Arany János balladái és Weiner Leó kamarazenei örökségének kapcsolatát Schubert világával.',
    externalLinks: [
      {
        label: 'Arany János (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00003/00412.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Weiner Leó (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC16920/17011.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'mek-schubert-winterreise',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'A Téli utazás magyar befogadása: Tóth Aladár és Dohnányi Ernő',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források Tóth Aladár zeneesztétikai írásairól és Dohnányi Ernő budapesti Schubert-hagyományáról.',
    laymanSummary:
      'Olvass utána a MEK lexikonban a két magyar mesternek, akik itthon megismertették a közönséggel Schubert Téli utazásának mélységét.',
    externalLinks: [
      {
        label: 'Tóth Aladár (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC15363/15881.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'schubert',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'mek-chopin-nocturnes-op9',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Chopin és Liszt Ferenc párizsi barátsága, valamint a magyar zongoraiskola',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források Liszt Ferencről (Chopin párizsi barátja és első életrajzírója) és Dohnányi Ernő zeneakadémiai Chopin-örökségéről.',
    laymanSummary:
      'Ismerd meg Liszt Ferenc és Chopin párizsi barátságának és a magyar Chopin-zongorajáték hagyományának hiteles magyar forrásait.',
    externalLinks: [
      {
        label: 'Liszt Ferenc (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Dohnányi Ernő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'chopin',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto'],
  },
  {
    id: 'mek-dvorak-sym9',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Dvořák magyar kapcsolatai: a győri Richter János és Hubay Jenő',
    subtitle: 'Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar források a győri születésű karmesteróriás, Richter János Dvořák-pártfogásáról és Hubay Jenő budapesti zenei köréről.',
    laymanSummary:
      'Nézd meg a MEK lexikonban a győri születésű Richter János életútját, aki elindította Dvořák nemzetközi sikertörténetét!',
    externalLinks: [
      {
        label: 'Richter János (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/13015.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Hubay Jenő (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC05727/06627.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'dvorak',
    relatedWorkIds: ['dvorak-sym9'],
    relatedConceptIds: ['node-ethnomusicology-folk-research'],
  },
  {
    id: 'mek-satie-gymnopedies',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Erik Satie francia modernizmusának magyar hídja: Lajtha László és az újzenei műhelyek',
    subtitle: 'Magyarország a XX. században és Magyar Életrajzi Lexikon · MEK OSZK',
    summary:
      'Magyar zenetörténeti források a II. világháború utáni hazai kísérleti zenéről és Lajtha László párizsi kapcsolatairól.',
    laymanSummary:
      'Fedezd fel a magyar nemzeti könyvtár írásaiban, hogyan kapcsolódott a 20. századi magyar zene Párizs újító szelleméhez.',
    externalLinks: [
      {
        label: 'Magyar zene a II. világháború után (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        kind: 'mek-oszk',
      },
      {
        label: 'Lajtha László (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09075.htm',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'satie',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: ['node-ambient-soundscape-active-listening'],
  },
  {
    id: 'mek-debussy-suite-bergamasque',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Verlaine, a Clair de lune és a magyar szimbolizmus: Kosztolányi Dezső és a századforduló zenéje',
    subtitle: 'Magyar Életrajzi Lexikon és Magyarország a XX. században · MEK OSZK',
    summary:
      'Magyar források Kosztolányi Dezső Verlaine-fordításairól és a századforduló magyar zenéjének Debussy-ihletéséről.',
    laymanSummary:
      'Olvasd el a MEK OSZK forrásaiban, hogyan találkozott Kosztolányi Dezső szimbolista költészete és a századfordulós budapesti zene Debussy Holdfényével.',
    externalLinks: [
      {
        label: 'Kosztolányi Dezső (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08480.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'A századforduló zenéje (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-suite-bergamasque'],
    relatedConceptIds: ['node-impressionist-timbre-whole-tone'],
  },
  {
    id: 'mek-debussy-la-mer',
    shelf: 'mek',
    categoryBadge: 'MEK OSZK · Magyar forrás',
    title: 'Kodály Zoltán 1907-es párizsi Debussy-élménye és Bartók pentaton fordulata',
    subtitle: 'Magyar Életrajzi Lexikon és Magyarország a XX. században · MEK OSZK',
    summary:
      'Magyar zenetörténeti források Kodály Zoltán 1907-es párizsi útjáról, valamint Debussy, Bartók és Kodály szellemi találkozásáról.',
    laymanSummary:
      'Tudd meg a magyar nemzeti könyvtár forrásaiból, hogyan változtatta meg Kodály 1907-es párizsi Debussy-kottacsomagja Bartók és a magyar zene egész 20. századát!',
    externalLinks: [
      {
        label: 'Kodály Zoltán (MEL, MEK OSZK)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        kind: 'mek-oszk',
      },
      {
        label: 'Bartók és Kodály pályája csúcsán (MEK OSZK)',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        kind: 'mek-oszk',
      },
    ],
    relatedComposerId: 'debussy',
    relatedWorkIds: ['debussy-la-mer'],
    relatedConceptIds: ['node-impressionist-timbre-whole-tone'],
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
      'Nyílt forráskódú, egyetemi szintű online zeneelméleti és formatani tankönyv interaktív kottapéldákkal, hanganyagokkal és integrált videókkal a harmóniától az ellenponton át a formai elemzésig.',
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
  // Wave 33: 13 new concepts (+ node-thematic-transformation)
  'node-cuneiform-diatonic-tuning': [
    {
      label: 'Magyar Wikipédia · Diatonikus hangsor',
      url: 'https://hu.wikipedia.org/wiki/Diatonikus_hangsor',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Hurrian songs',
      url: 'https://en.wikipedia.org/wiki/Hurrian_songs',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Diatonic scale',
      url: 'https://en.wikipedia.org/wiki/Diatonic_scale',
      kind: 'wikipedia-en',
    },
  ],
  'node-ancient-modal-notation': [
    {
      label: 'Magyar Wikipédia · Kottaírás',
      url: 'https://hu.wikipedia.org/wiki/Kotta%C3%ADr%C3%A1s',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Szeikilosz sírverse',
      url: 'https://hu.wikipedia.org/wiki/Szeikilosz_s%C3%ADrverse',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Musical notation',
      url: 'https://en.wikipedia.org/wiki/Musical_notation',
      kind: 'wikipedia-en',
    },
  ],
  'node-roman-hydraulis-acoustics': [
    {
      label: 'Magyar Wikipédia · Aquincumi víziorgona',
      url: 'https://hu.wikipedia.org/wiki/Aquincumi_v%C3%ADziorgona',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Víziorgona',
      url: 'https://hu.wikipedia.org/wiki/V%C3%ADziorgona',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Water organ',
      url: 'https://en.wikipedia.org/wiki/Water_organ',
      kind: 'wikipedia-en',
    },
  ],
  'node-hildegard-visionary-monophony': [
    {
      label: 'Magyar Wikipédia · Bingeni Szent Hildegárd',
      url: 'https://hu.wikipedia.org/wiki/Bingeni_Szent_Hildeg%C3%A1rd',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Szekvencia (zene)',
      url: 'https://hu.wikipedia.org/wiki/Szekvencia_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Monophony',
      url: 'https://en.wikipedia.org/wiki/Monophony',
      kind: 'wikipedia-en',
    },
  ],
  'node-notre-dame-organum': [
    {
      label: 'Magyar Wikipédia · Organum',
      url: 'https://hu.wikipedia.org/wiki/Organum',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Organum',
      url: 'https://en.wikipedia.org/wiki/Organum',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Notre-Dame school',
      url: 'https://en.wikipedia.org/wiki/Notre-Dame_school',
      kind: 'wikipedia-en',
    },
  ],
  'node-medieval-secular-cantigas': [
    {
      label: 'Magyar Wikipédia · Trubadúr',
      url: 'https://hu.wikipedia.org/wiki/Trubad%C3%BAr',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Középkori zene',
      url: 'https://hu.wikipedia.org/wiki/K%C3%B6z%C3%A9pkori_zene',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Cantigas de Santa Maria',
      url: 'https://en.wikipedia.org/wiki/Cantigas_de_Santa_Maria',
      kind: 'wikipedia-en',
    },
  ],
  'node-ars-nova-isorhythm': [
    {
      label: 'Magyar Wikipédia · Ars nova (zene)',
      url: 'https://hu.wikipedia.org/wiki/Ars_nova_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Ars nova',
      url: 'https://en.wikipedia.org/wiki/Ars_nova',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Isorhythm',
      url: 'https://en.wikipedia.org/wiki/Isorhythm',
      kind: 'wikipedia-en',
    },
  ],
  'node-goliard-carmina-burana': [
    {
      label: 'Magyar Wikipédia · Vágánsköltészet',
      url: 'https://hu.wikipedia.org/wiki/V%C3%A1g%C3%A1nsk%C3%B6lt%C3%A9szet',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Carmina Burana (versgyűjtemény)',
      url: 'https://hu.wikipedia.org/wiki/Carmina_Burana_(versgy%C5%B1jtem%C3%A9ny)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Goliards',
      url: 'https://en.wikipedia.org/wiki/Goliards',
      kind: 'wikipedia-en',
    },
  ],
  'node-danse-macabre-dies-irae': [
    {
      label: 'Magyar Wikipédia · Haláltánc (műfaj)',
      url: 'https://hu.wikipedia.org/wiki/Hal%C3%A1lt%C3%A1nc_(m%C5%B1faj)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Dies irae',
      url: 'https://hu.wikipedia.org/wiki/Dies_irae',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Danse macabre',
      url: 'https://en.wikipedia.org/wiki/Danse_macabre',
      kind: 'wikipedia-en',
    },
  ],
  'node-renaissance-imitative-polyphony': [
    {
      label: 'Magyar Wikipédia · Polifónia',
      url: 'https://hu.wikipedia.org/wiki/Polif%C3%B3nia',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Imitáció (zene)',
      url: 'https://hu.wikipedia.org/wiki/Imit%C3%A1ci%C3%B3_(zene)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Imitation (music)',
      url: 'https://en.wikipedia.org/wiki/Imitation_(music)',
      kind: 'wikipedia-en',
    },
  ],
  'node-renaissance-lute-polyphony': [
    {
      label: 'Magyar Wikipédia · Lant',
      url: 'https://hu.wikipedia.org/wiki/Lant',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Bakfark Bálint',
      url: 'https://hu.wikipedia.org/wiki/Bakfark_B%C3%A1lint',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Lute',
      url: 'https://en.wikipedia.org/wiki/Lute',
      kind: 'wikipedia-en',
    },
  ],
  'node-seconda-pratica-early-opera': [
    {
      label: 'Magyar Wikipédia · Opera (színmű)',
      url: 'https://hu.wikipedia.org/wiki/Opera_(sz%C3%ADnm%C5%B1)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · L’Orfeo',
      url: 'https://hu.wikipedia.org/wiki/L%E2%80%99Orfeo',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Seconda pratica',
      url: 'https://en.wikipedia.org/wiki/Seconda_pratica',
      kind: 'wikipedia-en',
    },
  ],
  'node-orff-elemental-ostinato': [
    {
      label: 'Magyar Wikipédia · Ostinato',
      url: 'https://hu.wikipedia.org/wiki/Ostinato',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Carmina Burana (zenemű)',
      url: 'https://hu.wikipedia.org/wiki/Carmina_Burana_(zenem%C5%B1)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Orff Schulwerk',
      url: 'https://en.wikipedia.org/wiki/Orff_Schulwerk',
      kind: 'wikipedia-en',
    },
  ],
  'node-thematic-transformation': [
    {
      label: 'Magyar Wikipédia · Haláltánc (Liszt)',
      url: 'https://hu.wikipedia.org/wiki/Hal%C3%A1lt%C3%A1nc_(Liszt)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Totentanz (Liszt)',
      url: 'https://en.wikipedia.org/wiki/Totentanz_(Liszt)',
      kind: 'wikipedia-en',
    },
  ],
  'node-concerto-double-exposition-cadenza': [
    {
      label: 'Angol Wikipédia · Cadenza',
      url: 'https://en.wikipedia.org/wiki/Cadenza',
      kind: 'wikipedia-en',
    },
    {
      label: 'Magyar Wikipédia · Szonátaforma',
      url: 'https://hu.wikipedia.org/wiki/Szon%C3%A1taforma',
      kind: 'wikipedia-hu',
    },
  ],
  'node-virtuosity-soloist-individualism': [
    {
      label: 'Angol Wikipédia · Virtuoso',
      url: 'https://en.wikipedia.org/wiki/Virtuoso',
      kind: 'wikipedia-en',
    },
  ],
  'node-program-vs-absolute-music': [
    {
      label: 'Magyar Wikipédia · Programzene',
      url: 'https://hu.wikipedia.org/wiki/Programzene',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Abszolút zene',
      url: 'https://hu.wikipedia.org/wiki/Abszol%C3%BAt_zene',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Program music',
      url: 'https://en.wikipedia.org/wiki/Program_music',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Absolute music',
      url: 'https://en.wikipedia.org/wiki/Absolute_music',
      kind: 'wikipedia-en',
    },
  ],
  'node-film-leitmotif-adaptive-scoring': [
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
      label: 'Angol Wikipédia · Video game music',
      url: 'https://en.wikipedia.org/wiki/Video_game_music',
      kind: 'wikipedia-en',
    },
  ],
  // Wave 44: 4 new concepts
  'node-romantic-lied-durchkomponiert': [
    {
      label: 'Magyar Wikipédia · A rémkirály',
      url: 'https://hu.wikipedia.org/wiki/A_r%C3%A9mkir%C3%A1ly',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Téli utazás (dalciklus)',
      url: 'https://hu.wikipedia.org/wiki/T%C3%A9li_utaz%C3%A1s_(dalciklus)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Lied',
      url: 'https://en.wikipedia.org/wiki/Lied',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Through-composed music',
      url: 'https://en.wikipedia.org/wiki/Through-composed_music',
      kind: 'wikipedia-en',
    },
  ],
  'node-nocturne-rubato-belcanto': [
    {
      label: 'Magyar Wikipédia · Noktürnök, op. 9 (Chopin)',
      url: 'https://hu.wikipedia.org/wiki/Nokt%C3%BCrn%C3%B6k,_op._9_(Chopin)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Nocturne',
      url: 'https://en.wikipedia.org/wiki/Nocturne',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Tempo rubato',
      url: 'https://en.wikipedia.org/wiki/Tempo_rubato',
      kind: 'wikipedia-en',
    },
  ],
  'node-impressionist-timbre-whole-tone': [
    {
      label: 'Magyar Wikipédia · Claude Debussy',
      url: 'https://hu.wikipedia.org/wiki/Claude_Debussy',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · A tenger (Debussy)',
      url: 'https://hu.wikipedia.org/wiki/A_tenger_(Debussy)',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Impressionism in music',
      url: 'https://en.wikipedia.org/wiki/Impressionism_in_music',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Whole-tone scale',
      url: 'https://en.wikipedia.org/wiki/Whole-tone_scale',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Pentatonic scale',
      url: 'https://en.wikipedia.org/wiki/Pentatonic_scale',
      kind: 'wikipedia-en',
    },
  ],
  'node-ambient-soundscape-active-listening': [
    {
      label: 'Magyar Wikipédia · Erik Satie',
      url: 'https://hu.wikipedia.org/wiki/Erik_Satie',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Magyar Wikipédia · Gymnopédies',
      url: 'https://hu.wikipedia.org/wiki/Gymnop%C3%A9dies',
      kind: 'wikipedia-hu',
    },
    {
      label: 'Angol Wikipédia · Ambient music',
      url: 'https://en.wikipedia.org/wiki/Ambient_music',
      kind: 'wikipedia-en',
    },
    {
      label: 'Angol Wikipédia · Acoustic ecology',
      url: 'https://en.wikipedia.org/wiki/Acoustic_ecology',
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
