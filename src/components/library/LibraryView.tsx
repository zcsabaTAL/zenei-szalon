import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  FileMusic,
  Globe,
  Headphones,
  Info,
  KeyRound,
  Landmark,
  Library,
  Network,
  Play,
  Search,
  SlidersHorizontal,
  Unlock,
  User,
  Video,
  X,
} from 'lucide-react';
import {
  IMSLP_SCORE_ITEMS,
  JOURNAL_LIBRARY_ITEMS,
  LIBRARY_SHELF_LABELS,
  LIBRARY_SOURCES,
  MEK_LIBRARY_ITEMS,
  MONOGRAPH_LIBRARY_ITEMS,
  PORTAL_LIBRARY_ITEMS,
  VIDEO_LIBRARY_ITEMS,
  WIKIPEDIA_LIBRARY_ITEMS,
  type LibraryShelfId,
  type LibrarySourceItem,
} from '../../data/librarySources';
import {
  SALON_WORKS,
  getComposerById,
  getPerformerById,
  getWorkById,
} from '../../data/salonCatalog';
import { KNOWLEDGE_NODES } from '../../data/salonKnowledgeGraph';
import { getWorkVisualMedia } from '../../data/visualMedia';
import { normalizeGlobalSearchText } from '../../services/globalSearch';
import { buildAbsoluteSalonUrl } from '../../services/salonRouter';
import { useSalonState } from '../../state/SalonStateContext';
import type { ComposerProfile, PerformerProfile } from '../../types/musicology';
import { buildYoutubeEmbedUrl } from '../../utils/youtubeLinks';
import { ShareLinkButton } from '../common/ShareLinkButton';
import {
  LibraryScholarlyMedallion,
  LibraryVisualBanner,
  type ScholarlyMedallionKind,
} from './LibraryVisualBanner';
import '../../styles/v26-portals.css';
import '../../styles/v29-library-visuals.css';

interface ShelfFilterDef {
  readonly id: LibraryShelfId;
  readonly label: string;
  readonly count: number;
}

const SHELF_FILTERS: readonly ShelfFilterDef[] = [
  {
    id: 'all',
    label: 'Összes forrás',
    count: LIBRARY_SOURCES.length,
  },
  {
    id: 'journals',
    label: 'Szakfolyóirat-cikkek',
    count: JOURNAL_LIBRARY_ITEMS.length,
  },
  {
    id: 'monographs',
    label: 'Monográfiák',
    count: MONOGRAPH_LIBRARY_ITEMS.length,
  },
  {
    id: 'wikipedia',
    label: 'Wikipédia EN/HU',
    count: WIKIPEDIA_LIBRARY_ITEMS.length,
  },
  {
    id: 'scores',
    label: 'IMSLP Partitúrák',
    count: IMSLP_SCORE_ITEMS.length,
  },
  {
    id: 'mek',
    label: 'MEK OSZK',
    count: MEK_LIBRARY_ITEMS.length,
  },
  {
    id: 'videos',
    label: 'Videótár és archívum',
    count: VIDEO_LIBRARY_ITEMS.length,
  },
  {
    id: 'portals',
    label: 'Adatbázisok és szakportálok',
    count: PORTAL_LIBRARY_ITEMS.length,
  },
];

const NODE_BY_ID = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));
export const LIBRARY_PAGE_SIZE = 24;

type ResolvedLibraryCardVisual =
  | {
      readonly kind: 'artwork';
      readonly src: string;
      readonly objectPosition: string;
    }
  | {
      readonly kind: 'portrait';
      readonly src: string;
      readonly objectPosition: string;
    }
  | {
      readonly kind: 'medallion';
      readonly medallionKind: ScholarlyMedallionKind;
    };

