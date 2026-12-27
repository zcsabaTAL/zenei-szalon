import type {
  KnowledgeEdge,
  KnowledgeNode,
  KnowledgePillar,
  KnowledgePillarId,
  LiteratureCitation,
} from '../types/musicology';

export const KNOWLEDGE_PILLARS: readonly KnowledgePillar[] = [
  {
    id: 'form-architecture',
    order: 1,
    title: 'Formai építészet és dramaturgia',
    subtitle: 'Ostinato, fúga, kettős funkciójú szonáta és hídforma',
    description:
      'Hogyan épül fel több száz ütemnyi zenei idő egyetlen magból: Bach barokk passacagliájától és Beethoven szonátájától Liszt egytételes szonátáján, Brahms szimfonikus chaconne-ján és Mahler ciklikus dramaturgiáján át Bartók tükörszimmetrikus hídformájáig.',
  },
  {
    id: 'harmony-tonality',
    order: 2,
    title: 'Hangrendszer, harmónia és tonalitás',
    subtitle: 'Nápolyi szext, terc-rokonság, fejlesztő variálás és tengelyrendszer',
    description:
      'A harmonikus feszültségteremtés és feloldás nyelve: barokk retorikai akkordmegállások, Beethoven és Brahms terc-láncolatai, Mahler progresszív tonalitása és Bartók poláris tengelyszintézise.',
  },
  {
    id: 'performance-practice',
    order: 3,
    title: 'Előadói gyakorlat és hangszertörténet',
    subtitle: 'Orgonaregisztráció, zongoraiskolák, karmesteri agogika és térszimmetria',
    description:
      'Miért szól alapvetően másként ugyanaz a partitúra különböző kezekben és terekben: historikus orgonák, a weimari Liszt-iskola zongoristái, az Adagietto-tempóvita és a színpadi sztereofónia.',
  },
  {
    id: 'historical-context',
    order: 4,
    title: 'Zenetörténeti műhely és esztétika',
    subtitle: 'Weimar, Bécs, Budapest, Mürzzuschlag, Maiernigg és Bázel',
    description:
      'A harminchat mestermű szellemi háttere, előképei, a Liszt-féle Zeneakadémia öröksége és utóélete az európai zenekultúrában.',
  },
];

export const LITERATURE_CITATIONS: readonly LiteratureCitation[] = [
  {
    id: 'lendvai-1955',
    author: 'Lendvai Ernő',
    year: 1955,
    title:
      'Bartók stílusa. A „Szonáta két zongorára és ütőhangszerekre” és a „Zene húros hangszerekre, ütőkre és celestára” elemzése.',
    publisher: 'Zeneműkiadó',
    city: 'Budapest',
    formattedCitation:
      'Lendvai Ernő (1955): Bartók stílusa. A „Szonáta két zongorára és ütőhangszerekre” és a „Zene húros hangszerekre, ütőkre és celestára” elemzése. Zeneműkiadó, Budapest, 1955.',
    relevanceSummary:
      'A Zene húros hangszerekre, ütőhangszerekre és celestára aranymetszés-arányainak, Fibonacci-képleteinek és poláris tengelyrendszerének klasszikus magyar elemzése.',
    laymanSummary:
      'Ebből a klasszikus magyar könyvből érthető meg igazán, hogyan rejti el Bartók a természetben is látható aranymetszés és fenyőtoboz-arányokat a zene felépítésében.',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-axis-system-chromatic-diatonic',
      'node-double-fugue-permutation',
      'node-fugue-architecture',
      'node-modal-scales-phrygian-acoustic',
      'node-chromaticism-enharmony-tritone',
      'node-octatonic-polytonality',
    ],
  },
  {
    id: 'kroo-1980',
    author: 'Kroó György',
    year: 1980,
    title: 'Bartók-kalauz.',
    publisher: 'Zeneműkiadó',
    city: 'Budapest',
    formattedCitation:
      'Kroó György (1980): Bartók-kalauz. Zeneműkiadó, Budapest, 1980.',
    relevanceSummary:
      'Átfogó dramaturgiai és esztétikai kalauz Bartók szimfonikus és kamarazenei főműveihez, különös tekintettel a tételek közötti ciklikus témaátváltozásra és az Éjszaka zenéje poétikájára.',
    laymanSummary:
      'Olvasmányos, élvezetes magyar nyelvű kalauz, amely lépésről lépésre végigvezet Bartók zenekari műveinek érzelmi és történeti ívén.',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-double-function-sonata',
      'node-axis-system-chromatic-diatonic',
      'node-antiphonal-spatial-orchestra',
      'node-basel-1936-night-music',
      'node-liszt-academy-tradition',
      'node-modal-scales-phrygian-acoustic',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'somfai-1996',
    author: 'Somfai László',
    year: 1996,
    title: 'Béla Bartók: Composition, Concepts, and Autograph Sources.',
    publisher: 'University of California Press',
    city: 'Berkeley',
    formattedCitation:
      'Somfai László (1996): Béla Bartók: Composition, Concepts, and Autograph Sources. University of California Press, Berkeley, 1996.',
    relevanceSummary:
      'Filológiai forrástanulmány Bartók munkamódszeréről, autográf vázlatairól és előadói instrukcióiról, amely árnyalja az elméleti aránymodellek és a gyakorlati zeneszerzői döntések viszonyát.',
    laymanSummary:
      'Betekintést enged Bartók kéziratos vázlatfüzeteibe és műhelytitkaiba: megmutatja, hogyan formálódott a kotta az első ceruzavonásoktól a kész remekműig.',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-antiphonal-spatial-orchestra',
      'node-basel-1936-night-music',
      'node-hemiola-polyrhythm',
      'node-string-techniques',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'rosen-1977',
    author: 'Charles Rosen',
    year: 1977,
    title: 'A klasszikus stílus: Haydn, Mozart, Beethoven.',
    translatorOrEditionNote: 'Fordította Komlós Katalin (Orfeusz Könyvek)',
    publisher: 'Zeneműkiadó',
    city: 'Budapest',
    originalPublicationNote: 'eredeti kiadás: W. W. Norton, 1971',
    formattedCitation:
      'Charles Rosen (1977): A klasszikus stílus: Haydn, Mozart, Beethoven. Fordította Komlós Katalin (Orfeusz Könyvek). Zeneműkiadó, Budapest, 1977 (eredeti kiadás: W. W. Norton, 1971).',
    relevanceSummary:
      'Alapvető elemzés a klasszikus szonátaelv drámai polaritásáról, valamint Beethoven terc-rokonságú hangnemi terveiről és ritmikai aránykiterjesztéséről.',
    laymanSummary:
      'Világhírű, magyarul is olvasható könyv arról, miért hat olyan drámainak és színházszerűnek Haydn, Mozart és Beethoven zenéje.',
    relatedWorkIds: [
      'beethoven-sym7',
      'haydn-sym94',
      'mozart-ave-verum',
      'beethoven-sym5',
      'beethoven-egmont',
      'mozart-eine-kleine',
      'mozart-zauberflote-queen',
      'beethoven-sym9',
    ],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-passacaglia-ostinato',
      'node-third-relations-pedal',
      'node-symphonic-tempo-dramaturgy',
      'node-vienna-1812-apotheosis',
      'node-sonata-form-architecture',
      'node-scherzo-trio-landler',
      'node-hemiola-polyrhythm',
      'node-classical-surprise-variation',
      'node-classical-motet-sotto-voce',
    ],
  },
  {
    id: 'harnoncourt-1989',
    author: 'Nikolaus Harnoncourt',
    year: 1989,
    title: 'A beszédszerű zene. Utak egy új zeneértés felé.',
    translatorOrEditionNote: 'Fordította Péteri Judit',
    publisher: 'Editio Musica Budapest',
    city: 'Budapest',
    originalPublicationNote: 'eredeti kiadás: Residenz Verlag, 1982',
    formattedCitation:
      'Nikolaus Harnoncourt (1989): A beszédszerű zene. Utak egy új zeneértés felé. Fordította Péteri Judit. Editio Musica Budapest, Budapest, 1989 (eredeti kiadás: Residenz Verlag, 1982).',
    relevanceSummary:
      'A barokk és klasszikus zenei retorika, a beszédszerű artikuláció, a hangszertörténet és az élő előadói gesztus alapműve.',
    laymanSummary:
      'A korhű előadásmód egyik legnagyobb úttörője elmagyarázza, hogyan beszélt és szónokolt a régi korok zenéje pusztán hangokkal és hangsúlyokkal.',
    relatedWorkIds: [
      'bach-bwv582',
      'beethoven-sym7',
      'vivaldi-four-seasons',
      'bach-bwv248',
      'corelli-op6-8',
      'bach-bwv988',
      'handel-messiah',
      'handel-messiah-part1',
      'telemann-trumpet-d',
      'telemann-hirten',
      'bach-bwv243',
      'bach-bwv140',
      'handel-water-music',
      'corelli-op6-4',
      'purcell-dido-lament',
    ],
    relatedConceptIds: [
      'node-neapolitan-picardy',
      'node-historic-organ-registration',
      'node-symphonic-tempo-dramaturgy',
      'node-baroque-ritornello-program-music',
      'node-concerto-grosso-pastorale',
      'node-oratorio-parody-chorale',
      'node-goldberg-canon-architecture',
      'node-canon-quodlibet-french-overture',
      'node-baroque-oratorio-chorus-handel',
      'node-messiah-part1-prophecy-pastorale',
      'node-clarino-baroque-trumpet-telemann',
      'node-magnificat-five-voice-polyphony',
      'node-chorale-cantata-wachet-auf',
    ],
  },
  {
    id: 'williams-2003',
    author: 'Peter Williams',
    year: 2003,
    title: 'The Organ Music of J. S. Bach.',
    translatorOrEditionNote: '2., átdolgozott kiadás',
    publisher: 'Cambridge University Press',
    city: 'Cambridge',
    formattedCitation:
      'Peter Williams (2003): The Organ Music of J. S. Bach. 2., átdolgozott kiadás. Cambridge University Press, Cambridge, 2003.',
    relevanceSummary:
      'Mérvadó zenetudományi kézikönyv Bach orgonaműveinek forrásairól, a BWV 582 Raison-kapcsolatáról, variációs csoportosításáról és a Thema fugatum kontrapunktikus szerkezetéről.',
    laymanSummary:
      'Részletes kalauz Bach összes orgonaművéhez: bemutatja a passacaglia francia gyökereit és a húsz variáció egymásra épülő történetét.',
    relatedWorkIds: ['bach-bwv582', 'brahms-sym4'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-double-fugue-permutation',
      'node-neapolitan-picardy',
      'node-symphonic-passacaglia-variation',
      'node-historic-organ-registration',
      'node-raison-weimar-organ',
      'node-fugue-architecture',
      'node-chaconne-vs-passacaglia',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'kovacs-2013',
    author: 'Kovács Sándor',
    year: 2013,
    title: '„...és celestára”.',
    translatorOrEditionNote: 'Magyar Zene, 2013. február',
    publisher: 'Magyar Zenetudományi és Zenekritikai Társaság',
    city: 'Budapest',
    formattedCitation:
      'Kovács Sándor (2013): „...és celestára”. Magyar Zene (Magyar Zenetudományi és Zenekritikai Társaság), 2013. február.',
    relevanceSummary:
      'Forráskritikai elemzés Bartók Sz. 106-os művének kéziratairól és hangszerelési koncepciójáról: bizonyítja, hogy az I. tétel elején még vonósnégyes-apparátusra gondolhatott a szerző, a 35. ütem körül döntött az üstdob beléptetéséről, és a teljes nyitótételt eredetileg celesta nélkül írta meg. A celesta utólagos, a címben is külön kiemelt és harangjátékkal nem helyettesíthető hangszínszerepe fontos filológiai ellenérvet ad Lendvai Ernő aranymetszés- és Fibonacci-elméletével szemben.',
    laymanSummary:
      'Izgalmas zenetudományi nyomozás Bartók kéziratai nyomán: megmutatja, hogy a címben is kiemelt, ezüstösen csengő celesta csak utólag került az első tételbe, ami árnyalja az előre kiszámított matematikai arányokról szóló elméleteket.',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: [
      'node-arch-form-bartok',
      'node-antiphonal-spatial-orchestra',
      'node-basel-1936-night-music',
      'node-string-techniques',
    ],
  },
  {
    id: 'stauffer-2024',
    author: 'George B. Stauffer',
    year: 2024,
    title: 'J. S. Bach: The Organ Works.',
    translatorOrEditionNote:
      'ISBN 9780195108026; szakmai recenzió: David Crean, Notes (Music Library Association), 2025. szeptember',
    publisher: 'Oxford University Press',
    city: 'Oxford / New York',
    formattedCitation:
      'George B. Stauffer (2024): J. S. Bach: The Organ Works. Oxford University Press, Oxford / New York, 2024 (ISBN 9780195108026; szakmai recenzió: David Crean, Notes, Music Library Association, 2025. szeptember).',
    relevanceSummary:
      'Peter Williams (2003) BWV-szám szerinti lexikografikus kézikönyvével szemben kronologikus életrajzi íven (ifjúkor, Arnstadt és Mühlhausen, Weimar, Cöthen, Lipcse) mutatja be Bach orgonaműveit a korabeli hangszerek és regisztrációk tükrében. A BWV 582-t a weimari szabad orgonaművek csúcspontjaként elemzi, spekulatív számmisztika nélkül.',
    laymanSummary:
      'Korszerű, Bach életútját követő könyv arról, milyen valós korabeli templomi orgonákra születtek ezek a művek, és miért a weimari évek csúcsteljesítménye a c-moll passacaglia, minden túlzott számmisztika nélkül.',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-double-fugue-permutation',
      'node-historic-organ-registration',
      'node-raison-weimar-organ',
      'node-fugue-architecture',
      'node-chaconne-vs-passacaglia',
    ],
  },
  {
    id: 'repp-1990',
    author: 'Bruno H. Repp',
    year: 1990,
    title:
      '„Patterns of expressive timing in performances of a Beethoven minuet by nineteen famous pianists”.',
    translatorOrEditionNote:
      'The Journal of the Acoustical Society of America, 1990. augusztus',
    publisher: 'American Institute of Physics',
    city: 'Woodbury, NY',
    formattedCitation:
      'Bruno H. Repp (1990): „Patterns of expressive timing in performances of a Beethoven minuet by nineteen famous pianists”. The Journal of the Acoustical Society of America (American Institute of Physics), 1990. augusztus.',
    relevanceSummary:
      'Tizenkilenc híres Beethoven-előadás oszcillogramos vizsgálata cáfolta a mechanikusan állandó felszíni Beethoven-pulzus feltételezését: az előadók agogikai időkezelése a zenei szerkezetet (frázishatárok nyújtása, harmóniai és dallami feszültségpontok) hangsúlyozza, a képzett hallgatók pedig négy dimenzióban (erő, egyéniség, mélység, tempó) értékelik az interpretációkat.',
    laymanSummary:
      'Pontos hanghullám-mérésekkel mutatja meg, hogy a nagy Beethoven-előadók nem gépies metronómként játszanak, hanem finom időbeli rugalmassággal emelik ki a dallamíveket, a hallgatók pedig erő, egyéniség, mélység és tempó mentén érzékelik a különbségeket.',
    relatedWorkIds: ['beethoven-sym7', 'mahler-sym5'],
    relatedConceptIds: [
      'node-symphonic-tempo-dramaturgy',
      'node-sonata-slow-intro',
      'node-late-romantic-polyphony-adagietto',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'hamburger-1986',
    author: 'Hamburger Klára',
    year: 1986,
    title: 'Liszt kalauz.',
    publisher: 'Zeneműkiadó',
    city: 'Budapest',
    formattedCitation:
      'Hamburger Klára (1986): Liszt kalauz. Zeneműkiadó, Budapest, 1986.',
    relevanceSummary:
      'A magyar Liszt-kutatás alapvető kézikönyve: részletesen elemzi a h-moll zongoraszonáta kettős funkciójú nagyformáját, öt motivikus alapsejtjét, tematikus transzformációs hálóját és esztétikai utóéletét.',
    laymanSummary:
      'Világos, élvezetes magyar nyelvű kalauz Liszt Ferenc életművéhez, amely érthetően mutatja meg a h-moll szonáta rejtett témaátváltozásait és drámai felépítését.',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: [
      'node-double-function-sonata',
      'node-liszt-academy-tradition',
      'node-sonata-form-architecture',
      'node-chromaticism-enharmony-tritone',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'walker-1989',
    author: 'Alan Walker',
    year: 1989,
    title: 'Franz Liszt: The Weimar Years, 1848-1861.',
    translatorOrEditionNote: 'papírkötésű kiadás: Cornell University Press',
    publisher: 'Alfred A. Knopf',
    city: 'New York',
    formattedCitation:
      'Alan Walker (1989): Franz Liszt: The Weimar Years, 1848-1861. Alfred A. Knopf, New York, 1989 (papírkötésű kiadás: Cornell University Press).',
    relevanceSummary:
      'Mérvadó forrás- és műhelymonográfia Liszt weimari éveiről: dokumentálja az 1852-1853-as h-moll szonáta keletkezéstörténetét, autográf kéziratának javításait (beleértve a zárókóda átdolgozását) és a weimari tanítványi kör előadói hagyományát.',
    laymanSummary:
      'Lendületes, dokumentumokban gazdag életrajzi és zenetörténeti könyv Liszt weimari alkotóműhelyéről, ahol a h-moll szonáta megszületett és megújította a romantikus zongorazenét.',
    relatedWorkIds: ['liszt-sonata-bminor', 'liszt-totentanz'],
    relatedConceptIds: [
      'node-double-function-sonata',
      'node-thematic-transformation',
      'node-liszt-academy-tradition',
      'node-fugue-architecture',
      'node-rubato-agogics',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'frisch-2003',
    author: 'Walter Frisch',
    year: 2003,
    title: 'Brahms: The Four Symphonies.',
    publisher: 'Yale University Press',
    city: 'New Haven',
    originalPublicationNote: 'eredeti kiadás: Schirmer Books, 1996',
    formattedCitation:
      'Walter Frisch (2003): Brahms: The Four Symphonies. Yale University Press, New Haven, 2003 (eredeti kiadás: Schirmer Books, 1996).',
    relevanceSummary:
      'A Brahms-szimfóniák modern standard elemzése: pontosan tárja fel a IV. (e-moll) szimfónia terc-láncos fejlesztő variálását, a II. tétel fríg modalitását és a záró passacaglia Bach BWV 150-es kantátájához fűződő szerkezeti viszonyát.',
    laymanSummary:
      'Szakszerű, mégis jól követhető útmutató Brahms négy szimfóniájához, amely megmutatja, hogyan köt össze a IV. szimfónia modern romantikus érzelmeket Bach barokk variációs rendjével.',
    relatedWorkIds: ['brahms-sym4', 'brahms-hungarian-dances'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-passacaglia-ostinato',
      'node-third-relations-pedal',
      'node-sonata-form-architecture',
      'node-chaconne-vs-passacaglia',
      'node-scherzo-trio-landler',
      'node-modal-scales-phrygian-acoustic',
      'node-hemiola-polyrhythm',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'adorno-1960',
    author: 'Theodor W. Adorno',
    year: 1960,
    title: 'Mahler. Eine musikalische Physiognomik.',
    publisher: 'Suhrkamp Verlag',
    city: 'Frankfurt am Main',
    formattedCitation:
      'Theodor W. Adorno (1960): Mahler. Eine musikalische Physiognomik. Suhrkamp Verlag, Frankfurt am Main, 1960.',
    relevanceSummary:
      'A huszadik századi Mahler-értelmezés meghatározó filozófiai és formatani esszékötete: fogalmi keretet ad a mahleri áttörés (Durchbruch, például az V. szimfónia II. tételének korálja), a szimfonikus regényforma és a lineáris polifónia megértéséhez.',
    laymanSummary:
      'Klasszikus zeneesztétikai mű arról, miért hatnak Mahler szimfóniái nagy regényekként, ahol a fennkölt korálok, a hétköznapi táncok és a mély emberi fájdalom egyetlen drámai történetben találkoznak.',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [
      'node-late-romantic-polyphony-adagietto',
      'node-symphonic-tempo-dramaturgy',
      'node-scherzo-trio-landler',
      'node-chromaticism-enharmony-tritone',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'merrick-2011',
    author: 'Paul Merrick',
    year: 2011,
    title: '„Liszt ‚kereszt’-motívuma és a h-moll szonáta”.',
    translatorOrEditionNote: 'Magyar Zene, 2011. február',
    publisher: 'Magyar Zenetudományi és Zenekritikai Társaság',
    city: 'Budapest',
    formattedCitation:
      'Paul Merrick (2011): „Liszt ‚kereszt’-motívuma és a h-moll szonáta”. Magyar Zene (Magyar Zenetudományi és Zenekritikai Társaság), 2011. február.',
    relevanceSummary:
      'Liszt h-moll szonátájának poétikai-szimbolikus rétegét és a zeneszerző életművén átívelő „kereszt”-motívum dramaturgiai szerepét vizsgálja a magyar zenetudományi diskurzusban, rámutatva a szonáta motivikus szerkezete és szellemi szimbolikája közötti belső összefüggésre.',
    laymanSummary:
      'Megmutatja, hogyan rejlik Liszt h-moll szonátájának szikrázó zongorazenéje mögött egy mély, jelképes szál: a zeneszerző több alkotásában is felbukkanó „kereszt”-motívum, amely lelki értelmet ad a mű drámai fordulatainak.',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: [
      'node-double-function-sonata',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'loges-2012',
    author: 'Natasha Loges',
    year: 2012,
    title:
      '„How to Make a ‚Volkslied’: Early Models in the Songs of Johannes Brahms”.',
    translatorOrEditionNote:
      'Music & Letters, 93. évf., 3. sz. (2012. augusztus), 316-349. o.',
    publisher: 'Oxford University Press',
    city: 'Oxford',
    formattedCitation:
      'Natasha Loges (2012): „How to Make a ‚Volkslied’: Early Models in the Songs of Johannes Brahms”. Music & Letters, 93. évf., 3. sz. (2012. augusztus), 316-349. o., Oxford University Press.',
    relevanceSummary:
      'Feltárja Brahms mély vonzódását az 1700 előtti régi zenéhez, az egyházi énekekhez (Kirchenlieder) és a moll-modális hangnemekhez, megmutatva, hogyan vált az archaikus modalitás és a történeti forrásanyag Brahms egyéni alkotói nyelvének szerves részévé, amely a IV. szimfónia II. tételének e-fríg nyitányában és a bachi passacaglia-fináléban is tovább él.',
    laymanSummary:
      'Rávilágít arra, mennyire szerette Brahms az 1700 előtti régi zenét és az ódon egyházi énekeket, és hogyan olvasztotta be ezek archaikus skáláit saját romantikus világába, többek között a IV. szimfónia második tételének kürtnyitányába.',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-modal-scales-phrygian-acoustic',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'zychowicz-2011',
    author: 'James L. Zychowicz',
    year: 2011,
    title:
      "„Gustav Mahler's Second Century: Achievements in Scholarship and Challenges for Research”.",
    translatorOrEditionNote:
      'Notes, 67. évf., 3. sz. (2011. március), 457-482. o.',
    publisher: 'Music Library Association',
    city: 'Middleton, WI',
    formattedCitation:
      "James L. Zychowicz (2011): „Gustav Mahler's Second Century: Achievements in Scholarship and Challenges for Research”. Notes (Music Library Association), 67. évf., 3. sz. (2011. március), 457-482. o.",
    relevanceSummary:
      'Áttekinti a modern Mahler-kutatást, a Gesamtausgabe kottakiadási kérdéseit, valamint Mahler élő előadói hagyományát Bruno Waltertől Leonard Bernsteinig, kiemelve a kottában nem teljesen rögzíthető előadói rétegeket (az 1920-as évektől elterjedő állandó vonós vibrato és a kifejező portamento aránya) és a másodlagos paraméterek (dinamika, artikuláció, hangszín) szerkezetalkotó erejét.',
    laymanSummary:
      'Érthetően foglalja össze, hogyan formálódott Mahler zenéjének előadása az elmúlt száz évben, és miért döntenek a kottán túlmutató apró részletek, mint a vonósok vibratója, a hangok közötti finom csúsztatás (portamento) vagy a dinamikai és hangszínárnyalatok.',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [
      'node-late-romantic-polyphony-adagietto',
      'node-rubato-agogics',
      'node-string-techniques',
    ],
  },
  {
    id: 'budden-2002',
    author: 'Julian Budden',
    year: 2002,
    title: 'Puccini: His Life and Works.',
    publisher: 'Oxford University Press',
    city: 'Oxford / New York',
    formattedCitation:
      'Julian Budden (2002): Puccini: His Life and Works. Oxford University Press, Oxford / New York, 2002.',
    relevanceSummary:
      'A modern Puccini-kutatás mértékadó monográfiája, amely a Tosca színpadi dramaturgiáját, a verista lélektani realizmust és az „E lucevan le stelle” zenekari-énekesi szerepcseréjét is részletesen vizsgálja.',
    laymanSummary:
      'Átfogó, élvezetes monográfia Puccini életéről és operáiról, amely megmutatja, hogyan építette fel a zeneszerző a Tosca felejthetetlen színpadi feszültségét.',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy', 'node-rubato-agogics'],
  },
  {
    id: 'talbot-2000',
    author: 'Michael Talbot',
    year: 2000,
    title: 'Vivaldi.',
    translatorOrEditionNote: 'The Master Musicians sorozat (átdolgozott kiadás)',
    publisher: 'Oxford University Press',
    city: 'Oxford',
    originalPublicationNote: 'eredeti kiadás: J. M. Dent, London, 1978',
    formattedCitation:
      'Michael Talbot (2000): Vivaldi (The Master Musicians). Oxford University Press, Oxford, 2000 (eredeti kiadás: J. M. Dent, London, 1978).',
    relevanceSummary:
      'A velencei barokk versenymű-irodalom legfontosabb kézikönyve: elemzi Vivaldi ritornell-technikáját, az Ospedale della Pietà gyakorlatát és A négy évszak szonettes programzenéjét.',
    laymanSummary:
      'A legismertebb Vivaldi-kutató érthető összefoglalója a „Vörös Pap” életéről, velencei világáról és A négy évszak zenei képeiről.',
    relatedWorkIds: ['vivaldi-four-seasons', 'richter-recomposed'],
    relatedConceptIds: [
      'node-baroque-ritornello-program-music',
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
      'node-postminimalism-recomposition',
    ],
  },
  {
    id: 'landon-1976',
    author: 'H. C. Robbins Landon',
    year: 1976,
    title: 'Haydn: Chronicle and Works (Vol. III: Haydn in England, 1791-1795).',
    publisher: 'Thames and Hudson',
    city: 'London',
    formattedCitation:
      'H. C. Robbins Landon (1976): Haydn: Chronicle and Works, Vol. III: Haydn in England, 1791-1795. Thames and Hudson, London, 1976.',
    relevanceSummary:
      'Monumentális dokumentum- és elemzésgyűjtemény Haydn londoni korszakáról, a Salomon-hangversenyekről és a 94. „Üstdob-szimfónia” keletkezéséről, fogadtatásáról és variációs művészetéről.',
    laymanSummary:
      'Korabeli levelek és koncertbeszámolók alapján meséli el Haydn diadalmas londoni éveit és az „Üstdob-szimfónia” 1792-es bemutatójának történetét.',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: [
      'node-classical-surprise-variation',
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'allsop-1999',
    author: 'Peter Allsop',
    year: 1999,
    title: 'Arcangelo Corelli: New Orpheus of Our Times.',
    publisher: 'Oxford University Press',
    city: 'Oxford',
    formattedCitation:
      'Peter Allsop (1999): Arcangelo Corelli: New Orpheus of Our Times. Oxford University Press, Oxford, 1999.',
    relevanceSummary:
      'Alapvető forráskritikai és stílustörténeti monográfia Corelli római működéséről, hegedűiskolájáról és az op. 6-os concerto grosso kötet, köztük a Karácsonyi concerto formai arányairól.',
    laymanSummary:
      'Megismertet Corelli római palotakoncertjeinek világával és azzal, miért vált a Karácsonyi concerto a barokk vonószene örök mintaképévé.',
    relatedWorkIds: ['corelli-op6-8', 'corelli-op6-4'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
    ],
  },
  {
    id: 'wolff-2000',
    author: 'Christoph Wolff',
    year: 2000,
    title: 'Johann Sebastian Bach: The Learned Musician.',
    publisher: 'W. W. Norton & Company',
    city: 'New York / London',
    formattedCitation:
      'Christoph Wolff (2000): Johann Sebastian Bach: The Learned Musician. W. W. Norton & Company, New York / London, 2000.',
    relevanceSummary:
      'A modern Bach-biográfia alapköve, amely a lipcsei Tamás-kántorság liturgiatörténeti hátterét, a Karácsonyi oratórium paródiaeljárását és a kórusszerkesztés teológiai-formai egységét tárja fel.',
    laymanSummary:
      'Lebilincselő életrajz, amelyből kiderül, hogyan dolgozott Bach Lipcsében a Karácsonyi oratóriumon, és hogyan alakította át saját korábbi dallamait ünnepi egyházi remekművekké.',
    relatedWorkIds: ['bach-bwv248', 'bach-bwv988', 'bach-bwv243', 'bach-bwv140'],
    relatedConceptIds: [
      'node-oratorio-parody-chorale',
      'node-baroque-ritornello-program-music',
      'node-fugue-architecture',
      'node-goldberg-canon-architecture',
      'node-canon-quodlibet-french-overture',
      'node-magnificat-five-voice-polyphony',
      'node-chorale-cantata-wachet-auf',
    ],
  },
  {
    id: 'dubrovay-mma-wiki',
    author: 'Magyar Művészeti Akadémia / Magyar Wikipédia szerkesztőközösség',
    year: 2021,
    title:
      'Dubrovay László: kortárs magyar zeneszerzői portré és műjegyzéki háttér.',
    publisher: 'Magyar Művészeti Akadémia / Wikipédia (CC BY-SA 4.0)',
    city: 'Budapest',
    formattedCitation:
      'Magyar Művészeti Akadémia / Magyar Wikipédia (2021): Dubrovay László alkotói portré és műjegyzéki háttér (Budapest, CC BY-SA 4.0).',
    relevanceSummary:
      'Összefoglalja Dubrovay László budapesti (Szabó Ferenc) és kölni (Karlheinz Stockhausen) tanulmányait, felhangalapú akusztikai műhelyét, valamint a magyar Zeneakadémia parafrázis-hagyományához kapcsolódó zongoraműveit.',
    laymanSummary:
      'Magyar nyelvű életrajzi és műjegyzéki áttekintés az élő, Kossuth-díjas zeneszerző pályájáról és kortárs zongoraműveinek hátteréről.',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-double-function-sonata',
    ],
  },
  {
    id: 'solymosi-tari-2015',
    author: 'Solymosi Tari Emőke',
    year: 2015,
    title: '„László Dubrovay : un novateur traditionaliste”.',
    translatorOrEditionNote: 'Dissonance / Dissonanz, 2015. március',
    publisher: 'ASM / STV (Association suisse des musiciens)',
    city: 'Zürich',
    formattedCitation:
      'Solymosi Tari Emőke (2015): „László Dubrovay : un novateur traditionaliste”. Dissonance / Dissonanz (ASM / STV, Zürich), 2015. március.',
    relevanceSummary:
      'Dubrovay Lászlót „hagyományőrző újítóként” („un novateur traditionaliste”) rajzolja meg: megmutatja, hogyan szintetizálja érett zeneszerzői stílusa a klasszikus és magyar szerkezeti fegyelmet, valamint a hagyományos műfajokat az akusztikai felhangkutatással és a modern kompozíciós újításokkal.',
    laymanSummary:
      'Solymosi Tari Emőke portréja érthetően magyarázza meg, miért nevezhető Dubrovay László „hagyományőrző újítónak”: zenéjében a klasszikus magyar mesterek formafegyelme és hagyományos műfajai találkoznak a modern akusztikai hangkísérletekkel.',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-double-function-sonata',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'smith-2016',
    author: 'Oliver Smith',
    year: 2016,
    title:
      "„Arcangelo Corelli: Concerto 1 & XII Concertos Transpos'd for Flutes (Walsh and Hare c. 1725), Ed. Andrew Robinson”.",
    translatorOrEditionNote: 'The Recorder Magazine, 2016. tavasz, 17. o.',
    publisher: 'Ruxbury Publications',
    city: 'Hebden Bridge',
    formattedCitation:
      "Oliver Smith (2016): „Arcangelo Corelli: Concerto 1 & XII Concertos Transpos'd for Flutes (Walsh and Hare c. 1725), Ed. Andrew Robinson”. The Recorder Magazine (Ruxbury Publications, Hebden Bridge), 2016. tavasz, 17. o.",
    relevanceSummary:
      "Dokumentálja Corelli hatalmas 18. századi londoni fogadtatását: John Walsh és Joseph Hare londoni kiadók 1725 körül furulyára átírt kiadásban (XII Concertos Transpos'd for Flutes) jelentették meg az op. 6-os kötetet, köztük a Karácsonyi concerto (op. 6 Nr. 8) híres Pastoraléját, közvetlenül az angol otthoni muzsikálás világába emelve a római concerto grossót.",
    laymanSummary:
      'Megmutatja, mekkora kedvenc volt Corelli a 18. századi Londonban: 1725 körül Walsh és Hare kiadók furulyaátiratban is kiadták az op. 6-os sorozatot, így a híres Karácsonyi Pastorale hamar az angol nappalik kedvelt muzsikája lett.',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  {
    id: 'van-boer-2017',
    author: 'Bertil van Boer',
    year: 2017,
    title:
      '„Corelli: Concerti grossi, Op. 6 (Christmas Concerto); Bach; Telemann [Höör Barock / Dan Laurin, BIS 2235]”.',
    translatorOrEditionNote: 'Fanfare, 2017. július-augusztus, 236-237. o.',
    publisher: 'Fanfare, Inc.',
    city: 'Tenafly, NJ',
    formattedCitation:
      'Bertil van Boer (2017): „Corelli: Concerti grossi, Op. 6 (Christmas Concerto); Bach; Telemann [Höör Barock / Dan Laurin, BIS 2235]”. Fanfare (Fanfare, Inc., Tenafly, NJ), 2017. július-augusztus, 236-237. o.',
    relevanceSummary:
      'Szembeállítja Corelli 1714-es amszterdami kiadásának tisztán vonós concerto grosso hangszerelését (két hegedű és cselló concertino, vonós ripieno és basso continuo, fafúvósok, rézfúvósok vagy hárfa nélkül a Pastoraléban) a fúvósszínekkel bővítő későbbi zenekari és historikus átiratokkal, rávilágítva az op. 6 Nr. 8 eredeti vonós áttetszőségére.',
    laymanSummary:
      'Segít meghallani, milyen különleges Corelli 1714-es Karácsonyi concertójának (op. 6 Nr. 8) eredeti hangzása: a mester fúvósok és hárfa nélkül, tisztán vonósokra és continuóra írta a Pastoralét, amelyhez csak későbbi átdolgozások adtak fúvósszíneket.',
    relatedWorkIds: ['corelli-op6-8'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
    ],
  },
  {
    id: 'hodgson-2020',
    author: 'Anthony Hodgson',
    year: 2020,
    title: '„Franz Josef Haydn: 25 Symphonies [BBC Broadcasts 1952-1960]”.',
    translatorOrEditionNote:
      'Musical Opinion Quarterly, 2020. október-december, 42-45. o.',
    publisher: 'Musical Opinion',
    city: 'London',
    formattedCitation:
      'Anthony Hodgson (2020): „Franz Josef Haydn: 25 Symphonies [BBC Broadcasts 1952-1960]”. Musical Opinion Quarterly (Musical Opinion, London), 2020. október-december, 42-45. o.',
    relevanceSummary:
      'Végigköveti a 20. század közepi kottakritikai áttörést a romlott 19. századi zenekari szólamoktól a hiteles Haydn-partitúrákig (Helmut Schulz előmunkálatai és H. C. Robbins Landon 12 kötetes Philharmonia / Universal Edition összkiadása), és idézi Eugen Jochum meglátását a 94. „Üstdob-szimfóniáról”: a IV. fináléban a halk dobpergés után felcsattanó, heves üstdobszóló Jochum szerint „az igazi meglepetés a Meglepetés-szimfóniában”, amelyhez a régi kották hiányzó dinamikai jelzése helyett intenzív üstdob-crescendóval adta vissza Haydn drámai szándékát.',
    laymanSummary:
      'Izgalmas karmesteri műhelytitkot oszt meg a 94. „Üstdob-szimfóniáról”: Eugen Jochum szerint az igazi meglepetés nem is csak a híres II. tételben, hanem a IV. finálé hirtelen kirobbanó üstdobszólójában rejtőzik, és bemutatja azt is, hogyan állították helyre a 20. századi kutatók Haydn eredeti partitúráit.',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: [
      'node-classical-surprise-variation',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'friedman-2025',
    author: 'Jacob Friedman',
    year: 2025,
    title:
      '„Simon P. Keefe: Haydn and Mozart in the Long Nineteenth Century: Parallel and Intersecting Patterns of Reception [recenzió]”.',
    translatorOrEditionNote:
      'Music & Letters, 106. évf., 2. sz., 2025, 336-338. o. (recenzált kötet: Cambridge University Press, 2023)',
    publisher: 'Oxford University Press',
    city: 'Oxford',
    formattedCitation:
      'Jacob Friedman (2025): „Simon P. Keefe: Haydn and Mozart in the Long Nineteenth Century: Parallel and Intersecting Patterns of Reception [recenzió]”. Music & Letters, 106. évf., 2. sz., 2025, 336-338. o., Oxford University Press (recenzált kötet: Cambridge University Press, 2023).',
    relevanceSummary:
      'Simon P. Keefe 2023-as cambridge-i monográfiáját méltatva megcáfolja Haydn 19. századi „elhalványulásának” vagy „feledésbe merülésének” régi mítoszát: amellett érvel, hogy a Haydn-befogadás történetét a hosszú 19. században nem megkésett „újjáéledések” (revivals), hanem a Mozart-recepcióval párhuzamosan és azzal összefonódva zajló, folyamatos „megújulások” (renewals) jellemezték.',
    laymanSummary:
      'Eloszlat egy régi zenetörténeti tévhitet: Haydn zenéje valójában sosem tűnt el a 19. században, hanem Mozart műveivel párhuzamosan újra és újra friss „megújulásokon” keresztül maradt élő a hangversenytermekben.',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: [
      'node-classical-surprise-variation',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'proksch-2009',
    author: 'Bryan Proksch',
    year: 2009,
    title: "„Vincent d'Indy as Harbinger of the Haydn Revival”.",
    translatorOrEditionNote:
      'Journal of Musicological Research, 28. évf., 2-3. sz., 2009, 162-188. o.',
    publisher: 'Taylor & Francis / Routledge',
    city: 'London / Philadelphia',
    formattedCitation:
      "Bryan Proksch (2009): „Vincent d'Indy as Harbinger of the Haydn Revival”. Journal of Musicological Research, 28. évf., 2-3. sz., 2009, 162-188. o., Taylor & Francis / Routledge.",
    relevanceSummary:
      "Alapvető recepciótörténeti tanulmány arról, hogyan lépett fel Vincent d'Indy (Cours de composition musicale, 1909, valamint az 1909-es bécsi Haydn-centenárium) már évtizedekkel az 1930-as évek német Haydn-reneszánsza előtt a leereszkedő 19. századi „Papa Haydn” és „gyermeki derű” kliséje ellen, tiltakozott a torzító 19. századi kiadói húzások ellen (például a 45. szimfóniából kihúzott 37 ütem miatt), és „valódi átalakulásként” ünnepelte a londoni („angol”) szimfóniák monotematikus szonátaszerkesztését, szerves lassú bevezetéseit, táguló hangszerelését és a kódák előtti hirtelen, csintalan megszakításait. Rámutat arra is, hogy Arnold Schönberg tervezett hangszereléstankönyve példáinak 12%-át Haydntól vette, és aszimmetrikus frázisszerkesztése révén közvetlenül Beethoven szimfonikus építészetéhez kötötte.",
    laymanSummary:
      "Bemutatja, hogyan cáfolta meg Vincent d'Indy már 1909-ben a kedélyes „Papa Haydn” leegyszerűsítő képét: megmutatta, milyen merész, csintalan meglepetésekkel és modern szerkesztéssel újították meg Haydn londoni szimfóniái a szimfonikus zenét, egészen Beethovenig és Arnold Schönbergig hatva.",
    relatedWorkIds: ['haydn-sym94', 'beethoven-sym7'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-classical-surprise-variation',
      'node-sonata-slow-intro',
    ],
  },
  {
    id: 'taruskin-1996',
    author: 'Richard Taruskin',
    year: 1996,
    title:
      'Stravinsky and the Russian Traditions: A Biography of the Works through Mavra.',
    publisher: 'University of California Press',
    city: 'Berkeley',
    formattedCitation:
      'Richard Taruskin (1996): Stravinsky and the Russian Traditions: A Biography of the Works through Mavra. University of California Press, Berkeley, 1996.',
    relevanceSummary:
      'Monumentális kétkötetes forrásmonográfia, amely azonosítja a Tavaszi áldozat litván és orosz népzenei forrásait (köztük a nyitó fagottszóló Juszkiewicz-dallamát), valamint feltárja Sztravinszkij oktatonikus-politonális technikájának és blokkformálásának orosz gyökereit.',
    laymanSummary:
      'Izgalmas zenetörténeti nyomozás, amelyből kiderül, hogyan nőtt ki a Tavaszi áldozat forradalmi, modern hangzása az ősi orosz és litván népdalokból, valamint Rimszkij-Korszakov hangszerelő iskolájából.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
      'node-chromaticism-enharmony-tritone',
      'node-octatonic-polytonality',
    ],
  },
  {
    id: 'hill-2000',
    author: 'Peter Hill',
    year: 2000,
    title: 'Stravinsky: The Rite of Spring.',
    translatorOrEditionNote: 'Cambridge Music Handbooks',
    publisher: 'Cambridge University Press',
    city: 'Cambridge',
    formattedCitation:
      'Peter Hill (2000): Stravinsky: The Rite of Spring (Cambridge Music Handbooks). Cambridge University Press, Cambridge, 2000.',
    relevanceSummary:
      'Tömör, mégis mélyreható kézikönyv a Tavaszi áldozat vázlatairól, az 1913-as párizsi bemutató botrányáról, a Sacre-akkord és a Danse sacrale metrikus építészetéről, valamint a karmesteri előadástörténetről (Bernsteintől Sztravinszkij saját felvételeiig).',
    laymanSummary:
      'Jól követhető kalauz a Tavaszi áldozat világához: elmeséli az 1913-as párizsi ősbemutató botrányát, és megmutatja, hogyan tartják össze a nagy karmesterek a finálé szélsebesen változó ritmusait.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-symphonic-tempo-dramaturgy',
      'node-hemiola-polyrhythm',
      'node-octatonic-polytonality',
    ],
  },
  {
    id: 'russ-1992',
    author: 'Michael Russ',
    year: 1992,
    title: 'Musorgsky: Pictures at an Exhibition.',
    translatorOrEditionNote: 'Cambridge Music Handbooks',
    publisher: 'Cambridge University Press',
    city: 'Cambridge',
    formattedCitation:
      'Michael Russ (1992): Musorgsky: Pictures at an Exhibition (Cambridge Music Handbooks). Cambridge University Press, Cambridge, 1992.',
    relevanceSummary:
      'Mérvadó elemzés Viktor Hartmann képeiről, Muszorgszkij 1874-es zongoraciklusának Promenád-dramaturgiájáról és orosz modalitásáról, valamint részletes összehasonlítás a zenekari hangszerelésekről, kiemelve Maurice Ravel 1922-es partitúrájának mesteri színpalettáját.',
    laymanSummary:
      'Megismertet Viktor Hartmann valódi festményeivel és építészeti terveivel, és érthetően mutatja be, hogyan varázsolta Maurice Ravel zseniális zenekari színekkel világsikerré Muszorgszkij zongoraciklusát.',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-symphonic-tempo-dramaturgy',
      'node-modal-scales-phrygian-acoustic',
      'node-octatonic-polytonality',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'williams-2001',
    author: 'Peter Williams',
    year: 2001,
    title: 'Bach: The Goldberg Variations.',
    translatorOrEditionNote: 'Cambridge Music Handbooks',
    publisher: 'Cambridge University Press',
    city: 'Cambridge',
    formattedCitation:
      'Peter Williams (2001): Bach: The Goldberg Variations (Cambridge Music Handbooks). Cambridge University Press, Cambridge, 2001.',
    relevanceSummary:
      'Alapvető monográfia a BWV 988 1741-es kiadásáról, a 32 ütemes basszusváz harmóniai logikájáról, a prímről nónáig növekvő kilenc kánon építészetéről, a három g-moll csomópontról és a Quodlibet népdalforrásairól.',
    laymanSummary:
      'Felfedi a Goldberg-variációk mögött rejlő elképesztő belső rendet: megmutatja, hogyan épül fel a 30 variáció hármas csoportokra és egyre táguló kánonokra, és honnan ered az álmatlanságról szóló legenda.',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: [
      'node-goldberg-canon-architecture',
      'node-chaconne-vs-passacaglia',
      'node-fugue-architecture',
      'node-canon-quodlibet-french-overture',
    ],
  },
  {
    id: 'mcadams-2022',
    author: 'Stephen McAdams, Meghan Goodchild és Kit Soden',
    year: 2022,
    title:
      '„A Taxonomy of Orchestral Grouping Effects Derived from Principles of Auditory Perception”.',
    translatorOrEditionNote:
      'Music Theory Online, 28. évf., 3. sz., 2022. szeptember',
    publisher: 'Society for Music Theory',
    city: 'Bloomington, IN',
    formattedCitation:
      'Stephen McAdams, Meghan Goodchild és Kit Soden (2022): „A Taxonomy of Orchestral Grouping Effects Derived from Principles of Auditory Perception”. Music Theory Online, 28. évf., 3. sz., 2022. szeptember, Society for Music Theory, Bloomington, IN.',
    relevanceSummary:
      'Albert Bregman halláspszichológiai jelenetelemzésére építve megalkotja a zenekari csoportosítási hatások taxonómiáját (TOGE): egyidejű csoportosítás (hangszín-összeolvadás / blend: erősítés, új szín keletkezése, heterogenitás), szekvenciális csoportosítás (szólam-integráció, felszíni textúrák, szólam-elkülönülés és zenekari rétegződés előtérre, középtérre és háttérre), valamint szegmentális csoportosítás (hangszínváltások, visszhangok, antifonális kontrasztok és formai szakaszhatárok). Konkrét példákon elemzi Maurice Ravel 1922-es Egy kiállítás képei hangszerelésének stabil szólam-integrációját (ahol a fafúvósok tökéletes indítási szinkronnal és párhuzamos szólamvezetéssel erősítik a vonósokat egyetlen folyamatos zenei szálba), a Boléro felhangsoros „orgonaregiszter” összeolvadását, Sztravinszkij átalakuló szólam-elkülönülését, Mahler háromrétegű szimfonikus rétegződését és Haydn londoni szimfóniáinak szakaszhatár-kontrasztjait.',
    laymanSummary:
      'Izgalmas, nyílt hozzáférésű kutatás arról, hogyan rendezi össze a fülünk a nagyzenekar hangjait: megmutatja, miért hallunk Ravel Egy kiállítás képei hangszerelésében vagy a Boléróban több hangszert egyetlen varázslatos új színként összeolvadni, és hogyan választja szét a hallásunk Mahler, Sztravinszkij vagy Haydn zenéjében az előtérben éneklő dallamot a kísérő háttértől.',
    relatedWorkIds: [
      'mussorgsky-pictures',
      'stravinsky-sacre',
      'haydn-sym94',
      'mahler-sym5',
      'ravel-bolero',
      'prokofiev-romeo-juliet',
      'strauss-zarathustra',
    ],
    relatedConceptIds: [
      'node-timbral-blend-stratification',
      'node-orchestration-promenade-pictures',
      'node-symphonic-tempo-dramaturgy',
      'node-bolero-ostinato-crescendo',
    ],
  },
  {
    id: 'weir-2013',
    author: 'Lucy Weir',
    year: 2013,
    title:
      "„Primitive Rituals, Contemporary Aftershocks: Evocations of the Orientalist 'Other' in four productions of Le Sacre du printemps”.",
    translatorOrEditionNote: 'Avant, 2013. október',
    publisher: 'Centre for Philosophical Research',
    city: 'Toruń',
    formattedCitation:
      "Lucy Weir (2013): „Primitive Rituals, Contemporary Aftershocks: Evocations of the Orientalist 'Other' in four productions of Le Sacre du printemps”. Avant (Centre for Philosophical Research, Toruń), 2013. október.",
    relevanceSummary:
      'A Tavaszi áldozat négy korszakos színpadi feldolgozását veti össze, feltárva, hogyan formálta Sztravinszkij zenéje és Nyikolaj Rerih rituális primitivizmusa a modern táncművészet, a színházi sokkhatás és a kulturális értelmezés egy teljes évszázadát.',
    laymanSummary:
      'Négy híres színpadi rendezésen át meséli el, miért maradt a Tavaszi áldozat pogány tavaszi rituáléja több mint száz év után is a modern tánc és színház egyik legmegrázóbb erőpróbája.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'jarvinen-2013',
    author: 'Hanna Järvinen',
    year: 2013,
    title:
      '„"They Never Dance": The Choreography of Le Sacre du Printemps, 1913”.',
    translatorOrEditionNote: 'Avant, 2013. október',
    publisher: 'Centre for Philosophical Research',
    city: 'Toruń',
    formattedCitation:
      'Hanna Järvinen (2013): „"They Never Dance": The Choreography of Le Sacre du Printemps, 1913”. Avant (Centre for Philosophical Research, Toruń), 2013. október.',
    relevanceSummary:
      'Történeti forrásokból rekonstruálja Vaszlav Nizsinszkij forradalmi 1913-as koreográfiáját (befelé fordított lábfejek, súlyos, földhöz ragadt topogás, a klasszikus balett kecsességének tudatos elutasítása), és megmagyarázza, miért robbantotta ki a párizsi bemutató heves nézőtéri botrányát a tánc és Sztravinszkij kíméletlen partitúrájának ütközése.',
    laymanSummary:
      'Elárulja az 1913-as párizsi botrány igazi kulcsát: a közönséget nemcsak Sztravinszkij vad ritmusai, hanem Vaszlav Nizsinszkij koreográfiája is sokkolta, ahol a táncosok kecses balettugrások helyett befelé fordított lábbal, súlyosan topogva adták elő a pogány szertartást.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'kennedy-1964',
    author: 'Michael Kennedy',
    year: 1964,
    title: 'The Works of Ralph Vaughan Williams.',
    publisher: 'Oxford University Press',
    city: 'London',
    formattedCitation:
      'Michael Kennedy (1964): The Works of Ralph Vaughan Williams. Oxford University Press, London, 1964.',
    relevanceSummary:
      'Alapvető, hiteles monográfia és műelemzés Ralph Vaughan Williams életművéről, amely feltárja az angol népdalgyűjtés pentaton-modális hatását, George Meredith versének szerepét és A felröppenő pacsirta (The Lark Ascending) 1914 és 1920 közötti keletkezéstörténetét.',
    laymanSummary:
      'A legfontosabb angol kézikönyv Vaughan Williams zenéjéről: bemutatja, hogyan született meg A felröppenő pacsirta egy vers és az angol vidéki népdalok ihletéséből.',
    relatedWorkIds: ['vaughan-williams-lark'],
    relatedConceptIds: [
      'node-english-pastoral-modality',
      'node-ethnomusicology-folk-research',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'einstein-1945',
    author: 'Alfred Einstein',
    year: 1945,
    title: 'Mozart: His Character, His Work.',
    translatorOrEditionNote: 'Magyar kiadás: Mozart (Zeneműkiadó, Budapest)',
    publisher: 'Oxford University Press',
    city: 'New York',
    formattedCitation:
      'Alfred Einstein (1945): Mozart: His Character, His Work. Oxford University Press, New York, 1945 (magyar kiadás: Mozart, Zeneműkiadó, Budapest).',
    relevanceSummary:
      'A klasszikus Mozart-kutatás mérföldköve, amely Mozart utolsó évének egyházzenei letisztulását, köztük a badeni Ave verum corpus, K. 618 46 ütemének sotto voce harmóniai tökéletességét és kromatikus-enharmonikus modulációját elemzi.',
    laymanSummary:
      'Magyarul is klasszikus, élvezetes Mozart-monográfia, amely megmutatja, miért számít az alig háromperces Ave verum corpus a zeneszerző egyik legmélyebb és legtisztább remekművének.',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: [
      'node-classical-motet-sotto-voce',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'fink-2005',
    author: 'Robert Fink',
    year: 2005,
    title: 'Repeating Ourselves: American Minimal Music as Cultural Practice.',
    publisher: 'University of California Press',
    city: 'Berkeley',
    formattedCitation:
      'Robert Fink (2005): Repeating Ourselves: American Minimal Music as Cultural Practice. University of California Press, Berkeley, 2005.',
    relevanceSummary:
      'Mértékadó zenetudományi monográfia a repetitív minimalizmus és posztminimalizmus kultúrtörténeti és formai működéséről: elemzési keretet ad a pulzáló hurkok, fáziseltolódások és a barokk motorikával párbeszédbe lépő kortárs újrakomponálás (köztük Max Richter Recomposed ciklusa) megértéséhez.',
    laymanSummary:
      'Érthetően tárja fel, miért hatnak ránk olyan hipnotikusan és ellenállhatatlanul a modern minimalista és posztminimalista ismétlődő ritmushurkok, amelyekből Max Richter is újjáépítette Vivaldi Négy évszakát.',
    relatedWorkIds: ['richter-recomposed', 'zimmer-interstellar'],
    relatedConceptIds: [
      'node-postminimalism-recomposition',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'eosze-1977',
    author: 'Eősze László',
    year: 1977,
    title: 'Kodály Zoltán élete és munkássága.',
    publisher: 'Zeneműkiadó',
    city: 'Budapest',
    formattedCitation:
      'Eősze László (1977): Kodály Zoltán élete és munkássága. Zeneműkiadó, Budapest, 1977.',
    relevanceSummary:
      'A magyar Kodály-kutatás alapvető monográfiája, amely hiteles forrásokkal tárja fel Kodály galántai gyermekéveit, a Galántai táncok 1800 körüli bécsi verbunkos-forrásait, valamint a Háry János daljáték és zenekari szvit keletkezését, népdalanyagát és koncertcimbalom-hangszerelését.',
    laymanSummary:
      'A legismertebb magyar Kodály-életrajz és műkalauz, amelyből megismerheted, hogyan született meg a Galántai táncok a zeneszerző gyermekkori emlékeiből, és miért lett világhírű Háry János cimbalmos meséje.',
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
      'node-liszt-academy-tradition',
    ],
  },
  {
    id: 'burrows-1991',
    author: 'Donald Burrows',
    year: 1991,
    title: 'Handel: Messiah.',
    translatorOrEditionNote: 'Cambridge Music Handbooks',
    publisher: 'Cambridge University Press',
    city: 'Cambridge',
    formattedCitation:
      'Donald Burrows (1991): Handel: Messiah (Cambridge Music Handbooks). Cambridge University Press, Cambridge, 1991.',
    relevanceSummary:
      'Mérvadó zenetudományi kézikönyv Händel 1741-es Messiás oratóriumának 24 napos megkomponálásáról, az 1742-es dublini jótékonysági ősbemutatóról, a korabeli előadói változatokról és a Halleluja kórus homofon-unisono-fúga szerkezeti felépítéséről.',
    laymanSummary:
      'Világos, élvezetes kézikönyv Händel Messiásáról: elmeséli az 1742-es dublini ősbemutató izgalmas történetét, és lépésről lépésre megmutatja, mitől olyan elsöprő erejű a Halleluja kórus.',
    relatedWorkIds: ['handel-messiah', 'handel-messiah-part1'],
    relatedConceptIds: [
      'node-baroque-oratorio-chorus-handel',
      'node-messiah-part1-prophecy-pastorale',
      'node-oratorio-parody-chorale',
      'node-fugue-architecture',
    ],
  },
  {
    id: 'wiley-1985',
    author: 'Roland John Wiley',
    year: 1985,
    title: "Tchaikovsky's Ballets: Swan Lake, Sleeping Beauty, Nutcracker.",
    publisher: 'Oxford University Press',
    city: 'Oxford',
    formattedCitation:
      "Roland John Wiley (1985): Tchaikovsky's Ballets: Swan Lake, Sleeping Beauty, Nutcracker. Oxford University Press, Oxford, 1985.",
    relevanceSummary:
      'A Csajkovszkij-balettek klasszikus forráskritikai monográfiája: korabeli dokumentumokkal mutatja be A diótörő 1892-es szentpétervári keletkezését, az op. 71a koncertszvit hangszerelési találékonyságát és a párizsi Mustel-cseleszta titkos beszerzésének történetét.',
    laymanSummary:
      'Lebilincselő könyv Csajkovszkij három híres balettjéről, amely elárulja a párizsi cseleszta titkos Oroszországba csempészését és A diótörő varázslatos hangszíneinek kulisszatitkait.',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: [
      'node-ballet-suite-celesta-tchaikovsky',
      'node-orchestration-promenade-pictures',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'studwell-1995',
    author: 'William E. Studwell',
    year: 1995,
    title: 'The Christmas Carol Reader.',
    publisher: 'Haworth Press',
    city: 'New York',
    formattedCitation:
      'William E. Studwell (1995): The Christmas Carol Reader. Haworth Press, New York, 1995.',
    relevanceSummary:
      'Kultúrtörténeti és zenetörténeti forráskönyv az európai és amerikai karácsonyi énekkincs történetéről: részletesen dokumentálja Franz Xaver Gruber és Joseph Mohr 1818-as oberndorfi Stille Nachtjának eredetét, valamint Mikola Leontovics ukrán Scsedrikjének Carol of the Bells néven befutott világkarrierjét.',
    laymanSummary:
      'Olvasmányos történeti gyűjtemény a világ legismertebb karácsonyi énekeiről: megismerheted belőle a Csendes éj 1818-as karácsonyestéjét és az ukrán Scsedrikből lett Carol of the Bells kalandos útját.',
    relatedWorkIds: [
      'leontovych-carol',
      'gruber-silent-night',
      'adam-o-holy-night',
    ],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-concerto-grosso-pastorale',
    ],
  },
  {
    id: 'zohn-2008',
    author: 'Steven Zohn',
    year: 2008,
    title:
      "Music for a Mixed Taste: Style, Genre, and Meaning in Telemann's Instrumental Works.",
    publisher: 'Oxford University Press',
    city: 'New York',
    formattedCitation:
      "Steven Zohn (2008): Music for a Mixed Taste: Style, Genre, and Meaning in Telemann's Instrumental Works. Oxford University Press, New York, 2008.",
    relevanceSummary:
      'A modern Telemann-kutatás alapmonográfiája, amely feltárja a német, francia, olasz és közép-európai népi elemeket egyesítő „vegyes stílust” (vermischter Geschmack), a drezdai udvari versenymű-forrásokat és a késői Empfindsamkeit műhelyét.',
    laymanSummary:
      'Kiváló angol monográfia, amely megmutatja, miért rajongott a 18. század Telemann friss, sokszínű zenéjéért, és hogyan születtek trombitaversenyei és költői hamburgi művei.',
    relatedWorkIds: ['telemann-trumpet-d', 'telemann-hirten'],
    relatedConceptIds: [
      'node-clarino-baroque-trumpet-telemann',
      'node-baroque-ritornello-program-music',
      'node-concerto-grosso-pastorale',
    ],
  },
  {
    id: 'durr-2005',
    author: 'Alfred Dürr',
    year: 2005,
    title:
      'The Cantatas of J. S. Bach: With Their Librettos in German-English Parallel Text.',
    translatorOrEditionNote:
      'Angolra fordította és átdolgozta Richard D. P. Jones',
    publisher: 'Oxford University Press',
    city: 'Oxford',
    formattedCitation:
      'Alfred Dürr (2005): The Cantatas of J. S. Bach: With Their Librettos in German-English Parallel Text. Átdolgozta Richard D. P. Jones. Oxford University Press, Oxford, 2005.',
    relevanceSummary:
      'A Bach-kantáták és a lipcsei liturgikus vokális életmű legtekintélyesebb forráskritikai és formaelemző kézikönyve, részletesen tárgyalva a Wachet auf (BWV 140) szimmetrikus korálkantáta-szerkezetét és a Magnificat (BWV 243a / 243) keletkezéstörténetét.',
    laymanSummary:
      'A világ leghíresebb kalauza Bach kantátáihoz: tételről tételre, közérthetően mutatja be a Wachet auf híres dallamainak és a D-dúr Magnificat csillogó tételeinek születését.',
    relatedWorkIds: ['bach-bwv243', 'bach-bwv140'],
    relatedConceptIds: [
      'node-magnificat-five-voice-polyphony',
      'node-chorale-cantata-wachet-auf',
      'node-oratorio-parody-chorale',
    ],
  },
  {
    id: 'peach-2015',
    author: 'Katharina Larissa Paech',
    year: 2010,
    title:
      'Pachelbels d-Moll-Ciacona als strukturelles Vorbild für eine Aemulatio: zur Form der Passacaglia in c-Moll von J. S. Bach',
    publisher: 'De Musica Disserenda (DOAJ, nyílt hozzáférés)',
    city: 'Ljubljana',
    formattedCitation:
      'Katharina Larissa Paech (2010): Pachelbels d-Moll-Ciacona als strukturelles Vorbild für eine Aemulatio: zur Form der Passacaglia in c-Moll von J. S. Bach. De Musica Disserenda (DOAJ, nyílt hozzáférés).',
    relevanceSummary:
      'Komparatív formatani elemzés Johann Pachelbel d-moll ciaconája és J. S. Bach c-moll passacagliája (BWV 582) szerkezeti viszonyáról: a barokk aemulatio (alkotó versengés) fogalmán keresztül vizsgálja az ostinato-variációk csoportosítását, a regiszteríveket, valamint a passacaglia és a chaconne hagyományainak találkozását.',
    laymanSummary:
      'Ebből a nyílt hozzáférésű, online szabadon elolvasható tanulmányból megtudhatod, hogyan tanult Bach a nála idősebb Pachelbel híres d-moll chaconne-jából, és hogyan szárnyalta túl előképét a c-moll passacaglia lenyűgöző formai ívével.',
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-chaconne-vs-passacaglia',
    ],
  },
  {
    id: 'marlowe-2020',
    author: 'Sarah Marlowe',
    year: 2020,
    title:
      "Resolving Tensions between Outer Form and Inner Form in Fugue: A Comparative Analysis of J. S. Bach's Fugue in D minor (WTC I)",
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Sarah Marlowe (2020): Resolving Tensions between Outer Form and Inner Form in Fugue: A Comparative Analysis of J. S. Bach's Fugue in D minor (WTC I). Music Theory Online (MTO, nyílt hozzáférés).",
    relevanceSummary:
      'Módszertani összehasonlító fúgaelemzés a külső tematikus tagolás (outer form: témabelépések, epizódok, stretto) és a belső tonális-szólamvezetési szerkezet (inner form) közötti feszültségről Bach fúgaművészetében, amely közvetlen fogalmi keretet kínál a BWV 582 Thema fugatum és a D-dúr Magnificat (BWV 243) fúgatételeinek hallgatásához is.',
    laymanSummary:
      'A teljes szöveggel ingyenesen olvasható tanulmány megmutatja neked, miért izgalmasabb egy Bach-fúga puszta témakergetésnél: a felszíni belépések alatt mélyebb hangnemi feszültség húzódik, amit a BWV 582 és a Magnificat fúgáiban is tisztán kihallhatsz.',
    relatedWorkIds: ['bach-bwv582', 'bach-bwv243'],
    relatedConceptIds: [
      'node-fugue-architecture',
      'node-double-fugue-permutation',
    ],
  },
  {
    id: 'caplin-2010',
    author: 'William E. Caplin',
    year: 2010,
    title: 'Beethoven\'s "Tempest" Exposition: A Response to Janet Schmalfeldt',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'William E. Caplin (2010): Beethoven\'s "Tempest" Exposition: A Response to Janet Schmalfeldt. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'A modern klasszikus formatan (formai funkciók elmélete) egyik meghatározó vitacikke, amely Beethoven „Vihar” zongoraszonátája (op. 31 Nr. 2) expozícióján keresztül vizsgálja a formai funkciók folyamatjellegű átalakulását („becoming”), árnyalt elemzési szempontokat adva a VII. szimfónia monumentális Poco sostenuto bevezetése és a Vivace főtéma összekapcsolásához is.',
    laymanSummary:
      'Ebben a neten teljesen ingyen elolvasható cikkben bepillanthatsz a klasszikus szonátaformáról szóló egyik leghíresebb zenetudományi vitába, és könnyebben megértheted, hogyan alakul át Beethoven zenéjében a lassú bevezetés lendületes főtémává.',
    relatedWorkIds: ['beethoven-sym7', 'beethoven-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-sonata-slow-intro',
    ],
  },
  {
    id: 'wells-2017',
    author: 'Robert L. Wells',
    year: 2017,
    title: 'A Generalized Intervallic Approach to Metric Conflict in Liszt',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Robert L. Wells (2017): A Generalized Intervallic Approach to Metric Conflict in Liszt. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'Általánosított hangköz- és metrumelméleti keretben vizsgálja a metrikus konfliktus, az eltolt súlypontok és a rétegzett időérzékelés szerepét Liszt Ferenc érett zongorazenéjében, pontos eszköztárat adva a h-moll szonáta kettős funkciójú formai fordulatainak és agogikai feszültségíveinek elemzéséhez.',
    laymanSummary:
      'Ebből a szabadon hozzáférhető, online ingyen elolvasható tanulmányból felfedezheted, hogyan játszik Liszt a belső lüktetéssel és a hangsúlyok eltolásával, amitől a h-moll szonáta egyszerre hat sodróan szabadnak és acélosan megtervezettnek.',
    relatedWorkIds: ['liszt-sonata-bminor'],
    relatedConceptIds: ['node-double-function-sonata', 'node-rubato-agogics'],
  },
  {
    id: 'petersen-2013',
    author: 'Peter Petersen',
    year: 2013,
    title:
      "Absicht oder Zufall? Über Terzen- und andere Intervallketten in Brahms' 4. Sinfonie samt einer neuen Deutung des Zitats im Variationen-Finale",
    publisher:
      'Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH / DOAJ, nyílt hozzáférés)',
    city: 'Berlin',
    formattedCitation:
      "Peter Petersen (2013): Absicht oder Zufall? Über Terzen- und andere Intervallketten in Brahms' 4. Sinfonie samt einer neuen Deutung des Zitats im Variationen-Finale. Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH / DOAJ, nyílt hozzáférés).",
    relevanceSummary:
      'Részletes elemzés Brahms IV. (e-moll) szimfóniájának tercláncolatairól és más szisztematikus hangközláncairól, valamint a zárótétel Bach BWV 150-es kantátájából átvett chaconne-témájának új szerkezeti és poétikai értelmezése a szimfónia teljes motivikus hálójában.',
    laymanSummary:
      'A teljes terjedelemben ingyen elolvasható német szakcikkben izgalmas nyomozást követhetsz végig: megtudhatod, véletlen vagy zseniális tervezés-e, hogy Brahms IV. szimfóniáját rejtett tercláncok szövik át, és mit üzen a zárótétel híres Bach-idézete.',
    relatedWorkIds: ['brahms-sym4'],
    relatedConceptIds: [
      'node-symphonic-passacaglia-variation',
      'node-third-relations-pedal',
    ],
  },
  {
    id: 'baileyshea-2012',
    author: 'Matthew L. BaileyShea',
    year: 2012,
    title:
      'Musical Forces and Interpretation: Some Thoughts on a Measure in Mahler',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Matthew L. BaileyShea (2012): Musical Forces and Interpretation: Some Thoughts on a Measure in Mahler. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'Steve Larson zenei erőtér-elméletét (gravitáció, tehetetlenség, mágnesesség) és a zenei cselekvőképesség (agency) kérdését vizsgálja Gustav Mahler Kindertotenlieder dalciklusának nyitódalában (Nun will die Sonn\' so hell aufgeh\'n), olyan finom interpretációs és szólamvezetési szemüveget kínálva, amely az V. szimfónia (köztük az Adagietto) feszültségíveinek hallgatását is elmélyíti.',
    laymanSummary:
      'Ez az online szabadon olvasható tanulmány Mahler egyik leghíresebb dalciklusának (Kindertotenlieder) kulcsütemein keresztül mutatja meg, hogyan hat a zenében a „gravitáció” és a belső vonzás: ezt a hallgatási szemüveget az V. szimfónia nagy érzelmi íveinél is rögtön alkalmazhatod.',
    relatedWorkIds: ['mahler-sym5'],
    relatedConceptIds: [
      'node-late-romantic-polyphony-adagietto',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  {
    id: 'horlacher-2001',
    author: 'Gretchen G. Horlacher',
    year: 2001,
    title: 'Bartók\'s "Change of Time": Coming Unfixed',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Gretchen G. Horlacher (2001): Bartók\'s "Change of Time": Coming Unfixed. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'Metrikus-ritmikai elemzés Bartók Béla Mikrokozmosz 126. darabján (Időmérték-váltás / Change of Time) keresztül a váltakozó ütemmutatójú szerkesztésmódról: azt vizsgálja, hogyan lazul fel a kötött periodikus lüktetés („coming unfixed”) motivikus ismétlések és eltolt hangsúlyok révén, közvetlen analitikai párhuzamot kínálva az Sz. 106 II. és IV. tételének poliritmikus építkezéséhez is.',
    laymanSummary:
      'A neten teljes terjedelmében ingyenesen elolvasható cikkben megnézheted, hogyan szabadítja ki Bartók a ritmust a megszokott ütemhatárok ketrecéből, ami a Zene húros hangszerekre, ütőkre és celestára táncos tételeiben is azonnal magával ragad.',
    relatedWorkIds: ['bartok-sz106'],
    relatedConceptIds: ['node-arch-form-bartok', 'node-hemiola-polyrhythm'],
  },
  {
    id: 'baragwanath-2008',
    author: 'Nicholas Baragwanath',
    year: 2008,
    title: 'Analytical Approaches to Melody in Selected Arias by Puccini',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Nicholas Baragwanath (2008): Analytical Approaches to Melody in Selected Arias by Puccini. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'A 19. századi itáliai konzervatóriumi hagyomány (solfeggio, lírai dallamprototípusok) és a modern lineáris-harmóniai elemzés szemszögéből vizsgálja Giacomo Puccini operaáriáinak dallamépítését, feltárva a kromatikus feszültségpontok és a verista lélektani deklamáció összjátékát, amely a Tosca „E lucevan le stelle” áriájában is megrendítő erővel érvényesül.',
    laymanSummary:
      'Ebből a teljesen ingyenesen olvasható online tanulmányból kiderül számodra, mi a titka Puccini szívszorító dallamainak: hogyan ötvözi a régi olasz énekiskola fortélyait a Tosca nyers, drámai érzelmeivel.',
    relatedWorkIds: ['puccini-tosca'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'grabocz-2006',
    author: 'Grabócz Márta',
    year: 2006,
    title:
      'Entre avant-garde et trans-avant-garde: Sur quelques œuvres de László Dubrovay des années 1980',
    publisher: 'Muzikologija (DOAJ / doiSerbia, nyílt hozzáférés)',
    city: 'Belgrád',
    formattedCitation:
      'Grabócz Márta (2006): Entre avant-garde et trans-avant-garde: Sur quelques œuvres de László Dubrovay des années 1980. Muzikologija (DOAJ / doiSerbia, nyílt hozzáférés).',
    relevanceSummary:
      'Grabócz Márta francia nyelvű tanulmánya Dubrovay László 1980-as évekbeli alkotói fordulatát elemzi az avantgárd és a transz-avantgárd határmezsgyéjén, bemutatva, hogyan kapcsolódik össze a felhangalapú hangszínkutatás és a zenekari-hangszeres rétegzés a magyar zeneakadémiai hagyomány kifejező erejével.',
    laymanSummary:
      'Grabócz Márta online szabadon elolvasható tanulmánya segít megértened, hogyan találkozik Dubrovay László zenéjében a bátor modern hangszínkísérletezés a nagy magyar zongora- és zeneszerzői hagyománnyal.',
    relatedWorkIds: ['dubrovay-fellini'],
    relatedConceptIds: [
      'node-liszt-academy-tradition',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'mastic-2015',
    author: 'Timothy R. Mastic',
    year: 2015,
    title: "Normative Wit: Haydn's Recomposed Recapitulations",
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Timothy R. Mastic (2015): Normative Wit: Haydn's Recomposed Recapitulations. Music Theory Online (MTO, nyílt hozzáférés).",
    relevanceSummary:
      'A klasszikus szonátaforma visszatéréseinek (reprízeinek) rendszerező vizsgálata Joseph Haydn műhelyében: kimutatja, hogy Haydn újrakomponált reprízei és szellemes formai meglepetései nem esetleges kivételek, hanem a hallgatói elvárásokkal játszó „normatív szellem” szerkezeti alappillérei, ami a 94. „Üstdob-szimfónia” dramaturgiáját is új fénybe helyezi.',
    laymanSummary:
      'Ez az ingyenesen elérhető online cikk megmutatja neked, miért olyan szellemes és kiszámíthatatlan Haydn zenéje: a visszatérő részekben sosem elégszik meg az egyszerű ismétléssel, hanem mindig új csavarral lepi meg a füledet.',
    relatedWorkIds: ['haydn-sym94'],
    relatedConceptIds: [
      'node-classical-surprise-variation',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'melamed-2015',
    author: 'Daniel R. Melamed',
    year: 2015,
    title: "Bach's Christmas Oratorio, BWV 248, and the Jews",
    publisher: 'Yale Journal of Music & Religion (EliScholar, nyílt hozzáférés)',
    city: 'New Haven, CT',
    formattedCitation:
      "Daniel R. Melamed (2015): Bach's Christmas Oratorio, BWV 248, and the Jews. Yale Journal of Music & Religion (EliScholar, nyílt hozzáférés).",
    relevanceSummary:
      'Forráskritikai és librettótörténeti tanulmány J. S. Bach Karácsonyi oratóriumának (BWV 248) 18. századi lipcsei teológiai-történeti hátteréről: bemutatja a bibliai szövegválasztás, a költői kommentáráriák és az evangélikus korálbetétek liturgikus összefüggéseit.',
    laymanSummary:
      'A Yale Egyetem nyílt archívumában ingyenesen elolvasható tanulmány mélyebb történelmi és szövegértési hátteret ad neked Bach Karácsonyi oratóriumához, megmutatva, hogyan gondolkodott a lipcsei közösség a bibliai történetről és a korálokról.',
    relatedWorkIds: ['bach-bwv248'],
    relatedConceptIds: ['node-oratorio-parody-chorale'],
  },
  {
    id: 'braunschweig-2023',
    author: 'Karl Braunschweig',
    year: 2023,
    title:
      'Embedded Dissonance in Eighteenth- and Nineteenth-Century Harmonic Theory and Practice',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Karl Braunschweig (2023): Embedded Dissonance in Eighteenth- and Nineteenth-Century Harmonic Theory and Practice. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'A 18. és 19. századi harmóniaelmélet és zeneszerzői gyakorlat egymásba ágyazott disszonanciáit (szuszpenzió-láncok, szeptim-szekvenciák és több szintű előkék) vizsgálja, rávilágítva az itáliai barokk vonós kontrapunkt (Corelli concerto grosso és Vivaldi ritornell-technikája) harmóniai feszültségkezelésére.',
    laymanSummary:
      'Ebből az online szabadon olvasható tanulmányból megtudhatod, hogyan adnak a lágyan egymásba fonódó, késleltetett feloldású disszonanciák ellenállhatatlan sodrást és érzelmi mélységet Corelli és Vivaldi barokk vonószenéjének.',
    relatedWorkIds: ['corelli-op6-8', 'vivaldi-four-seasons'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'woodruff-2006',
    author: 'Ghofur Eliot Woodruff',
    year: 2006,
    title: "Metrical Phase Shifts in Stravinsky's The Rite of Spring",
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Ghofur Eliot Woodruff (2006): Metrical Phase Shifts in Stravinsky's The Rite of Spring. Music Theory Online (MTO, nyílt hozzáférés).",
    relevanceSummary:
      'A Tavaszi áldozat metrikus fáziseltolódásait és egymásra rétegzett ostinato-ciklusait modellező zeneelméleti tanulmány: világosan leírja, hogyan keletkeznek az előre nem jelezhető hangsúlyütközések és poliritmikus torlódások Sztravinszkij partitúrájában.',
    laymanSummary:
      'Ebben a teljes szöveggel ingyen elérhető cikkben átláthatóan követheted, hogyan csúsztatja el egymáson Sztravinszkij az ismétlődő ritmushurkokat a Tavaszi áldozatban, és miért érzed közben azt a vad, kiszámíthatatlan energiát.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'beavers-2021',
    author: 'Jennifer P. Beavers',
    year: 2021,
    title: "Ravel's Sound: Timbre and Orchestration in His Late Works",
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Jennifer P. Beavers (2021): Ravel's Sound: Timbre and Orchestration in His Late Works. Music Theory Online (MTO, nyílt hozzáférés).",
    relevanceSummary:
      'Maurice Ravel kései hangszerelési nyelvének hangszín- és textúraelemzése: bemutatja, hogyan emeli Ravel a hangszínt, a regiszter-egyensúlyt és a zenekari rétegződést önálló formateremtő dimenzióvá, ami az Egy kiállítás képei 1922-es zenekari átiratának hallgatásához is alapvető kulcsot nyújt.',
    laymanSummary:
      'A szabadon olvasható online tanulmány megmutatja neked, miért ismerhető fel pillanatok alatt Ravel egyedi zenekari hangzása, és hogyan keveri a hangszerek színeit ugyanazzal a festői érzékkel, amit az Egy kiállítás képeiben is csodálhatsz.',
    relatedWorkIds: ['mussorgsky-pictures'],
    relatedConceptIds: [
      'node-orchestration-promenade-pictures',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'rector-2021',
    author: 'Michael Rector',
    year: 2021,
    title: 'Performing Structure. Tempo in Glenn Gould\'s "Goldberg Variations"',
    publisher:
      'Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH / DOAJ, nyílt hozzáférés)',
    city: 'Berlin',
    formattedCitation:
      'Michael Rector (2021): Performing Structure. Tempo in Glenn Gould\'s "Goldberg Variations". Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH / DOAJ, nyílt hozzáférés).',
    relevanceSummary:
      'Empirikus tempó- és előadáselemzés Glenn Gould 1955-ös és 1981-es Goldberg-variációk felvételeiről: azt vizsgálja, hogyan jeleníti meg a tempóarányok és a kánon-csoportosítások időbeli rendje Bach BWV 988-as ciklusának harminc variáción átívelő nagyformai architektúráját.',
    laymanSummary:
      'Ebből az online teljesen ingyen elolvasható cikkből felfedezheted, hogyan használta Glenn Gould a tempókat építészeti eszközként a Goldberg-variációkban, hogy a harminc rövid tétel egyetlen hatalmas, összefüggő ívvé álljon össze a füledben.',
    relatedWorkIds: ['bach-bwv988'],
    relatedConceptIds: [
      'node-goldberg-canon-architecture',
      'node-canon-quodlibet-french-overture',
    ],
  },
  {
    id: 'suurpaa-2024',
    author: 'Lauri Suurpää',
    year: 2024,
    title:
      "A Foretaste of Heaven: Musical Teleology in Mozart's Ave verum corpus, K. 618",
    publisher:
      'Eighteenth-Century Music (Uniarts Helsinki Taju, nyílt hozzáférés)',
    city: 'Helsinki / Cambridge',
    formattedCitation:
      "Lauri Suurpää (2024): A Foretaste of Heaven: Musical Teleology in Mozart's Ave verum corpus, K. 618. Eighteenth-Century Music (Uniarts Helsinki Taju, nyílt hozzáférés).",
    relevanceSummary:
      'Szöveg-zene és szólamvezetési (teleologikus) elemzés Mozart 1791-es Ave verum corpus, K. 618 motettájáról: feltárja, hogyan vezeti a 46 ütemes mű a sotto voce homofóniától a középrész kromatikus-enharmonikus megrendülésén át az „Esto nobis” imitatív megnyugvásáig és a megdicsőült D-dúr lezárásig.',
    laymanSummary:
      'A Helsinki Művészeti Egyetem nyílt tárában ingyenesen letölthető és elolvasható tanulmány lépésről lépésre megmutatja neked, hogyan sűrít bele Mozart alig három percbe és 46 ütembe egy egész lelki utazást a fájdalomtól a mennyei megnyugvásig.',
    relatedWorkIds: ['mozart-ave-verum'],
    relatedConceptIds: [
      'node-classical-motet-sotto-voce',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'izergina-2020',
    author: 'Alina Rashitovna Izergina',
    year: 2020,
    title:
      "Conception of Time in Max Richter's Re-Composed Version of Antonio Vivaldi's Masterpiece",
    publisher: 'Manuscript (nyílt hozzáférés)',
    city: 'Tambov',
    formattedCitation:
      "Alina Rashitovna Izergina (2020): Conception of Time in Max Richter's Re-Composed Version of Antonio Vivaldi's Masterpiece. Manuscript (nyílt hozzáférés).",
    relevanceSummary:
      'A zenei időkezelés átalakulását elemzi Antonio Vivaldi 1725-ös A négy évszak ciklusa és Max Richter 2012-es Recomposed újrakomponálása között: szembeállítja a barokk ritornell-forma célirányos dramaturgiáját a posztminimalista hurkok ciklikus, meditatív időtapasztalatával.',
    laymanSummary:
      'Ebből a nyílt hozzáférésű, online szabadon olvasható cikkből értheted meg igazán, hogyan változtatta meg Max Richter a zenei idő érzetét: miközben Vivaldi barokk évszakai előre száguldanak, Richter hipnotikus ismétlései szinte megállítják körülötted az időt.',
    relatedWorkIds: ['richter-recomposed', 'vivaldi-four-seasons'],
    relatedConceptIds: [
      'node-postminimalism-recomposition',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'peresunko-2019',
    author: 'Tina Peresunko',
    year: 2019,
    title:
      "100 Years of Ukraine's Cultural Diplomacy: The European Mission of the Ukrainian Republican Capella (1919 - 1921)",
    publisher: 'Kyiv-Mohyla Humanities Journal (DOAJ, nyílt hozzáférés)',
    city: 'Kijev',
    formattedCitation:
      "Tina Peresunko (2019): 100 Years of Ukraine's Cultural Diplomacy: The European Mission of the Ukrainian Republican Capella (1919 - 1921). Kyiv-Mohyla Humanities Journal (DOAJ, nyílt hozzáférés).",
    relevanceSummary:
      'Levéltári forrásokra épülő kultúrdiplomáciai és zenetörténeti tanulmány az Ukrán Köztársasági Kápolnakórus 1919 és 1921 közötti nyugat-európai turnéjáról, amelyen Mikola Leontovics népdal-ostinatóra épülő Scsedrikje meghódította a nemzetközi közönséget és elindult a Carol of the Bells világhíre felé.',
    laymanSummary:
      'A teljes szöveggel ingyen elolvasható történelmi tanulmány elmeséli neked a Carol of the Bells (Scsedrik) kalandos európai hódító útját: hogyan vitte el egy ukrán kórus 1919 után a kis négyhangos népdalt Európa és Amerika nagy hangversenytermeibe.',
    relatedWorkIds: ['leontovych-carol'],
    relatedConceptIds: [
      'node-carol-ostinato-shchedryk',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'pavai-2022',
    author: 'Pávai István',
    year: 2022,
    title: 'Zoltán Kodály and Hungarian Dance',
    publisher: 'Studia Musicologica (Akadémiai Kiadó, nyílt hozzáférés)',
    city: 'Budapest',
    formattedCitation:
      'Pávai István (2022): Zoltán Kodály and Hungarian Dance. Studia Musicologica (Akadémiai Kiadó, nyílt hozzáférés).',
    relevanceSummary:
      'Pávai István népzenekutató nyílt hozzáférésű tanulmánya Kodály Zoltán és a magyar hangszeres tánczene (verbunkos, csárdás, régi rétegű népi táncdallamok) kapcsolatát tárja fel, népzenetudományi keretbe helyezve a Galántai táncok és a Háry János-szvit táncdramaturgiáját.',
    laymanSummary:
      'Pávai István online szabadon olvasható tanulmányából megismerheted, mennyire mélyen gyökerezik Kodály Zoltán művészete az élő magyar néptáncban és a verbunkos világában, ami a Galántai táncokban és a Háry Jánosban is azonnal táncra perdíti a zenekart.',
    relatedWorkIds: ['kodaly-galanta', 'kodaly-hary-janos'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'komarov-2025',
    author: 'A. V. Komarov',
    year: 2025,
    title:
      "P. I. Tchaikovsky's Suite and Ballet The Nutcracker in Russian-Language Periodicals of 1892 - 93",
    publisher: 'Iskusstvo muzyki: teoriâ i istoriâ (DOAJ, nyílt hozzáférés)',
    city: 'Moszkva',
    formattedCitation:
      "A. V. Komarov (2025): P. I. Tchaikovsky's Suite and Ballet The Nutcracker in Russian-Language Periodicals of 1892 - 93. Iskusstvo muzyki: teoriâ i istoriâ (DOAJ, nyílt hozzáférés).",
    relevanceSummary:
      'Sajtó- és recepciótörténeti forrástanulmány Csajkovszkij A diótörő-szvitje (op. 71a) és a teljes balett 1892-1893-as korabeli orosz nyelvű kritikáiról: dokumentálja, miként fogadta a szentpétervári zenei közvélemény a koncertszvit hangszerelési újításait és a cseleszta első nyilvános megszólalását.',
    laymanSummary:
      'Ebből a nyílt hozzáférésű, PDF-ben ingyenesen letölthető friss tanulmányból megtudhatod, mit írtak a korabeli orosz újságok 1892-1893-ban A diótörő-szvit és a balett bemutatójáról, amikor a közönség először hallotta a varázslatos cseleszta hangját.',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedConceptIds: ['node-ballet-suite-celesta-tchaikovsky'],
  },
  {
    id: 'willner-1996',
    author: 'Channan Willner',
    year: 1996,
    title: 'More on Handel and the Hemiola: Overlapping Hemiolas',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Channan Willner (1996): More on Handel and the Hemiola: Overlapping Hemiolas. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'A barokk metrikus tágítás és az egymást átfedő hemiolák (3:2 arányú ritmikai átcsoportosítások) működését elemzi Georg Friedrich Händel vokális és hangszeres műveiben, segítve a Messiás I. részének pasztorális-prófétikus tételeiben és a Halleluja kórus zárlataiban rejlő ünnepélyes kadencia-fékezések felismerését.',
    laymanSummary:
      'Ez az ingyenesen elolvasható online cikk elárulja neked Händel egyik kedvenc ritmikai trükkjét, az egymásba csúszó hemiolát, amelytől a Messiás nagy kórusainak befejezései olyan méltóságteljesen szélesednek ki.',
    relatedWorkIds: [
      'handel-messiah',
      'handel-messiah-part1',
      'handel-water-music',
    ],
    relatedConceptIds: [
      'node-baroque-oratorio-chorus-handel',
      'node-messiah-part1-prophecy-pastorale',
    ],
  },
  {
    id: 'pakozdi-2013',
    author: 'Pákozdi István',
    year: 2013,
    title: 'A „Stille Nacht” lelkisége',
    publisher: 'Vigilia / MTA REAL repozitórium (nyílt hozzáférés)',
    city: 'Budapest',
    formattedCitation:
      'Pákozdi István (2013): A „Stille Nacht” lelkisége. Vigilia / MTA REAL repozitórium (nyílt hozzáférés).',
    relevanceSummary:
      'Magyar nyelvű liturgika- és kultúrtörténeti tanulmány Joseph Mohr 1816-os verse és Franz Xaver Gruber 1818-as oberndorfi dallama (Stille Nacht / Csendes éj) lelki, teológiai és pasztorális világáról, amely a népi-egyházi egyszerűségben az egyetemes karácsonyi énekkultúra alapművét mutatja fel.',
    laymanSummary:
      'A Magyar Tudományos Akadémia nyílt tárában magyarul, teljesen ingyen elolvasható cikk segít elmélyülnöd a Csendes éj eredeti sorainak békés üzenetében és abban, miért maradt ez az egyszerű alpesi pasztorál több mint kétszáz éve a karácsony jelképe.',
    relatedWorkIds: ['gruber-silent-night'],
    relatedConceptIds: ['node-concerto-grosso-pastorale'],
  },
  {
    id: 'horez-2020',
    author: 'Iulian Horez',
    year: 2020,
    title:
      'Trumpet and Orchestra Concert in D Major by Georg Philipp Telemann in Interpretation Vision of Wynton Marsalis and Rafael Méndez',
    publisher: 'Review of Artistic Education (DOAJ, nyílt hozzáférés)',
    city: 'Iași',
    formattedCitation:
      'Iulian Horez (2020): Trumpet and Orchestra Concert in D Major by Georg Philipp Telemann in Interpretation Vision of Wynton Marsalis and Rafael Méndez. Review of Artistic Education (DOAJ, nyílt hozzáférés).',
    relevanceSummary:
      'Összehasonlító előadáselemzés Georg Philipp Telemann D-dúr trombitaversenyének (TWV 51:D7) két emblematikus modern interpretációjáról (Wynton Marsalis és Rafael Méndez): vizsgálja a clarino-regiszter artikulációját, a díszítést, a tempóválasztást és a négy tétel (sonata da chiesa) karakterkontrasztjait.',
    laymanSummary:
      'Ebből az online szabadon olvasható tanulmányból izgalmas összehasonlítást kapsz arról, hogyan szólaltatta meg két világhírű trombitás Telemann D-dúr versenyművét, és milyen hatalmas szerepe van a díszítésnek és a levegővételnek a csillogó magas regiszterben.',
    relatedWorkIds: ['telemann-trumpet-d'],
    relatedConceptIds: ['node-clarino-baroque-trumpet-telemann'],
  },
  {
    id: 'boyle-2017',
    author: 'Matthew L. C. Boyle',
    year: 2017,
    title:
      'Johann Georg Sulzer\'s "Recitativ" and North German Musical Aesthetics: Context, Translation, Commentary',
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Matthew L. C. Boyle (2017): Johann Georg Sulzer\'s "Recitativ" and North German Musical Aesthetics: Context, Translation, Commentary. Music Theory Online (MTO, nyílt hozzáférés).',
    relevanceSummary:
      'Forráskiadás és kommentár Johann Georg Sulzer „Recitativ” szócikkéhez és a 18. század közepi északnémet érzékeny (Empfindsamkeit) zeneesztétikához: közvetlen történeti kontextust teremt Georg Philipp Telemann kései hamburgi karácsonyi kantátája, a Die Hirten an der Krippe zu Bethlehem (TWV 1:797) kifejező recitativóinak és pasztorális drámájának megértéséhez.',
    laymanSummary:
      'Ebben a teljes egészében ingyenesen olvasható online cikkben megismerheted a 18. századi északnémet zeneesztétika kulisszáit, és jobban értheted, miért olyan emberi és színházszerű Telemann hamburgi karácsonyi pásztorkantátájának szövegmondása.',
    relatedWorkIds: ['telemann-hirten'],
    relatedConceptIds: [
      'node-oratorio-parody-chorale',
      'node-concerto-grosso-pastorale',
    ],
  },
  {
    id: 'coca-2013',
    author: 'Gabriela Coca',
    year: 2013,
    title:
      'The Tonal and the Instrumental Symbolism in "Magnificat" (BWV 243), D Major, of J. S. Bach',
    publisher:
      'Studia Universitatis Babeş-Bolyai. Musica (DOAJ, nyílt hozzáférés)',
    city: 'Kolozsvár',
    formattedCitation:
      'Gabriela Coca (2013): The Tonal and the Instrumental Symbolism in "Magnificat" (BWV 243), D Major, of J. S. Bach. Studia Universitatis Babeş-Bolyai. Musica (DOAJ, nyílt hozzáférés).',
    relevanceSummary:
      'A hangnemi terv és a hangszeres szimbolika részletes elemzése J. S. Bach D-dúr Magnificatjában (BWV 243): bemutatja, hogyan erősíti fel a három D-trombita, a fuvolák, az oboák és az ötszólamú (SSATB) kórusszövés a tizenkét tétel teológiai és retorikai üzenetét.',
    laymanSummary:
      'A kolozsvári egyetem nyílt hozzáférésű folyóiratában ingyenesen elolvasható cikk megmutatja neked, hogyan választott Bach minden egyes hangnemet és szólóhangszert tudatos jelképként a D-dúr Magnificat tizenkét ragyogó tételében.',
    relatedWorkIds: ['bach-bwv243'],
    relatedConceptIds: ['node-magnificat-five-voice-polyphony'],
  },
  {
    id: 'remes-2020',
    author: 'Derek Remeš',
    year: 2020,
    title:
      "Harmonizing Chorales Systematically: A Translation of G. H. Stölzel's Kurzer und gründlicher Unterricht (c. 1719 - 1749)",
    publisher: 'Music Theory Online (MTO, nyílt hozzáférés)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Derek Remeš (2020): Harmonizing Chorales Systematically: A Translation of G. H. Stölzel's Kurzer und gründlicher Unterricht (c. 1719 - 1749). Music Theory Online (MTO, nyílt hozzáférés).",
    relevanceSummary:
      'Bach kortársa, Gottfried Heinrich Stölzel korálharmonizálási traktátusának kritikai fordítása és elemzése: történetileg hiteles betekintést ad a középnémet barokk generálbasszus- és korálszerkesztési gyakorlatba, amely a Wachet auf (BWV 140) és a Karácsonyi oratórium (BWV 248) koráltételeinek harmonizálási műhelyét is megvilágítja.',
    laymanSummary:
      'Ebből az ingyenesen olvasható, nyílt hozzáférésű online forrástanulmányból beleláthatsz a barokk zeneszerzők valódi korálíró műhelyébe, és érthetőbbé válik számodra, milyen szabályok és finom fordulatok teszik olyan gazdaggá Bach Wachet auf és Karácsonyi oratórium koráljait.',
    relatedWorkIds: ['bach-bwv140', 'bach-bwv248'],
    relatedConceptIds: [
      'node-chorale-cantata-wachet-auf',
      'node-oratorio-parody-chorale',
    ],
  },
  {
    id: 'lebel-1996',
    author: 'Jean-Marie Lebel',
    year: 1996,
    title: "D'où viens-tu bergère? Nos cantiques de Noël",
    publisher: 'Cap-aux-Diamants (Érudit, nyílt hozzáférés)',
    city: 'Québec',
    formattedCitation:
      "Jean-Marie Lebel (1996): D'où viens-tu bergère? Nos cantiques de Noël. Cap-aux-Diamants (Érudit, nyílt hozzáférés).",
    relevanceSummary:
      'Francia nyelvű kultúrtörténeti tanulmány a frankofón karácsonyi énekhagyomány (cantiques de Noël) kialakulásáról és továbbéléséről, amely történeti háttérbe ágyazza Adolphe Adam 1847-es Cantique de Noël (Minuit, chrétiens / O Holy Night) című művének párizsi és québeci népszerűségét, valamint romantikus-operai előadói stílusát.',
    laymanSummary:
      'Az Érudit nyílt archívumában ingyen elolvasható kultúrtörténeti cikk megmutatja neked azt a francia nyelvű karácsonyi énekhagyományt, amelyből Adolphe Adam 1847-es O Holy Night (Minuit, chrétiens) himnusza is kinőtt és meghódította a világot.',
    relatedWorkIds: ['adam-o-holy-night'],
    relatedConceptIds: ['node-rubato-agogics'],
  },
  {
    id: 'omt-sonata-theory',
    author: 'Kris Shaffer, Bryn Hughes és Brian Moseley',
    year: 2014,
    title: 'Open Music Theory: Introduction to Sonata Theory',
    publisher: 'Open Music Theory (nyílt egyetemi zeneelméleti tankönyv)',
    city: 'Online (nyílt hozzáférés)',
    formattedCitation:
      'Kris Shaffer, Bryn Hughes és Brian Moseley (2014): Open Music Theory: Introduction to Sonata Theory. Open Music Theory (nyílt egyetemi zeneelméleti tankönyv).',
    relevanceSummary:
      'Öt feldolgozott egyetemi fejezetben (bevezetés, expozíciótípusok, szerkezeti érkezési pontok, tematikus modulok és keretmodulok) mutatja be a modern szonátaelméletet: elkülöníti a formai modult a formai funkciótól, felvázolja a kétrészes expozíció P-TR-MC-S-EEC-C rotációját és a folyamatos expozíció Fortspinnung-láncolatát, pontosan definiálja a mediális cezúra (MC), az alapvető expozíciós zárlat (EEC) és az alapvető szonátazárlat (ESC) érkezési pontjait, az alapértelmezések (defaults) és tudatos deformációk párbeszédét, valamint a keretmodulok (bevezetés és az ESC utáni valódi kóda vs. puszta kodetta) szerepét Haydn 94., Beethoven VII. szimfóniája és Liszt h-moll szonátája megértéséhez.',
    laymanSummary:
      'Ez az online ingyen olvasható egyetemi tananyag öt összefüggő fejezeten át ad világos térképet a kezedbe a szonátaformához: megmutatja a fő- és melléktéma közötti „lélegzetvételt” (MC), az igazi hangnemi érkezési pontokat (EEC és ESC), a lassú bevezetés és a valódi kóda szerepét, és azt is, hogyan játszik el Haydn, Beethoven és Liszt a hallgatói elvárásokkal.',
    relatedWorkIds: [
      'beethoven-sym7',
      'haydn-sym94',
      'liszt-sonata-bminor',
      'beethoven-sym5',
      'beethoven-egmont',
      'mozart-eine-kleine',
      'mozart-zauberflote-overture',
      'strauss-till-eulenspiegel',
    ],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-double-function-sonata',
      'node-sonata-slow-intro',
    ],
  },
  {
    id: 'omt-modal-mixture',
    author: 'Kris Shaffer, Bryn Hughes és Brian Moseley',
    year: 2014,
    title: 'Open Music Theory: Modal Mixture',
    publisher: 'Open Music Theory (nyílt egyetemi zeneelméleti tankönyv)',
    city: 'Online (nyílt hozzáférés)',
    formattedCitation:
      'Kris Shaffer, Bryn Hughes és Brian Moseley (2014): Open Music Theory: Modal Mixture. Open Music Theory (nyílt egyetemi zeneelméleti tankönyv).',
    relevanceSummary:
      'Két feldolgozott egyetemi fejezetben (Modal Mixture és Chromatically Altered Subdominant Chords) rendszerezi a moduláció nélküli, azonos alaphangú (névrokon) hangnemi kölcsönzést (dúrban a ♭VI le-do-me, a moll szubdomináns iv fa-le-do és a ♭III akkord, elhatárolva a moll saját vezetőhangjától és dallamos moll fordulatától, illetve a moll darabok dúr zárlatát adó Picardiai terc I akkordját), valamint a kromatikusan alterált szubdominánsokat: a nápolyi szextakkordot (N6, ra-fa-le, [S4] funkció) és a le-fi bővített szext hangközre épülő olasz (It+6), francia (Fr+6), német (Ger+6) és svájci (Sw+6) bővített szextakkordokat.',
    laymanSummary:
      'Ebből a két online ingyen olvasható egyetemi fejezetből pontosan megértheted, miért olyan borzongató, amikor egy dúr darab hirtelen „kölcsönkér” egy sötétebb moll akkordot a névrokon hangnemből (például a ♭VI-ot vagy a moll iv-et), hogyan ragyog fel egy moll mű végén a dúr Picardiai terc, és hogyan feszíti meg a nápolyi szext vagy a bővített szextakkord a zenei várakozást Bach, Brahms, Vaughan Williams és Puccini világában, izgalmas kontrasztot adva az O Holy Night diatonikus moll sötétedésével is.',
    relatedWorkIds: [
      'vaughan-williams-lark',
      'brahms-sym4',
      'puccini-tosca',
      'adam-o-holy-night',
      'wagner-tristan',
      'rachmaninoff-op3-2',
      'verdi-aida',
      'mozart-zauberflote-queen',
      'strauss-till-eulenspiegel',
      'bizet-carmen-overture-habanera',
    ],
    relatedConceptIds: [
      'node-english-pastoral-modality',
      'node-modal-scales-phrygian-acoustic',
      'node-neapolitan-picardy',
      'node-third-relations-pedal',
    ],
  },
  {
    id: 'omt-meter-rhythm',
    author: 'Kris Shaffer, Bryn Hughes és Brian Moseley',
    year: 2014,
    title: 'Open Music Theory: Meter and Rhythmic Values',
    publisher: 'Open Music Theory (nyílt egyetemi zeneelméleti tankönyv)',
    city: 'Online (nyílt hozzáférés)',
    formattedCitation:
      'Kris Shaffer, Bryn Hughes és Brian Moseley (2014): Open Music Theory: Meter and Rhythmic Values. Open Music Theory (nyílt egyetemi zeneelméleti tankönyv).',
    relevanceSummary:
      'Két feldolgozott egyetemi fejezetben (Meter and Time Signatures és Rhythmic Values) bontja ki a metrikus hierarchia két egymásra épülő pulzusrétegét: a számolt ütéseknél lassabb csoportosítást (duple kettes, triple hármas, quadruple négyes) és a gyorsabb osztást (simple kettes osztás pontozatlan ütésegységgel vs. compound hármas osztás pontozott ütésegységgel), a 6 standard nyugati ütemfajtát (2/3/4 és 6/9/12 felső számokkal), valamint a nyújtási pont (amely felével növeli a hang vagy szünet értékét) és az azonos magasságú hangokat ütemhatáron át vagy csoporthatáron összekapcsoló átkötés (tie) szerepét Vivaldi, Händel, Sztravinszkij és Max Richter ritmikájában.',
    laymanSummary:
      'Ebből a két online ingyen olvasható egyetemi fejezetből végre kristálytisztán átláthatod az ütemmutatók titkát: hogyan találkozik a nagy lüktetés (kettőre, háromra vagy négyre számolás) a kis belső osztással (kettes vagy hármas ringatózás), miért pontozott a 6/8 és 12/8 ütése, és hogyan feszíti szét a pontozás meg az átkötés (tie) a ritmust Vivaldi, Händel, Sztravinszkij és Max Richter zenéjében.',
    relatedWorkIds: [
      'stravinsky-sacre',
      'vivaldi-four-seasons',
      'richter-recomposed',
      'handel-messiah-part1',
      'brahms-hungarian-dances',
      'handel-water-music',
    ],
    relatedConceptIds: [
      'node-hemiola-polyrhythm',
      'node-polyrhythm-ostinato-sacre',
      'node-baroque-ritornello-program-music',
      'node-postminimalism-recomposition',
    ],
  },
  {
    id: 'bhogal-2020',
    author: 'Gurminder Kaur Bhogal',
    year: 2020,
    title:
      "Orchestral Tissue, Subordinate Arabesques, and Turning Inward in Maurice Ravel's Boléro",
    publisher:
      'Music Theory Online, 26(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Gurminder Kaur Bhogal (2020): Orchestral Tissue, Subordinate Arabesques, and Turning Inward in Maurice Ravel's Boléro. Music Theory Online, 26(2) (Society for Music Theory, Open Access).",
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti tanulmány Maurice Ravel Bolérójának hangszerelési szövetéről (orchestral tissue), a spanyol-arabeszk díszítések szerkezeti szerepéről és az állandó pergődob-ostinato fölött kibontakozó 15 perces crescendo pszichológiai hatásáról.',
    laymanSummary:
      'Ebből az ingyen elolvasható kutatásból megértheted, miért nem unalmas a Boléro még akkor sem, ha negyedórán át ugyanaz a pergődob-ritmus és ugyanaz a két dallam ismétlődik: Ravel a hangszínek és az apró spanyol díszítések varázslatával tart végig feszültségben.',
    relatedWorkIds: ['ravel-bolero'],
    relatedConceptIds: ['node-bolero-ostinato-crescendo'],
  },
  {
    id: 'bazayev-2018',
    author: 'Inessa Bazayev',
    year: 2018,
    title: "An Octatonic History of Prokofiev's Compositional Oeuvre",
    publisher:
      'Music Theory Online, 24(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Inessa Bazayev (2018): An Octatonic History of Prokofiev's Compositional Oeuvre. Music Theory Online, 24(2) (Society for Music Theory, Open Access).",
    relevanceSummary:
      'Átfogó, nyílt hozzáférésű elemzés Prokofjev oktatonikus és kromatikus harmóniai nyelvezetéről, bemutatva, hogyan egyesíti a zeneszerző a diatonikus klasszikus alapokat az orosz iskola szimmetrikus skáláival és karakteres balett-vezérmotívumaival a Rómeó és Júlia korszakában.',
    laymanSummary:
      'Ez az online elérhető tanulmány elárulja a titkot, mitől szól olyan fenyegetően és azonnal felismerhetően Prokofjev Lovagok tánca: a hagyományos dallamok közé váratlanul becsúszó „félhangos csavarok” és sötét szimmetrikus skálák adják a balett drámai erejét.',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedConceptIds: [
      'node-prokofiev-ballet-leitmotif',
      'node-octatonic-polytonality',
    ],
  },
  {
    id: 'rothgeb-1995',
    author: 'John Rothgeb',
    year: 1995,
    title: 'The Tristan Chord: Identity and Origin',
    publisher:
      'Music Theory Online, 1(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'John Rothgeb (1995): The Tristan Chord: Identity and Origin. Music Theory Online, 1(1) (Society for Music Theory, Open Access).',
    relevanceSummary:
      'A Music Theory Online alapító évfolyamának klasszikus, nyílt hozzáférésű tanulmánya a Trisztán-akkord (f - h - disz - gisz) zeneelméleti azonosságáról, eredetéről és szólamvezetési feloldatlanságáról Wagner Trisztán és Izolda nyitányában.',
    laymanSummary:
      'A zenetörténet leghíresebb négy hangból álló akkordjáról szól ez a szabadon olvasható elemzés: megmutatja, hogyan teremt Wagner egyetlen feloldatlan, lebegő hangzattal négy órán át tartó szerelmi feszültséget.',
    relatedWorkIds: ['wagner-tristan'],
    relatedConceptIds: ['node-tristan-chord-chromaticism'],
  },
  {
    id: 'baila-2024',
    author: 'Bianca Teodora Băilă',
    year: 2024,
    title:
      "Richard Strauss's philosophical beliefs expressed in his tone poem Also sprach Zarathustra",
    publisher:
      'Colloquia Artium, 1 (DOI: 10.61215/ca.2024.1.05, Open Access)',
    city: 'Nagyvárad (Oradea)',
    formattedCitation:
      "Bianca Teodora Băilă (2024): Richard Strauss's philosophical beliefs expressed in his tone poem Also sprach Zarathustra. Colloquia Artium, 1 (DOI: 10.61215/ca.2024.1.05, Open Access).",
    relevanceSummary:
      'Friss, nyílt hozzáférésű zenetudományi tanulmány arról, hogyan fordítja le Richard Strauss Friedrich Nietzsche filozófiai eszméit zenekari formanyelvre, a C-dúr természeti felhangsortól a fúgaszerű tudomány-szakaszon át a feloldatlan C/H bitonális zárókérdésig.',
    laymanSummary:
      'Ebből a friss, ingyen olvasható cikkből megtudhatod, hogyan válik Nietzsche filozófiai könyve lélegzetelállító zenekari filmmé Richard Strauss kezében, a híres napkelte-fanfártól az utolsó, két hangnem között lebegő kérdőjelig.',
    relatedWorkIds: ['strauss-zarathustra'],
    relatedConceptIds: ['node-tone-poem-bitonality-zarathustra'],
  },
  {
    id: 'lehman-2013',
    author: 'Frank Lehman',
    year: 2013,
    title:
      'Hollywood Cadences: Music and the Structure of Cinematic Expectation',
    publisher:
      'Music Theory Online, 19(4) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Frank Lehman (2013): Hollywood Cadences: Music and the Structure of Cinematic Expectation. Music Theory Online, 19(4) (Society for Music Theory, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti kutatás a modern hollywoodi filmzene zárlati fordulatairól, modális-kromatika alapú kadenciáiról és érzelmi várakozás-szervezéséről, amely közvetlen elemzési keretet ad Hans Zimmer szimfonikus-orgonás ostinato-íveihez.',
    laymanSummary:
      'Ha valaha azon gondolkodtál, mitől szökik libabőr a karodra egy nagy filmzenei csúcspontnál, ez a nyílt hozzáférésű tanulmány megmutatja a modern hollywoodi akkordfordulatok és Hans Zimmer érzelmi fokozásainak titkos receptjét.',
    relatedWorkIds: ['zimmer-interstellar', 'williams-star-wars-suite'],
    relatedConceptIds: [
      'node-film-organ-minimalism-zimmer',
      'node-film-leitmotif-adaptive-scoring',
    ],
  },
  {
    id: 'johnston-2014',
    author: 'Blair Johnston',
    year: 2014,
    title:
      "Modal Idioms and Their Rhetorical Associations in Rachmaninoff's Works",
    publisher:
      'Music Theory Online, 20(4) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      "Blair Johnston (2014): Modal Idioms and Their Rhetorical Associations in Rachmaninoff's Works. Music Theory Online, 20(4) (Society for Music Theory, Open Access).",
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi elemzés Rahmanyinov modális fordulatairól, az orosz ortodox egyházi ének és a harangzúgás retorikai jelentésrétegeiről, valamint a mély basszus-ostinatók és sötét akkordtömbök drámai szerepéről az op. 3 No. 2 cisz-moll prelűd világában.',
    laymanSummary:
      'Ez az online elérhető tanulmány elmagyarázza, miért hangzik Rahmanyinov zenéje egyszerre mélyen orosznak, sorszerűnek és templomi harangokhoz hasonlónak: a régi egyházi skálák és a mély zongoraakkordok együtt teremtik meg a cisz-moll prelűd drámáját.',
    relatedWorkIds: ['rachmaninoff-op3-2'],
    relatedConceptIds: ['node-russian-bell-prelude-rachmaninoff'],
  },
  // Wave 33: 16 live-verified Open Access scholarly articles (Antiquity, Medieval, Renaissance, Totentanz, Carmina Burana)
  {
    id: 'rahn-2022',
    author: 'Jay Rahn',
    year: 2022,
    title: 'Was Mesopotamian Tuning Diatonic? A Parsimonious Answer',
    publisher:
      'Music Theory Online, 28(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Jay Rahn (2022): Was Mesopotamian Tuning Diatonic? A Parsimonious Answer. Music Theory Online, 28(1) (Society for Music Theory, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti kutatás az ókori babilóniai és ugariti ékírásos húr- és hangköz-táblák (köztük a hurrita h.6 himnusz) hangolási rendszeréről, igazolva a hétfokú diatonikus kvint-kvart ciklus belső szimmetriáját.',
    laymanSummary:
      'Ez az ingyen olvasható tanulmány bebizonyítja, hogy már 3400 éve, az ókori Mezopotámiában is nagyon hasonló hétfokú skálára hangolták a lírákat, mint amilyet ma a zongora fehér billentyűin hallasz!',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedConceptIds: [
      'node-cuneiform-diatonic-tuning',
      'node-ancient-modal-notation',
    ],
  },
  {
    id: 'nikolsky-2016',
    author: 'Aleksey Nikolsky',
    year: 2016,
    title:
      'Evolution of Tonal Organization in Music Optimizes Neural Mechanisms in Symbolic Encoding of Perceptual Reality. Part-2: Ancient to Seventeenth Century',
    publisher: 'Frontiers in Psychology, 7:211 (Open Access)',
    city: 'Lausanne',
    formattedCitation:
      'Aleksey Nikolsky (2016): Evolution of Tonal Organization in Music Optimizes Neural Mechanisms in Symbolic Encoding of Perceptual Reality. Part-2: Ancient to Seventeenth Century. Frontiers in Psychology, 7:211 (Open Access).',
    relevanceSummary:
      'Átfogó, nyílt hozzáférésű történeti-kognitív zeneelméleti tanulmány a modális hangrendszerek és korai kottaírás fejlődéséről az ókori Mezopotámiától (hurrita himnusz) és a görög-római antikvitástól (Szeikilosz, Meszomédész) a középkori monofóniáig (Hildegárd, Cantigas).',
    laymanSummary:
      'Nagyszabású, szabadon olvasható kutatás arról, hogyan jutott el az emberi hallás és a kottaírás az ókori agyagtábláktól és görög kőoszlopoktól a középkori templomi és udvari dallamokig.',
    relatedWorkIds: [
      'hurrian-hymn-h6',
      'greco-roman-seikilos-mesomedes',
      'hildegard-o-ignis',
      'alfonso-cantigas',
    ],
    relatedConceptIds: [
      'node-cuneiform-diatonic-tuning',
      'node-ancient-modal-notation',
      'node-hildegard-visionary-monophony',
    ],
  },
  {
    id: 'bergua-cavero-2013',
    author: 'Jorge Bergua Cavero és Diana Mathieson',
    year: 2013,
    title:
      'Invention and Imitation: an overview of musical settings of Classical poetry and the rediscovery of Ancient music, from the Middle Ages to the Renaissance',
    publisher: 'Anabases, 18 (OpenEdition Journals, Open Access)',
    city: 'Toulouse',
    formattedCitation:
      'Jorge Bergua Cavero és Diana Mathieson (2013): Invention and Imitation: an overview of musical settings of Classical poetry and the rediscovery of Ancient music, from the Middle Ages to the Renaissance. Anabases, 18 (OpenEdition Journals, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű klasszika-filológiai és zenetörténeti tanulmány az antik görög-római zenei emlékek (Meszomédész himnuszai, Szeikilosz, antik hangszerek és metrika) fennmaradásáról és középkori-reneszánsz újrafelfedezéséről.',
    laymanSummary:
      'Ebből az online elérhető írásból megtudhatod, milyen kalandos utakon maradtak fenn Meszomédész és Szeikilosz antik dallamai, és hogyan hatottak később a középkori és reneszánsz zeneszerzőkre.',
    relatedWorkIds: ['greco-roman-seikilos-mesomedes'],
    relatedConceptIds: [
      'node-ancient-modal-notation',
      'node-roman-hydraulis-acoustics',
    ],
  },
  {
    id: 'campbell-2013',
    author: 'Nathaniel M. Campbell',
    year: 2013,
    title:
      'Imago expandit splendorem suum: Hildegard of Bingen\'s Visio-Theological Designs in the Rupertsberg Scivias Manuscript',
    publisher:
      'Eikón / Imago, 4 (Universidad Complutense de Madrid, Open Access)',
    city: 'Madrid',
    formattedCitation:
      'Nathaniel M. Campbell (2013): Imago expandit splendorem suum: Hildegard of Bingen\'s Visio-Theological Designs in the Rupertsberg Scivias Manuscript. Eikón / Imago, 4 (Universidad Complutense de Madrid, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű médiavisztikai tanulmány Bingeni Szent Hildegárd látomásos teológiájáról, a rupertsbergi műhely kéziratos összművészetéről és a Symphonia szárnyaló egyszólamú szekvenciáinak (O ignis Spiritus Paracliti) szellemi hátteréről.',
    laymanSummary:
      'Szabadon olvasható betekintés Bingeni Szent Hildegárd lenyűgöző kolostori műhelyébe: megértheted belőle, hogyan kapcsolódnak össze látomásai, költészete és égbe szárnyaló dallamai.',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedConceptIds: ['node-hildegard-visionary-monophony'],
  },
  {
    id: 'poirier-quinot-2025',
    author: 'David Poirier-Quinot és Jean-Marc Lyzwa',
    year: 2025,
    title:
      'Vaulted Harmonies: Archaeoacoustic Concert in Notre-Dame de Paris',
    publisher: 'Acoustics, 7(4), 66 (MDPI, Open Access)',
    city: 'Bázel',
    formattedCitation:
      'David Poirier-Quinot, Jean-Marc Lyzwa, Jérôme Mouscadet és Brian F. G. Katz (2025): Vaulted Harmonies: Archaeoacoustic Concert in Notre-Dame de Paris. Acoustics, 7(4), 66 (MDPI, Open Access).',
    relevanceSummary:
      'Friss, nyílt hozzáférésű archeoakusztikai tanulmány a párizsi Notre-Dame 12. századi építési fázisainak virtuális hangtér-rekonstrukciójáról, igazolva, hogyan formálta a kőboltozat utózengése Léonin és Pérotin négyszólamú organum-polifóniáját.',
    laymanSummary:
      'Izgalmas, modern akusztikai időutazás: francia kutatók számítógéppel újjáépítették a 12. századi párizsi Notre-Dame visszhangját, és megmutatták, miért pont ott született meg Pérotin négyszólamú zenéje.',
    relatedWorkIds: ['perotin-viderunt-omnes'],
    relatedConceptIds: [
      'node-roman-hydraulis-acoustics',
      'node-notre-dame-organum',
    ],
  },
  {
    id: 'nunes-le-page-2022',
    author: 'Valérie Nunes-Le Page és Frédéric Billiet',
    year: 2022,
    title:
      'The Past Has Ears at Notre-Dame: interactions between archaeoacoustics and musicology for new interpretation proposals for the polyphonies of Notre-Dame',
    publisher:
      'Musiktheorie - Zeitschrift für Musikwissenschaft / HAL (Open Access)',
    city: 'Párizs',
    formattedCitation:
      'Valérie Nunes-Le Page és Frédéric Billiet (2022): The Past Has Ears at Notre-Dame: interactions between archaeoacoustics and musicology for new interpretation proposals for the polyphonies of Notre-Dame. Musiktheorie / HAL (Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi és archeoakusztikai tanulmány a Notre-Dame-iskola organum-repertoárjának (Pérotin) és a későbbi francia katedrális-polifóniának (Machaut) előadói térkezeléséről, tempójáról és intonációjáról.',
    laymanSummary:
      'Ebből az ingyen elérhető francia kutatásból megtudhatod, hogyan segít a régi templomok akusztikájának vizsgálata abban, hogy ma hitelesebben szólaltassuk meg Pérotin és Machaut középkori műveit.',
    relatedWorkIds: ['perotin-viderunt-omnes', 'machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-notre-dame-organum', 'node-ars-nova-isorhythm'],
  },
  {
    id: 'brea-lopez-2004',
    author: 'Mercedes Brea López',
    year: 2004,
    title: 'Tradiciones que confluyen en las Cantigas de Santa Maria',
    publisher:
      'Alcanate: Revista de estudios Alfonsíes, 4 (Universidad de Sevilla idUS, Open Access)',
    city: 'Sevilla',
    formattedCitation:
      'Mercedes Brea López (2004): Tradiciones que confluyen en las Cantigas de Santa Maria. Alcanate: Revista de estudios Alfonsíes, 4 (Universidad de Sevilla idUS, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű tanulmány X. Alfonz kasztíliai udvarának többkultúrájú (keresztény, mór, szefárd) költői-zenei szintéziséről, a virelai-zajal refrénformáról és a középkori világi-paraliturgikus líra (Cantigas, Codex Buranus) európai kapcsolatairól.',
    laymanSummary:
      'Szabadon hozzáférhető tanulmány arról, hogyan találkozott a középkori Spanyolországban a trubadúrok, az arab zenészek és a vándordiákok zenei világa X. Alfonz király csodás dalaiban.',
    relatedWorkIds: ['alfonso-cantigas', 'carmina-burana-medieval'],
    relatedConceptIds: [
      'node-medieval-secular-cantigas',
      'node-goliard-carmina-burana',
    ],
  },
  {
    id: 'linklater-2000',
    author: 'Christina Linklater',
    year: 2000,
    title:
      'Guillaume de Machaut\'s Messe de Nostre Dame in the context of fourteenth-century polyphonic music for the Mass Ordinary',
    publisher: 'University of Ottawa / uO Research (Open Access)',
    city: 'Ottawa',
    formattedCitation:
      'Christina Linklater (2000): Guillaume de Machaut\'s Messe de Nostre Dame in the context of fourteenth-century polyphonic music for the Mass Ordinary. University of Ottawa / uO Research (Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi forrástanulmány Machaut Messe de Nostre Dame miséjének egységes ciklikus felépítéséről, izoritmikus talea- és color-szerkesztéséről, valamint a 14. századi Ars nova miseordinárium-hagyományáról.',
    laymanSummary:
      'Világos, nyílt hozzáférésű elemzés arról, miért volt korszakalkotó újítás, hogy Machaut a 14. században egyetlen egységes négyszólamú remekműbe foglalta a teljes mise tételeit.',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedConceptIds: ['node-ars-nova-isorhythm'],
  },
  {
    id: 'lehtonen-1996',
    author: 'Tuomas M. S. Lehtonen',
    year: 1996,
    title:
      'Golias, satiiri ja sydänkeskiajan murros: Carmina Burana kulttuurihistoriallisena lähteenä',
    publisher: 'Historiallinen Aikakauskirja, 94 (Open Access / DOI)',
    city: 'Helsinki',
    formattedCitation:
      'Tuomas M. S. Lehtonen (1996): Golias, satiiri ja sydänkeskiajan murros: Carmina Burana kulttuurihistoriallisena lähteenä. Historiallinen Aikakauskirja, 94 (Open Access).',
    relevanceSummary:
      'Történeti-irodalomtudományi elemzés a 13. századi Codex Buranus (Carmina Burana) goliard szatírájáról, Fortuna kerekének szimbolikájáról és a középkori vágánsversek modern kulturális utóéletéről (Carl Orff).',
    laymanSummary:
      'Ebből a kutatásból megismerheted, kik voltak valójában a 13. század szellemes, lázadó vándordiákjai, akiknek a szerencse kerekéről írt verseiből Carl Orff híres műve is kinőtt.',
    relatedWorkIds: ['carmina-burana-medieval', 'orff-carmina-burana'],
    relatedConceptIds: [
      'node-goliard-carmina-burana',
      'node-orff-elemental-ostinato',
    ],
  },
  {
    id: 'greenia-sanchez-2021',
    author: 'George D. Greenia és Xosé Manuel Sánchez Sánchez',
    year: 2021,
    title:
      'The Rattle of Time and Travel: The Acoustics of Medieval Pilgrimage',
    publisher: 'Ad limina, 12 (Open Access / DOI)',
    city: 'Santiago de Compostela',
    formattedCitation:
      'George D. Greenia és Xosé Manuel Sánchez Sánchez (2021): The Rattle of Time and Travel: The Acoustics of Medieval Pilgrimage. Ad limina, 12 (Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű kulturális akusztikai tanulmány a középkori zarándoklatok hangtájáról, a zarándokkórusokról, a kolostori éjszakai virrasztások körtáncairól (Llibre Vermell de Montserrat) és a közösségi ritmus szerepéről.',
    laymanSummary:
      'Izgalmas, ingyen olvasható utazás a középkori zarándokutak hangvilágába: megmutatja, hogyan hangzottak a harangok, a vándordalok és a montserrati kolostor éjszakai körtáncai.',
    relatedWorkIds: ['danse-macabre-medieval'],
    relatedConceptIds: [
      'node-medieval-secular-cantigas',
      'node-danse-macabre-dies-irae',
    ],
  },
  {
    id: 'wibberley-1996',
    author: 'Roger Wibberley',
    year: 1996,
    title: 'Josquin\'s Ave Maria: Musica Ficta versus Mode',
    publisher:
      'Music Theory Online, 2(5) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Roger Wibberley (1996): Josquin\'s Ave Maria: Musica Ficta versus Mode. Music Theory Online, 2(5) (Society for Music Theory, Open Access).',
    relevanceSummary:
      'Klasszikus, nyílt hozzáférésű zeneelméleti elemzés Josquin des Prez Ave Maria ... virgo serena motettájának imitatív szerkezetéről, a reneszánsz modális rendszerről és a musica ficta módosítások gyakorlatáról Josquintől Palestrináig, Bakfarkig és Monteverdiig.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, milyen rejtett szabályok és finom hangmagasság-igazítások (musica ficta) adják Josquin, Palestrina és Bakfark reneszánsz zenéjének különleges, tiszta ragyogását.',
    relatedWorkIds: [
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
      'bakfark-fantasia',
      'monteverdi-orfeo',
    ],
    relatedConceptIds: [
      'node-renaissance-imitative-polyphony',
      'node-renaissance-lute-polyphony',
      'node-seconda-pratica-early-opera',
    ],
  },
  {
    id: 'pahl-2025',
    author: 'Abigail Pahl',
    year: 2025,
    title:
      'After Death He Did Not Die: An Examination of Palestrina\'s Continuing Legacy',
    publisher: 'Musical Offerings, 16(1) (Cedarville University, Open Access)',
    city: 'Cedarville, OH',
    formattedCitation:
      'Abigail Pahl (2025): After Death He Did Not Die: An Examination of Palestrina\'s Continuing Legacy. Musical Offerings, 16(1) (Cedarville University, Open Access).',
    relevanceSummary:
      'Friss, nyílt hozzáférésű zenetudományi tanulmány Palestrina Missa Papae Marcelli miséjéről, a trienti zsinat körüli szövegérthetőségi reformról, Josquin örökségéről és a palestrinai ellenpont évszázados továbbéléséről.',
    laymanSummary:
      'Ebből az új, nyílt hozzáférésű cikkből megértheted, miért tartja a zenetörténet Palestrina miséjét a reneszánsz kóruspolifónia „megmentőjének”, és hogyan tanultak belőle a későbbi nagy mesterek.',
    relatedWorkIds: ['palestrina-missa-papae-marcelli', 'josquin-ave-maria'],
    relatedConceptIds: ['node-renaissance-imitative-polyphony'],
  },
  {
    id: 'wieczorek-2023',
    author: 'Ryszard J. Wieczorek',
    year: 2023,
    title:
      'Music and Patronage in Light of Letters of Dedication: Wacław of Szamotuły, Valentin Bakfark and King Sigismund II Augustus',
    publisher: 'Muzyka, 68(1) (IS PAN, Open Access)',
    city: 'Varsó',
    formattedCitation:
      'Ryszard J. Wieczorek (2023): Music and Patronage in Light of Letters of Dedication: Wacław of Szamotuły, Valentin Bakfark and King Sigismund II Augustus. Muzyka, 68(1) (IS PAN, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű közép-európai reneszánsz zenetörténeti tanulmány Bakfark Bálint krakkói királyi udvari működéséről, 1565-ös krakkói lantkönyvének ajánlásairól és szigorú négyszólamú imitatív fantáziaművészetéről.',
    laymanSummary:
      'Friss, ingyen olvasható kutatás a mi Bakfark Bálintunk európai sikertörténetéről: kiderül belőle, hogyan vált a magyar lantmester a lengyel királyi udvar ünnepelt csillagává.',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedConceptIds: ['node-renaissance-lute-polyphony'],
  },
  {
    id: 'duerhammer-2011',
    author: 'Kristen Duerhammer',
    year: 2011,
    title:
      'Cartesian Mind-Body Separation in the Characters of Monteverdi\'s Orfeo',
    publisher:
      'Nota Bene: Canadian Undergraduate Journal of Musicology, 3(1) (Western University, Open Access)',
    city: 'London, ON',
    formattedCitation:
      'Kristen Duerhammer (2011): Cartesian Mind-Body Separation in the Characters of Monteverdi\'s Orfeo. Nota Bene: Canadian Undergraduate Journal of Musicology, 3(1) (Western University, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi elemzés Claudio Monteverdi 1607-es L\'Orfeo operájának szereplő-dramaturgiájáról, a seconda pratica érzelemkifejező disszonanciáiról és a korai zenedráma retorikai eszközeiről.',
    laymanSummary:
      'Szabadon olvasható tanulmány arról, hogyan formálta meg Monteverdi 1607-ben az első igazán élő, hús-vér operaszereplőket, akiknek minden lelki rezdülését közvetlenül hallod a zenében.',
    relatedWorkIds: ['monteverdi-orfeo'],
    relatedConceptIds: ['node-seconda-pratica-early-opera'],
  },
  {
    id: 'brooks-2003',
    author: 'Erin Brooks',
    year: 2003,
    title:
      'The Dies Irae ("Day of Wrath") and Totentanz ("Dance of Death"): Medieval Themes Revisited in 19th Century Music and Culture',
    publisher:
      'Inquiry: The University of Arkansas Undergraduate Research Journal, 4(1) (ScholarWorks@UARK, Open Access)',
    city: 'Fayetteville, AR',
    formattedCitation:
      'Erin Brooks (2003): The Dies Irae ("Day of Wrath") and Totentanz ("Dance of Death"): Medieval Themes Revisited in 19th Century Music and Culture. Inquiry, 4(1) (ScholarWorks@UARK, Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű kultúr- és zenetörténeti tanulmány a középkori Danse Macabre hagyomány (Llibre Vermell, Holbein) és a gregorián Dies irae szekvencia 19. századi romantikus újjászületéséről, különös tekintettel Liszt Ferenc Totentanzára (S. 126).',
    laymanSummary:
      'Élvezetes, online elérhető áttekintés arról, hogyan vált a középkori haláltánc és a sötét Dies irae gyászdallam Liszt Ferenc egyik legvadabb, leglátványosabb zongoraversenyévé.',
    relatedWorkIds: ['danse-macabre-medieval', 'liszt-totentanz'],
    relatedConceptIds: [
      'node-danse-macabre-dies-irae',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'kertz-welzel-2023',
    author: 'Alexandra Kertz-Welzel',
    year: 2023,
    title: 'Dancing with devils: Carl Orff and National Socialism revisited',
    publisher: 'Nordic Research in Music Education, 4 (Open Access / DOI)',
    city: 'Oslo',
    formattedCitation:
      'Alexandra Kertz-Welzel (2023): Dancing with devils: Carl Orff and National Socialism revisited. Nordic Research in Music Education, 4 (Open Access).',
    relevanceSummary:
      'Korszerű, nyílt hozzáférésű forráskritikai tanulmány Carl Orff 1930-as évekbeli működéséről, a Carmina Burana (1936 - 1937) elementáris ritmikai-szcenikus hatásáról és a mű történelmi kontextusának árnyalt, szakmai megítéléséről.',
    laymanSummary:
      'Őszinte, kiegyensúlyozott modern kutatás Carl Orffról és a Carmina Burana keletkezésének nehéz történelmi koráról, amely segít árnyaltan, tények alapján érteni a művet és alkotóját.',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedConceptIds: ['node-orff-elemental-ostinato'],
  },
  {
    id: 'mccandless-2013',
    author: 'Gregory R. McCandless',
    year: 2013,
    title:
      'Metal as a Gradual Process: Additive Rhythmic Structures in the Music of Dream Theater',
    publisher: 'Music Theory Online, 19(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Gregory R. McCandless (2013): Metal as a Gradual Process: Additive Rhythmic Structures in the Music of Dream Theater. Music Theory Online, 19(2).',
    relevanceSummary:
      'Lektorált, teljes szöveggel olvasható nyílt hozzáférésű zeneelméleti tanulmány a progresszív és thrash metál (köztük a Metallica és a Dream Theater) additív ritmikai folyamatairól, metrikus eltolásairól, valamint a 70-es évek progresszív rockjával (King Crimson, Yes, ELP) és a 20. századi modernista ritmikával (Sztravinszkij, Bartók) fennálló szerkezeti párhuzamairól.',
    laymanSummary:
      'Ingyenesen olvasható egyetemi zeneelméleti cikk arról, hogyan építkeznek a progresszív rock és a metál (köztük a Metallica és a Dream Theater) kiszámíthatatlan, bővülő-szűkülő ritmusai ugyanazzal a logikával, mint Sztravinszkij és Bartók művei.',
    relatedWorkIds: ['stravinsky-sacre', 'bartok-sz106'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'lucas-2018',
    author: 'Olivia R. Lucas',
    year: 2018,
    title:
      '„So Complete in Beautiful Deformity”: Unexpected Beginnings and Rotated Riffs in Meshuggah\'s obZen',
    publisher: 'Music Theory Online, 24(3) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Olivia R. Lucas (2018): „So Complete in Beautiful Deformity”: Unexpected Beginnings and Rotated Riffs in Meshuggah\'s obZen. Music Theory Online, 24(3).',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti elemzés arról, hogyan rétegezi az extrém és polimetrikus metál (különösen a Meshuggah) a szigorú, állandó 4/4-es hipermetrikus dobalapra a különböző ciklusméretű, fáziseltolódó és rotált gitárriffeket, önálló szerkezeti rokonságban Sztravinszkij Tavaszi áldozatának egymásra csúsztatott ostinatóival.',
    laymanSummary:
      'Izgalmas, szabadon olvasható szakcikk arról, hogyan képes egy modern metálzenekar egyetlen nyugodt, egyenletes 4/4-es dobalap fölé olyan eltolódó gitármintákat tenni, amelyek szédítő poliritmikus feszültséget teremtenek.',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'blaszkiewicz-2022',
    author: 'Jacek Blaszkiewicz',
    year: 2022,
    title: 'Verdi, Auber and the Aida-type',
    publisher:
      'Cambridge Opera Journal, 34(2) (Cambridge University Press, Open Access)',
    city: 'Cambridge',
    formattedCitation:
      'Jacek Blaszkiewicz (2022): Verdi, Auber and the Aida-type. Cambridge Opera Journal, 34(2) (Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű operatörténeti tanulmány Giuseppe Verdi Aida (1871) című művének francia grand opéra gyökereiről, a monumentális tablók és a bensőséges egyéni lélektani áriák („Ritorna vincitor!”) kontrasztjáról, valamint az egzotikus zenekari színvilágról.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan ötvözte Verdi az Aidában a monumentális egyiptomi látványoperát a legfinomabb, szívbemarkoló egyéni drámával.',
    relatedWorkIds: ['verdi-aida', 'bizet-carmen-overture-habanera'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'rothstein-2008',
    author: 'William Rothstein',
    year: 2008,
    title: 'Common-tone Tonality in Italian Romantic Opera',
    publisher:
      'Music Theory Online, 14(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'William Rothstein (2008): Common-tone Tonality in Italian Romantic Opera. Music Theory Online, 14(1).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti elemzés a 19. századi olasz romantikus opera (különösen Rossini és Verdi) közös hangon alapuló hangnemváltásairól, nemzeti frázisritmikájáról és drámai tonalitás-dramaturgiájáról.',
    laymanSummary:
      'Ingyenesen olvasható egyetemi tanulmány arról a zseniális olasz operai trükkről, amellyel Rossini és Verdi egyetlen közös hangon és feszes frázisritmuson át képes pillanatok alatt új érzelmi térbe fordítani egy nyitányt vagy áriát.',
    relatedWorkIds: [
      'verdi-aida',
      'rossini-barber-overture',
      'verdi-nabucco-va-pensiero',
    ],
    relatedConceptIds: [
      'node-chromaticism-enharmony-tritone',
      'node-verismo-aria-dramaturgy',
    ],
  },
  {
    id: 'platt-2012',
    author: 'Heather Platt',
    year: 2012,
    title: 'Brahms in the New Century',
    publisher:
      'Music Theory Online, 18(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Heather Platt (2012): Brahms in the New Century. Music Theory Online, 18(2).',
    relevanceSummary:
      'Nyílt hozzáférésű kutatási áttekintés a 21. századi Brahms-elemzés új irányairól, a magyaros (style hongrois) ritmikai-agogikai gesztusok, a metrikus játék és a népi-műzenei kölcsönhatás vizsgálatáról.',
    laymanSummary:
      'Szabadon olvasható modern áttekintés arról, hogyan látja a mai zenetudomány Brahms műhelyét, ritmusjátékait és a magyar tánczene termékeny hatását a műveire.',
    relatedWorkIds: ['brahms-hungarian-dances'],
    relatedConceptIds: [
      'node-verbunkos-cimbalom-kodaly',
      'node-ethnomusicology-folk-research',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'kolkowski-2015',
    author: 'Aleks Kolkowski és Duncan Miller',
    year: 2015,
    title:
      "The Art and Science of Acoustic Recording: Re-enacting Arthur Nikisch and the Berlin Philharmonic Orchestra's landmark 1913 recording of Beethoven's Fifth Symphony",
    publisher: 'Science Museum Group Journal, Issue 03 (Open Access)',
    city: 'London',
    formattedCitation:
      "Aleks Kolkowski és Duncan Miller (2015): The Art and Science of Acoustic Recording: Re-enacting Arthur Nikisch and the Berlin Philharmonic Orchestra's landmark 1913 recording of Beethoven's Fifth Symphony. Science Museum Group Journal, 03.",
    relevanceSummary:
      'Nyílt hozzáférésű hangtörténeti és akusztikai tanulmány a zenetörténet első teljes szimfónia-lemezfelvételéről (Arthur Nikisch és a Berlini Filharmonikusok, 1913), megvilágítva Beethoven V. szimfóniájának korai tempó-, rubato- és zenekari balansz-hagyományait.',
    laymanSummary:
      'Látványos, ingyen olvasható tudományos cikk arról, hogyan vették fel 1913-ban hatalmas réztölcsérekkel a világ legelső teljes szimfónialemezét, éppen Beethoven V. szimfóniájából!',
    relatedWorkIds: ['beethoven-sym5'],
    relatedConceptIds: [
      'node-symphonic-tempo-dramaturgy',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'comen-2018',
    author: 'Craig Comen',
    year: 2018,
    title:
      'Review of Daniel Chua, Beethoven & Freedom (Oxford University Press, 2017) and Naomi Waltham-Smith, Music and Belonging Between Revolution and Restoration (Oxford University Press, 2017)',
    publisher:
      'Music Theory Online, 24(3) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Craig Comen (2018): Review of Daniel Chua, Beethoven & Freedom and Naomi Waltham-Smith, Music and Belonging Between Revolution and Restoration. Music Theory Online, 24(3).',
    relevanceSummary:
      'Nyílt hozzáférésű kritikai tanulmány Beethoven szabadság-dramaturgiájáról, a sötétből a fénybe (per aspera ad astra) ívelő szonáta- és nyitányformáról az Egmont-nyitány (op. 84) és az V. szimfónia (op. 67) esztétikai kontextusában.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan vált Beethoven zenéje a szabadság, a belső küzdelem és a felemelkedés egyetemes hangjává az V. szimfóniában és az Egmont-nyitányban.',
    relatedWorkIds: ['beethoven-egmont', 'beethoven-sym5'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-sonata-slow-intro',
      'node-third-relations-pedal',
    ],
  },
  {
    id: 'bakulina-2017',
    author: 'Ellen Bakulina',
    year: 2017,
    title: 'Canons as Hypermetrical Transitions in Mozart',
    publisher:
      'Music Theory Online, 23(4) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Ellen Bakulina (2017): Canons as Hypermetrical Transitions in Mozart. Music Theory Online, 23(4).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű elemzés Mozart kánon- és fúgatechnikájának hipermetrikus átmenetképző szerepéről: megmutatja, hogyan teremtenek a kontrapunktikus szakaszok könnyed, mégis szigorú formai lendületet a kései bécsi kamarazenében (K. 525) és A varázsfuvola nyitányában (K. 620).',
    laymanSummary:
      'Ingyenesen olvasható zeneelméleti cikk arról, hogyan szövi bele Mozart észrevétlenül a játékos kánonokat és fúgarészleteket a legnépszerűbb dallamaiba, hogy a zene egyszerre legyen fülbemászó és mesteri.',
    relatedWorkIds: ['mozart-eine-kleine', 'mozart-zauberflote-overture'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-fugue-architecture',
      'node-classical-surprise-variation',
    ],
  },
  {
    id: 'durand-2017',
    author: 'Manuel Durand-Barthez',
    year: 2017,
    title: 'Die Zauberflöte : tradition et reflets',
    publisher:
      "Cahiers d'études germaniques, 72 (OpenEdition Journals, Open Access)",
    city: 'Aix-en-Provence',
    formattedCitation:
      "Manuel Durand-Barthez (2017): Die Zauberflöte : tradition et reflets. Cahiers d'études germaniques, 72 (OpenEdition, Open Access).",
    relevanceSummary:
      'Nyílt hozzáférésű kultúr- és operatörténeti tanulmány Mozart és Schikaneder A varázsfuvola (K. 620) című művének felvilágosodás kori, szabadkőműves és bécsi népszínházi gyökereiről, a nyitány hármas szimbolikájától az Éj királynője sötétség-világosság drámájáig.',
    laymanSummary:
      'Szabadon olvasható kultúrtörténeti cikk A varázsfuvola rejtett jelképeiről: hogyan találkozik benne a vidám bécsi tündérmese, a szabadkőműves hármas szám szimbolikája és az Éj királynője drámai alakja.',
    relatedWorkIds: ['mozart-zauberflote-overture', 'mozart-zauberflote-queen'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-sonata-slow-intro',
    ],
  },
  {
    id: 'macneil-2010',
    author: 'Patrick Mac Neil',
    year: 2010,
    title:
      "Diatonicism and Chromaticism in Richard Strauss' Tone-Poem Till Eulenspiegels lustige Streiche",
    publisher: 'University of British Columbia (cIRcle Open Access Repository)',
    city: 'Vancouver',
    formattedCitation:
      "Patrick Mac Neil (2010): Diatonicism and Chromaticism in Richard Strauss' Tone-Poem Till Eulenspiegels lustige Streiche. University of British Columbia (cIRcle, Open Access).",
    relevanceSummary:
      'Teljes szöveggel elérhető nyílt hozzáférésű analitikus tanulmány Richard Strauss Till Eulenspiegel (op. 28) című szimfonikus költeményének szonátarondó-architektúrájáról, a két Till-motívum tematikus átváltozásáról és a diatonikus-kromatikus humor feszültségéről.',
    laymanSummary:
      'Online szabadon olvasható elemzés arról, hogyan meséli el Richard Strauss szavak nélkül, csupán két pimasz dallammag és rafinált akkordváltások segítségével a csínytevő Till Eulenspiegel összes kalandját.',
    relatedWorkIds: ['strauss-till-eulenspiegel'],
    relatedConceptIds: [
      'node-thematic-transformation',
      'node-tone-poem-bitonality-zarathustra',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'grebneva-2018',
    author: 'Iryna Grebneva',
    year: 2018,
    title:
      'The Image of the Violin in the Creative Work of A. Corelli (on the Example of the Concerto Grosso Genre)',
    publisher:
      'Problems of Interaction Between Arts, Pedagogy and the Theory and Practice of Education, 49 (Open Access)',
    city: 'Harkiv',
    formattedCitation:
      'Iryna Grebneva (2018): The Image of the Violin in the Creative Work of A. Corelli (on the Example of the Concerto Grosso Genre). Problems of Interaction Between Arts, Pedagogy and the Theory and Practice of Education, 49 (Open Access).',
    relevanceSummary:
      'Nyílt hozzáférésű vonóstörténeti és stílustani tanulmány Arcangelo Corelli op. 6-os concerto grosso kötetéről: elemzi a két szólóhegedű (concertino) és a ripieno zenekar akusztikai párbeszédét, a barokk vonókezelést és a templomi concerto ünnepélyes formai egyensúlyát.',
    laymanSummary:
      'Ingyenesen letölthető tanulmány arról, hogyan tette Arcangelo Corelli a hegedűt a barokk zenekar csillogó főszereplőjévé az op. 6-os concerti grossi sorozatában.',
    relatedWorkIds: ['corelli-op6-4'],
    relatedConceptIds: [
      'node-concerto-grosso-pastorale',
      'node-string-techniques',
      'node-baroque-ritornello-program-music',
    ],
  },
  {
    id: 'ockelford-2009',
    author: 'Adam Ockelford',
    year: 2009,
    title: 'Zygonic Theory: Introduction, Scope, and Prospects',
    publisher:
      'Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH, Open Access)',
    city: 'Berlin',
    formattedCitation:
      'Adam Ockelford (2009): Zygonic Theory: Introduction, Scope, and Prospects. Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH), doi:10.31751/400.',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti tanulmány a zigónikus (imitációs és ismétlési kapcsolatokra épülő) elemzési modellről, amely többek között Henry Purcell Dido-sirámának (Z. 626) öttütemes kromatikus ground bass szerkezetét és aszimmetrikus vokális fráziseltolódásait világítja meg.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan teremt Purcell elképesztő drámai feszültséget azzal, hogy Dido énekszólamának ívei újra és újra elcsúsznak a mélyben megállíthatatlanul ismétlődő basszusdallamhoz képest.',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-seconda-pratica-early-opera',
    ],
  },
  {
    id: 'shea-2020',
    author: 'Nicholas Shea',
    year: 2020,
    title: 'Descending Bass Schemata and Negative Emotion in Western Song',
    publisher: 'Empirical Musicology Review (Open Access)',
    city: 'Columbus, OH',
    formattedCitation:
      'Nicholas Shea (2020): Descending Bass Schemata and Negative Emotion in Western Song. Empirical Musicology Review, 14(3-4), doi:10.18061/emr.v14i3-4.6790.',
    relevanceSummary:
      'Empirikus, nyílt hozzáférésű zenetudományi vizsgálat az ereszkedő lamento-basszus sémák és a gyász, illetve negatív érzelmi töltet kapcsolatáról a nyugati vokális zenében, kiemelve Purcell Dido-sirámának kromatikus passacaglia-modelljét.',
    laymanSummary:
      'Ingyen olvasható kutatás arról, miért érezzük évszázadok óta azonnal fájdalmasnak és megrendítőnek a félhangonként lefelé lépdelő basszusdallamot (lamento-basszust), amelynek egyik legtisztább csúcsa Purcell Dido-siráma.',
    relatedWorkIds: ['purcell-dido-lament'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-chaconne-vs-passacaglia',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'milella-2022',
    author: 'Francesco Milella',
    year: 2022,
    title:
      'A Mexican Semiramide: García and Rossini in Postcolonial Latin America',
    publisher: 'Cambridge Opera Journal (Cambridge University Press, Open Access)',
    city: 'Cambridge',
    formattedCitation:
      'Francesco Milella (2022): A Mexican Semiramide: García and Rossini in Postcolonial Latin America. Cambridge Opera Journal, doi:10.1017/S0954586722000295.',
    relevanceSummary:
      'Nyílt hozzáférésű operatörténeti tanulmány Gioachino Rossini nemzetközi recepciójáról és az olasz bel canto operanyitány- és formavilág (köztük A sevillai borbély) 19. századi globális diadalútjáról.',
    laymanSummary:
      'Szabadon olvasható operatörténeti cikk arról, hogyan hódította meg Rossini sziporkázó bel canto stílusa Rómától egészen Latin-Amerikáig a 19. század világát.',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'pipas-2025',
    author: 'Francisc-Adrian Pipas',
    year: 2025,
    title:
      'The Violin Solo from the opera „Ciro in Babilonia” by Gioachino Rossini. Stylistic and interpretative analysis',
    publisher:
      'Bulletin of the Transilvania University of Braşov. Series VIII: Performing Arts (Open Access)',
    city: 'Brassó',
    formattedCitation:
      'Francisc-Adrian Pipas (2025): The Violin Solo from the opera „Ciro in Babilonia” by Gioachino Rossini. Stylistic and interpretative analysis. Bulletin of the Transilvania University of Braşov, Series VIII, doi:10.31926/but.pa.2024.17.66.2.12.',
    relevanceSummary:
      'Nyílt hozzáférésű stílus- és előadáselemzés Rossini zenekari hangszereléséről, az operai crescendo felépítéséről és a korai 19. századi olasz hangszeres retorikáról.',
    laymanSummary:
      'Online ingyen olvasható elemzés Rossini hangszerelési műhelytitkairól: hogyan rétegzi egymásra a zenekari színeket és hogyan építi fel védjegyszerű, ellenállhatatlan crescendóit.',
    relatedWorkIds: ['rossini-barber-overture'],
    relatedConceptIds: [
      'node-bolero-ostinato-crescendo',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'robin-2020',
    author: 'Mathilde Robin',
    year: 2020,
    title:
      'Approche narratologique à la transmodalisation de „Carmen”: du récit littéraire à l\'opéra',
    publisher: 'Anales de Filología Francesa (Universidad de Murcia, Open Access)',
    city: 'Murcia',
    formattedCitation:
      'Mathilde Robin (2020): Approche narratologique à la transmodalisation de „Carmen”: du récit littéraire à l\'opéra. Anales de Filología Francesa, doi:10.6018/analesff.401511.',
    relevanceSummary:
      'Nyílt hozzáférésű narratológiai elemzés arról, hogyan válik Prosper Mérimée 1845-ös novellája Bizet, Meilhac és Halévy 1875-ös Carmen operájában merész, közvetlen színpadi realizmussá és ikonikus karakterportrévá a Habanera segítségével.',
    laymanSummary:
      'Szabadon olvasható tanulmány arról, hogyan alakult át Mérimée könyvéből Bizet forradalmi operája, és miért lett Carmen belépő Habanerája az operatörténet egyik legerősebb női portréja.',
    relatedWorkIds: ['bizet-carmen-overture-habanera'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy', 'node-rubato-agogics'],
  },
  {
    id: 'noorduin-2020',
    author: 'Marten Noorduin',
    year: 2020,
    title:
      'Why Do We Need Another Recording of Beethoven\'s Ninth Symphony? Review of Benjamin Zander\'s Recording and Discussion',
    publisher:
      'Nineteenth-Century Music Review (Oxford University Research Archive OA)',
    city: 'Oxford',
    formattedCitation:
      'Marten Noorduin (2020): Why Do We Need Another Recording of Beethoven\'s Ninth Symphony? Review of Benjamin Zander\'s Recording and Discussion. Nineteenth-Century Music Review (ORA OA), doi:10.1017/S1479409820000026.',
    relevanceSummary:
      'Nyílt hozzáférésű forráskritikai és előadástörténeti tanulmány Beethoven IX. szimfóniájának (op. 125) eredeti metronómjelzéseiről, a Scherzo, az Adagio és az Alla Marcia vitatott tempóarányairól, valamint a modern és historikus lemezfelvételek összevetéséről.',
    laymanSummary:
      'Ingyen letölthető oxfordi tanulmány a IX. szimfónia legnagyobb karmesteri vitájáról: tényleg olyan gyorsan képzelte el Beethoven az Örömóda és a lassú tétel tempóját, ahogyan a saját metronómszámai mutatják?',
    relatedWorkIds: ['beethoven-sym9'],
    relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
  },
  {
    id: 'stayer-1995',
    author: 'Jayme Stayer',
    year: 1995,
    title:
      'Bringing Bakhtin to Beethoven: The Ninth Symphony and the Limits of Formalisms',
    publisher: 'Loyola University Chicago eCommons (Open Access)',
    city: 'Chicago, IL',
    formattedCitation:
      'Jayme Stayer (1995): Bringing Bakhtin to Beethoven: The Ninth Symphony and the Limits of Formalisms. Loyola University Chicago eCommons.',
    relevanceSummary:
      'Nyílt hozzáférésű esztétikai és formatani elemzés Beethoven IX. szimfóniájának többszólamú (dialogikus) szerkezetéről, Friedrich Schiller „An die Freude” költeményének operai-kantátaszerű beépítéséről és a finálé műfaji határátlépéséről.',
    laymanSummary:
      'Szabadon olvasható esszé arról, miért robbantotta szét Beethoven IX. szimfóniája a hagyományos szimfonikus szabályokat, amikor emberi hangot és Schiller örömódáját emelte a fináléba.',
    relatedWorkIds: ['beethoven-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-symphonic-passacaglia-variation',
    ],
  },
  {
    id: 'bonomi-2013',
    author: 'Ilaria Bonomi',
    year: 2013,
    title: 'Lingua e drammaturgia nei libretti verdiani',
    publisher:
      'Istituto Lombardo - Accademia di Scienze e Lettere - Incontri di Studio (Open Access)',
    city: 'Milánó',
    formattedCitation:
      'Ilaria Bonomi (2013): Lingua e drammaturgia nei libretti verdiani. Istituto Lombardo - Incontri di Studio, doi:10.4081/incontri.2013.122.',
    relevanceSummary:
      'Nyílt hozzáférésű nyelv- és zenetudományi elemzés Verdi operalibrettóinak verstani és dramaturgiai működéséről, köztük Temistocle Solera Nabucco-szövegének és a „Va, pensiero” dekaszillabusos ritmikájának zenei megformálásáról.',
    laymanSummary:
      'Szabadon olvasható olasz tanulmány arról, hogyan olvad össze Verdi zenéjében a költői versritmus és a szívhez szóló dallam, például a Nabucco híres rabszolgakórusában.',
    relatedWorkIds: ['verdi-nabucco-va-pensiero'],
    relatedConceptIds: ['node-verismo-aria-dramaturgy', 'node-rubato-agogics'],
  },
  {
    id: 'parker-2012',
    author: 'Roger Parker',
    year: 2012,
    title: 'Verdi politico: A Wounded Cliché Regroups',
    publisher: 'Journal of Modern Italian Studies (Taylor & Francis)',
    city: 'London',
    formattedCitation:
      'Roger Parker (2012): Verdi politico: A Wounded Cliché Regroups. Journal of Modern Italian Studies, 17(4), doi:10.1080/1354571X.2012.702581.',
    relevanceSummary:
      'Mérvadó forráskritikai tanulmány Verdi és az olasz Risorgimento viszonyáról: levéltári sajtóforrások alapján pontosítja, hogyan vált a Nabucco „Va, pensiero” kórusa az 1842-es milánói operaházi sikertől eltávolodva csak a későbbi évtizedek emlékezetpolitikájában nemzeti szabadsághimnusszá.',
    laymanSummary:
      'Izgalmas történészi nyomozás arról, mi igaz a „Va, pensiero” legendájából: kiderül, hogyan nőtt egy gyönyörű 1842-es operakórus évtizedek alatt egész Olaszország nem hivatalos szabadságdalává.',
    relatedWorkIds: ['verdi-nabucco-va-pensiero'],
    relatedConceptIds: [
      'node-verismo-aria-dramaturgy',
      'node-baroque-oratorio-chorus-handel',
    ],
  },
  {
    id: 'hussey-2003',
    author: 'William Hussey',
    year: 2003,
    title:
      'Triadic Post-Tonality and Linear Chromaticism in the Music of Dmitri Shostakovich',
    publisher: 'Music Theory Online, 9(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'William Hussey (2003): Triadic Post-Tonality and Linear Chromaticism in the Music of Dmitri Shostakovich. Music Theory Online, 9(1), doi:10.30535/mto.9.1.2.',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti elemzés Dmitrij Sosztakovics poszttonális hármashangzat-kezeléséről, lineáris kromatikájáról és az V. szimfónia (op. 47) harmóniai-formai feszültségíveiről.',
    laymanSummary:
      'Ingyen olvasható elemzés arról, hogyan használ Sosztakovics látszólag ismerős dúr-moll akkordokat mégis borzongatóan modern, feszült és kétértelmű módon az V. szimfóniában.',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: [
      'node-chromaticism-enharmony-tritone',
      'node-axis-system-chromatic-diatonic',
    ],
  },
  {
    id: 'brown-2009',
    author: 'Stephen C. Brown',
    year: 2009,
    title: 'Axis Tonality and Submediant in the Music of Shostakovich',
    publisher:
      'Music Theory Online, 15(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Stephen C. Brown (2009): Axis Tonality and Submediant in the Music of Shostakovich. Music Theory Online, 15(2), doi:10.30535/mto.15.2.2.',
    relevanceSummary:
      'Nyílt hozzáférésű analitikus tanulmány Sosztakovics jellegzetes tengelytonalitásáról, a félhangos (ic1) és kvintes (ic5) sűrítésről, valamint a leszállított modális fokok dramaturgiai szerepéről az V. szimfónia tételeiben.',
    laymanSummary:
      'Szabadon olvasható zeneelméleti cikk Sosztakovics titkos harmóniai ujjlenyomatáról: a szűk félhang-súrlódások és az éles kvintek kettőséről, amelytől az V. szimfónia minden tétele szikrázik a feszültségtől.',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: [
      'node-chromaticism-enharmony-tritone',
      'node-axis-system-chromatic-diatonic',
    ],
  },
  {
    id: 'fairclough-2018',
    author: 'Pauline Fairclough',
    year: 2018,
    title:
      'Was Soviet Music Middlebrow? Shostakovich\'s Fifth Symphony, Socialist Realism, and the Mass Listener in the 1930s',
    publisher: 'Journal of Musicology (University of California Press)',
    city: 'Berkeley, CA',
    formattedCitation:
      'Pauline Fairclough (2018): Was Soviet Music Middlebrow? Shostakovich\'s Fifth Symphony, Socialist Realism, and the Mass Listener in the 1930s. Journal of Musicology, 35(3), doi:10.1525/jm.2018.35.3.336.',
    relevanceSummary:
      'Mérvadó történeti-forráskritikai tanulmány Sosztakovics 1937-es V. szimfóniájának leningrádi keletkezéstörténetéről, a szocialista realizmus követelményei és a közönség megrendült fogadtatása közötti feszültségről, valamint a finálé értelmezési vitáiról.',
    laymanSummary:
      'Hiteles történészi háttérkép 1937 Leningrádjáról: megmutatja, hogyan tudta Sosztakovics az V. szimfóniával egyszerre megmenteni saját életét a diktatúra árnyékában és mélyen megrendíteni a koncertterem közönségét.',
    relatedWorkIds: ['shostakovich-sym5'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-symphonic-tempo-dramaturgy',
    ],
  },
  // Wave 42: 11 live-verified Open Access scholarly & philosophical citations
  {
    id: 'maliniak-2025',
    author: 'Omer Maliniak',
    year: 2025,
    title:
      'The Classical Concerto First-Movement Cadenza: Origins, Growth, Facilitating Factors and the Eventual Decline',
    publisher:
      'Music Theory Online, 31(3) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Omer Maliniak (2025): The Classical Concerto First-Movement Cadenza: Origins, Growth, Facilitating Factors and the Eventual Decline. Music Theory Online, 31(3), doi:10.30535/mto.31.3.5.',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti tanulmány a klasszikus versenymű-kadencia keletkezéséről, a kadenciális 6/4-es megállás dramaturgiájáról, a szólista improvizációs szabadságának csúcspontjáról Mozartnál, majd a 19. századi leírt és elhagyott kadenciák (Dvořák, Rahmanyinov) irányáról.',
    laymanSummary:
      'Ingyen olvasható elemzés arról a mágikus pillanatról, amikor egy versenyműben elhallgat a zenekar, és a szólista egyedül marad a színpadon (kadencia): hogyan született, miért volt Mozartnál szabad rögtönzés, és hogyan alakult át a romantikában.',
    relatedWorkIds: [
      'mozart-piano-concerto-20',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
    ],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-sonata-form-architecture',
    ],
  },
  {
    id: 'leitmeir-2023',
    author: 'Christian Thomas Leitmeir',
    year: 2023,
    title:
      "Creativity, Performance and Problems of Authorship: Clara Schumann's Cadenzas for Mozart's D minor Concerto, K466",
    publisher:
      'Nineteenth-Century Music Review (Cambridge University Press, Open Access)',
    city: 'Cambridge',
    formattedCitation:
      "Christian Thomas Leitmeir (2023): Creativity, Performance and Problems of Authorship: Clara Schumann's Cadenzas for Mozart's D minor Concerto, K466. Nineteenth-Century Music Review, doi:10.1017/S1479409823000046.",
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi tanulmány Mozart d-moll zongoraversenyének (K. 466) eltűnt saját kadenciáiról, valamint Beethoven (WoO 58), Clara Schumann és Johannes Brahms későbbi kadencia-válaszainak szerzői és előadástörténeti kérdéseiről.',
    laymanSummary:
      'Szabadon olvasható zenetörténeti nyomozás arról, miért nem maradtak fenn Mozart saját d-moll kadenciái, és hogyan válaszolt rájuk Beethoven, Clara Schumann és Brahms saját szólókkal.',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-virtuosity-soloist-individualism',
    ],
  },
  {
    id: 'zhou-2012',
    author: 'Wenli Zhou',
    year: 2012,
    title:
      'Piano Variations by Liszt, Lutoslawski, Brahms, and Rachmaninoff on a Theme by Paganini',
    publisher:
      'Rice University Digital Scholarship Archive (Open Access)',
    city: 'Houston, TX',
    formattedCitation:
      'Wenli Zhou (2012): Piano Variations by Liszt, Lutoslawski, Brahms, and Rachmaninoff on a Theme by Paganini. Rice University Digital Scholarship Archive.',
    relevanceSummary:
      'Nyílt hozzáférésű doktori elemzés Paganini 24. (a-moll) caprice-ának tizenhat ütemes témájáról és annak két évszázados variációs utóéletéről Liszt Ferenc, Johannes Brahms, Szergej Rahmanyinov és Witold Lutosławski műhelyében.',
    laymanSummary:
      'Ingyen letölthető tanulmány arról, hogyan vált Paganini egyetlen rövid, pattogós a-moll hegedűdallama kétszáz éven át Liszt, Brahms és Rahmanyinov leghíresebb variációinak alapjává.',
    relatedWorkIds: ['paganini-caprice-24', 'rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'bian-2017',
    author: 'Zhuojun Bian',
    year: 2017,
    title:
      "A Pedagogical Analysis of Dvořák's Cello Concerto in B Minor, Op. 104",
    publisher:
      'University of British Columbia, cIRcle Institutional Repository (Open Access)',
    city: 'Vancouver',
    formattedCitation:
      "Zhuojun Bian (2017): A Pedagogical Analysis of Dvořák's Cello Concerto in B Minor, Op. 104. University of British Columbia (UBC cIRcle).",
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi és előadóművészi elemzés Dvořák h-moll csellóversenyének formai szerkezetéről, a „Lasst mich allein” (op. 82/1) dal idézetéről, Josefina Kaunitzová emlékének szentelt átdolgozott finálékódáról és Hanuš Wihan kadencia-vitájáról.',
    laymanSummary:
      'Szabadon elérhető egyetemi dolgozat Dvořák h-moll csellóversenyének titkairól: hogyan szőtte bele Dvořák beteg szerelme kedvenc dalát, és miért írt csendes, szívszorító búcsút a finálé végére.',
    relatedWorkIds: ['dvorak-cello-concerto'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'chung-1988',
    author: 'So-Ham Kim Chung',
    year: 1988,
    title:
      "An Analysis of Rachmaninoff's Concerto No. 2 in C Minor, Opus 18: Aids Towards Performance",
    publisher:
      'The Ohio State University / OhioLINK ETD Center (Open Access)',
    city: 'Columbus, OH',
    formattedCitation:
      "So-Ham Kim Chung (1988): An Analysis of Rachmaninoff's Concerto No. 2 in C Minor, Opus 18: Aids Towards Performance. The Ohio State University (OhioLINK ETD).",
    relevanceSummary:
      'Nyílt hozzáférésű strukturális és előadóművészi elemzés Rahmanyinov 2. (c-moll) zongoraversenyéről: a nyolc harangütéses nyitány harmóniai logikájáról, a II. tétel c-moll -> E-dúr terc-modulációjáról, a III. tétel fugatójáról és Rahmanyinov saját 1929-es tempóhagyományáról.',
    laymanSummary:
      'Ingyen elérhető elemzés Rahmanyinov 2. zongoraversenyének felépítéséről: megmutatja, hogyan kötődnek össze a nyitó harangütések, az E-dúr éjszakai lassú tétel és a diadalmas C-dúr finálé.',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-russian-bell-prelude-rachmaninoff',
      'node-concerto-double-exposition-cadenza',
    ],
  },
  {
    id: 'turner-2015',
    author: 'George Edgar Turner',
    year: 2015,
    title:
      'Electric Guitar Performance Techniques: Meaning and Identity in Written Discourse',
    publisher:
      'University of Leeds / White Rose eTheses Online (Open Access)',
    city: 'Leeds',
    formattedCitation:
      'George Edgar Turner (2015): Electric Guitar Performance Techniques: Meaning and Identity in Written Discourse. University of Leeds (White Rose eTheses Online).',
    relevanceSummary:
      'Nyílt hozzáférésű populáriszenei és előadástudományi doktori disszertáció az elektromos gitár virtuóz játékmódjainak kulturális jelentéséről, közvetlenül összekötve a 19. századi Paganini-féle szólóhegedű-virtuozitást Jimi Hendrix, a rockgitár-hősök és a modern „shredding” identitásával.',
    laymanSummary:
      'Szabadon olvasható angol egyetemi kutatás arról, hogyan örökölte meg a modern elektromos gitár (Jimi Hendrixtől a mai gitárvirtuózokig) Paganini 200 éves romantikus színpadi hős-szerepét és technikáját.',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'till-2010',
    author: 'Rupert Till',
    year: 2010,
    title:
      'Pop Stars and Idolatry: An Investigation of the Worship of Popular Music Icons, and the Music and Cult of Prince',
    publisher:
      'University of Huddersfield Repository (Open Access)',
    city: 'Huddersfield',
    formattedCitation:
      'Rupert Till (2010): Pop Stars and Idolatry: An Investigation of the Worship of Popular Music Icons, and the Music and Cult of Prince. University of Huddersfield Repository.',
    relevanceSummary:
      'Nyílt hozzáférésű zeneszociológiai tanulmány a modern sztárkultusz, a karizmatikus szólóelőadói ikonográfia és Prince hangszeres-színpadi kultuszának rituális gyökereiről.',
    laymanSummary:
      'Ingyen letölthető tanulmány arról, hogyan működik a modern koncerttermi és popzenei sztárkultusz (például Prince esetében), amelynek gyökerei egészen Paganini és Liszt 19. századi pódium-varázslatáig nyúlnak vissza.',
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'bristow-sep-enlightenment',
    author: 'William Bristow',
    year: 2023,
    title: 'Enlightenment',
    publisher:
      'Stanford Encyclopedia of Philosophy (Stanford University, Open Access)',
    city: 'Stanford, CA',
    formattedCitation:
      'William Bristow (2023): Enlightenment. The Stanford Encyclopedia of Philosophy (Fall 2023 Edition), Stanford University.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű filozófiai enciklopédia-szócikk a 18. századi felvilágosodás eszmetörténetéről, köztük Immanuel Kant 1784-es „Sapere aude!” autonómiakiáltványáról, amely pontosan egy évvel Mozart d-moll zongoraversenyének (1785) bécsi bemutatója előtt fogalmazta meg a modern egyén önállóságát.',
    laymanSummary:
      'Hiteles, szabadon olvasható filozófiai összefoglaló a felvilágosodás koráról és Kant 1784-es szabadság-gondolatáról: segít megérteni, miért éppen 1785-ben vált Mozart zongoristája önálló, kérdező hőssé!',
    relatedWorkIds: ['mozart-piano-concerto-20'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-virtuosity-soloist-individualism',
    ],
  },
  {
    id: 'ginsborg-sep-kant-aesthetics',
    author: 'Hannah Ginsborg',
    year: 2022,
    title: "Kant's Aesthetics and Teleology",
    publisher:
      'Stanford Encyclopedia of Philosophy (Stanford University, Open Access)',
    city: 'Stanford, CA',
    formattedCitation:
      "Hannah Ginsborg (2022): Kant's Aesthetics and Teleology. The Stanford Encyclopedia of Philosophy (Fall 2022 Edition), Stanford University.",
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű filozófiai szócikk Immanuel Kant esztétikájáról (Az ítélőerő kritikája, 1790), a fenséges élményéről és az eredeti zseni fogalmáról, amely a 19. századi romantikus virtuózkultusz (Paganini, Liszt) és a késő romantikus szubjektivitás (Dvořák) elméleti alapját adta.',
    laymanSummary:
      'Ingyen olvasható filozófiai kalauz arról, hogyan született meg 1790 körül a „zseni” és a szubjektív művészi szabadság modern gondolata, amely Paganini és Dvořák korát is áthatotta.',
    relatedWorkIds: ['paganini-caprice-24', 'dvorak-cello-concerto'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'thornton-iep-freud',
    author: 'Stephen Thornton',
    year: 2024,
    title: 'Sigmund Freud',
    publisher:
      'Internet Encyclopedia of Philosophy (Open Access)',
    city: 'Martin, TN',
    formattedCitation:
      'Stephen Thornton (2024): Sigmund Freud. Internet Encyclopedia of Philosophy (ISSN 2161-0002).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű filozófiai-tudománytörténeti szócikk Sigmund Freud munkásságáról, a századforduló mélylélektani fordulatáról (1900, Álomfejtés) és a korai hipnózis-terápiák (Nancy-iskola / Bernheim) kontextusáról, párhuzamban dr. Nyikolaj Dahl Rahmanyinovot meggyógyító 1900-as kezelésével.',
    laymanSummary:
      'Szabadon olvasható áttekintés Freud 1900-as Álomfejtéséről és a lélektan születéséről: segít megérteni azt az izgalmas századfordulós korszakot, amikor Rahmanyinovot hipnoterápia segítette vissza a 2. zongoraverseny megírásához.',
    relatedWorkIds: ['rachmaninoff-piano-concerto-2'],
    relatedConceptIds: ['node-virtuosity-soloist-individualism'],
  },
  {
    id: 'bell-sep-communitarianism',
    author: 'Daniel Bell',
    year: 2024,
    title: 'Communitarianism',
    publisher:
      'Stanford Encyclopedia of Philosophy (Stanford University, Open Access)',
    city: 'Stanford, CA',
    formattedCitation:
      'Daniel Bell (2024): Communitarianism. The Stanford Encyclopedia of Philosophy (Spring 2024 Edition), Stanford University.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű társadalomfilozófiai enciklopédia-szócikk az egyéni autonómia és a közösségi beágyazottság feszültségéről: értelmezési keretet ad a versenymű (egyén vs. zenekari közösség) és a 21. századi egyszemélyes elektronikus loopolás -> kollektív táncparkett visszacsatolásához.',
    laymanSummary:
      'Hiteles filozófiai háttér az egyén és a közösség örök egyensúlyáról: megvilágítja, hogyan kanyarodik vissza a magányos színpadi hős útja a közös zenélés és a közösségi élmény felé.',
    relatedWorkIds: ['mozart-piano-concerto-20', 'dvorak-cello-concerto'],
    relatedConceptIds: [
      'node-concerto-double-exposition-cadenza',
      'node-virtuosity-soloist-individualism',
    ],
  },
  // Wave 43: 11 live-verified Open Access citations (program music, aesthetics, Berlioz, Smetana, Holst, Williams, video game music)
  {
    id: 'kania-2017',
    author: 'Andrew Kania',
    year: 2017,
    title: 'The Philosophy of Music',
    publisher:
      'Stanford Encyclopedia of Philosophy (Stanford University, Open Access)',
    city: 'Stanford, CA',
    formattedCitation:
      'Andrew Kania (2017): The Philosophy of Music. The Stanford Encyclopedia of Philosophy, Stanford University.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneesztétikai összefoglaló a zenei jelentésről, a programzene és az abszolút zene elméleti határairól, valamint arról, hogyan fejez ki érzelmeket és történeteket a szöveg nélküli hangszeres zene.',
    laymanSummary:
      'Ingyen olvasható, közérthető filozófiai kalauz arról a nagy kérdésről, hogyan képes egy szöveg nélküli zenekar történeteket, képeket és mély érzelmeket mesélni.',
    relatedWorkIds: ['berlioz-symphonie-fantastique', 'holst-planets'],
    relatedConceptIds: ['node-program-vs-absolute-music'],
  },
  {
    id: 'gorodeisky-2016',
    author: 'Keren Gorodeisky',
    year: 2016,
    title: '19th Century Romantic Aesthetics',
    publisher:
      'Stanford Encyclopedia of Philosophy (Stanford University, Open Access)',
    city: 'Stanford, CA',
    formattedCitation:
      'Keren Gorodeisky (2016): 19th Century Romantic Aesthetics. The Stanford Encyclopedia of Philosophy, Stanford University.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű filozófiai enciklopédia-szócikk a 19. századi romantikus esztétikáról, a művészi képzelet szabadságáról és a hangszeres zene költői küldetéséről (Berlioz és Smetana eszmei háttere).',
    laymanSummary:
      'Szabadon elérhető filozófiai áttekintés arról, hogyan gondolkodtak a 19. századi romantikus művészek a képzeletről, a természetről és arról, miért válhatott a zene a költészet legmagasabb formájává.',
    relatedWorkIds: [
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'schubert-erlkonig',
    ],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'fodor-2011',
    author: 'Attila Fodor',
    year: 2011,
    title:
      'Eduard Hanslick: „The Beautiful in Music” - An Aesthetics of the Absolute Music',
    publisher:
      'Studia Universitatis Babeș-Bolyai Musica (Open Access)',
    city: 'Kolozsvár (Cluj-Napoca)',
    formattedCitation:
      'Attila Fodor (2011): Eduard Hanslick: „The Beautiful in Music” - An Aesthetics of the Absolute Music. Studia Universitatis Babeș-Bolyai Musica.',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi tanulmány Eduard Hanslick 1854-es „A zenei szépről” (Vom Musikalisch-Schönen) című alapművéről, a „hangzó, mozgó formák” (tönend bewegte Formen) téziséről és a programzenével (Berlioz, Liszt, Smetana) folytatott esztétikai vitájáról.',
    laymanSummary:
      'Ingyen olvasható szakcikk a 19. század leghíresebb zenei vitájáról: kell-e történet a zenéhez (Berlioz, Liszt, Smetana), vagy a zene legszebb önmagában, puszta hangzó formaként (Hanslick és Brahms)?',
    relatedWorkIds: ['berlioz-symphonie-fantastique', 'smetana-moldau'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'lee-2023',
    author: 'Gavin S. K. Lee',
    year: 2023,
    title: 'Global Philosophy of Music: Ji Kang versus Hanslick',
    publisher:
      'Music Theory Online, 29(4) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Gavin S. K. Lee (2023): Global Philosophy of Music: Ji Kang versus Hanslick. Music Theory Online, 29(4).',
    relevanceSummary:
      'Friss, lektorált nyílt hozzáférésű zeneelméleti tanulmány Eduard Hanslick formalizmusának és az abszolút zene koncepciójának globális filozófiai kontextusáról, összevetve az érzelem- és programalapú zeneértelmezésekkel.',
    laymanSummary:
      'Modern, ingyen olvasható zeneelméleti tanulmány arról, hogyan találkozik a nyugati „abszolút zene” elmélete más kultúrák zenefilozófiájával abban a kérdésben, hogy hordoz-e külső jelentést a zene.',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: ['node-program-vs-absolute-music'],
  },
  {
    id: 'salmonson-2019',
    author: 'Hope Salmonson',
    year: 2019,
    title: 'Not Quite Romeo: Berlioz, Smithson and the Unspoken Truth',
    publisher:
      'Nota Bene: Canadian Undergraduate Journal of Musicology (Western University, Open Access)',
    city: 'London, ON',
    formattedCitation:
      'Hope Salmonson (2019): Not Quite Romeo: Berlioz, Smithson and the Unspoken Truth. Nota Bene (Western University).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi elemzés Hector Berlioz és Harriet Smithson életrajzi kapcsolatáról, a shakespeare-i képzelet szerepéről és az 1830-as Fantasztikus szimfónia idée fixe dramaturgiájáról.',
    laymanSummary:
      'Olvasmányos, szabadon hozzáférhető tanulmány arról a viharos párizsi szerelemről (Berlioz és az ír színésznő, Harriet Smithson), amelyből a Fantasztikus szimfónia öt álma megszületett.',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'santoso-2023',
    author: 'Mario Santoso',
    year: 2023,
    title: "Evaluation of the Idiosyncratic Style in Berlioz's Music",
    publisher:
      'Jurnal Seni Musik (Universitas Pelita Harapan, Open Access)',
    city: 'Tangerang',
    formattedCitation:
      "Mario Santoso (2023): Evaluation of the Idiosyncratic Style in Berlioz's Music. Jurnal Seni Musik.",
    relevanceSummary:
      'Nyílt hozzáférésű elemzés Hector Berlioz egyéni szimfonikus stílusjegyeiről, aszimmetrikus dallamszerkesztéséről, forradalmi hangszereléséről és a Fantasztikus szimfónia tematikus transzformációiról.',
    laymanSummary:
      'Ingyen elérhető zenei elemzés arról, miért hangzott Hector Berlioz zenekara 1830-ban olyan merésznek és különlegesnek kortársai fülében, és milyen trükkökkel festett új hangszíneket.',
    relatedWorkIds: ['berlioz-symphonie-fantastique'],
    relatedConceptIds: [
      'node-thematic-transformation',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'doge-2018',
    author: 'Klaus Döge',
    year: 2018,
    title:
      'Natur - Kontrapunkt - Rezeption: Zu Smetanas Symphonischer Dichtung Aus Böhmens Hain und Flur',
    publisher:
      'Musicologica Olomucensia (Palacký University Olomouc, Open Access)',
    city: 'Olomouc',
    formattedCitation:
      'Klaus Döge (2018): Natur - Kontrapunkt - Rezeption: Zu Smetanas Symphonischer Dichtung Aus Böhmens Hain und Flur. Musicologica Olomucensia.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zenetudományi tanulmány Bedřich Smetana Hazám (Má vlast) ciklusának természetfestő programzenei nyelvezetéről, szigorú szimfonikus kontrapunktjáról és közép-európai recepciójáról.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan egyesíti Smetana a Hazám ciklusban (amelynek a Moldva is része) a festői cseh természetképeket a fegyelmezett, mesteri zenekari szerkezettel.',
    relatedWorkIds: ['smetana-moldau'],
    relatedConceptIds: [
      'node-program-vs-absolute-music',
      'node-war-of-romantics',
    ],
  },
  {
    id: 'veenstra-2017',
    author: 'E. J. Veenstra',
    year: 2017,
    title:
      'Het menselijke karakter van „Mars: the Bringer of War” en „Venus: the Bringer of Peace” in Gustav Holsts The Planets',
    publisher:
      'Utrecht University Repository (Open Access)',
    city: 'Utrecht',
    formattedCitation:
      'E. J. Veenstra (2017): Het menselijke karakter van „Mars: the Bringer of War” en „Venus: the Bringer of Peace” in Gustav Holsts The Planets. Utrecht University Open Access.',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi dolgozat Gustav Holst A bolygók című szvitjének emberi-asztrológiai karakterábrázolásáról, a Mars 5/4-es gépesített ostinatójáról és a Vénusz gyógyító harmóniai kontrasztjáról.',
    laymanSummary:
      'Ingyen elérhető elemzés arról, hogyan fest meg Gustav Holst A bolygók első két tételében két szélsőséges emberi archetípust: a Mars könyörtelen dobogását és a Vénusz békéjét.',
    relatedWorkIds: ['holst-planets'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-passacaglia-ostinato',
    ],
  },
  {
    id: 'lisi-2026',
    author: 'Giancarlo Lisi',
    year: 2026,
    title:
      'Semiotic Gender Tropes in the Musical Leitmotifs of Star Wars',
    publisher:
      'University of Auckland ResearchSpace (Open Access)',
    city: 'Auckland',
    formattedCitation:
      'Giancarlo Lisi (2026): Semiotic Gender Tropes in the Musical Leitmotifs of Star Wars. University of Auckland ResearchSpace.',
    relevanceSummary:
      'Friss, nyílt hozzáférésű zeneszemiotikai kutatás John Williams Star Wars-vezérmotívumainak (Luke, Leia, Birodalmi induló, Yoda) hangszínbeli, intervallum- és harmóniai kódjairól, valamint a romantikus operahagyomány továbbéléséről.',
    laymanSummary:
      'Friss, ingyen olvasható kutatás arról, milyen dallamugrásokkal, hangszerekkel és harmóniai kódokkal építi fel John Williams a Star Wars legismertebb szereplőinek zenei személyiségét.',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  {
    id: 'atkinson-2019',
    author: 'Sean Atkinson',
    year: 2019,
    title:
      'Soaring Through the Sky: Topics and Tropes in Video Game Music',
    publisher:
      'Music Theory Online, 25(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Sean Atkinson (2019): Soaring Through the Sky: Topics and Tropes in Video Game Music. Music Theory Online, 25(2).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti tanulmány a klasszikus szimfonikus toposzok (repülés, hősi fanfár, líd csoda-harmóniák) továbbéléséről Holst és John Williams filmzenéjétől a modern videójáték-partitúrákig (Zelda, Final Fantasy).',
    laymanSummary:
      'Izgalmas, szabadon olvasható cikk arról, hogyan örökölték meg a modern videójátékok szimfonikus zenéi (Zelda, Final Fantasy) a klasszikus koncerttermek és filmzenék hősi, repülős és mesebeli zenei fordulatait!',
    relatedWorkIds: ['holst-planets', 'williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  {
    id: 'medina-gray-2019',
    author: 'Elizabeth Medina-Gray',
    year: 2019,
    title: 'Analyzing Modular Smoothness in Video Game Music',
    publisher:
      'Music Theory Online, 25(3) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Elizabeth Medina-Gray (2019): Analyzing Modular Smoothness in Video Game Music. Music Theory Online, 25(3).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti elemzés a 21. századi adaptív, moduláris videójáték-partitúrák (köztük Austin Wintory Journey és modern szimfonikus játékzenék) zökkenőmentes rétegváltásairól és dinamikus vezérmotívum-hálójáról.',
    laymanSummary:
      'Ingyen letölthető szakcikk arról a lenyűgöző zenei technikáról, ahogyan a mai videójátékok szimfonikus zenéje valós időben, észrevétlenül alkalmazkodik a játékos minden döntéséhez.',
    relatedWorkIds: ['williams-star-wars-suite'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  // Wave 44: 16 live-verified Open Access scholarly & music-theory citations (Hatáslánc #17)
  {
    id: 'coca-2010',
    author: 'Gabriela Coca',
    year: 2010,
    title:
      'Musical Sensibility of the Balladic in the Lieds of Franz Schubert: Erlkönig, Op. 1',
    publisher:
      'Studia Universitatis Babeş-Bolyai Musica (Open Access)',
    city: 'Cluj-Napoca',
    formattedCitation:
      'Gabriela Coca (2010): Musical Sensibility of the Balladic in the Lieds of Franz Schubert: Erlkönig, Op. 1. Studia Universitatis Babeş-Bolyai Musica.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti elemzés Franz Schubert A rémkirály (op. 1, D. 328) átkomponált (durchkomponiert) balladai dramaturgiájáról, a négy szereplő hangszín- és hangnem-karakterizálásáról, valamint a zongorai ostinato-vágta drámai szerepéről.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan teremtett a tizennyolc éves Schubert egyetlen énekesből és zongorából négy különböző szereplős, hátborzongató éjszakai zenedrámát Goethe balladájából.',
    relatedWorkIds: ['schubert-erlkonig'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-chromaticism-enharmony-tritone',
    ],
  },
  {
    id: 'loges-2021',
    author: 'Natasha Loges',
    year: 2021,
    title:
      'Epistemologische Zyklen durchbrechen. Geschichte, Theorie und Aufführung in Schuberts Winterreise',
    publisher:
      'Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH, Open Access)',
    city: 'Berlin',
    formattedCitation:
      'Natasha Loges (2021): Epistemologische Zyklen durchbrechen. Geschichte, Theorie und Aufführung in Schuberts Winterreise. Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zenetudományi tanulmány Franz Schubert Téli utazás (D. 911) című dalciklusának előadástörténetéről, elméleti értelmezéseiről és a 19. századi dalciklus-esztétika modern újragondolásáról.',
    laymanSummary:
      'Ingyen elérhető tanulmány, amely összeköti Schubert Téli utazásának zenei szerkezetét, romantikus iróniáját és azt, hogyan keltik életre az énekesek ezt a 24 dalos belső téli utazást.',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: ['node-romantic-lied-durchkomponiert'],
  },
  {
    id: 'rusch-2014',
    author: 'René Rusch',
    year: 2014,
    title:
      'Review of Lauri Suurpää, Death in Winterreise: Musico-Poetic Associations in Schubert\'s Song Cycle',
    publisher:
      'Music Theory Online (MTO), 20(3) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'René Rusch (2014): Review of Lauri Suurpää, Death in Winterreise: Musico-Poetic Associations in Schubert\'s Song Cycle. Music Theory Online, 20(3).',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti esszé a szöveg és zene mélyrétegi kapcsolatáról Schubert Téli utazásában: hogyan tükrözik a dúr-moll fénytörések, a kromatikus vándorlépések és a záró kvintburdon az elszigeteltség és elmúlás dramaturgiáját.',
    laymanSummary:
      'Könnyen elérhető elemzés arról, hogyan válik Schubert Téli utazásában a jég, a szél és a dúr-moll hangnemváltás a magányos vándor belső lelkiállapotának tükörképévé.',
    relatedWorkIds: ['schubert-winterreise'],
    relatedConceptIds: [
      'node-romantic-lied-durchkomponiert',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'rothstein-2005',
    author: 'William Rothstein',
    year: 2005,
    title: 'Like Falling off a Log: Rubato in Chopin\'s Nocturnes?',
    publisher:
      'Music Theory Online (MTO), 11(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'William Rothstein (2005): Like Falling off a Log: Rubato in Chopin\'s Nocturnes? Music Theory Online, 11(1).',
    relevanceSummary:
      'Klasszikus, lektorált, nyílt hozzáférésű elemzés Frédéric Chopin noktürnjeinek tempo rubato gyakorlatáról, az olasz bel canto operaénekléshez fűződő viszonyáról, valamint a stabil bal kéz és a szabadon lélegző jobb kéz egyensúlyáról.',
    laymanSummary:
      'Élvezetes, szabadon olvasható szakcikk Chopin híres rubatójáról: elmagyarázza, hogyan tartja a bal kéz biztosan a tempót, miközben a jobb kéz operaénekesként lélegzik és díszít a noktürnökben.',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto', 'node-rubato-agogics'],
  },
  {
    id: 'lehner-2010',
    author: 'Michael Lehner',
    year: 2010,
    title:
      '»So fängt nur Chopin an, ... so schließt nur er«. Initial- und Finalgesten in Chopins Klaviermusik',
    publisher:
      'Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH, Open Access)',
    city: 'Berlin',
    formattedCitation:
      'Michael Lehner (2010): »So fängt nur Chopin an, ... so schließt nur er«. Initial- und Finalgesten in Chopins Klaviermusik. Zeitschrift der Gesellschaft für Musiktheorie (ZGMTH).',
    relevanceSummary:
      'Nyílt hozzáférésű zeneelméleti tanulmány Chopin zongoraműveinek jellegzetes nyitó- és zárógesztusairól (Initial- und Finalgesten), köztük az op. 9 noktürnök Picardiai terces elhalásáról és senza tempo kadencia-zárásairól.',
    laymanSummary:
      'Ingyen olvasható elemzés arról, miért ismerhető fel Chopin zongorazenéje már az első két ütemből és a különleges, elhaló vagy csillogó befejezéseiből.',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto'],
  },
  {
    id: 'unlu-dinc-2024',
    author: 'Levent Ünlü, Ayşegül Dinç',
    year: 2024,
    title:
      'An Analysis of F. Chopin\'s Music Language in Terms of Melody, Harmony and Rhythm',
    publisher:
      'Studia Universitatis Babeş-Bolyai Musica (Open Access)',
    city: 'Cluj-Napoca',
    formattedCitation:
      'Levent Ünlü, Ayşegül Dinç (2024): An Analysis of F. Chopin\'s Music Language in Terms of Melody, Harmony and Rhythm. Studia Universitatis Babeş-Bolyai Musica.',
    relevanceSummary:
      'Friss, nyílt hozzáférésű zeneelméleti áttekintés Chopin dallamalkotásáról, kromatikus harmóniáiról, poliritmikus díszítéseiről és zongorai frazírozásáról, különös tekintettel a noktürn-műfaj sajátosságaira.',
    laymanSummary:
      'Áttekinthető, friss szakcikk arról, miből áll össze Chopin összetéveszthetetlen zongoranyelve a gyöngyöző díszítőfutamoktól a lágy kromatikus akkordokig.',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedConceptIds: ['node-nocturne-rubato-belcanto'],
  },
  {
    id: 'vejvodova-2019',
    author: 'Veronika Vejvodová',
    year: 2019,
    title:
      'Antonín Dvořák in the Notes of the Traveller Josef Kořenský and Czech Society in America in 1893',
    publisher:
      'Musicalia (National Museum, Prague, Open Access)',
    city: 'Prága',
    formattedCitation:
      'Veronika Vejvodová (2019): Antonín Dvořák in the Notes of the Traveller Josef Kořenský and Czech Society in America in 1893. Musicalia, National Museum Prague.',
    relevanceSummary:
      'A prágai Nemzeti Múzeum nyílt hozzáférésű forrástanulmánya Antonín Dvořák 1893-as amerikai tartózkodásáról, a New York-i és spillville-i cseh közösség tapasztalatairól, valamint a IX. („Az Újvilágból”) szimfónia születési közegéről.',
    laymanSummary:
      'Hiteles történelmi betekintés Dvořák 1893-as amerikai mindennapjaiba: hogyan találkozott az új kontinens élménye a cseh hazavágyódással az Újvilág-szimfónia keletkezésekor.',
    relatedWorkIds: ['dvorak-sym9'],
    relatedConceptIds: [
      'node-sonata-form-architecture',
      'node-thematic-transformation',
      'node-ethnomusicology-folk-research',
    ],
  },
  {
    id: 'schick-1994',
    author: 'Hartmut Schick',
    year: 1994,
    title:
      'What\'s American About Dvořák\'s \'American\' Quartet and Quintet?',
    publisher:
      'LMU Open Access (Ludwig-Maximilians-Universität München)',
    city: 'München',
    formattedCitation:
      'Hartmut Schick (1994): What\'s American About Dvořák\'s \'American\' Quartet and Quintet? LMU Open Access, München.',
    relevanceSummary:
      'Kritikus forrástanulmány Dvořák 1893-as amerikai korszakának stiláris gyökereiről: megvizsgálja, hol válik el és hol fonódik össze az afroamerikai spirituálék és őslakos énekek pentatóniája Dvořák saját cseh-szláv népzenei nyelvezetével.',
    laymanSummary:
      'Izgalmas, kétkedő szakértői írás arról a híres kérdésről, hogy Dvořák amerikai művei (köztük az Újvilág-szimfónia) valójában mennyire „amerikaiak” és mennyire cseh szívűek.',
    relatedWorkIds: ['dvorak-sym9'],
    relatedConceptIds: [
      'node-ethnomusicology-folk-research',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'dayan-2009',
    author: 'Peter Dayan',
    year: 2009,
    title: 'Truth in Art, and Erik Satie\'s Judgement',
    publisher:
      'Nineteenth-Century Music Review (Edinburgh Research Explorer OA)',
    city: 'Edinburgh',
    formattedCitation:
      'Peter Dayan (2009): Truth in Art, and Erik Satie\'s Judgement. Nineteenth-Century Music Review (Edinburgh Research Explorer OA).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi és esztétikai tanulmány Erik Satie antiromantikus fordulatáról, a Három Gymnopédie mozdulatlan, szoborszerű időkezeléséről, valamint a későbbi bútorzene (musique d\'ameublement) filozófiai jelentőségéről.',
    laymanSummary:
      'Szabadon letölthető tanulmány arról, hogyan fordított hátat a különc Erik Satie a hangos romantikus pátosznak, és miért lett egyszerű zongorazenéje a 20. századi modernizmus egyik legfontosabb kulcsa.',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
    ],
  },
  {
    id: 'marion-2007',
    author: 'Gregory J. Marion',
    year: 2007,
    title: 'Debussy and Recollection: trois aperçus',
    publisher:
      'Music Theory Online (MTO), 13(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Gregory J. Marion (2007): Debussy and Recollection: trois aperçus. Music Theory Online, 13(1).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti tanulmány Claude Debussy formai emlékezet-kezeléséről, a régi francia clavecin-örökség (Suite bergamasque) és a nagyzenekari szimfonikus építészet (La mer) rejtett motivikus hálójáról.',
    laymanSummary:
      'Szabadon olvasható szakcikk arról, hogyan sző Claude Debussy a régi francia táncokból (Clair de lune) és a tengeri hullámzásból (La mer) láthatatlanul összefüggő zenei emlék-hálót.',
    relatedWorkIds: ['debussy-suite-bergamasque', 'debussy-la-mer'],
    relatedConceptIds: ['node-impressionist-timbre-whole-tone'],
  },
  {
    id: 'mcfarland-2009',
    author: 'Mark McFarland',
    year: 2009,
    title:
      'Review of Jeremy Day-O\'Connell, Pentatonicism from the Eighteenth Century to Debussy',
    publisher:
      'Music Theory Online (MTO), 15(2) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Mark McFarland (2009): Review of Jeremy Day-O\'Connell, Pentatonicism from the Eighteenth Century to Debussy. Music Theory Online, 15(2).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zeneelméleti tanulmány az ötfokú (pentaton) hangkészlet történeti útjáról és szerepéről Claude Debussy műveiben, beleértve az 1889-es párizsi világkiállítás jávai gamelán-élményének hatását.',
    laymanSummary:
      'Ingyen olvasható elemzés arról, hogyan szabadította ki Debussy az ötfokú (pentaton) dallamokat és az 1889-es párizsi világkiállításon hallott jávai gamelán hangzását a nyugati zenében.',
    relatedWorkIds: ['debussy-suite-bergamasque', 'debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
  {
    id: 'stankis-2015',
    author: 'Jessica E. Stankis',
    year: 2015,
    title:
      'Maurice Ravel\'s „Color Counterpoint” through the Perspective of Japonisme',
    publisher:
      'Music Theory Online (MTO), 21(1) (Society for Music Theory, Open Access)',
    city: 'Bloomington, IN',
    formattedCitation:
      'Jessica E. Stankis (2015): Maurice Ravel\'s „Color Counterpoint” through the Perspective of Japonisme. Music Theory Online, 21(1).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű elemzés a századfordulós párizsi japonisme (Hokusai és Hiroshige fametszet-esztétikája) és az áttetsző, többrétegű zenekari „szín-ellenpont” (color counterpoint) kapcsolatáról Debussy és Ravel művészetében.',
    laymanSummary:
      'Különleges, ingyen olvasható tanulmány arról, hogyan inspirálták a japán fametszetek (mint Hokusai Nagy hulláma A tenger borítóján) a francia zeneszerzők áttetsző, többrétegű zenekari hangszíneit.',
    relatedWorkIds: ['debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'taylor-hurley-2015',
    author: 'Hollis Taylor, Andrew Wright Hurley',
    year: 2015,
    title: 'Music and Environment: Registering Contemporary Convergences',
    publisher:
      'Journal of Music Research Online (JMRO, Open Access)',
    city: 'Sydney',
    formattedCitation:
      'Hollis Taylor, Andrew Wright Hurley (2015): Music and Environment: Registering Contemporary Convergences. Journal of Music Research Online (JMRO).',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű tanulmány az ekomuzikológia, R. Murray Schafer hangtáj-ökológiája (soundscape ecology), Olivier Messiaen madárdal-kutatásai és a 21. századi aktív természethallgatás összefonódásáról.',
    laymanSummary:
      'Szabadon olvasható bevezető abba, hogyan kutatják a modern zenetudósok a természet hangjait, a madárdalt (Messiaen) és a minket körülvevő hangtáj védelmét (R. Murray Schafer).',
    relatedWorkIds: [],
    relatedConceptIds: ['node-ambient-soundscape-active-listening'],
  },
  {
    id: 'garcia-quinones-2022',
    author: 'Marta García Quiñones',
    year: 2022,
    title: 'John T. Lysaker, Brian Eno\'s Ambient 1: Music for Airports',
    publisher:
      'Transposition. Musique et sciences sociales (OpenEdition, Open Access)',
    city: 'Párizs',
    formattedCitation:
      'Marta García Quiñones (2022): John T. Lysaker, Brian Eno\'s Ambient 1: Music for Airports. Transposition. Musique et sciences sociales (OpenEdition).',
    relevanceSummary:
      'Nyílt hozzáférésű zenetudományi elemzés Erik Satie bútorzenéje (musique d\'ameublement), Brian Eno 1978-as Ambient 1: Music for Airports kiáltványa és a kortárs figyelem-ökológia (figyelmes hallgatás vs. passzív háttérzene) feszültségéről.',
    laymanSummary:
      'Gondolatébresztő, ingyen olvasható írás arról a 21. századi kérdésről, amely Erik Satie-tól Brian Enón át a mai Spotify-lejátszási listákig ível: mikor segít az ambient igazán elmélyülni, és mikor válik puszta háttérzajjá?',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: ['node-ambient-soundscape-active-listening'],
  },
  {
    id: 'lundblad-2022',
    author: 'Jonas Lundblad',
    year: 2022,
    title:
      'Deleuze reads Messiaen: Durations and birdsong becoming philosophy',
    publisher:
      'Svensk tidskrift för musikforskning / Swedish Journal of Music Research (Open Access)',
    city: 'Stockholm',
    formattedCitation:
      'Jonas Lundblad (2022): Deleuze reads Messiaen: Durations and birdsong becoming philosophy. Swedish Journal of Music Research.',
    relevanceSummary:
      'Lektorált, nyílt hozzáférésű zenetudományi-filozófiai tanulmány Olivier Messiaen madárdal-kottázásairól (Catalogue d\'oiseaux), az időtartamok felszabadításáról és a természeti hangszín 20. századi filozófiájáról.',
    laymanSummary:
      'Izgalmas, szabadon olvasható cikk arról, hogyan jegyezte le Olivier Messiaen erdőkben-mezőkön a madarak valódi énekét, és hogyan formált belőle merészen modern, természetközeli zongorazenét.',
    relatedWorkIds: [],
    relatedConceptIds: [
      'node-ambient-soundscape-active-listening',
      'node-impressionist-timbre-whole-tone',
    ],
  },
  {
    id: 'omt-collections-2021',
    author: 'Megan Lavengood et al. (Open Music Theory v2)',
    year: 2021,
    title:
      'Collections (Pentatonic, Whole-Tone, Octatonic, Hexatonic) & Diatonic Modes',
    publisher: 'Open Music Theory v2 (VIVA Pressbooks, Open Access)',
    city: 'Fairfax, VA',
    formattedCitation:
      'Megan Lavengood et al. (2021): Collections (Pentatonic, Whole-Tone, Octatonic, Hexatonic) & Diatonic Modes. Open Music Theory v2 (VIVA Pressbooks).',
    relevanceSummary:
      'Nyílt forráskódú egyetemi zeneelméleti tankönyvfejezetek a nem-funkcionális hangkészletekről (pentaton, egészhangú / whole-tone, oktatonikus skálák) és a diatonikus módusokról, közvetlen Claude Debussy és Erik Satie kottapéldákkal.',
    laymanSummary:
      'Világos, ingyen elérhető online tankönyvfejezetek hangzó példákkal, amelyekből könnyedén megértheted, hogyan szólnak Debussy álomszerű egészhangú és ötfokú hangsorai.',
    relatedWorkIds: ['debussy-suite-bergamasque', 'debussy-la-mer'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-modal-scales-phrygian-acoustic',
    ],
  },
];

export const KNOWLEDGE_NODES: readonly KnowledgeNode[] = [
  {
    id: 'node-passacaglia-ostinato',
    pillarId: 'form-architecture',
    title: 'Passacaglia és ritmikai ostinato',
    summary:
      'Makacsul visszatérő basszus- vagy ritmusmodell, amely szilárd tengelyként hordozza a felette kibontakozó variációs ívet.',
    deepExplanation:
      'Az ostinato (olaszul makacs) elve egyszerre teremt kiszámíthatóságot és kumulatív feszültséget. Bach BWV 582-es művében a nyolcütemes melodikus basszus húsz variáción át marad érintetlen formai egység, még akkor is, amikor regisztert vált vagy arpeggióba rejtőzik. Beethoven VII. szimfóniájának a-moll Allegretto tételében ugyanez az építőelv már nemcsak melodikus basszusként, hanem állandósult daktilikus-spondeusi ritmusképletként szervez meg egy teljes szimfonikus tételt.',
    laymanExplanation:
      'Az ostinato olyan, mint egy rendíthetetlen pillérsor: ugyanaz a basszus- vagy ritmuslépés tér vissza újra és újra, miközben körülötte minden emeleten egyre gazdagabb díszítés és erősebb érzelmi hullámzás épül fel.',
    relatedWorkIds: [
      'bach-bwv582',
      'beethoven-sym7',
      'brahms-sym4',
      'leontovych-carol',
      'purcell-dido-lament',
      'holst-planets',
    ],
    relatedSectionIds: [
      'bwv582-passacaglia',
      'sym7-mvt2',
      'brahms4-mvt4',
      'leontovych-carol-full',
      'purcell-dido-lament-full',
      'holst-planets-mars',
      'holst-planets-saturn',
    ],
    citationIds: [
      'williams-2003',
      'stauffer-2024',
      'rosen-1977',
      'frisch-2003',
      'peach-2015',
      'ockelford-2009',
      'shea-2020',
      'veenstra-2017',
    ],
  },
  {
    id: 'node-double-fugue-permutation',
    pillarId: 'form-architecture',
    title: 'Kettősfúga, fugato és permutációs kontrapunkt',
    summary:
      'Egyenrangú szólamok szigorú imitációs szövete, amelyben a téma és ellentémái helyet cserélve világítják meg egymást.',
    deepExplanation:
      'Bach Thema fugatum tételében az ostinato első fele főtémává alakul, és két állandó ellentémával hármas fordítható kontrapunktot alkot: bármelyik szólam kerülhet alulra vagy felülre harmonikus hiba nélkül. Beethoven a VII. szimfónia Allegretto tételének közepén pianissimo vonós fugatóval sűríti a drámát, Liszt a h-moll szonáta III. pillérében szarkasztikus b-moll fúgával indítja a visszatérést, Mahler az V. szimfónia Rondo-Finale tételében kettős fúga-epizódokkal fokozza a diadalt, Bartók pedig az Sz. 106 nyitótételében a kvintkör két irányába nyíló legyező-fúgát szerkeszt.',
    laymanExplanation:
      'A fúgában nem egyetlen főszólamot kísérnek a többiek, hanem minden szólam önálló szereplőként adja tovább ugyanazt a gondolatot, mint egy fegyelmezett, egyre sűrűsödő beszélgetésben.',
    relatedWorkIds: [
      'bach-bwv582',
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'mahler-sym5',
      'bartok-sz106',
    ],
    relatedSectionIds: [
      'bwv582-fuga',
      'sym7-mvt2',
      'liszt-s178-fugato-coda',
      'mahler5-mvt5',
      'sz106-mvt1',
    ],
    citationIds: ['williams-2003', 'stauffer-2024', 'lendvai-1955', 'marlowe-2020'],
  },
  {
    id: 'node-sonata-slow-intro',
    pillarId: 'form-architecture',
    title: 'Monumentális lassú bevezetés és szonátaforma',
    summary:
      'A klasszikus szonáta drámai kapuzata, amely már a főtéma megszületése előtt kijelöli az egész mű hangnemi és ritmikai terét.',
    deepExplanation:
      'A modern szonátaelmélet (Open Music Theory, Shaffer - Hughes - Moseley, 2014) a lassú bevezetést és a kódát keretmodulként (framing modules) írja le, amelyek a szonáta tulajdonképpeni expozíció-kidolgozás-repríz szerkezetén kívül helyezkednek el. A bevezetés megelőzi a főtémát (P), az expozíció ismétlési jelén (||:) kívül áll, ezért sem az expozíció ismétlésekor, sem a reprízben nem tér vissza szabványos modulként; hosszabb változataiban élénk kontrasztot képez a gyors P témával, gyakran érinti a névrokon mollt, majd félzárlattal vagy elhúzódó domináns-megállással (standing on the dominant) fokozza a várakozást. A másik keretmodul, a valódi kóda a repríz tematikus ciklusának és alapvető szonátazárlatának (I:PAC, ESC) lezárulta után lép be: szemben a puszta kodettával (amely csak a zárókadenciát hosszabbítja meg utóhangként), a valódi kóda jelentős új harmóniai kitérőt (például ♭VI hangnemi kirándulást), új dallamot vagy a P téma és a kidolgozás újraértelmezését hozza. Beethoven a VII. szimfónia élén 62 ütemesre tágítja a Poco sostenuto bevezetést, amelyben a C-dúr és F-dúr kitérők előrevetítik a későbbi tételek hangnemeit, a kitartott domináns e hang ismétlései pedig magát a 6/8-os Vivace mozgásenergiáját szülik meg.',
    laymanExplanation:
      'Képzeld el a lassú bevezetést és a kódát úgy, mint egy impozáns könyv előszavát és utószavát: kívül állnak a fő történet ismétlődő cselekményén, mégis keretbe foglalják az egész művet. A lassú bevezetés az expozíció ismétlési jelén kívül várakozást feszít a domináns hangon, míg a darab végén a valódi kóda nem csak lecsengeti a zárlatot (az csupán kodetta), hanem még egy utolsó nagy hangnemi vagy dallami fordulattal teszi felejthetetlenné az utazásodat Beethoven VII. vagy Haydn 94. szimfóniájában.',
    relatedWorkIds: [
      'beethoven-sym7',
      'haydn-sym94',
      'beethoven-egmont',
      'mozart-zauberflote-overture',
      'rossini-barber-overture',
    ],
    relatedSectionIds: [
      'sym7-mvt1',
      'haydn94-mvt1',
      'egmont-overture-full',
      'zauberflote-overture-full',
      'rossini-barber-overture-full',
    ],
    citationIds: [
      'rosen-1977',
      'repp-1990',
      'landon-1976',
      'proksch-2009',
      'caplin-2010',
      'omt-sonata-theory',
      'comen-2018',
      'durand-2017',
      'milella-2022',
    ],
  },
  {
    id: 'node-arch-form-bartok',
    pillarId: 'form-architecture',
    title: 'Tükörszimmetrikus hídforma és arányszerkesztés',
    summary:
      'Középponti csúcspont köré rendezett szimmetria (ABCBA) és ciklikus témaátváltozás Bartók műhelyében.',
    deepExplanation:
      'Bartók érett stílusában a forma gyakran tükörszimmetrikus ívet követ: az Sz. 106 első tételének legyező-fúgája az 56. ütem fortissimo tetőpontja után tükörfordításban épül le, a harmadik tétel pedig ABCBA hídformában jut el a magányos xilofontól a teljes zenekari ragyogásig és vissza. Lendvai Ernő (1955) az aranymetszés és a Fibonacci-sorozat arányait mutatta ki a szerkezetben, míg Somfai László (1996) és Kovács Sándor (2013) kéziratkutatásai forráskritikai ellenérveket is felsorakoztattak: a nyitótétel eredetileg celesta nélkül készült el, ami arra utal, hogy Bartók ösztönös dramaturgiai és hangszín-érzéke felülírhatta a szigorú matematikai aránymodelleket.',
    laymanExplanation:
      'A hídforma olyan, mint egy hegycsúcs megmászása és a visszatérés: a zene szakaszról szakaszra emelkedik a középső csúcspontig, majd fordított sorrendben halad végig a korábbi állomásokon a kezdő nyugalomig.',
    relatedWorkIds: ['bartok-sz106'],
    relatedSectionIds: ['sz106-mvt1', 'sz106-mvt3', 'sz106-mvt4'],
    citationIds: [
      'lendvai-1955',
      'kroo-1980',
      'somfai-1996',
      'kovacs-2013',
      'horlacher-2001',
    ],
  },
  {
    id: 'node-double-function-sonata',
    pillarId: 'form-architecture',
    title: 'Kettős funkciójú szonátaforma és tematikus transzformáció',
    summary:
      'A négytételes ciklus és az egytételes szonátaforma egyesítése, néhány apró motivikus mag karakterváltó átváltoztatásával.',
    deepExplanation:
      'Liszt Ferenc h-moll zongoraszonátája (S. 178) a kettős funkciójú forma (William S. Newman és Hamburger Klára, 1986 nyomán) legnagyobb alkotása, és a modern szonátaelmélet (Open Music Theory, Shaffer - Hughes - Moseley, 2014) szempontjából a szonátanormákkal folytatott tudatos deformációs dialógus csúcspontja. A klasszikus alapértelmezést (négy elkülönülő tétel, amelyek közül jellemzően az első áll szonátaformában) Liszt merész deformációval egyetlen megszakítás nélküli, félórás P-TR-MC-S-EEC -> kidolgozás -> repríz (ESC) -> kóda rotációba olvasztja, amely egyszerre hordozza a teljes négytételes ciklus funkcióit (nyitó Allegro, Fisz-dúr Andante sostenuto lassú tétel a kidolgozási térségben, b-moll fugato-scherzo és Presto finálé, majd az ESC-t követő, elcsendesedő valódi kóda). Ennek motorja a tematikus transzformáció: a mély basszus fenyegető kalapácsütés-témája lírai szerelmi vallomássá, majd fúga-ellentémává alakul át, miközben Paul Merrick (2011) a poétikai-szimbolikus rétegben a Liszt életművén átívelő „kereszt”-motívum dramaturgiai jelenlétét is feltárja. Ugyanez a ciklikus metamorfózis-elv él tovább Bartók Sz. 106-os művének fináléjában, ahol a szűk kromatikus nyitófúga diatonikus himnusszá tágul.',
    laymanExplanation:
      'Liszt tudatosan felülírta a régi szabályt, hogy egy nagy szonátának négy különálló, szünettel elválasztott tételből kell állnia: egyetlen hatalmas, megszakítás nélküli szonátaívbe (expozíció, kidolgozás, visszatérés és csendes kóda) sűrítette bele a teljes négytételes utazást. Közben olyan zenei szereplőket teremtett, amelyek menet közben teljesen megváltoztatják a karakterüket: a sötét, viharos nyitómotívumból később gyengéd, szerelmes éneket, majd szikrázó fúgát hallhatsz kibontakozni.',
    relatedWorkIds: ['liszt-sonata-bminor', 'bartok-sz106', 'dubrovay-fellini'],
    relatedSectionIds: [
      'liszt-s178-expo',
      'liszt-s178-andante',
      'liszt-s178-fugato-coda',
      'sz106-mvt4',
      'dubrovay-fellini-full',
    ],
    citationIds: [
      'hamburger-1986',
      'walker-1989',
      'kroo-1980',
      'merrick-2011',
      'dubrovay-mma-wiki',
      'solymosi-tari-2015',
      'wells-2017',
      'omt-sonata-theory',
    ],
  },
  {
    id: 'node-neapolitan-picardy',
    pillarId: 'harmony-tonality',
    title: 'Nápolyi szext csúcspont és picardiai terc',
    summary:
      'Barokk harmonikus retorika: váratlan félhangos elsötétülés és generálpauza, amelyet tiszta dúr feloldás követ.',
    deepExplanation:
      'Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) kromatikusan alterált szubdominánsokról és modális keverésről szóló fejezetei pontos harmóniaelméleti keretbe helyezik ezt a két klasszikus eszközt. A nápolyi szextakkord (N6) a leszállított 2., a 4. és a leszállított 6. fokból (ra-fa-le) álló dúr hármashangzat, amely jellemzően első fordításban, a basszusban megkettőzött fa hanggal jelenik meg, és minden esetben alterált szubdomináns funkciót ([S4]) tölt be a domináns előtt (T-S-D-T). Vele rokonok a le és fi közötti bővített szext hangközre épülő, ugyancsak szubdomináns funkciójú ([S6]) bővített szextakkordok: a háromtagú olasz (It+6: le-do-fi), valamint a négytagú francia (Fr+6: le-do-re-fi), német (Ger+6: le-do-me-fi, többnyire mollban a kadenciális 6/4-be vezetve) és svájci (Sw+6: le-do-ri-fi, hangzásban német, írásmódban francia, jellemzően dúrban) változatok. A c-moll fúga végkifejletében Bach a folyamatos tizenhatod-mozgást egyetlen hatalmas nápolyi szext akkordba (Desz-dúr szextakkordba) és drámai csendbe ütközteti, majd a zárókadencia a névrokon dúrból kölcsönzött nagyterces tonikában, Picardiai tercben (i helyett I, C-dúr) nyugszik meg.',
    laymanExplanation:
      'Közvetlenül a befejezés előtt a zene egy idegen, megrendítően feszült, „elhangolt” előkészítő akkordba (nápolyi szextbe, vagy más művekben bővített szextakkordba) ütközik, amely mágnesként húzza maga után a zárlat feszültségét. Aztán a várt sötét moll lezárás helyett a zeneszerző kölcsönveszi a névrokon dúr ragyogó nagytercét (Picardiai terc), így a sötét felhők hirtelen meleg, napsütéses fényben oldódnak fel a füledben.',
    relatedWorkIds: ['bach-bwv582'],
    relatedSectionIds: ['bwv582-fuga'],
    citationIds: ['williams-2003', 'harnoncourt-1989', 'omt-modal-mixture'],
  },
  {
    id: 'node-third-relations-pedal',
    pillarId: 'harmony-tonality',
    title: 'Terc-rokonságú hangnemi távlatok és orgonapont',
    summary:
      'A hagyományos domináns-tonika feszültség kitágítása távoli dúr-moll szigetekkel és hosszan morajló basszus-orgonapontokkal.',
    deepExplanation:
      'Charles Rosen (1977) elemzései mutattak rá, hogy Beethoven a klasszikus kvintviszonyok mellé egyenrangú formateremtő erőként emelte a terc-rokonságokat: az A-dúr szimfóniában a C-dúr és F-dúr távlatok merész színváltást hoznak. Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) modális keverésről és keretmodulokról szóló fejezetei rámutatnak, hogy a dúr alaphangnemben a névrokon mollból kölcsönzött leszállított 6. fokra (le) épülő ♭VI dúr akkord (le-do-me, funkcionális basszusjelöléssel [Tx-6]) és a ♭III térség a terc-rokonságú hangnemi kitérők és a nagyszabású szonátakódák kedvelt színesítő eszköze (mint Beethoven C-dúr szonátája, op. 2 Nr. 3 kódájának Asz-dúr, ♭VI kirándulása vagy a VII. szimfónia F-dúr és C-dúr kitérői). Ezt a harmóniai távlatot erősítik fel a hatalmas orgonapontok, különösen Beethoven III. tételének magasan kitartott a hangja és a IV. tétel kódájának mélyben őrlődő e-disz basszus-hullámzása, valamint Brahms IV. szimfóniájának tercláncolatai.',
    laymanExplanation:
      'A megszokott, biztonságos lépések helyett a zeneszerző néha egy merész oldalugrással (terc-rokonsággal), például a névrokon mollból kölcsönzött mély, meleg ♭VI dúr akkorddal vagy hangnemmel nyit teljesen új fényt a zenében, különösen a nagy szonátakódákban. Amikor emellé még egyetlen mély vagy magas hang (orgonapont) is mozdulatlanul zúg a háttérben, miközben felette torlódnak az akkordok, szinte tapinthatóan érzed a közeledő kitörés feszültségét.',
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'beethoven-sym5',
      'beethoven-egmont',
    ],
    relatedSectionIds: [
      'sym7-mvt1',
      'sym7-mvt3',
      'sym7-mvt4',
      'brahms4-mvt1',
      'brahms4-mvt2',
      'sym5-mvt1',
      'sym5-mvt2',
      'sym5-mvt3',
      'egmont-overture-full',
    ],
    citationIds: [
      'rosen-1977',
      'frisch-2003',
      'petersen-2013',
      'omt-modal-mixture',
      'comen-2018',
    ],
  },
  {
    id: 'node-symphonic-passacaglia-variation',
    pillarId: 'harmony-tonality',
    title: 'Szimfonikus passacaglia és fejlesztő variálás',
    summary:
      'Bach barokk chaconne-basszusának nagyzenekari újjáteremtése és a terc-láncokból burjánzó brahmsi motivikus logika.',
    deepExplanation:
      'Brahms IV. (e-moll) szimfóniájában két nagy történelmi elv találkozik (Walter Frisch, 2003; Natasha Loges, 2012). Az I. tételben a fejlesztő variálás (developing variation) módszere néhány ereszkedő és fordított terclépésből (h-g-e-c-a-fisz-disz-h) generál teljes szimfonikus témahálót, miközben Brahms 1700 előtti régi zene, egyházi énekek (Kirchenlieder) és moll-modális hangnemek iránti mély vonzódása a II. tétel e-fríg nyitányában is saját alkotói nyelvének szerves részévé válik. A IV. tételben pedig Brahms Bach 150. kantátájának nyolcütemes chaconne-témáját kromatikus aisz emeléssel feszíti meg, és 30 megszakítás nélküli variáción át úgy szervezi szimfonikus ívvé, hogy közben egy lassú középrészt (fuvolaszóló, harsonakorál) és tragikus reprízt is beépít a szigorú ostinato-rendbe.',
    laymanExplanation:
      'Brahms egyszerre tekint hátra Bach barokk rendjére és előre a modern zenére: az első tételben egyetlen sóhajszerű kéthangos lépésből növeszt ki egész drámát, a zárótételben pedig harminc változatot épít ugyanarra a nyolc fúvósakkordra.',
    relatedWorkIds: ['brahms-sym4', 'bach-bwv582', 'beethoven-sym9'],
    relatedSectionIds: [
      'brahms4-mvt1',
      'brahms4-mvt4',
      'bwv582-passacaglia',
      'beethoven-sym9-mvt3',
      'beethoven-sym9-mvt4',
    ],
    citationIds: [
      'frisch-2003',
      'williams-2003',
      'loges-2012',
      'petersen-2013',
      'stayer-1995',
    ],
  },
  {
    id: 'node-axis-system-chromatic-diatonic',
    pillarId: 'harmony-tonality',
    title: 'Tengelyrendszer, kromatikus sűrítés és diatonikus kitágulás',
    summary:
      'Az A és Esz tritónusz-pólusok közötti feszültség, valamint a szűk kromatikus téma diatonikus kinyílása.',
    deepExplanation:
      'Bartók Sz. 106-os művében a tonalitás nem hagyományos dúr-moll előjegyzéssel, hanem szimmetrikus hangközpontokkal működik: az a alaphang legtávolabbi ellenpólusa a tritónuszra fekvő esz, pontosan ott, ahol az első tétel fúgája eléri csúcspontját. Ugyanilyen jelentőségű a hangközök dramaturgiája: az első tétel kvintbe zárt, félhangonként kúszó témája a fináléban tág, egészhangú és kvartlépéses népdalszerű dallammá szabadul fel.',
    laymanExplanation:
      'A mű elején a dallam szűk, zárt térben, apró félhanglépésekkel mozog, a zárótételre viszont ugyanez a dallam kitárja szárnyait, és tág, szabad, éneklő lépésekkel szólal meg.',
    relatedWorkIds: ['bartok-sz106', 'shostakovich-sym5'],
    relatedSectionIds: [
      'sz106-mvt1',
      'sz106-mvt2',
      'sz106-mvt4',
      'shostakovich-sym5-mvt1',
      'shostakovich-sym5-mvt3',
      'shostakovich-sym5-mvt4',
    ],
    citationIds: ['lendvai-1955', 'kroo-1980', 'hussey-2003', 'brown-2009'],
  },
  {
    id: 'node-historic-organ-registration',
    pillarId: 'performance-practice',
    title: 'Historikus orgonaépítészet, regisztráció és beszédszerű artikuláció',
    summary:
      'Hogyan formálja a sípsorok megválasztása, a billentés és a templomi tér Bach polifóniájának érthetőségét.',
    deepExplanation:
      'Bach nem írt elő részletes regisztrációt a BWV 582 kéziratában, így az előadó döntése, hogy romantikus fokozásként vagy barokk teraszos regiszterváltásokkal építi-e fel a húsz variációt. A mechanikus traktúrájú történeti orgonákon (mint az utrechti Domkerk 1831-es Bätz-orgonája) a játékos ujjhegyével szabályozza a szelep nyitását, ezáltal beszédszerű mikroszünetekkel (artikulációval) teszi hallhatóvá a belső szólamokat a hosszú utózengésű térben.',
    laymanExplanation:
      'Az orgonista olyan, mint egy karmester és hangszerelő egy személyben: a regiszterek behúzásával dönti el, melyik variáció szóljon fuvolaszerűen lágyan és melyik zengjen teljes, fémes ragyogással.',
    relatedWorkIds: ['bach-bwv582', 'strauss-zarathustra', 'zimmer-interstellar'],
    relatedSectionIds: ['bwv582-passacaglia', 'bwv582-fuga'],
    citationIds: ['harnoncourt-1989', 'williams-2003', 'stauffer-2024'],
  },
  {
    id: 'node-symphonic-tempo-dramaturgy',
    pillarId: 'performance-practice',
    title: 'Karmesteri tempódramaturgia, agogika és zenekari artikuláció',
    summary:
      'Kleiber, Haitink és Orozco-Estrada eltérő válaszai Beethoven metronómjeleire, agogikai időkezelésére és hangszercsoport-arányaira.',
    deepExplanation:
      'Beethoven VII. szimfóniája próbakő minden karmester számára: az Allegretto például nem lassú Adagio, mégis évtizedeken át túl súlyosan játszották. Bruno H. Repp (1990) oszcillogramos előadásvizsgálata is rávilágított, hogy a meggyőző Beethoven-interpretáció nem mechanikusan állandó felszíni pulzusra épül, hanem szerkezetet tagoló agogikai rugalmasságra, amelyet a hallgatók erő, egyéniség, mélység és tempó dimenzióiban értékelnek. Carlos Kleiber feszes, ruganyos alaplüktetéssel és megosztott hegedűszólamokkal hozza felszínre a belső feszültséget; Bernard Haitink szélesebb építészeti nyugalommal világítja meg a harmóniai átmeneteket; Andrés Orozco-Estrada pedig a historikus előadói gyakorlat karcsúbb, vibratószelektív vonóshangját ülteti át modern rádiózenekarra.',
    laymanExplanation:
      'Ugyanaz a kotta egészen más arcát mutatja három nagy karmester kezében: az egyik szikrázó táncos drámát, a másik nemes katedrális-arányokat, a harmadik kamarazenei átláthatóságot emel ki belőle.',
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'mahler-sym5',
      'haydn-sym94',
      'stravinsky-sacre',
      'mussorgsky-pictures',
      'ravel-bolero',
      'prokofiev-romeo-juliet',
      'strauss-zarathustra',
      'orff-carmina-burana',
      'beethoven-sym5',
      'beethoven-egmont',
      'mozart-zauberflote-queen',
      'strauss-till-eulenspiegel',
      'beethoven-sym9',
      'shostakovich-sym5',
    ],
    relatedSectionIds: [
      'sym7-mvt2',
      'sym7-mvt3',
      'sym7-mvt4',
      'brahms4-mvt4',
      'mahler5-mvt1',
      'mahler5-mvt4',
      'haydn94-mvt2',
      'haydn94-mvt3',
      'haydn94-mvt4',
      'sacre-p1-intro',
      'sacre-p2-sacrificial',
      'pictures-prom1',
      'pictures-kiev',
      'orff-1-fortuna',
      'sym5-mvt1',
      'sym5-mvt2',
      'sym5-mvt3',
      'sym5-mvt4',
      'egmont-overture-full',
      'zauberflote-queen-full',
      'till-eulenspiegel-full',
      'beethoven-sym9-mvt1',
      'beethoven-sym9-mvt2',
      'beethoven-sym9-mvt3',
      'beethoven-sym9-mvt4',
      'shostakovich-sym5-mvt2',
      'shostakovich-sym5-mvt3',
      'shostakovich-sym5-mvt4',
    ],
    citationIds: [
      'harnoncourt-1989',
      'rosen-1977',
      'repp-1990',
      'adorno-1960',
      'hodgson-2020',
      'hill-2000',
      'russ-1992',
      'mcadams-2022',
      'weir-2013',
      'baileyshea-2012',
      'kolkowski-2015',
      'noorduin-2020',
      'fairclough-2018',
    ],
  },
  {
    id: 'node-late-romantic-polyphony-adagietto',
    pillarId: 'performance-practice',
    title: 'Késő romantikus polifónia és Adagietto-agogika',
    summary:
      'Mahler áttetsző, kamarazenei nagyzenekari kontrapunktja és az V. szimfónia Adagietto tételének híres tempóvitája.',
    deepExplanation:
      'Az V. szimfóniától Mahler szakít a tömbszerű késő romantikus hangzással, és minden hangszercsoportot önálló lineáris szólamként kezel (Theodor W. Adorno, 1960): a III. tétel Ländler-polifóniája és az V. tétel kettős fúga-epizódjai kamarazenei pontosságot követelnek hatalmas apparátustól. James L. Zychowicz (2011) a modern Mahler-kutatás és a Gesamtausgabe kottakiadások áttekintése mellett arra is rámutat, hogy a Bruno Waltertől Leonard Bernsteinig ívelő élő előadói hagyományban a kottában nem teljesen rögzíthető rétegek (az 1920-as évektől elterjedő állandó vonós vibrato, a kifejező portamento aránya) és a másodlagos paraméterek (dinamika, artikuláció, hangszín) szerkezetalkotó szerepet játszanak. A IV. tétel F-dúr Adagietto az előadástörténet egyik leghíresebb tempóvitájának középpontja: Alma Mahlernek szánt szerelmi vallomásként Mahler és Mengelberg 7-9 perces, folyékony tempóban játszotta, míg a későbbi hagyomány gyakran lassú gyászzenévé tágította. Orozco-Estrada (10:34) és Rattle (9:33) bő egyperces különbsége élőben mutatja meg, hogyan változtatja meg az agogika a tétel karakterét.',
    laymanExplanation:
      'Mahler óriási zenekara mégis úgy szól, mintha kamaramuzsikusok beszélgetnének egymással, a híres Adagietto vonós-hárfa tételében pedig már egyetlen perc tempókülönbség is egészen más érzelmi színt ad: elmélyült búcsút vagy áramló szerelmi vallomást.',
    relatedWorkIds: ['mahler-sym5', 'beethoven-sym7', 'strauss-zarathustra'],
    relatedSectionIds: [
      'mahler5-mvt3',
      'mahler5-mvt4',
      'mahler5-mvt5',
      'sym7-mvt2',
    ],
    citationIds: ['adorno-1960', 'repp-1990', 'zychowicz-2011', 'baileyshea-2012'],
  },
  {
    id: 'node-antiphonal-spatial-orchestra',
    pillarId: 'performance-practice',
    title: 'Antifonális térszimmetria és ütőhangszeres színkeverés',
    summary:
      'Bartók kötelező színpadi felállítási rajza: két szembeállított vonószenekar és a középső ütős-billentyűs mag akusztikai szerepe.',
    deepExplanation:
      'Bartók a partitúra elején centiméteres gondossággal rögzítette az ülésrendet: a karmester bal és jobb oldalán két teljes vonóskar foglal helyet, középen pedig a zongora, celesta, hárfa, xilofon és a pedálos üstdobok alkotnak szimmetriatengelyt. Ez a térbeli elrendezés nem külsőség, hanem a II. és IV. tétel felelgető szerkezetének, valamint a III. tétel irizáló hangszínkeverésének alapfeltétele, amelyben a celesta lágy, harangjátékkal nem helyettesíthető hangszíne kulcsszerepet tölt be (Kovács Sándor, 2013).',
    laymanExplanation:
      'Bartók magát a hangversenyterem terét is hangszerré tette: a bal és jobb oldalról érkező vonóshangok egymásnak felelgetnek, miközben középről a zongora, a hárfa és a celesta köti össze őket.',
    relatedWorkIds: ['bartok-sz106'],
    relatedSectionIds: ['sz106-mvt2', 'sz106-mvt3'],
    citationIds: ['somfai-1996', 'kroo-1980', 'kovacs-2013'],
  },
  {
    id: 'node-raison-weimar-organ',
    pillarId: 'historical-context',
    title: 'André Raison témacsírájától a weimari orgonaműhelyig',
    summary:
      'Hogyan vált egy francia orgonamise négylépéses témakezdete a német barokk polifónia monumentális összegzésévé.',
    deepExplanation:
      'A fiatal Bach Weimarban intenzíven másolta és tanulmányozta a francia, olasz és északnémet mesterek műveit. André Raison párizsi orgonista 1688-as Messe du deuxième ton ciklusának rövid Christe-passacagliájából vette át a nyitó négy ütemet, majd Buxtehude északnémet ostinato-fantáziáinak távlatával egyesítve példátlan méretű, közel háromszáz ütemes passacaglia-fúga kettőssé növesztette, amelyet George B. Stauffer (2024) a weimari szabad orgonaművek csúcspontjaként értékel.',
    laymanExplanation:
      'Bach egy francia kortársa rövidke, négyütemes dallammagját vette kölcsön, és abból növesztett fel egy tizenhárom perces, lenyűgöző zenei katedrálist.',
    relatedWorkIds: ['bach-bwv582'],
    relatedSectionIds: ['bwv582-passacaglia'],
    citationIds: ['williams-2003', 'stauffer-2024'],
  },
  {
    id: 'node-vienna-1812-apotheosis',
    pillarId: 'historical-context',
    title: 'Bécs 1812-1813 és a ritmus apoteózisa',
    summary:
      'A napóleoni háborúk árnyékában született szimfónia diadalmas bécsi ősbemutatója és európai visszhangja.',
    deepExplanation:
      'Beethoven 1811-1812-ben, a csehországi Teplitz fürdővárosában és Bécsben komponálta a VII. szimfóniát. Az 1813. december 8-i jótékonysági ősbemutatón Bécs legkiválóbb muzsikusai ültek a zenekarban, a közönség pedig olyan lelkesedéssel fogadta a művet, hogy az Allegretto tételt azonnal meg kellett ismételni. A szimfónia azóta is a kollektív életenergia és a tiszta hangszeres ritmus jelképe.',
    laymanExplanation:
      'Háborús idők közepén, sebesült katonák javára mutatták be Bécsben ezt a művet, és a hallgatóságot annyira megrendítette a második tétel szépsége, hogy már az első koncerten rögtön újráztatni kellett.',
    relatedWorkIds: ['beethoven-sym7'],
    relatedSectionIds: ['sym7-mvt1', 'sym7-mvt4'],
    citationIds: ['rosen-1977'],
  },
  {
    id: 'node-basel-1936-night-music',
    pillarId: 'historical-context',
    title: 'Paul Sacher 1936-os bázeli felkérése és az Éjszaka zenéje',
    summary:
      'Európa elsötétülése előtti humanista remekmű és a természet mikrokozmoszát megidéző bartóki éjszaka-toposz.',
    deepExplanation:
      'Paul Sacher svájci karmester 1936 júniusában kért fel művet a Baseli Kamarazenekar tizedik évfordulójára; Bartók mindössze bő két hónap alatt, 1936. szeptember 7-ére fejezte be a partitúrát Budapesten. A mű szívében álló Adagio az 1926-os Szabadban zongoraciklustól ívelő Éjszaka zenéje típus legtökéletesebb zenekari megfogalmazása, amelyben a természet zörejszerű mikrohangjai kozmikus renddé nemesednek.',
    laymanExplanation:
      'Bartók 1936 nyarán, rendkívüli alkotói lázban írta meg ezt a darabot Bázel számára: benne a falusi éjszaka apró neszeit és a csillagos égbolt végtelen nyugalmát emelte szimfonikus magasságba.',
    relatedWorkIds: ['bartok-sz106'],
    relatedSectionIds: ['sz106-mvt3', 'sz106-mvt4'],
    citationIds: ['kroo-1980', 'somfai-1996', 'kovacs-2013'],
  },
  {
    id: 'node-liszt-academy-tradition',
    pillarId: 'historical-context',
    title: 'A Liszt-féle Zeneakadémia előadói hagyománya',
    summary:
      'A weimari Liszt-iskolától a budapesti Zeneakadémián át Bartók Béla és Fritz Reiner generációjáig ívelő magyar szellemi lánc.',
    deepExplanation:
      'Liszt Ferenc nemcsak a weimari Altenburgban alakította ki modern európai zongoraiskoláját (amelynek tanítványi láncolata Martin Krausén keresztül közvetlenül Claudio Arrau 1970-es felvételéig vezet, Alan Walker, 1989), hanem 1875-ben megalapította a budapesti Zeneakadémiát is. Ebben az intézményben nevelkedett a huszadik századi magyar zene teljes élvonala, köztük Bartók Béla (Liszt-tanítvány Thomán István növendéke) és karmester-pályatársa, Fritz Reiner. A h-moll szonáta formai szigora, poétikai-szimbolikus „kereszt”-motívumának magyar zenetudományi vizsgálata (Paul Merrick, 2011) és a magyar zeneakadémiai iskola szöveghű, intellektuálisan fegyelmezett, mégis izzó előadói etosza szoros szellemi hidat képez Liszt és Bartók között (Hamburger Klára, 1986).',
    laymanExplanation:
      'Közvetlen szellemi és tanári láncolat köti össze Liszt Ferenc weimari és budapesti műhelyét Bartók Bélával és a nagy magyar előadóművészekkel: a Zeneakadémia alapítása óta ez a hagyomány egyszerre jelenti a ragyogó hangszeres tudást és a partitúra mély tiszteletét.',
    relatedWorkIds: [
      'liszt-sonata-bminor',
      'bartok-sz106',
      'dubrovay-fellini',
      'kodaly-galanta',
    ],
    relatedSectionIds: [
      'liszt-s178-expo',
      'liszt-s178-fugato-coda',
      'sz106-mvt1',
      'dubrovay-fellini-full',
      'kodaly-galanta-full',
    ],
    citationIds: [
      'hamburger-1986',
      'walker-1989',
      'kroo-1980',
      'merrick-2011',
      'dubrovay-mma-wiki',
      'solymosi-tari-2015',
      'eosze-1977',
      'grabocz-2006',
    ],
  },
  {
    id: 'node-sonata-form-architecture',
    pillarId: 'form-architecture',
    title: 'Szonátaforma: expozíció, kidolgozás, visszatérés és kóda',
    summary:
      'A klasszikus és romantikus hangszeres zene legfőbb drámai nagyformája, amely hangnemi feszültségből és tematikus párbeszédből épít teljes dramaturgiai ívet.',
    deepExplanation:
      'A szonátaforma (Charles Rosen, 1977; Open Music Theory, Shaffer - Hughes - Moseley, 2014) lényege nem merev tankönyvi recept, hanem a normákkal (alapértelmezésekkel és tudatos deformációkkal) folytatott dinamikus párbeszéd, amely élesen megkülönbözteti a formai modult (a konkrét zenei szakaszt) a formai funkciótól (mit végez az adott szakasz az egészben). A kétrészes expozíció klasszikus P-TR-MC-S-EEC-C tematikus rotációt követ: az alaphangnemű főtémát (P) a feszültséget építő átvezetés (TR) követi, amely a mediális cezúránál (MC, gyakran szünettel és domináns-megállással, első szintű alapértelmezésként V:HC vagy második szintűként I:HC kadenciával) nyit teret a lazább szerkesztésű melléktémának (S, amely Haydnnál gyakran monotematikus). A cél az első meggyőző, új zenei anyagba (zárótéma, C) átlépő tökéletes autentikus zárlat a mellékhangnemben (EEC, dúrban V:PAC, mollban III:PAC). A folyamatos expozícióban ezzel szemben elmarad az MC és az önálló S: az átvezetés motívumtöredékekből szőtt, energiát fenntartó Fortspinnung (TR=>FS) folyamatban fut közvetlenül az EEC-ig. A kidolgozás (Durchführung) szekvenciákkal és sűrű modulációkkal nyitva tartja a kérdést az alaphangnem dominánsáig (I:HC), a repríz pedig az alaphangnemű tökéletes zárlatban (I:PAC, alapvető szonátazárlat, ESC) adja meg a választ. Beethoven VII. szimfóniájában a kóda második kidolgozássá nő, Liszt h-moll szonátájában a teljes négytételes ciklus egyetlen szonátaformába sűrűsödik (Hamburger Klára, 1986), Brahms IV. szimfóniájának I. tétele pedig álomszerű repríz-belépéssel és tragikus kódával újítja meg a modellt (Walter Frisch, 2003).',
    laymanExplanation:
      'A szonátaforma nem merev sablon, hanem egy okos kérdés-felelet dráma, amelynek minden állomását füllel is követheted. Az expozíció felteszi a kérdést: bemutatja a főtémát (P), az átvezetésben (TR) lendületet vesz, gyakran tart egy rövid, drámai lélegzetvételt (mediális cezúra, MC), majd új hangnemben hozza a melléktémát (S) egészen a biztos lezárásig (EEC), bár néha szünet nélkül, egyetlen folyamatos sodrásban (Fortspinnung) rohan végig. A kidolgozás viharokon viszi át a dallamokat, a visszatérés végre „hazahozza” őket az alaphangnem zárlatába (ESC), és a zeneszerzők pontosan azzal lepnek meg téged, amikor tudatosan eltérnek ezektől a megszokott lépésektől.',
    relatedWorkIds: [
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'brahms-sym4',
      'haydn-sym94',
      'beethoven-sym5',
      'beethoven-egmont',
      'mozart-eine-kleine',
      'mozart-zauberflote-overture',
      'rossini-barber-overture',
      'beethoven-sym9',
      'shostakovich-sym5',
      'mozart-piano-concerto-20',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'dvorak-sym9',
    ],
    relatedSectionIds: [
      'sym7-mvt1',
      'sym7-mvt4',
      'liszt-s178-expo',
      'liszt-s178-fugato-coda',
      'brahms4-mvt1',
      'haydn94-mvt1',
      'haydn94-mvt4',
      'sym5-mvt1',
      'sym5-mvt4',
      'egmont-overture-full',
      'k525-mvt1',
      'k525-mvt4',
      'zauberflote-overture-full',
      'rossini-barber-overture-full',
      'beethoven-sym9-mvt1',
      'beethoven-sym9-mvt2',
      'beethoven-sym9-mvt4',
      'shostakovich-sym5-mvt1',
      'shostakovich-sym5-mvt4',
      'mozart-pc20-mvt1',
      'mozart-pc20-mvt3',
      'dvorak-cello-mvt1',
      'rachmaninoff-pc2-mvt1',
      'rachmaninoff-pc2-mvt3',
      'dvorak-sym9-mvt1',
      'dvorak-sym9-mvt4',
    ],
    citationIds: [
      'rosen-1977',
      'hamburger-1986',
      'frisch-2003',
      'landon-1976',
      'friedman-2025',
      'proksch-2009',
      'caplin-2010',
      'mastic-2015',
      'omt-sonata-theory',
      'kolkowski-2015',
      'comen-2018',
      'bakulina-2017',
      'milella-2022',
      'stayer-1995',
      'fairclough-2018',
      'maliniak-2025',
      'vejvodova-2019',
    ],
  },
  {
    id: 'node-fugue-architecture',
    pillarId: 'form-architecture',
    title: 'Fúga építészete: dux, comes, kontraszubjektum és stretto',
    summary:
      'A többszólamú imitációs szerkesztés csúcsformája, amelyben a vezető téma, válaszszólama, ellentémája és torlódó belépései önálló logikával építenek feszültséget.',
    deepExplanation:
      'A fúga expozíciójában az elsőként megszólaló vezető szólam (dux) bemutatja a fúgatémát az alaphangnemben, amelyre a második szólam (comes) kvinttel feljebb, tonális vagy reális válasszal felel, miközben az első szólam önálló, visszatérő ellentémát (kontraszubjektum) sző mellé. A kidolgozó közjátékok (epizódok) után a drámai fokozás egyik legerősebb eszköze a stretto (torlódás), amikor a következő szólam már azelőtt belép a témával, hogy az előző befejezte volna. Bach BWV 582-es kettősfúgájában két állandó kontraszubjektum forog háromszoros fordítható kontrapunktban (Peter Williams, 2003; George B. Stauffer, 2024), Liszt h-moll szonátájában szarkasztikus b-moll fúga indítja a visszatérést (Alan Walker, 1989), Bartók Sz. 106-os nyitótétele pedig a kvintkör két irányába nyíló, majd tükörfordításban záruló legyező-fúgával újítja meg a barokk hagyományt (Lendvai Ernő, 1955).',
    laymanExplanation:
      'A fúga egy fegyelmezett, mégis izgalmas zenei beszélgetés: először egyetlen hang mond ki egy jellegzetes dallamot (dux), majd a többi szólam egymás után átveszi ugyanezt (comes), miközben az első már egy kísérő ellendallammal válaszol. A csúcspont közelében a belépések össze is torlódhatnak (stretto), mintha a szereplők izgatottan egymás szavába vágnának.',
    relatedWorkIds: [
      'bach-bwv582',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'bach-bwv248',
      'bach-bwv988',
      'handel-messiah',
      'handel-messiah-part1',
      'bach-bwv243',
      'bach-bwv140',
      'strauss-zarathustra',
      'perotin-viderunt-omnes',
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
      'mozart-zauberflote-overture',
    ],
    relatedSectionIds: [
      'bwv582-fuga',
      'liszt-s178-fugato-coda',
      'sz106-mvt1',
      'bwv248-1',
      'bwv988-var10',
      'bwv988-var16',
      'handel-messiah-hallelujah',
      'messiah1-1',
      'messiah1-5',
      'messiah1-10',
      'bwv243-4',
      'bwv243-7',
      'bwv243-11',
      'bwv140-1',
      'perotin-viderunt-full',
      'josquin-ave-maria-full',
      'palestrina-1-kyrie',
      'zauberflote-overture-full',
    ],
    citationIds: [
      'williams-2003',
      'stauffer-2024',
      'walker-1989',
      'lendvai-1955',
      'wolff-2000',
      'williams-2001',
      'burrows-1991',
      'marlowe-2020',
      'bakulina-2017',
    ],
  },
  {
    id: 'node-chaconne-vs-passacaglia',
    pillarId: 'form-architecture',
    title: 'Chaconne és Passacaglia: rokon variációs nagyformák',
    summary:
      'Két közeli rokon barokk variációs típus: a visszatérő basszusdallamra épülő passacaglia és a visszatérő akkordmenetre támaszkodó chaconne találkozása Bach és Brahms műveiben.',
    deepExplanation:
      'A 17-18. századi gyakorlatban a passacaglia és a chaconne határai gyakran összemosódtak, de a zenetudomány hasznos különbséget tesz: a passacaglia jellemzően karakteres, önállóan is felismerhető basszusdallamra (basso ostinato) épül, míg a chaconne inkább ismétlődő, hármas lüktetésű harmóniai menetre (akkordvázra) fűzi variációit. Bach BWV 582-es orgonaműve a francia és északnémet passacaglia-hagyomány monumentális összegzése (Peter Williams, 2003; George B. Stauffer, 2024), míg Brahms IV. szimfóniájának zárótétele Bach 150. kantátájának chaconne-témáját emeli be a szimfonikus zenekarba: az első nyolc ütemben a dallam legfelül, a fúvósok akkordos plénumában szólal meg, és csak később költözik le a basszusba, egyesítve a chaconne harmonikus és a passacaglia melodikus elvét (Walter Frisch, 2003).',
    laymanExplanation:
      'A passacaglia és a chaconne olyanok, mint két testvér: mindkettőben ugyanaz a rövid alapismétlődés fut végig megállás nélkül, csak a passacagliában egy markáns mély dallamot hallasz újra és újra, a chaconne-ban pedig inkább ugyanaz az akkordsor ismétlődik. Bach orgonaművében és Brahms negyedik szimfóniájának zárótételében gyönyörűen összehasonlíthatod ezt a két rokon világot.',
    relatedWorkIds: [
      'bach-bwv582',
      'brahms-sym4',
      'bach-bwv988',
      'purcell-dido-lament',
    ],
    relatedSectionIds: [
      'bwv582-passacaglia',
      'brahms4-mvt4',
      'bwv988-aria',
      'bwv988-var25',
      'purcell-dido-lament-full',
    ],
    citationIds: [
      'williams-2003',
      'stauffer-2024',
      'frisch-2003',
      'williams-2001',
      'peach-2015',
      'shea-2020',
    ],
  },
  {
    id: 'node-scherzo-trio-landler',
    pillarId: 'form-architecture',
    title: 'Scherzo, Trió és Ländler dramaturgia',
    summary:
      'A klasszikus menüett helyére lépő lendületes, gyakran humoros vagy démonikus harmadik tétel fejlődése Beethoven ötrészes scherzójától Brahms szonáta-scherzóján át Mahler Ländler-világáig.',
    deepExplanation:
      'Beethoven az udvari menüettet robbanékony, gyors hármas lüktetésű scherzóvá (olaszul tréfa) alakította, amelynek középső, kontrasztáló szakasza a trió (Charles Rosen, 1977). A VII. szimfóniában a hagyományos ABA rendet ötrészes ABABA ívvé tágítja, majd a kódában tréfásan harmadszor is felvillantja a D-dúr triót. Brahms a IV. szimfóniában tudatosan eltér a trió-sémától, és feszes 2/4-es C-dúr szonáta-scherzót ír kontrafagottal, pikolóval és háromszöggel (Walter Frisch, 2003). Mahler az V. szimfóniában önálló második résszé növeszti a Scherzót: itt az osztrák-bajor népi tánc, a nehézkesen lépdelő Ländler találkozik a bécsi keringővel, az obligát szólókürt álomszerű trióival és sűrű kontrapunkttal (Theodor W. Adorno, 1960).',
    laymanExplanation:
      'A szimfóniák harmadik tétele eredetileg táncos pihenő volt, de Beethoven óta igazi energiabomba lett belőle: a fürge főrész (scherzo) és a nyugodtabb középrész (trió) egymást ugratva váltakozik. Mahler kezében ehhez az osztrák falusi tánc, a Ländler karaktere is társul, néhol jókedvűen, néhol álomszerű nosztalgiával.',
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'mahler-sym5',
      'beethoven-sym5',
      'mozart-eine-kleine',
    ],
    relatedSectionIds: [
      'sym7-mvt3',
      'brahms4-mvt3',
      'mahler5-mvt3',
      'sym5-mvt3',
      'sym5-mvt4',
      'k525-mvt3',
    ],
    citationIds: ['rosen-1977', 'frisch-2003', 'adorno-1960'],
  },
  {
    id: 'node-modal-scales-phrygian-acoustic',
    pillarId: 'harmony-tonality',
    title: 'Modális hangsorok: fríg, dór, líd és akusztikus skála',
    summary:
      'A dúr-moll rendszeren túli ősi egyházi és népzenei hangsorok, amelyek Brahms archaikus e-fríg kürtnyitányában és Bartók líd-mixolíd fináléjában egyaránt sajátos fényt adnak.',
    deepExplanation:
      'A modális hangsorok (egyházi és népi móduszok) az egész- és félhanglépések eltérő elrendezésével teremtenek egyedi hangulatot a szokásos dúr és moll mellett, és szoros rokonságban állnak a tonális zenében alkalmazott modális keveréssel (modal borrowing, Open Music Theory, Shaffer - Hughes - Moseley, 2014). Modális keverésről akkor beszélünk, amikor egy mű új hangnemet megerősítő zárlat (moduláció) nélkül kölcsönöz akkordokat a névrokon (azonos alaphangú) hangnemből, például dúrban a ♭VI (le-do-me), a moll szubdomináns iv (fa-le-do, funkcionális basszusban [S4]) vagy a ♭III harmóniát; fontos elhatárolás, hogy mollban a saját vezetőhang vagy a dallamos moll sol-la-ti-do emelése természetes moll elem, nem modális keverés. A fríg hangsor meghatározó vonása a tonika fölötti leszállított kis szekund (e-f): pontosan erre az archaikus e-fríg színre épül Brahms IV. szimfóniájának II. tétele, amelyben Natasha Loges (2012) és Walter Frisch (2003) Brahms 1700 előtti régi zene és egyházi énekek iránti mély vonzódását mutatta ki. A 20. században Bartók a kelet-európai parasztzene dór, líd (bővített kvartos) és mixolíd (kis szeptimes) móduszait egyesítette az úgynevezett akusztikus skálában (a felhangsor 8-14. hangjait tükröző líd-mixolíd hangsorban, Lendvai Ernő, 1955; Kroó György, 1980), amely az Sz. 106 IV. tételének felszabadult rondótémáját is áthatja.',
    laymanExplanation:
      'A megszokott vidám dúr és szomorú moll mellett ősibb hangsorok is élnek, sőt a zeneszerzők úgy is színezhetik a zenét, hogy hangnemváltás nélkül egyszerűen „kölcsönkérnek” egy-egy árnyaltabb akkordot (például a sötétebb ♭VI-ot, a moll iv-et vagy a ♭III-at) a névrokon hangnemből. Így kelt Brahms fríg skálája ódon, legendás hangulatot a IV. szimfónia kürtnyitányában, miközben Bartók zárótételében a népdalokból ismert líd és akusztikus skálák friss, szikrázó szabadságot adnak a fülednek.',
    relatedWorkIds: [
      'brahms-sym4',
      'bartok-sz106',
      'mussorgsky-pictures',
      'vaughan-williams-lark',
      'debussy-suite-bergamasque',
      'debussy-la-mer',
    ],
    relatedSectionIds: [
      'brahms4-mvt2',
      'sz106-mvt4',
      'pictures-prom1',
      'pictures-castle',
      'pictures-catacombs',
      'vaughan-williams-lark-full',
      'debussy-bergamasque-mvt1',
      'debussy-bergamasque-mvt2',
      'debussy-bergamasque-mvt3',
      'debussy-bergamasque-mvt4',
      'debussy-lamer-mvt1',
      'debussy-lamer-mvt2',
      'debussy-lamer-mvt3',
    ],
    citationIds: [
      'loges-2012',
      'frisch-2003',
      'lendvai-1955',
      'kroo-1980',
      'russ-1992',
      'kennedy-1964',
      'omt-modal-mixture',
      'mcfarland-2009',
      'omt-collections-2021',
    ],
  },
  {
    id: 'node-chromaticism-enharmony-tritone',
    pillarId: 'harmony-tonality',
    title: 'Kromatika, enharmónia és tritonusz',
    summary:
      'A félhangos sűrítés, az azonos hangzású akkordok váratlan átértelmezése és az oktávot pontosan felező bővített kvart feszültségteremtő ereje.',
    deepExplanation:
      'A kromatika (a tizenkét fokú félhangrendszer használata), az enharmónia (például egy cisz hang deszként való újraértelmezése távoli hangnembe lépéshez) és a tritonusz (három egészhangnyi távolság, az oktáv szimmetrikus felezője) a nyugati harmóniatörténet legerősebb feszültséghordozói. Bach c-moll fúgájában a kromatikus átmenő hangok és a nápolyi szext megtorpanása drámai súlyt ad a barokk polifóniának (Peter Williams, 2003). Liszt h-moll szonátájában a nyitó szűkített szeptimakkordok és enharmonikus váltások már a késő romantikus tonalitás határát feszegetik (Hamburger Klára, 1986), Mahler Adagiettójában a kromatikus szuszpenziók végtelen sóvárgást teremtenek (Theodor W. Adorno, 1960), Bartók Sz. 106-os nyitótételében pedig az A és Esz közötti tritonusz-tengely egyenesen a teljes tétel csúcspontját jelöli ki (Lendvai Ernő, 1955).',
    laymanExplanation:
      'Ha a dallam szorosan, félhangonként kúszik (kromatika), vagy egy akkord váratlanul egészen új irányba kanyarodik (enharmónia), azonnal megérzed a növekvő feszültséget. A tritonusz, az oktáv pontos közepe pedig olyan, mint egy pengeélen billegő hangköz, amely szinte kiált a feloldásért: Liszt viharos nyitányában és Bartók fúgájának csúcspontján különösen erősen hallhatod.',
    relatedWorkIds: [
      'bach-bwv582',
      'liszt-sonata-bminor',
      'mahler-sym5',
      'bartok-sz106',
      'puccini-tosca',
      'dubrovay-fellini',
      'stravinsky-sacre',
      'mozart-ave-verum',
      'wagner-tristan',
      'strauss-zarathustra',
      'rachmaninoff-op3-2',
      'monteverdi-orfeo',
      'liszt-totentanz',
      'verdi-aida',
      'mozart-zauberflote-queen',
      'purcell-dido-lament',
      'bizet-carmen-overture-habanera',
      'verdi-nabucco-va-pensiero',
      'shostakovich-sym5',
      'mozart-piano-concerto-20',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'williams-star-wars-suite',
      'schubert-erlkonig',
    ],
    relatedSectionIds: [
      'bwv582-fuga',
      'liszt-s178-expo',
      'mahler5-mvt4',
      'sz106-mvt1',
      'tosca-elucevan-full',
      'dubrovay-fellini-full',
      'sacre-p1-intro',
      'sacre-p2-intro',
      'mozart-ave-verum-full',
      'monteverdi-orfeo-full',
      'liszt-totentanz-full',
      'aida-ritorna-full',
      'zauberflote-queen-full',
      'purcell-dido-lament-full',
      'bizet-carmen-habanera-full',
      'verdi-nabucco-va-pensiero-full',
      'shostakovich-sym5-mvt1',
      'shostakovich-sym5-mvt2',
      'shostakovich-sym5-mvt3',
      'shostakovich-sym5-mvt4',
      'mozart-pc20-mvt1',
      'dvorak-cello-mvt2',
      'rachmaninoff-pc2-mvt2',
      'williams-sw-imperial-march',
      'erlkonig-full',
    ],
    citationIds: [
      'williams-2003',
      'hamburger-1986',
      'adorno-1960',
      'lendvai-1955',
      'solymosi-tari-2015',
      'taruskin-1996',
      'einstein-1945',
      'baragwanath-2008',
      'suurpaa-2024',
      'rothstein-2008',
      'shea-2020',
      'hussey-2003',
      'brown-2009',
      'coca-2010',
    ],
  },
  {
    id: 'node-hemiola-polyrhythm',
    pillarId: 'harmony-tonality',
    title: 'Hemiola, keresztritmus és metrikus feszültség',
    summary:
      'Amikor a hármas és kettes lüktetés egymásnak feszül vagy a hangsúlyok eltolódnak az ütemvonalhoz képest, ellenállhatatlan kinetikus energiát gerjesztve.',
    deepExplanation:
      'Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) metrum- és ritmuselmélete a zenei idő szerveződését két együttműködő pulzusrétegre bontja: a számolt ütések lassabb csoportosítására (duple kettes, triple hármas, quadruple négyes) és a gyorsabb belső osztásra (simple kettes osztás pontozatlan ütésegységgel szemben a compound hármas osztással, amelynek ütése mindig pontozott, a felosztás háromszorosa). Ebben a keretben a nyújtási pont (amely felével hosszabbítja a hangot) és az azonos magasságú hangokat összekapcsoló átkötés (tie, amely ütemhatáron is áthúzza a hangot vagy egyértelművé teszi a csoportosítást) teremti meg a szinkópát, a hemiolát (3:2 arányú metrikus átcsoportosítást, amikor két 3/4-es ütem ideiglenesen három 2/4-es egységgé áll össze) és a keresztritmust. Beethoven VII. szimfóniájának fináléjában a gyenge ütemrészekre helyezett akcentusok állandó metrikus súrlódást tartanak fenn (Charles Rosen, 1977). Brahms IV. szimfóniájában a hemiolák, átkötött szinkópák és 3:2 keresztritmusok szerves részét képezik a fejlesztő variálásnak, különösen az I. tétel csúcspontjain és a passacaglia-finálé fokozásaiban (Walter Frisch, 2003). Bartók Sz. 106-os művének II. tételében a váltakozó ütemmutatók és a kelet-európai (bolgár jellegű) aszimmetrikus ritmusképletek emelik még magasabbra a két vonóskar közötti ritmikai párbeszédet (Somfai László, 1996).',
    laymanExplanation:
      'Minden zenei lüktetésben két óramű ketyeg egyszerre: a nagyobb óra azt számolja, hány ütés fér egy ütembe (kettő, három vagy négy), a kisebb pedig azt, hogy egy-egy ütés ketté (egyszerű) vagy háromfelé (összetett, pontozott) oszlik-e. Amikor egy átkötés (tie) átnyújt egy hangot az ütemhatáron, vagy a zene három helyett hirtelen kettesével kezdi adni a súlyokat (hemiola), úgy érzed, mintha izgalmasan megbillenne alattad a táncparkett!',
    relatedWorkIds: [
      'beethoven-sym7',
      'brahms-sym4',
      'bartok-sz106',
      'corelli-op6-8',
      'stravinsky-sacre',
      'brahms-hungarian-dances',
      'handel-water-music',
      'corelli-op6-4',
    ],
    relatedSectionIds: [
      'sym7-mvt4',
      'brahms4-mvt1',
      'brahms4-mvt4',
      'sz106-mvt2',
      'corelli-2',
      'corelli-4',
      'corelli-6',
      'sacre-p1-augurs',
      'sacre-p2-sacrificial',
      'brahms-hd-no1',
      'water-suite1-f',
      'water-suite2-d',
      'water-suite3-g',
      'corelli4-mvt3',
    ],
    citationIds: [
      'rosen-1977',
      'frisch-2003',
      'somfai-1996',
      'taruskin-1996',
      'hill-2000',
      'jarvinen-2013',
      'horlacher-2001',
      'woodruff-2006',
      'omt-meter-rhythm',
      'mccandless-2013',
      'lucas-2018',
    ],
  },
  {
    id: 'node-rubato-agogics',
    pillarId: 'performance-practice',
    title: 'Rubato, agogika és kifejező időkezelés',
    summary:
      'A kotta mögötti élő zenei lélegzés: miért nem mechanikus metronóm a nagy előadóművészet, és hogyan tagolja az idő rugalmassága a zenei szerkezetet.',
    deepExplanation:
      'Az agogika a tempó és a hanghosszúság finom, szerkezetet tagoló rugalmasságát jelenti, míg a rubato (olaszul elrabolt idő) a dallam szabadabb időbeli hajlékonyságát írja le egy szilárd belső pulzus felett. Bruno H. Repp (1990) empirikus oszcillogram-elemzései bizonyították, hogy a nagy Beethoven-előadók kifejező időkezelése nem önkényes, hanem a frázishatárok és harmóniai feszültségpontok pontos akusztikai kijelölése. Liszt weimari tanítványi hagyományában (Alan Walker, 1989) a h-moll szonáta Fisz-dúr Andante sostenuto szakaszának lélegző agogikája dönti el, hogy Arrau filozofikus tágassága vagy Horowitz izzó feszültsége érvényesül-e. Mahler V. szimfóniájának előadástörténetében (James L. Zychowicz, 2011) a kottán túlmutató tempórugalmasság és a frázisok megnyújtása az Adagietto karakterét is gyökeresen átalakítja.',
    laymanExplanation:
      'Ha egy verset gépiesen, egyenletes ütemben olvasnál fel, elveszne belőle minden érzelem. A zenében ugyanezt az élő lélegzést adja a rubato és az agogika: az előadó egy leheletnyit visszatart a legszebb fordulat előtt, majd újra megindítja a dallamot, és pontosan ettől válik emberivé két karmester vagy zongorista játéka.',
    relatedWorkIds: [
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'mahler-sym5',
      'puccini-tosca',
      'dubrovay-fellini',
      'adam-o-holy-night',
      'wagner-tristan',
      'rachmaninoff-op3-2',
      'verdi-aida',
      'brahms-hungarian-dances',
      'bizet-carmen-overture-habanera',
      'verdi-nabucco-va-pensiero',
      'mozart-piano-concerto-20',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'schubert-winterreise',
      'chopin-nocturnes-op9',
    ],
    relatedSectionIds: [
      'sym7-mvt2',
      'liszt-s178-andante',
      'mahler5-mvt4',
      'tosca-elucevan-full',
      'dubrovay-fellini-full',
      'adam-ohn-full',
      'aida-ritorna-full',
      'brahms-hd-no1',
      'brahms-hd-no5',
      'bizet-carmen-habanera-full',
      'verdi-nabucco-va-pensiero-full',
      'mozart-pc20-mvt2',
      'dvorak-cello-mvt1',
      'dvorak-cello-mvt2',
      'dvorak-cello-mvt3',
      'rachmaninoff-pc2-mvt2',
      'winterreise-part1',
      'winterreise-part2',
      'winterreise-part5',
      'winterreise-part6',
      'chopin-op9-no1',
      'chopin-op9-no2',
      'chopin-op9-no3',
    ],
    citationIds: [
      'repp-1990',
      'walker-1989',
      'zychowicz-2011',
      'budden-2002',
      'wells-2017',
      'lebel-1996',
      'platt-2012',
      'robin-2020',
      'bonomi-2013',
      'rusch-2014',
      'rothstein-2005',
    ],
  },
  {
    id: 'node-string-techniques',
    pillarId: 'performance-practice',
    title: 'Vonós játékmódok: pizzicato, sordino, sul ponticello, col legno',
    summary:
      'A vonóskar hangszínpalettájának speciális technikai eszközei a pengetéstől és tompítástól az üveges lábhúzásig és a fával való ütögetésig.',
    deepExplanation:
      'A 19. század végétől és a 20. században a vonós hangszíntechnika önálló szerkezetalkotó dimenzióvá vált. A pizzicato (pengetés) ritmikai élességet és levegőt ad a szövetnek, a con sordino (hangtompítóval játszott) hangzás fátyolos, távoli fényt hoz létre, a sul ponticello (közvetlenül a húrláb mellett húzott vonó) fémes, fagyos felhangokat szólaltat meg, a col legno (a vonó fájával történő megütés vagy húzás) pedig száraz, ütőhangszeres zörejt teremt. Mahler V. szimfóniájában a tompított vonósok, a III. tétel álomszerű pizzicato-triója és a vonós portamento-hagyomány (James L. Zychowicz, 2011) alapvető dramaturgiai szerepet kap. Bartók Sz. 106-os művében pedig a nyitófúga végig szordínós indításától a csúcspont tompítólevételén és a II. tétel csattanó Bartók-pizzicatóin át a III. tétel éjszakai tremolóiig és glissandóiig ezek a játékmódok építik fel a mű teljes hangszín-architektúráját (Somfai László, 1996; Kovács Sándor, 2013).',
    laymanExplanation:
      'Egy hegedű vagy cselló messze nem csak egyetlen módon tud szólni: ha az ujjal megpengetik (pizzicato), pattogó ritmust ad; ha apró fésűszerű tompítót tesznek a húrlábra (sordino), titokzatosan suttog; a húrláb mellé csúsztatott vonó (sul ponticello) borzongatóan üveges hangot ad, a vonó fájával való kopogtatás (col legno) pedig száraz ütőhangszerré varázsolja a vonóst.',
    relatedWorkIds: [
      'mahler-sym5',
      'bartok-sz106',
      'vivaldi-four-seasons',
      'corelli-op6-8',
      'richter-recomposed',
      'mozart-eine-kleine',
      'corelli-op6-4',
      'paganini-caprice-24',
    ],
    relatedSectionIds: [
      'mahler5-mvt1',
      'mahler5-mvt3',
      'sz106-mvt1',
      'sz106-mvt2',
      'sz106-mvt3',
      'vivaldi-spring-1',
      'vivaldi-spring-2',
      'vivaldi-summer-3',
      'vivaldi-winter-1',
      'vivaldi-winter-2',
      'corelli-1',
      'corelli-3',
      'corelli-5',
      'richter-spring-2',
      'richter-summer-3',
      'richter-winter-2',
      'richter-winter-3',
      'k525-mvt1',
      'k525-mvt2',
      'k525-mvt3',
      'k525-mvt4',
      'corelli4-mvt1',
      'corelli4-mvt2',
      'corelli4-mvt4',
      'paganini-cap24-full',
    ],
    citationIds: [
      'zychowicz-2011',
      'somfai-1996',
      'kovacs-2013',
      'talbot-2000',
      'allsop-1999',
      'van-boer-2017',
      'grebneva-2018',
    ],
  },
  {
    id: 'node-war-of-romantics',
    pillarId: 'historical-context',
    title: 'A romantikusok háborúja: Újnémet iskola és abszolút zene',
    summary:
      'A 19. század közepének nagy esztétikai vitája Liszt és Wagner programzenei forradalma, valamint Brahms és Hanslick abszolút zenei hagyománya között.',
    deepExplanation:
      'Az 1850-es és 1860-as években az európai zeneélet két táborra szakadt: a weimari Újnémet iskola (Liszt Ferenc, Richard Wagner és köre, Alan Walker, 1989) a költői eszme által vezérelt programzenét, a szimfonikus költeményt és az egytételes formai megújulást hirdette, míg a lipcsei-bécsi konzervatív kör (Johannes Brahms, Joseph Joachim és Eduard Hanslick kritikus) a tisztán hangszeres, önmagában megálló abszolút zene és a klasszikus-barokk formai fegyelem mellett állt ki. Az 1860-as hírhedt kiáltvány nyílt szakítást hozott, mégis a Szalon két mesterműve bizonyítja, milyen termékeny volt mindkét út: Liszt h-moll szonátája programcím nélkül is lenyűgöző formai szigorral egyesíti a szonátát és a ciklust (Hamburger Klára, 1986), Brahms IV. szimfóniája pedig történelmi formákban (szonáta, fríg modalitás, bachi passacaglia) valósít meg mélyen modern motivikus fejlesztést (Walter Frisch, 2003).',
    laymanExplanation:
      'A 19. században heves vita folyt arról, merre haladjon tovább a zene: Liszték szerint merész, új formákra és irodalmi-költői ihletésre volt szükség, míg Brahmsék a régi nagy mesterek (Bach és Beethoven) tiszta hangszeres rendjét akarták továbbvinni. Ma már látod, hogy mindkét tábor halhatatlan remekműveket adott, és a Szalonban közvetlenül egymás mellett hallgathatod meg a két irányzat csúcspontját.',
    relatedWorkIds: [
      'liszt-sonata-bminor',
      'brahms-sym4',
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
    ],
    relatedSectionIds: [
      'liszt-s178-expo',
      'brahms4-mvt1',
      'brahms4-mvt4',
      'berlioz-fantastique-mvt1',
      'smetana-moldau-s8',
    ],
    citationIds: [
      'walker-1989',
      'hamburger-1986',
      'frisch-2003',
      'gorodeisky-2016',
      'fodor-2011',
      'doge-2018',
    ],
  },
  {
    id: 'node-ethnomusicology-folk-research',
    pillarId: 'historical-context',
    title: 'Népzenekutatás és etnomuzikológia',
    summary:
      'A fonográfos terepgyűjtéstől az összehasonlító zenetudományig: hogyan formálta át a parasztzene tudományos feltárása Bartók modern stílusát és Brahms forrásszemléletét.',
    deepExplanation:
      'Az etnomuzikológia (összehasonlító népzenekutatás) a 20. század elején vált önálló tudományággá, amelyben Bartók Béla és Kodály Zoltán 1905-től végzett fonográfos gyűjtőútjai világtörténelmi fordulatot hoztak (Kroó György, 1980; Somfai László, 1996). Bartók nem egzotikus díszítésként idézett népdalokat, hanem a magyar, román, szlovák, délszláv és észak-afrikai parasztzene belső szerkezeti törvényeit (pentatónia, modális hangsorok, aszimmetrikus ritmusok, parlando-rubato előadásmód) emelte be saját magas műzenei nyelvébe, ami az Sz. 106 II. és IV. tételének ritmikai és modális világában is tisztán hallható. Előzményként már a 19. században Brahms is mély filológiai érdeklődéssel kutatta a régi német népdalokat (Volkslieder) és kora újkori énekforrásokat, amelyeket Natasha Loges (2012) elemzése szerint alkotói módszerének szerves részévé tett.',
    laymanExplanation:
      'Bartók fonográffal a hátán járta a falvakat, hogy lejegyezze az eredeti, régi parasztdalokat, mielőtt eltűnnének. Ebből született a modern népzenekutatás, és ebből a friss, őszinte forrásból merítve újította meg a 20. századi komolyzenét, folytatva azt a kíváncsi hagyománykutatást, amely már Brahms műhelyében is elkezdődött.',
    relatedWorkIds: [
      'bartok-sz106',
      'brahms-sym4',
      'vaughan-williams-lark',
      'leontovych-carol',
      'kodaly-galanta',
      'kodaly-hary-janos',
      'brahms-hungarian-dances',
      'smetana-moldau',
      'dvorak-sym9',
    ],
    relatedSectionIds: [
      'sz106-mvt2',
      'sz106-mvt4',
      'brahms4-mvt2',
      'vaughan-williams-lark-full',
      'leontovych-carol-full',
      'kodaly-galanta-full',
      'hary-3-song',
      'hary-5-intermezzo',
      'brahms-hd-no5',
      'smetana-moldau-s4',
      'dvorak-sym9-mvt1',
      'dvorak-sym9-mvt2',
      'dvorak-sym9-mvt3',
      'dvorak-sym9-mvt4',
    ],
    citationIds: [
      'kroo-1980',
      'somfai-1996',
      'loges-2012',
      'kennedy-1964',
      'eosze-1977',
      'peresunko-2019',
      'pavai-2022',
      'platt-2012',
      'vejvodova-2019',
      'schick-1994',
    ],
  },
  {
    id: 'node-verismo-aria-dramaturgy',
    pillarId: 'historical-context',
    title: 'Verizmus és a késő romantikus olasz operaária dramaturgiája',
    summary:
      'Hogyan olvasztja össze Puccini a nyers színpadi realizmust, a beszédszerű parlando-recitativót és a zenekari motívum-emlékezetet egyetlen katartikus monológáriában.',
    deepExplanation:
      'A 19. század végének olasz verista operaáramlata (Mascagni, Leoncavallo, és sajátos, kifinomult szintézissel Giacomo Puccini, Julian Budden, 2002) a mitológiai hősiesség helyett hús-vér szereplők szélsőséges lélektani pillanatait vitte színpadra. A Tosca III. felvonásában, Cavaradossi „E lucevan le stelle” áriájában a hagyományos zárt áriaforma teljesen átalakul: a zenekar szólóklarinétja idézi fel a szerelmi emlékmotívumot, miközben az énekes megtört parlando-deklamációval beszél fölötte, és csak a belső gát átszakadásakor („O dolci baci”) veszi át a fődallamot, amely a „Muoio disperato!” kétségbeesett csúcspontjában teljesedik ki.',
    laymanExplanation:
      'A verizmus az „igazság” operája: nem távoli hősökről, hanem valódi emberi félelemről, szerelemről és fájdalomról szól. Puccini ezért nem díszes, régimódi dalbetétet ír Cavaradossinak, hanem szinte filmszerűen követi a gondolatait a halk visszaemlékezéstől a szívbemarkoló kiáltásig.',
    relatedWorkIds: [
      'puccini-tosca',
      'verdi-aida',
      'mozart-zauberflote-queen',
      'bizet-carmen-overture-habanera',
      'verdi-nabucco-va-pensiero',
    ],
    relatedSectionIds: [
      'tosca-elucevan-full',
      'aida-ritorna-full',
      'zauberflote-queen-full',
      'bizet-carmen-habanera-full',
      'verdi-nabucco-va-pensiero-full',
    ],
    citationIds: [
      'budden-2002',
      'baragwanath-2008',
      'blaszkiewicz-2022',
      'rothstein-2008',
      'durand-2017',
      'robin-2020',
      'bonomi-2013',
      'parker-2012',
    ],
  },
  {
    id: 'node-baroque-ritornello-program-music',
    pillarId: 'form-architecture',
    title: 'Barokk ritornell-forma és hangszeres programzene',
    summary:
      'A visszatérő zenekari tutti-téma (ritornell) és a virtuóz szólóepizódok hangnemi váltakozása, amely Vivaldi szonettes évszakfestését és Bach oratórium-tételeit egyaránt hordozza.',
    deepExplanation:
      'Antonio Vivaldi tökéletesítette a késő barokk versenymű központi szerkezeti elvét, a ritornell-formát (Michael Talbot, 2000): egy karakteres, modulálható zenekari téma (ritornell) újra és újra visszatér különböző hangnemekben, keretbe foglalva a szólóhangszer vagy énekes egyre virtuózabb, moduláló epizódjait. A négy évszakban Vivaldi ezt a szilárd formai gerincet költői programmal és a 6 standard nyugati ütemfajta kontrasztos váltogatásával (Open Music Theory, Shaffer - Hughes - Moseley, 2014) tölti meg: az egyszerű négyes (4/4) és hármas (3/4, 3/8) tételek feszes, kettes osztású motorikáját élesen szembeállítja az összetett (12/8-os, pontozott ütésegységű, hármas osztású) Tavasz-finálé ringatózó pásztortáncával. J. S. Bach ugyanezt a vivaldiánus ritornell-elvet és metrikus világosságot ültette át a Karácsonyi oratórium nyitókórusába és szólóáriáiba (Christoph Wolff, 2000; Nikolaus Harnoncourt, 1989).',
    laymanExplanation:
      'A ritornell olyan, mint egy zenekari refrén: újra és újra felcsendül más-más hangnemben, a kettő között pedig a szólóhegedű (Vivaldinál) vagy az énekes (Bachnál) szabadon meséli el a saját kalandját. Figyeld meg közben a ritmusváltásokat is: Vivaldi az egyszerű, pattogó ütemektől (ahol egy ütés ketté oszlik, mint a nyári viharban) egyetlen mozdulattal vált át az összetett, hármasan ringatózó 12/8-os pásztortáncra!',
    relatedWorkIds: [
      'vivaldi-four-seasons',
      'bach-bwv248',
      'richter-recomposed',
      'telemann-trumpet-d',
      'bach-bwv243',
      'bach-bwv140',
      'handel-water-music',
      'corelli-op6-4',
    ],
    relatedSectionIds: [
      'vivaldi-spring-1',
      'vivaldi-summer-3',
      'vivaldi-autumn-1',
      'vivaldi-winter-1',
      'bwv248-1',
      'bwv248-4',
      'bwv248-8',
      'richter-spring-1',
      'richter-summer-3',
      'richter-winter-1',
      'telemann-td-2',
      'telemann-td-4',
      'bwv243-1',
      'bwv243-2',
      'bwv243-8',
      'bwv243-12',
      'bwv140-3',
      'bwv140-6',
      'water-suite1-f',
      'water-suite2-d',
      'corelli4-mvt1',
      'corelli4-mvt4',
    ],
    citationIds: [
      'talbot-2000',
      'wolff-2000',
      'harnoncourt-1989',
      'fink-2005',
      'zohn-2008',
      'braunschweig-2023',
      'izergina-2020',
      'omt-meter-rhythm',
      'grebneva-2018',
    ],
  },
  {
    id: 'node-concerto-grosso-pastorale',
    pillarId: 'form-architecture',
    title: 'Concerto grosso (concertino és ripieno) és karácsonyi pastorale',
    summary:
      'A kis szólistacsoport (concertino) és a teljes vonóskar (ripieno) barokk párbeszéde, valamint a 12/8-os, dudabasszusos itáliai karácsonyi pastorale hagyománya.',
    deepExplanation:
      'Arcangelo Corelli op. 6-os sorozatával (Peter Allsop, 1999) vált klasszikussá a concerto grosso műfaja, amelyben három szólista (két hegedű és cselló: a concertino) lép kiegyensúlyozott térbeli és dinamikai párbeszédbe a teljes vonószenekarral (ripieno). A római karácsonyi hagyomány különleges gyöngyszeme a 12/8-os Pastorale: kitartott kvint- vagy tonika-orgonapont (dudabasszus) felett ringatózó terc-párhuzamok idézik meg az olasz pásztorok (pifferari) éjféli zenéjét, amely Corelli op. 6 Nr. 8 zárótételében és Vivaldi Tavasz-fináléjában egyaránt felejthetetlen formát öltött (Michael Talbot, 2000; Nikolaus Harnoncourt, 1989).',
    laymanExplanation:
      'A concerto grossóban nem egyetlen magányos szólista áll szemben a zenekarral, hanem egy háromtagú kis csapat beszélget barátságosan a nagy vonóskarral. A karácsonyi pastorale pedig a régi itáliai pásztorok éjféli dudazenéjét varázsolja vonósokra: mély, hosszan búgó alaphang felett két hegedű ringatózik, mint egy békés altatódal.',
    relatedWorkIds: [
      'corelli-op6-8',
      'vivaldi-four-seasons',
      'gruber-silent-night',
      'handel-messiah-part1',
      'telemann-trumpet-d',
      'telemann-hirten',
      'adam-o-holy-night',
      'corelli-op6-4',
    ],
    relatedSectionIds: [
      'corelli-1',
      'corelli-2',
      'corelli-3',
      'corelli-6',
      'vivaldi-spring-3',
      'gruber-silent-night-full',
      'messiah1-9',
      'messiah1-10',
      'telemann-td-1',
      'telemann-td-3',
      'telemann-hirten-1',
      'telemann-hirten-2',
      'telemann-hirten-3',
      'adam-ohn-full',
      'corelli4-mvt1',
      'corelli4-mvt2',
      'corelli4-mvt3',
      'corelli4-mvt4',
    ],
    citationIds: [
      'allsop-1999',
      'talbot-2000',
      'harnoncourt-1989',
      'smith-2016',
      'van-boer-2017',
      'studwell-1995',
      'zohn-2008',
      'braunschweig-2023',
      'pakozdi-2013',
      'boyle-2017',
      'grebneva-2018',
    ],
  },
  {
    id: 'node-oratorio-parody-chorale',
    pillarId: 'historical-context',
    title: 'Barokk oratórium, paródiaeljárás és evangélikus korál',
    summary:
      'Hogyan épít Bach az evangéliumi recitativóból, világi kantátákból átlényegített áriákból (paródia) és közösségi korálokból egységes karácsonyi zenedrámát.',
    deepExplanation:
      'A lutheránus barokk oratórium három eltérő nézőpontot sző egyetlen dramaturgiává (Christoph Wolff, 2000): a bibliai történetet elbeszélő Evangélista recitativóit, a személyes lelki reflexiót hordozó szólóáriákat és a gyülekezet közös imáját megtestesítő négyszólamú korálokat. A Karácsonyi oratórium (BWV 248) híres példája a barokk paródiaeljárásnak (amely a 18. században nem gúnyolódást, hanem igényes, új szövegre történő átkomponálást jelentett): Bach korábbi világi köszöntő-kantátáinak (BWV 213, BWV 214) legszebb tételeit emelte át gondos hangfestő és retorikai finomhangolással a karácsonyi ünnepkörbe (Nikolaus Harnoncourt, 1989).',
    laymanExplanation:
      'A zenetörténetben a „paródia” nem viccelődést jelent: Bach úgy gondolta, hogy a szász udvarnak írt ragyogó ünnepi zenéi túl értékesek ahhoz, hogy csak egyszer szólaljanak meg, ezért új, karácsonyi szöveggel és finom módosításokkal örök életű egyházi mesterművé emelte őket a Karácsonyi oratóriumban.',
    relatedWorkIds: [
      'bach-bwv248',
      'handel-messiah',
      'telemann-hirten',
      'bach-bwv243',
      'bach-bwv140',
    ],
    relatedSectionIds: [
      'bwv248-1',
      'bwv248-2',
      'bwv248-4',
      'bwv248-5',
      'bwv248-7',
      'bwv248-8',
      'bwv248-9',
      'handel-messiah-hallelujah',
      'telemann-hirten-1',
      'telemann-hirten-4',
      'telemann-hirten-7',
      'telemann-hirten-10',
      'telemann-hirten-12',
      'bwv243-10',
      'bwv140-1',
      'bwv140-4',
      'bwv140-7',
    ],
    citationIds: [
      'wolff-2000',
      'harnoncourt-1989',
      'burrows-1991',
      'durr-2005',
      'melamed-2015',
      'boyle-2017',
      'remes-2020',
    ],
  },
  {
    id: 'node-classical-surprise-variation',
    pillarId: 'form-architecture',
    title: 'Klasszikus témavariáció, menüett és szimfonikus humor',
    summary:
      'Hogyan teszi Joseph Haydn a várakozások játékos kijátszását, a karaktervariációt és a scherzo-sebességű menüettet a bécsi klasszika szerkezeti motorjává.',
    deepExplanation:
      'A bécsi klasszikus szimfóniában (Charles Rosen, 1977; H. C. Robbins Landon, 1976) a zenei humor nem külső geg, hanem formai intelligencia: pontosan azért működik, mert a hallgató világos klasszikus periódus- és dinamikai elvárásait fordítja ki. Haydn 94. szimfóniájának C-dúr Andante tétele az egyszerű, kétszer halkan elhangzó dallamot egyetlen fortissimo üstdobütéssel billenti ki, majd négy kontrasztos karaktervariációval (csipkefinom hegedű-ellenpont, viharos c-moll dráma, oboás díszítés, ünnepélyes rézfúvós apoteózis) bontja ki, míg a III. tétel szélsebes Allegro molto menüettje már a beethoveni scherzo közvetlen elődje.',
    laymanExplanation:
      'Haydn úgy játszik a hallgató fülével, mint egy zseniális történetmesélő: elaltatja a figyelmedet egy ártatlan, halk dallammal, majd rácsap az üstdobra, és utána négyszer is egészen új ruhába öltözteti ugyanazt a témát, a gyengéd suttogástól a viharos drámáig.',
    relatedWorkIds: ['haydn-sym94', 'mozart-eine-kleine'],
    relatedSectionIds: ['haydn94-mvt2', 'haydn94-mvt3', 'k525-mvt2', 'k525-mvt4'],
    citationIds: [
      'landon-1976',
      'rosen-1977',
      'hodgson-2020',
      'friedman-2025',
      'proksch-2009',
      'mastic-2015',
      'bakulina-2017',
    ],
  },
  {
    id: 'node-polyrhythm-ostinato-sacre',
    pillarId: 'harmony-tonality',
    title: 'Poliritmia, blokkforma és politonalitás a Tavaszi áldozatban',
    summary:
      'Hogyan szakít Sztravinszkij a hagyományos szimfonikus fejlesztéssel egymásra rétegzett ostinatók, politonális akkordtömbök és folyton változó ütemmutatók segítségével.',
    deepExplanation:
      'A Tavaszi áldozatban (Richard Taruskin, 1996; Peter Hill, 2000) a ritmus nem a dallam kísérője, hanem önálló, elsődleges szerkezetalkotó erő. Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) által leírt 6 standard nyugati ütemfajta (az egyszerű 2, 3, 4 és az összetett 6, 9, 12 felső számú, szimmetrikus csoportosítású metrumok) rendszerét Sztravinszkij gyökeresen megbontja: miközben a gyors osztási réteg (a nyolcadok vagy tizenhatodok állandó rácsa) egyenletesen zakatol, a felette lévő csoportosítás és hangsúlyrend ütemről ütemre átrendeződik (például 3/16, 2/16, 5/16 váltásokkal). Ezt az állandó osztás feletti aszimmetrikus csoportosítást Sztravinszkij politonalitással (mint a „Tavaszi jóslatok” Fesz-dúr és Esz7 ütközése, vagy a II. rész bevezetésének d-moll és cisz-moll lebegése) és blokkszerű montázstechnikával egyesíti, egészen a záró Áldozati tánc extatikus csúcspontjáig.',
    laymanExplanation:
      'Sztravinszkij 1913-ban szétfeszítette a nyugati zene 6 megszokott, szabályos ütemfajtáját (a kiszámítható 2-es, 3-as, 4-es és 6-os, 9-es, 12-es lüktetést): meghagyta a háttérben zakatoló, egyenletes kis dob- és vonósütéseket, de a nagy hangsúlyokat ütemről ütemre kiszámíthatatlan helyekre dobálta át. Ha ehhez hozzáteszed, hogy egyszerre két különböző akkordot is egymásnak ütköztetett, rögtön érted, miért olyan vad, friss és elemi erejű a Tavaszi áldozat még ma is!',
    relatedWorkIds: ['stravinsky-sacre'],
    relatedSectionIds: [
      'sacre-p1-augurs',
      'sacre-p1-earth',
      'sacre-p2-sacrificial',
    ],
    citationIds: [
      'taruskin-1996',
      'hill-2000',
      'weir-2013',
      'jarvinen-2013',
      'woodruff-2006',
      'omt-meter-rhythm',
      'mccandless-2013',
      'lucas-2018',
    ],
  },
  {
    id: 'node-orchestration-promenade-pictures',
    pillarId: 'performance-practice',
    title: 'Szimfonikus hangszerelés és Promenád-dramaturgia (Muszorgszkij - Ravel)',
    summary:
      'Hogyan köt össze egy visszatérő, átalakuló sétadallam tíz önálló festményt, és hogyan alakítja át Maurice Ravel hangszerelése a zongoraszövetet zenekari hangszínpalettává.',
    deepExplanation:
      'Az Egy kiállítás képei kettős mestermű (Michael Russ, 1992): Muszorgszkij 1874-es zongoraciklusában a váltakozó 5/4-es és 6/4-es Promenád nem puszta közjáték, hanem pszichológiai kötőanyag, amely minden kép után átveszi az imént látott jelenet hangnemét és érzelmi súlyát, majd a Cum mortuis tételben és A kijevi nagykapuban szervesen összeolvad a képekkel. Maurice Ravel 1922-es zenekari átirata a modern hangszerelés tankönyvi csúcspontja: ahelyett, hogy egyenletesen szétosztaná a hangokat, minden karakterhez ikonikus szólószínt társít (szólótrombita a Promenádhoz, altszaxofon az Ódon várkastélyhoz, tenortuba a Bydlóhoz, szordínós pikolótrombita Schmuÿléhez, csőharangok és teljes rézfúvóskar Kijev nagykapujához).',
    laymanExplanation:
      'Gondolj Ravel hangszerelésére úgy, mint amikor egy fekete-fehér grafikasorozatot a világ legjobb festője káprázatos színekkel kelt életre: minden egyes festményhez pontosan a legbeszédesebb szólóhangszert választotta ki, a képek között visszatérő sétadallam (Promenád) pedig végig kézen fog és elárulja, milyen hangulatban lépsz tovább a galériában.',
    relatedWorkIds: [
      'mussorgsky-pictures',
      'kodaly-hary-janos',
      'tchaikovsky-nutcracker',
    ],
    relatedSectionIds: [
      'pictures-prom1',
      'pictures-castle',
      'pictures-goldenberg',
      'pictures-kiev',
      'hary-1-prelude',
      'hary-2-clock',
      'hary-4-napoleon',
      'nutcracker-3-sugarplum',
      'nutcracker-8-flowers',
    ],
    citationIds: ['russ-1992', 'mcadams-2022', 'wiley-1985', 'beavers-2021'],
  },
  {
    id: 'node-goldberg-canon-architecture',
    pillarId: 'form-architecture',
    title: 'A Goldberg-variációk 32 ütemes basszusváza és kánon-építészete',
    summary:
      'Hármas ciklusok, prímről nónáig növekvő kilenc kánon, két félidőt elválasztó Francia nyitány, három g-moll mélység és a visszatérő Aria da Capo.',
    deepExplanation:
      'J. S. Bach 1741-es Goldberg-variációi (BWV 988) a barokk formai építészet legmérnökibb szimmetriáját valósítják meg (Peter Williams, 2001; Christoph Wolff, 2000; Nikolaus Harnoncourt, 1989). Mind a harminc variáció az Ária 32 ütemes, ereszkedő basszusvázára épül, és szigorú hármas egységekbe (10 x 3) rendeződik: karakterdarab (tánc, fughetta, nyitány) -> virtuóz kétmanuálos arabeszk -> szigorú kánon. A kilenc kánon belépési hangköze lépcsőzetesen tágul a 3. variáció prímjétől a 27. variáció nónájáig (a 12. és 15. ráadásul tükörfordításban!), a 16. variáció Francia nyitánya pontosan két félidőre bontja a művet, a 15., 21. és 25. g-moll variációk mély drámai tengelyt alkotnak, a 30. Quodlibet után pedig a hangról hangra azonos Aria da Capo zárja be a kört.',
    laymanExplanation:
      'A Goldberg-variációk olyan, mint egy zenei építészeti csoda, amelyben minden tégla a helyén van: harminc változat fut végig ugyanazon a 32 ütemes alapvázon, és minden harmadik darab egy kánon (egymást kergető dallampár), amely mindig egy hanggal nagyobb távolságra nyílik szét. Félúton egy ünnepélyes nyitány indítja a második félidőt, három gyönyörű, szomorú moll tétel ad neki mélységet, a végén pedig a nyitó Ária csendes visszatérése koronázza meg az utazást.',
    relatedWorkIds: ['bach-bwv988'],
    relatedSectionIds: [
      'bwv988-aria',
      'bwv988-var3',
      'bwv988-var15',
      'bwv988-var16',
      'bwv988-var25',
      'bwv988-var30',
      'bwv988-aria-dacapo',
    ],
    citationIds: ['williams-2001', 'wolff-2000', 'harnoncourt-1989', 'rector-2021'],
  },
  {
    id: 'node-octatonic-polytonality',
    pillarId: 'harmony-tonality',
    title: 'Oktatónia, politonalitás és a „Tavaszi jóslatok” akkordja',
    summary:
      'A váltakozó egész- és félhanglépésekből épülő nyolcfokú skála és a két különböző hangnem egyidejű ütköztetése Sztravinszkij, Muszorgszkij és Bartók világában.',
    deepExplanation:
      'Az oktatonikus skála (egész- és félhanglépések szigorú váltakozása, amelyet az orosz iskolában Rimszkij-Korszakov honosított meg, majd Richard Taruskin, 1996 részletesen feltárt) négy szimmetrikus tengelypontot kínál, amelyek természetes módon teszik lehetővé két különböző dúr vagy moll akkord egyidejű megszólaltatását (politonalitás). A Tavaszi áldozat „Tavaszi jóslatok” tételében Sztravinszkij mély Fesz-dúr hármashangzatra rétegez felső Esz-dúr domináns szeptimakkordot (Peter Hill, 2000), a II. rész bevezetésében pedig d-moll és cisz-moll akkordokat csúsztat egymásra. Ennek a szimmetrikus hangrendszernek közvetlen rokonai bukkannak fel Muszorgszkij Baba-Jaga tételének kromatikus-oktatonikus ugrásaiban (Michael Russ, 1992) és Bartók Sz. 106-os művének poláris tengelyrendszerében (Lendvai Ernő, 1955).',
    laymanExplanation:
      'Képzeld el, hogy egyszerre két teljesen más hangnemű akkordot ütsz le a zongorán vagy a nagyzenekaron, és ahelyett, hogy zavaros zaj születne, feszült, mágikus, modern színt kapsz! Ezt a trükköt teszi lehetővé az oktatonikus (egész- és félhangokat váltogató) skála: Sztravinszkij híres „Tavaszi jóslatok” akkordjától Muszorgszkij boszorkánytáncán át Bartók legyező-fúgájáig ez adja a 20. század elejének villanyozó erejét.',
    relatedWorkIds: [
      'stravinsky-sacre',
      'mussorgsky-pictures',
      'bartok-sz106',
      'prokofiev-romeo-juliet',
      'holst-planets',
    ],
    relatedSectionIds: [
      'sacre-p1-augurs',
      'sacre-p1-abduction',
      'sacre-p2-intro',
      'pictures-babayaga',
      'sz106-mvt1',
      'holst-planets-mercury',
      'holst-planets-neptune',
    ],
    citationIds: [
      'taruskin-1996',
      'hill-2000',
      'russ-1992',
      'lendvai-1955',
      'bazayev-2018',
    ],
  },
  {
    id: 'node-timbral-blend-stratification',
    pillarId: 'performance-practice',
    title: 'Hangszín-összeolvadás (blend), szólam-integráció és zenekari rétegződés',
    summary:
      'Hogyan olvaszt össze vagy választ külön a hallásunk hangszeres rétegeket: a modern hangszerelés halláspszichológiai taxonómiája (TOGE).',
    deepExplanation:
      'Stephen McAdams, Meghan Goodchild és Kit Soden (2022) halláspszichológiai TOGE-taxonómiája Albert Bregman jelenetelemzése alapján három fő zenekari hatást különböztet meg: egyidejű csoportosítást (hangszín-összeolvadás / blend, például Ravel Bolérójának felhangsoros „orgonaregiszter” keverése), szekvenciális csoportosítást (szólam-integráció és több rétegre bontott előtér-középtér-háttér rétegződés) és szegmentális csoportosítást (hangszínváltások, visszhangok és szakaszhatárok). Maurice Ravel 1922-es Egy kiállítás képei hangszerelése (Michael Russ, 1992) a stabil szólam-integráció iskolapéldája, ahol a fafúvósok pontos indítási szinkronnal és párhuzamos mozgással olvadnak össze a vonósokkal; Mahler V. szimfóniája (Theodor W. Adorno, 1960) a többrétegű szimfonikus rétegződés, Sztravinszkij az átalakuló szólam-elkülönülés, Haydn londoni szimfóniái pedig a világos hangszín-kontrasztú szakaszhatárok mesterművei, míg Bartók az Sz. 106 III. tételében a celesta, hárfa és vonósok irizáló keverésével teremt új, összetett hangszínt.',
    laymanExplanation:
      'Amikor egy nagyzenekart hallgatsz, az agyad villámgyorsan dönt: ha két hangszer pontosan egyszerre indul és együtt mozog, akkor egyetlen vadonatúj, gazdag színként olvadnak össze (ezt hívják blendnek, aminek Maurice Ravel volt a legnagyobb mestere az Egy kiállítás képeiben). Ha viszont eltérő ritmusban és színnel szólnak, a füled tisztán szétválasztja a fődallam előterét a háttér kíséretétől, mint Mahler, Bartók, Sztravinszkij vagy Haydn nagyzenekari festményein.',
    relatedWorkIds: [
      'mussorgsky-pictures',
      'stravinsky-sacre',
      'mahler-sym5',
      'haydn-sym94',
      'bartok-sz106',
      'tchaikovsky-nutcracker',
      'ravel-bolero',
      'strauss-zarathustra',
      'verdi-aida',
      'strauss-till-eulenspiegel',
      'rossini-barber-overture',
      'bizet-carmen-overture-habanera',
      'beethoven-sym9',
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'holst-planets',
      'williams-star-wars-suite',
      'debussy-la-mer',
    ],
    relatedSectionIds: [
      'pictures-prom1',
      'pictures-castle',
      'pictures-kiev',
      'sacre-p1-intro',
      'mahler5-mvt3',
      'haydn94-mvt2',
      'sz106-mvt3',
      'nutcracker-1-overture',
      'nutcracker-3-sugarplum',
      'nutcracker-6-chinese',
      'nutcracker-8-flowers',
      'aida-ritorna-full',
      'till-eulenspiegel-full',
      'rossini-barber-overture-full',
      'bizet-carmen-habanera-full',
      'beethoven-sym9-mvt1',
      'beethoven-sym9-mvt2',
      'beethoven-sym9-mvt3',
      'beethoven-sym9-mvt4',
      'berlioz-fantastique-mvt2',
      'berlioz-fantastique-mvt3',
      'berlioz-fantastique-mvt4',
      'smetana-moldau-s1',
      'smetana-moldau-s3',
      'smetana-moldau-s5',
      'smetana-moldau-s7',
      'holst-planets-venus',
      'holst-planets-mercury',
      'holst-planets-saturn',
      'holst-planets-uranus',
      'holst-planets-neptune',
      'williams-sw-throne-room',
      'debussy-lamer-mvt1',
      'debussy-lamer-mvt2',
      'debussy-lamer-mvt3',
    ],
    citationIds: [
      'mcadams-2022',
      'russ-1992',
      'adorno-1960',
      'wiley-1985',
      'grabocz-2006',
      'beavers-2021',
      'blaszkiewicz-2022',
      'macneil-2010',
      'pipas-2025',
      'santoso-2023',
      'stankis-2015',
    ],
  },
  {
    id: 'node-canon-quodlibet-french-overture',
    pillarId: 'form-architecture',
    title: 'Kánon-sorozat, Francia nyitány és Quodlibet (BWV 988)',
    summary:
      'Hogyan koronázza meg Bach a Goldberg-variációk kilenc lépcsőzetes kánonját királyi Francia nyitánnyal félúton és népdalokat összefonó Quodlibettel a fináléban.',
    deepExplanation:
      'A Goldberg-variációk (BWV 988) belső dramaturgiáját három pillér tartja tökéletes egyensúlyban (Peter Williams, 2001; Christoph Wolff, 2000; Nikolaus Harnoncourt, 1989). A kilenc kánon a 3. variáció prímjétől a 27. variáció nónájáig minden harmadik tételben egy hanggal táguló belépési távolságot jár be (a 12. és 15. ráadásul tükörfordításban, a 27. pedig kísérő basszus nélkül, tiszta kétszólamúságban). A ciklus pontos felezőpontján a 16. variáció ünnepélyes, élesen pontozott ritmusú Francia nyitánya (Lully-stílusú lassú bevezetés és 3/8-os fugato) nyitja meg a második félidőt. A 30. variációban a várt tizedik kánon helyett Bach humoros, emberi melegséggel teli Quodlibetben fűz össze két korabeli német népdalt az Ária 32 ütemes basszusvázára, megmutatva, hogyan találkozik a legmagasabb bachi kontrapunkt (amely már a weimari BWV 582 fúgájában is ragyogott) a derűs életörömmel.',
    laymanExplanation:
      'Bach a Goldberg-variációkba három olyan zenei meglepetést épített, amitől egy órán át sem lankad a figyelmed: minden harmadik darab egy egyre táguló kánon (egymást kergető dallampár), pontosan félúton egy királyi Francia nyitány húzza fel újra a függönyt, a harmincadik variációban pedig egy újabb szigorú kánon helyett vidám népdal-egyveleggel (Quodlibettel) mosolyog ránk a mester!',
    relatedWorkIds: ['bach-bwv988', 'bach-bwv582', 'handel-water-music'],
    relatedSectionIds: [
      'bwv988-var3',
      'bwv988-var15',
      'bwv988-var16',
      'bwv988-var27',
      'bwv988-var30',
      'bwv582-fuga',
      'water-suite1-f',
      'water-suite3-g',
    ],
    citationIds: ['williams-2001', 'wolff-2000', 'harnoncourt-1989', 'rector-2021'],
  },
  {
    id: 'node-english-pastoral-modality',
    pillarId: 'harmony-tonality',
    title: 'Angol pasztorális modalitás, pentatónia és kadencia-repülés',
    summary:
      'Hogyan teremt Vaughan Williams ütemvonal nélküli pentaton hegedűkadenciából és dór-modális harmóniákból súlytalan, természetközeli pasztorális időt.',
    deepExplanation:
      'Ralph Vaughan Williams az angol népdalgyűjtésből és a Tudor-kori egyházi polifóniából olyan modális harmóniavilágot alkotott, amely tudatosan elkerüli a késő romantikus domináns-tonika kényszert (Michael Kennedy, 1964). Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) modális keverésről (modal borrowing) szóló elve remekül megvilágítja a zenekari kíséret finom színváltásait is: mivel új hangnemet csak zárlat (kadencia) erősíthet meg, a kadenciát tudatosan kerülő, névrokon (azonos alaphangú) móduszokból átszűrődő kölcsönakkordok moduláció nélkül, lebegő színekként egészítik ki az e-dór és pentaton világot. A felröppenő pacsirta (The Lark Ascending) nyitó és záró szólóhegedű-kadenciája ütemvonal nélkül (senza misura), tiszta pentaton és dór fordulatokkal emelkedik a magasba: a félhang-vezetőhangok hiánya és a zárlat nélküli modális keverés együtt teremti meg a 20. századi angol pasztorális stílus súlytalan tágasságát.',
    laymanExplanation:
      'Azért érzed úgy, mintha tényleg egy madár lebegne a felhők között, mert Vaughan Williams elhagyta a sürgető zárlatokat és az ütemvonalakat is! Az ősi öthangos (pentaton) és dór népdalskálákhoz a zenekar finom, zárlat nélkül kölcsönzött modális akkordszíneket kever, így nem billen át másik hangnembe a zene, a hegedű pedig szabadon, súlytalanul kanyaroghat előtted egészen a csendig.',
    relatedWorkIds: ['vaughan-williams-lark', 'holst-planets'],
    relatedSectionIds: ['vaughan-williams-lark-full', 'holst-planets-jupiter'],
    citationIds: ['kennedy-1964', 'omt-modal-mixture'],
  },
  {
    id: 'node-classical-motet-sotto-voce',
    pillarId: 'performance-practice',
    title: 'Klasszikus motetta, sotto voce és enharmonikus moduláció',
    summary:
      'Mozart 46 ütemes Ave verum corpusának fojtott, áhítatos kórus-artikulációja, kromatikus középrésze és imitatív polifonikus feloldása.',
    deepExplanation:
      'A bécsi klasszikus egyházzenében (Alfred Einstein, 1945; Charles Rosen, 1977) Mozart 1791-es Ave verum corpus, K. 618 motettája a legnagyobb sűrítés csodája. A végig előírt sotto voce (fojtott, halkan suttogó hang) és az egyszerű négyszólamú homofónia megrendítő kontrasztba lép a középső szakasz („Cuius latus perforatum”) váratlan kromatikus és enharmonikus modulációjával, amely F-dúron és feszült szűkített akkordokon át vezeti a hallgatót az „Esto nobis” kánonszerű imitációjához és a megdicsőült D-dúr utójátékhoz. A kórus előadásában a vibrátó fegyelmezése, a frázisok lélegzése és a templomi tér akusztikája alapvetően alakítja a 46 ütem hatását.',
    laymanExplanation:
      'A „sotto voce” azt jelenti: suttogó, fojtott, befelé figyelő hangon. Mozart ebben a mindössze háromperces motettában megmutatta, hogy a legnagyobb érzelmi erőhöz nem hangos zenekari robbanás kell, hanem egy halkan lélegző kórus és néhány szívbemarkolóan meglepő harmóniaváltás a darab közepén.',
    relatedWorkIds: ['mozart-ave-verum', 'gruber-silent-night'],
    relatedSectionIds: ['mozart-ave-verum-full', 'gruber-silent-night-full'],
    citationIds: ['einstein-1945', 'rosen-1977', 'suurpaa-2024'],
  },
  {
    id: 'node-postminimalism-recomposition',
    pillarId: 'historical-context',
    title: 'Posztminimalizmus, fáziseltolódás és barokk újrakomponálás',
    summary:
      'Hogyan bontja elemeire és építi újjá Max Richter Vivaldi 1725-ös partitúráját repetitív hurkokkal, aszimmetrikus metrumokkal és kortárs hangszínekkel.',
    deepExplanation:
      'A 20. század második felének amerikai és európai minimalizmusa (Steve Reich, Philip Glass) a pulzáló ismétlést és a fáziseltolódást emelte fő formateremtő elvvé (Robert Fink, 2005). A 21. századi posztminimalizmus ezt a repetitív szerkesztést romantikus-barokk dallamossággal és elektronikus hangszíntervezéssel ötvözi: Max Richter 2012-es Recomposed ciklusában Vivaldi A négy évszak (Michael Talbot, 2000) hanganyagának mintegy háromnegyedét elhagyta, és a barokk standard metrumok (Open Music Theory, Shaffer - Hughes - Moseley, 2014: szimmetrikus kettes, hármas vagy négyes csoportosítású 2/3/4 és 6/9/12 ütemek) helyett a megmaradt emblematikus motívumokat aszimmetrikus csoportosítású 7/8-os fáziseltolódó hurkokba, ütemhatáron átkötött filmszerű akkordmezőkbe és motorikus ostinatókba szervezte újra, önálló kortárs nagyformát teremtve.',
    laymanExplanation:
      'A posztminimalista újrakomponálás nem egyszerű feldolgozás vagy remix: Max Richter úgy bánt Vivaldi 300 éves kottájával, mint egy építész, aki kiemeli a régi csarnok legszebb kőfaragásait, majd Vivaldi szabályos barokk négyes ütemei helyett 7/8-os, aszimmetrikusan lüktető, hipnotikus ritmushurkokba csúsztatja őket. Így azonnal ismerősnek hallod a dallamot, mégis egészen új, 21. századi időélményt kapsz!',
    relatedWorkIds: ['richter-recomposed', 'zimmer-interstellar'],
    relatedSectionIds: [
      'richter-spring-1',
      'richter-summer-3',
      'richter-autumn-1',
      'richter-winter-1',
    ],
    citationIds: [
      'fink-2005',
      'talbot-2000',
      'izergina-2020',
      'omt-meter-rhythm',
    ],
  },
  {
    id: 'node-verbunkos-cimbalom-kodaly',
    pillarId: 'historical-context',
    title: 'Magyar verbunkos, lassú-friss dramaturgia és koncertcimbalom (Kodály)',
    summary:
      'Hogyan emeli Kodály Zoltán a 18-19. századi magyar toborzótáncot (verbunkos) és a Schunda-féle koncertcimbalmot modern szimfonikus nagyformává.',
    deepExplanation:
      'A verbunkos (a német Werbung, toborzás szóból) a 18-19. századi magyar hangszeres nemzeti zene alaprétege: jellegzetessége a lassú (rapszodikus, bővített szekundokkal és éles bokázó pontozással díszített) és a fokozatosan gyorsuló friss (tüzes 2/4-es) táncpár (Eősze László, 1977). Kodály Zoltán két ikonikus műben emelte egyetemes szimfonikus szintre ezt a hagyományt: a Galántai táncokban (1933) egy 1800 körüli bécsi verbunkos-gyűjteményből és gyermekkori emlékeiből épített rondószerű egytételes nagyformát tárogatót idéző klarinét-kadenciával, míg a Háry János-szvitben (1927) a Budapesten Schunda Vencel József által tökéletesített koncertcimbalmot emelte nagyzenekari szólóhangszerré a Dal és az Intermezzo tételekben.',
    laymanExplanation:
      'A verbunkos az a büszke, pattogó, élesen pontozott magyar tánczene, amely lassú, méltóságteljes kezdésből egyre tüzesebb, fergeteges gyors táncba csap át! Kodály Zoltán a Galántai táncokban és a Háry János cimbalmos Intermezzójában az egész világ hangversenytermeibe elvitte ezt a magyar kincset.',
    relatedWorkIds: [
      'kodaly-galanta',
      'kodaly-hary-janos',
      'brahms-hungarian-dances',
    ],
    relatedSectionIds: [
      'kodaly-galanta-full',
      'hary-1-prelude',
      'hary-3-song',
      'hary-5-intermezzo',
      'hary-6-emperor',
      'brahms-hd-no1',
      'brahms-hd-no5',
    ],
    citationIds: ['eosze-1977', 'pavai-2022', 'platt-2012'],
  },
  {
    id: 'node-baroque-oratorio-chorus-handel',
    pillarId: 'form-architecture',
    title: 'Angol barokk oratórium-kórusszövés: homofónia, unisono és fúga (Händel)',
    summary:
      'Hogyan váltogatja és rétegzi Händel a Halleluja kórusban a diadalmas akkordkiáltást, az egyszólamú unisono cantus firmust és a barokk fúgát.',
    deepExplanation:
      'Georg Friedrich Händel az angol oratórium műfajában a kórust emelte a zenedráma főszereplőjévé (Donald Burrows, 1991; Nikolaus Harnoncourt, 1989). A Messiás (HWV 56, 1741) II. részét lezáró Halleluja kórusban mindössze 94 ütem alatt négy nagy barokk textúratípus fonódik egymásba: pattogó homofon akklamáció („Hallelujah”), monumentális egyszólamú kórus-unisono („For the Lord God omnipotent reigneth”), áhítatos korálszerű nyugvópont („The kingdom of this world”), végül a basszusból induló, trombitákkal megtámogatott barokk fúga („And He shall reign for ever and ever”), amelyet a felfelé lépcsőző „King of Kings” kiáltások és egy drámai generálpauza koronáz meg.',
    laymanExplanation:
      'Azért annyira hatásos Händel Halleluja kórusa, mert egy percig sem marad egyhangú: hol mindenki együtt kiált ujjongó akkordokat, hol egyetlen óriási közös hangon énekel az egész kórus, hol halkan megnyugszik, hol pedig fúgában kergetik egymást a szólamok a trombiták felett!',
    relatedWorkIds: [
      'handel-messiah',
      'handel-messiah-part1',
      'verdi-nabucco-va-pensiero',
    ],
    relatedSectionIds: [
      'handel-messiah-hallelujah',
      'messiah1-3',
      'messiah1-5',
      'messiah1-8',
      'messiah1-9',
      'verdi-nabucco-va-pensiero-full',
    ],
    citationIds: [
      'burrows-1991',
      'harnoncourt-1989',
      'willner-1996',
      'parker-2012',
    ],
  },
  {
    id: 'node-ballet-suite-celesta-tchaikovsky',
    pillarId: 'performance-practice',
    title: 'Szimfonikus balettszvit és a Mustel-cseleszta felfedezése (Csajkovszkij)',
    summary:
      'Hogyan forradalmasította Csajkovszkij a karaktertáncok hangszerelését és mutatta be a világnak Párizsból hozatott csodahangszerét, a cselesztát.',
    deepExplanation:
      'Csajkovszkij 1892-es A diótörő-szvitjében (op. 71a) minden egyes rövid balettszám önálló hangszerelési kísérlet (Roland John Wiley, 1985): a Kis nyitányban elhagyja a mély vonósokat, a Kínai táncban több oktávnyi távolságra állítja szembe a fagottokat és a pikolót, a Nádsípok táncában három fuvola kamarazenei polifóniáját kíséri pizzicato vonósokkal. A legemblematikusabb újítás mégis A cukortündér tánca, amelyben Csajkovszkij az 1891-ben Párizsban titokban megvásárolt Auguste Mustel-féle cselesztát (kalapáccsal megütött acéllemezekkel működő billentyűs hangszert) állította szembe a sötét basszusklarinéttal, megnyitva az utat a 20. századi hangszín-költészet (köztük Bartók Sz. 106-os cselesztája) felé.',
    laymanExplanation:
      'Csajkovszkij 1891-ben Párizsban talált rá a cselesztára, erre a kis zongorára hasonlító, mégis fagyos harangokként csillogó hangszerre, és titokban hazavitte Szentpétervárra, hogy ő használhassa elsőként a világon A cukortündér táncában! Ugyanez a csodás hangszer tért vissza 44 évvel később Bartók budapesti remekművében is.',
    relatedWorkIds: ['tchaikovsky-nutcracker'],
    relatedSectionIds: [
      'nutcracker-1-overture',
      'nutcracker-2-march',
      'nutcracker-3-sugarplum',
      'nutcracker-4-trepak',
      'nutcracker-5-arabian',
      'nutcracker-6-chinese',
      'nutcracker-7-reedflutes',
      'nutcracker-8-flowers',
    ],
    citationIds: ['wiley-1985', 'komarov-2025'],
  },
  {
    id: 'node-carol-ostinato-shchedryk',
    pillarId: 'harmony-tonality',
    title: 'Karácsonyi énekek zenei szerkezete: népi ostinato és 6/8-os pasztorál',
    summary:
      'Két világhírű karácsonyi archetípus: Leontovych négyhangos ukrán ostinatója (Scsedrik) és Gruber tizenkét ütemes 6/8-os bölcsődala (Csendes éj).',
    deepExplanation:
      'A karácsonyi vokális repertoár két legmaradandóbb alkotása a lehető legnagyobb gazdaságossággal ér el egyetemes hatást (William E. Studwell, 1995). Mykola Leontovych 1916-os Scsedrikje (később Carol of the Bells) egyetlen ősi, négyhangos (b-a-b-g) 3/4-es ukrán újévi ostinato-sejtre rétegez négy egyenrangú a cappella szólamot és ereszkedő ellenpontot. Ezzel szemben Franz Xaver Gruber 1818-as Csendes éje (Stille Nacht) a barokk 6/8-os siciliano-pasztorál (Corelli, Bach) békés bölcsődal-ringatását sűríti egyetlen 12 ütemes, mindössze három alapfokú harmóniára (I-V-IV-I) épülő, tökéletes arányú dallamívbe.',
    laymanExplanation:
      'Érdekes látni, hogy a két legismertebb téli-karácsonyi kórusmű egyaránt pici, egyszerű zenei építőkockákból született! A Carol of the Bells mindössze négy pörgő hangból épít egész harangzúgást, a Csendes éj pedig tizenkét ringatózó ütemből és három alapakkordból varázsol időtlen szentesti békét.',
    relatedWorkIds: [
      'leontovych-carol',
      'gruber-silent-night',
      'adam-o-holy-night',
    ],
    relatedSectionIds: [
      'leontovych-carol-full',
      'gruber-silent-night-full',
      'adam-ohn-full',
    ],
    citationIds: ['studwell-1995', 'peresunko-2019'],
  },
  {
    id: 'node-messiah-part1-prophecy-pastorale',
    pillarId: 'form-architecture',
    title: 'Próféciától a betlehemi pasztorálig: a Messiás I. részének íve',
    summary:
      'Hogyan épít Händel a komor e-moll Francia nyitánytól az ószövetségi próféciákon és a For unto us a Child is born nagykóruson át a Pifa pasztorálig és a trombitás Glory to Godig egységes karácsonyi zenedrámát.',
    deepExplanation:
      'A Messiás (HWV 56) I. része nem elbeszélő opera, hanem tökéletes hangnemi és dramaturgiai ív (Donald Burrows, 1991; Nikolaus Harnoncourt, 1989). Händel a sötét e-moll Francia nyitány után a névrokon E-dúr „Comfort ye” recitativóval bontja ki a fény motívumát, majd sötét prófécia-jelenetekkel (d-moll tűzpróba, h-moll kromatikus „darkness” unisono) fokozza a feszültséget a G-dúr „For unto us a Child is born” négyszeres akklamációjáig. Ezután következik az oratórium egyetlen elbeszélő blokkja: a 12/8-os C-dúr Pifa (dudabasszusos itáliai pasztorál), a szoprán pásztor-recitativók és az egész műben elsőként megszólaló barokk trombiták a D-dúr „Glory to God” kórusban.',
    laymanExplanation:
      'A Messiás teljes első része olyan, mint egy gyönyörűen felépített ünnepi film: komor, téli várakozással indul, sötét drámai viharokon át jut el a szikrázó „For unto us a Child is born” kórusig, aztán megáll az idő a békés Pifa pásztorzenénél, végül felcsendülnek az angyalok trombitái!',
    relatedWorkIds: ['handel-messiah-part1'],
    relatedSectionIds: [
      'messiah1-1',
      'messiah1-2',
      'messiah1-3',
      'messiah1-4',
      'messiah1-6',
      'messiah1-7',
      'messiah1-8',
      'messiah1-9',
      'messiah1-10',
    ],
    citationIds: ['burrows-1991', 'harnoncourt-1989', 'willner-1996'],
  },
  {
    id: 'node-clarino-baroque-trumpet-telemann',
    pillarId: 'performance-practice',
    title: 'Barokk clarino-trombita, természetes felhangsor és sonata da chiesa (Telemann)',
    summary:
      'Hogyan csalogatnak elő szelepek nélküli barokk natúrtrombitán kristálytiszta dallamokat a magas clarino-regiszterben, és miért hallgat a hangszer a moll lassú tételben.',
    deepExplanation:
      'A 18. századi barokk natúrtrombitán nem voltak szelepek: a zenész kizárólag az ajakfeszesség és a levegősebesség szabályozásával tudta megszólaltatni a cső természetes felhangsorát (Nikolaus Harnoncourt, 1989; Steven Zohn, 2008). Mivel a hangok csak a nyolcadik felhang fölött, az úgynevezett clarino-regiszterben rendeződnek összefüggő diatonikus skálává, Telemann D-dúr trombitaversenye (TWV 51:D7) és a Die Hirten (TWV 1:797) zárókórusa is ebben a ragyogó, királyi magasságban szárnyal, míg a versenymű III. (h-moll Grave) tételében a trombita tudatosan hallgat (tacet), teret adva a vonósok szuszpenziós ellenpontjának és a szólista pihenőjének.',
    laymanExplanation:
      'A régi barokk trombitán egyetlen billentyű vagy szelep sem volt! A trombitásnak olyan ügyesen kellett formálnia a levegőt és az ajkát, hogy a cső legmagasabb, csillogó „clarino” hangjain éneklő dallamokat és gyors futamokat játsszon, a sötétebb moll lassú tételben pedig megpihenjen.',
    relatedWorkIds: ['telemann-trumpet-d', 'telemann-hirten', 'handel-water-music'],
    relatedSectionIds: [
      'telemann-td-1',
      'telemann-td-2',
      'telemann-td-3',
      'telemann-td-4',
      'telemann-hirten-12',
      'water-suite2-d',
    ],
    citationIds: ['zohn-2008', 'harnoncourt-1989', 'horez-2020'],
  },
  {
    id: 'node-magnificat-five-voice-polyphony',
    pillarId: 'form-architecture',
    title: 'Ötszólamú polifónia (SSATB), tonus peregrinus és ciklikus keret (BWV 243)',
    summary:
      'Bach D-dúr Magnificatjának ritka ötszólamú kórusszövete, tömör stretto-fúgái, gregorián cantus firmusa és a záró doxológia ciklikus visszatérése.',
    deepExplanation:
      'Johann Sebastian Bach a lipcsei ünnepi Magnificatban (BWV 243) a szokásos négy helyett öt kórusszólamot (két szoprán, alt, tenor, basszus: SSATB) alkalmaz, amellyel rendkívüli, szimfonikus teltségű polifonikus sűrűséget ér el (Christoph Wolff, 2000; Alfred Dürr, 2005; Nikolaus Harnoncourt, 1989). Az „Omnes generationes” alig másfél perces tételében öt szólam torlódik egymásra (stretto), a „Suscepit Israel” basszus nélküli női tercettje fölött az oboa az ősi gregorián „tonus peregrinus” dallamot énekli cantus firmusként, a záró „Gloria Patri” tétel pedig a „Sicut erat in principio” (miképpen kezdetben vala) sorra szó szerint visszahozza az I. tétel nyitó Magnificat-zenéjét.',
    laymanExplanation:
      'Bach ebben a félórás remekműben négy helyett öt énekszólamot (két szopránt!) használ, így a kórus sokkal dúsabban és fényesebben ragyog. A mű végén pedig egy zseniális csavarral a „miképpen kezdetben vala” szavaknál pontosan a legelső tétel ujjongó zenéje tér vissza!',
    relatedWorkIds: ['bach-bwv243'],
    relatedSectionIds: [
      'bwv243-1',
      'bwv243-4',
      'bwv243-6',
      'bwv243-7',
      'bwv243-10',
      'bwv243-11',
      'bwv243-12',
    ],
    citationIds: ['wolff-2000', 'durr-2005', 'harnoncourt-1989', 'coca-2013'],
  },
  {
    id: 'node-chorale-cantata-wachet-auf',
    pillarId: 'form-architecture',
    title: 'Szimmetrikus korálkantáta, violino piccolo és Schübler-átirat (BWV 140)',
    summary:
      'Hogyan épít Bach Philipp Nicolai 1599-es énekének három versszakára héttételes hídformát, két szerelmi duettet és a világhírű IV. tétel kettős rétegét.',
    deepExplanation:
      'A Wachet auf, ruft uns die Stimme (BWV 140) a lutheránus korálkantáta legtisztább szimmetrikus mesterműve (Alfred Dürr, 2005; Christoph Wolff, 2000; Nikolaus Harnoncourt, 1989). A hét tételt Philipp Nicolai 1599-es énekének három versszaka keretezi és felezi meg (I. monumentális Esz-dúr korálfantázia szoprán cantus firmusszal és Alleluja-fúgával, IV. „Zion hört die Wächter singen” unisono tenorkorál független, táncos vonósellendallammal, amelyet Bach 1748-ban orgonára is átírt BWV 645 néven, és VII. négyszólamú zárókorál a magas violino piccolo csillogásával). A két fél között szimmetrikusan két recitativo-duett pár bontja ki a Lélek és a Vőlegény szerelmi dialógusát.',
    laymanExplanation:
      'A Wachet auf úgy épül fel, mint egy tökéletes szimmetrikus híd: az 1., a 4. és a 7. tételben három teljesen más köntösben tér vissza ugyanaz a régi himnusz (közte a világhírű, ringatózó „Zion hört die Wächter singen” dallammal), a közéjük ékelt részekben pedig két gyönyörű szerelmi duett hangzik fel.',
    relatedWorkIds: ['bach-bwv140'],
    relatedSectionIds: [
      'bwv140-1',
      'bwv140-3',
      'bwv140-4',
      'bwv140-6',
      'bwv140-7',
    ],
    citationIds: ['durr-2005', 'wolff-2000', 'harnoncourt-1989', 'remes-2020'],
  },
  {
    id: 'node-bolero-ostinato-crescendo',
    pillarId: 'form-architecture',
    title: 'Ostinato-architektúra és hangszerelési crescendo (Ravel: Boléro)',
    summary:
      'Hogyan épít fel Maurice Ravel egyetlen 2 ütemes pergődob-ostinatóból és két C-dúr dallamfélből 15 perces, hipnotikus zenekari csúcspontot a hangszín-összeolvadás (orgonaregiszter-hatás) erejével.',
    deepExplanation:
      'A Boléro (1928) radikális formai kísérlet: nincs benne hagyományos tematikus kidolgozás, a C-dúr hangnem csak a 326. ütemben billen át drámai E-dúrba, mielőtt visszazuhan C-dúrba (Gurminder Kaur Bhogal, 2020). A teljes forma motorja a 169-szer megismételt 3/4-es pergődob-ostinato és a 18 szakaszra tagolt hangszín-crescendo. A 8. visszatérésben Ravel a kürt, két pikoló és a cseleszta párhuzamos szólamaival mesterségesen megépíti a természetes felhangsort (oktáv, duodecima, kettős oktáv, terc), halláspszichológiai „orgonaregiszter-összeolvadást” (blend) hozva létre (Stephen McAdams, Meghan Goodchild és Kit Soden, 2022), hasonló kumulatív ostinato-logikával, mint Bach BWV 582 passacagliájában.',
    laymanExplanation:
      'Ravel Bolérója olyan, mint egy végtelenül fegyelmezett, mégis eksztatikus menet: a kisdob negyedórán át pontosan ugyanazt a spanyol ritmust dobolja, a dallam sem változik, csak mindig újabb és újabb hangszerek csatlakoznak hozzá, míg végül az egész nagyzenekar vulkánként tör ki az utolsó percek hangnemváltásánál!',
    relatedWorkIds: ['ravel-bolero', 'rossini-barber-overture'],
    relatedSectionIds: ['bolero-full', 'rossini-barber-overture-full'],
    citationIds: ['bhogal-2020', 'mcadams-2022', 'pipas-2025'],
  },
  {
    id: 'node-prokofiev-ballet-leitmotif',
    pillarId: 'harmony-tonality',
    title: 'Balett-vezérmotívumok és kromatikus-oktatonikus dráma (Prokofjev)',
    summary:
      'Hogyan formál Prokofjev a Rómeó és Júlia balettben szimfonikus vezérmotívumokat és súlyos, félhangos csavarokkal megfeszített e-moll ritmikát a Lovagok táncában.',
    deepExplanation:
      'Csajkovszkij szimfonikus balett-hagyományát (A diótörő) továbbgondolva Szergej Prokofjev a Rómeó és Júlia (op. 64) partitúrájában minden főszereplőt és konfliktust éles kontúrú vezérmotívum-rendszerrel jellemez. A „Montague-k és Capuletek” (Lovagok tánca) e-moll főtémája a nehézkes vonós-rézfúvós oszlopakkordokra és a jellegzetes, oktatonikus-kromatikus elhajlásokra (Inessa Bazayev, 2018) épül, miközben a középrész áttetsző, törékeny fuvolaszólója Júlia sebezhető, lírai világát állítja éles kontrasztba a családok kérlelhetetlen hatalmi gépezetével.',
    laymanExplanation:
      'A Lovagok táncában rögtön hallod a hatalmas, nehéz páncélos lépteket a mély vonósokon és rézfúvósokon: Prokofjev zseniális trükkje, hogy a klasszikus moll dallamba váratlan, sötét félhangos csavarokat szúr be, a középrészben pedig hirtelen egy finom, lebegő fuvoladallammal megmutatja Júlia törékeny világát is.',
    relatedWorkIds: ['prokofiev-romeo-juliet'],
    relatedSectionIds: ['rj-knights-full'],
    citationIds: ['bazayev-2018'],
  },
  {
    id: 'node-tristan-chord-chromaticism',
    pillarId: 'harmony-tonality',
    title: 'A Trisztán-akkord, végtelen dallam és a tonalitás határa (Wagner)',
    summary:
      'Az f - h - disz - gisz hangzat, a késleltetett feloldás pszichológiája és a késő romantikus kromatika útja Liszttől Wagneren át Mahlerig.',
    deepExplanation:
      'Richard Wagner Trisztán és Izolda (WWV 90) nyitányának második ütemében megszólaló Trisztán-akkord (f - h - disz - gisz) a nyugati zenetörténet legtöbbet elemzett harmóniai csomópontja (John Rothgeb, 1995). Wagner a feszült, alterált szubdomináns jellegű hangzatot nem tonikára, hanem egy újabb feloldatlan domináns szeptimakkordra (E7) vezeti, majd szekvenciálisan egyre magasabbra emelve közel négy órán át halogatja a megnyugtató H-dúr beteljesülést (Szerelmi halál). Ez a folyamatos, félhangos szólamvezetés szervesen kapcsolódik Liszt Ferenc h-moll szonátájának kromatikus vívmányaihoz, és közvetlenül megtermékenyítette Gustav Mahler V. szimfóniájának kései romantikus harmóniavilágát is.',
    laymanExplanation:
      'Képzeld el, hogy valaki feltesz egy feszült, sóvárgó kérdést, de a válasz helyett egy újabb, még sürgetőbb kérdéssel felel rá! Pontosan ezt csinálja Wagner híres Trisztán-akkordja: sosem enged megpihenni, mindig félhangokkal csúszik tovább, és csak a záró Szerelmi halál utolsó perceiben érkezik meg a várva várt megbékélés.',
    relatedWorkIds: ['wagner-tristan'],
    relatedSectionIds: ['tristan-prelude-liebestod'],
    citationIds: ['rothgeb-1995'],
  },
  {
    id: 'node-tone-poem-bitonality-zarathustra',
    pillarId: 'form-architecture',
    title: 'Filozófiai szimfonikus költemény és C/H bitonalitás (R. Strauss)',
    summary:
      'A természeti C-dúr felhangsor-fanfár és az emberi szellem H-dúr világának ütközése Richard Strauss Imígyen szóla Zarathustra című művében.',
    deepExplanation:
      'Richard Strauss 1896-os Imígyen szóla Zarathustra (op. 30) című szimfonikus költeménye kilenc egybefüggő szakaszban bontja ki Friedrich Nietzsche gondolati ívét (Bianca Teodora Băilă, 2024). A teljes nagyforma egyetlen hatalmas hangnemi kettősségre épül: a nyitó Napkelte (Sonnenaufgang) őserejű, mély C orgonaponton és a trombiták C - G - C felhangsoros fanfárján keresztül a természetet és a kozmoszt jelképezi, míg a H-dúr / h-moll pólus az emberi keresés és transzcendencia tere. A záró Éjszakai vándor dala tételben a két hangnem nem olvad össze: a magas vonósok éteri H-dúr akkordja és a mélybőgők három tompa C pizzicatója között nyitva marad a filozófiai kérdőjel, előrevetítve Mahler és a 20. század nagyformai tonalitáskezelését.',
    laymanExplanation:
      'A Zarathustra híres, űrfilmekből is ismert nyitó fanfárja a természet tiszta alaphangjaiból (C-dúr) nő ki, mint maga a napfelkelte. A mű végén viszont elképesztő csavar vár rád: miközben a magas vonósok békés H-dúrban lebegnek az ég felé, a mélybőgők még háromszor megpendítik a sötét C hangot, így a két világ kérdőjellel búcsúzik egymástól.',
    relatedWorkIds: ['strauss-zarathustra', 'strauss-till-eulenspiegel'],
    relatedSectionIds: [
      'zarathustra-1-sunrise',
      'zarathustra-9-nightwanderer',
      'till-eulenspiegel-full',
    ],
    citationIds: ['baila-2024', 'macneil-2010'],
  },
  {
    id: 'node-film-organ-minimalism-zimmer',
    pillarId: 'performance-practice',
    title: 'Katedrálisorgona, posztminimalizmus és filmzenei kadenciák (Zimmer)',
    summary:
      'Hogyan kapcsolja össze Hans Zimmer az Interstellar szvitben a templomi orgona akusztikai monumentálisságát a posztminimalista arpeggio-hurkokkal és modern hollywoodi kadenciákkal.',
    deepExplanation:
      'Hans Zimmer 2014-es Csillagok között (Interstellar) partitúrájában a templomi nagyorgona nem régies egyházi díszlet, hanem kozmikus és emberi térteremtő hangszer, közvetlen akusztikai rokonságban J. S. Bach BWV 582-es orgonaművészetének monumentális regisztrációival. Zimmer a posztminimalista repetitív arpeggio-rétegződést (Max Richter Recomposed-világának rokonaként) ötvözi a modern filmzene érzelmi várakozást építő, modális-kromatika alapú „hollywoodi kadenciáival” (Frank Lehman, 2013): a 32 lábas mély pedálsípok, a metronómszerű idő-ketyegés és a fokozatosan sűrűsödő vonósrétegek intim apa-lánya zongoramotívumból építenek katedrálisnyi csúcspontot.',
    laymanExplanation:
      'Amikor Hans Zimmer Interstellar-zenéjében felzúg a hatalmas templomi orgona, nemcsak a csillagközi űr végtelenségét hallod, hanem egy emberi szívdobbanást is: a gyorsan pergő, ismétlődő arpeggiók és a mély, padlót rengető orgonasípok Bach több száz éves orgonahagyományát kötik össze a 21. századi filmzenével.',
    relatedWorkIds: ['zimmer-interstellar'],
    relatedSectionIds: ['interstellar-suite-full'],
    citationIds: ['lehman-2013'],
  },
  {
    id: 'node-russian-bell-prelude-rachmaninoff',
    pillarId: 'performance-practice',
    title: 'Orosz harang-akusztika és négysoros zongoratekercs (Rahmanyinov)',
    summary:
      'Hogyan idézi meg Rahmanyinov cisz-moll prelűdje (op. 3 No. 2) a moszkvai harangok felhangdús zúgását, modális sóhajait és Muszorgszkij Kijevi nagykapujának rokon hangzását.',
    deepExplanation:
      'Szergej Rahmanyinov 1892-es cisz-moll prelűdje (op. 3 No. 2) az orosz romantikus zongorairodalom egyik legmarkánsabb harang-imitációja, közvetlen akusztikai és kulturális rokonságban Muszorgszkij Egy kiállítás képei zárótételének („A kijevi nagykapu”) ünnepi harangozásával. A mű nyitó három hangja (A - Gisz - Cisz) mély harangütésként határozza meg a sötét, modális színezetű retorikai teret (Blair Johnston, 2014). Az izgatott, triolás Agitato középrész után a visszatérés (Tempo primo) olyan hatalmas akkordtömeget igényel, hogy Rahmanyinov négy kottasorra (kétszer két sorra) írta ki a sfff dinamikájú, harangzúgásszerű csúcspontot, amelyet csak nagy pedálkultúrával és a belső szólamok tiszta kiemelésével lehet hitelesen megszólaltatni.',
    laymanExplanation:
      'Rahmanyinov olyan hatalmas, mély harangzúgást írt bele ebbe a mindössze négyperces zongoradarabba, hogy a csúcsponton a szokásos kettő helyett négy kottasorra volt szükség a hangjegyek leírásához! Ha behunyod a szemed, a három sorszerű mély nyitóhangban szinte hallod a régi moszkvai tornyok kongását.',
    relatedWorkIds: ['rachmaninoff-op3-2', 'rachmaninoff-piano-concerto-2'],
    relatedSectionIds: [
      'rach-op3-2-full',
      'rachmaninoff-pc2-mvt1',
      'rachmaninoff-pc2-mvt2',
      'rachmaninoff-pc2-mvt3',
    ],
    citationIds: ['johnston-2014', 'chung-1988'],
  },
  // Wave 33: 13 new concepts (+ node-thematic-transformation for liszt-totentanz symmetry)
  {
    id: 'node-cuneiform-diatonic-tuning',
    pillarId: 'harmony-tonality',
    title: 'Ékírásos diatonikus hangolás és babilóniai húrrendszer (Kr. e. 1400)',
    summary:
      'Hogyan rögzítette az ugariti hurrita h.6 agyagtábla babilóniai hangköznevekkel és kvint-kvart ciklussal az emberiség legkorábbi ismert hétfokú diatonikus hangolását.',
    deepExplanation:
      'Az ugariti palotában feltárt h.6 agyagtábla (Kr. e. 1400 körül) két részből áll: a felső sávban a hurrita nyelvű himnuszszöveg (Nikkal holdistennőhöz), az alsó sávban pedig akkád (babilóniai) hangköznevek és számjegyek szerepelnek, amelyek a kilenchúros líra (sammû) húrpárjaira utalnak. Jay Rahn (2022) belső szimmetria-elemzéssel igazolta, hogy a mezopotámiai elméleti táblák hétféle hangolási eljárása (a húrfeszítés szisztematikus korrigálása a „tiszta” zakû hangközökig) valóságos hétfokú diatonikus rendszert alkot, több mint ezer évvel megelőzve az ókori görög Püthagorasz-féle elméletet (Aleksey Nikolsky, 2016).',
    laymanExplanation:
      'Amikor a hurrita himnuszt hallgatod, döbbenetes dologra jössz rá: már 3400 éve is ugyanarra a hét tiszta hangból álló skálára hangolták a régi közel-keleti lírákat, amelyre ma a legtöbb európai dallam épül!',
    relatedWorkIds: ['hurrian-hymn-h6'],
    relatedSectionIds: ['hurrian-h6-full'],
    citationIds: ['rahn-2022', 'nikolsky-2016'],
  },
  {
    id: 'node-ancient-modal-notation',
    pillarId: 'harmony-tonality',
    title: 'Ókori és korai középkori modális kottaírás (betűkottától a neumákig)',
    summary:
      'A hangmagasság és ritmus rögzítésének útja a babilóniai hangköz-utasításoktól a görög-római vokális betűkottán át a középkori egyházi móduszokig és menzurális kottáig.',
    deepExplanation:
      'A nyugati zene írásbelisége három nagy kísérleten át jutott el a mai ötvonalas kottáig (Aleksey Nikolsky, 2016). Az ókori Közel-Keleten (hurrita h.6) még húr- és hangköznevekkel rögzítették az utasításokat (Jay Rahn, 2022). A görög-római antikvitás (Szeikilosz sírverse, Meszomédész himnuszai) már pontos ábécés magasság- és ritmusjeleket írt a szövegsorok fölé (Jorge Bergua Cavero és Diana Mathieson, 2013). A középkor elején a vonal nélküli neumák a dallam irányát jelezték, majd Guido vonalrendszere (Hildegárd) és a 13. századi menzurális kotta (Cantigas de Santa Maria) tette végleg pontossá a modális dallamok és táncritmusok lejegyzését.',
    laymanExplanation:
      'A kottaírás nem egyetlen nap alatt született meg: először agyagtáblára írt húrszámok, aztán görög betűk fölé tett ritmusjelek, majd hullámzó középkori jelecskék (neumák) segítették az énekeseket, mire kialakult a mai kotta!',
    relatedWorkIds: [
      'hurrian-hymn-h6',
      'greco-roman-seikilos-mesomedes',
      'hildegard-o-ignis',
      'alfonso-cantigas',
    ],
    relatedSectionIds: [
      'hurrian-h6-full',
      'greco-roman-full',
      'hildegard-o-ignis-full',
      'alfonso-cantigas-full',
    ],
    citationIds: ['nikolsky-2016', 'bergua-cavero-2013', 'rahn-2022'],
  },
  {
    id: 'node-roman-hydraulis-acoustics',
    pillarId: 'performance-practice',
    title: 'Római víziorgona (hydraulis), kithara és antik-gótikus térakusztika',
    summary:
      'Az aquincumi római víziorgonától a párizsi Notre-Dame 12. századi boltozataiig: hogyan formálja a hangszerfizika és az épített tér a zenét.',
    deepExplanation:
      'A görög-római császárkorban a líra és a kithara mellett a víznyomással stabilizált sípos orgona (hydraulis) jelentette a hangzástechnika csúcsát (Jorge Bergua Cavero és Diana Mathieson, 2013). Magyarország páratlan régészeti büszkesége a Kr. u. 228-as aquincumi víziorgona, amely bizonyítja a római zenei gyakorlat elterjedtségét a Duna mentén is. Az épített tér és a kitartott síphang vagy énekes tenor-orgonapont közös akusztikai logikája ezer évvel később a gótikus Notre-Dame de Paris szentélyében éledt újjá, ahol az archeoakusztikai szimulációk szerint a több másodperces utózengés közvetlenül meghatározta Pérotin négyszólamú organumának harmóniai tisztaságát (David Poirier-Quinot és Jean-Marc Lyzwa, 2025).',
    laymanExplanation:
      'Már az ókori Rómában és Óbudán (Aquincumban) is zengett igazi sípos víziorgona, ezer évvel később pedig a párizsi Notre-Dame hatalmas kőboltozata vált élő hangszerré Pérotin énekesei fölött!',
    relatedWorkIds: [
      'greco-roman-seikilos-mesomedes',
      'perotin-viderunt-omnes',
    ],
    relatedSectionIds: ['greco-roman-full', 'perotin-viderunt-full'],
    citationIds: ['bergua-cavero-2013', 'poirier-quinot-2025'],
  },
  {
    id: 'node-hildegard-visionary-monophony',
    pillarId: 'performance-practice',
    title: 'Látnoki középkori monofónia és tág dallamívek (Szent Hildegárd)',
    summary:
      'Hogyan bontotta ki Bingeni Szent Hildegárd az egyszólamú liturgikus szekvenciát több mint két oktávot átívelő, melizmatikus szárnyalássá.',
    deepExplanation:
      'Míg a hagyományos gregorián ének általában egy oktávon belül, kis lépésekkel mozog, Bingeni Szent Hildegárd 12. századi Symphonia-énekei (köztük az O ignis Spiritus Paracliti) merész kvint- és oktávugrásokkal, tág, gyakran két oktávot is meghaladó hangterjedelemmel és gazdag melizmákkal fejezik ki látomásos teológiáját (Nathaniel M. Campbell, 2013). Az egyetlen szólam belső feszültségét a modális alaphang (finalis) és a kvint-pillér (repercussa) közötti folyamatos elrugaszkodás és hazatérés teremti meg (Aleksey Nikolsky, 2016).',
    laymanExplanation:
      'Bár csak egyetlen dallam szól kíséret nélkül, Hildegárd éneke mégsem unalmas: hirtelen, bátor ugrásokkal szárnyal fel a magasba, majd békésen ereszkedik vissza az alaphangra, mintha maga a lélegzet válna zenévé.',
    relatedWorkIds: ['hildegard-o-ignis'],
    relatedSectionIds: ['hildegard-o-ignis-full'],
    citationIds: ['campbell-2013', 'nikolsky-2016'],
  },
  {
    id: 'node-notre-dame-organum',
    pillarId: 'form-architecture',
    title: 'Notre-Dame organum, ritmikus móduszok és a katedrális-polifónia',
    summary:
      'Kitartott gregorián tenor-pillérek és hármas lüktetésű ritmikus móduszok találkozása Pérotin négyszólamú organumában és későbbi katedrális-utóélete.',
    deepExplanation:
      'A 12. század végi Párizsban a Notre-Dame-iskola (Léonin és Pérotin) megteremtette a nyugati zene első monumentális többszólamúságát. Pérotin Viderunt omnes (organum quadruplum) művében az eredeti gregorián dallam hangjait hatalmas, percekig kitartott orgonapontokká (tenor) nyújtja szét, míg a három felső szólam (duplum, triplum, quadruplum) hat szabályos, hármas lüktetésű ritmikus móduszban, tiszta kvart-kvint-oktáv pillérekkel fonódik egymásba. A 2022 - 2025-ös archeoakusztikai kutatások (Valérie Nunes-Le Page és Frédéric Billiet, 2022; David Poirier-Quinot és Jean-Marc Lyzwa, 2025) igazolták, hogy ez a szerkesztés tökéletesen alkalmazkodott a katedrális szentélyének akusztikájához, és közvetlenül készítette elő Guillaume de Machaut 14. századi katedrális-miséjét.',
    laymanExplanation:
      'Képzelj el egy óriási, mozdulatlan mély énekhangot alul, mint a katedrális kőoszlopát, miközben fölötte három fürge szólam örömteli, hármas lüktetésű táncot jár egymást keresztezve!',
    relatedWorkIds: ['perotin-viderunt-omnes', 'machaut-messe-nostre-dame'],
    relatedSectionIds: ['perotin-viderunt-full', 'machaut-1-kyrie'],
    citationIds: ['poirier-quinot-2025', 'nunes-le-page-2022'],
  },
  {
    id: 'node-medieval-secular-cantigas',
    pillarId: 'historical-context',
    title: 'Középkori világi és zarándokzene: Cantigas, trubadúrok és virelai',
    summary:
      'Refrénes udvari énekek, ibériai convivencia és zarándok-körtáncok a Cantigas de Santa Maria, a Codex Buranus és a Llibre Vermell világában.',
    deepExplanation:
      'A középkor zenéje korántsem csak szigorú kolostori énekből állt: az udvarokban, egyetemeken és zarándokutakon pezsgő hangszeres-vokális kultúra virágzott. X. Alfonz kasztíliai udvarában keresztény, mór és szefárd zenészek közösen hozták létre a Cantigas de Santa Maria refrénes (estribillo - mudanza - vuelta, virelai/zajal) formavilágát (Mercedes Brea López, 2004). Ugyanez a közösségi refrénes és körtáncos (ball rodó) ritmika köti össze a bajor Codex Buranus vágánsdalait a katalóniai Montserrat zarándokainak éjszakai énekeivel és hangtájával (George D. Greenia és Xosé Manuel Sánchez Sánchez, 2021).',
    laymanExplanation:
      'A középkorban nemcsak imádkoztak, hanem önfeledten énekeltek és körtáncot jártak is! Ezekben a dalokban mindig van egy könnyen megjegyezhető refrén, amelyet együtt énekelt a királyi udvar vagy a zarándokok tömege.',
    relatedWorkIds: [
      'alfonso-cantigas',
      'carmina-burana-medieval',
      'danse-macabre-medieval',
    ],
    relatedSectionIds: [
      'alfonso-cantigas-full',
      'carmina-med-full',
      'danse-med-full',
    ],
    citationIds: ['brea-lopez-2004', 'greenia-sanchez-2021'],
  },
  {
    id: 'node-ars-nova-isorhythm',
    pillarId: 'form-architecture',
    title: 'Ars nova, izoritmika (talea és color) és az egységes miseciklus',
    summary:
      'Hogyan fogta össze Guillaume de Machaut a 14. században külön ismétlődő ritmus- és dallammintákkal a zenetörténet első egységes polifonikus miséjét.',
    deepExplanation:
      'A 14. századi francia Ars nova forradalma a menzurális kottaírás tökéletesítésével lehetővé tette a páros és páratlan ritmusosztások szabad kombinálását. Guillaume de Machaut Messe de Nostre Dame című remekművében az izoritmika elvét alkalmazta: a tenor szólam külön ismétlődő ritmusképletre (talea) és eltérő hosszúságú dallamívre (color) épül, így a két minta fáziseltolódva, újra és újra friss kombinációban találkozik (Christina Linklater, 2000). A hocket-szólamjáték, a dupla vezetőhangos zárlat és a reimsi katedrális akusztikai tere egységes építészeti egésszé forrasztja a teljes miseordináriumot (Valérie Nunes-Le Page és Frédéric Billiet, 2022).',
    laymanExplanation:
      'Az izoritmika olyan, mint két különböző méretű, egymásba kapcsolódó fogaskerék: az egyik a dallam hangjait, a másik a ritmust ismétli, ezért minden újabb körben más-más ponton találkoznak össze, mint egy középkori kaleidoszkóp!',
    relatedWorkIds: ['machaut-messe-nostre-dame'],
    relatedSectionIds: [
      'machaut-1-kyrie',
      'machaut-4-sanctus',
      'machaut-6-ite',
    ],
    citationIds: ['linklater-2000', 'nunes-le-page-2022'],
  },
  {
    id: 'node-goliard-carmina-burana',
    pillarId: 'historical-context',
    title: 'Vágánsköltészet (Goliardok), Fortuna kereke és a Carmina Burana',
    summary:
      'A 13. századi Benediktbeuern-kódex lázadó egyetemi diákverseitől a kocsmai szatírán át Carl Orff 1936-os világhírű kantátájáig.',
    deepExplanation:
      'A bajorországi Benediktbeuern kolostorából 1803-ban előkerült Codex Buranus (1230 körül) a középkori vándordiákok és klerikusok (goliardok) legfontosabb költői antológiája (Tuomas M. S. Lehtonen, 1996). Latin és középfelnémet verseikben a szeszélyes sorskerék (Fortuna), a tavaszi szerelem és a csípős társadalom- és egyházszatíra fonódik össze a korabeli európai világi dallamkincs (Mercedes Brea López, 2004) hagyományával. Míg a régizenei együttesek a kódex vonal nélküli neumáiból és rokon kéziratokból rekonstruálják az eredeti 13. századi énekeket, Carl Orff 1936-ban vadonatúj, elemi ritmikájú 20. századi szcenikus kantátát komponált a versekre.',
    laymanExplanation:
      'Ugyanazokat a hétszáz éves vándordiák-verseket hallgathatod meg a Szalonban két egészen más világban: először eredeti középkori dobokkal és trubadúrhangszerekkel, majd Carl Orff elsöprő erejű nagyzenekarával és óriási kórusával!',
    relatedWorkIds: ['carmina-burana-medieval', 'orff-carmina-burana'],
    relatedSectionIds: [
      'carmina-med-full',
      'orff-1-fortuna',
      'orff-4-in-taberna',
    ],
    citationIds: ['lehtonen-1996', 'brea-lopez-2004'],
  },
  {
    id: 'node-danse-macabre-dies-irae',
    pillarId: 'historical-context',
    title: 'Danse Macabre (Haláltánc) és a Dies irae hétszáz éves útja',
    summary:
      'A montserrati zarándokok 1399-es haláltáncától (Ad mortem festinamus) és a 13. századi Dies irae szekvenciától Liszt Ferenc démoni Totentanzáig.',
    deepExplanation:
      'A 14. századi pestisjárványok nyomán kibontakozó Danse Macabre (Haláltánc) műfajának legkorábbi kottázott emléke az 1399-es montserrati Llibre Vermell „Ad mortem festinamus” virelai-je, amely közösségi zarándok-körtáncként dolgozta fel a mulandóságot (George D. Greenia és Xosé Manuel Sánchez Sánchez, 2021). A 19. században ez a középkori ikonográfia (a pisai Camposanto freskója és Hans Holbein metszetei) a 13. századi gregorián „Dies irae” (A harag napja) gyászszekvenciával egyesülve született újjá a romantikus koncertpódiumon, legmerészebben Liszt Ferenc 1849-es Totentanzában (Erin Brooks, 2003).',
    laymanExplanation:
      'Mi köti össze a középkori zarándokok körtáncát, a híres „Dies irae” vészjósló dallamát és Liszt Ferenc villámló Haláltáncát? Az a mélyen emberi gondolat, hogy a halál előtt mindenki egyenlő, a zene pedig képes szembeszállni a félelemmel!',
    relatedWorkIds: [
      'danse-macabre-medieval',
      'liszt-totentanz',
      'berlioz-symphonie-fantastique',
    ],
    relatedSectionIds: [
      'danse-med-full',
      'liszt-totentanz-full',
      'berlioz-fantastique-mvt5',
    ],
    citationIds: ['brooks-2003', 'greenia-sanchez-2021'],
  },
  {
    id: 'node-renaissance-imitative-polyphony',
    pillarId: 'form-architecture',
    title: 'Reneszánsz átható imitáció, musica ficta és a Palestrina-stílus',
    summary:
      'Egyenrangú szólamok párbeszéde Josquin des Prez motettájától Palestrina hatszólamú miséjéig és Bakfark hangszeres lantpolifóniájáig.',
    deepExplanation:
      'A reneszánsz polifónia legnagyobb vívmánya az átható imitáció (pervasive imitation), amelyben minden egyes szövegsor új dallammotívummal jelenik meg, és valamennyi szólam egyenrangúan veszi át azt. Josquin des Prez Ave Maria ... virgo serena motettájában a szólam-párok párbeszédét és a kifinomult musica ficta zárlatokat (Roger Wibberley, 1996) vitte tökélyre. Giovanni Pierluigi da Palestrina a Missa Papae Marcelli hatszólamú szövetében a disszonanciák szigorú előkészítésével és kristálytiszta szövegdeklarációval megteremtette a stilus antiquus örök mintáját (Abigail Pahl, 2025), amelynek hangszeres tükörképe Bakfark Bálint négyszólamú lantfantáziája.',
    laymanExplanation:
      'A reneszánsz többszólamúságban nincs „főszereplő” és „egyszerű kíséret”: minden énekes (vagy Bakfarknál a lant négy szólama) ugyanazt a nemes dallamot adja tovább egymásnak kristálytiszta harmóniában!',
    relatedWorkIds: [
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
      'bakfark-fantasia',
    ],
    relatedSectionIds: [
      'josquin-ave-maria-full',
      'palestrina-1-kyrie',
      'bakfark-fantasia9-full',
    ],
    citationIds: ['wibberley-1996', 'pahl-2025'],
  },
  {
    id: 'node-renaissance-lute-polyphony',
    pillarId: 'performance-practice',
    title: 'Reneszánsz lant-tabulatúra és négyszólamú hangszeres fantázia (Bakfark)',
    summary:
      'Hogyan ültette át Bakfark Bálint a németalföldi vokális motetta szigorú négyszólamú polifóniáját egyetlen reneszánsz lantra.',
    deepExplanation:
      'A 16. századi lantirodalomban a pengetős hangszer gyors lecsengése miatt legtöbbször szabad, laza „látszatpolifóniával” (Freistimmigkeit) éltek. Az erdélyi magyar Bakfark Bálint azonban az 1553-as lyoni és az 1565-ös krakkói lantkönyvében a királyi udvarok csodálatát kiváltva valódi, teljes értékű négyszólamú imitatív polifóniát (ricercare-fantáziát) írt egyetlen hatkórusos lantra, francia tabulatúrában lejegyezve, kifinomult musica ficta zárlatokkal és virtuóz díszítő futamokkal (Ryszard J. Wieczorek, 2023; Roger Wibberley, 1996).',
    laymanExplanation:
      'Próbáld elképzelni, milyen nehéz négy különálló kórus-szólamot egyszerre elpengetni egyetlen lanton! Bakfark Bálint pontosan ezzel a varázslattal hódította meg a 16. századi Európa legnagyobb királyi udvarait.',
    relatedWorkIds: ['bakfark-fantasia'],
    relatedSectionIds: ['bakfark-fantasia9-full'],
    citationIds: ['wieczorek-2023', 'wibberley-1996'],
  },
  {
    id: 'node-seconda-pratica-early-opera',
    pillarId: 'harmony-tonality',
    title: 'Seconda pratica, recitativo és az opera születése (Monteverdi: L\'Orfeo)',
    summary:
      'Az 1607-es mantovai fordulópont: hogyan helyezte Claudio Monteverdi a költői szöveg érzelmi drámáját a szigorú reneszánsz ellenpont fölé.',
    deepExplanation:
      'A 16 - 17. század fordulóján kirobbant Artusi - Monteverdi vitában Claudio Monteverdi a régi, ellenpontot mindenek fölé helyező prima pratica (Josquin, Palestrina, Roger Wibberley, 1996) mellé odaállította a seconda pratica elvét: „a beszéd legyen a harmónia ura, ne a szolgája”. 1607-es L\'Orfeo című operájában a beszédszerű recitativo (stile rappresentativo), a szereplőkhöz rendelt hangszeres színek és a merész, előkészítetlen érzelmi disszonanciák megteremtették a modern nyugati operaszínházat (Kristen Duerhammer, 2011).',
    laymanExplanation:
      'Monteverdi 1607-es Orfeusza a modern opera születésnapja: itt fordult meg először a világ, és a zene minden szabálya alárendelődött annak, hogy a szereplők örömét, döbbenetét és gyászát átélhetővé tegye!',
    relatedWorkIds: ['monteverdi-orfeo', 'purcell-dido-lament'],
    relatedSectionIds: ['monteverdi-orfeo-full', 'purcell-dido-lament-full'],
    citationIds: ['duerhammer-2011', 'wibberley-1996', 'ockelford-2009'],
  },
  {
    id: 'node-orff-elemental-ostinato',
    pillarId: 'form-architecture',
    title: 'Elemi ostinato, ritmikai blokkok és totális színház (Carl Orff)',
    summary:
      'Hogyan épít Carl Orff a Carmina Buranában szűk dallammagokból, mániákusan ismétlődő ostinatókból és ütőhangszeres tömbökből elemi kóruserőt.',
    deepExplanation:
      'Carl Orff 1936-os Carmina Burana című szcenikus kantátájában tudatosan szakított a késő romantikus tematikus kidolgozással: a 13. századi Codex Buranus verseit (Tuomas M. S. Lehtonen, 1996) statikus harmóniatömbök, szűk hangterjedelmű ráolvasásszerű dallamok, aszimmetrikus ütemváltások (Sztravinszkij hatása) és két zongorával erősített, mániákusan ismétlődő ütőhangszeres ostinatók hajtják (Alexandra Kertz-Welzel, 2023). A nyitó és záró „O Fortuna” keretszerkezete a középkori sorskerék megállíthatatlan forgását fordítja le modern koncerttermi élménnyé.',
    laymanExplanation:
      'Az „O Fortuna” elsöprő erejének titka az egyszerűség: Orff nem bonyolítja túl a dallamot, hanem egyetlen hipnotikus, egyre hangosabb ritmushullámot indít el, amely végül az egész zenekart és kórust magával ragadja!',
    relatedWorkIds: ['orff-carmina-burana'],
    relatedSectionIds: [
      'orff-1-fortuna',
      'orff-3-uf-dem-anger',
      'orff-6-blanziflor-fortuna',
    ],
    citationIds: ['kertz-welzel-2023', 'lehtonen-1996'],
  },
  {
    id: 'node-thematic-transformation',
    pillarId: 'form-architecture',
    title: 'Tematikus transzformáció és romantikus karaktervariáció (Liszt: Totentanz)',
    summary:
      'Hogyan lényegít át Liszt Ferenc egyetlen középkori dallammagot (Dies irae) démoni csontzörgésből békés templomi fúgává és katartikus finálévá.',
    deepExplanation:
      'A weimari években (1848 - 1861) Liszt Ferenc a variáció és a szonáta elvét egyesítve tökéletesítette a tematikus transzformáció módszerét (Alan Walker, 1989). A Totentanz (S. 126) zongoraversenyben a 13. századi Dies irae nyolcsoros dallama ritmusának, tempójának, artikulációjának és harmóniai környezetének radikális átalakításával jár be szélsőséges karaktervilágokat a nyers, klaszterszerű ütőhangszeres nyitánytól és a szatirikus glissando-variációktól a meditatív IV. kánon-fúgáig és a diadalmasan démoni fináléig (Erin Brooks, 2003).',
    laymanExplanation:
      'A tematikus transzformáció olyan, mint egy zenei kaméleon: Liszt ugyanazt a régi, sötét „Dies irae” dallamot hol rémisztő csontváz-tánccá, hol meghatóan szép templomi imává változtatja át a füled hallatára!',
    relatedWorkIds: [
      'liszt-totentanz',
      'strauss-till-eulenspiegel',
      'paganini-caprice-24',
      'dvorak-cello-concerto',
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'williams-star-wars-suite',
      'dvorak-sym9',
    ],
    relatedSectionIds: [
      'liszt-totentanz-full',
      'till-eulenspiegel-full',
      'paganini-cap24-full',
      'dvorak-cello-mvt2',
      'dvorak-cello-mvt3',
      'berlioz-fantastique-mvt1',
      'berlioz-fantastique-mvt2',
      'berlioz-fantastique-mvt5',
      'smetana-moldau-s2',
      'smetana-moldau-s6',
      'smetana-moldau-s8',
      'smetana-moldau-s9',
      'williams-sw-main-title',
      'williams-sw-leia',
      'williams-sw-yoda',
      'dvorak-sym9-mvt1',
      'dvorak-sym9-mvt2',
      'dvorak-sym9-mvt3',
      'dvorak-sym9-mvt4',
    ],
    citationIds: [
      'walker-1989',
      'brooks-2003',
      'macneil-2010',
      'zhou-2012',
      'bian-2017',
      'salmonson-2019',
      'santoso-2023',
      'vejvodova-2019',
      'schick-1994',
    ],
  },
  // Wave 42: 2 new concepts (Concerto architecture + Soloist individualism & virtuosity)
  {
    id: 'node-concerto-double-exposition-cadenza',
    pillarId: 'form-architecture',
    title: 'Kettős expozíció, szólókadencia és a versenymű-dráma',
    summary:
      'A klasszikus és romantikus versenymű (concerto) szerkezeti motorja: az egyéni szólista és a zenekari közösség párbeszéde a kettős expozíciótól a kadenciális 6/4-es megállásig.',
    deepExplanation:
      'A barokk ritornell-versenymű (Vivaldi) örökségéből Mozart az 1780-as évek Bécsében tökéletesítette a klasszikus versenymű-szonátaformát, amelynek két alappillére a kettős expozíció és a szólókadencia (Omer Maliniak, 2025). Az első (zenekari) expozíció az alaphangnemben vázolja fel a közösség világát, majd a második (szóló) expozícióban belép az egyén: Mozart 1785-ös d-moll zongoraversenyében (K. 466) a zongora már teljesen önálló dallammal válaszol a zenekar viharos sötétségére, a felvilágosodás kanti autonómiájának zenei tükörképeként (William Bristow, 2023). A repríz végén a zenekar a feszült I6/4-es (kadenciális kvartszext) akkordon megáll, és átadja a teret a kíséret nélküli szólókadenciának, amely hagyományosan egy domináns trillával hívja vissza a zenekart. Mivel Mozart kadenciái elvesztek, Beethoven (WoO 58) és Clara Schumann későbbi kadenciái élő nemzedéki párbeszéddé tették a művet (Christian Thomas Leitmeir, 2023). A 19. század végére a forma tovább alakult: Dvořák az op. 104-es csellóversenyben elutasította Wihan külsőséges finálé-kadenciáját a bensőséges gyászkóda kedvéért (Zhuojun Bian, 2017), Rahmanyinov pedig az op. 18-ban már a nyitó nyolc szóló-harangakkorddal elhagyta a kettős expozíciót, azonnal a lélek belső terébe vezetve a hallgatót (So-Ham Kim Chung, 1988).',
    laymanExplanation:
      'A versenymű olyan, mint egy színházi dráma két főszereplővel: az egyik az egyetlen szólista (zongora, hegedű vagy cselló), a másik az egész nagyzenekar, vagyis a közösség! A klasszikus versenyműben először a zenekar mesél (kettős expozíció), aztán belép a szólista a saját hangján, a tétel vége előtt pedig eljön a lélegzetelállító pillanat, a kadencia: a zenekar hirtelen elhallgat, a szólista teljesen egyedül marad a reflektorfényben, és egyetlen hosszú trillával int vissza a zenekarnak a közös befejezéshez!',
    relatedWorkIds: [
      'mozart-piano-concerto-20',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'vivaldi-four-seasons',
      'liszt-totentanz',
    ],
    relatedSectionIds: [
      'mozart-pc20-mvt1',
      'mozart-pc20-mvt2',
      'mozart-pc20-mvt3',
      'dvorak-cello-mvt1',
      'dvorak-cello-mvt3',
      'rachmaninoff-pc2-mvt1',
      'rachmaninoff-pc2-mvt3',
    ],
    citationIds: [
      'maliniak-2025',
      'leitmeir-2023',
      'bian-2017',
      'chung-1988',
      'bristow-sep-enlightenment',
      'bell-sep-communitarianism',
    ],
  },
  {
    id: 'node-virtuosity-soloist-individualism',
    pillarId: 'historical-context',
    title: 'Virtuozitás, szólista-individualizmus és visszatérés a közösségbe',
    summary:
      'A nyugati egyén 300 éves zenei és filozófiai útja a barokk céhes mesterségtől a kanti felvilágosodáson, Paganini és Liszt romantikus zsenikultuszán, a freudi befelé forduláson és a rockgitár-hősökön át a 21. századi kollektív táncparkettig.',
    deepExplanation:
      'A hangszeres szólista felemelkedése nem pusztán technikatörténet, hanem a nyugati modern egyén eszmetörténetének hangzó tükre. A barokk műhelyekben (Corelli, Vivaldi) a szólóhangszer még a közösségi ritornell-rendszer szerves része maradt. Az 1780-as években Immanuel Kant felvilágosodás-programja (1784; William Bristow, 2023) és a polgári hangversenyélet Mozart d-moll zongoraversenyében már önálló, kérdező egyéniséget állított a zenekarral szembe. A 19. század első felében Kant „eredeti zseni” esztétikája (Hannah Ginsborg, 2022) Niccolò Paganini 24. caprice-ában és Liszt Ferenc zongoraestjein átcsapott a megközelíthetetlen, szinte démoni pódium-hős mítoszába (Wenli Zhou, 2012). A századfordulón (Dvořák 1895-ös csellóversenye és Rahmanyinov 1900 - 1901-es, dr. Dahl hipnoterápiájából született 2. zongoraversenye, párhuzamban Freud 1900-as Álomfejtésével; Stephen Thornton, 2024) a hősi individualizmus befelé fordult, sebezhető és gyógyulást kereső emberi hanggá mélyült. A 20. század második felében Paganini színpadi örökségét az elektromos gitárhősök (Jimi Hendrix, Carlos Santana, Prince; George Edgar Turner, 2015; Rupert Till, 2010) vitték stadionléptékbe, míg a 21. században az egyszemélyes elektronikus loopolás (pl. MEZERG) és a kommunitárius fordulat (Daniel Bell, 2024) meglepő módon újra a közösségi táncélménybe oldja fel a magányos virtuóz figuráját.',
    laymanExplanation:
      'Gondoltál már arra, hogy Jimi Hendrix woodstocki gitárszólója vagy Prince színpadi varázslata egyenesen Paganini 1820-as hegedűjétől és Liszt Ferenc zongorájától származik? Háromszáz éve a szólista még a zenekar egyik zenésze volt, aztán Mozartnál önálló hangot kapott, Paganininél és Lisztnél igazi szupersztárrá nőtt, Dvořáknál és Rahmanyinovnál megmutatta a sérülékeny lelkét, a 20. században elektromos gitárt ragadott, ma pedig az elektronikus loopokkal újra visszaviszi a hallgatókat a közös tánc és közösség élményébe!',
    relatedWorkIds: [
      'mozart-piano-concerto-20',
      'paganini-caprice-24',
      'liszt-sonata-bminor',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'vivaldi-four-seasons',
    ],
    relatedSectionIds: [
      'mozart-pc20-mvt1',
      'paganini-cap24-full',
      'dvorak-cello-mvt3',
      'rachmaninoff-pc2-mvt1',
    ],
    citationIds: [
      'bristow-sep-enlightenment',
      'ginsborg-sep-kant-aesthetics',
      'leitmeir-2023',
      'zhou-2012',
      'thornton-iep-freud',
      'turner-2015',
      'till-2010',
      'bell-sep-communitarianism',
    ],
  },
  // Wave 43: 2 new concepts (Program vs. Absolute Music + Film Leitmotif & Adaptive Video Game Scoring)
  {
    id: 'node-program-vs-absolute-music',
    pillarId: 'historical-context',
    title: 'Programzene, idée fixe és az abszolút zene vitája (Hanslick vs. Liszt)',
    summary:
      'A 19. század legnagyobb zeneesztétikai vitája: mesélhet-e a szöveg nélküli szimfonikus zene konkrét történeteket és tájakat (Berlioz, Liszt, Smetana, R. Strauss), vagy lényege a tiszta „hangzó, mozgó forma” (Eduard Hanslick)?',
    deepExplanation:
      'Már Vivaldi 1725-ös A négy évszak szonettjei és Beethoven 1808-as VI. (Pastorale) szimfóniájának híres figyelmeztetése („inkább érzelemkifejezés, mint hangfestés”) megnyitotta a kérdést, mit és hogyan képes elmesélni a hangszeres zene (Andrew Kania, 2017). A radikális áttörést Hector Berlioz 1830-as Fantasztikus szimfóniája hozta el a nyomtatott irodalmi programlappal és az idée fixe visszatérő dallamával (Hope Salmonson, 2019), amelyet Liszt Ferenc weimari szimfonikus költeményei, Bedřich Smetana Moldvája (1874; Klaus Döge, 2018), Muszorgszkij Egy kiállítás képei és Richard Strauss Till Eulenspiegelje vittek tovább a romantikus költői esztétika jegyében (Keren Gorodeisky, 2016). Ezzel szemben a bécsi esztéta Eduard Hanslick 1854-es „A zenei szépről” (Vom Musikalisch-Schönen) című vitairatában megfogalmazta az abszolút zene klasszikus tételét: a zene tartalma kizárólag „tönend bewegte Formen” (hangzó, mozgó formák), és nem függhet irodalmi magyarázattól (Attila Fodor, 2011; Gavin S. K. Lee, 2023). A modern zenetudomány árnyaltan látja a vitát: a legjobb programzenék (mint a Moldva rondószerkezete vagy Berlioz kettősfúgája) a történet ismerete nélkül is hibátlan zenei formaként működnek.',
    laymanExplanation:
      'Képzeld el a 19. század legnagyobb zenei vitáját! Az egyik tábor (Berlioz, Liszt, Smetana, Wagner, Richard Strauss) azt mondta: a nagyzenekar csodálatosan el tud mesélni folyókat, álmokat, boszorkányszombatot és hősök kalandjait! A másik tábor élén Eduard Hanslick bécsi kritikus 1854-ben kijelentette: a zenének nincs szüksége mesekönyvre, mert a hangok önmagukban is gyönyörű, mozgó formák! Ma már tudjuk, hogy mindkettő igaz: a Moldvát és a Fantasztikus szimfóniát akkor is élvezed, ha ismered a történetét, és akkor is, ha csak lehunyt szemmel hagyod, hogy sodorjon a zene!',
    relatedWorkIds: [
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'vivaldi-four-seasons',
      'mussorgsky-pictures',
      'strauss-till-eulenspiegel',
      'wagner-tristan',
    ],
    relatedSectionIds: [
      'berlioz-fantastique-mvt1',
      'berlioz-fantastique-mvt3',
      'berlioz-fantastique-mvt4',
      'berlioz-fantastique-mvt5',
      'smetana-moldau-s1',
      'smetana-moldau-s2',
      'smetana-moldau-s3',
      'smetana-moldau-s4',
      'smetana-moldau-s5',
      'smetana-moldau-s6',
      'smetana-moldau-s7',
      'smetana-moldau-s9',
      'till-eulenspiegel-full',
    ],
    citationIds: [
      'kania-2017',
      'gorodeisky-2016',
      'fodor-2011',
      'lee-2023',
      'salmonson-2019',
      'doge-2018',
    ],
  },
  {
    id: 'node-film-leitmotif-adaptive-scoring',
    pillarId: 'form-architecture',
    title: 'Vezérmotívum a szimfonikus filmzenétől az adaptív videójáték-zenekari rétegekig',
    summary:
      'Hogyan nőtt ki Wagner operai vezérmotívumából és Holst űrharmóniáiból John Williams Star Wars-világa, Ennio Morricone és Howard Shore filmzenéje, majd a 21. századi moduláris, játékos-vezérelt szimfonikus videójáték-zene?',
    deepExplanation:
      'A 19. századi programzenei idée fixe (Berlioz) és Richard Wagner sűrű, harmóniailag összefonódó operai vezérmotívum-hálója (Leitmotiv) a 20. században a mozi vásznán született újjá. Az európai emigráns aranykori mesterek (Erich Wolfgang Korngold, Max Steiner, Rózsa Miklós) és Gustav Holst A bolygók című szvitjének (1914 - 1916; E. J. Veenstra, 2017) hangszínpalettája nyomán John Williams 1977-ben a Star Wars-szvittel visszahozta a nagyromantikus szimfonikus elbeszélést a modern popkultúra közepébe: karaktertémái (Luke, Leia, Birodalmi induló, Yoda, az Erő) kromatikus terc-kapcsolatokkal, líd csoda-toposzokkal és klasszikus kadencia-várakozásokkal irányítják a néző érzelmeit (Frank Lehman, 2013; Giancarlo Lisi, 2026). Ennio Morricone emblematikus hangszínei, Howard Shore A Gyűrűk Ura-ciklusának több tucat tematikus motívuma és Hans Zimmer orgonás-minimalista építészete után a 21. század legnagyobb szerkezeti újítását a videójáték-zene hozta el: Koji Kondo (Zelda), Nobuo Uematsu (Final Fantasy) és a Grammy-jelölt Austin Wintory (Journey) moduláris, interaktív zenekari rétegeket komponálnak, amelyek valós időben, zökkenőmentesen reagálnak a hallgató-játékos döntéseire (Sean Atkinson, 2019; Elizabeth Medina-Gray, 2019).',
    laymanExplanation:
      'A Star Wars, A Gyűrűk Ura, a Volt egyszer egy Vadnyugat vagy a Zelda és a Journey zenéje egyenesen a 19. századi klasszikus operákból és szimfóniákból nőtt ki! Wagner és Berlioz találta ki, hogy minden hősnek és gonosznak legyen saját, átalakuló zenei témája, Holst megadta hozzá a kozmikus hangszíneket, John Williams meghódította vele a mozikat, a mai videójátékok zeneszerzői pedig még tovább léptek: olyan élő, réteges nagyzenekari zenét írnak, amely valós időben, simán átalakul attól függően, merre lépsz a játék világában!',
    relatedWorkIds: [
      'holst-planets',
      'williams-star-wars-suite',
      'zimmer-interstellar',
      'strauss-zarathustra',
      'wagner-tristan',
    ],
    relatedSectionIds: [
      'holst-planets-mars',
      'holst-planets-uranus',
      'holst-planets-neptune',
      'williams-sw-main-title',
      'williams-sw-leia',
      'williams-sw-imperial-march',
      'williams-sw-yoda',
      'williams-sw-throne-room',
      'interstellar-suite-full',
    ],
    citationIds: [
      'lehman-2013',
      'lisi-2026',
      'veenstra-2017',
      'atkinson-2019',
      'medina-gray-2019',
    ],
  },
  // Wave 44: 4 new concepts (Romantic Lied, Chopin Nocturne/Bel Canto, Impressionist Timbre/Whole-Tone, Ambient/Soundscape Ecology)
  {
    id: 'node-romantic-lied-durchkomponiert',
    pillarId: 'form-architecture',
    title:
      'A romantikus műdal (Lied), az átkomponált forma és a zongora mint lélektani társ',
    summary:
      'Hogyan emelte Franz Schubert az egyszerű strófikus dalt átkomponált (durchkomponiert) zenedrámává és 24 dalos lélektani ciklussá, ahol a zongora a természetet és a kimondatlan belső tudattalant szólaltatja meg?',
    deepExplanation:
      'A 18. század végi német dal (Lied) többnyire strófikus volt: ugyanarra a dallamra énekelték a vers összes szakaszát, a zongora pedig szerény akkordikus támaszként kísért. A tizennyolc éves Franz Schubert 1815-ös A rémkirály (Erlkönig, D. 328) balladájával radikális fordulatot hajtott végre: a strófikus ismétlés helyett átkomponált (durchkomponiert) zenedrámát írt, amelyben minden költői fordulat új zenei harmóniát, regisztert és hangszínt kap, a zongora szüntelen oktávtriolái pedig egyenrangú főszereplőként teremtik meg a vágtató éjszakai vihart (Gabriela Coca, 2010). Tizenkét évvel később az 1827-es Téli utazás (Winterreise, D. 911) huszonnégy dalában Schubert még mélyebbre lépett: Wilhelm Müller verseiben a külső téli természet (szélkakas, fagyott patak, hársfa, varjú, kintornás) a magányos vándor belső fagyásának és romantikus iróniájának tükörévé válik, ahol a dúr-moll fénytörések és a záró „Der Leiermann” csupasz kvintburdonja már a modern lélektani dráma nyelvét beszéli (Natasha Loges, 2021; René Rusch, 2014).',
    laymanExplanation:
      'A romantikus műdal (Lied) titka, hogy egyetlen énekes és egyetlen zongora együtt teljes mozifilmet teremt a szobádban! Régebben a dalok minden versszakára ugyanazt a dallamot énekelték, de Schubert feltalálta az „átkomponált” dalt: A rémkirályban a zongora száguldó jobb keze maga a ló patadobogása és a lázas szívverés, a Téli utazásban pedig a jég, a hársfa lombja és az öreg kintornás két üres hangja a vándor legtitkosabb gondolatait mondja ki helyette!',
    relatedWorkIds: ['schubert-erlkonig', 'schubert-winterreise'],
    relatedSectionIds: [
      'erlkonig-full',
      'winterreise-part1',
      'winterreise-part2',
      'winterreise-part3',
      'winterreise-part4',
      'winterreise-part5',
      'winterreise-part6',
    ],
    citationIds: ['coca-2010', 'loges-2021', 'rusch-2014'],
  },
  {
    id: 'node-nocturne-rubato-belcanto',
    pillarId: 'performance-practice',
    title: 'A noktürn, a zongorai bel canto és a chopini tempo rubato',
    summary:
      'Hogyan olvasztotta egybe Frédéric Chopin John Field éjszakai zongoradarabját az olasz bel canto operaéneklés csipkés díszítéseivel és a szabadon lélegző tempo rubato művészetével?',
    deepExplanation:
      'A noktürn („éjszakai darab”) elnevezést és éneklő-arpeggiós zongorai alapformáját az ír John Field indította útjára, ám Frédéric Chopin az 1830 - 1832-es op. 9-es sorozattól a késői op. 48/1 drámai tragédiájáig a 19. századi költői szubjektivitás csúcsára emelte a műfajt. Chopin a zongorát éneklő emberi hangként kezelte: Vincenzo Bellini és az olasz bel canto opera hosszú lélegzetű dallamíveit, díszített visszatéréseit (fioritura) és szabad kadenciáit ültette át a Pleyel-zongora felhangdús pedálrezonanciájába (William Rothstein, 2005). Ennek legfinomabb előadói kulcsa a chopini tempo rubato („ellopott idő”): míg a bal kéz karmesteri pálcaként stabilan tartja a metrikus lüktetést, a jobb kéz dallama késleltetve, előresietve, poliritmikus (11 és 22 hangos) futamokkal lélegzik fölötte, jellegzetes chopini nyitó- és Picardiai terces vagy senza tempo zárógesztusok között (Michael Lehner, 2010; Levent Ünlü, Ayşegül Dinç, 2024).',
    laymanExplanation:
      'A noktürn szó szerint „éjszakai dalt” jelent: Chopin úgy játszott rajta a zongorán, mintha egy olasz operaénekesnő énekelne a holdfényben! A titka a „rubato”: a bal kéz nyugodtan, biztosan ringatja az ütemet, miközben a jobb kéz dallama szabadon lélegzik, picit megtorpan, majd csipkés díszítésekkel utoléri magát. Pont ettől olyan emberi és varázslatos az Esz-dúr noktürn!',
    relatedWorkIds: ['chopin-nocturnes-op9'],
    relatedSectionIds: ['chopin-op9-no1', 'chopin-op9-no2', 'chopin-op9-no3'],
    citationIds: ['rothstein-2005', 'lehner-2010', 'unlu-dinc-2024'],
  },
  {
    id: 'node-impressionist-timbre-whole-tone',
    pillarId: 'harmony-tonality',
    title:
      'Impresszionista hangszín-harmónia: egészhangú skála, pentatónia, párhuzamos akkordok és a gamelán-hatás',
    summary:
      'Hogyan szabadította fel Erik Satie és Claude Debussy az akkordot a klasszikus feszültség-feloldás kényszere alól, hogy az önálló fény-, víz- és hangszínfoltként lebegjen?',
    deepExplanation:
      'A 18 - 19. századi klasszikus-romantikus zenét a funkcionális harmónia irányított nyila hajtotta (tonika -> szubdomináns -> domináns szeptim -> tonika). A századforduló Párizsában Erik Satie (Három Gymnopédie, 1888) megoldatlan nagy szeptimakkordjainak ingázásával (Peter Dayan, 2009), majd Claude Debussy (Suite bergamasque / Clair de lune, 1890 - 1905; A tenger / La mer, 1905) radikálisan új hangtérbe lépett (Gregory J. Marion, 2007). Debussy az 1889-es párizsi világkiállításon hallott jávai gamelánzenekar rétegzett rézhangzásából és a kelet-ázsiai művészetből (japonisme, Hokusai Nagy hulláma; Jessica E. Stankis, 2015) merítve ötfokú (pentaton), szimmetrikus egészhangú (whole-tone) és oktatonikus skálakollekciókat (Mark McFarland, 2009; Open Music Theory: Megan Lavengood et al., 2021), valamint vezetőhang nélküli párhuzamos akkordcsúsztatásokat (planing) alkalmazott. A hangszín többé nem puszta díszruha a dallam fölött, hanem maga a zenei szerkezet, amely egyenes utat nyitott Olivier Messiaen madárdal-harmóniái és a 20. századi spektrális gondolkodás felé (Jonas Lundblad, 2022).',
    laymanExplanation:
      'A klasszikus zenében az akkordok általában sietnek valahová, mint egy célba tartó nyíl. Satie és Debussy viszont leállította a sietséget! Satie megoldatlan, lágyan hintázó akkordjai, Debussy álomszerű egészhangú és ötfokú skálái (amelyekre az 1889-es párizsi világkiállítás indonéz gamelánzenekara is hatalmas hatással volt) úgy működnek, mint a fénycsillanások a víztükrön: nem rohannak sehová, egyszerűen elvarázsolnak a színükkel!',
    relatedWorkIds: [
      'satie-gymnopedies',
      'debussy-suite-bergamasque',
      'debussy-la-mer',
    ],
    relatedSectionIds: [
      'satie-gymnopedies-cycle',
      'debussy-bergamasque-mvt1',
      'debussy-bergamasque-mvt2',
      'debussy-bergamasque-mvt3',
      'debussy-bergamasque-mvt4',
      'debussy-lamer-mvt1',
      'debussy-lamer-mvt2',
      'debussy-lamer-mvt3',
    ],
    citationIds: [
      'dayan-2009',
      'marion-2007',
      'mcfarland-2009',
      'stankis-2015',
      'lundblad-2022',
      'omt-collections-2021',
    ],
  },
  {
    id: 'node-ambient-soundscape-active-listening',
    pillarId: 'historical-context',
    title:
      'Bútorzene, ambient, hangtáj-ökológia és az aktív figyelem 21. századi kérdése',
    summary:
      'Erik Satie 1920-as bútorzenéjétől John Cage csendjén, Brian Eno ambient-kiáltványán, R. Murray Schafer hangtáj-ökológiáján és Max Richter Sleep című művén át a Studio Ghibli és a Minecraft csendes hangtereiig.',
    deepExplanation:
      'Amikor Erik Satie 1920-ban meghirdette a „bútorzene” (musique d\'ameublement) gondolatát, olyan zenét képzelt el, amely a tér részévé válik, akárcsak a fény vagy egy szék (Peter Dayan, 2009). John Cage 1952-es 4′33″ című csend-kísérlete után Brian Eno 1978-as Ambient 1: Music for Airports albumán megfogalmazta a modern ambient híres kettős paradoxonát: az ambient zenének „ugyanolyan ignorálhatónak kell lennie, mint amennyire érdekesnek” (Marta García Quiñones, 2022). Ezzel párhuzamosan Olivier Messiaen a természet valós madárdalait emelte hangversenytermi filozófiává (Catalogue d\'oiseaux; Jonas Lundblad, 2022), a kanadai zeneszerző R. Murray Schafer pedig megalapította a hangtáj-ökológiát (soundscape ecology), amely a városi zajszennyezés korában az aktív, érzékeny hallgatás visszaszerzéséért küzd (Hollis Taylor, Andrew Wright Hurley, 2015). A 21. században ez az örökség kettős arccal él tovább: egyfelől Max Richter nyolcórás Sleep-projektjében, Joe Hisaishi természetközeli Studio Ghibli-partitúráiban és C418 Minecraft-zongorájában új csendtereket nyit, másfelől éles esztétikai kérdést szegez nekünk a figyelemgazdaságban: elmélyült figyelmet ajándékoz-e a zene, vagy algoritmikus háttértapétává laposodik?',
    laymanExplanation:
      'Hallgattál már nyugtató alvós vagy tanulós lejátszási listát? Ennek az egész világnak az eredete meglepő helyre vezet vissza: Erik Satie 1920-ban „bútorzenét” talált ki Párizsban, Brian Eno 1978-ban elnevezte „ambientnek”, R. Murray Schafer pedig arra figyelmeztetett, hogy a hangos városok zajában meg kell tanulnunk újra valóban figyelni a csendre és a természet hangjaira! Ma Max Richter Sleep-zenéje, Joe Hisaishi (Studio Ghibli) és C418 Minecraft-zongorája is ebből a gyökérből táplálkozik.',
    relatedWorkIds: ['satie-gymnopedies'],
    relatedSectionIds: ['satie-gymnopedies-cycle'],
    citationIds: [
      'dayan-2009',
      'garcia-quinones-2022',
      'taylor-hurley-2015',
      'lundblad-2022',
    ],
  },
];

export const KNOWLEDGE_EDGES: readonly KnowledgeEdge[] = [
  {
    id: 'edge-bach-beethoven-ostinato',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'beethoven-sym7',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-passacaglia-ostinato',
    label: 'Ostinato variációs építészet',
    explanation:
      'Bach nyolcütemes c-moll pedál-ostinatója és Beethoven VII. szimfóniájának a-moll Allegretto tétele ugyanarra az ősi variációs elvre épül: változatlan basszus- illetve ritmusmag fölé rétegez egyre sűrűbb ellenpontot és hangszíntömeget.',
  },
  {
    id: 'edge-bach-bartok-fugue',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'bartok-sz106',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-double-fugue-permutation',
    label: 'Fúgaelv és kontrapunktikus szintézis',
    explanation:
      'Bartók nyitó legyező-fúgája közvetlenül Bach kontrapunktikus örökségéhez nyúl vissza: miként Bach a passacaglia-témát kettősfúgában teljesíti ki, Bartók a kromatikus fúgatémát kvintkörös szimmetriában és tükörfordításban építi fel.',
  },
  {
    id: 'edge-beethoven-bartok-sonata-rhythm',
    sourceWorkId: 'beethoven-sym7',
    targetWorkId: 'bartok-sz106',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-axis-system-chromatic-diatonic',
    label: 'A-központú tonális ív és kinetikus ritmusenergia',
    explanation:
      'Mindkét mű A-központú tonális tengelyre épül (A-dúr illetve A-tengely), és mindkettőben elemi ritmikai hajtóerő szervezi a gyors szonáta- és finálétételeket, távoli poláris hangnemi kitérőkkel.',
  },
  {
    id: 'edge-bach-beethoven-rhetoric',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'beethoven-sym7',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-historic-organ-registration',
    label: 'Beszédszerű artikuláció és retorikai csendek',
    explanation:
      'Harnoncourt alapvető felismerése szerint mind Bach barokk orgonaműveiben, mind Beethoven klasszikus szimfóniáiban a beszédszerű tagolás, a hangsúlyok és a drámai megállások hordozzák a zenei jelentést.',
  },
  {
    id: 'edge-bach-brahms-ostinato',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'brahms-sym4',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-symphonic-passacaglia-variation',
    label: 'Barokk orgona-passacaglia és szimfonikus chaconne',
    explanation:
      'Brahms IV. szimfóniájának harminc variációból álló zárótétele közvetlenül Bach barokk ostinato-hagyományát (BWV 582 és BWV 150) emeli át a nagyromantikus szimfonikus zenekarra, nyolcütemes alaptémára építve a teljes drámai ívet.',
  },
  {
    id: 'edge-liszt-bartok-cyclic',
    sourceWorkId: 'liszt-sonata-bminor',
    targetWorkId: 'bartok-sz106',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-double-function-sonata',
    label: 'Ciklikus tématranszformáció és zeneakadémiai örökség',
    explanation:
      'Liszt h-moll szonátájának tematikus transzformációja (ahol a sötét alapsejtek lírai dallammá és fúgává lényegülnek át) közvetlenül előlegezi meg Bartók Sz. 106-os művének ciklikus dramaturgiáját, amelyben a zárt kromatikus fúgatéma a fináléban diatonikus himnusszá tágul.',
  },
  {
    id: 'edge-beethoven-mahler-dramaturgy',
    sourceWorkId: 'beethoven-sym7',
    targetWorkId: 'mahler-sym5',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-late-romantic-polyphony-adagietto',
    label: 'Szimfonikus dramaturgia, korál-áttörés és agogika',
    explanation:
      'Beethoven VII. szimfóniájának gyászmenet-karakterű Allegrettójától és ritmikai katarzisától egyenes út vezet Mahler V. szimfóniájának Trauermarsch-nyitányáig, korál-áttöréséig és az Adagietto előadói tempóvitájáig.',
  },
  {
    id: 'edge-corelli-vivaldi-baroque-concerto',
    sourceWorkId: 'corelli-op6-8',
    targetWorkId: 'vivaldi-four-seasons',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-concerto-grosso-pastorale',
    label: 'Római concerto grossótól a velencei szólóversenyműig',
    explanation:
      'Corelli kiegyensúlyozott concertino-ripieno párbeszéde és 12/8-os karácsonyi Pastoraléja közvetlenül nyitotta meg az utat Vivaldi virtuóz hegedűversenyei és a Tavasz záró pásztortánca felé.',
  },
  {
    id: 'edge-vivaldi-bach-ritornello',
    sourceWorkId: 'vivaldi-four-seasons',
    targetWorkId: 'bach-bwv248',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-baroque-ritornello-program-music',
    label: 'Vivaldi ritornell-formája Bach oratórium-műhelyében',
    explanation:
      'Bach fiatalkori Vivaldi-átiratai mélyen beépültek saját formanyelvébe: a Karácsonyi oratórium nyitókórusa és nagy szólóáriái ugyanarra a feszes barokk ritornell-architektúrára épülnek, mint A négy évszak tételei.',
  },
  {
    id: 'edge-bach-oratorio-passacaglia',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'bach-bwv248',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-fugue-architecture',
    label: 'Weimari orgonapolifónia és lipcsei oratórium-ellenpont',
    explanation:
      'Bach két nagy korszakának találkozása: a weimari c-moll passacaglia és fúga szigorú billentyűs kontrapunktja Lipcsében ünnepi kórusszövetté, trombitás ritornellé és lutheránus korálharmonizációvá tágul.',
  },
  {
    id: 'edge-haydn-beethoven-symphony',
    sourceWorkId: 'haydn-sym94',
    targetWorkId: 'beethoven-sym7',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-sonata-slow-intro',
    label: 'Haydn londoni szimfóniájától Beethoven szonátadramaturgiájáig',
    explanation:
      'Haydn 94. szimfóniájának harmóniailag kétértelmű lassú bevezetése, szellemes dinamikai kontrasztjai és szélsebes Allegro molto menüettje közvetlen előzménye Beethoven VII. szimfóniájának 62 ütemes bevezetéséhez és scherzójához.',
  },
  {
    id: 'edge-liszt-dubrovay-paraphrase',
    sourceWorkId: 'liszt-sonata-bminor',
    targetWorkId: 'dubrovay-fellini',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-liszt-academy-tradition',
    label: 'A budapesti Zeneakadémia virtuóz zongora- és parafrázishagyománya',
    explanation:
      'Liszt Ferenc tematikus transzformációra épülő nagyromantikus zongoranyelve több mint másfél évszázad múltán is élő forrásként hat Dubrovay László kortárs parafrázisában és Balázs János zeneakadémiai előadóművészetében.',
  },
  {
    id: 'edge-puccini-mahler-late-romantic',
    sourceWorkId: 'puccini-tosca',
    targetWorkId: 'mahler-sym5',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-rubato-agogics',
    label: 'Századfordulós rubato, kromatika és lélektani csúcspont',
    explanation:
      'Mind az 1900-as Tosca „E lucevan le stelle” áriája, mind az 1902-es Mahler V. szimfónia Adagietto tétele a századforduló kifejező agogikájából, kromatikus sóvárgásából és intim hangszínpalettájából épít katartikus vallomást.',
  },
  {
    id: 'edge-stravinsky-bartok-rhythm',
    sourceWorkId: 'stravinsky-sacre',
    targetWorkId: 'bartok-sz106',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-hemiola-polyrhythm',
    label: '20. századi ritmusforradalom, ostinato és népzenei gyökerek',
    explanation:
      'Sztravinszkij Tavaszi áldozatának elemi poliritmiája, aszimmetrikus ütemváltásai és népzenei dallammagjai közvetlen szellemi rokonságban állnak Bartók Sz. 106-os művének II. és IV. tételével.',
  },
  {
    id: 'edge-goldberg-bwv582-variation',
    sourceWorkId: 'bach-bwv988',
    targetWorkId: 'bach-bwv582',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-chaconne-vs-passacaglia',
    label: 'Barokk basszusváz: weimari passacaglia és lipcsei Goldberg-variációk',
    explanation:
      'Bach korai weimari c-moll passacagliájának 8 ütemes ostinatója Lipcsében, 1741-ben 32 ütemes, 30 variációból és kilenc lépcsőzetes kánonból álló monumentális billentyűs építménnyé teljesedik ki.',
  },
  {
    id: 'edge-goldberg-brahms-variation',
    sourceWorkId: 'bach-bwv988',
    targetWorkId: 'brahms-sym4',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-chaconne-vs-passacaglia',
    label: 'Harminc variáció: Bach Goldbergjétől Brahms passacagliájáig',
    explanation:
      'Ahogyan Bach 30 variációval járja be a Goldberg-ária harmóniai vázát, úgy épít Brahms a IV. szimfónia zárótételében pontosan 30 szimfonikus variációt egyetlen barokk chaconne-témára.',
  },
  {
    id: 'edge-pictures-mahler-orchestration',
    sourceWorkId: 'mussorgsky-pictures',
    targetWorkId: 'mahler-sym5',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-orchestration-promenade-pictures',
    label: 'Nagyzenekari hangszínköltészet és szóló rézfúvós ragyogás',
    explanation:
      'Mind Mahler V. szimfóniájának nyitó trombitaszólója és rézfúvós-korálja, mind Ravel 1922-es Egy kiállítás képei hangszerelése (Promenád trombita, A kijevi nagykapu apoteózisa) a modern szimfonikus zenekar színpalettájának csúcspontja.',
  },
  {
    id: 'edge-pictures-stravinsky-russian',
    sourceWorkId: 'mussorgsky-pictures',
    targetWorkId: 'stravinsky-sacre',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-modal-scales-phrygian-acoustic',
    label: 'Orosz népzenei modalitás és nyers ritmika: Muszorgszkijtól Sztravinszkijig',
    explanation:
      'Muszorgszkij 5/4-es Promenádja, orosz egyházi modalitása és a Baba-Jaga félelmetes szinkópált ütései egyenesen előkészítették a talajt Sztravinszkij Tavaszi áldozatának pogány orosz világához.',
  },
  {
    id: 'edge-stravinsky-mussorgsky-octatonic',
    sourceWorkId: 'stravinsky-sacre',
    targetWorkId: 'mussorgsky-pictures',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-octatonic-polytonality',
    label: 'Oktatonikus hangrendszer és politonális feszültség',
    explanation:
      'Az orosz zenei iskola szimmetrikus nyolcfokú skálája köti össze Muszorgszkij Baba-Jagájának nyers harmóniáit és Sztravinszkij Tavaszi áldozatának híres politonális Sacre-akkordját.',
  },
  {
    id: 'edge-pictures-mahler-timbral-blend',
    sourceWorkId: 'mussorgsky-pictures',
    targetWorkId: 'mahler-sym5',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-timbral-blend-stratification',
    label: 'Hangszín-összeolvadás (blend) és háromrétegű zenekari rétegződés',
    explanation:
      'McAdams, Goodchild és Soden (2022) TOGE-taxonómiája szerint Ravel Egy kiállítás képei hangszerelése a fafúvós-vonós szólam-integráció, Mahler V. szimfóniája pedig az előtér-középtér-háttér zenekari rétegződés klasszikus csúcspontja.',
  },
  {
    id: 'edge-goldberg-bwv582-canon-quodlibet',
    sourceWorkId: 'bach-bwv988',
    targetWorkId: 'bach-bwv582',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-canon-quodlibet-french-overture',
    label: 'Kánon-építészet, Francia nyitány és Quodlibet a bachi polifóniában',
    explanation:
      'A weimari c-moll fúga szigorú permutációs kontrapunktjától Lipcséig ível Bach műhelye, ahol a Goldberg-variációk kilenc kánonja, a 16. Francia nyitány és a 30. Quodlibet tökéletes formai egységbe áll össze.',
  },
  {
    id: 'edge-vw-bartok-folk-modality',
    sourceWorkId: 'vaughan-williams-lark',
    targetWorkId: 'bartok-sz106',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-ethnomusicology-folk-research',
    label: 'Angol és magyar népzenekutatás: pentatónia és modális megújulás',
    explanation:
      'Vaughan Williams angol vidéki népdalgyűjtése (1903-tól) és Bartók Béla magyar-közép-európai terepmunkája (1905-től) egyaránt az ősi pentaton és modális hangsorokból újította meg a 20. századi műzenét.',
  },
  {
    id: 'edge-mozart-haydn-classical-vienna',
    sourceWorkId: 'mozart-ave-verum',
    targetWorkId: 'haydn-sym94',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-classical-motet-sotto-voce',
    label: '1791: Mozart badeni motettája és Haydn londoni szimfóniája',
    explanation:
      'Mindkét remekmű 1791-ben született a bécsi klasszika két legnagyobb barátja tollából: míg Haydn Londonban a 94. szimfónia derűs szimfonikus humorát alkotta meg, Mozart Badenben 46 ütembe sűrítette a klasszikus egyházzene legtisztább áhítatát.',
  },
  {
    id: 'edge-mozart-liszt-enharmony',
    sourceWorkId: 'mozart-ave-verum',
    targetWorkId: 'liszt-sonata-bminor',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-chromaticism-enharmony-tritone',
    label: 'Enharmonikus moduláció és Liszt Ave verum-átirata',
    explanation:
      'Mozart K. 618 motettájának merész kromatikus-enharmonikus középrésze közvetlen előzménye a romantikus tonalitástágításnak; Liszt Ferenc 1862-ben az Evocation à la Chapelle Sixtine című művében személyesen is főhajtással dolgozta fel Mozart Ave verum corpusát.',
  },
  {
    id: 'edge-vivaldi-richter-recomposed',
    sourceWorkId: 'vivaldi-four-seasons',
    targetWorkId: 'richter-recomposed',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-postminimalism-recomposition',
    label: '1725 és 2012: Vivaldi ritornell-formájának posztminimalista újrakomponálása',
    explanation:
      'Közel három évszázad élő párbeszéde: Max Richter Vivaldi 1725-ös op. 8-as hegedűversenyeinek legikonikusabb negyedéből repetitív hurkokkal és fáziseltolódásokkal teremtett önálló 21. századi nagyciklust.',
  },
  {
    id: 'edge-kodaly-galanta-hary-verbunkos',
    sourceWorkId: 'kodaly-galanta',
    targetWorkId: 'kodaly-hary-janos',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-verbunkos-cimbalom-kodaly',
    label: 'Magyar verbunkos-testvérpár: Galántai táncok és Háry János',
    explanation:
      'Kodály Zoltán két legnépszerűbb zenekari főművét ugyanaz a 19. századi magyar verbunkos-ritmika, pentaton népdal-líra és hangszeres virtuozitás (tárogatót idéző klarinét és koncertcimbalom) köti össze.',
  },
  {
    id: 'edge-kodaly-bartok-folk-research',
    sourceWorkId: 'kodaly-galanta',
    targetWorkId: 'bartok-sz106',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-ethnomusicology-folk-research',
    label: 'Bartók és Kodály 1905-től induló magyar népzenekutatása',
    explanation:
      'A két jóbarát közös fonográfos népdalgyűjtése két eltérő, mégis mélyen rokon szimfonikus világot teremtett: Bartók Sz. 106-os hídformáját és Kodály verbunkos-alapú Galántai táncait.',
  },
  {
    id: 'edge-tchaikovsky-bartok-celesta',
    sourceWorkId: 'tchaikovsky-nutcracker',
    targetWorkId: 'bartok-sz106',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-ballet-suite-celesta-tchaikovsky',
    label: 'A cseleszta útja: Csajkovszkij Cukortündérétől Bartók éjszakai zenéjéig',
    explanation:
      'Csajkovszkij 1892-ben A diótörőben mutatta be a világnak a párizsi Mustel-cselesztát; negyvennégy évvel később ugyanez a kristályos hangszer lett Bartók Sz. 106-os remekművének kulcsfontosságú éjszakai hangszíne.',
  },
  {
    id: 'edge-handel-bach-oratorio',
    sourceWorkId: 'handel-messiah',
    targetWorkId: 'bach-bwv248',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-baroque-oratorio-chorus-handel',
    label: '1685 két óriása: Händel Messiása és Bach Karácsonyi oratóriuma',
    explanation:
      'Az azonos évben született Bach (Lipcse, 1734) és Händel (London/Dublin, 1741 - 1742) két különböző, mégis egyaránt trombitával, üstdobbal és ragyogó fúga-ellenponttal tündöklő csúcsot alkotott a barokk karácsonyi oratórium műfajában.',
  },
  {
    id: 'edge-leontovych-gruber-carols',
    sourceWorkId: 'leontovych-carol',
    targetWorkId: 'gruber-silent-night',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-carol-ostinato-shchedryk',
    label: 'Két karácsonyi kórusarchetípus: ukrán ostinato és alpesi 6/8-os pasztorál',
    explanation:
      'Mind a Carol of the Bells (Scsedrik) négyhangos ukrán ostinatója, mind a Csendes éj tizenkét ütemes 6/8-os bölcsődala megmutatja, hogyan válik a legnagyobb zenei egyszerűség egyetemes emberi örökséggé.',
  },
  {
    id: 'edge-handel-messiah-part1-hallelujah',
    sourceWorkId: 'handel-messiah-part1',
    targetWorkId: 'handel-messiah',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-messiah-part1-prophecy-pastorale',
    label: 'A Messiás nagy íve: a karácsonyi I. résztől a Halleluja kórusig',
    explanation:
      'A Messiás I. részében a „Glory to God” kórusban megszólaló barokk trombiták és a „For unto us a Child is born” homofon-polifonikus váltakozása egyenesen előkészíti a II. rész záró csúcspontját, a D-dúr Halleluja kórust.',
  },
  {
    id: 'edge-telemann-trumpet-corelli',
    sourceWorkId: 'telemann-trumpet-d',
    targetWorkId: 'corelli-op6-8',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-clarino-baroque-trumpet-telemann',
    label: 'Corelli sonata da chiesa arányai Telemann trombitaversenyében',
    explanation:
      'Telemann D-dúr trombitaversenye a Corelli által klasszikussá tett négytételes templomi szonáta (lassú-gyors-lassú-gyors) arányait egyesíti a német clarino-trombita felhangsor-virtuozitásával.',
  },
  {
    id: 'edge-telemann-hirten-bach-oratorio',
    sourceWorkId: 'telemann-hirten',
    targetWorkId: 'bach-bwv248',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-oratorio-parody-chorale',
    label: 'Két jóbarát karácsonyi műhelye: Bach 1734-es és Telemann 1759-es oratóriuma',
    explanation:
      'Az egymással élethosszig tartó barátságot ápoló Bach lipcsei Karácsonyi oratóriumától (1734) huszonöt évvel később Telemann hamburgi Die Hirten (1759) kantátája ugyanazokra az evangélikus korálokra építve nyit ajtót az érzékeny Empfindsamkeit kora felé.',
  },
  {
    id: 'edge-bach-bwv243-bwv248',
    sourceWorkId: 'bach-bwv243',
    targetWorkId: 'bach-bwv248',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-magnificat-five-voice-polyphony',
    label: 'Lipcsei D-dúr trombitás ünnep: Magnificat (1733) és Karácsonyi oratórium (1734)',
    explanation:
      'Mindössze egy év választja el Bach D-dúr Magnificatjának (BWV 243) 1733-as revízióját és a Karácsonyi oratórium (BWV 248) 1734-es bemutatóját: mindkettőt a három D-trombita és az üstdob ünnepélyes ragyogása, valamint a sűrű bachi kórusfúga köti össze.',
  },
  {
    id: 'edge-bach-bwv140-bwv582',
    sourceWorkId: 'bach-bwv140',
    targetWorkId: 'bach-bwv582',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-chorale-cantata-wachet-auf',
    label: 'A lipcsei korálkantátától az orgonairodalom csúcsáig (BWV 645 és BWV 582)',
    explanation:
      'Bach a Wachet auf kantáta (BWV 140) világhírű IV. tételét 1748-ban maga írta át orgonára (Schübler-korál, BWV 645), szoros szellemi rokonságban a weimari BWV 582-től a kései lipcsei orgonaművészetig ívelő kontrapunktikus pályával.',
  },
  {
    id: 'edge-adam-gruber-carols',
    sourceWorkId: 'adam-o-holy-night',
    targetWorkId: 'gruber-silent-night',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-carol-ostinato-shchedryk',
    label: 'Két 19. századi karácsonyi világhimnusz: Csendes éj (1818) és O Holy Night (1847)',
    explanation:
      'Gruber 1818-as alpesi 6/8-os bölcsődala (Stille Nacht) és Adolphe Adam 1847-es párizsi operai ívű 12/8-os karácsonyi himnusza (Cantique de Noël) a 19. század két legmaradandóbb, egymást kiegészítő szentesti éneke.',
  },
  {
    id: 'edge-bach-bolero-ostinato',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'ravel-bolero',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-bolero-ostinato-crescendo',
    label: 'Kétszáz év ostinato-fegyelme: Bach Passacagliájától Ravel Bolérójáig',
    explanation:
      'Mind Bach weimari c-moll passacagliája (BWV 582), mind Ravel 1928-as Bolérója egyetlen makacsul visszatérő alapmintára épít fokozódó, hatalmas ívű zenei katedrálist, sőt Ravel a Boléróban tudatosan utánozza a barokk orgona felhangsoros regisztereit.',
  },
  {
    id: 'edge-tchaikovsky-prokofiev-ballet',
    sourceWorkId: 'tchaikovsky-nutcracker',
    targetWorkId: 'prokofiev-romeo-juliet',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-prokofiev-ballet-leitmotif',
    label: 'Az orosz szimfonikus balett íve: Csajkovszkijtól Prokofjevig',
    explanation:
      'Csajkovszkij 1892-es A diótörő szvitjének színgazdag szimfonikus balett-hagyományát vitte tovább negyvennégy évvel később Prokofjev a Rómeó és Júlia drámai vezérmotívumaival és a Lovagok táncának elementáris erejével.',
  },
  {
    id: 'edge-liszt-wagner-chromaticism',
    sourceWorkId: 'liszt-sonata-bminor',
    targetWorkId: 'wagner-tristan',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-tristan-chord-chromaticism',
    label: 'Weimari-zürichi kromatikus szövetség: Liszt és Wagner',
    explanation:
      'Liszt Ferenc 1853-as h-moll zongoraszonátájának merész kromatikus harmóniái és tematikus transzformációi közvetlenül megelőlegezték és inspirálták veje és barátja, Richard Wagner 1857 - 1859-es Trisztán és Izolda partitúrájának tonalitástágító világát.',
  },
  {
    id: 'edge-wagner-strauss-tone-poem',
    sourceWorkId: 'wagner-tristan',
    targetWorkId: 'strauss-zarathustra',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-tone-poem-bitonality-zarathustra',
    label: 'A zenedráma zenekarától a filozófiai szimfonikus költeményig',
    explanation:
      'Richard Strauss az Imígyen szóla Zarathustrában (1896) Wagner Trisztánjának szimfonikus kromatikáját és vezérmotívum-hálózatát emelte át a tisztán zenekari, filozófiai programzene és a C/H bitonalitás világába.',
  },
  {
    id: 'edge-bach-zimmer-organ',
    sourceWorkId: 'bach-bwv582',
    targetWorkId: 'zimmer-interstellar',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-film-organ-minimalism-zimmer',
    label: 'Három évszázad orgona-monumentalitása: Bach BWV 582-től az Interstellarig',
    explanation:
      'Bach weimari templomi orgonafenségének 32 lábas mély pedálereje és folyamatos variációs építkezése több mint háromszáz évvel később Hans Zimmer Interstellar szvitjének katedrálisorgonás kozmikus csúcspontjaiban születik újjá.',
  },
  {
    id: 'edge-mussorgsky-rachmaninoff-bells',
    sourceWorkId: 'mussorgsky-pictures',
    targetWorkId: 'rachmaninoff-op3-2',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-russian-bell-prelude-rachmaninoff',
    label: 'Orosz harangok a zongorán: A kijevi nagykaputól a cisz-moll prelűdig',
    explanation:
      'Muszorgszkij 1874-es Egy kiállítás képei záró harangzúgása és Rahmanyinov 1892-es cisz-moll prelűdjének mély, négy sorra írt akkordtornyai ugyanabból az orosz ortodox harang-akusztikai és monumentális zongorahagyományból táplálkoznak.',
  },
  // Wave 33: 15 new edges connecting all 14 new Antiquity / Medieval / Renaissance / Totentanz / Carmina Burana works
  {
    id: 'edge-hurrian-greco-roman-notation',
    sourceWorkId: 'hurrian-hymn-h6',
    targetWorkId: 'greco-roman-seikilos-mesomedes',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-ancient-modal-notation',
    label: 'Agyagtáblától a kőoszlopig: az ókori kottaírás születése',
    explanation:
      'A Kr. e. 1400 körüli ugariti hurrita himnusz ékírásos húr-utasításaitól másfél évezreddel később Szeikilosz és Meszomédész pontos görög-római vokális betű- és ritmuskottájáig ível az antik zenei írásbeliség útja.',
  },
  {
    id: 'edge-greco-roman-perotin-acoustics',
    sourceWorkId: 'greco-roman-seikilos-mesomedes',
    targetWorkId: 'perotin-viderunt-omnes',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-roman-hydraulis-acoustics',
    label: 'Az aquincumi víziorgonától a Notre-Dame katedrális akusztikájáig',
    explanation:
      'A római császárkor hangszertudománya (a budapesti Aquincumban fennmaradt hydraulis víziorgona) és a 12. századi párizsi Notre-Dame több másodperces utózengésű szentélye egyaránt a kitartott alaphangok és a térakusztika szövetségére épít.',
  },
  {
    id: 'edge-hildegard-perotin-monophony-to-polyphony',
    sourceWorkId: 'hildegard-o-ignis',
    targetWorkId: 'perotin-viderunt-omnes',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-hildegard-visionary-monophony',
    label: 'A szárnyaló egyszólamúságtól a négyszólamú katedrális-organumig',
    explanation:
      'Alig fél évszázad választja el Bingeni Szent Hildegárd tág ívű egyszólamú szekvenciáját (O ignis Spiritus Paracliti) Pérotin négyszólamú párizsi organumától (Viderunt omnes): e két pólus között született meg a nyugati többszólamúság.',
  },
  {
    id: 'edge-perotin-machaut-cathedral',
    sourceWorkId: 'perotin-viderunt-omnes',
    targetWorkId: 'machaut-messe-nostre-dame',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-notre-dame-organum',
    label: 'Párizstól Reimsig: a Notre-Dame organumtól az első teljes miseciklusig',
    explanation:
      'Pérotin négyszólamú Notre-Dame organuma nyitotta meg az utat, amelyen másfél évszázaddal később Guillaume de Machaut a reimsi katedrális számára megalkotta a teljes miseordinárium első egységes négyszólamú ciklusát.',
  },
  {
    id: 'edge-perotin-bach-organ-cathedral',
    sourceWorkId: 'perotin-viderunt-omnes',
    targetWorkId: 'bach-bwv582',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-historic-organ-registration',
    label: 'Katedrális-pillérek: Pérotin kitartott tenorjától Bach orgonapedáljáig',
    explanation:
      'Pérotin percekig kitartott gregorián tenor-pillérei ugyanazt a monumentális, térbetöltő basszusfunkciót töltik be a középkori Notre-Dame-ban, amelyet ötszáz évvel később Bach c-moll passacagliájának 32 lábas orgonapedálja.',
  },
  {
    id: 'edge-alfonso-carmina-medieval',
    sourceWorkId: 'alfonso-cantigas',
    targetWorkId: 'carmina-burana-medieval',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-medieval-secular-cantigas',
    label: '13. századi középkori életöröm: ibériai Cantigas és bajor Codex Buranus',
    explanation:
      'Ugyanabban a 13. században, amikor X. Alfonz spanyol udvarában a Cantigas refrénes táncdalai születtek, a bajor Codex Buranus vándordiákjai latin és középfelnémet vágánsdalokban énekelték meg a tavaszt, a bort és a sorsot.',
  },
  {
    id: 'edge-machaut-josquin-polyphony',
    sourceWorkId: 'machaut-messe-nostre-dame',
    targetWorkId: 'josquin-ave-maria',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-ars-nova-isorhythm',
    label: 'Az Ars nova izoritmikától a reneszánsz átható imitációig',
    explanation:
      'Machaut 14. századi, rétegzett izoritmikus négyszólamúságát Josquin des Prez egy évszázaddal később négy egyenrangú, egymást kristálytisztán utánzó szólam párbeszédévé (pervasive imitation) simította.',
  },
  {
    id: 'edge-josquin-palestrina-renaissance',
    sourceWorkId: 'josquin-ave-maria',
    targetWorkId: 'palestrina-missa-papae-marcelli',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-renaissance-imitative-polyphony',
    label: 'A reneszánsz polifónia aranykora: Josquin motettájától Palestrina miséjéig',
    explanation:
      'Josquin des Prez Ave Maria motettájának tiszta négyszólamú imitációs szövetét Giovanni Pierluigi da Palestrina a Missa Papae Marcelli hatszólamú, trienti szövegérthetőségű klasszikus egyensúlyává teljesítette ki.',
  },
  {
    id: 'edge-palestrina-bach-counterpoint',
    sourceWorkId: 'palestrina-missa-papae-marcelli',
    targetWorkId: 'bach-bwv582',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-fugue-architecture',
    label: 'Stilus antiquus és barokk fúga: Palestrinától J. S. Bachig',
    explanation:
      'Palestrina szigorú vokális ellenpontja (amelyet maga Bach is másolt és tanított Lipcsében) adta az alapot ahhoz, hogy Bach a c-moll fúgában a többszólamú imitációt a modern funkcionális tonalitással ötvözze.',
  },
  {
    id: 'edge-josquin-bakfark-lute',
    sourceWorkId: 'josquin-ave-maria',
    targetWorkId: 'bakfark-fantasia',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-renaissance-lute-polyphony',
    label: 'Vokális motetta egyetlen lanton: Josquin öröksége Bakfark Bálintnál',
    explanation:
      'Bakfark Bálint korszakalkotó érdeme, hogy a Josquin des Prez által megalkotott szigorú, négyszólamú vokális reneszánsz motettát kompromisszum nélkül ültette át egyetlen reneszánsz lantra.',
  },
  {
    id: 'edge-monteverdi-wagner-opera',
    sourceWorkId: 'monteverdi-orfeo',
    targetWorkId: 'wagner-tristan',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-seconda-pratica-early-opera',
    label: 'Az opera első és legmerészebb forradalma: Monteverdi és Wagner',
    explanation:
      'Ahogyan Monteverdi 1607-ben a seconda pratica elvével a szöveg drámájának rendelte alá a harmóniát az Orfeuszban, úgy vitte el ugyanezt az eszmét a tonalitás legvégső határáig 250 évvel később Wagner a Trisztán és Izoldában.',
  },
  {
    id: 'edge-danse-macabre-liszt-totentanz',
    sourceWorkId: 'danse-macabre-medieval',
    targetWorkId: 'liszt-totentanz',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-danse-macabre-dies-irae',
    label: 'Négyszázötven év haláltánca: az 1399-es Llibre Vermelltől Liszt Totentanzáig',
    explanation:
      'A montserrati zarándokok 1399-es Ad mortem festinamus haláltánc-körtánca és a gregorián Dies irae szekvencia 1849-ben Liszt Ferenc weimari műhelyében született újjá a romantika legdémonibb zongoraversenyeként.',
  },
  {
    id: 'edge-liszt-totentanz-sonata',
    sourceWorkId: 'liszt-totentanz',
    targetWorkId: 'liszt-sonata-bminor',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-thematic-transformation',
    label: 'Weimari ikerművek: tematikus transzformáció a Totentanzban és a h-moll szonátában',
    explanation:
      'Mind Liszt 1849-es Totentanza (S. 126), mind az 1853-as h-moll szonátája (S. 178) ugyanabban a weimari műhelyben született, és egyetlen tömör dallammag drámai átváltozásából épít egytételes monumentális nagyformát.',
  },
  {
    id: 'edge-carmina-medieval-orff',
    sourceWorkId: 'carmina-burana-medieval',
    targetWorkId: 'orff-carmina-burana',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-goliard-carmina-burana',
    label: 'Hétszáz év a Codex Buranustól Carl Orff szcenikus kantátájáig',
    explanation:
      'A 13. századi bajor kolostor vándordiákjainak versei (Fortuna kereke, Tempus est iocundum, In taberna) hétszáz évvel később Carl Orff 1936-os Carmina Buranájában nyertek elsöprő erejű 20. századi koncerttermi formát.',
  },
  {
    id: 'edge-orff-bolero-ostinato',
    sourceWorkId: 'orff-carmina-burana',
    targetWorkId: 'ravel-bolero',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-orff-elemental-ostinato',
    label: '20. századi ostinato-erőterek: Ravel Bolérójától az O Fortunáig',
    explanation:
      'Mind Ravel 1928-as Bolérója, mind Carl Orff 1936-os Carmina Buranájának nyitó O Fortuna kórusa a hagyományos kidolgozás helyett mániákusan ismétlődő ritmikai ostinatóból és hatalmas dinamikai fokozásból teremt elemi katarzist.',
  },
  {
    id: 'edge-verdi-aida-puccini-tosca',
    sourceWorkId: 'verdi-aida',
    targetWorkId: 'puccini-tosca',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-verismo-aria-dramaturgy',
    label: 'Az olasz zenedráma aranyhídja: Verdi Aidájától Puccini Toscájáig',
    explanation:
      'Giuseppe Verdi 1871-es Aida-áriájának („Ritorna vincitor!”) áttört, pszichológiailag szakaszolt drámai íve és kromatikus harmóniavilága közvetlenül előkészítette Giacomo Puccini harminc évvel későbbi verista ária-dramaturgiáját a Toscában.',
  },
  {
    id: 'edge-brahms-hd-kodaly-galanta',
    sourceWorkId: 'brahms-hungarian-dances',
    targetWorkId: 'kodaly-galanta',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-verbunkos-cimbalom-kodaly',
    label: 'Verbunkos és csárdás két nemzedék tükrében: Brahms és Kodály',
    explanation:
      'Míg Brahms 1869-es Magyar táncai a 19. századi városi csárdást és Reményi Ede verbunkos tüzét emelték a világszínpadra, Kodály Zoltán 1933-as Galántai táncai ugyanebből a történeti verbunkos hagyományból építettek modern szimfonikus nagyformát.',
  },
  {
    id: 'edge-beethoven-sym5-sym7',
    sourceWorkId: 'beethoven-sym5',
    targetWorkId: 'beethoven-sym7',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-sonata-form-architecture',
    label: 'Ritmikai magból épülő szimfóniák: Beethoven V. és VII. szimfóniája',
    explanation:
      'A c-moll V. szimfóniában a négyhangos sorsmotívum, a négy évvel későbbi A-dúr VII. szimfóniában pedig az állandó táncritmus szervez össze négy tételt egyetlen szünetmentes drámai erőterévé.',
  },
  {
    id: 'edge-beethoven-egmont-sym5',
    sourceWorkId: 'beethoven-egmont',
    targetWorkId: 'beethoven-sym5',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-third-relations-pedal',
    label: 'Sötétből a fénybe: az Egmont-nyitány és az V. szimfónia szabadság-íve',
    explanation:
      'Mind a c-moll -> C-dúr V. szimfónia (1808), mind az f-moll -> F-dúr Egmont-nyitány (1810) Beethoven emblematikus per aspera ad astra (küzdelmen át a fénybe) hangnemi katarzisára épül, amely 1941-ben és 1956-ban történelmi szabadságjelképpé vált.',
  },
  {
    id: 'edge-mozart-k525-haydn-sym94',
    sourceWorkId: 'mozart-eine-kleine',
    targetWorkId: 'haydn-sym94',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-classical-surprise-variation',
    label: 'Bécsi klasszikus szellem és arány: Mozart K. 525 és Haydn 94. szimfóniája',
    explanation:
      'Mozart 1787-es Kis éji zenéje és barátja, Haydn 1791-es Üstdobütés szimfóniája a bécsi klasszika közös beszédszerű humorát, tiszta periódusépítését és variációs szellemességét testesíti meg.',
  },
  {
    id: 'edge-mozart-zauberflote-bach-bwv582',
    sourceWorkId: 'mozart-zauberflote-overture',
    targetWorkId: 'bach-bwv582',
    relationType: 'kontrapunktikus-rokonsag',
    bridgeNodeId: 'node-fugue-architecture',
    label: 'Barokk fúga a bécsi operaszínpadon: Bach és A varázsfuvola nyitánya',
    explanation:
      'Mozart 1782-től báró van Swieten körében mélyedt el Bach ellenpontjában, és 1791-ben A varázsfuvola nyitányában a szigorú fúga-architektúrát a klasszikus szonátaforma könnyed színházi lendületével olvasztotta egybe.',
  },
  {
    id: 'edge-mozart-queen-verdi-aida',
    sourceWorkId: 'mozart-zauberflote-queen',
    targetWorkId: 'verdi-aida',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-verismo-aria-dramaturgy',
    label: 'Két operai szoprán-csúcspont: az Éj királynőjétől Aidáig',
    explanation:
      'Mozart 1791-es d-moll koloratúr-bosszúáriája és Verdi 1871-es spinto-drámai „Ritorna vincitor!” jelenete az operairodalom két emblematikus szoprán-próbaköve, amelyeket a magyar operaiskola (Miklósa Erika és Sümegi Eszter) világszínvonalon képvisel.',
  },
  {
    id: 'edge-handel-water-telemann-trumpet',
    sourceWorkId: 'handel-water-music',
    targetWorkId: 'telemann-trumpet-d',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-clarino-baroque-trumpet-telemann',
    label: 'Barokk rézfúvós ünnep: Händel Vízizenéje és Telemann D-dúr trombitaversenye',
    explanation:
      'A két jó barát, Händel (1717, London) és Telemann (1714 körül, Frankfurt am Main) egyaránt a szelep nélküli barokk D-dúr clarino-trombita felhangsorának ragyogására építette legünnepélyesebb zenekari műveit.',
  },
  {
    id: 'edge-strauss-till-zarathustra',
    sourceWorkId: 'strauss-till-eulenspiegel',
    targetWorkId: 'strauss-zarathustra',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-tone-poem-bitonality-zarathustra',
    label: 'Richard Strauss két arca (1895 - 1896): a csínytevő Till és a kozmikus Zarathustra',
    explanation:
      'Alig egy év különbséggel komponálta Strauss a két szimfonikus költeményt: míg a Zarathustra filozófiai monumentalitással, addig a Till Eulenspiegel sziporkázó humorral és villámgyors tematikus átváltozással használja ugyanazt a nagyzenekari apparátust.',
  },
  {
    id: 'edge-corelli-op6-4-op6-8',
    sourceWorkId: 'corelli-op6-4',
    targetWorkId: 'corelli-op6-8',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-concerto-grosso-pastorale',
    label: 'Corelli op. 6 két arca: a ragyogó D-dúr Nr. 4 és a g-moll Karácsonyi concerto',
    explanation:
      'Ugyanannak az 1714-es amszterdami Opera Sesta kötetnek két testvérműve: a D-dúr Nr. 4 ünnepi vonósfanfárjai és a g-moll Nr. 8 bensőséges Pastorale-zárása együtt rajzolják ki Corelli római concerto grosso eszményét.',
  },
  // Wave 41: 6 new works knowledge edges
  {
    id: 'edge-purcell-dido-monteverdi-orfeo',
    sourceWorkId: 'purcell-dido-lament',
    targetWorkId: 'monteverdi-orfeo',
    relationType: 'ostinato-rokonsag',
    bridgeNodeId: 'node-seconda-pratica-early-opera',
    label: 'A kora barokk recitatívótól Dido kromatikus passacaglia-sirámáig',
    explanation:
      'Monteverdi 1607-es mantovai seconda pratica beszédszerű recitatívója nyolcvan évvel később Londonban, Purcell Dido és Aeneasának búcsújelenetében az 5 ütemes kromatikus lamento-basszus tökéletes tragédiájává sűrűsödik.',
  },
  {
    id: 'edge-rossini-barber-ravel-bolero-crescendo',
    sourceWorkId: 'rossini-barber-overture',
    targetWorkId: 'ravel-bolero',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-bolero-ostinato-crescendo',
    label: 'Hangszerelési crescendo: a Rossini-crescendótól Ravel Bolérójáig',
    explanation:
      'Mind Rossini 1816-os A sevillai borbély-nyitányának kettős ostinato-crescendója, mind Ravel 1928-as Bolérója egyetlen ismételt zenei panel lépcsőzetes hangszerelési és dinamikai rétegzéséből épít elsöprő színházi fokozást.',
  },
  {
    id: 'edge-bizet-carmen-puccini-tosca-realism',
    sourceWorkId: 'bizet-carmen-overture-habanera',
    targetWorkId: 'puccini-tosca',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-verismo-aria-dramaturgy',
    label: 'Párizsi realizmustól az olasz verizmusig: a Carmen és a Tosca',
    explanation:
      'Bizet 1875-ös Carmenje a hétköznapi munkásnők és katonák szókimondó szenvedélyével nyitotta meg az utat az olasz verista operaszínház és Puccini 1900-as Toscájának filmszerű lélektani realizmusa felé.',
  },
  {
    id: 'edge-beethoven-sym9-sym5-freedom',
    sourceWorkId: 'beethoven-sym9',
    targetWorkId: 'beethoven-sym5',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-sonata-form-architecture',
    label: 'Sötétségből a fénybe: Beethoven V. és IX. szimfóniájának ciklikus íve',
    explanation:
      'A c-moll -> C-dúr V. szimfónia (1808) hangszeres küzdelmét Beethoven tizenhat évvel később a d-moll -> D-dúr IX. szimfóniában (1824) Schiller „Örömódájával” és emberi hanggal tágította egyetemes szabadsághimnusszá.',
  },
  {
    id: 'edge-verdi-nabucco-aida-chorus',
    sourceWorkId: 'verdi-nabucco-va-pensiero',
    targetWorkId: 'verdi-aida',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-verismo-aria-dramaturgy',
    label: 'Verdi harminc éve (1842 - 1871): a Nabucco unisono kórusától az Aidáig',
    explanation:
      'Az 1842-es Nabucco megrendítő „Va, pensiero” közösségi kórusától az 1871-es Aida lélektani nagyoperájáig követhető végig Verdi olasz zenedrámai nyelvének érlelődése és közös hangos harmóniai mestersége.',
  },
  {
    id: 'edge-shostakovich-sym5-mahler-sym5',
    sourceWorkId: 'shostakovich-sym5',
    targetWorkId: 'mahler-sym5',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-symphonic-tempo-dramaturgy',
    label: 'Két V. szimfónia, két D-dúr finálé: Mahler (1902) és Sosztakovics (1937)',
    explanation:
      'Sosztakovics mélyen tanulmányozta Mahler V. szimfóniájának groteszk scherzóját és gyász-diadal ívét, ám 1937 Leningrádjában a sztálini terror közepette tragikus, 252 ütésnyi sikító A-hanggal megkérdőjelezett D-dúr finálévá fordította át a beethoveni-mahleri örökséget.',
  },
  // Wave 42: 8 new knowledge edges (Soloist, Concerto & Individualism arc)
  {
    id: 'edge-vivaldi-mozart-concerto-birth',
    sourceWorkId: 'vivaldi-four-seasons',
    targetWorkId: 'mozart-piano-concerto-20',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-concerto-double-exposition-cadenza',
    label: 'A barokk ritornelltől a klasszikus kettős expozícióig',
    explanation:
      'Vivaldi háromtételes barokk ritornell-versenyművéből (1725) Mozart hatvan évvel később Bécsben (K. 466, 1785) drámai kettős expozíciójú és szólókadenciájú egyén-közösség párbeszédet formált.',
  },
  {
    id: 'edge-mozart-pc20-beethoven-sym5-cadenza',
    sourceWorkId: 'mozart-piano-concerto-20',
    targetWorkId: 'beethoven-sym5',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-concerto-double-exposition-cadenza',
    label: 'Sötét mollból diadalmas dúrba: Mozart K. 466 és Beethoven világa',
    explanation:
      'Beethoven mélyen csodálta Mozart d-moll zongoraversenyét (1809 körül híres WoO 58 kadenciákat is írt hozzá): a sötét moll nyitánytól a felszabadult dúr fináléig tartó ív közvetlenül termékenyítette meg Beethoven drámai stílusát.',
  },
  {
    id: 'edge-paganini-liszt-sonata-virtuosity',
    sourceWorkId: 'paganini-caprice-24',
    targetWorkId: 'liszt-sonata-bminor',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-virtuosity-soloist-individualism',
    label: '1832 Párizs: Paganini hegedűjétől Liszt „zongora-Paganini” forradalmáig',
    explanation:
      'Paganini 1832-es párizsi koncertje villámcsapásként érte a húszéves Liszt Ferencet: a 24. caprice határátlépő szólótechnikája közvetlenül indította el Liszt romantikus zongoraforradalmát.',
  },
  {
    id: 'edge-paganini-liszt-totentanz-variation',
    sourceWorkId: 'paganini-caprice-24',
    targetWorkId: 'liszt-totentanz',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-thematic-transformation',
    label: 'Démoni virtuozitás és karaktervariáció: Caprice 24 és Haláltánc',
    explanation:
      'Mindkét mű egyetlen tömör moll dallammagra épít szélsőséges karaktervariációkat, a romantikus „ördögi virtuóz” színpadi mítoszát a hangszeres technika végső határáig feszítve.',
  },
  {
    id: 'edge-dvorak-brahms-symphonic-concerto',
    sourceWorkId: 'dvorak-cello-concerto',
    targetWorkId: 'brahms-sym4',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-sonata-form-architecture',
    label: 'Brahms barátsága és a szimfonikus csellóverseny csúcspontja',
    explanation:
      'Johannes Brahms Dvořák legfontosabb támogatója volt, a h-moll csellóverseny partitúráját olvasva pedig ámulva ismerte el, hogy barátja a klasszikus szimfonikus formát a cselló legmélyebb emberi hangjával egyesítette.',
  },
  {
    id: 'edge-dvorak-mozart-cadenza-evolution',
    sourceWorkId: 'dvorak-cello-concerto',
    targetWorkId: 'mozart-piano-concerto-20',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-concerto-double-exposition-cadenza',
    label: 'A szabad kadenciától a személyes gyászkódáig (1785 - 1895)',
    explanation:
      'Míg Mozart 1785-ös K. 466-os művében a szabad szólókadencia a felvilágosult egyén diadalmas szabadsága volt, Dvořák 1895-ben tudatosan elutasította a külsőséges finálé-kadenciát Josefina emlékének csendes duettje kedvéért.',
  },
  {
    id: 'edge-rachmaninoff-pc2-op3-bells',
    sourceWorkId: 'rachmaninoff-piano-concerto-2',
    targetWorkId: 'rachmaninoff-op3-2',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-russian-bell-prelude-rachmaninoff',
    label: 'Orosz harang-akusztika: a cisz-moll prelűdtől a 2. zongoraversenyig',
    explanation:
      'A tizenkilenc éves Rahmanyinov 1892-es cisz-moll prelűdjének három mély harangütése kilenc évvel később a 2. (c-moll) zongoraverseny nyolc hatalmas nyitó akkordjában nő szimfonikus léptékű lélektani újjászületéssé.',
  },
  {
    id: 'edge-rachmaninoff-pc2-paganini-lineage',
    sourceWorkId: 'rachmaninoff-piano-concerto-2',
    targetWorkId: 'paganini-caprice-24',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-virtuosity-soloist-individualism',
    label: 'A romantikus zongoravirtuóz öröksége Paganinitől Rahmanyinovig',
    explanation:
      'Rahmanyinov a 20. század egyik legnagyobb koncertzongoristájaként Paganini 24. caprice-ának közvetlen örököse volt (később op. 43-as Paganini-rapszódiájában magát a témát is megörökítette), az op. 18-ban pedig a virtuóz hangszeres erőt mély belső gyógyulás szolgálatába állította.',
  },
  // Wave 43: 8 new knowledge edges (Program music, national tone poem, cosmic orchestration, film & game leitmotif)
  {
    id: 'edge-berlioz-liszt-dies-irae',
    sourceWorkId: 'berlioz-symphonie-fantastique',
    targetWorkId: 'liszt-totentanz',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-danse-macabre-dies-irae',
    label: 'A Boszorkányszombattól a Haláltáncig: a Dies irae romantikus útja',
    explanation:
      'A tizenkilenc éves Liszt Ferenc jelen volt Berlioz Fantasztikus szimfóniájának 1830-as bemutatóján: az V. tétel groteszk Dies irae harang- és rézfúvós-paródiája közvetlenül inspirálta Liszt Totentanz (Haláltánc) variációsorozatát.',
  },
  {
    id: 'edge-berlioz-smetana-program',
    sourceWorkId: 'berlioz-symphonie-fantastique',
    targetWorkId: 'smetana-moldau',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-program-vs-absolute-music',
    label: 'Az idée fixe-től a szimfonikus költeményig (1830 - 1874)',
    explanation:
      'Berlioz öttételes programzenei szimfóniájából Liszt weimari műhelyén át nőtt ki Smetana egybefüggő szimfonikus költeménye, a Moldva, amely már egyetlen folyamatos tájképi és formai ívben mesél.',
  },
  {
    id: 'edge-smetana-dvorak-bohemian',
    sourceWorkId: 'smetana-moldau',
    targetWorkId: 'dvorak-cello-concerto',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-ethnomusicology-folk-research',
    label: 'Prágai mester és tanítvány: Smetana Moldvájától Dvořák csellóversenyéig',
    explanation:
      'A fiatal Antonín Dvořák éveken át brácsázott Bedřich Smetana prágai színházi zenekarában: Smetana nemzeti dallamvilága és népzenei táncritmusai mélyen áthatották Dvořák későbbi szimfonikus művészetét.',
  },
  {
    id: 'edge-smetana-strauss-tone-poem',
    sourceWorkId: 'smetana-moldau',
    targetWorkId: 'strauss-till-eulenspiegel',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-program-vs-absolute-music',
    label: 'Tájfestéstől a zenekari csínytevésig: a szimfonikus költemény csúcsa',
    explanation:
      'Mind Smetana Moldvája, mind Richard Strauss Till Eulenspiegelje szigorú rondó-logikával és tematikus transzformációval bizonyítja, hogy a programzene a zenei építészet legmagasabb szintjén áll.',
  },
  {
    id: 'edge-holst-williams-mars-empire',
    sourceWorkId: 'holst-planets',
    targetWorkId: 'williams-star-wars-suite',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-film-leitmotif-adaptive-scoring',
    label: 'A Mars 5/4-es gépezetétől a Star Wars űrcsatáiig és Birodalmi indulójáig',
    explanation:
      'Gustav Holst A bolygók című szvitjének (különösen a Mars könyörtelen ostinatójának és rézfúvós-fenyegetésének) hangszerelési szótára közvetlen alapmintát adott John Williams 1977 - 1980-as Star Wars-partitúrájához.',
  },
  {
    id: 'edge-holst-vaughan-williams-modality',
    sourceWorkId: 'holst-planets',
    targetWorkId: 'vaughan-williams-lark',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-english-pastoral-modality',
    label: 'Életre szóló angol barátság: Holst és Vaughan Williams modális világa',
    explanation:
      'Gustav Holst és Ralph Vaughan Williams közös népdalgyűjtései és egymás műveit véleményező „field day” találkozói közösen formálták meg a 20. századi brit pasztorális modalitást a Jupiter-himnusztól A pacsirta röptéig.',
  },
  {
    id: 'edge-williams-wagner-leitmotif',
    sourceWorkId: 'williams-star-wars-suite',
    targetWorkId: 'wagner-tristan',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-film-leitmotif-adaptive-scoring',
    label: 'Operai vezérmotívum-háló a 19. századból a 20. századi mozivászonra',
    explanation:
      'Richard Wagner végtelen dallamának és kromatikusan átalakuló vezérmotívum-hálójának közvetlen 20. századi továbbélése John Williams Star Wars-szvitjének összekapcsolódó karaktertéma-rendszere.',
  },
  {
    id: 'edge-williams-zimmer-cinema',
    sourceWorkId: 'williams-star-wars-suite',
    targetWorkId: 'zimmer-interstellar',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-film-leitmotif-adaptive-scoring',
    label: 'Két korszak szimfonikus űrzenéje: Williams vezérmotívumaitól Zimmer orgonájáig',
    explanation:
      'Míg John Williams Star Wars-szvitje a romantikus vezérmotívumos nagyzenekari mesemondás csúcsa, Hans Zimmer Interstellar-szvitje minimalista orgona-ostinatóval és zárlatkerülő modális körökkel nyit új utat a 21. századi filmzenében.',
  },
  // Wave 44: 10 new edges for Hatáslánc #17 (Éjszaka, természet és hangszín-költészet)
  {
    id: 'edge-handel-mozart-night-serenade',
    sourceWorkId: 'handel-water-music',
    targetWorkId: 'mozart-eine-kleine',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-sonata-form-architecture',
    label: 'Barokk temzei éjszakától a bécsi kerti szerenádig (1717 -> 1787)',
    explanation:
      'Händel 1717-es szabadtéri, Temzén felcsendülő Vízizenéje és Mozart 1787-es Kis éji zenéje egyaránt a felvilágosodás társasági, fényben fürdő, megnyugtató esti zenéjét képviseli, mielőtt a romantika betörte volna az éjszakába a félelmet.',
  },
  {
    id: 'edge-mozart-schubert-erlkonig-night',
    sourceWorkId: 'mozart-eine-kleine',
    targetWorkId: 'schubert-erlkonig',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-romantic-lied-durchkomponiert',
    label: 'A felvilágosodás éjszakai rendjétől a démoni romantikus félelemig (1787 -> 1815)',
    explanation:
      'Mindössze huszonnyolc év választja el Mozart derűs bécsi Kis éji zenéjét a tizennyolc éves Schubert A rémkirály című balladájától, amelyben az éjszaka hirtelen sötét, viharos, egzisztenciális fenyegetéssé változik.',
  },
  {
    id: 'edge-schubert-erlkonig-winterreise',
    sourceWorkId: 'schubert-erlkonig',
    targetWorkId: 'schubert-winterreise',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-romantic-lied-durchkomponiert',
    label: 'Az átkomponált balladától a 24 dalos belső téli tájig (1815 -> 1827)',
    explanation:
      'A rémkirály négyperces, külső viharral tomboló zenedrámájából tizenkét év alatt nőtt ki a Téli utazás 24 dalos belső lélektani ciklusa, amelyben a vihar már a magányos vándor saját lelkében tombol és fagy meg.',
  },
  {
    id: 'edge-schubert-chopin-night-intimacy',
    sourceWorkId: 'schubert-winterreise',
    targetWorkId: 'chopin-nocturnes-op9',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-rubato-agogics',
    label: 'A téli vándortól a magányos gyertyafényes noktürnig (1827 -> 1832)',
    explanation:
      'Schubert Téli utazásának meghitt zongora-ének kamaradrámáját Chopin az op. 9 noktürnökben tiszta szólózongorára fordítja le: a dal szövege eltűnik, de a jobb kéz bel canto éneklése és lélegző rubatója tovább mesél az éjszakában.',
  },
  {
    id: 'edge-dvorak-sym9-cello-american',
    sourceWorkId: 'dvorak-sym9',
    targetWorkId: 'dvorak-cello-concerto',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-thematic-transformation',
    label: 'Dvořák amerikai évei: az Újvilág-szimfóniától a h-moll csellóversenyig (1893 -> 1895)',
    explanation:
      'Mindkét remekmű Dvořák 1892 - 1895-ös New York-i tartózkodása alatt született: ugyanaz a ciklikus témavezérlés, pentaton-spirituálé dallamérzékenység és mély cseh honvágy fűzi össze a IX. szimfónia Largo-ját és a csellóverseny Adagióját.',
  },
  {
    id: 'edge-dvorak-sym9-smetana-moldau',
    sourceWorkId: 'dvorak-sym9',
    targetWorkId: 'smetana-moldau',
    relationType: 'eloadoi-hagyomany',
    bridgeNodeId: 'node-ethnomusicology-folk-research',
    label: 'A cseh tájtól a „népek hajnaláig”: Smetana és Dvořák népzenei hídja',
    explanation:
      'Smetana Moldvájának cseh nemzeti természetlíráját Dvořák IX. szimfóniája kontinenseken átívelő egyetemességgé tágítja: az afroamerikai spirituálék, az őslakos pentatónia és a cseh népzene közös emberi gyökereit keresi.',
  },
  {
    id: 'edge-satie-debussy-bergamasque',
    sourceWorkId: 'satie-gymnopedies',
    targetWorkId: 'debussy-suite-bergamasque',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-impressionist-timbre-whole-tone',
    label: 'Párizsi barátság és modális fordulat: Satie ingájától Debussy Holdfényéig',
    explanation:
      'Erik Satie 1888-as Három Gymnopédie-jének megoldatlan nagy szeptimakkordjai közvetlen ihletést adtak közeli barátja, Claude Debussy Clair de lune tételének súlytalanul lebegő, nem-funkcionális harmóniavilágához (Debussy 1896-ban zenekarra is hangszerelte Satie két Gymnopédie-jét).',
  },
  {
    id: 'edge-debussy-bergamasque-lamer',
    sourceWorkId: 'debussy-suite-bergamasque',
    targetWorkId: 'debussy-la-mer',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-impressionist-timbre-whole-tone',
    label: 'Ugyanabban az 1905-ös évben: zongorai holdfénytől a nagyzenekari tengerig',
    explanation:
      'Debussy 1905-ben véglegesítette a Suite bergamasque kiadását és fejezte be A tengert (La mer): a Clair de lune zongorai arpeggióiban felfedezett fény- és vízpoétika a La mer 16 csellóján, két hárfáján és egészhangú skáláin teljes szimfonikus freskóvá tágul.',
  },
  {
    id: 'edge-debussy-lamer-vaughan-williams-lark',
    sourceWorkId: 'debussy-la-mer',
    targetWorkId: 'vaughan-williams-lark',
    relationType: 'tonalis-architektura',
    bridgeNodeId: 'node-modal-scales-phrygian-acoustic',
    label: 'A francia tengeri pentatóniától az angol hajnali pacsirtáig (1905 -> 1914)',
    explanation:
      'Debussy és Ravel párizsi hangszín- és pentaton forradalma közvetlenül megtermékenyítette Ralph Vaughan Williams 1914-es A pacsirta röpte című művét, ahol a szólóhegedű súlytalan, modális szárnyalása az I. világháború előtti utolsó békés hajnalt őrzi.',
  },
  {
    id: 'edge-debussy-lamer-bartok-night-music',
    sourceWorkId: 'debussy-la-mer',
    targetWorkId: 'bartok-sz106',
    relationType: 'zenetorteneti-hatas',
    bridgeNodeId: 'node-timbral-blend-stratification',
    label: 'Debussy 1905-ös tengerétől Bartók 1936-os „Éjszaka zenéjéig”',
    explanation:
      'Kodály Zoltán 1907-es párizsi Debussy-partitúrái döntő lökést adtak Bartók Bélának: A tenger színpompás, természeti hangszín-rétegzéséből nőtt ki harminc évvel később a Zene húros hangszerekre, ütőkre és cselesztára III. tételének xilofonos, üstdob-glissandós, celestás „Éjszaka zenéje”.',
  },
];

export function getNodesByPillar(
  pillarId: KnowledgePillarId,
): readonly KnowledgeNode[] {
  return KNOWLEDGE_NODES.filter((node) => node.pillarId === pillarId);
}

export function getNodesForWork(workId: string): readonly KnowledgeNode[] {
  return KNOWLEDGE_NODES.filter((node) => node.relatedWorkIds.includes(workId));
}

export function getEdgesForWork(workId: string): readonly KnowledgeEdge[] {
  return KNOWLEDGE_EDGES.filter(
    (edge) => edge.sourceWorkId === workId || edge.targetWorkId === workId,
  );
}

export function getCitationsForWork(
  workId: string,
): readonly LiteratureCitation[] {
  return LITERATURE_CITATIONS.filter((citation) =>
    citation.relatedWorkIds.includes(workId),
  );
}
