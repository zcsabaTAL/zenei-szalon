import {
  ALL_LAB_EXPERIMENTS,
  type LabExperimentId,
} from '../data/soundLabContent';
import { getActiveProfile } from '../services/listenerStorage';
import type {
  ListenerState,
  PlaybackPositionRecord,
  SalonTheme,
} from '../types/listenerState';

export const DEFAULT_CLOUD_DISPLAY_NAME = 'Szalon-vendég' as const;
export const CLOUD_PROFILE_VERSION = 1 as const;

const MAX_DISPLAY_NAME_LENGTH = 60;
const MAX_PHOTO_URL_LENGTH = 512;
const MAX_ID_LENGTH = 80;
const MAX_LISTENED_WORKS = 100;
const MAX_LISTENED_RECORDINGS = 200;
const MAX_FAVORITE_WORKS = 100;
const MAX_FAVORITE_RECORDINGS = 200;
const MAX_PLAYBACK_POSITIONS = 100;
const MAX_LAB_EXPERIMENTS = 50;
const MAX_ISO_LENGTH = 40;

const ISO_TIMESTAMP_REGEX =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/;

const FORBIDDEN_RECORD_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
]);

const VALID_LAB_EXPERIMENT_SET = new Set<string>(ALL_LAB_EXPERIMENTS);

export interface CloudAuthUser {
  readonly uid: string;
  readonly displayName: string;
  readonly photoURL: string | null;
}

export interface CloudUserProfileDoc {
  readonly version: 1;
  readonly displayName: string;
  readonly photoURL: string | null;
  readonly theme: SalonTheme;
  readonly showLaymanLayer: boolean;
  readonly listenedWorkIds: readonly string[];
  readonly listenedRecordingIds: readonly string[];
  readonly favoriteWorkIds?: readonly string[];
  readonly favoriteRecordingIds?: readonly string[];
  readonly playbackPositions: Readonly<Record<string, PlaybackPositionRecord>>;
  readonly labCompletedExperiments: readonly LabExperimentId[];
  readonly updatedAt: string;
}

export interface MergedSalonCloudResult {
  readonly nextState: ListenerState;
  readonly nextLabCompleted: readonly LabExperimentId[];
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeNonNegativeInt(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return null;
  }
  const rounded = Math.max(0, Math.round(value));
  return rounded === 0 ? 0 : rounded;
}

function sanitizeIdKey(raw: string): string | null {
  const trimmed = raw.trim().slice(0, MAX_ID_LENGTH);
  if (!trimmed || FORBIDDEN_RECORD_KEYS.has(trimmed)) {
    return null;
  }
  return trimmed;
}

function sanitizeIdList(raw: unknown, maxItems: number): readonly string[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') {
      continue;
    }
    const clean = item.trim().slice(0, MAX_ID_LENGTH);
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      result.push(clean);
      if (result.length >= maxItems) {
        break;
      }
    }
  }
  return result;
}

function sanitizeLabExperiments(raw: unknown): readonly LabExperimentId[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const seen = new Set<LabExperimentId>();
  const result: LabExperimentId[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') {
      continue;
    }
    const clean = item.trim();
    if (
      VALID_LAB_EXPERIMENT_SET.has(clean) &&
      !seen.has(clean as LabExperimentId)
    ) {
      const typed = clean as LabExperimentId;
      seen.add(typed);
      result.push(typed);
      if (result.length >= MAX_LAB_EXPERIMENTS) {
        break;
      }
    }
  }
  return result;
}

