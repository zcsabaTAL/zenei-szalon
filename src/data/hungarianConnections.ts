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

  'hurrian-hymn-h6': {
    workId: 'hurrian-hymn-h6',
    headline:
      'Szabolcsi Bence keleti dallamtörténeti iskolája és a magyar ókortudomány közel-keleti zenei kutatásai',
    triviaBullets: [
      'Szabolcsi Bence, a magyar zenetudomány világhírű alapítója A melódia története című munkájában elsőként kötötte össze a régi keleti és mezopotámiai pentaton-diatonikus dallamrétegeket az egyetemes európai és magyar zenetörténettel.',
      'A magyar ókortudományi iskola (köztük Ritoók Zsigmond akadémikus és a budapesti ELTE ókori kutatói) nemzetközileg is elismert munkát végzett az ókori keleti és görög zeneelmélet, valamint a himnuszköltészet filológiai feltárásában.',
      'A budapesti Szépművészeti Múzeum ókori gyűjteménye és az MTA Zenetudományi Intézete rendszeresen kapcsolja össze a régészeti hangszerleletek kutatását a kortárs hangrekonstrukciós kísérletekkel.',
    ],
    historicalAnalysis:
      'Bár a Kr. e. 1400 körül ékírással rögzített ugariti Hurri himnusz több mint kétezer évvel megelőzi a Kárpát-medencei honfoglalást, a magyar összehasonlító zenetudomány különösen érzékeny volt a közel-keleti és belső-ázsiai régi hangsorok rokonítására. Szabolcsi Bence, Kodály Zoltán és Ritoók Zsigmond munkássága hidat épített az ókori régészet, az ékírásos filológia és az élő zenetörténeti elemzés között.',
    laymanSummary:
      'A világ legrégebbi kottája Szíriából, Ugaritból került elő, mégis van hozzá magyar szál: Szabolcsi Bence és Ritoók Zsigmond világhírű magyar tudósok évtizedeken át kutatták, hogyan kapcsolódnak az ókori Kelet ősi dallamai és hangszerei az európai zene kezdeteihez.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Ókortudomány (Ritoók Zsigmond)',
        url: 'https://mek.oszk.hu/02100/02185/html/1287.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'greco-roman-seikilos-mesomedes': {
    workId: 'greco-roman-seikilos-mesomedes',
    headline:
      'Az aquincumi római víziorgona (hydraulis, Kr. u. 228): Budapest világszenzációja a római zenetörténetből',
    triviaBullets: [
      'Budapesten, az óbudai Aquincumban került elő 1931-ben Nagy Lajos régész ásatásán a világ egyetlen viszonylag épségben fennmaradt római kori orgonája, a Kr. u. 228-ból származó aquincumi víziorgona (hydraulis).',
      'A hangszer bronz ajánlótáblája pontosan megőrizte adományozója nevét is: Gaius Iulius Viatorinus decurio ajándékozta az aquincumi posztósok és tűzoltók testületének (collegium centonariorum).',
      'Az 52 bronzsíppal és négy regiszterrel épült budapesti hangszer 13 hangú kromatikus-diatonikus hangkészlete bizonyítja, hogy a Hadrianus és a Severus-császárok korában (amikor Meszomédész és Szeikilosz énekei is éltek) a római Pannonia provincia élénk hangszeres kultúrával bírt.',
    ],
    historicalAnalysis:
      'Míg Itáliából és Rómából egyetlen klasszikus latin kotta sem maradt fenn, addig a Duna-parti Aquincum (a mai Budapest) adta a világnak a római zeneélet legfontosabb régészeti hangszertárgyi bizonyítékát. Nagy Lajos 1933-as monográfiája óta a hangszer több megszólaltatható rekonstrukciója is elkészült, így a Szeikilosz-sírfelirat és Meszomédész görög-római himnuszai szoros időbeli és kulturális rokonságban állnak a magyar főváros római kori örökségével.',
    laymanSummary:
      'Tudtad, hogy a világ egyetlen fennmaradt római kori orgonáját itt, Budapesten, Óbudán találták meg? Az aquincumi víziorgona Kr. u. 228-ból származik, és pontosan abban a római császárkorban szólt, amikor Szeikilosz és Meszomédész dalait énekelték!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Nagy Lajos (az aquincumi orgona feltárója)',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/11042.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Ókortudomány (Ritoók Zsigmond)',
        url: 'https://mek.oszk.hu/02100/02185/html/1287.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Régészet (Ilon Gábor)',
        url: 'https://mek.oszk.hu/02100/02185/html/1315.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'hildegard-o-ignis': {
    workId: 'hildegard-o-ignis',
    headline:
      'A Pray-kódex, az esztergomi gregorián rítus és a magyar középkori kolostori énekkultúra',
    triviaBullets: [
      'Ugyanabban a 12. században, amikor Bingeni Szent Hildegárd a Rajna-vidéki bencés apátságában megalkotta látomásos szekvenciáit, Magyarországon a boldvai bencés monostorban megszületett a kottás Pray-kódex (1192 - 1195), amely a Halotti beszéd mellett a korai magyarországi neumaírás egyik legfontosabb emléke.',
      'A középkori Magyar Királyságban önálló, Európa-szerte egyedi dallamvariánsokkal rendelkező liturgia, az esztergomi rítus virágzott, amelynek dallamkincsét a 20. században Rajeczky Benjámin, Dobszay László és Szendrei Janka tárta fel.',
      'A Schola Hungarica világhírű Hungaroton-lemezsorozata mutatta meg a nemzetközi közönségnek a középkori magyarországi és közép-európai egyszólamú énekkultúra gazdagságát.',
    ],
    historicalAnalysis:
      'Hildegárd O ignis Spiritus Paracliti című szekvenciája ugyanazon bencés monasztikus hálózatból nőtt ki, amely Szent István korától Pannonhalmán, Zalaváron és Esztergomban is meghonosította az egyszólamú latin liturgiát. Rajeczky Benjámin és a magyar gregorián-kutató iskola bebizonyította, hogy a magyarországi kódexek dallamvilága eleven párbeszédben állt a német-rajnai és itáliai kolostori központokkal.',
    laymanSummary:
      'Amikor Szent Hildegárd a 12. században megírta ezt a varázslatos, lebegő dallamot, itthon épp akkor jegyezték le a híres Pray-kódex első kottáit is! A magyar gregorián kutatók (Rajeczky Benjámintól a Schola Hungarica kórusig) máig élő hidat tartanak fenn ehhez a középkori világhoz.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Rajeczky Benjámin',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'perotin-viderunt-omnes': {
    workId: 'perotin-viderunt-omnes',
    headline:
      'III. Béla király párizsi diákjai, az esztergomi katedrálisiskola és a korai magyar többszólamúság',
    triviaBullets: [
      'A 12. század végén, pontosan Pérotin párizsi Notre-Dame-beli működésének éveiben (1198 körül), III. Béla magyar király második felesége Capet Margit francia királylány volt, és számos magyar klerikus (köztük az esztergomi és kalocsai főpapok) Párizsban, a Notre-Dame iskolájában tanult.',
      'A középkori magyarországi többszólamú gyakorlat (organum és discantus) emlékei a 14 - 15. századi hazai kódexekben (többek között a Szalkai-kódex zeneelméleti jegyzeteiben és a pozsonyi, kassai töredékekben) maradtak fenn.',
      'Rajeczky Benjámin és a magyar zenetörténészek kutatásai feltárták, hogyan jutott el a párizsi modális többszólamúság eszméje a közép-európai és magyar székesegyházi énekesiskolákba.',
    ],
    historicalAnalysis:
      'III. Béla uralkodása alatt a francia-magyar dinasztikus és egyetemi kapcsolatok rendkívüli intenzitásúak voltak: magyar diákok hallgatták közvetlenül Párizsban az épülő Notre-Dame boltívei alatt megszólaló új többszólamú organumokat. Ez a közvetlen párizsi-esztergomi kulturális híd készítette elő a középkori magyar egyházi zeneelmélet és többszólamú kórusgyakorlat kibontakozását.',
    laymanSummary:
      'Hihetetlen belegondolni, de amikor 1198 karácsonyán Párizsban először szólt Pérotin négyszólamú csodája, magyar diákok is ott tanultak a városban! III. Béla király francia kapcsolatai révén a legújabb párizsi katedráliszene híre gyorsan eljutott Esztergomig.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Rajeczky Benjámin',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'alfonso-cantigas': {
    workId: 'alfonso-cantigas',
    headline:
      'Árpád-házi Jolán spanyolországi királynéi öröksége, a Cantigas és a magyar régizenei reneszánsz',
    triviaBullets: [
      'X. Bölcs Alfonz kasztíliai király felesége, Aragóniai Jolán (Violante de Aragón), II. András magyar király unokája volt: édesanyja Árpád-házi Jolán magyar királylány, I. Jakab aragóniai király felesége!',
      'A Cantigas de Santa Maria több mint 400 középkori Mária-éneke rendkívül népszerű a magyar régizenei életben is: a Szalon A felvételét a magyar régizenei hangszeres művész, Arany Zoltán szólaltatja meg, és itthon a Kecskés Együttes és a Musica Historica is évtizedek óta játssza a ciklus darabjait.',
      'A középkori spanyol-magyar dinasztikus kapcsolatok mellett a magyar Mária-ének hagyomány (a Regnum Marianum dallamköre) közös európai zarándokzenei gyökereket mutat X. Alfonz gyűjteményével.',
    ],
    historicalAnalysis:
      'Kevés középkori zenei emlék rendelkezik olyan közvetlen családi kötelékkel az Árpád-házhoz, mint X. Bölcs Alfonz udvara: felesége, Aragóniai Jolán révén II. András magyar király unokája ült a kasztíliai trónon akkor, amikor a Cantigas de Santa Maria kódexei készültek. A 20. század második felétől a magyar régizenei mozgalom (többek között a Kecskés Együttes és Arany Zoltán előadásai) újra közel hozta ezt a színes ibériai-mediterrán hangzásvilágot a hazai közönséghez.',
    laymanSummary:
      'Tudtad, hogy a Cantigas de Santa Maria összeállítójának, X. Bölcs Alfonz spanyol királynak a felesége magyar királyi unoka volt (II. András unokája, Árpád-házi Jolán lánya)? Ráadásul a Szalon egyik felvételén magyar zenész, Arany Zoltán kelti életre ezt a középkori csodát!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Rajeczky Benjámin',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'machaut-messe-nostre-dame': {
    workId: 'machaut-messe-nostre-dame',
    headline:
      'A 14. századi francia-magyar Anjou-udvar és az Ars Nova eljutása a közép-európai térségbe',
    triviaBullets: [
      'Guillaume de Machaut éppen Nagy Lajos király (1342 - 1382) uralkodása idején írta meg a Messe de Nostre Dame-ot, amikor a francia eredetű Anjou-dinasztia visegrádi és budai udvara élénk diplomáciai és kulturális kapcsolatban állt Franciaországgal és Luxemburgi János cseh király (Machaut hosszú ideig szolgálatot teljesítő ura!) körével.',
      'A magyar zenetörténet-írásban Szabolcsi Bence, Rajeczky Benjámin és Bárdos Lajos mutatta be, hogyan vált Machaut izoritmikus miseciklusa a későbbi közép-európai és reneszánsz többszólamú misék alapkövévé.',
      'A 15. századi Szalkai-kódex (Sárospatak) tanúsítja, hogy a késő középkori magyar székesegyházi és kolostori iskolákban is tanították a menzurális kottaírás és a többszólamú ellenpont szabályait.',
    ],
    historicalAnalysis:
      'Machaut pályájának jelentős szakasza Luxemburgi János cseh király szolgálatában zajlott, akinek diplomáciai útjai (többek között az 1335-ös visegrádi királytalálkozó politikai korszakában!) közvetlenül érintették a Kárpát-medencét és a közép-európai udvarokat. Az Ars Nova új ritmikai és ciklusalkotó gondolkodása a 14 - 15. század fordulóján a magyarországi káptalani iskolákban és a budai udvarban is ismertté vált.',
    laymanSummary:
      'Machaut évtizedeken át Luxemburgi János cseh király titkára volt, pontosan abban a 14. században, amikor a cseh, lengyel és magyar királyok Visegrádon találkoztak! Így a zenetörténet első teljes ciklusmiséjének szelleme közvetlenül összefonódik a közép-európai Anjou-korral.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Rajeczky Benjámin',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bárdos Lajos',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01046.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'carmina-burana-medieval': {
    workId: 'carmina-burana-medieval',
    headline:
      'A középkori vágáns-diákok (goliárdok) a Kárpát-medencében, a magyar fordítások és a hazai régizenei előadások',
    triviaBullets: [
      'A 13. századi Codex Buranus (Carmina Burana) latin-német vágáns énekeit ugyanaz a vándorló egyetemi diák- és klerikusréteg hordozta Európa-szerte, amelynek tagjai a pécsi (1367), óbudai, bécsi és krakkói egyetemeket járó magyarországi diákok között is jelen voltak.',
      'A Carmina Burana középkori verseit a magyar irodalom legnagyobb költői (köztük Weöres Sándor, Radnóti Miklós, Jékely Zoltán és Lator László) ültették át remekművű magyar fordításokba.',
      'A magyar régizenei együttesek (köztük a Kecskés Együttes, a Musica Historica és a Schola Hungarica) számos budapesti és vidéki koncerten keltették életre a 13. századi kódex rekonstruált eredeti dallamait.',
    ],
    historicalAnalysis:
      'A benediktbeuerni kódex vágáns költészete szorosan kapcsolódik a közép-európai és bajor-osztrák kolostori-egyetemi térhez, amelyben a középkori Magyar Királyság értelmisége is mozgott. A 20. századi magyar irodalom- és zenetörténet (Szabolcsi Bence, Rajeczky Benjámin és a Nyugat-nemzedék költői fordításai) kettős hidat teremtett: egyszerre tette népszerűvé az eredeti középkori költészetet és Carl Orff modern feldolgozását.',
    laymanSummary:
      'A Carmina Burana lázadó, vidám vándordiákjai pontosan olyan egyetemisták voltak, mint a középkori magyar deákok, akik Bécsben, Krakkóban vagy Pécsett tanultak! A verseiket ráadásul olyan magyar költőóriások fordították le nekünk, mint Radnóti Miklós és Weöres Sándor.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Rajeczky Benjámin',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12663.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'danse-macabre-medieval': {
    workId: 'danse-macabre-medieval',
    headline:
      'Középkori magyar zarándokutak, a haláltánc-motívum hazai továbbélése és Liszt Ferenc Haláltánca',
    triviaBullets: [
      'A montserrati Llibre Vermell (1399) zarándoktáncai ugyanahhoz az európai kegyhely-hálózathoz tartoztak, amelyet a 14 - 15. században magyar zarándokok is rendszeresen látogattak (Santiago de Compostela, Róma és Aachen útvonalain).',
      'Az Ad mortem festinamus középkori „haláltánc-éneke” közvetlen szellemi előzménye a magyar zenetörténet egyik leghíresebb darabjának, Liszt Ferenc Totentanz (Haláltánc, S. 126) című művének, valamint a hazai középkori művészeti memento mori ábrázolásoknak.',
      'A hazai régizenei együttesek és Jordi Savall nagy sikerű budapesti (Müpa és Zeneakadémia) koncertjei a magyar koncertközönség kedvencévé tették a Llibre Vermell magával ragadó táncdallamait.',
    ],
    historicalAnalysis:
      'A késő középkori haláltánc-gondolat (Danse Macabre) a pestisjárványok korában egész Európát, köztük a Magyar Királyság városait és kolostorait is átjárta: a „halál előtt mindenki egyenlő” gondolata összeköti a katalán Llibre Vermell zarándoktáncát a későbbi magyar irodalmi és zenei feldolgozásokkal (Liszt Totentanzától a 20. századi táncszínházig).',
    laymanSummary:
      'Ez a 600 éves spanyol zarándoktánc ugyanabból a középkori haláltánc-világból született, amely évszázadokkal később Liszt Ferencet is megihlette a híres Totentanz megírására! Jordi Savall többször is elhozta ezt a lüktető zenét Budapestre, a Müpába és a Zeneakadémiára.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'josquin-ave-maria': {
    workId: 'josquin-ave-maria',
    headline:
      'Mátyás király budai reneszánsz udvara, Beatrix királyné itáliai zenészei és a franko-flamand polifónia',
    triviaBullets: [
      'Josquin des Prez pályájának itáliai csúcsidőszaka (Milánó, Róma, Ferrara) pontosan egybeesett Hunyadi Mátyás király és Aragóniai Beatrix királyné budai reneszánsz udvarának aranykorával, ahol a kor legnagyobb itáliai és németalföldi muzsikusai fordultak meg.',
      'A híres nápolyi zeneteoretikus, Johannes Tinctoris személyesen Aragóniai Beatrix magyar királynénak ajánlotta több alapvető zeneelméleti értekezését, és a ferrarai udvar nagy lantos-énekesét, Pietro Bonót is meghívták Budára.',
      'A budai királyi kápolna repertoárja a korabeli itáliai (milánói és ferrarai) udvarokéval vetekedett, így a franko-flamand motettaművészet, köztük Josquin stílusa a 15 - 16. század fordulóján közvetlenül hatott a magyarországi és erdélyi zeneéletre (és Bakfark Bálint Josquin-átirataira!).',
    ],
    historicalAnalysis:
      'Mátyás király budai udvara az Alpoktól északra az itáliai reneszánsz legelső és egyik legfényesebb központja volt: a pápai követek ámulattal írtak a budai királyi énekkar többszólamú polifóniájáról, amelyet a milánói és ferrarai (Josquin későbbi otthona!) udvarokkal mértek össze. Fél évszázaddal később a magyar-erdélyi Bakfark Bálint maga is több Josquin-motettát dolgozott fel lanttabulatúrára, továbbörökítve a mester tökéletes imitatív szerkesztését.',
    laymanSummary:
      'Amikor Josquin des Prez Itáliában megírta ezt a ragyogó Ave Mariát, Mátyás király budai várában is világszínvonalú reneszánsz kórus énekelt, Beatrix királyné itáliai kapcsolatai révén! Később pedig a mi Bakfark Bálintunk is rajongott Josquin zenéjéért, és lantra írta át a műveit.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: I. Mátyás király',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09732/10229.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bakfark Bálint',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/00627.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'palestrina-missa-papae-marcelli': {
    workId: 'palestrina-missa-papae-marcelli',
    headline:
      'Kodály Zoltán és Bárdos Lajos Palestrina-kultusza, valamint a magyar a cappella kórusmozgalom',
    triviaBullets: [
      'Kodály Zoltán a 20. századi magyar zenepedagógia és kóruskultúra két alappillérének a magyar népdalt és Palestrina tiszta a cappella polifóniáját tekintette; a Zeneakadémián generációk tanultak Palestrina-stílusú ellenpontot.',
      'Bárdos Lajos karnagy, zenetudós és zeneszerző a budapesti Palestrina Kórus (1925 - 1933) és a Cecilia Kórus élén országos reneszánsz kórusmozgalmat indított el, elterjesztve Palestrina miséit és motettáit.',
      'A Mátyás-templomban, az esztergomi bazilikában és a budapesti Zeneakadémián a Missa Papae Marcelli ma is a magyar egyházzenei és kórusrepertoár egyik legszentebb csúcsdarabja.',
    ],
    historicalAnalysis:
      'Palestrina tiszta, nyugodt, emberi hangra szabott ellenpontja különösen mély gyökeret vert Magyarországon: a 19. században Liszt Ferenc római egyházzenei korszakában fordult nagy tisztelettel Palestrina felé, a 20. században pedig Kodály Zoltán, Bárdos Lajos és Gárdonyi Zoltán emelte a Palestrina-ellenpontot a magyar zeneakadémiai zeneszerzés- és karvezetőképzés kötelező alapjává.',
    laymanSummary:
      'A magyar kórusélet világhírű, és ebben Palestrinának óriási szerepe van! Kodály Zoltán és Bárdos Lajos (aki egyenesen Palestrina Kórus néven vezetett énekkart Budapesten) azért taníttatta generációkkal Palestrina zenéjét, mert nála tisztábban senki sem bánik az emberi hangok összhangjával.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Bárdos Lajos',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01046.htm',
        sourceType: 'mek-oszk',
      },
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
    ],
  },

  'bakfark-fantasia': {
    workId: 'bakfark-fantasia',
    headline:
      'Bakfark Bálint: Brassótól Budán és Krakkón át Padováig, Benkő Dániel világhírű Hungaroton összkiadásáig',
    triviaBullets: [
      'Bakfark Bálint (Valentin Greff Bakfark, 1507 - 1576) a brassói születésű, Szapolyai János budai királyi udvarában nevelkedett magyar-erdélyi lantos volt, az első magyarországi születésű zeneszerző, aki egész Európában szupersztárként hódította meg a reneszánsz udvarokat (Lyon, Krakkó, Königsberg, Bécs, Gyulafehérvár, Padova).',
      'Az 1565-ös krakkói lantkönyvében büszkén „Pannonius” (magyarországi) jelzővel írta alá nevét, 1568 és 1571 között pedig János Zsigmond erdélyi fejedelem udvarában működött, ahol művészi érdemeiért nemesi birtokot kapott.',
      'Műveinek 20. századi újjászületése magyar zenetudósok és előadók diadala: Gombosi Ottó 1935-ös alapvető monográfiája, Homolya István és Benkő Dániel kritikai kiadása (Editio Musica Budapest), valamint Benkő Dániel ötlemezes Hungaroton Bakfark-összkiadása (és a Kecskés Együttes felvételei) tette újra világszerte hallhatóvá a fantáziákat.',
    ],
    historicalAnalysis:
      'Bakfark Bálint a 16. századi európai hangszerművészet igazi forradalmára volt: a többszólamú vokális reneszánsz polifóniát (Josquin, Gombert, Clemens non Papa technikáját) páratlan virtuozitással ültette át a tizenegy húros reneszánsz lantra. Bár 1576-ban a padovai pestisjárvány közeledtével kéziratait maga égette el, nyomtatott lyoni (1553) és krakkói (1565) lantkönyvei a magyar zenetörténet legértékesebb reneszánsz örökségét őrzik.',
    laymanSummary:
      'Bakfark Bálint volt a reneszánsz Magyarország első igazi európai világsztárja! Brassóban született, Budán nevelkedett, és olyan elképesztő ügyességgel játszott négyszólamú kóruszenét egyetlen lanton, hogy még lengyel mondás is született róla. A Szalonban Benkő Dániel és a Kecskés Együttes legendás magyar felvételein hallgathatod meg.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Bakfark Bálint',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/00627.htm',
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

  'monteverdi-orfeo': {
    workId: 'monteverdi-orfeo',
    headline:
      'A magyar régizenei opera-újjászületés: Capella Savaria, Vashegyi György és a Zeneakadémia barokk műhelye',
    triviaBullets: [
      'Claudio Monteverdi 1607-es L Orfeo című remekműve a 20. század második felében vált a magyar korhű barokk előadóművészet (historikus régizene) egyik zászlóshajójává, az 1981-ben Szombathelyen alapított Capella Savaria és a budapesti Orfeo Zenekar (amely egyenesen Monteverdi operájáról kapta a nevét!) révén.',
      'Vashegyi György karmester 1991-ben kifejezetten Monteverdi L Orfeo előadására alapította meg Budapesten az Orfeo Zenekart, amely azóta a Purcell Kórussal együtt nemzetközi rangú magyar régizenei műhellyé nőtte ki magát.',
      'A budapesti Liszt Ferenc Zeneakadémia régizenei tanszéke, a Magyar Állami Operaház és a Müpa rendszeresen tűzi műsorra Monteverdi operáit és madrigáljait, hazai és nemzetközi sztárok közreműködésével.',
    ],
    historicalAnalysis:
      'Monteverdi operája nemcsak az európai zenés színház 1607-es nyitánya, hanem a modern magyar korhű régizenei mozgalom szimbolikus születési pillanata is: az 1991-es budapesti Orfeo-produkcióból kinőtt együttesek és a Zeneakadémia historikus képzése emelte be Magyarországot a nemzetközi barokk operajátszás élvonalába.',
    laymanSummary:
      'Tudtad, hogy Magyarország egyik leghíresebb barokk együttese, az Orfeo Zenekar pontosan erről a Monteverdi-operáról kapta a nevét? Vashegyi György 1991-ben azért alapította meg Budapesten, hogy korhű hangszerekkel keltsék életre az operatörténet első nagy remekművét!',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'liszt-totentanz': {
    workId: 'liszt-totentanz',
    headline:
      'Liszt Ferenc budapesti zongoraiskolája, a Zeneakadémia öröksége és Kocsis Zoltán elsöprő Totentanz-interpretációja',
    triviaBullets: [
      'A Totentanz (Haláltánc, S. 126) a magyar romantika világsztárja, a budapesti Zeneakadémia 1875-ös alapító elnöke, Liszt Ferenc egyik legmerészebb zongorás-zenekari alkotása, amelyet 1865-ben Hans von Bülow mutatott be Hágában, majd hamarosan Pest-Budán is a Liszt-kör csodált darabja lett.',
      'A Szalon B felvételén a magyar zongora- és karmester-óriás, Kocsis Zoltán vezényli a Totentanzot Denis Matsuev elsöprő zongoraszólójával (EuroArts, 2011), amely a nemzetközi diszkográfia egyik legenergikusabb, démoni erejű koncertelőadása.',
      'Liszt kései magyar korszaka és a Totentanz ütőhangszeres-perkusszív zongorakezelése közvetlen előfutára lett Bartók Béla I. és II. zongoraversenyének, megteremtve a 20. századi magyar zongoraiskola markáns hangját.',
    ],
    historicalAnalysis:
      'Liszt Ferenc Haláltánca kulcsdarab a 19. századi magyar romantika és a 20. századi modernizmus között: a gregorián Dies irae szekvenciára épülő brutális akkord-ütések, glissandók és kísérteties fúgavariációk közvetlenül előrevetítik Bartók Béla és Dohnányi Ernő zongoraművészetét. A budapesti Zeneakadémia növendékei (Cziffra Györgytől Kocsis Zoltánig) generációkon át tették a Totentanzot a magyar zongoravirtuozitás névjegyévé.',
    laymanSummary:
      'A Totentanz a mi Liszt Ferencünk legvadabb, leglátványosabb zongorás-zenekari „horror-variációja”! Külön öröm, hogy a Szalonban Kocsis Zoltán vezényletével és Denis Matsuev kirobbanó szólójával is meghallgathatod, hogyan csap le a zongorára a középkori Dies irae dallama.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Bartók Béla',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/01171.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'orff-carmina-burana': {
    workId: 'orff-carmina-burana',
    headline:
      'Orff Schulwerk és a Kodály-módszer zenepedagógiai párhuzama, valamint a budapesti Carmina Burana-sikerek',
    triviaBullets: [
      'A 20. századi nemzetközi zenepedagógia két legnagyobb hatású rendszere Carl Orff Schulwerk módszere (ütőhangszeres ritmusjáték, osztinátó, elemi mozgás) és Kodály Zoltán magyar ének-zenei koncepciója (relatív szolmizáció, kóruséneklés): a két iskola világszerte kiegészítette egymást, és a magyar óvodai-iskolai zenepedagógia is szívesen használja az Orff-hangszereket.',
      'A Carmina Burana 1937-es frankfurti ősbemutatója után hamar meghódította a magyar koncerttermeket és színpadokat is: a Magyar Állami Operaház, az Erkel Színház, a Margitszigeti Szabadtéri Színpad és a Müpa egyik legbiztosabb teltházas közönségkedvence, gyakran táncszínházi koreográfiával.',
      'A magyar kórusmozgalom (amely Kodály és Bárdos nyomán épült fel) kiváló táptalajt adott ahhoz, hogy az O Fortuna és a hatalmas vegyeskari-gyermekkari tételek itthon is elemi erővel szólaljanak meg.',
    ],
    historicalAnalysis:
      'Carl Orff és Kodály Zoltán eltérő zenei nyelvből indult, mégis mély pedagógiai rokonság fűzte őket össze: mindketten hittek abban, hogy a zene elemi ritmusa, a közös éneklés és a tiszta pentaton-modális dallamvilág minden gyermek és felnőtt számára közvetlenül átélhető. A Carmina Burana ritmikai energiája és szcenikus ereje a 20. század második felétől a budapesti hangverseny- és balettélet egyik legnépszerűbb állandó műsordarabjává vált.',
    laymanSummary:
      'Ha valaha láttál iskolában vagy óvodában xilofont, metallofont és kézidobot (úgynevezett Orff-hangszereket), az pont ugyanennek a Carl Orffnak a találmánya, aki Kodály Zoltánnal együtt megreformálta a világ zeneoktatását! A Carmina Burana ráadásul Budapest szabadtéri színpadain és koncerttermeiben is évtizedek óta garantált teltház.',
    sources: [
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
      {
        label: 'Magyarország a XX. században: Táncművészet',
        url: 'https://mek.oszk.hu/02100/02185/html/544.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'verdi-aida': {
    workId: 'verdi-aida',
    headline:
      'Sümegi Eszter Kossuth-díjas Aida-alakításai, Erkel Ferenc pesti Verdi-hagyománya és a budapesti Operaház',
    triviaBullets: [
      'A magyar operaélet egyik nemzetközi csúcsteljesítménye Sümegi Eszter Kossuth-díjas szoprán Aida-megformálása: a Magyar Állami Operaház és a St. Margarethen-i kőfejtő operafesztivál hatalmas színpadán is drámai intenzitással és olaszos kantilénával keltette életre a „Ritorna vincitor!” belső vívódását.',
      'Giuseppe Verdi zenéje már a 19. század közepétől mélyen összefonódott a magyar nemzeti operakultúrával: Erkel Ferenc a pesti Nemzeti Színház élén az elsők között mutatta be Verdi remekműveit, az Aida pedig 1875-ben, alig négy évvel a kairói ősbemutató után megérkezett Budapestre.',
      'A 20. századi budapesti Aida-hagyományt Nádasdy Kálmán szuggesztív rendezései és Oláh Gusztáv monumentális díszlettervei emelték legendás rangra a Magyar Állami Operaházban.',
    ],
    historicalAnalysis:
      'Verdi operaművészete Magyarországon több volt itáliai importnál: a 19. századi magyar nemzeti opera megteremtője, Erkel Ferenc az olasz drámai dallamosságot és a magyar verbunkost ötvözte, a budapesti Operaház pedig 1884-es megnyitása óta a közép-európai Verdi-játszás egyik bástyája maradt. Nádasdy Kálmán és Oláh Gusztáv klasszikus színházi műhelyétől egészen Sümegi Eszter 21. századi, lélektanilag izzó Aida-alakításáig az opera máig a magyar közönség egyik legjobban szeretett csúcsdarabja.',
    laymanSummary:
      'Az Aida Budapesten már 1875 óta hatalmas kedvenc, és a Szalonban María José Siri (Riccardo Muti vezényletével) és Sonya Yoncheva felvételei mellett Sümegi Eszter Kossuth-díjas magyar szoprán elsöprő budapesti koncertfelvételét is összevetheted!',
    sources: [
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
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Oláh Gusztáv',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'brahms-hungarian-dances': {
    workId: 'brahms-hungarian-dances',
    headline:
      'Reményi Ede 1853-as turnéja, Kéler Béla Bártfai emlék csárdása, Joachim József és Doráti Antal',
    triviaBullets: [
      'A húszéves Johannes Brahms 1853 tavaszán a magyar hegedűvirtuóz, az 1848-as szabadságharc egykori menekültje, Reményi Ede zongorakísérőjeként indult észak-németországi koncertturnéra: itt szeretett bele egy életre a magyar verbunkos és csárdás lüktetésébe, amelyből később a 21 Magyar tánc született.',
      'A sorozat leghíresebb darabja, az 5. magyar tánc valójában nem ismeretlen népdalra épül, hanem a bártfai születésű magyar zeneszerző, Kéler Béla 1858-as „Bártfai emlék” című csárdásának dallamát dolgozza fel (Brahms őszintén népi eredetűnek hitte, ezért írta a címlapra: „feldolgozta”, nem pedig „komponálta”).',
      'Reményi Ede mutatta be Brahmsot a magyar születésű hegedűóriásnak, Joachim Józsefnek is (aki Brahms legfontosabb barátja és hegedűtanácsadója lett), a 20. században pedig Doráti Antal legendás London Symphony Orchestra-lemezfelvétele adta vissza a zenekari Magyar táncoknak az autentikus magyar tempóváltásokat és rubato tüzét.',
    ],
    historicalAnalysis:
      'Brahms Magyar táncai (WoO 1) a 19. századi német-magyar zenetörténeti találkozás legnépszerűbb emlékei. A gyűjtemény a korabeli magyar városi cigányzenekarok és műzenei csárdásszerzők (Kéler Béla, Rizner Ferenc, Windt Mór) repertoárját, a lassú-friss kontrasztot és a verbunkos bokázó ritmikát emelte be a nemzetközi hangversenytermekbe, évtizedekkel Bartók és Kodály parasztzenei gyűjtései előtt. Brahms tudatos becsületességgel jelölte meg kiadásain, hogy feldolgozóként dolgozott, és a művek világsikere egész Európában a magyar zene névjegyévé vált.',
    laymanSummary:
      'Brahms 20 évesen a magyar hegedűs, Reményi Ede zongorakísérőjeként turnézott, és ott zúgott bele a magyar csárdásba! A leghíresebb 5. magyar tánc dallamát pedig egy magyar szerző, Kéler Béla írta meg eredetileg „Bártfai emlék” címmel. A Szalonban Brahms eredeti 1869-es négykezes zongoraváltozatát (A és B felvétel) és Doráti Antal tüzes magyar nagyzenekari vezényletét (C felvétel) is meghallgathatod.',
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
        label: 'Magyar Színházművészeti Lexikon: Doráti Antal',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'beethoven-sym5': {
    workId: 'beethoven-sym5',
    headline:
      'Őszinte történelmi tisztázás (BBC Morse-V vs. 1956 Egmont) és a magyar Beethoven-karmesteriskola',
    triviaBullets: [
      'Fontos történelmi tisztázás: Beethoven V. szimfóniájának nyitó motívuma (ti-ti-ti-tá, vagyis „... -”) a II. világháborúban a BBC európai adásainak híres Morse-„V” (Victory, Győzelem) szabadságjele lett; az 1956-os magyar forradalom igazi, rádióból szóló szabadsághimnusza azonban NEM az V. szimfónia, hanem Beethoven Egmont-nyitánya volt!',
      'Ugyanakkor az V. szimfónia mélyen kapcsolódik a 20. századi magyar zenetörténethez: az 1956-os forradalom után menekült magyar muzsikusokból alakult Philharmonia Hungarica (Doráti Antal tiszteletbeli elnökségével) és a magyar Beethoven-karmesteriskola (Ferencsik János, Solti György, Doráti Antal, Fischer Iván) világhírűvé tette a magyar Beethoven-tolmácsolást.',
      'Beethoven magyarországi baráti köre (a martonvásári Brunszvik család, különösen Brunszvik Teréz és Jozefin, valamint Budán tartott hangversenyei) már a zeneszerző életében szoros személyes hidat vert Bécs és Magyarország között.',
    ],
    historicalAnalysis:
      'A zenei emlékezetben gyakran összemosódik a két Beethoven-jelkép, ezért a Zenei Szalon tudatosan különválasztja őket: a c-moll szimfónia kopogó főmotívuma az 1941-től sugárzott BBC „V for Victory” adásokkal vált a II. világháborús ellenállás jelképévé, míg 1956 október-novemberében a magyar rádióhallgatók fülében az Egmont-nyitány égett be a forradalom himnuszaként. Az V. szimfónia hazai előadástörténetét mégis óriási magyar névsor fémjelzi: Ferencsik János nemes arányú Zeneakadémia-koncertjeitől Solti György drámai Chicago-felvételein és Doráti Antal munkásságán át Fischer Iván áttetsző, retorikus amszterdami Concertgebouw-interpretációjáig.',
    laymanSummary:
      'Egy fontos és izgalmas történelmi pontosság: az V. szimfónia híres „ti-ti-ti-tá” nyitása a II. világháborús BBC-rádió Morse-„V” (Győzelem) jele volt, míg 1956 igazi magyar forradalmi himnusza az Egmont-nyitány! A magyar karmesterek (Ferencsik, Solti, Doráti és a Szalonban hallható Fischer Iván) viszont a világ élvonalába emelték az V. szimfónia előadását.',
    sources: [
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
      {
        label: 'Magyar Színházművészeti Lexikon: Doráti Antal',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Brunszvik Teréz',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'beethoven-egmont': {
    workId: 'beethoven-egmont',
    headline:
      'Az 1956-os magyar forradalom hiteles szabadsághimnusza: a parlamenti rádióstúdió és Ferencsik János emlékkoncertje',
    triviaBullets: [
      '1956 őszén, a magyar forradalom és szabadságharc napjaiban a Magyar Rádió parlamenti ideiglenes stúdiójának (a Szabad Kossuth Rádió) adásaiban újra és újra felhangzott Beethoven f-moll Egmont-nyitánya: a sötét elnyomásból az F-dúr „Győzelmi szimfóniába” kirobbanó 9 perces zene a magyar szabadságvágy kitörölhetetlen jelképévé vált.',
      'A forradalom leverése után, 1956. december 31-én Ferencsik János az Állami Hangversenyzenekar élén a budapesti Zeneakadémián tartott megrendítő év végi emlékkoncerten szólaltatta meg az Egmont-nyitányt, néma méltósággal tisztelegve a forradalom áldozatai előtt.',
      'A mű azóta minden október 23-án szerves része a magyar nemzeti emlékezetnek, és mély szellemi rokonságban áll a berlini fal 1989-es leomlását kísérő lipcsei Gewandhaus-hagyománnyal (Kurt Masur) is.',
    ],
    historicalAnalysis:
      'Goethe Egmont-drámájának 1810-es Beethoven-nyitánya a zsarnoksággal szembeszálló, halálában is erkölcsi győzelmet arató hős zenei portréja. Magyarországon ez a drámai ív 1956. október-novemberében történelmi valósággá vált: a Bródy Sándor utcai rádióostrom után az Országházban berendezett ideiglenes stúdió szünetjeleként és zenei kiáltványaként az Egmont-nyitány kísérte a sorsdöntő napokat, majd Ferencsik János 1956 szilveszterén a Zeneakadémián adta meg a mű örök magyar emlékhangját.',
    laymanSummary:
      'Ha a nagyszüleid vagy szüleid 1956 zenéjéről mesélnek, szinte biztosan az Egmont-nyitányra emlékeznek! 1956 őszén a parlamenti rádióstúdióból újra és újra ez a mű szólt, december 31-én pedig Ferencsik János a Zeneakadémián ezzel a nyitánnyal hajtott fejet a forradalom áldozatai előtt.',
    sources: [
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
      {
        label: 'Magyar Életrajzi Lexikon: Brunszvik Teréz',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mozart-eine-kleine': {
    workId: 'mozart-eine-kleine',
    headline:
      'A magyar kamarazenei iskola, Dohnányi Ernő és Szabolcsi Bence Mozart-öröksége',
    triviaBullets: [
      'A Kis éji zene (K. 525) a 19. század végétől a magyar kamarazenei és vonószenekari képzés egyik alapköve: a budapesti Zeneakadémián Joachim József közép-európai vonósnégyes-eszménye, majd Dohnányi Ernő és Weiner Leó kamarazenei osztálya formálta a kristálytiszta, beszédszerű magyar Mozart-stílust.',
      'Szabolcsi Bence klasszikus magyar zenetörténeti írásai generációknak mutatták meg, hogy a K. 525 látszólag könnyed nyári szerenádja mögött a Don Giovanni évének tökéletes formai tömörsége és arányérzéke rejlik.',
      'A Liszt Ferenc Kamarazenekar, a Budapesti Fesztiválzenekar kamaracsoportjai és a hazai vonósnégyesek (a Léner és a Tátrai Vonósnégyestől a Takács és a Keller Kvartettig) világszerte elismerték és továbbadták a budapesti Mozart-iskola eleganciáját.',
    ],
    historicalAnalysis:
      'Bár Mozart 1787-es G-dúr szerenádja a világ egyik leggyakrabban játszott darabja, a magyar kamarazenei iskola különleges gonddal óvta meg a „háttérzenei” elcsépeléstől. Dohnányi Ernő zeneakadémiai munkássága, a budapesti vonósnégyes-dinasztiák artikulációs fegyelme és Szabolcsi Bence stíluskritikai szemlélete egyaránt azt hangsúlyozta, hogy az Eine kleine Nachtmusik valódi kamarazene: öt szólóvonós párbeszéde, ahol minden hangnak színházi élénksége van.',
    laymanSummary:
      'A Kis éji zenét mindenki ismeri az első hangtól, de a magyar zeneakadémiai iskola (Dohnányi Ernőtől a híres magyar vonósnégyesekig) pontosan arra tanította meg a világot, hogy ne „szalon-háttérzeneként”, hanem szellemes, pergő kamarazenei párbeszédként játsszák!',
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
        label: 'Magyar Életrajzi Lexikon: Joachim József',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mozart-zauberflote-overture': {
    workId: 'mozart-zauberflote-overture',
    headline:
      'A varázsfuvola magyarországi bemutatói, a budapesti Operaház és Ferencsik János Mozart-öröksége',
    triviaBullets: [
      'A varázsfuvola villámgyorsan meghódította a magyarországi színpadokat: már az 1791-es bécsi ősbemutatót követő években bemutatták Pozsonyban, Budán és Pesten, a pesti magyar nyelvű színjátszás hőskorában pedig az egyik legelső nagy sikerű nemzeti nyelvű operaelőadás lett.',
      'A Magyar Állami Operaház történetében Nádasdy Kálmán rendezései és Ferencsik János világos szerkezetű, nemes tempójú Mozart-vezénylete teremtette meg a 20. századi magyar Varázsfuvola-stílust.',
      'A nyitány híres hármas szabadkőműves akkordjai és játékos fúga-szonátaformája a budapesti koncerttermek egyik leggyakoribb nyitószáma, és a Zeneakadémián a klasszikus ellenpont-tanítás mintadarabja.',
    ],
    historicalAnalysis:
      'Mozart utolsó német daljátéka, A varázsfuvola a 18. század végétől közvetlenül kapcsolódott a magyar felvilágosodás és a születő magyar nyelvű színházkultúra eszményeihez. A budapesti Operaházban az 1884-es megnyitás óta folyamatosan műsoron lévő darab nyitánya generációk karmestereinek (Gustav Mahlertől Ferencsik Jánoson át Fischer Ivánig) volt a klasszikus arányérzék és a fúgatechnika legfőbb próbaköve.',
    laymanSummary:
      'A varázsfuvola már néhány évvel a bécsi ősbemutató után megérkezett Budára és Pestre, és az egyik legelső magyar nyelven is imádott opera lett! A nyitány ünnepélyes hármas akkordjai és vidám fúgája azóta is a budapesti Operaház és a Zeneakadémia egyik alapköve.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Ferencsik János',
        url: 'https://mek.oszk.hu/02100/02139/html/sz07/213.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mozart-zauberflote-queen': {
    workId: 'mozart-zauberflote-queen',
    headline:
      'Miklósa Erika világhírű Éj királynője a Metben és Budapesten, valamint A varázsfuvola magyar fordításai',
    triviaBullets: [
      'A magyar operaművészet egyik legnagyobb 21. századi világsikere Miklósa Erika Kossuth-díjas koloratúrszoprán Éj királynője-alakítása: több mint ötszázszor énekelte a világ vezető színpadain, köztük a New York-i Metropolitan Operában (Julie Taymor rendezésében), a bécsi Staatsoperben, a londoni Covent Gardenben és a budapesti Magyar Állami Operaházban.',
      'A bosszúária („Der Hölle Rache”, magyarul Harsányi Zsolt klasszikus fordításában „A bosszú lángja ég a szívemben”) generációk magyar koloratúrszopránjainak (Sándor Judittól Kalmár Magdán át Rost Andreáig és Miklósa Erikáig) volt a legrettegettebb és legünnepeltebb vizsgadarabja a Magyar Állami Operaházban.',
      'Nádasdy Kálmán és Oláh Gusztáv legendás budapesti Varázsfuvola-produkciói a csillagos égbolt és a sötétség-világosság kontrasztját magyar színpadi hagyománnyá formálták.',
    ],
    historicalAnalysis:
      'Az Éj királynője második áriája a d-moll drámai színház és a háromvonalas F6 csúcshangok miatt a világirodalom legnehezebb koloratúrfeladatai közé tartozik. A magyar énekiskola kiemelkedő szerepet játszott a szerep modern nemzetközi értelmezésében: Miklósa Erika Marc Minkowskival és Claudio Abbadóval is lemezre és színpadra vitte a szerepet, bizonyítva, hogy a staccato tűzijáték nem pusztán akrobatika, hanem izzó zenedrámai szenvedély.',
    laymanSummary:
      'A világ egyik leghíresebb Éj királynője magyar! Miklósa Erika több mint ötszázszor énekelte ezt a félelmetesen magas bosszúáriát a New York-i Metropolitan Operától Budapestig, és a Szalonban közvetlenül összehasonlíthatod az ő kristálytiszta alakítását Diana Damrau londoni felvételével!',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Oláh Gusztáv',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'handel-water-music': {
    workId: 'handel-water-music',
    headline:
      '18. századi főúri kastélyzenekarok, Szabolcsi Bence barokk-képzete és a magyar régizenei Vízizene-hagyomány',
    triviaBullets: [
      'A 18. századi magyarországi főúri udvarok (különösen az Esterházy-hercegek kismartoni és eszterházai zenekara) szabadtéri ünnepségein és vízi-kerti mulatságain ugyanaz az európai barokk szvit- és fúvóskultúra élt, amelynek csúcsát Händel 1717-es londoni Vízizenéje jelenti.',
      'A magyar zenetudományban Szabolcsi Bence mutatta be szemléletesen Händel monumentális, szabadtéri akusztikára tervezett zenekari művészetét, amely egyszerre szólította meg az udvart és a széles polgári közönséget.',
      'Magyarországon a Liszt Ferenc Kamarazenekar, a szombathelyi Capella Savaria és a budapesti Orfeo Zenekar tette a Vízizenét a nyári kastélykoncertek (Fertőd, Gödöllő, Budai Vár) és a korhű barokk fúvósjáték ünnepi kedvencévé.',
    ],
    historicalAnalysis:
      'Händel három zenekari szvitből álló Vízizenéje (HWV 348 - 350) a 18. századi ünnepi szabadtéri zenélés mintaképe. Bár közvetlen magyarországi bemutatója későbbi, a kürtökre, trombitákra és oboákra épülő barokk szvitművészet közvetlen rokonai ott szóltak a kismartoni és eszterházai Esterházy-udvarban is, a 20. század végén pedig a magyar historikus régizenei mozgalom (natúrkürtök, barokk trombiták és oboák) tette itthon is újra ragyogóvá a D-dúr Alla Hornpipe és társai eredeti hangszínét.',
    laymanSummary:
      'Händel 1717-ben szabadtéri folyami partira írta a Vízizenét, és pontosan ez a díszes, kürtös-trombitás ünnepi hangulat élt a korabeli magyar főúri kastélyok (például Eszterháza) kerti ünnepein is! Ma a magyar barokk együttesek nyári kastélykoncertjeinek egyik legnagyobb közönségkedvence.',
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

  'strauss-till-eulenspiegel': {
    workId: 'strauss-till-eulenspiegel',
    headline:
      'Richard Strauss budapesti sikerei, a századfordulós pesti szimfonikus élet, Dohnányi Ernő és Solti György',
    triviaBullets: [
      'A századfordulós Budapest (amelynek operaházi és koncertéletét Gustav Mahler, majd Dohnányi Ernő és a Budapesti Filharmóniai Társaság Zenekara formálta) rendkívüli lelkesedéssel fogadta Richard Strauss új szimfonikus költeményeit; maga Strauss is többször vendégszerepelt és vezényelt Budapesten.',
      'A fiatal Bartók Bélát az 1902-es budapesti Zarathustra- és Strauss-élmények rántották ki alkotói válságából, és a Till Eulenspiegel sziporkázó hangszerelési humora, éles kürt- és D-klarinét- (ma gyakran Esz-klarinéton játszva) karakterei a magyar zenekari humorra (Kodály Háry Jánosára is!) élénk hatást gyakoroltak.',
      'A 20. században Solti György és a magyar származású nemzetközi karmesterek (Reiner Frigyes, Széll György, Doráti Antal) világszerte etalonnak számító Till Eulenspiegel-felvételekkel írták be magukat a Strauss-diszkográfiába.',
    ],
    historicalAnalysis:
      'A Till Eulenspiegel vidám csínyjei (op. 28, 1895) a bécsi-budapesti századfordulós zenekultúra közös élő öröksége: a Budapesti Filharmóniai Társaság Zenekara és a Zeneakadémia fúvósiskolája már a korai 1900-as évektől a legmagasabb szintű zenekari próbajáték-darabként kezelte a nyitó szólókürt-témát és a D-klarinét (ma gyakran Esz-klarinéton játszva) kárörvendő csínyjeit. Solti György, Széll György és Reiner Frigyes nemzetközi Strauss-felvételei pedig a magyar karmesteriskola precizitását és színházi szellemét bizonyították világszerte.',
    laymanSummary:
      'Richard Strauss szimfonikus költeményei hatalmas port kavartak a századfordulós Budapesten: még a fiatal Bartók Bélát is felrázták, a nyitó kürtszóló pedig azóta is a világ egyik legrettegettebb zenekari próbajáték-feladata! Ráadásul a magyar karmesterek (Solti, Széll, Reiner) készítették a mű legnagyobb hatású világhírű felvételeit.',
    sources: [
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Mahler, Gustav',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/82.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Solti György',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'corelli-op6-4': {
    workId: 'corelli-op6-4',
    headline:
      'Corelli barokk vonóseszménye az Esterházy-udvartól a magyar kamarazenekarokig és Szabolcsi Bence írásaiig',
    triviaBullets: [
      'Arcangelo Corelli 1714-ben megjelent op. 6-os concerti grossi sorozata (benne a ragyogó, nyitó Adagio - Allegro tételpárral indító D-dúr Nr. 4 concerto) az egész 18. századi Közép-Európa, így a magyarországi főúri zenekarok (köztük az Esterházy-udvar) és székesegyházi kottatárak alapkészletéhez tartozott.',
      'Szabolcsi Bence zenetörténeti munkái kiemelt helyet adtak Corellinek mint a modern vonószenekari hangzás és a klasszikus tonalitás „római törvényhozójának”, akinek arányérzéke közvetlenül készítette elő Haydnt és Mozartot.',
      'Magyarországon a Liszt Ferenc Kamarazenekar, a Capella Savaria és a Zeneakadémia régizenei műhelye generációk vonósaival szerettette meg Corelli D-dúr concerto grossójának tiszta concertino-ripieno párbeszédét.',
    ],
    historicalAnalysis:
      'Corelli op. 6 Nr. 4-es D-dúr concerto grossója (a gyűjtemény egyik legfényesebb, trombitaszerű vonósfanfárokkal teli templomi koncertje) megmutatja, hogyan vált az olasz barokk vonóstechnika a 18. századi magyarországi kastélyok és templomok közös zenei anyanyelvévé. A két szólóhegedűből és csellóból álló concertino és a teljes zenekar (ripieno) kiegyensúlyozott párbeszéde máig a magyar vonósképzés és a hazai korhű régizenei együttesek egyik alapiskolája.',
    laymanSummary:
      'Corelli 1714-es op. 6-os concertói a barokk kor „tankönyvei” és legnagyobb slágerei voltak, amelyek a magyar főúri kastélyok (így az Esterházy-udvar) kottatáraiba is eljutottak! Ez a ragyogó D-dúr darab ma is a magyar kamarazenekarok és régizenei műhelyek egyik legderűsebb alapdarabja.',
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

  'purcell-dido-lament': {
    workId: 'purcell-dido-lament',
    headline:
      'A Magyar Állami Operaház régizenei reneszánsza, Ferencsik János műhelye és a budapesti Purcell Kórus',
    triviaBullets: [
      'A budapesti Magyar Állami Operaház a 20. század második felében nyitott tudatosan a 17. századi barokk opera (Monteverdi, Purcell) felé: Ferencsik János és a korabeli magyar karmester- és énekesműhely megteremtette azt az igényes kamarazenei szemléletet, amelyre a későbbi hazai Dido és Aeneas-előadások épülhettek.',
      'A II. világháború utáni magyar régizenei mozgalom (többek között a szombathelyi Capella Savaria, a budapesti Orfeo Zenekar és a Purcell Kórus, amely nevét is egyenesen Henry Purcelltől kapta!) hazai alappillérré emelte Dido sirámát.',
      'A Zeneakadémia ének- és régizene-tanszakán a „When I am laid in earth” generációk óta az angol barokk retorika és a kromatikus passacaglia egyik legfontosabb vizsga- és koncertdarabja.',
    ],
    historicalAnalysis:
      'Henry Purcell 1689-es kamaraoperája a 20. századi nemzetközi régizenei újjászületéssel együtt érkezett meg a magyar színpadokra és hangversenytermekbe. A Magyar Állami Operaház kamaraprodukciói, Ferencsik János előadói kultúrája, majd a II. világháború után kibontakozó magyar historikus együttesek (köztük a Vashegyi György alapította Purcell Kórus és Orfeo Zenekar) élő, korhű hagyományt teremtettek az angol barokk mester zenéjének Magyarországon.',
    laymanSummary:
      'Tudtad, hogy Magyarország egyik leghíresebb régizenei énekkara, a budapesti Purcell Kórus egyenesen Henry Purcellről kapta a nevét? Az Operaház nagy elődei és a mai magyar barokk együttesek együtt tették Dido sirámát itthon is az egyik legkedveltebb, szívhez szóló barokk búcsúáriává.',
    sources: [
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
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'rossini-barber-overture': {
    workId: 'rossini-barber-overture',
    headline:
      'Erkel Ferenc pesti Nemzeti Színházától Nádasdy Kálmán legendás budapesti Sevillai borbély-rendezéseiig',
    triviaBullets: [
      'A sevillai borbély már az 1820-as évektől óriási közönségsiker volt Magyarországon, a pesti Nemzeti Színház 1837-es megnyitása után pedig Erkel Ferenc karnagysága alatt a magyar nyelvű operarepertoár egyik legjátszottabb alappillérévé vált.',
      'Erkel Ferenc saját magyar nemzeti operáiban (a Hunyadi László és a Bánk bán bel canto dallamosságában és finálé-építkezésében) is sokat merített az itáliai Rossini-Donizetti-Bellini iskola színházi lendületéből.',
      'A 20. században a Magyar Állami Operaházban Nádasdy Kálmán rendezései és Oláh Gusztáv színpadképei generációk számára tették felejthetetlen, sziporkázó vígjátékká Figaro pesti kalandjait.',
    ],
    historicalAnalysis:
      'Rossini A sevillai borbélya közel kétszáz éve töretlenül jelen van a magyar zenés színházban. A reformkori Pest-Budán Erkel Ferenc vezényletével a Nemzeti Színház operatársulata, majd 1884-től a Magyar Állami Operaház emelte törzsdarabbá, a 20. században pedig Nádasdy Kálmán, Oláh Gusztáv és Ferencsik János műhelye csiszolta tovább a budapesti Rossini-stílus szellemes, ruganyos frázisformálását.',
    laymanSummary:
      'Figaro már csaknem kétszáz éve otthon van Pesten! A reformkorban Erkel Ferenc vezényelte a pesti Nemzeti Színházban, a 20. században pedig Nádasdy Kálmán és Oláh Gusztáv budapesti Operaházi rendezései szerettették meg magyar nézők generációival Rossini pezsgő humorát.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Oláh Gusztáv',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'bizet-carmen-overture-habanera': {
    workId: 'bizet-carmen-overture-habanera',
    headline:
      'Az 1876-os budapesti Carmen-diadal, a századfordulós pesti operakultúra, Oláh Gusztáv és Nádasdy Kálmán',
    triviaBullets: [
      'Alig másfél évvel az 1875-ös párizsi botrányos ősbemutató után, már 1876. október 28-án bemutatták a Carment Budapesten (a Nemzeti Színházban, Erkel Sándor vezényletével), ahol azonnal átütő közönségsikert aratott!',
      'A Magyar Királyi Operaház 1884-es megnyitása után a Carmen a századfordulós Budapest egyik legtöbbet játszott külföldi operája lett, és a 20. században Oláh Gusztáv látványvilága, valamint Nádasdy Kálmán és Ferencsik János előadásai emelték hazai legendává.',
      'Solti György 1963-as és 1975-ös nemzetközi Carmen-felvételei (a Londoni Filharmonikusokkal) a budapesti Zeneakadémia és Operaház műhelyéből induló magyar karmesteriskola világsikerét is fémjelzik.',
    ],
    historicalAnalysis:
      'Budapest a világ egyik legelső fővárosa volt, amely felismerte Bizet Carmenjének zsenialitását: az 1876-os pesti bemutató közvetlenül követte a bécsi premier sikerét, és a mű hamarosan a Magyar Állami Operaház történetének egyik leggyakrabban játszott, sok száz előadást megélt törzsdarabjává vált. A századfordulós pesti zenei élet, majd Oláh Gusztáv és Nádasdy Kálmán rendezői műhelye generációk magyar énekeseit és közönségét nevelte Bizet szókimondó realizmusán.',
    laymanSummary:
      'Miközben Párizsban 1875-ben még sokan felháborodtak a Carmen szókimondásán, Budapest már a következő évben, 1876-ban lelkesen ünnepelte! Azóta a budapesti Operaház egyik legnagyobb közönségkedvence, amelyet Oláh Gusztáv és Nádasdy Kálmán legendás színpadi munkái, nemzetközi téren pedig Solti György híres felvételei kötnek Magyarországhoz.',
    sources: [
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Oláh Gusztáv',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC11371/11403.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Nádasdy Kálmán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC10888/10906.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Solti György',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'beethoven-sym9': {
    workId: 'beethoven-sym9',
    headline:
      'Martonvásár és a Brunszvik-barátság, Ferencsik János pesti IX. szimfóniái és a magyar karmesteriskola (Solti, Doráti)',
    triviaBullets: [
      'Beethoven magyarországi barátságai (Brunszvik Teréz, Jozefin és Ferenc martonvásári kastélya) már a 19. század elején mély magyar Beethoven-kultuszt teremtettek, amelyet Erkel Ferenc Budapesti Filharmóniai Társasága vitt tovább a pesti hangversenytermekben.',
      'A 20. századi Magyarországon Ferencsik János és a Magyar Állami Hangversenyzenekar budapesti IX. szimfónia-előadásai (különösen az ünnepi és szilveszteri koncertek) nemzeti zenei szertartássá emelték az Örömódát.',
      'A budapesti Zeneakadémián nevelkedett világhírű magyar karmesterek, köztük Solti György (Chicagói Szimfonikus Zenekar, Grammy-díjas Beethoven-ciklus) és Doráti Antal (Royal Philharmonic Orchestra) nemzetközi mérföldkőnek számító IX. szimfónia-lemezeket hagytak az utókorra.',
    ],
    historicalAnalysis:
      'A IX. szimfónia hazai befogadása szorosan összefonódott a martonvásári Brunszvik-hagyománnyal és a budapesti szimfonikus élet fejlődésével. Erkel Ferenc 19. századi filharmóniai koncertjei után a 20. században Ferencsik János letisztult, ünnepélyes pesti előadásai tették a művet minden magyar koncertlátogató közös élményévé, miközben Solti György és Doráti Antal révén a magyar karmesteriskola a nemzetközi Beethoven-diszkográfia élvonalába emelkedett.',
    laymanSummary:
      'Beethoven Martonvásáron, a Brunszvik családnál szerezte legszebb magyarországi barátságait, a IX. szimfónia pedig nálunk is igazi ünnepi szertartássá vált! Itthon Ferencsik János pesti koncertjei, a nagyvilágban pedig két budapesti karmesteróriás, Solti György és Doráti Antal lemezei őrzik a magyar Beethoven-hagyományt.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Brunszvik Teréz',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00523/02357.htm',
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
      {
        label: 'Magyar Színházművészeti Lexikon: Doráti Antal',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'verdi-nabucco-va-pensiero': {
    workId: 'verdi-nabucco-va-pensiero',
    headline:
      'Erkel Ferenc 1847-es pesti Nabucco-bemutatója és az 1848-as magyar szabadságharc párhuzamai',
    triviaBullets: [
      'A Nabuccót már 1847. január 2-án bemutatták magyar nyelven a pesti Nemzeti Színházban, Erkel Ferenc vezényletével, alig egy évvel az 1848-as magyar forradalom és szabadságharc kitörése előtt!',
      'Akárcsak az olasz Risorgimento korában, a reformkori Pesten is villámgyorsan közös érzelmi visszhangra talált Verdi hazaszerető kórusvilága: Erkel Ferenc saját nemzeti operáinak (Hunyadi László, Bánk bán) kórustablói szoros szellemi rokonságban állnak Verdi korai szabadság-kórusaival.',
      'A budapesti Magyar Állami Operaház kórusa generációk óta a „Va, pensiero” egyik legünnepeltebb hazai megszólaltatója, a darab pedig Erkel Ferenc és Ferencsik János korától napjainkig a magyar Verdi-hagyomány alappillére.',
    ],
    historicalAnalysis:
      'Giuseppe Verdi 1842-es milánói áttörése villámgyorsan eljutott a reformkori Magyarországra: Erkel Ferenc 1847-es pesti Nabucco-bemutatója közvetlenül az 1848-as európai és magyar szabadságmozgalmak előestéjén kapcsolta össze az olasz és a magyar nemzeti operakultúrát. Bár Roger Parker (2012) forráskritikája pontosította az 1842-es milánói legenda keletkezését, a 19. század második felében mind Itáliában, mind Magyarországon a közös történelmi sors és a kórusművészet ereje avatta a „Va, pensierót” a szabadságvágy időtlen jelképévé.',
    laymanSummary:
      'Tudtad, hogy Erkel Ferenc már 1847 januárjában, alig egy évvel az 1848-as magyar forradalom előtt bemutatta Pesten a Nabuccót? A szabadságukért küzdő magyarok és olaszok ugyanabban a korszakban, ugyanazzal a szívvel hallgatták a „Va, pensiero” honvágyó rabszolgakórusát!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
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
    ],
  },

  'shostakovich-sym5': {
    workId: 'shostakovich-sym5',
    headline:
      'A II. világháború utáni magyar szimfonikus repertoár, Ferencsik János, Doráti Antal és a diktatúrák alatti zenekultúra párhuzamai',
    triviaBullets: [
      'A II. világháború utáni Magyarországon a kultúrpolitikai cenzúra és a „szocialista realizmus” kényszere fájdalmasan ismerős közeget teremtett: a magyar közönség és zenészek különösen élesen értették Sosztakovics V. szimfóniájának belső fájdalmát és a finálé kétértelmű feszültségét.',
      'Ferencsik János és a Magyar Állami Hangversenyzenekar, valamint a Magyar Rádió Szimfonikus Zenekara a 20. század második felében a budapesti Zeneakadémia és az Erkel Színház pódiumain a hazai szimfonikus repertoár meghatározó oszlopává tette Sosztakovics szimfóniáit.',
      'A magyar karmesteriskola emigráns óriásai, köztük Doráti Antal és Solti György nemzetközi zenekarokkal (Chicago Symphony Orchestra, Concertgebouw) adtak meghatározó erejű Sosztakovics-interpretációkat a világnak.',
    ],
    historicalAnalysis:
      'Sosztakovics 1937-es V. szimfóniája a II. világháború utáni magyar zenei életben kettős jelentést hordozott: a hivatalos szovjet repertoár kiemelt darabjaként rendszeresen megszólalhatott a budapesti hangversenytermekben, miközben a magyar hallgatóság (az 1950-es évek kultúrpolitikai korlátai és 1956 emlékezetének árnyékában) mélyen átérezte a III. tétel gyászát és a IV. finálé kényszerített diadalának tragikus iróniáját. Ferencsik János hazai előadásai, valamint Solti György és Doráti Antal nemzetközi pályája egyaránt összeköti Sosztakovics műhelyét a magyar karmesteri hagyománnyal.',
    laymanSummary:
      'Magyarországon a II. világháború utáni évtizedekben a hallgatók különösen jól értették, miről szól Sosztakovics V. szimfóniája: a hivatalos elvárások és a kimondhatatlan belső fájdalom feszültségét itthon Ferencsik János budapesti koncertjei, a nagyvilágban pedig Solti György és Doráti Antal előadásai tették felejthetetlenné.',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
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
      {
        label: 'Magyar Színházművészeti Lexikon: Doráti Antal',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'mozart-piano-concerto-20': {
    workId: 'mozart-piano-concerto-20',
    headline:
      'Dohnányi Ernő és a budapesti Zeneakadémia Mozart-hagyománya, valamint Szabolcsi Bence bécsi klasszika-képe',
    triviaBullets: [
      'Dohnányi Ernő a 20. század első felében nemcsak Budapesten és világszerte játszotta nagy sikerrel Mozart zongoraversenyeit (köztük a d-moll K. 466-ot), hanem saját kadenciákkal és zeneakadémiai tanítványai révén generációkra formálta a magyar Mozart-játékot!',
      'Szabolcsi Bence zenetörténeti írásaiban a bécsi klasszika és Mozart 1785-ös drámai fordulatát a felvilágosodás polgári öntudatának és a zeneművészet szabadságvágyának magyar szempontból is kulcsfontosságú mérföldköveként értelmezte.',
      'A budapesti Zeneakadémia nagytermében Fischer Annie, Kocsis Zoltán, Ránki Dezső és Schiff András egyaránt a K. 466 d-moll zongoraversennyel írta be nevét a hazai koncerttörténetbe.',
    ],
    historicalAnalysis:
      'Mozart 1785-ös d-moll zongoraversenye a magyar zongoraiskola egyik legfontosabb próbaköve: a bécsi és a pesti koncertélet 19. századi szoros összefonódása után a 20. században Dohnányi Ernő, majd a budapesti Zeneakadémia világhírű zongoraművész-nemzedékei ápolták tovább a K. 466 egyszerre drámai és kamarazeneien áttetsző előadásmódját. Szabolcsi Bence magyar zenetörténeti kutatásai pedig az európai felvilágosodás és a klasszikus versenymű-dráma összefüggéseit tették közkinccsé itthon.',
    laymanSummary:
      'Tudtad, hogy Mozart d-moll zongoraversenye a budapesti Zeneakadémia zongoraművészeinek egyik legnagyobb kedvence? Dohnányi Ernőtől Fischer Annie-n át a mai magyar sztárzongoristákig generációk adták tovább ennek a viharos bécsi remekműnek a titkait!',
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
    ],
  },

  'paganini-caprice-24': {
    workId: 'paganini-caprice-24',
    headline:
      'Liszt Ferenc 1832-es párizsi villámcsapása, a Paganini-etűdök és a magyar hegedűiskola (Joachim József, Reményi Ede)',
    triviaBullets: [
      '1832 tavaszán Párizsban a húszéves Liszt Ferenc élőben hallotta Paganinit játszani, és a találkozás egész életét megváltoztatta: megfogadta, hogy ő lesz „a zongora Paganinije”, és megírta a 24. caprice-ot is feldolgozó Paganini-etűdöket (S. 140 / S. 141)!',
      'A 19. századi magyar hegedűművészet világsztárjai, köztük a köpcsényi születésű Joachim József és a pesti Reményi Ede közvetlenül Paganini technikai forradalmának örököseiként hódították meg Európa és Amerika színpadait.',
      'A budapesti Zeneakadémián Hubay Jenő és növendékei nemzedékein át egészen a mai magyar hegedűművészekig Paganini 24. caprice-a a virtuóz mesterfok legfőbb vizsgadarabja maradt.',
    ],
    historicalAnalysis:
      'Paganini 24. caprice-ának magyar kapcsolata zenetörténeti fordulópont: Liszt Ferenc párizsi Paganini-élménye (1832) közvetlenül elindította a romantikus zongoratechnika forradalmát, amely a budapesti Zeneakadémia alapításán keresztül máig meghatározza a magyar zenei oktatást. Ugyanebben a korszakban Joachim József a német-magyar klasszikus hegedűiskola etikai-formai mércéjét emelte Paganini virtuozitása fölé, míg Reményi Ede a magyar verbunkos tüzével párosította a 19. századi pódium-hegedűművészetet.',
    laymanSummary:
      'Paganini nélkül talán Liszt Ferenc sem vált volna a zongora varázslójává! Amikor a húszéves Liszt 1832-ben Párizsban meghallotta Paganinit hegedülni, elhatározta, hogy ugyanezt a földöntúli tüzet varázsolja a zongorára is, és a 24. caprice-ból világhírű zongoraetűdöt írt!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Joachim József',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC06879/07060.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Reményi Ede',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/12878.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'dvorak-cello-concerto': {
    workId: 'dvorak-cello-concerto',
    headline:
      'Dvořák 1900-as budapesti diadala, a századforduló magyar csellóiskolája és a közép-európai népzenei rokonság',
    triviaBullets: [
      'Antonín Dvořák személyesen is vezényelt Budapesten: 1900-ban a Magyar Királyi Operaházban és a fővárosi hangversenyéletben nagy ünnepléssel fogadták a cseh mestert, akinek művei szoros közép-európai szellemi rokonságot mutattak a századforduló magyar zenekultúrájával!',
      'A h-moll csellóverseny hamar a budapesti csellóiskola (Popper Dávid növendékei és a Zeneakadémia későbbi mesterei, köztük Starker János és Perényi Miklós) egyik legnagyobb presztízsű alapművévé vált.',
      'Dvořák népzenei gyökerű szimfonikus nyelvezete fontos előzménye volt annak a közép-európai korszaknak, amelyben a fiatal Bartók Béla és Kodály Zoltán elindultak első népdalgyűjtő útjaikra.',
    ],
    historicalAnalysis:
      'A századforduló magyar hangversenyélete (az Osztrák-Magyar Monarchia közös közép-európai kulturális terében) rendkívül fogékony volt Dvořák zenéjére: a cseh mester 1895-ös h-moll csellóversenye a prágai és bécsi bemutatók után hamarosan a budapesti Zeneakadémia világhírű gordonka-tanszakának is alapműve lett. A nemzeti dallamosság és a szigorú brahmsi szimfonikus forma összekapcsolása közvetlenül előkészítette a századforduló magyar zenei megújulását.',
    laymanSummary:
      'Dvořák zenéjét a századfordulón Budapesten is hatalmas szeretettel fogadták, a h-moll csellóversenye pedig a világhírű magyar csellóiskola (Starker Jánostól Perényi Miklósig) egyik legkedveltebb szívügye lett!',
    sources: [
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'rachmaninoff-piano-concerto-2': {
    workId: 'rachmaninoff-piano-concerto-2',
    headline:
      'A 20. századi magyar zongoraiskola, Dohnányi Ernő kortársai és Rahmanyinov budapesti koncerttörténete',
    triviaBullets: [
      'A c-moll 2. zongoraverseny az 1901-es moszkvai ősbemutató után gyorsan eljutott a budapesti hangversenytermekbe is, és a magyar zongoraiskola nagy mesterei (a Zeneakadémia Liszt- és Dohnányi-hagyományából kinövő generációk) egyik legnépszerűbb szimfonikus próbakövévé tették.',
      'A II. világháború utáni magyar koncertéletben Cziffra György, Vásáry Tamás, Kocsis Zoltán és a fiatalabb nemzedékek világszerte ünnepelt Rahmanyinov-előadásai tették a budapesti zongoraművészetet az orosz késő romantikus repertoár egyik kiemelkedő központjává.',
      'Magyarországon a századforduló szellemi élete (az Osztrák-Magyar Monarchia és a budapesti pszichoanalitikus iskola születése) párhuzamosan élte át azt a lélektani fordulatot, amely Rahmanyinov 1900-as gyógyulását és az op. 18 megszületését is keretezte.',
    ],
    historicalAnalysis:
      'Rahmanyinov 1901-es 2. zongoraversenye a Liszt Ferenc által alapított budapesti Zeneakadémia nagyromantikus zongorahagyományában otthonos közegre talált: a monumentális akkordtechnika, a polifonikus belső szólamvezetés és a hosszú lélegzetű éneklő líra a 20. század elején Dohnányi Ernő nemzedékétől, majd a II. világháború utáni magyar zongoraművész-iskolán (Cziffra, Vásáry, Kocsis) át napjainkig a hazai koncertélet egyik legkedveltebb versenyművévé avatta az op. 18-at.',
    laymanSummary:
      'Liszt Ferenc budapesti zongoraiskolájának köszönhetően a magyar zongoraművészek mindig is különleges tűzzel és mély érzéssel játszották Rahmanyinov 2. zongoraversenyét: a Zeneakadémia színpadán több mint száz éve a közönség egyik legnagyobb kedvence!',
    sources: [
      {
        label: 'Magyarország a XX. században: Bartók és Kodály pályája csúcsán',
        url: 'https://mek.oszk.hu/02100/02185/html/541.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'berlioz-symphonie-fantastique': {
    workId: 'berlioz-symphonie-fantastique',
    headline:
      'Berlioz 1846-os pesti látogatása, a Rákóczi-induló magyarországi diadala és Liszt Ferenc párizsi barátsága',
    triviaBullets: [
      'A tizenkilenc éves Liszt Ferenc jelen volt a Fantasztikus szimfónia 1830. december 5-i párizsi ősbemutatóján, és annyira lenyűgözte a mű, hogy 1833-ban világhírű szólózongora-átiratot készített belőle, amely Berlioz nemzetközi hírnevét megalapozta!',
      '1846 februárjában Hector Berlioz személyesen látogatott Pestre, ahol a Nemzeti Színházban fergeteges diadallal vezényelte a Rákóczi-induló saját nagyzenekari feldolgozását (amelyet aztán a Faust elkárhozása partitúrájába is beemelt).',
      'Berlioz látogatása és hangszerelési merészsége mély benyomást tett Erkel Ferenc reformkori magyar nemzeti operai és szimfonikus világára, Szabolcsi Bence pedig a romantikus programzene egyik kulcsfordulataként értékelte.',
    ],
    historicalAnalysis:
      'Hector Berlioz és a 19. századi magyar zenekultúra kapcsolata az európai romantika egyik legizgalmasabb találkozása: Liszt Ferenc 1830-as párizsi rajongása és 1833-as zongoraátirata közvetlen hidat épített a Fantasztikus szimfónia és a weimari szimfonikus költemény között. Berlioz 1846-os pesti koncertkörútján a reformkori magyar közönség és Erkel Ferenc köre ünnepelte a francia mestert, aki a magyar szabadsághagyomány Rákóczi-dallamát világhírű szimfonikus darabbá emelte.',
    laymanSummary:
      'Tudtad, hogy a Fantasztikus szimfónia 1830-as bemutatóján maga Liszt Ferenc ült a nézőtéren, és azonnal barátja lett Berlioznak? 1846-ban pedig Berlioz Pestre is ellátogatott, ahol a Rákóczi-induló lenyűgöző nagyzenekari feldolgozásával elvarázsolta az egész magyar fővárost!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Erkel Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03609/03888.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Szabolcsi Bence',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC14240/14379.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'smetana-moldau': {
    workId: 'smetana-moldau',
    headline:
      'Liszt Ferenc prágai pártfogása, a közép-európai nemzeti szimfonizmus és a nagy magyar karmesterek Moldva-hagyománya',
    triviaBullets: [
      'Bedřich Smetana pályájának elindulásában kulcsszerepet játszott Liszt Ferenc: 1848-ban Liszt segítette prágai zeneiskolája megnyitását, weimari szimfonikus költeményei pedig közvetlen mintát adtak a Hazám ciklus és a Moldva megalkotásához!',
      'A Moldva a magyar koncertélet egyik legkedveltebb szimfonikus nyitó- és gáladarabja lett: Ferencsik János és az Állami Hangversenyzenekar évtizedeken át lenyűgöző közép-európai lírával szólaltatta meg Budapesten.',
      'A magyar származású világhírű karmester, Solti György ugyancsak emlékezetes nemzetközi előadásokkal és felvételekkel vitte el Smetana cseh nemzeti szimfonizmusát a világ vezető zenekarainak pódiumaira.',
    ],
    historicalAnalysis:
      'Smetana 1874-es Moldvája a 19. századi közép-európai nemzeti zeneiskolák testvériségének egyik legszebb példája: ugyanabból a Liszt Ferenc által inspirált programzenei és népzenei megújulásból nőtt ki, amely Magyarországon Erkel, majd Kodály és Bartók nemzeti hangját formálta. A 20. századi magyar karmester-generáció (Ferencsik János itthon, Solti György nemzetközi színpadokon) otthonos közép-európai érzékenységgel őrizte Smetana folyó-eposzának élő koncert-hagyományát.',
    laymanSummary:
      'Smetanát maga Liszt Ferenc segítette elindulni Prágában, a Moldva pedig hamar a magyar hangversenytermek egyik legkedveltebb darabja lett: Ferencsik János Budapesten, Solti György pedig a világ nagy színpadain vitte sikerre ezt a varázslatos közép-európai folyóutazást!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Liszt Ferenc',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09539.htm',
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

  'holst-planets': {
    workId: 'holst-planets',
    headline:
      'Az angol és magyar századfordulós népdal-reneszánsz párhuzama, valamint Solti György és Doráti Antal londoni Holst-hagyománya',
    triviaBullets: [
      'Pontosan ugyanabban az évtizedben, amikor Bartók Béla és Kodály Zoltán a Kárpát-medencében elindították a tudományos népdalgyűjtést, Gustav Holst és barátja, Ralph Vaughan Williams Angliában fedezték fel újra a modális angol népdalok világát, amely A bolygók Jupiter-himnuszát is áthatja!',
      'A 20. századi brit zenekari életben magyar származású világsztár karmesterek, mindenekelőtt Solti György (a London Philharmonic Orchestra vezetőjeként) és Doráti Antal (a Royal Philharmonic és a BBC Symphony Orchestra élén) készítettek nemzetközi hírű Holst-interpretációkat.',
      'Holst 5/4-es ritmikai merészsége és merész bitonális hangszerelése közvetlen szellemi rokonságban áll a 20. század eleji magyar modernizmus ritmikai és hangszínbeli megújulásával.',
    ],
    historicalAnalysis:
      'Gustav Holst 1914 - 1916-os főműve két izgalmas szálon is kapcsolódik a 20. századi magyar zenetörténethez. Egyrészt a századforduló európai népdal-reneszánszában az angol modális megújulás (Holst, Vaughan Williams) szoros párhuzamban haladt Bartók és Kodály magyarországi fordulatával. Másrészt a II. világháború utáni londoni szimfonikus életben a magyar karmesteriskola nagy alakjai, köztük Solti György és Doráti Antal, meghatározó szerepet játszottak A bolygók modern hangverseny- és lemezhagyományának formálásában.',
    laymanSummary:
      'Amikor Bartók és Kodály Magyarországon népdalokat gyűjtött, Holst és barátja, Vaughan Williams ugyanezt tette Angliában, később pedig világhírű magyar karmesterek, köztük Solti György és Doráti Antal vezényelték hatalmas sikerrel Londonban A bolygók monumentális partitúráját!',
    sources: [
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Doráti Antal',
        url: 'https://mek.oszk.hu/02100/02139/html/sz05/235.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Solti György',
        url: 'https://mek.oszk.hu/02100/02139/html/sz23/218.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'williams-star-wars-suite': {
    workId: 'williams-star-wars-suite',
    headline:
      'A közép-európai operahagyomány hollywoodi továbbélése és a 21. századi budapesti szimfonikus filmzenei központ',
    triviaBullets: [
      'John Williams szimfonikus filmzenei nyelve közvetlen örököse annak a közép-európai késő romantikus operai és szimfonikus hagyománynak (Wagner, Mahler, Richard Strauss, Korngold, valamint a magyar származású hollywoodi úttörő Rózsa Miklós), amelyet a budapesti Magyar Állami Operaház falai között is több mint száz éve ápolnak!',
      'A 21. században Budapest a világ egyik legkeresettebb nagyzenekari film- és videójáték-zenei felvételi központjává vált: magyar szimfonikus együttesek és a Magyar Rádió Szimfonikus Zenekara rendszeresen telt házas koncerteken is műsorra tűzik John Williams Star Wars-szvitjét.',
      'A Csillagok háborúja szimfonikus koncertjei ma Magyarországon is fiatal hallgatók ezrei számára jelentik az első személyes belépőt a klasszikus nagyzenekar és a hangversenytermek világába.',
    ],
    historicalAnalysis:
      'John Williams Star Wars-szvitjének magyarországi kisugárzása kettős gyökerű: zenei nyelvezete a közép-európai romantikus szimfonizmus és a nagyoperai vezérmotívum-hagyomány (a bécsi és budapesti operaházi kultúra öröksége) hollywoodi továbbélése, miközben a II. világháború utáni magyar szimfonikus zenekari kultúra rendkívüli mesterségbeli színvonala a 21. századra Budapestet a nemzetközi film- és játékzenei felvételek egyik vezető európai központjává tette.',
    laymanSummary:
      'John Williams szimfonikus filmzenéje ugyanabból a közép-európai operai hagyományból táplálkozik, amelyet a budapesti Operaház is őriz, ma pedig Budapest a világ egyik legkedveltebb szimfonikus filmzenei városa, ahol a Star Wars-koncertek újra és újra telt házat vonzanak!',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Színházművészeti Lexikon: Magyar Állami Operaház',
        url: 'https://mek.oszk.hu/02100/02139/html/sz15/39.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  // Wave 44: 7 new canonical works for Hatáslánc #17 (Éjszaka, természet és hangszín-költészet)
  'schubert-erlkonig': {
    workId: 'schubert-erlkonig',
    headline:
      'Schubert zselízi magyar nyarai, Arany János balladahagyománya és Weiner Leó magyar kamaraiskolája',
    triviaBullets: [
      'Franz Schubert 1818-ban és 1824-ben két teljes nyarat töltött a felvidéki Zselízen (Želiezovce) Esterházy János Károly gróf családjának zongoratanáraként: a magyarországi élmények mély nyomot hagytak romantikus dallamvilágában (például a Divertissement à la hongroise-ban).',
      'Goethe és Schubert A rémkirály című balladájának tömör, feszült párbeszédes dramaturgiája közvetlen szellemi rokonra talált a 19. századi magyar irodalom csúcsán, Arany János lélektani balladáiban (A walesi bárdok, Ágnes asszony).',
      'A 20. századi budapesti Zeneakadémián Weiner Leó és a magyar kamarazenei iskola generációkat nevelt Schubert dal- és kamarazenéjének kristálytiszta, szöveghű formálására.',
    ],
    historicalAnalysis:
      'Franz Schubert művészete szorosan kötődik a 19. századi magyar zenetörténethez: két zselízi nyara az Esterházy-birtokon nemcsak életének legderűsebb hónapjai közé tartozott, hanem a magyar hangszeres fordulatokat is beemelte a bécsi romantika nyelvébe. A rémkirály balladai tömörsége itthon Liszt Ferenc híres zongoraátiratán, Arany János balladaművészetének párhuzamain és Weiner Leó zeneakadémiai kamaraiskoláján keresztül vált a magyar koncertélet állandó alapkövévé.',
    laymanSummary:
      'Tudtad, hogy Franz Schubert két nyáron át Magyarországon (az akkori Felvidéken, Zselízen) tanította zongorázni az Esterházy grófkisasszonyokat? A rémkirály hátborzongató, tömör balladai feszültsége pedig pontosan olyan erős, mint Arany János leghíresebb magyar balladái!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Arany János',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC00003/00412.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Weiner Leó',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC16920/17011.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'schubert-winterreise': {
    workId: 'schubert-winterreise',
    headline:
      'Tóth Aladár Schubert-esztétikája, Dohnányi Ernő zongoraművészete és a magyar dalest-hagyomány',
    triviaBullets: [
      'A két világháború közötti magyar zenekritika meghatározó alakja, Tóth Aladár (a Zenei Lexikon társfőszerkesztője és a Nyugat zenekritikusa) érzékeny elemzésekben mutatta be Schubert dalciklusainak és a Téli utazás belső drámájának modernitását.',
      'Dohnányi Ernő zongoraművészként, karmesterként és a Zeneakadémia vezetőjeként mindvégig kiemelt helyen tartotta Schubert műveit a budapesti hangversenyéletben, megalapozva a magyar Schubert-interpretáció lírai tisztaságát.',
      'A Téli utazás 24 dala máig a budapesti Zeneakadémia Nagytermének egyik legkedveltebb téli kamarazenei zarándokútja, amelyet világsztár énekesek és magyar dalzongoristák generációi tartanak elevenen.',
    ],
    historicalAnalysis:
      'A Téli utazás magyarországi befogadástörténetében döntő szerepe volt a 20. század első felének budapesti zenekultúrájának: Dohnányi Ernő koncertciklusai és Tóth Aladár zenetudományi írásai segítettek abban, hogy Schubertet itthon ne pusztán biedermeier dallamköltőként, hanem a 19. század egyik legmélyebb, tragikus lélektani gondolkodójaként ismerje meg a közönség.',
    laymanSummary:
      'Magyarországon Tóth Aladár zenetudós írásai és Dohnányi Ernő koncertjei mutatták meg igazán, hogy a Téli utazás nem régi, poros nosztalgia, hanem megrendítően modern, őszinte emberi vallomás!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Tóth Aladár',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC15363/15881.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Dohnányi Ernő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC03014/03419.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'chopin-nocturnes-op9': {
    workId: 'chopin-nocturnes-op9',
    headline:
      'Liszt Ferenc párizsi barátsága Chopinnel, az 1852-es Chopin-életrajz és a magyar Chopin-zongoraiskola',
    triviaBullets: [
      'Liszt Ferenc és Frédéric Chopin az 1830-as évek Párizsának két legnagyobb zongoraművésze és közeli barátja volt: Liszt szomszédként is gyakran hallgatta Chopin op. 9 noktürnjeinek páratlan rubatóját.',
      'Chopin 1849-es halála után éppen Liszt Ferenc írta meg a zeneszerző legelső könyv terjedelmű életrajzát (Frédéric Chopin, 1852), amely egész Európában megalapozta a „zongora költőjének” tiszteletét.',
      'A budapesti Zeneakadémián Liszt örökségét Dohnányi Ernő és a 20. századi magyar zongoraművész-iskola vitte tovább, így Chopin noktürnjei a magyar zongoratanítás és hangversenyélet alappillérei maradtak.',
    ],
    historicalAnalysis:
      'Frédéric Chopin és Liszt Ferenc párizsi találkozása a 19. századi európai zenetörténet egyik legtermékenyebb barátsága volt: bár két eltérő művészi alkatot képviseltek (Chopin a bensőséges szalonköltészetet, Liszt a szimfonikus pódium-virtuozitást), egymás harmóniai és zongoratechnikai világát kölcsönösen gazdagították. Liszt 1852-es monográfiája és Dohnányi Ernő budapesti zongorapedagógiája szorosan összekapcsolta Chopin művészetét a magyar zenei hagyománnyal.',
    laymanSummary:
      'Tudtad, hogy Chopin legjobb párizsi zenészbarátja maga Liszt Ferenc volt, és Chopin halála után éppen Liszt írta meg róla a világ első életrajzi könyvét? A noktürnök költői játékmódját itthon Liszt és Dohnányi Ernő iskolája adta tovább nemzedékről nemzedékre!',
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
    ],
  },

  'dvorak-sym9': {
    workId: 'dvorak-sym9',
    headline:
      'A győri születésű Richter János Dvořák-pártfogása, Hubay Jenő és a közép-európai szimfonikus barátság',
    triviaBullets: [
      'A győri születésű világhírű karmester, Richter János (Hans Richter) Dvořák egyik legfontosabb nemzetközi támogatója volt: bécsi és londoni bemutatóival (köztük a VI. szimfónia ajánlásával) nyitott utat Dvořák világhíre és későbbi amerikai meghívása előtt.',
      'Dvořák szoros szakmai és baráti kapcsolatot ápolt a pesti zenei élettel és a magyar vonósiskola mestereivel (köztük Hubay Jenő körével), Budapesten többször is vezényelte saját műveit nagy sikerrel.',
      'Az Újvilág-szimfónia népzenei és egyetemes szimfonikus szintézise közvetlen előképe volt annak a közép-európai útnak, amelyet nem sokkal később Bartók Béla és Kodály Zoltán járt be Magyarországon.',
    ],
    historicalAnalysis:
      'Antonín Dvořák nemzetközi diadalútjában kulcsszerepet játszott a győri születésű karmesteróriás, Richter János, aki Brahms mellett Dvořák műveinek első számú bécsi és angliai szószólója volt. A budapesti koncertéletben Hubay Jenő és a Budapesti Filharmóniai Társaság gyorsan befogadta az 1893-as IX. szimfóniát, amelynek nemzeti gyökerű, mégis egyetemes emberi hangja mély rokonságot mutat a századfordulós magyar zenekultúra törekvéseivel.',
    laymanSummary:
      'Egy győri születésű sztárkarmester, Richter János segítette el Dvořákot a világhír felé Bécsben és Londonban! Az Újvilág-szimfónia pedig hamar a magyar közönség egyik kedvence lett, mert népzenei szíve nagyon közel áll Bartók és Kodály szellemiségéhez.',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Richter János',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC12527/13015.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Hubay Jenő',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC05727/06627.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'satie-gymnopedies': {
    workId: 'satie-gymnopedies',
    headline:
      'Lajtha László párizsi hídja, a magyar újzenei stúdió és Thurzó Zoltán Satie-tolmácsolása',
    triviaBullets: [
      'A két világháború között Lajtha László volt a magyar zeneművészet legfontosabb párizsi nagykövete, aki közvetlen élő kapcsolatot tartott a francia modernizmussal és az Erik Satie nyomdokain járó párizsi körökkel.',
      'A II. világháború után a magyar kortárs és kísérleti zenei műhelyek (az Új Zenei Stúdió, Vidovszky László, Sáry László, Jeney Zoltán köre) Erik Satie antiromantikus letisztultságából és John Cage örökségéből is merítve teremtettek új magyar minimalista hangzásvilágot.',
      'A Szalon A felvételén Thurzó Zoltán nagyváradi születésű magyar zongoraművész kottaszinkronos előadásában hallhatod a teljes Három Gymnopédie-ciklust.',
    ],
    historicalAnalysis:
      'Bár Erik Satie személyesen nem járt Magyarországon, a francia antiromantikus egyszerűség és a mozdulatlan akkordidő mélyen hatott a 20. századi magyar zenére: előbb Lajtha László párizsi orientációjú kamarazenéjén, majd az 1970-es évektől a budapesti Új Zenei Stúdió repetitív és meditatív irányzatain keresztül. A mai magyar koncertéletben Satie Gymnopédie-jei a meditatív zongorarepertoár megkerülhetetlen darabjai.',
    laymanSummary:
      'Satie csendes párizsi forradalma Lajtha Lászlón és a II. világháború utáni magyar kísérleti zeneszerzőkön keresztül itthon is mély gyökeret vert, a Szalonban pedig a magyar zongoraművész, Thurzó Zoltán felvételén kottával együtt követheted mindhárom Gymnopédie-t!',
    sources: [
      {
        label: 'Magyarország a XX. században: Magyar zene a II. világháború után',
        url: 'https://mek.oszk.hu/02100/02185/html/543.html',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyar Életrajzi Lexikon: Lajtha László',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC09006/09075.htm',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'debussy-suite-bergamasque': {
    workId: 'debussy-suite-bergamasque',
    headline:
      'Kosztolányi Dezső Verlaine-fordításai, a Nyugat szimbolizmusa és a magyar Debussy-zongoraiskola',
    triviaBullets: [
      'A Clair de lune-t ihlető Paul Verlaine költészetét a magyar irodalom legnagyobb századfordulós mesterei, mindenekelőtt Kosztolányi Dezső és a Nyugat nemzedéke ültette át csodálatos magyar verszenére.',
      'A századfordulós Budapesten a szimbolista-impresszionista irodalom (Ady, Kosztolányi, Tóth Árpád) és Debussy új hangszínharmóniája kéz a kézben formálta át a magyar művészeti ízlést.',
      'A 20. század második felében Kocsis Zoltán nemzetközi hírű Philips-lemezsorozata (benne a Suite bergamasque etalon-értékű tolmácsolásával) világszerte elismertté tette a magyar Debussy-zongorajátékot.',
    ],
    historicalAnalysis:
      'Debussy Suite bergamasque-jának magyarországi hatása egyszerre zenei és irodalmi: Paul Verlaine „Clair de lune” versének szimbolista zeneisége Kosztolányi Dezső és a Nyugat költőinek műfordításaiban vált a magyar kultúra részévé, miközben a századforduló budapesti zenéje Debussy akkordvilágán keresztül lépett ki a német késő romantika árnyékából. A 20. század végén Kocsis Zoltán kristálytiszta, színgazdag Debussy-interpretációi világszinten is etalonná váltak.',
    laymanSummary:
      'A Holdfény (Clair de lune) mögött álló francia verset nálunk Kosztolányi Dezső és a Nyugat költői tették halhatatlanná, a magyar zongoraművészetben pedig Kocsis Zoltán világhírű Debussy-felvételei emelték világszínvonalra ezt az ezüstös zongoravilágot!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kosztolányi Dezső',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08480.htm',
        sourceType: 'mek-oszk',
      },
      {
        label: 'Magyarország a XX. században: A századforduló zenéje',
        url: 'https://mek.oszk.hu/02100/02185/html/539.html',
        sourceType: 'mek-oszk',
      },
    ],
  },

  'debussy-la-mer': {
    workId: 'debussy-la-mer',
    headline:
      'Kodály Zoltán 1907-es párizsi Debussy-felfedezése, Bartók pentatóniája és Debussy 1910-es budapesti koncertje',
    triviaBullets: [
      'Kodály Zoltán 1907-es párizsi tanulmányútjáról friss Debussy-partitúrákkal tért haza Budapestre, és megmutatta őket Bartók Bélának: mindkettőjüket villámcsapásként érte a felismerés, hogy Debussy pentaton fordulatai mély rokonságban állnak az általuk éppen akkor gyűjtött régi magyar népdalokkal!',
      'Maga Claude Debussy 1910 decemberében személyesen is Budapesten koncertezett (a Vigadóban és a Zeneakadémián), találkozva a magyar zenei élet képviselőivel és elismeréssel szólva Bartók és Kodály törekvéseiről.',
      'A tenger (La mer) színgazdag, természeti hangszín-rétegzése közvetlen ösztönzést adott Bartók érett zenekari világának és az 1936-os „Éjszaka zenéje” hangszerelési nyelvének.',
    ],
    historicalAnalysis:
      'Kevés olyan sorsdöntő pillanat van a 20. századi magyar zenetörténetben, mint Kodály Zoltán 1907-es párizsi hazatérése Debussy kottáival. Bartók Béla saját visszaemlékezéseiben is hangsúlyozta, hogy Debussy pentaton és modális szabadsága igazolta vissza számukra a magyar parasztzene modern európai erejét. Debussy 1910-es budapesti vendégszereplése tovább erősítette ezt a szellemi szövetséget, amely a La mer tengeri színfelhőitől Bartók 1936-os bázeli remekművéig ível.',
    laymanSummary:
      '1907-ben Kodály Zoltán Párizsból Debussy-kottákkal a táskájában tért haza, és megmutatta őket Bartók Bélának: elképedve látták, hogy Debussy ötfokú dallamai ugyanabból a zenei világból szólnak, mint az ősi magyar népdalok! Három évvel később pedig maga Debussy is eljött Budapestre koncertezni!',
    sources: [
      {
        label: 'Magyar Életrajzi Lexikon: Kodály Zoltán',
        url: 'https://mek.oszk.hu/00300/00355/html/ABC07165/08165.htm',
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
