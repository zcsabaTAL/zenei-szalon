import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import type { CloudAuthUser, CloudUserProfileDoc } from '../../cloud/cloudMerge';
import { CloudSyncError, type CloudSyncAdapter } from '../../cloud/cloudService';
import { FOUNDATIONS_CHORDS, LAB_PROGRESS_STORAGE_KEY } from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';

function createMockCloudAdapter(options?: {
  readonly initialUser?: CloudAuthUser | null;
  readonly initialCloudDoc?: CloudUserProfileDoc | null;
  readonly signInUser?: CloudAuthUser;
  readonly signInError?: unknown;
}) {
  let currentUser: CloudAuthUser | null = options?.initialUser ?? null;
  let storedDoc: CloudUserProfileDoc | null = options?.initialCloudDoc ?? null;
  const listeners = new Set<(user: CloudAuthUser | null) => void>();

  const emitAuth = (user: CloudAuthUser | null) => {
    currentUser = user;
    for (const cb of listeners) {
      cb(user);
    }
  };

  const loadUserProfile = vi.fn(async (_uid: string) => storedDoc);
  const saveUserProfile = vi.fn(
    async (_uid: string, docData: CloudUserProfileDoc) => {
      storedDoc = docData;
    },
  );
  const signInWithGoogle = vi.fn(async () => {
    if (options?.signInError) {
      throw options.signInError;
    }
    const nextUser: CloudAuthUser = options?.signInUser ?? {
      uid: 'uid-csalad-1',
      displayName: 'Kovács Mária',
      photoURL: 'https://lh3.googleusercontent.com/a/maria-avatar',
    };
    emitAuth(nextUser);
    return nextUser;
  });
  const signOut = vi.fn(async () => {
    emitAuth(null);
  });

  const adapter: CloudSyncAdapter = {
    subscribeAuthState(cb) {
      listeners.add(cb);
      cb(currentUser);
      return () => {
        listeners.delete(cb);
      };
    },
    signInWithGoogle,
    signOut,
    loadUserProfile,
    saveUserProfile,
  };

  return {
    adapter,
    emitAuth,
    loadUserProfile,
    saveUserProfile,
    signInWithGoogle,
    signOut,
    getStoredDoc: () => storedDoc,
  };
}

