import type {
  BiographyMilestone,
  KeyWorkReference,
  PortraitMedia,
} from '../types/musicology';

export interface ComposerBiographyData {
  readonly portrait?: PortraitMedia;
  readonly birthDateAndPlace: string;
  readonly deathDateAndPlace?: string;
  readonly nationalityOrOrigin: string;
  readonly majorCenters: readonly string[];
  readonly biographyNarrative: string;
  readonly biographyTimeline: readonly BiographyMilestone[];
  readonly historicalInfluences: readonly string[];
  readonly historicalLegacy: string;
  readonly keyWorks: readonly KeyWorkReference[];
  readonly wikipediaUrl: string;
  readonly wikipediaHuUrl?: string;
  readonly wikipediaAttribution: string;
}

export interface PerformerBiographyData {
  readonly portrait?: PortraitMedia;
  readonly birthYear?: number;
  readonly deathYear?: number;
  readonly foundingYear?: number;
  readonly nationalityOrOrigin: string;
  readonly careerHighlights: readonly string[];
  readonly wikipediaUrl: string;
  readonly wikipediaHuUrl?: string;
}

export const COMPOSER_BIOGRAPHIES: Readonly<
  Record<string, ComposerBiographyData>
> = {
  bach: {
    portrait: {
      fileName: 'bach.jpg',
      altText: 'Johann Sebastian Bach portréja (Elias Gottlob Haussmann, 1748)',
      caption: 'Elias Gottlob Haussmann festménye (1748)',
      creator: 'Elias Gottlob Haussmann',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach.jpg',
    },
    birthDateAndPlace:
      '1685. március 31. (Julián-naptár szerint március 21.), Eisenach',
    deathDateAndPlace: '1750. július 28., Lipcse',
    nationalityOrOrigin: 'Német (Türingia / Szászország)',
    majorCenters: ['Eisenach', 'Ohrdruf', 'Lüneburg', 'Weimar', 'Köthen', 'Lipcse'],
    biographyNarrative:
      'Johann Sebastian Bach a késő barokk legnagyobb mestereként egy népes türingiai zenészcsalád legfiatalabb gyermekeként született Eisenachban. Tízéves korában árvaságra jutott, majd öt évig legidősebb bátyja, Johann Christoph gondozásában tanult Ohrdrufban, ezt követően pedig Lüneburgban mélyítette el zenei és orgonaismereteit. 1703-ban tért vissza Türingiába, ahol Arnstadt és Mühlhausen protestáns templomaiban működött orgonistaként.\n\nWeimari udvari évei (1708 - 1717) során orgonarepertoárja robbanásszerűen kiteljesedett, majd a református kötheni udvarban (1717 - 1723) főként kamara- és zenekari remekműveket alkotott. 1723-tól haláláig Lipcsében a Tamás-templom kántoraként (Thomaskantor) négy evangélikus templom zenei életét, a Tamás-iskola nevelését, az éves kantátaciklusokat és a Collegium Musicum hangversenyeit irányította; 1736-ban a szász választófejedelem udvari zeneszerzője címet is elnyerte.\n\nMűvészetében a német ellenpontos hagyományt olasz és francia ritmikai, formai és hangzásvilági újításokkal gazdagította, miközben húsz gyermeke közül négy fia (Wilhelm Friedemann, Carl Philipp Emanuel, Johann Christoph Friedrich és Johann Christian Bach) maga is jelentős zeneszerző lett. Halála után egy ideig főként szakmai körökben őrizték műveit, míg Felix Mendelssohn 1829-es Máté-passió-előadása elindította a 19. századi nagy Bach-reneszánszt.',
    biographyTimeline: [
      {
        period: '1685 - 1702',
        place: 'Eisenach, Ohrdruf, Lüneburg',
        title: 'Zenészcsaládi gyökerek és tanulóévek',
        detail:
          'Johann Ambrosius Bach városi zenész legkisebb gyermekeként nevelkedett; tízéves korában megárvulva bátyjánál, Johann Christophnál, majd Lüneburgban sajátította el a billentyűs és kórusművészet alapjait.',
      },
      {
        period: '1703 - 1708',
        place: 'Arnstadt és Mühlhausen',
        title: 'Első protestáns templomi orgonista állások',
        detail:
          'Fiatal orgonistaként merész harmóniai és ellenpontos kísérleteivel hamar kitűnt Türingia evangélikus gyülekezeteiben.',
      },
      {
        period: '1708 - 1717',
        place: 'Weimar',
        title: 'Udvari orgonista és koncertmester: az orgonaművészet csúcsa',
        detail:
          'A weimari hercegi udvarban az olasz versenyműformák tanulmányozása mellett megalkotta legfontosabb orgonaremekeit, köztük a c-moll passacaglia és fúgát (BWV 582).',
        highlightsSalonWorkId: 'bach-bwv582',
      },
      {
        period: '1717 - 1723',
        place: 'Köthen',
        title: 'Kamarazenei és zenekari aranykor',
        detail:
          'A kötheni udvar karmestereként születtek a Brandenburgi versenyek, a szólócselló-szvitek, valamint a szólóhegedűre írt szonáták és partiták.',
      },
      {
        period: '1723 - 1740',
        place: 'Lipcse',
        title: 'Tamás-kántorság, nagy passiók és a Karácsonyi oratórium',
        detail:
          'Lipcse négy templomának zenei vezetőjeként írta meg éves kantátaciklusait, a Máté-passiót, az 1734-es Karácsonyi oratóriumot (BWV 248) és a h-moll mise korai tételeit.',
        highlightsSalonWorkId: 'bach-bwv248',
      },
      {
        period: '1741 - 1750',
        place: 'Lipcse és Nürnberg',
        title: 'A Goldberg-variációk és a késői kontrapunktikus összegzés',
        detail:
          '1741-ben jelent meg nyomtatásban a Clavier-Übung IV. köteteként a harminc variációból álló Goldberg-variációk (BWV 988), amelyet a Musikalisches Opfer és A fúga művészete monumentális ciklusai követtek; 1750-ben szemműtéte szövődményei következtében hunyt el.',
        highlightsSalonWorkId: 'bach-bwv988',
      },
    ],
    historicalInfluences: [
      'Német evangélikus korál- és kontrapunkt-hagyomány',
      'Olasz barokk concerto-forma és dallamvezetés',
      'Francia udvari szvit- és ritmikai stílus',
    ],
    historicalLegacy:
      'A nyugati polifónia és harmóniai rend megkerülhetetlen alapköve: az 1829-es Mendelssohn-féle Máté-passió-előadástól kezdve Mozarttól és Beethoventől egészen Brahmsig, Bartókig és a 20. századi mesterekig nemzedékek tanulták belőle a fúga, a variáció és a szerkezeti összetartás törvényeit.',
    keyWorks: [
      {
        title: 'Brandenburgi versenyek',
        catalogOrYear: 'BWV 1046 - 1051',
        significance:
          'A kötheni évek hangszeres sokszínűségének és barokk concerto-művészetének csúcsa.',
      },
      {
        title: 'Das wohltemperierte Klavier (I - II.)',
        catalogOrYear: 'BWV 846 - 893',
        significance:
          'Mind a 24 dúr és moll hangnemet bejáró prelúdium- és fúgagyűjtemény, a billentyűs irodalom alapköve.',
      },
      {
        title: 'Máté-passió és h-moll mise',
        catalogOrYear: 'BWV 244 / BWV 232',
        significance:
          'A barokk egyházi vokális-zenekari építészet és drámai kifejezőerő monumentális betetőzései.',
      },
      {
        title: 'Goldberg-variációk és A fúga művészete',
        catalogOrYear: 'BWV 988 / BWV 1080',
        significance:
          'A variációs technika és a kánon-kontrapunktikus gondolkodás legmagasabb szintű összefoglalásai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Johann_Sebastian_Bach',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Johann_Sebastian_Bach',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  beethoven: {
    portrait: {
      fileName: 'beethoven.jpg',
      altText:
        'Ludwig van Beethoven portréja a Missa solemnis kéziratával (Joseph Karl Stieler, 1820)',
      caption: 'Joseph Karl Stieler portréja a Missa solemnis kéziratával (1820)',
      creator: 'Joseph Karl Stieler',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Joseph_Karl_Stieler%27s_Beethoven_mit_dem_Manuskript_der_Missa_solemnis.jpg',
    },
    birthDateAndPlace: '1770. december 17-én megkeresztelve, Bonn',
    deathDateAndPlace: '1827. március 26., Bécs',
    nationalityOrOrigin: 'Német (Bonn / Bécs)',
    majorCenters: ['Bonn', 'Bécs'],
    biographyNarrative:
      'Ludwig van Beethoven a bécsi klasszika és a romantika közötti átmenet legmeghatározóbb alkotója, aki új dimenziókba emelte a szimfónia, a zongoraszonáta és a vonósnégyes műfaját. Bonnban édesapja, Johann van Beethoven, majd Christian Gottlob Neefe oktatta; itt kötött életre szóló szellemi kapcsolatot Helene von Breuning családjával is. Huszonegy éves korában, 1792-ben költözött Bécsbe, ahol Joseph Haydn irányítása alatt tanult zeneszerzést, és Lichnowsky herceg pártfogása mellett az op. 1-es zongoratriókkal (1795) gyorsan hírnevet szerzett.\n\nAz 1795 és 1798 közötti években jelentkeztek hallásvesztésének első tünetei, amelyek személyes krízise ellenére rendkívüli alkotói kitáguláshoz vezettek. Életművét hagyományosan három nagy korszakra osztják: a korai, Haydn és Mozart örökségéhez kapcsolódó évekre (Pathétique, I. szimfónia, Holdfény-szonáta), a hősi középső korszakra (1802 - 1812), amelyben az Eroica, a Fidelio, az V. és a VII. szimfónia született, valamint az elmélyült kései korszakra (1812 - 1827). A modern szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) kiemeli, hogy Beethoven a szonáta belső P-TR-MC-S-EEC rotációja mellett különösen a keretmodulokat (framing modules) forradalmasította: monumentális lassú bevezetései domináns-várakozással nyitják meg a főrészt, valódi kódái pedig az ESC (I:PAC) után a puszta kodettától eltérően új hangnemi kitérőkkel és tematikus összegzéssel zárják le a drámát.\n\nUtolsó évtizedében teljes süketsége közepette olyan előremutató mesterműveket alkotott, mint a Hammerklavier-szonáta, a Diabelli-variációk, a Missa solemnis, a kórusfinálés IX. szimfónia (1824) és a kései vonósnégyesek a Große Fugéval. 1827-ben, 56 éves korában hunyt el Bécsben.',
    biographyTimeline: [
      {
        period: '1770 - 1792',
        place: 'Bonn',
        title: 'Bonni gyermekkori képzés és udvari szolgálat',
        detail:
          '1770. december 17-én keresztelték meg Bonnban; édesapja és Christian Gottlob Neefe nevelte zeneileg, miközben a Breuning család szellemi környezete formálta műveltségét.',
      },
      {
        period: '1792 - 1802',
        place: 'Bécs',
        title: 'Bécsi letelepedés, Haydn-tanulmányok és korai korszak',
        detail:
          'Joseph Haydn tanítványaként és Lichnowsky herceg pártfogoltjaként lépett fel; az op. 1-es triók, a Pathétique, az I. szimfónia és a Holdfény-szonáta mellett ekkor kezdődött fokozatos hallásvesztése.',
      },
      {
        period: '1802 - 1812',
        place: 'Bécs',
        title: 'A hősi középső korszak és a VII. szimfónia megszületése',
        detail:
          'Az Eroica, a Fidelio, az V. szimfónia, a Razumovszkij-kvartettek, az Esz-dúr zongoraverseny és 1811 - 1812-ben a ritmikus energiától izzó VII. (A-dúr) szimfónia (op. 92) átírta a szimfonikus nagyforma határait.',
        highlightsSalonWorkId: 'beethoven-sym7',
      },
      {
        period: '1812 - 1827',
        place: 'Bécs',
        title: 'Kései alkotói korszak: IX. szimfónia és kései vonósnégyesek',
        detail:
          'A Hammerklavier-szonáta, a Diabelli-variációk, a Missa solemnis, a IX. szimfónia (1824) és a kései vonósnégyesek (köztük a Große Fuge) a kontrapunktikus és formai szabadság új korszakát nyitották meg.',
        highlightsSalonWorkId: 'beethoven-sym9',
      },
    ],
    historicalInfluences: [
      'Joseph Haydn motivikus és szimfonikus fejlesztőművészete',
      'Wolfgang Amadeus Mozart klasszikus formai egyensúlya',
      'Christian Gottlob Neefe révén J. S. Bach kontrapunktja',
    ],
    historicalLegacy:
      'Beethoven teremtette meg az autonóm, egész emberiséget megszólító romantikus művész és nagyforma ideálját: a szimfónia, a zongoraszonáta és a vonósnégyes 19. és 20. századi fejlődése Liszttől és Brahmstól Mahlerig és Bartókig közvetlenül az ő szerkezeti és drámai vívmányaira épült.',
    keyWorks: [
      {
        title: 'III. (Esz-dúr) „Eroica” és V. (c-moll) szimfónia',
        catalogOrYear: 'op. 55 (1805) / op. 67 (1808)',
        significance:
          'A szimfonikus műfaj monumentális drámai és motivikus újjászületésének fordulópontjai.',
      },
      {
        title: 'IX. (d-moll) szimfónia',
        catalogOrYear: 'op. 125 (1824)',
        significance:
          'Az első nagy jelentőségű kórusfinálés szimfónia, amely új távlatot adott a romantikus nagyzenekari műfajnak.',
      },
      {
        title: 'Missa solemnis',
        catalogOrYear: 'op. 123 (1824)',
        significance:
          'A kései korszak nagyszabású vokális-zenekari hitvallása, Stieler híres portréjának is témája.',
      },
      {
        title: 'Kései vonósnégyesek és Große Fuge',
        catalogOrYear: 'op. 127 - 135 (1825 - 1826)',
        significance:
          'Kamarazenei formabontás és polifonikus sűrítés, amely mélyen megelőlegezte a 20. századi gondolkodást.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ludwig_van_Beethoven',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Ludwig_van_Beethoven',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  liszt: {
    portrait: {
      fileName: 'liszt.jpg',
      altText: 'Liszt Ferenc dagerrotípia portréja (Herman Biow, 1843)',
      caption: 'Herman Biow dagerrotípiája (1843)',
      creator: 'Herman Biow',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Franz_Liszt_by_Herman_Biow-_1843.png',
    },
    birthDateAndPlace: '1811. október 22., Doborján (Raiding, Magyar Királyság)',
    deathDateAndPlace: '1886. július 31., Bayreuth',
    nationalityOrOrigin: 'Magyar (Magyar Királyság / Európa)',
    majorCenters: ['Bécs', 'Párizs', 'Weimar', 'Róma', 'Budapest'],
    biographyNarrative:
      'Liszt Ferenc a romantika korszakának egyik legsokoldalúbb magyar zeneszerzője, virtuóz zongoraművésze, karmestere és pedagógusa volt, akinek pályája több mint hat évtizeden át ívelt. Doborjánban született, korai bécsi tanulmányait Carl Czerny és Antonio Salieri irányítása alatt végezte, majd az 1830-as és 1840-es évek európai hangversenykörútjain példátlan rajongást, a korabeli „Lisztomániát” váltotta ki. Barátként és önzetlen támogatóként segítette Berlioz, Chopin, Robert és Clara Schumann, valamint Richard Wagner pályáját, és ő honosította meg a zenében az átirat („transzkripció”) és a parafrázis fogalmát.\n\n1848 és 1861 között Weimarban udvari karmesterként (Kapellmeister) visszavonult a turnéélettől, hogy a zeneszerzésnek és az új zene népszerűsítésének szentelje erejét. Ebben az időszakban született a forradalmi egytételes h-moll zongoraszonáta (1852 - 1853) és szimfonikus költeményeinek sora, miközben Wagnerrel együtt az Újnémet Iskola vezéralakjaként a romantikusok esztétikai vitájának középpontjába került. A modern szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) megközelítésében Liszt kettős funkciójú nagyformája a klasszikus normák célszerű, nagyszabású deformációja (deformation): a négytételes szonátaciklus minden dramaturgiai állomását egyetlen, kadenciálisan összetartott P-TR-MC-S-EEC, kidolgozás, repríz (ESC) és kóda rotációra vetíti rá.\n\nÉletének utolsó szakaszát Róma, Weimar és Budapest között megosztott „háromfelé ágazó életben” (vie trifurquée) töltötte: több száz növendéket tanított, megteremtette a mesterkurzus műfaját, és 1875-ben megalapította a budapesti Zeneakadémiát. Kései zongoradarabjai merész harmóniai leegyszerűsítésükkel és tonalitást fellazító kísérleteikkel az impresszionizmust és a 20. századi modernizmust előlegezték meg.',
    biographyTimeline: [
      {
        period: '1811 - 1827',
        place: 'Doborján, Bécs, Párizs',
        title: 'Csodagyermek-évek és Czerny, Salieri tanítványa',
        detail:
          '1811-ben Doborjánban született; Bécsben Carl Czerny zongora- és Antonio Salieri zeneszerzés-növendékeként alapozta meg páratlan technikai és műveltségi horizontját.',
      },
      {
        period: '1830-as - 1840-es évek',
        place: 'Európa hangversenytermei',
        title: 'Koncertturnék, „Lisztománia” és átiratművészet',
        detail:
          'Páratlan európai hangversenykörútjain forradalmasította a szólózongora-est műfaját, miközben átirataival és parafrázisaival népszerűsítette kortársai és elődei műveit.',
      },
      {
        period: '1848 - 1861',
        place: 'Weimar',
        title: 'Weimari karmesterség, szimfonikus költemények és a h-moll szonáta',
        detail:
          'Udvari karmesterként megalkotta a szimfonikus költemény műfaját, az Újnémet Iskola esztétikáját, valamint 1852 - 1853-ban monumentális h-moll zongoraszonátáját (S. 178).',
        highlightsSalonWorkId: 'liszt-sonata-bminor',
      },
      {
        period: '1861 - 1886',
        place: 'Róma, Weimar, Budapest',
        title: 'Vie trifurquée, a Zeneakadémia alapítása és kései kísérletek',
        detail:
          'Három város között ingázva mesterkurzusokon tanította a következő nemzedéket, 1875-ben megalapította a budapesti Zeneakadémiát, kései zongoraműveivel pedig a 20. század felé nyitott kaput; 1886-ban Bayreuthban hunyt el.',
      },
    ],
    historicalInfluences: [
      'Carl Czerny és Beethoven bécsi zongoraiskolája',
      'Niccolò Paganini virtuóz hangszeres ihletése',
      'Francia romantika, Berlioz és Chopin hangszínvilága',
    ],
    historicalLegacy:
      'A modern koncertzongora-játék, a mesterkurzus-pedagógia, a szimfonikus költemény és a tematikus transzformáció megteremtője: a budapesti Zeneakadémia alapításával a magyar zenekultúra intézményes alapjait rakta le, kései harmóniai kísérletei pedig Debussy, Bartók és a 20. századi modernizmus felé mutattak.',
    keyWorks: [
      {
        title: 'Zarándokévek (Années de pèlerinage)',
        catalogOrYear: 'S. 160 - 163',
        significance:
          'Svájci és itáliai tájak, irodalmi és képzőművészeti élmények költői zongoraciklusa.',
      },
      {
        title: 'Transzcendens etűdök',
        catalogOrYear: 'S. 139',
        significance:
          'A 19. századi zongoratechnika és szimfonikus billentyűs hangzás egyik legigényesebb összefoglalása.',
      },
      {
        title: 'Magyar rapszódiák',
        catalogOrYear: 'S. 244',
        significance:
          'A verbunkos hagyomány és a virtuóz romantikus zongora-előadásmód világhírű szintézise.',
      },
      {
        title: 'Les Préludes',
        catalogOrYear: 'S. 97',
        significance:
          'A programzenei szimfonikus költemény és a tematikus transzformáció legismertebb zenekari példája.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Franz_Liszt',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Liszt_Ferenc',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  brahms: {
    portrait: {
      fileName: 'brahms.jpg',
      altText: 'Johannes Brahms portréfotója (C. Brasch, Berlin, 1889)',
      caption: 'C. Brasch berlini fényképe (1889)',
      creator: 'C. Brasch, Berlin',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:JohannesBrahms_(cropped).jpg',
    },
    birthDateAndPlace: '1833. május 7., Hamburg',
    deathDateAndPlace: '1897. április 3., Bécs',
    nationalityOrOrigin: 'Német (Hamburg / Bécs)',
    majorCenters: ['Hamburg', 'Düsseldorf', 'Bécs', 'Mürzzuschlag'],
    biographyNarrative:
      'Johannes Brahms a romantika középső és érett korszakának német zeneszerzője, zongoraművésze és karmestere volt, aki négy szimfóniával, négy versenyművel, a Német requiemmel, gazdag kamarazenei, dal- és népdalfeldolgozás-életművel ötvözte a hagyományos formafegyelmet a kifejező kontrapunkttal és ritmikai elevenséggel. Hamburgban nőtt fel; fiatalkori közép-európai hangversenykörútján Reményi Ede magyar hegedűművész oldalán megismerte Liszt Ferencet Weimarban, valamint Joseph Joachimot, aki 1853-ban Düsseldorfban bemutatta őt Robert és Clara Schumann-nak. Clara Schumann-nal életre szóló művészi és emberi barátság kötötte össze.\n\n1862 - 1863-tól Bécsben telepedett le, ahol a Singakademie és a Gesellschaft der Musikfreunde élén karmesterként is elmélyülten műsorra tűzte a régi zenét (Bach, Händel és a reneszánsz polifónia mestereit). A 19. századi „romantikusok háborújában” az abszolút zene képviselőjeként gyakran konzervatívnak bélyegezték, míg Eduard Hanslick és Hans von Bülow Bach és Beethoven méltó örököseként tisztelte; kölcsönös megbecsülés fűzte Antonín Dvořákhoz és ifj. Johann Strausshoz is.\n\nÉrett bécsi és nyári alkotói éveiben (így 1884 - 1885-ben Mürzzuschlagban a IV. szimfónián dolgozva), majd kései klarinétos kamararemekeiben a formai és harmóniai sűrítés legmagasabb fokát érte el. Az Open Music Theory (Shaffer, Hughes, Moseley, 2014) elemzési kerete jól rávilágít harmóniai mesterségére: a névrokon (azonos alaphangú) dúr-moll kölcsönzés (modal mixture, például ♭VI, iv és a Picardiai terc moduláló zárlat nélküli fény-árnyék váltásai) és a kromatikusan alterált szubdominánsok (a ra-fa-le szerkezetű nápolyi N6 és a le-fi feszültségű bővített szextakkordok) adnak különleges tragikus súlyt szimfóniáinak. A 20. században Arnold Schönberg híres elemzése bizonyította be, hogy Brahms „fejlesztő variálás” technikája valójában mélyen előremutató volt, és közvetlenül hatott Regerre, Zemlinskyre és a modern zenei szerkezetépítésre.',
    biographyTimeline: [
      {
        period: '1833 - 1853',
        place: 'Hamburg és közép-európai turné',
        title: 'Hamburgi ifjúkor és Reményi Ede, Joachim, Schumann találkozások',
        detail:
          'Hamburgban nevelkedett; Reményi Ede magyar hegedűművésszel turnézva találkozott Liszttel és Joseph Joachimmal, aki 1853-ban Düsseldorfban bevezette Robert és Clara Schumann körébe.',
      },
      {
        period: '1862 - 1876',
        place: 'Bécs',
        title: 'Bécsi letelepedés, kórusvezetés és az első szimfonikus csúcsok',
        detail:
          'A bécsi Singakademie és a Gesellschaft der Musikfreunde vezetőjeként régi zenei repertoárt gondozott, megalkotta a Német requiemet (op. 45) és hosszú érlelés után az I. szimfóniát (op. 68).',
      },
      {
        period: '1884 - 1885',
        place: 'Mürzzuschlag és Bécs',
        title: 'A IV. (e-moll) szimfónia és a barokk passacaglia újjászületése',
        detail:
          'Stájerországi nyári alkotóhelyén, Mürzzuschlagban komponálta meg utolsó szimfóniáját (op. 98), amelynek fináléja Bach kantáta-ostinatóját monumentális szimfonikus passacagliává emeli.',
        highlightsSalonWorkId: 'brahms-sym4',
      },
      {
        period: '1891 - 1897',
        place: 'Bécs',
        title: 'Kései klarinétos kamararemekek és összegzés',
        detail:
          'Visszavonulását megszakítva megírta elmélyült kései kamarazenei műveit (köztük a h-moll klarinétötöst, op. 115); 1897. április 3-án hunyt el Bécsben.',
      },
    ],
    historicalInfluences: [
      'J. S. Bach, Händel és a reneszánsz polifónia hagyománya',
      'Beethoven szonáta- és szimfonikus formadramaturgiája',
      'Robert és Clara Schumann romantikus lírája és német népdalhagyomány',
    ],
    historicalLegacy:
      'Bár kortársai gyakran hagyományőrzőként állították szembe az Újnémet Iskolával, Arnold Schönberg felismerése óta a zenetörténet „a haladó Brahms” örökségét ünnepli: fejlesztő variálása, ritmikai összetettsége és motivikus sűrítése alapvetően formálta Reger, Zemlinsky és a 20. századi mesterek formai gondolkodását.',
    keyWorks: [
      {
        title: 'Német requiem (Ein deutsches Requiem)',
        catalogOrYear: 'op. 45',
        significance:
          'Luther bibliafordítására épülő, vigasztaló és személyes hangvételű nagyszabású kórus-zenekari alkotás.',
      },
      {
        title: 'I. (c-moll) szimfónia',
        catalogOrYear: 'op. 68',
        significance:
          'Hosszú évek érlelése után született szimfonikus áttörés, amely méltó választ adott Beethoven örökségére.',
      },
      {
        title: 'D-dúr hegedűverseny',
        catalogOrYear: 'op. 77',
        significance:
          'Joseph Joachim közreműködésével érlelt, szimfonikus igényű és lírai sodrású versenymű.',
      },
      {
        title: 'h-moll klarinétötös',
        catalogOrYear: 'op. 115',
        significance:
          'Az őszi kamarazenei összegzés egyik legintimebb, legfinomabb motivikus szövésű mesterműve.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Johannes_Brahms',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Johannes_Brahms',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  mahler: {
    portrait: {
      fileName: 'mahler.jpg',
      altText: 'Gustav Mahler bécsi portréfotója (Moritz Nähr, 1907)',
      caption: 'Moritz Nähr bécsi portréfotója (1907)',
      creator: 'Moritz Nähr',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Photo_of_Gustav_Mahler_by_Moritz_N%C3%A4hr_01.jpg',
    },
    birthDateAndPlace: '1860. július 7., Kaliště (Csehország)',
    deathDateAndPlace: '1911. május 18., Bécs',
    nationalityOrOrigin: 'Osztrák-cseh (Osztrák-Magyar Monarchia)',
    majorCenters: ['Bécs', 'Budapest', 'Hamburg', 'Maiernigg', 'New York'],
    biographyNarrative:
      'Gustav Mahler osztrák-cseh származású késő romantikus zeneszerző és nemzedékének egyik legnagyobb hatású karmestere volt, akinek életműve hidat képez a 19. századi osztrák-német hagyomány és a korai 20. századi modernizmus között. 1878-ban végzett a Bécsi Konzervatóriumban, majd egyre jelentősebb európai operaházak (köztük a Budapesti Magyar Királyi Operaház és a hamburgi opera) élén szerzett hírnevet. Karmesteri pályája 1897 és 1907 között a Bécsi Udvari Opera (Hofoper) igazgatójaként érte el csúcspontját: a kinevezéshez áttért a katolikus hitre, és bár az antiszemita sajtó rendszeresen támadta, Wagner, Mozart és Csajkovszkij műveinek megreformált előadásaival új mércét állított fel.\n\nZeneszerzői munkássága szinte kizárólag a nyári alkotói visszavonulások hónapjaira korlátozódott; így született Maierniggben 1901 - 1902-ben a tisztán hangszeres V. szimfónia is. Utolsó éveit (1908 - 1911) New Yorkban töltötte a Metropolitan Opera és a New York-i Filharmonikusok élén, miközben súlyos szívbetegségével küzdve alkotta meg a Dal a Földről és a IX. szimfónia partitúráit.\n\nÉletében szimfóniái többnyire megosztották a közönséget (a II. szimfónia sikere és az 1910-es VIII. szimfónia diadalmas bemutatója kivételével), a náci korszakban pedig Európa nagy részén betiltották műveit. 1945 után indult el átfogó újrafelfedezése (1955-ben alakult meg a Nemzetközi Gustav Mahler Társaság), és mára a szimfonikus repertoár egyik legjátszottabb mesterévé vált.',
    biographyTimeline: [
      {
        period: '1860 - 1878',
        place: 'Kaliště és Bécs',
        title: 'Csehországi gyermekkor és a Bécsi Konzervatórium',
        detail:
          'A csehországi Kalištěben született, majd 1878-ban elvégezte a Bécsi Konzervatóriumot, ahol a klasszikus-romantikus szimfonikus hagyományba mélyedt el.',
      },
      {
        period: '1880 - 1897',
        place: 'Európai operaházak, Budapest, Hamburg',
        title: 'Felfelé ívelő operakarmesteri pálya',
        detail:
          'Több közép-európai színház, a budapesti Királyi Operaház és a hamburgi opera vezető karmestereként alakította ki legendásan igényes színházi és zenekari stílusát.',
      },
      {
        period: '1897 - 1907',
        place: 'Bécs és Maiernigg',
        title: 'A Bécsi Udvari Opera évtizede és az V. szimfónia',
        detail:
          'A Hofoper igazgatójaként megújította Bécs operaművészetét, maierniggi nyarain pedig 1901 - 1902-ben megkomponálta az V. (cisz-moll) szimfóniát, benne a híres Adagiettóval.',
        highlightsSalonWorkId: 'mahler-sym5',
      },
      {
        period: '1908 - 1911',
        place: 'New York és Bécs',
        title: 'Amerikai évek, a VIII. szimfónia bemutatója és kései búcsúművek',
        detail:
          'A Metropolitan Opera és a New York-i Filharmonikusok karmestereként dolgozott, 1910-ben diadalt aratott a VIII. szimfóniával, megírta a Dal a Földről és a IX. szimfónia partitúráit; 1911 májusában Bécsben hunyt el.',
      },
    ],
    historicalInfluences: [
      'Beethoven és Bruckner monumentális szimfonikus hagyománya',
      'Wagner zenekari hangszín- és harmóniaújításai',
      'J. S. Bach polifóniája és az osztrák-cseh népzenei, katonazenei világ',
    ],
    historicalLegacy:
      'A 19. századi szimfónia és a 20. századi modernizmus kulcsfontosságú összekötő láncszeme: közvetlenül és mélyen inspirálta a Második Bécsi Iskola mestereit (Schönberg, Berg, Webern), valamint Dmitrij Sosztakovics és Benjamin Britten szimfonikus nyelvezetét is.',
    keyWorks: [
      {
        title: 'II. (c-moll) „Feltámadás” szimfónia',
        catalogOrYear: '1888 - 1894',
        significance:
          'Már életében nagy hatást kiváltó, élet-halál kérdéseket felvető monumentális szimfonikus freskó.',
      },
      {
        title: 'VIII. (Esz-dúr) szimfónia',
        catalogOrYear: '1906 / bemutató: 1910',
        significance:
          'Mahler életének legnagyobb nyilvános bemutatósikere, gigantikus vokális és zenekari apparátussal.',
      },
      {
        title: 'Dal a Földről (Das Lied von der Erde)',
        catalogOrYear: '1908 - 1909',
        significance:
          'Kínai költemények német fordításaira épülő szimfonikus dalciklus, a kései kamarazenei átlátszóság csúcsa.',
      },
      {
        title: 'IX. szimfónia',
        catalogOrYear: '1909 - 1910',
        significance:
          'Utolsó befejezett szimfóniája, amely merész lineáris polifóniájával a 20. század küszöbére lép.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gustav_Mahler',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Gustav_Mahler',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  bartok: {
    portrait: {
      fileName: 'bartok.jpg',
      altText: 'Bartók Béla portréfotója (1927)',
      caption: 'Portréfotó (1927)',
      creator: 'Ismeretlen fényképész',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Bart%C3%B3k_B%C3%A9la_1927.jpg',
      objectPosition: '42% 16%',
    },
    birthDateAndPlace: '1881. március 25., Nagyszentmiklós (Magyar Királyság)',
    deathDateAndPlace: '1945. szeptember 26., New York',
    nationalityOrOrigin: 'Magyar',
    majorCenters: ['Nagyszentmiklós', 'Pozsony', 'Budapest', 'Bázel (bemutatók)', 'New York'],
    biographyNarrative:
      'Bartók Béla magyar zeneszerző, zongoraművész és népzenekutató volt, akit Liszt Ferenc mellett a magyar zenetörténet legnagyobb alakjaként és a 20. század egyik legjelentősebb zeneszerzőjeként tartanak számon. 1899 és 1903 között a budapesti Királyi Zeneakadémián Thomán Istvánnál zongorát, Hans Koesslernél zeneszerzést tanult, majd 1907-től ugyanott zongoratanárként oktatott.\n\nKodály Zoltánnal együtt végzett módszeres gyűjtő- és elemzőmunkájával az összehasonlító zenetudomány (etnomuzikológia) egyik megalapítója lett: a magyar, román, szlovák és más közép- és kelet-európai parasztzenei hagyományok feltárásából egészen egyéni modernista nyelvet teremtett. Schönberg tizenkétfokú rendszerétől eltérő, önálló úton egyesítette a tonalitást, a modális és szokatlan hangsorokat, a népzenei ritmikát és a klasszikus nagyformai építészetet.\n\nEurópai pályájának érett csúcspontján, az 1930-as években születtek legösszetettebb kamarazenei és zenekari művei, köztük Paul Sacher bázeli megrendelésére 1936-ban a Zene húros hangszerekre, ütőhangszerekre és celestára (Sz. 106). A fasizmus térnyerése elől 1940-ben az Egyesült Államokba emigrált, ahol nehéz életkörülményei és betegsége ellenére megalkotta a Concertót (Sz. 116); 1945. szeptember 26-án hunyt el New Yorkban.',
    biographyTimeline: [
      {
        period: '1881 - 1903',
        place: 'Nagyszentmiklós és Budapest',
        title: 'Tanulmányok a budapesti Zeneakadémián',
        detail:
          'Nagyszentmiklóson született; 1899 és 1903 között Thomán István zongora- és Hans Koessler zeneszerzés-növendékeként végzett a budapesti Királyi Zeneakadémián.',
      },
      {
        period: '1905 - 1920-as évek',
        place: 'Budapest és a Kárpát-medence',
        title: 'Népzenegyűjtés Kodállyal és az etnomuzikológia megteremtése',
        detail:
          '1907-től a Zeneakadémia zongoratanáraként dolgozott, miközben Kodály Zoltánnal együtt magyar, román, szlovák és más parasztzenei kincseket rögzített és elemzett tudományos rendszerességgel.',
      },
      {
        period: '1930-as évek (1936)',
        place: 'Budapest és Bázel',
        title: 'Érett európai csúcsidőszak: Zene húros hangszerekre, ütőhangszerekre és celestára',
        detail:
          'Paul Sacher és a Baseli Kamarazenekar felkérésére 1936-ban megkomponálta a Sz. 106-os mesterművet, a polifónia, a tükörszimmetrikus hídforma és az éjszaka zenéje páratlan szintézisét.',
        highlightsSalonWorkId: 'bartok-sz106',
      },
      {
        period: '1940 - 1945',
        place: 'Egyesült Államok (New York)',
        title: 'Emigráció a fasizmus elől és a kései amerikai remekművek',
        detail:
          '1940-ben elhagyta Európát; New York-i éveiben született a Concerto zenekarra (Sz. 116), mielőtt 1945 szeptemberében elhunyt.',
      },
    ],
    historicalInfluences: [
      'Magyar, román, szlovák és kelet-európai parasztzenei hagyomány',
      'J. S. Bach kontrapunktja és Beethoven vonósnégyes-dramaturgiája',
      'Liszt Ferenc kései harmóniai és modális újításai',
    ],
    historicalLegacy:
      'A 20. századi modernizmus egyik legönállóbb szintézisalkotója: megmutatta, hogy a parasztzene ősi modális és ritmikai törvényei és az európai klasszikus-barokk szerkezetépítés organikus egységbe olvaszthatók, maradandó nyomot hagyva mind a modern zeneszerzésben, mind az etnomuzikológia tudományában.',
    keyWorks: [
      {
        title: 'A kékszakállú herceg vára',
        catalogOrYear: 'Sz. 48',
        significance:
          'Egyetlen operája, a magyar nyelv lejtését és szimbolista pszichológiai drámát ötvöző színpadi remekmű.',
      },
      {
        title: 'A csodálatos mandarin',
        catalogOrYear: 'Sz. 73',
        significance:
          'Expresszionista erejű, radikális ritmikai és zenekari energiával izzó pantomim.',
      },
      {
        title: 'Hat vonósnégyes',
        catalogOrYear: '1908 - 1939',
        significance:
          'Beethoven óta a vonósnégyes-irodalom legfontosabb, az egész alkotói ívet átfogó ciklusa.',
      },
      {
        title: 'Concerto zenekarra',
        catalogOrYear: 'Sz. 116 (1943)',
        significance:
          'Az amerikai emigráció nagyzenekari összegzése, a modern szimfonikus repertoár egyik legnépszerűbb alkotása.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/B%C3%A9la_Bart%C3%B3k',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Bart%C3%B3k_B%C3%A9la_(zeneszerz%C5%91)',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  corelli: {
    portrait: {
      fileName: 'corelli.jpg',
      altText: 'Arcangelo Corelli portréja (Hugh Howard, 1697)',
      caption: 'Hugh Howard festménye (1697)',
      creator: 'Hugh Howard',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Arcangelo_Corelli,_portrait_by_Hugh_Howard_(1697).jpg',
    },
    birthDateAndPlace: '1653. február 17., Fusignano (Pápai Állam)',
    deathDateAndPlace: '1713. január 8., Róma',
    nationalityOrOrigin: 'Olasz (Romagna / Róma)',
    majorCenters: ['Bologna', 'Róma'],
    biographyNarrative:
      'Arcangelo Corelli a barokk hegedűjáték és az olasz hangszeres kamarazene klasszikus törvényhozója volt. Bolognai tanulóévei után az 1670-es évek közepén telepedett le Rómában, ahol Krisztina volt svéd királynő, Benedetto Pamphili bíboros, majd Pietro Ottoboni bíboros palotájának zenei vezetőjeként az európai koncertélet egyik legtekintélyesebb egyéniségévé vált.\n\nÉletműve rendkívül koncentrált, mindössze hat nyomtatott opuszszámból áll (op. 1-4 triószonáták, op. 5 hegedű-continuo szonáták, op. 6 tizenkét concerto grosso), mégis egész nemzedékek tanulták belőle a modern dúr-moll tonalitás egyensúlyát, a dallamos hegedű-kettősfogásokat és a zenekari fegyelmet. Rómában a Pantheonban helyezték örök nyugalomra, közvetlenül Raffaello sírja mellett.',
    biographyTimeline: [
      {
        period: '1653 - 1675',
        place: 'Fusignano és Bologna',
        title: 'Hegedűtanulmányok a bolognai iskolában',
        detail:
          'A bolognai Accademia Filarmonica körében sajátította el az itáliai vonóstechnika és a templomi szonáta (sonata da chiesa) mesterségét.',
      },
      {
        period: '1675 - 1689',
        place: 'Róma',
        title: 'Római felemelkedés és az első triószonáták',
        detail:
          'Krisztina svéd királynő és Pamphili bíboros zenekarának vezetőjeként kiadta az op. 1-3 triószonátákat, amelyek Európa-szerte mintává váltak.',
      },
      {
        period: '1690 - 1708',
        place: 'Róma (Palazzo della Cancelleria)',
        title: 'Ottoboni bíboros szolgálatában és az op. 5 szonáták',
        detail:
          'Pietro Ottoboni bíboros udvarában szervezte a híres római hétfői hangversenyeket és a karácsonyi zenekari előadásokat; 1700-ban jelent meg az op. 5 hegedűszonáta-sorozat.',
      },
      {
        period: '1713 - 1714',
        place: 'Róma és Amszterdam',
        title: 'A Pantheon-síremlék és a posztumusz op. 6 concerto grosso kötet',
        detail:
          '1713 januárjában hunyt el; fő zenekari műve, az op. 6 tizenkét concerto grosso (köztük a 8. g-moll Karácsonyi concerto) 1714-ben jelent meg Amszterdamban.',
        highlightsSalonWorkId: 'corelli-op6-8',
      },
    ],
    historicalInfluences: [
      'Bolognai hegedű- és szonátaiskola',
      'Római templomi polifónia és operai énekstílus',
      'Korai olasz triószonáta és basso continuo gyakorlat',
    ],
    historicalLegacy:
      "Corelli művei adták meg a barokk tonalitás, a triószonáta és a concerto grosso kristálytiszta klasszikus arányait: közvetlenül hatott Vivaldira, Händelre, J. S. Bachra és az egész 18. századi hegedűiskolára. Angol recepciója is rendkívüli volt: John Walsh és Joseph Hare londoni kiadók már 1725 körül furulyaátiratban is kiadták az op. 6-os sorozatot (XII Concertos Transpos'd for Flutes), bevive a Karácsonyi Pastorale zenéjét az angol otthonokba (Oliver Smith, 2016).",
    keyWorks: [
      {
        title: 'Tizenkét hegedűszonáta (köztük a „La Folia”)',
        catalogOrYear: 'Op. 5 (1700)',
        significance:
          'A barokk szólóhegedű-irodalom legfontosabb pedagógiai és előadóművészi alapkönyve.',
      },
      {
        title: 'Tizenkét concerto grosso',
        catalogOrYear: 'Op. 6 (1714)',
        significance:
          'A római concerto grosso műfajának betetőzése, benne a 8. g-moll Karácsonyi concertóval.',
      },
      {
        title: 'Templomi és kamara-triószonáták',
        catalogOrYear: 'Op. 1 - Op. 4 (1681 - 1694)',
        significance:
          'Az európai kamarazene két évszázadra meghatározó, négytételes modellje.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Arcangelo_Corelli',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Arcangelo_Corelli',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  vivaldi: {
    portrait: {
      fileName: 'vivaldi.jpg',
      altText: 'Antonio Vivaldi feltételezett portréja (François Morellon la Cave / bolognai portré)',
      caption: 'Történeti portréfestmény (Bologna, Museo internazionale e biblioteca della musica)',
      creator: 'Ismeretlen 18. századi mester (bolognai portré)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Vivaldi.jpg',
    },
    birthDateAndPlace: '1678. március 4., Velence',
    deathDateAndPlace: '1741. július 28., Bécs',
    nationalityOrOrigin: 'Olasz (Velencei Köztársaság)',
    majorCenters: ['Velence', 'Mantova', 'Róma', 'Bécs'],
    biographyNarrative:
      'Antonio Lucio Vivaldi, a „Vörös Pap” (Il Prete Rosso) a késő barokk olasz versenymű legnagyobb megújítója és Velence hangzásvilágának világhírű mestere volt. Édesapjától, a Szent Márk-bazilika hegedűsétől tanulta a hangszerjáték alapjait, majd 1703-ban pappá szentelték, ugyanebben az évben pedig a velencei Ospedale della Pietà leányárvaház hegedűtanára és később zenekarvezetője lett.\n\nTöbb mint ötszáz versenyművet, negyvennél több operát és hatalmas egyházzenei életművet alkotott. Az 1711-es L\'estro armonico és az 1725-ös op. 8 (A négy évszak) gyűjteményei forradalmasították a háromtételes szólóversenyművet és a ritornell-formát, amelyeket maga J. S. Bach is orgonára és csembalóra írt át Weimarban. Plasztikus karakterfestésének egyik alapja az Open Music Theory (Shaffer, Hughes, Moseley, 2014) által rendszerezett metrum-kontraszt: a kettéosztott lüktetésű egyszerű (simple) 4/4-es és 3/4-es vihar- és ritornelltételeket élesen állítja szembe a pontozott negyedre épülő, háromfelé osztott összetett (compound) 12/8-os pásztortánccal. Élete végén Bécsbe utazott új mecénás reményében, ám 1741 nyarán elszegényedve hunyt el; életművét a 20. század fedezte fel újra teljes pompájában.',
    biographyTimeline: [
      {
        period: '1678 - 1703',
        place: 'Velence',
        title: 'Hegedűs neveltetés és pappá szentelés',
        detail:
          'Giovanni Battista Vivaldi hegedűs fiaként nőtt fel Velencében; 1703-ban pappá szentelték, és megkezdte oktatói munkáját az Ospedale della Pietà intézetben.',
      },
      {
        period: '1711 - 1717',
        place: 'Velence és Amszterdam',
        title: 'A L\'estro armonico és az európai hírnév',
        detail:
          'Az op. 3 hegedűverseny-kötet meghódította Európát, és döntő hatást gyakorolt J. S. Bach weimari versenymű-stílusára.',
      },
      {
        period: '1718 - 1725',
        place: 'Mantova, Róma és Amszterdam',
        title: 'Udvari karmesterség és A négy évszak kiadása',
        detail:
          'Mantovai udvari szolgálata és operabemutatói után 1725-ben Amszterdamban jelent meg az op. 8-as gyűjtemény, élén A négy évszak négy szonettes hegedűversenyével.',
        highlightsSalonWorkId: 'vivaldi-four-seasons',
      },
      {
        period: '1726 - 1741',
        place: 'Velence és Bécs',
        title: 'Késői operák, utazások és bécsi végjáték',
        detail:
          'Egész Itáliában és Közép-Európában mutatta be műveit, végül 1741-ben Bécsben hunyt el.',
      },
    ],
    historicalInfluences: [
      'Arcangelo Corelli és a bolognai-velencei hegedűiskola',
      'Velencei barokk opera és színházi hangszínfestészet',
      'Ospedale della Pietà virtuóz vonós- és fúvós együttese',
    ],
    historicalLegacy:
      'Vivaldi teremtette meg a modern háromtételes szólóversenymű (gyors-lassú-gyors) és a ritornell-forma klasszikus modelljét, valamint a hangszeres programzene egyik legmaradandóbb mintaképét.',
    keyWorks: [
      {
        title: 'L\'estro armonico (12 versenymű)',
        catalogOrYear: 'Op. 3 (1711)',
        significance:
          'A barokk szólóversenymű forradalmi gyűjteménye, amelyből J. S. Bach több darabot billentyűs átiratban dolgozott fel.',
      },
      {
        title: 'D-dúr Gloria',
        catalogOrYear: 'RV 589',
        significance:
          'A barokk egyházzene egyik legfényesebb, legnépszerűbb kórus-zenekari remekműve.',
      },
      {
        title: 'Stabat Mater',
        catalogOrYear: 'RV 621',
        significance:
          'Elmélyült, fájdalmas szépségű alt szólókantáta, amely Vivaldi komor, lírai arcát mutatja meg.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Antonio_Vivaldi',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Antonio_Vivaldi',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  haydn: {
    portrait: {
      fileName: 'haydn.jpg',
      altText: 'Joseph Haydn portréja (Thomas Hardy, 1791)',
      caption: 'Thomas Hardy londoni portréfestménye (1791)',
      creator: 'Thomas Hardy',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Joseph_Haydn.jpg',
    },
    birthDateAndPlace: '1732. március 31., Rohrau (Alsó-Ausztria)',
    deathDateAndPlace: '1809. május 31., Bécs',
    nationalityOrOrigin: 'Osztrák (Habsburg Birodalom / Magyar Királyság udvari szolgálata)',
    majorCenters: ['Bécs', 'Kismarton (Eisenstadt)', 'Eszterháza (Fertőd)', 'London'],
    biographyNarrative:
      'Franz Joseph Haydn a bécsi klasszika egyik legfőbb megteremtője, akit méltán nevez az utókor a szimfónia és a vonósnégyes atyjának. Gyermekkorában a bécsi Szent István-székesegyház kórusfiújaként nevelkedett, majd csaknem három évtizeden át (1761 - 1790) az Esterházy hercegi család karmestereként dolgozott Kismartonban és a fertődi Eszterháza kastélyban, ahol saját zenekara élén - híres szavai szerint a világtól elzárva - „kénytelen volt eredetivé válni”.\n\nMiután 1790-ben független művésszé vált, két diadalmas londoni utazása során (1791 - 1792 és 1794 - 1795) megalkotta tizenkét londoni szimfóniáját, köztük a 94., G-dúr „Üstdob-szimfóniát”. A modern szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) szerint Haydn szimfonikus eredetisége abban rejlik, hogy művei élő párbeszédben állnak a klasszikus szonátanormákkal (defaults) és tudatos eltérésekkel (deformations): az expozíció ismétlőjelén kívül álló lassú bevezetései (framing modules), a mediális cezúra (MC) retorikai szünetei, az EEC és ESC kadenciális pillérei, valamint a főtémából (P) kibontott monotematikus melléktémái (S) teremtették meg a bécsi klasszikus nagyforma rugalmasságát. Utolsó bécsi éveiben Händel ihletésére megírta A teremtés és Az évszakok oratóriumokat; barátsága Mozarttal és tanítványa, a fiatal Beethoven iránti hatása az egész 19. századi szimfonikus zenét meghatározta.',
    biographyTimeline: [
      {
        period: '1732 - 1760',
        place: 'Rohrau és Bécs',
        title: 'Kórusfiú évek és szabadúszó bécsi kezdetek',
        detail:
          'A bécsi Szent István-dóm énekkarából indulva, Nicola Porpora kísérőjeként és önképzéssel sajátította el a klasszikus kontrapunkt és formálás alapjait.',
      },
      {
        period: '1761 - 1790',
        place: 'Kismarton és Eszterháza (Fertőd)',
        title: 'Három évtized az Esterházy udvarban',
        detail:
          'Az Esterházy hercegek karmestereként több mint nyolcvan szimfóniát, vonósnégyes-sorozatokat és operákat írt, megteremtve a klasszikus zenekari nyelvet.',
      },
      {
        period: '1791 - 1795',
        place: 'London',
        title: 'A tizenkét londoni szimfónia diadala',
        detail:
          'Johann Peter Salomon meghívására két londoni évadban mutatta be érett szimfóniáit, köztük a 94. „Üstdob-szimfóniát” (Hob. I:94) hatalmas közönségsikerrel.',
        highlightsSalonWorkId: 'haydn-sym94',
      },
      {
        period: '1796 - 1809',
        place: 'Bécs',
        title: 'A nagy késői oratóriumok és a bécsi klasszika megkoronázása',
        detail:
          'A teremtés (1798), Az évszakok (1801), a kései misék és vonósnégyesek születése után 1809-ben, Bécs napóleoni ostroma idején hunyt el.',
      },
    ],
    historicalInfluences: [
      'C. P. E. Bach érzelmes (Empfindsamer) billentyűs stílusa',
      'Barokk kontrapunkt (Fux, Händel) és olasz opera buffa',
      'Közép-európai és magyar-osztrák népzenei ritmikai fordulatok',
    ],
    historicalLegacy:
      "Haydn 104 számozott szimfóniájával és 68 vonósnégyesével megalkotta a motivikus kidolgozás, a szonátaforma és a szimfonikus humor nyelvezetét, amelyből Mozart, Beethoven és később Arnold Schönberg is közvetlenül építkezett. A modern recepciótörténet (Simon P. Keefe és Jacob Friedman, 2025) cáfolja Haydn 19. századi feledésbe merülésének mítoszát, folyamatos „megújulások” (renewals) soraként írva le utóéletét Mozartéval párhuzamosan; Vincent d'Indy pedig már 1909-ben szembeszállt a leegyszerűsítő „Papa Haydn” klisével, a londoni szimfóniák merész szerkezeti átalakulását és szellemes megszakításait méltatva (Bryan Proksch, 2009).",
    keyWorks: [
      {
        title: '104. (D-dúr) „Londoni” szimfónia',
        catalogOrYear: 'Hob. I:104 (1795)',
        significance:
          'Haydn utolsó szimfóniája, a klasszikus négytételes szimfonikus forma összegzése.',
      },
      {
        title: 'A teremtés (Die Schöpfung)',
        catalogOrYear: 'Hob. XXI:2 (1798)',
        significance:
          'A felvilágosodás és a klasszikus kórus-zenekari oratórium csúcsműve a híres Káosz-bevezetéssel.',
      },
      {
        title: '„Császár” (C-dúr) vonósnégyes',
        catalogOrYear: 'Op. 76 Nr. 3 (1797)',
        significance:
          'A négy hangszer egyenrangú kamarazenei párbeszédének mintaképe.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Joseph_Haydn',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Joseph_Haydn',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  puccini: {
    portrait: {
      fileName: 'puccini.jpg',
      altText: 'Giacomo Puccini archív portréfotója (Library of Congress)',
      caption: 'Archív portréfotó (Library of Congress)',
      creator: 'Library of Congress (archív felvétel)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Giacomo_Puccini_LCCN2005685154_(1)_cropped.jpg',
    },
    birthDateAndPlace: '1858. december 22., Lucca (Toszkána)',
    deathDateAndPlace: '1924. november 29., Brüsszel',
    nationalityOrOrigin: 'Olasz (Toszkána)',
    majorCenters: ['Lucca', 'Milánó', 'Torre del Lago', 'Róma'],
    biographyNarrative:
      'Giacomo Puccini az olasz operatörténet utolsó nagy klasszikusa, aki Giuseppe Verdi örökségét a századforduló verista színpadi realizmusával, wagneri motívumszövéssel és kifinomult impresszionista hangszerelési színekkel olvasztotta egybe. Öt nemzedéken át működő luccai templomi zenészcsaládból származott, majd a Milánói Konzervatóriumban Amilcare Ponchielli tanítványaként bontakozott ki.\n\nA Manon Lescaut (1893) áttörése után a toszkánai Torre del Lagóban komponálta világszerte játszott remekműveit: a Bohémélet (1896), a Tosca (1900) és a Pillangókisasszony (1904) az operaházak állandó alappillérei lettek. Harmóniai drámateremtésében kiemelt szerepet kapnak az Open Music Theory (Shaffer, Hughes, Moseley, 2014) által tárgyalt kromatikus eszközök: a névrokon (azonos alaphangú) dúr-moll kölcsönzések (modal mixture, kadenciális moduláció nélküli hirtelen árnyalatváltásokkal) és a kromatikusan alterált szubdominánsok (nápolyi és bővített szextakkordok) a tonális kötődés megőrzése mellett közvetlenül színpadi lélektanná feszítik a dallamot. Késői éveiben a Nyugat lánya, a Triptichon és a befejezetlenül maradt Turandot már a 20. századi harmóniai és zenekari hangszínvilág felé nyitottak utat.',
    biographyTimeline: [
      {
        period: '1858 - 1883',
        place: 'Lucca és Milánó',
        title: 'Zenészcsaládi gyökerek és a Milánói Konzervatórium',
        detail:
          'Luccai orgonista-dinasztia sarjaként, Verdi Aidájának hatására döntött az operaszínpad mellett; Milánóban Ponchiellinél tanult.',
      },
      {
        period: '1893 - 1896',
        place: 'Torino és Torre del Lago',
        title: 'Manon Lescaut és a Bohémélet világsikere',
        detail:
          'A Manon Lescaut meghozta az anyagi függetlenséget, a Bohémélet (1896) pedig az olasz lírai opera új korszakát nyitotta meg.',
      },
      {
        period: '1896 - 1900',
        place: 'Torre del Lago és Róma',
        title: 'A Tosca megszületése és római ősbemutatója',
        detail:
          'Victorien Sardou drámájából, Giacosa és Illica librettójára megírta a Toscát (1900), amelyben a verista színházi feszültség és Cavaradossi „E lucevan le stelle” áriája új drámai csúcsot ért el.',
        highlightsSalonWorkId: 'puccini-tosca',
      },
      {
        period: '1904 - 1924',
        place: 'Milánó, Viareggio és Brüsszel',
        title: 'Pillangókisasszony, Triptichon és a Turandot',
        detail:
          'A Pillangókisasszony, a Triptichon és a félbemaradt Turandot a késő romantikus opera zenekari és harmóniai csúcspontjai; 1924-ben Brüsszelben hunyt el.',
      },
    ],
    historicalInfluences: [
      'Giuseppe Verdi olasz operadramaturgiája és bel canto öröksége',
      'Richard Wagner vezérmotívum-technikája és szimfonikus operazenekara',
      'Olasz verizmus és francia (Debussy, Massenet) hangszínvilág',
    ],
    historicalLegacy:
      'Puccini páratlan színpadi időzítése, lélektani pontosságú dallamvezetése és filmszerű zenekari hangfestészete nemcsak a modern operaszínpadot, hanem a 20. századi filmzene dramaturgiáját is mélyen formálta.',
    keyWorks: [
      {
        title: 'Bohémélet (La bohème)',
        catalogOrYear: '1896',
        significance:
          'A párizsi művészfiatalok életét megörökítő, bensőséges lírai operaremek.',
      },
      {
        title: 'Pillangókisasszony (Madama Butterfly)',
        catalogOrYear: '1904',
        significance:
          'Keleti pentaton színeket és mély lélektani tragédiát egyesítő operája.',
      },
      {
        title: 'Turandot',
        catalogOrYear: '1926 (posztumusz)',
        significance:
          'Utolsó, monumentális meseoperája, amelynek „Nessun dorma” áriája világszerte ismert.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Giacomo_Puccini',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Giacomo_Puccini',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  dubrovay: {
    portrait: {
      fileName: 'dubrovay.jpg',
      altText:
        'Dubrovay László festményszerű portréja zongora és kéziratos kották mellett',
      caption: 'Festményszerű portré zongora és kéziratos kották mellett',
      creator: 'Családi kurátori portré',
      license: 'Zenei Szalon',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1943. március 23., Budapest',
    deathDateAndPlace: undefined,
    nationalityOrOrigin: 'Magyar',
    majorCenters: ['Budapest', 'Köln'],
    biographyNarrative:
      'Dubrovay László Kossuth- és Erkel Ferenc-díjas magyar zeneszerző, a Nemzet Művésze és a Magyar Művészeti Akadémia tagja a kortárs magyar zeneszerzés egyik legeredetibb, legnagyobb műfaji ívet bejáró alkotója. A budapesti Liszt Ferenc Zeneművészeti Főiskolán Szabó Ferencnél szerzett zeneszerzői diplomát (1966), majd 1972 és 1974 között ösztöndíjjal Kölnben Karlheinz Stockhausen tanítványa volt, és a WDR elektronikus zenei stúdiójában végzett akusztikai kutatásokat.\n\nHazatérése után a budapesti Zeneakadémia zeneelmélet-tanáraként nemzedékeket nevelt, miközben kialakította jellegzetes, a természetes felhangsor akusztikai törvényeire és élő hangszeres virtuozitásra épülő saját zenei nyelvét. Életműve a szóló- és elektronikus daraboktól a szimfóniákig, versenyművekig, operákig (A képfaragó, Faust, az elkárhozott) és a Liszt-hagyományból táplálkozó virtuóz zongoraparafrázisokig ível.',
    biographyTimeline: [
      {
        period: '1943 - 1966',
        place: 'Budapest',
        title: 'Zeneakadémiai tanulmányok Szabó Ferenc osztályában',
        detail:
          'Budapesten született; a Bartók Konzervatórium után a Liszt Ferenc Zeneművészeti Főiskolán szerzett zeneszerzői oklevelet.',
      },
      {
        period: '1972 - 1974',
        place: 'Köln',
        title: 'Tanulmányok Karlheinz Stockhausennél és elektronikus kutatások',
        detail:
          'A kölni WDR elektronikus zenei stúdiójában végzett munkája döntően formálta akusztikai és felhangalapú zenei gondolkodását.',
      },
      {
        period: '1976 - 2010-es évek',
        place: 'Budapest (Zeneakadémia)',
        title: 'Oktatói pálya, versenyművek és a Hommage à Fellini; Parafrázis',
        detail:
          'A Zeneakadémia tanáraként és a magyar kortárs koncertélet meghatározó szerzőjeként számos hangszeres és zongoraművet alkotott, köztük a Balázs János által előadott Hommage à Fellini és Parafrázis ciklust.',
        highlightsSalonWorkId: 'dubrovay-fellini',
      },
      {
        period: '2013 - jelenleg',
        place: 'Budapest',
        title: 'Kossuth-díj, a Nemzet Művésze és az MMA zenei közélete',
        detail:
          'Munkásságát Erkel-díjjal, Bartók-Pásztory-díjjal, Kossuth-díjjal (2013) és a Nemzet Művésze címmel ismerték el; művei rendszeresen szerepelnek a hazai és nemzetközi koncerttermekben.',
      },
    ],
    historicalInfluences: [
      'Bartók Béla és a budapesti Zeneakadémia zeneszerzőiskolája',
      'Liszt Ferenc és a magyar virtuóz zongoraparafrázis-hagyomány',
      'Karlheinz Stockhausen és a kölni akusztikai-elektronikus műhely',
    ],
    historicalLegacy:
      'Solymosi Tari Emőke (2015) találó portréja szerint Dubrovay László igazi „hagyományőrző újító” („un novateur traditionaliste”): érett életművében bebizonyította, hogy a klasszikus és magyar szerkezeti fegyelem, a hagyományos műfajok és a 20. századi akusztikai felhangkutatás termékenyen egyesíthető a kortárs magyar koncertteremben.',
    keyWorks: [
      {
        title: 'Matuzsálem (szimfonikus és elektronikus ciklusok / A2-es hangversenyművek)',
        catalogOrYear: '1970-es - 1980-as évek',
        significance:
          'Az akusztikai felhangrendszer és a hangszeres hangszínkísérletek úttörő magyar sorozata.',
      },
      {
        title: 'Faust, az elkárhozott (opera / balett)',
        catalogOrYear: '1990-es évek',
        significance:
          'Nagyszabású színpadi összegzés drámai zenekari erővel és karakteres dallamívekkel.',
      },
      {
        title: 'Versenyművek (zongora-, trombita-, hegedű- és ütőhangszeres koncertek)',
        catalogOrYear: '1980-as - 2010-es évek',
        significance:
          'A kortárs magyar versenymű-irodalom virtuóz és közönségbarát alappillérei.',
      },
    ],
    wikipediaUrl: 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Dubrovay_L%C3%A1szl%C3%B3',
    wikipediaAttribution:
      'Életrajzi adatok forrása: magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  stravinsky: {
    portrait: {
      fileName: 'stravinsky.jpg',
      altText:
        'Igor Stravinsky archív portréfotója (George Grantham Bain Collection / Library of Congress)',
      caption: 'Archív portréfotó (Bain Collection / Library of Congress)',
      creator: 'George Grantham Bain Collection / Library of Congress',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Igor_Stravinsky_LOC_32392u.jpg',
    },
    birthDateAndPlace: '1882. június 17., Oranienbaum (ma Lomonoszov, Oroszország)',
    deathDateAndPlace: '1971. április 6., New York (nyughelye: Velence)',
    nationalityOrOrigin: 'Orosz / francia / amerikai',
    majorCenters: ['Szentpétervár', 'Párizs', 'Clarens (Svájc)', 'Los Angeles', 'New York'],
    biographyNarrative:
      'Igor Fjodorovics Sztravinszkij a 20. századi zenetörténet egyik legmeghatározóbb és legváltozékonyabb zeneszerzője, karmestere és zongoraművésze volt. Szentpéterváron operaénekes édesapja mellett nőtt fel, jogot tanult, majd Nyikolaj Rimszkij-Korszakov magántanítványaként sajátította el a színgazdag orosz hangszerelés mesterségét. Nemzetközi áttörését Szergej Gyagilev Orosz Balettje (Ballets Russes) számára írt három legendás párizsi balettje hozta el: A tűzmadár (1910), a Petruska (1911) és az 1913-as Tavaszi áldozat, amely az Open Music Theory (Shaffer, Hughes, Moseley, 2014) pulzusréteg-modellje szerint a gyors osztásréteget (nyolcadok és tizenhatodok) változatlan élességgel tartva törte szét a hagyományos páros, hármas és négyes csoportosítási réteget aszimmetrikus ütemváltásokkal és ütemvonalon átkötött (tie) hangsúlyokkal.\n\nAz első világháború és az orosz forradalom után Svájcban, majd Franciaországban telepedett le, és a húszas évektől radikális stílusváltással a neoklasszicizmus vezető alakjává vált (Pulcinella, Oedipus Rex, Zsoltárszimfónia). 1939-ben az Egyesült Államokba költözött, ahol életének utolsó két évtizedében még egyszer teljesen megújította zenei nyelvét, sajátos egyéni úton fordulva a szeriális technika felé. Saját műveinek fáradhatatlan karmestereként hatalmas, felbecsülhetetlen értékű lemezörökséget hagyott hátra.',
    biographyTimeline: [
      {
        period: '1882 - 1908',
        place: 'Szentpétervár',
        title: 'Orosz gyökerek és Rimszkij-Korszakov műhelye',
        detail:
          'A Mariinszkij Színház vezető basszistájának fiaként nőtt fel; Rimszkij-Korszakov növendékeként tanulta meg az orosz hangszerelést és az oktatonikus harmóniavilágot.',
      },
      {
        period: '1910 - 1913',
        place: 'Párizs és Clarens',
        title: 'Orosz Balett-trilógia és a Tavaszi áldozat ősbemutatója',
        detail:
          'A tűzmadár és a Petruska után 1913. május 29-én Párizsban bemutatták a Tavaszi áldozatot (Le Sacre du printemps), amely forradalmasította a 20. századi ritmust és zenekari hangzást.',
        highlightsSalonWorkId: 'stravinsky-sacre',
      },
      {
        period: '1920 - 1939',
        place: 'Párizs és Franciaország',
        title: 'Neoklasszicista korszak és európai hangversenyturnék',
        detail:
          'A Pulcinellától a Zsoltárszimfóniáig új dialógust nyitott a barokk és klasszikus formákkal, miközben karmesterként és zongoristaként járta a világot.',
      },
      {
        period: '1939 - 1971',
        place: 'Los Angeles és New York',
        title: 'Amerikai évek, szeriális kései korszak és szerzői lemezfelvételek',
        detail:
          'A The Rake’s Progress operája után kései szeriális alkotásokat írt, és a Columbia Symphony Orchestra élén (köztük 1960-ban a Tavaszi áldozatot is) lemezre vezényelte főműveit; 1971-ben New Yorkban hunyt el, sírja a velencei San Michele szigeten található.',
      },
    ],
    historicalInfluences: [
      'Nyikolaj Rimszkij-Korszakov és az orosz hangszerelő iskola',
      'Orosz és litván népzenei dallam- és ritmusörökség',
      'Claude Debussy hangszínvilága és a barokk-klasszikus formahagyomány',
    ],
    historicalLegacy:
      'A Tavaszi áldozat ritmikai, metrikus és hangszerelési forradalma nélkül elképzelhetetlen a 20. századi szimfonikus zene, a modern táncművészet és a modern filmzene sem: Bartóktól Messiaenig és Boulezig egész nemzedékek építettek az ő blokkszerű formálására és poliritmikájára. A modern tánc- és recepciótörténeti kutatások (Hanna Järvinen, 2013; Lucy Weir, 2013) azt is bizonyították, hogy az 1913-as párizsi bemutató megrázkódtatása Vaszlav Nizsinszkij radikális, a klasszikus balett kecsességét befelé fordított lábfejekkel és súlyos topogással elutasító koreográfiájának és Sztravinszkij partitúrájának ütközéséből született, amely egy teljes évszázad táncszínpadi újításait indította el.',
    keyWorks: [
      {
        title: 'A tűzmadár és Petruska',
        catalogOrYear: '1910 / 1911',
        significance:
          'A párizsi Orosz Balett első két világsikere, az orosz korszak színgazdag nyitányai.',
      },
      {
        title: 'Zsoltárszimfónia (Symphony of Psalms)',
        catalogOrYear: '1930',
        significance:
          'A neoklasszicista korszak elmélyült, hegedűk és brácsák nélküli kórus-zenekari remekműve.',
      },
      {
        title: 'A kéjenc útja (The Rake’s Progress)',
        catalogOrYear: '1951',
        significance:
          'Mozart szellemében írt, szellemes neoklasszicista nagyopera W. H. Auden librettójára.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Igor_Stravinsky',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Igor_Stravinsky',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  mussorgsky: {
    portrait: {
      fileName: 'mussorgsky.jpg',
      altText: 'Modeszt Petrovics Muszorgszkij archív portréfotója (1870)',
      caption: 'Archív portréfotó (1870)',
      creator: 'Wikimedia Commons (történeti felvétel, 1870)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Modest_Musorgskiy,_1870.jpg',
    },
    birthDateAndPlace: '1839. március 21., Karevo (Pszkovi kormányzóság, Oroszország)',
    deathDateAndPlace: '1881. március 28., Szentpétervár',
    nationalityOrOrigin: 'Orosz',
    majorCenters: ['Karevo', 'Szentpétervár'],
    biographyNarrative:
      'Modeszt Petrovics Muszorgszkij az orosz „Ötök” (Balakirev, Borogyin, Kjui, Rimszkij-Korszakov és Muszorgszkij) legmerészebb, legeredetibb hangú alkotója volt, aki tudatosan elutasította az akadémikus nyugat-európai sablonokat, és az orosz beszéd lejtéséből, a paraszti népzenéből és a történelmi realizmusból teremtett utánozhatatlan zenei nyelvet. Katonatiszti neveltetés után Szentpéterváron csatlakozott Balakirev köréhez, miközben szerény hivatalnoki állásokból próbálta fenntartani magát.\n\nAlig negyvenkét évesen bekövetkezett halála ellenére olyan alapműveket hagyott az utókorra, mint a Borisz Godunov népdráma-opera, az Éj a kopár hegyen szimfonikus költemény, a Halál dalai és táncai ciklus, valamint 1874-ben, elhunyt barátja, Viktor Hartmann emlékére írt Egy kiállítás képei zongoraszvit. Merész modális harmóniái és nyers, őszinte zenei realizmusa mélyen lenyűgözte Debussyt, Ravelt, Sztravinszkijt és Sosztakovicsot is.',
    biographyTimeline: [
      {
        period: '1839 - 1858',
        place: 'Karevo és Szentpétervár',
        title: 'Vidéki gyermekkor, gárdatiszti iskola és találkozás az Ötökkel',
        detail:
          'Gyermekkori dajkája orosz népmeséin nevelkedett; Szentpéterváron Balakirev körében fordult végleg a nemzeti orosz zeneszerzés felé.',
      },
      {
        period: '1868 - 1874',
        place: 'Szentpétervár',
        title: 'A Borisz Godunov opera diadala',
        detail:
          'Puskin drámájából megalkotta az orosz operairodalom egyik legnagyobb történelmi lélektani remekművét (bemutató: 1874).',
      },
      {
        period: '1874',
        place: 'Szentpétervár',
        title: 'Egy kiállítás képei: főhajtás Viktor Hartmann emléke előtt',
        detail:
          'Alig néhány hét leforgása alatt komponálta meg a tíz képből és visszatérő Promenádokból álló monumentális zongoraszvitet, amelyet később Maurice Ravel zenekari hangszerelése tett világhírűvé.',
        highlightsSalonWorkId: 'mussorgsky-pictures',
      },
      {
        period: '1875 - 1881',
        place: 'Szentpétervár',
        title: 'Dalciklusok, Hovanscsina és korai halál',
        detail:
          'Befejezetlenül maradt a Hovanscsina és a Szorocsinci vásár, miközben megírta a megrázó Halál dalai és táncai ciklust; 1881 márciusában, 42 éves korában hunyt el.',
      },
    ],
    historicalInfluences: [
      'Orosz paraszti népzene és ortodox liturgikus énekek',
      'Mihail Glinka és Alekszandr Dargomizsszkij orosz beszéd-realizmusa',
      'Milij Balakirev és a szentpétervári Ötök esztétikája',
    ],
    historicalLegacy:
      'Muszorgszkij nyers, őszinte modális harmóniái és drámai karakterábrázolása közvetlenül felszabadította a francia impresszionizmust (Debussy és Ravel) és a 20. századi orosz zenét (Sztravinszkij, Prokofjev, Sosztakovics).',
    keyWorks: [
      {
        title: 'Borisz Godunov',
        catalogOrYear: '1869 / 1874',
        significance:
          'Az orosz népdráma-opera és lélektani zenedráma megkerülhetetlen csúcsa.',
      },
      {
        title: 'Éj a kopár hegyen',
        catalogOrYear: '1867',
        significance:
          'Démoni erejű orosz szimfonikus költemény, amely Rimszkij-Korszakov átdolgozásában is világhírű.',
      },
      {
        title: 'Halál dalai és táncai',
        catalogOrYear: '1875 - 1877',
        significance:
          'Négy megrázó erejű, drámai orosz ének-zongora dal, a realista vokális stílus csúcspontja.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Modest_Mussorgsky',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Modeszt_Petrovics_Muszorgszkij',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  ravel: {
    portrait: {
      fileName: 'ravel.jpg',
      altText:
        'Maurice Ravel portréfotója (1925, Bibliothèque nationale de France)',
      caption: 'Portréfotó (1925, Bibliothèque nationale de France)',
      creator: 'Bibliothèque nationale de France',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Maurice_Ravel_1925.jpg',
    },
    birthDateAndPlace: '1875. március 7., Ciboure (Baszkföld, Franciaország)',
    deathDateAndPlace: '1937. december 28., Párizs',
    nationalityOrOrigin: 'Francia (baszk-svájci gyökerekkel)',
    majorCenters: ['Párizs', 'Montfort-l’Amaury'],
    biographyNarrative:
      'Joseph Maurice Ravel a 20. század egyik legnagyobb francia zeneszerzője és minden idők egyik legzseniálisabb hangszerelő művésze volt, akit Igor Sztravinszkij elismerően „svájci órásmesternek” nevezett formai pontossága és hangszín-kifinomultsága miatt. A Párizsi Konzervatóriumban Gabriel Fauré növendékeként formálta ki kristálytiszta, modális és spanyol-baszk elemekkel gazdagított stílusát, amelyet a zongoraművészetben (Gaspard de la nuit, Miroirs, Le Tombeau de Couperin) és a nagyzenekari balettben (Daphnis et Chloé, La Valse, Boléro) egyaránt tökélyre vitt.\n\nHangszerelői géniuszának egyik legünnepeltebb bizonyítéka 1922-es átirata: Serge Koussevitzky felkérésére zenekarra hangszerelte Modeszt Muszorgszkij 1874-es Egy kiállítás képei zongoraszvitjét. Ravel úgy tartotta tiszteletben Muszorgszkij nyers orosz karakterét, hogy közben minden egyes képhez összetéveszthetetlen hangszeres színeket (szólótrombitát, altszaxofont, tenortubát, szordínós pikolótrombitát, cselesztát és csőharangokat) rendelt, világszerte a szimfonikus repertoár egyik legnépszerűbb oszlopává emelve a művet.',
    biographyTimeline: [
      {
        period: '1875 - 1905',
        place: 'Ciboure és Párizs',
        title: 'Baszk gyökerek és a Párizsi Konzervatórium',
        detail:
          'Gabriel Fauré tanítványaként már fiatalon megalkotta a Pavane egy infánsnő halálára, a Jeux d’eau és a Vonósnégyes ragyogó partitúráit.',
      },
      {
        period: '1908 - 1914',
        place: 'Párizs',
        title: 'Gaspard de la nuit és a Daphnis et Chloé balett',
        detail:
          'A zongorairodalom egyik legnehezebb mesterműve után Gyagilev Orosz Balettje számára megírta lenyűgöző „koreografikus szimfóniáját”, a Daphnis et Chloét (1912).',
      },
      {
        period: '1922',
        place: 'Montfort-l’Amaury és Párizs',
        title: 'Muszorgszkij Egy kiállítás képei című művének hangszerelése',
        detail:
          'Serge Koussevitzky megrendelésére elkészítette Muszorgszkij 1874-es zongoraciklusának páratlan szimfonikus hangszerelését (bemutató: Párizs, 1922. október 19.), örökre összeforrva a művel.',
        highlightsSalonWorkId: 'mussorgsky-pictures',
      },
      {
        period: '1928 - 1937',
        place: 'Párizs és Amerika',
        title: 'Boléro, a két zongoraverseny és utolsó évei',
        detail:
          'Ida Rubinstein megrendelésére megalkotta az 1928-as Bolérót (ősbemutató: Párizs, Palais Garnier), majd a jazz-elemekkel átszőtt G-dúr és bal kézre írt D-dúr zongoraversenyek után súlyos neurológiai betegsége elnémította; 1937 decemberében hunyt el Párizsban.',
        highlightsSalonWorkId: 'ravel-bolero',
      },
    ],
    historicalInfluences: [
      'Gabriel Fauré, Emmanuel Chabrier és a francia clavecinista hagyomány (Couperin)',
      'Az orosz Ötök (Rimszkij-Korszakov és Muszorgszkij) hangszerelése és modalitása',
      'Baszk-spanyol táncritmusok és amerikai jazz-harmóniák',
    ],
    historicalLegacy:
      'Ravel a modern hangszerelés tudományának és művészetének máig elérhetetlen etalonja: Stephen McAdams, Meghan Goodchild és Kit Soden (2022) halláspszichológiai TOGE-taxonómiája is kiemeli, hogyan teremt Ravel Muszorgszkij Egy kiállítás képei partitúrájában tökéletes indítási szinkronnal és párhuzamos szólamvezetéssel stabil fafúvós-vonós szólam-integrációt (blend), míg a Boléróban a természetes felhangsorra épülő „orgonaregiszter-összeolvadással” mutatta meg, hogyan válhat maga a hangszín önálló szerkezetalkotó erővé.',
    keyWorks: [
      {
        title: 'Daphnis et Chloé',
        catalogOrYear: '1912',
        significance:
          'A francia szimfonikus hangszínköltészet és balettzene monumentális csúcsteljesítménye.',
      },
      {
        title: 'Boléro',
        catalogOrYear: '1928',
        significance:
          'Egyetlen dallamra és ostinato-ritmusra épülő, világhírű 15 perces hangszerelési crescendo-tanulmány.',
      },
      {
        title: 'G-dúr és D-dúr (bal kézre) zongoraversenyek',
        catalogOrYear: '1930 - 1931',
        significance:
          'Mozarti tisztaság, jazz-színek és drámai virtuozitás kései szintézise.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Maurice_Ravel',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Maurice_Ravel',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'vaughan-williams': {
    portrait: {
      fileName: 'vaughan-williams.jpg',
      altText: 'Ralph Vaughan Williams portréfotója (1954)',
      caption: 'Ralph Vaughan Williams portréfotója (1954)',
      creator: 'Sajtófotó (1954, Wikimedia Commons)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Ralph_Vaughan_Williams,_1954.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1872. október 12., Down Ampney (Gloucestershire, Anglia)',
    deathDateAndPlace: '1958. augusztus 26., London',
    nationalityOrOrigin: 'Angol (Egyesült Királyság)',
    majorCenters: ['London', 'Cambridge', 'Dorking', 'Párizs'],
    biographyNarrative:
      'Ralph Vaughan Williams a 20. századi angol zenei reneszánsz legmeghatározóbb alakja volt, aki a brit zenét kiszabadította a késő romantikus német akadémizmus árnyékából, és az angol népdalok, valamint a Tudor-kori reneszánsz polifónia (Thomas Tallis, William Byrd) forrásából teremtett időtlen, önálló szimfonikus nyelvet. Tanulmányait a londoni Royal College of Musicban (Hubert Parry és Charles Villiers Stanford növendékeként) és a cambridge-i Trinity College-ban végezte, majd Berlinben Max Bruchnál, Párizsban pedig 1908-ban Maurice Ravelnél csiszolta hangszerelői művészetét.\n\n1903-tól szenvedélyesen gyűjtötte az angol vidék eltűnőben lévő népdalait (hasonló időben és szellemben, mint Magyarországon Bartók Béla és Kodály Zoltán), és szerkesztette az 1906-os The English Hymnal énekeskönyvet. Kilenc szimfóniája, kórusművei, operái és az 1914-ben fogant, majd az első világháborús frontszolgálat után 1920-ban véglegesített A felröppenő pacsirta (The Lark Ascending) generációk számára váltak az angol táj, a szemlélődő nyugalom és az emberi méltóság hangjává. Harmóniai költészetében az Open Music Theory (Shaffer, Hughes, Moseley, 2014) által leírt modális kölcsönzés (modal mixture) elve érvényesül: a névrokon (azonos alaphangú) és modális (dór, pentaton) skálafokok anélkül színezik át a hangzásteret, hogy moduláló zárlattal új hangnemet kényszerítenének ki.',
    biographyTimeline: [
      {
        period: '1872 - 1901',
        place: 'Down Ampney, Cambridge és London',
        title: 'Tanulmányok Parry, Stanford és Max Bruch műhelyében',
        detail:
          'Charles Darwin unokaöccseként művelt szellemi közegben nőtt fel; a Royal College of Music és Cambridge után Berlinben is képezte magát.',
      },
      {
        period: '1903 - 1908',
        place: 'Sussex, Norfolk, London és Párizs',
        title: 'Angol népdalgyűjtés, The English Hymnal és tanulmányok Ravelnél',
        detail:
          'Több száz angol népdalt jegyzett le vidéki gyűjtőútjain, majd 1908-ban Párizsban Maurice Ravel tanítványaként tökéletesítette áttetsző zenekari színérzékét.',
      },
      {
        period: '1910 - 1921',
        place: 'London és Franciaország',
        title: 'Tallis-fantázia, I. világháború és The Lark Ascending',
        detail:
          'A Fantasia on a Theme by Thomas Tallis (1910) után 1914-ben megfogalmazta A felröppenő pacsirta (The Lark Ascending) románcát, amelyet háborús egészségügyi szolgálata után, 1920-ban átdolgozott és 1921-ben mutatott be zenekarral Londonban.',
        highlightsSalonWorkId: 'vaughan-williams-lark',
      },
      {
        period: '1922 - 1958',
        place: 'Dorking és London',
        title: 'Szimfonikus ciklus, filmzenék és kései alkotói csúcs',
        detail:
          'Kilenc szimfóniájával (köztük az V. D-dúr és a VII. Sinfonia Antartica), a Jób balettel és kórusműveivel haláláig a brit zenei élet nagy tekintélyű vezéralakja maradt; hamvai a Westminsteri apátságban nyugszanak.',
      },
    ],
    historicalInfluences: [
      'Angol vidéki népdalgyűjtés és pentaton-modális dallamkincs',
      'Tudor-kori angol egyházi polifónia (Thomas Tallis és William Byrd)',
      'Maurice Ravel francia hangszerelői finomsága és Gustav Holst baráti műhelye',
    ],
    historicalLegacy:
      'Vaughan Williams bebizonyította, hogy a népzenei modalitás és a 16. századi polifónia modern, időtlen szimfonikus nyelvet képes teremteni; Michael Kennedy (1964) monográfiája szerint A felröppenő pacsirta páratlan népszerűsége a brit és nemzetközi koncertélet egyik legmaradandóbb kincse.',
    keyWorks: [
      {
        title: 'Fantasia on a Theme by Thomas Tallis',
        catalogOrYear: '1910',
        significance:
          'Kettős vonószenekarra és vonósnégyesre írt, katedrális-akusztikájú modális mestermű.',
      },
      {
        title: 'V. (D-dúr) szimfónia',
        catalogOrYear: '1943',
        significance:
          'A második világháború közepén született, átszellemült, békét sugárzó szimfonikus összegzés.',
      },
      {
        title: 'A Sea Symphony (I. szimfónia)',
        catalogOrYear: '1909 / 1910',
        significance:
          'Walt Whitman verseire írt nagyszabású kórus-szimfonikus áttörés.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ralph_Vaughan_Williams',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Ralph_Vaughan_Williams',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  mozart: {
    portrait: {
      fileName: 'mozart.jpg',
      altText:
        'Wolfgang Amadeus Mozart posztumusz portréja (Barbara Krafft, 1819)',
      caption: 'Barbara Krafft festménye (1819)',
      creator: 'Barbara Krafft',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Wolfgang-amadeus-mozart_1.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1756. január 27., Salzburg',
    deathDateAndPlace: '1791. december 5., Bécs',
    nationalityOrOrigin: 'Osztrák (Salzburg / Bécs)',
    majorCenters: ['Salzburg', 'Párizs', 'London', 'Bologna', 'Prága', 'Bécs'],
    biographyNarrative:
      'Wolfgang Amadeus Mozart a bécsi klasszika és az egyetemes zenetörténet egyik legkivételesebb alkotója volt, akinek több mint hatszáz művet (Köchel-jegyzék) átfogó életműve a szimfónia, a zongoraverseny, a kamarazene, az opera és az egyházzene területén egyaránt tökéletes arányú etalont teremtett. Édesapja, Leopold Mozart irányításával már ötévesen komponált, és csodagyerekként végigkoncertezte Európa udvarait Londontól Párizson át Rómáig és Milánóig.\n\n1781-ben végleg szakított a salzburgi érseki udvarral, és Bécsben az európai zenetörténet egyik első független szabadúszó zeneszerzőjeként élt. Utolsó évtizedében születtek zongoraversenyeinek csúcsai, a három Da Ponte-opera (Figaro házassága, Don Giovanni, Così fan tutte), az utolsó három szimfónia, majd 1791-ben A varázsfuvola, a befejezetlenül maradt Requiem és a mindössze 46 ütemes, transzcendens szépségű Ave verum corpus, K. 618 motetta.',
    biographyTimeline: [
      {
        period: '1756 - 1773',
        place: 'Salzburg, Bécs, Párizs, London, Itália',
        title: 'Csodagyermek-turnék és európai stílus-szintézis',
        detail:
          'Gyermekkorától magába szívta a francia, angol, olasz (J. C. Bach, Padre Martini) és német zenei műhelyek minden fortélyát.',
      },
      {
        period: '1773 - 1781',
        place: 'Salzburg, Mannheim és Párizs',
        title: 'Udvari évek, hegedűversenyek és az Idomeneo áttörése',
        detail:
          'Salzburgi koncertmesterként és mannheimi-párizsi útjain formálta ki érett hangszeres és színpadi stílusát, majd 1781-ben Bécsbe költözött.',
      },
      {
        period: '1782 - 1790',
        place: 'Bécs és Prága',
        title: 'Bécsi mesterévek: zongoraversenyek és a Da Ponte-operák',
        detail:
          'Haydn barátságában és Bach ellenpontját tanulmányozva megalkotta a Figaro házasságát, a Don Giovannit, a Così fan tuttét és a Jupiter-szimfóniát.',
      },
      {
        period: '1791',
        place: 'Baden bei Wien és Bécs',
        title: 'Ave verum corpus (K. 618), A varázsfuvola és a Requiem',
        detail:
          '1791. június 17-én Badenben barátja, Anton Stoll számára komponálta az Ave verum corpus, K. 618 motettát; őszi operadiadala és a Requiem megírása közben, december 5-én hunyt el Bécsben.',
        highlightsSalonWorkId: 'mozart-ave-verum',
      },
    ],
    historicalInfluences: [
      'Joseph Haydn klasszikus vonósnégyes- és szimfóniaművészete',
      'Johann Sebastian Bach és Georg Friedrich Händel ellenpontos öröksége',
      'Olasz opera seria és opera buffa, valamint Johann Christian Bach dallamossága',
    ],
    historicalLegacy:
      'Alfred Einstein (1945) és Charles Rosen (1977) egyaránt kiemelik, hogy Mozart művészetében a drámai igazság, a harmóniai merészség és a kristálytiszta dallamosság elérhetetlen egyensúlyt teremtett: Beethoventől Csajkovszkijig és Lisztig (aki az Ave verum corpust is átdolgozta) minden későbbi nemzedék mércéje maradt.',
    keyWorks: [
      {
        title: 'Don Giovanni, K. 527 és Figaro házassága, K. 492',
        catalogOrYear: '1786 / 1787',
        significance:
          'A klasszikus zenedráma és lélektani opera-együttesek örök csúcsai.',
      },
      {
        title: '41. (C-dúr) „Jupiter” szimfónia, K. 551',
        catalogOrYear: '1788',
        significance:
          'A szonátaforma és az ötszörös fúga-ellenpont lenyűgöző klasszikus egyesítése.',
      },
      {
        title: 'Requiem d-moll, K. 626',
        catalogOrYear: '1791 (befejezetlen)',
        significance:
          'Mozart utolsó, drámai erejű gyászmiséje, amelynek hangzásvilága közvetlen rokona a K. 618 motettának.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'max-richter': {
    portrait: {
      fileName: 'max-richter.jpg',
      altText: 'Max Richter portréfotója a 2024-es Berlinálén (Elena Ternovaja)',
      caption: 'Elena Ternovaja portréfotója (Berlinale, 2024)',
      creator: 'Elena Ternovaja',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Max_Richter_at_Berlinale_2024.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1966. március 22., Hameln (Németország)',
    deathDateAndPlace: undefined,
    nationalityOrOrigin: 'Német-brit (Egyesült Királyság)',
    majorCenters: ['London', 'Edinburgh', 'Firenze', 'Berlin', 'Oxfordshire'],
    biographyNarrative:
      'Max Richter a 21. századi posztminimalizmus és kortárs klasszikus zene egyik legnagyobb hatású német-brit alkotója, aki az akadémiai klasszikus hagyományt a minimalizmus (Steve Reich, Philip Glass), az elektronikus hangtervezés és a modern filmzene eszköztárával kapcsolja össze. Zeneszerzést az Edinburghi Egyetemen és a londoni Royal Academy of Musicban tanult, majd Firenzében Luciano Berio növendékeként mélyítette el kortárs kompozíciós gondolkodását.\n\nA Piano Circus együttes társalapítójaként vált ismertté, majd szólóalbumai (Memoryhouse, The Blue Notebooks, a nyolcórás Sleep) és világhírű film- és sorozatzenéi (A hátrahagyottak, Libanoni keringő, Érkezés) milliókhoz juttatták el a kortárs komolyzenét. 2012-es, a Deutsche Grammophon számára készített Recomposed by Max Richter: Vivaldi - The Four Seasons ciklusa több mint húsz ország klasszikus listájának élére került: Richter az Open Music Theory (Shaffer, Hughes, Moseley, 2014) metrumfogalmaival leírható szabályos barokk egyszerű és összetett pulzuscsoportosítást szándékosan megtöri, egyenlőtlen, fáziseltolódó posztminimalista hurkokká formálva át a barokk motívumokat.',
    biographyTimeline: [
      {
        period: '1966 - 1989',
        place: 'Hameln, Bedford, Edinburgh és London',
        title: 'Klasszikus tanulmányok és Luciano Berio firenzei műhelye',
        detail:
          'Németországban született, Angliában nőtt fel; a Royal Academy of Music után Firenzében Luciano Berio irányításával tanult zeneszerzést.',
      },
      {
        period: '1989 - 2004',
        place: 'London',
        title: 'Piano Circus, Memoryhouse és The Blue Notebooks',
        detail:
          'A Piano Circus hatzongorás együttes társalapítója volt, majd 2004-es The Blue Notebooks albumán (benne az On the Nature of Daylight című darabbal) megteremtette jellegzetes posztminimalista hangját.',
      },
      {
        period: '2012',
        place: 'Berlin és London',
        title: 'Recomposed: Vivaldi - A négy évszak világsikere',
        detail:
          'Daniel Hope hegedűművésszel és André de Ridderrel rögzítette Vivaldi A négy évszakának posztminimalista újrakomponálását a Deutsche Grammophon számára (ősbemutató: London, Barbican).',
        highlightsSalonWorkId: 'richter-recomposed',
      },
      {
        period: '2015 - jelenleg',
        place: 'Berlin és Oxfordshire',
        title: 'Sleep, Voices és nemzetközi koncert- és filmzenei életmű',
        detail:
          'Nyolcórás éjszakai koncertművével (Sleep, 2015), a Voices ciklussal és koncerttermi-balett alkotásaival (Woolf Works) napjaink egyik legtöbbet hallgatott kortárs zeneszerzője.',
      },
    ],
    historicalInfluences: [
      'Antonio Vivaldi és Johann Sebastian Bach barokk szerkezetépítése',
      'Luciano Berio kortárs avantgárd és kollázs-gondolkodása',
      'Steve Reich, Philip Glass, Arvo Pärt és az európai elektronikus zene',
    ],
    historicalLegacy:
      'Richter életműve megmutatta, hogy a posztminimalista ismétlés, a fáziseltolódás és az elektronikus árnyalatok élő hidat tudnak verni a 18. századi barokk kánon (Vivaldi) és a 21. századi hallgatók között.',
    keyWorks: [
      {
        title: 'The Blue Notebooks (benne: On the Nature of Daylight)',
        catalogOrYear: '2004',
        significance:
          'A modern kamaraposztminimalizmus és filmzenei esztétika egyik legismertebb kulcsalbuma.',
      },
      {
        title: 'Sleep',
        catalogOrYear: '2015',
        significance:
          'Nyolcórás, az alvás idegtudományára épülő, élőben is előadott éjszakai nagyforma.',
      },
      {
        title: 'Woolf Works (balett a londoni Royal Ballet számára)',
        catalogOrYear: '2015',
        significance:
          'Virginia Woolf regényei nyomán született, Olivier-díjas kortárs szimfonikus-elektronikus balettzene.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Max_Richter',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Max_Richter',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  kodaly: {
    portrait: {
      fileName: 'kodaly.jpg',
      altText: 'Kodály Zoltán archív portréfotója az 1930-as évekből',
      caption: 'Archív portréfotó (1930-as évek)',
      creator: 'Ismeretlen fényképész (archív felvétel)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Kod%C3%A1ly_Zolt%C3%A1n_1930s.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1882. december 16., Kecskemét',
    deathDateAndPlace: '1967. március 6., Budapest',
    nationalityOrOrigin: 'Magyar',
    majorCenters: ['Kecskemét', 'Galánta', 'Nagyszombat', 'Budapest'],
    biographyNarrative:
      'Kodály Zoltán a 20. századi magyar zenekultúra egyik legnagyobb formátumú zeneszerzője, népzenekutatója, kórusművésze és zenepedagógusa. Gyermekkorának meghatározó hét évét (1885 - 1892) a felvidéki Galántán töltötte, ahol édesapja állomásfőnökként dolgozott, a fiatal Kodály pedig megismerte és megszerette a magyar népzenét és a helyi cigányzenekarok verbunkos hagyományát.\n\nBudapesten a Zeneakadémián Hans Koessler tanítványaként végzett, miközben a Pázmány Péter Tudományegyetemen magyar-német szakon doktorált a magyar népdal strófaszerkezetéből. 1905-től Bartók Bélával szoros szövetségben fonográffal járta a magyar és kárpát-medencei falvakat, megteremtve a tudományos magyar népzenekutatást. 1907-től a Zeneakadémia professzoraként több nemzedéknyi magyar zeneszerzőt és karmestert (köztük Solti Györgyöt és Doráti Antalt) nevelt fel.\n\nAz 1923-as Psalmus Hungaricus világsikere után az 1926-os Háry János daljátékkal (és az 1927-es zenekari szvittel), majd az 1933-as Galántai táncokkal a magyar nemzeti szimfonikus stílus legnépszerűbb remekműveit alkotta meg. Életének második felében kidolgozta a világszerte elismert Kodály-koncepciót, amely az éneklést és a népdalkincset minden gyermek zenei nevelésének alapjává tette.',
    biographyTimeline: [
      {
        period: '1882 - 1900',
        place: 'Kecskemét, Galánta, Nagyszombat',
        title: 'Gyermekkori évek Galántán és korai zenei tanulmányok',
        detail:
          'Kecskeméten született; hároméves korától hét éven át (1885 - 1892) élt Galántán, majd a nagyszombati érseki gimnáziumban zongorán, hegedűn, csellón tanult és első műveit komponálta.',
      },
      {
        period: '1900 - 1907',
        place: 'Budapest és Kárpát-medence',
        title: 'Zeneakadémia, egyetemi doktori és népzenegyűjtés Bartókkal',
        detail:
          'A budapesti Zeneakadémián és a tudományegyetemen végzett; 1905-től Bartók Bélával közösen elindította a fonográfos magyar népdalgyűjtést, 1907-ben pedig a Zeneakadémia tanára lett.',
      },
      {
        period: '1923 - 1927',
        place: 'Budapest',
        title: 'Psalmus Hungaricus és a Háry János diadala',
        detail:
          'Az 1923-as Psalmus Hungaricus nemzetközi áttörése után 1926-ban a Magyar Királyi Operaházban bemutatták a Háry János daljátékot, amelyből 1927-ben koncertcimbalmos nagyzenekari szvitet állított össze.',
        highlightsSalonWorkId: 'kodaly-hary-janos',
      },
      {
        period: '1933',
        place: 'Budapest',
        title: 'Galántai táncok a Filharmóniai Társaság 80. jubileumára',
        detail:
          'Gyermekkori galántai emlékei és egy 1800 körüli bécsi verbunkos-füzet alapján megkomponálta a Galántai táncokat, amelyet Dohnányi Ernő vezényelt a budapesti ősbemutatón.',
        highlightsSalonWorkId: 'kodaly-galanta',
      },
      {
        period: '1945 - 1967',
        place: 'Budapest',
        title: 'A Kodály-koncepció, kórusmozgalom és nemzetközi elismerés',
        detail:
          'Háromszoros Kossuth-díjas zeneszerzőként és a Magyar Tudományos Akadémia elnökeként (1946 - 1949) világszerte elterjesztette a magyar zenepedagógiai és kóruskultúrát.',
      },
    ],
    historicalInfluences: [
      'Ősi pentaton és modális magyar parasztzene',
      '19. századi hangszeres verbunkos és cigányzenekari hagyomány',
      'Palestrina reneszánsz polifóniája és Claude Debussy hangszínvilága',
    ],
    historicalLegacy:
      'Kodály Zoltán egyszerre alkotott világszerte játszott szimfonikus és kórusműveket, alapozta meg Bartókkal a tudományos népzenekutatást, és adott a világnak olyan énekközpontú zenepedagógiai koncepciót, amely ma is az UNESCO szellemi kulturális örökségének része.',
    keyWorks: [
      {
        title: 'Psalmus Hungaricus',
        catalogOrYear: 'Op. 13 (1923)',
        significance:
          'Buda, Pest és Óbuda egyesítésének 50. évfordulójára írt, elsöprő erejű oratórium.',
      },
      {
        title: 'Háry János szvit',
        catalogOrYear: 'Op. 15 / 1927',
        significance:
          'A magyar népi daljáték legnépszerűbb szimfonikus összefoglalása koncertcimbalommal.',
      },
      {
        title: 'Galántai táncok és Marosszéki táncok',
        catalogOrYear: '1933 / 1930',
        significance:
          'A magyar hangszeres verbunkos- és néptánchagyomány ragyogó nagyzenekari szintézisei.',
      },
      {
        title: 'Fölszállott a páva: Változatok egy magyar népdalra',
        catalogOrYear: '1939',
        significance:
          'Az amszterdami Concertgebouw Zenekar 50. évfordulójára komponált szimfonikus variációsorozat.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Zolt%C3%A1n_Kod%C3%A1ly',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Kod%C3%A1ly_Zolt%C3%A1n',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  leontovych: {
    portrait: {
      fileName: 'leontovych.jpg',
      altText: 'Mykola Leontovych ukrán zeneszerző portréfotója',
      caption: 'Mykola Leontovych archív portréja',
      creator: 'Archív felvétel / Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Mykola_Dmytrovych_Leontovych.png',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace:
      '1877. december 13. (Julián-naptár szerint december 1.), Monasztirok (Podólia)',
    deathDateAndPlace: '1921. január 23., Markivka (Ukrajna)',
    nationalityOrOrigin: 'Ukrán',
    majorCenters: ['Kamjanec-Pogyilszkij', 'Tulcsin', 'Kijev'],
    biographyNarrative:
      'Mykola Dmytrovych Leontovych (magyarosan Mikola Dmitrovics Leontovics) az ukrán a cappella kórusművészet legnagyobb 20. század eleji mestere, karmester és népzenekutató. Papcsaládban született a podóliai Monasztirokban, ahol gyermekkorától élőben hallotta és tanulta az ukrán falusi népdalokat és egyházi énekeket.\n\nA kamjanec-pogyilszkiji szeminárium elvégzése után vidéki iskolákban tanított, kórusokat és zenekarokat alapított, miközben több mint százötven ukrán népdalt dolgozott fel páratlan polifonikus finomsággal. 1901-től 1919-ig öt különböző változatban csiszolta főművét, a Scsedrik című ukrán újévi köszöntőének feldolgozását, amelyet 1916 decemberében a Kijevi Egyetem kórusa mutatott be hatalmas sikerrel.\n\nAz 1919-től induló Ukrán Köztársasági Kórus (Olekszandr Kosic vezetésével) európai és amerikai turnéján a Scsedrik 1922-ben a New York-i Carnegie Hallban is megbabonázta a közönséget, majd Peter J. Wilhousky 1936-os angol szövegével Carol of the Bells néven a világ egyik legismertebb karácsonyi kórusművévé vált. Leontovych életét 1921 januárjában, tragikusan fiatalon, mindössze 43 éves korában egy szovjet ügynök merénylete oltotta ki édesapja házában.',
    biographyTimeline: [
      {
        period: '1877 - 1899',
        place: 'Monasztirok és Kamjanec-Pogyilszkij',
        title: 'Népdalos gyermekkor és teológiai-zenei tanulmányok',
        detail:
          'Zenekedvelő családban nőtt fel Podóliában; a kamjanec-pogyilszkiji szemináriumban hegedűt, zongorát, kórusvezetést és összhangzattant tanult.',
      },
      {
        period: '1901 - 1916',
        place: 'Podólia, Tulcsin és Kijev',
        title: 'A Scsedrik (Carol of the Bells) csiszolása és 1916-os bemutatója',
        detail:
          'Több mint egy évtizeden át érlelte a négyhangos ukrán újévi dallam ellenpontos feldolgozását; az 1916. decemberi kijevi bemutató országos hírnevet hozott neki.',
        highlightsSalonWorkId: 'leontovych-carol',
      },
      {
        period: '1918 - 1920',
        place: 'Kijev',
        title: 'Kijevi Konzervatórium és az ukrán nemzeti kórusmozgalom',
        detail:
          'A kijevi zenei élet központi alakjaként tanított, népi kórusokat szervezett és megalkotta ortodox liturgiáját, miközben a Scsedrik világhódító külföldi turnéra indult.',
      },
      {
        period: '1921',
        place: 'Markivka',
        title: 'Tragikus halála és halhatatlan utóélete',
        detail:
          '1921. január 23-án, 43 éves korában merénylet áldozata lett; kórusművészete és a Scsedrik / Carol of the Bells azonban az egyetemes téli-karácsonyi kánon részévé vált.',
      },
    ],
    historicalInfluences: [
      'Ősi ukrán rituális népdalok (scsedrivkák) és ostinato dallammagok',
      'Mikola Liszenko ukrán nemzeti iskolája',
      'Közép- és kelet-európai reneszánsz és barokk imitatív kóruspolifónia',
    ],
    historicalLegacy:
      'Leontovych a cappella népdalminiatúrái bizonyították, hogy egyetlen négyhangos népi dallammagból is kristálytiszta, időtlen polifonikus remekmű építhető; a Scsedrik (Carol of the Bells) ma a világ egyik leggyakrabban énekelt karácsonyi műve.',
    keyWorks: [
      {
        title: 'Scsedrik (Carol of the Bells)',
        catalogOrYear: '1901 - 1919 (bemutató: 1916)',
        significance:
          'Négyhangos ukrán újévi ostinatóra épülő, világhírű a cappella kórusremekmű.',
      },
      {
        title: 'Aranyszájú Szent János liturgiája',
        catalogOrYear: '1919',
        significance:
          'Az ukrán egyházi kórusirodalom letisztult, ünnepélyes csúcspontja.',
      },
      {
        title: 'Dudarik és Oi z-za hori kamjanoji',
        catalogOrYear: '1900 - 1920',
        significance:
          'Kifinomult karakterű, plasztikus ukrán népdalfeldolgozások vegyeskarra.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Mykola_Leontovych',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Mikola_Dmitrovics_Leontovics',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  tchaikovsky: {
    portrait: {
      fileName: 'tchaikovsky.jpg',
      altText:
        'Pjotr Iljics Csajkovszkij portréfotója (Émile Reutlinger, Párizs)',
      caption: 'Émile Reutlinger portréfotója',
      creator: 'Émile Reutlinger',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Tchaikovsky_by_Reutlinger_(cropped).jpg',
      objectPosition: 'center 18%',
    },
    birthDateAndPlace:
      '1840. május 7. (Julián-naptár szerint április 25.), Votkinszk',
    deathDateAndPlace: '1893. november 6., Szentpétervár',
    nationalityOrOrigin: 'Orosz',
    majorCenters: ['Szentpétervár', 'Moszkva', 'Klin', 'Párizs'],
    biographyNarrative:
      'Pjotr Iljics Csajkovszkij a romantikus szimfónia, a versenymű és a klasszikus balett történetének egyik legnépszerűbb és legkifejezőbb mestere. Eredetileg jogi pályára készült Szentpéterváron, majd huszonkét évesen radikális döntéssel az újonnan nyílt Szentpétervári Konzervatóriumban Anton Rubinstein növendékeként választotta a hivatásos zeneszerzői utat.\n\n1866-tól a Moszkvai Konzervatórium összhangzattan-professzoraként, később pedig mecénása, Nagyezsda von Meck támogatásával szabad alkotóként sorra írta a romantika alapköveit: a b-moll zongoraversenyt, a D-dúr hegedűversenyt, az Anyegin operát, valamint az IV., V. és VI. („Patetikus”) szimfóniát.\n\nA táncszínpad történetét három balettjével (A hattyúk tava, Csipkerózsika, A diótörő) emelte szimfonikus rangra. Az 1892-ben Szentpéterváron bemutatott A diótörő és az abból összeállított op. 71a szvit varázslatos dallamvilágával és az újonnan felfedezett párizsi cseleszta alkalmazásával az egész világ karácsonyi zenei jelképévé vált.',
    biographyTimeline: [
      {
        period: '1840 - 1865',
        place: 'Votkinszk és Szentpétervár',
        title: 'Jogi tanulmányokból a Szentpétervári Konzervatóriumba',
        detail:
          'Bányamérnöki családban született; rövid minisztériumi hivatalnoki munka után Anton Rubinstein konzervatóriumának első nagy végzős évfolyamában lett hivatásos zeneszerző.',
      },
      {
        period: '1866 - 1878',
        place: 'Moszkva',
        title: 'Moszkvai professzorság, b-moll zongoraverseny és A hattyúk tava',
        detail:
          'A Moszkvai Konzervatórium tanáraként megalkotta első nagy sikereit, köztük a Rómeó és Júlia nyitányfantáziát, az 1875-ös b-moll zongoraversenyt és A hattyúk tavát.',
      },
      {
        period: '1878 - 1890',
        place: 'Európa és Oroszország',
        title: 'Anyegin, nagy szimfóniák és a Csipkerózsika',
        detail:
          'Független alkotóként megírta a Jevgenyij Anyegint, a D-dúr hegedűversenyt, az V. szimfóniát és az 1890-es Csipkerózsika balettet.',
      },
      {
        period: '1891 - 1892',
        place: 'Párizs, New York és Szentpétervár',
        title: 'A cseleszta felfedezése és A diótörő ősbemutatója',
        detail:
          '1891-ben Párizsban titokban megvásároltatta Auguste Mustel új hangszerét, a cselesztát; 1892 márciusában diadalt aratott a Diótörő szvit (op. 71a), decemberben pedig a Mariinszkij Színházban bemutatták a teljes balettet.',
        highlightsSalonWorkId: 'tchaikovsky-nutcracker',
      },
      {
        period: '1893',
        place: 'Klin és Szentpétervár',
        title: 'A VI. („Patetikus”) szimfónia és tragikus búcsú',
        detail:
          'Utolsó nagy szimfóniájának szentpétervári ősbemutatója után alig kilenc nappal hunyt el, páratlanul gazdag romantikus életművet hagyva hátra.',
      },
    ],
    historicalInfluences: [
      'Wolfgang Amadeus Mozart klasszikus dallami tisztasága és arányérzéke',
      'Orosz népdalkincs és pravoszláv egyházi énekhagyomány',
      'Francia balettzene (Léo Delibes) és Hector Berlioz hangszerelő művészete',
    ],
    historicalLegacy:
      'Csajkovszkij szimfonikus mélységgel és ellenállhatatlan dallami-hangszerelési fantáziával forradalmasította a balettzenét, A diótörő szvittel és a cseleszta bevezetésével pedig maradandóan megváltoztatta mind a modern hangszerelést, mind a karácsonyi koncertkultúrát.',
    keyWorks: [
      {
        title: 'A hattyúk tava, Csipkerózsika és A diótörő',
        catalogOrYear: 'Op. 20 / Op. 66 / Op. 71 (1876 - 1892)',
        significance:
          'A klasszikus szimfonikus balettirodalom három halhatatlan alappillére.',
      },
      {
        title: '1. (b-moll) zongoraverseny és D-dúr hegedűverseny',
        catalogOrYear: 'Op. 23 (1875) / Op. 35 (1878)',
        significance:
          'A romantikus versenymű-irodalom legismertebb virtuóz főművei.',
      },
      {
        title: 'IV., V. és VI. („Patetikus”) szimfónia',
        catalogOrYear: 'Op. 36 / Op. 64 / Op. 74',
        significance:
          'Sorsdrámát és mély személyes lírát egyesítő késő romantikus szimfóniák.',
      },
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Pyotr_Ilyich_Tchaikovsky',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Pjotr_Iljics_Csajkovszkij',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  handel: {
    portrait: {
      fileName: 'handel.jpg',
      altText:
        'Georg Friedrich Händel portréfestménye (Balthasar Denner, 1726 - 1728)',
      caption: 'Balthasar Denner portréja (National Portrait Gallery, London)',
      creator: 'Balthasar Denner',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:George_Frideric_Handel_by_Balthasar_Denner.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1685. február 23., Halle (Saale)',
    deathDateAndPlace: '1759. április 14., London',
    nationalityOrOrigin: 'Német-brit (Szászország / Egyesült Királyság)',
    majorCenters: ['Halle', 'Hamburg', 'Róma', 'Hannover', 'London', 'Dublin'],
    biographyNarrative:
      'Georg Friedrich Händel (angolul George Frideric Handel) ugyanabban az 1685-ös esztendőben született, mint Johann Sebastian Bach, mégis egészen más, kozmopolita európai utat járt be. Halle városában Friedrich Wilhelm Zachownál sajátította el a német ellenpontot és billentyűs művészetet, majd Hamburg operaszínházában és itáliai éveiben (Róma, Velence, Nápoly) az olasz dallamosság és opera seria avatott mesterévé vált.\n\n1712-től végleg Londonban telepedett le, brit állampolgár lett, és több mint negyven olasz operával, királyi ünnepi zenékkel (Vízizene, Tűzijáték-szvit) és orgonaversenyekkel hódította meg a londoni közönséget. Amikor az olasz opera divatja az 1730-as években alábbhagyott, Händel megteremtette a monumentális angol nyelvű bibliai oratórium műfaját.\n\nEnnek legfényesebb csúcsa az 1741 nyarán mindössze 24 nap alatt megkomponált, 1742 áprilisában Dublinban jótékonysági hangversenyen bemutatott Messiás (HWV 56), amelynek kórusszövete (élén a Halleluja tétellel) már a 18. században egyetemes közösségi jelképpé emelkedett. A Messiás I. része egyúttal az Open Music Theory (Shaffer, Hughes, Moseley, 2014) által rendszerezett nyugati metrumtípusok valóságos iskolapéldája az egyszerű hármas 3/4-es kórustól (ütemvonalon átkötött hemiolákkal) az összetett páros 6/8-os örömhíren át a 12/8-os összetett négyes Pifa pásztorzenéig. 1759-ben a londoni Westminster-apátságban helyezték örök nyugalomra.',
    biographyTimeline: [
      {
        period: '1685 - 1706',
        place: 'Halle és Hamburg',
        title: 'Német polifonikus alapok és első hamburgi operák',
        detail:
          'Halléban Zachow növendékeként tanult orgonát és ellenpontot, majd a hamburgi operaház hegedűseként és csembalistájaként megírta első sikeres operáit (Almira).',
      },
      {
        period: '1706 - 1710',
        place: 'Firenze, Róma, Nápoly és Velence',
        title: 'Itáliai mesterévek: Corelli és Scarlatti társaságában',
        detail:
          'Itáliában elmélyült a bel canto énekstílusban, a római concerto grosso hagyományban (Arcangelo Corelli oldalán) és az olasz oratóriumban.',
      },
      {
        period: '1712 - 1737',
        place: 'London',
        title: 'A londoni opera királya és udvari ünnepi remekművek',
        detail:
          'Londonban megírta a Vízizenét (1717), a Zadok the Priest koronázási himnuszt (1727) és több mint negyven olasz operát (Giulio Cesare, Alcina).',
      },
      {
        period: '1741 - 1742',
        place: 'London és Dublin',
        title: 'A Messiás (HWV 56) megszületése 24 nap alatt',
        detail:
          'Charles Jennens szövegkönyvére 1741 augusztus-szeptemberében megkomponálta a Messiást, amelyet 1742. április 13-án Dublinban mutattak be jótékonysági céllal.',
        highlightsSalonWorkId: 'handel-messiah',
      },
      {
        period: '1743 - 1759',
        place: 'London',
        title: 'Tűzijáték-szvit, kései oratóriumok és a Westminster-apátság',
        detail:
          'Időskori vaksága ellenére tovább vezényelte oratóriumait (többek között a Foundling Hospital javára rendezett éves Messiás-előadásokat); 1759-ben nemzeti megbecsülés övezte temetését.',
      },
    ],
    historicalInfluences: [
      'Német evangélikus fúga- és ellenpont-hagyomány (Zachow)',
      'Itáliai opera seria, kantáta és Arcangelo Corelli concerto grosso stílusa',
      'Henry Purcell angol egyházi kórus- és szövegdeklamációs öröksége',
    ],
    historicalLegacy:
      'Händel az angol oratórium megteremtőjeként maradandóan formálta át a kóruszene szerepét: Mozart, Haydn (A teremtés) és Beethoven egyaránt a monumentális drámai egyszerűség és a közösségi kóruserő legnagyobb mesterének tekintette.',
    keyWorks: [
      {
        title: 'Messiás (Messiah)',
        catalogOrYear: 'HWV 56 (1741 - 1742)',
        significance:
          'A világirodalom legismertebb angol nyelvű oratóriuma, benne a Halleluja kórussal.',
      },
      {
        title: 'Vízizene és Tűzijáték-szvit',
        catalogOrYear: 'HWV 348 - 350 / HWV 351',
        significance:
          'A szabadtéri királyi barokk zenekari művészet örök ünnepi szvitjei.',
      },
      {
        title: 'Giulio Cesare in Egitto és op. 6 Concerti grossi',
        catalogOrYear: 'HWV 17 (1724) / HWV 319 - 330 (1739)',
        significance:
          'A barokk opera seria és a vonós concerto grosso csúcsalkotásai.',
      },
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/George_Frideric_Handel',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Georg_Friedrich_H%C3%A4ndel',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  gruber: {
    portrait: {
      fileName: 'gruber.jpg',
      altText:
        'Franz Xaver Gruber osztrák zeneszerző portréfestménye (Sebastian Stief, 1846)',
      caption: 'Sebastian Stief festménye (1846)',
      creator: 'Sebastian Stief',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Franz_Xaver_Gruber_(1787-1863).jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1787. november 25., Unterweitzberg (Hochburg-Ach, Ausztria)',
    deathDateAndPlace: '1863. június 7., Hallein (Ausztria)',
    nationalityOrOrigin: 'Osztrák (Felső-Ausztria / Salzburg)',
    majorCenters: ['Arnsdorf', 'Oberndorf bei Salzburg', 'Berndorf', 'Hallein'],
    biographyNarrative:
      'Franz Xaver Gruber osztrák falusi iskolamester, kántor, orgonista és egyházi zeneszerző, akinek neve elválaszthatatlanul összeforrt a világ legismertebb karácsonyi énekével, a Csendes éjjel (Stille Nacht, heilige Nacht). Szegény vászonszövő családban született Felső-Ausztriában; zenei tehetségét helyi tanítója ismerte fel, aki titokban orgonálni tanította és segítette tanítói képzését.\n\n1807-től Arnsdorfban tanított és orgonált, mellette pedig a közeli salzburgi Oberndorf Szent Miklós-templomának orgonistai feladatait is ellátta. Itt kötött barátságot Joseph Mohr fiatal segédlelkész-költővel, aki 1818. december 24-én megkérte Grubert, hogy komponáljon egyszerű, meghitt dallamot két szólóhangra, kórusra és gitárkíséretre 1816-ban írt hatversszakos karácsonyi verséhez.\n\nA még aznap este, az oberndorfi éjféli misén megszólaltatott dal tiroli énekescsaládok (a Strasser és Rainer együttesek) révén egész Európában és Amerikában elterjedt. Gruber 1835-től haláláig Hallein városának karnagyaként (regens chori) közel kilencven további egyházi művet (miséket, motettákat, énekeket) komponált, és 1854-ben hiteles kéziratos nyilatkozatban erősítette meg szerzőségét, amikor a berlini királyi udvar kutatni kezdte a híres dallam eredetét.',
    biographyTimeline: [
      {
        period: '1787 - 1807',
        place: 'Hochburg-Ach és Burghausen',
        title: 'Vászonszövő család, orgonatanulmányok és tanítói oklevél',
        detail:
          'Gyermekként édesapja szövőszéke mellett dolgozott, majd tanítója támogatásával orgonát és zeneelméletet tanult, és 1807-ben megkapta első arnsdorfi állását.',
      },
      {
        period: '1807 - 1829',
        place: 'Arnsdorf és Oberndorf bei Salzburg',
        title: 'Kántori szolgálat és az 1818-as Csendes éj születése',
        detail:
          '1818. december 24-én Joseph Mohr versére megkomponálta a Stille Nacht, heilige Nacht dallamát, amelyet még aznap este gitárkísérettel mutattak be Oberndorfban.',
        highlightsSalonWorkId: 'gruber-silent-night',
      },
      {
        period: '1829 - 1835',
        place: 'Berndorf bei Salzburg',
        title: 'Tanítói évek és egyházzenei alkotómunka',
        detail:
          'Berndorfban kántorként és pedagógusként működött, miközben a Stille Nacht tiroli énekesek révén már Lipcsében és Bécsben is hódított.',
      },
      {
        period: '1835 - 1863',
        place: 'Hallein',
        title: 'Karnagyi pályacsúcs és a szerzőség 1854-es igazolása',
        detail:
          'Hallein városi karnagyaként több tucat misét és egyházi művet írt, 1854-ben pedig a berlini királyi udvar kérésére írásban dokumentálta a Csendes éj 1818-as keletkezését.',
      },
    ],
    historicalInfluences: [
      'Osztrák-alpesi népi pásztorénekek és 6/8-os siciliana-pastorale hagyomány',
      'Michael Haydn salzburgi egyházzenei és népéneki stílusa',
      'Biedermeier polgári-templomi kórus- és gitárkíséretes házi muzsikálás',
    ],
    historicalLegacy:
      'A Stille Nacht több mint háromszáz nyelvre lefordítva az emberiség közös békehimnuszává vált (az 1914-es karácsonyi fegyverszünettől az UNESCO osztrák szellemi kulturális örökség listájáig), megmutatva a tiszta, egyszerű dallam időtlen erejét.',
    keyWorks: [
      {
        title: 'Csendes éj (Stille Nacht, heilige Nacht)',
        catalogOrYear: '1818 (szöveg: Joseph Mohr)',
        significance:
          'A világ egyik legismertebb és legtöbb nyelvre lefordított karácsonyi éneke.',
      },
      {
        title: 'Missa in D és halleini egyházi misék',
        catalogOrYear: '1835 - 1860',
        significance:
          'Klasszikus-biedermeier salzburgi templomi stílusban írt liturgikus művek.',
      },
      {
        title: 'Karácsonyi pásztormisék és német nyelvű egyházi énekek',
        catalogOrYear: '1810 - 1860',
        significance:
          'A salzburgi és felső-ausztriai vidéki kántorhagyomány élő dokumentumai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Franz_Xaver_Gruber',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Franz_Xaver_Gruber',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  telemann: {
    portrait: {
      fileName: 'telemann.jpg',
      altText:
        'Georg Philipp Telemann portréja (Valentin Daniel Preisler rézmetszete, 1750)',
      caption: 'Valentin Daniel Preisler metszete (1750)',
      creator: 'Valentin Daniel Preisler',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Telemann.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1681. március 14., Magdeburg',
    deathDateAndPlace: '1767. június 25., Hamburg',
    nationalityOrOrigin: 'Német (Magdeburg / Lipcse / Frankfurt / Hamburg)',
    majorCenters: [
      'Magdeburg',
      'Lipcse',
      'Eisenach',
      'Frankfurt am Main',
      'Hamburg',
    ],
    biographyNarrative:
      'Georg Philipp Telemann a késő barokk és a kora gáláns stílus (Empfindsamkeit) egyik legnagyobb formátumú és legtermékenyebb német mestere volt, akit saját korában még Johann Sebastian Bachnál és Georg Friedrich Händelnél is szélesebb körben ünnepeltek. Zenei tehetségét szinte teljesen autodidakta módon bontakoztatta ki: gyermekként több hangszeren megtanult játszani, majd lipcsei jogi tanulmányai közben 1702-ben megalapította a híres Collegium Musicumot, amelyet később Bach vezetett tovább.\n\nEisenachi udvari éveiben szoros, élethosszig tartó barátságot kötött Bachhal (ő lett Carl Philipp Emanuel Bach keresztapja), Händellel pedig már fiatalon Halléban találkozott és egész életében levelezett. 1712 és 1721 között Frankfurt am Main zeneigazgatójaként alkotta meg legismertebb hangszeres versenyműveit (köztük a D-dúr trombitaversenyt, TWV 51:D7), majd 1721-től 1767-ben bekövetkezett haláláig Hamburg öt főtemplomának zeneigazgatójaként és a hamburgi opera vezetőjeként több mint háromezer művet írt, köztük a hetvennyolc évesen komponált A pásztorok a betlehemi jászolnál (TWV 1:797) című költői karácsonyi kantátát.',
    biographyTimeline: [
      {
        period: '1681 - 1701',
        place: 'Magdeburg és Hildesheim',
        title: 'Autodidakta gyermekévek és első operakísérlet',
        detail:
          'Lelkészcsaládban született; szülei jogi pályára szánták, ám önszorgalomból megtanult hegedülni, fuvolázni, oboázni és csembalózni, és már 12 évesen operát komponált.',
      },
      {
        period: '1701 - 1712',
        place: 'Lipcse, Sorau és Eisenach',
        title: 'A Collegium Musicum alapítása és barátság Bachhal',
        detail:
          'Lipcsében megalapította a diákkoncertek Collegium Musicumát, Sorau (Żary) és Pless (Felső-Szilézia) udvarában (1705 - 1708) megismerte a lengyel-morva népzenét, majd Eisenachban udvari koncertmesterként szoros barátságot kötött J. S. Bachhal.',
      },
      {
        period: '1712 - 1721',
        place: 'Frankfurt am Main',
        title: 'Városi zeneigazgató és a D-dúr trombitaverseny',
        detail:
          'Frankfurtban kantátaciklusokat, zenekari szviteket és ragyogó hangszeres versenyműveket komponált, köztük a barokk clarino-irodalom alapkövét, a D-dúr trombitaversenyt (TWV 51:D7).',
        highlightsSalonWorkId: 'telemann-trumpet-d',
      },
      {
        period: '1721 - 1754',
        place: 'Hamburg és Párizs',
        title: 'Hamburg zenei vezetője, Tafelmusik és párizsi diadal',
        detail:
          'Hamburg öt főtemplomának zeneigazgatójaként megalkotta a Tafelmusik gyűjteményt, saját kiadóvállalkozást működtetett, és 1737-es párizsi útján a francia közönség is ünnepelte.',
      },
      {
        period: '1755 - 1767',
        place: 'Hamburg',
        title: 'Kései Empfindsamkeit és a 1759-es betlehemi pásztorkantáta',
        detail:
          'Hetvennyolc éves korában, a hétéves háború közepén komponálta Karl Wilhelm Ramler versére A pásztorok a betlehemi jászolnál (TWV 1:797) című lírai karácsonyi művét.',
        highlightsSalonWorkId: 'telemann-hirten',
      },
    ],
    historicalInfluences: [
      'Vegyes stílus (vermischter Geschmack): francia nyitány, olasz concerto és német ellenpont szintézise',
      'Közép-európai (lengyel és morva) népi táncritmika és hangszínvilág',
      'Késő 18. századi gáláns stílus és Empfindsamkeit (érzékeny stílus)',
    ],
    historicalLegacy:
      'Steven Zohn (2008) monográfiája rámutat, hogy Telemann a barokk és a bécsi klasszika közötti híd kulcsalakja volt: több mint háromezer művében páratlan hangszerismerettel, friss dallamossággal és közönségbarát formai leleménnyel készítette elő a modern koncertéletet.',
    keyWorks: [
      {
        title: 'Tafelmusik (Musique de table)',
        catalogOrYear: '1733 (3 sorozat)',
        significance:
          'A barokk kamara- és zenekari vegyes stílus enciklopédikus csúcsgyűjteménye.',
      },
      {
        title: 'D-dúr trombitaverseny',
        catalogOrYear: 'TWV 51:D7 (1714 körül)',
        significance:
          'A barokk clarino-natúrtrombita repertoárjának legnépszerűbb négytételes szólóversenyműve.',
      },
      {
        title: 'Die Hirten an der Krippe zu Bethlehem',
        catalogOrYear: 'TWV 1:797 (1759)',
        significance:
          'A késői Telemann költői, békét kérő karácsonyi oratórium-kantátája Karl Wilhelm Ramler szövegére.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Georg_Philipp_Telemann',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Georg_Philipp_Telemann',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  adam: {
    portrait: {
      fileName: 'adam.jpg',
      altText:
        'Adolphe Adam francia zeneszerző litográfia-portréja (Nicolas-Eustache Maurin, 1850 körül)',
      caption: 'Nicolas-Eustache Maurin litográfiája (1850 körül)',
      creator: 'Nicolas-Eustache Maurin',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Adolphe_Adam_by_Maurin.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1803. július 24., Párizs',
    deathDateAndPlace: '1856. május 3., Párizs',
    nationalityOrOrigin: 'Francia (Párizs)',
    majorCenters: ['Párizs', 'London', 'Szentpétervár', 'Roquemaure'],
    biographyNarrative:
      'Adolphe-Charles Adam a francia romantikus balettzene és a vígopera (opéra-comique) egyik legnépszerűbb 19. századi mestere, a Párizsi Konzervatórium későbbi zeneszerzés-professzora volt. Édesapja, Jean-Louis Adam zongoraprofesszor kezdetben ellenezte fia zenei pályáját, ám a fiatal Adolphe François-Adrien Boieldieu tanítványaként hamar kitűnt ragyogó dallamérzékével és színpadi ösztönével.\n\n1836-ban A lonjumeau-i postakocsis (Le postillon de Lonjumeau) című vígoperájával aratott európai sikert, 1841-ben pedig a Giselle című romantikus balettjével a klasszikus táncművészet egyik örök alapkövét alkotta meg (a vezérmotívumok korai balettbeli alkalmazásával). 1847-ben Placide Cappeau dél-franciaországi költő Minuit, chrétiens című versére komponálta meg a Cantique de Noël (O Holy Night) himnikus karácsonyi éneket, amelynek elsődleges Open Music Theory (Shaffer, Hughes, Moseley, 2014) tanpéldája a négy pontozott negyedű, hármas osztású 12/8-os összetett négyes metrum (compound quadruple), míg a „Till He appeared” mediáns (iii) érintése és a „Fall on your knees!” diatonikus párhuzamos moll fordulata (vi - iii - ii - vi) élénk kontrasztot ad a későbbi romantikus és kórusfeldolgozások névrokon modális keverésével (modal mixture: iv, ♭VI) szemben, együtt teremtve meg azt a katartikus ívet, amely John Sullivan Dwight angol fordításával és 1906-os történelmi rádióközvetítésével a világ egyik legünnepeltebb karácsonyi dallamává vált.',
    biographyTimeline: [
      {
        period: '1803 - 1829',
        place: 'Párizs',
        title: 'Párizsi Konzervatórium és Boieldieu műhelye',
        detail:
          'Zongorista apja ellenkezése dacára a Párizsi Konzervatóriumon Boieldieu tanítványa lett, és korai vígoperáival gyorsan meghódította a párizsi színházakat.',
      },
      {
        period: '1830 - 1841',
        place: 'Párizs, London és Szentpétervár',
        title: 'A postakocsis sikere és a Giselle (1841) világhíre',
        detail:
          '1836-ban bemutatta A lonjumeau-i postakocsist, majd 1841-ben a párizsi Operában diadalmaskodott a Giselle romantikus balettel.',
      },
      {
        period: '1847',
        place: 'Roquemaure és Párizs',
        title: 'A Cantique de Noël (O Holy Night) megszületése',
        detail:
          'Placide Cappeau Minuit, chrétiens című versére néhány nap alatt megkomponálta a Cantique de Noël ünnepi szólóénekét, amelyet 1847 karácsony estéjén mutattak be Roquemaure-ban.',
        highlightsSalonWorkId: 'adam-o-holy-night',
      },
      {
        period: '1849 - 1856',
        place: 'Párizs',
        title: 'Konzervatóriumi professzorság és kései színpadi művek',
        detail:
          '1849-től a Párizsi Konzervatórium zeneszerzéstanáraként tanította többek között Léo Delibes-et, és megírta A kalóz (Le corsaire) balett zenéjét; 1856-ban Párizsban hunyt el.',
      },
    ],
    historicalInfluences: [
      'Francia opéra-comique hagyomány (François-Adrien Boieldieu és Daniel Auber)',
      '19. századi párizsi romantikus balettdramaturgia és bel canto énekstílus',
      'Francia egyházi himnusz- és 12/8-os pasztorális énekhagyomány',
    ],
    historicalLegacy:
      'A Giselle balett a klasszikus táncszínpadok elmaradhatatlan alappillére maradt, a Cantique de Noël (O Holy Night) pedig másfél évszázada köti össze az operai szólóéneklést, a nagykórus-hagyományt és a karácsonyi ünnepkört világszerte.',
    keyWorks: [
      {
        title: 'Giselle (romantikus balett)',
        catalogOrYear: '1841',
        significance:
          'A romantikus klasszikus balettzene egyik legmaradandóbb remekműve, korai vezérmotívum-technikával.',
      },
      {
        title: 'Cantique de Noël (O Holy Night / Minuit, chrétiens)',
        catalogOrYear: '1847',
        significance:
          'A 19. századi karácsonyi repertoár egyik legdrámaibb, himnikus ívű szóló- és kóruséneke.',
      },
      {
        title: 'A lonjumeau-i postakocsis és A kalóz (Le corsaire)',
        catalogOrYear: '1836 / 1856',
        significance:
          'A francia vígopera és romantikus balett színgazdag, szellemes színpadi sikerdarabjai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Adolphe_Adam',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Adolphe_Adam',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  prokofiev: {
    portrait: {
      fileName: 'prokofiev.jpg',
      altText:
        'Szergej Prokofjev zeneszerző portréfotója (Bain News Service, 1918 körül)',
      caption: 'Bain News Service portréfotója (1918 körül)',
      creator: 'Bain News Service',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Sergei_Prokofiev_circa_1918_over_Chair_Bain.jpg',
      objectPosition: 'center 18%',
    },
    birthDateAndPlace: '1891. április 23., Szoncovka (Orosz Birodalom, ma Ukrajna)',
    deathDateAndPlace: '1953. március 5., Moszkva',
    nationalityOrOrigin: 'Orosz / szovjet',
    majorCenters: ['Szentpétervár', 'Párizs', 'New York', 'Moszkva'],
    biographyNarrative:
      'Szergej Szergejevics Prokofjev a 20. század egyik legnagyobb hatású orosz zeneszerzője, virtuóz zongoraművésze és karmestere volt, aki műveiben a sziporkázó neoklasszikus iróniát, a motorikus ritmikát és a szívbe markoló lírát egyesítette. Csodagyerekként már hétévesen komponált, majd a Szentpétervári Konzervatóriumban Rimszkij-Korszakov, Ljadov és Cserepnyin tanítványaként keltett feltűnést merész, „rossz hangokkal” teli, mégis kristálytiszta szerkezetű zongoraműveivel és az 1917-es Klasszikus szimfóniával.\n\nAz 1917-es forradalom után közel két évtizeden át Nyugaton (az Egyesült Államokban, Németországban és Párizsban) élt, ahol Szergej Gyagilev Orosz Balettje számára komponált, és világszerte koncertezett. 1936-ban végleg hazatért a Szovjetunióba; ekkor született legnépszerűbb szimfonikus meséje (Péter és a farkas), a monumentalitásával lenyűgöző Alekszandr Nyevszkij filmkantáta, az V. szimfónia, a Háború és béke opera, valamint a 20. századi balettirodalom egyik legnagyobb remekműve, a Rómeó és Júlia (op. 64, 1935 - 1936).\n\nProkofjev egyéni hangrendszere a klasszikus tonalitást váratlan félhangos elcsúszásokkal, modális-oktatonikus fordulatokkal és karakteres vezérmotívumokkal feszítette meg. 1953. március 5-én, Sztálin halálával pontosan egy napon hunyt el Moszkvában; életműve a zongora-, szimfonikus és balettrepertoár egyik legmaradandóbb oszlopa.',
    biographyTimeline: [
      {
        period: '1891 - 1914',
        place: 'Szoncovka és Szentpétervár',
        title: 'Csodagyermek-évek és a Szentpétervári Konzervatórium',
        detail:
          'Reinhold Glière magánnövendékeként, majd a Szentpétervári Konzervatóriumban Rimszkij-Korszakov és Ljadov irányításával tanult; I. zongoraversenyével elnyerte az Anton Rubinstein-díjat.',
      },
      {
        period: '1918 - 1935',
        place: 'New York és Párizs',
        title: 'Nyugati emigráció, operák és Gyagilev-balettek',
        detail:
          'Az Egyesült Államokban bemutatta A három narancs szerelme című operát, Párizsban pedig Gyagilev Orosz Balettje számára írt sikeres baletteket és megalkotta a III. zongoraversenyt.',
      },
      {
        period: '1935 - 1938',
        place: 'Moszkva és Brno',
        title: 'A Rómeó és Júlia balett (op. 64) és a hazatérés',
        detail:
          '1935-ben megkomponálta a Rómeó és Júlia nagybalettet és zenekari szvitjeit (benne a Lovagok táncával), 1936-ban végleg Moszkvába költözött, és megírta a Péter és a farkas szimfonikus mesét; a balett ősbemutatója 1938-ban Brnóban volt.',
        highlightsSalonWorkId: 'prokofiev-romeo-juliet',
      },
      {
        period: '1939 - 1953',
        place: 'Moszkva',
        title: 'Háborús szonáták, V. szimfónia és utolsó évei',
        detail:
          'A II. világháború éveiben születtek a VI-VIII. zongoraszonáták és a nagyszabású V. (B-dúr) szimfónia; a zsdanovi kultúrpolitikai támadások és betegsége ellenére haláláig alkotott.',
      },
    ],
    historicalInfluences: [
      'Orosz nemzeti és konzervatóriumi iskola (Rimszkij-Korszakov, Muszorgszkij, Csajkovszkij)',
      'Bécsi klasszikus formai tömörség (Haydn és Mozart szelleme a Klasszikus szimfóniában)',
      '20. századi oktatonikus-kromatikus harmóniavilág és Gyagilev párizsi balettesztétikája',
    ],
    historicalLegacy:
      'Prokofjev új életet lehelt a 20. századi balett-, zongora- és szimfonikus irodalomba: vezérmotívumokra épülő dramaturgiája, szarkasztikus-motorikus ritmikája és éneklő lírája a koncerttermektől a filmzenéig máig meghatározó hatású.',
    keyWorks: [
      {
        title: 'Rómeó és Júlia (balett és zenekari szvitek)',
        catalogOrYear: 'op. 64 (1935 - 1936)',
        significance:
          'A 20. század egyik legdrámaibb és legtöbbet játszott szimfonikus balettpartitúrája, a híres Lovagok táncával.',
      },
      {
        title: 'I. („Klasszikus”) és V. szimfónia',
        catalogOrYear: 'op. 25 (1917) / op. 100 (1944)',
        significance:
          'A neoklasszikus szellemű formai játékosság és a monumentális háborús szimfonizmus két csúcspontja.',
      },
      {
        title: 'Péter és a farkas',
        catalogOrYear: 'op. 67 (1936)',
        significance:
          'A világ legismertebb hangszerbemutató szimfonikus meséje, amelyben minden szereplőt önálló hangszer és motívum képvisel.',
      },
      {
        title: 'III. zongoraverseny és „Háborús” zongoraszonáták (VI-VIII.)',
        catalogOrYear: 'op. 26 (1921) / op. 82 - 84',
        significance:
          'A modern zongorairodalom legvirtuózabb és legdrámaibb sarokkövei.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sergei_Prokofiev',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Szergej_Szergejevics_Prokofjev',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  wagner: {
    portrait: {
      fileName: 'wagner.jpg',
      altText: 'Richard Wagner portréfotója (Franz Hanfstaengl, 1871)',
      caption: 'Franz Hanfstaengl portréfotója (München, 1871)',
      creator: 'Franz Hanfstaengl',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:RichardWagner.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1813. május 22., Lipcse',
    deathDateAndPlace: '1883. február 13., Velence',
    nationalityOrOrigin: 'Német (Szászország / Bajorország)',
    majorCenters: ['Lipcse', 'Drezda', 'Zürich', 'München', 'Bayreuth'],
    biographyNarrative:
      'Wilhelm Richard Wagner a 19. századi operatörténet és harmóniavilág legnagyobb forradalmára volt, aki saját librettóival, összművészeti (Gesamtkunstwerk) eszményével, végtelen dallamával és a vezérmotívum (Leitmotiv) rendszerével alapjaiban alakította át a nyugati zenét. Lipcsében született, korai operái (A bolygó hollandi, Tannhäuser, Lohengrin) már a drezdai udvari karmesteri években megalapozták hírnevét, mielőtt az 1849-es drezdai felkelésben való részvétele miatt több mint egy évtizedre svájci száműzetésbe kényszerült.\n\nZürichi száműzetésében, Mathilde Wesendonck iránti szenvedélye és Arthur Schopenhauer filozófiája hatására alkotta meg 1857 és 1859 között a Trisztán és Izolda (Tristan und Isolde, WWV 90) zenedrámát. A mű nyitó Trisztán-akkordja és a feloldást négy órán át késleltető kromatikus harmóniavezetés egyetlen csapásra megrengette a hagyományos dúr-moll tonalitást. II. Lajos bajor király pártfogása lehetővé tette a Trisztán 1865-ös müncheni ősbemutatóját, valamint a bayreuthi Festspielhaus felépítését, ahol 1876-ban bemutatták A Nibelung gyűrűje négyestés tetralógiáját.\n\nSzoros szellemi és családi kötelék fűzte Liszt Ferenchez (Liszt lánya, Cosima lett Wagner második felesége és a bayreuthi örökség őrzője). Wagner 1883-ban Velencében hunyt el; zenéje Brucknertől, Mahlertől és Richard Strausstól kezdve Debussyn és Schönbergen át egészen a modern filmzenéig beláthatatlan hatást gyakorolt.',
    biographyTimeline: [
      {
        period: '1813 - 1842',
        place: 'Lipcse, Riga és Párizs',
        title: 'Korai tanulóévek és A bolygó hollandi',
        detail:
          'Lipcsei színházi közegben nőtt fel; nélkülözéssel teli párizsi évei alatt formálódott ki romantikus operastílusa a Rienzi és A bolygó hollandi partitúráival.',
      },
      {
        period: '1843 - 1849',
        place: 'Drezda',
        title: 'Udvari karmester: Tannhäuser és Lohengrin',
        detail:
          'A drezdai udvari operaház karmestereként megírta a Tannhäusert és a Lohengrint (utóbbit száműzetése után barátja, Liszt Ferenc mutatta be 1850-ben Weimarban).',
      },
      {
        period: '1849 - 1865',
        place: 'Zürich, Velence és München',
        title: 'Száműzetés és a Trisztán és Izolda (WWV 90)',
        detail:
          'Svájci száműzetése alatt megkezdte A Nibelung gyűrűjét, majd 1857 - 1859-ben megalkotta a Trisztán és Izoldát; II. Lajos bajor király támogatásával 1865. június 10-én Münchenben Hans von Bülow vezényletével tartották a történelmi ősbemutatót.',
        highlightsSalonWorkId: 'wagner-tristan',
      },
      {
        period: '1872 - 1876',
        place: 'Bayreuth',
        title: 'A bayreuthi Festspielhaus és A Nibelung gyűrűje',
        detail:
          'Saját akusztikai és színpadi elképzelései szerint (rejtett zenekari árokkal) felépíttette a bayreuthi Ünnepi Játékok Házát, ahol 1876-ban elhangzott a teljes Ring-ciklus.',
      },
      {
        period: '1877 - 1883',
        place: 'Bayreuth és Velence',
        title: 'Parsifal és velencei halála',
        detail:
          '1882-ben Bayreuthban bemutatták utolsó színpadi szent játékát, a Parsifalt; 1883 februárjában a velencei Palazzo Vendramin-Calergiben hunyt el.',
      },
    ],
    historicalInfluences: [
      'Ludwig van Beethoven IX. szimfóniájának drámai nagyformája és Carl Maria von Weber romantikus operája',
      'Liszt Ferenc szimfonikus költeményeinek tematikus transzformációja és kromatikája',
      'Arthur Schopenhauer filozófiája és a germán-kelta középkori mitológia',
    ],
    historicalLegacy:
      'Wagner a modern zene egyik legnagyobb vízválasztója: a Trisztán-akkord kromatikája megnyitotta az utat a tonalitás 20. századi felbomlása felé, vezérmotívum-hálózata és szimfonikus zenekari dramaturgiája pedig nemcsak Mahler, Richard Strauss és Debussy zenéjét, hanem a 20 - 21. századi szimfonikus filmzenét is alapjaiban meghatározta.',
    keyWorks: [
      {
        title: 'Trisztán és Izolda (Előjáték és Szerelmi halál)',
        catalogOrYear: 'WWV 90 (1859 / bemutató: 1865)',
        significance:
          'A romantikus kromatika és a feloldatlan vágyakozás zenei csúcspontja, a modern harmóniatörténet fordulópontja.',
      },
      {
        title: 'A Nibelung gyűrűje (tetralógia)',
        catalogOrYear: 'WWV 86 (1848 - 1874)',
        significance:
          'Négyestés mitológiai zenedráma-ciklus (A Rajna kincse, A walkür, Siegfried, Az istenek alkonya), a vezérmotívum-technika legnagyobb monumentuma.',
      },
      {
        title: 'A nürnbergi mesterdalnokok',
        catalogOrYear: 'WWV 96 (1868)',
        significance:
          'Monumentális, polifóniával és derűs emberséggel teli német vígopera a művészetről és hagyományról.',
      },
      {
        title: 'Parsifal',
        catalogOrYear: 'WWV 111 (1882)',
        significance:
          'Bayreuth szent ünnepi színpadi játéka, rendkívüli lassú időkezeléssel és szimfonikus átszellemültséggel.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Richard_Wagner',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Richard_Wagner',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'richard-strauss': {
    portrait: {
      fileName: 'richard-strauss.jpg',
      altText:
        'Richard Strauss német zeneszerző és karmester portréfotója (ismeretlen olasz fotográfus)',
      caption: 'Archív portréfotó (ismeretlen olasz fotográfus)',
      creator: 'Ismeretlen olasz fotográfus',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Italian_Photographer_-_Portrait_of_Richard_Strauss_(1864-1949).jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1864. június 11., München',
    deathDateAndPlace: '1949. szeptember 8., Garmisch-Partenkirchen',
    nationalityOrOrigin: 'Német (Bajorország)',
    majorCenters: ['München', 'Weimar', 'Berlin', 'Bécs', 'Garmisch-Partenkirchen'],
    biographyNarrative:
      'Richard Georg Strauss a késő romantika és a 20. század elejének egyik legbriliánsabb szimfonikus hangszerelője, karmestere és operakomponistája volt. Münchenben született Franz Strauss, a bajor udvari zenekar híres szólókürtösének fiaként, így gyermekkora óta belülről ismerte a nagyzenekar minden hangszerének lehetőségeit. Bár kezdetben klasszikus-brahmsi szellemben indult, Meiningenben Hans von Bülow és Alexander Ritter hatására elköteleződött Liszt Ferenc és Richard Wagner programzenei öröksége mellett.\n\n1888 és 1898 között egymást követték káprázatos szimfonikus költeményei (Don Juan, Halál és megdicsőülés, Till Eulenspiegel, Imígyen szóla Zarathustra, Don Quixote, Egy hősi élet), amelyekben a nagyzenekar képes volt filozófiai eszméket, természeti jelenségeket és emberi jellemeket filmszerű plaszticitással megjeleníteni. Az 1896-os Imígyen szóla Zarathustra (Also sprach Zarathustra, op. 30) Nietzsche műve nyomán a C-dúr napkelte-fanfár és a H-dúr szellemi magasság feloldatlan bitonális feszültségét állítja szembe egymással.\n\nA századforduló után figyelme az opera felé fordult: a Salome (1905) és az Elektra (1909) expresszionista merészségét Hugo von Hofmannsthallal közös remekművei (A rózsalovag, Ariadné Naxos szigetén) követték. Élete alkonyán a Négy utolsó ének (1948) búcsúzó lírájával zárta le a nagy német romantikus hagyományt.',
    biographyTimeline: [
      {
        period: '1864 - 1885',
        place: 'München és Meiningen',
        title: 'Kürtös családi gyökerek és Hans von Bülow tanítványa',
        detail:
          'Apja, Franz Strauss müncheni szólókürtös mellett klasszikus alapokat kapott, majd Meiningenben Hans von Bülow asszisztenseként és utódjaként fordult a liszti-wagneri zenekari modernizmus felé.',
      },
      {
        period: '1888 - 1898',
        place: 'Weimar, München és Frankfurt',
        title: 'A szimfonikus költemények aranykora és a Zarathustra (1896)',
        detail:
          'A Don Juan, a Till Eulenspiegel és az 1896 novemberében Frankfurtban bemutatott Imígyen szóla Zarathustra (op. 30) világhírűvé tette briliáns hangszerelési művészetét.',
        highlightsSalonWorkId: 'strauss-zarathustra',
      },
      {
        period: '1905 - 1924',
        place: 'Drezda, Berlin és Bécs',
        title: 'Salome, Elektra, A rózsalovag és a Bécsi Állami Opera',
        detail:
          'A Salome és az Elektra drámai áttörése után Hugo von Hofmannsthallal megalkotta A rózsalovagot (1911), 1919 - 1924 között pedig a Bécsi Állami Operaház társigazgatójaként működött.',
      },
      {
        period: '1933 - 1949',
        place: 'Garmisch-Partenkirchen',
        title: 'Kései kamarazenekari és vokális összegzés',
        detail:
          'Élete utolsó éveiben a Metamorfózisok (1945) gyászzenéjével és a Négy utolsó ének (1948) átszellemült dallamaival búcsúzott az európai romantikától.',
      },
    ],
    historicalInfluences: [
      'Richard Wagner zenekari kromatikája és vezérmotívum-hálózata',
      'Liszt Ferenc és Hector Berlioz szimfonikus költemény-hagyománya',
      'Wolfgang Amadeus Mozart áttetsző dallamossága és Friedrich Nietzsche filozófiai költészete',
    ],
    historicalLegacy:
      'Richard Strauss a modern nagyzenekari hangszerelés és az utóromantikus opera egyik legfényesebb mestere: a Zarathustra 1902-es budapesti elhangzása személyesen ébresztette fel Bartók Béla szimfonikus alkotóerejét, a nyitó Napkelte-fanfár pedig Stanley Kubrick 2001: Űrodüsszeia című filmje révén az emberi civilizáció egyik legismertebb zenei jelképévé vált.',
    keyWorks: [
      {
        title: 'Imígyen szóla Zarathustra (Also sprach Zarathustra)',
        catalogOrYear: 'op. 30 (1896)',
        significance:
          'Nietzsche nyomán komponált filozófiai szimfonikus költemény, a C-dúr napkelte-fanfárral és a C/H bitonális zárókérdéssel.',
      },
      {
        title: 'Don Juan és Till Eulenspiegel vidám csínyjei',
        catalogOrYear: 'op. 20 (1888) / op. 28 (1895)',
        significance:
          'A zenekari virtuozitás, a hősies kürttémák és a szellemes zenei jellemábrázolás csúcsteljesítményei.',
      },
      {
        title: 'Salome, Elektra és A rózsalovag (operák)',
        catalogOrYear: '1905 / 1909 / 1911',
        significance:
          'A 20. századi német operaszínpad legnagyobb drámai és zenekari mesterművei.',
      },
      {
        title: 'Négy utolsó ének (Vier letzte Lieder)',
        catalogOrYear: '1948',
        significance:
          'Szopránra és zenekarra írt megrendítő őszi búcsúzás a romantikus dalhagyománytól.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Richard_Strauss',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Richard_Strauss',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'hans-zimmer': {
    portrait: {
      fileName: 'hans-zimmer.jpg',
      altText: 'Hans Zimmer német filmzeneszerző portréfotója (ColliderVideo)',
      caption: 'ColliderVideo portréfotója',
      creator: 'ColliderVideo',
      license: 'CC BY 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Hans-Zimmer-profile.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1957. szeptember 12., Frankfurt am Main',
    nationalityOrOrigin: 'Német (Frankfurt am Main / London / Los Angeles)',
    majorCenters: ['Frankfurt am Main', 'London', 'Los Angeles'],
    biographyNarrative:
      'Hans Florian Zimmer a kortárs filmzene egyik legbefolyásosabb és legszélesebb körben hallgatott német zeneszerzője, aki a klasszikus szimfonikus zenekart, a katedrálisorgonát, az elektronikus szintetizátorokat és a minimalista ostinato-építkezést egyetlen monumentális hangzásvilággá olvasztotta össze. Pályáját az 1970-es és 1980-as években Londonban, szintetizátor-programozóként és pop-rock billentyűsként (többek között a The Buggles együttesben) kezdte, majd Stanley Myers brit filmzeneszerző mellett sajátította el a szimfonikus hangszerelés mesterségét.\n\nAz 1988-as Esőember (Rain Man) után Hollywood meghatározó alkotójává vált: kétszeres Oscar-díjas (Az oroszlánkirály, 1994; Dűne, 2021), többszörös Grammy- és Golden Globe-díjas művész, a Gladiátor, A Karib-tenger kalózai, A sötét lovag és az Eredet zenéjének szerzője. Munkamódszere a hangszín-kutatást (sound design) helyezi a kompozíció középpontjába: minden filmhez egyedi hangszeres „hangszíntérképet” teremt.\n\nChristopher Nolan 2014-es Csillagok között (Interstellar) című sci-fi drámájához Zimmer egyetlen oldalnyi, személyes apa-lánya vallomás alapján írta meg a főtémát, mielőtt a film forgatókönyvét elolvasta volna. A mű hangzását a londoni Temple Church 1926-os Harrison & Harrison templomi orgonája (Roger Sayer közreműködésével), a 60 tagú vonóskar és a hipnotikus, növekvő minimalista arpeggio-rétegek teszik a 21. századi szimfonikus és orgonairodalom egyik legikonikusabb darabjává.',
    biographyTimeline: [
      {
        period: '1957 - 1987',
        place: 'Frankfurt am Main és London',
        title: 'Szintetizátoros kísérletek és londoni filmzenei tanulóévek',
        detail:
          'Autodidakta billentyűsként és elektronikus hangkísérletezőként indult Londonban, majd Stanley Myers társaként egyesítette a szimfonikus zenekart a modern stúdiótechnikával.',
      },
      {
        period: '1988 - 2005',
        place: 'Los Angeles',
        title: 'Esőember, Az oroszlánkirály és a Gladiátor világsikere',
        detail:
          'Az oroszlánkirály (1994) meghozta első Oscar-díját, a Gladiátor (2000) és A Karib-tenger kalózai pedig új korszakot nyitott a modern epikus filmzenében.',
      },
      {
        period: '2005 - 2017',
        place: 'Los Angeles és London',
        title: 'Christopher Nolan-korszak és a Csillagok között (Interstellar, 2014)',
        detail:
          'A sötét lovag-trilógia és az Eredet után a 2014-es Csillagok között (Interstellar) katedrálisorgonás, posztminimalista szimfonikus partitúrájával új generációkhoz hozta közel az orgona és a nagyzenekar erejét.',
        highlightsSalonWorkId: 'zimmer-interstellar',
      },
      {
        period: '2018 - jelenleg',
        place: 'Los Angeles és nemzetközi koncertturnék',
        title: 'Dűne (második Oscar-díj) és világkörüli arénakoncertek',
        detail:
          'A Dűne (2021) zenéjéért elnyerte második Oscar-díját, miközben nagyszabású élő szimfonikus turnéival (köztük teltházas budapesti fellépésekkel) tölti meg Európa és Amerika legnagyobb koncerttermeit.',
      },
    ],
    historicalInfluences: [
      'Johann Sebastian Bach orgonairodalma és a templomi orgona akusztikai tere',
      'Philip Glass és az amerikai minimalizmus repetitív arpeggio-építkezése',
      'Késő romantikus szimfonikus dramaturgia (Wagner, Holst, Ennio Morricone) és elektronikus hangtervezés',
    ],
    historicalLegacy:
      'Hans Zimmer megváltoztatta a 21. századi szimfonikus hallgatás kultúráját: az Interstellar orgonás-vonós partitúrájával bebizonyította, hogy a klasszikus katedrálisorgona, a minimalista ostinato és a modern filmzenei dramaturgia milliós közönséget képes megszólítani a hangversenytermekben is.',
    keyWorks: [
      {
        title: 'Csillagok között (Interstellar) szimfonikus szvit',
        catalogOrYear: '2014',
        significance:
          'Templomi orgonára, vonósokra és zongorára épülő kozmikus, intim és epikus partitúra a Cornfield Chase, a Day One és a No Time for Caution tételekkel.',
      },
      {
        title: 'Az oroszlánkirály és a Gladiátor',
        catalogOrYear: '1994 / 2000',
        significance:
          'Világzenei kórusokat és nagyzenekari eposzt egyesítő mérföldkövek (előbbi Oscar-díjas).',
      },
      {
        title: 'Eredet (Inception) és Dűne (Dune)',
        catalogOrYear: '2010 / 2021',
        significance:
          'Az idő-manipuláció, a rézfúvós hangszín-architektúra és a szimfonikus-elektronikus hibrid hangzás 21. századi csúcspontjai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hans_Zimmer',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Hans_Zimmer',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  rachmaninoff: {
    portrait: {
      fileName: 'rachmaninoff.jpg',
      altText:
        'Szergej Rahmanyinov zongoraművész és zeneszerző portréfotója (Kubey-Rembrandt Studios)',
      caption: 'Kubey-Rembrandt Studios portréfotója (restaurált archív felvétel)',
      creator: 'Kubey-Rembrandt Studios',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Sergei_Rachmaninoff,_pianist_(SAYRE_1608)_(restored).jpg',
      objectPosition: 'center 18%',
    },
    birthDateAndPlace:
      '1873. április 1., Szemjonovo (Novgorodi kormányzóság, Orosz Birodalom)',
    deathDateAndPlace: '1943. március 28., Beverly Hills (Kalifornia, USA)',
    nationalityOrOrigin: 'Orosz (később amerikai)',
    majorCenters: ['Moszkva', 'Drezda', 'New York', 'Luzern', 'Beverly Hills'],
    biographyNarrative:
      'Szergej Vasziljevics Rahmanyinov az orosz késő romantika utolsó nagy mestere, a 20. század egyik legzseniálisabb zongoravirtuóza és kiváló karmestere volt. A Moszkvai Konzervatóriumban Nyikolaj Zverev, Alekszandr Ziloti, Szergej Tanyejev és Anton Arenszkij növendékeként, Pjotr Iljics Csajkovszkij személyes pártfogásával diplomázott nagy aranyéremmel 1892-ben. Még abban az évben, mindössze tizenkilenc éves korában írta meg a Morceaux de fantaisie (op. 3) ciklus 2. darabját, a cisz-moll prelűdöt, amelynek mély orosz harangzúgása egyetlen csapásra világhírűvé tette nevét.\n\nAz I. szimfónia 1897-es kudarca súlyos alkotói válságba sodorta, amelyből Nyikolaj Dahl orvos kezelésének segítségével a halhatatlan II. (c-moll) zongoraverseny (1901) diadalával emelkedett ki. A moszkvai Bolsoj Színház karmestereként, majd drezdai alkotói éveiben született a II. szimfónia, a III. zongoraverseny, A holtak szigete és az ortodox kórusművészet csúcsát jelentő Virrasztás (op. 37).\n\nAz 1917-es orosz forradalom után családjával örökre emigrációba vonult: Európában és az Egyesült Államokban legendás koncertzongoristaként tartotta el szeretteit, miközben ritkább, de annál sűrűbb kései remekműveket alkotott (Paganini-rapszódia, III. szimfónia, Szimfonikus táncok). 1943-ban Kaliforniában hunyt el; zenéje a végtelen orosz dallamosság, a harangszerű zongorahangzás és a mély nosztalgia megtestesítője.',
    biographyTimeline: [
      {
        period: '1873 - 1892',
        place: 'Szentpétervár és Moszkva',
        title: 'A Moszkvai Konzervatórium aranyérme és a cisz-moll prelűd (op. 3 No. 2)',
        detail:
          'Tizenkilenc évesen nagy aranyéremmel végzett a Moszkvai Konzervatóriumban, majd 1892 őszén bemutatta a Morceaux de fantaisie cisz-moll prelűdjét, amely egész életében legkeresettebb ráadásdarabja maradt.',
        highlightsSalonWorkId: 'rachmaninoff-op3-2',
      },
      {
        period: '1897 - 1901',
        place: 'Szentpétervár és Moszkva',
        title: 'Alkotói válság és újjászületés a II. zongoraversennyel',
        detail:
          'Az I. szimfónia sikertelen bemutatója után három évig alig komponált; 1901-ben a c-moll II. zongoraverseny diadalmas premierjével tért vissza.',
      },
      {
        period: '1904 - 1915',
        place: 'Moszkva és Drezda',
        title: 'Bolsoj karmesterség, III. zongoraverseny és a Virrasztás',
        detail:
          'A Bolsoj Színház karmestereként, majd Drezdában és nyári ivanovkai birtokán megalkotta a II. szimfóniát, a d-moll III. zongoraversenyt, a prelűdsorozatokat (op. 23, op. 32) és a Virrasztást.',
      },
      {
        period: '1917 - 1933',
        place: 'New York és Európa',
        title: 'Emigráció és világhírű zongorista-pálya',
        detail:
          'Az 1917-es forradalom után elhagyta Oroszországot; a 20. század egyik legnagyobb koncertzongoristájaként bejárta Amerikát és Európát (több alkalommal Budapesten is fellépve).',
      },
      {
        period: '1934 - 1943',
        place: 'Luzern (Villa Senar) és Beverly Hills',
        title: 'Paganini-rapszódia és a Szimfonikus táncok',
        detail:
          'Svájci villájában megírta a Rapszódia egy Paganini-témára (1934) és a III. szimfónia partitúráját, majd amerikai búcsúműveként az 1940-es Szimfonikus táncokat.',
      },
    ],
    historicalInfluences: [
      'Pjotr Iljics Csajkovszkij lírai szimfonizmusa és orosz romantikus dallamvezetése',
      'Az orosz ortodox egyházi ének (znamennyij raszpev), a Dies irae szekvencia és a harangzúgás akusztikája',
      'Liszt Ferenc és Frédéric Chopin virtuóz romantikus zongoratechnikája',
    ],
    historicalLegacy:
      'Rahmanyinov zongoraművei (a cisz-moll prelűdtől a II. és III. zongoraversenyig) a romantikus billentyűs irodalom legmélyebben szeretett oszlopai, saját korai lemezfelvételei pedig pótolhatatlan hiteles források az orosz romantikus rubato és akkord-hangszín művészetéről.',
    keyWorks: [
      {
        title: 'cisz-moll prelűd (Morceaux de fantaisie)',
        catalogOrYear: 'op. 3 No. 2 (1892)',
        significance:
          'A szerző világhírét megalapozó háromrészes harang-prelűd, négy sorra írt monumentális fortissimo visszatéréssel.',
      },
      {
        title: 'II. (c-moll) és III. (d-moll) zongoraverseny',
        catalogOrYear: 'op. 18 (1901) / op. 30 (1909)',
        significance:
          'A romantikus versenyműirodalom legikonikusabb lírai és virtuóz csúcspontjai.',
      },
      {
        title: 'Rapszódia egy Paganini-témára',
        catalogOrYear: 'op. 43 (1934)',
        significance:
          'Huszonnégy variáció zongorára és zenekarra, a híres 18. inverziós variációval és a Dies irae motívummal.',
      },
      {
        title: 'Virrasztás (Vszenoscsnoje bgyenyije) és Szimfonikus táncok',
        catalogOrYear: 'op. 37 (1915) / op. 45 (1940)',
        significance:
          'Az a cappella orosz ortodox kórusművészet és a kései szimfonikus összegzés remekművei.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sergei_Rachmaninoff',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Szergej_Vasziljevics_Rahmanyinov',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'hurrian-scribe': {
    portrait: {
      fileName: 'hurrian-scribe.jpg',
      altText:
        'Mezopotámiai királyi líra régészeti emléke Urból, az ugariti királyi írnok zenei hagyományának jelképe',
      caption: 'Ókori mezopotámiai líra (Ur, Wikimedia Commons)',
      creator: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Ur_lyre.jpg',
      objectPosition: 'center 32%',
    },
    birthDateAndPlace: 'Kr. e. 1450 körül, Ugarit (Rász Samra, Szíria)',
    deathDateAndPlace: 'Kr. e. 1380 körül, Ugarit királyi udvara',
    nationalityOrOrigin: 'Hurri / Ugariti (Ókori Közel-Kelet)',
    majorCenters: ['Ugarit (Rász Samra)', 'Babilon', 'Nippur', 'Ur'],
    biographyNarrative:
      'A 6. számú hurri himnusz (h.6) szerzője és lejegyzője a késő bronzkori Ugarit (a mai Szíria Földközi-tengeri partvidéke) kozmopolita királyi udvarában működött Kr. e. 1400 körül. Az ékírásos agyagtábla kolofonja két nevet is megőrzött: Ammurabi írnokot és Tapšiḫuni nevét (aki a dallam szerzője vagy előadója lehetett), egy olyan művelt udvari közegben, ahol a hurri, az akkád-babiloni és az ugariti kultúra termékenyen fonódott össze.\n\nA babiloni zeneelméleti hagyomány már évszázadokkal korábban matematikai pontossággal megnevezte a kilenchúros líra (sammû) hétfokú diatonikus hangolásait és hangközeit. Az ugariti írnok ezt az évezredes babiloni rendszert használta fel arra, hogy Nikkal holdistennőhöz szóló hurri kultikus éneket rögzítsen agyagba, megalkotva az emberiség legkorábbi fennmaradt, közel teljes kottás zeneművét.',
    biographyTimeline: [
      {
        period: 'Kr. e. 1800 - 1500',
        place: 'Nippur, Ur és Babilon',
        title: 'A babiloni hétfokú hangolási rendszer kialakulása',
        detail:
          'Óbabiloni ékírásos táblák (köztük a CBS 10996 és a U.7/80) rögzítik a kilenchúros líra hét diatonikus hangolását és a hangköznevek pontos rendszerét.',
      },
      {
        period: 'Kr. e. 1400 körül',
        place: 'Ugarit királyi palotája (Rász Samra)',
        title: 'A 6. számú hurri himnusz (h.6) agyagba vésése',
        detail:
          'Ammurabi írnok a nid qabli hangolású, Nikkal holdistennőhöz szóló zaluzi himnuszt ékírással rögzíti az RS 15.30+15.49+17.387 agyagtáblán.',
        highlightsSalonWorkId: 'hurrian-hymn-h6',
      },
      {
        period: '1950 - 1955',
        place: 'Rász Samra (Szíria) és Damaszkusz',
        title: 'Az ugariti kottatöredékek régészeti feltárása',
        detail:
          'Francia régészek Claude Schaeffer vezetésével feltárják a 36 hurri zenei agyagtábla-töredéket, köztük az egyetlen közel teljes darabot, a h.6-ot.',
      },
      {
        period: '1974 - 2022',
        place: 'Berkeley, Oxford és nemzetközi műhelyek',
        title: 'A 3400 éves kotta megfejtése és élő hangzása',
        detail:
          'Anne Draffkorn Kilmer, Martin L. West, Richard Dumbrill és Jay Rahn kutatásai nyomán újra megszólal az emberiség legkorábbi lejegyzett dala.',
      },
    ],
    historicalInfluences: [
      'A sumér-babiloni templomi énekművészet és az uri királyi lírák hangszeres kultúrája',
      'Az óbabiloni hétfokú diatonikus hangolás-elmélet (nid qabli, išartum, qablītum)',
      'A kelet-mediterrán hurri-ugariti holdistennő-kultusz (Nikkal tisztelete)',
    ],
    historicalLegacy:
      'Az ugariti királyi írnok agyagtáblája döntő bizonyítéka annak, hogy a hétfokú diatonikus zenei gondolkodás nem az ókori görögöknél született a semmiből, hanem legalább ezer évvel korábban már kiforrott elmélettel virágzott Mezopotámiában és Szíriában.',
    keyWorks: [
      {
        title: '6. számú hurri himnusz Nikkal istennőhöz (h.6)',
        catalogOrYear: 'RS 15.30+15.49+17.387 (Kr. e. 1400 körül)',
        significance:
          'A világ legrégebbi közel teljes fennmaradt kottás zeneműve, hurri szöveggel és babiloni hangköz-jelöléssel.',
      },
      {
        title: 'Ugariti hurri kottatöredékek (h.1 - h.36)',
        catalogOrYear: 'Kr. e. 14. század',
        significance:
          'Töredékes agyagtáblák sora, amelyek ugyanannak a királyi zenei műhelynek a liturgikus repertoárját dokumentálják.',
      },
      {
        title: 'Babiloni hangolási tábla (U.7/80)',
        catalogOrYear: 'Kr. e. 18. század (Ur)',
        significance:
          'A hurri himnusz megfejtésének kulcsa: a hét diatonikus líra-hangolás körkörös áthangolási rendszere.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hurrian_songs',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Hurri_himnusz',
    wikipediaAttribution:
      'Életrajzi és történeti adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  mesomedes: {
    portrait: {
      fileName: 'mesomedes.jpg',
      altText:
        'Szeikilosz márvány síroszlopának görög betűkottás felirata, a görög-római császárkor hiteles zenei emléke',
      caption: 'Szeikilosz sírfeliratának kottarészlete (Artem.G)',
      creator: 'Artem.G',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Seikilos_epitaph_02.jpg',
      objectPosition: 'center 30%',
    },
    birthDateAndPlace: 'Kr. u. 90 körül, Kréta (Római Birodalom)',
    deathDateAndPlace: 'Kr. u. 150 körül, Róma (Antoninus Pius uralkodása)',
    nationalityOrOrigin: 'Görög-római (Kréta / Tralleisz / Róma)',
    majorCenters: ['Róma (Hadrianus udvara)', 'Kréta', 'Tralleisz (Kis-Ázsia)'],
    biographyNarrative:
      'Krétai Meszomédész (Kr. u. 2. század) a római császárkor legismertebb, kottás művekkel fennmaradt költő-zeneszerzője volt: felszabadított rabszolgaként (libertus) került Hadrianus római császár közvetlen udvari körébe, ahol kitharával kísért görög himnuszokat szerzett, köztük a császár kegyeltje, Antinoosz emlékére írt dicsőítő énekeket. Munkásságát még Antoninus Pius és később Caracalla császár is nagyra becsülte, síremléket állíttatva neki.\n\nA Szalonban Meszomédész himnuszai szoros párban állnak kortársa, a kis-ázsiai Tralleiszben élt Szeikilosz márvány síroszlopával (Kr. u. 1 - 2. század): együtt képviselik a Római Birodalom császárkorának hitelesen kottázott görög-római zenei világát. Amikor 1581-ben Vincenzo Galilei kinyomtatta Meszomédész himnuszait Firenzében, közvetlenül ezzel lobbantotta lángra az ókori zene iránti rajongást és az opera születését.',
    biographyTimeline: [
      {
        period: 'Kr. u. 1 - 2. század',
        place: 'Tralleisz (Római Kis-Ázsia)',
        title: 'Szeikilosz márvány síroszlopának felállítása',
        detail:
          'Szeikilosz az élet rövidségét és derűs megélését hirdető négysoros görög dalt vés márványba pontos vokális betűkottával és ritmusjelekkel.',
        highlightsSalonWorkId: 'greco-roman-seikilos-mesomedes',
      },
      {
        period: 'Kr. u. 117 - 138',
        place: 'Róma és Tivoli (Hadrianus udvara)',
        title: 'Meszomédész császári udvari kithara-énekese és költője',
        detail:
          'Hadrianus császár udvarában megszületnek a Múzsához, Hélioszhoz és Nemesziszhez írt kottázott himnuszok.',
      },
      {
        period: 'Kr. u. 138 - 161',
        place: 'Róma',
        title: 'Antoninus Pius császár évei és késő antik hírnév',
        detail:
          'Antoninus Pius mérsékli Meszomédész császári évjáradékát, ám himnuszai évszázadokon át népszerűek maradnak és bizánci kéziratokba másolódnak.',
      },
      {
        period: '1581 és 1883',
        place: 'Firenze és Aydın (Tralleisz)',
        title: 'Galilei nyomtatott kiadása és a Szeikilosz-oszlop felfedezése',
        detail:
          'Vincenzo Galilei 1581-ben publikálja Meszomédészt, 1883-ban pedig előkerül a Szeikilosz-sírfelirat, teljes képet adva az antik görög-római dallamvilágról.',
      },
    ],
    historicalInfluences: [
      'A klasszikus görög kitharódia és az ókori görög zeneelmélet (Arisztoxenosz, Ptolemaiosz)',
      'A görög vokális és hangszeres betűkotta-rendszer (alüpioszi táblázatok)',
      'A hadrianusi római császári udvar hellenista művészeti és filozófiai köre',
    ],
    historicalLegacy:
      'Meszomédész himnuszai és Szeikilosz sírfelirata az egyetlen közvetlen, kottával hitelesített hanghidunk a római császárkor élő énekkultúrájához, amely 1581-ben a firenzei Camerata révén még az európai opera megszületését is inspirálta.',
    keyWorks: [
      {
        title: 'Szeikilosz sírfelirata (Hoszón dzész, phainu)',
        catalogOrYear: 'Kr. u. 1 - 2. század (Tralleisz)',
        significance:
          'A világ legrégebbi teljes terjedelmében és pontos ritmussal fennmaradt zeneműve, kőbe vésve.',
      },
      {
        title: 'Himnusz a Múzsához és Himnusz Hélioszhoz (Meszomédész)',
        catalogOrYear: 'Kr. u. 2. század (Róma)',
        significance:
          'Hadrianus császár udvarában keletkezett, kéziratos görög kottával megmaradt kithara-himnuszok.',
      },
      {
        title: 'Himnusz Nemesziszhez (Meszomédész)',
        catalogOrYear: 'Kr. u. 2. század (Róma)',
        significance:
          'A sors és igazságosság istennőjéhez szóló, szigorú anapesztikus lejtésű római császárkori ének.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Mesomedes',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Szeikilosz_s%C3%ADrfelirata',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  hildegard: {
    portrait: {
      fileName: 'hildegard.jpg',
      altText:
        'Bingeni Szent Hildegárd középkori kódexminiatúrája (Meister des Hildegardis-Codex)',
      caption: 'Középkori miniatúra a Hildegárd-kódexből',
      creator: 'Meister des Hildegardis-Codex',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Meister_des_Hildegardis-Codex_004.jpg',
      objectPosition: 'center 24%',
    },
    birthDateAndPlace: '1098 körül, Bermersheim vor der Höhe (Rajna-vidék)',
    deathDateAndPlace: '1179. szeptember 17., Rupertsberg (Bingen mellett)',
    nationalityOrOrigin: 'Német (Rajna-vidék, Német-római Birodalom)',
    majorCenters: ['Disibodenberg', 'Rupertsberg (Bingen)', 'Eibingen', 'Mainz'],
    biographyNarrative:
      'Bingeni Szent Hildegárd a középkor egyik legrendkívülibb polihisztora: bencés apátnő, misztikus látnok, természettudós, gyógyító, teológus, költő és az európai zenetörténet első név szerint nagy életművel ismert zeneszerzője. Gyermekkorától kezdve látomásokat élt át, amelyeket „az élő fény” sugallataként írt le; nyolcéves korában került a disibodenbergi kolostorba Jutta von Sponheim mellé, akinek halála után, 1136-ban a közösség vezetője lett.\n\n1150 körül merész önállósággal megalapította saját női kolostorát a Bingen melletti Rupertsbergen, majd Eibingenben is. A Symphonia armonie celestium revelationum gyűjteményében fennmaradt 77 liturgikus éneke (köztük az O ignis Spiritus Paracliti) és az Ordo Virtutum erkölcsdrámája egyedülálló zenei világot képvisel: dallamai gyakran két és fél oktávot is átívelnek, szinte felrobbantva a hagyományos gregorián ének kereteit. 2012-ben XVI. Benedek pápa az egyháztanítók sorába emelte.',
    biographyTimeline: [
      {
        period: '1098 - 1136',
        place: 'Bermersheim és Disibodenberg',
        title: 'Kolostori neveltetés és a disibodenbergi elöljáróság',
        detail:
          'Nemes rajnai családból került a bencés kolostorba; Jutta von Sponheim mellett elsajátította a latin liturgiát, a zsoltáréneklést és a gyógynövénytant.',
      },
      {
        period: '1141 - 1151',
        place: 'Disibodenberg és Trier',
        title: 'A Scivias látomáskönyv és III. Jenő pápa elismerése',
        detail:
          'Clairvaux-i Szent Bernát támogatásával III. Jenő pápa nyilvánosan felolvastatta látomásait a trieri zsinaton, elismerve írói és prófétai küldetését.',
      },
      {
        period: '1150 - 1165',
        place: 'Rupertsberg (Bingen)',
        title: 'Saját kolostor alapítása, a Symphonia és az O ignis Spiritus Paracliti',
        detail:
          'Önálló női bencés apátságában születtek szárnyaló látomásos szekvenciái, antifónái és az Ordo Virtutum zenés erkölcsdrámája.',
        highlightsSalonWorkId: 'hildegard-o-ignis',
      },
      {
        period: '1165 - 1179',
        place: 'Eibingen, Mainz és prédikációs utak',
        title: 'Négy prédikációs körút, levelezés császárokkal és a Riesencodex',
        detail:
          'Idős korában is bejárta a Rajna-vidéket, levelezett Barbarossa Frigyessel és pápákkal; halála után összegyűjtötték hatalmas életművét a wiesbadeni Riesencodexben.',
      },
    ],
    historicalInfluences: [
      'A nyugati bencés gregorián liturgia és a német-rajnai kolostori szekvencia-hagyomány',
      'Boethius és a középkori egyházatyák szférák zenéje (musica mundana) kozmológiája',
      'Saját látomásos költészete és a Szentlélek éltető erejének (viriditas) teológiája',
    ],
    historicalLegacy:
      'Hildegárd merész, nagy hangterjedelmű, extatikus dallamvilága nyolcszáz év távlatából is páratlanul személyes hang a középkori egyszólamú zenében, és a 20. század végi régizenei reneszánsz egyik legnagyobb felfedezése lett.',
    keyWorks: [
      {
        title: 'O ignis Spiritus Paracliti (szekvencia)',
        catalogOrYear: 'Symphonia (1150-es évek)',
        significance:
          'A Szentlélek tüzéhez szóló látomásos, hatalmas ívű egyszólamú remekmű a Symphonia gyűjteményből.',
      },
      {
        title: 'Ordo Virtutum (Az erények játéka)',
        catalogOrYear: '1151 körül',
        significance:
          'A zenetörténet legkorábbi fennmaradt szerzői zenés erkölcsdrámája, 82 dallammal (amelyben egyedül az Ördög képtelen énekelni).',
      },
      {
        title: 'Symphonia armonie celestium revelationum',
        catalogOrYear: '1150 - 1175 körül',
        significance:
          '77 antifónából, himnuszból, responzóriumból és szekvenciából álló monumentális liturgikus ciklus.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hildegard_of_Bingen',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Bingeni_Szent_Hildeg%C3%A1rd',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  perotin: {
    portrait: {
      fileName: 'perotin.jpg',
      altText:
        'A párizsi Notre-Dame székesegyház középkori ábrázolása (Jean Fouquet miniatúrája), Pérotin működésének színhelye',
      caption: 'A párizsi Notre-Dame Jean Fouquet miniatúráján (15. sz.)',
      creator: 'Jean Fouquet',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:La_Descente_du_Saint-Esprit.jpg',
      objectPosition: 'center 30%',
    },
    birthDateAndPlace: '1160 körül, Párizs (Francia Királyság)',
    deathDateAndPlace: '1230 körül, Párizs',
    nationalityOrOrigin: 'Francia (Párizs, Notre-Dame iskola)',
    majorCenters: ['Párizs (Notre-Dame székesegyház)', 'Île-de-France'],
    biographyNarrative:
      'Pérotin (latinul Magister Perotinus Magnus, azaz „Nagy Pérotin mester”) a párizsi Notre-Dame iskola legnagyobb zeneszerzője volt, aki a 12. és 13. század fordulóján forradalmasította az európai többszólamúságot. Nevét és műveit elsősorban egy 1275 körül Párizsban tanult angol diák, a zenetörténetben Anonymus IV néven ismert szerző értekezése őrizte meg, aki kiemelte, hogy Pérotin elődje, Léonin kétszólamú organumait (a Magnus Liber Organit) továbbfejlesztette, rövidítette és sokkal pontosabb ritmikai szakaszokkal (clausulákkal) gazdagította.\n\nOdo de Sully párizsi püspök 1198-as és 1199-es rendelkezései nyomán Pérotin megalkotta a zenetörténet első monumentális három- és négyszólamú kompozícióit: az 1198 karácsonyára írt Viderunt omnes és az 1199-es Sederunt principes quadruplumokat. Ahogy a gótikus Notre-Dame katedrális kőboltívei az égbe emelkedtek, úgy feszítette meg Pérotin is az időt és a hangteret: a végtelenül lassú gregorián tenor felett három ragyogó, ritmikusan pulzáló szólam sző szédítő építményt.',
    biographyTimeline: [
      {
        period: '1160 - 1185 körül',
        place: 'Párizs',
        title: 'Tanulóévek az épülő Notre-Dame énekiskolájában',
        detail:
          'A korai gótikus párizsi katedrális és egyetem intellektuális központjában elsajátította Léonin kétszólamú organum-művészetét.',
      },
      {
        period: '1190 - 1198',
        place: 'Párizs (Notre-Dame)',
        title: 'A Magnus Liber Organi korszerűsítése és a ritmusmóduszok',
        detail:
          'Új, feszesebb discantus-clausulákkal modernizálta Léonin két- és háromszólamú liturgikus gyűjteményét.',
      },
      {
        period: '1198 - 1199',
        place: 'Párizs (Notre-Dame)',
        title: 'A négyszólamú Viderunt omnes és Sederunt principes csúcsa',
        detail:
          'Odo de Sully püspök felkérésére megalkotta az európai zenetörténet első fennmaradt négyszólamú (quadruplum) remekműveit.',
        highlightsSalonWorkId: 'perotin-viderunt-omnes',
      },
      {
        period: '1200 - 1230 körül',
        place: 'Párizs',
        title: 'Háromszólamú organumok, conductusok és európai hatás',
        detail:
          'Művei Skóciától Itáliáig (W1, W2 és a firenzei F kódex) elterjedtek, megalapozva a 13. századi Ars Antiqua és motettaművészet nyelvét.',
      },
    ],
    historicalInfluences: [
      'Magister Léonin kétszólamú párizsi organum-stílusa (Magnus Liber Organi)',
      'A római-párizsi gregorián graduálék és alleluiák (mint szerkezeti tenor-alapok)',
      'A középkori skolasztikus aránytan és a gótikus katedrálisépítészet szimmetriája',
    ],
    historicalLegacy:
      'Pérotin a nyugati többszólamúság első nagy építésze: ő mutatta meg, hogy három és négy önálló énekszólam pontos, ismétlődő ritmikai rendszerben (modális ritmika) képes tízperces, katedrális-léptékű formákat összefogni. Hatása a 20. századi minimalizmusig (Steve Reich!) nyúlik.',
    keyWorks: [
      {
        title: 'Viderunt omnes (Organum quadruplum)',
        catalogOrYear: '1198. karácsony',
        significance:
          'A zenetörténet első monumentális négyszólamú kompozíciója, karácsonyi graduálé-tenor felett.',
      },
      {
        title: 'Sederunt principes (Organum quadruplum)',
        catalogOrYear: '1199. Szent István első vértanú ünnepe',
        significance:
          'A Viderunt omnes párja: négy szólamú ünnepi organum, ragyogó hangkeresztezésekkel és csereszólamokkal.',
      },
      {
        title: 'Alleluia Nativitas és Beata viscera',
        catalogOrYear: '1200 körül',
        significance:
          'Háromszólamú organum (triplum) és egyszólamú verselt latin conductus a Notre-Dame repertoárjából.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/P%C3%A9rotin',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/P%C3%A9rotin',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'alfonso-x': {
    portrait: {
      fileName: 'alfonso-x.jpg',
      altText:
        'X. Bölcs Alfonz kasztíliai király 13. századi kódexminiatúrája (El libro de los juegos)',
      caption: 'X. Bölcs Alfonz az El libro de los juegos kódexben (13. sz.)',
      creator: 'Ismeretlen 13. századi kasztíliai miniátor',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Alfonso_X_el_Sabio_en_El_libro_de_los_juegos.jpg',
      objectPosition: 'center 25%',
    },
    birthDateAndPlace: '1221. november 23., Toledo (Kasztíliai Királyság)',
    deathDateAndPlace: '1284. április 4., Sevilla',
    nationalityOrOrigin: 'Kasztíliai-spanyol (Kasztília és León királya)',
    majorCenters: ['Toledo', 'Sevilla', 'Burgos', 'Murcia'],
    biographyNarrative:
      'X. Alfonz, az utókor által „Bölcs” (El Sabio) jelzővel tisztelt kasztíliai és leóni király (uralkodott 1252 - 1284) a 13. századi Európa legműveltebb uralkodója és mecénása volt. Udvarában, Toledóban és Sevillában példátlan kulturális virágzás bontakozott ki: keresztény, muszlim (mór) és zsidó tudósok, fordítók, csillagászok, jogászok és muzsikusok dolgoztak egymás mellett, megalkotva a kasztíliai jogkönyvet (Siete Partidas), az Alfonz-féle csillagászati táblákat és a Sakk-könyvet.\n\nA zenetörténet számára halhatatlan öröksége a galíciai-portugál nyelven összeállított Cantigas de Santa Maria, amely több mint 420 Mária-csodát és dicsőítő éneket (loores) őrzött meg kottával és páratlan hangszeres miniatúrákkal. Bár a király több éneket maga is szerzett, másokat udvari költői és zenészei alkottak személyes felügyelete alatt; felesége, Aragóniai Jolán révén ráadásul II. András magyar király unokája ült mellette a trónon.',
    biographyTimeline: [
      {
        period: '1221 - 1252',
        place: 'Toledo és Galícia',
        title: 'Trónörökösi évek, galíciai-portugál líra és házasság',
        detail:
          'Galíciában nevelkedve megszerette a galíciai-portugál trubadúrlírát; 1249-ben feleségül vette Aragóniai Jolánt, Árpád-házi Jolán lányát.',
      },
      {
        period: '1252 - 1270',
        place: 'Toledo és Sevilla',
        title: 'Trónra lépés és a toledói fordítóiskola aranykora',
        detail:
          'Keresztény, mór és zsidó tudósokkal megalapította kora legnagyobb kulturális műhelyét, és elindította a Cantigas de Santa Maria gyűjtését.',
      },
      {
        period: '1270 - 1284',
        place: 'Sevilla és El Escorial-hagyomány',
        title: 'A Cantigas de Santa Maria négy királyi díszkódexe',
        detail:
          'Elkészültek a több mint 420 kottázott éneket és negyvennél több középkori hangszert bemutató pazar miniatúrás kéziratok.',
        highlightsSalonWorkId: 'alfonso-cantigas',
      },
      {
        period: '1282 - 1284',
        place: 'Sevilla',
        title: 'Politikai megpróbáltatások és sevillai búcsú',
        detail:
          'Fia, IV. Sancho lázadása idején Sevillában talált hűségre; végrendeletében a Cantigas kódexeit a sevillai katedrálisnak hagyta.',
      },
    ],
    historicalInfluences: [
      'A provanszál trubadúrköltészet és a galíciai-portugál cantiga-hagyomány',
      'Az andalúziai-mór (arab) zenei ritmika, zajal-versforma és hangszerpark (ud, rebek, kanun)',
      'A 13. századi európai Mária-tisztelet és a Santiago de Compostela-i zarándokutak zenéje',
    ],
    historicalLegacy:
      'A Cantigas de Santa Maria a középkori világi-vallásos egyszólamú énekművészet legnagyobb kincsesbányája, amely egyszerre őrizte meg a 13. századi Ibéria keresztény, arab és zsidó zenei együttélésének hangjait és képi világát.',
    keyWorks: [
      {
        title: 'Cantigas de Santa Maria (több mint 420 ének)',
        catalogOrYear: 'CSM 1 - 427 (1252 - 1284)',
        significance:
          'A középkor legnagyobb kottás, illuminált népnyelvű énekgyűjteménye (köztük a Santa Maria, Strela do dia és a Rosa das rosas).',
      },
      {
        title: 'Siete Partidas és Estoria de España',
        catalogOrYear: '1256 - 1284',
        significance:
          'Alapvető kasztíliai jogi és történeti kódexek, amelyek a kasztíliai spanyol irodalmi nyelvet is megteremtették.',
      },
      {
        title: 'Libro de los juegos (Játékok könyve)',
        catalogOrYear: '1283',
        significance:
          'A középkori sakk-, kocka- és táblajátékok világhírű illuminált értekezése.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Alfonso_X_of_Castile',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/X._Alfonz_kaszt%C3%ADliai_kir%C3%A1ly',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  machaut: {
    portrait: {
      fileName: 'machaut.jpg',
      altText:
        'Guillaume de Machaut 14. századi francia kódexminiatúrája, amint a Természet átadja neki gyermekeit',
      caption: 'Guillaume de Machaut 14. századi kéziratos miniatúrája',
      creator: 'Wikimedia Commons',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Machaut_1.jpg',
      objectPosition: 'center 25%',
    },
    birthDateAndPlace: '1300 körül, Machault (Champagne, Francia Királyság)',
    deathDateAndPlace: '1377. április, Reims',
    nationalityOrOrigin: 'Francia (Champagne / Reims)',
    majorCenters: ['Reims', 'Prága és Luxemburg (udvari utazások)', 'Párizs'],
    biographyNarrative:
      'Guillaume de Machaut a 14. századi francia Ars Nova (Új művészet) legkiemelkedőbb költője és zeneszerzője volt, akinek sokoldalúságát kortársai és Geoffrey Chaucer is csodálták. Klerikusi tanulmányai után 1323 körül Luxemburgi János cseh király titkára és káplánja lett, akivel bejárta egész Közép- és Nyugat-Európát (Prágát, Sziléziát, Lengyelországot, Litvániát és Észak-Itáliát) egészen a király 1346-os crécyi haláláig.\n\n1337-ben kanonoki javadalmat nyert a reimsi Notre-Dame székesegyházban, ahol élete második felét töltötte, miközben francia hercegek és királyok (köztük V. Károly) megrendeléseire is dolgozott. Ő alkotta meg 1360 körül a zenetörténet első olyan négyszólamú ciklusmiséjét (Messe de Nostre Dame), amelynek mind a hat állandó tételét egyetlen zeneszerző írta egységes művészi koncepcióval, emellett ő emelte művészi csúcsra a polifonikus ballade, rondeau és virelai dalformákat.',
    biographyTimeline: [
      {
        period: '1300 - 1323',
        place: 'Machault és Reims',
        title: 'Klerikusi képzés és költői-zenei alapok',
        detail:
          'Champagne-ban született; egyetemi és egyházi tanulmányai során alaposan elsajátította az új Ars Nova menzurális kottaírást.',
      },
      {
        period: '1323 - 1346',
        place: 'Luxemburg, Prága és európai hadjáratok',
        title: 'Luxemburgi János cseh király titkára és utazó udvari mestere',
        detail:
          'Több mint két évtizeden át kísérte urát Közép-Európa udvaraiba, miközben hírneves költőként és motettaszerzőként vált ismertté.',
      },
      {
        period: '1347 - 1365',
        place: 'Reims (Notre-Dame székesegyház)',
        title: 'Reimsi kanonokság és a Messe de Nostre Dame megszületése',
        detail:
          '1360 körül megkomponálta a négyszólamú Messe de Nostre Dame ciklusmisét, amely izoritmikus és szimmetrikus szerkezetével új korszakot nyitott.',
        highlightsSalonWorkId: 'machaut-messe-nostre-dame',
      },
      {
        period: '1365 - 1377',
        place: 'Reims és Párizs',
        title: 'Saját felügyeletű összkiadás-kódexek és kései hírnév',
        detail:
          'Korszakos öntudattal felügyelte teljes költői és zenei életművének illuminált kéziratos kiadását; 1377-ben Reimsben hunyt el.',
      },
    ],
    historicalInfluences: [
      'Philippe de Vitry Ars Nova értekezése, az izoritmia és a kettős osztású menzurális ritmika',
      'A francia trouvère-költészet és az udvari szerelem (fin amor) eszménye',
      'A 13. századi párizsi motetta és a reimsi székesegyház liturgikus gregorián hagyománya',
    ],
    historicalLegacy:
      'Machaut a modern értelemben vett, saját életművét tudatosan megőrző zeneszerző archetípusa: a Messe de Nostre Dame nyitotta meg a nagy ciklikus misék évszázados hagyományát Dufaytől Josquinen és Palestrinán át Bachig és Beethovenig.',
    keyWorks: [
      {
        title: 'Messe de Nostre Dame (négyszólamú ciklusmise)',
        catalogOrYear: '1360 körül',
        significance:
          'A zenetörténet első teljes, egyetlen szerző által egységesen megkomponált többszólamú mise-ordináriuma.',
      },
      {
        title: 'Ma fin est mon commencement (rondeau)',
        catalogOrYear: '1350 - 1360 körül',
        significance:
          'Zseniális rák-kánon (palindrom-kompozíció), ahol a szöveg („Végem a kezdetem”) szó szerint megvalósul a szólamok visszafelé olvasásában.',
      },
      {
        title: 'Le Remède de Fortune és 23 izoritmikus motetta',
        catalogOrYear: '1340 - 1370',
        significance:
          'A 14. századi francia világi és szakrális költészet-zene egységének csúcsalkotásai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Guillaume_de_Machaut',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Guillaume_de_Machaut',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'codex-buranus': {
    portrait: {
      fileName: 'codex-buranus.jpg',
      altText:
        'Középkori kocka- és táblajáték-miniatúra a 13. századi Codex Buranus (Carmina Burana) kódexből',
      caption: 'Játékosok miniatúrája a Codex Buranus lapján (13. sz.)',
      creator: 'Ismeretlen középkori írnok (Benediktbeuern)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Wurfzabel.jpg',
      objectPosition: 'center 32%',
    },
    birthDateAndPlace: '1150 - 1230 körül, Nyugat- és Közép-Európa egyetemei',
    deathDateAndPlace: '1230 után, Dél-Tirol / Bajorország (Benediktbeuern)',
    nationalityOrOrigin: 'Nemzetközi középkori vágáns (latin, német, ófrancia)',
    majorCenters: ['Párizs', 'Brixen / Seckau (Dél-Tirol)', 'Benediktbeuern'],
    biographyNarrative:
      'A Codex Buranus (ismertebb nevén Carmina Burana) nem egyetlen zeneszerző műve, hanem a 12 - 13. századi Európa legélénkebb, legmerészebb vándordiák-költőinek (vágánsok, goliárdok) és udvari muzsikusainak gyűjteménye. A több mint 250 vers között híres korabeli költők (Châtilloni Valter, az Archipoeta, Blois-i Péter, Walter von der Vogelweide) és tucatnyi névtelen egyetemi diák latin, középfelnémet és ófrancia költeményei szerepelnek.\n\nA kéziratot 1230 körül egy művelt délnémet-tiroli püspöki udvar számára másolták össze, és négy nagy tematikus világot ölel fel: erkölcsi-szatirikus versek (a kapzsiság és a vak Fortuna ellen), tavaszi szerelmes dalok, kocsmai-ivó- és szerencsejáték-énekek, valamint vallásos játékok. Mintegy 47 dal fölé korabeli vonal nélküli neumák kerültek, amelyek dallamait a zenetudomány konkordáns párizsi és angol kéziratok segítségével tette újra élővé.',
    biographyTimeline: [
      {
        period: '1150 - 1220',
        place: 'Párizs, Orléans, Köln és Bécs',
        title: 'A goliárd és vágáns diák-költészet aranykora',
        detail:
          'Az egyetemi városok között vándorló latinul tudó diákok (Archipoeta, Châtilloni Valter és társaik) megalkotják az O Fortuna, az In taberna és a tavaszi dalok szövegeit.',
      },
      {
        period: '1230 körül',
        place: 'Dél-Tirol (Seckau vagy Brixen térsége)',
        title: 'A Codex Buranus (Clm 4660) illuminált kéziratának összeállítása',
        detail:
          'Több írnok és miniátor összegyűjti a több mint 250 dalt, megfesti Fortuna kerekét, és 47 ének fölé vonal nélküli német neumákat jegyez.',
        highlightsSalonWorkId: 'carmina-burana-medieval',
      },
      {
        period: '1803 és 1847',
        place: 'Benediktbeuern és München',
        title: 'Újrafelfedezés és Johann Andreas Schmeller nyomtatott kiadása',
        detail:
          'A bajorországi kolostorok szekularizációjakor előkerül a kézirat, amelyet Schmeller 1847-ben Carmina Burana címen ad ki.',
      },
      {
        period: '1964 - napjainkig',
        place: 'Európai régizenei műhelyek',
        title: 'A valódi 13. századi dallamok régizenei újjászületése',
        detail:
          'Thomas Binkley, René Clemencic, az Ensemble Micrologus és számos együttes visszafejti és lemezre veszi az eredeti középkori dallamokat.',
      },
    ],
    historicalInfluences: [
      'A 12. századi párizsi egyetemi latin líra és a Notre-Dame conductus-repertoárja',
      'A provanszál trubadúrok és a német Minnesänger (Walter von der Vogelweide) dalművészete',
      'Az antik római költészet (Horatius, Ovidius) és a középkori kolostori paródia-hagyomány',
    ],
    historicalLegacy:
      'A Codex Buranus cáfolja a „sötét középkor” sztereotípiáját: szellemes, életigenlő, társadalomkritikus versei és dallamai hétszáz évvel később is elevenek, ráadásul 1936-ban Carl Orff világhírű kantátáját is megihlették.',
    keyWorks: [
      {
        title: 'In taberna quando sumus és Bacche, bene venies',
        catalogOrYear: 'CB 196 / CB 200 (13. század)',
        significance:
          'A középkori diák- és kocsmai dalok legismertebb szatirikus remekei, eredeti középkori ritmikával.',
      },
      {
        title: 'Tempus est iocundum és In trutina',
        catalogOrYear: 'CB 179 / CB 70 (13. század)',
        significance:
          'Az életöröm és a szerelem vívódásának legszebb középkori latin-német dalszövegei.',
      },
      {
        title: 'O Fortuna és Fortune plango vulnera',
        catalogOrYear: 'CB 17 / CB 16 (13. század)',
        significance:
          'A szerencse forgandóságát panaszló középkori énekek, amelyek eredeti dallama gyökeresen eltér Orff 1936-os zenéjétől.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carmina_Burana',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Carmina_Burana',
    wikipediaAttribution:
      'Történeti adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'llibre-vermell': {
    portrait: {
      fileName: 'llibre-vermell.jpg',
      altText:
        'Középkori Haláltánc (Danse Macabre) fametszet (Guy Marchant, 1485), a Llibre Vermell és az Ad mortem festinamus korának képi világa',
      caption: 'Guy Marchant 15. századi Haláltánc-fametszete (Párizs)',
      creator: 'Guy Marchant',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Danse_Macabre_-_Guyot_Marchand9_(Abbot_and_Bailiff).jpg',
      objectPosition: 'center 26%',
    },
    birthDateAndPlace: '1350 - 1399 körül, Montserrat (Katalónia)',
    deathDateAndPlace: '1400 után, Montserrat bencés apátság',
    nationalityOrOrigin: 'Katalán / Aragóniai (Montserrat bencés műhely)',
    majorCenters: ['Montserrat (Katalónia)', 'Barcelona', 'Aragóniai Korona'],
    biographyNarrative:
      'A Llibre Vermell de Montserrat (Montserrati Vörös Könyv) névtelen szerzetes-zeneszerzői a 14. század végén, 1399 körül a Barcelona fölé magasodó Montserrat bencés kolostorában jegyezték le Európa egyik legkülönlegesebb zenei kincsét. A Fekete Madonna kegyhelyére érkező zarándokok éjszakánként a templomban és annak udvarán virrasztottak, ahol énekelni és táncolni vágytak, ezért a bölcs bencés atyák tíz lendületes, mégis jámbor éneket és körtáncot állítottak össze számukra.\n\nA gyűjtemény világhírű záródarabja az Ad mortem festinamus (A halál felé sietünk), a zenetörténet legkorábbi fennmaradt kottás haláltánc-éneke (Danse Macabre). A 14. századi nagy pestisjárványok árnyékában született dal különleges kettőssége, hogy a halandóság komoly latin figyelmeztetését magával ragadó, ellenállhatatlan középkori táncritmusba öltözteti.',
    biographyTimeline: [
      {
        period: '1347 - 1353',
        place: 'Európa és Katalónia',
        title: 'A fekete halál és a haláltánc-gondolat megszületése',
        detail:
          'A nagy pestisjárványok hatására egész Európában elterjed a memento mori és a társadalmi rangokat eltörlő haláltánc művészi gondolata.',
      },
      {
        period: '1399 körül',
        place: 'Montserrat bencés kolostor (Katalónia)',
        title: 'A Llibre Vermell összeállítása és az Ad mortem festinamus',
        detail:
          'A montserrati szerzetesek lejegyzik a tíz zarándokéneket (kánonok, virelai-k, körtáncok), köztük a legkorábbi kottás haláltánc-dalt.',
        highlightsSalonWorkId: 'danse-macabre-medieval',
      },
      {
        period: '1811 és 19. század',
        place: 'Montserrat és Vic',
        title: 'A kódex megmenekülése és a „Vörös Könyv” kötése',
        detail:
          'A napóleoni háborúk során a kolostor könyvtára leégett, de a Llibre Vermell éppen kölcsönben volt Vic városában, így megmenekült, és vörös bársonykötést kapott.',
      },
      {
        period: '1979 - napjainkig',
        place: 'Barcelona és nemzetközi régizenei színpadok',
        title: 'Jordi Savall és a modern régizenei világsiker',
        detail:
          'Jordi Savall és a Hespèrion XX/XXI felvételei a világ egyik legnépszerűbb középkori repertoárdarabjává tették a montserrati zarándoktáncokat.',
      },
    ],
    historicalInfluences: [
      'A 14. századi francia-katalán Ars Nova kottázás és a virelai táncdal-forma',
      'A népi katalán és ibériai körtánc (ball redon) ritmikai világa',
      'A késő középkori Mária-zarándoklatok és a pestiskori memento mori költészet',
    ],
    historicalLegacy:
      'A Llibre Vermell tíz fennmaradt éneke ritka, hiteles pillanatfelvétel arról, hogyan énekelt és táncolt a 14. századi közemberek tömege, az Ad mortem festinamus pedig a középkori haláltánc-hagyomány (és később Liszt, Saint-Saëns haláltáncainak) első kottás őse.',
    keyWorks: [
      {
        title: 'Ad mortem festinamus (virelai / haláltánc)',
        catalogOrYear: 'Llibre Vermell, fol. 26v - 27r (1399 körül)',
        significance:
          'A fennmaradt legrégebbi kottázott középkori haláltánc-ének, lüktető zarándok-körtánc ritmussal.',
      },
      {
        title: 'Stella splendens in monte',
        catalogOrYear: 'Llibre Vermell, fol. 22r - 22v (1399 körül)',
        significance:
          'Kétszólamú körtánc-dal (a ball redon), amely a montserrati kegyhely csillagát köszönti.',
      },
      {
        title: 'O virgo splendens és Mariam matrem virginem',
        catalogOrYear: 'Llibre Vermell (1399 körül)',
        significance:
          'Két- és háromszólamú kánonok és Mária-énekek a katalán bencés gyűjteményből.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
    wikipediaAttribution:
      'Történeti adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  josquin: {
    portrait: {
      fileName: 'josquin.jpg',
      altText:
        'Josquin des Prez 16. századi reneszánsz fametszet-portréja (Petrus Opmeer nyomán)',
      caption: 'Josquin des Prez 16. századi fametszet-portréja',
      creator: 'Ismeretlen 16. századi fametsző',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Josquin_woodcut.jpg',
      objectPosition: 'center 24%',
    },
    birthDateAndPlace: '1450 körül, Hainaut grófság (ma Belgium / Észak-Franciaország)',
    deathDateAndPlace: '1521. augusztus 27., Condé-sur-l Escaut',
    nationalityOrOrigin: 'Franko-flamand (Hainaut)',
    majorCenters: ['Milánó', 'Róma (Sixtus-kápolna)', 'Ferrara', 'Condé-sur-l Escaut'],
    biographyNarrative:
      'Josquin des Prez (Josquin Lebloitte dit Desprez) a magas reneszánsz legnagyobb, kortársai által egyhangúlag „a zene fejedelmének” nevezett zeneszerzője volt, akiről Luther Márton híresen azt írta: „Josquin a hangjegyek ura, azok azt teszik, amit ő akar, míg más zeneszerzők azt teszik, amit a hangjegyek akarnak.” Fiatalkorában Saint-Quentin, majd Aix-en-Provence után Itáliába került, ahol a milánói Sforza-udvar, majd 1489 és 1495 között a római pápai Sixtus-kápolna énekese és zeneszerzője lett.\n\n1503-ban I. Ercole d Este ferrarai herceg a kor legmagasabb fizetésével csábította udvarába, megelőzve Heinrich Isaacot (bár udvari ügynöke figyelmeztette, hogy Josquin „csak akkor komponál, amikor kedve tartja, nem akkor, amikor kérik”). Élete utolsó másfél évtizedében szülőföldjén, Condé-sur-l Escaut prépostjaként alkotott; átlátszó, minden szólamot egyenrangúvá tevő imitatív polifóniája (amelynek jelképe az Ave Maria ... virgo serena) a reneszánsz zenei humanizmus diadala lett.',
    biographyTimeline: [
      {
        period: '1450 - 1484',
        place: 'Hainaut, Saint-Quentin és Aix-en-Provence',
        title: 'Franko-flamand neveltetés és a korai motetták',
        detail:
          'A németalföldi kontrapunktikus iskola (Ockeghem hatása alatt) mestereként korán megalkotta az Ave Maria ... virgo serena motettát.',
        highlightsSalonWorkId: 'josquin-ave-maria',
      },
      {
        period: '1484 - 1495',
        place: 'Milánó és Róma (Sixtus-kápolna)',
        title: 'A Sforza-udvar és a pápai kápolna énekes-zeneszerzője',
        detail:
          'Rómában a Sixtus-kápolna tagjaként bevéste nevét a kóruskarzat falába, miközben itáliai dallamossággal egyesítette az északi ellenpontot.',
      },
      {
        period: '1502 - 1504',
        place: 'Velence és Ferrara',
        title: 'Petrucci nyomtatott kiadásai és a ferrarai csúcsfizetés',
        detail:
          'Ottaviano Petrucci őskiadásai (köztük a Motetti A nyitódarabja, az Ave Maria) világhírűvé tették; I. Ercole d Este udvarában született a Missa Hercules Dux Ferrariae.',
      },
      {
        period: '1504 - 1521',
        place: 'Condé-sur-l Escaut',
        title: 'Préposti évek, a Missa Pange lingua és késői mesterművek',
        detail:
          'Szülőföldjén komponálta a Miserere és a Missa Pange lingua remekeit; halála után még évtizedekig sokszorosították műveit.',
      },
    ],
    historicalInfluences: [
      'Johannes Ockeghem és Guillaume Dufay franko-flamand polifonikus iskolája',
      'Az itáliai reneszánsz humanizmus, szövegközpontú deklamáció és tiszta hármashangzat-érzék',
      'A nyomtatott kottakiadás (Ottaviano Petrucci) által megteremtett páneurópai közönség',
    ],
    historicalLegacy:
      'Josquin des Prez a reneszánsz polifónia „Michelangelója”: ő tette általánossá a négy egyenrangú szólam átlátszó imitatív szerkesztését és a szöveg érzelmi jelentésének zenei kifejezését, közvetlenül kijelölve az utat Palestrina, Lassus és Bakfark Bálint számára.',
    keyWorks: [
      {
        title: 'Ave Maria ... virgo serena (négyszólamú motetta)',
        catalogOrYear: 'kb. 1485 / Petrucci 1502',
        significance:
          'A reneszánsz átimitatív polifónia és páros szólamvezetés legismertebb, kristálytiszta mintadarabja.',
      },
      {
        title: 'Missa Pange lingua',
        catalogOrYear: '1515 körül',
        significance:
          'Kései parafrazáló mise-főmű, ahol egyetlen gregorián himnusz szövi át mind a négy szólamot.',
      },
      {
        title: 'Miserere mei, Deus és Nymphes des bois',
        catalogOrYear: '1503 / 1497',
        significance:
          'Ötszólamú drámai zsoltármotetta és Ockeghem halálára írt megrendítő gyászének.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Josquin_des_Prez',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Josquin_des_Prez',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  palestrina: {
    portrait: {
      fileName: 'palestrina.jpg',
      altText:
        'Giovanni Pierluigi da Palestrina 16. századi itáliai olajfestmény-portréja',
      caption: 'Giovanni Pierluigi da Palestrina korabeli portréja',
      creator: 'Wikimedia Commons',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Giovanni_Pierluigi_da_Palestrina.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1525 körül, Palestrina (Pápai Állam, Róma mellett)',
    deathDateAndPlace: '1594. február 2., Róma',
    nationalityOrOrigin: 'Olasz (Római iskola)',
    majorCenters: ['Palestrina', 'Róma (Szent Péter-bazilika, Laterán, Santa Maria Maggiore)'],
    biographyNarrative:
      'Giovanni Pierluigi da Palestrina a 16. századi római egyházi polifónia legnagyobb mestere, akinek neve évszázadokra egybeforrt a tökéletes, derűs, kiegyensúlyozott a cappella ellenponttal. A Róma melletti Palestrina városában született, gyermekként a római Santa Maria Maggiore bazilika kórusában énekelt, majd 1551-ben III. Gyula pápa a Szent Péter-bazilika Cappella Giulia karnagyává nevezte ki.\n\nKözel négy évtizedes római pályája során a város összes nagy pápai bazilikájában (Lateráni Szent János, Santa Maria Maggiore, majd 1571-től haláláig újra a Szent Péter-bazilika) vezette az énekkart. Több mint 100 misét és 300-nál is több motettát komponált; leghíresebb műve, a hatszólamú Missa Papae Marcelli (1567) a trienti zsinat szövegérthetőségi eszményének örök szimbóluma lett, Johann Joseph Fux 1725-ös Gradus ad Parnassum tankönyve pedig Palestrina stílusát tette meg a nyugati zeneszerzés-oktatás alapjává.',
    biographyTimeline: [
      {
        period: '1525 - 1551',
        place: 'Palestrina és Róma',
        title: 'Gyermekkórista évek és szülővárosi orgonista szolgálat',
        detail:
          'A Santa Maria Maggiore kórusiskolájában tanult, majd Palestrina székesegyházának orgonistája és karnagya lett.',
      },
      {
        period: '1551 - 1560',
        place: 'Róma (Cappella Giulia és Laterán)',
        title: 'Pápai kinevezés, első misekönyv és lateráni évek',
        detail:
          '1554-ben kiadta első misekönyvét III. Gyula pápának ajánlva, majd 1555-től a Lateráni Szent János-bazilika karnagyaként alkotott.',
      },
      {
        period: '1561 - 1570',
        place: 'Róma (Santa Maria Maggiore és Seminario Romano)',
        title: 'A trienti zsinat és a Missa Papae Marcelli diadala',
        detail:
          '1567-ben megjelent Második misekönyvében a hatszólamú Missa Papae Marcelli, amely a tiszta, szövegérthető ellenpont örök mintájává vált.',
        highlightsSalonWorkId: 'palestrina-missa-papae-marcelli',
      },
      {
        period: '1571 - 1594',
        place: 'Róma (Szent Péter-bazilika)',
        title: 'Visszatérés a Cappella Giulia élére és hatalmas életmű',
        detail:
          'Súlyos családi járvány-veszteségek után is fáradhatatlanul alkotott; 1594-ben „Princeps Musicae” (a zene fejedelme) jelzővel temették el a Szent Péter-bazilikában.',
      },
    ],
    historicalInfluences: [
      'A franko-flamand reneszánsz polifónia (Josquin des Prez, Jean Mouton, Cristobal de Morales)',
      'A római gregorián dallamkincs és a trienti zsinat (1545 - 1563) liturgikus reformeszménye',
      'Az itáliai reneszánsz arányosság, nyugodt lépcsőzetes dallamív és szigorú disszonanciakezelés',
    ],
    historicalLegacy:
      'Palestrina művészete az „abszolút egyházzene” etalonja lett: Fux tankönyvén keresztül Mozart, Haydn és Beethoven, a 19. században Liszt és Brahms, a 20. században pedig Kodály Zoltán és Bárdos Lajos is az ő tiszta ellenpontján nevelte a zenésznemzedékeket.',
    keyWorks: [
      {
        title: 'Missa Papae Marcelli (hatszólamú mise)',
        catalogOrYear: 'kb. 1562 / kiadva 1567',
        significance:
          'A reneszánsz a cappella polifónia és a trienti szövegérthetőség leghíresebb csúcsműve.',
      },
      {
        title: 'Sicut cervus (négyszólamú motetta)',
        catalogOrYear: '1584',
        significance:
          'A 42. zsoltár lebegő, tökéletesen kiegyensúlyozott imitatív megzenésítése.',
      },
      {
        title: 'Stabat Mater (nyolcszólamú kettőskari szekvencia)',
        catalogOrYear: '1590 körül',
        significance:
          'A Cappella Sistina számára írt drámai akkordikus remekmű, amelyet Richard Wagner is feldolgozott.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Giovanni_Pierluigi_da_Palestrina',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Giovanni_Pierluigi_da_Palestrina',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  bakfark: {
    portrait: {
      fileName: 'bakfark.jpg',
      altText:
        'Bakfark Bálint (Valentin Greff Bakfark) 16. századi reneszánsz portréja',
      caption: 'Bakfark Bálint (1507 - 1576) 16. századi arcképe',
      creator: 'Ismeretlen 16. századi mester',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Valentin_Greff_Bakfark.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1507, Brassó (Erdély, Magyar Királyság)',
    deathDateAndPlace: '1576. augusztus 15. vagy 22., Padova (Velencei Köztársaság)',
    nationalityOrOrigin: 'Magyar / Erdélyi szász (Pannonius)',
    majorCenters: ['Brassó', 'Buda', 'Lyon', 'Vilnius és Krakkó', 'Bécs', 'Gyulafehérvár', 'Padova'],
    biographyNarrative:
      'Bakfark Bálint (Valentin Greff Bakfark) a 16. századi Európa legnagyobb lantvirtuóza és az első magyarországi születésű zeneszerző, aki egész kontinensünkre kiterjedő világhírnevet szerzett. Brassóban született, majd árvaságra jutva Szapolyai János király budai udvarában nevelkedett, ahol kiváló zenei képzést és nemességet nyert. Buda eleste után Nyugat-Európában (Tournon bíboros franciaországi körében és Itáliában) bűvölte el a hallgatóságot, majd 1549 és 1566 között II. Zsigmond Ágost lengyel király udvari lantosaként működött Vilniusban és Krakkóban.\n\n1553-ban Lyonban, majd 1565-ben Krakkóban jelent meg két korszakalkotó nyomtatott lantkönyve (utóbbiban büszkén „Pannonius” jelzővel írva alá nevét). Rövid bécsi császári szolgálat és János Zsigmond erdélyi fejedelmi udvarában töltött évek (1568 - 1571) után Padovában telepedett le, ahol 1576-ban pestisben hunyt el. Művészetének páratlan bravúrja, hogy a négy- és ötszólamú reneszánsz vokális polifóniát hiánytalanul, szigorú ellenponttal szólaltatta meg egyetlen lanton.',
    biographyTimeline: [
      {
        period: '1507 - 1540',
        place: 'Brassó és Buda',
        title: 'Erdélyi származás és a budai királyi udvar',
        detail:
          'Brassói születése után Szapolyai János budai udvarában nevelkedett, ahol nemesi rangot kapott és kiművelte páratlan lanttechnikáját.',
      },
      {
        period: '1549 - 1566',
        place: 'Lyon, Vilnius, Krakkó és Königsberg',
        title: 'Európai világhír, a lyoni (1553) és krakkói (1565) lantkönyvek',
        detail:
          'II. Zsigmond Ágost lengyel király udvari lantosaként kiadta két halhatatlan lantkönyvét, benne polifonikus fantáziáival (Fantasia No. 1 - 10) és Josquin-átirataival.',
        highlightsSalonWorkId: 'bakfark-fantasia',
      },
      {
        period: '1566 - 1571',
        place: 'Poznań, Bécs és Gyulafehérvár',
        title: 'II. Miksa császár és János Zsigmond erdélyi fejedelem udvarában',
        detail:
          'Dudics András közbenjárására Bécsben, majd Erdélyben szolgált, ahol 1570-ben János Zsigmond birtokadománnyal jutalmazta.',
      },
      {
        period: '1572 - 1576',
        place: 'Padova',
        title: 'Itáliai letelepedés és az elégetett kéziratok legendája',
        detail:
          'Padovában telepedett le; 1576-ban a pestisjárvány idején halálát érezve maga égette el kiadatlan kottáit, nehogy méltatlan kezekbe kerüljenek.',
      },
    ],
    historicalInfluences: [
      'A franko-flamand reneszánsz vokális polifónia (Josquin des Prez, Nicolas Gombert, Clemens non Papa)',
      'Francesco da Milano és az itáliai reneszánsz lant-ricercare hagyománya',
      'A magyar, erdélyi és lengyel reneszánsz udvarok soknyelvű zenei közege',
    ],
    historicalLegacy:
      'Bakfark Bálint a magyar zenetörténet első páneurópai klasszikusa: Lengyelországban évszázadokig élt a mondás, hogy „Bakfark után már nem mindenki foghat lantot”, a 20. században pedig Gombosi Ottó és Benkő Dániel munkája tette újra világszerte ünnepelt repertoárrá.',
    keyWorks: [
      {
        title: 'Lantfantáziák (Fantasia No. 1 - 10)',
        catalogOrYear: 'Lyon 1553 / Krakkó 1565',
        significance:
          'Szigorú négy- és ötszólamú imitatív szerkezetű polifonikus remekművek szóló reneszánsz lantra.',
      },
      {
        title: 'Intavolatura Valentini Bacfarc Transilvani Coronensis',
        catalogOrYear: 'Lyon, 1553 (Jacques Moderne)',
        significance:
          'Bakfark első nyomtatott lantkönyve, fantáziákkal, motetta-, chanson- és madrigál-intavolációkkal.',
      },
      {
        title: 'Harmoniarum musicarum in usum testudinis factarum, Tomus primus',
        catalogOrYear: 'Krakkó, 1565 (Łazarz Andrysowic)',
        significance:
          'A lengyel királynak ajánlott, „Pannonius” aláírású második gyűjtemény, benne Josquin és Gombert műveinek virtuóz átirataival.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/B%C3%A1lint_Bakfark',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Bakfark_B%C3%A1lint',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  monteverdi: {
    portrait: {
      fileName: 'monteverdi.jpg',
      altText:
        'Claudio Monteverdi olajfestmény-portréja (Bernardo Strozzi, 1630 körül)',
      caption: 'Bernardo Strozzi festménye (1630 körül, Tiroler Landesmuseum)',
      creator: 'Bernardo Strozzi',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Bernardo_Strozzi_-_Claudio_Monteverdi_(c.1630).jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1567. május 15. (keresztelés), Cremona',
    deathDateAndPlace: '1643. november 29., Velence',
    nationalityOrOrigin: 'Olasz (Cremona / Mantova / Velence)',
    majorCenters: ['Cremona', 'Mantova (Gonzaga-udvar)', 'Velence (Szent Márk-bazilika)'],
    biographyNarrative:
      'Claudio Monteverdi a zenetörténet egyik legnagyobb korszakfordító lángelméje, aki a reneszánsz polifónia (prima pratica) világából egyetlen életművel vezette át az európai zenét a kora barokk drámai érzelemkifejezésébe (seconda pratica). Cremonában tanult Marc Antonio Ingegnerinél, majd 1590-től több mint húsz éven át a mantovai Gonzaga hercegi udvar vonósa, később karmestere volt; még Magyarországon is megfordult 1595-ben hercege kíséretében a törökellenes hadjáraton!\n\nMantovában alkotta meg 1607-ben az operatörténet első halhatatlan remekművét, a L Orfeót, valamint 1610-ben a monumentális Mária-vesperást. 1613-ban a velencei Szent Márk-bazilika karnagyává (maestro di cappella) választották, ahol harminc éven át Európa legnagyobb tekintélyű mestereként működött, sőt 70 év felett, a nyilvános velencei operaházak megnyitásakor megírta két kései zenedrámáját (Odüsszeusz hazatérése, Poppea megkoronázása).',
    biographyTimeline: [
      {
        period: '1567 - 1589',
        place: 'Cremona',
        title: 'Tanulóévek és az első madrigálkönyvek',
        detail:
          'Már tizenöt évesen nyomtatásban jelentek meg első egyházi művei, majd Ingegneri irányításával kialakult merész madrigálstílusa.',
      },
      {
        period: '1590 - 1606',
        place: 'Mantova (és 1595-ben magyarországi út)',
        title: 'A Gonzaga-udvar és a seconda pratica vitája',
        detail:
          'Ötödik madrigálkönyve előszavában megvédte a szöveg kifejezésének alárendelt merész disszonanciákat („a szó az összhang ura”).',
      },
      {
        period: '1607 - 1612',
        place: 'Mantova és Velence',
        title: 'A L Orfeo (1607) és a Mária-vesperás (1610)',
        detail:
          '1607 februárjában Mantovában bemutatták a L Orfeót, a zenetörténet első érett operáját, majd megjelent az 1609-es partitúra és az 1610-es Vespro della Beata Vergine.',
        highlightsSalonWorkId: 'monteverdi-orfeo',
      },
      {
        period: '1613 - 1643',
        place: 'Velence (Szent Márk-bazilika)',
        title: 'Velencei főzeneigazgatóság és kései operaremekek',
        detail:
          'Három évtizeden át irányította a Szent Márk-bazilika zenéjét, és idős korában megalkotta a Poppea megkoronázása című zenés drámát.',
      },
    ],
    historicalInfluences: [
      'A 16. századi itáliai madrigál-művészet (Ingegneri, Marenzio, Wert)',
      'A firenzei Camerata recitativo-kísérletei (Peri, Caccini) és az antik görög tragédia eszménye',
      'A velencei többkórusos (cori spezzati) egyházzenei hagyomány (Giovanni Gabrieli)',
    ],
    historicalLegacy:
      'Monteverdi az opera első igazi zsenije és a modern zenekari hangszín-dramaturgia feltalálója: a L Orfeo 1607 óta élő, megrázó emberi színház, amelyben a recitativo, az ária, a kórus és a hangszerek tökéletes drámai egységet alkotnak.',
    keyWorks: [
      {
        title: 'L Orfeo (Favola in musica)',
        catalogOrYear: 'SV 318 (1607, kiadva 1609)',
        significance:
          'Az operairodalom első, máig rendszeresen játszott remekműve, a barokk zenedráma alapköve.',
      },
      {
        title: 'Vespro della Beata Vergine (Mária-vesperás)',
        catalogOrYear: 'SV 206 (1610)',
        significance:
          'A kora barokk egyházzene csúcspontja, a régi polifónia és az új koncertáló stílus szintézise.',
      },
      {
        title: 'L incoronazione di Poppea és Nyolc madrigálkönyv',
        catalogOrYear: 'SV 308 (1643) / 1587 - 1638',
        significance:
          'A lélektani operadráma és a reneszánszból a barokkba vezető madrigálfejlődés enciklopédiája.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Claudio_Monteverdi',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Claudio_Monteverdi',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'carl-orff': {
    portrait: {
      fileName: 'carl-orff.jpg',
      altText:
        'Carl Orff német zeneszerző és zenepedagógus portréfotója 1970 körül (Orff-Zentrum München)',
      caption: 'Carl Orff 1970 körül (Orff-Zentrum München)',
      creator: 'Orff-Zentrum München',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Carl_Orff_um_1970.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1895. július 10., München (Bajorország)',
    deathDateAndPlace: '1982. március 29., München',
    nationalityOrOrigin: 'Német (Bajorország)',
    majorCenters: ['München', 'Frankfurt am Main', 'Salzburg', 'Dießen am Ammersee'],
    biographyNarrative:
      'Carl Orff a 20. század egyik legjellegzetesebb, azonnal felismerhető német zeneszerzője és világszerte ható zenepedagógusa volt. Münchenben született katonatiszti, zenekedvelő családban, tanulmányait a Müncheni Zeneakadémián végezte, majd színházi karmesterként és Monteverdi-átiratok készítőjeként kereste saját zenei nyelvét. 1924-ben Dorothee Güntherrel megalapította a müncheni Güntherschulét, ahol kialakult az elemi ritmusra, mozgásra és ütőhangszerekre épülő Orff-Schulwerk zenepedagógiai módszer.\n\n1935 - 1936-ban, a középkori benediktbeuerni kódex (Codex Buranus) szövegeiből született meg világhírű szcenikus kantátája, a Carmina Burana (bemutató: Frankfurt, 1937), amelyben a késő romantikus bonyolultság helyett elemi osztinátó-ritmusokkal, nyers kórusblokkokkal és tiszta diatonikus dallamokkal ért el elsöprő színházi hatást. A II. világháború után a Trionfi-trilógia többi részével (Catulli Carmina, Trionfo di Afrodite), antik drámáival (Antigonae) és a salzburgi Orff Intézettel vált világszerte ismertté.',
    biographyTimeline: [
      {
        period: '1895 - 1923',
        place: 'München és Mannheim',
        title: 'Zeneakadémiai évek, színházi karmesterség és Monteverdi-felfedezés',
        detail:
          'A müncheni tanulmányok után a L Orfeo és a barokk zenés színház tanulmányozása vezette el az elemi, gesztikus zeneszínház felé.',
      },
      {
        period: '1924 - 1934',
        place: 'München (Güntherschule)',
        title: 'Az Orff-Schulwerk pedagógia és hangszerpark születése',
        detail:
          'Dorothee Güntherrel és Karl Maendlerrel megalkotta a ritmus- és mozgásalapú oktatási módszert és a híres Orff-ütőhangszereket.',
      },
      {
        period: '1935 - 1937',
        place: 'München és Frankfurt am Main',
        title: 'A Carmina Burana megkomponálása és diadalmas ősbemutatója',
        detail:
          'Schmeller 1847-es középkori szövegkiadásából 100 százalékban új, 20. századi ritmikus zenét alkotott; az 1937-es frankfurti premier világsikert hozott.',
        highlightsSalonWorkId: 'orff-carmina-burana',
      },
      {
        period: '1943 - 1982',
        place: 'Dießen am Ammersee, Salzburg és München',
        title: 'Trionfi-trilógia, antik drámák és az Orff Intézet',
        detail:
          'Befejezte a Catulli Carmina és az Antigonae partitúráit, a salzburgi Mozarteumban pedig világhírű pedagógiai központot hozott létre; Andechs kolostorában nyugszik.',
      },
    ],
    historicalInfluences: [
      'Igor Stravinsky ritmikai osztinátó-világa (különösen a Les Noces ütőhangszeres-kórus hangzása)',
      'Claudio Monteverdi barokk zenedrámája és az antik görög színház totális művészete',
      'A bajor népzene, a gyermeki mondókák és az elemi pentaton-modális dallamformálás',
    ],
    historicalLegacy:
      'Carl Orff két területen hagyott eltörölhetetlen nyomot a világkultúrában: a Carmina Burana (és nyitó-záró O Fortuna kórusa) a 20. század egyik legismertebb koncerttermi műve lett, az Orff-Schulwerk pedig a Kodály-módszer mellett a világ legelterjedtebb zenepedagógiai rendszere.',
    keyWorks: [
      {
        title: 'Carmina Burana (Cantiones profanae)',
        catalogOrYear: '1935 - 1936 (bemutató: 1937)',
        significance:
          'Szcenikus kantáta szólistákra, vegyes- és gyermekkarra, valamint nagy ütőhangszeres zenekarra, az O Fortuna keretével.',
      },
      {
        title: 'Catulli Carmina és Trionfo di Afrodite',
        catalogOrYear: '1943 / 1953',
        significance:
          'A Carmina Buranával együtt a Trionfi (Diadalok) színpadi trilógia másik két pillére.',
      },
      {
        title: 'Orff-Schulwerk (Musik für Kinder) és Antigonae',
        catalogOrYear: '1950 - 1954 / 1949',
        significance:
          'A világhírű gyermeki zenepedagógiai gyűjtemény és a Hölderlin-fordításra írt monumentális ütőhangszeres görög tragédia.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carl_Orff',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Carl_Orff',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  verdi: {
    portrait: {
      fileName: 'verdi.jpg',
      altText:
        'Giuseppe Verdi pasztellportréja cilinderben és fehér sálban (Giovanni Boldini, 1886)',
      caption: 'Giovanni Boldini pasztellportréja (1886, Róma)',
      creator: 'Giovanni Boldini',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Boldini_-_Ritratto_di_Giuseppe_Verdi_(1886)_Google_Art_Project.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace:
      '1813. október 9. vagy 10., Le Roncole (Busseto mellett, Olaszország)',
    deathDateAndPlace: '1901. január 27., Milánó',
    nationalityOrOrigin: 'Olasz (Emilia-Romagna / Milánó)',
    majorCenters: ['Busseto', 'Milánó', 'Sant\'Agata', 'Velence', 'Párizs', 'Kairó'],
    biographyNarrative:
      'Giuseppe Fortunino Francesco Verdi a 19. századi olasz opera legnagyobb mestere és az olasz nemzeti egyesülés (Risorgimento) szellemi jelképe volt. A Párma melletti Le Roncoléban született egyszerű fogadós családban, tehetségét azonban korán felismerte a bussetói kereskedő és mecénás Antonio Barezzi, akinek támogatásával Milánóban Vincenzo Lavignánál tanult. Bár a Milánói Konzervatórium korhatárra hivatkozva elutasította felvételét, első sikerei után az 1842-es Nabucco és annak „Va, pensiero” kórusa egész Itáliában egy csapásra nemzeti hőssé emelte.\n\nAz úgynevezett „gályarabság évei” (1842 - 1850) megfeszített operatermelése után született meg középső korszakának halhatatlan népszerű trilógiája: a Rigoletto (1851), A trubadúr (1853) és a Traviata (1853), amelyeket a francia nagyopera (grand opéra) monumentális formáival párbeszédben álló Don Carlos (1867) és az 1871-es kairói megrendelésre írt Aida követett. Az Aidában Verdi a grandiózus egyiptomi színpadi tablókat kamarazenei érzékenységű hangszereléssel és megrázó emberi lélektannal egyesítette.\n\nUtolsó évtizedeiben, visszavonulva Sant\'Agata-i birtokáról, előbb Alessandro Manzoni emlékére megírta a monumentális Requiemet (1874), majd Arrigo Boito librettistával összefogva, Shakespeare szellemében megalkotta két végigkomponált kései csúcsművét, az Otellót (1887) és a vígoperai összegzést, a Falstaffot (1893). Idős korában Milánóban megalapította a nyugdíjas zenészek otthonát (Casa di Riposo per Musicisti), 1901-es temetésén pedig hatalmas tömeg énekelte a Nabucco szabadságkórusát.',
    biographyTimeline: [
      {
        period: '1813 - 1839',
        place: 'Le Roncole, Busseto és Milánó',
        title: 'Gyermekkor, Barezzi pártfogása és első operája (Oberto)',
        detail:
          'Bussetói tanulmányai és milánói zeneszerzés-képzése után 1839-ben a Teatro alla Scalában mutatták be első operáját, az Obertót.',
      },
      {
        period: '1842 - 1850',
        place: 'Milánó, Velence és Róma',
        title: 'A Nabucco áttörése és a korai operák évei',
        detail:
          'A Nabucco (1842) milánói sikere egy csapásra elindította Verdi pályáját; híres „Va, pensiero” kórusa a modern forráskritika (Roger Parker, 2012) szerint nem azonnal 1842-ben vált forradalmi indulóvá, hanem az 1848 - 1861-es egyesítési évtizedek emlékezetében és az 1901-es gyászmeneten forrt össze az olasz szabadságvággyal. Ebben a korszakban született az Ernani és a Macbeth is.',
        highlightsSalonWorkId: 'verdi-nabucco-va-pensiero',
      },
      {
        period: '1851 - 1853',
        place: 'Velence és Róma',
        title: 'A nagy népszerű trilógia: Rigoletto, A trubadúr, Traviata',
        detail:
          'Három egymást követő évben megalkotta a világ operaszínpadainak három legtöbbet játszott, lélektanilag forradalmi remekművét.',
      },
      {
        period: '1867 - 1874',
        place: 'Párizs, Kairó és Milánó',
        title: 'A Don Carlos, az Aida (1871) és a Messa da Requiem',
        detail:
          'Az 1871-es kairói Khedivial Opera House számára írt Aida (benne a „Ritorna vincitor!” és „Numi, pietà” nagyjelenettel) és az 1874-es Requiem érett stílusának csúcspontjai.',
        highlightsSalonWorkId: 'verdi-aida',
      },
      {
        period: '1887 - 1901',
        place: 'Milánó (Teatro alla Scala) és Sant\'Agata',
        title: 'Shakespeare-i összegzés: Otello és Falstaff',
        detail:
          'Arrigo Boitóval közösen megírta a végigkomponált Otellót (1887) és a nyolcvanéves kori remekművet, a Falstaffot (1893); 1901-ben Milánóban hunyt el.',
      },
    ],
    historicalInfluences: [
      'A bel canto olasz operahagyomány (Gioachino Rossini, Vincenzo Bellini és Gaetano Donizetti)',
      'William Shakespeare, Friedrich Schiller és Victor Hugo romantikus történelmi drámái',
      'A párizsi grand opéra (Giacomo Meyerbeer) nagyformai és hangszerelési tabló-dramaturgiája',
    ],
    historicalLegacy:
      'Verdi az emberi énekhang kifejezőerejét és a shakespeare-i karakterábrázolást a zenedráma csúcsára emelte: az Aida, a Traviata, a Rigoletto, az Otello és a Requiem nélkül elképzelhetetlen a modern operaszínház, hatása pedig Puccinin és a verizmuson át a 20. századi zenés színpadig nyúlik.',
    keyWorks: [
      {
        title: 'Nabucco',
        catalogOrYear: '1842 (Milánó, Teatro alla Scala)',
        significance:
          'A „Va, pensiero” kórussal az olasz nemzeti ébredés és Verdi világhírének meghatározó nyitánya.',
      },
      {
        title: 'Rigoletto, A trubadúr és Traviata',
        catalogOrYear: '1851 - 1853',
        significance:
          'A romantikus olasz opera középső korszakának halhatatlan, lélektanilag mély remekmű-trilógiája.',
      },
      {
        title: 'Aida és Messa da Requiem',
        catalogOrYear: '1871 / 1874',
        significance:
          'A monumentális színpadi-zenekari tabló és az intim emberi dráma tökéletes érett szintézise.',
      },
      {
        title: 'Otello és Falstaff',
        catalogOrYear: '1887 / 1893',
        significance:
          'Shakespeare ihlette, végigkomponált kései mesterművek, az olasz zenedráma és vígopera betetőzései.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Giuseppe_Verdi',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Giuseppe_Verdi',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  purcell: {
    portrait: {
      fileName: 'purcell.jpg',
      altText:
        'Henry Purcell portréja (John Closterman műhelye, 1695 körül, National Portrait Gallery, London)',
      caption: 'John Closterman festménye (1695 körül)',
      creator: 'John Closterman',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Henry_Purcell_by_John_Closterman.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1659. szeptember 10. (körül), Westminster, London',
    deathDateAndPlace: '1695. november 21., Westminster, London',
    nationalityOrOrigin: 'Angol (London / Westminster)',
    majorCenters: ['London (Westminster Abbey, Chapel Royal, Chelsea)'],
    biographyNarrative:
      'Henry Purcell az angol barokk zene legnagyobb mestere és a restaurációs London zenei életének központi alakja volt, aki mindössze 36 éves életében páratlan gazdagságú egyházi, udvari, hangszeres és színpadi életművet hagyott hátra. A londoni Westminsterben nőtt fel zenészcsaládban: fiúkóristaként a királyi kápolnában (Chapel Royal) nevelkedett, majd 1679-ben, mindössze húszéves korában John Blow utódjaként a Westminster Abbey orgonistája lett, 1682-től pedig a Chapel Royal orgonistai tisztségét is betöltötte.\n\nHárom angol uralkodó (II. Károly, II. Jakab, majd III. Vilmos és II. Mária) udvarának szolgált orgonistaként, királyi hangszerfelügyelőként és zeneszerzőként. Művészetében a régi angol polifonikus hagyományt (William Byrd és Orlando Gibbons örökségét) olasz dallamossággal, harmóniai merészséggel és francia táncritmusokkal egyesítette, miközben az angol nyelv lejtését páratlan természetes beszédszerűséggel ültette át énekszólamokba.\n\n1689 körül Josias Priest chelsea-i lánynevelő intézete számára alkotta meg egyetlen teljesen végigénekelt operáját, a Dido és Aeneast (Z. 626), amelynek III. felvonásbeli búcsújelenete („When I am laid in earth”) a barokk lamento-irodalom egyik legnagyobb remekműve lett. Később sorra írta nagyszabású angol félig-operáit (King Arthur, The Fairy-Queen, Dioclesian) és Mária királynő 1695-ös temetési zenéjét; alig néhány hónappal később maga is elhunyt, és a Westminster Abbey-ben, orgonája közelében helyezték örök nyugalomra.',
    biographyTimeline: [
      {
        period: '1659 - 1678',
        place: 'Westminster, London',
        title: 'Fiúkórista a Chapel Royalban és korai udvari szolgálat',
        detail:
          'Zenészcsaládból indulva a királyi kápolna énekkarában tanult, majd hangszergondnokként és a királyi vonószenekar zeneszerzőjeként kezdte pályáját.',
      },
      {
        period: '1679 - 1685',
        place: 'London (Westminster Abbey és Chapel Royal)',
        title: 'A Westminster Abbey orgonistája és kamarazenei remekek',
        detail:
          'Húszévesen átvette a Westminster Abbey orgonistai székét John Blow-tól; ekkor születtek híres vonós fantáziái, triószonátái és II. Jakab koronázási himnuszai.',
      },
      {
        period: '1689',
        place: 'Chelsea, London',
        title: 'Dido és Aeneas (Z. 626) és a halhatatlan Dido-sirám',
        detail:
          'Josias Priest chelsea-i lányiskolája számára megkomponálta a Dido és Aeneas kamaraoperát, amelynek öttütemes kromatikus basszusra épülő siráma az angol barokk örök csúcspontja lett.',
        highlightsSalonWorkId: 'purcell-dido-lament',
      },
      {
        period: '1690 - 1695',
        place: 'London',
        title: 'Nagy félig-operák, királynői gyászzene és korai halál',
        detail:
          'A londoni színházak számára megalkotta a King Arthur és a The Fairy-Queen zenéjét, valamint Mária királynő temetési muzsikáját; 1695 novemberében, 36 évesen hunyt el, és a Westminster Abbey-ben nyugszik.',
      },
    ],
    historicalInfluences: [
      'Angol reneszánsz és kora barokk polifónia (William Byrd, Matthew Locke, John Blow)',
      'Itáliai barokk monódia, lamento-basszus és triószonáta (Monteverdi, Carissimi, Corelli)',
      'Francia udvari nyitány- és táncstílus (Jean-Baptiste Lully)',
    ],
    historicalLegacy:
      'Az „Orpheus Britannicus” néven tisztelt Purcell megteremtette az angol nyelvű barokk drámai énekművészet etalonját: közvetlenül hatott Georg Friedrich Händel londoni stílusára, a 20. században pedig Benjamin Britten és az angol zenei reneszánsz mesterei merítettek belőle életre szóló ihletet.',
    keyWorks: [
      {
        title: 'Dido és Aeneas',
        catalogOrYear: 'Z. 626 (1689 körül)',
        significance:
          'Az angol barokk opera első remekműve, benne Dido kromatikus ground bass sirámával.',
      },
      {
        title: 'King Arthur és The Fairy-Queen',
        catalogOrYear: 'Z. 628 (1691) / Z. 629 (1692)',
        significance:
          'A restaurációs londoni zenés színház (semi-opera) színgazdag, fantáziadús csúcsalkotásai.',
      },
      {
        title: 'Music for the Funeral of Queen Mary',
        catalogOrYear: 'Z. 860 (1695)',
        significance:
          'Komor rézfúvós- és kórusremekmű, amely hónapokkal később maga Purcell temetésén is felcsendült.',
      },
      {
        title: 'Fantáziák viola da gambákra és triószonáták',
        catalogOrYear: '1680 - 1683',
        significance:
          'A kontrapunktikus angol konszort-hagyomány és az olasz barokk szonáta merész szintézise.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Henry_Purcell',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Henry_Purcell',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  rossini: {
    portrait: {
      fileName: 'rossini.jpg',
      altText:
        'Gioachino Rossini portréfotója Párizsban (Étienne Carjat, 1865)',
      caption: 'Étienne Carjat párizsi portréfotója (1865)',
      creator: 'Étienne Carjat',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Composer_Rossini_G_1865_by_Carjat.jpg',
      objectPosition: 'center 22%',
    },
    birthDateAndPlace: '1792. február 29., Pesaro (Pápai Állam)',
    deathDateAndPlace: '1868. november 13., Passy (Párizs)',
    nationalityOrOrigin: 'Olasz (Pesaro / Bologna / Nápoly / Párizs)',
    majorCenters: ['Bologna', 'Velence', 'Milánó', 'Róma', 'Nápoly', 'Párizs'],
    biographyNarrative:
      'Gioachino Antonio Rossini a 19. század első felének legünnepeltebb olasz operakomponistája, a bel canto vígopera (opera buffa) és a komoly opera (opera seria) megújítója volt, akit kortársai a „pesarói hattyú” néven emlegettek. Kürtös édesapja és énekesnő édesanyja révén gyermekkorától színházak között nőtt fel, majd a bolognai Liceo Musicalében tanult, ahol Haydn és Mozart partitúráiért rajongva „il Tedeschino” (a kis német) becenevet kapott.\n\n1810 és 1829 között elképesztő tempóban harminckilenc operát komponált Európa vezető színpadaira: Velencében (Tancredi, Olasz nő Algírban), Milánóban, Nápolyban (ahol a San Carlo Színház zeneigazgatójaként működött), valamint Rómában, ahol 1816. február 20-án bemutatták minden idők leghíresebb vígoperáját, A sevillai borbélyt. Stílusát sziporkázó ritmikai szellemesség, kristálytiszta énekkoloratúra és az elhíresült „Rossini-crescendo” tette utánozhatatlanná.\n\n1824-ben Párizsban telepedett le, és az 1829-es Tell Vilmos monumentális francia grand opérája után, mindössze 37 éves korában visszavonult az operaszerzéstől. Hátralévő csaknem négy évtizedében ünnepelt szalonházigazdaként, ínyencként élt Bolognában és Párizsban, miközben két nagy egyházi művet (Stabat Mater, Petite messe solennelle) és szellemes kamaradarabok sorát („Öregkori bűnök” - Péchés de vieillesse) alkotta meg.',
    biographyTimeline: [
      {
        period: '1792 - 1810',
        place: 'Pesaro, Lugo és Bologna',
        title: 'Zenészcsaládi gyökerek és bolognai tanulmányok',
        detail:
          'Szökőnapon született Pesaróban; Bolognában Stanislao Mattei tanítványaként tanulmányozta Mozart és Haydn szimfonikus formáit, és 18 évesen bemutatta első egyfelvonásos operáját Velencében.',
      },
      {
        period: '1813 - 1817',
        place: 'Velence, Róma és Nápoly',
        title: 'Európai hírnév és A sevillai borbély (1816)',
        detail:
          'A Tancredi és az Olasz nő Algírban sikere után 1816-ban Rómában bemutatta A sevillai borbélyt, amelynek pezsgő nyitánya és kettős crescendója az egész világot meghódította.',
        highlightsSalonWorkId: 'rossini-barber-overture',
      },
      {
        period: '1815 - 1829',
        place: 'Nápoly és Párizs',
        title: 'A San Carlo évei és a Tell Vilmos csúcspontja',
        detail:
          'Nápolyban megújította az olasz opera seriát, majd Párizsban az 1829-es Tell Vilmossal megteremtette a francia grand opéra egyik sarokkövét, ezután visszavonult az operaszínpadtól.',
      },
      {
        period: '1830 - 1868',
        place: 'Bologna és Párizs (Passy)',
        title: 'Stabat Mater, párizsi szalon és kései egyházi remekek',
        detail:
          'Megkomponálta a Stabat Matert (1841), a Petite messe solennelle-t (1863) és a Péchés de vieillesse darabjait; 1868-ban Passyban hunyt el.',
      },
    ],
    historicalInfluences: [
      'Wolfgang Amadeus Mozart és Joseph Haydn klasszikus szimfonikus és operai formái',
      'Domenico Cimarosa és Giovanni Paisiello 18. századi olasz opera buffa hagyománya',
      'Az olasz bel canto énekiskola és a párizsi nagyopera színpadi dramaturgiája',
    ],
    historicalLegacy:
      'Rossini nyitányai, formai „kódja” és crescendói alapvetően meghatározták az egész 19. századi olasz és francia operát: Bellini, Donizetti és a fiatal Verdi közvetlenül az ő zenei architektúrájából nőtt ki, humoros szimfonikus lendülete pedig máig a koncerttermek kedvence.',
    keyWorks: [
      {
        title: 'A sevillai borbély (Il barbiere di Siviglia)',
        catalogOrYear: '1816 (Róma, Teatro Argentina)',
        significance:
          'Az olasz opera buffa halhatatlan csúcspontja és a Rossini-crescendo legismertebb példája.',
      },
      {
        title: 'Hamupipőke (La Cenerentola)',
        catalogOrYear: '1817 (Róma)',
        significance:
          'A bel canto koloratúrművészet és az együttes-komikum emberközeli mesterműve.',
      },
      {
        title: 'Tell Vilmos (Guillaume Tell)',
        catalogOrYear: '1829 (Párizs)',
        significance:
          'Utolsó, monumentális operája, amelynek négyrészes nyitánya világhírű szimfonikus tabló.',
      },
      {
        title: 'Stabat Mater és Petite messe solennelle',
        catalogOrYear: '1841 / 1863',
        significance:
          'A visszavonulás évtizedeinek két elmélyült, drámai és szellemes egyházzenei főműve.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gioachino_Rossini',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Gioachino_Rossini',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  bizet: {
    portrait: {
      fileName: 'bizet.jpg',
      altText:
        'Georges Bizet portréfotója Párizsban (Étienne Carjat, 1875)',
      caption: 'Étienne Carjat párizsi portréfotója (1875)',
      creator: 'Étienne Carjat',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Georges_bizet.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1838. október 25., Párizs',
    deathDateAndPlace: '1875. június 3., Bougival (Párizs mellett)',
    nationalityOrOrigin: 'Francia (Párizs)',
    majorCenters: ['Párizs', 'Róma (Villa Medici)'],
    biographyNarrative:
      'Georges Bizet (született Alexandre César Léopold Bizet) a 19. századi francia romantika rendkívüli hangszerelő- és színpadi géniusza volt, akinek rövid, mindössze 36 éves életútja az operatörténet egyik legnagyobb mérföldkövével, a Carmennel zárult. Kilencéves korában felvették a párizsi Conservatoire-ra, ahol Fromental Halévy zeneszerzés-növendékeként és briliáns zongoristaként tanult (maga Liszt Ferenc is elragadtatással méltatta lapról olvasási virtuozitását), 1857-ben pedig elnyerte a rangos Római Díjat (Prix de Rome).\n\nHárom évig élt a római Villa Mediciben, ahol a mediterrán fény, a friss színpadi karakterek és az olasz operavilág mély nyomot hagyott stílusán. Párizsba visszatérve megírta a Gyöngyhalászokat (Les pêcheurs de perles, 1863), a csillogó L\'Arlésienne (Az arles-i lány, 1872) kísérőzenét és a fiatalkori C-dúr szimfóniát (amelyet csak 1935-ben fedeztek fel újra), miközben gyakran anyagi nehézségekkel és a konzervatív operaházi közönség értetlenségével küzdött.\n\nUtolsó műve, az 1875. március 3-án a párizsi Opéra-Comique-ban bemutatott Carmen radikális realizmusával, spanyol-kubai táncritmusaival (Habanera, Seguidilla) és könyörtelen lélektani igazságával először megdöbbentette a korabeli kritikát. Bizet pontosan három hónappal a bemutató után, szívrohamban hunyt el, így már nem érhette meg, hogy néhány hónappal később Bécsben, majd az egész világon a Carmen az operairodalom egyik legtöbbet játszott, Nietzsche és Csajkovszkij által is csodált remekművévé váljon.',
    biographyTimeline: [
      {
        period: '1838 - 1857',
        place: 'Párizs (Conservatoire)',
        title: 'Csodagyermek-évek, C-dúr szimfónia és Római Díj',
        detail:
          'Kilencévesen a párizsi Conservatoire növendéke lett, 17 évesen megírta ragyogó C-dúr szimfóniáját, 1857-ben pedig elnyerte a Prix de Rome ösztöndíjat.',
      },
      {
        period: '1857 - 1860',
        place: 'Róma (Villa Medici)',
        title: 'Itáliai ösztöndíjas évek',
        detail:
          'Rómában és Dél-Itáliában elmélyült a színpadi dramaturgiában és a világos, napfényes hangszerelési színekben.',
      },
      {
        period: '1863 - 1872',
        place: 'Párizs',
        title: 'Gyöngyhalászok és Az arles-i lány (L\'Arlésienne)',
        detail:
          'Megalkotta a Gyöngyhalászok operát, a Jeux d\'enfants négykezes ciklust és az 1872-es L\'Arlésienne szimfonikus kísérőzenét.',
      },
      {
        period: '1875',
        place: 'Párizs (Opéra-Comique) és Bougival',
        title: 'A Carmen ősbemutatója és tragikusan korai halála',
        detail:
          '1875. március 3-án bemutatták a Carment a párizsi Salle Favart-ban; Bizet három hónappal később, 1875. június 3-án, 36 évesen hunyt el, mielőtt a mű világhódító útjára indult volna.',
        highlightsSalonWorkId: 'bizet-carmen-overture-habanera',
      },
    ],
    historicalInfluences: [
      'Charles Gounod és Fromental Halévy francia operahagyománya',
      'Wolfgang Amadeus Mozart és Gioachino Rossini tiszta hangszerelési arányai',
      'Spanyol és kubai népi-szaloni táncritmusok (habanera, seguidilla, Sebastián Iradier)',
    ],
    historicalLegacy:
      'A Carmen realizmusával, egzotikus-modális hangszínkezelésével és a tragikus sorsmotívum kezelésével közvetlen utat nyitott az olasz verizmus (Mascagni, Leoncavallo, Puccini) és a 20. századi modern zenés színház felé.',
    keyWorks: [
      {
        title: 'Carmen',
        catalogOrYear: '1875 (Párizs, Opéra-Comique)',
        significance:
          'A francia romantikus opera és a színpadi realizmus egyik legnagyobb hatású mesterműve.',
      },
      {
        title: 'L\'Arlésienne (Az arles-i lány) - szvitek',
        catalogOrYear: '1872',
        significance:
          'Provence-i hangulatokat idéző kísérőzene, a szaxofon egyik legelső ikonikus szimfonikus alkalmazásával.',
      },
      {
        title: 'Gyöngyhalászok (Les pêcheurs de perles)',
        catalogOrYear: '1863',
        significance:
          'A korai érettség egzotikus dallamvilágú operája, a világhírű tenor-bariton barátságduettel.',
      },
      {
        title: 'C-dúr szimfónia',
        catalogOrYear: '1855 (újrafelfedezés: 1935)',
        significance:
          'Tizenhét évesen írt, mozarti-mendelssohni frissességű szimfonikus remekmű.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Georges_Bizet',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Georges_Bizet',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  shostakovich: {
    portrait: {
      fileName: 'shostakovich.jpg',
      altText: 'Dmitrij Sosztakovics archív portréfotója',
      caption: 'Dmitrij Sosztakovics archív portréfotója (Wikimedia Commons)',
      creator: 'Ismeretlen szovjet fényképész (archív portré)',
      license: 'Közkincs / archív forrás (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B9_%D0%94%D0%BC%D0%B8%D1%82%D1%80%D0%B8%D0%B5%D0%B2%D0%B8%D1%87_%D0%A8%D0%BE%D1%81%D1%82%D0%B0%D0%BA%D0%BE%D0%B2%D0%B8%D1%87.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1906. szeptember 25., Szentpétervár (Orosz Birodalom)',
    deathDateAndPlace: '1975. augusztus 9., Moszkva (Szovjetunió)',
    nationalityOrOrigin: 'Orosz / szovjet (Szentpétervár - Leningrád / Moszkva)',
    majorCenters: ['Szentpétervár / Leningrád', 'Moszkva', 'Kujbisev (Szamara)'],
    biographyNarrative:
      'Dmitrij Dmitrijevics Sosztakovics a 20. század egyik legjelentősebb szimfonikus és kamarazenei zeneszerzője volt, akinek életművét tizenöt szimfónia, tizenöt vonósnégyes, versenyművek, operák, balettek, prelúdiumok és fúgák, valamint jelentős filmzenék fémjelzik. 1919 és 1925 között a Petrográdi (Leningrádi) Konzervatóriumban Makszimilian Stejnbergnél és Alekszandr Glazunovnál tanult, és mindössze tizenkilenc éves korában diplomamunkájával, az I. szimfóniával (1926) nemzetközi hírnevet szerzett.\n\nPályáját mélyen meghatározta a szovjet diktatúrával való folyamatos, gyakran életveszélyes feszültség. Miután 1934-es Kisvárosi Lady Macbeth című operáját 1936 januárjában a Pravda „Káosz a zene helyett” című névtelen vezércikke brutálisan elítélte, a zeneszerző visszavonta merész IV. szimfóniáját, majd az 1937-es sztálini nagy terror idején megírta az V. (d-moll) szimfóniát (op. 47). A mű 1937. november 21-i leningrádi bemutatója Jevgenyij Mravinszkij vezényletével megmentette pályáját és életét, miközben a felszíni klasszikus keret alatt mély, máig vitatott tragikus kétértelműséget hordoz.\n\nA második világháború alatt a blokád alá zárt város emlékére írt VII. („Leningrádi”) szimfónia világszerte a fasizmus elleni ellenállás jelképévé vált, ám 1948-ban a Zsdanov-féle formalizmusellenes kampány ismét megtörte hivatalos pozícióját. Sztálin 1953-as halála után született a X. szimfónia (saját D-Esz-C-H zenei monogramjával), a két csellóverseny, a 8. (c-moll) vonósnégyes, a XIII. („Babij Jar”) és a XIV. szimfónia, amelyekben egyre szikárabb, elmélyültebb kamarazenei és erkölcsi tanúságtétellé sűrítette hangját. 1975-ben hunyt el Moszkvában; művei szerzői jogi védelem alatt állnak Európában a halálát követő hetven évig.',
    biographyTimeline: [
      {
        period: '1906 - 1926',
        place: 'Szentpétervár / Leningrád',
        title: 'Konzervatóriumi évek és az I. szimfónia világsikere',
        detail:
          '1906-ban született Szentpéterváron; a Leningrádi Konzervatóriumban zongorát és zeneszerzést tanult, majd 1926-ban az I. szimfónia bemutatójával már 19 évesen nemzetközi figyelmet keltett.',
      },
      {
        period: '1927 - 1936',
        place: 'Leningrád és Moszkva',
        title: 'Avantgárd operák és az 1936-os Pravda-támadás',
        detail:
          'Az orr és a Kisvárosi Lady Macbeth sikere után 1936 januárjában a Pravda „Káosz a zene helyett” című cikke formalistaként bélyegezte meg, a IV. szimfónia bemutatóját pedig a nagy terror kezdetén visszavonták.',
      },
      {
        period: '1937',
        place: 'Leningrád (Filharmónia Nagyterme)',
        title: 'Az V. (d-moll) szimfónia (op. 47) életmentő ősbemutatója',
        detail:
          '1937. november 21-én Jevgenyij Mravinszkij vezényletével elsöprő sikerrel mutatták be az V. szimfóniát, amelynek fájdalmas Largója és kétértelmű D-dúr fináléja a 20. századi szimfonizmus alapkövévé vált.',
        highlightsSalonWorkId: 'shostakovich-sym5',
      },
      {
        period: '1941 - 1953',
        place: 'Leningrád, Kujbisev, Moszkva',
        title: 'Háborús szimfóniák, 1948-as meghurcoltatás és a X. szimfónia',
        detail:
          'Megalkotta a VII. („Leningrádi”) és VIII. szimfóniát, túlélte az 1948-as Zsdanov-rendeletet, majd 1953-ban a X. szimfóniával és a 24 prelúdium és fúgával nyitott új alkotói korszakot.',
      },
      {
        period: '1954 - 1975',
        place: 'Moszkva',
        title: 'Kései vonósnégyesek, versenyművek és búcsú-szimfóniák',
        detail:
          'A 8. vonósnégyes, az I. csellóverseny, a XIII. („Babij Jar”), XIV. és XV. szimfónia az önéletrajzi és filozófiai sűrítés csúcsára emelte életművét; 1975. augusztus 9-én hunyt el Moszkvában.',
      },
    ],
    historicalInfluences: [
      'Gustav Mahler tragikus-ironikus szimfonikus világa és kontrapunktja',
      'Ludwig van Beethoven és J. S. Bach formai és fúga-építészete',
      'Modeszt Muszorgszkij nyers orosz realizmusa és beszédszerű dallamossága',
    ],
    historicalLegacy:
      'A 20. századi szimfónia és vonósnégyes megkerülhetetlen klasszikusa, aki bebizonyította, hogy a nagyzenekari és kamarazenei forma a totalitárius cenzúra szorításában is képes maradandó, többértelmű emberi és művészi igazságot hordozni.',
    keyWorks: [
      {
        title: 'V. (d-moll) szimfónia',
        catalogOrYear: 'Op. 47 (1937)',
        significance:
          'A nagy terror árnyékában született, tragikus Largójáról és kétértelmű D-dúr fináléjáról híres szimfonikus főmű.',
      },
      {
        title: 'VII. („Leningrádi”) és X. (e-moll) szimfónia',
        catalogOrYear: 'Op. 60 (1941) / Op. 93 (1953)',
        significance:
          'A háborús ellenállás és a sztálini korszak utáni számvetés monumentális szimfonikus tablói.',
      },
      {
        title: '8. (c-moll) vonósnégyes',
        catalogOrYear: 'Op. 110 (1960)',
        significance:
          'A D-Esz-C-H monogramra épülő, önéletrajzi idézetekkel átszőtt, a háború és fasizmus áldozatainak ajánlott kamararemek.',
      },
      {
        title: 'Kisvárosi Lady Macbeth',
        catalogOrYear: 'Op. 29 (1934)',
        significance:
          'Elsöprő erejű 20. századi orosz opera, amely az 1936-os Pravda-támadás központi célpontja lett.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dmitri_Shostakovich',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Dmitrij_Dmitrijevics_Sosztakovics',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  paganini: {
    portrait: {
      fileName: 'paganini.jpg',
      altText: 'Niccolò Paganini romantikus portréfestménye',
      caption: 'Niccolò Paganini portréja (Wikimedia Commons)',
      creator: 'Történeti 19. századi portré (Wikimedia Commons)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Paganini.jpeg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1782. október 27., Genova (Genovai Köztársaság)',
    deathDateAndPlace: '1840. május 27., Nizza (Szárd Királyság)',
    nationalityOrOrigin: 'Olasz (Genova / Lucca / Európa koncerttermei)',
    majorCenters: ['Genova', 'Lucca', 'Milánó', 'Bécs', 'Párizs', 'London'],
    biographyNarrative:
      'Niccolò Paganini a 19. századi hangszeres virtuozitás és a romantikus művészmítosz megteremtője, minden idők leghíresebb hegedűművésze volt. Genovában született, gyermekkorától apja szigorú irányítása alatt tanult mandolinozni és hegedülni, majd már kamaszkorában önálló olaszországi hangversenykörutakra indult. 1805 és 1809 között Napóleon húga, Elisa Bonaparte luccai udvarában szolgált, ekkor formálódtak ki az op. 1-es 24 caprice első vázlatai és rendkívüli egyhúros (G-húros) előadásai.\n\n1820-ban a milánói Giovanni Ricordi kiadónál megjelent 24 caprice szólóhegedűre (op. 1) azonnal a hegedűirodalom legnagyobb technikai kihívásává vált: különösen a záró 24., a-moll caprice variációsorozata vált két évszázadon át Liszt, Brahms, Rahmanyinov és Lutosławski alkotó fantáziájának ihletőjévé (Wenli Zhou, 2012). 1828 és 1834 között Paganini diadalmas európai koncertkörúton hódította meg Bécset, Prágát, Berlint, Párizst és Londont: rendkívüli kettősfogásai, balkezes pizzicatói, üveghangjai és szuggesztív színpadi jelenléte nyomán „az ördög hegedűsének” nevezték. 1832-es párizsi fellépése közvetlenül inspirálta a húszéves Liszt Ferencet arra, hogy a „zongora Paganinijévé” váljon.\n\nEgészsége az 1830-as évek közepére megrendült, 1840-ben Nizzában hunyt el. Kedvenc 1743-as Guarneri del Gesù hegedűjét („Il Cannone”) szülővárosára, Genovára hagyományozta, ahol ma is a Palazzo Doria-Tursi őrzi. Művei Európában régóta közkincsek, technikai forradalma pedig a modern hegedűjátéktól a 20 - 21. századi elektromos gitárvirtuozitásig máig élő hagyományt teremtett (George Edgar Turner, 2015).',
    biographyTimeline: [
      {
        period: '1782 - 1801',
        place: 'Genova és Észak-Olaszország',
        title: 'Csodagyermek-évek és korai hegedűvirtuozitás',
        detail:
          '1782-ben született Genovában; apja szigorú gyakoroltatása után tizenévesen már önálló koncerteket adott Észak-Itáliában, és hozzájutott híres 1743-as Guarneri del Gesù („Il Cannone”) hegedűjéhez.',
      },
      {
        period: '1802 - 1820',
        place: 'Lucca és Milánó',
        title: 'A 24 caprice (op. 1) születése és 1820-as Ricordi-kiadása',
        detail:
          'Luccai udvari éveiben és itáliai turnéin dolgozta ki a 24 caprice szólóhegedűre írt variációit és etűdjeit; a ciklus 1820-ban jelent meg Milánóban a 24. (a-moll) caprice-szal a csúcsán.',
        highlightsSalonWorkId: 'paganini-caprice-24',
      },
      {
        period: '1828 - 1834',
        place: 'Bécs, Párizs, London',
        title: 'Európai diadalút és a romantikus virtuózmítosz születése',
        detail:
          'Bécsben császári kamaraművész lett, Párizsban 1832-ben mélyen megihlette az ifjú Liszt Ferencet, Londonban pedig a modern sztárkultusz első nemzetközi példájává vált.',
      },
      {
        period: '1835 - 1840',
        place: 'Parma, Párizs, Nizza',
        title: 'Kései évek, a genovai „Il Cannone” hagyaték és halála',
        detail:
          'Betegsége miatt visszavonult a pódiumtól, kedvenc Guarneri hegedűjét szülővárosára hagyta, majd 1840. május 27-én Nizzában hunyt el.',
      },
    ],
    historicalInfluences: [
      'Pietro Locatelli 1733-as L\'arte del violino caprice-hagyománya',
      'Az olasz bel canto operai dallamvezetés (Rossini, Bellini)',
      'A 18. századi itáliai hegedűiskola (Tartini, Viotti) és a gitár-kamarazene',
    ],
    historicalLegacy:
      'A modern hangszeres szólista és sztárvirtuóz archetípusának megteremtője: 24. caprice-a közvetlen láncszem a romantikus zongora- (Liszt, Brahms, Rahmanyinov) és a modern rockgitár-virtuozitás felé.',
    keyWorks: [
      {
        title: '24 caprice szólóhegedűre (különösen a 24., a-moll caprice)',
        catalogOrYear: 'Op. 1 (kiadva: 1820)',
        significance:
          'A szólóhegedű-technika enciklopédiája és a zenetörténet legtöbbet feldolgozott variációs témája.',
      },
      {
        title: '1. (D-dúr) és 2. (h-moll, „La Campanella”) hegedűverseny',
        catalogOrYear: 'Op. 6 (1817) / Op. 7 (1826)',
        significance:
          'Ragyogó operai dallamosságot és szédítő szólótechnikát egyesítő romantikus hegedűversenyek.',
      },
      {
        title: 'Le Streghe (Boszorkánytánc) és Mózes-fantázia a G-húrra',
        catalogOrYear: 'Op. 8 (1813) / MS 23 (1818 - 1819)',
        significance:
          'Színházi színpadi variációk és egyetlen mély G-húron játszott operai parafrázis, amelyek a 19. századi pódiummítoszt megalapozták.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Niccol%C3%B2_Paganini',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Niccol%C3%B2_Paganini',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  dvorak: {
    portrait: {
      fileName: 'dvorak.jpg',
      altText: 'Antonín Dvořák archív portréfotója',
      caption: 'Antonín Dvořák portréfotója (Wikimedia Commons)',
      creator: 'Történeti 19. századi fénykép (Wikimedia Commons)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Dvorak.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1841. szeptember 8., Nelahozeves (Cseh Királyság)',
    deathDateAndPlace: '1904. május 1., Prága (Osztrák-Magyar Monarchia)',
    nationalityOrOrigin: 'Cseh (Nelahozeves / Prága / New York)',
    majorCenters: ['Prága', 'Bécs', 'London', 'New York', 'Vysoká u Příbramě'],
    biographyNarrative:
      'Antonín Leopold Dvořák a 19. századi romantika egyik leggazdagabb dallamvilágú szimfonikusa és a cseh nemzeti zenekultúra világhírű klasszikusa volt. Egy Prága melletti faluban, mészáros és fogadós fiaként született, majd a prágai orgonaiskolában tanult, és éveken át brácsásként játszott Bedřich Smetana vezénylete alatt a cseh Ideiglenes Színház zenekarában. Pályájának nagy fordulatát Johannes Brahms baráti támogatása hozta el az 1870-es években: Brahms ajánlotta őt berlini kiadójának, Fritz Simrocknak, akinél a Szláv táncok (op. 46) 1878-ban azonnali európai hírnevet szerzett Dvořáknak.\n\n1892 és 1895 között meghívásra a New York-i National Conservatory of Music of America igazgatója lett. Amerikai évei alatt született a világhírű IX. („Az Újvilágból”) szimfónia (1893), az „Amerikai” vonósnégyes (op. 96), valamint utolsó nagy amerikai remekműve, a h-moll csellóverseny (op. 104, 1894 - 1895). A csellóversenyt mély hazavágyás és egykori szerelme, sógornője, Josefina Kaunitzová betegsége, majd 1895. májusi halála formálta megrendítő, személyes vallomássá (Zhuojun Bian, 2017).\n\n1895-ben visszatért Csehországba, a Prágai Konzervatórium professzora és igazgatója lett, és megalkotta kései szimfonikus költeményeit, valamint a Ruszalka című mesés operáját (1901). 1904-ben Prágában hunyt el; művei Európában közkincsek, és a klasszikus forma tiszta egyensúlyát egyesítik a közép-európai népzene meleg emberi szívével.',
    biographyTimeline: [
      {
        period: '1841 - 1873',
        place: 'Nelahozeves és Prága',
        title: 'Falusi gyerekkor, orgonaiskola és prágai zenekari évek',
        detail:
          '1841-ben született Nelahozevesben; prágai tanulmányai után Smetana zenekarában brácsázott, miközben kialakította önálló, romantikus szimfonikus stílusát.',
      },
      {
        period: '1875 - 1891',
        place: 'Prága, Bécs, London',
        title: 'Brahms barátsága, Szláv táncok és nemzetközi hírnév',
        detail:
          'Brahms közbenjárásával megjelentek a Szláv táncok (1878), majd a Stabat Mater, a VII. és VIII. szimfónia meghódította Bécset és Angliát; 1891-ben a Cambridge-i Egyetem díszdoktora lett.',
      },
      {
        period: '1892 - 1895',
        place: 'New York és Vysoká u Příbramě',
        title: 'Amerikai évek, „Az Újvilágból” szimfónia és a h-moll csellóverseny',
        detail:
          'A New York-i National Conservatory igazgatójaként komponálta a IX. szimfóniát és a h-moll csellóversenyt (op. 104), amelynek zárókódáját 1895 nyarán Josefina Kaunitzová halála után elégikus emlékművé írta át.',
        highlightsSalonWorkId: 'dvorak-cello-concerto',
      },
      {
        period: '1896 - 1904',
        place: 'Prága',
        title: 'Kései szimfonikus költemények, Ruszalka és prágai örökség',
        detail:
          'A Prágai Konzervatórium igazgatójaként megírta a Ruszalka operát (1901) és nemzedékeket nevelt fel; 1904. május 1-jén hunyt el Prágában.',
      },
    ],
    historicalInfluences: [
      'Johannes Brahms klasszikus-romantikus szimfonikus építészete és barátsága',
      'Bedřich Smetana és a cseh-morva népzenei dallam- és táncvilág (furiant, dumka)',
      'Franz Schubert lírai harmóniai színei és az amerikai spirituálék világa',
    ],
    historicalLegacy:
      'A 19. századi szimfonikus és kamarazenei irodalom egyik legmelegebb, legemberibb hangja, akinek h-moll csellóversenye a szólócselló és a nagyzenekar kapcsolatának máig felülmúlhatatlan etalonja.',
    keyWorks: [
      {
        title: 'h-moll csellóverseny',
        catalogOrYear: 'Op. 104, B. 191 (1894 - 1895)',
        significance:
          'A csellóirodalom legnagyobb hatású szimfonikus versenyműve, Josefina emlékének szentelt elégikus fináléval.',
      },
      {
        title: 'IX. (e-moll, „Az Újvilágból”) szimfónia',
        catalogOrYear: 'Op. 95 (1893)',
        significance:
          'Az amerikai évek világszerte ünnepelt szimfonikus főműve az angol kürt legendás Largo dallamával.',
      },
      {
        title: 'Szláv táncok és Ruszalka',
        catalogOrYear: 'Op. 46 / Op. 72 (1878, 1886) · Op. 114 (1901)',
        significance:
          'A közép-európai táncenergia és a költői cseh romantikus opera időtlen remekművei.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Anton%C3%ADn_Dvo%C5%99%C3%A1k',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Anton%C3%ADn_Dvo%C5%99%C3%A1k',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  berlioz: {
    portrait: {
      fileName: 'berlioz.jpg',
      altText: 'Hector Berlioz 1845-ös portré-litográfiája (August Prinzhofer)',
      caption: 'August Prinzhofer litográfiája Hector Berliozról (1845)',
      creator: 'August Prinzhofer (1845)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Hector-Berlioz-1845.png',
      objectPosition: 'center 18%',
    },
    birthDateAndPlace: '1803. december 11., La Côte-Saint-André (Franciaország)',
    deathDateAndPlace: '1869. március 8., Párizs (Franciaország)',
    nationalityOrOrigin: 'Francia (Isère / Párizs)',
    majorCenters: ['Párizs', 'Róma', 'Lipcse', 'Bécs', 'Pest', 'London'],
    biographyNarrative:
      'Louis-Hector Berlioz a francia romantika legmerészebb zenei forradalmára, a modern szimfonikus hangszerelés és a 19. századi programzene megteremtője volt. Orvos apja nyomására először Párizsban orvostanhallgatóként indult, de a párizsi Opera világa és Christoph Willibald Gluck, majd Beethoven szimfóniáinak felfedezése végleg a zeneszerzés felé fordította. 1827-ben a párizsi Odéon színházban látta Harriet Smithson ír Shakespeare-színésznőt Ophelia és Júlia szerepében; a viszonzatlan, majd 1833-ban házassághoz vezető lángoló rajongásból született 1830-ban a Fantasztikus szimfónia (op. 14), amely az idée fixe technikájával és újszerű zenekari hangszíneivel forradalmasította a szimfónia műfaját (Hope Salmonson, 2019; Mario Santoso, 2023).\n\n1830-ban elnyerte a Római Díjat (Prix de Rome), később pedig nagy európai karmesteri turnékon vezényelte műveit Németországban, Ausztriában, Oroszországban és Magyarországon is: 1846-os pesti látogatásán a Rákóczi-induló zenekari feldolgozása elsöprő diadalt aratott, és közeli szellemi barátságot ápolt Liszt Ferenccel. 1844-es Hangszereléstan című tankönyve (Grand traité d\'instrumentation) a modern nagyzenekar első rendszeres kézikönyve lett, amely Richard Strausstól a 20. századi filmzeneszerzőkig nemzedékeket tanított meg a hangszínek drámai erejére.\n\nÉlete utolsó évtizedeiben megalkotta monumentális operáját, A trójaiakat (Les Troyens), miközben párizsi zenekritikusként is élesen formálta kora ízlését. 1869-ben Párizsban hunyt el; látnoki hangszerelése, térakusztikája és irodalmi programzenei képzelete közvetlenül nyitotta meg az utat Liszt, Wagner, Mahler, Richard Strauss és a modern filmzene felé.',
    biographyTimeline: [
      {
        period: '1803 - 1826',
        place: 'La Côte-Saint-André és Párizs',
        title: 'Orvosi tanulmányoktól a párizsi Konzervatóriumig',
        detail:
          'Gyerekként fuvolán és gitáron tanult (zongorázni soha nem tanult meg!), majd az orvosi kart elhagyva a párizsi Konzervatóriumban Jean-François Le Sueur és Anton Reicha tanítványa lett.',
      },
      {
        period: '1827 - 1830',
        place: 'Párizs',
        title: 'Harriet Smithson, a Római Díj és a Fantasztikus szimfónia',
        detail:
          '1830 tavaszán megkomponálta a Fantasztikus szimfóniát (op. 14), amelynek december 5-i bemutatóján a fiatal Liszt Ferenc is lelkesen tapsolt.',
        highlightsSalonWorkId: 'berlioz-symphonie-fantastique',
      },
      {
        period: '1834 - 1846',
        place: 'Párizs, Németország, Pest',
        title: 'Harold Itáliában, Hangszereléstan és az 1846-os pesti Rákóczi-diadal',
        detail:
          'Megírta a Harold Itáliában és a Rómeó és Júlia szimfóniát, kiadta korszakalkotó Hangszereléstanát (1844), 1846 februárjában pedig Pesten fergeteges sikerrel mutatta be a Rákóczi-indulót.',
      },
      {
        period: '1856 - 1869',
        place: 'Párizs',
        title: 'A trójaiak és kései párizsi örökség',
        detail:
          'Vergilius Aeneise nyomán megalkotta élete nagy operai főművét (Les Troyens); 1869. március 8-án hunyt el Párizsban.',
      },
    ],
    historicalInfluences: [
      'Ludwig van Beethoven szimfonikus drámaisága (különösen a VI. Pastorale és a IX. szimfónia)',
      'Christoph Willibald Gluck és Carl Maria von Weber operai-zenekari kifejezőereje',
      'William Shakespeare, Goethe és a francia romantikus irodalom színházi képzelete',
    ],
    historicalLegacy:
      'A modern nagyzenekari hangszerelés és a romantikus programzene atyja: az idée fixe technikája közvetlenül vezetett Liszt szimfonikus költeményeihez, Wagner vezérmotívumaihoz és a 20 - 21. századi szimfonikus filmzenéhez.',
    keyWorks: [
      {
        title: 'Fantasztikus szimfónia (Symphonie fantastique)',
        catalogOrYear: 'Op. 14, H. 48 (1830)',
        significance:
          'A romantikus programzene és az idée fixe technika korszakalkotó nyitánya, a modern zenekari színfestés alapköve.',
      },
      {
        title: 'Faust elkárhozása (La Damnation de Faust)',
        catalogOrYear: 'Op. 24, H. 111 (1846)',
        significance:
          'Drámai legenda szimfonikus zenekarra és énekhangokra, benne az 1846-os pesti bemutató világhírű Rákóczi-indulójával.',
      },
      {
        title: 'Nagy hangszereléstan (Grand traité d\'instrumentation)',
        catalogOrYear: 'Op. 10 (1844)',
        significance:
          'A modern szimfonikus hangszerelés első rendszeres tankönyve, amelyet később Richard Strauss is kibővített.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hector_Berlioz',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Hector_Berlioz',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  smetana: {
    portrait: {
      fileName: 'smetana.jpg',
      altText: 'Bedřich Smetana archív portréfotója (Bain News Service)',
      caption: 'Bedřich Smetana archív portréfotója (Bain News Service)',
      creator: 'Bain News Service',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Smetana_LCCN2014716851_(cropped).jpg',
      objectPosition: 'center 16%',
    },
    birthDateAndPlace: '1824. március 2., Litomyšl (Cseh Királyság)',
    deathDateAndPlace: '1884. május 12., Prága (Osztrák-Magyar Monarchia)',
    nationalityOrOrigin: 'Cseh (Litomyšl / Prága / Göteborg)',
    majorCenters: ['Prága', 'Göteborg', 'Weimar', 'Jabkenice'],
    biographyNarrative:
      'Bedřich Smetana a cseh nemzeti zeneiskola megteremtője, az első világszerte ünnepelt cseh operák és szimfonikus költemények szerzője volt. Sörfőző mester fiaként már gyermekkorában csodagyerek zongorista volt, 1848-ban pedig Prágában Liszt Ferenc anyagi és erkölcsi támogatásával nyitotta meg zeneiskoláját. 1856 és 1861 között Svédországban, Göteborgban működött karmesterként és zongoraművészként, ahol Liszt weimari szimfonikus költeményeinek hatására írta első nagyszabású programzenéit.\n\n1861-es prágai hazatérése után a cseh nemzeti művelődés élére állt: a prágai Ideiglenes Színház (Prozatímní divadlo) első karmestereként megalkotta a cseh nemzeti vígopera máig legkedveltebb klasszikusát, Az eladott menyasszonyt (Prodaná nevěsta, 1866), zenekarában pedig a fiatal Antonín Dvořák is brácsázott. 1874 októberében azonban tragédia sújtotta: súlyos fülzúgás után néhány hét alatt teljesen és végérvényesen megsüketült.\n\nDöbbenetes művészi erővel, teljes siketségében, kizárólag belső hallására hagyatkozva komponálta meg élete főművét, a hat szimfonikus költeményből álló Hazám (Má vlast, 1874 - 1879) ciklust, benne a mindössze tizenkilenc nap alatt megírt Moldvával (Vltava), valamint az Életemből című e-moll vonósnégyest (Klaus Döge, 2018). 1884-ben Prágában hunyt el; a Moldva a közép-európai szimfonikus mesemondás örök jelképe lett.',
    biographyTimeline: [
      {
        period: '1824 - 1855',
        place: 'Litomyšl és Prága',
        title: 'Zongoravirtuóz ifjúság és Liszt Ferenc prágai pártfogása',
        detail:
          '1848-ban Liszt Ferencnek ajánlotta op. 1-es darabjait, aki segítette prágai zeneiskolája és zongoraművészi pályája elindítását.',
      },
      {
        period: '1856 - 1861',
        place: 'Göteborg és Weimar',
        title: 'Svédországi karmesteri évek és a szimfonikus költemény felfedezése',
        detail:
          'Göteborgban vezető karmesterként működött, és weimari látogatásai során magáévá tette Liszt szimfonikus költemény-eszményét.',
      },
      {
        period: '1862 - 1874',
        place: 'Prága',
        title: 'Az eladott menyasszony és a prágai cseh operahagyomány megteremtése',
        detail:
          '1866-ban bemutatta Az eladott menyasszonyt és a prágai Ideiglenes Színház vezető karmestere lett; 1874 októberében teljesen megsüketült.',
      },
      {
        period: '1874 - 1884',
        place: 'Prága és Jabkenice',
        title: 'A Hazám-ciklus és a Moldva (teljes siketségben megalkotott főmű)',
        detail:
          '1874 november-decemberében 19 nap alatt megírta a Moldvát (Vltava), majd 1879-ig befejezte a teljes hattételes Hazám ciklust.',
        highlightsSalonWorkId: 'smetana-moldau',
      },
    ],
    historicalInfluences: [
      'Liszt Ferenc weimari szimfonikus költemény-formája és személyes barátsága',
      'Hector Berlioz színes programzenei hangszerelése és Robert Schumann lírája',
      'A cseh népzene táncritmusai (polka, furiant) és a közép-európai nemzeti ébredés',
    ],
    historicalLegacy:
      'A cseh nemzeti szimfonizmus és opera alapító atyja: Dvořák, Janáček és Martinů nemzedékei mind Smetana dallamvilágából és programzenei mesemondásából indultak ki.',
    keyWorks: [
      {
        title: 'Hazám (Má vlast) - 2. tétel: Moldva (Vltava)',
        catalogOrYear: 'JB 1:112 (1874 - 1879)',
        significance:
          'A világirodalom legismertebb tájfestő szimfonikus költeménye, amelyet Smetana már teljes siketségében alkotott meg.',
      },
      {
        title: 'Az eladott menyasszony (Prodaná nevěsta)',
        catalogOrYear: 'JB 1:100 (1866)',
        significance:
          'A cseh nemzeti vígopera szikrázó nyitányú, táncos remekműve.',
      },
      {
        title: 'I. (e-moll, „Életemből”) vonósnégyes',
        catalogOrYear: 'JB 1:105 (1876)',
        significance:
          'Megrázó önéletrajzi kamarazene, amelynek fináléjában a magas, kitartott e hang Smetana süketségét jelző fülzúgását idézi meg.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bed%C5%99ich_Smetana',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Bed%C5%99ich_Smetana',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  holst: {
    portrait: {
      fileName: 'holst.jpg',
      altText: 'Gustav Holst portréfotója (Herbert Lambert)',
      caption: 'Herbert Lambert portréfotója Gustav Holstról',
      creator: 'Herbert Lambert',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Gustav_Holst.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1874. szeptember 21., Cheltenham (Anglia)',
    deathDateAndPlace: '1934. május 25., London (Anglia)',
    nationalityOrOrigin: 'Brit / angol (Cheltenham / London / Thaxted)',
    majorCenters: ['London', 'Cheltenham', 'Thaxted (Essex)', 'Cambridge (MA)'],
    biographyNarrative:
      'Gustav Theodore Holst (született von Holst) a 20. századi brit szimfonikus zene egyik legeredetibb látnoka, Ralph Vaughan Williams életre szóló barátja és A bolygók (op. 32) zeneszerzője volt. A londoni Royal College of Music növendékeként Charles Villiers Stanfordnál tanult, miközben profi harsonásként zenekarokban játszott, innen származott a rézfúvósok és a nagyzenekari akusztika rendkívüli, gyakorlati ismerete.\n\n1905-től haláláig a nyugat-londoni St Paul\'s Girls\' School zenetanára volt, ahol hangszigetelt zeneszobájában, valamint essexi otthonában, Thaxtedben komponálta legfőbb műveit. Érdeklődése rendkívül szerteágazó volt: az angol népdaloktól (Vaughan Williamsszel közös gyűjtőmunka) a szanszkrit irodalmon és indiai filozófián át az asztrológiai archetípusokig terjedt. Ez utóbbi ihlette 1914 és 1916 között héttételes szimfonikus főművét, A bolygókat (E. J. Veenstra, 2017).\n\nBár Holst szerény, visszahúzódó tanárként ambivalensen viszonyult A bolygók elsöprő világsikeréhez (későbbi műveiben, mint az Egdon Heath, szikárabb, befelé forduló nyelvet keresett), a Mars 5/4-es gépesített ostinatója, a Jupiter nemzeti himnusza és a Neptunusz néma végtelenbe oszló női kara kitörölhetetlen nyomot hagyott a 20 - 21. századi film- és videójáték-zenén (John Williamstől Hans Zimmerig). 1934-ben Londonban hunyt el; művei az Európai Unióban közkincsek.',
    biographyTimeline: [
      {
        period: '1874 - 1898',
        place: 'Cheltenham és London',
        title: 'Royal College of Music, harsonás évek és Vaughan Williams barátsága',
        detail:
          'A londoni Royal College of Music-on életre szóló barátságot kötött Ralph Vaughan Williamsszel, miközben zenekari harsonásként tanulta meg a nagyzenekar belső működését.',
      },
      {
        period: '1905 - 1913',
        place: 'London',
        title: 'St Paul\'s Girls\' School, indiai szövegek és angol népdal',
        detail:
          'A St Paul\'s Girls\' School zenetanáraként megalkotta a St Paul\'s Suite-et, miközben szanszkrit himnuszokat és angol népdalokat dolgozott fel.',
      },
      {
        period: '1914 - 1920',
        place: 'Thaxted (Essex) és London',
        title: 'A bolygók (op. 32) megkomponálása és londoni bemutatói',
        detail:
          '1914 és 1916 között megírta héttételes nagyzenekari főművét, amelyet Adrian Boult 1918-ban magánbemutatón, Albert Coates pedig 1920-ban nyilvánosan mutatott be Londonban.',
        highlightsSalonWorkId: 'holst-planets',
      },
      {
        period: '1921 - 1934',
        place: 'London és Harvard',
        title: 'Kései szikár mesterművek (Egdon Heath) és nemzetközi tanítás',
        detail:
          'Megkomponálta a Thomas Hardy ihlette Egdon Heath zenekari művet (1927), tanított a Harvard Egyetemen, és 1934. május 25-én hunyt el Londonban.',
      },
    ],
    historicalInfluences: [
      'Ralph Vaughan Williams és az angol népdal-reneszánsz modális világa',
      'Igor Stravinsky, Arnold Schönberg és Maurice Ravel korai 20. századi hangszerelési újításai',
      'Richard Wagner rézfúvós-dramaturgiája és a keleti (szanszkrit) filozófia',
    ],
    historicalLegacy:
      'A bolygók hangszerelése, 5/4-es ostinatója, bitonális színei és „fade-out” zárása a modern űr- és fantasy-filmzene (John Williams, Howard Shore, Hans Zimmer) közvetlen zenekari szótárává vált.',
    keyWorks: [
      {
        title: 'A bolygók (The Planets)',
        catalogOrYear: 'Op. 32, H. 125 (1914 - 1916)',
        significance:
          'A 20. századi szimfonikus hangszínfestészet világhírű mérföldköve hét asztrológiai karaktertételben.',
      },
      {
        title: 'St Paul\'s Suite vonószenekarra',
        catalogOrYear: 'Op. 29 Nr. 2 (1912 - 1913)',
        significance:
          'Angol népi táncritmusokkal és modális frissességgel átszőtt, közkedvelt vonószenekari szvit.',
      },
      {
        title: 'Egdon Heath',
        catalogOrYear: 'Op. 47, H. 172 (1927)',
        significance:
          'Holst legérettebb, szikár, poétikus kései zenekari műve Thomas Hardy regényvilága nyomán.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gustav_Holst',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Gustav_Holst',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  'john-williams': {
    portrait: {
      fileName: 'john-williams.jpg',
      altText:
        'John Williams zeneszerző és karmester portréfotója (Lindseysharpe, 2024)',
      caption: 'Lindseysharpe portréfotója John Williamsről (2024)',
      creator: 'Lindseysharpe',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:John_Williams_2024.jpg',
      objectPosition: 'center 20%',
    },
    birthDateAndPlace: '1932. február 8., Floral Park, New York (Egyesült Államok)',
    deathDateAndPlace: undefined,
    nationalityOrOrigin: 'Amerikai (New York / Los Angeles / Boston)',
    majorCenters: ['Los Angeles (Hollywood)', 'Boston', 'London', 'Bécs'],
    biographyNarrative:
      'John Towner Williams minden idők egyik legnagyobb hatású és legtöbbet díjazott szimfonikus filmzeneszerzője és karmestere (ötszörös Oscar- és huszonhatszoros Grammy-díjas, több mint ötven Oscar-jelöléssel). Zenész családban született New Yorkban, Los Angelesben a UCLA-n és Mario Castelnuovo-Tedescónál tanult zeneszerzést, majd a New York-i Juilliard Schoolban Rosina Lhévinne zongoranövendéke volt, miközben stúdió-dzsesszzongoristaként is tapasztalatot szerzett.\n\nSteven Spielberggel és George Lucasszal való évtizedes alkotói szövetsége során (A cápa, Star Wars, Superman, Indiana Jones, E.T., Schindler listája, Jurassic Park, Harry Potter) John Williams feltámasztotta és a 20 - 21. század globális tömegkultúrájának szívébe emelte a 19. századi nagyromantikus szimfonikus zenekart és a wagneri vezérmotívum-hálót (Frank Lehman, 2013; Giancarlo Lisi, 2026). Az 1977-es Star Wars és az 1980-as A Birodalom visszavág szimfonikus koncertszvitje közvetlenül kapcsolja össze Berlioz, Wagner, Richard Strauss, Korngold és Gustav Holst (A bolygók) örökségét a modern film- és videójáték-zenével.\n\n1980 és 1993 között a Boston Pops Orchestra vezető karmestere volt, több koncertversenyművet (hegedűre, csellóra, trombitára, kürtre) is írt, és kilencvenes éveiben is hatalmas ovációval vezényelte a Bécsi és a Berlini Filharmonikusokat. Élő szerzőként művei teljes körű szerzői jogi védelem alatt állnak.',
    biographyTimeline: [
      {
        period: '1932 - 1956',
        place: 'New York és Los Angeles',
        title: 'Juilliard School, Castelnuovo-Tedesco és hollywoodi stúdióévek',
        detail:
          'Klasszikus zongoristaként és zeneszerzőként végzett New Yorkban és Los Angelesben, miközben a hollywoodi aranykor nagy mestereinek (Franz Waxman, Bernard Herrmann, Alfred Newman) zenekaraiban zongorázott.',
      },
      {
        period: '1975 - 1982',
        place: 'London és Los Angeles',
        title: 'A cápa, a Star Wars-szvit és a szimfonikus filmzene újjászületése',
        detail:
          '1977-ben a London Symphony Orchestrával rögzítette a Star Wars partitúráját, majd 1980-ban A Birodalom visszavág (Birodalmi induló, Yoda témája) tételeivel tette teljessé az ikonikus koncertszvitet.',
        highlightsSalonWorkId: 'williams-star-wars-suite',
      },
      {
        period: '1980 - 1993',
        place: 'Boston',
        title: 'A Boston Pops Orchestra vezető karmestere',
        detail:
          'Tizenhárom évadon át vezette a legendás bostoni zenekart a Symphony Hallban, a szimfonikus filmzenét állandó hangversenytermi repertoárrá emelve.',
      },
      {
        period: '1993 - napjainkig',
        place: 'Los Angeles, Bécs, Berlin',
        title: 'Schindler listája, Harry Potter, versenyművek és európai filharmonikus koncertek',
        detail:
          'Itzhak Perlmannel megalkotta a Schindler listája főtémáját, több szóló-versenyművet írt, 2020-ban és 2021-ben pedig a Bécsi és a Berlini Filharmonikusok élén ünnepelte őt a világ.',
      },
    ],
    historicalInfluences: [
      'Richard Wagner vezérmotívum-hálója és Erich Wolfgang Korngold hollywoodi szimfonizmusa',
      'Gustav Holst (A bolygók), Szergej Prokofjev és Igor Stravinsky zenekari hangszerelése',
      'Csajkovszkij, Edward Elgar és az amerikai dzsessz-bigband ritmikai rugalmassága',
    ],
    historicalLegacy:
      'A 20 - 21. század legismertebb élő szimfonikus zeneszerzője, aki nemzedékek millióival szerettette meg a nagyzenekar hangját, és közvetlenül kijelölte a modern film- és videójáték-zenekari mesemondás útját.',
    keyWorks: [
      {
        title: 'Star Wars-szvit (Csillagok háborúja / A Birodalom visszavág)',
        catalogOrYear: 'Koncertszvit (1977 - 1980)',
        significance:
          'A modern szimfonikus vezérmotívum-technika világszerte ismert etalonja öt koncerttételben.',
      },
      {
        title: 'Schindler listája (főtéma szólóhegedűre és zenekarra)',
        catalogOrYear: '1993',
        significance:
          'Itzhak Perlman hegedűjátékára írt, megrendítően bensőséges 20. századi gyászdallam.',
      },
      {
        title: 'Indiana Jones, E.T., Jurassic Park és Harry Potter koncertszvitek',
        catalogOrYear: '1981 - 2004',
        significance:
          'A világ hangversenytermeinek leggyakrabban játszott kortárs szimfonikus programzenéi.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/John_Williams',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/John_Williams_(zeneszerz%C5%91)',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  schubert: {
    portrait: {
      fileName: 'schubert.jpg',
      altText: 'Franz Schubert portréfestménye (Wilhelm August Rieder, 1875)',
      caption: 'Wilhelm August Rieder festménye Franz Schubertről (1875)',
      creator: 'Wilhelm August Rieder (1875)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Franz_Schubert_by_Wilhelm_August_Rieder_1875.jpg',
      objectPosition: '50% 22%',
    },
    birthDateAndPlace: '1797. január 31., Himmelpfortgrund, Bécs (Habsburg Birodalom)',
    deathDateAndPlace: '1828. november 19., Bécs (Osztrák Császárság)',
    nationalityOrOrigin: 'Osztrák (Bécs)',
    majorCenters: ['Bécs', 'Zselíz (Zeliezovce)', 'Steyr', 'Graz'],
    biographyNarrative:
      'Franz Peter Schubert a bécsi klasszika és a romantika közötti legnagyobb hídépítő, valamint a romantikus műdal (Kunstlied) megteremtője volt. Mindössze harmincegy évet élt, mégis több mint hatszáz dalt, kilenc szimfóniát, tizenöt vonósnégyest, zongoraszonáták sorát és kamarazenei csúcsműveket hagyott maga után. A bécsi Császári Konviktus kóristájaként Antonio Salierinél tanult zeneszerzést, majd apja iskolájában segédtanítóként dolgozva már tizennyolc éves korában, 1815-ben megkomponálta Goethe versére A rémkirályt (Erlkönig, D. 328), amely egy csapásra drámai kamaraszínházzá emelte a zongorakíséretes dalt (Gabriela Coca, 2010).\n\n1818-ban és 1824-ben a felvidéki Zselízen (a történelmi Magyarország területén) Esterházy János Károly gróf leányainak zenetanáraként töltötte a nyarakat, ahol közvetlenül megismerkedett a magyar verbunkossal és népzenével (ennek gyümölcse többek között a Magyar divertimento, D. 818). Bécsben barátai, költők, festők és énekesek (köztük Johann Michael Vogl és Moritz von Schwind) házikoncerteken, úgynevezett „Schubertiádákon” ünnepelték műveit, miközben a nagy nyilvános koncerttermekben életében alig ismerték el zsenialitását.\n\n1822-től súlyos betegsége árnyékában fordult befelé művészete: ekkor született a „Befejezetlen” (h-moll) szimfónia, a „Nagy” C-dúr szimfónia, a Halál és a lányka vonósnégyes, az utolsó három zongoraszonáta, a C-dúr vonósötös és 1827-ben a huszonnégy dalból álló Téli utazás (Winterreise, D. 911; Natasha Loges, 2021; René Rusch, 2014). 1828. november 19-én, harmincegy évesen hunyt el Bécsben; saját kérésére Beethoven sírja közelében temették el.',
    biographyTimeline: [
      {
        period: '1797 - 1813',
        place: 'Bécs',
        title: 'Császári Konviktus és Antonio Salieri tanítványsága',
        detail:
          'Iskolamester apja és bátyja mellett hegedülni és zongorázni tanult, majd a bécsi udvari kápolna fiúkórusában Antonio Salierinél sajátította el a zeneszerzés mesterségét.',
      },
      {
        period: '1814 - 1816',
        place: 'Bécs',
        title: 'A romantikus Lied születése és A rémkirály (D. 328)',
        detail:
          '1814-ben megírta a Gretchen am Spinnradet, 1815-ben pedig 145 dalt komponált egyetlen év alatt, köztük Goethe balladájának lenyűgöző megzenésítését, A rémkirályt.',
        highlightsSalonWorkId: 'schubert-erlkonig',
      },
      {
        period: '1818 és 1824',
        place: 'Zselíz (Esterházy-birtok) és Bécs',
        title: 'Magyarországi nyarak és a bécsi Schubertiádák',
        detail:
          'Esterházy János Károly gróf zselízi kastélyában tanított, magába szívta a magyar népzenei és verbunkos színeket, Bécsben pedig baráti házi koncerteken („Schubertiádákon”) szólaltak meg művei.',
      },
      {
        period: '1827 - 1828',
        place: 'Bécs',
        title: 'A Téli utazás (Winterreise, D. 911) és az utolsó mesterművek',
        detail:
          'Súlyos betegsége árnyékában megalkotta a 24 dalos Téli utazást, a C-dúr vonósötöst és az utolsó három zongoraszonátát; 1828. november 19-én, 31 évesen hunyt el Bécsben.',
        highlightsSalonWorkId: 'schubert-winterreise',
      },
    ],
    historicalInfluences: [
      'Ludwig van Beethoven szimfonikus építészete és Wolfgang Amadeus Mozart dallamvilága',
      'Johann Wolfgang von Goethe, Friedrich Schiller és Wilhelm Müller német romantikus költészete',
      'A bécsi polgári tánczene (Ländler, keringő) és a zselízi magyar verbunkos-hagyomány',
    ],
    historicalLegacy:
      'A romantikus műdal (Kunstlied) és dalciklus atyja: a dúr-moll fénytörések, a merész terc-rokonságú modulációk és a zongora egyenrangú drámai szerepe közvetlenül vezetett Schumann, Brahms, Liszt, Mahler és a modern kamarazene felé.',
    keyWorks: [
      {
        title: 'A rémkirály (Erlkönig)',
        catalogOrYear: 'Op. 1, D. 328 (1815)',
        significance:
          'A romantikus átkomponált (durchkomponiert) ballada és a drámai zongorakíséret születési pillanata.',
      },
      {
        title: 'Téli utazás (Winterreise)',
        catalogOrYear: 'Op. 89, D. 911 (1827)',
        significance:
          'Huszonnégy dalból álló, lélektanilag páratlan dalciklus a magányról, emlékezésről és csendről.',
      },
      {
        title: 'VIII. (h-moll, „Befejezetlen”) és IX. (C-dúr, „Nagy”) szimfónia, C-dúr vonósötös',
        catalogOrYear: 'D. 759, D. 944, D. 956 (1822 - 1828)',
        significance:
          'A korai romantikus szimfonizmus és kamarazene „mennyei hosszúságú” csúcsművei.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Franz_Schubert',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Franz_Schubert',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  chopin: {
    portrait: {
      fileName: 'chopin.jpg',
      altText: 'Frédéric Chopin 1849-es dagerrotípia-portréfotója (Louis-Auguste Bisson)',
      caption: 'Louis-Auguste Bisson portréfotója Frédéric Chopinről (1849)',
      creator: 'Louis-Auguste Bisson (1849)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Frederic_Chopin_photo.jpeg',
      objectPosition: '50% 15%',
    },
    birthDateAndPlace: '1810. március 1., Żelazowa Wola (Varsói Hercegség, Lengyelország)',
    deathDateAndPlace: '1849. október 17., Párizs (Franciaország)',
    nationalityOrOrigin: 'Lengyel-francia (Varsó / Párizs)',
    majorCenters: ['Varsó', 'Bécs', 'Párizs', 'Valldemossa (Mallorca)', 'Nohant'],
    biographyNarrative:
      'Frédéric François Chopin (lengyelül Fryderyk Franciszek Chopin) a 19. századi romantikus zongoraművészet legköltőibb mestere, „a zongora költője”. Szinte teljes életművét szólózongorára (és két fiatalkori zongoraversenyre) írta, mégis páratlan gazdagságú harmóniai, dallami és hangszíni forradalmat hajtott végre. Varsóban nőtt fel lengyel édesanya és francia édesapa gyermekeként; már hétéves korától komponált, a Varsói Konzervatóriumban Józef Elsner tanítványa volt, és 1830 novemberében indult el Bécsbe, majd Párizsba - anélkül, hogy valaha visszatérhetett volna az 1830-as felkelés leverése után elnyomott hazájába.\n\nPárizsban hamar a szalonok és a romantikus művészvilág (Liszt Ferenc, Hector Berlioz, Eugène Delacroix, Vincenzo Bellini) ünnepelt alakja lett. 1832 - 1833-ban megjelent Három noktürnje (op. 9) az ír John Field műfaját olasz bel canto operaáriai díszítéssel, szabad jobbkezes rubatóval és a Pleyel-zongorák finom pedálrezonanciájával emelte világszínvonalra (William Rothstein, 2005; Michael Lehner, 2010). Egész életében támogatta hazája szellemi örökségét: több mint ötven mazurkájában és hősi polonézeiben a lengyel népi ritmusokat és modális fordulatokat emelte a magas művészet csúcsára.\n\n1838 és 1847 között George Sand francia írónővel élt, előbb a mallorcai Valldemossa kolostorában (ahol a 24 prelűd, op. 28 nagy része készült), majd Sand nohant-i birtokán, ahol legérettebb balladáit, scherzóit, noktürnjeit és szonátáit írta. Súlyos tüdőbetegsége következtében 1849. október 17-én, harminckilenc évesen hunyt el Párizsban; testét a Père-Lachaise temetőben, szívét pedig kérésére Varsóban, a Szent Kereszt-templom oszlopában helyezték örök nyugalomra.',
    biographyTimeline: [
      {
        period: '1810 - 1830',
        place: 'Żelazowa Wola és Varsó',
        title: 'Csodagyerek évek, Varsói Konzervatórium és a két zongoraverseny',
        detail:
          'Józef Elsner irányításával klasszikus alapokat (Bach, Mozart) és lengyel népi ritmusokat ötvözött; 1830-ban búcsút mondott Varsónak.',
      },
      {
        period: '1831 - 1833',
        place: 'Bécs és Párizs',
        title: 'Párizsi szalonok, Liszt-barátság és a Három noktürn, op. 9',
        detail:
          'Párizsban letelepedve megjelentette az op. 9 noktürnöket (Marie Pleyel ajánlásával), amelyek megalapozták nemzetközi hírnevét.',
        highlightsSalonWorkId: 'chopin-nocturnes-op9',
      },
      {
        period: '1838 - 1846',
        place: 'Valldemossa (Mallorca) és Nohant',
        title: 'George Sand, a 24 prelűd és az érett mesterművek',
        detail:
          'A mallorcai télen befejezte a 24 prelűdöt (op. 28), majd Nohant nyarain megalkotta a b-moll és h-moll szonátát, a négy balladát és a kései noktürnöket.',
      },
      {
        period: '1847 - 1849',
        place: 'London, Skócia és Párizs',
        title: 'Utolsó koncertek és párizsi búcsú',
        detail:
          'Romló egészsége ellenére 1848-ban Nagy-Britanniában koncertezett; 1849. október 17-én hunyt el Párizsban, szívét hazavitték Varsóba.',
      },
    ],
    historicalInfluences: [
      'Johann Sebastian Bach polifóniája (Wohltemperiertes Klavier) és Wolfgang Amadeus Mozart dallamtisztasága',
      'Vincenzo Bellini és az olasz bel canto opera énekes díszítésművészete',
      'John Field noktürnjei és a lengyel népzene táncritmusai (mazurka, polonéz)',
    ],
    historicalLegacy:
      'Minden későbbi zongorista-zeneszerző (Liszt, Debussy, Szkrjabin, Rahmanyinov) alapnyelve: a modern pedálkezelés, az idiomatikus kéz-ergonómia, a bel canto rubato és a merész kromatikus harmóniavilág megteremtője.',
    keyWorks: [
      {
        title: 'Három noktürn (b-moll, Esz-dúr, H-dúr)',
        catalogOrYear: 'Op. 9 (1830 - 1832)',
        significance:
          'A romantikus éjszakai zongoraköltészet és a Chopin-féle bel canto rubato világhírű nyitánya.',
      },
      {
        title: '24 prelűd és 24 etűd',
        catalogOrYear: 'Op. 28 (1839); Op. 10 & Op. 25 (1833 - 1837)',
        significance:
          'Bach nyomán mind a 24 hangnemet bejáró költői miniatűrök, illetve koncertdarabbá emelt technikai tanulmányok.',
      },
      {
        title: 'Négy ballada és II. (b-moll, „Gyászinduló”) zongoraszonáta',
        catalogOrYear: 'Op. 23, 38, 47, 52; Op. 35 (1835 - 1842)',
        significance:
          'A romantikus elbeszélő zongorai nagyforma drámai csúcspontjai.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Chopin',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Chopin',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  satie: {
    portrait: {
      fileName: 'satie.jpg',
      altText: 'Erik Satie 1920-as portréfotója (Henri Manuel)',
      caption: 'Henri Manuel portréfotója Erik Satie-ról (1920)',
      creator: 'Henri Manuel (1920)',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Ericsatie.jpg',
      objectPosition: '50% 24%',
    },
    birthDateAndPlace: '1866. május 17., Honfleur (Normandia, Franciaország)',
    deathDateAndPlace: '1925. július 1., Párizs (Franciaország)',
    nationalityOrOrigin: 'Francia (Normandia / Párizs - Arcueil)',
    majorCenters: ['Honfleur', 'Párizs (Montmartre)', 'Arcueil'],
    biographyNarrative:
      'Erik Alfred Leslie Satie a 20. századi modern zene legkülöncebb látnoka, aki szerény montmartre-i kávéházi zongoristaként olyan ötleteket dobott be a zenetörténetbe, amelyek egy egész évszázadot formáltak át. A párizsi Konzervatóriumban „a leglustább növendéknek” minősítették, ő azonban tudatosan elutasította a 19. századi német késő romantika súlyosságát: 1888-ban, mindössze huszonegy évesen megkomponálta a Három Gymnopédie-t (Trois Gymnopédies), amelyek lebegő nagy szeptimakkordjaikkal, modális tisztaságukkal és időtlen csendjükkel megelőlegezték az impresszionizmust és a minimalizmust (Peter Dayan, 2009).\n\n1890-ben barátságot kötött Claude Debussyvel (aki később két Gymnopédie-t zenekarra is hangszerelt), 1898-ban pedig a párizsi külvárosba, Arcueil-be költözött, ahonnan naponta gyalog járt be a városba. Negyvenévesen beiratkozott a Schola Cantorumba, hogy ellenpontot tanuljon, miközben szellemes, szürreális előadási utasításokkal ellátott zongoradarabokat (Gnossiennes, Vexations, Embryons desséchés) írt.\n\n1917-ben Jean Cocteau szövegével és Pablo Picasso kubista díszleteivel mutatta be a Parade című balettet (írógéppel, szirénával és pisztolylövéssel a zenekarban), 1920-ban pedig meghirdette a „bútorzene” (musique d\'ameublement) eszméjét: olyan környezeti hangteret, amely finoman jelen van a szobában, nem követel harsány reflektorfényt. Ez a látnoki gondolat vált később John Cage, a 20. századi minimalizmus és Brian Eno 1978-as ambient-forradalmának közvetlen kiindulópontjává (Marta García Quiñones, 2022).',
    biographyTimeline: [
      {
        period: '1866 - 1887',
        place: 'Honfleur és Párizs',
        title: 'Normandiai gyermekkor és lázadás a Konzervatórium ellen',
        detail:
          'Skót-francia családban született; a párizsi Konzervatórium akadémizmusát elhagyva a Montmartre művészvilágában és a Chat Noir kabaréban találta meg hangját.',
      },
      {
        period: '1888 - 1893',
        place: 'Párizs (Montmartre)',
        title: 'A Három Gymnopédie, a Gnossiennes és Debussy barátsága',
        detail:
          '1888-ban megalkotta a Három Gymnopédie-t, majd az ütemvonal nélküli Gnossiennes-sorozatot és a 840-szer ismétlendő Vexations-t.',
        highlightsSalonWorkId: 'satie-gymnopedies',
      },
      {
        period: '1905 - 1916',
        place: 'Arcueil és Párizs',
        title: 'Schola Cantorum és ironikus avantgárd miniatűrök',
        detail:
          'Negyvenévesen ellenpont-diplomát szerzett, és szellemes, dadaista humorú zongoraciklusokkal inspirálta a fiatal francia „Hatok” (Les Six) csoportját.',
      },
      {
        period: '1917 - 1925',
        place: 'Párizs',
        title: 'Parade (Picassóval), Socrate és a „bútorzene” (1920)',
        detail:
          '1917-ben botrányos sikerrel bemutatta a Parade balettet, 1920-ban elindította a „musique d\'ameublement” (ambient-előfutár) koncepciót; 1925-ben hunyt el Párizsban.',
      },
    ],
    historicalInfluences: [
      'A középkori gregorián ének és az egyházi modalitás (dór, fríg, líd hangsorok)',
      'A párizsi Montmartre kabarékultúrája (Chat Noir) és a szimbolista költészet',
      'Tudatos ellenállás Richard Wagner késő romantikus pátoszával szemben',
    ],
    historicalLegacy:
      'A 20. századi avantgárd, a minimalizmus és az ambient zene védőszentje: Debussy, Ravel, a francia Hatok, John Cage, Brian Eno, Max Richter, Joe Hisaishi és a nyugodt modern hangtájzenék (C418) közvetlen szellemi őse.',
    keyWorks: [
      {
        title: 'Három Gymnopédie (Trois Gymnopédies)',
        catalogOrYear: '1888',
        significance:
          'A mozdulatlan, modális zongoraköltészet és a későbbi ambient esztétika legismertebb ősképe.',
      },
      {
        title: 'Gnossiennes (Nr. 1 - 6)',
        catalogOrYear: '1890 - 1897',
        significance:
          'Ütemvonalak nélkül írt, misztikus keleti-modális dallamú, ironikus feliratokkal ellátott zongoradarabok.',
      },
      {
        title: 'Parade (balett) és Musique d\'ameublement („Bútorzene”)',
        catalogOrYear: '1917; 1920',
        significance:
          'A kubista-szürrealista színház és a környezeti hangtáj-gondolkodás úttörő mérföldkövei.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Erik_Satie',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Erik_Satie',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },

  debussy: {
    portrait: {
      fileName: 'debussy.jpg',
      altText: 'Claude Debussy portréfotója (Atelier Nadar, 1890 - 1910)',
      caption: 'Atelier Nadar portréfotója Claude Debussyről (restaurálás: Adam Cuerden)',
      creator: 'Atelier Nadar (restaurálás: Adam Cuerden)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Claude_Debussy_by_Atelier_Nadar.jpg',
      objectPosition: '50% 22%',
    },
    birthDateAndPlace: '1862. augusztus 22., Saint-Germain-en-Laye (Franciaország)',
    deathDateAndPlace: '1918. március 25., Párizs (Franciaország)',
    nationalityOrOrigin: 'Francia (Párizs)',
    majorCenters: ['Párizs', 'Róma (Villa Medici)', 'Eastbourne', 'Budapest (1910-es vendégszereplés)'],
    biographyNarrative:
      'Achille-Claude Debussy a 20. századi zenei modernizmus egyik legfontosabb megteremtője, a hangszín, a fénytörés és a szabad harmónia legnagyobb francia mestere volt. Tízéves korában került a párizsi Konzervatóriumba, 1884-ben elnyerte a Római Díjat, sorsfordító élménye azonban az 1889-es párizsi világkiállítás volt, ahol meghallotta a jávai gamelánzenekar lebegő pentaton és rétegzett ütőhangszeres hangzását (Mark McFarland, 2009). Szimbolista költők (Stéphane Mallarmé, Paul Verlaine) és a japán fametszetek (Hokusai) szellemében szakított a merev német funkcionális tonalitással: az akkord nála többé nem csupán feszültség és oldás eszköze, hanem önálló fény- és színfolt.\n\n1894-es Egy faun délutánja (Prélude à l\'après-midi d\'un faune) nyitó szólófuvolája sok zenetörténész szerint a modern zene tényleges kezdete. 1902-ben bemutatta suttogó, sejtelmes operáját, a Pelléas és Mélisande-ot, 1905-ben pedig egyetlen év alatt két világhírű remekművet adott közre: a véglegesített Suite bergamasque zongoraszvitet (benne a Desz-dúr Clair de lune-nel) és a három szimfonikus vázlatból álló A tengert (La mer), amelynek első kiadását Hokusai Nagy hulláma díszítette (Gregory J. Marion, 2007; Jessica E. Stankis, 2015).\n\nDebussy a magyar zenetörténetre is döntő hatást gyakorolt: Kodály Zoltán 1907-ben Párizsból hozta haza partitúráit Bartók Bélának, aki számára Debussy pentaton és modális szabadsága megnyitotta az utat a magyar parasztzene modern feldolgozásához, 1910 decemberében pedig maga Debussy is fellépett Budapesten. Az I. világháború utolsó évében, 1918. március 25-én hunyt el Párizsban, miközben a várost német tüzérség lőtte.',
    biographyTimeline: [
      {
        period: '1862 - 1889',
        place: 'Saint-Germain-en-Laye, Párizs, Róma',
        title: 'Konzervatórium, Római Díj és az 1889-es jávai gamelán-élmény',
        detail:
          'A Római Díj után az 1889-es párizsi világkiállításon felfedezte a jávai gamelán pentaton és rétegzett hangzásvilágát, amely alapjaiban formálta át stílusát.',
      },
      {
        period: '1890 - 1902',
        place: 'Párizs',
        title: 'Egy faun délutánja és a Pelléas és Mélisande opera',
        detail:
          'Mallarmé és Maeterlinck szimbolista költészete nyomán megalkotta a modern szimfonikus és operai hangszínköltészet első főműveit.',
      },
      {
        period: '1903 - 1905',
        place: 'Bourgogne, Párizs és Eastbourne',
        title: 'A tenger (La mer) és a Suite bergamasque (Clair de lune) 1905-ös kiadása',
        detail:
          '1905-ben egyidejűleg adta közre a véglegesített Suite bergamasque-ot (benne a Clair de lune-nel) és háromtételes zenekari csúcsművét, A tengert (La mer).',
        highlightsSalonWorkId: 'debussy-la-mer',
      },
      {
        period: '1906 - 1918',
        place: 'Párizs és Budapest (1910)',
        title: 'Prelűdök, 1910-es budapesti koncert és a kései szonáták',
        detail:
          'Megírta a 24 zongoraprelűdöt és a Gyermekkuckót, 1910 decemberében Budapesten vendégszerepelt (döntő hatással Bartókra és Kodályra), majd 1918-ban Párizsban hunyt el.',
        highlightsSalonWorkId: 'debussy-suite-bergamasque',
      },
    ],
    historicalInfluences: [
      'A 18. századi francia clavecin-mesterek (Couperin, Rameau) és Chopin zongorai színvilága',
      'Az 1889-es párizsi világkiállítás jávai gamelánzenekara és a japán fametszetek (Hokusai)',
      'Paul Verlaine, Stéphane Mallarmé szimbolista költészete, Muszorgszkij és Erik Satie harmóniai szabadsága',
    ],
    historicalLegacy:
      'A 20. századi zene hangszín- és harmóniai felszabadítója: egészhangú, pentaton és modális kollekciói közvetlenül formálták Ravelt, Bartókot, Kodályt, Messiaent, a modern dzsesszt (Bill Evans) és a mai filmzenét (Joe Hisaishi).',
    keyWorks: [
      {
        title: 'Suite bergamasque (benne: III. Clair de lune)',
        catalogOrYear: 'L. 75, CD 82 (1890 - 1905)',
        significance:
          'A francia barokk táncszvit és a holdfényes zongorai hangszínköltészet legkedveltebb szintézise.',
      },
      {
        title: 'A tenger (La mer) - három szimfonikus vázlat',
        catalogOrYear: 'L. 109, CD 111 (1903 - 1905)',
        significance:
          'A 20. századi szimfonikus hangszerelés, a szín-ellenpont és a ciklikus természetfestészet mérföldköve.',
      },
      {
        title: 'Egy faun délutánja és 24 prelűd zongorára',
        catalogOrYear: 'L. 86 (1894); L. 117 & L. 123 (1910 - 1913)',
        significance:
          'A modern zenei időkezelés és a zongorai hangszín-miniatűrök kimeríthetetlen kincsestára.',
      },
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Claude_Debussy',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Claude_Debussy',
    wikipediaAttribution:
      'Életrajzi adatok forrása: angol és magyar Wikipédia (CC BY-SA 4.0) alapján szerkesztve.',
  },
};

export const PERFORMER_BIOGRAPHIES: Readonly<
  Record<string, PerformerBiographyData>
> = {
  'reitze-smits': {
    portrait: {
      fileName: 'reitze-smits.jpg',
      altText:
        'Reitze Smits orgonaművész fekete-fehér portréja templomi orgona játszóasztalánál',
      caption: 'Reitze Smits portréja templomi orgona játszóasztalánál',
      creator: 'Családi kurátori portré',
      license: 'Zenei Szalon',
      objectPosition: '38% 34%',
    },
    birthYear: 1956,
    deathYear: undefined,
    nationalityOrOrigin: 'Hollandia',
    careerHighlights: [
      'Holland orgonaművész, csembalista, zeneszerző és zenepedagógus.',
      '1981-ben második díjat nyert a toulouse-i orgonaversenyen, 1982-ben pedig a brugge-i nemzetközi régi zenei orgonaversenyen.',
      'Évtizedeken át a zaltbommeli Szent Márton-templom kántor-orgonistája volt, 2006-tól pedig a vianeni Grote Kerk orgonistája.',
      'Zongora- és zenekari átiratai mellett a Holland Bach Társaság All of Bach projektjében készült felvételei tették nemzetközileg ismertté.',
    ],
    wikipediaUrl: 'https://nl.wikipedia.org/wiki/Reitze_Smits',
  },

  'david-goode': {
    portrait: {
      fileName: 'david-goode.jpg',
      altText:
        'David Goode orgonaművész portréja templomi orgona játszóasztalánál',
      caption: 'David Goode portréja templomi orgona játszóasztalánál',
      creator: 'Családi kurátori portré',
      license: 'Zenei Szalon',
      objectPosition: 'center 18%',
    },
    birthYear: 1971,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság',
    careerHighlights: [
      'Az Eton College zenei ösztöndíjasa, majd 1991 és 1994 között a cambridge-i King\'s College orgonaösztöndíjasa volt (tanárai: David Sanger és Jacques van Oortmerssen).',
      'Az oxfordi Christ Church sub-organistájaként, majd 2005 és 2022 között az Eton College orgonistájaként működött.',
      'Rendszeres fellépője a BBC Proms és a londoni Royal Festival Hall hangversenyeinek.',
      'Lemezre vette J. S. Bach és Max Reger teljes orgonaéletművét; zeneszerzőként többek között a Blitz Requiem (2013) alkotója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/David_Goode_(organist)',
  },

  'carlos-kleiber': {
    portrait: {
      fileName: 'carlos-kleiber.jpg',
      altText:
        'Carlos Kleiber a Staatskapelle Dresden lemezfelvételén (Hansjoachim Mirschel, 1973)',
      caption: 'A Staatskapelle Dresden lemezfelvételén (1973)',
      creator: 'Hansjoachim Mirschel',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Schallplatteneinspielung_der_Staatskapelle_Dresden_unter_Carlos_Kleiber.jpg',
      objectPosition: '52% 32%',
    },
    birthYear: 1930,
    deathYear: 2004,
    nationalityOrOrigin: 'Németország / Ausztria',
    careerHighlights: [
      '1930-ban Berlinben született Erich Kleiber osztrák karmester fiaként; a család 1935-ben Buenos Airesbe emigrált, ahol a Karl nevet Carlosra cserélte.',
      'Legendás perfekcionizmusáról és aprólékos próbafolyamatairól vált ismertté a nemzetközi zenei életben.',
      'Viszonylag kevés, ám kivétel nélkül etalonértékű felvételt hagyott hátra a klasszikus-romantikus repertoárban.',
      'Vezénylésében a szikrázó, táncos spontaneitást kíméletlen kottahűséggel ötvözte.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carlos_Kleiber',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Carlos_Kleiber',
  },

  'bernard-haitink': {
    portrait: {
      fileName: 'bernard-haitink.jpg',
      altText: 'Bernard Haitink amszterdami koncertportréja (Anefo / R. C. Croes, 1984)',
      caption: 'Amszterdami koncertportré (1984)',
      creator: 'Anefo / R. C. Croes',
      license: 'CC BY-SA 3.0 nl',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Bernard_Haitink_1984b.jpg',
    },
    birthYear: 1929,
    deathYear: 2021,
    nationalityOrOrigin: 'Hollandia',
    careerHighlights: [
      'Holland karmester és hegedűművész, 1961-től az amszterdami Királyi Concertgebouw Zenekar vezető karmestere.',
      'Vezető karmesterként irányította a London Philharmonic Orchestrát (1967 - 1979), a Glyndebourne Operát (1978 - 1988) és a londoni Royal Opera House együttesét (1987 - 2002).',
      'Később a Staatskapelle Dresden és a Chicago Symphony Orchestra (2006 - 2010) élén is meghatározó korszakot teremtett.',
      'Összesen 90 koncertet vezényelt a londoni BBC Promson (utoljára 2019-ben a Bécsi Filharmonikusokkal), Grammy- és 2015-ös Gramophone életműdíjas.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bernard_Haitink',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Bernard_Haitink',
  },

  'andres-orozco-estrada': {
    portrait: {
      fileName: 'andres-orozco-estrada.jpg',
      altText: 'Andrés Orozco-Estrada próbafotója vezénylés közben (Bastisinger, 2014)',
      caption: 'Próbafotó vezénylés közben (2014)',
      creator: 'Bastisinger',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Andres_Orozco_Estrada.jpg',
    },
    birthYear: 1977,
    deathYear: undefined,
    nationalityOrOrigin: 'Kolumbia / Ausztria',
    careerHighlights: [
      'Medellínben született hegedűművész és karmester, kolumbiai-osztrák kettős állampolgár.',
      '1997-ben költözött Bécsbe, ahol a bécsi Zene- és Előadóművészeti Egyetemen szerzett karmesteri képzést.',
      'Korábban a frankfurti hr-Sinfonieorchester vezető karmestere és a Houston Symphony zeneigazgatója volt.',
      'Vezető karmesteri posztot tölt be a RAI Nemzeti Szimfonikus Zenekar, a kölni Gürzenich Orchester és a Svéd Rádió Szimfonikus Zenekara élén is.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Andr%C3%A9s_Orozco-Estrada',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Andr%C3%A9s_Orozco-Estrada',
  },

  'vladimir-horowitz': {
    portrait: {
      fileName: 'vladimir-horowitz.jpg',
      altText: 'Vladimir Horowitz archív portréfotója (Bain News Service)',
      caption: 'Archív portréfotó (Bain News Service)',
      creator: 'Bain News Service',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:HorowitzBain.jpg',
    },
    birthYear: 1903,
    deathYear: 1989,
    nationalityOrOrigin: 'Orosz Birodalom (Kijev) / Egyesült Államok',
    careerHighlights: [
      '1903-ban Kijevben született orosz-amerikai zongoraművész; tízéves korában Alekszandr Szkrjabin előtt játszott, aki rendkívüli tehetségként méltatta.',
      'A 20. század egyik legnagyobb hatású virtuóz zongoraművésze, akinek hangszínpalettája és drámai feszültsége fogalommá vált.',
      '1932-es londoni Liszt h-moll szonáta felvétele a hangrögzítés történetének egyik legmeghatározóbb etalonja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vladimir_Horowitz',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Vladimir_Horowitz',
  },

  'emil-gilels': {
    portrait: {
      fileName: 'emil-gilels.jpg',
      altText: 'Emil Gilels stúdióportréja (Aram Alban, 1940 előtt)',
      caption: 'Aram Alban stúdióportréja (1940 előtt)',
      creator: 'Aram Alban',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Emil_Gilels_by_Aram_Alban.jpg',
    },
    birthYear: 1916,
    deathYear: 1985,
    nationalityOrOrigin: 'Odessza / Szovjetunió',
    careerHighlights: [
      '1916-ban Odesszában született abszolút hallású orosz-szovjet zongoraművész.',
      'Öt és fél éves korától Jakov Tkacs szigorú odesszai iskolájában alapozta meg rendkívüli billentyűs technikáját.',
      'Később Moszkvában Heinrich Neuhaus növendékeként teljesedett ki művészete.',
      'Klasszikus arányérzéke és nemes, monumentális zongorahangja miatt a 20. század legnagyobb zongoraművészei között tartják számon.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Emil_Gilels',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Emil_Grigorjevics_Gilelsz',
  },

  'claudio-arrau': {
    portrait: {
      fileName: 'claudio-arrau.jpg',
      altText: 'Claudio Arrau portréfotója (Allan Warren, 1974)',
      caption: 'Allan Warren portréfotója (1974)',
      creator: 'Allan Warren',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Claudio_Arrau_1_Allan_Warren.jpg',
    },
    birthYear: 1903,
    deathYear: 1991,
    nationalityOrOrigin: 'Chile / Egyesült Államok',
    careerHighlights: [
      '1903-ban a chilei Chillánban született csodagyerek, akit zongoratanár édesanyja indított el a pályán.',
      'Berlinben Martin Krause, Liszt Ferenc közvetlen tanítványa mellett sajátította el a weimari zongorahagyományt.',
      'Hatalmas repertoárja a barokktól a 20. századig ívelt: Bach, Mozart, Beethoven, Schubert, Chopin, Schumann, Liszt és Brahms műveinek egyaránt meghatározó tolmácsolója volt.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Claudio_Arrau',
  },

  'simon-rattle': {
    portrait: {
      fileName: 'simon-rattle.jpg',
      altText: 'Sir Simon Rattle koncertfotója (Petra Hajská, 2024)',
      caption: 'Petra Hajská koncertfotója (2024)',
      creator: 'Petra Hajská',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Simon_Rattle_(cropped).jpg',
    },
    birthYear: 1955,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság',
    careerHighlights: [
      '1955-ben született brit karmester; nemzetközi hírnevét a City of Birmingham Symphony Orchestra zeneigazgatójaként (1980 - 1998) alapozta meg.',
      '2002 és 2018 között a Berlini Filharmonikusok (Berliner Philharmoniker) vezető karmestere volt.',
      '2017 és 2023 között a London Symphony Orchestra zeneigazgatói posztját töltötte be.',
      '2023 szeptemberétől a Bajor Rádió Szimfonikus Zenekarának vezető karmestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Simon_Rattle',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Simon_Rattle',
  },

  'fritz-reiner': {
    portrait: {
      fileName: 'fritz-reiner.jpg',
      altText: 'Fritz Reiner archív portréfotója (Bain News Service)',
      caption: 'Archív portréfotó (Bain News Service)',
      creator: 'Bain News Service',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Fritz_Reiner_(cropped).jpg',
    },
    birthYear: 1888,
    deathYear: 1963,
    nationalityOrOrigin: 'Magyarország (Budapest) / Egyesült Államok',
    careerHighlights: [
      '1888-ban Budapesten (Reiner Frigyes néven) született; a budapesti Zeneakadémián Thomán Istvánnál (1903 - 1905), Hans Koesslernél (1905 - 1908) és Chován Kálmánnál (1907 - 1909) tanult.',
      '1922-ben vándorolt ki az Egyesült Államokba, ahol vezető amerikai zenekarok élén vált világhírűvé.',
      'Pályája csúcsán, az 1950-es és korai 1960-as években a Chicago Symphony Orchestra zeneigazgatójaként készített ikonikus Bartók-felvételeket.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Fritz_Reiner',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Reiner_Frigyes',
  },

  'vasily-petrenko': {
    portrait: {
      fileName: 'vasily-petrenko.jpg',
      altText: 'Vasily Petrenko backstage portréja (Brenda Dalle, 2013)',
      caption: 'Brenda Dalle backstage portréja (2013)',
      creator: 'Brenda Dalle',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Vasily_Eduardovich_Petrenko.jpg',
      objectPosition: '68% 18%',
    },
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Leningrád) / Egyesült Királyság',
    careerHighlights: [
      '1976-ban Leningrádban született orosz-brit karmester; a Szentpétervári Konzervatóriumban Ravil Martynovnál tanult, és Mariss Jansons, Jurij Temirkanov, valamint Esa-Pekka Salonen munkájából is merített.',
      '2002-ben megnyerte a cadaquési nemzetközi karmesterversenyt.',
      '2005-től hosszú korszakon át a Royal Liverpool Philharmonic Orchestra vezető karmestere volt.',
      'A londoni Royal Philharmonic Orchestra zeneigazgatójaként (valamint az Oslói Filharmonikusok élén készült felvételeivel) a 20. századi repertoár elismert tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vasily_Petrenko',
  },

  'luciano-pavarotti': {
    portrait: {
      fileName: 'luciano-pavarotti.jpg',
      altText: 'Luciano Pavarotti portréfotója (2004)',
      caption: 'Luciano Pavarotti portréfotója (2004)',
      creator: 'Kingkongphoto & www.celebrity-photos.com',
      license: 'CC BY-SA 2.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Luciano_Pavarotti_2004.jpg',
    },
    birthYear: 1935,
    deathYear: 2007,
    nationalityOrOrigin: 'Olaszország (Modena)',
    careerHighlights: [
      '1935-ben Modenában született; a 20. század egyik legismertebb és legnagyobb hatású lírai-spinto tenorja.',
      '1961-es Reggio Emilia-i Bohémélet-bemutatkozása után a milánói Scala, a londoni Covent Garden és a New York-i Metropolitan Opera vezető csillaga lett.',
      'A Három Tenor koncertjeivel és az 1993-as Central Park-i élő esttel milliók számára nyitotta meg az opera világát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Luciano_Pavarotti',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Luciano_Pavarotti',
  },

  'placido-domingo': {
    portrait: {
      fileName: 'placido-domingo.jpg',
      altText: 'Plácido Domingo koncertportréja',
      caption: 'Plácido Domingo portréfotója',
      creator: 'Fotografías - archimadrid.es',
      license: 'CC BY-SA 2.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Concierto_de_Pl%C3%A1cido_Domingo_(cropped).jpg',
    },
    birthYear: 1941,
    deathYear: undefined,
    nationalityOrOrigin: 'Spanyolország (Madrid)',
    careerHighlights: [
      '1941-ben Madridban született spanyol operaénekes (tenor, később bariton szerepekben is) és karmester.',
      'Több mint százötven operaszerepet énekelt el a világ vezető operaházaiban; Cavaradossi figuráját 1976-ban a római Angyalvárban forgatott legendás Tosca-filmben is megörökítette.',
      'Többszörös Grammy-díjas művész, az Operalia nemzetközi énekverseny alapítója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Pl%C3%A1cido_Domingo',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Pl%C3%A1cido_Domingo',
  },

  'balazs-janos': {
    portrait: {
      fileName: 'balazs-janos.jpg',
      altText: 'Balázs János zongoraművész portréfotója',
      caption: 'Balázs János portréfotója',
      creator: 'Balazsjanos1988',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Janos_Balazs_pianist.jpg',
    },
    birthYear: 1988,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Budapest)',
    careerHighlights: [
      '1988-ban Budapesten született Kossuth- és Liszt Ferenc-díjas magyar zongoraművész.',
      'A budapesti Liszt Ferenc Zeneművészeti Egyetem oktatója, a Cziffra György Fesztivál alapítója és művészeti vezetője.',
      'A romantikus virtuóz és parafrázis-hagyomány, valamint a kortárs magyar zongorairodalom (köztük Dubrovay László műveinek) világszerte elismert tolmácsolója.',
    ],
    wikipediaUrl:
      'https://hu.wikipedia.org/wiki/Bal%C3%A1zs_J%C3%A1nos_(zongoram%C5%B1v%C3%A9sz,_1988)',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Bal%C3%A1zs_J%C3%A1nos_(zongoram%C5%B1v%C3%A9sz,_1988)',
  },

  'janine-jansen': {
    portrait: {
      fileName: 'janine-jansen.jpg',
      altText: 'Janine Jansen hegedűművész portréfotója (Eric de Redelijkheid)',
      caption: 'Eric de Redelijkheid portréfotója',
      creator: 'Eric de Redelijkheid',
      license: 'CC BY-SA 2.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Internationaal_Kamermuziek_Festival_Utrecht_2019_(49311215841)_(cropped).jpg',
    },
    birthYear: 1978,
    deathYear: undefined,
    nationalityOrOrigin: 'Hollandia (Soest)',
    careerHighlights: [
      '1978-ban született holland hegedűművész, az utrechti Nemzetközi Kamarazenei Fesztivál alapítója.',
      'A Berlini Filharmonikusok, a Concertgebouw Zenekar és a Bécsi Filharmonikusok rendszeres szólistája.',
      '2004-es Vivaldi: A négy évszak lemezfelvétele és 2010-es utrechti élő koncertje nemzetközi hírnevet szerzett rendkívüli intenzitásával.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Janine_Jansen',
  },

  'voices-of-music': {
    portrait: {
      fileName: 'voices-of-music.png',
      altText: 'Voices of Music régizenei együttes emblémája',
      caption: 'A Voices of Music régizenei együttes emblémája',
      creator: 'Együttes embléma',
      license: 'Voices of Music',
      objectPosition: 'center center',
    },
    birthYear: undefined,
    foundingYear: 2007,
    nationalityOrOrigin: 'Egyesült Államok (San Francisco)',
    careerHighlights: [
      'San Franciscó-i székhelyű, nemzetközi hírű régizenei együttes, amelyet Hanneke van Proosdij és David Tayler vezet.',
      'Kizárólag korabeli (barokk és reneszánsz) hangszereken és historikus előadási gyakorlat mentén rögzíti koncertjeit.',
      'Nagy felbontású (4K és 8K) Vivaldi- és Corelli-felvételei világszerte több tízmillió hallgatóhoz juttatták el a historikus barokk előadásmódot.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Historically_informed_performance',
  },

  'adam-fischer': {
    portrait: {
      fileName: 'adam-fischer.jpg',
      altText: 'Fischer Ádám karmester portréfotója',
      caption: 'Fischer Ádám portréfotója',
      creator: 'Andreas Praefcke',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Adam_Fischer.jpg',
    },
    birthYear: 1949,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Budapest)',
    careerHighlights: [
      '1949-ben Budapesten született Kossuth-díjas magyar karmester, a Bécsi Állami Operaház tiszteletbeli tagja.',
      'Az Osztrák-Magyar Haydn Zenekar alapítójaként lemezre vette Joseph Haydn összes (104) szimfóniáját.',
      'A Danish Chamber Orchestra vezető karmestereként és a Budapesti Wagner-napok művészeti vezetőjeként nemzetközi etalonokat teremtett.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/%C3%81d%C3%A1m_Fischer',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Fischer_%C3%81d%C3%A1m',
  },

  'andris-nelsons': {
    portrait: {
      fileName: 'andris-nelsons.jpg',
      altText: 'Andris Nelsons karmester portréfotója',
      caption: 'Andris Nelsons koncertportréja',
      creator: 'Alexander Böhm',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Andris_Nelsons.JPG',
    },
    birthYear: 1978,
    deathYear: undefined,
    nationalityOrOrigin: 'Lettország (Riga)',
    careerHighlights: [
      '1978-ban Rigában született többszörös Grammy-díjas lett karmester (Mariss Jansons tanítványa).',
      'A Boston Symphony Orchestra zeneigazgatója (2014 óta) és a lipcsei Gewandhausorchester karmestere (Gewandhauskapellmeister, 2018 óta).',
      'A Lucerne Festival Orchestra, a Bécsi és a Berlini Filharmonikusok rendszeres vendégkarmestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Andris_Nelsons',
  },

  'shunske-sato': {
    portrait: {
      fileName: 'shunske-sato.jpg',
      altText:
        'Shunske Sato hegedűművész és karmester portréja barokk hegedűvel',
      caption: 'Shunske Sato portréja barokk hegedűvel',
      creator: 'Családi kurátori portré',
      license: 'Zenei Szalon',
      objectPosition: 'center 18%',
    },
    birthYear: 1984,
    deathYear: undefined,
    nationalityOrOrigin: 'Japán (Tokió) / Hollandia',
    careerHighlights: [
      '1984-ben Tokióban született hegedűművész, historikus barokk hegedűs és zenekarvezető.',
      '2018 és 2023 között a Netherlands Bach Society (Holland Bach Társaság) művészeti vezetője, az All of Bach sorozat meghatározó szólistája és koncertmestere.',
      'A Concerto Köln koncertmestereként és az Amszterdami Konzervatórium barokk hegedűtanáraként a historikus előadói nemzedék egyik kiemelkedő alakja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Shunske_Sato',
  },

  'john-eliot-gardiner': {
    portrait: {
      fileName: 'john-eliot-gardiner.jpg',
      altText: 'Sir John Eliot Gardiner karmester portréfotója',
      caption: 'Sir John Eliot Gardiner próbaportréja',
      creator: 'Quincena Musical',
      license: 'CC BY 2.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Gardiner_04_(28780455135)_(cropped).jpg',
    },
    birthYear: 1943,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság',
    careerHighlights: [
      '1943-ban született brit karmester, a 20. századi historikus régizenei mozgalom egyik úttörő alapítója.',
      'A Monteverdi Choir (1964), az English Baroque Soloists (1978) és az Orchestre Révolutionnaire et Romantique alapítója.',
      '2000-ben a Bach Cantata Pilgrimage keretében egyetlen év alatt Európa történelmi templomaiban szólaltatta meg J. S. Bach egyházi kantátáit.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/John_Eliot_Gardiner',
  },

  'hr-sinfonieorchester-baroque': {
    portrait: {
      fileName: 'hr-sinfonieorchester.png',
      altText: 'A frankfurti hr-Sinfonieorchester zenekar emblémája',
      caption: 'A frankfurti hr-Sinfonieorchester zenekar emblémája',
      creator: 'Zenekar embléma',
      license: 'hr-Sinfonieorchester',
      objectPosition: 'center center',
    },
    birthYear: undefined,
    foundingYear: 1929,
    nationalityOrOrigin: 'Németország (Frankfurt am Main)',
    careerHighlights: [
      '1929-ben alapított német rádió-szimfonikus zenekar (Hessischer Rundfunk, Frankfurt am Main), nemzetközi nevén Frankfurt Radio Symphony.',
      'Nagyzenekari Mahler- és Brahms-ciklusai mellett kamarazenekari összeállításban is kiemelkedő, nagy felbontású barokk és klasszikus koncertfelvételeket készít.',
      'Szabadon hozzáférhető digitális koncertarchívuma a világ egyik legnézettebb komolyzenei oktatási és előadói csatornája.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Frankfurt_Radio_Symphony',
  },

  bernstein: {
    portrait: {
      fileName: 'bernstein.jpg',
      altText: 'Leonard Bernstein portréfotója (Jack Mitchell)',
      caption: 'Jack Mitchell portréfotója',
      creator: 'Jack Mitchell',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Leonard_Bernstein_by_Jack_Mitchell_(high_quality).jpg',
    },
    birthYear: 1918,
    deathYear: 1990,
    nationalityOrOrigin: 'Egyesült Államok (Lawrence, Massachusetts)',
    careerHighlights: [
      '1918-ban született amerikai karmester, zeneszerző (West Side Story, Candide), zongoraművész és a televíziós Young People’s Concerts legendás zenepedagógusa.',
      '1943-ban Bruno Walter hirtelen betegsége miatt, próba nélkül ugrott be a New York Philharmonic élére, egyetlen délután alatt világhírűvé válva.',
      '1958 és 1969 között a New York Philharmonic zeneigazgatójaként készítette el etalon értékű Mahler- és 1958-as Sztravinszkij Tavaszi áldozat felvételeit.',
      'Tizenhatszoros Grammy-díjas művész, a Bécsi Filharmonikusok és a világ vezető zenekarainak karizmatikus vendégkarmestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Leonard_Bernstein',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Leonard_Bernstein',
  },

  'stravinsky-cond': {
    portrait: {
      fileName: 'stravinsky.jpg',
      altText:
        'Igor Stravinsky karmesteri és zeneszerzői archív portréfotója (Bain Collection / Library of Congress)',
      caption: 'Archív portréfotó (Bain Collection / Library of Congress)',
      creator: 'George Grantham Bain Collection / Library of Congress',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Igor_Stravinsky_LOC_32392u.jpg',
    },
    birthYear: 1882,
    deathYear: 1971,
    nationalityOrOrigin: 'Oroszország / Franciaország / Egyesült Államok',
    careerHighlights: [
      'Az 1920-as évektől élete végéig saját műveinek egyik legfontosabb és legrendszeresebb karmestere volt Európában és Amerikában.',
      'Az 1950-es és 1960-as években a Columbia Masterworks megbízásából a Columbia Symphony Orchestra élén sztereó lemezsorozatban rögzítette szinte teljes életművét.',
      '1960-as Tavaszi áldozat felvétele páratlan történeti dokumentum: száraz, borotvaéles ritmikai fegyelme hiteles viszonyítási pontot ad minden későbbi karmester számára.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Igor_Stravinsky',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Igor_Stravinsky',
  },

  solti: {
    portrait: {
      fileName: 'solti.jpg',
      altText: 'Sir Georg Solti (Solti György) portréfotója (Allan Warren)',
      caption: 'Allan Warren portréfotója',
      creator: 'Allan Warren',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Sir_George_Solti_6_Allan_Allan_Warren.jpg',
    },
    birthYear: 1912,
    deathYear: 1997,
    nationalityOrOrigin: 'Magyarország (Budapest) / Egyesült Királyság',
    careerHighlights: [
      '1912-ben Budapesten (Stern György néven) született; a budapesti Zeneakadémián Bartók Béla, Kodály Zoltán, Dohnányi Ernő és Weiner Leó tanítványa volt.',
      'A müncheni, frankfurti és a londoni Royal Opera House (Covent Garden) zeneigazgatójaként, valamint Wagner teljes Ring-ciklusának első stúdiófelvételével szerzett halhatatlan hírnevet.',
      '1969 és 1991 között huszonkét éven át vezette aranykorába a Chicago Symphony Orchestrát, amellyel 1990-ben Tokióban felejthetetlen Egy kiállítás képei koncertet adott.',
      'Harmincegy Grammy-díjával évtizedeken át tartotta a klasszikus zenei rekordot; végakarata szerint a budapesti Farkasréti temetőben, Bartók Béla sírja mellett nyugszik.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Georg_Solti',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Solti_Gy%C3%B6rgy',
  },

  fedoseyev: {
    portrait: undefined,
    birthYear: 1932,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Leningrád / Moszkva)',
    careerHighlights: [
      '1932-ben Leningrádban született orosz karmester, a Moszkvai Konzervatórium növendéke (Leo Ginzburg osztályában).',
      '1974-től öt évtizeden át volt a moszkvai Csajkovszkij Szimfonikus Zenekar (korábban az Össz-szövetségi Rádió és Televízió Nagy Szimfonikus Zenekara) művészeti vezetője és vezető karmestere.',
      '1997 és 2005 között a Bécsi Szimfonikusok (Wiener Symphoniker) vezető karmestereként is kiemelkedő szláv és közép-európai repertoárt épített.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vladimir_Fedoseyev',
  },

  bychkov: {
    portrait: {
      fileName: 'bychkov.jpg',
      altText: 'Semyon Bychkov karmester portréfotója (Alexander Böhm)',
      caption: 'Alexander Böhm portréfotója',
      creator: 'Alexander Böhm',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Semjon_Bytschkow.jpg',
    },
    birthYear: 1952,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Leningrád) / Egyesült Államok',
    careerHighlights: [
      '1952-ben Leningrádban született karmester, a legendás Ilja Muszin tanítványa a Leningrádi Konzervatóriumban; 1975-ben emigrált az Egyesült Államokba.',
      'Vezető karmestere volt az Orchestre de Paris (1989 - 1998) és a kölni WDR Szimfonikus Zenekar (1997 - 2010) együtteseinek.',
      '2018 óta a Cseh Filharmonikusok (Česká filharmonie) vezető karmestere és zeneigazgatója, valamint a BBC Symphony és az Oslo Philharmonic ünnepelt vendégkarmestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Semyon_Bychkov_(conductor)',
  },

  altinoglu: {
    portrait: {
      fileName: 'altinoglu.jpg',
      altText: 'Alain Altinoglu karmester portréfotója (Gerda Arendt)',
      caption: 'Gerda Arendt portréfotója',
      creator: 'Gerda Arendt',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:RM_interview_Alain_Altinoglu_(cropped).jpg',
    },
    birthYear: 1975,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Párizs, örmény gyökerekkel)',
    careerHighlights: [
      '1975-ben Párizsban született francia karmester, a Párizsi Konzervatórium (CNSMDP) növendéke és későbbi karmestertanára.',
      '2016 óta a brüsszeli Királyi Operaház (Théâtre Royal de la Monnaie) zeneigazgatója.',
      '2021 óta a frankfurti hr-Sinfonieorchester (Frankfurt Radio Symphony) vezető karmestere, ahol 2022-ben nagy sikerrel rögzítette Muszorgszkij és Ravel Egy kiállítás képei című művét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Alain_Altinoglu',
  },

  ishizaka: {
    portrait: {
      fileName: 'ishizaka.jpg',
      altText: 'Kimiko Douglass-Ishizaka zongoraművész portréfotója (RobertDouglass)',
      caption: 'RobertDouglass portréfotója',
      creator: 'RobertDouglass',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Kimiko_Douglass-Ishizaka.JPG',
    },
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország / Japán',
    careerHighlights: [
      '1976-ban Bonnban született német-japán zongoraművész, a kölni Zeneművészeti Főiskola növendéke és az Ishizaka Trio egykori tagja.',
      '2012-ben a berlini Teldex Stúdióban, közösségi finanszírozással rögzítette az Open Goldberg Variations projektet egy Bösendorfer 290 Imperial zongorán, és a teljes mesterfelvételt CC0 licenccel közkinccsé tette.',
      'Ezt követően Bach Das wohltemperierte Klavier I. kötetét és A fúga művészetét is hasonló nyílt szellemiségben, nagy szakmai elismeréssel vette lemezre.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Kimiko_Ishizaka',
  },

  schiff: {
    portrait: {
      fileName: 'schiff.jpg',
      altText: 'Sir András Schiff (Schiff András) portréfotója (Aliaksei Lastouski, 2026)',
      caption: 'Aliaksei Lastouski portréfotója (2026)',
      creator: 'Aliaksei Lastouski',
      license: 'CC0 (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Andr%C3%A1s_Schiff_(2026).jpg',
    },
    birthYear: 1953,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Budapest) / Egyesült Királyság',
    careerHighlights: [
      '1953-ban Budapesten született Kossuth-díjas magyar-brit zongoraművész és karmester; a budapesti Zeneakadémián Kadosa Pál, Kurtág György és Rados Ferenc növendéke volt.',
      'A világ egyik legtekintélyesebb Bach-, Haydn-, Mozart-, Beethoven-, Schubert- és Bartók-tolmácsolója, kétszeres Grammy- és Gramophone-díjas művész.',
      '1999-ben alapította a Cappella Andrea Barca kamarazenekart; 2014-ben a brit királynő lovaggá ütötte (Sir András Schiff).',
      'Bach Goldberg-variációit (BWV 988) több korszakos lemezfelvételen és élő hangversenyen is a kotta beszédszerű, spontán díszítésű mestereként keltette életre.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Andr%C3%A1s_Schiff',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Schiff_Andr%C3%A1s',
  },

  'tasmin-little': {
    portrait: undefined,
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság (London)',
    careerHighlights: [
      '1965-ben Londonban született brit hegedűművész, a Yehudi Menuhin School és a Guildhall School of Music and Drama növendéke.',
      'A BBC Proms és a világ vezető zenekarainak rendszeres szólistája, az angol hegedűrepertoár (Elgar, Delius, Vaughan Williams) kiemelkedő tolmácsolója.',
      '2013-ban Sir Andrew Davisszel és a BBC Philharmonic zenekarral a Chandos kiadónál rögzítette A felröppenő pacsirta egyik legelismertebb modern referencia-felvételét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tasmin_Little',
  },

  'andrew-davis': {
    portrait: {
      fileName: 'andrew-davis.jpg',
      altText: 'Sir Andrew Davis karmester portréfotója (Shin Sugino)',
      caption: 'Shin Sugino portréfotója',
      creator: 'Shin Sugino',
      license: 'Attribution (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Andrew_Davis_portrait_photograph_(S1569_fl0160_it0006).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1944,
    deathYear: 2024,
    nationalityOrOrigin: 'Egyesült Királyság (Ashridge)',
    careerHighlights: [
      '1944-ben született brit karmester és orgonaművész; a cambridge-i King\'s College ösztöndíjasa volt, majd 1999-ben lovaggá ütötték.',
      'Vezető karmestere volt a BBC Symphony Orchestrának (1989 - 2000), a Toronto Symphony Orchestrának, a Glyndebourne Operának és a Chicago Lyric Operának.',
      'A 20. századi brit repertoár (Elgar, Britten, Tippett, Vaughan Williams) egyik legautentikusabb és legszélesebb diszkográfiájú karmestere volt.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Andrew_Davis_(conductor)',
  },

  'iona-brown': {
    portrait: undefined,
    birthYear: 1941,
    deathYear: 2004,
    nationalityOrOrigin: 'Egyesült Királyság (Salisbury)',
    careerHighlights: [
      '1941-ben Salisburyben született brit hegedűművész és zenekarvezető; 1964-től az Academy of St Martin in the Fields oszlopos tagja, majd 1974-től koncertmestere és vezetője volt.',
      '1972-ben Sir Neville Marrinerrel közösen rögzítette Vaughan Williams The Lark Ascending című románcának máig egyik leghíresebb, etalonnak számító lemezfelvételét.',
      'Később a Norvég Kamarazenekar és a Los Angeles Chamber Orchestra művészeti vezetőjeként is világhírnevet szerzett.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Iona_Brown',
  },

  'neville-marriner': {
    portrait: {
      fileName: 'neville-marriner.jpg',
      altText: 'Sir Neville Marriner karmester portréfotója (Minnesota Orchestra, 1982)',
      caption: 'Minnesota Orchestra portréfotó (1982)',
      creator: 'Minnesota Orchestra',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Neville_Marriner,_1982.jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1924,
    deathYear: 2016,
    nationalityOrOrigin: 'Egyesült Királyság (Lincoln)',
    careerHighlights: [
      '1924-ben született brit hegedűművész és karmester, a 20. század egyik legtöbbet rögzített zenekarvezetője.',
      '1958-ban megalapította a világhírű Academy of St Martin in the Fields kamarazenekart, amellyel több mint 600 lemezfelvételt készített (köztük az Amadeus film zenéjét és a legendás 1972-es Vaughan Williams-albumot).',
      'Zeneigazgatója volt a Los Angeles Chamber Orchestrának, a Minnesota Orchestrának és a stuttgarti Rádiózenekarnak is; 1985-ben lovaggá ütötték.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Neville_Marriner',
  },

  'hilary-hahn': {
    portrait: {
      fileName: 'hilary-hahn.jpg',
      altText: 'Hilary Hahn hegedűművész portréfotója (Mariah-Yulia)',
      caption: 'Mariah-Yulia portréfotója',
      creator: 'Mariah-Yulia',
      license: 'Közkincs (Public Domain)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Hilary_Hahn.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1979,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Államok (Lexington, Virginia)',
    careerHighlights: [
      '1979-ben született háromszoros Grammy-díjas amerikai hegedűművész, a philadelphiai Curtis Institute of Music (Jascha Brodsky) növendéke.',
      'Kivételes intonációs tisztaságáról, tiszta vonóvezetéséről és a barokk (Bach) mellett a 20-21. századi versenyművek elkötelezett tolmácsolásáról híres.',
      'Vaughan Williams The Lark Ascending című művét stúdiólemezen és nemzetközi fesztiválkoncerteken (így a bukaresti George Enescu Fesztiválon is) mély bensőségességgel szólaltatta meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hilary_Hahn',
  },

  'stephen-cleobury': {
    portrait: {
      fileName: 'stephen-cleobury.jpg',
      altText: 'Sir Stephen Cleobury karmester portréfotója (VocalEssence)',
      caption: 'VocalEssence Ensemble Singers portréfotója',
      creator: 'VocalEssence Ensemble Singers',
      license: 'CC BY-SA 2.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Stephen_Cleobury.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1948,
    deathYear: 2019,
    nationalityOrOrigin: 'Egyesült Királyság (Bromley)',
    careerHighlights: [
      '1948-ban született brit orgonaművész és karnagy, a 20-21. századi angol kóruskultúra egyik legmeghatározóbb mestere.',
      '1982 és 2019 között, harminchét éven át vezette a világhírű Choir of King\'s College, Cambridge együttesét és a karácsonyi Nine Lessons and Carols szertartásokat.',
      'A BBC Singers vezető karmestere is volt; 2019-ben lovaggá ütötték, utolsó felvételei között rögzítette Mozart Ave verum corpusát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Stephen_Cleobury',
  },

  'kirill-petrenko': {
    portrait: {
      fileName: 'kirill-petrenko.jpg',
      altText:
        'Kirill Petrenko karmester a Berlini Filharmonikusok koncertjén (A.Savin, 2019)',
      caption: 'A.Savin koncertfotója (Berlin, 2019)',
      creator: 'A.Savin',
      license: 'Free Art License (FAL)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Berliner_Philharmoniker_at_Brandenburg_Gate_asv2019-08-24_img21.jpg',
      objectPosition: 'center 22%',
    },
    birthYear: 1972,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Omszk) / Ausztria',
    careerHighlights: [
      '1972-ben Omszkban született orosz-osztrák karmester; a bécsi Zene- és Előadóművészeti Egyetemen Uroš Lajovic növendéke volt.',
      'A berlini Komische Oper (2002 - 2007) és a müncheni Bajor Állami Operaház (2013 - 2020) főzeneigazgatójaként szerzett világhírnevet.',
      '2019 óta a Berlini Filharmonikusok (Berliner Philharmoniker) vezető karmestere; 2023-ban a barcelonai Sagrada Famíliában vezényelte Mozart Ave verum corpusát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Kirill_Petrenko',
  },

  'seraphic-fire': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2002,
    nationalityOrOrigin: 'Egyesült Államok (Miami, Florida)',
    careerHighlights: [
      '2002-ben Patrick Dupré Quigley által Miamiban alapított, kétszeres Grammy-jelölt professzionális amerikai kamarakórus.',
      'A gregoriántól és barokk oratóriumoktól a bécsi klasszikán át a kortárs amerikai kórusművekig átlátszó, vibrátószegény kamarazenei hangzásideált képvisel.',
      '2021-es Coral Gables-i Mozart Ave verum corpus előadásuk elmélyült, tágas tempójával a motetta kromatikus finomságait emeli ki.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Seraphic_Fire',
  },

  'daniel-hope': {
    portrait: {
      fileName: 'daniel-hope.jpg',
      altText: 'Daniel Hope hegedűművész próbafotója (Superbass, 2016)',
      caption: 'Superbass próbafotója (2016)',
      creator: 'Superbass',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:2016-09-02-EVYM_2016_Rehearsal-Daniel_Hope-7317.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1973,
    deathYear: undefined,
    nationalityOrOrigin: 'Dél-Afrika / Egyesült Királyság / Írország',
    careerHighlights: [
      '1973-ban Durbanban született, Londonban nevelkedett brit-ír hegedűművész, Yehudi Menuhin egyik legközelebbi pártfogoltja és a Beaux Arts Trio utolsó hegedűse.',
      '2016 óta a Zürcher Kammerorchester zeneigazgatója, a Deutsche Grammophon exkluzív művésze és hétszeres ECHO Klassik-díjas.',
      '2012-ben ő mutatta be és rögzítette világsikerű lemezen Max Richter Recomposed: Vivaldi - The Four Seasons ciklusát Berlinben.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Daniel_Hope_(violinist)',
  },

  'unsung-collective': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2020,
    nationalityOrOrigin: 'Egyesült Államok (New York, Harlem)',
    careerHighlights: [
      '2020-ban Dr. Tyrone Clinton által Harlemben (New York) alapított, többnemzedékes professzionális kamarazenekar és énekegyüttes.',
      'Küldetése a klasszikus és kortárs zenekari repertoár befogadó, vibráló élő előadása és az afroamerikai klasszikus zenészek közösségi támogatása.',
      '2022-es harlemi koncertjükön Michael Jorgensen hegedűszólójával teljes egészében megszólaltatták Max Richter Recomposed ciklusát.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Recomposed_by_Max_Richter:_Vivaldi_%E2%80%93_The_Four_Seasons',
  },

  'jean-rondeau': {
    portrait: {
      fileName: 'jean-rondeau.jpg',
      altText: 'Jean Rondeau csembalóművész portréfotója (Erran News)',
      caption: 'Erran News portréfotója',
      creator: 'Erran News',
      license: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Jean_Rondeau.jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1991,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Párizs)',
    careerHighlights: [
      '1991-ben Párizsban született francia csembalóművész és zongoraművész; a Párizsi Konzervatóriumban Blandine Verlet és Olivier Baumont növendéke volt.',
      '2012-ben, mindössze huszonegy évesen megnyerte a brugge-i Nemzetközi Csembalóversenyt, és az Erato kiadó exkluzív művésze lett.',
      '2017-ben a Netherlands Bach Society All of Bach sorozatában (Brugge, kétmanuálos csembalón), majd 2022-ben lemezen is emlékezetes, minden ismétlést megtartó Goldberg-variációk (BWV 988) tolmácsolást alkotott.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Jean_Rondeau_(musician)',
  },

  'glenn-gould': {
    portrait: {
      fileName: 'glenn-gould.jpg',
      altText: 'Glenn Gould zongoraművész portréfotója (Richard Avedon, 1961)',
      caption: 'Richard Avedon portréfotója (1961)',
      creator: 'Richard Avedon',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Glenn_Gould_1961_(cropped).jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1932,
    deathYear: 1982,
    nationalityOrOrigin: 'Kanada (Toronto)',
    careerHighlights: [
      '1932-ben Torontóban született kanadai zongoraművész, a 20. század egyik legikonikusabb és legvitatottabb Bach-tolmácsolója.',
      '1955-ös bemutatkozó Goldberg-variációk felvétele elektromos energiájával és röntgenéles polifóniájával egy csapásra világsztárrá tette, 1964-ben pedig visszavonult a koncertpódiumtól, hogy a stúdiófelvétel művészetének szentelje magát.',
      '1981-es, halála előtt egy évvel rögzített második Goldberg-variációk (BWV 988) felvétele elmélyült, arányos tempórendjével és kristálytiszta polifóniájával minden idők egyik legnagyobb lemezlegendája.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Glenn_Gould',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Glenn_Gould',
  },

  'ivan-fischer': {
    portrait: {
      fileName: 'ivan-fischer.jpg',
      altText: 'Fischer Iván karmester portréfotója (Kispados, 2015)',
      caption: 'Kispados portréfotója (2015)',
      creator: 'Kispados',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Fischer_Iv%C3%A1n_(2015).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1951,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Budapest)',
    careerHighlights: [
      '1951-ben Budapesten született Kossuth-díjas magyar karmester és zeneszerző (Hans Swarowsky bécsi tanítványa, Fischer Ádám öccse).',
      '1983-ban Kocsis Zoltánnal közösen megalapította a Budapesti Fesztiválzenekart (BFZ), amelyet a világ legjobb szimfonikus zenekarai közé emelt.',
      'A Konzerthausorchester Berlin tiszteletbeli karmestere és a Concertgebouw Zenekar rendszeres vendége; Kodály- (Galántai táncok, Háry János) és Bartók-felvételei nemzetközi etalonok.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Iv%C3%A1n_Fischer',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Fischer_Iv%C3%A1n',
  },

  'john-williams': {
    portrait: {
      fileName: 'john-williams.jpg',
      altText: 'John Williams karmester és zeneszerző portréfotója (Lindseysharpe, 2024)',
      caption: 'Lindseysharpe portréfotója (2024)',
      creator: 'Lindseysharpe',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:John_Williams_2024.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1932,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Államok (New York)',
    careerHighlights: [
      '1932-ben született ötszörös Oscar- és huszonhatszoros Grammy-díjas amerikai zeneszerző és karmester.',
      '1980 és 1993 között a Boston Pops Orchestra vezető karmestere volt, és rendszeresen vezényelte a Bécsi és a Berlini Filharmonikusokat is.',
      'A Reszkessetek, betörők! (Home Alone, 1990) filmzenekari Carol of the Bells hangszerelése új nemzedékek számára tette világhírűvé Leontovych négyhangos ukrán ostinatóját.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/John_Williams',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/John_Williams_(zeneszerz%C5%91)',
  },

  voces8: {
    portrait: {
      fileName: 'voces8.jpg',
      altText: 'A VOCES8 brit a cappella vokálegyüttes portréfotója (VOCES8 Foundation)',
      caption: 'VOCES8 Foundation együttesportré',
      creator: 'VOCES8 Foundation',
      license: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:KK_00587.jpg',
      objectPosition: 'center 28%',
    },
    birthYear: undefined,
    foundingYear: 2005,
    nationalityOrOrigin: 'Egyesült Királyság (London)',
    careerHighlights: [
      '2005-ben egykori Westminster-apátsági fiúkóristák által alapított, Grammy-jelölt brit nyolctagú a cappella vokálegyüttes.',
      'Repertoárja a reneszánsz polifóniától és barokk motettáktól a kortárs kórusművekig és karácsonyi énekekig ível, kristálytiszta intonációval és bársonyos hangszín-összeolvadással.',
      'A londoni VOCES8 Centre művészeti központon keresztül világszerte évente több tízezer diákot von be a közösségi kóruséneklésbe.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/VOCES8',
  },

  'vienna-boys-choir': {
    portrait: {
      fileName: 'vienna-boys-choir.jpg',
      altText: 'A Bécsi Fiúkórus (Wiener Sängerknaben) koncertfotója (Andreas Praefcke)',
      caption: 'Andreas Praefcke koncertfotója',
      creator: 'Andreas Praefcke',
      license: 'CC BY 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Wiener_Saengerknaben.jpg',
      objectPosition: 'center 32%',
    },
    birthYear: undefined,
    foundingYear: 1498,
    nationalityOrOrigin: 'Ausztria (Bécs)',
    careerHighlights: [
      '1498-ban I. Miksa császár alapította a bécsi udvari kápolna fiúkórusát, amely több mint ötszáz éve őrzi az osztrák-közép-európai vokális hagyományt.',
      'Soraiból olyan zeneszerzők nőttek ki vagy dolgoztak velük szorosan együtt, mint Joseph Haydn, Franz Schubert, Anton Bruckner és Gustav Mahler.',
      'A bécsi Hofburgkápolnában és karácsonyi koncertjeiken a Stille Nacht (Csendes éj) autentikus osztrák hangzásideálját közvetítik világszerte.',
    ],
    wikipediaUrl: "https://en.wikipedia.org/wiki/Vienna_Boys'_Choir",
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/B%C3%A9csi_Fi%C3%BAk%C3%B3rus',
  },

  pentatonix: {
    portrait: {
      fileName: 'pentatonix.jpg',
      altText: 'A Pentatonix amerikai a cappella együttes fotója (Anthony Quintano, 2023)',
      caption: 'Anthony Quintano fotója (New York, 2023)',
      creator: 'Anthony Quintano',
      license: 'CC BY 2.0',
      commonsUrl:
        "https://commons.wikimedia.org/wiki/File:Macy's_Thanksgiving_Day_Parade_2023_New_York_City_(53353384509)_(cropped).jpg",
      objectPosition: 'center 25%',
    },
    birthYear: undefined,
    foundingYear: 2011,
    nationalityOrOrigin: 'Egyesült Államok (Arlington, Texas)',
    careerHighlights: [
      '2011-ben Texasban alakult háromszoros Grammy-díjas amerikai öttagú a cappella vokálegyüttes.',
      'Klasszikus kóruspolifóniát, modern harmóniákat és vokális ütőhangszeres (beatbox) ritmikát ötvöző feldolgozásaik világszerte százmilliókhoz juttatták el az a cappella műfajt.',
      '2012-es Carol of the Bells feldolgozásuk a 21. század egyik legnézettebb modern karácsonyi vokálfelvétele.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Pentatonix',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Pentatonix',
  },

  'constantinos-carydis': {
    portrait: {
      fileName: 'constantinos-carydis.jpg',
      altText:
        'Constantinos Carydis karmester fekete-fehér portréja zenekari próba közben a karmesteri pódiumon',
      caption: 'Constantinos Carydis karmesteri portréja hangversenyteremben',
      creator: 'Családi kurátori portré',
      license: 'Zenei Szalon',
      objectPosition: '50% 24%',
    },
    birthYear: 1974,
    deathYear: undefined,
    nationalityOrOrigin: 'Görögország (Athén)',
    careerHighlights: [
      '1974-ben Athénban született görög karmester; zongorát és zeneelméletet Athénban, karmesterkedést Münchenben tanult.',
      'A Bécsi Állami Operaház, a Bajor Állami Operaház, a londoni Covent Garden, a Bécsi és a Berlini Filharmonikusok, valamint a frankfurti hr-Sinfonieorchester ünnepelt vendégkarmestere.',
      'Rendkívül élénk ritmikai fantáziával és színházi erejű agogikával vezényli Kodály Galántai táncait és a 20. századi zenekari repertoárt.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Constantinos_Carydis',
  },

  'juraj-valcuha': {
    portrait: undefined,
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Szlovákia (Pozsony)',
    careerHighlights: [
      '1976-ban Pozsonyban született szlovák karmester, aki a Pozsonyi Konzervatóriumban zeneszerzést, karmesterkedést és cimbalmot is tanult, majd Szentpéterváron Ilja Muszin és Párizsban Fürst János növendéke volt.',
      'Vezető karmestere volt a torinói RAI Nemzeti Szimfonikus Zenekarnak (2009 - 2016) és a nápolyi Teatro di San Carlo operaháznak (2016 - 2022).',
      '2022 óta a Houston Symphony zeneigazgatója; a közép-európai és magyar zenekari repertoár, köztük Kodály Háry János-szvitjének szuggesztív tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Juraj_Val%C4%8Duha',
  },

  'michal-nesterowicz': {
    portrait: undefined,
    birthYear: 1974,
    deathYear: undefined,
    nationalityOrOrigin: 'Lengyelország (Wrocław)',
    careerHighlights: [
      '1974-ben Wrocławban született lengyel karmester, a 2008-as Cadaqués Nemzetközi Karmesterverseny győztese.',
      'A Sinfonieorchester Basel első vendégkarmestere és a tenerifei szimfonikus zenekar egykori vezető karmestere, a Concertgebouw, a Gewandhausorchester és a frankfurti hr-Sinfonieorchester keresett vendége.',
      'Elegáns, színgazdag és szellemes frankfurti A diótörő-szvit koncertfelvétele (2019) élőben mutatja meg Csajkovszkij hangszerelési varázsát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sinfonieorchester_Basel',
  },

  'royal-choral-society': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1871,
    nationalityOrOrigin: 'Egyesült Királyság (London)',
    careerHighlights: [
      '1871-ben, a londoni Royal Albert Hall megnyitására alapított, több mint százötven éves nagy múltú brit oratóriumkórus.',
      '1876 óta minden nagypénteken és rendszeres karácsonyi hangversenyeken is megszólaltatja Händel Messiását a Royal Albert Hallban.',
      'A brit monumentális kórus- és oratóriumhagyomány egyik legismertebb őrzője, amely világszerte népszerűsítette a Halleluja kórus közösségi élményét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Royal_Choral_Society',
  },

  'kings-singers': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1968,
    nationalityOrOrigin: 'Egyesült Királyság (Cambridge)',
    careerHighlights: [
      '1968-ban a cambridge-i King\'s College hat kórusösztöndíjasa által alapított, kétszeres Grammy-díjas brit hattagú a cappella vokálegyüttes.',
      'Több mint fél évszázada a világ egyik vezető kamaravokális együttese, amely a reneszánsz madrigáloktól a kortárs kompozíciókig és karácsonyi énekekig páratlan hangszínegyensúlyt teremt.',
      'Intim, kristálytiszta Stille Nacht (Csendes éj) előadásuk a kamarakórus-hagyomány egyik legfinomabb karácsonyi felvétele.',
    ],
    wikipediaUrl: "https://en.wikipedia.org/wiki/The_King's_Singers",
  },

  'ukrainian-choir-shchedryk': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1916,
    nationalityOrOrigin: 'Ukrajna (Kijev)',
    careerHighlights: [
      'Az eredeti 1916-os kijevi bemutatóhoz és az ukrán a cappella kórusiskolához kötődő autentikus ukrán nyelvű Scsedrik-előadói hagyomány.',
      'Megőrzi a téli-újévi fecskehívó ukrán népdalszöveg eredeti ritmikáját, artikulációját és kelet-európai kórus-hangszínét.',
      'Élő összehasonlítási alapot ad Peter J. Wilhousky 1936-os angol Carol of the Bells szövegváltozatával és modern átdolgozásaival szemben.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Shchedryk_(song)',
  },

  'altoclef-score-vpo': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1842,
    nationalityOrOrigin: 'Ausztria / nemzetközi partitúravideó',
    careerHighlights: [
      'A Bécsi Filharmonikusok (Wiener Philharmoniker, alapítva 1842) klasszikus hangfelvételét teljes zenekari partitúrával szinkronizáló zeneelemző kiadvány.',
      'Lehetővé teszi, hogy a Diótörő szvit minden egyes hangszerelési fogását (a Cukortündér cselesztaszólójától a Virágkeringő hárfakadenciájáig) kottával együtt kövesd.',
      'Kiváló oktatási és elemzési kiegészítője az élő koncertfelvételnek az Interpretációs laborban.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/The_Nutcracker',
  },

  'ms-scores-orchestra': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1927,
    nationalityOrOrigin: 'Nemzetközi zenekari partitúravideó (Magyarország / Európa)',
    careerHighlights: [
      'Kodály Zoltán 1927-es Háry János zenekari szvitjének teljes partitúráját szinkronizáltan bemutató, hangszerelés-elemzésre készített felvétel.',
      'Kottáról követhetővé teszi a nyitó zenekari tüsszentést, a Bécsi harangjáték ütőhangszereit, a koncertcimbalom szólóját és az Intermezzo verbunkos ritmusait.',
      'Ideális vizuális párja a frankfurti élő koncertfelvételnek a Hallgatóterem A/B összehasonlítójában.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/H%C3%A1ry_J%C3%A1nos',
  },

  'american-bach-soloists': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1989,
    nationalityOrOrigin: 'Egyesült Államok (San Francisco)',
    careerHighlights: [
      '1989-ben Jeffrey Thomas által San Franciscóban alapított, korabeli hangszereken játszó amerikai régizenei együttes és kórus.',
      'A San Franciscó-i Grace Cathedralban minden év decemberében nagy sikerű, élő historikus Messiás-előadásokat tartanak.',
      '2014-es HD koncertfelvételük tágas katedrális-akusztikával és energikus barokk artikulációval mutatja be Händel Messiásának teljes I. (Karácsonyi) részét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/American_Bach_Soloists',
  },

  'academy-of-ancient-music': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1973,
    nationalityOrOrigin: 'Egyesült Királyság (Cambridge / London)',
    careerHighlights: [
      '1973-ban Christopher Hogwood által alapított (az 1726-os londoni társaság nevét továbbvivő) világhírű brit historikus kamarazenekar.',
      'Több mint ötszáz díjnyertes lemezfelvétellel a nemzetközi régizenei mozgalom egyik meghatározó műhelye Bach, Händel, Vivaldi és Mozart repertoárjában.',
      'Az oxfordi The Queen\'s College kórussal és Owen Reesszel rögzített 2021-es Messiás-előadásuk áttetsző, bensőséges brit barokk hangzással ragyog.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Academy_of_Ancient_Music',
  },

  'brabants-kamerorkest': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1979,
    nationalityOrOrigin: 'Hollandia (Észak-Brabant)',
    careerHighlights: [
      'A hollandiai Észak-Brabant térségének nagy múltú kamarazenekari hagyományát képviselő együttes.',
      'Huug Steketee neves holland szólótrombitással (a hágai Residentie Orkest egykori szólótrombitásával és a Királyi Konzervatórium professzorával) készült szinkronizált kottás Telemann-felvételük kristálytiszta elemzési etalon.',
      'Világos, feszes barokk artikulációjuk élő partitúrával együtt mutatja be a D-dúr trombitaverseny clarino-futamait.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Georg_Philipp_Telemann',
  },

  'telemann-score-ensemble': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2020,
    nationalityOrOrigin: 'Nemzetközi barokk kamaraegyüttes',
    careerHighlights: [
      'Korabeli clarino-hangzásideált követő kamarazenekari és basso continuo formáció Georg Philipp Telemann D-dúr trombitaversenyének tolmácsolására.',
      'Meleg, áttetsző vonós- és csembalókísérettel, valamint rugalmas barokk tempókkal ellenpontozza a feszesebb modern szólótrombita-felfogást.',
      'Kiváló A/B összehasonlítási pár a Hallgatóteremben a szinkronizált kottás felvétel mellett.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Baroque_trumpet',
  },

  'ludger-remy': {
    portrait: undefined,
    birthYear: 1949,
    deathYear: 2017,
    nationalityOrOrigin: 'Németország (Kalkar / Bréma / Weimar)',
    careerHighlights: [
      '1949 és 2017 között élt német csembalista, karmester és zenetudós, a 17-18. századi német barokk repertoár egyik legelkötelezettebb újrafelfedezője.',
      'A weimari Franz Liszt Zeneművészeti Főiskola régizenei professzoraként és a Telemann-Kammerorchester Michaelstein vezetőjeként több tucat elfeledett Telemann-, C. P. E. Bach- és Stölzel-művet támasztott fel.',
      '1998-as cpo-felvétele Telemann Die Hirten an der Krippe zu Bethlehem (TWV 1:797) kantátájáról a mű nemzetközi hivatkozási alapja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ludger_R%C3%A9my',
  },

  'jos-van-veldhoven': {
    portrait: {
      fileName: 'jos-van-veldhoven.jpg',
      altText: 'Jos van Veldhoven holland karmester portréfotója',
      caption: 'Jos van Veldhoven portréfotója (2008, Petra de Boevere)',
      creator: 'Petra de Boevere (Flickr / Wikimedia Commons)',
      license: 'CC BY 2.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Jos_van_Veldhoven_ontvangt_Gouden_Speld.jpg',
      objectPosition: 'center 22%',
    },
    birthYear: 1952,
    deathYear: undefined,
    nationalityOrOrigin: 'Hollandia (Utrecht)',
    careerHighlights: [
      '1952-ben született holland karmester és zenetudós, 1983 és 2018 között harmincöt éven át a Netherlands Bach Society (Nederlandse Bachvereniging) művészeti vezetője.',
      'Az ő kezdeményezésére indult el a világhírű, ingyenesen hozzáférhető All of Bach digitális koncertsorozat, amely Bach teljes életművét korabeli hangszereken rögzíti.',
      'Bach D-dúr Magnificatjának (BWV 243) és Wachet auf (BWV 140) kantátájának utrechti és naardeni felvételei az All of Bach projekt ékkövei.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Jos_van_Veldhoven',
  },

  'emmanuelle-haim': {
    portrait: {
      fileName: 'emmanuelle-haim.jpg',
      altText: 'Emmanuelle Haïm francia csembalista és karmester portréfotója',
      caption: 'Emmanuelle Haïm portréfotója (Misteria Paschalia, Mrug)',
      creator: 'Mrug (Wikimedia Commons)',
      license: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Emmanuelle_Haim.jpg',
      objectPosition: 'center 22%',
    },
    birthYear: 1962,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Párizs / Lille)',
    careerHighlights: [
      '1962-ben Párizsban született francia csembalóművész és karmester, a Párizsi Konzervatórium egykori többszörös díjazottja és William Christie munkatársa.',
      '2000-ben megalapította a Le Concert d\'Astrée barokk együttest, amely a francia és német barokk vokális zene egyik legenergikusabb nemzetközi műhelyévé vált.',
      'A Berlini és Bécsi Filharmonikusok vendégkarmestere; Bach D-dúr Magnificatjában (BWV 243) Baráth Emőkével együtt sziporkázó francia színpadi lendülettel kelti életre az ötszólamú polifóniát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Emmanuelle_Ha%C3%AFm',
  },

  'emoke-barath': {
    portrait: undefined,
    birthYear: 1985,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Kerepestarcsa / Budapest)',
    careerHighlights: [
      '1985-ben született Liszt Ferenc- és Junior Prima-díjas magyar szoprán, aki a budapesti Liszt Ferenc Zeneművészeti Egyetemen Pászthy Júlia növendékeként, majd a firenzei konzervatóriumban szerzett diplomát.',
      'A 2011-es innsbrucki Cesti Barokk Énekverseny győzteseként a nemzetközi régizenei színpadok egyik legünnepeltebb csillaga (Philippe Jaroussky, William Christie, Emmanuelle Haïm és Fischer Ádám állandó partnere).',
      'Bach D-dúr Magnificatjának (BWV 243) Emmanuelle Haïm, a hr-Sinfonieorchester és a Chœur du Concert d\'Astrée élő előadásában kristálytiszta, ezüstös barokk szopránjával képviseli a magyar zeneakadémiai énekiskolát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Em%C5%91ke_Bar%C3%A1th',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Bar%C3%A1th_Em%C5%91ke',
  },

  'makris-orfelin': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Szerbia (Belgrád / Újvidék)',
    careerHighlights: [
      'A 2015-ben Belgrádban alapított Makris Szimfonikus Zenekar és az újvidéki Orfelin Kórus (Tamara Adamov Petijević és Predrag Gosta együttműködésében) közös közép-európai koncertformációja.',
      'Széles oratórium- és kantátarepertoárjuk Bach, Händel és Mozart főműveit élő koncerttermi lendülettel szólaltatja meg.',
      'Bach Wachet auf, ruft uns die Stimme (BWV 140) kantátájában a holland All of Bach kamaraelőadás mellé kínálnak meleg, nagy ívű koncerttermi A/B párhuzamot.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Wachet_auf,_ruft_uns_die_Stimme,_BWV_140',
  },

  'kings-college-choir': {
    portrait: {
      fileName: 'kings-college-choir.jpg',
      altText: 'A cambridge-i King\'s College kápolna gótikus kóruspadjai',
      caption:
        'A cambridge-i King\'s College kápolnájának kóruspadjai, az együttes 1441 óta élő otthona',
      creator: 'Jean-Christophe BENOIST',
      license: 'CC BY 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Cambridge_-_King%27s_Chapel_-_stalles.jpg',
      objectPosition: 'center 42%',
    },
    birthYear: undefined,
    foundingYear: 1441,
    nationalityOrOrigin: 'Egyesült Királyság (Cambridge)',
    careerHighlights: [
      '1441-ben VI. Henrik angol király által alapított világhírű cambridge-i kápolnakórus (fiúszopránok és egyetemi kórusösztöndíjasok).',
      '1918 óta minden karácsony este világszerte milliók hallgatják a BBC-n élőben közvetített A Festival of Nine Lessons and Carols szertartásukat.',
      'A gótikus King\'s College Chapel legendás akusztikájában megszólaló O Holy Night (Cantique de Noël) a brit karácsonyi kórusművészet egyik legünnepélyesebb pillanata.',
    ],
    wikipediaUrl:
      "https://en.wikipedia.org/wiki/Choir_of_King's_College,_Cambridge",
  },

  'jean-christophe-spinosi': {
    portrait: undefined,
    birthYear: 1964,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Brest / Párizs)',
    careerHighlights: [
      '1964-ben született francia hegedűművész és karmester, az 1991-ben alapított Ensemble Matheus művészeti vezetője.',
      'A barokk és klasszikus operarepertoár (Vivaldi, Händel, Mozart, Rossini) egyik legenergikusabb historikus megújítója a párizsi Théâtre des Champs-Élysées és a Bécsi Állami Operaház vendégeként.',
      'Kiváló szimfonikus érzékkel és színházi drámaisággal vezényli a francia nagyzenekari repertoárt, köztük Maurice Ravel Boléróját is.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Jean-Christophe_Spinosi',
  },

  'valery-gergiev': {
    portrait: {
      fileName: 'valery-gergiev.jpg',
      altText: 'Valerij Gergijev karmester portréfotója (David Shankbone, 2010)',
      caption: 'David Shankbone portréfotója (2010)',
      creator: 'David Shankbone',
      license: 'CC BY 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Valery_Gergiev_David_Shankbone_2010.jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1953,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Moszkva / Szentpétervár)',
    careerHighlights: [
      '1953-ban Moszkvában született orosz karmester, a szentpétervári Konzervatóriumban Ilja Muszin tanítványa, az 1976-os Herbert von Karajan Karmesterverseny díjazottja.',
      '1988-tól a szentpétervári Mariinszkij Színház művészeti vezetője és főigazgatója, korábban a London Symphony Orchestra (2007 - 2015) és a Müncheni Filharmonikusok vezető karmestere.',
      'Az orosz szimfonikus és balettrepertoár (különösen Prokofjev Rómeó és Júlia balettje, Csajkovszkij és Sosztakovics művei) és Ravel Bolérójának elementáris erejű tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Valery_Gergiev',
  },

  'lorin-maazel': {
    portrait: {
      fileName: 'lorin-maazel.jpg',
      altText: 'Lorin Maazel karmester portréfotója (Chris Lee / Barbara Haws)',
      caption: 'Chris Lee és Barbara Haws portréfotója',
      creator: 'Chris Lee / Barbara Haws',
      license: 'CC BY 2.5',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Maazel_08.jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1930,
    deathYear: 2014,
    nationalityOrOrigin: 'Egyesült Államok (Neuilly-sur-Seine / New York / Bécs)',
    careerHighlights: [
      '1930 és 2014 között élt amerikai karmester, hegedűművész és zeneszerző; csodagyerekként már kilencévesen vezényelte az NBC Szimfonikus Zenekart Arturo Toscanini meghívására.',
      '1960-ban első amerikai karmesterként vezényelt a bayreuthi Ünnepi Játékokon; később a Cleveland Orchestra, a Bécsi Állami Operaház, a Bajor Rádió Szimfonikus Zenekara és a New York-i Filharmonikusok zeneigazgatója volt.',
      'Fényképszerű partitúramemóriájával és precíz hangszerelési hallásával Prokofjev Rómeó és Júlia ciklusának egyik legelismertebb nemzetközi referenciáját rögzítette.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Lorin_Maazel',
  },

  'daniel-barenboim': {
    portrait: {
      fileName: 'daniel-barenboim.jpg',
      altText:
        'Daniel Barenboim karmester és zongoraművész portréfotója (Raimond Spekking, 2019)',
      caption: 'Raimond Spekking portréfotója (Köln, 2019)',
      creator: 'Raimond Spekking',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Verleihung_Konrad-Adenauer-Preis_der_Stadt_K%C3%B6ln_2019_an_Daniel_Barenboim-9447.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1942,
    deathYear: undefined,
    nationalityOrOrigin: 'Argentína / Izrael / Spanyolország (Buenos Aires / Berlin)',
    careerHighlights: [
      '1942-ben Buenos Airesben született világhírű zongoraművész és karmester, aki Igor Markevitch és Wilhelm Furtwängler szellemi örökségét ötvözi.',
      'Vezető karmestere volt az Orchestre de Paris-nak, a Chicago Symphony Orchestrának (1991 - 2006, Solti György utódjaként), a milánói Scalának és harminc éven át (1992 - 2023) a berlini Staatsoper Unter den Lindennek.',
      'A bayreuthi Wagner-hagyomány (különösen a Trisztán és Izolda) egyik legavatottabb tolmácsolója, valamint az Edward Saiddal közösen alapított West-Eastern Divan Orchestra vezetője.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Daniel_Barenboim',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Daniel_Barenboim',
  },

  'imperial-orchestra': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2018,
    nationalityOrOrigin: 'Nemzetközi szimfonikus filmzenei együttes (Szentpétervár)',
    careerHighlights: [
      '2018-ban alapított nagyszabású szimfonikus filmzenei együttes, amely a Cinema Medley koncertsorozattal világszerte arénákban és hangversenytermekben szólaltatja meg Hans Zimmer műveit.',
      'Nagyzenekari apparátusát elektronikus textúrákkal és erőteljes koncertorgona-hangzással ötvözi, kifejezetten modern filmzenei partitúrákra (köztük az Interstellar-szvitre) hangolva.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Interstellar_(soundtrack)',
  },

  'richard-mcveigh': {
    portrait: undefined,
    birthYear: 1983,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság (Salisbury / Winchester)',
    careerHighlights: [
      '1983-ban született brit orgonaművész és a Beauty in Sound koncertsorozat alapítója, aki korábban a salisburyi és a winchesteri katedrális orgonistájaként is működött.',
      'A történelmi brit katedrálisorgonák (köztük a salisburyi 1877-es Father Willis hangszer) monumentális regisztrációs lehetőségeit klasszikus és modern filmzenei átiratokban egyaránt világszínvonalon mutatja be.',
      'Hans Zimmer Interstellar szvitjének szóló katedrálisorgona-átirata milliókkal ismertette meg a templomi orgona kozmikus hangerejét és érzelmi mélységét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Salisbury_Cathedral',
  },

  'rachmaninoff-pianist': {
    portrait: {
      fileName: 'rachmaninoff.jpg',
      altText:
        'Szergej Rahmanyinov zongoraművész portréfotója (Kubey-Rembrandt Studios)',
      caption: 'Kubey-Rembrandt Studios portréfotója (restaurált archív felvétel)',
      creator: 'Kubey-Rembrandt Studios',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Sergei_Rachmaninoff,_pianist_(SAYRE_1608)_(restored).jpg',
      objectPosition: 'center 18%',
    },
    birthYear: 1873,
    deathYear: 1943,
    nationalityOrOrigin: 'Oroszország / Egyesült Államok',
    careerHighlights: [
      'A 20. század egyik legnagyobb hatású koncertzongoristája, legendás kézátfogással (tizenketted hangköz!), acélos ritmikai fegyelemmel és éneklő romantikus dallamformálással.',
      '1919 és 1942 között készült Edison- és Victor-lemezfelvételei (köztük saját cisz-moll prelűdjének 1919-es, 1921-es és 1928-as előadásai) a zenetörténet legértékesebb szerzői dokumentumai.',
      'Saját op. 3 No. 2 prelűdjét szikár, feszült, minden szentimentalizmustól mentes drámai lendülettel játszotta, cáfolva a későbbi túlzóan lassú koncertszokásokat.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sergei_Rachmaninoff',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Szergej_Vasziljevics_Rahmanyinov',
  },

  'vladimir-ashkenazy': {
    portrait: {
      fileName: 'vladimir-ashkenazy.jpg',
      altText:
        'Vladimir Ashkenazy zongoraművész és karmester portréfotója (Petr Novák)',
      caption: 'Petr Novák portréfotója',
      creator: 'Petr Novák, Wikipedia',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Vladimir_Ashkenazy.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1937,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország / Izland / Svájc (Gorkij / Reykjavík)',
    careerHighlights: [
      '1937-ben Gorkijban született orosz származású izlandi-svájci zongoraművész és karmester, az 1955-ös varsói Chopin-verseny második helyezettje, az 1956-os Erzsébet királyné-verseny és az 1962-es moszkvai Csajkovszkij-verseny győztese.',
      'Több évtizedes Decca-lemezsorozatában lemezre vette Rahmanyinov, Chopin, Beethoven és Szkrjabin teljes zongorairodalmi kulcsműveit, karmesterként pedig a Philharmonia, a Cseh Filharmonikusok és a Sydney Symphony élén állt.',
      'Rahmanyinov mind a 24 prelűdjének (benne a cisz-moll op. 3 No. 2-nek) kristálytiszta, gazdag pedálkultúrájú felvétele a modern előadástörténet egyik alapvető mércéje.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Vladimir_Ashkenazy',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Vlagyimir_Davidovics_Askenazi',
  },

  'michael-levy': {
    portrait: undefined,
    birthYear: 1966,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság (London)',
    careerHighlights: [
      '1966-ban született brit zeneszerző és ókori líraművész, aki az antik mezopotámiai, görög, egyiptomi és héber líra-rekonstrukciók egyik legismertebb nemzetközi népszerűsítője.',
      'Replikált ókori hangszereken (kithara, babiloni líra, kinnor) készített felvételei, köztük a 6. számú hurri himnusz és a Szeikilosz-dal előadásai milliókkal ismertették meg az ókori zenetörténetet.',
      'Több évtizedes kutatómunkájában a modern zenetudományi megfejtéseket élő, meditatív pengetéstechnikával ötvözi.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hurrian_songs',
  },

  'richard-dumbrill': {
    portrait: undefined,
    birthYear: 1951,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság / Franciaország (London)',
    careerHighlights: [
      '1951-ben született brit-francia archeomuzikológus, az ICONEA (International Conference of Near Eastern Archaeomusicology) társalapítója és a babiloni zeneelmélet egyik vezető kutatója.',
      'A The Archaeomusicology of the Ancient Near East (2005) című monumentális kézikönyv szerzője, aki saját, eredeti ékírásos forrásokon alapuló megfejtést dolgozott ki a 6. számú hurri himnuszhoz.',
      'Előadásaiban és rekonstrukcióiban az óbabiloni hangolási táblák és a korabeli ugariti lírahagyomány szoros összefüggését mutatja be.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Richard_Dumbrill',
  },

  'peter-pringle': {
    portrait: undefined,
    birthYear: 1945,
    deathYear: undefined,
    nationalityOrOrigin: 'Kanada (Halifax / Montreal)',
    careerHighlights: [
      '1945-ben született kanadai énekes, előadóművész és ókori hangszerkutató, aki sumér, babiloni, óegyiptomi és ókori görög hangszerek (líra, hosszúnyakú lant) korhű megszólaltatására specializálódott.',
      'A Gilgames-eposz, a Hurri himnusz és az ókori görög dallamtöredékek rekonstruált, eredeti nyelvű vokális-hangszeres felvételeivel nemzetközi elismerést szerzett.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Peter_Pringle',
  },

  'seikilo-ensemble': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2017,
    nationalityOrOrigin: 'Görögország (Szaloniki)',
    careerHighlights: [
      'Szalonikiben működő görög régizenei és antik hangszeres együttes (Seikilo Ancient Greek Music), amely a Luthieros műhellyel együttműködve múzeumi leletek alapján rekonstruált kitharákon, lírákon és pandúrákon játszik.',
      'Szeikilosz sírfeliratának és Meszomédész himnuszainak hiteles görög kiejtésű, kristálytiszta akusztikájú felvételeivel a modern antik zenekutatás egyik legnépszerűbb képviselője.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Seikilos_epitaph',
  },

  'farya-faraji': {
    portrait: undefined,
    birthYear: 1995,
    deathYear: undefined,
    nationalityOrOrigin: 'Irán / Kanada',
    careerHighlights: [
      '1995-ben született iráni származású kanadai zeneszerző, énekes és történeti zenekutató, aki a kelet-mediterrán, antik görög-római, bizánci és közel-keleti zenei hagyományok hiteles rekonstrukciójával vált világszerte ismertté.',
      'Meszomédész himnuszait, a Szeikilosz-sírfeliratot és a római császárkori görög dallamokat akusztikus kísérettel és történeti háttérmagyarázatokkal hozza közel a mai hallgatókhoz.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Mesomedes',
  },

  'harpa-dei': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2011,
    nationalityOrOrigin: 'Németország / Ecuador (nemzetközi testvérkvartett)',
    careerHighlights: [
      '2011-ben alakult nemzetközi vokális testvérkvartett (Nikolai, Lucia, Marie-Elisée és Mirjana Gerstner), amely a világ szakrális énekhagyományát (gregorián, Hildegárd-szekvenciák, keleti keresztény himnuszok) szólaltatja meg tiszta a cappella hangzáson.',
      'Bingeni Szent Hildegárd műveinek (köztük az O ignis Spiritus Paracliti szekvenciának) meditatív, rendkívül tiszta intonációjú felvételei nemzetközi közönséget értek el.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hildegard_of_Bingen',
  },

  'gregorian-chant-academy': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Nemzetközi szakrális énekiskola',
    careerHighlights: [
      'A középkori egyszólamú latin liturgia, a gregorián kottaolvasás (neumaírás) és a kolostori énektechnika oktatására és dokumentálására specializálódott énekegyüttes és műhely.',
      'Bingeni Szent Hildegárd O ignis Spiritus Paracliti szekvenciáját tiszta kolostori akusztikával és szövegközpontú, szigorúan a cappella frázisvezetéssel tolmácsolja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gregorian_chant',
  },

  'david-munrow': {
    portrait: undefined,
    birthYear: 1942,
    deathYear: 1976,
    nationalityOrOrigin: 'Egyesült Királyság (Birmingham / London)',
    careerHighlights: [
      '1942-ben Birminghamben született angol fúvósművész, zenetudós és az Early Music Consort of London alapítója, a 20. századi régizenei mozgalom legendás úttörője.',
      '1976-os Music of the Gothic Era (Archiv Produktion) lemezkiadása, benne Pérotin Viderunt omnes és Sederunt principes előadásával, egész generációk számára nyitotta ki a párizsi Notre-Dame iskola világát.',
      'BBC rádióműsoraival és több tucat történelmi fúvós hangszer virtuóz megszólaltatásával örökre megváltoztatta a középkori és reneszánsz zene megítélését.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/David_Munrow',
  },

  'notre-dame-score-ensemble': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2010,
    nationalityOrOrigin: 'Nemzetközi régizenei énekegyüttes',
    careerHighlights: [
      'A párizsi Notre-Dame iskola (Léonin és Pérotin) 12 - 13. századi modális polifóniáját élő kottakövetéssel bemutató historikus férfi vokális együttes.',
      'A Viderunt omnes négyszólamú organumának tiszta, szikár intonációjú felvétele kiválóan láttatja és hallatja a gregorián tenor felett pulzáló felső három szólam ritmikai szerkezetét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Notre-Dame_school',
  },

  'apollos-fire': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1992,
    nationalityOrOrigin: 'Egyesült Államok (Cleveland, Ohio)',
    careerHighlights: [
      '1992-ben Jeannette Sorrell csembalóművész és karmester által alapított Grammy-díjas amerikai historikus régizenei és barokk zenekar (Apollo s Fire, The Cleveland Baroque Orchestra).',
      'Kirobbanó színházi energiával és korhű hangszerekkel ötvözi a mediterrán középkori (Cantigas de Santa Maria, sephardic), reneszánsz és barokk repertoárt.',
      'Rendszeres vendége a BBC Promsnak, a Carnegie Hallnak és a legnagyobb európai régizenei fesztiváloknak.',
    ],
    wikipediaUrl: "https://en.wikipedia.org/wiki/Apollo's_Fire",
  },

  'arany-zoltan': {
    portrait: undefined,
    birthYear: 1978,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország',
    careerHighlights: [
      'Magyar régizenei multiinstrumentalista, hangszerjátékos és zeneszerző, aki autentikus középkori és reneszánsz hangszereken (tekerőlant, duda, lant, fidula, furulyák, ütőhangszerek) kelti életre Európa történelmi dallamkincsét.',
      'X. Bölcs Alfonz Cantigas de Santa Maria gyűjteményének és a középkori európai táncdallamoknak nagy nemzetközi nézettséget elérő, magával ragadó hangzású előadásait készítette el.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Cantigas_de_Santa_Maria',
  },

  'dominique-vellard': {
    portrait: undefined,
    birthYear: 1953,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Párizs / Bázel)',
    careerHighlights: [
      '1953-ban született francia tenor, zenetudós és az 1979-ben alapított Ensemble Gilles Binchois művészeti vezetője, valamint a bázeli Schola Cantorum Basiliensis elismert professzora.',
      'A középkori francia polifónia (Notre-Dame iskola, Guillaume de Machaut, Ars Nova) egyik legnagyobb tekintélyű historikus tolmácsolója.',
      'A Messe de Nostre Dame előadásaiban az átlátszó, szólistikus férfihangzást és a 14. századi pythagoreus hangköz-tisztaságot helyezi előtérbe.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dominique_Vellard',
  },

  'ensemble-organum': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1982,
    nationalityOrOrigin: 'Franciaország (Párizs / Moissac)',
    careerHighlights: [
      '1982-ben Marcel Pérès zenetudós és énekes által alapított korszakalkotó francia régizenei énekegyüttes, amely az órómai, bizánci, mozarab és korai francia liturgikus hagyományokat kutatja.',
      'Guillaume de Machaut Messe de Nostre Dame című művének 1996-os Harmonia Mundi lemeze (korabeli francia latin kiejtéssel, gazdag díszítésekkel és mély, rezonáns férfihangokkal) világszenzációt keltett.',
      'Az együttes alapvetően átalakította a 20 - 21. századi elképzelést a középkori egyházi éneklés hangszínéről.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ensemble_Organum',
  },

  'ensemble-micrologus': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1984,
    nationalityOrOrigin: 'Olaszország (Assisi / Spello)',
    careerHighlights: [
      '1984-ben Assisiben alapított világhírű olasz középkori régizenei együttes (Patrizia Bovi, Adolfo Broegg, Goffredo Degli Esposti és Gabriele Russo vezetésével).',
      'Kétszeres Diapason d Or de l Année díjas együttes, amely a 12 - 15. századi olasz, francia és német világi-szakrális repertoárt (köztük a Codex Buranus eredeti dallamait) korhű hangszerekkel és erőteljes színházi jelenléttel szólaltatja meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Micrologus_(ensemble)',
  },

  'eric-boulanger-consort': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2010,
    nationalityOrOrigin: 'Franciaország / Nemzetközi régizenei műhely',
    careerHighlights: [
      'A 13. századi vágáns énekkincs (Codex Buranus) és a középkori világi-szatirikus táncdalok korhű hangszeres-vokális előadására szakosodott régizenei consort.',
      'A Carmina Burana rekonstruált középkori dallamait ütőhangszerekkel, vonósokkal és középkori fúvósokkal gazdagított, eleven kocsmai-vándordiák hangulattal kelti életre.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Carmina_Burana',
  },

  'jordi-savall': {
    portrait: {
      fileName: 'jordi-savall.jpg',
      altText:
        'Jordi Savall katalán viola da gamba művész és karmester portréfotója (2014, Amadalvarez)',
      caption: 'Jordi Savall 2014-ben (Amadalvarez)',
      creator: 'Amadalvarez',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Jordi_Savall_a_Medalla_Or_Generalitat_2014_6946.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1941,
    deathYear: undefined,
    nationalityOrOrigin: 'Spanyolország / Katalónia (Igualada / Barcelona)',
    careerHighlights: [
      '1941-ben született katalán viola da gamba művész, karmester és zenetudós, a modern régizenei mozgalom egyik legnagyobb élő legendája, a Hespèrion XXI, a La Capella Reial de Catalunya és a Le Concert des Nations alapítója.',
      'A Llibre Vermell de Montserrat, a Cantigas de Santa Maria és a mediterrán-európai középkori és reneszánsz zenei örökség világhírű újjáélesztője, az Alia Vox kiadó alapítója.',
      'UNESCO Béke Művésze, Grammy-díjas előadó, aki többször is hatalmas sikerrel lépett fel Budapesten, a Müpában és a Zeneakadémián.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Jordi_Savall',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Jordi_Savall',
  },

  'montserrat-pilgrim-ensemble': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2005,
    nationalityOrOrigin: 'Spanyolország / Katalónia (Montserrat hagyomány)',
    careerHighlights: [
      'A katalóniai Montserrat kegyhely 14. századi zarándok-kódexe (Llibre Vermell de Montserrat) vokális és körtánc-repertoárjának hiteles megszólaltatására összpontosító régizenei együttes.',
      'Az Ad mortem festinamus középkori haláltánc-énekét tiszta dallamvezetéssel és eleven középkori dob- és vonóskísérettel állítja kontrasztba a nagyobb szimfonikus hagyományokkal.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
  },

  'stile-antico': {
    portrait: {
      fileName: 'stile-antico.jpg',
      altText:
        'A Stile Antico brit reneszánsz vokális együttes londoni koncertjén (2020, Jdhhanley4693)',
      caption: 'Stile Antico Londonban (2020, Jdhhanley4693)',
      creator: 'Jdhhanley4693',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Stile_Antico_in_London_in_2020.jpg',
      objectPosition: 'center 26%',
    },
    birthYear: undefined,
    foundingYear: 2001,
    nationalityOrOrigin: 'Egyesült Királyság (Oxford / London)',
    careerHighlights: [
      '2001-ben Oxfordban alakult, karmester nélkül, kamarazenei összhangban éneklő tizenkét fős brit reneszánsz vokális együttes.',
      'Háromszoros Grammy-jelölt és Gramophone-díjas kórus, amely a Harmonia Mundi és a Decca Classics kiadóknál készített referenciaértékű Josquin-, Byrd-, Tallis- és Palestrina-lemezeket.',
      'Josquin des Prez Ave Maria ... virgo serena motettájának ragyogó, kristálytiszta előadását a világ vezető koncerttermeiben ünneplik.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Stile_Antico',
  },

  'tallis-scholars': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1973,
    nationalityOrOrigin: 'Egyesült Királyság (Oxford / London)',
    careerHighlights: [
      '1973-ban Peter Phillips által alapított világhírű brit a cappella együttes, a reneszánsz szakrális polifónia fél évszázados aranystandardja.',
      'A Gimell Records kiadónál rögzítették Josquin des Prez összes miséjét (Gramophone Az év felvétele díj, 2021), valamint Palestrina Missa Papae Marcelli című művének legendás felvételét.',
      'Több mint 2500 koncerttel világszerte, köztük a vatikáni Sixtus-kápolnában is, ők formálták a modern hallgatók fülét a reneszánsz kórusművészet hangzásához.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/The_Tallis_Scholars',
  },

  'dresdner-kammerchor': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1985,
    nationalityOrOrigin: 'Németország (Drezda)',
    careerHighlights: [
      '1985-ben Hans-Christoph Rademann által alapított nemzetközi rangú német kamarakórus, amely a reneszánsz polifónia (Palestrina, Schütz) és a barokk kórusművészet egyik vezető műhelye.',
      'Palestrina Missa Papae Marcelli című főművének drezdai-német hangzású, rendkívül meleg és kiegyensúlyozott értelmezése izgalmas ellenpontja a brit fiúszoprános és egyenes hangú iskolának.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dresdner_Kammerchor',
  },

  'benko-daniel': {
    portrait: {
      fileName: 'benko-daniel.jpg',
      altText:
        'Benkő Dániel magyar lantművész és zenetudós portréfotója (Díner Tamás)',
      caption: 'Benkő Dániel portréfotója (Díner Tamás)',
      creator: 'Díner Tamás',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Benk%C5%91_D%C3%A1niel.JPG',
      objectPosition: 'center 20%',
    },
    birthYear: 1947,
    deathYear: 2019,
    nationalityOrOrigin: 'Magyarország (Budapest)',
    careerHighlights: [
      '1947-ben Budapesten született magyar lant- és gitárművész, a Liszt Ferenc Zeneművészeti Főiskola egykori tanára és a Bakfark Consort alapítója.',
      'Homolya Istvánnal közösen ő készítette el Bakfark Bálint teljes életművének modern kritikai kiadását (Editio Musica Budapest), majd a Hungaroton számára lemezre vette Bakfark összes fennmaradt lantművét.',
      'Felvételei és több mint hatvan lemeze nemzetközi szinten is megismertette a világgal a 16. századi magyar reneszánsz lantművészetet.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/D%C3%A1niel_Benk%C5%91',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Benk%C5%91_D%C3%A1niel',
  },

  'kecskes-egyuttes': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1981,
    nationalityOrOrigin: 'Magyarország (Budapest / Szentendre)',
    careerHighlights: [
      '1981-ben Kecskés András lantművész és népzenekutató által alapított magyar régizenei együttes, a hazai historikus előadóművészet egyik úttörő műhelye.',
      'Több évtizedes pályafutásuk során Bakfark Bálint fantáziái, a magyar reneszánsz és török kori zene, valamint a középkori európai kódexek (Cantigas, Carmina Burana) kincseit több tucat Hungaroton-lemezen és világszerte adott koncerteken szólaltatták meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/B%C3%A1lint_Bakfark',
  },

  'natalie-dessay': {
    portrait: undefined,
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Lyon / Párizs)',
    careerHighlights: [
      '1965-ben Lyonban született világhírű francia koloratúrszoprán, a párizsi Opéra, a Metropolitan Opera, a Bécsi Állami Operaház és a milánói Scala ünnepelt sztárja.',
      'Emmanuelle Haïm és a Le Concert d Astrée oldalán (valamint a barokk operarepertoárban) rendkívüli drámai átéléssel és kristálytiszta vokális technikával szólaltatta meg Monteverdi L Orfeo (La Musica) és Händel műveit.',
      'Operai visszavonulása után prózai színésznőként és sanzon-kamaraművészként is töretlen sikert aratott.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Natalie_Dessay',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Natalie_Dessay',
  },

  'rinaldo-alessandrini': {
    portrait: undefined,
    birthYear: 1960,
    deathYear: undefined,
    nationalityOrOrigin: 'Olaszország (Róma)',
    careerHighlights: [
      '1960-ban Rómában született olasz csembalóművész, orgonista és karmester, a világhírű Concerto Italiano (1984) alapítója.',
      'A 17. századi itáliai vokális zene, különösen Claudio Monteverdi madrigáljainak, a Mária-vesperásnak és a L Orfeónak egyik legnagyobb tekintélyű, több Gramophone-díjjal elismert tolmácsolója.',
      'Előadásait az anyanyelvi olasz szövegdeklamáció, a temperamentumos ritmika és a kora barokk recitativo színházi élénksége jellemzi.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Rinaldo_Alessandrini',
  },

  'garsington-opera': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1989,
    nationalityOrOrigin: 'Egyesült Királyság (Wormsley, Buckinghamshire)',
    careerHighlights: [
      '1989-ben Leonard Ingrams által alapított neves brit nyári operafesztivál, amely nemzetközi szólistákkal és neves korhű- és szimfonikus zenekarokkal (köztük az English Concert és a Philharmonia) állít színpadra operaremekeket.',
      'Claudio Monteverdi L Orfeo című operájának szcenikus fesztivál-előadása élő színházi drámaisággal és látványos hangszeres közjátékokkal hozza közel az 1607-es mantovai művet.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Garsington_Opera',
  },

  'bertrand-chamayou': {
    portrait: {
      fileName: 'bertrand-chamayou.jpg',
      altText:
        'Bertrand Chamayou francia zongoraművész portréfotója (2010, Siren-Com)',
      caption: 'Bertrand Chamayou 2010-ben (Siren-Com)',
      creator: 'Siren-Com',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Bertrand_Chamayou_2010.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1981,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Toulouse / Párizs)',
    careerHighlights: [
      '1981-ben Toulouse-ban született francia zongoraművész, négyszeres Victoires de la Musique Classique díjas, a francia és a romantikus virtuóz repertoár (Liszt, Ravel, Saint-Saëns, Messiaen) egyik legkiválóbb kortárs mestere.',
      'Liszt teljes Vándorévek (Années de pèlerinage) sorozatának és a Totentanznak (Haláltánc) briliáns, pengeéles ritmikájú és rafinált hangszínkultúrájú tolmácsolója.',
      'A Warner Classics / Erato exkluzív művésze, a világ vezető szimfonikus zenekarainak állandó szólistája.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bertrand_Chamayou',
  },

  'denis-matsuev': {
    portrait: undefined,
    birthYear: 1975,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Irkutszk / Moszkva)',
    careerHighlights: [
      '1975-ben Irkutszkban született orosz zongoravirtuóz, az 1998-as moszkvai XI. Nemzetközi Csajkovszkij Verseny első díjasa.',
      'A nagy orosz romantikus zongoraiskola (Rahmanyinov, Csajkovszkij, Prokofjev és Liszt) monumentális hangerejű, elemi lendületű képviselője.',
      'Liszt Totentanzának koncerttermi előadásában a szimfonikus méretű fortissimók és a kirobbanó oktáv-virtuozitás dominál.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Denis_Matsuev',
    wikipediaHuUrl:
      'https://hu.wikipedia.org/wiki/Gyenyisz_Leonyidovics_Macujev',
  },

  'kocsis-zoltan': {
    portrait: undefined,
    birthYear: 1952,
    deathYear: 2016,
    nationalityOrOrigin: 'Magyarország (Budapest)',
    careerHighlights: [
      '1952-ben Budapesten született kétszeres Kossuth-díjas magyar zongoraművész, karmester és zeneszerző, a 20. század második felének egyik legnagyobb szellemi erejű muzsikusa.',
      'Fischer Ivánnal 1983-ban megalapította a Budapesti Fesztiválzenekart, 1997-től 2016-os haláláig pedig a Nemzeti Filharmonikus Zenekar főzeneigazgatójaként emelte nemzetközi csúcsra a magyar zenekari kultúrát.',
      'Bartók, Debussy, Rahmanyinov és Liszt (különösen a Fischer Ivánnal rögzített Totentanz) felvételei a nemzetközi hanglemeztörténet megkerülhetetlen alapkövei.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Zolt%C3%A1n_Kocsis',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Kocsis_Zolt%C3%A1n',
  },

  'cristian-macelaru': {
    portrait: undefined,
    birthYear: 1980,
    deathYear: undefined,
    nationalityOrOrigin: 'Románia / Egyesült Államok (Temesvár / Párizs)',
    careerHighlights: [
      '1980-ban Temesváron született Grammy-díjas román karmester és hegedűművész, az Orchestre National de France zeneigazgatója, a kölni WDR Sinfonieorchester vezető karmestere és a George Enescu Fesztivál művészeti vezetője.',
      'A 20. századi nagyszabású vokális-szimfonikus partitúrák (köztük Carl Orff Carmina Buranájának) precíz, magával ragadó ritmikai fegyelemmel irányító karmestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Cristian_M%C4%83celaru',
  },

  'uc-davis-symphony': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1958,
    nationalityOrOrigin: 'Egyesült Államok (Davis, Kalifornia)',
    careerHighlights: [
      '1958-ban alapított kaliforniai egyetemi szimfonikus zenekar (UC Davis Symphony Orchestra), amely a Mondavi Center akusztikailag kiváló koncerttermében rendszeresen ad elő monumentális oratóriumokat és szcenikus kantátákat.',
      'Carl Orff Carmina Buranájának több száz fős egyesített kórussal (UC Davis University Chorus, Alumni Chorus és gyermekkar) készült élő koncertfelvétele elemi energiával szólaltatja meg a művet.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/University_of_California,_Davis',
  },

  'ensemble-enharmonia': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Európai régizenei együttes',
    careerHighlights: [
      'Középkori és kora reneszánsz vokális-hangszeres repertoárra szakosodott régizenei műhely.',
      'A Cantigas de Santa Maria galíciai-portugál dicsőítő énekeit (köztük a CSM 100 Santa Maria, Strela do dia tételét) historikus dallam- és ritmusérzékkel szólaltatja meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Cantigas_de_Santa_Maria',
  },

  'bartholomew-faire': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2010,
    nationalityOrOrigin: 'Egyesült Királyság / középkori régizenei együttes',
    careerHighlights: [
      'Középkori és kora újkori vokális-hangszeres zarándok- és udvari zenét korabeli hangszerekkel felidéző régizenei együttes.',
      'A montserrati Llibre Vermell „Ad mortem festinamus” haláltáncát rituális, hosszabb ívű kórus- és hangszeres felépítéssel kelti életre.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Llibre_Vermell_de_Montserrat',
  },

  'nathalie-stutzmann': {
    portrait: undefined,
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Suresnes / Párizs)',
    careerHighlights: [
      '1965-ben született francia karmester és alténekesnő, az Atlanta Symphony Orchestra zeneigazgatója és a Philadelphia Orchestra korábbi vezető vendégkarmestere.',
      'A Bayreuthi Ünnepi Játékok (Tannhäuser) és a London Symphony Orchestra rendszeres dirigense, akinek 2022-es londoni Brahms IV. szimfónia koncertje kivételes vokális lélegzéssel és építészeti tisztasággal tűnik ki.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nathalie_Stutzmann',
  },

  graindelavoix: {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1999,
    nationalityOrOrigin: 'Belgium (Antwerpen)',
    careerHighlights: [
      '1999-ben Björn Schmelzer antropológus és zenetudós által Antwerpenben alapított nemzetközi vokális kollektíva.',
      'A középkori és reneszánsz polifóniát (köztük Guillaume de Machaut Messe de Nostre Dame-ját) az élő mediterrán hangképzés, a díszítésművészet és a mély zenei expresszivitás ötvözésével újítja meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Graindelavoix',
  },

  'franz-welser-most': {
    portrait: undefined,
    birthYear: 1960,
    deathYear: undefined,
    nationalityOrOrigin: 'Ausztria (Linz / Bécs)',
    careerHighlights: [
      '1960-ban Linzben született osztrák karmester, 2002 óta a The Cleveland Orchestra zeneigazgatója, korábban a Bécsi Állami Operaház főzeneigazgatója és a Bécsi Filharmonikusok háromszoros Újévi Koncert-karmestere.',
      'A Cleveland Orchestra kristálytiszta artikulációjával és szikár ritmikai fegyelmével a 20. századi szimfonikus repertoár (Prokofjev, Bartók, Strauss) kiemelkedő tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Franz_Welser-M%C3%B6st',
  },

  'boris-berezovsky': {
    portrait: undefined,
    birthYear: 1969,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Moszkva)',
    careerHighlights: [
      '1969-ben Moszkvában született zongoraművész, az 1990-es moszkvai Nemzetközi Csajkovszkij Verseny aranyérmese.',
      'Liszt Transzcendens etűdjeinek és Totentanzának virtuóz, kolosszális technikájú és rendkívüli hangszínfantáziájú előadója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Boris_Berezovsky_(pianist)',
  },

  'nikolai-lugansky': {
    portrait: undefined,
    birthYear: 1972,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország (Moszkva)',
    careerHighlights: [
      '1972-ben Moszkvában született zongoraművész, Tatyjana Nyikolajeva és Szergej Dorenszkij tanítványa, az 1994-es Nemzetközi Csajkovszkij Verseny díjazottja.',
      'Korunk egyik legelismertebb Rahmanyinov-specialistája: a cisz-moll prelűdöt mély, bronzos harangtónussal, nemes arányérzékkel és kristálytiszta szólamvezetéssel formálja meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nikolai_Lugansky',
  },

  'anna-lapwood': {
    portrait: undefined,
    birthYear: 1995,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság (High Wycombe / London)',
    careerHighlights: [
      '1995-ben született brit orgonaművész, karmester és műsorvezető, a londoni Royal Albert Hall hivatalos orgonaművésze és korábban a cambridge-i Pembroke College zeneigazgatója.',
      'A Royal Albert Hall 9999 sípos Henry Willis nagyorgonáján előadott élő Hans Zimmer Interstellar-koncertjei milliók számára hozták közel a sípos orgona akusztikai varázsát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Anna_Lapwood',
  },

  'sumegi-eszter': {
    portrait: {
      fileName: 'sumegi-eszter.jpg',
      altText: 'Sümegi Eszter Kossuth-díjas magyar opera-énekesnő portréja',
      caption: 'Sümegi Eszter portréja (Ádám Tünde)',
      creator: 'Ádám Tünde',
      license: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Sumegi_Eszter.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Mohács / Budapest)',
    careerHighlights: [
      '1965-ben született Kossuth-díjas, Érdemes és Kiváló Művész, a Magyar Állami Operaház Kamaraénekese és Mesterművésze.',
      '1993-ban megnyerte a philadelphiai Luciano Pavarotti Nemzetközi Énekversenyt, majd a világ vezető operaházaiban (Bécs, Frankfurt, Toronto, Tokió) aratott sikert Verdi, Puccini és Wagner szopránszerepeiben.',
      'Aida, Tosca, Leonora, Erzsébet és Sieglinde szerepeiben a magyar drámai szopránhagyomány egyik legnagyobb hatású kortárs képviselője.',
    ],
    wikipediaUrl: 'https://hu.wikipedia.org/wiki/S%C3%BCmegi_Eszter',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/S%C3%BCmegi_Eszter',
  },

  'maria-jose-siri': {
    portrait: undefined,
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Uruguay (Tala / Olaszország)',
    careerHighlights: [
      '1976-ban Uruguayban született világhírű spinto-drámai szoprán, a milánói Teatro alla Scala, a Bécsi Állami Operaház, a Veronai Aréna és a tokiói koncerttermek ünnepelt Verdi- és Puccini-szólistája.',
      'Riccardo Muti, Zubin Mehta és Riccardo Chailly vezényletével Aida, Madama Butterfly, Tosca és Manon Lescaut szerepeiben az olasz drámai szopránhagyomány élvonalát képviseli.',
      '2024-es tokiói Aida-koncertfelvételén Riccardo Muti oldalán ragyogó frazírozással és hiteles itáliai kantilénával szólaltatja meg a „Ritorna vincitor!” nagyjelenetet.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Mar%C3%ADa_Jos%C3%A9_Siri',
  },

  'sonya-yoncheva': {
    portrait: {
      fileName: 'sonya-yoncheva.jpg',
      altText: 'Sonya Yoncheva bolgár szoprán opera-énekesnő portréja (2019)',
      caption: 'Sonya Yoncheva 2019-ben (Lohengrin222)',
      creator: 'Lohengrin222',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:SonyaYoncheva2019.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1981,
    deathYear: undefined,
    nationalityOrOrigin: 'Bulgária (Plovdiv / Genf)',
    careerHighlights: [
      '1981-ben Plovdivban született bolgár szoprán, a 2010-es Operalia Énekverseny győztese, a New York-i Metropolitan Opera, a milánói Scala és a londoni Covent Garden egyik legünnepeltebb sztárszólistája.',
      'Bársonyosan sötét hangszínével és mély drámai kifejezőerejével Verdi (Aida, Otello, La traviata), Puccini (Tosca, Bohémélet) és Bellini hősnőinek emblematikus 21. századi megformálója.',
      'A Metropolitan Opera 2021-es Met Stars Live in Concert sorozatában Julien Quentin zongorakíséretével, különleges kamarazenei intimitással adta elő Aida nagyjelenetét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sonya_Yoncheva',
  },

  'dorati-antal': {
    portrait: {
      fileName: 'dorati-antal.jpg',
      altText: 'Doráti Antal karmester portréja 1959-ből (Collezione Tino Barindelli)',
      caption: 'Doráti Antal 1959-ben (Collezione Tino Barindelli)',
      creator: 'Collezione Tino Barindelli (1959)',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Antal_Dorati_foto_1,_1959_-_collezione_Tino_Barindelli.tif',
      objectPosition: 'center 20%',
    },
    birthYear: 1906,
    deathYear: 1988,
    nationalityOrOrigin: 'Magyar-amerikai (Budapest / London / Washington)',
    careerHighlights: [
      '1906-ban Budapesten született, Bartók Béla, Kodály Zoltán és Weiner Leó tanítványaként végzett a budapesti Zeneakadémián; 18 évesen már a Magyar Állami Operaház korrepetitora és karmestere volt.',
      'Több mint hatszáz hanglemezt készített (többek között a Mercury Living Presence legendás sorozatában a London Symphony Orchestrával és a Philharmonia Hungaricával, amellyel elsőként vette fel Haydn mind a 104 szimfóniáját).',
      'Brahms Magyar táncainak, Bartók és Kodály műveinek vérbő, autentikus ritmikájú magyar tolmácsolójaként vált a 20. századi hanglemeztörténet klasszikusává.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Antal_Dor%C3%A1ti',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Dor%C3%A1ti_Antal',
  },

  'kurt-masur': {
    portrait: {
      fileName: 'kurt-masur.jpg',
      altText: 'Kurt Masur karmester portréja 2012-ből (Martin Morgenstern)',
      caption: 'Kurt Masur 2012-ben Drezdában (Martin Morgenstern)',
      creator: 'Martin Morgenstern',
      license: 'Közkincs (Public Domain)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Masur-Dresdner-Philharmonie-Albertinum-2012_(cropped).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1927,
    deathYear: 2015,
    nationalityOrOrigin: 'Német (Brieg / Lipcse / New York)',
    careerHighlights: [
      '1927-ben született német karmester, 1970 és 1996 között a lipcsei Gewandhausorchester legendás karmestere (Gewandhauskapellmeister), majd 1991 és 2002 között a New York Philharmonic zeneigazgatója.',
      '1989 októberében Lipcsében döntő, békéltető történelmi szerepet játszott a békés német forradalom során, megelőzve az erőszakos beavatkozást.',
      'Beethoven, Mendelssohn, Brahms és Bruckner mélyen humanista, nemes arányú és hiteles közép-európai tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Kurt_Masur',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Kurt_Masur',
  },

  'colin-davis': {
    portrait: {
      fileName: 'colin-davis.jpg',
      altText: 'Sir Colin Davis brit karmester 1967-es portréja (Ron Kroon / Anefo)',
      caption: 'Sir Colin Davis 1967-ben (Ron Kroon / Anefo)',
      creator: 'Ron Kroon (Anefo)',
      license: 'CC BY-SA 3.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Colin_Davis_(1967).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1927,
    deathYear: 2013,
    nationalityOrOrigin: 'Egyesült Királyság (Weybridge / London)',
    careerHighlights: [
      '1927-ben született brit karmester, a londoni Royal Opera House (Covent Garden) egykori zeneigazgatója, a Bajor Rádió Szimfonikus Zenekarának vezető karmestere (1983 - 1992) és a London Symphony Orchestra főzeneigazgatója (1995 - 2006).',
      'Mozart, Berlioz, Sibelius és Britten világszerte elismert, Grammy-díjas tolmácsolója, akinek Mozart-felvételeit természetes éneklés, elegancia és meleg vonóshangzás jellemzi.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Colin_Davis',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Colin_Davis_(karmester)',
  },

  'miklosa-erika': {
    portrait: {
      fileName: 'miklosa-erika.jpg',
      altText: 'Miklósa Erika Kossuth-díjas magyar koloratúrszoprán portréja',
      caption: 'Miklósa Erika portréja (Wikimedia Commons)',
      creator: 'Wikimedia Commons',
      license: 'CC BY-SA 2.5',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Miklosa_Erika.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1970,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország (Kiskunhalas / Budapest)',
    careerHighlights: [
      '1970-ben Kiskunhalason született Kossuth- és Liszt Ferenc-díjas magyar koloratúrszoprán, a Magyar Szent István-rend kitüntetettje.',
      'Mozart A varázsfuvola című operájában az Éj királynője szerepét több mint ötszáz alkalommal énekelte a világ vezető operaszínpadain (New York Metropolitan Opera, Bécs, London, Párizs, München, Budapest).',
      'Kristálytiszta, ezüstös fókuszú staccato-technikájával és biztos háromvonalas f3 magasságaival korunk egyik leghitelesebb Éj királynője-alakítását teremtette meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Erika_Mikl%C3%B3sa',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Mikl%C3%B3sa_Erika',
  },

  'diana-damrau': {
    portrait: {
      fileName: 'diana-damrau.jpg',
      altText: 'Diana Damrau német koloratúrszoprán portréja (Franz Johann Morgenbesser)',
      caption: 'Diana Damrau (Franz Johann Morgenbesser)',
      creator: 'Franz Johann Morgenbesser',
      license: 'CC BY-SA 2.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Diana_Damra,_Sopran_(17162764382)_(cropped).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1971,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Günzburg / München)',
    careerHighlights: [
      '1971-ben Günzburgban született bajor kamarai énekesnő (Kammersängerin), a 21. század egyik legünnepeltebb koloratúr- és lírai szopránja.',
      'A londoni Royal Opera House (Covent Garden), a New York-i Metropolitan Opera, a milánói Scala és a Salzburgi Ünnepi Játékok legendás Éj királynője, aki a szerepet páratlan színészi intenzitással töltötte meg.',
      'Mozart mellett Richard Strauss, Donizetti, Bellini és Verdi főszerepeiben is világszerte ünnepelt sztárszólista.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Diana_Damrau',
  },

  'benjamin-zander': {
    portrait: {
      fileName: 'benjamin-zander.jpg',
      altText: 'Benjamin Zander karmester portréja 2009-ből (Veni Markovski)',
      caption: 'Benjamin Zander 2009-ben (Veni Markovski)',
      creator: 'Veni Markovski',
      license: 'CC BY 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Benjamin_Zander_2009.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1939,
    deathYear: undefined,
    nationalityOrOrigin: 'Brit-amerikai (Gerrards Cross / Boston)',
    careerHighlights: [
      '1939-ben Angliában született karmester, csellista és zenepedagógus, 1979 óta a Boston Philharmonic Orchestra alapító karmestere és a Boston Philharmonic Youth Orchestra vezetője.',
      'Mahler, Beethoven és Mozart elkötelezett előadója és világhírű ismeretterjesztője (a New England Conservatory nagy hatású oktatója és TED-előadója).',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Benjamin_Zander',
  },

  'brahms-fourhands-duo': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Nemzetközi kamarazenei együttes',
    careerHighlights: [
      'Brahms 21 Magyar táncának (WoO 1) eredeti 1869-es és 1880-as négykezes zongorakiadását megszólaltató stúdióformáció.',
      'Felvételük kristálytiszta fejezet-időbélyegekkel teszi hozzáférhetővé a teljes négykezes sorozatot, kiemelve az 1. (g-moll) és az 5. (eredeti fisz-moll) tánc szalonzenei átláthatóságát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hungarian_Dances_(Brahms)',
  },

  'piano-ensemble-yus': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Dél-Korea (Szöul)',
    careerHighlights: [
      'Park Jin-hyung és Kang Hye-ri dél-koreai zongoraművészek kamarazenei négykezes duója, amely a 2015-ös YAGI Music Festival élő koncertjén adott elő válogatást Brahms Magyar táncaiból.',
      'Élő előadásukban jól követhető a négykezes zongorairodalom játékos kézkeresztezése, közvetlen színpadi kommunikációja és spontán csárdás-rubatója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Piano_four_hands',
  },

  'akademie-fuer-alte-musik-berlin': {
    portrait: {
      fileName: 'akademie-fuer-alte-musik-berlin.jpg',
      altText: 'Az Akademie für Alte Musik Berlin (Akamus) barokk együttes koncertfotója (Amadalvarez)',
      caption: 'Akademie für Alte Musik Berlin koncerten (Amadalvarez)',
      creator: 'Amadalvarez',
      license: 'CC BY-SA 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Akademie_f%C3%BCr_Alte_Musik_Berlin_3617.JPG',
      objectPosition: 'center 25%',
    },
    birthYear: undefined,
    foundingYear: 1982,
    nationalityOrOrigin: 'Németország (Berlin)',
    careerHighlights: [
      '1982-ben Kelet-Berlinben alapított, világszerte ünnepelt korabeli hangszeres kamarazenekar (Akamus), a historikus régizenei mozgalom egyik legnagyobb hatású európai műhelye.',
      'Több mint egymillió eladott hanglemezzel, Grammy-díjjal és Gramophone-díjakkal övezett repertoárja Bach, Händel, Telemann és Mozart főműveit állítja középpontba.',
      'Georg Kallweit koncertmesteri vezetésével 2016-ban az amszterdami Concertgebouw nagytermében rögzítette Händel teljes Vízizenéjét (HWV 348 - 350).',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Akademie_f%C3%BCr_Alte_Musik_Berlin',
  },

  'gewandhaus-quartet': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1808,
    nationalityOrOrigin: 'Németország (Lipcse)',
    careerHighlights: [
      '1808-ban Lipcsében alapított, a világ legrégebbi folyamatosan működő vonósnégyese, amelynek tagjai hagyományosan a Gewandhausorchester koncertmesterei és szólamvezetői közül kerülnek ki.',
      'Felix Mendelssohn, Robert Schumann és Johannes Brahms számos kamarazenei remekművének ősbemutatója fűződik a nevéhez, több mint két évszázada őrizve a lipcsei kamarazenei hangzáskultúrát.',
      'Mozart Kis éji zenéjét (K. 525) eredeti öttagú (vonósnégyes + nagybőgő) kamarazenei összeállításban, áttetsző eleganciával szólaltatja meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gewandhaus_Quartet',
  },

  'tarmo-peltokoski': {
    portrait: undefined,
    birthYear: 2000,
    deathYear: undefined,
    nationalityOrOrigin: 'Finnország (Vaasa / Helsinki)',
    careerHighlights: [
      '2000-ben született finn karmester és zongoraművész, a legendás Jorma Panula és Sakari Oramo tanítványa, a fiatal európai karmesternemzedék egyik legnagyobb felfedezettje.',
      'A Lett Nemzeti Szimfonikus Zenekar és a Toulouse-i Orchestre National du Capitole zeneigazgatója, a Deutsche Kammerphilharmonie Bremen vezető vendégkarmestere és a Hong Kong Philharmonic kijelölt zeneigazgatója.',
      'A frankfurti hr-Sinfonieorchester élén szikrázó, feszes ritmikával és kivételes klasszikus stílusérzékkel vezényli Mozart műveit.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tarmo_Peltokoski',
  },

  'finnish-baroque-orchestra': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 1989,
    nationalityOrOrigin: 'Finnország (Helsinki)',
    careerHighlights: [
      '1989-ben Helsinkiben (eredetileg Sixth Floor Orchestra néven) alapított, korabeli hangszereken játszó vezető észak-európai barokk együttes (FiBO).',
      'Kreatív koncertprogramjaival és bélhúros, natúrkürtös-barokk trombitás előadásaival (köztük Händel Vízizenéjének 2017-es helsinki koncertjével) a historikus régizenei mozgalom élvonalába tartozik.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Water_Music',
  },

  'sebastian-weigle': {
    portrait: undefined,
    birthYear: 1961,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Berlin / Frankfurt am Main)',
    careerHighlights: [
      '1961-ben Berlinben született német karmester, eredetileg a berlini Staatskapelle első kürtöse, majd 2008 és 2023 között a Frankfurti Operaház főzeneigazgatója és 2019 óta a tokiói Yomiuri Nippon Symphony Orchestra vezető karmestere.',
      'Wagner és Richard Strauss operáinak és szimfonikus költeményeinek (különösen a Bayreuthi Ünnepi Játékokon és Frankfurtban vezényelt Till Eulenspiegelnek) avatott, kürtös-múltjából fakadóan rendkívül színérzékeny mestere.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sebastian_Weigle',
  },

  'bremer-barockorchester': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2015,
    nationalityOrOrigin: 'Németország (Bréma)',
    careerHighlights: [
      '2015-ben Brémában alapított nemzetközi, korabeli barokk hangszereken játszó régizenei együttes, amely az olasz és német késő barokk concerto grosso repertoárra specializálódott.',
      'A brémai Unser Lieben Frauen Kirche akusztikájában rögzített 2023-as Corelli op. 6 Nr. 4 koncertjük energikus, ragyogó és beszédszerű barokk artikulációval tűnik ki.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Historically_informed_performance',
  },

  'william-christie': {
    portrait: undefined,
    birthYear: 1944,
    deathYear: undefined,
    nationalityOrOrigin: 'Amerikai-francia (Buffalo / Párizs)',
    careerHighlights: [
      '1944-ben született amerikai-francia csembalista, karmester és zenetudós, a Les Arts Florissants barokk együttes 1979-es alapítója.',
      'A francia és angol barokk opera (Lully, Charpentier, Rameau, Purcell, Händel) modern újrafelfedezésének egyik legnagyobb hatású úttörője, a párizsi Conservatoire és a Juilliard School professzora.',
      'A Les Arts Florissants élén több évtizede világszerte meghatározó Purcell Dido és Aeneas produkciókat vezényel, köztük a 2023-as barcelonai Gran Teatre del Liceu koncertet.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/William_Christie_(musician)',
  },

  'kate-lindsey': {
    portrait: undefined,
    birthYear: 1980,
    deathYear: undefined,
    nationalityOrOrigin: 'Amerikai Egyesült Államok (Richmond, Virginia)',
    careerHighlights: [
      'Amerikai mezzoszoprán, aki a New York-i Metropolitan Opera, a Bécsi Állami Operaház, a londoni Royal Opera House, a Glyndebourne-i Fesztivál és a Salzburgi Ünnepi Játékok rendszeres sztárszólistája.',
      'Különösen a barokk (Purcell, Monteverdi, Händel) és Mozart drámai mezzoszoprán- és nadrágszerepeiben ünnepelt előadó, sötéten ragyogó hangszínnel és erős színpadi jelenléttel.',
      'William Christie és a Les Arts Florissants partnereként a 2023-as barcelonai Gran Teatre del Liceu koncerten keltette életre Purcell Dido királynőjét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Kate_Lindsey',
  },

  'anna-dennis': {
    portrait: undefined,
    birthYear: undefined,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság',
    careerHighlights: [
      'Brit szoprán, aki a historikus régizenei és barokk repertoár (Purcell, Monteverdi, Händel, Bach) elismert előadója Európa és Észak-Amerika vezető korhű együtteseivel.',
      'A San Franciscó-i Voices of Music barokk együttessel készített 2015-ös Dido-siráma áttetsző intonációjával és finom retorikus díszítéseivel nemzetközi szinten is nagy népszerűségre tett szert.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Voices_of_Music',
  },

  'diego-fasolis': {
    portrait: undefined,
    birthYear: 1958,
    deathYear: undefined,
    nationalityOrOrigin: 'Svájc (Lugano)',
    careerHighlights: [
      '1958-ban Luganóban született svájci karmester, orgonista és csembalista, az I Barocchisti korabeli hangszeres együttes és a Coro della Radiotelevisione svizzera vezetője.',
      'A barokk és a koraromantikus olasz repertoár (Vivaldi, Pergolesi, Händel, Rossini, Bellini) historikus előadásának kiemelkedő alakja, Cecilia Bartoli és a milánói Scala rendszeres karmesterpartnere.',
      'Az I Barocchisti élén a luganói LAC Arte e Cultura hangversenytermében korhű 19. század eleji hangszereken szólaltatta meg Rossini A sevillai borbély nyitányát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Diego_Fasolis',
  },

  'alessandro-bonato': {
    portrait: undefined,
    birthYear: 1995,
    deathYear: undefined,
    nationalityOrOrigin: 'Olaszország (Verona)',
    careerHighlights: [
      '1995-ben Veronában született olasz karmester, a 2018-as Nicolai Malko Nemzetközi Karmesterverseny harmadik helyezettje és a marchéi Orchestra Filarmonica Marchigiana vezető karmestere.',
      'Fiatal kora ellenére rendszeresen vezényel vezető olasz operaházakban és fesztiválokon, köztük szülővárosa legendás nyári helyszínén, az Arena di Veronában.',
      'A 100. Veronai Operafesztiválon (2023) lendületes, feszes olasz nagyoperai tűzzel vezényelte Rossini A sevillai borbély nyitányát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Arena_di_Verona_Festival',
  },

  'elina-garanca': {
    portrait: undefined,
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Lettország (Riga)',
    careerHighlights: [
      '1976-ban Rigában született lett mezzoszoprán, korunk egyik legünnepeltebb opera-énekesnője, a bécsi Kammersängerin cím birtokosa.',
      'A New York-i Metropolitan Opera, a Bécsi Állami Operaház, a milánói Teatro alla Scala és a londoni Royal Opera House vezető szólistája Mozart, Rossini, Bizet, Verdi és Wagner szerepeiben.',
      'A 2010-es Metropolitan Opera Carmen-produkció (vez. Yannick Nézet-Séguin) címszerepében nyújtott alakítása a 21. századi Carmen-előadástörténet egyik legismertebb etalonja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/El%C4%ABna_Garan%C4%8Da',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/El%C4%ABna_Garan%C4%8Da',
  },

  'danielle-de-niese': {
    portrait: undefined,
    birthYear: 1979,
    deathYear: undefined,
    nationalityOrOrigin: 'Ausztrália / Egyesült Királyság (Melbourne / London)',
    careerHighlights: [
      '1979-ben Melbourne-ben született ausztrál-brit lírai szoprán, aki a Glyndebourne-i Operafesztivál, a New York-i Metropolitan Opera és a londoni Royal Opera House színpadain szerzett világhírnevet.',
      'Kivételes színpadi kisugárzásával és sokoldalú repertoárjával Händel és Mozart operáitól a francia romantikus áriákig (köztük a Royal Albert Hallban előadott Carmen Habaneráig) világszerte elbűvöli a közönséget.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Danielle_de_Niese',
  },

  'myung-whun-chung': {
    portrait: undefined,
    birthYear: 1953,
    deathYear: undefined,
    nationalityOrOrigin: 'Dél-Korea (Szöul / Párizs / Milánó)',
    careerHighlights: [
      '1953-ban Szöulban született dél-koreai karmester és zongoraművész, az 1974-es Nemzetközi Csajkovszkij Verseny zongora második díjasa.',
      'A párizsi Opéra Bastille (1989 - 1994), a Radio France Filharmonikus Zenekara (2000 - 2015) és a Szöuli Filharmonikusok egykori zeneigazgatója, valamint a milánói Teatro alla Scala kijelölt zeneigazgatója.',
      'A velencei Teatro La Fenice állandó vendégkarmestereként és az Újévi koncertek (köztük a 2020-as Nabucco „Va, pensiero” előadás) karmestereként az olasz operarepertoár egyik legelismertebb tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Myung-whun_Chung',
  },

  'james-conlon': {
    portrait: undefined,
    birthYear: 1950,
    deathYear: undefined,
    nationalityOrOrigin: 'Amerikai Egyesült Államok (New York)',
    careerHighlights: [
      '1950-ben New Yorkban született amerikai karmester, a Juilliard School növendéke, aki 1976 óta több száz alkalommal vezényelt a Metropolitan Operában.',
      'A Los Angeles Opera zeneigazgatója (2006 - 2026), a torinói Orchestra Sinfonica Nazionale della RAI volt vezető karmestere, korábban a Párizsi Nemzeti Opera (1995 - 2004) és a kölni Gürzenich Zenekar főzeneigazgatója.',
      'Az olasz romantikus opera (Verdi, Puccini) mellett a 20. század elfeledett és üldözött zeneszerzőinek („Recovered Voices”) elkötelezett felkutatója; 2016-ban a velencei Teatro La Fenice élén vezényelte a Nabucco rabszolgakórusát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/James_Conlon',
  },

  'david-afkham': {
    portrait: undefined,
    birthYear: 1983,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Freiburg im Breisgau / Madrid)',
    careerHighlights: [
      '1983-ban Freiburgban született német karmester, a 2008-as londoni Donatella Flick Karmesterverseny győztese, a London Symphony Orchestra korábbi asszisztens karmestere.',
      '2014 óta a madridi Orquesta y Coro Nacionales de España (OCNE) vezető karmestere, majd főzeneigazgatója, valamint vezető európai rádiózenekarok rendszeres vendégdirigense.',
      'A frankfurti hr-Sinfonieorchester élén az Alte Oper nagytermében rögzített 2017-es Sosztakovics V. szimfónia előadása mély drámai súlyával és áttetsző zenekari egyensúlyával tűnik ki.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/David_Afkham',
  },

  'emanuel-ax': {
    portrait: {
      fileName: 'emanuel-ax.jpg',
      altText: 'Emanuel Ax zongoraművész portréfotója',
      caption: 'Emanuel Ax zongoraművész portréja (Wikimedia Commons)',
      creator: 'Quincena Musical',
      license: 'CC BY 2.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:R%C3%B3tterdam-_Yannick_N%C3%A9zet-S%C3%A9guin24_(14874140070).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1949,
    deathYear: undefined,
    nationalityOrOrigin: 'Lengyelország / Amerikai Egyesült Államok (Lviv / New York)',
    careerHighlights: [
      '1949-ben született amerikai zongoraművész, az 1974-es első Arthur Rubinstein Nemzetközi Zongoraverseny győztese és a Juilliard School elismert professzora.',
      'Több évtizedes kamarazenei együttműködése Yo-Yo Ma csellóművésszel, valamint klasszikus és romantikus (Mozart, Beethoven, Brahms, Chopin) lemezei hét Grammy-díjat hoztak számára.',
      '2019 decemberében David Afkham és a frankfurti hr-Sinfonieorchester partnereként az Alte Oper színpadán szólaltatta meg Mozart 20. (d-moll) zongoraversenyét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Emanuel_Ax',
  },

  'stefan-vladar': {
    portrait: {
      fileName: 'stefan-vladar.jpg',
      altText: 'Stefan Vladar zongoraművész és karmester portréfotója',
      caption: 'Stefan Vladar portréja (Wikimedia Commons)',
      creator: 'Thorsten Krienke',
      license: 'CC BY-SA 2.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Stefan_Vladar_(32731825846).jpg',
      objectPosition: '25% 20%',
    },
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Ausztria (Bécs)',
    careerHighlights: [
      '1965-ben Bécsben született osztrák zongoraművész és karmester, aki 1985-ben húszévesen megnyerte a bécsi Nemzetközi Beethoven Zongoraversenyt.',
      '2008 és 2018 között a Bécsi Kamarazenekar (Wiener KammerOrchester) vezető karmestere, 2019 óta a lübecki színház főzeneigazgatója.',
      'A berlini Konzerthausban Hartmut Haenchen és a Kammerorchester C. P. E. Bach partnereként karcsú, szikrázó lendülettel játszotta Mozart d-moll zongoraversenyét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Stefan_Vladar',
  },

  'hartmut-haenchen': {
    portrait: {
      fileName: 'hartmut-haenchen.jpg',
      altText: 'Hartmut Haenchen karmester portréfotója',
      caption: 'Hartmut Haenchen karmester portréja (Wikimedia Commons)',
      creator: 'Riccardo Musacchio (jogtulajdonos: Hartmut Haenchen)',
      license: 'Copyrighted free use (Wikimedia Commons)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Hartmut_Haenchen.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1943,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Drezda)',
    careerHighlights: [
      '1943-ban Drezdában született német karmester, a berlini Kammerorchester Carl Philipp Emanuel Bach hosszú évtizedeken át (1980 - 2014) meghatározó művészeti vezetője.',
      '1986 és 1999 között a Holland Nemzeti Opera és a Nederlands Philharmonisch Orkest zeneigazgatója, valamint a Bayreuthi Ünnepi Játékok és vezető európai operaházak keresett vendégdirigense.',
      'A 18. századi forráskritika és historikus artikuláció szakértőjeként C. P. E. Bach, Haydn és Mozart versenyműveinek elismert tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hartmut_Haenchen',
  },

  'david-garrett': {
    portrait: {
      fileName: 'david-garrett.jpg',
      altText: 'David Garrett hegedűművész portréfotója',
      caption: 'David Garrett hegedűművész portréja (Wikimedia Commons)',
      creator: 'Sven Mandel (kivágás: Danyele)',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:David_Garrett_-_2024110190752_2024-04-19_Radio_Regenbogen_Award_2024_-_Sven_-_1D_X_MK_II_-_0163_-_AK8I4419_(headshot).jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1980,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország / Amerikai Egyesült Államok (Aachen / New York)',
    careerHighlights: [
      '1980-ban Aachenben született német-amerikai hegedűművész, aki tizenhárom évesen a Deutsche Grammophon történetének legfiatalabb szerződtetett művésze lett, majd Itzhak Perlman növendékeként végzett a Juilliard Schoolban.',
      'A 2013-as „The Devil\'s Violinist” című mozifilmben magát Niccolò Paganinit alakította, és a klasszikus virtuóz hegedűrepertoárt nagyközönség előtt is látványos színpadi jelenléttel népszerűsíti.',
      '2015. május 30-án Milánóban rögzített élő koncertjén a romantikus showman-hagyományt idézve adta elő Paganini 24. caprice-át.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/David_Garrett',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/David_Garrett',
  },

  'anastasia-kobekina': {
    portrait: {
      fileName: 'anastasia-kobekina.jpg',
      altText: 'Anastasia Kobekina csellóművész portréfotója',
      caption: 'Anastasia Kobekina csellóművész portréja (Wikimedia Commons)',
      creator: 'Raf Moons',
      license: 'CC0 1.0 (Wikimedia Commons)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:DeSingel_RM.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1994,
    deathYear: undefined,
    nationalityOrOrigin: 'Oroszország / Svájc (Jekatyerinburg)',
    careerHighlights: [
      '1994-ben Jekatyerinburgban született csellóművész, a Kronberg Academy, a berlini Universität der Künste és a Párizsi Konzervatórium növendéke.',
      'A 2019-es Nemzetközi Csajkovszkij Verseny bronzérmese, a BBC New Generation Artist program díjazottja és a 2024-es Leonard Bernstein-díj kitüntetettje.',
      '2023 szeptemberében a bonni Beethovenfest nyitókoncertjén Paavo Järvi és a Tonhalle-Orchester Zürich partnereként szólaltatta meg Dvořák h-moll csellóversenyét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Anastasia_Kobekina',
  },

  'paavo-jarvi': {
    portrait: {
      fileName: 'paavo-jarvi.jpg',
      altText: 'Paavo Järvi karmester portréfotója',
      caption: 'Paavo Järvi karmester portréja (Wikimedia Commons)',
      creator: 'Enescu Festival',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Paavo_J%C3%A4rvi_in_2013.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1962,
    deathYear: undefined,
    nationalityOrOrigin: 'Észtország / Amerikai Egyesült Államok (Tallinn / Zürich)',
    careerHighlights: [
      '1962-ben Tallinnban született észt-amerikai karmester, Neeme Järvi fia, a Tonhalle-Orchester Zürich főzeneigazgatója és a Deutsche Kammerphilharmonie Bremen művészeti vezetője.',
      'Korábban a frankfurti hr-Sinfonieorchester, az Orchestre de Paris, a Cincinnati Symphony Orchestra és a tokiói NHK Symphony Orchestra vezető karmestere volt.',
      'Precíz ritmikai tisztasága és áttetsző zenekari egyensúlya a bonni Beethovenfest 2023-as Dvořák csellóverseny-előadásában is ragyogóan érvényesül.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Paavo_J%C3%A4rvi',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Paavo_J%C3%A4rvi',
  },

  'marie-elisabeth-hecker': {
    portrait: {
      fileName: 'marie-elisabeth-hecker.jpg',
      altText: 'Marie-Elisabeth Hecker csellóművész portréfotója',
      caption: 'Marie-Elisabeth Hecker csellóművész portréja (Wikimedia Commons)',
      creator: 'Thorsten Krienke',
      license: 'CC BY-SA 2.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:P1268770_Weithaas,_Helmchen,_Hecker_(Meisterkonzert)_(48982952527)_(cropped).jpg',
      objectPosition: '62% 22%',
    },
    birthYear: 1987,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Zwickau)',
    careerHighlights: [
      '1987-ben Zwickauban született német csellóművész, aki 2005-ben mindössze tizennyolc évesen megnyerte a párizsi Rostropovich Nemzetközi Csellóverseny első díját és két különdíját.',
      'Peter Bruns, Heinrich Schiff és Frans Helmerson tanítványa, a drezdai Zeneművészeti Főiskola professzora és vezető európai zenekarok keresett szólistája.',
      '2009-ben Monacóban, a Hercegi Palota udvarán Yakov Kreizberg vezényletével adott mélyen átélt előadást Dvořák h-moll csellóversenyéből.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Marie-Elisabeth_Hecker',
  },

  'yakov-kreizberg': {
    portrait: undefined,
    birthYear: 1959,
    deathYear: 2011,
    nationalityOrOrigin: 'Oroszország / Amerikai Egyesült Államok (Leningrád / Monaco)',
    careerHighlights: [
      '1959-ben Leningrádban született amerikai-orosz karmester (Semyon Bychkov öccse), aki Ilja Muszinnál és Leonard Bernsteinnél is tanult.',
      'A berlini Komische Oper (1994 - 2001), a Bournemouth Symphony Orchestra, a Nederlands Philharmonisch Orkest és 2009-től haláláig az Orchestre Philharmonique de Monte-Carlo főzeneigazgatója volt.',
      '2009-es monacói szabadtéri koncertfelvétele Marie-Elisabeth Heckerrel korai, 2011-es halála előtti utolsó nagy művészi dokumentumainak egyike.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Yakov_Kreizberg',
  },

  'anna-fedorova': {
    portrait: {
      fileName: 'anna-fedorova.jpg',
      altText: 'Anna Fedorova zongoraművész portréfotója',
      caption: 'Anna Fedorova zongoraművész portréja (Wikimedia Commons)',
      creator: 'J. Bernardo Arcos Mijailidis',
      license: 'CC BY-SA 3.0 (Wikimedia Commons)',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:AnnaFedorova.jpg',
      objectPosition: '32% 20%',
    },
    birthYear: 1990,
    deathYear: undefined,
    nationalityOrOrigin: 'Ukrajna / Hollandia (Kijev / Amszterdam)',
    careerHighlights: [
      '1990-ben Kijevben született ukrán zongoraművész, aki a kijevi Liszenko Iskola, az imolai Akadémia és a londoni Royal College of Music növendékeként nyert nemzetközi versenyeket (köztük a Rubinstein in Memoriam versenyt).',
      '2013. szeptember 1-jén az amszterdami Koninklijk Concertgebouw-ban rögzített Rahmanyinov 2. zongoraverseny-előadása (AVROTROS Klassiek) a klasszikus zene történetének egyik legnézettebb YouTube-koncertje lett.',
      'A hágai Davidsbündler Zeneakadémia társalapítója és elkötelezett kamaramuzsikusa, aki a nagyromantikus orosz zongorarepertoár kiemelkedő tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Anna_Fedorova',
  },

  'martin-panteleev': {
    portrait: undefined,
    birthYear: 1976,
    deathYear: undefined,
    nationalityOrOrigin: 'Bulgária (Szófia)',
    careerHighlights: [
      '1976-ban Szófiában született bolgár karmester, hegedűművész és zeneszerző, a Szófiai Filharmonikusok korábbi főzeneigazgatója.',
      'A német Nordwestdeutsche Philharmonie, a Württembergische Philharmonie Reutlingen és több nemzetközi szimfonikus zenekar vendégkarmestereként működött.',
      '2013 szeptemberében az amszterdami Concertgebouw színpadán vezényelte a Nordwestdeutsche Philharmonie élén Anna Fedorova világhírű Rahmanyinov 2. zongoraverseny-koncertjét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nordwestdeutsche_Philharmonie',
  },

  'hayato-sumino': {
    portrait: {
      fileName: 'hayato-sumino.jpg',
      altText: 'Hayato Sumino zongoraművész portréfotója',
      caption: 'Hayato Sumino (Cateen) zongoraművész portréja (Wikimedia Commons)',
      creator: 'Miwa hz',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Hayato_Sumino_in_December_2019.jpg',
      objectPosition: 'center 20%',
    },
    birthYear: 1995,
    deathYear: undefined,
    nationalityOrOrigin: 'Japán (Tokió)',
    careerHighlights: [
      '1995-ben született japán zongoraművész és zeneszerző (online nevén Cateen), a Tokiói Egyetem informatikai és hangfeldolgozási mérnök-kutatója, aki a 2021-es varsói Nemzetközi Chopin Zongoraverseny középdöntőseként hódította meg a világot.',
      '2024-től a Sony Classical exkluzív művésze, aki a klasszikus mesterműveket kristálytiszta polifóniával, dzsesszes ritmikai szabadsággal és közvetlen 21. századi energiával szólaltatja meg.',
      '2026 júniusában a Rheingau Musik Festival színpadán Alain Altinoglu és a frankfurti hr-Sinfonieorchester partnereként aratott nagy sikert Rahmanyinov 2. zongoraversenyével.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hayato_Sumino',
  },

  'esa-pekka-salonen': {
    portrait: {
      fileName: 'esa-pekka-salonen.jpg',
      altText:
        'Esa-Pekka Salonen finn karmester és zeneszerző portréfotója (Tuomas Jääskeläinen)',
      caption: 'Tuomas Jääskeläinen portréfotója Esa-Pekka Salonenről',
      creator: 'Tuomas Jääskeläinen',
      license: 'CC BY 4.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Esa-Pekka-Salonen-1997c_(cropped).jpg',
      objectPosition: '42% 20%',
    },
    birthYear: 1958,
    deathYear: undefined,
    nationalityOrOrigin: 'Finnország (Helsinki)',
    careerHighlights: [
      '1958-ban Helsinkiben született világhírű finn karmester és zeneszerző, Jorma Panula növendéke a Sibelius Akadémián.',
      'A Los Angeles Philharmonic (1992 - 2009), a londoni Philharmonia Orchestra (2008 - 2021) és a San Francisco Symphony korábbi főzeneigazgatója.',
      'Analitikus tisztaságú, modernista szemléletű 2022-es hamburgi Elbphilharmonie-koncertje Berlioz Fantasztikus szimfóniájának lenyűgözően éles olvasatát nyújtja.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Esa-Pekka_Salonen',
  },

  'roland-boer': {
    portrait: {
      fileName: 'roland-boer.jpg',
      altText: 'Roland Böer német karmester portréfotója (Cantiereinternazionale)',
      caption: 'Cantiereinternazionale portréfotója Roland Böerről',
      creator: 'Cantiereinternazionale',
      license: 'CC BY-SA 4.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Roland_Böer.jpg',
      objectPosition: '36% 20%',
    },
    birthYear: 1970,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Bad Homburg)',
    careerHighlights: [
      '1970-ben született német karmester, aki az Oper Frankfurt kapellmeistereként, majd a milánói Teatro alla Scala és vezető európai operaházak vendégdirigenseként szerzett nemzetközi hírnevet.',
      '2023-tól a Staatsphilharmonie Nürnberg és a Staatstheater Nürnberg főzeneigazgatója (Generalmusikdirektor).',
      '2025 júliusában a nürnbergi Luitpoldhain Klassik Open Air gálán színgazdag, tágas lírával vezényelte Smetana Moldváját.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Roland_B%C3%B6er',
  },

  'andrew-manze': {
    portrait: {
      fileName: 'andrew-manze.jpg',
      altText: 'Andrew Manze brit karmester és hegedűművész portréfotója (helsingborgskonserthus)',
      caption: 'helsingborgskonserthus portréfotója Andrew Manze-ról',
      creator: 'helsingborgskonserthus',
      license: 'CC BY 2.0',
      commonsUrl: 'https://commons.wikimedia.org/wiki/File:Andrew_Manze.jpg',
      objectPosition: '62% 18%',
    },
    birthYear: 1965,
    deathYear: undefined,
    nationalityOrOrigin: 'Egyesült Királyság (Beckenham / London)',
    careerHighlights: [
      '1965-ben született brit karmester és barokk hegedűművész, az English Concert egykori művészeti vezetője és a Royal Liverpool Philharmonic Orchestra első vendégkarmestere.',
      '2014 és 2023 között a hannoveri NDR Radiophilharmonie vezető karmestereként a klasszikus és a brit szimfonikus repertoár (Vaughan Williams, Holst) elismert tolmácsolója.',
      '2022-es Hannover Proms-koncertjén ropogós brit ritmikával és áttetsző zenekari színekkel vezényelte Gustav Holst A bolygók című szvitjét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Andrew_Manze',
  },

  'salvatore-di-vittorio': {
    portrait: {
      fileName: 'salvatore-di-vittorio.jpg',
      altText: 'Salvatore Di Vittorio olasz karmester és zeneszerző portréfotója (Pecoraros)',
      caption: 'Pecoraros portréfotója Salvatore Di Vittorióról (2008)',
      creator: 'Pecoraros',
      license: 'CC BY-SA 3.0',
      commonsUrl:
        'https://commons.wikimedia.org/wiki/File:Salvatore_Di_Vittorio,_2008,_hi-res.JPG',
      objectPosition: '44% 16%',
    },
    birthYear: 1967,
    deathYear: undefined,
    nationalityOrOrigin: 'Olaszország / Amerikai Egyesült Államok (Palermo / New York)',
    careerHighlights: [
      '1967-ben Palermóban született olasz karmester és zeneszerző, a Chamber Orchestra of New York zeneigazgatója és Ottorino Respighi korai műveinek elismert kutatója.',
      'Vezényelte többek között a London Philharmonic Orchestra, a Teatro Massimo Orchestra és vezető olasz operazenekarok koncertjeit.',
      '2023. január 5-én a palermói Teatro Massimóban vezényelte John Williams Star Wars-szvitjének első helyi operaházi előadását.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Salvatore_Di_Vittorio',
  },

  'hugh-wolff': {
    portrait: undefined,
    birthYear: 1953,
    deathYear: undefined,
    nationalityOrOrigin: 'Amerikai Egyesült Államok (Neuilly-sur-Seine / Boston)',
    careerHighlights: [
      '1953-ban született amerikai karmester, a Harvard Egyetem és a párizsi Konzervatórium egykori növendéke, Msztyiszlav Rosztropovics volt asszisztense Washingtonban.',
      '1997 és 2006 között a frankfurti hr-Sinfonieorchester (Frankfurt Radio Symphony), később a Belgian National Orchestra vezető karmestere, a New England Conservatory professzora.',
      '2023 februárjában a frankfurti Alte Oper színpadán monumentális 4K koncerten vezényelte Gustav Holst A bolygók című ciklusát.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Hugh_Wolff',
  },

  'bastien-stil': {
    portrait: undefined,
    birthYear: undefined,
    deathYear: undefined,
    nationalityOrOrigin: 'Franciaország (Párizs)',
    careerHighlights: [
      'Francia karmester és tubaművész, 2024 szeptembere óta a párizsi Orchestre de la Garde républicaine vezető karmestere.',
      'Rendszeres vendégdirigense a francia szimfonikus zenekaroknak (köztük az Orchestre Philharmonique de Radio France-nak) klasszikus és szimfonikus filmzenei programokban.',
      '2025. december 18-án a párizsi Auditorium de Radio France-ban, az ARTE Concert kamerái előtt vezényelte John Williams Star Wars-estjét.',
    ],
    wikipediaUrl:
      'https://en.wikipedia.org/wiki/Orchestre_Philharmonique_de_Radio_France',
  },

  'matthias-goerne': {
    portrait: undefined,
    birthYear: 1967,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Weimar)',
    careerHighlights: [
      '1967-ben Weimarban született német bariton, Hans-Joachim Beyer, Elisabeth Schwarzkopf és Dietrich Fischer-Dieskau növendéke, korunk egyik legelismertebb Lieder-énekese.',
      'A harmonia mundi kiadónál tizenkét lemezes, nemzetközileg ünnepelt Schubert-dalösszkiadást (The Goerne / Schubert Edition) rögzített vezető zongoraművészekkel.',
      'A Bécsi Állami Operaház, a Metropolitan Opera, a Salzburgi Ünnepi Játékok és a londoni Wigmore Hall állandó vendégművésze.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Matthias_Goerne',
  },

  'andreas-haefliger': {
    portrait: undefined,
    birthYear: 1962,
    deathYear: undefined,
    nationalityOrOrigin: 'Svájc / Németország (Berlin)',
    careerHighlights: [
      '1962-ben Berlinben született, a New York-i Juilliard Schoolban végzett svájci zongoraművész (Ernst Haefliger világhírű tenor fia).',
      'Szólistaként a New York Philharmonic, a Chicago Symphony és a London Symphony Orchestra partnere, kamarazenészként pedig Matthias Goerne gyakori Schubert-dalpartnere.',
      'A harmonia mundi Schubert-kiadásában kristálytiszta, szikár ritmikájú zongorakísérettel kelti életre A rémkirály vágtáját.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Andreas_Haefliger',
  },

  'konstantin-krimmel': {
    portrait: undefined,
    birthYear: 1993,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország / Románia (Ulm)',
    careerHighlights: [
      '1993-ban Ulmban született német-román bariton, a Deutscher Musikwettbewerb és a Nemzetközi Helmut Deutsch Dalverseny győztese.',
      'A müncheni Bajor Állami Operaház (Bayerische Staatsoper) tagja, valamint a Salzburgi Ünnepi Játékok és a londoni Wigmore Hall keresett dalénekese.',
      'Az Alpha Classics kiadónál Ammiel Bushakevitzcel közösen rögzítette a Schubert- és Loewe-balladákat bemutató Mythos című albumot (benne A rémkirállyal).',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Konstantin_Krimmel',
  },

  'ammiel-bushakevitz': {
    portrait: undefined,
    birthYear: 1986,
    deathYear: undefined,
    nationalityOrOrigin: 'Izrael / Dél-afrikai Köztársaság (Jeruzsálem)',
    careerHighlights: [
      '1986-ban Jeruzsálemben született, Dél-Afrikában felnőtt, Lipcsében és a párizsi Konzervatóriumban képzett zongoraművész, korunk egyik vezető dalzongoristája.',
      'Dietrich Fischer-Dieskau utolsó magántanítványainak és asszisztenseinek egyike, Alfred Brendel és Graham Johnson mentoráltja.',
      'Konstantin Krimmel, Christian Gerhaher és Thomas Hampson rendszeres kamarapartnere a Carnegie Halltól a londoni Wigmore Hallig.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Ammiel_Bushakevitz',
  },

  'thomas-quasthoff': {
    portrait: undefined,
    birthYear: 1959,
    deathYear: undefined,
    nationalityOrOrigin: 'Németország (Hildesheim)',
    careerHighlights: [
      '1959-ben Hildesheimben született háromszoros Grammy-díjas német basszbariton, a 20 - 21. század egyik legmélyebb kifejezőerejű Lieder- és oratóriuménekese.',
      'Az 1988-as müncheni ARD-verseny megnyerése után a Berlini Filharmonikusok, a Bécsi Filharmonikusok és a Salzburgi Ünnepi Játékok ünnepelt szólistája lett.',
      'Daniel Barenboimmal közös 2005-ös élő Winterreise-koncertje bársonyos hangszínével és megrendítő csendjeivel a ciklus korszakos 21. századi dokumentuma.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Thomas_Quasthoff',
  },

  'dietrich-fischer-dieskau': {
    portrait: undefined,
    birthYear: 1925,
    deathYear: 2012,
    nationalityOrOrigin: 'Németország (Berlin)',
    careerHighlights: [
      '1925 és 2012 között élt legendás német bariton, a 20. századi német Lieder-előadóművészet legnagyobb hatású alakja és a legtöbbet rögzített klasszikus énekesek egyike.',
      'Gerald Moore kíséretével 1955-ben készítette el az EMI/HMV számára első nagy stúdió-Winterreise-lemezét, amely évtizedekre meghatározta a dalciklus előadási etalonját.',
      'Schubert csaknem teljes daltermését lemezre énekelte, tanárként pedig egész énekes- és zongoristanemzedékeket (köztük Matthias Goernét) formált.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Dietrich_Fischer-Dieskau',
    wikipediaHuUrl: 'https://hu.wikipedia.org/wiki/Dietrich_Fischer-Dieskau',
  },

  'gerald-moore': {
    portrait: undefined,
    birthYear: 1899,
    deathYear: 1987,
    nationalityOrOrigin: 'Egyesült Királyság (Watford, Anglia)',
    careerHighlights: [
      '1899 és 1987 között élt angol zongoraművész, aki egyedülálló művészettel emelte a dalkísérő szerepét alárendelt kísérőből egyenrangú kamarazenei partnerré.',
      'Legendás partnere volt Dietrich Fischer-Dieskaunak, Elisabeth Schwarzkopfnak, Victoria de los Ángelesnek és Kathleen Ferrier-nek.',
      '„Am I Too Loud?” (Túl hangos vagyok?) című önéletrajzával és 1955-ös Winterreise-felvételével a dalzongorázás klasszikus mércéjét teremtette meg.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gerald_Moore',
  },

  'grzegorz-niemczuk': {
    portrait: undefined,
    birthYear: 1985,
    deathYear: undefined,
    nationalityOrOrigin: 'Lengyelország (Tychy)',
    careerHighlights: [
      '1985-ben Tychyben született lengyel zongoraművész és Chopin-specialista, a katowicei Karol Szymanowski Zeneakadémia kitüntetéses diplomása.',
      'A 40. varsói Országos Fryderyk Chopin Zongoraverseny (2010) és a New York-i International Carnegie Hall Concerto Debut Competition (2013) győztese.',
      'Több száz szólóestet adott világszerte (Carnegie Hall, Varsói Filharmónia), és népszerű oktató-koncertsorozatban mutatja be Chopin teljes zongora-életművét.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nocturnes,_Op._9_(Chopin)',
  },

  'gurevich-higuchi-prati': {
    portrait: undefined,
    birthYear: undefined,
    foundingYear: 2016,
    nationalityOrOrigin: 'Nemzetközi szólózongora-válogatás (három zongoraművész)',
    careerHighlights: [
      'Három koncertzongorista - Olga Gurevich (op. 9 Nr. 1), Aya Higuchi (op. 9 Nr. 2) és Patrizia Prati (op. 9 Nr. 3) - teljes op. 9 noktürn-összeállítása.',
      'A három eltérő billentés és rubato-felfogás egyetlen pontosan fejezetelt sorozatban engedi összehasonlítani a három éjszakai karakterdarabot.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Nocturnes,_Op._9_(Chopin)',
  },

  'thurzo-zoltan': {
    portrait: undefined,
    birthYear: 1983,
    deathYear: undefined,
    nationalityOrOrigin: 'Magyarország / Románia (Nagyvárad)',
    careerHighlights: [
      '1983-ban Nagyváradon született magyar zongoraművész, a nagyváradi zenei örökség (köztük Thurzó Sándor brácsaművész családja) folytatója.',
      'Többszörös Guinness-rekorder előadóművész, aki nemzetközi szólóestjein és kottával szinkronizált digitális felvételein népszerűsíti a klasszikus zongorarepertoárt.',
      'Erik Satie teljes Három Gymnopédie-ciklusát letisztult billentéssel és valós időben követhető kottaképpel adja elő.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Gymnop%C3%A9dies',
  },

  'reinbert-de-leeuw': {
    portrait: undefined,
    birthYear: 1938,
    deathYear: 2020,
    nationalityOrOrigin: 'Hollandia (Amszterdam)',
    careerHighlights: [
      '1938 és 2020 között élt holland zongoraművész, karmester és zeneszerző, a legendás Schönberg Ensemble alapítója és a 20. századi modern zene fáradhatatlan apostola.',
      'Az 1970-es és 1980-as években készült, radikálisan lassú, meditatív Erik Satie-felvételei (köztük az 1982-es élő Gymnopédies) világszerte újrafelfedezték Satie korai zongoraműveit.',
      'A holland koncertélet egyik legtekintélyesebb alakjaként Liszt, Satie, Messiaen, Gubajdulina és Kurtág műveinek avatott tolmácsolója volt.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Reinbert_de_Leeuw',
  },

  'bruno-canino': {
    portrait: undefined,
    birthYear: 1935,
    deathYear: undefined,
    nationalityOrOrigin: 'Olaszország (Nápoly)',
    careerHighlights: [
      '1935-ben Nápolyban született olasz zongoraművész, csembalista és zeneszerző, a milánói Konzervatórium egykori professzora és a Velencei Biennálé volt zenei igazgatója.',
      'Több évtizedes nemzetközi kamarazenei pályáján Itzhak Perlman, Salvatore Accardo, Viktoria Mullova és Cathy Berberian állandó partnere volt.',
      'A teljes Debussy-zongorarepertoár és a 20. századi olasz modernizmus (Berio, Donatoni) kristálytiszta artikulációjú, nemzetközileg elismert tolmácsolója.',
    ],
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bruno_Canino',
  },
};
