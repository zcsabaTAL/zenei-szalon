export interface EditionMilestone {
  readonly yearOrEra: string;
  readonly label: string;
  readonly detail: string;
}

export interface WorkSourceCriticism {
  readonly workId: string;
  readonly headline: string;
  readonly autographAndPrimarySource: string;
  readonly editionMilestones: readonly EditionMilestone[];
  readonly interpretiveCrux: string;
  readonly laymanTakeaway: string;
  readonly citationIds: readonly string[];
}

export const WORK_SOURCE_CRITICISM: Readonly<
  Record<string, WorkSourceCriticism>
> = {
  'bach-bwv582': {
    workId: 'bach-bwv582',
    headline:
      'Elveszett autográf, ohrdrufi testvéri másolat és a pedálcsembaló vs. orgona vita',
    autographAndPrimarySource:
      'Johann Sebastian Bach saját kézirata nem maradt fenn. A legkorábbi és legfontosabb fennmaradt források közé tartozik az Andreas Bach Buch (Lipcse), amelyet Bach bátyja, Johann Christoph Bach másolt le Ohrdrufban a 18. század elején, valamint a Bach-kör későbbi másolatai.',
    editionMilestones: [
      {
        yearOrEra: '1708 - 1712 körül',
        label: 'Weimari keletkezés és az Andreas Bach Buch',
        detail:
          'A mű Bach weimari éveiben alakult ki, André Raison 1688-as témacsíráját továbbépítve; a korai kéziratos másolatok manuálváltási és regisztrációs előírások nélkül rögzítették a hangjegyszöveget.',
      },
      {
        yearOrEra: '1844',
        label: 'Első teljes nyomtatott kiadás: C. F. Peters orgona-összkiadás (I. kötet)',
        detail:
          'Friedrich Conrad Griepenkerl és Ferdinand August Roitzsch lipcsei Peters-kiadása tette a BWV 582-t a nemzetközi orgonarepertoár alapkövévé, generációkra meghatározva a két- és háromsoros kottaképet.',
      },
      {
        yearOrEra: '20. század vége',
        label: 'Neue Bach-Ausgabe (NBA IV/7) kritikai szöveg',
        detail:
          'A modern forráskritikai összkiadás megtisztította a kottát a 19. századi romantikus dinamikai és regisztrációs betoldásoktól, visszaadva a források nyitott előadói terét.',
      },
    ],
    interpretiveCrux:
      'Mivel a legkorábbi másolatok kétsoros (zongora- vagy pedálcsembaló-szerű) és orgonás hagyományt is érintenek, a zenetudomány máig vitatja, hogy a mű eredetileg pedálcsembalóra vagy templomi orgonára készült-e. Bach sem regisztrációt, sem manuálváltást nem rögzített, így az előadónak kell eldöntenie, hogy folyamatos romantikus fokozással vagy barokk teraszos hangszínváltásokkal bontja-e ki a húsz variációt.',
    laymanTakeaway:
      'Ennek a darabnak egyetlen saját kezű Bach-kézirata sem maradt meg, csak a bátyja által másolt kottából ismerjük. Mivel Bach egyáltalán nem írta oda, milyen hangszínen szóljon, minden orgonaművész szabadon döntheti el, hogyan öltözteti fel a húsz variációt.',
    citationIds: ['williams-2003', 'stauffer-2024', 'harnoncourt-1989'],
  },

  'beethoven-sym7': {
    workId: 'beethoven-sym7',
    headline:
      'A krakkói autográf, az 1816-os Steiner-kiadás és a Mälzel-metronóm vitája',
    autographAndPrimarySource:
      'Beethoven 1812-ben lezárt autográf partitúrája ma a krakkói Biblioteka Jagiellońska gyűjteményében őrződik (korábban a berlini Preußische Staatsbibliothek kincse volt, a II. világháború alatt került jelenlegi helyére).',
    editionMilestones: [
      {
        yearOrEra: '1812',
        label: 'Autográf partitúra (Teplitz és Bécs)',
        detail:
          'Beethoven 1812 tavaszára fejezte be a teljes partitúrát, amelyet még az 1813-as bemutató próbái során is finomított.',
      },
      {
        yearOrEra: '1813. dec. 8.',
        label: 'Bécsi jótékonysági ősbemutató',
        detail:
          'A szerző vezényletével tartott premieren a II. tétel (Allegretto) olyan elemi hatást keltett, hogy a közönség kérésére azonnal meg kellett ismételni.',
      },
      {
        yearOrEra: '1816',
        label: 'S. A. Steiner első kiadásai (Bécs)',
        detail:
          'Steiner példátlan módon egyszerre jelentette meg a teljes zenekari partitúrát, a szólamanyagot és több zongorás-kamarazenei átiratot.',
      },
      {
        yearOrEra: '1817',
        label: 'Beethoven Mälzel-féle metronómszámai',
        detail:
          'A zeneszerző az Allgemeine musikalische Zeitung hasábjain közölte hivatalos metronómjelzéseit, amelyek a késő romantikus hagyománynál jóval élénkebb alaptempókat írnak elő.',
      },
    ],
    interpretiveCrux:
      'A VII. szimfónia legélesebb kiadás- és előadástörténeti kérdése Beethoven 1817-es metronómszámainak értelmezése, különösen az I. tétel Vivace, a II. tétel Allegretto (negyed = 76) és a III. tétel Presto triójának tempóviszonya. Emellett több apró autográf dinamikai és kötőív-eltérés is elválasztja a 19. századi szólamokat a modern Bärenreiter- és Breitkopf-urtext kiadásoktól.',
    laymanTakeaway:
      'Beethoven pár évvel a bemutató után az új találmány, a metronóm segítségével pontos sebességszámokat adott meg a műhöz. A karmesterek máig vitatkoznak rajta, hogy szó szerint kövessék-e ezeket a villámgyors számokat, vagy hagyjanak több levegőt a zenekarnak.',
    citationIds: ['rosen-1977', 'harnoncourt-1989', 'repp-1990'],
  },

  'liszt-sonata-bminor': {
    workId: 'liszt-sonata-bminor',
    headline:
      'A Morgan Könyvtár autográfja és a leragasztott hangos befejezés titka',
    autographAndPrimarySource:
      'Liszt 1853. február 2-án Weimarban befejezett, bőséges javításokkal teli autográf kéziratát a New York-i The Morgan Library & Museum őrzi. A kéziraton több beragasztott javítólap (collette) dokumentálja a végső formai döntéseket.',
    editionMilestones: [
      {
        yearOrEra: '1853. febr. 2.',
        label: 'Weimari autográf és a collette-átdolgozás',
        detail:
          'A kézirat utolsó oldalain Liszt beragasztott lapokkal cserélte le az eredetileg tervezett, harsány fortissimo zárást a ma ismert, elhaló H-dúr ppp epilógusra.',
      },
      {
        yearOrEra: '1854',
        label: 'Breitkopf & Härtel első kiadás (Lipcse)',
        detail:
          'A mű Robert Schumann ajánlásával jelent meg nyomtatásban, három évvel Hans von Bülow 1857-es berlini nyilvános ősbemutatója előtt.',
      },
      {
        yearOrEra: '1973 / 1983',
        label: 'Fakszimile és kritikai Új Liszt Kiadás (NLA)',
        detail:
          'A Morgan-autográf fakszimiléje és a budapesti Editio Musica (NLA) kritikai kiadása minden zongorista számára láthatóvá tette Liszt kézírásos agogikai és pedáljelzéseit.',
      },
    ],
    interpretiveCrux:
      'A kézirat vizsgálata bizonyította, hogy Liszt az utolsó pillanatban mondott le a látványos koncerttermi diadalzárásról a bensőséges, háromszoros pianissimóban elenyésző H-dúr akkord és az utolsó mély H-hang javára. Az előadók számára ma is alapvető forráskritikai kérdés, mennyire tartsák meg a kottában szereplő pontos nyugvópontokat és pedálhosszakat a későbbi virtuóz hagyomány túlzó rubatóival szemben.',
    laymanTakeaway:
      'Liszt eredetileg hatalmas, mennydörgő tűzijátékkal akarta befejezni a szonátát, de a kézirat végére utólag papírcsíkokat ragasztott, és teljesen átírta a zárlatot: a hangos diadal helyett egy suttogó, megbékélt elcsendesedés mellett döntött.',
    citationIds: ['walker-1989', 'hamburger-1986', 'merrick-2011'],
  },

  'brahms-sym4': {
    workId: 'brahms-sym4',
    headline:
      'A zürichi autográf, a meiningeni próbákon kihúzott négy akkord és a Bach-basszus',
    autographAndPrimarySource:
      'Brahms 1885 nyarán Mürzzuschlagban befejezett autográf partitúrája az Allgemeine Musikgesellschaft gyűjteményében, a zürichi Zentralbibliothek Zürich könyvtárában található; a mester ebből a példányból vezényelte az 1885. október 25-i meiningeni ősbemutatót is.',
    editionMilestones: [
      {
        yearOrEra: '1885 ősz',
        label: 'Meiningeni próbák: négy nyitóakkord törlése',
        detail:
          'A kéziratban még megjelent egy négyütemes, lassú akkordbevezetés a mű elején, amelyet Brahms a meiningeni próbák alatt végleg kihúzott, hogy a szimfónia azonnal a sóhajszerű e-moll tercláncba ugorjon.',
      },
      {
        yearOrEra: '1886',
        label: 'N. Simrock első nyomtatott kiadás (Berlin)',
        detail:
          'A véglegesített partitúra és a szerző által készített négykezes zongorakivonat Simrocknál jelent meg, utóbbi számos árnyalt artikulációs támpontot őriz.',
      },
      {
        yearOrEra: '1926 / 2011',
        label: 'Régi összkiadás és Neue Brahms-Ausgabe (NBA)',
        detail:
          'A modern kritikai kiadás összevetette a zürichi autográfot, a Simrock-elsőkiadást és a fennmaradt zenekari szólamokat, pontosítva a IV. tétel passacaglia-variációinak tempó- és dinamikai átmeneteit.',
      },
    ],
    interpretiveCrux:
      'A IV. tétel 30 variációja Bach 150. kantátájának („Nach dir, Herr, verlanget mich”, BWV 150) záró chaconne-basszusát veszi alapul, amelyet Brahms egy kromatikus aisz lépéssel feszített meg. A forráskritika központi kérdése, hogy a középső, lassabb variációk (12 - 15. variáció) után mennyire feszesen kell visszatérnie az alaptempónak, hogy az ostinato nagyformai egysége ne essen szét.',
    laymanTakeaway:
      'A kézirat elárulja, hogy Brahms először négy ünnepélyes bevezető akkorddal akarta indítani a szimfóniát, de a próbákon rájött, mennyivel erősebb, ha semmi felvezetés nincs, és a hegedűk egyből belekezdenek a híres, sóhajszerű dallamba.',
    citationIds: ['frisch-2003', 'williams-2003', 'loges-2012'],
  },

  'mahler-sym5': {
    workId: 'mahler-sym5',
    headline:
      'Folyamatos hangszerelési revíziók (1905 - 1911), az 1964-es Ratz-kiadás és az Adagietto-tempóvita',
    autographAndPrimarySource:
      'Mahler az V. szimfónia 1901 - 1902-ben megírt autográfja és az 1904-es kölni ősbemutató után egészen haláláig, 1911-ig visszatért a partitúrához, újabb és újabb kézzel javított karmesteri példányokban (Handexemplar) áttetszőbbé téve a nagyzenekari polifóniát.',
    editionMilestones: [
      {
        yearOrEra: '1904',
        label: 'Kölni ősbemutató és első C. F. Peters kiadás',
        detail:
          'A szimfónia első nyomtatott partitúrája az 1904-es kölni premier idején jelent meg a lipcsei Peters kiadónál, még sűrűbb ütős- és rézfúvós-hangszereléssel.',
      },
      {
        yearOrEra: '1905 - 1911',
        label: 'Mahler utolsó hangszerelési átdolgozásai',
        detail:
          'Mahler 1911-ben, nem sokkal halála előtt arról írt, hogy szinte teljesen újrahangszerelte az V. szimfóniát, miután korábbi tapasztalataiból tanulva megtisztította a polifonikus textúrát.',
      },
      {
        yearOrEra: '1964',
        label: 'Erwin Ratz kritikai összkiadása (IGMG / Peters)',
        detail:
          'A Nemzetközi Gustav Mahler Társaság (IGMG) Erwin Ratz gondozásában megjelentetett kritikai kiadása egyesítette Mahler végső revízióit, majd a 2002-es felülvizsgált kiadás tovább pontosította a részleteket.',
      },
    ],
    interpretiveCrux:
      'A IV. tétel F-dúr Adagietto két markáns előadói hagyomány ütközőpontja. Willem Mengelberg (aki saját partitúrájába Mahler instrukcióit és Alma Mahlernek szóló szerelmi utalásait is bejegyezte) és Bruno Walter 7 - 8 perces, áramló, daloló tempóban vezényelte a tételt, míg a 20. század második felében (részben Luchino Visconti 1971-es Halál Velencében című filmje nyomán) elterjedt a 11 - 14 perces, súlyosan elégiás gyásztempó.',
    laymanTakeaway:
      'Mahler soha nem volt teljesen elégedett az V. szimfónia hangzásával, ezért hét éven át újra és újra átjavította a hangszerelést. A híres Adagietto tételnél pedig a korai karmesterek még könnyed szerelmi vallomásként, majdnem kétszer gyorsabban játszották, mint sok későbbi, lassú gyászzenei felvétel.',
    citationIds: ['zychowicz-2011', 'adorno-1960', 'repp-1990'],
  },

  'bartok-sz106': {
    workId: 'bartok-sz106',
    headline:
      'A bázeli megrendelés kéziratai, az utólagos celesta és a másodpercre pontos kottázás',
    autographAndPrimarySource:
      'Bartók 1936 nyarán Budapesten, Paul Sacher és a Basler Kammerorchester 10. évfordulójára komponálta a művet. A fennmaradt autográf vázlatok és tisztázatok (többek között a bázeli Paul Sacher Stiftung és a Bartók Archívum kutatásai alapján) lépésről lépésre mutatják a hangszerelés kialakulását.',
    editionMilestones: [
      {
        yearOrEra: '1936. szept. 7.',
        label: 'A budapesti autográf befejezése',
        detail:
          'Bartók mindössze bő két hónap alatt készítette el a négy tételt; Kovács Sándor (2013) és Somfai László (1996) forráskutatásai kimutatták, hogy az I. tétel eredetileg celesta nélkül született meg.',
      },
      {
        yearOrEra: '1937. jan. 21.',
        label: 'Bázeli ősbemutató (Paul Sacher)',
        detail:
          'A Basler Kammerorchester Paul Sacher vezényletével adta elő először a művet, pontosan Bartók térszimmetrikus színpadi elrendezése szerint.',
      },
      {
        yearOrEra: '1937',
        label: 'Universal Edition első nyomtatott partitúra (Bécs)',
        detail:
          'Az első kiadás élén szerepel Bartók saját színpadi ülésrend-rajza, valamint a tételek és belső szakaszok másodpercre pontosan megadott időtartama.',
      },
    ],
    interpretiveCrux:
      'A forráskritika két izgalmas területen árnyalja a mű körüli elméleteket. Egyrészt a kézirat bizonyítja, hogy az I. tételbe utólag bekerülő celesta (amelyet Bartók külön megtiltott harangjátékkal helyettesíteni) komoly filológiai ellenérv a merev, előre kiszámított aranymetszés-sémákkal szemben. Másrészt a zenekarok gyakran vitáznak arról, milyen szigorúan kövessék Bartók nyomtatott metronómszámait és másodpercre kiszámolt tételhosszait.',
    laymanTakeaway:
      'Bartók annyira pontosan elképzelte a terem hangzását, hogy a nyomtatott kotta elejére külön színpadrajzot tett a két szembeállított vonóscsoporthoz, és másodpercre pontosan kiírta minden rész hosszát. A kéziratokból az is kiderült, hogy a csillogó celesta csak utólag került az első tételbe.',
    citationIds: ['somfai-1996', 'kovacs-2013', 'kroo-1980', 'lendvai-1955'],
  },

  'puccini-tosca': {
    workId: 'puccini-tosca',
    headline:
      'Az 1900-as Ricordi-partitúra és Puccini mikroszkopikus rubato-jelzései',
    autographAndPrimarySource:
      'Puccini autográf partitúrája és a milánói Casa Ricordi műhelyében készült 1899 - 1900-as próbakönyvek aprólékosan rögzítik a zeneszerző színházi időzítéseit, beleértve a római Angyalvár harangjainak valódi hangmagasságát és Cavaradossi áriájának dinamikai árnyalatait.',
    editionMilestones: [
      {
        yearOrEra: '1899 - 1900',
        label: 'Casa Ricordi első zongorakivonat és partitúra (Milánó)',
        detail:
          'A Ricordi kiadásai szinte ütemenként közlik Puccini tempó- és kifejezésjelzéseit (con grande sentimento, allargando, dolcissimo, con anima), amelyeket a szerző a korai olasz felújításokon tovább pontosított.',
      },
      {
        yearOrEra: '1900. jan. 14.',
        label: 'Római ősbemutató (Teatro Costanzi)',
        detail:
          'Leopoldo Mugnone vezényletével, Hariclea Darclée és Emilio De Marchi főszereplésével hangzott el először a Tosca.',
      },
      {
        yearOrEra: '20. - 21. század',
        label: 'Kritikai Puccini-revíziók (Ricordi)',
        detail:
          'A korszerű kritikai kiadások elkülönítik Puccini eredeti 1900-as jelzéseit a későbbi tenorhagyományban berögzült, kottán kívüli fermátáktól és színpadi szünetektől.',
      },
    ],
    interpretiveCrux:
      'Az „E lucevan le stelle” előadástörténetének legérdekesebb feszültsége a kotta pontossága és a verista tenorhagyomány szabadsága között húzódik. Puccini pontosan előírja, hol maradjon az énekes fojtott, beszédszerű (parlando) hangon a klarinétszóló fölött, és hol engedheti ki teljes hangját („O dolci baci...”, „Muoio disperato!”), míg a hagyomány gyakran a magas hangok túlzott kitartására és látványos zokogásra csábít.',
    laymanTakeaway:
      'Puccini szinte filmrendezőként, ütemről ütemre beleírta a kottába, hol lassuljon le, hol suttogjon és hol törjön ki az énekes. Ha összehasonlítod a híres tenorokat, rögtön hallod, ki mennyire marad hű a kotta finom utasításaihoz, és ki enged több drámai szabadságot magának.',
    citationIds: ['budden-2002'],
  },

  'dubrovay-fellini': {
    workId: 'dubrovay-fellini',
    headline:
      'Élő szerzői kézirat-hagyomány és közvetlen műhelymunka zeneszerző és előadó között',
    autographAndPrimarySource:
      'Kortárs, élő magyar zeneszerző műveként a Hommage à Fellini és a Parafrázis kottahagyománya közvetlenül Dubrovay László szerzői kéziratán és digitális tisztázatán, valamint az előadókkal (különösen Balázs Jánossal) folytatott élő próbatermi egyeztetésen alapul.',
    editionMilestones: [
      {
        yearOrEra: '2000 - 2010-es évek',
        label: 'Kortárs magyar zongoraparafrázis-műhely',
        detail:
          'Dubrovay László a budapesti Zeneakadémia Liszt-hagyományát és a kölni elektronikus-akusztikai felhangkutatást egyesítve alakította ki 21. századi zongorakottázását (a magyar kortárs kiadói, Editio Musica Budapest és szerzői műhelykörnyezetben).',
      },
      {
        yearOrEra: '2015',
        label: 'Solymosi Tari Emőke portréja és pesti hangverseny-recepció',
        detail:
          'A svájci Dissonance folyóiratban megjelent elemzés „hagyományőrző újítóként” rögzítette Dubrovay alkotói profilját; a Hommage à Fellini Balázs Jánosnak szóló ajánlásával gyorsan a kortárs magyar pódiumok kedvelt darabjává vált.',
      },
      {
        yearOrEra: '2021',
        label: 'Magyar Művészeti Akadémia hangverseny-dokumentáció',
        detail:
          'Balázs János budapesti MMA-koncertfelvétele élő hangzó forrásként őrzi a szerző jelenlétében kialakult tempó-, pedál- és felhangarányokat.',
      },
    ],
    interpretiveCrux:
      'A régi korok műveivel ellentétben itt nincs évszázados kiadástörténeti távolság: a forráskritikai kérdés az, hogyan rögzíthetők a hagyományos kottajelölésben a természetes felhangmezők, a pedállal összeúsztatott rezonanciák és a filmes vágásszerű rubato-gesztusok. A szerző és az ajánlott előadó közvetlen párbeszéde ezért itt maga is elsődleges előadástörténeti forrás.',
    laymanTakeaway:
      'Egy élő magyar zeneszerzőnél nincs szükség kétszáz éves kottanyomozásra: Dubrovay László és Balázs János személyesen tudnak egyeztetni minden pedálról, hangszínről és tempóváltásról, így a 2021-es budapesti felvétel szinte első kézből őrzi a szerző szándékát.',
    citationIds: ['solymosi-tari-2015', 'dubrovay-mma-wiki'],
  },

  'vivaldi-four-seasons': {
    workId: 'vivaldi-four-seasons',
    headline:
      'Az 1725-ös amszterdami Le Cène-elsőkiadás és a kottába illesztett szonettek',
    autographAndPrimarySource:
      'A négy évszak első és meghatározó nyomtatott forrása az 1725-ben Amszterdamban, Michel-Charles Le Cène kiadásában megjelent Il cimento dell’armonia e dell’inventione (op. 8) szólamanyaga, amelyben a négy versenymű élén nyomtatott olasz szonettek betűjelekkel mutatnak a kotta pontos ütemeire. Emellett a manchesteri Henry Watson Music Library korai olasz kéziratos szólamokat is őriz.',
    editionMilestones: [
      {
        yearOrEra: '1725',
        label: 'Michel-Charles Le Cène első kiadása (Amszterdam)',
        detail:
          'Az op. 8-as gyűjtemény első négy hegedűversenye A - E és további betűjelekkel kötötte össze a szonettek sorait (madárdal, ugató kutya, nyári vihar, fagyos fogvacogás) a pontos zenekari ütemekkel.',
      },
      {
        yearOrEra: '1720-as évek',
        label: 'Manchesteri szólamkéziratok',
        detail:
          'A Pietro Ottoboni bíboros gyűjteményéből fennmaradt korai olasz kéziratos szólamok finom ritmikai és díszítési eltéréseket mutatnak az amszterdami nyomathoz képest.',
      },
      {
        yearOrEra: '1950-es évektől',
        label: 'Kritikai kiadások és historikus reneszánsz',
        detail:
          'A 20. század második felében a Ricordi és a Bärenreiter kiadásai, valamint a korabeli hangszeres együttesek visszaállították a szonett-feliratok színházi szerepét és a gazdag basso continuo kíséretet.',
      },
    ],
    interpretiveCrux:
      'Az amszterdami nyomatban a basso continuo szólam csupán számozott basszust ad, így az előadóra bízza, hogy csembaló, teorb, barokk lant vagy orgona színezze-e az évszakokat (például a Tavasz II. tételében a „kecskepásztor alvását” és az „ugató kutyát”). A szonett-betűjelek pontos követése ugyanakkor eldönti, hogy egy-egy vonóstechnikai effektus pusztán szép dallam vagy éles, retorikus természeti hangfestés legyen-e.',
    laymanTakeaway:
      'Vivaldi 1725-ös első kiadásában nem csak hangjegyek voltak: a kotta fölé betűjelekkel pontosan beírták a hozzá tartozó versek sorait, így a zenészek már 300 éve ütemre pontosan tudták, mikor ugat a kutya, mikor dörög az ég és mikor vacog a fog a télben.',
    citationIds: ['talbot-2000', 'harnoncourt-1989'],
  },

  'haydn-sym94': {
    workId: 'haydn-sym94',
    headline:
      'A berlini autográf, az utólag beírt üstdobütés és a 20. századi kottakritikai tisztítás',
    autographAndPrimarySource:
      'Haydn 1791-ben, első londoni tartózkodása idején, Johann Peter Salomon hangversenysorozatára írt autográf partitúrája ma a berlini Staatsbibliothek zu Berlin gyűjteményében őrződik.',
    editionMilestones: [
      {
        yearOrEra: '1791',
        label: 'Londoni autográf (Staatsbibliothek zu Berlin)',
        detail:
          'A kézirat tanúsága szerint a II. tétel (Andante) híres fortissimo akkordja és üstdobütése nem az első vázlat része volt, hanem Haydn tudatos, utólagos betoldásával került a téma halk ismétlésének végére.',
      },
      {
        yearOrEra: '1792. márc. 23.',
        label: 'Londoni ősbemutató (Hanover Square Rooms)',
        detail:
          'A Salomon-koncerteken bemutatott szimfónia azonnali közönségsikert aratott, és hamarosan kalózkiadások és pontatlan 19. századi zenekari szólamok sokaságában terjedt el Európában.',
      },
      {
        yearOrEra: '1950-es - 1960-as évek',
        label: 'H. C. Robbins Landon és a Joseph Haydn-Werke kritikai kiadása',
        detail:
          'Helmut Schulz előmunkálatai után Robbins Landon (Philharmonia / Universal Edition) és a kölni Haydn Intézet összkiadása megtisztította a partitúrát a 19. századi kiadói húzásoktól és hibás dinamikáktól.',
      },
    ],
    interpretiveCrux:
      'A 19. századi kereskedelmi kiadások számos apró artikulációs és dinamikai jelet elsimítottak Haydn londoni szimfóniáiban, sőt Eugen Jochum arra is felhívta a figyelmet (Anthony Hodgson, 2020), hogy a régi kottákból hiányzott a IV. finálé híres üstdobszólójának drámai dinamikai kibontása. A hiteles források visszaállítása tette újra hallhatóvá Haydn csintalan, éles kontrasztú humorát a kedélyes „Papa Haydn” mítosza mögött.',
    laymanTakeaway:
      'A berlini kézirat elárulja, hogy Haydn a híres „felébresztő” üstdobcsapást csak utólag írta bele a második tételbe, hogy megtréfálja a londoni közönséget. A 19. századi pontatlan kiadások viszont sok finom tréfáját elmosták, amelyeket csak a 20. századi kutatók állítottak helyre.',
    citationIds: ['landon-1976', 'hodgson-2020', 'rosen-1977', 'proksch-2009'],
  },

  'bach-bwv248': {
    workId: 'bach-bwv248',
    headline:
      'Az 1734-es berlini autográf, a nyomtatott szövegkönyv és a paródiaeljárás műhelytitkai',
    autographAndPrimarySource:
      'Bach 1734 végén Lipcsében lejegyzett, mind a hat kantátát magában foglaló autográf partitúrája és az eredeti előadói szólamanyag jelentős része a berlini Staatsbibliothek zu Berlin kincse. Mellé társul az 1734-es lipcsei ünnepi nyomtatott szövegkönyv, amely pontosan rögzíti a hat ünnepnap liturgiáját.',
    editionMilestones: [
      {
        yearOrEra: '1733 - 1734',
        label: 'Világi előképek: a BWV 213, 214 és 215 kantáták',
        detail:
          'A szász választófejedelmi család számára írt alkalmi dramma per musica kantátákból (köztük a „Tönet, ihr Pauken! Erschallet, Trompeten!”, BWV 214 nyitókórusából) születtek a Karácsonyi oratórium legfényesebb tételei.',
      },
      {
        yearOrEra: '1734. dec. 25.',
        label: 'Lipcsei ősbemutató (Miklós- és Tamás-templom)',
        detail:
          'Az I. kantáta („Jauchzet, frohlocket!”) karácsony első napján hangzott el; a kéziraton látható, hogyan igazította Bach a zenei deklamációt az új, ünnepi egyházi szöveghez.',
      },
      {
        yearOrEra: '1856 / 1960',
        label: 'Bach-Gesellschaft (BG 5/2) és Neue Bach-Ausgabe (NBA II/6)',
        detail:
          'A 19. századi első teljes kiadás után a 20. századi kritikai összkiadás (Walter Blankenburg és Alfred Dürr) a fennmaradt eredeti szólamok alapján pontosította az artikulációt és a barokk trombiták szerepét.',
      },
    ],
    interpretiveCrux:
      'A romantika korában gyakran gyanakodva tekintettek Bach paródiaeljárására (saját világi tételeinek egyházi újrahasznosítására). A modern forráskritika (Christoph Wolff, 2000) azonban az autográf javításaiból bizonyította, hogy Bach nem puszta másolást végzett: előre tervezte a tartós egyházi utóéletet, és minden szólamot gondosan újraszabott a lipcsei ünnepi liturgiához.',
    laymanTakeaway:
      'A berlini kézirat megmutatja, hogyan mentette át Bach a korábbi királyi születésnapi művei legszebb dallamait a karácsonyi templomi ünnepre: a „Jauchzet, frohlocket!” ragyogó üstdob- és trombitanyitánya eredetileg a szász királyné köszöntésére született, majd Bach új szöveggel örökéletű karácsonyi himnusszá alakította.',
    citationIds: ['wolff-2000', 'harnoncourt-1989'],
  },

  'corelli-op6-8': {
    workId: 'corelli-op6-8',
    headline:
      'Az 1714-es posztumusz amszterdami Roger-kiadás és a „Fatto per la notte di Natale” felirat',
    autographAndPrimarySource:
      'Corelli concerto grossóinak egyetlen saját kezű autográfja sem maradt fenn; az elsődleges, hiteles forrás az 1714-ben, egy évvel a zeneszerző halála után Amszterdamban, Estienne Roger nyomdájában megjelent op. 6-os sorozat (Concerti grossi), amelyet Corelli még életében maga készített elő sajtó alá.',
    editionMilestones: [
      {
        yearOrEra: '1690-es évek',
        label: 'Római palotakoncertek (Ottoboni bíboros udvara)',
        detail:
          'A g-moll „Karácsonyi concerto” (op. 6 Nr. 8) már jóval nyomtatása előtt, Corelli római hangversenyein csiszolódott tökéletesre, többszöri előadói finomítással.',
      },
      {
        yearOrEra: '1714',
        label: 'Estienne Roger első kiadása (Amszterdam)',
        detail:
          'A 8. concerto címoldalán itt jelent meg a híres „Fatto per la notte di Natale” (Karácsony éjszakájára készült) felirat, valamint a záró 12/8-os Pastorale „ad libitum” (tetszés szerinti) jelzése.',
      },
      {
        yearOrEra: '1715 - 1725 körül',
        label: 'Londoni Walsh & Hare utánnyomások és furulyaátirat',
        detail:
          'A londoni kiadók azonnal átvették a sorozatot, sőt 1725 körül furulyákra átírt kötetet is megjelentettek, amely Angliában az otthoni kamarazenélés alapkövévé tette a művet.',
      },
    ],
    interpretiveCrux:
      'Az 1714-es első kiadás tisztán vonós apparátust (két hegedű és cselló concertino, vonós ripieno, basso continuo) ír elő, fafúvósok vagy hárfa nélkül, a Pastorale mellé pedig „ad libitum” megjegyzést tesz, jelezve, hogy karácsonyon kívül a mű a záró pásztorzene nélkül is előadható. A historikus kutatás (Bertil van Boer, 2017) élesen elválasztja Corelli eredeti vonós áttetszőségét a 19. - 20. századi fúvósokkal kibővített átiratoktól.',
    laymanTakeaway:
      'Corelli évtizedeken át csiszolta ezt a darabot római koncertjein, de a nyomtatott kottát már csak halála után egy évvel, 1714-ben adták ki. A kottában érdekes módon a híres karácsonyi zárótétel mellé azt írta: „tetszés szerint elhagyható”, ha nem karácsonykor játsszák a darabot.',
    citationIds: ['allsop-1999', 'van-boer-2017', 'smith-2016'],
  },

  'stravinsky-sacre': {
    workId: 'stravinsky-sacre',
    headline:
      'A bázeli vázlatkönyv, az 1921-es első partitúra és a Danse sacrale újraütemezései',
    autographAndPrimarySource:
      'A Tavaszi áldozat keletkezésének legfontosabb dokumentuma Stravinsky 1911 - 1913-as autográf vázlatkönyve (ma a bázeli Paul Sacher Stiftung tulajdona), amely nyomon követi a litván-orosz népdalmagoktól a monumentális nagyzenekari tisztázatig vezető utat.',
    editionMilestones: [
      {
        yearOrEra: '1913. máj. 29.',
        label: 'Párizsi ősbemutató (Théâtre des Champs-Élysées)',
        detail:
          'Pierre Monteux vezényelte a zenekart, Vaszlav Nizsinszkij koreográfiájával; a négykezes zongorakivonat már 1913-ban megjelent a kiadónál (Édition Russe de Musique).',
      },
      {
        yearOrEra: '1921',
        label: 'Első nyomtatott nagyzenekari partitúra',
        detail:
          'Az I. világháború miatti késedelem után 1921-ben jelent meg a teljes partitúra, számos javítással a párizsi és 1914-es koncertelőadások tapasztalatai nyomán.',
      },
      {
        yearOrEra: '1943 és 1947',
        label: 'Szerzői revíziók és a Danse sacrale újraütemezése',
        detail:
          'Stravinsky 1943-ban külön átdolgozta, majd 1947-ben (Boosey & Hawkes) az egész partitúrával együtt revideálta a záró Áldozati tánc (Danse sacrale) ütemezését, hogy a karmesterek számára átláthatóbb legyen az állandóan változó metrum.',
      },
    ],
    interpretiveCrux:
      'A Tavaszi áldozat az egyik legbonyolultabb kiadástörténetű 20. századi partitúra: az 1913-as kézirat, az 1921-es első nyomat, az 1929-es zsebpartitúra és az 1947-es (majd 1967-es) Boosey & Hawkes revízió között tucatnyi ütemezési, hangszerelési és dinamikai eltérés akad. A karmesterek ezért máig tudatos forráskritikai döntést hoznak arról, melyik revíziót és mennyire feszes, szikár ritmikát választanak.',
    laymanTakeaway:
      'A Tavaszi áldozat ritmusai olyan őrülten bonyolultak voltak, hogy Stravinsky harminc évvel a botrányos bemutató után még egyszer átírta a finálé ütemvonalait, csak hogy a karmesterek és a zenekarok könnyebben együtt tudjanak maradni benne.',
    citationIds: ['taruskin-1996', 'hill-2000'],
  },

  'mussorgsky-pictures': {
    workId: 'mussorgsky-pictures',
    headline:
      'Az 1874-es szentpétervári zongora-autográf, Lamm 1931-es urtextje és Ravel 1922-es partitúrája',
    autographAndPrimarySource:
      'Muszorgszkij 1874 júniusában, alig három hét alatt lejegyzett zongora-autográfja a szentpétervári Orosz Nemzeti Könyvtárban (National Library of Russia) maradt fenn, tele a szerző eredeti, nyers harmóniai ütközéseivel és aszimmetrikus hangsúlyaival.',
    editionMilestones: [
      {
        yearOrEra: '1874',
        label: 'Zongora-autográf (Szentpétervár)',
        detail:
          'Muszorgszkij Viktor Hartmann emlékkiállításának hatására írta meg a tíz képet és a Promenádokat; a mű életében nem jelent meg nyomtatásban.',
      },
      {
        yearOrEra: '1886',
        label: 'Rimszkij-Korszakov posztumusz első kiadása (Bessel)',
        detail:
          'Barátja és szerkesztője jó szándékkal, de alaposan „kisimította” Muszorgszkij szokatlan harmóniáit, ritmusait és záróakkordjait; évtizedekig ezt a kiadást ismerte a világ.',
      },
      {
        yearOrEra: '1922',
        label: 'Maurice Ravel zenekari hangszerelése',
        detail:
          'Szergej Kuszevickij párizsi felkérésére Ravel (még a Rimszkij-Korszakov-kiadásból dolgozva) megalkotta a világhírű, szaxofonos-tubás-harangos nagyzenekari partitúrát.',
      },
      {
        yearOrEra: '1931',
        label: 'Pavel Lamm kritikai urtext kiadása',
        detail:
          'A szovjet zenetudós Pavel Lamm 1931-ben adta ki először hitelesen az 1874-es autográf nyers, cenzúrázatlan szövegét.',
      },
    ],
    interpretiveCrux:
      'Különleges forráskritikai csavar, hogy Maurice Ravel 1922-ben még Rimszkij-Korszakov 1886-os kiadását vette alapul (mert Lamm urtextje csak kilenc évvel később jelent meg). Így a mai koncerttermekben a zongoristák jellemzően Muszorgszkij 1874-es urtextjét játsszák, míg a zenekarok Ravel remekművén keresztül több ponton (például a Promenádok egyes harmóniáiban és az V. Promenád elhagyásában) az 1886-os szöveghagyományt szólaltatják meg.',
    laymanTakeaway:
      'Muszorgszkij életében ki sem adták ezt a zongoraművet: halála után barátja, Rimszkij-Korszakov kicsit „megfésülte” a furcsa akkordokat. Ravel még ebből a kisimított kottából készítette el 1922-ben a világhírű nagyzenekari változatot, évekkel azelőtt, hogy 1931-ben előkerült volna a nyers eredeti.',
    citationIds: ['russ-1992', 'mcadams-2022'],
  },

  'bach-bwv988': {
    workId: 'bach-bwv988',
    headline:
      'Az 1741-es nürnbergi első nyomat és az 1974-ben Strasbourgban felfedezett szerzői kézipéldány',
    autographAndPrimarySource:
      'A Goldberg-variációk kéziratos tisztázata nem maradt fenn, hanem az 1741-ben Nürnbergben, Balthasar Schmid által rézmetszetben kiadott első nyomat (Clavier-Übung IV) az elsődleges forrás. Ennek szenzációs kiegészítője Bach saját, kézzel jegyzetelt kézipéldánya (Handexemplar), amely 1974-ben került elő Strasbourgban, és ma a párizsi Bibliothèque nationale de France (BnF) kincse.',
    editionMilestones: [
      {
        yearOrEra: '1741',
        label: 'Balthasar Schmid első nyomtatott kiadása (Nürnberg)',
        detail:
          '„Clavier-Übung, bestehend in einer ARIA mit verschiedenen Veraenderungen”: kétmanuálos csembalóra szánt, hibátlanul metszett barokk díszkiadás.',
      },
      {
        yearOrEra: '1974',
        label: 'A strasbourgi Handexemplar felfedezése (ma BnF, Párizs)',
        detail:
          'Olivier Alain zenetudós azonosította Bach saját példányát, amelyben a szerző kézzel pótolta a díszítéseket, a 7. variáció fölé beírta az „al tempo di Giga” tempójelzést, a hátsó borító belső oldalára pedig lejegyezte a Goldberg-basszus nyolc hangjára írt 14 kánont (BWV 1087).',
      },
      {
        yearOrEra: '1977',
        label: 'Neue Bach-Ausgabe (NBA V/2, Christoph Wolff)',
        detail:
          'Az új kritikai kiadás már beépítette a strasbourgi Handexemplar minden saját kezű javítását és artikulációs jelzését, megújítva a modern előadói gyakorlatot.',
      },
    ],
    interpretiveCrux:
      'A Handexemplar 1974-es előkerülése közvetlenül megváltoztatta, hogyan halljuk ma a művet: a 7. variáció „al tempo di Giga” felirata például élénkebb, táncosabb karaktert igazolt, a kézzel beírt apró trilla- és előkejelek pedig a francia barokk díszítőművészet élő gyakorlatát bizonyították. Ugyancsak élő előadói döntés az ismétlések sorsa: minden ismétléssel közel 75 - 80 perces, ismétlések nélkül (mint Glenn Gould 1955-ös lemezén) alig 38 perces a ciklus.',
    laymanTakeaway:
      'Több mint kétszáz évvel Bach halála után, 1974-ben Strasbourgban előkerült a zeneszerző saját, kézzel telejegyzetelt példánya! Ebből derült ki több apró díszítés, a 7. variáció táncos tempója, sőt a hátsó borító belső oldalán még 14 addig ismeretlen, rejtett Bach-kánonra is rábukkantak.',
    citationIds: ['williams-2001', 'wolff-2000', 'harnoncourt-1989'],
  },

  'vaughan-williams-lark': {
    workId: 'vaughan-williams-lark',
    headline:
      'Az 1914-es hegedű-zongora eredetitől az 1920-as revízióig és az 1925-ös Oxford-partitúráig',
    autographAndPrimarySource:
      'Ralph Vaughan Williams az I. világháború kitörésének nyarán, 1914-ben komponálta a mű első változatát hegedűre és zongorára George Meredith verse nyomán, majd a háborús szolgálat után, 1920-ban Marie Hall hegedűművésszel közösen dolgozta át és hangszerelte meg kamarazenekarra.',
    editionMilestones: [
      {
        yearOrEra: '1914',
        label: 'Eredeti hegedű-zongora fogalmazvány',
        detail:
          'A szerző az angol vidéken vázolta fel a románcot, ám a háborús katonai szolgálat miatt hat évre fiókba került a kézirat.',
      },
      {
        yearOrEra: '1920. dec. 15.',
        label: 'Revideált hegedű-zongora bemutató (Marie Hall)',
        detail:
          'A háború utáni átdolgozás során Vaughan Williams Marie Hall tanácsai alapján csiszolta a szólista ütemvonal nélküli kadenciáit, és 1920 decemberében Shirehamptonban mutatták be a darabot.',
      },
      {
        yearOrEra: '1921. jún. 14. / 1925',
        label: 'Zenekari ősbemutató (London) és Oxford University Press kiadás',
        detail:
          'A zenekari változatot Adrian Boult vezényelte 1921-ben a Queen’s Hallban, a végleges partitúra pedig 1925-ben jelent meg az Oxford University Press gondozásában, élén Meredith versének 12 sorával.',
      },
    ],
    interpretiveCrux:
      'A kotta legnagyobb előadástörténeti különlegessége a szólista három nagy, ütemvonal nélküli (senza misura) kadenciája, amelyek a pacsirta szabad szárnyalását idézik. A hegedűsnek és a karmesternek itt a leírt hangértékek mögött természetes, lélegző agogikát kell találnia úgy, hogy a záró magas hang szinte észrevétlenül olvadjon bele a csendbe.',
    laymanTakeaway:
      'A felröppenő pacsirta eredetileg hegedűre és zongorára született az I. világháború kitörésekor, de hat évig fiókban maradt. A háború után Vaughan Williams Marie Hall hegedűművésszel együtt csiszolta át a szabadon szárnyaló szólókat, mielőtt a ma ismert zenekari változat megszületett.',
    citationIds: ['kennedy-1964'],
  },

  'mozart-ave-verum': {
    workId: 'mozart-ave-verum',
    headline:
      'Az 1791. június 17-i badeni tisztázat: 46 hibátlan ütem fél évvel Mozart halála előtt',
    autographAndPrimarySource:
      'Mozart 1791. június 17-én Baden bei Wienben, Anton Stoll badeni kórusvezető számára lejegyzett, szinte javításmentes autográf tisztázata ma a bécsi Österreichische Nationalbibliothek (Osztrák Nemzeti Könyvtár) kincstárában őrződik.',
    editionMilestones: [
      {
        yearOrEra: '1791. jún. 17.',
        label: 'Badeni autográf tisztázat (ÖNB, Bécs)',
        detail:
          'Mindössze két levélre leírt 46 ütem: a kéziraton Mozart a nyitó Adagio fölé odaírta a kulcsfontosságú „sotto voce” (fojtott, suttogó hangon) utasítást.',
      },
      {
        yearOrEra: '1808',
        label: 'Első nyomtatott kiadás (Offenbach, Johann André)',
        detail:
          'Mozart özvegyétől, Constanzétól vásárolt hagyaték alapján Johann André jelentette meg nyomtatásban a motettát, megalapozva 19. századi európai népszerűségét.',
      },
      {
        yearOrEra: '1963',
        label: 'Neue Mozart-Ausgabe (NMA I/3)',
        detail:
          'A kritikai kiadás visszahozta a badeni autográf eredeti dinamikai finomságait, elválasztva azokat a 19. századi (többek között Liszt és Csajkovszkij által is tisztelt) romantikus kórusátdolgozásoktól.',
      },
    ],
    interpretiveCrux:
      'Bár a 46 ütemes autográf kristálytiszta, előadástörténetileg két eltérő megközelítés él egymás mellett: a kis badeni templomi együtteshez közel álló, áttetsző, vibrátómentes kamarakórus (ahol a „sotto voce” valóban bensőséges suttogás) és a nagy katedrálisokba szánt, szélesebb tempójú, dúsabb hangzású szimfonikus kóruselőadás.',
    laymanTakeaway:
      'Ez az alig háromperces, 46 ütemes kórusmű hat hónappal Mozart halála előtt, szinte egyetlen javítás nélkül került papírra Badenben. A bécsi könyvtárban őrzött kézirat elején egyetlen apró, de sorsdöntő kérés áll Mozarttól: „sotto voce”, vagyis suttogó, visszafogott hangon énekeljék.',
    citationIds: ['einstein-1945', 'rosen-1977'],
  },

  'richter-recomposed': {
    workId: 'richter-recomposed',
    headline:
      'A 2012-es Deutsche Grammophon-kiadás: Vivaldi anyagának negyede posztminimalista szűrőn át',
    autographAndPrimarySource:
      'Max Richter 2012-es újrakomponált ciklusának elsődleges forrása a szerző által a 2012-es berlini Deutsche Grammophon-felvételhez és bemutatóhoz véglegesített partitúra, amelyet a londoni Chester Music (Wise Music Group) gondoz.',
    editionMilestones: [
      {
        yearOrEra: '2012',
        label: 'Deutsche Grammophon bemutatófelvétel és első partitúra',
        detail:
          'Daniel Hope, André de Ridder és a Konzerthaus Kammerorchester Berlin felvétele rögzítette a ciklus első hivatalos alakját: Richter saját nyilatkozata szerint Vivaldi eredeti hanganyagának nagyjából egynegyedét tartotta meg, a többit elhagyta vagy hurkokba és fáziseltolódásokba rendezte.',
      },
      {
        yearOrEra: '2014',
        label: 'Bővített kiadás („Shadows” elektronikus közjátékokkal)',
        detail:
          'A második DG-kiadás a koncertciklust finom analóg elektronikus árnyék-közjátékokkal (Shadows) egészítette ki, megvilágítva a mű stúdió- és élő hangzásrétegeit.',
      },
      {
        yearOrEra: '2022',
        label: '„The New Four Seasons” korabeli hangszeres átdolgozás',
        detail:
          'A tízéves jubileumra Richter bélhúros barokk együttesre és korai 1970-es évekbeli Moog szintetizátorra is elkészítette a ciklus új hangzó változatát, bizonyítva a partitúra nyitott, történeti-elektronikus átjárhatóságát.',
      },
    ],
    interpretiveCrux:
      'A Recomposed esetében a forráskritika nem egy régi szöveg helyreállításáról, hanem intertextuális összevetésről szól: pontosan követhető, mely ütemekben marad meg Vivaldi 1725-ös op. 8-as hanganyaga (például a Tavasz I. tételének vagy a Nyár III. tételének motivikus töredékei), és hol veszi át a főszerepet a posztminimalista aszimmetrikus metrum (7/8-os hurkok) és az elektronikus szintetizátor-orgonapont.',
    laymanTakeaway:
      'Max Richter nem egyszerűen átírta vagy modernizálta Vivaldit: saját elmondása szerint kidobta az eredeti hangjegyek háromnegyedét, a megmaradt legszebb töredékeket pedig 21. századi ismétlődő ritmushurkokból és finom szintetizátor-hangszínekből építette újjá.',
    citationIds: ['fink-2005', 'talbot-2000'],
  },

  'leontovych-carol': {
    workId: 'leontovych-carol',
    headline:
      'Öt szerzői változat (1901 - 1919), az 1922-es Carnegie Hall-turné és Wilhousky 1936-os szövege',
    autographAndPrimarySource:
      'Mikola Leontovics közel két évtizeden át, 1901 és 1919 között öt egymást követő kéziratos változatban finomította az ukrán újévi népdalra (scsedrivka) épülő Scsedrik négyszólamú a cappella kórusszövetét.',
    editionMilestones: [
      {
        yearOrEra: '1901 - 1919',
        label: 'Leontovics öt kéziratos revíziója',
        detail:
          'A szerző folyamatosan sűrítette az ellenszólamokat és a dinamikai ívet; a negyedik, érett változatot 1916. december 29-én mutatta be a Kijevi Egyetem kórusa Olekszandr Kosic vezényletével.',
      },
      {
        yearOrEra: '1922. okt. 5.',
        label: 'Amerikai bemutató a New York-i Carnegie Hallban',
        detail:
          'Az Ukrán Köztársasági Kórus (Olekszandr Kosic vezetésével) európai és amerikai turnéja tette világhírűvé az eredeti ukrán a cappella művet.',
      },
      {
        yearOrEra: '1936',
        label: 'Peter J. Wilhousky angol szövege: Carol of the Bells',
        detail:
          'Az ukrán származású amerikai karnagy és hangszerelő (Carl Fischer kiadó, New York) új, karácsonyi harangokról szóló angol szöveget írt a dallamhoz, elindítva a mű globális karácsonyi karrierjét.',
      },
    ],
    interpretiveCrux:
      'A mű két teljesen eltérő szöveg- és előadáshagyományt hordoz: az eredeti ukrán Scsedrik egy kereszténység előtti téli napfordulós, újévi bőségkívánó dal a tavaszt jósló fecskéről, amelyet a cappella kórusra írt a szerző. Wilhousky 1936-os angol szövege („Hark! how the bells”) ezt karácsonyi harangjátékká értelmezte át, megnyitva az utat a nagyzenekari és modern pop-a cappella feldolgozások előtt.',
    laymanTakeaway:
      'Leontovics majdnem húsz éven át, öt különböző változatban csiszolgatta ezt az alig kétperces ukrán újévi dalt. Amerikában 1922-ben lett óriási siker, majd 1936-ban kapott új, karácsonyi harangokról szóló angol szöveget, így lett belőle a világhírű Carol of the Bells.',
    citationIds: ['studwell-1995'],
  },

  'kodaly-galanta': {
    workId: 'kodaly-galanta',
    headline:
      'Az 1800 körüli bécsi verbunkos-füzetek, az 1933-as budapesti premier és a Universal Edition kotta',
    autographAndPrimarySource:
      'Kodály Zoltán partitúrájának nemcsak saját 1933-as autográfja az elsődleges forrása, hanem az előszóban maga által is megnevezett, 1800 körül Bécsben megjelent nyomtatott füzetek („válogatott magyar táncok több galántai cigánytól”), amelyek eredeti 18. - 19. századi galántai verbunkos dallamokat őriztek meg.',
    editionMilestones: [
      {
        yearOrEra: '1800 körül',
        label: 'Bécsi verbunkos-nyomtatványok',
        detail:
          'A régi bécsi kiadványok őrizték meg a galántai zenészek (köztük a híres Mihók-banda hagyományához kapcsolódó) eredeti verbunkos-témáit, amelyeket Kodály a partitúra élén forrásként is megjelölt.',
      },
      {
        yearOrEra: '1933. okt. 23.',
        label: 'Budapesti ősbemutató (Filharmóniai Társaság, 80. évforduló)',
        detail:
          'A Budapesti Filharmóniai Társaság Zenekara Dohnányi Ernő vezényletével mutatta be a művet a társaság nyolcvanéves jubileumi hangversenyén.',
      },
      {
        yearOrEra: '1934',
        label: 'Universal Edition első nyomtatott partitúra (Bécs)',
        detail:
          'Az 1934-es bécsi első kiadás Kodály saját történeti előszavával, pontos rubato- és klarinétszóló-utasításaival tette nemzetközi alaprepertoárrá a művet.',
      },
    ],
    interpretiveCrux:
      'A Galántai táncok forrás- és előadáskritikai kulcsa a verbunkos-stílus magyar nyelvű deklamációja: a nyitó és visszatérő lassú klarinétkadenciák (a magyar tárogató hangszínét idézve) és a gyors friss táncok éles pontozott ritmikája nem olvasható le mechanikusan a kottából. A magyar karmesteri hagyomány (Dohnányi, Ferencsik, Solti, Fischer Iván) agogikai szabadsága látványosan különbözik a szigorúbb nyugati olvasatoktól.',
    laymanTakeaway:
      'Kodály gyerekként hét évig élt Galántán, majd évtizedekkel később rábukkant néhány 1800 körül Bécsben nyomtatott kottafüzetre, amelyek pont a régi galántai muzsikusok dallamait őrizték meg. Ezekből szőtte össze 1933-ban a magyar zenekari irodalom egyik legforróbb hangulatú remekművét.',
    citationIds: ['eosze-1977'],
  },

  'kodaly-hary-janos': {
    workId: 'kodaly-hary-janos',
    headline:
      'Az 1926-os budapesti daljáték és az 1927-es Universal Edition koncertszvit',
    autographAndPrimarySource:
      'A szvit alapja Kodály Zoltán 1926-os Háry János című daljátéka (Paulini Béla és Harsányi Zsolt szövegkönyvére, Garay János elbeszélő költeménye nyomán), amelynek legsikeresebb zenekari és hangszeres részleteiből a zeneszerző még 1926 - 1927-ben önálló hattételes hangversenyszvitet állított össze.',
    editionMilestones: [
      {
        yearOrEra: '1926. okt. 16.',
        label: 'A daljáték ősbemutatója (Magyar Királyi Operaház)',
        detail:
          'A budapesti operaházi premieren debütált a népdalokra és verbunkosra épülő színpadi mű, élén a zenekari tüsszentéssel és a magyar koncertcimbalommal.',
      },
      {
        yearOrEra: '1927. márc. 24.',
        label: 'A hattételes zenekari szvit bemutatója (Barcelona)',
        detail:
          'Fleischer Antal vezényletével Barcelonában, majd hamarosan New Yorkban (Willem Mengelberg) és Budapesten is óriási nemzetközi sikert aratott a szvit.',
      },
      {
        yearOrEra: '1927',
        label: 'Universal Edition első partitúrakiadás (op. 15, Bécs)',
        detail:
          'A nyomtatott szvitpartitúra véglegesítette a 6 tételes sorrendet, és hivatalosan beemelte a Schunda-féle magyar koncertcimbalmot és az altszaxofont a világ nagyzenekari kottairodalmába.',
      },
    ],
    interpretiveCrux:
      'A színpadi daljáték és az 1927-es koncertszvit összevetése jól mutatja Kodály dramaturgiai sűrítését: a szvitben a népi énekhangok helyét színes szólóhangszerek (brácsa, klarinét, kürt, altszaxofon, cseleszta és mindenekelőtt a koncertcimbalom) veszik át. Külföldi előadásokon gyakori gyakorlati kérdés a cimbalom hiteles, verővel játszott hangszíne, amelyet a partitúra szelleme szerint nem szabad egyszerűen zongorával helyettesíteni.',
    laymanTakeaway:
      'A Háry János eredetileg egy egész estés, énekes-prózai színpadi daljáték volt a budapesti Operaházban. Kodály egy évvel később kiválogatta belőle a hat leglátványosabb zenekari jelenetet, és ezzel meghódította a világ hangversenytermeit, világhírűvé téve a magyar koncertcimbalmot is.',
    citationIds: ['eosze-1977'],
  },

  'tchaikovsky-nutcracker': {
    workId: 'tchaikovsky-nutcracker',
    headline:
      'A balettet megelőző 1892. márciusi szvitpremier és a titokban rendelt párizsi cseleszta',
    autographAndPrimarySource:
      'Csajkovszkij A diótörő (op. 71) teljes balettjének és a nyolctételes koncertszvitnek (op. 71a) az autográf forrásait az oroszországi (klini és moszkvai) archívumok őrzik, kiegészülve a szerző kiadójával, Pjotr Jurgenszonnal folytatott 1891 - 1892-es levelezésével.',
    editionMilestones: [
      {
        yearOrEra: '1891. jún.',
        label: 'A párizsi Mustel-cseleszta titkos megrendelése',
        detail:
          'Csajkovszkij Párizsban hallotta Auguste Mustel új billentyűs-acéllemezes hangszerét, és levélben kérte kiadóját, Jurgenszont, hogy teljes titokban szerezze be Oroszországba, nehogy Rimszkij-Korszakov vagy Glazunov hamarabb felhasználja.',
      },
      {
        yearOrEra: '1892. márc. 19.',
        label: 'Az op. 71a zenekari szvit ősbemutatója (Szentpétervár)',
        detail:
          'Különleges kiadás- és előadástörténeti tény, hogy a nyolctételes koncertszvit kilenc hónappal a teljes balett előtt hangzott el Csajkovszkij vezényletével, és a nyolc tételből ötöt (több korabeli beszámoló szerint hatot) azonnal meg kellett ismételni.',
      },
      {
        yearOrEra: '1892. dec. 18.',
        label: 'A teljes balett bemutatója (Mariinszkij Színház) és Jurgenszon-kiadás',
        detail:
          'A színpadi bemutató és a moszkvai Jurgenszon-elsőkiadás rögzítette mind a teljes balett (op. 71), mind a rövidített koncertszvit (op. 71a) kottaszövegét.',
      },
    ],
    interpretiveCrux:
      'A szvit (op. 71a) és a teljes balett (op. 71) partitúrája több helyen eltér egymástól: a Cukortündér táncának koncertváltozata például önálló, kerekített zárást kap a balettbeli folytatás helyett, a Virágkeringő és az Induló pedig a színpadi koreográfia tempókorlátaitól megszabadulva szabadabb szimfonikus dinamikával szólalhat meg.',
    laymanTakeaway:
      'Kevesen tudják, hogy A diótörő-szvit kilenc hónappal a balett bemutatója előtt már tomboló sikert aratott koncerten! Csajkovszkij közben igazi kémtörténetként, teljes titokban csempésztette Oroszországba a párizsi cselesztát, hogy ő használhassa elsőként a Cukortündér csilingelő hangját.',
    citationIds: ['wiley-1985'],
  },

  'handel-messiah': {
    workId: 'handel-messiah',
    headline:
      'A 24 napos londoni autográf, a dublini vs. Foundling Hospital-változatok és Mozart áthangszerelése',
    autographAndPrimarySource:
      'Händel 1741. augusztus 22. és szeptember 14. között, mindössze 24 nap alatt papírra vetett autográf partitúrája a londoni British Library (Royal Music Library) kincse. Emellett a dublini karmesteri másolat (Tenbury-kézirat, Bodleian Library) és a londoni Foundling Hospital 1759-es szólamai dokumentálják a szerző saját átdolgozásait.',
    editionMilestones: [
      {
        yearOrEra: '1741. aug. - szept.',
        label: 'A 24 napos autográf (British Library, London)',
        detail:
          'Charles Jennens bibliai szövegválogatására Händel hihetetlen tempóban komponálta meg a teljes oratóriumot, a záró oldalra az „SDG” (Soli Deo Gloria) jelzést írva.',
      },
      {
        yearOrEra: '1742. ápr. 13.',
        label: 'Dublini jótékonysági ősbemutató, majd londoni átdolgozások',
        detail:
          'Händel minden későbbi londoni felújításhoz (köztük a Foundling Hospital jótékonysági előadásaihoz) az aktuális énekesek hangfajához igazított több áriát, így nem egyetlen merev „végső” kotta maradt ránk.',
      },
      {
        yearOrEra: '1789 és 19. század',
        label: 'Mozart K. 572-es áthangszerelése és viktoriánus tömegkórusok',
        detail:
          'Mozart bécsi előadásokhoz fafúvósokkal és harsonákkal hangszerelte újra a művet (K. 572), a 19. századi angol kiadások (például Ebenezer Prout) pedig hatalmas, több száz fős viktoriánus kórusokra növelték a hangzást.',
      },
      {
        yearOrEra: '1965 / 20. sz. vége',
        label: 'Modern forráskritikai kiadások (Watkins Shaw, Hallische Händel-Ausgabe)',
        detail:
          'A korszerű kritikai kiadások és a historikus régizenei mozgalom helyreállították a barokk kórus- és zenekari arányokat, pontosan jelezve a dublini és londoni variánsokat.',
      },
    ],
    interpretiveCrux:
      'Mivel maga Händel is többször módosította a Messiást az éppen rendelkezésre álló énekesek és templomi terek szerint, ma két hitelesen eltérő koncerttradíció él egymás mellett: a hatalmas viktoriánus-szimfonikus oratóriumhangzás (mint a londoni Royal Albert Hall) és a karcsú, táncos artikulációjú barokk kamarakórus. A Halleluja kórus eredeti barokk kontrapunktja mindkettőben más arcát mutatja meg.',
    laymanTakeaway:
      'Händel 24 nap alatt írta meg a Messiást, de utána élete végéig igazítgatta az énekesekhez. Később még Mozart is átírta a hangszerelését, a 19. században pedig óriási kórusokra duzzasztották, ezért hallhatod ma a Halleluja kórust hatalmas katedrális-hangzással és karcsú barokk kamarakórussal is.',
    citationIds: ['burrows-1991', 'harnoncourt-1989'],
  },

  'gruber-silent-night': {
    workId: 'gruber-silent-night',
    headline:
      'Az elveszett 1818-as kézirat, Joseph Mohr 1995-ben hitelesített 1820 körüli autográfja és a dallam kisimulása',
    autographAndPrimarySource:
      'Az 1818. december 24-i oberndorfi ősbemutató eredeti kézirata elveszett. A legkorábbi fennmaradt hiteles forrás Joseph Mohr 1820 körül írt autográfja (ma a Salzburg Museum kincse, amelyet 1995-ben azonosítottak és hitelesítettek véglegesen), emellett Franz Xaver Gruber 1830-as és 1854-es hitelesítő leírásai és kéziratai is fennmaradtak.',
    editionMilestones: [
      {
        yearOrEra: '1818. dec. 24.',
        label: 'Oberndorfi ősbemutató (elveszett őskézirat)',
        detail:
          'Joseph Mohr hat versszakos versére Franz Xaver Gruber két szólóhangra (tenor és basszus), négyszólamú kórusra és gitárkíséretre komponálta az éjféli mise énekét.',
      },
      {
        yearOrEra: '1820 körül (hitelesítve: 1995)',
        label: 'Joseph Mohr autográfja (Salzburg Museum)',
        detail:
          'Ez a legrégebbi fennmaradt kotta igazolja a két szólóhang + kórus + gitár eredeti összeállítást, és a jobb felső sarokban megnevezi a dallam szerzőjét: „Melodie von Fr. Xav. Gruber”.',
      },
      {
        yearOrEra: '1833 - 1854',
        label: 'Első lipcsei nyomtatások és Gruber „Hiteles története”',
        detail:
          'A tiroli vándorénekes családok (Strasser és Rainer család) révén népdalként terjedt el a mű; a 19. századi egyházi énekeskönyvek apró ugrásait kisimították, 1854-ben pedig Gruber írásos nyilatkozattal tisztázta, hogy nem Michael Haydn, hanem ő a szerző.',
      },
    ],
    interpretiveCrux:
      'Mohr 1820 körüli kéziratának és a későbbi egyházi nyomtatványoknak az összevetése elárulja, hogyan alakult át a dallam a közösségi emlékezetben: az eredeti nyitó és záró fordulatok ritmikailag kissé élénkebbek, díszesebbek voltak, és a 19. századi gyülekezeti kiadások simították őket a ma ismert, rendkívül nyugodt, egyszerű bölcsődal-ívvé.',
    laymanTakeaway:
      'A Csendes éj legelső, 1818-as kottája elveszett, és sokáig még azt is hitték, hogy Joseph Haydn öccse írta! Csak 1995-ben igazolták véglegesen Joseph Mohr 1820 körüli kéziratát Salzburgban, amely bizonyítja az eredeti gitárkíséretet és azt is, hogyan szelídült tovább a dallam az évtizedek alatt.',
    citationIds: ['studwell-1995'],
  },

  'handel-messiah-part1': {
    workId: 'handel-messiah-part1',
    headline:
      'Az 1741-es autográf, a dublini ősbemutató és az 1750-es Foundling Hospital-változatok (Guadagni és a 4/4-es Rejoice greatly)',
    autographAndPrimarySource:
      'Händel 1741 augusztusában és szeptemberében megírt autográf partitúráját a londoni British Library őrzi. Az I. rész forrástörténetét ezenkívül az 1742-es dublini karmesteri másolat (Tenbury-kézirat) és a londoni Foundling Hospital 1750-es évekbeli jótékonysági előadásainak szólamanyagai teszik különösen gazdaggá.',
    editionMilestones: [
      {
        yearOrEra: '1741. aug. - szept.',
        label: 'Az 1741-es londoni autográf (British Library)',
        detail:
          'Az eredeti kéziratban a „Rejoice greatly” ária még ugráló 12/8-os metrumú volt, a „But who may abide” pedig basszus szólamra készült a drámai Prestissimo tűzpróba-szakaszok nélkül.',
      },
      {
        yearOrEra: '1742. ápr. 13.',
        label: 'Dublini jótékonysági ősbemutató és korai átdolgozások',
        detail:
          'A dublini bemutatóhoz Händel máris az ottani énekesekhez igazított több recitativót és áriát, jelezve, hogy a Messiást élő, rugalmas előadói partitúraként kezelte.',
      },
      {
        yearOrEra: '1750-es évek',
        label: 'Foundling Hospital-változatok: Gaetano Guadagni és a 4/4-es Rejoice greatly',
        detail:
          '1750-ben Händel a kiváló kasztrált alt, Gaetano Guadagni számára írta át a „But who may abide” áriát a híres Prestissimo „refiner\'s fire” kitörésekkel, a „Rejoice greatly” pedig ekkorra nyerte el a ma legismertebb, ragyogó 4/4-es formáját.',
      },
      {
        yearOrEra: '20. század második fele',
        label: 'Modern kritikai kiadások (Watkins Shaw, Hallische Händel-Ausgabe)',
        detail:
          'A kritikai kiadások átláthatóan közlik az 1741-es, 1742-es és 1750-es évekbeli variánsokat, így a karmesterek tudatosan állíthatják össze saját előadási verziójukat.',
      },
    ],
    interpretiveCrux:
      'A Messiás I. részében nincs egyetlen kizárólagos „végleges” szerzői változat: az előadóknak dönteniük kell többek között a „But who may abide” 1750-es alt/kontratenor Guadagni-verziója és a korai basszus-változat, a „Rejoice greatly” 4/4-es és 12/8-os metruma, valamint a „He shall feed His flock” csak alt, illetve alt-szoprán megosztott előadása között.',
    laymanTakeaway:
      'Händel az I. rész legszebb áriáit évekkel a bemutató után is átírta az új énekesei hangjára: a viharos „But who may abide” tüzes száguldását csak 1750-ben találta ki, a „Rejoice greatly” pedig eredetileg más ritmusban szólt! Ezért fedezhetsz fel izgalmas eltéréseket az egyes felvételek között.',
    citationIds: ['burrows-1991', 'harnoncourt-1989'],
  },

  'telemann-trumpet-d': {
    workId: 'telemann-trumpet-d',
    headline:
      'A drezdai udvari zenekar (SLUB, Schrank II) 18. századi szólamkéziratai és a barokk clarino-hagyomány helyreállítása',
    autographAndPrimarySource:
      'Telemann D-dúr trombitaversenyének (TWV 51:D7) szerzői autográfja nem maradt fenn; a mű elsődleges, döntő fontosságú 18. századi kéziratos szólamanyagát a drezdai Sächsische Landesbibliothek (SLUB, a szász udvari zenekar híres Schrank II gyűjteménye) őrzi.',
    editionMilestones: [
      {
        yearOrEra: '1714 körül',
        label: 'Frankfurti keletkezés és a drezdai udvari szólamok (SLUB, Schrank II)',
        detail:
          'A mű Telemann frankfurti éveihez kötődik, és a drezdai udvari zenekar (Hofkapelle) 18. századi kéziratos szólamai őrizték meg az utókor számára Johann Georg Pisendel műhelykörében.',
      },
      {
        yearOrEra: '20. század közepe',
        label: 'Első modern nyomtatott kiadások és pikolótrombitás reneszánsz',
        detail:
          'A 20. század közepén megjelent első modern kiadások a művet a modern szelepes pikolótrombita világszerte ünnepelt alapkövévé tették, gyakran romantizált kötőívekkel és dinamikai betoldásokkal.',
      },
      {
        yearOrEra: '20. század vége - 21. század',
        label: 'Kritikai urtext kiadások és a barokk clarino-játék visszatérése',
        detail:
          'A drezdai kéziratos forrásokra visszanyúló újabb kritikai kiadások megtisztították az artikulációt, visszaadva a barokk natúrtrombita retorikai tagolását és a III. tétel tiszta vonóskontrapunktját.',
      },
    ],
    interpretiveCrux:
      'Mivel a drezdai szólamok kevés dinamikai és kötőív-jelzést tartalmaznak, az előadók alapvető döntése a hangszerválasztás és az artikuláció: modern szelepes pikolótrombitán ragyogó, egyenletes virtuozitással, vagy korabeli barokk natúrtrombitán (clarino-technikával) beszédszerű, finoman árnyalt felhangszínekkel szólaltassák-e meg a négy tételt.',
    laymanTakeaway:
      'Telemann saját kézirata elveszett, a darabot a drezdai királyi zenekar híres 18. századi kottaszekrényének (Schrank II) másolatai mentették meg nekünk! Ma eldöntheti az előadó, hogy modern kis pikolótrombitán vagy régi, szelepek nélküli barokk trombitán varázsolja elő a ragyogó magas hangokat.',
    citationIds: ['zohn-2008', 'harnoncourt-1989'],
  },

  'telemann-hirten': {
    workId: 'telemann-hirten',
    headline:
      'Az 1759-es hamburgi bemutató, Karl Wilhelm Ramler szövege és Ludger Rémy 1998-as újjáélesztése',
    autographAndPrimarySource:
      'A hetvennyolc éves Telemann 1759 karácsonyára Karl Wilhelm Ramler német költeményére írt kantátája (TWV 1:797) 18. századi hamburgi és berlini forrásokban (kéziratos partitúrákban és korabeli szövegkönyv-nyomtatványokban) maradt fenn.',
    editionMilestones: [
      {
        yearOrEra: '1759. dec.',
        label: 'Hamburgi ősbemutató a hétéves háború idején',
        detail:
          'Telemann a hamburgi egyházi és nyilvános koncertélet számára állította össze a tizenkét tételes karácsonyi művet Ramler érzékeny (Empfindsamkeit) költeményére és négy evangélikus korálra építve.',
      },
      {
        yearOrEra: '18. század második fele',
        label: 'Hamburgi és berlini forráshagyomány',
        detail:
          'A mű 18. századi kéziratos forrásai a német könyvtári gyűjteményekben (többek között Berlinben és Hamburgban) őrizték meg Telemann gazdag fafúvós-, kürt- és zárókórusbeli trombitahangszerelését.',
      },
      {
        yearOrEra: '20. század vége (1998)',
        label: 'Forráskritikai újjáélesztés és Ludger Rémy referenciafelvétele',
        detail:
          'Hosszú mellőzöttség után a modern Telemann-kutatás és Ludger Rémy 1998-as (cpo) korabeli hangszeres felvétele helyezte vissza a művet a barokk karácsonyi repertoár élvonalába.',
      },
    ],
    interpretiveCrux:
      'A mű fő előadástörténeti kihívása a kései barokk ellenpont és az 1750-es évek új, érzékeny (Empfindsamkeit) retorikájának egyensúlya: az accompagnato recitativók finom szövegfestését és a béke-duett intimitását úgy kell kibontani, hogy a XII. tétel elsőként megszólaló trombitái valódi katartikus kitörésként hassanak.',
    laymanTakeaway:
      'Ezt a gyönyörű, 1759-ben háború idején írt karácsonyi kantátát két évszázadra szinte teljesen elfelejtették a könyvtárak polcain! Csak a 20. század végén, Ludger Rémy zenetudósi és karmesteri munkájával (1998) fedezte fel újra a világ Telemann békét kérő pásztorzenéjét.',
    citationIds: ['zohn-2008', 'harnoncourt-1989'],
  },

  'bach-bwv243': {
    workId: 'bach-bwv243',
    headline:
      'Az 1723-as karácsonyi Esz-dúr ősváltozat (BWV 243a) négy betéttétellel vs. az 1733-as ragyogó D-dúr átdolgozás (BWV 243)',
    autographAndPrimarySource:
      'Mind az 1723-as karácsonyi Esz-dúr ősváltozat (BWV 243a), mind a végleges, 1733 körül készült D-dúr revízió (BWV 243) saját kezű Bach-autográf partitúrája fennmaradt; a kincset érő autográfokat a berlini Staatsbibliothek zu Berlin őrzi.',
    editionMilestones: [
      {
        yearOrEra: '1723. dec. 25.',
        label: 'Lipcsei karácsonyi ősbemutató Esz-dúrban (BWV 243a)',
        detail:
          'Első lipcsei karácsonyára Bach Esz-dúrban komponálta meg a művet, és négy német-latin karácsonyi betéttételt (Einlagesätze, köztük a Vom Himmel hoch fúgát) fűzött a latin szövegű tételek közé.',
      },
      {
        yearOrEra: '1733 körül',
        label: 'D-dúr átdolgozás (BWV 243, autográf: Staatsbibliothek zu Berlin)',
        detail:
          'Bach valószínűleg az 1733-as Mária látogatása (Visitatio Mariae) ünnepére áttette a művet az ünnepélyesebb, trombitabarát D-dúrba, elhagyta a négy karácsonyi betéttételt, és finomította a hangszerelést (többek között két harántfuvolával).',
      },
      {
        yearOrEra: '1862 és 1955',
        label: 'Bach-Gesellschaft (BGA) és Neue Bach-Ausgabe (NBA II/3)',
        detail:
          'A 19. századi összkiadás, majd a Neue Bach-Ausgabe kritikai kiadása (Alfred Dürr közreműködésével) pontosan egymás mellé állította a BWV 243a és a BWV 243 forrásait.',
      },
    ],
    interpretiveCrux:
      'A két fennmaradt Bach-autográf összevetése lenyűgöző bepillantást enged Bach műhelyébe: az Esz-dúr változat (BWV 243a) bensőségesebb, kifejezetten karácsonyi hangulatú a négy betéttétellel, míg az 1733-as D-dúr változat (BWV 243) a D-trombiták szikrázó fényével és sűrűbb hangszerelésével a teljes egyházi év legnagyobb ünnepi remekművévé tömöríti az ötszólamú kórusszövetet.',
    laymanTakeaway:
      'Bach kétszer is megírta a Magnificatot! Első lipcsei karácsonyán, 1723-ban még Esz-dúrban szólt, négy külön karácsonyi énekkel megtűzdelve; tíz évvel később viszont kivette a betéteket, és ragyogó, trombitáknak tökéletes D-dúrba tette át, ebből lett a ma világszerte ünnepelt változat.',
    citationIds: ['durr-2005', 'wolff-2000', 'harnoncourt-1989'],
  },

  'bach-bwv140': {
    workId: 'bach-bwv140',
    headline:
      'Elveszett autográf partitúra, fennmaradt 1731-es lipcsei szólamok és Bach 1748-as Schübler-korál orgonaátirata (BWV 645)',
    autographAndPrimarySource:
      'A Wachet auf, ruft uns die Stimme (BWV 140) eredeti autográf partitúrája elveszett. A mű hiteles szövegét az 1731. november 25-i lipcsei ősbemutatóhoz készült eredeti előadói szólamanyag őrizte meg (amelyet ma a lipcsei Tamás-iskola hagyatékából a Bach-Archiv Leipzig őriz, részben Bach saját kezű bejegyzéseivel).',
    editionMilestones: [
      {
        yearOrEra: '1731. nov. 25.',
        label: 'Lipcsei ősbemutató (Szentháromság utáni 27. vasárnap)',
        detail:
          'A naptár ritkasága miatt csak nagy ritkán fordult elő 27. vasárnap Szentháromság után: Bach kifejezetten erre a különleges napra írta meg a héttételes korálkantátát, amelyből az eredeti előadói szólamok maradtak fenn.',
      },
      {
        yearOrEra: '1748 körül',
        label: 'Schübler-korálok (BWV 645): Bach saját orgonaátirata',
        detail:
          'Johann Georg Schübler zellai kiadásában maga Bach jelentette meg a IV. tétel („Zion hört die Wächter singen”) híres orgonatrió-átiratát, amely a kantáta dallamát a billentyűs irodalom örök slágerévé tette.',
      },
      {
        yearOrEra: '1881 és 1968',
        label: 'Bach-Gesellschaft és Neue Bach-Ausgabe (NBA I/27)',
        detail:
          'A kritikai összkiadások (Alfred Dürr filológiai munkássága nyomán) a fennmaradt 1731-es eredeti szólamokból rekonstruálták a legpontosabb partitúrát, beleértve a ritka violino piccolo szólót.',
      },
    ],
    interpretiveCrux:
      'Az egyik legizgalmasabb forráskritikai részlet a III. tétel (szoprán-basszus duett) szólóhangszere: az eredeti szólamanyag kis terccel magasabbra hangolt violino piccolót ír elő, amelynek ezüstös, ragyogó színe másként hat, mint a modern hegedű. Emellett a IV. tétel („Zion hört die Wächter singen”) tenor koráljában az előadóknak el kell dönteniük, hogy egyetlen szólista vagy a kórus valamennyi tenorja énekelje-e a cantus firmust.',
    laymanTakeaway:
      'Ennek a híres kantátának is elveszett a fő kézirata, de szerencsére megmaradtak az 1731-es lipcsei templomi kottalapok, amelyekből a zenészek és énekesek játszottak! Ráadásul a gyönyörű 4. tételre maga Bach is annyira büszke volt, hogy 1748-ban külön orgonadarabot (BWV 645) írt belőle.',
    citationIds: ['durr-2005', 'wolff-2000'],
  },

  'adam-o-holy-night': {
    workId: 'adam-o-holy-night',
    headline:
      'Az 1847-es roquemaure-i karácsonyi bemutató, John Sullivan Dwight 1855-ös angol fordítása és az 1906-os történelmi rádióadás',
    autographAndPrimarySource:
      'Placide Cappeau dél-franciaországi költő „Minuit, chrétiens” című versére Adolphe Adam 1847-ben komponálta meg a „Cantique de Noël” éneket, amely nem sokkal a december 24-i roquemaure-i ősbemutató után nyomtatásban is megjelent Párizsban szólóhangra és zongora- vagy orgonakíséretre.',
    editionMilestones: [
      {
        yearOrEra: '1847. dec. 24.',
        label: 'Roquemaure-i ősbemutató (Franciaország)',
        detail:
          'A dél-franciaországi Roquemaure plébánosa felkérésére született művet Emily Laurey operaénekesnő mutatta be az éjféli misén; a dal gyorsan elterjedt Franciaország templomaiban.',
      },
      {
        yearOrEra: '1855',
        label: 'John Sullivan Dwight angol fordítása: „O Holy Night”',
        detail:
          'A bostoni zenekritikus és rabszolgaság-ellenes gondolkodó, John Sullivan Dwight angol szövegváltozata (különösen a harmadik versszak „Chains shall He break” sora) tette az éneket az angolszász világ egyik legkedveltebb karácsonyi himnuszává.',
      },
      {
        yearOrEra: '1906. dec. 24.',
        label: 'Reginald Fessenden történelmi AM rádióközvetítése (Brant Rock)',
        detail:
          'A massachusettsi Brant Rock állomásról Reginald Fessenden kanadai feltaláló a korai emberi hang- és zeneközvetítő rádióadások egyik mérföldköveként maga játszotta el hegedűn az O Holy Night dallamát az Atlanti-óceán hajóinak rádiósai számára.',
      },
    ],
    interpretiveCrux:
      'Adam eredeti 1847-es kiadása bensőséges, mégis operai ívű szólóének orgona- vagy zongorakísérettel. A 19-20. századi kiadások és átdolgozások két jól elkülönülő előadói hagyományt teremtettek: a nagy romantikus operaénekesek (mint Luciano Pavarotti) drámai, szimfonikus zenekaros csúcspont-építését, illetve a brit katedráliskórusok (mint a cambridge-i King\'s College) tiszta fiúszoprán-szólóját és nagyszabású orgonás-kórusos áhítatát.',
    laymanTakeaway:
      'Az O Holy Night egy dél-franciaországi kisváros 1847-es éjféli miséjéről indult világhódító útjára, majd 1855-ben kapott angol szöveget. Sőt, 1906 karácsony estéjén zenetörténeti és technikatörténeti csoda is fűződik hozzá: ez volt az egyik legelső zenemű, amely valaha megszólalt a rádió hullámain!',
    citationIds: ['studwell-1995'],
  },

  'ravel-bolero': {
    workId: 'ravel-bolero',
    headline:
      'A 1928-as Durand-partitúra, a Bibliothèque nationale de France autográfja és a híres Toscanini-tempóvita',
    autographAndPrimarySource:
      'Maurice Ravel 1928 nyarán-őszén, Saint-Jean-de-Luzban és Montfort-l\'Amauryban komponált autográf partitúráját a párizsi Bibliothèque nationale de France (BnF) őrzi. A mű eredetileg „Fandango” munkacímmel indult, mielőtt Ravel a 3/4-es spanyol bolero táncformája mellett döntött.',
    editionMilestones: [
      {
        yearOrEra: '1928. nov. 22.',
        label: 'Párizsi ősbemutató a Palais Garnier-ben',
        detail:
          'Ida Rubinstein megrendelésére és főszereplésével, Bronisława Niżyńska koreográfiájával és Walther Straram vezényletével hangzott el először a Boléro, azonnali világsikert aratva.',
      },
      {
        yearOrEra: '1929',
        label: 'Éditions Durand első nyomtatott partitúra (Párizs)',
        detail:
          'A párizsi Durand kiadó jelentette meg az első teljes zenekari partitúrát, amelyben Ravel a nyitó tempót eredetileg negyed = 76-ban adta meg, majd később saját kezűleg lassabb, feszesebb tempó (negyed = 66 - 72) felé módosította.',
      },
      {
        yearOrEra: '1930',
        label: 'Ravel saját Lamoureux-felvétele és a Toscanini-vita',
        detail:
          'Amikor Arturo Toscanini 1930-ban Párizsban a kelleténél gyorsabban és fokozódó tempóval vezényelte a művet, Ravel a koncert után határozottan kijelentette, hogy a Bolérót végig hajthatatlanul azonos, lassú alaptempóban kell játszani; saját 1930-as lemezfelvétele ezt az eszményt rögzíti.',
      },
    ],
    interpretiveCrux:
      'A Boléro legfontosabb előadói és forráskritikai kérdése a tempófegyelem: a nyomtatott Durand-partitúra és Ravel 1930-as saját felvétele egyaránt kizárja a gyorsítást (accelerando), hiszen a hipnotikus feszültséget éppen a mozdulatlan sebesség és a növekvő hangszerelési tömeg kontrasztja adja. Emellett a szóló harsona, a szopránszaxofon és a pikoló-cseleszta felhangsoros összeolvadásának tiszta intonációja próbára teszi a világ legjobb zenekarait is.',
    laymanTakeaway:
      'Ravel egyszer még a világhírű karmesterrel, Arturo Toscaninivel is összekapott a koncert után, mert Toscanini a végén begyorsított a Boléróban! A kotta és Ravel saját 1930-as felvétele egyértelmű: a varázs éppen attól működik, ha a tempó az első ütemtől az utolsóig kőkeményen ugyanaz marad.',
    citationIds: ['bhogal-2020', 'mcadams-2022'],
  },

  'prokofiev-romeo-juliet': {
    workId: 'prokofiev-romeo-juliet',
    headline:
      'Az elvetett boldog befejezés, a két korai zenekari szvit (1936) és az 1938-as brnói vs. 1940-es kirovi verzió',
    autographAndPrimarySource:
      'Szergej Prokofjev 1935 nyarán a moszkvai Bolsoj Színház felkérésére írta meg a Rómeó és Júlia (op. 64) teljes zongorakivonatát és partitúráját (fő kéziratai a moszkvai RGALI és a Glinka Zenemúzeum archívumaiban maradtak fenn), miután a színház eredetileg elutasította a merész hangszerelést.',
    editionMilestones: [
      {
        yearOrEra: '1935 - 1936',
        label: 'A boldog vég elvetése és az I - II. zenekari szvit (op. 64bis és 64ter)',
        detail:
          'Prokofjev eredetileg Szergej Radlovval közösen boldog befejezést tervezett, mondván, hogy a halottak nem tudnak táncolni, de heves bírálatok után visszaállította Shakespeare tragikus végét; mielőtt a balettet színpadra vitték volna, két zenekari szvitben (benne a II. szvit nyitótételeként a Lovagok táncával) bemutatta a zenét.',
      },
      {
        yearOrEra: '1938. dec. 30.',
        label: 'Brnói színpadi ősbemutató (Csehszlovákia)',
        detail:
          'A teljes balett első színpadi előadását meglepő módon nem Moszkvában, hanem a csehszlovákiai Brnóban (Ivo Váňa Psota koreográfiájával) tartották meg.',
      },
      {
        yearOrEra: '1940. jan. 11.',
        label: 'Leningrádi Kirov Színház-bemutató és a Muzgiz-partitúra',
        detail:
          'Leonyid Lavrovszkij koreográfiájához és Galina Ulanova főszerepléséhez Prokofjev több helyen átdolgozta és dúsította a hangszerelést; ebből a leningrádi változatból alakult ki a később világszerte elterjedt színpadi kánon és a szovjet összkiadás szövege.',
      },
    ],
    interpretiveCrux:
      'Mivel a Rómeó és Júlia egyszerre él teljes 52 számú nagybalettként és három koncerttermi zenekari szvitként (op. 64bis, op. 64ter és op. 101), a karmestereknek választaniuk kell a sűrített koncertszvitek (ahol a Lovagok tánca külön nyitó tömbként áll) és a teljes színházi partitúra cselekményesebb tempó- és hangszerelés-variánsai között.',
    laymanTakeaway:
      'Hihetetlen, de Prokofjev először boldog befejezést írt a Rómeó és Júliához, mert szerinte az élő emberek jobban tudnak táncolni a végén! Szerencsére gyorsan meggondolta magát, a híres Lovagok táncát pedig előbb koncertteremben játszották el, mielőtt a balett egyáltalán színpadra került volna.',
    citationIds: ['bazayev-2018'],
  },

  'wagner-tristan': {
    workId: 'wagner-tristan',
    headline:
      'A 1857 - 1859-es zürichi-velencei autográf, a Breitkopf & Härtel első kiadás és a koncerttermi Előjáték + Szerelmi halál',
    autographAndPrimarySource:
      'Richard Wagner 1857 és 1859 között Zürichben, Velencében és Luzernben készítette el a Trisztán és Izolda (WWV 90) kompozíciós vázlatait és teljes autográf tisztázatát (utóbbi a bayreuthi Richard-Wagner-Museum / Nationalarchiv der Richard-Wagner-Stiftung gyűjteményében őrződik).',
    editionMilestones: [
      {
        yearOrEra: '1859 - 1860',
        label: 'Breitkopf & Härtel első kiadás (Lipcse) és Hans von Bülow zongorakivonata',
        detail:
          'A teljes partitúra és Hans von Bülow híres zongorakivonata már öt évvel az ősbemutató előtt nyomtatásban is megjelent; a bécsi Udvari Opera 77 próba után még „előadhatatlannak” nyilvánította a művet.',
      },
      {
        yearOrEra: '1863 / 1865. jún. 10.',
        label: 'Wagner koncerttermi összeállítása és a müncheni ősbemutató',
        detail:
          'Maga Wagner állította össze koncerttermi használatra az I. felvonás Előjátékának (Vorspiel) és a III. felvonás záró Szerelmi halálának (Liebestod, Wagner saját elnevezésével eredetileg Verklärung) ének nélküli zenekari párosítását; a teljes opera ősbemutatóját Hans von Bülow vezényelte Münchenben 1865-ben.',
      },
      {
        yearOrEra: '1990 - 2013',
        label: 'Richard Wagner Sämtliche Werke (Schott) kritikai összkiadás',
        detail:
          'A modern forráskritikai összkiadás pontosan elkülönítette Wagner eredeti 1859-es bejegyzéseit a későbbi müncheni és bayreuthi karmesteri próbajelzésektől.',
      },
    ],
    interpretiveCrux:
      'A koncerttermi Előjáték és Szerelmi halál párosításánál a karmestereknek meg kell teremteniük a hatalmas, megszakítás nélküli feszültségívet a nyitó cselló-oboa Trisztán-akkordtól a záró H-dúr feloldásig, úgy, hogy a koncertváltozatban Wagner zenekari átkötése pontosan illeszkedjen a két szélső pillér közé. A kotta agogikai és dinamikai árnyalatai (például a csúcspont előtti visszafogás) alapvetően meghatározzák, hogy a zenekar túlharsogja-e vagy bensőségesen felizzítja-e a végtelen dallamot.',
    laymanTakeaway:
      'A bécsi operaház 77 próba után feladta és „lejátszhatatlannak” kiáltotta ki a Trisztán és Izoldát! Maga Wagner viszont már a premier előtt összekötötte a nyitó Előjátékot a mű záró Szerelmi halálával, így született meg a hangversenytermek egyik legmegrendítőbb, negyedórás zenekari utazása.',
    citationIds: ['rothgeb-1995'],
  },

  'strauss-zarathustra': {
    workId: 'strauss-zarathustra',
    headline:
      'Az 1896-os müncheni autográf, a Jos. Aibl első kiadás és a Napkelte-fanfár orgona-hangszerelési titkai',
    autographAndPrimarySource:
      'Richard Strauss 1896. február 4. és augusztus 24. között Münchenben komponálta meg az Imígyen szóla Zarathustra (Also sprach Zarathustra, op. 30) partitúráját; az autográf kézirat a garmisch-partenkircheni Richard-Strauss-Archiv (Strauss család hagyatéka) kincse.',
    editionMilestones: [
      {
        yearOrEra: '1896. nov. 27.',
        label: 'Frankfurti ősbemutató a szerző vezényletével',
        detail:
          'Strauss a frankfurti Museumskonzerte sorozatban maga vezényelte a mű ősbemutatóját; a partitúra élére Friedrich Nietzsche Zarathustra-előbeszédének nyitó sorait nyomtatta programként.',
      },
      {
        yearOrEra: '1896',
        label: 'Jos. Aibl Verlag első nyomtatott partitúra (München)',
        detail:
          'A müncheni Aibl kiadó (később Universal Edition) adta közre az első nagyzenekari partitúrát, pontosan rögzítve a négyes fafúvós- és hatkürtos apparátust, a mély orgona-pedálhangot (kontra C) és a tizenkét mély harangütést.',
      },
      {
        yearOrEra: '20. - 21. század',
        label: 'Kritikai Richard Strauss Kiadás (RSW) és koncerttermi praxis',
        detail:
          'A modern forráskritika tisztázta a nyitó Napkelte-szakasz (Einleitung / Sonnenaufgang) orgona-belépésének és az utolsó H-dúr / C pizzicato zárlat dinamikai egyensúlyának részleteit.',
      },
    ],
    interpretiveCrux:
      'A nyitó Napkelte-fanfár egyik legérzékenyebb forrás- és akusztikai kérdése a mély C orgonapont: Strauss a kottában a nagybőgők és a kontrafagott alá 32 lábas (vagy mély pedálos) orgonahangot ír elő, amely a csúcspont (C-dúr fortissimo) után egyedül maradva zeng tovább. A teljes mű előadásánál pedig a karmesternek egyben kell tartania a kilenc egymásba fonódó Nietzsche-fejezetet, hogy a darab ne hulljon szét epizódokra, hanem eljusson a záró C/H bitonális kérdőjelig.',
    laymanTakeaway:
      'Sokan csak az első másfél percet ismerik a 2001: Űrodüsszeia filmből, pedig Strauss eredeti kottája egy teljes félórás, kilenc fejezetből álló zenekari utazás! A kotta azt is elárulja, hogy a híres nyitó zúgás alján egy hatalmas templomi orgona legmélyebb sípja remegteti meg a termet.',
    citationIds: ['baila-2024'],
  },

  'zimmer-interstellar': {
    workId: 'zimmer-interstellar',
    headline:
      'A 2014-es londoni Temple Church és AIR Studios felvételi partitúrák, valamint a szimfonikus és szólóorgona-átiratok',
    autographAndPrimarySource:
      'Hans Zimmer 2012 - 2014 között Santa Monicában (Remote Control Productions) és Londonban alkotta meg az Interstellar zenéjét: Christopher Nolan egyetlen egyoldalas személyes levele nyomán született meg az első vázlat, amelyet Steve Mazzaro, Andrew Kawczynski és a hangszerelő csapat (Bruce Fowler, Walt Fowler, Suzette Moriarty, Kevin Kaska) dolgozott ki teljes zenekari és orgonapartitúrává.',
    editionMilestones: [
      {
        yearOrEra: '2014 tavasz - nyár',
        label: 'Londoni ősfelvételek (Temple Church és AIR Lyndhurst Hall)',
        detail:
          'A filmzene gerincét adó orgonaszólamot Roger Sayer orgonaművész a londoni Temple Church 1926-os Harrison & Harrison orgonáján, a vonós- és fúvóskar szólamait pedig Gavin Greenaway vezényletével a londoni AIR Studios nagytermében rögzítették.',
      },
      {
        yearOrEra: '2014. nov. / 2015',
        label: 'WaterTower Music eredeti kiadás és Illuminated Star Projection bővített kiadás',
        detail:
          'A hivatalos filmzenealbumot és annak bővített, teljes jeleneteket is tartalmazó kiadását hamar követték a hivatalos koncerttermi szimfonikus szvitek.',
      },
      {
        yearOrEra: '2015 - 2024',
        label: 'Koncerttermi szimfonikus szvit és katedrálisorgona-átiratok',
        detail:
          'Az Interstellar hamar önálló koncertrepertoárrá nőtte ki magát: a nagy szimfonikus zenekari szvitek (például a Dán Nemzeti Szimfonikus Zenekar előadásai) mellett megjelentek a virtuóz szóló katedrálisorgona-átiratok (így Richard McVeigh salisburyi változata).',
      },
    ],
    interpretiveCrux:
      'A kortárs filmzenénél nincs egyetlen hagyományos „urtext” nyomtatott partitúra: a stúdiófelvétel (amely több tucat mikrofonnal és elektronikus rétegekkel rögzítette a Temple Church orgonáját) és az élő koncerttermi vagy szólóorgona-előadások között az előadóknak maguknak kell lefordítaniuk a stúdió-dinamikát valódi teremakusztikára, megtartva a finom apa-lánya zongoraintimitás és a mindent elsöprő 32 lábas orgonacsúcspont arányát.',
    laymanTakeaway:
      'Zimmer először a film forgatókönyvét sem olvasta el, csak egyetlen oldalnyi apa-lánya üzenetet kapott Christopher Nolantől! A zene lelkét adó hatalmas orgonahangzást pedig egy valódi londoni templomban, a Temple Churchben vették fel, ezért működik ennyire lenyűgözően élőben szimfonikus zenekarral és szóló katedrálisorgonán is.',
    citationIds: ['lehman-2013'],
  },

  'rachmaninoff-op3-2': {
    workId: 'rachmaninoff-op3-2',
    headline:
      'Az 1893-as Gutheil-kiadás, a szerzői jogi hiányosság tanulsága és Rahmanyinov saját 1919 - 1928-as felvételei',
    autographAndPrimarySource:
      'Szergej Rahmanyinov 1892 őszén Moszkvában komponálta a Morceaux de fantaisie (op. 3) öt zongoradarabját (az eredeti kéziratok orosz állami zenei archívumokban, köztük a moszkvai Glinka Zenemúzeumban őrződnek), és 1892. szeptember 26-án maga mutatta be a cisz-moll prelűdöt Moszkvában.',
    editionMilestones: [
      {
        yearOrEra: '1893',
        label: 'A. Gutheil első nyomtatott kiadás (Moszkva)',
        detail:
          'A tizenkilenc éves zeneszerző jelképes összegért adta el a kéziratot Karl Gutheil kiadójának; mivel Oroszország akkor még nem csatlakozott a berni szerzői jogi egyezményhez, a darabot világszerte milliószámra nyomtatták újra anélkül, hogy Rahmanyinov jogdíjat kapott volna belőle.',
      },
      {
        yearOrEra: '1919 / 1921 / 1928',
        label: 'Rahmanyinov saját hangfelvételei (Edison és Victor)',
        detail:
          'A szerző három alkalommal is lemezre játszotta a cisz-moll prelűdöt (1919-ben az Edison, majd 1921-ben és 1928-ban elektromos eljárással a Victor kiadónál), megőrizve saját feszes tempóját, sűrű pedálhasználatát és a középrész izzó drámaiságát.',
      },
      {
        yearOrEra: '20. - 21. század',
        label: 'Kritikai Rahmanyinov-kiadások (Boosey & Hawkes / Henle Urtext)',
        detail:
          'A korszerű urtext kiadások pontosan visszaadták Rahmanyinov négy kottasorra tördelt Tempo primo visszatérését, minden sfff dinamikai jelzését és akkord-artikulációját, eltávolítva a 19 - 20. század fordulóján elterjedt kalózkiadások önkényes egyszerűsítéseit.',
      },
    ],
    interpretiveCrux:
      'A cisz-moll prelűd előadástörténetének legnagyobb ellentmondása a népszerű szalonhagyomány és a szerzői felvételek közötti szakadék: míg sok 20. századi kiadás és előadó túlzóan lassú, szentimentális gyászindulóként játssza, Rahmanyinov saját 1919 - 1928-as felvételei szikár, előremutató Lento alaptempót, viharosan feszített Agitato középrészt és fegyelmezett, mégis monumentális négykottasoros harang-visszatérést tanúsítanak.',
    laymanTakeaway:
      'A tizenkilenc éves Rahmanyinov aprópénzért adta el a cisz-moll prelűd kottáját, aztán az egész világ megőrült érte, de a hiányzó nemzetközi szerzői jog miatt egy fillér jogdíjat sem látott a milliós példányszámokból! Szerencsére később maga is lemezre játszotta, így ma pontosan hallhatjuk, milyen feszesen és drámaian képzelte el.',
    citationIds: ['johnston-2014'],
  },

  'hurrian-hymn-h6': {
    workId: 'hurrian-hymn-h6',
    headline:
      'Az RS 15.30+15.49+17.387 ugariti agyagtábla és Kilmer, West, valamint Dumbrill eltérő ritmus-rekonstrukciói',
    autographAndPrimarySource:
      'A 6. számú hurri kultikus himnusz (h.6) eredeti ékírásos forrását az 1950-es évek elején tárták fel a szíriai Ugarit (Rász Samra) királyi palotájában: a három töredékből összeillesztett agyagtáblát (RS 15.30+15.49+17.387) ma a Damaszkuszi Nemzeti Múzeum őrzi. A felső rész hurri nyelvű himnuszszöveget (Nikkal holdistennőhöz), az alsó rész pedig babiloni-akkád hangközneveket és számjegyeket tartalmazó líra-hangolási utasításokat rögzít.',
    editionMilestones: [
      {
        yearOrEra: 'Kr. e. 1400 körül',
        label: 'Agyagtábla-lejegyzés az ugariti királyi udvarban',
        detail:
          'A kolofon megőrizte a műfaját (zaluzi), a hangolás nevét (nid qabli, hétfokú diatonikus skála) és az írnok nevét (Ammurabi, esetleg a szerző Tapšiḫuni), így ez a zenetörténet legrégebbi közel teljes lejegyzett kompozíciója.',
      },
      {
        yearOrEra: '1974 - 1976',
        label: 'Anne Draffkorn Kilmer és Richard Crocker úttörő megfejtése (Berkeley)',
        detail:
          'Kilmer a babiloni hangolási táblák (CBS 10996, U.7/80) alapján elsőként fordította le modern kottára a hangközpárokat, kétszólamú (harmóniai) kíséretet és azonos értékű ritmikai egységeket feltételezve.',
      },
      {
        yearOrEra: '1994 - 2022',
        label: 'M. L. West, Richard Dumbrill, Raoul Vitale és Jay Rahn alternatív olvasatai',
        detail:
          'Martin L. West egyszólamú dallamívet, Richard Dumbrill és Raoul Vitale eltérő skála-irányokat és líra-pengetést, míg a modern kvantitatív vizsgálatok (Nikolsky, Rahn) a babiloni skála-matematika és a szövegprozódia szigorú kapcsolatát emelték ki.',
      },
    ],
    interpretiveCrux:
      'Az ékírásos agyagtábla megadja a diatonikus hangkészletet (nid qabli hangolás) és a hangköznevek mellett álló számokat, de nem tartalmaz modern ütemvonalakat, pontos ritmusjeleket vagy tempóelőírást. Emiatt a kutatók (Kilmer, West, Dumbrill, Vitale) máig vitatják, hogy a számok a hang ismétlésszámát, időtartamát vagy a lírahúrok megszólaltatási rendjét jelölik-e, ezért minden mai előadás tudományosan megalapozott, ám nyitott hipotézis.',
    laymanTakeaway:
      'A 3400 éves agyagtábla elárulja a hangolást és a hangközöket, de a pontos ritmust és tempót nem vésték agyagba! Ezért hangzik egészen másképp a különböző kutatók és zenészek előadásában: mindannyian ugyanabból az ősi kottából dolgoznak, csak eltérően fejtik meg a hiányzó ritmust.',
    citationIds: ['rahn-2022', 'nikolsky-2016'],
  },

  'greco-roman-seikilos-mesomedes': {
    workId: 'greco-roman-seikilos-mesomedes',
    headline:
      'Kőbe vésett tralleiszi sírfelirat, Meszomédész kéziratai és a klasszikus latin kották hiányának őszinte forráskritikája',
    autographAndPrimarySource:
      'A Szeikilosz-dal (Kr. u. 1 - 2. század) eredeti hordozója egy kis-ázsiai (tralleiszi, ma Aydın, Törökország) márvány síroszlop, amelyet ma a koppenhágai Dán Nemzeti Múzeum őriz. Krétai Meszomédész (Hadrianus római császár udvari költője, Kr. u. 2. sz.) himnuszai középkori bizánci kéziratokon (köztük a velencei Marcianus és a nápolyi kódexeken) keresztül maradtak fenn görög vokális betűkottával.',
    editionMilestones: [
      {
        yearOrEra: 'Kr. u. 1 - 2. század',
        label: 'A tralleiszi márványoszlop és Meszomédész római udvari himnuszai',
        detail:
          'A Római Birodalom császárkorában a görög betűkottázás volt a művelt zenei lejegyzés nyelve: a Szeikilosz-oszlop a hangmagasságok fölött vízszintes vonalakkal és pontokkal a pontos ritmust is rögzítette.',
      },
      {
        yearOrEra: '1581',
        label: 'Vincenzo Galilei első nyomtatott Meszomédész-kiadása (Firenze)',
        detail:
          'Galileo Galilei édesapja, a firenzei Camerata zenetudósa publikálta elsőként nyomtatásban Meszomédész három himnuszát (a Múzsához, Hélioszhoz és Nemesziszhez), közvetlenül inspirálva a korai olasz opera születését.',
      },
      {
        yearOrEra: '1883 / 2001',
        label: 'W. M. Ramsay felfedezése és Egert Pöhlmann - M. L. West kritikai összkiadása',
        detail:
          'Ramsay 1883-ban publikálta a vasútépítésnél előkerült Szeikilosz-oszlopot, a Documents of Ancient Greek Music (2001) pedig modern filológiai alapra helyezte az összes fennmaradt antik kottatöredéket.',
      },
    ],
    interpretiveCrux:
      'Fontos és őszinte forráskritikai tény, hogy a klasszikus római birodalomból egyetlen latin nyelvű kottás zenemű sem maradt fenn; mindaz, amit a római császárkor valódi, hiteles zenéjeként kottából ismerünk, görög nyelvű és görög betűkottás (így a római Kis-Ázsiában született Szeikilosz-sírfelirat és Hadrianus császár római udvarában alkotó Meszomédész himnuszai). A kísérőhangszerek (kithara, aulosz, líra) szólamát a kotta nem rögzíti, így a kíséret mindig történeti rekonstrukció.',
    laymanTakeaway:
      'Fontos tudnod, hogy ókori latin kotta sajnos egyetlen sor sem maradt az utókorra! A római császárkor igazi, hiteles dallamait kizárólag görög kottákból ismerjük: Szeikilosz kőbe vésett, ritmussal együtt fennmaradt dalából és Hadrianus császár udvari költője, Meszomédész himnuszaiból.',
    citationIds: ['bergua-cavero-2013', 'nikolsky-2016'],
  },

  'hildegard-o-ignis': {
    workId: 'hildegard-o-ignis',
    headline:
      'A Dendermonde- és a Riesencodex: német neumaírás két hiteles kolostori kéziratban',
    autographAndPrimarySource:
      'Bingeni Szent Hildegárd Symphonia armonie celestium revelationum című gyűjteménye (amelynek egyik csúcspontja az O ignis Spiritus Paracliti szekvencia) két fő 12. századi kéziratban maradt fenn: a körülbelül 1175-ös Dendermonde-kódexben (Belgium, bencés apátság) és a közvetlenül Hildegárd halála után összeállított wiesbadeni Riesencodexben (Hessische Landesbibliothek, Hs. 2).',
    editionMilestones: [
      {
        yearOrEra: '1175 - 1185 körül',
        label: 'A Dendermonde-kódex és a wiesbadeni Riesencodex',
        detail:
          'A rupertsbergi kolostor szkriptóriumában, még Hildegárd közvetlen felügyelete mellett vagy közvetlen hagyatékából készült kódexek négyvonalas német neumaírással rögzítették az összesen 77 liturgikus ének dallamát.',
      },
      {
        yearOrEra: '1969 / 1988',
        label: 'Prudentiana Barth és Barbara Newman modern kritikai kiadásai',
        detail:
          'A 20. század második felében megjelent kritikai kotta- és szövegkiadások emelték ki Hildegárd zenéjét a kolostori feledésből, megindítva a nemzetközi régizenei Hildegárd-reneszánszt.',
      },
    ],
    interpretiveCrux:
      'Mivel a 12. századi neumaírás a pontos hangmagasságokat és díszítéseket (quilisma, liquescens) rögzíti, de nem jelöl szigorú ütemes ritmust vagy hangszeres kíséretet, az előadók között izgalmas vita zajlik két irányzat között: a szigorúan tiszta a cappella női kolostori éneklés és a középkori burdonos (orgonapontos) hangszeres kísérettel (fidula, szimfónia, hárfa) dúsított előadásmód között.',
    laymanTakeaway:
      'Hildegárd dallamait még a saját kolostorában, a 12. század végén jegyezték le két gyönyörű kéziratba. Mivel a középkori kotta nem ír elő szigorú ritmust vagy hangszereket, az előadók dönthetik el, hogy csak tiszta énekhangon vagy finom középkori búgó kísérettel szólaltatják meg.',
    citationIds: ['campbell-2013'],
  },

  'perotin-viderunt-omnes': {
    workId: 'perotin-viderunt-omnes',
    headline:
      'A Magnus Liber Organi, a firenzei Pluteo 29.1 kódex és a ligatúrák ritmikai megfejtése',
    autographAndPrimarySource:
      'Pérotin négyszólamú (quadruplum) Viderunt omnes organuma három fő 13. századi kéziratban, a párizsi Notre-Dame iskola Magnus Liber Organi hagyományában maradt fenn: a wolfenbütteli W1 (1230-as évek, skót eredetű) és W2 kódexekben, valamint a legpazarabb párizsi díszkéziratban, a firenzei Biblioteca Medicea Laurenziana Pluteo 29.1 (F) kódexében.',
    editionMilestones: [
      {
        yearOrEra: '1198. karácsony',
        label: 'Párizsi ősbemutató Odo de Sully püspök rendelete nyomán',
        detail:
          'Odo de Sully párizsi püspök 1198-as oklevele kifejezetten engedélyezte a négyszólamú organum éneklését a Notre-Dame-ban karácsony és újév ünnepén; egy későbbi angol diák (Anonymus IV, 1275 körül) név szerint is Pérotinnak tulajdonította a művet.',
      },
      {
        yearOrEra: '1240 - 1260 körül',
        label: 'A firenzei F kódex és a wolfenbütteli W1 - W2 források',
        detail:
          'A négyszólamú partitúra-elrendezésű pergamenlapok négy külön kottasoron, modális ligatúracsoportokkal őrizték meg a három felső szólam gyors táncos lüktetését a hatalmasra nyújtott gregorián tenor felett.',
      },
      {
        yearOrEra: '1970 / 1995 - 2009',
        label: 'Ethel Thurston és Edward H. Roesner kritikai kiadásai',
        detail:
          'A modern kritikai összkiadások (Les Éditions de l\'Oiseau-Lyre: Le Magnus Liber Organi de Notre-Dame de Paris) összevetették az összes fennmaradt kézirat variánsait és szövegalátételét.',
      },
    ],
    interpretiveCrux:
      'A Notre-Dame iskola korai kottázása még nem különítette el egyértelműen az egyes hangjegyek hosszát, hanem a hangok összekötési mintázataiból (ligatúrákból) kellett felismerni a hat ritmusmóduszt. Emellett élénk előadástörténeti vita zajlik a tempóról, a tenor éneklésének vagy orgonás megtámasztásának kérdéséről, valamint arról, hogy csak szólisták vagy kis férfikar énekelte-e a felső három szólamot.',
    laymanTakeaway:
      'Pérotin nevét egyetlen kézirat sem írta a kotta fölé: egy közel nyolcvan évvel később Párizsban tanuló angol diák jegyzeteiből (Anonymus IV) tudjuk biztosan, hogy ő írta ezt az 1198-as karácsonyi csodát! A kottából a ritmust a hangjegyek összekötési mintái árulják el.',
    citationIds: ['poirier-quinot-2025'],
  },

  'alfonso-cantigas': {
    workId: 'alfonso-cantigas',
    headline:
      'A négy királyi Cantigas-kódex (Toledo, Escorial E és T, Firenze) és a menzurális ritmus értelmezése',
    autographAndPrimarySource:
      'X. Bölcs Alfonz udvarának galíciai-portugál nyelvű Cantigas de Santa Maria gyűjteménye (több mint 420 ének) négy pazarul illuminált 13. századi királyi kéziratban maradt fenn: a toledói (To, ma Madrid, Biblioteca Nacional), a két escoriali (T és a legteljesebb, zenészminiatúrákkal teli E kódex), valamint a firenzei (F) kódexben.',
    editionMilestones: [
      {
        yearOrEra: '1252 - 1284',
        label: 'A kasztíliai királyi szkriptórium négy díszkódexe',
        detail:
          'A kódexek már a kor legmodernebb, franconiai típusú menzurális kottázásához közeli hangjegyformákat használtak, és több mint negyven korabeli keresztény, mór és zsidó hangszert is lerajzoltak a lapokon.',
      },
      {
        yearOrEra: '1943 - 1964',
        label: 'Higinio Anglés monumentális kritikai kiadása (Barcelona)',
        detail:
          'Anglés háromkötetes összkiadása először tette hozzáférhetővé modern kottában mind a 420 cantiga dallamát, bár szigorúan páros-páratlan ritmus-átírása később heves szakmai vitákat váltott ki.',
      },
      {
        yearOrEra: '2000 - 2022',
        label: 'Manuel Pedro Ferreira és modern korpuszkutatások',
        detail:
          'Az újabb kutatások a kódexek tényleges kéziratos hangjegyformáiból és a galíciai-portugál versritmusból kiindulva jóval rugalmasabb, élőbb ritmikai és modális képet rajzolnak fel.',
      },
    ],
    interpretiveCrux:
      'Bár a Cantigas-kódexekben gyönyörű hangszeres miniatúrák tucatjai láthatók (lantok, rebekek, duda, hárfa, ütősök, anafil trombiták), a kottasorok kizárólag az egyszólamú énekdallamot rögzítik. Így a mai előadók (például Jordi Savall, az Apollo\'s Fire vagy Arany Zoltán) maguk komponálják meg a középkori ibériai-andalúziai stílusú hangszeres kíséretet és az előjátékokat.',
    laymanTakeaway:
      'A spanyol király négy gyönyörű képeskönyvben őrizte meg ezeket a dalokat, és még azt is lerajzoltatta hozzájuk, milyen hangszereken játszottak a zenészei! Viszont csak az énekdallamot írták le, ezért a színes hangszeres kíséretet ma minden együttes saját fantáziájával kelti életre.',
    citationIds: ['nunes-le-page-2022', 'brea-lopez-2004'],
  },

  'machaut-messe-nostre-dame': {
    workId: 'machaut-messe-nostre-dame',
    headline:
      'A szerző által felügyelt párizsi összkiadás-kódexek (BnF fr. 1584 - 1586) és a musica ficta kérdése',
    autographAndPrimarySource:
      'Guillaume de Machaut a zenetörténetben példa nélkül álló gondossággal maga felügyelte összegyűjtött költői és zenei műveinek díszkéziratait. A Messe de Nostre Dame öt 14. századi kéziratban maradt fenn, amelyek közül a legfontosabbak a párizsi Bibliothèque nationale de France gyűjteményében őrzött A (fr. 1584), B (fr. 1585), E (fr. 9221), G (fr. 22546) és Vg (Vogüé) kódexek.',
    editionMilestones: [
      {
        yearOrEra: '1360 - 1377',
        label: 'A Machaut-műhely hitelesített kódexei (Reims és Párizs)',
        detail:
          'A szerző felügyelete alatt készült kódexek pontos Ars Nova menzurális kottázással, kottánként két-két nyitott oldalon egymással szemben (choirbook elrendezésben) őrizték meg mind a hat tételt.',
      },
      {
        yearOrEra: '1926 - 1954 / 1956',
        label: 'Friedrich Ludwig és Leo Schrade kritikai összkiadásai',
        detail:
          'Ludwig és Schrade modern partitúrái tették a 20. században világhírűvé a Messe de Nostre Dame-ot mint a zenetörténet első egységes szerzői ciklusmiséjét.',
      },
      {
        yearOrEra: '1990 - 2000',
        label: 'Daniel Leech-Wilkinson és a liturgikus rekonstrukciók korszaka',
        detail:
          'Az újabb kutatások tisztázták, hogy a mű nem V. Károly 1364-es koronázására, hanem Machaut és fivére reimsi Szűz Mária-emlékmiséjére készült, és új megvilágításba helyezték a korabeli francia latin kiejtést és a szólista éneklést.',
      },
    ],
    interpretiveCrux:
      'Machaut partitúrájának két legizgalmasabb előadói kérdése a musica ficta (a kéziratban ki nem írt, de a korabeli énekesek által hallásból alkalmazott módosítójelek, például a kettős vezetőhangos zárlatok) és a liturgikus előadói apparátus: míg a korábbi 20. századi felvételek hangszerekkel és nagy kórussal játszották, a modern forráskritika (Ensemble Organum, Dominique Vellard) tiszta, négy szólista férfiénekesből álló reimsi káptalani hangzást és korabeli pythagoreus hangolást részesít előnyben.',
    laymanTakeaway:
      'Machaut annyira vigyázott a műveire, hogy még életében saját felügyelete mellett luxus-összkiadásokat készíttetett belőlük, így ma pontosan tudjuk, mit írt! A nagy kérdés csak az, hol énekeltek a középkori mesterek apró félhang-módosításokat emlékezetből, és milyen erőteljes, katedrálisba illő férfi hangszínen szólaltak meg.',
    citationIds: ['linklater-2000'],
  },

  'carmina-burana-medieval': {
    workId: 'carmina-burana-medieval',
    headline:
      'A müncheni Codex Buranus (Clm 4660) vonal nélküli neumái és a konkordáns kéziratokból végzett rekonstrukció',
    autographAndPrimarySource:
      'A Carmina Burana egyetlen eredeti kézirata a 1230 körül (valószínűleg Dél-Tirolban, Seckau vagy Brixen térségében) összeállított, majd a bajorországi Benediktbeuern apátságban 1803-ban felfedezett Codex Buranus, amelyet ma a müncheni Bayerische Staatsbibliothek őriz Clm 4660 (valamint a Fragmenta Burana, Clm 4660a) jelzettel.',
    editionMilestones: [
      {
        yearOrEra: '1230 körül',
        label: 'A Codex Buranus keletkezése (vonal nélküli neumák)',
        detail:
          'A több mint 250 vers közül mintegy 47 fölé írtak kottajeleket, ám ezek úgynevezett adiasztematikus (vonalrendszer nélküli) német neumák, amelyek csak a dallam mozgásirányát mutatják, a pontos hangközöket nem.',
      },
      {
        yearOrEra: '1847',
        label: 'Johann Andreas Schmeller első nyomtatott szövegkiadása',
        detail:
          'Schmeller adta a kéziratnak a Carmina Burana (Benediktbeuerni énekek) címet; ebből a kotta nélküli szövegkiadásból merített közel kilencven évvel később Carl Orff is.',
      },
      {
        yearOrEra: '1964 - 1996',
        label: 'Thomas Binkley, René Clemencic és a konkordáns dallam-rekonstrukciók',
        detail:
          'A zenetudósok a párizsi Notre-Dame (F), a Saint-Martial, az angol és a német konkordáns (vonalrendszeres!) kéziratokban megtalálták számos Carmina Burana-vers pontos dallamát, összeillesztve őket a müncheni kódex neumáival.',
      },
    ],
    interpretiveCrux:
      'A Codex Buranus zenei rekonstrukciójának kulcsa a konkordancia-kutatás: mivel a müncheni kézirat vonal nélküli neumái önmagukban nem olvashatók le pontos hangmagasságra, a régizenei együttesek (Studio der frühen Musik, Clemencic Consort, Ensemble Micrologus) azokból a korabeli francia, angol és német kottás kéziratokból állítják vissza a valódi 13. századi dallamokat, amelyekben ugyanaz a szöveg vagy dallammodell vonalrendszerre is lejegyzésre került.',
    laymanTakeaway:
      'A 13. századi Carmina Burana kéziratban kottavonalak nélkül írták a hangjegyeket, nagyjából úgy, mint egy zenei emlékeztetőt! A zenetudósok igazi nyomozómunkával, más korabeli párizsi és angol kottás könyvekből keresték ki az egyező dallamokat, hogy ma újra hallhassuk az eredeti középkori vágáns énekeket.',
    citationIds: ['lehtonen-1996'],
  },

  'danse-macabre-medieval': {
    workId: 'danse-macabre-medieval',
    headline:
      'A montserrati Llibre Vermell (1399 körül) és az Ad mortem festinamus egyedülálló táncos kottája',
    autographAndPrimarySource:
      'Az Ad mortem festinamus (a fennmaradt legrégebbi kottás középkori haláltánc-ének) a katalóniai Montserrat bencés kolostor könyvtárában őrzött Llibre Vermell de Montserrat (Vörös Könyv, Ms. 1, 1399 körül) 26v - 27r fólióin maradt fenn. A 19. századi vörös bársonykötéséről elnevezett kódex mindössze tíz kottás zarándokéneket és körtáncot tartalmaz, ám ezek pótolhatatlan ablakot nyitnak a késő középkori népi-vallásos zenére.',
    editionMilestones: [
      {
        yearOrEra: '1399 körül',
        label: 'A montserrati bencés kolostor zarándok-kódexe',
        detail:
          'A kézirat híres előszava (fol. 22r) szó szerint elmagyarázza a célját: mivel a zarándokok a templomban virrasztás közben énekelni és táncolni akarnak, a szerzetesek tisztességes, jámbor körtánc-dalokat (a ball redon) jegyeztek le számukra.',
      },
      {
        yearOrEra: '19. század / 1979 - 1990',
        label: 'Kritikai kiadások és Jordi Savall korszakalkotó lemezfelvétele',
        detail:
          'A katalán zenetudomány (Higinio Anglés, Maricarmen Gómez Muntané) kritikai kiadásai és Jordi Savall Hespèrion XX együttesének 1979-es lemeze tette világhírűvé a Llibre Vermell tíz darabját.',
      },
    ],
    interpretiveCrux:
      'A Llibre Vermell egyszólamú darabjainál (köztük az Ad mortem festinamus virelai-formájú táncdalánál) a kézirat pontos fekete menzurális kottával rögzíti a dallamot és a ritmust, de nem ír elő hangszerelést. A régizenei előadók a korabeli katalán-aragóniai ikonográfia alapján énekesek, fidula, csörgődob, duda és fúvósok váltakozásával teremtik meg a kegyhely előtti élő zarándok-körtánc hangulatát.',
    laymanTakeaway:
      'A montserrati szerzetesek azért írták le ezt a könyvet 1399 körül, mert a templomban éjszakázó zarándokok mindenképp énekelni és táncolni akartak, a szerzetesek pedig inkább adtak nekik illedelmes, de elképesztően fülbemászó vallásos táncdalokat! Így maradt fenn a zenetörténet első kottás haláltánc-dala.',
    citationIds: ['greenia-sanchez-2021'],
  },

  'josquin-ave-maria': {
    workId: 'josquin-ave-maria',
    headline:
      'A müncheni kézirat, Petrucci 1502-es velencei őskiadása és a New Josquin Edition forráskritikája',
    autographAndPrimarySource:
      'Josquin des Prez négyszólamú Ave Maria ... virgo serena motettájának autográf kézirata nem maradt fenn, ám a reneszánsz egyik legtöbbet másolt és nyomtatott zeneműveként több mint két tucat 15 - 16. századi kéziratban (köztük a legkorábbi, kb. 1485-ös müncheni Bayerische Staatsbibliothek Mus. Ms. 3154 kéziratban) őrződött meg.',
    editionMilestones: [
      {
        yearOrEra: '1485 körül',
        label: 'A legkorábbi kéziratos forrás (München, Mus. Ms. 3154)',
        detail:
          'A Leopold-kódex néven is ismert tiroli-innsbrucki kézirat tanúsítja, hogy Josquin már viszonylag fiatalon, az 1470 - 1480-as években megalkotta ezt a korszaknyitó imitatív motettát.',
      },
      {
        yearOrEra: '1502',
        label: 'Ottaviano Petrucci: Motetti A (Velence)',
        detail:
          'A mozgatható hangjegynyomtatás úttörője, Ottaviano Petrucci éppen Josquin Ave Mariájával nyitotta meg első motetta-kötetét, amely a művet egész Európa-szerte a reneszánsz polifónia etalonjává emelte.',
      },
      {
        yearOrEra: '1987 - 2016',
        label: 'New Josquin Edition (NJE 23.6) kritikai összkiadás',
        detail:
          'A modern nemzetközi zenetudományi összkiadás tételesen szétválasztotta a hiteles Josquin-műveket a 16. századi hamis tulajdonításoktól, az Ave Mariát pedig egyértelműen az életmű csúcsának igazolta.',
      },
    ],
    interpretiveCrux:
      'A kéziratok és az 1502-es Petrucci-nyomat között finom, de fontos arány- és metrumeltérések találhatók (különösen a középső hármas lüktetésű Ave vera virginitas szakasz tempóarányában, a proportio tripla értelmezésében), valamint élénk a vita az énekkar méretéről és a tiszta intoneálásról (középhangú hangolás, egy szólamra jutó énekesek száma).',
    laymanTakeaway:
      'Amikor 1502-ben Velencében elindult a modern kottanyomtatás, a világ első nyomtatott motettáskönyvének legelső darabja pontosan Josquin Ave Mariája volt! Több mint huszonöt korabeli kéziratban is ránk maradt, mert a reneszánsz kor „legnagyobb slágereként” mindenki ezt akarta énekelni.',
    citationIds: ['wibberley-1996'],
  },

  'palestrina-missa-papae-marcelli': {
    workId: 'palestrina-missa-papae-marcelli',
    headline:
      'Az 1567-es második misekönyv és a trienti zsinat „megmentette a polifóniát” legendájának forráskritikája',
    autographAndPrimarySource:
      'Giovanni Pierluigi da Palestrina hatszólamú Missa Papae Marcelli művének legkorábbi forrása a vatikáni Cappella Sistina egyik kézirata (CS 22, az 1560-as évek eleje), az első hiteles nyomtatott kiadás pedig Palestrina Missarum liber secundus (Második misekönyv, Róma, Valerio és Aloysio Dorico, 1567) című, II. Fülöp spanyol királynak ajánlott kötete.',
    editionMilestones: [
      {
        yearOrEra: '1562 - 1565 körül',
        label: 'A Cappella Sistina-kézirat és a bíborosi meghallgatás Rómában',
        detail:
          'A trienti zsinat (1545 - 1563) után Borromeo Szent Károly és Vitellozzo Vitelli bíborosok Rómában próbálták ki, hogy a többszólamú misék szövege érthető marad-e; Palestrina miséje mintaszerű tisztaságával nyűgözte le a testületet.',
      },
      {
        yearOrEra: '1567',
        label: 'Első nyomtatott kiadás: Missarum liber secundus (Róma)',
        detail:
          'A Dorico fivérek római nyomtatványa tette ismertté a művet az 1555-ben mindössze 22 napig uralkodó II. Marcell pápa emlékére adott címmel.',
      },
      {
        yearOrEra: '19. - 21. század',
        label: 'A „polifónia megmentője” mítosz forráskritikai árnyalása',
        detail:
          'A modern zsinattörténeti kutatások kimutatták, hogy a trienti zsinat valójában soha nem akarta teljesen betiltani a többszólamú zenét (csupán a világi dallamok és a szöveg-érthetetlenség ellen lépett fel); a drámai „megmentő” legenda csak a 17. században, Agostino Agazzari írása nyomán kerekedett ki.',
      },
    ],
    interpretiveCrux:
      'A forráskritika egyik leghíresebb korrekciója a trienti legenda helyretétele: Palestrina nem egy betiltástól „mentette meg” a többszólamúságot, hanem zseniális tökélyre fejlesztette a homofon akkordikus deklamáció (Credo, Gloria) és a lebegő hatszólamú imitatív polifónia (Kyrie, Agnus Dei) egyensúlyát. Az előadók a korabeli római hangmagasság (chiavette transzpozíció) és a pápai férfikar kontra modern vegyeskar kérdésében kínálnak eltérő megoldásokat.',
    laymanTakeaway:
      'A híres történet szerint Palestrina ezzel a misével mentette meg a többszólamú zenét a trienti zsinat betiltásától. A történészek ma már tudják, hogy a zsinat valójában nem akarta betiltani a kóruszenét, csak érthető szöveget kért, de Palestrina olyan tökéletesen teljesítette ezt a kérést, hogy a legenda évszázadokra ráragadt a műre!',
    citationIds: ['pahl-2025'],
  },

  'bakfark-fantasia': {
    workId: 'bakfark-fantasia',
    headline:
      'A lyoni (1553) és krakkói (1565) lanttabulatúrák, valamint az elégetett padovai kéziratok rejtélye',
    autographAndPrimarySource:
      'Bakfark Bálint 1576-ban, a padovai pestisjárvány idején halálát érezve személyesen égette el kiadatlan kéziratait, így műveit kizárólag két életében megjelent nyomtatott lantkönyve, valamint néhány korabeli német, lengyel és francia gyűjteményes kiadás őrizte meg: az Intavolatura (Lyon, Jacques Moderne, 1553) és a Harmoniarum musicarum in usum testudinis factarum, Tomus primus (Krakkó, Łazarz Andrysowic, 1565).',
    editionMilestones: [
      {
        yearOrEra: '1553',
        label: 'Lyoni első lantkönyv (Intavolatura Valentini Bacfarc)',
        detail:
          'Jacques Moderne lyoni nyomdájában, olasz típusú számozott lanttabulatúrával jelent meg Bakfark első gyűjteménye, benne három nagyszabású polifonikus fantáziával és vokális átiratokkal.',
      },
      {
        yearOrEra: '1565',
        label: 'Krakkói lantkönyv (Harmoniarum musicarum, Tomus primus)',
        detail:
          'II. Zsigmond Ágost lengyel királynak ajánlva, Bakfark itt írta alá nevét büszkén „Pannonius” (magyarországi) jelzővel; ez a kötet a 16. századi lengyel és közép-európai kottanyomtatás egyik legszebb emléke.',
      },
      {
        yearOrEra: '1976 - 1982',
        label: 'Homolya István és Benkő Dániel kritikai összkiadása (EMB)',
        detail:
          'Az Editio Musica Budapest kiadásában megjelent teljes Bakfark-összkiadás a korabeli tabulatúrákat modern kétsoros polifonikus partitúrába és játszható lant-átírásba is átültette.',
      },
    ],
    interpretiveCrux:
      'Mivel a reneszánsz lanttabulatúra nem hangmagasságokat, hanem az ujjak fogáshelyét (bundokat és húrokat) rögzíti, a kotta pontosan mutatja Bakfark elképesztő kéztechnikáját, ugyanakkor az előadónak magának kell hangszínnel és artikulációval kibontania az önállóan mozgó négy polifonikus szólamot, elkerülve a pusztán akkordikus pengetést.',
    laymanTakeaway:
      'Bakfark 1576-ban, a padovai pestis idején saját kezűleg elégette a fiókjában maradt kottáit, mert attól félt, senki sem tudná őket méltón eljátszani! Szerencsére két nyomtatott lantkönyve (Lyonból és Krakkóból) megmenekült, és magyar kutatók, élükön Benkő Dániellel, újra megtanították a világnak ezt a csodálatos zenét.',
    citationIds: ['wieczorek-2023'],
  },

  'monteverdi-orfeo': {
    workId: 'monteverdi-orfeo',
    headline:
      'Az 1607-es mantovai szövegkönyv két eltérő befejezése és az 1609-es velencei partitúra hangszerelési utasításai',
    autographAndPrimarySource:
      'Claudio Monteverdi autográf kézirata elveszett, ám a mű kivételesen gazdag első kiadásban maradt fenn: Alessandro Striggio librettóját az 1607-es mantovai ősbemutatóra kinyomtatták, Monteverdi teljes partitúráját pedig 1609-ben (majd változatlan utánnyomásban 1615-ben) Ricciardo Amadino adta ki Velencében.',
    editionMilestones: [
      {
        yearOrEra: '1607. febr. 24.',
        label: 'Mantovai ősbemutató és Striggio eredeti tragikus librettója',
        detail:
          'Az 1607-es nyomtatott szövegkönyv végén az opera még az ókori mítoszhoz hűen tragikusan zárul: a feldühödött bacchánsnők széttépik Orpheuszt.',
      },
      {
        yearOrEra: '1609',
        label: 'Velencei első partitúrakiadás (Ricciardo Amadino) az Apollón-fináléval',
        detail:
          'Az 1609-es teljes partitúrában már a megbékítő, mennybe emelkedő Apollón-befejezés szerepel, és Monteverdi rendkívüli részletességgel felsorolja a több mint negyven hangszerből álló zenekari apparátust (köztük a regált, a pozanokat és a kettős hárfát).',
      },
      {
        yearOrEra: '1969 - 2011',
        label: 'Nikolaus Harnoncourt, Rinaldo Alessandrini és a modern historikus urtext-korszak',
        detail:
          'A 20. század eleji túlzsúfolt nagyzenekari átiratok (Respighi, Orff, Malipiero) után a korhű barokk előadópraxis visszatért az 1609-es velencei partitúra pontos basso continuo-utasításaihoz és színházi drámaiságához.',
      },
    ],
    interpretiveCrux:
      'Az 1609-es partitúra két máig izgalmas forráskritikai kérdést hordoz: egyrészt a nyitó Toccata pontos hangmagasságát és a „sordino” (hangtompító) előírásának értelmezését (amely egy egész hanggal magasabbra, D-dúrba emelte a korabeli natúrtrombitákat), másrészt a basso continuo hangszerek (csembaló, teorba, chitarroni, faorgona, regál) drámai váltogatását a földi pásztorjelenetek és az Alvilág között.',
    laymanTakeaway:
      'Az 1607-es mantovai szövegkönyv végén Orpheuszt még széttépték a dühös bacchánsnők, de az 1609-es velencei kottában Monteverdi már egy felemelő, égi Apollón-befejezést írt! Ráadásul ez volt a zenetörténet első olyan kottája, ahol a zeneszerző pontosan előírta, melyik jelenetben milyen hangszerek szóljanak.',
    citationIds: ['duerhammer-2011'],
  },

  'liszt-totentanz': {
    workId: 'liszt-totentanz',
    headline:
      'Az 1849-es, 1853-as és 1859-es weimari változatok, valamint a De profundis vázlatok útja a végleges partitúráig',
    autographAndPrimarySource:
      'Liszt Ferenc közel két évtizeden át, több teljes átdolgozásban formálta a Totentanz (Haláltánc, S. 126) partitúráját. A korai 1849-es és 1853-as kéziratos változatokat a weimari Goethe- und Schiller-Archiv őrzi, az 1859-es végleges verziót pedig 1865-ben a lipcsei C. F. W. Siegel kiadó jelentette meg nyomtatásban.',
    editionMilestones: [
      {
        yearOrEra: '1838 - 1849',
        label: 'A pisai Camposanto-élmény és az első teljes weimari változat (1849)',
        detail:
          'Liszt 1838-ban Pisában látta a Halál diadala freskót (amelyet akkor Orcagnának, ma Buonamico Buffalmaccónak tulajdonítanak); első teljes, De profundis epizódot is tartalmazó partitúráját 1849-ben fejezte be Weimarban.',
      },
      {
        yearOrEra: '1853 és 1859',
        label: 'Második és harmadik, végleges weimari átdolgozás',
        detail:
          'Liszt elhagyta a lírai De profundis szakaszt, sokkal feszesebbre és démonibbra csiszolta a Dies irae variációs láncát, valamint átdolgozta a zenekari hangszerelést és a kísérteties fúga-variációt.',
      },
      {
        yearOrEra: '1865 / 1919',
        label: 'Első nyomtatott kiadás (Siegel) és Busoni kiadása az 1849-es ősverzióból',
        detail:
          'Hans von Bülow 1865. április 15-i hágai ősbemutatójával egy évben jelent meg a végleges partitúra; Ferruccio Busoni 1919-ben publikálta először a teljesen eltérő hangulatú 1849-es De profundis változatot.',
      },
    ],
    interpretiveCrux:
      'A Totentanz előadástörténetének különlegessége, hogy mind az 1849-es (De profundis-os), mind az 1859-es végleges változat, sőt Liszt saját szólózongora-átirata (S. 525) is fennmaradt. A végleges 1865-ös kiadáson belül is nagy különbség van a gótikusan árnyalt, pszichológiailag borzongató olvasatok (mint Bertrand Chamayou 18:00-s frankfurti előadása) és a kirobbanóan feszes, orkánerejű koncertinterpretációk (mint Denis Matsuev és Kocsis Zoltán közös, 14:35-ös előadása) között.',
    laymanTakeaway:
      'Liszt több mint húsz évig érlelte a Haláltáncot az 1838-as pisai freskóélményétől az 1865-ös bemutatóig! Két korábbi, egészen más hangulatú verziót is megírt, mire megszületett a mai, villámcsapásszerűen feszes és démoni végleges változat.',
    citationIds: ['brooks-2003', 'walker-1989'],
  },

  'orff-carmina-burana': {
    workId: 'orff-carmina-burana',
    headline:
      'Schmeller 1847-es szövegkiadása és Orff 1936-os eredeti partitúrája: 20. századi zene, nem a középkori neumák átirata',
    autographAndPrimarySource:
      'Carl Orff 1935 - 1936 között Münchenben komponálta a Carmina Burana szcenikus kantátát, kizárólag Johann Andreas Schmeller 1847-es nyomtatott szövegkiadására (és Michel Hofmann jogász-klasszikafilológus válogatására) támaszkodva. A végleges partitúrát a mainzi B. Schott\'s Söhne (Schott Music) kiadó adta ki 1937-ben, közvetlenül a frankfurti ősbemutató évében.',
    editionMilestones: [
      {
        yearOrEra: '1934 - 1936',
        label: 'A szövegválogatás és a partitúra megkomponálása (München)',
        detail:
          'Orff egy antikváriumban bukkant rá Schmeller 1847-es Carmina Burana kötetére, amelynek címlapján Fortuna kereke állt; 24 verset válogatott össze latin, középfelnémet és ófrancia nyelven, teljesen új, 20. századi zenét írva hozzájuk.',
      },
      {
        yearOrEra: '1937. jún. 8.',
        label: 'Frankfurti ősbemutató és Schott-kiadás',
        detail:
          'Oskar Wälterlin rendezésében és Bertil Wetzelsberger vezényletével zajlott a premier; Orff ezután legendásan arra kérte kiadóját, a Schottot, hogy „mindent, amit korábban írtam, megsemmisíthetnek: a Carmina Buranával kezdődik az életművem”.',
      },
      {
        yearOrEra: '1956',
        label: 'Wilhelm Killmayer kamaraváltozata (két zongora és ütőhangszerek)',
        detail:
          'Orff jóváhagyásával készült el a kétzongorás-ütőhangszeres változat, míg a nagyzenekari 1937-es Schott-partitúra maradt a szimfonikus koncerttermek hiteles alapforrása.',
      },
    ],
    interpretiveCrux:
      'A legfontosabb forráskritikai tévhit, amelyet a Szalon a középkori Codex Buranus és Orff művének egymás mellé állításával tisztáz: Carl Orff egyáltalán nem használta fel a 13. századi kézirat neuma-dallamait! Zenéje 100 százalékban 20. századi, saját alkotás (Stravinsky Les Noces és az osztinátó-ritmika hatásával), amely csupán a középkori versek szövegét és szerencsekerék-keretét vette át.',
    laymanTakeaway:
      'Sokan hiszik azt, hogy az O Fortuna dallama valódi középkori ének, pedig ez egyáltalán nem igaz! Carl Orff 1936-ban csak a 700 éves verseket vette át egy kotta nélküli könyvből, a híres, elsöprő zenét viszont az első hangtól az utolsóig ő maga találta ki a 20. században.',
    citationIds: ['kertz-welzel-2023', 'lehtonen-1996'],
  },

  'verdi-aida': {
    workId: 'verdi-aida',
    headline:
      'A milánói Ricordi-autográf, a kairói (1871) és Scala-beli (1872) ősbemutatók, valamint az Aida-trombiták forráskritikája',
    autographAndPrimarySource:
      'Giuseppe Verdi teljes, 1870 - 1871-ben Sant\'Agatában megírt autográf partitúráját a milánói Archivio Storico Ricordi őrzi. Az Aida szövegkönyve Auguste Mariette francia egyiptológus vázlatából, Camille du Locle francia prózáján át Antonio Ghislanzoni olasz verseivel, Verdi szinte soronkénti dramaturgiai beleszólásával készült el.',
    editionMilestones: [
      {
        yearOrEra: '1871. dec. 24.',
        label: 'Kairói ősbemutató a Khedivial Operaházban',
        detail:
          'Giovanni Bottesini vezényelte az egyiptomi bemutatót (a porosz-francia háború miatt Párizsban rekedt díszletek miatt közel egy év késéssel), miközben Verdi Milánóban maradt a saját felügyeletével készülő olasz premierre.',
      },
      {
        yearOrEra: '1872. febr. 8.',
        label: 'Milánói Teatro alla Scala bemutató és az új „O patria mia” románc',
        detail:
          'A Scala-premierre Verdi személyesen irányította a próbákat, és Teresa Stolz számára megírta a III. felvonás új, szívbemarkoló románcát; az első nyomtatott zongorakivonatokat és partitúrát a milánói Casa Ricordi adta ki.',
      },
      {
        yearOrEra: '1871 - 1872',
        label: 'Az egyenes „Aida-trombiták” (trombe egiziane) megrendelése',
        detail:
          'Verdi kifejezetten a II. felvonás Diadalindulójához terveztetett Giuseppe Pelitti milánói hangszerkészítővel hosszú, egyenes, egyetlen szeleppel ellátott Asz- és H-hangolású trombitákat.',
      },
      {
        yearOrEra: '2016',
        label: 'The Works of Giuseppe Verdi kritikai összkiadás (Chicago / Ricordi)',
        detail:
          'A modern forráskritikai kiadás pontosította Verdi eredeti dinamikai jeleit (különösen a „Ritorna vincitor!” végén a „Numi, pietà” fohász halványuló pianissimo előírásait) a későbbi operaházi túlzásokkal szemben.',
      },
    ],
    interpretiveCrux:
      'A „Ritorna vincitor!” jelenet legfontosabb előadói próbája a két szélső végpont hiteles összekapcsolása egyetlen hétperces ívben: az elején a drámai spinto-szoprán szinte kiáltásszerű, zaklatott kitörése („L\'insana parola o Numi sperdete!”), a lezárásban viszont a f-moll „Numi, pietà” imádság szinte kamarazenei, áttetsző mezza voce lírája, amelyet Verdi szigorú piano- és portamento-jelzései tesznek lélektani remekművé.',
    laymanTakeaway:
      'Verdi annyira kényes volt az Aida legapróbb részleteire is, hogy külön hosszú, egyenes trombitákat gyártatott a Diadalindulóhoz, az első felvonás nagy áriájában pedig pontosan bejelölte, hol kell félelmetes erővel kitörni, és hol kell szinte suttogó imádságra halkulni!',
    citationIds: ['blaszkiewicz-2022', 'rothstein-2008'],
  },

  'brahms-hungarian-dances': {
    workId: 'brahms-hungarian-dances',
    headline:
      'A négykezes 1869-es Simrock-kiadás, Brahms saját zenekari hangszerelése (Nr. 1, 3, 10) és Martin Schmeling 5. tánca',
    autographAndPrimarySource:
      'Johannes Brahms eredetileg négykezes zongorára írta le a 21 Magyar táncot (WoO 1), négy füzetben (1 - 10. szám: 1869; 11 - 21. szám: 1880), amelyeket a berlini N. Simrock kiadó jelentetett meg. A sorozat példátlan anyagi és közönségsikert aratott, és a kéziratos tisztázatok egy része a bécsi Gesellschaft der Musikfreunde archívumában maradt fenn.',
    editionMilestones: [
      {
        yearOrEra: '1869',
        label: 'I. és II. füzet (Nr. 1 - 10) négykezes zongorára (N. Simrock)',
        detail:
          'Brahms tudatosan „feldolgozta” (gesetzt) megjelöléssel publikálta a sorozatot, jelezve, hogy 19. századi magyar népi és városi dallamokra (köztük az 5. tánc esetében Kéler Béla Bártfai emlék csárdására) támaszkodott.',
      },
      {
        yearOrEra: '1873 - 1874',
        label: 'Brahms saját zenekari hangszerelése az 1., 3. és 10. magyar tánchoz',
        detail:
          'A szerző mindössze három táncot hangszerelt meg saját kezűleg nagyzenekarra (köztük a Szalonban hallható g-moll 1. táncot), páratlan színgazdagsággal és áttetsző fafúvós-vonós egyensúllyal.',
      },
      {
        yearOrEra: '1880 - 1881',
        label: 'Dvořák, Albert Parlow és Martin Schmeling zenekari hangszerelései',
        detail:
          'A többi táncot Brahms jóváhagyásával kortársai hangszerelték: Antonín Dvořák a 17 - 21. számokat, a világhírű 5. (eredetileg fisz-moll, zenekaron g-moll) táncot pedig Albert Parlow (1876) és legnépszerűbb koncertverziójában Martin Schmeling (1880-as évek) ültette át nagyzenekarra.',
      },
    ],
    interpretiveCrux:
      'Kevesen tudják, hogy a koncerttermekben leggyakrabban játszott 5. magyar tánc zenekari partitúrája nem Brahms saját hangszerelése, hanem Martin Schmeling (vagy Albert Parlow) fél hanggal feljebb, fisz-mollból g-mollba transzponált átirata! Emellett a kottában sűrűn váltakozó Poco sostenuto, Vivace és In tempo feliratok csak élő magyaros rubatóval és hirtelen tempóváltásokkal kelnek igazán életre.',
    laymanTakeaway:
      'Brahms eredetileg két zongoristának, négykezesre írta meg a Magyar táncokat, és csak hármat (köztük az 1. táncot) hangszerelt meg ő maga zenekarra! A mindenki által ismert 5. magyar tánc zenekari változata valójában egy későbbi átirat, fél hanggal magasabb hangnemben, de pont ez tette a koncerttermek egyik legnagyobb slágerévé.',
    citationIds: ['platt-2012', 'frisch-2003'],
  },

  'beethoven-sym5': {
    workId: 'beethoven-sym5',
    headline:
      'A berlini autográf, az 1808-as négyórás ősbemutató, a Scherzo-ismétlés vitája és Nikisch 1913-as első teljes lemeze',
    autographAndPrimarySource:
      'Ludwig van Beethoven V. (c-moll) szimfóniájának (op. 67) autográf partitúráját a berlini Staatsbibliothek (Preußischer Kulturbesitz, Mus. ms. autogr. Beethoven Mendelssohn 8) őrzi, az első nyomtatott szólamkiadás pedig 1809 áprilisában jelent meg a lipcsei Breitkopf & Härtel kiadónál. A művön Beethoven 1804 és 1808 között, számos vázlatfüzeten át dolgozott.',
    editionMilestones: [
      {
        yearOrEra: '1808. dec. 22.',
        label: 'A legendás bécsi akadémia a Theater an der Wienben',
        detail:
          'Egyetlen fűtetlen, négyórás esten hangzott el először az V. és a VI. (Pastorale) szimfónia, a IV. zongoraverseny és a Karfantázia; az V. szimfónia ekkor még „Nr. 6” sorszámmal szerepelt a műsoron.',
      },
      {
        yearOrEra: '1809 / 1826',
        label: 'Breitkopf & Härtel szólamkiadás (1809) és első teljes partitúra (1826)',
        detail:
          'A nyomtatott partitúrába két extra, a Scherzo megismétlésekor keletkezett „felesleges” ütem került, amelyekről Beethoven 1810-ben levélben kérte a kiadót, hogy töröljék őket, ám a korrekció csak 1846-ban, Felix Mendelssohn fellépésére vált általánossá.',
      },
      {
        yearOrEra: '1913. nov.',
        label: 'Arthur Nikisch és a Berlini Filharmonikusok történelmi lemezfelvétele',
        detail:
          'Az V. szimfónia lett a zenetörténet legelső olyan teljes szimfóniája, amelyet akusztikus tölcsérrel hangfelvételre (HMV 78-as lemezekre) rögzítettek.',
      },
      {
        yearOrEra: '1999',
        label: 'Jonathan Del Mar kritikai Bärenreiter-urtext kiadása',
        detail:
          'A modern forráskritika megtisztította a partitúrát a 19. századi hangszerelési beavatkozásoktól (például a fagott kontra kürt kérdése az I. tétel visszatérésében) és hitelesítette Beethoven saját, gyors metronómszámait.',
      },
    ],
    interpretiveCrux:
      'Az V. szimfónia két leghíresebb forráskritikai kérdése Beethoven 1817-ben közölt rendkívül gyors metronómszámainak (I. tétel: fél = 108!) követése, valamint az I. tétel visszatérésében a melléktéma bevezető kürtszólamának hangszerelése (a kéziratban még fagott játszotta a korabeli natúrkürt korlátai miatt, ma sok karmester visszatér az eredeti fagotthoz vagy kürtre cseréli). A III. tétel nagy ABABA ismétlésének kérdése szintén izgalmas karmesteri döntés.',
    laymanTakeaway:
      'Az V. szimfónia ősbemutatóján egy dermesztően hideg bécsi színházban négy órán át hallgatta a közönség Beethoven vadonatúj remekműveit! A kottában ráadásul egy nyomdahiba miatt két felesleges ütem évtizedekig benne maradt a harmadik tételben, amíg Mendelssohn ki nem gyomlálta.',
    citationIds: ['kolkowski-2015', 'comen-2018', 'rosen-1977'],
  },

  'beethoven-egmont': {
    workId: 'beethoven-egmont',
    headline:
      'Az 1810-es bécsi Burgtheater-kísérőzene, a berlini autográf és a Győzelmi szimfónia (Siegessymphonie) kettős élete',
    autographAndPrimarySource:
      'Beethoven Egmont-kísérőzenéjének (op. 84) tíz tételéből az autográf nyitánykéziratot a berlini Staatsbibliothek őrzi (1809 - 1810). A művet a bécsi Hoftheater (Burgtheater) igazgatósága rendelte meg Johann Wolfgang von Goethe 1788-as tragédiájának felújításához, az első nyomtatott szólamkiadást pedig a lipcsei Breitkopf & Härtel adta ki 1810 végén (a teljes partitúra 1831-ben jelent meg).',
    editionMilestones: [
      {
        yearOrEra: '1810. jún. 15.',
        label: 'Ősbemutató a bécsi Burgtheaterben',
        detail:
          'Beethoven Goethéhez írt levelében őszinte lelkesedéssel vallotta, hogy „pusztán az Ön művei iránti szeretetből” vállalta a kísérőzene megírását; a bemutatón a nyitány azonnal elhomályosította a többi számot.',
      },
      {
        yearOrEra: '1810 - 1812',
        label: 'Breitkopf & Härtel első kiadás (nyitány és zongorakivonat)',
        detail:
          'A nyitány önálló koncertdarabként villámgyorsan bekerült Európa zenekarainak repertoárjába, miközben a teljes, szopránszólós és narrátoros kísérőzene ritkábban hangzott el.',
      },
      {
        yearOrEra: '1956. okt. - dec.',
        label: 'Történelmi utóélet: az 1956-os magyar forradalom szimbóluma',
        detail:
          'A nyitány F-dúr „Győzelmi szimfónia” kódája (amely a dráma végén, Egmont kivégzése után önálló 10. tételként is visszatér) 1956 őszén Magyarországon történelmi szabadságjelképpé emelkedett.',
      },
    ],
    interpretiveCrux:
      'A nyitány kulcspillanatát a 279 - 286. ütemek halálcsendje jelenti: a tragikus f-moll lefejezés-akkordok után két fájdalmas fafúvós sóhaj hallatszik, majd a semmiből (pianissimo) indul meg a fokozódó crescendo az F-dúr Siegessymphonie (piccolo- és rézfúvós-robbanás) felé. A nagy karmesterek (Kurt Masur, Andrés Orozco-Estrada, Ferencsik János) éppen ennek a csendnek a lélektani feszültségével döntenek a mű erejéről.',
    laymanTakeaway:
      'Beethoven eredetileg egy teljes tízrészes színházi kísérőzenét írt Goethe Egmont-drámájához, de a 9 perces nyitány egyetlen sűrített drámába foglalja az egész történetet: a nyitó spanyol udvari tánc súlyát, a hős küzdelmét, a halál csendjét és a végén kirobbanó szabadság-diadalt!',
    citationIds: ['comen-2018', 'rosen-1977'],
  },

  'mozart-eine-kleine': {
    workId: 'mozart-eine-kleine',
    headline:
      'Mozart 1787-es Werkverzeichnis-bejegyzése, az eltűnt második menüett rejtélye és az 1827-es posztumusz őskiadás',
    autographAndPrimarySource:
      'Wolfgang Amadeus Mozart 1787. augusztus 10-én, a Don Giovanni komponálása közben jegyezte be saját műjegyzékébe (Verzeichnüss aller meiner Werke) az „Eine kleine Nachtmusik” című G-dúr szerenádot (K. 525), két hegedűre, brácsára és basszusra (cselló és nagybőgő). Az autográf kézirat sokáig magánkézben lappangott, ma egy németországi magángyűjtemény (illetve a 1955-ös Bärenreiter fakszimile) révén ismert a kutatás számára.',
    editionMilestones: [
      {
        yearOrEra: '1787. aug. 10.',
        label: 'Mozart saját műjegyzéke: eredetileg ÖT tétel!',
        detail:
          'Mozart bejegyzése öt tételt sorol fel: „Allegro - Menuett und Trio - Romance - Menuett und Trio, und Finale”. Az autográf kéziratból azonban az első Menüettet tartalmazó lapokat később valaki kitépte.',
      },
      {
        yearOrEra: '1827',
        label: 'Posztumusz első nyomtatott kiadás (Johann André, Offenbach)',
        detail:
          'Mozart özvegye, Constanze 1799-ben eladta a kéziratokat Johann André kiadónak; a K. 525 csak 36 évvel Mozart halála után, 1827-ben jelent meg nyomtatásban, immár a ma ismert négytételes alakjában.',
      },
      {
        yearOrEra: '1964',
        label: 'Neue Mozart-Ausgabe (NMA IV/12/6) kritikai kiadás',
        detail:
          'A salzburgi összkiadás tisztázta a „Bassi” szólam kettős (vonósötös kontra kamara-vonószenekar) előadhatóságát és visszaállította Mozart pontos artikulációs íveit.',
      },
    ],
    interpretiveCrux:
      'A K. 525 két nagy előadói dilemmája a kéziratos „Bassi” feliratból és a műfajból fakad: kamarazeneként öt szólistával (vonósnégyes + nagybőgő, mint a Gewandhaus-Quartett felvételén) vagy kisebb vonószenekarral (mint Sir Colin Davisnél) szólaljon-e meg, illetve megpróbáljuk-e pótolni a kitépett első menüettet (a K. 498a zongoraszonátából való próbálkozásokat a modern kutatás vitatja).',
    laymanTakeaway:
      'A világhírű Kis éji zene eredetileg öt tételből állt, de a kéziratból valaki kitépte a második tétel (az első Menüett) kottalapjait! Ráadásul Mozart életében talán soha nem is nyomtatták ki: csak 36 évvel a halála után jelent meg először kottában.',
    citationIds: ['bakulina-2017', 'rosen-1977'],
  },

  'mozart-zauberflote-overture': {
    workId: 'mozart-zauberflote-overture',
    headline:
      'A berlini autográf utolsó kottalapjai (1791. szept. 28.) és a Clementi-téma fúga-szonátaformája',
    autographAndPrimarySource:
      'A varázsfuvola (Die Zauberflöte, K. 620) teljes autográf partitúráját a berlini Staatsbibliothek őrzi. Mozart saját műjegyzéke szerint a nyitányt és a Papok indulóját írta meg legutoljára, mindössze két nappal az ősbemutató előtt, 1791. szeptember 28-án; a korai kiadások között Nikolaus Simrock bonni teljes partitúrája (1814) játszott kulcsszerepet.',
    editionMilestones: [
      {
        yearOrEra: '1791. szept. 28. - 30.',
        label: 'A nyitány befejezése és a bécsi ősbemutató (Theater auf der Wieden)',
        detail:
          'Mozart két nappal a premier előtt fejezte be a nyitányt, majd 1791. szeptember 30-án személyesen a csembaló mellől vezényelte az előadást Emanuel Schikaneder külvárosi színházában.',
      },
      {
        yearOrEra: '1781 - 1791',
        label: 'Muzio Clementi B-dúr szonátájának (op. 24 Nr. 2) motívumrokonsága',
        detail:
          'A nyitány Allegro fúgatémája feltűnően hasonlít Clementi 1781-es B-dúr zongoraszonátájának témájára, amelyet Clementi Mozarttal közös bécsi zongoraversenyén is játszott; Clementi később büszkén rá is nyomtatta saját kiadására a párhuzamot.',
      },
      {
        yearOrEra: '1970',
        label: 'Neue Mozart-Ausgabe (NMA II/5/19, szerk. Gernot Gruber és Alfred Orel)',
        detail:
          'A kritikai kiadás hitelesen helyreállította a nyitány Esz-dúr hármas akkordjainak pontos dinamikai és ritmikai arányait, valamint a pozanok (harsonák) eredeti szakrális szerepét.',
      },
    ],
    interpretiveCrux:
      'A nyitány középpontjában az Adagio ünnepélyes, szabadkőműves hármas akkordjainak (először egyedül, majd középen háromszor hármas fúvós-kórusként) és a szikrázóan könnyed, fugato-indítású Allegro szonátaformának az aránya áll: a karmesternek (mint Tarmo Peltokoski fürge, vagy Benjamin Zander tágasabb olvasatában) egyszerre kell megőriznie a templomi fenséget és a vígjátéki szellemességet.',
    laymanTakeaway:
      'Mozart mindössze két nappal A varázsfuvola bemutatója előtt fejezte be a nyitányt! A gyors fúgatémája ráadásul kísértetiesen hasonlít vetélytársa, Clementi egyik zongoradarabjára, amit Mozart valószínűleg egy tíz évvel korábbi közös bécsi „zongorapárbajukról” őrzött meg zseniális memóriájában.',
    citationIds: ['bakulina-2017', 'durand-2017'],
  },

  'mozart-zauberflote-queen': {
    workId: 'mozart-zauberflote-queen',
    headline:
      'Josepha Hofer hangjára szabott F6-os csúcshangok, a berlini autográf és a „Der Hölle Rache” artikulációs forráskritikája',
    autographAndPrimarySource:
      'Az Éj királynője II. felvonásbeli bosszúáriája (Nr. 14, „Der Hölle Rache kocht in meinem Herzen”) Mozart 1791-es berlini autográf partitúrájában maradt fenn. Mozart a szólamot pontosan sógornője, Josepha Hofer (szül. Weber) kivételesen magas, könnyed koloratúrszopránjára szabta, aki 1791. szeptember 30-án az ősbemutatón énekelte el először a szerepet.',
    editionMilestones: [
      {
        yearOrEra: '1791. szept. 30.',
        label: 'Josepha Hofer ősbemutatója Bécsben',
        detail:
          'Mozart sógornője könnyedén ugrotta meg a négy darab háromvonalas F6 csúcshangot, és a szerep az opera első pillanatától szenzációt keltett Bécsben.',
      },
      {
        yearOrEra: '1791 - 1814',
        label: 'Korai bécsi zongorakivonatok és a Simrock-partitúra',
        detail:
          'A 19. század eleji kiadásokban és operaházi hagyományban elterjedt a koloratúrák túlzott, cirkuszi lassítása és díszítése; a modern forráskritika visszahozta Mozart eredeti, szélsebes „Allegro assai” drámaiságát.',
      },
      {
        yearOrEra: '1970',
        label: 'Neue Mozart-Ausgabe (NMA II/5/19) staccato- és ékjeleinek tisztázása',
        detail:
          'Az urtext kiadás pontosan megkülönbözteti a kézirat éles staccato pontjait a kötött (legato) skálafutamoktól, amelyek együtt adják a bosszúária szikrázó, szinte hisztérikus kifejezőerejét.',
      },
    ],
    interpretiveCrux:
      'A bosszúária igazi forráskritikai és énekesi kihívása, hogy Mozart „Allegro assai” tempót írt elő d-mollban: nem hideg ékszerdoboz-akrobatikáról van szó, hanem egy anya hatalomféltő dühkitöréséről. A nagy Éj királynői (köztük Miklósa Erika és Diana Damrau) úgy tartják tűpontosnak a magas F6-os staccatókat, hogy közben minden szótagban hallható marad a színpadi düh és a drámai fenyegetés.',
    laymanTakeaway:
      'Mozart ezt a félelmetesen magas áriát kifejezetten a saját sógornője, Josepha Hofer elképesztő hangterjedelmére írta 1791-ben! A kotta azt mutatja, hogy Mozart nem öncélú „magashang-versenyt”, hanem egy villámgyors, lobogó haragú drámai kitörést képzelt el.',
    citationIds: ['durand-2017', 'rosen-1977'],
  },

  'handel-water-music': {
    workId: 'handel-water-music',
    headline:
      'Elveszett autográf, az 1717-es Daily Courant beszámoló, Walsh 1733-as nyomata és a három szvit (HWV 348 - 350) sorrendje',
    autographAndPrimarySource:
      'Georg Friedrich Händel Vízizenéjének (Water Music, HWV 348 - 350) autográf kézirata elveszett. A mű leghitelesebb forrásai az 1717. július 19-i londoni Daily Courant korabeli újságbeszámolója, Friedrich Bonet porosz követ jelentése, a korai 18. századi kéziratos másolatok (köztük a Newman Flower-gyűjtemény), valamint John Walsh 1733-as első nyomtatott zenekari kiadása.',
    editionMilestones: [
      {
        yearOrEra: '1717. júl. 17.',
        label: 'A temzei királyi vízi ünnepély (I. György király)',
        detail:
          'A korabeli sajtó szerint mintegy 50 zenész játszott egy külön uszályon a királyi bárka mellett Whitehalltól Chelsea-ig; a király annyira elragadtatva hallgatta a zenét, hogy vacsora előtt és után is háromszor megismételtette.',
      },
      {
        yearOrEra: '1733 / 1743',
        label: 'John Walsh londoni szólam- és billentyűs kiadásai',
        detail:
          'Walsh 1733-as kiadása vegyes sorrendben közölte a tételeket, ami évszázadokra vitát indított arról, hogyan tagolódott a zene az eredeti esti és éjszakai folyami út alatt.',
      },
      {
        yearOrEra: '1922 / 1962',
        label: 'Hamilton Harty modern szvitje kontra a Hallische Händel-Ausgabe (HWV 348 - 350)',
        detail:
          'Míg a 20. század elején Hamilton Harty romantikus nagyzenekari átirata uralta a koncerttermeket, a Hallische Händel-Ausgabe (Hans Ferdinand Redlich, 1962) és a historikus régizene visszaállította a hangnem és hangszerelés szerinti három szvitet (F-dúr kürtökkel, D-dúr trombitákkal, G-dúr fuvolákkal).',
      },
    ],
    interpretiveCrux:
      'Mivel az eredeti 1717-es tételsorrend nem maradt fenn, a mai előadók (mint a korabeli hangszereken játszó Finnish Baroque Orchestra és az Akademie für Alte Musik Berlin) a modern háromszvites hangnemi rendet (F-dúr - D-dúr - G-dúr) követik, vagy a D-dúr trombitás és G-dúr fuvolás tételeket váltogatva idézik meg a szabadtéri folyami hangzás és a vacsora közbeni bensőségesebb kamarazene kontrasztját.',
    laymanTakeaway:
      'Händel eredeti kézirata sajnos elveszett, de a korabeli londoni újság pontosan megírta: I. György királynak annyira tetszett az ötvenfős uszályzenekar játéka a Temzén, hogy vacsora előtt és után háromszor is eljátszatta velük az egészet! A zenetudósok a hangszerek és hangnemek alapján rakták rendbe a ma ismert három szvitet.',
    citationIds: ['willner-1996', 'harnoncourt-1989'],
  },

  'strauss-till-eulenspiegel': {
    workId: 'strauss-till-eulenspiegel',
    headline:
      'Az 1895-ös autográf, a „rondóformában” alcím, a kiadói nyugta és Strauss titkos ceruzás programjegyzetének felfedezése',
    autographAndPrimarySource:
      'Richard Strauss Till Eulenspiegel vidám csínyjei (op. 28) szimfonikus költeményének autográf partitúráját 1895. május 6-án fejezte be Münchenben (a kézirat a párizsi Bibliothèque nationale de France gyűjteményébe került). Az első nyomtatott partitúrát a müncheni Joseph Aibl Verlag adta ki még 1895 őszén, közvetlenül Franz Wüllner 1895. november 5-i kölni ősbemutatója előtt.',
    editionMilestones: [
      {
        yearOrEra: '1895. máj. 6. / nov. 5.',
        label: 'A partitúra befejezése és a kölni ősbemutató (Franz Wüllner)',
        detail:
          'Strauss a bemutató karmesterének híresen megtagadta a részletes program leírását: „Hadd törjék maguk a fejüket azon, milyen csínyeket követett el a csavargó!”',
      },
      {
        yearOrEra: '1895. okt. 17.',
        label: 'Joseph Aibl Verlag első kiadása („Régi csavargó-módra, rondóformában”)',
        detail:
          'A nyomtatott partitúra csak a rejtélyes alcímet és két zenei karaktert említ, miközben a karmesteri bejegyzések nélküli forma maga is zseniálisan szigorú szonátarondó.',
      },
      {
        yearOrEra: '1903 - 1909',
        label: 'Wilhelm Mauke és Strauss saját ceruzás partitúrajegyzetei',
        detail:
          'Egy példányba Strauss évekkel később mégis beírta ceruzával a 23 apró történet-címkét („Egyszer volt...”, „Piacon szétugratja a kofákat”, „Papi csuhában”, „Bíróság”, „Akasztófa”, „Epilógus”), amelyek ma a koncertkalauzok hiteles forrásai.',
      },
    ],
    interpretiveCrux:
      'A mű előadástörténetének kettős kulcsa a kottahű virtuozitás és a színházi humor egyensúlya: a nyitó F-dúr szólókürt-téma ritmikailag aszimmetrikus, eltolt súlyú frázisa (6/8-ban háromszor elcsúszó hangsúlyokkal!) és a D-klarinét (ma gyakran Esz-klarinéton játszva) sikolya a bírósági ítéletnél csak akkor működik igazán, ha a zenekar borotvaéles pontossággal, mégis csibészes szabadsággal játszik.',
    laymanTakeaway:
      'Richard Strauss eleinte szándékosan titkolta, melyik zenekari pillanat pontosan melyik csínyt ábrázolja, mondván: „találja ki a közönség!” Évekkel később azonban egy kottapéldányba mégis beírta ceruzával a kis történetcímkéket a piaci felfordulástól az akasztófáig, így ma pontosan követhetjük Till minden kalandját!',
    citationIds: ['macneil-2010', 'omt-sonata-theory'],
  },

  'corelli-op6-4': {
    workId: 'corelli-op6-4',
    headline:
      'Az 1714-es amszterdami Estienne Roger őskiadás és a római 1680-as évekbeli előadási gyakorlat forráskritikája',
    autographAndPrimarySource:
      'Arcangelo Corelli 12 Concerto grossójának (op. 6, benne a D-dúr Nr. 4) autográf kézirata nem maradt fenn; az első és legfőbb hiteles forrás az 1714-ben, egy évvel Corelli halála után Amszterdamban, Estienne Roger nyomdájában megjelent posztumusz első kiadás (Concerti Grossi con duoi Violini e Violoncello di Concertino obligati e duoi altri Violini, Viola e Basso di Concerto Grosso ad arbitrio).',
    editionMilestones: [
      {
        yearOrEra: '1682 - 1712',
        label: 'A római paloták (Pamphili, Ottoboni, Krisztina királynő) koncertgyakorlata',
        detail:
          'Georg Muffat 1682-es római beszámolója igazolja, hogy Corelli már évtizedekkel a nyomtatás előtt hatalmas római vonószenekarokkal játszotta és tökéletesítette concerto grossóit.',
      },
      {
        yearOrEra: '1714',
        label: 'Estienne Roger amszterdami első kiadása (Opera Sesta)',
        detail:
          'Corelli élete utolsó éveiben saját maga rendezte sajtó alá a 12 darabot (az első nyolc templomi, a 9 - 12. kamarai concerto); a D-dúr Nr. 4 az egész sorozat egyik legünnepibb, nyitó Adagio - Allegro tételpárral indító darabja.',
      },
      {
        yearOrEra: '1891 / 1978',
        label: 'Joachim József és Friedrich Chrysander kiadása, majd a historikus kritikai összkiadás',
        detail:
          'A 19. századi romantikus vonóshangzástól a 20. század végi Rudolf Bossard-féle kritikai kiadásig (Historisch-kritische Gesamtausgabe) és a korabeli bélhúros együttesekig tisztult le újra Corelli áttetsző római hangképe.',
      },
    ],
    interpretiveCrux:
      'Az 1714-es címlap „ad arbitrio” (tetszés szerint) megjelölése elárulja Corelli zseniális rugalmasságát: a két hegedűből és csellóból álló concertino magától is teljes, a ripieno zenekar pedig a pár fős kamaracsoporttól a több tucat vonóst és teorba-csembaló continuót felvonultató római dísztermi együttesig szabadon skálázható. A lassú Adagio tételekben az előadóktól elvárt korabeli improvizált díszítés adja meg az egyes felvételek egyéni varázsát.',
    laymanTakeaway:
      'Corelli évtizedeken át csiszolgatta és játszotta a római palotákban az op. 6-os concertóit, mielőtt halála előtt sajtó alá rendezte volna őket! A kotta címlapjára ráadásul azt írta, hogy a kísérőzenekar mérete szabadon alakítható: kis szobában néhány vonóssal, ünnepi palotában hatalmas zenekarral is tökéletesen működik.',
    citationIds: ['grebneva-2018', 'allsop-1999', 'harnoncourt-1989'],
  },

  'purcell-dido-lament': {
    workId: 'purcell-dido-lament',
    headline:
      'Elveszett autográf, az 1689-es Chelsea-szövegkönyv, a 18. századi Tenbury-kézirat és a continuo-realizáció szabadsága',
    autographAndPrimarySource:
      'Henry Purcell Dido és Aeneas (Z. 626) című operájának saját kezű autográf partitúrája nem maradt fenn. Az 1689 körüli londoni (Chelsea, Josias Priest lánynevelő intézete) előadásról nyomtatott librettó maradt fenn, míg a legfontosabb fennmaradt zenekari kottamásolat (a híres Tenbury-kézirat, ma az oxfordi Bodleian Library gyűjteményében) közel nyolcvan évvel később, 1775 körül készült.',
    editionMilestones: [
      {
        yearOrEra: '1689 körül',
        label: 'Chelsea-i szövegkönyv (Nahum Tate librettója)',
        detail:
          'A Josias Priest chelsea-i leányiskolájának bemutatójára nyomtatott szövegkönyv megőrizte a teljes prológust és a II. felvonás zárókórusát, amelyek zenéje elveszett, míg Dido III. felvonásbeli siráma hiánytalanul fennmaradt a másolatokban.',
      },
      {
        yearOrEra: '1775 - 1785 körül',
        label: 'A Tenbury- (Bodleian) és a Tatton Park-kéziratok',
        detail:
          'A két fő 18. századi másolat apró ritmikai és díszítési eltérésekkel őrizte meg a „Thy hand, Belinda” recitatívót és a „When I am laid in earth” passacagliát, számozatlan basso continuo vonallal.',
      },
      {
        yearOrEra: '1889 / 1979',
        label: 'Purcell Society összkiadás és Margaret Laurie kritikai revíziója (Novello)',
        detail:
          'A modern forráskritika megtisztította a partitúrát a 19. századi szimfonikus romantikus betoldásoktól, visszaadva a négyes barokk vonóskar és a rugalmas continuo-hangszerek áttetsző eredetijét.',
      },
    ],
    interpretiveCrux:
      'Mivel sem autográf, sem 17. századi nyomtatott partitúra nem maradt fenn, az előadók élő művészi döntése a basso continuo hangszerezése (csembaló, teorb, barokk gitár, viola da gamba), a recitativo szabad deklamációs ritmikája, valamint az ária két nagy szövegszakaszának barokk díszítése. Kate Lindsey és William Christie sötétebb, színpadias drámája, illetve Anna Dennis és a Voices of Music áttetsző kamarazenei olvasata egyaránt hiteles választ ad erre a nyitott forráshelyzetre.',
    laymanTakeaway:
      'Purcell eredeti kézirata sajnos elveszett, így Dido sirámát egy közel száz évvel később lemásolt kottából ismerjük! Mivel a kíséretet csak egyetlen mély vonal jelöli, minden barokk együttes szabadon döntheti el, mennyi lanttal, csembalóval és finom díszítéssel kíséri Dido utolsó búcsúját.',
    citationIds: ['ockelford-2009', 'shea-2020', 'harnoncourt-1989'],
  },

  'rossini-barber-overture': {
    workId: 'rossini-barber-overture',
    headline:
      'A bolognai autográf, két korábbi komoly opera újrahasznosított nyitánya és a Zedda-féle kritikai urtext',
    autographAndPrimarySource:
      'Gioachino Rossini A sevillai borbély (1816) című operájának autográf partitúrája a bolognai Museo internazionale e biblioteca della musica gyűjteményében őrződik, ám az eredeti kéziratból hiányzik maga a nyitány: Rossini az 1816. február 20-i római ősbemutató szűk határideje miatt először más nyitányt, majd röviddel később saját korábbi komoly operáinak (Aureliano in Palmira, 1813; Elisabetta, regina d\'Inghilterra, 1815) E-dúr nyitányát kapcsolta végleg az operához.',
    editionMilestones: [
      {
        yearOrEra: '1813 / 1815',
        label: 'A nyitány előélete: Aureliano in Palmira és Elisabetta',
        detail:
          'Az eredetileg Esz-dúrban (Aureliano), majd E-dúrban (Elisabetta, a nápolyi San Carlo zenekarára áthangszerelve) bemutatott nyitány tökéletesen működött a vígoperai kontextusban is.',
      },
      {
        yearOrEra: '1816',
        label: 'Római ősbemutató (Teatro Argentina) és korai olasz kéziratos szólamok',
        detail:
          'A nyitány gyorsan elválaszthatatlanná vált A sevillai borbélytól, de a 19. századi kereskedelmi kiadások (Ricordi, Breitkopf) súlyosbították a rézfúvós- és ütőhangszeres apparátust.',
      },
      {
        yearOrEra: '1969 / 2008',
        label: 'Alberto Zedda (Ricordi) és a Fondazione Rossini kritikai kiadásai',
        detail:
          'Alberto Zedda forráskritikai munkája megtisztította a partitúrát a 19. századi hozzáadott harsonáktól és nehézkes dinamikáktól, visszaadva Rossini karcsú, csípős, fürge fafúvós- és vonóshangzását.',
      },
    ],
    interpretiveCrux:
      'A kritikai kiadás megmutatta, hogy Rossini eredeti zenekara sokkal karcsúbb, fürgébb és kamarazeneibb volt, mint a késő 19. századi nagyoperai hagyomány. Diego Fasolis és az I Barocchisti korhű 1816-os hangszeres előadása, valamint Alessandro Bonato és az Arena di Verona modern nagyzenekari olvasata pontosan ezt a két évszázados előadástörténeti ívet állítja párhuzamba.',
    laymanTakeaway:
      'Rossini olyan gyorsan írt operát, hogy A sevillai borbély világhírű nyitányát valójában két korábbi, komoly operájából mentette át! A modern kottakutatók ráadásul megtisztították a partitúrát a későbbi túl harsány kiegészítésektől, így ma újra hallhatjuk az 1816-os, sziporkázóan könnyed eredetit.',
    citationIds: ['rothstein-2008', 'milella-2022', 'pipas-2025'],
  },

  'bizet-carmen-overture-habanera': {
    workId: 'bizet-carmen-overture-habanera',
    headline:
      'A párizsi BnF-autográf, a 13-szor átírt belépőária, Sebastián Iradier „El Arreglito” forrása és az Oeser- vs. Choudens-kiadás',
    autographAndPrimarySource:
      'Georges Bizet 1874 - 1875-ös autográf partitúrája és a párizsi Opéra-Comique ősbemutatójának eredeti próbakönyvei a párizsi Bibliothèque nationale de France (BnF) gyűjteményében maradtak fenn. A korabeli források tanúsága szerint Bizet a primadonna, Célestine Galli-Marié kérésére több mint tucatszor írta újra Carmen belépőjét, mielőtt a kubai ritmusú Habanera megszületett.',
    editionMilestones: [
      {
        yearOrEra: '1863 körül / 1875',
        label: 'Sebastián Iradier „El Arreglito” és a Habanera megszületése',
        detail:
          'Bizet kezdetben népdalnak hitte a baszk zeneszerző, Sebastián Iradier Párizsban kiadott habanera-dalát; amikor megtudta a szerző nevét, becsületesen megjegyzést illesztett a kottába, miközben harmóniailag és drámailag teljesen újjáalkotta a dallamot.',
      },
      {
        yearOrEra: '1875. márc. 3. / jún.',
        label: 'Az Opéra-Comique bemutatója és a korai Choudens-zongorakivonat',
        detail:
          'Bizet még maga ellenőrizte az 1875-ös Choudens-zongorakivonatot, de korai halála (1875. június 3.) miatt a teljes zenekari partitúra nyomtatását már nem élte meg; Ernest Guiraud 1875 őszén a bécsi bemutatóra énekelt recitatívókkal váltotta fel az eredeti prózai dialógusokat.',
      },
      {
        yearOrEra: '1964 / 2013',
        label: 'Fritz Oeser (Bärenreiter) és Richard Langham Smith / Paul Prévost kritikai kiadásai',
        detail:
          'A modern Carmen-filológia gondosan elválasztja Bizet saját 1875-ös párizsi próbajavításait Guiraud posztumusz változtatásaitól, pontosítva a Habanera agogikai, pizzicato- és kórusbelépési részleteit.',
      },
    ],
    interpretiveCrux:
      'Mivel Bizet mindössze három hónappal az ősbemutató után meghalt, a Carmen a 19. századi operairodalom egyik legbonyolultabb kiadástörténetű műve (prózai dialógusok vs. Guiraud-recitatívók). Maga a Habanera azonban Bizet saját kezű, véglegesített remekműve, amelyben az énekesnő szabad rubatója, a d-moll és D-dúr modális fényváltás és a cselló-ostinato feszes pulzusa közötti egyensúly dönti el a karakter varázsát.',
    laymanTakeaway:
      'Bizet a legenda szerint tizenháromszor írta újra Carmen belépőjét, mert a főszereplő énekesnőnek egyik sem tetszett, míg végül egy kubai táncdalból megszületett a Habanera! Amikor Bizet megtudta, hogy az alaptéma nem népdal, hanem Sebastián Iradier szerzeménye, becsületesen beleíratta a kottába a nevét.',
    citationIds: ['robin-2020', 'blaszkiewicz-2022', 'omt-modal-mixture'],
  },

  'beethoven-sym9': {
    workId: 'beethoven-sym9',
    headline:
      'A berlini autográf (UNESCO Világemlékezet), az 1826-os Schott-elsőkiadás és Beethoven vitatott metronómszámai',
    autographAndPrimarySource:
      'Ludwig van Beethoven IX. szimfóniájának (op. 125, 1822 - 1824) autográf partitúrája főként a berlini Staatsbibliothek zu Berlin gyűjteményében (kisebb részei a bonni Beethoven-Hausban és a párizsi BnF-ben) maradt fenn, és 2001-ben a világ első zeneműveként felkerült az UNESCO Világemlékezet (Memory of the World) listájára.',
    editionMilestones: [
      {
        yearOrEra: '1824. máj. 7.',
        label: 'Bécsi ősbemutató (Kärntnertortheater) és másolati bemutatópartitúra',
        detail:
          'A már teljesen süket Beethoven személyes jelenlétében, Michael Umlauf gyakorlati irányításával hangzott el először a mű; a másolati szólamok és a londoni Filharmóniai Társaságnak küldött példány fontos eltéréseket is rögzít.',
      },
      {
        yearOrEra: '1826',
        label: 'B. Schott\'s Söhne első nyomtatott partitúrája (Mainz) és Beethoven metronómjelzései',
        detail:
          'A mainzi Schott kiadó 1826 augusztusában jelentette meg az első teljes partitúrát, röviddel később pedig Beethoven unokaöccsével, Karllal közösen véglegesítette a szimfónia híres, élénk metronómszámait.',
      },
      {
        yearOrEra: '1996 / 2005',
        label: 'Jonathan Del Mar (Bärenreiter) és a Beethoven-Haus kritikai urtext kiadásai',
        detail:
          'Jonathan Del Mar több száz elírást, dinamikai és artikulációs eltérést javított ki a 19. századi Breitkopf-kiadáshoz képest, többek között a kontrafagott, a harsonák és a finálé tempóváltásainak pontos szövegét.',
      },
    ],
    interpretiveCrux:
      'A IX. szimfónia legnagyobb forráskritikai vitája máig Beethoven 1826-os metronómszámai körül zajlik (Marten Noorduin, 2020): különösen a III. tétel Adagio molto e cantabile (negyed = 60) és a IV. tétel Alla Marcia (pontozott negyed = 84) tűnt a késő romantikus hagyományban túl gyorsnak, sőt sokan egykor elírásnak vagy hibás metronómnak vélték. A modern kutatás azonban igazolta, hogy a korhű hangszeres együttesekkel (mint Jordi Savall) ezek a tempók természetesen és drámai erővel működnek.',
    laymanTakeaway:
      'Beethoven IX. szimfóniájának kézirata volt a történelem legelső zeneműve, amely felkerült az UNESCO Világemlékezet listájára! A karmesterek máig szenvedélyesen vitatkoznak a 1826-ban megadott metronómszámokon, és a Szalonban Orozco-Estrada és Jordi Savall felvételén a saját füleddel hallhatod a különbséget.',
    citationIds: ['noorduin-2020', 'stayer-1995', 'rosen-1977', 'caplin-2010'],
  },

  'verdi-nabucco-va-pensiero': {
    workId: 'verdi-nabucco-va-pensiero',
    headline:
      'A milánói Ricordi-autográf, Roger Parker 1988-as kritikai kiadása és a Risorgimento-legenda forráskritikája',
    autographAndPrimarySource:
      'Giuseppe Verdi 1841 őszén befejezett Nabucco-autográfja a milánói Archivio Storico Ricordi gyűjteményében maradt fenn. A kézirat tanúsága szerint Verdi rendkívül pontos dinamikai íveket („sotto voce”, „con dolore”, a „O mia patria” hirtelen forte kitörése és az elhaló Fisz-dúr zárlat) írt elő a III. felvonásbeli rabszolgakórushoz.',
    editionMilestones: [
      {
        yearOrEra: '1842. márc. 9.',
        label: 'Milánói Scala ősbemutató és Giovanni Ricordi első zongorakivonata',
        detail:
          'A Nabucco átütő sikert aratott a Scalában, de Roger Parker (2012) levéltári sajtókutatása igazolta, hogy az 1842-es beszámolók még nem a „Va, pensierót” emelték ki forradalmi jelszóként, hanem az opera több nagy számát, köztük a záró „Immenso Jehova” kórust.',
      },
      {
        yearOrEra: '1851 / 1901',
        label: 'Korai nyomtatott partitúrák és Verdi 1901-es milánói temetése',
        detail:
          'Az 1861-es olasz egyesülés utáni évtizedekben, majd végleg Verdi 1901-es milánói gyászmenetén (ahol Arturo Toscanini 820 fős kórussal és zenekarral vezényelte) forrt össze végérvényesen a „Va, pensiero” az olasz nemzeti emlékezettel.',
      },
      {
        yearOrEra: '1988',
        label: 'Roger Parker kritikai összkiadása (University of Chicago Press / Ricordi)',
        detail:
          'A The Works of Giuseppe Verdi sorozat kritikai kiadása (WGV I/3) visszaállította Verdi eredeti 1842-es artikulációját, dinamikai finomságait és a korai olasz zenekar cimbasso- és rézfúvós-egyensúlyát.',
      },
    ],
    interpretiveCrux:
      'A „Va, pensiero” kettős forráskritikai tanulságot hordoz. Egyfelől történészi szinten el kell választanunk az 1842-es milánói operaházi sikert a későbbi Risorgimento-mitológiától (Roger Parker, 2012). Másfelől zenei szinten Verdi kézirata nem harsány, katonás indulót, hanem sotto voce, törékeny, bensőséges honvágy-imát ír elő, amelyben éppen a halk, összezáró unisono teszi megrendítővé az „O mia patria” négyszólamú kitörését.',
    laymanTakeaway:
      'A kotta és a régi milánói újságok izgalmas titkot árulnak el: a „Va, pensiero” nem rögtön 1842-ben, az ősbemutatón vált politikai lázadás himnuszává, hanem évtizedekkel később! És ha megnézed Verdi eredeti kéziratát, nem harsány kiabálást, hanem finom, fájdalmas, suttogva induló közös imát kért a kórustól.',
    citationIds: ['bonomi-2013', 'parker-2012', 'rothstein-2008'],
  },

  'shostakovich-sym5': {
    workId: 'shostakovich-sym5',
    headline:
      'Az 1937-es moszkvai autográf, a finálé metronóm-eltérése (negyed = 188 vs. nyolcad = 188) és a Testimony-vita forráskritikája',
    autographAndPrimarySource:
      'Dmitrij Sosztakovics V. szimfóniájának (op. 47, 1937. április - július) autográf partitúrája a moszkvai Glinka Zenemúzeum (Orosz Nemzeti Zenei Múzeum) gyűjteményében őrződik. A mű 1937. november 21-i leningrádi ősbemutatóját Jevgenyij Mravinszkij vezényelte, szoros műhelyegyüttműködésben a zeneszerzővel.',
    editionMilestones: [
      {
        yearOrEra: '1937. nov. 21. / 1939',
        label: 'Leningrádi ősbemutató (Mravinszkij) és első Muzgiz partitúrakiadás',
        detail:
          'A leningrádi bemutató elsöprő közönségsikere után az 1939-es első nyomtatott szovjet kiadás (Muzgiz) rögzítette a partitúrát, ám több későbbi nyugati és szovjet utánnyomásban kritikus metronómszám-eltérés keletkezett a IV. tétel zárókódájánál.',
      },
      {
        yearOrEra: '1959 / 1979',
        label: 'Bernstein New York-i lemeze és a Szolomon Volkov-féle „Tanúvallomás” vita',
        detail:
          'Leonard Bernstein 1959-es felvétele az egyik (gyorsabb) kottahagyományt terjesztette el Nyugaton, majd 1979-ben Szolomon Volkov Testimony című, forráskritikailag erősen vitatott kötete világszerte éles tudományos vitát indított a finálé „kényszerített öröméről”.',
      },
      {
        yearOrEra: '1980 / 2004',
        label: 'Összkiadás és DSCH New Collected Works (Vol. 5, Moszkva)',
        detail:
          'A modern DSCH kritikai összkiadás (amely EU-ban 2046-ig szerzői jogi védelem alatt áll!) összevetette az 1937-es autográfot és a korai leningrádi szólamokat, megerősítve a kódában a súlyos, lassú nyolcad = 188 (negyed = 94) lüktetés autentikus gyökereit.',
      },
    ],
    interpretiveCrux:
      'A 20. századi zenetudomány egyik leghíresebb kottahiba- és tempóvitája a IV. tétel 131. próbaszámnál kezdődő D-dúr kódájához kötődik: a régi nyugati kiadásokban szereplő negyed = 188 felirat szinte eszelősen gyors, míg a nyolcad = 188 (negyed = 94) súlyos, nehézkes, kényszerített menetelést eredményez. A modern forráskritika (Pauline Fairclough, 2018) hangsúlyozza, hogy a vitatott 1979-es Volkov-idézetek nélkül is maga az 1937-es történelmi helyzet és a partitúra belső szerkezete (a 252 ütésnyi görcsös A-hang, a Puskin-idézet és a Largo gyásza) hitelesen hordozza a mű kétértelmű drámáját.',
    laymanTakeaway:
      'Elképesztő kottatörténeti rejtély áll az V. szimfónia híres befejezése mögött! Egyetlen kottabeli tempójelzés-eltérés miatt egyes karmesterek kétszer gyorsabban, mámoros diadalként, mások pedig fojtogatóan lassú, fogcsikorgató menetelésként vezénylik a záró D-dúr akkordokat. Hallgasd össze David Afkham és Semyon Bychkov felvételét a Szalonban!',
    citationIds: ['hussey-2003', 'brown-2009', 'fairclough-2018'],
  },

  'mozart-piano-concerto-20': {
    workId: 'mozart-piano-concerto-20',
    headline:
      'Az 1785-ös bécsi autográf, az eltűnt Mozart-kadenciák és Beethoven (WoO 58) / Clara Schumann szerzői párbeszéde',
    autographAndPrimarySource:
      'Mozart 1785. február 10-én datált K. 466-os autográf partitúrája a bécsi Gesellschaft der Musikfreunde gyűjteményében maradt fenn. A kézirat érdekessége, hogy a szólózongora szólamában számos díszítés és a két nagy kadencia helye üresen maradt (csupán fermáták jelzik), mert Mozart az 1785. február 11-i bemutatón maga rögtönözte őket.',
    editionMilestones: [
      {
        yearOrEra: '1785. febr. 11.',
        label: 'Bécsi ősbemutató (Mehlgrube) és Leopold Mozart beszámolója',
        detail:
          'Leopold Mozart leveléből tudjuk, hogy a másoló még a bemutató napján fejezte be a finálé szólamait, így Wolfgang a próbán már nem is tudta eljátszani a rondót, mégis elsöprő sikert aratott.',
      },
      {
        yearOrEra: '1796 / 1809',
        label: 'André első nyomtatott kiadása és Beethoven kadenciái (WoO 58)',
        detail:
          'Johann Anton André 1796-ban adta ki az első nyomtatott szólamokat, majd 1809 körül Ludwig van Beethoven két legendás, drámai kadenciát (WoO 58) írt az I. és III. tételhez saját tanítványa, Ferdinand Ries számára.',
      },
      {
        yearOrEra: '1861 / 1961',
        label: 'Clara Schumann, Johannes Brahms kadenciái és a Neue Mozart-Ausgabe (NMA)',
        detail:
          'A 19. században Clara Schumann és Johannes Brahms is saját kadenciákkal gazdagította a mű előadástörténetét (Christian Thomas Leitmeir, 2023), a Bärenreiter Neue Mozart-Ausgabe (NMA V/15/6) pedig 1961-ben adta közre a kritikai urtext szöveget.',
      },
    ],
    interpretiveCrux:
      'A K. 466 központi forráskritikai kérdése a kadencia szerzősége és stílusa (Omer Maliniak, 2025; Christian Thomas Leitmeir, 2023): mivel Mozart saját d-moll kadenciái nem maradtak fenn, minden előadónak választania kell a romantikus hősiesség felé nyitó Beethoven-kadencia (WoO 58), Clara Schumann vagy Brahms 19. századi válasza, illetve saját klasszikus rögtönzés között.',
    laymanTakeaway:
      'Tudtad, hogy Mozart annyira sietett az 1785-ös bemutatóra, hogy a két nagy zongoraszólót (kadenciát) nem is írta le a kottába, hanem élőben rögtönözte? Évtizedekkel később maga Beethoven írt hozzájuk zseniális kadenciákat, és a koncerteken ma legtöbbször ezt a két géniusz közötti időutazó párbeszédet hallod!',
    citationIds: ['maliniak-2025', 'leitmeir-2023', 'bristow-sep-enlightenment'],
  },

  'paganini-caprice-24': {
    workId: 'paganini-caprice-24',
    headline:
      'Az 1820-as milánói Ricordi első kiadás, az autográf kézirat és a variációs utóélet forráskritikája',
    autographAndPrimarySource:
      'Niccolò Paganini 24 caprice-ának (op. 1) teljes autográf kézirata a milánói Archivio Storico Ricordi gyűjteményében őrződik. A darabokat Paganini több mint egy évtizeden át (1802 - 1817 körül) formálta és csiszolta itáliai utazásai során, mielőtt 1820-ban „Dedicati agli artisti” ajánlással kiadta őket.',
    editionMilestones: [
      {
        yearOrEra: '1820',
        label: 'Giovanni Ricordi első nyomtatott kiadása (Milánó)',
        detail:
          'A milánói első kiadás rögzítette a 24 caprice végleges sorrendjét és technikai jelöléseit (köztük a 24. caprice 9. variációjának balkezes pizzicato „+” jeleit és a 11 variáció + Finale szerkezetet).',
      },
      {
        yearOrEra: '1838 - 1934',
        label: 'Liszt, Brahms és Rahmanyinov híres variációs válaszai',
        detail:
          'Liszt (1838/1851), Brahms (op. 35, 1863) és Rahmanyinov (op. 43, 1934) mind az 1820-as Ricordi-kiadás 16 ütemes a-moll témájából indultak ki (Wenli Zhou, 2012).',
      },
      {
        yearOrEra: '1974 / 1990',
        label: 'G. Henle és kritikai Edizione Nazionale urtext kiadások',
        detail:
          'A modern urtext kiadások eltávolították a 19. századi (pl. Ferdinand David és Carl Flesch-féle) önkényes vonás- és ujjrendi átírásokat, visszaállítva Paganini eredeti 1820-as artikulációját.',
      },
    ],
    interpretiveCrux:
      'A 24. caprice forráskritikai érdekessége az eredeti Ricordi-kiadás puritán, szinte szikár kottaképe és a 19 - 20. századi előadói hagyomány közötti feszültség: Paganini szándékosan kevés dinamikai és ujjrendi utasítást rögzített, nagy szabadságot hagyva a szólista egyéni virtuóz megoldásainak, miközben a későbbi romantikus kiadások túlzsúfolták a szöveget.',
    laymanTakeaway:
      'Paganini közel tizenöt évig csiszolgatta titokban a 24 caprice-t, mielőtt 1820-ban Milánóban kinyomtatta őket „A művészeknek” ajánlva! A kézirata ma is megvan Milánóban, és olyan rövid, tömör jelölésekkel dolgozik, hogy minden hegedűművésznek saját bátorságával és stílusával kell életre keltenie.',
    citationIds: ['zhou-2012', 'turner-2015', 'ginsborg-sep-kant-aesthetics'],
  },

  'dvorak-cello-concerto': {
    workId: 'dvorak-cello-concerto',
    headline:
      'A New York-i autográf, Hanuš Wihan kadencia-vitája és az 1895 nyarán újraírt elégikus finálékóda',
    autographAndPrimarySource:
      'Antonín Dvořák h-moll csellóversenyének (op. 104) autográf partitúrája a prágai Cseh Zenei Múzeumban (Národní muzeum) maradt fenn. A kézirat pontosan dokumentálja a mű két történeti rétegét: a New Yorkban 1895. február 9-én befejezett első verziót és az 1895. június 11-én Csehországban (Vysokában), Josefina Kaunitzová halála után hozzáírt új, elégikus zárókódát.',
    editionMilestones: [
      {
        yearOrEra: '1895. febr. / jún.',
        label: 'New York-i befejezés, majd Josefina halála utáni új finálékóda',
        detail:
          'Dvořák eredetileg rövidebb, harsányabb befejezést tervezett, de 1895. májusi hazatérése és Josefina halála után hatvan ütemmel kibővítette a kódát a „Lasst mich allein” idézetével és a cselló-hegedű búcsúduettel (Zhuojun Bian, 2017).',
      },
      {
        yearOrEra: '1895 - 1896',
        label: 'A Hanuš Wihan-féle kadencia elutasítása és az 1896-os Simrock első kiadás',
        detail:
          'A mű ajánlottja, Hanuš Wihan csellóművész egy látványos, virtuóz szólókadenciát akart beszúrni a fináléba; Dvořák határozott levélben tiltotta meg ezt kiadójának, Fritz Simrocknak („Nem engedek meg semmilyen változtatást, különösen a fináléban nem!”).',
      },
      {
        yearOrEra: '1955 / 2011',
        label: 'Otakar Šourek (Supraphon) és Jonathan Del Mar (Bärenreiter) kritikai urtext kiadásai',
        detail:
          'A modern Bärenreiter urtext kiadás tiszta határt húzott Dvořák saját kéziratos jelölései és Wihan korai előadói kiegészítései (ujjrendek, vonásnemek) között.',
      },
    ],
    interpretiveCrux:
      'A h-moll csellóverseny forráskritikája egyben esztétikai hitvallás is: Dvořák kiadója felé intézett határozott tilalma Hanuš Wihan finálé-kadenciája ellen bizonyítja, hogy 1895-re a zeneszerző számára a személyes gyász és a csendes búcsú fontosabbá vált a külsőséges szólista-tűzijátéknál (Zhuojun Bian, 2017).',
    laymanTakeaway:
      'Dvořák eredetileg barátjának, Hanuš Wihan csellóművésznek ajánlotta a művet, aki egy hangos, látványos szólókadenciát akart a finálé végére tenni. Dvořák azonban szigorú levélben megtiltotta ezt: „A művet úgy kell játszani, ahogy megírtam!” Így maradt meg a világ legszebb, csendesen búcsúzó cselló-hegedű fináléja!',
    citationIds: ['bian-2017', 'ginsborg-sep-kant-aesthetics'],
  },

  'rachmaninoff-piano-concerto-2': {
    workId: 'rachmaninoff-piano-concerto-2',
    headline:
      'Az 1900 - 1901-es moszkvai autográf, az 1901-es Gutheil kiadás és Rahmanyinov 1929-es saját lemezének tempóhagyománya',
    autographAndPrimarySource:
      'Szergej Rahmanyinov 2. (c-moll) zongoraversenyének (op. 18) autográf kézirata a moszkvai Orosz Nemzeti Zenei Múzeumban (Glinka Múzeum) őrződik. A címlapon olvasható a híres francia ajánlás: „À Monsieur N. Dahl”, hálából dr. Nyikolaj Dahl 1900 tavaszi hipnoterápiás kezeléséért.',
    editionMilestones: [
      {
        yearOrEra: '1900. dec. 2. / 1901. nov. 9.',
        label: 'A II - III. tétel előbemutatója és a teljes mű moszkvai ősbemutatója',
        detail:
          'Rahmanyinov először a II. és III. tételt fejezte be és mutatta be Moszkvában 1900 decemberében, majd 1901 áprilisára komponálta meg a híres harangütéses I. tételt, és november 9-én Alekszandr Sziloti vezényletével aratott elsöprő diadalt.',
      },
      {
        yearOrEra: '1901',
        label: 'A. Gutheil első nyomtatott partitúrája és kétzongorás kivonata (Moszkva)',
        detail:
          'A Gutheil kiadó 1901-es első kiadása (később Boosey & Hawkes gondozásában) rögzítette a ma is világszerte használt partitúraszöveget (So-Ham Kim Chung, 1988).',
      },
      {
        yearOrEra: '1929',
        label: 'Rahmanyinov saját stúdiófelvétele Leopold Stokowskival (Philadelphia Orchestra)',
        detail:
          'A zeneszerző 1929-es philadelphiai gramofonfelvétele felbecsülhetetlen előadástörténeti forrás: megmutatja, hogy maga Rahmanyinov feszesebb, kevésbé szentimentális, rendkívül tiszta szerkezetű tempókban játszotta a művet, mint a későbbi túlromantizált hagyomány.',
      },
    ],
    interpretiveCrux:
      'Az op. 18 központi előadástörténeti kérdése a tempó és a rubato aránya (So-Ham Kim Chung, 1988): míg a késő 20. századi koncertgyakorlat hajlamos elnyújtani a II. tételt és a III. tétel lírai melléktémáját, Rahmanyinov saját 1929-es felvétele és a partitúra pontos metronómjelzései szikárabb, lendületesebb, nagyívű formai egységet támogatnak. Ezt a különbséget ragyogóan hallhatod Anna Fedorova tágasabb és Hayato Sumino feszesebb előadása között.',
    laymanTakeaway:
      'Érdekesség, hogy Rahmanyinov először a második és a harmadik tételt írta meg, és csak hónapokkal később találta ki a híres, nyolc harangütéssel induló első tételt! Ráadásul 1929-ben ő maga is lemezre játszotta a művet, megmutatva, hogy a valódi érzelmességhez nincs szükség túlzott lassításra.',
    citationIds: ['chung-1988', 'thornton-iep-freud'],
  },

  'berlioz-symphonie-fantastique': {
    workId: 'berlioz-symphonie-fantastique',
    headline:
      'Az 1830-as párizsi autográf, az átdolgozott irodalmi programlapok és a II. tétel kornett-szólamának forráskritikája',
    autographAndPrimarySource:
      'Hector Berlioz Fantasztikus szimfóniájának (op. 14, H. 48) teljes autográf partitúrája a párizsi Bibliothèque nationale de France gyűjteményében őrződik, tele ragasztott javításokkal és későbbi kiegészítésekkel. A zeneszerző az 1830-as ősbemutató után Rómában (1831 - 1832) alaposan átdolgozta a III. tételt és a szöveges programlapot is.',
    editionMilestones: [
      {
        yearOrEra: '1830 / 1833',
        label: 'Párizsi ősbemutató és Liszt Ferenc szólózongora-partitúrája (1833)',
        detail:
          'Mielőtt a teljes zenekari partitúra nyomtatásban megjelent volna, Liszt Ferenc 1833-as zongoraátirata tette széles körben hozzáférhetővé a művet Európa zenészei számára.',
      },
      {
        yearOrEra: '1845',
        label: 'Maurice Schlesinger első nyomtatott zenekari partitúrája (Párizs)',
        detail:
          'Tizenöt évvel az ősbemutató után jelent meg az első teljes nyomtatott partitúra, amely rögzítette az ophicleide, a négy üstdobos és a két mély harang végleges előírásait (Mario Santoso, 2023).',
      },
      {
        yearOrEra: '1855 / 1972',
        label: 'Az átdolgozott programlap és a New Berlioz Edition (Nicholas Temperley, Bärenreiter)',
        detail:
          'Az 1855-ös végleges programlapban Berlioz a teljes szimfóniát az ópiumálom keretébe helyezte (míg 1830-ban csak az utolsó két tételt!), a Bärenreiter kritikai kiadás pedig külön tisztázta a II. tétel később kézzel hozzátett kornett-szólójának kérdését.',
      },
    ],
    interpretiveCrux:
      'A Fantasztikus szimfónia legizgalmasabb forráskritikai kérdése maga a szöveges program státusza: Berlioz 1845-ben és 1855-ben már megjegyezte, hogy ha a szimfóniát önállóan (a Lélio folytatás nélkül) játsszák, a programlap kiosztása akár el is hagyható, csupán az öt tételcím megtartásával. Ez árnyalja a merev programzene vs. abszolút zene vitát, hiszen maga Berlioz is bízott a zene önálló szimfonikus logikájában (Hope Salmonson, 2019; Attila Fodor, 2011).',
    laymanTakeaway:
      'Érdekesség, hogy Berlioz évekig javítgatta a mű történetét: 1830-ban még csak az utolsó két tétel volt ópiumálom, 1855-ben viszont már mind az öt tételt álomnak nevezte, sőt megengedte, hogy a közönség akár a történet elolvasása nélkül, pusztán a zene erejéért élvezze a szimfóniát!',
    citationIds: ['salmonson-2019', 'santoso-2023', 'fodor-2011'],
  },

  'smetana-moldau': {
    workId: 'smetana-moldau',
    headline:
      'Az 1874-es prágai siketségben írt autográf, az 1880-as Urbánek kiadás és a cseh nemzeti partitúrahagyomány',
    autographAndPrimarySource:
      'Bedřich Smetana Moldvájának (Vltava, JB 1:112/2) autográf kézirata a prágai Bedřich Smetana Múzeumban (Národní muzeum) őrződik. A kézirat keltezése (1874. november 20. - december 8.) hitelesen bizonyítja, hogy Smetana kevesebb mint három hét alatt, immár teljes siketségében, javításoktól szinte mentes, kristálytiszta kottaképpel írta meg a teljes nagyzenekari partitúrát.',
    editionMilestones: [
      {
        yearOrEra: '1875. ápr. 4.',
        label: 'Prágai ősbemutató a Žofín-teremben (Adolf Čech)',
        detail:
          'A művet Adolf Čech vezényletével hatalmas lelkesedéssel fogadta a prágai közönség; a siket Smetana a nézőtéren ülve már csak a közönség tapsviharának látványából érzékelte a diadalt.',
      },
      {
        yearOrEra: '1880',
        label: 'František Augustin Urbánek első nyomtatott partitúrája (Prága)',
        detail:
          'A prágai Urbánek kiadó 1880-ban adta közre a Moldva első nyomtatott zenekari partitúráját, rövid német és cseh programjegyzetekkel a tájképi szakaszokhoz (Klaus Döge, 2018).',
      },
      {
        yearOrEra: '1933 / 2014',
        label: 'František Bartoš és Hugh Macdonald (Bärenreiter Praha) kritikai urtext kiadásai',
        detail:
          'A prágai kritikai kiadások összevetették az 1874-es autográfot, a korai zenekari szólamokat és az 1880-as nyomtatást, megtisztítva a dinamikai és frazírozási jelöléseket a későbbi önkényes karmesteri retusoktól.',
      },
    ],
    interpretiveCrux:
      'A Moldva forráskritikai és zenetudományi vitájának középpontjában két kérdés áll: egyrészt a főtéma eredete (amely nem szó szerinti cseh népdal-idézet, hanem az európai La Mantovana és svéd népdalok köréből származó, Smetana által szimfonikussá nemesített dallammodell), másrészt az egyes szakaszok tempó-összefüggése, hiszen Smetana a Falusi lakodalomra és a Holdfényre is „L\'istesso tempo” (azonos alaplüktetésű) átmenetet írt elő a folyó egységes áramlása érdekében (Klaus Döge, 2018).',
    laymanTakeaway:
      'A prágai múzeumban ma is látható kézirat szinte hihetetlen: a teljesen megsüketült Smetana mindössze 19 nap alatt, szinte alig javítva írta le a teljes nagyzenekari partitúrát, és a kottában gondosan arra kérte a karmestereket, hogy a polka és a holdfény között se törjék meg a folyó egységes áramlását!',
    citationIds: ['doge-2018', 'fodor-2011', 'lee-2023'],
  },

  'holst-planets': {
    workId: 'holst-planets',
    headline:
      'A kétzongorás vázlatok, az 1921-es Goodwin & Tabb kiadás és Holst saját 1926-os londoni lemezfelvétele',
    autographAndPrimarySource:
      'Gustav Holst A bolygók (op. 32) partitúrájának fő autográf kézirata az oxfordi Bodleian Library gyűjteményében, míg a kétzongorás munkavázlatok a londoni Royal College of Music könyvtárában maradtak fenn. Holst kezének súlyos ideggyulladása (neuritis) miatt a nagyzenekari letisztázásban kolléganői (Vally Lasker és Nora Day, a St Paul\'s Girls\' School tanárai) is segítették diktálás nyomán.',
    editionMilestones: [
      {
        yearOrEra: '1918 / 1920',
        label: 'Adrian Boult magánbemutatója és Albert Coates nyilvános premierje (London)',
        detail:
          'Balfour Gardiner ajándékaként Adrian Boult 1918. szeptember 29-én zárt körben vezényelte az ősbemutatót a Queen\'s Hallban, majd 1920. november 15-én Albert Coates mutatta be először a teljes ciklust a nagyközönségnek.',
      },
      {
        yearOrEra: '1921',
        label: 'Goodwin & Tabb (később Curwen / Faber) első nyomtatott teljes partitúrája',
        detail:
          'Az 1921-es első nyomtatás rögzítette a hét tétel végleges sorrendjét és a Neptunusz híres színpadon kívüli női karra vonatkozó ajtóbecsukásos „fade-out” utasítását (E. J. Veenstra, 2017).',
      },
      {
        yearOrEra: '1926 / 1979',
        label: 'Holst saját elektromos gramofonfelvétele (LSO) és Imogen Holst - Colin Matthews kritikai revíziója',
        detail:
          'Holst 1926-os saját felvétele a London Symphony Orchestrával meglepően feszes, indulós Mars-tempót dokumentál; lánya, Imogen Holst és Colin Matthews 1979-ben a Bodleian-autográf alapján javította a korai kiadás sajtóhibáit.',
      },
    ],
    interpretiveCrux:
      'A bolygók két fontos forráskritikai tanulsággal szolgál: egyrészt a Mars vázlatai 1914 tavaszán, az I. világháború kitörése előtt születtek, így a mű nem közvetlen háborús propaganda, hanem általános asztrológiai karaktertanulmány volt (E. J. Veenstra, 2017); másrészt Holst soha nem tervezett nyolcadik, „Plútó” tételt (az 1930-ban felfedezett égitestet Colin Matthews csak 2000-ben komponálta meg utólagos kiegészítésként, amely nem része Holst eredeti 1916-os ciklusának).',
    laymanTakeaway:
      'Két meglepő tény a kottából: Holst már hónapokkal az I. világháború kitörése előtt elkezdte a Mars félelmetes dobogását, és kézfájdalma miatt a St Paul\'s iskola két tanárnője segített neki letisztázni a hatalmas zenekari partitúrát!',
    citationIds: ['veenstra-2017', 'kania-2017'],
  },

  'williams-star-wars-suite': {
    workId: 'williams-star-wars-suite',
    headline:
      'Az 1977-es és 1980-as londoni stúdiópartitúrák, a Hal Leonard koncertszvit-kiadás és az élő szerzőség jogi-forráskritikai kerete',
    autographAndPrimarySource:
      'John Williams kézzel írt ceruzás vázlatpartitúrái (short scores) és Herbert W. Spencer hangszerelővel együttműködésben készült 1977-es (Csillagok háborúja) és 1980-as (A Birodalom visszavág) londoni stúdiópartitúrái a Lucasfilm és a szerző archívumában találhatók. A hangversenytermi öttételes Star Wars-szvit John Williams saját, koncertelőadásra átdolgozott és önálló lezárásokkal ellátott kiadása (Hal Leonard / Bantha Music).',
    editionMilestones: [
      {
        yearOrEra: '1977. márc.',
        label: 'A London Symphony Orchestra eredeti Anvil Studios-felvétele (Denham)',
        detail:
          'John Williams a London Symphony Orchestra élén rögzítette az 1977-es partitúrát, megteremtve a modern szimfonikus filmzene hangzásbeli etalonját (Frank Lehman, 2013).',
      },
      {
        yearOrEra: '1980',
        label: 'A Birodalom visszavág tételeinek beemelése a koncertszvitbe',
        detail:
          'A Birodalmi induló (The Imperial March) és Yoda témája az 1980-as folytatásban született, és Williams hamarosan az 1977-es tételekkel együtt egységes, öttételes koncertszvitté rendezte őket (Giancarlo Lisi, 2026).',
      },
      {
        yearOrEra: '1997 - 2026',
        label: 'Hivatalos Hal Leonard Signature Edition koncertpartitúra és szerzői jogi védelem',
        detail:
          'John Williams élő szerző (szül. 1932), ezért a koncertszvit partitúrája világszerte teljes körű szerzői jogi védelem alatt áll (kizárólag a hivatalos kiadón keresztül, kölcsönözhető vagy megvásárolható kiadásban érhető el, nyílt közkincs kottatárakban nem).',
      },
    ],
    interpretiveCrux:
      'A Star Wars-szvit forráskritikai érdekessége a filmzenei vágás (cue) és az önálló koncertszvit különbsége: míg a filmben a vezérmotívumok a képkockákhoz igazodva gyorsan, töredékesen váltják egymást, a koncertszvitben Williams kerek, szimfonikus zárással és belső formai arányokkal ellátott önálló koncerttételekké fejlesztette ki a Main Title, Leia, a Birodalmi induló, Yoda és a Trónterem témáit (Frank Lehman, 2013; Giancarlo Lisi, 2026).',
    laymanTakeaway:
      'A mozifilmben egy-egy dallam sokszor csak pár másodpercig villan fel a jelenetek alatt, ezért John Williams külön átdolgozta és kerek szimfonikus tételekké bővítette az öt főtémát, hogy a koncerttermekben filmvászon nélkül is teljes élményt adjanak!',
    citationIds: ['lehman-2013', 'lisi-2026', 'atkinson-2019'],
  },

  // Wave 44: 7 new canonical works for Hatáslánc #17 (Éjszaka, természet és hangszín-költészet)
  'schubert-erlkonig': {
    workId: 'schubert-erlkonig',
    headline:
      'A négy fennmaradt autográf változat (1815 - 1821), a nyolcad- kontra triola-vágta és az op. 1 bécsi első kiadás',
    autographAndPrimarySource:
      'Franz Schubert A rémkirály (D. 328) című balladájából négy saját kezű (autográf) kéziratos változat maradt fenn (köztük a berlini Staatsbibliothek zu Berlin és a bécsi gyűjtemények példányai), amelyek látványosan dokumentálják, hogyan finomította a szerző 1815 őszétől az 1821-es nyomtatásig a zongorakíséretet és az énekszólam drámai deklamációját.',
    editionMilestones: [
      {
        yearOrEra: '1815 ősz',
        label: 'Első bécsi autográf és a Goethe számára küldött tisztázat',
        detail:
          'A tizennyolc éves Schubert 1815-ben vetette papírra az első változatot; barátja, Josef von Spaun 1816-ban Weimarba is elküldte a kottát Goethének, aki akkor válasz nélkül visszaküldte a csomagot.',
      },
      {
        yearOrEra: '1821. ápr. 2.',
        label: 'Cappi und Diabelli első nyomtatott kiadás (op. 1, Bécs)',
        detail:
          'Miután Johann Michael Vogl 1821. március 7-én hatalmas sikerrel bemutatta a dalt a Kärntnertortheaterben, Schubert barátai előfizetéssel finanszírozták az első nyomtatást, amely immár a teljes, könyörtelen triolás oktávkísérettel jelent meg (Gabriela Coca, 2010).',
      },
      {
        yearOrEra: '1970 - 2024',
        label: 'Neue Schubert-Ausgabe (Bärenreiter, IV/1) kritikai összkiadás',
        detail:
          'A modern urtext kiadás egymás mellett közli mind a négy fennmaradt változatot, köztük a könnyített, nyolcados kíséretű korai verziót is, amelyet Schubert saját keze számára vagy kevésbé virtuóz zongoristáknak írt.',
      },
    ],
    interpretiveCrux:
      'A rémkirály egyik leghíresebb forráskritikai kérdése a tempó és a jobb kéz triolás oktávjainak megvalósítása: a negyedik, nyomtatott változat Schnell (gyors) jelzése mellett a későbbi hagyományban sok kiadó irreálisan gyors metronómszámokat adott meg, miközben a négy szereplő (Narrátor, Apa, Fiú, Rémkirály) éles karakterváltása és a Rémkirály suttogó dúr kísérete pontos artikulációs levegőt igényel (Gabriela Coca, 2010).',
    laymanTakeaway:
      'A kéziratokból kiderült, hogy Schubert négy különböző változatban is leírta A rémkirályt, sőt egy egyszerűbb, könnyebben eljátszható zongorakíséretet is készített hozzá! Goethe eleinte válasz nélkül visszaküldte a kottát, de 1821-ben ez lett Schubert legelső nyomtatásban megjelent műve (op. 1).',
    citationIds: ['coca-2010'],
  },

  'schubert-winterreise': {
    workId: 'schubert-winterreise',
    headline:
      'A New York-i Morgan Könyvtár autográfja, az 1828-as Haslinger-kiadás és a halálos ágyon javított kefelevonatok',
    autographAndPrimarySource:
      'Schubert 1827-es Téli utazásának (op. 89, D. 911) fő autográf kéziratát a New York-i The Morgan Library & Museum őrzi (az I. rész munkakézirata bőséges átírásokkal, a II. rész pedig 1827 októberéből származó tisztázatként és vázlatként maradt fenn, kiegészülve a bécsi Gesellschaft der Musikfreunde forrásaival).',
    editionMilestones: [
      {
        yearOrEra: '1827. febr. és okt.',
        label: 'Kétlépcsős keletkezés: Wilhelm Müller 12 + 12 verse',
        detail:
          'Schubert előbb az Urania almanachban megjelent 12 verset zenésítette meg 1827 februárjában, majd csak ősszel fedezte fel Wilhelm Müller teljes 24 verses ciklusát, és komponálta meg a II. részt, helyenként eltérve Müller eredeti verssorrendjétől (Natasha Loges, 2021).',
      },
      {
        yearOrEra: '1828. jan. és dec.',
        label: 'Tobias Haslinger első kiadásai (Bécs) és a halálos ágyon javított II. rész',
        detail:
          'Az I. rész 1828 januárjában jelent meg, a II. rész nyomdai kefelevonatait pedig Schubert még 1828 novemberében, halálos ágyán javította, így a teljes ciklus posztumusz látott napvilágot decemberben.',
      },
      {
        yearOrEra: '1979 / 2014',
        label: 'Neue Schubert-Ausgabe (Bärenreiter, IV/4) és transzpozíciós urtext kiadások',
        detail:
          'A kritikai kiadás feltárta a 22. dal (Mut) és a 24. dal (Der Leiermann) autográf és elsőkiadás közötti hangnemi eltéréseit (Schubert több dalt maga transzponált lejjebb a nyomtatáshoz; René Rusch, 2014).',
      },
    ],
    interpretiveCrux:
      'A Téli utazás központi forráskritikai kérdése a hangfekvés és a hangnemi terv: Schubert eredetileg magas hangra (tenor) írta a ciklust, ám már maga is módosított egyes hangnemeken a Haslinger-kiadás számára, a 19 - 20. századi gyakorlat pedig mélyebb bariton és basszbariton transzpozíciókban tette világhírűvé (mint Fischer-Dieskau vagy Quasthoff esetében). Emellett a kézirat sűrű javításai azt is megmutatják, hogyan csupaszította le Schubert fokozatosan a Der Leiermann kíséretét az utolsó üres kvintburdonig (Natasha Loges, 2021; René Rusch, 2014).',
    laymanTakeaway:
      'Schubert eredetileg azt hitte, hogy a Téli utazás csak 12 dalból áll, és csak hónapokkal később bukkant rá Wilhelm Müller másik 12 versére! A második félidő nyomdai próbanyomatait pedig már súlyos betegen, halálos ágyán javította ki 1828 novemberében.',
    citationIds: ['loges-2021', 'rusch-2014'],
  },

  'chopin-nocturnes-op9': {
    workId: 'chopin-nocturnes-op9',
    headline:
      'Három párhuzamos 1832 - 1833-as első kiadás (Lipcse, Párizs, London) és Chopin saját tanítványi díszítései',
    autographAndPrimarySource:
      'Az op. 9-es Három noktürn eredeti kiadói autográfjai nem maradtak fenn teljes sorozatban (az op. 9 Nr. 2-ből fennmaradtak korai autográf lapok és vázlatok, köztük a varsói Fryderyk Chopin Intézet archívumában), ezért a szövegkritika alapját a három egymással párhuzamos, szerző által felügyelt első nyomtatás (Kistner, Schlesinger, Wessel) és Chopin tanítványainak kézírásos példányai adják.',
    editionMilestones: [
      {
        yearOrEra: '1832. dec. - 1833. jún.',
        label: 'Három egyidejű első kiadás: Kistner (Lipcse), Schlesinger (Párizs), Wessel (London)',
        detail:
          'A korabeli szerzői jog védelmében Chopin egyszerre három országban adatta ki az op. 9 noktürnöket, ám a francia és német kefelevonatokba eltérő utolsó pillanatbeli pedál-, kötőív- és díszítés-finomításokat írt be (Michael Lehner, 2010).',
      },
      {
        yearOrEra: '1833 - 1848',
        label: 'Chopin kézírásos variánsai tanítványai (Jane Stirling, Camille Dubois) kottáiban',
        detail:
          'Különösen a II. (Esz-dúr) noktürn esetében maradtak fenn Chopin saját ceruzás variációs fioritúrái, amelyeket tanítványai kottájába írt bele, bizonyítva az élő bel canto rögtönzés hagyományát (William Rothstein, 2005).',
      },
      {
        yearOrEra: '1995 - 2010',
        label: 'Jan Ekier Nemzeti Chopin Kiadása (Wydanie Narodowe, PWM)',
        detail:
          'A lengyel nemzeti kritikai összkiadás (és a Henle urtext) aprólékosan összevetette a három első kiadást és a tanítványi kéziratokat, pontosítva a poliritmikus díszítések és a rubato-jelölések eredeti szövegét (Levent Ünlü, Ayşegül Dinç, 2024).',
      },
    ],
    interpretiveCrux:
      'Chopin noktürnjeinek legizgalmasabb szövegkritikai jelensége, hogy nem létezik egyetlen megkövesedett „végleges” verzió: maga Chopin is változtatott az Esz-dúr noktürn visszatérő díszítésein tanítványai számára, a lipcsei és párizsi első kiadások között pedig finom pedál- és dinamikai különbségek vannak. Az előadónak ezért a leírt hangjegyek mellett a 19. századi Pleyel-zongora áttetsző pedálrezonanciáját és a chopini rubato rugalmas arányait is meg kell értenie (William Rothstein, 2005).',
    laymanTakeaway:
      'Mivel Chopin egyszerre három városban (Lipcsében, Párizsban és Londonban) adatta ki a noktürnöket, minden kiadásba tett pár apró új ötletet, a híres Esz-dúr noktürnbe pedig még a tanítványai kottájába is rajzolt extra csipkés díszítéseket ceruzával!',
    citationIds: ['rothstein-2005', 'lehner-2010', 'unlu-dinc-2024'],
  },

  'dvorak-sym9': {
    workId: 'dvorak-sym9',
    headline:
      'A prágai autográf címlapjára utólag ráírt „Az Újvilágból” alcím, a Simrock-elsőkiadás és az I. tétel expozíció-ismétlése',
    autographAndPrimarySource:
      'Antonín Dvořák 1893 májusában New Yorkban befejezett autográf partitúráját ma a prágai Nemzeti Múzeum Cseh Zenei Múzeuma (České muzeum hudby) őrzi. A címlapon jól látható, hogy a híres „Z Nového světa” (Az Újvilágból) feliratot Dvořák csak a kézirat elkészülte után, az 1893 decemberi Carnegie Hall-premier előtt írta rá tintával.',
    editionMilestones: [
      {
        yearOrEra: '1893. máj. 24.',
        label: 'A New York-i autográf partitúra és a Carnegie Hall ősbemutató (1893. dec. 16.)',
        detail:
          'Anton Seidl vezényletével a New York-i Filharmonikusok hatalmas ováció közepette mutatták be a szimfóniát; Dvořák még a próbákon is módosított néhány hangszerelési és tempórészletet (Veronika Vejvodová, 2019).',
      },
      {
        yearOrEra: '1894',
        label: 'N. Simrock első nyomtatott partitúra (Berlin) Johannes Brahms korrektúrájával',
        detail:
          'Mivel Dvořák ekkor Amerikában tartózkodott, a berlini Simrock-elsőkiadás nyomdai korrektúráját barátja, Johannes Brahms vállalta magára Bécsben, ám néhány apró sajtóhiba így is bekerült a korai nyomtatásba.',
      },
      {
        yearOrEra: '1955 / 2014',
        label: 'Otakar Šourek kritikai összkiadása és Jonathan Del Mar (Bärenreiter) urtext revíziója',
        detail:
          'A prágai autográf és az 1893-as eredeti New York-i zenekari szólamok újbóli összevetése több tucat hibás előjegyzést, dinamikai jelzést és a II. tétel szordínós vonós-utasításait is tisztázta.',
      },
    ],
    interpretiveCrux:
      'A IX. szimfónia legfontosabb előadás- és forráskritikai kérdése az I. tétel expozíció-ismétlése (amelyet az autográf és a Simrock-kiadás előír, ám maga Dvořák egyes leveleiben elhagyhatónak nevezett; a Szalonban Orozco-Estrada eljátssza, míg Paavo Järvi szorosabb ívvel kezeli), valamint az 1893-as amerikai népdal-vita valós mértéke: a kéziratok és Dvořák nyilatkozatai igazolják, hogy a spirituálék és őslakos dalok szelleméből eredeti, saját témákat alkotott (Hartmut Schick, 1994; Veronika Vejvodová, 2019).',
    laymanTakeaway:
      'Két nagyszerű háttértörténet a kottából: Dvořák csak utólag írta rá a kéziratra „Az Újvilágból” címet, és mivel éppen Amerikában volt a berlini nyomtatáskor, régi barátja, Johannes Brahms javította ki helyette a nyomdai hibákat Bécsben!',
    citationIds: ['vejvodova-2019', 'schick-1994'],
  },

  'satie-gymnopedies': {
    workId: 'satie-gymnopedies',
    headline:
      'A párizsi BnF autográf kézirata (1888), a külön megjelenő első kiadások és Debussy 1896-os zenekari hangszerelése',
    autographAndPrimarySource:
      'Erik Satie 1888 februárja és áprilisa között keletkezett Három Gymnopédie-jének autográf kéziratai (köztük az 1. Gymnopédie 1888-as tisztázata) a párizsi Bibliothèque nationale de France (BnF / Gallica) gyűjteményében találhatók, jellegzetesen kalligrafikus, ütemenként pontosan rajzolt kottaképpel.',
    editionMilestones: [
      {
        yearOrEra: '1888 és 1895',
        label: 'Külön megjelenő párizsi első kiadások (Alfred Satie / Baudoux)',
        detail:
          'Az 1. és a 3. Gymnopédie 1888-ban, Satie édesapja házi kiadásában és a La Musique des familles lapban jelent meg, míg a 2. darab csak 1895-ben látott napvilágot nyomtatásban; mindháromhoz Patrice Contamine de Latour „Les Antiques” verseiből vett mottó tartozott (Peter Dayan, 2009).',
      },
      {
        yearOrEra: '1896 - 1897',
        label: 'Claude Debussy zenekari átirata az 1. és 3. Gymnopédie-ből',
        detail:
          'Barátja elismertetése érdekében Claude Debussy zenekarra hangszerelte a 3. és az 1. darabot (felcserélve a sorszámukat!), és 1897 februárjában Párizsban maga vezényelte a bemutatót.',
      },
      {
        yearOrEra: '1898 / 2016',
        label: 'Rouart-Lerolle (Salabert) összkiadás és modern Henle / Bärenreiter urtext kiadások',
        detail:
          'A modern urtext kiadások megtisztították a kottát a későbbi romantikus pedál- és dinamikai betoldásoktól, visszaadva Satie eredeti, szikár és időtlen előadói instrukcióit (Lent et douloureux, Lent et triste, Lent et grave).',
      },
    ],
    interpretiveCrux:
      'A Gymnopédies legérdekesebb előadáskritikai kérdése a tempó és a pedálkezelés: Satie nem írt metronómszámot az 1888-as darabokhoz, csupán hangulati jelzéseket („lassan és fájdalmasan”, „lassan és szomorúan”, „lassan és komolyan”). Ezért lehetséges, hogy a tradicionális francia előadások 7 - 8 perc alatt, Thurzó Zoltán 11 és fél perc alatt, míg Reinbert de Leeuw radikálisan meditatív 1982-es olvasata több mint 13 perc alatt játssza el ugyanazt a három rövid darabot (Peter Dayan, 2009; Marta García Quiñones, 2022).',
    laymanTakeaway:
      'Satie egyáltalán nem írt sebességszámot a kottába, csak három francia hangulatjelzést, és a három darab még csak nem is egyszerre jelent meg! Legjobb barátja, Claude Debussy annyira rajongott értük, hogy zenekarra hangszerelt kettőt, hogy Párizs végre felfigyeljen Satie-ra.',
    citationIds: ['dayan-2009', 'garcia-quinones-2022'],
  },

  'debussy-suite-bergamasque': {
    workId: 'debussy-suite-bergamasque',
    headline:
      'Tizenöt év a fiókban (1890 -> 1905), a „Promenade sentimentale” eredeti címe és a Fromont-elsőkiadás',
    autographAndPrimarySource:
      'A Suite bergamasque (L. 75, CD 82) korai, 1890-es kézirata csak töredékesen és kortárs hivatkozásokból ismert (az eredetileg tervezett III. tétel címe még „Promenade sentimentale” volt); az 1905-ös végleges kiadás alapját Debussy saját kezűen átdolgozott kefelevonatai és a párizsi Eugène Fromont kiadó példányai jelentik.',
    editionMilestones: [
      {
        yearOrEra: '1890',
        label: 'Korai párizsi fogalmazványok a római ösztöndíj után',
        detail:
          'A huszonnyolc éves Debussy 1890-ben kezdte el a négytételes szvitet, amelynek két tételét még „Promenade sentimentale” (később Clair de lune) és „Pavane” (később Passepied) címen hirdették meg kiadásra.',
      },
      {
        yearOrEra: '1905. jún.',
        label: 'Eugène Fromont (később Jean Jobert) első kiadás (Párizs)',
        detail:
          'Tizenöt évvel később, éppen a Pelléas et Mélisande és a La mer sikere után, a kiadó nyomására Debussy alaposan átdolgozta és 1905 júniusában közreadta a végleges, érettebb harmóniájú Suite bergamasque-ot (Gregory J. Marion, 2007).',
      },
      {
        yearOrEra: '1999 - 2018',
        label: 'Œuvres complètes de Claude Debussy (Durand) és Henle urtext kiadás',
        detail:
          'A kritikai összkiadás (Roy Howat és munkatársai) összevetette az 1905-ös első nyomtatást az 1905 utáni Jobert-kiadásokkal és Debussy későbbi javításaival, pontosítva a Clair de lune pedál- és arpeggio-jelzéseit.',
      },
    ],
    interpretiveCrux:
      'Mivel Debussy 1905-ben - már kiforrott érett mesterként - dolgozta át 1890-es ifjúkori vázlatait, a Suite bergamasque kettős stílusidőben él: a Prélude és a Passepied tiszta francia clavecin-öröksége találkozik a Clair de lune és a Menuet 20. századi modális-pentaton szabadságával (Mark McFarland, 2009; Open Music Theory: Megan Lavengood et al., 2021). Az előadók számára külön kérdés, hogy a Clair de lune-t romantikus-álmodozó pedálködben (Lugansky) vagy karcsú, klasszikusabb átlátszósággal (Canino) szólaltassák-e meg.',
    laymanTakeaway:
      'A világhírű Holdfény (Clair de lune) majdnem tizenöt évig hevert a fiókban, és eredetileg „Érzelmes séta” lett volna a címe! Debussy 1905-ben, már befutott zeneszerzőként vette elő újra és csiszolta tökéletesre az egész szvitet.',
    citationIds: ['marion-2007', 'mcfarland-2009', 'omt-collections-2021'],
  },

  'debussy-la-mer': {
    workId: 'debussy-la-mer',
    headline:
      'A bourgogne-i és eastbourne-i autográfok, az 1905-ös Hokusai-borító és az 1909-es Durand-revízió (a kihúzott kürtfanfár vitája)',
    autographAndPrimarySource:
      'Claude Debussy A tenger (La mer, CD 111) című művének ceruzás rövidpartitúrái (particelle) és az 1905. március 5-én Eastbourne-ben befejezett, színes tintákkal és gondos hangszerelési jegyzetekkel írt autográf nagyzenekari partitúrája a párizsi Bibliothèque nationale de France (BnF) és a Sibley Music Library gyűjteményeiben maradtak fenn.',
    editionMilestones: [
      {
        yearOrEra: '1905. okt.',
        label: 'A. Durand & Fils első kiadás Hokusai „Nagy hullám” borítójával (Párizs)',
        detail:
          'Az 1905. október 15-i párizsi ősbemutatóval (Camille Chevillard, Orchestre Lamoureux) párhuzamosan jelent meg az első partitúra, amelynek borítójára Debussy Katsushika Hokusai japán fametszetének részletét választotta (Jessica E. Stankis, 2015).',
      },
      {
        yearOrEra: '1909',
        label: 'Debussy átdolgozott második Durand-kiadása',
        detail:
          'Saját 1908-as londoni és párizsi karmesteri tapasztalatai után Debussy alaposan finomította a hangszerelést, és a III. tétel (Dialogue du vent et de la mer) csúcspontja előtt (237 - 244. ütem) törölt egy harsány kürt- és trombitafanfárt, hogy a vonósok és fafúvósok hullámzása tisztábban szóljon.',
      },
      {
        yearOrEra: '1997 / 2013',
        label: 'Œuvres complètes de Claude Debussy (Durand, Marie Rolf kritikai kiadása)',
        detail:
          'Marie Rolf monumentális kritikai kiadása feldolgozta az 1905-ös első nyomtatást, az 1909-es revíziót és Debussy kézírásos karmesteri példányait, helyreállítva számos apró dinamikai és rézfúvós-részletet (Gregory J. Marion, 2007).',
      },
    ],
    interpretiveCrux:
      'A tenger leghíresebb forráskritikai vitapontja a III. tétel 1905-ös és 1909-es változata közötti nyolcütemes kürt- és trombitafanfár: bár Debussy 1909-ben kihúzta ezt a rézfúvós-betétet, több nagy 20. századi karmester (Ernest Ansermet, Charles Munch, Claudio Abbado, Simon Rattle) időről időre visszatette az 1905-ös fanfárt a drámai erő fokozására. A másik kulcskérdés a hangszerelési egyensúly: hogyan maradjon áttetsző a 16 szólócselló, a két hárfa és a harangjáték „szín-ellenpontja” a hatalmas rézfúvós-korál mellett (Jessica E. Stankis, 2015; Mark McFarland, 2009).',
    laymanTakeaway:
      'A tenger nagy részét Debussy egyáltalán nem tengerparton, hanem a szárazföld belsejében, Bourgogne dombjai között írta meg, a borítójára ő maga választotta Hokusai japán Nagy hullámát, 1909-ben pedig miután maga vezényelte a művet, több helyen áttetszőbbre javította a hatalmas zenekari kottát!',
    citationIds: [
      'marion-2007',
      'mcfarland-2009',
      'stankis-2015',
      'omt-collections-2021',
    ],
  },
};

export function getSourceCriticismForWork(
  workId: string,
): WorkSourceCriticism | undefined {
  return WORK_SOURCE_CRITICISM[workId];
}
