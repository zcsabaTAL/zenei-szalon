import { useId } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  COMPOSERS,
  ERA_LABELS,
  GENRE_LABELS,
  PERFORMERS,
} from '../../data/salonCatalog';
import { KNOWLEDGE_NODES } from '../../data/salonKnowledgeGraph';
import type { ListenedFilterStatus } from '../../types/listenerState';
import type { EraId, GenreId } from '../../types/musicology';

export interface CatalogFilterValues {
  readonly query: string;
  readonly composerId: string;
  readonly era: EraId | 'all';
  readonly genre: GenreId | 'all';
  readonly conceptId: string;
  readonly performerId: string;
  readonly listenedStatus: ListenedFilterStatus;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterValues = {
  query: '',
  composerId: 'all',
  era: 'all',
  genre: 'all',
  conceptId: 'all',
  performerId: 'all',
  listenedStatus: 'all',
};

export interface CatalogFilterBarProps {
  readonly filters: CatalogFilterValues;
  readonly onChange: (next: CatalogFilterValues) => void;
  readonly onReset: () => void;
  readonly hasActiveFilters: boolean;
}

const ERA_ENTRIES = Object.entries(ERA_LABELS) as readonly [EraId, string][];
const GENRE_ENTRIES = Object.entries(GENRE_LABELS) as readonly [
  GenreId,
  string,
][];

export function CatalogFilterBar({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
}: CatalogFilterBarProps) {
  const searchInputId = useId();
  const composerSelectId = useId();
  const eraSelectId = useId();
  const genreSelectId = useId();
  const conceptSelectId = useId();
  const performerSelectId = useId();
  const listenedSelectId = useId();

  return (
    <section
      className="catalog-filter-bar"
      aria-label="Műtár keresés és szűrők"
    >
      <div className="catalog-filter-bar__top-row">
        <div className="salon-field catalog-filter-bar__search-field">
          <label htmlFor={searchInputId} className="salon-field__label">
            Keresés cím, jegyzékszám, előadó vagy kulcsszó szerint
          </label>
          <div className="catalog-search-input-wrap">
            <Search
              size={18}
              aria-hidden="true"
              className="catalog-search-input-wrap__icon"
            />
            <input
              id={searchInputId}
              data-testid="catalog-search-input"
              type="search"
              className="salon-input catalog-search-input-wrap__input"
              placeholder="Pl. Passacaglia, Kleiber, fúga, BWV 582..."
              value={filters.query}
              onChange={(event) =>
                onChange({ ...filters, query: event.target.value })
              }
            />
          </div>
        </div>

        <div className="catalog-filter-bar__reset-wrap">
          <button
            type="button"
            data-testid="filter-reset-btn"
            data-active={String(hasActiveFilters)}
            className="salon-btn"
            onClick={onReset}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>Szűrők visszaállítása</span>
          </button>
        </div>
      </div>

      <div className="catalog-filter-bar__grid">
        <div className="salon-field">
          <label htmlFor={composerSelectId} className="salon-field__label">
            Zeneszerző
          </label>
          <select
            id={composerSelectId}
            data-testid="filter-composer"
            className="salon-select"
            value={filters.composerId}
            onChange={(event) =>
              onChange({ ...filters, composerId: event.target.value })
            }
          >
            <option value="all">Összes zeneszerző</option>
            {COMPOSERS.map((composer) => (
              <option key={composer.id} value={composer.id}>
                {composer.fullName}
              </option>
            ))}
          </select>
        </div>

        <div className="salon-field">
          <label htmlFor={eraSelectId} className="salon-field__label">
            Korszak
          </label>
          <select
            id={eraSelectId}
            data-testid="filter-era"
            className="salon-select"
            value={filters.era}
            onChange={(event) =>
              onChange({
                ...filters,
                era: event.target.value as EraId | 'all',
              })
            }
          >
            <option value="all">Összes korszak</option>
            {ERA_ENTRIES.map(([eraId, label]) => (
              <option key={eraId} value={eraId}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="salon-field">
          <label htmlFor={genreSelectId} className="salon-field__label">
            Műfaj
          </label>
          <select
            id={genreSelectId}
            data-testid="filter-genre"
            className="salon-select"
            value={filters.genre}
            onChange={(event) =>
              onChange({
                ...filters,
                genre: event.target.value as GenreId | 'all',
              })
            }
          >
            <option value="all">Összes műfaj</option>
            {GENRE_ENTRIES.map(([genreId, label]) => (
              <option key={genreId} value={genreId}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="salon-field">
          <label htmlFor={conceptSelectId} className="salon-field__label">
            Zenetudományi fogalom
          </label>
          <select
            id={conceptSelectId}
            data-testid="filter-concept"
            className="salon-select"
            value={filters.conceptId}
            onChange={(event) =>
              onChange({ ...filters, conceptId: event.target.value })
            }
          >
            <option value="all">Összes fogalom</option>
            {KNOWLEDGE_NODES.map((node) => (
              <option key={node.id} value={node.id}>
                {node.title}
              </option>
            ))}
          </select>
        </div>

        <div className="salon-field">
          <label htmlFor={performerSelectId} className="salon-field__label">
            Előadó
          </label>
          <select
            id={performerSelectId}
            data-testid="filter-performer"
            className="salon-select"
            value={filters.performerId}
            onChange={(event) =>
              onChange({ ...filters, performerId: event.target.value })
            }
          >
            <option value="all">Összes előadó</option>
            {PERFORMERS.map((performer) => (
              <option key={performer.id} value={performer.id}>
                {performer.name}
              </option>
            ))}
          </select>
        </div>

        <div className="salon-field">
          <label htmlFor={listenedSelectId} className="salon-field__label">
            Hallgatottsági állapot
          </label>
          <select
            id={listenedSelectId}
            data-testid="filter-listened-status"
            className="salon-select"
            value={filters.listenedStatus}
            onChange={(event) =>
              onChange({
                ...filters,
                listenedStatus: event.target.value as ListenedFilterStatus,
              })
            }
          >
            <option value="all">Összes</option>
            <option value="unlistened">Még nem hallgatott</option>
            <option value="listened">Már meghallgatott</option>
          </select>
        </div>
      </div>
    </section>
  );
}
