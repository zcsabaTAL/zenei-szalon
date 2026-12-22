import { useCallback, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Library,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { COMPOSERS, SALON_WORKS } from '../../data/salonCatalog';
import { filterCatalogWorks } from '../../services/catalogFilter';
import { useSalonState } from '../../state/SalonStateContext';
import { PortraitAvatar } from '../common/PortraitAvatar';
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
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.query.trim().length > 0) count += 1;
    if (filters.composerId !== 'all') count += 1;
    if (filters.era !== 'all') count += 1;
    if (filters.genre !== 'all') count += 1;
    if (filters.conceptId !== 'all') count += 1;
    if (filters.performerId !== 'all') count += 1;
    if (filters.listenedStatus !== 'all') count += 1;
    return count;
  }, [filters]);

  const hasActiveFilters = activeFilterCount > 0;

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

  const handleQuickFilterComposer = useCallback((composerId: string) => {
    setFilters((current) => ({
      ...current,
      composerId: current.composerId === composerId ? 'all' : composerId,
    }));
  }, []);

  return (
    <section
      data-testid="catalog-view"
      aria-labelledby="catalog-view-heading"
      className="catalog-view"
    >
      <section
        data-testid="salon-how-to-guide"
        className="salon-how-to-guide"
        aria-labelledby="salon-how-to-heading"
      >
        <h2 id="salon-how-to-heading" className="salon-how-to-guide__heading">
          Így használja a Szalont
        </h2>
        <ol className="salon-how-to-guide__steps">
          <li className="salon-how-to-guide__step">
            <span
              className="salon-how-to-guide__num tabular-nums"
              aria-hidden="true"
            >
              1
            </span>
            <div className="salon-how-to-guide__body">
              <strong className="salon-how-to-guide__step-title">
                Válasszon egy művet
              </strong>
              <p className="salon-how-to-guide__step-desc">
                Kattintson alább egy zeneszerző portréjára, vagy a műkártya
                „Hallgatás és elemzés indítása” gombjára.
              </p>
            </div>
          </li>
          <li className="salon-how-to-guide__step">
            <span
              className="salon-how-to-guide__num tabular-nums"
              aria-hidden="true"
            >
              2
            </span>
            <div className="salon-how-to-guide__body">
              <strong className="salon-how-to-guide__step-title">
                Indítsa el a felvételt
              </strong>
              <p className="salon-how-to-guide__step-desc">
                A Hallgatóteremben nyomja meg a lejátszást, és hallgassa végig a
                művet.
              </p>
            </div>
          </li>
          <li className="salon-how-to-guide__step">
            <span
              className="salon-how-to-guide__num tabular-nums"
              aria-hidden="true"
            >
              3
            </span>
            <div className="salon-how-to-guide__body">
              <strong className="salon-how-to-guide__step-title">
                Kövesse az élő elemzést
              </strong>
              <p className="salon-how-to-guide__step-desc">
                A zenével együtt frissül a magyarázat, és bármikor válthat másik
                előadóra.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <div className="catalog-controls-card">
        <div className="catalog-view__intro">
          <div className="catalog-view__heading-row">
            <Library
              size={22}
              aria-hidden="true"
              className="catalog-view__heading-icon"
            />
            <h2 id="catalog-view-heading" className="catalog-view__title">
              Művek választása zeneszerző szerint
            </h2>
          </div>

          <div className="catalog-controls-card__toolbar">
            <p
              data-testid="catalog-results-count"
              className="catalog-view__results-count tabular-nums"
              role="status"
              aria-live="polite"
            >
              Találatok: {filteredWorks.length} / {SALON_WORKS.length} mű
            </p>

            <button
              type="button"
              data-testid="catalog-filters-toggle-btn"
              className="salon-btn catalog-filters-toggle-btn"
              aria-expanded={isAdvancedFiltersOpen}
              aria-controls="catalog-advanced-filters"
              data-active={String(isAdvancedFiltersOpen || hasActiveFilters)}
              onClick={() => setIsAdvancedFiltersOpen((prev) => !prev)}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span>Keresés és részletes szűrés</span>
              {hasActiveFilters && (
                <span
                  data-testid="catalog-active-filters-badge"
                  className="catalog-filters-toggle__badge tabular-nums"
                >
                  {activeFilterCount}
                  <span className="sr-only"> aktív szűrő</span>
                </span>
              )}
              {isAdvancedFiltersOpen ? (
                <ChevronUp size={17} aria-hidden="true" />
              ) : (
                <ChevronDown size={17} aria-hidden="true" />
              )}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                data-testid="catalog-quick-reset-btn"
                className="salon-btn catalog-quick-reset-btn"
                onClick={handleResetFilters}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>Összes szűrő törlése</span>
              </button>
            )}
          </div>
        </div>

        <div
          data-testid="composer-quick-filter"
          className="composer-quick-filter"
          role="group"
          aria-label="Gyors szűrés zeneszerző szerint"
        >
          <button
            type="button"
            data-testid="composer-quick-filter-all"
            className="composer-quick-filter__btn composer-quick-filter__btn--all"
            aria-pressed={filters.composerId === 'all'}
            data-active={String(filters.composerId === 'all')}
            onClick={() =>
              setFilters((current) => ({ ...current, composerId: 'all' }))
            }
          >
            <span>Összes mű ({SALON_WORKS.length})</span>
          </button>

          {COMPOSERS.map((composer) => {
            const isSelected = filters.composerId === composer.id;
            return (
              <button
                key={composer.id}
                type="button"
                data-testid="composer-quick-filter-btn"
                data-composer-id={composer.id}
                className="composer-quick-filter__btn"
                aria-pressed={isSelected}
                data-active={String(isSelected)}
                onClick={() => handleQuickFilterComposer(composer.id)}
              >
                <PortraitAvatar
                  name={composer.fullName}
                  portrait={composer.portrait}
                  size="sm"
                />
                <span>{composer.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="catalog-advanced-filters" hidden={!isAdvancedFiltersOpen}>
        {isAdvancedFiltersOpen && (
          <CatalogFilterBar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        )}
      </div>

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
