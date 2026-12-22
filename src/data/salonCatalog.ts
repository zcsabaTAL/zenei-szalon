import type {
  ComposerProfile,
  EraId,
  GenreId,
  MusicalWork,
  PerformerProfile,
  Recording,
  TimingSource,
} from '../types/musicology';
import { BACH_BWV582 } from './works/bach-bwv582';
import { BARTOK_SZ106 } from './works/bartok-sz106';
import { BEETHOVEN_SYM7 } from './works/beethoven-sym7';
import { BRAHMS_SYM4 } from './works/brahms-sym4';
import { LISZT_SONATA_BMINOR } from './works/liszt-sonata-bminor';
import { MAHLER_SYM5 } from './works/mahler-sym5';
import {
  COMPOSER_BIOGRAPHIES,
  PERFORMER_BIOGRAPHIES,
} from './composerBiographies';

export const ERA_LABELS: Readonly<Record<EraId, string>> = {
  barokk: 'Barokk',
  klasszika: 'Bécsi klasszika',
  romantika: 'Romantika',
  'huszadik-szazad': '20. század',
};

export const GENRE_LABELS: Readonly<Record<GenreId, string>> = {
  'billentyus-variacio': 'Orgonamű / variáció és fúga',
  szimfonia: 'Szimfónia',
  zongoraszonata: 'Zongoraszonáta',
  'zenekari-mu': 'Zenekari mű',
  versenymu: 'Versenymű',
  kamarazene: 'Kamarazene',
};

export const TIMING_SOURCE_LABELS: Readonly<Record<TimingSource, string>> = {
  'youtube-chapters': 'YouTube fejezetekkel hitelesítve',
  'score-verified': 'Partitúra alapján hitelesítve',
  'curator-calibrated': 'Kurátori kalibráció',
};

