import { describe, expect, it } from 'vitest';
import { BACH_BWV582 } from '../../data/works/bach-bwv582';
import { BARTOK_SZ106 } from '../../data/works/bartok-sz106';
import { BEETHOVEN_SYM7 } from '../../data/works/beethoven-sym7';
import { BRAHMS_SYM4 } from '../../data/works/brahms-sym4';
import { MAHLER_SYM5 } from '../../data/works/mahler-sym5';
import {
  computeStructureSyncTarget,
  findActiveSectionAtTime,
  getSectionSeekTargetSec,
  hasReachedAutoListenedThreshold,
  resolveRecordingEffectiveState,
  validateSectionTimingsForWork,
} from '../structureSync';

describe('structureSync service', () => {
  const smits = BACH_BWV582.recordings[0]!;
  const goode = BACH_BWV582.recordings[1]!;
  const kleiber = BEETHOVEN_SYM7.recordings[0]!;
  const haitink = BEETHOVEN_SYM7.recordings[1]!;
  const reiner = BARTOK_SZ106.recordings[0]!;
  const petrenko = BARTOK_SZ106.recordings[1]!;

  it('reports pre-performance before the first movement begins (e.g. concert stage intro)', () => {
    const snapshot = findActiveSectionAtTime(BEETHOVEN_SYM7, haitink, 15);
    expect(snapshot.phase).toBe('pre-performance');
    expect(snapshot.activeSection).toBeNull();
    expect(snapshot.activeSectionIndex).toBe(-1);
    expect(snapshot.nextSection?.id).toBe('sym7-mvt1');
  });

  it('synchronizes exact movement boundaries and progress ratios', () => {
    const passacagliaStart = findActiveSectionAtTime(BACH_BWV582, smits, 7);
    expect(passacagliaStart.phase).toBe('in-section');
    expect(passacagliaStart.activeSection?.id).toBe('bwv582-passacaglia');
    expect(passacagliaStart.sectionElapsedSec).toBe(0);
    expect(passacagliaStart.nextSection?.id).toBe('bwv582-fuga');

    // Exact boundary 446s transitions immediately to Thema fugatum
    const fugueBoundary = findActiveSectionAtTime(BACH_BWV582, smits, 446);
    expect(fugueBoundary.phase).toBe('in-section');
    expect(fugueBoundary.activeSection?.id).toBe('bwv582-fuga');
    expect(fugueBoundary.previousSection?.id).toBe('bwv582-passacaglia');
    expect(fugueBoundary.nextSection).toBeNull();

    // Final timestamp 761s stays at 100% of final section
    const fugueEnd = findActiveSectionAtTime(BACH_BWV582, smits, 761);
    expect(fugueEnd.phase).toBe('in-section');
    expect(fugueEnd.activeSection?.id).toBe('bwv582-fuga');
    expect(fugueEnd.sectionProgressRatio).toBe(1);

    // Past the end reports post-performance
    const postEnd = findActiveSectionAtTime(BACH_BWV582, smits, 770);
    expect(postEnd.phase).toBe('post-performance');
    expect(postEnd.previousSection?.id).toBe('bwv582-fuga');
  });

  it('resolves seek target seconds for sections', () => {
    expect(getSectionSeekTargetSec(haitink, 'sym7-mvt2')).toBe(886);
    expect(getSectionSeekTargetSec(haitink, 'unknown-section')).toBeNull();
  });

  it('computes US-03 A/B structure-synchronized target time preserving the active section invariant', () => {
    // 50% into Reiner mvt 1 (0..426 -> 213s) maps to 50% of Petrenko mvt 1 (0..628 -> 314s)
    const midFugueSync = computeStructureSyncTarget(reiner, petrenko, 213);
    expect(midFugueSync).not.toBeNull();
    expect(midFugueSync?.sectionId).toBe('sz106-mvt1');
    expect(midFugueSync?.relativeProgress).toBeCloseTo(0.5, 5);
    expect(midFugueSync?.targetTimeSec).toBeCloseTo(314, 5);

    const petrenkoSnapshot = findActiveSectionAtTime(
      BARTOK_SZ106,
      petrenko,
      midFugueSync!.targetTimeSec,
    );
    expect(petrenkoSnapshot.activeSection?.id).toBe('sz106-mvt1');

    // Pre-performance intro on Haitink (10s < 35s) maps to start of Kleiber mvt 1 (0s)
    const introSync = computeStructureSyncTarget(haitink, kleiber, 10);
    expect(introSync?.sectionId).toBe('sym7-mvt1');
    expect(introSync?.targetTimeSec).toBe(0);
    expect(
      findActiveSectionAtTime(BEETHOVEN_SYM7, kleiber, introSync!.targetTimeSec)
        .activeSection?.id,
    ).toBe('sym7-mvt1');

    // Near-boundary clamping: 445.999s in Smits passacaglia [7, 446) stays strictly < 450s in Goode [5, 450)
    const nearBoundarySync = computeStructureSyncTarget(smits, goode, 445.999);
    expect(nearBoundarySync?.sectionId).toBe('bwv582-passacaglia');
    expect(nearBoundarySync!.targetTimeSec).toBeGreaterThanOrEqual(5);
    expect(nearBoundarySync!.targetTimeSec).toBeLessThan(450);
    expect(
      findActiveSectionAtTime(
        BACH_BWV582,
        goode,
        nearBoundarySync!.targetTimeSec,
      ).activeSection?.id,
    ).toBe('bwv582-passacaglia');

    // Section-start mode jumps directly to target section startSec
    const sectionStartSync = computeStructureSyncTarget(
      kleiber,
      haitink,
      1000,
      'section-start',
    );
    expect(sectionStartSync?.sectionId).toBe('sym7-mvt2');
    expect(sectionStartSync?.targetTimeSec).toBe(886);
  });

  it('evaluates US-06 >=85% auto-listened threshold accurately', () => {
    expect(hasReachedAutoListenedThreshold(849, 1000)).toBe(false);
    expect(hasReachedAutoListenedThreshold(850, 1000)).toBe(true);
    expect(hasReachedAutoListenedThreshold(960, 1000)).toBe(true);
    expect(hasReachedAutoListenedThreshold(750, 1000, 0.75)).toBe(true);
    expect(hasReachedAutoListenedThreshold(100, 0)).toBe(false);
    expect(hasReachedAutoListenedThreshold(-5, 100)).toBe(false);
  });

  it('merges valid curator timing and video overrides and ignores invalid ones', () => {
    const defaultResolved = resolveRecordingEffectiveState(smits, null);
    expect(defaultResolved.youtubeVideoId).toBe('zzBXZ__LN_M');
    expect(defaultResolved.timingSource).toBe('youtube-chapters');
    expect(defaultResolved.hasCustomTimingOverride).toBe(false);
    expect(defaultResolved.hasCustomVideoOverride).toBe(false);

    const overridden = resolveRecordingEffectiveState(smits, {
      customTimingOverrides: {
        'bach-bwv582-smits': [
          { sectionId: 'bwv582-passacaglia', startSec: 8, endSec: 448 },
          { sectionId: 'bwv582-fuga', startSec: 448, endSec: 760 },
        ],
      },
      customVideoOverrides: {
        'bach-bwv582-smits': 'https://youtu.be/BVGHaffwJJs',
      },
    });

    expect(overridden.youtubeVideoId).toBe('BVGHaffwJJs');
    expect(overridden.sectionTimings[0]?.startSec).toBe(8);
    expect(overridden.timingSource).toBe('curator-calibrated');
    expect(overridden.hasCustomTimingOverride).toBe(true);
    expect(overridden.hasCustomVideoOverride).toBe(true);

    // Invalid overrides fall back safely to canonical data
    const invalidOverridden = resolveRecordingEffectiveState(smits, {
      customTimingOverrides: {
        'bach-bwv582-smits': [
          { sectionId: 'bwv582-passacaglia', startSec: 500, endSec: 400 },
        ],
      },
      customVideoOverrides: {
        'bach-bwv582-smits': 'not-a-valid-video',
      },
    });
    expect(invalidOverridden.youtubeVideoId).toBe('zzBXZ__LN_M');
    expect(invalidOverridden.timingSource).toBe('youtube-chapters');
    expect(invalidOverridden.hasCustomTimingOverride).toBe(false);
    expect(invalidOverridden.hasCustomVideoOverride).toBe(false);

    // W-06: Custom video override clears embedRestricted flag
    const restrictedRecording = { ...smits, embedRestricted: true };
    const withoutOverride = resolveRecordingEffectiveState(
      restrictedRecording,
      null,
    );
    expect(withoutOverride.embedRestricted).toBe(true);

    const withCustomVideo = resolveRecordingEffectiveState(
      restrictedRecording,
      {
        customTimingOverrides: {},
        customVideoOverrides: {
          'bach-bwv582-smits': 'https://youtu.be/BVGHaffwJJs',
        },
      },
    );
    expect(withCustomVideo.embedRestricted).toBe(false);
    expect(withCustomVideo.hasCustomVideoOverride).toBe(true);
  });

  it('detects invalid section timing structures during curator calibration', () => {
    const overlapping = validateSectionTimingsForWork(
      BACH_BWV582,
      [
        { sectionId: 'bwv582-passacaglia', startSec: 10, endSec: 460 },
        { sectionId: 'bwv582-fuga', startSec: 450, endSec: 761 },
      ],
      761,
    );
    expect(overlapping.valid).toBe(false);
  });

  it('handles 0:10 concert applause-offset A/B sync cleanly on Mahler 5 and Brahms 4', () => {
    const mahlerOrozco = MAHLER_SYM5.recordings[0]!;
    const mahlerRattle = MAHLER_SYM5.recordings[1]!;

    // At 0:10 inside Orozco-Estrada's 33s applause intro, phase is pre-performance
    const applauseSnapshot = findActiveSectionAtTime(
      MAHLER_SYM5,
      mahlerOrozco,
      10,
    );
    expect(applauseSnapshot.phase).toBe('pre-performance');
    expect(applauseSnapshot.activeSection).toBeNull();
    expect(applauseSnapshot.nextSection?.id).toBe('mahler5-mvt1');

    // Switching from Orozco-Estrada (10s < 33s) to Rattle (startSec: 0) lands cleanly on mahler5-mvt1 at 0s
    const toRattle = computeStructureSyncTarget(mahlerOrozco, mahlerRattle, 10);
    expect(toRattle).not.toBeNull();
    expect(toRattle?.sectionId).toBe('mahler5-mvt1');
    expect(toRattle?.relativeProgress).toBe(0);
    expect(toRattle?.targetTimeSec).toBe(0);
    expect(
      findActiveSectionAtTime(
        MAHLER_SYM5,
        mahlerRattle,
        toRattle!.targetTimeSec,
      ).activeSection?.id,
    ).toBe('mahler5-mvt1');

    // Reverse direction: switching from Rattle at 0s to Orozco-Estrada skips the 33s applause intro directly to 33s
    const toOrozco = computeStructureSyncTarget(mahlerRattle, mahlerOrozco, 0);
    expect(toOrozco).not.toBeNull();
    expect(toOrozco?.sectionId).toBe('mahler5-mvt1');
    expect(toOrozco?.relativeProgress).toBe(0);
    expect(toOrozco?.targetTimeSec).toBe(33);
    expect(
      findActiveSectionAtTime(
        MAHLER_SYM5,
        mahlerOrozco,
        toOrozco!.targetTimeSec,
      ).activeSection?.id,
    ).toBe('mahler5-mvt1');

    // Adagietto tempo-contrast proportional sync: midpoint of Orozco 10:34 (2779..3413 -> 3096s) maps to midpoint of Nelsons 11:11 (2919..3590 -> 3254.5s)
    const adagiettoMid = computeStructureSyncTarget(
      mahlerOrozco,
      mahlerRattle,
      3096,
    );
    expect(adagiettoMid?.sectionId).toBe('mahler5-mvt4');
    expect(adagiettoMid?.relativeProgress).toBeCloseTo(0.5, 5);
    expect(adagiettoMid?.targetTimeSec).toBeCloseTo(3254.5, 5);

    // Same applause-offset guarantee for Brahms 4 (Orozco startSec: 24 vs Rattle startSec: 0)
    const brahmsOrozco = BRAHMS_SYM4.recordings[0]!;
    const brahmsRattle = BRAHMS_SYM4.recordings[1]!;
    expect(
      computeStructureSyncTarget(brahmsOrozco, brahmsRattle, 10)?.targetTimeSec,
    ).toBe(0);
    expect(
      computeStructureSyncTarget(brahmsRattle, brahmsOrozco, 0)?.targetTimeSec,
    ).toBe(24);
  });
});
