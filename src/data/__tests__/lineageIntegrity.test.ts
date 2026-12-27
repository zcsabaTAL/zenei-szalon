import { describe, expect, it } from 'vitest';
import {
  CHRONOLOGICAL_COMPOSERS,
  LINEAGE_THREADS,
  getLineageThreadById,
} from '../lineageThreads';
import {
  COMPOSERS,
  PERFORMERS,
  SALON_WORKS,
  getComposerById,
  getPerformerById,
  getWorkById,
} from '../salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../salonKnowledgeGraph';

const FORBIDDEN_DASH_REGEX = /[\u2013\u2014]/;

describe('WP21-B / WP22-B / WP33 / Wave 36 / Wave 41 / Wave 42 / Wave 43 / Wave 44: Zenetörténeti idővonal és 17 kurátori hatáslánc integritása', () => {
  it('CHRONOLOGICAL_COMPOSERS mind az 57 zeneszerzőt születési év szerint növekvő sorrendben tartalmazza (Kr. e. 1400 -> Max Richter 1966)', () => {
    expect(CHRONOLOGICAL_COMPOSERS).toHaveLength(57);
    expect(CHRONOLOGICAL_COMPOSERS).toHaveLength(COMPOSERS.length);
    expect(CHRONOLOGICAL_COMPOSERS[0]?.composer.id).toBe('hurrian-scribe');
    expect(CHRONOLOGICAL_COMPOSERS[0]?.composer.birthYear).toBe(-1400);
    expect(CHRONOLOGICAL_COMPOSERS[0]?.spanLabel).toBe('Kr. e. 1400 körül');

    const last = CHRONOLOGICAL_COMPOSERS[CHRONOLOGICAL_COMPOSERS.length - 1];
    expect(last?.composer.id).toBe('max-richter');
    expect(last?.composer.birthYear).toBe(1966);
    expect(last?.spanLabel).toBe('szül. 1966');

    for (let i = 1; i < CHRONOLOGICAL_COMPOSERS.length; i += 1) {
      const prev = CHRONOLOGICAL_COMPOSERS[i - 1]!;
      const curr = CHRONOLOGICAL_COMPOSERS[i]!;
      expect(prev.composer.birthYear).toBeLessThanOrEqual(
        curr.composer.birthYear,
      );
    }

    // Co-authored works are included for both co-composers
    const ravelEntry = CHRONOLOGICAL_COMPOSERS.find(
      (entry) => entry.composer.id === 'ravel',
    );
    expect(ravelEntry?.workIds).toEqual(
      expect.arrayContaining(['mussorgsky-pictures', 'ravel-bolero']),
    );

    const vivaldiEntry = CHRONOLOGICAL_COMPOSERS.find(
      (entry) => entry.composer.id === 'vivaldi',
    );
    expect(vivaldiEntry?.workIds).toEqual(
      expect.arrayContaining(['vivaldi-four-seasons', 'richter-recomposed']),
    );

    // Every composer has at least 1 work in the Salon and no forbidden dashes in spanLabel
    for (const entry of CHRONOLOGICAL_COMPOSERS) {
      expect(entry.workIds.length).toBeGreaterThanOrEqual(1);
      expect(entry.spanLabel).not.toMatch(FORBIDDEN_DASH_REGEX);
    }
  });

  it('mind a 17 kurátori hatáslánc megvan, egyedi azonosítókkal és sorfolytonos lépésekkel', () => {
    expect(LINEAGE_THREADS).toHaveLength(17);
    expect(LINEAGE_THREADS.map((thread) => thread.id)).toEqual([
      'lineage-master-pupil',
      'lineage-variation-passacaglia',
      'lineage-hungarian-arc',
      'lineage-pastorale-festive',
      'lineage-orchestration-color',
      'lineage-bach-modern-legacy',
      'lineage-notation-polyphony',
      'lineage-organ-cosmos',
      'lineage-chromatic-frontiers',
      'lineage-court-dance-ostinato',
      'lineage-macabre-goliard-revival',
      'lineage-rhythm-percussive-strings',
      'lineage-opera-300-years',
      'lineage-fate-freedom-history',
      'lineage-concerto-soloist',
      'lineage-symphonic-storytelling',
      'lineage-night-nature-timbre',
    ]);

    const seenStepIds = new Set<string>();
    for (const thread of LINEAGE_THREADS) {
      expect(getLineageThreadById(thread.id)).toBe(thread);
      expect(thread.steps.length).toBeGreaterThanOrEqual(4);

      thread.steps.forEach((step, idx) => {
        expect(seenStepIds.has(step.id)).toBe(false);
        seenStepIds.add(step.id);
        expect(step.order).toBe(idx + 1);
        expect(step.yearOrPeriod.trim().length).toBeGreaterThan(0);
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.roleBadge.trim().length).toBeGreaterThan(0);
        expect(step.scholarlyNote.trim().length).toBeGreaterThan(20);
        expect(step.laymanNote.trim().length).toBeGreaterThan(15);

        const isLast = idx === thread.steps.length - 1;
        if (isLast) {
          expect(step.connectionToNext).toBeUndefined();
        } else {
          expect(step.connectionToNext).toBeDefined();
          expect(
            step.connectionToNext!.relationBadge.trim().length,
          ).toBeGreaterThan(0);
          expect(
            step.connectionToNext!.bridgeFact.trim().length,
          ).toBeGreaterThan(15);
        }
      });
    }

    expect(getLineageThreadById('nem-letezo')).toBeUndefined();
  });

  it('minden composerId, performerId, workId, conceptId és citationId valós, ellenőrzött Szalon-entitásra mutat', () => {
    const validConceptIds = new Set(KNOWLEDGE_NODES.map((node) => node.id));
    const validCitationIds = new Set(
      LITERATURE_CITATIONS.map((citation) => citation.id),
    );
    const validComposerIds = new Set(COMPOSERS.map((composer) => composer.id));
    const validPerformerIds = new Set(
      PERFORMERS.map((performer) => performer.id),
    );
    const validWorkIds = new Set(SALON_WORKS.map((work) => work.id));

    for (const thread of LINEAGE_THREADS) {
      for (const step of thread.steps) {
        if (step.composerId !== undefined) {
          expect(validComposerIds.has(step.composerId)).toBe(true);
          expect(getComposerById(step.composerId)).toBeDefined();
        }
        if (step.performerId !== undefined) {
          expect(validPerformerIds.has(step.performerId)).toBe(true);
          expect(getPerformerById(step.performerId)).toBeDefined();
        }
        if (step.workId !== undefined) {
          expect(validWorkIds.has(step.workId)).toBe(true);
          expect(getWorkById(step.workId)).toBeDefined();
        }
        if (step.conceptId !== undefined) {
          expect(validConceptIds.has(step.conceptId)).toBe(true);
        }
        if (step.citationId !== undefined) {
          expect(validCitationIds.has(step.citationId)).toBe(true);
        }
      }
    }
  });

  it('WP22-B: a 6. Bach modern öröksége hatáslánc 5 lépést, 10 soros összehasonlító táblázatot és 3 forráskritikai jegyzetet tartalmaz', () => {
    const bachModern = getLineageThreadById('lineage-bach-modern-legacy');
    expect(bachModern).toBeDefined();
    expect(bachModern!.kicker).toBe('6. Barokk -> Modern');
    expect(bachModern!.eraSpan).toBe('1720 - 2026');
    expect(bachModern!.steps.map((step) => step.id)).toEqual([
      'bm-bach-structural-engine',
      'bm-jazz-bridge',
      'bm-sixties-pop-rock',
      'bm-synth-prog-minimalism',
      'bm-contemporary-and-myths',
    ]);

    expect(bachModern!.comparisonTable).toBeDefined();
    expect(bachModern!.comparisonTable).toHaveLength(10);
    for (const row of bachModern!.comparisonTable!) {
      expect(row.artist.trim().length).toBeGreaterThan(0);
      expect(row.workOrAlbum.trim().length).toBeGreaterThan(0);
      expect(row.year.trim().length).toBeGreaterThan(0);
      expect(row.connection.trim().length).toBeGreaterThan(10);
      expect(row.genre.trim().length).toBeGreaterThan(0);
    }

    const artists = bachModern!.comparisonTable!.map((row) => row.artist);
    expect(artists).toEqual(
      expect.arrayContaining([
        'Jacques Loussier Trio',
        'The Swingle Singers',
        'The Toys',
        'Procol Harum',
        'The Beatles',
        'Wendy Carlos',
        'Jethro Tull',
        'Apollo 100',
        'Modern Jazz Quartet',
        'Jon Lord / Sweetbox / Muse',
      ]),
    );

    expect(bachModern!.scholarlyFootnotes).toBeDefined();
    expect(bachModern!.scholarlyFootnotes).toHaveLength(3);
    expect(bachModern!.scholarlyFootnotes![0]).toContain('Christian Petzold');
    expect(bachModern!.scholarlyFootnotes![0]).toContain('BWV Anh. 114');
    expect(bachModern!.scholarlyFootnotes![1]).toContain('BWV 565');
    expect(bachModern!.scholarlyFootnotes![1]).toContain('Peter Williams');
    expect(bachModern!.scholarlyFootnotes![2]).toContain('I - vi - IV - V');

    // Zero straight ASCII double quotes inside Hungarian prose of the 6th thread
    expect(bachModern!.thesis).not.toContain('"');
    expect(bachModern!.laymanGuide).not.toContain('"');
    for (const step of bachModern!.steps) {
      expect(step.title).not.toContain('"');
      expect(step.scholarlyNote).not.toContain('"');
      expect(step.laymanNote).not.toContain('"');
    }
    for (const note of bachModern!.scholarlyFootnotes!) {
      expect(note).not.toContain('"');
    }
  });

  it('Wave 36: a 12. Húros hangszer mint ütőgép hatáslánc 6 lépést, 8 soros táblázatot, 3 forráskritikai jegyzetet és 3 ellenőrzött videóhivatkozást tartalmaz', () => {
    const rhythmMetal = getLineageThreadById(
      'lineage-rhythm-percussive-strings',
    );
    expect(rhythmMetal).toBeDefined();
    expect(rhythmMetal!.kicker).toBe('12. Modern -> Rock és Metál');
    expect(rhythmMetal!.eraSpan).toBe('1913 - 2026');
    expect(rhythmMetal!.steps).toHaveLength(6);
    expect(rhythmMetal!.comparisonTableTitle).toContain('progresszív rockban');
    expect(rhythmMetal!.comparisonConnectionColumnLabel).toBe(
      'Ritmikai és szerkezeti kapcsolat',
    );
    expect(rhythmMetal!.comparisonTable).toHaveLength(8);
    expect(rhythmMetal!.comparisonTable!.map((row) => row.artist)).toEqual(
      expect.arrayContaining([
        'King Crimson',
        'Black Sabbath',
        'Metallica',
        'Dream Theater',
        'Tool',
        'Meshuggah',
        'Gojira',
      ]),
    );
    expect(rhythmMetal!.scholarlyFootnotes).toHaveLength(3);
    expect(rhythmMetal!.relatedVideoIds).toEqual([
      'vid-black-sabbath-war-pigs',
      'vid-king-crimson-larks-tongues',
      'vid-metallica-master-of-puppets-analysis',
    ]);
    expect(rhythmMetal!.thesis).not.toContain('"');
    expect(rhythmMetal!.laymanGuide).not.toContain('"');
  });

  it('ZERO em-dash és ZERO en-dash szerepel a hatásláncok bármely szövegmezőjében', () => {
    for (const thread of LINEAGE_THREADS) {
      expect(thread.kicker).not.toMatch(FORBIDDEN_DASH_REGEX);
      expect(thread.title).not.toMatch(FORBIDDEN_DASH_REGEX);
      expect(thread.eraSpan).not.toMatch(FORBIDDEN_DASH_REGEX);
      expect(thread.thesis).not.toMatch(FORBIDDEN_DASH_REGEX);
      expect(thread.laymanGuide).not.toMatch(FORBIDDEN_DASH_REGEX);

      for (const step of thread.steps) {
        expect(step.yearOrPeriod).not.toMatch(FORBIDDEN_DASH_REGEX);
        expect(step.title).not.toMatch(FORBIDDEN_DASH_REGEX);
        expect(step.roleBadge).not.toMatch(FORBIDDEN_DASH_REGEX);
        expect(step.scholarlyNote).not.toMatch(FORBIDDEN_DASH_REGEX);
        expect(step.laymanNote).not.toMatch(FORBIDDEN_DASH_REGEX);
        if (step.connectionToNext) {
          expect(step.connectionToNext.relationBadge).not.toMatch(
            FORBIDDEN_DASH_REGEX,
          );
          expect(step.connectionToNext.bridgeFact).not.toMatch(
            FORBIDDEN_DASH_REGEX,
          );
        }
      }

      if (thread.comparisonTable) {
        for (const row of thread.comparisonTable) {
          expect(row.artist).not.toMatch(FORBIDDEN_DASH_REGEX);
          expect(row.workOrAlbum).not.toMatch(FORBIDDEN_DASH_REGEX);
          expect(row.year).not.toMatch(FORBIDDEN_DASH_REGEX);
          expect(row.connection).not.toMatch(FORBIDDEN_DASH_REGEX);
          expect(row.genre).not.toMatch(FORBIDDEN_DASH_REGEX);
        }
      }

      if (thread.scholarlyFootnotes) {
        for (const note of thread.scholarlyFootnotes) {
          expect(note).not.toMatch(FORBIDDEN_DASH_REGEX);
        }
      }
    }
  });
});
