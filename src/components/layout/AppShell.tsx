import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useSalonState } from '../../state/SalonStateContext';
import { ContextualBackBar } from '../common/ContextualBackBar';
import { SettingsDrawer } from '../settings/SettingsDrawer';
import { TopSalonBar } from './TopSalonBar';

export interface AppShellProps {
  readonly children: ReactNode;
  readonly hasMiniPlayer?: boolean;
}

export function AppShell({
  children,
  hasMiniPlayer = false,
}: AppShellProps) {
  const { state, activeView } = useSalonState();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const profileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const salonShellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const shellElement = salonShellRef.current;
    if (!shellElement) {
      return;
    }
    if ('inert' in shellElement) {
      (shellElement as HTMLDivElement & { inert: boolean }).inert =
        isSettingsOpen;
    }
    if (isSettingsOpen) {
      shellElement.setAttribute('inert', '');
    } else {
      shellElement.removeAttribute('inert');
    }
  }, [isSettingsOpen]);

  const handleToggleSettings = useCallback(() => {
    setIsSettingsOpen((prev) => !prev);
  }, []);

  const handleCloseSettings = useCallback(() => {
    setIsSettingsOpen(false);
    requestAnimationFrame(() => {
      profileTriggerRef.current?.focus();
    });
  }, []);

  return (
    <div
      data-testid="app-shell"
      data-theme={state.theme}
      className="app-shell"
    >
      <a href="#salon-main-content" className="salon-skip-link">
        Ugrás a fő tartalomhoz
      </a>

      <div
        ref={salonShellRef}
        className="salon-shell"
        aria-hidden={isSettingsOpen}
      >
        <TopSalonBar
          isSettingsOpen={isSettingsOpen}
          onToggleSettings={handleToggleSettings}
          profileTriggerRef={profileTriggerRef}
        />

        <main
          id="salon-main-content"
          className={`salon-main${hasMiniPlayer ? ' salon-main--with-mini-player' : ''}`}
        >
          {activeView !== 'catalog' && activeView !== 'player' && (
            <ContextualBackBar />
          )}
          {children}
        </main>

        <footer className="salon-footer">
          <div className="salon-footer__inner">
            <p className="salon-footer__text">
              Zenei Szalon: zenetudományi műhely, összehasonlító interpretációtár
              és hitelesített szakirodalmi tudásgráf.
            </p>
            <a
              href={`${import.meta.env.BASE_URL}hasznalati-utmutato.html`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-help-guide-link"
              className="salon-footer__guide-link"
            >
              Képes használati útmutató (nyomtatható A4) →
            </a>
          </div>
        </footer>
      </div>

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={handleCloseSettings}
      />
    </div>
  );
}
