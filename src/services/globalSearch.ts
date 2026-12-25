import {
  formatComposerLifespan,
  formatHistoricalYear,
} from './historicalDate';
import { getHungarianConnectionForWork } from '../data/hungarianConnections';
import {
  LIBRARY_SHELF_LABELS,
  LIBRARY_SOURCES,
  type LibraryItemShelf,
} from '../data/librarySources';
import {
  COMPOSERS,
  ERA_LABELS,
  PERFORMERS,
  SALON_WORKS,
  formatWorkComposers,
  getComposerById,
} from '../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  KNOWLEDGE_PILLARS,
} from '../data/salonKnowledgeGraph';

export type GlobalSearchCategory =
  | 'works'
  | 'composers'
  | 'concepts'
  | 'performers'
  | 'library';

export interface GlobalSearchResultItem {
  readonly id: string;
  readonly category: GlobalSearchCategory;
  readonly targetId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly matchSnippet?: string;
  readonly libraryShelf?: LibraryItemShelf;
}

export interface GlobalSearchGroup {
  readonly category: GlobalSearchCategory;
  readonly label: string;
  readonly items: readonly GlobalSearchResultItem[];
}

export interface GlobalSearchResponse {
  readonly query: string;
  readonly normalizedQuery: string;
  readonly totalCount: number;
  readonly groups: readonly GlobalSearchGroup[];
}

export const GLOBAL_SEARCH_CATEGORY_LABELS: Readonly<
  Record<GlobalSearchCategory, string>
> = {
  works: 'Művek',
  composers: 'Zeneszerzők',
  concepts: 'Zenei fogalmak és formák',
  performers: 'Karmesterek és előadók',
  library: 'Könyvtár és források',
};

const PILLAR_TITLE_BY_ID = new Map(
  KNOWLEDGE_PILLARS.map((pillar) => [pillar.id, pillar.title]),
);

export function normalizeGlobalSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function scoreMatch(
  tokens: readonly string[],
  primaryText: string,
  secondaryText: string,
  bodyText: string,
): number {
  const normPrimary = normalizeGlobalSearchText(primaryText);
  const normSecondary = normalizeGlobalSearchText(secondaryText);
  const normFull = normalizeGlobalSearchText(
    `${primaryText} ${secondaryText} ${bodyText}`,
  );

  const matchesAll = tokens.every((token) => normFull.includes(token));
  if (!matchesAll) {
    return 0;
  }

  let score = 1;
  for (const token of tokens) {
    if (normPrimary.includes(token)) {
      score += 6;
    } else if (normSecondary.includes(token)) {
      score += 3;
    } else {
      score += 1;
    }
  }
  return score;
}

function sortByScoreAndTitle<
  T extends { readonly score: number; readonly item: GlobalSearchResultItem },
>(entries: readonly T[]): GlobalSearchResultItem[] {
  return [...entries]
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.item.title.localeCompare(right.item.title, 'hu'),
    )
    .map((entry) => entry.item);
}

