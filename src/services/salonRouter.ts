import { LIBRARY_SOURCES, type LibraryShelfId } from '../data/librarySources';
import {
  LINEAGE_THREADS,
  getLineageThreadById,
} from '../data/lineageThreads';
import {
  COMPOSERS,
  PERFORMERS,
  getComposerById,
  getPerformerById,
  getWorkById,
} from '../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../data/salonKnowledgeGraph';
import type { KnowledgePillarTab } from '../state/SalonStateContext';

export type PlayerTabId = 'structure' | 'ab' | 'sources';

export type SalonRoute =
  | { readonly view: 'catalog' }
  | {
      readonly view: 'player';
      readonly workId: string;
      readonly recordingId?: string;
      readonly seekSec?: number;
      readonly tab?: PlayerTabId;
    }
  | {
      readonly view: 'knowledge-graph';
      readonly pillarTab: KnowledgePillarTab;
      readonly entityId?: string | null;
      readonly presentationSlide?: number | null;
    }
  | {
      readonly view: 'library';
      readonly shelf: LibraryShelfId;
      readonly itemId?: string | null;
      readonly query?: string;
    }
  | { readonly view: 'lab' };

const DEFAULT_BASE_URL = 'https://zcsabatal.github.io/zenei-szalon/';
const MAX_LIBRARY_QUERY_LENGTH = 120;

const VALID_LIBRARY_SHELVES: ReadonlySet<string> = new Set<LibraryShelfId>([
  'all',
  'journals',
  'monographs',
  'wikipedia',
  'scores',
  'mek',
  'videos',
  'portals',
]);

const PILLAR_SEGMENT_BY_TAB: Readonly<Record<KnowledgePillarTab, string>> = {
  composers: 'zeneszerzo',
  performers: 'eloado',
  concepts: 'fogalom',
  literature: 'szakirodalom',
  lineage: 'hataslanc',
};

const PILLAR_DEFAULT_TITLE: Readonly<Record<KnowledgePillarTab, string>> = {
  composers: 'Zeneszerzők',
  performers: 'Karmesterek és előadók',
  concepts: 'Zenei fogalmak és formák',
  literature: 'Szakirodalom és források',
  lineage: 'Idővonal és hatásláncok',
};

function safeDecodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function parsePlayerTab(raw: string | null): PlayerTabId | undefined {
  if (!raw) {
    return undefined;
  }
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'structure' || normalized === 'terkep') {
    return 'structure';
  }
  if (normalized === 'ab') {
    return 'ab';
  }
  if (normalized === 'sources' || normalized === 'forrasok') {
    return 'sources';
  }
  return undefined;
}

export interface ParseSalonHashOptions {
  readonly favoriteRecordingIds?: readonly string[];
}

