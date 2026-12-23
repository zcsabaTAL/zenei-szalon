import type { MusicalWork } from '../../types/musicology';

export const HAYDN_SYM94: MusicalWork = {
  id: 'haydn-sym94',
  composerId: 'haydn',
  catalogNumber: 'Hob. I:94',
  title: '94. (G-dúr) „Üstdob-szimfónia”, Hob. I:94',
  shortTitle: '94. „Üstdob-szimfónia”',
  era: 'klasszika',
  genre: 'szimfonia',
  keySignature: 'G-dúr',
  compositionYear: 1791,
  compositionPlaceAndContext:
    'London (1791; ősbemutató: Hanover Square Rooms, 1792. március 23., Johann Peter Salomon hangversenysorozata): a tizenkét londoni szimfónia legismertebb darabja, amelyben a bécsi klasszikus szimfóniaforma szellemes humora, tiszta egyensúlya és színházi meglepetése egyesül.',
  instrumentationSummary:
    'Klasszikus szimfonikus zenekar: 2 fuvola, 2 oboa, 2 fagott, 2 kürt, 2 trombita, üstdob és vonóskar',
  estimatedDurationMin: 24,
  synopsisMusicological:
    'Joseph Haydn 94., G-dúr szimfóniája (németül „Mit dem Paukenschlag”, angolul „Surprise Symphony”) 1791-ben született a mester első londoni tartózkodása idején, miután három évtizednyi eszterházai szolgálat után szabad művészként meghódította a korabeli Európa legpezsgőbb koncertközönségét. A mű hírnevét a C-dúr Andante második tételének legendás fortissimo üstdobütése alapozta meg, amely az ártatlan, pianissimo megismételt népdalszerű téma végén csattan fel, majd négy gazdagon kidolgozott variációban bontakozik tovább. A szimfónia zsenialitása azonban messze túlmutat ezen az egyetlen poénon: az Adagio cantabile lassú bevezetés harmóniai kétértelműségéből szikrázó 6/8-os Vivace assai szonátaforma születik, a III. tétel szélsebes Allegro molto menüettje már Beethoven scherzóinak közvetlen előfutára, a finálé pedig briliáns szonátarondóban zárja a ciklust.',
  synopsisLayman:
    'Haydn 1791-ben, közel hatvanévesen utazott először Londonba, ahol hatalmas sikert aratott, és elhatározta, hogy valami egészen szellemes meglepetéssel lepi meg a vacsora után néha elszunyókáló koncertközönséget. A II. tétel ártatlanul, halkan, szinte gyermekdal-szerűen indul, aztán amikor másodszor még halkabban visszatér, váratlanul egy hatalmas, mennydörgő üstdobütéssel ugrik fel a teljes zenekar! De a többi tétel is tele van életörömmel, vidám zenei csínytevésekkel és sodró táncos lendülettel.',
  comparativeListeningGuide:
    'Fischer Ádám és a Danish Chamber Orchestra 2019-es felvétele áttetsző, kamarazenekari karcsúsággal, szellemes retorikai hangsúlyokkal, friss tempókkal és szinte haydni kacsintással emeli ki a dinamikai meglepetéseket és a fafúvós-párbeszédeket. Andris Nelsons és a Lucerne Festival Orchestra 2017-es élő koncertelőadása gazdagabb, selymesebb nagyzenekari vonóshangzással, szélesebben lélegző lassú bevezetéssel és nagyobb léptékű szimfonikus ívvel mutatja meg, milyen mélyen gyökerezik Beethoven és a 19. századi szimfónia Haydn londoni mesterművében.',
  comparativeListeningGuideLayman:
    'Válts bátran oda-vissza a II. tétel híres meglepetésénél vagy a pattogó menüettnél! Fischer Ádám és a dán kamarazenekar fürge, pajkos, áttetsző hangzással játszik, mintha minden hangszer összekacsintana velünk. Andris Nelsons luzerni fesztiválzenekara dúsabb, melegebb, nagytermi hangzást ad ugyanennek a zenének.',
  formalSections: [
    {
      id: 'haydn94-mvt1',
      order: 1,
      title: 'I. Adagio cantabile - Vivace assai',
      structuralFunction:
        'Lassú bevezetés és 6/8-os szonátaforma (fő- és melléktéma, motivikus kidolgozás, visszatérés)',
      keySignature: 'G-dúr',
      measureRange: 'I. tétel (1-257. ütem)',
      musicologicalAnalysis:
        'A tétel lírai, 3/4-es Adagio cantabile bevezetéssel nyit, amelyben a fafúvósok és vonósok békés párbeszéde kromatikus g-moll árnyékokon át D-dúr dominánsra feszül. Az ebből kibomló 6/8-os Vivace assai szonátaforma főtémája szellemes harmóniai trükkel indul: csak a negyedik ütemben érkezik meg a biztos G-dúr tonikára. A kidolgozási szakasz tömör ellenpontos sűrítésekkel és energikus ritmikus szinkópákkal játszik, megmutatva Charles Rosen klasszikus stíluselméletének lényegét: a formai arány és a zenei dráma tökéletes egységét.',
      laymanGuide:
        'A szimfónia először lassú, álmodozó, szinte kérdő hangsúlyokkal indul, mintha lassan felhúznák a függönyt. Aztán váratlanul halkan besurran egy pattogó, táncos dallam, amelyből pillanatokon belül teljes zenekari jókedv és ragyogó, játékos energia robban ki.',
      listeningFocus: [
        'A lassú Adagio bevezetés fafúvós-vonós párbeszéde és sötétedő moll-árnyéka',
        'A 6/8-os Vivace assai halk, szellemes belépése, majd hirtelen fortissimo zenekari válasza',
        'A kidolgozási szakasz sűrű, egymásnak felelgető vonós- és fúvósmotívumai',
      ],
      relatedConceptIds: [
        'node-sonata-slow-intro',
        'node-sonata-form-architecture',
      ],
    },
    {
      id: 'haydn94-mvt2',
      order: 2,
      title: 'II. Andante (az „üstdobütés” variációsorozat)',
      structuralFunction:
        'Kétrészes téma és négy karaktervariáció (köztük c-moll moll-variáció) koda-lezárással',
      keySignature: 'C-dúr',
      measureRange: 'II. tétel (1-156. ütem)',
      musicologicalAnalysis:
        'A szimfónia világhírű lassú tétele szimmetrikus, kétrészes C-dúr dallamra épül, amelynek nyitó nyolc üteme piano, majd pianissimo ismétlődik, hogy a 16. ütemben a teljes zenekar és az üstdob egyetlen fortissimo G-dúr akkorddal (az „üstdobütéssel”) törje meg a csendet. Haydn ezután négy mesteri variációban alakítja át a témát: az 1. variációban az első hegedűk csipkefinom tizenhatod-ellenpontot szőnek fölé; a 2. variáció komor c-mollba fordul viharos zenekari kitörésekkel; a 3. variációban az oboa csilingelő tizenhatod-díszítései és a fafúvósok lágy színei ragyognak; a 4. variáció pedig ünnepélyes rézfúvós-üstdobos pompával és szinkópált ritmikával tetőzik, mielőtt a halk, édes-bús kóda szinte semmibe oszlik.',
      laymanGuide:
        'Itt jön a híres poén! Az elején egészen egyszerű, lépkedő dallam szól halkan, aztán még halkabban, mintha elaludna a zenekar, és ekkor hirtelen DURR, lecsap az üstdob és a teljes zenekar! Utána figyeld, hogyan öltözteti át Haydn ugyanezt a dallamot négyszer: hol csipkés hegedűfutamokkal, hol drámai, sötét mollban, hol vidám oboaszólóval, végül teljes ünnepi ragyogásban.',
      listeningFocus: [
        'A nyitó C-dúr téma halk, lépkedő menete és a 16. ütem váratlan fortissimo üstdobütése',
        'A sötét c-mollba forduló 2. variáció drámai hangulatváltása',
        'Az oboa játékos díszítései a 3. variációban és az ünnepélyes 4. variáció rézfúvósai',
        'A csendesen elhaló, finom harmóniájú kóda a tétel végén',
      ],
      relatedConceptIds: [
        'node-classical-surprise-variation',
        'node-symphonic-tempo-dramaturgy',
      ],
    },
    {
      id: 'haydn94-mvt3',
      order: 3,
      title: 'III. Menuetto: Allegro molto - Trio',
      structuralFunction:
        'Scherzo-sebességű klasszikus menüett és kamarazenei középrész (Trio)',
      keySignature: 'G-dúr',
      measureRange: 'III. tétel (Menuetto és Trio)',
      musicologicalAnalysis:
        'Haydn itt látványosan túllép a lassú, udvari menüetten: az Allegro molto tempójelzés és a vaskos, paraszti lendületű 3/4-es hangsúlyok közvetlenül előlegezik Beethoven szimfonikus scherzóit. A humoros, kromatikusan csúszkáló középső frázisok után a Trio áttetsző, finom hegedű- és fagott-kamarazenével ad elegáns ellenpontot a főrész robusztus visszatéréséhez.',
      laymanGuide:
        'Ez már korántsem kimért udvari tánc: inkább egy életvidám, fürge, népies ugrótánc, amelyből szinte süt a jókedv! A tétel közepén (Trio) elcsendesedik a zenekar, és a hegedűk meg a fagott finom, pajkos párbeszédet folytatnak, mielőtt visszatér a vidám forgatag.',
      listeningFocus: [
        'A gyors, vaskos hangsúlyú, szinte scherzo-szerű 3/4-es menüett-téma',
        'A Trio áttetsző hegedű- és fagott-szólama a tétel közepén',
      ],
      relatedConceptIds: [
        'node-classical-surprise-variation',
        'node-symphonic-tempo-dramaturgy',
      ],
    },
    {
      id: 'haydn94-mvt4',
      order: 4,
      title: 'IV. Finale: Allegro di molto',
      structuralFunction:
        'Briliáns szonátarondó (gyors 2/4-es finálé ellenpontos kidolgozással)',
      keySignature: 'G-dúr',
      measureRange: 'IV. tétel (1-268. ütem)',
      musicologicalAnalysis:
        'A szikrázó 2/4-es finálé a szonátaforma és a rondó szintézise (szonátarondó): a könnyed, pattogó főtéma minden visszatérésnél új hangszereléssel és egyre feszültebb szinkópás-ellenpontos kidolgozással tér vissza. A kódában egy váratlan, hirtelen elhalkuló Esz-dúr kitérő (klasszikus tercekkel tágított meglepetés) még egyszer megtéveszti a hallgatót, mielőtt a teljes zenekar diadalmas G-dúr fanfárral zárja a szimfóniát.',
      laymanGuide:
        'Pörgős, sziporkázó zárótétel, amelyben a fődallam szélsebesen szalad körbe a hegedűkön és fafúvósokon. A legvégén Haydn még egy utolsó tréfát is elsüt: hirtelen elhalkul és ismeretlen hangnembe kanyarodik a zene, majd hatalmas, örömteli fináléban zárja le a szimfóniát.',
      listeningFocus: [
        'A fürge, pattogó 2/4-es főtéma visszatérései a szonátarondó ívén',
        'A viharos kidolgozás sűrű vonós- és üstdob-párbeszédei',
        'Az utolsó pillanatban érkező halk harmóniai meglepetés és a diadalmas G-dúr zárás',
      ],
      relatedConceptIds: [
        'node-sonata-form-architecture',
        'node-symphonic-tempo-dramaturgy',
      ],
    },
  ],
  recordings: [
    {
      id: 'haydn-sym94-fischer',
      performerIds: ['adam-fischer'],
      performerSummary: 'Fischer Ádám',
      ensembleOrInstrument: 'Danish Chamber Orchestra',
      recordingYear: 2019,
      labelOrVenue: 'Naxos Music',
      youtubeVideoId: 'IXw5l7lFapY',
      totalDurationSec: 1441,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'haydn94-mvt1', startSec: 0, endSec: 540 },
        { sectionId: 'haydn94-mvt2', startSec: 540, endSec: 866 },
        { sectionId: 'haydn94-mvt3', startSec: 866, endSec: 1133 },
        { sectionId: 'haydn94-mvt4', startSec: 1133, endSec: 1441 },
      ],
      interpretationCharacter:
        'Szellemes, áttetsző, retorikailag éles kontúrú kamarazenekari Haydn-olvasat, amely minden dinamikai tréfát és fafúvós-párbeszédet kristálytisztán emel ki.',
      recommendedFor:
        'Ideális első meghallgatáshoz: Fischer Ádám világhírű Haydn-specialista, aki tökéletes arányérzékkel és humorral szólaltatja meg a londoni szimfóniát.',
      embedVerified: true,
      embedRestricted: false,
    },
    {
      id: 'haydn-sym94-nelsons',
      performerIds: ['andris-nelsons'],
      performerSummary: 'Andris Nelsons',
      ensembleOrInstrument: 'Lucerne Festival Orchestra',
      recordingYear: 2017,
      labelOrVenue: 'DW Classical Music / Luzern',
      youtubeVideoId: 'Pb4nRgwQ5Jk',
      totalDurationSec: 1484,
      timingSource: 'youtube-chapters',
      sectionTimings: [
        { sectionId: 'haydn94-mvt1', startSec: 0, endSec: 535 },
        { sectionId: 'haydn94-mvt2', startSec: 535, endSec: 932 },
        { sectionId: 'haydn94-mvt3', startSec: 932, endSec: 1230 },
        { sectionId: 'haydn94-mvt4', startSec: 1230, endSec: 1484 },
      ],
      interpretationCharacter:
        'Gazdag, meleg fesztiválzenekari hangzás, szélesebb lélegzetű Andante-variációk és grandiózus szimfonikus lendület élő koncerten.',
      recommendedFor:
        'Remek A/B pár Fischer Ádám mellé: különösen a II. tétel variációinál hallható, mennyivel nyugodtabb, szélesebb tempót és dúsabb zenekari tónust választ Nelsons.',
      embedVerified: true,
      embedRestricted: false,
    },
  ],
  knowledgeNodeIds: [
    'node-classical-surprise-variation',
    'node-sonata-slow-intro',
    'node-sonata-form-architecture',
    'node-symphonic-tempo-dramaturgy',
  ],
  citationIds: ['landon-1976', 'rosen-1977'],
};
