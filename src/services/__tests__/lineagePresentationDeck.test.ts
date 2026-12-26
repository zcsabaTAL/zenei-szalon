import { describe, expect, it } from 'vitest';
import { LINEAGE_THREADS } from '../../data/lineageThreads';
import { getRelatedVideoById } from '../../data/relatedVideos';
import {
  buildLineagePresentationDeck,
  clampPresentationSlide,
} from '../lineagePresentationDeck';

describe('lineagePresentationDeck: pure slide deck builder for all 12 curated threads', () => {
  it('builds a valid, ordered slide deck for every thread in LINEAGE_THREADS with wrap-around nextThread', () => {
    expect(LINEAGE_THREADS.length).toBeGreaterThanOrEqual(12);

    LINEAGE_THREADS.forEach((thread, index) => {
      const deck = buildLineagePresentationDeck(thread);
      expect(deck.length).toBeGreaterThanOrEqual(thread.steps.length + 2);

      // Strictly sequential 1-indexed slideNumbers and unique slide IDs
      const ids = new Set<string>();
      deck.forEach((slide, slideIdx) => {
        expect(slide.slideNumber).toBe(slideIdx + 1);
        expect(ids.has(slide.id)).toBe(false);
        ids.add(slide.id);
      });

      // Slide 1: Title slide
      const titleSlide = deck[0]!;
      expect(titleSlide.kind).toBe('title');
      if (titleSlide.kind === 'title') {
        expect(titleSlide.threadId).toBe(thread.id);
        expect(titleSlide.title).toBe(thread.title);
        expect(titleSlide.stepCount).toBe(thread.steps.length);
        expect(titleSlide.triptychItems.length).toBeLessThanOrEqual(3);
      }

      // Slides 2 .. N+1: Step slides
      thread.steps.forEach((step, stepIdx) => {
        const stepSlide = deck[stepIdx + 1]!;
        expect(stepSlide.kind).toBe('step');
        if (stepSlide.kind === 'step') {
          expect(stepSlide.step.id).toBe(step.id);
          expect(stepSlide.stepIndex).toBe(stepIdx + 1);
          expect(stepSlide.stepTotal).toBe(thread.steps.length);
        }
      });

      // Conditional comparison slide
      const hasComparison = Boolean(
        thread.comparisonTable && thread.comparisonTable.length > 0,
      );
      const comparisonSlides = deck.filter(
        (slide) => slide.kind === 'comparison',
      );
      expect(comparisonSlides).toHaveLength(hasComparison ? 1 : 0);

      // Conditional videos slide
      const resolvedVideos = (thread.relatedVideoIds ?? [])
        .map((vid) => getRelatedVideoById(vid))
        .filter(Boolean);
      const videosSlides = deck.filter((slide) => slide.kind === 'videos');
      expect(videosSlides).toHaveLength(resolvedVideos.length > 0 ? 1 : 0);

      // Final slide: Summary with unique composers/concepts and wrap-around nextThread
      const summarySlide = deck[deck.length - 1]!;
      expect(summarySlide.kind).toBe('summary');
      if (summarySlide.kind === 'summary') {
        const composerIds = summarySlide.composers.map((c) => c.id);
        expect(new Set(composerIds).size).toBe(composerIds.length);
        const conceptIds = summarySlide.concepts.map((c) => c.id);
        expect(new Set(conceptIds).size).toBe(conceptIds.length);

        const expectedNext =
          LINEAGE_THREADS[(index + 1) % LINEAGE_THREADS.length]!;
        expect(summarySlide.nextThread.id).toBe(expectedNext.id);
        expect(summarySlide.nextThread.title).toBe(expectedNext.title);

        if (thread.scholarlyFootnotes && thread.scholarlyFootnotes.length > 0) {
          expect(summarySlide.scholarlyFootnotes).toEqual(
            thread.scholarlyFootnotes,
          );
        } else {
          expect(summarySlide.scholarlyFootnotes).toBeUndefined();
        }
      }
    });
  });

  it('clamps slide indices safely to 1..totalSlides for all edge inputs', () => {
    expect(clampPresentationSlide(null, 8)).toBe(1);
    expect(clampPresentationSlide(undefined, 8)).toBe(1);
    expect(clampPresentationSlide(Number.NaN, 8)).toBe(1);
    expect(clampPresentationSlide(-5, 8)).toBe(1);
    expect(clampPresentationSlide(0, 8)).toBe(1);
    expect(clampPresentationSlide(1, 8)).toBe(1);
    expect(clampPresentationSlide(3.9, 8)).toBe(3);
    expect(clampPresentationSlide(8, 8)).toBe(8);
    expect(clampPresentationSlide(99, 8)).toBe(8);
    expect(clampPresentationSlide(4, 0)).toBe(1);
  });
});
