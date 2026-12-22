import {
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  Headphones,
  History,
  Library,
  Music,
  Network,
  Sparkles,
  User,
} from 'lucide-react';
import {
  COMPOSERS,
  ERA_LABELS,
  GENRE_LABELS,
  SALON_WORKS,
  getWorkById,
} from '../../data/salonCatalog';
import {
  getCitationsForWork,
  getNodesForWork,
} from '../../data/salonKnowledgeGraph';
import type { KnowledgeNode, LiteratureCitation } from '../../types/musicology';
import { formatMinutesHu } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';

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
  const narrativeParagraphs = activeComposer.biographyNarrative
    .split('\n\n')
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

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
              <div className="knowledge-list-card__media-row">
                <PortraitAvatar
                  name={composer.fullName}
                  portrait={composer.portrait}
                  size="md"
                />
                <div className="knowledge-list-card__media-body">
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
                </div>
              </div>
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
        <header className="knowledge-detail-panel__header knowledge-detail-panel__header--with-portrait">
          <div className="knowledge-detail-hero">
            <PortraitAvatar
              name={activeComposer.fullName}
              portrait={activeComposer.portrait}
              size="lg"
              showCaption
              className="knowledge-detail-hero__portrait"
            />
            <div className="knowledge-detail-hero__meta">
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

              <dl
                data-testid="composer-biography-facts"
                className="knowledge-bio-facts"
              >
                <div className="knowledge-bio-facts__item">
                  <dt>Született</dt>
                  <dd>{activeComposer.birthDateAndPlace}</dd>
                </div>
                <div className="knowledge-bio-facts__item">
                  <dt>Elhunyt</dt>
                  <dd>{activeComposer.deathDateAndPlace}</dd>
                </div>
                <div className="knowledge-bio-facts__item">
                  <dt>Származás</dt>
                  <dd>{activeComposer.nationalityOrOrigin}</dd>
                </div>
                <div className="knowledge-bio-facts__item">
                  <dt>Főbb alkotói központok</dt>
                  <dd>{activeComposer.majorCenters.join(', ')}</dd>
                </div>
              </dl>
            </div>
          </div>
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

        <section
          data-testid="composer-biography-narrative"
          className="knowledge-detail-section"
        >
          <h4 className="knowledge-subheading">
            <BookOpen size={16} aria-hidden="true" />
            <span>Életrajz és zenetörténeti ív</span>
          </h4>
          <div className="knowledge-bio-narrative">
            {narrativeParagraphs.map((paragraph, index) => (
              <p
                key={`${activeComposer.id}-bio-${index}`}
                className="essay-prose knowledge-detail-prose"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section
          data-testid="composer-biography-timeline"
          className="knowledge-detail-section"
        >
          <h4 className="knowledge-subheading">
            <History size={16} aria-hidden="true" />
            <span>Alkotói idővonal</span>
          </h4>
          <ol className="knowledge-timeline">
            {activeComposer.biographyTimeline.map((milestone) => {
              const highlightedWork = milestone.highlightsSalonWorkId
                ? getWorkById(milestone.highlightsSalonWorkId)
                : undefined;

              return (
                <li
                  key={`${activeComposer.id}-${milestone.period}-${milestone.title}`}
                  data-testid="composer-timeline-item"
                  data-highlighted={String(Boolean(highlightedWork))}
                  className={`knowledge-timeline__item${highlightedWork ? ' knowledge-timeline__item--highlighted' : ''}`}
                >
                  <div className="knowledge-timeline__meta">
                    <span className="knowledge-timeline__period tabular-nums">
                      {milestone.period}
                    </span>
                    <span className="knowledge-timeline__place">
                      {milestone.place}
                    </span>
                    {highlightedWork && (
                      <span className="salon-badge salon-badge--era">
                        Szalon-mű keletkezése
                      </span>
                    )}
                  </div>
                  <h5 className="knowledge-timeline__title">
                    {milestone.title}
                  </h5>
                  <p className="knowledge-timeline__detail">
                    {milestone.detail}
                  </p>
                  {highlightedWork && (
                    <button
                      type="button"
                      data-testid="timeline-open-work-btn"
                      data-work-id={highlightedWork.id}
                      className="salon-btn knowledge-timeline__work-btn"
                      onClick={() => onOpenWork(highlightedWork.id)}
                    >
                      <Headphones size={16} aria-hidden="true" />
                      <span>
                        Megnyitás a Hallgatóteremben: {highlightedWork.shortTitle}
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </section>

        <section
          data-testid="composer-legacy-section"
          className="knowledge-detail-section"
        >
          <h4 className="knowledge-subheading">
            <Compass size={16} aria-hidden="true" />
            <span>Elődök és zenetörténeti örökség</span>
          </h4>
          <div className="knowledge-influences-row">
            {activeComposer.historicalInfluences.map((influence) => (
              <span
                key={influence}
                className="salon-badge salon-badge--genre knowledge-influence-pill"
              >
                {influence}
              </span>
            ))}
          </div>
          <p className="essay-prose knowledge-detail-prose">
            {activeComposer.historicalLegacy}
          </p>
        </section>

        <section
          data-testid="composer-key-works"
          className="knowledge-detail-section"
        >
          <h4 className="knowledge-subheading">
            <Music size={16} aria-hidden="true" />
            <span>További kulcsművek</span>
          </h4>
          <div className="knowledge-key-works-grid">
            {activeComposer.keyWorks.map((keyWork) => (
              <div key={keyWork.title} className="knowledge-key-work-card">
                <div className="knowledge-key-work-card__top">
                  <h5 className="knowledge-key-work-card__title">
                    {keyWork.title}
                  </h5>
                  <span className="salon-badge salon-badge--genre tabular-nums">
                    {keyWork.catalogOrYear}
                  </span>
                </div>
                <p className="knowledge-key-work-card__significance">
                  {keyWork.significance}
                </p>
              </div>
            ))}
          </div>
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

        <footer
          data-testid="composer-wikipedia-attribution"
          className="knowledge-wiki-footer"
        >
          <div className="knowledge-wiki-footer__info">
            <Award size={16} aria-hidden="true" />
            <span>{activeComposer.wikipediaAttribution}</span>
          </div>
          <a
            href={activeComposer.wikipediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="composer-wikipedia-link"
            className="knowledge-wiki-footer__link"
          >
            <span>Wikipédia szócikk</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </footer>
      </article>
    </div>
  );
}
