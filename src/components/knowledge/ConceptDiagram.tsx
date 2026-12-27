import type { ReactElement } from 'react';

export type ConceptDiagramId =
  | 'sonata-architecture'
  | 'fugue-polyphony'
  | 'bartok-arch-form'
  | 'passacaglia-ostinato'
  | 'meter-grouping'
  | 'modal-mixture-chords'
  | 'goldberg-canon-matrix'
  | 'antiphonal-stage'
  | 'ancient-diatonic-lyre'
  | 'notre-dame-organum-layers'
  | 'baroque-ritornello-map'
  | 'tritone-axis-symmetry'
  | 'sacre-additive-rhythm'
  | 'dies-irae-lineage-motif'
  | 'concerto-double-exposition'
  | 'program-music-leitmotif-arc'
  | 'timbre-harmony-night-spectrum';

export interface ConceptDiagramMeta {
  readonly id: ConceptDiagramId;
  readonly kicker: string;
  readonly title: string;
  readonly ariaLabel: string;
  readonly caption: string;
}

export const CONCEPT_DIAGRAM_MAP: Readonly<Record<string, ConceptDiagramId>> = {
  // 1. Sonata Theory timeline
  'node-sonata-form-architecture': 'sonata-architecture',
  'node-sonata-slow-intro': 'sonata-architecture',
  'node-double-function-sonata': 'sonata-architecture',

  // 2. 4-voice fugue polyphony
  'node-fugue-architecture': 'fugue-polyphony',
  'node-double-fugue-permutation': 'fugue-polyphony',
  'node-magnificat-five-voice-polyphony': 'fugue-polyphony',

  // 3. Bartok symmetric arch form
  'node-arch-form-bartok': 'bartok-arch-form',
  'node-chorale-cantata-wachet-auf': 'bartok-arch-form',

  // 4. Passacaglia bass ostinato + variation arches
  'node-passacaglia-ostinato': 'passacaglia-ostinato',
  'node-symphonic-passacaglia-variation': 'passacaglia-ostinato',
  'node-chaconne-vs-passacaglia': 'passacaglia-ostinato',
  'node-carol-ostinato-shchedryk': 'passacaglia-ostinato',

  // 5. Meter matrix + Hemiola
  'node-hemiola-polyrhythm': 'meter-grouping',

  // 6. Modal mixture + altered subdominants
  'node-neapolitan-picardy': 'modal-mixture-chords',
  'node-modal-scales-phrygian-acoustic': 'modal-mixture-chords',
  'node-third-relations-pedal': 'modal-mixture-chords',

  // 7. Goldberg 10x3 canon matrix
  'node-goldberg-canon-architecture': 'goldberg-canon-matrix',
  'node-canon-quodlibet-french-overture': 'goldberg-canon-matrix',

  // 8. Antiphonal concert stage blueprint
  'node-antiphonal-spatial-orchestra': 'antiphonal-stage',
  'node-timbral-blend-stratification': 'antiphonal-stage',
  'node-concerto-grosso-pastorale': 'antiphonal-stage',

  // 9. Wave 37: Ancient Mesopotamian 7-string diatonic lyre tuning
  'node-cuneiform-diatonic-tuning': 'ancient-diatonic-lyre',
  'node-ancient-modal-notation': 'ancient-diatonic-lyre',

  // 10. Wave 37: 4-voice Notre-Dame organum & rhythmic modes
  'node-notre-dame-organum': 'notre-dame-organum-layers',
  'node-ars-nova-isorhythm': 'notre-dame-organum-layers',
  'node-hildegard-visionary-monophony': 'notre-dame-organum-layers',

  // 11. Wave 37: Baroque ritornello vs. modulating solo episodes
  'node-baroque-ritornello-program-music': 'baroque-ritornello-map',
  'node-clarino-baroque-trumpet-telemann': 'baroque-ritornello-map',

  // 12. Wave 37: Tritone symmetry (6 semitones), Bartok polar axis & diabolus in musica
  'node-chromaticism-enharmony-tritone': 'tritone-axis-symmetry',
  'node-axis-system-chromatic-diatonic': 'tritone-axis-symmetry',
  'node-tristan-chord-chromaticism': 'tritone-axis-symmetry',

  // 13. Wave 37: Constant division grid vs. shifted asymmetrical grouping (Stravinsky -> Metal)
  'node-polyrhythm-ostinato-sacre': 'sacre-additive-rhythm',
  'node-orff-elemental-ostinato': 'sacre-additive-rhythm',
  'node-bolero-ostinato-crescendo': 'sacre-additive-rhythm',

  // 14. Wave 37: 700-year Dies irae 4-note contour lineage
  'node-danse-macabre-dies-irae': 'dies-irae-lineage-motif',
  'node-goliard-carmina-burana': 'dies-irae-lineage-motif',
  'node-russian-bell-prelude-rachmaninoff': 'dies-irae-lineage-motif',

  // 15. Wave 42: Classical Concerto double exposition & solo cadenza dramatic arc
  'node-concerto-double-exposition-cadenza': 'concerto-double-exposition',
  'node-virtuosity-soloist-individualism': 'concerto-double-exposition',

  // 16. Wave 43: Symphonic Storytelling evolution (Program Music -> Film Leitmotif -> Adaptive Game Music)
  'node-program-vs-absolute-music': 'program-music-leitmotif-arc',
  'node-film-leitmotif-adaptive-scoring': 'program-music-leitmotif-arc',

  // 17. Wave 44: Night, Nature & Timbre Spectrum (Functional Harmony -> Impressionist Cloud -> 20-21st c. Soundscape)
  'node-impressionist-timbre-whole-tone': 'timbre-harmony-night-spectrum',
  'node-ambient-soundscape-active-listening': 'timbre-harmony-night-spectrum',
  'node-basel-1936-night-music': 'timbre-harmony-night-spectrum',
};

