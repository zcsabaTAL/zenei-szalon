import { useState } from 'react';
import {
  LIBRARY_SHELF_LABELS,
  type LibraryShelfId,
} from '../../data/librarySources';
import {
  getComposerById,
  getPerformerById,
  getWorkById,
} from '../../data/salonCatalog';
import { getWorkVisualMedia } from '../../data/visualMedia';
import type { KnowledgePillarTab } from '../../state/SalonStateContext';

export type ScholarlyMedallionKind =
  | 'journal'
  | 'textbook'
  | 'score'
  | 'archive'
  | 'video'
  | 'encyclopedia';

export interface LibraryScholarlyMedallionProps {
  readonly kind: ScholarlyMedallionKind;
  readonly className?: string;
}

export function LibraryScholarlyMedallion({
  kind,
  className = '',
}: LibraryScholarlyMedallionProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`library-medallion-svg library-medallion-svg--${kind} ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
      data-medallion-kind={kind}
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="var(--bg-surface-elevated)"
        stroke="var(--museum-frame-outer-border)"
        strokeWidth="1.6"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        fill="var(--bg-surface)"
        stroke="var(--brass-hairline)"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {kind === 'journal' && (
        <g>
          <path
            d="M17 21 C23 19, 28 20, 32 23 C36 20, 41 19, 47 21 L47 43 C41 41, 36 42, 32 45 C28 42, 23 41, 17 43 Z"
            fill="var(--accent-brass-soft)"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line
            x1="32"
            y1="23"
            x2="32"
            y2="45"
            stroke="var(--accent-brass)"
            strokeWidth="1.5"
          />
          <path
            d="M21 26 L28 27 M21 31 L28 32 M21 36 L27 37"
            stroke="var(--text-secondary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M36 27 L43 26 M36 32 L43 31 M37 37 L43 36"
            stroke="var(--text-secondary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M38 14 L43 14 L43 25 L40.5 22.5 L38 25 Z"
            fill="var(--accent-burgundy)"
          />
        </g>
      )}

      {kind === 'textbook' && (
        <g>
          <g stroke="var(--brass-hairline)" strokeWidth="1">
            <line x1="15" y1="24" x2="49" y2="24" />
            <line x1="15" y1="29" x2="49" y2="29" />
            <line x1="15" y1="34" x2="49" y2="34" />
            <line x1="15" y1="39" x2="49" y2="39" />
            <line x1="15" y1="44" x2="49" y2="44" />
          </g>
          <path
            d="M19 42 Q26 23, 32 33 T45 25"
            fill="none"
            stroke="var(--lab-teal)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M32 16 L22 45 M32 16 L42 45"
            stroke="var(--accent-brass)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle
            cx="32"
            cy="16"
            r="3"
            fill="var(--accent-burgundy)"
            stroke="var(--accent-brass)"
            strokeWidth="1.2"
          />
          <path
            d="M25 36 Q32 40, 39 36"
            fill="none"
            stroke="var(--accent-brass)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {kind === 'score' && (
        <g>
          <g stroke="var(--border-strong)" strokeWidth="1.1">
            <line x1="14" y1="22" x2="50" y2="22" />
            <line x1="14" y1="27" x2="50" y2="27" />
            <line x1="14" y1="32" x2="50" y2="32" />
            <line x1="14" y1="37" x2="50" y2="37" />
            <line x1="14" y1="42" x2="50" y2="42" />
          </g>
          <line
            x1="17"
            y1="22"
            x2="17"
            y2="42"
            stroke="var(--accent-brass)"
            strokeWidth="1.6"
          />
          <ellipse
            cx="26"
            cy="39"
            rx="4"
            ry="3"
            transform="rotate(-18 26 39)"
            fill="var(--accent-burgundy)"
          />
          <ellipse
            cx="40"
            cy="34"
            rx="4"
            ry="3"
            transform="rotate(-18 40 34)"
            fill="var(--accent-burgundy)"
          />
          <path
            d="M29.5 38 L29.5 21 L43.5 17 L43.5 33"
            fill="none"
            stroke="var(--accent-brass)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="29.5"
            y1="25"
            x2="43.5"
            y2="21"
            stroke="var(--accent-brass)"
            strokeWidth="1.6"
          />
        </g>
      )}

      {kind === 'archive' && (
        <g>
          <polygon
            points="16,25 32,15 48,25"
            fill="var(--accent-burgundy-soft)"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="21" r="2" fill="var(--accent-burgundy)" />
          <line
            x1="16"
            y1="45"
            x2="48"
            y2="45"
            stroke="var(--accent-brass)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="19"
            y1="42"
            x2="45"
            y2="42"
            stroke="var(--brass-hairline)"
            strokeWidth="1.4"
          />
          <g stroke="var(--accent-brass)" strokeWidth="2.2" strokeLinecap="round">
            <line x1="22" y1="28" x2="22" y2="41" />
            <line x1="32" y1="28" x2="32" y2="41" />
            <line x1="42" y1="28" x2="42" y2="41" />
          </g>
        </g>
      )}

      {kind === 'video' && (
        <g>
          <rect
            x="16"
            y="20"
            width="32"
            height="24"
            rx="3.5"
            fill="var(--accent-burgundy-soft)"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
          />
          <g fill="var(--accent-brass)">
            <rect x="19" y="23" width="2.5" height="2.5" rx="0.6" />
            <rect x="19" y="38.5" width="2.5" height="2.5" rx="0.6" />
            <rect x="42.5" y="23" width="2.5" height="2.5" rx="0.6" />
            <rect x="42.5" y="38.5" width="2.5" height="2.5" rx="0.6" />
          </g>
          <polygon
            points="28,26 40,32 28,38"
            fill="var(--accent-burgundy)"
            stroke="var(--accent-brass)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      )}

      {kind === 'encyclopedia' && (
        <g>
          <circle
            cx="32"
            cy="32"
            r="14"
            fill="var(--lab-teal-soft)"
            stroke="var(--accent-brass)"
            strokeWidth="1.8"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="6.5"
            ry="14"
            fill="none"
            stroke="var(--accent-brass)"
            strokeWidth="1.4"
          />
          <line
            x1="18"
            y1="32"
            x2="46"
            y2="32"
            stroke="var(--lab-teal)"
            strokeWidth="1.4"
          />
          <path
            d="M21 25 Q32 28, 43 25 M21 39 Q32 36, 43 39"
            fill="none"
            stroke="var(--brass-hairline)"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="32" r="2.6" fill="var(--accent-burgundy)" />
        </g>
      )}
    </svg>
  );
}

type BannerMiniatureTarget =
  | { readonly kind: 'work'; readonly workId: string; readonly label: string }
  | {
      readonly kind: 'composer';
      readonly composerId: string;
      readonly label: string;
    }
  | {
      readonly kind: 'performer';
      readonly performerId: string;
      readonly label: string;
    };

interface ShelfVisualConfig {
  readonly medallion: ScholarlyMedallionKind;
  readonly kicker: string;
  readonly caption: string;
  readonly miniatures: readonly [
    BannerMiniatureTarget,
    BannerMiniatureTarget,
    BannerMiniatureTarget,
  ];
}

const SHELF_VISUAL_CONFIGS: Readonly<Record<LibraryShelfId, ShelfVisualConfig>> = {
  all: {
    medallion: 'encyclopedia',
    kicker: 'Múzeumi forráskatalógus',
    caption:
      'Autográf kéziratok, korabeli festmények és portrék kísérik végig a Szalon teljes szakirodalmi és kottatári anyagát.',
    miniatures: [
      {
        kind: 'work',
        workId: 'beethoven-sym7',
        label: 'Beethoven VII. kézirat',
      },
      {
        kind: 'work',
        workId: 'bartok-sz106',
        label: 'Bartók: Éjszaka zenéje',
      },
      {
        kind: 'work',
        workId: 'mozart-ave-verum',
        label: 'Mozart autográf (1791)',
      },
    ],
  },
  journals: {
    medallion: 'journal',
    kicker: 'Szakfolyóirat-archívum',
    caption:
      'Lektorált zenetudományi tanulmányok és elemzések a barokk kontrapunkttól a 20. századi hangszín-dramaturgiáig.',
    miniatures: [
      {
        kind: 'work',
        workId: 'bach-bwv988',
        label: 'Goldberg csembaló',
      },
      {
        kind: 'work',
        workId: 'brahms-sym4',
        label: 'Bécsi Musikverein',
      },
      {
        kind: 'work',
        workId: 'stravinsky-sacre',
        label: 'Rerih: Tavaszi áldozat',
      },
    ],
  },
  monographs: {
    medallion: 'textbook',
    kicker: 'Monográfiák és tankönyvek',
    caption:
      'Kanonikus zenetörténeti monográfiák és az Open Music Theory nyílt egyetemi zeneelméleti fejezetei.',
    miniatures: [
      {
        kind: 'work',
        workId: 'liszt-sonata-bminor',
        label: 'Bösendorfer zongora',
      },
      {
        kind: 'work',
        workId: 'mahler-sym5',
        label: 'Friedrich: Vándor',
      },
      {
        kind: 'work',
        workId: 'bach-bwv582',
        label: 'Barokk orgona',
      },
    ],
  },
  wikipedia: {
    medallion: 'encyclopedia',
    kicker: 'Kétnyelvű enciklopédia',
    caption:
      'Magyar és angol Wikipédia-életrajzok, műismertetők és műhelytörténeti portrék hitelesített forráslinkekkel.',
    miniatures: [
      {
        kind: 'composer',
        composerId: 'bach',
        label: 'J. S. Bach',
      },
      {
        kind: 'composer',
        composerId: 'liszt',
        label: 'Liszt Ferenc',
      },
      {
        kind: 'composer',
        composerId: 'bartok',
        label: 'Bartók Béla',
      },
    ],
  },
  scores: {
    medallion: 'score',
    kicker: 'Közkincs kottatár',
    caption:
      'Saját kezű autográf kéziratok, első kiadások és teljes zenekari partitúrák az IMSLP nemzetközi kottatárából.',
    miniatures: [
      {
        kind: 'work',
        workId: 'mozart-ave-verum',
        label: 'Mozart K. 618 autográf',
      },
      {
        kind: 'work',
        workId: 'handel-messiah',
        label: 'Händel Messiás (1741)',
      },
      {
        kind: 'work',
        workId: 'beethoven-sym7',
        label: 'Beethoven VII. kézirat',
      },
    ],
  },
  mek: {
    medallion: 'archive',
    kicker: 'Magyar szellemi örökség',
    caption:
      'A Magyar Elektronikus Könyvtár (OSZK) hazai zenetörténeti emlékei, kastély- és zeneakadémiai műhelyforrásai.',
    miniatures: [
      {
        kind: 'work',
        workId: 'dubrovay-fellini',
        label: 'Zeneakadémia, Budapest',
      },
      {
        kind: 'work',
        workId: 'haydn-sym94',
        label: 'Eszterháza, Fertőd',
      },
      {
        kind: 'work',
        workId: 'kodaly-galanta',
        label: 'Galántai kastély',
      },
    ],
  },
  videos: {
    medallion: 'video',
    kicker: 'Archív felvételek és filmek',
    caption:
      'Archív zeneszerzői interjúk, karmesterportrék és a kártyán belül azonnal lejátszható zenetörténeti dokumentumfilmek.',
    miniatures: [
      {
        kind: 'composer',
        composerId: 'kodaly',
        label: 'Kodály Zoltán',
      },
      {
        kind: 'performer',
        performerId: 'solti',
        label: 'Solti György',
      },
      {
        kind: 'performer',
        performerId: 'bernstein',
        label: 'Leonard Bernstein',
      },
    ],
  },
  portals: {
    medallion: 'journal',
    kicker: 'Nyílt hozzáférésű szakportálok',
    caption:
      'Nemzetközi és magyar nyílt folyóirat-adatbázisok, kottatárak, hangarchívumok és egyetemi zeneelméleti portálok.',
    miniatures: [
      {
        kind: 'work',
        workId: 'dubrovay-fellini',
        label: 'Zeneakadémia · Dubrovay',
      },
      {
        kind: 'work',
        workId: 'handel-messiah',
        label: 'Messiás · Kottatár',
      },
      {
        kind: 'work',
        workId: 'mussorgsky-pictures',
        label: 'Hartmann: Nagykapu',
      },
    ],
  },
};

interface ResolvedBannerMiniature {
  readonly key: string;
  readonly src: string;
  readonly objectPosition: string;
  readonly label: string;
  readonly ariaLabel: string;
  readonly isPortrait: boolean;
  readonly onActivate: () => void;
}

export interface LibraryVisualBannerProps {
  readonly activeShelf: LibraryShelfId;
  readonly onOpenWork: (workId: string) => void;
  readonly onOpenKnowledgeEntity: (options: {
    readonly pillarTab: KnowledgePillarTab;
    readonly entityId: string;
  }) => void;
}

export function LibraryVisualBanner({
  activeShelf,
  onOpenWork,
  onOpenKnowledgeEntity,
}: LibraryVisualBannerProps) {
  const [failedMiniatureKeys, setFailedMiniatureKeys] = useState<
    Readonly<Record<string, boolean>>
  >({});
  const config = SHELF_VISUAL_CONFIGS[activeShelf];
  const shelfLabel = LIBRARY_SHELF_LABELS[activeShelf];

  const resolvedMiniatures: ResolvedBannerMiniature[] = [];
  for (const target of config.miniatures) {
    if (target.kind === 'work') {
      const media = getWorkVisualMedia(target.workId);
      const work = getWorkById(target.workId);
      if (!media) {
        continue;
      }
      resolvedMiniatures.push({
        key: `work-${target.workId}`,
        src: media.coverPath,
        objectPosition: media.coverObjectPosition ?? 'center',
        label: target.label,
        ariaLabel: `Megnyitás a Hallgatóteremben: ${work?.title ?? target.label}`,
        isPortrait: false,
        onActivate: () => onOpenWork(target.workId),
      });
    } else if (target.kind === 'composer') {
      const composer = getComposerById(target.composerId);
      if (!composer?.portrait?.fileName) {
        continue;
      }
      resolvedMiniatures.push({
        key: `composer-${target.composerId}`,
        src: `./portraits/${composer.portrait.fileName}`,
        objectPosition: composer.portrait.objectPosition ?? 'center 20%',
        label: target.label,
        ariaLabel: `Zeneszerző portré megnyitása: ${composer.fullName}`,
        isPortrait: true,
        onActivate: () =>
          onOpenKnowledgeEntity({
            pillarTab: 'composers',
            entityId: composer.id,
          }),
      });
    } else {
      const performer = getPerformerById(target.performerId);
      if (!performer?.portrait?.fileName) {
        continue;
      }
      resolvedMiniatures.push({
        key: `performer-${target.performerId}`,
        src: `./portraits/${performer.portrait.fileName}`,
        objectPosition: performer.portrait.objectPosition ?? 'center 20%',
        label: target.label,
        ariaLabel: `Előadó portré megnyitása: ${performer.name}`,
        isPortrait: true,
        onActivate: () =>
          onOpenKnowledgeEntity({
            pillarTab: 'performers',
            entityId: performer.id,
          }),
      });
    }
  }

  return (
    <aside
      data-testid="library-visual-banner"
      data-shelf={activeShelf}
      className="library-visual-banner"
      aria-label={`Könyvtári vizuális kiemelés: ${shelfLabel}`}
    >
      <div className="library-visual-banner__editorial">
        <div className="library-visual-banner__medallion" aria-hidden="true">
          <LibraryScholarlyMedallion kind={config.medallion} />
        </div>
        <div className="library-visual-banner__copy">
          <span className="library-visual-banner__kicker">
            {config.kicker} · {shelfLabel}
          </span>
          <p className="library-visual-banner__caption">{config.caption}</p>
        </div>
      </div>

      <div
        className="library-visual-banner__gallery"
        role="group"
        aria-label="Kiemelt képi emlékek a polcról"
      >
        {resolvedMiniatures.map((miniature) => (
          <button
            key={miniature.key}
            type="button"
            data-testid="library-banner-miniature"
            className={`library-visual-banner__thumb-btn${miniature.isPortrait ? ' library-visual-banner__thumb-btn--portrait' : ''}`}
            aria-label={miniature.ariaLabel}
            onClick={miniature.onActivate}
          >
            <span className="library-visual-banner__thumb-frame">
              {failedMiniatureKeys[miniature.key] ? (
                <LibraryScholarlyMedallion kind={config.medallion} />
              ) : (
                <img
                  src={miniature.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="library-visual-banner__thumb-img"
                  style={{ objectPosition: miniature.objectPosition }}
                  onError={() =>
                    setFailedMiniatureKeys((prev) =>
                      prev[miniature.key]
                        ? prev
                        : { ...prev, [miniature.key]: true },
                    )
                  }
                />
              )}
            </span>
            <span className="library-visual-banner__thumb-label">
              {miniature.label}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
