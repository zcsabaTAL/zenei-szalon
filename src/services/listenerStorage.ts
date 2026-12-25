import {
  LISTENER_STORAGE_KEY,
  type BuiltInProfileId,
  type LastListeningSession,
  type ListenerProfile,
  type ListenerState,
  type ListeningBookmark,
  type PlaybackPositionRecord,
  type SalonTheme,
} from '../types/listenerState';
import type { SectionTiming } from '../types/musicology';
import { extractYoutubeVideoId } from '../utils/youtubeLinks';
import { isValidTimingSequence } from './structureSync';

export { LISTENER_STORAGE_KEY };

const MAX_CUSTOM_PROFILES = 16;
const MAX_BOOKMARKS_PER_PROFILE = 100;
const MAX_RECORD_ENTRIES = 100;
const MAX_NOTE_LENGTH = 4000;
const MAX_LABEL_LENGTH = 160;
const MAX_PROFILE_NAME_LENGTH = 60;

const FORBIDDEN_RECORD_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
]);

function sanitizeRecordKey(rawKey: string): string | null {
  const cleanKey = rawKey.trim().slice(0, 80);
  if (!cleanKey || FORBIDDEN_RECORD_KEYS.has(cleanKey)) {
    return null;
  }
  return cleanKey;
}

export const BUILT_IN_PROFILE_DEFINITIONS: readonly {
  readonly id: BuiltInProfileId;
  readonly name: string;
}[] = [
  { id: 'default', name: 'Saját eszköz (alapértelmezett)' },
  { id: 'kozos', name: 'Közös' },
  { id: 'edesapa', name: 'Édesapa' },
  { id: 'nagybatyam', name: 'Nagybátyám' },
  { id: 'csalad', name: 'Család' },
];

export function createEmptyProfile(
  id: string,
  name: string,
  isBuiltIn: boolean,
): ListenerProfile {
  return {
    id,
    name,
    isBuiltIn,
    favoriteWorkIds: [],
    favoriteRecordingIds: [],
    listenedWorkIds: [],
    listenedRecordingIds: [],
    playbackPositions: {},
    bookmarks: [],
    workNotes: {},
    lastSession: null,
  };
}

export function createBuiltInProfiles(): readonly ListenerProfile[] {
  return BUILT_IN_PROFILE_DEFINITIONS.map((def) =>
    createEmptyProfile(def.id, def.name, true),
  );
}

export function createDefaultListenerState(): ListenerState {
  return {
    schemaVersion: 1,
    theme: 'dark-salon',
    showLaymanLayer: false,
    showGuidanceTips: true,
    curatorMode: false,
    activeProfileId: 'default',
    profiles: createBuiltInProfiles(),
    customTimingOverrides: {},
    customVideoOverrides: {},
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeStringArray(value: unknown, maxItems = 100): readonly string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of value) {
    if (typeof item === 'string') {
      const trimmed = item.trim().slice(0, 120);
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        result.push(trimmed);
        if (result.length >= maxItems) {
          break;
        }
      }
    }
  }

  return result;
}

function sanitizeBookmark(raw: unknown): ListeningBookmark | null {
  if (!isPlainRecord(raw)) {
    return null;
  }

  const id = typeof raw.id === 'string' ? raw.id.trim().slice(0, 80) : '';
  const workId =
    typeof raw.workId === 'string' ? raw.workId.trim().slice(0, 80) : '';
  const recordingId =
    typeof raw.recordingId === 'string'
      ? raw.recordingId.trim().slice(0, 80)
      : '';
  const sectionId =
    typeof raw.sectionId === 'string' && raw.sectionId.trim().length > 0
      ? raw.sectionId.trim().slice(0, 80)
      : null;
  const positionSec =
    typeof raw.positionSec === 'number' &&
    Number.isFinite(raw.positionSec) &&
    raw.positionSec >= 0
      ? Math.floor(raw.positionSec)
      : null;
  const label =
    typeof raw.label === 'string'
      ? raw.label.trim().slice(0, MAX_LABEL_LENGTH)
      : '';
  const note =
    typeof raw.note === 'string'
      ? raw.note.trim().slice(0, MAX_NOTE_LENGTH)
      : '';
  const createdAtIso =
    typeof raw.createdAtIso === 'string' && raw.createdAtIso.trim().length > 0
      ? raw.createdAtIso.trim().slice(0, 40)
      : new Date(0).toISOString();

  if (!id || !workId || !recordingId || positionSec === null || !label) {
    return null;
  }

  return {
    id,
    workId,
    recordingId,
    sectionId,
    positionSec,
    label,
    note,
    createdAtIso,
  };
}