export function parseSalonHash(
  rawHash: string,
  options?: ParseSalonHashOptions,
): SalonRoute | null {
  const trimmed = rawHash.trim();
  if (trimmed === '' || trimmed === '#' || trimmed === '#/') {
    return null;
  }

  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;
  const queryIndex = withoutHash.indexOf('?');
  const rawPath =
    queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const rawQuery = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : '';

  const segments = rawPath
    .split('/')
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0)
    .map(safeDecodeSegment);

  if (segments.length === 0) {
    return null;
  }

  let params: URLSearchParams;
  try {
    params = new URLSearchParams(rawQuery);
  } catch {
    params = new URLSearchParams();
  }

  const head = segments[0]?.toLowerCase() ?? '';
  const second = segments[1]?.trim() ?? '';

  switch (head) {
    case 'muvek':
      return { view: 'catalog' };

    case 'mu': {
      const work = second ? getWorkById(second) : undefined;
      if (!work) {
        return { view: 'catalog' };
      }

      const rawRecordingId = params.get('felvetel')?.trim() ?? '';
      const matchedRecording = rawRecordingId
        ? work.recordings.find((rec) => rec.id === rawRecordingId)
        : undefined;
      const favoriteRecording =
        !matchedRecording && options?.favoriteRecordingIds?.length
          ? work.recordings.find((rec) =>
              options.favoriteRecordingIds!.includes(rec.id),
            )
          : undefined;
      const recording =
        matchedRecording ?? favoriteRecording ?? work.recordings[0];

      let seekSec: number | undefined;
      const rawTime = params.get('t')?.trim() ?? '';
      if (rawTime.length > 0) {
        const parsedTime = Number(rawTime);
        if (Number.isFinite(parsedTime) && parsedTime >= 0) {
          const maxDuration = recording
            ? recording.totalDurationSec
            : Number.MAX_SAFE_INTEGER;
          seekSec = Math.min(Math.floor(parsedTime), maxDuration);
        }
      }

      if (seekSec === undefined && recording) {
        const rawSectionId = params.get('szakasz')?.trim() ?? '';
        if (rawSectionId.length > 0) {
          const matchedTiming = recording.sectionTimings.find(
            (timing) => timing.sectionId === rawSectionId,
          );
          if (matchedTiming) {
            seekSec = Math.min(
              Math.max(0, Math.floor(matchedTiming.startSec)),
              recording.totalDurationSec,
            );
          }
        }
      }

      const tab = parsePlayerTab(params.get('ful'));

      return {
        view: 'player',
        workId: work.id,
        ...(recording ? { recordingId: recording.id } : {}),
        ...(seekSec !== undefined ? { seekSec } : {}),
        ...(tab ? { tab } : {}),
      };
    }

    case 'zeneszerzo': {
      const validId =
        second && COMPOSERS.some((composer) => composer.id === second)
          ? second
          : null;
      return {
        view: 'knowledge-graph',
        pillarTab: 'composers',
        entityId: validId,
      };
    }

    case 'eloado': {
      const validId =
        second && PERFORMERS.some((performer) => performer.id === second)
          ? second
          : null;
      return {
        view: 'knowledge-graph',
        pillarTab: 'performers',
        entityId: validId,
      };
    }

    case 'fogalom': {
      const validId =
        second && KNOWLEDGE_NODES.some((node) => node.id === second)
          ? second
          : null;
      return {
        view: 'knowledge-graph',
        pillarTab: 'concepts',
        entityId: validId,
      };
    }

    case 'szakirodalom': {
      const validId =
        second &&
        LITERATURE_CITATIONS.some((citation) => citation.id === second)
          ? second
          : null;
      return {
        view: 'knowledge-graph',
        pillarTab: 'literature',
        entityId: validId,
      };
    }

    case 'hataslanc': {
      const validId =
        second && LINEAGE_THREADS.some((thread) => thread.id === second)
          ? second
          : null;

      const rawEloadas = params.get('eloadas')?.trim().toLowerCase() ?? '';
      const isPresentationMode =
        rawEloadas === '1' || rawEloadas === 'true' || rawEloadas === 'igen';

      let presentationSlide: number | undefined;
      if (isPresentationMode) {
        const rawDia = params.get('dia')?.trim() ?? '';
        const parsedDia = rawDia.length > 0 ? Number(rawDia) : Number.NaN;
        presentationSlide =
          Number.isFinite(parsedDia) && Math.floor(parsedDia) >= 1
            ? Math.floor(parsedDia)
            : 1;
      }

      return {
        view: 'knowledge-graph',
        pillarTab: 'lineage',
        entityId: validId,
        ...(presentationSlide !== undefined ? { presentationSlide } : {}),
      };
    }

    case 'konyvtar': {
      const rawShelf = params.get('polc')?.trim() ?? '';
      const shelf: LibraryShelfId = VALID_LIBRARY_SHELVES.has(rawShelf)
        ? (rawShelf as LibraryShelfId)
        : 'all';

      const rawItemId = params.get('tetel')?.trim() ?? '';
      const itemId =
        rawItemId && LIBRARY_SOURCES.some((source) => source.id === rawItemId)
          ? rawItemId
          : null;

      const rawQuery = (params.get('kereses')?.trim() ?? '').slice(
        0,
        MAX_LIBRARY_QUERY_LENGTH,
      );

      return {
        view: 'library',
        shelf,
        itemId,
        ...(rawQuery.length > 0 ? { query: rawQuery } : {}),
      };
    }

    case 'hanglabor':
      return { view: 'lab' };

    default:
      return { view: 'catalog' };
  }
}