describe('Wave 8B: Top-right ProfileMenu, Google Sign-In és Firestore /users/{uid} szinkron', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    labAudioEngine.setMuted(false);
    labAudioEngine.stopAll();
  });

  it('vendég módban mutatja a Súgó gombot, a Profil menüt, a Közérthető magyarázat kapcsolót és a v40 verziót a panelben jeleníti meg (nem a fejlécben), és Escape / külső kattintásra bezárja a panelt', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const user = userEvent.setup();
      const mockCloud = createMockCloudAdapter();
      render(<App cloudAdapter={mockCloud.adapter} />);

      // Wave 16: TopSalonBar keeps ONLY ProfileMenu in the utility corner; layman toggle, theme, settings & version badge live inside ProfileMenu
      expect(screen.queryByTestId('layman-layer-toggle')).not.toBeInTheDocument();
      expect(screen.queryByTestId('theme-toggle')).not.toBeInTheDocument();
      expect(screen.queryByTestId('settings-toggle-btn')).not.toBeInTheDocument();
      expect(screen.queryByTestId('app-version-badge')).not.toBeInTheDocument();

      const trigger = screen.getByTestId('profile-menu-trigger');
      expect(trigger).toHaveTextContent('Profil');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      await user.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const panel = screen.getByTestId('profile-menu-panel');
      expect(panel).toHaveTextContent('Vendég mód (csak ezen az eszközön)');
      expect(within(panel).getByTestId('google-signin-btn')).toHaveTextContent(
        'Bejelentkezés Google-fiókkal',
      );
      expect(within(panel).getByTestId('theme-toggle')).toBeInTheDocument();
      const laymanBtn = within(panel).getByTestId('layman-layer-toggle');
      expect(laymanBtn).toHaveAttribute('aria-pressed', 'false');
      expect(laymanBtn).toHaveTextContent('Közérthető magyarázat');
      expect(laymanBtn).toHaveTextContent('KI');
      await user.click(laymanBtn);
      expect(laymanBtn).toHaveAttribute('aria-pressed', 'true');
      expect(laymanBtn).toHaveTextContent('BE');
      expect(
        within(panel).getByTestId('settings-toggle-btn'),
      ).toBeInTheDocument();
      expect(within(panel).getByTestId('app-version-badge')).toHaveTextContent(
        'Zenei Szalon · v40',
      );

      // Wave 26: Tippek és útmutatók toggle inside ProfileMenu & Súgó moved cleanly into Profile menu and footer (not cluttering TopSalonBar)
      const guidanceBtn = within(panel).getByTestId('profile-guidance-toggle');
      expect(guidanceBtn).toHaveAttribute('aria-pressed', 'true');
      expect(guidanceBtn).toHaveTextContent('BE');
      await user.click(guidanceBtn);
      expect(guidanceBtn).toHaveAttribute('aria-pressed', 'false');
      expect(guidanceBtn).toHaveTextContent('KI');
      await user.click(guidanceBtn);
      expect(guidanceBtn).toHaveAttribute('aria-pressed', 'true');

      expect(
        screen.queryByTestId('top-help-guide-link'),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId('brand-home-btn')).toBeInTheDocument();
      for (const linkTestId of [
        'profile-help-guide-link',
        'footer-help-guide-link',
      ]) {
        const helpLink = screen.getByTestId(linkTestId);
        expect(helpLink).toHaveAttribute(
          'href',
          expect.stringContaining('hasznalati-utmutato.html'),
        );
        expect(helpLink).toHaveAttribute('target', '_blank');
        expect(helpLink).toHaveAttribute('rel', 'noopener noreferrer');
      }

      // Escape closes panel and returns focus to trigger
      await user.keyboard('{Escape}');
      expect(screen.queryByTestId('profile-menu-panel')).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();

      // Reopen and close via outside click
      await user.click(trigger);
      expect(screen.getByTestId('profile-menu-panel')).toBeInTheDocument();
      await user.click(screen.getByRole('heading', { name: 'Zenei Szalon' }));
      expect(screen.queryByTestId('profile-menu-panel')).not.toBeInTheDocument();

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('Google-belépés után veszteségmentesen összefésüli a meghallgatásokat és a Hanglabor-jelvényeket, majd 700ms debounce-szal ment a felhőbe és kijelentkezik', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      // Seed local Sound Lab progress before sign-in
      window.localStorage.setItem(
        LAB_PROGRESS_STORAGE_KEY,
        JSON.stringify(['foundations-staff']),
      );

      const initialCloudDoc: CloudUserProfileDoc = {
        version: 1,
        displayName: 'Kovács Mária',
        photoURL: 'https://lh3.googleusercontent.com/a/maria-avatar',
        theme: 'parchment',
        showLaymanLayer: true,
        listenedWorkIds: ['mahler-sym5'],
        listenedRecordingIds: ['mahler-sym5-orozco'],
        playbackPositions: {},
        labCompletedExperiments: ['bach-layers'],
        updatedAt: '2026-12-22T20:00:00.000Z',
      };

      const mockCloud = createMockCloudAdapter({ initialCloudDoc });
      const user = userEvent.setup();
      render(<App cloudAdapter={mockCloud.adapter} />);

      // Mark Bach as listened locally before sign-in
      const bachCard = screen
        .getAllByTestId('work-card')
        .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
      await user.click(
        within(bachCard).getByTestId('work-card-details-toggle'),
      );
      await user.click(
        within(screen.getByTestId('work-detail-modal')).getByTestId(
          'work-card-listened-toggle',
        ),
      );
      await user.click(screen.getByTestId('work-detail-modal-close'));

      // Open ProfileMenu and click Google Sign-In
      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('google-signin-btn'));

      // Wait for hydration, merge, and synced status
      await waitFor(() => {
        expect(screen.getByTestId('cloud-sync-status')).toHaveTextContent(
          'Felhővel szinkronizálva',
        );
      });

      expect(mockCloud.loadUserProfile).toHaveBeenCalledWith('uid-csalad-1');
      expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(1);

      // Verify cloud doc has exact 12 keys (10 core + 2 optional favorite arrays), zero email, and lossless union of local + cloud
      const savedAfterMerge = mockCloud.getStoredDoc();
      expect(savedAfterMerge).not.toBeNull();
      expect(Object.keys(savedAfterMerge!).sort()).toEqual([
        'displayName',
        'favoriteRecordingIds',
        'favoriteWorkIds',
        'labCompletedExperiments',
        'listenedRecordingIds',
        'listenedWorkIds',
        'photoURL',
        'playbackPositions',
        'showLaymanLayer',
        'theme',
        'updatedAt',
        'version',
      ]);
      expect('email' in savedAfterMerge!).toBe(false);
      expect(savedAfterMerge!.listenedWorkIds).toEqual([
        'bach-bwv582',
        'mahler-sym5',
      ]);
      expect(savedAfterMerge!.labCompletedExperiments).toEqual([
        'foundations-staff',
        'bach-layers',
      ]);

      // Display preferences from cloud applied across devices
      expect(screen.getByTestId('app-shell')).toHaveAttribute(
        'data-theme',
        'parchment',
      );
      expect(screen.getByTestId('layman-layer-toggle')).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      // Trigger avatar img onError -> gracefully switches to initials fallback ('KM')
      const trigger = screen.getByTestId('profile-menu-trigger');
      const avatarImg = trigger.querySelector('img');
      expect(avatarImg).not.toBeNull();
      fireEvent.error(avatarImg!);
      expect(trigger.querySelector('img')).toBeNull();
      expect(trigger).toHaveTextContent('KM');

      // Switch to 5. Hanglabor: merged 2 / 22 progress is immediately visible
      await user.keyboard('{Escape}');
      await user.click(screen.getByTestId('nav-lab'));
      expect(await screen.findByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 2 / 22 kísérlet',
      );

      // Complete another experiment in Sound Lab -> triggers debounced cloud save after 700ms
      fireEvent.change(screen.getByTestId('bach-stretto-slider'), {
        target: { value: '2' },
      });
      expect(screen.getByTestId('lab-progress-count')).toHaveTextContent(
        'Felfedezve: 3 / 22 kísérlet',
      );

      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
      });
      await waitFor(() => {
        expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(2);
      });
      expect(mockCloud.getStoredDoc()!.labCompletedExperiments).toContain(
        'bach-stretto',
      );

      // Theme toggle and SettingsDrawer launch work from inside ProfileMenu
      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('theme-toggle'));
      expect(screen.getByTestId('app-shell')).toHaveAttribute(
        'data-theme',
        'dark-salon',
      );

      await user.click(screen.getByTestId('settings-toggle-btn'));
      expect(screen.getByTestId('settings-drawer')).toBeInTheDocument();
      expect(screen.queryByTestId('profile-menu-panel')).not.toBeInTheDocument();
      await user.click(screen.getByTestId('settings-close-btn'));

      // Sign out returns cleanly to guest mode
      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('google-signout-btn'));

      await waitFor(() => {
        expect(screen.getByTestId('google-signin-btn')).toBeInTheDocument();
      });
      expect(screen.getByTestId('profile-menu-trigger')).toHaveTextContent(
        'Profil',
      );

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('nyugodt magyar hibaüzenetet jelenít meg, ha a felhasználó bezárja a Google bejelentkezési ablakot', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const mockCloud = createMockCloudAdapter({
        signInError: new CloudSyncError(
          'auth/popup-closed-by-user',
          'A bejelentkezést bezártad, maradtál vendég módban.',
        ),
      });
      const user = userEvent.setup();
      render(<App cloudAdapter={mockCloud.adapter} />);

      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('google-signin-btn'));

      const banner = await screen.findByTestId('cloud-error-banner');
      expect(banner).toHaveAttribute('role', 'alert');
      expect(banner).toHaveTextContent(
        'A bejelentkezést bezártad, maradtál vendég módban.',
      );
      expect(screen.getByTestId('google-signin-btn')).not.toBeDisabled();

      // S17-02: closing ProfileMenu clears the stale error banner on next open
      await user.keyboard('{Escape}');
      await user.click(screen.getByTestId('profile-menu-trigger'));
      expect(
        screen.queryByTestId('cloud-error-banner'),
      ).not.toBeInTheDocument();

      // Verify S16-01 classical staff-line polish (Esz4=96, Gesz4=80, B4=64)
      const cMinor = FOUNDATIONS_CHORDS.find((c) => c.id === 'c-minor')!;
      const cDim = FOUNDATIONS_CHORDS.find((c) => c.id === 'c-dim')!;
      const cDom7 = FOUNDATIONS_CHORDS.find((c) => c.id === 'c-dom7')!;
      expect(cMinor.notes.find((n) => n.name === 'Esz4')?.staffY).toBe(96);
      expect(cDim.notes.find((n) => n.name === 'Esz4')?.staffY).toBe(96);
      expect(cDim.notes.find((n) => n.name === 'Gesz4')?.staffY).toBe(80);
      expect(cDom7.notes.find((n) => n.name === 'B4')?.staffY).toBe(64);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('a hibás avatar-fotó utáni photoURL változáskor visszaállítja a képmegjelenítést', async () => {
    const mockCloud = createMockCloudAdapter({
      initialUser: {
        uid: 'uid-avatar-test',
        displayName: 'Szabó Péter',
        photoURL: 'https://example.com/broken.jpg',
      },
    });
    render(<App cloudAdapter={mockCloud.adapter} />);

    await waitFor(() => {
      expect(screen.getByTestId('profile-menu-trigger')).toHaveTextContent(
        'Szabó Péter',
      );
    });

    const trigger = screen.getByTestId('profile-menu-trigger');
    fireEvent.error(trigger.querySelector('img')!);
    expect(trigger.querySelector('img')).toBeNull();
    expect(trigger).toHaveTextContent('SP');

    act(() => {
      mockCloud.emitAuth({
        uid: 'uid-avatar-test',
        displayName: 'Szabó Péter',
        photoURL: 'https://example.com/fixed.jpg',
      });
    });

    await waitFor(() => {
      const updatedImg = screen
        .getByTestId('profile-menu-trigger')
        .querySelector('img');
      expect(updatedImg).not.toBeNull();
      expect(updatedImg).toHaveAttribute(
        'src',
        'https://example.com/fixed.jpg',
      );
    });
  });

  it('C17-01 regresszió: más helyi profilra váltás és új üres profil létrehozása nem írja felül a felhős /users/{uid} dokumentumot', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const initialCloudDoc: CloudUserProfileDoc = {
        version: 1,
        displayName: 'Kovács Mária',
        photoURL: 'https://lh3.googleusercontent.com/a/maria-avatar',
        theme: 'parchment',
        showLaymanLayer: false,
        listenedWorkIds: ['bach-bwv582'],
        listenedRecordingIds: ['bach-bwv582-smits'],
        playbackPositions: {
          'bach-bwv582-smits': {
            workId: 'bach-bwv582',
            recordingId: 'bach-bwv582-smits',
            positionSec: 320,
            durationSec: 761,
            updatedAtIso: '2026-12-22T20:00:00.000Z',
          },
        },
        labCompletedExperiments: ['foundations-staff'],
        updatedAt: '2026-12-22T20:00:00.000Z',
      };

      const mockCloud = createMockCloudAdapter({ initialCloudDoc });
      const user = userEvent.setup();
      render(<App cloudAdapter={mockCloud.adapter} />);

      // Sign in with Google
      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('google-signin-btn'));
      await waitFor(() => {
        expect(screen.getByTestId('cloud-sync-status')).toHaveTextContent(
          'Felhővel szinkronizálva',
        );
      });
      expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(1);

      // Open SettingsDrawer via ProfileMenu and verify S17-03 cloud profile info note
      await user.click(screen.getByTestId('settings-toggle-btn'));
      const drawer = screen.getByTestId('settings-drawer');
      expect(
        within(drawer).getByTestId('settings-cloud-profile-note'),
      ).toHaveTextContent('Kovács Mária');

      // Switch to empty 'edesapa' local profile and create a brand-new empty custom profile
      await user.selectOptions(
        within(drawer).getByTestId('profile-selector'),
        'edesapa',
      );
      await user.click(within(drawer).getByTestId('profile-add-btn'));
      await user.type(within(drawer).getByTestId('profile-name-input'), 'Vendég');
      await user.click(within(drawer).getByTestId('profile-save-btn'));
      await user.click(within(drawer).getByTestId('settings-close-btn'));

      // Wait > 700ms debounce window: cloud doc must NOT be overwritten with empty profile data
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
      });
      expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(1);
      expect(mockCloud.getStoredDoc()!.listenedWorkIds).toEqual(['bach-bwv582']);
      expect(mockCloud.getStoredDoc()!.listenedRecordingIds).toEqual([
        'bach-bwv582-smits',
      ]);
      expect(
        mockCloud.getStoredDoc()!.playbackPositions['bach-bwv582-smits']!
          .positionSec,
      ).toBe(320);

      // Now switch theme while still on 'custom-vendeg': cloud save updates theme while keeping bound profile data intact
      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('theme-toggle'));
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
      });
      await waitFor(() => {
        expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(2);
      });
      expect(mockCloud.getStoredDoc()!.theme).toBe('dark-salon');
      expect(mockCloud.getStoredDoc()!.listenedWorkIds).toEqual(['bach-bwv582']);
      expect(mockCloud.getStoredDoc()!.listenedRecordingIds).toEqual([
        'bach-bwv582-smits',
      ]);
      expect(
        mockCloud.getStoredDoc()!.playbackPositions['bach-bwv582-smits']!
          .positionSec,
      ).toBe(320);

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it('W17-01 és S17-02 regresszió: kijelentkezés előtt kiüríti a függőben lévő mentést, és menübezáráskor törli a hibát / fókusz elhagyásakor záródik', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    try {
      const mockCloud = createMockCloudAdapter({
        initialUser: {
          uid: 'uid-flush-1',
          displayName: 'Tóth Gábor',
          photoURL: null,
        },
      });
      const user = userEvent.setup();
      render(<App cloudAdapter={mockCloud.adapter} />);

      await waitFor(() => {
        expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(1);
      });

      // Mark a work listened (schedules 700ms debounced save) and immediately sign out before 700ms
      const bachCard = screen
        .getAllByTestId('work-card')
        .find((card) => card.getAttribute('data-work-id') === 'bach-bwv582')!;
      await user.click(
        within(bachCard).getByTestId('work-card-details-toggle'),
      );
      await user.click(
        within(screen.getByTestId('work-detail-modal')).getByTestId(
          'work-card-listened-toggle',
        ),
      );
      await user.click(screen.getByTestId('work-detail-modal-close'));

      await user.click(screen.getByTestId('profile-menu-trigger'));
      await user.click(screen.getByTestId('google-signout-btn'));

      await waitFor(() => {
        expect(screen.getByTestId('google-signin-btn')).toBeInTheDocument();
      });

      // Pending change was flushed right before sign-out
      expect(mockCloud.saveUserProfile).toHaveBeenCalledTimes(2);
      expect(mockCloud.getStoredDoc()!.listenedWorkIds).toContain('bach-bwv582');

      // S17-02: moving focus outside ProfileMenu closes the panel
      expect(screen.getByTestId('profile-menu-panel')).toBeInTheDocument();
      act(() => {
        screen.getByTestId('nav-catalog').focus();
      });
      expect(
        screen.queryByTestId('profile-menu-panel'),
      ).not.toBeInTheDocument();

      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });
});
