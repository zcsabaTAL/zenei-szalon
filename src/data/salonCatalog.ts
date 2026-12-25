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
import { BACH_BWV140 } from './works/bach-bwv140';
import { BACH_BWV243 } from './works/bach-bwv243';
import { BACH_BWV248 } from './works/bach-bwv248';
import { BACH_BWV582 } from './works/bach-bwv582';
import { BACH_BWV988 } from './works/bach-bwv988';
import { BARTOK_SZ106 } from './works/bartok-sz106';
import { BEETHOVEN_SYM7 } from './works/beethoven-sym7';
import { BRAHMS_SYM4 } from './works/brahms-sym4';
import { CORELLI_OP6_8 } from './works/corelli-op6-8';
import { DUBROVAY_FELLINI } from './works/dubrovay-fellini';
import { GRUBER_SILENT_NIGHT } from './works/gruber-silent-night';
import { HANDEL_MESSIAH } from './works/handel-messiah';
import { HANDEL_MESSIAH_PART1 } from './works/handel-messiah-part1';
import { HAYDN_SYM94 } from './works/haydn-sym94';
import { KODALY_GALANTA } from './works/kodaly-galanta';
import { KODALY_HARY_JANOS } from './works/kodaly-hary-janos';
import { LEONTOVYCH_CAROL } from './works/leontovych-carol';
import { LISZT_SONATA_BMINOR } from './works/liszt-sonata-bminor';
import { MAHLER_SYM5 } from './works/mahler-sym5';
import { MOZART_AVE_VERUM } from './works/mozart-ave-verum';
import { MUSSORGSKY_PICTURES } from './works/mussorgsky-pictures';
import { PROKOFIEV_ROMEO_JULIET } from './works/prokofiev-romeo-juliet';
import { PUCCINI_TOSCA } from './works/puccini-tosca';
import { RACHMANINOFF_OP3_2 } from './works/rachmaninoff-op3-2';
import { RAVEL_BOLERO } from './works/ravel-bolero';
import { RICHTER_RECOMPOSED } from './works/richter-recomposed';
import { STRAUSS_ZARATHUSTRA } from './works/strauss-zarathustra';
import { STRAVINSKY_SACRE } from './works/stravinsky-sacre';
import { TCHAIKOVSKY_NUTCRACKER } from './works/tchaikovsky-nutcracker';
import { TELEMANN_HIRTEN } from './works/telemann-hirten';
import { TELEMANN_TRUMPET_D } from './works/telemann-trumpet-d';
import { VAUGHAN_WILLIAMS_LARK } from './works/vaughan-williams-lark';
import { VIVALDI_FOUR_SEASONS } from './works/vivaldi-four-seasons';
import { WAGNER_TRISTAN } from './works/wagner-tristan';
import { ZIMMER_INTERSTELLAR } from './works/zimmer-interstellar';
import {
  COMPOSER_BIOGRAPHIES,
  PERFORMER_BIOGRAPHIES,
} from './composerBiographies';

export const ERA_LABELS: Readonly<Record<EraId, string>> = {
  barokk: 'Barokk',
  klasszika: 'Bécsi klasszika',
  romantika: 'Romantika',
  'huszadik-szazad': '20-21. század',
};

export const GENRE_LABELS: Readonly<Record<GenreId, string>> = {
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
    id: 'danish-national-symphony',
    name: 'Danish National Symphony Orchestra',
    role: 'együttes',
    activeTradition: 'Koppenhágai DR Koncerthuset szimfonikus és filmzenei koncertműhely',
    artisticProfile:
      'Az 1925-ben alapított Dán Nemzeti Szimfonikus Zenekar, amely a DR Koncerthuset legendás akusztikájában és koncertorgonájával (Per Salo) világszínvonalú szimfonikus filmzenei előadásokkal hódította meg a közönséget.',
    laymanProfile:
      'A koppenhágai Dán Nemzeti Szimfonikus Zenekar, amely élő nagyzenekarral és dörgő koncertorgonával teszi felejthetetlen koncertélménnyé Hans Zimmer Interstellar-szvitjét.',
    ...PERFORMER_BIOGRAPHIES['danish-national-symphony']!,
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
