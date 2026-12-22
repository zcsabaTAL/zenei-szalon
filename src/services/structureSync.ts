import type { ListenerState } from '../types/listenerState';
import type {
  FormalSection,
  MusicalWork,
  Recording,
  SectionTiming,
} from '../types/musicology';
import { extractYoutubeVideoId } from '../utils/youtubeLinks';

export interface ResolvedRecording extends Recording {
  readonly hasCustomTimingOverride: boolean;
  readonly hasCustomVideoOverride: boolean;
}

export type SectionSyncPhase =
  | 'pre-performance'
  | 'in-section'
  | 'post-performance';

export interface SectionSyncSnapshot {
  readonly phase: SectionSyncPhase;
  readonly activeSection: FormalSection | null;
  readonly activeTiming: SectionTiming | null;
  readonly activeSectionIndex: number;
  readonly sectionElapsedSec: number;
  readonly sectionDurationSec: number;
  readonly sectionProgressRatio: number;
  readonly overallProgressRatio: number;
  readonly previousSection: FormalSection | null;
  readonly nextSection: FormalSection | null;
}

export type TimingValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

export type StructureSyncMode = 'proportional' | 'section-start';

export interface StructureSyncTarget {
  readonly sectionId: string;
  readonly sourceTimeSec: number;
  readonly targetTimeSec: number;
  readonly relativeProgress: number;
}

export function isValidTimingSequence(
  timings: readonly SectionTiming[],
): boolean {
  if (!Array.isArray(timings) || timings.length === 0) {
    return false;
  }

  for (let index = 0; index < timings.length; index += 1) {
    const item = timings[index];
    if (
      !item ||
      typeof item.sectionId !== 'string' ||
      item.sectionId.trim().length === 0 ||
      typeof item.startSec !== 'number' ||
      typeof item.endSec !== 'number' ||
      !Number.isFinite(item.startSec) ||
      !Number.isFinite(item.endSec) ||
      item.startSec < 0 ||
      item.endSec <= item.startSec
    ) {
      return false;
    }

    if (index > 0) {
      const previous = timings[index - 1];
      if (previous && item.startSec < previous.endSec) {
        return false;
      }
    }
  }

  return true;
}

export function validateSectionTimingsForWork(
  work: MusicalWork,
  timings: readonly SectionTiming[],
  maxDurationSec?: number,
): TimingValidationResult {
  const errors: string[] = [];

  if (timings.length !== work.formalSections.length) {
    errors.push(
      `A fejezetek száma (${timings.length}) nem egyezik a mű kanonikus formai egységeinek számával (${work.formalSections.length}).`,
    );
  }

  for (let index = 0; index < timings.length; index += 1) {
    const timing = timings[index];
    const expectedSection = work.formalSections[index];

    if (!timing) {
      continue;
    }

    if (expectedSection && timing.sectionId !== expectedSection.id) {
      errors.push(
        `A(z) ${index + 1}. fejezet azonosítója (${timing.sectionId}) eltér a várt tételtől (${expectedSection.id}).`,
      );
    }

    if (
      !Number.isFinite(timing.startSec) ||
      !Number.isFinite(timing.endSec) ||
      timing.startSec < 0
    ) {
      errors.push(
        `Érvénytelen időérték a(z) ${timing.sectionId} szakaszban.`,
      );
      continue;
    }

    if (timing.endSec <= timing.startSec) {
      errors.push(
        `A(z) ${timing.sectionId} szakasz vége (${timing.endSec} mp) nem lehet korábbi vagy azonos a kezdetével (${timing.startSec} mp).`,
      );
    }

    if (index > 0) {
      const previous = timings[index - 1];
      if (previous && timing.startSec < previous.endSec) {
        errors.push(
          `A(z) ${timing.sectionId} kezdete (${timing.startSec} mp) átfedésben van az előző szakasz végével (${previous.endSec} mp).`,
        );
      }
    }

    if (
      typeof maxDurationSec === 'number' &&
      Number.isFinite(maxDurationSec) &&
      maxDurationSec > 0 &&
      timing.endSec > maxDurationSec
    ) {
      errors.push(
        `A(z) ${timing.sectionId} vége (${timing.endSec} mp) meghaladja a felvétel teljes hosszát (${maxDurationSec} mp).`,
      );
    }
  }

  return errors.length === 0 ? { valid: true } : { valid: false, errors };
}

