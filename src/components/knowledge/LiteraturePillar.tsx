import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ExternalLink,
  Headphones,
  Library,
  Network,
} from 'lucide-react';
import { CITATION_SOURCE_LINKS } from '../../data/librarySources';
import { SALON_WORKS, getWorkById } from '../../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import { ShareLinkButton } from '../common/ShareLinkButton';

export interface LiteraturePillarProps {
  readonly focusedCitationId: string | null;
  readonly showLaymanLayer: boolean;
  readonly onSelectCitation: (citationId: string) => void;
  readonly onOpenWork: (workId: string) => void;
  readonly onOpenConcept: (conceptId: string) => void;
  readonly onOpenLibrary?: () => void;
}

const NODE_BY_ID = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));

export function LiteraturePillar({
  focusedCitationId,
  showLaymanLayer,
  onSelectCitation,
  onOpenWork,
  onOpenConcept,
  onOpenLibrary,
}: LiteraturePillarProps) {
  const [workFilter, setWorkFilter] = useState<'all' | string>('all');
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
  }, [focusedCitationId]);

  const filteredCitations = useMemo(() => {
    if (workFilter === 'all') {
      return LITERATURE_CITATIONS;
    }
    return LITERATURE_CITATIONS.filter((citation) =>
      citation.relatedWorkIds.includes(workFilter),
    );
  }, [workFilter]);

  return (
    <div className="knowledge-literature-container">
      {onOpenLibrary && (
        <div className="knowledge-literature-banner">
          <p className="knowledge-literature-banner__text">
            A szakfolyóirat-cikkek DOI linkjei, az angol és magyar
            Wikipédia-szócikkek és az IMSLP közkincs partitúrák a teljes
            Könyvtárban is elérhetők.
          </p>
          <button
            type="button"
            data-testid="literature-open-library-btn"
            className="salon-btn salon-btn--primary"
            onClick={onOpenLibrary}
          >
            <BookMarked size={16} aria-hidden="true" />
            <span>Megnyitás a teljes Könyvtárban (Wikipédia + kották)</span>
          </button>
        </div>
      )}

      <div
        className="knowledge-subfilter-bar"
        role="group"
        aria-label="Szakirodalmi források szűrése mű szerint"
      >
        <button
          type="button"
          data-testid="literature-work-filter-all"
          className={`knowledge-subfilter-btn${workFilter === 'all' ? ' knowledge-subfilter-btn--active' : ''}`}
          aria-pressed={workFilter === 'all'}
          onClick={() => setWorkFilter('all')}
        >
          Összes forrás ({LITERATURE_CITATIONS.length})
        </button>
        {SALON_WORKS.map((work) => {
          const isActive = workFilter === work.id;
          const count = LITERATURE_CITATIONS.filter((citation) =>
            citation.relatedWorkIds.includes(work.id),
          ).length;

          return (
            <button
              key={work.id}
              type="button"
              data-testid={`literature-work-filter-${work.id}`}
              className={`knowledge-subfilter-btn${isActive ? ' knowledge-subfilter-btn--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setWorkFilter(work.id)}
            >
              {work.shortTitle} ({count})
            </button>
          );
        })}
      </div>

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
    </div>
  );
}
