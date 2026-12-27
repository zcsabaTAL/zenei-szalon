import type {
  ComposerProfile,
  EraId,
  GenreId,
  MusicalWork,
  PerformerProfile,
  Recording,
  TimingSource,
} from '../types/musicology';
import { ADAM_O_HOLY_NIGHT } from './works/adam-o-holy-night';
import { ALFONSO_CANTIGAS } from './works/alfonso-cantigas';
import { BACH_BWV140 } from './works/bach-bwv140';
import { BACH_BWV243 } from './works/bach-bwv243';
import { BACH_BWV248 } from './works/bach-bwv248';
import { BACH_BWV582 } from './works/bach-bwv582';
import { BACH_BWV988 } from './works/bach-bwv988';
import { BAKFARK_FANTASIA } from './works/bakfark-fantasia';
import { BARTOK_SZ106 } from './works/bartok-sz106';
import { BEETHOVEN_EGMONT } from './works/beethoven-egmont';
import { BEETHOVEN_SYM5 } from './works/beethoven-sym5';
import { BEETHOVEN_SYM7 } from './works/beethoven-sym7';
import { BEETHOVEN_SYM9 } from './works/beethoven-sym9';
import { BERLIOZ_SYMPHONIE_FANTASTIQUE } from './works/berlioz-symphonie-fantastique';
import { BIZET_CARMEN_OVERTURE_HABANERA } from './works/bizet-carmen-overture-habanera';
import { BRAHMS_HUNGARIAN_DANCES } from './works/brahms-hungarian-dances';
import { BRAHMS_SYM4 } from './works/brahms-sym4';
import { CARMINA_BURANA_MEDIEVAL } from './works/carmina-burana-medieval';
import { CHOPIN_NOCTURNES_OP9 } from './works/chopin-nocturnes-op9';
import { CORELLI_OP6_4 } from './works/corelli-op6-4';
import { CORELLI_OP6_8 } from './works/corelli-op6-8';
import { DANSE_MACABRE_MEDIEVAL } from './works/danse-macabre-medieval';
import { DEBUSSY_LA_MER } from './works/debussy-la-mer';
import { DEBUSSY_SUITE_BERGAMASQUE } from './works/debussy-suite-bergamasque';
import { DUBROVAY_FELLINI } from './works/dubrovay-fellini';
import { DVORAK_CELLO_CONCERTO } from './works/dvorak-cello-concerto';
import { DVORAK_SYM9 } from './works/dvorak-sym9';
import { GRECO_ROMAN_SEIKILOS_MESOMEDES } from './works/greco-roman-seikilos-mesomedes';
import { GRUBER_SILENT_NIGHT } from './works/gruber-silent-night';
import { HANDEL_MESSIAH } from './works/handel-messiah';
import { HANDEL_MESSIAH_PART1 } from './works/handel-messiah-part1';
import { HANDEL_WATER_MUSIC } from './works/handel-water-music';
import { HAYDN_SYM94 } from './works/haydn-sym94';
import { HILDEGARD_O_IGNIS } from './works/hildegard-o-ignis';
import { HOLST_PLANETS } from './works/holst-planets';
import { HURRIAN_HYMN_H6 } from './works/hurrian-hymn-h6';
import { JOSQUIN_AVE_MARIA } from './works/josquin-ave-maria';
import { KODALY_GALANTA } from './works/kodaly-galanta';
import { KODALY_HARY_JANOS } from './works/kodaly-hary-janos';
import { LEONTOVYCH_CAROL } from './works/leontovych-carol';
import { LISZT_SONATA_BMINOR } from './works/liszt-sonata-bminor';
import { LISZT_TOTENTANZ } from './works/liszt-totentanz';
import { MACHAUT_MESSE_NOSTRE_DAME } from './works/machaut-messe-nostre-dame';
import { MAHLER_SYM5 } from './works/mahler-sym5';
import { MONTEVERDI_ORFEO } from './works/monteverdi-orfeo';
import { MOZART_AVE_VERUM } from './works/mozart-ave-verum';
import { MOZART_EINE_KLEINE } from './works/mozart-eine-kleine';
import { MOZART_PIANO_CONCERTO_20 } from './works/mozart-piano-concerto-20';
import { MOZART_ZAUBERFLOTE_OVERTURE } from './works/mozart-zauberflote-overture';
import { MOZART_ZAUBERFLOTE_QUEEN } from './works/mozart-zauberflote-queen';
import { MUSSORGSKY_PICTURES } from './works/mussorgsky-pictures';
import { ORFF_CARMINA_BURANA } from './works/orff-carmina-burana';
import { PAGANINI_CAPRICE_24 } from './works/paganini-caprice-24';
import { PALESTRINA_MISSA_PAPAE_MARCELLI } from './works/palestrina-missa-papae-marcelli';
import { PEROTIN_VIDERUNT_OMNES } from './works/perotin-viderunt-omnes';
import { PROKOFIEV_ROMEO_JULIET } from './works/prokofiev-romeo-juliet';
import { PUCCINI_TOSCA } from './works/puccini-tosca';
import { PURCELL_DIDO_LAMENT } from './works/purcell-dido-lament';
import { RACHMANINOFF_OP3_2 } from './works/rachmaninoff-op3-2';
import { RACHMANINOFF_PIANO_CONCERTO_2 } from './works/rachmaninoff-piano-concerto-2';
import { RAVEL_BOLERO } from './works/ravel-bolero';
import { RICHTER_RECOMPOSED } from './works/richter-recomposed';
import { ROSSINI_BARBER_OVERTURE } from './works/rossini-barber-overture';
import { SATIE_GYMNOPEDIES } from './works/satie-gymnopedies';
import { SCHUBERT_ERLKONIG } from './works/schubert-erlkonig';
import { SCHUBERT_WINTERREISE } from './works/schubert-winterreise';
import { SHOSTAKOVICH_SYM5 } from './works/shostakovich-sym5';
import { SMETANA_MOLDAU } from './works/smetana-moldau';
import { STRAUSS_TILL_EULENSPIEGEL } from './works/strauss-till-eulenspiegel';
import { STRAUSS_ZARATHUSTRA } from './works/strauss-zarathustra';
import { STRAVINSKY_SACRE } from './works/stravinsky-sacre';
import { TCHAIKOVSKY_NUTCRACKER } from './works/tchaikovsky-nutcracker';
import { TELEMANN_HIRTEN } from './works/telemann-hirten';
import { TELEMANN_TRUMPET_D } from './works/telemann-trumpet-d';
import { VAUGHAN_WILLIAMS_LARK } from './works/vaughan-williams-lark';
import { VERDI_AIDA } from './works/verdi-aida';
import { VERDI_NABUCCO_VA_PENSIERO } from './works/verdi-nabucco-va-pensiero';
import { VIVALDI_FOUR_SEASONS } from './works/vivaldi-four-seasons';
import { WAGNER_TRISTAN } from './works/wagner-tristan';
import { WILLIAMS_STAR_WARS_SUITE } from './works/williams-star-wars-suite';
import { ZIMMER_INTERSTELLAR } from './works/zimmer-interstellar';
import {
  COMPOSER_BIOGRAPHIES,
  PERFORMER_BIOGRAPHIES,
} from './composerBiographies';

export const ERA_LABELS: Readonly<Record<EraId, string>> = {
  okor: 'Ókor (Kr. e. 1400 - Kr. u. 500)',
  kozepkor: 'Középkor (500 - 1400)',
  reneszansz: 'Reneszánsz (1400 - 1600)',
  barokk: 'Barokk',
  klasszika: 'Bécsi klasszika',
  romantika: 'Romantika',
  'huszadik-szazad': '20-21. század',
};

