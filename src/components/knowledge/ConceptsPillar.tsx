import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitBranch,
  Globe,
  Headphones,
  LayoutGrid,
  Library,
  List,
  Music2,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CONCEPT_WIKIPEDIA_LINKS } from '../../data/librarySources';
import { getComposerById, getWorkById } from '../../data/salonCatalog';
import {
  KNOWLEDGE_EDGES,
  KNOWLEDGE_NODES,
  KNOWLEDGE_PILLARS,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import { normalizeGlobalSearchText } from '../../services/globalSearch';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import { resolveRecordingEffectiveState } from '../../services/structureSync';
import type { OpenWorkInPlayerOptions } from '../../state/SalonStateContext';
import type { ListenerState } from '../../types/listenerState';
import type { KnowledgePillarId } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import { ShareLinkButton } from '../common/ShareLinkButton';
import { ConceptDiagram, hasConceptDiagram } from './ConceptDiagram';
import '../../styles/v29-visual-illustrations.css';

export interface ConceptsPillarProps {
  readonly selectedConceptId: string;
  readonly showLaymanLayer: boolean;
  readonly selectedRecordingId?: string | null;
  readonly listenerState?: Pick<
    ListenerState,
    'customTimingOverrides' | 'customVideoOverrides'
  > | null;
  readonly onSelectConcept: (conceptId: string) => void;
  readonly onOpenWork: (
    workId: string,
    options?: OpenWorkInPlayerOptions,
  ) => void;
  readonly onOpenLiterature: (citationId: string) => void;
}

const PILLAR_BY_ID = new Map(
  KNOWLEDGE_PILLARS.map((pillar) => [pillar.id, pillar]),
);
const CITATION_BY_ID = new Map(
  LITERATURE_CITATIONS.map((citation) => [citation.id, citation]),
);

const PILLAR_SHORT_LABELS: Readonly<Record<KnowledgePillarId, string>> = {
  'form-architecture': 'Forma',
  'harmony-tonality': 'Harmónia',
  'performance-practice': 'Előadás',
  'historical-context': 'Történet',
};

export function ConceptsPillar({
  selectedConceptId,
  showLaymanLayer,
  selectedRecordingId = null,
  listenerState = null,
  onSelectConcept,
  onOpenWork,
  onOpenLiterature,
}: ConceptsPillarProps) {
  const [pillarFilter, setPillarFilter] = useState<'all' | KnowledgePillarId>(
    'all',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'ribbon' | 'list'>('ribbon');
  const [isFilterBarOpen, setIsFilterBarOpen] = useState(true);
  const previousSelectedConceptIdRef = useRef(selectedConceptId);
  const detailPanelRef = useRef<HTMLElement | null>(null);

  const activeConcept =
    KNOWLEDGE_NODES.find((node) => node.id === selectedConceptId) ??
    KNOWLEDGE_NODES[0];

  useEffect(() => {
    if (previousSelectedConceptIdRef.current === selectedConceptId) {
      return;
    }
    previousSelectedConceptIdRef.current = selectedConceptId;

    const nextConcept = KNOWLEDGE_NODES.find(
      (node) => node.id === selectedConceptId,
    );
    if (!nextConcept) {
      return;
    }

    setPillarFilter((currentFilter) =>
      currentFilter !== 'all' && nextConcept.pillarId !== currentFilter
        ? 'all'
        : currentFilter,
    );
    setSearchQuery((currentQuery) => {
      const normalized = normalizeGlobalSearchText(currentQuery);
      if (!normalized) {
        return currentQuery;
      }
      const tokens = normalized.split(/\s+/).filter(Boolean);
      const haystack = normalizeGlobalSearchText(
        `${nextConcept.title} ${nextConcept.summary} ${nextConcept.deepExplanation} ${nextConcept.laymanExplanation}`,
      );
      return tokens.every((token) => haystack.includes(token))
        ? currentQuery
        : '';
    });
  }, [selectedConceptId]);

  const filteredNodes = useMemo(() => {
    const byPillar =
      pillarFilter === 'all'
        ? KNOWLEDGE_NODES
        : KNOWLEDGE_NODES.filter((node) => node.pillarId === pillarFilter);

    const normalizedQuery = normalizeGlobalSearchText(searchQuery);
    if (!normalizedQuery) {
      return byPillar;
    }

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return byPillar.filter((node) => {
      const haystack = normalizeGlobalSearchText(
        `${node.title} ${node.summary} ${node.deepExplanation} ${node.laymanExplanation}`,
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [pillarFilter, searchQuery]);

  const handleSelectPillarFilter = (nextFilter: 'all' | KnowledgePillarId) => {
    setPillarFilter(nextFilter);
    const byPillar =
      nextFilter === 'all'
        ? KNOWLEDGE_NODES
        : KNOWLEDGE_NODES.filter((node) => node.pillarId === nextFilter);
    const normalizedQuery = normalizeGlobalSearchText(searchQuery);
    const tokens = normalizedQuery
      ? normalizedQuery.split(/\s+/).filter(Boolean)
      : [];
    const nextList =
      tokens.length === 0
        ? byPillar
        : byPillar.filter((node) => {
            const haystack = normalizeGlobalSearchText(
              `${node.title} ${node.summary} ${node.deepExplanation} ${node.laymanExplanation}`,
            );
            return tokens.every((token) => haystack.includes(token));
          });

    if (
      activeConcept &&
      !nextList.some((node) => node.id === activeConcept.id) &&
      nextList[0]
    ) {
      previousSelectedConceptIdRef.current = nextList[0].id;
      onSelectConcept(nextList[0].id);
    }
  };

  const handleSearchChange = (nextValue: string) => {
    setSearchQuery(nextValue);
    const byPillar =
      pillarFilter === 'all'
        ? KNOWLEDGE_NODES
        : KNOWLEDGE_NODES.filter((node) => node.pillarId === pillarFilter);
    const normalizedQuery = normalizeGlobalSearchText(nextValue);
    const tokens = normalizedQuery
      ? normalizedQuery.split(/\s+/).filter(Boolean)
      : [];
    const nextList =
      tokens.length === 0
        ? byPillar
        : byPillar.filter((node) => {
            const haystack = normalizeGlobalSearchText(
              `${node.title} ${node.summary} ${node.deepExplanation} ${node.laymanExplanation}`,
            );
            return tokens.every((token) => haystack.includes(token));
          });

    if (
      activeConcept &&
      !nextList.some((node) => node.id === activeConcept.id) &&
      nextList[0]
    ) {
      previousSelectedConceptIdRef.current = nextList[0].id;
      onSelectConcept(nextList[0].id);
    }
  };

  if (!activeConcept) {
    return null;
  }

  const activePillarMeta = PILLAR_BY_ID.get(activeConcept.pillarId);

  const relatedEdges = KNOWLEDGE_EDGES.filter(
    (edge) =>
      edge.bridgeNodeId === activeConcept.id ||
      (activeConcept.relatedWorkIds.includes(edge.sourceWorkId) &&
        activeConcept.relatedWorkIds.includes(edge.targetWorkId)),
  );

  const relatedCitations = activeConcept.citationIds
    .map((id) => CITATION_BY_ID.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const conceptWikiLinks = CONCEPT_WIKIPEDIA_LINKS[activeConcept.id] ?? [];
  const activeFilterCount =
    (pillarFilter !== 'all' ? 1 : 0) + (searchQuery.trim().length > 0 ? 1 : 0);

  const handleSelectConceptFromList = (conceptId: string) => {
    previousSelectedConceptIdRef.current = conceptId;
    onSelectConcept(conceptId);
    detailPanelRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="knowledge-concepts-container knowledge-editorial-layout">
      <div className="knowledge-pillar-toolbar">
        <div className="knowledge-pillar-toolbar__header">
          <div className="knowledge-pillar-toolbar__left">
            <button
              type="button"
              data-testid="concepts-filter-collapse-btn"
              className={`knowledge-filter-toggle-btn${activeFilterCount > 0 ? ' knowledge-filter-toggle-btn--active' : ''}`}
              aria-expanded={isFilterBarOpen}
              aria-controls="concepts-filter-panel"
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
              {filteredNodes.length} / {KNOWLEDGE_NODES.length} fogalom
            </span>
          </div>

          <div
            className="knowledge-view-toggle"
            role="group"
            aria-label="Fogalmak megjelenítési módja"
          >
            <button
              type="button"
              data-testid="concepts-view-ribbon-btn"
              className={`knowledge-view-toggle__btn${viewMode === 'ribbon' ? ' knowledge-view-toggle__btn--active' : ''}`}
              aria-pressed={viewMode === 'ribbon'}
              onClick={() => setViewMode('ribbon')}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              <span>Szalag</span>
            </button>
            <button
              type="button"
              data-testid="concepts-view-list-btn"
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
            id="concepts-filter-panel"
            className="knowledge-pillar-toolbar__body"
          >
            <div
              className="knowledge-subfilter-bar"
              role="group"
              aria-label="Fogalmak szűrése tematikus pillér szerint"
            >
              <button
                type="button"
                data-testid="concept-pillar-filter-all"
                className={`knowledge-subfilter-btn${pillarFilter === 'all' ? ' knowledge-subfilter-btn--active' : ''}`}
                aria-pressed={pillarFilter === 'all'}
                onClick={() => handleSelectPillarFilter('all')}
              >
                Összes fogalom ({KNOWLEDGE_NODES.length})
              </button>
              {KNOWLEDGE_PILLARS.map((pillar) => {
                const isActive = pillarFilter === pillar.id;
                const count = KNOWLEDGE_NODES.filter(
                  (node) => node.pillarId === pillar.id,
                ).length;

                return (
                  <button
                    key={pillar.id}
                    type="button"
                    data-testid={`concept-pillar-filter-${pillar.id}`}
                    className={`knowledge-subfilter-btn${isActive ? ' knowledge-subfilter-btn--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectPillarFilter(pillar.id)}
                  >
                    {pillar.title} ({count})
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
                data-testid="concepts-filter-input"
                className="salon-input knowledge-inline-filter__input"
                aria-label="Fogalmak szűrése kulcsszóra"
                placeholder="Fogalom gyorskeresése (pl. fúga, fríg, rubato)..."
                value={searchQuery}
                onChange={(event) => handleSearchChange(event.target.value)}
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  data-testid="concepts-filter-clear-btn"
                  className="knowledge-inline-filter__clear-btn"
                  aria-label="Fogalomszűrő törlése"
                  onClick={() => handleSearchChange('')}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {filteredNodes.length === 0 ? (
        <div
          data-testid="concepts-empty-state"
          className="knowledge-concepts-empty"
        >
          <p className="knowledge-concepts-empty__text">
            Nincs a keresésnek megfelelő zenei fogalom.
          </p>
          <button
            type="button"
            className="salon-btn"
            onClick={() => {
              setPillarFilter('all');
              setSearchQuery('');
            }}
          >
            Szűrés törlése
          </button>
        </div>
      ) : viewMode === 'ribbon' ? (
        <ScrollableRibbon
          id="concepts"
          ariaLabel="Zenei fogalmak listája"
          itemCount={filteredNodes.length}
          trackClassName="knowledge-concept-chip-ribbon"
          role="region"
        >
          {filteredNodes.map((node) => {
            const isSelected = node.id === activeConcept.id;
            const shortPillarLabel = PILLAR_SHORT_LABELS[node.pillarId];

            return (
              <button
                key={node.id}
                type="button"
                data-testid="concept-card"
                data-concept-id={node.id}
                data-active={String(isSelected)}
                aria-pressed={isSelected}
                className={`knowledge-concept-chip${isSelected ? ' knowledge-concept-chip--active' : ''}`}
                onClick={() => {
                  previousSelectedConceptIdRef.current = node.id;
                  onSelectConcept(node.id);
                }}
              >
                <span className="knowledge-concept-chip__top">
                  <span className="knowledge-concept-chip__pillar">
                    {shortPillarLabel}
                  </span>
                  {hasConceptDiagram(node.id) && (
                    <span className="concept-diagram-micro-badge">Ábra</span>
                  )}
                </span>
                <span className="knowledge-concept-chip__title">
                  {node.title}
                </span>
              </button>
            );
          })}
        </ScrollableRibbon>
      ) : (
        <div className="knowledge-index-panel">
          <div
            data-testid="concepts-index-list"
            className="knowledge-index-list"
            role="region"
            aria-label="Zenei fogalmak indexlistája"
          >
            {filteredNodes.map((node) => {
              const isSelected = node.id === activeConcept.id;
              const shortPillarLabel = PILLAR_SHORT_LABELS[node.pillarId];

              return (
                <button
                  key={node.id}
                  type="button"
                  data-testid="concept-card"
                  data-concept-id={node.id}
                  data-active={String(isSelected)}
                  aria-pressed={isSelected}
                  className={`knowledge-index-row${isSelected ? ' knowledge-index-row--active' : ''}`}
                  onClick={() => handleSelectConceptFromList(node.id)}
                >
                  <span className="knowledge-index-row__lead">
                    <span className="knowledge-index-row__pillar">
                      {shortPillarLabel}
                    </span>
                    <span className="knowledge-index-row__text">
                      <span className="knowledge-index-row__title">
                        {node.title}
                      </span>
                    </span>
                  </span>
                  <span className="knowledge-index-row__badges">
                    {hasConceptDiagram(node.id) && (
                      <span className="concept-diagram-micro-badge">Ábra</span>
                    )}
                    <span className="knowledge-index-row__count tabular-nums">
                      {node.relatedWorkIds.length} mű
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
        data-testid="concept-detail-panel"
        className="knowledge-detail-panel knowledge-detail-panel--full"
        aria-labelledby="concept-detail-heading"
      >
        <header className="knowledge-detail-panel__header">
          <div className="knowledge-detail-panel__top-row">
            {activePillarMeta ? (
              <div className="knowledge-detail-panel__badges">
                <span className="salon-badge salon-badge--era">
                  {activePillarMeta.title}
                </span>
                <span className="salon-badge salon-badge--genre">
                  {activePillarMeta.subtitle}
                </span>
              </div>
            ) : (
              <div />
            )}
            <ShareLinkButton
              url={buildAbsoluteSalonUrl({
                view: 'knowledge-graph',
                pillarTab: 'concepts',
                entityId: activeConcept.id,
              })}
              testId="concept-share-link-btn"
              ariaLabel={`Zenei fogalom linkjének másolása: ${activeConcept.title}`}
            />
          </div>
          <h3
            id="concept-detail-heading"
            className="knowledge-detail-panel__title"
          >
            {activeConcept.title}
          </h3>
          <p className="knowledge-detail-panel__subtitle">
            {activeConcept.summary}
          </p>
        </header>

        <div className="knowledge-editorial-columns">
          <div className="knowledge-editorial-columns__primary">
            <section className="knowledge-detail-section">
              <span className="knowledge-layer-label">
                Zenetudományi magyarázat
              </span>
              <p className="essay-prose knowledge-detail-prose knowledge-editorial-prose--wide">
                {activeConcept.deepExplanation}
              </p>
            </section>

            <ConceptDiagram conceptId={activeConcept.id} />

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
                  {activeConcept.laymanExplanation}
                </p>
              </div>
            )}
          </div>

          <aside
            className="knowledge-editorial-columns__companion"
            aria-label="Zenei példák és tudásgráf-kapcsolatok"
          >
            <section className="knowledge-detail-section">
              <h4 className="knowledge-subheading">
                <Headphones size={16} aria-hidden="true" />
                <span>
                  Hol hallható a gyűjteményben? (Művek és formai szakaszok)
                </span>
              </h4>
              <div
                data-testid="concept-related-works-list"
                className="knowledge-related-works-list"
              >
                {activeConcept.relatedWorkIds.map((workId) => {
                  const work = getWorkById(workId);
                  if (!work) {
                    return null;
                  }
                  const composer = getComposerById(work.composerId);
                  const rawRecording =
                    work.recordings.find(
                      (recording) => recording.id === selectedRecordingId,
                    ) ?? work.recordings[0];
                  const resolvedRecording = rawRecording
                    ? resolveRecordingEffectiveState(
                        rawRecording,
                        listenerState,
                      )
                    : undefined;
                  const matchingSections = work.formalSections.filter(
                    (section) =>
                      activeConcept.relatedSectionIds.includes(section.id),
                  );
                  const firstTiming = matchingSections[0]
                    ? resolvedRecording?.sectionTimings.find(
                        (timing) =>
                          timing.sectionId === matchingSections[0]?.id,
                      )
                    : undefined;

                  return (
                    <div
                      key={work.id}
                      className="knowledge-concept-work-group"
                    >
                      <div className="knowledge-concept-work-group__header">
                        <div>
                          <span className="knowledge-concept-work-group__composer">
                            {composer?.shortName ?? work.composerId}
                          </span>
                          <h5 className="knowledge-concept-work-group__title">
                            {work.title}
                          </h5>
                        </div>
                        <button
                          type="button"
                          className="salon-btn"
                          onClick={() =>
                            onOpenWork(work.id, {
                              recordingId: resolvedRecording?.id,
                              seekSec: firstTiming?.startSec,
                            })
                          }
                        >
                          <Headphones size={15} aria-hidden="true" />
                          <span>Mű megnyitása</span>
                        </button>
                      </div>

                      {matchingSections.length > 0 && (
                        <div className="knowledge-section-jump-list">
                          {matchingSections.map((section) => {
                            const timing =
                              resolvedRecording?.sectionTimings.find(
                                (item) => item.sectionId === section.id,
                              );
                            const startSec = timing?.startSec ?? 0;

                            return (
                              <button
                                key={section.id}
                                type="button"
                                data-testid="concept-section-jump-btn"
                                data-work-id={work.id}
                                data-section-id={section.id}
                                data-recording-id={resolvedRecording?.id ?? ''}
                                className="knowledge-section-jump-btn"
                                onClick={() =>
                                  onOpenWork(work.id, {
                                    recordingId: resolvedRecording?.id,
                                    seekSec: startSec,
                                  })
                                }
                              >
                                <span className="knowledge-section-jump-btn__main">
                                  <Music2 size={15} aria-hidden="true" />
                                  <span className="knowledge-section-jump-btn__title">
                                    {section.title}
                                  </span>
                                </span>
                                <span className="knowledge-section-jump-btn__meta">
                                  <span className="tabular-nums">
                                    {formatTime(startSec, {
                                      padMinutes: true,
                                    })}
                                  </span>
                                  <ArrowRight size={14} aria-hidden="true" />
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {relatedEdges.length > 0 && (
              <section className="knowledge-detail-section">
                <h4 className="knowledge-subheading">
                  <GitBranch size={16} aria-hidden="true" />
                  <span>Tudásgráf-kapcsolatok</span>
                </h4>
                <div className="knowledge-edges-list">
                  {relatedEdges.map((edge) => {
                    const sourceWork = getWorkById(edge.sourceWorkId);
                    const targetWork = getWorkById(edge.targetWorkId);

                    return (
                      <div key={edge.id} className="knowledge-edge-card">
                        <div className="knowledge-edge-card__route">
                          <span className="salon-badge salon-badge--genre">
                            {sourceWork?.shortTitle ?? edge.sourceWorkId}
                          </span>
                          <ArrowRight size={14} aria-hidden="true" />
                          <span className="salon-badge salon-badge--genre">
                            {targetWork?.shortTitle ?? edge.targetWorkId}
                          </span>
                        </div>
                        <h5 className="knowledge-edge-card__label">
                          {edge.label}
                        </h5>
                        <p className="knowledge-edge-card__explanation">
                          {edge.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {conceptWikiLinks.length > 0 && (
              <footer
                data-testid="concept-wiki-links"
                className="knowledge-wiki-footer"
              >
                <div className="knowledge-wiki-footer__info">
                  <Globe size={16} aria-hidden="true" />
                  <span>További olvasnivaló a Wikipédián (CC BY-SA 4.0)</span>
                </div>
                <div className="knowledge-wiki-footer__links">
                  {conceptWikiLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`concept-wiki-link-${link.kind}`}
                      className="knowledge-wiki-footer__link"
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </footer>
            )}

            {relatedCitations.length > 0 && (
              <section className="knowledge-detail-section">
                <h4 className="knowledge-subheading">
                  <Library size={16} aria-hidden="true" />
                  <span>Szakirodalmi hivatkozások</span>
                </h4>
                <div className="knowledge-chip-group">
                  {relatedCitations.map((citation) => (
                    <button
                      key={citation.id}
                      type="button"
                      data-testid="concept-literature-link"
                      data-citation-id={citation.id}
                      className="knowledge-chip-btn"
                      onClick={() => onOpenLiterature(citation.id)}
                    >
                      <Library size={14} aria-hidden="true" />
                      <span>
                        {citation.author} ({citation.year})
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </article>
    </div>
  );
}
