import type { MusicalWork, Recording } from '../types/musicology';
import type { ResolvedRecording } from './structureSync';

export type ComparisonRecordingInput =
  | ResolvedRecording
  | Pick<
      Recording,
      | 'id'
      | 'performerSummary'
      | 'recordingYear'
      | 'totalDurationSec'
      | 'sectionTimings'
    >;

export const OPENING_OFFSET_THRESHOLD_SEC = 5;
export const MIN_DIVERGENCE_SECTION_DURATION_SEC = 10;
export const MEANINGFUL_DIVERGENCE_MIN_PCT = 10;
export const MEANINGFUL_DIVERGENCE_MIN_SEC = 12;
export const MAX_TOP_DIVERGENCES = 3;

export interface InterpretationSegmentMetric {
  readonly sectionId: string;
  readonly order: number;
  readonly sectionTitle: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly durationSec: number;
  readonly widthPct: number;
  readonly shareOfWorkPct: number;
}

export interface InterpretationRecordingRow {
  readonly recordingId: string;
  readonly shortName: string;
  readonly shortLabel: string;
  readonly performerSummary: string;
  readonly recordingYear: number;
  readonly totalDurationSec: number;
  readonly totalWidthPct: number;
  readonly openingOffsetSec: number;
  readonly openingOffsetWidthPct: number;
  readonly segments: readonly InterpretationSegmentMetric[];
}

export interface SectionRecordingMetric {
  readonly recordingId: string;
  readonly shortName: string;
  readonly shortLabel: string;
  readonly recordingYear: number;
  readonly durationSec: number;
  readonly startSec: number;
  readonly endSec: number;
}

export interface SectionComparisonRow {
  readonly sectionId: string;
  readonly order: number;
  readonly sectionTitle: string;
  readonly entries: readonly (SectionRecordingMetric | null)[];
  readonly fastest: SectionRecordingMetric | null;
  readonly slowest: SectionRecordingMetric | null;
  readonly diffSec: number;
  readonly diffPct: number;
}

export interface SectionDivergenceHighlight {
  readonly sectionId: string;
  readonly order: number;
  readonly sectionTitle: string;
  readonly fastest: SectionRecordingMetric;
  readonly slowest: SectionRecordingMetric;
  readonly diffSec: number;
  readonly diffPct: number;
  readonly isMeaningful: boolean;
}

export interface InterpretationComparison {
  readonly workId: string;
  readonly isMultiSection: boolean;
  readonly maxTotalDurationSec: number;
  readonly minTotalDurationSec: number;
  readonly totalSpreadSec: number;
  readonly totalSpreadPct: number;
  readonly fastestRecording: InterpretationRecordingRow | null;
  readonly slowestRecording: InterpretationRecordingRow | null;
  readonly rows: readonly InterpretationRecordingRow[];
  readonly sectionRows: readonly SectionComparisonRow[];
  readonly sectionDivergences: readonly SectionDivergenceHighlight[];
  readonly topDivergences: readonly SectionDivergenceHighlight[];
}

function clampPositiveInt(value: number, fallback = 0): number {
  if (!Number.isFinite(value) || value < 0) {
    return fallback;
  }
  return Math.round(value);
}

/**
 * Extracts a clean, concise performer name from performerSummary.
 * Strips subtitles after " · ", parenthetical notes " (", and Hungarian orchestra connectors (" és a ", " és az ").
 */
export function extractShortPerformerName(performerSummary: string): string {
  const trimmed = performerSummary.trim();
  if (!trimmed) {
    return 'Előadó';
  }

  let candidate = trimmed;

  const dotIdx = candidate.indexOf(' · ');
  if (dotIdx > 0) {
    candidate = candidate.slice(0, dotIdx).trim();
  }

  const parenIdx = candidate.indexOf(' (');
  if (parenIdx > 0) {
    candidate = candidate.slice(0, parenIdx).trim();
  }

  const orchestraSplitMatch = /\s+és\s+az?\s+/i.exec(candidate);
  if (orchestraSplitMatch && orchestraSplitMatch.index > 0) {
    candidate = candidate.slice(0, orchestraSplitMatch.index).trim();
  }

  return candidate.length > 0 ? candidate : trimmed;
}

export function formatShortPerformerLabel(
  performerSummary: string,
  recordingYear: number,
): string {
  const shortName = extractShortPerformerName(performerSummary);
  if (Number.isFinite(recordingYear) && recordingYear > 0) {
    return `${shortName} (${Math.round(recordingYear)})`;
  }
  return shortName;
}

