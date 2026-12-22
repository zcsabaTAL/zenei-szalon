import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Music2,
  Network,
} from 'lucide-react';
import {
  KNOWLEDGE_NODES,
  getCitationsForWork,
} from '../../data/salonKnowledgeGraph';
import type { SectionSyncSnapshot } from '../../services/structureSync';
import { useSalonState } from '../../state/SalonStateContext';
import type { FormalSection } from '../../types/musicology';
import { formatTimeRange } from '../../utils/formatTime';

export interface ActiveSectionCardProps {
  readonly formalSections: readonly FormalSection[];
  readonly sectionSync: SectionSyncSnapshot;
  readonly showLaymanLayer: boolean;
  readonly onOpenConcept: (conceptId: string) => void;
  readonly onOpenLiterature?: (citationId: string) => void;
}

const NODE_BY_ID = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));

function getPhaseBadgeLabel(phase: SectionSyncSnapshot['phase']): string {
  switch (phase) {
    case 'in-section':
      return 'Aktív formai szakasz';
    case 'pre-performance':
      return 'Következő szakasz (felvezetés)';
    case 'post-performance':
      return 'Utolsó szakasz (zárás után)';
  }
}

export function ActiveSectionCard({
  formalSections,
  sectionSync,
  showLaymanLayer,
  onOpenConcept,
  onOpenLiterature,
}: ActiveSectionCardProps) {
  const { selectedWorkId, openKnowledgeGraph } = useSalonState();

  const displayedSection =
    sectionSync.activeSection ??
    sectionSync.nextSection ??
    sectionSync.previousSection ??
    formalSections[0];

  if (!displayedSection) {
    return null;
  }

  const relatedConcepts = displayedSection.relatedConceptIds
    .map((id) => NODE_BY_ID.get(id))
    .filter((node): node is NonNullable<typeof node> => Boolean(node));

  const workCitations = getCitationsForWork(selectedWorkId);
  const conceptCitationIds = new Set(
    relatedConcepts.flatMap((concept) => concept.citationIds),
  );
  const primaryCitation =
    workCitations.find((citation) => conceptCitationIds.has(citation.id)) ??
    workCitations[0];

  const handleOpenLiterature = (citationId: string) => {
    if (onOpenLiterature) {
      onOpenLiterature(citationId);
      return;
    }
    openKnowledgeGraph({
      pillarTab: 'literature',
      entityId: citationId,
    });
  };

  return (
    <article
      data-testid="active-section-card"
      className="active-section-card"
      aria-labelledby="active-section-heading"
    >
      <header className="active-section-card__header">
        <div className="active-section-card__meta-row">
          <span className="salon-badge salon-badge--era">
            {getPhaseBadgeLabel(sectionSync.phase)}
          </span>
          <span
            data-testid="active-section-key"
            className="salon-badge salon-badge--genre"
          >
            <Music2 size={14} aria-hidden="true" />
            <span>{displayedSection.keySignature}</span>
          </span>
          <span className="salon-badge salon-badge--genre">
            {displayedSection.measureRange}
          </span>
          {sectionSync.activeTiming && (
            <span className="salon-badge salon-badge--genre tabular-nums">
              {formatTimeRange(
                sectionSync.activeTiming.startSec,
                sectionSync.activeTiming.endSec,
                { padMinutes: true },
              )}
            </span>
          )}
        </div>

        <h3
          id="active-section-heading"
          data-testid="active-section-title"
          className="active-section-card__title"
        >
          {displayedSection.title}
        </h3>
        <p className="active-section-card__function">
          {displayedSection.structuralFunction}
        </p>
      </header>

      <div
        data-testid="active-section-academic-text"
        className="active-section-card__academic"
      >
        <span className="active-section-card__layer-label">
          Zenetudományi elemzés
        </span>
        <p className="essay-prose active-section-card__prose">
          {displayedSection.musicologicalAnalysis}
        </p>

        {displayedSection.listeningFocus.length > 0 && (
          <div className="active-section-card__focus">
            <h4 className="active-section-card__focus-title">
              <Compass size={16} aria-hidden="true" />
              <span>Hallgatási szempontok</span>
            </h4>
            <ul className="active-section-card__focus-list">
              {displayedSection.listeningFocus.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {showLaymanLayer && (
        <div
          data-testid="active-section-layman-text"
          className="active-section-card__layman"
        >
          <div className="active-section-card__layman-header">
            <BookOpen size={17} aria-hidden="true" />
            <span>Mit érdemes itt megfigyelni?</span>
          </div>
          <p className="active-section-card__layman-prose">
            {displayedSection.laymanGuide}
          </p>
        </div>
      )}

      {relatedConcepts.length > 0 && (
        <div className="active-section-card__concepts">
          <span className="active-section-card__concepts-label">
            Kapcsolódó fogalmak a Tudásgráfban:
          </span>
          <div className="active-section-card__concept-chips">
            {relatedConcepts.map((concept) => (
              <button
                key={concept.id}
                type="button"
                data-testid="active-section-concept-chip"
                data-concept-id={concept.id}
                className="active-section-card__concept-chip"
                onClick={() => onOpenConcept(concept.id)}
              >
                <Network size={14} aria-hidden="true" />
                <span>{concept.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {workCitations.length > 0 && primaryCitation && (
        <div className="active-section-card__literature">
          <div className="active-section-card__literature-header">
            <span className="active-section-card__concepts-label">
              Szakirodalmi háttér ({workCitations.length} ellenőrzött forrás):
            </span>
            <button
              type="button"
              data-testid="active-section-literature-link"
              data-citation-id={primaryCitation.id}
              className="active-section-card__literature-all-btn"
              onClick={() => handleOpenLiterature(primaryCitation.id)}
            >
              <BookMarked size={14} aria-hidden="true" />
              <span>Szakirodalmi pillér</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="active-section-card__concept-chips">
            {workCitations.map((citation) => (
              <button
                key={citation.id}
                type="button"
                data-testid="active-section-citation-chip"
                data-citation-id={citation.id}
                className="active-section-card__citation-chip"
                onClick={() => handleOpenLiterature(citation.id)}
              >
                <BookMarked size={13} aria-hidden="true" />
                <span>
                  {citation.author} ({citation.year})
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
