import type { MusicalWork } from '../../types/musicology';

export const BACH_BWV582: MusicalWork = {
  id: 'bach-bwv582',
  composerId: 'bach',
  catalogNumber: 'BWV 582',
  title: 'c-moll passacaglia és fúga, BWV 582',
  shortTitle: 'c-moll passacaglia és fúga',
  era: 'barokk',
  genre: 'billentyus-variacio',
  keySignature: 'c-moll',
  compositionYear: 1710,
  compositionPlaceAndContext:
    'Weimari udvari orgonista korszak (1708 és 1713 között véglegesített formai koncepció), az északnémet orgonafantázia és a francia trió-passacaglia szintézise.',
  instrumentationSummary:
    'Kétmanuálos, önálló pedálműves barokk nagyorgona',
  estimatedDurationMin: 13,
  synopsisMusicological:
    'Johann Sebastian Bach c-moll passacagliája és fúgája az európai barokk orgonairodalom egyik legtökéletesebb építészeti szintézise. A mű nyolcütemes, felütéses, hármas lüktetésű pedál-ostinatóból bontakozik ki, amelynek első négy üteme André Raison 1688-as Messe du deuxième ton című ciklusának Christe-triójából származik, míg második fele Bach saját kadenciális kiegészítése. A húsz megszakítás nélkül egymásba kapcsolódó variáció szigorú retorikai és ritmikai ívet rajzol fel: a nyolcadmozgástól a szinkópált és komplementer tizenhatod-szövetekig sűrűsödik, miközben az ostinato vándorol a pedálbasszusból a felső és középső manuálszólamokba, majd arpeggióvá oldódik. Amikor a variációsorozat eléri telítettségét, Bach merész formai fordulattal kettősfúgává nyitja tovább az anyagot: az ostinato első fele főtémaként tér vissza egy állandó nyolcadmozgású ellentéma és egy tizenhatodos második ellentéma társaságában, hármas kontrapunktikus permutációban, amely a nápolyi szext akkord drámai generálpauzáján át vezet a sugárzó picardiai terces C-dúr zárlathoz.',
  synopsisLayman:
    'Képzeljünk el egy katedrálist, amelynek alapkövét a mély pedálsípok rakják le egyetlen komor, nyolclépéses dallammal. Bach húsz alkalommal ismétli meg ezt az alapot anélkül, hogy egyetlen pillanatra megállna, de felette mindig új boltozatot, új ritmust és fényt épít: a basszus néha felköltözik a legfelső szólamokba, néha szinte eltűnik a csillogó futamok között. Amikor már úgy érezzük, hogy a variációk minden lehetősége kimerült, a mű második fele váratlanul fúgává változik: ugyanaz az ismerős dallam most párbeszédként jár körbe a szólamok között, a legvégén egy lélegzetelállító csenddel megtorpantott akkord után pedig sötét mollból fényes C-dúrba érkezik meg.',
  comparativeListeningGuide:
    'Reitze Smits az utrechti Domkerk monumentális, 1831-es Bätz-orgonáján tágas templomi akusztikában, beszédszerű tagolással és világos regisztrációs tömbökkel rajzolja ki a variációpárok felépítését. David Goode historikus orgonán feszesebb kontúrokkal, közvetlenebb sípbeszéddel és hangsúlyos kontrapunktikus átláthatósággal építi fel a kettősfúga permutációit, különösen kiemelve a záró nápolyi szext megállás retorikai súlyát. George B. Stauffer (2024) korabeli hangszer- és regisztrációtörténeti szempontjai, valamint a Choir & Organ lemezkritikai hagyománya (többek között William McVicker elemzései) arra is felhívják a figyelmet, milyen meghatározó a két előadás összevetésekor az orgonaregisztráció színválasztása, a magas mixtúra-törések (repetíciók) kezelése és a variációk közötti tempórugalmasság.',
  comparativeListeningGuideLayman:
    'Érdemes ugyanannál a variációnál vagy a fúga belépésénél oda-vissza váltani a két előadás között: Reitze Smits felvétele tágas katedrális-hangzással és meleg regiszterekkel öleli körül a hallgatót, míg David Goode közelebbről, kristálytisztán rajzolja ki a szólamokat. Figyeljük meg azt is, hogyan változtatja meg a mű karakterét a csillogó magas sípsorok (mixtúrák) színe és az előadók apró tempórugalmassága a szakaszhatárokon.',
  formalSections: [
    {
      id: 'bwv582-passacaglia',
      order: 1,
      title: 'I. Passacaglia: Ostinato téma és húsz folyamatos variáció',
      structuralFunction: 'Ostinato variációsorozat',
      keySignature: 'c-moll',
      measureRange: '1-168. ütem',
      musicologicalAnalysis:
        'A tétel nyolcütemes solo pedál-ostinatóval indul (c-g-asz-f-esz-d-esz-c nyitómag, André Raison Christe-témájának kibővítése). A húsz variáció szimmetrikus és fokozó csoportokba rendeződik: az 1-2. variáció affektív szuszpenziókkal nyit, a 3-5. variáció fokozatos mozgássűrítést hoz, a 6-8. variáció skálamenetekkel ível felfelé, majd a 11-12. variációban maga az ostinato emelkedik a manuál szoprán- és altszólamába, miközben a pedál elhallgat. A 13-15. variáció pedál nélküli, áttetsző manuál-intermezzóként és arpeggio-felbontásként működik, amely után a 16. variációtól visszatér a teljes orgonaplénum, és a 19-20. variáció sűrű polifóniája előkészíti a fúga belépését.',
      laymanGuide:
        'Az első másodpercekben érdemes megjegyezni a pedálon megszólaló, méltóságteljes nyolcütemes dallamot, mert ez a mű iránytűje. Az első tíz variációban egyre élénkebb ritmusok fonják körül ezt a mély alapot, majd a tétel közepén varázslatos hangszínváltás történik: a mély pedál elhallgat, a zene súlytalanná válik, és az alaptéma a magasabb regiszterekben rejtőzik el, mielőtt teljes hangerővel visszatérne a mélybe.',
      listeningFocus: [
        'Az egyedül megszólaló nyolcütemes pedál-ostinato felütéses ritmusa a legelején',
        'A fokozatos ritmikai sűrűsödés a nyugodt nyolcadoktól a sodró tizenhatod-futamokig',
        'A középső, pedál nélküli manuál-variációk kamaraszerű elcsendesedése és az ostinato magasba emelése',
      ],
      relatedConceptIds: [
        'node-passacaglia-ostinato',
        'node-historic-organ-registration',
        'node-raison-weimar-organ',
      ],
    },
    {
      id: 'bwv582-fuga',
      order: 2,
      title: 'II. Thema fugatum: Kettősfúga az ostinato témára',
      structuralFunction: 'Kettősfúga és nápolyi szext csúcspont',
      keySignature: 'c-moll -> C-dúr zárlat',
      measureRange: '169-292. ütem',
      musicologicalAnalysis:
        'A Thema fugatum megszakítás nélkül lép be: az ostinato első négy üteme alkotja a fúga főtémáját, amelyhez már az első ütemtől társul az ugró nyolcadokból szőtt első ellentéma, majd a harmadik szólambelépéstől a folyamatos tizenhatod-mozgású második ellentéma. Bach hármas fordítható kontrapunktban forgatja meg ezt a három szólamanyagot tizenkét tematikus belépésen és g-moll, Esz-dúr, B-dúr, valamint f-moll hangnemi állomásokon keresztül. A 285. ütemben a teljes szövet váratlanul egyetlen hatalmas nápolyi szext akkordba (Desz-dúr szextakkord) ütközik és megáll, majd tömör kadenciális feloldás után picardiai terccel megvilágított C-dúrban zárul.',
      laymanGuide:
        'A fúgában az eddig alapzatként szolgáló dallam első fele önálló életre kel, és egymás után lép be a magas, középső és mély szólamokban, miközben két pörgő kísérőszólam állandóan helyet cserél vele. Figyeljük meg a legvégén a drámai fordulatot: a hatalmas hangfolyam hirtelen egyetlen feszült akkordba merevedik, rövid lélegzetvételnyi szünet áll be, majd a záróakkord vakító, tiszta dúr fényben oldja fel a feszültséget.',
      listeningFocus: [
        'Az ostinato első felének felismerése a fúga nyitó témájaként, azonnal kísérő ellentémával',
        'A három állandó szólamanyag helycseréje a magas regiszterek és a dübörgő pedál között',
        'A zárás előtti megrendítő nápolyi szext akkordos megtorpanás és a fényes C-dúr végszó',
      ],
      relatedConceptIds: [
        'node-double-fugue-permutation',
        'node-neapolitan-picardy',
        'node-historic-organ-registration',
        'node-canon-quodlibet-french-overture',
      ],
    },
  ],
  recordings: [
    {
      id: 'bach-bwv582-smits',
      performerIds: ['reitze-smits'],
      performerSummary: 'Reitze Smits (Netherlands Bach Society)',
      ensembleOrInstrument: 'Bätz-orgona (1831), Domkerk, Utrecht',
      recordingYear: 2016,
      labelOrVenue: 'All of Bach / Netherlands Bach Society',
      youtubeVideoId: 'zzBXZ__LN_M',
      totalDurationSec: 761,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'bwv582-passacaglia', startSec: 7, endSec: 446 },
        { sectionId: 'bwv582-fuga', startSec: 446, endSec: 761 },
      ],
      interpretationCharacter:
        'Beszédszerű barokk artikuláció és poétikus regisztrációs dramaturgia az utrechti Domkerk gazdag felhangú Bätz-orgonáján, világosan elkülönített variációcsoportokkal.',
      recommendedFor:
        'Ideális első meghallgatáshoz és a regisztrációs színváltások megfigyeléséhez: a kamerakép és az akusztika testközelből mutatja a manuálváltásokat és a pedálmunkát.',
      embedVerified: true,
      embedRestricted: false,
    },
    {
      id: 'bach-bwv582-goode',
      performerIds: ['david-goode'],
      performerSummary: 'David Goode',
      ensembleOrInstrument: 'Historikus orgona (on Period Instruments)',
      recordingYear: 2020,
      labelOrVenue: 'on Period Instruments',
      youtubeVideoId: 'BVGHaffwJJs',
      totalDurationSec: 793,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'bwv582-passacaglia', startSec: 5, endSec: 450 },
        { sectionId: 'bwv582-fuga', startSec: 450, endSec: 793 },
      ],
      interpretationCharacter:
        'Szélesebb lélegzetű, architektonikus felépítés, amely a fúgában rendkívüli polifonikus tisztasággal tartja egyben a háromszoros kontrapunktot.',
      recommendedFor:
        'Kiváló összehasonlítási alap a Thema fugatum tempójának és a záró nápolyi szext akkord drámai kitartásának elemzéséhez.',
      embedVerified: true,
      embedRestricted: false,
    },
  ],
  knowledgeNodeIds: [
    'node-passacaglia-ostinato',
    'node-double-fugue-permutation',
    'node-neapolitan-picardy',
    'node-symphonic-passacaglia-variation',
    'node-historic-organ-registration',
    'node-raison-weimar-organ',
    'node-fugue-architecture',
    'node-chaconne-vs-passacaglia',
    'node-chromaticism-enharmony-tritone',
    'node-canon-quodlibet-french-overture',
  ],
  citationIds: [
    'williams-2003',
    'stauffer-2024',
    'harnoncourt-1989',
    'peach-2015',
    'marlowe-2020',
  ],
};
