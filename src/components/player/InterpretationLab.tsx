import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Disc3,
  ExternalLink,
  Headphones,
  Landmark,
  ShieldCheck,
  Sliders,
  Star,
  User,
} from 'lucide-react';
import {
  RECORDING_DOSSIER_KIND_LABELS,
  getRecordingDossier,
} from '../../data/recordingDossiers';
import { TIMING_SOURCE_LABELS } from '../../data/salonCatalog';
import type { ResolvedRecording } from '../../services/structureSync';
import { useSalonState } from '../../state/SalonStateContext';
import type { MusicalWork } from '../../types/musicology';
import { formatTime } from '../../utils/formatTime';
import { InterpretationProportionChart } from './InterpretationProportionChart';

export interface InterpretationLabProps {
  readonly work: MusicalWork;
  readonly recordings: readonly ResolvedRecording[];
  readonly activeRecordingId: string;
  readonly favoriteRecordingId?: string | null;
  readonly activeSectionId?: string | null;
  readonly structureSyncMessage: string;
  readonly showLaymanLayer: boolean;
  readonly isRecordingListened: (recordingId: string) => boolean;
  readonly onSwitchRecording: (recordingId: string) => void;
  readonly onToggleFavoriteRecording?: (recordingId: string) => void;
  readonly onJumpToRecordingSection?: (
    recordingId: string,
    sectionId: string,
  ) => void;
  readonly onToggleRecordingListened: (recordingId: string) => void;
  readonly onOpenPerformer?: (performerId: string) => void;
}