const DIAGRAM_META: Readonly<Record<ConceptDiagramId, ConceptDiagramMeta>> = {
  'sonata-architecture': {
    id: 'sonata-architecture',
    kicker: 'Formai alaprajz',
    title: 'A szonátaforma idővonala és tonalitási íve',
    ariaLabel:
      'A szonátaforma felépítése: Expozíció (főtéma, átvezetés, mediális cezúra, melléktéma az V. vagy III. fokon, zárótéma), Kidolgozás, Repríz (melléktéma feloldása a tonikán) és Kóda.',
    caption:
      'A melléktéma (S) expozíciós feszültsége (V vagy III) a reprízben a tonikára (I) oldódik fel, a mediális cezúra (MC) és a lényegi szerkezeti zárlat (ESC) mentén.',
  },
  'fugue-polyphony': {
    id: 'fugue-polyphony',
    kicker: 'Polifonikus szerkezet',
    title: 'Négyszólamú fúga: Dux, Comes, kontraszubjektum és stretto',
    ariaLabel:
      'Négyszólamú fúga szólamtérképe (Szoprán, Alt, Tenor, Basszus): lépcsőzetes Dux és Comes belépések kontraszubjektummal, közjáték epizód és sűrített stretto finálé.',
    caption:
      'Az expozíció lépcsőzetes Dux (I) és Comes (V) belépéseit állandó kontraszubjektum (CS) kíséri, a moduláló közjáték után pedig a stretto egymásra torlódó belépései hozzák el a csúcspontot.',
  },
  'bartok-arch-form': {
    id: 'bartok-arch-form',
    kicker: 'Szimmetria és arány',
    title: 'Ötszakaszos hídforma (A - B - C - B\' - A\') és aranymetszés',
    ariaLabel:
      'Tükörszimmetrikus ötszakaszos hídforma: A, B, középponti C tengelypont, B vessző és A vessző visszatérése, összekötő szimmetriaívekkel és 0.618-as aranymetszési jelölővel.',
    caption:
      'A középső C tengelypont körül a keretszakaszok (A <-> A\' és B <-> B\') tükörszimmetrikusan rendeződnek, míg a drámai súlypont gyakran a 0.618-as aranymetszési arányhoz illeszkedik.',
  },
  'passacaglia-ostinato': {
    id: 'passacaglia-ostinato',
    kicker: 'Variációs építészet',
    title: 'Passacaglia: ismétlődő 8 ütemes basszus-ostinato és növekvő variációk',
    ariaLabel:
      'Kétszintű passacaglia ábra: alul ismétlődő 8 ütemes ostinato basszustömbök (I - V - I), felettük emelkedő variációs ívek az alaptól a sűrítésen és módusváltáson át a finálé csúcspontjáig.',
    caption:
      'A 8 ütemes basszusváz (I -> ... -> V -> I) adja a mű alappillérét, miközben egyes variációkban felső szólamokba is vándorolhat vagy módust válthat, a variációs ívek pedig a fináléig emelkednek.',
  },
  'meter-grouping': {
    id: 'meter-grouping',
    kicker: 'Metrum és ritmus',
    title: 'Egyszerű és összetett ütemek rendszere, valamint a hemiola',
    ariaLabel:
      'Kétszer háromoszlopos ütemmutató táblázat (egyszerű ütemek: 2/4, 3/4, 4/4 kettes osztással; összetett ütemek: 6/8, 9/8, 12/8 hármas osztással) és alatta a 3x2 kontra 2x3 hemiola hangsúlykapcsai.',
    caption:
      'Az egyszerű ütemek páros (2-es), az összetett ütemek pontozott hármas (3-as) lüktetésre épülnek; a hemiola hat nyolcadot egyszerre 2x3 és 3x2 hangsúlycsoportként feszít egymásnak.',
  },
  'modal-mixture-chords': {
    id: 'modal-mixture-chords',
    kicker: 'Harmóniai szólamvezetés',
    title: 'Névrokon kölcsönzés, alterált szubdominánsok és félhangos irányhangok',
    ariaLabel:
      'Harmóniai térkép: névrokon dúr/moll kölcsönzés (bVI, bIII, iv) és alterált szubdominánsok (N6 nápolyi szext és bővített szext akkordok) le és fi ellentétes félhangos iránynyilaival a domináns V, majd az I és a picardiai terc felé.',
    caption:
      'A névrokon (azonos tonikájú) kölcsönzések és az alterált szubdominánsok (N6, bővített szext) ellentétes félhanglépésekkel (le -> sol, fi -> sol) feszítik ki a dominánst, amely az I. fokra vagy picardiai tercre oldódik.',
  },
  'goldberg-canon-matrix': {
    id: 'goldberg-canon-matrix',
    kicker: 'Ciklus-architektúra',
    title: 'Goldberg-variációk (BWV 988): 10 x 3 variációs és kánon-mátrix',
    ariaLabel:
      'A Goldberg-variációk 10 oszlopos mátrixa: nyitó Ária, tíz hármas variációcsoport (minden 3. variáció kánon prímről nónáig, a 16. Francia nyitány felezőpont, a 30. Quodlibet) és záró Ária da Capo.',
    caption:
      'A nyitó és záró Ária keretében tíz hármas egység áll: minden harmadik tétel kánon (3-tól 27-ig prímtől nónáig), a 16. Francia nyitány nyitja a második félidőt, a 30. Quodlibet pedig népdalokkal zár.',
  },
  'antiphonal-stage': {
    id: 'antiphonal-stage',
    kicker: 'Térakusztikai alaprajz',
    title: 'Antifonális színpadi elrendezés: két vonóskar és központi tengely',
    ariaLabel:
      'Koncertszínpad felülnézeti alaprajza: bal oldalon az I. vonóskar, jobb oldalon a II. vonóskar szemben áll egymással, középen az üstdob, ütőhangszerek, zongora, hárfa és cseleszta tengelye felett kétirányú akusztikai párbeszédívekkel.',
    caption:
      'A két egymással szembe fordított vonóskar (Bal és Jobb) közvetlen térbeli párbeszédet folytat a középtengelyben elhelyezett ütőhangszerek, zongora, hárfa és cseleszta hangszínei felett.',
  },
  'ancient-diatonic-lyre': {
    id: 'ancient-diatonic-lyre',
    kicker: 'Ókori hangolás (Kr. e. 1400)',
    title: 'Mezopotámiai hétfokú diatonikus lírahangolás és kvint-kvart lánc',
    ariaLabel:
      'Hét húrból álló ókori babilóniai-hurrita lírahangolási ábra: a tiszta kvintek (3:2) és kvartok váltakozó lánca hét diatonikus fokot és két félhang-lépést alakít ki.',
    caption:
      'Az ugariti h.6 tábla akkád húrnevei tiszta kvint- és kvartlépések láncával már Kr. e. 1400 körül létrehozták a hétfokú diatonikus hangrendszert.',
  },
  'notre-dame-organum-layers': {
    id: 'notre-dame-organum-layers',
    kicker: 'Középkori katedrális-polifónia',
    title: 'Notre-Dame organum (1198): kitartott tenor-pillér és 3 ritmikus szólam',
    ariaLabel:
      'Négyszólamú Notre-Dame organum metszeti ábrája: legalul egyetlen elnyújtott gregorián tenor-orgonapont, felette a Duplum, Triplum és Quadruplum gyors, hármas ritmikus móduszú szólamai.',
    caption:
      'Pérotin négyszólamú művében a mély gregorián tenor hatalmas kőpillérként tartja az alapot, miközben felette három fürge szólam fonódik össze a székesegyház utózengésében.',
  },
  'baroque-ritornello-map': {
    id: 'baroque-ritornello-map',
    kicker: 'Barokk versenymű-szerkezet',
    title: 'Ritornell-forma: visszatérő zenekari tutti és moduláló szólóepizódok',
    ariaLabel:
      'Barokk ritornell-forma folyamatábrája: R1 Tutti (I), S1 Szóló (I -> V), R2 Tutti (V), S2 Szóló (V -> vi), R3 Tutti (vi), S3 Szóló (vi -> I) és R4 Záró Tutti (I).',
    caption:
      'A karakteres zenekari refrén (Ritornell) különböző hangnemekben tér vissza (I -> V -> vi -> I), miközben a virtuóz szólóepizódok hidat vernek az egyes hangnemi pillérek között.',
  },
  'tritone-axis-symmetry': {
    id: 'tritone-axis-symmetry',
    kicker: 'Szimmetria és feszültség',
    title: 'A tritonusz (6 félhang) mint az oktáv felezője: tengelyrendszer és diabolus in musica',
    ariaLabel:
      'Tizenkét fokú kromatikus körábra: a 12 félhangos kör pontos átmérőjén szemben álló A - Esz és C - Fisz tritonusz-tengelyek, amelyek Bartók poláris rendszerét és a rock/metál feszültségét is hordozzák.',
    caption:
      'A tritonusz pontosan kettévágja a 12 félhangos oktávot (6 + 6): ebből nő ki Bartók A-Esz poláris tengelyrendszere, Liszt és Wagner kromatikája, valamint a heavy metal baljós riffvilága.',
  },
  'sacre-additive-rhythm': {
    id: 'sacre-additive-rhythm',
    kicker: '20-21. századi ritmusmotor',
    title: 'Állandó nyolcad-osztás feletti aszimmetrikus hangsúlyok (Sztravinszkij -> Metál)',
    ariaLabel:
      'Kétsoros ritmusábra: alul egyenletes, folyamatosan zakatoló nyolcad-osztásréteg (down-bow / downpicking), felül szabálytalanul eltolt 3 + 2 + 3 + 2 + 5 hangsúlycsoportok.',
    caption:
      'A gyors osztásréteg (lefelé vonózott vonósok vagy tenyértompított lefelé pengetés) gépiesen egyenletes marad, miközben a hangsúlyok aszimmetrikus blokkokban ugrálnak felette.',
  },
  'dies-irae-lineage-motif': {
    id: 'dies-irae-lineage-motif',
    kicker: '700 éves motívum-ív',
    title: 'A Dies irae 4 hangos magja (F - E - F - D): középkortól a romantikáig',
    ariaLabel:
      'Négyhangos gregorián Dies irae dallamkontúr (F - E - F - D) idővonallal: 13. századi szekvencia és 1399-es haláltánc, 1849 Liszt Totentanz variációk, 1892 Rahmanyinov harang-prelűd.',
    caption:
      'Egyetlen ereszkedő négyhangos középkori gyászmotívum hét évszázadon át kísért: a pestiskor haláltáncától Liszt démoni zongoraversenyéig és Rahmanyinov komor harangjaiig.',
  },
  'concerto-double-exposition': {
    id: 'concerto-double-exposition',
    kicker: 'Versenymű-dramaturgia',
    title: 'Kettős expozíció és a magányos szólókadencia íve (Egyén vs. Zenekar)',
    ariaLabel:
      'A klasszikus versenymű első tételének drámai íve: Zenekari expozíció (Tutti), Szólista belépése (Kettős expozíció), Kidolgozás (Párbeszéd), Repríz, Kadencia (I6/4 megállás, a zenekar elhallgat, az individuum egyedül beszél), majd Záró tutti.',
    caption:
      'A klasszikus versenyműben a zenekari expozíciót a szólista önálló expozíciója követi, majd a repríz I6/4 akkordján elhallgat a zenekar: a kadenciában az egyén egyedül, trilla-jelzéssel hívja vissza a záró tuttit.',
  },
  'program-music-leitmotif-arc': {
    id: 'program-music-leitmotif-arc',
    kicker: 'Szimfonikus mesemondás (1830 - 2026)',
    title: 'Programzenétől a filmzenei vezérmotívumig és az adaptív játékzenéig',
    ariaLabel:
      'Háromszintű fejlődési ábra: 1. Programzene (1830 - 1895, Berlioz, Smetana, Richard Strauss): lineáris idővonal visszatérő idée fixe csomópontokkal; 2. Szimfonikus filmzene (1935 - 2014, Wagner, Holst, John Williams, Shore, Zimmer): párhuzamos Hős, Birodalom és Végzet vezérmotívum-sávok találkozása; 3. Adaptív játékzene (2012 - 2026, Wintory, Kondo, Uematsu): a játékos döntéseire valós időben elágazó Felfedezés, Konfliktus és Katarzis zenekari rétegek.',
    caption:
      'Három korszak szimfonikus dramaturgiája: a lineáris programzenei idővonaltól (idée fixe) a párhuzamos mozis vezérmotívum-hálón (Leitmotiv) át a játékos döntéseire reagáló, moduláris adaptív zenekarig.',
  },
  'timbre-harmony-night-spectrum': {
    id: 'timbre-harmony-night-spectrum',
    kicker: 'Hangszín-harmónia és hangtáj (1787 - 2026)',
    title:
      'A funkcionális harmónia-nyíltól az impresszionista színfelhőig és a 21. századi csendig',
    ariaLabel:
      'Háromszintű összehasonlító ábra: 1. Klasszikus funkcionális harmónia-nyíl (I -> IV -> V7 -> I, irányított feszültség-feloldás, Mozart és Schubert); 2. Impresszionista hangszín-felhő (egészhangú és pentaton skála, párhuzamos akkordok, felhangpedál, Satie és Debussy); 3. 20 - 21. századi éjszakai spektrum és hangtáj (Bartók 1936 xilofon, üstdob-glissando, celesta -> Brian Eno, R. Murray Schafer, Max Richter csend- és hangtáj-tere).',
    caption:
      'Három zenei térszemlélet: a célba tartó klasszikus kadencia-nyíltól (I -> IV -> V7 -> I) a súlytalan impresszionista hangszín-felhőn (Satie, Debussy) át Bartók éjszakai spektrumáig és a 21. századi hangtáj-ökológiáig.',
  },
};

export function hasConceptDiagram(conceptId: string): boolean {
  return conceptId in CONCEPT_DIAGRAM_MAP;
}

export function getConceptDiagramId(
  conceptId: string,
): ConceptDiagramId | null {
  return CONCEPT_DIAGRAM_MAP[conceptId] ?? null;
}

function renderSonataDiagram(): ReactElement {
  return (
    <>
      <defs>
        <marker
          id="v29-arrow-brass-sonata"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Dashed tonal resolution arc: S (V/III) -> S (I) */}
      <path
        d="M 154 70 Q 317 14 480 70"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        markerEnd="url(#v29-arrow-brass-sonata)"
      />
      <circle cx="154" cy="70" r="3" fill="var(--accent-brass)" />
      <rect
        x="202"
        y="16"
        width="234"
        height="20"
        rx="10"
        fill="var(--bg-surface-elevated)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="319"
        y="29.5"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Tonalitási feloldás: S (V / III) -&gt; S (I)
      </text>

      {/* EXPOZICIO group (x=20..252) */}
      <rect
        x="20"
        y="68"
        width="232"
        height="88"
        rx="8"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {/* P */}
      <rect
        x="26"
        y="76"
        width="44"
        height="72"
        rx="6"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
      />
      <text
        x="48"
        y="100"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-burgundy)"
      >
        P
      </text>
      <text
        x="48"
        y="116"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Főtéma
      </text>
      <text
        x="48"
        y="134"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--text-muted)"
      >
        [I]
      </text>

      {/* TR */}
      <rect
        x="75"
        y="80"
        width="30"
        height="64"
        rx="5"
        fill="var(--bg-surface-muted)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="90"
        y="108"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-secondary)"
      >
        TR
      </text>
      <text
        x="90"
        y="124"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        Átv.
      </text>

      {/* MC divider */}
      <line
        x1="112"
        y1="72"
        x2="112"
        y2="152"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <rect
        x="101"
        y="150"
        width="22"
        height="14"
        rx="4"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1"
      />
      <text
        x="112"
        y="160"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--accent-brass)"
      >
        MC
      </text>

      {/* S (V/III) */}
      <rect
        x="120"
        y="76"
        width="68"
        height="72"
        rx="6"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="154"
        y="100"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-brass)"
      >
        S
      </text>
      <text
        x="154"
        y="116"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Melléktéma
      </text>
      <text
        x="154"
        y="134"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        [V / III]
      </text>

      {/* EEC marker */}
      <line
        x1="194"
        y1="74"
        x2="194"
        y2="150"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <rect
        x="181"
        y="150"
        width="26"
        height="14"
        rx="4"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="194"
        y="160"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        EEC
      </text>

      {/* C */}
      <rect
        x="201"
        y="80"
        width="45"
        height="64"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="223.5"
        y="104"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        C
      </text>
      <text
        x="223.5"
        y="120"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Zárótéma
      </text>
      <text
        x="223.5"
        y="134"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        kodetta
      </text>

      {/* KIDOLGOZAS group (x=260..366) */}
      <rect
        x="260"
        y="68"
        width="106"
        height="88"
        rx="8"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.3"
        strokeDasharray="4 3"
      />
      <text
        x="313"
        y="94"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--lab-teal)"
      >
        Modulációk
      </text>
      <text
        x="313"
        y="114"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Motivikus munka
      </text>
      <text
        x="313"
        y="136"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--text-secondary)"
      >
        V előkészítés
      </text>

      {/* REPRIZ group (x=374..562) */}
      <rect
        x="374"
        y="68"
        width="188"
        height="88"
        rx="8"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {/* P */}
      <rect
        x="380"
        y="76"
        width="31"
        height="72"
        rx="6"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
      />
      <text
        x="395.5"
        y="108"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-burgundy)"
      >
        P
      </text>
      <text
        x="395.5"
        y="128"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--text-muted)"
      >
        [I]
      </text>

      {/* TR */}
      <rect
        x="415"
        y="80"
        width="21"
        height="64"
        rx="5"
        fill="var(--bg-surface-muted)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="425.5"
        y="116"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        TR
      </text>

      {/* MC */}
      <line
        x1="443"
        y1="72"
        x2="443"
        y2="152"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <rect
        x="432"
        y="150"
        width="22"
        height="14"
        rx="4"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1"
      />
      <text
        x="443"
        y="160"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--accent-brass)"
      >
        MC
      </text>

      {/* S [I] */}
      <rect
        x="450"
        y="76"
        width="60"
        height="72"
        rx="6"
        fill="var(--lab-emerald-soft)"
        stroke="var(--lab-emerald)"
        strokeWidth="1.4"
      />
      <text
        x="480"
        y="102"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--lab-emerald)"
      >
        S
      </text>
      <text
        x="480"
        y="118"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Melléktéma
      </text>
      <text
        x="480"
        y="134"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--lab-emerald)"
      >
        [I]
      </text>

      {/* ESC marker */}
      <line
        x1="516"
        y1="74"
        x2="516"
        y2="150"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <rect
        x="503"
        y="150"
        width="26"
        height="14"
        rx="4"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="516"
        y="160"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        ESC
      </text>

      {/* C [I] */}
      <rect
        x="522"
        y="80"
        width="34"
        height="64"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />
      <text
        x="539"
        y="108"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        C
      </text>
      <text
        x="539"
        y="126"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--text-muted)"
      >
        [I]
      </text>

      {/* KODA group (x=570..620) */}
      <rect
        x="570"
        y="68"
        width="50"
        height="88"
        rx="8"
        fill="var(--bg-surface-muted)"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
      />
      <text
        x="595"
        y="106"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Kóda
      </text>
      <text
        x="595"
        y="126"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        [I]
      </text>

      {/* Bottom macro section brackets */}
      <path
        d="M 22 172 L 22 178 L 250 178 L 250 172"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
      />
      <text
        x="136"
        y="193"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        EXPOZÍCIÓ
      </text>

      <path
        d="M 262 172 L 262 178 L 364 178 L 364 172"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
      />
      <text
        x="313"
        y="193"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--lab-teal)"
      >
        KIDOLGOZÁS
      </text>

      <path
        d="M 376 172 L 376 178 L 560 178 L 560 172"
        fill="none"
        stroke="var(--lab-emerald)"
        strokeWidth="1.2"
      />
      <text
        x="468"
        y="193"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        REPRÍZ
      </text>

      <path
        d="M 572 172 L 572 178 L 618 178 L 618 172"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.2"
      />
      <text
        x="595"
        y="193"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--accent-brass)"
      >
        KÓDA
      </text>

      <text
        x="320"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        MC: Mediális cezúra · EEC: Expozíciós zárlat · ESC: Szerkezeti zárlat
      </text>
    </>
  );
}

