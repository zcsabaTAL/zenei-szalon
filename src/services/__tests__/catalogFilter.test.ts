import { describe, expect, it } from 'vitest';
import { COMPOSERS, SALON_WORKS } from '../../data/salonCatalog';
import {
  filterCatalogWorks,
  getAvailableFilterFacets,
  normalizeSearchText,
} from '../catalogFilter';

describe('catalogFilter service', () => {
  it('normalizes Hungarian and German diacritics for search', () => {
    expect(normalizeSearchText('  Bartók Béla: Fúga és Bätz-orgona  ')).toBe(
      'bartok bela: fuga es batz-orgona',
    );
  });

  it('matches free-text queries across composer, title, performer, and instruments without accents', () => {
    const bartokByAccentlessQuery = filterCatalogWorks(
      SALON_WORKS,
      { query: 'bartok celesta' },
      COMPOSERS,
    );
    expect(bartokByAccentlessQuery.map((w) => w.id)).toEqual(['bartok-sz106']);

    const kleiberMatch = filterCatalogWorks(
      SALON_WORKS,
      { query: 'kleiber musikverein' },
      COMPOSERS,
    );
    expect(kleiberMatch.map((w) => w.id)).toEqual(['beethoven-sym7']);

    const batzOrganMatch = filterCatalogWorks(
      SALON_WORKS,
      { query: 'batz-orgona bwv 582' },
      COMPOSERS,
    );
    expect(batzOrganMatch.map((w) => w.id)).toEqual(['bach-bwv582']);
  });

  it('filters by era, genre, composer, maxDurationMin, and favoritesOnly', () => {
    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'barokk' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['bach-bwv582']);

    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'romantika' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['liszt-sonata-bminor', 'brahms-sym4', 'mahler-sym5']);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'szimfonia' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['beethoven-sym7', 'brahms-sym4', 'mahler-sym5']);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { genre: 'zongoraszonata' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['liszt-sonata-bminor']);

    expect(
      filterCatalogWorks(SALON_WORKS, { maxDurationMin: 32 }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['bach-bwv582', 'liszt-sonata-bminor', 'bartok-sz106']);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { favoritesOnly: true, favoriteWorkIds: ['bartok-sz106'] },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['bartok-sz106']);
  });

  it('applies US-01 6-axis combined AND filtering across era, conceptId, performerId, and listenedStatus', () => {
    // Concept matched on both work.knowledgeNodeIds and formalSection.relatedConceptIds
    const fugueConceptWorks = filterCatalogWorks(
      SALON_WORKS,
      { conceptId: 'node-double-fugue-permutation' },
      COMPOSERS,
    );
    expect(fugueConceptWorks.map((w) => w.id)).toEqual([
      'bach-bwv582',
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'mahler-sym5',
      'bartok-sz106',
    ]);

    // Narrowing with era + conceptId + performerId AND logic
    const combinedBartok = filterCatalogWorks(
      SALON_WORKS,
      {
        era: 'huszadik-szazad',
        conceptId: 'node-double-fugue-permutation',
        performerId: 'fritz-reiner',
      },
      COMPOSERS,
    );
    expect(combinedBartok.map((w) => w.id)).toEqual(['bartok-sz106']);

    // Mismatched performer + era yields empty list under strict AND logic
    const mismatchAnd = filterCatalogWorks(
      SALON_WORKS,
      {
        era: 'barokk',
        conceptId: 'node-double-fugue-permutation',
        performerId: 'carlos-kleiber',
      },
      COMPOSERS,
    );
    expect(mismatchAnd).toEqual([]);

    // Listened vs unlistened filtering combined with conceptId
    const listenedIds = ['bach-bwv582'];
    expect(
      filterCatalogWorks(
        SALON_WORKS,
        {
          conceptId: 'node-passacaglia-ostinato',
          listenedStatus: 'listened',
          listenedWorkIds: listenedIds,
        },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['bach-bwv582']);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        {
          conceptId: 'node-passacaglia-ostinato',
          listenedStatus: 'unlistened',
          listenedWorkIds: listenedIds,
        },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['beethoven-sym7', 'brahms-sym4']);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        {
          conceptId: 'node-passacaglia-ostinato',
          listenedStatus: 'all',
          listenedWorkIds: listenedIds,
        },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['bach-bwv582', 'beethoven-sym7', 'brahms-sym4']);
  });

  it('sorts catalog works deterministically by chronological, duration, and title order', () => {
    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { sortBy: 'duration-desc' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual([
      'mahler-sym5',
      'brahms-sym4',
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'bach-bwv582',
    ]);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { sortBy: 'duration-asc' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual([
      'bach-bwv582',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'beethoven-sym7',
      'brahms-sym4',
      'mahler-sym5',
    ]);
  });

  it('computes accurate era, genre, and composer facets', () => {
    const facets = getAvailableFilterFacets(SALON_WORKS, COMPOSERS);
    expect(facets.eras).toEqual([
      { id: 'barokk', count: 1 },
      { id: 'klasszika', count: 1 },
      { id: 'romantika', count: 3 },
      { id: 'huszadik-szazad', count: 1 },
    ]);
    expect(facets.composers.map((c) => c.id)).toEqual([
      'bach',
      'beethoven',
      'liszt',
      'brahms',
      'mahler',
      'bartok',
    ]);
  });
});
