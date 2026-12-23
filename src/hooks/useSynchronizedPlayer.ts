import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';
import {
  computeStructureSyncTarget,
  findActiveSectionAtTime,
  getSectionSeekTargetSec,
  hasReachedAutoListenedThreshold,
  resolveRecordingEffectiveState,
  validateSectionTimingsForWork,
  type ResolvedRecording,
  type SectionSyncSnapshot,
} from '../services/structureSync';
import {
  createYoutubePlayerController,
  type PlayerControllerFactory,
  type PlayerSnapshot,
  type YoutubePlayerController,
} from '../services/youtubePlayerAdapter';
import { useSalonState } from '../state/SalonStateContext';
import type { PlaybackPositionRecord } from '../types/listenerState';
import type { MusicalWork, SectionTiming } from '../types/musicology';
import { formatTime } from '../utils/formatTime';

export interface ResumeCandidate {
  readonly recordingId: string;
  readonly positionSec: number;
  readonly durationSec: number;
  readonly updatedAtIso: string;
}

export interface StampSectionResult {
  readonly ok: boolean;
  readonly message: string;
  readonly timings?: readonly SectionTiming[];
}

export interface UseSynchronizedPlayerResult {
  readonly activeRecording: ResolvedRecording;
  readonly resolvedRecordings: readonly ResolvedRecording[];
  readonly snapshot: PlayerSnapshot;
  readonly effectiveDurationSec: number;
  readonly sectionSync: SectionSyncSnapshot;
  readonly stageContainerRef: RefObject<HTMLDivElement | null>;
  readonly resumeCandidate: ResumeCandidate | null;
  readonly structureSyncMessage: string;
  readonly play: () => void;
  readonly pause: () => void;
  readonly togglePlay: () => void;
  readonly seekTo: (targetSec: number) => void;
  readonly seekToSection: (sectionId: string) => void;
  readonly switchRecording: (recordingId: string) => void;
  readonly switchRecordingToSection: (
    recordingId: string,
    sectionId: string,
  ) => void;
  readonly switchToManualSyncMode: () => void;
  readonly returnToEmbeddedMode: () => void;
  readonly resumePlayback: () => void;
  readonly dismissResumeBanner: () => void;
  readonly saveCustomVideoUrl: (urlOrId: string) => boolean;
  readonly resetCustomVideoUrl: () => void;
  readonly stampSectionStart: (
    sectionId: string,
    overrideSec?: number,
  ) => StampSectionResult;
  readonly resetTimings: () => void;
}

interface PendingSwitchSeek {
  readonly recordingId: string;
  readonly seekSec: number;
  readonly autoplay: boolean;
}

interface LastSavedPositionMeta {
  readonly recordingId: string;
  readonly savedAtMs: number;
  readonly positionSec: number;
}

const POSITION_SAVE_THROTTLE_MS = 2000;
const RESUME_MIN_POSITION_SEC = 10;
const AUTO_LISTENED_THRESHOLD = 0.85;

function buildResumeCandidate(
  recording: ResolvedRecording,
  saved: PlaybackPositionRecord | null,
): ResumeCandidate | null {
  if (!saved) {
    return null;
  }
  const savedDuration =
    saved.durationSec > 0 ? saved.durationSec : recording.totalDurationSec;

  if (
    saved.positionSec > RESUME_MIN_POSITION_SEC &&
    savedDuration > 0 &&
    !hasReachedAutoListenedThreshold(
      saved.positionSec,
      savedDuration,
      AUTO_LISTENED_THRESHOLD,
    )
  ) {
    return {
      recordingId: recording.id,
      positionSec: saved.positionSec,
      durationSec: savedDuration,
      updatedAtIso: saved.updatedAtIso,
    };
  }
  return null;
}

