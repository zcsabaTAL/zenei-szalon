import { useState } from 'react';
import { Lightbulb, RotateCw } from 'lucide-react';
import { MYTH_CARDS } from '../../data/soundLabContent';
import { LabCollapseButton } from './LabCollapseButton';

export interface MythBusterCardsProps {
  readonly isCollapsed?: boolean;
  readonly onToggleCollapse?: () => void;
}

export function MythBusterCards({
  isCollapsed = false,
  onToggleCollapse,
}: MythBusterCardsProps = {}) {
  const [flippedIds, setFlippedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="lab-myths"
      data-testid="lab-myth-cards"
      data-collapsed={String(isCollapsed)}
      className={`lab-module-card${isCollapsed ? ' lab-module-card--collapsed' : ''}`}
      aria-labelledby="lab-myths-title"
    >
      <header className="lab-module-card__header">
        <div className="lab-module-card__header-top">
          <div className="lab-module-card__title-row">
            <span className="lab-module-pill lab-module-pill--amber">
              Bónusz · Nyomozás
            </span>
            <h3 id="lab-myths-title" className="lab-module-card__title">
              Mítosz vs. Valóság kártyák
            </h3>
          </div>
          {onToggleCollapse && (
            <LabCollapseButton
              testId="lab-collapse-lab-module-myths"
              moduleTitle="Mítosz vs. Valóság kártyák"
              isCollapsed={isCollapsed}
              onToggle={onToggleCollapse}
              completedCount={flippedIds.size}
              totalCount={MYTH_CARDS.length}
              countUnitLabel="kártya"
            />
          )}
        </div>
        {!isCollapsed && (
          <p className="lab-micro-text">
            Kattints (vagy nyomj <strong>Enter / Szóköz</strong> gombot) bármelyik
            kártyára, és fordítsd meg! Valódi zenetudományi felfedezések várnak a
            hátoldalon.
          </p>
        )}
      </header>

      {!isCollapsed && (
      <div className="lab-myth-grid">
        {MYTH_CARDS.map((card) => {
          const isFlipped = flippedIds.has(card.id);
          return (
            <button
              key={card.id}
              type="button"
              data-testid={`myth-card-${card.id}`}
              data-flipped={String(isFlipped)}
              aria-pressed={isFlipped}
              className={`lab-myth-card${isFlipped ? ' lab-myth-card--flipped' : ''}`}
              onClick={() => toggleCard(card.id)}
            >
              <span className="lab-myth-card__face">
                <span className="lab-myth-card__top">
                  <span className="lab-myth-card__source">{card.sourceTag}</span>
                  <span className="lab-myth-card__flip-hint">
                    <RotateCw size={14} aria-hidden="true" />
                    <span>{isFlipped ? 'Vissza a mítoszhoz' : 'Fordítsd meg!'}</span>
                  </span>
                </span>

                {!isFlipped ? (
                  <>
                    <span className="lab-myth-card__heading">
                      {card.mythTitle}
                    </span>
                    <span className="lab-myth-card__body">
                      {card.mythStatement}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="lab-myth-card__heading lab-myth-card__heading--reality">
                      <Lightbulb size={16} aria-hidden="true" />
                      <span>{card.realityTitle}</span>
                    </span>
                    <span className="lab-myth-card__body">
                      {card.realityExplanation}
                    </span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
      )}
    </section>
  );
}