export const GENRE_LABELS: Readonly<Record<GenreId, string>> = {
  'okori-himnusz': 'Ókori himnusz / rekonstrukció',
  'regizene-hangszeres': 'Régi hangszeres / udvari zene',
  'billentyus-variacio': 'Billentyűs variáció és fúga',
  szimfonia: 'Szimfónia',
  zongoraszonata: 'Zongoraszonáta',
  'zenekari-mu': 'Zenekari mű',
  versenymu: 'Versenymű',
  kamarazene: 'Kamarazene',
  opera: 'Operaária / színpadi zene',
  oratorium: 'Oratórium / kantáta',
  korusmu: 'Kórusmű / motetta',
  zongoramu: 'Zongoramű',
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
      'A klasszikus szonáta- és szimfóniaforma megújítója, aki a motivikus sűrítést, a ritmikai energiát és a távoli hangnemi távlatokat drámai, egész ciklust átfogó építészetté emelte. A modern szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) szemléletében monumentális lassú bevezetései az expozíción kívüli keretmodulként (framing module) készítik elő a P-TR-MC-S-EEC rotációt, súlyponti kódái pedig az ESC (I:PAC) zárlat után jóval túlmutatnak a puszta kodettán: új hangnemi és tematikus távlatot nyitnak.',
    laymanSummary:
      'A bécsi klasszika forradalmi alakja, akinél a szimfónia többé nem udvari szórakoztatás, hanem elsöprő erejű személyes és közösségi utazás. Hallgasd, hogyan feszíti meg a klasszikus szonáta szabályait: a lassú bevezetésével hatalmas várakozást épít a főrész elé, a végén pedig a kódája nem egyszerű lecsengés, hanem új energiával berobbanó finálé, tele ellenállhatatlan, táncos ritmikai lendülettel.',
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
      'A romantikus zongoraművészet forradalmasítója, a szimfonikus költemény és a kettős funkciójú szonátaforma megteremtője, valamint a budapesti Zeneakadémia alapítója, aki a tematikus transzformációval utat nyitott a huszadik század felé. A szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) fogalmaival élve egytételes nagyformája célszerű deformáció (deformation): a teljes négytételes szimfonikus ciklust egyetlen óriási P-TR-MC-S-EEC, kidolgozás, repríz (ESC) és kóda rotációba sűríti, életben tartva a klasszikus zárlati logikát.',
    laymanSummary:
      'A zongora mágusa és a magyar zenekultúra egyik legnagyobb alapítója: nemcsak elképesztő virtuozitással újította meg hangszerét, hanem olyan merész formákat teremtett, amelyekben ugyanaz a néhány hang képes viharos drámává és gyengéd szerelmi énekké is átváltozni. A h-moll szonátában egyetlen félórás utazásba sűríti a klasszikus négytételes formát, bátran átalakítva a megszokott szabályokat úgy, hogy közben végig érthetően vezet a drámán át a megbékélésig.',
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
      'A romantikus szimfónia és kamarazene klasszikus arányőrzője és belső megújítója, aki Bach kontrapunktját, Beethoven szonátadramaturgiáját és a fejlesztő variálás sűrű motivikus hálóját forrasztotta egybe. Harmóniavilágának mélységét a névrokon (azonos alaphangú) dúr-moll kölcsönzés (modal mixture: ♭VI, iv, Picardiai terc kadenciális moduláció nélküli árnyalatai) és a dominánst feszülten előkészítő kromatikusan alterált szubdominánsok (nápolyi N6 és bővített szextakkordok le-fi feszültsége; Open Music Theory, Shaffer, Hughes, Moseley, 2014) teszik összetéveszthetetlenné.',
    laymanSummary:
      'A nagy romantikus mester, aki a régi korok (Bach és Beethoven) szilárd építészetét mély, őszi romantikus szenvedéllyel töltötte meg: zenéjében minden apró dallammagból gazdag, összefüggő világ nő ki. Ha figyeled a harmóniáit, érezni fogod a jellegzetes „brahmsi” borzongást: bátran kölcsönöz sötétebb moll vagy fényesebb dúr színeket anélkül, hogy elhagyná az alaphangnemet, és feszült, sűrű előkészítő akkordokkal mélyíti el a fordulópontokat.',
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
  {
    id: 'corelli',
    fullName: 'Arcangelo Corelli',
    shortName: 'Corelli',
    birthYear: 1653,
    deathYear: 1713,
    era: 'barokk',
    portraitSummary:
      'A barokk hegedűművészet, a triószonáta és a római concerto grosso klasszikus arányteremtője, akinél a szuszpenziós ellenpont és a dúr-moll tonalitás nemes egyensúlya két évszázadra mintává vált.',
    laymanSummary:
      'Az itáliai barokk vonószene nagy mestere, aki megteremtette a kis szólistacsoport és a nagy vonószenekar párbeszédét, és megajándékozta a világot a legbékésebb karácsonyi Pastorale dallamával.',
    stylisticHallmarks: [
      'Concertino és ripieno egyensúlyos párbeszéde (concerto grosso)',
      'Kifejező szuszpenziók (késleltetett disszonanciák) és kvintkörös szekvenciák',
      'Siciliana-pastorale 12/8-os ünnepi hangszínvilág',
    ],
    ...COMPOSER_BIOGRAPHIES.corelli!,
  },
  {
    id: 'vivaldi',
    fullName: 'Antonio Vivaldi',
    shortName: 'Vivaldi',
    birthYear: 1678,
    deathYear: 1741,
    era: 'barokk',
    portraitSummary:
      'A velencei késő barokk zseniális újítója, aki a háromtételes szólóversenyművet, a dinamikus ritornell-formát és a hangszeres programzenét világhírű, energiától szikrázó művészi nyelvre emelte. Programatikus karakterfestésében az Open Music Theory (Shaffer, Hughes, Moseley, 2014) metrum-kontrasztja is kulcsszerepet kap: a kettes lüktetés-osztású egyszerű (simple) 4/4-es és 3/4-es ritornelleket és viharokat élesen szembeállítja a pontozott negyedre épülő, hármas osztású összetett (compound) 12/8-os pásztortánccal.',
    laymanSummary:
      'A „Vörös Pap” néven ismert velencei hegedűvirtuóz, aki képes volt madárdalt, nyári vihart, ugató kutyát és téli fagyot is kristálytiszta, sodró lendületű barokk zenévé varázsolni. Figyeld meg nála a ritmusok játékát: az energikus viharokhoz és ünnepi témákhoz pattogó, kettes osztású lüktetést választ, a Tavasz pásztortáncához viszont ringatózó, hármas osztású 12/8-os táncmetrumra vált!',
    stylisticHallmarks: [
      'Háromtételes szólóversenymű és szikrázó ritornell-architektúra',
      'Szonettekre épülő, plasztikus hangszeres programzene',
      'Virtuóz vonóstechnikák (bariolage, tremoló, pizzicato, sordinó)',
    ],
    ...COMPOSER_BIOGRAPHIES.vivaldi!,
  },
  {
    id: 'haydn',
    fullName: 'Joseph Haydn',
    shortName: 'Haydn',
    birthYear: 1732,
    deathYear: 1809,
    era: 'klasszika',
    portraitSummary:
      'A bécsi klasszikus szimfónia és vonósnégyes megteremtője, aki a tömör motivikus kidolgozást, a ragyogó szonátaforma-egyensúlyt és a szellemes zenei humort egységes nagyformai építészetté emelte. A modern szonátaelmélet (Open Music Theory: Shaffer, Hughes, Moseley, 2014) tükrében művei állandó, szellemes párbeszédben állnak a klasszikus normákkal (defaults) és eltérésekkel (deformations): az expozíción kívüli lassú bevezetések, a retorikus mediális cezúra (MC), az EEC és ESC kadenciális pillérek és a monotematikus melléktémák (S kibontása P-ből) mestere.',
    laymanSummary:
      'A szimfónia atyja, aki csaknem harminc évig az Esterházy hercegek magyarországi kastélyában kísérletezett saját zenekarával, majd Londonban világsikerű, tréfás és életörömtől sugárzó mesterműveket alkotott. Ha figyeled, hogyan építi fel a szonátáit, észre fogod venni a pajkos zenei humorát: egy lassú, kíváncsi bevezetéssel felhúzza a függönyt, feszült kis szünettel készíti elő az új dallamot, sőt gyakran ugyanabból az egyetlen dallamötletből növeszt ki egész tételrészeket!',
    stylisticHallmarks: [
      'Lassú bevezetések és tömör, szellemes szonátaforma-kidolgozás',
      'Váratlan dinamikai, ritmikai és harmóniai meglepetések (szimfonikus humor)',
      'Scherzo-sebességű menüettek és karaktergazdag variációsorozatok',
    ],
    ...COMPOSER_BIOGRAPHIES.haydn!,
  },
  {
    id: 'puccini',
    fullName: 'Giacomo Puccini',
    shortName: 'Puccini',
    birthYear: 1858,
    deathYear: 1924,
    era: 'romantika',
    portraitSummary:
      'A késő romantikus és verista olasz opera legnagyobb színházi géniusza, akinél a félreismerhetetlen dallamérzék, a wagneri motívumszövés és a lélektani pontosságú zenekari hangfestészet elsöprő erejű zenedrámává olvad. Harmóniai eszköztárában a névrokon (azonos alaphangú) dúr-moll kölcsönzések (modal mixture) és a kromatikusan alterált szubdominánsok (nápolyi és bővített szextakkordok; Open Music Theory, Shaffer, Hughes, Moseley, 2014) a tonális központ megtartása mellett válnak azonnali színpadi lélektanná.',
    laymanSummary:
      'Az olasz opera varázslója, aki olyan szívbemarkoló áriákat és filmszerűen feszült színpadi pillanatokat írt, hogy pár perc alatt mélyen átélheted szereplői szerelmét, félelmét és életvágyát. Titka a harmóniáiban is rejlik: egyetlen váratlanul kölcsönzött, elsötétülő vagy hirtelen felragyogó akkorddal képes azonnal elszorítani a torkodat anélkül, hogy elveszítenéd a dallam biztos talaját.',
    stylisticHallmarks: [
      'Verista lélektani realizmus és filmszerű színpadi időzítés',
      'Zenekari motívum-emlékezet és parlando-recitativo átcsapása lírai csúcspontba',
      'Késő romantikus kromatika és bársonyos fafúvós-vonós hangszerelés',
    ],
    ...COMPOSER_BIOGRAPHIES.puccini!,
  },
  {
    id: 'dubrovay',
    fullName: 'Dubrovay László',
    shortName: 'Dubrovay László',
    birthYear: 1943,
    deathYear: undefined,
    era: 'huszadik-szazad',
    portraitSummary:
      'Kossuth-díjas magyar zeneszerző és a Nemzet Művésze, aki Stockhausen kölni elektronikus-akusztikai műhelyének felhang-gondolkodását a budapesti Zeneakadémia nagy virtuóz hangszeres és Liszt-parafrázis hagyományával ötvözte.',
    laymanSummary:
      'Élő, Kossuth-díjas magyar zeneszerző, aki a modern hangzásokat és a régi nagy virtuóz zongorastílust összekapcsolva rendkívül színes, színház- és filmszerű koncertműveket alkot.',
    stylisticHallmarks: [
      'Természetes felhangsorra és rezonanciára épülő kortárs harmóniavilág',
      'Liszt-hagyományból táplálkozó virtuóz zongoratechnika és parafrázis-művészet',
      'Filmes karakterváltások, költői-groteszk hangulatkontrasztok',
    ],
    ...COMPOSER_BIOGRAPHIES.dubrovay!,
  },
  {
    id: 'stravinsky',
    fullName: 'Igor Stravinsky',
    shortName: 'Stravinsky',
    birthYear: 1882,
    deathYear: 1971,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi ritmus, metrum és zenekari hangszín legnagyobb forradalmára, akinek három stíluskorszaka (orosz balettek, neoklasszicizmus, kései szerializmus) alapjaiban rajzolta újra a modern zenét. Az Open Music Theory (Shaffer, Hughes, Moseley, 2014) pulzusréteg-modellje pontosan megvilágítja forradalmát: miközben a gyors osztásréteg (division layer, a nyolcadok és tizenhatodok) borotvaélesen állandó marad, Sztravinszkij szétrobbantja a szabványos páros, hármas és négyes csoportosítási réteget (grouping layer) folyamatosan változó, aszimmetrikus ütemekkel és ütemvonalon átkötött (tie) hangsúlyokkal.',
    laymanSummary:
      'A modern zene nagy megújítója, aki 1913-ban a Tavaszi áldozat vad, kiszámíthatatlan dobütéseivel és elemi erejű zenekari színeivel a zenetörténet leghíresebb bemutatóbotrányát robbantotta ki. Ha belefülelsz, azonnal érteni fogod a ritmusa titkát: az apró, gyors lüktetés végig tűpontosan fut a háttérben, de Sztravinszkij szándékosan szétveri a megszokott kettes-hármas-négyes számolást, és ütemvonalakon átnyúló hangsúlyokkal mindig meglepő helyen csap le!',
    stylisticHallmarks: [
      'Poliritmia, folyamatos aszimmetrikus ütemváltások és makacs ostinatók',
      'Oktatonikus hangsorok és éles politonális akkordütközések',
      'Blokkszerű montázsforma és extrém fafúvós-ütőhangszeres regiszterek',
    ],
    ...COMPOSER_BIOGRAPHIES.stravinsky!,
  },
  {
    id: 'mussorgsky',
    fullName: 'Modeszt Muszorgszkij',
    shortName: 'Muszorgszkij',
    birthYear: 1839,
    deathYear: 1881,
    era: 'romantika',
    portraitSummary:
      'Az orosz „Ötök” legmerészebb, önálló hangú realistája, aki az orosz beszéd lejtéséből, a paraszti népzenéből és a nyers modális harmóniákból teremtett felejthetetlen zenei képeket.',
    laymanSummary:
      'Rendkívül eredeti orosz zeneszerző, aki elhunyt festő barátja kiállítását járva tíz felejthetetlen zenei festményt és összekötő sétadallamot (Promenádot) írt zongorára.',
    stylisticHallmarks: [
      'Orosz népzenei és egyházi modalitás, pentaton dallammagok',
      'Aszimmetrikus (5/4 - 6/4) sétaritmus és ciklikus visszatérő Promenád-forma',
      'Nyers, plasztikus lélektani és groteszk karakterfestészet',
    ],
    ...COMPOSER_BIOGRAPHIES.mussorgsky!,
  },
  {
    id: 'ravel',
    fullName: 'Maurice Ravel',
    shortName: 'Ravel',
    birthYear: 1875,
    deathYear: 1937,
    era: 'huszadik-szazad',
    portraitSummary:
      'A francia modernizmus órásmesteri pontosságú költője és minden idők egyik legnagyobb hangszerelője, aki Muszorgszkij Egy kiállítás képei zongoraciklusát 1922-ben a szimfonikus hangszínművészet csúcsára emelte.',
    laymanSummary:
      'A zenekari színek varázslója: olyan kifinomult füllel hallotta meg minden hangszer titkos erejét, hogy 1922-ben Muszorgszkij zongoradarabjából altszaxofonnal, tubával és csőharangokkal a világ egyik leglátványosabb nagyzenekari remekművét teremtette meg.',
    stylisticHallmarks: [
      'Órásmesteri pontosságú hangszerelés és összetéveszthetetlen szólóhangszínek',
      'Modális francia harmóniák, spanyol-baszk ritmusok és áttetsző formafegyelem',
      'Zongoratextúrák szimfonikus színpalettává való átlényegítése',
    ],
    ...COMPOSER_BIOGRAPHIES.ravel!,
  },
  {
    id: 'vaughan-williams',
    fullName: 'Ralph Vaughan Williams',
    shortName: 'Vaughan Williams',
    birthYear: 1872,
    deathYear: 1958,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi angol zenei reneszánsz központi alakja, aki az angol népdalgyűjtés pentaton-modális dallamvilágát a Tudor-kori polifóniával és Ravel áttetsző hangszerelésével egyesítette. Harmóniai nyelvezetében a modális kölcsönzés (modal mixture) és a dór-pentaton fokok megerősítő modulációs zárlat nélkül színezik át a hangteret (Open Music Theory: Shaffer, Hughes, Moseley, 2014), megteremtve az angol pasztorális zene lebegő időtlenségét.',
    laymanSummary:
      'Az angol táj és a békés természet festője: régi falusi népdalokból és szárnyaló vonóshangokból megalkotta a brit zene egyik legkedveltebb, nyugodt remekművét, A felröppenő pacsirtát. Zenéjében azért érzed azt a különleges, súlytalan lebegést, mert finoman kölcsönöz más ősi hangsorokból akkordokat anélkül, hogy éles hangnemváltással megtörné a békés táj hangulatát.',
    stylisticHallmarks: [
      'Angol népdal-modalitás (dór, mixolíd) és nyitott pentaton dallamívek',
      'Ütemvonal nélküli, lebegő kadencia-szabadság és pasztorális kamarazene',
      'Tudor-kori polifonikus harmóniák és áttetsző fafúvós-vonós hangszínek',
    ],
    ...COMPOSER_BIOGRAPHIES['vaughan-williams']!,
  },
  {
    id: 'mozart',
    fullName: 'Wolfgang Amadeus Mozart',
    shortName: 'Mozart',
    birthYear: 1756,
    deathYear: 1791,
    era: 'klasszika',
    portraitSummary:
      'A bécsi klasszika univerzális géniusza, akinél a szonátaforma drámai tökéletessége, a bachi kontrapunkt és a kivételes dallamérzék az utolsó év egyházi remekeiben (Ave verum corpus, Requiem) transzcendens tisztasággá nemesedett.',
    laymanSummary:
      'A klasszikus zene egyik legfényesebb csillaga, aki csodagyerekként járta be Európát, és mindössze harmincöt éves koráig több mint hatszáz időtlen mesterművet írt az operáktól a legtisztább, szívet megindító kórusimákig.',
    stylisticHallmarks: [
      'Kristálytiszta klasszikus arányok és természetes, éneklő dallamvezetés',
      'Merész, lélektani erejű kromatikus és enharmonikus modulációk',
      'Sotto voce egyházi áhítat és áttetsző, kánonszerű polifónia',
    ],
    ...COMPOSER_BIOGRAPHIES.mozart!,
  },
  {
    id: 'max-richter',
    fullName: 'Max Richter',
    shortName: 'Max Richter',
    birthYear: 1966,
    deathYear: undefined,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 21. századi posztminimalizmus meghatározó német-brit zeneszerzője, aki Luciano Berio műhelyéből indulva a barokk kánont (Vivaldi) repetitív hurkokkal, fáziseltolódással és elektronikus hangszínekkel kapcsolja össze. Az Open Music Theory (Shaffer, Hughes, Moseley, 2014) metrumelmélete felől nézve Richter Vivaldi szabályos barokk egyszerű és összetett pulzuscsoportosítását bontja fel tudatosan aszimmetrikus, eltolódó posztminimalista hurkokká.',
    laymanSummary:
      'Napjaink egyik legismertebb élő klasszikus zeneszerzője, aki a régi mesterek szépségét a modern filmzene és a hipnotikus, ismétlődő ritmusok világával ötvözi, ahogyan Vivaldi Négy évszakának 2012-es újrakomponálásában is hallhatod. A legizgalmasabb fogása, hogy fogja Vivaldi ismerős, szabályos barokk dallamait, majd szándékosan megbillenti a lüktetésüket, és páratlanul ugráló, sodró modern hurkokba rendezi át őket!',
    stylisticHallmarks: [
      'Posztminimalista hurkok, aszimmetrikus ütemváltások és fáziseltolódás',
      'Barokk alapanyag radikális szerkezeti újrakomponálása (Recomposed)',
      'Kamaravonós hangzás és finom analóg elektronikus rétegek szintézise',
    ],
    ...COMPOSER_BIOGRAPHIES['max-richter']!,
  },
  {
    id: 'kodaly',
    fullName: 'Kodály Zoltán',
    shortName: 'Kodály Zoltán',
    birthYear: 1882,
    deathYear: 1967,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi magyar nemzeti szimfonikus, kórus- és zenepedagógiai kultúra megteremtője, aki a magyar népdalkincset és a 19. századi verbunkost ragyogó zenekari színekkel és koncertcimbalommal emelte világrangra.',
    laymanSummary:
      'Bartók Béla legnagyobb pályatársa és a magyar zenei nevelés atyja: gyermekkori galántai emlékeiből és a nagyotmondó huszár, Háry János meséiből olyan tüzes, humoros és megható magyar zenekari darabokat írt, amelyeket az egész világ imád.',
    stylisticHallmarks: [
      'Magyar pentaton népdal-líra és 19. századi verbunkos-dramaturgia',
      'A magyar koncertcimbalom és fafúvós szólisták szimfonikus reflektorfénye',
      'Tiszta a cappella kóruspolifónia és világhírű zenepedagógiai örökség',
    ],
    ...COMPOSER_BIOGRAPHIES.kodaly!,
  },
  {
    id: 'leontovych',
    fullName: 'Mykola Leontovych',
    shortName: 'Leontovych',
    birthYear: 1877,
    deathYear: 1921,
    era: 'huszadik-szazad',
    portraitSummary:
      'Az ukrán a cappella kórusművészet 20. század eleji mestere, aki ősi ukrán rituális népdalok apró dallammagjaiból (köztük a négyhangos Scsedrikből) épített kristálytiszta polifonikus miniatűröket.',
    laymanSummary:
      'Ukrán zeneszerző és karnagy, akinek egyetlen négyhangos régi népdalból született kórusdarabja, a Scsedrik ma Carol of the Bells néven a világ egyik legismertebb és legizgalmasabb karácsonyi zenéje.',
    stylisticHallmarks: [
      'Négyhangos népi ostinatóra rétegzett imitatív a cappella polifónia',
      'Ukrán rituális népdalkincs (scsedrivka) műzenei megújítása',
      'Plasztikus szólam-ellentétek, dinamikai hullámok és harangutánzó zárás',
    ],
    ...COMPOSER_BIOGRAPHIES.leontovych!,
  },
  {
    id: 'tchaikovsky',
    fullName: 'Pjotr Iljics Csajkovszkij',
    shortName: 'Csajkovszkij',
    birthYear: 1840,
    deathYear: 1893,
    era: 'romantika',
    portraitSummary:
      'A romantikus szimfónia, versenymű és klasszikus balettzene egyik legnagyobb dallam- és hangszínmestere, aki A diótörővel a szimfonikus zenekarba emelte a párizsi cselesztát és megteremtette a karácsonyi mesezene etalonját.',
    laymanSummary:
      'A romantika egyik legellenállhatatlanabb dallamírója és a karácsonyi balett varázslója: A diótörő csillogó cselesztaszólóival és a Virágkeringővel több mint százharminc éve elvarázsol kicsiket és nagyokat.',
    stylisticHallmarks: [
      'Szimfonikus léptékű balett-dramaturgia és karaktertánc-paletta',
      'Úttörő hangszerelés (a Mustel-cseleszta 1892-es világpremierje)',
      'Szenvedélyes romantikus dallamívek és kristálytiszta regiszter-kontrasztok',
    ],
    ...COMPOSER_BIOGRAPHIES.tchaikovsky!,
  },
  {
    id: 'handel',
    fullName: 'Georg Friedrich Händel',
    shortName: 'Händel',
    birthYear: 1685,
    deathYear: 1759,
    era: 'barokk',
    portraitSummary:
      'A kozmopolita késő barokk opera és az angol nyelvű bibliai oratórium megteremtője, akinek 1741-es Messiása és Halleluja kórusa a homofon akklamációt és a barokk fúgát páratlan közösségi drámává forrasztja. A nyugati zene hat alaptípusú metrumának (Open Music Theory: Shaffer, Hughes, Moseley, 2014) tankönyvi tisztaságú mestere: a Messiás I. részében az egyszerű hármas 3/4-et (ütemvonalon átkötött hemiolákkal), az összetett páros 6/8-ot és a pásztori összetett négyes 12/8-ot egyaránt kristálytiszta kifejezőerővel váltogatja.',
    laymanSummary:
      'Bach kortársa és a londoni barokk zene királya, aki 1741-ben mindössze 24 nap alatt megírta a Messiás oratóriumot, benne a világhírű Halleluja kórussal, amelyet ma is ünnepi állva hallgatás övez világszerte. Ha figyeled a Messiás karácsonyi részét, azonnal meghallod, milyen mesterien játszik a ritmusokkal: a táncos 3/4-es örömkórustól a hintázó 6/8-os jó híren át a négy nagy hullámban ringatózó 12/8-os pásztorzenéig minden hangulathoz megtalálja a tökéletes lüktetést!',
    stylisticHallmarks: [
      'Monumentális angol oratórium-kórusszövés (homofónia, unisono és fúga)',
      'Olasz bel canto dallamosság és német ellenpontos fegyelem szintézise',
      'Királyi trombita-üstdob hangzás és drámai retorikai csendek',
    ],
    ...COMPOSER_BIOGRAPHIES.handel!,
  },
  {
    id: 'gruber',
    fullName: 'Franz Xaver Gruber',
    shortName: 'F. X. Gruber',
    birthYear: 1787,
    deathYear: 1863,
    era: 'romantika',
    portraitSummary:
      'Osztrák kántor, orgonista és egyházi zeneszerző, aki 1818 szentestéjén Joseph Mohr versére megkomponálta a Csendes éj (Stille Nacht) tizenkét ütemes, 6/8-os pasztorál-dallamát.',
    laymanSummary:
      'Salzburg környéki falusi tanító és orgonista, aki 1818. december 24-én néhány óra alatt megírta a Csendes éj dallamát, és ezzel az egész emberiség legbékésebb karácsonyi énekét ajándékozta a világnak.',
    stylisticHallmarks: [
      'Tiszta, 6/8-os siciliano-pasztorál bölcsődal-lüktetés',
      'Tökéletes arányú, három alapfokú harmóniára épülő strófikus dallamív',
      'Osztrák biedermeier és alpesi népéneki meghittség',
    ],
    ...COMPOSER_BIOGRAPHIES.gruber!,
  },
  {
    id: 'telemann',
    fullName: 'Georg Philipp Telemann',
    shortName: 'Telemann',
    birthYear: 1681,
    deathYear: 1767,
    era: 'barokk',
    portraitSummary:
      'A barokk és a kora gáláns stílus (Empfindsamkeit) legtermékenyebb német mestere, Bach és Händel személyes barátja, C. P. E. Bach keresztapja, aki a német, francia és olasz „vegyes stílust” páratlan hangszerismerettel egyesítette.',
    laymanSummary:
      'Bach és Händel jóbarátja, akit a saját korában Németország leghíresebb zeneszerzőjeként ünnepeltek: több mint háromezer ragyogó, friss dallamú darabot írt, köztük a barokk trombitairodalom legnépszerűbb versenyművét és egy meghitt betlehemi karácsonyi kantátát.',
    stylisticHallmarks: [
      'Vegyes stílus (vermischter Geschmack): francia, olasz és német elemek egysége',
      'Királyi barokk clarino-trombita és színes fafúvós-hangszerelés',
      'Kései érzékeny stílus (Empfindsamkeit) és költői accompagnato hangfestés',
    ],
    ...COMPOSER_BIOGRAPHIES.telemann!,
  },
  {
    id: 'adam',
    fullName: 'Adolphe Adam',
    shortName: 'Adolphe Adam',
    birthYear: 1803,
    deathYear: 1856,
    era: 'romantika',
    portraitSummary:
      'A párizsi romantikus balettzene (Giselle) és a francia opéra-comique mestere, akinek 1847-es Cantique de Noël (O Holy Night) című karácsonyi himnusza operai ívvel, 12/8-os összetett négyes metrumú (compound quadruple, négy pontozott negyedre osztott; Open Music Theory, Shaffer, Hughes, Moseley, 2014) pasztorális lüktetéssel, valamint a középrész diatonikus párhuzamos moll és mediáns árnyékolásával (vi - iii - ii - vi, élénk kontrasztban a későbbi romantikus feldolgozások névrokon modal mixture színeivel) hódította meg a világot.',
    laymanSummary:
      'A világhírű Giselle balett francia zeneszerzője, aki 1847-ben egy dél-franciaországi kisváros felkérésére megkomponálta a világ egyik legünnepélyesebb, libabőrös karácsonyi énekét, az O Holy Night (Ó, szent éj) dallamát. Két zseniális eszközzel ragad magával: a 12/8-os, négy nagy éjszakai hullámban ringatózó lüktetéssel és a „Fall on your knees!” sor hirtelen elsötétülő moll fordulatával, amelyből az égig szárnyal a csúcspont!',
    stylisticHallmarks: [
      'Romantikus francia dallamív és operai csúcspont-építés',
      '12/8-os himnikus-pasztorális lüktetés és színgazdag kíséret',
      'A klasszikus balett korai vezérmotívum-dramaturgiája (Giselle)',
    ],
    ...COMPOSER_BIOGRAPHIES.adam!,
  },
  {
    id: 'prokofiev',
    fullName: 'Szergej Szergejevics Prokofjev',
    shortName: 'Prokofjev',
    birthYear: 1891,
    deathYear: 1953,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi orosz neoklasszicizmus és szimfonikus balett mestere, aki a metsző ritmikai élű groteszk karaktereket, az oktatonikus-kromatikus elmozdulásokat és a ragyogó lírai dallamíveket páratlan színpadi erővel egyesítette.',
    laymanSummary:
      'A modern orosz balett és mesezene óriása, aki a Péter és a farkas mellett a 20. század egyik legdrámaibb színpadi zenéjét, a Rómeó és Júliát és annak félelmetes Lovagok táncát ajándékozta a világnak.',
    stylisticHallmarks: [
      'Oktatonikus és kromatikus harmóniai elmozdulások tonális keretben',
      'Metsző, pontozott ritmikájú színpadi karakterfestés és groteszk irónia',
      'Ragyogó lírai balettdallamok és karakteres fafúvós-rézfúvós kontrasztok',
    ],
    ...COMPOSER_BIOGRAPHIES.prokofiev!,
  },
  {
    id: 'wagner',
    fullName: 'Richard Wagner',
    shortName: 'Wagner',
    birthYear: 1813,
    deathYear: 1883,
    era: 'romantika',
    portraitSummary:
      'A 19. századi zenedráma, a vezérmotívum-technika és a végtelen kromatikus dallam megteremtője, akinek 1859-es Trisztán és Izoldája (és annak nyitó Trisztán-akkordja) alapjaiban formálta át a nyugati harmóniatörténetet.',
    laymanSummary:
      'A romantikus opera forradalmára és a bayreuthi színház megálmodója, aki a Trisztán és Izoldában megalkotta a zenetörténet leghíresebb, vágyakozó, megoldás nélkül lebegő harmóniáját.',
    stylisticHallmarks: [
      'Trisztán-kromatika, késleltetett tonikai oldások és enharmonikus modulációk',
      'Vezérmotívumok (Leitmotiv) sűrű szimfonikus szövése és végtelen dallam',
      'Gesamtkunstwerk: zene, költészet és színház monumentális egysége',
    ],
    ...COMPOSER_BIOGRAPHIES.wagner!,
  },
  {
    id: 'richard-strauss',
    fullName: 'Richard Strauss',
    shortName: 'R. Strauss',
    birthYear: 1864,
    deathYear: 1949,
    era: 'romantika',
    portraitSummary:
      'A késő romantikus szimfonikus költemény és a 20. század eleji német opera virtuóz hangszerelője, aki Liszt formai örökségét és Wagner kromatikáját filozofikus nagyzenekari építészetté és bitonális távlatokká fokozta.',
    laymanSummary:
      'A nagyzenekar egyik legmerészebb festője: az Imígyen szóla Zarathustra ikonikus, földrengető napfelkelte-fanfárját ma az egész világ ismeri, miközben a teljes szimfonikus költemény mély, izgalmas utazás az emberi kíváncsiságról.',
    stylisticHallmarks: [
      'Virtuóz nagyzenekari hangszerelés és ragyogó kürt-rézfúvós hangzás',
      'Irodalmi és filozófiai ihletésű, egyetlen ívű szimfonikus költemények',
      'Merész kromatika, C-dúr és H-dúr közötti bitonális feszültség',
    ],
    ...COMPOSER_BIOGRAPHIES['richard-strauss']!,
  },
  {
    id: 'hans-zimmer',
    fullName: 'Hans Florian Zimmer',
    shortName: 'Hans Zimmer',
    birthYear: 1957,
    deathYear: undefined,
    era: 'huszadik-szazad',
    portraitSummary:
      'A kortárs szimfonikus filmzene egyik legnagyobb hatású német zeneszerzője, aki az elektronikus hangtervezést, a posztminimalista ostinatót és a monumentális katedrális-orgona akusztikáját egyesíti nagyzenekari dramaturgiával.',
    laymanSummary:
      'Napjaink legismertebb filmzeneszerzője, aki az Interstellar zenéjében egy évszázados londoni templomi nagyorgonát állított a csillagközi utazás középpontjába, közvetlen hidat verve Bach világa és a modern mozi közé.',
    stylisticHallmarks: [
      'Minimalista ostinato-építkezés és fokozatos hangszeres sűrítés',
      'Monumentális templomi nagyorgona és modern szimfonikus zenekar szintézise',
      'Modális és neo-riemanni filmes akkordkapcsolatok (Hollywood cadences)',
    ],
    ...COMPOSER_BIOGRAPHIES['hans-zimmer']!,
  },
  {
    id: 'rachmaninoff',
    fullName: 'Szergej Vasziljevics Rahmanyinov',
    shortName: 'Rahmanyinov',
    birthYear: 1873,
    deathYear: 1943,
    era: 'romantika',
    portraitSummary:
      'A késő romantikus orosz zongoraművészet és szimfonizmus utolsó nagy klasszikusa, akinél az ortodox harangzúgás akusztikája, a modális melankólia és a zongorai polifónia páratlan előadói hitelességgel forrt egybe.',
    laymanSummary:
      'Elképesztő kezű zongoravirtuóz és szívhez szóló orosz zeneszerző: 19 évesen írt cisz-moll prelűdje úgy zeng, mint a régi moszkvai templomok hatalmas bronzharangjai, és a Szalonban maga a szerző is eljátssza neked!',
    stylisticHallmarks: [
      'Orosz harang-akusztikát idéző mély basszusmotívumok és négy-kottasoros zongoraklimaxok',
      'Modális (eól-dór) színezetű, hosszan ívelő romantikus dallamvezetés',
      'Többszólamú, nagyzenekari telt hangzású zongoraletét',
    ],
    ...COMPOSER_BIOGRAPHIES.rachmaninoff!,
  },
  {
    id: 'hurrian-scribe',
    fullName: 'Ammurapi és az ugariti hurrita kottajegyzők',
    shortName: 'Ugariti hurrita írnok',
    birthYear: -1400,
    deathYear: -1400,
    era: 'okor',
    portraitSummary:
      'A Kr. e. 1400 körüli ugariti (ma Rász Samra, Szíria) királyi palota írnok- és zenészműhelye, amely az emberiség legkorábbi fennmaradt, babilóniai ékírásos hangköznevekkel és diatonikus hangolási utasításokkal ellátott himnuszát (h.6) ránk hagyta (Jay Rahn, 2022).',
    laymanSummary:
      'Háromezer-négyszáz éve egy ókori közel-keleti agyagtáblába vésték az emberiség legelső lejegyzett dalát, a Nikkal istennőhöz szóló hurrita himnuszt: ez az első kézzelfogható hangzó üzenet az ősi mezopotámiai hangolásról!',
    stylisticHallmarks: [
      'Babilóniai ékírásos hangköz- és húrnevek (sammû / líra hangolás)',
      'Hétfokú diatonikus hangkészlet kvint-kvart ciklusra építve',
      'Kultikus közel-keleti himnuszszöveg és korai hangszeres kíséret',
    ],
    ...COMPOSER_BIOGRAPHIES['hurrian-scribe']!,
  },
  {
    id: 'mesomedes',
    fullName: 'Krétai Meszomédész és Szeikilosz (római császárkor)',
    shortName: 'Meszomédész / Szeikilosz',
    birthYear: 130,
    deathYear: 130,
    era: 'okor',
    portraitSummary:
      'Hadrianus császár udvari kitharódosza és a kis-ázsiai Tralleiszből ismert Szeikilosz síroszlopa együtt őrzik az antik görög-római világ legépebben fennmaradt, vokális betűkottával és ritmusjelekkel ellátott dallamait (Aleksey Nikolsky, 2016; Jorge Bergua Cavero, 2013).',
    laymanSummary:
      'Az ókori Római Birodalom görög zenei kultúrájának két legbecsesebb hangzó emléke: Szeikilosz kőbe vésett, „ragadd meg a napot” életigenlő dala és Hadrianus császár kedvenc udvari zenészének, Meszomédésznek a Múzsához írt himnusza.',
    stylisticHallmarks: [
      'Antik görög vokális betűkotta (magasság- és ritmusjelekkel)',
      'Modális dallamvezetés (jón és hipolíd színezetek) és kitharakíséret',
      'Római császárkori lírai költészet és aquincumi hydraulis-kontextus',
    ],
    ...COMPOSER_BIOGRAPHIES.mesomedes!,
  },
  {
    id: 'hildegard',
    fullName: 'Bingeni Szent Hildegárd',
    shortName: 'Szent Hildegárd',
    birthYear: 1098,
    deathYear: 1179,
    era: 'kozepkor',
    portraitSummary:
      'A 12. századi Rajna-vidék látnok apátnője, polihisztora és a nyugati zenetörténet első név szerint széles körben ismert női zeneszerzője, akinek Symphonia-gyűjteménye szárnyaló, több mint két oktávot bejáró egyszólamú dallamíveivel újította meg a liturgikus éneket (Nathaniel M. Campbell, 2013).',
    laymanSummary:
      'Rendkívüli középkori apátnő, természettudós és zeneszerző, aki közel kilencszáz éve olyan lebegő, égbe szárnyaló női énekeket írt, amelyek ma is meditatív, hipnotikus erővel ragadnak magukkal.',
    stylisticHallmarks: [
      'Tág hangterjedelmű, kvint- és oktávugrásokkal szárnyaló monofónia',
      'Saját költői látomásokra épülő liturgikus szekvenciák és antifónák',
      'Kifejező melizmák és természetes, lélegző szöveg-dallam egység',
    ],
    ...COMPOSER_BIOGRAPHIES.hildegard!,
  },
  {
    id: 'perotin',
    fullName: 'Pérotin (Perotinus Magnus)',
    shortName: 'Pérotin',
    birthYear: 1160,
    deathYear: 1230,
    era: 'kozepkor',
    portraitSummary:
      'A párizsi Notre-Dame iskola legnagyobb mestere, aki Léonin kétszólamú organum-hagyományát monumentális három- és négyszólamú (organum quadruplum) katedrális-polifóniává és ritmikus móduszokba szervezett többszólamúsággá tágította (David Poirier-Quinot, 2025; Valérie Nunes-Le Page és Frédéric Billiet, 2022).',
    laymanSummary:
      'A párizsi Notre-Dame építésének idején élt zenei látnok, aki a nyolcszáz évvel ezelőtti templomi visszhangot kihasználva először szólaltatott meg egyszerre négy önálló énekszólamot a nyugati zenetörténetben!',
    stylisticHallmarks: [
      'Organum triplum és quadruplum: katedrális-léptékű négyszólamú polifónia',
      'Óriási, kitartott gregorián tenor-pillérek felett pergő ritmikus móduszok',
      'Tudatos építészeti-akusztikai térkezelés a gótikus Notre-Dame szentélyében',
    ],
    ...COMPOSER_BIOGRAPHIES.perotin!,
  },
  {
    id: 'alfonso-x',
    fullName: 'X. (Bölcs) Alfonz kasztíliai király és udvari műhelye',
    shortName: 'X. Alfonz',
    birthYear: 1221,
    deathYear: 1284,
    era: 'kozepkor',
    portraitSummary:
      'Kasztília és León uralkodója, aki toledói és sevillai udvarában keresztény, mór és zsidó tudósok és zenészek együttműködésével (convivencia) létrehozta a 420 galíciai-portugál éneket tartalmazó Cantigas de Santa Maria kódexet (Mercedes Brea López, 2004).',
    laymanSummary:
      'A „Bölcs” melléknévvel tisztelt spanyol király, akinek udvarában több mint négyszáz lendületes, táncos Mária-ének született: a kéziratok színes rajzai ma is megmutatják, milyen sokféle középkori hangszeren zenéltek együtt.',
    stylisticHallmarks: [
      'Virelai és andalúz zajal refrénes (estribillo - mudanza - vuelta) forma',
      'Menzurális ritmuskottázás és élénk táncos hármas lüktetés',
      'Multikulturális (keresztény, arab-andalúz, szefárd) udvari hangszervilág',
    ],
    ...COMPOSER_BIOGRAPHIES['alfonso-x']!,
  },
  {
    id: 'machaut',
    fullName: 'Guillaume de Machaut',
    shortName: 'Machaut',
    birthYear: 1300,
    deathYear: 1377,
    era: 'kozepkor',
    portraitSummary:
      'A 14. századi francia Ars nova legnagyobb költője és zeneszerzője, a reimsi katedrális kanonokja, aki a Messe de Nostre Dame megalkotásával a zenetörténet első ismert, egységes kéz által végigkomponált polifonikus miseciklusát hozta létre (Christina Linklater, 2000).',
    laymanSummary:
      'A késő középkor legnagyobb francia mestere, aki először írt meg egy teljes négyszólamú misét egységes műalkotásként: sűrű, csillogó harmóniái és okos ritmikai szerkezetei egy igazi gótikus üvegablakra emlékeztetnek.',
    stylisticHallmarks: [
      'Ars nova izoritmika: külön ismétlődő ritmus- (talea) és dallamminták (color)',
      'Hocket (szaggatott szólamváltás) és jellegzetes dupla vezetőhangos Machaut-zárlat',
      'A teljes miseordinárium egységes, négyszólamú polifonikus megkomponálása',
    ],
    ...COMPOSER_BIOGRAPHIES.machaut!,
  },
  {
    id: 'codex-buranus',
    fullName: 'A Codex Buranus vágánsköltői (Goliardok)',
    shortName: 'Codex Buranus',
    birthYear: 1230,
    deathYear: 1230,
    era: 'kozepkor',
    portraitSummary:
      'A bajorországi Benediktbeuern kolostorából fennmaradt 13. századi kézirat (Codex Buranus) névtelen vándordiákjai és klerikus költői, akik szatirikus, szerelmi, tavaszi és kocsmadalokban örökítették meg a középkori egyetemi és udvari élet nyers vitalitását (Tuomas M. S. Lehtonen, 1996).',
    laymanSummary:
      'A 13. század lázadó, szellemes vándordiákjai, akik latinul és ófelnémetül írtak dalokat a szeszélyes szerencséről, a szerelemről és a kocsmai mulatságokról: verseikből nőtt ki hétszáz évvel később Carl Orff híres Carmina Buranája is!',
    stylisticHallmarks: [
      'Vonalrendszer nélküli neumák (adiasztematikus kottázás) és konkordanciás dallam-rekonstrukció',
      'Goliard szatíra, tavaszi táncdalok és kocsmai refrének',
      'Kétnyelvű (latin és középfelnémet) ritmikus-rímes középkori költészet',
    ],
    ...COMPOSER_BIOGRAPHIES['codex-buranus']!,
  },
  {
    id: 'llibre-vermell',
    fullName: 'A montserrati Llibre Vermell szerzetesei',
    shortName: 'Llibre Vermell',
    birthYear: 1399,
    deathYear: 1399,
    era: 'kozepkor',
    portraitSummary:
      'A katalóniai Montserrat bencés kolostorának 1399 körüli „Vörös Könyve” (Llibre Vermell de Montserrat), amely a zarándokok éjszakai virrasztásához és körtáncaihoz jegyzett le tíz éneket, köztük a legkorábbi fennmaradt kottázott haláltáncot, az Ad mortem festinamus virelai-t (George D. Greenia és Xosé Manuel Sánchez Sánchez, 2021).',
    laymanSummary:
      'A katalán hegyek közötti montserrati kolostor szerzetesei 1399 körül gyűjtötték össze a zarándokok közös énekeit és körtáncait, benne a legelső fennmaradt kottázott középkori haláltánccal (Danse Macabre)!',
    stylisticHallmarks: [
      'Zarándok-körtánc (ball rodó) és közösségi refrénes virelai-szerkezet',
      'A legkorábbi kottázott középkori haláltánc (Ad mortem festinamus)',
      'Katalán-ibériai késő középkori menzurális dallamvezetés és ütős kíséret',
    ],
    ...COMPOSER_BIOGRAPHIES['llibre-vermell']!,
  },
  {
    id: 'josquin',
    fullName: 'Josquin des Prez',
    shortName: 'Josquin des Prez',
    birthYear: 1450,
    deathYear: 1521,
    era: 'reneszansz',
    portraitSummary:
      'A franko-flamand reneszánsz polifónia legnagyobb újítója, akit Luther Márton a „hangok urának” nevezett: az Ave Maria ... virgo serena motettában a szisztematikus átható imitációt, a szólam-párok párbeszédét és az érthető szövegdeklarációt tökélyre vitte (Roger Wibberley, 1996).',
    laymanSummary:
      'A reneszánsz kóruszene egyik legelső valódi világsztárja: nála a négy énekszólam úgy adogatja egymásnak a dallamot, mint egy kristálytiszta, kiegyensúlyozott beszélgetés, amelyből később maga a barokk fúga is megszületett.',
    stylisticHallmarks: [
      'Átható imitáció (pervasive imitation) minden szólamban egyenrangúan',
      'Kétszólamú párbeszédek (duettek) és tiszta homofon csúcspontok kontrasztja',
      'Szövegkifejező retorika és kifinomult musica ficta zárlatok',
    ],
    ...COMPOSER_BIOGRAPHIES.josquin!,
  },
  {
    id: 'palestrina',
    fullName: 'Giovanni Pierluigi da Palestrina',
    shortName: 'Palestrina',
    birthYear: 1525,
    deathYear: 1594,
    era: 'reneszansz',
    portraitSummary:
      'A római késő reneszánsz vokális polifónia klasszikus arányteremtője, akinek hatszólamú Missa Papae Marcelli miséje a trienti zsinat szövegérthetőségi eszményét az éteri, lebegő ellenpont tökéletes egyensúlyával egyesítette, évszázadokra kijelölve az ellenpont-oktatás (Fux: Gradus ad Parnassum) etalonját (Abigail Pahl, 2025).',
    laymanSummary:
      'Az olasz reneszánsz kóruszene aranykorának mestere: Marcellus pápa miséjében hat énekszólam fonódik össze olyan selymes, súlytalan nyugalommal, hogy minden latin szó tisztán érthető marad a hatalmas templomtérben is.',
    stylisticHallmarks: [
      'Tökéletesen kiegyensúlyozott, fokozatosan lépkedő dallamívek és előkészített disszonanciák',
      'Hatszólamú kórusarchitektúra kristálytiszta szövegérthetőséggel (trienti eszmény)',
      'A klasszikus ellenpont-elmélet (stilus antiquus) örök mintaképe',
    ],
    ...COMPOSER_BIOGRAPHIES.palestrina!,
  },
  {
    id: 'bakfark',
    fullName: 'Bakfark Bálint',
    shortName: 'Bakfark Bálint',
    birthYear: 1507,
    deathYear: 1576,
    era: 'reneszansz',
    portraitSummary:
      'A brassói születésű erdélyi magyar lantvirtuóz és zeneszerző, aki a budai, a krakkói, a bécsi és a padovai udvarok ünnepelt mestereként a magyar zenetörténet első összeurópai hatású életművét alkotta meg, a vokális reneszánsz motetta szigorú négyszólamú polifóniáját egyetlen lantra ültetve át (Ryszard J. Wieczorek, 2023).',
    laymanSummary:
      'A magyar zenetörténet első valódi európai szupersztárja: a 16. században úgy játszott a lanton, hogy egyetlen hangszeren négy egymást kergető dallamot is képes volt egyszerre megszólaltatni, egész Európa királyi udvarait lenyűgözve!',
    stylisticHallmarks: [
      'Szigorú, teljes értékű négyszólamú hangszeres polifónia egyetlen reneszánsz lanton',
      'Imitatív ricercare-fantáziák (Lyoni és Krakkói lantkönyv, 1553 és 1565)',
      'Virtuóz díszítő futamok (diminúciók) és vokális motetta-intabulációk',
    ],
    ...COMPOSER_BIOGRAPHIES.bakfark!,
  },
  {
    id: 'monteverdi',
    fullName: 'Claudio Monteverdi',
    shortName: 'Monteverdi',
    birthYear: 1567,
    deathYear: 1643,
    era: 'reneszansz',
    portraitSummary:
      'A reneszánsz és a korai barokk sorsfordító átmenetének géniusza, a seconda pratica teoretikusa és megvalósítója, akinek 1607-es mantovai L\'Orfeo című „favola in musica” alkotása a zenetörténet első ma is élő, nagyformájú operaremekműve (Kristen Duerhammer, 2011).',
    laymanSummary:
      'Az ember, aki feltalálta a modern operaszínházat! 1607-es Orfeuszában merészen félretette a régi, szigorú szabályokat, hogy a zene minden egyes hangja a szereplők örömét, fájdalmát és drámáját szolgálja.',
    stylisticHallmarks: [
      'Seconda pratica: a szöveg és az emberi érzelem elsőbbsége a régi ellenponttal szemben',
      'Színes, drámai szereplőkhöz rendelt hangszerelés és nyitó rézfúvós Toccata',
      'Beszédszerű recitativo (stile rappresentativo) és merész kromatikus sóhajok',
    ],
    ...COMPOSER_BIOGRAPHIES.monteverdi!,
  },
  {
    id: 'carl-orff',
    fullName: 'Carl Orff',
    shortName: 'Carl Orff',
    birthYear: 1895,
    deathYear: 1982,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi német zenés színház és zenepedagógia (Orff-Schulwerk) meghatározó, történetileg összetett alakja, akinek 1936-os Carmina Burana című szcenikus kantátája a 13. századi Codex Buranus vágánsverseit elemi ritmikai ostinatókkal, hatalmas ütőhangszer-apparátussal és kirobbanó kórusblokkokkal keltette új életre (Alexandra Kertz-Welzel, 2023).',
    laymanSummary:
      'A világhírű, földrengető „O Fortuna” nyitókórus szerzője: egy hétszáz éves bajor kolostori verseskötetet fogott, és elsöprő erejű dobokkal, zongorákkal és óriási kórussal a 20. század egyik legismertebb koncertművévé varázsolta.',
    stylisticHallmarks: [
      'Elemi, mániákusan ismétlődő ritmikai ostinatók és statikus harmóniatömbök',
      'Monumentális kórusdeklaráció két zongorával és gazdag ütőhangszer-parkkal',
      'Középkori goliard szövegek 20. századi szcenikus-rituális újjáteremtése',
    ],
    ...COMPOSER_BIOGRAPHIES['carl-orff']!,
  },
  {
    id: 'verdi',
    fullName: 'Giuseppe Verdi',
    shortName: 'Verdi',
    birthYear: 1813,
    deathYear: 1901,
    era: 'romantika',
    portraitSummary:
      'A 19. századi olasz opera legnagyobb zenedrámai mestere és az olasz nemzeti egyesülés (Risorgimento) szellemi hangja, aki a bel canto dallamosságot shakespeare-i lélektannal, végigkomponált nagyjelenetekkel és ragyogó szimfonikus hangszereléssel egyesítette (Jacek Blaszkiewicz, 2022; William Rothstein, 2008).',
    laymanSummary:
      'Az olasz opera halhatatlan királya, a Nabucco, a Traviata, a Rigoletto és az Aida szerzője: olyan elsöprő erejű dallamokat és szívbemarkoló drámai jeleneteket írt, hogy szereplői fájdalma, szerelme és szabadságvágya több mint százötven éve lázba hozza a világot.',
    stylisticHallmarks: [
      'Végigkomponált lélektani nagyjelenetek (scena ed aria) és énekközpontú zenedráma',
      'A monumentális grand opéra tabló és az intim kamarazenei hangszerelés szintézise',
      'Drámai dúr-moll modális váltások (modal mixture) és sodró, karakteres olasz ritmika',
    ],
    ...COMPOSER_BIOGRAPHIES.verdi!,
  },
  {
    id: 'purcell',
    fullName: 'Henry Purcell',
    shortName: 'Purcell',
    birthYear: 1659,
    deathYear: 1695,
    era: 'barokk',
    portraitSummary:
      'Az angol barokk zene legnagyobb mestere („Orpheus Britannicus”), aki a Westminster Abbey orgonistájaként és udvari zeneszerzőjeként az angol nyelvű recitatívót, a merész kromatikus disszonanciákat és a lamento-ostinato (ground bass) formát egyedülálló lélektani drámává nemesítette (Adam Ockelford, 2009; Nikolaus Harnoncourt, 1989).',
    laymanSummary:
      'Az angol barokk zene halhatatlan mestere, aki mindössze 36 évet élt, mégis megírta a zenetörténet egyik legmeghatóbb operai búcsúját, Dido királynő sirámát: egyetlen lefelé lépdelő basszus fölött képes öt perc alatt könnyekig meghatni!',
    stylisticHallmarks: [
      'Kromatikus ground bass (passacaglia / lamento-basszus) és aszimmetrikus vokális frázisív',
      'Beszédszerű angol nyelvű barokk recitativo és éles, kifejező disszonanciák',
      'Angol polifónia, olasz dallamosság és francia táncritmika szintézise',
    ],
    ...COMPOSER_BIOGRAPHIES.purcell!,
  },
  {
    id: 'rossini',
    fullName: 'Gioachino Rossini',
    shortName: 'Rossini',
    birthYear: 1792,
    deathYear: 1868,
    era: 'romantika',
    portraitSummary:
      'A 19. század első felének legünnepeltebb olasz operakomponistája, a bel canto vígopera és a komoly opera megújítója, akinek szellemes frázisritmikája, kidolgozás nélküli operanyitány-modellje és védjegyszerű Rossini-crescendója két nemzedékre meghatározta az európai zenés színházat (William Rothstein, 2008; Francesco Milella, 2022; Francisc-Adrian Pipas, 2025).',
    laymanSummary:
      'A zenei pezsgőbontás és a szellemes olasz vígopera királya: A sevillai borbély nyitányával és híres, egyre hangosodó „Rossini-crescendójával” több mint kétszáz éve mosolyt csal minden hallgató arcára!',
    stylisticHallmarks: [
      'Rossini-crescendo: ismételt frázisok lépcsőzetes hangszerelési és dinamikai fokozása',
      'Lassú bevezetéssel induló, kidolgozás nélküli szikrázó olasz operanyitány',
      'Pattogó bel canto dallamosság és szellemes fafúvós-karakterfestés',
    ],
    ...COMPOSER_BIOGRAPHIES.rossini!,
  },
  {
    id: 'bizet',
    fullName: 'Georges Bizet',
    shortName: 'Bizet',
    birthYear: 1838,
    deathYear: 1875,
    era: 'romantika',
    portraitSummary:
      'A 19. századi francia romantikus opera és hangszerelés rendkívüli mestere, aki az 1875-ös Carmennel áttörte a párizsi Opéra-Comique polgári konvencióit, spanyol-kubai táncritmusokkal (habanera), kromatikus dallamvezetéssel és modális fény-árnyék váltásokkal megnyitva az utat a színpadi realizmus és a verizmus felé (Mathilde Robin, 2020; Jacek Blaszkiewicz, 2022).',
    laymanSummary:
      'A világhírű Carmen francia zeneszerzője, aki tragikusan korán, 36 évesen hunyt el, mégis a világ egyik legismertebb, forró spanyol ritmusokkal és ellenállhatatlan szabadságvággyal izzó operáját ajándékozta az emberiségnek.',
    stylisticHallmarks: [
      'Színpadi realizmus és éles, pszichológiai karakterportrék (Carmen)',
      'Spanyol és kubai táncostinatók (habanera, seguidilla) szimfonikus nemesítése',
      'Kromatikus dallamívek és névrokon dúr-moll fényváltások (modal mixture)',
    ],
    ...COMPOSER_BIOGRAPHIES.bizet!,
  },
  {
    id: 'shostakovich',
    fullName: 'Dmitrij Dmitrijevics Sosztakovics',
    shortName: 'Sosztakovics',
    birthYear: 1906,
    deathYear: 1975,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi szimfónia és vonósnégyes egyik legnagyobb drámai mestere, aki Beethoven és Mahler szimfonikus örökségét éles groteszk iróniával, sűrű félhang-kvint (ic1/ic5) harmóniai feszültséggel és mély történelmi-erkölcsi kétértelműséggel forrasztotta egybe a szovjet korszak legsúlyosabb évtizedeiben (Stephen C. Brown, 2009; Pauline Fairclough, 2018).',
    laymanSummary:
      'A 20. századi szimfónia tragikus és szellemes óriása, aki a sztálini diktatúra árnyékában írt megrendítően emberi, egyszerre fájó és metszően ironikus remekműveket: V. szimfóniájának kétértelmű fináléja máig a zenetörténet egyik legizgalmasabb kérdőjele.',
    stylisticHallmarks: [
      'Tragikus-groteszk szimfonikus dramaturgia és mahleri irónia',
      'Kromatikus félhang-súrlódások és modálisan leszállított skálafokok',
      'Kétértelmű diadalkódák, néma gyász-Largók és ciklikus önidézetek',
    ],
    ...COMPOSER_BIOGRAPHIES.shostakovich!,
  },
  {
    id: 'paganini',
    fullName: 'Niccolò Paganini',
    shortName: 'Paganini',
    birthYear: 1782,
    deathYear: 1840,
    era: 'romantika',
    portraitSummary:
      'A romantikus hangszeres virtuozitás és a modern szólista-mítosz megteremtője, akinek 24 caprice-a (különösen a 24., a-moll variációsorozat) a hegedűtechnika határait kitágítva közvetlenül inspirálta Liszt, Brahms, Rahmanyinov és a 20 - 21. századi rockgitár-hősök világát (Wenli Zhou, 2012; George Edgar Turner, 2015).',
    laymanSummary:
      'Minden idők leghíresebb hegedűvirtuóza, akiről kortársai azt suttogták, hogy az ördöggel kötött alkut: egyetlen hegedűn olyan gyorsan, tüzesen és merészen játszott (balkezes pengetéssel és kettősfogásokkal), hogy ő lett a zenetörténet első igazi szupersztárja!',
    stylisticHallmarks: [
      'Határátlépő hegedűtechnika: balkezes pizzicato, kettősfogásos oktávok és decimák, extrém fekvések',
      'Olasz operai bel canto dallamosság és drámai karaktervariációk',
      'A romantikus pódium-hős és a modern szólista-kultusz megteremtése',
    ],
    ...COMPOSER_BIOGRAPHIES.paganini!,
  },
  {
    id: 'dvorak',
    fullName: 'Antonín Dvořák',
    shortName: 'Dvořák',
    birthYear: 1841,
    deathYear: 1904,
    era: 'romantika',
    portraitSummary:
      'A 19. századi szimfonikus romantika és a cseh nemzeti zenekultúra egyik legnagyobb dallam- és formamestere, aki Brahms klasszikus arányérzékét, a cseh-morva népzene ritmikai frissességét és az 1895-ös h-moll csellóverseny mély, befelé forduló személyes líráját egyesítette (Zhuojun Bian, 2017).',
    laymanSummary:
      'Közép-Európa egyik legmelegebb szívű romantikus zeneszerzője, aki Amerikában, mély honvággyal a szívében írta meg „Az Újvilágból” szimfóniát és a világ legkedveltebb, szívbemarkoló h-moll csellóversenyét.',
    stylisticHallmarks: [
      'Kimeríthetetlen, éneklő dallaminvenció és klasszikus-romantikus nagyforma',
      'Cseh-morva népzenei táncritmusok és fafúvós-kürt hangszínköltészet',
      'Ciklikus emlékezet és mélyen személyes, elégikus versenymű-dramaturgia',
    ],
    ...COMPOSER_BIOGRAPHIES.dvorak!,
  },
  {
    id: 'berlioz',
    fullName: 'Hector Berlioz',
    shortName: 'Berlioz',
    birthYear: 1803,
    deathYear: 1869,
    era: 'romantika',
    portraitSummary:
      'A francia romantika legmerészebb zenei újítója, a modern nagyzenekari hangszerelés és az 1830-as Fantasztikus szimfóniával a programzenei „idée fixe” technika megteremtője, aki látnoki térakusztikájával közvetlenül nyitott utat Liszt, Wagner, Richard Strauss és a modern filmzene felé (Hope Salmonson, 2019; Mario Santoso, 2023).',
    laymanSummary:
      'A 19. század zenei filmrendezője, aki 1830-ban, mindössze három évvel Beethoven halála után egy szerelemről, bálról, kivégzésről és boszorkányszombatról szóló öttételes szimfonikus thrillert írt hatalmas nagyzenekarra!',
    stylisticHallmarks: [
      'Idée fixe: a teljes szimfónián átvándorló és karakterében átalakuló zenei főmotívum',
      'Korszakalkotó hangszerelés (két hárfa, Esz-klarinét, távoli oboa, négy üstdobos, col legno)',
      'Irodalmi programzene, romantikus groteszk és monumentális térakusztika',
    ],
    ...COMPOSER_BIOGRAPHIES.berlioz!,
  },
  {
    id: 'smetana',
    fullName: 'Bedřich Smetana',
    shortName: 'Smetana',
    birthYear: 1824,
    deathYear: 1884,
    era: 'romantika',
    portraitSummary:
      'A cseh nemzeti zeneiskola megteremtője és Liszt Ferenc weimari szimfonikus költemény-eszményének legnagyobb közép-európai kiteljesítője, aki 1874-ben már teljes siketségében, belső hallásából alkotta meg a Hazám ciklust és benne a világhírű Moldvát (Klaus Döge, 2018).',
    laymanSummary:
      'A cseh nemzeti zene atyja, aki alig pár héttel teljes megsüketülése után, mindössze tizenkilenc nap alatt írta meg a Moldvát: egyetlen csodálatos zenekari folyóutazásban festve meg hazája erdeit, lakodalmait, holdfényét és Prága várát!',
    stylisticHallmarks: [
      'Liszt szimfonikus költeményének cseh nemzeti és természetfestő megújítása',
      'Rondószerű tematikus egység, vándordallam-kincs és E-dúr apoteózis',
      'Cseh népi táncritmusok (polka, furiant) és gazdag zenekari hangszín-költészet',
    ],
    ...COMPOSER_BIOGRAPHIES.smetana!,
  },
  {
    id: 'holst',
    fullName: 'Gustav Holst',
    shortName: 'Holst',
    birthYear: 1874,
    deathYear: 1934,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi brit szimfonikus zene eredeti hangszerelési látnoka, akinek 1914 - 1916-os A bolygók című héttételes szvitje az aszimmetrikus 5/4-es ostinatóval, bitonális színekkel és a Neptunusz néma végtelenbe halkuló női karával a modern űr- és fantasy-filmzene közvetlen ősforrása lett (E. J. Veenstra, 2017).',
    laymanSummary:
      'Szerény londoni zenetanár, aki 1914 és 1916 között hét emberi karakterként festette meg a Naprendszer bolygóit: a Mars félelmetes dobogása és a Neptunusz földöntúli láthatatlan kórusa nélkül a mai űrfilmzenék sem így szólnának!',
    stylisticHallmarks: [
      'Aszimmetrikus metrumok (5/4-es Mars-ostinato) és gépesített zenekari feszültség',
      'Angol népdal-modalitás (Jupiter-himnusz) és merész bitonalitás (Merkúr, Neptunusz)',
      'Látnoki térhangzás: színpadon kívüli női kar és „fade-out” lezárás',
    ],
    ...COMPOSER_BIOGRAPHIES.holst!,
  },
  {
    id: 'john-williams',
    fullName: 'John Williams',
    shortName: 'John Williams',
    birthYear: 1932,
    deathYear: undefined,
    era: 'huszadik-szazad',
    portraitSummary:
      'Ötszörös Oscar-díjas amerikai zeneszerző és karmester, aki az 1977 - 1980-as Star Wars-szvittel és klasszikus koncertműveivel a wagneri vezérmotívum-hálót, Korngold és Holst nagyzenekari színvilágát a 20 - 21. század egyetemes szimfonikus elbeszélő nyelvévé emelte (Frank Lehman, 2013; Giancarlo Lisi, 2026).',
    laymanSummary:
      'Minden idők legismertebb élő filmzeneszerzője: a Star Wars, az Indiana Jones és a Harry Potter dallamaival megmutatta a világnak, hogy a klasszikus nagyzenekar ma is képes elvarázsolni minden nemzedéket!',
    stylisticHallmarks: [
      'Wagneri vezérmotívum-háló (Luke, Leia, Vader, Yoda, az Erő) szimfonikus átalakításokkal',
      'Neo-riemanni kromatikus terc-kapcsolatok (g-moll -> esz-moll) és líd csoda-harmóniák',
      'Ragyogó késő romantikus rézfúvós- és vonóshangszerelés koncertszvit-formában',
    ],
    ...COMPOSER_BIOGRAPHIES['john-williams']!,
  },
  {
    id: 'schubert',
    fullName: 'Franz Schubert',
    shortName: 'Schubert',
    birthYear: 1797,
    deathYear: 1828,
    era: 'romantika',
    portraitSummary:
      'A romantikus műdal (Kunstlied) és a lélektani dalciklus megteremtője, akinek több mint hatszáz dala (A rémkirály, Téli utazás) egyenrangú kamaradrámai partnerré emelte a zongorát, dúr-moll fénytöréseivel és merész terc-rokonságú modulációival pedig megnyitotta a 19. századi romantika belső világát (Gabriela Coca, 2010; Natasha Loges, 2021).',
    laymanSummary:
      'Mindössze 31 évet élt, mégis olyan dallamokat írt, amelyek egyetlen pillanat alatt a szívedig hatolnak: A rémkirállyal négyperces éjszakai thrillert teremtett énekhangra és zongorára, a Téli utazással pedig a zenetörténet legmeghatóbb téli sétáját ajándékozta a világnak.',
    stylisticHallmarks: [
      'Átkomponált (durchkomponiert) műdal és drámai, festő erejű zongorakíséret',
      'Kísérteties dúr-moll fénytörések (modal mixture) és romantikus irónia',
      'Merész terc-rokonságú modulációk és „mennyei hosszúságú” lírai nagyformák',
    ],
    ...COMPOSER_BIOGRAPHIES.schubert!,
  },
  {
    id: 'chopin',
    fullName: 'Frédéric Chopin',
    shortName: 'Chopin',
    birthYear: 1810,
    deathYear: 1849,
    era: 'romantika',
    portraitSummary:
      'A 19. századi zongoraművészet költője, aki a noktürnökben, prelűdökben, balladáiban és mazurkáiban az olasz bel canto opera énekes díszítésművészetét, a szabad jobbkezes tempo rubatót és a Pleyel-zongorák finom pedálrezonanciáját páratlan harmóniai merészséggel egyesítette (William Rothstein, 2005; Michael Lehner, 2010).',
    laymanSummary:
      '„A zongora költője”, aki Lengyelországból Párizsba érkezve megmutatta, hogyan képes egyetlen zongora úgy énekelni a holdfényben, mint a legszebb olasz operaénekes: nyugodtan ringó bal kéz, fölötte szabadon lélegző, csipkés dallam!',
    stylisticHallmarks: [
      'Olasz bel canto díszítésművészet (fioritura) és szabad jobbkezes tempo rubato',
      'Idiomatikus romantikus zongoraletét és árnyalt pedálrezonancia',
      'Lengyel népi táncritmusok (mazurka, polonéz) és kromatikus harmóniavilág',
    ],
    ...COMPOSER_BIOGRAPHIES.chopin!,
  },
  {
    id: 'satie',
    fullName: 'Erik Satie',
    shortName: 'Satie',
    birthYear: 1866,
    deathYear: 1925,
    era: 'huszadik-szazad',
    portraitSummary:
      'A párizsi Montmartre különc látnoka, aki már 1888-ban, a Három Gymnopédie megoldatlan nagy szeptimakkordjaival és modális csendjével hátat fordított a késő romantikus pátosznak, 1920-as „bútorzene” (musique d\'ameublement) eszméjével pedig közvetlenül kijelölte a minimalizmus és az ambient zene útját (Peter Dayan, 2009; Marta García Quiñones, 2022).',
    laymanSummary:
      'Különc párizsi kávéházi zongorista és zseniális látnok, aki 1888-ban lelassította az időt a Három Gymnopédie lebegő akkordjaival, és több mint száz éve megálmodta a mai nyugodt ambient és háttérzene világát!',
    stylisticHallmarks: [
      'Lebegő, nem-funkcionális nagy szeptimakkordok és középkori modalitás',
      'Szoborszerű mozdulatlanság, csend-esztétika és irónia a romantikus pátosz ellen',
      '„Bútorzene” (musique d\'ameublement): a 20 - 21. századi ambient és hangtájzene ősképe',
    ],
    ...COMPOSER_BIOGRAPHIES.satie!,
  },
  {
    id: 'debussy',
    fullName: 'Claude Debussy',
    shortName: 'Debussy',
    birthYear: 1862,
    deathYear: 1918,
    era: 'huszadik-szazad',
    portraitSummary:
      'A 20. századi modern zene és hangszínköltészet francia megteremtője, aki az 1889-es jávai gamelán-élmény, a szimbolista költészet és a japán fametszetek (Hokusai) ihletésében pentaton, egészhangú és oktatonikus skálákkal, valamint áttetsző „szín-ellenponttal” szabadította fel a harmóniát (Gregory J. Marion, 2007; Mark McFarland, 2009; Jessica E. Stankis, 2015).',
    laymanSummary:
      'A zenei fények és színek varázslója: a Clair de lune-ben ezüstös holdfényt festett zongorára, A tengerben pedig tizenhat csellóval, két hárfával és csillogó fafúvósokkal úgy keltette életre a hullámokat és a szelet, mint senki előtte!',
    stylisticHallmarks: [
      'Pentaton, egészhangú (whole-tone), oktatonikus és modális skálakollekciók',
      'Párhuzamos akkordcsúsztatás (planing) és színfoltként kezelt harmóniák',
      'Áttetsző szimfonikus „szín-ellenpont” (La mer) és költői zongorapedál (Clair de lune)',
    ],
    ...COMPOSER_BIOGRAPHIES.debussy!,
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
  {
    id: 'luciano-pavarotti',
    name: 'Luciano Pavarotti',
    role: 'tenor',
    activeTradition: 'Klasszikus olasz bel canto és verista tenorhagyomány',
    artisticProfile:
      'Napfényes, rendkívüli horderejű squillo-hangszínéről, makulátlan olasz dikciójáról és kristálytiszta magas regiszteréről híres legendás tenor.',
    laymanProfile:
      'A világ egyik legismertebb és legszeretettebb operaénekese: hangja olyan tiszta és ragyogó, hogy az első hangtól magával ragadja a hallgatót.',
    ...PERFORMER_BIOGRAPHIES['luciano-pavarotti']!,
  },
  {
    id: 'placido-domingo',
    name: 'Plácido Domingo',
    role: 'tenor',
    activeTradition: 'Drámai-lírai olasz és spanyol operahagyomány',
    artisticProfile:
      'Meleg, baritonális színű tenorjával és lenyűgöző színészi jelenlétével a verista operaszínpad és az operafilmek egyik legnagyobb formátumú alakja.',
    laymanProfile:
      'Karizmatikus spanyol világsztár, aki nemcsak bársonyosan mély, erős hangjával, hanem átütő színészi játékával is felejthetetlenné teszi Puccini hőseit.',
    ...PERFORMER_BIOGRAPHIES['placido-domingo']!,
  },
  {
    id: 'balazs-janos',
    name: 'Balázs János',
    role: 'zongoraművész',
    activeTradition: 'Budapesti Zeneakadémia: Liszt- és Cziffra-hagyomány',
    artisticProfile:
      'Kossuth-díjas magyar zongoraművész, akinek játékában a romantikus-virtuóz parafrázis-hagyomány és a kortárs magyar zongorairodalom ihletett hangszínérzékkel találkozik.',
    laymanProfile:
      'A fiatalabb generáció Kossuth-díjas magyar zongoravirtuóza, aki a Cziffra Fesztivál alapítójaként lélegzetelállító technikával és szívvel kelti életre a régi és a mai magyar zenét.',
    ...PERFORMER_BIOGRAPHIES['balazs-janos']!,
  },
  {
    id: 'janine-jansen',
    name: 'Janine Jansen',
    role: 'hegedűművész',
    activeTradition: 'Holland és európai szólista-kamarazenei tradíció',
    artisticProfile:
      'Rendkívüli kifejezőerejű, szuggesztív színpadi jelenlétű holland hegedűművész, aki Vivaldi versenyműveit izzó drámaisággal és kamaraszerű közvetlenséggel formálja meg.',
    laymanProfile:
      'Világhírű holland hegedűművész, akinek játékában minden hang él és lélegzik: vele A négy évszak minden vihara és madárdala valóságos kalanddá válik.',
    ...PERFORMER_BIOGRAPHIES['janine-jansen']!,
  },
  {
    id: 'voices-of-music',
    name: 'Voices of Music',
    role: 'együttes',
    activeTradition: 'Historikus régizenei előadási gyakorlat (korabeli hangszerek)',
    artisticProfile:
      'San Franciscó-i korabeli hangszeres barokk együttes, amely bélhúrokkal, barokk vonókkal és gazdag basso continuoval (teorb, csembaló) kelti életre Corelli és Vivaldi autentikus hangzásvilágát.',
    laymanProfile:
      'Különleges amerikai régizenei együttes, amely háromszáz éves típusú barokk hangszereken, csillogó csembalóval és lanttal mutatja meg, hogyan szóltak valaha Vivaldi és Corelli művei.',
    ...PERFORMER_BIOGRAPHIES['voices-of-music']!,
  },
  {
    id: 'adam-fischer',
    name: 'Fischer Ádám',
    role: 'karmester',
    activeTradition: 'Bécsi-magyar klasszikus és Haydn-karmesteri tradíció',
    artisticProfile:
      'Kossuth-díjas magyar karmester, Haydn összes szimfóniájának lemezre vevője, aki szellemes retorikával, áttetsző kamarazenekari arányokkal és fertődi-bécsi stílusismerettel vezényli a bécsi klasszikát.',
    laymanProfile:
      'Világhírű magyar karmester, Haydn zenéjének egyik legnagyobb élő szakértője: nála minden klasszikus szimfónia friss, pajkos és kristálytiszta.',
    ...PERFORMER_BIOGRAPHIES['adam-fischer']!,
  },
  {
    id: 'andris-nelsons',
    name: 'Andris Nelsons',
    role: 'karmester',
    activeTradition: 'Balti-német nagyzenekari és Gewandhaus tradíció',
    artisticProfile:
      'A Boston Symphony Orchestra és a lipcsei Gewandhausorchester karmestere, akinek meleg, gazdag tónusú, nagy ívű szimfonikus előadásai a klasszikus formát romantikus színgazdagsággal töltik meg.',
    laymanProfile:
      'A világ két vezető zenekarát (Boston és Lipcse) is irányító lett karmester, akinek keze alatt a klasszikus szimfóniák telt, ragyogó nagytermi hangzással szólnak.',
    ...PERFORMER_BIOGRAPHIES['andris-nelsons']!,
  },
  {
    id: 'shunske-sato',
    name: 'Shunske Sato',
    role: 'hegedűművész',
    activeTradition: 'Holland historikus barokk iskola (Netherlands Bach Society)',
    artisticProfile:
      'Historikus barokk hegedűművész és zenekarvezető, a Netherlands Bach Society egykori művészeti vezetője, aki Bach kantátáiban és oratóriumaiban rugalmas táncritmussal és kamarazenei áttetszőséggel vezet.',
    laymanProfile:
      'Rendkívül energikus japán-holland hegedűs és zenekarvezető, aki a hegedűjével a kezében irányítja a holland Bach-együttest, könnyed, örömteli lendületet adva a Karácsonyi oratóriumnak.',
    ...PERFORMER_BIOGRAPHIES['shunske-sato']!,
  },
  {
    id: 'john-eliot-gardiner',
    name: 'Sir John Eliot Gardiner',
    role: 'karmester',
    activeTradition: 'Brit historikus régizenei és kórusiskola (Monteverdi Choir)',
    artisticProfile:
      'A Monteverdi Choir és az English Baroque Soloists alapítója, a Bach Cantata Pilgrimage megálmodója, akinek Bach-interpretációit drámai kóruserő és kimeríthetetlen zenei intenzitás jellemzi.',
    laymanProfile:
      'A brit régizenei mozgalom legendás karmestere, aki világhírű kórusával a történelmi templomokban tette újra izgalmassá és ünnepélyessé Bach vokális remekműveit.',
    ...PERFORMER_BIOGRAPHIES['john-eliot-gardiner']!,
  },
  {
    id: 'hr-sinfonieorchester-baroque',
    name: 'hr-Sinfonieorchester',
    role: 'együttes',
    activeTradition: 'Német rádió-szimfonikus és kamarazenekari tradíció (Frankfurt)',
    artisticProfile:
      'A Frankfurti Rádió Szimfonikus Zenekara, amely kamarazenekari összeállításban, csembaló-continuóval kísérve is rendkívüli tónuskultúrával és formai arányérzékkel tolmácsolja a barokk concerto grosso repertoárt.',
    laymanProfile:
      'Németország egyik legjobb rádiózenekara Frankfurtból, amely kis, meghitt kamarazenekari felállásban meleg, selymes hangzással kelti életre Corelli Karácsonyi concertóját.',
    ...PERFORMER_BIOGRAPHIES['hr-sinfonieorchester-baroque']!,
  },
  {
    id: 'bernstein',
    name: 'Leonard Bernstein',
    role: 'karmester',
    activeTradition: 'Amerikai és bécsi karizmatikus szimfonikus tradíció',
    artisticProfile:
      'Zeneszerző, karmester és zenepedagógus, aki a New York Philharmonic élén izzó drámai intenzitással, szélsőséges dinamikai ívekkel és elsöprő színházi ösztönnel vezényelte a 20. század főműveit.',
    laymanProfile:
      'A 20. század egyik legkarizmatikusabb karmestere és a West Side Story szerzője: vezénylése tele van tűzzel, lendülettel és magával ragadó drámai erővel.',
    ...PERFORMER_BIOGRAPHIES.bernstein!,
  },
  {
    id: 'stravinsky-cond',
    name: 'Igor Stravinsky (karmester)',
    role: 'karmester',
    activeTradition: 'Szerzői előadói hagyomány (Columbia Symphony Orchestra)',
    artisticProfile:
      'Saját partitúráinak szigorú, szikár és borotvaéles ritmikai fegyelmű tolmácsolója, akinek 1960-as Columbia Symphony felvételei pótolhatatlan szerzői viszonyítási pontot adnak.',
    laymanProfile:
      'Különleges élmény magát a zeneszerzőt hallgatni a karmesteri pulton: Sztravinszkij feszesen, tisztán, minden felesleges romantikázás nélkül vezényli saját forradalmi művét.',
    ...PERFORMER_BIOGRAPHIES['stravinsky-cond']!,
  },
  {
    id: 'solti',
    name: 'Solti György (Sir Georg Solti)',
    role: 'karmester',
    activeTradition: 'Budapesti Zeneakadémia és Chicago Symphony Orchestra',
    artisticProfile:
      'Bartók és Kodály egykori budapesti tanítványa, a 31-szeres Grammy-díjas karmesteróriás, aki a Chicago Symphony Orchestra élén páratlan rézfúvós-ragyogást és villamos ritmikai precizitást teremtett.',
    laymanProfile:
      'Minden idők egyik leghíresebb magyar származású karmestere: a chicagói zenekarral készült felvételei félelmetes energiával és csillogó rézfúvós-hangzással ragadnak magukkal.',
    ...PERFORMER_BIOGRAPHIES.solti!,
  },
  {
    id: 'fedoseyev',
    name: 'Vladimir Fedoseyev',
    role: 'karmester',
    activeTradition: 'Moszkvai szimfonikus tradíció (Csajkovszkij Szimfonikus Zenekar)',
    artisticProfile:
      'Öt évtizeden át a moszkvai Rádió- és Csajkovszkij Szimfonikus Zenekar vezetője, akinek Muszorgszkij-tolmácsolását autentikus orosz súly, sötét rézfúvós színek és nagy ívű epikus erő jellemzi.',
    laymanProfile:
      'Legendás orosz karmester, aki hazai zenekarával mély, súlyos, igazi orosz drámaisággal kelti életre az Egy kiállítás képeit (ráadásul a videón futó partitúrával).',
    ...PERFORMER_BIOGRAPHIES.fedoseyev!,
  },
  {
    id: 'bychkov',
    name: 'Semyon Bychkov',
    role: 'karmester',
    activeTradition: 'Szentpétervári Muszin-iskola és európai szimfonikus tradíció',
    artisticProfile:
      'A Cseh Filharmonikusok vezető karmestere, akinek értelmezéseit a szláv drámai mélység, az áttetsző zenekari egyensúly és a tágas, elmélyült formai lélegzés ötvözete jellemzi.',
    laymanProfile:
      'Kiváló mai karmester, aki nagy nyugalommal, gazdag színekkel és bámulatos részletességgel engedi kibontakozni az Egy kiállítás képei minden hangulatát.',
    ...PERFORMER_BIOGRAPHIES.bychkov!,
  },
  {
    id: 'altinoglu',
    name: 'Alain Altinoglu',
    role: 'karmester',
    activeTradition: 'Francia karmesteriskola és frankfurti rádiózenekari precizitás',
    artisticProfile:
      'A brüsszeli La Monnaie és a frankfurti hr-Sinfonieorchester vezető karmestere, aki francia hangszínérzékkel és világos színházi dramaturgiával világítja meg Ravel hangszerelését.',
    laymanProfile:
      'Sziporkázó tehetségű francia karmester, akinek frankfurti koncertjén Ravel minden finom fafúvós-, hárfa- és szaxofonszíne kristálytisztán ragyog.',
    ...PERFORMER_BIOGRAPHIES.altinoglu!,
  },
  {
    id: 'ishizaka',
    name: 'Kimiko Ishizaka',
    role: 'zongoraművész',
    activeTradition: 'Kortárs Bach-zongoraiskola és nyílt közkinccsé tett OpenGoldberg projekt',
    artisticProfile:
      'Német-japán zongoraművész, akinek 2012-es, CC0 licenccel közkinccsé tett berlini OpenGoldberg felvétele kristálytiszta kontrapunktjával, éneklő tónusával és őszinte kottahűségével világszerte etalonná vált.',
    laymanProfile:
      'Nagylelkű és kivételesen tiszta játékú zongoraművész, aki az egész világnak szabadon, közkincsként ajándékozta gyönyörű, nyugodt Goldberg-variációk felvételét.',
    ...PERFORMER_BIOGRAPHIES.ishizaka!,
  },
  {
    id: 'schiff',
    name: 'Schiff András (Sir András Schiff)',
    role: 'zongoraművész',
    activeTradition: 'Budapesti Zeneakadémia és nemzetközi Bach-tolmácsolói tradíció',
    artisticProfile:
      'Kossuth-díjas magyar-brit zongoraművész és karmester, napjaink egyik legnagyobb tekintélyű Bach-előadója, akinek játékát beszédszerű artikuláció, spontán díszítésművészet és polifonikus szellem hatja át.',
    laymanProfile:
      'Világhírű, lovaggá ütött magyar zongoraművész, aki úgy játszik Bachot, mintha minden egyes szólam élő, vidám vagy meghitt történetet mesélne neked.',
    ...PERFORMER_BIOGRAPHIES.schiff!,
  },
  {
    id: 'tasmin-little',
    name: 'Tasmin Little',
    role: 'hegedűművész',
    activeTradition: 'Brit hegedűiskola (Yehudi Menuhin School és Guildhall)',
    artisticProfile:
      'Meleg, éneklő tónusáról és az angol versenymű-repertoár (Elgar, Vaughan Williams) hiteles, bensőséges tolmácsolásáról ismert brit hegedűművész.',
    laymanProfile:
      'Elismert brit hegedűművész, akinek tiszta, aranyfényű játéka különösen nyugodt, simogató módon kelti szárnyra Vaughan Williams pacsirtáját.',
    ...PERFORMER_BIOGRAPHIES['tasmin-little']!,
  },
  {
    id: 'andrew-davis',
    name: 'Sir Andrew Davis',
    role: 'karmester',
    activeTradition: 'Brit szimfonikus és BBC Symphony tradíció',
    artisticProfile:
      'A 20. századi brit zenekari és operarepertoár egyik legtekintélyesebb karmestere, akinek Vaughan Williams- és Elgar-előadásait nemes arányérzék és áttetsző fafúvós-vonós egyensúly jellemzi.',
    laymanProfile:
      'Világhírű, lovaggá ütött brit karmester, akinek keze alatt a BBC Philharmonic meleg, tágas angol tájképpé varázsolja a zenekari kíséretet.',
    ...PERFORMER_BIOGRAPHIES['andrew-davis']!,
  },
  {
    id: 'iona-brown',
    name: 'Iona Brown',
    role: 'hegedűművész',
    activeTradition: 'Brit kamarazenekari iskola (Academy of St Martin in the Fields)',
    artisticProfile:
      'Az Academy of St Martin in the Fields legendás szólistája és művészeti vezetője, akinek 1972-es The Lark Ascending felvétele tiszta, légies hangszínével fél évszázada etalon.',
    laymanProfile:
      'Legendás brit hegedűművész, akinek 1972-es felvétele a világ egyik legismertebb, szinte súlytalanul szárnyaló Pacsirta-előadása.',
    ...PERFORMER_BIOGRAPHIES['iona-brown']!,
  },
  {
    id: 'neville-marriner',
    name: 'Sir Neville Marriner',
    role: 'karmester',
    activeTradition: 'Academy of St Martin in the Fields kamarazenekari tradíció',
    artisticProfile:
      'Az Academy of St Martin in the Fields alapítója, aki kristálytiszta kamarazenekari artikulációval és finom színegyensúllyal újította meg a barokk, klasszikus és angol repertoár lemezkánonját.',
    laymanProfile:
      'Világhírű brit karmester, aki legendás londoni kamarazenekarával több száz ragyogó, kristálytiszta felvételt ajándékozott a világnak.',
    ...PERFORMER_BIOGRAPHIES['neville-marriner']!,
  },
  {
    id: 'hilary-hahn',
    name: 'Hilary Hahn',
    role: 'hegedűművész',
    activeTradition: 'Amerikai-orosz (Curtis Institute, Jascha Brodsky) hegedűiskola',
    artisticProfile:
      'Háromszoros Grammy-díjas amerikai hegedűművész, akinek játékát borotvaéles intonáció, kristálytiszta vonókontroll és szuggesztív koncerttermi koncentráció határozza meg.',
    laymanProfile:
      'Napjaink egyik legnagyobb amerikai hegedűsztárja: élő koncertjén lenyűgöző nyugalommal és lélegzetelállító pontossággal emeli a hangot a magasba.',
    ...PERFORMER_BIOGRAPHIES['hilary-hahn']!,
  },
  {
    id: 'stephen-cleobury',
    name: 'Sir Stephen Cleobury',
    role: 'karmester',
    activeTradition: "Angol katedráliskórus-hagyomány (King's College, Cambridge)",
    artisticProfile:
      "A cambridge-i King's College kórusának 37 éven át vezető karnagya, aki a tiszta intonációt, a finom dinamikai árnyalást és a gótikus kápolna akusztikájának mesteri kezelését tette védjegyévé.",
    laymanProfile:
      "A világhírű cambridge-i King's College kórus legendás karnagya, aki kristálytiszta, angyali áhítattal szólaltatja meg Mozart 46 ütemes motettáját.",
    ...PERFORMER_BIOGRAPHIES['stephen-cleobury']!,
  },
  {
    id: 'kirill-petrenko',
    name: 'Kirill Petrenko',
    role: 'karmester',
    activeTradition: 'Bécsi karmesteriskola és Berliner Philharmoniker tradíció',
    artisticProfile:
      'A Berlini Filharmonikusok vezető karmestere, akit minden részletre kiterjedő kottaelemzés, izzó belső feszültség és kivételesen áttetsző zenekari egyensúly jellemez.',
    laymanProfile:
      'A Berlini Filharmonikusok mai vezető karmestere: a barcelonai Sagrada Família bazilikában olyan érzékenyen vezényli Mozart művét, hogy minden suttogó hang megérint.',
    ...PERFORMER_BIOGRAPHIES['kirill-petrenko']!,
  },
  {
    id: 'seraphic-fire',
    name: 'Seraphic Fire',
    role: 'együttes',
    activeTradition: 'Kortárs amerikai kamarakórus- és régizenei iskola (Miami)',
    artisticProfile:
      'Kétszeres Grammy-jelölt miami kamarakórus, amely áttetsző, összecsiszolt szólamhangzással és meditatív tempóválasztással világítja meg a vokális mesterművek harmóniai szövetét.',
    laymanProfile:
      'Kiváló amerikai kamarakórus, amely különösen nyugodt, elmélyült tempóban engedi kiélvezni Mozart minden egyes finom akkordváltását.',
    ...PERFORMER_BIOGRAPHIES['seraphic-fire']!,
  },
  {
    id: 'daniel-hope',
    name: 'Daniel Hope',
    role: 'hegedűművész',
    activeTradition: 'Európai szólista- és kamarazenei tradíció (Menuhin-iskola)',
    artisticProfile:
      'Sokoldalú brit-ír hegedűművész, a Zürcher Kammerorchester zeneigazgatója és Max Richter Recomposed ciklusának 2012-es ősbemutató-szólistája, aki a barokk retorikát kortárs energiával ötvözi.',
    laymanProfile:
      'Karizmatikus brit-ír hegedűművész, aki 2012-ben magával Max Richterrel együtt rögzítette az újraalkotott Négy évszak világhírű első albumát.',
    ...PERFORMER_BIOGRAPHIES['daniel-hope']!,
  },
  {
    id: 'unsung-collective',
    name: 'The Unsung Collective',
    role: 'együttes',
    activeTradition: 'New York-i (Harlem) kortárs és klasszikus kamarazenekari közösség',
    artisticProfile:
      'Dr. Tyrone Clinton által alapított New York-i kamarazenekar, amely Michael Jorgensen hegedűszólójával élénk, közvetlen élő energiával és ritmikai precizitással szólaltatja meg Max Richter posztminimalista partitúráját.',
    laymanProfile:
      'Szenvedélyes New York-i kamarazenekar, amelynek harlemi élő koncertjén és szinkronizált kottás videóján testközelből élheted át Max Richter modern Vivaldi-világát.',
    ...PERFORMER_BIOGRAPHIES['unsung-collective']!,
  },
  {
    id: 'jean-rondeau',
    name: 'Jean Rondeau',
    role: 'csembalóművész',
    activeTradition: 'Francia historikus csembalóiskola (Párizsi Konzervatórium)',
    artisticProfile:
      'Nemzetközileg ünnepelt francia csembalóművész, aki kétmanuálos korhű hangszeren, tágas légzéssel és poétikus díszítésekkel kelti életre Bach Goldberg-variációinak eredeti, 1741-es hangzásvilágát.',
    laymanProfile:
      'Fiatal francia csembalómágus, akinek előadásán pontosan úgy hallhatod Bach Goldberg-variációit, ahogyan a mester korában, két billentyűsoros csembalón megszólaltak.',
    ...PERFORMER_BIOGRAPHIES['jean-rondeau']!,
  },
  {
    id: 'glenn-gould',
    name: 'Glenn Gould',
    role: 'zongoraművész',
    activeTradition: 'Kanadai és modern analitikus Bach-zongoraiskola',
    artisticProfile:
      'A 20. század egyik legforradalmibb zongoraművésze, akinek 1955-ös Goldberg-variációk felvétele borotvaéles staccato artikulációjával és szikrázó ritmikai energiájával új fejezetet nyitott a Bach-játszásban.',
    laymanProfile:
      'Legendás kanadai zongorista, aki mindössze 22 évesen egy csapásra világhírűvé tette a Goldberg-variációkat elképesztően gyors, tiszta és villanyozó játékával.',
    ...PERFORMER_BIOGRAPHIES['glenn-gould']!,
  },
  {
    id: 'ivan-fischer',
    name: 'Fischer Iván',
    role: 'karmester',
    activeTradition: 'Budapesti Fesztiválzenekar és közép-európai karmesteri tradíció',
    artisticProfile:
      'Kossuth-díjas magyar karmester, a Budapesti Fesztiválzenekar alapító zeneigazgatója, aki Kodály és Bartók zenekari műveit autentikus magyar rubatóval, kamarazenei szabadsággal és kirobbanó vitalitással vezényli.',
    laymanProfile:
      'Világhírű magyar karmester és a Budapesti Fesztiválzenekar alapítója: nála a Galántai táncok igazi hazai tűzzel, táncos lendülettel és szívvel kel életre.',
    ...PERFORMER_BIOGRAPHIES['ivan-fischer']!,
  },
  {
    id: 'john-williams',
    name: 'John Williams',
    role: 'karmester',
    activeTradition: 'Amerikai szimfonikus filmzenei és Boston Pops tradíció',
    artisticProfile:
      'Ötszörös Oscar-díjas zeneszerző és a Boston Pops egykori karmestere, akinek 1990-es Home Alone (Reszkessetek, betörők!) Carol of the Bells hangszerelése csillogó szimfonikus-kórus pompával újította meg Leontovych ostinatóját.',
    laymanProfile:
      'Minden idők egyik leghíresebb filmzeneszerzője és karmestere, akinek a Reszkessetek, betörők! varázslatos nagyzenekari Carol of the Bells változatát köszönhetjük.',
    ...PERFORMER_BIOGRAPHIES['john-williams']!,
  },
  {
    id: 'voces8',
    name: 'VOCES8',
    role: 'együttes',
    activeTradition: 'Brit a cappella és historikus barokk kórusiskola (London)',
    artisticProfile:
      'Grammy-jelölt brit nyolctagú vokálegyüttes, amely az Apollo5-val és korhű barokk zenekarral közösen kristálytiszta polifóniával és táncoló lendülettel szólaltatja meg Händel Halleluja kórusát.',
    laymanProfile:
      'A világ egyik legkedveltebb brit énekegyüttese: náluk Händel Halleluja kórusa frissen, ragyogóan és szinte szárnyalva szólal meg.',
    ...PERFORMER_BIOGRAPHIES.voces8!,
  },
  {
    id: 'vienna-boys-choir',
    name: 'Bécsi Fiúkórus (Wiener Sängerknaben)',
    role: 'együttes',
    activeTradition: 'Ötszáz éves bécsi császári-osztrák fiúkórus-hagyomány',
    artisticProfile:
      'Az 1498-ban alapított bécsi fiúkórus tiszta, vibrátómentes gyermekhangjaival az eredeti osztrák karácsonyi énekhagyomány egyik leghitelesebb őrzője.',
    laymanProfile:
      'A több mint ötszáz éves Bécsi Fiúkórus angyali tisztaságú hangjaival pontosan azt a békés osztrák karácsonyi hangulatot adja vissza, amelyben a Csendes éj 1818-ban megszületett.',
    ...PERFORMER_BIOGRAPHIES['vienna-boys-choir']!,
  },
  {
    id: 'pentatonix',
    name: 'Pentatonix',
    role: 'együttes',
    activeTradition: '21. századi amerikai modern a cappella vokálművészet',
    artisticProfile:
      'Háromszoros Grammy-díjas texasi öttagú a cappella együttes, amely hangszerek nélkül, vokális basszussal és beatbox-ritmikával helyezi kortárs harmóniai keretbe Leontovych négyhangos ostinatóját.',
    laymanProfile:
      'Világhírű amerikai énekegyüttes, amely hangszerek nélkül, csupán öt emberi hanggal varázsol lélegzetelállító 21. századi harangjátékot a Carol of the Bellsből.',
    ...PERFORMER_BIOGRAPHIES.pentatonix!,
  },
  {
    id: 'constantinos-carydis',
    name: 'Constantinos Carydis',
    role: 'karmester',
    activeTradition: 'Európai szimfonikus és operakarmesteri iskola (München / Bécs)',
    artisticProfile:
      'Szuggesztív, színházi erejű agogikájáról és kamarazenei részletgazdagságáról ismert görög karmester, aki a frankfurti hr-Sinfonieorchester élén kirobbanó energiával vezényli Kodály Galántai táncait.',
    laymanProfile:
      'Karizmatikus kortárs karmester, akinek 2024-es frankfurti élő koncertjén szinte szikrázik a levegő a Galántai táncok tüzes ritmusai alatt.',
    ...PERFORMER_BIOGRAPHIES['constantinos-carydis']!,
  },
  {
    id: 'juraj-valcuha',
    name: 'Juraj Valčuha',
    role: 'karmester',
    activeTradition: 'Közép-európai és szentpétervári Muszin-karmesteriskola',
    artisticProfile:
      'Pozsonyban cimbalmot és karmesterkedést tanult szlovák karmester, a Houston Symphony zeneigazgatója, aki páratlan humorral és közép-európai stílusismerettel vezényli Kodály Háry János-szvitjét.',
    laymanProfile:
      'Kiváló szlovák karmester, aki maga is tanult cimbalmozni: frankfurti koncertjén ellenállhatatlan humorral és lendülettel meséli el Háry János zenekari kalandjait.',
    ...PERFORMER_BIOGRAPHIES['juraj-valcuha']!,
  },
  {
    id: 'michal-nesterowicz',
    name: 'Michał Nesterowicz',
    role: 'karmester',
    activeTradition: 'Lengyel-európai szimfonikus karmesteriskola',
    artisticProfile:
      'Elegáns, színgazdag zenekari hangzásáról ismert lengyel karmester, aki a frankfurti hr-Sinfonieorchester élén szellemes kontrasztokkal és mesei csillogással vezényli Csajkovszkij A diótörő-szvitjét.',
    laymanProfile:
      'Ragyogó lengyel karmester, akinek frankfurti élő koncertjén A diótörő minden egyes tánca, a cselesztától a Virágkeringőig, valódi mesekönyvként nyílik ki előtted.',
    ...PERFORMER_BIOGRAPHIES['michal-nesterowicz']!,
  },
  {
    id: 'royal-choral-society',
    name: 'Royal Choral Society',
    role: 'együttes',
    activeTradition: 'Brit monumentális oratórium-kórushagyomány (Royal Albert Hall)',
    artisticProfile:
      '1871-ben alapított nagy múltú londoni oratóriumkórus, amely a Royal Philharmonic Orchestra kíséretével a Royal Albert Hall ünnepélyes, nagy létszámú Händel-hagyományát képviseli.',
    laymanProfile:
      'London egyik legrégebbi és leghatalmasabb énekkara, amely több mint 150 éve énekli a Royal Albert Hallban Händel Messiását lenyűgöző, libabőrös ünnepi erővel.',
    ...PERFORMER_BIOGRAPHIES['royal-choral-society']!,
  },
  {
    id: 'kings-singers',
    name: "The King's Singers",
    role: 'együttes',
    activeTradition: "Brit kamaravokális a cappella hagyomány (King's College, Cambridge)",
    artisticProfile:
      'Kétszeres Grammy-díjas cambridge-i hattagú férfi a cappella együttes, amely bársonyos intonációval és suttogó sotto voce finomsággal szólaltatja meg Gruber Csendes éj című énekét.',
    laymanProfile:
      'Hat csodálatosan összecsengő brit énekes, akik hangszerek nélkül, a cambridge-i kápolna varázslatos visszhangjában olyan meghitten éneklik a Csendes éjt, hogy megáll tőle az idő.',
    ...PERFORMER_BIOGRAPHIES['kings-singers']!,
  },
  {
    id: 'ukrainian-choir-shchedryk',
    name: 'Ukrán kórus (eredeti Scsedrik)',
    role: 'együttes',
    activeTradition: 'Autentikus ukrán a cappella népzenei kórushagyomány (Kijev, 1916)',
    artisticProfile:
      'Az 1916-os kijevi bemutatóhoz visszanyúló eredeti ukrán nyelvű Scsedrik-előadás, amely tiszta, díszítetlen a cappella polifóniával mutatja meg Leontovych négynótás népi ostinatóját.',
    laymanProfile:
      'Autentikus ukrán kóruselőadás, amelyből első kézből hallhatod meg, hogyan hangzott eredeti nyelvén a világhírű Carol of the Bells 1916-os kijevi őse, a Scsedrik.',
    ...PERFORMER_BIOGRAPHIES['ukrainian-choir-shchedryk']!,
  },
  {
    id: 'altoclef-score-vpo',
    name: 'Szinkronizált zenekari partitúravideó (Diótörő)',
    role: 'együttes',
    activeTradition: 'Szimfonikus kottaszinkronos zeneelemző kiadvány (AltoClef)',
    artisticProfile:
      'Teljes zenekari partitúrával szinkronizált A diótörő-szvit előadás, amely oldalról oldalra láthatóvá teszi Csajkovszkij hangszerelési rétegeit, a cselesztaszólótól a hárfakadenciáig.',
    laymanProfile:
      'Különleges kottás felvétel, amelyen hallgatás közben szemmel is követheted a teljes zenekari partitúrát, így látod is, mikor lép be a cseleszta, a tamburin vagy a hárfa.',
    ...PERFORMER_BIOGRAPHIES['altoclef-score-vpo']!,
  },
  {
    id: 'ms-scores-orchestra',
    name: 'Szinkronizált zenekari partitúravideó (Háry János)',
    role: 'együttes',
    activeTradition: 'Szimfonikus kottaszinkronos zeneelemző kiadvány (MS Scores)',
    artisticProfile:
      'Kodály Zoltán Háry János-szvitjének teljes zenekari partitúráját oldalról oldalra szinkronizáló elemző felvétel a tüsszentéstől a cimbalomszólón át a császári fináléig.',
    laymanProfile:
      'Szuper kottás videó, amellyel szemmel is megkeresheted Kodály tréfás zenekari tüsszentését, a bécsi órajáték cselesztáját és a magyar cimbalom szédítő futamait!',
    ...PERFORMER_BIOGRAPHIES['ms-scores-orchestra']!,
  },
  {
    id: 'american-bach-soloists',
    name: 'American Bach Soloists',
    role: 'együttes',
    activeTradition: 'Amerikai historikus régizenei és oratórium-tradíció (San Francisco)',
    artisticProfile:
      'Jeffrey Thomas által alapított San Franciscó-i korabeli hangszeres barokk zenekar és énekkar, amely a Grace Cathedral tágas akusztikájában szuggesztív drámai kontrasztokkal szólaltatja meg Händel Messiásának karácsonyi I. részét.',
    laymanProfile:
      'Nagyszerű San Franciscó-i régizenei zenekar és kórus, amelynek a monumentális Grace Cathedralban készült HD koncertjén teljes pompájában ragyog Händel karácsonyi Messiása.',
    ...PERFORMER_BIOGRAPHIES['american-bach-soloists']!,
  },
  {
    id: 'academy-of-ancient-music',
    name: 'Academy of Ancient Music',
    role: 'együttes',
    activeTradition: 'Brit historikus régizenei tradíció (Cambridge / Oxford / London)',
    artisticProfile:
      'Világhírű brit korabeli hangszeres barokk zenekar, amely az oxfordi The Queen\'s College kórussal és Owen Reesszel kamarazeneien átlátható, kifinomult artikulációval világítja meg Händel Messiásának I. részét.',
    laymanProfile:
      'Anglia egyik legismertebb barokk zenekara, amely régi típusú hangszereken, oxfordi egyetemi kórussal közösen kristálytiszta, bensőséges karácsonyi hangzást varázsol.',
    ...PERFORMER_BIOGRAPHIES['academy-of-ancient-music']!,
  },
  {
    id: 'brabants-kamerorkest',
    name: 'Brabants Kamerorkest (Huug Steketee)',
    role: 'együttes',
    activeTradition: 'Holland kamarazenekari és klasszikus trombita-tradíció (partitúravideó)',
    artisticProfile:
      'Holland kamarazenekari együttes Huug Steketee szólótrombitással: szinkronizált kottás Telemann-előadásuk feszes, fényes artikulációval teszi követhetővé a D-dúr trombitaverseny clarino-futamait.',
    laymanProfile:
      'Holland kamarazenekar és remek szólótrombitás közös, élőben futó kottás felvétele, amelyen szemmel is követheted Telemann nyolcperces barokk tűzijátékát.',
    ...PERFORMER_BIOGRAPHIES['brabants-kamerorkest']!,
  },
  {
    id: 'telemann-score-ensemble',
    name: 'Barokk kamaraegyüttes (Clarino-felvétel)',
    role: 'együttes',
    activeTradition: 'Historikus barokk clarino-trombita és kamaravonós előadói gyakorlat',
    artisticProfile:
      'Bensőséges, beszédszerűen artikulált barokk kamarazenei formáció, amely rugalmas tempókkal és meleg continuo-hangzással emeli ki Telemann D-dúr trombitaversenyének gáláns eleganciáját.',
    laymanProfile:
      'Meleg, könnyed barokk kamaraegyüttes, amelynek felvételén puhább, beszédszerűbb hangszínnel hallgathatod össze Telemann híres trombitaversenyét.',
    ...PERFORMER_BIOGRAPHIES['telemann-score-ensemble']!,
  },
  {
    id: 'ludger-remy',
    name: 'Ludger Rémy',
    role: 'karmester',
    activeTradition: 'Német historikus régizenei és Telemann-kutatási iskola (Michaelstein)',
    artisticProfile:
      'Német csembalista, karmester és zenetudós, aki a Telemann-Kammerorchester és Kammerchor Michaelstein élén a kései barokk és az Empfindsamkeit elfeledett kincseit hiteles, költői áttetszőséggel keltette új életre.',
    laymanProfile:
      'Kiváló német régizene-karmester, akinek hála ma csodálatos hangzásban fedezhetjük fel Telemann szívhez szóló 1759-es betlehemi pásztorkantátáját.',
    ...PERFORMER_BIOGRAPHIES['ludger-remy']!,
  },
  {
    id: 'jos-van-veldhoven',
    name: 'Jos van Veldhoven',
    role: 'karmester',
    activeTradition: 'Holland historikus Bach-iskola (Netherlands Bach Society / All of Bach)',
    artisticProfile:
      'Harmincöt éven át a Netherlands Bach Society művészeti vezetője és az All of Bach sorozat megálmodója, akinek Bach-kantátáit és Magnificatját retorikai tisztaság, táncos ruganyosság és szuggesztív polifonikus egyensúly jellemzi.',
    laymanProfile:
      'A holland Bach-társaság legendás karmestere, akinek irányításával születtek a csodás All of Bach koncertfilmek: nála Bach minden szólama tisztán, örömmel és élettel telve szólal meg.',
    ...PERFORMER_BIOGRAPHIES['jos-van-veldhoven']!,
  },
  {
    id: 'emmanuelle-haim',
    name: 'Emmanuelle Haïm',
    role: 'karmester',
    activeTradition: "Francia historikus barokk iskola (Le Concert d'Astrée)",
    artisticProfile:
      "A Le Concert d'Astrée alapító karmestere és csembalistája, aki szikrázó francia színházi energiával, rugalmas tempódramaturgiával és vibráló kamarazenei közvetlenséggel vezényli Bach D-dúr Magnificatját.",
    laymanProfile:
      'Hihetetlen energiájú francia karmesternő és csembalista, akinek keze alatt Bach Magnificatja szinte sziporkázik a frissességtől, örömtől és drámai színektől.',
    ...PERFORMER_BIOGRAPHIES['emmanuelle-haim']!,
  },
  {
    id: 'emoke-barath',
    name: 'Baráth Emőke',
    role: 'szoprán',
    activeTradition: 'Budapesti Liszt Ferenc Zeneművészeti Egyetem és nemzetközi barokk énekiskola',
    artisticProfile:
      'Liszt Ferenc-díjas magyar barokk szoprán, a budapesti Zeneakadémia neveltje, aki ezüstös tónusával, borotvaéles koloratúratechnikájával és kifejező szövegformálásával Bach D-dúr Magnificatjának egyik legünnepeltebb mai szólistája.',
    laymanProfile:
      'Világhírű, Budapesten tanult magyar szopránénekesnő, akinek kristálytiszta, szárnyaló hangja Emmanuelle Haïm koncertjén a magyar régizenei iskola csúcsát mutatja meg Bach Magnificatjában.',
    ...PERFORMER_BIOGRAPHIES['emoke-barath']!,
  },
  {
    id: 'makris-orfelin',
    name: 'Makris Szimfonikus Zenekar és Orfelin Kórus',
    role: 'együttes',
    activeTradition: 'Közép- és délkelet-európai szimfonikus-oratóriumi koncerttradíció (Belgrád / Újvidék)',
    artisticProfile:
      'A belgrádi Makris Szimfonikus Zenekar és az újvidéki Orfelin Kórus közös nagyzenekari-oratóriumi formációja, amely telt hangzással és ünnepélyes ívvel szólaltatja meg Bach Wachet auf (BWV 140) kantátáját.',
    laymanProfile:
      'Lelkes közép-európai zenekar és kórus közös élő koncertje, amellyel szépen összevetheted a telt modern hangzást a holland All of Bach korabeli hangszeres előadásával.',
    ...PERFORMER_BIOGRAPHIES['makris-orfelin']!,
  },
  {
    id: 'kings-college-choir',
    name: "Choir of King's College, Cambridge",
    role: 'együttes',
    activeTradition: 'Ötszáznyolcvan éves brit katedrális- és kápolnakórus-hagyomány (Cambridge)',
    artisticProfile:
      "Az 1441-ben alapított cambridge-i King's College kórusa, amelynek tiszta fiúszoprán hangszíne és a gótikus kápolna legendás utózengése ikonikus keretet ad Adolphe Adam O Holy Night című karácsonyi himnuszának.",
    laymanProfile:
      "A világ talán leghíresebb karácsonyi kórusa Cambridge-ből: a régi gótikus kápolna mennyezete alatt angyali tisztasággal zengik fel az O Holy Night ünnepi dallamát.",
    ...PERFORMER_BIOGRAPHIES['kings-college-choir']!,
  },
  {
    id: 'jean-christophe-spinosi',
    name: 'Jean-Christophe Spinosi',
    role: 'karmester',
    activeTradition: 'Francia historikus és dinamikus szimfonikus karmesteriskola',
    artisticProfile:
      'Francia karmester és hegedűművész, az Ensemble Matheus alapítója, aki a hr-Sinfonieorchester élén Ravel eredeti, feszes tempójelzéséhez hű, vibráló ritmikai energiájú Bolérót vezényel.',
    laymanProfile:
      'Lendületes francia karmester, aki pontosan abban a feszes, pergő tempóban vezényli Ravel Boléróját, ahogyan maga a zeneszerző is megálmodta 1928-ban.',
    ...PERFORMER_BIOGRAPHIES['jean-christophe-spinosi']!,
  },
  {
    id: 'valery-gergiev',
    name: 'Valery Gergiev',
    role: 'karmester',
    activeTradition: 'Szentpétervári Mariinszkij és London Symphony Orchestra orosz szimfonikus iskola',
    artisticProfile:
      'A szentpétervári Mariinszkij Színház és a London Symphony Orchestra élén készült Prokofjev-felvételeit súlyos rézfúvós artikuláció, színházi feszültség és markáns dinamikai kontrasztok jellemzik.',
    laymanProfile:
      'Orosz karmester, aki a London Symphony Orchestra élén elképesztő súllyal és színpadi drámával kelti életre Prokofjev Rómeó és Júliájának Lovagok táncát.',
    ...PERFORMER_BIOGRAPHIES['valery-gergiev']!,
  },
  {
    id: 'lorin-maazel',
    name: 'Lorin Maazel',
    role: 'karmester',
    activeTradition: 'Amerikai és bécsi precíziós szimfonikus iskola (The Cleveland Orchestra)',
    artisticProfile:
      'Kivételes partitúramemóriájú karmester, akinek 1973-as clevelandi Prokofjev-felvétele kristálytiszta zenekari pontosságával, feszes tempójával és szikrázó hangszíneivel lett hanglemeztörténeti etalon.',
    laymanProfile:
      'Legendás karmester, aki a híres Cleveland Orchestra élén borotvaéles pontossággal és sodró energiával szólaltatja meg a Lovagok táncát.',
    ...PERFORMER_BIOGRAPHIES['lorin-maazel']!,
  },
  {
    id: 'daniel-barenboim',
    name: 'Daniel Barenboim',
    role: 'karmester',
    activeTradition: 'Bayreuthi Wagner-hagyomány és West-Eastern Divan Orchestra',
    artisticProfile:
      'A bayreuthi Wagner-interpretáció egyik legnagyobb mestere, aki Waltraud Meierrel és a West-Eastern Divan Orchestra élén mélyen lélegző, izzó kromatikus ívben vezeti el a Trisztán-előjátékot a Szerelmi halál katarzisáig.',
    laymanProfile:
      'Világhírű karmester és zongoraművész, aki Waltraud Meier énekesnővel együtt olyan szenvedélyes, magával ragadó Wagner-előadást teremt, amelyben minden hang lélegzik.',
    ...PERFORMER_BIOGRAPHIES['daniel-barenboim']!,
  },
  {
    id: 'imperial-orchestra',
    name: 'Imperial Orchestra',
    role: 'együttes',
    activeTradition: 'Szimfonikus filmzenei koncertműhely (Cinema Medley)',
    artisticProfile:
      'A 2018-ban alapított szimfonikus filmzenei együttes, amely nagyzenekari és orgonás hangzással szólaltatja meg élőben Hans Zimmer Interstellar-szvitjét.',
    laymanProfile:
      'Látványos, nagyzenekari filmzenei együttes, amelynek élő Interstellar-koncertje közvetlenül a Szalonban is elindítható teljes szimfonikus erővel.',
    ...PERFORMER_BIOGRAPHIES['imperial-orchestra']!,
  },
  {
    id: 'richard-mcveigh',
    name: 'Richard McVeigh',
    role: 'orgonaművész',
    activeTradition: 'Angol katedrális-orgonaiskola (Salisbury Cathedral Father Willis orgona)',
    artisticProfile:
      'Brit orgonaművész, aki a salisburyi székesegyház 1877-es Father Willis nagyorgonáján monumentális szimfonikus regisztrációval és katedrális-utózengéssel szólaltatja meg Hans Zimmer Interstellar-szvitjét.',
    laymanProfile:
      'Brit orgonaművész, aki egy hatalmas középkori katedrális több ezer sípos orgonáján egyedül, két kézzel és lábbal varázsolja eléd az Interstellar teljes zenei világát.',
    ...PERFORMER_BIOGRAPHIES['richard-mcveigh']!,
  },
  {
    id: 'rachmaninoff-pianist',
    name: 'Szergej Rahmanyinov (zongoraművészként)',
    role: 'zongoraművész',
    activeTradition: 'Orosz zongoraiskola és 1919-es történeti Ampico zeneszerzői felvétel',
    artisticProfile:
      'A 20. század egyik legnagyobb zongoraművésze, akinek 1919-es Ampico gépzongora-tekercsét Wayne Stahnke modern Bösendorfer Imperial hangszeren rekonstruálta, így közvetlenül a szerző saját agogikáját és harangbillentését hallhatjuk.',
    laymanProfile:
      'Igazi időutazás: magát Rahmanyinovot hallod zongorázni az 1919-ben rögzített felvétele alapján, modern koncertzongorán újra életre keltve, elképesztő erővel és eleganciával!',
    ...PERFORMER_BIOGRAPHIES['rachmaninoff-pianist']!,
  },
  {
    id: 'vladimir-ashkenazy',
    name: 'Vladimir Ashkenazy',
    role: 'zongoraművész',
    activeTradition: 'Moszkvai Konzervatórium és modern Decca Rahmanyinov-hagyomány',
    artisticProfile:
      'A modern Rahmanyinov-interpretáció egyik megkerülhetetlen etalonja, aki telt, szimfonikus hangszínnel, kristálytiszta polifonikus szólamvezetéssel és mélyen átélt drámai ívvel formálja meg a cisz-moll prelűdöt.',
    laymanProfile:
      'Világhírű zongoraművész és karmester, akinek tiszta, mélyen zengő Rahmanyinov-felvétele tökéletes modern párja a zeneszerző saját 1919-es játékának.',
    ...PERFORMER_BIOGRAPHIES['vladimir-ashkenazy']!,
  },
  {
    id: 'michael-levy',
    name: 'Michael Levy',
    role: 'régizenei előadó',
    activeTradition: 'Ókori közel-keleti és görög-római líra-rekonstrukció',
    artisticProfile:
      'Angol régizenei előadó és zeneszerző, aki hitelesen rekonstruált ókori mezopotámiai, héber és görög lírákon kelti életre a hurrita himnuszt (h.6) és a császárkori antik dallamokat.',
    laymanProfile:
      'Az ókori lírák elhivatott mestere, akinek keze alatt több ezer éves kő- és agyagtáblák kottái szólalnak meg élő, meghitt húrhangon.',
    ...PERFORMER_BIOGRAPHIES['michael-levy']!,
  },
  {
    id: 'richard-dumbrill',
    name: 'Richard Dumbrill',
    role: 'régizenei előadó',
    activeTradition: 'Archeomuzikológia és ókori mezopotámiai zeneelmélet (ICONÉA)',
    artisticProfile:
      'Brit archeomuzikológus és az ICONÉA kutatócsoport vezetője, aki a babilóniai és ugariti ékírásos zeneelméleti táblák (köztük a hurrita h.6 himnusz) tudományos olvasatát és hangszeres megszólaltatását kutatja.',
    laymanProfile:
      'Zenei régész, aki évtizedek óta fejti meg az ókori babilóniai és hurrita agyagtáblák kottajeleit, hogy tudományos alapokon hallhassuk az emberiség legrégebbi dalát.',
    ...PERFORMER_BIOGRAPHIES['richard-dumbrill']!,
  },
  {
    id: 'peter-pringle',
    name: 'Peter Pringle',
    role: 'régizenei előadó',
    activeTradition: 'Ókori közel-keleti és mediterrán húros hangszerek historikus rekonstrukciója',
    artisticProfile:
      'Kanadai régizenei előadó és hangszerkutató, aki sumér-mezopotámiai és ókori közel-keleti húros hangszereken szólaltatja meg rendkívüli költői érzékenységgel a legkorábbi írott himnuszokat.',
    laymanProfile:
      'Ritka ősi hangszerek megszállott kutatója és előadója, aki időutazásszerű, álomszerű hangzással varázsolja eléd a háromezer-négyszáz éves hurrita dallamot.',
    ...PERFORMER_BIOGRAPHIES['peter-pringle']!,
  },
  {
    id: 'seikilo-ensemble',
    name: 'Seikilo Ancient World Music',
    role: 'együttes',
    activeTradition: 'Görög archeomuzikológiai hangszerműhely (Luthieros / Theszaloniki)',
    artisticProfile:
      'Görög régizenei műhely és hangszerkészítő közösség, amely hitelesen rekonstruált ókori kitharákon, barbitonon, auloszon és lírákon szólaltatja meg Szeikilosz és Meszomédész fennmaradt darabjait.',
    laymanProfile:
      'Görög zenészek és hangszerkészítők csapata, akik pontosan olyan ókori lírákon és kitharákon játsszák Szeikilosz dalát, amilyeneket az ókori Rómában és Görögországban használtak.',
    ...PERFORMER_BIOGRAPHIES['seikilo-ensemble']!,
  },
  {
    id: 'farya-faraji',
    name: 'Farya Faraji',
    role: 'régizenei előadó',
    activeTradition: 'Antik mediterrán, római és közel-keleti modális rekonstrukció',
    artisticProfile:
      'Iráni-kanadai zeneszerző és historikus vokális-hangszeres előadó, aki a római császárkori görög prozódiát, a korabeli kiejtést és a kitharakíséretet egyesíti élő, drámai megszólalásban.',
    laymanProfile:
      'Szenvedélyes előadó és kutató, aki korhű ógörög kiejtéssel és erőteljes hangulatfestéssel kelti életre az ókori Római Birodalom himnuszait.',
    ...PERFORMER_BIOGRAPHIES['farya-faraji']!,
  },
  {
    id: 'harpa-dei',
    name: 'Harpa Dei',
    role: 'együttes',
    activeTradition: 'Szakrális monofónia és középkori liturgikus kóruséneklés',
    artisticProfile:
      'Négy testvérből álló szakrális énekegyüttes, amely a középkori egyszólamú és korai polifonikus egyházi repertoárt tiszta intonációval, nyugodt légzéssel és templomi akusztikával szólaltatja meg.',
    laymanProfile:
      'Négy testvér kristálytiszta énekegyüttese, akik időtlen, békés templomi hangzással keltik életre Bingeni Szent Hildegárd kilencszáz éves dallamait.',
    ...PERFORMER_BIOGRAPHIES['harpa-dei']!,
  },
  {
    id: 'gregorian-chant-academy',
    name: 'Gregorian Chant Academy',
    role: 'együttes',
    activeTradition: 'Solesmes-hagyományú gregorián és középkori neumakutatás',
    artisticProfile:
      'A középkori liturgikus egyszólamúság és neuma-írás hiteles artikulációját ápoló nemzetközi műhely, amely nagy figyelemmel kezeli a latin szöveg prozódiáját és a modális nyugalmat.',
    laymanProfile:
      'A középkori egyházi ének elkötelezett műhelye, amely pontos kottakövetéssel és nyugodt, tiszta énekhanggal vezet be Hildegárd misztikus világába.',
    ...PERFORMER_BIOGRAPHIES['gregorian-chant-academy']!,
  },
  {
    id: 'david-munrow',
    name: 'David Munrow',
    role: 'régizenei előadó',
    activeTradition: 'Brit régizenei reneszánsz (Early Music Consort of London)',
    artisticProfile:
      'A 20. századi régizenei mozgalom legendás brit úttörője és az Early Music Consort of London alapítója, akinek 1976-os Notre-Dame felvétele mérföldkő Pérotin ritmikus móduszainak és organum-polifóniájának élő megszólaltatásában.',
    laymanProfile:
      'A régizene egyik legnagyobb brit úttörője: villanyozó ritmusérzékével és tiszta énekeseivel még a nyolcszáz éves párizsi katedráliszenét is lélegzetelállítóan frissé varázsolja!',
    ...PERFORMER_BIOGRAPHIES['david-munrow']!,
  },
  {
    id: 'notre-dame-score-ensemble',
    name: 'Notre-Dame Polyphony Ensemble',
    role: 'együttes',
    activeTradition: 'Középkori Notre-Dame organum kottakövető előadói hagyomány',
    artisticProfile:
      'Középkori vokális műhely, amely Pérotin négyszólamú Viderunt omnes organumát a négy független szólam átlátható, kottakövető polifonikus egyensúlyával és tiszta gótikus akusztikával mutatja be.',
    laymanProfile:
      'Átlátható, kottakövető régizenei előadás, amelyben szinte szemmel is láthatod, hogyan tekereg három fürge felső szólam a hatalmas, kitartott mély alap fölött.',
    ...PERFORMER_BIOGRAPHIES['notre-dame-score-ensemble']!,
  },
  {
    id: 'apollos-fire',
    name: "Apollo's Fire (Cleveland Baroque Orchestra)",
    role: 'együttes',
    activeTradition: 'Amerikai historikus régizenei és mediterrán udvari iskola',
    artisticProfile:
      'Jeannette Sorrell által 1992-ben alapított Grammy-díjas korhű hangszeres együttes, amely a Cantigas de Santa Maria ibériai-mediterrán világát színházi lendülettel, gazdag ütőhangszer- és szólóének-színekkel kelti életre.',
    laymanProfile:
      'Grammy-díjas, elképesztő energiájú amerikai régizenei együttes, amely valóságos középkori királyi ünnepet varázsol a színpadra a spanyol Cantigas dalaiból.',
    ...PERFORMER_BIOGRAPHIES['apollos-fire']!,
  },
  {
    id: 'arany-zoltan',
    name: 'Arany Zoltán',
    role: 'régizenei előadó',
    activeTradition: 'Magyar középkori trubadúr- és historikus hangszeres iskola',
    artisticProfile:
      'Magyar régizenei előadó és hangszeres művész, aki korhű pengetős, fúvós és ütős hangszerekkel, közvetlen trubadúr-hitelességgel szólaltatja meg a középkori európai és magyar vonatkozású világi dallamkincset.',
    laymanProfile:
      'Népszerű magyar régizenei előadó, aki karakteres hangjával és régi hangszereivel olyan közel hozza a középkori trubadúrok világát, mintha csak egy régi vár udvarán hallgatnád.',
    ...PERFORMER_BIOGRAPHIES['arany-zoltan']!,
  },
  {
    id: 'dominique-vellard',
    name: 'Dominique Vellard',
    role: 'régizenei előadó',
    activeTradition: 'Francia középkori vokális műhely (Ensemble Gilles Binchois)',
    artisticProfile:
      'Francia tenor, zenetudós és az Ensemble Gilles Binchois alapítója, aki a 14. századi Ars nova és Guillaume de Machaut polifóniájának letisztult, forráshű, tiszta kvart-kvint intonációjú tolmácsolója.',
    laymanProfile:
      'A középkori francia énekzene elismert mestere, akinek vezetése alatt Machaut miséjének sűrű, csillogó négy szólama kristálytisztán, felesleges túlzások nélkül ragyog fel.',
    ...PERFORMER_BIOGRAPHIES['dominique-vellard']!,
  },
  {
    id: 'ensemble-organum',
    name: 'Ensemble Organum (Marcel Pérès)',
    role: 'együttes',
    activeTradition: 'Francia archeomuzikológiai és mediterrán-liturgikus vokális kutatás',
    artisticProfile:
      'Marcel Pérès által 1982-ben alapított úttörő együttes, amely a középkori latin liturgikus polifóniát és Machaut miséjét mély, rezonáns hangképzéssel, élő mediterrán-bizánci díszítőhagyományokkal és hiteles templomi akusztikával közelíti meg.',
    laymanProfile:
      'Bátor, összetéveszthetetlen hangzású francia együttes: mély, zengő férfihangjaikkal úgy szólaltatják meg Machaut 14. századi miséjét, mintha a reimsi katedrális kőfalai közé csöppentél volna!',
    ...PERFORMER_BIOGRAPHIES['ensemble-organum']!,
  },
  {
    id: 'ensemble-micrologus',
    name: 'Ensemble Micrologus',
    role: 'együttes',
    activeTradition: 'Olasz középkori régizenei és vágánszenei kutatóműhely',
    artisticProfile:
      'Az olaszországi Assisiben 1984-ben alapított vezető középkori együttes, amely a Codex Buranus (középkori Carmina Burana) vágánsdalait hiteles ikonográfiai hangszer-rekonstrukciókkal, vitalitással és filológiai pontossággal kelti életre.',
    laymanProfile:
      'Olasz középkor-specialisták, akik nyers humorral, táncos dobbal és régi vonósokkal mutatják meg, hogyan mulattak és énekeltek valójában a 13. századi vándordiákok.',
    ...PERFORMER_BIOGRAPHIES['ensemble-micrologus']!,
  },
  {
    id: 'eric-boulanger-consort',
    name: 'Goliard Medieval Consort',
    role: 'együttes',
    activeTradition: 'Középkori egyetemi és vágánsdal-rekonstrukciós műhely',
    artisticProfile:
      'Historikus hangszerekkel dolgozó régizenei formáció, amely a 13. századi latin és középfelnémet vágánsköltészet (Codex Buranus) dallamait közvetlen, közösségi kocsmai és udvari karakterrel szólaltatja meg.',
    laymanProfile:
      'Lendületes, vidám középkori együttes, amelynek előadásában azonnal érzed a Carmina Burana eredeti, hétszáz éves életörömét és táncrendjét.',
    ...PERFORMER_BIOGRAPHIES['eric-boulanger-consort']!,
  },
  {
    id: 'jordi-savall',
    name: 'Jordi Savall',
    role: 'régizenei előadó',
    activeTradition: 'Katalán-mediterrán historikus iskola (Hespèrion XXI / La Capella Reial)',
    artisticProfile:
      'Világhírű katalán viola da gamba művész, karmester és kutató, aki a Hespèrion XXI és a La Capella Reial de Catalunya élén a montserrati Llibre Vermell és a mediterrán régizene egyik legmeghatározóbb modern etalonját teremtette meg.',
    laymanProfile:
      'A régizene egyik legnagyobb élő legendája: katalán származása miatt szinte hazai terepen, megrendítő erővel és ragyogó hangszínekkel szólaltatja meg Montserrat középkori haláltáncát.',
    ...PERFORMER_BIOGRAPHIES['jordi-savall']!,
  },
  {
    id: 'montserrat-pilgrim-ensemble',
    name: 'Montserrat Pilgrim Consort',
    role: 'együttes',
    activeTradition: 'Ibériai-katalán középkori zarándokzene és körtánc-rekonstrukció',
    artisticProfile:
      'A montserrati Llibre Vermell zarándokénekeinek közösségi körtánc-jellegét (ball rodó), ütőhangszeres lüktetését és tiszta vokális refrénjeit középpontba állító régizenei előadói műhely.',
    laymanProfile:
      'Közvetlen, ritmusos középkori előadás, amelyben szinte látod magad előtt a hegyi kolostor udvarán körtáncot járó 14. századi zarándokokat.',
    ...PERFORMER_BIOGRAPHIES['montserrat-pilgrim-ensemble']!,
  },
  {
    id: 'stile-antico',
    name: 'Stile Antico',
    role: 'együttes',
    activeTradition: 'Brit karmester nélküli reneszánsz a cappella kamarakórus',
    artisticProfile:
      'Tizenkét énekesből álló, karmester nélkül működő, többszörösen Grammy-jelölt brit együttes, amely Josquin des Prez és a reneszánsz polifónia kamarazenei párbeszédét rendkívüli rugalmassággal és tiszta hangzással tolmácsolja.',
    laymanProfile:
      'Karmester nélkül, egymás szemét és lélegzetét figyelve éneklő brit sztáregyüttes: Josquin motettáját olyan selymes, hibátlan harmóniában hallod tőlük, mintha egyetlen hangszer zengene.',
    ...PERFORMER_BIOGRAPHIES['stile-antico']!,
  },
  {
    id: 'tallis-scholars',
    name: 'The Tallis Scholars (Peter Phillips)',
    role: 'együttes',
    activeTradition: 'Brit reneszánsz egyházzenei a cappella iskola',
    artisticProfile:
      'Peter Phillips által 1973-ban alapított világhírű brit énekegyüttes, amely négy évtizede a reneszánsz szakrális polifónia (különösen Palestrina Missa Papae Marcelli miséje) kristálytiszta, vibratómentes intonációjának etalonja.',
    laymanProfile:
      'A reneszánsz kóruszene egyik leghíresebb együttese: üvegtiszta, lebegő hangzásukon azonnal megérted, miért tartották Palestrina zenéjét évszázadokon át az égi tökéletesség mintájának.',
    ...PERFORMER_BIOGRAPHIES['tallis-scholars']!,
  },
  {
    id: 'dresdner-kammerchor',
    name: 'Dresdner Kammerchor (Hans-Christoph Rademann)',
    role: 'együttes',
    activeTradition: 'Német historikus kamarakórus-hagyomány (Drezda)',
    artisticProfile:
      'Hans-Christoph Rademann által 1985-ben alapított német élvonalbeli kamarakórus, amely Palestrina hatszólamú polifóniáját meleg, telt kontinentális kórus-hangzással és plasztikus szövegformálással adja elő.',
    laymanProfile:
      'Világszínvonalú német kamarakórus, amely a brit hangzásnál melegebb, sűrűbb templomi ragyogással kelti életre Palestrina remekművét.',
    ...PERFORMER_BIOGRAPHIES['dresdner-kammerchor']!,
  },
  {
    id: 'benko-daniel',
    name: 'Benkő Dániel',
    role: 'lantművész',
    activeTradition: 'Magyar reneszánsz lantiskola és Bakfark-összkiadás (Hungaroton)',
    artisticProfile:
      'Magyar lantművész és zenetudós, a Bakfark Consort alapítója, aki a Hungaroton történelmi Bakfark-összkiadásával (1970-es és 1980-as évek) visszahozta a 16. századi magyar lantmester polifonikus műveit a nemzetközi koncertéletbe.',
    laymanProfile:
      'A magyar lantjáték úttörője, aki elsőként rögzítette lemezre Bakfark Bálint teljes életművét: az ő tiszta, elmélyült játéka mutatta meg a világnak ezt a reneszánsz magyar kincset.',
    ...PERFORMER_BIOGRAPHIES['benko-daniel']!,
  },
  {
    id: 'kecskes-egyuttes',
    name: 'Kecskés Együttes',
    role: 'együttes',
    activeTradition: 'Magyar historikus régizenei és reneszánsz udvari műhely',
    artisticProfile:
      'Kecskés András által 1981-ben alapított, nemzetközileg elismert magyar régizenei együttes, amely a Kárpát-medence és a magyar reneszánsz udvarok (köztük Bakfark Bálint) hangszeres örökségét korhű hangszereken ápolja.',
    laymanProfile:
      'A magyar régizene egyik legpatinásabb műhelye, amely eredeti mintájú régi hangszereken idézi meg a 16. századi magyar és erdélyi királyi udvarok hangulatát.',
    ...PERFORMER_BIOGRAPHIES['kecskes-egyuttes']!,
  },
  {
    id: 'natalie-dessay',
    name: 'Natalie Dessay',
    role: 'szoprán',
    activeTradition: 'Francia koloratúrszoprán és barokk-koraoperai drámai iskola',
    artisticProfile:
      'Világhírű francia szopránénekesnő, akinek kivételes színpadi jelenléte és ragyogó, hajlékony hangja Monteverdi L\'Orfeo Prológusában („La Musica”) a zene mindenható erejét személyesíti meg.',
    laymanProfile:
      'Karizmatikus francia szoprán, aki Monteverdi operájának nyitányában magát a Zene istennőjét kelti életre ragyogó, azonnal magával ragadó énekléssel.',
    ...PERFORMER_BIOGRAPHIES['natalie-dessay']!,
  },
  {
    id: 'rinaldo-alessandrini',
    name: 'Rinaldo Alessandrini',
    role: 'régizenei előadó',
    activeTradition: 'Olasz kora barokk és madrigál-hagyomány (Concerto Italiano)',
    artisticProfile:
      'Olasz csembalista, karmester és a Concerto Italiano alapítója, a Monteverdi-kutatás és az olasz anyanyelvű recitativo-artikuláció egyik legnagyobb élő tekintélye.',
    laymanProfile:
      'Monteverdi zenéjének egyik legnagyobb olasz mestere: irányítása alatt a milánói Scala zenekara és szólistái szikrázó, hiteles 1607-es tűzzel szólaltatják meg az Orfeuszt.',
    ...PERFORMER_BIOGRAPHIES['rinaldo-alessandrini']!,
  },
  {
    id: 'garsington-opera',
    name: 'Garsington Opera',
    role: 'együttes',
    activeTradition: 'Brit operafesztivál és historikus színpadi produkciók (Laurence Cummings)',
    artisticProfile:
      'Az angliai Garsington Opera elismert fesztiválműhelye, amely az English Concert és korhű barokk zenészek bevonásával friss, színházszerű, átlátható produkciókban viszi színre Monteverdi operáit.',
    laymanProfile:
      'Élénk, közvetlen brit operafesztivál-produkció, amelyben nagyszerűen látható és hallható, hogyan született meg 1607-ben a modern zenei színház.',
    ...PERFORMER_BIOGRAPHIES['garsington-opera']!,
  },
  {
    id: 'bertrand-chamayou',
    name: 'Bertrand Chamayou',
    role: 'zongoraművész',
    activeTradition: 'Francia virtuóz zongoraiskola és kortárs Liszt-interpretáció',
    artisticProfile:
      'Többszörös Victoires de la Musique-díjas francia zongoraművész, akinek Liszt-játékát tűpontos artikuláció, kifinomult hangszínpaletta és gótikusan feszült drámai arányérzék jellemzi.',
    laymanProfile:
      'Elképesztő technikájú és kifinomult francia zongoraművész: Liszt Haláltáncában a legsuttogóbb kísérteties színektől a villámló csúcspontokig minden apró részletet hallhatóvá tesz.',
    ...PERFORMER_BIOGRAPHIES['bertrand-chamayou']!,
  },
  {
    id: 'denis-matsuev',
    name: 'Denis Matsuev',
    role: 'zongoraművész',
    activeTradition: 'Orosz nagyvirtuóz zongoraiskola (Csajkovszkij-verseny győztese)',
    artisticProfile:
      'A XI. Nemzetközi Csajkovszkij-verseny győztes orosz zongoravirtuóza, aki orkánerejű oktávtechnikájával, hatalmas dinamikai tartalékaival és elemi színpadi lendületével teszi felejthetetlenné Liszt Totentanzát.',
    laymanProfile:
      'Vulkánerejű orosz zongoravirtuóz, akinek keze alatt szinte szikrázik a billentyűzet Liszt démoni Haláltáncában.',
    ...PERFORMER_BIOGRAPHIES['denis-matsuev']!,
  },
  {
    id: 'kocsis-zoltan',
    name: 'Kocsis Zoltán',
    role: 'karmester',
    activeTradition: 'Budapesti Zeneakadémia és Nemzeti Filharmonikusok magyar iskolája',
    artisticProfile:
      'Kétszeres Kossuth-díjas magyar zongoraművész, karmester és zeneszerző, aki a Nemzeti Filharmonikusok főzeneigazgatójaként és a magyar Liszt- és Bartók-hagyomány legnagyobb megújítójaként borotvaéles ritmikai fegyelemmel vezényelte a Totentanzot.',
    laymanProfile:
      'A magyar komolyzene egyik legfényesebb csillaga: legendás Liszt-ismerőként és szikrázó energiájú karmesterként hihetetlen feszes lendületet ad a Haláltáncnak.',
    ...PERFORMER_BIOGRAPHIES['kocsis-zoltan']!,
  },
  {
    id: 'cristian-macelaru',
    name: 'Cristian Măcelaru',
    role: 'karmester',
    activeTradition: 'Kortárs európai szimfonikus hagyomány (WDR Sinfonieorchester Köln)',
    artisticProfile:
      'Grammy-díjas román-amerikai karmester, a kölni WDR Sinfonieorchester vezető karmestere, akinek 2022-es kölni Carmina Burana és Tavaszi áldozat koncertjei borotvaéles ritmikai precizitással és nagyszabású zenekari-kórus egyensúllyal ragyognak.',
    laymanProfile:
      'Grammy-díjas sztárkarmester, aki hatalmas kölni koncertfelvételein elképesztő fegyelemmel és kirobbanó tűzzel vezényli végig Carl Orff Carmina Buranáját és Sztravinszkij Tavaszi áldozatát is.',
    ...PERFORMER_BIOGRAPHIES['cristian-macelaru']!,
  },
  {
    id: 'uc-davis-symphony',
    name: 'UC Davis Symphony Orchestra & Chorus',
    role: 'együttes',
    activeTradition: 'Amerikai egyetemi szimfonikus-oratóriumi koncertműhely (Mondavi Center)',
    artisticProfile:
      'A Kaliforniai Egyetem (UC Davis) nagy létszámú szimfonikus zenekara és összevont kórusa, amely a Mondavi Center kiváló akusztikájában lendületes, élő közösségi energiával adja elő Carl Orff Carmina Buranáját.',
    laymanProfile:
      'Hatalmas létszámú amerikai egyetemi zenekar és kórus, amelynek élő koncertjén igazán átélheted a Carmina Burana közösségi, sodró erejét.',
    ...PERFORMER_BIOGRAPHIES['uc-davis-symphony']!,
  },
  {
    id: 'ensemble-enharmonia',
    name: 'Ensemble Enharmonia',
    role: 'együttes',
    activeTradition: 'Európai középkori és kora reneszánsz régizenei műhely',
    artisticProfile:
      'Középkori ibériai és mediterrán ének- és hangszeres repertoárra specializálódott együttes, amely X. Alfonz Santa Maria, Strela do dia (CSM 100) tételét áttetsző dallamvezetéssel és táncos ritmikával szólaltatja meg.',
    laymanProfile:
      'Elmélyült, mégis lendületes régizenei együttes, amely gyönyörű középkori hangszínekkel kelti életre a 13. századi spanyol királyi udvar híres Mária-énekét.',
    ...PERFORMER_BIOGRAPHIES['ensemble-enharmonia']!,
  },
  {
    id: 'bartholomew-faire',
    name: 'Bartholomew Faire',
    role: 'együttes',
    activeTradition: 'Középkori és reneszánsz vokális-hangszeres régizenei hagyomány',
    artisticProfile:
      'Korhű középkori hangszerekkel és vokális szólamokkal dolgozó régizenei együttes, amely a montserrati Llibre Vermell „Ad mortem festinamus” haláltáncát rituális, kibontott nagyívű formában adja elő.',
    laymanProfile:
      'Középkori hangszerekkel és énekkarral játszó együttes, amely mély, ünnepélyes és hipnotikus utazássá tágítja az 1399-es haláltáncot.',
    ...PERFORMER_BIOGRAPHIES['bartholomew-faire']!,
  },
  {
    id: 'nathalie-stutzmann',
    name: 'Nathalie Stutzmann',
    role: 'karmester',
    activeTradition: 'Francia-német romantikus szimfonikus hagyomány (London Symphony Orchestra)',
    artisticProfile:
      'Énekesi múltjából fakadó kivételes frazeálási érzékkel és szigorú építészeti világossággal vezénylő francia karmester, aki a London Symphony Orchestra élén gazdag, mélyen lélegző Brahms IV. szimfóniát formál meg.',
    laymanProfile:
      'Világhírű francia karmesternő és énekesnő, akinek vezénylése alatt a Londoni Szimfonikusok szinte énekelve, hatalmas érzelmi ívvel szólaltatják meg Brahms IV. szimfóniáját.',
    ...PERFORMER_BIOGRAPHIES['nathalie-stutzmann']!,
  },
  {
    id: 'graindelavoix',
    name: 'Björn Schmelzer · Graindelavoix',
    role: 'együttes',
    activeTradition: 'Antwerpeni kísérleti-historikus középkori vokális műhely',
    artisticProfile:
      'Björn Schmelzer antwerpeni vokális kollektívája, amely Guillaume de Machaut Messe de Nostre Dame-ját merész, mediterrán-archaikus hangképzéssel, élő díszítésekkel és teljes liturgikus feszültséggel kelti életre.',
    laymanProfile:
      'Bátor, lenyűgözően különleges belga énekegyüttes: náluk a 14. századi katedráliszene nem múzeumi kiállítás, hanem vibráló, zsigeri emberi ének.',
    ...PERFORMER_BIOGRAPHIES['graindelavoix']!,
  },
  {
    id: 'franz-welser-most',
    name: 'Franz Welser-Möst',
    role: 'karmester',
    activeTradition: 'Osztrák-amerikai szimfonikus hagyomány (The Cleveland Orchestra)',
    artisticProfile:
      'A The Cleveland Orchestra hosszú ideje hivatalban lévő osztrák zeneigazgatója, aki kristálytiszta zenekari egyensúllyal és feszes ritmikai precizitással formálja meg Prokofjev Rómeó és Júlia Lovagok táncát.',
    laymanProfile:
      'A világhírű Cleveland Orchestra osztrák vezető karmestere, aki borotvaéles ritmussal és félelmetesen pontos rézfúvóshangzással vezényli Prokofjev Lovagok táncát.',
    ...PERFORMER_BIOGRAPHIES['franz-welser-most']!,
  },
  {
    id: 'boris-berezovsky',
    name: 'Boris Berezovsky',
    role: 'zongoraművész',
    activeTradition: 'Orosz virtuóz zongoraiskola (Moszkva / Párizs)',
    artisticProfile:
      'A Csajkovszkij Verseny 1990-es aranyérmese, aki a Radio France Filharmonikus Zenekarával és Constantin Trinks vezényletével páratlan erővel és színgazdagsággal szólaltatja meg Liszt Totentanzát.',
    laymanProfile:
      'Elképesztő technikájú orosz sztárzongorista, aki élő párizsi koncertjén szinte szikrákat szórva, megállíthatatlan tűzzel játssza el Liszt Haláltáncát.',
    ...PERFORMER_BIOGRAPHIES['boris-berezovsky']!,
  },
  {
    id: 'nikolai-lugansky',
    name: 'Nikolai Lugansky',
    role: 'zongoraművész',
    activeTradition: 'Moszkvai Konzervatórium orosz romantikus zongoraiskolája',
    artisticProfile:
      'Napjaink egyik legmeghatározóbb Rahmanyinov-tolmácsolója, aki a cisz-moll prelűd harangmotívumát mély, nemes zongorahangzással, tágas légzéssel és tökéletesen felépített drámai csúcsponttal adja elő.',
    laymanProfile:
      'Korunk egyik legnagyobb Rahmanyinov-zongoristája: mély, zengő haranghangzása és tökéletesen adagolt feszültsége azonnal beszippant.',
    ...PERFORMER_BIOGRAPHIES['nikolai-lugansky']!,
  },
  {
    id: 'anna-lapwood',
    name: 'Anna Lapwood',
    role: 'orgonaművész',
    activeTradition: 'Brit katedrális- és koncertorgona-hagyomány (Royal Albert Hall)',
    artisticProfile:
      'A londoni Royal Albert Hall hivatalos orgonaművésze, aki a 9999 sípos Henry Willis nagyorgonán élőben kelti életre Hans Zimmer Interstellar-szvitjének kozmikus regisztrációs ívét.',
    laymanProfile:
      'A londoni Royal Albert Hall világhírű fiatal orgonaművésze, aki egy 9999 sípos óriásorgonán, élőben rengeti meg a teret Hans Zimmer Interstellarjával.',
    ...PERFORMER_BIOGRAPHIES['anna-lapwood']!,
  },
  {
    id: 'sumegi-eszter',
    name: 'Sümegi Eszter',
    role: 'szoprán',
    activeTradition: 'Magyar Állami Operaház drámai szopránhagyománya',
    artisticProfile:
      'Kossuth-díjas magyar opera-énekesnő, a Pavarotti Énekverseny győztese, aki gazdag, telt középregiszterrel és szuggesztív színpadi drámaisággal formálja meg Verdi Aidáját.',
    laymanProfile:
      'Kossuth-díjas magyar opera-énekesnő, a Magyar Állami Operaház egyik legnagyobb csillaga, aki átütő szenvedéllyel és telt hanggal kelti életre Aida nagyjelenetét.',
    ...PERFORMER_BIOGRAPHIES['sumegi-eszter']!,
  },
  {
    id: 'maria-jose-siri',
    name: 'María José Siri',
    role: 'szoprán',
    activeTradition: 'Olasz drámai-spinto Verdi- és Puccini-hagyomány (Teatro alla Scala / Riccardo Muti)',
    artisticProfile:
      'Uruguayi spinto-drámai szoprán, a milánói Scala és nemzetközi operaszínpadok ünnepelt Verdi-énekese, aki Riccardo Muti vezényletével izzó, nemes kantilénával formálja Aida nagyjelenetét.',
    laymanProfile:
      'Világhírű uruguayi opera-énekesnő, aki Riccardo Muti legendás pálcája alatt elsöprő olasz tűzzel és ragyogó hanggal kelti életre Verdi Aidáját.',
    ...PERFORMER_BIOGRAPHIES['maria-jose-siri']!,
  },
  {
    id: 'sonya-yoncheva',
    name: 'Sonya Yoncheva',
    role: 'szoprán',
    activeTradition: 'Nemzetközi drámai-lírai szopránhagyomány (Metropolitan Opera / Teatro alla Scala)',
    artisticProfile:
      'Bársonyosan sötét hangszínéről, érzékeny szövegformálásáról és finoman lebegő pianóiról ismert bolgár sztárszoprán, aki zongorakíséretes áriaesten is megrendítő közelségbe hozza Aida belső vívódását.',
    laymanProfile:
      'A Metropolitan Opera és a Scala ünnepelt bolgár csillaga: bársonyos, mélyen érzelmes hangja és suttogó imazárása egyetlen zongora mellett is libabőrös élmény.',
    ...PERFORMER_BIOGRAPHIES['sonya-yoncheva']!,
  },
  {
    id: 'dorati-antal',
    name: 'Doráti Antal',
    role: 'karmester',
    activeTradition: 'Budapesti Zeneakadémia (Bartók-Kodály iskola) és londoni-amerikai szimfonikus tradíció',
    artisticProfile:
      'Bartók és Kodály tanítványa, a 20. századi hanglemeztörténet egyik legtermékenyebb magyar karmestere, akinek 1957-es londoni Brahms Magyar táncok felvétele autentikus ritmikai tűzzel ragyog.',
    laymanProfile:
      'Világhírű magyar karmesteróriás, Bartók és Kodály növendéke: nála Brahms Magyar táncai ízig-vérig magyaros lendülettel, vérbő csárdástűzzel szólalnak meg.',
    ...PERFORMER_BIOGRAPHIES['dorati-antal']!,
  },
  {
    id: 'kurt-masur',
    name: 'Kurt Masur',
    role: 'karmester',
    activeTradition: 'Lipcsei Gewandhausorchester és közép-európai szimfonikus hagyomány',
    artisticProfile:
      'A lipcsei Gewandhausorchester és a New York Philharmonic legendás karmestere, aki a lipcsei Nikolaikirchében mélyen humanista, ünnepélyes történelmi súllyal vezényli Beethoven Egmont-nyitányát.',
    laymanProfile:
      'Legendás német karmester, aki 1989-ben Lipcse békés forradalmában is történelmet írt: az Egmont-nyitányt megrendítő nemességgel és felemelő erővel vezényli.',
    ...PERFORMER_BIOGRAPHIES['kurt-masur']!,
  },
  {
    id: 'colin-davis',
    name: 'Sir Colin Davis',
    role: 'karmester',
    activeTradition: 'Brit és bajor rádiózenekari klasszikus Mozart-hagyomány',
    artisticProfile:
      'A Covent Garden, a Bajor Rádió Szimfonikus Zenekara és a London Symphony Orchestra Grammy-díjas karmesterlegendája, akinek Mozart-előadásait meleg vonóshangzás és természetes dallaméneklés jellemzi.',
    laymanProfile:
      'Világhírű brit karmester, Mozart zenéjének rajongott mestere: bársonyos, derűs és selymes hangzással vezényli a Kis éji zenét.',
    ...PERFORMER_BIOGRAPHIES['colin-davis']!,
  },
  {
    id: 'miklosa-erika',
    name: 'Miklósa Erika',
    role: 'szoprán',
    activeTradition: 'Magyar és nemzetközi drámai koloratúrszoprán iskola',
    artisticProfile:
      'Kossuth-díjas magyar koloratúrszoprán, aki több mint ötszáz nemzetközi előadáson (köztük a Metropolitan Operában) tette világhírűvé az Éj királynője szerepének kristálytiszta f3 staccatóit.',
    laymanProfile:
      'Kossuth-díjas magyar világsztár, aki több mint ötszázszor énekelte el a világ legnagyobb színpadain az Éj királynőjét: ezüstösen tiszta, villámgyors magasságai elképesztőek.',
    ...PERFORMER_BIOGRAPHIES['miklosa-erika']!,
  },
  {
    id: 'diana-damrau',
    name: 'Diana Damrau',
    role: 'szoprán',
    activeTradition: 'Bajor-német és londoni operaszínpadi koloratúrhagyomány',
    artisticProfile:
      'Korunk egyik legünnepeltebb koloratúrszopránja, aki a londoni Royal Opera House színpadán sötét, metsző vokális éllel és elementáris színészi erővel kelti életre az Éj királynőjét.',
    laymanProfile:
      'Bajor világsztár szoprán, akinek londoni Éj királynője-alakítása a YouTube egyik leghíresebb operavideója: nemcsak elénekli a lehetetlen magas hangokat, hanem félelmetesen el is játssza a szerepet!',
    ...PERFORMER_BIOGRAPHIES['diana-damrau']!,
  },
  {
    id: 'benjamin-zander',
    name: 'Benjamin Zander',
    role: 'karmester',
    activeTradition: 'Brit-amerikai koncerttermi szimfonikus és pedagógiai hagyomány (Boston Philharmonic)',
    artisticProfile:
      'A Boston Philharmonic Orchestra alapító karmestere és világhírű zenei előadó, aki ünnepélyes arányérzékkel és gazdag színházi részletességgel vezényli A varázsfuvola nyitányát.',
    laymanProfile:
      'Karizmatikus brit-amerikai karmester és lelkes zenei mesélő, aki Bostoni Filharmonikusai élén különösen ünnepélyes, fennkölt fénnyel vezényli Mozart nyitányát.',
    ...PERFORMER_BIOGRAPHIES['benjamin-zander']!,
  },
  {
    id: 'brahms-fourhands-duo',
    name: 'Négykezes zongoraduó (WoO 1)',
    role: 'együttes',
    activeTradition: '19. századi bécsi szalonzenei négykezes zongorahagyomány',
    artisticProfile:
      'Brahms teljes 21 Magyar táncát (WoO 1) az eredeti 1869-es négykezes zongorakiadásban megszólaltató stúdióformáció, kristálytiszta ritmikával és hiteles fisz-moll 5. tánccal.',
    laymanProfile:
      'Két zongorista egyetlen hangszeren, pontosan úgy, ahogy Brahms 1869-ben megírta a Magyar táncokat: tiszta, feszes és magával ragadó stúdiófelvétel mind a 21 tánccal.',
    ...PERFORMER_BIOGRAPHIES['brahms-fourhands-duo']!,
  },
  {
    id: 'piano-ensemble-yus',
    name: 'Piano Ensemble Y us',
    role: 'együttes',
    activeTradition: 'Kortárs dél-koreai koncerttermi négykezes zongoraiskola',
    artisticProfile:
      'Park Jin-hyung és Kang Hye-ri zongoraduója, amely élő fesztiválkoncerten sziporkázó dinamikával, rugalmas csárdás-rubatóval és látványos összjátékkal játssza Brahms Magyar táncait.',
    laymanProfile:
      'Két fiatal dél-koreai zongoraművész (Park Jin-hyung és Kang Hye-ri), akik élő koncerten elképesztő tűzzel, mosollyal és villámgyors kézváltásokkal keltik életre Brahms csárdásait.',
    ...PERFORMER_BIOGRAPHIES['piano-ensemble-yus']!,
  },
  {
    id: 'akademie-fuer-alte-musik-berlin',
    name: 'Akademie für Alte Musik Berlin (Akamus)',
    role: 'együttes',
    activeTradition: 'Német historikus régizenei kamarazenekari iskola (Berlin, 1982 óta)',
    artisticProfile:
      'A világ egyik vezető korabeli hangszeres barokk zenekara, amely Georg Kallweit koncertmesteri vezetésével gazdag díszítésművészettel és aranyló hangzással adja elő Händel Vízizenéjét.',
    laymanProfile:
      'Világhírű berlini régizenei zenekar, amely korabeli barokk hangszereken, varázslatos nagytermi hangszínekkel és ünnepi eleganciával kelti életre Händel Vízizenéjét Amszterdamban.',
    ...PERFORMER_BIOGRAPHIES['akademie-fuer-alte-musik-berlin']!,
  },
  {
    id: 'gewandhaus-quartet',
    name: 'Gewandhaus-Quartett',
    role: 'együttes',
    activeTradition: 'Lipcsei klasszikus kamarazenei hagyomány (1808 óta)',
    artisticProfile:
      'A világ legrégebbi, 1808 óta folyamatosan működő vonósnégyese, amely Stefan Adelmann nagybőgőssel Mozart eredeti öt szólóhangszeres felállásában, áttetsző eleganciával játssza a Kis éji zenét.',
    laymanProfile:
      'Több mint kétszáz éves lipcsei vonósnégyes: egyetlen nagybőgőssel kiegészülve pontosan úgy, öten szólaltatják meg a Kis éji zenét, ahogy Mozart 1787-ben megírta.',
    ...PERFORMER_BIOGRAPHIES['gewandhaus-quartet']!,
  },
  {
    id: 'tarmo-peltokoski',
    name: 'Tarmo Peltokoski',
    role: 'karmester',
    activeTradition: 'Finn karmesteriskola (Jorma Panula tradíciója) és kortárs európai zenekari kultúra',
    artisticProfile:
      'A fiatal finn karmesternemzedék üstököse, aki a frankfurti hr-Sinfonieorchester élén szikrázó, feszes tempóval és borotvaéles polifonikus tisztasággal vezényli A varázsfuvola nyitányát.',
    laymanProfile:
      'Fiatal finn csodakarmester, aki elképesztő frissességgel, villamos energiával és sziporkázó lendülettel irányítja Mozart Varázsfuvola-nyitányát Frankfurtban.',
    ...PERFORMER_BIOGRAPHIES['tarmo-peltokoski']!,
  },
  {
    id: 'finnish-baroque-orchestra',
    name: 'Finnish Baroque Orchestra (FiBO)',
    role: 'együttes',
    activeTradition: 'Észak-európai historikus régizenei előadási gyakorlat (korabeli hangszerek)',
    artisticProfile:
      '1989-ben alapított helsinki korabeli hangszeres barokk zenekar, amely natúrkürtökkel, barokk trombitákkal és bélhúros vonósokkal friss, táncos lendületben kelti életre Händel Vízizenéjét.',
    laymanProfile:
      'Lendületes finn régizenei zenekar, amely háromszáz éves típusú barokk kürtökön, trombitákon és vonósokon adja vissza Händel temzei vízi ünnepségének friss, élő csillogását.',
    ...PERFORMER_BIOGRAPHIES['finnish-baroque-orchestra']!,
  },
  {
    id: 'sebastian-weigle',
    name: 'Sebastian Weigle',
    role: 'karmester',
    activeTradition: 'Német késő romantikus operai és szimfonikus hagyomány (Frankfurt / Bayreuth)',
    artisticProfile:
      'Egykori berlini első kürtös és a Frankfurti Operaház volt főzeneigazgatója, aki parádés rézfúvós- és fafúvós-egyensúllyal, szellemes mesélőkedvvel vezényli Richard Strauss Till Eulenspiegeljét.',
    laymanProfile:
      'Német sztárkarmester (eredetileg maga is első kürtös!), aki a frankfurti zenekarral elképesztő humorral és briliáns hangszerszólókkal meséli el Till Eulenspiegel csínyjeit.',
    ...PERFORMER_BIOGRAPHIES['sebastian-weigle']!,
  },
  {
    id: 'bremer-barockorchester',
    name: 'Bremer Barockorchester',
    role: 'együttes',
    activeTradition: 'Német-nemzetközi historikus barokk régizenei műhely (Bréma)',
    artisticProfile:
      '2015-ben alapított brémai korabeli hangszeres együttes, amely gazdag templomi akusztikában, energikus ripieno-kontrasztokkal és beszédes barokk artikulációval játssza Corelli D-dúr concerto grossóját.',
    laymanProfile:
      'Fiatalos, tüzes német barokk együttes, amely egy gyönyörű brémai templomban, korabeli hangszereken ragyogtatja fel Corelli D-dúr concerto grossójának napsütéses energiáját.',
    ...PERFORMER_BIOGRAPHIES['bremer-barockorchester']!,
  },
  {
    id: 'william-christie',
    name: 'William Christie',
    role: 'karmester',
    activeTradition: 'Francia-angol historikus barokk operahagyomány (Les Arts Florissants)',
    artisticProfile:
      'A Les Arts Florissants alapítója, csembalista és karmester, aki a francia és angol barokk opera retorikai beszédszerűségének, köztük Purcell Dido és Aeneasának egyik legnagyobb élő mestere.',
    laymanProfile:
      'A barokk zene élő legendája: a Les Arts Florissants élén csembalóról irányítva úgy kelti életre Purcell zenéjét, mintha minden egyes hang élő színházi suttogás vagy kiáltás volna.',
    ...PERFORMER_BIOGRAPHIES['william-christie']!,
  },
  {
    id: 'kate-lindsey',
    name: 'Kate Lindsey',
    role: 'szoprán',
    activeTradition: 'Nemzetközi barokk és Mozart mezzoszoprán-hagyomány (Metropolitan Opera / Les Arts Florissants)',
    artisticProfile:
      'Sötéten bársonyos, rendkívül kifejező amerikai mezzoszoprán, aki William Christie és a Les Arts Florissants partnereként mély tragikus erővel és finom szövegformálással kelti életre Dido búcsúját.',
    laymanProfile:
      'Világhírű amerikai mezzoszoprán: bársonyos, sötéten izzó hangja és mélyen átélt színpadi játéka felejthetetlenné teszi Dido királynő utolsó imáját.',
    ...PERFORMER_BIOGRAPHIES['kate-lindsey']!,
  },
  {
    id: 'anna-dennis',
    name: 'Anna Dennis',
    role: 'szoprán',
    activeTradition: 'Brit historikus barokk vokális iskola (Voices of Music)',
    artisticProfile:
      'Ezüstösen tiszta, áttetsző intonációjú brit barokk szoprán, aki a San Franciscó-i Voices of Music együttessel kamarazenei intimitással és hiteles 17. századi díszítésművészettel énekli Dido sirámát.',
    laymanProfile:
      'Kristálytiszta hangú brit régizenei szoprán, aki közvetlen, szívhez szóló barokk éneklésével egészen közel hozza Purcell megható búcsúdallamát.',
    ...PERFORMER_BIOGRAPHIES['anna-dennis']!,
  },
  {
    id: 'diego-fasolis',
    name: 'Diego Fasolis',
    role: 'karmester',
    activeTradition: 'Svájci-olasz historikus barokk és bel canto műhely (I Barocchisti, Lugano)',
    artisticProfile:
      'Az I Barocchisti alapító karmestere, aki korhű 19. század eleji hangszereken borotvaéles ritmikával, sziporkázó fafúvós-színekkel és hiteles olasz humorral vezényli Rossini nyitányát.',
    laymanProfile:
      'Sziporkázó energiájú svájci-olasz karmester, aki korabeli hangszereken, csípős humorral és ropogós könnyedséggel kelti életre Rossini A sevillai borbély-nyitányát.',
    ...PERFORMER_BIOGRAPHIES['diego-fasolis']!,
  },
  {
    id: 'alessandro-bonato',
    name: 'Alessandro Bonato',
    role: 'karmester',
    activeTradition: 'Fiatal olasz nagyoperai és szimfonikus hagyomány (Arena di Verona)',
    artisticProfile:
      'Veronai születésű olasz karmester, aki a 100. Veronai Operafesztiválon sodró lendülettel, feszes tempóval és ünnepi olasz nagyzenekari tűzzel vezényelte Rossini nyitányát.',
    laymanProfile:
      'Fiatal, lendületes olasz karmester, aki saját szülővárosa világhírű ókori amfiteátrumában, az Arena di Veronában elsöprő tűzzel vezényli Rossini crescendóit.',
    ...PERFORMER_BIOGRAPHIES['alessandro-bonato']!,
  },
  {
    id: 'elina-garanca',
    name: 'Elīna Garanča',
    role: 'szoprán',
    activeTradition: 'Nemzetközi romantikus és francia mezzoszoprán-hagyomány (Metropolitan Opera / Bécsi Állami Operaház)',
    artisticProfile:
      'Napjaink egyik legnagyobb mezzoszopránja, akinek 2010-es Metropolitan Opera-beli Carmenje bársonyos hangszínével, elegáns rubatójával és hűvösen mágneses kisugárzásával a szerep 21. századi etalonja.',
    laymanProfile:
      'Világsztár lett mezzoszoprán, akinek New York-i Metropolitan Opera-beli Carmenjét milliók tartják a szerep tökéletes megtestesítőjének: bársonyos hang, csábító nyugalom és lehengerlő erő!',
    ...PERFORMER_BIOGRAPHIES['elina-garanca']!,
  },
  {
    id: 'danielle-de-niese',
    name: 'Danielle de Niese',
    role: 'szoprán',
    activeTradition: 'Brit-ausztrál lírai operaszínpadi és koncert-hagyomány (Glyndebourne / Royal Albert Hall)',
    artisticProfile:
      'Ragyogó színpadi kisugárzású ausztrál-brit szoprán, aki a londoni Royal Albert Hall színpadán közvetlen színházi humorral, szikrázó hangszínekkel és felszabadult táncos lendülettel adja elő Bizet Habaneráját.',
    laymanProfile:
      'Lebilincselő, mosolygós ausztrál-brit operasztár, aki a londoni Royal Albert Hall hatalmas termét pillanatok alatt meghódítja sziporkázó, játékos Carmen Habanerájával.',
    ...PERFORMER_BIOGRAPHIES['danielle-de-niese']!,
  },
  {
    id: 'myung-whun-chung',
    name: 'Myung-Whun Chung',
    role: 'karmester',
    activeTradition: 'Nemzetközi olasz-francia operai és szimfonikus hagyomány (Teatro La Fenice / Opéra Bastille / Teatro alla Scala)',
    artisticProfile:
      'Világhírű dél-koreai karmester és zongoraművész, a velencei Teatro La Fenice és a milánói Scala ünnepelt Verdi-tolmácsolója, aki meleg vokális lélegzéssel, tágas rubatóval és nemes pianissimókkal formálja a Nabucco rabszolgakórusát.',
    laymanProfile:
      'Világsztár dél-koreai karmester, a velencei és milánói operaházak állandó kedvence: selymes, meghitten lélegző kórushangzással varázsolja el a közönséget Verdi „Va, pensiero” kórusában.',
    ...PERFORMER_BIOGRAPHIES['myung-whun-chung']!,
  },
  {
    id: 'james-conlon',
    name: 'James Conlon',
    role: 'karmester',
    activeTradition: 'Amerikai-európai operaházi és szimfonikus hagyomány (LA Opera / RAI Torino / Teatro La Fenice)',
    artisticProfile:
      'Több évtizede a nemzetközi operaszínpadok (Metropolitan Opera, Párizsi Opera, Los Angeles Opera, RAI Torino) meghatározó amerikai karmestere, aki pontos szövegartikulációval és markáns drámai kontrasztokkal vezényli Verdi Nabuccóját Velencében.',
    laymanProfile:
      'Tapasztalt, nagy formátumú amerikai operakarmester, aki a velencei Teatro La Fenice énekkarát feszes, drámai hangsúlyokkal és szívhez szóló elcsendesedésekkel irányítja Verdi rabszolgakórusában.',
    ...PERFORMER_BIOGRAPHIES['james-conlon']!,
  },
  {
    id: 'david-afkham',
    name: 'David Afkham',
    role: 'karmester',
    activeTradition: 'Kortárs német-európai szimfonikus hagyomány (Orquesta Nacional de España / hr-Sinfonieorchester)',
    artisticProfile:
      'A Spanyol Nemzeti Zenekar (OCNE) főzeneigazgatója és a vezető európai rádiózenekarok keresett német dirigense, aki Frankfurtban tágas tragikus léptékkel és súlyosan nyomasztó finálékódával világítja meg Sosztakovics V. szimfóniájának kétértelműségét.',
    laymanProfile:
      'Kiváló német sztárkarmester, aki a frankfurti zenekarral rendkívül mély, megrendítő csendekkel és félelmetesen súlyos záróindulóval bontja ki Sosztakovics V. szimfóniájának drámáját.',
    ...PERFORMER_BIOGRAPHIES['david-afkham']!,
  },
  {
    id: 'emanuel-ax',
    name: 'Emanuel Ax',
    role: 'zongoraművész',
    activeTradition: 'Amerikai-közép-európai klasszikus és romantikus zongorahagyomány (Juilliard / New York)',
    artisticProfile:
      'Meleg, bársonyos hangszínéről és nemes arányérzékéről ismert amerikai zongoraművész, aki Mozart d-moll zongoraversenyében a drámai feszültséget áttetsző, éneklő klasszikus lírával egyensúlyozza ki.',
    laymanProfile:
      'Világhírű, hét Grammy-díjas amerikai zongoraművész: keze alatt Mozart sötét d-moll zongoraversenye egyszerre viharos, emberi és szívhez szólóan meleg.',
    ...PERFORMER_BIOGRAPHIES['emanuel-ax']!,
  },
  {
    id: 'stefan-vladar',
    name: 'Stefan Vladar',
    role: 'zongoraművész',
    activeTradition: 'Bécsi klasszikus zongora- és kamarazenekari hagyomány',
    artisticProfile:
      'Bécsi zongoraművész és karmester, aki borotvaéles artikulációval, feszes ritmikával és viharos Sturm und Drang lendülettel szólaltatja meg Mozart d-moll zongoraversenyét Berlinben.',
    laymanProfile:
      'Lendületes bécsi zongoraművész, aki villámgyors, szikrázó energiával és tűpontos klasszikus stílusérzékkel kelti életre Mozart drámai zongoraversenyét.',
    ...PERFORMER_BIOGRAPHIES['stefan-vladar']!,
  },
  {
    id: 'hartmut-haenchen',
    name: 'Hartmut Haenchen',
    role: 'karmester',
    activeTradition: 'Német forráskritikai és berlini kamarazenekari hagyomány (Kammerorchester C. P. E. Bach)',
    artisticProfile:
      'A berlini Kammerorchester C. P. E. Bach sokéves művészeti vezetője, aki a 18. századi forrásismeretet feszes, drámai zenekari párbeszéddel ötvözi Mozart versenyműveiben.',
    laymanProfile:
      'Nagy tudású német karmester, aki a berlini kamarazenekarral karcsú, ropogós és izgalmasan feszült klasszikus Mozart-hangzást varázsol a terembe.',
    ...PERFORMER_BIOGRAPHIES['hartmut-haenchen']!,
  },
  {
    id: 'david-garrett',
    name: 'David Garrett',
    role: 'hegedűművész',
    activeTradition: 'Modern pódium-virtuóz és klasszikus hegedűiskola (Juilliard / Itzhak Perlman)',
    artisticProfile:
      'A Juilliard Schoolban képzett német-amerikai hegedűművész, aki Paganini színpadi showman-örökségét és technikai tűzijátékát nagyközönség előtti élő koncerteken is közvetlen karizmával kelti életre.',
    laymanProfile:
      'Karizmatikus világsztár hegedűművész, aki a mozivásznon is eljátszotta Paganinit, milánói élő koncertjén pedig igazi rocksztár-energiával mutatja be a 24. caprice varázstrükkjeit!',
    ...PERFORMER_BIOGRAPHIES['david-garrett']!,
  },
  {
    id: 'anastasia-kobekina',
    name: 'Anastasia Kobekina',
    role: 'csellóművész',
    activeTradition: 'Kortárs európai szólista- és kamarazenei csellóiskola (Kronberg Academy)',
    artisticProfile:
      'Kivételes hangszíngazdagságú és érzékeny kamarazenei figyelmű fiatal csellóművész, aki a bonni Beethovenfesten áttetsző, izzó vallomássá formálja Dvořák h-moll csellóversenyét.',
    laymanProfile:
      'Fiatal csellócsillag, akinek hangszerén szinte emberi hangként énekel, sóhajt és búcsúzik Dvořák gyönyörű h-moll csellóversenye.',
    ...PERFORMER_BIOGRAPHIES['anastasia-kobekina']!,
  },
  {
    id: 'paavo-jarvi',
    name: 'Paavo Järvi',
    role: 'karmester',
    activeTradition: 'Észt-európai szimfonikus és kamarazenekari hagyomány (Tonhalle-Orchester Zürich)',
    artisticProfile:
      'A Tonhalle-Orchester Zürich főzeneigazgatója, aki kristálytiszta belső szólamvezetéssel, finom fafúvós-színekkel és természetes zenei lélegzettel vezényli Dvořák csellóversenyét.',
    laymanProfile:
      'Világsztár észt karmester, aki a zürichi zenekarral olyan tisztán és érzékenyen kíséri a szólócsellót, hogy a halk fafúvóspárbeszédek minden apró rezdülését hallod.',
    ...PERFORMER_BIOGRAPHIES['paavo-jarvi']!,
  },
  {
    id: 'marie-elisabeth-hecker',
    name: 'Marie-Elisabeth Hecker',
    role: 'csellóművész',
    activeTradition: 'Német-európai klasszikus és romantikus csellóhagyomány (Heinrich Schiff iskola)',
    artisticProfile:
      'A párizsi Rostropovich-verseny győztese, aki mély, sötéten zengő csellóhangjával és méltóságteljes, tágas íveivel bontja ki Dvořák op. 104-es versenyművének elégikus drámáját.',
    laymanProfile:
      'Kivételes német csellóművész: meleg, mélyen búgó hangszíne és nyugodt, szívből jövő játéka felejthetetlenné teszi Dvořák csellóversenyét a monacói éjszakában.',
    ...PERFORMER_BIOGRAPHIES['marie-elisabeth-hecker']!,
  },
  {
    id: 'yakov-kreizberg',
    name: 'Yakov Kreizberg',
    role: 'karmester',
    activeTradition: 'Leningrádi és nemzetközi szimfonikus karmesteriskola (Ilja Muszin / Leonard Bernstein)',
    artisticProfile:
      'Kivételes arányérzékű, korán elhunyt orosz-amerikai karmester, aki az Orchestre Philharmonique de Monte-Carlo élén mély romantikus pátosszal és éneklő zenekari textúrával formálta Dvořák h-moll csellóversenyét.',
    laymanProfile:
      'Nagy tiszteletnek örvendő, korán elhunyt karmester, aki Monacóban tágas, meleg és nemes szimfonikus kísérettel emeli magasba Marie-Elisabeth Hecker csellóhangját.',
    ...PERFORMER_BIOGRAPHIES['yakov-kreizberg']!,
  },
  {
    id: 'anna-fedorova',
    name: 'Anna Fedorova',
    role: 'zongoraművész',
    activeTradition: 'Kijevi és európai nagyromantikus zongoraiskola',
    artisticProfile:
      'Szenvedélyes, selymes billentésű ukrán zongoraművész, akinek 2013-as amszterdami Concertgebouw-beli Rahmanyinov 2. zongoraverseny-előadása világszerte milliókat hódított meg.',
    laymanProfile:
      'Világhírű ukrán zongoraművész, akinek amszterdami Rahmanyinov-koncertjét több tízmillióan hallgatták meg: bársonyos hangszínnel és elsöprő szívvel kelti életre a c-moll versenyművet!',
    ...PERFORMER_BIOGRAPHIES['anna-fedorova']!,
  },
  {
    id: 'martin-panteleev',
    name: 'Martin Panteleev',
    role: 'karmester',
    activeTradition: 'Bolgár-német szimfonikus karmesteri hagyomány',
    artisticProfile:
      'Bolgár karmester, hegedűművész és zeneszerző, aki a Nordwestdeutsche Philharmonie élén tágas, éneklő zenekari lélegzettel támogatta Anna Fedorova legendás 2013-as Concertgebouw-koncertjét.',
    laymanProfile:
      'Érzékeny, nagyívű bolgár karmester, aki Amszterdamban telt, meleg romantikus zenekari hullámokkal kíséri Anna Fedorova Rahmanyinov-játékát.',
    ...PERFORMER_BIOGRAPHIES['martin-panteleev']!,
  },
  {
    id: 'hayato-sumino',
    name: 'Hayato Sumino',
    role: 'zongoraművész',
    activeTradition: '21. századi japán-nemzetközi klasszikus és modern virtuóz zongoraiskola',
    artisticProfile:
      'Rendkívüli polifonikus tisztaságú és ritmikai precizitású japán zongoraművész (Cateen), aki a 2026-os Rheingau Fesztiválon friss, szikrázóan áttetsző belső szólamokkal ragyogtatja fel Rahmanyinov op. 18-át.',
    laymanProfile:
      'A 21. század egyik legizgalmasabb fiatal zongorafenoménja: mérnöki pontossággal és sziporkázó kreativitással játssza Rahmanyinov 2. zongoraversenyét a frankfurti zenekarral!',
    ...PERFORMER_BIOGRAPHIES['hayato-sumino']!,
  },
  {
    id: 'esa-pekka-salonen',
    name: 'Esa-Pekka Salonen',
    role: 'karmester',
    activeTradition: 'Finn modernista karmesteri és zeneszerzői iskola',
    artisticProfile:
      'Analitikus tisztaságú, szikrázó ritmikai élességű finn karmester és zeneszerző, aki az NDR Elbphilharmonie Orchester élén kristálytiszta 20. századi fénytörésben mutatja meg Berlioz Fantasztikus szimfóniáját.',
    laymanProfile:
      'Világhírű finn karmester és zeneszerző: az ő keze alatt a hamburgi Elbphilharmoniéban Berlioz minden egyes hangszerelési trükkje borotvaélesen csillog!',
    ...PERFORMER_BIOGRAPHIES['esa-pekka-salonen']!,
  },
  {
    id: 'roland-boer',
    name: 'Roland Böer',
    role: 'karmester',
    activeTradition: 'Német-olasz operai és szimfonikus karmesteri tradíció',
    artisticProfile:
      'A Staatsphilharmonie Nürnberg főzeneigazgatója és vezető európai operaházak (Frankfurt, Milánó) karmestere, aki Smetana Moldváját színgazdag, nagy lélegzetű lírai ívekkel formálja meg.',
    laymanProfile:
      'Nürnberg főzeneigazgatója, aki meleg, ráérős színházi érzékkel és gyönyörű zenekari színekkel vezeti végig Smetana Moldváját a nyári szabadtéri gálán.',
    ...PERFORMER_BIOGRAPHIES['roland-boer']!,
  },
  {
    id: 'andrew-manze',
    name: 'Andrew Manze',
    role: 'karmester',
    activeTradition: 'Brit historikus és modern szimfonikus karmesteri iskola',
    artisticProfile:
      'Barokk hegedűművészi gyökereit a brit szimfonikus tradícióval egyesítő karmester, aki a hannoveri NDR Radiophilharmonie élén friss, feszes és áttetsző olvasatot ad Gustav Holst A bolygók című szvitjének.',
    laymanProfile:
      'Sokoldalú brit karmester: nála Holst A bolygók tételei friss lendülettel, ropogós ritmusokkal és igazi angol nemességgel szólalnak meg.',
    ...PERFORMER_BIOGRAPHIES['andrew-manze']!,
  },
  {
    id: 'salvatore-di-vittorio',
    name: 'Salvatore Di Vittorio',
    role: 'karmester',
    activeTradition: 'Olasz-amerikai szimfonikus és operaházi tradíció',
    artisticProfile:
      'Palermói születésű olasz karmester és zeneszerző (a Chamber Orchestra of New York vezetője), aki a Teatro Massimo Zenekara élén olasz operai kantilénával és ragyogó rézfúvósokkal vezényli John Williams Star Wars-szvitjét.',
    laymanProfile:
      'Szenvedélyes olasz karmester, aki a palermói Teatro Massimo gyönyörű operaházában ünnepi tűzzel és pontos tételfejezetekkel kelti életre a Star Wars-szvitet.',
    ...PERFORMER_BIOGRAPHIES['salvatore-di-vittorio']!,
  },
  {
    id: 'hugh-wolff',
    name: 'Hugh Wolff',
    role: 'karmester',
    activeTradition: 'Amerikai és frankfurti rádiózenekari szimfonikus iskola',
    artisticProfile:
      'A frankfurti hr-Sinfonieorchester korábbi vezető karmestere, aki 2023-ban az Alte Oper színpadán monumentális dinamikai arányokkal és elsöprő hangszínerővel vezényelte Gustav Holst A bolygók című ciklusát.',
    laymanProfile:
      'Tapasztalt amerikai karmester, aki a frankfurti zenekarral hatalmas, mozivászon-léptékű erővel és varázslatos csendekkel tárja eléd Holst hét bolygóját.',
    ...PERFORMER_BIOGRAPHIES['hugh-wolff']!,
  },
  {
    id: 'bastien-stil',
    name: 'Bastien Stil',
    role: 'karmester',
    activeTradition: 'Francia rádiózenekari és szimfonikus fúvós-zenekari iskola',
    artisticProfile:
      'A párizsi Orchestre de la Garde républicaine vezető karmestere, aki a Radio France Filharmonikus Zenekara élén színgazdag francia szimfonikus ragyogással tolmácsolja John Williams filmzenei szvitjét.',
    laymanProfile:
      'Párizsi karmester, aki a Radio France Filharmonikus Zenekarával ragyogó francia nagyzenekari eleganciával kelti életre a Star Wars legismertebb témáit.',
    ...PERFORMER_BIOGRAPHIES['bastien-stil']!,
  },
  {
    id: 'matthias-goerne',
    name: 'Matthias Goerne',
    role: 'tenor',
    activeTradition: 'Német romantikus bariton Lieder-hagyomány (Dietrich Fischer-Dieskau / Elisabeth Schwarzkopf iskola)',
    artisticProfile:
      'Korunk egyik legmeghatározóbb német bariton dalénekese, aki a harmonia mundi tizenkét lemezes Schubert-összkiadásában sötét tónusú, szuggesztív drámai erővel kelti életre A rémkirály négy szereplőjét.',
    laymanProfile:
      'Világhírű német bariton dalénekes, Fischer-Dieskau egykori tanítványa: mély, sötéten zengő hangjával lélegzetelállító sebességgel és feszültséggel meséli el A rémkirályt.',
    ...PERFORMER_BIOGRAPHIES['matthias-goerne']!,
  },
  {
    id: 'andreas-haefliger',
    name: 'Andreas Haefliger',
    role: 'zongoraművész',
    activeTradition: 'Svájci-német klasszikus-romantikus zongora- és Lieder-hagyomány (Juilliard)',
    artisticProfile:
      'Kivételes ritmikai fegyelmű svájci zongoraművész, aki Matthias Goerne állandó Schubert-partnereként szikár, megállíthatatlan oktávtriolákkal hajtja előre A rémkirály éjszakai vágtáját.',
    laymanProfile:
      'Ragyogó svájci zongoraművész, aki Matthias Goerne mellett elképesztő energiával és acélos pontossággal szólaltatja meg A rémkirály vágtató zongorakíséretét.',
    ...PERFORMER_BIOGRAPHIES['andreas-haefliger']!,
  },
  {
    id: 'konstantin-krimmel',
    name: 'Konstantin Krimmel',
    role: 'tenor',
    activeTradition: 'Kortárs német lírai-drámai bariton Lieder- és operahagyomány (Bajor Állami Operaház)',
    artisticProfile:
      'A fiatal európai dalénekes-nemzedék kiemelkedő német-román baritonja, aki az Alpha Classics Mythos albumán rendkívüli színházi hangszínváltásokkal választja el A rémkirály négy figuráját.',
    laymanProfile:
      'Fiatal, karizmatikus német-román bariton: úgy játszik el négy különböző szereplőt egyetlen hangon A rémkirályban, mintha filmszínházban ülnél!',
    ...PERFORMER_BIOGRAPHIES['konstantin-krimmel']!,
  },
  {
    id: 'ammiel-bushakevitz',
    name: 'Ammiel Bushakevitz',
    role: 'zongoraművész',
    activeTradition: 'Nemzetközi Lieder-zongoraművészet (Lipcse / Párizs / Dietrich Fischer-Dieskau műhelye)',
    artisticProfile:
      'Dietrich Fischer-Dieskau egyik utolsó magántanítványa és korunk vezető dalzongoristája, aki Konstantin Krimmel partnereként finoman árnyalt fény-árnyék pedáljátékkal festi alá Schubert balladáját.',
    laymanProfile:
      'Rendkívül érzékeny dalzongorista, Fischer-Dieskau egykori növendéke: Konstantin Krimmel oldalán minden apró zongoraszínnel felerősíti a történet drámáját.',
    ...PERFORMER_BIOGRAPHIES['ammiel-bushakevitz']!,
  },
  {
    id: 'thomas-quasthoff',
    name: 'Thomas Quasthoff',
    role: 'tenor',
    activeTradition: 'Német romantikus basszbariton Lieder- és oratóriumhagyomány',
    artisticProfile:
      'Háromszoros Grammy-díjas német basszbariton, akinek Daniel Barenboimmal közös 2005-ös élő Winterreise-koncertje mély emberi súlyával, keserű iróniájával és feszült csendjeivel vált korszakos referenciává.',
    laymanProfile:
      'Legendás német basszbariton: bársonyos, mélyen megindító hangja és lélegzetelállító élő koncerttermi őszintesége örökre emlékezetessé teszi a Téli utazást.',
    ...PERFORMER_BIOGRAPHIES['thomas-quasthoff']!,
  },
  {
    id: 'dietrich-fischer-dieskau',
    name: 'Dietrich Fischer-Dieskau',
    role: 'tenor',
    activeTradition: '20. századi német bariton Lieder-előadóművészet (Berlin)',
    artisticProfile:
      'A 20. századi műdal-előadás meghatározó német bariton óriása, aki Gerald Moore kíséretével 1955-ben lézerpontos szövegdeklamációval és fiatalos drámai tűzzel rögzítette a Téli utazás klasszikus stúdióetalonját.',
    laymanProfile:
      'A 20. század leghíresebb dalénekese: 1955-ös Téli utazás lemezén minden egyes szó és hangsúly olyan tisztán, izzón szólal meg, hogy azóta is ehhez mérik a világ összes előadását.',
    ...PERFORMER_BIOGRAPHIES['dietrich-fischer-dieskau']!,
  },
  {
    id: 'gerald-moore',
    name: 'Gerald Moore',
    role: 'zongoraművész',
    activeTradition: 'Brit-európai Lieder-kamarazongorázás (EMI / HMV)',
    artisticProfile:
      'Az angol dalzongorázás legendás mestere, aki a kíséretet egyenrangú kamarazenei művészetté emelte, és Dietrich Fischer-Dieskau partnereként az 1955-ös Winterreise kristálytiszta zongorai tartópillére volt.',
    laymanProfile:
      'A dalkíséret legendás angol nagymestere, aki bebizonyította, hogy Schubert dalaiban a zongorista pontosan olyan fontos főszereplő, mint az énekes.',
    ...PERFORMER_BIOGRAPHIES['gerald-moore']!,
  },
  {
    id: 'grzegorz-niemczuk',
    name: 'Grzegorz Niemczuk',
    role: 'zongoraművész',
    activeTradition: 'Lengyel romantikus Chopin-zongoraiskola (Katowice / Varsó)',
    artisticProfile:
      'A 2010-es varsói Országos Chopin Verseny győztese, aki élő varsói hangversenyén költői bel canto rubatóval, finom pedálfénnyel és egységes ciklusívvel adja elő Chopin Három noktürnjét (op. 9).',
    laymanProfile:
      'Lengyel Chopin-specialista zongoraművész, aki élő varsói koncertjén gyönyörű, szabadon lélegző dallamokkal és álmodozó csendekkel varázsol el az op. 9 noktürnökben.',
    ...PERFORMER_BIOGRAPHIES['grzegorz-niemczuk']!,
  },
  {
    id: 'gurevich-higuchi-prati',
    name: 'Olga Gurevich, Aya Higuchi, Patrizia Prati',
    role: 'együttes',
    activeTradition: 'Nemzetközi romantikus szólózongora-előadói összeállítás',
    artisticProfile:
      'Három koncertzongorista - Olga Gurevich (op. 9 Nr. 1), Aya Higuchi (op. 9 Nr. 2) és Patrizia Prati (op. 9 Nr. 3) - teljes op. 9 noktürn-válogatása, amely tételről tételre más-más billentési árnyalatot mutat meg.',
    laymanProfile:
      'Három tehetséges zongoraművésznő, akik egymásnak adják át a stafétát Chopin három op. 9-es noktürnjében: izgalmas fülpróba, hogyan változik meg a zongora hangja három különböző kéz alatt!',
    ...PERFORMER_BIOGRAPHIES['gurevich-higuchi-prati']!,
  },
  {
    id: 'thurzo-zoltan',
    name: 'Thurzó Zoltán',
    role: 'zongoraművész',
    activeTradition: 'Magyar-nagyváradi klasszikus zongoraiskola',
    artisticProfile:
      'Nagyváradi születésű magyar zongoraművész, aki Erik Satie teljes Három Gymnopédie-ciklusát tiszta, éneklő billentéssel és szinkronizált kottaképpel teszi átélhetővé.',
    laymanProfile:
      'Magyar zongoraművész Nagyváradról, aki áttetsző, nyugodt játékkal és a képernyőn követhető kottával mutatja meg Erik Satie Három Gymnopédie-jét.',
    ...PERFORMER_BIOGRAPHIES['thurzo-zoltan']!,
  },
  {
    id: 'reinbert-de-leeuw',
    name: 'Reinbert de Leeuw',
    role: 'zongoraművész',
    activeTradition: 'Holland 20. századi modernista és Satie-zongoraiskola (Amszterdam)',
    artisticProfile:
      'A holland újzenei élet ikonikus zongoraművésze és karmestere, akinek radikálisan lelassított, hipnotikus 1982-es élő Gymnopédies-előadása világszerte mérföldkőnek számít a Satie-előadástörténetben.',
    laymanProfile:
      'Legendás holland zongoraművész: az ő 1982-es élő felvételén Satie zenéje egészen a meditáció határáig lelassul, és minden egyes akkord hosszan úszik a csendben.',
    ...PERFORMER_BIOGRAPHIES['reinbert-de-leeuw']!,
  },
  {
    id: 'bruno-canino',
    name: 'Bruno Canino',
    role: 'zongoraművész',
    activeTradition: 'Olasz klasszikus és 20. századi zongora- és kamarazenei iskola (Milánó)',
    artisticProfile:
      'A milánói Konzervatórium egykori professzora és a 20. századi olasz kamarazene nagymestere, aki Debussy Suite bergamasque-ját kristálytiszta, clavecin-ihletésű artikulációval és követhető kottaszinkronnal szólaltatja meg.',
    laymanProfile:
      'Világhírű olasz zongoraművész és kamarazenész: fürge, kristálytiszta játékát a képernyőn futó kottával együtt követheted Debussy Suite bergamasque-jában!',
    ...PERFORMER_BIOGRAPHIES['bruno-canino']!,
  },
];

export const SALON_WORKS: readonly MusicalWork[] = [
  BACH_BWV582,
  BEETHOVEN_SYM7,
  LISZT_SONATA_BMINOR,
  BRAHMS_SYM4,
  MAHLER_SYM5,
  BARTOK_SZ106,
  PUCCINI_TOSCA,
  DUBROVAY_FELLINI,
  VIVALDI_FOUR_SEASONS,
  HAYDN_SYM94,
  BACH_BWV248,
  CORELLI_OP6_8,
  STRAVINSKY_SACRE,
  MUSSORGSKY_PICTURES,
  BACH_BWV988,
  VAUGHAN_WILLIAMS_LARK,
  MOZART_AVE_VERUM,
  RICHTER_RECOMPOSED,
  LEONTOVYCH_CAROL,
  KODALY_GALANTA,
  KODALY_HARY_JANOS,
  TCHAIKOVSKY_NUTCRACKER,
  HANDEL_MESSIAH,
  GRUBER_SILENT_NIGHT,
  HANDEL_MESSIAH_PART1,
  TELEMANN_TRUMPET_D,
  TELEMANN_HIRTEN,
  BACH_BWV243,
  BACH_BWV140,
  ADAM_O_HOLY_NIGHT,
  RAVEL_BOLERO,
  PROKOFIEV_ROMEO_JULIET,
  WAGNER_TRISTAN,
  STRAUSS_ZARATHUSTRA,
  ZIMMER_INTERSTELLAR,
  RACHMANINOFF_OP3_2,
  HURRIAN_HYMN_H6,
  GRECO_ROMAN_SEIKILOS_MESOMEDES,
  HILDEGARD_O_IGNIS,
  PEROTIN_VIDERUNT_OMNES,
  ALFONSO_CANTIGAS,
  MACHAUT_MESSE_NOSTRE_DAME,
  CARMINA_BURANA_MEDIEVAL,
  DANSE_MACABRE_MEDIEVAL,
  JOSQUIN_AVE_MARIA,
  PALESTRINA_MISSA_PAPAE_MARCELLI,
  BAKFARK_FANTASIA,
  MONTEVERDI_ORFEO,
  LISZT_TOTENTANZ,
  ORFF_CARMINA_BURANA,
  VERDI_AIDA,
  BRAHMS_HUNGARIAN_DANCES,
  BEETHOVEN_SYM5,
  BEETHOVEN_EGMONT,
  MOZART_EINE_KLEINE,
  MOZART_ZAUBERFLOTE_OVERTURE,
  MOZART_ZAUBERFLOTE_QUEEN,
  HANDEL_WATER_MUSIC,
  STRAUSS_TILL_EULENSPIEGEL,
  CORELLI_OP6_4,
  PURCELL_DIDO_LAMENT,
  ROSSINI_BARBER_OVERTURE,
  BIZET_CARMEN_OVERTURE_HABANERA,
  BEETHOVEN_SYM9,
  VERDI_NABUCCO_VA_PENSIERO,
  SHOSTAKOVICH_SYM5,
  MOZART_PIANO_CONCERTO_20,
  PAGANINI_CAPRICE_24,
  DVORAK_CELLO_CONCERTO,
  RACHMANINOFF_PIANO_CONCERTO_2,
  BERLIOZ_SYMPHONIE_FANTASTIQUE,
  SMETANA_MOLDAU,
  HOLST_PLANETS,
  WILLIAMS_STAR_WARS_SUITE,
  SCHUBERT_ERLKONIG,
  SCHUBERT_WINTERREISE,
  CHOPIN_NOCTURNES_OP9,
  DVORAK_SYM9,
  SATIE_GYMNOPEDIES,
  DEBUSSY_SUITE_BERGAMASQUE,
  DEBUSSY_LA_MER,
];

export function getWorkById(workId: string): MusicalWork | undefined {
  return SALON_WORKS.find((work) => work.id === workId);
}

export function getComposerById(composerId: string): ComposerProfile | undefined {
  return COMPOSERS.find((composer) => composer.id === composerId);
}

export function workMatchesComposer(
  work: MusicalWork,
  composerId: string,
): boolean {
  return (
    work.composerId === composerId ||
    Boolean(work.coComposerIds?.includes(composerId))
  );
}

export function getWorksForComposer(composerId: string): readonly MusicalWork[] {
  return SALON_WORKS.filter((work) => workMatchesComposer(work, composerId));
}

export function getWorkComposerIds(work: MusicalWork): readonly string[] {
  return work.coComposerIds && work.coComposerIds.length > 0
    ? [work.composerId, ...work.coComposerIds]
    : [work.composerId];
}

export function formatWorkComposers(
  work: MusicalWork,
  mode: 'full' | 'short' = 'full',
): string {
  return getWorkComposerIds(work)
    .map((id) => {
      const profile = getComposerById(id);
      if (!profile) {
        return id;
      }
      return mode === 'short' ? profile.shortName : profile.fullName;
    })
    .join(' - ');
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
