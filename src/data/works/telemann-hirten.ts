import type { MusicalWork } from '../../types/musicology';

export const TELEMANN_HIRTEN: MusicalWork = {
  id: 'telemann-hirten',
  composerId: 'telemann',
  catalogNumber: 'TWV 1:797',
  title:
    'A pásztorok a betlehemi jászolnál (Die Hirten an der Krippe zu Bethlehem), TWV 1:797',
  shortTitle: 'Betlehemi pásztorok',
  era: 'barokk',
  genre: 'oratorium',
  keySignature: 'F-dúr / G-dúr - D-dúr',
  compositionYear: 1759,
  compositionPlaceAndContext:
    'Hamburg, 1759 karácsonya: a hetvennyolc éves Georg Philipp Telemann késői, érzékeny (Empfindsamkeit) stílusú karácsonyi oratórium-kantátája Karl Wilhelm Ramler lírai német költeményére, a hétéves háború kellős közepén megfogalmazott mély békevággyal.',
  instrumentationSummary:
    'Szólisták (szoprán, alt, tenor, basszus), vegyeskar, 2 fuvola, 2 oboa, 2 kürt, 2 barokk trombita (a zárókórusban), üstdob, vonószenekar és basso continuo',
  estimatedDurationMin: 32,
  synopsisMusicological:
    'Az 1759-ben, hetvennyolc éves korában komponált „Die Hirten an der Krippe zu Bethlehem” (TWV 1:797) a késői Telemann egyik legköltőibb, az érzékeny stílus (Empfindsamkeit) és a késő barokk evangélikus oratórium-hagyomány találkozásán álló remekműve (Steven Zohn, 2008). Karl Wilhelm Ramler szövege tudatosan elhagyja a hagyományos Evangélista-narrációt, és közvetlenül a betlehemi pásztorok áhítatos szemlélődésébe, a hétéves háború borzalmai elől a békesség fejedelméhez menekülő korabeli ember szívébe enged bepillantást. A tizenkét tételes szerkezetet négy ősi lutheránus karácsonyi korál („O Jesu parvule”, „Zwingt die Saiten”, „Das hat er alles uns getan”, „Wir Christenleut”) tagolja nyugodt pillérekként, miközben a közöttük álló színes, zenekarilag rendkívül gazdagon kísért accompagnato recitativók (oroszlánképpel, viharral, majd a gyermek felébredésének csodájával), a két nagy pásztori ária és a megrendítő béke-duett („Kehre wieder, holder Friede!”) előkészítik a trombitákkal és üstdobbal berobbanó „Ehre sei Gott in der Höhe” zárókórust (Nikolaus Harnoncourt, 1989).',
  synopsisLayman:
    'Igazi felfedezés a Szalonban! A 78 éves Telemann 1759 karácsonyán, egy pusztító európai háború közepén írta meg ezt a félórás, rendkívül meghitt, mégis ragyogó karácsonyi művet. Nem száraz elbeszélést hallasz, hanem közvetlenül a betlehemi pásztorok mellé léphetsz a jászolhoz: először gyengéden figyelik az alvó kis Jézust, közben régi karácsonyi templomi énekek csendülnek fel, szívbemarkoló duettben hívják vissza a békét a földre, a végén pedig a gyermek kinyitja a szemét, és trombitákkal, üstdobbal robban be az angyalok ujjongó „Dicsőség Istennek” zárókórusa!',
  comparativeListeningGuide:
    'Ludger Rémy 1998-as, a Telemann-Kammerorchester és a Kammerchor Michaelstein közreműködésével készült historikus felvétele (31:33) a mű etalonértékű dokumentuma (Steven Zohn, 2008). Rémy érzékeny figyelemmel emeli ki Telemann kései hangszerelési finomságait: a két pásztori fuvola és kürt meleg színeit, az accompagnato recitativók beszédszerű hangfestését (az oroszlán képétől a felébredő gyermek gyengéd vonóshullámáig), valamint a zárótétel váratlanul felragyogó trombita-üstdob pompáját.',
  comparativeListeningGuideLayman:
    'Ezt a ritkán hallott karácsonyi kincset Ludger Rémy világszínvonalú, korabeli hangszereken megszólaló német együttesének felvételén hallgathatod végig! Figyeld a finom hangulatváltásokat: a csendes koráloktól a fuvolás pásztoráriákon és a megindító béke-duetten át egészen a ragyogó, trombitás fináléig minden egyes tétel saját, élő zenei festmény.',
  formalSections: [
    {
      id: 'telemann-hirten-1',
      order: 1,
      title: 'I. Korál: O Jesu parvule',
      structuralFunction:
        'Nyitó négyszólamú karácsonyi korál (In dulci jubilo dallamára) pásztori hangulat-megalapozással',
      keySignature: 'F-dúr',
      measureRange: 'TWV 1:797, Nr. 1',
      musicologicalAnalysis:
        'A mű nem harsány fanfárral, hanem a középkori „In dulci jubilo” karácsonyi ének bensőséges, ringatózó harmóniáival indul („O Jesu parvule”). A tiszta négyszólamú kórusszövet azonnal kijelöli a mű alapkarakterét: az 1750-es évek érzékeny (Empfindsamkeit), közvetlen, szívhez szóló áhítatát (Steven Zohn, 2008).',
      laymanGuide:
        'Milyen szelíd, szívmelengető kezdés! A kórus egy ősi, ringatózó karácsonyi dallammal („Ó, kisded Jézus”) csendesíti el a teret, mintha lábujjhegyen lépnénk be a betlehemi istállóba.',
      listeningFocus: [
        'Az „In dulci jubilo” ősi karácsonyi dallamának ringatózó, nyugodt kórus-harmóniái',
        'A tiszta, áttetsző, hangszeresen finoman megtámogatott kórushangzás',
      ],
      relatedConceptIds: [
        'node-oratorio-parody-chorale',
        'node-concerto-grosso-pastorale',
      ],
    },
    {
      id: 'telemann-hirten-2',
      order: 2,
      title: 'II. Pásztorének és accompagnato: Hier schläft es, o wie süß!',
      structuralFunction:
        'Lírai pásztor-bevezető és zenekarilag kísért recitativo az alvó gyermek szemléléséről',
      keySignature: 'F-dúr / d-moll',
      measureRange: 'TWV 1:797, Nr. 2',
      musicologicalAnalysis:
        'Az accompagnato recitativo és arioso határán lebegő tétel Ramler érzékeny pásztorköltészetét finom, lélegző vonós- és fafúvós-gesztusokkal öltözteti fel. A „Hier schläft es, o wie süß!” (Itt alszik, ó, mily édesen!) szavainál a hangszín puha bölcsődallá lágyul.',
      laymanGuide:
        'A pásztorok egészen közel hajolnak a jászolhoz, és suttogó csodálattal nézik az alvó kisgyermeket: figyeld, milyen gyengéden simogatják a vonósok és a fafúvósok az énekszólamot!',
      listeningFocus: [
        'A gyengéd, szinte suttogó énekbeszéd és a lágyan lélegző vonóskíséret',
        'A pásztori természet- és bölcsődal-színek megjelenése',
      ],
      relatedConceptIds: ['node-concerto-grosso-pastorale'],
    },
    {
      id: 'telemann-hirten-3',
      order: 3,
      title: 'III. Ária: Hirten aus den goldnen Zeiten',
      structuralFunction:
        'Nagy ívű, bukolikus da capo pásztorária fafúvós- és vonósritornellel',
      keySignature: 'G-dúr',
      measureRange: 'TWV 1:797, Nr. 3',
      musicologicalAnalysis:
        'A mű első nagyszabású szólóáriája az „aranykor pásztorait” szólítja meg. Telemann a gáláns stílus (galanter Stil) könnyed, éneklő frázisait és a pasztorális fafúvós-színeket ötvözi elegáns ritornell-architektúrával, amelyben a szólista és a zenekar barátságos, derűs párbeszédet folytat (Steven Zohn, 2008).',
      laymanGuide:
        'Derűs, napfényes, igazi barokk pásztorária! Hallgasd a csillogó fafúvósokat és a könnyed, táncoló dallamot, amely az ősi, békés aranykor pásztorait hívja a jászol köré.',
      listeningFocus: [
        'A kecses, derűs zenekari ritornell és a pasztorális fafúvós-színek',
        'A szólista könnyed, gáláns díszítései és a középrész finom árnyalatváltása',
      ],
      relatedConceptIds: [
        'node-concerto-grosso-pastorale',
      ],
    },
    {
      id: 'telemann-hirten-4',
      order: 4,
      title: 'IV. Korál: Zwingt die Saiten',
      structuralFunction:
        'Ünnepi lutheránus korál („Wie schön leuchtet der Morgenstern” dallamára)',
      keySignature: 'D-dúr / G-dúr',
      measureRange: 'TWV 1:797, Nr. 4',
      musicologicalAnalysis:
        'Philipp Nicolai világhírű „Wie schön leuchtet der Morgenstern” (Mily szépen ragyog a hajnalcsillag) koráldallamának egyik versszaka szólal meg tiszta, ünnepélyes négyszólamú letétben, fénylő szerkezeti pillérként lezárva az első jelenetcsoportot.',
      laymanGuide:
        'Újabb rövid, sugárzó karácsonyi korál zárja le az első nagy képet: a kórus a „pengetett húrok és cimbalmok” dicséretére hívja a hallgatót egy régi, ragyogó evangélikus dallamon.',
      listeningFocus: [
        'A kórus tiszta, fényes négyszólamú akkordvezetése',
        'A sorvégi nyugodt megállások ünnepi arányai',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-5',
      order: 5,
      title: 'V. Accompagnato: Der Löwe in seinen Klauen',
      structuralFunction:
        'Drámai hangfestő accompagnato recitativo (Ézsaiás békebirodalmának víziója)',
      keySignature: 'e-moll / a-moll',
      measureRange: 'TWV 1:797, Nr. 5',
      musicologicalAnalysis:
        'Telemann drámai hangfestő fantáziája itt villan fel a legélesebben: a „karmában zsákmányt tartó oroszlán” képét erőteljes, sötét vonós-gesztusok festik meg, majd a zene fokozatosan megszelídül, ahogyan az ószövetségi békeprófécia képe szerint a vadállatok is megbékélnek a jászolnál (Nikolaus Harnoncourt, 1989).',
      laymanGuide:
        'Hirtelen drámai színt kap a zenekar! Az énekes a vad oroszlánról és a világ fenyegetéseiről beszél, a vonósok pedig erőteljes, feszült mozdulatokkal festik alá a képet, mielőtt a békesség ígérete megnyugtatná a hangulatot.',
      listeningFocus: [
        'A sötét, erőteljes vonós-hangfestés az oroszlán említésénél',
        'A hirtelen meglágyuló harmóniák, amelyek előkészítik a következő béke-duettet',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-6',
      order: 6,
      title: 'VI. Duett és kórus: Kehre wieder, holder Friede!',
      structuralFunction:
        'Szívbemarkoló béke-duett és kórus-válasz (a hétéves háború történelmi kordokumentuma)',
      keySignature: 'A-dúr / fisz-moll',
      measureRange: 'TWV 1:797, Nr. 6',
      musicologicalAnalysis:
        'Az 1759-es háborús év közepén ez a tétel a mű érzelmi szíve: két szólóhang gyengéd, egymásba fonódó terc- és szextpárhuzamokkal könyörög a „kedves béke” visszatéréséért („Kehre wieder, holder Friede!”), amelyhez a kórus közösségi imaként csatlakozik. Telemann itt az Empfindsamkeit legnemesebb lírai dallamosságát egyesíti a barokk ellenpont melegségével (Steven Zohn, 2008).',
      laymanGuide:
        'Ne feledd, hogy Telemann ezt egy kegyetlen háború közepén írta: amikor a két énekes összefonódó hangon, majd az egész kórus kéri, hogy „Térj vissza, kedves béke!”, abban több mint 260 év távlatából is őszinte, megindító emberi vágyakozás szólal meg.',
      listeningFocus: [
        'A két szólóhang gyengéden egymásba fonódó, sóvárgó dallamívei',
        'A kórus belépése, amely személyes imából közösségi békekéréssé tágítja a tételt',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-7',
      order: 7,
      title: 'VII. Korál: Das hat er alles uns getan',
      structuralFunction:
        'Bensőséges lutheránus korál („Gelobet seist du, Jesu Christ” záróversszaka)',
      keySignature: 'G-dúr',
      measureRange: 'TWV 1:797, Nr. 7',
      musicologicalAnalysis:
        'Luther Márton klasszikus karácsonyi énekének („Gelobet seist du, Jesu Christ”) háladó záróversszaka („Mindezeket érettünk tette”) ad mély teológiai támaszt a béke-duett után, pontosan ahhoz a lutheránus kincshez kapcsolódva, amelyből Bach is merített a Karácsonyi oratóriumban.',
      laymanGuide:
        'A béke-duett után a gyülekezetet jelképező kórus csendes hálával válaszol egy olyan régi karácsonyi énekkel, amelyet Bach Karácsonyi oratóriumából is ismerhetsz!',
      listeningFocus: [
        'A megnyugvó, tiszta korálharmónia a béke-duett érzelmi feszültsége után',
        'A hagyományos „Kyrieleis” zárlati fordulat méltósága',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-8',
      order: 8,
      title: 'VIII. Accompagnato: Die Pestilenz darf ferner',
      structuralFunction:
        'Drámai kísért recitativo a járvány és sötétség elűzéséről',
      keySignature: 'c-moll / g-moll',
      measureRange: 'TWV 1:797, Nr. 8',
      musicologicalAnalysis:
        'Újabb erőteljes barokk retorikai festmény: a sötét moll harmóniák és nyugtalan vonós-ritmusok a pusztítás és járvány („Die Pestilenz”) árnyékát idézik fel, majd a megváltás bizonyosságával tiszta, derűs hangnemi térbe vezetnek át.',
      laymanGuide:
        'Még egyszer felhők húzódnak át az égen: az énekes arról szól, hogy a baj és a sötétség többé nem uralkodhat az ember felett, a zenekar pedig feszült akkordokkal erősíti meg a drámai fordulatot.',
      listeningFocus: [
        'A sötét moll akkordok és a retorikailag hangsúlyos vonós-közbeszólások',
        'A hangulat fokozatos kivilágosodása a következő gyengéd ária felé',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-9',
      order: 9,
      title: 'IX. Ária: Schönstes Kind aus Juda Samen',
      structuralFunction:
        'Lírai, gyengéd da capo ária az újszülött gyermek dicséretére',
      keySignature: 'B-dúr / Esz-dúr',
      measureRange: 'TWV 1:797, Nr. 9',
      musicologicalAnalysis:
        'A mű második nagy szólóáriája („Júda magvából való legszebb gyermek”) a késői Telemann egyik legszebb melódiai ékköve (Steven Zohn, 2008). A lágy, áradó vonós- és fafúvós-ritornell fölött a szólista bensőséges, éneklő frázisokkal és finoman adagolt koloratúrákkal köszönti a gyermeket, a sötét recitativo után teljes lelki fényt árasztva.',
      laymanGuide:
        'Kisimulnak a ráncok és elolvad minden feszültség! Ez a gyönyörű, áradó ária („Legszebb gyermek Júda törzséből”) tiszta szeretettel és ragyogó, nyugodt dallammal köszönti a jászolban fekvő kis Jézust.',
      listeningFocus: [
        'A meleg, áradó zenekari nyitótéma és gyengéd kísérőszövet',
        'Az énekszólam finom, lélegző díszítései és a visszatérő főrész derűje',
      ],
      relatedConceptIds: [
        'node-concerto-grosso-pastorale',
      ],
    },
    {
      id: 'telemann-hirten-10',
      order: 10,
      title: 'X. Korál: Wir Christenleut',
      structuralFunction:
        'Rövid, derűs karácsonyi korál a finálé jelenetének előkészítésére',
      keySignature: 'g-moll / B-dúr',
      measureRange: 'TWV 1:797, Nr. 10',
      musicologicalAnalysis:
        'A negyedik, egyben utolsó korál („Wir Christenleut han jetzund Freud” - Mi keresztények most örvendezünk) tömör, alig egyperces közösségi örömpillérként zárja le az elmélkedő részt és nyitja meg az utat a zárójelenet felé.',
      laymanGuide:
        'Egy rövid, alig egyperces, derűs templomi ének jelzi, hogy közel a csúcspont: az elmélkedésből hamarosan közös, ragyogó karácsonyi ünnep lesz!',
      listeningFocus: [
        'A rövid, tömör kórus-akkordok friss lendülete',
        'A várakozó hangulat az utolsó elbeszélő jelenet előtt',
      ],
      relatedConceptIds: ['node-oratorio-parody-chorale'],
    },
    {
      id: 'telemann-hirten-11',
      order: 11,
      title: 'XI. Accompagnato: Ach seht! Das Kind erwacht',
      structuralFunction:
        'Poétikus accompagnato jelenet a gyermek felébredéséről és az ég megnyílásáról',
      keySignature: 'G-dúr - D-dúr',
      measureRange: 'TWV 1:797, Nr. 11',
      musicologicalAnalysis:
        'A kantáta legszebb színházi pillanata: a pásztorok felkiáltanak („Ach seht! Das Kind erwacht” - Ó, nézzétek, a gyermek felébred!), miközben a vonósok finom, emelkedő gesztusokkal festik meg a mosolyt, majd a hirtelen megnyíló mennyboltot és a közeledő angyalkart, egyenesen a D-dúr fináléba torkollva.',
      laymanGuide:
        'Figyeld ezt a bájos jelenetet: a pásztorok izgatottan suttogják egymásnak, hogy „Nézzétek, a kisgyermek felébredt és mosolyog!”, majd a zene egyre magasabbra és fényesebbre szökik, ahogy megnyílik fölöttük az ég az angyalok énekére!',
      listeningFocus: [
        'A gyengéd, örömteli felkiáltás a gyermek felébredésénél',
        'A zenekari kíséret fokozatos kinyílása, amely felvezeti a trombitás zárókórust',
      ],
      relatedConceptIds: ['node-concerto-grosso-pastorale'],
    },
    {
      id: 'telemann-hirten-12',
      order: 12,
      title: 'XII. Zárókórus: Ehre sei Gott in der Höhe',
      structuralFunction:
        'Ünnepélyes D-dúr zárókórus barokk trombitákkal és üstdobbal (Lukács 2,14)',
      keySignature: 'D-dúr',
      measureRange: 'TWV 1:797, Nr. 12',
      musicologicalAnalysis:
        'Telemann az egész félórás mű során tudatosan tartogatta a barokk trombiták és az üstdob ünnepi D-dúr hangszínét: csak most, az angyali „Ehre sei Gott in der Höhe” (Dicsőség a magasságban Istennek, és a földön békesség) zárókórusban robban be a teljes királyi együttes (Steven Zohn, 2008). A homofon ujjongást áttetsző imitációs kontrapunkt és békés, megnyugvó „Friede auf Erden” (békesség a földön) kontrasztok váltogatják, ragyogóan lezárva a betlehemi estét.',
      laymanGuide:
        'Végre megszólalnak a trombiták és az üstdob! Telemann egész végig erre az egyetlen nagy pillanatra tartogatta őket: a kórus és a zenekar ragyogó D-dúrban zengi az angyalok öröménekét, miközben a „békesség a földön” szavaknál újra visszaköszön a mű legmélyebb, legemberibb üzenete.',
      listeningFocus: [
        'A barokk trombiták és az üstdob első, ujjongó D-dúr belépése az egész műben',
        'Az örömteli, hangos „Ehre sei Gott” és a szelídebb „Friede auf Erden” (békesség a földön) váltakozása',
        'A ragyogó, ünnepélyes barokk záróakkord',
      ],
      relatedConceptIds: [
        'node-clarino-baroque-trumpet-telemann',
        'node-oratorio-parody-chorale',
      ],
    },
  ],
  recordings: [
    {
      id: 'telemann-hirten-remy',
      performerIds: ['ludger-remy'],
      performerSummary:
        'Ludger Rémy · Telemann-Kammerorchester & Kammerchor Michaelstein',
      ensembleOrInstrument:
        'Telemann-Kammerorchester Michaelstein & Kammerchor Michaelstein (korabeli hangszerek)',
      recordingYear: 1998,
      labelOrVenue: 'cpo / Kloster Michaelstein (stúdiófelvétel)',
      youtubeVideoId: 'XQiRRkxT9LU',
      totalDurationSec: 1893,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'telemann-hirten-1', startSec: 0, endSec: 94 },
        { sectionId: 'telemann-hirten-2', startSec: 94, endSec: 233 },
        { sectionId: 'telemann-hirten-3', startSec: 233, endSec: 579 },
        { sectionId: 'telemann-hirten-4', startSec: 579, endSec: 638 },
        { sectionId: 'telemann-hirten-5', startSec: 638, endSec: 733 },
        { sectionId: 'telemann-hirten-6', startSec: 733, endSec: 949 },
        { sectionId: 'telemann-hirten-7', startSec: 949, endSec: 1055 },
        { sectionId: 'telemann-hirten-8', startSec: 1055, endSec: 1156 },
        { sectionId: 'telemann-hirten-9', startSec: 1156, endSec: 1526 },
        { sectionId: 'telemann-hirten-10', startSec: 1526, endSec: 1590 },
        { sectionId: 'telemann-hirten-11', startSec: 1590, endSec: 1764 },
        { sectionId: 'telemann-hirten-12', startSec: 1764, endSec: 1893 },
      ],
      interpretationCharacter:
        'Áttetsző, finoman lélegző, mélyen hiteles német historikus előadás (31:33), amelyben Ludger Rémy páratlan stílusérzékkel kelti életre Telemann kései Empfindsamkeit-hangszíneit, a pásztori fafúvósoktól a zárókórus ragyogó trombitáiig.',
      recommendedFor:
        'Ha szeretnél egy igazi, méltatlanul kevéssé ismert karácsonyi barokk remekművet felfedezni, amely Bach Karácsonyi oratóriumának meghittebb, költőibb hamburgi testvére.',
      embedVerified: true,
      embedRestricted: false,
    },
  ],
  knowledgeNodeIds: [
    'node-oratorio-parody-chorale',
    'node-concerto-grosso-pastorale',
    'node-clarino-baroque-trumpet-telemann',
  ],
  citationIds: ['zohn-2008', 'harnoncourt-1989', 'boyle-2017'],
};
