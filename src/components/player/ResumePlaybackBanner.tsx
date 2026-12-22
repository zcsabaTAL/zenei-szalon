import { History, Play, X } from 'lucide-react';
import type { ResumeCandidate } from '../../hooks/useSynchronizedPlayer';
import { formatTime } from '../../utils/formatTime';

export interface ResumePlaybackBannerProps {
  readonly candidate: ResumeCandidate;
  readonly performerSummary: string;
  readonly onResume: () => void;
  readonly onDismiss: () => void;
}

export function ResumePlaybackBanner({
  candidate,
  performerSummary,
  onResume,
  onDismiss,
}: ResumePlaybackBannerProps) {
  const formattedPosition = formatTime(candidate.positionSec, {
    padMinutes: true,
  });

  return (
    <aside
      data-testid="resume-playback-banner"
      className="resume-banner"
      aria-label="Korábbi hallgatás folytatása"
    >
      <div className="resume-banner__info">
        <History
          size={20}
          aria-hidden="true"
          className="resume-banner__icon"
        />
        <div>
          <p className="resume-banner__title">
            Korábbi hallgatási pozíció mentve ({performerSummary})
          </p>
          <p className="resume-banner__meta">
            Legutóbb a(z){' '}
            <strong className="tabular-nums">{formattedPosition}</strong>{' '}
            időpontnál álltál meg ezen a felvételen.
          </p>
        </div>
      </div>

      <div className="resume-banner__actions">
        <button
          type="button"
          data-testid="resume-playback-btn"
          className="salon-btn salon-btn--primary"
          onClick={onResume}
        >
          <Play size={16} aria-hidden="true" />
          <span className="tabular-nums">
            Folytatás innen ({formattedPosition})
          </span>
        </button>

        <button
          type="button"
          data-testid="resume-dismiss-btn"
          className="salon-btn"
          onClick={onDismiss}
        >
          <X size={16} aria-hidden="true" />
          <span>Elölről kezdem</span>
        </button>
      </div>
    </aside>
  );
}
