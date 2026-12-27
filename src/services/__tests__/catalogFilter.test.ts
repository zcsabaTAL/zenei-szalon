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
      'purcell-dido-lament',
      'bach-bwv582',
      'corelli-op6-4',
      'telemann-trumpet-d',
      'corelli-op6-8',
      'handel-water-music',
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
      filterCatalogWorks(SALON_WORKS, { era: 'okor' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual(['hurrian-hymn-h6', 'greco-roman-seikilos-mesomedes']);

    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'kozepkor' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'hildegard-o-ignis',
      'perotin-viderunt-omnes',
      'carmina-burana-medieval',
      'alfonso-cantigas',
      'machaut-messe-nostre-dame',
      'danse-macabre-medieval',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'reneszansz' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
      'bakfark-fantasia',
      'monteverdi-orfeo',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { era: 'romantika' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'schubert-erlkonig',
      'rossini-barber-overture',
      'gruber-silent-night',
      'paganini-caprice-24',
      'schubert-winterreise',
      'berlioz-symphonie-fantastique',
      'chopin-nocturnes-op9',
      'verdi-nabucco-va-pensiero',
      'adam-o-holy-night',
      'liszt-totentanz',
      'liszt-sonata-bminor',
      'wagner-tristan',
      'brahms-hungarian-dances',
      'verdi-aida',
      'mussorgsky-pictures',
      'smetana-moldau',
      'bizet-carmen-overture-habanera',
      'brahms-sym4',
      'tchaikovsky-nutcracker',
      'rachmaninoff-op3-2',
      'dvorak-sym9',
      'dvorak-cello-concerto',
      'strauss-till-eulenspiegel',
      'strauss-zarathustra',
      'puccini-tosca',
      'rachmaninoff-piano-concerto-2',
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
    ).toEqual(['mussorgsky-pictures', 'ravel-bolero']);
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
    ).toEqual([
      'haydn-sym94',
      'beethoven-sym5',
      'beethoven-sym7',
      'beethoven-sym9',
      'berlioz-symphonie-fantastique',
      'brahms-sym4',
      'dvorak-sym9',
      'mahler-sym5',
      'shostakovich-sym5',
    ]);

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
    ).toEqual([
      'monteverdi-orfeo',
      'purcell-dido-lament',
      'mozart-zauberflote-overture',
      'mozart-zauberflote-queen',
      'rossini-barber-overture',
      'verdi-nabucco-va-pensiero',
      'wagner-tristan',
      'verdi-aida',
      'bizet-carmen-overture-habanera',
      'puccini-tosca',
    ]);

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
      'orff-carmina-burana',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'zongoramu' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'chopin-nocturnes-op9',
      'satie-gymnopedies',
      'rachmaninoff-op3-2',
      'debussy-suite-bergamasque',
      'dubrovay-fellini',
    ]);

    expect(
      filterCatalogWorks(SALON_WORKS, { genre: 'korusmu' }, COMPOSERS).map(
        (w) => w.id,
      ),
    ).toEqual([
      'hildegard-o-ignis',
      'perotin-viderunt-omnes',
      'machaut-messe-nostre-dame',
      'danse-macabre-medieval',
      'josquin-ave-maria',
      'palestrina-missa-papae-marcelli',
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
      'hurrian-hymn-h6',
      'greco-roman-seikilos-mesomedes',
      'hildegard-o-ignis',
      'perotin-viderunt-omnes',
      'carmina-burana-medieval',
      'alfonso-cantigas',
      'danse-macabre-medieval',
      'josquin-ave-maria',
      'bakfark-fantasia',
      'monteverdi-orfeo',
      'purcell-dido-lament',
      'bach-bwv582',
      'corelli-op6-4',
      'telemann-trumpet-d',
      'corelli-op6-8',
      'handel-messiah',
      'mozart-eine-kleine',
      'mozart-zauberflote-overture',
      'mozart-zauberflote-queen',
      'mozart-ave-verum',
      'beethoven-egmont',
      'schubert-erlkonig',
      'rossini-barber-overture',
      'gruber-silent-night',
      'paganini-caprice-24',
      'chopin-nocturnes-op9',
      'verdi-nabucco-va-pensiero',
      'adam-o-holy-night',
      'liszt-totentanz',
      'wagner-tristan',
      'brahms-hungarian-dances',
      'verdi-aida',
      'smetana-moldau',
      'bizet-carmen-overture-habanera',
      'satie-gymnopedies',
      'rachmaninoff-op3-2',
      'strauss-till-eulenspiegel',
      'puccini-tosca',
      'debussy-suite-bergamasque',
      'vaughan-williams-lark',
      'leontovych-carol',
      'ravel-bolero',
      'kodaly-galanta',
      'prokofiev-romeo-juliet',
      'dubrovay-fellini',
      'zimmer-interstellar',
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
    ).toEqual([
      'purcell-dido-lament',
      'beethoven-sym7',
      'brahms-sym4',
      'holst-planets',
      'leontovych-carol',
    ]);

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
      'purcell-dido-lament',
      'bach-bwv582',
      'beethoven-sym7',
      'brahms-sym4',
      'holst-planets',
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
      'schubert-winterreise',
      'mahler-sym5',
      'beethoven-sym9',
      'orff-carmina-burana',
      'berlioz-symphonie-fantastique',
      'handel-messiah-part1',
      'holst-planets',
      'shostakovich-sym5',
      'handel-water-music',
      'dvorak-sym9',
      'richter-recomposed',
      'brahms-sym4',
      'vivaldi-four-seasons',
      'beethoven-sym7',
      'dvorak-cello-concerto',
      'rachmaninoff-piano-concerto-2',
      'beethoven-sym5',
      'strauss-zarathustra',
      'mussorgsky-pictures',
      'williams-star-wars-suite',
      'mozart-piano-concerto-20',
      'stravinsky-sacre',
      'telemann-hirten',
      'palestrina-missa-papae-marcelli',
      'machaut-messe-nostre-dame',
      'bach-bwv243',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'bach-bwv140',
      'debussy-la-mer',
      'bach-bwv248',
      'kodaly-hary-janos',
      'haydn-sym94',
      'tchaikovsky-nutcracker',
      'mozart-eine-kleine',
      'wagner-tristan',
      'chopin-nocturnes-op9',
      'debussy-suite-bergamasque',
      'corelli-op6-8',
      'liszt-totentanz',
      'strauss-till-eulenspiegel',
      'vaughan-williams-lark',
      'ravel-bolero',
      'kodaly-galanta',
      'dubrovay-fellini',
      'bach-bwv582',
      'smetana-moldau',
      'perotin-viderunt-omnes',
      'satie-gymnopedies',
      'zimmer-interstellar',
      'corelli-op6-4',
      'beethoven-egmont',
      'telemann-trumpet-d',
      'monteverdi-orfeo',
      'mozart-zauberflote-overture',
      'rossini-barber-overture',
      'verdi-aida',
      'hildegard-o-ignis',
      'josquin-ave-maria',
      'brahms-hungarian-dances',
      'hurrian-hymn-h6',
      'carmina-burana-medieval',
      'danse-macabre-medieval',
      'purcell-dido-lament',
      'paganini-caprice-24',
      'verdi-nabucco-va-pensiero',
      'adam-o-holy-night',
      'bizet-carmen-overture-habanera',
      'prokofiev-romeo-juliet',
      'alfonso-cantigas',
      'handel-messiah',
      'schubert-erlkonig',
      'rachmaninoff-op3-2',
      'greco-roman-seikilos-mesomedes',
      'bakfark-fantasia',
      'mozart-ave-verum',
      'mozart-zauberflote-queen',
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
      'greco-roman-seikilos-mesomedes',
      'bakfark-fantasia',
      'mozart-ave-verum',
      'mozart-zauberflote-queen',
      'gruber-silent-night',
      'puccini-tosca',
      'leontovych-carol',
      'alfonso-cantigas',
      'handel-messiah',
      'schubert-erlkonig',
      'rachmaninoff-op3-2',
      'hurrian-hymn-h6',
      'carmina-burana-medieval',
      'danse-macabre-medieval',
      'purcell-dido-lament',
      'paganini-caprice-24',
      'verdi-nabucco-va-pensiero',
      'adam-o-holy-night',
      'bizet-carmen-overture-habanera',
      'prokofiev-romeo-juliet',
      'hildegard-o-ignis',
      'josquin-ave-maria',
      'brahms-hungarian-dances',
      'monteverdi-orfeo',
      'mozart-zauberflote-overture',
      'rossini-barber-overture',
      'verdi-aida',
      'telemann-trumpet-d',
      'beethoven-egmont',
      'corelli-op6-4',
      'zimmer-interstellar',
      'perotin-viderunt-omnes',
      'satie-gymnopedies',
      'bach-bwv582',
      'smetana-moldau',
      'corelli-op6-8',
      'liszt-totentanz',
      'strauss-till-eulenspiegel',
      'vaughan-williams-lark',
      'ravel-bolero',
      'kodaly-galanta',
      'dubrovay-fellini',
      'chopin-nocturnes-op9',
      'debussy-suite-bergamasque',
      'mozart-eine-kleine',
      'wagner-tristan',
      'haydn-sym94',
      'tchaikovsky-nutcracker',
      'kodaly-hary-janos',
      'bach-bwv248',
      'debussy-la-mer',
      'bach-bwv140',
      'machaut-messe-nostre-dame',
      'bach-bwv243',
      'liszt-sonata-bminor',
      'bartok-sz106',
      'palestrina-missa-papae-marcelli',
      'telemann-hirten',
      'mozart-piano-concerto-20',
      'stravinsky-sacre',
      'mussorgsky-pictures',
      'williams-star-wars-suite',
      'beethoven-sym5',
      'strauss-zarathustra',
      'rachmaninoff-piano-concerto-2',
      'beethoven-sym7',
      'dvorak-cello-concerto',
      'vivaldi-four-seasons',
      'brahms-sym4',
      'richter-recomposed',
      'dvorak-sym9',
      'handel-water-music',
      'shostakovich-sym5',
      'holst-planets',
      'handel-messiah-part1',
      'berlioz-symphonie-fantastique',
      'orff-carmina-burana',
      'beethoven-sym9',
      'mahler-sym5',
      'schubert-winterreise',
      'bach-bwv988',
    ]);
  });

  it('computes accurate era, genre, and composer facets', () => {
    const facets = getAvailableFilterFacets(SALON_WORKS, COMPOSERS);
    expect(facets.eras).toEqual([
      { id: 'barokk', count: 14 },
      { id: 'klasszika', count: 10 },
      { id: 'romantika', count: 27 },
      { id: 'huszadik-szazad', count: 18 },
      { id: 'okor', count: 2 },
      { id: 'kozepkor', count: 6 },
      { id: 'reneszansz', count: 4 },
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
      'prokofiev',
      'wagner',
      'richard-strauss',
      'hans-zimmer',
      'rachmaninoff',
      'hurrian-scribe',
      'mesomedes',
      'hildegard',
      'perotin',
      'alfonso-x',
      'machaut',
      'codex-buranus',
      'llibre-vermell',
      'josquin',
      'palestrina',
      'bakfark',
      'monteverdi',
      'carl-orff',
      'verdi',
      'purcell',
      'rossini',
      'bizet',
      'shostakovich',
      'paganini',
      'dvorak',
      'berlioz',
      'smetana',
      'holst',
      'john-williams',
      'schubert',
      'chopin',
      'satie',
      'debussy',
    ]);
    expect(facets.composers.find((c) => c.id === 'liszt')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'ravel')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'vivaldi')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'bach')?.count).toBe(5);
    expect(facets.composers.find((c) => c.id === 'telemann')?.count).toBe(2);
    expect(facets.composers.find((c) => c.id === 'adam')?.count).toBe(1);
    expect(facets.composers.find((c) => c.id === 'carl-orff')?.count).toBe(1);
  });
});