function createInitialSnapshot(
  recording: ResolvedRecording,
  initialStartSec = 0,
): PlayerSnapshot {
  const safeStartSec =
    Number.isFinite(initialStartSec) && initialStartSec > 0
      ? Math.min(Math.floor(initialStartSec), recording.totalDurationSec)
      : 0;
  return {
    mode: recording.embedRestricted ? 'fallback' : 'loading',
    status: recording.embedRestricted ? 'paused' : 'idle',
    videoId: recording.youtubeVideoId,
    currentTimeSec: safeStartSec,
    durationSec: recording.totalDurationSec,
    isPlaying: false,
    fallbackReason: recording.embedRestricted ? 'embed-restricted' : null,
    fallbackMessage: null,
    errorCode: null,
  };
}

export function useSynchronizedPlayer(
  work: MusicalWork,
  playerControllerFactory: PlayerControllerFactory = createYoutubePlayerController,
): UseSynchronizedPlayerResult {
  const {
    state,
    selectedRecordingId,
    selectRecording,
    pendingSeekSec,
    clearPendingSeek,
    savePosition,
    getPosition,
    markRecordingAsListened,
    isRecordingListened,
    saveCustomTimings,
    resetCustomTimings,
    saveCustomVideo,
    resetCustomVideo,
    externalPauseSignal,
  } = useSalonState();

  const resolvedRecordings = useMemo<readonly ResolvedRecording[]>(
    () =>
      work.recordings.map((recording) =>
        resolveRecordingEffectiveState(recording, state),
      ),
    [work.recordings, state],
  );

  const activeRecording = useMemo<ResolvedRecording>(() => {
    const matched = resolvedRecordings.find(
      (recording) => recording.id === selectedRecordingId,
    );
    return matched ?? resolvedRecordings[0]!;
  }, [resolvedRecordings, selectedRecordingId]);

  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const [controller, setController] = useState<YoutubePlayerController | null>(
    null,
  );
  const [snapshot, setSnapshot] = useState<PlayerSnapshot>(() =>
    createInitialSnapshot(activeRecording, pendingSeekSec ?? 0),
  );
  const snapshotRef = useRef<PlayerSnapshot>(snapshot);
  snapshotRef.current = snapshot;

  const [resumeCandidate, setResumeCandidate] =
    useState<ResumeCandidate | null>(null);
  const [lastStructureSyncMessage, setLastStructureSyncMessage] = useState<
    string | null
  >(null);

  const pendingSeekSecRef = useRef<number | null>(pendingSeekSec);
  pendingSeekSecRef.current = pendingSeekSec;

  const pendingSwitchSeekRef = useRef<PendingSwitchSeek | null>(null);
  const loadedRecordingKeyRef = useRef<string | null>(null);
  const loadedRecordingIdRef = useRef<string | null>(null);
  const syncedProfileIdRef = useRef<string>(state.activeProfileId);
  const skipPersistForProfileSwitchRef = useRef<boolean>(false);
  const lastExternalPauseSignalRef = useRef<number>(externalPauseSignal);

  const lastSavedMetaRef = useRef<LastSavedPositionMeta>({
    recordingId: '',
    savedAtMs: 0,
    positionSec: -1,
  });

  const getPositionRef = useRef(getPosition);
  getPositionRef.current = getPosition;

  const isRecordingListenedRef = useRef(isRecordingListened);
  isRecordingListenedRef.current = isRecordingListened;

  const markRecordingAsListenedRef = useRef(markRecordingAsListened);
  markRecordingAsListenedRef.current = markRecordingAsListened;

  const savePositionRef = useRef(savePosition);
  savePositionRef.current = savePosition;

  // Keep selectedRecordingId synced when switching works
  useEffect(() => {
    if (selectedRecordingId !== activeRecording.id) {
      selectRecording(activeRecording.id);
    }
  }, [activeRecording.id, selectRecording, selectedRecordingId]);

  // Reset structure-sync status banner when opening a different work
  useEffect(() => {
    setLastStructureSyncMessage(null);
  }, [work.id]);

  // Instantiate and clean up player controller (StrictMode-safe)
  useEffect(() => {
    const instance = playerControllerFactory();
    const unsubscribe = instance.subscribe((nextSnapshot) => {
      setSnapshot(nextSnapshot);
    });
    const initialSnap = instance.getSnapshot();
    const pendingStart = pendingSeekSecRef.current;
    if (pendingStart !== null && pendingStart > 0 && initialSnap.currentTimeSec === 0) {
      setSnapshot({
        ...initialSnap,
        currentTimeSec: pendingStart,
      });
    } else {
      setSnapshot(initialSnap);
    }
    setController(instance);

    return () => {
      unsubscribe();
      instance.destroy();
      setController(null);
      loadedRecordingKeyRef.current = null;
      loadedRecordingIdRef.current = null;
    };
  }, [playerControllerFactory]);

  // Load recording whenever controller, recording, or effective video changes
  useEffect(() => {
    if (!controller) {
      return;
    }

    const loadKey = `${work.id}:${activeRecording.id}:${activeRecording.youtubeVideoId}:${String(Boolean(activeRecording.embedRestricted))}`;
    if (loadedRecordingKeyRef.current === loadKey) {
      return;
    }

    const isSameRecordingVideoSwap =
      loadedRecordingIdRef.current === activeRecording.id &&
      loadedRecordingKeyRef.current !== null &&
      loadedRecordingKeyRef.current !== loadKey;

    let startSec = 0;
    let autoplay = false;
    let suppressResume = false;

    const pendingSwitch = pendingSwitchSeekRef.current;
    if (pendingSwitch && pendingSwitch.recordingId === activeRecording.id) {
      startSec = pendingSwitch.seekSec;
      autoplay = pendingSwitch.autoplay;
      pendingSwitchSeekRef.current = null;
      suppressResume = true;
    } else if (pendingSeekSecRef.current !== null) {
      startSec = pendingSeekSecRef.current;
      pendingSeekSecRef.current = null;
      clearPendingSeek();
      suppressResume = true;
    } else if (isSameRecordingVideoSwap) {
      startSec = Math.floor(snapshotRef.current.currentTimeSec);
      suppressResume = true;
    }

    if (!suppressResume) {
      setResumeCandidate(
        buildResumeCandidate(
          activeRecording,
          getPositionRef.current(activeRecording.id),
        ),
      );
    } else {
      setResumeCandidate(null);
    }

    skipPersistForProfileSwitchRef.current = false;
    syncedProfileIdRef.current = state.activeProfileId;

    lastSavedMetaRef.current = {
      recordingId: activeRecording.id,
      savedAtMs: 0,
      positionSec: -1,
    };

    loadedRecordingKeyRef.current = loadKey;
    loadedRecordingIdRef.current = activeRecording.id;

    controller.load({
      container: stageContainerRef.current,
      videoId: activeRecording.youtubeVideoId,
      durationSec: activeRecording.totalDurationSec,
      startSec,
      embedRestricted: Boolean(activeRecording.embedRestricted),
      autoplay,
    });
  }, [
    controller,
    work.id,
    activeRecording.id,
    activeRecording.youtubeVideoId,
    activeRecording.embedRestricted,
    activeRecording.totalDurationSec,
    clearPendingSeek,
  ]);

  // Apply pendingSeekSec if it arrives while the recording is already loaded
  useEffect(() => {
    if (
      !controller ||
      pendingSeekSec === null ||
      pendingSeekSecRef.current === null ||
      loadedRecordingIdRef.current !== activeRecording.id
    ) {
      return;
    }

    const targetSeek = pendingSeekSecRef.current;
    pendingSeekSecRef.current = null;
    controller.seekTo(targetSeek);
    setResumeCandidate(null);
    clearPendingSeek();
  }, [controller, pendingSeekSec, activeRecording.id, clearPendingSeek]);

  // Pause playback whenever another view (e.g. Sound Lab Web Audio) requests silence
  useEffect(() => {
    if (externalPauseSignal === lastExternalPauseSignalRef.current) {
      return;
    }
    lastExternalPauseSignalRef.current = externalPauseSignal;
    controller?.pause();
  }, [externalPauseSignal, controller]);

  // Reset persistence metadata and resume banner when switching listener profiles
  useEffect(() => {
    if (syncedProfileIdRef.current === state.activeProfileId) {
      return;
    }
    syncedProfileIdRef.current = state.activeProfileId;

    const currentSec = snapshotRef.current.currentTimeSec;
    if (controller && Math.floor(currentSec) > 0) {
      skipPersistForProfileSwitchRef.current = true;
      controller.pause();
      controller.seekTo(0);
    } else {
      skipPersistForProfileSwitchRef.current = false;
      controller?.pause();
    }

    lastSavedMetaRef.current = {
      recordingId: activeRecording.id,
      savedAtMs: 0,
      positionSec: -1,
    };

    setResumeCandidate(
      buildResumeCandidate(
        activeRecording,
        getPositionRef.current(activeRecording.id),
      ),
    );
  }, [state.activeProfileId, controller, activeRecording]);

  const effectiveDurationSec = useMemo(() => {
    if (snapshot.durationSec > 0) {
      return snapshot.durationSec;
    }
    return activeRecording.totalDurationSec;
  }, [snapshot.durationSec, activeRecording.totalDurationSec]);

  const sectionSync = useMemo<SectionSyncSnapshot>(
    () =>
      findActiveSectionAtTime(work, activeRecording, snapshot.currentTimeSec),
    [work, activeRecording, snapshot.currentTimeSec],
  );

  // Throttled position persistence (every 2s) and automatic >= 85% listened marking
  useEffect(() => {
    if (syncedProfileIdRef.current !== state.activeProfileId) {
      return;
    }
    if (skipPersistForProfileSwitchRef.current) {
      if (Math.floor(snapshot.currentTimeSec) === 0) {
        skipPersistForProfileSwitchRef.current = false;
      }
      return;
    }
    if (snapshot.videoId !== activeRecording.youtubeVideoId) {
      return;
    }

    const currentSec = snapshot.currentTimeSec;
    const durationSec = effectiveDurationSec;

    if (
      durationSec > 0 &&
      hasReachedAutoListenedThreshold(
        currentSec,
        durationSec,
        AUTO_LISTENED_THRESHOLD,
      ) &&
      !isRecordingListenedRef.current(activeRecording.id)
    ) {
      markRecordingAsListenedRef.current(activeRecording.id, work.id);
    }

    const roundedSec = Math.floor(currentSec);
    if (roundedSec <= 0 || durationSec <= 0) {
      return;
    }

    const nowMs = Date.now();
    const lastMeta = lastSavedMetaRef.current;
    const recordingChanged = lastMeta.recordingId !== activeRecording.id;
    const intervalElapsed = nowMs - lastMeta.savedAtMs >= POSITION_SAVE_THROTTLE_MS;

    if (
      (recordingChanged || intervalElapsed) &&
      roundedSec !== lastMeta.positionSec
    ) {
      lastSavedMetaRef.current = {
        recordingId: activeRecording.id,
        savedAtMs: nowMs,
        positionSec: roundedSec,
      };
      savePositionRef.current({
        workId: work.id,
        recordingId: activeRecording.id,
        positionSec: roundedSec,
        durationSec: Math.floor(durationSec),
        updatedAtIso: new Date(nowMs).toISOString(),
      });
    }
  }, [
    snapshot.currentTimeSec,
    snapshot.videoId,
    effectiveDurationSec,
    activeRecording.id,
    activeRecording.youtubeVideoId,
    state.activeProfileId,
    work.id,
  ]);

  const play = useCallback(() => {
    controller?.play();
  }, [controller]);

  const pause = useCallback(() => {
    controller?.pause();
  }, [controller]);

  const togglePlay = useCallback(() => {
    controller?.togglePlay();
  }, [controller]);

  const seekTo = useCallback(
    (targetSec: number) => {
      controller?.seekTo(targetSec);
    },
    [controller],
  );

  const seekToSection = useCallback(
    (sectionId: string) => {
      const targetSec = getSectionSeekTargetSec(activeRecording, sectionId);
      if (targetSec === null) {
        return;
      }
      controller?.seekTo(targetSec);
    },
    [activeRecording, controller],
  );

  const switchRecording = useCallback(
    (nextRecordingId: string) => {
      if (nextRecordingId === activeRecording.id) {
        return;
      }

      const nextRecording = resolvedRecordings.find(
        (rec) => rec.id === nextRecordingId,
      );
      if (!nextRecording) {
        return;
      }

      const currentSec = snapshotRef.current.currentTimeSec;
      const syncTarget = computeStructureSyncTarget(
        activeRecording,
        nextRecording,
        currentSec,
        'proportional',
      );

      const targetSec = syncTarget ? syncTarget.targetTimeSec : 0;
      const syncedSection = work.formalSections.find(
        (section) => section.id === syncTarget?.sectionId,
      );
      const sectionLabel =
        syncedSection?.title ?? work.formalSections[0]?.title ?? 'Aktív szakasz';

      setLastStructureSyncMessage(
        `Átváltva: ${nextRecording.performerSummary}. Formai szinkron: ${sectionLabel} (${formatTime(targetSec, { padMinutes: true })}).`,
      );

      pendingSwitchSeekRef.current = {
        recordingId: nextRecording.id,
        seekSec: targetSec,
        autoplay: snapshotRef.current.isPlaying,
      };
      setResumeCandidate(null);
      selectRecording(nextRecording.id);
    },
    [activeRecording, resolvedRecordings, selectRecording, work.formalSections],
  );

  const switchRecordingToSection = useCallback(
    (recordingId: string, sectionId: string) => {
      if (recordingId === activeRecording.id) {
        seekToSection(sectionId);
        setLastStructureSyncMessage(null);
        return;
      }

      const nextRecording = resolvedRecordings.find(
        (rec) => rec.id === recordingId,
      );
      if (!nextRecording) {
        return;
      }

      const targetSec = getSectionSeekTargetSec(nextRecording, sectionId) ?? 0;
      const targetSection = work.formalSections.find(
        (section) => section.id === sectionId,
      );
      const sectionLabel =
        targetSection?.title ?? work.formalSections[0]?.title ?? 'Aktív szakasz';

      setLastStructureSyncMessage(
        `Átváltva: ${nextRecording.performerSummary} · ${sectionLabel} (${formatTime(targetSec, { padMinutes: true })})`,
      );

      pendingSwitchSeekRef.current = {
        recordingId: nextRecording.id,
        seekSec: targetSec,
        autoplay: snapshotRef.current.isPlaying,
      };
      setResumeCandidate(null);
      selectRecording(nextRecording.id);
    },
    [
      activeRecording.id,
      resolvedRecordings,
      seekToSection,
      selectRecording,
      work.formalSections,
    ],
  );

  const switchToManualSyncMode = useCallback(() => {
    controller?.enterManualSyncMode();
  }, [controller]);

  const returnToEmbeddedMode = useCallback(() => {
    if (!controller || activeRecording.embedRestricted) {
      return;
    }
    const preservedSec = Math.floor(
      Math.max(0, snapshotRef.current.currentTimeSec),
    );
    controller.load({
      container: stageContainerRef.current,
      videoId: activeRecording.youtubeVideoId,
      durationSec: activeRecording.totalDurationSec,
      startSec: preservedSec,
      embedRestricted: false,
      autoplay: false,
    });
  }, [
    controller,
    activeRecording.embedRestricted,
    activeRecording.youtubeVideoId,
    activeRecording.totalDurationSec,
  ]);

  const resumePlayback = useCallback(() => {
    if (!resumeCandidate) {
      return;
    }
    const targetSec = resumeCandidate.positionSec;
    setResumeCandidate(null);
    controller?.seekTo(targetSec);
    controller?.play();
  }, [controller, resumeCandidate]);

  const dismissResumeBanner = useCallback(() => {
    setResumeCandidate(null);
  }, []);

  const saveCustomVideoUrl = useCallback(
    (urlOrId: string): boolean => saveCustomVideo(activeRecording.id, urlOrId),
    [activeRecording.id, saveCustomVideo],
  );

  const resetCustomVideoUrl = useCallback(() => {
    resetCustomVideo(activeRecording.id);
  }, [activeRecording.id, resetCustomVideo]);

  const stampSectionStart = useCallback(
    (sectionId: string, overrideSec?: number): StampSectionResult => {
      const stampSec = Math.floor(
        Math.max(
          0,
          typeof overrideSec === 'number' && Number.isFinite(overrideSec)
            ? overrideSec
            : snapshotRef.current.currentTimeSec,
        ),
      );

      const currentTimings = activeRecording.sectionTimings.map((item) => ({
        sectionId: item.sectionId,
        startSec: item.startSec,
        endSec: item.endSec,
      }));

      const targetIndex = currentTimings.findIndex(
        (item) => item.sectionId === sectionId,
      );
      if (targetIndex < 0) {
        return {
          ok: false,
          message: 'A kiválasztott formai szakasz nem található a felvételben.',
        };
      }

      const targetEntry = currentTimings[targetIndex]!;
      currentTimings[targetIndex] = {
        ...targetEntry,
        startSec: stampSec,
      };

      if (targetIndex > 0) {
        const previousEntry = currentTimings[targetIndex - 1]!;
        currentTimings[targetIndex - 1] = {
          ...previousEntry,
          endSec: stampSec,
        };
      }

      const lastTimingEnd =
        currentTimings[currentTimings.length - 1]?.endSec ?? 0;
      const maxAllowedDuration = Math.max(
        effectiveDurationSec,
        activeRecording.totalDurationSec,
        lastTimingEnd,
      );

      const validation = validateSectionTimingsForWork(
        work,
        currentTimings,
        maxAllowedDuration,
      );
      if (!validation.valid) {
        return {
          ok: false,
          message:
            validation.errors[0] ??
            'Érvénytelen időbélyeg-sorrend: ellenőrizd a szomszédos szakaszhatárokat.',
        };
      }

      const saved = saveCustomTimings(activeRecording.id, currentTimings);
      if (!saved) {
        return {
          ok: false,
          message: 'Az időbélyegek mentése nem sikerült.',
        };
      }

      return {
        ok: true,
        message: `Szakaszkezdet rögzítve (${formatTime(stampSec, { padMinutes: true })}) és helyben elmentve.`,
        timings: currentTimings,
      };
    },
    [
      activeRecording.id,
      activeRecording.sectionTimings,
      activeRecording.totalDurationSec,
      effectiveDurationSec,
      saveCustomTimings,
      work,
    ],
  );

  const resetTimings = useCallback(() => {
    resetCustomTimings(activeRecording.id);
  }, [activeRecording.id, resetCustomTimings]);

  const structureSyncMessage = useMemo(() => {
    if (lastStructureSyncMessage) {
      return lastStructureSyncMessage;
    }
    const sectionTitle =
      sectionSync.activeSection?.title ??
      sectionSync.nextSection?.title ??
      work.formalSections[0]?.title ??
      'Formai áttekintés';
    return `Aktív szinkronpont: ${sectionTitle} (${formatTime(snapshot.currentTimeSec, { padMinutes: true })}). Másik felvételre kattintva azonos formai szakaszon folytatódik a hallgatás.`;
  }, [
    lastStructureSyncMessage,
    sectionSync.activeSection?.title,
    sectionSync.nextSection?.title,
    snapshot.currentTimeSec,
    work.formalSections,
  ]);

  return {
    activeRecording,
    resolvedRecordings,
    snapshot,
    effectiveDurationSec,
    sectionSync,
    stageContainerRef,
    resumeCandidate,
    structureSyncMessage,
    play,
    pause,
    togglePlay,
    seekTo,
    seekToSection,
    switchRecording,
    switchRecordingToSection,
    switchToManualSyncMode,
    returnToEmbeddedMode,
    resumePlayback,
    dismissResumeBanner,
    saveCustomVideoUrl,
    resetCustomVideoUrl,
    stampSectionStart,
    resetTimings,
  };
}