function normalizeIsoTimestamp(raw: unknown, fallbackIso?: string): string {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (
      trimmed.length >= 1 &&
      trimmed.length <= MAX_ISO_LENGTH &&
      ISO_TIMESTAMP_REGEX.test(trimmed)
    ) {
      return trimmed;
    }
  } else if (
    typeof raw === 'object' &&
    raw !== null &&
    'toDate' in raw &&
    typeof (raw as { toDate?: unknown }).toDate === 'function'
  ) {
    try {
      const date = (raw as { toDate: () => Date }).toDate();
      if (date instanceof Date && !Number.isNaN(date.getTime())) {
        const iso = date.toISOString();
        if (iso.length <= MAX_ISO_LENGTH && ISO_TIMESTAMP_REGEX.test(iso)) {
          return iso;
        }
      }
    } catch {
      // Fall through to fallback timestamp.
    }
  }

  if (
    fallbackIso &&
    fallbackIso.length <= MAX_ISO_LENGTH &&
    ISO_TIMESTAMP_REGEX.test(fallbackIso)
  ) {
    return fallbackIso;
  }
  return new Date().toISOString();
}

function normalizePlaybackPositionRecord(
  raw: unknown,
  expectedRecordingId?: string,
): PlaybackPositionRecord | null {
  if (!isPlainRecord(raw)) {
    return null;
  }
  const workId =
    typeof raw.workId === 'string' ? raw.workId.trim().slice(0, MAX_ID_LENGTH) : '';
  const recordingId =
    typeof raw.recordingId === 'string'
      ? raw.recordingId.trim().slice(0, MAX_ID_LENGTH)
      : '';
  const rawPos = normalizeNonNegativeInt(raw.positionSec);
  const rawDur = normalizeNonNegativeInt(raw.durationSec);

  if (
    !workId ||
    !recordingId ||
    rawPos === null ||
    rawDur === null ||
    (expectedRecordingId && recordingId !== expectedRecordingId)
  ) {
    return null;
  }

  const clampedPos = rawDur > 0 ? Math.min(rawPos, rawDur) : rawPos;
  const positionSec = clampedPos === 0 ? 0 : clampedPos;
  const durationSec = rawDur === 0 ? 0 : rawDur;
  const updatedAtIso = normalizeIsoTimestamp(
    raw.updatedAtIso,
    new Date(0).toISOString(),
  );

  return {
    workId,
    recordingId,
    positionSec,
    durationSec,
    updatedAtIso,
  };
}

function sanitizePlaybackPositions(
  raw: unknown,
): Readonly<Record<string, PlaybackPositionRecord>> {
  if (!isPlainRecord(raw)) {
    return {};
  }

  const entries: Array<readonly [string, PlaybackPositionRecord]> = [];
  for (const [key, value] of Object.entries(raw)) {
    const cleanKey = sanitizeIdKey(key);
    if (!cleanKey) {
      continue;
    }
    const normalized = normalizePlaybackPositionRecord(value, cleanKey);
    if (normalized) {
      entries.push([cleanKey, normalized]);
    }
  }

  const bounded =
    entries.length > MAX_PLAYBACK_POSITIONS
      ? [...entries]
          .sort((a, b) => compareTimestampsDesc(a[1].updatedAtIso, b[1].updatedAtIso))
          .slice(0, MAX_PLAYBACK_POSITIONS)
      : entries;

  const clean = Object.create(null) as Record<string, PlaybackPositionRecord>;
  for (const [key, value] of bounded) {
    clean[key] = value;
  }
  return { ...clean };
}

