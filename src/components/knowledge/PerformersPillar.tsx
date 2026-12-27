import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Disc3,
  ExternalLink,
  Headphones,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  UserCheck,
  X,
} from 'lucide-react';
import {
  PERFORMERS,
  SALON_WORKS,
  getComposerById,
} from '../../data/salonCatalog';
import { normalizeGlobalSearchText } from '../../services/globalSearch';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import type {
  MusicalWork,
  PerformerProfile,
  Recording,
} from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import { ShareLinkButton } from '../common/ShareLinkButton';

type PerformerRoleFilter = 'all' | PerformerProfile['role'];

interface RoleFilterOption {
  readonly id: PerformerRoleFilter;
  readonly testId: string;
  readonly label: string;
}

const PERFORMER_ROLE_FILTERS: readonly RoleFilterOption[] = [
  { id: 'all', testId: 'performer-role-filter-all', label: 'Összes' },
  {
    id: 'karmester',
    testId: 'performer-role-filter-karmester',
    label: 'Karmester',
  },
  {
    id: 'zongoraművész',
    testId: 'performer-role-filter-zongoramuvesz',
    label: 'Zongoraművész',
  },
  {
    id: 'csembalóművész',
    testId: 'performer-role-filter-csembalomuvesz',
    label: 'Csembalóművész',
  },
  {
    id: 'lantművész',
    testId: 'performer-role-filter-lantmuvesz',
    label: 'Lantművész',
  },
  {
    id: 'régizenei előadó',
    testId: 'performer-role-filter-regizenei',
    label: 'Régizenei előadó',
  },
  {
    id: 'orgonaművész',
    testId: 'performer-role-filter-orgonamuvesz',
    label: 'Orgonaművész',
  },
  {
    id: 'tenor',
    testId: 'performer-role-filter-tenor',
    label: 'Tenor',
  },
  {
    id: 'szoprán',
    testId: 'performer-role-filter-szopran',
    label: 'Szoprán',
  },
  {
    id: 'hegedűművész',
    testId: 'performer-role-filter-hegedumuvesz',
    label: 'Hegedűművész',
  },
  {
    id: 'csellóművész',
    testId: 'performer-role-filter-csellomuvesz',
    label: 'Csellóművész',
  },
  {
    id: 'együttes',
    testId: 'performer-role-filter-egyuttes',
    label: 'Együttes',
  },
];

export interface PerformersPillarProps {
  readonly selectedPerformerId: string;
  readonly showLaymanLayer: boolean;
  readonly onSelectPerformer: (performerId: string) => void;
  readonly onOpenRecording: (workId: string, recordingId: string) => void;
}

interface PerformerRecordingItem {
  readonly work: MusicalWork;
  readonly recording: Recording;
}

function getRecordingsForPerformer(
  performerId: string,
): readonly PerformerRecordingItem[] {
  const items: PerformerRecordingItem[] = [];
  for (const work of SALON_WORKS) {
    for (const recording of work.recordings) {
      if (recording.performerIds.includes(performerId)) {
        items.push({ work, recording });
      }
    }
  }
  return items;
}

const RECORDING_COUNT_BY_PERFORMER = new Map<string, number>(
  PERFORMERS.map((performer) => [
    performer.id,
    getRecordingsForPerformer(performer.id).length,
  ]),
);

function matchesPerformerQuery(
  performer: PerformerProfile,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) {
    return true;
  }
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return true;
  }
  const haystack = normalizeGlobalSearchText(
    `${performer.name} ${performer.role} ${performer.activeTradition} ${performer.nationalityOrOrigin}`,
  );
  return tokens.every((token) => haystack.includes(token));
}

function formatPerformerYears(
  performer: Pick<PerformerProfile, 'birthYear' | 'deathYear' | 'foundingYear'>,
): string {
  if (performer.birthYear !== undefined) {
    return performer.deathYear
      ? `${performer.birthYear} - ${performer.deathYear}`
      : `szül. ${performer.birthYear}`;
  }
  if (performer.foundingYear !== undefined) {
    return `alapítva: ${performer.foundingYear}`;
  }
  return 'Kamarazenei / szimfonikus együttes';
}

