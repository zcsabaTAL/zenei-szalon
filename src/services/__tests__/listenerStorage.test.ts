import { beforeEach, describe, expect, it } from 'vitest';
import {
  BUILT_IN_PROFILE_DEFINITIONS,
  LISTENER_STORAGE_KEY,
  addBookmark,
  addCustomProfile,
  clearCustomTimingOverride,
  clearCustomVideoOverride,
  clearListenerState,
  createDefaultListenerState,
  exportListenerStateJson,
  getActiveProfile,
  getPlaybackPosition,
  importListenerStateJson,
  loadListenerState,
  markRecordingListened,
  markWorkListened,
  removeBookmark,
  saveListenerState,
  savePlaybackPosition,
  setActiveProfile,
  setCuratorMode,
  setCustomTimingOverride,
  setCustomVideoOverride,
  setShowLaymanLayer,
  setTheme,
  toggleFavoriteRecording,
  toggleFavoriteWork,
  toggleListenedRecording,
  toggleListenedWork,
  updateLastSession,
  upsertWorkNote,
  validateAndSanitizeListenerState,
} from '../listenerStorage';

describe('listenerStorage P1 schema-validated persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('initializes default state with exact key and all 5 family/device built-in profiles', () => {
    expect(LISTENER_STORAGE_KEY).toBe('zenei-szalon:v1:state');

    const state = createDefaultListenerState();
    expect(state.schemaVersion).toBe(1);
    expect(state.theme).toBe('parchment');
    expect(state.showLaymanLayer).toBe(false);
    expect(state.curatorMode).toBe(false);
    expect(state.activeProfileId).toBe('default');

    expect(state.profiles.map((p) => ({ id: p.id, name: p.name }))).toEqual(
      BUILT_IN_PROFILE_DEFINITIONS,
    );
    expect(state.profiles.map((p) => p.name)).toEqual([
      'Saját eszköz (alapértelmezett)',
      'Közös',
      'Édesapa',
      'Nagybátyám',
      'Család',
    ]);

    for (const profile of state.profiles) {
      expect(profile.listenedWorkIds).toEqual([]);
      expect(profile.listenedRecordingIds).toEqual([]);
      expect(profile.playbackPositions).toEqual({});
    }
  });

  it('persists and reloads multi-profile listener data in isolation on a shared tablet', () => {
    let state = createDefaultListenerState();
    state = setTheme(state, 'dark-salon');
    state = setShowLaymanLayer(state, true);
    state = setCuratorMode(state, true);

    // Édesapa profile actions
    state = setActiveProfile(state, 'edesapa');
    state = toggleFavoriteWork(state, 'bach-bwv582');
    state = toggleFavoriteRecording(state, 'bach-bwv582-smits');
    state = markRecordingListened(state, 'bach-bwv582-smits', 'bach-bwv582');
    state = savePlaybackPosition(state, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: 512,
      durationSec: 761,
      updatedAtIso: '2026-12-22T16:00:00.000Z',
    });
    state = upsertWorkNote(
      state,
      'bach-bwv582',
      'A nápolyi szext megállás Smitsnél különösen beszédes.',
    );
    state = addBookmark(state, {
      id: 'bm-1',
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      sectionId: 'bwv582-fuga',
      positionSec: 446,
      label: 'Thema fugatum belépés',
    });

    // Nagybátyám profile stays independent
    state = setActiveProfile(state, 'nagybatyam');
    state = toggleFavoriteWork(state, 'bartok-sz106');
    state = markWorkListened(state, 'beethoven-sym7');

    expect(saveListenerState(state)).toBe(true);

    const reloaded = loadListenerState();
    expect(reloaded.theme).toBe('dark-salon');
    expect(reloaded.showLaymanLayer).toBe(true);
    expect(reloaded.curatorMode).toBe(true);
    expect(reloaded.activeProfileId).toBe('nagybatyam');

    const nagybatyam = getActiveProfile(reloaded);
    expect(nagybatyam.favoriteWorkIds).toEqual(['bartok-sz106']);
    expect(nagybatyam.listenedWorkIds).toEqual(['beethoven-sym7']);
    expect(nagybatyam.bookmarks).toHaveLength(0);
    expect(getPlaybackPosition(reloaded, 'bach-bwv582-smits')).toBeNull();

    const edesapaState = setActiveProfile(reloaded, 'edesapa');
    const edesapa = getActiveProfile(edesapaState);
    expect(edesapa.favoriteWorkIds).toEqual(['bach-bwv582']);
    expect(edesapa.favoriteRecordingIds).toEqual(['bach-bwv582-smits']);
    expect(edesapa.listenedWorkIds).toEqual(['bach-bwv582']);
    expect(edesapa.listenedRecordingIds).toEqual(['bach-bwv582-smits']);
    expect(getPlaybackPosition(edesapaState, 'bach-bwv582-smits')).toEqual({
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: 512,
      durationSec: 761,
      updatedAtIso: '2026-12-22T16:00:00.000Z',
    });
    expect(edesapa.workNotes['bach-bwv582']).toContain('nápolyi szext');
    expect(edesapa.bookmarks).toHaveLength(1);
    expect(edesapa.lastSession?.positionSec).toBe(512);

    // Cleanup bookmark, note, and updateLastSession explicitly
    let cleaned = removeBookmark(edesapaState, 'bm-1');
    cleaned = upsertWorkNote(cleaned, 'bach-bwv582', '   ');
    cleaned = updateLastSession(cleaned, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-goode',
      positionSec: 120,
      updatedAtIso: '2026-12-22T17:00:00.000Z',
    });
    expect(getActiveProfile(cleaned).bookmarks).toHaveLength(0);
    expect(getActiveProfile(cleaned).workNotes['bach-bwv582']).toBeUndefined();
    expect(getActiveProfile(cleaned).lastSession?.recordingId).toBe(
      'bach-bwv582-goode',
    );
  });

  it('supports custom profile creation, listened toggles, and playback position clamping', () => {
    let state = createDefaultListenerState();

    // Blank custom profile name is ignored
    expect(addCustomProfile(state, '   ')).toBe(state);

    // Custom profile creation activates new profile with unique slug
    state = addCustomProfile(state, '  Vendég barátunk  ');
    expect(state.activeProfileId).toBe('custom-vendeg-baratunk');
    expect(getActiveProfile(state).name).toBe('Vendég barátunk');
    expect(getActiveProfile(state).isBuiltIn).toBe(false);

    // Duplicate name gets deduplicated ID
    state = addCustomProfile(state, 'Vendég barátunk');
    expect(state.activeProfileId).toBe('custom-vendeg-baratunk-2');

    // Toggle listened work & recording
    state = toggleListenedWork(state, 'bartok-sz106');
    expect(getActiveProfile(state).listenedWorkIds).toEqual(['bartok-sz106']);
    state = toggleListenedWork(state, 'bartok-sz106');
    expect(getActiveProfile(state).listenedWorkIds).toEqual([]);

    state = toggleListenedRecording(
      state,
      'bartok-sz106-reiner',
      'bartok-sz106',
    );
    expect(getActiveProfile(state).listenedRecordingIds).toEqual([
      'bartok-sz106-reiner',
    ]);
    expect(getActiveProfile(state).listenedWorkIds).toEqual(['bartok-sz106']);
    state = toggleListenedRecording(state, 'bartok-sz106-reiner');
    expect(getActiveProfile(state).listenedRecordingIds).toEqual([]);

    // Clamps positionSec to durationSec when position exceeds total duration
    state = savePlaybackPosition(state, {
      workId: 'bartok-sz106',
      recordingId: 'bartok-sz106-reiner',
      positionSec: 1999,
      durationSec: 1680,
      updatedAtIso: '2026-12-22T18:00:00.000Z',
    });
    expect(getPlaybackPosition(state, 'bartok-sz106-reiner')?.positionSec).toBe(
      1680,
    );
  });

  it('sanitizes corrupt JSON, unknown schemaVersion, and invalid overrides safely', () => {
    window.localStorage.setItem(LISTENER_STORAGE_KEY, '{broken-json');
    expect(loadListenerState()).toEqual(createDefaultListenerState());

    window.localStorage.setItem(
      LISTENER_STORAGE_KEY,
      JSON.stringify({ schemaVersion: 99, theme: 'neon' }),
    );
    expect(loadListenerState()).toEqual(createDefaultListenerState());

    const dirty = validateAndSanitizeListenerState({
      schemaVersion: 1,
      theme: 'invalid-theme',
      activeProfileId: 'non-existent-profile',
      profiles: [
        {
          id: 'edesapa',
          favoriteWorkIds: ['beethoven-sym7', 123, ''],
          listenedWorkIds: ['bach-bwv582', null],
          playbackPositions: {
            'bach-bwv582-smits': {
              workId: 'bach-bwv582',
              recordingId: 'bach-bwv582-smits',
              positionSec: 300,
              durationSec: 761,
              updatedAtIso: '2026-12-22T18:00:00.000Z',
            },
            mismatchedKey: {
              workId: 'bach-bwv582',
              recordingId: 'other-id',
              positionSec: 10,
              durationSec: 100,
              updatedAtIso: '2026-12-22T18:00:00.000Z',
            },
          },
        },
      ],
      customTimingOverrides: {
        good: [{ sectionId: 's1', startSec: 0, endSec: 100 }],
        badInverted: [{ sectionId: 's1', startSec: 200, endSec: 50 }],
      },
      customVideoOverrides: {
        goodUrl: 'https://www.youtube.com/watch?v=QYVHvaFI6LM',
        maliciousUrl: 'javascript:alert(1)',
      },
    });

    expect(dirty.theme).toBe('parchment');
    expect(dirty.activeProfileId).toBe('default');
    expect(dirty.profiles).toHaveLength(5);
    const edesapa = dirty.profiles.find((p) => p.id === 'edesapa')!;
    expect(edesapa.favoriteWorkIds).toEqual(['beethoven-sym7']);
    expect(edesapa.listenedWorkIds).toEqual(['bach-bwv582']);
    expect(Object.keys(edesapa.playbackPositions)).toEqual([
      'bach-bwv582-smits',
    ]);
    expect(Object.keys(dirty.customTimingOverrides)).toEqual(['good']);
    expect(dirty.customVideoOverrides).toEqual({ goodUrl: 'QYVHvaFI6LM' });
  });

  it('supports curator override helpers, JSON export/import, and restricted storage fallback', () => {
    let state = createDefaultListenerState();
    state = setCustomVideoOverride(
      state,
      'bartok-sz106-reiner',
      'https://youtu.be/2EsNGS9vYe8',
    );
    state = setCustomTimingOverride(state, 'bartok-sz106-reiner', [
      { sectionId: 'sz106-mvt1', startSec: 0, endSec: 628 },
    ]);
    expect(state.customVideoOverrides['bartok-sz106-reiner']).toBe(
      '2EsNGS9vYe8',
    );
    expect(state.customTimingOverrides['bartok-sz106-reiner']).toHaveLength(1);

    const exported = exportListenerStateJson(state);
    const imported = importListenerStateJson(exported);
    expect(imported.ok).toBe(true);

    expect(importListenerStateJson('{"schemaVersion":2}').ok).toBe(false);
    expect(importListenerStateJson('not-json').ok).toBe(false);

    state = clearCustomVideoOverride(state, 'bartok-sz106-reiner');
    state = clearCustomTimingOverride(state, 'bartok-sz106-reiner');
    expect(state.customVideoOverrides['bartok-sz106-reiner']).toBeUndefined();
    expect(state.customTimingOverrides['bartok-sz106-reiner']).toBeUndefined();

    // Throwing storage does not crash load/save/clear
    const brokenStorage = {
      get length() {
        return 0;
      },
      clear() {},
      key() {
        return null;
      },
      getItem() {
        throw new Error('SecurityError');
      },
      setItem() {
        throw new Error('QuotaExceededError');
      },
      removeItem() {
        throw new Error('SecurityError');
      },
    } satisfies Storage;

    expect(loadListenerState(brokenStorage)).toEqual(
      createDefaultListenerState(),
    );
    expect(saveListenerState(state, brokenStorage)).toBe(false);
    expect(() => clearListenerState(brokenStorage)).not.toThrow();
  });

  it('W-04 / S2-02 regresszió: nyers JSON.parse útvonalon is kiszűri a __proto__, constructor és prototype kulcsokat és 100 bejegyzésben korlátozza a Record mezőket', () => {
    const rawJson =
      '{"schemaVersion":1,"theme":"parchment","activeProfileId":"default","profiles":[{"id":"default","workNotes":{"__proto__":"polluted","constructor":"polluted","prototype":"polluted","bach-bwv582":"Érvényes jegyzet"},"playbackPositions":{"__proto__":{"workId":"bach-bwv582","recordingId":"__proto__","positionSec":12,"durationSec":100,"updatedAtIso":"2026-12-22T18:00:00.000Z"},"constructor":{"workId":"bach-bwv582","recordingId":"constructor","positionSec":12,"durationSec":100,"updatedAtIso":"2026-12-22T18:00:00.000Z"},"bach-bwv582-smits":{"workId":"bach-bwv582","recordingId":"bach-bwv582-smits","positionSec":120,"durationSec":761,"updatedAtIso":"2026-12-22T18:00:00.000Z"}}}],"customTimingOverrides":{"__proto__":[{"sectionId":"s1","startSec":0,"endSec":100}],"prototype":[{"sectionId":"s1","startSec":0,"endSec":100}],"bach-bwv582-smits":[{"sectionId":"s1","startSec":0,"endSec":100}]},"customVideoOverrides":{"__proto__":"zzBXZ__LN_M","constructor":"zzBXZ__LN_M","bach-bwv582-smits":"zzBXZ__LN_M"}}';

    // Confirm raw JSON.parse genuinely produces own __proto__ properties before sanitization
    const parsedProbe = JSON.parse(rawJson) as {
      profiles: Array<{ workNotes: Record<string, unknown> }>;
      customVideoOverrides: Record<string, unknown>;
    };
    expect(
      Object.prototype.hasOwnProperty.call(
        parsedProbe.profiles[0]!.workNotes,
        '__proto__',
      ),
    ).toBe(true);
    expect(
      Object.prototype.hasOwnProperty.call(
        parsedProbe.customVideoOverrides,
        '__proto__',
      ),
    ).toBe(true);

    const imported = importListenerStateJson(rawJson);
    expect(imported.ok).toBe(true);
    if (!imported.ok) {
      return;
    }

    const defaultProfile = getActiveProfile(imported.state);
    expect(Object.keys(defaultProfile.workNotes)).toEqual(['bach-bwv582']);
    expect(
      Object.prototype.hasOwnProperty.call(
        defaultProfile.workNotes,
        '__proto__',
      ),
    ).toBe(false);
    expect(
      Object.prototype.hasOwnProperty.call(
        defaultProfile.playbackPositions,
        '__proto__',
      ),
    ).toBe(false);
    expect(
      Object.prototype.hasOwnProperty.call(
        imported.state.customTimingOverrides,
        '__proto__',
      ),
    ).toBe(false);
    expect(
      Object.prototype.hasOwnProperty.call(
        imported.state.customVideoOverrides,
        '__proto__',
      ),
    ).toBe(false);
    expect(Object.keys(defaultProfile.playbackPositions)).toEqual([
      'bach-bwv582-smits',
    ]);
    expect(Object.keys(imported.state.customTimingOverrides)).toEqual([
      'bach-bwv582-smits',
    ]);
    expect(Object.keys(imported.state.customVideoOverrides)).toEqual([
      'bach-bwv582-smits',
    ]);

    // Verify 100-entry cap on workNotes and customVideoOverrides
    const manyNotes: Record<string, string> = {};
    const manyVideos: Record<string, string> = {};
    for (let i = 0; i < 120; i += 1) {
      manyNotes[`work-${i}`] = `Jegyzet ${i}`;
      manyVideos[`rec-${i}`] = 'zzBXZ__LN_M';
    }
    const capped = validateAndSanitizeListenerState({
      schemaVersion: 1,
      profiles: [{ id: 'default', workNotes: manyNotes }],
      customVideoOverrides: manyVideos,
    });
    expect(Object.keys(getActiveProfile(capped).workNotes)).toHaveLength(100);
    expect(Object.keys(capped.customVideoOverrides)).toHaveLength(100);
  });
});