function sanitizeWorkNotes(
  raw: unknown,
): Readonly<Record<string, string>> {
  if (!isPlainRecord(raw)) {
    return {};
  }

  const clean = Object.create(null) as Record<string, string>;
  let count = 0;

  for (const [key, value] of Object.entries(raw)) {
    const cleanKey = sanitizeRecordKey(key);
    if (cleanKey && typeof value === 'string') {
      const cleanNote = value.slice(0, MAX_NOTE_LENGTH);
      if (cleanNote.trim().length > 0) {
        clean[cleanKey] = cleanNote;
        count += 1;
        if (count >= MAX_RECORD_ENTRIES) {
          break;
        }
      }
    }
  }
  return { ...clean };
}

function sanitizeLastSession(raw: unknown): LastListeningSession | null {
  if (!isPlainRecord(raw)) {
    return null;
  }

  const workId =
    typeof raw.workId === 'string' ? raw.workId.trim().slice(0, 80) : '';
  const recordingId =
    typeof raw.recordingId === 'string'
      ? raw.recordingId.trim().slice(0, 80)
      : '';
  const positionSec =
    typeof raw.positionSec === 'number' &&
    Number.isFinite(raw.positionSec) &&
    raw.positionSec >= 0
      ? Math.floor(raw.positionSec)
      : null;
  const updatedAtIso =
    typeof raw.updatedAtIso === 'string' && raw.updatedAtIso.trim().length > 0
      ? raw.updatedAtIso.trim().slice(0, 40)
      : new Date(0).toISOString();

  if (!workId || !recordingId || positionSec === null) {
    return null;
  }

  return {
    workId,
    recordingId,
    positionSec,
    updatedAtIso,
  };
}