export function formatSalonHash(route: SalonRoute): string {
  switch (route.view) {
    case 'catalog':
      return '#/muvek';

    case 'lab':
      return '#/hanglabor';

    case 'player': {
      const base = `#/mu/${encodeURIComponent(route.workId)}`;
      const params = new URLSearchParams();
      if (route.recordingId && route.recordingId.trim().length > 0) {
        params.set('felvetel', route.recordingId.trim());
      }
      if (
        typeof route.seekSec === 'number' &&
        Number.isFinite(route.seekSec) &&
        Math.floor(route.seekSec) > 0
      ) {
        params.set('t', String(Math.floor(route.seekSec)));
      }
      if (route.tab) {
        params.set('ful', route.tab);
      }
      const query = params.toString();
      return query.length > 0 ? `${base}?${query}` : base;
    }

    case 'knowledge-graph': {
      const prefix = PILLAR_SEGMENT_BY_TAB[route.pillarTab];
      const entityId = route.entityId?.trim() ?? '';
      const base =
        entityId.length > 0
          ? `#/${prefix}/${encodeURIComponent(entityId)}`
          : `#/${prefix}`;
      if (
        route.pillarTab === 'lineage' &&
        typeof route.presentationSlide === 'number' &&
        Number.isFinite(route.presentationSlide) &&
        Math.floor(route.presentationSlide) >= 1
      ) {
        const slideNum = Math.floor(route.presentationSlide);
        return slideNum === 1
          ? `${base}?eloadas=1`
          : `${base}?eloadas=1&dia=${slideNum}`;
      }
      return base;
    }

    case 'library': {
      const base = '#/konyvtar';
      const params = new URLSearchParams();
      if (route.shelf && route.shelf !== 'all') {
        params.set('polc', route.shelf);
      }
      const itemId = route.itemId?.trim() ?? '';
      if (itemId.length > 0) {
        params.set('tetel', itemId);
      }
      const queryText = (route.query?.trim() ?? '').slice(
        0,
        MAX_LIBRARY_QUERY_LENGTH,
      );
      if (queryText.length > 0) {
        params.set('kereses', queryText);
      }
      const query = params.toString();
      return query.length > 0 ? `${base}?${query}` : base;
    }
  }
}

export function buildAbsoluteSalonUrl(
  route: SalonRoute,
  baseHref?: string,
): string {
  const hash = formatSalonHash(route);
  const resolvedBase =
    baseHref ??
    (typeof window !== 'undefined' ? window.location.href : DEFAULT_BASE_URL);

  try {
    const parsed = new URL(resolvedBase);
    return `${parsed.origin}${parsed.pathname}${hash}`;
  } catch {
    const withoutHash = resolvedBase.split('#')[0] ?? resolvedBase;
    const withoutQuery = withoutHash.split('?')[0] ?? withoutHash;
    return `${withoutQuery}${hash}`;
  }
}

export function formatSalonDocumentTitle(route: SalonRoute): string {
  switch (route.view) {
    case 'catalog':
      return 'Zenei Szalon';

    case 'player': {
      const work = getWorkById(route.workId);
      if (!work) {
        return 'Hallgatóterem | Zenei Szalon';
      }
      const composer = getComposerById(work.composerId);
      return composer
        ? `${work.shortTitle} - ${composer.shortName} | Zenei Szalon`
        : `${work.shortTitle} | Zenei Szalon`;
    }

    case 'knowledge-graph': {
      const entityId = route.entityId?.trim() ?? '';
      if (entityId.length > 0) {
        if (route.pillarTab === 'composers') {
          const composer = getComposerById(entityId);
          if (composer) {
            return `${composer.fullName} | Zenei Szalon`;
          }
        } else if (route.pillarTab === 'performers') {
          const performer = getPerformerById(entityId);
          if (performer) {
            return `${performer.name} | Zenei Szalon`;
          }
        } else if (route.pillarTab === 'concepts') {
          const concept = KNOWLEDGE_NODES.find((node) => node.id === entityId);
          if (concept) {
            return `${concept.title} | Zenei Szalon`;
          }
        } else if (route.pillarTab === 'literature') {
          const citation = LITERATURE_CITATIONS.find(
            (item) => item.id === entityId,
          );
          if (citation) {
            return `${citation.author} | Zenei Szalon`;
          }
        } else if (route.pillarTab === 'lineage') {
          const thread = getLineageThreadById(entityId);
          if (thread) {
            return typeof route.presentationSlide === 'number' &&
              route.presentationSlide >= 1
              ? `${thread.title} - Előadás mód | Zenei Szalon`
              : `${thread.title} | Zenei Szalon`;
          }
        }
      }
      return `${PILLAR_DEFAULT_TITLE[route.pillarTab]} | Zenei Szalon`;
    }

    case 'library': {
      if (route.shelf === 'portals') {
        return 'Adatbázisok és szakportálok | Zenei Szalon';
      }
      return 'Könyvtár | Zenei Szalon';
    }

    case 'lab':
      return 'Hanglabor | Zenei Szalon';
  }
}
