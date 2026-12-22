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

export const ERA_LABELS: Readonly<Record<EraId, string>> = {
  barokk: 'Barokk',
  klasszika: 'Bécsi klasszika',
  romantika: 'Romantika',
  'huszadik-szazad': '20. század',
};

export const GENRE_LABELS: Readonly<Record<GenreId, string>> = {
  'billentyus-variacio': 'Orgonamű / variáció és fúga',
  szimfonia: 'Szimfónia',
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
  },
  {
    id: 'andres-orozco-estrada',
    name: 'Andrés Orozco-Estrada',
    role: 'karmester',
    activeTradition: 'Bécsi karmesteriskola kortárs dinamizmussal',
    artisticProfile:
      'Bécsben képzett kolumbiai-osztrák karmester, akinek Beethoven-tolmácsolásait élénk ritmikai kontúrok, áttetsző textúrák és közvetlen koncerttermi energia jellemzik.',
    laymanProfile:
      'Lendületes kortárs karmester, akinek koncertjein szinte láthatóvá válik a hangszercsoportok közötti élő, örömteli párbeszéd.',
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
  },
];

export const SALON_WORKS: readonly MusicalWork[] = [
  BACH_BWV582,
  BEETHOVEN_SYM7,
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
