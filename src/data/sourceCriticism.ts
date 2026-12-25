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
};

export function getSourceCriticismForWork(
  workId: string,
): WorkSourceCriticism | undefined {
  return WORK_SOURCE_CRITICISM[workId];
}
