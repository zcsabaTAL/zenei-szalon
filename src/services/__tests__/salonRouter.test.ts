import { describe, expect, it } from 'vitest';
import {
  buildAbsoluteSalonUrl,
  formatSalonDocumentTitle,
  formatSalonHash,
  parseSalonHash,
  type SalonRoute,
} from '../salonRouter';

describe('salonRouter: Wave 19 hash-based SPA deeplink parser and formatter', () => {
  it('returns null for empty, #, or #/ hashes so default initial view applies', () => {
    expect(parseSalonHash('')).toBeNull();
    expect(parseSalonHash('#')).toBeNull();
    expect(parseSalonHash('#/')).toBeNull();
    expect(parseSalonHash('   ')).toBeNull();
  });

  it('parses and formats catalog and lab routes cleanly', () => {
    expect(parseSalonHash('#/muvek')).toEqual({ view: 'catalog' });
    expect(formatSalonHash({ view: 'catalog' })).toBe('#/muvek');
    expect(formatSalonDocumentTitle({ view: 'catalog' })).toBe('Zenei Szalon');

    expect(parseSalonHash('#/hanglabor')).toEqual({ view: 'lab' });
    expect(parseSalonHash('#/hanglabor/valami-aloldal')).toEqual({
      view: 'lab',
    });
    expect(formatSalonHash({ view: 'lab' })).toBe('#/hanglabor');
    expect(formatSalonDocumentTitle({ view: 'lab' })).toBe(
      'Hanglabor | Zenei Szalon',
    );
  });

  it('parses player routes with recording, t= clamping, szakasz= resolution, and Hungarian tab aliases', () => {
    const directTime = parseSalonHash(
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583&ful=ab',
    );
    expect(directTime).toEqual({
      view: 'player',
      workId: 'richter-recomposed',
      recordingId: 'richter-hope-2012',
      seekSec: 583,
      tab: 'ab',
    });

    // t= exceeding duration clamps to recording.totalDurationSec (2640 for richter-hope-2012)
    const clamped = parseSalonHash(
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=99999.7',
    );
    expect(clamped).toEqual({
      view: 'player',
      workId: 'richter-recomposed',
      recordingId: 'richter-hope-2012',
      seekSec: 2640,
    });

    // szakasz= resolves to matching section startSec on the selected recording
    const bySection = parseSalonHash(
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&szakasz=richter-summer-1&ful=forrasok',
    );
    expect(bySection).toEqual({
      view: 'player',
      workId: 'richter-recomposed',
      recordingId: 'richter-hope-2012',
      seekSec: 583,
      tab: 'sources',
    });

    // Hungarian tab alias terkep -> structure, and invalid recording falls back to first recording
    const fallbackRec = parseSalonHash(
      '#/mu/bach-bwv582?felvetel=nem-letezo&ful=terkep',
    );
    expect(fallbackRec).toEqual({
      view: 'player',
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      tab: 'structure',
    });

    // Invalid workId falls back safely to catalog
    expect(parseSalonHash('#/mu/nem-letezo-mu')).toEqual({ view: 'catalog' });
  });

  it('omits zero/negative t= and undefined params in formatSalonHash for player routes', () => {
    expect(
      formatSalonHash({
        view: 'player',
        workId: 'richter-recomposed',
        recordingId: 'richter-hope-2012',
        seekSec: 0,
      }),
    ).toBe('#/mu/richter-recomposed?felvetel=richter-hope-2012');

    expect(
      formatSalonHash({
        view: 'player',
        workId: 'richter-recomposed',
        recordingId: 'richter-hope-2012',
        seekSec: 583.9,
        tab: 'sources',
      }),
    ).toBe(
      '#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583&ful=sources',
    );
  });

  it('parses, round-trips, and validates all five knowledge-graph pillar routes including #/hataslanc', () => {
    const routes: readonly SalonRoute[] = [
      {
        view: 'knowledge-graph',
        pillarTab: 'composers',
        entityId: 'max-richter',
      },
      {
        view: 'knowledge-graph',
        pillarTab: 'performers',
        entityId: 'kirill-petrenko',
      },
      {
        view: 'knowledge-graph',
        pillarTab: 'concepts',
        entityId: 'node-postminimalism-recomposition',
      },
      {
        view: 'knowledge-graph',
        pillarTab: 'literature',
        entityId: 'fink-2005',
      },
      {
        view: 'knowledge-graph',
        pillarTab: 'lineage',
        entityId: 'lineage-hungarian-arc',
      },
    ];

    for (const route of routes) {
      const hash = formatSalonHash(route);
      expect(parseSalonHash(hash)).toEqual(route);
    }

    expect(
      formatSalonHash({
        view: 'knowledge-graph',
        pillarTab: 'lineage',
        entityId: 'lineage-master-pupil',
      }),
    ).toBe('#/hataslanc/lineage-master-pupil');

    // Invalid entityId falls back safely to entityId: null
    expect(parseSalonHash('#/eloado/nem-letezo-eloado')).toEqual({
      view: 'knowledge-graph',
      pillarTab: 'performers',
      entityId: null,
    });
    expect(parseSalonHash('#/zeneszerzo')).toEqual({
      view: 'knowledge-graph',
      pillarTab: 'composers',
      entityId: null,
    });
    expect(parseSalonHash('#/hataslanc')).toEqual({
      view: 'knowledge-graph',
      pillarTab: 'lineage',
      entityId: null,
    });
    expect(parseSalonHash('#/hataslanc/nem-letezo-lanc')).toEqual({
      view: 'knowledge-graph',
      pillarTab: 'lineage',
      entityId: null,
    });
  });

  it('parses, formats, and sanitizes library routes (shelf, item, 120-char query cap)', () => {
    expect(parseSalonHash('#/konyvtar')).toEqual({
      view: 'library',
      shelf: 'all',
      itemId: null,
    });

    const longQuery = 'a'.repeat(160);
    const parsed = parseSalonHash(
      `#/konyvtar?polc=mek&tetel=nem-letezo&kereses=${longQuery}`,
    );
    expect(parsed).toEqual({
      view: 'library',
      shelf: 'mek',
      itemId: null,
      query: 'a'.repeat(120),
    });

    // 'all' shelf is omitted in canonical hash
    expect(
      formatSalonHash({
        view: 'library',
        shelf: 'all',
        itemId: null,
        query: '',
      }),
    ).toBe('#/konyvtar');

    expect(
      formatSalonHash({
        view: 'library',
        shelf: 'mek',
        query: 'Bartók',
      }),
    ).toBe('#/konyvtar?polc=mek&kereses=Bart%C3%B3k');

    // Wave 22: videos shelf (Videótár és archívum) deeplink round-trip
    expect(parseSalonHash('#/konyvtar?polc=videos')).toEqual({
      view: 'library',
      shelf: 'videos',
      itemId: null,
    });
    expect(
      parseSalonHash('#/konyvtar?polc=videos&tetel=vid-remenyhez-verbunkos'),
    ).toEqual({
      view: 'library',
      shelf: 'videos',
      itemId: 'vid-remenyhez-verbunkos',
    });
    expect(
      formatSalonHash({
        view: 'library',
        shelf: 'videos',
        itemId: null,
      }),
    ).toBe('#/konyvtar?polc=videos');
  });

  it('falls back safely to catalog on unknown paths and malformed encodings', () => {
    expect(parseSalonHash('#/invalid-xyz/123')).toEqual({ view: 'catalog' });
    expect(parseSalonHash('#/%E0%A4%A')).toEqual({ view: 'catalog' });
  });

  it('builds clean absolute URLs and accurate dynamic Hungarian document titles', () => {
    const abs = buildAbsoluteSalonUrl(
      {
        view: 'player',
        workId: 'richter-recomposed',
        recordingId: 'richter-hope-2012',
        seekSec: 583,
      },
      'https://zcsabatal.github.io/zenei-szalon/?utm=test#/muvek',
    );
    expect(abs).toBe(
      'https://zcsabatal.github.io/zenei-szalon/#/mu/richter-recomposed?felvetel=richter-hope-2012&t=583',
    );

    expect(
      formatSalonDocumentTitle({
        view: 'player',
        workId: 'richter-recomposed',
      }),
    ).toBe('Recomposed: Vivaldi - A négy évszak - Max Richter | Zenei Szalon');

    expect(
      formatSalonDocumentTitle({
        view: 'knowledge-graph',
        pillarTab: 'performers',
        entityId: 'kirill-petrenko',
      }),
    ).toBe('Kirill Petrenko | Zenei Szalon');

    expect(
      formatSalonDocumentTitle({
        view: 'knowledge-graph',
        pillarTab: 'composers',
        entityId: null,
      }),
    ).toBe('Zeneszerzők | Zenei Szalon');

    expect(
      formatSalonDocumentTitle({
        view: 'knowledge-graph',
        pillarTab: 'lineage',
        entityId: 'lineage-hungarian-arc',
      }),
    ).toBe('A magyar zenetörténeti ív és a Zeneakadémia öröksége | Zenei Szalon');

    expect(
      formatSalonDocumentTitle({
        view: 'knowledge-graph',
        pillarTab: 'lineage',
        entityId: null,
      }),
    ).toBe('Idővonal és hatásláncok | Zenei Szalon');

    expect(
      formatSalonDocumentTitle({
        view: 'library',
        shelf: 'mek',
      }),
    ).toBe('Könyvtár | Zenei Szalon');
  });
});