function renderFugueDiagram(): ReactElement {
  const lanes = [
    { label: 'Szoprán', y: 44 },
    { label: 'Alt', y: 82 },
    { label: 'Tenor', y: 120 },
    { label: 'Basszus', y: 158 },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Phase headers */}
      <text
        x="206"
        y="28"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        EXPOZÍCIÓ
      </text>
      <text
        x="392"
        y="28"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-secondary)"
      >
        KÖZJÁTÉK (EPIZÓD)
      </text>
      <text
        x="538"
        y="28"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--accent-burgundy)"
      >
        STRETTO FINÁLÉ
      </text>

      {/* Vertical phase dividers */}
      <line
        x1="330"
        y1="36"
        x2="330"
        y2="188"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <line
        x1="454"
        y1="36"
        x2="454"
        y2="188"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      {/* 4 horizontal voice lanes */}
      {lanes.map((lane) => (
        <g key={lane.label}>
          <text
            x="76"
            y={lane.y + 15}
            textAnchor="end"
            className="concept-svg-sub"
            fill="var(--text-secondary)"
          >
            {lane.label}
          </text>
          <line
            x1="86"
            y1={lane.y + 12}
            x2="616"
            y2={lane.y + 12}
            stroke="var(--border-subtle)"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Voice 1: Soprano */}
      <rect
        x="88"
        y="44"
        width="64"
        height="24"
        rx="5"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="120"
        y="59.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        Dux (I)
      </text>
      <rect
        x="156"
        y="46"
        width="60"
        height="20"
        rx="4"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
        strokeDasharray="4 2"
      />
      <text
        x="186"
        y="59"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        CS
      </text>
      <path
        d="M 222 56 Q 248 48 274 56 T 322 56"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.2"
      />

      {/* Voice 2: Alto */}
      <rect
        x="150"
        y="82"
        width="64"
        height="24"
        rx="5"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="182"
        y="97.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        Comes (V)
      </text>
      <rect
        x="218"
        y="84"
        width="56"
        height="20"
        rx="4"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
        strokeDasharray="4 2"
      />
      <text
        x="246"
        y="97"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        CS
      </text>
      <path
        d="M 280 94 Q 300 86 322 94"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.2"
      />

      {/* Voice 3: Tenor */}
      <rect
        x="210"
        y="120"
        width="60"
        height="24"
        rx="5"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="240"
        y="135.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        Dux (I)
      </text>
      <rect
        x="274"
        y="122"
        width="48"
        height="20"
        rx="4"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
        strokeDasharray="4 2"
      />
      <text
        x="298"
        y="135"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        CS
      </text>

      {/* Voice 4: Bass */}
      <rect
        x="262"
        y="158"
        width="62"
        height="24"
        rx="5"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="293"
        y="173.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        Comes (V)
      </text>

      {/* Episode: modulating sequences */}
      <rect
        x="340"
        y="46"
        width="104"
        height="134"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <path
        d="M 350 62 L 372 54 L 394 64 L 416 56 L 436 66"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.5"
      />
      <path
        d="M 350 98 L 372 90 L 394 100 L 416 92 L 436 102"
        fill="none"
        stroke="var(--text-secondary)"
        strokeWidth="1.3"
      />
      <path
        d="M 350 134 L 372 142 L 394 132 L 416 140 L 436 130"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.3"
      />
      <text
        x="392"
        y="170"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        Szekvenciák · moduláció
      </text>

      {/* Stretto: compressed overlapping entries */}
      <rect
        x="464"
        y="44"
        width="64"
        height="24"
        rx="5"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="496"
        y="59.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        Dux
      </text>

      <rect
        x="490"
        y="82"
        width="64"
        height="24"
        rx="5"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="522"
        y="97.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        Comes
      </text>

      <rect
        x="518"
        y="120"
        width="64"
        height="24"
        rx="5"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="550"
        y="135.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        Dux
      </text>

      <rect
        x="546"
        y="158"
        width="66"
        height="24"
        rx="5"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="579"
        y="173.5"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        Comes (I)
      </text>

      {/* Legend */}
      <g transform="translate(88, 200)">
        <rect
          x="0"
          y="-8"
          width="12"
          height="10"
          rx="2"
          fill="var(--accent-burgundy-soft)"
          stroke="var(--accent-burgundy)"
          strokeWidth="1.2"
        />
        <text
          x="18"
          y="0.5"
          className="concept-svg-legend"
          fill="var(--text-secondary)"
        >
          Dux (I)
        </text>

        <rect
          x="80"
          y="-8"
          width="12"
          height="10"
          rx="2"
          fill="var(--accent-brass-soft)"
          stroke="var(--accent-brass)"
          strokeWidth="1.2"
        />
        <text
          x="98"
          y="0.5"
          className="concept-svg-legend"
          fill="var(--text-secondary)"
        >
          Comes (V)
        </text>

        <rect
          x="176"
          y="-8"
          width="12"
          height="10"
          rx="2"
          fill="var(--lab-teal-soft)"
          stroke="var(--lab-teal)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <text
          x="194"
          y="0.5"
          className="concept-svg-legend"
          fill="var(--text-secondary)"
        >
          Kontraszubjektum (CS)
        </text>

        <text
          x="352"
          y="0.5"
          className="concept-svg-legend"
          fill="var(--text-muted)"
        >
          Stretto: egymásba csúszó belépések
        </text>
      </g>
    </>
  );
}

function renderBartokArchDiagram(): ReactElement {
  return (
    <>
      <defs>
        <marker
          id="v29-arrow-brass-arch"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
        <marker
          id="v29-arrow-teal-arch"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--lab-teal)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Central vertical symmetry axis */}
      <line
        x1="320"
        y1="38"
        x2="320"
        y2="184"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />

      {/* Outer brass symmetry arch A <-> A' */}
      <path
        d="M 78 130 C 78 18, 562 18, 562 130"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.6"
        markerStart="url(#v29-arrow-brass-arch)"
        markerEnd="url(#v29-arrow-brass-arch)"
      />
      <rect
        x="244"
        y="16"
        width="152"
        height="20"
        rx="10"
        fill="var(--bg-surface-elevated)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="29.5"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Szimmetria: A &lt;-&gt; A&apos;
      </text>

      {/* Inner teal symmetry arch B <-> B' */}
      <path
        d="M 192 110 C 192 50, 448 50, 448 110"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.4"
        strokeDasharray="5 3"
        markerStart="url(#v29-arrow-teal-arch)"
        markerEnd="url(#v29-arrow-teal-arch)"
      />
      <rect
        x="278"
        y="46"
        width="84"
        height="18"
        rx="9"
        fill="var(--bg-surface-elevated)"
        stroke="var(--lab-teal)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="58.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        B &lt;-&gt; B&apos;
      </text>

      {/* Arch pillars: A, B, C, B', A' */}
      <rect
        x="36"
        y="134"
        width="84"
        height="44"
        rx="7"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="78"
        y="154"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-burgundy)"
      >
        A
      </text>
      <text
        x="78"
        y="169"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Keret (I.)
      </text>

      <rect
        x="150"
        y="112"
        width="84"
        height="66"
        rx="7"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.4"
      />
      <text
        x="192"
        y="140"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--lab-teal)"
      >
        B
      </text>
      <text
        x="192"
        y="158"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Belső ív (II.)
      </text>

      <rect
        x="264"
        y="80"
        width="112"
        height="98"
        rx="8"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.8"
      />
      <text
        x="320"
        y="114"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-brass)"
      >
        C
      </text>
      <text
        x="320"
        y="134"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Tengelypont
      </text>
      <text
        x="320"
        y="152"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Középső csúcspont
      </text>

      <rect
        x="406"
        y="112"
        width="84"
        height="66"
        rx="7"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.4"
      />
      <text
        x="448"
        y="140"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--lab-teal)"
      >
        B&apos;
      </text>
      <text
        x="448"
        y="158"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Visszatérés (IV.)
      </text>

      <rect
        x="520"
        y="134"
        width="84"
        height="44"
        rx="7"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.4"
      />
      <text
        x="562"
        y="154"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-burgundy)"
      >
        A&apos;
      </text>
      <text
        x="562"
        y="169"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Záró keret (V.)
      </text>

      {/* Flow arrows between piers */}
      <text x="135" y="159" textAnchor="middle" className="concept-svg-sub" fill="var(--text-muted)">
        -&gt;
      </text>
      <text x="249" y="148" textAnchor="middle" className="concept-svg-sub" fill="var(--text-muted)">
        -&gt;
      </text>
      <text x="391" y="148" textAnchor="middle" className="concept-svg-sub" fill="var(--text-muted)">
        -&gt;
      </text>
      <text x="505" y="159" textAnchor="middle" className="concept-svg-sub" fill="var(--text-muted)">
        -&gt;
      </text>

      {/* Golden-section (0.618) proportion base ruler */}
      <line
        x1="36"
        y1="194"
        x2="387"
        y2="194"
        stroke="var(--accent-brass)"
        strokeWidth="2.4"
      />
      <line
        x1="387"
        y1="194"
        x2="604"
        y2="194"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <polygon
        points="387,188 393,194 387,200 381,194"
        fill="var(--accent-brass)"
      />
      <text
        x="212"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--accent-brass)"
      >
        Aranymetszés (0.618) aránypont
      </text>
      <text
        x="496"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        0.382 lecsengés
      </text>
    </>
  );
}

