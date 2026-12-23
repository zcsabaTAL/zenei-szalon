import { BookMarked, BookOpen, Compass, ScrollText } from 'lucide-react';
import { LITERATURE_CITATIONS } from '../../data/salonKnowledgeGraph';
import type { WorkSourceCriticism } from '../../data/sourceCriticism';

const CITATION_BY_ID = new Map(
  LITERATURE_CITATIONS.map((citation) => [citation.id, citation]),
);

export interface SourceCriticismCardProps {
  readonly data: WorkSourceCriticism;
  readonly showLaymanLayer: boolean;
  readonly onOpenCitation: (citationId: string) => void;
}

export function SourceCriticismCard({
  data,
  showLaymanLayer,
  onOpenCitation,
}: SourceCriticismCardProps) {
  const resolvedCitations = data.citationIds
    .map((id) => CITATION_BY_ID.get(id))
    .filter((citation): citation is NonNullable<typeof citation> =>
      Boolean(citation),
    );

  return (
    <article
      data-testid="player-source-criticism"
      className="source-criticism-card"
      aria-labelledby="source-criticism-heading"
    >
      <header className="source-criticism-card__header">
        <span className="salon-kicker">
          Forrás-, kézirat- és kiadástörténeti műhely
        </span>
        <h3
          id="source-criticism-heading"
          className="source-criticism-card__title"
        >
          <ScrollText size={19} aria-hidden="true" />
          <span>{data.headline}</span>
        </h3>
      </header>

      <section
        data-testid="source-autograph-box"
        className="source-criticism-card__autograph"
        aria-label="Autográf és elsődleges forrás"
      >
        <h4 className="source-criticism-card__subhead">
          Autográf és elsődleges forrás
        </h4>
        <p className="essay-prose source-criticism-card__prose">
          {data.autographAndPrimarySource}
        </p>
      </section>

      <section
        className="source-criticism-card__milestones-section"
        aria-label="Kiadástörténeti mérföldkövek"
      >
        <h4 className="source-criticism-card__subhead">
          Kiadástörténeti mérföldkövek
        </h4>
        <ol className="source-criticism-card__milestones">
          {data.editionMilestones.map((milestone) => (
            <li
              key={`${milestone.yearOrEra}-${milestone.label}`}
              data-testid="source-edition-milestone"
              className="source-criticism-card__milestone"
            >
              <span className="source-criticism-card__milestone-year tabular-nums">
                {milestone.yearOrEra}
              </span>
              <div className="source-criticism-card__milestone-body">
                <strong className="source-criticism-card__milestone-label">
                  {milestone.label}
                </strong>
                <p className="source-criticism-card__milestone-detail">
                  {milestone.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        data-testid="source-interpretive-crux"
        className="source-criticism-card__crux"
        aria-label="Forráskritikai és előadástörténeti kulcskérdés"
      >
        <h4 className="source-criticism-card__subhead source-criticism-card__subhead--icon">
          <Compass size={15} aria-hidden="true" />
          <span>Forráskritikai és előadástörténeti kulcskérdés</span>
        </h4>
        <p className="essay-prose source-criticism-card__prose">
          {data.interpretiveCrux}
        </p>
      </section>

      {showLaymanLayer && (
        <aside
          data-testid="source-criticism-layman"
          className="layman-callout source-criticism-card__layman"
          aria-label="Közérthető forráskritikai összefoglaló"
        >
          <div className="player-synopsis-card__layman-header">
            <BookOpen size={16} aria-hidden="true" />
            <span>Közérthető összefoglaló</span>
          </div>
          <p className="essay-prose player-synopsis-card__layman-text">
            {data.laymanTakeaway}
          </p>
        </aside>
      )}

      {resolvedCitations.length > 0 && (
        <div className="source-criticism-card__citations">
          <span className="source-criticism-card__citations-label">
            Kapcsolódó szakirodalmi hivatkozások
          </span>
          <div className="source-criticism-card__citation-chips">
            {resolvedCitations.map((citation) => (
              <button
                key={citation.id}
                type="button"
                data-testid="source-criticism-citation-btn"
                data-citation-id={citation.id}
                className="source-criticism-card__citation-btn"
                aria-label={`Szakirodalom megnyitása: ${citation.author} (${citation.year})`}
                onClick={() => onOpenCitation(citation.id)}
              >
                <BookMarked size={15} aria-hidden="true" />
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
