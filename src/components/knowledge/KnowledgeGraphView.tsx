import { useRef, type KeyboardEvent } from 'react';
import {
  BookMarked,
  Compass,
  GitBranch,
  Headphones,
  Network,
  User,
  Users,
} from 'lucide-react';
import { LINEAGE_THREADS } from '../../data/lineageThreads';
import {
  COMPOSERS,
  PERFORMERS,
  SALON_WORKS,
  getWorkById,
} from '../../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../../data/salonKnowledgeGraph';
import {
  useSalonState,
  type KnowledgePillarTab,
} from '../../state/SalonStateContext';
import { ComposersPillar } from './ComposersPillar';
import { ConceptsPillar } from './ConceptsPillar';
import { LineagePillar } from './LineagePillar';
import { LiteraturePillar } from './LiteraturePillar';
import { PerformersPillar } from './PerformersPillar';
import '../../styles/v26-knowledge-editorial.css';

interface PillarTabDefinition {
  readonly id: KnowledgePillarTab;
  readonly testId: string;
  readonly label: string;
  readonly count: number;
}

const PILLAR_TABS: readonly PillarTabDefinition[] = [
  {
    id: 'composers',
    testId: 'pillar-tab-composers',
    label: 'Zeneszerzők',
    count: COMPOSERS.length,
  },
  {
    id: 'concepts',
    testId: 'pillar-tab-concepts',
    label: 'Zenei fogalmak és formák',
    count: KNOWLEDGE_NODES.length,
  },
  {
    id: 'performers',
    testId: 'pillar-tab-performers',
    label: 'Karmesterek és előadók',
    count: PERFORMERS.length,
  },
  {
    id: 'literature',
    testId: 'pillar-tab-literature',
    label: 'Szakirodalom és források',
    count: LITERATURE_CITATIONS.length,
  },
  {
    id: 'lineage',
    testId: 'pillar-tab-lineage',
    label: 'Idővonal és hatásláncok',
    count: LINEAGE_THREADS.length,
  },
];

const KNOWLEDGE_USAGE_CUES: Readonly<Record<KnowledgePillarTab, string>> = {
  composers:
    'Válassz egy zeneszerzőt a fenti portrésávból a teljes életrajz, az alkotói idővonal és a művek megnyitásához.',
  concepts:
    'Szűrd vagy válassz egy zenei fogalmat a fenti fogalomsávból a részletes magyarázat és a kattintható hangzó példák megtekintéséhez.',
  performers:
    'Szűrd szerepkör szerint vagy válassz egy karmestert, előadót a fenti portrésávból a pályakép és a felvételek elindításához.',
  literature:
    'Szűkítsd a listát művek szerint, kattints a szakirodalmi kártyák alatti gombokra, vagy nyisd meg a teljes Könyvtárat a Wikipédia-szócikkekkel és IMSLP partitúrákkal.',
  lineage: `Böngészd időrendben a ${COMPOSERS.length} zeneszerzőt, majd válassz egy kurátori hatásláncot: az érintett mesterek felragyognak az idővonalon, minden állomásról pedig egyetlen kattintással továbbléphetsz a műhöz, portréhoz vagy forráshoz.`,
};

function renderTabIcon(tabId: KnowledgePillarTab) {
  switch (tabId) {
    case 'composers':
      return <User size={18} aria-hidden="true" />;
    case 'concepts':
      return <Network size={18} aria-hidden="true" />;
    case 'performers':
      return <Users size={18} aria-hidden="true" />;
    case 'literature':
      return <BookMarked size={18} aria-hidden="true" />;
    case 'lineage':
      return <GitBranch size={18} aria-hidden="true" />;
  }
}