function parseEpochMs(iso: string): number {
  const parsed = Date.parse(iso);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function compareTimestampsDesc(aIso: string, bIso: string): number {
  return parseEpochMs(bIso) - parseEpochMs(aIso);
}

function choosePreferredPlaybackPosition(
  localRec: PlaybackPositionRecord,
  cloudRec: PlaybackPositionRecord,
): PlaybackPositionRecord {
  const localMs = parseEpochMs(localRec.updatedAtIso);
  const cloudMs = parseEpochMs(cloudRec.updatedAtIso);

  if (cloudMs > localMs) {
    return cloudRec;
  }
  if (localMs > cloudMs) {
    return localRec;
  }
  return cloudRec.positionSec > localRec.positionSec ? cloudRec : localRec;
}

export function normalizeDisplayName(raw: unknown): string {
  if (typeof raw !== 'string') {
    return DEFAULT_CLOUD_DISPLAY_NAME;
  }
  const trimmed = raw.trim().slice(0, MAX_DISPLAY_NAME_LENGTH);
  return trimmed.length > 0 ? trimmed : DEFAULT_CLOUD_DISPLAY_NAME;
}

export function normalizePhotoUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') {
    return null;
  }
  const trimmed = raw.trim();
  if (
    trimmed.length === 0 ||
    trimmed.length > MAX_PHOTO_URL_LENGTH ||
    /[\r\n]/.test(trimmed) ||
    !trimmed.startsWith('https://') ||
    trimmed.startsWith('https:///')
  ) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.hostname.length === 0) {
      return null;
    }
  } catch {
    return null;
  }
  return trimmed;
}

export function parseCloudUserProfileDoc(
  raw: unknown,
): CloudUserProfileDoc | null {
  if (!isPlainRecord(raw)) {
    return null;
  }
  if (raw.version !== CLOUD_PROFILE_VERSION) {
    return null;
  }

  const theme: SalonTheme =
    raw.theme === 'dark-salon' || raw.theme === 'parchment'
      ? raw.theme
      : 'dark-salon';
  const showLaymanLayer =
    typeof raw.showLaymanLayer === 'boolean' ? raw.showLaymanLayer : false;

  return {
    version: CLOUD_PROFILE_VERSION,
    displayName: normalizeDisplayName(raw.displayName),
    photoURL: normalizePhotoUrl(raw.photoURL),
    theme,
    showLaymanLayer,
    listenedWorkIds: sanitizeIdList(raw.listenedWorkIds, MAX_LISTENED_WORKS),
    listenedRecordingIds: sanitizeIdList(
      raw.listenedRecordingIds,
      MAX_LISTENED_RECORDINGS,
    ),
    favoriteWorkIds: sanitizeIdList(raw.favoriteWorkIds, MAX_FAVORITE_WORKS),
    favoriteRecordingIds: sanitizeIdList(
      raw.favoriteRecordingIds,
      MAX_FAVORITE_RECORDINGS,
    ),
    playbackPositions: sanitizePlaybackPositions(raw.playbackPositions),
    labCompletedExperiments: sanitizeLabExperiments(raw.labCompletedExperiments),
    updatedAt: normalizeIsoTimestamp(raw.updatedAt),
  };
}

export function buildCloudUserProfileDoc(
  state: ListenerState,
  labCompleted: readonly LabExperimentId[],
  identity: Pick<CloudAuthUser, 'displayName' | 'photoURL'>,
  updatedAtIso?: string,
  targetProfileId?: string,
): CloudUserProfileDoc {
  const targetProfile =
    (targetProfileId
      ? state.profiles.find((profile) => profile.id === targetProfileId)
      : undefined) ?? getActiveProfile(state);
  const theme: SalonTheme =
    state.theme === 'dark-salon' || state.theme === 'parchment'
      ? state.theme
      : 'dark-salon';

  return {
    version: CLOUD_PROFILE_VERSION,
    displayName: normalizeDisplayName(identity.displayName),
    photoURL: normalizePhotoUrl(identity.photoURL),
    theme,
    showLaymanLayer: Boolean(state.showLaymanLayer),
    listenedWorkIds: sanitizeIdList(
      targetProfile.listenedWorkIds,
      MAX_LISTENED_WORKS,
    ),
    listenedRecordingIds: sanitizeIdList(
      targetProfile.listenedRecordingIds,
      MAX_LISTENED_RECORDINGS,
    ),
    favoriteWorkIds: sanitizeIdList(
      targetProfile.favoriteWorkIds,
      MAX_FAVORITE_WORKS,
    ),
    favoriteRecordingIds: sanitizeIdList(
      targetProfile.favoriteRecordingIds,
      MAX_FAVORITE_RECORDINGS,
    ),
    playbackPositions: sanitizePlaybackPositions(targetProfile.playbackPositions),
    labCompletedExperiments: sanitizeLabExperiments(labCompleted),
    updatedAt: normalizeIsoTimestamp(updatedAtIso),
  };
}