function renderPassacagliaDiagram(): ReactElement {
  const tiers = [
    {
      x: 24,
      w: 136,
      peakY: 96,
      title: 'Var. 1-4',
      sub: '(alap)',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      textColor: 'var(--text-primary)',
    },
    {
      x: 172,
      w: 138,
      peakY: 74,
      title: 'Var. 5-12',
      sub: '(sűrítés)',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      textColor: 'var(--lab-teal)',
    },
    {
      x: 322,
      w: 138,
      peakY: 56,
      title: 'Var. 13-15',
      sub: '(módusváltás)',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      textColor: 'var(--accent-brass)',
    },
    {
      x: 472,
      w: 144,
      peakY: 36,
      title: 'Var. 16-20 / Finálé',
      sub: '(csúcspont)',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      textColor: 'var(--accent-burgundy)',
    },
  ];

  return (
    <>
      <defs>
        <marker
          id="v29-arrow-brass-pass"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Ascending intensity guideline */}
      <line
        x1="44"
        y1="82"
        x2="514"
        y2="24"
        stroke="var(--accent-brass)"
        strokeWidth="1.3"
        strokeDasharray="4 4"
        markerEnd="url(#v29-arrow-brass-pass)"
      />
      <text
        x="240"
        y="34"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Fokozódó ritmikai és polifonikus sűrítés
      </text>

      {/* Upper tier: ascending variation arches */}
      {tiers.map((tier) => {
        const cx = tier.x + tier.w / 2;
        const baseY = 140;
        const archPath = `M ${tier.x} ${baseY} Q ${cx} ${tier.peakY - 22} ${tier.x + tier.w} ${baseY} Z`;
        return (
          <g key={tier.title}>
            <path
              d={archPath}
              fill={tier.fill}
              stroke={tier.stroke}
              strokeWidth="1.4"
            />
            <text
              x={cx}
              y={Math.min(116, tier.peakY + 42)}
              textAnchor="middle"
              className="concept-svg-sub"
              fill={tier.textColor}
            >
              {tier.title}
            </text>
            <text
              x={cx}
              y={Math.min(131, tier.peakY + 57)}
              textAnchor="middle"
              className="concept-svg-micro"
              fill="var(--text-secondary)"
            >
              {tier.sub}
            </text>
          </g>
        );
      })}

      {/* Lower tier: solid repeating 8-bar bass ostinato foundation */}
      {tiers.map((tier, idx) => {
        const cx = tier.x + tier.w / 2;
        return (
          <g key={`ostinato-${idx}`}>
            <rect
              x={tier.x}
              y="150"
              width={tier.w}
              height="46"
              rx="6"
              fill="var(--bg-surface-muted)"
              stroke="var(--accent-brass)"
              strokeWidth="1.4"
            />
            <path
              d={`M ${tier.x + 14} 168 L ${tier.x + 34} 164 L ${tier.x + 54} 171 L ${tier.x + 76} 165 L ${tier.x + 98} 174 L ${tier.x + tier.w - 14} 168`}
              fill="none"
              stroke="var(--accent-brass)"
              strokeWidth="1.5"
            />
            <text
              x={cx}
              y="188"
              textAnchor="middle"
              className="concept-svg-mono"
              fill="var(--text-primary)"
            >
              I -&gt; ... -&gt; V -&gt; I
            </text>
          </g>
        );
      })}

      <text
        x="320"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Alsó réteg: változatlanul ismétlődő 8 ütemes ostinato basszus minden variációs kör alatt
      </text>
    </>
  );
}

function renderMeterGroupingDiagram(): ReactElement {
  const cols = [
    { label: 'Páros (2)', x: 174, simple: '2/4', compound: '6/8', beats: 2 },
    { label: 'Hármas (3)', x: 324, simple: '3/4', compound: '9/8', beats: 3 },
    { label: 'Négyes (4)', x: 474, simple: '4/4', compound: '12/8', beats: 4 },
  ];

  const hemiolaPulses = [196, 252, 308, 364, 420, 476];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Column headers */}
      {cols.map((col) => (
        <text
          key={col.label}
          x={col.x + 69}
          y="27"
          textAnchor="middle"
          className="concept-svg-heading"
          fill="var(--text-secondary)"
        >
          {col.label}
        </text>
      ))}

      {/* Row 1 label: Egyszeru utemek */}
      <rect
        x="20"
        y="36"
        width="144"
        height="46"
        rx="6"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <text
        x="92"
        y="56"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Egyszerű ütemek
      </text>
      <text
        x="92"
        y="72"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        2-es ütemrész-osztás
      </text>

      {/* Row 2 label: Osszetett utemek */}
      <rect
        x="20"
        y="90"
        width="144"
        height="46"
        rx="6"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <text
        x="92"
        y="110"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Összetett ütemek
      </text>
      <text
        x="92"
        y="126"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        3-as pontozott osztás
      </text>

      {/* 2x3 matrix cells */}
      {cols.map((col) => {
        const simpleGroupWidth = col.beats === 4 ? 26 : 34;
        const simpleStartX =
          col.x + 70 - (col.beats * simpleGroupWidth) / 2 + 12;
        const compoundGroupWidth = col.beats === 4 ? 28 : 38;
        const compoundStartX =
          col.x + 70 - (col.beats * compoundGroupWidth) / 2 + 12;

        return (
          <g key={col.simple}>
            {/* Simple cell */}
            <rect
              x={col.x}
              y="36"
              width="138"
              height="46"
              rx="6"
              fill="var(--lab-teal-soft)"
              stroke="var(--lab-teal)"
              strokeWidth="1.2"
            />
            <text
              x={col.x + 18}
              y="63"
              textAnchor="middle"
              className="concept-svg-code"
              fill="var(--lab-teal)"
            >
              {col.simple}
            </text>
            {Array.from({ length: col.beats }).map((_, beatIdx) => {
              const bx = simpleStartX + beatIdx * simpleGroupWidth;
              return (
                <g key={`s-${col.simple}-${beatIdx}`}>
                  <line
                    x1={bx + 2}
                    y1="52"
                    x2={bx + 14}
                    y2="52"
                    stroke="var(--lab-teal)"
                    strokeWidth="2"
                  />
                  <circle cx={bx + 4} cy="64" r="3" fill="var(--text-primary)" />
                  <circle cx={bx + 13} cy="64" r="2.3" fill="var(--text-muted)" />
                </g>
              );
            })}

            {/* Compound cell */}
            <rect
              x={col.x}
              y="90"
              width="138"
              height="46"
              rx="6"
              fill="var(--accent-brass-soft)"
              stroke="var(--accent-brass)"
              strokeWidth="1.2"
            />
            <text
              x={col.x + 20}
              y="117"
              textAnchor="middle"
              className="concept-svg-code"
              fill="var(--accent-brass)"
            >
              {col.compound}
            </text>
            {Array.from({ length: col.beats }).map((_, beatIdx) => {
              const bx = compoundStartX + beatIdx * compoundGroupWidth;
              return (
                <g key={`c-${col.compound}-${beatIdx}`}>
                  <line
                    x1={bx}
                    y1="106"
                    x2={bx + 18}
                    y2="106"
                    stroke="var(--accent-brass)"
                    strokeWidth="2"
                  />
                  <circle cx={bx + 2} cy="118" r="2.8" fill="var(--text-primary)" />
                  <circle cx={bx + 9} cy="118" r="2.1" fill="var(--text-muted)" />
                  <circle cx={bx + 16} cy="118" r="2.1" fill="var(--text-muted)" />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Hemiola accent bracket panel */}
      <rect
        x="20"
        y="146"
        width="592"
        height="66"
        rx="8"
        fill="var(--bg-surface)"
        stroke="var(--brass-hairline)"
        strokeWidth="1.1"
      />
      <text
        x="34"
        y="174"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        Hemiola
      </text>
      <text
        x="34"
        y="191"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        3x2 vs. 2x3
      </text>

      {/* Upper 2x3 brackets (6/8) */}
      <path
        d="M 188 164 L 188 156 L 316 156 L 316 164"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
      />
      <path
        d="M 356 164 L 356 156 L 484 156 L 484 164"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
      />

      {/* 6 pulse circles */}
      {hemiolaPulses.map((px, idx) => {
        const isTwoByThreeAccent = idx === 0 || idx === 3;
        const isThreeByTwoAccent = idx === 0 || idx === 2 || idx === 4;
        return (
          <g key={px}>
            <circle
              cx={px}
              cy="179"
              r={isTwoByThreeAccent || isThreeByTwoAccent ? 9.5 : 8}
              fill={
                idx === 0
                  ? 'var(--accent-brass-soft)'
                  : isThreeByTwoAccent
                    ? 'var(--accent-burgundy-soft)'
                    : 'var(--bg-surface-elevated)'
              }
              stroke={
                isTwoByThreeAccent
                  ? 'var(--accent-brass)'
                  : isThreeByTwoAccent
                    ? 'var(--accent-burgundy)'
                    : 'var(--border-strong)'
              }
              strokeWidth="1.3"
            />
            <text
              x={px}
              y="182.5"
              textAnchor="middle"
              className="concept-svg-mono"
              fill="var(--text-primary)"
            >
              {idx + 1}
            </text>
          </g>
        );
      })}

      {/* Lower 3x2 brackets (3/4 hemiola) */}
      <path
        d="M 188 194 L 188 202 L 260 202 L 260 194"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.5"
      />
      <path
        d="M 300 194 L 300 202 L 372 202 L 372 194"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.5"
      />
      <path
        d="M 412 194 L 412 202 L 484 202 L 484 194"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.5"
      />

      {/* Right Hemiola legend */}
      <text
        x="512"
        y="170"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        2 x 3 (6/8)
      </text>
      <text
        x="512"
        y="196"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        3 x 2 (3/4)
      </text>
    </>
  );
}

function renderModalMixtureDiagram(): ReactElement {
  return (
    <>
      <defs>
        <marker
          id="v29-arrow-teal-modal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--lab-teal)" />
        </marker>
        <marker
          id="v29-arrow-burgundy-modal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-burgundy)" />
        </marker>
        <marker
          id="v29-arrow-brass-modal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
        <marker
          id="v29-arrow-emerald-modal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--lab-emerald)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Left top box: Nevrokon dur/moll kolcsonzes */}
      <rect
        x="22"
        y="22"
        width="184"
        height="80"
        rx="8"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.3"
      />
      <text
        x="114"
        y="40"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--lab-teal)"
      >
        Névrokon dúr/moll kölcsönzés
      </text>
      <text
        x="114"
        y="54"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        Azonos tonikájú mollból
      </text>

      <rect
        x="34"
        y="64"
        width="48"
        height="26"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--lab-teal)"
        strokeWidth="1"
      />
      <text
        x="58"
        y="81"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        bVI
      </text>

      <rect
        x="90"
        y="64"
        width="48"
        height="26"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--lab-teal)"
        strokeWidth="1"
      />
      <text
        x="114"
        y="81"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        bIII
      </text>

      <rect
        x="146"
        y="64"
        width="48"
        height="26"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--lab-teal)"
        strokeWidth="1"
      />
      <text
        x="170"
        y="81"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        iv
      </text>

      {/* Left bottom box: Alteralt szubdominansok */}
      <rect
        x="22"
        y="114"
        width="184"
        height="82"
        rx="8"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.3"
      />
      <text
        x="114"
        y="133"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-burgundy)"
      >
        Alterált szubdominánsok
      </text>

      <rect
        x="32"
        y="144"
        width="76"
        height="40"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1"
      />
      <text
        x="70"
        y="162"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--text-primary)"
      >
        N6 (bII6)
      </text>
      <text
        x="70"
        y="176"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        Nápolyi szext
      </text>

      <rect
        x="116"
        y="144"
        width="80"
        height="40"
        rx="5"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1"
      />
      <text
        x="156"
        y="162"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Bőv. szext
      </text>
      <text
        x="156"
        y="176"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        It+6 / Ger+6
      </text>

      {/* Voice-leading arrows from left boxes to Dominant V */}
      <path
        d="M 208 62 Q 286 58 370 86"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        markerEnd="url(#v29-arrow-teal-modal)"
      />
      <text
        x="290"
        y="56"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        Színváltó előkészítés
      </text>

      {/* Opposing semitone arrows: le -> sol (down), fi -> sol (up) */}
      <path
        d="M 210 126 Q 290 126 370 132"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.9"
        markerEnd="url(#v29-arrow-burgundy-modal)"
      />
      <rect
        x="236"
        y="108"
        width="106"
        height="18"
        rx="9"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1"
      />
      <text
        x="289"
        y="120"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-burgundy)"
      >
        le (b6) -&gt; sol (5)
      </text>

      <path
        d="M 210 176 Q 290 176 370 156"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.9"
        markerEnd="url(#v29-arrow-brass-modal)"
      />
      <rect
        x="236"
        y="174"
        width="106"
        height="18"
        rx="9"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1"
      />
      <text
        x="289"
        y="186"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--accent-brass)"
      >
        fi (#4) -&gt; sol (5)
      </text>

      <text
        x="289"
        y="153"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Ellentétes félhangok
      </text>

      {/* Dominant V */}
      <rect
        x="376"
        y="62"
        width="90"
        height="120"
        rx="8"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.6"
      />
      <text
        x="421"
        y="106"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--accent-brass)"
      >
        V
      </text>
      <text
        x="421"
        y="126"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Domináns
      </text>
      <text
        x="421"
        y="146"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--text-secondary)"
      >
        sol - ti - re
      </text>

      {/* Resolution arrow V -> I */}
      <line
        x1="468"
        y1="122"
        x2="500"
        y2="122"
        stroke="var(--lab-emerald)"
        strokeWidth="2"
        markerEnd="url(#v29-arrow-emerald-modal)"
      />

      {/* Tonic I / Picardiai terc */}
      <rect
        x="506"
        y="62"
        width="112"
        height="120"
        rx="8"
        fill="var(--lab-emerald-soft)"
        stroke="var(--lab-emerald)"
        strokeWidth="1.6"
      />
      <text
        x="562"
        y="102"
        textAnchor="middle"
        className="concept-svg-code"
        fill="var(--lab-emerald)"
      >
        I
      </text>
      <text
        x="562"
        y="122"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Picardiai terc
      </text>
      <text
        x="562"
        y="142"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Mollból dúr zárlat
      </text>
      <text
        x="562"
        y="158"
        textAnchor="middle"
        className="concept-svg-mono"
        fill="var(--lab-emerald)"
      >
        (do - mi - sol)
      </text>

      <text
        x="320"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        A kromatikus irányhangok (le és fi) félhangos ollóként fogják közre a domináns alaphangját (sol)
      </text>
    </>
  );
}

