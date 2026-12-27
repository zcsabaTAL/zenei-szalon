import {
  COMPOSERS,
  getWorksForComposer,
} from './salonCatalog';
import { formatComposerLifespan } from '../services/historicalDate';
import type { ComposerProfile } from '../types/musicology';

export interface LineageConnection {
  readonly relationBadge: string;
  readonly bridgeFact: string;
}

export interface LineageStep {
  readonly id: string;
  readonly order: number;
  readonly yearOrPeriod: string;
  readonly title: string;
  readonly roleBadge: string;
  readonly scholarlyNote: string;
  readonly laymanNote: string;
  readonly connectionToNext?: LineageConnection;
  readonly composerId?: string;
  readonly performerId?: string;
  readonly workId?: string;
  readonly conceptId?: string;
  readonly citationId?: string;
}

export interface LineageComparisonRow {
  readonly artist: string;
  readonly workOrAlbum: string;
  readonly year: string;
  readonly connection: string;
  readonly genre: string;
}

export interface LineageThread {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly eraSpan: string;
  readonly thesis: string;
  readonly laymanGuide: string;
  readonly steps: readonly LineageStep[];
  readonly comparisonTableTitle?: string;
  readonly comparisonConnectionColumnLabel?: string;
  readonly comparisonTable?: readonly LineageComparisonRow[];
  readonly scholarlyFootnotes?: readonly string[];
  readonly relatedVideoIds?: readonly string[];
}

export interface UpcomingLineagePreview {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly eraSpan: string;
  readonly description: string;
  readonly laymanDescription: string;
  readonly existingWorkIds: readonly string[];
  readonly arrivingHighlights: readonly string[];
}

export interface ChronologicalComposerEntry {
  readonly composer: ComposerProfile;
  readonly spanLabel: string;
  readonly workIds: readonly string[];
}

export const CHRONOLOGICAL_COMPOSERS: readonly ChronologicalComposerEntry[] = [
  ...COMPOSERS,
]
  .sort(
    (a, b) =>
      a.birthYear - b.birthYear ||
      a.fullName.localeCompare(b.fullName, 'hu'),
  )
  .map((composer) => ({
    composer,
    spanLabel: formatComposerLifespan(composer.birthYear, composer.deathYear),
    workIds: getWorksForComposer(composer.id).map((work) => work.id),
  }));

