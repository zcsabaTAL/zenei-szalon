import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  Download,
  Headphones,
  Lightbulb,
  Sliders,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useSalonState } from '../../state/SalonStateContext';

export interface SettingsDrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

interface FeedbackMessage {
  readonly kind: 'success' | 'error';
  readonly message: string;
}

const MAX_IMPORT_FILE_BYTES = 1024 * 1024;

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

async function readUploadedFileText(file: File): Promise<string> {
  if (typeof file.text === 'function') {
    return file.text();
  }

  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(typeof reader.result === 'string' ? reader.result : '');
    };
    reader.onerror = () => {
      reject(new Error('A fájl beolvasása nem sikerült.'));
    };
    reader.readAsText(file);
  });
}

export function SettingsDrawer({ isOpen, onClose }: SettingsDrawerProps) {
  const {
    state,
    activeProfile,
    cloudUser,
    toggleShowGuidanceTips,
    toggleCuratorMode,
    selectProfile,
    createCustomProfile,
    exportStateJson,
    importStateJsonText,
  } = useSalonState();

  const [isAddingProfile, setIsAddingProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState('');
  const [profileFeedback, setProfileFeedback] = useState<string | null>(null);
  const [importFeedback, setImportFeedback] = useState<FeedbackMessage | null>(
    null,
  );

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const profileNameInputRef = useRef<HTMLInputElement | null>(null);

  const titleId = useId();
  const profileSelectId = useId();
  const profileInputId = useId();
  const importInputId = useId();

  useEffect(() => {
    if (!isOpen) {
      setIsAddingProfile(false);
      setNewProfileName('');
      setProfileFeedback(null);
      setImportFeedback(null);
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const drawer = drawerRef.current;
      if (!drawer) {
        return;
      }

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (element) =>
          !element.hasAttribute('disabled') &&
          element.getAttribute('aria-hidden') !== 'true' &&
          element.tabIndex !== -1,
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isAddingProfile) {
      profileNameInputRef.current?.focus();
    }
  }, [isAddingProfile]);

  if (!isOpen) {
    return null;
  }

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newProfileName.trim();
    if (!trimmed) {
      setProfileFeedback('Kérlek, adj meg egy nevet az új hallgatói profilhoz.');
      return;
    }

    const created = createCustomProfile(trimmed);
    if (!created) {
      setProfileFeedback('Az új profil létrehozása nem sikerült.');
      return;
    }

    setNewProfileName('');
    setIsAddingProfile(false);
    setProfileFeedback(`Aktív hallgatói profil: ${created.name}`);
  };

  const handleExportClick = () => {
    const jsonContent = exportStateJson();
    if (
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function' &&
      typeof Blob !== 'undefined'
    ) {
      const blob = new Blob([jsonContent], {
        type: 'application/json;charset=utf-8',
      });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'zenei-szalon-mentes.json';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      if (typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(objectUrl);
      }
    }
    setImportFeedback({
      kind: 'success',
      message:
        'A biztonsági mentés (zenei-szalon-mentes.json) előkészítése megtörtént.',
    });
  };

  const handleImportChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (file.size > MAX_IMPORT_FILE_BYTES) {
      setImportFeedback({
        kind: 'error',
        message:
          'A kiválasztott fájl túl nagy (maximum 1 MB méretű JSON mentés tölthető be).',
      });
      event.target.value = '';
      return;
    }

    try {
      const rawText = await readUploadedFileText(file);
      const result = importStateJsonText(rawText);
      if (result.ok) {
        setImportFeedback({
          kind: 'success',
          message: 'A biztonsági mentés sikeresen betöltve.',
        });
      } else {
        setImportFeedback({
          kind: 'error',
          message: result.error,
        });
      }
    } catch {
      setImportFeedback({
        kind: 'error',
        message: 'A kiválasztott fájl beolvasása sikertelen.',
      });
    } finally {
      event.target.value = '';
    }
  };

  return (
    <div
      className="settings-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={drawerRef}
        id="salon-settings-drawer"
        data-testid="settings-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="settings-drawer"
      >
        <div className="settings-drawer__header">
          <div>
            <span className="salon-kicker">Szalonbeállítások</span>
            <h2 id={titleId} className="settings-drawer__title">
              Beállítások és helyi mentés
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            data-testid="settings-close-btn"
            className="salon-btn settings-drawer__close-btn"
            onClick={onClose}
            aria-label="Beállítások bezárása"
          >
            <X size={18} aria-hidden="true" />
            <span>Bezárás</span>
          </button>
        </div>

        <div className="settings-drawer__body">
          <section
            className="settings-section"
            aria-labelledby="guidance-section-heading"
          >
            <div className="settings-section__header">
              <Lightbulb
                size={18}
                aria-hidden="true"
                className="settings-section__icon"
              />
              <h3
                id="guidance-section-heading"
                className="settings-section__title"
              >
                Segítség és útmutatók megjelenítése
              </h3>
            </div>

            <p className="settings-section__desc">
              Kikapcsolva elrejti a kezdőlap 3 lépéses dobozát és a nézetek
              tetején lévő használati tippsávokat.
            </p>

            <button
              type="button"
              data-testid="settings-guidance-toggle"
              className="salon-toggle-row-btn"
              aria-pressed={state.showGuidanceTips}
              data-active={String(state.showGuidanceTips)}
              onClick={toggleShowGuidanceTips}
            >
              <span>
                {state.showGuidanceTips
                  ? 'Tippek és útmutatók bekapcsolva'
                  : 'Tippek és útmutatók kikapcsolva'}
              </span>
              <span className="salon-toggle-pill" aria-hidden="true">
                {state.showGuidanceTips ? 'BE' : 'KI'}
              </span>
            </button>
          </section>

          <section
            className="settings-section"
            aria-labelledby="curator-section-heading"
          >
            <div className="settings-section__header">
              <Sliders
                size={18}
                aria-hidden="true"
                className="settings-section__icon"
              />
              <h3 id="curator-section-heading" className="settings-section__title">
                Kurátor és időbélyeg-kalibráló mód
              </h3>
            </div>

            <p className="settings-section__desc">
              Bekapcsolva a Hallgatóteremben rögzítheted és vágólapra másolhatod
              a pontos szakaszhatárokat, valamint egyéni videóhivatkozást is
              megadhatsz.
            </p>

            <button
              type="button"
              data-testid="curator-mode-toggle"
              className="salon-toggle-row-btn"
              aria-pressed={state.curatorMode}
              data-active={String(state.curatorMode)}
              onClick={toggleCuratorMode}
            >
              <span>
                {state.curatorMode
                  ? 'Kurátor mód bekapcsolva'
                  : 'Kurátor mód kikapcsolva'}
              </span>
              <span className="salon-toggle-pill" aria-hidden="true">
                {state.curatorMode ? 'BE' : 'KI'}
              </span>
            </button>
          </section>

          <section
            className="settings-section"
            aria-labelledby="family-profile-heading"
          >
            <div className="settings-section__header">
              <Users
                size={18}
                aria-hidden="true"
                className="settings-section__icon"
              />
              <h3 id="family-profile-heading" className="settings-section__title">
                Közös családi eszköz hallgató-választó
              </h3>
            </div>

            <p className="settings-section__desc">
              Helyi mentés ezen a böngészőn: nem szinkronizál más eszközökkel.
              Csak akkor érdemes váltani, ha többen használtok egy közös gépet
              vagy tabletet.
            </p>

            {cloudUser && (
              <p
                data-testid="settings-cloud-profile-note"
                className="settings-inline-note"
              >
                Bejelentkezve Google-fiókkal ({cloudUser.displayName}): a felhő
                a bejelentkezéskor aktív profilod adatait szinkronizálja, más
                helyi profilra váltáskor nem írja felül a felhős mentésedet.
              </p>
            )}

            <div className="salon-field">
              <label htmlFor={profileSelectId} className="salon-field__label">
                Aktív hallgató ezen az eszközön ({activeProfile.name})
              </label>
              <select
                id={profileSelectId}
                data-testid="profile-selector"
                className="salon-select"
                value={state.activeProfileId}
                onChange={(event) => {
                  selectProfile(event.target.value);
                  setProfileFeedback(null);
                }}
              >
                {state.profiles.map((profile) => (
                  <option key={profile.id} value={profile.id}>
                    {profile.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-profile-actions">
              <button
                type="button"
                data-testid="profile-add-btn"
                className="salon-btn"
                aria-expanded={isAddingProfile}
                onClick={() => {
                  setIsAddingProfile((prev) => !prev);
                  setProfileFeedback(null);
                }}
              >
                <UserPlus size={18} aria-hidden="true" />
                <span>+ Új hallgatói profil</span>
              </button>
            </div>

            {isAddingProfile && (
              <form
                className="settings-profile-form"
                onSubmit={handleProfileSubmit}
              >
                <div className="salon-field">
                  <label htmlFor={profileInputId} className="salon-field__label">
                    Új hallgató neve
                  </label>
                  <input
                    ref={profileNameInputRef}
                    id={profileInputId}
                    data-testid="profile-name-input"
                    type="text"
                    className="salon-input"
                    placeholder="Pl. Nagymama vagy Vendég"
                    maxLength={60}
                    value={newProfileName}
                    onChange={(event) => setNewProfileName(event.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  data-testid="profile-save-btn"
                  className="salon-btn salon-btn--primary"
                >
                  Profil mentése
                </button>
              </form>
            )}

            {profileFeedback && (
              <p className="settings-inline-note" role="status">
                {profileFeedback}
              </p>
            )}
          </section>

          <section
            className="settings-section"
            aria-labelledby="backup-section-heading"
          >
            <div className="settings-section__header">
              <Download
                size={18}
                aria-hidden="true"
                className="settings-section__icon"
              />
              <h3 id="backup-section-heading" className="settings-section__title">
                Biztonsági mentés (JSON export és import)
              </h3>
            </div>

            <p className="settings-section__desc">
              Elmentheted a meghallgatott műveket, könyvjelzőket és jegyzeteket
              JSON fájlba, és bármikor vissza is állíthatod őket.
            </p>

            <div className="settings-backup-actions">
              <button
                type="button"
                data-testid="state-export-btn"
                className="salon-btn"
                onClick={handleExportClick}
              >
                <Download size={18} aria-hidden="true" />
                <span>Mentés letöltése (JSON)</span>
              </button>

              <div className="salon-file-upload">
                <label
                  htmlFor={importInputId}
                  className="salon-btn salon-file-upload__label"
                >
                  <Upload size={18} aria-hidden="true" />
                  <span>Mentés betöltése (JSON)</span>
                </label>
                <input
                  id={importInputId}
                  data-testid="state-import-input"
                  type="file"
                  accept="application/json,.json"
                  className="salon-file-upload__input"
                  onChange={handleImportChange}
                />
              </div>
            </div>

            <div
              data-testid="state-import-feedback"
              role="status"
              aria-live="polite"
              data-feedback-kind={importFeedback?.kind ?? 'idle'}
              className={
                importFeedback
                  ? `settings-feedback settings-feedback--${importFeedback.kind}`
                  : 'settings-feedback settings-feedback--idle'
              }
            >
              {importFeedback ? importFeedback.message : ''}
            </div>
          </section>

          <section
            data-testid="youtube-premium-info"
            className="settings-section"
            aria-labelledby="youtube-premium-heading"
          >
            <div className="settings-section__header">
              <Headphones
                size={18}
                aria-hidden="true"
                className="settings-section__icon"
              />
              <h3
                id="youtube-premium-heading"
                className="settings-section__title"
              >
                Reklámmentes hallgatás (YouTube Premium)
              </h3>
            </div>

            <ol className="settings-section__desc settings-premium-list">
              <li>
                A Szalon a normál youtube.com beágyazást használja, de a modern
                böngészők (Chrome, Safari, Firefox) adatvédelmi okból
                elszigetelik a harmadik feles sütiket a beágyazott videóktól,
                ezért jelenhet meg reklám akkor is, ha van YouTube Premiumod.
              </li>
              <li>
                Chrome-ban a címsor bal szélén engedélyezheted a harmadik féltől
                származó sütiket ezen az oldalon. Safariban és minden
                böngészőben pedig a videó alatti „Megnyitás a YouTube-on” és
                „Külső YouTube + szinkron időmérő” gombbal a saját,
                reklámmentes YouTube-fiókodon hallgathatod a zenét az élő
                elemzés mellett.
              </li>
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