function renderGoldbergMatrixDiagram(): ReactElement {
  const columns = Array.from({ length: 10 }, (_, idx) => {
    const base = idx * 3;
    const isSecondHalf = idx >= 5;
    const x = isSecondHalf ? 314 + (idx - 5) * 46 : 68 + idx * 46;
    const canonNames = [
      '1.',
      '2.',
      '3.',
      '4.',
      '5.[g]',
      '6.',
      '7.[g]',
      '8.',
      '9.',
      'Quodl.',
    ];
    return {
      groupIndex: idx + 1,
      x,
      v1: base + 1,
      v2: base + 2,
      v3: base + 3,
      canonTag: canonNames[idx] ?? '',
    };
  });

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Top header */}
      <text
        x="182"
        y="27"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        I. rész (Var. 1-15)
      </text>
      <rect
        x="248"
        y="14"
        width="124"
        height="18"
        rx="9"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1"
      />
      <text
        x="310"
        y="26"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--lab-teal)"
      >
        16: Francia nyitány
      </text>
      <text
        x="456"
        y="27"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--text-primary)"
      >
        II. rész (Var. 16-30)
      </text>

      {/* Left Aria frame */}
      <rect
        x="18"
        y="40"
        width="42"
        height="140"
        rx="7"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="39"
        y="104"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-brass)"
      >
        Ária
      </text>
      <text
        x="39"
        y="120"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        G-dúr
      </text>

      {/* Midpoint vertical divider before Var. 16 */}
      <line
        x1="304"
        y1="36"
        x2="304"
        y2="184"
        stroke="var(--lab-teal)"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />

      {/* 10 x 3 variation matrix */}
      {columns.map((col) => {
        const isV1Overture = col.v1 === 16;
        const isV1GMinor = col.v1 === 25;
        const isV3Quodlibet = col.v3 === 30;
        const isV3GMinor = col.v3 === 15 || col.v3 === 21;

        return (
          <g key={col.groupIndex}>
            {/* Row 1 */}
            <rect
              x={col.x}
              y="40"
              width="42"
              height="40"
              rx="5"
              fill={
                isV1Overture
                  ? 'var(--lab-teal-soft)'
                  : isV1GMinor
                    ? 'var(--accent-burgundy-soft)'
                    : 'var(--bg-surface-elevated)'
              }
              stroke={
                isV1Overture
                  ? 'var(--lab-teal)'
                  : isV1GMinor
                    ? 'var(--accent-burgundy)'
                    : 'var(--border-subtle)'
              }
              strokeWidth={isV1Overture || isV1GMinor ? 1.4 : 1}
            />
            <text
              x={col.x + 21}
              y={isV1Overture || isV1GMinor ? 57 : 64}
              textAnchor="middle"
              className="concept-svg-mono"
              fill={
                isV1Overture
                  ? 'var(--lab-teal)'
                  : isV1GMinor
                    ? 'var(--accent-burgundy)'
                    : 'var(--text-primary)'
              }
            >
              {col.v1}
            </text>
            {isV1Overture && (
              <text
                x={col.x + 21}
                y="72"
                textAnchor="middle"
                className="concept-svg-micro"
                fill="var(--lab-teal)"
              >
                Nyit.
              </text>
            )}
            {isV1GMinor && (
              <text
                x={col.x + 21}
                y="72"
                textAnchor="middle"
                className="concept-svg-micro"
                fill="var(--accent-burgundy)"
              >
                g-moll
              </text>
            )}

            {/* Row 2 */}
            <rect
              x={col.x}
              y="86"
              width="42"
              height="40"
              rx="5"
              fill="var(--bg-surface)"
              stroke="var(--border-subtle)"
              strokeWidth="1"
            />
            <text
              x={col.x + 21}
              y="110"
              textAnchor="middle"
              className="concept-svg-mono"
              fill="var(--text-secondary)"
            >
              {col.v2}
            </text>

            {/* Row 3: Every 3rd variation (Canons 3..27 + 30 Quodlibet) */}
            <rect
              x={col.x}
              y="132"
              width="42"
              height="48"
              rx="5"
              fill={
                isV3Quodlibet
                  ? 'var(--lab-emerald-soft)'
                  : isV3GMinor
                    ? 'var(--accent-burgundy-soft)'
                    : 'var(--accent-brass-soft)'
              }
              stroke={
                isV3Quodlibet
                  ? 'var(--lab-emerald)'
                  : isV3GMinor
                    ? 'var(--accent-burgundy)'
                    : 'var(--accent-brass)'
              }
              strokeWidth="1.4"
            />
            <text
              x={col.x + 21}
              y="153"
              textAnchor="middle"
              className="concept-svg-code"
              fill={
                isV3Quodlibet
                  ? 'var(--lab-emerald)'
                  : isV3GMinor
                    ? 'var(--accent-burgundy)'
                    : 'var(--accent-brass)'
              }
            >
              {col.v3}
            </text>
            <text
              x={col.x + 21}
              y="169"
              textAnchor="middle"
              className="concept-svg-micro"
              fill="var(--text-secondary)"
            >
              {col.canonTag}
            </text>
          </g>
        );
      })}

      {/* Right Aria da Capo frame */}
      <rect
        x="552"
        y="40"
        width="70"
        height="140"
        rx="7"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="587"
        y="98"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-brass)"
      >
        Ária
      </text>
      <text
        x="587"
        y="114"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        da Capo
      </text>
      <text
        x="587"
        y="130"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        G-dúr
      </text>

      {/* Bottom legend */}
      <g transform="translate(36, 204)">
        <rect
          x="0"
          y="-8"
          width="11"
          height="10"
          rx="2"
          fill="var(--accent-brass-soft)"
          stroke="var(--accent-brass)"
          strokeWidth="1.2"
        />
        <text x="16" y="0.5" className="concept-svg-legend" fill="var(--text-secondary)">
          Kánonok (3-27: prímtől nónáig)
        </text>

        <rect
          x="196"
          y="-8"
          width="11"
          height="10"
          rx="2"
          fill="var(--accent-burgundy-soft)"
          stroke="var(--accent-burgundy)"
          strokeWidth="1.2"
        />
        <text x="212" y="0.5" className="concept-svg-legend" fill="var(--text-secondary)">
          g-moll (15, 21, 25)
        </text>

        <rect
          x="336"
          y="-8"
          width="11"
          height="10"
          rx="2"
          fill="var(--lab-teal-soft)"
          stroke="var(--lab-teal)"
          strokeWidth="1.2"
        />
        <text x="352" y="0.5" className="concept-svg-legend" fill="var(--text-secondary)">
          16: Nyitány
        </text>

        <rect
          x="438"
          y="-8"
          width="11"
          height="10"
          rx="2"
          fill="var(--lab-emerald-soft)"
          stroke="var(--lab-emerald)"
          strokeWidth="1.2"
        />
        <text x="454" y="0.5" className="concept-svg-legend" fill="var(--text-secondary)">
          30: Quodlibet
        </text>
      </g>
    </>
  );
}

function renderAntiphonalStageDiagram(): ReactElement {
  return (
    <>
      <defs>
        <marker
          id="v29-arrow-brass-stage"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Stage acoustic perimeter */}
      <rect
        x="24"
        y="22"
        width="592"
        height="172"
        rx="18"
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text
        x="320"
        y="39"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        SZÍNPADI FELÜLNÉZET · AKUSZTIKAI KÖZÉPTENGELY
      </text>

      {/* Center vertical axis */}
      <line
        x1="320"
        y1="46"
        x2="320"
        y2="188"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* Bidirectional acoustic dialogue arcs */}
      <path
        d="M 202 74 Q 320 34 438 74"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
        strokeDasharray="5 3"
        markerStart="url(#v29-arrow-brass-stage)"
        markerEnd="url(#v29-arrow-brass-stage)"
      />
      <path
        d="M 202 154 Q 320 194 438 154"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
        strokeDasharray="5 3"
        markerStart="url(#v29-arrow-brass-stage)"
        markerEnd="url(#v29-arrow-brass-stage)"
      />

      {/* Left Wing: Vonoskar I (Bal) */}
      <rect
        x="42"
        y="56"
        width="156"
        height="114"
        rx="12"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.5"
      />
      <text
        x="120"
        y="94"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--accent-burgundy)"
      >
        Vonóskar I (Bal)
      </text>
      <text
        x="120"
        y="116"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Hegedű I · Brácsa I
      </text>
      <text
        x="120"
        y="134"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Cselló I · Nagybőgő I
      </text>

      {/* Right Wing: Vonoskar II (Jobb) */}
      <rect
        x="442"
        y="56"
        width="156"
        height="114"
        rx="12"
        fill="var(--lab-teal-soft)"
        stroke="var(--lab-teal)"
        strokeWidth="1.5"
      />
      <text
        x="520"
        y="94"
        textAnchor="middle"
        className="concept-svg-heading"
        fill="var(--lab-teal)"
      >
        Vonóskar II (Jobb)
      </text>
      <text
        x="520"
        y="116"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Hegedű II · Brácsa II
      </text>
      <text
        x="520"
        y="134"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Cselló II · Nagybőgő II
      </text>

      {/* Central axis instruments */}
      <rect
        x="240"
        y="62"
        width="74"
        height="30"
        rx="6"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
      />
      <text
        x="277"
        y="80.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Üstdob
      </text>

      <rect
        x="326"
        y="62"
        width="74"
        height="30"
        rx="6"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
      />
      <text
        x="363"
        y="80.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Ütőhangszerek
      </text>

      <rect
        x="240"
        y="100"
        width="74"
        height="30"
        rx="6"
        fill="var(--bg-surface-elevated)"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
      />
      <text
        x="277"
        y="118.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Zongora
      </text>

      <rect
        x="326"
        y="100"
        width="74"
        height="30"
        rx="6"
        fill="var(--bg-surface-elevated)"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
      />
      <text
        x="363"
        y="118.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Hárfa
      </text>

      <rect
        x="272"
        y="138"
        width="96"
        height="28"
        rx="6"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="320"
        y="155.5"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-brass)"
      >
        Cseleszta
      </text>

      {/* Audience bar */}
      <text
        x="320"
        y="212"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Hallgatótér (közönség) · Kétirányú térbeli felelgetés a bal és jobb vonóskar között
      </text>
    </>
  );
}

function renderAncientLyreDiagram(): ReactElement {
  const strings = [
    { x: 96, h: 126, name: '1. Qidmu', note: 'C' },
    { x: 168, h: 116, name: '2. Šamūš', note: 'D' },
    { x: 240, h: 108, name: '3. Šalšu', note: 'E' },
    { x: 312, h: 100, name: '4. Rebū', note: 'F' },
    { x: 384, h: 92, name: '5. Ḫamšu', note: 'G' },
    { x: 456, h: 84, name: '6. Šeššu', note: 'A' },
    { x: 528, h: 76, name: '7. Sebū', note: 'H' },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="30"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Tiszta kvintek (3:2) lánca -&gt; 7 diatonikus fok (Kr. e. 1400, Ugarit h.6)
      </text>
      <path
        d="M 96 72 Q 240 34 384 72"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.6"
        strokeDasharray="5 3"
      />
      <path
        d="M 168 76 Q 312 42 456 76"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <rect
        x="62"
        y="174"
        width="516"
        height="16"
        rx="8"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.3"
      />
      {strings.map((s, idx) => (
        <g key={s.name}>
          <line
            x1={s.x}
            y1={174 - s.h}
            x2={s.x}
            y2="174"
            stroke={idx === 0 || idx === 4 ? 'var(--accent-brass)' : 'var(--lab-teal)'}
            strokeWidth={idx === 0 || idx === 4 ? '2.6' : '1.9'}
          />
          <circle
            cx={s.x}
            cy={174 - s.h}
            r="13"
            fill="var(--bg-surface-elevated)"
            stroke={idx === 0 || idx === 4 ? 'var(--accent-brass)' : 'var(--border-strong)'}
            strokeWidth="1.4"
          />
          <text
            x={s.x}
            y={178 - s.h}
            textAnchor="middle"
            className="concept-svg-code"
            fill="var(--text-primary)"
          >
            {s.note}
          </text>
          <text
            x={s.x}
            y="206"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-secondary)"
          >
            {s.name}
          </text>
        </g>
      ))}
    </>
  );
}

