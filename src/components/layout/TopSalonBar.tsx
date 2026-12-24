import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  AudioWaveform,
  BookMarked,
  Headphones,
  Library,
  Network,
  Search,
} from 'lucide-react';
import {
  useSalonState,
  type SalonViewId,
} from '../../state/SalonStateContext';
import { SalonLogo } from '../common/SalonLogo';
import { GlobalSearchBar } from './GlobalSearchBar';
import { ProfileMenu } from './ProfileMenu';

export interface TopSalonBarProps {
  readonly isSettingsOpen: boolean;
  readonly onToggleSettings: () => void;
  readonly profileTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function TopSalonBar({
  isSettingsOpen,
  onToggleSettings,
  profileTriggerRef,
}: TopSalonBarProps) {
  const {
    activeView,
    selectedWorkId,
    openCatalog,
    openWorkInPlayer,
    openKnowledgeGraph,
    openLibrary,
    openSoundLab,
  } = useSalonState();

  const [searchOverride, setSearchOverride] = useState<{
    readonly view: SalonViewId;
    readonly open: boolean;
  } | null>(null);
  const [justOpenedSearch, setJustOpenedSearch] = useState(false);
  const searchToggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setJustOpenedSearch(false);
  }, [activeView]);

  const isSearchOpen =
    searchOverride !== null && searchOverride.view === activeView
      ? searchOverride.open
      : activeView === 'catalog';

  const handleToggleSearch = () => {
    const nextOpen = !isSearchOpen;
    setSearchOverride({ view: activeView, open: nextOpen });
    setJustOpenedSearch(nextOpen);
  };

  const handleCollapseSearch = () => {
    setSearchOverride({ view: activeView, open: false });
    setJustOpenedSearch(false);
    requestAnimationFrame(() => {
      searchToggleRef.current?.focus();
    });
  };

  return (
    <header className="top-salon-bar">
      <div className="top-salon-bar__main-row">
        <h1 className="top-salon-bar__heading">
          <button
            type="button"
            data-testid="brand-home-btn"
            className="top-salon-bar__brand-btn"
            aria-label="Zenei Szalon főoldal megnyitása"
            onClick={openCatalog}
          >
            <SalonLogo className="top-salon-bar__logo" />
            <span className="top-salon-bar__title">Zenei Szalon</span>
          </button>
        </h1>

        <nav className="top-salon-bar__nav" aria-label="Fő navigáció">
          <button
            type="button"
            data-testid="nav-catalog"
            className="salon-nav-btn"
            data-active={String(activeView === 'catalog')}
            aria-current={activeView === 'catalog' ? 'page' : undefined}
            onClick={openCatalog}
          >
            <Library size={17} aria-hidden="true" />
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
            <Headphones size={17} aria-hidden="true" />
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
            <Network size={17} aria-hidden="true" />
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
            <BookMarked size={17} aria-hidden="true" />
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
            <AudioWaveform size={17} aria-hidden="true" />
            <span>5. Hanglabor</span>
          </button>
        </nav>

        <div
          className="top-salon-bar__utilities"
          role="group"
          aria-label="Keresés, profil és beállítások"
        >
          <button
            ref={searchToggleRef}
            type="button"
            data-testid="global-search-toggle-btn"
            className="salon-utility-btn top-salon-bar__search-toggle"
            aria-expanded={isSearchOpen}
            aria-controls="global-search-panel"
            data-active={String(isSearchOpen)}
            onClick={handleToggleSearch}
          >
            <Search size={18} aria-hidden="true" />
            <span className="top-salon-bar__search-toggle-label">Keresés</span>
          </button>

          <ProfileMenu
            isSettingsOpen={isSettingsOpen}
            onToggleSettings={onToggleSettings}
            triggerRef={profileTriggerRef}
          />
        </div>
      </div>

      {isSearchOpen && (
        <div id="global-search-panel" className="top-salon-bar__search-row">
          <GlobalSearchBar
            autoFocus={justOpenedSearch}
            onCollapse={handleCollapseSearch}
          />
        </div>
      )}
    </header>
  );
}