export function searchSalonGlobal(
  rawQuery: string,
  options?: { readonly minLength?: number; readonly maxPerCategory?: number },
): GlobalSearchResponse {
  const minLength = options?.minLength ?? 2;
  const maxPerCategory = options?.maxPerCategory ?? 6;
  const normalizedQuery = normalizeGlobalSearchText(rawQuery);

  if (normalizedQuery.length < minLength) {
    return {
      query: rawQuery,
      normalizedQuery,
      totalCount: 0,
      groups: [],
    };
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return {
      query: rawQuery,
      normalizedQuery,
      totalCount: 0,
      groups: [],
    };
  }

  // 1. Works
  const workMatches: Array<{ score: number; item: GlobalSearchResultItem }> =
    [];
  for (const work of SALON_WORKS) {
    const composer = getComposerById(work.composerId);
    const coComposers = (work.coComposerIds ?? [])
      .map((coId) => getComposerById(coId))
      .filter((profile): profile is NonNullable<typeof profile> =>
        Boolean(profile),
      );
    const coComposerNames = coComposers
      .map((profile) => `${profile.fullName} ${profile.shortName}`)
      .join(' ');
    const primaryText = `${work.title} ${work.shortTitle} ${work.catalogNumber}`;
    const formattedYear = formatHistoricalYear(work.compositionYear);
    const secondaryText = `${composer?.fullName ?? ''} ${composer?.shortName ?? ''} ${coComposerNames} ${work.keySignature} ${work.compositionYear} ${formattedYear}`;
    const sectionText = work.formalSections
      .map(
        (section) =>
          `${section.title} ${section.structuralFunction} ${section.keySignature} ${section.musicologicalAnalysis} ${section.laymanGuide}`,
      )
      .join(' ');
    const hungarianConnection = getHungarianConnectionForWork(work.id);
    const hungarianText = hungarianConnection
      ? `${hungarianConnection.headline} ${hungarianConnection.triviaBullets.join(' ')} ${hungarianConnection.historicalAnalysis} ${hungarianConnection.laymanSummary}`
      : '';
    const bodyText = `${work.compositionPlaceAndContext} ${work.instrumentationSummary} ${work.synopsisMusicological} ${work.synopsisLayman} ${sectionText} ${hungarianText}`;

    const score = scoreMatch(tokens, primaryText, secondaryText, bodyText);
    if (score > 0) {
      workMatches.push({
        score,
        item: {
          id: `work:${work.id}`,
          category: 'works',
          targetId: work.id,
          title: work.title,
          subtitle: `${formatWorkComposers(work, 'short')} · ${formattedYear} · ${work.keySignature}`,
          badge: ERA_LABELS[work.era],
        },
      });
    }
  }

  // 2. Composers
  const composerMatches: Array<{
    score: number;
    item: GlobalSearchResultItem;
  }> = [];
  for (const composer of COMPOSERS) {
    const primaryText = `${composer.fullName} ${composer.shortName}`;
    const composerLifespan = formatComposerLifespan(
      composer.birthYear,
      composer.deathYear,
    );
    const secondaryText = `${composer.majorCenters.join(' ')} ${composer.nationalityOrOrigin} ${composerLifespan} ${composer.birthYear}${composer.deathYear ? ` ${composer.deathYear}` : ''}`;
    const timelineText = composer.biographyTimeline
      .map((m) => `${m.period} ${m.place} ${m.title} ${m.detail}`)
      .join(' ');
    const keyWorksText = composer.keyWorks
      .map((kw) => `${kw.title} ${kw.catalogOrYear} ${kw.significance}`)
      .join(' ');
    const bodyText = `${composer.portraitSummary} ${composer.laymanSummary} ${composer.stylisticHallmarks.join(' ')} ${composer.biographyNarrative} ${timelineText} ${composer.historicalLegacy} ${keyWorksText}`;

    const score = scoreMatch(tokens, primaryText, secondaryText, bodyText);
    if (score > 0) {
      composerMatches.push({
        score,
        item: {
          id: `composer:${composer.id}`,
          category: 'composers',
          targetId: composer.id,
          title: composer.fullName,
          subtitle: `${composerLifespan} · ${composer.majorCenters.slice(0, 3).join(', ')}`,
          badge: ERA_LABELS[composer.era],
        },
      });
    }
  }

  // 3. Concepts (all 70 KNOWLEDGE_NODES)
  const conceptMatches: Array<{
    score: number;
    item: GlobalSearchResultItem;
  }> = [];
  for (const node of KNOWLEDGE_NODES) {
    const pillarTitle = PILLAR_TITLE_BY_ID.get(node.pillarId) ?? node.pillarId;
    const primaryText = node.title;
    const secondaryText = `${node.summary} ${pillarTitle}`;
    const bodyText = `${node.deepExplanation} ${node.laymanExplanation}`;

    const score = scoreMatch(tokens, primaryText, secondaryText, bodyText);
    if (score > 0) {
      conceptMatches.push({
        score,
        item: {
          id: `concept:${node.id}`,
          category: 'concepts',
          targetId: node.id,
          title: node.title,
          subtitle: node.summary,
          badge: pillarTitle,
        },
      });
    }
  }

  // 4. Performers (all 102 PERFORMERS)
  const performerMatches: Array<{
    score: number;
    item: GlobalSearchResultItem;
  }> = [];
  for (const performer of PERFORMERS) {
    const primaryText = performer.name;
    const secondaryText = `${performer.role} ${performer.activeTradition} ${performer.nationalityOrOrigin}`;
    const bodyText = `${performer.artisticProfile} ${performer.laymanProfile} ${performer.careerHighlights.join(' ')}`;

    const score = scoreMatch(tokens, primaryText, secondaryText, bodyText);
    if (score > 0) {
      performerMatches.push({
        score,
        item: {
          id: `performer:${performer.id}`,
          category: 'performers',
          targetId: performer.id,
          title: performer.name,
          subtitle: performer.activeTradition,
          badge: performer.role,
        },
      });
    }
  }

  // 5. Library (96 citations + 198 Wikipedia + 39 IMSLP scores + 50 MEK OSZK + 11 related videos + 12 open-access portals = 406 sources)
  const libraryMatches: Array<{
    score: number;
    item: GlobalSearchResultItem;
  }> = [];
  for (const source of LIBRARY_SOURCES) {
    const shelfLabel = LIBRARY_SHELF_LABELS[source.shelf];
    const primaryText = `${source.title} ${source.subtitle}`;
    const secondaryText = `${source.categoryBadge} ${shelfLabel} ${source.formattedCitation ?? ''}`;
    const bodyText = `${source.summary} ${source.laymanSummary ?? ''} ${source.externalLinks.map((l) => l.label).join(' ')}`;

    const score = scoreMatch(tokens, primaryText, secondaryText, bodyText);
    if (score > 0) {
      libraryMatches.push({
        score,
        item: {
          id: `library:${source.id}`,
          category: 'library',
          targetId: source.id,
          title: source.title,
          subtitle: source.subtitle,
          badge: shelfLabel,
          libraryShelf: source.shelf,
        },
      });
    }
  }

  const candidateGroups: GlobalSearchGroup[] = [
    {
      category: 'works',
      label: GLOBAL_SEARCH_CATEGORY_LABELS.works,
      items: sortByScoreAndTitle(workMatches).slice(0, maxPerCategory),
    },
    {
      category: 'composers',
      label: GLOBAL_SEARCH_CATEGORY_LABELS.composers,
      items: sortByScoreAndTitle(composerMatches).slice(0, maxPerCategory),
    },
    {
      category: 'concepts',
      label: GLOBAL_SEARCH_CATEGORY_LABELS.concepts,
      items: sortByScoreAndTitle(conceptMatches).slice(0, maxPerCategory),
    },
    {
      category: 'performers',
      label: GLOBAL_SEARCH_CATEGORY_LABELS.performers,
      items: sortByScoreAndTitle(performerMatches).slice(0, maxPerCategory),
    },
    {
      category: 'library',
      label: GLOBAL_SEARCH_CATEGORY_LABELS.library,
      items: sortByScoreAndTitle(libraryMatches).slice(0, maxPerCategory),
    },
  ];

  const nonEmptyGroups = candidateGroups.filter(
    (group) => group.items.length > 0,
  );
  const totalCount = nonEmptyGroups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  );

  return {
    query: rawQuery,
    normalizedQuery,
    totalCount,
    groups: nonEmptyGroups,
  };
}