export const COMPOSERS: readonly ComposerProfile[] = [
  {
    id: 'bach',
    fullName: 'Johann Sebastian Bach',
    shortName: 'J. S. Bach',
    birthYear: 1685,
    deathYear: 1750,
    era: 'barokk',
    portraitSummary:
      'Az európai polifónia és harmóniai gondolkodás betetőzője, akinél a matematikai rend, a hangszeres virtuozitás és a barokk retorika beszédszerű kifejezőereje elválaszthatatlan egységet alkot.',
    laymanSummary:
      'A barokk zene legnagyobb mestere, aki úgy építette fel többszólamú orgona- és zenekari műveit, mint egy katedrálist: minden szólam önálló dallamot énekel, együtt mégis kristálytiszta harmóniát és mély emberi drámát alkotnak.',
    stylisticHallmarks: [
      'Fordítható kontrapunkt és fúgaépítészet',
      'Ostinato formák drámai variációs kitágítása',
      'Retorikai figurák és merész kromatikus zárlati fordulatok',
    ],
    ...COMPOSER_BIOGRAPHIES.bach!,
  },
  {
    id: 'beethoven',
    fullName: 'Ludwig van Beethoven',
    shortName: 'Beethoven',
    birthYear: 1770,
    deathYear: 1827,
    era: 'klasszika',
    portraitSummary:
      'A klasszikus szonáta- és szimfóniaforma megújítója, aki a motivikus sűrítést, a ritmikai energiát és a távoli hangnemi távlatokat drámai, egész ciklust átfogó építészetté emelte.',
    laymanSummary:
      'A bécsi klasszika forradalmi alakja, akinél a szimfónia többé nem udvari szórakoztatás, hanem elsöprő erejű személyes és közösségi utazás, tele váratlan kontrasztokkal és ellenállhatatlan ritmikai lendülettel.',
    stylisticHallmarks: [
      'Monumentális lassú bevezetések és súlyponti kódák',
      'Metrikus-ritmikus ostinatók mint formateremtő erők',
      'Terc-rokonságú hangnemi távlatok és orgonapontos fokozások',
    ],
    ...COMPOSER_BIOGRAPHIES.beethoven!,
  },
  {
    id: 'liszt',
    fullName: 'Liszt Ferenc',
    shortName: 'Liszt Ferenc',
    birthYear: 1811,
    deathYear: 1886,
    era: 'romantika',
    portraitSummary:
      'A romantikus zongoraművészet forradalmasítója, a szimfonikus költemény és a kettős funkciójú szonátaforma megteremtője, valamint a budapesti Zeneakadémia alapítója, aki a tematikus transzformációval utat nyitott a huszadik század felé.',
    laymanSummary:
      'A zongora mágusa és a magyar zenekultúra egyik legnagyobb alapítója: nemcsak elképesztő virtuozitással újította meg hangszerét, hanem olyan formákat teremtett, amelyekben ugyanaz a néhány hang képes viharos drámává és gyengéd szerelmi énekké is átváltozni.',
    stylisticHallmarks: [
      'Tematikus transzformáció és kettős funkciójú egytételes nagyforma',
      'Szimfonikus léptékű romantikus zongoratechnika és hangszínfestészet',
      'Merész, tonalitást tágító harmóniai és skála-újítások',
    ],
    ...COMPOSER_BIOGRAPHIES.liszt!,
  },
  {
    id: 'brahms',
    fullName: 'Johannes Brahms',
    shortName: 'Brahms',
    birthYear: 1833,
    deathYear: 1897,
    era: 'romantika',
    portraitSummary:
      'A romantikus szimfónia és kamarazene klasszikus arányőrzője és belső megújítója, aki Bach kontrapunktját, Beethoven szonátadramaturgiáját és a fejlesztő variálás sűrű motivikus hálóját forrasztotta egybe.',
    laymanSummary:
      'A nagy romantikus mester, aki a régi korok (Bach és Beethoven) szilárd építészetét mély, őszi romantikus szenvedéllyel töltötte meg: zenéjében minden apró dallammagból gazdag, összefüggő világ nő ki.',
    stylisticHallmarks: [
      'Fejlesztő variálás és sűrű motivikus szövés (terc-láncok)',
      'Barokk ostinato és passacaglia-formák szimfonikus újjáteremtése',
      'Hemiolák, keresztritmusok és meleg, komor réz-fafúvós hangszínvilág',
    ],
    ...COMPOSER_BIOGRAPHIES.brahms!,
  },
  {
    id: 'mahler',
    fullName: 'Gustav Mahler',
    shortName: 'Mahler',
    birthYear: 1860,
    deathYear: 1911,
    era: 'romantika',
    portraitSummary:
      'A késő romantikus szimfónia és karmesteri művészet látnoka, akinél a szimfónia egész világot átfogó drámai regénnyé, lineáris polifóniával és progresszív tonalitással szervezett kozmosszá tágult.',
    laymanSummary:
      'Az utolsó nagy bécsi romantikus szimfonikus, aki szerint egy szimfóniának az egész világot magában kell foglalnia: a gyászindulótól és a népi osztrák táncoktól a legintimebb vonós vallomásig és a diadalmas katarzisig.',
    stylisticHallmarks: [
      'Progresszív tonalitás (cisz-molltól D-dúrig ívelő szimfonikus út)',
      'Kamarazenei átlátszóságú késő romantikus lineáris polifónia',
      'Irónia, népi Ländler-toposzok és katartikus rézfúvós korál-áttörések',
    ],
    ...COMPOSER_BIOGRAPHIES.mahler!,
  },
  {
    id: 'bartok',
    fullName: 'Bartók Béla',
    shortName: 'Bartók Béla',
    birthYear: 1881,
    deathYear: 1945,
    era: 'huszadik-szazad',
    portraitSummary:
      'A huszadik századi zenetörténet egyik legnagyobb szintézisalkotója, aki az autentikus parasztzene modális és ritmikai törvényeit Bach polifóniájával és Beethoven formai dramaturgiájával egyesítette.',
    laymanSummary:
      'A modern magyar és egyetemes zene óriása: népdalgyűjtő útjainak ősi energiáit, az éjszakai természet titokzatos neszeit és a mérnöki pontosságú formákat ötvözte összetéveszthetetlen saját hangzásvilággá.',
    stylisticHallmarks: [
      'Tükörszimmetrikus hídformák és arányrendszerek',
      'Poláris tengelytonalitás, kromatika és diatónia szintézise',
      'Éjszaka zenéje hangszínköltészet és antifonális térszervezés',
    ],
    ...COMPOSER_BIOGRAPHIES.bartok!,
  },
];

