import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type AriaRole,
  type ReactNode,
} from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from 'lucide-react';

const DEFAULT_EXPAND_THRESHOLD = 5;
const SCROLL_TOLERANCE_PX = 2;
const MIN_SCROLL_STEP_PX = 280;

export interface ScrollableRibbonProps {
  readonly id: string;
  readonly ariaLabel: string;
  readonly itemCount: number;
  readonly trackClassName: string;
  readonly trackTestId?: string;
  readonly role?: AriaRole;
  readonly expandThreshold?: number;
  readonly children: ReactNode;
}

interface RibbonScrollState {
  readonly canScrollLeft: boolean;
  readonly canScrollRight: boolean;
  readonly hasOverflow: boolean;
}

const INITIAL_SCROLL_STATE: RibbonScrollState = {
  canScrollLeft: false,
  canScrollRight: false,
  hasOverflow: false,
};

export function ScrollableRibbon({
  id,
  ariaLabel,
  itemCount,
  trackClassName,
  trackTestId,
  role = 'region',
  expandThreshold = DEFAULT_EXPAND_THRESHOLD,
  children,
}: ScrollableRibbonProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [scrollState, setScrollState] =
    useState<RibbonScrollState>(INITIAL_SCROLL_STATE);

  const canExpand = itemCount > expandThreshold;
  const effectiveExpanded = canExpand && isExpanded;
  const trackId = `ribbon-track-${id}`;

  useEffect(() => {
    if (!canExpand && isExpanded) {
      setIsExpanded(false);
    }
  }, [canExpand, isExpanded]);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track || effectiveExpanded) {
      setScrollState((prev) =>
        prev.canScrollLeft || prev.canScrollRight || prev.hasOverflow
          ? INITIAL_SCROLL_STATE
          : prev,
      );
      return;
    }

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    const hasOverflow = maxScrollLeft > SCROLL_TOLERANCE_PX;
    const canScrollLeft = hasOverflow && track.scrollLeft > SCROLL_TOLERANCE_PX;
    const canScrollRight =
      hasOverflow && track.scrollLeft < maxScrollLeft - SCROLL_TOLERANCE_PX;

    setScrollState((prev) =>
      prev.canScrollLeft === canScrollLeft &&
      prev.canScrollRight === canScrollRight &&
      prev.hasOverflow === hasOverflow
        ? prev
        : { canScrollLeft, canScrollRight, hasOverflow },
    );
  }, [effectiveExpanded]);

  useEffect(() => {
    const track = trackRef.current;
    updateScrollState();

    if (!track || effectiveExpanded) {
      return;
    }

    const handleTrackScroll = () => {
      updateScrollState();
    };

    const handleWindowResize = () => {
      updateScrollState();
    };

    track.addEventListener('scroll', handleTrackScroll, { passive: true });
    window.addEventListener('resize', handleWindowResize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateScrollState();
      });
      resizeObserver.observe(track);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          updateScrollState();
        }
      });
    }

    return () => {
      cancelled = true;
      track.removeEventListener('scroll', handleTrackScroll);
      window.removeEventListener('resize', handleWindowResize);
      resizeObserver?.disconnect();
    };
  }, [effectiveExpanded, itemCount, updateScrollState]);

  const handleScroll = useCallback(
    (direction: 'left' | 'right') => {
      const track = trackRef.current;
      if (!track) {
        return;
      }

      const step = Math.max(
        MIN_SCROLL_STEP_PX,
        Math.round(track.clientWidth * 0.7),
      );
      const delta = direction === 'left' ? -step : step;

      if (typeof track.scrollBy === 'function') {
        track.scrollBy({ left: delta, behavior: 'smooth' });
      } else {
        const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
        track.scrollLeft = Math.min(
          maxScrollLeft,
          Math.max(0, track.scrollLeft + delta),
        );
        updateScrollState();
      }
    },
    [updateScrollState],
  );

  const handleToggleExpand = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const showArrows = !effectiveExpanded && scrollState.hasOverflow;

  return (
    <div
      className={`scrollable-ribbon${effectiveExpanded ? ' scrollable-ribbon--expanded' : ''}${showArrows ? ' scrollable-ribbon--overflowing' : ''}`}
      data-ribbon-id={id}
      data-expanded={String(effectiveExpanded)}
    >
      <div className="scrollable-ribbon__viewport">
        {showArrows && (
          <button
            type="button"
            data-testid={`ribbon-scroll-left-${id}`}
            className="scrollable-ribbon__arrow scrollable-ribbon__arrow--left"
            aria-label="Görgetés balra"
            disabled={!scrollState.canScrollLeft}
            onClick={() => handleScroll('left')}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
        )}

        <div
          className={`scrollable-ribbon__fade-wrap${!effectiveExpanded && scrollState.canScrollLeft ? ' scrollable-ribbon__fade-wrap--left' : ''}${!effectiveExpanded && scrollState.canScrollRight ? ' scrollable-ribbon__fade-wrap--right' : ''}`}
        >
          <div
            ref={trackRef}
            id={trackId}
            data-testid={trackTestId}
            role={role}
            aria-label={ariaLabel}
            className={`scrollable-ribbon__track ${trackClassName}${effectiveExpanded ? ' scrollable-ribbon__track--expanded' : ''}`}
          >
            {children}
          </div>
        </div>

        {showArrows && (
          <button
            type="button"
            data-testid={`ribbon-scroll-right-${id}`}
            className="scrollable-ribbon__arrow scrollable-ribbon__arrow--right"
            aria-label="Görgetés jobbra"
            disabled={!scrollState.canScrollRight}
            onClick={() => handleScroll('right')}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        )}

        {canExpand && (
          <div className="scrollable-ribbon__controls">
            <button
              type="button"
              data-testid={`ribbon-expand-toggle-${id}`}
              className="scrollable-ribbon__expand-btn"
              aria-expanded={effectiveExpanded}
              aria-controls={trackId}
              onClick={handleToggleExpand}
            >
              {effectiveExpanded ? (
                <>
                  <ChevronUp size={16} aria-hidden="true" />
                  <span>Egy sorba</span>
                </>
              ) : (
                <>
                  <ChevronDown size={16} aria-hidden="true" />
                  <span>Mind ({itemCount})</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