export function serializeCloudDocForDiff(doc: CloudUserProfileDoc): string {
  const { updatedAt: _ignored, ...comparable } = doc;
  return JSON.stringify(comparable);
}

export function mergeLocalAndCloudSalonData(
  localState: ListenerState,
  localLabCompleted: readonly LabExperimentId[],
  cloudDoc: CloudUserProfileDoc | null,
): MergedSalonCloudResult {
  const sanitizedLocalLab = sanitizeLabExperiments(localLabCompleted);
  if (!cloudDoc) {
    return {
      nextState: localState,
      nextLabCompleted: sanitizedLocalLab,
    };
  }

  const activeProfile = getActiveProfile(localState);

  const mergedWorkIds = sanitizeIdList(
    [...activeProfile.listenedWorkIds, ...cloudDoc.listenedWorkIds],
    MAX_LISTENED_WORKS,
  );
  const mergedRecordingIds = sanitizeIdList(
    [...activeProfile.listenedRecordingIds, ...cloudDoc.listenedRecordingIds],
    MAX_LISTENED_RECORDINGS,
  );
  const mergedFavoriteWorkIds = sanitizeIdList(
    [...activeProfile.favoriteWorkIds, ...(cloudDoc.favoriteWorkIds ?? [])],
    MAX_FAVORITE_WORKS,
  );
  const mergedFavoriteRecordingIds = sanitizeIdList(
    [
      ...(cloudDoc.favoriteRecordingIds ?? []),
      ...activeProfile.favoriteRecordingIds,
    ],
    MAX_FAVORITE_RECORDINGS,
  );
  const mergedLabCompleted = sanitizeLabExperiments([
    ...sanitizedLocalLab,
    ...cloudDoc.labCompletedExperiments,
  ]);

  const localPositions = sanitizePlaybackPositions(activeProfile.playbackPositions);
  const cloudPositions = sanitizePlaybackPositions(cloudDoc.playbackPositions);

  const combinedPositionEntries = new Map<string, PlaybackPositionRecord>();
  for (const [recId, rec] of Object.entries(localPositions)) {
    combinedPositionEntries.set(recId, rec);
  }
  for (const [recId, cloudRec] of Object.entries(cloudPositions)) {
    const existing = combinedPositionEntries.get(recId);
    combinedPositionEntries.set(
      recId,
      existing ? choosePreferredPlaybackPosition(existing, cloudRec) : cloudRec,
    );
  }

  const sortedEntries = Array.from(combinedPositionEntries.entries())
    .sort((a, b) => compareTimestampsDesc(a[1].updatedAtIso, b[1].updatedAtIso))
    .slice(0, MAX_PLAYBACK_POSITIONS);

  const mergedPositions = Object.create(null) as Record<
    string,
    PlaybackPositionRecord
  >;
  for (const [recId, rec] of sortedEntries) {
    mergedPositions[recId] = rec;
  }

  const nextProfiles = localState.profiles.map((profile) =>
    profile.id === activeProfile.id
      ? {
          ...profile,
          listenedWorkIds: mergedWorkIds,
          listenedRecordingIds: mergedRecordingIds,
          favoriteWorkIds: mergedFavoriteWorkIds,
          favoriteRecordingIds: mergedFavoriteRecordingIds,
          playbackPositions: { ...mergedPositions },
        }
      : profile,
  );

  return {
    nextState: {
      ...localState,
      theme: cloudDoc.theme,
      showLaymanLayer: cloudDoc.showLaymanLayer,
      profiles: nextProfiles,
    },
    nextLabCompleted: mergedLabCompleted,
  };
}
