import type {
  BiographyMilestone,
  KeyWorkReference,
  PortraitMedia,
} from '../types/musicology';

export interface ComposerBiographyData {
  readonly portrait?: PortraitMedia;
  readonly birthDateAndPlace: string;
  readonly deathDateAndPlace: string;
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
  readonly birthYear: number;
  readonly deathYear?: number;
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
        period: '1723 - 1750',
        place: 'Lipcse',
        title: 'Tamás-kántorság, passiók és késői kontrapunktikus összegzés',
        detail:
          'Lipcse négy templomának zenei vezetőjeként írta meg kantátaciklusait, a Máté-passiót, a h-moll misét, valamint utolsó éveiben a Musikalisches Opfer és A fúga művészete monumentális ciklusait; 1750-ben szemműtéte szövődményei következtében hunyt el.',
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
      'Ludwig van Beethoven a bécsi klasszika és a romantika közötti átmenet legmeghatározóbb alkotója, aki új dimenziókba emelte a szimfónia, a zongoraszonáta és a vonósnégyes műfaját. Bonnban édesapja, Johann van Beethoven, majd Christian Gottlob Neefe oktatta; itt kötött életre szóló szellemi kapcsolatot Helene von Breuning családjával is. Huszonegy éves korában, 1792-ben költözött Bécsbe, ahol Joseph Haydn irányítása alatt tanult zeneszerzést, és Lichnowsky herceg pártfogása mellett az op. 1-es zongoratriókkal (1795) gyorsan hírnevet szerzett.\n\nAz 1795 és 1798 közötti években jelentkeztek hallásvesztésének első tünetei, amelyek személyes krízise ellenére rendkívüli alkotói kitáguláshoz vezettek. Életművét hagyományosan három nagy korszakra osztják: a korai, Haydn és Mozart örökségéhez kapcsolódó évekre (Pathétique, I. szimfónia, Holdfény-szonáta), a hősi középső korszakra (1802 - 1812), amelyben az Eroica, a Fidelio, az V. és a VII. szimfónia született, valamint az elmélyült kései korszakra (1812 - 1827).\n\nUtolsó évtizedében teljes süketsége közepette olyan előremutató mesterműveket alkotott, mint a Hammerklavier-szonáta, a Diabelli-variációk, a Missa solemnis, a kórusfinálés IX. szimfónia (1824) és a kései vonósnégyesek a Große Fugéval. 1827-ben, 56 éves korában hunyt el Bécsben.',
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
      'Liszt Ferenc a romantika korszakának egyik legsokoldalúbb magyar zeneszerzője, virtuóz zongoraművésze, karmestere és pedagógusa volt, akinek pályája több mint hat évtizeden át ívelt. Doborjánban született, korai bécsi tanulmányait Carl Czerny és Antonio Salieri irányítása alatt végezte, majd az 1830-as és 1840-es évek európai hangversenykörútjain példátlan rajongást, a korabeli „Lisztomániát” váltotta ki. Barátként és önzetlen támogatóként segítette Berlioz, Chopin, Robert és Clara Schumann, valamint Richard Wagner pályáját, és ő honosította meg a zenében az átirat („transzkripció”) és a parafrázis fogalmát.\n\n1848 és 1861 között Weimarban udvari karmesterként (Kapellmeister) visszavonult a turnéélettől, hogy a zeneszerzésnek és az új zene népszerűsítésének szentelje erejét. Ebben az időszakban született a forradalmi egytételes h-moll zongoraszonáta (1852 - 1853) és szimfonikus költeményeinek sora, miközben Wagnerrel együtt az Újnémet Iskola vezéralakjaként a romantikusok esztétikai vitájának középpontjába került.\n\nÉletének utolsó szakaszát Róma, Weimar és Budapest között megosztott „háromfelé ágazó életben” (vie trifurquée) töltötte: több száz növendéket tanított, megteremtette a mesterkurzus műfaját, és 1875-ben megalapította a budapesti Zeneakadémiát. Kései zongoradarabjai merész harmóniai leegyszerűsítésükkel és tonalitást fellazító kísérleteikkel az impresszionizmust és a 20. századi modernizmust előlegezték meg.',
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
      'Johannes Brahms a romantika középső és érett korszakának német zeneszerzője, zongoraművésze és karmestere volt, aki négy szimfóniával, négy versenyművel, a Német requiemmel, gazdag kamarazenei, dal- és népdalfeldolgozás-életművel ötvözte a hagyományos formafegyelmet a kifejező kontrapunkttal és ritmikai elevenséggel. Hamburgban nőtt fel; fiatalkori közép-európai hangversenykörútján Reményi Ede magyar hegedűművész oldalán megismerte Liszt Ferencet Weimarban, valamint Joseph Joachimot, aki 1853-ban Düsseldorfban bemutatta őt Robert és Clara Schumann-nak. Clara Schumann-nal életre szóló művészi és emberi barátság kötötte össze.\n\n1862 - 1863-tól Bécsben telepedett le, ahol a Singakademie és a Gesellschaft der Musikfreunde élén karmesterként is elmélyülten műsorra tűzte a régi zenét (Bach, Händel és a reneszánsz polifónia mestereit). A 19. századi „romantikusok háborújában” az abszolút zene képviselőjeként gyakran konzervatívnak bélyegezték, míg Eduard Hanslick és Hans von Bülow Bach és Beethoven méltó örököseként tisztelte; kölcsönös megbecsülés fűzte Antonín Dvořákhoz és ifj. Johann Strausshoz is.\n\nÉrett bécsi és nyári alkotói éveiben (így 1884 - 1885-ben Mürzzuschlagban a IV. szimfónián dolgozva), majd kései klarinétos kamararemekeiben a formai sűrítés legmagasabb fokát érte el. A 20. században Arnold Schönberg híres elemzése bizonyította be, hogy Brahms „fejlesztő variálás” technikája valójában mélyen előremutató volt, és közvetlenül hatott Regerre, Zemlinskyre és a modern zenei szerkezetépítésre.',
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
};

export const PERFORMER_BIOGRAPHIES: Readonly<
  Record<string, PerformerBiographyData>
> = {
  'reitze-smits': {
    portrait: undefined,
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
    portrait: undefined,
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
};