function computeSignificanceScore(item: SectionDivergenceHighlight): number {
  return item.diffSec * (1 + item.diffPct / 25);
}

export function buildInterpretationComparison(
  work: MusicalWork,
  recordings: readonly ComparisonRecordingInput[],
): InterpretationComparison {
  const isMultiSection = work.formalSections.length > 1;

  if (recordings.length === 0) {
    return {
      workId: work.id,
      isMultiSection,
      maxTotalDurationSec: 0,
      minTotalDurationSec: 0,
      totalSpreadSec: 0,
      totalSpreadPct: 0,
      fastestRecording: null,
      slowestRecording: null,
      rows: [],
      sectionRows: [],
      sectionDivergences: [],
      topDivergences: [],
    };
  }

  const normalizedTotals = recordings.map((rec) => {
    const lastTimingEnd = rec.sectionTimings.reduce(
      (maxEnd, timing) => Math.max(maxEnd, clampPositiveInt(timing.endSec, 0)),
      0,
    );
    const totalDurationSec = Math.max(
      1,
      clampPositiveInt(rec.totalDurationSec, 0),
    );
    const axisDurationSec = Math.max(totalDurationSec, lastTimingEnd, 1);
    return { totalDurationSec, axisDurationSec };
  });

  const maxAxisDurationSec = Math.max(
    1,
    ...normalizedTotals.map((item) => item.axisDurationSec),
  );

  const rows: InterpretationRecordingRow[] = recordings.map((rec, recIdx) => {
    const { totalDurationSec } = normalizedTotals[recIdx]!;
    const timingBySectionId = new Map(
      rec.sectionTimings.map((timing) => [timing.sectionId, timing]),
    );

    const firstStartRaw = rec.sectionTimings[0]?.startSec ?? 0;
    const firstStartSec = clampPositiveInt(firstStartRaw, 0);
    const openingOffsetSec =
      firstStartSec > OPENING_OFFSET_THRESHOLD_SEC ? firstStartSec : 0;
    const openingOffsetWidthPct =
      (openingOffsetSec / maxAxisDurationSec) * 100;

    const segments: InterpretationSegmentMetric[] = [];
    for (const section of work.formalSections) {
      const timing = timingBySectionId.get(section.id);
      if (!timing) {
        continue;
      }
      const startSec = clampPositiveInt(timing.startSec, 0);
      const endSec = Math.max(startSec + 1, clampPositiveInt(timing.endSec, 0));
      const durationSec = Math.max(1, endSec - startSec);
      const widthPct = (durationSec / maxAxisDurationSec) * 100;
      const shareOfWorkPct =
        (durationSec / Math.max(1, totalDurationSec)) * 100;

      segments.push({
        sectionId: section.id,
        order: section.order,
        sectionTitle: section.title,
        startSec,
        endSec,
        durationSec,
        widthPct,
        shareOfWorkPct,
      });
    }

    const shortName = extractShortPerformerName(rec.performerSummary);
    const shortLabel = formatShortPerformerLabel(
      rec.performerSummary,
      rec.recordingYear,
    );

    return {
      recordingId: rec.id,
      shortName,
      shortLabel,
      performerSummary: rec.performerSummary,
      recordingYear: rec.recordingYear,
      totalDurationSec,
      totalWidthPct: (totalDurationSec / maxAxisDurationSec) * 100,
      openingOffsetSec,
      openingOffsetWidthPct,
      segments,
    };
  });

  let fastestRecording = rows[0]!;
  let slowestRecording = rows[0]!;
  for (const row of rows) {
    if (row.totalDurationSec < fastestRecording.totalDurationSec) {
      fastestRecording = row;
    }
    if (row.totalDurationSec > slowestRecording.totalDurationSec) {
      slowestRecording = row;
    }
  }

  const maxTotalDurationSec = slowestRecording.totalDurationSec;
  const minTotalDurationSec = fastestRecording.totalDurationSec;
  const totalSpreadSec = Math.max(0, maxTotalDurationSec - minTotalDurationSec);
  const totalSpreadPct =
    minTotalDurationSec > 0
      ? Math.round((totalSpreadSec / minTotalDurationSec) * 100)
      : 0;

  const sectionRows: SectionComparisonRow[] = [];
  const rawDivergences: SectionDivergenceHighlight[] = [];

  if (isMultiSection) {
    const segmentMapsByRow = rows.map(
      (row) => new Map(row.segments.map((seg) => [seg.sectionId, seg])),
    );

    for (const section of work.formalSections) {
      const entries: (SectionRecordingMetric | null)[] = rows.map(
        (row, rowIdx) => {
          const seg = segmentMapsByRow[rowIdx]?.get(section.id);
          if (!seg) {
            return null;
          }
          return {
            recordingId: row.recordingId,
            shortName: row.shortName,
            shortLabel: row.shortLabel,
            recordingYear: row.recordingYear,
            durationSec: seg.durationSec,
            startSec: seg.startSec,
            endSec: seg.endSec,
          };
        },
      );

      const presentEntries = entries.filter(
        (entry): entry is SectionRecordingMetric => entry !== null,
      );

      let fastest: SectionRecordingMetric | null = null;
      let slowest: SectionRecordingMetric | null = null;
      let diffSec = 0;
      let diffPct = 0;

      if (presentEntries.length >= 2) {
        fastest = presentEntries[0]!;
        slowest = presentEntries[0]!;
        for (const entry of presentEntries) {
          if (entry.durationSec < fastest.durationSec) {
            fastest = entry;
          }
          if (entry.durationSec > slowest.durationSec) {
            slowest = entry;
          }
        }
        diffSec = Math.max(0, slowest.durationSec - fastest.durationSec);
        diffPct =
          fastest.durationSec > 0
            ? Math.round((diffSec / fastest.durationSec) * 100)
            : 0;

        const eligibleEntries = presentEntries.filter(
          (entry) => entry.durationSec >= MIN_DIVERGENCE_SECTION_DURATION_SEC,
        );
        if (eligibleEntries.length >= 2) {
          let eligibleFastest = eligibleEntries[0]!;
          let eligibleSlowest = eligibleEntries[0]!;
          for (const entry of eligibleEntries) {
            if (entry.durationSec < eligibleFastest.durationSec) {
              eligibleFastest = entry;
            }
            if (entry.durationSec > eligibleSlowest.durationSec) {
              eligibleSlowest = entry;
            }
          }
          const eligibleDiffSec = Math.max(
            0,
            eligibleSlowest.durationSec - eligibleFastest.durationSec,
          );
          const eligibleDiffPct =
            eligibleFastest.durationSec > 0
              ? Math.round((eligibleDiffSec / eligibleFastest.durationSec) * 100)
              : 0;

          if (eligibleDiffSec > 0) {
            rawDivergences.push({
              sectionId: section.id,
              order: section.order,
              sectionTitle: section.title,
              fastest: eligibleFastest,
              slowest: eligibleSlowest,
              diffSec: eligibleDiffSec,
              diffPct: eligibleDiffPct,
              isMeaningful:
                eligibleDiffPct >= MEANINGFUL_DIVERGENCE_MIN_PCT &&
                eligibleDiffSec >= MEANINGFUL_DIVERGENCE_MIN_SEC,
            });
          }
        }
      } else if (presentEntries.length === 1) {
        fastest = presentEntries[0]!;
        slowest = presentEntries[0]!;
      }

      sectionRows.push({
        sectionId: section.id,
        order: section.order,
        sectionTitle: section.title,
        entries,
        fastest,
        slowest,
        diffSec,
        diffPct,
      });
    }
  }

  const sectionDivergences = [...rawDivergences].sort((a, b) => {
    if (a.isMeaningful !== b.isMeaningful) {
      return a.isMeaningful ? -1 : 1;
    }
    if (a.isMeaningful && b.isMeaningful) {
      const scoreDiff =
        computeSignificanceScore(b) - computeSignificanceScore(a);
      if (Math.abs(scoreDiff) > 0.001) {
        return scoreDiff;
      }
    }
    if (b.diffSec !== a.diffSec) {
      return b.diffSec - a.diffSec;
    }
    if (b.diffPct !== a.diffPct) {
      return b.diffPct - a.diffPct;
    }
    return a.order - b.order;
  });

  const topDivergences = sectionDivergences.slice(0, MAX_TOP_DIVERGENCES);

  return {
    workId: work.id,
    isMultiSection,
    maxTotalDurationSec,
    minTotalDurationSec,
    totalSpreadSec,
    totalSpreadPct,
    fastestRecording,
    slowestRecording,
    rows,
    sectionRows,
    sectionDivergences,
    topDivergences,
  };
}
