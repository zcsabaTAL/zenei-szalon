import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { SALON_WORKS, getWorkById } from '../data/salonCatalog';
import type { LibraryShelfId } from '../data/librarySources';
import {
  addCustomProfile,
  clearCustomTimingOverride,
  clearCustomVideoOverride,
  exportListenerStateJson,
  getActiveProfile,
  getPlaybackPosition,
  importListenerStateJson,
  loadListenerState,
  markRecordingListened,
  markWorkListened,
  saveListenerState,
  savePlaybackPosition,
  setActiveProfile,
  setCuratorMode as setCuratorModePure,
  setCustomTimingOverride,
  setCustomVideoOverride,
  setShowLaymanLayer as setShowLaymanLayerPure,
  setTheme as setThemePure,
  toggleListenedRecording,
  toggleListenedWork,
} from '../services/listenerStorage';
import type {
  ListenerProfile,
  ListenerState,
  PlaybackPositionRecord,
  SalonTheme,
} from '../types/listenerState';
import type { SectionTiming } from '../types/musicology';

export type SalonView =
  | 'catalog'
  | 'player'
  | 'knowledge-graph'
  | 'library'
  | 'lab';
export type SalonViewId = SalonView;

export type KnowledgePillarTab =
  | 'composers'
  | 'concepts'
  | 'performers'
  | 'literature';

export interface KnowledgeFocus {
  readonly pillarTab: KnowledgePillarTab;
  readonly entityId?: string | null;
}

export interface OpenWorkInPlayerOptions {
  readonly recordingId?: string;
  readonly seekSec?: number;
}

export interface OpenKnowledgeGraphOptions {
  readonly pillarTab?: KnowledgePillarTab;
  readonly entityId?: string;
}

export interface OpenLibraryOptions {
  readonly shelf?: LibraryShelfId;
  readonly itemId?: string;
  readonly query?: string;
}

export type ImportStateResult =
  | { readonly ok: true; readonly state: ListenerState }
  | { readonly ok: false; readonly error: string };

export interface SalonStateContextValue {
  readonly state: ListenerState;
  readonly activeProfile: ListenerProfile;
  readonly setTheme: (theme: SalonTheme) => void;
  readonly toggleTheme: () => void;
  readonly setShowLaymanLayer: (show: boolean) => void;
  readonly toggleShowLaymanLayer: () => void;
  readonly setCuratorMode: (enabled: boolean) => void;
  readonly toggleCuratorMode: () => void;
  readonly selectProfile: (profileId: string) => void;
  readonly createCustomProfile: (name: string) => ListenerProfile | null;
  readonly isWorkListened: (workId: string) => boolean;
  readonly toggleWorkListened: (workId: string) => void;
  readonly markWorkAsListened: (workId: string) => void;
  readonly isRecordingListened: (recordingId: string) => boolean;
  readonly toggleRecordingListened: (recordingId: string, workId?: string) => void;
  readonly markRecordingAsListened: (recordingId: string, workId?: string) => void;
  readonly savePosition: (record: PlaybackPositionRecord) => void;
  readonly getPosition: (recordingId: string) => PlaybackPositionRecord | null;
  readonly saveCustomTimings: (
    recordingId: string,
    timings: readonly SectionTiming[],
  ) => boolean;
  readonly resetCustomTimings: (recordingId: string) => void;
  readonly saveCustomVideo: (recordingId: string, urlOrId: string) => boolean;
  readonly resetCustomVideo: (recordingId: string) => void;
  readonly exportStateJson: () => string;
  readonly importStateJsonText: (jsonText: string) => ImportStateResult;
  readonly activeView: SalonViewId;
  readonly selectedWorkId: string;
  readonly selectedRecordingId: string | null;
  readonly pendingSeekSec: number | null;
  readonly clearPendingSeek: () => void;
  readonly knowledgeFocus: KnowledgeFocus;
  readonly libraryFocusId: string | null;
  readonly libraryShelf: LibraryShelfId;
  readonly libraryQuery: string;
  readonly setLibraryShelf: (shelf: LibraryShelfId) => void;
  readonly setLibraryQuery: (query: string) => void;
  readonly selectRecording: (recordingId: string | null) => void;
  readonly openCatalog: () => void;
  readonly openWorkInPlayer: (
    workId: string,
    options?: OpenWorkInPlayerOptions,
  ) => void;
  readonly openKnowledgeGraph: (options?: OpenKnowledgeGraphOptions) => void;
  readonly openLibrary: (options?: OpenLibraryOptions) => void;
  readonly openSoundLab: () => void;
  readonly externalPauseSignal: number;
  readonly requestPauseBackgroundPlayer: () => void;
}