export function resolveRecordingEffectiveState(
  recording: Recording,
  state?: Pick<
    ListenerState,
    'customTimingOverrides' | 'customVideoOverrides'
  > | null,
): ResolvedRecording {
  const rawCustomVideo = state?.customVideoOverrides?.[recording.id];
  const validCustomVideoId =
    typeof rawCustomVideo === 'string'
      ? extractYoutubeVideoId(rawCustomVideo)
      : null;

  const rawCustomTimings = state?.customTimingOverrides?.[recording.id];
  const hasValidTimingOverride = Boolean(
    rawCustomTimings && isValidTimingSequence(rawCustomTimings),
  );
  const hasCustomVideoOverride = validCustomVideoId !== null;

  return {
    ...recording,
    youtubeVideoId: validCustomVideoId ?? recording.youtubeVideoId,
    embedRestricted: hasCustomVideoOverride ? false : recording.embedRestricted,
    sectionTimings:
      hasValidTimingOverride && rawCustomTimings
        ? rawCustomTimings
        : recording.sectionTimings,
    timingSource: hasValidTimingOverride
      ? 'curator-calibrated'
      : recording.timingSource,
    hasCustomTimingOverride: hasValidTimingOverride,
    hasCustomVideoOverride,
  };
}

export function getSectionSeekTargetSec(
  recording: Pick<Recording, 'sectionTimings'>,
  sectionId: string,
): number | null {
  const found = recording.sectionTimings.find(
    (timing) => timing.sectionId === sectionId,
  );
  return found ? found.startSec : null;
}

export function computeStructureSyncTarget(
  sourceRecording: Pick<Recording, 'sectionTimings'>,
  targetRecording: Pick<Recording, 'sectionTimings'>,
  sourceTimeSec: number,
  mode: StructureSyncMode = 'proportional',
): StructureSyncTarget | null {
  const sourceTimings = sourceRecording.sectionTimings;
  const targetTimings = targetRecording.sectionTimings;

  if (sourceTimings.length === 0 || targetTimings.length === 0) {
    return null;
  }

  const safeSourceTime = Number.isFinite(sourceTimeSec)
    ? Math.max(0, sourceTimeSec)
    : 0;

  let matchedSourceTiming: SectionTiming = sourceTimings[0]!;
  let relativeProgress = 0;

  const firstSource = sourceTimings[0]!;
  const lastSource = sourceTimings[sourceTimings.length - 1]!;

  if (safeSourceTime < firstSource.startSec) {
    matchedSourceTiming = firstSource;
    relativeProgress = 0;
  } else if (safeSourceTime >= lastSource.endSec) {
    matchedSourceTiming = lastSource;
    relativeProgress = 1;
  } else {
    for (let index = 0; index < sourceTimings.length; index += 1) {
      const current = sourceTimings[index]!;
      if (safeSourceTime >= current.startSec && safeSourceTime < current.endSec) {
        matchedSourceTiming = current;
        const duration = Math.max(0.001, current.endSec - current.startSec);
        relativeProgress = Math.min(
          1,
          Math.max(0, (safeSourceTime - current.startSec) / duration),
        );
        break;
      }

      const following = sourceTimings[index + 1];
      if (
        following &&
        safeSourceTime >= current.endSec &&
        safeSourceTime < following.startSec
      ) {
        matchedSourceTiming = following;
        relativeProgress = 0;
        break;
      }
    }
  }

  const targetTiming = targetTimings.find(
    (timing) => timing.sectionId === matchedSourceTiming.sectionId,
  );
  if (!targetTiming) {
    return null;
  }

  const appliedProgress = mode === 'section-start' ? 0 : relativeProgress;
  const targetDuration = Math.max(0, targetTiming.endSec - targetTiming.startSec);
  const rawTarget = targetTiming.startSec + appliedProgress * targetDuration;
  const epsilon = targetDuration > 0 ? Math.min(0.05, targetDuration * 0.5) : 0;
  const upperBound = Math.max(targetTiming.startSec, targetTiming.endSec - epsilon);
  const targetTimeSec = Math.min(
    Math.max(rawTarget, targetTiming.startSec),
    upperBound,
  );

  return {
    sectionId: matchedSourceTiming.sectionId,
    sourceTimeSec: safeSourceTime,
    targetTimeSec,
    relativeProgress,
  };
}

export function hasReachedAutoListenedThreshold(
  currentSec: number,
  totalDurationSec: number,
  threshold = 0.85,
): boolean {
  if (
    !Number.isFinite(currentSec) ||
    !Number.isFinite(totalDurationSec) ||
    !Number.isFinite(threshold) ||
    totalDurationSec <= 0 ||
    currentSec < 0
  ) {
    return false;
  }

  const clampedThreshold = Math.min(1, Math.max(0, threshold));
  return currentSec / totalDurationSec >= clampedThreshold;
}

