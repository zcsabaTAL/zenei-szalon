import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  Headphones,
  Library,
  Music2,
} from 'lucide-react';
import { getComposerById, getWorkById } from '../../data/salonCatalog';
import {
  KNOWLEDGE_EDGES,
  KNOWLEDGE_NODES,
  KNOWLEDGE_PILLARS,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import { resolveRecordingEffectiveState } from '../../services/structureSync';
import type { OpenWorkInPlayerOptions } from '../../state/SalonStateContext';
import type { ListenerState } from '../../types/listenerState';
import type { KnowledgePillarId } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';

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
  const previousSelectedConceptIdRef = useRef(selectedConceptId);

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
  }, [selectedConceptId]);

  const handleSelectPillarFilter = (nextFilter: 'all' | KnowledgePillarId) => {
    setPillarFilter(nextFilter);
    if (
      nextFilter !== 'all' &&
      activeConcept &&
      activeConcept.pillarId !== nextFilter
    ) {
      const firstInPillar = KNOWLEDGE_NODES.find(
        (node) => node.pillarId === nextFilter,
      );
      if (firstInPillar) {
        previousSelectedConceptIdRef.current = firstInPillar.id;
        onSelectConcept(firstInPillar.id);
      }
    }
  };

  const filteredNodes = useMemo(() => {
    if (pillarFilter === 'all') {
      return KNOWLEDGE_NODES;
    }
    return KNOWLEDGE_NODES.filter((node) => node.pillarId === pillarFilter);
  }, [pillarFilter]);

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

  return (
    <div className="knowledge-concepts-container">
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

      <div className="knowledge-master-detail">
        <div
          className="knowledge-master-list"
          role="region"
          aria-label="Zenei fogalmak listája"
        >
          {filteredNodes.map((node) => {
            const isSelected = node.id === activeConcept.id;
            const nodePillar = PILLAR_BY_ID.get(node.pillarId);

            return (
              <button
                key={node.id}
                type="button"
                data-testid="concept-card"
                data-concept-id={node.id}
                data-active={String(isSelected)}
                aria-pressed={isSelected}
                className={`knowledge-list-card${isSelected ? ' knowledge-list-card--active' : ''}`}
                onClick={() => onSelectConcept(node.id)}
              >
                <div className="knowledge-list-card__top">
                  {nodePillar && (
                    <span className="salon-badge salon-badge--genre">
                      {nodePillar.title}
                    </span>
                  )}
                  <span className="knowledge-list-card__meta">
                    {node.relatedWorkIds.length} mű
                  </span>
                </div>
                <h3 className="knowledge-list-card__title">{node.title}</h3>
                <p className="knowledge-list-card__excerpt">{node.summary}</p>
              </button>
            );
          })}
        </div>

        <article
          data-testid="concept-detail-panel"
          className="knowledge-detail-panel"
          aria-labelledby="concept-detail-heading"
        >
          <header className="knowledge-detail-panel__header">
            {activePillarMeta && (
              <div className="knowledge-detail-panel__badges">
                <span className="salon-badge salon-badge--era">
                  {activePillarMeta.title}
                </span>
                <span className="salon-badge salon-badge--genre">
                  {activePillarMeta.subtitle}
                </span>
              </div>
            )}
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

          <section className="knowledge-detail-section">
            <span className="knowledge-layer-label">
              Zenetudományi magyarázat
            </span>
            <p className="essay-prose knowledge-detail-prose">
              {activeConcept.deepExplanation}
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
                {activeConcept.laymanExplanation}
              </p>
            </div>
          )}

          <section className="knowledge-detail-section">
            <h4 className="knowledge-subheading">
              <Headphones size={16} aria-hidden="true" />
              <span>Hol hallható a gyűjteményben? (Művek és formai szakaszok)</span>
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
                  ? resolveRecordingEffectiveState(rawRecording, listenerState)
                  : undefined;
                const matchingSections = work.formalSections.filter((section) =>
                  activeConcept.relatedSectionIds.includes(section.id),
                );
                const firstTiming = matchingSections[0]
                  ? resolvedRecording?.sectionTimings.find(
                      (timing) => timing.sectionId === matchingSections[0]?.id,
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
                          const timing = resolvedRecording?.sectionTimings.find(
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
                                  {formatTime(startSec, { padMinutes: true })}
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
                <span>Zenetörténeti keresztkapcsolatok</span>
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

          {relatedCitations.length > 0 && (
            <section className="knowledge-detail-section">
              <h4 className="knowledge-subheading">
                <Library size={16} aria-hidden="true" />
                <span>Szakirodalmi források ehhez a fogalomhoz</span>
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
        </article>
      </div>
    </div>
  );
}
