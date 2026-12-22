import type { RefObject } from 'react';
import {
  AudioWaveform,
  BookMarked,
  BookOpen,
  Headphones,
  Library,
  Moon,
  Network,
  Settings,
  Sun,
} from 'lucide-react';
import { useSalonState } from '../../state/SalonStateContext';
import { GlobalSearchBar } from './GlobalSearchBar';

export interface TopSalonBarProps {
  readonly isSettingsOpen: boolean;
  readonly onToggleSettings: () => void;
  readonly settingsTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function TopSalonBar({
  isSettingsOpen,
  onToggleSettings,
  settingsTriggerRef,
}: TopSalonBarProps) {
  const {
    state,
    activeView,
    selectedWorkId,
    toggleTheme,
    toggleShowLaymanLayer,
    openCatalog,
    openWorkInPlayer,
    openKnowledgeGraph,
    openLibrary,
    openSoundLab,
  } = useSalonState();

  const isParchment = state.theme === 'parchment';

  return (
    <header className="top-salon-bar">
      <div className="top-salon-bar__brand">
        <span className="salon-kicker">
          Zenetudományi műhely és interpretációtár
        </span>
        <div className="top-salon-bar__title-row">
          <h1 className="top-salon-bar__title">Zenei Szalon</h1>
          <p className="top-salon-bar__subtitle">
            Kanonikus mesterművek kétrétegű elemzéssel és hitelesített felvételekkel
          </p>
        </div>
      </div>

      <div className="top-salon-bar__actions-row">
        <nav
          className="top-salon-bar__nav"
          aria-label="Fő navigáció"
        >
          <button
            type="button"
            data-testid="nav-catalog"
            className="salon-nav-btn"
            data-active={String(activeView === 'catalog')}
            aria-current={activeView === 'catalog' ? 'page' : undefined}
            onClick={openCatalog}
          >
            <Library size={18} aria-hidden="true" />
            <span>1. Művek</span>
          </button>

          <button
            type="button"
            data-testid="nav-player"
            className="salon-nav-btn"
            data-active={String(activeView === 'player')}
            aria-current={activeView === 'player' ? 'page' : undefined}
            onClick={() => openWorkInPlayer(selectedWorkId)}
          >
            <Headphones size={18} aria-hidden="true" />
            <span>2. Hallgatóterem</span>
          </button>

          <button
            type="button"
            data-testid="nav-knowledge-graph"
            className="salon-nav-btn"
            data-active={String(activeView === 'knowledge-graph')}
            aria-current={activeView === 'knowledge-graph' ? 'page' : undefined}
            onClick={() => openKnowledgeGraph()}
          >
            <Network size={18} aria-hidden="true" />
            <span>3. Portrék és Fogalmak</span>
          </button>

          <button
            type="button"
            data-testid="nav-library"
            className="salon-nav-btn"
            data-active={String(activeView === 'library')}
            aria-current={activeView === 'library' ? 'page' : undefined}
            onClick={() => openLibrary()}
          >
            <BookMarked size={18} aria-hidden="true" />
            <span>4. Könyvtár</span>
          </button>

          <button
            type="button"
            data-testid="nav-lab"
            className="salon-nav-btn"
            data-active={String(activeView === 'lab')}
            aria-current={activeView === 'lab' ? 'page' : undefined}
            onClick={openSoundLab}
          >
            <AudioWaveform size={18} aria-hidden="true" />
            <span>5. Hanglabor</span>
          </button>
        </nav>

        <div className="top-salon-bar__utilities" role="group" aria-label="Olvasási és megjelenítési beállítások">
          <button
            type="button"
            data-testid="layman-layer-toggle"
            className="salon-utility-btn"
            aria-pressed={state.showLaymanLayer}
            data-active={String(state.showLaymanLayer)}
            onClick={toggleShowLaymanLayer}
          >
            <BookOpen size={18} aria-hidden="true" />
            <span>Közérthető magyarázat</span>
            <span className="salon-toggle-pill">
              {state.showLaymanLayer ? 'BE' : 'KI'}
            </span>
          </button>

          <button
            type="button"
            data-testid="theme-toggle"
            className="salon-utility-btn"
            onClick={toggleTheme}
          >
            {isParchment ? (
              <>
                <Moon size={18} aria-hidden="true" />
                <span>Sötét szalon</span>
              </>
            ) : (
              <>
                <Sun size={18} aria-hidden="true" />
                <span>Meleg pergamen</span>
              </>
            )}
          </button>

          <button
            ref={settingsTriggerRef}
            type="button"
            data-testid="settings-toggle-btn"
            className="salon-utility-btn salon-utility-btn--discreet"
            aria-expanded={isSettingsOpen}
            aria-haspopup="dialog"
            aria-controls="salon-settings-drawer"
            onClick={onToggleSettings}
          >
            <Settings size={18} aria-hidden="true" />
            <span>Beállítások</span>
          </button>
        </div>
      </div>

      <div className="top-salon-bar__search-row">
        <GlobalSearchBar />
      </div>
    </header>
  );
}
