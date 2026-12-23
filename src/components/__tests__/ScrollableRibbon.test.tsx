import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ScrollableRibbon } from '../common/ScrollableRibbon';

function renderItems(count: number) {
  return Array.from({ length: count }, (_, index) => (
    <button key={index} type="button" data-testid="ribbon-item">
      Elem {index + 1}
    </button>
  ));
}

function mockTrackOverflow(
  track: HTMLElement,
  metrics: {
    readonly scrollWidth: number;
    readonly clientWidth: number;
    readonly initialScrollLeft?: number;
  },
) {
  let currentScrollLeft = metrics.initialScrollLeft ?? 0;

  Object.defineProperty(track, 'scrollWidth', {
    configurable: true,
    get: () => metrics.scrollWidth,
  });
  Object.defineProperty(track, 'clientWidth', {
    configurable: true,
    get: () => metrics.clientWidth,
  });
  Object.defineProperty(track, 'scrollLeft', {
    configurable: true,
    get: () => currentScrollLeft,
    set: (value: number) => {
      currentScrollLeft = value;
    },
  });

  return {
    getScrollLeft: () => currentScrollLeft,
    setScrollLeft: (value: number) => {
      currentScrollLeft = value;
    },
  };
}

describe('ScrollableRibbon', () => {
  it('minden gyermeket kirajzol, megőrzi a track attribútumokat, és megjeleníti a Mind (N) gombot ha itemCount > expandThreshold', () => {
    render(
      <ScrollableRibbon
        id="performers"
        ariaLabel="Karmesterek és előadók listája"
        itemCount={15}
        trackClassName="knowledge-selector-ribbon"
        trackTestId="performers-track"
        role="region"
      >
        {renderItems(15)}
      </ScrollableRibbon>,
    );

    const track = screen.getByTestId('performers-track');
    expect(track).toHaveClass('scrollable-ribbon__track');
    expect(track).toHaveClass('knowledge-selector-ribbon');
    expect(track).not.toHaveClass('scrollable-ribbon__track--expanded');
    expect(track).toHaveAttribute('role', 'region');
    expect(track).toHaveAttribute(
      'aria-label',
      'Karmesterek és előadók listája',
    );
    expect(screen.getAllByTestId('ribbon-item')).toHaveLength(15);

    const expandToggle = screen.getByTestId('ribbon-expand-toggle-performers');
    expect(expandToggle).toHaveTextContent('Mind (15)');
    expect(expandToggle).toHaveAttribute('aria-expanded', 'false');
    expect(expandToggle).toHaveAttribute(
      'aria-controls',
      'ribbon-track-performers',
    );
  });

  it('a Mind (N) gombra kattintva kibontja, az Egy sorba gombbal visszacsukja a sávot', async () => {
    const user = userEvent.setup();

    render(
      <ScrollableRibbon
        id="composers"
        ariaLabel="Zeneszerzők listája"
        itemCount={17}
        trackClassName="knowledge-selector-ribbon"
        trackTestId="composers-track"
      >
        {renderItems(17)}
      </ScrollableRibbon>,
    );

    const track = screen.getByTestId('composers-track');
    mockTrackOverflow(track, { scrollWidth: 1600, clientWidth: 600 });
    fireEvent(window, new Event('resize'));

    expect(
      screen.getByTestId('ribbon-scroll-left-composers'),
    ).toBeInTheDocument();
    expect(
      screen.getByTestId('ribbon-scroll-right-composers'),
    ).toBeInTheDocument();

    const expandToggle = screen.getByTestId('ribbon-expand-toggle-composers');
    await user.click(expandToggle);

    expect(expandToggle).toHaveAttribute('aria-expanded', 'true');
    expect(expandToggle).toHaveTextContent('Egy sorba');
    expect(track).toHaveClass('scrollable-ribbon__track--expanded');
    expect(
      screen.queryByTestId('ribbon-scroll-left-composers'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('ribbon-scroll-right-composers'),
    ).not.toBeInTheDocument();

    await user.click(expandToggle);

    expect(expandToggle).toHaveAttribute('aria-expanded', 'false');
    expect(expandToggle).toHaveTextContent('Mind (17)');
    expect(track).not.toHaveClass('scrollable-ribbon__track--expanded');
    expect(
      screen.getByTestId('ribbon-scroll-right-composers'),
    ).toBeInTheDocument();
  });

  it('túlcsorduláskor a jobb és bal nyilak meghívják a scrollBy metódust', async () => {
    const user = userEvent.setup();

    render(
      <ScrollableRibbon
        id="concepts"
        ariaLabel="Zenei fogalmak listája"
        itemCount={42}
        trackClassName="knowledge-concept-chip-ribbon"
        trackTestId="concepts-track"
      >
        {renderItems(12)}
      </ScrollableRibbon>,
    );

    const track = screen.getByTestId('concepts-track');
    const scrollTracker = mockTrackOverflow(track, {
      scrollWidth: 1800,
      clientWidth: 500,
      initialScrollLeft: 0,
    });
    const scrollByMock = vi.fn((options?: ScrollToOptions | number) => {
      if (typeof options === 'object' && options?.left !== undefined) {
        scrollTracker.setScrollLeft(
          Math.max(0, scrollTracker.getScrollLeft() + options.left),
        );
      }
    });
    Object.defineProperty(track, 'scrollBy', {
      configurable: true,
      value: scrollByMock,
    });

    fireEvent(window, new Event('resize'));

    const leftBtn = screen.getByTestId('ribbon-scroll-left-concepts');
    const rightBtn = screen.getByTestId('ribbon-scroll-right-concepts');
    expect(leftBtn).toBeDisabled();
    expect(rightBtn).toBeEnabled();

    await user.click(rightBtn);
    expect(scrollByMock).toHaveBeenCalledWith({
      left: 350,
      behavior: 'smooth',
    });

    fireEvent.scroll(track);
    expect(leftBtn).toBeEnabled();

    await user.click(leftBtn);
    expect(scrollByMock).toHaveBeenLastCalledWith({
      left: -350,
      behavior: 'smooth',
    });
  });

  it('scrollBy hiányában közvetlenül frissíti a scrollLeft pozíciót', async () => {
    const user = userEvent.setup();

    render(
      <ScrollableRibbon
        id="catalog-composers"
        ariaLabel="Gyors szűrés zeneszerző szerint"
        itemCount={14}
        trackClassName="composer-quick-filter"
        trackTestId="catalog-track"
        role="group"
      >
        {renderItems(10)}
      </ScrollableRibbon>,
    );

    const track = screen.getByTestId('catalog-track');
    const scrollTracker = mockTrackOverflow(track, {
      scrollWidth: 1200,
      clientWidth: 300,
      initialScrollLeft: 0,
    });
    Object.defineProperty(track, 'scrollBy', {
      configurable: true,
      value: undefined,
    });

    fireEvent(window, new Event('resize'));

    const leftBtn = screen.getByTestId('ribbon-scroll-left-catalog-composers');
    const rightBtn = screen.getByTestId(
      'ribbon-scroll-right-catalog-composers',
    );
    expect(leftBtn).toBeDisabled();
    expect(rightBtn).toBeEnabled();

    await user.click(rightBtn);
    expect(scrollTracker.getScrollLeft()).toBe(280);
    expect(leftBtn).toBeEnabled();

    await user.click(leftBtn);
    expect(scrollTracker.getScrollLeft()).toBe(0);
    expect(leftBtn).toBeDisabled();
  });

  it('elrejti a Mind (N) gombot ha itemCount <= expandThreshold, és szűréskor automatikusan visszacsuk', async () => {
    const user = userEvent.setup();

    const { rerender } = render(
      <ScrollableRibbon
        id="filtered-performers"
        ariaLabel="Előadók listája"
        itemCount={5}
        trackClassName="knowledge-selector-ribbon"
        trackTestId="filtered-track"
        expandThreshold={5}
      >
        {renderItems(5)}
      </ScrollableRibbon>,
    );

    expect(
      screen.queryByTestId('ribbon-expand-toggle-filtered-performers'),
    ).not.toBeInTheDocument();

    rerender(
      <ScrollableRibbon
        id="filtered-performers"
        ariaLabel="Előadók listája"
        itemCount={15}
        trackClassName="knowledge-selector-ribbon"
        trackTestId="filtered-track"
        expandThreshold={5}
      >
        {renderItems(15)}
      </ScrollableRibbon>,
    );

    const toggle = screen.getByTestId(
      'ribbon-expand-toggle-filtered-performers',
    );
    expect(toggle).toHaveTextContent('Mind (15)');
    await user.click(toggle);
    expect(screen.getByTestId('filtered-track')).toHaveClass(
      'scrollable-ribbon__track--expanded',
    );

    rerender(
      <ScrollableRibbon
        id="filtered-performers"
        ariaLabel="Előadók listája"
        itemCount={2}
        trackClassName="knowledge-selector-ribbon"
        trackTestId="filtered-track"
        expandThreshold={5}
      >
        {renderItems(2)}
      </ScrollableRibbon>,
    );

    expect(
      screen.queryByTestId('ribbon-expand-toggle-filtered-performers'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('filtered-track')).not.toHaveClass(
      'scrollable-ribbon__track--expanded',
    );
  });
});
