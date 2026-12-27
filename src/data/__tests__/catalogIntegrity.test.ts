import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HUNGARIAN_CONNECTIONS,
  getHungarianConnectionForWork,
} from '../hungarianConnections';
import {
  CITATION_SOURCE_LINKS,
  CONCEPT_WIKIPEDIA_LINKS,
  IMSLP_SCORE_ITEMS,
  JOURNAL_LIBRARY_ITEMS,
  LIBRARY_SOURCES,
  MEK_LIBRARY_ITEMS,
  MONOGRAPH_LIBRARY_ITEMS,
  PORTAL_LIBRARY_ITEMS,
  VIDEO_LIBRARY_ITEMS,
  WIKIPEDIA_LIBRARY_ITEMS,
  getWorkExternalSources,
} from '../librarySources';
import {
  ALL_LAB_EXPERIMENTS,
  BOLERO_SPECTRAL_PARTIALS,
  FESTIVE_STAGE_VOICES,
  FOUNDATIONS_CHORDS,
  FOUNDATIONS_SCALES,
  FOUNDATIONS_STAFF_NOTES,
  HAYDN_DYNAMIC_LEVELS,
  INTERSTELLAR_LAYERS,
  LAB_BADGES,
  LAB_QUICK_JUMPS,
  LAB_QUIZ_QUESTIONS,
  MODAL_SCALES,
  MYTH_CARDS,
  PROKOFIEV_DISPLACEMENT_LEVELS,
  RACHMANINOFF_BELL_SECTIONS,
  RAVEL_GALLERY_STATIONS,
  SACRE_BRIDGE_TARGET,
  SACRE_RHYTHM_PRESETS,
  SPECIAL_INSTRUMENT_WORLDS,
  SPECTRUM_COSMOS_BRIDGES,
  TELEMANN_BRIDGE_TARGET,
  TELEMANN_CLARINO_HARMONICS,
  TRISTAN_RESOLUTIONS,
  VIVALDI_SEASONS_LAB,
  ZARATHUSTRA_SUNRISE_WAVES,
} from '../soundLabContent';
import {
  COMPOSERS,
  PERFORMERS,
  SALON_WORKS,
  getComposerById,
  getPerformerById,
  getRecordingById,
  getWorkById,
  getWorksForComposer,
  workMatchesComposer,
} from '../salonCatalog';
import {
  KNOWLEDGE_EDGES,
  KNOWLEDGE_NODES,
  KNOWLEDGE_PILLARS,
  LITERATURE_CITATIONS,
  getCitationsForWork,
  getEdgesForWork,
  getNodesByPillar,
  getNodesForWork,
} from '../salonKnowledgeGraph';
import {
  WORK_VISUAL_MEDIA,
  getWorkVisualMedia,
} from '../visualMedia';
import { WORK_SOURCE_CRITICISM } from '../sourceCriticism';
import {
  RECORDING_DOSSIERS,
  RECORDING_DOSSIER_KIND_LABELS,
  getRecordingDossier,
} from '../recordingDossiers';
import {
  LINEAGE_THREADS,
  UPCOMING_LINEAGE_PREVIEWS,
} from '../lineageThreads';
import { validateSectionTimingsForWork } from '../../services/structureSync';
import {
  formatMinutesHu,
  formatTime,
  formatTimeRange,
  parseTimeInput,
} from '../../utils/formatTime';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeWatchUrl,
  extractYoutubeVideoId,
  isValidYoutubeVideoId,
} from '../../utils/youtubeLinks';

const FORBIDDEN_DASH_PATTERN = /[\u2013\u2014]/;
const FABRICATED_PAGE_PATTERN = /\b(p\.|pp\.|oldal|o\.)\s*\d+/i;

