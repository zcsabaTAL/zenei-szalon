import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PortraitMedia } from '../../types/musicology';

export type PortraitAvatarVariant = 'circle' | 'museum';

export interface PortraitAvatarProps {
  readonly name: string;
  readonly portrait?: PortraitMedia;
  readonly size: 'sm' | 'md' | 'lg';
  readonly variant?: PortraitAvatarVariant;
  readonly showCaption?: boolean;
  readonly className?: string;
}

const SKIPPED_NAME_TOKENS = new Set(['sir', 'van', 'von', 'de', 'der', 'du']);

export function getPortraitMonogram(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0);
  const meaningful = parts.filter(
    (token) => !SKIPPED_NAME_TOKENS.has(token.toLowerCase()),
  );
  const source = meaningful.length > 0 ? meaningful : parts;

  if (source.length === 0) {
    return '?';
  }
  if (source.length === 1) {
    return source[0]!.slice(0, 2).toLocaleUpperCase('hu-HU');
  }
  const firstInitial = source[0]!.charAt(0);
  const lastInitial = source[source.length - 1]!.charAt(0);
  return `${firstInitial}${lastInitial}`.toLocaleUpperCase('hu-HU');
}

function buildPortraitSrc(fileName: string): string {
  const baseUrl = import.meta.env.BASE_URL ?? './';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}portraits/${fileName}`;
}

export function PortraitAvatar({
  name,
  portrait,
  size,
  variant = 'circle',
  showCaption = false,
  className = '',
}: PortraitAvatarProps) {
  const [failedFileName, setFailedFileName] = useState<string | null>(null);

  useEffect(() => {
    setFailedFileName(null);
  }, [portrait?.fileName]);

  const hasValidImage = Boolean(
    portrait && portrait.fileName && failedFileName !== portrait.fileName,
  );
  const monogram = getPortraitMonogram(name);
  const variantClass = `portrait-avatar--${variant}`;

  const mediaFrame =
    hasValidImage && portrait ? (
      <span
        className={`portrait-avatar portrait-avatar--${size} ${variantClass} ${!showCaption ? className : ''}`.trim()}
        data-testid={`portrait-avatar-${size}`}
        data-variant={variant}
      >
        <img
          src={buildPortraitSrc(portrait.fileName)}
          alt={portrait.altText}
          className="portrait-avatar__img"
          loading="lazy"
          decoding="async"
          style={{ objectPosition: portrait.objectPosition ?? 'center 18%' }}
          onError={() => setFailedFileName(portrait.fileName)}
        />
      </span>
    ) : (
      <span
        data-testid="portrait-fallback"
        data-variant={variant}
        role="img"
        aria-label={`${name} monogram portré`}
        className={`portrait-avatar portrait-avatar--${size} ${variantClass} portrait-avatar--fallback ${!showCaption ? className : ''}`.trim()}
      >
        <span className="portrait-avatar__monogram" aria-hidden="true">
          {monogram}
        </span>
      </span>
    );

  if ((size === 'lg' || variant === 'museum') && showCaption) {
    return (
      <figure
        data-testid="portrait-gallery-figure"
        data-variant={variant}
        className={`portrait-gallery-figure portrait-gallery-figure--${variant}${!hasValidImage ? ' portrait-gallery-figure--fallback' : ''} ${className}`.trim()}
      >
        <div
          className={`portrait-gallery-figure__frame portrait-gallery-figure__frame--${variant}`}
        >
          {mediaFrame}
        </div>
        <figcaption className="portrait-gallery-figure__caption">
          {portrait ? (
            <>
              <span className="portrait-gallery-figure__caption-text">
                {portrait.caption}
              </span>
              <span className="portrait-gallery-figure__attribution">
                <span>
                  {portrait.creator} · {portrait.license}
                </span>
                {portrait.commonsUrl && (
                  <a
                    href={portrait.commonsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="portrait-commons-link"
                    className="portrait-gallery-figure__link"
                  >
                    <span>Wikimedia Commons</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </span>
            </>
          ) : (
            <span className="portrait-gallery-figure__caption-text">
              Szabad licencű Wikimedia Commons portré jelenleg nem érhető el.
            </span>
          )}
        </figcaption>
      </figure>
    );
  }

  return mediaFrame;
}
