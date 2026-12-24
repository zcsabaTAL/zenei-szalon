import { ArrowLeft } from 'lucide-react';
import { useSalonState } from '../../state/SalonStateContext';

export function ContextualBackBar() {
  const { activeView, canGoBack, previousViewLabel, goBack } = useSalonState();

  if (!canGoBack || activeView === 'catalog' || activeView === 'player') {
    return null;
  }

  return (
    <div data-testid="contextual-back-bar" className="contextual-back-bar">
      <button
        type="button"
        data-testid="contextual-back-btn"
        className="salon-btn contextual-back-bar__btn"
        onClick={goBack}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{previousViewLabel}</span>
      </button>
    </div>
  );
}
