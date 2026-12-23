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

describe('WP21-B: Zenetörténeti idővonal és 5 kurátori hatáslánc integritása', () => {
  it('CHRONOLOGICAL_COMPOSERS mind a 22 zeneszerzőt születési év szerint növekvő sorrendben tartalmazza (Corelli 1653 -> Max Richter 1966)', () => {
    expect(CHRONOLOGICAL_COMPOSERS).toHaveLength(22);
    expect(CHRONOLOGICAL_COMPOSERS).toHaveLength(COMPOSERS.length);
    expect(CHRONOLOGICAL_COMPOSERS[0]?.composer.id).toBe('corelli');
    expect(CHRONOLOGICAL_COMPOSERS[0]?.composer.birthYear).toBe(1653);
    expect(CHRONOLOGICAL_COMPOSERS[0]?.spanLabel).toBe('1653 - 1713');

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
    expect(ravelEntry?.workIds).toContain('mussorgsky-pictures');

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

  it('mind az 5 kurátori hatáslánc megvan, egyedi azonosítókkal és sorfolytonos lépésekkel', () => {
    expect(LINEAGE_THREADS).toHaveLength(5);
    expect(LINEAGE_THREADS.map((thread) => thread.id)).toEqual([
      'lineage-master-pupil',
      'lineage-variation-passacaglia',
      'lineage-hungarian-arc',
      'lineage-pastorale-festive',
      'lineage-orchestration-color',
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
    }
  });
});
