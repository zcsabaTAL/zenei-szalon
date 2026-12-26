import { useEffect, useState } from 'react';
import { getComposerById } from '../../data/salonCatalog';
import { getWorkVisualMedia } from '../../data/visualMedia';
import { PortraitAvatar } from '../common/PortraitAvatar';

export interface LabVisualBannerProps {
  readonly moduleId: string;
  readonly kicker: string;
  readonly caption: string;
  readonly coverWorkId: string;
  readonly composerIds: readonly string[];
  readonly isCollapsed?: boolean;
}

export function LabVisualBanner({
  moduleId,
  kicker,
  caption,
  coverWorkId,
  composerIds,
  isCollapsed = false,
}: LabVisualBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => {
    setImgFailed(false);
  }, [coverWorkId]);
  const media = getWorkVisualMedia(coverWorkId);
  const composers = composerIds
    .map((id) => getComposerById(id))
    .filter((composer): composer is NonNullable<typeof composer> =>
      Boolean(composer),
    );

  return (
    <div
      data-testid="lab-visual-banner"
      data-module-id={moduleId}
      className={`lab-visual-banner${isCollapsed ? ' lab-visual-banner--collapsed' : ''}`}
    >
      {media && !imgFailed && (
        <img
          src={media.coverPath}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="lab-visual-banner__bg"
          style={{
            objectPosition: media.coverObjectPosition ?? 'center',
          }}
          onError={() => setImgFailed(true)}
        />
      )}
      <span className="lab-visual-banner__scrim" aria-hidden="true" />

      <div className="lab-visual-banner__text">
        <span className="lab-visual-banner__kicker">{kicker}</span>
        <span className="lab-visual-banner__caption">{caption}</span>
      </div>

      {composers.length > 0 && (
        <div
          className="lab-visual-banner__portraits"
          aria-label={`Kapcsolódó zeneszerzők: ${composers.map((c) => c.shortName).join(', ')}`}
        >
          {composers.map((composer) => (
            <PortraitAvatar
              key={composer.id}
              name={composer.fullName}
              portrait={composer.portrait}
              size="sm"
            />
          ))}
        </div>
      )}
    </div>
  );
}