function renderNotreDameOrganumDiagram(): ReactElement {
  const upperVoices = [
    { label: 'Quadruplum (4.)', y: 46, color: 'var(--accent-brass)', soft: 'var(--accent-brass-soft)' },
    { label: 'Triplum (3.)', y: 84, color: 'var(--lab-teal)', soft: 'var(--lab-teal-soft)' },
    { label: 'Duplum (2.)', y: 122, color: 'var(--accent-burgundy)', soft: 'var(--accent-burgundy-soft)' },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="28"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Notre-Dame de Paris · 4 szólamú organum (Pérotin: Viderunt omnes)
      </text>
      {upperVoices.map((v, vIdx) => (
        <g key={v.label}>
          <text x="24" y={v.y + 18} className="concept-svg-micro" fill={v.color}>
            {v.label}
          </text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((beat) => (
            <rect
              key={`${v.label}-${beat}`}
              x={142 + beat * 58 + (vIdx % 2) * 8}
              y={v.y + 4}
              width={beat % 2 === 0 ? 34 : 18}
              height="18"
              rx="5"
              fill={v.soft}
              stroke={v.color}
              strokeWidth="1.2"
            />
          ))}
        </g>
      ))}
      <text x="24" y="182" className="concept-svg-micro" fill="var(--text-primary)">
        Tenor (gregorián)
      </text>
      <rect
        x="142"
        y="162"
        width="464"
        height="28"
        rx="7"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1.8"
      />
      <text
        x="374"
        y="180"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-brass)"
      >
        Hosszan kitartott gregorián dallampillér (orgonapont a kőboltozat alatt)
      </text>
      <text
        x="320"
        y="210"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Hármas ritmikus módusz (hosszú - rövid - hosszú) a mozdulatlan mély alap felett
      </text>
    </>
  );
}

function renderBaroqueRitornelloDiagram(): ReactElement {
  const blocks = [
    { x: 22, w: 72, kind: 'tutti', code: 'R1', sub: 'Tutti (I)' },
    { x: 102, w: 74, kind: 'solo', code: 'S1', sub: 'Szóló (I->V)' },
    { x: 184, w: 72, kind: 'tutti', code: 'R2', sub: 'Tutti (V)' },
    { x: 264, w: 78, kind: 'solo', code: 'S2', sub: 'Szóló (V->vi)' },
    { x: 350, w: 72, kind: 'tutti', code: 'R3', sub: 'Tutti (vi)' },
    { x: 430, w: 80, kind: 'solo', code: 'S3', sub: 'Szóló (vi->I)' },
    { x: 518, w: 98, kind: 'tutti', code: 'R4', sub: 'Záró Tutti (I)' },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="32"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Barokk ritornell-forma (Vivaldi · Bach · Telemann)
      </text>
      <path
        d="M 58 64 Q 312 24 567 64"
        fill="none"
        stroke="var(--accent-brass)"
        strokeWidth="1.5"
        strokeDasharray="5 3"
      />
      {blocks.map((b) => {
        const isTutti = b.kind === 'tutti';
        return (
          <g key={b.code}>
            <rect
              x={b.x}
              y={isTutti ? 68 : 96}
              width={b.w}
              height={isTutti ? 92 : 64}
              rx="7"
              fill={isTutti ? 'var(--accent-burgundy-soft)' : 'var(--lab-teal-soft)'}
              stroke={isTutti ? 'var(--accent-burgundy)' : 'var(--lab-teal)'}
              strokeWidth="1.4"
            />
            <text
              x={b.x + b.w / 2}
              y={isTutti ? 106 : 124}
              textAnchor="middle"
              className="concept-svg-code"
              fill={isTutti ? 'var(--accent-burgundy)' : 'var(--lab-teal)'}
            >
              {b.code}
            </text>
            <text
              x={b.x + b.w / 2}
              y={isTutti ? 132 : 144}
              textAnchor="middle"
              className="concept-svg-micro"
              fill="var(--text-primary)"
            >
              {b.sub}
            </text>
          </g>
        );
      })}
      <text
        x="320"
        y="196"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Stabil zenekari refrének (R1 - R4) és virtuóz, hangnemváltó szólóepizódok (S1 - S3) váltakozása
      </text>
    </>
  );
}

function renderTritoneAxisDiagram(): ReactElement {
  const cx = 190;
  const cy = 118;
  const r = 74;
  const notes = ['C', 'Cisz', 'D', 'Esz', 'E', 'F', 'Fisz', 'G', 'Gisz', 'A', 'B', 'H'];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--bg-surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      {/* C - Fisz tritone axis */}
      <line
        x1={cx}
        y1={cy - r}
        x2={cx}
        y2={cy + r}
        stroke="var(--accent-burgundy)"
        strokeWidth="2.2"
      />
      {/* A - Esz tritone axis (Bartok Sz. 106) */}
      <line
        x1={cx - r}
        y1={cy}
        x2={cx + r}
        y2={cy}
        stroke="var(--accent-brass)"
        strokeWidth="2.2"
      />
      {notes.map((n, i) => {
        const angle = ((i * 30 - 90) * Math.PI) / 180;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        const isPrimaryAxis = i === 0 || i === 6 || i === 3 || i === 9;
        return (
          <g key={n}>
            <circle
              cx={x}
              cy={y}
              r={isPrimaryAxis ? 13 : 9}
              fill={
                i === 3 || i === 9
                  ? 'var(--accent-brass-soft)'
                  : i === 0 || i === 6
                    ? 'var(--accent-burgundy-soft)'
                    : 'var(--bg-surface-elevated)'
              }
              stroke={
                i === 3 || i === 9
                  ? 'var(--accent-brass)'
                  : i === 0 || i === 6
                    ? 'var(--accent-burgundy)'
                    : 'var(--border-subtle)'
              }
              strokeWidth="1.3"
            />
            <text
              x={x}
              y={y + 3.5}
              textAnchor="middle"
              className="concept-svg-micro"
              fill="var(--text-primary)"
            >
              {n}
            </text>
          </g>
        );
      })}
      {/* Right-hand explanatory cards */}
      <rect
        x="320"
        y="34"
        width="290"
        height="48"
        rx="8"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.3"
      />
      <text x="336" y="54" className="concept-svg-sub" fill="var(--accent-brass)">
        A &lt;-&gt; Esz (6 félhang): Bartók tengely
      </text>
      <text x="336" y="72" className="concept-svg-micro" fill="var(--text-secondary)">
        Az Sz. 106 I. tételének pontos poláris csúcspontja
      </text>

      <rect
        x="320"
        y="94"
        width="290"
        height="48"
        rx="8"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.3"
      />
      <text x="336" y="114" className="concept-svg-sub" fill="var(--accent-burgundy)">
        C &lt;-&gt; Fisz (6 félhang): Diabolus in musica
      </text>
      <text x="336" y="132" className="concept-svg-micro" fill="var(--text-secondary)">
        Liszt, Wagner kromatikájától a Black Sabbath riffjéig
      </text>

      <rect
        x="320"
        y="154"
        width="290"
        height="44"
        rx="8"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
      />
      <text x="336" y="174" className="concept-svg-micro" fill="var(--text-primary)">
        Szimmetria: 6 + 6 = 12 félhang (fordítva is önmaga!)
      </text>
      <text x="336" y="190" className="concept-svg-micro" fill="var(--text-muted)">
        Két irányban egyformán feszül -&gt; azonnali drámai erő
      </text>
    </>
  );
}

function renderSacreAdditiveRhythmDiagram(): ReactElement {
  const accents = new Set([0, 3, 5, 8, 10]);
  const groups = [
    { start: 0, len: 3, label: '3' },
    { start: 3, len: 2, label: '2' },
    { start: 5, len: 3, label: '3' },
    { start: 8, len: 2, label: '2' },
    { start: 10, len: 5, label: '5' },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="320"
        y="30"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        Aszimmetrikus csoportosítás (3 + 2 + 3 + 2 + 5 = 15) állandó nyolcad-rács felett
      </text>

      {/* Top grouping brackets */}
      {groups.map((g) => {
        const x = 44 + g.start * 37;
        const w = g.len * 37 - 7;
        return (
          <g key={`${g.start}-${g.len}`}>
            <rect
              x={x}
              y="48"
              width={w}
              height="30"
              rx="6"
              fill="var(--accent-burgundy-soft)"
              stroke="var(--accent-burgundy)"
              strokeWidth="1.3"
            />
            <text
              x={x + w / 2}
              y="67"
              textAnchor="middle"
              className="concept-svg-code"
              fill="var(--accent-burgundy)"
            >
              {g.label} ütés
            </text>
          </g>
        );
      })}

      {/* 15 constant eighth/sixteenth division pulses matching 3 + 2 + 3 + 2 + 5 */}
      {Array.from({ length: 15 }, (_, i) => {
        const x = 44 + i * 37;
        const isAccent = accents.has(i);
        return (
          <g key={i}>
            <rect
              x={x}
              y={isAccent ? 94 : 112}
              width="30"
              height={isAccent ? 56 : 38}
              rx="5"
              fill={isAccent ? 'var(--accent-brass-soft)' : 'var(--lab-teal-soft)'}
              stroke={isAccent ? 'var(--accent-brass)' : 'var(--lab-teal)'}
              strokeWidth={isAccent ? '1.8' : '1.2'}
            />
            <text
              x={x + 15}
              y="136"
              textAnchor="middle"
              className="concept-svg-micro"
              fill={isAccent ? 'var(--accent-brass)' : 'var(--text-primary)'}
            >
              {isAccent ? '>' : '·'}
            </text>
          </g>
        );
      })}

      <text
        x="320"
        y="180"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--text-primary)"
      >
        Egyenletes osztásréteg: lefelé vonózott vonósok (Sztravinszkij) / lefelé pengetett gitár (Metallica)
      </text>
      <text
        x="320"
        y="202"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        A kis pulzus nem inog meg, a váratlan hangsúlyok (&gt;) mégis szétfeszítik az ütemhatárt
      </text>
    </>
  );
}

function renderDiesIraeLineageDiagram(): ReactElement {
  // 4-line medieval staff lines at y=64, 84, 104, 124 (20px spacing = 10px per diatonic step):
  // F (space 74) -> E (line 84) -> F (space 74) -> D (space 94)
  const motif = [
    { x: 90, y: 74, note: 'F' },
    { x: 158, y: 84, note: 'E' },
    { x: 226, y: 74, note: 'F' },
    { x: 294, y: 94, note: 'D' },
  ];
  const stations = [
    { x: 356, y: 42, year: '13. sz. / 1399', title: 'Gregorián szekvencia & Danse Macabre' },
    { x: 356, y: 100, year: '1849', title: 'Liszt Ferenc: Totentanz (S. 126)' },
    { x: 356, y: 158, year: '1892 - 1936', title: 'Rahmanyinov harangjai & modern recepció' },
  ];

  return (
    <>
      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      {/* 4-line medieval staff on left */}
      {[64, 84, 104, 124].map((lineY) => (
        <line
          key={lineY}
          x1="44"
          y1={lineY}
          x2="326"
          y2={lineY}
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
      ))}
      <polyline
        points="90,74 158,84 226,74 294,94"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="2.4"
      />
      {motif.map((pt, i) => (
        <g key={`${pt.note}-${i}`}>
          <rect
            x={pt.x - 13}
            y={pt.y - 11}
            width="26"
            height="22"
            rx="4"
            fill="var(--accent-burgundy-soft)"
            stroke="var(--accent-burgundy)"
            strokeWidth="1.6"
          />
          <text
            x={pt.x}
            y={pt.y + 4}
            textAnchor="middle"
            className="concept-svg-code"
            fill="var(--accent-burgundy)"
          >
            {pt.note}
          </text>
        </g>
      ))}
      <text
        x="185"
        y="162"
        textAnchor="middle"
        className="concept-svg-sub"
        fill="var(--accent-brass)"
      >
        Dies irae 4 hangos magja (F - E - F - D)
      </text>
      <text
        x="185"
        y="182"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        Kis szekund + kis terc ereszkedő kontúr
      </text>

      {stations.map((st) => (
        <g key={st.year}>
          <rect
            x={st.x}
            y={st.y}
            width="256"
            height="46"
            rx="7"
            fill="var(--bg-surface-elevated)"
            stroke="var(--brass-hairline)"
            strokeWidth="1.2"
          />
          <text x={st.x + 12} y={st.y + 18} className="concept-svg-micro" fill="var(--accent-brass)">
            {st.year}
          </text>
          <text x={st.x + 12} y={st.y + 35} className="concept-svg-micro" fill="var(--text-primary)">
            {st.title}
          </text>
        </g>
      ))}
    </>
  );
}

