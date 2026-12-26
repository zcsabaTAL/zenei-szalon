import {
  LINEAGE_THREADS,
  type LineageComparisonRow,
  type LineageStep,
  type LineageThread,
} from '../data/lineageThreads';
import {
  getRelatedVideoById,
  type RelatedVideoItem,
} from '../data/relatedVideos';
import {
  getComposerById,
  getPerformerById,
  getWorkById,
  getWorkComposerIds,
} from '../data/salonCatalog';
import {
  KNOWLEDGE_NODES,
  LITERATURE_CITATIONS,
} from '../data/salonKnowledgeGraph';
import { getWorkVisualMedia, type WorkVisualMedia } from '../data/visualMedia';
import type {
  ComposerProfile,
  KnowledgeNode,
  LiteratureCitation,
  MusicalWork,
  PerformerProfile,
} from '../types/musicology';

export type LineageSlideKind =
  | 'title'
  | 'step'
  | 'comparison'
  | 'videos'
  | 'summary';

export interface LineageTriptychItem {
  readonly work: MusicalWork;
  readonly media: WorkVisualMedia;
  readonly yearOrPeriod: string;
}

export interface LineageNextThreadSummary {
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly eraSpan: string;
  readonly stepCount: number;
}

interface LineagePresentationSlideBase {
  readonly id: string;
  readonly slideNumber: number;
  readonly label: string;
}

export interface LineageTitleSlide extends LineagePresentationSlideBase {
  readonly kind: 'title';
  readonly threadId: string;
  readonly kicker: string;
  readonly eraSpan: string;
  readonly title: string;
  readonly thesis: string;
  readonly laymanGuide: string;
  readonly stepCount: number;
  readonly triptychItems: readonly LineageTriptychItem[];
}

export interface LineageStepSlide extends LineagePresentationSlideBase {
  readonly kind: 'step';
  readonly step: LineageStep;
  readonly stepIndex: number;
  readonly stepTotal: number;
  readonly work?: MusicalWork;
  readonly workMedia?: WorkVisualMedia;
  readonly composer?: ComposerProfile;
  readonly performer?: PerformerProfile;
  readonly concept?: KnowledgeNode;
  readonly citation?: LiteratureCitation;
}

export interface LineageComparisonSlide extends LineagePresentationSlideBase {
  readonly kind: 'comparison';
  readonly title: string;
  readonly connectionColumnLabel: string;
  readonly rows: readonly LineageComparisonRow[];
}

export interface LineageVideosSlide extends LineagePresentationSlideBase {
  readonly kind: 'videos';
  readonly videos: readonly RelatedVideoItem[];
}

export interface LineageSummarySlide extends LineagePresentationSlideBase {
  readonly kind: 'summary';
  readonly threadId: string;
  readonly title: string;
  readonly composers: readonly ComposerProfile[];
  readonly concepts: readonly KnowledgeNode[];
  readonly scholarlyFootnotes?: readonly string[];
  readonly nextThread: LineageNextThreadSummary;
}

export type LineagePresentationSlide =
  | LineageTitleSlide
  | LineageStepSlide
  | LineageComparisonSlide
  | LineageVideosSlide
  | LineageSummarySlide;

export function clampPresentationSlide(
  rawSlide: number | null | undefined,
  totalSlides: number,
): number {
  const safeTotal =
    Number.isFinite(totalSlides) && Math.floor(totalSlides) >= 1
      ? Math.floor(totalSlides)
      : 1;

  if (typeof rawSlide !== 'number' || !Number.isFinite(rawSlide)) {
    return 1;
  }

  const floored = Math.floor(rawSlide);
  return Math.min(Math.max(1, floored), safeTotal);
}

function resolveNextThread(thread: LineageThread): LineageNextThreadSummary {
  const currentIndex = LINEAGE_THREADS.findIndex(
    (candidate) => candidate.id === thread.id,
  );
  const nextCandidate =
    currentIndex >= 0 && LINEAGE_THREADS.length > 0
      ? LINEAGE_THREADS[(currentIndex + 1) % LINEAGE_THREADS.length]
      : LINEAGE_THREADS[0];

  const resolved = nextCandidate ?? thread;
  return {
    id: resolved.id,
    kicker: resolved.kicker,
    title: resolved.title,
    eraSpan: resolved.eraSpan,
    stepCount: resolved.steps.length,
  };
}

