import { describe, expect, it } from 'vitest';
import {
  buildCloudUserProfileDoc,
  mergeLocalAndCloudSalonData,
  normalizeDisplayName,
  normalizePhotoUrl,
  parseCloudUserProfileDoc,
  type CloudUserProfileDoc,
} from '../cloudMerge';
import {
  createDefaultListenerState,
  markRecordingListened,
  markWorkListened,
  savePlaybackPosition,
  setCuratorMode,
  setCustomVideoOverride,
  setShowLaymanLayer,
  setTheme,
} from '../../services/listenerStorage';
import type { ListenerState } from '../../types/listenerState';

const EXPECTED_FIRESTORE_KEYS = [
  'version',
  'displayName',
  'photoURL',
  'theme',
  'showLaymanLayer',
  'listenedWorkIds',
  'listenedRecordingIds',
  'favoriteWorkIds',
  'favoriteRecordingIds',
  'playbackPositions',
  'labCompletedExperiments',
  'updatedAt',
].sort();

describe('Wave 8B: cloudMerge (Firestore /users/{uid} szerződés és veszteségmentes összefésülés)', () => {
  it('pontosan a 12 Firestore-mezőt építi fel, email mező nélkül, -0 -> 0 normalizálással', () => {
    let local = createDefaultListenerState();
    local = setTheme(local, 'dark-salon');
    local = setShowLaymanLayer(local, true);
    local = markWorkListened(local, 'bach-bwv582');
    local = markRecordingListened(local, 'bach-bwv582-smits', 'bach-bwv582');
    local = savePlaybackPosition(local, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: -0,
      durationSec: -0,
      updatedAtIso: '2026-12-22T20:00:00.000Z',
    });

    const identityWithExtra = {
      displayName: '  Nagy Béla  ',
      photoURL: 'https://lh3.googleusercontent.com/a/avatar-test',
      email: 'tiltott@pelda.hu',
    } as unknown as { readonly displayName: string; readonly photoURL: string | null };

    const doc = buildCloudUserProfileDoc(
      local,
      ['foundations-staff', 'bach-layers', 'foundations-staff'],
      identityWithExtra,
      '2026-12-22T21:15:00.000Z',
    );

    expect(Object.keys(doc).sort()).toEqual(EXPECTED_FIRESTORE_KEYS);
    expect('email' in doc).toBe(false);
    expect(doc.version).toBe(1);
    expect(doc.displayName).toBe('Nagy Béla');
    expect(doc.photoURL).toBe('https://lh3.googleusercontent.com/a/avatar-test');
    expect(doc.theme).toBe('dark-salon');
    expect(doc.showLaymanLayer).toBe(true);
    expect(doc.listenedWorkIds).toEqual(['bach-bwv582']);
    expect(doc.listenedRecordingIds).toEqual(['bach-bwv582-smits']);
    expect(doc.labCompletedExperiments).toEqual([
      'foundations-staff',
      'bach-layers',
    ]);
    expect(doc.updatedAt).toBe('2026-12-22T21:15:00.000Z');

    const posRecord = doc.playbackPositions['bach-bwv582-smits'];
    expect(posRecord).toBeDefined();
    expect(Object.is(posRecord!.positionSec, 0)).toBe(true);
    expect(Object.is(posRecord!.durationSec, 0)).toBe(true);
  });

  it('normalizálja a megjelenített nevet és elutasítja a nem HTTPS vagy túl hosszú photoURL-eket', () => {
    expect(normalizeDisplayName('   ')).toBe('Szalon-vendég');
    expect(normalizeDisplayName(null)).toBe('Szalon-vendég');
    expect(normalizeDisplayName('A'.repeat(80))).toHaveLength(60);

    expect(normalizePhotoUrl('https://example.com/pic.jpg')).toBe(
      'https://example.com/pic.jpg',
    );
    expect(normalizePhotoUrl('http://example.com/pic.jpg')).toBeNull();
    expect(normalizePhotoUrl('javascript:alert(1)')).toBeNull();
    expect(normalizePhotoUrl('data:image/png;base64,abc')).toBeNull();
    expect(normalizePhotoUrl('https://')).toBeNull();
    expect(normalizePhotoUrl('https:///csak-utvonal')).toBeNull();
    expect(normalizePhotoUrl('https://example.com/a\nb.jpg')).toBeNull();
    expect(normalizePhotoUrl('https://example.com/a\rb.jpg')).toBeNull();
    expect(
      normalizePhotoUrl(`https://example.com/${'a'.repeat(510)}`),
    ).toBeNull();
  });

  it('defenzíven parsolja a Firestore snapshotot (Timestamp toDate() támogatással és verzió-ellenőrzéssel)', () => {
    expect(parseCloudUserProfileDoc(null)).toBeNull();
    expect(parseCloudUserProfileDoc({ version: 2 })).toBeNull();

    const parsed = parseCloudUserProfileDoc({
      version: 1,
      displayName: 'Kovács Anna',
      photoURL: 'http://nem-https.example/pic.jpg',
      theme: 'dark-salon',
      showLaymanLayer: true,
      listenedWorkIds: ['bach-bwv582', 'bach-bwv582', '  '],
      listenedRecordingIds: ['bach-bwv582-smits'],
      playbackPositions: {
        'bach-bwv582-smits': {
          workId: 'bach-bwv582',
          recordingId: 'bach-bwv582-smits',
          positionSec: -0,
          durationSec: 761.4,
          updatedAtIso: '2026-12-22T18:00:00.000Z',
        },
        __proto__: {
          workId: 'x',
          recordingId: '__proto__',
          positionSec: 10,
          durationSec: 20,
          updatedAtIso: '2026-12-22T18:00:00.000Z',
        },
      },
      labCompletedExperiments: ['foundations-staff', 'ismeretlen-kiserlet'],
      updatedAt: {
        toDate: () => new Date('2026-12-22T19:30:00.000Z'),
      },
      email: 'nem-kerulhet-be@example.invalid',
    });

    expect(parsed).not.toBeNull();
    expect(Object.keys(parsed!).sort()).toEqual(EXPECTED_FIRESTORE_KEYS);
    expect('email' in parsed!).toBe(false);
    expect(parsed!.photoURL).toBeNull();
    expect(parsed!.listenedWorkIds).toEqual(['bach-bwv582']);
    expect(parsed!.labCompletedExperiments).toEqual(['foundations-staff']);
    expect(parsed!.updatedAt).toBe('2026-12-22T19:30:00.000Z');
    expect(
      Object.is(parsed!.playbackPositions['bach-bwv582-smits']!.positionSec, 0),
    ).toBe(true);
    expect(parsed!.playbackPositions['bach-bwv582-smits']!.durationSec).toBe(
      761,
    );
  });

  it('veszteségmentesen fésüli össze a helyi és felhős meghallgatásokat, Hanglabor-haladást és lejátszási pozíciókat', () => {
    let local: ListenerState = createDefaultListenerState();
    local = setCuratorMode(local, true);
    local = setCustomVideoOverride(local, 'bach-bwv582-smits', 'Chkr59sB75c');
    local = markWorkListened(local, 'bach-bwv582');
    local = markRecordingListened(local, 'bach-bwv582-smits', 'bach-bwv582');
    local = savePlaybackPosition(local, {
      workId: 'bach-bwv582',
      recordingId: 'bach-bwv582-smits',
      positionSec: 120,
      durationSec: 761,
      updatedAtIso: '2026-12-22T18:00:00.000Z',
    });
    local = savePlaybackPosition(local, {
      workId: 'beethoven-sym7',
      recordingId: 'beethoven-sym7-kleiber',
      positionSec: 340,
      durationSec: 2300,
      updatedAtIso: '2026-12-22T20:00:00.000Z',
    });
    local = savePlaybackPosition(local, {
      workId: 'liszt-sonata-bminor',
      recordingId: 'liszt-sonata-horowitz',
      positionSec: 200,
      durationSec: 1650,
      updatedAtIso: '2026-12-22T19:00:00.000Z',
    });

    // Attach a local bookmark & note to verify they are preserved untouched
    local = {
      ...local,
      profiles: local.profiles.map((p) =>
        p.id === 'default'
          ? {
              ...p,
              workNotes: { 'bach-bwv582': 'Saját orgona jegyzet' },
            }
          : p,
      ),
    };

    const cloudDoc: CloudUserProfileDoc = {
      version: 1,
      displayName: 'Teszt Hallgató',
      photoURL: 'https://example.com/photo.jpg',
      theme: 'dark-salon',
      showLaymanLayer: true,
      listenedWorkIds: ['mahler-sym5', 'bach-bwv582'],
      listenedRecordingIds: ['mahler-sym5-orozco'],
      playbackPositions: {
        // Newer timestamp than local (19:00 > 18:00) -> cloud wins
        'bach-bwv582-smits': {
          workId: 'bach-bwv582',
          recordingId: 'bach-bwv582-smits',
          positionSec: 410,
          durationSec: 761,
          updatedAtIso: '2026-12-22T19:00:00.000Z',
        },
        // Older timestamp than local (17:00 < 20:00) -> local wins
        'beethoven-sym7-kleiber': {
          workId: 'beethoven-sym7',
          recordingId: 'beethoven-sym7-kleiber',
          positionSec: 90,
          durationSec: 2300,
          updatedAtIso: '2026-12-22T17:00:00.000Z',
        },
        // Equal timestamp -> higher positionSec (280 > 200) wins
        'liszt-sonata-horowitz': {
          workId: 'liszt-sonata-bminor',
          recordingId: 'liszt-sonata-horowitz',
          positionSec: 280,
          durationSec: 1650,
          updatedAtIso: '2026-12-22T19:00:00.000Z',
        },
      },
      labCompletedExperiments: ['bach-layers', 'bartok-arch'],
      updatedAt: '2026-12-22T20:30:00.000Z',
    };

    const { nextState, nextLabCompleted } = mergeLocalAndCloudSalonData(
      local,
      ['foundations-staff', 'bach-layers'],
      cloudDoc,
    );

    // Display preferences carried from cloud
    expect(nextState.theme).toBe('dark-salon');
    expect(nextState.showLaymanLayer).toBe(true);

    // Local curator mode, overrides, and notes preserved
    expect(nextState.curatorMode).toBe(true);
    expect(nextState.customVideoOverrides['bach-bwv582-smits']).toBe(
      'Chkr59sB75c',
    );

    const active = nextState.profiles.find((p) => p.id === 'default')!;
    expect(active.workNotes['bach-bwv582']).toBe('Saját orgona jegyzet');
    expect(active.listenedWorkIds).toEqual(['bach-bwv582', 'mahler-sym5']);
    expect(active.listenedRecordingIds).toEqual([
      'bach-bwv582-smits',
      'mahler-sym5-orozco',
    ]);

    expect(active.playbackPositions['bach-bwv582-smits']!.positionSec).toBe(410);
    expect(active.playbackPositions['beethoven-sym7-kleiber']!.positionSec).toBe(
      340,
    );
    expect(active.playbackPositions['liszt-sonata-horowitz']!.positionSec).toBe(
      280,
    );

    expect(nextLabCompleted).toEqual([
      'foundations-staff',
      'bach-layers',
      'bartok-arch',
    ]);
  });

  it('C17-01: a targetProfileId paraméterrel mindig a felhőhöz kötött profilból épít dokumentumot, még más aktív helyi profilnál is', () => {
    let state = createDefaultListenerState();
    state = markWorkListened(state, 'bach-bwv582');
    state = { ...state, activeProfileId: 'edesapa' };

    const boundDoc = buildCloudUserProfileDoc(
      state,
      ['foundations-staff'],
      { displayName: 'Teszt', photoURL: null },
      '2026-12-22T22:00:00.000Z',
      'default',
    );

    expect(boundDoc.listenedWorkIds).toEqual(['bach-bwv582']);
  });

  it('Wave 9A: hiányzó vagy érvénytelen téma esetén dark-salon alapértelmezett témára esik vissza', () => {
    const parsedFallback = parseCloudUserProfileDoc({
      version: 1,
      displayName: 'Teszt Vendég',
      photoURL: null,
      theme: 'ismeretlen-tema',
      showLaymanLayer: false,
      listenedWorkIds: [],
      listenedRecordingIds: [],
      playbackPositions: {},
      labCompletedExperiments: [],
      updatedAt: '2026-12-23T00:00:00.000Z',
    });
    expect(parsedFallback).not.toBeNull();
    expect(parsedFallback!.theme).toBe('dark-salon');

    const invalidThemeState = {
      ...createDefaultListenerState(),
      theme: 'invalid' as unknown as ListenerState['theme'],
    };
    const builtFallback = buildCloudUserProfileDoc(
      invalidThemeState,
      [],
      { displayName: 'Teszt Vendég', photoURL: null },
      '2026-12-23T00:00:00.000Z',
    );
    expect(builtFallback.theme).toBe('dark-salon');
  });
});
