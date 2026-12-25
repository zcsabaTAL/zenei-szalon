import { LINEAGE_THREADS, type LineageThread } from '../data/lineageThreads';
import { hasReachedAutoListenedThreshold } from './structureSync';
import type { ListenerProfile, PlaybackPositionRecord } from '../types/listenerState';
import type { EraId, MusicalWork, Recording } from '../types/musicology';

export const ERA_CHRONOLOGICAL_ORDER: readonly EraId[] = [
  'okor',
  'kozepkor',
  'reneszansz',
  'barokk',
  'klasszika',
  'romantika',
  'huszadik-szazad',
];

export const ERA_SHORT_LABELS: Readonly<Record<EraId, string>> = {
  okor: 'Ókor',
  kozepkor: 'Középkor',
  reneszansz: 'Reneszánsz',
  barokk: 'Barokk',
  klasszika: 'Bécsi klasszika',
  romantika: 'Romantika',
  'huszadik-szazad': '20-21. század',
};

export const FEATURED_CATALOG_LINEAGE_IDS: readonly string[] = [
  'lineage-macabre-goliard-revival',
  'lineage-organ-cosmos',
  'lineage-notation-polyphony',
  'lineage-master-pupil',
];

export interface CatalogResumeSession {
  readonly work: MusicalWork;
  readonly recording: Recording;
  readonly positionSec: number;
  readonly durationSec: number;
  readonly progressPct: number;
  readonly updatedAtIso: string;
}

const RESUME_MIN_POSITION_SEC = 10;
const AUTO_LISTENED_THRESHOLD = 0.85;

function parseUpdatedAtMs(iso: string): number {
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Finds the freshest unfinished playback position (> 10s and < 85% complete)
 * across the active listener profile so the home catalog can offer a 1-click resume card.
 */
export function findLatestResumeSession(
  profile: ListenerProfile,
  works: readonly MusicalWork[],
): CatalogResumeSession | null {
  const workById = new Map(works.map((work) => [work.id, work]));
  const candidates: PlaybackPositionRecord[] = Object.values(
    profile.playbackPositions,
  );

  if (
    profile.lastSession &&
    !profile.playbackPositions[profile.lastSession.recordingId]
  ) {
    const fallbackWork = workById.get(profile.lastSession.workId);
    const fallbackRecording = fallbackWork?.recordings.find(
      (rec) => rec.id === profile.lastSession?.recordingId,
    );
    if (fallbackWork && fallbackRecording) {
      candidates.push({
        workId: fallbackWork.id,
        recordingId: fallbackRecording.id,
        positionSec: profile.lastSession.positionSec,
        durationSec: fallbackRecording.totalDurationSec,
        updatedAtIso: profile.lastSession.updatedAtIso,
      });
    }
  }

  let best: CatalogResumeSession | null = null;
  let bestTimeMs = -1;

  for (const record of candidates) {
    const work = workById.get(record.workId);
    if (!work) {
      continue;
    }
    const recording = work.recordings.find(
      (item) => item.id === record.recordingId,
    );
    if (!recording) {
      continue;
    }

    const durationSec =
      Number.isFinite(record.durationSec) && record.durationSec > 0
        ? record.durationSec
        : recording.totalDurationSec;
    if (
      !Number.isFinite(record.positionSec) ||
      record.positionSec <= RESUME_MIN_POSITION_SEC ||
      durationSec <= 0 ||
      hasReachedAutoListenedThreshold(
        record.positionSec,
        durationSec,
        AUTO_LISTENED_THRESHOLD,
      )
    ) {
      continue;
    }

    const updatedMs = parseUpdatedAtMs(record.updatedAtIso);
    const isNewer =
      best === null ||
      updatedMs > bestTimeMs ||
      (updatedMs === bestTimeMs && record.updatedAtIso > best.updatedAtIso);

    if (isNewer) {
      const clampedPosition = Math.min(
        Math.floor(record.positionSec),
        durationSec,
      );
      bestTimeMs = updatedMs;
      best = {
        work,
        recording,
        positionSec: clampedPosition,
        durationSec,
        progressPct: Math.min(
          99,
          Math.max(1, Math.round((clampedPosition / durationSec) * 100)),
        ),
        updatedAtIso: record.updatedAtIso,
      };
    }
  }

  return best;
}

export function getFeaturedCatalogLineages(): readonly LineageThread[] {
  const byId = new Map(LINEAGE_THREADS.map((thread) => [thread.id, thread]));
  return FEATURED_CATALOG_LINEAGE_IDS.map((id) => byId.get(id)).filter(
    (thread): thread is LineageThread => Boolean(thread),
  );
}

export function countWorksByEra(
  works: readonly MusicalWork[],
): Readonly<Record<EraId, number>> {
  const counts: Record<EraId, number> = {
    okor: 0,
    kozepkor: 0,
    reneszansz: 0,
    barokk: 0,
    klasszika: 0,
    romantika: 0,
    'huszadik-szazad': 0,
  };
  for (const work of works) {
    counts[work.era] += 1;
  }
  return counts;
}

/**
 * Produces a concise performer label for the compact under-video A/B quick-switcher pills.
 */
export function formatShortPerformerLabel(
  performerSummary: string,
  maxLength = 26,
): string {
  const primary = performerSummary
    .split(/\s+·\s+|\s+\(|\s+és\s+az?\s+|\s+&\s+/)[0]
    ?.trim();
  const base = primary && primary.length > 0 ? primary : performerSummary.trim();
  if (base.length <= maxLength) {
    return base;
  }
  return `${base.slice(0, maxLength - 1).trimEnd()}…`;
}
