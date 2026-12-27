import { useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  GitBranch,
  Headphones,
  History,
  LayoutGrid,
  Library,
  List,
  Music,
  Network,
  Sparkles,
} from 'lucide-react';
import { getRelatedVideosForComposer } from '../../data/relatedVideos';
import {
  COMPOSERS,
  ERA_LABELS,
  GENRE_LABELS,
  getWorkById,
  getWorksForComposer,
} from '../../data/salonCatalog';
import {
  getCitationsForWork,
  getNodesForWork,
} from '../../data/salonKnowledgeGraph';
import {
  formatComposerLifespan,
  formatHistoricalYear,
} from '../../services/historicalDate';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import { useSalonState } from '../../state/SalonStateContext';
import type { KnowledgeNode, LiteratureCitation } from '../../types/musicology';
import { formatMinutesHu } from '../../utils/formatTime';
import { PortraitAvatar } from '../common/PortraitAvatar';
import { RelatedVideosSection } from '../common/RelatedVideosSection';
import { ScrollableRibbon } from '../common/ScrollableRibbon';
import { ShareLinkButton } from '../common/ShareLinkButton';

export interface ComposersPillarProps {
  readonly selectedComposerId: string;
  readonly showLaymanLayer: boolean;
  readonly onSelectComposer: (composerId: string) => void;
  readonly onOpenWork: (workId: string) => void;
  readonly onOpenConcept: (conceptId: string) => void;
  readonly onOpenLiterature: (citationId: string) => void;
}

function formatComposerYears(birthYear: number, deathYear?: number): string {
  return formatComposerLifespan(birthYear, deathYear);
}

