import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Headphones,
  LayoutGrid,
  Library,
  List,
  Network,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CITATION_SOURCE_LINKS } from '../../data/librarySources';
import { SALON_WORKS, getWorkById } from '../../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import { normalizeGlobalSearchText } from '../../services/globalSearch';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import type { LiteratureCitation } from '../../types/musicology';
import { ShareLinkButton } from '../common/ShareLinkButton';

export interface LiteraturePillarProps {
  readonly focusedCitationId: string | null;
  readonly showLaymanLayer: boolean;
  readonly onSelectCitation: (citationId: string) => void;
  readonly onOpenWork: (workId: string) => void;
  readonly onOpenConcept: (conceptId: string) => void;
  readonly onOpenLibrary?: () => void;
  readonly onOpenPortals?: () => void;
}

const NODE_BY_ID = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));

const CITATION_COUNT_BY_WORK = new Map<string, number>(
  SALON_WORKS.map((work) => [
    work.id,
    LITERATURE_CITATIONS.filter((citation) =>
      citation.relatedWorkIds.includes(work.id),
    ).length,
  ]),
);

function matchesCitationQuery(
  citation: LiteratureCitation,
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
    `${citation.author} ${citation.year} ${citation.title} ${citation.formattedCitation} ${citation.relevanceSummary} ${citation.laymanSummary} ${citation.publisher} ${citation.city} ${citation.translatorOrEditionNote ?? ''} ${citation.originalPublicationNote ?? ''}`,
  );
  return tokens.every((token) => haystack.includes(token));
}

