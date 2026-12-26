import { describe, expect, it } from 'vitest';
import { getWorkById } from '../../data/salonCatalog';
import {
  buildInterpretationComparison,
  extractShortPerformerName,
  formatShortPerformerLabel,
} from '../interpretationAnalytics';
import { resolveRecordingEffectiveState } from '../structureSync';

function getResolvedWork(workId: string) {
  const work = getWorkById(workId);
  if (!work) {
    throw new Error(`Work not found in catalog: ${workId}`);
  }
  const recordings = work.recordings.map((rec) =>
    resolveRecordingEffectiveState(rec),
  );
  return { work, recordings };
}

describe('interpretationAnalytics', () => {
  it('tisztán kinyeri a rövid előadói címkéket különféle performerSummary formátumokból', () => {
    expect(
      extractShortPerformerName(
        'Glenn Gould · 1955-ös legendás debütáló felvétel',
      ),
    ).toBe('Glenn Gould');
    expect(
      extractShortPerformerName(
        'Andrés Orozco-Estrada és a hr-Sinfonieorchester',
      ),
    ).toBe('Andrés Orozco-Estrada');
    expect(
      extractShortPerformerName(
        'Sir Simon Rattle és a Berliner Philharmoniker (partitúrával)',
      ),
    ).toBe('Sir Simon Rattle');
    expect(
      extractShortPerformerName('Reitze Smits (Netherlands Bach Society)'),
    ).toBe('Reitze Smits');
    expect(
      formatShortPerformerLabel(
        'Jean Rondeau · csembaló (Netherlands Bach Society, 2017)',
        2017,
      ),
    ).toBe('Jean Rondeau (2017)');
  });

  it('Bach Goldberg-variációk (4 felvétel, 32 szakasz): helyesen normálja Gould (38:37) és Rondeau (94:09) arányait és kiemeli a 3 legnagyobb tempóeltérést', () => {
    const { work, recordings } = getResolvedWork('bach-bwv988');
    const comparison = buildInterpretationComparison(work, recordings);

    expect(comparison.isMultiSection).toBe(true);
    expect(comparison.rows).toHaveLength(4);
    expect(comparison.maxTotalDurationSec).toBe(5649);
    expect(comparison.minTotalDurationSec).toBe(2317);
    expect(comparison.totalSpreadSec).toBe(5649 - 2317);
    expect(comparison.totalSpreadPct).toBe(
      Math.round(((5649 - 2317) / 2317) * 100),
    );
    expect(comparison.fastestRecording?.recordingId).toBe(
      'bach-bwv988-gould-1955',
    );
    expect(comparison.slowestRecording?.recordingId).toBe('bach-bwv988-rondeau');

    const gouldRow = comparison.rows.find(
      (r) => r.recordingId === 'bach-bwv988-gould-1955',
    )!;
    const rondeauRow = comparison.rows.find(
      (r) => r.recordingId === 'bach-bwv988-rondeau',
    )!;
    expect(gouldRow.shortLabel).toBe('Glenn Gould (1955)');
    expect(rondeauRow.shortLabel).toBe('Jean Rondeau (2017)');
    expect(rondeauRow.totalWidthPct).toBeCloseTo(100, 3);
    expect(gouldRow.totalWidthPct).toBeCloseTo((2317 / 5649) * 100, 3);
    expect(gouldRow.segments).toHaveLength(32);
    expect(rondeauRow.segments).toHaveLength(32);

    // Every recording's segments + opening offset must fit within 100%
    for (const row of comparison.rows) {
      const totalSegWidth =
        row.openingOffsetWidthPct +
        row.segments.reduce((sum, seg) => sum + seg.widthPct, 0);
      expect(totalSegWidth).toBeLessThanOrEqual(100.01);
      expect(totalSegWidth).toBeGreaterThan(35);
    }

    expect(comparison.sectionRows).toHaveLength(32);
    expect(comparison.topDivergences).toHaveLength(3);
    for (const div of comparison.topDivergences) {
      expect(div.isMeaningful).toBe(true);
      expect(div.diffPct).toBeGreaterThanOrEqual(10);
      expect(div.diffSec).toBeGreaterThanOrEqual(12);
      expect(div.slowest.durationSec).toBeGreaterThan(div.fastest.durationSec);
    }
  });

  it('Mahler V. szimfónia: elkülöníti Orozco-Estrada 33 mp-es nyitó offsetjét és kiemeli a V. Rondo-Finale pontos (+03:25 / +21%) és a IV. Adagietto (+00:37 / +6%) tempókontrasztját', () => {
    const { work, recordings } = getResolvedWork('mahler-sym5');
    const comparison = buildInterpretationComparison(work, recordings);

    expect(comparison.isMultiSection).toBe(true);
    expect(comparison.rows).toHaveLength(2);
    expect(comparison.maxTotalDurationSec).toBe(4598);
    expect(comparison.minTotalDurationSec).toBe(4570);
    expect(comparison.totalSpreadSec).toBe(28);

    const orozcoRow = comparison.rows.find(
      (r) => r.recordingId === 'mahler-sym5-orozco',
    )!;
    const nelsonsRow = comparison.rows.find(
      (r) => r.recordingId === 'mahler-sym5-nelsons',
    )!;
    expect(orozcoRow.openingOffsetSec).toBe(33);
    expect(orozcoRow.openingOffsetWidthPct).toBeCloseTo((33 / 4598) * 100, 3);
    expect(nelsonsRow.openingOffsetSec).toBe(0);
    expect(nelsonsRow.openingOffsetWidthPct).toBe(0);

    // IV. Adagietto: Orozco-Estrada 634s (10:34) vs Nelsons 671s (11:11) -> +37s, +6%
    const adagiettoRow = comparison.sectionRows.find(
      (row) => row.sectionId === 'mahler5-mvt4',
    )!;
    expect(adagiettoRow.fastest?.recordingId).toBe('mahler-sym5-orozco');
    expect(adagiettoRow.fastest?.durationSec).toBe(634);
    expect(adagiettoRow.slowest?.recordingId).toBe('mahler-sym5-nelsons');
    expect(adagiettoRow.slowest?.durationSec).toBe(671);
    expect(adagiettoRow.diffSec).toBe(37);
    expect(adagiettoRow.diffPct).toBe(6);

    // V. Rondo-Finale must be highlighted in topDivergences (Nelsons 980s vs Orozco 1185s -> +205s, +21%)
    const finaleInTop = comparison.topDivergences.find(
      (div) => div.sectionId === 'mahler5-mvt5',
    );
    expect(finaleInTop).toBeDefined();
    expect(finaleInTop?.isMeaningful).toBe(true);
    expect(finaleInTop?.diffSec).toBe(205);
    expect(finaleInTop?.diffPct).toBe(21);
  });

  it('Kodály Háry János-szvit: a 27 mp-es nyitó taps offset nem torzítja az I. tétel tiszta zenei időtartamát', () => {
    const { work, recordings } = getResolvedWork('kodaly-hary-janos');
    const comparison = buildInterpretationComparison(work, recordings);

    const valcuhaRow = comparison.rows.find(
      (r) => r.recordingId === 'kodaly-hary-valcuha',
    )!;
    const scoreRow = comparison.rows.find(
      (r) => r.recordingId === 'kodaly-hary-score',
    )!;

    expect(valcuhaRow.openingOffsetSec).toBe(27);
    expect(scoreRow.openingOffsetSec).toBe(8);

    // Movement 1 (Prelude): 27..276 = 249s in Valcuha, 8..257 = 249s in Score
    const valcuhaMvt1 = valcuhaRow.segments[0]!;
    const scoreMvt1 = scoreRow.segments[0]!;
    expect(valcuhaMvt1.durationSec).toBe(249);
    expect(scoreMvt1.durationSec).toBe(249);
    expect(valcuhaMvt1.widthPct).toBeCloseTo(scoreMvt1.widthPct, 4);
  });

  it('Kodály Galántai táncok (egyszakaszos, 2 felvétel): arányosan veti össze a teljes időtartamot üres tétel-divergencia listával', () => {
    const { work, recordings } = getResolvedWork('kodaly-galanta');
    const comparison = buildInterpretationComparison(work, recordings);

    expect(comparison.isMultiSection).toBe(false);
    expect(comparison.rows).toHaveLength(2);
    expect(comparison.fastestRecording?.recordingId).toBe(
      'kodaly-galanta-fischer',
    );
    expect(comparison.slowestRecording?.recordingId).toBe(
      'kodaly-galanta-carydis',
    );
    expect(comparison.totalSpreadSec).toBe(1335 - 936);
    expect(comparison.totalSpreadPct).toBe(
      Math.round(((1335 - 936) / 936) * 100),
    );
    expect(comparison.sectionRows).toHaveLength(0);
    expect(comparison.sectionDivergences).toHaveLength(0);
    expect(comparison.topDivergences).toHaveLength(0);

    const fischerRow = comparison.rows.find(
      (r) => r.recordingId === 'kodaly-galanta-fischer',
    )!;
    const carydisRow = comparison.rows.find(
      (r) => r.recordingId === 'kodaly-galanta-carydis',
    )!;
    expect(carydisRow.totalWidthPct).toBeCloseTo(100, 3);
    expect(fischerRow.totalWidthPct).toBeCloseTo((936 / 1335) * 100, 3);
  });

  it('üres felvétellista esetén biztonságos alapértéket ad vissza hiba nélkül', () => {
    const { work } = getResolvedWork('kodaly-galanta');
    const comparison = buildInterpretationComparison(work, []);

    expect(comparison.rows).toEqual([]);
    expect(comparison.maxTotalDurationSec).toBe(0);
    expect(comparison.fastestRecording).toBeNull();
    expect(comparison.slowestRecording).toBeNull();
    expect(comparison.topDivergences).toEqual([]);
  });
});
