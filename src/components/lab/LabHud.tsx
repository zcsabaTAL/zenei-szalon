import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, Volume2, VolumeX } from 'lucide-react';
import {
  ALL_LAB_EXPERIMENTS,
  LAB_BADGES,
  LAB_QUICK_JUMPS,
  type LabBadgeId,
  type LabExperimentId,
} from '../../data/soundLabContent';

export interface LabHudProps {
  readonly completedExperiments: ReadonlySet<LabExperimentId>;
  readonly unlockedBadges: ReadonlySet<LabBadgeId>;
  readonly muted: boolean;
  readonly onToggleMute: () => void;
  readonly onJumpToSection: (sectionId: string) => void;
}

export function LabHud({
  completedExperiments,
  unlockedBadges,
  muted,
  onToggleMute,
  onJumpToSection,
}: LabHudProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function'
    ) {
      return window.matchMedia('(max-width: 720px)').matches;
    }
    return false;
  });
  const totalCount = ALL_LAB_EXPERIMENTS.length;
  const completedCount = completedExperiments.size;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div
      data-testid="lab-hud"
      data-collapsed={String(isCollapsed)}
      className={`lab-hud${isCollapsed ? ' lab-hud--collapsed' : ''}`}
      role="region"
      aria-label="Hanglabor haladás és vezérlősáv"
    >
      <div className="lab-hud__top-row">
        <div className="lab-hud__progress-group">
          <div className="lab-hud__progress-text">
            <span
              data-testid="lab-progress-count"
              className="lab-hud__counter tabular-nums"
            >
              Felfedezve: {completedCount} / {totalCount} kísérlet
            </span>
            <span className="lab-hud__pct tabular-nums">{progressPct}%</span>
          </div>
          <div
            className="lab-hud__bar"
            role="progressbar"
            aria-valuenow={completedCount}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-label="Teljesített Hanglabor kísérletek"
          >
            <span
              className="lab-hud__bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="lab-hud__controls">
          <button
            type="button"
            data-testid="lab-mute-toggle"
            className={`lab-btn lab-hud__mute-btn${muted ? ' lab-hud__mute-btn--muted' : ''}`}
            aria-pressed={!muted}
            onClick={onToggleMute}
          >
            {muted ? (
              <>
                <VolumeX size={18} aria-hidden="true" />
                <span>Hang KI</span>
              </>
            ) : (
              <>
                <Volume2 size={18} aria-hidden="true" />
                <span>Hang BE</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-testid="lab-hud-collapse-toggle"
            className="lab-btn lab-hud__collapse-btn"
            aria-expanded={!isCollapsed}
            aria-label={
              isCollapsed
                ? 'Hanglabor haladássáv kinyitása'
                : 'Hanglabor haladássáv becsukása'
            }
            onClick={() => setIsCollapsed((prev) => !prev)}
          >
            {isCollapsed ? (
              <>
                <ChevronDown size={18} aria-hidden="true" />
                <span>Kinyit</span>
              </>
            ) : (
              <>
                <ChevronUp size={18} aria-hidden="true" />
                <span>Becsuk</span>
              </>
            )}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="lab-hud__bottom-row">
          <div
            className="lab-hud__badges"
            aria-label="Gyűjthető laborjelvények"
          >
            {LAB_BADGES.map((badge) => {
              const unlocked = unlockedBadges.has(badge.id);
              return (
                <span
                  key={badge.id}
                  data-testid={`lab-badge-${badge.id}`}
                  data-unlocked={String(unlocked)}
                  className={`lab-badge-chip${unlocked ? ' lab-badge-chip--unlocked' : ''}`}
                >
                  <Award size={14} aria-hidden="true" />
                  <span>{badge.label}</span>
                </span>
              );
            })}
          </div>

          <nav className="lab-hud__jumps" aria-label="Gyors ugrás a modulokra">
            {LAB_QUICK_JUMPS.map((jump) => (
              <button
                key={jump.id}
                type="button"
                data-testid={`lab-jump-${jump.id}`}
                className="lab-jump-pill"
                onClick={() => onJumpToSection(jump.id)}
              >
                {jump.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
