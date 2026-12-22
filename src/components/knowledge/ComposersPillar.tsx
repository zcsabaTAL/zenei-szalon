import {
  BookOpen,
  Headphones,
  Library,
  Network,
  Sparkles,
  User,
} from 'lucide-react';
import {
  COMPOSERS,
  ERA_LABELS,
  GENRE_LABELS,
  SALON_WORKS,
} from '../../data/salonCatalog';
import {
  getCitationsForWork,
  getNodesForWork,
} from '../../data/salonKnowledgeGraph';
import type { KnowledgeNode, LiteratureCitation } from '../../types/musicology';
import { formatMinutesHu } from '../../utils/formatTime';

export interface ComposersPillarProps {
  readonly selectedComposerId: string;
  readonly showLaymanLayer: boolean;
  readonly onSelectComposer: (composerId: string) => void;
  readonly onOpenWork: (workId: string) => void;
  readonly onOpenConcept: (conceptId: string) => void;
  readonly onOpenLiterature: (citationId: string) => void;
}

export function ComposersPillar({
  selectedComposerId,
  showLaymanLayer,
  onSelectComposer,
  onOpenWork,
  onOpenConcept,
  onOpenLiterature,
}: ComposersPillarProps) {
  const activeComposer =
    COMPOSERS.find((composer) => composer.id === selectedComposerId) ??
    COMPOSERS[0];

  if (!activeComposer) {
    return null;
  }

  const composerWorks = SALON_WORKS.filter(
    (work) => work.composerId === activeComposer.id,
  );

  const uniqueConcepts = new Map<string, KnowledgeNode>();
  const uniqueCitations = new Map<string, LiteratureCitation>();
  for (const work of composerWorks) {
    for (const node of getNodesForWork(work.id)) {
      uniqueConcepts.set(node.id, node);
    }
    for (const citation of getCitationsForWork(work.id)) {
      uniqueCitations.set(citation.id, citation);
    }
  }

  const relatedConcepts = Array.from(uniqueConcepts.values());
  const relatedCitations = Array.from(uniqueCitations.values());

  return (
    <div className="knowledge-master-detail">
      <div
        className="knowledge-master-list"
        role="region"
        aria-label="Zeneszerzők listája"
      >
        {COMPOSERS.map((composer) => {
          const isSelected = composer.id === activeComposer.id;
          const workCount = SALON_WORKS.filter(
            (work) => work.composerId === composer.id,
          ).length;

          return (
            <button
              key={composer.id}
              type="button"
              data-testid="composer-card"
              data-composer-id={composer.id}
              data-active={String(isSelected)}
              aria-pressed={isSelected}
              className={`knowledge-list-card${isSelected ? ' knowledge-list-card--active' : ''}`}
              onClick={() => onSelectComposer(composer.id)}
            >
              <div className="knowledge-list-card__top">
                <span className="salon-badge salon-badge--era">
                  {ERA_LABELS[composer.era]}
                </span>
                <span className="knowledge-list-card__meta tabular-nums">
                  {composer.birthYear} - {composer.deathYear}
                </span>
              </div>
              <h3 className="knowledge-list-card__title">
                {composer.fullName}
              </h3>
              <p className="knowledge-list-card__excerpt">
                {composer.portraitSummary}
              </p>
              <span className="knowledge-list-card__footer">
                <User size={14} aria-hidden="true" />
                <span>{workCount} kanonikus mű a Szalonban</span>
              </span>
            </button>
          );
        })}
      </div>

      <article
        data-testid="composer-detail-panel"
        className="knowledge-detail-panel"
        aria-labelledby="composer-detail-heading"
      >
        <header className="knowledge-detail-panel__header">
          <div className="knowledge-detail-panel__badges">
            <span className="salon-badge salon-badge--era">
              {ERA_LABELS[activeComposer.era]}
            </span>
            <span className="salon-badge salon-badge--genre tabular-nums">
              {activeComposer.birthYear} - {activeComposer.deathYear}
            </span>
          </div>
          <h3
            id="composer-detail-heading"
            className="knowledge-detail-panel__title"
          >
            {activeComposer.fullName}
          </h3>
        </header>

        <section className="knowledge-detail-section">
          <span className="knowledge-layer-label">Zenetudományi portré</span>
          <p className="essay-prose knowledge-detail-prose">
            {activeComposer.portraitSummary}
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
              {activeComposer.laymanSummary}
            </p>
          </div>
        )}

        <section className="knowledge-detail-section">
          <h4 className="knowledge-subheading">
            <Sparkles size={16} aria-hidden="true" />
            <span>Stílusjegyek és alkotói elvek</span>
          </h4>
          <ul className="knowledge-bullet-list">
            {activeComposer.stylisticHallmarks.map((hallmark) => (
              <li key={hallmark}>{hallmark}</li>
            ))}
          </ul>
        </section>

        <section className="knowledge-detail-section">
          <h4 className="knowledge-subheading">
            <Headphones size={16} aria-hidden="true" />
            <span>Kanonikus művei a Zenei Szalonban</span>
          </h4>
          <div className="knowledge-work-link-list">
            {composerWorks.map((work) => (
              <div key={work.id} className="knowledge-work-link-card">
                <div className="knowledge-work-link-card__info">
                  <div className="knowledge-work-link-card__meta">
                    <span className="salon-badge salon-badge--genre">
                      {GENRE_LABELS[work.genre]}
                    </span>
                    <span className="tabular-nums">{work.compositionYear}</span>
                    <span>{work.keySignature}</span>
                    <span>{formatMinutesHu(work.estimatedDurationMin)}</span>
                  </div>
                  <h5 className="knowledge-work-link-card__title">
                    {work.title}
                  </h5>
                  <p className="knowledge-work-link-card__context">
                    {work.compositionPlaceAndContext}
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="composer-open-work-btn"
                  data-work-id={work.id}
                  className="salon-btn salon-btn--primary"
                  onClick={() => onOpenWork(work.id)}
                >
                  <Headphones size={16} aria-hidden="true" />
                  <span>Megnyitás a Hallgatóteremben</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {relatedConcepts.length > 0 && (
          <section className="knowledge-detail-section">
            <h4 className="knowledge-subheading">
              <Network size={16} aria-hidden="true" />
              <span>Kapcsolódó zenei fogalmak</span>
            </h4>
            <div className="knowledge-chip-group">
              {relatedConcepts.map((concept) => (
                <button
                  key={concept.id}
                  type="button"
                  className="knowledge-chip-btn"
                  onClick={() => onOpenConcept(concept.id)}
                >
                  <Network size={14} aria-hidden="true" />
                  <span>{concept.title}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {relatedCitations.length > 0 && (
          <section className="knowledge-detail-section">
            <h4 className="knowledge-subheading">
              <Library size={16} aria-hidden="true" />
              <span>Ajánlott szakirodalom</span>
            </h4>
            <div className="knowledge-chip-group">
              {relatedCitations.map((citation) => (
                <button
                  key={citation.id}
                  type="button"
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
  );
}