function renderConcertoDoubleExpositionDiagram(): ReactElement {
  const blocks = [
    {
      x: 20,
      w: 94,
      code: 'R1 · TUTTI',
      line1: 'Zenekari',
      line2: 'expozíció [I]',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      accent: 'var(--text-secondary)',
      solo: false,
    },
    {
      x: 122,
      w: 102,
      code: 'S1 · SZÓLÓ',
      line1: 'Kettős expozíció',
      line2: '[I -> V / III]',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
      solo: true,
    },
    {
      x: 232,
      w: 92,
      code: 'PÁRBESZÉD',
      line1: 'Kidolgozás',
      line2: 'Szólista <-> Tutti',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      accent: 'var(--lab-teal)',
      solo: false,
    },
    {
      x: 332,
      w: 72,
      code: 'REPRÍZ',
      line1: 'Visszatérés',
      line2: '[I -> I6/4]',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      accent: 'var(--text-secondary)',
      solo: false,
    },
    {
      x: 412,
      w: 126,
      code: 'KADENCIA',
      line1: 'Zenekar elhallgat:',
      line2: 'az egyén egyedül!',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      accent: 'var(--accent-burgundy)',
      solo: true,
    },
    {
      x: 546,
      w: 74,
      code: 'ZÁRÓ TUTTI',
      line1: 'Trilla -> V',
      line2: 'Kóda [I]',
      fill: 'var(--lab-emerald-soft)',
      stroke: 'var(--lab-emerald)',
      accent: 'var(--lab-emerald)',
      solo: false,
    },
  ];

  return (
    <>
      <defs>
        <marker
          id="v42-arrow-concerto"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* Top narrative arc from Solo Entry to Cadenza */}
      <path
        d="M 173 68 Q 324 14 475 60"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.6"
        strokeDasharray="5 4"
        markerEnd="url(#v42-arrow-concerto)"
      />
      <circle cx="173" cy="68" r="3" fill="var(--accent-brass)" />
      <rect
        x="194"
        y="16"
        width="260"
        height="20"
        rx="10"
        fill="var(--bg-surface-elevated)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />
      <text
        x="324"
        y="29.5"
        textAnchor="middle"
        className="concept-svg-badge-text"
        fill="var(--accent-burgundy)"
      >
        Az individuum íve: önálló hang -&gt; magányos kadencia
      </text>

      {blocks.map((block, index) => (
        <g key={block.code}>
          <rect
            x={block.x}
            y={block.code === 'KADENCIA' ? 62 : 70}
            width={block.w}
            height={block.code === 'KADENCIA' ? 92 : 84}
            rx="7"
            fill={block.fill}
            stroke={block.stroke}
            strokeWidth={block.solo ? '1.8' : '1.2'}
          />
          <text
            x={block.x + block.w / 2}
            y={block.code === 'KADENCIA' ? 84 : 92}
            textAnchor="middle"
            className="concept-svg-micro"
            fill={block.accent}
          >
            {block.code}
          </text>
          <text
            x={block.x + block.w / 2}
            y="114"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-primary)"
          >
            {block.line1}
          </text>
          <text
            x={block.x + block.w / 2}
            y="134"
            textAnchor="middle"
            className="concept-svg-micro"
            fill={block.solo ? block.accent : 'var(--text-muted)'}
          >
            {block.line2}
          </text>
          {index < blocks.length - 1 && (
            <line
              x1={block.x + block.w + 1}
              y1="112"
              x2={blocks[index + 1]!.x - 2}
              y2="112"
              stroke="var(--accent-brass)"
              strokeWidth="1.3"
              markerEnd="url(#v42-arrow-concerto)"
            />
          )}
        </g>
      ))}

      {/* Fermata highlight under I6/4 -> Cadenza */}
      <rect
        x="388"
        y="164"
        width="174"
        height="22"
        rx="11"
        fill="var(--accent-burgundy-soft)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.1"
      />
      <text
        x="475"
        y="178.5"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--accent-burgundy)"
      >
        I6/4 korona: zenekar csendben (tr -&gt; V7)
      </text>

      <text
        x="190"
        y="178"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-secondary)"
      >
        Mozart K. 466: a zongora saját, önálló témával felel
      </text>

      <text
        x="320"
        y="206"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Késő romantika (Dvořák op. 104, Rahmanyinov op. 18): a kettős expozíció és a kadencia szabadon átalakul
      </text>
    </>
  );
}

function renderProgramMusicLeitmotifArcDiagram(): ReactElement {
  const row1Nodes = [
    {
      x: 204,
      title: 'Nyitány',
      sub: 'lineáris ív',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      accent: 'var(--text-primary)',
    },
    {
      x: 310,
      title: 'Idée fixe',
      sub: 'karaktertéma',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
    {
      x: 416,
      title: 'Epizódok',
      sub: 'táj, bál, vihar',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      accent: 'var(--text-primary)',
    },
    {
      x: 522,
      title: "Idée fixe'",
      sub: 'átalakulás',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      accent: 'var(--accent-burgundy)',
    },
  ];

  const row2Lanes = [
    {
      y: 94,
      label: 'Hős',
      stroke: 'var(--accent-brass)',
      fill: 'var(--accent-brass-soft)',
    },
    {
      y: 111,
      label: 'Birodalom',
      stroke: 'var(--accent-burgundy)',
      fill: 'var(--accent-burgundy-soft)',
    },
    {
      y: 128,
      label: 'Végzet / Erő',
      stroke: 'var(--lab-teal)',
      fill: 'var(--lab-teal-soft)',
    },
  ];

  const row3States = [
    {
      x: 308,
      title: 'Felfedezés',
      sub: 'szóló / halk',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      accent: 'var(--lab-teal)',
    },
    {
      x: 416,
      title: 'Konfliktus',
      sub: '+réz / +ütők',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      accent: 'var(--accent-burgundy)',
    },
    {
      x: 524,
      title: 'Katarzis',
      sub: 'tutti réteg',
      fill: 'var(--lab-emerald-soft)',
      stroke: 'var(--lab-emerald)',
      accent: 'var(--lab-emerald)',
    },
  ];

  return (
    <>
      <defs>
        <marker
          id="v43-arrow-brass"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
        <marker
          id="v43-arrow-burgundy"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-burgundy)" />
        </marker>
        <marker
          id="v43-arrow-teal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--lab-teal)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* === ROW 1: Programzene (1830 - 1895) === */}
      <rect
        x="16"
        y="16"
        width="170"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--brass-hairline)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="33"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        1. PROGRAMZENE
      </text>
      <text x="26" y="47" className="concept-svg-mono" fill="var(--text-secondary)">
        1830 - 1895
      </text>
      <text x="26" y="62" className="concept-svg-micro" fill="var(--text-muted)">
        Berlioz · Smetana · R. Strauss
      </text>

      <rect
        x="194"
        y="16"
        width="430"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {/* Dashed recurrence arc from Idée fixe to transformed Idée fixe' */}
      <path
        d="M 354 31 Q 460 16 566 31"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#v43-arrow-burgundy)"
      />
      {row1Nodes.map((node, index) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y="32"
            width="88"
            height="33"
            rx="6"
            fill={node.fill}
            stroke={node.stroke}
            strokeWidth="1.2"
          />
          <text
            x={node.x + 44}
            y="46"
            textAnchor="middle"
            className="concept-svg-micro"
            fill={node.accent}
          >
            {node.title}
          </text>
          <text
            x={node.x + 44}
            y="59"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-muted)"
          >
            {node.sub}
          </text>
          {index < row1Nodes.length - 1 && (
            <line
              x1={node.x + 89}
              y1="48.5"
              x2={row1Nodes[index + 1]!.x - 2}
              y2="48.5"
              stroke="var(--accent-brass)"
              strokeWidth="1.2"
              markerEnd="url(#v43-arrow-brass)"
            />
          )}
        </g>
      ))}

      {/* === ROW 2: Szimfonikus filmzene (1935 - 2014) === */}
      <rect
        x="16"
        y="80"
        width="170"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="97"
        className="concept-svg-badge-text"
        fill="var(--accent-burgundy)"
      >
        2. SZIMFONIKUS FILMZENE
      </text>
      <text x="26" y="111" className="concept-svg-mono" fill="var(--text-secondary)">
        1935 - 2014
      </text>
      <text x="26" y="127" className="concept-svg-micro" fill="var(--text-muted)">
        Wagner -&gt; Holst -&gt; Williams
      </text>

      <rect
        x="194"
        y="80"
        width="430"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {row2Lanes.map((lane) => (
        <g key={lane.label}>
          <rect
            x="204"
            y={lane.y - 7.5}
            width="78"
            height="14.5"
            rx="4"
            fill={lane.fill}
            stroke={lane.stroke}
            strokeWidth="1"
          />
          <text
            x="243"
            y={lane.y + 3}
            textAnchor="middle"
            className="concept-svg-micro"
            fill={lane.stroke}
          >
            {lane.label}
          </text>
          <path
            d={`M 282 ${lane.y} L 420 ${lane.y} Q 452 ${lane.y} 478 111`}
            fill="none"
            stroke={lane.stroke}
            strokeWidth="1.6"
          />
        </g>
      ))}
      {/* Cross-weaving Leitmotiv intersections */}
      <circle cx="332" cy="94" r="3" fill="var(--accent-brass)" />
      <circle cx="366" cy="111" r="3" fill="var(--accent-burgundy)" />
      <circle cx="398" cy="128" r="3" fill="var(--lab-teal)" />
      <line
        x1="332"
        y1="97"
        x2="366"
        y2="108"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <line
        x1="366"
        y1="114"
        x2="398"
        y2="125"
        stroke="var(--border-strong)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <rect
        x="480"
        y="90"
        width="134"
        height="39"
        rx="6"
        fill="var(--accent-brass-soft)"
        stroke="var(--accent-brass)"
        strokeWidth="1.4"
      />
      <text
        x="547"
        y="106"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--accent-brass)"
      >
        Leitmotiv-háló
      </text>
      <text
        x="547"
        y="120"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-primary)"
      >
        Williams · Shore · Zimmer
      </text>

      {/* === ROW 3: Adaptív játékzene (2012 - 2026) === */}
      <rect
        x="16"
        y="146"
        width="170"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="163"
        className="concept-svg-badge-text"
        fill="var(--lab-teal)"
      >
        3. ADAPTÍV JÁTÉKZENE
      </text>
      <text x="26" y="177" className="concept-svg-mono" fill="var(--text-secondary)">
        2012 - 2026
      </text>
      <text x="26" y="192" className="concept-svg-micro" fill="var(--text-muted)">
        Wintory · Kondo · Uematsu
      </text>

      <rect
        x="194"
        y="146"
        width="430"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <rect
        x="204"
        y="156"
        width="84"
        height="34"
        rx="10"
        fill="var(--bg-surface-elevated)"
        stroke="var(--accent-brass)"
        strokeWidth="1.3"
      />
      <text
        x="246"
        y="170"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--accent-brass)"
      >
        Játékos
      </text>
      <text
        x="246"
        y="182"
        textAnchor="middle"
        className="concept-svg-micro"
        fill="var(--text-muted)"
      >
        élő döntés
      </text>
      <line
        x1="290"
        y1="173"
        x2="306"
        y2="173"
        stroke="var(--lab-teal)"
        strokeWidth="1.3"
        markerEnd="url(#v43-arrow-teal)"
      />

      {row3States.map((state, index) => (
        <g key={state.title}>
          <rect
            x={state.x}
            y="155"
            width="82"
            height="36"
            rx="6"
            fill={state.fill}
            stroke={state.stroke}
            strokeWidth="1.3"
          />
          <text
            x={state.x + 41}
            y="170"
            textAnchor="middle"
            className="concept-svg-micro"
            fill={state.accent}
          >
            {state.title}
          </text>
          <text
            x={state.x + 41}
            y="183"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-primary)"
          >
            {state.sub}
          </text>
          {index < row3States.length - 1 && (
            <line
              x1={state.x + 84}
              y1="173"
              x2={row3States[index + 1]!.x - 2}
              y2="173"
              stroke="var(--lab-teal)"
              strokeWidth="1.3"
              markerStart="url(#v43-arrow-teal)"
              markerEnd="url(#v43-arrow-teal)"
            />
          )}
        </g>
      ))}
      {/* Modular feedback return dashed path */}
      <path
        d="M 565 192 L 565 198 L 349 198 L 349 192"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.1"
        strokeDasharray="3 3"
      />

      <text
        x="320"
        y="216"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Lineáris idővonaltól a párhuzamos vezérmotívum-hálón át a moduláris, interaktív zenekari rétegekig
      </text>
    </>
  );
}