export function ComposersPillar({
  selectedComposerId,
  showLaymanLayer,
  onSelectComposer,
  onOpenWork,
  onOpenConcept,
  onOpenLiterature,
}: ComposersPillarProps) {
  const { openKnowledgeGraph } = useSalonState();
  const [viewMode, setViewMode] = useState<'ribbon' | 'list'>('ribbon');
  const detailPanelRef = useRef<HTMLElement | null>(null);
  const activeComposer =
    COMPOSERS.find((composer) => composer.id === selectedComposerId) ??
    COMPOSERS[0];

  if (!activeComposer) {
    return null;
  }

  const handleSelectComposerFromList = (composerId: string) => {
    onSelectComposer(composerId);
    detailPanelRef.current?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const composerWorks = getWorksForComposer(activeComposer.id);
  const relatedVideos = getRelatedVideosForComposer(activeComposer.id);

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
    <div className="knowledge-editorial-layout">
      <div className="knowledge-pillar-bar">
        <span className="knowledge-pillar-bar__label tabular-nums">
          {COMPOSERS.length} zeneszerző a Szalonban
        </span>
        <div
          className="knowledge-view-toggle"
          role="group"
          aria-label="Zeneszerzők megjelenítési módja"
        >
          <button
            type="button"
            data-testid="composers-view-ribbon-btn"
            className={`knowledge-view-toggle__btn${viewMode === 'ribbon' ? ' knowledge-view-toggle__btn--active' : ''}`}
            aria-pressed={viewMode === 'ribbon'}
            onClick={() => setViewMode('ribbon')}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>Szalag</span>
          </button>
          <button
            type="button"
            data-testid="composers-view-list-btn"
            className={`knowledge-view-toggle__btn${viewMode === 'list' ? ' knowledge-view-toggle__btn--active' : ''}`}
            aria-pressed={viewMode === 'list'}
            onClick={() => setViewMode('list')}
          >
            <List size={15} aria-hidden="true" />
            <span>Lista</span>
          </button>
        </div>
      </div>

      {viewMode === 'ribbon' ? (
        <ScrollableRibbon
          id="composers"
          ariaLabel="Zeneszerzők listája"
          itemCount={COMPOSERS.length}
          trackClassName="knowledge-selector-ribbon"
          role="region"
        >
          {COMPOSERS.map((composer) => {
            const isSelected = composer.id === activeComposer.id;

            return (
              <button
                key={composer.id}
                type="button"
                data-testid="composer-card"
                data-composer-id={composer.id}
                data-active={String(isSelected)}
                aria-pressed={isSelected}
                className={`knowledge-ribbon-btn${isSelected ? ' knowledge-ribbon-btn--active' : ''}`}
                onClick={() => onSelectComposer(composer.id)}
              >
                <PortraitAvatar
                  name={composer.fullName}
                  portrait={composer.portrait}
                  size="sm"
                />
                <span className="knowledge-ribbon-btn__text">
                  <span className="knowledge-ribbon-btn__name">
                    {composer.shortName}
                  </span>
                  <span className="knowledge-ribbon-btn__meta tabular-nums">
                    {formatComposerYears(composer.birthYear, composer.deathYear)}
                  </span>
                </span>
              </button>
            );
          })}
        </ScrollableRibbon>
      ) : (
        <div className="knowledge-index-panel">
          <div
            data-testid="composers-index-list"
            className="knowledge-index-list"
            role="region"
            aria-label="Zeneszerzők indexlistája"
          >
            {COMPOSERS.map((composer) => {
              const isSelected = composer.id === activeComposer.id;
              const worksCount = getWorksForComposer(composer.id).length;

              return (
                <button
                  key={composer.id}
                  type="button"
                  data-testid="composer-card"
                  data-composer-id={composer.id}
                  data-active={String(isSelected)}
                  aria-pressed={isSelected}
                  className={`knowledge-index-row${isSelected ? ' knowledge-index-row--active' : ''}`}
                  onClick={() => handleSelectComposerFromList(composer.id)}
                >
                  <span className="knowledge-index-row__lead">
                    <PortraitAvatar
                      name={composer.fullName}
                      portrait={composer.portrait}
                      size="sm"
                    />
                    <span className="knowledge-index-row__text">
                      <span className="knowledge-index-row__title">
                        {composer.fullName}
                      </span>
                      <span className="knowledge-index-row__meta tabular-nums">
                        <span>
                          {formatComposerYears(
                            composer.birthYear,
                            composer.deathYear,
                          )}
                        </span>
                      </span>
                    </span>
                  </span>
                  <span className="knowledge-index-row__badges">
                    <span className="knowledge-index-row__pillar">
                      {ERA_LABELS[composer.era]}
                    </span>
                    <span className="knowledge-index-row__count tabular-nums">
                      {worksCount} mű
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
        data-testid="composer-detail-panel"
        className="knowledge-detail-panel knowledge-detail-panel--full"
        aria-labelledby="composer-detail-heading"
      >
        <header className="knowledge-detail-panel__header knowledge-detail-panel__header--with-portrait">
          <div className="knowledge-detail-hero">
            <PortraitAvatar
              name={activeComposer.fullName}
              portrait={activeComposer.portrait}
              size="lg"
              variant="museum"
              showCaption
              className="knowledge-detail-hero__portrait"
            />
            <div className="knowledge-detail-hero__meta">
              <div className="knowledge-detail-panel__top-row">
                <div className="knowledge-detail-panel__badges">
                  <span className="salon-badge salon-badge--era">
                    {ERA_LABELS[activeComposer.era]}
                  </span>
                  <span className="salon-badge salon-badge--genre tabular-nums">
                    {formatComposerYears(
                      activeComposer.birthYear,
                      activeComposer.deathYear,
                    )}
                  </span>
                </div>
                <ShareLinkButton
                  url={buildAbsoluteSalonUrl({
                    view: 'knowledge-graph',
                    pillarTab: 'composers',
                    entityId: activeComposer.id,
                  })}
                  testId="composer-share-link-btn"
                  ariaLabel={`Zeneszerző linkjének másolása: ${activeComposer.fullName}`}
                />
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
                {activeComposer.deathDateAndPlace && (
                  <div className="knowledge-bio-facts__item">
                    <dt>Elhunyt</dt>
                    <dd>{activeComposer.deathDateAndPlace}</dd>
                  </div>
                )}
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

        <div className="knowledge-editorial-columns knowledge-editorial-columns--portrait">
          <div className="knowledge-editorial-columns__primary">
            <section className="knowledge-detail-section">
              <span className="knowledge-layer-label">Zenetudományi portré</span>
              <p className="essay-prose knowledge-detail-prose knowledge-editorial-prose--wide">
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
                    className="essay-prose knowledge-detail-prose knowledge-editorial-prose--wide"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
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
              <p className="essay-prose knowledge-detail-prose knowledge-editorial-prose--wide">
                {activeComposer.historicalLegacy}
              </p>
              {activeComposer.id === 'bach' && (
                <button
                  type="button"
                  data-testid="composer-bach-lineage-btn"
                  className="salon-btn salon-btn--primary knowledge-legacy-lineage-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'lineage',
                      entityId: 'lineage-bach-modern-legacy',
                    })
                  }
                >
                  <GitBranch size={16} aria-hidden="true" />
                  <span>Bach öröksége a modern zenében (Hatáslánc)</span>
                </button>
              )}
              {(activeComposer.id === 'stravinsky' ||
                activeComposer.id === 'bartok') && (
                <button
                  type="button"
                  data-testid="composer-stravinsky-lineage-btn"
                  className="salon-btn salon-btn--primary knowledge-legacy-lineage-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'lineage',
                      entityId: 'lineage-rhythm-percussive-strings',
                    })
                  }
                >
                  <GitBranch size={16} aria-hidden="true" />
                  <span>
                    Sztravinszkij és Bartók ritmikája a rockban és metálban
                    (Hatáslánc)
                  </span>
                </button>
              )}
              {(activeComposer.id === 'paganini' ||
                activeComposer.id === 'dvorak' ||
                activeComposer.id === 'mozart' ||
                activeComposer.id === 'rachmaninoff') && (
                <button
                  type="button"
                  data-testid="composer-concerto-soloist-lineage-btn"
                  className="salon-btn salon-btn--primary knowledge-legacy-lineage-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'lineage',
                      entityId: 'lineage-concerto-soloist',
                    })
                  }
                >
                  <GitBranch size={16} aria-hidden="true" />
                  <span>
                    A versenymű, a szólista születése és az individuum útja
                    (Hatáslánc)
                  </span>
                </button>
              )}
              {(activeComposer.id === 'berlioz' ||
                activeComposer.id === 'smetana' ||
                activeComposer.id === 'holst' ||
                activeComposer.id === 'john-williams') && (
                <button
                  type="button"
                  data-testid="composer-storytelling-lineage-btn"
                  className="salon-btn salon-btn--primary knowledge-legacy-lineage-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'lineage',
                      entityId: 'lineage-symphonic-storytelling',
                    })
                  }
                >
                  <GitBranch size={16} aria-hidden="true" />
                  <span>
                    Szimfonikus mesemondás: programzenétől a filmzenéig és az
                    interaktív világokig (Hatáslánc)
                  </span>
                </button>
              )}
              {(activeComposer.id === 'schubert' ||
                activeComposer.id === 'chopin' ||
                activeComposer.id === 'satie' ||
                activeComposer.id === 'debussy' ||
                activeComposer.id === 'vaughan-williams') && (
                <button
                  type="button"
                  data-testid="composer-night-nature-lineage-btn"
                  className="salon-btn salon-btn--primary knowledge-legacy-lineage-btn"
                  onClick={() =>
                    openKnowledgeGraph({
                      pillarTab: 'lineage',
                      entityId: 'lineage-night-nature-timbre',
                    })
                  }
                >
                  <GitBranch size={16} aria-hidden="true" />
                  <span>
                    Éjszaka, természet és hangszín-költészet: a temzei bárkától
                    a 21. századi csendig (Hatáslánc)
                  </span>
                </button>
              )}
            </section>
          </div>

          <aside
            className="knowledge-editorial-columns__companion"
            aria-label="Stílusjegyek, kanonikus művek és alkotói idővonal"
          >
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
                        <span className="tabular-nums">
                          {formatHistoricalYear(work.compositionYear)}
                        </span>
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
                            Megnyitás a Hallgatóteremben:{' '}
                            {highlightedWork.shortTitle}
                          </span>
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          </aside>
        </div>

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

        {relatedVideos.length > 0 && (
          <RelatedVideosSection
            videos={relatedVideos}
            kicker="ARCHÍV INTERJÚK, PORTRÉK ÉS FELDOLGOZÁSOK"
            heading="Kapcsolódó videók és archív felvételek"
            lead="A videó elindításakor a háttérben szóló Hallgatóterem automatikusan szünetre vált."
            showLaymanLayer={showLaymanLayer}
            testId="composer-related-videos"
          />
        )}

        {(relatedConcepts.length > 0 || relatedCitations.length > 0) && (
          <div className="knowledge-editorial-footer-grid">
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
          </div>
        )}

        <footer
          data-testid="composer-wikipedia-attribution"
          className="knowledge-wiki-footer"
        >
          <div className="knowledge-wiki-footer__info">
            <Award size={16} aria-hidden="true" />
            <span>{activeComposer.wikipediaAttribution}</span>
          </div>
          <div className="knowledge-wiki-footer__links">
            {activeComposer.wikipediaHuUrl && (
              <a
                href={activeComposer.wikipediaHuUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="composer-wikipedia-hu-link"
                className="knowledge-wiki-footer__link"
              >
                <span>Magyar Wikipédia</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {activeComposer.wikipediaUrl !== activeComposer.wikipediaHuUrl && (
              <a
                href={activeComposer.wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="composer-wikipedia-link"
                className="knowledge-wiki-footer__link"
              >
                <span>
                  {activeComposer.wikipediaUrl.includes('hu.wikipedia.org')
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