export function InterpretationLab({
  work,
  recordings,
  activeRecordingId,
  favoriteRecordingId = null,
  activeSectionId = null,
  structureSyncMessage,
  showLaymanLayer,
  isRecordingListened,
  onSwitchRecording,
  onToggleFavoriteRecording,
  onJumpToRecordingSection,
  onToggleRecordingListened,
  onOpenPerformer,
}: InterpretationLabProps) {
  const { openKnowledgeGraph } = useSalonState();
  const [dossierOverrides, setDossierOverrides] = useState<
    Readonly<Record<string, boolean>>
  >({});

  useEffect(() => {
    setDossierOverrides({});
  }, [work.id]);

  const handleToggleDossier = (recordingId: string, isActive: boolean) => {
    setDossierOverrides((prev) => {
      const currentExpanded = prev[recordingId] ?? isActive;
      return {
        ...prev,
        [recordingId]: !currentExpanded,
      };
    });
  };

  const handleOpenPerformer = (performerId: string) => {
    if (onOpenPerformer) {
      onOpenPerformer(performerId);
      return;
    }
    openKnowledgeGraph({
      pillarTab: 'performers',
      entityId: performerId,
    });
  };
  return (
    <section
      data-testid="interpretation-lab"
      className="interpretation-lab"
      aria-labelledby="interpretation-lab-heading"
    >
      <header className="interpretation-lab__header">
        <span className="salon-kicker">A/B Interpretációs labor</span>
        <h3
          id="interpretation-lab-heading"
          className="interpretation-lab__title"
        >
          Előadások összehasonlítása ({recordings.length} felvétel)
        </h3>
        <p
          data-testid="player-step-3-cue"
          className="player-step-cue player-step-cue--inline"
        >
          <span className="player-step-cue__badge">3. lépés</span>
          <span className="player-step-cue__text">
            Válassz másik előadót az összehasonlításhoz: a zene ugyanott
            folytatódik
          </span>
        </p>
      </header>

      <div
        data-testid="structure-sync-indicator"
        role="status"
        aria-live="polite"
        className="interpretation-lab__sync-status"
      >
        <ArrowLeftRight
          size={17}
          aria-hidden="true"
          className="interpretation-lab__sync-icon"
        />
        <span>{structureSyncMessage}</span>
      </div>

      {recordings.length >= 2 && (
        <InterpretationProportionChart
          work={work}
          recordings={recordings}
          activeRecordingId={activeRecordingId}
          activeSectionId={activeSectionId}
          onJumpToRecordingSection={(recordingId, sectionId) => {
            if (onJumpToRecordingSection) {
              onJumpToRecordingSection(recordingId, sectionId);
              return;
            }
            onSwitchRecording(recordingId);
          }}
        />
      )}

      <div className="interpretation-lab__recordings">
        {recordings.map((recording) => {
          const isActive = recording.id === activeRecordingId;
          const isFavoriteDefault = recording.id === favoriteRecordingId;
          const listened = isRecordingListened(recording.id);
          const timingLabel = TIMING_SOURCE_LABELS[recording.timingSource];
          const isVerifiedSource =
            recording.timingSource === 'youtube-chapters' ||
            recording.timingSource === 'score-verified';
          const dossier = getRecordingDossier(recording.id);
          const isDossierExpanded = dossierOverrides[recording.id] ?? isActive;
          const dossierPanelId = `recording-dossier-panel-${recording.id}`;

          return (
            <article
              key={recording.id}
              data-testid="recording-option"
              data-recording-id={recording.id}
              data-active={isActive ? 'true' : 'false'}
              className={`recording-card${isActive ? ' recording-card--active' : ''}`}
              onClick={() => onSwitchRecording(recording.id)}
            >
              <div className="recording-card__top">
                <div className="recording-card__badges">
                  <span
                    data-testid="recording-year-badge"
                    className="salon-badge salon-badge--era tabular-nums"
                  >
                    {recording.recordingYear}
                  </span>
                  <span
                    className={`recording-card__timing-badge${
                      isVerifiedSource
                        ? ' recording-card__timing-badge--verified'
                        : ' recording-card__timing-badge--calibrated'
                    }`}
                  >
                    {isVerifiedSource ? (
                      <ShieldCheck size={14} aria-hidden="true" />
                    ) : (
                      <Sliders size={14} aria-hidden="true" />
                    )}
                    <span>{timingLabel}</span>
                  </span>
                  {isFavoriteDefault && (
                    <span
                      data-testid="recording-default-badge"
                      className="recording-card__default-badge"
                    >
                      <Star
                        size={13}
                        aria-hidden="true"
                        className="favorite-star-icon--filled"
                      />
                      <span>Kedvenc alapértelmezett</span>
                    </span>
                  )}
                  {recording.embedRestricted && (
                    <span
                      data-testid="recording-youtube-only-badge"
                      className="recording-card__restricted-badge"
                    >
                      <ExternalLink size={12} aria-hidden="true" />
                      <span>Csak YouTube-on</span>
                    </span>
                  )}
                </div>

                <span className="recording-card__duration tabular-nums">
                  <Clock size={14} aria-hidden="true" />
                  <span>
                    {formatTime(recording.totalDurationSec, {
                      padMinutes: true,
                    })}
                  </span>
                </span>
              </div>

              <h4
                data-testid="recording-performer-name"
                className="recording-card__performer"
              >
                {recording.performerSummary}
              </h4>

              <p className="recording-card__venue">
                {recording.ensembleOrInstrument} · {recording.labelOrVenue}
              </p>

              <p className="recording-card__character">
                {recording.interpretationCharacter}
              </p>

              <p className="recording-card__recommended">
                <strong>Ajánlás:</strong> {recording.recommendedFor}
              </p>

              {dossier && (
                <section
                  data-testid="recording-dossier-box"
                  data-recording-id={recording.id}
                  data-expanded={String(isDossierExpanded)}
                  className="recording-dossier"
                  aria-label={`Előadás-dosszié: ${recording.performerSummary}`}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    data-testid="recording-dossier-toggle"
                    data-recording-id={recording.id}
                    className="recording-dossier__toggle"
                    aria-expanded={isDossierExpanded}
                    aria-controls={dossierPanelId}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleToggleDossier(recording.id, isActive);
                    }}
                  >
                    <span className="recording-dossier__toggle-main">
                      <span className="recording-dossier__toggle-title">
                        <Landmark size={15} aria-hidden="true" />
                        <span>Az előadás története és fogadtatása</span>
                      </span>
                      <span
                        className={`recording-dossier__kind-badge recording-dossier__kind-badge--${dossier.recordingKind}`}
                      >
                        {RECORDING_DOSSIER_KIND_LABELS[dossier.recordingKind]}
                      </span>
                    </span>
                    <span
                      className="recording-dossier__chevron"
                      aria-hidden="true"
                    >
                      {isDossierExpanded ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} />
                      )}
                    </span>
                  </button>

                  {isDossierExpanded && (
                    <div
                      id={dossierPanelId}
                      data-testid="recording-dossier-body"
                      className="recording-dossier__body"
                    >
                      <div className="recording-dossier__meta-row">
                        <span className="recording-dossier__source-pill">
                          {dossier.sourceLabel}
                        </span>
                      </div>

                      <div className="recording-dossier__section">
                        <h5 className="recording-dossier__heading">
                          Alkalom és háttér
                        </h5>
                        <p className="recording-dossier__text">
                          {dossier.occasionAndContext}
                        </p>
                      </div>

                      <div className="recording-dossier__section">
                        <h5 className="recording-dossier__heading">
                          Fogadtatás és értékelés
                        </h5>
                        <p className="recording-dossier__text">
                          {dossier.receptionAndImpact}
                        </p>
                      </div>

                      <div className="recording-dossier__spotlight">
                        <h5 className="recording-dossier__spotlight-heading">
                          <Headphones size={14} aria-hidden="true" />
                          <span>Mire figyelj?</span>
                        </h5>
                        <p className="recording-dossier__spotlight-text">
                          {dossier.listeningSpotlight}
                        </p>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {recording.embedRestricted && (
                <p
                  data-testid="recording-youtube-only-note"
                  className="recording-card__restricted-note"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>
                    Ez a felvétel kiadói korlátozás miatt nem játszható le az
                    alkalmazáson belül, csak közvetlenül a YouTube felületén.
                  </span>
                </p>
              )}

              <div className="recording-card__actions">
                <button
                  type="button"
                  className={`salon-btn${isActive ? ' salon-btn--primary' : ''}`}
                  aria-pressed={isActive}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSwitchRecording(recording.id);
                  }}
                >
                  <Disc3 size={16} aria-hidden="true" />
                  <span>
                    {isActive
                      ? 'Jelenleg ez szól'
                      : 'Hallgatás ezzel az előadóval'}
                  </span>
                </button>

                {onToggleFavoriteRecording && recordings.length >= 2 && (
                  <button
                    type="button"
                    data-testid="recording-default-toggle"
                    data-recording-id={recording.id}
                    className="salon-btn recording-card__default-btn"
                    aria-pressed={isFavoriteDefault}
                    data-active={String(isFavoriteDefault)}
                    onClick={(event) => {
                      event.stopPropagation();
                      onToggleFavoriteRecording(recording.id);
                    }}
                  >
                    <Star
                      size={15}
                      aria-hidden="true"
                      className={
                        isFavoriteDefault
                          ? 'favorite-star-icon--filled'
                          : undefined
                      }
                    />
                    <span>
                      {isFavoriteDefault
                        ? 'Alapértelmezett (visszaállítás)'
                        : 'Legyen ez az alapértelmezett'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="recording-listened-toggle"
                  className="salon-btn recording-card__listened-btn"
                  aria-pressed={listened}
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleRecordingListened(recording.id);
                  }}
                >
                  {listened ? (
                    <>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>Meghallgatva</span>
                    </>
                  ) : (
                    <>
                      <Circle size={16} aria-hidden="true" />
                      <span>Meghallgatva jelölés</span>
                    </>
                  )}
                </button>

                {recording.performerIds[0] && (
                  <button
                    type="button"
                    data-testid="recording-performer-portrait-btn"
                    data-performer-id={recording.performerIds[0]}
                    className="salon-btn recording-card__portrait-btn"
                    onClick={(event) => {
                      event.stopPropagation();
                      const primaryPerformerId = recording.performerIds[0];
                      if (primaryPerformerId) {
                        handleOpenPerformer(primaryPerformerId);
                      }
                    }}
                  >
                    <User size={15} aria-hidden="true" />
                    <span>Előadói portré</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <article
        data-testid="comparison-essay-card"
        className="comparison-essay-card"
        aria-labelledby="comparison-essay-heading"
      >
        <span className="salon-kicker">Összevető interpretációs esszé</span>
        <h4
          id="comparison-essay-heading"
          className="comparison-essay-card__title"
        >
          Előadástörténeti szempontok
        </h4>
        <p className="essay-prose comparison-essay-card__prose">
          {work.comparativeListeningGuide}
        </p>

        {showLaymanLayer && (
          <div
            data-testid="comparison-essay-layman"
            className="comparison-essay-card__layman"
          >
            <div className="comparison-essay-card__layman-header">
              <BookOpen size={16} aria-hidden="true" />
              <span>Közérthető összevető kalauz</span>
            </div>
            <p className="comparison-essay-card__layman-text">
              {work.comparativeListeningGuideLayman}
            </p>
          </div>
        )}
      </article>
    </section>
  );
}
