import {
  COMPOSERS,
  getWorksForComposer,
} from './salonCatalog';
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
  readonly bachConnection: string;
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
  readonly comparisonTable?: readonly LineageComparisonRow[];
  readonly scholarlyFootnotes?: readonly string[];
}

export interface ChronologicalComposerEntry {
  readonly composer: ComposerProfile;
  readonly spanLabel: string;
  readonly workIds: readonly string[];
}

function formatComposerSpan(birthYear: number, deathYear?: number): string {
  return deathYear ? `${birthYear} - ${deathYear}` : `szül. ${birthYear}`;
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
    spanLabel: formatComposerSpan(composer.birthYear, composer.deathYear),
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
    comparisonTable: [
      {
        artist: 'Jacques Loussier Trio',
        workOrAlbum: 'Play Bach',
        year: '1959',
        bachConnection:
          'Improvizatív jazz-trió átiratok (pl. BWV 147 korál, prelúdiumok és fúgák)',
        genre: 'Jazz',
      },
      {
        artist: 'The Swingle Singers',
        workOrAlbum: 'Jazz Sébastien Bach (Bach\'s Greatest Hits)',
        year: '1963',
        bachConnection:
          'A cappella jazz-vokális fúgák és invenciók, szvingelt basszussal',
        genre: 'Vokális jazz',
      },
      {
        artist: 'The Toys',
        workOrAlbum: 'A Lover\'s Concerto',
        year: '1965',
        bachConnection:
          'G-dúr menüett (BWV Anh. 114): sokáig Bachnak hitték, valójában Christian Petzold műve!',
        genre: 'Pop / soul',
      },
      {
        artist: 'Procol Harum',
        workOrAlbum: 'A Whiter Shade of Pale',
        year: '1967',
        bachConnection:
          'Eredeti harmóniamenet, amely a BWV 1068 Air ereszkedő lamentó-basszusát és a BWV 645 (BWV 140) orgonahangzását idézi meg',
        genre: 'Pop-rock',
      },
      {
        artist: 'The Beatles',
        workOrAlbum: 'Blackbird / Penny Lane / All You Need Is Love',
        year: '1967 - 1968',
        bachConnection:
          'BWV 996 e-moll Bourrée ellenmozgása; BWV 1047 pikolótrombita-hangszín; BWV 779 F-dúr invenció idézete',
        genre: 'Pop-rock',
      },
      {
        artist: 'Wendy Carlos',
        workOrAlbum: 'Switched-On Bach',
        year: '1968',
        bachConnection:
          'Moog-szintetizátoros Bach-átiratok (3 Grammy, Billboard Top 10), a polifónia elektronikus bizonyítéka',
        genre: 'Elektronikus',
      },
      {
        artist: 'Jethro Tull',
        workOrAlbum: 'Bourée (Stand Up)',
        year: '1969',
        bachConnection:
          'Az e-moll lant-szvit (BWV 996) Bourrée tételének fuvolás-jazz-rock feldolgozása',
        genre: 'Progresszív / jazz-rock',
      },
      {
        artist: 'Apollo 100',
        workOrAlbum: 'Joy',
        year: '1971',
        bachConnection:
          'A BWV 147 kantáta híres koráljának (Jesu, Joy of Man\'s Desiring) lendületes gitáros-ütős átirata',
        genre: 'Instrumentális rock',
      },
      {
        artist: 'Modern Jazz Quartet',
        workOrAlbum: 'Blues on Bach',
        year: '1974',
        bachConnection:
          'John Lewis barokk fúga-szerkesztése és blues-improvizációjának kamarajazz szintézise',
        genre: 'Kamarajazz',
      },
      {
        artist: 'Jon Lord / Sweetbox / Muse',
        workOrAlbum:
          'Bach onto This / Everything\'s Gonna Be Alright / Plug In Baby',
        year: '1982 - 2001',
        bachConnection:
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
];

export function getLineageThreadById(id: string): LineageThread | undefined {
  return LINEAGE_THREADS.find((thread) => thread.id === id);
}
