import { formatHistoricalYear } from './historicalDate';
import type { ListenedFilterStatus } from '../types/listenerState';
import type {
  ComposerProfile,
  EraId,
  GenreId,
  MusicalWork,
} from '../types/musicology';

export type CatalogSortOrder =
  | 'chronological'
  | 'title'
  | 'duration-asc'
  | 'duration-desc';

export interface CatalogFilterCriteria {
  readonly query?: string;
  readonly composerId?: string | 'all';
  readonly era?: EraId | 'all';
  readonly genre?: GenreId | 'all';
  readonly conceptId?: string | 'all';
  readonly performerId?: string | 'all';
  readonly listenedStatus?: ListenedFilterStatus;
  readonly listenedWorkIds?: readonly string[];
  readonly favoritesOnly?: boolean;
  readonly favoriteWorkIds?: readonly string[];
  readonly maxDurationMin?: number | null;
  readonly sortBy?: CatalogSortOrder;
}

export interface CatalogFilterFacets {
  readonly eras: readonly { readonly id: EraId; readonly count: number }[];
  readonly genres: readonly { readonly id: GenreId; readonly count: number }[];
  readonly composers: readonly {
    readonly id: string;
    readonly name: string;
    readonly count: number;
  }[];
}

export function normalizeSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function workMatchesConcept(work: MusicalWork, conceptId: string): boolean {
  if (work.knowledgeNodeIds.includes(conceptId)) {
    return true;
  }
  return work.formalSections.some((section) =>
    section.relatedConceptIds.includes(conceptId),
  );
}

function workMatchesPerformer(work: MusicalWork, performerId: string): boolean {
  return work.recordings.some((recording) =>
    recording.performerIds.includes(performerId),
  );
}

function buildWorkSearchHaystack(
  work: MusicalWork,
  composerMap: ReadonlyMap<string, ComposerProfile>,
): string {
  const composer = composerMap.get(work.composerId);
  const parts: string[] = [
    work.title,
    work.shortTitle,
    work.catalogNumber,
    work.keySignature,
    String(work.compositionYear),
    formatHistoricalYear(work.compositionYear),
    work.instrumentationSummary,
    work.synopsisMusicological,
    work.synopsisLayman,
  ];

  if (composer) {
    parts.push(composer.fullName, composer.shortName);
  }

  if (work.coComposerIds) {
    for (const coComposerId of work.coComposerIds) {
      const coComposer = composerMap.get(coComposerId);
      if (coComposer) {
        parts.push(coComposer.fullName, coComposer.shortName);
      }
    }
  }

  for (const section of work.formalSections) {
    parts.push(section.title, section.structuralFunction, section.keySignature);
  }

  for (const recording of work.recordings) {
    parts.push(
      recording.performerSummary,
      recording.ensembleOrInstrument,
      recording.labelOrVenue,
    );
  }

  return normalizeSearchText(parts.join(' '));
}

export function filterCatalogWorks(
  works: readonly MusicalWork[],
  criteria: CatalogFilterCriteria = {},
  composers: readonly ComposerProfile[] = [],
): MusicalWork[] {
  const composerMap = new Map<string, ComposerProfile>(
    composers.map((composer) => [composer.id, composer]),
  );
  const favoriteSet = new Set(criteria.favoriteWorkIds ?? []);
  const listenedSet = new Set(criteria.listenedWorkIds ?? []);
  const normalizedQuery = criteria.query
    ? normalizeSearchText(criteria.query)
    : '';
  const queryTokens = normalizedQuery
    ? normalizedQuery.split(/\s+/).filter(Boolean)
    : [];

  const filtered = works.filter((work) => {
    if (criteria.era && criteria.era !== 'all' && work.era !== criteria.era) {
      return false;
    }

    if (
      criteria.genre &&
      criteria.genre !== 'all' &&
      work.genre !== criteria.genre
    ) {
      return false;
    }

    if (
      criteria.composerId &&
      criteria.composerId !== 'all' &&
      work.composerId !== criteria.composerId &&
      !work.coComposerIds?.includes(criteria.composerId)
    ) {
      return false;
    }

    if (
      criteria.conceptId &&
      criteria.conceptId !== 'all' &&
      !workMatchesConcept(work, criteria.conceptId)
    ) {
      return false;
    }

    if (
      criteria.performerId &&
      criteria.performerId !== 'all' &&
      !workMatchesPerformer(work, criteria.performerId)
    ) {
      return false;
    }

    if (criteria.listenedStatus === 'listened' && !listenedSet.has(work.id)) {
      return false;
    }

    if (criteria.listenedStatus === 'unlistened' && listenedSet.has(work.id)) {
      return false;
    }

    if (criteria.favoritesOnly && !favoriteSet.has(work.id)) {
      return false;
    }

    if (
      typeof criteria.maxDurationMin === 'number' &&
      Number.isFinite(criteria.maxDurationMin) &&
      criteria.maxDurationMin > 0 &&
      work.estimatedDurationMin > criteria.maxDurationMin
    ) {
      return false;
    }

    if (queryTokens.length > 0) {
      const haystack = buildWorkSearchHaystack(work, composerMap);
      const matchesAllTokens = queryTokens.every((token) =>
        haystack.includes(token),
      );
      if (!matchesAllTokens) {
        return false;
      }
    }

    return true;
  });

  const sortOrder: CatalogSortOrder = criteria.sortBy ?? 'chronological';

  return [...filtered].sort((left, right) => {
    switch (sortOrder) {
      case 'chronological':
        return (
          left.compositionYear - right.compositionYear ||
          left.title.localeCompare(right.title, 'hu')
        );
      case 'title':
        return left.title.localeCompare(right.title, 'hu');
      case 'duration-asc':
        return (
          left.estimatedDurationMin - right.estimatedDurationMin ||
          left.compositionYear - right.compositionYear
        );
      case 'duration-desc':
        return (
          right.estimatedDurationMin - left.estimatedDurationMin ||
          left.compositionYear - right.compositionYear
        );
    }
  });
}

export function getAvailableFilterFacets(
  works: readonly MusicalWork[],
  composers: readonly ComposerProfile[],
): CatalogFilterFacets {
  const eraCounts = new Map<EraId, number>();
  const genreCounts = new Map<GenreId, number>();
  const composerCounts = new Map<string, number>();

  for (const work of works) {
    eraCounts.set(work.era, (eraCounts.get(work.era) ?? 0) + 1);
    genreCounts.set(work.genre, (genreCounts.get(work.genre) ?? 0) + 1);
    composerCounts.set(
      work.composerId,
      (composerCounts.get(work.composerId) ?? 0) + 1,
    );
    if (work.coComposerIds) {
      for (const coComposerId of work.coComposerIds) {
        composerCounts.set(
          coComposerId,
          (composerCounts.get(coComposerId) ?? 0) + 1,
        );
      }
    }
  }

  return {
    eras: Array.from(eraCounts.entries()).map(([id, count]) => ({ id, count })),
    genres: Array.from(genreCounts.entries()).map(([id, count]) => ({
      id,
      count,
    })),
    composers: composers
      .filter((composer) => (composerCounts.get(composer.id) ?? 0) > 0)
      .map((composer) => ({
        id: composer.id,
        name: composer.shortName,
        count: composerCounts.get(composer.id) ?? 0,
      })),
  };
}
