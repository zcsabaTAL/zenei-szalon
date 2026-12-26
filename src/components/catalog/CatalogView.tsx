import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  HelpCircle,
  History,
  Library,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { LINEAGE_THREADS } from '../../data/lineageThreads';
import {
  COMPOSERS,
  SALON_WORKS,
  getComposerById,
} from '../../data/salonCatalog';
import { getWorkVisualMedia } from '../../data/visualMedia';
import {
  ERA_CHRONOLOGICAL_ORDER,
  ERA_SHORT_LABELS,
  countWorksByEra,
  findLatestResumeSession,
  getFeaturedCatalogLineages,
} from '../../services/catalogDiscovery';
import {
  filterCatalogWorks,
  type CatalogSortOrder,
} from '../../services/catalogFilter';
import { useSalonState } from '../../state/SalonStateContext';
import type { EraId, MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import {
  CatalogFilterBar,
  DEFAULT_CATALOG_FILTERS,
  type CatalogFilterValues,
} from './CatalogFilterBar';
import { WorkCard } from './WorkCard';
import { WorkDetailModal } from './WorkDetailModal';
import '../../styles/v34-curated-discovery.css';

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
  const { state, activeProfile, openWorkInPlayer, openKnowledgeGraph } =
    useSalonState();
  const sortSelectId = useId();
  const [filters, setFilters] = useState<CatalogFilterValues>(
    DEFAULT_CATALOG_FILTERS,
  );
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortBy, setSortBy] = useState<CatalogSortOrder>('chronological');
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [isGuideDismissed, setIsGuideDismissed] =
    useState<boolean>(readGuideDismissed);
  const [detailWorkId, setDetailWorkId] = useState<string | null>(null);
  const [resumeCoverFailed, setResumeCoverFailed] = useState(false);
  const [failedLineageCovers, setFailedLineageCovers] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const detailTriggerRef = useRef<HTMLButtonElement | null>(null);

  const eraWorkCounts = useMemo(() => countWorksByEra(SALON_WORKS), []);
  const featuredLineages = useMemo(() => getFeaturedCatalogLineages(), []);
  const latestResume = useMemo(
    () => findLatestResumeSession(activeProfile, SALON_WORKS),
    [activeProfile],
  );
  const resumeWorkId = latestResume?.work.id ?? null;

  useEffect(() => {
    setResumeCoverFailed(false);
  }, [resumeWorkId]);
  const resumeMedia = latestResume
    ? getWorkVisualMedia(latestResume.work.id)
    : undefined;
  const resumeComposer = latestResume
    ? getComposerById(latestResume.work.composerId)
    : undefined;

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

  const favoriteWorkCount = useMemo(() => {
    const validIds = new Set(SALON_WORKS.map((work) => work.id));
    return activeProfile.favoriteWorkIds.filter((id) => validIds.has(id))
      .length;
  }, [activeProfile.favoriteWorkIds]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (favoritesOnly) count += 1;
    if (filters.query.trim().length > 0) count += 1;
    if (filters.composerId !== 'all') count += 1;
    if (filters.era !== 'all') count += 1;
    if (filters.genre !== 'all') count += 1;
    if (filters.conceptId !== 'all') count += 1;
    if (filters.performerId !== 'all') count += 1;
    if (filters.listenedStatus !== 'all') count += 1;
    return count;
  }, [filters, favoritesOnly]);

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
          favoritesOnly,
          favoriteWorkIds: activeProfile.favoriteWorkIds,
          sortBy,
        },
        COMPOSERS,
      ),
    [
      filters,
      activeProfile.listenedWorkIds,
      favoritesOnly,
      activeProfile.favoriteWorkIds,
      sortBy,
    ],
  );

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_CATALOG_FILTERS);
    setFavoritesOnly(false);
    setSortBy('chronological');
  }, []);

  const handleQuickFilterEra = useCallback((era: EraId) => {
    setFilters((current) => ({
      ...current,
      era: current.era === era ? 'all' : era,
    }));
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

      {latestResume && (
        <section
          data-testid="catalog-resume-card"
          className="catalog-resume-card"
          aria-labelledby="catalog-resume-heading"
        >
          <div className="catalog-resume-card__media">
            {resumeMedia && !resumeCoverFailed && (
              <img
                src={resumeMedia.coverPath}
                alt={resumeMedia.coverAlt}
                loading="lazy"
                decoding="async"
                className="catalog-resume-card__thumb"
                style={{
                  objectPosition: resumeMedia.coverObjectPosition ?? 'center',
                }}
                onError={() => setResumeCoverFailed(true)}
              />
            )}
            <div className="catalog-resume-card__body">
              <span className="catalog-resume-card__kicker">
                <History size={14} aria-hidden="true" />
                <span>Folytasd a hallgatást</span>
              </span>
              <h2
                id="catalog-resume-heading"
                className="catalog-resume-card__title"
              >
                {resumeComposer ? `${resumeComposer.shortName}: ` : ''}
                {latestResume.work.shortTitle || latestResume.work.title}
              </h2>
              <p className="catalog-resume-card__meta tabular-nums">
                {latestResume.recording.performerSummary} ·{' '}
                {formatTime(latestResume.positionSec, { padMinutes: true })} /{' '}
                {formatTime(latestResume.durationSec, { padMinutes: true })} (
                {latestResume.progressPct}%)
              </p>
              <div
                className="catalog-resume-card__progress"
                aria-hidden="true"
              >
                <div
                  className="catalog-resume-card__progress-fill"
                  style={{ width: `${latestResume.progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="catalog-resume-card__actions">
            <button
              type="button"
              data-testid="catalog-resume-btn"
              className="salon-btn salon-btn--primary"
              onClick={() =>
                openWorkInPlayer(latestResume.work.id, {
                  recordingId: latestResume.recording.id,
                  seekSec: latestResume.positionSec,
                })
              }
            >
              <Play size={16} aria-hidden="true" />
              <span className="tabular-nums">
                Folytatás innen (
                {formatTime(latestResume.positionSec, { padMinutes: true })})
              </span>
            </button>
          </div>
        </section>
      )}

      <section
        data-testid="catalog-lineage-strip"
        className="catalog-lineage-strip"
        aria-labelledby="catalog-lineage-heading"
      >
        <div className="catalog-lineage-strip__header">
          <div className="catalog-lineage-strip__heading-group">
            <span className="catalog-lineage-strip__kicker">
              <Compass size={14} aria-hidden="true" />
              <span>Kurátori esti ösvények · 3400 év összefüggései</span>
            </span>
            <h2
              id="catalog-lineage-heading"
              className="catalog-lineage-strip__title"
            >
              Tematikus hatásláncok egyetlen kattintással
            </h2>
          </div>

          <button
            type="button"
            data-testid="catalog-all-lineages-btn"
            className="salon-btn catalog-lineage-strip__all-btn"
            onClick={() => openKnowledgeGraph({ pillarTab: 'lineage' })}
          >
            <span>Mind a {LINEAGE_THREADS.length} hatáslánc</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="catalog-lineage-strip__grid">
          {featuredLineages.map((thread) => {
            const seenStepWorks = new Set<string>();
            const triptychCovers: Array<{
              readonly workId: string;
              readonly coverPath: string;
              readonly objectPosition: string;
            }> = [];
            for (const step of thread.steps) {
              if (triptychCovers.length >= 3) break;
              if (!step.workId || seenStepWorks.has(step.workId)) continue;
              const media = getWorkVisualMedia(step.workId);
              if (media) {
                seenStepWorks.add(step.workId);
                triptychCovers.push({
                  workId: step.workId,
                  coverPath: media.coverPath,
                  objectPosition: media.coverObjectPosition ?? 'center',
                });
              }
            }

            return (
              <button
                key={thread.id}
                type="button"
                data-testid="catalog-lineage-card"
                data-lineage-id={thread.id}
                className={`catalog-lineage-card${triptychCovers.length > 0 ? ' catalog-lineage-card--with-triptych' : ''}`}
                onClick={() =>
                  openKnowledgeGraph({
                    pillarTab: 'lineage',
                    entityId: thread.id,
                  })
                }
              >
                {triptychCovers.length > 0 && (
                  <span
                    data-testid="catalog-lineage-triptych"
                    className="catalog-lineage-card__triptych"
                    aria-hidden="true"
                  >
                    {triptychCovers.map((item) => {
                      const coverKey = `${thread.id}:${item.workId}`;
                      return (
                        <span
                          key={coverKey}
                          className="catalog-lineage-card__triptych-cell"
                        >
                          {!failedLineageCovers[coverKey] && (
                            <img
                              src={item.coverPath}
                              alt=""
                              loading="lazy"
                              className="catalog-lineage-card__triptych-img"
                              style={{ objectPosition: item.objectPosition }}
                              onError={() =>
                                setFailedLineageCovers((prev) =>
                                  prev[coverKey]
                                    ? prev
                                    : { ...prev, [coverKey]: true },
                                )
                              }
                            />
                          )}
                        </span>
                      );
                    })}
                    <span className="catalog-lineage-card__triptych-vignette" />
                  </span>
                )}
                <span className="catalog-lineage-card__body">
                  <span className="catalog-lineage-card__meta-row tabular-nums">
                    <span>{thread.eraSpan}</span>
                    <span>{thread.steps.length} állomás</span>
                  </span>
                  <span className="catalog-lineage-card__title">
                    {thread.title}
                  </span>
                  <span className="catalog-lineage-card__cta">
                    <span>Ösvény megnyitása</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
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
              Művek választása korszak és zeneszerző szerint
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

            <div className="catalog-sort-control">
              <label
                htmlFor={sortSelectId}
                className="catalog-sort-control__label"
              >
                Rendezés
              </label>
              <select
                id={sortSelectId}
                data-testid="catalog-sort-select"
                className="salon-select catalog-sort-control__select"
                aria-label="Művek rendezése"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as CatalogSortOrder)
                }
              >
                <option value="chronological">
                  Időrendben (Kr. e. 1400 - 2026)
                </option>
                <option value="title">Cím szerint (A-Z)</option>
                <option value="duration-asc">Legrövidebb elöl</option>
                <option value="duration-desc">Leghosszabb elöl</option>
              </select>
            </div>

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

        <div className="catalog-era-section">
          <span className="catalog-era-section__label">
            7 korszak · Kr. e. 1400 - 2026
          </span>
          <div
            data-testid="era-quick-filter"
            className="era-quick-filter"
            role="group"
            aria-label="Gyors szűrés kedvencek és korszak szerint"
          >
            <button
              type="button"
              data-testid="favorites-quick-filter-btn"
              className="era-quick-filter__btn era-quick-filter__btn--favorites"
              aria-pressed={favoritesOnly}
              data-active={String(favoritesOnly)}
              onClick={() => setFavoritesOnly((prev) => !prev)}
            >
              <Star
                size={15}
                aria-hidden="true"
                className={`era-quick-filter__star${favoritesOnly ? ' favorite-star-icon--filled' : ''}`}
              />
              <span>Kedvencek</span>
              <span className="era-quick-filter__count tabular-nums">
                ({favoriteWorkCount})
              </span>
            </button>

            <button
              type="button"
              data-testid="era-quick-filter-all"
              className="era-quick-filter__btn"
              aria-pressed={!favoritesOnly && filters.era === 'all'}
              data-active={String(!favoritesOnly && filters.era === 'all')}
              onClick={() => {
                setFavoritesOnly(false);
                setFilters((current) => ({ ...current, era: 'all' }));
              }}
            >
              <span>Összes korszak</span>
              <span className="era-quick-filter__count tabular-nums">
                ({SALON_WORKS.length})
              </span>
            </button>

            {ERA_CHRONOLOGICAL_ORDER.map((eraId) => {
              const isSelected = filters.era === eraId;
              return (
                <button
                  key={eraId}
                  type="button"
                  data-testid="era-quick-filter-btn"
                  data-era-id={eraId}
                  className="era-quick-filter__btn"
                  aria-pressed={isSelected}
                  data-active={String(isSelected)}
                  onClick={() => handleQuickFilterEra(eraId)}
                >
                  <span>{ERA_SHORT_LABELS[eraId]}</span>
                  <span className="era-quick-filter__count tabular-nums">
                    ({eraWorkCounts[eraId]})
                  </span>
                </button>
              );
            })}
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
            {favoritesOnly && favoriteWorkCount === 0
              ? 'Még nincs kedvencnek jelölt műved'
              : 'Nincs a szűrési feltételeknek megfelelő zenemű'}
          </h3>
          <p className="catalog-empty-state__desc">
            {favoritesOnly && favoriteWorkCount === 0
              ? 'Kattints bármely mű csillag ikonjára, hogy összeállítsd a saját családi kedvenclistádat.'
              : 'Próbálj tágabb keresőszót választani, vagy állítsd vissza a kombinált szűrőket az alapértelmezett nézethez.'}
          </p>
          <button
            type="button"
            className="salon-btn salon-btn--primary"
            onClick={handleResetFilters}
          >
            <RotateCcw size={18} aria-hidden="true" />
            <span>
              {favoritesOnly && favoriteWorkCount === 0
                ? 'Összes mű megjelenítése'
                : 'Szűrők visszaállítása'}
            </span>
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