function sanitizePlaybackPositionRecord(
  raw: unknown,
  expectedRecordingId?: string,
): PlaybackPositionRecord | null {
  if (!isPlainRecord(raw)) {
    return null;
  }

  const workId =
    typeof raw.workId === 'string' ? raw.workId.trim().slice(0, 80) : '';
  const recordingId =
    typeof raw.recordingId === 'string'
      ? raw.recordingId.trim().slice(0, 80)
      : '';
  const positionSec =
    typeof raw.positionSec === 'number' &&
    Number.isFinite(raw.positionSec) &&
    raw.positionSec >= 0
      ? Math.floor(raw.positionSec)
      : null;
  const durationSec =
    typeof raw.durationSec === 'number' &&
    Number.isFinite(raw.durationSec) &&
    raw.durationSec >= 0
      ? Math.floor(raw.durationSec)
      : null;
  const updatedAtIso =
    typeof raw.updatedAtIso === 'string' && raw.updatedAtIso.trim().length > 0
      ? raw.updatedAtIso.trim().slice(0, 40)
      : new Date(0).toISOString();

  if (
    !workId ||
    !recordingId ||
    positionSec === null ||
    durationSec === null ||
    (expectedRecordingId && recordingId !== expectedRecordingId)
  ) {
    return null;
  }

  return {
    workId,
    recordingId,
    positionSec: durationSec > 0 ? Math.min(positionSec, durationSec) : positionSec,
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

  const clean = Object.create(null) as Record<string, PlaybackPositionRecord>;
  let count = 0;

  for (const [key, value] of Object.entries(raw)) {
    const cleanKey = sanitizeRecordKey(key);
    if (!cleanKey) {
      continue;
    }
    const sanitized = sanitizePlaybackPositionRecord(value, cleanKey);
    if (sanitized) {
      clean[cleanKey] = sanitized;
      count += 1;
      if (count >= MAX_RECORD_ENTRIES) {
        break;
      }
    }
  }

  return { ...clean };
}

function sanitizeProfilePayload(
  raw: Record<string, unknown>,
  canonicalId: string,
  canonicalName: string,
  isBuiltIn: boolean,
): ListenerProfile {
  const bookmarks: ListeningBookmark[] = [];
  if (Array.isArray(raw.bookmarks)) {
    for (const item of raw.bookmarks) {
      const sanitized = sanitizeBookmark(item);
      if (sanitized) {
        bookmarks.push(sanitized);
        if (bookmarks.length >= MAX_BOOKMARKS_PER_PROFILE) {
          break;
        }
      }
    }
  }

  return {
    id: canonicalId,
    name: canonicalName,
    isBuiltIn,
    favoriteWorkIds: sanitizeStringArray(raw.favoriteWorkIds),
    favoriteRecordingIds: sanitizeStringArray(raw.favoriteRecordingIds),
    listenedWorkIds: sanitizeStringArray(raw.listenedWorkIds),
    listenedRecordingIds: sanitizeStringArray(raw.listenedRecordingIds),
    playbackPositions: sanitizePlaybackPositions(raw.playbackPositions),
    bookmarks,
    workNotes: sanitizeWorkNotes(raw.workNotes),
    lastSession: sanitizeLastSession(raw.lastSession),
  };
}

function sanitizeProfiles(rawProfiles: unknown): readonly ListenerProfile[] {
  const rawById = new Map<string, Record<string, unknown>>();
  const customProfiles: ListenerProfile[] = [];
  const builtInIds = new Set<string>(
    BUILT_IN_PROFILE_DEFINITIONS.map((def) => def.id),
  );

  if (Array.isArray(rawProfiles)) {
    for (const candidate of rawProfiles) {
      if (!isPlainRecord(candidate) || typeof candidate.id !== 'string') {
        continue;
      }
      const trimmedId = candidate.id.trim().slice(0, 60);
      if (!trimmedId || rawById.has(trimmedId)) {
        continue;
      }
      rawById.set(trimmedId, candidate);

      if (
        !builtInIds.has(trimmedId) &&
        typeof candidate.name === 'string' &&
        candidate.name.trim().length > 0 &&
        customProfiles.length < MAX_CUSTOM_PROFILES
      ) {
        customProfiles.push(
          sanitizeProfilePayload(
            candidate,
            trimmedId,
            candidate.name.trim().slice(0, MAX_PROFILE_NAME_LENGTH),
            false,
          ),
        );
      }
    }
  }

  const builtIns = BUILT_IN_PROFILE_DEFINITIONS.map((def) => {
    const persisted = rawById.get(def.id);
    return persisted
      ? sanitizeProfilePayload(persisted, def.id, def.name, true)
      : createEmptyProfile(def.id, def.name, true);
  });

  return [...builtIns, ...customProfiles];
}

function sanitizeCustomTimingOverrides(
  raw: unknown,
): Readonly<Record<string, readonly SectionTiming[]>> {
  if (!isPlainRecord(raw)) {
    return {};
  }

  const sanitized = Object.create(null) as Record<
    string,
    readonly SectionTiming[]
  >;
  let count = 0;

  for (const [recordingId, candidateTimings] of Object.entries(raw)) {
    const cleanKey = sanitizeRecordKey(recordingId);
    if (!cleanKey || !Array.isArray(candidateTimings)) {
      continue;
    }

    const typedTimings: SectionTiming[] = [];
    let allEntriesShaped = true;
    for (const entry of candidateTimings) {
      if (
        !isPlainRecord(entry) ||
        typeof entry.sectionId !== 'string' ||
        typeof entry.startSec !== 'number' ||
        typeof entry.endSec !== 'number'
      ) {
        allEntriesShaped = false;
        break;
      }
      typedTimings.push({
        sectionId: entry.sectionId.trim(),
        startSec: entry.startSec,
        endSec: entry.endSec,
      });
    }

    if (allEntriesShaped && isValidTimingSequence(typedTimings)) {
      sanitized[cleanKey] = typedTimings;
      count += 1;
      if (count >= MAX_RECORD_ENTRIES) {
        break;
      }
    }
  }

  return { ...sanitized };
}

function sanitizeCustomVideoOverrides(
  raw: unknown,
): Readonly<Record<string, string>> {
  if (!isPlainRecord(raw)) {
    return {};
  }

  const sanitized = Object.create(null) as Record<string, string>;
  let count = 0;

  for (const [recordingId, candidateVideo] of Object.entries(raw)) {
    const cleanKey = sanitizeRecordKey(recordingId);
    if (!cleanKey || typeof candidateVideo !== 'string') {
      continue;
    }

    const extracted = extractYoutubeVideoId(candidateVideo);
    if (extracted) {
      sanitized[cleanKey] = extracted;
      count += 1;
      if (count >= MAX_RECORD_ENTRIES) {
        break;
      }
    }
  }

  return { ...sanitized };
}

export function validateAndSanitizeListenerState(raw: unknown): ListenerState {
  if (!isPlainRecord(raw) || raw.schemaVersion !== 1) {
    return createDefaultListenerState();
  }

  const theme: SalonTheme =
    raw.theme === 'dark-salon' || raw.theme === 'parchment'
      ? raw.theme
      : 'dark-salon';
  const showLaymanLayer =
    typeof raw.showLaymanLayer === 'boolean' ? raw.showLaymanLayer : false;
  const showGuidanceTips =
    typeof raw.showGuidanceTips === 'boolean' ? raw.showGuidanceTips : true;
  const curatorMode =
    typeof raw.curatorMode === 'boolean' ? raw.curatorMode : false;
  const profiles = sanitizeProfiles(raw.profiles);
  const requestedProfileId =
    typeof raw.activeProfileId === 'string' ? raw.activeProfileId.trim() : '';
  const activeProfileId = profiles.some((p) => p.id === requestedProfileId)
    ? requestedProfileId
    : 'default';

  return {
    schemaVersion: 1,
    theme,
    showLaymanLayer,
    showGuidanceTips,
    curatorMode,
    activeProfileId,
    profiles,
    customTimingOverrides: sanitizeCustomTimingOverrides(
      raw.customTimingOverrides,
    ),
    customVideoOverrides: sanitizeCustomVideoOverrides(raw.customVideoOverrides),
  };
}

function resolveDefaultStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadListenerState(storage?: Storage | null): ListenerState {
  const targetStorage =
    storage === undefined ? resolveDefaultStorage() : storage;
  if (!targetStorage) {
    return createDefaultListenerState();
  }

  try {
    const serialized = targetStorage.getItem(LISTENER_STORAGE_KEY);
    if (!serialized) {
      return createDefaultListenerState();
    }
    const parsed: unknown = JSON.parse(serialized);
    return validateAndSanitizeListenerState(parsed);
  } catch {
    return createDefaultListenerState();
  }
}

export function saveListenerState(
  state: ListenerState,
  storage?: Storage | null,
): boolean {
  const targetStorage =
    storage === undefined ? resolveDefaultStorage() : storage;
  if (!targetStorage) {
    return false;
  }

  try {
    const sanitized = validateAndSanitizeListenerState(state);
    targetStorage.setItem(LISTENER_STORAGE_KEY, JSON.stringify(sanitized));
    return true;
  } catch {
    return false;
  }
}

export function clearListenerState(storage?: Storage | null): void {
  const targetStorage =
    storage === undefined ? resolveDefaultStorage() : storage;
  if (!targetStorage) {
    return;
  }

  try {
    targetStorage.removeItem(LISTENER_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors in restricted environments.
  }
}

export function exportListenerStateJson(state: ListenerState): string {
  return JSON.stringify(validateAndSanitizeListenerState(state), null, 2);
}

export function importListenerStateJson(
  jsonText: string,
):
  | { readonly ok: true; readonly state: ListenerState }
  | { readonly ok: false; readonly error: string } {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    if (!isPlainRecord(parsed) || parsed.schemaVersion !== 1) {
      return {
        ok: false,
        error: 'Érvénytelen sémaverzió: csak az 1-es verziójú Zenei Szalon mentés importálható.',
      };
    }
    return {
      ok: true,
      state: validateAndSanitizeListenerState(parsed),
    };
  } catch {
    return {
      ok: false,
      error: 'A megadott JSON fájl nem értelmezhető.',
    };
  }
}

export function getActiveProfile(state: ListenerState): ListenerProfile {
  return (
    state.profiles.find((profile) => profile.id === state.activeProfileId) ??
    state.profiles[0] ??
    createEmptyProfile('default', 'Saját eszköz (alapértelmezett)', true)
  );
}

function updateActiveProfile(
  state: ListenerState,
  updater: (profile: ListenerProfile) => ListenerProfile,
): ListenerState {
  const currentActive = getActiveProfile(state);
  return {
    ...state,
    profiles: state.profiles.map((profile) =>
      profile.id === currentActive.id ? updater(profile) : profile,
    ),
  };
}

export function setActiveProfile(
  state: ListenerState,
  profileId: string,
): ListenerState {
  if (!state.profiles.some((profile) => profile.id === profileId)) {
    return state;
  }
  return {
    ...state,
    activeProfileId: profileId,
  };
}

export function addCustomProfile(
  state: ListenerState,
  rawName: string,
): ListenerState {
  const cleanName = rawName.trim().slice(0, MAX_PROFILE_NAME_LENGTH);
  if (!cleanName) {
    return state;
  }

  const customCount = state.profiles.filter((p) => !p.isBuiltIn).length;
  if (customCount >= MAX_CUSTOM_PROFILES) {
    return state;
  }

  const slugBase =
    cleanName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || 'profil';

  const existingIds = new Set(state.profiles.map((p) => p.id));
  let candidateId = `custom-${slugBase}`;
  let suffix = 2;
  while (existingIds.has(candidateId)) {
    candidateId = `custom-${slugBase}-${suffix}`;
    suffix += 1;
  }

  const newProfile = createEmptyProfile(candidateId, cleanName, false);

  return {
    ...state,
    activeProfileId: newProfile.id,
    profiles: [...state.profiles, newProfile],
  };
}

export function setTheme(
  state: ListenerState,
  theme: SalonTheme,
): ListenerState {
  return { ...state, theme };
}

export function setShowLaymanLayer(
  state: ListenerState,
  showLaymanLayer: boolean,
): ListenerState {
  return { ...state, showLaymanLayer };
}

export function setShowGuidanceTips(
  state: ListenerState,
  showGuidanceTips: boolean,
): ListenerState {
  return { ...state, showGuidanceTips };
}

export function setCuratorMode(
  state: ListenerState,
  curatorMode: boolean,
): ListenerState {
  return { ...state, curatorMode };
}

export function toggleFavoriteWork(
  state: ListenerState,
  workId: string,
): ListenerState {
  const trimmed = workId.trim();
  if (!trimmed) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const exists = profile.favoriteWorkIds.includes(trimmed);
    const favoriteWorkIds = exists
      ? profile.favoriteWorkIds.filter((id) => id !== trimmed)
      : [...profile.favoriteWorkIds, trimmed];
    return { ...profile, favoriteWorkIds };
  });
}