export function PerformersPillar({
  selectedPerformerId,
  showLaymanLayer,
  onSelectPerformer,
  onOpenRecording,
}: PerformersPillarProps) {
  const [roleFilter, setRoleFilter] = useState<PerformerRoleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'ribbon' | 'list'>('ribbon');
  const [isFilterBarOpen, setIsFilterBarOpen] = useState(true);
  const previousSelectedIdRef = useRef(selectedPerformerId);
  const detailPanelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (previousSelectedIdRef.current === selectedPerformerId) {
      return;
    }
    previousSelectedIdRef.current = selectedPerformerId;

    const targetPerformer = PERFORMERS.find(
      (performer) => performer.id === selectedPerformerId,
    );
    if (!targetPerformer) {
      return;
    }
    setRoleFilter((currentFilter) =>
      currentFilter !== 'all' && targetPerformer.role !== currentFilter
        ? 'all'
        : currentFilter,
    );
    setSearchQuery((currentQuery) => {
      const normalized = normalizeGlobalSearchText(currentQuery);
      if (!normalized) {
        return currentQuery;
      }
      return matchesPerformerQuery(targetPerformer, normalized)
        ? currentQuery
        : '';
    });
  }, [selectedPerformerId]);

  const filteredPerformers = useMemo(() => {
    const byRole =
      roleFilter === 'all'
        ? PERFORMERS
        : PERFORMERS.filter((performer) => performer.role === roleFilter);
    const normalizedQuery = normalizeGlobalSearchText(searchQuery);
    if (!normalizedQuery) {
      return byRole;
    }
    return byRole.filter((performer) =>
      matchesPerformerQuery(performer, normalizedQuery),
    );
  }, [roleFilter, searchQuery]);

  const activePerformer =
    filteredPerformers.find(
      (performer) => performer.id === selectedPerformerId,
    ) ??
    filteredPerformers[0] ??
    PERFORMERS[0];

  const handleSelectRoleFilter = (nextRole: PerformerRoleFilter) => {
    setRoleFilter(nextRole);
    const byRole =
      nextRole === 'all'
        ? PERFORMERS
        : PERFORMERS.filter((performer) => performer.role === nextRole);
    const normalizedQuery = normalizeGlobalSearchText(searchQuery);
    const nextList = normalizedQuery
      ? byRole.filter((performer) =>
          matchesPerformerQuery(performer, normalizedQuery),
        )
      : byRole;
    const stillVisible = nextList.some(
      (performer) => performer.id === selectedPerformerId,
    );
    if (!stillVisible && nextList[0]) {
      previousSelectedIdRef.current = nextList[0].id;
      onSelectPerformer(nextList[0].id);
    }
  };

  const handleSearchChange = (nextValue: string) => {
    setSearchQuery(nextValue);
    const byRole =
      roleFilter === 'all'
        ? PERFORMERS
        : PERFORMERS.filter((performer) => performer.role === roleFilter);
    const normalizedQuery = normalizeGlobalSearchText(nextValue);
    const nextList = normalizedQuery
      ? byRole.filter((performer) =>
          matchesPerformerQuery(performer, normalizedQuery),
        )
      : byRole;
    const stillVisible = nextList.some(
      (performer) => performer.id === selectedPerformerId,
    );
    if (!stillVisible && nextList[0]) {
      previousSelectedIdRef.current = nextList[0].id;
      onSelectPerformer(nextList[0].id);
    }
  };

  if (!activePerformer) {
    return null;
  }

  const activeRecordings = getRecordingsForPerformer(activePerformer.id);
  const activeFilterCount =
    (roleFilter !== 'all' ? 1 : 0) + (searchQuery.trim().length > 0 ? 1 : 0);

  const handleSelectPerformerFromList = (performerId: string) => {
    previousSelectedIdRef.current = performerId;
    onSelectPerformer(performerId);
    detailPanelRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="knowledge-editorial-layout">
      <div className="knowledge-pillar-toolbar">
        <div className="knowledge-pillar-toolbar__header">
          <div className="knowledge-pillar-toolbar__left">
            <button
              type="button"
              data-testid="performers-filter-collapse-btn"
              className={`knowledge-filter-toggle-btn${activeFilterCount > 0 ? ' knowledge-filter-toggle-btn--active' : ''}`}
              aria-expanded={isFilterBarOpen}
              onClick={() => setIsFilterBarOpen((open) => !open)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>
                {isFilterBarOpen ? 'Elrejtés' : 'Kereső és szerepkörök'}
              </span>
              {activeFilterCount > 0 && (
                <span
                  className="knowledge-filter-badge tabular-nums"
                  aria-label={`${activeFilterCount} aktív szűrő`}
                >
                  {activeFilterCount}
                </span>
              )}
              {isFilterBarOpen ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ChevronDown size={15} aria-hidden="true" />
              )}
            </button>
            <span className="knowledge-pillar-toolbar__summary tabular-nums">
              {filteredPerformers.length} / {PERFORMERS.length} előadó
            </span>
          </div>

          <div
            className="knowledge-view-toggle"
            role="group"
            aria-label="Előadók megjelenítési módja"
          >
            <button
              type="button"
              data-testid="performers-view-ribbon-btn"
              className={`knowledge-view-toggle__btn${viewMode === 'ribbon' ? ' knowledge-view-toggle__btn--active' : ''}`}
              aria-pressed={viewMode === 'ribbon'}
              onClick={() => setViewMode('ribbon')}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              <span>Szalag</span>
            </button>
            <button
              type="button"
              data-testid="performers-view-list-btn"
              className={`knowledge-view-toggle__btn${viewMode === 'list' ? ' knowledge-view-toggle__btn--active' : ''}`}
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <List size={15} aria-hidden="true" />
              <span>Lista</span>
            </button>
          </div>
        </div>

        {isFilterBarOpen && (
          <div className="knowledge-pillar-toolbar__body">
            <div
              className="knowledge-subfilter-bar"
              role="group"
              aria-label="Előadók szűrése szerepkör szerint"
            >
              {PERFORMER_ROLE_FILTERS.map((option) => {
                const isActive = roleFilter === option.id;
                const count =
                  option.id === 'all'
                    ? PERFORMERS.length
                    : PERFORMERS.filter((p) => p.role === option.id).length;

                return (
                  <button
                    key={option.id}
                    type="button"
                    data-testid={option.testId}
                    className={`knowledge-subfilter-btn${isActive ? ' knowledge-subfilter-btn--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectRoleFilter(option.id)}
                  >
                    {option.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="knowledge-inline-filter">
              <Search
                size={16}
                aria-hidden="true"
                className="knowledge-inline-filter__icon"
              />
              <input
                type="text"
                data-testid="performers-filter-input"
                className="salon-input knowledge-inline-filter__input"
                aria-label="Előadók szűrése név vagy iskola szerint"
                placeholder="Előadó gyorskeresése (pl. Abbado, Richter, Harnoncourt)..."
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  data-testid="performers-filter-clear-btn"
                  className="knowledge-inline-filter__clear-btn"
                  aria-label="Előadókeresés törlése"
                  onClick={() => handleSearchChange('')}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {filteredPerformers.length === 0 ? (
        <div
          data-testid="performers-empty-state"
          className="knowledge-concepts-empty"
        >
          <p className="knowledge-concepts-empty__text">
            Nincs a keresésnek megfelelő karmester vagy előadó.
          </p>
          <button
            type="button"
            className="salon-btn"
            onClick={() => {
              setRoleFilter('all');
              setSearchQuery('');
            }}
          >
            Szűrés törlése
          </button>
        </div>
      ) : viewMode === 'ribbon' ? (
        <ScrollableRibbon
          id="performers"
          ariaLabel="Karmesterek és előadók listája"
          itemCount={filteredPerformers.length}
          trackClassName="knowledge-selector-ribbon knowledge-selector-ribbon--performers"
          role="region"
        >
          {filteredPerformers.map((performer) => {
            const isSelected = performer.id === activePerformer.id;

            return (
              <button
                key={performer.id}
                type="button"
                data-testid="performer-card"
                data-performer-id={performer.id}
                data-active={String(isSelected)}
                aria-pressed={isSelected}
                className={`knowledge-ribbon-btn${isSelected ? ' knowledge-ribbon-btn--active' : ''}`}
                onClick={() => {
                  previousSelectedIdRef.current = performer.id;
                  onSelectPerformer(performer.id);
                }}
              >
                <PortraitAvatar
                  name={performer.name}
                  portrait={performer.portrait}
                  size="sm"
                />
                <span className="knowledge-ribbon-btn__text">
                  <span className="knowledge-ribbon-btn__name">
                    {performer.name}
                  </span>
                  <span className="knowledge-ribbon-btn__meta">
                    {performer.role}
                  </span>
                </span>
              </button>
            );
          })}
        </ScrollableRibbon>
      ) : (
        <div className="knowledge-index-panel">
          <div
            data-testid="performers-index-list"
            className="knowledge-index-list"
            role="region"
            aria-label="Karmesterek és előadók indexlistája"
          >
            {filteredPerformers.map((performer) => {
              const isSelected = performer.id === activePerformer.id;
              const recCount =
                RECORDING_COUNT_BY_PERFORMER.get(performer.id) ?? 0;

              return (
                <button
                  key={performer.id}
                  type="button"
                  data-testid="performer-card"
                  data-performer-id={performer.id}
                  data-active={String(isSelected)}
                  aria-pressed={isSelected}
                  className={`knowledge-index-row${isSelected ? ' knowledge-index-row--active' : ''}`}
                  onClick={() => handleSelectPerformerFromList(performer.id)}
                >
                  <span className="knowledge-index-row__lead">
                    <PortraitAvatar
                      name={performer.name}
                      portrait={performer.portrait}
                      size="sm"
                    />
                    <span className="knowledge-index-row__text">
                      <span className="knowledge-index-row__title">
                        {performer.name}
                      </span>
                      <span className="knowledge-index-row__meta">
                        <span>{performer.nationalityOrOrigin}</span>
                      </span>
                    </span>
                  </span>
                  <span className="knowledge-index-row__badges">
                    <span className="knowledge-index-row__pillar">
                      {performer.role}
                    </span>
                    <span className="knowledge-index-row__count tabular-nums">
                      {recCount} felvétel
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <article
        ref={detailPanelRef}
        data-testid="performer-detail-panel"
        className="knowledge-detail-panel knowledge-detail-panel--full"
        aria-labelledby="performer-detail-heading"
      >
        <header className="knowledge-detail-panel__header knowledge-detail-panel__header--with-portrait">
          <div className="knowledge-detail-hero">
            <PortraitAvatar
              name={activePerformer.name}
              portrait={activePerformer.portrait}
              size="lg"
              variant="museum"
              showCaption
              className="knowledge-detail-hero__portrait"
            />
            <div className="knowledge-detail-hero__meta">
              <div className="knowledge-detail-panel__top-row">
                <div className="knowledge-detail-panel__badges">
                  <span className="salon-badge salon-badge--era">
                    {activePerformer.role}
                  </span>
                  <span className="salon-badge salon-badge--genre tabular-nums">
                    {formatPerformerYears(activePerformer)}
                  </span>
                </div>
                <ShareLinkButton
                  url={buildAbsoluteSalonUrl({
                    view: 'knowledge-graph',
                    pillarTab: 'performers',
                    entityId: activePerformer.id,
                  })}
                  testId="performer-share-link-btn"
                  ariaLabel={`Előadó linkjének másolása: ${activePerformer.name}`}
                />
              </div>
              <h3
                id="performer-detail-heading"
                className="knowledge-detail-panel__title"
              >
                {activePerformer.name}
              </h3>
              <p className="knowledge-detail-panel__tradition">
                <UserCheck size={16} aria-hidden="true" />
                <span>{activePerformer.activeTradition}</span>
              </p>
              <dl className="knowledge-bio-facts knowledge-bio-facts--compact">
                <div className="knowledge-bio-facts__item">
                  <dt>Származás</dt>
                  <dd>{activePerformer.nationalityOrOrigin}</dd>
                </div>
                <div className="knowledge-bio-facts__item">
                  <dt>
                    {activePerformer.role === 'együttes' ? 'Alapítás' : 'Életévek'}
                  </dt>
                  <dd className="tabular-nums">
                    {formatPerformerYears(activePerformer)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="knowledge-editorial-columns knowledge-editorial-columns--portrait">
          <div className="knowledge-editorial-columns__primary">
            <section className="knowledge-detail-section">
              <span className="knowledge-layer-label">Művészi portré</span>
              <p className="essay-prose knowledge-detail-prose knowledge-editorial-prose--wide">
                {activePerformer.artisticProfile}
              </p>
            </section>

            {showLaymanLayer && (
              <div
                data-testid="layman-callout"
                className="knowledge-layman-callout"
              >
                <div className="knowledge-layman-callout__header">
                  <BookOpen size={17} aria-hidden="true" />
                  <span>Közérthető megközelítés</span>
                </div>
                <p className="knowledge-layman-callout__text">
                  {activePerformer.laymanProfile}
                </p>
              </div>
            )}

            <section
              data-testid="performer-career-highlights"
              className="knowledge-detail-section"
            >
              <h4 className="knowledge-subheading">
                <Award size={16} aria-hidden="true" />
                <span>Pályafutás és művészi állomások</span>
              </h4>
              <ul className="knowledge-bullet-list">
                {activePerformer.careerHighlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside
            className="knowledge-editorial-columns__companion"
            aria-label="Felvételek az Interpretációs laborban"
          >
            <section className="knowledge-detail-section">
              <h4 className="knowledge-subheading">
                <Disc3 size={16} aria-hidden="true" />
                <span>Felvételei az Interpretációs laborban</span>
              </h4>
              <div className="knowledge-work-link-list">
                {activeRecordings.map(({ work, recording }) => {
                  const composer = getComposerById(work.composerId);

                  return (
                    <div
                      key={recording.id}
                      className="knowledge-work-link-card"
                    >
                      <div className="knowledge-work-link-card__info">
                        <div className="knowledge-work-link-card__meta">
                          <span className="salon-badge salon-badge--era tabular-nums">
                            {recording.recordingYear}
                          </span>
                          <span className="salon-badge salon-badge--genre">
                            {composer?.shortName ?? work.composerId}
                          </span>
                          <span className="knowledge-duration-meta tabular-nums">
                            <Clock size={14} aria-hidden="true" />
                            <span>
                              {formatTime(recording.totalDurationSec, {
                                padMinutes: true,
                              })}
                            </span>
                          </span>
                        </div>
                        <h5 className="knowledge-work-link-card__title">
                          {work.title}
                        </h5>
                        <p className="knowledge-work-link-card__venue">
                          {recording.ensembleOrInstrument} ·{' '}
                          {recording.labelOrVenue}
                        </p>
                        <p className="knowledge-work-link-card__context">
                          {recording.interpretationCharacter}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-testid="performer-open-recording-btn"
                        data-recording-id={recording.id}
                        className="salon-btn salon-btn--primary"
                        onClick={() => onOpenRecording(work.id, recording.id)}
                      >
                        <Headphones size={16} aria-hidden="true" />
                        <span>
                          Felvétel megnyitása az Interpretációs laborban
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>

        <footer
          data-testid="performer-wikipedia-attribution"
          className="knowledge-wiki-footer"
        >
          <div className="knowledge-wiki-footer__info">
            <Award size={16} aria-hidden="true" />
            <span>
              Életrajzi adatok forrása: Wikipédia (CC BY-SA 4.0)
            </span>
          </div>
          <div className="knowledge-wiki-footer__links">
            {activePerformer.wikipediaHuUrl && (
              <a
                href={activePerformer.wikipediaHuUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="performer-wikipedia-hu-link"
                className="knowledge-wiki-footer__link"
              >
                <span>Magyar Wikipédia</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {activePerformer.wikipediaUrl !== activePerformer.wikipediaHuUrl && (
              <a
                href={activePerformer.wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="performer-wikipedia-link"
                className="knowledge-wiki-footer__link"
              >
                <span>
                  {activePerformer.wikipediaUrl.includes('nl.wikipedia.org')
                    ? 'Holland Wikipédia'
                    : activePerformer.wikipediaUrl.includes('hu.wikipedia.org')
                      ? 'Magyar Wikipédia'
                      : 'Angol Wikipédia'}
                </span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </footer>
      </article>
    </div>
  );
}
