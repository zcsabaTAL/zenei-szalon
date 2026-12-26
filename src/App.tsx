import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CloudSyncAdapter } from './cloud/cloudService';
import { CatalogView } from './components/catalog/CatalogView';
import { AppShell } from './components/layout/AppShell';
import { PlayerView } from './components/player/PlayerView';
import { SALON_WORKS, getWorkById } from './data/salonCatalog';
import type { PlayerControllerFactory } from './services/youtubePlayerAdapter';
import { SalonStateProvider, useSalonState } from './state/SalonStateContext';
import './styles/salon.css';
import './styles/player.css';
import './styles/knowledge.css';
import './styles/lab.css';
import './styles/v35-favorites-and-perf.css';
import './styles/v37-visual-richness.css';
import './styles/v40-lineage-and-dossiers.css';

const KnowledgeGraphView = lazy(() =>
  import('./components/knowledge/KnowledgeGraphView').then((module) => ({
    default: module.KnowledgeGraphView,
  })),
);

const LibraryView = lazy(() =>
  import('./components/library/LibraryView').then((module) => ({
    default: module.LibraryView,
  })),
);

const SoundLabView = lazy(() =>
  import('./components/lab/SoundLabView').then((module) => ({
    default: module.SoundLabView,
  })),
);

function ViewLoadingFallback({ label }: { readonly label: string }) {
  return (
    <div
      data-testid="view-loading-fallback"
      className="salon-view-loading"
      role="status"
      aria-live="polite"
    >
      <span>{label}</span>
    </div>
  );
}

export interface AppProps {
  readonly playerControllerFactory?: PlayerControllerFactory;
  readonly cloudAdapter?: CloudSyncAdapter;
}

interface SalonWorkspaceProps {
  readonly playerControllerFactory?: PlayerControllerFactory;
}

function SalonWorkspace({ playerControllerFactory }: SalonWorkspaceProps) {
  const { activeView, selectedWorkId } = useSalonState();
  const [hasOpenedPlayer, setHasOpenedPlayer] = useState(
    () => activeView === 'player',
  );
  const [isMiniPlayerDismissed, setIsMiniPlayerDismissed] = useState(false);
  const isInitialMountRef = useRef(true);

  useEffect(() => {
    if (activeView === 'player') {
      setHasOpenedPlayer(true);
      setIsMiniPlayerDismissed(false);
    }
  }, [activeView]);

  useLayoutEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    const scrollToTop = () => {
      const rootEl =
        typeof document !== 'undefined' ? document.documentElement : null;
      const prevBehavior = rootEl ? rootEl.style.scrollBehavior : '';
      if (rootEl) {
        rootEl.style.scrollBehavior = 'auto';
      }
      if (
        typeof window !== 'undefined' &&
        typeof window.scrollTo === 'function'
      ) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
      }
      if (typeof document !== 'undefined') {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      if (rootEl) {
        rootEl.style.scrollBehavior = prevBehavior;
      }
    };

    scrollToTop();

    if (
      activeView === 'player' &&
      typeof window !== 'undefined' &&
      typeof window.requestAnimationFrame === 'function'
    ) {
      const rafId = window.requestAnimationFrame(scrollToTop);
      return () => {
        window.cancelAnimationFrame(rafId);
      };
    }

    return undefined;
  }, [activeView, selectedWorkId]);

  const selectedWork = getWorkById(selectedWorkId) ?? SALON_WORKS[0];
  const isPlayerMounted =
    (hasOpenedPlayer || activeView === 'player') && Boolean(selectedWork);
  const hasMiniPlayer =
    isPlayerMounted && activeView !== 'player' && !isMiniPlayerDismissed;

  return (
    <AppShell hasMiniPlayer={hasMiniPlayer}>
      {activeView === 'catalog' && <CatalogView />}

      {isPlayerMounted && selectedWork && (
        <PlayerView
          work={selectedWork}
          isVisible={activeView === 'player'}
          isMiniPlayerDismissed={isMiniPlayerDismissed}
          onDismissMiniPlayer={() => setIsMiniPlayerDismissed(true)}
          playerControllerFactory={playerControllerFactory}
        />
      )}

      {activeView === 'knowledge-graph' && (
        <Suspense
          fallback={
            <ViewLoadingFallback label="Portrék és Fogalmak betöltése..." />
          }
        >
          <KnowledgeGraphView />
        </Suspense>
      )}

      {activeView === 'library' && (
        <Suspense
          fallback={<ViewLoadingFallback label="Könyvtár betöltése..." />}
        >
          <LibraryView />
        </Suspense>
      )}

      {activeView === 'lab' && (
        <Suspense
          fallback={<ViewLoadingFallback label="Hanglabor betöltése..." />}
        >
          <SoundLabView />
        </Suspense>
      )}
    </AppShell>
  );
}

export function App({ playerControllerFactory, cloudAdapter }: AppProps = {}) {
  return (
    <SalonStateProvider cloudAdapter={cloudAdapter}>
      <SalonWorkspace playerControllerFactory={playerControllerFactory} />
    </SalonStateProvider>
  );
}

export default App;
