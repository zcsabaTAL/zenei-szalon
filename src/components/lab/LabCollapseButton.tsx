import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

export interface LabCollapseButtonProps {
  readonly testId: string;
  readonly moduleTitle: string;
  readonly isCollapsed: boolean;
  readonly onToggle: () => void;
  readonly completedCount?: number;
  readonly totalCount?: number;
  readonly countUnitLabel?: string;
}

export function LabCollapseButton({
  testId,
  moduleTitle,
  isCollapsed,
  onToggle,
  completedCount,
  totalCount,
  countUnitLabel = 'kész',
}: LabCollapseButtonProps) {
  const hasCounter =
    completedCount !== undefined && totalCount !== undefined && totalCount > 0;
  const isAllDone = hasCounter && completedCount === totalCount;

  return (
    <div className="lab-module-card__header-actions">
      {hasCounter && (
        <span
          className={`lab-module-card__progress-chip tabular-nums${
            isAllDone ? ' lab-module-card__progress-chip--done' : ''
          }`}
        >
          {isAllDone && <CheckCircle2 size={14} aria-hidden="true" />}
          <span>
            {completedCount} / {totalCount} {countUnitLabel}
          </span>
        </span>
      )}

      <button
        type="button"
        data-testid={testId}
        className="lab-collapse-btn"
        aria-expanded={!isCollapsed}
        aria-label={
          isCollapsed
            ? `${moduleTitle} modul kinyitása`
            : `${moduleTitle} modul becsukása`
        }
        onClick={onToggle}
      >
        {isCollapsed ? (
          <>
            <ChevronDown size={16} aria-hidden="true" />
            <span>Kinyitás</span>
          </>
        ) : (
          <>
            <ChevronUp size={16} aria-hidden="true" />
            <span>Becsukás</span>
          </>
        )}
      </button>
    </div>
  );
}
