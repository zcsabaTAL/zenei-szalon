import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';
import {
  BookOpen,
  ChevronDown,
  Cloud,
  CloudAlert,
  HelpCircle,
  Lightbulb,
  LogIn,
  LogOut,
  Moon,
  Settings,
  Sun,
  UserCircle2,
} from 'lucide-react';
import { APP_VERSION } from '../../config/appVersion';
import { useSalonState, type CloudSyncStatus } from '../../state/SalonStateContext';

export interface ProfileMenuProps {
  readonly isSettingsOpen: boolean;
  readonly onToggleSettings: () => void;
  readonly triggerRef?: RefObject<HTMLButtonElement | null>;
}

function getInitials(displayName: string): string {
  const parts = displayName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return 'SZ';
  }
  if (parts.length === 1) {
    return parts[0]!.slice(0, 2).toUpperCase();
  }
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

function getSyncStatusLabel(status: CloudSyncStatus): string {
  switch (status) {
    case 'synced':
      return 'Felhővel szinkronizálva';
    case 'syncing':
      return 'Szinkronizálás...';
    case 'signing-in':
      return 'Bejelentkezés...';
    case 'error':
      return 'Szinkronizálási hiba';
    default:
      return 'Vendég mód';
  }
}

export function ProfileMenu({
  isSettingsOpen,
  onToggleSettings,
  triggerRef,
}: ProfileMenuProps) {
  const {
    state,
    toggleTheme,
    toggleShowLaymanLayer,
    toggleShowGuidanceTips,
    cloudUser,
    cloudStatus,
    cloudError,
    signInWithGoogle,
    signOutFromCloud,
    clearCloudError,
  } = useSalonState();

  const [isOpen, setIsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const localTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    clearCloudError();
  }, [clearCloudError]);

  const assignTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      localTriggerRef.current = node;
      if (triggerRef) {
        (triggerRef as { current: HTMLButtonElement | null }).current = node;
      }
    },
    [triggerRef],
  );

  // Reset image fallback state whenever the user's photo URL changes.
  useEffect(() => {
    setImgFailed(false);
  }, [cloudUser?.photoURL]);

  // Close on Escape (returning focus to trigger), outside click, or focus leaving the menu container.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        localTriggerRef.current?.focus();
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [isOpen, closeMenu]);

  const isParchment = state.theme === 'parchment';
  const showPhoto = Boolean(cloudUser?.photoURL && !imgFailed);
  const initials = cloudUser ? getInitials(cloudUser.displayName) : 'SZ';

  const handleToggleTrigger = () => {
    if (isOpen) {
      closeMenu();
    } else {
      setIsOpen(true);
    }
  };

  const handleOpenSettings = () => {
    closeMenu();
    onToggleSettings();
  };

  return (
    <div ref={containerRef} className="profile-menu">
      <button
        ref={assignTriggerRef}
        type="button"
        data-testid="profile-menu-trigger"
        className="salon-utility-btn profile-menu__trigger"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls="salon-profile-menu-panel"
        data-open={String(isOpen)}
        onClick={handleToggleTrigger}
      >
        {cloudUser ? (
          <>
            {showPhoto ? (
              <img
                src={cloudUser.photoURL ?? undefined}
                alt=""
                referrerPolicy="no-referrer"
                className="profile-menu__avatar"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span
                className="profile-menu__avatar-fallback"
                aria-hidden="true"
              >
                {initials}
              </span>
            )}
            <span className="profile-menu__trigger-name">
              {cloudUser.displayName}
            </span>
            <span
              className={`profile-menu__status-dot profile-menu__status-dot--${cloudStatus}`}
              aria-hidden="true"
            />
          </>
        ) : (
          <>
            <UserCircle2 size={18} aria-hidden="true" />
            <span>Profil</span>
          </>
        )}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="profile-menu__chevron"
          data-open={String(isOpen)}
        />
      </button>

      {isOpen && (
        <div
          id="salon-profile-menu-panel"
          data-testid="profile-menu-panel"
          role="dialog"
          aria-label="Profil és megjelenítés"
          className="profile-menu__panel"
        >
          <section
            className="profile-menu__section"
            aria-label="Felhő-szinkron és Google-fiók"
          >
            {cloudUser ? (
              <div className="profile-menu__account-card">
                <div className="profile-menu__account-header">
                  {showPhoto ? (
                    <img
                      src={cloudUser.photoURL ?? undefined}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="profile-menu__avatar profile-menu__avatar--lg"
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <span
                      className="profile-menu__avatar-fallback profile-menu__avatar-fallback--lg"
                      aria-hidden="true"
                    >
                      {initials}
                    </span>
                  )}
                  <div className="profile-menu__account-meta">
                    <span className="profile-menu__account-name">
                      {cloudUser.displayName}
                    </span>
                    <span
                      data-testid="cloud-sync-status"
                      className={`profile-menu__sync-status profile-menu__sync-status--${cloudStatus}`}
                    >
                      {cloudStatus === 'error' ? (
                        <CloudAlert size={14} aria-hidden="true" />
                      ) : (
                        <Cloud size={14} aria-hidden="true" />
                      )}
                      <span>{getSyncStatusLabel(cloudStatus)}</span>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="google-signout-btn"
                  className="salon-btn profile-menu__action-btn"
                  onClick={() => void signOutFromCloud()}
                >
                  <LogOut size={18} aria-hidden="true" />
                  <span>Kijelentkezés</span>
                </button>
              </div>
            ) : (
              <div className="profile-menu__guest-box">
                <span className="profile-menu__guest-badge">
                  Vendég mód (csak ezen az eszközön)
                </span>
                <p className="profile-menu__hint">
                  Lépj be Google-fiókkal, ha szeretnéd, hogy a meghallgatott
                  műveid és a Hanglabor-jelvényeid másik gépen vagy tableten is
                  megmaradjanak.
                </p>
                <button
                  type="button"
                  data-testid="google-signin-btn"
                  className="salon-btn salon-btn--primary profile-menu__action-btn"
                  disabled={cloudStatus === 'signing-in'}
                  onClick={() => void signInWithGoogle()}
                >
                  <LogIn size={18} aria-hidden="true" />
                  <span>
                    {cloudStatus === 'signing-in'
                      ? 'Bejelentkezés...'
                      : 'Bejelentkezés Google-fiókkal'}
                  </span>
                </button>
              </div>
            )}

            {cloudError && (
              <p
                data-testid="cloud-error-banner"
                role="alert"
                className="profile-menu__error"
              >
                {cloudError}
              </p>
            )}
          </section>

          <hr className="profile-menu__divider" />

          <section
            className="profile-menu__section"
            aria-label="Megjelenítés és olvasás"
          >
            <div className="profile-menu__section-row">
              <span className="profile-menu__section-label">
                Megjelenítés és olvasás
              </span>
              <span className="profile-menu__active-theme">
                Aktív téma: {isParchment ? 'Meleg pergamen' : 'Sötét szalon'}
              </span>
            </div>

            <button
              type="button"
              data-testid="theme-toggle"
              className="salon-btn profile-menu__theme-btn"
              onClick={toggleTheme}
            >
              <span className="profile-menu__theme-btn-main">
                {isParchment ? (
                  <>
                    <Moon size={18} aria-hidden="true" />
                    <span>Váltás erre: Sötét szalon</span>
                  </>
                ) : (
                  <>
                    <Sun size={18} aria-hidden="true" />
                    <span>Váltás erre: Meleg pergamen</span>
                  </>
                )}
              </span>
              <span className="profile-menu__swatches" aria-hidden="true">
                <span
                  className="profile-menu__swatch profile-menu__swatch--parchment"
                  data-active={String(isParchment)}
                />
                <span
                  className="profile-menu__swatch profile-menu__swatch--dark"
                  data-active={String(!isParchment)}
                />
              </span>
            </button>

            <button
              type="button"
              data-testid="layman-layer-toggle"
              className="salon-utility-btn profile-menu__layman-btn"
              aria-pressed={state.showLaymanLayer}
              data-active={String(state.showLaymanLayer)}
              onClick={toggleShowLaymanLayer}
            >
              <span className="profile-menu__theme-btn-main">
                <BookOpen size={18} aria-hidden="true" />
                <span>Közérthető magyarázat</span>
              </span>
              <span className="salon-toggle-pill">
                {state.showLaymanLayer ? 'BE' : 'KI'}
              </span>
            </button>

            <button
              type="button"
              data-testid="profile-guidance-toggle"
              className="salon-utility-btn profile-menu__layman-btn"
              aria-pressed={state.showGuidanceTips}
              data-active={String(state.showGuidanceTips)}
              onClick={toggleShowGuidanceTips}
            >
              <span className="profile-menu__theme-btn-main">
                <Lightbulb size={18} aria-hidden="true" />
                <span>Tippek és útmutatók</span>
              </span>
              <span className="salon-toggle-pill">
                {state.showGuidanceTips ? 'BE' : 'KI'}
              </span>
            </button>
          </section>

          <hr className="profile-menu__divider" />

          <section
            className="profile-menu__section"
            aria-label="Súgó és szalonbeállítások"
          >
            <a
              href={`${import.meta.env.BASE_URL}hasznalati-utmutato.html`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="profile-help-guide-link"
              className="profile-menu__settings-btn profile-menu__help-link"
              onClick={closeMenu}
            >
              <HelpCircle
                size={18}
                aria-hidden="true"
                className="profile-menu__settings-icon"
              />
              <span className="profile-menu__settings-text">
                <span className="profile-menu__settings-title">
                  Használati útmutató (A4 súgó)
                </span>
                <span className="profile-menu__settings-subtitle">
                  Képes, 1 oldalas családi útmutató és nyomtatható nézet
                </span>
              </span>
            </a>

            <button
              type="button"
              data-testid="settings-toggle-btn"
              className="profile-menu__settings-btn"
              aria-expanded={isSettingsOpen}
              aria-haspopup="dialog"
              aria-controls="salon-settings-drawer"
              onClick={handleOpenSettings}
            >
              <Settings
                size={18}
                aria-hidden="true"
                className="profile-menu__settings-icon"
              />
              <span className="profile-menu__settings-text">
                <span className="profile-menu__settings-title">
                  Beállítások
                </span>
                <span className="profile-menu__settings-subtitle">
                  Kurátor mód, helyi profilok, JSON mentés, YouTube Premium tipp
                </span>
              </span>
            </button>
          </section>
          <div className="profile-menu__footer">
            <span
              data-testid="app-version-badge"
              className="profile-menu__version"
            >
              Zenei Szalon · {APP_VERSION}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
