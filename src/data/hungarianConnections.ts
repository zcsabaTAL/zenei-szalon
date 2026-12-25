export type HungarianSourceType = 'mek-oszk' | 'wikipedia-hu';

export interface HungarianSourceLink {
  readonly label: string;
  readonly url: string;
  readonly sourceType: HungarianSourceType;
}

export interface HungarianConnection {
  readonly workId: string;
  readonly headline: string;
  readonly triviaBullets: readonly string[];
  readonly historicalAnalysis: string;
  readonly laymanSummary: string;
  readonly sources: readonly HungarianSourceLink[];
}

export const HUNGARIAN_CONNECTIONS: Readonly<
  Record<string, HungarianConnection>
> = {
  'puccini-tosca': {
    workId: 'puccini-tosca',
    headline:
      'Nádasdy Kálmán és Oláh Gusztáv budapesti Puccini-legendája, Sümegi Eszter Pavarotti-győzelme',
    triviaBullets: [
      'Nádasdy Kálmán (Kodály Zoltán tanítványa, aki már 18 évesen magyarra fordította első Puccini-operáját) és Oláh Gusztáv díszlettervező-főrendező közös munkái alapozták meg a Magyar Állami Operaház világhírű Puccini-hagyományát (a Tosca és az 1937-es Bohémélet máig élő műhelyemlékeivel).',
      'Sümegi Eszter Kossuth-díjas magyar szoprán 1993-ban megnyerte a philadelphiai Luciano Pavarotti Nemzetközi Énekversenyt, majd a budapesti Operaházban a Tosca címszerepének egyik legünnepeltebb magyar megformálója lett.',
      'Plácido Domingo számtalanszor lépett fel Budapesten (a Magyar Állami Operaházban, az Erkel Színházban és gálakoncerteken), és szoros szakmai kapcsolatot ápolt a magyar énekesekkel és karmesterekkel.',
    ],
    historicalAnalysis:
      'A Tosca már 1903-ban bemutatkozott a budapesti Magyar Királyi Operaházban, maga Giacomo Puccini pedig 1912-ben személyesen is Budapesten járt A Nyugat lánya magyar bemutatója alkalmából. A magyar Puccini-stílus igazi aranykorát Nádasdy Kálmán és Oláh Gusztáv teremtette meg az Operaházban, ahol a verista drámaiság és a kamarazenei finomságú éneklés generációk számára vált mércévé.',
    laymanSummary:
      'Ha a budapesti Operaházban Puccinit hallgatsz, egy közel százéves magyar sikertörténetbe csöppensz: Nádasdy Kálmán és Oláh Gusztáv legendás színpadi világa, valamint Sümegi Eszter Pavarotti-versenygyőzelme is összeköti Budapestet Róma leghíresebb operájával.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/02100/02139/html/sz16/7.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Oláh Gusztáv',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mahler-sym5': {
    workId: 'mahler-sym5',
    headline:
      'Gustav Mahler budapesti operaházi igazgatósága (1888 - 1891) és az I. szimfónia ősbemutatója',
    triviaBullets: [
      'Gustav Mahler 1888 októberétől 1891 márciusáig a budapesti Magyar Királyi Operaház igazgatója és vezető karmestere volt, mindössze 28 évesen érkezve a magyar fővárosba.',
      'Budapesten vezényelte világhírű Mozart-előadását (Don Giovanni), amelyet az éppen a városban tartózkodó Johannes Brahms is elragadtatással hallgatott meg, és itt vitte színre magyar nyelven Wagner A Rajna kincse és A walkür című műveit.',
      'Mahler 1889 novemberében a budapesti Vigadóban mutatta be saját I. szimfóniáját, amely a későbbi nagy szimfonikus ciklus, így az V. szimfónia felé nyitotta meg az utat.',
    ],
    historicalAnalysis:
      'Mahler két és fél budapesti éve fordulópontot jelentett mind a Magyar Királyi Operaház, mind a zeneszerző pályáján. Intézeti reformjai, szigorú próbafegyelme és a magyar nyelven megszólaltatott európai repertoár új szintre emelte a budapesti zenekari és énekesi kultúrát, miközben a pesti közönség elsőként találkozhatott a szimfonikus Mahler hangjával.',
    laymanSummary:
      'Tudtad, hogy Gustav Mahler fiatalon évekig Budapesten élt, és ő vezette az Andrássy úti Operaházat? A magyar fővárosban formálódott az a merész karmesteri és szimfonikus gondolkodás, amely később az V. szimfónia óriási érzelmi ívében is visszaköszön.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Mahler, Gustav',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/82.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'haydn-sym94': {
    workId: 'haydn-sym94',
    headline:
      'Harminc év Eszterházán „Fényes” Miklós herceg szolgálatában és Fischer Ádám Haydn-öröksége',
    triviaBullets: [
      'Joseph Haydn közel három évtizedet töltött Magyarországon, a fertődi Eszterháza („a magyar Versailles”) hercegi udvarában „Fényes” Esterházy Miklós József herceg karmestereként.',
      'A 94. szimfónia („Üstdob”) röviddel Esterházy Miklós herceg 1790-es halála után, Haydn londoni útján született, de hangszerelési szelleme és kamarazenekari humora közvetlenül a fertődi műhely három évtizedéből táplálkozik.',
      'A Szalon A felvételét a Kossuth-díjas magyar karmester, Fischer Ádám vezényli, aki az Osztrák-Magyar Haydn Zenekar alapítójaként lemezre vette Haydn mind a 104 szimfóniáját.',
    ],
    historicalAnalysis:
      'Eszterháza zenekari és operai műhelye tette lehetővé Haydn számára, hogy, saját szavai szerint, elszigeteltségében „eredetivé váljon”. A fertődi és kismartoni hercegi archívum, majd a 20. században Ferencsik János és Fischer Ádám interpretációi tették Haydnt a magyar zenei örökség szerves, eleven részévé.',
    laymanSummary:
      'Haydn majdnem harminc éven át a fertődi Esterházy-kastélyban dolgozott Magyarországon! Amikor Fischer Ádám vezényletével hallgatod az „Üstdob-szimfóniát”, egyszerre találkozol a régi fertődi kastély szellemével és a mai magyar Haydn-hagyománnyal.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Esterházy Miklós József, herceg',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'beethoven-sym7': {
    workId: 'beethoven-sym7',
    headline:
      'Beethoven martonvásári látogatásai a Brunszvik családnál és a pesti Beethoven-kultusz',
    triviaBullets: [
      'Ludwig van Beethoven 1800 és 1808 között többször vendégeskedett Martonvásáron a Brunszvik család kastélyában, ahol Brunszvik Teréz, Jozefin és Ferenc közeli barátjaként és zongoratanáraként alkotott.',
      'Beethoven személyes budai koncertje (1800, Várszínház) és magyar mecénási köre már életében erős Beethoven-hagyományt teremtett Magyarországon.',
      'A VII. szimfóniát az 1853-ban Erkel Ferenc által alapított Budapesti Filharmóniai Társaság, majd a 20. században Dohnányi Ernő és Ferencsik János emelte a hazai hangversenyélet egyik alappillérévé.',
    ],
    historicalAnalysis:
      'A martonvásári Brunszvik-kastély (ahol Brunszvik Teréz, az első magyarországi kisdedóvók alapítója is élt) Beethoven magyarországi kapcsolatainak legfontosabb szellemi tere volt. A 19. század közepétől Erkel Ferenc hangversenyei, majd Dohnányi Ernő zeneakadémiai és rádiós Beethoven-ciklusai tették a VII. szimfóniát a magyar koncertélet megkerülhetetlen klasszikusává.',
    laymanSummary:
      'Beethoven nemcsak Bécsben alkotott: többször is eljött Martonvásárra a Brunszvik család kastélyába! A ma is látogatható martonvásári park és múzeum máig őrzi annak a barátságnak az emlékét, amelyet itthon Erkel Ferenc és Dohnányi Ernő zenekarai vittek tovább.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Brunszvik Teréz',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'brahms-sym4': {
    workId: 'brahms-sym4',
    headline:
      'Reményi Ede, Joachim József és Brahms rajongása a magyar zenekultúráért',
    triviaBullets: [
      'A magyar hegedűművész Reményi Ede ismertette meg az ifjú Brahmsot az 1853-as közös koncertkörúton a magyar verbunkossal és csárdással, ebből az ihletből születtek később a világhírű Magyar táncok.',
      'Brahms életre szóló legközelebbi zenei szövetségese a köpcsényi születésű magyar hegedűművész, Joachim József volt, aki hegedűversenyének és szimfóniáinak is fő tanácsadója maradt.',
      'Brahms többször koncertezett Budapesten (többek között a Vigadóban), és a fiatal magyar nemzedék, így Dohnányi Ernő munkáit is lelkes elismeréssel fogadta Bécsben.',
    ],
    historicalAnalysis:
      'Bár a IV. szimfónia passacaglia-fináléja Bach kontrapunktikus örökségét idézi meg, Brahms egész zenei gondolkodását áthatotta a magyar hangszeres ritmikával és a pesti koncertélettel ápolt közeli viszony. Reményi Ede és Joachim József révén Brahms életműve elválaszthatatlanul összefonódott a 19. századi magyar zenetörténettel.',
    laymanSummary:
      'Brahms egyik legjobb barátja a magyar hegedűs, Joachim József volt, és egy másik magyar hegedűs, Reményi Ede szerettette meg vele a magyar csárdást és verbunkost! Amikor a IV. szimfónia tüzes ritmusait hallod, kicsit a budapesti Vigadó egykori hangulata is visszaköszön.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Reményi Ede',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12878.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Joachim József',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'liszt-sonata-bminor': {
    workId: 'liszt-sonata-bminor',
    headline:
      'Doborjántól a budapesti Zeneakadémia 1875-ös alapításáig: Liszt magyar öröksége',
    triviaBullets: [
      'Liszt Ferenc 1811-ben a Sopron vármegyei Doborjánban született, és 1875-ben Erkel Ferenccel együtt megalapította a budapesti Zeneakadémiát (a mai Liszt Ferenc Zeneművészeti Egyetemet).',
      'Az 1852 - 1853-ban Weimarban megalkotott h-moll szonáta tanítványi láncolata (Thomán István, Martin Krause, majd Claudio Arrau) közvetlenül összeköti Liszt weimari műhelyét Budapesttel és Bartók Bélával.',
      'A budapesti Zeneakadémia zongora- és zeneszerzés-iskolájában a h-moll szonáta mindmáig az egyik legfontosabb beavató mű: Dohnányi Ernőtől Bartók Bélán át a mai magyar zongoristákig generációk mércéje.',
    ],
    historicalAnalysis:
      'Liszt Ferenc az 1838-as pesti nagy árvíz károsultjainak javára adott jótékonysági koncertjeitől az 1875-ös Zeneakadémia-alapításig mindvégig meghatározó szerepet vállalt a magyar zenei intézményrendszer megteremtésében. A h-moll szonáta tematikus transzformációja közvetlen hidat épített a 19. századi romantika és a 20. századi magyar modernizmus (Bartók, Dohnányi) formanyelve között.',
    laymanSummary:
      'Liszt Ferenc alapította meg 1875-ben a budapesti Zeneakadémiát, ahol ma is világhírű zenészek tanulnak! A h-moll szonáta játékstílusa közvetlenül Liszt tanítványain át öröklődött tovább: a Szalonban hallható Claudio Arrau például Liszt egyik közvetlen növendékénél tanult.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bartok-sz106': {
    workId: 'bartok-sz106',
    headline:
      '1936 nyarán Budapesten született remekmű és Reiner Frigyes chicagói lemezlegendája',
    triviaBullets: [
      'Bartók Béla 1936 nyarán Budapesten, mindössze két hónap alatt komponálta meg a Zene húros hangszerekre, ütőkre és cselesztára című remekművét a bázeli Paul Sacher felkérésére.',
      'A mű magyarországi bemutatója 1938-ban volt Budapesten, miközben a nemzetközi lemezkánon csúcsára Bartók zeneakadémiai pályatársa, a budapesti születésű Reiner Frigyes (Fritz Reiner) 1958-as Chicago Symphony Orchestra felvétele emelte.',
      'A mű szerkezetében Bartók magyar és közép-európai népzenekutatásának ritmikai és hangsori tapasztalatai olvadnak össze a klasszikus kánon- és hídforma szigorú rendjével.',
    ],
    historicalAnalysis:
      'A Sz. 106-os Zene Bartók budapesti érett korszakának egyik legmagasabb csúcsa, közvetlenül az 1940-es amerikai emigráció előtti évekből. A mű hazai és nemzetközi interpretációs történetét két magyar karmesteriskolai óriás, Reiner Frigyes (a Szalon A felvételének karmestere) és Ferencsik János határozta meg.',
    laymanSummary:
      'Ezt a varázslatos, cselesztával és ütőhangszerekkel csillogó művet Bartók Béla egyetlen forró budapesti nyár alatt írta meg 1936-ban! A Szalonban hallható legendás felvételét pedig régi budapesti barátja és zeneakadémiai társa, Reiner Frigyes vezényelte Chicagóban.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/02100/02139/html/sz02/270.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Reiner Frigyes',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12842.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'dubrovay-fellini': {
    workId: 'dubrovay-fellini',
    headline:
      'Kortárs budapesti zeneszerzés és előadóművészet: Dubrovay László és Balázs János',
    triviaBullets: [
      'Dubrovay László (szül. 1943, Budapest) Kossuth- és Erkel Ferenc-díjas magyar zeneszerző, a Nemzet Művésze, a Zeneakadémia professzora és a Magyar Művészeti Akadémia rendes tagja.',
      'A Hommage à Fellini; Parafrázis a Liszt Ferenc által elindított magyar zongoraparafrázis-hagyományt viszi tovább a 21. században, a filmzene (Nino Rota) és az akusztikai virtuozitás találkozásával.',
      'A Szalonban szereplő hitelesített felvételt a Kossuth-díjas magyar zongoraművész, Balázs János (a Cziffra Fesztivál alapítója) szólaltatja meg a budapesti MMA műhelyében.',
    ],
    historicalAnalysis:
      'Dubrovay László a II. világháború utáni magyar zeneszerzői generáció egyik legsokoldalúbb alkotója, aki a budapesti Zeneakadémián és Karlheinz Stockhausen kölni stúdiójában szerzett tapasztalatait összekapcsolta a hazai hangszeres virtuozitással. A Hommage à Fellini; Parafrázis élő bizonyítéka annak, hogy a budapesti Liszt- és Cziffra-iskola ma is friss, közönségbarát remekműveket szül.',
    laymanSummary:
      'Ez a darab ízig-vérig mai magyar alkotás: a budapesti Dubrovay László írta, és a Kossuth-díjas magyar zongoraművész, Balázs János játssza el! Egyetlen felvételen hallhatod, hogyan él tovább ma is Liszt Ferenc magyar zongoravirtuóz hagyománya.',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bach-bwv582': {
    workId: 'bach-bwv582',
    headline:
      'Liszt Ferenc orgonaátirataitól Dohnányi Ernőig: a magyar Bach-kultusz születése',
    triviaBullets: [
      'A 19. századi magyar Bach-reneszánszt Liszt Ferenc nagyszabású Bach-orgona- és zongoraátiratai indították el, amelyek a budapesti Zeneakadémia alapkánonjává tették Bach ellenpontos művészetét.',
      'Dohnányi Ernő zongoraművészként és a Zeneakadémia főigazgatójaként rendszeres budapesti Bach-estekkel és zenekari ciklusokkal nevelte a 20. századi magyar közönséget.',
      'Szabolcsi Bence zenetörténeti írásai a c-moll passacaglia szigorú ostinato-építészetét a magyar zeneelméleti és zeneakadémiai oktatás egyik legfőbb mintapéldájává emelték.',
    ],
    historicalAnalysis:
      'Bach nagy orgonaműveinek magyarországi befogadása szorosan összefonódott a budapesti Zeneakadémia orgona- és zongoratanszakának fejlődésével. Liszt Ferenc weimari-pesti orgonaműhelye, majd Dohnányi Ernő és Szabolcsi Bence munkássága teremtette meg azt a kontrapunktikus műveltséget, amely Bartók és Kodály polifonikus gondolkodására is közvetlenül hatott.',
    laymanSummary:
      'Magyarországon Liszt Ferenc kezdte el igazán népszerűsíteni Bach hatalmas orgonaműveit, később pedig Dohnányi Ernő és a budapesti Zeneakadémia tanárai tették a c-moll passacagliát minden komoly magyar zenész kedvenc „építészeti csodájává”.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bach-bwv248': {
    workId: 'bach-bwv248',
    headline:
      'Kodály Zoltán kórusiskolája és Ferencsik János budapesti ünnepi oratórium-hagyománya',
    triviaBullets: [
      'Kodály Zoltán magyar kórusmozgalma és a Zeneakadémia énekkari kultúrája tette lehetővé, hogy Bach nagy vokális ciklusai, köztük a Karácsonyi oratórium, a magyar kórusélet csúcspontjaivá váljanak.',
      'Ferencsik János évtizedeken át vezényelt emlékezetes Bach-oratóriumokat Budapesten a Zeneakadémián és a Mátyás-templomban, generációk karácsonyi koncertélményét formálva meg.',
      'A budapesti adventi és karácsonyi hangversenyéletben a BWV 248 nyitókórusa („Jauchzet, frohlocket!”) ma is a legkedveltebb ünnepi programok közé tartozik.',
    ],
    historicalAnalysis:
      'A 20. századi magyar kóruskultúra virágzása, amelyet Kodály Zoltán pedagógiai és művészi víziója indított el, rendkívül termékeny talajt adott Bach oratóriumainak. Ferencsik János letisztult, ünnepélyes budapesti előadásai és a későbbi hazai régizenei együttesek együtt tették a Karácsonyi oratóriumot a magyar adventi hagyomány részévé.',
    laymanSummary:
      'Azért szólnak olyan gyönyörűen a magyar kórusok Bach Karácsonyi oratóriumában, mert Kodály Zoltán kórusiskolája világszínvonalú éneklési hagyományt épített fel itthon, Ferencsik János koncertjei pedig igazi budapesti karácsonyi szokássá tették ezt a művet.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bach-bwv988': {
    workId: 'bach-bwv988',
    headline:
      'Schiff András és a budapesti Zeneakadémia világhírű Bach-zongoraiskolája',
    triviaBullets: [
      'A Goldberg-variációk Szalon B felvételének előadója a budapesti születésű, Kossuth-díjas zongoraművész, Sir Schiff András, aki a budapesti Zeneakadémián Kadosa Pál, Kurtág György és Rados Ferenc növendékeként formálta ki kristálytiszta Bach-stílusát.',
      'A magyar zongoraiskola Bach-értelmezését a 20. században Dohnányi Ernő, Fischer Annie és Kocsis Zoltán generációi emelték világszínvonalra.',
      'Schiff András bázeli és londoni Goldberg-felvételei nemzetközi etalonként mutatják meg a budapesti kamara- és polifónia-központú billentyűs hagyomány erejét.',
    ],
    historicalAnalysis:
      'A Goldberg-variációk 30 variációra és kánonokra épülő nagyformája különösen közel áll a 20. századi magyar zongora- és kamarazenei iskola analitikus, mégis éneklő szemléletéhez. Dohnányi Ernő koncertjeitől és Szabolcsi Bence elemzéseitől egyenes ív vezet Schiff András világszerte ünnepelt Bach-tolmácsolásaiig.',
    laymanSummary:
      'A Goldberg-variációk egyik világszerte legelismertebb mai előadója egy budapesti művész, Schiff András, akit itt a Szalonban is meghallgathatsz! A budapesti Zeneakadémia híres Bach-iskolája adta meg neki azt a tiszta, mesélő zongorahangot, amelyet az egész világ csodál.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'vivaldi-four-seasons': {
    workId: 'vivaldi-four-seasons',
    headline:
      'Itáliai barokk a 18. századi magyar udvarokban és a hazai Vivaldi-népszerűség',
    triviaBullets: [
      'A 18. századi magyar főúri udvarok (köztük Eszterháza és a dunántúli kastélyok gyűjteményei) élénk kapcsolatban álltak az itáliai barokk hegedűiskolával és Vivaldi velencei concerto-stílusával.',
      'A 20. század második felében a budapesti Liszt Ferenc Kamarazenekar lemezei és hazai koncertjei tették A négy évszakot Magyarország egyik legismertebb barokk repertoárdarabjává.',
      'Vivaldi zenéhez mellékelt olasz szonettjeit Baranyi Ferenc költői magyar fordítása tette minden hazai koncertlátogató és diák számára közvetlenül átélhetővé.',
    ],
    historicalAnalysis:
      'Szabolcsi Bence zenetörténeti kutatásai részletesen feltárták, hogyan jutott el az itáliai barokk hangszeres stílus a 18. századi magyarországi főúri és egyházi kottatárakba. A II. világháború utáni magyar kamarazenekari mozgalom, élén a Liszt Ferenc Kamarazenekarral, nemzetközi szinten is kiemelkedő Vivaldi-hagyományt épített fel Budapesten.',
    laymanSummary:
      'Vivaldi zenéje már a 18. században eljutott a magyar kastélyok zeneszobáiba, a 20. században pedig a magyar kamarazenekarok és a magyarra lefordított évszak-versek tették A négy évszakot az egyik legkedveltebb barokk kalanddá itthon.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Esterházy Miklós József, herceg',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'corelli-op6-8': {
    workId: 'corelli-op6-8',
    headline:
      'A római concerto grosso mintája a magyar főúri zenekultúrában és adventi koncerteken',
    triviaBullets: [
      'Arcangelo Corelli op. 6-os concerto grosso gyűjteménye (1714) egész Közép-Európában, így a 18. századi magyar főúri udvarok (köztük az Esterházy-udvar) barokk repertoárjában is alapmintaként szolgált.',
      'A Karácsonyi concerto záró Pastorale tétele a 20. századi magyar kamarazenekarok és zeneiskolai vonós együttesek egyik legkedveltebb ünnepi zárószáma lett.',
      'Szabolcsi Bence zenetörténeti munkái hangsúlyozták Corelli kiegyensúlyozott itáliai vonósideáljának hatását a közép-európai barokk és klasszikus zenekari gondolkodásra.',
    ],
    historicalAnalysis:
      'Corelli hangszeres formaművészete a barokk concerto grosso archetípusát rögzítette, amely a Bécs-Eszterháza-Pozsony tengelyen át a 18. századi magyarországi zenekultúrába is beépült. A II. világháború utáni hazai kamarazenei reneszánsz során a Karácsonyi concerto a budapesti és vidéki templomi adventi hangversenyek állandó alappillérévé vált.',
    laymanSummary:
      'Corelli római „nagy versenyműve” háromszáz éve olyan volt a vonós zenekaroknak, mint ma egy tökéletes alapterv: a magyar kastélyokban is ezt a szép, meleg vonóshangzást tanulták, karácsonykor pedig ma is szinte minden magyar templomi koncerten felcsendül a békés pásztorzene.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Esterházy Miklós József, herceg',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mussorgsky-pictures': {
    workId: 'mussorgsky-pictures',
    headline:
      'Solti György budapesti zeneakadémiai gyökerei és az Egy kiállítás képei csúcsfelvétele',
    triviaBullets: [
      'A Szalon A felvételének karmestere, a budapesti születésű Sir Solti György a budapesti Zeneakadémián Bartók Béla, Kodály Zoltán, Dohnányi Ernő és Weiner Leó tanítványa volt, pályáját pedig a Magyar Állami Operaház korrepetitoraként kezdte.',
      'Solti 1980-as Chicago Symphony Orchestra felvétele Muszorgszkij és Ravel Egy kiállítás képei című művéből a modern szimfonikus lemeztörténet egyik legnagyobb nemzetközi etalonja lett.',
      'Muszorgszkij zenei világa (különösen a Borisz Godunov és Ravel hangszerelése) az Erkel Ferenc alapította Budapesti Filharmóniai Társaság és az Operaház meghatározó repertoároszlopai közé tartozik.',
    ],
    historicalAnalysis:
      'Solti György harmincegyszeres Grammy-díjas pályafutása a budapesti Zeneakadémia és az Operaház 1930-as évekbeli műhelyéből indult el. A Muszorgszkij-Ravel ciklus áttetsző, drámai erejű chicagói felvételében is kitapintható a budapesti Weiner- és Bartók-féle kamarazenei ritmikai fegyelem és az operaházi színházi érzék.',
    laymanSummary:
      'Az Egy kiállítás képei egyik leghíresebb zenekari felvételét egy budapesti fiú, Solti György vezényelte, aki a Zeneakadémián magától Bartók Bélától és Kodály Zoltántól tanult! Az ő tüzes, mégis borotvaéles vezénylésében kel életre minden egyes festmény.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Solti György',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'stravinsky-sacre': {
    workId: 'stravinsky-sacre',
    headline:
      'Sztravinszkij budapesti hangversenyei (1926, 1933), Bartók párhuzama és a magyar táncművészet',
    triviaBullets: [
      'Igor Sztravinszkij 1926-ban és 1933-ban személyesen is fellépett Budapesten (a Zeneakadémián és a Vigadóban), élő találkozási pontot teremtve a párizsi modernizmus és a magyar zenei élet között.',
      'Bartók Béla és Kodály Zoltán élénk figyelemmel tanulmányozta Sztravinszkij népzenei gyökerű ostinatóit és ritmikai forradalmát, amely párhuzamba állítható Bartók A csodálatos mandarin című színpadi művének elemien új energiájával.',
      'A Tavaszi áldozat és a Gyagilev-féle Orosz Balett újításai mély hatást gyakoroltak a 20. századi magyar balettre és a Magyar Állami Operaház táncművészeti megújulására.',
    ],
    historicalAnalysis:
      'A 20. század elején Sztravinszkij és Bartók egymástól függetlenül, mégis rokonszellemben fedezték fel az ősi kelet-európai népzene aszimmetrikus ritmikai energiáját. Sztravinszkij budapesti vendégszereplései, valamint a magyar tánc- és operaházi színpad későbbi Tavaszi áldozat-feldolgozásai tartósan beépítették a művet a hazai 20. századi kulturális emlékezetbe.',
    laymanSummary:
      'Igor Sztravinszkij személyesen is eljött koncertezni Budapestre 1926-ban és 1933-ban! A Tavaszi áldozat vad, lüktető ritmusai nagyon közel álltak Bartók Béla saját magyar népzenei felfedezéseihez, és a magyar balettművészetre is hatalmas hatással voltak.',
    sources: [
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'vaughan-williams-lark': {
    workId: 'vaughan-williams-lark',
    headline:
      'Angol és magyar népzenekutatás párhuzama: Vaughan Williams, Kodály Zoltán és Bartók Béla',
    triviaBullets: [
      'Ralph Vaughan Williams 1903-ban indult vidéki angol népdalgyűjtő útjaira, szinte pontosan egy időben Bartók Béla és Kodály Zoltán 1905-ben kezdődő magyar és közép-európai népzenekutatásával.',
      'Vaughan Williams a brit kórus- és koncertéletben nagy megbecsüléssel figyelte Kodály Zoltán kórusművészetét és zenepedagógiáját: mindketten az archaikus pentaton és modális népzenei forrásból újították meg hazájuk 20. századi zenéjét.',
      'A felröppenő pacsirta (The Lark Ascending) nyitott pentaton és e-dór hegedűkadenciái a magyar népdalok hangvilágán nevelkedett hallgató számára is mély, ismerős rokonságot sugároznak.',
    ],
    historicalAnalysis:
      'A 20. század eleji európai zenetörténet egyik legszebb párhuzama az angol (Vaughan Williams, Gustav Holst) és a magyar (Bartók Béla, Kodály Zoltán) nemzeti népzenei megújulás. Mindkét műhely felismerte, hogy a hagyományos dúr-moll késő romantikán túllépve a paraszti népzene ősi móduszai és pentaton szerkezetei friss, időtlen szimfonikus nyelvet hordoznak.',
    laymanSummary:
      'Tudtad, hogy Vaughan Williams pontosan akkoriban járta az angol falvakat régi népdalokat gyűjtve, amikor Bartók és Kodály a magyar vidékeken? Ezért érzed a Pacsirta szárnyaló dallamában ugyanazt a tiszta, természetközeli ősi szabadságot, mint a legszebb magyar népdalokban!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mozart-ave-verum': {
    workId: 'mozart-ave-verum',
    headline:
      'Liszt Ferenc Ave verum-átirata (Evocation à la Chapelle Sixtine), a magyar kórusiskola és Ferencsik János',
    triviaBullets: [
      'Liszt Ferenc 1862-ben Rómában komponálta meg az Evocation à la Chapelle Sixtine (S. 461 / S. 658) című orgona- és zongoraművét, amelyben Allegri Misereréje után éppen Mozart Ave verum corpus, K. 618 motettáját emelte a lelki megdicsőülés csúcspontjává.',
      'A mindössze 46 ütemes motetta Kodály Zoltán 20. századi magyar kórusmozgalmának köszönhetően a hazai templomi, iskolai és hangversenykórusok egyik legkedveltebb alapművévé vált.',
      'Ferencsik János és a budapesti Magyar Állami Operaház Mozart-előadásai generációk számára tették élővé a bécsi klasszikus mester éneklő, tiszta arányú hangzásideálját Magyarországon.',
    ],
    historicalAnalysis:
      'Mozart utolsó évének kis badeni motettája több szálon is mélyen összefonódik a magyar zenetörténettel. Liszt Ferenc római műhelyében született transzkripciója a 19. századi európai Mozart-tisztelet egyik legszebb emléke, míg a 20. században Kodály Zoltán kóruspedagógiája és Ferencsik János budapesti koncertjei tették az Ave verum corpust a magyar zenei műveltség közös kincsévé.',
    laymanSummary:
      'Mozart háromperces csodája Liszt Ferencet is annyira lenyűgözte, hogy saját zongora- és orgonadarabba szőtte bele! Itthon pedig Kodály Zoltán kórusmozgalma és Ferencsik János koncertjei tették az Ave verum corpust a magyar énekkarok egyik legkedvesebb darabjává.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'richter-recomposed': {
    workId: 'richter-recomposed',
    headline:
      'Barokk Vivaldi-hagyomány és kortárs repetitív zene találkozása a magyar koncertéletben',
    triviaBullets: [
      'A 18. századi Esterházy-udvartól a 20. századi magyar kamarazenekari iskoláig Vivaldi A négy évszaka mélyen beágyazódott a hazai zenei emlékezetbe, ezért Max Richter 2012-es újrakomponálása Budapesten is azonnali visszhangra talált.',
      'Richter posztminimalista hurkai és fáziseltolódásai rokon szellemiségűek azzal a repetitív-minimalista magyar zeneszerzői áramlattal, amely az 1970-es évektől a budapesti Új Zenei Stúdió műhelyében bontakozott ki.',
      'A budapesti Müpa és a Zeneakadémia koncertjein a Recomposed ciklus napjainkban is népszerű híd a barokk mesterek és a kortárs zene iránt nyitott új közönség között.',
    ],
    historicalAnalysis:
      'Szabolcsi Bence és a 20. századi magyar zenetörténeti összefoglalók egyaránt megmutatják, hogyan képesek az itáliai barokk formai archetípusok évszázadokkal később is új alkotói energiát felszabadítani. A II. világháború utáni magyar kortárs zene repetitív-kísérletező hagyománya és a hazai Vivaldi-kultusz együtt teremti meg azt a nyitott közeget, amelyben Max Richter 2012-es ciklusa itthon is otthonra talált.',
    laymanSummary:
      'Magyarországon a 18. századi Esterházy-kastélytól a mai Müpa és Zeneakadémia telt házas estjeiig hatalmas hagyománya van Vivaldi zenéjének és a modern repetitív irányzatoknak is: Max Richter újrakomponált Négy évszaka pontosan ezt a két világot köti össze.',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Esterházy Miklós József, herceg',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'kodaly-galanta': {
    workId: 'kodaly-galanta',
    headline:
      'Kodály Zoltán hét gyermekkori éve Galántán, a Filharmóniai Társaság 1933-as jubileuma és a BFZ',
    triviaBullets: [
      'Kodály Zoltán hároméves korától hét éven át (1885 - 1892) élt a felvidéki Galántán, ahol Mihók cigányprímás bandáját hallgatva életre szólóan megszerette a 19. századi magyar verbunkos hangszeres dallamvilágát.',
      'A Galántai táncok az Erkel Ferenc által alapított Budapesti Filharmóniai Társaság Zenekara 80. jubileumi díszhangversenyére született, és 1933. október 23-án Dohnányi Ernő vezényletével aratott kirobbanó ősbemutatót Budapesten.',
      'A modern magyar zenekari hagyományban Fischer Iván és a Budapesti Fesztiválzenekar (amelyet a Szalonban is meghallgathatsz) világszerte etalonná emelte a mű ruganyos, táncos verbunkos-előadásmódját.',
    ],
    historicalAnalysis:
      'Kodály 1933-ban egy 1800 körül Bécsben megjelent galántai verbunkos-füzetből merítve írta meg a Galántai táncokat, amely egyszerre gyermekkori emlékirat és a 19. századi magyar nemzeti verbunkoshagyomány 20. századi szimfonikus betetőzése. Dohnányi Ernő 1933-as budapesti ősbemutatója, Ferencsik János klasszikus előadásai és Fischer Iván mai interpretációi egyetlen élő magyar zenekari láncolatot alkotnak.',
    laymanSummary:
      'Kodály Zoltán hét gyönyörű gyermekkori évet töltött Galántán, ahol a híres helyi cigányzenekar dallamai mélyen a szívébe vésődtek. Negyven évvel később ezekből az emlékekből írta meg a budapesti Filharmóniai Társaság 80. születésnapjára a magyar szimfonikus zene egyik legtüzesebb mesterművét, amelyet itt Fischer Iván és a Budapesti Fesztiválzenekar előadásában is hallhatsz!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'kodaly-hary-janos': {
    workId: 'kodaly-hary-janos',
    headline:
      '1926-os operaházi ősbemutató, Garay János obsitos meséje és a budapesti koncertcimbalom diadalútja',
    triviaBullets: [
      'A Háry János daljátékot 1926. október 16-án mutatták be a budapesti Magyar Királyi Operaházban Paulini Béla és Harsányi Zsolt szövegkönyvével, amely Garay János 1843-as Az obsitos című híres költeményére épül.',
      'Kodály a nagyzenekari szvit (1927) szívébe emelte a Budapesten Schunda Vencel József által 1874-ben továbbfejlesztett magyar koncertcimbalmot, amely a Dal és az Intermezzo tételek összetéveszthetetlen nemzeti hangszínét adja.',
      'A mű magyar előadástörténetét Ferencsik János és a Magyar Állami Operaház generációi, valamint a nemzetközi koncerttermekben Fischer Iván és a Budapesti Fesztiválzenekar tették világszerte ünnepelt kedvenccé.',
    ],
    historicalAnalysis:
      'A Háry János a 20. századi magyar nemzeti daljáték legnépszerűbb alkotása, amelyben Kodály Zoltán az autentikus magyar népdalkincset („Tiszán innen, Dunán túl”, „A jó lovas katonának”) és a 19. századi verbunkost sziporkázó humorral és mesteri nagyzenekari hangszereléssel egyesítette. A koncertcimbalom szimfonikus főszerepe a magyar hangszertörténetet is beírta a világ hangversenytermeibe.',
    laymanSummary:
      'Háry János, a nagyotmondó magyar obsitos huszár meséje 1926-ban a budapesti Operaházban indult világhódító útjára! A zenekari szvitben Kodály a Budapesten tökéletesített magyar koncertcimbalmot emelte szólóhangszerré, így a világ minden nagy koncerttermében igazi magyar hangszín csendül fel.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'tchaikovsky-nutcracker': {
    workId: 'tchaikovsky-nutcracker',
    headline:
      'A budapesti Operaház több mint 70 éves karácsonyi Diótörő-hagyománya és a cseleszta útja Bartókig',
    triviaBullets: [
      'A Magyar Állami Operaházban 1950-ben mutatták be Vaszilij Vajnonen legendás Diótörő-koreográfiáját Oláh Gusztáv díszleteivel, amely több mint hat évtizeden át, majd modernizált változatban máig több mint 70 éves magyar karácsonyi színházi hagyományt teremtett.',
      'Csajkovszkij 1891-ben Párizsban fedezte fel Auguste Mustel új hangszerét, a cselesztát, és a Cukortündér táncával tette világhírűvé: pontosan ez a titokzatos billentyűs harangszín lett 1936-ban Budapesten Bartók Béla Sz. 106-os művének másik főszereplője.',
      'A Diótörő szvit karácsonyi családi matinékon és az Operaház adventi előadásain magyar gyermekek generációinak jelentette az első találkozást a szimfonikus zenekarral és a klasszikus balettel.',
    ],
    historicalAnalysis:
      'A budapesti Magyar Állami Operaház balett-együttesének történetében A diótörő 1950-es színrevitele fordulópont volt: az adventi időszak legkeresettebb családi eseményévé vált, amely színház- és táncművészeti generációkat nevelt fel. Zenetörténetileg különösen szép magyar ív, hogy a Csajkovszkij által 1892-ben szimfonikus reflektorfénybe emelt cseleszta negyvennégy évvel később Bartók budapesti főművében (Sz. 106) új, modern poétikai világot nyitott.',
    laymanSummary:
      'Magyarországon már több mint hetven éve szinte elképzelhetetlen a karácsony a budapesti Operaház Diótörő-előadásai nélkül! Ráadásul az a csillogó, tündéri cseleszta, amelyet Csajkovszkij titokban csempészett Párizsból a Cukortündér táncába, később Budapesten Bartók Béla egyik legnagyobb remekművét is megihlette.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'handel-messiah': {
    workId: 'handel-messiah',
    headline:
      'Kodály magyar kórusmozgalma, Ferencsik János oratóriumai és a budapesti karácsonyi Messiás-hagyomány',
    triviaBullets: [
      'Kodály Zoltán 20. századi magyar kórusmozgalma és a Zeneakadémia énekkari kultúrája olyan magas színvonalú vegyeskarokat teremtett itthon, amelyek számára Händel Messiásának nagy kórustételei (különösen a Halleluja) ünnepi csúcsponttá váltak.',
      'Ferencsik János és a 20. századi budapesti oratórium-hangversenyek rendszeresen műsoron tartották Händel Messiását a Zeneakadémián és a fővárosi templomokban.',
      'A II. világháború utáni hazai régizenei mozgalom (többek között a korabeli hangszeres magyar együttesek és kamarakórusok) visszahozta Budapest adventi hangversenyéletébe Händel 1742-es dublini, áttetsző barokk hangzásideálját.',
    ],
    historicalAnalysis:
      'Szabolcsi Bence zenetörténeti munkái már a 20. század közepén kiemelték Händel oratóriumainak drámai közösségteremtő erejét, amely szoros rokonságban állt Kodály Zoltán éneklő Magyarország eszményével. Ferencsik János monumentális pesti előadásaitól a mai historikus magyar kórus- és zenekari együttesek karácsonyi Messiás-koncertjeiig a HWV 56 a hazai ünnepi koncertkánon állandó tartópillére.',
    laymanSummary:
      'Händel Messiása és a világhírű Halleluja kórus Budapesten is az adventi-karácsonyi szezon egyik legnagyobb ünnepe: Kodály Zoltán kórusiskolája, Ferencsik János legendás oratórium-estjei és a mai magyar régizenei együttesek együtt tették itthon is igazi közösségi élménnyé.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'gruber-silent-night': {
    workId: 'gruber-silent-night',
    headline:
      'Az osztrák-magyar kulturális térség közös karácsonyi öröksége és a „Csendes éj” magyar hagyománya',
    triviaBullets: [
      'Franz Xaver Gruber és Joseph Mohr 1818-as salzburgi (oberndorfi) éneke a 19. századi osztrák-magyar kulturális térségen át gyorsan eljutott Magyarországra, ahol „Csendes éj, szentséges éj” kezdettel a magyar karácsonyesték legismertebb közös dalává vált.',
      'A 19. század közepétől a magyar egyházi és polgári énekeskönyvekbe is beépült (többek között a katolikus és protestáns gyülekezeti gyakorlatban is meghonosodva), összekötve a családi karácsonyfa körüli éneklést az éjféli misékkel.',
      'A Bécsi Fiúkórus (Wiener Sängerknaben) közép-európai karácsonyi hangzásideálja, valamint Kodály Zoltán 20. századi magyar iskolai és templomi énekkultúrája generációkon át őrizte meg a dal egyszerű, békés 6/8-os ringását.',
    ],
    historicalAnalysis:
      'A Stille Nacht 1818-as oberndorfi születése ugyanabba a közép-európai kulturális közegbe tartozik, amelyben a 19. századi magyar városi és templomi énekkultúra is formálódott (Liszt Ferenc és Erkel Ferenc korszakától a 20. századi Kodály-féle énektanításig). A magyar nyelvű változat az elmúlt másfél évszázadban elválaszthatatlan részévé vált a hazai szenteste meghitt családi rituáléjának.',
    laymanSummary:
      'A „Csendes éj, szentséges éj” a szomszédos Salzburg mellől, az egykori közös osztrák-magyar térségből érkezett hozzánk, és már a 19. század óta szinte minden magyar otthonban és templomban ezzel a békés, ringatózó dallammal kezdődik a szenteste.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'leontovych-carol': {
    workId: 'leontovych-carol',
    headline:
      'Közép- és kelet-európai népdalpolifónia: Leontovych Scsedrikje, Bartók és Kodály párhuzama',
    triviaBullets: [
      'Mykola Leontovych pontosan ugyanabban a 20. század eleji évtizedben (1901 - 1919) fordult az ukrán paraszti rituális népdalok polifonikus feldolgozása felé, amikor Bartók Béla és Kodály Zoltán elindította a magyar és kárpát-medencei népzenekutatást.',
      'A Scsedrik ősi, négyhangos ukrán újévi köszöntő ostinatója szerkezetében szoros rokonságot mutat a magyar és kelet-európai téli regös- és köszöntőénekek ismétlődő, varázsló ritmusvilágával.',
      'Kodály Zoltán világhírű a cappella kórusmozgalmának köszönhetően a magyar vegyeskarok és ifjúsági énekkarok téli-karácsonyi hangversenyein a Carol of the Bells és az eredeti Scsedrik egyaránt kedvelt repertoárdarab.',
    ],
    historicalAnalysis:
      'Az 1916-os kijevi Scsedrik-bemutató a 20. század eleji közép- és kelet-európai népzenei megújulás egyik legszebb kórusművészeti párhuzama Bartók Béla és Kodály Zoltán életműve mellett. Mindkét műhely felismerte, hogy egy archaikus, kis hangterjedelmű népi dallammagból (ostinatóból) a modern ellenpont eszközeivel önálló, világszínvonalú műzenei miniatúra építhető.',
    laymanSummary:
      'Ahogy Bartók és Kodály a magyar falvak ősi népdalaiból teremtett világhírű kóruszenét, ugyanebben az időben gyűjtötte és dolgozta fel az ukrán Mykola Leontovych a Scsedrik apró, négyhangos téli köszöntődallamát, amely ma Carol of the Bells néven a magyar kórusok karácsonyi koncertjein is rendszeresen felcsendül.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'handel-messiah-part1': {
    workId: 'handel-messiah-part1',
    headline:
      'Adventi Messiás-estek Budapesten: Ferencsik János, a Zeneakadémia kórusai és a hazai régizenei megújulás',
    triviaBullets: [
      'A budapesti Zeneakadémia Nagytermében és a fővárosi templomokban a Messiás teljes karácsonyi I. része (a Pifa pasztoráltól a For unto us a Child is born és Glory to God kórusokig) az adventi koncertévad egyik legkedveltebb pillére.',
      'Ferencsik János és a 20. századi magyar oratórium-karmesterek generációi a Kodály Zoltán által felépített hazai énekkari kultúrára támaszkodva honosították meg a teljes Händel-oratóriumok igényes magyar koncertgyakorlatát.',
      'A hazai historikus együttesek és a Zeneakadémia régizenei műhelye a II. világháború utáni évtizedektől napjainkig visszahozták a karcsú, táncos artikulációjú 18. századi Händel-hangzást a magyar koncerttermekbe.',
    ],
    historicalAnalysis:
      'Szabolcsi Bence magyar zenetörténeti munkássága különös hangsúllyal méltatta Händel oratóriumainak bibliai-drámai ívét, amely a magyar oratóriuméletben Kodály Zoltán kórusnevelése és Ferencsik János monumentális pesti előadásai nyomán vált élő közösségi kincsünkké. A teljes karácsonyi I. rész előadása ma már mind nagyzenekari, mind korabeli hangszeres formában a hazai ünnepi kánon része.',
    laymanSummary:
      'Budapesten is egyre többen fedezik fel, hogy a Messiás nem csak a Halleluja kórusból áll: az adventi Zeneakadémia-esteken Ferencsik János hagyományától a mai magyar régizenei együttesekig a teljes karácsonyi első rész hozza el az igazi ünnepi varázslatot.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'telemann-trumpet-d': {
    workId: 'telemann-trumpet-d',
    headline:
      'Telemann közép-európai népi ihletése, a fertődi barokk trombitakultúra és a magyar fúvósiskola',
    triviaBullets: [
      'Georg Philipp Telemann soraubeli és felső-sziléziai évei során személyesen is megismerkedett a közép-kelet-európai (lengyel, morva és Kárpát-medencei szomszédságú) népi hangszeres muzsikával, amelyet egész életében „barbár szépségű” ihletforrásként dicsért.',
      'A 18. századi magyarországi főúri udvarokban (köztük az Esterházyak fertődi és kismartoni rezidenciáján) a barokk trombitaversenyek és kamaradarabok a főúri ünnepségek és udvari koncertek elengedhetetlen darabjai voltak.',
      'A budapesti Zeneakadémia világhírű rézfúvós-iskolájában Telemann D-dúr trombitaversenye máig a barokk stílusismeret, a tiszta intonáció és a clarino-játék alapvető vizsga- és koncertrepertoárja.',
    ],
    historicalAnalysis:
      'A 18. századi közép-európai zenei térség élő hálózatában Telemann művei gyorsan eljutottak a Habsburg Birodalom és Magyarország főúri kottatáraiba is, közvetlen előzményként készítve elő Joseph Haydn későbbi eszterházai hangszeres műhelyét. A 20. század második felében a magyar kamara- és régizenei mozgalom (többek között a Liszt Ferenc Kamarazenekar és a hazai rézfúvós szólisták) tette Telemann trombitaversenyét a hazai koncertélet állandó kedvencévé.',
    laymanSummary:
      'Telemann lenyűgözve hallgatta a közép-európai falusi muzsikusok tüzes játékát, művei pedig már a 18. században eljutottak a magyar kastélyokba is. Ma a budapesti Zeneakadémián és hazai ünnepi koncerteken szinte minden trombitaművész első nagy barokk csúcsdarabjaként játssza ezt a ragyogó D-dúr versenyművet.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Esterházy Miklós József, herceg',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03957.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'telemann-hirten': {
    workId: 'telemann-hirten',
    headline:
      'A magyarországi barokk pásztorkantáták párhuzama és a hazai régizenei Telemann-felfedezés',
    triviaBullets: [
      'A 18. századi Magyarországon (a pozsonyi, soproni, győri és felvidéki protestáns és katolikus templomokban) élénk barokk karácsonyi kantáta- és pásztormise-kultúra virágzott, párhuzamosan Telemann hamburgi műhelyével.',
      'A „Die Hirten an der Krippe zu Bethlehem” négy evangélikus karácsonyi korálja (köztük az In dulci jubilo és a Gelobet seist du, Jesu Christ) a magyarországi protestáns énekeskönyvek évszázados hagyományával is szoros rokonságban áll.',
      'A II. világháború után kibontakozó magyar régizenei mozgalom és kamarakórus-kultúra (Szabolcsi Bence zenetörténeti munkáinak és Kodály énekkari örökségének talaján) nyitotta meg a hazai közönség előtt Telemann kései vokális remekműveit.',
    ],
    historicalAnalysis:
      'Magyarország 18. századi evangélikus városi kántorai (Sopron, Pozsony, Lőcse, Késmárk) szoros szellemi kapcsolatban álltak a német egyházzenei központokkal, így Lipcsével és Hamburggal is. Telemann kései, békevágyó pásztorkantátája ugyanazt az európai karácsonyi pásztorzenei nyelvet beszéli, amely a Kárpát-medencei barokk pastorellákban és a 20. századi magyar kórusreneszánszban is otthonra talált.',
    laymanSummary:
      'Telemann meghitt betlehemi pásztorkantátája azért is áll közel a magyar fülhöz, mert a régi soproni, győri és felvidéki templomokban ugyanebben a korban virágoztak a karácsonyi pásztorénekek és korálok, amelyekből a mai magyar régizenei együttesek is merítenek.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bach-bwv243': {
    workId: 'bach-bwv243',
    headline:
      'Baráth Emőke és a budapesti Liszt Ferenc Zeneművészeti Egyetem világhírű barokk énekiskolája',
    triviaBullets: [
      'A Szalon B felvételén Emmanuelle Haïm, a hr-Sinfonieorchester és a Chœur du Concert d\'Astrée oldalán a Liszt Ferenc-díjas magyar szoprán, Baráth Emőke énekli a D-dúr Magnificat csillogó szopránszólamát!',
      'Baráth Emőke a budapesti Liszt Ferenc Zeneművészeti Egyetemen (Pászthy Júlia növendékeként) sajátította el azt a kristálytiszta vokális kultúrát, amellyel a 2011-es innsbrucki Cesti-verseny győzteseként meghódította Európa vezető régizenei színpadait.',
      'Liszt Ferenc Zeneakadémia-alapításától Kodály kórusmozgalmán és Ferencsik János budapesti Bach-előadásain át egészen a mai magyar régizenei szólistákig (Baráth Emőke, Vashegyi György, az Orfeo Zenekar és a Purcell Kórus) töretlen ív köti Budapestet Bach vokális remekműveihez.',
    ],
    historicalAnalysis:
      'Johann Sebastian Bach ötszólamú D-dúr Magnificatja (BWV 243) a magyar koncertéletben a 20. század közepétől kezdve a nagy oratórium-estek ünnepi ékköve, miközben a 21. századra a budapesti Liszt Ferenc Zeneművészeti Egyetem régizenei és énekművész-képzése nemzetközi élvonalbeli barokk szólistákat adott a világnak. Baráth Emőke Emmanuelle Haïm oldalán rögzített élő Magnificat-előadása ennek a hazai ének- és kórushagyománynak az egyik legfényesebb kortárs bizonyítéka.',
    laymanSummary:
      'Különleges magyar büszkeség vár itt rád! A Hallgatóterem B felvételén a világhírű francia karmesternő, Emmanuelle Haïm koncertjén a budapesti Zeneakadémián nevelkedett Baráth Emőke szárnyaló szopránját hallhatod Bach D-dúr Magnificatjában, bizonyítva, milyen magasra jutott a magyar ének- és régizenei iskola.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bach-bwv140': {
    workId: 'bach-bwv140',
    headline:
      'A magyar protestáns korálhagyomány, az orgonista Bach-iskola és a „Wachet auf” hazai recepciója',
    triviaBullets: [
      'Philipp Nicolai 1599-es „Wachet auf, ruft uns die Stimme” dallama („Ébredj, jertek, szól a szózat” / „Ébredj, ó, szív”) évszázadok óta része a magyarországi evangélikus gyülekezeti énekkincsnek is.',
      'Bach saját 1748-as Schübler-korál orgonaátirata (BWV 645, a IV. tétel, „Zion hört die Wächter singen” feldolgozása) Liszt Ferenc budapesti Zeneakadémiája óta a magyar orgonaművészek (köztük Zalánfy Aladár, Gergely Ferenc és utódaik) egyik legkedveltebb adventi darabja.',
      'A 20. századi magyar kantáta- és kóruséletben Bartók, Kodály és Ferencsik János Bach-tisztelete alapozta meg, hogy a BWV 140 korálkantáta rendszeresen felcsendüljön Budapest templomaiban és hangversenytermeiben.',
    ],
    historicalAnalysis:
      'A korálkantáta műfaja a lutheránus közösségi éneklés és a művészi polifónia szintézise, amely szellemiségében mélyen rokon Kodály Zoltán 20. századi magyar kórusnevelésével és Szabolcsi Bence Bach-értelmezésével. A BWV 140 IV. tételének orgonaátirata (BWV 645) révén a mű dallama a magyar templomi orgonakultúrában is önálló, rendkívül népszerű életet él.',
    laymanSummary:
      'A „Wachet auf” híres, ringatózó dallamát Magyarországon sokan templomi orgonán hallják először, hiszen Bach maga is átírta orgonára! A magyar evangélikus énekeskönyvek, a Zeneakadémia orgonaiskolája és a hazai kórusok adventi hangversenyei egyaránt életben tartják ezt a ragyogó Bach-kantátát.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'adam-o-holy-night': {
    workId: 'adam-o-holy-night',
    headline:
      'Adolphe Adam budapesti Giselle-öröksége és az „Ó, szent éj” (Cantique de Noël) magyar karácsonyi élete',
    triviaBullets: [
      'Adolphe Adam neve Magyarországon már a 19. század óta elválaszthatatlan a Magyar Állami Operaház balett-társulatának legendás Giselle-előadásaitól, amelyek a magyar klasszikus balettművészet egyik próbakövét jelentik.',
      'A „Cantique de Noël” (O Holy Night) magyarul „Ó, szent éj” címmel vált a hazai templomi éjféli misék, adventi gálaestek és énekművész-koncertek egyik legkedveltebb romantikus karácsonyi szóló- és kórusénekévé.',
      'Luciano Pavarotti, aki a Szalon egyik felvételén az O Holy Night operai csúcspontját kelti életre, a magyar operarajongók körében és a budapesti operaházi hagyományban is ikonikus szerepet tölt be.',
    ],
    historicalAnalysis:
      'A párizsi romantikus zene már Liszt Ferenc és Erkel Ferenc korszakában intenzíven hatott a 19. századi pesti színházi és operai életre: Adolphe Adam színpadi művei (A lonjumeau-i postakocsis és a Giselle) korán meghonosodtak a magyar fővárosban. Az 1847-es Cantique de Noël ünnepi himnikus íve a 20. században az angol nyelvű lemez- és rádiókultúrán át vált a magyar karácsonyi koncertestek állandó, katartikus fénypontjává.',
    laymanSummary:
      'Adolphe Adamot itthon a budapesti Operaház gyönyörű Giselle balettjéről és az „Ó, szent éj” (O Holy Night) felemelő karácsonyi himnuszáról is ismerjük: templomi éjféli miséken, adventi koncerteken és Luciano Pavarotti legendás felvételén is milliók szívét melengeti meg minden decemberben.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'ravel-bolero': {
    workId: 'ravel-bolero',
    headline:
      'Maurice Ravel 1928-as budapesti vendégjátéka, Arányi Jelly ihlete és a magyar Operaház Boléro-balettjei',
    triviaBullets: [
      'Maurice Ravel szoros szakmai kapcsolatot ápolt a magyar hegedűiskolával: a budapesti születésű, Hubay Jenőnél tanult Arányi Jelly játéka ihlette 1924-ben híres Tzigane koncert-rapszódiáját.',
      'Ravel 1928 novemberében (éppen a Boléro párizsi ősbemutatójának évében) személyesen is fellépett Budapesten, ahol a Zeneakadémián és a fővárosi koncertéletben nagy lelkesedéssel fogadták műveit.',
      'A Boléro a Magyar Állami Operaház balettszínpadán és a magyar szimfonikus zenekarok (többek között a Nemzeti Filharmonikusok és a Budapesti Fesztiválzenekar) hangversenyein is évtizedek óta ünnepelt repertoárdarab.',
    ],
    historicalAnalysis:
      'A két világháború közötti Budapest élénk párbeszédben állt a párizsi modernizmussal: Bartók és Kodály francia kapcsolatai mellett Ravel személyes budapesti vendégszereplése és magyar muzsikusokkal való együttműködése hamar hazai klasszikussá tette műveit. A Boléro szimfonikus és koreográfiai ereje egyaránt meghatározó pontja maradt a magyar tánc- és koncertéletnek.',
    laymanSummary:
      'Tudtad, hogy Maurice Ravel pontosan a Boléro bemutatójának évében, 1928-ban Budapesten is koncertezett, egyik leghíresebb hegedűművét pedig egy budapesti születésű magyar hegedűművésznő, Arányi Jelly ihlette? A Boléro azóta is a budapesti Operaház és a hazai szimfonikus estek közönségkedvence.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'prokofiev-romeo-juliet': {
    workId: 'prokofiev-romeo-juliet',
    headline:
      'Seregi László legendás 1985-ös budapesti Rómeó és Júlia koreográfiája és a Bartók-Prokofjev párbeszéd',
    triviaBullets: [
      'Seregi László Kossuth-díjas magyar koreográfus 1985-ben a Magyar Állami Operaházban megalkotta a Rómeó és Júlia egyik legelismertebb európai balettváltozatát, amely évtizedek óta töretlen sikerrel szerepel Budapesten és külföldi színpadokon is.',
      'Prokofjev és Bartók Béla zenéje a két világháború közötti és a II. világháború utáni budapesti szimfonikus hangversenyéletben szoros műhelypárhuzamként élt egymás mellett a motorikus ritmika és a népi-modális erő terén.',
      'A Lovagok tánca (Montague-k és Capuletek) a hazai szimfonikus és ifjúsági koncertek egyik legismertebb 20. századi beavató részlete, amely azonnal megragadja a közönséget.',
    ],
    historicalAnalysis:
      'A 20. századi magyar balettművészet egyik legnagyobb nemzetközi diadala Seregi László 1985-ös Rómeó és Júlia koreográfiája a Magyar Állami Operaházban: a reneszánsz szenvedélyt és humoros életközeliséget Prokofjev drámai vezérmotívumaira építve teremtett időtálló magyar színpadi klasszikust. A mű szimfonikus szvitjei párhuzamosan a budapesti hangversenytermek állandó alappillérei lettek.',
    laymanSummary:
      'Ha Budapesten az Operaházban megnézed a Rómeó és Júliát, egy világhírű magyar alkotást látsz: Seregi László 1985-ös koreográfiája Prokofjev elsöprő zenéjére a magyar baletttörténet egyik legnagyobb büszkesége, amely a Lovagok táncát generációk emlékezetébe égette bele.',
    sources: [
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'wagner-tristan': {
    workId: 'wagner-tristan',
    headline:
      'Wagner pesti hangversenyei Liszt Ferenccel, a budapesti Operaház Wagner-korszaka és Marton Éva világsikere',
    triviaBullets: [
      'Richard Wagner 1863-ban és 1875-ben személyesen is vezényelt Pesten (1875-ben apósa és legfőbb szövetségese, Liszt Ferenc oldalán adott közös jótékonysági koncertet a Vigadóban a bayreuthi Festspielhaus javára).',
      'A budapesti Operaház Wagner-hagyománya világszínvonalú múltra tekint vissza: Gustav Mahler 1889-es magyar nyelvű Ring-bemutatóitól Ferencsik Jánoson és a budapesti pályakezdésű Solti Györgyön át a Müpa Budapesti Wagner-napok sorozatáig ível.',
      'A Kossuth-díjas magyar drámai szoprán, Marton Éva Bayreuthban és a világ vezető operaházaiban is ünnepelt Wagner-hősnőként öregbítette a magyar énekiskola hírnevét.',
    ],
    historicalAnalysis:
      'Wagner életműve elválaszthatatlanul összefonódott a magyar zenetörténettel: Liszt Ferenc önzetlen barátsága, anyagi és művészi támogatása, majd Cosima Liszt házassága Bayreuth szellemi alapjait is meghatározta. Magyarországon Erkel Ferenc, Richter János, Gustav Mahler, Ferencsik János és Solti György munkássága emelte a Trisztán és Izoldát a hazai operakultúra egyik legmagasabb mércéjévé.',
    laymanSummary:
      'Richard Wagner többször is járt és vezényelt Pesten, sőt Liszt Ferenc lányát, Cosimát vette feleségül! A budapesti Vigadóban Liszt oldalán adott közös koncertet, a magyar Operaház és a Müpa Wagner-napjai pedig máig Európa egyik legfontosabb Wagner-központjává teszik Budapestet.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Solti György',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'strauss-zarathustra': {
    workId: 'strauss-zarathustra',
    headline:
      'Bartók Béla 1902-es budapesti „villámcsapása” a Zarathustra hallgatásakor és Strauss pesti vendégfellépései',
    triviaBullets: [
      'A magyar zenetörténet egyik leghíresebb fordulópontja 1902 februárjában történt Budapesten: a húszéves Bartók Béla Kerner István vezényletével hallotta az Imígyen szóla Zarathustrát, és később saját önéletrajzában úgy írta le az élményt, mintha „villámcsapás érte volna” alkotói bénultságából.',
      'A Zarathustra ihletése nyomán született meg Bartók első nagy szimfonikus költeménye, az 1903-as Kossuth, amely a modern magyar zenekari stílus születését jelezte.',
      'Maga Richard Strauss is több alkalommal vendégszerepelt karmesterként Budapesten (a Magyar Királyi Operaházban és a Filharmóniai Társaság hangversenyein), műveit pedig Ferencsik János és Solti György is világszínvonalon tolmácsolta.',
    ],
    historicalAnalysis:
      'Ritkán mutatható ki olyan közvetlen zenetörténeti láncreakció, mint a Zarathustra 1902-es budapesti előadásának hatása a fiatal Bartók Bélára. A német szimfonikus költemény merész hangszerelése és szabad formálása kiszabadította Bartókot a korai konzervatóriumi akadémizmusból, és megnyitotta az utat a Kossuth szimfonikus költemény, majd a 20. századi magyar szimfonikus iskola felé.',
    laymanSummary:
      'Tudtad, hogy Richard Strauss Zarathustrája „ébresztette fel” a fiatal Bartók Bélát? Amikor a húszéves Bartók 1902-ben Budapesten meghallotta ezt a művet, saját szavai szerint villámcsapásként érte a zenekar ereje, és azonnal új lendülettel látott neki saját nagy szimfonikus művei megírásának!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'zimmer-interstellar': {
    workId: 'zimmer-interstellar',
    headline:
      'Hans Zimmer teltházas budapesti arénakoncertjei, a magyar filmzenei örökség és a Müpa nagyorgonája',
    triviaBullets: [
      'Hans Zimmer nagyszabású élő szimfonikus turnéival (Hans Zimmer Live) többször is teltházas sikert aratott Budapesten a Papp László Budapest Sportarénában és az MVM Dome-ban, ahol az Interstellar szvit minden este a program katartikus csúcspontja.',
      'Magyarország a hollywoodi szimfonikus filmzene egyik bölcsője és mai fellegvára: a háromszoros Oscar-díjas Rózsa Miklós örökségétől napjaink nemzetközi szuperprodukcióit rögzítő budapesti zenekarokig (például Budapest Scoring) élő a híd Budapest és Hollywood között.',
      'Az Interstellar orgonás-zenekari világához különleges hazai párhuzamot ad a budapesti Müpa Bartók Béla Nemzeti Hangversenyterem monumentális koncertorgonája, ahol rendszeresen szólalnak meg szimfonikus és filmzenei orgonagálák.',
    ],
    historicalAnalysis:
      'A 20. század második felétől és a 21. század elején a magyar szimfonikus előadóművészet és orgonakultúra természetes otthona lett a kortárs filmzenének is. A Liszt Ferenc által alapított Zeneakadémia hangszeres képzése és a budapesti stúdió- és koncertélet tette lehetővé, hogy Hans Zimmer zenéje itthon nemcsak mozivásznon, hanem élő szimfonikus és orgonakoncerteken is generációkat kapcsoljon össze.',
    laymanSummary:
      'Hans Zimmer többször is megtöltötte Budapest legnagyobb arénáit, és az Interstellar zúgó orgonaszólói itthon is óriási rajongótábort hoztak a szimfonikus zenének! Ráadásul a magyar zenészek Rózsa Miklós óta a mai budapesti filmzenei felvételekig és a Müpa hatalmas orgonájáig aktív részesei ennek a világnak.',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'rachmaninoff-op3-2': {
    workId: 'rachmaninoff-op3-2',
    headline:
      'Rahmanyinov budapesti zongoraestjei és a Zeneakadémia nagy orosz-romantikus zongoraiskolája',
    triviaBullets: [
      'Szergej Rahmanyinov az 1920-as és 1930-as években európai turnéi során többször is adott nagy sikerű zongoraestet Budapesten, ahol a Zeneakadémia közönsége és művészvilága hatalmas tisztelettel fogadta játékát.',
      'A budapesti Liszt Ferenc Zeneakadémia zongoraiskolája (Dohnányi Ernőtől Cziffra Györgyön és Vásáry Tamáson át Kocsis Zoltánig) generációkon keresztül ápolta az orosz romantikus zongorairodalom, köztük Rahmanyinov prelűdjeinek és zongoraversenyeinek mély hangszínkultúráját.',
      'Kocsis Zoltán világszerte elismert Rahmanyinov-lemezfelvételei (zongoraversenyek és szólódarabok) a 20. század végének legkarakteresebb magyar-orosz zongoraművészeti hídját építették fel.',
    ],
    historicalAnalysis:
      'Liszt Ferenc budapesti zongoraiskolája és az orosz romantikus virtuozitás (Rahmanyinov tanára, Alekszandr Ziloti maga is Liszt weimari tanítványa volt!) közvetlen pedagógiai rokonságban állt egymással. Ez a szellemi vérrokonság magyarázza, miért aratott Rahmanyinov budapesti fellépésein rendkívüli sikert, és miért maradt a cisz-moll prelűd a hazai zongoraoktatás és koncertpódiumok egyik örök darabja.',
    laymanSummary:
      'Tudtad, hogy Rahmanyinov egyik zongoratanára közvetlenül Liszt Ferencnél tanult, és maga Rahmanyinov is többször koncertezett Budapesten? Nem véletlen, hogy a magyar zongoristák Cziffra Györgytől Kocsis Zoltánig és Vásáry Tamásig olyan mély átéléssel játsszák ezt a drámai, harangzúgó prelűdöt.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
    ],
  },
};

export function getHungarianConnectionForWork(
  workId: string,
): HungarianConnection | undefined {
  return HUNGARIAN_CONNECTIONS[workId];
}
