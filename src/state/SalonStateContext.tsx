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
import {
  buildCloudUserProfileDoc,
  mergeLocalAndCloudSalonData,
  serializeCloudDocForDiff,
  type CloudAuthUser,
} from '../cloud/cloudMerge';
import {
  createNoopGuestCloudAdapter,
  defaultCloudAdapter,
  mapCloudErrorMessage,
  type CloudSyncAdapter,
} from '../cloud/cloudService';
import type { LibraryShelfId } from '../data/librarySources';
import { SALON_WORKS, getWorkById } from '../data/salonCatalog';
import {
  ALL_LAB_EXPERIMENTS,
  LAB_PROGRESS_STORAGE_KEY,
  type LabExperimentId,
} from '../data/soundLabContent';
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
  setShowGuidanceTips as setShowGuidanceTipsPure,
  setShowLaymanLayer as setShowLaymanLayerPure,
  setTheme as setThemePure,
  toggleExclusiveFavoriteRecording,
  toggleFavoriteWork,
  toggleListenedRecording,
  toggleListenedWork,
} from '../services/listenerStorage';
import {
  formatSalonDocumentTitle,
  formatSalonHash,
  parseSalonHash,
  type PlayerTabId,
  type SalonRoute,
} from '../services/salonRouter';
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

export type CloudSyncStatus =
  | 'guest'
  | 'signing-in'
  | 'syncing'
  | 'synced'
  | 'error';

export type KnowledgePillarTab =
  | 'composers'
  | 'concepts'
  | 'performers'
  | 'literature'
  | 'lineage';

export interface KnowledgeFocus {
  readonly pillarTab: KnowledgePillarTab;
  readonly entityId?: string | null;
  readonly presentationSlide?: number | null;
}

export interface OpenWorkInPlayerOptions {
  readonly recordingId?: string;
  readonly seekSec?: number;
  readonly tab?: PlayerTabId;
}

export interface OpenKnowledgeGraphOptions {
  readonly pillarTab?: KnowledgePillarTab;
  readonly entityId?: string;
  readonly presentationSlide?: number | null;
}

export interface OpenLibraryOptions {
  readonly shelf?: LibraryShelfId;
  readonly itemId?: string;
  readonly query?: string;
}

export type ImportStateResult =
  | { readonly ok: true; readonly state: ListenerState }
  | { readonly ok: false; readonly error: string };

const CLOUD_SAVE_DEBOUNCE_MS = 700;
const VALID_LAB_EXPERIMENT_SET = new Set<string>(ALL_LAB_EXPERIMENTS);