export function KnowledgeGraphView() {
  const {
    state,
    selectedWorkId,
    selectedRecordingId,
    knowledgeFocus,
    openWorkInPlayer,
    openKnowledgeGraph,
    openLibrary,
  } = useSalonState();

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectedWork = getWorkById(selectedWorkId) ?? SALON_WORKS[0];
  const activeTab = knowledgeFocus.pillarTab;
  const focusedEntityId = knowledgeFocus.entityId ?? null;

  const defaultComposerId =
    selectedWork?.composerId ?? COMPOSERS[0]?.id ?? 'bach';
  const defaultConceptId =
    selectedWork?.knowledgeNodeIds[0] ??
    KNOWLEDGE_NODES[0]?.id ??
    'node-passacaglia-ostinato';
  const defaultPerformerId =
    selectedWork?.recordings[0]?.performerIds[0] ??
    PERFORMERS[0]?.id ??
    'reitze-smits';
  const defaultLineageId =
    LINEAGE_THREADS[0]?.id ?? 'lineage-master-pupil';

  const resolvedComposerId =
    activeTab === 'composers' &&
    focusedEntityId &&
    COMPOSERS.some((composer) => composer.id === focusedEntityId)
      ? focusedEntityId
      : defaultComposerId;

  const resolvedConceptId =
    activeTab === 'concepts' &&
    focusedEntityId &&
    KNOWLEDGE_NODES.some((node) => node.id === focusedEntityId)
      ? focusedEntityId
      : defaultConceptId;

  const resolvedPerformerId =
    activeTab === 'performers' &&
    focusedEntityId &&
    PERFORMERS.some((performer) => performer.id === focusedEntityId)
      ? focusedEntityId
      : defaultPerformerId;

  const resolvedCitationId =
    activeTab === 'literature' &&
    focusedEntityId &&
    LITERATURE_CITATIONS.some((citation) => citation.id === focusedEntityId)
      ? focusedEntityId
      : null;

  const resolvedLineageId =
    activeTab === 'lineage' &&
    focusedEntityId &&
    LINEAGE_THREADS.some((thread) => thread.id === focusedEntityId)
      ? focusedEntityId
      : defaultLineageId;

  const handleSelectTab = (tabId: KnowledgePillarTab) => {
    if (tabId === 'literature') {
      openKnowledgeGraph({ pillarTab: tabId, entityId: '' });
      return;
    }
    const nextDefaultId =
      tabId === 'composers'
        ? defaultComposerId
        : tabId === 'concepts'
          ? defaultConceptId
          : tabId === 'performers'
            ? defaultPerformerId
            : defaultLineageId;
    openKnowledgeGraph({ pillarTab: tabId, entityId: nextDefaultId });
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PILLAR_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + PILLAR_TABS.length) % PILLAR_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PILLAR_TABS.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const nextTab = PILLAR_TABS[nextIndex];
    if (nextTab) {
      handleSelectTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      data-testid="knowledge-graph-view"
      className="knowledge-view"
      aria-labelledby="knowledge-view-heading"
    >
      <header className="knowledge-view__header">
        <div className="knowledge-view__intro">
          <span className="salon-kicker">
            Öt pilléres zenetudományi tudástér
          </span>
          <h2 id="knowledge-view-heading" className="knowledge-view__title">
            Tudásgráf és Szakirodalom
          </h2>
          <p className="knowledge-view__lead">
            Zeneszerzői portrék, formai-harmóniai fogalmak, előadói iskolák,
            ellenőrzött források és zenetörténeti hatásláncok kétirányú
            kapcsolatban a Hallgatóteremmel.
          </p>
        </div>

        {selectedWork && (
          <div className="knowledge-view__active-work">
            <div className="knowledge-view__active-work-meta">
              <span className="knowledge-layer-label">
                Aktív mű a Hallgatóteremben
              </span>
              <strong className="knowledge-view__active-work-title">
                {selectedWork.title}
              </strong>
            </div>
            <button
              type="button"
              className="salon-btn"
              onClick={() => openWorkInPlayer(selectedWork.id)}
            >
              <Headphones size={16} aria-hidden="true" />
              <span>Vissza a Hallgatóterembe</span>
            </button>
          </div>
        )}
      </header>

      <div
        className="knowledge-tabs"
        role="tablist"
        aria-label="Zenetudományi tudáspillérek"
      >
        {PILLAR_TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`knowledge-tab-${tab.id}`}
              type="button"
              role="tab"
              data-testid={tab.testId}
              aria-selected={isSelected}
              aria-controls={`knowledge-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={`knowledge-tab-btn${isSelected ? ' knowledge-tab-btn--active' : ''}`}
              onClick={() => handleSelectTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {renderTabIcon(tab.id)}
              <span>{tab.label}</span>
              <span className="knowledge-tab-btn__count tabular-nums">
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {state.showGuidanceTips && (
        <p
          data-testid="knowledge-usage-cue"
          className="knowledge-usage-cue"
          aria-live="polite"
        >
          <Compass
            size={18}
            aria-hidden="true"
            className="knowledge-usage-cue__icon"
          />
          <span>{KNOWLEDGE_USAGE_CUES[activeTab]}</span>
        </p>
      )}

      <div
        id={`knowledge-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`knowledge-tab-${activeTab}`}
        className="knowledge-tabpanel"
      >
        {activeTab === 'composers' && (
          <ComposersPillar
            selectedComposerId={resolvedComposerId}
            showLaymanLayer={state.showLaymanLayer}
            onSelectComposer={(composerId) =>
              openKnowledgeGraph({
                pillarTab: 'composers',
                entityId: composerId,
              })
            }
            onOpenWork={(workId) => openWorkInPlayer(workId)}
            onOpenConcept={(conceptId) =>
              openKnowledgeGraph({
                pillarTab: 'concepts',
                entityId: conceptId,
              })
            }
            onOpenLiterature={(citationId) =>
              openKnowledgeGraph({
                pillarTab: 'literature',
                entityId: citationId,
              })
            }
          />
        )}

        {activeTab === 'concepts' && (
          <ConceptsPillar
            selectedConceptId={resolvedConceptId}
            showLaymanLayer={state.showLaymanLayer}
            selectedRecordingId={selectedRecordingId}
            listenerState={state}
            onSelectConcept={(conceptId) =>
              openKnowledgeGraph({
                pillarTab: 'concepts',
                entityId: conceptId,
              })
            }
            onOpenWork={(workId, options) => openWorkInPlayer(workId, options)}
            onOpenLiterature={(citationId) =>
              openKnowledgeGraph({
                pillarTab: 'literature',
                entityId: citationId,
              })
            }
          />
        )}

        {activeTab === 'performers' && (
          <PerformersPillar
            selectedPerformerId={resolvedPerformerId}
            showLaymanLayer={state.showLaymanLayer}
            onSelectPerformer={(performerId) =>
              openKnowledgeGraph({
                pillarTab: 'performers',
                entityId: performerId,
              })
            }
            onOpenRecording={(workId, recordingId) =>
              openWorkInPlayer(workId, { recordingId })
            }
          />
        )}

        {activeTab === 'literature' && (
          <LiteraturePillar
            focusedCitationId={resolvedCitationId}
            showLaymanLayer={state.showLaymanLayer}
            onSelectCitation={(citationId) =>
              openKnowledgeGraph({
                pillarTab: 'literature',
                entityId: citationId,
              })
            }
            onOpenWork={(workId) => openWorkInPlayer(workId)}
            onOpenConcept={(conceptId) =>
              openKnowledgeGraph({
                pillarTab: 'concepts',
                entityId: conceptId,
              })
            }
            onOpenLibrary={() => openLibrary()}
            onOpenPortals={() =>
              openLibrary({
                shelf: 'portals',
                query: '',
              })
            }
          />
        )}

        {activeTab === 'lineage' && (
          <LineagePillar
            activeThreadId={resolvedLineageId}
            presentationSlide={knowledgeFocus.presentationSlide ?? null}
            showLaymanLayer={state.showLaymanLayer}
            onSelectThread={(threadId) =>
              openKnowledgeGraph({
                pillarTab: 'lineage',
                entityId: threadId,
              })
            }
            onSetPresentationSlide={(slide, threadId) =>
              openKnowledgeGraph({
                pillarTab: 'lineage',
                entityId: threadId ?? resolvedLineageId,
                presentationSlide: slide,
              })
            }
            onOpenComposer={(composerId) =>
              openKnowledgeGraph({
                pillarTab: 'composers',
                entityId: composerId,
              })
            }
            onOpenPerformer={(performerId) =>
              openKnowledgeGraph({
                pillarTab: 'performers',
                entityId: performerId,
              })
            }
            onOpenWork={(workId, options) => openWorkInPlayer(workId, options)}
            onOpenConcept={(conceptId) =>
              openKnowledgeGraph({
                pillarTab: 'concepts',
                entityId: conceptId,
              })
            }
            onOpenCitation={(citationId) =>
              openKnowledgeGraph({
                pillarTab: 'literature',
                entityId: citationId,
              })
            }
          />
        )}
      </div>
    </section>
  );
}
