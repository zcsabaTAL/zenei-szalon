import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioWaveform } from 'lucide-react';
import {
  ALL_LAB_EXPERIMENTS,
  LAB_BADGES,
  LAB_PROGRESS_STORAGE_KEY,
  type LabBadgeId,
  type LabExperimentId,
} from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import { useSalonState } from '../../state/SalonStateContext';
import { BachCathedralModule } from './BachCathedralModule';
import { BartokMirrorModule } from './BartokMirrorModule';
import { FoundationsModule } from './FoundationsModule';
import { LabHud } from './LabHud';
import { LabMasteryQuiz } from './LabMasteryQuiz';
import { MelodyModalModule } from './MelodyModalModule';
import { MythBusterCards } from './MythBusterCards';
import { RhythmTempoModule } from './RhythmTempoModule';

const VALID_EXPERIMENT_SET = new Set<string>(ALL_LAB_EXPERIMENTS);

function loadCompletedExperiments(): ReadonlySet<LabExperimentId> {
  if (typeof window === 'undefined') {
    return new Set();
  }
  try {
    const raw = window.localStorage.getItem(LAB_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return new Set();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return new Set();
    }
    const valid = parsed.filter(
      (item): item is LabExperimentId =>
        typeof item === 'string' && VALID_EXPERIMENT_SET.has(item),
    );
    return new Set(valid);
  } catch {
    return new Set();
  }
}

function saveCompletedExperiments(completed: ReadonlySet<LabExperimentId>): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(
      LAB_PROGRESS_STORAGE_KEY,
      JSON.stringify(Array.from(completed)),
    );
  } catch {
    // Ignore storage quota or private-mode errors safely.
  }
}

function computeUnlockedBadges(
  completed: ReadonlySet<LabExperimentId>,
): ReadonlySet<LabBadgeId> {
  const unlocked = new Set<LabBadgeId>();
  for (const badge of LAB_BADGES) {
    if (badge.requiredExperiments.every((expId) => completed.has(expId))) {
      unlocked.add(badge.id);
    }
  }
  return unlocked;
}

export function SoundLabView() {
  const { openWorkInPlayer, requestPauseBackgroundPlayer } = useSalonState();
  const [completedExperiments, setCompletedExperiments] = useState<
    ReadonlySet<LabExperimentId>
  >(() => loadCompletedExperiments());
  const completedRef = useRef<ReadonlySet<LabExperimentId>>(completedExperiments);
  completedRef.current = completedExperiments;

  const [muted, setMuted] = useState<boolean>(() => labAudioEngine.isMuted());
  const mutedRef = useRef<boolean>(muted);
  mutedRef.current = muted;

  const [badgeAnnouncement, setBadgeAnnouncement] = useState<string>('');

  const unlockedBadges = useMemo(
    () => computeUnlockedBadges(completedExperiments),
    [completedExperiments],
  );

  // Clean up any scheduled Web Audio sounds when leaving Sound Lab
  useEffect(() => {
    return () => {
      labAudioEngine.stopAll();
    };
  }, []);

  const handleToggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    labAudioEngine.setMuted(next);
  }, []);

  const handleBeforePlaySound = useCallback(() => {
    requestPauseBackgroundPlayer();
  }, [requestPauseBackgroundPlayer]);

  const handleCompleteExperiment = useCallback((expId: LabExperimentId) => {
    const prev = completedRef.current;
    if (prev.has(expId)) {
      return;
    }

    const next = new Set(prev);
    next.add(expId);
    completedRef.current = next;
    setCompletedExperiments(next);
    saveCompletedExperiments(next);

    const prevBadges = computeUnlockedBadges(prev);
    const nextBadges = computeUnlockedBadges(next);
    let newlyUnlockedLabel: string | null = null;
    for (const badge of LAB_BADGES) {
      if (nextBadges.has(badge.id) && !prevBadges.has(badge.id)) {
        newlyUnlockedLabel = badge.label;
      }
    }
    if (newlyUnlockedLabel) {
      setBadgeAnnouncement(`Új jelvény feloldva: ${newlyUnlockedLabel}!`);
      labAudioEngine.playFeedbackChime('badge');
    }
  }, []);

  const handleJumpToSection = useCallback((sectionId: string) => {
    if (typeof document === 'undefined') {
      return;
    }
    const target = document.getElementById(sectionId);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenWork = useCallback(
    (workId: string) => {
      labAudioEngine.stopAll();
      openWorkInPlayer(workId);
    },
    [openWorkInPlayer],
  );

  const handleOpenMahlerAdagietto = useCallback(() => {
    labAudioEngine.stopAll();
    openWorkInPlayer('mahler-sym5', {
      recordingId: 'mahler-sym5-orozco',
      seekSec: 2779,
    });
  }, [openWorkInPlayer]);

  return (
    <section
      data-testid="sound-lab-view"
      className="lab-view"
      aria-labelledby="sound-lab-heading"
    >
      <header className="lab-hero">
        <div className="lab-hero__badge">
          <AudioWaveform size={16} aria-hidden="true" />
          <span>Interaktív Web Audio + SVG Okoslabor</span>
        </div>
        <h2 id="sound-lab-heading" className="lab-hero__title">
          Hanglabor: próbáld ki, hogyan épül fel a zene!
        </h2>
        <p className="lab-micro-text lab-hero__lead">
          Itt nincs száraz tankönyv: indulj a kotta és az akkordok alapjaitól,
          húzd a csúszkákat, és <strong>hallgasd meg élőben</strong>, mitől
          működik Bach, Mahler, Brahms, Liszt és Bartók varázslata!
        </p>
      </header>

      <LabHud
        completedExperiments={completedExperiments}
        unlockedBadges={unlockedBadges}
        muted={muted}
        onToggleMute={handleToggleMute}
        onJumpToSection={handleJumpToSection}
      />

      {badgeAnnouncement && (
        <p
          data-testid="lab-badge-announcement"
          role="status"
          aria-live="polite"
          className="lab-announcement"
        >
          {badgeAnnouncement}
        </p>
      )}

      <div className="lab-modules-stack">
        <FoundationsModule
          completedExperiments={completedExperiments}
          onCompleteExperiment={handleCompleteExperiment}
          onBeforePlaySound={handleBeforePlaySound}
        />

        <BachCathedralModule
          completedExperiments={completedExperiments}
          onCompleteExperiment={handleCompleteExperiment}
          onBeforePlaySound={handleBeforePlaySound}
          onOpenWork={handleOpenWork}
        />

        <RhythmTempoModule
          completedExperiments={completedExperiments}
          onCompleteExperiment={handleCompleteExperiment}
          onBeforePlaySound={handleBeforePlaySound}
          onOpenMahlerAdagietto={handleOpenMahlerAdagietto}
        />

        <MelodyModalModule
          completedExperiments={completedExperiments}
          onCompleteExperiment={handleCompleteExperiment}
          onBeforePlaySound={handleBeforePlaySound}
          onOpenWork={handleOpenWork}
        />

        <BartokMirrorModule
          completedExperiments={completedExperiments}
          onCompleteExperiment={handleCompleteExperiment}
          onBeforePlaySound={handleBeforePlaySound}
          onOpenWork={handleOpenWork}
        />

        <MythBusterCards />

        <LabMasteryQuiz
          unlockedBadges={unlockedBadges}
          onBeforePlaySound={handleBeforePlaySound}
        />
      </div>
    </section>
  );
}