export function findActiveSectionAtTime(
  work: Pick<MusicalWork, 'formalSections'>,
  recording: Pick<Recording, 'sectionTimings' | 'totalDurationSec'>,
  currentTimeSec: number,
): SectionSyncSnapshot {
  const safeTime = Number.isFinite(currentTimeSec)
    ? Math.max(0, currentTimeSec)
    : 0;
  const timings = recording.sectionTimings;
  const sectionById = new Map<string, FormalSection>(
    work.formalSections.map((section) => [section.id, section]),
  );

  const lastTiming = timings[timings.length - 1];
  const effectiveTotalSec = Math.max(
    recording.totalDurationSec,
    lastTiming?.endSec ?? 0,
    1,
  );
  const overallProgressRatio = Math.min(
    1,
    Math.max(0, safeTime / effectiveTotalSec),
  );

  if (timings.length === 0) {
    return {
      phase: 'post-performance',
      activeSection: null,
      activeTiming: null,
      activeSectionIndex: -1,
      sectionElapsedSec: 0,
      sectionDurationSec: 0,
      sectionProgressRatio: 0,
      overallProgressRatio,
      previousSection: null,
      nextSection: null,
    };
  }

  const firstTiming = timings[0]!;
  if (safeTime < firstTiming.startSec) {
    return {
      phase: 'pre-performance',
      activeSection: null,
      activeTiming: null,
      activeSectionIndex: -1,
      sectionElapsedSec: 0,
      sectionDurationSec: Math.max(0, firstTiming.startSec),
      sectionProgressRatio:
        firstTiming.startSec > 0 ? safeTime / firstTiming.startSec : 0,
      overallProgressRatio,
      previousSection: null,
      nextSection: sectionById.get(firstTiming.sectionId) ?? null,
    };
  }

  if (lastTiming && safeTime > lastTiming.endSec) {
    return {
      phase: 'post-performance',
      activeSection: null,
      activeTiming: null,
      activeSectionIndex: -1,
      sectionElapsedSec: Math.max(0, safeTime - lastTiming.endSec),
      sectionDurationSec: 0,
      sectionProgressRatio: 1,
      overallProgressRatio,
      previousSection: sectionById.get(lastTiming.sectionId) ?? null,
      nextSection: null,
    };
  }

  for (let index = 0; index < timings.length; index += 1) {
    const timing = timings[index]!;
    const isLast = index === timings.length - 1;
    const withinSection = isLast
      ? safeTime >= timing.startSec && safeTime <= timing.endSec
      : safeTime >= timing.startSec && safeTime < timing.endSec;

    if (withinSection) {
      const duration = Math.max(1, timing.endSec - timing.startSec);
      const elapsed = Math.min(
        duration,
        Math.max(0, safeTime - timing.startSec),
      );
      const prevTiming = index > 0 ? timings[index - 1] : undefined;
      const nextTiming = !isLast ? timings[index + 1] : undefined;

      return {
        phase: 'in-section',
        activeSection: sectionById.get(timing.sectionId) ?? null,
        activeTiming: timing,
        activeSectionIndex: index,
        sectionElapsedSec: elapsed,
        sectionDurationSec: duration,
        sectionProgressRatio: Math.min(1, Math.max(0, elapsed / duration)),
        overallProgressRatio,
        previousSection: prevTiming
          ? (sectionById.get(prevTiming.sectionId) ?? null)
          : null,
        nextSection: nextTiming
          ? (sectionById.get(nextTiming.sectionId) ?? null)
          : null,
      };
    }

    const followingTiming = timings[index + 1];
    if (
      followingTiming &&
      safeTime >= timing.endSec &&
      safeTime < followingTiming.startSec
    ) {
      const gapDuration = Math.max(1, followingTiming.startSec - timing.endSec);
      return {
        phase: 'pre-performance',
        activeSection: null,
        activeTiming: null,
        activeSectionIndex: -1,
        sectionElapsedSec: safeTime - timing.endSec,
        sectionDurationSec: gapDuration,
        sectionProgressRatio: (safeTime - timing.endSec) / gapDuration,
        overallProgressRatio,
        previousSection: sectionById.get(timing.sectionId) ?? null,
        nextSection: sectionById.get(followingTiming.sectionId) ?? null,
      };
    }
  }

  return {
    phase: 'post-performance',
    activeSection: null,
    activeTiming: null,
    activeSectionIndex: -1,
    sectionElapsedSec: 0,
    sectionDurationSec: 0,
    sectionProgressRatio: 1,
    overallProgressRatio,
    previousSection: lastTiming
      ? (sectionById.get(lastTiming.sectionId) ?? null)
      : null,
    nextSection: null,
  };
}