describe('Salon catalog and 4-pillar knowledge graph integrity', () => {
  it('contains the exact 81 verified canonical works with dual-layer musicological and layman texts and co-composer symmetry', () => {
    expect(SALON_WORKS).toHaveLength(81);
    expect(SALON_WORKS.map((w) => w.id)).toEqual([
      'bach-bwv582',
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'brahms-sym4',
      'mahler-sym5',
      'bartok-sz106',
      'puccini-tosca',
      'dubrovay-fellini',
      'vivaldi-four-seasons',
      'haydn-sym94',
      'bach-bwv248',
      'corelli-op6-8',
      'stravinsky-sacre',
      'mussorgsky-pictures',
      'bach-bwv988',
      'vaughan-williams-lark',
      'mozart-ave-verum',
      'richter-recomposed',
      'leontovych-carol',
      'kodaly-galanta',
      'kodaly-hary-janos',
      'tchaikovsky-nutcracker',
      'handel-messiah',
      'gruber-silent-night',
      'handel-messiah-part1',
      'telemann-trumpet-d',
      'telemann-hirten',
      'bach-bwv243',
      'bach-bwv140',
      'adam-o-holy-night',
      'ravel-bolero',
      'prokofiev-romeo-juliet',
      'wagner-tristan',
      'strauss-zarathustra',
      'zimmer-interstellar',
      'rachmaninoff-op3-2',
      'hurrian-hymn-h6',
      'greco-roman-seikilos-mesomedes',
      'hildegard-o-ignis',
      'perotin-viderunt-omnes',
      'alfonso-cantigas',
      'machaut-messe-nostre-dame',
      'carmina-burana-medieval',
      'danse-macabre-medieval',
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
      'bakfark-fantasia',
      'monteverdi-orfeo',
      'liszt-totentanz',
      'orff-carmina-burana',
      'verdi-aida',
      'brahms-hungarian-dances',
      'beethoven-sym5',
      'beethoven-egmont',
      'mozart-eine-kleine',
      'mozart-zauberflote-overture',
      'mozart-zauberflote-queen',
      'handel-water-music',
      'strauss-till-eulenspiegel',
      'corelli-op6-4',
      'purcell-dido-lament',
      'rossini-barber-overture',
      'bizet-carmen-overture-habanera',
      'beethoven-sym9',
      'verdi-nabucco-va-pensiero',
      'shostakovich-sym5',
      'mozart-piano-concerto-20',
      'paganini-caprice-24',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'berlioz-symphonie-fantastique',
      'smetana-moldau',
      'holst-planets',
      'williams-star-wars-suite',
      'schubert-erlkonig',
      'schubert-winterreise',
      'chopin-nocturnes-op9',
      'dvorak-sym9',
      'satie-gymnopedies',
      'debussy-suite-bergamasque',
      'debussy-la-mer',
    ]);

    for (const composer of COMPOSERS) {
      expect(composer.portraitSummary.length).toBeGreaterThan(50);
      expect(composer.laymanSummary.length).toBeGreaterThan(50);
      expect(getWorksForComposer(composer.id).length).toBeGreaterThanOrEqual(1);
    }

    // Verify coComposerIds clean support for Mussorgsky - Ravel and Max Richter - Vivaldi
    expect(getWorksForComposer('mussorgsky').map((w) => w.id)).toEqual([
      'mussorgsky-pictures',
    ]);
    expect(getWorksForComposer('ravel').map((w) => w.id)).toEqual([
      'mussorgsky-pictures',
      'ravel-bolero',
    ]);
    expect(getWorksForComposer('vivaldi').map((w) => w.id)).toEqual([
      'vivaldi-four-seasons',
      'richter-recomposed',
    ]);
    expect(getWorksForComposer('max-richter').map((w) => w.id)).toEqual([
      'richter-recomposed',
    ]);

    for (const performer of PERFORMERS) {
      expect(performer.artisticProfile.length).toBeGreaterThan(40);
      expect(performer.laymanProfile.length).toBeGreaterThan(40);
    }

    for (const work of SALON_WORKS) {
      expect(getWorkById(work.id)).toBe(work);
      expect(getComposerById(work.composerId)).toBeDefined();
      for (const coComposerId of work.coComposerIds ?? []) {
        expect(getComposerById(coComposerId)).toBeDefined();
      }
      expect(work.synopsisMusicological.length).toBeGreaterThan(150);
      expect(work.synopsisLayman.length).toBeGreaterThan(100);
      expect(work.comparativeListeningGuide.length).toBeGreaterThan(80);
      expect(work.comparativeListeningGuideLayman.length).toBeGreaterThan(80);
      expect(work.formalSections.length).toBeGreaterThanOrEqual(1);
      expect(work.recordings.length).toBeGreaterThanOrEqual(
        work.id === 'dubrovay-fellini' || work.id === 'telemann-hirten' ? 1 : 2,
      );
    }

    // Verify exact section counts for the 3 Wave 14 works and honest Schiff Var. 15 caveat
    expect(getWorkById('stravinsky-sacre')!.formalSections).toHaveLength(13);
    expect(getWorkById('mussorgsky-pictures')!.formalSections).toHaveLength(15);
    const goldberg = getWorkById('bach-bwv988')!;
    expect(goldberg.formalSections).toHaveLength(32);
    const var15 = goldberg.formalSections.find((s) => s.id === 'bwv988-var15')!;
    expect(var15.keySignature).toBe('g-moll');
    expect(var15.musicologicalAnalysis).toContain('Schiff');
    expect(var15.musicologicalAnalysis).toContain('némítva');
    expect(var15.laymanGuide).toContain('Ishizaka');
    const schiffRec = getRecordingById('bach-bwv988-schiff')!.recording;
    expect(schiffRec.interpretationCharacter).toContain('15. variáció');
    expect(schiffRec.interpretationCharacter).toContain('némítva');

    // Verify exact section counts for the 3 Wave 18 works and 6 Wave 20 works
    expect(getWorkById('vaughan-williams-lark')!.formalSections).toHaveLength(1);
    expect(getWorkById('mozart-ave-verum')!.formalSections).toHaveLength(1);
    expect(getWorkById('richter-recomposed')!.formalSections).toHaveLength(12);
    expect(getWorkById('leontovych-carol')!.formalSections).toHaveLength(1);
    expect(getWorkById('kodaly-galanta')!.formalSections).toHaveLength(1);
    expect(getWorkById('kodaly-hary-janos')!.formalSections).toHaveLength(6);
    expect(getWorkById('tchaikovsky-nutcracker')!.formalSections).toHaveLength(8);
    expect(getWorkById('handel-messiah')!.formalSections).toHaveLength(1);
    expect(getWorkById('gruber-silent-night')!.formalSections).toHaveLength(1);

    // Verify exact section counts for the 6 Wave 25 works
    expect(getWorkById('handel-messiah-part1')!.formalSections).toHaveLength(10);
    expect(getWorkById('telemann-trumpet-d')!.formalSections).toHaveLength(4);
    expect(getWorkById('telemann-hirten')!.formalSections).toHaveLength(12);
    expect(getWorkById('bach-bwv243')!.formalSections).toHaveLength(12);
    expect(getWorkById('bach-bwv140')!.formalSections).toHaveLength(7);
    expect(getWorkById('adam-o-holy-night')!.formalSections).toHaveLength(1);

    // Verify exact section counts for the 6 Wave 31 works
    expect(getWorkById('ravel-bolero')!.formalSections).toHaveLength(1);
    expect(getWorkById('prokofiev-romeo-juliet')!.formalSections).toHaveLength(1);
    expect(getWorkById('wagner-tristan')!.formalSections).toHaveLength(1);
    expect(getWorkById('strauss-zarathustra')!.formalSections).toHaveLength(9);
    expect(getWorkById('zimmer-interstellar')!.formalSections).toHaveLength(1);
    expect(getWorkById('rachmaninoff-op3-2')!.formalSections).toHaveLength(1);

    // Verify exact section counts for the 14 Wave 33 works
    expect(getWorkById('hurrian-hymn-h6')!.formalSections).toHaveLength(1);
    expect(
      getWorkById('greco-roman-seikilos-mesomedes')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('hildegard-o-ignis')!.formalSections).toHaveLength(1);
    expect(getWorkById('perotin-viderunt-omnes')!.formalSections).toHaveLength(1);
    expect(getWorkById('alfonso-cantigas')!.formalSections).toHaveLength(1);
    expect(
      getWorkById('machaut-messe-nostre-dame')!.formalSections,
    ).toHaveLength(6);
    expect(
      getWorkById('carmina-burana-medieval')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('danse-macabre-medieval')!.formalSections).toHaveLength(1);
    expect(getWorkById('josquin-ave-maria')!.formalSections).toHaveLength(1);
    expect(
      getWorkById('palestrina-missa-papae-marcelli')!.formalSections,
    ).toHaveLength(3);
    expect(getWorkById('bakfark-fantasia')!.formalSections).toHaveLength(1);
    expect(getWorkById('monteverdi-orfeo')!.formalSections).toHaveLength(1);
    expect(getWorkById('liszt-totentanz')!.formalSections).toHaveLength(1);
    expect(getWorkById('orff-carmina-burana')!.formalSections).toHaveLength(6);

    // Verify exact section counts for the 10 Wave 39 works
    expect(getWorkById('verdi-aida')!.formalSections).toHaveLength(1);
    expect(getWorkById('brahms-hungarian-dances')!.formalSections).toHaveLength(
      2,
    );
    expect(getWorkById('beethoven-sym5')!.formalSections).toHaveLength(4);
    expect(getWorkById('beethoven-egmont')!.formalSections).toHaveLength(1);
    expect(getWorkById('mozart-eine-kleine')!.formalSections).toHaveLength(4);
    expect(
      getWorkById('mozart-zauberflote-overture')!.formalSections,
    ).toHaveLength(1);
    expect(
      getWorkById('mozart-zauberflote-queen')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('handel-water-music')!.formalSections).toHaveLength(3);
    expect(
      getWorkById('strauss-till-eulenspiegel')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('corelli-op6-4')!.formalSections).toHaveLength(4);

    // Verify exact section counts for the 6 Wave 41 works
    expect(getWorkById('purcell-dido-lament')!.formalSections).toHaveLength(1);
    expect(getWorkById('rossini-barber-overture')!.formalSections).toHaveLength(
      1,
    );
    expect(
      getWorkById('bizet-carmen-overture-habanera')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('beethoven-sym9')!.formalSections).toHaveLength(4);
    expect(
      getWorkById('verdi-nabucco-va-pensiero')!.formalSections,
    ).toHaveLength(1);
    expect(getWorkById('shostakovich-sym5')!.formalSections).toHaveLength(4);

    // Verify exact section counts for the 4 Wave 43 works
    expect(
      getWorkById('berlioz-symphonie-fantastique')!.formalSections,
    ).toHaveLength(5);
    expect(getWorkById('smetana-moldau')!.formalSections).toHaveLength(9);
    expect(getWorkById('holst-planets')!.formalSections).toHaveLength(7);
    expect(
      getWorkById('williams-star-wars-suite')!.formalSections,
    ).toHaveLength(5);

    // Verify exact section counts for the 7 Wave 44 works
    expect(getWorkById('schubert-erlkonig')!.formalSections).toHaveLength(1);
    expect(getWorkById('schubert-winterreise')!.formalSections).toHaveLength(6);
    expect(getWorkById('chopin-nocturnes-op9')!.formalSections).toHaveLength(3);
    expect(getWorkById('dvorak-sym9')!.formalSections).toHaveLength(4);
    expect(getWorkById('satie-gymnopedies')!.formalSections).toHaveLength(1);
    expect(
      getWorkById('debussy-suite-bergamasque')!.formalSections,
    ).toHaveLength(4);
    expect(getWorkById('debussy-la-mer')!.formalSections).toHaveLength(3);
  });

  it('validates all 179 verified YouTube recordings (172 embeddable + 7 optional archival C embedRestricted, 100% embeddable A/B coverage) and exact section timings', () => {
    const expectedRecordings: Record<
      string,
      {
        videoId: string;
        durationSec: number;
        embedRestricted: boolean;
        timingSource: 'youtube-chapters' | 'score-verified' | 'curator-calibrated';
      }
    > = {
      'bach-bwv582-smits': {
        videoId: 'zzBXZ__LN_M',
        durationSec: 761,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv582-goode': {
        videoId: 'BVGHaffwJJs',
        durationSec: 793,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym7-kleiber': {
        videoId: 'QYVHvaFI6LM',
        durationSec: 2317,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym7-haitink': {
        videoId: 'Rd0HnxWm5CY',
        durationSec: 2511,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym7-orozco': {
        videoId: 'fWGCB81TFPQ',
        durationSec: 2708,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'liszt-s178-horowitz': {
        videoId: 'B4IXh4m7Jmg',
        durationSec: 1624,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'liszt-s178-gilels': {
        videoId: 'ONVU-AWtWEo',
        durationSec: 1798,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'liszt-s178-arrau': {
        videoId: 'y-qPD33JGns',
        durationSec: 1942,
        embedRestricted: true,
        timingSource: 'youtube-chapters',
      },
      'brahms-sym4-orozco': {
        videoId: 'o69YVL_XKJo',
        durationSec: 2625,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'brahms-sym4-stutzmann': {
        videoId: 'lKllRGGWdfs',
        durationSec: 2598,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mahler-sym5-orozco': {
        videoId: 'fEGNNuEM3Fc',
        durationSec: 4598,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mahler-sym5-nelsons': {
        videoId: 'oky-C8CUQUg',
        durationSec: 4570,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bartok-sz106-reiner': {
        videoId: 'QElT9KD4uX8',
        durationSec: 1680,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bartok-sz106-petrenko': {
        videoId: '2EsNGS9vYe8',
        durationSec: 2054,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'puccini-tosca-pavarotti': {
        videoId: 'UuQdEyz6b6w',
        durationSec: 189,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'puccini-tosca-domingo': {
        videoId: '5-AF1T4OehM',
        durationSec: 177,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'dubrovay-fellini-balazs': {
        videoId: 'KH7k3ZviV_w',
        durationSec: 943,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'vivaldi-seasons-jansen': {
        videoId: 'YUtIGmRNef4',
        durationSec: 2548,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'vivaldi-seasons-voices': {
        videoId: 'aryDMAP6oug',
        durationSec: 2523,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'haydn-sym94-fischer': {
        videoId: 'IXw5l7lFapY',
        durationSec: 1441,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'haydn-sym94-nelsons': {
        videoId: 'Pb4nRgwQ5Jk',
        durationSec: 1484,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv248-sato': {
        videoId: 'PhhRDst_l10',
        durationSec: 1539,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv248-gardiner': {
        videoId: 'zpaNo4mWRBE',
        durationSec: 1560,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'corelli-op6-8-hr': {
        videoId: 'e68h3Qwm2OA',
        durationSec: 967,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'corelli-op6-8-voices': {
        videoId: 'DV5hkE_D_q4',
        durationSec: 894,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'stravinsky-sacre-macelaru': {
        videoId: '5iP3jjNDb4o',
        durationSec: 2147,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'stravinsky-sacre-rattle-brso': {
        videoId: 'KKk8gr1chTc',
        durationSec: 2043,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'stravinsky-sacre-stravinsky': {
        videoId: 'oVjftpDZTf8',
        durationSec: 1895,
        embedRestricted: true,
        timingSource: 'youtube-chapters',
      },
      'mussorgsky-pictures-solti': {
        videoId: 'uIMwN7Dxz7M',
        durationSec: 2007,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mussorgsky-pictures-fedoseyev': {
        videoId: 'O31KPk5xnBg',
        durationSec: 2042,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mussorgsky-pictures-bychkov': {
        videoId: 'XwJMpQiqCm4',
        durationSec: 2153,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mussorgsky-pictures-altinoglu': {
        videoId: 'gexw3NUTVxk',
        durationSec: 2197,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv988-ishizaka': {
        videoId: '15ezpwCHtJs',
        durationSec: 4943,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv988-schiff': {
        videoId: 'MHFuaaGpGKQ',
        durationSec: 4591,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'vw-lark-little-davis': {
        videoId: 'wkiom8l6xeE',
        durationSec: 936,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'vw-lark-brown-marriner': {
        videoId: 'xUxYtr1Z1VY',
        durationSec: 970,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'vw-lark-hahn': {
        videoId: 'IOWN5fQnzGk',
        durationSec: 936,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-ave-cleobury': {
        videoId: 'fi2sJ0-BNgE',
        durationSec: 164,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-ave-petrenko': {
        videoId: 'OclZWfE_uvs',
        durationSec: 181,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-ave-seraphic': {
        videoId: 'OByoTbEZ8io',
        durationSec: 224,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'richter-hope-2012': {
        videoId: 'Vz1zK2szEM8',
        durationSec: 2640,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'richter-unsung-2022': {
        videoId: 'hLZ6c4ZLxUY',
        durationSec: 2776,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'richter-score-2025': {
        videoId: 'FEyGeWeKYd0',
        durationSec: 2723,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv988-rondeau': {
        videoId: '1AtOPiG5jyk',
        durationSec: 5649,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv988-gould-1955': {
        videoId: '23XgvXfTpG8',
        durationSec: 2317,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'leontovych-carol-shchedryk': {
        videoId: 'mhzsPtAAd4c',
        durationSec: 96,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'leontovych-carol-williams': {
        videoId: 'RGqVS6ONO4Y',
        durationSec: 86,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'leontovych-carol-pentatonix': {
        videoId: 'WSUFzC6_fp8',
        durationSec: 250,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'kodaly-galanta-fischer': {
        videoId: 'daepERU8rnE',
        durationSec: 936,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'kodaly-galanta-carydis': {
        videoId: '-4eJH9W84pU',
        durationSec: 1335,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'kodaly-hary-valcuha': {
        videoId: 'ym2QvHQNyPU',
        durationSec: 1666,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'kodaly-hary-score': {
        videoId: 'kJQagBaaDFQ',
        durationSec: 1473,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'tchaikovsky-nutcracker-nesterowicz': {
        videoId: 'aB1eMfylQhE',
        durationSec: 1450,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'tchaikovsky-nutcracker-score': {
        videoId: 'yQNJvhdh-Y0',
        durationSec: 1361,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'handel-messiah-royal': {
        videoId: 'IUZEtVbJT5c',
        durationSec: 262,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'handel-messiah-voces8': {
        videoId: 'Qac_VUxlE7o',
        durationSec: 229,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'gruber-silent-vienna': {
        videoId: 'vKvKMgR8H7k',
        durationSec: 208,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'gruber-silent-kings-singers': {
        videoId: 'lHolWf95yEE',
        durationSec: 188,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'handel-messiah-p1-abs': {
        videoId: '2-QV_I-xseA',
        durationSec: 3365,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'handel-messiah-p1-aam': {
        videoId: 'XiBHbadRVBU',
        durationSec: 3410,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'telemann-td-score': {
        videoId: 'N7ec-wOSQeM',
        durationSec: 444,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'telemann-td-chamber': {
        videoId: 'CYvz2BW4k8I',
        durationSec: 460,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'telemann-hirten-remy': {
        videoId: 'XQiRRkxT9LU',
        durationSec: 1893,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv243-nbs': {
        videoId: 'EsUWG2axB3w',
        durationSec: 1709,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv243-haim': {
        videoId: '3EPk6zOaLH0',
        durationSec: 1934,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv140-nbs': {
        videoId: 'DqZE54i-muE',
        durationSec: 1737,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bach-bwv140-makris': {
        videoId: '3K_RVdLAiFI',
        durationSec: 1630,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'adam-ohn-pavarotti-domingo': {
        videoId: 'V7uiqRCW6I8',
        durationSec: 256,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'adam-ohn-kings': {
        videoId: 'e5c4370E2aQ',
        durationSec: 333,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'adam-ohn-voces8': {
        videoId: 'qskSyOkXCrs',
        durationSec: 221,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'ravel-bolero-altinoglu': {
        videoId: 'rukOXP3YcwQ',
        durationSec: 1209,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'ravel-bolero-spinosi': {
        videoId: '_dGOLLEkzJw',
        durationSec: 911,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'prokofiev-rj-gergiev': {
        videoId: 'Z_hOR50u7ek',
        durationSec: 329,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'prokofiev-rj-cleveland': {
        videoId: 'yH64s09G00c',
        durationSec: 179,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'wagner-tristan-barenboim': {
        videoId: 'n4bqRlNSQQE',
        durationSec: 1093,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'wagner-tristan-orozco': {
        videoId: '5NvUyCdKAxM',
        durationSec: 1257,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'strauss-zarathustra-orozco': {
        videoId: 'GfwAPg4rQQE',
        durationSec: 2062,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'strauss-zarathustra-bychkov': {
        videoId: 'AThcGKbgrFI',
        durationSec: 2231,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'zimmer-interstellar-imperial': {
        videoId: 'Yo98PdmGzvo',
        durationSec: 403,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'zimmer-interstellar-lapwood': {
        videoId: 'ieFGwtEa9Qo',
        durationSec: 468,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rachmaninoff-op3-2-gilels': {
        videoId: 'YHmuu2SQ824',
        durationSec: 248,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rachmaninoff-op3-2-lugansky': {
        videoId: 'qnEfzOHdOXM',
        durationSec: 295,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rachmaninoff-op3-2-composer': {
        videoId: 'yKbTbkgaF00',
        durationSec: 226,
        embedRestricted: true,
        timingSource: 'curator-calibrated',
      },
      'hurrian-h6-levy': {
        videoId: '64aouN2oohM',
        durationSec: 339,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'hurrian-h6-dumbrill': {
        videoId: 'gynhfxQ1IO4',
        durationSec: 221,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'hurrian-h6-pringle': {
        videoId: 'w8tfBLvlN98',
        durationSec: 273,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'greco-roman-seikilo-palera': {
        videoId: 'QtZcsvBbPJM',
        durationSec: 169,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'greco-roman-levy-seikilos': {
        videoId: 'c4lsmdt_3LQ',
        durationSec: 208,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'greco-roman-faraji-mesomedes': {
        videoId: 'G1rf-Q6WmNc',
        durationSec: 209,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'hildegard-o-ignis-harpadei': {
        videoId: 'yNiRNiqzRsc',
        durationSec: 297,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'hildegard-o-ignis-academy': {
        videoId: '38AmZFhsa_c',
        durationSec: 379,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'perotin-viderunt-score': {
        videoId: 'W6TjML5oor4',
        durationSec: 679,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'perotin-viderunt-cathedral': {
        videoId: '2IwXtqYM-Wk',
        durationSec: 663,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'alfonso-cantigas-arany': {
        videoId: 'm3P2xWSS5YA',
        durationSec: 161,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'alfonso-cantigas-enharmonia': {
        videoId: 'BPsfdo9FcfU',
        durationSec: 224,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'machaut-messe-organum': {
        videoId: '1gEV42RKf6E',
        durationSec: 3268,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'machaut-messe-graindelavoix': {
        videoId: 'w_2OnhEB-8E',
        durationSec: 4412,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'carmina-med-micrologus': {
        videoId: 'fyD1exfAp3k',
        durationSec: 357,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'carmina-med-arany': {
        videoId: 'ZlipG4F3WeE',
        durationSec: 182,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'danse-med-condor': {
        videoId: 'nrUvOL7CVvk',
        durationSec: 255,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'danse-med-bartholomew': {
        videoId: 'jJmuMCpiVEc',
        durationSec: 475,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'josquin-ave-maria-voces8': {
        videoId: 'kyGlFisv7Ng',
        durationSec: 357,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'josquin-ave-maria-tallis': {
        videoId: 'scQ5YBRpwNg',
        durationSec: 327,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'palestrina-marcelli-tallis': {
        videoId: '6RfiPXiXneY',
        durationSec: 1874,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'palestrina-marcelli-dresden': {
        videoId: 'KSmT4VIjEtI',
        durationSec: 961,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'bakfark-fantasia9-benko': {
        videoId: 'yA08_ALF5_E',
        durationSec: 146,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'bakfark-fantasia9-kecskes': {
        videoId: 'xIEHIO_OeKw',
        durationSec: 216,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'monteverdi-orfeo-garsington': {
        videoId: 'uJgQclZZSO0',
        durationSec: 320,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'monteverdi-orfeo-alessandrini': {
        videoId: 'JnYaVGI3mA4',
        durationSec: 109,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'monteverdi-orfeo-dessay': {
        videoId: 'NIr_SWt_NzY',
        durationSec: 443,
        embedRestricted: true,
        timingSource: 'curator-calibrated',
      },
      'liszt-totentanz-chamayou': {
        videoId: 'ZrmaZGjWg1I',
        durationSec: 1080,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'liszt-totentanz-berezovsky': {
        videoId: 'VXtS9eOOuuY',
        durationSec: 1280,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'liszt-totentanz-matsuev-kocsis': {
        videoId: 'Iow2olsuZoM',
        durationSec: 875,
        embedRestricted: true,
        timingSource: 'curator-calibrated',
      },
      'orff-cb-macelaru': {
        videoId: 'Yb6jULNu5ik',
        durationSec: 3656,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'orff-cb-uctv': {
        videoId: 'QEllLECo4OM',
        durationSec: 4270,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'verdi-aida-siri': {
        videoId: 'b8Lhb3XZxpk',
        durationSec: 400,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'verdi-aida-yoncheva': {
        videoId: '9DGFodTDVhY',
        durationSec: 448,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'verdi-aida-sumegi': {
        videoId: 'P7CQGZspM9c',
        durationSec: 418,
        embedRestricted: true,
        timingSource: 'curator-calibrated',
      },
      'brahms-hd-fourhands': {
        videoId: '1r0yzwzWgvQ',
        durationSec: 2703,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'brahms-hd-yus': {
        videoId: 'h0uMDupsVXg',
        durationSec: 471,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'brahms-hd-dorati': {
        videoId: 'wWFh3zafGQU',
        durationSec: 719,
        embedRestricted: true,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym5-orozco': {
        videoId: 'fuPrcnpIRx8',
        durationSec: 2307,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym5-fischer': {
        videoId: 'a9UApyClFKA',
        durationSec: 2115,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-egmont-orozco': {
        videoId: 'ZVYqXJeYNKA',
        durationSec: 519,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'beethoven-egmont-masur': {
        videoId: '0oaazxCPNwU',
        durationSec: 575,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-k525-gewandhaus': {
        videoId: 'czBSj6_6rkE',
        durationSec: 1179,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mozart-k525-davis': {
        videoId: '1E-qWsJceDk',
        durationSec: 1131,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mozart-zf-ov-peltokoski': {
        videoId: 'qKE7yrm0EP4',
        durationSec: 397,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-zf-ov-zander': {
        videoId: '99VWYcapgq4',
        durationSec: 457,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-zf-queen-miklosa': {
        videoId: 'hWnMlQ4-isc',
        durationSec: 183,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'mozart-zf-queen-damrau': {
        videoId: 'YuBeBjqKSGQ',
        durationSec: 180,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'handel-water-fibo': {
        videoId: 'JWmGI_8dE3Q',
        durationSec: 2744,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'handel-water-akamus': {
        videoId: 'EVAB2z1RPu4',
        durationSec: 3252,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'strauss-till-weigle': {
        videoId: 'SS7dy3c8gZM',
        durationSec: 999,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'strauss-till-bychkov': {
        videoId: 'XxO6Rz4ADKI',
        durationSec: 964,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'corelli-op6-4-voices': {
        videoId: '3smZkpqXYHs',
        durationSec: 575,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'corelli-op6-4-bremer': {
        videoId: 'mT5blCePy9g',
        durationSec: 570,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'purcell-dido-christie': {
        videoId: 'Kbyv59mbtL0',
        durationSec: 261,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'purcell-dido-dennis': {
        videoId: '-H--Z9UzQYE',
        durationSec: 267,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rossini-barber-fasolis': {
        videoId: '6DeiWP6Q0N0',
        durationSec: 434,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rossini-barber-bonato': {
        videoId: 's6FP5Luuoz0',
        durationSec: 421,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'bizet-carmen-garanca': {
        videoId: 'buHQnRVYgIA',
        durationSec: 302,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'bizet-carmen-deniese': {
        videoId: '37L-U1zendY',
        durationSec: 359,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'beethoven-sym9-orozco': {
        videoId: 'gT91esZK90I',
        durationSec: 4335,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'beethoven-sym9-savall': {
        videoId: 'FwDo7MdaxhA',
        durationSec: 4059,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'verdi-nabucco-chung': {
        videoId: 'AQuXjzq2mYk',
        durationSec: 315,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'verdi-nabucco-conlon': {
        videoId: 'aiSSz0snWzA',
        durationSec: 306,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'shostakovich-sym5-afkham': {
        videoId: 'cg0M4LzEITQ',
        durationSec: 3336,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'shostakovich-sym5-bychkov': {
        videoId: 'YWwssdM6BVY',
        durationSec: 2755,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mozart-pc20-ax-afkham': {
        videoId: 'VSfnid4FNzc',
        durationSec: 2002,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'mozart-pc20-vladar-haenchen': {
        videoId: 'IuDx-QPDGhc',
        durationSec: 1697,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'paganini-cap24-hahn': {
        videoId: 'UcL0IsklM3M',
        durationSec: 303,
        embedRestricted: false,
        timingSource: 'score-verified',
      },
      'paganini-cap24-garrett': {
        videoId: 'zY5zbC_lF_k',
        durationSec: 396,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'dvorak-cello-kobekina-jarvi': {
        videoId: 'wBFeeOt_SGY',
        durationSec: 2383,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'dvorak-cello-hecker-kreizberg': {
        videoId: 'khatbX3YTXQ',
        durationSec: 2462,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'rachmaninoff-pc2-fedorova-panteleev': {
        videoId: 'rEGOihjqO9w',
        durationSec: 2269,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'rachmaninoff-pc2-sumino-altinoglu': {
        videoId: 'F1PgWQFujxU',
        durationSec: 2172,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'berlioz-fantastique-orozco-estrada': {
        videoId: 'AgXW-57UDMc',
        durationSec: 3785,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'berlioz-fantastique-salonen': {
        videoId: 'BqVojmQB_4s',
        durationSec: 3398,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'smetana-moldau-bychkov': {
        videoId: 'fiOGCwZGgXY',
        durationSec: 798,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'smetana-moldau-boer': {
        videoId: 'zey64tWF22M',
        durationSec: 847,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'holst-planets-wolff': {
        videoId: 'HP5xhyPn58U',
        durationSec: 3281,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'holst-planets-manze': {
        videoId: '8mJQliEacCI',
        durationSec: 3032,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'williams-star-wars-di-vittorio': {
        videoId: 'OxyDuSrqRAo',
        durationSec: 1969,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'williams-star-wars-stil': {
        videoId: '7fnVRDzpvjQ',
        durationSec: 2102,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'schubert-erlkonig-goerne-haefliger': {
        videoId: 'lTjXk-cPkrY',
        durationSec: 226,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'schubert-erlkonig-krimmel-bushakevitz': {
        videoId: 'm0Wwr582RGs',
        durationSec: 250,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'schubert-winterreise-quasthoff-barenboim': {
        videoId: 'CoaLTCeeYQk',
        durationSec: 4939,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'schubert-winterreise-fischer-dieskau-moore': {
        videoId: 'RqmTyDB17Ig',
        durationSec: 4257,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'chopin-op9-niemczuk': {
        videoId: 'Z0lHWkPHM3U',
        durationSec: 1041,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'chopin-op9-gurevich-higuchi-prati': {
        videoId: 'AGhKE1wgoS0',
        durationSec: 1017,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'dvorak-sym9-orozco-estrada': {
        videoId: 'jOofzffyDSA',
        durationSec: 3052,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'dvorak-sym9-paavo-jarvi': {
        videoId: 'uOmaQSqnPfw',
        durationSec: 2635,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'satie-gymnopedies-thurzo': {
        videoId: 'RpdyBGAShYI',
        durationSec: 693,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'satie-gymnopedies-de-leeuw': {
        videoId: 'KlM5KOj1koU',
        durationSec: 798,
        embedRestricted: false,
        timingSource: 'curator-calibrated',
      },
      'debussy-bergamasque-lugansky': {
        videoId: '8ZBgK55tyds',
        durationSec: 1071,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'debussy-bergamasque-canino': {
        videoId: 'Tgd228choME',
        durationSec: 945,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'debussy-lamer-haitink-rco': {
        videoId: 'fe1pB9KqHRg',
        durationSec: 1643,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
      'debussy-lamer-altinoglu-hr': {
        videoId: 'y1hWp4pQpAs',
        durationSec: 1651,
        embedRestricted: false,
        timingSource: 'youtube-chapters',
      },
    };

    const seenRecordingIds = new Set<string>();
    let embeddableCount = 0;
    let restrictedCount = 0;

    for (const work of SALON_WORKS) {
      // Every canonical work must have an embeddable default Recording A,
      // and every multi-recording work must have at least 2 in-app playable recordings (v38).
      expect(work.recordings[0]?.embedRestricted).toBe(false);
      if (work.recordings.length >= 2) {
        const playableInWork = work.recordings.filter(
          (r) => !r.embedRestricted,
        ).length;
        expect(playableInWork).toBeGreaterThanOrEqual(2);
      }
      // v38 editorial hygiene: never leak "beágyazva azonnal lejátszható" or "külső YouTube" into user prose
      const technicalLeakPattern = /beágyazva|beágyazott|külső YouTube/i;
      expect(work.comparativeListeningGuide).not.toMatch(technicalLeakPattern);
      expect(work.comparativeListeningGuideLayman).not.toMatch(
        technicalLeakPattern,
      );
      for (const section of work.formalSections) {
        expect(section.musicologicalAnalysis).not.toMatch(technicalLeakPattern);
        expect(section.laymanGuide).not.toMatch(technicalLeakPattern);
        for (const focusItem of section.listeningFocus) {
          expect(focusItem).not.toMatch(technicalLeakPattern);
        }
      }
      for (const recording of work.recordings) {
        expect(recording.performerSummary).not.toMatch(technicalLeakPattern);
        expect(recording.interpretationCharacter).not.toMatch(
          technicalLeakPattern,
        );
        expect(recording.recommendedFor).not.toMatch(technicalLeakPattern);
        expect(seenRecordingIds.has(recording.id)).toBe(false);
        seenRecordingIds.add(recording.id);

        const expected = expectedRecordings[recording.id];
        expect(expected).toBeDefined();
        expect(recording.youtubeVideoId).toBe(expected?.videoId);
        expect(recording.totalDurationSec).toBe(expected?.durationSec);
        expect(isValidYoutubeVideoId(recording.youtubeVideoId)).toBe(true);
        expect(recording.embedRestricted).toBe(expected?.embedRestricted);
        expect(recording.embedVerified).toBe(!expected?.embedRestricted);
        expect(recording.timingSource).toBe(expected?.timingSource);

        if (recording.embedRestricted) {
          restrictedCount += 1;
        } else {
          embeddableCount += 1;
        }

        for (const performerId of recording.performerIds) {
          expect(getPerformerById(performerId)).toBeDefined();
        }

        const validation = validateSectionTimingsForWork(
          work,
          recording.sectionTimings,
          recording.totalDurationSec,
        );
        expect(validation).toEqual({ valid: true });
        expect(getRecordingById(recording.id)?.recording).toBe(recording);
      }
    }

    expect(seenRecordingIds.size).toBe(179);
    expect(embeddableCount).toBe(172);
    expect(restrictedCount).toBe(7);
  });

  it('maintains 100% referential integrity across the 4-pillar knowledge graph and 157 bibliography citations', () => {
    expect(KNOWLEDGE_PILLARS).toHaveLength(4);
    expect(KNOWLEDGE_PILLARS.map((p) => p.id)).toEqual([
      'form-architecture',
      'harmony-tonality',
      'performance-practice',
      'historical-context',
    ]);

    expect(KNOWLEDGE_NODES).toHaveLength(78);
    expect(getNodesByPillar('form-architecture')).toHaveLength(28);
    expect(getNodesByPillar('harmony-tonality')).toHaveLength(17);
    expect(getNodesByPillar('performance-practice')).toHaveLength(17);
    expect(getNodesByPillar('historical-context')).toHaveLength(16);

    for (const pillar of KNOWLEDGE_PILLARS) {
      expect(getNodesByPillar(pillar.id).length).toBeGreaterThanOrEqual(8);
    }

    const wave27OpenAccessCitationIds = [
      'peach-2015',
      'marlowe-2020',
      'caplin-2010',
      'wells-2017',
      'petersen-2013',
      'baileyshea-2012',
      'horlacher-2001',
      'baragwanath-2008',
      'grabocz-2006',
      'mastic-2015',
      'melamed-2015',
      'braunschweig-2023',
      'woodruff-2006',
      'beavers-2021',
      'rector-2021',
      'suurpaa-2024',
      'izergina-2020',
      'peresunko-2019',
      'pavai-2022',
      'komarov-2025',
      'willner-1996',
      'pakozdi-2013',
      'horez-2020',
      'boyle-2017',
      'coca-2013',
      'remes-2020',
      'lebel-1996',
      'omt-sonata-theory',
      'omt-modal-mixture',
      'omt-meter-rhythm',
    ];
    const wave31OpenAccessCitationIds = [
      'bhogal-2020',
      'bazayev-2018',
      'rothgeb-1995',
      'baila-2024',
      'lehman-2013',
      'johnston-2014',
    ];
    const wave33OpenAccessCitationIds = [
      'rahn-2022',
      'nikolsky-2016',
      'bergua-cavero-2013',
      'campbell-2013',
      'poirier-quinot-2025',
      'nunes-le-page-2022',
      'brea-lopez-2004',
      'linklater-2000',
      'lehtonen-1996',
      'greenia-sanchez-2021',
      'wibberley-1996',
      'pahl-2025',
      'wieczorek-2023',
      'duerhammer-2011',
      'brooks-2003',
      'kertz-welzel-2023',
    ];
    const wave36OpenAccessCitationIds = [
      'mccandless-2013',
      'lucas-2018',
    ];
    const wave39OpenAccessCitationIds = [
      'blaszkiewicz-2022',
      'rothstein-2008',
      'platt-2012',
      'kolkowski-2015',
      'comen-2018',
      'bakulina-2017',
      'durand-2017',
      'macneil-2010',
      'grebneva-2018',
    ];
    const wave41OpenAccessCitationIds = [
      'ockelford-2009',
      'shea-2020',
      'milella-2022',
      'pipas-2025',
      'robin-2020',
      'noorduin-2020',
      'stayer-1995',
      'bonomi-2013',
      'hussey-2003',
      'brown-2009',
    ];
    const wave41AllCitationIds = [
      'ockelford-2009',
      'shea-2020',
      'milella-2022',
      'pipas-2025',
      'robin-2020',
      'noorduin-2020',
      'stayer-1995',
      'bonomi-2013',
      'parker-2012',
      'hussey-2003',
      'brown-2009',
      'fairclough-2018',
    ];
    const wave42OpenAccessCitationIds = [
      'maliniak-2025',
      'leitmeir-2023',
      'zhou-2012',
      'bian-2017',
      'chung-1988',
      'turner-2015',
      'till-2010',
      'bristow-sep-enlightenment',
      'ginsborg-sep-kant-aesthetics',
      'thornton-iep-freud',
      'bell-sep-communitarianism',
    ];
    const wave43OpenAccessCitationIds = [
      'kania-2017',
      'gorodeisky-2016',
      'fodor-2011',
      'lee-2023',
      'salmonson-2019',
      'santoso-2023',
      'doge-2018',
      'veenstra-2017',
      'lisi-2026',
      'atkinson-2019',
      'medina-gray-2019',
    ];
    const wave44OpenAccessCitationIds = [
      'coca-2010',
      'loges-2021',
      'rusch-2014',
      'rothstein-2005',
      'lehner-2010',
      'unlu-dinc-2024',
      'vejvodova-2019',
      'schick-1994',
      'dayan-2009',
      'marion-2007',
      'mcfarland-2009',
      'stankis-2015',
      'taylor-hurley-2015',
      'garcia-quinones-2022',
      'lundblad-2022',
      'omt-collections-2021',
    ];
    const wave27OpenAccessSet = new Set([
      ...wave27OpenAccessCitationIds,
      ...wave31OpenAccessCitationIds,
      ...wave33OpenAccessCitationIds,
      ...wave36OpenAccessCitationIds,
      ...wave39OpenAccessCitationIds,
      ...wave41OpenAccessCitationIds,
      ...wave41AllCitationIds,
      ...wave42OpenAccessCitationIds,
      ...wave43OpenAccessCitationIds,
      ...wave44OpenAccessCitationIds,
    ]);

    expect(LITERATURE_CITATIONS).toHaveLength(157);
    expect(LITERATURE_CITATIONS.map((c) => c.id)).toEqual([
      'lendvai-1955',
      'kroo-1980',
      'somfai-1996',
      'rosen-1977',
      'harnoncourt-1989',
      'williams-2003',
      'kovacs-2013',
      'stauffer-2024',
      'repp-1990',
      'hamburger-1986',
      'walker-1989',
      'frisch-2003',
      'adorno-1960',
      'merrick-2011',
      'loges-2012',
      'zychowicz-2011',
      'budden-2002',
      'talbot-2000',
      'landon-1976',
      'allsop-1999',
      'wolff-2000',
      'dubrovay-mma-wiki',
      'solymosi-tari-2015',
      'smith-2016',
      'van-boer-2017',
      'hodgson-2020',
      'friedman-2025',
      'proksch-2009',
      'taruskin-1996',
      'hill-2000',
      'russ-1992',
      'williams-2001',
      'mcadams-2022',
      'weir-2013',
      'jarvinen-2013',
      'kennedy-1964',
      'einstein-1945',
      'fink-2005',
      'eosze-1977',
      'burrows-1991',
      'wiley-1985',
      'studwell-1995',
      'zohn-2008',
      'durr-2005',
      ...wave27OpenAccessCitationIds,
      ...wave31OpenAccessCitationIds,
      ...wave33OpenAccessCitationIds,
      ...wave36OpenAccessCitationIds,
      ...wave39OpenAccessCitationIds,
      ...wave41AllCitationIds,
      ...wave42OpenAccessCitationIds,
      ...wave43OpenAccessCitationIds,
      ...wave44OpenAccessCitationIds,
    ]);

    const workIds = new Set(SALON_WORKS.map((w) => w.id));
    const sectionIds = new Set(
      SALON_WORKS.flatMap((w) => w.formalSections.map((s) => s.id)),
    );
    const nodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));
    const citationIds = new Set(LITERATURE_CITATIONS.map((c) => c.id));

    for (const citation of LITERATURE_CITATIONS) {
      expect(citation.laymanSummary.length).toBeGreaterThan(40);
      expect(citation.relatedConceptIds.length).toBeGreaterThan(0);
      expect(FABRICATED_PAGE_PATTERN.test(citation.formattedCitation)).toBe(
        false,
      );
      expect(FABRICATED_PAGE_PATTERN.test(citation.relevanceSummary)).toBe(
        false,
      );
      expect(FABRICATED_PAGE_PATTERN.test(citation.laymanSummary)).toBe(false);
      for (const workId of citation.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const conceptId of citation.relatedConceptIds) {
        expect(nodeIds.has(conceptId)).toBe(true);
      }
    }

    for (const node of KNOWLEDGE_NODES) {
      for (const workId of node.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const sectionId of node.relatedSectionIds) {
        expect(sectionIds.has(sectionId)).toBe(true);
      }
      for (const citationId of node.citationIds) {
        expect(citationIds.has(citationId)).toBe(true);
      }
    }

    for (const work of SALON_WORKS) {
      expect(getNodesForWork(work.id).length).toBeGreaterThan(0);
      expect(getEdgesForWork(work.id).length).toBeGreaterThan(0);
      const workCitations = getCitationsForWork(work.id);
      expect(workCitations.length).toBeGreaterThanOrEqual(2);
      expect(
        workCitations.some((citation) => wave27OpenAccessSet.has(citation.id)),
      ).toBe(true);

      for (const nodeId of work.knowledgeNodeIds) {
        expect(nodeIds.has(nodeId)).toBe(true);
      }
      for (const citationId of work.citationIds) {
        expect(citationIds.has(citationId)).toBe(true);
      }
      for (const section of work.formalSections) {
        for (const conceptId of section.relatedConceptIds) {
          expect(nodeIds.has(conceptId)).toBe(true);
          expect(work.knowledgeNodeIds).toContain(conceptId);
        }
      }
    }

    expect(getWorkById('bartok-sz106')?.citationIds).toContain('kovacs-2013');
    expect(getWorkById('bach-bwv582')?.citationIds).toContain('stauffer-2024');
    expect(getWorkById('beethoven-sym7')?.citationIds).toContain('repp-1990');
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'hamburger-1986',
    );
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'walker-1989',
    );
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'merrick-2011',
    );
    expect(getWorkById('brahms-sym4')?.citationIds).toContain('frisch-2003');
    expect(getWorkById('brahms-sym4')?.citationIds).toContain('loges-2012');
    expect(getWorkById('mahler-sym5')?.citationIds).toContain('adorno-1960');
    expect(getWorkById('mahler-sym5')?.citationIds).toContain('zychowicz-2011');
    expect(getWorkById('dubrovay-fellini')?.citationIds).toContain(
      'solymosi-tari-2015',
    );
    expect(getWorkById('corelli-op6-8')?.citationIds).toContain('smith-2016');
    expect(getWorkById('corelli-op6-8')?.citationIds).toContain('van-boer-2017');
    expect(getWorkById('haydn-sym94')?.citationIds).toContain('hodgson-2020');
    expect(getWorkById('haydn-sym94')?.citationIds).toContain('friedman-2025');
    expect(getWorkById('haydn-sym94')?.citationIds).toContain('proksch-2009');
    expect(getWorkById('beethoven-sym7')?.citationIds).toContain('proksch-2009');
    expect(getWorkById('stravinsky-sacre')?.citationIds).toContain('taruskin-1996');
    expect(getWorkById('stravinsky-sacre')?.citationIds).toContain('hill-2000');
    expect(getWorkById('stravinsky-sacre')?.citationIds).toContain('mcadams-2022');
    expect(getWorkById('stravinsky-sacre')?.citationIds).toContain('weir-2013');
    expect(getWorkById('stravinsky-sacre')?.citationIds).toContain('jarvinen-2013');
    expect(getWorkById('mussorgsky-pictures')?.citationIds).toContain('russ-1992');
    expect(getWorkById('mussorgsky-pictures')?.citationIds).toContain('mcadams-2022');
    expect(getWorkById('haydn-sym94')?.citationIds).toContain('mcadams-2022');
    expect(getWorkById('mahler-sym5')?.citationIds).toContain('mcadams-2022');
    expect(getWorkById('bach-bwv988')?.citationIds).toContain('williams-2001');
    expect(getWorkById('vaughan-williams-lark')?.citationIds).toContain(
      'kennedy-1964',
    );
    expect(getWorkById('mozart-ave-verum')?.citationIds).toContain(
      'einstein-1945',
    );
    expect(getWorkById('mozart-ave-verum')?.citationIds).toContain('rosen-1977');
    expect(getWorkById('richter-recomposed')?.citationIds).toContain('fink-2005');
    expect(getWorkById('richter-recomposed')?.citationIds).toContain(
      'talbot-2000',
    );

    for (const section of getWorkById('mahler-sym5')!.formalSections) {
      expect(section.listeningFocus.length).toBeGreaterThanOrEqual(5);
    }

    for (const edge of KNOWLEDGE_EDGES) {
      expect(workIds.has(edge.sourceWorkId)).toBe(true);
      expect(workIds.has(edge.targetWorkId)).toBe(true);
      expect(nodeIds.has(edge.bridgeNodeId)).toBe(true);
    }
  });

  it('enforces strict bidirectional citation symmetry for works and knowledge nodes', () => {
    const citationsById = new Map(
      LITERATURE_CITATIONS.map((citation) => [citation.id, citation]),
    );
    const worksById = new Map(SALON_WORKS.map((work) => [work.id, work]));
    const nodesById = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));

    for (const work of SALON_WORKS) {
      for (const citationId of work.citationIds) {
        const citation = citationsById.get(citationId);
        expect(citation).toBeDefined();
        expect(citation?.relatedWorkIds).toContain(work.id);
      }
    }

    for (const citation of LITERATURE_CITATIONS) {
      for (const workId of citation.relatedWorkIds) {
        const work = worksById.get(workId);
        expect(work).toBeDefined();
        expect(work?.citationIds).toContain(citation.id);
      }
    }

    for (const node of KNOWLEDGE_NODES) {
      for (const citationId of node.citationIds) {
        const citation = citationsById.get(citationId);
        expect(citation).toBeDefined();
        expect(citation?.relatedConceptIds).toContain(node.id);
      }
    }

    for (const citation of LITERATURE_CITATIONS) {
      for (const conceptId of citation.relatedConceptIds) {
        const node = nodesById.get(conceptId);
        expect(node).toBeDefined();
        expect(node?.citationIds).toContain(citation.id);
      }
    }

    // Strict bidirectional symmetry between works and knowledge nodes
    for (const node of KNOWLEDGE_NODES) {
      for (const workId of node.relatedWorkIds) {
        const work = worksById.get(workId);
        expect(work).toBeDefined();
        expect(work?.knowledgeNodeIds).toContain(node.id);
      }
    }

    for (const work of SALON_WORKS) {
      for (const nodeId of work.knowledgeNodeIds) {
        const node = nodesById.get(nodeId);
        expect(node).toBeDefined();
        expect(node?.relatedWorkIds).toContain(work.id);
      }
    }
  });

  it('validates Wave 44 LIBRARY_SOURCES and CONCEPT_WIKIPEDIA_LINKS integrity (124 journals, 33 monographs, 287 Wikipedia, 68 IMSLP scores, 81 MEK OSZK, 30 videos, 12 portals = 635, 78 concepts)', () => {
    expect(JOURNAL_LIBRARY_ITEMS).toHaveLength(124);
    expect(MONOGRAPH_LIBRARY_ITEMS).toHaveLength(33);
    expect(WIKIPEDIA_LIBRARY_ITEMS).toHaveLength(287);
    expect(IMSLP_SCORE_ITEMS).toHaveLength(68);
    expect(MEK_LIBRARY_ITEMS).toHaveLength(81);
    expect(VIDEO_LIBRARY_ITEMS).toHaveLength(30);
    expect(PORTAL_LIBRARY_ITEMS).toHaveLength(12);
    expect(LIBRARY_SOURCES).toHaveLength(635);

    const workIds = new Set(SALON_WORKS.map((w) => w.id));
    const composerIds = new Set(COMPOSERS.map((c) => c.id));
    const performerIds = new Set(PERFORMERS.map((p) => p.id));
    const nodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));
    const seenLibraryIds = new Set<string>();

    const allowedUrlPattern =
      /^https:\/\/(doi\.org\/10\.|real-j\.mtak\.hu\/|real\.mtak\.hu\/|magyarzene\.eu\/|(www\.)?mtosmt\.org\/|ojs\.zrc-sazu\.si\/|www\.gmth\.de\/|emusicology\.org\/|webbut\.unitbv\.ro\/|revistas\.um\.es\/|ora\.ox\.ac\.uk\/|ecommons\.luc\.edu\/|www\.ilasl\.org\/|doiserbia\.nb\.rs\/|elischolar\.library\.yale\.edu\/|taju\.uniarts\.fi\/|manuscript-journal\.ru\/|kmhj\.ukma\.edu\.ua\/|www\.akjournals\.com\/|imti\.sias\.ru\/|reference-global\.com\/|studia\.reviste\.ubbcluj\.ro\/|www\.erudit\.org\/|pressto\.amu\.edu\.pl\/|pmc\.ncbi\.nlm\.nih\.gov\/|journals\.openedition\.org\/|revistas\.ucm\.es\/|www\.mdpi\.com\/|hal\.science\/|idus\.us\.es\/|czasopisma\.ispan\.pl\/|ojs\.lib\.uwo\.ca\/|ojs\.uph\.edu\/|musicologica\.upol\.cz\/|studenttheses\.uu\.nl\/|hdl\.handle\.net\/|scholarworks\.uark\.edu\/|nrme\.no\/|journal\.fi\/|www\.caminodesantiago\.gal\/|digitalcommons\.cedarville\.edu\/|www\.cambridge\.org\/|journal\.sciencemuseum\.ac\.uk\/|open\.library\.ubc\.ca\/|intermusic\.kh\.ua\/|repository\.rice\.edu\/|etd\.ohiolink\.edu\/|etheses\.whiterose\.ac\.uk\/|eprints\.hud\.ac\.uk\/|publikace\.nm\.cz\/|epub\.ub\.uni-muenchen\.de\/|www\.pure\.ed\.ac\.uk\/|www\.jmro\.org\.au\/|publicera\.kb\.se\/|plato\.stanford\.edu\/entries\/|iep\.utm\.edu\/|research\.ebsco\.com\/plink\/|search\.worldcat\.org\/search\?q=|(en|hu|nl)\.wikipedia\.org\/wiki\/|imslp\.org\/|mek\.oszk\.hu\/|www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}|doaj\.org\/|matthewfrankemusicology\.com\/|openmusictheory\.github\.io\/|viva\.pressbooks\.pub\/openmusictheory\/|www\.open\.edu\/openlearn\/|openlibrary\.org\/subjects\/music_theory|guides\.lib\.virginia\.edu\/|play\.google\.com\/store\/apps\/details\?id=com\.imslp\.app|oszk\.hu\/zenemuvek|hangtar\.oszk\.hu\/|fszek\.hu\/music\/|lfze\.hu\/data\/LFZE\.HU\/|zeneigyujtemeny\.wordpress\.com\/)/;

    for (const item of LIBRARY_SOURCES) {
      expect(seenLibraryIds.has(item.id)).toBe(false);
      seenLibraryIds.add(item.id);
      expect(item.externalLinks.length).toBeGreaterThan(0);

      for (const link of item.externalLinks) {
        expect(link.url).toMatch(allowedUrlPattern);
        expect(link.url.toLowerCase()).not.toContain('fanfare');
      }

      if (item.relatedComposerId) {
        expect(composerIds.has(item.relatedComposerId)).toBe(true);
      }
      if (item.relatedPerformerId) {
        expect(performerIds.has(item.relatedPerformerId)).toBe(true);
      }
      for (const workId of item.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const conceptId of item.relatedConceptIds) {
        expect(nodeIds.has(conceptId)).toBe(true);
      }
    }

    // Verify all 78 concepts have verified Wikipedia links and no orphan keys exist
    const conceptLinkKeys = Object.keys(CONCEPT_WIKIPEDIA_LINKS);
    expect(conceptLinkKeys).toHaveLength(78);
    for (const node of KNOWLEDGE_NODES) {
      const links = CONCEPT_WIKIPEDIA_LINKS[node.id];
      expect(links).toBeDefined();
      expect(links!.length).toBeGreaterThanOrEqual(1);
      for (const link of links!) {
        expect(link.url).toMatch(/^https:\/\/(en|hu)\.wikipedia\.org\/wiki\//);
      }
    }
    for (const key of conceptLinkKeys) {
      expect(nodeIds.has(key)).toBe(true);
    }

    // Verify every work has Wikipedia links, and all 61 EU public-domain works with IMSLP scores have IMSLP links
    // Permanent EU-copyright IMSLP guard: ZERO IMSLP for Dubrovay, Stravinsky, Vaughan Williams, Max Richter, Kodály (d. 1967, EU copyright until 2038), Shostakovich (d. 1975, EU copyright until 2046), living composers Hans Zimmer and John Williams, and Carl Orff (d. 1982, EU copyright until 2053). Also exclude ancient epigraphy/unpitched neumes without IMSLP editions.
    const worksWithoutImslp = new Set([
      'dubrovay-fellini',
      'stravinsky-sacre',
      'vaughan-williams-lark',
      'richter-recomposed',
      'kodaly-galanta',
      'kodaly-hary-janos',
      'zimmer-interstellar',
      'orff-carmina-burana',
      'shostakovich-sym5',
      'williams-star-wars-suite',
      'hurrian-hymn-h6',
      'greco-roman-seikilos-mesomedes',
      'carmina-burana-medieval',
    ]);
    expect(
      IMSLP_SCORE_ITEMS.some((item) => item.id === 'imslp-zimmer-interstellar'),
    ).toBe(false);
    expect(
      getWorkExternalSources('zimmer-interstellar').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    // Mandatory permanent EU copyright IMSLP guard for living composer John Williams
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-williams-star-wars-suite' ||
          item.relatedComposerId === 'john-williams' ||
          item.relatedWorkIds.includes('williams-star-wars-suite'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('williams-star-wars-suite').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    // Mandatory permanent EU copyright IMSLP guard for Carl Orff (d. 1982, protected in EU until 2053)
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-orff-carmina-burana' ||
          item.relatedWorkIds.includes('orff-carmina-burana'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('orff-carmina-burana').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    // Mandatory permanent EU copyright IMSLP guard for Dmitri Shostakovich (d. 1975, protected in EU until 2046)
    expect(
      IMSLP_SCORE_ITEMS.some(
        (item) =>
          item.id === 'imslp-shostakovich-sym5' ||
          item.relatedComposerId === 'shostakovich' ||
          item.relatedWorkIds.includes('shostakovich-sym5'),
      ),
    ).toBe(false);
    expect(
      getWorkExternalSources('shostakovich-sym5').some(
        (l) => l.kind === 'imslp',
      ),
    ).toBe(false);
    for (const work of SALON_WORKS) {
      const workSources = getWorkExternalSources(work.id);
      expect(
        workSources.some(
          (l) => l.kind === 'wikipedia-en' || l.kind === 'wikipedia-hu',
        ),
      ).toBe(true);
      if (worksWithoutImslp.has(work.id)) {
        expect(workSources.some((l) => l.kind === 'imslp')).toBe(false);
      } else {
        expect(workSources.some((l) => l.kind === 'imslp')).toBe(true);
      }
    }

    // Verify all 53 composers have verified HU Wikipedia URLs
    for (const composer of COMPOSERS) {
      expect(composer.wikipediaHuUrl).toMatch(
        /^https:\/\/hu\.wikipedia\.org\/wiki\//,
      );
    }

    // Verify exact 38 performers with HU Wikipedia URLs
    const performersWithHu = PERFORMERS.filter((p) => Boolean(p.wikipediaHuUrl));
    expect(performersWithHu).toHaveLength(38);
    for (const performer of performersWithHu) {
      expect(performer.wikipediaHuUrl).toMatch(
        /^https:\/\/hu\.wikipedia\.org\/wiki\//,
      );
    }

    // Verify every citation has external links
    for (const citation of LITERATURE_CITATIONS) {
      expect(CITATION_SOURCE_LINKS[citation.id]?.length).toBeGreaterThan(0);
    }

    // Verify exact Wave 12 verified DOI and EBSCO links
    expect(CITATION_SOURCE_LINKS['proksch-2009']?.[0]?.url).toBe(
      'https://doi.org/10.1080/01411890902913131',
    );
    expect(CITATION_SOURCE_LINKS['friedman-2025']?.[0]?.url).toBe(
      'https://doi.org/10.1093/ml/gcaf024',
    );
    expect(CITATION_SOURCE_LINKS['solymosi-tari-2015']?.[0]?.url).toBe(
      'https://research.ebsco.com/plink/6b272287-068d-325f-9f53-d3fad506508e',
    );
    // Verify exact Wave 15 Music Theory Online open-access & EBSCO links
    expect(CITATION_SOURCE_LINKS['mcadams-2022']?.[0]?.url).toBe(
      'https://www.mtosmt.org/issues/mto.22.28.3/mto.22.28.3.mcadams.php',
    );
    expect(CITATION_SOURCE_LINKS['weir-2013']?.[0]?.url).toBe(
      'https://research.ebsco.com/plink/caf22dee-a311-352b-a133-f9f4fce47229',
    );
    expect(CITATION_SOURCE_LINKS['jarvinen-2013']?.[0]?.url).toBe(
      'https://research.ebsco.com/plink/5a96e4d4-b17b-3baa-9482-7e571d79f0b0',
    );
    // Verify exact 9 processed Open Music Theory (OMT) chapter links across 3 citations (5 + 2 + 2)
    expect(CITATION_SOURCE_LINKS['omt-sonata-theory']).toHaveLength(5);
    expect(CITATION_SOURCE_LINKS['omt-sonata-theory']?.[3]?.url).toBe(
      'https://openmusictheory.github.io/sonataThematicModules.html',
    );
    expect(CITATION_SOURCE_LINKS['omt-modal-mixture']).toHaveLength(2);
    expect(CITATION_SOURCE_LINKS['omt-meter-rhythm']).toHaveLength(2);

    // Verify exact Hungarian Wikipedia absences (no guessed HU links)
    const bachWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-work-bach-bwv582',
    );
    const mahlerWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-work-mahler-sym5',
    );
    const warWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-concept-war-of-the-romantics',
    );
    expect(bachWiki?.externalLinks).toHaveLength(1);
    expect(mahlerWiki?.externalLinks).toHaveLength(1);
    expect(warWiki?.externalLinks).toHaveLength(1);
  });

  it('validates Wave 44 composer (57/57 portraits!) and performer (166) biographies, verified portraits (133 assignments), and living-composer / ensemble / monogram fields', () => {
    const portraitsDir = path.resolve(process.cwd(), 'public/portraits');
    let composerPortraitCount = 0;
    let performerPortraitCount = 0;
    const livingComposerIds = new Set([
      'dubrovay',
      'max-richter',
      'hans-zimmer',
      'john-williams',
    ]);
    const anchorDateComposerIds = new Set([
      'hurrian-scribe',
      'mesomedes',
      'codex-buranus',
      'llibre-vermell',
    ]);

    expect(COMPOSERS).toHaveLength(57);
    for (const composer of COMPOSERS) {
      expect(composer.birthDateAndPlace.length).toBeGreaterThan(8);
      if (livingComposerIds.has(composer.id)) {
        expect(composer.deathYear).toBeUndefined();
        expect(composer.deathDateAndPlace).toBeUndefined();
      } else if (anchorDateComposerIds.has(composer.id)) {
        expect(composer.deathYear).toBe(composer.birthYear);
        expect(composer.deathDateAndPlace?.length ?? 0).toBeGreaterThan(8);
      } else {
        expect(composer.deathYear).toBeGreaterThan(composer.birthYear);
        expect(composer.deathDateAndPlace?.length ?? 0).toBeGreaterThan(8);
      }
      expect(composer.nationalityOrOrigin.length).toBeGreaterThan(3);
      expect(composer.majorCenters.length).toBeGreaterThanOrEqual(
        composer.id === 'purcell' ? 1 : 2,
      );
      expect(composer.biographyNarrative.split('\n\n').length).toBeGreaterThanOrEqual(2);
      expect(composer.biographyTimeline.length).toBeGreaterThanOrEqual(4);
      expect(composer.biographyTimeline.length).toBeLessThanOrEqual(6);
      expect(composer.historicalInfluences.length).toBeGreaterThanOrEqual(3);
      expect(composer.historicalLegacy.length).toBeGreaterThan(40);
      expect(composer.keyWorks.length).toBeGreaterThanOrEqual(3);
      expect(composer.wikipediaUrl).toMatch(/^https:\/\/(en|hu)\.wikipedia\.org\/wiki\//);
      expect(composer.wikipediaAttribution).toContain('CC BY-SA 4.0');

      const highlightedMilestones = composer.biographyTimeline.filter(
        (m) => Boolean(m.highlightsSalonWorkId),
      );
      expect(highlightedMilestones.length).toBeGreaterThanOrEqual(1);
      for (const milestone of highlightedMilestones) {
        const linkedWork = getWorkById(milestone.highlightsSalonWorkId!);
        expect(linkedWork).toBeDefined();
        expect(workMatchesComposer(linkedWork!, composer.id)).toBe(true);
      }

      expect(composer.portrait).toBeDefined();
      if (composer.portrait) {
        composerPortraitCount += 1;
        expect(composer.portrait.license.length).toBeGreaterThan(3);
        expect(composer.portrait.creator.length).toBeGreaterThan(2);
        expect(composer.portrait.caption.length).toBeGreaterThan(5);
        expect(composer.portrait.altText.length).toBeGreaterThan(5);
        if (composer.id === 'dubrovay') {
          expect(composer.portrait.fileName).toBe('dubrovay.jpg');
          expect(composer.portrait.objectPosition).toBe('center 20%');
          expect(composer.portrait.commonsUrl).toBeUndefined();
        } else {
          expect(composer.portrait.commonsUrl).toMatch(
            /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
          );
        }
        expect(
          fs.existsSync(path.join(portraitsDir, composer.portrait.fileName)),
        ).toBe(true);
      }
    }

    expect(getComposerById('bach')?.birthDateAndPlace).toContain(
      '1685. március 31.',
    );
    expect(getComposerById('beethoven')?.birthDateAndPlace).toContain(
      '1770. december 17-én megkeresztelve',
    );
    expect(getComposerById('bartok')?.portrait?.objectPosition).toBe('42% 16%');

    const monogramPerformerIds = new Set([
      'fedoseyev',
      'tasmin-little',
      'iona-brown',
      'seraphic-fire',
      'unsung-collective',
      'juraj-valcuha',
      'michal-nesterowicz',
      'royal-choral-society',
      'kings-singers',
      'ukrainian-choir-shchedryk',
      'altoclef-score-vpo',
      'ms-scores-orchestra',
      'american-bach-soloists',
      'academy-of-ancient-music',
      'brabants-kamerorkest',
      'telemann-score-ensemble',
      'ludger-remy',
      'emoke-barath',
      'makris-orfelin',
      'jean-christophe-spinosi',
      'imperial-orchestra',
      'richard-mcveigh',
      'michael-levy',
      'richard-dumbrill',
      'peter-pringle',
      'seikilo-ensemble',
      'farya-faraji',
      'harpa-dei',
      'gregorian-chant-academy',
      'david-munrow',
      'notre-dame-score-ensemble',
      'apollos-fire',
      'arany-zoltan',
      'dominique-vellard',
      'ensemble-organum',
      'ensemble-micrologus',
      'eric-boulanger-consort',
      'montserrat-pilgrim-ensemble',
      'tallis-scholars',
      'dresdner-kammerchor',
      'kecskes-egyuttes',
      'natalie-dessay',
      'rinaldo-alessandrini',
      'garsington-opera',
      'denis-matsuev',
      'kocsis-zoltan',
      'cristian-macelaru',
      'uc-davis-symphony',
      'ensemble-enharmonia',
      'bartholomew-faire',
      'nathalie-stutzmann',
      'graindelavoix',
      'franz-welser-most',
      'boris-berezovsky',
      'nikolai-lugansky',
      'anna-lapwood',
      'maria-jose-siri',
      'brahms-fourhands-duo',
      'piano-ensemble-yus',
      'gewandhaus-quartet',
      'tarmo-peltokoski',
      'finnish-baroque-orchestra',
      'sebastian-weigle',
      'bremer-barockorchester',
      'william-christie',
      'kate-lindsey',
      'anna-dennis',
      'diego-fasolis',
      'alessandro-bonato',
      'elina-garanca',
      'danielle-de-niese',
      'myung-whun-chung',
      'james-conlon',
      'david-afkham',
      'yakov-kreizberg',
      'martin-panteleev',
      'hugh-wolff',
      'bastien-stil',
      'matthias-goerne',
      'andreas-haefliger',
      'konstantin-krimmel',
      'ammiel-bushakevitz',
      'thomas-quasthoff',
      'dietrich-fischer-dieskau',
      'gerald-moore',
      'grzegorz-niemczuk',
      'gurevich-higuchi-prati',
      'thurzo-zoltan',
      'reinbert-de-leeuw',
      'bruno-canino',
    ]);
    const performersWithoutPublishedBirthYear = new Set([
      'anna-dennis',
      'bastien-stil',
    ]);
    const customPerformerPortraitIds = new Set([
      'voices-of-music',
      'hr-sinfonieorchester-baroque',
      'shunske-sato',
      'david-goode',
      'reitze-smits',
      'constantinos-carydis',
    ]);

    expect(PERFORMERS).toHaveLength(166);
    for (const performer of PERFORMERS) {
      if (performer.role === 'együttes') {
        expect(performer.birthYear).toBeUndefined();
        expect(performer.foundingYear).toBeGreaterThan(1400);
      } else {
        if (!performersWithoutPublishedBirthYear.has(performer.id)) {
          expect(performer.birthYear).toBeGreaterThan(1850);
        }
        if (performer.deathYear !== undefined && performer.birthYear !== undefined) {
          expect(performer.deathYear).toBeGreaterThan(performer.birthYear);
        }
      }
      expect(performer.nationalityOrOrigin.length).toBeGreaterThan(3);
      expect(performer.careerHighlights.length).toBeGreaterThanOrEqual(2);
      expect(performer.careerHighlights.length).toBeLessThanOrEqual(4);
      expect(performer.wikipediaUrl).toMatch(
        /^https:\/\/(en|hu|nl)\.wikipedia\.org\/wiki\//,
      );

      if (monogramPerformerIds.has(performer.id)) {
        expect(performer.portrait).toBeUndefined();
      } else {
        expect(performer.portrait).toBeDefined();
        if (performer.portrait) {
          performerPortraitCount += 1;
          expect(performer.portrait.license.length).toBeGreaterThan(3);
          expect(performer.portrait.creator.length).toBeGreaterThan(2);
          if (customPerformerPortraitIds.has(performer.id)) {
            expect(performer.portrait.commonsUrl).toBeUndefined();
          } else {
            expect(performer.portrait.commonsUrl).toMatch(
              /^https:\/\/commons\.wikimedia\.org\/wiki\/(File:|Category:|Special:Search\?search=)/,
            );
          }
          expect(
            fs.existsSync(path.join(portraitsDir, performer.portrait.fileName)),
          ).toBe(true);
        }
      }
    }

    expect(getPerformerById('voices-of-music')?.portrait?.fileName).toBe(
      'voices-of-music.png',
    );
    expect(getPerformerById('voices-of-music')?.portrait?.objectPosition).toBe(
      'center center',
    );
    expect(
      getPerformerById('hr-sinfonieorchester-baroque')?.portrait?.fileName,
    ).toBe('hr-sinfonieorchester.png');
    expect(
      getPerformerById('hr-sinfonieorchester-baroque')?.portrait?.objectPosition,
    ).toBe('center center');
    expect(getPerformerById('shunske-sato')?.portrait?.fileName).toBe(
      'shunske-sato.jpg',
    );
    expect(getPerformerById('shunske-sato')?.portrait?.objectPosition).toBe(
      'center 18%',
    );
    expect(getPerformerById('david-goode')?.portrait?.fileName).toBe(
      'david-goode.jpg',
    );
    expect(getPerformerById('david-goode')?.portrait?.objectPosition).toBe(
      'center 18%',
    );
    expect(getPerformerById('reitze-smits')?.portrait?.fileName).toBe(
      'reitze-smits.jpg',
    );
    expect(getPerformerById('reitze-smits')?.portrait?.objectPosition).toBe(
      '38% 34%',
    );
    expect(getPerformerById('constantinos-carydis')?.portrait?.fileName).toBe(
      'constantinos-carydis.jpg',
    );
    expect(
      getPerformerById('constantinos-carydis')?.portrait?.objectPosition,
    ).toBe('50% 24%');
    expect(getPerformerById('vasily-petrenko')?.portrait?.objectPosition).toBe(
      '68% 18%',
    );
    expect(getPerformerById('carlos-kleiber')?.portrait?.objectPosition).toBe(
      '52% 32%',
    );
    expect(getPerformerById('kings-college-choir')?.portrait?.fileName).toBe(
      'kings-college-choir.jpg',
    );
    expect(
      getPerformerById('kings-college-choir')?.portrait?.objectPosition,
    ).toBe('center 42%');
    expect(monogramPerformerIds.size).toBe(90);
    expect(composerPortraitCount).toBe(57);
    expect(performerPortraitCount).toBe(76);
    expect(composerPortraitCount + performerPortraitCount).toBe(133);
  });

  it('validates Wave 44 HUNGARIAN_CONNECTIONS integrity for all 81 canonical works, verified MEK OSZK URLs, and honest Beethoven Sym 5 vs 1956 Egmont distinction', () => {
    expect(Object.keys(HUNGARIAN_CONNECTIONS)).toHaveLength(81);
    for (const work of SALON_WORKS) {
      const conn = getHungarianConnectionForWork(work.id);
      expect(conn).toBeDefined();
      expect(conn!.workId).toBe(work.id);
      expect(conn!.headline.length).toBeGreaterThan(20);
      expect(conn!.triviaBullets.length).toBeGreaterThanOrEqual(2);
      expect(conn!.historicalAnalysis.length).toBeGreaterThan(60);
      expect(conn!.laymanSummary.length).toBeGreaterThan(40);
      expect(conn!.sources.length).toBeGreaterThanOrEqual(2);
      for (const source of conn!.sources) {
        expect(source.url).toMatch(/^https:\/\/mek\.oszk\.hu\//);
        expect(source.label.length).toBeGreaterThan(10);
      }
    }

    const sym5Conn = getHungarianConnectionForWork('beethoven-sym5')!;
    expect(sym5Conn.headline).toContain('BBC Morse-V vs. 1956 Egmont');
    expect(sym5Conn.historicalAnalysis).toContain('BBC');
    expect(sym5Conn.historicalAnalysis).toContain('Egmont-nyitány');
    expect(sym5Conn.laymanSummary).toContain('Morse');
    expect(sym5Conn.laymanSummary).toContain('Egmont-nyitány');

    const egmontConn = getHungarianConnectionForWork('beethoven-egmont')!;
    expect(egmontConn.headline).toContain('1956');
    expect(egmontConn.headline).toContain('Ferencsik János');
    expect(egmontConn.historicalAnalysis).toContain('Országház');
    expect(egmontConn.historicalAnalysis).toContain('Ferencsik János');
    expect(egmontConn.triviaBullets.join(' ')).toContain('1956. december 31-én');
  });

  it('contains zero em-dashes or en-dashes across all catalog, knowledge, library, hungarian connections, and sound lab texts', () => {
    const serializedData = JSON.stringify({
      COMPOSERS,
      PERFORMERS,
      SALON_WORKS,
      HUNGARIAN_CONNECTIONS,
      KNOWLEDGE_PILLARS,
      KNOWLEDGE_NODES,
      KNOWLEDGE_EDGES,
      LITERATURE_CITATIONS,
      CITATION_SOURCE_LINKS,
      LIBRARY_SOURCES,
      CONCEPT_WIKIPEDIA_LINKS,
      ALL_LAB_EXPERIMENTS,
      FOUNDATIONS_STAFF_NOTES,
      FOUNDATIONS_CHORDS,
      FOUNDATIONS_SCALES,
      HAYDN_DYNAMIC_LEVELS,
      VIVALDI_SEASONS_LAB,
      FESTIVE_STAGE_VOICES,
      LAB_BADGES,
      LAB_QUICK_JUMPS,
      MODAL_SCALES,
      MYTH_CARDS,
      LAB_QUIZ_QUESTIONS,
      SACRE_RHYTHM_PRESETS,
      SACRE_BRIDGE_TARGET,
      RAVEL_GALLERY_STATIONS,
      TELEMANN_CLARINO_HARMONICS,
      TELEMANN_BRIDGE_TARGET,
      SPECIAL_INSTRUMENT_WORLDS,
      BOLERO_SPECTRAL_PARTIALS,
      TRISTAN_RESOLUTIONS,
      PROKOFIEV_DISPLACEMENT_LEVELS,
      ZARATHUSTRA_SUNRISE_WAVES,
      INTERSTELLAR_LAYERS,
      RACHMANINOFF_BELL_SECTIONS,
      SPECTRUM_COSMOS_BRIDGES,
      WORK_VISUAL_MEDIA,
      WORK_SOURCE_CRITICISM,
      RECORDING_DOSSIERS,
      RECORDING_DOSSIER_KIND_LABELS,
      LINEAGE_THREADS,
      UPCOMING_LINEAGE_PREVIEWS,
    });
    expect(FORBIDDEN_DASH_PATTERN.test(serializedData)).toBe(false);
  });

  it('validates Wave 44 LINEAGE_THREADS (17 active) and UPCOMING_LINEAGE_PREVIEWS (0 upcoming) integrity and zero forbidden dashes', () => {
    expect(LINEAGE_THREADS).toHaveLength(17);
    const operaThread = LINEAGE_THREADS.find(
      (t) => t.id === 'lineage-opera-300-years',
    );
    const fateThread = LINEAGE_THREADS.find(
      (t) => t.id === 'lineage-fate-freedom-history',
    );
    const concertoSoloistThread = LINEAGE_THREADS.find(
      (t) => t.id === 'lineage-concerto-soloist',
    );
    const storytellingThread = LINEAGE_THREADS.find(
      (t) => t.id === 'lineage-symphonic-storytelling',
    );
    expect(operaThread).toBeDefined();
    expect(operaThread!.steps).toHaveLength(8);
    expect(operaThread!.comparisonTable).toHaveLength(8);
    expect(fateThread).toBeDefined();
    expect(fateThread!.steps).toHaveLength(6);
    expect(fateThread!.comparisonTable).toHaveLength(6);
    expect(concertoSoloistThread).toBeDefined();
    expect(concertoSoloistThread!.steps).toHaveLength(10);
    expect(concertoSoloistThread!.comparisonTable).toHaveLength(10);
    expect(concertoSoloistThread!.scholarlyFootnotes).toHaveLength(4);
    expect(concertoSoloistThread!.relatedVideoIds).toHaveLength(5);
    const nightNatureThread = LINEAGE_THREADS.find(
      (t) => t.id === 'lineage-night-nature-timbre',
    );
    expect(storytellingThread).toBeDefined();
    expect(storytellingThread!.steps).toHaveLength(10);
    expect(storytellingThread!.comparisonTable).toHaveLength(10);
    expect(storytellingThread!.scholarlyFootnotes).toHaveLength(4);
    expect(storytellingThread!.relatedVideoIds).toHaveLength(5);
    expect(nightNatureThread).toBeDefined();
    expect(nightNatureThread!.steps).toHaveLength(12);
    expect(nightNatureThread!.comparisonTable).toHaveLength(12);
    expect(nightNatureThread!.scholarlyFootnotes).toHaveLength(4);
    expect(nightNatureThread!.relatedVideoIds).toHaveLength(6);

    expect(UPCOMING_LINEAGE_PREVIEWS).toHaveLength(0);
  });

  it('validates 100% RecordingDossier coverage across all 179 recordings with zero orphan keys, zero em/en-dashes, and zero technical embed prose leaks', () => {
    const validKinds = new Set(Object.keys(RECORDING_DOSSIER_KIND_LABELS));
    const forbiddenEmbedProsePattern = /beágyazva|beágyazott|külső YouTube/i;
    const allRecordings = SALON_WORKS.flatMap((work) => work.recordings);

    expect(allRecordings).toHaveLength(179);
    expect(Object.keys(RECORDING_DOSSIERS)).toHaveLength(allRecordings.length);

    for (const recording of allRecordings) {
      const dossier = getRecordingDossier(recording.id);
      expect(dossier).toBeDefined();
      expect(dossier!.recordingId).toBe(recording.id);
      expect(validKinds.has(dossier!.recordingKind)).toBe(true);
      expect(dossier!.occasionAndContext.trim().length).toBeGreaterThanOrEqual(
        60,
      );
      expect(dossier!.receptionAndImpact.trim().length).toBeGreaterThanOrEqual(
        60,
      );
      expect(dossier!.listeningSpotlight.trim().length).toBeGreaterThanOrEqual(
        40,
      );
      expect(dossier!.sourceLabel.trim().length).toBeGreaterThanOrEqual(5);

      const fields = [
        dossier!.recordingId,
        dossier!.recordingKind,
        dossier!.occasionAndContext,
        dossier!.receptionAndImpact,
        dossier!.listeningSpotlight,
        dossier!.sourceLabel,
      ];
      for (const field of fields) {
        expect(FORBIDDEN_DASH_PATTERN.test(field)).toBe(false);
        expect(forbiddenEmbedProsePattern.test(field)).toBe(false);
      }
    }
  });

  it('validates Wave 32 Sound Lab integrity (22 experiments, 8 badges, 15 myth cards, 15 quiz questions, verified jump targets)', () => {
    expect(ALL_LAB_EXPERIMENTS).toHaveLength(22);
    expect(ALL_LAB_EXPERIMENTS.length).toBeLessThanOrEqual(50);
    expect(LAB_BADGES).toHaveLength(8);
    expect(MYTH_CARDS).toHaveLength(15);
    expect(LAB_QUIZ_QUESTIONS).toHaveLength(15);
    expect(HAYDN_DYNAMIC_LEVELS).toHaveLength(3);
    expect(VIVALDI_SEASONS_LAB).toHaveLength(4);
    expect(FESTIVE_STAGE_VOICES).toHaveLength(4);
    expect(SACRE_RHYTHM_PRESETS).toHaveLength(3);
    expect(RAVEL_GALLERY_STATIONS).toHaveLength(4);
    expect(TELEMANN_CLARINO_HARMONICS).toHaveLength(12);
    expect(SPECIAL_INSTRUMENT_WORLDS).toHaveLength(3);
    expect(BOLERO_SPECTRAL_PARTIALS).toHaveLength(4);
    expect(TRISTAN_RESOLUTIONS).toHaveLength(3);
    expect(PROKOFIEV_DISPLACEMENT_LEVELS).toHaveLength(3);
    expect(ZARATHUSTRA_SUNRISE_WAVES).toHaveLength(3);
    expect(INTERSTELLAR_LAYERS).toHaveLength(4);
    expect(RACHMANINOFF_BELL_SECTIONS).toHaveLength(3);
    expect(Object.keys(SPECTRUM_COSMOS_BRIDGES)).toHaveLength(7);

    const quickJumpIds = LAB_QUICK_JUMPS.map((jump) => jump.id);
    const stageIdx = quickJumpIds.indexOf('lab-module-stage');
    const repertoireIdx = quickJumpIds.indexOf('lab-module-repertoire');
    const spectrumIdx = quickJumpIds.indexOf('lab-module-spectrum');
    const mythsIdx = quickJumpIds.indexOf('lab-myths');
    expect(stageIdx).toBeGreaterThan(-1);
    expect(repertoireIdx).toBe(stageIdx + 1);
    expect(spectrumIdx).toBe(repertoireIdx + 1);
    expect(mythsIdx).toBe(spectrumIdx + 1);

    const experimentSet = new Set(ALL_LAB_EXPERIMENTS);
    for (const badge of LAB_BADGES) {
      expect(badge.requiredExperiments.length).toBeGreaterThanOrEqual(2);
      for (const expId of badge.requiredExperiments) {
        expect(experimentSet.has(expId)).toBe(true);
      }
    }

    const vivaldiJansen = getRecordingById('vivaldi-seasons-jansen')?.recording;
    expect(vivaldiJansen).toBeDefined();
    for (const season of VIVALDI_SEASONS_LAB) {
      expect(
        vivaldiJansen!.sectionTimings.some(
          (timing) => timing.startSec === season.seekSec,
        ),
      ).toBe(true);
    }

    for (const voice of FESTIVE_STAGE_VOICES) {
      expect(getWorkById(voice.workId)).toBeDefined();
      if (voice.recordingId) {
        const rec = getRecordingById(voice.recordingId)?.recording;
        expect(rec).toBeDefined();
        if (voice.seekSec !== undefined) {
          expect(
            rec!.sectionTimings.some(
              (timing) => timing.startSec === voice.seekSec,
            ),
          ).toBe(true);
        }
      }
    }

    const repertoireBridgeTargets: readonly {
      readonly workId: string;
      readonly recordingId: string;
      readonly seekSec: number;
    }[] = [
      SACRE_BRIDGE_TARGET,
      TELEMANN_BRIDGE_TARGET,
      ...RAVEL_GALLERY_STATIONS,
      ...SPECIAL_INSTRUMENT_WORLDS,
      ...Object.values(SPECTRUM_COSMOS_BRIDGES),
    ];

    for (const target of Object.values(SPECTRUM_COSMOS_BRIDGES)) {
      expect(target.ctaLabel.length).toBeGreaterThan(10);
    }

    for (const target of repertoireBridgeTargets) {
      const work = getWorkById(target.workId);
      expect(work).toBeDefined();
      const recEntry = getRecordingById(target.recordingId);
      expect(recEntry).toBeDefined();
      expect(recEntry!.work.id).toBe(target.workId);
      expect(
        recEntry!.recording.sectionTimings.some(
          (timing) => timing.startSec === target.seekSec,
        ),
      ).toBe(true);
    }
  });

  it('validates Wave 44 WORK_VISUAL_MEDIA local cover and 81/81 gallery assets on disk and distinct Wikimedia Commons links', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(Object.keys(WORK_VISUAL_MEDIA)).toHaveLength(SALON_WORKS.length);

    for (const work of SALON_WORKS) {
      const media = getWorkVisualMedia(work.id);
      expect(media).not.toBeNull();
      expect(media!.coverPath).toMatch(/^\.\/covers\/[a-z0-9-]+\.jpg$/);
      expect(media!.coverSourceUrl).toMatch(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
      expect(
        fs.existsSync(
          path.join(publicDir, media!.coverPath.replace(/^\.\//, '')),
        ),
      ).toBe(true);

      expect(media!.galleryItem).toBeDefined();
      expect(media!.galleryItem!.path).toMatch(/^\.\/media\/[a-z0-9-]+\.jpg$/);
      expect(media!.galleryItem!.sourceUrl).toMatch(
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
      expect(media!.galleryItem!.sourceUrl).not.toBe(media!.coverSourceUrl);
      expect(
        fs.existsSync(
          path.join(publicDir, media!.galleryItem!.path.replace(/^\.\//, '')),
        ),
      ).toBe(true);
    }
  });
});

describe('Time formatting and YouTube link utilities', () => {
  it('formats and parses timestamps accurately without em-dashes', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(7)).toBe('0:07');
    expect(formatTime(446)).toBe('7:26');
    expect(formatTime(446, { padMinutes: true })).toBe('07:26');
    expect(formatTime(3665)).toBe('1:01:05');
    expect(formatTime(-12)).toBe('0:00');
    expect(formatTimeRange(7, 446)).toBe('0:07 - 7:26');
    expect(formatMinutesHu(13)).toBe('kb. 13 perc');

    expect(parseTimeInput('446')).toBe(446);
    expect(parseTimeInput('7:26')).toBe(446);
    expect(parseTimeInput('07:26')).toBe(446);
    expect(parseTimeInput('1:01:05')).toBe(3665);
    expect(parseTimeInput('7:65')).toBeNull();
    expect(parseTimeInput('abc')).toBeNull();
  });

  it('extracts and builds validated YouTube video IDs and URLs', () => {
    expect(extractYoutubeVideoId('zzBXZ__LN_M')).toBe('zzBXZ__LN_M');
    expect(
      extractYoutubeVideoId('https://www.youtube.com/watch?v=QYVHvaFI6LM&t=817s'),
    ).toBe('QYVHvaFI6LM');
    expect(extractYoutubeVideoId('https://youtu.be/QElT9KD4uX8?t=426')).toBe(
      'QElT9KD4uX8',
    );
    expect(
      extractYoutubeVideoId('https://www.youtube.com/embed/2EsNGS9vYe8?start=10'),
    ).toBe('2EsNGS9vYe8');
    expect(extractYoutubeVideoId('youtube.com/watch?v=Rd0HnxWm5CY')).toBe(
      'Rd0HnxWm5CY',
    );

    expect(extractYoutubeVideoId('https://evil.example.com/watch?v=zzBXZ__LN_M')).toBeNull();
    expect(extractYoutubeVideoId('too-short')).toBeNull();
    expect(extractYoutubeVideoId('')).toBeNull();

    expect(
      extractYoutubeVideoId(
        'https://www.youtube-nocookie.com/embed/zzBXZ__LN_M?start=10',
      ),
    ).toBe('zzBXZ__LN_M');
    expect(buildYoutubeWatchUrl('zzBXZ__LN_M', 446)).toBe(
      'https://www.youtube.com/watch?v=zzBXZ__LN_M&t=446s',
    );
    expect(
      buildYoutubeEmbedUrl('zzBXZ__LN_M', { startSec: 7, autoplay: true }),
    ).toContain('https://www.youtube.com/embed/zzBXZ__LN_M?');
  });
});

describe('v40 CSS token hygiene', () => {
  it('ensures v40-lineage-and-dossiers.css uses only semantic CSS custom properties with zero hardcoded hex or rgb/rgba literals', () => {
    const cssPath = path.resolve(
      process.cwd(),
      'src/styles/v40-lineage-and-dossiers.css',
    );
    const css = fs.readFileSync(cssPath, 'utf8');
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).not.toMatch(/\brgba?\s*\(/i);
  });
});
