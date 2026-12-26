import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioWaveform, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import {
  LAB_BADGES,
  LAB_QUICK_JUMPS,
  type LabBadgeId,
  type LabExperimentId,
} from '../../data/soundLabContent';
import { labAudioEngine } from '../../services/labAudioEngine';
import {
  useSalonState,
  type OpenWorkInPlayerOptions,
} from '../../state/SalonStateContext';
import { BachCathedralModule } from './BachCathedralModule';
import { BartokMirrorModule } from './BartokMirrorModule';
import { FoundationsModule } from './FoundationsModule';
import { LabHud } from './LabHud';
import { LabMasteryQuiz } from './LabMasteryQuiz';
import { LabVisualBanner } from './LabVisualBanner';
import { MelodyModalModule } from './MelodyModalModule';
import { MythBusterCards } from './MythBusterCards';
import { RhythmTempoModule } from './RhythmTempoModule';
import { StageAndFestiveModule } from './StageAndFestiveModule';
import { NewRepertoireLabModule } from './NewRepertoireLabModule';
import { SpectrumCosmosLabModule } from './SpectrumCosmosLabModule';
import '../../styles/v30-repertoire-lab.css';
import '../../styles/v32-spectrum-cosmos-lab.css';

const ALL_LAB_SECTION_IDS: readonly string[] = LAB_QUICK_JUMPS.map(
  (jump) => jump.id,
);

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
  const {
    labCompletedExperiments: completedExperiments,
    completeLabExperiment,
    openWorkInPlayer,
    requestPauseBackgroundPlayer,
  } = useSalonState();
  const completedRef = useRef<ReadonlySet<LabExperimentId>>(completedExperiments);
  completedRef.current = completedExperiments;

  const [muted, setMuted] = useState<boolean>(() => labAudioEngine.isMuted());
  const mutedRef = useRef<boolean>(muted);
  mutedRef.current = muted;

  const [badgeAnnouncement, setBadgeAnnouncement] = useState<string>('');
  const [collapsedSections, setCollapsedSections] = useState<
    ReadonlySet<string>
  >(() => new Set());

  const unlockedBadges = useMemo(
    () => computeUnlockedBadges(completedExperiments),
    [completedExperiments],
  );

  const allCollapsed = ALL_LAB_SECTION_IDS.every((id) =>
    collapsedSections.has(id),
  );
  const openModulesCount = ALL_LAB_SECTION_IDS.length - collapsedSections.size;

  const toggleSectionCollapse = useCallback((sectionId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }, []);

  const handleToggleAllModules = useCallback(() => {
    setCollapsedSections((prev) => {
      const isCurrentlyAllCollapsed = ALL_LAB_SECTION_IDS.every((id) =>
        prev.has(id),
      );
      return isCurrentlyAllCollapsed ? new Set() : new Set(ALL_LAB_SECTION_IDS);
    });
  }, []);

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

  const handleCompleteExperiment = useCallback(
    (expId: LabExperimentId) => {
      const prev = completedRef.current;
      if (prev.has(expId)) {
        return;
      }

      const next = new Set(prev);
      next.add(expId);
      completedRef.current = next;
      completeLabExperiment(expId);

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
    },
    [completeLabExperiment],
  );

  const handleJumpToSection = useCallback((sectionId: string) => {
    setCollapsedSections((prev) => {
      if (!prev.has(sectionId)) {
        return prev;
      }
      const next = new Set(prev);
      next.delete(sectionId);
      return next;
    });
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

  const handleOpenWorkAt = useCallback(
    (workId: string, options?: OpenWorkInPlayerOptions) => {
      labAudioEngine.stopAll();
      openWorkInPlayer(workId, options);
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
          Itt nincs száraz tankönyv: indulj a kotta alapjaitól, húzd a
          csúszkákat, és <strong>hallgasd meg élőben</strong>, mitől működik
          Bach, Telemann, Vivaldi, Wagner, Ravel, Strauss, Prokofjev,
          Rahmanyinov, Zimmer, Stravinsky, Bartók és Kodály varázslata!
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

      <div className="lab-modules-toolbar">
        <span className="lab-modules-toolbar__summary tabular-nums">
          Nyitva: {openModulesCount} / {ALL_LAB_SECTION_IDS.length} modul
        </span>
        <button
          type="button"
          data-testid="lab-toggle-all-modules"
          className="lab-toggle-all-pill"
          aria-pressed={allCollapsed}
          onClick={handleToggleAllModules}
        >
          {allCollapsed ? (
            <>
              <ChevronsUpDown size={15} aria-hidden="true" />
              <span>Összes kinyitása</span>
            </>
          ) : (
            <>
              <ChevronsDownUp size={15} aria-hidden="true" />
              <span>Összes becsukása</span>
            </>
          )}
        </button>
      </div>

      <div className="lab-modules-stack">
        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-foundations"
            kicker="0. Alapozó műhely"
            caption="Kotta, skálák, hangközök és akkordok hallásból"
            coverWorkId="mozart-ave-verum"
            composerIds={['bach', 'mozart', 'beethoven']}
            isCollapsed={collapsedSections.has('lab-module-foundations')}
          />
          <FoundationsModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            isCollapsed={collapsedSections.has('lab-module-foundations')}
            onToggleCollapse={() =>
              toggleSectionCollapse('lab-module-foundations')
            }
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-bach"
            kicker="1. Barokk orgonaműhely"
            caption="Weimari katedrális: regiszterek, basszus-ostinato és Picardiai zárlat"
            coverWorkId="bach-bwv582"
            composerIds={['bach']}
            isCollapsed={collapsedSections.has('lab-module-bach')}
          />
          <BachCathedralModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWork={handleOpenWork}
            isCollapsed={collapsedSections.has('lab-module-bach')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-bach')}
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-rhythm"
            kicker="2. Idő, tempó és hemiola"
            caption="Karmesteri tempóérzék és 3:2 keresztritmus Mahler és Brahms műveiben"
            coverWorkId="mahler-sym5"
            composerIds={['mahler', 'brahms']}
            isCollapsed={collapsedSections.has('lab-module-rhythm')}
          />
          <RhythmTempoModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenMahlerAdagietto={handleOpenMahlerAdagietto}
            isCollapsed={collapsedSections.has('lab-module-rhythm')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-rhythm')}
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-melody"
            kicker="3. Tématranszformáció és móduszok"
            caption="Egyetlen dallammag száz arca: Liszt weimari műhelye és Brahms e-fríg színe"
            coverWorkId="liszt-sonata-bminor"
            composerIds={['liszt', 'brahms']}
            isCollapsed={collapsedSections.has('lab-module-melody')}
          />
          <MelodyModalModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWork={handleOpenWork}
            isCollapsed={collapsedSections.has('lab-module-melody')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-melody')}
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-bartok"
            kicker="4. Tükör, Fibonacci és térhangzás"
            caption="Bartók Béla bázeli mesterműve: palindrom, inverzió és két szembenálló vonóskar"
            coverWorkId="bartok-sz106"
            composerIds={['bartok']}
            isCollapsed={collapsedSections.has('lab-module-bartok')}
          />
          <BartokMirrorModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWork={handleOpenWork}
            isCollapsed={collapsedSections.has('lab-module-bartok')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-bartok')}
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-stage"
            kicker="5. Ünnep, vihar és operaszínpad"
            caption="Haydn üstdob-humora, Vivaldi viharai, Puccini verizmusa és karácsonyi pastorale"
            coverWorkId="vivaldi-four-seasons"
            composerIds={['haydn', 'vivaldi', 'corelli', 'puccini']}
            isCollapsed={collapsedSections.has('lab-module-stage')}
          />
          <StageAndFestiveModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWorkAt={handleOpenWorkAt}
            isCollapsed={collapsedSections.has('lab-module-stage')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-stage')}
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-repertoire"
            kicker="6. Mesterlabor: ritmusgép és hangszínek"
            caption="Sztravinszkij Tavaszi áldozata, Ravel hangszerelése, Telemann és Kodály cimbalma"
            coverWorkId="stravinsky-sacre"
            composerIds={['stravinsky', 'ravel', 'telemann', 'kodaly']}
            isCollapsed={collapsedSections.has('lab-module-repertoire')}
          />
          <NewRepertoireLabModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWorkAt={handleOpenWorkAt}
            isCollapsed={collapsedSections.has('lab-module-repertoire')}
            onToggleCollapse={() =>
              toggleSectionCollapse('lab-module-repertoire')
            }
          />
        </div>

        <div className="lab-module-visual-shell">
          <LabVisualBanner
            moduleId="lab-module-spectrum"
            kicker="7. Mesterlabor: spektrum, vágy és kozmosz"
            caption="Boléro-felhangok, Trisztán-akkord, Zarathustra napkeltéje, Interstellar és harangok"
            coverWorkId="strauss-zarathustra"
            composerIds={['wagner', 'richard-strauss', 'hans-zimmer', 'rachmaninoff']}
            isCollapsed={collapsedSections.has('lab-module-spectrum')}
          />
          <SpectrumCosmosLabModule
            completedExperiments={completedExperiments}
            onCompleteExperiment={handleCompleteExperiment}
            onBeforePlaySound={handleBeforePlaySound}
            onOpenWorkAt={handleOpenWorkAt}
            isCollapsed={collapsedSections.has('lab-module-spectrum')}
            onToggleCollapse={() => toggleSectionCollapse('lab-module-spectrum')}
          />
        </div>

        <MythBusterCards
          isCollapsed={collapsedSections.has('lab-myths')}
          onToggleCollapse={() => toggleSectionCollapse('lab-myths')}
        />

        <LabMasteryQuiz
          unlockedBadges={unlockedBadges}
          onBeforePlaySound={handleBeforePlaySound}
          isCollapsed={collapsedSections.has('lab-quiz')}
          onToggleCollapse={() => toggleSectionCollapse('lab-quiz')}
        />
      </div>
    </section>
  );
}
