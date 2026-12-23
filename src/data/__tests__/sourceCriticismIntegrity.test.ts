import { describe, expect, it } from 'vitest';
import { SALON_WORKS } from '../salonCatalog';
import { LITERATURE_CITATIONS } from '../salonKnowledgeGraph';
import {
  WORK_SOURCE_CRITICISM,
  getSourceCriticismForWork,
} from '../sourceCriticism';

const FORBIDDEN_DASH_REGEX = /[\u2013\u2014]/;

describe('WP23-B: Forrás-, kézirat- és kiadástörténeti műhely integritása (mind a 24 mű)', () => {
  it('mind a 24 kanonikus műhöz pontosan egy forráskritikai bejegyzés tartozik árva kulcsok nélkül', () => {
    const entries = Object.entries(WORK_SOURCE_CRITICISM);
    expect(entries).toHaveLength(24);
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