export function toggleFavoriteRecording(
  state: ListenerState,
  recordingId: string,
): ListenerState {
  const trimmed = recordingId.trim();
  if (!trimmed) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const exists = profile.favoriteRecordingIds.includes(trimmed);
    const favoriteRecordingIds = exists
      ? profile.favoriteRecordingIds.filter((id) => id !== trimmed)
      : [...profile.favoriteRecordingIds, trimmed];
    return { ...profile, favoriteRecordingIds };
  });
}

/**
 * Sets or unsets a single exclusive favorite (default) recording for a given work.
 * Selecting another recording of the same work replaces the previous favorite for that work;
 * selecting the already-favorite recording clears it back to the curator's default.
 */
export function toggleExclusiveFavoriteRecording(
  state: ListenerState,
  recordingId: string,
  workRecordingIds: readonly string[],
): ListenerState {
  const trimmed = recordingId.trim();
  if (!trimmed || !workRecordingIds.includes(trimmed)) {
    return state;
  }

  const workRecSet = new Set(workRecordingIds);
  return updateActiveProfile(state, (profile) => {
    const alreadyFavorite = profile.favoriteRecordingIds.includes(trimmed);
    const withoutThisWork = profile.favoriteRecordingIds.filter(
      (id) => !workRecSet.has(id),
    );
    const favoriteRecordingIds = alreadyFavorite
      ? withoutThisWork
      : [...withoutThisWork, trimmed];
    return { ...profile, favoriteRecordingIds };
  });
}

