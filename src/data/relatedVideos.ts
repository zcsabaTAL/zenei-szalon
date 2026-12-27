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
  {
    id: 'vid-black-sabbath-war-pigs',
    youtubeVideoId: 'K3b6SGoN6dA',
    title: 'Black Sabbath: War Pigs (élő koncert, Párizs, 1970)',
    channel: 'Black Sabbath',
    durationLabel: '07:31',
    categoryBadge: 'Élő koncert (1970)',
    description:
      'A heavy metal megszületésének történelmi dokumentuma 1970-ből, a párizsi Olympia Színházból: hallható rajta, hogyan váltja fel a hagyományos dallamvezetést a súlyos, szaggatott ostinato-blokkszerkesztés és a feszült tritonuszos hangzásvilág (amelyet Gustav Holst Mars című tétele is inspirált).',
    laymanHint:
      'Figyeld meg ebben az 1970-es élő felvételben, hogyan áll meg és indul újra tömbszerűen a gitár és a dob, mintha hatalmas kőtömböket görgetnének: pontosan ez a súlyos ostinato-gondolkodás köti össze a 20. századi modernista zenekarral.',
    relatedComposerIds: ['stravinsky', 'prokofiev'],
    relatedWorkIds: ['stravinsky-sacre', 'prokofiev-romeo-juliet'],
    relatedConceptIds: [
      'node-chromaticism-enharmony-tritone',
      'node-polyrhythm-ostinato-sacre',
    ],
  },
  {
    id: 'vid-king-crimson-larks-tongues',
    youtubeVideoId: 'pIDrvoI_hJ0',
    title:
      "King Crimson: Larks' Tongues in Aspic, Part II (1973, The Midnight Special)",
    channel: 'The Midnight Special',
    durationLabel: '04:27',
    categoryBadge: 'Élő TV-felvétel (1973)',
    description:
      'Kivételes 1973-as élő televíziós felvétel a 20. századi klasszikus modernizmus (Sztravinszkij Tavaszi áldozata és Bartók vonósnégyesei) és a nehéz rockzene közvetlen találkozásáról: Robert Fripp éles, disszonáns gitárriffjei, David Cross elektromos hegedűje és Bill Bruford aszimmetrikus dobolása egyetlen ütőgépként működik.',
    laymanHint:
      'Ha valaha kíváncsi voltál rá, hogyan találkozik élőben a klasszikus hegedű, Bartók és Sztravinszkij vad ritmikája a rockgitárral, ez a négy és fél perces 1973-as TV-felvétel a lehető leglátványosabb híd.',
    relatedComposerIds: ['stravinsky', 'bartok'],
    relatedWorkIds: ['stravinsky-sacre', 'bartok-sz106'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
      'node-octatonic-polytonality',
    ],
  },
  {
    id: 'vid-metallica-master-of-puppets-analysis',
    youtubeVideoId: 'E9OIvOFlKJ8',
    title:
      'Metallica: Master of Puppets ritmika és lefelé pengetés elemzése (Ben Eller)',
    channel: 'Ben Eller',
    durationLabel: '18:16',
    categoryBadge: 'Ritmuselemzés (EN)',
    description:
      'Részletes hangszertechnikai és ritmikai elemzés James Hetfield 212 BPM-es, tenyértompított, kizárólag lefelé irányuló (all-downstroke) nyolcad-pengetéséről a Master of Puppets főriffjében: világosan megmutatja, hogyan válik a húros gitár akusztikai és fizikai értelemben ütőhangszerré, Sztravinszkij Tavaszi jóslatok tételének lefelé vonózott vonósaihoz hasonló szerkezeti elvvel.',
    laymanHint:
      'Ben Eller lassítva és közelről mutatja meg, miért nem mindegy, hogy fel-le vagy kizárólag lefelé pengeti-e a gitáros a nyolcadokat a Metallica világhírű riffjében: ugyanazt a feszes, ütőhangszeres súlyt kapod, mint Sztravinszkij vonósainál!',
    relatedComposerIds: ['stravinsky'],
    relatedWorkIds: ['stravinsky-sacre'],
    relatedConceptIds: [
      'node-polyrhythm-ostinato-sacre',
      'node-hemiola-polyrhythm',
    ],
  },
  {
    id: 'vid-hendrix-woodstock-anthem',
    youtubeVideoId: '_319kQ_GKgc',
    title: 'Jimi Hendrix: The Star-Spangled Banner (Woodstock, 1969)',
    channel: 'Jimi Hendrix',
    durationLabel: '04:26',
    categoryBadge: 'Élő koncert (1969)',
    description:
      'Az 1969-es woodstocki fesztivál világtörténelmi szólója: Jimi Hendrix egyetlen elektromos gitárral, visszacsatolással (feedback), tremolókarral és torzítással a 19. századi Paganini-féle szólóhegedű-hős (George Edgar Turner, 2015) 20. századi, háborúellenes politikai kiáltványává emeli a hangszeres kadenciát.',
    laymanHint:
      'Nézd meg ezt a négy és fél perces 1969-es felvételt Paganini 24. caprice-a után: egyetlen ember áll a színpadon a hangszerével, és visszhanggal, sikító gitárhangokkal egész történelmi drámát fest eléd!',
    relatedComposerIds: ['paganini'],
    relatedWorkIds: ['paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-concerto-double-exposition-cadenza',
    ],
  },
  {
    id: 'vid-santana-live-black-magic',
    youtubeVideoId: 'vDZ_tej4eJ0',
    title: 'Carlos Santana: Black Magic Woman és korai 1970-es élő koncertválogatás',
    channel: 'Carlos Santana',
    durationLabel: '23:25',
    categoryBadge: 'Élő koncert (1970)',
    description:
      'Korai 1970-es évekbeli élő koncertfelvétel a Black Magic Woman éneklő, hosszú kitartású (sustain) elektromos gitárdallamaival és latin ütőhangszeres párbeszédeivel: a romantikus versenymű (Dvořák, Rahmanyinov) lírai éneklése és a jazz-rock improvizatív szabadsága találkozik benne.',
    laymanHint:
      'Hallgasd, ahogy Carlos Santana gitárja úgy énekel, hajlít és lélegzik a dobok fölött, akár egy romantikus cselló- vagy hegedűszóló egy élő versenyműben!',
    relatedComposerIds: ['dvorak', 'paganini'],
    relatedWorkIds: ['dvorak-cello-concerto', 'paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-rubato-agogics',
    ],
  },
  {
    id: 'vid-prince-purple-rain-london',
    youtubeVideoId: 'VgGaAX3m438',
    title: 'Prince: Purple Rain (élő koncert, London, Earls Court, 1992. június 24.)',
    channel: 'Prince',
    durationLabel: '08:02',
    categoryBadge: 'Élő koncert (1992)',
    description:
      'Prince 1992. június 24-i londoni (Earls Court) élő előadása a Purple Rainből: a romantikus pódium-sztárkultusz (Rupert Till, 2010), a végtelen feszültségű szólógitár-kadencia és a tömeget magával ragadó közösségi katarzis tökéletes 20. század végi szintézise.',
    laymanHint:
      'Figyeld a nyolcperces előadás második felében Prince gitárszólóját: pontosan ugyanazt a lélegzetvisszafojtott, magányos kadencia-drámát és felszabadító katarzist éled át, mint Liszt vagy Rahmanyinov koncerttermeiben!',
    relatedComposerIds: ['paganini', 'rachmaninoff'],
    relatedWorkIds: ['paganini-caprice-24', 'rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-concerto-double-exposition-cadenza',
    ],
  },
  {
    id: 'vid-manuel-gardner-fernandes-age',
    youtubeVideoId: 'IOT7n-vnvyY',
    title: 'Manuel Gardner Fernandes: Age (Volume II, 2022)',
    channel: 'Manuel Gardner Fernandes',
    durationLabel: '02:07',
    categoryBadge: '21. századi gitárvirtuozitás',
    description:
      'A német kortárs gitárvirtuóz (Unprocessed) 2022-es Volume II szólódarabja, amelynek nyitó motívumvilága és karakteres kontrasztjai Modeszt Muszorgszkij Egy kiállítás képei örökségét idézik meg, a klasszikus motívumépítést a 21. századi kétkezes tapping, thumping és perkusszív elektromos gitártechnikával ötvözve.',
    laymanHint:
      'Két perc tiszta 21. századi varázslat! Manuel Gardner Fernandes Muszorgszkij Egy kiállítás képei hangulatából indul ki, de Paganini 24. caprice-ának mai leszármazottjaként ütve, pengetve és két kézzel egyszerre szólaltat meg egész dallam- és ritmusvilágot egyetlen gitáron!',
    relatedComposerIds: ['mussorgsky', 'paganini'],
    relatedWorkIds: ['mussorgsky-pictures', 'paganini-caprice-24'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-string-techniques',
    ],
  },
  {
    id: 'vid-mezerg-welcome-theremin',
    youtubeVideoId: 'l-rlFaSBLg8',
    title: 'MEZERG: WELCOME THEREMIN (zongora, theremin, lábdob, élő loopolás)',
    channel: 'MEZERG',
    durationLabel: '01:58',
    categoryBadge: 'Egyszemélyes elektronikus szett',
    description:
      'A francia MEZERG hivatalos élő videója: zongorán, érintés nélkül megszólaltatott thereminen és lábdobokon, valós idejű loopolással épít fel egyedül teljes táncklub-hangzást, megmutatva, hogyan tér vissza a magányos zongoravirtuóz (Liszt, Rahmanyinov) a 21. században a közösségi táncélményhez.',
    laymanHint:
      'Nézd, hogyan zárul be a 300 éves kör! Egyetlen zenész egyidejűleg zongorázik, a levegőben intve thereminen játszik és lábbal dobol, mégis nem elszigetelt szoborként, hanem az egész közönséget megtáncoltató közösségi energiával!',
    relatedComposerIds: ['liszt', 'rachmaninoff'],
    relatedWorkIds: ['liszt-sonata-bminor', 'rachmaninoff-piano-concerto-2'],
    relatedConceptIds: [
      'node-virtuosity-soloist-individualism',
      'node-concerto-double-exposition-cadenza',
    ],
  },
  {
    id: 'vid-morricone-once-upon-west',
    youtubeVideoId: 'efdswXXjnBA',
    title: 'Ennio Morricone: Volt egyszer egy Vadnyugat (Once Upon a Time in the West) - élő koncert',
    channel: 'DR Koncerthuset',
    durationLabel: '08:49',
    categoryBadge: 'Élő filmzenei koncert',
    description:
      'A Danish National Symphony Orchestra és Tuva Semmingsen koppenhágai élő előadása Ennio Morricone 1968-as mesterművéből: a szöveg nélküli szoprán-vokalíz, a feszült harmonika-motívum és a szimfonikus hangszín-dramaturgia a 20. századi filmes karakterfestés csúcspontja.',
    laymanHint:
      'Hallgasd meg élőben, hogyan varázsol Ennio Morricone néhány egyszerű hangszerből és egyetlen szöveg nélküli emberi énekhangból lélegzetelállító, időtlen filmes drámát!',
    relatedComposerIds: ['john-williams', 'berlioz'],
    relatedWorkIds: [
      'williams-star-wars-suite',
      'berlioz-symphonie-fantastique',
    ],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-timbral-blend-stratification',
    ],
  },
  {
    id: 'vid-shore-lotr-suite',
    youtubeVideoId: 'ZT-wmtmeuQI',
    title: 'Howard Shore: A Gyűrűk Ura szimfonikus szvit (The Lord of the Rings Suite) - élő koncert',
    channel: 'DR Koncerthuset',
    durationLabel: '25:35',
    categoryBadge: 'Élő filmzenei koncert',
    description:
      'A Danish National Symphony Orchestra és Tuva Semmingsen huszonöt perces koppenhágai koncertszvitje Howard Shore A Gyűrűk Ura partitúrájából: a Megye kelta-pasztorális lírája, a Szövetség hősies kürtmotívuma és Mordor sötét rézfúvósai Wagner és John Williams vezérmotívum-hálóját viszik tovább a 21. századba.',
    laymanHint:
      'Ha szereted a Star Wars vagy Wagner vezérmotívumait, itt 25 perc alatt hallhatod, hogyan épít Howard Shore egész mitológiai világot a Megye békés fuvolájától a hatalmas csata-rézfúvósokig!',
    relatedComposerIds: ['john-williams', 'wagner'],
    relatedWorkIds: ['williams-star-wars-suite', 'wagner-tristan'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'vid-wintory-journey-live',
    youtubeVideoId: 'lZkfHZAhOY4',
    title: 'Austin Wintory: Journey (Nascence / Apotheosis) - WDR Funkhausorchester élő koncert',
    channel: 'ARD Klassik',
    durationLabel: '09:05',
    categoryBadge: 'Élő játékzenei koncert',
    description:
      'A WDR Funkhausorchester élő előadása Austin Wintory 2012-es Journey című interaktív partitúrájából, amely a történelem első videójáték-zenéje volt, amelyet a legjobb vizuálismédia-partitúra Grammy-díjára jelöltek: egyetlen, a játékos útjával együtt átalakuló cselló-vezérmotívum ível a sivatagi magánytól a szimfonikus apoteózisig (Elizabeth Medina-Gray, 2019).',
    laymanHint:
      'Ez a kilencperces élő koncert megmutatja, hogyan lépett be a videójáték-zene a komolyzenei hangversenytermekbe: a szólócselló egyetlen varázslatos témája pontosan úgy fejlődik és alakul át, mint Berlioz vagy Wagner hősmotívumai!',
    relatedComposerIds: ['john-williams', 'holst'],
    relatedWorkIds: ['williams-star-wars-suite', 'holst-planets'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-thematic-transformation',
    ],
  },
  {
    id: 'vid-zelda-orchestra-live',
    youtubeVideoId: 'xuXHrHRZzLk',
    title: 'Koji Kondo és alkotótársai: The Legend of Zelda Orchestra Concert (Nintendo Live 2024 Tokyo)',
    channel: 'Nintendo of America',
    durationLabel: '29:14',
    categoryBadge: 'Élő játékzenei koncert',
    description:
      'A 2024-es tokiói Nintendo Live nagyszabású élő nagyzenekari koncertje Koji Kondo és alkotótársai ikonikus The Legend of Zelda témáiból: a 8-bites chiptune-korszakból kinőtt, rendkívül karakteres dallam- és helyszín-motívumok (Sean Atkinson, 2019) teljes szimfonikus pompában szólalnak meg.',
    laymanHint:
      'Lenyűgöző időutazás: hallgasd meg, hogyan válnak a videójátékok klasszikus kalandtémái teljes szimfonikus zenekaron ugyanolyan gazdag, színes programzenévé, mint Smetana vagy John Williams világa!',
    relatedComposerIds: ['john-williams', 'smetana'],
    relatedWorkIds: ['williams-star-wars-suite', 'smetana-moldau'],
    relatedConceptIds: [
      'node-film-leitmotif-adaptive-scoring',
      'node-program-vs-absolute-music',
    ],
  },
  {
    id: 'vid-uematsu-ffvii-live',
    youtubeVideoId: 'yAV1Lfkzrn8',
    title: 'Nobuo Uematsu: Final Fantasy VII szimfonikus koncertváltozat (Danish National Symphony Orchestra)',
    channel: 'DR Koncerthuset',
    durationLabel: '05:06',
    categoryBadge: 'Élő játékzenei koncert',
    description:
      'A Danish National Symphony Orchestra koppenhágai élő előadása Nobuo Uematsu 1997-es Final Fantasy VII szimfonikus témáiból: romantikus karakter-vezérmotívumok, késő romantikus harmóniai fordulatok és kórus-zenekari dráma (Sean Atkinson, 2019; Elizabeth Medina-Gray, 2019).',
    laymanHint:
      'Öt perc tiszta szimfonikus varázslat Koppenhágából: Nobuo Uematsu Final Fantasy VII témái megmutatják, hogyan él tovább a romantikus szimfonikus mese a modern szerepjátékok zenéjében!',
    relatedComposerIds: ['john-williams', 'holst'],
    relatedWorkIds: ['williams-star-wars-suite', 'holst-planets'],
    relatedConceptIds: ['node-film-leitmotif-adaptive-scoring'],
  },
  // Wave 44: 6 host-verified modern ambient, birdsong, and soundscape ecology videos for Hatáslánc #17
  {
    id: 'vid-eno-ambient-interview',
    youtubeVideoId: 'ykJg-vE3k-E',
    title: 'Brian Eno: Music for Airports interjú',
    channel: 'nathanidiothend',
    durationLabel: '03:09',
    categoryBadge: 'Archív interjú (EN)',
    description:
      'Brian Eno saját szavaival meséli el az 1978-as Ambient 1: Music for Airports születését és híres esztétikai elvét: hogyan válhat a zene Erik Satie bútorzenéjének 20. századi folytatásaként egyszerre figyelmesen hallgatható és nyugodt környezeti térré (Marta García Quiñones, 2022).',
    laymanHint:
      'Három percben maga az „ambient” szó megalkotója, Brian Eno magyarázza el, miért írt repülőtéri várótermekbe megnyugtató, lebegő zenét Satie nyomdokain!',
    relatedComposerIds: ['satie', 'debussy'],
    relatedWorkIds: ['satie-gymnopedies'],
    relatedConceptIds: [
      'node-ambient-soundscape-active-listening',
      'node-impressionist-timbre-whole-tone',
    ],
  },
  {
    id: 'vid-richter-tiny-desk',
    youtubeVideoId: 'oNLDJp83YAQ',
    title: 'Max Richter: NPR Music Tiny Desk Concert',
    channel: 'NPR Music',
    durationLabel: '17:29',
    categoryBadge: 'Élő kamarafelvétel',
    description:
      'Max Richter meghitt, élő NPR Tiny Desk kamarazenekari előadása zongorával és vonósokkal: tiszta képet ad a posztminimalista alvás- és csendesztétika (Sleep), valamint Satie és a klasszikus kamarazene 21. századi találkozásáról.',
    laymanHint:
      'Ülj le egy bögre teával ehhez a tizenhét perces, egészen közeli élő koncerthez: hallani és látni fogod, hogyan teremtenek a vonósok és a zongora csendes, meditatív 21. századi nyugalmat!',
    relatedComposerIds: ['max-richter', 'satie'],
    relatedWorkIds: ['richter-recomposed', 'satie-gymnopedies'],
    relatedConceptIds: ['node-ambient-soundscape-active-listening'],
  },
  {
    id: 'vid-hisaishi-mononoke-vienna',
    youtubeVideoId: 'KEZmnPQions',
    title:
      'Joe Hisaishi & Wiener Symphoniker: Ashitaka and San (A vadon hercegnője, élő, Bécs / DG)',
    channel: 'Deutsche Grammophon - DG',
    durationLabel: '05:18',
    categoryBadge: 'Élő szimfonikus koncert',
    description:
      'Joe Hisaishi és a Bécsi Szimfonikusok (Wiener Symphoniker) Deutsche Grammophon élő koncertfelvétele Mijazaki Hajao A vadon hercegnője című filmjéből: a francia impresszionizmus (Debussy, Satie) modális színei és a kelet-ázsiai pentaton természetlíra modern szimfonikus találkozása.',
    laymanHint:
      'Öt perc lélegzetelállító természetköltészet Bécsből! Hallgasd, hogyan fonja össze Joe Hisaishi a japán pentaton dallamvilágot Debussy és Satie áttetsző, békés zongora- és vonósszíneivel!',
    relatedComposerIds: ['debussy', 'satie'],
    relatedWorkIds: ['debussy-la-mer', 'satie-gymnopedies'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
    ],
  },
  {
    id: 'vid-c418-minecraft-sweden-live',
    youtubeVideoId: 'ybHv6PEvVl0',
    title:
      'C418: Minecraft - Sweden (élő szimfonikus zenekar, Game Music Collective)',
    channel: 'Game Music Collective',
    durationLabel: '03:29',
    categoryBadge: 'Élő játékzenei koncert',
    description:
      'A Game Music Collective élő szimfonikus előadása Daniel Rosenfeld (C418) világhírű Minecraft - Sweden című darabjából: Erik Satie Három Gymnopédie-jének lassú, lebegő szeptimakkordos nyugalma és Brian Eno ambient tere a 21. századi fiatal nemzedék legismertebb zongora-ambientjében születik újjá.',
    laymanHint:
      'Ha a családban bárki játszott a Minecrafttal, ez a három és fél perces élő zenekari változat óriási aha-élmény lesz: hallgasd meg közvetlenül Erik Satie Gymnopédie-je után, és rögtön érzed a 135 éves rokonságot!',
    relatedComposerIds: ['satie', 'debussy'],
    relatedWorkIds: ['satie-gymnopedies', 'debussy-suite-bergamasque'],
    relatedConceptIds: [
      'node-ambient-soundscape-active-listening',
      'node-impressionist-timbre-whole-tone',
    ],
  },
  {
    id: 'vid-schafer-listen-soundscape',
    youtubeVideoId: 'rOlxuXHWfHw',
    title:
      'R. Murray Schafer: Listen (NFB dokumentumfilm a hangtáj-ökológiáról)',
    channel: 'NFB',
    durationLabel: '06:23',
    categoryBadge: 'Dokumentumfilm (EN)',
    description:
      'A kanadai National Film Board (NFB) rövid dokumentumfilmje R. Murray Schafer zeneszerzőről, a hangtáj-ökológia (soundscape ecology) és az „akusztikai környezetvédelem” megalkotójáról, aki a városi zajszennyezés közepette az aktív, nyitott fülű hallgatásra tanít (Hollis Taylor, Andrew Wright Hurley, 2015).',
    laymanHint:
      'Hatperces fülnyitó kisfilm arról, hogyan halljuk meg újra a világot magunk körül: R. Murray Schafer szerint a csend és a természet hangjai ugyanolyan megőrzendő kincsek, mint a tiszta levegő!',
    relatedComposerIds: ['bartok', 'vaughan-williams'],
    relatedWorkIds: ['bartok-sz106', 'vaughan-williams-lark'],
    relatedConceptIds: [
      'node-ambient-soundscape-active-listening',
      'node-basel-1936-night-music',
    ],
  },
  {
    id: 'vid-messiaen-catalogue-oiseaux',
    youtubeVideoId: 'n7yRQbTZ7MM',
    title:
      'Olivier Messiaen: Catalogue d\'oiseaux (Anatol Ugorski élő, 1994)',
    channel: 'ADGO',
    durationLabel: '2:29:13',
    categoryBadge: 'Élő koncert (1994)',
    description:
      'Anatol Ugorski 1994-es teljes élő koncertfelvétele Olivier Messiaen tizenhárom tételes Catalogue d\'oiseaux (Madárkatalógus, 1956 - 1958) című monumentális zongoraciklusából: Messiaen valódi francia tájak madárdalait és napszak-hangszíneit jegyezte le kottapapírra, Debussy hangszín-harmóniáját és Bartók Éjszaka zenéjét a természet filozófiájává tágítva (Jonas Lundblad, 2022).',
    laymanHint:
      'Akár egyetlen tételbe belehallgatva (a 13 fejezet mindegyike egy-egy valódi madárfaj portréja!) azonnal hallani fogod, hogyan fordította le Messiaen az erdők és sziklák madárdalát lenyűgözően színes zongorahangokra!',
    relatedComposerIds: ['debussy', 'bartok', 'vaughan-williams'],
    relatedWorkIds: ['debussy-la-mer', 'bartok-sz106', 'vaughan-williams-lark'],
    relatedConceptIds: [
      'node-impressionist-timbre-whole-tone',
      'node-ambient-soundscape-active-listening',
      'node-basel-1936-night-music',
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