export function LiteraturePillar({
  focusedCitationId,
  showLaymanLayer,
  onSelectCitation,
  onOpenWork,
  onOpenConcept,
  onOpenLibrary,
  onOpenPortals,
}: LiteraturePillarProps) {
  const [workFilter, setWorkFilter] = useState<'all' | string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cards' | 'list'>('cards');
  const [isFilterBarOpen, setIsFilterBarOpen] = useState(true);
  const previousFocusedCitationIdRef = useRef(focusedCitationId);

  useEffect(() => {
    if (previousFocusedCitationIdRef.current === focusedCitationId) {
      return;
    }
    previousFocusedCitationIdRef.current = focusedCitationId;

    if (!focusedCitationId) {
      return;
    }
    const citation = LITERATURE_CITATIONS.find(
      (item) => item.id === focusedCitationId,
    );
    if (!citation) {
      return;
    }

    setWorkFilter((currentFilter) =>
      currentFilter !== 'all' &&
      !citation.relatedWorkIds.includes(currentFilter)
        ? 'all'
        : currentFilter,
    );
    setSearchQuery((currentQuery) => {
      const normalized = normalizeGlobalSearchText(currentQuery);
      if (!normalized) {
        return currentQuery;
      }
      return matchesCitationQuery(citation, normalized) ? currentQuery : '';
    });
  }, [focusedCitationId]);

  const filteredCitations = useMemo(() => {
    const byWork =
      workFilter === 'all'
        ? LITERATURE_CITATIONS
        : LITERATURE_CITATIONS.filter((citation) =>
            citation.relatedWorkIds.includes(workFilter),
          );
    const normalizedQuery = normalizeGlobalSearchText(searchQuery);
    if (!normalizedQuery) {
      return byWork;
    }
    return byWork.filter((citation) =>
      matchesCitationQuery(citation, normalizedQuery),
    );
  }, [workFilter, searchQuery]);

  const activeFilterCount =
    (workFilter !== 'all' ? 1 : 0) + (searchQuery.trim().length > 0 ? 1 : 0);

  return (
    <div className="knowledge-literature-container">
      {(onOpenLibrary || onOpenPortals) && (
        <div className="knowledge-literature-banner">
          <p className="knowledge-literature-banner__text">
            A szakfolyóirat-cikkek DOI linkjei, az angol és magyar
            Wikipédia-szócikkek és az IMSLP közkincs partitúrák a teljes
            Könyvtárban is elérhetők.
          </p>
          <div className="knowledge-literature-banner__actions">
            {onOpenLibrary && (
              <button
                type="button"
                data-testid="literature-open-library-btn"
                className="salon-btn salon-btn--primary"
                onClick={onOpenLibrary}
              >
                <BookMarked size={16} aria-hidden="true" />
                <span>Megnyitás a teljes Könyvtárban (Wikipédia + kották)</span>
              </button>
            )}
            {onOpenPortals && (
              <button
                type="button"
                data-testid="literature-open-portals-btn"
                className="salon-btn"
                onClick={onOpenPortals}
              >
                <Globe size={16} aria-hidden="true" />
                <span>Ingyenes szakportálok és adatbázisok (12 kapu)</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div
        data-testid="literature-filter-toolbar"
        className="knowledge-pillar-toolbar"
      >
        <div className="knowledge-pillar-toolbar__header">
          <div className="knowledge-pillar-toolbar__left">
            <button
              type="button"
              data-testid="literature-filter-collapse-btn"
              className={`knowledge-filter-toggle-btn${activeFilterCount > 0 ? ' knowledge-filter-toggle-btn--active' : ''}`}
              aria-expanded={isFilterBarOpen}
              aria-controls="literature-filter-panel"
              onClick={() => setIsFilterBarOpen((open) => !open)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>{isFilterBarOpen ? 'Elrejtés' : 'Kereső és szűrők'}</span>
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
              {filteredCitations.length} / {LITERATURE_CITATIONS.length} forrás
            </span>
          </div>

          <div
            className="knowledge-view-toggle"
            role="group"
            aria-label="Szakirodalmi források megjelenítési módja"
          >
            <button
              type="button"
              data-testid="literature-view-cards-btn"
              className={`knowledge-view-toggle__btn${viewMode === 'cards' ? ' knowledge-view-toggle__btn--active' : ''}`}
              aria-pressed={viewMode === 'cards'}
              onClick={() => setViewMode('cards')}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              <span>Kártya</span>
            </button>
            <button
              type="button"
              data-testid="literature-view-list-btn"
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
          <div
            id="literature-filter-panel"
            className="knowledge-pillar-toolbar__body"
          >
            <div className="knowledge-lit-toolbar__controls">
              <button
                type="button"
                data-testid="literature-work-filter-all"
                className={`knowledge-subfilter-btn${workFilter === 'all' && searchQuery.trim().length === 0 ? ' knowledge-subfilter-btn--active' : ''}`}
                aria-pressed={
                  workFilter === 'all' && searchQuery.trim().length === 0
                }
                onClick={() => {
                  setWorkFilter('all');
                  setSearchQuery('');
                }}
              >
                Összes forrás ({LITERATURE_CITATIONS.length})
              </button>

              <div className="knowledge-lit-select-wrap">
                <select
                  data-testid="literature-work-select"
                  className="salon-select knowledge-lit-select"
                  aria-label="Szakirodalmi források szűrése mű szerint"
                  value={workFilter}
                  onChange={(event) => setWorkFilter(event.target.value)}
                >
                  <option value="all">
                    Minden mű ({LITERATURE_CITATIONS.length} forrás)
                  </option>
                  {SALON_WORKS.map((work) => {
                    const count = CITATION_COUNT_BY_WORK.get(work.id) ?? 0;
                    return (
                      <option key={work.id} value={work.id}>
                        {work.shortTitle} ({count})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="knowledge-inline-filter knowledge-lit-search">
                <Search
                  size={16}
                  aria-hidden="true"
                  className="knowledge-inline-filter__icon"
                />
                <input
                  type="text"
                  data-testid="literature-search-input"
                  className="salon-input knowledge-inline-filter__input"
                  aria-label="Szakirodalmi források szűrése kulcsszóra"
                  placeholder="Keresés szerző, cím, kiadó vagy kulcsszó alapján..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    data-testid="literature-search-clear-btn"
                    className="knowledge-inline-filter__clear-btn"
                    aria-label="Szakirodalmi keresés törlése"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {filteredCitations.length === 0 ? (
        <div
          data-testid="literature-empty-state"
          className="knowledge-concepts-empty"
        >
          <p className="knowledge-concepts-empty__text">
            Nincs a szűrésnek megfelelő szakirodalmi forrás.
          </p>
          <button
            type="button"
            className="salon-btn"
            onClick={() => {
              setWorkFilter('all');
              setSearchQuery('');
            }}
          >
            Szűrés törlése
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <div
          className="knowledge-literature-grid"
          role="region"
          aria-label="Ellenőrzött zenetudományi szakirodalom"
        >
          {filteredCitations.map((citation) => {
            const isFocused = citation.id === focusedCitationId;

            return (
              <article
                key={citation.id}
                data-testid="literature-card"
                data-citation-id={citation.id}
                data-active={String(isFocused)}
                className={`knowledge-lit-card${isFocused ? ' knowledge-lit-card--active' : ''}`}
              >
                <header className="knowledge-lit-card__header">
                  <div className="knowledge-lit-card__top-row">
                    <div className="knowledge-lit-card__badges">
                      <span className="salon-badge salon-badge--era tabular-nums">
                        {citation.year}
                      </span>
                      <span className="salon-badge salon-badge--genre">
                        <Library size={13} aria-hidden="true" />
                        <span>{citation.author}</span>
                      </span>
                    </div>
                    <div className="knowledge-lit-card__actions">
                      <ShareLinkButton
                        url={buildAbsoluteSalonUrl({
                          view: 'knowledge-graph',
                          pillarTab: 'literature',
                          entityId: citation.id,
                        })}
                        testId="citation-share-link-btn"
                        ariaLabel={`Szakirodalmi forrás linkjének másolása: ${citation.author} (${citation.year})`}
                        className="share-link-btn--compact"
                      />
                      <button
                        type="button"
                        data-testid="literature-focus-btn"
                        data-citation-id={citation.id}
                        aria-pressed={isFocused}
                        className={`knowledge-lit-card__focus-btn${isFocused ? ' knowledge-lit-card__focus-btn--active' : ''}`}
                        onClick={() => onSelectCitation(citation.id)}
                      >
                        {isFocused ? 'Kiemelt forrás' : 'Forrás kiemelése'}
                      </button>
                    </div>
                  </div>

                  <p
                    data-testid="literature-citation"
                    className="knowledge-lit-card__citation"
                  >
                    {citation.formattedCitation}
                  </p>
                </header>

                <div className="knowledge-lit-card__body">
                  <span className="knowledge-layer-label">
                    Tudományos relevanciakivonat
                  </span>
                  <p
                    data-testid="literature-abstract"
                    className="essay-prose knowledge-lit-card__abstract"
                  >
                    {citation.relevanceSummary}
                  </p>
                </div>

                {showLaymanLayer && (
                  <div
                    data-testid="layman-callout"
                    className="knowledge-layman-callout"
                  >
                    <div className="knowledge-layman-callout__header">
                      <BookOpen size={17} aria-hidden="true" />
                      <span>Közérthető összefoglaló</span>
                    </div>
                    <p className="knowledge-layman-callout__text">
                      {citation.laymanSummary}
                    </p>
                  </div>
                )}

                {(CITATION_SOURCE_LINKS[citation.id]?.length ?? 0) > 0 && (
                  <div className="knowledge-lit-card__external">
                    {CITATION_SOURCE_LINKS[citation.id]?.map((sourceLink) => (
                      <a
                        key={`${citation.id}-${sourceLink.url}`}
                        href={sourceLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="knowledge-wiki-footer__link"
                      >
                        <span>{sourceLink.label}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                <div
                  data-testid="literature-related-links"
                  className="knowledge-lit-card__links"
                >
                  <span className="knowledge-layer-label">
                    Kapcsolódó művek és fogalmak
                  </span>
                  <div className="knowledge-chip-group">
                    {citation.relatedWorkIds.map((workId) => {
                      const work = getWorkById(workId);
                      if (!work) {
                        return null;
                      }
                      return (
                        <button
                          key={work.id}
                          type="button"
                          data-testid="literature-work-link"
                          data-work-id={work.id}
                          className="knowledge-chip-btn knowledge-chip-btn--work"
                          onClick={() => onOpenWork(work.id)}
                        >
                          <Headphones size={14} aria-hidden="true" />
                          <span>{work.shortTitle}</span>
                        </button>
                      );
                    })}

                    {citation.relatedConceptIds.map((conceptId) => {
                      const concept = NODE_BY_ID.get(conceptId);
                      if (!concept) {
                        return null;
                      }
                      return (
                        <button
                          key={concept.id}
                          type="button"
                          data-testid="literature-concept-link"
                          data-concept-id={concept.id}
                          className="knowledge-chip-btn"
                          onClick={() => onOpenConcept(concept.id)}
                        >
                          <Network size={14} aria-hidden="true" />
                          <span>{concept.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          data-testid="literature-bibliography-list"
          className="knowledge-lit-biblio-list"
          role="region"
          aria-label="Szakirodalmi bibliográfiai lista"
        >
          {filteredCitations.map((citation) => {
            const isFocused = citation.id === focusedCitationId;
            const sourceLinks = CITATION_SOURCE_LINKS[citation.id] ?? [];

            return (
              <article
                key={citation.id}
                data-testid="literature-card"
                data-citation-id={citation.id}
                data-active={String(isFocused)}
                className={`knowledge-lit-biblio-row${isFocused ? ' knowledge-lit-biblio-row--active' : ''}`}
              >
                <div className="knowledge-lit-biblio-row__top">
                  <div className="knowledge-lit-biblio-row__entry">
                    <div className="knowledge-lit-biblio-row__meta">
                      <span className="salon-badge salon-badge--era tabular-nums">
                        {citation.year}
                      </span>
                      <span className="salon-badge salon-badge--genre">
                        <Library size={13} aria-hidden="true" />
                        <span>{citation.author}</span>
                      </span>
                    </div>
                    <p
                      data-testid="literature-citation"
                      className="knowledge-lit-biblio-row__citation"
                    >
                      {citation.formattedCitation}
                    </p>
                    {isFocused && (
                      <p
                        data-testid="literature-abstract"
                        className="knowledge-lit-biblio-row__summary"
                      >
                        {citation.relevanceSummary}
                      </p>
                    )}
                  </div>

                  <div className="knowledge-lit-biblio-row__actions">
                    <ShareLinkButton
                      url={buildAbsoluteSalonUrl({
                        view: 'knowledge-graph',
                        pillarTab: 'literature',
                        entityId: citation.id,
                      })}
                      testId="citation-share-link-btn"
                      ariaLabel={`Szakirodalmi forrás linkjének másolása: ${citation.author} (${citation.year})`}
                      className="share-link-btn--compact"
                    />
                    <button
                      type="button"
                      data-testid="literature-focus-btn"
                      data-citation-id={citation.id}
                      aria-pressed={isFocused}
                      className={`knowledge-lit-card__focus-btn${isFocused ? ' knowledge-lit-card__focus-btn--active' : ''}`}
                      onClick={() => onSelectCitation(citation.id)}
                    >
                      {isFocused ? 'Kiemelt forrás' : 'Kiemelés'}
                    </button>
                  </div>
                </div>

                <div
                  data-testid="literature-related-links"
                  className="knowledge-lit-biblio-row__links"
                >
                  {citation.relatedWorkIds.map((workId) => {
                    const work = getWorkById(workId);
                    if (!work) {
                      return null;
                    }
                    return (
                      <button
                        key={work.id}
                        type="button"
                        data-testid="literature-work-link"
                        data-work-id={work.id}
                        className="knowledge-chip-btn knowledge-chip-btn--work"
                        onClick={() => onOpenWork(work.id)}
                      >
                        <Headphones size={14} aria-hidden="true" />
                        <span>{work.shortTitle}</span>
                      </button>
                    );
                  })}

                  {citation.relatedConceptIds.map((conceptId) => {
                    const concept = NODE_BY_ID.get(conceptId);
                    if (!concept) {
                      return null;
                    }
                    return (
                      <button
                        key={concept.id}
                        type="button"
                        data-testid="literature-concept-link"
                        data-concept-id={concept.id}
                        className="knowledge-chip-btn"
                        onClick={() => onOpenConcept(concept.id)}
                      >
                        <Network size={14} aria-hidden="true" />
                        <span>{concept.title}</span>
                      </button>
                    );
                  })}

                  {sourceLinks.map((sourceLink) => (
                    <a
                      key={`${citation.id}-${sourceLink.url}`}
                      href={sourceLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="knowledge-wiki-footer__link"
                    >
                      <span>{sourceLink.label}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