export function toggleListenedWork(
  state: ListenerState,
  workId: string,
): ListenerState {
  const trimmed = workId.trim();
  if (!trimmed) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const exists = profile.listenedWorkIds.includes(trimmed);
    const listenedWorkIds = exists
      ? profile.listenedWorkIds.filter((id) => id !== trimmed)
      : [...profile.listenedWorkIds, trimmed];
    return { ...profile, listenedWorkIds };
  });
}

export function markWorkListened(
  state: ListenerState,
  workId: string,
): ListenerState {
  const trimmed = workId.trim();
  if (!trimmed) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    if (profile.listenedWorkIds.includes(trimmed)) {
      return profile;
    }
    return {
      ...profile,
      listenedWorkIds: [...profile.listenedWorkIds, trimmed],
    };
  });
}

export function toggleListenedRecording(
  state: ListenerState,
  recordingId: string,
  workId?: string,
): ListenerState {
  const cleanRecordingId = recordingId.trim();
  const cleanWorkId = typeof workId === 'string' ? workId.trim() : '';
  if (!cleanRecordingId) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const exists = profile.listenedRecordingIds.includes(cleanRecordingId);
    const listenedRecordingIds = exists
      ? profile.listenedRecordingIds.filter((id) => id !== cleanRecordingId)
      : [...profile.listenedRecordingIds, cleanRecordingId];

    const listenedWorkIds =
      !exists && cleanWorkId && !profile.listenedWorkIds.includes(cleanWorkId)
        ? [...profile.listenedWorkIds, cleanWorkId]
        : profile.listenedWorkIds;

    return {
      ...profile,
      listenedRecordingIds,
      listenedWorkIds,
    };
  });
}