export const PERFORMERS: readonly PerformerProfile[] = [
  {
    id: 'reitze-smits',
    name: 'Reitze Smits',
    role: 'orgonaművész',
    activeTradition: 'Holland historikus orgonaiskola (All of Bach)',
    artisticProfile:
      'Orgonaművész, csembalista és zeneszerző, aki a holland történeti orgonák regisztrációs gazdagságát retorikailag beszédes, rugalmas barokk tagolással szólaltatja meg.',
    laymanProfile:
      'Holland orgonaművész, aki évszázados templomi orgonákon úgy szólaltatja meg Bach zenéjét, mintha élő emberi beszédet és lélegző kamaramuzsikát hallanánk.',
    ...PERFORMER_BIOGRAPHIES['reitze-smits']!,
  },
  {
    id: 'david-goode',
    name: 'David Goode',
    role: 'orgonaművész',
    activeTradition: 'Brit orgonatradíció historikus hangszerismerettel',
    artisticProfile:
      'Világos polifonikus vonalvezetéséről és nagy ívű szerkezeti egyensúlyáról ismert orgonaművész, aki Bach nagyformáiban a kontrapunktikus tisztaságot állítja középpontba.',
    laymanProfile:
      'Brit orgonaművész, akinek játékában még a legsűrűbb, legtöbb szólamú orgonaszövet is átlátható, nyugodt és követhető marad.',
    ...PERFORMER_BIOGRAPHIES['david-goode']!,
  },
  {
    id: 'carlos-kleiber',
    name: 'Carlos Kleiber',
    role: 'karmester',
    activeTradition: 'Közép-európai szimfonikus hagyomány radikális kottahűséggel',
    artisticProfile:
      'Legendásan ritka felvételein az autográf források aprólékos tanulmányozását villamos feszültségű, kamarazeneien ruganyos zenekari játékkal párosította.',
    laymanProfile:
      'A huszadik század egyik legkülönlegesebb karmesterlegendája: nagyon kevés felvételt készített, de mindegyik szikrázó energiával és táncos könnyedséggel ragadja magával a hallgatót.',
    ...PERFORMER_BIOGRAPHIES['carlos-kleiber']!,
  },
  {
    id: 'bernard-haitink',
    name: 'Bernard Haitink',
    role: 'karmester',
    activeTradition: 'Amszterdami Concertgebouw szimfonikus tradíció',
    artisticProfile:
      'A külsőséges gesztusoktól mentes, nemes építészeti arányérzék és a természetes zenekari hangszínegyensúly egyik legnagyobb mestere.',
    laymanProfile:
      'Holland karmesteróriás, aki soha nem sietteti a zenét: meleg hangzással és bölcs nyugalommal engedi kibontakozni a szimfóniák nagy íveit.',
    ...PERFORMER_BIOGRAPHIES['bernard-haitink']!,
  },
  {
    id: 'andres-orozco-estrada',
    name: 'Andrés Orozco-Estrada',
    role: 'karmester',
    activeTradition: 'Bécsi karmesteriskola kortárs dinamizmussal',
    artisticProfile:
      'Bécsben képzett kolumbiai-osztrák karmester, aki a frankfurti hr-Sinfonieorchester élén Beethoven, Brahms és Mahler szimfóniáiban élénk ritmikai kontúrokat, áttetsző textúrákat és közvetlen koncerttermi energiát teremt.',
    laymanProfile:
      'Lendületes kortárs karmester, akinek koncertjein szinte láthatóvá válik a hangszercsoportok közötti élő, örömteli párbeszéd.',
    ...PERFORMER_BIOGRAPHIES['andres-orozco-estrada']!,
  },
  {
    id: 'vladimir-horowitz',
    name: 'Vladimir Horowitz',
    role: 'zongoraművész',
    activeTradition: 'Kijevi és nagyromantikus virtuóz zongoraiskola',
    artisticProfile:
      'A huszadik század egyik legnagyobb hatású zongoraművésze, akinek 1932-es Liszt h-moll szonáta felvétele félelmetes oktávtechnikával, villamos drámai feszültséggel és szikrázó hangszínpalettával teremtett etalont.',
    laymanProfile:
      'Legendás virtuóz zongoraművész, akinek keze alatt a zongora szinte egész zenekarként villámlik és suttog: 1932-es Liszt-felvétele ma is lélegzetelállító élmény.',
    ...PERFORMER_BIOGRAPHIES['vladimir-horowitz']!,
  },
  {
    id: 'emil-gilels',
    name: 'Emil Gilels',
    role: 'zongoraművész',
    activeTradition: 'Odesszai és moszkvai (Heinrich Neuhaus) zongoraiskola',
    artisticProfile:
      'Monumentális, aranyfényű zongorahangjáról és klasszikus építészeti fegyelméről híres művész, aki Liszt szonátájában a virtuozitást mindvégig a nagyformai arányok szolgálatába állítja.',
    laymanProfile:
      'A huszadik századi orosz zongoraiskola egyik legnemesebb mestere, akinek játékában a hatalmas hangerő és az éneklő szépség mindig kristálytiszta egyensúlyban marad.',
    ...PERFORMER_BIOGRAPHIES['emil-gilels']!,
  },
  {
    id: 'claudio-arrau',
    name: 'Claudio Arrau',
    role: 'zongoraművész',
    activeTradition: 'Közvetlen weimari Liszt-hagyomány (Martin Krause iskolája)',
    artisticProfile:
      'Martin Krause tanítványaként közvetlen örököse a weimari Liszt-iskolának; játékát mély, súlyos karbillentés, gazdag harmóniai hangzásrétegek és filozofikus formai tágasság jellemzi.',
    laymanProfile:
      'Chilei születésű, Németországban Liszt egyik közvetlen tanítványánál nevelkedett zongoraművész, aki elmélyült, súlyos, szinte filozofikus nyugalommal bontja ki a romantikus mesterműveket.',
    ...PERFORMER_BIOGRAPHIES['claudio-arrau']!,
  },
  {
    id: 'simon-rattle',
    name: 'Sir Simon Rattle',
    role: 'karmester',
    activeTradition: 'Brit és berlini filharmonikus szimfonikus tradíció',
    artisticProfile:
      'A Berliner Philharmoniker egykori vezető karmestere, akinek Brahms- és Mahler-interpretációit rendkívüli polifonikus részletgazdagság, rugalmas agogika és izzó nagyzenekari intenzitás határozza meg.',
    laymanProfile:
      'Világhírű brit karmester, aki a Berlini Filharmonikusok élén lenyűgöző lendülettel, ragyogó részletességgel és szuggesztív drámai erővel kelti életre Brahms és Mahler világát.',
    ...PERFORMER_BIOGRAPHIES['simon-rattle']!,
  },
  {
    id: 'fritz-reiner',
    name: 'Fritz Reiner',
    role: 'karmester',
    activeTradition: 'Budapesti Zeneakadémia és amerikai virtuóz zenekari iskola',
    artisticProfile:
      'Bartók egykori budapesti kortársa és fáradhatatlan amerikai népszerűsítője, aki a Chicago Symphony Orchestra élén mérnöki pontosságú és drámai erejű referencia-felvételeket hagyott hátra.',
    laymanProfile:
      'Budapesten született világhírű karmester, Bartók személyes pályatársa és barátja, aki Chicagóban páratlan pontossággal és tűzzel vette lemezre Bartók műveit.',
    ...PERFORMER_BIOGRAPHIES['fritz-reiner']!,
  },
  {
    id: 'vasily-petrenko',
    name: 'Vasily Petrenko',
    role: 'karmester',
    activeTradition: 'Szentpétervári karmesteriskola és észak-európai zenekari kultúra',
    artisticProfile:
      'Analitikus tisztaságú, mégis gazdag hangszínfantáziájú karmester, aki Bartók zenekari szövetében a finom pianissimo rétegeket és a térbeli arányokat hangsúlyozza.',
    laymanProfile:
      'Érzékeny fülű mai karmester, aki különös gonddal emeli ki a halk, titokzatos hangszíneket és a színpadi tér hatását.',
    ...PERFORMER_BIOGRAPHIES['vasily-petrenko']!,
  },
];

export const SALON_WORKS: readonly MusicalWork[] = [
  BACH_BWV582,
  BEETHOVEN_SYM7,
  LISZT_SONATA_BMINOR,
  BRAHMS_SYM4,
  MAHLER_SYM5,
  BARTOK_SZ106,
];

export function getWorkById(workId: string): MusicalWork | undefined {
  return SALON_WORKS.find((work) => work.id === workId);
}

export function getComposerById(composerId: string): ComposerProfile | undefined {
  return COMPOSERS.find((composer) => composer.id === composerId);
}

export function getPerformerById(
  performerId: string,
): PerformerProfile | undefined {
  return PERFORMERS.find((performer) => performer.id === performerId);
}

export function getRecordingById(
  recordingId: string,
): { work: MusicalWork; recording: Recording } | undefined {
  for (const work of SALON_WORKS) {
    const recording = work.recordings.find((item) => item.id === recordingId);
    if (recording) {
      return { work, recording };
    }
  }
  return undefined;
}