function renderTimbreHarmonyNightSpectrumDiagram(): ReactElement {
  const row1Chords = [
    {
      x: 204,
      title: 'I (Tonika)',
      sub: 'nyugalom',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--border-strong)',
      accent: 'var(--text-primary)',
    },
    {
      x: 310,
      title: 'IV (Szubd.)',
      sub: 'elmozdulás',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
    {
      x: 416,
      title: 'V7 (Dom.)',
      sub: 'feszültség',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      accent: 'var(--accent-burgundy)',
    },
    {
      x: 522,
      title: 'I (Zárlat)',
      sub: 'feloldás',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
  ] as const;

  const row2Clouds = [
    {
      cx: 252,
      cy: 109,
      rx: 46,
      ry: 19,
      title: 'Egészhangú',
      sub: 'whole-tone',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      accent: 'var(--lab-teal)',
    },
    {
      cx: 356,
      cy: 109,
      rx: 50,
      ry: 19,
      title: 'Pentaton',
      sub: '1889 gamelán',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
    {
      cx: 464,
      cy: 109,
      rx: 50,
      ry: 19,
      title: 'Párhuzamos',
      sub: 'akkord-planing',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      accent: 'var(--lab-teal)',
    },
    {
      cx: 568,
      cy: 109,
      rx: 46,
      ry: 19,
      title: 'Felhangpedál',
      sub: 'Satie · Debussy',
      fill: 'var(--bg-surface-elevated)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
  ] as const;

  const row3Stations = [
    {
      x: 204,
      w: 128,
      title: 'Bartók (1936)',
      sub: 'Xilofon · Gliss. · Celesta',
      fill: 'var(--accent-burgundy-soft)',
      stroke: 'var(--accent-burgundy)',
      accent: 'var(--accent-burgundy)',
    },
    {
      x: 348,
      w: 124,
      title: 'Eno · Messiaen',
      sub: 'Ambient · Madárdal',
      fill: 'var(--lab-teal-soft)',
      stroke: 'var(--lab-teal)',
      accent: 'var(--lab-teal)',
    },
    {
      x: 488,
      w: 126,
      title: 'Schafer · Richter',
      sub: 'Hangtáj · Aktív csend',
      fill: 'var(--accent-brass-soft)',
      stroke: 'var(--accent-brass)',
      accent: 'var(--accent-brass)',
    },
  ] as const;

  return (
    <>
      <defs>
        <marker
          id="v44-arrow-brass"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-brass)" />
        </marker>
        <marker
          id="v44-arrow-burgundy"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent-burgundy)" />
        </marker>
        <marker
          id="v44-arrow-teal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--lab-teal)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="624"
        height="214"
        rx="10"
        fill="var(--lab-svg-bg)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
      />

      {/* === ROW 1: Klasszikus funkcionális harmónia-nyíl === */}
      <rect
        x="16"
        y="16"
        width="170"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--accent-brass)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="33"
        className="concept-svg-badge-text"
        fill="var(--accent-brass)"
      >
        1. FUNKCIONÁLIS NYÍL
      </text>
      <text x="26" y="47" className="concept-svg-mono" fill="var(--text-secondary)">
        I -&gt; IV -&gt; V7 -&gt; I
      </text>
      <text x="26" y="63" className="concept-svg-micro" fill="var(--text-muted)">
        Mozart · Schubert · Chopin
      </text>

      <rect
        x="194"
        y="16"
        width="430"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {/* Tension-resolution arc from V7 to I */}
      <path
        d="M 460 31 Q 513 17 566 31"
        fill="none"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        markerEnd="url(#v44-arrow-burgundy)"
      />
      {row1Chords.map((chord, index) => (
        <g key={chord.title}>
          <rect
            x={chord.x}
            y="32"
            width="88"
            height="34"
            rx="6"
            fill={chord.fill}
            stroke={chord.stroke}
            strokeWidth="1.2"
          />
          <text
            x={chord.x + 44}
            y="46"
            textAnchor="middle"
            className="concept-svg-micro"
            fill={chord.accent}
          >
            {chord.title}
          </text>
          <text
            x={chord.x + 44}
            y="59"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-muted)"
          >
            {chord.sub}
          </text>
          {index < row1Chords.length - 1 && (
            <line
              x1={chord.x + 89}
              y1="49"
              x2={row1Chords[index + 1]!.x - 2}
              y2="49"
              stroke="var(--accent-brass)"
              strokeWidth="1.3"
              markerEnd="url(#v44-arrow-brass)"
            />
          )}
        </g>
      ))}

      {/* === ROW 2: Impresszionista hangszín-felhő === */}
      <rect
        x="16"
        y="80"
        width="170"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--lab-teal)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="97"
        className="concept-svg-badge-text"
        fill="var(--lab-teal)"
      >
        2. HANGSZÍN-FELHŐ
      </text>
      <text x="26" y="111" className="concept-svg-mono" fill="var(--text-secondary)">
        1888 - 1905
      </text>
      <text x="26" y="127" className="concept-svg-micro" fill="var(--text-muted)">
        Satie · Debussy (La mer)
      </text>

      <rect
        x="194"
        y="80"
        width="430"
        height="58"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {/* Gentle non-directional floating wave behind clouds */}
      <path
        d="M 204 109 Q 278 90 356 109 T 516 109 T 616 109"
        fill="none"
        stroke="var(--lab-teal)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />
      {row2Clouds.map((cloud) => (
        <g key={cloud.title}>
          <ellipse
            cx={cloud.cx}
            cy={cloud.cy}
            rx={cloud.rx}
            ry={cloud.ry}
            fill="var(--bg-surface)"
          />
          <ellipse
            cx={cloud.cx}
            cy={cloud.cy}
            rx={cloud.rx}
            ry={cloud.ry}
            fill={cloud.fill}
            stroke={cloud.stroke}
            strokeWidth="1.2"
          />
          <text
            x={cloud.cx}
            y={cloud.cy - 2}
            textAnchor="middle"
            className="concept-svg-micro"
            fill={cloud.accent}
          >
            {cloud.title}
          </text>
          <text
            x={cloud.cx}
            y={cloud.cy + 10}
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-muted)"
          >
            {cloud.sub}
          </text>
        </g>
      ))}

      {/* === ROW 3: 20 - 21. századi éjszakai spektrum és hangtáj === */}
      <rect
        x="16"
        y="146"
        width="170"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--accent-burgundy)"
        strokeWidth="1.2"
      />
      <text
        x="26"
        y="163"
        className="concept-svg-badge-text"
        fill="var(--accent-burgundy)"
      >
        3. ÉJSZAKAI SPEKTRUM
      </text>
      <text x="26" y="177" className="concept-svg-mono" fill="var(--text-secondary)">
        1936 - 2026
      </text>
      <text x="26" y="192" className="concept-svg-micro" fill="var(--text-muted)">
        Bartók -&gt; Eno · Schafer · Richter
      </text>

      <rect
        x="194"
        y="146"
        width="430"
        height="56"
        rx="7"
        fill="var(--bg-surface)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      {row3Stations.map((station, index) => (
        <g key={station.title}>
          <rect
            x={station.x}
            y="156"
            width={station.w}
            height="36"
            rx="6"
            fill={station.fill}
            stroke={station.stroke}
            strokeWidth="1.2"
          />
          <text
            x={station.x + station.w / 2}
            y="170"
            textAnchor="middle"
            className="concept-svg-micro"
            fill={station.accent}
          >
            {station.title}
          </text>
          <text
            x={station.x + station.w / 2}
            y="183"
            textAnchor="middle"
            className="concept-svg-micro"
            fill="var(--text-primary)"
          >
            {station.sub}
          </text>
          {index < row3Stations.length - 1 && (
            <line
              x1={station.x + station.w + 2}
              y1="174"
              x2={row3Stations[index + 1]!.x - 2}
              y2="174"
              stroke="var(--lab-teal)"
              strokeWidth="1.3"
              markerEnd="url(#v44-arrow-teal)"
            />
          )}
        </g>
      ))}

      <text
        x="320"
        y="216"
        textAnchor="middle"
        className="concept-svg-legend"
        fill="var(--text-muted)"
      >
        Az irányított harmónia-nyíltól a lebegő impresszionista színfelhőn át a 20 - 21. századi csend- és hangtáj-térig
      </text>
    </>
  );
}

const DIAGRAM_RENDERERS: Readonly<Record<ConceptDiagramId, () => ReactElement>> =
  {
    'sonata-architecture': renderSonataDiagram,
    'fugue-polyphony': renderFugueDiagram,
    'bartok-arch-form': renderBartokArchDiagram,
    'passacaglia-ostinato': renderPassacagliaDiagram,
    'meter-grouping': renderMeterGroupingDiagram,
    'modal-mixture-chords': renderModalMixtureDiagram,
    'goldberg-canon-matrix': renderGoldbergMatrixDiagram,
    'antiphonal-stage': renderAntiphonalStageDiagram,
    'ancient-diatonic-lyre': renderAncientLyreDiagram,
    'notre-dame-organum-layers': renderNotreDameOrganumDiagram,
    'baroque-ritornello-map': renderBaroqueRitornelloDiagram,
    'tritone-axis-symmetry': renderTritoneAxisDiagram,
    'sacre-additive-rhythm': renderSacreAdditiveRhythmDiagram,
    'dies-irae-lineage-motif': renderDiesIraeLineageDiagram,
    'concerto-double-exposition': renderConcertoDoubleExpositionDiagram,
    'program-music-leitmotif-arc': renderProgramMusicLeitmotifArcDiagram,
    'timbre-harmony-night-spectrum': renderTimbreHarmonyNightSpectrumDiagram,
  };

export interface ConceptDiagramProps {
  readonly conceptId: string;
}

export function ConceptDiagram({ conceptId }: ConceptDiagramProps) {
  const diagramId = getConceptDiagramId(conceptId);
  if (!diagramId) {
    return null;
  }

  const meta = DIAGRAM_META[diagramId];
  const renderSvgContent = DIAGRAM_RENDERERS[diagramId];

  return (
    <figure
      className="concept-diagram-card"
      data-testid="concept-diagram"
      data-diagram-id={diagramId}
    >
      <div className="concept-diagram-card__header">
        <span className="concept-diagram-card__kicker">{meta.kicker}</span>
        <h4 className="concept-diagram-card__title">{meta.title}</h4>
      </div>
      <div className="concept-diagram-card__canvas">
        <svg
          viewBox="0 0 640 230"
          className="concept-diagram-svg"
          role="img"
          aria-label={meta.ariaLabel}
        >
          {renderSvgContent()}
        </svg>
      </div>
      <figcaption className="concept-diagram-card__caption">
        {meta.caption}
      </figcaption>
    </figure>
  );
}