export function markRecordingListened(
  state: ListenerState,
  recordingId: string,
  workId?: string,
): ListenerState {
  const cleanRecordingId = recordingId.trim();
  const cleanWorkId = typeof workId === 'string' ? workId.trim() : '';
  if (!cleanRecordingId) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const listenedRecordingIds = profile.listenedRecordingIds.includes(
      cleanRecordingId,
    )
      ? profile.listenedRecordingIds
      : [...profile.listenedRecordingIds, cleanRecordingId];

    const listenedWorkIds =
      cleanWorkId && !profile.listenedWorkIds.includes(cleanWorkId)
        ? [...profile.listenedWorkIds, cleanWorkId]
        : profile.listenedWorkIds;

    return {
      ...profile,
      listenedRecordingIds,
      listenedWorkIds,
    };
  });
}

export function savePlaybackPosition(
  state: ListenerState,
  record: PlaybackPositionRecord,
): ListenerState {
  const cleanRecordingId = sanitizeRecordKey(record.recordingId);
  if (!cleanRecordingId) {
    return state;
  }
  const sanitized = sanitizePlaybackPositionRecord(record, cleanRecordingId);
  if (!sanitized) {
    return state;
  }

  return updateActiveProfile(state, (profile) => ({
    ...profile,
    playbackPositions: {
      ...profile.playbackPositions,
      [sanitized.recordingId]: sanitized,
    },
    lastSession: {
      workId: sanitized.workId,
      recordingId: sanitized.recordingId,
      positionSec: sanitized.positionSec,
      updatedAtIso: sanitized.updatedAtIso,
    },
  }));
}

