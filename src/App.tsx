import { CatalogView } from './components/catalog/CatalogView';
import { KnowledgeGraphView } from './components/knowledge/KnowledgeGraphView';
import { AppShell } from './components/layout/AppShell';
import { PlayerView } from './components/player/PlayerView';
import { SALON_WORKS, getWorkById } from './data/salonCatalog';
import type { PlayerControllerFactory } from './services/youtubePlayerAdapter';
import { SalonStateProvider, useSalonState } from './state/SalonStateContext';
import './styles/salon.css';
import './styles/player.css';
import './styles/knowledge.css';

export interface AppProps {
  readonly playerControllerFactory?: PlayerControllerFactory;
}

interface SalonWorkspaceProps {
  readonly playerControllerFactory?: PlayerControllerFactory;
}

function SalonWorkspace({ playerControllerFactory }: SalonWorkspaceProps) {
  const { activeView, selectedWorkId } = useSalonState();

  const selectedWork = getWorkById(selectedWorkId) ?? SALON_WORKS[0];

  return (
    <AppShell>
      {activeView === 'catalog' && <CatalogView />}

      {activeView === 'player' && selectedWork && (
        <PlayerView
          work={selectedWork}
          playerControllerFactory={playerControllerFactory}
        />
      )}

      {activeView === 'knowledge-graph' && <KnowledgeGraphView />}
    </AppShell>
  );
}

export function App({ playerControllerFactory }: AppProps = {}) {
  return (
    <SalonStateProvider>
      <SalonWorkspace playerControllerFactory={playerControllerFactory} />
    </SalonStateProvider>
  );
}

export default App;