export function buildLineagePresentationDeck(
  thread: LineageThread,
): readonly LineagePresentationSlide[] {
  const slides: LineagePresentationSlide[] = [];

  const seenTriptychWorkIds = new Set<string>();
  const triptychItems: LineageTriptychItem[] = [];
  for (const step of thread.steps) {
    if (triptychItems.length >= 3) {
      break;
    }
    if (!step.workId || seenTriptychWorkIds.has(step.workId)) {
      continue;
    }
    const work = getWorkById(step.workId);
    const media = getWorkVisualMedia(step.workId);
    if (work && media) {
      seenTriptychWorkIds.add(step.workId);
      triptychItems.push({
        work,
        media,
        yearOrPeriod: step.yearOrPeriod,
      });
    }
  }

  slides.push({
    id: `${thread.id}-slide-title`,
    kind: 'title',
    slideNumber: 1,
    label: 'Címlap',
    threadId: thread.id,
    kicker: thread.kicker,
    eraSpan: thread.eraSpan,
    title: thread.title,
    thesis: thread.thesis,
    laymanGuide: thread.laymanGuide,
    stepCount: thread.steps.length,
    triptychItems,
  });

  const uniqueComposerIds = new Set<string>();
  const uniqueComposers: ComposerProfile[] = [];
  const uniqueConceptIds = new Set<string>();
  const uniqueConcepts: KnowledgeNode[] = [];

  const addComposerIfNew = (composerId: string) => {
    if (uniqueComposerIds.has(composerId)) {
      return;
    }
    const profile = getComposerById(composerId);
    if (profile) {
      uniqueComposerIds.add(composerId);
      uniqueComposers.push(profile);
    }
  };

  const stepTotal = thread.steps.length;
  thread.steps.forEach((step, idx) => {
    const work = step.workId ? getWorkById(step.workId) : undefined;
    const workMedia = step.workId ? getWorkVisualMedia(step.workId) : undefined;
    const composer = step.composerId
      ? getComposerById(step.composerId)
      : undefined;
    const performer = step.performerId
      ? getPerformerById(step.performerId)
      : undefined;
    const concept = step.conceptId
      ? KNOWLEDGE_NODES.find((node) => node.id === step.conceptId)
      : undefined;
    const citation = step.citationId
      ? LITERATURE_CITATIONS.find((item) => item.id === step.citationId)
      : undefined;

    if (step.composerId) {
      addComposerIfNew(step.composerId);
      if (work) {
        const workComposerIds = getWorkComposerIds(work);
        if (workComposerIds.includes(step.composerId)) {
          for (const cid of workComposerIds) {
            addComposerIfNew(cid);
          }
        }
      }
    }

    if (concept && !uniqueConceptIds.has(concept.id)) {
      uniqueConceptIds.add(concept.id);
      uniqueConcepts.push(concept);
    }

    const stepIndex = idx + 1;
    const paddedIndex = String(stepIndex).padStart(2, '0');
    slides.push({
      id: `${thread.id}-slide-step-${step.id}`,
      kind: 'step',
      slideNumber: slides.length + 1,
      label: `${paddedIndex}. ${step.title}`,
      step,
      stepIndex,
      stepTotal,
      ...(work ? { work } : {}),
      ...(workMedia ? { workMedia } : {}),
      ...(composer ? { composer } : {}),
      ...(performer ? { performer } : {}),
      ...(concept ? { concept } : {}),
      ...(citation ? { citation } : {}),
    });
  });

  if (thread.comparisonTable && thread.comparisonTable.length > 0) {
    slides.push({
      id: `${thread.id}-slide-comparison`,
      kind: 'comparison',
      slideNumber: slides.length + 1,
      label: 'Összehasonlító táblázat',
      title:
        thread.comparisonTableTitle ??
        'Bach-kapcsolatok a jazzben, a rockban és az elektronikában',
      connectionColumnLabel:
        thread.comparisonConnectionColumnLabel ?? 'Bach-kapcsolat',
      rows: thread.comparisonTable,
    });
  }

  const threadRelatedVideos: RelatedVideoItem[] = (thread.relatedVideoIds ?? [])
    .map((videoId) => getRelatedVideoById(videoId))
    .filter((video): video is RelatedVideoItem => Boolean(video));

  if (threadRelatedVideos.length > 0) {
    slides.push({
      id: `${thread.id}-slide-videos`,
      kind: 'videos',
      slideNumber: slides.length + 1,
      label: 'Kapcsolódó videók',
      videos: threadRelatedVideos,
    });
  }

  const footnotes =
    thread.scholarlyFootnotes && thread.scholarlyFootnotes.length > 0
      ? thread.scholarlyFootnotes
      : undefined;

  slides.push({
    id: `${thread.id}-slide-summary`,
    kind: 'summary',
    slideNumber: slides.length + 1,
    label: 'Összefoglaló',
    threadId: thread.id,
    title: thread.title,
    composers: uniqueComposers,
    concepts: uniqueConcepts,
    ...(footnotes ? { scholarlyFootnotes: footnotes } : {}),
    nextThread: resolveNextThread(thread),
  });

  return slides;
}
