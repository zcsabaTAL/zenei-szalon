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

  it('filters by era, genre, composer (including coComposerIds), maxDurationMin, and favoritesOnly', () => {
    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'barokk' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'bach-bwv582',
      'telemann-trumpet-d',
      'corelli-op6-8',
      'vivaldi-four-seasons',
      'bach-bwv140',
      'bach-bwv243',
      'bach-bwv248',
      'bach-bwv988',
      'handel-messiah',
      'handel-messiah-part1',
      'telemann-hirten',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'romantika' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'gruber-silent-night',
      'adam-o-holy-night',
      'liszt-sonata-bminor',
      'mussorgsky-pictures',
      'brahms-sym4',
      'tchaikovsky-nutcracker',
      'puccini-tosca',
      'mahler-sym5',
    ]);

    // Co-composer filter: both Mussorgsky/Ravel and Vivaldi/Max Richter match cleanly
    expect(
      filterCatalogWorks(SALON_WORKS, { composerId: 'mussorgsky' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['mussorgsky-pictures']);
    expect(
      filterCatalogWorks(SALON_WORKS, { composerId: 'ravel' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['mussorgsky-pictures']);
    expect(
      filterCatalogWorks(SALON_WORKS, { composerId: 'vivaldi' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['vivaldi-four-seasons', 'richter-recomposed']);
    expect(
      filterCatalogWorks(SALON_WORKS, { composerId: 'max-richter' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['richter-recomposed']);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'szimfonia' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['haydn-sym94', 'beethoven-sym7', 'brahms-sym4', 'mahler-sym5']);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { genre: 'zongoraszonata' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual(['liszt-sonata-bminor']);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'opera' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['puccini-tosca']);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'oratorium' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'bach-bwv140',
      'bach-bwv243',
      'bach-bwv248',
      'handel-messiah',
      'handel-messiah-part1',
      'telemann-hirten',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'zongoramu' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['dubrovay-fellini']);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'korusmu' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'mozart-ave-verum',
      'gruber-silent-night',
      'adam-o-holy-night',
      'leontovych-carol',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { maxDurationMin: 20 }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'bach-bwv582',
      'telemann-trumpet-d',
      'corelli-op6-8',
      'handel-messiah',
      'mozart-ave-verum',
      'gruber-silent-night',
      'adam-o-holy-night',
      'puccini-tosca',
      'vaughan-williams-lark',
      'leontovych-carol',
      'kodaly-galanta',
      'dubrovay-fellini',
    ]);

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
    ).toEqual(['beethoven-sym7', 'brahms-sym4', 'leontovych-carol']);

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
    ).toEqual([
      'bach-bwv582',
      'beethoven-sym7',
      'brahms-sym4',
      'leontovych-carol',
    ]);
  });

  it('sorts catalog works deterministically by chronological, duration, and title order', () => {
    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { sortBy: 'duration-desc' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual([
      'bach-bwv988',
      'mahler-sym5',
      'handel-messiah-part1',
      'richter-recomposed',
      'brahms-sym4',
      'vivaldi-four-seasons',
      'beethoven-sym7',
      'mussorgsky-pictures',
      'stravinsky-sacre',
      'telemann-hirten',
      'bach-bwv243',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'bach-bwv140',
      'bach-bwv248',
      'kodaly-hary-janos',
      'haydn-sym94',
      'tchaikovsky-nutcracker',
      'corelli-op6-8',
      'vaughan-williams-lark',
      'kodaly-galanta',
      'dubrovay-fellini',
      'bach-bwv582',
      'telemann-trumpet-d',
      'adam-o-holy-night',
      'handel-messiah',
      'mozart-ave-verum',
      'gruber-silent-night',
      'puccini-tosca',
      'leontovych-carol',
    ]);

    expect(
      filterCatalogWorks(
        SALON_WORKS,
        { sortBy: 'duration-asc' },
        COMPOSERS,
      ).map((w) => w.id),
    ).toEqual([
      'mozart-ave-verum',
      'gruber-silent-night',
      'puccini-tosca',
      'leontovych-carol',
      'handel-messiah',
      'adam-o-holy-night',
      'telemann-trumpet-d',
      'bach-bwv582',
      'corelli-op6-8',
      'vaughan-williams-lark',
      'kodaly-galanta',
      'dubrovay-fellini',
      'haydn-sym94',
      'tchaikovsky-nutcracker',
      'kodaly-hary-janos',
      'bach-bwv248',
      'bach-bwv140',
      'bach-bwv243',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'telemann-hirten',
      'stravinsky-sacre',
      'mussorgsky-pictures',
      'beethoven-sym7',
      'vivaldi-four-seasons',
      'brahms-sym4',
      'richter-recomposed',
      'handel-messiah-part1',
      'mahler-sym5',
      'bach-bwv988',
    ]);
  });

  it('computes accurate era, genre, and composer facets', () => {
    const facets = getAvailableFilterFacets(SALON_WORKS, COMPOSERS);
    expect(facets.eras).toEqual([
      { id: 'barokk', count: 11 },
      { id: 'klasszika', count: 3 },
      { id: 'romantika', count: 8 },
      { id: 'huszadik-szazad', count: 8 },
    ]);
    expect(facets.composers.map((c) => c.id)).toEqual([
      'bach',
      'beethoven',
      'liszt',
      'brahms',
      'mahler',
      'bartok',
      'corelli',
      'vivaldi',
      'haydn',
      'puccini',
      'dubrovay',
      'stravinsky',
      'mussorgsky',
      'ravel',
      'vaughan-williams',
      'mozart',
      'max-richter',
      'kodaly',
      'leontovych',
      'tchaikovsky',
      'handel',
      'gruber',
      'telemann',
      'adam',
    ]);
    expect(facets.composers.find((c) => c.id === 'ravel')?.count).toBe(1);
    expect(facets.composers.find((c) => c.id === 'vivaldi')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'bach')?.count).toBe(5);
    expect(facets.composers.find((c) => c.id === 'telemann')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'adam')?.count).toBe(1);
  });
});