function resolveLabStorage(storage?: Storage | null): Storage | null {
  if (storage !== undefined) {
    return storage;
  }
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function loadLabCompletedExperiments(
  storage?: Storage | null,
): ReadonlySet<LabExperimentId> {
  const targetStorage = resolveLabStorage(storage);
  if (!targetStorage) {
    return new Set();
  }
  try {
    const raw = targetStorage.getItem(LAB_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return new Set();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return new Set();
    }
    const valid = parsed.filter(
      (item): item is LabExperimentId =>
        typeof item === 'string' && VALID_LAB_EXPERIMENT_SET.has(item),
    );
    return new Set(valid);
  } catch {
    return new Set();
  }
}

function saveLabCompletedExperiments(
  completed: ReadonlySet<LabExperimentId>,
  storage?: Storage | null,
): void {
  const targetStorage = resolveLabStorage(storage);
  if (!targetStorage) {
    return;
  }
  try {
    targetStorage.setItem(
      LAB_PROGRESS_STORAGE_KEY,
      JSON.stringify(Array.from(completed)),
    );
  } catch {
    // Ignore storage quota or private-mode errors safely.
  }
}

export interface SalonStateContextValue {
  readonly state: ListenerState;
  readonly activeProfile: ListenerProfile;
  readonly setTheme: (theme: SalonTheme) => void;
  readonly toggleTheme: () => void;
  readonly setShowLaymanLayer: (show: boolean) => void;
  readonly toggleShowLaymanLayer: () => void;
  readonly setShowGuidanceTips: (show: boolean) => void;
  readonly toggleShowGuidanceTips: () => void;
  readonly setCuratorMode: (enabled: boolean) => void;
  readonly toggleCuratorMode: () => void;
  readonly selectProfile: (profileId: string) => void;
  readonly createCustomProfile: (name: string) => ListenerProfile | null;
  readonly isWorkListened: (workId: string) => boolean;
  readonly toggleWorkListened: (workId: string) => void;
  readonly markWorkAsListened: (workId: string) => void;
  readonly isWorkFavorite: (workId: string) => boolean;
  readonly toggleWorkFavorite: (workId: string) => void;
  readonly getFavoriteRecordingIdForWork: (workId: string) => string | null;
  readonly isRecordingFavorite: (recordingId: string) => boolean;
  readonly toggleDefaultRecordingForWork: (
    workId: string,
    recordingId: string,
  ) => void;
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
  readonly labCompletedExperiments: ReadonlySet<LabExperimentId>;
  readonly completeLabExperiment: (expId: LabExperimentId) => void;
  readonly cloudUser: CloudAuthUser | null;
  readonly cloudStatus: CloudSyncStatus;
  readonly cloudError: string | null;
  readonly signInWithGoogle: () => Promise<void>;
  readonly signOutFromCloud: () => Promise<void>;
  readonly clearCloudError: () => void;
  readonly activeView: SalonViewId;
  readonly selectedWorkId: string;
  readonly selectedRecordingId: string | null;
  readonly pendingSeekSec: number | null;
  readonly clearPendingSeek: () => void;
  readonly requestedPlayerTab: PlayerTabId | null;
  readonly clearRequestedPlayerTab: () => void;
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
  readonly canGoBack: boolean;
  readonly previousViewLabel: string;
  readonly goBack: () => void;
  readonly externalPauseSignal: number;
  readonly pauseBackgroundPlayerSignal: number;
  readonly requestPauseBackgroundPlayer: () => void;
}

const SalonStateContext = createContext<SalonStateContextValue | null>(null);

export interface SalonStateProviderProps {
  readonly children: ReactNode;
  readonly storage?: Storage | null;
  readonly cloudAdapter?: CloudSyncAdapter;
  readonly initialView?: SalonViewId;
  readonly initialWorkId?: string;
}

export function SalonStateProvider({
  children,
  storage,
  cloudAdapter,
  initialView = 'catalog',
  initialWorkId,
}: SalonStateProviderProps) {
  const defaultWork =
    (initialWorkId ? getWorkById(initialWorkId) : undefined) ?? SALON_WORKS[0];
  const fallbackWorkId = defaultWork?.id ?? 'bach-bwv582';
  const fallbackRecordingId = defaultWork?.recordings[0]?.id ?? null;

  const resolvedCloudAdapter = useMemo<CloudSyncAdapter>(() => {
    if (cloudAdapter) {
      return cloudAdapter;
    }
    if (import.meta.env.MODE === 'test') {
      return createNoopGuestCloudAdapter();
    }
    return defaultCloudAdapter;
  }, [cloudAdapter]);

  const [state, setState] = useState<ListenerState>(() =>
    loadListenerState(storage),
  );
  const stateRef = useRef<ListenerState>(state);
  stateRef.current = state;

  const [labCompletedExperiments, setLabCompletedExperiments] = useState<
    ReadonlySet<LabExperimentId>
  >(() => loadLabCompletedExperiments(storage));
  const labCompletedRef = useRef<ReadonlySet<LabExperimentId>>(
    labCompletedExperiments,
  );
  labCompletedRef.current = labCompletedExperiments;

  const [cloudUser, setCloudUser] = useState<CloudAuthUser | null>(null);
  const cloudUserRef = useRef<CloudAuthUser | null>(null);
  cloudUserRef.current = cloudUser;

  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>('guest');
  const [cloudError, setCloudError] = useState<string | null>(null);

  const cloudHydratedUidRef = useRef<string | null>(null);
  const cloudBoundProfileIdRef = useRef<string | null>(null);
  const lastSyncedPayloadJsonRef = useRef<string | null>(null);
  const hydrationGenerationRef = useRef<number>(0);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skipNextDebouncedSaveRef = useRef<boolean>(false);
  const isMountedRef = useRef<boolean>(true);

  const [initialHashRoute] = useState<SalonRoute | null>(() => {
    if (
      initialView !== 'catalog' ||
      initialWorkId ||
      typeof window === 'undefined'
    ) {
      return null;
    }
    return parseSalonHash(window.location.hash, {
      favoriteRecordingIds: getActiveProfile(state).favoriteRecordingIds,
    });
  });

  const [activeView, setActiveView] = useState<SalonViewId>(() =>
    initialHashRoute ? initialHashRoute.view : initialView,
  );
  const [selectedWorkId, setSelectedWorkId] = useState<string>(() =>
    initialHashRoute?.view === 'player'
      ? initialHashRoute.workId
      : fallbackWorkId,
  );
  const [selectedRecordingId, setSelectedRecordingId] = useState<string | null>(
    () => {
      if (initialHashRoute?.view === 'player') {
        const work = getWorkById(initialHashRoute.workId);
        const favRec = work
          ? getActiveProfile(state).favoriteRecordingIds.find((recId) =>
              work.recordings.some((rec) => rec.id === recId),
            )
          : undefined;
        return (
          initialHashRoute.recordingId ??
          favRec ??
          work?.recordings[0]?.id ??
          fallbackRecordingId
        );
      }
      return fallbackRecordingId;
    },
  );
  const [pendingSeekSec, setPendingSeekSec] = useState<number | null>(() =>
    initialHashRoute?.view === 'player' &&
    initialHashRoute.seekSec !== undefined
      ? initialHashRoute.seekSec
      : null,
  );
  const [requestedPlayerTab, setRequestedPlayerTab] =
    useState<PlayerTabId | null>(() =>
      initialHashRoute?.view === 'player' && initialHashRoute.tab
        ? initialHashRoute.tab
        : null,
    );
  const [knowledgeFocus, setKnowledgeFocus] = useState<KnowledgeFocus>(() =>
    initialHashRoute?.view === 'knowledge-graph'
      ? {
          pillarTab: initialHashRoute.pillarTab,
          entityId: initialHashRoute.entityId ?? null,
          ...(initialHashRoute.pillarTab === 'lineage' &&
          typeof initialHashRoute.presentationSlide === 'number' &&
          initialHashRoute.presentationSlide >= 1
            ? {
                presentationSlide: Math.floor(
                  initialHashRoute.presentationSlide,
                ),
              }
            : {}),
        }
      : {
          pillarTab: 'composers',
          entityId: null,
        },
  );
  const [libraryFocusId, setLibraryFocusId] = useState<string | null>(() =>
    initialHashRoute?.view === 'library'
      ? (initialHashRoute.itemId ?? null)
      : null,
  );
  const [libraryShelf, setLibraryShelf] = useState<LibraryShelfId>(() =>
    initialHashRoute?.view === 'library' ? initialHashRoute.shelf : 'all',
  );
  const [libraryQuery, setLibraryQuery] = useState<string>(() =>
    initialHashRoute?.view === 'library'
      ? (initialHashRoute.query ?? '')
      : '',
  );
  const [externalPauseSignal, setExternalPauseSignal] = useState<number>(0);

  const isFirstUrlSyncRef = useRef<boolean>(true);
  const lastAppliedUrlHashRef = useRef<string | null>(null);
  const previousRouteMetaRef = useRef<{
    view: SalonViewId;
    libraryShelf: LibraryShelfId;
    libraryFocusId: string | null;
    libraryQuery: string;
    knowledgePillarTab: KnowledgePillarTab;
    knowledgeEntityId: string | null;
    presentationSlide: number | null;
  }>({
    view: activeView,
    libraryShelf,
    libraryFocusId,
    libraryQuery,
    knowledgePillarTab: knowledgeFocus.pillarTab,
    knowledgeEntityId: knowledgeFocus.entityId ?? null,
    presentationSlide: knowledgeFocus.presentationSlide ?? null,
  });

  const currentRoute = useMemo<SalonRoute>(() => {
    switch (activeView) {
      case 'catalog':
        return { view: 'catalog' };
      case 'player':
        return {
          view: 'player',
          workId: selectedWorkId,
          ...(selectedRecordingId ? { recordingId: selectedRecordingId } : {}),
        };
      case 'knowledge-graph': {
        const normalizedSlide =
          knowledgeFocus.pillarTab === 'lineage' &&
          typeof knowledgeFocus.presentationSlide === 'number' &&
          Number.isFinite(knowledgeFocus.presentationSlide) &&
          Math.floor(knowledgeFocus.presentationSlide) >= 1
            ? Math.floor(knowledgeFocus.presentationSlide)
            : undefined;
        return {
          view: 'knowledge-graph',
          pillarTab: knowledgeFocus.pillarTab,
          entityId: knowledgeFocus.entityId ?? null,
          ...(normalizedSlide !== undefined
            ? { presentationSlide: normalizedSlide }
            : {}),
        };
      }
      case 'library':
        return {
          view: 'library',
          shelf: libraryShelf,
          itemId: libraryFocusId,
          ...(libraryQuery.trim().length > 0
            ? { query: libraryQuery.trim() }
            : {}),
        };
      case 'lab':
        return { view: 'lab' };
    }
  }, [
    activeView,
    selectedWorkId,
    selectedRecordingId,
    knowledgeFocus.pillarTab,
    knowledgeFocus.entityId,
    knowledgeFocus.presentationSlide,
    libraryShelf,
    libraryFocusId,
    libraryQuery,
  ]);

  const [navHistory, setNavHistory] = useState<readonly SalonRoute[]>([]);
  const previousTrackedRouteRef = useRef<SalonRoute | null>(null);
  const isPoppingHistoryRef = useRef<boolean>(false);

  const applyParsedRoute = useCallback(
    (route: SalonRoute) => {
      let resolvedPlayerRecordingId: string | null = null;
      if (route.view === 'player') {
        const resolvedWork = getWorkById(route.workId) ?? SALON_WORKS[0];
        if (resolvedWork) {
          const favRec = getActiveProfile(
            stateRef.current,
          ).favoriteRecordingIds.find((recId) =>
            resolvedWork.recordings.some((rec) => rec.id === recId),
          );
          resolvedPlayerRecordingId =
            route.recordingId ?? favRec ?? resolvedWork.recordings[0]?.id ?? null;
        }
      }
      const canonicalSyncedRoute: SalonRoute =
        route.view === 'player'
          ? {
              view: 'player',
              workId: route.workId,
              ...(resolvedPlayerRecordingId
                ? { recordingId: resolvedPlayerRecordingId }
                : {}),
            }
          : route;
      lastAppliedUrlHashRef.current = formatSalonHash(canonicalSyncedRoute);
      switch (route.view) {
        case 'catalog':
          setActiveView('catalog');
          break;
        case 'lab':
          setActiveView('lab');
          break;
        case 'player': {
          const resolvedWork = getWorkById(route.workId) ?? SALON_WORKS[0];
          if (resolvedWork) {
            setSelectedWorkId(resolvedWork.id);
            setSelectedRecordingId(resolvedPlayerRecordingId);
          }
          setPendingSeekSec(
            route.seekSec !== undefined ? route.seekSec : null,
          );
          setRequestedPlayerTab(route.tab ?? null);
          setActiveView('player');
          break;
        }
        case 'knowledge-graph':
          setKnowledgeFocus({
            pillarTab: route.pillarTab,
            entityId: route.entityId ?? null,
            ...(route.pillarTab === 'lineage' &&
            typeof route.presentationSlide === 'number' &&
            route.presentationSlide >= 1
              ? { presentationSlide: Math.floor(route.presentationSlide) }
              : {}),
          });
          setActiveView('knowledge-graph');
          break;
        case 'library':
          setLibraryShelf(route.shelf);
          setLibraryFocusId(route.itemId ?? null);
          setLibraryQuery(route.query ?? '');
          setActiveView('library');
          break;
      }
    },
    [],
  );

  // Sync URL -> state on browser hashchange / Back / Forward (preserving mounted PlayerView).
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const handleLocationChange = () => {
      const parsed =
        parseSalonHash(window.location.hash, {
          favoriteRecordingIds: getActiveProfile(stateRef.current)
            .favoriteRecordingIds,
        }) ?? {
        view: 'catalog',
      };
      const targetHash = formatSalonHash(parsed);
      isPoppingHistoryRef.current = true;
      setNavHistory((prevStack) => {
        const matchIndex = prevStack.findIndex(
          (entry) => formatSalonHash(entry) === targetHash,
        );
        return matchIndex >= 0 ? prevStack.slice(0, matchIndex) : prevStack;
      });
      applyParsedRoute(parsed);
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, [applyParsedRoute]);

  // Sync state -> URL & document.title (never including live playback time t= in history).
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = formatSalonDocumentTitle(currentRoute);
    }
    if (typeof window === 'undefined') {
      return;
    }

    const targetHash = formatSalonHash(currentRoute);
    const prevMeta = previousRouteMetaRef.current;
    const currentSlide =
      currentRoute.view === 'knowledge-graph' &&
      currentRoute.pillarTab === 'lineage' &&
      typeof currentRoute.presentationSlide === 'number' &&
      currentRoute.presentationSlide >= 1
        ? currentRoute.presentationSlide
        : null;
    previousRouteMetaRef.current = {
      view: activeView,
      libraryShelf,
      libraryFocusId,
      libraryQuery,
      knowledgePillarTab: knowledgeFocus.pillarTab,
      knowledgeEntityId: knowledgeFocus.entityId ?? null,
      presentationSlide: currentSlide,
    };

    if (lastAppliedUrlHashRef.current === targetHash) {
      lastAppliedUrlHashRef.current = null;
      if (window.location.hash && window.location.hash !== targetHash) {
        try {
          window.history.replaceState(null, '', targetHash);
        } catch {
          // Ignore restricted history API environments.
        }
      }
      isFirstUrlSyncRef.current = false;
      return;
    }
    lastAppliedUrlHashRef.current = null;

    if (isFirstUrlSyncRef.current) {
      isFirstUrlSyncRef.current = false;
      if (window.location.hash && window.location.hash !== targetHash) {
        try {
          window.history.replaceState(null, '', targetHash);
        } catch {
          // Ignore restricted history API environments.
        }
      }
      return;
    }

    if (window.location.hash === targetHash) {
      return;
    }

    const isLibraryQueryOnlyChange =
      activeView === 'library' &&
      prevMeta.view === 'library' &&
      prevMeta.libraryShelf === libraryShelf &&
      prevMeta.libraryFocusId === libraryFocusId &&
      prevMeta.libraryQuery !== libraryQuery;

    const isSamePresentationSlideTurn =
      prevMeta.view === 'knowledge-graph' &&
      activeView === 'knowledge-graph' &&
      prevMeta.knowledgePillarTab === 'lineage' &&
      knowledgeFocus.pillarTab === 'lineage' &&
      prevMeta.knowledgeEntityId === (knowledgeFocus.entityId ?? null) &&
      Boolean(prevMeta.presentationSlide) &&
      Boolean(currentSlide);

    try {
      if (isLibraryQueryOnlyChange || isSamePresentationSlideTurn) {
        window.history.replaceState(null, '', targetHash);
      } else {
        window.history.pushState(null, '', targetHash);
      }
    } catch {
      // Ignore restricted history API environments.
    }
  }, [
    currentRoute,
    activeView,
    libraryShelf,
    libraryFocusId,
    libraryQuery,
    knowledgeFocus.pillarTab,
    knowledgeFocus.entityId,
  ]);

  useEffect(() => {
    const prevRoute = previousTrackedRouteRef.current;
    previousTrackedRouteRef.current = currentRoute;

    if (!prevRoute) {
      return;
    }

    if (isPoppingHistoryRef.current) {
      isPoppingHistoryRef.current = false;
      return;
    }

    if (formatSalonHash(prevRoute) === formatSalonHash(currentRoute)) {
      return;
    }

    const isLibraryQueryOnly =
      prevRoute.view === 'library' &&
      currentRoute.view === 'library' &&
      prevRoute.shelf === currentRoute.shelf &&
      (prevRoute.itemId ?? null) === (currentRoute.itemId ?? null);

    const isSameWorkRecordingSwitch =
      prevRoute.view === 'player' &&
      currentRoute.view === 'player' &&
      prevRoute.workId === currentRoute.workId;

    const isSamePresentationSlideTurn =
      prevRoute.view === 'knowledge-graph' &&
      currentRoute.view === 'knowledge-graph' &&
      prevRoute.pillarTab === 'lineage' &&
      currentRoute.pillarTab === 'lineage' &&
      (prevRoute.entityId ?? null) === (currentRoute.entityId ?? null) &&
      Boolean(prevRoute.presentationSlide) &&
      Boolean(currentRoute.presentationSlide);

    if (
      isLibraryQueryOnly ||
      isSameWorkRecordingSwitch ||
      isSamePresentationSlideTurn
    ) {
      return;
    }

    setNavHistory((prevStack) => {
      const top = prevStack[prevStack.length - 1];
      if (top && formatSalonHash(top) === formatSalonHash(prevRoute)) {
        return prevStack;
      }
      const next = [...prevStack, prevRoute];
      return next.length > 30 ? next.slice(next.length - 30) : next;
    });
  }, [currentRoute]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = state.theme;
    }
  }, [state.theme]);

  // Subscribe to Firebase Auth state and hydrate/merge private /users/{uid} doc safely.
  useEffect(() => {
    isMountedRef.current = true;
    const unsubscribe = resolvedCloudAdapter.subscribeAuthState((user) => {
      hydrationGenerationRef.current += 1;
      const currentGen = hydrationGenerationRef.current;

      if (saveTimerRef.current !== null) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }

      if (!user) {
        cloudHydratedUidRef.current = null;
        cloudBoundProfileIdRef.current = null;
        lastSyncedPayloadJsonRef.current = null;
        cloudUserRef.current = null;
        setCloudUser(null);
        setCloudStatus('guest');
        return;
      }

      cloudHydratedUidRef.current = null;
      cloudBoundProfileIdRef.current = null;
      lastSyncedPayloadJsonRef.current = null;
      cloudUserRef.current = user;
      setCloudUser(user);
      setCloudStatus('syncing');
      setCloudError(null);

      void (async () => {
        try {
          const cloudDoc = await resolvedCloudAdapter.loadUserProfile(user.uid);
          if (
            !isMountedRef.current ||
            hydrationGenerationRef.current !== currentGen
          ) {
            return;
          }

          const merged = mergeLocalAndCloudSalonData(
            stateRef.current,
            Array.from(labCompletedRef.current),
            cloudDoc,
          );
          const nextLabSet: ReadonlySet<LabExperimentId> = new Set(
            merged.nextLabCompleted,
          );
          const boundProfileId = merged.nextState.activeProfileId;

          stateRef.current = merged.nextState;
          saveListenerState(merged.nextState, storage);
          labCompletedRef.current = nextLabSet;
          saveLabCompletedExperiments(nextLabSet, storage);

          const docToSave = buildCloudUserProfileDoc(
            merged.nextState,
            merged.nextLabCompleted,
            {
              displayName: user.displayName,
              photoURL: user.photoURL,
            },
            undefined,
            boundProfileId,
          );

          skipNextDebouncedSaveRef.current = true;
          cloudHydratedUidRef.current = user.uid;
          cloudBoundProfileIdRef.current = boundProfileId;
          lastSyncedPayloadJsonRef.current = serializeCloudDocForDiff(docToSave);
          setState(merged.nextState);
          setLabCompletedExperiments(nextLabSet);

          await resolvedCloudAdapter.saveUserProfile(user.uid, docToSave);

          if (
            !isMountedRef.current ||
            hydrationGenerationRef.current !== currentGen
          ) {
            return;
          }
          setCloudStatus('synced');
        } catch (error) {
          if (
            !isMountedRef.current ||
            hydrationGenerationRef.current !== currentGen
          ) {
            return;
          }
          lastSyncedPayloadJsonRef.current = null;
          setCloudStatus('error');
          setCloudError(mapCloudErrorMessage(error));
        }
      })();
    });

    return () => {
      isMountedRef.current = false;
      hydrationGenerationRef.current += 1;
      if (saveTimerRef.current !== null) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      unsubscribe();
    };
  }, [resolvedCloudAdapter, storage]);

  // Debounced cloud sync whenever bound profile, display preferences, or Sound Lab progress changes after hydration.
  useEffect(() => {
    const boundProfileId = cloudBoundProfileIdRef.current;
    if (
      !cloudUser ||
      cloudHydratedUidRef.current !== cloudUser.uid ||
      !boundProfileId
    ) {
      return;
    }
    if (skipNextDebouncedSaveRef.current) {
      skipNextDebouncedSaveRef.current = false;
      return;
    }
    if (!stateRef.current.profiles.some((p) => p.id === boundProfileId)) {
      return;
    }

    const identity = {
      displayName: cloudUser.displayName,
      photoURL: cloudUser.photoURL,
    };
    const previewDoc = buildCloudUserProfileDoc(
      stateRef.current,
      Array.from(labCompletedRef.current),
      identity,
      undefined,
      boundProfileId,
    );
    if (
      serializeCloudDocForDiff(previewDoc) === lastSyncedPayloadJsonRef.current
    ) {
      return;
    }

    if (saveTimerRef.current !== null) {
      clearTimeout(saveTimerRef.current);
    }

    const targetUid = cloudUser.uid;
    const currentGen = hydrationGenerationRef.current;

    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      if (
        !isMountedRef.current ||
        cloudHydratedUidRef.current !== targetUid ||
        cloudBoundProfileIdRef.current !== boundProfileId ||
        hydrationGenerationRef.current !== currentGen ||
        !stateRef.current.profiles.some((p) => p.id === boundProfileId)
      ) {
        return;
      }

      const docToSave = buildCloudUserProfileDoc(
        stateRef.current,
        Array.from(labCompletedRef.current),
        identity,
        undefined,
        boundProfileId,
      );
      const nextDiffKey = serializeCloudDocForDiff(docToSave);
      if (nextDiffKey === lastSyncedPayloadJsonRef.current) {
        return;
      }

      setCloudStatus('syncing');

      void resolvedCloudAdapter
        .saveUserProfile(targetUid, docToSave)
        .then(() => {
          if (
            isMountedRef.current &&
            cloudHydratedUidRef.current === targetUid &&
            hydrationGenerationRef.current === currentGen
          ) {
            lastSyncedPayloadJsonRef.current = nextDiffKey;
            setCloudStatus('synced');
            setCloudError(null);
          }
        })
        .catch((error: unknown) => {
          if (
            isMountedRef.current &&
            cloudHydratedUidRef.current === targetUid &&
            hydrationGenerationRef.current === currentGen
          ) {
            setCloudStatus('error');
            setCloudError(mapCloudErrorMessage(error));
          }
        });
    }, CLOUD_SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimerRef.current !== null) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, [state, labCompletedExperiments, cloudUser, resolvedCloudAdapter]);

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

  const completeLabExperiment = useCallback(
    (expId: LabExperimentId) => {
      const prev = labCompletedRef.current;
      if (prev.has(expId) || !VALID_LAB_EXPERIMENT_SET.has(expId)) {
        return;
      }
      const next = new Set(prev);
      next.add(expId);
      labCompletedRef.current = next;
      saveLabCompletedExperiments(next, storage);
      setLabCompletedExperiments(next);
    },
    [storage],
  );

  const signInWithGoogle = useCallback(async () => {
    setCloudError(null);
    setCloudStatus('signing-in');
    try {
      await resolvedCloudAdapter.signInWithGoogle();
    } catch (error) {
      if (isMountedRef.current) {
        setCloudStatus(cloudUserRef.current ? 'synced' : 'guest');
        setCloudError(mapCloudErrorMessage(error));
      }
    }
  }, [resolvedCloudAdapter]);

  const signOutFromCloud = useCallback(async () => {
    setCloudError(null);
    const hadPendingSave = saveTimerRef.current !== null;
    if (saveTimerRef.current !== null) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    const currentUser = cloudUserRef.current;
    const hydratedUid = cloudHydratedUidRef.current;
    const boundProfileId = cloudBoundProfileIdRef.current;

    // Invalidate any in-flight hydration or debounced save immediately before awaiting sign-out.
    hydrationGenerationRef.current += 1;
    cloudHydratedUidRef.current = null;
    cloudBoundProfileIdRef.current = null;
    lastSyncedPayloadJsonRef.current = null;

    if (
      hadPendingSave &&
      currentUser &&
      hydratedUid === currentUser.uid &&
      boundProfileId &&
      stateRef.current.profiles.some((p) => p.id === boundProfileId)
    ) {
      const flushDoc = buildCloudUserProfileDoc(
        stateRef.current,
        Array.from(labCompletedRef.current),
        {
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
        },
        undefined,
        boundProfileId,
      );
      try {
        await resolvedCloudAdapter.saveUserProfile(currentUser.uid, flushDoc);
      } catch {
        // Never block sign-out if a final flush fails.
      }
    }

    try {
      await resolvedCloudAdapter.signOut();
      if (isMountedRef.current) {
        cloudUserRef.current = null;
        setCloudUser(null);
        setCloudStatus('guest');
      }
    } catch (error) {
      if (isMountedRef.current) {
        setCloudError(mapCloudErrorMessage(error));
        setCloudStatus('error');
      }
    }
  }, [resolvedCloudAdapter]);

  const clearCloudError = useCallback(() => {
    setCloudError(null);
  }, []);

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

  const setShowGuidanceTips = useCallback(
    (show: boolean) => {
      commitState((prev) => setShowGuidanceTipsPure(prev, show));
    },
    [commitState],
  );

  const toggleShowGuidanceTips = useCallback(() => {
    commitState((prev) =>
      setShowGuidanceTipsPure(prev, !prev.showGuidanceTips),
    );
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

  const isWorkFavorite = useCallback(
    (workId: string): boolean => activeProfile.favoriteWorkIds.includes(workId),
    [activeProfile],
  );

  const toggleWorkFavorite = useCallback(
    (workId: string) => {
      commitState((prev) => toggleFavoriteWork(prev, workId));
    },
    [commitState],
  );

  const getFavoriteRecordingIdForWork = useCallback(
    (workId: string): string | null => {
      const work = getWorkById(workId);
      if (!work) {
        return null;
      }
      const matched = activeProfile.favoriteRecordingIds.find((recId) =>
        work.recordings.some((rec) => rec.id === recId),
      );
      return matched ?? null;
    },
    [activeProfile],
  );

  const isRecordingFavorite = useCallback(
    (recordingId: string): boolean =>
      activeProfile.favoriteRecordingIds.includes(recordingId),
    [activeProfile],
  );

  const toggleDefaultRecordingForWork = useCallback(
    (workId: string, recordingId: string) => {
      const work = getWorkById(workId);
      if (!work) {
        return;
      }
      const workRecordingIds = work.recordings.map((rec) => rec.id);
      commitState((prev) =>
        toggleExclusiveFavoriteRecording(prev, recordingId, workRecordingIds),
      );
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

  const clearRequestedPlayerTab = useCallback(() => {
    setRequestedPlayerTab(null);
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
        const currentProfile = getActiveProfile(stateRef.current);
        const preferredRecId =
          currentProfile.favoriteRecordingIds.find((recId) =>
            resolvedWork.recordings.some((rec) => rec.id === recId),
          ) ?? null;
        setSelectedRecordingId((prevRecordingId) => {
          const belongsToWork = resolvedWork.recordings.some(
            (rec) => rec.id === prevRecordingId,
          );
          if (belongsToWork) {
            return prevRecordingId;
          }
          return preferredRecId ?? resolvedWork.recordings[0]?.id ?? null;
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

      if (options?.tab) {
        setRequestedPlayerTab(options.tab);
      } else {
        setRequestedPlayerTab(null);
      }

      setActiveView('player');
    },
    [],
  );

  const openKnowledgeGraph = useCallback(
    (options?: OpenKnowledgeGraphOptions) => {
      if (
        options?.pillarTab ||
        options?.entityId !== undefined ||
        options?.presentationSlide !== undefined
      ) {
        setKnowledgeFocus((prev) => {
          const nextPillarTab = options.pillarTab ?? prev.pillarTab;
          const nextEntityId =
            options.entityId !== undefined
              ? options.entityId || null
              : prev.entityId;
          const nextSlide =
            nextPillarTab === 'lineage' &&
            typeof options.presentationSlide === 'number' &&
            Number.isFinite(options.presentationSlide) &&
            Math.floor(options.presentationSlide) >= 1
              ? Math.floor(options.presentationSlide)
              : undefined;

          return {
            pillarTab: nextPillarTab,
            entityId: nextEntityId,
            ...(nextSlide !== undefined
              ? { presentationSlide: nextSlide }
              : {}),
          };
        });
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

  const canGoBack = navHistory.length > 0 || activeView !== 'catalog';

  const previousViewLabel = useMemo(() => {
    const previous = navHistory[navHistory.length - 1];
    if (!previous) {
      return 'Vissza a művekhez';
    }
    switch (previous.view) {
      case 'catalog':
        return 'Vissza a művekhez';
      case 'player':
        return 'Vissza a Hallgatóterembe';
      case 'knowledge-graph':
        return previous.pillarTab === 'lineage' && previous.presentationSlide
          ? 'Vissza a Hatáslánc előadáshoz'
          : 'Vissza: Portrék és Fogalmak';
      case 'library':
        return 'Vissza a Könyvtárba';
      case 'lab':
        return 'Vissza a Hanglaborba';
    }
  }, [navHistory]);

  const goBack = useCallback(() => {
    const previous = navHistory[navHistory.length - 1];
    if (previous) {
      isPoppingHistoryRef.current = true;
      setNavHistory((prevStack) => prevStack.slice(0, -1));
      applyParsedRoute(previous);
      return;
    }
    if (activeView !== 'catalog') {
      isPoppingHistoryRef.current = true;
      setActiveView('catalog');
    }
  }, [activeView, applyParsedRoute, navHistory]);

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
      setShowGuidanceTips,
      toggleShowGuidanceTips,
      setCuratorMode,
      toggleCuratorMode,
      selectProfile,
      createCustomProfile,
      isWorkListened,
      toggleWorkListened,
      markWorkAsListened,
      isWorkFavorite,
      toggleWorkFavorite,
      getFavoriteRecordingIdForWork,
      isRecordingFavorite,
      toggleDefaultRecordingForWork,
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
      labCompletedExperiments,
      completeLabExperiment,
      cloudUser,
      cloudStatus,
      cloudError,
      signInWithGoogle,
      signOutFromCloud,
      clearCloudError,
      activeView,
      selectedWorkId,
      selectedRecordingId,
      pendingSeekSec,
      clearPendingSeek,
      requestedPlayerTab,
      clearRequestedPlayerTab,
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
      canGoBack,
      previousViewLabel,
      goBack,
      externalPauseSignal,
      pauseBackgroundPlayerSignal: externalPauseSignal,
      requestPauseBackgroundPlayer,
    }),
    [
      state,
      activeProfile,
      setTheme,
      toggleTheme,
      setShowLaymanLayer,
      toggleShowLaymanLayer,
      setShowGuidanceTips,
      toggleShowGuidanceTips,
      setCuratorMode,
      toggleCuratorMode,
      selectProfile,
      createCustomProfile,
      isWorkListened,
      toggleWorkListened,
      markWorkAsListened,
      isWorkFavorite,
      toggleWorkFavorite,
      getFavoriteRecordingIdForWork,
      isRecordingFavorite,
      toggleDefaultRecordingForWork,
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
      labCompletedExperiments,
      completeLabExperiment,
      cloudUser,
      cloudStatus,
      cloudError,
      signInWithGoogle,
      signOutFromCloud,
      clearCloudError,
      activeView,
      selectedWorkId,
      selectedRecordingId,
      pendingSeekSec,
      clearPendingSeek,
      requestedPlayerTab,
      clearRequestedPlayerTab,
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
      canGoBack,
      previousViewLabel,
      goBack,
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
