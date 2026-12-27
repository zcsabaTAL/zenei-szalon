import { describe, expect, it } from 'vitest';
import { SALON_WORKS } from '../salonCatalog';
import { LITERATURE_CITATIONS } from '../salonKnowledgeGraph';
import {
  WORK_SOURCE_CRITICISM,
  getSourceCriticismForWork,
} from '../sourceCriticism';

const FORBIDDEN_DASH_REGEX = /[\u2013\u2014]/;

describe('WP23-B / WP25-B / WP31-B / WP33 / WP39 / WP41 / WP42 / WP43 / WP44: Forrás-, kézirat- és kiadástörténeti műhely integritása (mind a 81 mű)', () => {
  it('mind a 81 kanonikus műhöz pontosan egy forráskritikai bejegyzés tartozik árva kulcsok nélkül', () => {
    const entries = Object.entries(WORK_SOURCE_CRITICISM);
    expect(entries).toHaveLength(81);
    expect(entries).toHaveLength(SALON_WORKS.length);

    const canonicalIds = new Set(SALON_WORKS.map((work) => work.id));
    for (const [key, entry] of entries) {
      expect(canonicalIds.has(key)).toBe(true);
      expect(entry.workId).toBe(key);
      expect(getSourceCriticismForWork(key)).toBe(entry);
    }

    for (const work of SALON_WORKS) {
      expect(getSourceCriticismForWork(work.id)).toBeDefined();
    }

    expect(getSourceCriticismForWork('nem-letezo-mu')).toBeUndefined();
  });

  it('minden bejegyzés nem üres, egyedi szövegekkel, legalább 2 mérföldkővel és hitelesített citationId-kkal rendelkezik', () => {
    const validCitationIds = new Set(
      LITERATURE_CITATIONS.map((citation) => citation.id),
    );
    const seenHeadlines = new Set<string>();
    const seenAutographs = new Set<string>();

    for (const work of SALON_WORKS) {
      const entry = getSourceCriticismForWork(work.id)!;

      expect(entry.headline.trim().length).toBeGreaterThan(15);
      expect(entry.autographAndPrimarySource.trim().length).toBeGreaterThan(40);
      expect(entry.interpretiveCrux.trim().length).toBeGreaterThan(40);
      expect(entry.laymanTakeaway.trim().length).toBeGreaterThan(30);

      expect(seenHeadlines.has(entry.headline)).toBe(false);
      seenHeadlines.add(entry.headline);
      expect(seenAutographs.has(entry.autographAndPrimarySource)).toBe(false);
      seenAutographs.add(entry.autographAndPrimarySource);

      expect(entry.editionMilestones.length).toBeGreaterThanOrEqual(2);
      for (const milestone of entry.editionMilestones) {
        expect(milestone.yearOrEra.trim().length).toBeGreaterThan(0);
        expect(milestone.label.trim().length).toBeGreaterThan(5);
        expect(milestone.detail.trim().length).toBeGreaterThan(20);
      }

      expect(entry.citationIds.length).toBeGreaterThanOrEqual(1);
      const uniqueCitations = new Set(entry.citationIds);
      expect(uniqueCitations.size).toBe(entry.citationIds.length);
      for (const citationId of entry.citationIds) {
        expect(validCitationIds.has(citationId)).toBe(true);
      }
    }
  });

  it('tartalmazza a kiemelt, történelmileg ellenőrzött zenetudományi mérföldköveket', () => {
    const goldberg = getSourceCriticismForWork('bach-bwv988')!;
    expect(goldberg.autographAndPrimarySource).toContain('1741');
    expect(goldberg.autographAndPrimarySource).toContain('1974');
    expect(goldberg.autographAndPrimarySource).toContain('Strasbourg');
    expect(
      goldberg.editionMilestones.some((m) => m.detail.includes('BWV 1087')),
    ).toBe(true);

    const bwv582 = getSourceCriticismForWork('bach-bwv582')!;
    expect(bwv582.autographAndPrimarySource).toContain('Andreas Bach Buch');

    const liszt = getSourceCriticismForWork('liszt-sonata-bminor')!;
    expect(liszt.autographAndPrimarySource).toContain('Morgan Library');
    expect(liszt.autographAndPrimarySource).toContain('collette');

    const brahms = getSourceCriticismForWork('brahms-sym4')!;
    expect(brahms.autographAndPrimarySource).toContain(
      'Zentralbibliothek Zürich',
    );
    expect(brahms.interpretiveCrux).toContain('BWV 150');

    const gruber = getSourceCriticismForWork('gruber-silent-night')!;
    expect(gruber.autographAndPrimarySource).toContain('Salzburg Museum');
    expect(gruber.autographAndPrimarySource).toContain('1995');

    const bartok = getSourceCriticismForWork('bartok-sz106')!;
    expect(bartok.interpretiveCrux).toContain('celesta');

    const pictures = getSourceCriticismForWork('mussorgsky-pictures')!;
    expect(
      pictures.editionMilestones.some((m) => m.label.includes('Pavel Lamm')),
    ).toBe(true);

    // Wave 25 verified archival milestones
    const messiahP1 = getSourceCriticismForWork('handel-messiah-part1')!;
    expect(messiahP1.autographAndPrimarySource).toContain('British Library');
    expect(messiahP1.interpretiveCrux).toContain('Guadagni');

    const telemannTd = getSourceCriticismForWork('telemann-trumpet-d')!;
    expect(telemannTd.autographAndPrimarySource).toContain('Schrank II');

    const telemannHirten = getSourceCriticismForWork('telemann-hirten')!;
    expect(telemannHirten.autographAndPrimarySource).toContain('Ramler');

    const bwv243 = getSourceCriticismForWork('bach-bwv243')!;
    expect(bwv243.autographAndPrimarySource).toContain('BWV 243a');
    expect(bwv243.autographAndPrimarySource).toContain('Staatsbibliothek zu Berlin');

    const bwv140 = getSourceCriticismForWork('bach-bwv140')!;
    expect(bwv140.editionMilestones.some((m) => m.label.includes('BWV 645'))).toBe(
      true,
    );

    const adamOhn = getSourceCriticismForWork('adam-o-holy-night')!;
    expect(
      adamOhn.editionMilestones.some((m) => m.label.includes('Fessenden')),
    ).toBe(true);
  });

  it('ZERO em-dash, ZERO en-dash és ZERO egyenes ASCII idézőjel szerepel a magyar szövegmezőkben', () => {
    for (const entry of Object.values(WORK_SOURCE_CRITICISM)) {
      const texts: string[] = [
        entry.headline,
        entry.autographAndPrimarySource,
        entry.interpretiveCrux,
        entry.laymanTakeaway,
        ...entry.editionMilestones.flatMap((milestone) => [
          milestone.yearOrEra,
          milestone.label,
          milestone.detail,
        ]),
      ];

      for (const text of texts) {
        expect(text).not.toMatch(FORBIDDEN_DASH_REGEX);
        expect(text).not.toContain('"');
      }
    }
  });
});
