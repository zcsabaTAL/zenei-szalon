import type { MusicalWork } from '../../types/musicology';

export const BRAHMS_SYM4: MusicalWork = {
  id: 'brahms-sym4',
  composerId: 'brahms',
  catalogNumber: 'op. 98',
  title: 'IV. (e-moll) szimfónia, op. 98',
  shortTitle: 'IV. (e-moll) szimfónia',
  era: 'romantika',
  genre: 'szimfonia',
  keySignature: 'e-moll',
  compositionYear: 1885,
  compositionPlaceAndContext:
    'Mürzzuschlag (Stájerország), 1884-1885 nyara; ősbemutató 1885. október 25-én Meiningenben, Brahms saját vezényletével a Meiningeni Udvari Zenekar élén.',
  instrumentationSummary:
    'Romantikus szimfonikus zenekar: 2 fuvola (2. pikolóval), 2 oboa, 2 klarinét, 2 fagott, kontrafagott, 4 kürt, 2 trombita, 3 harsona (a IV. tételben), 3 üstdob, háromszög (a III. tételben) és vonóskar',
  estimatedDurationMin: 43,
  synopsisMusicological:
    'Johannes Brahms utolsó, e-moll szimfóniája a tizenkilencedik századi abszolút zene és a történelmi formahagyomány páratlan szintézise. Walter Frisch (2003) elemzései rávilágítanak, hogyan egyesíti Brahms az egész ciklusban az előretekintő, Arnold Schönberg által később fejlesztő variálásnak (developing variation) nevezett motivikus szövéstechnikát a barokk és reneszánsz örökséggel. A harmóniai dramaturgia mélységét az Open Music Theory (Shaffer, Hughes, Moseley, 2014) két kulcsfogalma világítja meg: a névrokon (azonos alaphangú) dúr-moll kölcsönzés (modal mixture: a ♭VI, a moll iv és a fényes E-dúr vagy Picardiai terc moduláló zárlat nélküli fény-árnyék váltásai), valamint a dominánst feszülten előkészítő kromatikusan alterált szubdominánsok (a leszállított 2. fokú ra-fa-le nápolyi N6 szextakkord és a le-fi bővített szext feszültségét hordozó bővített szextakkordok). Az I. tétel minden bevezetés nélkül, sóhajszerűen ereszkedő és emelkedő terc-láncból (h-g-e-c-a-fisz-disz-h) bontja ki a teljes szonátaformát, a II. tétel archaikus fríg színezetet olvaszt az E-dúr lírába, a III. tétel C-dúr szonáta-scherzója robusztus életörömmel tör be, végül a IV. tétel a szimfóniairodalom egyik legmerészebb zárótételeként Johann Sebastian Bach BWV 150-es kantátájának nyolcütemes chaconne-basszusára épít szigorú, harminc variációból és tragikus kódából álló szimfonikus passacagliát.',
  synopsisLayman:
    'Brahms negyedik, utolsó szimfóniája az őszi bölcsesség, a mély tragédia és a tökéletes mesterségbeli rend remekműve. A nyitótétel sóhajtásszerű, lépcsőzetesen lefelé hajló dallammal indul, amelyből szinte észrevétlenül növekszik ki egy hatalmas dráma; figyelj a harmóniák hirtelen elsötétülésére és megvilágosodására, mert Brahms mesterien kölcsönöz akkordokat a névrokon (azonos alaphangú) dúr és moll hangnemekből, és feszült, sűrű előkészítő akkordokkal (mint a nápolyi vagy bővített szextakkord) fokozza a tetőpontokat! A második tétel kürtökkel nyíló, ódon mesék hangulatát idéző lassú ének, a harmadik tétel pedig váratlan, csilingelő háromszöggel fűszerezett, felszabadult tánc. A mű koronája a zárótétel: Brahms a barokk nagymester, Bach egyetlen rövid, nyolclépéses dallamára épít harminc lélegzetelállító változatot, a magányos fuvolaszólótól a megrendítő harsonakorálig és a viharszerű végkifejletig.',
  comparativeListeningGuide:
    'Andrés Orozco-Estrada és a hr-Sinfonieorchester frankfurti koncertfelvétele (43:45) átlátszó, rugalmas kamarazenei párbeszédekre épít: a német rádiózenekar világos fafúvós- és vonósszólamai különösen a II. tétel fríg színezeteiben és a IV. tétel középső fuvola- és harsonavariációiban engedik tisztán hallani a polifonikus rétegeket. Sir Simon Rattle és a Berliner Philharmoniker felvétele (42:28, szinkronizált partitúrával) sűrűbb, sötétebben izzó berlini vonóshangzással és hatalmas belső drámai ívvel fogja össze a ciklust, a kotta követhetősége pedig páratlan segítséget nyújt a terc-láncok és a passacaglia 30 variációjának azonosításához.',
  comparativeListeningGuideLayman:
    'Próbáljuk ki az A/B váltást a nyitótétel sóhajtásszerű főtémájánál vagy a zárótétel harminc variációja közben: Andrés Orozco-Estrada frankfurti koncertvideóján élőben láthatjuk a zenekar minden rezdülését, a kürtök és fuvolák párbeszédét, míg Sir Simon Rattle és a Berlini Filharmonikusok szinkronizált kottás felvételén a szemünkkel is végigkísérhetjük, hogyan tér vissza újra és újra a zárótétel nyolc hangja.',
  formalSections: [
    {
      id: 'brahms4-mvt1',
      order: 1,
      title: 'I. Allegro non troppo',
      structuralFunction:
        'Szonátaforma terc-láncos főtémával, fejlesztő variálással és tragikus kódával',
      keySignature: 'e-moll',
      measureRange: '1-440. ütem',
      musicologicalAnalysis:
        'A tétel minden lassú bevezetés nélkül, a hegedűk ereszkedő és szextté fordított terc-párjaival indul (h-g, e-c, a-fisz, disz-h), amelyeket a fafúvósok és mély vonósok visszhangszerűen válaszolnak meg. Walter Frisch (2003) szerint ez a nyitó terc-lánc az egész tétel sejtmagja: a fejlesztő variálás elve mentén a lovagias fanfár-átvezetés, a h-moll cselló-kürt melléktéma és a viharos kidolgozás minden motívuma ugyanezekből a terclépésekből hajt ki. A harmóniai feszültséget Brahms a névrokon (azonos alaphangú) dúr-moll kölcsönzés (modal mixture: a sötét C-dúr ♭VI hangsúlyai és váratlan dúr-moll fénysugarak) mellett kromatikusan alterált szubdominánsokkal, a leszállított 2. fokú nápolyi (N6, ra-fa-le) és bővített szextakkordok (le-fi) domináns felé feszülő erejével fokozza (Open Music Theory: Shaffer, Hughes, Moseley, 2014). A repríz belépése a romantikus szimfónia egyik legrafináltabb formai gesztusa: a fafúvósok megnyújtott, tétovázó félhangos-terces augmentációval lopóznak vissza az e-moll főtémába, mielőtt a sötét, kánonikus és üstdobokkal dörgő kóda lezárná a tételt.',
      laymanGuide:
        'Nincs ünnepélyes előjáték: a hegedűk azonnal egy sóhajtásszerű, kéthangos lépésekből fűzött dallammal kezdenek, amelyre a fafúvósok halkan felelnek. Ebből az egyszerű, szinte melankolikus magból bontakozik ki egy egész világ, a büszke rézfúvós fanfároktól a csellók szenvedélyes énekéig. Hallgasd meg, hogyan mélyítik el a sötét, kölcsönzött C-dúr és feszült nápolyi akkordok a drámát, mielőtt a tétel utolsó perceiben megállíthatatlan viharba csap át a nyitótéma!',
      listeningFocus: [
        'A hegedűk bevezetés nélkül induló, ereszkedő terc-láncos főtémája és a fafúvósok visszhangjai',
        'A büszke, pontozott ritmusú fúvós fanfár-átvezetés, amely új energiával töri meg a melankóliát',
        'A csellók és kürtök h-mollban felívelő, szenvedélyes melléktémája',
        'A visszatérés varázslatos, lassított (augmentált) fafúvós belépése, amikor a nyitótéma szinte álomból ébred fel',
        'A záró kóda komor, sűrűsödő kánonja és kérlelhetetlen e-moll végkifejlete',
      ],
      relatedConceptIds: [
        'node-symphonic-passacaglia-variation',
        'node-third-relations-pedal',
      ],
    },
    {
      id: 'brahms4-mvt2',
      order: 2,
      title: 'II. Andante moderato',
      structuralFunction:
        'Lassú szonátaforma kidolgozás nélkül, archaikus fríg színezettel és E-dúr lírával',
      keySignature: 'E-dúr (e-fríg nyitánnyal)',
      measureRange: '1-118. ütem',
      musicologicalAnalysis:
        'A kürtök és fafúvósok magányos, archaikus e-fríg nyitófrázisa (a gisz-mentes e-g-e és c-h-a-g-f-e modalitás, amelynek meghatározó eleme az e alaphang fölötti természetes f kis szekund, azaz a nápolyi ra rokona) még az első tétel terc-viszonyait visszhangozza, mielőtt a klarinétok meleg E-dúr hangnembe fordítják a 6/8-os balladai főtémát, amelyet a vonósok pengetett (pizzicato) akkordjai kísérnek. Natasha Loges (2012) kutatásai rávilágítanak, hogy ez az archaikus modalitás nem elszigetelt stílusjáték: Brahms az 1700 előtti régi zene, a régi egyházi énekek (Kirchenlieder) és a moll-modális hangnemek mélyreható tanulmányozásából teremtette meg saját, időtlen alkotói nyelvét, amely a II. tétel e-fríg nyitányától a zárótétel bachi passacagliájáig végigvonul a szimfónián. Az E-dúr központon belül felvillanó C-dúr (♭VI) és moll szubdomináns (iv) kölcsönzések az Open Music Theory (Shaffer, Hughes, Moseley, 2014) modal mixture fogalmának legköltőibb példái: moduláló zárlat nélkül borítanak melankolikus árnyékot a dúr dallamra. A tétel szerkezete kidolgozás nélküli szonátaforma, amelynek igazi érzelmi középpontja a csellók H-dúrban felzendülő, rendkívül gazdag kantilénája. A visszatérésben a főtéma teljes hegedűkaron, ragyogó zenekari pompával, majd drámai fortissimo kitöréssel tér vissza, mielőtt a kürtök nyitó fríg hívószava megbékélt E-dúr akkordokban enyészne el.',
      laymanGuide:
        'A kürtök ősi, mintha távoli hegyekből hallatszó, szomorúan szép hívószavával nyílik meg a második tétel, amelyből hirtelen meleg, pengetett vonósokkal kísért esti ballada bontakozik ki. Figyeld meg, hogyan húznak át időnként sötétebb, mollból kölcsönzött akkordárnyékok (modal mixture) a ragyogó E-dúr dallam felett, anélkül hogy elhagynák az otthonos hangnemet! A tétel közepén a csellók veszik át a szót a Brahms-életmű egyik legmeghatóbb, szívbemarkolóan éneklő dallamával, a végén pedig a kürtök nyitó motívuma békés fényben búcsúzik el.',
      listeningFocus: [
        'A kürtök és fafúvósok magányos, ódon fríg hangulatú nyitó hívószava',
        'A klarinétok és hegedűk 6/8-os, pengetett (pizzicato) vonósokkal kísért E-dúr dallama',
        'A csellók széles ívű, bensőséges H-dúr melléktémája a tétel közepén',
        'A visszatérés nagyzenekari, szenvedélyes csúcspontja a feszült hegedűfutamokkal',
        'A záró kódában visszaderengő kürt-motívum és a csöndes E-dúr megnyugvás',
      ],
      relatedConceptIds: [
        'node-third-relations-pedal',
        'node-symphonic-passacaglia-variation',
      ],
    },
    {
      id: 'brahms4-mvt3',
      order: 3,
      title: 'III. Allegro giocoso',
      structuralFunction:
        'Robusztus szonáta-scherzo kontrafagottal, pikolóval és háromszöggel',
      keySignature: 'C-dúr',
      measureRange: '1-356. ütem',
      musicologicalAnalysis:
        'A harmadik tétel váratlan hangszín- és hangulatváltással robban be C-dúrban: Brahms itt az egész szimfóniában egyetlen alkalommal beveti a csilingelő háromszöget, a magas pikolót és a mély kontrafagottot. A tétel nem hagyományos scherzo-trió, hanem feszes, 2/4-es szonátaforma, amelyben a főtéma ereszkedő-emelkedő kontúrjai és fordított (inverziós) ellenmozgásai sűrű kontrapunktikus energiát teremtenek. A G-dúr grazioso melléktéma könnyedebb, táncos kontrasztot ad, a rövid, Poco meno presto hangulatú, kürtökkel színezett kidolgozás után pedig fékezhetetlen ritmikai lendülettel, a háromszög és a teljes rézfúvóskar ragyogásával zárul a tétel.',
      laymanGuide:
        'Mintha hirtelen kitárnák a szalon ablakát egy napfényes, vidám ünnepségre: a borongósabb első két tétel után robusztus, csattanós C-dúr jókedv söpri el a komorságot. Figyeld meg a magas pikoló és az ezüstösen csilingelő háromszög játékát, amely csak ebben a tételben hallható, valamint a középső rész rövid, elgondolkodó kürtszólamú pihenőjét a fergeteges befejezés előtt.',
      listeningFocus: [
        'A teljes zenekar harsány C-dúr belépése a csilingelő háromszöggel és pikolóval',
        'A hegedűk könnyed, szökellő grazioso melléktémája a robusztus nyitány ellenpontjaként',
        'A kidolgozás rövid, lassabb lélegzetű, meleg kürtszólamokkal induló közjátéka',
        'A visszatérés játékos, megtévesztő indítása és a szélsebes záró fokozás',
      ],
      relatedConceptIds: ['node-symphonic-tempo-dramaturgy'],
    },
    {
      id: 'brahms4-mvt4',
      order: 4,
      title: 'IV. Allegro energico e passionato, Più allegro',
      structuralFunction:
        'Szimfonikus passacaglia / chaconne 30 variációval és tragikus kódával',
      keySignature: 'e-moll',
      measureRange: '1-311. ütem',
      musicologicalAnalysis:
        'A zárótétel a szimfonikus variációs építészet páratlan remekműve: Brahms a három harsonát kizárólag ehhez a tételhez tartogatta, és azonnal teljes fúvósplénummal állítja fel a nyolcütemes alaptémát (e-fisz-g-a-aisz-h-h-e). A téma Johann Sebastian Bach 150. kantátájának (Nach dir, Herr, verlanget mich) záró chaconne-basszusát idézi, amelybe Brahms a kromatikus aisz emelést (fi, azaz a megemelt 4. fokot) illesztette be a domináns (h, sol) felé ható drámai feszültség fokozására. Az Open Music Theory (Shaffer, Hughes, Moseley, 2014) harmóniai kategóriáival ez a nyolcütemes váz a kromatikusan alterált szubdominánsok (a le-fi bővített szext feszültségét kiaknázó bővített szextakkordok és a ra-fa-le nápolyi N6 súlyos beütései a variációkban) és a modális keverés (modal mixture) elvének nagyformai kiterjesztését is mozgósítja: a 13-15. variáció 24 ütemnyi, négykeresztes előjegyzéssel és megerősített E-dúr zárlatokkal kiépített blokkja már teljes névrokon E-dúr módusváltás (change of mode), amelyből annál megrázóbb a 16. variáció komor e-moll visszazuhanása. A harminc folyamatos, nyolcütemes variáció nagy háromrészes szimfonikus ívbe rendeződik: az 1-11. variáció fokozatosan sűrűsödő drámai expozíció, a 12-15. variáció lírai lassú központ a híres, 3/2-es kiterjesztésű szólófuvola-variációval (12. variáció) és az ünnepélyes E-dúr harsonakorállal (13-15. variáció), míg a 16. variációtól az alaptéma eredeti fúvóshangon tér vissza, hogy egyre kérlelhetetlenebb variációkon át a Più allegro kóda tragikus e-moll örvényébe torkolljon.',
      laymanGuide:
        'Brahms a szimfónia legvégén visszanyúl Bach barokk passacaglia-hagyományához: az első nyolc akkord, amelyet a fúvósok és harsonák ünnepélyesen kikiáltanak, harmincszor tér vissza megállás nélkül a tétel során, hol a legmélyebb basszusban, hol a magas dallamok közé rejtve. Figyeld meg az ötödik lépés csípős, felfelé feszülő hangját (aisz), amely szinte belevág a dominánsba, és a középső sziget csodás fényváltását: a magányos fuvolaszóló után a harsonák három egész variáción át ragyogó, névrokon E-dúr módusváltással (a modal mixture nagy ívű kiterjesztésével) világítják meg a sötét e-mollt, mielőtt a nyitó nyolc akkord visszarántja a zenekart a megrázó, kérlelhetetlen végkifejletbe!',
      listeningFocus: [
        'A fúvósok és a most először megszólaló harsonák nyolcütemes alaptémája, benne a domináns felé feszülő kromatikus aisz (fi) emeléssel',
        'Az első tizenegy variáció fokozódó vonós- és üstdob-drámája, a nápolyi (N6) és bővített szextakkordos (le-fi) feszültségpontokkal',
        'A 12. variáció lélegzetelállító, megnyújtott, melankolikus szólófuvola-énekének belépése',
        'A 13-15. variáció ünnepélyes, 24 ütemes névrokon E-dúr módusváltása (change of mode): harsonakorál és klarinét-oboa párbeszédek',
        'A 16. variációtól induló repríz, majd a felgyorsuló Più allegro kóda tragikus, kíméletlen e-moll befejezése',
      ],
      relatedConceptIds: [
        'node-symphonic-passacaglia-variation',
        'node-passacaglia-ostinato',
        'node-symphonic-tempo-dramaturgy',
      ],
    },
  ],
  recordings: [
    {
      id: 'brahms-sym4-orozco',
      performerIds: ['andres-orozco-estrada'],
      performerSummary: 'Andrés Orozco-Estrada és a hr-Sinfonieorchester',
      ensembleOrInstrument: 'hr-Sinfonieorchester (Frankfurt Radio Symphony)',
      recordingYear: 2015,
      labelOrVenue: 'Alte Oper Frankfurt',
      youtubeVideoId: 'o69YVL_XKJo',
      totalDurationSec: 2625,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'brahms4-mvt1', startSec: 24, endSec: 780 },
        { sectionId: 'brahms4-mvt2', startSec: 780, endSec: 1478 },
        { sectionId: 'brahms4-mvt3', startSec: 1478, endSec: 1861 },
        { sectionId: 'brahms4-mvt4', startSec: 1861, endSec: 2625 },
      ],
      interpretationCharacter:
        'Kamarazeneien áttetsző, élő koncerttermi energia az Alte Oper Frankfurt színpadán: plasztikus fafúvós-vonós egyensúly és jól látható szólóbelépések a passacagliában.',
      recommendedFor:
        'Ideális választás, ha vizuálisan is követni szeretnénk a fúvósok, a szólófuvola és a csak a fináléban megszólaló harsonák szerepét.',
      embedVerified: true,
      embedRestricted: false,
    },
    {
      id: 'brahms-sym4-rattle',
      performerIds: ['simon-rattle'],
      performerSummary:
        'Sir Simon Rattle és a Berliner Philharmoniker (partitúrával)',
      ensembleOrInstrument: 'Berliner Philharmoniker (szinkronizált kottával)',
      recordingYear: 2008,
      labelOrVenue: 'Berliner Philharmoniker (szinkronizált partitúrával)',
      youtubeVideoId: 'VqeqZXlbfhU',
      totalDurationSec: 2548,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'brahms4-mvt1', startSec: 0, endSec: 803 },
        { sectionId: 'brahms4-mvt2', startSec: 803, endSec: 1537 },
        { sectionId: 'brahms4-mvt3', startSec: 1537, endSec: 1924 },
        { sectionId: 'brahms4-mvt4', startSec: 1924, endSec: 2548 },
      ],
      interpretationCharacter:
        'Gazdag, bársonyosan sötét berlini vonóskultúra, feszes építészeti kohézió és szuggesztív, egyetlen ívbe fogott záró passacaglia szinkronizált partitúrával.',
      recommendedFor:
        'A terc-láncos fejlesztő variálás és a IV. tétel 30 variációjának kottából történő, pontos zeneakadémiai elemzéséhez.',
      embedVerified: false,
      embedRestricted: true,
    },
  ],
  knowledgeNodeIds: [
    'node-symphonic-passacaglia-variation',
    'node-passacaglia-ostinato',
    'node-third-relations-pedal',
    'node-symphonic-tempo-dramaturgy',
    'node-sonata-form-architecture',
    'node-chaconne-vs-passacaglia',
    'node-scherzo-trio-landler',
    'node-modal-scales-phrygian-acoustic',
    'node-hemiola-polyrhythm',
    'node-war-of-romantics',
    'node-ethnomusicology-folk-research',
  ],
  citationIds: [
    'frisch-2003',
    'williams-2003',
    'loges-2012',
    'petersen-2013',
    'omt-modal-mixture',
  ],
};
