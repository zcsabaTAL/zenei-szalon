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
    subtitle: 'Ostinato, fúga, szonáta és hídforma',
    description:
      'Hogyan épül fel több száz ütemnyi zenei idő egyetlen magból: a barokk variációsorozattól és kettősfúgától a klasszikus szonátán át Bartók tükörszimmetrikus hídformájáig.',
  },
  {
    id: 'harmony-tonality',
    order: 2,
    title: 'Hangrendszer, harmónia és tonalitás',
    subtitle: 'Nápolyi szext, terc-rokonság és tengelyrendszer',
    description:
      'A harmonikus feszültségteremtés és feloldás nyelve: barokk retorikai akkordmegállások, Beethoven távoli hangnemi szigetei és Bartók poláris tengelyszintézise.',
  },
  {
    id: 'performance-practice',
    order: 3,
    title: 'Előadói gyakorlat és hangszertörténet',
    subtitle: 'Orgonaregisztráció, karmesteri tempó és térszimmetria',
    description:
      'Miért szól alapvetően másként ugyanaz a partitúra különböző kezekben és terekben: historikus orgonák, zenekari artikuláció és színpadi sztereofónia.',
  },
  {
    id: 'historical-context',
    order: 4,
    title: 'Zenetörténeti műhely és esztétika',
    subtitle: 'Weimar 1710, Bécs 1812, Bázel 1936',
    description:
      'A három mestermű szellemi háttere, előképei és utóélete az európai zenekultúrában.',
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
      'node-axis-system-chromatic-diatonic',
      'node-antiphonal-spatial-orchestra',
      'node-basel-1936-night-music',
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
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: [
      'node-sonata-slow-intro',
      'node-passacaglia-ostinato',
      'node-third-relations-pedal',
      'node-symphonic-tempo-dramaturgy',
      'node-vienna-1812-apotheosis',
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
    relatedWorkIds: ['bach-bwv582', 'beethoven-sym7'],
    relatedConceptIds: [
      'node-neapolitan-picardy',
      'node-historic-organ-registration',
      'node-symphonic-tempo-dramaturgy',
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
    relatedWorkIds: ['bach-bwv582'],
    relatedConceptIds: [
      'node-passacaglia-ostinato',
      'node-double-fugue-permutation',
      'node-neapolitan-picardy',
      'node-historic-organ-registration',
      'node-raison-weimar-organ',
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
    relatedWorkIds: ['beethoven-sym7'],
    relatedConceptIds: [
      'node-symphonic-tempo-dramaturgy',
      'node-sonata-slow-intro',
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
    relatedWorkIds: ['bach-bwv582', 'beethoven-sym7'],
    relatedSectionIds: ['bwv582-passacaglia', 'sym7-mvt2'],
    citationIds: ['williams-2003', 'stauffer-2024', 'rosen-1977'],
  },
  {
    id: 'node-double-fugue-permutation',
    pillarId: 'form-architecture',
    title: 'Kettősfúga, fugato és permutációs kontrapunkt',
    summary:
      'Egyenrangú szólamok szigorú imitációs szövete, amelyben a téma és ellentémái helyet cserélve világítják meg egymást.',
    deepExplanation:
      'Bach Thema fugatum tételében az ostinato első fele főtémává alakul, és két állandó ellentémával hármas fordítható kontrapunktot alkot: bármelyik szólam kerülhet alulra vagy felülre harmonikus hiba nélkül. Beethoven a VII. szimfónia Allegretto tételének közepén pianissimo vonós fugatóval sűríti a drámát, míg Bartók az Sz. 106 nyitótételében a fúgaelv huszadik századi megújításaként a kvintkör két irányába nyíló, majd tükörfordításban záródó legyező-fúgát szerkeszt.',
    laymanExplanation:
      'A fúgában nem egyetlen főszólamot kísérnek a többiek, hanem minden szólam önálló szereplőként adja tovább ugyanazt a gondolatot, mint egy fegyelmezett, egyre sűrűsödő beszélgetésben.',
    relatedWorkIds: ['bach-bwv582', 'beethoven-sym7', 'bartok-sz106'],
    relatedSectionIds: ['bwv582-fuga', 'sym7-mvt2', 'sz106-mvt1'],
    citationIds: ['williams-2003', 'stauffer-2024', 'lendvai-1955'],
  },
  {
    id: 'node-sonata-slow-intro',
    pillarId: 'form-architecture',
    title: 'Monumentális lassú bevezetés és szonátaforma',
    summary:
      'A klasszikus szonáta drámai kapuzata, amely már a főtéma megszületése előtt kijelöli az egész mű hangnemi és ritmikai terét.',
    deepExplanation:
      'Beethoven a VII. szimfónia élén 62 ütemesre tágítja a Poco sostenuto bevezetést: ez a szakasz nem puszta felütés, hanem önálló építészeti előcsarnok, amelyben az A-dúr alaphangnemből nyíló C-dúr és F-dúr kitérők előrevetítik a későbbi tételek hangnemeit, az átvezető e hang ismétlései pedig magát a 6/8-os Vivace mozgásenergiáját szülik meg.',
    laymanExplanation:
      'Mielőtt a gyors főrész elindulna, Beethoven egy hatalmas, ünnepélyes előcsarnokon vezet végig bennünket, ahol már elrejti azoknak a hangszíneknek és hangnemeknek a magvait, amelyek később teljes pompájukban térnek vissza.',
    relatedWorkIds: ['beethoven-sym7'],
    relatedSectionIds: ['sym7-mvt1'],
    citationIds: ['rosen-1977', 'repp-1990'],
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
    citationIds: ['lendvai-1955', 'kroo-1980', 'somfai-1996', 'kovacs-2013'],
  },
  {
    id: 'node-neapolitan-picardy',
    pillarId: 'harmony-tonality',
    title: 'Nápolyi szext csúcspont és picardiai terc',
    summary:
      'Barokk harmonikus retorika: váratlan félhangos elsötétülés és generálpauza, amelyet tiszta dúr feloldás követ.',
    deepExplanation:
      'A c-moll fúga végkifejletében Bach a folyamatos tizenhatod-mozgást egyetlen hatalmas nápolyi szext akkordba (a leszállított második fokra épülő Desz-dúr szextakkordba) ütközteti. A barokk zenei retorikában ez a harmónia és az utána álló hirtelen csend a megrendülés csúcspontja, amely után a kadencia c-moll helyett fényes, nagyterces C-dúr akkordban (picardiai terc) nyugszik meg.',
    laymanExplanation:
      'Közvetlenül a befejezés előtt a zene egy idegen, megrendítően feszült akkordban hirtelen megtorpan, majd a sötét moll hangulat helyett meleg, napsütéses dúr akkordban oldódik fel.',
    relatedWorkIds: ['bach-bwv582'],
    relatedSectionIds: ['bwv582-fuga'],
    citationIds: ['williams-2003', 'harnoncourt-1989'],
  },
  {
    id: 'node-third-relations-pedal',
    pillarId: 'harmony-tonality',
    title: 'Terc-rokonságú hangnemi távlatok és orgonapont',
    summary:
      'A hagyományos domináns-tonika feszültség kitágítása távoli dúr-moll szigetekkel és hosszan morajló basszus-orgonapontokkal.',
    deepExplanation:
      'Charles Rosen elemzései mutattak rá, hogy Beethoven a klasszikus kvintviszonyok mellé egyenrangú formateremtő erőként emelte a terc-rokonságokat: az A-dúr szimfóniában a C-dúr és F-dúr távlatok merész színváltást hoznak. Ezt egészítik ki a hatalmas orgonapontok, különösen a III. tétel triójának magasan kitartott a hangja és a IV. tétel kódájának mélyben őrlődő e-disz basszus-hullámzása.',
    laymanExplanation:
      'Az orgonapont azt jelenti, hogy egyetlen mély vagy magas hang hosszan, mozdulatlanul szól a háttérben, miközben felette a harmóniák egyre nagyobb feszültséggel torlódnak egymásra a végső kitörésig.',
    relatedWorkIds: ['beethoven-sym7'],
    relatedSectionIds: ['sym7-mvt1', 'sym7-mvt3', 'sym7-mvt4'],
    citationIds: ['rosen-1977'],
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
    relatedWorkIds: ['bartok-sz106'],
    relatedSectionIds: ['sz106-mvt1', 'sz106-mvt2', 'sz106-mvt4'],
    citationIds: ['lendvai-1955', 'kroo-1980'],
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
    relatedWorkIds: ['bach-bwv582'],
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
    relatedWorkIds: ['beethoven-sym7'],
    relatedSectionIds: ['sym7-mvt2', 'sym7-mvt3', 'sym7-mvt4'],
    citationIds: ['harnoncourt-1989', 'rosen-1977', 'repp-1990'],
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