export const LINEAGE_THREADS: readonly LineageThread[] = [
  {
    id: 'lineage-master-pupil',
    kicker: '1. Élő előadói átadás',
    title: 'Mester-tanítvány és élő előadói láncolatok',
    eraSpan: '1685 - 2026',
    thesis:
      'A komolyzene nem csupán kották gyűjteménye: a billentés, az agogika, a színpadi időzítés és a retorikai tagolás évszázadokon át mesterről tanítványra, élő műhelyeken keresztül hagyományozódik tovább a Szalon felvételeiben is.',
    laymanGuide:
      'Ebben a láncban láthatod, milyen közel állnak a Szalonban hallható előadók magukhoz a nagy zeneszerzőkhöz: tanáraikon és műhelyeiken át szinte kézfogásnyi távolságból adják tovább az élő hagyományt.',
    steps: [
      {
        id: 'mp-liszt-arrau',
        order: 1,
        yearOrPeriod: '1852 - 1970',
        title: 'Liszt Ferenc -> Martin Krause -> Claudio Arrau',
        roleBadge: 'Weimari zongoraiskola',
        scholarlyNote:
          'Liszt Ferenc 1852 - 1853-ban Weimarban alkotta meg h-moll zongoraszonátáját, és mesterkurzusain nevelte fel Martin Krause német zongorapedagógust. Krause berlini tanítványaként Claudio Arrau közvetlenül a weimari Liszt-iskola súlyos, harmóniákban gazdag karbillentését és filozofikus formai tágasságát örökítette meg 1970-es Philips-felvételén.',
        laymanNote:
          'Amikor Claudio Arrau 1970-es Liszt-felvételét hallgatod a Szalonban, mindössze egyetlen tanár (Martin Krause) választja el a zongoraművészt magától Liszt Ferenctől!',
        composerId: 'liszt',
        performerId: 'claudio-arrau',
        workId: 'liszt-sonata-bminor',
        conceptId: 'node-liszt-academy-tradition',
        citationId: 'walker-1989',
        connectionToNext: {
          relationBadge: 'Zeneakadémiai örökség',
          bridgeFact:
            'Liszt Ferenc 1875-ben Erkel Ferenccel megalapította a budapesti Zeneakadémiát: itt nevelkedett Bartók és Kodály, majd az ő tanítványi körükből indult el a 20. század világhírű magyar karmesteriskolája.',
        },
      },
      {
        id: 'mp-kodaly-solti',
        order: 2,
        yearOrPeriod: '1907 - 1990',
        title: 'Kodály Zoltán és Bartók Béla -> Solti György',
        roleBadge: 'Budapesti Zeneakadémia',
        scholarlyNote:
          'A budapesti Zeneakadémián Solti György közvetlenül Kodály Zoltán, Bartók Béla, Dohnányi Ernő és Weiner Leó növendékeként sajátította el a borotvaéles ritmikai fegyelmet és kamarazenei pontosságot. Ezt a pesti műhelyhagyományt vitte világrangra a Chicago Symphony Orchestra élén, ahogyan Muszorgszkij és Ravel Egy kiállítás képei című művének felvétele is igazolja.',
        laymanNote:
          'Solti György a budapesti Zeneakadémián magától Bartók Bélától és Kodály Zoltántól tanult, mielőtt 31-szeres Grammy-díjas világklasszis karmester lett: villanyozó pontosságában ma is a régi budapesti iskola él.',
        composerId: 'kodaly',
        performerId: 'solti',
        workId: 'mussorgsky-pictures',
        conceptId: 'node-liszt-academy-tradition',
        citationId: 'eosze-1977',
        connectionToNext: {
          relationBadge: 'Operaházi műhelykapcsolat',
          bridgeFact:
            'Solti György a budapesti Operaház korrepetitoraként indult, ugyanabban a házban, ahol Kodály másik tanítványa, Nádasdy Kálmán Oláh Gusztávval együtt megteremtette a budapesti Puccini- és verista operahagyományt.',
        },
      },
      {
        id: 'mp-puccini-verismo',
        order: 3,
        yearOrPeriod: '1900 - 1993',
        title: 'Giacomo Puccini -> Nádasdy Kálmán és a verista énekhagyomány',
        roleBadge: 'Verista színpad és bel canto',
        scholarlyNote:
          'Puccini 1900-as Toscája már 1903-ban megjelent Budapesten, maga a zeneszerző pedig 1912-ben személyesen is a magyar fővárosba látogatott. A budapesti Operaházban Nádasdy Kálmán (Kodály növendéke, aki 18 évesen fordította első Puccini-operáját) és Oláh Gusztáv emelte etalonná a verista lélektani játékot, míg az olasz tenorhagyományt Luciano Pavarotti vitte világszínpadra, akinek versenyét 1993-ban Sümegi Eszter nyerte meg.',
        laymanNote:
          'A Tosca szívbemarkoló olasz énekstílusa élő láncon jutott el hozzánk: a régi római és budapesti operaműhelyektől egészen Luciano Pavarotti ragyogó hangjáig.',
        composerId: 'puccini',
        performerId: 'luciano-pavarotti',
        workId: 'puccini-tosca',
        conceptId: 'node-verismo-aria-dramaturgy',
        citationId: 'budden-2002',
        connectionToNext: {
          relationBadge: 'Interpretációs kettéágazás',
          bridgeFact:
            'Miközben a romantikus és verista hagyomány az érzelmi és színpadi lendületet adta tovább, a 20. században Bach billentyűs művei körül két egymást inspiráló előadói iskola formálódott ki.',
        },
      },
      {
        id: 'mp-bach-modern-piano',
        order: 4,
        yearOrPeriod: '1741 - 2016',
        title: 'J. S. Bach -> Glenn Gould és Schiff András (modern zongoraiskola)',
        roleBadge: 'Analitikus Bach-zongoraiskola',
        scholarlyNote:
          'A 20. századi modern koncertzongorán Bach Goldberg-variációit két emblematikus művész gondolta újra: Glenn Gould 1955-ös felvétele szikrázó, polifonikusan tagolt staccato artikulációval nyitott új korszakot, míg a budapesti Zeneakadémián (Kadosa Pál, Kurtág György és Rados Ferenc műhelyében) nevelkedett Schiff András éneklő, spontán díszítésekkel gazdagított kamarazenei tisztasággal tolmácsolja a ciklust.',
        laymanNote:
          'Hallgasd meg egymás után Glenn Gould 1955-ös villanyozó és Schiff András 2016-os mesélő Goldberg-felvételét: ugyanazon a modern zongorán két egészen más zenei világ nyílik meg előtted!',
        composerId: 'bach',
        performerId: 'schiff',
        workId: 'bach-bwv988',
        conceptId: 'node-goldberg-canon-architecture',
        citationId: 'williams-2001',
        connectionToNext: {
          relationBadge: 'Historikus fordulat',
          bridgeFact:
            'A modern zongoraiskolával párhuzamosan Nikolaus Harnoncourt „beszédszerű zene” eszméje elindította a korhű hangszeres régizenei mozgalmat, amely a mai csembalistákig és barokk együttesekig él.',
        },
      },
      {
        id: 'mp-bach-hip',
        order: 5,
        yearOrPeriod: '1982 - 2021',
        title:
          'Nikolaus Harnoncourt -> Jean Rondeau, Shunske Sato és Voices of Music',
        roleBadge: 'Historikus régizenei iskola',
        scholarlyNote:
          'Nikolaus Harnoncourt (1982, magyarul 1989) a barokk zene retorikai, beszédszerű artikulációját és a korabeli hangszerek akusztikáját állította a középpontba. Ennek a historikus szemléletnek a mai örökösei a Szalonban Jean Rondeau (kétmanuálos csembalón a Goldberg-variációkban), Shunske Sato a Netherlands Bach Society élén és a korabeli hangszereken játszó Voices of Music együttes.',
        laymanNote:
          'A régizenei mozgalom visszavitte a barokk műveket eredeti hangszereikre: Jean Rondeau két billentyűsoros csembalóján pontosan azt a csengő, légies hangzást hallhatod, amelyet Bach maga is ismert 1741-ben.',
        composerId: 'bach',
        performerId: 'jean-rondeau',
        workId: 'bach-bwv988',
        conceptId: 'node-historic-organ-registration',
        citationId: 'harnoncourt-1989',
      },
    ],
  },
  {
    id: 'lineage-variation-passacaglia',
    kicker: '2. Formai hagyomány',
    title: 'A variáció és a passacaglia 300 éve',
    eraSpan: '1706 - 2012',
    thesis:
      'Hogyan növeszt ki egyetlen makacsul ismétlődő basszusváz vagy barokk motívumkészlet három évszázadon át orgonakatedrálist, kánon-enciklopédiát, nagyromantikus szimfonikus tragédiát és 21. századi posztminimalista újrakomponálást.',
    laymanGuide:
      'A variáció a zene egyik legizgalmasabb építőjátéka: az alapváz vagy a dallammag megmarad, mégis minden újabb körben teljesen más érzelmi ruhát ölt, Bachtól Brahmsig és Max Richterig.',
    steps: [
      {
        id: 'vp-bach-bwv582',
        order: 1,
        yearOrPeriod: '1706 - 1712',
        title: 'J. S. Bach: c-moll passacaglia és fúga, BWV 582',
        roleBadge: 'Weimari orgona-ostinato',
        scholarlyNote:
          'A weimari évek csúcsteljesítményében Bach André Raison 1688-as francia orgonamiséjének rövid témacsíráját nyolcütemes pedál-ostinatóvá növesztette, amelyre húsz egymásra épülő variációt és hármas fordítható kontrapunktú kettősfúgát szerkesztett.',
        laymanNote:
          'Képzelj el egy rendíthetetlen nyolcütemes mély orgonalépést, amely húszszor tér vissza egyre gazdagabb díszítéssel, majd egy hatalmas fúgában teljesedik ki.',
        composerId: 'bach',
        performerId: 'reitze-smits',
        workId: 'bach-bwv582',
        conceptId: 'node-passacaglia-ostinato',
        citationId: 'williams-2003',
        connectionToNext: {
          relationBadge: 'Basszusváz -> 30 variáció',
          bridgeFact:
            'Harminc évvel később, Lipcsében Bach ugyanazt a szigorú basszusváz-elvet 32 ütemes harmóniai alapra és kilenc, prímről nónáig táguló kánonra növelte a Goldberg-variációkban.',
        },
      },
      {
        id: 'vp-bach-bwv988',
        order: 2,
        yearOrPeriod: '1741',
        title: 'J. S. Bach: Goldberg-variációk, BWV 988',
        roleBadge: 'Kánon- és basszusvariáció',
        scholarlyNote:
          'A Clavier-Übung IV. köteteként kiadott ciklus harminc variációja nem az Ária felső dallamát, hanem annak 32 ütemes ereszkedő basszusvázát variálja, tíz hármas egységben, a prímről nónáig táguló kilenc kánonnal, középponti Francia nyitánnyal és népdalos Quodlibet-fináléval.',
        laymanNote:
          'A Goldberg-variációkban Bach harminc különböző karakterrel (táncokkal, kánonokkal, vidám népdalokkal) játszik úgy, hogy a mélyben végig ugyanaz a láthatatlan 32 ütemes alaprajz tartja össze a művet.',
        composerId: 'bach',
        performerId: 'glenn-gould',
        workId: 'bach-bwv988',
        conceptId: 'node-goldberg-canon-architecture',
        citationId: 'williams-2001',
        connectionToNext: {
          relationBadge: 'Témahivatkozás (BWV 150)',
          bridgeFact:
            '144 évvel később Johannes Brahms közvetlenül Bach 150. kantátájának nyolcütemes chaconne-basszusát emelte át nagyromantikus szimfonikus zenekarra, bebizonyítva a barokk ostinato drámai erejét.',
        },
      },
      {
        id: 'vp-brahms-sym4',
        order: 3,
        yearOrPeriod: '1884 - 1885',
        title: 'Johannes Brahms: IV. (e-moll) szimfónia, op. 98 (IV. tétel)',
        roleBadge: 'Szimfonikus passacaglia',
        scholarlyNote:
          'Mürzzuschlagban született utolsó szimfóniájának fináléjában Brahms Bach BWV 150-es kantátájának nyolcütemes basszustémáját kromatikus aisz emeléssel feszítette meg, és harminc megszakítás nélküli zenekari variáción át tragikus szimfonikus katarzisig vitte.',
        laymanNote:
          'Brahms bátor döntéssel egy régi, barokk Bach-formával zárta le utolsó szimfóniáját: ugyanarra a nyolc komor fúvósakkordra épített harminc lélegzetelállító romantikus változatot.',
        composerId: 'brahms',
        performerId: 'simon-rattle',
        workId: 'brahms-sym4',
        conceptId: 'node-symphonic-passacaglia-variation',
        citationId: 'frisch-2003',
        connectionToNext: {
          relationBadge: 'Barokk -> 21. századi újravariálás',
          bridgeFact:
            'A 21. században a barokk alapanyag újjávariálása új formát öltött: Max Richter Vivaldi ritornell-motívumait posztminimalista hurkokká és fáziseltolódó variációkká bontotta szét.',
        },
      },
      {
        id: 'vp-richter-recomposed',
        order: 4,
        yearOrPeriod: '2012',
        title: 'Max Richter: Recomposed: Vivaldi - A négy évszak',
        roleBadge: 'Posztminimalista újravariálás',
        scholarlyNote:
          'Max Richter Vivaldi 1725-ös kottájának mintegy háromnegyedét elhagyva a legemblematikusabb barokk motívumokat 7/8-os aszimmetrikus hurkokban, fáziseltolódó variációkban és modern elektronikus-vonós akkordmezőkben komponálta újra.',
        laymanNote:
          'Mintha egy modern építész kimentené Vivaldi 300 éves kőfaragásait, és hipnotikus, ismétlődő mai ritmusokkal vadonatúj 21. századi teret építene köréjük!',
        composerId: 'max-richter',
        performerId: 'daniel-hope',
        workId: 'richter-recomposed',
        conceptId: 'node-postminimalism-recomposition',
        citationId: 'fink-2005',
      },
    ],
  },
  {
    id: 'lineage-hungarian-arc',
    kicker: '3. Magyar zenetörténet',
    title: 'A magyar zenetörténeti ív és a Zeneakadémia öröksége',
    eraSpan: '1761 - 2026',
    thesis:
      'Az eszterházi és martonvásári klasszikus műhelyektől Liszt budapesti Zeneakadémiáján, Mahler operaházi reformján, Kodály és Bartók népzenei fordulatán át Dubrovay Lászlóig és a mai magyar előadóművészekig egyetlen élő szellemi ív kapcsolja össze Magyarországot Európával.',
    laymanGuide:
      'Ez a lánc megmutatja, mennyi szállal kötődik a világhírű komolyzene Magyarországhoz: Fertődtől és Martonvásártól a budapesti Operaházon és Zeneakadémián át napjaink Kossuth-díjas magyar művészeiig.',
    steps: [
      {
        id: 'hu-haydn-eszterhaza',
        order: 1,
        yearOrPeriod: '1761 - 1790',
        title: 'Joseph Haydn és a fertődi Eszterháza műhelye',
        roleBadge: 'Eszterházi aranykor',
        scholarlyNote:
          'Joseph Haydn közel három évtizedet töltött Magyarországon Esterházy „Fényes” Miklós herceg karmestereként. Bár a 94. „Üstdob-szimfónia” már Londonban született, szellemes kamarazenekari humora az eszterházi évtizedekből táplálkozik, amelyet napjainkban Fischer Ádám (Haydn mind a 104 szimfóniájának karmestere) tart élőben.',
        laymanNote:
          'Haydn majdnem harminc évig dolgozott a fertődi Esterházy-kastélyban, ma pedig egy világhírű magyar karmester, Fischer Ádám vezényletével hallgathatod a Szalonban híres Üstdob-szimfóniáját!',
        composerId: 'haydn',
        performerId: 'adam-fischer',
        workId: 'haydn-sym94',
        conceptId: 'node-classical-surprise-variation',
        citationId: 'landon-1976',
        connectionToNext: {
          relationBadge: 'Mester -> tanítvány és magyar mecénások',
          bridgeFact:
            'Haydn 1792-ben Bécsben tanítványául fogadta a fiatal Beethovent, akinek magyar barátai és a martonvásári Brunszvik család már életében erős Beethoven-hagyományt teremtettek Magyarországon.',
        },
      },
      {
        id: 'hu-beethoven-martonvasar',
        order: 2,
        yearOrPeriod: '1800 - 1812',
        title: 'Beethoven Martonvásáron és Budán',
        roleBadge: 'Brunszvik-kastély és pesti kultusz',
        scholarlyNote:
          'Beethoven 1800-ban a budai Várszínházban adott hangversenyt, 1800 és 1808 között pedig többször vendégeskedett Martonvásáron a Brunszvik családnál. A VII. szimfóniát később az Erkel Ferenc által 1853-ban alapított Budapesti Filharmóniai Társaság és Dohnányi Ernő emelte a hazai koncertélet alappillérévé.',
        laymanNote:
          'Beethoven nemcsak Bécsben alkotott: többször is eljött Martonvásárra a Brunszvik család kastélyába, és még a budai Várszínházban is adott koncertet!',
        composerId: 'beethoven',
        workId: 'beethoven-sym7',
        conceptId: 'node-sonata-slow-intro',
        citationId: 'rosen-1977',
        connectionToNext: {
          relationBadge: 'Intézményalapítás (1875)',
          bridgeFact:
            'A pesti és magyarországi koncertélet megerősödéséből nőtt ki Liszt Ferenc elhatározása, hogy Erkel Ferenccel együtt 1875-ben megalapítsa a budapesti Zeneakadémiát.',
        },
      },
      {
        id: 'hu-liszt-academy',
        order: 3,
        yearOrPeriod: '1875',
        title: 'Liszt Ferenc és a budapesti Zeneakadémia megalapítása',
        roleBadge: 'A magyar zenei iskola alapítása',
        scholarlyNote:
          'A Sopron vármegyei Doborjánban született Liszt Ferenc az 1838-as pesti árvíz károsultjainak javára adott hangversenyeitől az 1875-ös Zeneakadémia-alapításig megteremtette a magyar zenei intézményrendszert. A h-moll szonáta formai merészsége és tanítványi lánca (Thomán Istvánon át Bartókig) máig meghatározza a budapesti iskolát.',
        laymanNote:
          'Liszt Ferenc alapította meg 1875-ben a budapesti Zeneakadémiát: ebből az iskolából indult el a világot meghódító magyar zenész- és zeneszerző-generációk sora.',
        composerId: 'liszt',
        workId: 'liszt-sonata-bminor',
        conceptId: 'node-double-function-sonata',
        citationId: 'hamburger-1986',
        connectionToNext: {
          relationBadge: 'Budapesti operareform',
          bridgeFact:
            'Alig egy évtizeddel a Zeneakadémia alapítása után a fiatal Gustav Mahler érkezett az Andrássy úti Operaház élére, világszínvonalú zenekari és színpadi fegyelmet teremtve Budapesten.',
        },
      },
      {
        id: 'hu-mahler-opera',
        order: 4,
        yearOrPeriod: '1888 - 1891',
        title: 'Gustav Mahler a Magyar Királyi Operaház élén',
        roleBadge: 'Budapesti operaházi reform',
        scholarlyNote:
          'Gustav Mahler mindössze 28 évesen, 1888 októberétől 1891 márciusáig irányította a budapesti Magyar Királyi Operaházat. Itt vezényelte Brahms által is csodált Don Giovanni-előadását, magyar nyelvű Wagner-bemutatókat, és 1889 novemberében a pesti Vigadóban mutatta be saját I. szimfóniáját, megnyitva az utat a későbbi V. szimfónia felé.',
        laymanNote:
          'Tudtad, hogy Gustav Mahler fiatalon két és fél évig vezette a budapesti Operaházat, és itt a Vigadóban mutatta be legelső szimfóniáját?',
        composerId: 'mahler',
        workId: 'mahler-sym5',
        conceptId: 'node-late-romantic-polyphony-adagietto',
        citationId: 'adorno-1960',
        connectionToNext: {
          relationBadge: 'Tudományos népzenei fordulat',
          bridgeFact:
            'A századforduló pezsgő budapesti Zeneakadémiáján végzett Kodály Zoltán és Bartók Béla, akik 1905-től fonográfos népzenegyűjtéssel gyökeresen megújították a magyar szimfonikus nyelvet.',
        },
      },
      {
        id: 'hu-kodaly-galanta',
        order: 5,
        yearOrPeriod: '1885 - 1933',
        title: 'Kodály Zoltán: Galántától a nemzeti szimfonizmusig',
        roleBadge: 'Népzenekutatás és verbunkos',
        scholarlyNote:
          'Kodály Zoltán hároméves korától tízéves koráig (1885 - 1892) élt a felvidéki Galántán. Gyermekkori emlékeiből és egy 1800 körüli bécsi verbunkos-füzetből komponálta meg 1933-ban a Galántai táncokat a Filharmóniai Társaság 80. jubileumára, amelyet ma Fischer Iván és a Budapesti Fesztiválzenekar emel világszerte etalonná.',
        laymanNote:
          'Kodály hét boldog gyermekkori évet töltött Galántán (1885 - 1892), és az ott hallott tüzes táncok emlékéből írta meg a magyar szimfonikus zene egyik legnagyobb közönségkedvencét.',
        composerId: 'kodaly',
        performerId: 'ivan-fischer',
        workId: 'kodaly-galanta',
        conceptId: 'node-ethnomusicology-folk-research',
        citationId: 'eosze-1977',
        connectionToNext: {
          relationBadge: 'Alkotói szövetség',
          bridgeFact:
            'Kodály legközelebbi pályatársa, Bartók Béla ugyanezt a népzenei forrást bachi polifóniával és tükörszimmetrikus hídformával egyesítve alkotta meg 1936-os budapesti főművét.',
        },
      },
      {
        id: 'hu-bartok-sz106',
        order: 6,
        yearOrPeriod: '1905 - 1936',
        title: 'Bartók Béla: a Zeneakadémiától a bázeli mesterműig',
        roleBadge: '20. századi magyar szintézis',
        scholarlyNote:
          'Bartók Béla a Zeneakadémián Thomán István (Liszt tanítványa) és Hans Koessler növendéke volt, majd 1907-től ugyanott oktatott. 1936 nyarán Budapesten két hónap alatt komponálta meg a Zene húros hangszerekre, ütőkre és cselesztára (Sz. 106) remekművét, amelyet zeneakadémiai társa, Fritz Reiner 1958-as chicagói felvétele emelt nemzetközi etalonná.',
        laymanNote:
          'Bartók Béla egyetlen forró budapesti nyár alatt írta meg 1936-ban a cselesztával csillogó mesterművét, amelyet egykori zeneakadémiai barátja, Reiner Frigyes tett világhírűvé.',
        composerId: 'bartok',
        performerId: 'fritz-reiner',
        workId: 'bartok-sz106',
        conceptId: 'node-arch-form-bartok',
        citationId: 'kroo-1980',
        connectionToNext: {
          relationBadge: 'Kortárs magyar folytonosság',
          bridgeFact:
            'A Zeneakadémia parafrázis-, kompozíciós és előadóművészi öröksége ma is töretlenül él Dubrovay László műveiben, Balázs János, Schiff András, Fischer Ádám és Fischer Iván munkásságában.',
        },
      },
      {
        id: 'hu-dubrovay-today',
        order: 7,
        yearOrPeriod: '1943 - 2026',
        title: 'Dubrovay László és a mai magyar előadói iskola',
        roleBadge: 'Élő magyar kortárs iskola',
        scholarlyNote:
          'A budapesti Zeneakadémia professzoraként Dubrovay László a kölni akusztikai felhang-kutatást a liszti virtuóz parafrázis hagyományával ötvözi a Hommage à Fellini; Parafrázis című művében (Balázs János előadásában), miközben Schiff András, Fischer Ádám és Fischer Iván világszerte továbbviszik a magyar előadói iskola rangját.',
        laymanNote:
          'A magyar zenetörténeti ív nem ért véget a múltban: Dubrovay László mai művében, Balázs János zongorajátékában és nagy magyar karmestereinkben ma is elevenen él tovább.',
        composerId: 'dubrovay',
        performerId: 'balazs-janos',
        workId: 'dubrovay-fellini',
        conceptId: 'node-liszt-academy-tradition',
        citationId: 'solymosi-tari-2015',
      },
    ],
  },
  {
    id: 'lineage-pastorale-festive',
    kicker: '4. Ünnepi és pasztorális ív',
    title: 'A pásztorzene és az ünnepi polifónia évszázadai',
    eraSpan: '1690 - 1916',
    thesis:
      'A római pásztorok 12/8-os dudabasszusától a lutheránus és angol barokk oratóriumon, Mozart suttogó bécsi motettáján és Gruber salzburgi bölcsődalán át az ukrán a cappella ostinatóig az európai ünnepi zene közös dallami és ritmikai archetípusokra épül.',
    laymanGuide:
      'Mi köti össze Corelli háromszáz éves karácsonyi vonószenéjét Bach oratóriumával, Händel Hallelujájával, Mozart imájával, a Csendes éjjel és a Carol of the Bellsszel? Kövesd végig a ringatózó pásztorritmus és az ünnepi kóruspolifónia útját!',
    steps: [
      {
        id: 'pf-corelli',
        order: 1,
        yearOrPeriod: '1690 / 1714',
        title: 'Arcangelo Corelli: Karácsonyi concerto, op. 6 Nr. 8',
        roleBadge: '12/8-os római Pastorale',
        scholarlyNote:
          'Corelli Ottoboni bíboros római palotájában teremtette meg a karácsonyi concerto grosso örök mintáját: a záró 12/8-os Pastorale ad libitum tétel kitartott dudabasszus feletti terc-párhuzamokkal idézi meg az olasz pásztorok (pifferari) éjféli zenéjét.',
        laymanNote:
          'Ez a békés, ringatózó itáliai vonós pásztorzene adta meg háromszáz éve azt a meleg karácsonyi hangulatot, amely azóta számtalan későbbi ünnepi darabban visszaköszön.',
        composerId: 'corelli',
        performerId: 'voices-of-music',
        workId: 'corelli-op6-8',
        conceptId: 'node-concerto-grosso-pastorale',
        citationId: 'allsop-1999',
        connectionToNext: {
          relationBadge: 'Pasztorál -> lutheránus oratórium',
          bridgeFact:
            'Az itáliai concerto- és pasztorálhagyományt J. S. Bach Lipcsében ünnepi trombitás-üstdobos kórusokkal, evangéliumi recitativókkal és gyülekezeti korálokkal egyesítette.',
        },
      },
      {
        id: 'pf-bach-bwv248',
        order: 2,
        yearOrPeriod: '1734',
        title: 'J. S. Bach: Karácsonyi oratórium, BWV 248',
        roleBadge: 'Lipcsei ünnepi oratórium',
        scholarlyNote:
          'Bach 1734 karácsonyára hat kantátából álló oratóriumot állított össze Lipcsében, korábbi világi köszöntő-kantátáinak legszebb tételeit nemes paródiaeljárással, vivaldiánus ritornell-szerkesztéssel és evangélikus korálokkal egyesítve.',
        laymanNote:
          'A nyitó „Jauchzet, frohlocket!” üstdob- és trombitaszólamaival Bach ragyogó barokk ünnepi fényt varázsolt a lipcsei templomokba.',
        composerId: 'bach',
        performerId: 'shunske-sato',
        workId: 'bach-bwv248',
        conceptId: 'node-oratorio-parody-chorale',
        citationId: 'wolff-2000',
        connectionToNext: {
          relationBadge: '1685-ös kortársak két oratórium-útja',
          bridgeFact:
            'Hét évvel később az ugyancsak 1685-ben született Georg Friedrich Händel Londonban a közösségi angol oratórium-kórus erejével vitte tovább a barokk ünnepi polifóniát.',
        },
      },
      {
        id: 'pf-handel-messiah',
        order: 3,
        yearOrPeriod: '1741 - 1742',
        title: 'Georg Friedrich Händel: Messiás, HWV 56 (Halleluja)',
        roleBadge: 'Angol oratórium-kórusszövés',
        scholarlyNote:
          'Händel 1741 nyarán mindössze 24 nap alatt komponálta meg a Messiást (dublini ősbemutató: 1742). A Halleluja kórus 94 ütemében mesterien váltogatja a homofon akklamációt, a monumentális unisonót és a trombitával erősített barokk fúgát.',
        laymanNote:
          'Händel azért tette ellenállhatatlanná a Halleluja kórust, mert hol egyetlen hatalmas hangon kiált az egész énekkar, hol pedig vidáman kergetik egymást a szólamok.',
        composerId: 'handel',
        performerId: 'royal-choral-society',
        workId: 'handel-messiah',
        conceptId: 'node-baroque-oratorio-chorus-handel',
        citationId: 'burrows-1991',
        connectionToNext: {
          relationBadge: 'Barokk pompa -> klasszikus áhítat',
          bridgeFact:
            'Fél évszázaddal később Mozart a monumentális barokk kórusfény helyett befelé forduló, suttogó sotto voce tisztaságba sűrítette az egyházi polifóniát.',
        },
      },
      {
        id: 'pf-mozart-ave-verum',
        order: 4,
        yearOrPeriod: '1791',
        title: 'W. A. Mozart: Ave verum corpus, K. 618',
        roleBadge: 'Sotto voce klasszikus motetta',
        scholarlyNote:
          'Élete utolsó évében, 1791 júniusában Badenben írta Mozart ezt a 46 ütemes remekművet, amelyben az egyszerű négyszólamú homofónia váratlan kromatikus-enharmonikus modulációba és áttetsző kánonszerű imitációba hajlik.',
        laymanNote:
          'Mozart bebizonyította, hogy mindössze három perc és egy halkan suttogó kórus is képes elmondani a legmélyebb emberi békét és áhítatot.',
        composerId: 'mozart',
        performerId: 'stephen-cleobury',
        workId: 'mozart-ave-verum',
        conceptId: 'node-classical-motet-sotto-voce',
        citationId: 'einstein-1945',
        connectionToNext: {
          relationBadge: 'Templomi motetta -> 6/8-os alpesi pasztorál',
          bridgeFact:
            'A barokk 12/8-os pásztorritmus (Corelli) és a salzburgi egyházzenei letisztultság 1818 szentestéjén egyetlen tizenkét ütemes, 6/8-os bölcsődalban született újjá.',
        },
      },
      {
        id: 'pf-gruber-silent-night',
        order: 5,
        yearOrPeriod: '1818',
        title: 'Franz Xaver Gruber: Csendes éj (Stille Nacht)',
        roleBadge: '6/8-os bölcsődal-pasztorál',
        scholarlyNote:
          '1818. december 24-én Oberndorfban Franz Xaver Gruber Joseph Mohr versére komponálta meg a Stille Nacht tizenkét ütemes, 6/8-os siciliano-pasztorál dallamát, amely mindössze három alapfokú harmóniából (I - V - IV - I) teremt egyetemes békehimnuszt.',
        laymanNote:
          'Egy salzburgi falusi kántor néhány óra alatt megírta azt a 6/8-os, ringatózó dallamot, amelyet ma több mint háromszáz nyelven énekel a világ karácsony este.',
        composerId: 'gruber',
        performerId: 'vienna-boys-choir',
        workId: 'gruber-silent-night',
        conceptId: 'node-carol-ostinato-shchedryk',
        citationId: 'studwell-1995',
        connectionToNext: {
          relationBadge: 'Bölcsődal -> modern a cappella ostinato',
          bridgeFact:
            'Egy évszázaddal később a kelet-európai téli köszöntőének-hagyományból egyetlen négyhangos népi dallammag indította el a 20. század legizgalmasabb ünnepi kóruspolifóniáját.',
        },
      },
      {
        id: 'pf-leontovych-carol',
        order: 6,
        yearOrPeriod: '1916',
        title: 'Mykola Leontovych: Scsedrik / Carol of the Bells',
        roleBadge: 'Négyhangos ostinato polifónia',
        scholarlyNote:
          'Leontovych 1901 és 1919 között öt változatban csiszolta az ősi ukrán újévi népdalra épülő Scsedriket (1916-os kijevi bemutató): egyetlen 3/4-es, négyhangos ostinatóra rétegezett kristálytiszta a cappella kóruspolifóniát, amely Carol of the Bells néven meghódította a világot.',
        laymanNote:
          'Mindössze négy pörgő hang ismétlődik újra és újra, mégis egész ünnepi harangjátékot és izgalmas többszólamú kóruscsodát varázsol belőle Leontovych!',
        composerId: 'leontovych',
        performerId: 'ukrainian-choir-shchedryk',
        workId: 'leontovych-carol',
        conceptId: 'node-carol-ostinato-shchedryk',
        citationId: 'studwell-1995',
      },
    ],
  },
  {
    id: 'lineage-orchestration-color',
    kicker: '5. Hangszín és hangszerelés',
    title: 'A szimfonikus hangszerelés és színpadi képzelet forradalma',
    eraSpan: '1874 - 1936',
    thesis:
      'A 19. század végétől az 1930-as évekig a zenekari hangszín díszítésből elsődleges formateremtő erővé lépett elő: új szólóhangszerek (cseleszta, altszaxofon, koncertcimbalom), merész rétegződés és a színpadi tér tudatos megkomponálása rajzolta újra a szimfonikus zenekart.',
    laymanGuide:
      'Hogyan lett a nagyzenekarból valódi hangfestő paletta? Kövesd végig, hogyan lépett be a cseleszta, a szaxofon, a magyar cimbalom, a vad ütőhangszerek világa és Bartók két szembenálló vonóskara a koncerttermekbe!',
    steps: [
      {
        id: 'oc-mussorgsky-ravel',
        order: 1,
        yearOrPeriod: '1874 / 1922',
        title: 'Muszorgszkij - Ravel: Egy kiállítás képei',
        roleBadge: 'Karakter-hangszerelés és blend',
        scholarlyNote:
          'Muszorgszkij 1874-es zongoraciklusát Maurice Ravel 1922-ben Serge Koussevitzky felkérésére emelte a modern hangszerelés csúcsára: minden képet összetéveszthetetlen szólószínnel (trombita, altszaxofon, tenortuba, szordínós pikolótrombita, csőharang) és tökéletes fafúvós-vonós hangszín-összeolvadással (blend) ruházott fel.',
        laymanNote:
          'Ravel olyan finom füllel választott hangszert Muszorgszkij minden festményéhez, hogy a zongoradarabból káprázatos színes szimfonikus kiállítás született.',
        composerId: 'ravel',
        performerId: 'solti',
        workId: 'mussorgsky-pictures',
        conceptId: 'node-orchestration-promenade-pictures',
        citationId: 'russ-1992',
        connectionToNext: {
          relationBadge: 'Új csodahangszer a balettben',
          bridgeFact:
            'Már évtizedekkel Ravel átirata előtt Csajkovszkij megmutatta, hogyan képes egyetlen vadonatúj párizsi hangszer, a cseleszta teljesen új mesei dimenziót nyitni a szimfonikus zenekarban.',
        },
      },
      {
        id: 'oc-tchaikovsky-nutcracker',
        order: 2,
        yearOrPeriod: '1891 - 1892',
        title: 'Csajkovszkij: A diótörő-szvit, op. 71a',
        roleBadge: 'A Mustel-cseleszta világpremierje',
        scholarlyNote:
          'Csajkovszkij 1891-ben Párizsban fedezte fel és titokban Szentpétervárra hozatta Auguste Mustel új hangszerét, a cselesztát. 1892-es A diótörő-szvitjében a cseleszta és a sötét basszusklarinét kontrasztja, valamint az extrém fafúvós-regiszterek új hangszerelési korszakot nyitottak.',
        laymanNote:
          'Csajkovszkij titokban csempészte haza Párizsból a fagyos harangokként csillogó cselesztát, hogy a világ először A cukortündér táncában hallhassa meg!',
        composerId: 'tchaikovsky',
        performerId: 'michal-nesterowicz',
        workId: 'tchaikovsky-nutcracker',
        conceptId: 'node-ballet-suite-celesta-tchaikovsky',
        citationId: 'wiley-1985',
        connectionToNext: {
          relationBadge: 'Kamarazenei átlátszóság nagy apparátuson',
          bridgeFact:
            'A századfordulón Gustav Mahler hatalmas zenekart egyesített, mégis eltörölte a tömbszerű kíséretet: minden hangszercsoportot önálló, többrétegű lineáris szólammá emelt.',
        },
      },
      {
        id: 'oc-mahler-sym5',
        order: 3,
        yearOrPeriod: '1902 - 1911',
        title: 'Gustav Mahler: V. (cisz-moll) szimfónia',
        roleBadge: 'Többrétegű lineáris polifónia',
        scholarlyNote:
          'Az 1901 - 1902-ben Maierniggben megkomponált és 1911-ig finomított V. szimfóniában Mahler háromrétegű (előtér, középtér, háttér) zenekari rétegződést, szólótrombita-nyitányt, rézfúvós korál-áttörést és a tisztán vonós-hárfa Adagietto kamarazenei intimitását kapcsolta egyetlen kozmikus ívbe.',
        laymanNote:
          'Mahler óriási zenekarában mégis minden hangszert tisztán hallasz külön-külön, a magányos gyásztrombitától az Adagietto simogató hárfájáig.',
        composerId: 'mahler',
        performerId: 'andres-orozco-estrada',
        workId: 'mahler-sym5',
        conceptId: 'node-timbral-blend-stratification',
        citationId: 'mcadams-2022',
        connectionToNext: {
          relationBadge: 'Ritmikai és hangszíni robbanás',
          bridgeFact:
            'Két évvel Mahler halála után Párizsban Igor Sztravinszkij végletesen megfeszített fafúvós-regiszterekkel és elemi ütőhangszeres blokkokkal robbantotta szét a 19. századi zenekari normát.',
        },
      },
      {
        id: 'oc-stravinsky-sacre',
        order: 4,
        yearOrPeriod: '1913',
        title: 'Igor Stravinsky: Tavaszi áldozat (Le Sacre du printemps)',
        roleBadge: 'Extrém regiszterek és ritmusgép',
        scholarlyNote:
          'Az 1913-as párizsi bemutatón Sztravinszkij már a legmagasabb fekvésű szólófagottal sokkolta a közönséget, majd nyolc kürttel, két üstdob-játékossal (öt üstdobbal), éles politonális akkordtömbökkel és váltakozó ütemmutatókkal önálló ritmus- és hangszíngéppé formálta a nagyzenekart.',
        laymanNote:
          'Sztravinszkij merészsége 1913-ban botrányt kavart, de örökre felszabadította a zenekart: nála a fagott az egekbe szökik, a dobok és vonósok pedig kiszámíthatatlan, vad erővel lüktetnek.',
        composerId: 'stravinsky',
        performerId: 'bernstein',
        workId: 'stravinsky-sacre',
        conceptId: 'node-polyrhythm-ostinato-sacre',
        citationId: 'taruskin-1996',
        connectionToNext: {
          relationBadge: 'Nemzeti szólóhangszerek belépése',
          bridgeFact:
            'A húszas években Kodály Zoltán ezt a felszabadult színpadi-hangszerelési fantáziát magyar népi és ironikus színekkel, koncertcimbalommal és altszaxofonnal gazdagította.',
        },
      },
      {
        id: 'oc-kodaly-hary',
        order: 5,
        yearOrPeriod: '1926 - 1927',
        title: 'Kodály Zoltán: Háry János-szvit, op. 15',
        roleBadge: 'Koncertcimbalom és szaxofon a zenekarban',
        scholarlyNote:
          'Az 1926-os operaházi daljátékból összeállított 1927-es zenekari szvitben Kodály a Schunda Vencel József által 1874-ben továbbfejlesztett magyar koncertcimbalmot emelte nagyzenekari szólóhangszerré, a Bécsi harangjáték cselesztájával és a Napóleon-csata groteszk altszaxofonjával párhuzamban.',
        laymanNote:
          'Kodály nemcsak vicces zenekari tüsszentéssel nyitja a mesét, hanem a csillogó magyar koncertcimbalmot és a gúnyos szaxofont is a nagyzenekar sztárjává teszi!',
        composerId: 'kodaly',
        performerId: 'juraj-valcuha',
        workId: 'kodaly-hary-janos',
        conceptId: 'node-verbunkos-cimbalom-kodaly',
        citationId: 'eosze-1977',
        connectionToNext: {
          relationBadge: 'Hangszerelési örökség: cseleszta és térakusztika',
          bridgeFact:
            'Kilenc évvel később Bartók Béla visszatért Csajkovszkij csodahangszeréhez, a cselesztához, és magát a koncertterem színpadi terét is megkomponálta két szembenálló vonóskarral.',
        },
      },
      {
        id: 'oc-bartok-sz106',
        order: 6,
        yearOrPeriod: '1936',
        title: 'Bartók Béla: Zene húros hangszerekre, ütőkre és cselesztára, Sz. 106',
        roleBadge: 'Antifonális térakusztika és cseleszta',
        scholarlyNote:
          'Bartók 1936-os bázeli felkérésű mesterműve centiméteres színpadi ülésrenddel állít szembe két teljes vonóskart, középen zongorával, hárfával, ütőkkel és a címben külön kiemelt, harangjátékkal nem helyettesíthető cselesztával (Kovács Sándor, 2013), az Éjszaka zenéje irizáló színkeverésével.',
        laymanNote:
          'Bartók magát a hangversenyterem levegőjét is hangszerré változtatta: balról és jobbról felelgetnek egymásnak a vonósok, középről pedig a cseleszta és az ütősök varázsolják köréjük az éjszaka hangjait.',
        composerId: 'bartok',
        performerId: 'fritz-reiner',
        workId: 'bartok-sz106',
        conceptId: 'node-antiphonal-spatial-orchestra',
        citationId: 'kovacs-2013',
      },
    ],
  },
  {
    id: 'lineage-bach-modern-legacy',
    kicker: '6. Barokk -> Modern',
    title:
      'Bach szerkezeti öröksége: a barokk ellenponttól a jazzig, a rockig és az elektronikáig',
    eraSpan: '1720 - 2026',
    thesis:
      'Johann Sebastian Bach nem csupán idézhető dallamokat adott a 20 - 21. századi zenének, hanem szerkezeti gondolkodást hagyott örökül: önálló, dallamként mozgó basszusszólamot (a walking bass előfutárát), funkcionális basso continuo harmóniarendszert (a modern jazz-akkordjelölés közvetlen elődjét), kvintkör-szekvenciákat, fúgaszerű ellenpontot és szigorú szabályrendszeren belüli mintavariálást, amely a jazztől a progresszív rockig, a minimalizmusig és a hurokalapú elektronikus zenéig hat.',
    laymanGuide:
      'Képzeld el, hogy ugyanaz a láthatatlan zenei motor, amely Bach Passacagliáját és Goldberg-variációit hajtja, háromszáz évvel később is ott lüktet a The Beatles akusztikus gitárja, a Procol Harum orgonája, a jazz-triók sétáló basszusa és a Moog-szintetizátorok hangjai alatt! Ebben a hatásláncban felfedezheted, mit vettek át valóban Bachtól a modern műfajok, és három makacs zenei tévhitet is tisztázunk közben.',
    steps: [
      {
        id: 'bm-bach-structural-engine',
        order: 1,
        yearOrPeriod: '1720 - 1750',
        title:
          'A barokk szerkezeti gépezet: basso continuo, szekvencia és fúga',
        roleBadge: 'Szerkezeti alapmodell',
        scholarlyNote:
          'Bach érett kötheni és lipcsei műveiben öt olyan szerkezeti elv forrt egységgé, amelyet a 20. századi könnyű- és jazz-zene alapnyelvként használt tovább: a dallamként önállósuló, lépésben haladó kontrapunktikus basszusszólam; a számozott basszus (basso continuo), amelyből a modern jazz-akkordjelölés funkcionális logikája kinőtt; a kvintkör-szekvenciák előrelendítő harmóniamozgása; a fúga és kánon rétegzett szólamvezetése; valamint a szigorú szabálykereten belüli variációs technika (például a Goldberg-variációk 32 ütemes basszusváza).',
        laymanNote:
          'Bach titka nem pusztán a szép dallamokban rejlik, hanem a zenei építészetében: nála a mély basszus önálló életet él, a harmóniák logikus lépcsősoron görögnek előre, a játékos variációk pedig kötött szabályok között szabadulnak fel.',
        composerId: 'bach',
        workId: 'bach-bwv988',
        conceptId: 'node-goldberg-canon-architecture',
        citationId: 'wolff-2000',
        connectionToNext: {
          relationBadge: 'Basso continuo -> jazz-akkord és walking bass',
          bridgeFact:
            'Kétszáz évvel később a modern jazz zenészei azonnal felismerték Bach kottáiban saját nyelvüket: a kötött harmóniai gerincet, az állandóan mozgó basszusvonalat és az erre épülő szabad improvizáció lehetőségét.',
        },
      },
      {
        id: 'bm-jazz-bridge',
        order: 2,
        yearOrPeriod: '1959 - 1974',
        title:
          'A jazz-híd: Jacques Loussier, Swingle Singers és Modern Jazz Quartet',
        roleBadge: 'Barokk ellenpont és szving',
        scholarlyNote:
          'A jazz-zenészek nem nosztalgiából, hanem szerkezeti rokonság miatt fordultak Bachhoz: a barokk motorikus nyolcad- és tizenhatod-lüktetés, a funkcionális kadencialánc és a folyamatos basszusmozgás (walking bass) természetes talajt adott a szvinges rögtönzésnek. Jacques Loussier 1959-es Play Bach triólemezeivel nyitott utat, a The Swingle Singers 1963-as Jazz Sébastien Bach (az Egyesült Államokban Bach\'s Greatest Hits) című a cappella albuma Grammy-díjat nyert, John Lewis és a Modern Jazz Quartet 1974-es Blues on Bach lemeze pedig a fúga-szerkesztést és a blues-improvizációt ötvözte kamarajazz-formában.',
        laymanNote:
          'Ha meghallgatsz egy Loussier- vagy Swingle Singers-felvételt, meglepődve veszed észre, hogy alig kell változtatni Bach eredeti hangjain: egy kis szvinggel és sétáló nagybőgővel a háromszáz éves barokk darab azonnal élő jazzként lélegzik.',
        composerId: 'bach',
        workId: 'bach-bwv582',
        conceptId: 'node-fugue-architecture',
        connectionToNext: {
          relationBadge: 'Jazz-híd -> 1960-as évek stúdió-popja',
          bridgeFact:
            'A jazz-átiratok felszabadító példája és a hatvanas évek stúdióforradalma megnyitotta az utat a brit pop- és rockzenészek előtt, akik már közvetlenül barokk ellenmozgásból, orgonahangzásból és csembaló-színekből építkeztek.',
        },
      },
      {
        id: 'bm-sixties-pop-rock',
        order: 3,
        yearOrPeriod: '1965 - 1969',
        title:
          'A hatvanas évek pop-rock fordulata: The Beatles, Procol Harum és Jethro Tull',
        roleBadge: 'Barokk ellenmozgás a popzenében',
        scholarlyNote:
          'A hatvanas évek pop-rock zenéjében a Bach-hatás pontosan megkülönböztethető szinteken jelent meg. Paul McCartney a Blackbird (1968) kétszólamú gitár-ellenmozgását az e-moll lant-szvit (BWV 996) Bourrée tételéből bontotta ki; a Penny Lane (1967) pikolótrombita-szólóját David Mason a 2. Brandenburgi verseny (BWV 1047) hangszínének ihletésére játszotta fel; az All You Need Is Love (1967) fináléja pedig szó szerint idézi az F-dúr 8. invenciót (BWV 779). A Procol Harum 1967-es A Whiter Shade of Pale című dala ezzel szemben nem szó szerinti idézet, hanem eredeti harmóniamenet, amely a barokk ereszkedő lamentó-basszust (BWV 1068 Air) és a Wachet auf korálelőjáték (BWV 645, a BWV 140 kantátából) orgonastílusát idézi meg; a Jethro Tull 1969-es Bourée feldolgozása pedig közvetlenül a BWV 996 tételét ültette át fuvolás jazz-rockba.',
        laymanNote:
          'Tudtad, hogy amikor Paul McCartney a Blackbird gyönyörű gitárkíséretét pengeti, valójában Bach egy régi lantdarabjának két egymással szemben mozgó szólamát gondolta tovább? A Procol Harum híres orgonadallama pedig nem másolat, hanem zseniális barokk stílusidézés.',
        composerId: 'bach',
        conceptId: 'node-chaconne-vs-passacaglia',
        connectionToNext: {
          relationBadge: 'Akusztikus stúdió -> elektronikus polifónia',
          bridgeFact:
            '1968-ban a barokk ellenpont átlépte az akusztikus hangszerek határát is: a korai moduláris szintetizátorok és a progresszív rock billentyűsei Bach kristálytiszta többszólamúságával bizonyították be az új elektronikus hangszerek művészi rangját.',
        },
      },
      {
        id: 'bm-synth-prog-minimalism',
        order: 4,
        yearOrPeriod: '1968 - 1982',
        title: 'Moog-szintetizátor, progresszív rock és minimalizmus',
        roleBadge: 'Elektronikus és hurokalapú örökség',
        scholarlyNote:
          'Wendy Carlos 1968-as Switched-On Bach című albuma Robert Moog moduláris szintetizátorán három Grammy-díjat nyert és a Billboard Top 10-be jutott, bebizonyítva, hogy az elektronikus hangkeltés képes a polifonikus művészi megformálásra. A progresszív rockban az Emerson, Lake & Palmer és a Yes vitte tovább a billentyűs ellenpontot, az Apollo 100 1971-es Joy című slágere a BWV 147 kantáta korálját dolgozta fel, Jon Lord pedig 1982-es Bach onto This című darabjában a BWV 565 toccata gesztusait állította rockzenekari keretbe. Ezzel párhuzamosan Bach szabályvezérelt figurációja és ismétlődő harmóniai motorikája közvetlen inspirációt adott Philip Glass, Steve Reich, a modern hurokalapú (loop) elektronikus zene és a 21. századi posztminimalista újrakomponálás számára.',
        laymanNote:
          'Amikor Wendy Carlos 1968-ban Moog-szintetizátoron játszott Bachot, a közönség hirtelen ráébredt, hogy az elektronikus zene nem csak űrhangeffektusokra jó! Bach szabályos, ismétlődő mintázatai pedig a mai minimalista és elektronikus hurokzene ősei is egyben.',
        composerId: 'bach',
        workId: 'richter-recomposed',
        conceptId: 'node-postminimalism-recomposition',
        citationId: 'fink-2005',
        connectionToNext: {
          relationBadge: 'Elektronika -> digitális hangminták és forráskritika',
          bridgeFact:
            'A 20. század végétől Bach hangzásai már digitális hangmintaként és rock-riffként is tovább élnek, ezért különösen fontos különválasztani a valódi Bach-hivatkozásokat a popkultúrában elterjedt tévhitektől.',
        },
      },
      {
        id: 'bm-contemporary-and-myths',
        order: 5,
        yearOrPeriod: '1998 - 2026',
        title: 'Kortárs hangminták és három zenetudományi tévhit tisztázása',
        roleBadge: 'Kortárs recepció és forráskritika',
        scholarlyNote:
          'A kortárs pop-, hiphop- és alternatív rockkultúrában Bach gesztusai közvetlen hangmintaként és stíluselemként térnek vissza: a Sweetbox 1998-as Everything\'s Gonna Be Alright című dala a D-dúr zenekari szvit (BWV 1068) Air tételére épül, a Muse Plug In Baby (2001) gitárriffje pedig a barokk toccata-figuráció drámai ívét idézi meg. A zenetudományi pontosság érdekében azonban három elterjedt tévhitet érdemes tisztázni: a The Toys 1965-ös A Lover\'s Concerto slágerének alapját adó G-dúr menüett (BWV Anh. 114) Hans-Joachim Schulze kutatásai szerint nem Bach, hanem Christian Petzold műve; a d-moll toccata és fúga (BWV 565) bachi szerzőségét Peter Williams 1981 óta megalapozottan vitatja; az 1950-es évek I - vi - IV - V doo-wop fordulata (például a Stand By Me) pedig Tin Pan Alley- és általános diatonikus kadenciahagyomány, nem a Brandenburgi versenyek találmánya.',
        laymanNote:
          'Ma is számtalan popdalban és rockriffben találkozhatsz barokk hangmintákkal, de érdemes éles füllel és kritikus szemmel figyelni: néhány „híres Bach-dallamról” a kutatók kiderítették, hogy valójában más szerző írta, a klasszikus ötvenes évekbeli pop-akkordmenet pedig nem közvetlenül Bachtól származik.',
        composerId: 'bach',
        conceptId: 'node-canon-quodlibet-french-overture',
        citationId: 'williams-2001',
      },
    ],
    comparisonTableTitle:
      'Bach-kapcsolatok a jazzben, a rockban és az elektronikában',
    comparisonConnectionColumnLabel: 'Bach-kapcsolat',
    comparisonTable: [
      {
        artist: 'Jacques Loussier Trio',
        workOrAlbum: 'Play Bach',
        year: '1959',
        connection:
          'Improvizatív jazz-trió átiratok (pl. BWV 147 korál, prelúdiumok és fúgák)',
        genre: 'Jazz',
      },
      {
        artist: 'The Swingle Singers',
        workOrAlbum: 'Jazz Sébastien Bach (Bach\'s Greatest Hits)',
        year: '1963',
        connection:
          'A cappella jazz-vokális fúgák és invenciók, szvingelt basszussal',
        genre: 'Vokális jazz',
      },
      {
        artist: 'The Toys',
        workOrAlbum: 'A Lover\'s Concerto',
        year: '1965',
        connection:
          'G-dúr menüett (BWV Anh. 114): sokáig Bachnak hitték, valójában Christian Petzold műve!',
        genre: 'Pop / soul',
      },
      {
        artist: 'Procol Harum',
        workOrAlbum: 'A Whiter Shade of Pale',
        year: '1967',
        connection:
          'Eredeti harmóniamenet, amely a BWV 1068 Air ereszkedő lamentó-basszusát és a BWV 645 (BWV 140) orgonahangzását idézi meg',
        genre: 'Pop-rock',
      },
      {
        artist: 'The Beatles',
        workOrAlbum: 'Blackbird / Penny Lane / All You Need Is Love',
        year: '1967 - 1968',
        connection:
          'BWV 996 e-moll Bourrée ellenmozgása; BWV 1047 pikolótrombita-hangszín; BWV 779 F-dúr invenció idézete',
        genre: 'Pop-rock',
      },
      {
        artist: 'Wendy Carlos',
        workOrAlbum: 'Switched-On Bach',
        year: '1968',
        connection:
          'Moog-szintetizátoros Bach-átiratok (3 Grammy, Billboard Top 10), a polifónia elektronikus bizonyítéka',
        genre: 'Elektronikus',
      },
      {
        artist: 'Jethro Tull',
        workOrAlbum: 'Bourée (Stand Up)',
        year: '1969',
        connection:
          'Az e-moll lant-szvit (BWV 996) Bourrée tételének fuvolás-jazz-rock feldolgozása',
        genre: 'Progresszív / jazz-rock',
      },
      {
        artist: 'Apollo 100',
        workOrAlbum: 'Joy',
        year: '1971',
        connection:
          'A BWV 147 kantáta híres koráljának (Jesu, Joy of Man\'s Desiring) lendületes gitáros-ütős átirata',
        genre: 'Instrumentális rock',
      },
      {
        artist: 'Modern Jazz Quartet',
        workOrAlbum: 'Blues on Bach',
        year: '1974',
        connection:
          'John Lewis barokk fúga-szerkesztése és blues-improvizációjának kamarajazz szintézise',
        genre: 'Kamarajazz',
      },
      {
        artist: 'Jon Lord / Sweetbox / Muse',
        workOrAlbum:
          'Bach onto This / Everything\'s Gonna Be Alright / Plug In Baby',
        year: '1982 - 2001',
        connection:
          'A BWV 565 d-moll toccata (vitás szerzőség!) rock-gesztusai és a BWV 1068 Air közvetlen hangmintázása',
        genre: 'Rock / pop-hiphop / alt-rock',
      },
    ],
    scholarlyFootnotes: [
      '1. Christian Petzold és a BWV Anh. 114: A The Toys 1965-ös A Lover\'s Concerto című slágerének dallama Anna Magdalena Bach 1725-ös kottafüzetéből ismert, ezért évszázadokig J. S. Bach művének tartották. Hans-Joachim Schulze zenetudományi forráskutatásai igazolták, hogy a G-dúr menüett valódi szerzője a drezdai orgonista, Christian Petzold.',
      '2. A BWV 565 szerzőségi vitája: A világhírű d-moll toccata és fúga (BWV 565) legkorábbi fennmaradt kézirata Bach halála után keletkezett, és több stilisztikai sajátossága eltér Bach hiteles orgonaműveitől. Peter Williams 1981 óta tartó zenetudományi vitában vetette fel, hogy a mű más szerzőtől vagy egy korai hegedű-átiratból eredhet.',
      '3. A doo-wop I - vi - IV - V fordulat és Bach valódi öröksége: Az 1950-es évek popzenéjének jellegzetes I - vi - IV - V (pl. Stand By Me) akkordköre az általános nyugati diatonikus kadencia- és Tin Pan Alley-hagyomány terméke, nem a Brandenburgi versenyek közvetlen találmánya. Bach valódi harmóniai öröksége a funkcionális basso continuo gondolkodás, a kvintkör-szekvencia és az önálló, dallamként vezetett basszusszólam.',
    ],
  },
  {
    id: 'lineage-notation-polyphony',
    kicker: '7. Kottaírás és polifónia',
    title:
      'Az ékírástól a katedrálisig: a kottaírás, a skála és a polifónia születése',
    eraSpan: 'Kr. e. 1400 - 1750',
    thesis:
      'Háromezer-egyszázötven év zenetörténeti íve megmutatja, hogyan nőtt ki a babilóniai agyagtáblák diatonikus hangolási rendszeréből és az antik görög betűkottából a középkori monofónia, a Notre-Dame katedrális négyszólamú organuma, az Ars nova izoritmikus miseciklusa, a reneszánsz átható imitáció és végül Johann Sebastian Bach barokk fúgaépítészete.',
    laymanGuide:
      'Hogyan lett a kőbe és agyagba vésett ókori dallamokból több szólamú, katedrálisnyi kórus- és orgonazene? Utazz végig 3150 éven, és hallgasd meg a saját füleddel, hogyan tanulta meg az emberiség leírni a hangokat, majd egyre több önálló dallamot egyszerre összefonni!',
    steps: [
      {
        id: 'np-hurrian-h6',
        order: 1,
        yearOrPeriod: 'Kr. e. 1400 körül',
        title: 'Ugariti hurrita himnusz (h.6): a diatonikus hangolás hajnala',
        roleBadge: 'Ékírásos hangolás és kotta',
        scholarlyNote:
          'Az ugariti palotában talált h.6 agyagtábla babilóniai akkád húr- és hangköznevekkel rögzíti Nikkal istennő himnuszát. Jay Rahn (2022) igazolta, hogy a mezopotámiai lírahangolás belső szimmetriája és tiszta kvint-kvart ciklusa már Kr. e. 1400 körül valódi hétfokú diatonikus rendszert alkotott.',
        laymanNote:
          'Mielőtt a mai öt vonalas kotta megszületett volna, az ókori Közel-Keleten már pontosan tudták, hogyan kell hét tiszta hangra behangolni egy lírát, és agyagba vésték az emberiség legelső lejegyzett dalát.',
        composerId: 'hurrian-scribe',
        performerId: 'michael-levy',
        workId: 'hurrian-hymn-h6',
        conceptId: 'node-cuneiform-diatonic-tuning',
        citationId: 'rahn-2022',
        connectionToNext: {
          relationBadge: 'Húr-utasítás -> betű- és ritmuskotta',
          bridgeFact:
            'Másfél évezreddel később a görög-római antikvitás már nemcsak hangköz-utasításokat, hanem minden szótag fölé pontos magasság- és időtartam-betűjeleket írt, így a dallam ritmusa is megmaradt.',
        },
      },
      {
        id: 'np-seikilos-mesomedes',
        order: 2,
        yearOrPeriod: 'Kr. u. 1 - 2. század',
        title: 'Szeikilosz sírverse és Meszomédész: antik modális betűkotta',
        roleBadge: 'Antik görög-római dallamkincs',
        scholarlyNote:
          'Szeikilosz kis-ázsiai síroszlopa a legrégebbi teljes, hiánytalanul fennmaradt dallam az antikvitásból, míg Hadrianus császár udvari költője, Meszomédész himnuszai középkori elméleti kódexeken át maradtak fenn (Aleksey Nikolsky, 2016; Jorge Bergua Cavero, 2013). A betűkotta fölé írt ritmusjelek pontosan rögzítik a verslábak és dallamlépések kapcsolatát.',
        laymanNote:
          'Szeikilosz kőoszlopán a görög betűk fölött apró jelek mutatják meg, meddig tarts ki egy hangot: ennek köszönhetően ma is pontosan úgy énekelheted el ezt az életigenlő dalt, ahogyan kétezer éve a Római Birodalomban szólt!',
        composerId: 'mesomedes',
        performerId: 'seikilo-ensemble',
        workId: 'greco-roman-seikilos-mesomedes',
        conceptId: 'node-ancient-modal-notation',
        citationId: 'nikolsky-2016',
        connectionToNext: {
          relationBadge: 'Antik modalitás -> középkori neuma és monofónia',
          bridgeFact:
            'A középkori kolostorok az ókori modális hangsorokat egyházi hangnemekké (móduszokká) rendezték, a neuma-írás és Guido vonalrendszere pedig lehetővé tette a szárnyaló liturgikus monofónia rögzítését.',
        },
      },
      {
        id: 'np-hildegard',
        order: 3,
        yearOrPeriod: '1150 körül',
        title: 'Bingeni Szent Hildegárd: O ignis Spiritus Paracliti',
        roleBadge: 'Látnoki középkori monofónia',
        scholarlyNote:
          'Hildegárd a hagyományos gregorián szűkebb hangterjedelmét messze túlszárnyalva több mint két oktávon ívelő, kvint- és oktávugrásokkal dinamizált egyszólamú szekvenciát alkotott (Nathaniel M. Campbell, 2013), amelyben a modális centrumhoz való visszatérés hatalmas belső drámát hordoz.',
        laymanNote:
          'Hallgasd meg, milyen elképesztő erőt tud adni egyetlen dallamszólam is: Hildegárd éneke hatalmas ívekben szárnyal felfelé, mint a lángnyelv, amelyről a szövege szól.',
        composerId: 'hildegard',
        performerId: 'harpa-dei',
        workId: 'hildegard-o-ignis',
        conceptId: 'node-hildegard-visionary-monophony',
        citationId: 'campbell-2013',
        connectionToNext: {
          relationBadge: 'Egyszólamúság -> négyszólamú katedrális-polifónia',
          bridgeFact:
            'Alig néhány évtizeddel Hildegárd után a párizsi Notre-Dame énekesei a gregorián dallamot hatalmas, elnyújtott basszuspillérekké lassították, és föléje három fürge, ritmikus móduszban mozgó új szólamot építettek.',
        },
      },
      {
        id: 'np-perotin',
        order: 4,
        yearOrPeriod: '1198 körül',
        title: 'Pérotin: Viderunt omnes (négyszólamú Notre-Dame organum)',
        roleBadge: 'A többszólamúság áttörése',
        scholarlyNote:
          'Pérotin négyszólamú Viderunt omnes organuma a nyugati polifónia első monumentális mérföldköve: a kitartott gregorián tenor felett a duplum, a triplum és a quadruplum hat ritmikus módusz szabályos hármas lüktetésében fonódik össze, tökéletesen kihasználva a frissen épülő Notre-Dame szentélyének akusztikáját (David Poirier-Quinot, 2025; Valérie Nunes-Le Page és Frédéric Billiet, 2022).',
        laymanNote:
          'Itt történik meg a nagy csoda: egyetlen dallam helyett egyszerre négy szólam szólal meg a párizsi Notre-Dame boltívei alatt, a mély hang szinte orgonaként tartja az alapot, a felső három pedig örömteli táncot jár felette!',
        composerId: 'perotin',
        performerId: 'david-munrow',
        workId: 'perotin-viderunt-omnes',
        conceptId: 'node-notre-dame-organum',
        citationId: 'poirier-quinot-2025',
        connectionToNext: {
          relationBadge: 'Organum -> Ars nova izoritmikus miseciklus',
          bridgeFact:
            'A 14. században az Ars nova menzurális kottaírása már a kettes és hármas ritmusosztást is pontosan jelölte, így Guillaume de Machaut bonyolult izoritmikus építkezéssel először fogta egyetlen egységes ciklusba a teljes miseordináriumot.',
        },
      },
      {
        id: 'np-machaut',
        order: 5,
        yearOrPeriod: '1360 körül',
        title: 'Guillaume de Machaut: Messe de Nostre Dame',
        roleBadge: 'Ars nova és izoritmika',
        scholarlyNote:
          'Machaut négy szólamban komponálta meg a teljes miseordináriumot (Kyrie, Gloria, Credo, Sanctus, Agnus Dei, Ite missa est), izoritmikus talea- és color-szerkezettel, hocket-szólamjátékkal és dupla vezetőhangos zárlatokkal teremtve egységes nagyformát (Christina Linklater, 2000).',
        laymanNote:
          'Machaut olyan mérnöki pontossággal rakta össze a Boldogasszony miséjét, mint egy gótikus székesegyház kőcsipkéjét: a ritmus és a dallam külön fogaskerekekként forog egymásban.',
        composerId: 'machaut',
        performerId: 'dominique-vellard',
        workId: 'machaut-messe-nostre-dame',
        conceptId: 'node-ars-nova-isorhythm',
        citationId: 'linklater-2000',
        connectionToNext: {
          relationBadge: 'Rétegzett Ars nova -> egyenrangú reneszánsz imitáció',
          bridgeFact:
            'A 15 - 16. századi reneszánszban a szólamok közötti hierarchia kiegyenlítődött: Josquin des Prez és Palestrina az átható imitációval minden énekszólamnak egyenlő szerepet és kristálytiszta szövegérthetőséget adott.',
        },
      },
      {
        id: 'np-josquin-palestrina',
        order: 6,
        yearOrPeriod: '1485 - 1562',
        title: 'Josquin des Prez (Ave Maria) és Palestrina (Missa Papae Marcelli)',
        roleBadge: 'Reneszánsz imitatív polifónia',
        scholarlyNote:
          'Josquin Ave Maria ... virgo serena motettájában a négy egyenrangú szólam átható imitációban adja tovább a témát és kifinomult musica ficta zárlatokkal tagolja a formát (Roger Wibberley, 1996), míg Palestrina Missa Papae Marcelli miséje a hatszólamú ellenpont és a trienti szövegérthetőség örök etalonjává vált (Abigail Pahl, 2025).',
        laymanNote:
          'A reneszánsz kórusokban minden énekszólam egyenlő beszélgetőtárs lett: hallgasd meg, hogyan adogatják egymásnak a dallamot Josquin és Palestrina műveiben, mintha egy hibátlanul hangolt beszélgetést követnél!',
        composerId: 'palestrina',
        performerId: 'tallis-scholars',
        workId: 'palestrina-missa-papae-marcelli',
        conceptId: 'node-renaissance-imitative-polyphony',
        citationId: 'pahl-2025',
        connectionToNext: {
          relationBadge: 'Reneszánsz imitáció -> barokk tonális fúga',
          bridgeFact:
            'A reneszánsz imitatív motetta és Palestrina szigorú ellenpont-iskolája (stilus antiquus) közvetlenül alapozta meg Johann Sebastian Bach tonális fúgaépítészetét és fordítható kontrapunktját.',
        },
      },
      {
        id: 'np-bach-bwv582',
        order: 7,
        yearOrPeriod: '1706 - 1750',
        title: 'J. S. Bach: c-moll passacaglia és fúga, BWV 582',
        roleBadge: 'Barokk fúga-betetőzés',
        scholarlyNote:
          'Bach orgona-kettősfúgájában a három évezredes diatonikus hangrendszer, a katedrális-akusztika és a reneszánsz imitációs ellenpont a funkcionális dúr-moll tonalitás és a háromszoros fordítható kontrapunkt csúcsán forr egybe (Peter Williams, 2003; George B. Stauffer, 2024).',
        laymanNote:
          'És megérkeztünk a csúcsra: Bach weimari orgonafúgájában minden összeáll, amit az emberiség háromezer év alatt a skáláról, a kottáról és a többszólamú párbeszédről megtanult!',
        composerId: 'bach',
        performerId: 'reitze-smits',
        workId: 'bach-bwv582',
        conceptId: 'node-fugue-architecture',
        citationId: 'williams-2003',
      },
    ],
  },
  {
    id: 'lineage-organ-cosmos',
    kicker: '8. Orgona és térakusztika',
    title:
      'A víziorgonától a csillagokig: az orgona és a katedrális-akusztika 2200 éve',
    eraSpan: 'Kr. u. 228 - 2014',
    thesis:
      'Az alexandriai és aquincumi római víziorgonától (hydraulis) a párizsi Notre-Dame 12. századi boltozatain, Johann Sebastian Bach weimari templomi orgonáján és Richard Strauss filozófiai felhangsor-fanfárján át Hans Zimmer 2014-es Interstellar-orgonájáig egyetlen folyamatos akusztikai és szimbolikus hagyomány köti össze a sípok erejét a kozmikus tágassággal.',
    laymanGuide:
      'Tudtad, hogy a világ egyik legrégebbi fennmaradt orgonája itt Budapesten, Óbudán (Aquincumban) került elő, és ugyanebből a hatalmas levegőoszlopból született meg kétezer évvel később az Interstellar űrzenéje is? Kövesd végig a sípok és hatalmas terek történetét!',
    steps: [
      {
        id: 'ocos-aquincum-hydraulis',
        order: 1,
        yearOrPeriod: 'Kr. u. 130 - 228',
        title: 'Római császárkor és az aquincumi víziorgona (hydraulis)',
        roleBadge: 'Antik orgona és magyar régészeti kincs',
        scholarlyNote:
          'A görög-római császárkor (Meszomédész és Szeikilosz kora) hangzásvilágának csúcstechnológiája Ktészibiosz víziorgonája (hydraulis) volt: ennek a világon egyedülálló, Kr. u. 228-ra datált feliratos bronzmaradványát 1931-ben Budapesten, az aquincumi tűzoltók székházában tárták fel, közvetlen hidat verve a római zeneelmélet és a magyar kultúrtörténet között (Jorge Bergua Cavero, 2013).',
        laymanNote:
          'Már a Római Birodalomban is szóltak igazi sípos orgonák, amelyeket víznyomás látott el levegővel: a világ leghíresebb épen maradt darabja épp Budapesten, az óbudai Aquincum Múzeumban látható!',
        composerId: 'mesomedes',
        performerId: 'farya-faraji',
        workId: 'greco-roman-seikilos-mesomedes',
        conceptId: 'node-roman-hydraulis-acoustics',
        citationId: 'bergua-cavero-2013',
        connectionToNext: {
          relationBadge: 'Antik térhangzás -> gótikus katedrális-akusztika',
          bridgeFact:
            'A középkorban a sípos orgona és a többszólamú ének az égbe törő gótikus katedrálisok hatalmas, több másodperces utózengésű kőtereibe költözött.',
        },
      },
      {
        id: 'ocos-notre-dame',
        order: 2,
        yearOrPeriod: '1198 körül',
        title: 'Pérotin és a Notre-Dame de Paris szentélyének akusztikája',
        roleBadge: 'Gótikus katedrális-rezonancia',
        scholarlyNote:
          'Az ANR PHEND (Past Has Ears at Notre-Dame) 2022 - 2025-ös archeoakusztikai szimulációi igazolták, hogy Pérotin Viderunt omnes című művének elnyújtott tenor-orgonapontjai és tiszta kvint-oktáv pillérei pontosan a 12. századi Notre-Dame kőboltozatainak hosszú utózengésére komponált térzenei megoldások (David Poirier-Quinot, 2025; Valérie Nunes-Le Page és Frédéric Billiet, 2022).',
        laymanNote:
          'Amikor Pérotin zenéjét hallgatod, gondolj arra, hogy maga a párizsi székesegyház kőépülete volt a láthatatlan „ötödik hangszer”, amely összeolvasztotta a hangokat!',
        composerId: 'perotin',
        performerId: 'notre-dame-score-ensemble',
        workId: 'perotin-viderunt-omnes',
        conceptId: 'node-notre-dame-organum',
        citationId: 'poirier-quinot-2025',
        connectionToNext: {
          relationBadge: 'Katedrális-tenor -> 32 lábas barokk orgona',
          bridgeFact:
            'Ötszáz évvel később a középkori templomi tenor-pillérek és a mechanikus sípos orgona technológiája Johann Sebastian Bach weimari és lipcsei orgona-architektúrájában érte el tetőpontját.',
        },
      },
      {
        id: 'ocos-bach-bwv582',
        order: 3,
        yearOrPeriod: '1706 - 1712',
        title: 'J. S. Bach: c-moll passacaglia és fúga, BWV 582',
        roleBadge: 'Barokk orgonaregisztráció csúcsa',
        scholarlyNote:
          'Bach weimari templomi orgonáján a 16 és 32 lábas pedálregiszterek fizikai rezgése, a felhangsoros mixtúrák és a fokozatos regiszterépítés az egész templomteret élő akusztikai szervezetté alakítja (George B. Stauffer, 2024; Peter Williams, 2003).',
        laymanNote:
          'Bach orgonaművében a legmélyebb pedálsípok szó szerint megrezgetik a templom padlóját, miközben a felső regiszterek ragyogó felhangokkal töltik meg a teret.',
        composerId: 'bach',
        performerId: 'david-goode',
        workId: 'bach-bwv582',
        conceptId: 'node-historic-organ-registration',
        citationId: 'stauffer-2024',
        connectionToNext: {
          relationBadge: 'Templomi síp -> kozmikus szimfonikus orgonapont',
          bridgeFact:
            'A 19. század végén Richard Strauss a mély templomi orgonát nagyzenekari trombitákkal és üstdobokkal egyesítette, hogy magát a kozmoszt és a napfelkeltét állítsa színpadra.',
        },
      },
      {
        id: 'ocos-strauss-zarathustra',
        order: 4,
        yearOrPeriod: '1896',
        title: 'Richard Strauss: Imígyen szóla Zarathustra, op. 30',
        roleBadge: 'Természeti felhangsor és nagyorgona',
        scholarlyNote:
          'A nyitó Sonnenaufgang (Napkelte) a 32 lábas mély C orgonasíp, a nagybőgők és a kontrafagott kozmikus alapjáról indítja a tiszta természeti felhangsor (C - G - C) trombitafanfárját, amelyet teljes nagyorgonás C-dúr apoteózis koronáz meg (Bianca Teodora Băilă, 2024).',
        laymanNote:
          'A világ leghíresebb űrfilmes napkelte-zenéje valójában egyetlen mély orgonasíp és a természet alaphangjainak hatalmas felrobbanása!',
        composerId: 'richard-strauss',
        performerId: 'andres-orozco-estrada',
        workId: 'strauss-zarathustra',
        conceptId: 'node-tone-poem-bitonality-zarathustra',
        citationId: 'baila-2024',
        connectionToNext: {
          relationBadge: 'Zarathustra űrfanfár -> 21. századi csillagközi orgona',
          bridgeFact:
            'Több mint egy évszázaddal Strauss után Hans Zimmer a londoni Temple Church 1926-os Harrison & Harrison nagyorgonáját tette a 21. századi űrfantázia emberi és kozmikus szívévé.',
        },
      },
      {
        id: 'ocos-zimmer-interstellar',
        order: 5,
        yearOrPeriod: '2014',
        title: 'Hans Zimmer: Interstellar (Csillagok között) szvit',
        roleBadge: '21. századi katedrális-űrzene',
        scholarlyNote:
          'Hans Zimmer az Interstellar partitúrájában Roger Sayer orgonaművésszel a templomi nagyorgona fújtatóit, 32 lábas pedáljait és minimalista arpeggio-rétegeit ötvözte a modern hollywoodi kadenciákkal (Frank Lehman, 2013), lezárva az aquincumi víziorgonától a csillagokig ívelő 2200 éves kört.',
        laymanNote:
          'Amikor az Interstellar orgonája a csúcsponton felzúg, ugyanannak a hatalmas emberi találmánynak a legújabb fejezetét hallod, amely kétezer éve a római víziorgonával indult el!',
        composerId: 'hans-zimmer',
        performerId: 'richard-mcveigh',
        workId: 'zimmer-interstellar',
        conceptId: 'node-film-organ-minimalism-zimmer',
        citationId: 'lehman-2013',
      },
    ],
  },
  {
    id: 'lineage-chromatic-frontiers',
    kicker: '9. Kromatika és vágy',
    title: 'A kromatika, a vágy és a tonalitás határainak kitágítása',
    eraSpan: '1607 - 1936',
    thesis:
      'Claudio Monteverdi 1607-es seconda pratica forradalmától Mozart suttogó enharmonikus fordulatán, Liszt h-moll szonátájának tonalitást feszítő sejtjein és Wagner Trisztán-akkordján át Richard Strauss bitonális kérdőjeléig és a 20. századi oktatonikus-tengelytonális rendszerekig (Prokofjev, Bartók) a félhangos feszültség vált az emberi szenvedély és keresés legfőbb zenei nyelvére.',
    laymanGuide:
      'Mi okozza azt a különleges, libabőrös, sóvárgó feszültséget egy operában vagy szimfóniában? Kövesd végig háromszázharminc éven át, hogyan merészkedtek a zeneszerzők Monteverditől Wagnerig és Bartókig egyre bátrabb, váratlan félhangos akkordok közé!',
    steps: [
      {
        id: 'cf-monteverdi-orfeo',
        order: 1,
        yearOrPeriod: '1607',
        title: "Claudio Monteverdi: L'Orfeo (a seconda pratica áttörése)",
        roleBadge: 'A drámai disszonancia felszabadítása',
        scholarlyNote:
          'Monteverdi 1607-es mantovai operájában a szöveg érzelmi drámája („Tu se\' morta”) először írta felül a régi ellenpont (prima pratica) disszonancia-tilalmait: merész kromatikus sóhajokkal és váratlan harmóniai váltásokkal tette közvetlenül hallhatóvá a fájdalmat és a vágyat (Kristen Duerhammer, 2011; Roger Wibberley, 1996).',
        laymanNote:
          'Monteverdi volt az első, aki bátran kimondta: ha a történetben valaki szíve megszakad, a zenének is fájnia kell! Merész, váratlan akkordjaival megnyitotta az utat a későbbi operák érzelmi mélysége előtt.',
        composerId: 'monteverdi',
        performerId: 'rinaldo-alessandrini',
        workId: 'monteverdi-orfeo',
        conceptId: 'node-seconda-pratica-early-opera',
        citationId: 'duerhammer-2011',
        connectionToNext: {
          relationBadge: 'Kora barokk sóhaj -> klasszikus enharmonikus csoda',
          bridgeFact:
            'Közel kétszáz évvel később Mozart a legletisztultabb bécsi klasszikus keretbe csempészett olyan megrendítő félhangos csúszást, amely előrevetítette a 19. századi romantika kromatikáját.',
        },
      },
      {
        id: 'cf-mozart-ave-verum',
        order: 2,
        yearOrPeriod: '1791',
        title: 'W. A. Mozart: Ave verum corpus, K. 618',
        roleBadge: 'Klasszikus kromatikus átlényegülés',
        scholarlyNote:
          'Mozart mindössze 46 ütemes utolsó évi motettájában a „cuius latus perforatum” szavaknál váratlan kromatikus-enharmonikus elmozdulással és szűkített szeptimfeszültséggel nyitja meg a D-dúr egyensúlyt a fájdalom felé (Alfred Einstein, 1945).',
        laymanNote:
          'Ebben a háromperces, suttogó gyöngyszemben pontosan a darab közepén egyetlen finom, sötétedő félhangos csavarral Mozart szó szerint a lelkedig hatol.',
        composerId: 'mozart',
        performerId: 'stephen-cleobury',
        workId: 'mozart-ave-verum',
        conceptId: 'node-chromaticism-enharmony-tritone',
        citationId: 'einstein-1945',
        connectionToNext: {
          relationBadge: 'Klasszikus színezés -> romantikus tonalitásfeszítés',
          bridgeFact:
            'A 19. század közepén Liszt Ferenc már nem csak díszítésként használta a kromatikát: a teljes nagyforma alapépítőkövévé tette a nyitó szűkített skálát és a témák átváltozását.',
        },
      },
      {
        id: 'cf-liszt-sonata',
        order: 3,
        yearOrPeriod: '1852 - 1853',
        title: 'Liszt Ferenc: h-moll zongoraszonáta, S. 178',
        roleBadge: 'Weimari kromatika és tématranszformáció',
        scholarlyNote:
          'Liszt h-moll szonátájának nyitó ereszkedő frig-cigány skálája és feloldatlan szűkített feszültségei szétfeszítik a klasszikus kadenciális biztonságot, közvetlen ihletforrást adva veje és barátja, Richard Wagner Trisztán-partitúrájához (Hamburger Klára, 1986; Alan Walker, 1989).',
        laymanNote:
          'Liszt weimari szonátája már az első másodpercekben sötét, titokzatos, lebegő hangokkal indít, amelyekből fél órán át szinte varázslatos módon nő ki a teljes dráma.',
        composerId: 'liszt',
        performerId: 'vladimir-horowitz',
        workId: 'liszt-sonata-bminor',
        conceptId: 'node-double-function-sonata',
        citationId: 'hamburger-1986',
        connectionToNext: {
          relationBadge: 'Weimari kromatika -> Trisztán-akkord',
          bridgeFact:
            'Néhány évvel Liszt szonátája után Richard Wagner egyetlen, órákon át feloldatlanul hagyott négyhangos akkorddal a nyugati harmóniatörténet legnagyobb fordulópontját idézte elő.',
        },
      },
      {
        id: 'cf-wagner-tristan',
        order: 4,
        yearOrPeriod: '1857 - 1859',
        title: 'Richard Wagner: Trisztán és Izolda (Előjáték és Szerelmi halál)',
        roleBadge: 'A Trisztán-akkord és végtelen vágy',
        scholarlyNote:
          'A nyitó Trisztán-akkord (f - h - disz - gisz) és annak folyamatos, dominánsra csúszó, tonikai oldást kerülő szekvenciái a nyugati tonalitás végső kitágítását jelentik, megnyitva a 20. századi harmóniavilág kapuját (John Rothgeb, 1995).',
        laymanNote:
          'Wagner leghíresebb akkordja olyan, mint egy beteljesületlen szerelmi sóhaj, amely újabb és újabb kérdésekbe csúszik át, míg a legvégén megérkezik a megbékélés.',
        composerId: 'wagner',
        performerId: 'daniel-barenboim',
        workId: 'wagner-tristan',
        conceptId: 'node-tristan-chord-chromaticism',
        citationId: 'rothgeb-1995',
        connectionToNext: {
          relationBadge: 'Kromatikus vágy -> bitonális és oktatonikus 20. század',
          bridgeFact:
            'Wagner örökségét Richard Strauss két hangnem (C-dúr és H-dúr) feloldatlan egymás mellé állításáig vitte a Zarathustrában, majd Prokofjev és Bartók új szimmetrikus hangrendszerekkel lépett túl a 19. századi tonalitáson.',
        },
      },
      {
        id: 'cf-strauss-zarathustra',
        order: 5,
        yearOrPeriod: '1896',
        title: 'Richard Strauss: Imígyen szóla Zarathustra (C/H bitonalitás)',
        roleBadge: 'Két hangnem filozófiai ütközése',
        scholarlyNote:
          'A Zarathustra záró Éjszakai vándor dala tételében Strauss a magas vonósok átszellemült H-dúr harmóniáját a mélybőgők három sötét C pizzicatójával ütközteti, feloldatlan bitonális kérdőjellel zárva le a késő romantika korszakát (Bianca Teodora Băilă, 2024).',
        laymanNote:
          'A darab végén két teljesen különböző hangnem, a magas H-dúr és a mély C-hang marad egymással szemben anélkül, hogy kibékülnének: ez a zenei kérdőjel nyitja meg a 20. század kapuját.',
        composerId: 'richard-strauss',
        performerId: 'bychkov',
        workId: 'strauss-zarathustra',
        conceptId: 'node-tone-poem-bitonality-zarathustra',
        citationId: 'baila-2024',
        connectionToNext: {
          relationBadge: 'Késő romantikus határ -> modern szimmetrikus skálák',
          bridgeFact:
            'Az 1930-as évek közepén Prokofjev az oktatonikus-kromatikus elmozdulásokkal, Bartók Béla pedig a poláris tritonusz-tengelyrendszerrel adott új, kristálytiszta törvényszerűséget a kromatikának.',
        },
      },
      {
        id: 'cf-prokofiev-bartok',
        order: 6,
        yearOrPeriod: '1935 - 1936',
        title:
          'Prokofjev (Rómeó és Júlia) és Bartók Béla (Sz. 106): modern kromatika és tengelytonalitás',
        roleBadge: '20. századi kromatikus szintézis',
        scholarlyNote:
          'Prokofjev 1935-ös balettjében az oktatonikus és félhangos elhajlások feszítik meg a klasszikus e-moll keretet (Inessa Bazayev, 2018), míg Bartók 1936-os Sz. 106-os nyitófúgájában az A és Esz közötti tritonusz-tengely szimmetrikus, logikus építészetté nemesíti a teljes tizenkétfokú kromatikát (Lendvai Ernő, 1955; Kroó György, 1980).',
        laymanNote:
          'Prokofjev Lovagok táncában és Bartók cselesztás mesterművében a merész félhangok már nem elbizonytalanítanak, hanem borotvaéles, felejthetetlen modern karaktert és drámát adnak a zenének!',
        composerId: 'bartok',
        performerId: 'fritz-reiner',
        workId: 'bartok-sz106',
        conceptId: 'node-axis-system-chromatic-diatonic',
        citationId: 'lendvai-1955',
      },
    ],
  },
  {
    id: 'lineage-court-dance-ostinato',
    kicker: '10. Tánc, udvar és osztinátó',
    title: 'Udvari táncoktól a modern osztinátóig és balettig',
    eraSpan: '1280 - 1936',
    thesis:
      'A középkori kasztíliai udvar táncrefrénjeitől (Cantigas de Santa Maria) és Bakfark Bálint reneszánsz királyi lantművészetétől Vivaldi barokk pásztortáncán, Ravel hipnotikus Boléro-osztinátóján és a 20. századi forradalmi balettzenén (Sztravinszkij, Prokofjev) át Kodály Zoltán Galántai táncaiig a test mozgása és a visszatérő ritmusminta (ostinato) formálta a nyugati műzene legélettelibb oldalát.',
    laymanGuide:
      'A komolyzene gyökerei mélyen a táncban rejlenek! Hallgasd meg, hogyan él tovább ugyanaz az ellenállhatatlan, lábdobogtató lüktetés a 13. századi spanyol királyi udvartól a magyar reneszánsz lanton, Vivaldi tavaszi táncán és Ravel Boléróján át egészen Kodály tüzes verbunkosáig!',
    steps: [
      {
        id: 'cdo-alfonso-cantigas',
        order: 1,
        yearOrPeriod: '1280 körül',
        title: 'X. Alfonz: Cantigas de Santa Maria (CSM 100)',
        roleBadge: 'Középkori udvari körtánc és refrén',
        scholarlyNote:
          'A Cantigas menzurális kottázása és refrénes virelai-zajal szerkezete (estribillo - mudanza - vuelta) az élő középkori udvari és mediterrán táncritmikát, valamint a keretdobos ostinato-kíséretet őrizte meg az utókornak (Mercedes Brea López, 2004).',
        laymanNote:
          'Bár Mária-éneknek indult, már az első másodpercben hallod benne a spanyol királyi udvar vidám, hármas lüktetésű táncát és a középkori dobok lüktetését!',
        composerId: 'alfonso-x',
        performerId: 'apollos-fire',
        workId: 'alfonso-cantigas',
        conceptId: 'node-medieval-secular-cantigas',
        citationId: 'brea-lopez-2004',
        connectionToNext: {
          relationBadge: 'Udvari dallamkincs -> reneszánsz királyi lantművészet',
          bridgeFact:
            'A reneszánsz királyi udvarokban a pengetős lant vált a legnemesebb szólóhangszerré, amelyen Bakfark Bálint a táncos-díszítő udvari virtuozitást szigorú négyszólamú polifóniával egyesítette.',
        },
      },
      {
        id: 'cdo-bakfark',
        order: 2,
        yearOrPeriod: '1565',
        title: 'Bakfark Bálint: IX. Lantfantázia (Krakkói lantkönyv)',
        roleBadge: 'Magyar reneszánsz udvari lant',
        scholarlyNote:
          'Bakfark Bálint a budai és a krakkói királyi udvar ünnepelt lantistájaként a reneszánsz hangszeres fantázia műfaját a négyszólamú vokális motetta rangjára emelte, elegáns diminúciós futamokkal és feszes belső pulzussal (Ryszard J. Wieczorek, 2023).',
        laymanNote:
          'Képzeld el a 16. századi királyi paloták gyertyafényes termeit: Bakfark lantján egyszerre él a nemes, elmélyült reneszánsz párbeszéd és a fürge ujjú hangszeres elegancia.',
        composerId: 'bakfark',
        performerId: 'benko-daniel',
        workId: 'bakfark-fantasia',
        conceptId: 'node-renaissance-lute-polyphony',
        citationId: 'wieczorek-2023',
        connectionToNext: {
          relationBadge: 'Reneszánsz udvari hangszer -> barokk koncert-tánc',
          bridgeFact:
            'A barokk korban az udvari és népi táncformák (siciliano, pasztorál, gigue) beépültek a versenyművekbe: Vivaldi a Tavasz fináléjában egyenesen egy 12/8-os, dudabasszusos pásztortáncot állított a koncertpódiumra.',
        },
      },
      {
        id: 'cdo-vivaldi',
        order: 3,
        yearOrPeriod: '1725',
        title: 'Antonio Vivaldi: A négy évszak (Tavasz: 12/8-os pásztortánc)',
        roleBadge: 'Barokk programtánc és dudabasszus',
        scholarlyNote:
          'A Tavasz III. tételében (Danza pastorale) Vivaldi az összetett négyes (12/8) metrumot és a mély vonósok kitartott dudabasszus-ostinatóját állítja éles kontrasztba a nyári és téli viharok kettes osztású, szikrázó motorikájával (Michael Talbot, 2000; Open Music Theory, 2014).',
        laymanNote:
          'A Tavasz utolsó tételében a mély vonósok úgy zúgnak, mint egy régi duda, a szólóhegedű pedig vidám, hintázó falusi táncba hívja a nimfákat és pásztorokat!',
        composerId: 'vivaldi',
        performerId: 'janine-jansen',
        workId: 'vivaldi-four-seasons',
        conceptId: 'node-baroque-ritornello-program-music',
        citationId: 'talbot-2000',
        connectionToNext: {
          relationBadge: 'Barokk tánc-ostinato -> 20. századi hipnotikus balett',
          bridgeFact:
            'Kétszáz évvel később Maurice Ravel a spanyol táncritmust és az ostinato elvét a végletekig fokozta: Ida Rubinstein balettjében egyetlen kétütemes pergődob-mintára épített fel egy negyedórás zenekari csodát.',
        },
      },
      {
        id: 'cdo-ravel-bolero',
        order: 4,
        yearOrPeriod: '1928',
        title: 'Maurice Ravel: Boléro (169-szer ismételt tánc-ostinato)',
        roleBadge: 'Spanyol tánc-ostinato és crescendo',
        scholarlyNote:
          'Ravel 1928-as balettzenéje 169 változatlan 3/4-es pergődob-ostinato fölé rétegezi két spanyol-arabeszk dallamának tizennyolc fokozódó hangszerelési körét, a tiszta ritmus- és hangszín-dramaturgia egyik legmerészebb 20. századi példáját megteremtve (Gurminder Kaur Bhogal, 2020).',
        laymanNote:
          'Egyetlen spanyol táncritmus a kisdobon, negyedórán át megállás nélkül: Ravel zseniálisan bebizonyítja, hogy egyetlen hipnotikus táncminta is képes felrobbantani a koncerttermet.',
        composerId: 'ravel',
        performerId: 'altinoglu',
        workId: 'ravel-bolero',
        conceptId: 'node-bolero-ostinato-crescendo',
        citationId: 'bhogal-2020',
        connectionToNext: {
          relationBadge: 'Hipnotikus balett -> forradalmi színpadi ritmus',
          bridgeFact:
            'A 20. századi balettszínpad másik két óriása, Sztravinszkij és Prokofjev az aszimmetrikus rituális dobütésekkel és a nehézkes lovagi léptekkel a táncot sorszerű drámává tette.',
        },
      },
      {
        id: 'cdo-stravinsky-prokofiev',
        order: 5,
        yearOrPeriod: '1913 - 1935',
        title:
          'Sztravinszkij (Tavaszi áldozat) és Prokofjev (Rómeó és Júlia: Lovagok tánca)',
        roleBadge: 'Modern balett-ritmika',
        scholarlyNote:
          'Sztravinszkij 1913-as Tavaszi áldozatának aszimmetrikus ütemváltásai és rituális akkord-ostinatói (Richard Taruskin, 1996) közvetlenül előkészítették a talajt a modern szimfonikus balett számára, amelyben Prokofjev 1935-ös Lovagok tánca az arisztokrata bál ünnepélyes, mégis fenyegető hatalmi gépezetévé formálta a táncot (Inessa Bazayev, 2018).',
        laymanNote:
          'Itt a tánc már nem könnyed szórakozás, hanem elemi erejű színház: Sztravinszkij ősi tavaszi rítusa és Prokofjev súlyos páncélos lovagjai örökre átírták, mire képes a balettzene.',
        composerId: 'prokofiev',
        performerId: 'valery-gergiev',
        workId: 'prokofiev-romeo-juliet',
        conceptId: 'node-prokofiev-ballet-leitmotif',
        citationId: 'bazayev-2018',
        connectionToNext: {
          relationBadge: 'Szimfonikus balett -> magyar verbunkos-apoteózis',
          bridgeFact:
            'Ugyanebben az évtizedben Kodály Zoltán a magyar történelmi tánc- és verbunkos-hagyományból (lassú - friss dramaturgiából) alkotott világszerte ünnepelt szimfonikus rapszódiát.',
        },
      },
      {
        id: 'cdo-kodaly-galanta',
        order: 6,
        yearOrPeriod: '1933',
        title: 'Kodály Zoltán: Galántai táncok',
        roleBadge: 'Magyar verbunkos és tánc-rondó',
        scholarlyNote:
          'Kodály 1933-ban egy 1800 körüli bécsi verbunkos-füzet és saját gyermekkori emlékei alapján épített nagyszabású, lassú-gyors fokozású rondóformát, amely a középkori-reneszánsz európai udvari táncoktól a 20. századi magyar nemzeti szimfonizmusig ívelő tánc-hagyomány méltó betetőzése (Eősze László, 1977).',
        laymanNote:
          'A sorozat végén hazatérünk Magyarországra: a Galántai táncok bús, szabad klarinétszólójából olyan tüzes, megállíthatatlan friss tánc robban ki, amelyre még a koncertteremben is nehéz mozdulatlanul ülni!',
        composerId: 'kodaly',
        performerId: 'ivan-fischer',
        workId: 'kodaly-galanta',
        conceptId: 'node-verbunkos-cimbalom-kodaly',
        citationId: 'eosze-1977',
      },
    ],
  },
  {
    id: 'lineage-macabre-goliard-revival',
    kicker: '11. Haláltánc és Vágánsköltészet',
    title:
      'Haláltánc és Vágánsköltészet: a középkori Danse Macabre, a Dies irae és a Carmina Burana újjászületése',
    eraSpan: '1230 - 1936',
    thesis:
      'Két hatalmas középkori szellemi hagyomány, a 13. századi vándordiákok sors- és életöröm-költészete (Codex Buranus) és a pestisjárványok korának kottázott haláltánca (Llibre Vermell: Ad mortem festinamus, valamint a Dies irae szekvencia) több évszázad múltán Liszt Ferenc démoni Totentanzában, Rahmanyinov orosz harang- és Dies irae-világában, végül Carl Orff 1936-os Carmina Buranájában született újjá elsöprő modern erővel.',
    laymanGuide:
      'Tudtad, hogy Carl Orff világhírű „O Fortuna” kórusa hétszáz éves vándordiák-versekre épül, Liszt Ferenc félelmetes Haláltánca pedig közvetlenül a középkori pestisjárványok táncából és gyászdallamából nőtt ki? Kövesd végig a középkori sötét humor, a haláltánc és a sorskerék hét évszázados újjászületését!',
    steps: [
      {
        id: 'mg-carmina-medieval',
        order: 1,
        yearOrPeriod: '1230 körül',
        title: 'Középkori Carmina Burana (Codex Buranus: vágánsdalok)',
        roleBadge: '13. századi goliard költészet',
        scholarlyNote:
          'A bajorországi Benediktbeuern kolostorából fennmaradt Codex Buranus 254 költeménye a 12 - 13. századi egyetemi vándordiákok (goliardok) sors-szatíráját (Fortuna kereke), tavaszi táncdalait (Tempus est iocundum) és kocsmai bordalait (Bache, bene venies) őrzi, amelyek dallamait a zenetudomány konkordáns kéziratok segítségével keltette újra életre (Tuomas M. S. Lehtonen, 1996; Mercedes Brea López, 2004).',
        laymanNote:
          'Mielőtt még Carl Orff világhírűvé tette volna, ezek a dalok már hétszáz éve is éltek! Hallgasd meg, milyen frissen, szellemesen és táncosan szóltak eredeti középkori hangszereken a vándordiákok bordalai és tavaszi énekei.',
        composerId: 'codex-buranus',
        performerId: 'ensemble-micrologus',
        workId: 'carmina-burana-medieval',
        conceptId: 'node-goliard-carmina-burana',
        citationId: 'lehtonen-1996',
        connectionToNext: {
          relationBadge: 'Sorskerék és mulandóság -> kottázott középkori haláltánc',
          bridgeFact:
            'A 14. századi nagy pestisjárvány (Fekete Halál) után a mulandóság gondolata a vágáns szatírából egyenesen a Danse Macabre, a mindenkit egyenlővé tevő haláltánc műfajába torkollott.',
        },
      },
      {
        id: 'mg-danse-macabre-medieval',
        order: 2,
        yearOrPeriod: '1399 körül',
        title: 'Középkori Danse Macabre: Ad mortem festinamus (Llibre Vermell)',
        roleBadge: 'A legkorábbi kottázott haláltánc',
        scholarlyNote:
          'A katalóniai Montserrat kolostorának 1399 körüli Vörös Könyvében (Llibre Vermell) fennmaradt Ad mortem festinamus („Siessünk a halál felé, hagyjuk el a bűnt”) a legkorábbi kottával fennmaradt európai haláltánc-ének: a komor memento mori szöveget meglepően élénk, közösségi zarándok-körtánc (ball rodó) ritmusával párosítja (George D. Greenia és Xosé Manuel Sánchez Sánchez, 2021; Erin Brooks, 2003).',
        laymanNote:
          'Képzeld el a csodálatos paradoxont: 1399-ben a montserrati zarándokok éppen a halálról és a mulandóságról énekelve jártak lendületes, élő körtáncot a kolostor udvarán!',
        composerId: 'llibre-vermell',
        performerId: 'jordi-savall',
        workId: 'danse-macabre-medieval',
        conceptId: 'node-danse-macabre-dies-irae',
        citationId: 'greenia-sanchez-2021',
        connectionToNext: {
          relationBadge: 'Középkori haláltánc + Dies irae -> romantikus démoni parafrázis',
          bridgeFact:
            'Négyszázötven évvel később a pisai „A Halál diadala” freskó és Hans Holbein metszetei nyomán Liszt Ferenc a középkori Dies irae gyászdallamot a 19. század legvadabb zongoraversenyévé kovácsolta.',
        },
      },
      {
        id: 'mg-liszt-totentanz',
        order: 3,
        yearOrPeriod: '1849 - 1859',
        title: 'Liszt Ferenc: Totentanz (Haláltánc - parafrázis a Dies irae-re), S. 126',
        roleBadge: 'Romantikus haláltánc-parafrázis',
        scholarlyNote:
          'Liszt weimari remekműve a 13. századi gregorián Dies irae szekvenciát ütőhangszeres zongora-klaszterekkel, csontzörgő staccato- és glissando-variációkkal, valamint egy megrázóan szép központi templomi fúga-kánonnal formálja át a középkori Danse Macabre modern szimfonikus diadalává (Erin Brooks, 2003; Alan Walker, 1989).',
        laymanNote:
          'Liszt keze alatt a középkori haláltánc szó szerint felrobbantja a zongorát: dobszerű akkordütések, fagyos glissandók, majd egy gyönyörű békés templomi fúga után tomboló ördögi finálé következik!',
        composerId: 'liszt',
        performerId: 'bertrand-chamayou',
        workId: 'liszt-totentanz',
        conceptId: 'node-danse-macabre-dies-irae',
        citationId: 'brooks-2003',
        connectionToNext: {
          relationBadge: 'Dies irae és harang-akusztika -> orosz késő romantika',
          bridgeFact:
            'A középkori Dies irae sorsmotívuma és a komor templomi harangzúgás Szergej Rahmanyinov egész életművének védjegyévé vált, már az 1892-es cisz-moll prelűd sorszerű mély háromhangos indításától kezdve.',
        },
      },
      {
        id: 'mg-rachmaninoff',
        order: 4,
        yearOrPeriod: '1892 - 1940',
        title: 'Szergej Rahmanyinov: cisz-moll prelűd és a Dies irae öröksége',
        roleBadge: 'Sorsharangok és modális tragikum',
        scholarlyNote:
          'Rahmanyinov zenei nyelvét mélyen áthatja a középkori Dies irae és az orosz ortodox harangzúgás retorikája (Blair Johnston, 2014): már a 19 évesen írt cisz-moll prelűd (op. 3 Nr. 2) három mély nyitóhangja és négy kottasorra írt sfffz visszatérése ugyanazt a végzetszerű, katedrálisnyi súlyt hordozza, amely később a Holtak szigetében és a Paganini-rapszódiában közvetlen Dies irae-idézetekben csúcsosodik ki.',
        laymanNote:
          'Rahmanyinov egész életében vonzódott a sötét, sorszerű középkori dallamokhoz és a mély harangokhoz: hallgasd meg a cisz-moll prelűd nyitó három kongását közvetlenül Liszt Haláltánca után, és azonnal érzed a rokonságot!',
        composerId: 'rachmaninoff',
        performerId: 'rachmaninoff-pianist',
        workId: 'rachmaninoff-op3-2',
        conceptId: 'node-russian-bell-prelude-rachmaninoff',
        citationId: 'johnston-2014',
        connectionToNext: {
          relationBadge: 'Középkori gyökerek -> 20. századi szcenikus újjászületés',
          bridgeFact:
            '1934-ben Carl Orff kezébe került a 13. századi Codex Buranus nyomtatott kiadása: a középkori vágánsversekből és Fortuna forgó kerekéből 1936-ra a 20. század legismertebb kórus-kantátája született meg.',
        },
      },
      {
        id: 'mg-orff-carmina-burana',
        order: 5,
        yearOrPeriod: '1936 - 1937',
        title: 'Carl Orff: Carmina Burana (O Fortuna és a 20. századi újjászületés)',
        roleBadge: 'A Codex Buranus modern apoteózisa',
        scholarlyNote:
          'Orff szándékosan eltekintett a 13. századi eredeti dallamok rekonstrukciójától, és a Codex Buranus 24 kiválasztott versét (a nyitó-záró „O Fortuna” kerettől a tavaszi „Primo vere” és az „In taberna” férfikari szatíráig) elemi ritmikai ostinatókkal, statikus modális blokkokkal és két zongorás-ütőhangszeres robbanóerővel varázsolta 20. századi totális színházzá (Alexandra Kertz-Welzel, 2023; Tuomas M. S. Lehtonen, 1996).',
        laymanNote:
          'Így ér körbe hét évszázad: a 13. századi vándordiákok Fortuna kerekéről írt versei Carl Orff elsöprő erejű „O Fortuna” kórusában ma is az egész világ koncerttermeit megrengetik!',
        composerId: 'carl-orff',
        performerId: 'cristian-macelaru',
        workId: 'orff-carmina-burana',
        conceptId: 'node-orff-elemental-ostinato',
        citationId: 'kertz-welzel-2023',
      },
    ],
  },
  {
    id: 'lineage-rhythm-percussive-strings',
    kicker: '12. Modern -> Rock és Metál',
    title:
      'Húros hangszer mint ütőgép: Sztravinszkijtól és Bartóktól a progresszív rockig és a metálig',
    eraSpan: '1913 - 2026',
    thesis:
      'Amikor Igor Sztravinszkij 1913-ban a Tavaszi áldozat Tavaszi jóslatok tételében ütőhangszerré tette a vonóskart (állandó, lefelé vonózott nyolcad-osztásréteggel és kiszámíthatatlanul eltolt hangsúlyokkal), majd Bartók Béla és Szergej Prokofjev tovább vitte ezt az ütőhangszeres húros- és ostinato-nyelvet, olyan szerkezeti elvet szabadítottak fel, amely részben közvetlen zenetörténeti hidakon (Gustav Holst, King Crimson, Yes, ELP, Cliff Burton), részben önálló akusztikai-szerkezeti konvergencián át a Black Sabbath, a Metallica, a Dream Theater, a Tool és a Meshuggah ritmusvilágának alapmotorjává vált.',
    laymanGuide:
      'Ha a Tavaszi áldozat nyolcad-lüktetése közben az jutott eszedbe, hogy „ez tiszta metál!”, nagyon éles a füled! Ebben a hatásláncban végigkövetheted, hogyan válik a hegedű és az elektromos gitár ugyanúgy ütőhangszerré Sztravinszkijtől és Bartóktól a King Crimsonon és a Black Sabbathon át a Metallica jobbkezéig és a mai polimetrikus metálig, miközben őszintén szétválasztjuk a közvetlen hatást és a közös zenei logikát.',
    steps: [
      {
        id: 'rp-stravinsky-sacre',
        order: 1,
        yearOrPeriod: '1913',
        title:
          'Igor Sztravinszkij: Tavaszi áldozat (Tavaszi jóslatok és Áldozati tánc)',
        roleBadge: 'Vonóskar mint ütőgép',
        scholarlyNote:
          'A Tavaszi jóslatok (Les Augures printaniers) 2/4-es keretében Sztravinszkij kizárólag lefelé irányuló vonóhúzásokkal (down-bow) kalapáltatja a vonóskarral a politonális Sacre-akkord egyenletes nyolcad-osztásrétegét, miközben a nyolc kürt és a vonós-akcentusok aszimmetrikus csoportosításokkal (ütemvonalon átkötve) zúzzák szét a klasszikus súlyrendet. A záró Áldozati tánc 3/16, 2/16 és 5/16-os váltásai pedig már a modern additív metrum teljes szótárát megteremtik (Richard Taruskin, 1996; Open Music Theory, 2014).',
        laymanNote:
          'Itt születik meg a „húros hangszer mint ütőgép” alapelve: a vonósok egyetlen szünet nélküli nyolcad-motort zakatolnak alul, a hangsúlyok viszont kiszámíthatatlan helyekre ugranak át, pontosan úgy, ahogyan évtizedekkel később a legjobb rock- és metálriffekben.',
        composerId: 'stravinsky',
        performerId: 'bernstein',
        workId: 'stravinsky-sacre',
        conceptId: 'node-polyrhythm-ostinato-sacre',
        citationId: 'taruskin-1996',
        connectionToNext: {
          relationBadge: 'Ütőhangszeres vonósok -> bolgár ritmus és súlyos ostinato',
          bridgeFact:
            'Két évtizeddel a párizsi botrány után Bartók Béla és Szergej Prokofjev két irányból is továbbélezte ezt az elvet: Bartók csattanó pizzicatókkal és aszimmetrikus népzenei metrumokkal, Prokofjev pedig félelmetes, nehézkes zenekari riff-tömbökkel.',
        },
      },
      {
        id: 'rp-bartok-sz106',
        order: 2,
        yearOrPeriod: '1936',
        title:
          'Bartók Béla: Zene húros hangszerekre, ütőkre és cselesztára (Sz. 106)',
        roleBadge: 'Bartók-pizzicato és aszimmetrikus metrum',
        scholarlyNote:
          'Bartók Béla nemcsak zongoraműveiben (Allegro barbaro, 1911), hanem az 1936-os Sz. 106 II. és IV. tételében is radikálisan ütőhangszeresíti a vonóskart: a fogólapra csattanó Bartók-pizzicato, a két szembenálló vonóskar szinkópált feszülése, a 3+3+2-es bolgár jellegű ritmusosztás és a tritonusz-tengelyes kromatika közvetlen iskolát adott a későbbi progresszív rock és modern metál zeneszerzőinek (Somfai László, 1996; Gregory R. McCandless, 2013).',
        laymanNote:
          'Bartóknál a vonósok szó szerint csattognak és ütnek: hallgasd meg a II. tétel féktelen ritmikai párbeszédét, amelyben a hegedűk és csellók úgy felelgetnek egymásnak, mint két borotvaéles ritmusgitár!',
        composerId: 'bartok',
        performerId: 'fritz-reiner',
        workId: 'bartok-sz106',
        conceptId: 'node-hemiola-polyrhythm',
        citationId: 'somfai-1996',
        connectionToNext: {
          relationBadge: 'Súlyos színpadi ostinato -> a heavy metal tritonusza',
          bridgeFact:
            'Prokofjev 1935-ös Lovagok táncának gépies, sötét ostinatója és Gustav Holst 1914-es Mars (A háború hozója) című 5/4-es tétele egyenes utat nyitott az 1970-es birminghami heavy metal születéséhez.',
        },
      },
      {
        id: 'rp-prokofiev-sabbath',
        order: 3,
        yearOrPeriod: '1935 -> 1970',
        title:
          'Prokofjev (Lovagok tánca), Gustav Holst (Mars) és a Black Sabbath születése',
        roleBadge: 'Sötét ostinato és tritonusz-híd',
        scholarlyNote:
          'Szergej Prokofjev 1935-ös Rómeó és Júlia balettjének Lovagok tánca (Montague-k és Capuletek) a mély vonósok és rézfúvósok súlyos, könyörtelenül ismétlődő kromatikus ostinatójával és blokkszerű váltásaival a „sötét szimfonikus riff” archetípusa (Inessa Bazayev, 2018). A közvetlen rocktörténeti hidat Gustav Holst 1914-es Mars című 5/4-es tétele adta: a Black Sabbath basszusgitárosa, Geezer Butler próbán játszotta a tétel motívumát, amiből Tony Iommi 1970-ben megalkotta a Black Sabbath és a War Pigs ikonikus, tritonuszra és súlyos blokk-kontrasztokra épülő hangzását.',
        laymanNote:
          'A Black Sabbath nem a semmiből találta ki a sötét, baljós metált: Geezer Butler imádta Gustav Holst 1914-es Mars tételét, Tony Iommi pedig a középkor óta félelmetesnek tartott tritonuszból és Prokofjev lovagjaihoz hasonló, kőtömbszerű riffekből építette fel a műfaj alapkövét.',
        composerId: 'prokofiev',
        performerId: 'valery-gergiev',
        workId: 'prokofiev-romeo-juliet',
        conceptId: 'node-chromaticism-enharmony-tritone',
        citationId: 'bazayev-2018',
        connectionToNext: {
          relationBadge: 'Közvetlen klasszikus tanulmány -> progresszív rock áttörés',
          bridgeFact:
            'Ugyanekkor, 1969 és 1974 között a brit progresszív rock élvonala már nyíltan és tudatosan fordult Sztravinszkij és Bartók partitúráihoz, összekapcsolva a 20. századi modernizmust a nehéz rockhangzással.',
        },
      },
      {
        id: 'rp-king-crimson-prog',
        order: 4,
        yearOrPeriod: '1969 - 1974',
        title:
          'A közvetlen történeti híd: King Crimson, Yes és az Emerson, Lake & Palmer',
        roleBadge: 'Modernista progresszív rock',
        scholarlyNote:
          'Ha a Sztravinszkij-Bartók örökség és a metál közötti közvetlen dokumentált láncszemet keressük, az 1970-es évek brit progresszív rockja adja meg a választ. Robert Fripp (King Crimson) többször hivatkozott Bartók vonósnégyeseire és Sztravinszkijra: az 1969-es 21st Century Schizoid Man szaggatott unisono-futamai, majd az 1973-as Larks\' Tongues in Aspic (David Cross elektromos hegedűjével és Bill Bruford páratlan metrumú dobolásával) szinte kamaraszimfonikus keménységgel egyesíti a modernista disszonanciát és a metálriffet. Párhuzamosan a Yes Sztravinszkij Tűzmadarával nyitotta koncertjeit, az Emerson, Lake & Palmer pedig Bartók Allegro barbaróját dolgozta fel (Gregory R. McCandless, 2013).',
        laymanNote:
          'A King Crimson 1973-as élő videóján (lentebb meg is nézheted!) egyszerre hallasz elektromos hegedűt, bartóki feszültséget és pengeéles rockgitárt: itt fonódott össze először teljesen tudatosan a 20. századi komolyzene és a kemény rock.',
        composerId: 'stravinsky',
        conceptId: 'node-octatonic-polytonality',
        citationId: 'mccandless-2013',
        connectionToNext: {
          relationBadge: 'Prog-rock és punk energia -> thrash metál ütőgép',
          bridgeFact:
            'Az 1980-as években a thrash metál (élén a Metallicával) ezt a ritmikai szigort extrém sebességgel és tenyértompított, kizárólag lefelé irányuló gitárpengetéssel forrasztotta össze.',
        },
      },
      {
        id: 'rp-metallica-thrash',
        order: 5,
        yearOrPeriod: '1984 - 1988',
        title:
          'Metallica és a thrash metál: tenyértompított lefelé pengetés és additív metrum',
        roleBadge: 'Gitár mint precíziós ütőhangszer',
        scholarlyNote:
          'James Hetfield ritmusgitár-játéka a Master of Puppets (1986, kb. 212 BPM) és a Blackened (1988) riffjeiben akusztikai és fizikai értelemben párhuzamba állítható Sztravinszkij Tavaszi jóslatok tételének lefelé vonózott (down-bow) vonósaival: a jobb kéz tenyértompítása (palm muting) elvágja a hang lecsengését, a kizárólag lefelé irányuló pengetés (all-downstroke) pedig minden egyes nyolcadnak azonos, ütőhangszeres tranziens-súlyt ad. Ehhez társulnak az ütemhatáron átlógó hangsúlyok és csonkolt 5/8-os, 7/8-os additív ütemváltások, amelyeket a klasszikus összhangzattanban és ellenpontban képzett basszusgitáros, Cliff Burton zenei műveltsége is mélyített (Gregory R. McCandless, 2013).',
        laymanNote:
          'Pontosan ezt hallottad ki Sztravinszkijból! James Hetfield a Metallicában ugyanúgy precíziós ütőhangszerként kezeli a gitárt, ahogyan Sztravinszkij a vonósokat: a tenyerével tompítja a húrokat, és kizárólag lefelé csap minden nyolcadra, miközben a súlyokat váratlanul elcsúsztatja.',
        composerId: 'stravinsky',
        conceptId: 'node-hemiola-polyrhythm',
        citationId: 'mccandless-2013',
        connectionToNext: {
          relationBadge: 'Thrash additív metrum -> 21. századi polimetria',
          bridgeFact:
            'Az 1990-es és 2000-es évektől a progresszív és extrém metál (Dream Theater, Tool, Meshuggah, Gojira) matematikai pontosságú fáziseltolódássá és rétegzett polimetriává fejlesztette tovább ezt a hagyományt.',
        },
      },
      {
        id: 'rp-meshuggah-tool-modern',
        order: 6,
        yearOrPeriod: '1992 - 2026',
        title:
          'Kortárs polimetria és fáziseltolódás: Dream Theater, Tool, Meshuggah és Gojira',
        roleBadge: '21. századi ritmus-architektúra',
        scholarlyNote:
          'A kortárs zenetudomány önálló elméleti irodalommal vizsgálja e hagyomány 21. századi folytatását. Gregory R. McCandless (2013, Music Theory Online) a Dream Theater műveiben szisztematikus, fokozatosan bővülő-szűkülő additív ritmikai folyamatokat mutatott ki, a Tool (Schism, Lateralus) 5/8 + 7/8-os és 9/8 - 8/8 - 7/8-os aszimmetrikus csoportosításokra épít, Olivia R. Lucas (2018, Music Theory Online) pedig a Meshuggah obZen albumán elemezte, hogyan futnak egymással fáziseltolódó, rotált gitárriff-ciklusok egy rendíthetetlen 4/4-es dobalap fölött. Több mint egy évszázaddal 1913 után Sztravinszkij és Bartók ritmikai gondolkodása a koncerttermek mellett a legigényesebb kortárs metálban is elevenen él.',
        laymanNote:
          'A 21. században ez a ritmuslabor tovább nőtt: a Tool és a Dream Theater folyamatosan váltakozó, szokatlan ütemekkel játszik, a svéd Meshuggah pedig nyugodt 4/4-es cintányér alá olyan eltolódó gitárhurkokat rétegez, amelyek Sztravinszkij legmerészebb ötleteivel rokonok.',
        composerId: 'bartok',
        conceptId: 'node-polyrhythm-ostinato-sacre',
        citationId: 'lucas-2018',
      },
    ],
    comparisonTableTitle:
      'Modernista ritmuselv a progresszív rockban és a metálban',
    comparisonConnectionColumnLabel: 'Ritmikai és szerkezeti kapcsolat',
    comparisonTable: [
      {
        artist: 'King Crimson',
        workOrAlbum: "21st Century Schizoid Man / Larks' Tongues in Aspic",
        year: '1969 - 1973',
        connection:
          'Közvetlen történeti híd: Robert Fripp nyílt Bartók- és Sztravinszkij-hatása, elektromos hegedű, disszonáns unisono-futamok és páratlan metrumok',
        genre: 'Progresszív rock / proto-metál',
      },
      {
        artist: 'Black Sabbath',
        workOrAlbum: 'Black Sabbath / War Pigs',
        year: '1970',
        connection:
          'Gustav Holst Mars tételének inspirációja: tritonusz (diabolus in musica), súlyos ostinato és hirtelen blokk-kontrasztok',
        genre: 'Heavy metal',
      },
      {
        artist: 'Yes / Emerson, Lake & Palmer',
        workOrAlbum: 'Close to the Edge / Tarkus / The Barbarian',
        year: '1970 - 1972',
        connection:
          'Közvetlen klasszikus idézetek és átiratok (Sztravinszkij Tűzmadár-nyitány, Bartók Allegro barbaro), 5/4-es és additív osztások',
        genre: 'Progresszív rock',
      },
      {
        artist: 'Metallica',
        workOrAlbum: 'Master of Puppets / Blackened',
        year: '1986 - 1988',
        connection:
          'Szerkezeti konvergencia + Cliff Burton klasszikus képzettsége: 212 BPM-es tenyértompított, lefelé pengetett nyolcad-motor és eltolt 5/8, 7/8 akcentusok',
        genre: 'Thrash metal',
      },
      {
        artist: 'Dream Theater',
        workOrAlbum: 'Metropolis Pt. 1 / The Dance of Eternity',
        year: '1992 - 1999',
        connection:
          'McCandless (2013, MTO): szisztematikus additív ritmikai folyamatok a 70-es évek prog-rockja és a 80-as évek thrash metálja metszéspontján',
        genre: 'Progresszív metál',
      },
      {
        artist: 'Tool',
        workOrAlbum: 'Schism / Lateralus',
        year: '2001',
        connection:
          'Egyenletes nyolcad-osztás felett váltakozó aszimmetrikus csoportosítások (5/8 + 7/8, illetve 9/8 - 8/8 - 7/8)',
        genre: 'Progresszív / art metál',
      },
      {
        artist: 'Meshuggah',
        workOrAlbum: 'obZen (Bleed / Pineal Gland Optics)',
        year: '2008',
        connection:
          'Lucas (2018, MTO): merev 4/4-es hipermetrikus dobalap fölé rétegzett, fáziseltolódó és rotált gitárriff-ciklusok',
        genre: 'Extrém / polimetrikus metál',
      },
      {
        artist: 'Gojira',
        workOrAlbum: 'From Mars to Sirius / The Way of All Flesh',
        year: '2005 - 2008',
        connection:
          'Ütőhangszeres tenyértompított riff-sejtek, húrkarcoló felhang-effektusok (extended techniques) és hipnotikus ostinato-építkezés',
        genre: 'Progresszív / groove metál',
      },
    ],
    scholarlyFootnotes: [
      '1. Közvetlen történeti hatás vs. szerkezeti konvergencia: A zenetudományi pontosság érdekében fontos megkülönböztetni a két útvonalat. A King Crimson, a Yes és az Emerson, Lake & Palmer tagjai bizonyítottan tanulmányozták Sztravinszkij és Bartók műveit, a Black Sabbath pedig Gustav Holst Mars tételéből merített. Ezzel szemben a korai Metallica ritmusgitár-stílusa (James Hetfield) elsősorban a punk és a brit heavy metal (NWOBHM) fizikai attakjából nőtt ki (bár Cliff Burton basszusgitáros komoly klasszikus zeneelméleti és ellenpont-képzéssel rendelkezett). A Tavaszi jóslatok és a Master of Puppets rokonsága így mindenekelőtt mély szerkezeti és akusztikai konvergencia.',
      '2. A lefelé vonózás (down-bow) és a lefelé pengetés (downpicking) akusztikai törvénye: Sem Sztravinszkij vonósainál, sem Hetfield ritmusgitárjánál nem pusztán látványelem a kizárólag lefelé irányuló mozdulat. A váltott irányú (fel-le) vonózás vagy pengetés akusztikailag eltérő lecsapási tranzienseket és rejtett páros hangsúlyokat hoz létre, míg a szigorú lefelé ütés minden egyes nyolcadhangnak azonos, gépszerűen feszes, ütőhangszeres súlyt kölcsönöz.',
      '3. Állandó osztásréteg feletti aszimmetrikus csoportosítás: Az Open Music Theory (Shaffer - Hughes - Moseley, 2014) két pulzusréteg-modellje közös nevezőre hozza 1913-at és a 21. századi metált: mind Sztravinszkijnál, mind a McCandless (2013) és Lucas (2018) által elemzett metálművekben a legkisebb nyolcad- vagy tizenhatod-rács (division layer) rendíthetetlenül egyenletes marad, miközben a felette lévő csoportosítás és hangsúlyrend (grouping layer) szabadon eltolódik.',
    ],
    relatedVideoIds: [
      'vid-black-sabbath-war-pigs',
      'vid-king-crimson-larks-tongues',
      'vid-metallica-master-of-puppets-analysis',
    ],
  },
  {
    id: 'lineage-opera-300-years',
    kicker: '13. Zenedrámai ív',
    title:
      'Az opera 300 éve: a firenzei udvartól a bel cantón át a verizmóig',
    eraSpan: '1607 - 1900',
    thesis:
      'Három évszázad társadalom- és zenedráma-története egyetlen íven: hogyan lépett ki az opera a mantovai hercegi udvarból és a chelsea-i leányiskolából a felvilágosodás bécsi népszínházába, a Restauráció olasz bel cantójába, Wagner végtelen dallamának szimfonikus forradalmába, Verdi nagyoperai pszichodrámájába, Bizet szókimondó realizmusába és Puccini verista filmszerűségébe.',
    laymanGuide:
      'Ha szeretnéd egyetlen lendületes sétán végighallgatni, hogyan vált az opera a reneszánsz királyi paloták szertartásából vérbő, filmszerű emberi drámává, itt a legjobb helyed! Minden állomáson egy-egy felejthetetlen operai fordulópontot hallgathatsz meg helyben, a korabeli történelmi háttérrel együtt.',
    steps: [
      {
        id: 'op300-monteverdi-orfeo',
        order: 1,
        yearOrPeriod: '1607',
        title: 'Claudio Monteverdi: L\'Orfeo (Mantova, Gonzaga hercegi udvar)',
        roleBadge: 'Az opera születése',
        scholarlyNote:
          'A firenzei Camerata antik drámaeszményéből kiindulva Claudio Monteverdi 1607-ben, a mantovai hercegi palotában teremtette meg az első teljes értékű operaremekművet. A seconda pratica elve („a szó legyen a harmónia ura, ne a szolgája”) szakított a reneszánsz egyenletes ellenponttal: a beszédszerű recitativo (stile rappresentativo), a szereplőkhöz rendelt hangszeres színek és az előkészítetlen érzelmi disszonanciák (Kristen Duerhammer, 2011) lerakták a teljes nyugati zenés színház alapjait.',
        laymanNote:
          'Itt születik meg maga az opera! 1607-ben Mantovában Monteverdi bebizonyította, hogy a zene nemcsak szép templomi díszlet, hanem élő emberi beszéd, amely a rézfúvós fanfártól a megtört gyászig minden érzelmet közvetlenül a színpadra tud festeni.',
        composerId: 'monteverdi',
        workId: 'monteverdi-orfeo',
        conceptId: 'node-seconda-pratica-early-opera',
        citationId: 'duerhammer-2011',
        connectionToNext: {
          relationBadge: 'Itáliai udvar -> angol restaurációs kamaraopera',
          bridgeFact:
            'Nyolcvan évvel később az angol restauráció Londonjában Henry Purcell az itáliai recitatívót az angol nyelv tömörségével és a barokk kromatikus passacagliával egyesítette.',
        },
      },
      {
        id: 'op300-purcell-dido',
        order: 2,
        yearOrPeriod: '1689',
        title: 'Henry Purcell: Dido és Aeneas - Dido siráma (London, Chelsea)',
        roleBadge: 'Barokk lamento-passacaglia',
        scholarlyNote:
          'Az angol restauráció és az 1688-1689-es Dicsőséges Forradalom viharos londoni közegében, Josias Priest chelsea-i leányiskolájának bemutatójára született Dido és Aeneas zárójelenete az angol nyelvű opera első csúcsa. Purcell a „Thy hand, Belinda” hanyatló recitatívóját öttütemes, félhangonként ereszkedő kromatikus lamento-basszusra (ground bass) épülő búcsúáriával köti össze, ahol az énekszólam aszimmetrikus fráziseltolódásai (Adam Ockelford, 2009; Nicholas Shea, 2020) mindössze öt percben teljes tragédiát sűrítenek.',
        laymanNote:
          'Képzeld el, hogy egy 1689-es londoni lányiskola növendékeinek írt kamaraopera zárásában születik meg a világ egyik legfájdalmasabb búcsúdala: a mély vonósok megállíthatatlanul lépdelnek lefelé, Dido pedig szívszorító erővel kéri: „Remember me!”',
        composerId: 'purcell',
        performerId: 'william-christie',
        workId: 'purcell-dido-lament',
        conceptId: 'node-passacaglia-ostinato',
        citationId: 'ockelford-2009',
        connectionToNext: {
          relationBadge: 'Barokk kamaraszínház -> felvilágosodás kori bécsi népszínház',
          bridgeFact:
            'Száz évvel később a felvilágosodás Bécsében az opera már kilép az arisztokrata palotákból a külvárosi polgári közönség elé, ahol Mozart a német daljátékot (Singspiel) itáliai koloratúrdrámával feszíti össze.',
        },
      },
      {
        id: 'op300-mozart-zauberflote',
        order: 3,
        yearOrPeriod: '1791',
        title:
          'W. A. Mozart: A varázsfuvola - Az Éj királynője áriája (Bécs, Theater auf der Wieden)',
        roleBadge: 'Felvilágosodás és koloratúrdráma',
        scholarlyNote:
          'II. József reformjai és a francia forradalom visszhangja közepette Mozart 1791-ben, halála évében Emanuel Schikaneder külvárosi bécsi népszínházának írta A varázsfuvolát. A szabadkőműves szimbolika és a tündérmese kettősségében (Manuel Durand-Barthez, 2017) a II. felvonás d-moll bosszúáriája („Der Hölle Rache”) a barokk koloratúrtechnikát izzó klasszikus zenedrámává alakítja: a háromvonalas F6-os staccatók nem üres ékszerdoboz-díszek, hanem egy hatalomféltő anya féktelen haragjának zenei robbanása.',
        laymanNote:
          'Bécs külvárosában, egyszerű népszínházi közönség előtt szólalt meg 1791-ben az operatörténet egyik legfélelmetesebb bosszúáriája! Mozart a saját sógornője hangjára szabta a csillagokig szökő F6-os csúcshangokat, amelyekben a düh és a varázslat egyszerre szikrázik.',
        composerId: 'mozart',
        workId: 'mozart-zauberflote-queen',
        conceptId: 'node-verismo-aria-dramaturgy',
        citationId: 'durand-2017',
        connectionToNext: {
          relationBadge: 'Bécsi klasszika -> a Restauráció olasz bel canto pezsgése',
          bridgeFact:
            'A napóleoni háborúk lezárása után, 1816 Rómájában Gioachino Rossini Mozart vígoperai szellemét és Beaumarchais társadalomkritikáját fergeteges itáliai bel canto lendületté olvasztotta.',
        },
      },
      {
        id: 'op300-rossini-barber',
        order: 4,
        yearOrPeriod: '1816',
        title:
          'Gioachino Rossini: A sevillai borbély - Nyitány (Róma, Teatro Argentina)',
        roleBadge: 'Bel canto és Rossini-crescendo',
        scholarlyNote:
          'A napóleoni háborúkat követő Restauráció Rómájában Rossini Pierre-Augustin Caron de Beaumarchais szellemes, arisztokráciát kigúnyoló vígjátékából alkotta meg az opera buffa örök mintaképét. A kidolgozás nélküli, feszes periódusú olasz szonátanyitány (William Rothstein, 2008; Francesco Milella, 2022) és a két fokozatosan sűrűsödő Rossini-crescendo (Francisc-Adrian Pipas, 2025) egész Európában és Latin-Amerikában is diadalra vitte a bel canto szikrázó hangszínpalettáját.',
        laymanNote:
          'A napóleoni háborúk fáradtsága után Rossini zenéje olyan volt Európának, mint egy frissen felbontott pezsgő! A cseles borbély, Figaro világát megnyitó híres Rossini-crescendo máig a zenetörténet legmosolyogtatóbb fokozása.',
        composerId: 'rossini',
        performerId: 'diego-fasolis',
        workId: 'rossini-barber-overture',
        conceptId: 'node-sonata-slow-intro',
        citationId: 'milella-2022',
        connectionToNext: {
          relationBadge: 'Zárt számok operája -> szimfonikus zenedráma és végtelen dallam',
          bridgeFact:
            'A 19. század közepén Richard Wagner radikálisan szétfeszítette a zárt áriák és recitatívók régi rendjét: a zenekart tette meg a lélek fő narrátorává, a harmóniát pedig a tonalitás határáig feszítette.',
        },
      },
      {
        id: 'op300-wagner-tristan',
        order: 5,
        yearOrPeriod: '1859',
        title:
          'Richard Wagner: Trisztán és Izolda - Előjáték és Szerelmi halál (Zürich / Velence)',
        roleBadge: 'Végtelen dallam és Trisztán-akkord',
        scholarlyNote:
          'Az 1859-ben befejezett Trisztán és Izolda (WWV 90) a romantikus opera legnagyobb harmóniai fordulópontja. A nyitó ütemek feloldatlan Trisztán-akkordja (f - h - disz - gisz; John Rothgeb, 1995), a folyamatosan csúszó kromatikus szólamvezetés és a zárt számokat feloldó „végtelen dallam” (unendliche Melodie) közel négy órán át halogatja a megnyugtató H-dúr zárlatot, közvetlen utat nyitva a 20. századi modernizmus felé.',
        laymanNote:
          'Wagner itt végleg eltörölte a „dal - taps - következő dal” régi operai sémáját: egyetlen hatalmas, hullámzó szerelmi és lelki áradattá olvasztotta össze a zenekart és az éneket, amely órákon át csak sóvárog, míg a Szerelmi halál végén megérkezik a megbékélés.',
        composerId: 'wagner',
        workId: 'wagner-tristan',
        conceptId: 'node-tristan-chord-chromaticism',
        citationId: 'rothgeb-1995',
        connectionToNext: {
          relationBadge: 'Német zenedráma -> olasz nagyopera és lélektani kamaradráma',
          bridgeFact:
            'Ugyanebben a korban az egységesülő Olaszországban Giuseppe Verdi megtalálta a maga itáliai szintézisét: megtartotta az emberi hang szuverenitását, de wagneri sűrűségű zenekari színekkel és belső lélektani drámával töltötte meg.',
        },
      },
      {
        id: 'op300-verdi-aida',
        order: 6,
        yearOrPeriod: '1871',
        title:
          'Giuseppe Verdi: Aida - „Ritorna vincitor!” (Kairó / Milánó, az egységesülő Olaszország)',
        roleBadge: 'Nagyoperai tabló és belső dráma',
        scholarlyNote:
          'A kairói Khedivial Operaház számára komponált, 1871-ben bemutatott Aida a párizsi grand opéra monumentális díszleteit (Jacek Blaszkiewicz, 2022) ötvözi a legfinomabb olasz lélektani kamaradrámával. Aida „Ritorna vincitor!” jelenetében Verdi közös hangos harmóniai váltásokkal (William Rothstein, 2008) és a kíséret árnyalt hangszerelésével mutatja meg, ahogyan a hősnő hazaszeretete és szerelme kettészakad benne, előkészítve a késő 19. századi olasz operai realizmust.',
        laymanNote:
          'Sokan csak a hatalmas egyiptomi bevonulási indulót ismerik az Aidából, pedig a mű igazi lelke egyetlen szívszorító emberi döntés: Aida egyszerre drukkol szerelmének és a saját apjának, akik ellenségként indulnak csatába.',
        composerId: 'verdi',
        workId: 'verdi-aida',
        conceptId: 'node-verismo-aria-dramaturgy',
        citationId: 'blaszkiewicz-2022',
        connectionToNext: {
          relationBadge: 'Királyi és antik hősök -> dohánygyári munkásnők és nyers realizmus',
          bridgeFact:
            'Négy évvel az Aida után Párizsban Georges Bizet radikálisan új főszereplőket léptetett a színpadra: királyok és istenek helyett katonák, csempészek és egy szabad szellemű dohánygyári munkásnő hódították meg az operaszínpadot.',
        },
      },
      {
        id: 'op300-bizet-carmen',
        order: 7,
        yearOrPeriod: '1875',
        title:
          'Georges Bizet: Carmen - Habanera (Párizs, Opéra-Comique, III. Köztársaság)',
        roleBadge: 'Francia realizmus és botrány',
        scholarlyNote:
          'A francia III. Köztársaság polgári illemtanába 1875. március 3-án robbant be Bizet Carmenje az Opéra-Comique családi színpadán. Prosper Mérimée novellájának színpadi transzmodalizációja (Mathilde Robin, 2020) és a kubai ritmusra épülő, félhangonként lefelé sikló Habanera (amely Purcell lamento-kromatikáját lázadó szabadsággá fordítja át, Jacek Blaszkiewicz, 2022) közvetlenül nyitotta meg az utat az olasz verizmus hétköznapi, hús-vér hősei előtt.',
        laymanNote:
          'Az 1875-ös párizsi bemutatón a polgári közönség megdöbbent, amikor egy mezítlábas, cigarettázó dohánygyári lány énekelte a főszerepet: Bizet azonban ezzel megnyitotta a modern, kíméletlenül őszinte színház kapuját!',
        composerId: 'bizet',
        performerId: 'elina-garanca',
        workId: 'bizet-carmen-overture-habanera',
        conceptId: 'node-chromaticism-enharmony-tritone',
        citationId: 'robin-2020',
        connectionToNext: {
          relationBadge: 'Francia realizmus -> olasz verizmus és filmszerű időzítés',
          bridgeFact:
            'A századforduló Rómájában Giacomo Puccini betetőzte a 300 éves ívet: történelmi valós időt, politikai terrort és filmszerűen időzített, megtört emberi parlando-monológot egyesített a Toscában.',
        },
      },
      {
        id: 'op300-puccini-tosca',
        order: 8,
        yearOrPeriod: '1900',
        title:
          'Giacomo Puccini: Tosca - „E lucevan le stelle” (Róma, Teatro Costanzi)',
        roleBadge: 'Az olasz verizmus csúcsa',
        scholarlyNote:
          'Az új évszázad nyitányán, 1900. január 14-én Rómában bemutatott Tosca pontosan száz évvel korábbra, az 1800-as marengói csata 24 órájába helyezi cselekményét, valódi római helyszínekkel és az Angyalvár harangjainak hiteles hangmagasságaival (Julian Budden, 2002). Cavaradossi „E lucevan le stelle” áriájában a klarinét idézi fel a szerelmi emléket, miközben a tenor beszédszerű parlandóból tör ki kétségbeesett kiáltásba: Monteverdi 1607-es beszédszerű színháza háromszáz évvel később modern, filmszerű lélektani realizmusként teljesedik be.',
        laymanNote:
          'Háromszáz év után bezárul a kör: a Tosca már szinte modern thriller, ahol valódi római helyszíneken, valós időben zajlik a dráma, Cavaradossi utolsó búcsúáriájában pedig a klarinét és az énekhang filmszerű pontossággal tépi fel az emlékeket.',
        composerId: 'puccini',
        performerId: 'luciano-pavarotti',
        workId: 'puccini-tosca',
        conceptId: 'node-verismo-aria-dramaturgy',
        citationId: 'budden-2002',
      },
    ],
    comparisonTableTitle:
      'Három évszázad operai fordulópontjai (1607 - 1900)',
    comparisonConnectionColumnLabel: 'Zenedrámai újítás és korabeli közeg',
    comparisonTable: [
      {
        artist: 'Claudio Monteverdi',
        workOrAlbum: 'L\'Orfeo (SV 318)',
        year: '1607',
        connection:
          'Mantovai hercegi udvar: seconda pratica, beszédszerű recitativo és karakterhez rendelt hangszínek',
        genre: 'Kora barokk opera',
      },
      {
        artist: 'Henry Purcell',
        workOrAlbum: 'Dido és Aeneas (Z. 626)',
        year: '1689',
        connection:
          'Angol restauráció, Chelsea: 5 ütemes kromatikus lamento-basszus fölötti aszimmetrikus vokális tragédia',
        genre: 'Angol barokk kamaraopera',
      },
      {
        artist: 'Wolfgang Amadeus Mozart',
        workOrAlbum: 'A varázsfuvola (K. 620)',
        year: '1791',
        connection:
          'Felvilágosodás kori bécsi népszínház: német Singspiel, szabadkőműves jelképek és drámai F6 koloratúr',
        genre: 'Bécsi klasszikus daljáték / opera',
      },
      {
        artist: 'Gioachino Rossini',
        workOrAlbum: 'A sevillai borbély (Nyitány)',
        year: '1816',
        connection:
          'Restauráció kori Róma, Beaumarchais: feszes olasz frázisritmika és kettős Rossini-crescendo',
        genre: 'Bel canto opera buffa',
      },
      {
        artist: 'Richard Wagner',
        workOrAlbum: 'Trisztán és Izolda (WWV 90)',
        year: '1859',
        connection:
          'Német romantika: Trisztán-akkord, végtelen dallam és a szimfonikus zenekar mint fő lélektani elbeszélő',
        genre: 'Romantikus zenedráma',
      },
      {
        artist: 'Giuseppe Verdi',
        workOrAlbum: 'Aida („Ritorna vincitor!”)',
        year: '1871',
        connection:
          'Egységesülő Olaszország és Kairó: grand opéra tabló és bensőséges lélektani kamaradráma szintézise',
        genre: 'Olasz romantikus nagyopera',
      },
      {
        artist: 'Georges Bizet',
        workOrAlbum: 'Carmen (Habanera)',
        year: '1875',
        connection:
          'Párizsi III. Köztársaság, Opéra-Comique-botrány: hétköznapi hősök, kubai táncritmus és nyers realizmus',
        genre: 'Francia realista opéra-comique',
      },
      {
        artist: 'Giacomo Puccini',
        workOrAlbum: 'Tosca („E lucevan le stelle”)',
        year: '1900',
        connection:
          'Századfordulós Róma (1800-as marengói háttér): verista parlando, emlék-vezérmotívum és filmszerű időzítés',
        genre: 'Olasz verizmus',
      },
    ],
    scholarlyFootnotes: [
      '1. Két kromatikus félhang-ereszkedés, 186 év különbséggel: Purcell 1689-es Dido-sirámában a félhangonként lefelé lépdelő lamento-basszus (Nicholas Shea, 2020) a halál és az elkerülhetetlen végzet jelképe, míg Bizet 1875-ös Carmenjének Habanerájában a félhangonként lefelé sikló énekdallam merész szemantikai fordulattal a lázadó, csábító szabadság hangjává alakul át.',
      '2. Társadalmi terek átalakulása: Az opera 300 éve egyúttal a közönség története is: a mantovai hercegi palota zárt arisztokrata termétől (1607) és a chelsea-i leányiskolától (1689) a külvárosi bécsi polgári népszínházon (1791) és a párizsi Opéra-Comique-on (1875) át a 20. század tömeges operaházi kultúrájáig.',
      '3. Zárt számoktól a folyamatos zenedrámáig: A recitativo és ária kettőssége Monteverditől Mozartig és Rossiniig strukturálta az operát, Wagner áttörte a határokat a végtelen dallammal, Verdi és Puccini pedig e két világ olasz szintézisét teremtette meg.',
    ],
  },
  {
    id: 'lineage-fate-freedom-history',
    kicker: '14. Történelem és szimfónia',
    title:
      'A Sors, a szabadság és a történelem szimfóniái: sötétségtől a fényig és a 20. századi kérdőjelig',
    eraSpan: '1808 - 1937',
    thesis:
      'Hogyan vált a nagyzenekari szimfónia és kórustabló a 19. - 20. századi európai történelem erkölcsi és politikai tükörévé: Beethoven sötétségből a fénybe (per aspera ad astra) ívelő szabadság-modelljétől az 1956-os pesti Egmont-emlékezeten, az 1989-es Örömódán, Verdi Risorgimento-kórusán és Mahler századfordulós vívódásán át Sosztakovics 1937-es, diktatúra árnyékában született kétértelmű kérdőjeléig.',
    laymanGuide:
      'Tudtad, hogy sok híres szimfónia nemcsak a koncerttermekben, hanem a világtörténelem sorsdöntő pillanataiban is főszerepet játszott? Ebben a láncban a napóleoni Bécstől az 1956-os budapesti rádióadásig, az 1989-es berlini fal leomlásáig, az olasz szabadságvágyig és 1937 Leningrádjáig követheted végig a sors és szabadság nagy zenei történetét!',
    steps: [
      {
        id: 'ffh-beethoven-sym5',
        order: 1,
        yearOrPeriod: '1808 -> 1941',
        title:
          'Ludwig van Beethoven: V. (c-moll) szimfónia (Napóleoni Bécs -> BBC Morse-„V”)',
        roleBadge: 'Per aspera ad astra',
        scholarlyNote:
          'A napóleoni háborúk és Beethoven növekvő süketségének árnyékában, 1808. december 22-én Bécsben bemutatott V. szimfónia (op. 67) megteremtette a 19. század meghatározó ciklikus dramaturgiáját: a sötét c-moll küzdelemből a Scherzo fojtott átvezetésén át diadalmas C-dúr fináléba torkolló „sötétségtől a fényig” (per aspera ad astra) ívet (Craig Comen, 2018; Aleks Kolkowski és Duncan Miller, 2015). A nyitó négyhangos ritmus (három rövid + egy hosszú) a II. világháborúban a BBC „V for Victory” adásainak Morse-jelképévé („... -”) vált.',
        laymanNote:
          'A négy híres kopogással induló V. szimfónia a küzdelemből születő remény ősmintája: Beethoven süketsége közepette írta meg a diadalmas C-dúr finálét, 133 évvel később pedig a II. világháborúban a BBC rádió a „V” (Győzelem) Morse-jeleként sugározta Európába!',
        composerId: 'beethoven',
        workId: 'beethoven-sym5',
        conceptId: 'node-sonata-form-architecture',
        citationId: 'kolkowski-2015',
        connectionToNext: {
          relationBadge: 'Személyes sorsküzdelem -> forradalmi szabadságharc és 1956',
          bridgeFact:
            'Két évvel később Beethoven Goethe szabadságdrámájához komponálta az Egmont-nyitányt, amely 146 évvel később az 1956-os magyar forradalom felejthetetlen zenei jelképévé vált Budapesten.',
        },
      },
      {
        id: 'ffh-beethoven-egmont',
        order: 2,
        yearOrPeriod: '1810 -> 1956',
        title:
          'Ludwig van Beethoven: Egmont-nyitány (Goethe szabadságharca -> Budapest, 1956)',
        roleBadge: 'A szabadság himnusza',
        scholarlyNote:
          'Johann Wolfgang von Goethe 16. századi németalföldi szabadsághőséről szóló tragédiájához írt f-moll -> F-dúr Egmont-nyitány (op. 84, 1810) tíz percbe sűríti az elnyomás spanyol sarabande-ját, a szabadságküzdelmet, Egmont gróf kivégzésének megrendítő csendjét és a Győzelmi szimfónia (Siegessymphonie) felszabaduló F-dúr katarzisát (Craig Comen, 2018). 1956. október-novemberében Budapesten a Magyar Rádió adásaiból és a forradalom emlékezetéből a mű a magyar szabadságharc örök zenei szimbólumává emelkedett (amelyet Ferencsik János már 1956 szilveszterén a Zeneakadémián vezényelt).',
        laymanNote:
          'Ha magyar hallgatóként elindul a sötét, nehézkes f-moll nyitány, majd a néma gyászszünet után felrobban a ragyogó F-dúr Győzelmi szimfónia, 1956 októberének és novemberének egész magyar történelmét hallod benne lüktetni!',
        composerId: 'beethoven',
        workId: 'beethoven-egmont',
        conceptId: 'node-sonata-slow-intro',
        citationId: 'comen-2018',
        connectionToNext: {
          relationBadge: 'Hangszeres diadal -> egyetemes emberi kórus és Európa himnusza',
          bridgeFact:
            'Beethoven utolsó nagy szimfóniájában már magát az emberi hangot és Schiller „Örömódáját” hívta segítségül, hogy a szabadság gondolatát egyetemes testvériség-vízióvá tágítsa.',
        },
      },
      {
        id: 'ffh-beethoven-sym9',
        order: 3,
        yearOrPeriod: '1824 -> 1989',
        title:
          'Ludwig van Beethoven: IX. szimfónia (Metternich Bécse -> 1989, Berlini fal és Európa himnusza)',
        roleBadge: 'Egyetemes testvériség',
        scholarlyNote:
          'A Metternich-korszak szigorú rendőrállami cenzúrája idején, 1824 májusában bemutatott IX. szimfónia (op. 125) merészen felrobbantotta a hangszeres szimfónia határait (Jayme Stayer, 1995; Marten Noorduin, 2020): a d-moll kozmikus káosztól a Schreckensfanfarén és a csellók emberi beszédű recitatívóján át jut el Schiller „An die Freude” kórusfináléjáig. 1972-ben az Európa Tanács, 1985-ben az Európai Unió hivatalos himnusza lett, 1989 karácsonyán pedig Leonard Bernstein a leomlott berlini falnál „Freiheit” (Szabadság) szöveggel vezényelte.',
        laymanNote:
          'A már teljesen süket Beethoven 1824-ben, a szigorú bécsi cenzúra közepette írta meg az emberiség legnagyobb szabadság- és összetartozás-himnuszát: 1989-ben a berlini fal leomlásakor is ezzel ünnepelt egész Európa!',
        composerId: 'beethoven',
        performerId: 'jordi-savall',
        workId: 'beethoven-sym9',
        conceptId: 'node-symphonic-tempo-dramaturgy',
        citationId: 'noorduin-2020',
        connectionToNext: {
          relationBadge: 'Egyetemes himnusz -> elnyomott népek közös honvágy-kórusa',
          bridgeFact:
            'Tizennyolc évvel Beethoven IX. szimfóniája után a Habsburg-uralom alatt álló Milánóban a fiatal Giuseppe Verdi az operaszínpadra emelte egy száműzött nép közös, unisono énekét.',
        },
      },
      {
        id: 'ffh-verdi-nabucco',
        order: 4,
        yearOrPeriod: '1842 -> 1901',
        title:
          'Giuseppe Verdi: Nabucco - „Va, pensiero” (Milánó -> Risorgimento és az 1901-es gyászmenet)',
        roleBadge: 'Közösségi emlékezet',
        scholarlyNote:
          'A Habsburg-kori Milánóban 1842-ben bemutatott Nabucco rabszolgakórusa („Va, pensiero”) Temistocle Solera bibliai ihletésű olasz verseit (Ilaria Bonomi, 2013) egyetlen közösségi unisonóba olvasztja Fisz-dúrban, mielőtt az „O mia patria sì bella e perduta!” sornál négyszólamú fájdalomkiáltássá nyílik. Roger Parker (2012) fontos forráskritikai korrekciója szerint a kórus nem rögtön 1842-ben, hanem az 1848 - 1861 közötti olasz egyesítési mozgalom emlékezetében, majd Verdi 1901-es milánói temetésén vált Olaszország nem hivatalos szabadságdalává (Pesten pedig már 1847-ben Erkel Ferenc vezényelte).',
        laymanNote:
          'Bár a történészek kimutatták, hogy a „Va, pensiero” csak az 1842-es bemutató utáni évtizedekben nőtt valódi nemzeti jelképpé, az olaszok (és Erkel 1847-es pesti bemutatója óta a magyarok is!) máig a szabadságvágy legszebb közös imájaként éneklik.',
        composerId: 'verdi',
        performerId: 'myung-whun-chung',
        workId: 'verdi-nabucco-va-pensiero',
        conceptId: 'node-baroque-oratorio-chorus-handel',
        citationId: 'parker-2012',
        connectionToNext: {
          relationBadge: '19. századi nemzeti remény -> századfordulós belső válság',
          bridgeFact:
            'A 20. század küszöbén az Osztrák-Magyar Monarchia belső feszültségei között Gustav Mahler már nem egyenes vonalú diadalként, hanem iróniával, gyászindulóval és törékeny szerelmi vallomással átszőtt regényként írta újra a sötétségből a fénybe vezető utat.',
        },
      },
      {
        id: 'ffh-mahler-sym5',
        order: 5,
        yearOrPeriod: '1902',
        title:
          'Gustav Mahler: V. (cisz-moll -> D-dúr) szimfónia (A századfordulós Monarchia világa)',
        roleBadge: 'Gyászindulótól az életigenlésig',
        scholarlyNote:
          'Gustav Mahler 1901 - 1902-es V. szimfóniája a századfordulós Osztrák-Magyar Monarchia szellemi feszültségeit fordítja le öttételes szimfonikus drámává (Theodor W. Adorno, 1960; James L. Zychowicz, 2011). A nyitó szólótrombita Beethoven V. szimfóniájának ritmusát idéző gyászindulójából, a II. tétel kétségbeesett viharán, a népi-ironikus Ländler-Scherzón és az Alma Mahlernek szóló F-dúr Adagietto vallomásán át küzd meg a ragyogó D-dúr Rondo-Finale életigenléséért, előrevetítve a 20. századi ember belső töréseit.',
        laymanNote:
          'Hallgasd meg Mahler V. szimfóniájának legelső másodperceit: a magányos trombita mintha egyenesen Beethoven V. szimfóniájának sorsmotívumát fordítaná át sötét gyászindulóba, hogy öt hatalmas tételen át, könnyeken és szerelmen keresztül érjen el a napfényes befejezésig!',
        composerId: 'mahler',
        workId: 'mahler-sym5',
        conceptId: 'node-late-romantic-polyphony-adagietto',
        citationId: 'adorno-1960',
        connectionToNext: {
          relationBadge: 'Századfordulós katarzis -> 20. századi diktatúra és kétértelmű finálé',
          bridgeFact:
            'Harmincöt évvel Mahler után, 1937 Leningrádjában a sztálini terror közepette Dmitrij Sosztakovics nagy, fájdalmas kérdőjelet rajzolt a beethoveni „sötétségből a fénybe” hagyomány végére.',
        },
      },
      {
        id: 'ffh-shostakovich-sym5',
        order: 6,
        yearOrPeriod: '1937',
        title:
          'Dmitrij Sosztakovics: V. (d-moll -> D-dúr) szimfónia (Leningrád, a sztálini nagy terror éve)',
        roleBadge: 'A 20. századi kérdőjel',
        scholarlyNote:
          'Az 1936-os Pravda-támadás és az 1937-es sztálini nagy terror életveszélyes közegében Sosztakovics külsőleg visszatért a beethoveni-mahleri négytételes, d-mollból D-dúrba forduló nagyformához (Pauline Fairclough, 2018; Stephen C. Brown, 2009). A III. tétel rézfúvósok nélküli Largo gyászán az 1937-es leningrádi közönség nyíltan sírva fakadt, a IV. tétel D-dúr zárókódája pedig a 252 nyolcadon át görcsösen ismételt magas A-hanggal és elnehezülő üstdob-ütésekkel (William Hussey, 2003) máig a zenetörténet leghíresebb kétértelmű, „kényszerített” győzelme maradt.',
        laymanNote:
          'Itt ér össze a 130 éves történet legmegrendítőbb csavarja: Sosztakovics 1937-ben, a sztálini terror árnyékában látszólag megírja a beethoveni ragyogó D-dúr befejezést, de ha figyelsz a 252-szer sikító magas A-hangra a hegedűkben, azonnal megérzed a kényszerített mosoly mögötti 20. századi tragédiát!',
        composerId: 'shostakovich',
        performerId: 'david-afkham',
        workId: 'shostakovich-sym5',
        conceptId: 'node-axis-system-chromatic-diatonic',
        citationId: 'fairclough-2018',
      },
    ],
    comparisonTableTitle:
      'Sors, szabadság és történelem a szimfonikus és kórusi irodalomban (1808 - 1937)',
    comparisonConnectionColumnLabel: 'Történelmi kontextus és zenei dramaturgia',
    comparisonTable: [
      {
        artist: 'Ludwig van Beethoven',
        workOrAlbum: 'V. (c-moll) szimfónia, op. 67',
        year: '1808',
        connection:
          'Napóleoni Bécs -> II. világháborús BBC Morse-„V” jelkép: a c-moll -> C-dúr per aspera ad astra ősmintája',
        genre: 'Klasszikus-romantikus szimfónia',
      },
      {
        artist: 'Ludwig van Beethoven',
        workOrAlbum: 'Egmont-nyitány, op. 84',
        year: '1810',
        connection:
          'Goethe németalföldi szabadságharca -> 1956. október-november, Budapest: f-moll elnyomás, néma kivégzés, F-dúr felszabadulás',
        genre: 'Színpadi nyitány',
      },
      {
        artist: 'Ludwig van Beethoven',
        workOrAlbum: 'IX. (d-moll) szimfónia, op. 125',
        year: '1824',
        connection:
          'Metternich-korszak -> 1989 berlini fal („Freiheit”) és EU-himnusz: emberi hang és Schiller Örömódája a szimfóniában',
        genre: 'Kórusszimfónia',
      },
      {
        artist: 'Giuseppe Verdi',
        workOrAlbum: 'Nabucco: „Va, pensiero”',
        year: '1842',
        connection:
          'Habsburg-kori Milánó -> Risorgimento emlékezete és 1901-es temetés (1847-ben Pesten Erkel Ferenc vezényelte)',
        genre: 'Romantikus operakórus',
      },
      {
        artist: 'Gustav Mahler',
        workOrAlbum: 'V. (cisz-moll -> D-dúr) szimfónia',
        year: '1902',
        connection:
          'Századfordulós Osztrák-Magyar Monarchia: beethoveni gyászindulótól az Adagietto vallomásán át az életigenlő fináléig',
        genre: 'Késő romantikus szimfónia',
      },
      {
        artist: 'Dmitrij Sosztakovics',
        workOrAlbum: 'V. (d-moll -> D-dúr) szimfónia, op. 47',
        year: '1937',
        connection:
          'Leningrád, 1936-os Pravda-támadás és 1937-es nagy terror: Largo-gyász és kétértelmű, 252 ütésnyi A-hanggal feszített D-dúr finálé',
        genre: '20. századi szimfónia',
      },
    ],
    scholarlyFootnotes: [
      '1. Történeti pontosság Beethoven V. szimfóniája és az Egmont-nyitány között: A II. világháborúban a BBC a V. szimfónia nyitóritmusát („... -”) használta a „V for Victory” adások hívójeleként, míg 1956 őszén Budapesten a Magyar Rádióban és a forradalom kulturális emlékezetében az Egmont-nyitány vált a szabadságharc zenei szimbólumává.',
      '2. Verdi „Va, pensiero” forráskritikája: Roger Parker (2012) levéltári kutatásai bizonyították, hogy az 1842-es milánói premieren még nem politikai lázadás himnuszaként ráadásoztatták a kórust; a Risorgimento-szimbólum az 1848 utáni évtizedekben és Verdi 1901-es temetésén szilárdult meg.',
      '3. Sosztakovics V. szimfóniája és a Testimony-vita: Pauline Fairclough (2018) hangsúlyozza, hogy Szolomon Volkov 1979-es emlékiratának (Testimony) hitelessége vitatott, a finálé tragikus kétértelműsége azonban vitatott utólagos idézetek nélkül is egyértelműen kiolvasható az 1937-es leningrádi valóságból és a partitúra belső szerkezetéből (William Hussey, 2003; Stephen C. Brown, 2009).',
    ],
  },
  {
    id: 'lineage-concerto-soloist',
    kicker: '15. Szólista és individuum',
    title: 'A versenymű, a szólista születése és az individuum útja',
    eraSpan: '1690 - 2026',
    thesis:
      'Háromszázharminc év zenei, filozófiai és lélektani spirálja: hogyan lépett ki az egyéni hang a barokk kollektív rendből (Corelli, Vivaldi) a felvilágosodás autonómiájába (Kant 1784 és Mozart 1785-ös d-moll zongoraversenye), csapott át romantikus zsenikultuszba (Kant 1790, Paganini 24. caprice-a, Liszt 1840-es szólóestje és a Lisztománia), fordult befelé a századfordulós szubjektum-válságban és a mélylélektan születésekor (Dvořák 1895-ös csellóversenye, Freud 1895/1900, valamint dr. Nyikolaj Dahl 1900-as hipnoterápiája Rahmanyinov 2. zongoraversenyéhez), majd hogyan vitte tovább a 20. századi elektromos gitárhős (Hendrix, Santana, Prince) és a 21. századi hálószoba-virtuóz (Manuel Gardner Fernandes), végül pedig hogyan tér vissza a magányos virtuóz élő loopolással a közösségi ritmusba (Mezerg).',
    laymanGuide:
      'Képzelj el egy háromszáz éves időutazást, amelyben egyetlen ember kilép a zenekar soraiból, meghódítja a koncerttermeket és a stadionokat, megmutatja a legmélyebb belső sérülékenységét, majd a 21. században visszatér a közösségbe! Ebben a 10 állomásos hatásláncban Corellitől, Vivalditól, Mozarttól, Paganinitől, Liszttől, Dvořáktól és Rahmanyinovtól egészen Jimi Hendrixig, Santanáig, Prince-ig, Manuel Gardner Fernandesig és Mezerg élő loopolásáig követheted az individuum nagy zenei történetét.',
    steps: [
      {
        id: 'cs-corelli-op6-4',
        order: 1,
        yearOrPeriod: '1690 - 1714',
        title: 'Arcangelo Corelli: D-dúr concerto grosso, op. 6 Nr. 4 (Barokk kollektív rend)',
        roleBadge: 'Concertino a ripieno közösségében',
        scholarlyNote:
          'A barokk zenei világkép középpontjában még nem a magányos hős, hanem az összehangolt, céhes rend áll. Corelli római concerto grossóiban a háromfős kamaraszólista-csoport (concertino: két hegedű és cselló) finoman kiemelkedik ugyan a nagy vonóskar (ripieno) hangzásából, de a két réteg egyetlen közös barokk harmóniai és társadalmi rendben lélegzik (Iryna Grebneva, 2018).',
        laymanNote:
          'Itt még nincs egyetlen színpadi szupersztár: a három vezető vonós (concertino) olyan természetesen beszélget a nagy zenekarral (ripieno), mint egy közös római ünnepségen, ahol mindenki a harmónia egészét szolgálja.',
        composerId: 'corelli',
        workId: 'corelli-op6-4',
        conceptId: 'node-concerto-grosso-pastorale',
        citationId: 'grebneva-2018',
        connectionToNext: {
          relationBadge: 'Csoportos concertino -> az első szólóhegedű kilépése',
          bridgeFact:
            'Két évtizeddel később Velencében Antonio Vivaldi (és Németországban Telemann a barokk clarino-trombitával) már egyetlen szólóhangszert állított szembe a visszatérő zenekari refrénnel.',
        },
      },
      {
        id: 'cs-vivaldi-seasons',
        order: 2,
        yearOrPeriod: '1725',
        title: 'Antonio Vivaldi: A négy évszak (Az első szólóhegedű kilépése)',
        roleBadge: 'Ritornell és szólóepizód',
        scholarlyNote:
          'Vivaldi 1725-ben kiadott A négy évszak ciklusában (a barokk szólóverseny egyidejű német párhuzamával, Telemann D-dúr trombitaversenyével együtt) megszilárdítja a háromtételes szólóversenyművet és a ritornell-formát (Michael Talbot, 2000). A szólóhegedű itt már virtuóz viharokat, madárdalt és jégszelet fest egyedül, de az állandóan visszatérő zenekari refrén (ritornell) mindig visszahívja a barokk kozmosz közös rendjébe.',
        laymanNote:
          'Vivaldinál már kilép az első bátor hegedűs a zenekar elé, hogy viharokat, ugató kutyát és nyári záport fessen egyedül, de a zenekar visszatérő dallama még mindig biztos keretben tartja a történetet.',
        composerId: 'vivaldi',
        workId: 'vivaldi-four-seasons',
        conceptId: 'node-baroque-ritornello-program-music',
        citationId: 'talbot-2000',
        connectionToNext: {
          relationBadge: 'Barokk ritornell-rend -> a felvilágosodás önálló egyénisége',
          bridgeFact:
            'Hatvan évvel később, egyetlen évvel Immanuel Kant 1784-es „Mi a felvilágosodás?” esszéje után Bécsben Mozart már öntudatos, a zenekarral vitázó és egyedül kérdező főhőssé tette a zongoraszólistát.',
        },
      },
      {
        id: 'cs-mozart-pc20',
        order: 3,
        yearOrPeriod: '1785',
        title:
          'W. A. Mozart: 20. (d-moll) zongoraverseny, K. 466 (Felvilágosodás és a magányos kadencia)',
        roleBadge: 'Kettős expozíció és kanti autonómia',
        scholarlyNote:
          'Alig hónapokkal Immanuel Kant 1784-es „Mi a felvilágosodás?” („Sapere aude!”) autonómiakiáltványa után (William Bristow, 2023) Mozart 1785 februárjában a bécsi polgári koncertteremben megteremtette a modern szólista-individuumot. A kettős expozícióban a zongora nem ismétli meg a zenekar sötét d-moll témáját, hanem önálló, kérdező hangon felel, a feszült I6/4 megállásnál pedig a zenekar elhallgat, hogy a szólista a magányos kadenciában rögtönözve álljon ki magáért (Omer Maliniak, 2025). Mivel Mozart kadenciái nem maradtak fenn, Beethoven (WoO 58) és Clara Schumann későbbi kadenciái évszázados alkotói párbeszédet nyitottak (Christian Thomas Leitmeir, 2023).',
        laymanNote:
          'Ez a nagy fordulópont! 1785-ben Bécsben Mozart zongoristája már nem udvari szolgáló: saját, független dallammal válaszol a sötét zenekarnak, a kadenciánál pedig teljesen elcsendesedik a terem, és egyetlen ember viszi tovább a drámát.',
        composerId: 'mozart',
        performerId: 'emanuel-ax',
        workId: 'mozart-piano-concerto-20',
        conceptId: 'node-concerto-double-exposition-cadenza',
        citationId: 'maliniak-2025',
        connectionToNext: {
          relationBadge: 'Felvilágosult párbeszéd -> a romantikus zsenikultusz kirobbanása',
          bridgeFact:
            'A 19. század elején Kant 1790-es esztétikájának „eredeti zseni” eszménye és Lord Byron lázadó magánya Niccolò Paganini hegedűjén démoni, kíséret nélküli szupervirtuozitássá robbant.',
        },
      },
      {
        id: 'cs-paganini-cap24',
        order: 4,
        yearOrPeriod: '1802 - 1820',
        title:
          'Niccolò Paganini: 24. (a-moll) caprice, op. 1 Nr. 24 (A romantikus zsenikultusz)',
        roleBadge: 'Kíséret nélküli hipervirtuozitás',
        scholarlyNote:
          'Immanuel Kant 1790-es „Az ítélőerő kritikája” című művében megfogalmazott szabályalkotó zseni-eszme és a byroni romantikus hős ideálja Paganini 1820-ban kiadott 24. caprice-ában válik teljes színpadi valósággá (Hannah Ginsborg, 2022; Wenli Zhou, 2012). Zenekari kíséret nélkül, egyetlen szólóhegedűn sűríti össze az oktávokat, kettős- és hármasfogásokat, extrém fekvésváltásokat és a balkezes pizzicatót: kortársai az „ördögi alku” mítoszával próbálták megmagyarázni az emberfelettinek tűnő magányos teljesítményt.',
        laymanNote:
          'Itt már nincs is zenekar a háttérben: egyetlen magányos hegedűs áll a színpadon, aki két kézzel, pengetve és vonózva egyszerre egész tűzijátékot robbant ki! Paganini volt az első igazi zenei szupersztár, akiről az emberek azt suttogták, hogy az ördöggel kötött alkut.',
        composerId: 'paganini',
        performerId: 'hilary-hahn',
        workId: 'paganini-caprice-24',
        conceptId: 'node-virtuosity-soloist-individualism',
        citationId: 'zhou-2012',
        connectionToNext: {
          relationBadge: 'Hegedű-mítosz -> a szólóest (recital) és a Lisztománia születése',
          bridgeFact:
            '1832. április 20-án Párizsban a húszéves Liszt Ferenc hallotta Paganinit játszani, és elhatározta, hogy „a zongora Paganinijévé” válik, örökre megteremtve a modern szólókoncert rituáléját.',
        },
      },
      {
        id: 'cs-liszt-recital',
        order: 5,
        yearOrPeriod: '1832 - 1853',
        title:
          'Liszt Ferenc: a szólóest (1840) feltalálása, a Lisztománia és a h-moll szonáta',
        roleBadge: 'A modern pódiumhős rituáléja',
        scholarlyNote:
          'Paganini 1832. április 20-i párizsi koncertjének sokkszerű hatása után Liszt Ferenc 1840-ben Londonban feltalálta a modern szólóestet (recital): először adott egész estés hangversenyt egyedül, kotta nélkül, oldalra fordított zongorával, hogy a közönség láthassa az arcát és a kezeit. A közönség rajongására Heinrich Heine 1844-ben alkotta meg a „Lisztománia” szót (Hannah Ginsborg, 2022). Miközben a Totentanz versenymű-parafrázisa a démoni virtuozitást vitte tovább, az 1853-as h-moll szonáta egyetlen megszakítás nélküli zongoradrámába sűrítette a romantikus egyén belső küzdelmét.',
        laymanNote:
          'Ma természetesnek vesszük, hogy egy zongorista egyedül, kotta nélkül, oldalról láthatóan ül a színpadon, pedig ezt Liszt Ferenc találta ki 1840-ben Londonban! Rajongói úgy megőrültek érte, mint később a rocksztárokért: innen ered a híres Lisztománia.',
        composerId: 'liszt',
        workId: 'liszt-sonata-bminor',
        conceptId: 'node-virtuosity-soloist-individualism',
        citationId: 'ginsborg-sep-kant-aesthetics',
        connectionToNext: {
          relationBadge: 'Hódító romantikus zseni -> a századvég sebezhető, gyászoló szubjektuma',
          bridgeFact:
            'A 19. század végén, pontosan Freud és Breuer 1895-ös „Tanulmányok a hisztériáról” című könyvének évében a hódító hős helyébe a gyászoló, emlékekbe mélyedő, sebezhető egyén lépett.',
        },
      },
      {
        id: 'cs-dvorak-cello',
        order: 6,
        yearOrPeriod: '1894 - 1895',
        title:
          'Antonín Dvořák: h-moll csellóverseny, op. 104 (A sebezhető századvégi szubjektum)',
        roleBadge: 'Befelé forduló vallomás és gyász',
        scholarlyNote:
          'Az 1895-ös év (amelyben Bécsben Sigmund Freud és Josef Breuer kiadta a „Tanulmányok a hisztériáról” kötetet) a versenymű történetében is mély fordulatot hozott. Dvořák h-moll csellóversenyében a szólista már nem külsőséges diadalt hajszol: elutasítja a hagyományos kadencia-parádét, a II. tételbe és a Josefina Kaunitzová 1895. májusi halála után átdolgozott finálékódába pedig beleszövi szerelme kedvenc dalát, a „Lasst mich allein” („Hagyj egyedül”, op. 82/1) dallamát (Zhuojun Bian, 2017).',
        laymanNote:
          'Dvořáknál a szólista leveszi a csillogó páncélt: a finálé végén a nagy tűzijáték helyett megáll az idő, a szólócselló és a koncertmester hegedűje csendben elbúcsúzik a halott Josefinától. A hős itt már esendő, gyászoló ember.',
        composerId: 'dvorak',
        performerId: 'anastasia-kobekina',
        workId: 'dvorak-cello-concerto',
        conceptId: 'node-concerto-double-exposition-cadenza',
        citationId: 'bian-2017',
        connectionToNext: {
          relationBadge: 'Századvégi gyász -> 1900, a mélylélektan és a hipnoterápiás gyógyulás',
          bridgeFact:
            'Öt évvel később, 1900-ban, Sigmund Freud „Álomfejtés” című művének megjelenésével egy időben Moszkvában egy orvos hipnoterápiája gyógyította ki a súlyos depresszióból Szergej Rahmanyinovot.',
        },
      },
      {
        id: 'cs-rachmaninoff-pc2',
        order: 7,
        yearOrPeriod: '1900 - 1901',
        title:
          'Szergej Rahmanyinov: 2. (c-moll) zongoraverseny, op. 18 (1900: lélektan és újjászületés)',
        roleBadge: 'Válság, terápia és katarzis',
        scholarlyNote:
          '1900-ban, pontosan Sigmund Freud „Álomfejtés” („Die Traumdeutung”) című könyvének megjelenésekor (Stephen Thornton, 2024) Szergej Rahmanyinov hároméves, alkotói bénultsággal járó depresszióját dr. Nyikolaj Dahl napi moszkvai szuggesztív hipnoterápiája (a francia Bernheim-féle Nancy-iskola módszere) oldotta fel. A gyógyulás gyümölcsét, a 2. zongoraversenyt a zeneszerző „À Monsieur N. Dahl” ajánlással látta el: a nyolc sötét harang-akkordból kibontakozó mű a szorongó c-mollból az E-dúr megnyugváson át ujjongó C-dúr újjászületésig vezeti az egyént (So-Ham Kim Chung, 1988).',
        laymanNote:
          '1900-ban két párhuzamos csoda történt: Bécsben Freud megnyitotta a lélektan új korszakát, Moszkvában pedig dr. Nyikolaj Dahl napi hipnoterápiája visszaadta Rahmanyinov alkotóerejét! A hálából az orvosnak ajánlott mű nyitó harangütéseiben maga a lélek gyógyulása szólal meg.',
        composerId: 'rachmaninoff',
        performerId: 'anna-fedorova',
        workId: 'rachmaninoff-piano-concerto-2',
        conceptId: 'node-russian-bell-prelude-rachmaninoff',
        citationId: 'thornton-iep-freud',
        connectionToNext: {
          relationBadge: 'Koncerttermi virtuóz -> az arénák elektromos gitárhősei',
          bridgeFact:
            'A 20. század második felében Paganini és Liszt karizmatikus pódium-mítosza a hangversenyteremből a fesztiválok és arénák elektromos gitárhőseire szállt át.',
        },
      },
      {
        id: 'cs-guitar-gods',
        order: 8,
        yearOrPeriod: '1967 - 1992',
        title:
          'Az arénák „gitáristenei”: Jimi Hendrix, Carlos Santana, Prince és a Paganini-örökség',
        roleBadge: 'Elektromos kadencia és sztárkultusz',
        scholarlyNote:
          'A 20. századi rockzene szólógitárosa közvetlen esztétikai és technikai örököse a 19. századi hegedű- és zongoravirtuóznak (George Edgar Turner, 2015). Jimi Hendrix 1969-es woodstocki „The Star-Spangled Banner” szólója a visszacsatolással (feedback) politikai kiáltvánnyá tette a magányos kadenciát; Carlos Santana éneklő kitartása (sustain) és latin-afro poliritmiája spirituális szólóhangot teremtett; Prince az 1978-as „For You” debütáló albumán 27 hangszeren mindent egyedül rögzített és produkált, 1992-es londoni (Earls Court) „Purple Rain” szólójával pedig a totális színpadi szuverenitást testesítette meg (Rupert Till, 2010), miközben Eddie Van Halen („Eruption”) és Yngwie Malmsteen közvetlenül Paganini-technikákat ültetett elektromos gitárra.',
        laymanNote:
          'Ha Woodstockban Jimi Hendrix gitárját, Santana éneklő hangját vagy Prince londoni Purple Rain-szólóját nézed (lentebb mindhármat elindíthatod!), pontosan Paganini és Liszt 20. századi örököseit látod! Prince már 1978-as első lemezén 27 hangszeren mindent egyedül játszott fel: itt ér csúcsra a szuverén művész.',
        conceptId: 'node-virtuosity-soloist-individualism',
        citationId: 'turner-2015',
        connectionToNext: {
          relationBadge: 'Stadionszínpad -> a 21. századi demokratizált hálószoba-szólóest',
          bridgeFact:
            'A 21. században az internet eltörölte az impresszáriók és lemezkiadók kapuőri szerepét: a hipervirtuóz immár egyetlen hálószobából, közvetlenül szólít meg milliókat.',
        },
      },
      {
        id: 'cs-bedroom-virtuoso-mgf',
        order: 9,
        yearOrPeriod: '2022',
        title:
          'A 21. századi hálószoba-virtuóz: Manuel Gardner Fernandes - Age (Muszorgszkij nyomán)',
        roleBadge: 'Demokratizált digitális szólóest',
        scholarlyNote:
          'A késő modern hiper-individualizmus új terepe a közvetlen online videó-szólóest: a német kortárs gitárvirtuóz, Manuel Gardner Fernandes (Unprocessed) 2022-es „Age” (Volume II) című darabjában Modeszt Muszorgszkij „Egy kiállítás képei” című klasszikus ciklusának zenei világából merítve egyesíti a klasszikus motívumkultúrát a kétkezes tapping, thumping és perkusszív elektromos gitártechnikával (George Edgar Turner, 2015). Intézményi kapuőrök nélkül, egyetlen szobából, egyetlen hangszerrel ér el milliós globális közönséget.',
        laymanNote:
          'Liszt 1840-es londoni szólóestje ma már egy hálószobában, egyetlen kamera előtt történik! Nézd meg lentebb Manuel Gardner Fernandes kétperces „Age” videóját: Muszorgszkij Egy kiállítás képei örökségéből indul ki, és egyetlen gitáron olyan technikai tűzijátékot varázsol eléd, amitől Paganini is elismerően bólintana.',
        conceptId: 'node-virtuosity-soloist-individualism',
        citationId: 'turner-2015',
        connectionToNext: {
          relationBadge: 'Magányos digitális virtuóz -> élő loopolás és visszatérés a közösségbe',
          bridgeFact:
            'De mi történik az individuum 330 éves spiráljának végén? Egyetlen zenész saját magát loopolva egyszemélyes zenekarrá válik, és újra visszaviszi a hallgatót a közös, eksztatikus kollektív ritmusba.',
        },
      },
      {
        id: 'cs-mezerg-return-collective',
        order: 10,
        yearOrPeriod: '2016 - 2026',
        title:
          'A kör bezárul: Mezerg (Marc Mezergue) és az élő loopolás visszatérése a kollektívbe',
        roleBadge: 'Visszatérés a közösségi ritmusba',
        scholarlyNote:
          'A bordeaux-i konzervatórium egykori növendéke, Marc Mezergue (Mezerg, „PianoBoomBoom”, aki 2017-ben pianínót vontatva stoppolt el Bordeaux-ból a budapesti Sziget Fesztiválra) váratlan kommunitárius fordulattal zárja be a 330 éves kört (Daniel Bell, 2024). Kezeivel egyszerre játszik akusztikus zongorán, szintetizátoron és érintés nélküli thereminen, lábaival lábdobot és ritmust üt, miközben élőben mintázza és loopolja saját játékát: a Liszt-féle magányos pódium-virtuóz így egyszerre lesz egyszemélyes zenekar és közösségi táncklub-motor, visszakapcsolva az individuumot a kollektív élménybe.',
        laymanNote:
          'Így zárul be a 330 éves spirál! Mezerg (aki 2017-ben még egy pianínót is magával húzva stoppolt el a budapesti Sziget Fesztiválra) egyszerre zongorázik, a levegőben intve thereminen játszik, lábbal dobol és élőben loopolja önmagát: a magányos virtuóz itt nem elzárkózik, hanem újra közös táncba és közösségbe hív mindenkit!',
        conceptId: 'node-virtuosity-soloist-individualism',
        citationId: 'bell-sep-communitarianism',
      },
    ],
    comparisonTableTitle:
      'A szólista és az individuum 330 éves útja (1690 - 2026)',
    comparisonConnectionColumnLabel:
      'Filozófiai, társadalmi és lélektani párhuzam',
    comparisonTable: [
      {
        artist: 'Arcangelo Corelli',
        workOrAlbum: 'D-dúr concerto grosso, op. 6 Nr. 4',
        year: '1690 - 1714',
        connection:
          'Barokk kollektív rend: a 3 tagú concertino a ripieno közösségébe ágyazva, céhes-udvari harmóniában szólal meg',
        genre: 'Barokk concerto grosso',
      },
      {
        artist: 'Antonio Vivaldi',
        workOrAlbum: 'A négy évszak, op. 8',
        year: '1725',
        connection:
          'Az első szólóhegedű kilépése a ritornell rendjéből (Telemann barokk clarino-trombitaversenyével párhuzamosan)',
        genre: 'Barokk szólóverseny',
      },
      {
        artist: 'Wolfgang Amadeus Mozart',
        workOrAlbum: '20. (d-moll) zongoraverseny, K. 466',
        year: '1785',
        connection:
          'Felvilágosodás és Kant 1784-es „Sapere aude!” autonómiája: kettős expozíció, önálló szólóhang és magányos kadencia (Beethoven WoO 58, Clara Schumann)',
        genre: 'Bécsi klasszikus zongoraverseny',
      },
      {
        artist: 'Niccolò Paganini',
        workOrAlbum: '24. (a-moll) caprice, op. 1 Nr. 24',
        year: '1802 - 1820',
        connection:
          'Romantikus zsenikultusz (Kant 1790, Byron): kíséret nélküli hipervirtuozitás, balkezes pizzicato és az „ördögi alku” mítosza',
        genre: 'Romantikus szólóhegedű-variáció',
      },
      {
        artist: 'Liszt Ferenc',
        workOrAlbum: 'Londoni szólóest (recital) és h-moll szonáta',
        year: '1832 - 1853',
        connection:
          '1832-es Paganini-élmény -> 1840-es londoni szólóest (oldalra fordított zongora, kotta nélküli játék) és Heine 1844-es „Lisztománia” jelensége',
        genre: 'Romantikus szólózongora / recital',
      },
      {
        artist: 'Antonín Dvořák',
        workOrAlbum: 'h-moll csellóverseny, op. 104',
        year: '1894 - 1895',
        connection:
          '1895 (Freud és Breuer: Tanulmányok a hisztériáról): sebezhető, gyászoló, befelé forduló szubjektum és a „Lasst mich allein” búcsúidézet',
        genre: 'Késő romantikus csellóverseny',
      },
      {
        artist: 'Szergej Rahmanyinov',
        workOrAlbum: '2. (c-moll) zongoraverseny, op. 18',
        year: '1900 - 1901',
        connection:
          '1900 (Freud: Álomfejtés és dr. Nyikolaj Dahl napi moszkvai hipnoterápiája): alkotói válságból gyógyulás, „À Monsieur N. Dahl” ajánlás',
        genre: 'Késő romantikus zongoraverseny',
      },
      {
        artist: 'Jimi Hendrix / Carlos Santana / Prince',
        workOrAlbum:
          'Woodstock (1969) / Black Magic Woman / For You (1978) & Purple Rain (1992)',
        year: '1967 - 1992',
        connection:
          'Paganini-örökség az arénákban: elektromos feedback-kadencia, éneklő sustain, Prince 27 hangszeres stúdió-autonómiája és karizmatikus pódiumkultusz',
        genre: 'Rock / funk / elektromos gitár',
      },
      {
        artist: 'Manuel Gardner Fernandes',
        workOrAlbum: 'Age (Volume II, Muszorgszkij nyomán)',
        year: '2022',
        connection:
          'Késő modern hálószoba-virtuóz és demokratizált digitális szólóest: Muszorgszkij Egy kiállítás képei öröksége kapuőrök nélkül, millióknak',
        genre: 'Kortárs progresszív szólógitár',
      },
      {
        artist: 'Mezerg (Marc Mezergue)',
        workOrAlbum: 'WELCOME THEREMIN / PianoBoomBoom',
        year: '2016 - 2026',
        connection:
          'Kommunitárius fordulat: élő loopolás zongorával, thereminnel és lábdobbal, amely a magányos virtuózt visszavezeti a kollektív táncritmusba',
        genre: 'Egyszemélyes élő elektronika',
      },
    ],
    scholarlyFootnotes: [
      '1. Kant (1784/1790) és a K. 466 kadencia-hagyománya: Immanuel Kant „Mi a felvilágosodás?” (1784; William Bristow, 2023) és „Az ítélőerő kritikája” (1790; Hannah Ginsborg, 2022) nem közvetlen zenei tankönyvei voltak Mozartnak vagy Paganininek, hanem annak a közös európai eszmetörténeti fordulatnak a filozófiai tükrei, amelyben a szólista önálló szubjektummá vált. Mozart K. 466-os saját kadenciái elvesztek, ezért Beethoven (WoO 58) és Clara Schumann kadenciái többgenerációs szerzői válaszokként élnek tovább (Christian Thomas Leitmeir, 2023; Omer Maliniak, 2025).',
      '2. A Paganini-féle „ördögi alku” mítosza és a rockgitár technikai folytonossága: A 19. századi sajtó és anekdotakincs démonizálta Paganini játékát, valójában azonban fegyelmezett hegedűtechnikai újításokról (kettős- és hármasfogások, balkezes pizzicato, extrém fekvésváltások) van szó. George Edgar Turner (2015) elemzése rámutat, hogy a 20. századi elektromos gitárhősök (Jimi Hendrixtől Eddie Van Halenen át Yngwie Malmsteenig) egyszerre örökölték meg ezt a technikai határátlépést és a romantikus színpadi hőskultuszt.',
      '3. Dr. Nyikolaj Dahl hipnoterápiája vs. Sigmund Freud pszichoanalízise (1900): Tudománytörténeti pontosságként rögzítendő, hogy dr. Nyikolaj Dahl nem freudi pszichoanalízist, hanem a francia Nancy-iskola (Hippolyte Bernheim) szuggesztív hipnoterápiáját alkalmazta Rahmanyinovnál 1900 tavaszán (So-Ham Kim Chung, 1988). Freud 1900-as „Álomfejtés” című művével való párhuzam (Stephen Thornton, 2024) így nem iskolaazonosságot, hanem a századfordulós lélektani fordulat egyidejűségét mutatja meg.',
      '4. A totális egyéni autonómiától a kollektív visszacsatolásig: Prince 1978-as „For You” albumának 27 hangszeres egyszemélyes rögzítése (Rupert Till, 2010) és Manuel Gardner Fernandes 2022-es hálószobai szólóestje az individuális művészi szuverenitás két modern csúcspontja, míg Mezerg (Marc Mezergue) valós idejű loopolása (zongora, theremin, lábdob) a 330 éves spirál végén a kommunitárius visszatérés (Daniel Bell, 2024) hangzó példájaként újra közösségi táncélménnyé formálja a szólóvirtuozitást.',
    ],
    relatedVideoIds: [
      'vid-hendrix-woodstock-anthem',
      'vid-santana-live-black-magic',
      'vid-prince-purple-rain-london',
      'vid-manuel-gardner-fernandes-age',
      'vid-mezerg-welcome-theremin',
    ],
  },
  {
    id: 'lineage-symphonic-storytelling',
    kicker: '16. Programzene, filmzene és interaktivitás',
    title:
      'Szimfonikus mesemondás: programzenétől a filmzenéig és az interaktív világokig',
    eraSpan: '1725 - 2026',
    thesis:
      '„Tud-e a zene történetet mesélni szavak nélkül?” Ez a 300 éves zeneesztétikai és dramaturgiai ív a barokk affektustantól és Beethoven 1808-as Pastorale-elvétől („inkább érzelemkifejezés, mint hangfestés”) vezet a 19. század nagy romantikus vitájáig (Eduard Hanslick 1854-es „hangzó, mozgó formák” abszolút zene-formalizmusa szemben Berlioz idée fixe-ével, Liszt szimfonikus költeményével és Wagner pszichológiai vezérmotívumaival), majd Smetana, Muszorgszkij-Ravel, Richard Strauss és Gustav Holst nagyzenekari vízióin át a hollywoodi szimfonikus filmzenéig (Korngold, Morricone, John Williams, Howard Shore, Hans Zimmer) és a 21. századi adaptív, valós időben reagáló videójáték-zenekarig (Austin Wintory, Koji Kondo, Nobuo Uematsu).',
    laymanGuide:
      'Képes egy nagyzenekar egész filmeket, tájakat, sőt interaktív világokat elmesélni egyetlen kimondott szó nélkül? Ebben a 10 állomásos hatásláncban végigkövetheted a zenetörténet egyik legizgalmasabb kérdését: Vivaldi szonettekkel kísért évszakaitól Berlioz 1830-as romantikus thrillerjén, a nagy 19. századi esztétikai vitán, Smetana Moldváján, Muszorgszkij festményein, Richard Strauss mozi-vágásain és Holst A bolygók című űr-szvitjén át egészen John Williams Star Wars-világáig, Howard Shore-ig, Hans Zimmerig és a modern szimfonikus videójáték-zenékig!',
    steps: [
      {
        id: 'ss-vivaldi',
        order: 1,
        yearOrPeriod: '1725',
        title:
          'Antonio Vivaldi: A négy évszak (Barokk affektustan és kottába nyomtatott szonettek)',
        roleBadge: 'Barokk programmatikus hangfestés',
        scholarlyNote:
          'A kérdésre, hogy képes-e a hangszeres zene konkrét képeket és jeleneteket elmesélni, Antonio Vivaldi 1725-ös A négy évszak című ciklusa adott korszakos barokk választ (Michael Talbot, 2000). A partitúrába nyomtatott négy szonett sorait betűjelekkel közvetlenül a kotta ütemeihez rendelte: madárcsicsergés, patakcsobogás, brácsán ugató pásztorkutya, nyári vihar és téli fogvacogás szólal meg a ritornell-forma szigorú zenei rendjén belül, a barokk affektustan retorikai jelrendszerével.',
        laymanNote:
          'Már háromszáz éve is létezett „vászon nélküli mozi”: Vivaldi négy rövid verset nyomtatott a hegedűkotta fölé, hogy pontosan tudd, mikor ugat a brácsa-kutya, mikor csap le a nyári zivatar, és mikor csúsznak meg a korcsolyázók a téli jégen!',
        composerId: 'vivaldi',
        performerId: 'janine-jansen',
        workId: 'vivaldi-four-seasons',
        conceptId: 'node-baroque-ritornello-program-music',
        citationId: 'talbot-2000',
        connectionToNext: {
          relationBadge: 'Beethoven 1808-as Pastorale-elve -> Berlioz romantikus drámája',
          bridgeFact:
            'Beethoven 1808-as VI. („Pastorale”) szimfóniája még óvatosan hangsúlyozta, hogy zenéje „inkább érzelemkifejezés, mint hangfestés”, ám huszonkét évvel később Párizsban a 26 éves Hector Berlioz nyomtatott történettel és visszatérő szerelmi karaktertémával áttörte ezt a határt.',
        },
      },
      {
        id: 'ss-berlioz',
        order: 2,
        yearOrPeriod: '1830',
        title:
          'Hector Berlioz: Fantasztikus szimfónia, op. 14 (Az idée fixe és a nyomtatott program)',
        roleBadge: 'Idée fixe és szimfonikus thriller',
        scholarlyNote:
          'Három évvel Beethoven halála után Hector Berlioz az 1830-as Fantasztikus szimfóniában túllépett a Pastorale-elvén: a koncertteremben szétosztott irodalmi programlap egy művész ópiumvízióit mondja el, életrajzi gyökerét Harriet Smithson színésznő iránti rajongása adta (Hope Salmonson, 2019). A mű szerkezeti áttörése az idée fixe („rögeszme”) technikája, amely egyetlen dallamot tesz mind az öt tételen át alakuló karaktertémává, miközben a két hárfa, a kulisszák mögüli oboa, a négy üstdobos mennydörgése és az V. tétel col legno boszorkányszombatja új hangszerelési nyelvet teremt (Mario Santoso, 2023).',
        laymanNote:
          '1830-ban Párizsban Berlioz feltalálta a szimfonikus főcímdalt: az „idée fixe” szerelmi dallam minden tételben új jelmezben tér vissza, a fényűző keringő-báltól a guillotine-csapáson át egészen a csontváz-kopogásos boszorkányszombatig!',
        composerId: 'berlioz',
        performerId: 'andres-orozco-estrada',
        workId: 'berlioz-symphonie-fantastique',
        conceptId: 'node-program-vs-absolute-music',
        citationId: 'salmonson-2019',
        connectionToNext: {
          relationBadge: 'Programzenei forradalom -> a 19. század nagy esztétikai vitája',
          bridgeFact:
            'Berlioz és Liszt programzenei áttörése kirobbantotta a zenetörténet leghíresebb filozófiai vitáját: Eduard Hanslick 1854-ben kiáltványban támadta a „történetmesélő” zenét, miközben Wagner a Trisztánban tökélyre vitte a pszichológiai vezérmotívumot.',
        },
      },
      {
        id: 'ss-hanslick-wagner',
        order: 3,
        yearOrPeriod: '1854 - 1859',
        title:
          'A nagy esztétikai vita és a vezérmotívum: Hanslick vs. Liszt és Wagner (Trisztán)',
        roleBadge: 'Abszolút zene vs. Leitmotiv-háló',
        scholarlyNote:
          '1854-ben Bécsben Eduard Hanslick „A zenei szépről” (Vom Musikalisch-Schönen) című alapművében megfogalmazta az abszolút zene formalista tézisét: a zene tartalma kizárólag „hangzó, mozgó formák” (tönend bewegte Formen) rendszere, nem külső történetek illusztrálása (Attila Fodor, 2011; Gavin S. K. Lee, 2023; Andrew Kania, 2017). Ezzel szemben Liszt Ferenc a weimari szimfonikus költeményekben, Richard Wagner pedig az 1859-ben befejezett Trisztán és Izoldában megalkotta a modern szimfonikus elbeszélés motorját: az egymással kombinálható, harmóniailag átalakítható vezérmotívumok (Leitmotiv) pszichológiai hálóját, amelyben maga a zenekar mondja ki a kimondatlan belső tudattalant.',
        laymanNote:
          'Itt csapott össze két világnézet! Eduard Hanslick szerint a zene csak önmagáról, tiszta hangzó formákról szólhat. Liszt és Wagner viszont bebizonyította, hogy a visszatérő „vezérmotívumokkal” (mint a Trisztán sóvárgó akkordja) a zenekar mélyebb lelki drámát tud elmesélni, mint bármilyen párbeszéd!',
        composerId: 'wagner',
        performerId: 'daniel-barenboim',
        workId: 'wagner-tristan',
        conceptId: 'node-program-vs-absolute-music',
        citationId: 'fodor-2011',
        connectionToNext: {
          relationBadge: 'Szimfonikus költemény és vezérmotívum -> nemzeti tájfestés',
          bridgeFact:
            'Liszt weimari szimfonikus költemény-modelljét Bedřich Smetana Prágában mindenki számára azonnal hallható földrajzi és nemzeti utazássá nemesítette.',
        },
      },
      {
        id: 'ss-smetana',
        order: 4,
        yearOrPeriod: '1874',
        title:
          'Bedřich Smetana: Moldva (Vltava) a Hazám ciklusból (Földrajzi és nemzeti elbeszélés)',
        roleBadge: '9 hallható folyó-epizód',
        scholarlyNote:
          'Alig néhány héttel teljes megsüketülése után, 1874 őszén Smetana tizenkilenc nap alatt komponálta meg a Moldvát (Vltava), amely a programzene és a szigorú zenei forma megbékélésének mintapéldája (Klaus Döge, 2018). A Šumava-hegység két forrásától (fuvolák és klarinétok) az erdei vadászaton, a 2/4-es falusi polkán, az Asz-dúr holdfényes tündértáncon és a Szent János-zuhatagon át a Vyšehrad fellegváráig 9 egymásba fűzött tájképet hallunk, miközben a művet kőkemény rondószerű visszatérési rend és az e-moll -> E-dúr tematikus transzformáció tartja össze.',
        laymanNote:
          'Teljes siketségben, mindössze 19 nap alatt született meg ez a varázslatos zenei folyótérkép! Becsukott szemmel is végigkövetheted a 9 jelenetet a két csobogó forrástól a vadászkürtökön, a falusi lakodalom polkáján és a holdfényes vízen át egészen Prága büszke váráig.',
        composerId: 'smetana',
        performerId: 'bychkov',
        workId: 'smetana-moldau',
        conceptId: 'node-program-vs-absolute-music',
        citationId: 'doge-2018',
        connectionToNext: {
          relationBadge: 'Folyó-tájképtől a képzőművészeti kiállítóteremig',
          bridgeFact:
            'Ugyanabban az 1874-es évben Szentpéterváron Modeszt Muszorgszkij egy valós festménykiállítás képeit fűzte zenei sétává, amelyet Maurice Ravel 1922-ben szimfonikus kameramozgássá hangszerelt.',
        },
      },
      {
        id: 'ss-mussorgsky',
        order: 5,
        yearOrPeriod: '1874 / 1922',
        title:
          'Muszorgszkij - Ravel: Egy kiállítás képei (Festmények és a Promenade kameramozgása)',
        roleBadge: 'Vizuális galéria és hangszín-vágás',
        scholarlyNote:
          'A romantikus esztétika összművészeti törekvésének (Keren Gorodeisky, 2016) egyik legzseniálisabb alkotása Muszorgszkij 1874-es zongoraciklusa és Maurice Ravel 1922-es zenekari hangszerelése. Viktor Hartmann építész-festő képei között a visszatérő, váltakozó 5/4 - 6/4-es Séta (Promenade) tétel tölti be a látogató (és egyben a későbbi filmkamera) szerepét: minden új kép előtt megváltozik a Séta hangulata és hangszíne, a szaxofonos Ódon várkastélytól a kijevi Nagykapu harangzúgásáig.',
        laymanNote:
          'Képzeld el, hogy a Séta (Promenade) trombitadallama a kamera, amely egyik festménytől a másikig sétál veled egy kiállításon! Ravel minden képhez más hangszer-színt választott, így a gnómoktól a csibék táncán át a hatalmas kijevi kapuig minden jelenet szinte megelevenedik előtted.',
        composerId: 'mussorgsky',
        performerId: 'solti',
        workId: 'mussorgsky-pictures',
        conceptId: 'node-orchestration-promenade-pictures',
        citationId: 'gorodeisky-2016',
        connectionToNext: {
          relationBadge: 'Statikus képtár -> mozgóképes vágástechnika (1895!)',
          bridgeFact:
            '1895-ben, pontosan a Lumière fivérek első párizsi mozielőadásának évében Richard Strauss már filmvágás-szerű gyors jelenetváltásokkal és közelképekkel telítette a szimfonikus költeményt.',
        },
      },
      {
        id: 'ss-strauss',
        order: 6,
        yearOrPeriod: '1895 - 1896',
        title:
          'Richard Strauss: Till Eulenspiegel vidám csínyjei és Imígyen szóla Zarathustra',
        roleBadge: 'A szimfonikus költemény csúcsa',
        scholarlyNote:
          '1895 novemberében, a Lumière-mozi születésének évében bemutatott Till Eulenspiegel (op. 28) és az 1896-os Imígyen szóla Zarathustra (op. 30) a programzene technikai csúcspontja (Bianca Teodora Băilă, 2024). Strauss mesterien ötvözi a szigorú klasszikus rondóformát a filmvágásszerű gyors kontrasztokkal: a kürt és az Esz-klarinét csibész-motívumai piactéri káoszba, üldözéses jelenetbe, bírósági ítéletbe és akasztófa-kattanásba futnak bele, míg a Zarathustra kozmikus napkelte-nyitányát Stanley Kubrick 1968-ban a 2001: Űrodüsszeia ikonikus moziképévé emelte.',
        laymanNote:
          '1895-ben, pontosan akkor, amikor Párizsban megszületett a mozi, Richard Strauss már kész „zenekari animációs filmet” írt! A Till Eulenspiegelben hallod a csibész nevetését, a piaci felfordulást és az üldözést, a Zarathustra híres napkeltéje pedig később a 2001: Űrodüsszeia révén örökre összeforrt a mozival.',
        composerId: 'richard-strauss',
        performerId: 'sebastian-weigle',
        workId: 'strauss-till-eulenspiegel',
        conceptId: 'node-program-vs-absolute-music',
        citationId: 'baila-2024',
        connectionToNext: {
          relationBadge: 'Késő romantikus költemény -> a 20. századi űr- és csatazene forráskódja',
          bridgeFact:
            'Alig két évtizeddel később Londonban Gustav Holst asztrológiai karakterszvitjével megalkotta azt a ritmikai és hangszínbeli nyelvet, amelyből évtizedekkel később a modern epikus és sci-fi filmzene kinőtt.',
        },
      },
      {
        id: 'ss-holst',
        order: 7,
        yearOrPeriod: '1914 - 1916',
        title:
          'Gustav Holst: A bolygók (The Planets), op. 32 (Az epikus és sci-fi filmzene forráskódja)',
        roleBadge: '5/4-es gépezet és csillagközi fade-out',
        scholarlyNote:
          'Gustav Holst héttételes karakterszvitje (1914 - 1916) nem csillagászati leírás, hanem hét emberi-asztrológiai lelki archetípus nagyszabású zenekari freskója (E. J. Veenstra, 2017). A Mars 5/4-es col legno és üstdob-ostinatója a súrlódó G - Desz - C rézfúvósaival, a Merkúr bitonális szikrázása, a Jupiter ünnepi himnusza és a Neptunusz ajtóbecsukással a csöndbe halkuló (fade-out), színpadon kívüli női kara a 20. századi filmzene- és játékzene-szerzők kimeríthetetlen hangszerelési tankönyve lett.',
        laymanNote:
          'Ha elindítod a Mars első percét, rögtön leesik az állad: ebből a könyörtelen, 5/4-es háborús ritmusból és a Neptunusz űrbéli, csöndbe olvadó kórusából tanulta meg egész Hollywood, hogyan hangzik a világűr és a nagy csillagközi csata!',
        composerId: 'holst',
        performerId: 'hugh-wolff',
        workId: 'holst-planets',
        conceptId: 'node-film-leitmotif-adaptive-scoring',
        citationId: 'veenstra-2017',
        connectionToNext: {
          relationBadge: 'Európai szimfonizmus és Holst -> Hollywood aranykora és reneszánsza',
          bridgeFact:
            'A Bécsből és Európából Hollywoodba menekült mesterek (Korngold, Steiner) szimfonikus nyelvéből és Ennio Morricone merész hangszín-minimalizmusából született meg 1977-ben John Williams nagy vezérmotívum-reneszánsza.',
        },
      },
      {
        id: 'ss-hollywood-williams',
        order: 8,
        yearOrPeriod: '1935 - 1980',
        title:
          'Bécsből Hollywoodba: Korngold, Morricone és John Williams (Star Wars-szvit)',
        roleBadge: 'Vezérmotívum-szimfónia a moziban',
        scholarlyNote:
          'A klasszikus hollywoodi filmzenét bécsi késő romantikus operamesterek (Erich Wolfgang Korngold, Max Steiner) alapozták meg, míg az 1960-as években Ennio Morricone (Volt egyszer egy Vadnyugat, 1968) bebizonyította, hogy egyetlen harmonika-motívum és szöveg nélküli szoprán-vokalíz is képes mitikus drámát hordozni. Amikor 1977-ben John Williams a London Symphony Orchestra élén megalkotta a Star Wars partitúráját, a szintetizátor-divattal szemben teljes pompájában feltámasztotta a wagneri-holsti vezérmotívum-szimfóniát: a neo-riemanni kromatikus terckapcsolatokkal (g-moll -> esz-moll a Birodalmi indulóban) és pontos szemiotikai karakter-topikusokkal (Luke, Leia, Vader, Yoda, az Erő) valódi szöveg nélküli modern operát írt (Frank Lehman, 2013; Giancarlo Lisi, 2026).',
        laymanNote:
          '1977-ben John Williams visszahozta a teljes nagyromantikus szimfonikus zenekart a mozikba! A Star Wars-szvitben minden hősnek és sötét erőnek saját, felismerhető témája van, lentebb pedig Ennio Morricone Volt egyszer egy Vadnyugatának lélegzetelállító élő koncertjét is meghallgathatod!',
        composerId: 'john-williams',
        performerId: 'salvatore-di-vittorio',
        workId: 'williams-star-wars-suite',
        conceptId: 'node-film-leitmotif-adaptive-scoring',
        citationId: 'lisi-2026',
        connectionToNext: {
          relationBadge: 'Klasszikus hollywoodi vezérmotívum -> a 21. századi mozi két nagy útja',
          bridgeFact:
            'Az ezredforduló után a szimfonikus filmzene két erőteljes irányba ágazott el: Howard Shore 90 fölötti motívumszövettel vitte tovább Wagner örökségét, míg Hans Zimmer a hangszín, az akusztikai tér és a posztminimalista lüktetés drámáját tette főhőssé.',
        },
      },
      {
        id: 'ss-shore-zimmer',
        order: 9,
        yearOrPeriod: '2001 - 2014',
        title:
          'A modern mozi két útja: Howard Shore (A Gyűrűk Ura) és Hans Zimmer (Interstellar)',
        roleBadge: 'Motívum-kárpit és hangszín-kozmikus tér',
        scholarlyNote:
          'A 21. század elején két karakteres elbeszélő iskola formálta újra a szimfonikus mozizenét (Frank Lehman, 2013). Howard Shore A Gyűrűk Ura-trilógiája (2001 - 2003, lentebb 25 perces élő koncertszvittel) a wagneri Ring léptékében több mint kilencven tematikus motívumot sző kultúránként eltérő hangszínekbe (a Megye kelta fuvolájától Mordor rézfúvósaiig). Hans Zimmer 2014-es Interstellar-partitúrája ezzel szemben a tematikus szövés mellé a templomi nagyorgona, a posztminimalista arpeggio-hurkok és az időmúlás hangszíni katedrálisát állítja középpontba, visszakapcsolódva Bach orgona-örökségéhez és Holst kozmikus tereihez.',
        laymanNote:
          'Hallgasd össze a 21. század két legnagyobb mozi-világépítőjét! Lentebb elindíthatod Howard Shore 25 perces A Gyűrűk Ura koncertszvitjét (ahol minden népnek saját dallamvilága van), itt fent pedig Hans Zimmer Interstellar-orgonáját, amely óraműként lüktető hangtömeggel repít ki a csillagok közé.',
        composerId: 'hans-zimmer',
        performerId: 'anna-lapwood',
        workId: 'zimmer-interstellar',
        conceptId: 'node-film-leitmotif-adaptive-scoring',
        citationId: 'lehman-2013',
        connectionToNext: {
          relationBadge: 'Rögzített moziszalag -> valós időben döntő, adaptív zenekar',
          bridgeFact:
            'Ám a 21. század legmerészebb zenei paradigmaváltása a mozin is túllépett: a videójátékokban a szimfonikus partitúra többé nem rögzített, lineáris idővonal, hanem élő, moduláris rendszer, amely másodpercről másodpercre reagál a játékos döntéseire.',
        },
      },
      {
        id: 'ss-adaptive-games',
        order: 10,
        yearOrPeriod: '2012 - 2026',
        title:
          'Interaktív és adaptív mesélés: szimfonikus videójáték-zene (Austin Wintory, Koji Kondo, Nobuo Uematsu)',
        roleBadge: 'Moduláris, adaptív szimfonikus világok',
        scholarlyNote:
          'A szimfonikus mesemondás legújabb, 21. századi fejezete szakít a rögzített lineáris koncert- és filmszalaggal. Ahogy Sean Atkinson (2019) a játékzenei topikusok (repülés, felfedezés, hősiesség) vizsgálatában és Elizabeth Medina-Gray (2019) a „moduláris simaság” (modular smoothness) elméletében bizonyítja, a modern videójáték-zene párhuzamos rétegekből (vertical remixing) és zökkenőmentesen összekapcsolható zenei blokkokból (horizontal re-sequencing) épít valós időben alkalmazkodó szimfonikus narratívát. Koji Kondo The Legend of Zelda-világa, Nobuo Uematsu Final Fantasy VII romantikus karaktertémái és Austin Wintory 2012-es Journey-partitúrája (az első videójáték-zene, amelyet a legjobb vizuálismédia-partitúra Grammy-díjára jelöltek) bizonyítják, hogy a Berlioz és Wagner által elindított szimfonikus mesemondás ma a világ legnagyobb hangversenytermeiben él tovább.',
        laymanNote:
          'Így lép be a 300 éves szimfonikus mesemondás a 21. századba! Egy videójátékban a zeneszerző nem tudja előre, merre indulsz: a nagyzenekar rétegei valós időben simulnak a döntéseidhez! Nézd meg lentebb Austin Wintory (Journey), Koji Kondo (Zelda) és Nobuo Uematsu (Final Fantasy VII) élő nagyzenekari koncertjeit: pontosan olyan libabőrös szimfonikus költészet, mint Smetana vagy John Williams!',
        conceptId: 'node-film-leitmotif-adaptive-scoring',
        citationId: 'medina-gray-2019',
      },
    ],
    comparisonTableTitle:
      'Szimfonikus mesemondás 300 éve: programzenétől az adaptív játékzenéig (1725 - 2026)',
    comparisonConnectionColumnLabel:
      'Narratív elv, esztétikai keret és zenei eszköz',
    comparisonTable: [
      {
        artist: 'Antonio Vivaldi',
        workOrAlbum: 'A négy évszak, op. 8',
        year: '1725',
        connection:
          'Barokk affektustan és kottába nyomtatott szonettek: szó szerinti természeti hangfestés a ritornell-forma szigorú rendjén belül',
        genre: 'Barokk programmatikus hegedűverseny',
      },
      {
        artist: 'Hector Berlioz',
        workOrAlbum: 'Fantasztikus szimfónia, op. 14',
        year: '1830',
        connection:
          'Túl Beethoven 1808-as Pastorale-elvén: nyomtatott programlap, öt tételen át alakuló idée fixe karaktertéma, kulissza-oboa és col legno boszorkányszombat',
        genre: 'Romantikus programszimfónia',
      },
      {
        artist: 'Eduard Hanslick vs. Liszt és Richard Wagner',
        workOrAlbum: 'Vom Musikalisch-Schönen (1854) / Trisztán és Izolda',
        year: '1854 - 1859',
        connection:
          'A nagy esztétikai vita: Hanslick „hangzó, mozgó formák” (abszolút zene) elve szemben Liszt szimfonikus költeményével és Wagner pszichológiai vezérmotívum-hálójával',
        genre: 'Zeneesztétika / romantikus zenedráma',
      },
      {
        artist: 'Bedřich Smetana',
        workOrAlbum: 'Moldva (Vltava) a Hazám ciklusból',
        year: '1874',
        connection:
          'Földrajzi és nemzeti történetmesélés teljes siketségben: 9 hallható folyó-epizód, amelyet rondószerű forma és e-moll -> E-dúr transzformáció tart össze',
        genre: 'Nemzeti-romantikus szimfonikus költemény',
      },
      {
        artist: 'Muszorgszkij - Ravel',
        workOrAlbum: 'Egy kiállítás képei',
        year: '1874 / 1922',
        connection:
          'Képzőművészeti galéria és a visszatérő Promenade (Séta) keret, amely Ravel hangszerelésében szimfonikus kameramozgássá alakítja a festményeket',
        genre: 'Zongoraciklus / zenekari szvit',
      },
      {
        artist: 'Richard Strauss',
        workOrAlbum: 'Till Eulenspiegel (op. 28) és Zarathustra (op. 30)',
        year: '1895 - 1896',
        connection:
          'A Lumière-mozi születésének évében: filmvágásszerű gyors jelenetváltások, ironikus közelképek és a 2001: Űrodüsszeia kozmikus napkelte-motívuma',
        genre: 'Késő romantikus szimfonikus költemény',
      },
      {
        artist: 'Gustav Holst',
        workOrAlbum: 'A bolygók (The Planets), op. 32',
        year: '1914 - 1916',
        connection:
          'Asztrológiai karakterszvit: a Mars 5/4-es gépesített ostinatója és a Neptunusz ajtóbecsukással csöndbe halkuló (fade-out) kórusa mint a sci-fi filmzene forráskódja',
        genre: '20. századi nagyzenekari szvit',
      },
      {
        artist: 'Korngold / Morricone / John Williams',
        workOrAlbum:
          'Volt egyszer egy Vadnyugat (1968) / Star Wars-szvit (1977 - 1980)',
        year: '1935 - 1980',
        connection:
          'Közép-európai szimfonizmus, Morricone hangszín-drámája és John Williams wagneri-holsti vezérmotívum-reneszánsza neo-riemanni kromatikával',
        genre: 'Szimfonikus filmzene / koncertszvit',
      },
      {
        artist: 'Howard Shore és Hans Zimmer',
        workOrAlbum: 'A Gyűrűk Ura-szvit (2001) / Interstellar-szvit (2014)',
        year: '2001 - 2014',
        connection:
          'A modern mozi két útja: Shore 90+ motívumos mitológiai szövete és Zimmer katedrális-orgonás, posztminimalista textúra-dramaturgiája',
        genre: '21. századi szimfonikus és orgonás filmzene',
      },
      {
        artist: 'Austin Wintory / Koji Kondo / Nobuo Uematsu',
        workOrAlbum: 'Journey (2012) / The Legend of Zelda / Final Fantasy VII',
        year: '2012 - 2026',
        connection:
          'Interaktív, adaptív szimfonikus elbeszélés: moduláris blokkok (horizontal re-sequencing) és dinamikus hangszer-rétegek (vertical remixing) a játékos döntéseire',
        genre: 'Adaptív szimfonikus videójáték-zene',
      },
    ],
    scholarlyFootnotes: [
      '1. Beethoven 1808-as Pastorale-elve és a 19. századi programzene-vita (Hanslick vs. Liszt/Wagner): Beethoven a VI. szimfónia élére írt híres megjegyzésével („Mehr Ausdruck der Empfindung als Mahlerey” - inkább érzelemkifejezés, mint hangfestés) még óvatosan elhatárolódott a szó szerinti természetutánzástól. Eduard Hanslick 1854-es „Vom Musikalisch-Schönen” című műve ezt a formalista hagyományt vitte végletekig („tönend bewegte Formen”; Attila Fodor, 2011; Gavin S. K. Lee, 2023), míg a kortárs zenefilozófia (Andrew Kania, 2017) árnyaltabban mutatja be, hogyan képes a tiszta zenei forma és az irodalmi-szemiotikai jelentés egymást erősíteni.',
      '2. Berlioz életrajzi programja és a szimfonikus forma feszültsége: Hope Salmonson (2019) és Mario Santoso (2023) elemzései rávilágítanak, hogy Berlioz 1830-as Fantasztikus szimfóniájának irodalmi programját maga a szerző is többször módosította, sőt későbbi kiadásaiban megjegyezte, hogy koncerttermi előadáson a programlap elhagyható, ha a tételek címei megmaradnak. A mű tartós erejét nem pusztán a Harriet Smithson-életrajz, hanem az idée fixe szigorúan zenei transzformációja és a hangszerelési találékonyság adja.',
      '3. Holst Marsa, a hollywoodi „temp track” mítosz és John Williams valódi vezérmotívum-művészete: Gyakori internetes leegyszerűsítés, hogy John Williams Star Wars-zenéje pusztán George Lucas ideiglenes vágózenéjének (Holst Marsa, Stravinsky, Korngold) másolata volna. Frank Lehman (2013), E. J. Veenstra (2017) és Giancarlo Lisi (2026) elemzései megmutatják, hogy bár a hangszíni és ritmikai rokonság (pl. Holst 5/4-es csata-ostinatója) nyilvánvaló és tudatos műfaji párbeszéd, Williams saját, rendkívül összetett neo-riemanni harmóniai nyelvet és több tucat egymással kombinálható vezérmotívumot alkotott.',
      '4. Rögzített filmszalag vs. moduláris, adaptív videójáték-zene: Míg egy szimfonikus koncertdarab vagy mozifilm időbeli sorrendje másodpercre rögzített, a modern videójátékok zenéje (Austin Wintory 2012-es Grammy-jelölt Journey partitúrája, Koji Kondo Zelda-világa, Nobuo Uematsu Final Fantasy VII témái) előre megkomponált, zökkenőmentesen összekapcsolható zenei modulokból és dinamikusan ki-be úszó zenekari rétegekből áll, amelyek valós időben reagálnak a játékos tetteire (Sean Atkinson, 2019; Elizabeth Medina-Gray, 2019).',
    ],
    relatedVideoIds: [
      'vid-morricone-once-upon-west',
      'vid-shore-lotr-suite',
      'vid-wintory-journey-live',
      'vid-zelda-orchestra-live',
      'vid-uematsu-ffvii-live',
    ],
  },
  // Wave 44: #17 Éjszaka, természet és hangszín-költészet (1717 - 2026)
  {
    id: 'lineage-night-nature-timbre',
    kicker: '17. Éjszaka, természet és hangszín',
    title:
      'Éjszaka, természet és hangszín-költészet: a temzei bárkától az impresszionista tengerig és a 21. századi csendig',
    eraSpan: '1717 - 2026',
    thesis:
      'Három évszázadon át nyomon követhető, hogyan alakult át a nyugati zene viszonya az éjszakához, a természethez és magához a hangszínhez. Míg Händel 1717-es temzei Vízizenéjében és Mozart 1787-es Kis éji zenéjében az éjszaka megvilágított társasági rendet jelentett, Schubert (A rémkirály, Téli utazás) és Chopin (Noktürnök) a démoni szorongás és a magányos belső szoba terévé tette. Dvořák 1893-as Újvilág-szimfóniájának „népek hajnala” átkötése után Erik Satie és Claude Debussy (Clair de lune, La mer) felszabadította a harmóniát a klasszikus kadencia-nyíl alól, hogy önálló színfelhőként lélegezzen: innen vezet egyenes út Vaughan Williams elvesztett hajnali pacsirtáján és Bartók 1936-os „Éjszaka zenéjén” át John Cage csendjéig, Brian Eno ambientjéig, Olivier Messiaen madárdaláig, Max Richter Sleep-zenéjéig, Joe Hisaishi és C418 hangtájaiig, valamint R. Murray Schafer hangtáj-ökológiájáig.',
    laymanGuide:
      'Egyetlen 300 éves éjszakai utazás tizenkét állomáson át! Nézd meg, hogyan válik az éjszaka Händel fáklyás temzei hajóbulijából és Mozart derűs esti kerti zenéjéből Schubert hátborzongató lázálmává és téli magányává, majd Chopin gyertyafényes zongoravallomásává. Ezután Dvořák elhoz egy szívszorító angolkürt-napkeltét, Satie és Debussy leállítja az órákat a Holdfény és A tenger varázslatos színeivel, Vaughan Williams és Bartók megmutatja a 20. századi természet és éjszaka hangjait, a végén pedig belépünk a mi korunkba: Brian Eno ambientjébe, Max Richter alvászenéjébe, a Studio Ghibli és a Minecraft csendes hangvilágába!',
    steps: [
      {
        id: 'nn-handel-water',
        order: 1,
        yearOrPeriod: '1717',
        title:
          'Georg Friedrich Händel: Vízizene (Barokk szabadtéri vízi éjszaka és hajnali ébresztő a Temzén)',
        roleBadge: 'Fáklyás folyami rend',
        scholarlyNote:
          '1717. július 17-én este I. György brit király díszbárkája mellett ötven zenész hajózott fel a Temzén Whitehalltól Chelsea-ig, és egészen hajnali fél ötig háromszor is eljátszotta Händel Vízizenéjét (Channan Willner, 1996). A barokk szabadtéri éjszaka még nem magányos vagy félelmetes: a vadászkürtök, trombiták és oboák nyílt vízen visszhangzó rezonanciája a királyi rend, a fáklyafény és a közösségi ünnep hangzó architektúrája.',
        laymanNote:
          'Az éjszakai zene története egy 1717-es londoni hajókirándulással indul: Händel kürtjei és trombitái a nyári Temze vizén visszhangozva hajnalig ünnepelték a királyi estét, tele derűvel és barokk fénnyel!',
        composerId: 'handel',
        performerId: 'finnish-baroque-orchestra',
        workId: 'handel-water-music',
        conceptId: 'node-baroque-ritornello-program-music',
        citationId: 'willner-1996',
        connectionToNext: {
          relationBadge: 'Barokk királyi folyami éjszaka -> felvilágosodás kori kerti szerenád',
          bridgeFact:
            'Hetven évvel később Bécsben az éjszakai szabadtéri ünnep már nem királyi reprezentáció, hanem a felvilágosodás polgári eleganciájának és szimmetrikus arányrendjének tükre.',
        },
      },
      {
        id: 'nn-mozart-eine-kleine',
        order: 2,
        yearOrPeriod: '1787',
        title:
          'Wolfgang Amadeus Mozart: Kis éji zene (Eine kleine Nachtmusik, K. 525)',
        roleBadge: 'Megvilágított kerti rend',
        scholarlyNote:
          'Mozart 1787. augusztus 10-én befejezett G-dúr szerenádja a felvilágosodás éjszakafelfogásának legtökéletesebb emlékműve (Ellen Bakulina, 2017; Charles Rosen, 1977). A „Nachtmusik” itt még racionálisan megvilágított, arányos társasági tér: az irányított funkcionális harmónia (I -> IV -> V7 -> I), a kristálytiszta szonátaforma és a gáláns menüett minden árnyékot felold a derűs C-dúr Románc és a G-dúr Rondó egyensúlyában.',
        laymanNote:
          'Mozart „éji zenéjében” még egyetlen ijesztő árnyék sincs: olyan, mint egy lámpásokkal kivilágított bécsi nyári kert, ahol minden dallam mosolyogva, tökéletes egyensúlyban talál haza.',
        composerId: 'mozart',
        performerId: 'gewandhaus-quartet',
        workId: 'mozart-eine-kleine',
        conceptId: 'node-sonata-form-architecture',
        citationId: 'bakulina-2017',
        connectionToNext: {
          relationBadge: 'Felvilágosodás kerti derűje -> a démoni romantikus éjszaka betörése',
          bridgeFact:
            'Mindössze huszonnyolc évvel Mozart derűs szerenádja után, ugyanabban a Bécsben egy tizennyolc éves fiú, Franz Schubert darabokra törte a megvilágított éjszaka illúzióját.',
        },
      },
      {
        id: 'nn-schubert-erlkonig',
        order: 3,
        yearOrPeriod: '1815',
        title:
          'Franz Schubert: A rémkirály (Erlkönig, op. 1, D. 328)',
        roleBadge: 'A démoni éjszaka betörése',
        scholarlyNote:
          'A tizennyolc éves Schubert 1815-ös Goethe-balladája a romantikus műdal (Kunstlied) születési pillanata: a strófikus ismétlés helyett radikálisan átkomponált (durchkomponiert) drámában egyetlen énekes négy szereplőt (Narrátor, Apa, Fiú, Rémkirály) kelt életre, miközben a zongora szüntelen oktávtriolái egyszerre festik meg a vágtató lovat, a téli szelet és a haldokló gyermek szívverését (Gabriela Coca, 2010). Az éjszaka többé nem biztonságos kerti díszlet, hanem a szorongás, a láz és az irracionális félelem színpada.',
        laymanNote:
          'Hirtelen elalszanak a lámpások! A tizennyolc éves Schubert négyperces éjszakai thrillerében a zongora megállíthatatlanul vágtat, az énekes négy szerepet játszik el egyszerre, és az éjszaka a romantikus félelem színpadává válik!',
        composerId: 'schubert',
        performerId: 'matthias-goerne',
        workId: 'schubert-erlkonig',
        conceptId: 'node-romantic-lied-durchkomponiert',
        citationId: 'coca-2010',
        connectionToNext: {
          relationBadge: 'Külső vihar és démoni ballada -> a belső téli táj 24 dalos ciklusa',
          bridgeFact:
            'Tizenkét évvel később, élete utolsó előtti évében Schubert már külső szörnyek nélkül is képes volt feltárni a legmélyebb magányt: a téli természet maga vált a lélek tükörképévé.',
        },
      },
      {
        id: 'nn-schubert-winterreise',
        order: 4,
        yearOrPeriod: '1827',
        title:
          'Franz Schubert: Téli utazás (Winterreise, op. 89, D. 911)',
        roleBadge: 'A természet mint belső táj',
        scholarlyNote:
          'Wilhelm Müller 24 versére komponált Téli utazásában Schubert a külső téli természet minden jelenségét (fagyott patak, hársfa, lidércfény, varjú, melléknapok) egzisztenciális belső tájjá változtatja (Natasha Loges, 2021). A dúr és a moll közötti szüntelen fénytörés (modal mixture) a keserű romantikus irónia nyelve, a záró „Der Leiermann” (A kintornás) csupasz A-E tekerőlant-kvintburdonja pedig másfél évszázaddal előlegezi meg a 20. századi minimalista csendet (René Rusch, 2014).',
        laymanNote:
          'A Téli utazásban a jég, a szél és az öreg hársfa már a magányos vándor saját gondolatait tükrözi vissza. A 24. dal végén a zongora csupán két üres, megfagyott hangot ismétel: itt már halljuk a modern csendzene előszelét!',
        composerId: 'schubert',
        performerId: 'thomas-quasthoff',
        workId: 'schubert-winterreise',
        conceptId: 'node-romantic-lied-durchkomponiert',
        citationId: 'loges-2021',
        connectionToNext: {
          relationBadge: 'Énekes dalciklus -> a szólózongora magányos éjszakai szobája',
          bridgeFact:
            'Alig három évvel Schubert halála után Párizsban a húszéves Frédéric Chopin elhagyta a versszöveget, és a magányos éjszakai szoba minden sóhaját egyetlen hangszerre, a zongorára bízta.',
        },
      },
      {
        id: 'nn-chopin-nocturnes',
        order: 5,
        yearOrPeriod: '1830 - 1832',
        title:
          'Frédéric Chopin: Három noktürn, op. 9 (Az éjszaka belső szobája, bel canto és rubato)',
        roleBadge: 'Zongorai bel canto és rubato',
        scholarlyNote:
          'John Field korai noktürnjeitől eltérően Chopin az op. 9-ben (b-moll, Esz-dúr, H-dúr) az olasz bel canto operaéneklés csipkés fioritúráit, a Pleyel-zongora felhangdús pedálrezonanciáját és a szabadon lélegző tempo rubatót egyesítette (William Rothstein, 2005; Michael Lehner, 2010). Míg a korai op. 9 a holdfényes intimitás, a kromatikus díszítés és a váratlan viharos Agitato (op. 9/3) egyensúlyát teremti meg (Levent Ünlü, Ayşegül Dinç, 2024), a későbbi c-moll op. 48/1 noktürn már komor, gyászindulós drámává mélyíti tovább ugyanezt az éjszakai műfajt.',
        laymanNote:
          'Chopin bezárja a szoba ajtaját, meggyújt egy gyertyát, és megmutatja, hogyan tud a zongora énekelni! A bal kéz békésen ringat, a jobb kéz szabad rubatóval lélegzik: az Esz-dúr noktürn a világ egyik legismertebb éjszakai vallomása, amely a későbbi op. 48/1-ben már viharos drámává is tud nőni.',
        composerId: 'chopin',
        performerId: 'grzegorz-niemczuk',
        workId: 'chopin-nocturnes-op9',
        conceptId: 'node-nocturne-rubato-belcanto',
        citationId: 'rothstein-2005',
        connectionToNext: {
          relationBadge: 'Európai szalon-éjszaka -> a „népek hajnala” kontinensek felett',
          bridgeFact:
            'A 19. század végére a romantikus természetélmény kilépett az európai szalonból: 1893-ban New Yorkban Antonín Dvořák az amerikai préri, az afroamerikai spirituálék és a cseh hazavágyódás közös pentaton hajnalában hallotta meg a népek egyetemességét.',
        },
      },
      {
        id: 'nn-dvorak-sym9',
        order: 6,
        yearOrPeriod: '1893',
        title:
          'Antonín Dvořák: IX. („Az Újvilágból”) szimfónia, op. 95 (II. Largo: a „népek hajnala”)',
        roleBadge: 'A népek hajnala és pentatónia',
        scholarlyNote:
          'Dvořák 1893-as New York-i szimfóniája filozófiai átkötés az európai éjszakából a közös emberi természethang felé (Veronika Vejvodová, 2019). A II. tétel (Largo) hét mély rézfúvós-akkordja után felcsendülő Desz-dúr angolkürt-szóló nem szó szerinti népdalidézet, hanem egyetemes pentaton szintézis: egyszerre egyesíti az afroamerikai spirituálék (Harry T. Burleigh) nemes dallamvilágát, Longfellow Hiawatha-eposzának természeti csendjét és Dvořák saját cseh-szláv honvágyát (Hartmut Schick, 1994).',
        laymanNote:
          'Hét mély, ünnepélyes rézfúvós-akkord úgy nyitja ki az eget, mint a napkelte, aztán megszólal a világ leghíresebb angolkürt-szólója! Dvořák ebben a dallamban bebizonyította, hogy az amerikai spirituálék, az ősi természeti legendák és a cseh honvágy ugyanabból az ősi, ötfokú emberi forrásból fakadnak.',
        composerId: 'dvorak',
        performerId: 'andres-orozco-estrada',
        workId: 'dvorak-sym9',
        conceptId: 'node-ethnomusicology-folk-research',
        citationId: 'vejvodova-2019',
        connectionToNext: {
          relationBadge: 'Romantikus nagyzenekari pátosz -> a mozdulatlan párizsi akkord-inga',
          bridgeFact:
            'Ugyanebben az évtizedben Párizsban egy különc huszonegy éves kabarézongorista, Erik Satie radikálisan szembefordult a 19. századi feszültség-feloldás kényszerével, és megállította a zenei időt.',
        },
      },
      {
        id: 'nn-satie-gymnopedies',
        order: 7,
        yearOrPeriod: '1888 / 1920',
        title:
          'Erik Satie: Három Gymnopédie (1888) és a bútorzene (1920)',
        roleBadge: 'Mozdulatlan inga és az ambient őse',
        scholarlyNote:
          'A mindössze huszonegy éves Erik Satie 1888-as Három Gymnopédie-je kettétörte a romantikus harmónia irányított nyilát: a bal kéz Gmaj7 és Dmaj7 nagy szeptimakkordjainak végtelenül nyugodt, funkcionális kényszertől mentes ingázása fölött modális, dór-líd dallamok úsznak szoborszerű mozdulatlanságban (Peter Dayan, 2009). Későbbi, 1920-as „bútorzene” (musique d\'ameublement) koncepciójával együtt Satie egyszerre nyitott kaput Debussy impresszionizmusának és a 20 - 21. századi ambient esztétikának (Marta García Quiñones, 2022).',
        laymanNote:
          'Satie egyszerűen leállította a sietséget! Két gyengéd, lebegő akkord lassan hintázik ide-oda, fölöttük pedig tiszta, áttetsző dallam úszik a csendben. Később még „bútorzenét” is kitalált, amellyel évtizedekkel megelőzte Brian Enót és a mai nyugodt ambient zenét!',
        composerId: 'satie',
        performerId: 'thurzo-zoltan',
        workId: 'satie-gymnopedies',
        conceptId: 'node-ambient-soundscape-active-listening',
        citationId: 'dayan-2009',
        connectionToNext: {
          relationBadge: 'Satie lebegő szeptimakkordjai -> Debussy szimbolista Holdfénye',
          bridgeFact:
            'Satie közeli barátja, Claude Debussy (aki zenekarra is hangszerelte két Gymnopédie-jét) ezt az új, súlytalan akkordlebegést Paul Verlaine költészetével és a 18. századi francia festészettel ötvözte.',
        },
      },
      {
        id: 'nn-debussy-clair-de-lune',
        order: 8,
        yearOrPeriod: '1890 - 1905',
        title:
          'Claude Debussy: Suite bergamasque - Clair de lune / Holdfény',
        roleBadge: 'Szimbolizmus és ezüstös pedálfény',
        scholarlyNote:
          'Paul Verlaine 1869-es „Clair de lune” verse és Watteau álarcosbáli festményei nyomán Debussy négytételes Suite bergamasque-jában a régi francia clavecin-eleganciát modális, pentaton és szinkópás 9/8-os lebegéssel alakítja át (Gregory J. Marion, 2007; Mark McFarland, 2009). A Desz-dúr Clair de lune nyitó ütemeiben az elhallgatott erős ütemrész és a lágy terc-láncok feloldják a metrikus gravitációt, a pedálrezonancia és a felhangkeveredés pedig önálló hangszín-költészetté válik (Open Music Theory: Megan Lavengood et al., 2021).',
        laymanNote:
          'A Clair de lune (Holdfény) olyan, mintha megszűnne a gravitáció: Debussy elrejti az erős ütemkezdéseket, így a lágy Desz-dúr akkordok és a hárfaszerű arpeggiók ezüstös holdfényként úsznak át a szobán!',
        composerId: 'debussy',
        performerId: 'nikolai-lugansky',
        workId: 'debussy-suite-bergamasque',
        conceptId: 'node-impressionist-timbre-whole-tone',
        citationId: 'marion-2007',
        connectionToNext: {
          relationBadge: 'Zongorai holdfény -> a teljes szimfonikus zenekar színfelhője',
          bridgeFact:
            'Ugyanabban az 1905-ös évben, amikor Debussy véglegesítette a Suite bergamasque kiadását, bemutatták nagyzenekari főművét, amelyben a harmónia végleg színné, vízzé és fénnyé szabadult fel.',
        },
      },
      {
        id: 'nn-debussy-la-mer',
        order: 9,
        yearOrPeriod: '1905',
        title:
          'Claude Debussy: A tenger (La mer) - az 1889-es gamelán és Hokusai hulláma',
        roleBadge: 'A harmónia felszabadulása színné',
        scholarlyNote:
          'Az 1905-ös A tenger (La mer) három szimfonikus vázlatában Debussy nem fényképszerű tengerábrázolást, hanem a víz, a fény és a szél szerkezeti játékát alkotta meg: az első kiadás borítójára maga választotta Katsushika Hokusai „A kanagavai nagy hullám” című japán fametszetét (Jessica E. Stankis, 2015). Az 1889-es párizsi világkiállítás jávai gamelánzenekarából merített pentaton rétegzés (Mark McFarland, 2009), a szimmetrikus egészhangú és oktatonikus skálák (Open Music Theory: Megan Lavengood et al., 2021), valamint a 16 szólócselló és két hárfa „szín-ellenpontja” a 20. századi zenekari gondolkodás sarokköve.',
        laymanNote:
          'Hokusai híres japán Nagy hulláma hangokban! A hajnali ködből a 16 szólócselló meleg kórusán és a déli nap vakító rézfúvósain át a hárfás vízpermetig és az elemi szélviharig Debussy a teljes nagyzenekart élő vízfestménnyé változtatja.',
        composerId: 'debussy',
        performerId: 'bernard-haitink',
        workId: 'debussy-la-mer',
        conceptId: 'node-impressionist-timbre-whole-tone',
        citationId: 'stankis-2015',
        connectionToNext: {
          relationBadge: 'Párizsi tengeri színfelhő -> az 1914-es angol hajnali pacsirta',
          bridgeFact:
            'Debussy és Ravel párizsi hangszín-forradalmát Ralph Vaughan Williams (aki 1908-ban Ravelnél tanult Párizsban) az angol vidék modális népdalkincsével egyesítette, közvetlenül az I. világháború kitörése előtt.',
        },
      },
      {
        id: 'nn-vaughan-williams-lark',
        order: 10,
        yearOrPeriod: '1914 / 1920',
        title:
          'Ralph Vaughan Williams: A pacsirta röpte (The Lark Ascending)',
        roleBadge: 'Az 1914-es elvesztett békés hajnal',
        scholarlyNote:
          'George Meredith verse nyomán, 1914 nyarán - hetekkel az I. világháború kirobbanása előtt - fogant meg Vaughan Williams szólóhegedűre és kiszenekarra írt románca (Michael Kennedy, 1964). A kíséret nélküli, ütemvonalakat nélkülöző pentaton-dór hegedűkadenciák a magasba emelkedő madár súlytalan szabadságát rajzolják meg: a lövészárkok pokla után, 1920-as zenekari bemutatóján a mű a 20. század egyik legmegrendítőbb mementója lett az elvesztett békés természetről.',
        laymanNote:
          'Az I. világháború előestéjén született, törékeny csoda: a szólóhegedű ütemvonalak nélkül, szabadon szárnyal fel a reggeli égre, mint egy pacsirta az angol mezők fölött, miközben a történelem éppen kettétörni készül a békét.',
        composerId: 'vaughan-williams',
        performerId: 'tasmin-little',
        workId: 'vaughan-williams-lark',
        conceptId: 'node-english-pastoral-modality',
        citationId: 'kennedy-1964',
        connectionToNext: {
          relationBadge: 'Elvesztett pasztorális hajnal -> a 20. századi „Éjszaka zenéje”',
          bridgeFact:
            'A világháború után a természet többé nem érintetlen pasztorális idill: 1936-ban Bartók Béla a budapesti műhelyből megalkotta a 20. század legkülönösebb, legélesebb akusztikai éjszakáját.',
        },
      },
      {
        id: 'nn-bartok-night-music',
        order: 11,
        yearOrPeriod: '1936',
        title:
          'Bartók Béla: Zene húros hangszerekre, ütőkre és cselesztára (III. Adagio - az „Éjszaka zenéje”)',
        roleBadge: '20. századi Nachtmusik-spektrum',
        scholarlyNote:
          'Bartók 1936-os bázeli főművének III. tétele (Adagio) a 20. századi „Éjszaka zenéje” (Nachtmusik) csúcspontja (Kroó György, 1980; Somfai László, 1996). A szimmetrikus hídforma (A - B - C - B\' - A\') nyitányában a xilofon gyorsuló-lassuló, Fibonacci-arányú kopogása, a pedálos üstdob kísérteties glissandója, a cseleszta és hárfa jégkristály-villanásai, valamint a kettéosztott vonóskarok sztereó susogása az éjszakai természet rovarhangjait, csillagfényét és kozmikus nyugtalanságát teszik hallhatóvá (Kovács Sándor, 2013).',
        laymanNote:
          'Indítsd el a III. tételt, és csukd be a szemed! A xilofon magányos kopogása, a mélyben elcsúszó üstdob, a cseleszta csillogása és a vonósok éjszakai susogása úgy hangzik, mint egy nyári éjszaka minden apró zaja egy 20. századi nagyító alatt!',
        composerId: 'bartok',
        performerId: 'fritz-reiner',
        workId: 'bartok-sz106',
        conceptId: 'node-basel-1936-night-music',
        citationId: 'kroo-1980',
        connectionToNext: {
          relationBadge: 'Bartók éjszakai spektruma -> a 21. századi csend, ambient és hangtáj',
          bridgeFact:
            'A II. világháború után a csend és a természeti hangszín önálló filozófiai kérdéssé vált: John Cage csendjétől Brian Eno ambientjén, Messiaen madárdalán és Schafer hangtáj-ökológiáján át a mai digitális nyugalom-zenékig.',
        },
      },
      {
        id: 'nn-21st-silence-ambient-soundscape',
        order: 12,
        yearOrPeriod: '1952 - 2026',
        title:
          '21. századi csavar: A csend válsága, az ambient és a kelet-nyugati hangtáj (Cage, Eno, Messiaen, Schafer, Richter, Hisaishi, C418)',
        roleBadge: 'Ambient, madárdal és hangtáj-ökológia',
        scholarlyNote:
          'A 20. század második felétől a zajszennyezett modern világ új kérdést tett fel: halljuk-e még a csendet és a természetet? John Cage 1952-es 4′33″ című kísérlete megmutatta, hogy nincs abszolút csend, csak figyelem; Olivier Messiaen a Catalogue d\'oiseaux (1956 - 1958) tizenhárom zongoratételében valódi francia madárdalokat emelt időfilozófiává (Jonas Lundblad, 2022); R. Murray Schafer pedig a hangtáj-ökológiával (soundscape ecology) az aktív hallgatás védelmére hívott fel (Hollis Taylor, Andrew Wright Hurley, 2015). Brian Eno 1978-as Ambient 1: Music for Airports albuma Satie bútorzenéjét gondolta újra azzal a kettős mércével, hogy a jó ambient egyszerre nyugodt tér és mélyrehatóan érdekes zene (Marta García Quiñones, 2022): ma ez az örökség Max Richter nyolcórás Sleep-projektjében, Joe Hisaishi pentaton-impresszionista Studio Ghibli partitúráiban és C418 (Daniel Rosenfeld) Satie-rokon Minecraft-zongorájában él tovább - miközben az algoritmikus háttér-playlistek korában rajtunk múlik, megőrizzük-e az aktív, figyelmes zenehallgatást.',
        laymanNote:
          'Így ér el a 300 éves éjszakai utazás egészen a mai fülhallgatónkig! Nézd meg lentebb mind a hat válogatott videót: Brian Eno elmeséli az ambient születését, Max Richter meghitt Tiny Desk koncertet ad, Joe Hisaishi Bécsben vezényli A vadon hercegnője zenéjét, élő szimfonikus zenekar játssza C418 Minecraft-zenéjét, R. Murray Schafer a világ hallgatására tanít, Olivier Messiaen zongoráján pedig valódi madarak énekelnek!',
        conceptId: 'node-ambient-soundscape-active-listening',
        citationId: 'garcia-quinones-2022',
      },
    ],
    comparisonTableTitle:
      'Éjszaka, természet és hangszín-költészet 300 éve: a Temzétől a 21. századi hangtájig (1717 - 2026)',
    comparisonConnectionColumnLabel:
      'Éjszaka-, természet- és hangszíneszmény, valamint zenei eszköz',
    comparisonTable: [
      {
        artist: 'Georg Friedrich Händel',
        workOrAlbum: 'Vízizene (Water Music), HWV 348 - 350',
        year: '1717',
        connection:
          'Fáklyafényes temzei királyi este és hajnali ébresztő: a kürtök és trombiták víztükör fölötti rezonanciája mint közösségi rend',
        genre: 'Barokk szabadtéri zenekari szvit',
      },
      {
        artist: 'Wolfgang Amadeus Mozart',
        workOrAlbum: 'Kis éji zene (Eine kleine Nachtmusik), K. 525',
        year: '1787',
        connection:
          'Felvilágosodás kori megvilágított kerti rend: szimmetrikus szonátaforma és tiszta funkcionális harmónia (I -> IV -> V7 -> I)',
        genre: 'Bécsi klasszikus vonósszerenád',
      },
      {
        artist: 'Franz Schubert',
        workOrAlbum: 'A rémkirály (Erlkönig), op. 1, D. 328',
        year: '1815',
        connection:
          'A démoni éjszaka betörése: átkomponált (durchkomponiert) ballada, 4 karakter 1 énekesben, megállíthatatlan zongora-oktávtriolák',
        genre: 'Romantikus műdal (Kunstlied)',
      },
      {
        artist: 'Franz Schubert',
        workOrAlbum: 'Téli utazás (Winterreise), op. 89, D. 911',
        year: '1827',
        connection:
          'Külső téli táj mint belső fagyás: dúr-moll irónia, a hársfa nosztalgiája és a záró „Der Leiermann” minimalista kvintburdonja',
        genre: 'Romantikus dalciklus (24 dal)',
      },
      {
        artist: 'Frédéric Chopin',
        workOrAlbum: 'Három noktürn, op. 9 (és későbbi op. 48/1 kontraszt)',
        year: '1830 - 1832',
        connection:
          'Az éjszaka magányos belső szobája: olasz bel canto díszítésművészet, Pleyel-pedálfény és szabadon lélegző tempo rubato',
        genre: 'Romantikus zongoranoktürn',
      },
      {
        artist: 'Antonín Dvořák',
        workOrAlbum: 'IX. („Az Újvilágból”) szimfónia, op. 95 (II. Largo)',
        year: '1893',
        connection:
          'A „népek hajnala” átkötés: az angolkürt-szóló pentaton egyetemessége az amerikai spirituálék, Hiawatha és a cseh honvágy találkozásánál',
        genre: 'Romantikus ciklikus szimfónia',
      },
      {
        artist: 'Erik Satie',
        workOrAlbum: 'Három Gymnopédie (1888) és Bútorzene (1920)',
        year: '1888 / 1920',
        connection:
          'Megoldatlan Gmaj7 - Dmaj7 szeptimakkord-inga és antiromantikus mozdulatlanság: a 20 - 21. századi ambient esztétikai előszobája',
        genre: 'Pre-impresszionista zongoraciklus',
      },
      {
        artist: 'Claude Debussy',
        workOrAlbum: 'Suite bergamasque (III. Clair de lune)',
        year: '1890 - 1905',
        connection:
          'Paul Verlaine szimbolizmusa és 9/8-os szinkópás gravitáció-feloldás: a pedálrezonancia és modális akkord mint ezüstös holdfény',
        genre: 'Impresszionista zongoraszvit',
      },
      {
        artist: 'Claude Debussy',
        workOrAlbum: 'A tenger (La mer) - három szimfonikus vázlat',
        year: '1905',
        connection:
          'A harmónia felszabadulása színné: 1889-es jávai gamelán-pentatónia, egészhangú skála, Hokusai Nagy hulláma és 16 szólócselló',
        genre: 'Impresszionista zenekari vázlatok',
      },
      {
        artist: 'Ralph Vaughan Williams',
        workOrAlbum: 'A pacsirta röpte (The Lark Ascending)',
        year: '1914 / 1920',
        connection:
          'Ütemvonal nélküli, pentaton-dór szólóhegedű-madárdal: az I. világháború előestéjének elvesztett békés hajnala',
        genre: 'Angol pasztorális hegedűrománc',
      },
      {
        artist: 'Bartók Béla',
        workOrAlbum: 'Zene húros hangszerekre, ütőkre és cselesztára (III. Adagio)',
        year: '1936',
        connection:
          '20. századi „Éjszaka zenéje” (Nachtmusik): xilofon-kopogás, üstdob-glissando, cseleszta és antifonális vonóskari susogás hídformában',
        genre: '20. századi kamarazenekari főmű',
      },
      {
        artist: 'Cage / Messiaen / Eno / Schafer / Richter / Hisaishi / C418',
        workOrAlbum:
          '4′33″ / Catalogue d\'oiseaux / Music for Airports / Sleep / Mononoke / Minecraft',
        year: '1952 - 2026',
        connection:
          'A csend válsága és az aktív hallgatás: valós madárdal-filozófia, hangtáj-ökológia, posztminimalista alvászene és kelet-nyugati csendtér',
        genre: 'Ambient, ekomuzikológia, kortárs film- és játékzene',
      },
    ],
    scholarlyFootnotes: [
      '1. Társasági éjszaka (Händel, Mozart) kontra romantikus szorongás (Schubert, Chopin): A 18. századi „Nachtmusik” (éjszakai szerenád) még szabad ég alatti, fáklyás vagy kerti közösségi szórakozás volt, világos funkcionális tonalitással (Ellen Bakulina, 2017; Channan Willner, 1996). Az éjszaka jelentésének gyökeres megfordulása a 19. század elején következett be: Schubert A rémkirályában (1815; Gabriela Coca, 2010) és Téli utazásában (1827; Natasha Loges, 2021; René Rusch, 2014) az éjszaka a félelem és az egzisztenciális elmagányosodás belső terévé vált, amelyet Chopin az op. 9 noktürnökben (William Rothstein, 2005) a magányos zongora gyertyafényes lírájává nemesített.',
      '2. Dvořák 1893-as „népek hajnala” vitája: A közkeletű legendával ellentétben Dvořák a IX. („Az Újvilágból”) szimfóniában nem idézett szó szerint kész afroamerikai spirituálékat vagy őslakos dallamokat. Veronika Vejvodová (2019) és Hartmut Schick (1994) forráskritikai kutatásai rámutatnak, hogy Dvořák a Harry T. Burleigh-től megismert amerikai spirituálék pentaton, szinkópázott, leszállított 7. fokú dallamjegyeiben felismerte azok mély szerkezeti rokonságát saját cseh-szláv népzenei örökségével, és ebből alkotott egyetemes, eredeti szimfonikus témákat.',
      '3. Debussy „impresszionizmus” címkéjének forráskritikája, a gamelán és Hokusai: Maga Claude Debussy elutasította az „impresszionista” skatulyát, mert a művei (különösen az 1905-ös La mer) szigorúan felépített, rejtett ciklikus és motivikus architektúrára épülnek (Gregory J. Marion, 2007). Mark McFarland (2009) és Jessica E. Stankis (2015) elemzései bizonyítják, hogy az 1889-es párizsi világkiállítás jávai gamelánzenekara és a japán fametszetek (Hokusai Nagy hulláma a La mer borítóján) nem puszta egzotikus díszítések voltak, hanem a nyugati funkcionális harmónia és zenekari textúra gyökeres megújítását indították el.',
      '4. Satie bútorzenéjétől Brian Eno ambient-paradoxonáig és a figyelemgazdaságig: Erik Satie 1920-as „musique d\'ameublement” kísérlete (Peter Dayan, 2009) és Brian Eno 1978-as Ambient 1: Music for Airports kiáltványa (Marta García Quiñones, 2022) tudatosan kettős hallgatási módot célzott meg („olyan ignorálható, amilyen érdekes”). R. Murray Schafer hangtáj-ökológiája (Hollis Taylor, Andrew Wright Hurley, 2015) és Olivier Messiaen természetfigyelése (Jonas Lundblad, 2022) ugyanakkor arra figyelmeztet a 21. századi algoritmikus „alvós” lejátszási listák korában, hogy a zene legnagyobb ajándéka nem a passzív eltompulás, hanem az elmélyült, aktív figyelem visszaszerzése.',
    ],
    relatedVideoIds: [
      'vid-eno-ambient-interview',
      'vid-richter-tiny-desk',
      'vid-hisaishi-mononoke-vienna',
      'vid-c418-minecraft-sweden-live',
      'vid-schafer-listen-soundscape',
      'vid-messiaen-catalogue-oiseaux',
    ],
  },
];

export const UPCOMING_LINEAGE_PREVIEWS: readonly UpcomingLineagePreview[] = [];

export function getLineageThreadById(id: string): LineageThread | undefined {
  return LINEAGE_THREADS.find((thread) => thread.id === id);
}