const SalonStateContext = createContext<SalonStateContextValue | null>(null);

export interface SalonStateProviderProps {
  readonly children: ReactNode;
  readonly storage?: Storage | null;
  readonly initialView?: SalonViewId;
  readonly initialWorkId?: string;
}

export function SalonStateProvider({
  children,
  storage,
  initialView = 'catalog',
  initialWorkId,
}: SalonStateProviderProps) {
  const defaultWork =
    (initialWorkId ? getWorkById(initialWorkId) : undefined) ?? SALON_WORKS[0];
  const fallbackWorkId = defaultWork?.id ?? 'bach-bwv582';
  const fallbackRecordingId = defaultWork?.recordings[0]?.id ?? null;

  const [state, setState] = useState<ListenerState>(() =>
    loadListenerState(storage),
  );
  const stateRef = useRef<ListenerState>(state);
  stateRef.current = state;

  const [activeView, setActiveView] = useState<SalonViewId>(initialView);
  const [selectedWorkId, setSelectedWorkId] = useState<string>(fallbackWorkId);
  const [selectedRecordingId, setSelectedRecordingId] = useState<string | null>(
    fallbackRecordingId,
  );
  const [pendingSeekSec, setPendingSeekSec] = useState<number | null>(null);
  const [knowledgeFocus, setKnowledgeFocus] = useState<KnowledgeFocus>({
    pillarTab: 'composers',
    entityId: null,
  });
  const [libraryFocusId, setLibraryFocusId] = useState<string | null>(null);
  const [libraryShelf, setLibraryShelf] = useState<LibraryShelfId>('all');
  const [libraryQuery, setLibraryQuery] = useState<string>('');
  const [externalPauseSignal, setExternalPauseSignal] = useState<number>(0);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = state.theme;
    }
  }, [state.theme]);

  const commitState = useCallback(
    (updater: (prev: ListenerState) => ListenerState): ListenerState => {
      const next = updater(stateRef.current);
      stateRef.current = next;
      saveListenerState(next, storage);
      setState(next);
      return next;
    },
    [storage],
  );

  const activeProfile = useMemo(() => getActiveProfile(state), [state]);

  const setTheme = useCallback(
    (theme: SalonTheme) => {
      commitState((prev) => setThemePure(prev, theme));
    },
    [commitState],
  );

  const toggleTheme = useCallback(() => {
    commitState((prev) =>
      setThemePure(
        prev,
        prev.theme === 'parchment' ? 'dark-salon' : 'parchment',
      ),
    );
  }, [commitState]);

  const setShowLaymanLayer = useCallback(
    (show: boolean) => {
      commitState((prev) => setShowLaymanLayerPure(prev, show));
    },
    [commitState],
  );

  const toggleShowLaymanLayer = useCallback(() => {
    commitState((prev) => setShowLaymanLayerPure(prev, !prev.showLaymanLayer));
  }, [commitState]);

  const setCuratorMode = useCallback(
    (enabled: boolean) => {
      commitState((prev) => setCuratorModePure(prev, enabled));
    },
    [commitState],
  );

  const toggleCuratorMode = useCallback(() => {
    commitState((prev) => setCuratorModePure(prev, !prev.curatorMode));
  }, [commitState]);

  const selectProfile = useCallback(
    (profileId: string) => {
      commitState((prev) => setActiveProfile(prev, profileId));
    },
    [commitState],
  );

  const createCustomProfile = useCallback(
    (name: string): ListenerProfile | null => {
      const prev = stateRef.current;
      const next = addCustomProfile(prev, name);
      if (next === prev) {
        return null;
      }
      commitState(() => next);
      return getActiveProfile(next);
    },
    [commitState],
  );

  const isWorkListened = useCallback(
    (workId: string): boolean => activeProfile.listenedWorkIds.includes(workId),
    [activeProfile],
  );

  const toggleWorkListened = useCallback(
    (workId: string) => {
      commitState((prev) => toggleListenedWork(prev, workId));
    },
    [commitState],
  );

  const markWorkAsListened = useCallback(
    (workId: string) => {
      commitState((prev) => markWorkListened(prev, workId));
    },
    [commitState],
  );

  const isRecordingListened = useCallback(
    (recordingId: string): boolean =>
      activeProfile.listenedRecordingIds.includes(recordingId),
    [activeProfile],
  );

  const toggleRecordingListened = useCallback(
    (recordingId: string, workId?: string) => {
      commitState((prev) => toggleListenedRecording(prev, recordingId, workId));
    },
    [commitState],
  );

  const markRecordingAsListened = useCallback(
    (recordingId: string, workId?: string) => {
      commitState((prev) => markRecordingListened(prev, recordingId, workId));
    },
    [commitState],
  );

  const savePosition = useCallback(
    (record: PlaybackPositionRecord) => {
      commitState((prev) => savePlaybackPosition(prev, record));
    },
    [commitState],
  );

  const getPosition = useCallback(
    (recordingId: string): PlaybackPositionRecord | null =>
      getPlaybackPosition(state, recordingId),
    [state],
  );

  const saveCustomTimings = useCallback(
    (recordingId: string, timings: readonly SectionTiming[]): boolean => {
      const prev = stateRef.current;
      const next = setCustomTimingOverride(prev, recordingId, timings);
      if (next === prev) {
        return false;
      }
      commitState(() => next);
      return true;
    },
    [commitState],
  );

  const resetCustomTimings = useCallback(
    (recordingId: string) => {
      commitState((prev) => clearCustomTimingOverride(prev, recordingId));
    },
    [commitState],
  );

  const saveCustomVideo = useCallback(
    (recordingId: string, urlOrId: string): boolean => {
      const prev = stateRef.current;
      const next = setCustomVideoOverride(prev, recordingId, urlOrId);
      if (next === prev) {
        return false;
      }
      commitState(() => next);
      return true;
    },
    [commitState],
  );

  const resetCustomVideo = useCallback(
    (recordingId: string) => {
      commitState((prev) => clearCustomVideoOverride(prev, recordingId));
    },
    [commitState],
  );

  const exportStateJson = useCallback(
    (): string => exportListenerStateJson(stateRef.current),
    [],
  );

  const importStateJsonText = useCallback(
    (jsonText: string): ImportStateResult => {
      const result = importListenerStateJson(jsonText);
      if (!result.ok) {
        return result;
      }
      commitState(() => result.state);
      return result;
    },
    [commitState],
  );

  const clearPendingSeek = useCallback(() => {
    setPendingSeekSec(null);
  }, []);

  const selectRecording = useCallback((recordingId: string | null) => {
    setSelectedRecordingId(recordingId);
  }, []);

  const openCatalog = useCallback(() => {
    setActiveView('catalog');
  }, []);

  const openWorkInPlayer = useCallback(
    (workId: string, options?: OpenWorkInPlayerOptions) => {
      const resolvedWork = getWorkById(workId) ?? SALON_WORKS[0];
      if (!resolvedWork) {
        setActiveView('player');
        return;
      }

      setSelectedWorkId(resolvedWork.id);

      if (options?.recordingId) {
        setSelectedRecordingId(options.recordingId);
      } else {
        setSelectedRecordingId((prevRecordingId) => {
          const belongsToWork = resolvedWork.recordings.some(
            (rec) => rec.id === prevRecordingId,
          );
          return belongsToWork
            ? prevRecordingId
            : (resolvedWork.recordings[0]?.id ?? null);
        });
      }

      if (
        typeof options?.seekSec === 'number' &&
        Number.isFinite(options.seekSec) &&
        options.seekSec >= 0
      ) {
        setPendingSeekSec(Math.floor(options.seekSec));
      } else {
        setPendingSeekSec(null);
      }

      setActiveView('player');
    },
    [],
  );

  const openKnowledgeGraph = useCallback(
    (options?: OpenKnowledgeGraphOptions) => {
      if (options?.pillarTab || options?.entityId !== undefined) {
        setKnowledgeFocus((prev) => ({
          pillarTab: options.pillarTab ?? prev.pillarTab,
          entityId:
            options.entityId !== undefined ? options.entityId : prev.entityId,
        }));
      }
      setActiveView('knowledge-graph');
    },
    [],
  );

  const openLibrary = useCallback((options?: OpenLibraryOptions) => {
    if (options?.shelf !== undefined) {
      setLibraryShelf(options.shelf);
    }
    if (options?.itemId !== undefined) {
      setLibraryFocusId(options.itemId || null);
    }
    if (options?.query !== undefined) {
      setLibraryQuery(options.query);
    } else if (options?.itemId) {
      setLibraryQuery('');
    }
    setActiveView('library');
  }, []);

  const openSoundLab = useCallback(() => {
    setActiveView('lab');
  }, []);

  const requestPauseBackgroundPlayer = useCallback(() => {
    setExternalPauseSignal((prev) => prev + 1);
  }, []);

  const contextValue = useMemo<SalonStateContextValue>(
    () => ({
      state,
      activeProfile,
      setTheme,
      toggleTheme,
      setShowLaymanLayer,
      toggleShowLaymanLayer,
      setCuratorMode,
      toggleCuratorMode,
      selectProfile,
      createCustomProfile,
      isWorkListened,
      toggleWorkListened,
      markWorkAsListened,
      isRecordingListened,
      toggleRecordingListened,
      markRecordingAsListened,
      savePosition,
      getPosition,
      saveCustomTimings,
      resetCustomTimings,
      saveCustomVideo,
      resetCustomVideo,
      exportStateJson,
      importStateJsonText,
      activeView,
      selectedWorkId,
      selectedRecordingId,
      pendingSeekSec,
      clearPendingSeek,
      knowledgeFocus,
      libraryFocusId,
      libraryShelf,
      libraryQuery,
      setLibraryShelf,
      setLibraryQuery,
      selectRecording,
      openCatalog,
      openWorkInPlayer,
      openKnowledgeGraph,
      openLibrary,
      openSoundLab,
      externalPauseSignal,
      requestPauseBackgroundPlayer,
    }),
    [
      state,
      activeProfile,
      setTheme,
      toggleTheme,
      setShowLaymanLayer,
      toggleShowLaymanLayer,
      setCuratorMode,
      toggleCuratorMode,
      selectProfile,
      createCustomProfile,
      isWorkListened,
      toggleWorkListened,
      markWorkAsListened,
      isRecordingListened,
      toggleRecordingListened,
      markRecordingAsListened,
      savePosition,
      getPosition,
      saveCustomTimings,
      resetCustomTimings,
      saveCustomVideo,
      resetCustomVideo,
      exportStateJson,
      importStateJsonText,
      activeView,
      selectedWorkId,
      selectedRecordingId,
      pendingSeekSec,
      clearPendingSeek,
      knowledgeFocus,
      libraryFocusId,
      libraryShelf,
      libraryQuery,
      selectRecording,
      openCatalog,
      openWorkInPlayer,
      openKnowledgeGraph,
      openLibrary,
      openSoundLab,
      externalPauseSignal,
      requestPauseBackgroundPlayer,
    ],
  );

  return (
    <SalonStateContext.Provider value={contextValue}>
      {children}
    </SalonStateContext.Provider>
  );
}

export function useSalonState(): SalonStateContextValue {
  const context = useContext(SalonStateContext);
  if (!context) {
    throw new Error(
      'useSalonState must be used within a SalonStateProvider.',
    );
  }
  return context;
}
