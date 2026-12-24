import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Library,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { COMPOSERS, SALON_WORKS } from '../../data/salonCatalog';
import { filterCatalogWorks } from '../../services/catalogFilter';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import {
  CatalogFilterBar,
  DEFAULT_CATALOG_FILTERS,
  type CatalogFilterValues,
} from './CatalogFilterBar';
import { WorkCard } from './WorkCard';
import { WorkDetailModal } from './WorkDetailModal';

export const CATALOG_GUIDE_DISMISSED_KEY = 'zenei-szalon:v1:guide-dismissed';

function readGuideDismissed(): boolean {
  try {
    return window.localStorage.getItem(CATALOG_GUIDE_DISMISSED_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeGuideDismissed(dismissed: boolean): void {
  try {
    if (dismissed) {
      window.localStorage.setItem(CATALOG_GUIDE_DISMISSED_KEY, 'true');
    } else {
      window.localStorage.removeItem(CATALOG_GUIDE_DISMISSED_KEY);
    }
  } catch {
    // Ignore storage errors in private browsing mode
  }
}

export function CatalogView() {
  const { state, activeProfile } = useSalonState();
  const [filters, setFilters] = useState<CatalogFilterValues>(
    DEFAULT_CATALOG_FILTERS,
  );
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [isGuideDismissed, setIsGuideDismissed] =
    useState<boolean>(readGuideDismissed);
  const [detailWorkId, setDetailWorkId] = useState<string | null>(null);
  const detailTriggerRef = useRef<HTMLButtonElement | null>(null);

  const detailWork = useMemo(
    () =>
      detailWorkId
        ? (SALON_WORKS.find((item) => item.id === detailWorkId) ?? null)
        : null,
    [detailWorkId],
  );

  const handleOpenDetails = useCallback(
    (work: MusicalWork, triggerEl: HTMLButtonElement | null) => {
      detailTriggerRef.current = triggerEl;
      setDetailWorkId(work.id);
    },
    [],
  );

  const handleCloseDetails = useCallback(() => {
    setDetailWorkId(null);
    const trigger = detailTriggerRef.current;
    detailTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      trigger.focus();
    }
  }, []);

  const handleDismissGuide = useCallback(() => {
    setIsGuideDismissed(true);
    writeGuideDismissed(true);
  }, []);

  const handleRestoreGuide = useCallback(() => {
    setIsGuideDismissed(false);
    writeGuideDismissed(false);
  }, []);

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
      {state.showGuidanceTips && !isGuideDismissed && (
        <section
          data-testid="catalog-guide"
          className="salon-how-to-guide"
          aria-labelledby="salon-how-to-heading"
        >
          <div className="salon-how-to-guide__header">
            <h2
              id="salon-how-to-heading"
              className="salon-how-to-guide__heading"
            >
              Így használd a Szalont
            </h2>
            <button
              type="button"
              data-testid="guide-dismiss-btn"
              className="salon-btn salon-how-to-guide__dismiss-btn"
              aria-label="Útmutató elrejtése"
              onClick={handleDismissGuide}
            >
              <X size={16} aria-hidden="true" />
              <span>Elrejtés</span>
            </button>
          </div>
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
                  Válassz egy művet
                </strong>
                <p className="salon-how-to-guide__step-desc">
                  Kattints egy mű borítóképére vagy a „Hallgatás” gombra, a
                  portrékkal pedig zeneszerzőre szűrhetsz.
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
                  Indítsd el a felvételt
                </strong>
                <p className="salon-how-to-guide__step-desc">
                  A Hallgatóteremben nyomd meg a lejátszást, és hallgasd végig a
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
                  Kövesd az élő elemzést
                </strong>
                <p className="salon-how-to-guide__step-desc">
                  A zenével együtt frissül a magyarázat, alul pedig válthatsz
                  másik előadóra vagy forrásokra.
                </p>
              </div>
            </li>
          </ol>
        </section>
      )}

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

            {state.showGuidanceTips && isGuideDismissed && (
              <button
                type="button"
                data-testid="guide-restore-btn"
                className="salon-btn catalog-guide-restore-btn"
                onClick={handleRestoreGuide}
              >
                <HelpCircle size={16} aria-hidden="true" />
                <span>Segítség megjelenítése</span>
              </button>
            )}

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

        <ScrollableRibbon
          id="catalog-composers"
          ariaLabel="Gyors szűrés zeneszerző szerint"
          itemCount={COMPOSERS.length}
          trackClassName="composer-quick-filter"
          trackTestId="composer-quick-filter"
          role="group"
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
        </ScrollableRibbon>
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
            Próbálj tágabb keresőszót választani, vagy állítsd vissza a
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
            <WorkCard
              key={work.id}
              work={work}
              onOpenDetails={handleOpenDetails}
            />
          ))}
        </div>
      )}

      <WorkDetailModal work={detailWork} onClose={handleCloseDetails} />
    </section>
  );
}