function resolveMedallionKind(item: LibrarySourceItem): ScholarlyMedallionKind {
  if (
    item.id === 'portal-doaj' ||
    item.id === 'portal-loamj' ||
    item.shelf === 'journals'
  ) {
    return 'journal';
  }
  if (
    item.id.startsWith('omt-') ||
    item.id === 'portal-open-music-theory' ||
    item.id === 'portal-openlearn-music-theory' ||
    item.id === 'portal-open-library-music-theory' ||
    item.id === 'portal-zeneigyujtemeny-szakkonyvek' ||
    item.shelf === 'monographs'
  ) {
    return 'textbook';
  }
  if (item.id === 'portal-imslp' || item.shelf === 'scores') {
    return 'score';
  }
  if (
    item.id === 'portal-oszk-zenemutar' ||
    item.id === 'portal-oszk-hangtar' ||
    item.id === 'portal-fszek-zgy' ||
    item.id === 'portal-lfze-adatbazisok-2025' ||
    item.shelf === 'mek'
  ) {
    return 'archive';
  }
  if (item.shelf === 'videos') {
    return 'video';
  }
  return 'encyclopedia';
}

function resolveLibraryCardVisual(
  item: LibrarySourceItem,
  relatedComposers: readonly ComposerProfile[],
  relatedPerformer: PerformerProfile | undefined,
): ResolvedLibraryCardVisual {
  // Priority 3 explicitly covers Open-Access Portals and Open Music Theory textbook entries
  if (item.shelf === 'portals' || item.id.startsWith('omt-')) {
    return {
      kind: 'medallion',
      medallionKind: resolveMedallionKind(item),
    };
  }

  const firstPortrait =
    relatedPerformer?.portrait?.fileName
      ? relatedPerformer.portrait
      : relatedComposers.find((composer) => Boolean(composer.portrait?.fileName))
          ?.portrait;

  const firstWorkMedia = item.relatedWorkIds
    .map((workId) => getWorkVisualMedia(workId))
    .find((media): media is NonNullable<typeof media> => Boolean(media));

  // Composer and performer biography cards lead with their historical portrait
  const isBiographyCard =
    item.id.startsWith('wiki-composer-') ||
    item.id.startsWith('wiki-performer-');

  if (isBiographyCard && firstPortrait?.fileName) {
    return {
      kind: 'portrait',
      src: `./portraits/${firstPortrait.fileName}`,
      objectPosition: firstPortrait.objectPosition ?? 'center 20%',
    };
  }

  // Priority 1: Work-linked cards use the verified local museum artwork cover
  if (firstWorkMedia) {
    return {
      kind: 'artwork',
      src: firstWorkMedia.coverPath,
      objectPosition: firstWorkMedia.coverObjectPosition ?? 'center',
    };
  }

  // Priority 2: Composer or performer portrait when no work cover is linked
  if (firstPortrait?.fileName) {
    return {
      kind: 'portrait',
      src: `./portraits/${firstPortrait.fileName}`,
      objectPosition: firstPortrait.objectPosition ?? 'center 20%',
    };
  }

  // Priority 3: Bespoke inline SVG scholarly medallion fallback
  return {
    kind: 'medallion',
    medallionKind: resolveMedallionKind(item),
  };
}

function renderShelfIcon(shelfId: LibraryShelfId) {
  switch (shelfId) {
    case 'all':
      return <Library size={16} aria-hidden="true" />;
    case 'journals':
      return <BookMarked size={16} aria-hidden="true" />;
    case 'monographs':
      return <BookOpen size={16} aria-hidden="true" />;
    case 'wikipedia':
      return <Globe size={16} aria-hidden="true" />;
    case 'scores':
      return <FileMusic size={16} aria-hidden="true" />;
    case 'mek':
      return <Landmark size={16} aria-hidden="true" />;
    case 'videos':
      return <Video size={16} aria-hidden="true" />;
    case 'portals':
      return <Compass size={16} aria-hidden="true" />;
  }
}

