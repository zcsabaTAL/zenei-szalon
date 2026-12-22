import { useCallback, useMemo, useState } from 'react';
import { Library, RotateCcw } from 'lucide-react';
import { COMPOSERS, SALON_WORKS } from '../../data/salonCatalog';
import { filterCatalogWorks } from '../../services/catalogFilter';
import { useSalonState } from '../../state/SalonStateContext';
import {
  CatalogFilterBar,
  DEFAULT_CATALOG_FILTERS,
  type CatalogFilterValues,
} from './CatalogFilterBar';
import { WorkCard } from './WorkCard';

export function CatalogView() {
  const { activeProfile } = useSalonState();
  const [filters, setFilters] = useState<CatalogFilterValues>(
    DEFAULT_CATALOG_FILTERS,
  );

  const hasActiveFilters = useMemo(
    () =>
      filters.query.trim().length > 0 ||
      filters.composerId !== 'all' ||
      filters.era !== 'all' ||
      filters.genre !== 'all' ||
      filters.conceptId !== 'all' ||
      filters.performerId !== 'all' ||
      filters.listenedStatus !== 'all',
    [filters],
  );

  const filteredWorks = useMemo(
    () =>
      filterCatalogWorks(
        SALON_WORKS,
        {
          query: filters.query,
          composerId: filters.composerId,
          era: filters.era,
          genre: filters.genre,
          conceptId: filters.conceptId,
          performerId: filters.performerId,
          listenedStatus: filters.listenedStatus,
          listenedWorkIds: activeProfile.listenedWorkIds,
        },
        COMPOSERS,
      ),
    [filters, activeProfile.listenedWorkIds],
  );

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_CATALOG_FILTERS);
  }, []);

  return (
    <section
      data-testid="catalog-view"
      aria-labelledby="catalog-view-heading"
      className="catalog-view"
    >
      <div className="catalog-view__intro">
        <div className="catalog-view__heading-row">
          <Library
            size={22}
            aria-hidden="true"
            className="catalog-view__heading-icon"
          />
          <div>
            <h2 id="catalog-view-heading" className="catalog-view__title">
              Kanonikus műtár és zenetudományi katalógus
            </h2>
            <p className="catalog-view__lead">
              Fedezze fel a Zenei Szalon mesterműveit korszak, műfaj, formai
              fogalom, előadó vagy hallgatottsági állapot szerint.
            </p>
          </div>
        </div>

        <p
          data-testid="catalog-results-count"
          className="catalog-view__results-count tabular-nums"
          role="status"
          aria-live="polite"
        >
          Találatok: {filteredWorks.length} / {SALON_WORKS.length} mű
        </p>
      </div>

      <CatalogFilterBar
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {filteredWorks.length === 0 ? (
        <div
          data-testid="catalog-empty-state"
          className="catalog-empty-state"
          role="region"
          aria-label="Nincs találat"
        >
          <h3 className="catalog-empty-state__title">
            Nincs a szűrési feltételeknek megfelelő zenemű
          </h3>
          <p className="catalog-empty-state__desc">
            Próbáljon tágabb keresőszót választani, vagy állítsa vissza a
            kombinált szűrőket az alapértelmezett nézethez.
          </p>
          <button
            type="button"
            className="salon-btn salon-btn--primary"
            onClick={handleResetFilters}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>Szűrők visszaállítása</span>
          </button>
        </div>
      ) : (
        <div className="catalog-work-grid">
          {filteredWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      )}
    </section>
  );
}