export function getPlaybackPosition(
  state: ListenerState,
  recordingId: string,
): PlaybackPositionRecord | null {
  const cleanRecordingId = recordingId.trim();
  if (!cleanRecordingId) {
    return null;
  }
  const activeProfile = getActiveProfile(state);
  return activeProfile.playbackPositions[cleanRecordingId] ?? null;
}

export function upsertWorkNote(
  state: ListenerState,
  workId: string,
  note: string,
): ListenerState {
  const cleanWorkId = sanitizeRecordKey(workId);
  if (!cleanWorkId) {
    return state;
  }

  return updateActiveProfile(state, (profile) => {
    const nextNotes = { ...profile.workNotes };
    const cleanNote = note.slice(0, MAX_NOTE_LENGTH);
    if (cleanNote.trim().length === 0) {
      delete nextNotes[cleanWorkId];
    } else {
      nextNotes[cleanWorkId] = cleanNote;
    }
    return { ...profile, workNotes: nextNotes };
  });
}

export interface NewBookmarkInput {
  readonly id?: string;
  readonly workId: string;
  readonly recordingId: string;
  readonly sectionId: string | null;
  readonly positionSec: number;
  readonly label: string;
  readonly note?: string;
  readonly createdAtIso?: string;
}

export function addBookmark(
  state: ListenerState,
  input: NewBookmarkInput,
): ListenerState {
  const sanitized = sanitizeBookmark({
    id: input.id ?? `bm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    workId: input.workId,
    recordingId: input.recordingId,
    sectionId: input.sectionId,
    positionSec: input.positionSec,
    label: input.label,
    note: input.note ?? '',
    createdAtIso: input.createdAtIso ?? new Date().toISOString(),
  });

  if (!sanitized) {
    return state;
  }

  return updateActiveProfile(state, (profile) => ({
    ...profile,
    bookmarks: [sanitized, ...profile.bookmarks].slice(
      0,
      MAX_BOOKMARKS_PER_PROFILE,
    ),
  }));
}

export function removeBookmark(
  state: ListenerState,
  bookmarkId: string,
): ListenerState {
  return updateActiveProfile(state, (profile) => ({
    ...profile,
    bookmarks: profile.bookmarks.filter((item) => item.id !== bookmarkId),
  }));
}

export function updateLastSession(
  state: ListenerState,
  session: LastListeningSession,
): ListenerState {
  const sanitized = sanitizeLastSession(session);
  if (!sanitized) {
    return state;
  }
  return updateActiveProfile(state, (profile) => ({
    ...profile,
    lastSession: sanitized,
  }));
}

export function setCustomTimingOverride(
  state: ListenerState,
  recordingId: string,
  timings: readonly SectionTiming[],
): ListenerState {
  const cleanKey = sanitizeRecordKey(recordingId);
  if (!cleanKey || !isValidTimingSequence(timings)) {
    return state;
  }

  return {
    ...state,
    customTimingOverrides: {
      ...state.customTimingOverrides,
      [cleanKey]: timings,
    },
  };
}

export function clearCustomTimingOverride(
  state: ListenerState,
  recordingId: string,
): ListenerState {
  const nextOverrides = { ...state.customTimingOverrides };
  delete nextOverrides[recordingId];
  return {
    ...state,
    customTimingOverrides: nextOverrides,
  };
}

export function setCustomVideoOverride(
  state: ListenerState,
  recordingId: string,
  videoInput: string,
): ListenerState {
  const cleanKey = sanitizeRecordKey(recordingId);
  const extracted = extractYoutubeVideoId(videoInput);
  if (!cleanKey || !extracted) {
    return state;
  }

  return {
    ...state,
    customVideoOverrides: {
      ...state.customVideoOverrides,
      [cleanKey]: extracted,
    },
  };
}

export function clearCustomVideoOverride(
  state: ListenerState,
  recordingId: string,
): ListenerState {
  const nextOverrides = { ...state.customVideoOverrides };
  delete nextOverrides[recordingId];
  return {
    ...state,
    customVideoOverrides: nextOverrides,
  };
}