export function LibraryView() {
  const {
    state,
    selectedWorkId,
    libraryFocusId,
    libraryShelf,
    libraryQuery,
    setLibraryShelf,
    setLibraryQuery,
    openWorkInPlayer,
    openKnowledgeGraph,
    openLibrary,
    requestPauseBackgroundPlayer,
  } = useSalonState();

  const [activeVideoEmbedId, setActiveVideoEmbedId] = useState<string | null>(
    null,
  );
  const [failedCardVisualIds, setFailedCardVisualIds] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const [failedVideoThumbIds, setFailedVideoThumbIds] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const [isSearchExpanded, setIsSearchExpanded] = useState(true);
  const [visibleCount, setVisibleCount] = useState<number>(LIBRARY_PAGE_SIZE);
  const previousFocusIdRef = useRef<string | null>(libraryFocusId);
  const selectedWork = getWorkById(selectedWorkId) ?? SALON_WORKS[0];

  useEffect(() => {
    if (previousFocusIdRef.current === libraryFocusId) {
      return;
    }
    previousFocusIdRef.current = libraryFocusId;
    if (!libraryFocusId) {
      return;
    }
    const targetItem = LIBRARY_SOURCES.find(
      (item) => item.id === libraryFocusId,
    );
    if (!targetItem) {
      return;
    }
    if (libraryShelf !== 'all' && libraryShelf !== targetItem.shelf) {
      setLibraryShelf(targetItem.shelf);
    }
    if (libraryQuery.trim().length > 0) {
      setLibraryQuery('');
    }
  }, [
    libraryFocusId,
    libraryShelf,
    libraryQuery,
    setLibraryShelf,
    setLibraryQuery,
  ]);

  const filteredItems = useMemo(() => {
    const byShelf =
      libraryShelf === 'all'
        ? LIBRARY_SOURCES
        : LIBRARY_SOURCES.filter((item) => item.shelf === libraryShelf);

    const normalizedQuery = normalizeGlobalSearchText(libraryQuery);
    if (!normalizedQuery) {
      return byShelf;
    }

    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return byShelf.filter((item) => {
      const haystack = normalizeGlobalSearchText(
        [
          item.title,
          item.subtitle,
          item.categoryBadge,
          item.formattedCitation ?? '',
          item.summary,
          item.laymanSummary ?? '',
          item.externalLinks.map((link) => link.label).join(' '),
        ].join(' '),
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }, [libraryShelf, libraryQuery]);

  useEffect(() => {
    setVisibleCount(LIBRARY_PAGE_SIZE);
  }, [libraryShelf, libraryQuery]);

  const focusedItemIndex = useMemo(
    () =>
      libraryFocusId
        ? filteredItems.findIndex((item) => item.id === libraryFocusId)
        : -1,
    [filteredItems, libraryFocusId],
  );

  const effectiveVisibleCount =
    focusedItemIndex >= visibleCount ? focusedItemIndex + 1 : visibleCount;

  const visibleItems = useMemo(
    () => filteredItems.slice(0, effectiveVisibleCount),
    [filteredItems, effectiveVisibleCount],
  );

  const remainingCount = Math.max(0, filteredItems.length - visibleItems.length);

  useEffect(() => {
    if (
      activeVideoEmbedId &&
      !filteredItems.some((item) => item.id === activeVideoEmbedId)
    ) {
      setActiveVideoEmbedId(null);
    }
  }, [activeVideoEmbedId, filteredItems]);

  const trimmedQuery = libraryQuery.trim();
  const libraryShareUrl = buildAbsoluteSalonUrl({
    view: 'library',
    shelf: libraryShelf,
    ...(libraryFocusId ? { itemId: libraryFocusId } : {}),
    ...(trimmedQuery.length > 0 ? { query: trimmedQuery } : {}),
  });

  return (
    <section
      data-testid="library-view"
      className="library-view"
      aria-labelledby="library-view-heading"
    >
      <header className="knowledge-view__header">
        <div className="knowledge-view__intro">
          <span className="salon-kicker">
            Hitelesített szakirodalom, enciklopédia és kottatár
          </span>
          <h2 id="library-view-heading" className="knowledge-view__title">
            Könyvtár
          </h2>
          <p className="knowledge-view__lead">
            Szakfolyóirat-cikkek DOI-hivatkozásai, kanonikus monográfiák, angol
            és magyar Wikipédia-szócikkek, szabadon hozzáférhető IMSLP
            partitúrák, a Magyar Elektronikus Könyvtár (MEK OSZK) forrásai,
            archív interjúk és dokumentumfilmek, valamint 12 nemzetközi és
            magyar nyílt hozzáférésű zenetudományi adatbázis és szakportál egy
            helyen.
          </p>
        </div>

        {selectedWork && (
          <div className="knowledge-view__active-work">
            <div className="knowledge-view__active-work-meta">
              <span className="knowledge-layer-label">
                Aktív mű a Hallgatóteremben
              </span>
              <strong className="knowledge-view__active-work-title">
                {selectedWork.title}
              </strong>
            </div>
            <button
              type="button"
              className="salon-btn"
              onClick={() => openWorkInPlayer(selectedWork.id)}
            >
              <Headphones size={16} aria-hidden="true" />
              <span>Vissza a Hallgatóterembe</span>
            </button>
          </div>
        )}
      </header>

      <LibraryVisualBanner
        activeShelf={libraryShelf}
        onOpenWork={openWorkInPlayer}
        onOpenKnowledgeEntity={openKnowledgeGraph}
      />

      {state.showGuidanceTips && (
        <p
          data-testid="library-source-notice"
          className="knowledge-usage-cue"
        >
          <Info
            size={18}
            aria-hidden="true"
            className="knowledge-usage-cue__icon"
          />
          <span>
            Az előfizetéses szakfolyóirat-cikkekhez a hivatalos kiadói/DOI vagy
            archívumi linket adjuk meg a Szalon saját, részletes magyar
            elemzésével együtt; a Wikipédia-szócikkek és az IMSLP közkincs
            partitúrák, a MEK OSZK (Országos Széchényi Könyvtár) forrásai,
            valamint az Adatbázisok és szakportálok polc nemzetközi és magyar
            gyűjteményei közvetlenül megnyithatók (az FSZEK bizonyos távoli
            adatbázisai érvényes könyvtári olvasójeggyel érhetők el).
          </span>
        </p>
      )}

      <div className="library-controls-card">
        <div className="library-controls-bar">
          <div className="library-controls-bar__left">
            <button
              type="button"
              data-testid="library-search-collapse-btn"
              className="library-search-collapse-btn"
              aria-expanded={isSearchExpanded}
              aria-controls="library-controls-panel"
              onClick={() => setIsSearchExpanded((prev) => !prev)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>
                {isSearchExpanded
                  ? 'Kereső és polcok elrejtése'
                  : 'Kereső és polcok megnyitása'}
              </span>
              {isSearchExpanded ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>

            {!isSearchExpanded && (
              <div className="library-controls-collapsed-summary">
                <span className="library-controls-collapsed-pill">
                  {LIBRARY_SHELF_LABELS[libraryShelf]}
                </span>
                {trimmedQuery.length > 0 && (
                  <span className="library-controls-collapsed-pill">
                    Szűrő: „{trimmedQuery}”
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="library-search-row__meta">
            <p
              data-testid="library-results-count"
              className="catalog-view__results-count tabular-nums"
              aria-live="polite"
            >
              {filteredItems.length} / {LIBRARY_SOURCES.length} forrás
            </p>
            <ShareLinkButton
              url={libraryShareUrl}
              testId="library-share-link-btn"
              ariaLabel="Aktuális könyvtári nézet linkjének másolása"
            />
          </div>
        </div>

        {isSearchExpanded && (
          <div id="library-controls-panel" className="library-controls-body">
            <div
              className="knowledge-subfilter-bar"
              role="group"
              aria-label="Könyvtári polcok szűrése"
            >
              {SHELF_FILTERS.map((shelf) => {
                const isActive = libraryShelf === shelf.id;
                return (
                  <button
                    key={shelf.id}
                    type="button"
                    data-testid={`library-shelf-filter-${shelf.id}`}
                    className={`knowledge-subfilter-btn library-shelf-btn${isActive ? ' knowledge-subfilter-btn--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setLibraryShelf(shelf.id)}
                  >
                    {renderShelfIcon(shelf.id)}
                    <span>
                      {shelf.label} ({shelf.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="library-search-row">
              <div className="library-search-input-wrap">
                <Search
                  size={18}
                  aria-hidden="true"
                  className="library-search-input-wrap__icon"
                />
                <input
                  type="text"
                  data-testid="library-search-input"
                  className="salon-input library-search-input-wrap__input"
                  aria-label="Keresés a Könyvtár forrásai között"
                  placeholder="Szűrés szerzőre, címre, DOI-ra, portálra (pl. Merrick, DOAJ, OSZK, IMSLP)..."
                  value={libraryQuery}
                  onChange={(event) => setLibraryQuery(event.target.value)}
                />
                {libraryQuery.length > 0 && (
                  <button
                    type="button"
                    data-testid="library-search-clear-btn"
                    className="library-search-clear-btn"
                    aria-label="Könyvtári szűrő törlése"
                    onClick={() => setLibraryQuery('')}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div
          data-testid="library-empty-state"
          className="catalog-empty-state"
        >
          <h3 className="catalog-empty-state__title">
            Nincs a szűrésnek megfelelő forrás
          </h3>
          <p className="catalog-empty-state__desc">
            Próbálj meg másik kulcsszót, vagy válts vissza az összes könyvtári
            polcra.
          </p>
          <button
            type="button"
            data-testid="library-reset-filters-btn"
            className="salon-btn salon-btn--primary"
            onClick={() => {
              setLibraryShelf('all');
              setLibraryQuery('');
            }}
          >
            Összes forrás megjelenítése
          </button>
        </div>
      ) : (
        <div
          className="library-grid"
          role="region"
          aria-label="Könyvtári források listája"
        >
          {visibleItems.map((item) => {
            const isFocused = item.id === libraryFocusId;
            const isVideoEmbedActive =
              item.shelf === 'videos' &&
              Boolean(item.youtubeVideoId) &&
              activeVideoEmbedId === item.id;
            const composerIds =
              item.relatedComposerIds && item.relatedComposerIds.length > 0
                ? item.relatedComposerIds
                : item.relatedComposerId
                  ? [item.relatedComposerId]
                  : [];
            const relatedComposers = composerIds
              .map((composerId) => getComposerById(composerId))
              .filter((composer): composer is NonNullable<typeof composer> =>
                Boolean(composer),
              );
            const relatedPerformer = item.relatedPerformerId
              ? getPerformerById(item.relatedPerformerId)
              : undefined;
            const isPortalCard = item.shelf === 'portals';
            const cardVisual = resolveLibraryCardVisual(
              item,
              relatedComposers,
              relatedPerformer,
            );
            const hasInternalJumps =
              relatedComposers.length > 0 ||
              Boolean(relatedPerformer) ||
              item.relatedWorkIds.length > 0 ||
              item.relatedConceptIds.length > 0;

            return (
              <article
                key={item.id}
                data-testid="library-card"
                data-library-id={item.id}
                data-shelf={item.shelf}
                data-active={String(isFocused)}
                className={`knowledge-lit-card library-card${isPortalCard ? ' library-card--portal' : ''}${isFocused ? ' knowledge-lit-card--active' : ''}`}
              >
                <header className="knowledge-lit-card__header">
                  <div className="knowledge-lit-card__top-row">
                    <div className="knowledge-lit-card__badges">
                      <span className="salon-badge salon-badge--era">
                        {item.categoryBadge}
                      </span>
                      {isPortalCard && (
                        <span
                          data-testid="portal-access-badge"
                          data-access={item.portalAccess ?? 'open-access'}
                          className={`library-portal-access-badge ${
                            item.portalAccess === 'library-card'
                              ? 'library-portal-access-badge--card'
                              : 'library-portal-access-badge--open'
                          }`}
                        >
                          {item.portalAccess === 'library-card' ? (
                            <>
                              <KeyRound size={13} aria-hidden="true" />
                              <span>Részben olvasójeggyel</span>
                            </>
                          ) : (
                            <>
                              <Unlock size={13} aria-hidden="true" />
                              <span>Nyílt hozzáférés</span>
                            </>
                          )}
                        </span>
                      )}
                      {item.yearLabel && (
                        <span className="salon-badge salon-badge--genre tabular-nums">
                          {item.yearLabel}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      data-testid="library-focus-btn"
                      data-library-id={item.id}
                      aria-pressed={isFocused}
                      className={`knowledge-lit-card__focus-btn${isFocused ? ' knowledge-lit-card__focus-btn--active' : ''}`}
                      onClick={() =>
                        openLibrary({
                          shelf: libraryShelf,
                          itemId: isFocused ? '' : item.id,
                        })
                      }
                    >
                      {isFocused ? 'Kiemelt tétel' : 'Kiemelés'}
                    </button>
                  </div>

                  <div className="library-card__header-grid">
                    {(() => {
                      const useFallbackMedallion =
                        cardVisual.kind === 'medallion' ||
                        Boolean(failedCardVisualIds[item.id]);
                      const effectiveKind = useFallbackMedallion
                        ? 'medallion'
                        : cardVisual.kind;
                      return (
                        <div
                          data-testid="library-card-visual"
                          data-visual-kind={effectiveKind}
                          className={`library-card__visual-slot library-card__visual-slot--${effectiveKind}`}
                          aria-hidden="true"
                        >
                          {useFallbackMedallion ? (
                            <LibraryScholarlyMedallion
                              kind={
                                cardVisual.kind === 'medallion'
                                  ? cardVisual.medallionKind
                                  : resolveMedallionKind(item)
                              }
                            />
                          ) : (
                            <img
                              className="library-card__thumb-img"
                              src={cardVisual.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              style={{
                                objectPosition: cardVisual.objectPosition,
                              }}
                              onError={() =>
                                setFailedCardVisualIds((prev) =>
                                  prev[item.id]
                                    ? prev
                                    : { ...prev, [item.id]: true },
                                )
                              }
                            />
                          )}
                        </div>
                      );
                    })()}

                    <div className="library-card__header-text">
                      <h3 className="library-card__title">{item.title}</h3>
                      <p className="library-card__subtitle">{item.subtitle}</p>
                      {item.formattedCitation && (
                        <p
                          data-testid="library-citation"
                          className="library-card__citation"
                        >
                          {item.formattedCitation}
                        </p>
                      )}
                    </div>
                  </div>
                </header>

                <div className="knowledge-lit-card__body">
                  <p className="essay-prose knowledge-lit-card__abstract">
                    {item.summary}
                  </p>
                </div>

                {state.showLaymanLayer && item.laymanSummary && (
                  <div
                    data-testid="layman-callout"
                    className="knowledge-layman-callout"
                  >
                    <div className="knowledge-layman-callout__header">
                      <BookOpen size={17} aria-hidden="true" />
                      <span>Közérthető összefoglaló</span>
                    </div>
                    <p className="knowledge-layman-callout__text">
                      {item.laymanSummary}
                    </p>
                  </div>
                )}

                {item.shelf === 'videos' && item.youtubeVideoId && (
                  isVideoEmbedActive ? (
                    <div
                      data-testid="library-video-embed"
                      className="related-video-card__embed-wrap"
                    >
                      <iframe
                        data-testid="library-video-iframe"
                        className="related-video-card__iframe"
                        src={buildYoutubeEmbedUrl(item.youtubeVideoId, {
                          autoplay: true,
                          enableJsApi: false,
                        })}
                        title={item.title}
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="library-video-thumb-wrap">
                      <button
                        type="button"
                        data-testid="library-video-thumb-btn"
                        data-library-id={item.id}
                        className="video-thumb-btn"
                        aria-label={`Videó lejátszása itt: ${item.title}`}
                        onClick={() => {
                          requestPauseBackgroundPlayer();
                          setActiveVideoEmbedId(item.id);
                        }}
                      >
                        {!failedVideoThumbIds[item.id] && (
                          <img
                            src={`https://i.ytimg.com/vi/${item.youtubeVideoId}/hqdefault.jpg`}
                            alt={`${item.title} videó előnézeti kép`}
                            loading="lazy"
                            className="video-thumb-btn__img"
                            onError={() =>
                              setFailedVideoThumbIds((prev) =>
                                prev[item.id]
                                  ? prev
                                  : { ...prev, [item.id]: true },
                              )
                            }
                          />
                        )}
                        <span
                          className="video-thumb-btn__scrim"
                          aria-hidden="true"
                        />
                        <span
                          className="video-thumb-btn__play"
                          aria-hidden="true"
                        >
                          <Play size={22} />
                        </span>
                        <span className="video-thumb-btn__channel">
                          {item.subtitle}
                        </span>
                        {item.yearLabel && (
                          <span className="video-thumb-btn__duration tabular-nums">
                            {item.yearLabel}
                          </span>
                        )}
                      </button>
                    </div>
                  )
                )}

                <div className="library-card__external-actions">
                  {item.shelf === 'videos' && item.youtubeVideoId && (
                    <button
                      type="button"
                      data-testid="library-video-play-btn"
                      data-library-id={item.id}
                      aria-expanded={isVideoEmbedActive}
                      className="salon-btn salon-btn--primary"
                      onClick={() => {
                        if (isVideoEmbedActive) {
                          setActiveVideoEmbedId(null);
                        } else {
                          requestPauseBackgroundPlayer();
                          setActiveVideoEmbedId(item.id);
                        }
                      }}
                    >
                      {isVideoEmbedActive ? (
                        <>
                          <X size={16} aria-hidden="true" />
                          <span>Lejátszó bezárása</span>
                        </>
                      ) : (
                        <>
                          <Play size={16} aria-hidden="true" />
                          <span>Lejátszás itt</span>
                        </>
                      )}
                    </button>
                  )}

                  {item.externalLinks.map((link) => (
                    <a
                      key={`${item.id}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="library-external-link"
                      data-link-kind={link.kind}
                      className={`salon-btn${item.shelf === 'videos' ? '' : ' salon-btn--primary'} library-external-btn`}
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>

                {hasInternalJumps && (
                  <div className="knowledge-lit-card__links">
                    <span className="knowledge-layer-label">
                      Ugrás a Szalonban
                    </span>
                    <div className="knowledge-chip-group">
                      {relatedComposers.map((relatedComposer) => (
                        <button
                          key={relatedComposer.id}
                          type="button"
                          data-testid="library-composer-jump-btn"
                          data-composer-id={relatedComposer.id}
                          className="knowledge-chip-btn"
                          onClick={() =>
                            openKnowledgeGraph({
                              pillarTab: 'composers',
                              entityId: relatedComposer.id,
                            })
                          }
                        >
                          <User size={14} aria-hidden="true" />
                          <span>{relatedComposer.shortName}</span>
                        </button>
                      ))}

                      {relatedPerformer && (
                        <button
                          type="button"
                          data-testid="library-performer-jump-btn"
                          data-performer-id={relatedPerformer.id}
                          className="knowledge-chip-btn"
                          onClick={() =>
                            openKnowledgeGraph({
                              pillarTab: 'performers',
                              entityId: relatedPerformer.id,
                            })
                          }
                        >
                          <User size={14} aria-hidden="true" />
                          <span>{relatedPerformer.name}</span>
                        </button>
                      )}

                      {item.relatedWorkIds.map((workId) => {
                        const work = getWorkById(workId);
                        if (!work) {
                          return null;
                        }
                        return (
                          <button
                            key={work.id}
                            type="button"
                            data-testid="library-work-jump-btn"
                            data-work-id={work.id}
                            className="knowledge-chip-btn knowledge-chip-btn--work"
                            onClick={() => openWorkInPlayer(work.id)}
                          >
                            <Headphones size={14} aria-hidden="true" />
                            <span>{work.shortTitle}</span>
                          </button>
                        );
                      })}

                      {item.relatedConceptIds.slice(0, 3).map((conceptId) => {
                        const concept = NODE_BY_ID.get(conceptId);
                        if (!concept) {
                          return null;
                        }
                        return (
                          <button
                            key={concept.id}
                            type="button"
                            data-testid="library-concept-jump-btn"
                            data-concept-id={concept.id}
                            className="knowledge-chip-btn"
                            onClick={() =>
                              openKnowledgeGraph({
                                pillarTab: 'concepts',
                                entityId: concept.id,
                              })
                            }
                          >
                            <Network size={14} aria-hidden="true" />
                            <span>{concept.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {remainingCount > 0 && (
        <div
          data-testid="library-pagination-bar"
          className="library-pagination"
          role="region"
          aria-label="További könyvtári források betöltése"
        >
          <p className="library-pagination__status tabular-nums">
            Megjelenítve: {visibleItems.length} / {filteredItems.length} forrás
          </p>
          <div className="library-pagination__actions">
            <button
              type="button"
              data-testid="library-load-more-btn"
              className="salon-btn salon-btn--primary"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.max(effectiveVisibleCount, prev) + LIBRARY_PAGE_SIZE,
                )
              }
            >
              További {Math.min(LIBRARY_PAGE_SIZE, remainingCount)} forrás
              betöltése
            </button>
            <button
              type="button"
              data-testid="library-show-all-btn"
              className="salon-btn"
              onClick={() => setVisibleCount(filteredItems.length)}
            >
              Összes megjelenítése ({filteredItems.length})
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
