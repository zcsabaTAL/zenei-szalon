import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  BookMarked,
  ChevronUp,
  Headphones,
  Network,
  Search,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  searchSalonGlobal,
  type GlobalSearchCategory,
  type GlobalSearchResultItem,
} from '../../services/globalSearch';
import { useSalonState } from '../../state/SalonStateContext';

function renderCategoryIcon(category: GlobalSearchCategory) {
  switch (category) {
    case 'works':
      return <Headphones size={15} aria-hidden="true" />;
    case 'composers':
      return <User size={15} aria-hidden="true" />;
    case 'concepts':
      return <Network size={15} aria-hidden="true" />;
    case 'performers':
      return <Users size={15} aria-hidden="true" />;
    case 'library':
      return <BookMarked size={15} aria-hidden="true" />;
  }
}

export interface GlobalSearchBarProps {
  readonly autoFocus?: boolean;
  readonly onCollapse?: () => void;
}

export function GlobalSearchBar({
  autoFocus = false,
  onCollapse,
}: GlobalSearchBarProps = {}) {
  const { openWorkInPlayer, openKnowledgeGraph, openLibrary } = useSalonState();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const response = useMemo(() => searchSalonGlobal(query), [query]);
  const showPanel = isOpen && response.normalizedQuery.length >= 2;

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (!showPanel) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showPanel]);

  const handleSelectResult = (item: GlobalSearchResultItem) => {
    setIsOpen(false);
    switch (item.category) {
      case 'works':
        openWorkInPlayer(item.targetId);
        return;
      case 'composers':
        openKnowledgeGraph({
          pillarTab: 'composers',
          entityId: item.targetId,
        });
        return;
      case 'concepts':
        openKnowledgeGraph({
          pillarTab: 'concepts',
          entityId: item.targetId,
        });
        return;
      case 'performers':
        openKnowledgeGraph({
          pillarTab: 'performers',
          entityId: item.targetId,
        });
        return;
      case 'library':
        openLibrary({
          shelf: item.libraryShelf ?? 'all',
          itemId: item.targetId,
          query: '',
        });
        return;
    }
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleCollapse = () => {
    setIsOpen(false);
    onCollapse?.();
  };

  return (
    <div ref={containerRef} className="global-search" role="search">
      <div className="global-search__bar-row">
        <div className="global-search__input-wrap">
          <Search
            size={18}
            aria-hidden="true"
            className="global-search__icon"
          />
          <input
            ref={inputRef}
            type="text"
            data-testid="global-search-input"
            className="salon-input global-search__input"
            aria-label="Globális keresés a Zenei Szalonban"
            aria-expanded={showPanel}
            aria-controls="global-search-results-panel"
            placeholder="Keresés műre, zeneszerzőre, fogalomra, előadóra vagy forrásra (pl. fúga, fríg, celesta, Merrick)..."
            value={query}
            onFocus={() => {
              if (query.trim().length >= 2) {
                setIsOpen(true);
              }
            }}
            onChange={(event) => {
              const nextValue = event.target.value;
              setQuery(nextValue);
              setIsOpen(nextValue.trim().length >= 2);
            }}
            onKeyDown={handleInputKeyDown}
          />
          {query.length > 0 && (
            <button
              type="button"
              data-testid="global-search-clear-btn"
              className="global-search__clear-btn"
              aria-label="Keresés törlése"
              onClick={handleClear}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        {onCollapse && (
          <button
            type="button"
            data-testid="global-search-collapse-btn"
            className="global-search__collapse-btn"
            aria-label="Keresősáv kicsinyítése"
            onClick={handleCollapse}
          >
            <ChevronUp size={16} aria-hidden="true" />
            <span className="global-search__collapse-label">Kicsinyítés</span>
          </button>
        )}
      </div>

      {showPanel && (
        <div
          id="global-search-results-panel"
          data-testid="global-search-results"
          className="global-search__panel"
          role="region"
          aria-label="Keresési találatok"
        >
          {response.totalCount === 0 ? (
            <p
              data-testid="global-search-empty"
              className="global-search__empty"
            >
              Nincs találat a(z) „{query.trim()}” kifejezésre. Próbálj egy
              másik fogalmat, szerzőt vagy műcímet!
            </p>
          ) : (
            <>
              <div className="global-search__summary">
                <span className="tabular-nums">
                  {response.totalCount} találat {response.groups.length}{' '}
                  kategóriában
                </span>
                <span className="global-search__hint">
                  Kattints bármelyik sorra a közvetlen ugráshoz
                </span>
              </div>
              <div className="global-search__groups">
                {response.groups.map((group) => (
                  <div
                    key={group.category}
                    data-testid={`global-search-group-${group.category}`}
                    className="global-search__group"
                  >
                    <div className="global-search__group-header">
                      {renderCategoryIcon(group.category)}
                      <span>{group.label}</span>
                      <span className="global-search__group-count tabular-nums">
                        {group.items.length}
                      </span>
                    </div>
                    <ul className="global-search__list">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            data-testid="global-search-result-item"
                            data-category={item.category}
                            data-item-id={item.targetId}
                            className="global-search__item-btn"
                            onClick={() => handleSelectResult(item)}
                          >
                            <span className="global-search__item-main">
                              <span className="global-search__item-title">
                                {item.title}
                              </span>
                              <span className="global-search__item-subtitle">
                                {item.subtitle}
                              </span>
                            </span>
                            <span className="salon-badge salon-badge--genre global-search__item-badge">
                              {item.badge}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
