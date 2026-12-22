import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CITATION_SOURCE_LINKS,
  CONCEPT_WIKIPEDIA_LINKS,
  IMSLP_SCORE_ITEMS,
  JOURNAL_LIBRARY_ITEMS,
  LIBRARY_SOURCES,
  MONOGRAPH_LIBRARY_ITEMS,
  WIKIPEDIA_LIBRARY_ITEMS,
  getWorkExternalSources,
} from '../librarySources';
import {
  ALL_LAB_EXPERIMENTS,
  FOUNDATIONS_CHORDS,
  FOUNDATIONS_SCALES,
  FOUNDATIONS_STAFF_NOTES,
  LAB_BADGES,
  LAB_QUIZ_QUESTIONS,
  MODAL_SCALES,
  MYTH_CARDS,
} from '../soundLabContent';
import {
  COMPOSERS,
  PERFORMERS,
  SALON_WORKS,
  getComposerById,
  getPerformerById,
  getRecordingById,
  getWorkById,
} from '../salonCatalog';
import {
  KNOWLEDGE_EDGES,
  KNOWLEDGE_NODES,
  KNOWLEDGE_PILLARS,
  LITERATURE_CITATIONS,
  getCitationsForWork,
  getEdgesForWork,
  getNodesByPillar,
  getNodesForWork,
} from '../salonKnowledgeGraph';
import { validateSectionTimingsForWork } from '../../services/structureSync';
import {
  formatMinutesHu,
  formatTime,
  formatTimeRange,
  parseTimeInput,
} from '../../utils/formatTime';
import {
  buildYoutubeEmbedUrl,
  buildYoutubeWatchUrl,
  extractYoutubeVideoId,
  isValidYoutubeVideoId,
} from '../../utils/youtubeLinks';

const FORBIDDEN_DASH_PATTERN = /[\u2013\u2014]/;
const FABRICATED_PAGE_PATTERN = /\b(p\.|pp\.|oldal|o\.)\s*\d+/i;

describe('Salon catalog and 4-pillar knowledge graph integrity', () => {
  it('contains the exact 6 verified canonical works with dual-layer musicological and layman texts', () => {
    expect(SALON_WORKS.map((w) => w.id)).toEqual([
      'bach-bwv582',
      'beethoven-sym7',
      'liszt-sonata-bminor',
      'brahms-sym4',
      'mahler-sym5',
      'bartok-sz106',
    ]);

    for (const composer of COMPOSERS) {
      expect(composer.portraitSummary.length).toBeGreaterThan(50);
      expect(composer.laymanSummary.length).toBeGreaterThan(50);
    }

    for (const performer of PERFORMERS) {
      expect(performer.artisticProfile.length).toBeGreaterThan(40);
      expect(performer.laymanProfile.length).toBeGreaterThan(40);
    }

    for (const work of SALON_WORKS) {
      expect(getWorkById(work.id)).toBe(work);
      expect(getComposerById(work.composerId)).toBeDefined();
      expect(work.synopsisMusicological.length).toBeGreaterThan(150);
      expect(work.synopsisLayman.length).toBeGreaterThan(100);
      expect(work.comparativeListeningGuide.length).toBeGreaterThan(80);
      expect(work.comparativeListeningGuideLayman.length).toBeGreaterThan(80);
      expect(work.formalSections.length).toBeGreaterThanOrEqual(2);
      expect(work.recordings.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('validates all 14 verified YouTube recordings (11 embeddable + 3 embedRestricted) and exact section timings', () => {
    const expectedRecordings: Record<
      string,
      { videoId: string; durationSec: number; embedRestricted: boolean }
    > = {
      'bach-bwv582-smits': {
        videoId: 'zzBXZ__LN_M',
        durationSec: 761,
        embedRestricted: false,
      },
      'bach-bwv582-goode': {
        videoId: 'BVGHaffwJJs',
        durationSec: 793,
        embedRestricted: false,
      },
      'beethoven-sym7-kleiber': {
        videoId: 'QYVHvaFI6LM',
        durationSec: 2317,
        embedRestricted: false,
      },
      'beethoven-sym7-haitink': {
        videoId: 'Rd0HnxWm5CY',
        durationSec: 2511,
        embedRestricted: false,
      },
      'beethoven-sym7-orozco': {
        videoId: 'fWGCB81TFPQ',
        durationSec: 2708,
        embedRestricted: false,
      },
      'liszt-s178-horowitz': {
        videoId: 'B4IXh4m7Jmg',
        durationSec: 1624,
        embedRestricted: false,
      },
      'liszt-s178-gilels': {
        videoId: 'ONVU-AWtWEo',
        durationSec: 1798,
        embedRestricted: false,
      },
      'liszt-s178-arrau': {
        videoId: 'y-qPD33JGns',
        durationSec: 1942,
        embedRestricted: true,
      },
      'brahms-sym4-orozco': {
        videoId: 'o69YVL_XKJo',
        durationSec: 2625,
        embedRestricted: false,
      },
      'brahms-sym4-rattle': {
        videoId: 'VqeqZXlbfhU',
        durationSec: 2548,
        embedRestricted: true,
      },
      'mahler-sym5-orozco': {
        videoId: 'fEGNNuEM3Fc',
        durationSec: 4598,
        embedRestricted: false,
      },
      'mahler-sym5-rattle': {
        videoId: 'mVjHOp2SFfU',
        durationSec: 4144,
        embedRestricted: true,
      },
      'bartok-sz106-reiner': {
        videoId: 'QElT9KD4uX8',
        durationSec: 1680,
        embedRestricted: false,
      },
      'bartok-sz106-petrenko': {
        videoId: '2EsNGS9vYe8',
        durationSec: 2054,
        embedRestricted: false,
      },
    };

    const seenRecordingIds = new Set<string>();
    let embeddableCount = 0;
    let restrictedCount = 0;

    for (const work of SALON_WORKS) {
      for (const recording of work.recordings) {
        expect(seenRecordingIds.has(recording.id)).toBe(false);
        seenRecordingIds.add(recording.id);

        const expected = expectedRecordings[recording.id];
        expect(expected).toBeDefined();
        expect(recording.youtubeVideoId).toBe(expected?.videoId);
        expect(recording.totalDurationSec).toBe(expected?.durationSec);
        expect(isValidYoutubeVideoId(recording.youtubeVideoId)).toBe(true);
        expect(recording.embedRestricted).toBe(expected?.embedRestricted);
        expect(recording.embedVerified).toBe(!expected?.embedRestricted);
        expect(recording.timingSource).toBe('youtube-chapters');

        if (recording.embedRestricted) {
          restrictedCount += 1;
        } else {
          embeddableCount += 1;
        }

        for (const performerId of recording.performerIds) {
          expect(getPerformerById(performerId)).toBeDefined();
        }

        const validation = validateSectionTimingsForWork(
          work,
          recording.sectionTimings,
          recording.totalDurationSec,
        );
        expect(validation).toEqual({ valid: true });
        expect(getRecordingById(recording.id)?.recording).toBe(recording);
      }
    }

    expect(seenRecordingIds.size).toBe(14);
    expect(embeddableCount).toBe(11);
    expect(restrictedCount).toBe(3);
  });

  it('maintains 100% referential integrity across the 4-pillar knowledge graph and 16 bibliography citations', () => {
    expect(KNOWLEDGE_PILLARS).toHaveLength(4);
    expect(KNOWLEDGE_PILLARS.map((p) => p.id)).toEqual([
      'form-architecture',
      'harmony-tonality',
      'performance-practice',
      'historical-context',
    ]);

    expect(KNOWLEDGE_NODES).toHaveLength(28);
    expect(getNodesByPillar('form-architecture')).toHaveLength(9);
    expect(getNodesByPillar('harmony-tonality')).toHaveLength(7);
    expect(getNodesByPillar('performance-practice')).toHaveLength(6);
    expect(getNodesByPillar('historical-context')).toHaveLength(6);

    for (const pillar of KNOWLEDGE_PILLARS) {
      expect(getNodesByPillar(pillar.id).length).toBeGreaterThanOrEqual(6);
    }

    expect(LITERATURE_CITATIONS).toHaveLength(16);
    expect(LITERATURE_CITATIONS.map((c) => c.id)).toEqual([
      'lendvai-1955',
      'kroo-1980',
      'somfai-1996',
      'rosen-1977',
      'harnoncourt-1989',
      'williams-2003',
      'kovacs-2013',
      'stauffer-2024',
      'repp-1990',
      'hamburger-1986',
      'walker-1989',
      'frisch-2003',
      'adorno-1960',
      'merrick-2011',
      'loges-2012',
      'zychowicz-2011',
    ]);

    const workIds = new Set(SALON_WORKS.map((w) => w.id));
    const sectionIds = new Set(
      SALON_WORKS.flatMap((w) => w.formalSections.map((s) => s.id)),
    );
    const nodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));
    const citationIds = new Set(LITERATURE_CITATIONS.map((c) => c.id));

    for (const citation of LITERATURE_CITATIONS) {
      expect(citation.laymanSummary.length).toBeGreaterThan(40);
      expect(citation.relatedConceptIds.length).toBeGreaterThan(0);
      expect(FABRICATED_PAGE_PATTERN.test(citation.formattedCitation)).toBe(
        false,
      );
      expect(FABRICATED_PAGE_PATTERN.test(citation.relevanceSummary)).toBe(
        false,
      );
      expect(FABRICATED_PAGE_PATTERN.test(citation.laymanSummary)).toBe(false);
      for (const workId of citation.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const conceptId of citation.relatedConceptIds) {
        expect(nodeIds.has(conceptId)).toBe(true);
      }
    }

    for (const node of KNOWLEDGE_NODES) {
      for (const workId of node.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const sectionId of node.relatedSectionIds) {
        expect(sectionIds.has(sectionId)).toBe(true);
      }
      for (const citationId of node.citationIds) {
        expect(citationIds.has(citationId)).toBe(true);
      }
    }

    for (const work of SALON_WORKS) {
      expect(getNodesForWork(work.id).length).toBeGreaterThan(0);
      expect(getEdgesForWork(work.id).length).toBeGreaterThan(0);
      expect(getCitationsForWork(work.id).length).toBeGreaterThan(0);

      for (const nodeId of work.knowledgeNodeIds) {
        expect(nodeIds.has(nodeId)).toBe(true);
      }
      for (const citationId of work.citationIds) {
        expect(citationIds.has(citationId)).toBe(true);
      }
      for (const section of work.formalSections) {
        for (const conceptId of section.relatedConceptIds) {
          expect(nodeIds.has(conceptId)).toBe(true);
        }
      }
    }

    expect(getWorkById('bartok-sz106')?.citationIds).toContain('kovacs-2013');
    expect(getWorkById('bach-bwv582')?.citationIds).toContain('stauffer-2024');
    expect(getWorkById('beethoven-sym7')?.citationIds).toContain('repp-1990');
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'hamburger-1986',
    );
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'walker-1989',
    );
    expect(getWorkById('liszt-sonata-bminor')?.citationIds).toContain(
      'merrick-2011',
    );
    expect(getWorkById('brahms-sym4')?.citationIds).toContain('frisch-2003');
    expect(getWorkById('brahms-sym4')?.citationIds).toContain('loges-2012');
    expect(getWorkById('mahler-sym5')?.citationIds).toContain('adorno-1960');
    expect(getWorkById('mahler-sym5')?.citationIds).toContain('zychowicz-2011');

    for (const section of getWorkById('mahler-sym5')!.formalSections) {
      expect(section.listeningFocus.length).toBeGreaterThanOrEqual(5);
    }

    for (const edge of KNOWLEDGE_EDGES) {
      expect(workIds.has(edge.sourceWorkId)).toBe(true);
      expect(workIds.has(edge.targetWorkId)).toBe(true);
      expect(nodeIds.has(edge.bridgeNodeId)).toBe(true);
    }
  });

  it('enforces strict bidirectional citation symmetry for works and knowledge nodes', () => {
    const citationsById = new Map(
      LITERATURE_CITATIONS.map((citation) => [citation.id, citation]),
    );
    const worksById = new Map(SALON_WORKS.map((work) => [work.id, work]));
    const nodesById = new Map(KNOWLEDGE_NODES.map((node) => [node.id, node]));

    for (const work of SALON_WORKS) {
      for (const citationId of work.citationIds) {
        const citation = citationsById.get(citationId);
        expect(citation).toBeDefined();
        expect(citation?.relatedWorkIds).toContain(work.id);
      }
    }

    for (const citation of LITERATURE_CITATIONS) {
      for (const workId of citation.relatedWorkIds) {
        const work = worksById.get(workId);
        expect(work).toBeDefined();
        expect(work?.citationIds).toContain(citation.id);
      }
    }

    for (const node of KNOWLEDGE_NODES) {
      for (const citationId of node.citationIds) {
        const citation = citationsById.get(citationId);
        expect(citation).toBeDefined();
        expect(citation?.relatedConceptIds).toContain(node.id);
      }
    }

    for (const citation of LITERATURE_CITATIONS) {
      for (const conceptId of citation.relatedConceptIds) {
        const node = nodesById.get(conceptId);
        expect(node).toBeDefined();
        expect(node?.citationIds).toContain(citation.id);
      }
    }

    // Strict bidirectional symmetry between works and knowledge nodes
    for (const node of KNOWLEDGE_NODES) {
      for (const workId of node.relatedWorkIds) {
        const work = worksById.get(workId);
        expect(work).toBeDefined();
        expect(work?.knowledgeNodeIds).toContain(node.id);
      }
    }

    for (const work of SALON_WORKS) {
      for (const nodeId of work.knowledgeNodeIds) {
        const node = nodesById.get(nodeId);
        expect(node).toBeDefined();
        expect(node?.relatedWorkIds).toContain(work.id);
      }
    }
  });

  it('validates Wave 7 LIBRARY_SOURCES and CONCEPT_WIKIPEDIA_LINKS integrity (6 journals, 10 monographs, 28 Wikipedia, 6 IMSLP scores, 28 concepts)', () => {
    expect(JOURNAL_LIBRARY_ITEMS).toHaveLength(6);
    expect(MONOGRAPH_LIBRARY_ITEMS).toHaveLength(10);
    expect(WIKIPEDIA_LIBRARY_ITEMS).toHaveLength(28);
    expect(IMSLP_SCORE_ITEMS).toHaveLength(6);
    expect(LIBRARY_SOURCES).toHaveLength(50);

    const workIds = new Set(SALON_WORKS.map((w) => w.id));
    const composerIds = new Set(COMPOSERS.map((c) => c.id));
    const performerIds = new Set(PERFORMERS.map((p) => p.id));
    const nodeIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));
    const seenLibraryIds = new Set<string>();

    const allowedUrlPattern =
      /^https:\/\/(doi\.org\/10\.|real-j\.mtak\.hu\/|magyarzene\.eu\/|search\.worldcat\.org\/search\?q=|(en|hu|nl)\.wikipedia\.org\/wiki\/|imslp\.org\/wiki\/)/;

    for (const item of LIBRARY_SOURCES) {
      expect(seenLibraryIds.has(item.id)).toBe(false);
      seenLibraryIds.add(item.id);
      expect(item.externalLinks.length).toBeGreaterThan(0);

      for (const link of item.externalLinks) {
        expect(link.url).toMatch(allowedUrlPattern);
        expect(link.url.toLowerCase()).not.toContain('fanfare');
      }

      if (item.relatedComposerId) {
        expect(composerIds.has(item.relatedComposerId)).toBe(true);
      }
      if (item.relatedPerformerId) {
        expect(performerIds.has(item.relatedPerformerId)).toBe(true);
      }
      for (const workId of item.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
      }
      for (const conceptId of item.relatedConceptIds) {
        expect(nodeIds.has(conceptId)).toBe(true);
      }
    }

    // Verify all 28 concepts have verified Wikipedia links and no orphan keys exist
    const conceptLinkKeys = Object.keys(CONCEPT_WIKIPEDIA_LINKS);
    expect(conceptLinkKeys).toHaveLength(28);
    for (const node of KNOWLEDGE_NODES) {
      const links = CONCEPT_WIKIPEDIA_LINKS[node.id];
      expect(links).toBeDefined();
      expect(links!.length).toBeGreaterThanOrEqual(1);
      for (const link of links!) {
        expect(link.url).toMatch(/^https:\/\/(en|hu)\.wikipedia\.org\/wiki\//);
      }
    }
    for (const key of conceptLinkKeys) {
      expect(nodeIds.has(key)).toBe(true);
    }

    // Verify every work has EN Wikipedia + IMSLP links (and 4 works have HU Wikipedia)
    for (const work of SALON_WORKS) {
      const workSources = getWorkExternalSources(work.id);
      expect(workSources.some((l) => l.kind === 'wikipedia-en')).toBe(true);
      expect(workSources.some((l) => l.kind === 'imslp')).toBe(true);
    }

    // Verify all 6 composers have verified HU Wikipedia URLs
    for (const composer of COMPOSERS) {
      expect(composer.wikipediaHuUrl).toMatch(
        /^https:\/\/hu\.wikipedia\.org\/wiki\//,
      );
    }

    // Verify exact 7 performers with HU Wikipedia URLs
    const performersWithHu = PERFORMERS.filter((p) => Boolean(p.wikipediaHuUrl));
    expect(performersWithHu).toHaveLength(7);
    for (const performer of performersWithHu) {
      expect(performer.wikipediaHuUrl).toMatch(
        /^https:\/\/hu\.wikipedia\.org\/wiki\//,
      );
    }

    // Verify every citation has external links
    for (const citation of LITERATURE_CITATIONS) {
      expect(CITATION_SOURCE_LINKS[citation.id]?.length).toBeGreaterThan(0);
    }

    // Verify exact Hungarian Wikipedia absences (no guessed HU links)
    const bachWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-work-bach-bwv582',
    );
    const mahlerWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-work-mahler-sym5',
    );
    const warWiki = WIKIPEDIA_LIBRARY_ITEMS.find(
      (i) => i.id === 'wiki-concept-war-of-the-romantics',
    );
    expect(bachWiki?.externalLinks).toHaveLength(1);
    expect(mahlerWiki?.externalLinks).toHaveLength(1);
    expect(warWiki?.externalLinks).toHaveLength(1);
  });

  it('validates Wave 3 composer and performer biographies, verified portraits (15 files), and Commons/Wikipedia attribution', () => {
    const portraitsDir = path.resolve(process.cwd(), 'public/portraits');
    let composerPortraitCount = 0;
    let performerPortraitCount = 0;

    expect(COMPOSERS).toHaveLength(6);
    for (const composer of COMPOSERS) {
      expect(composer.birthDateAndPlace.length).toBeGreaterThan(8);
      expect(composer.deathDateAndPlace.length).toBeGreaterThan(8);
      expect(composer.nationalityOrOrigin.length).toBeGreaterThan(3);
      expect(composer.majorCenters.length).toBeGreaterThanOrEqual(2);
      expect(composer.biographyNarrative.split('\n\n').length).toBeGreaterThanOrEqual(2);
      expect(composer.biographyTimeline.length).toBeGreaterThanOrEqual(4);
      expect(composer.biographyTimeline.length).toBeLessThanOrEqual(6);
      expect(composer.historicalInfluences.length).toBeGreaterThanOrEqual(3);
      expect(composer.historicalLegacy.length).toBeGreaterThan(40);
      expect(composer.keyWorks.length).toBeGreaterThanOrEqual(3);
      expect(composer.wikipediaUrl).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\//);
      expect(composer.wikipediaAttribution).toContain('CC BY-SA 4.0');

      const highlightedMilestones = composer.biographyTimeline.filter(
        (m) => Boolean(m.highlightsSalonWorkId),
      );
      expect(highlightedMilestones.length).toBeGreaterThanOrEqual(1);
      for (const milestone of highlightedMilestones) {
        const linkedWork = getWorkById(milestone.highlightsSalonWorkId!);
        expect(linkedWork).toBeDefined();
        expect(linkedWork?.composerId).toBe(composer.id);
      }

      expect(composer.portrait).toBeDefined();
      if (composer.portrait) {
        composerPortraitCount += 1;
        expect(composer.portrait.license.length).toBeGreaterThan(3);
        expect(composer.portrait.creator.length).toBeGreaterThan(2);
        expect(composer.portrait.caption.length).toBeGreaterThan(5);
        expect(composer.portrait.altText.length).toBeGreaterThan(5);
        expect(composer.portrait.commonsUrl).toMatch(
          /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
        );
        expect(
          fs.existsSync(path.join(portraitsDir, composer.portrait.fileName)),
        ).toBe(true);
      }
    }

    expect(getComposerById('bach')?.birthDateAndPlace).toContain(
      '1685. március 31.',
    );
    expect(getComposerById('beethoven')?.birthDateAndPlace).toContain(
      '1770. december 17-én megkeresztelve',
    );
    expect(getComposerById('bartok')?.portrait?.objectPosition).toBe('42% 16%');

    expect(PERFORMERS).toHaveLength(11);
    for (const performer of PERFORMERS) {
      expect(performer.birthYear).toBeGreaterThan(1850);
      if (performer.deathYear !== undefined) {
        expect(performer.deathYear).toBeGreaterThan(performer.birthYear);
      }
      expect(performer.nationalityOrOrigin.length).toBeGreaterThan(3);
      expect(performer.careerHighlights.length).toBeGreaterThanOrEqual(2);
      expect(performer.careerHighlights.length).toBeLessThanOrEqual(4);
      expect(performer.wikipediaUrl).toMatch(
        /^https:\/\/(en|nl)\.wikipedia\.org\/wiki\//,
      );

      if (performer.id === 'reitze-smits' || performer.id === 'david-goode') {
        expect(performer.portrait).toBeUndefined();
      } else {
        expect(performer.portrait).toBeDefined();
        if (performer.portrait) {
          performerPortraitCount += 1;
          expect(performer.portrait.license.length).toBeGreaterThan(3);
          expect(performer.portrait.creator.length).toBeGreaterThan(2);
          expect(performer.portrait.commonsUrl).toMatch(
            /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
          );
          expect(
            fs.existsSync(path.join(portraitsDir, performer.portrait.fileName)),
          ).toBe(true);
        }
      }
    }

    expect(getPerformerById('vasily-petrenko')?.portrait?.objectPosition).toBe(
      '68% 18%',
    );
    expect(getPerformerById('carlos-kleiber')?.portrait?.objectPosition).toBe(
      '52% 32%',
    );
    expect(composerPortraitCount).toBe(6);
    expect(performerPortraitCount).toBe(9);
    expect(composerPortraitCount + performerPortraitCount).toBe(15);
  });

  it('contains zero em-dashes or en-dashes across all catalog, knowledge, library, and sound lab texts', () => {
    const serializedData = JSON.stringify({
      COMPOSERS,
      PERFORMERS,
      SALON_WORKS,
      KNOWLEDGE_PILLARS,
      KNOWLEDGE_NODES,
      KNOWLEDGE_EDGES,
      LITERATURE_CITATIONS,
      CITATION_SOURCE_LINKS,
      LIBRARY_SOURCES,
      CONCEPT_WIKIPEDIA_LINKS,
      ALL_LAB_EXPERIMENTS,
      FOUNDATIONS_STAFF_NOTES,
      FOUNDATIONS_CHORDS,
      FOUNDATIONS_SCALES,
      LAB_BADGES,
      MODAL_SCALES,
      MYTH_CARDS,
      LAB_QUIZ_QUESTIONS,
    });
    expect(FORBIDDEN_DASH_PATTERN.test(serializedData)).toBe(false);
  });
});

describe('Time formatting and YouTube link utilities', () => {
  it('formats and parses timestamps accurately without em-dashes', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(7)).toBe('0:07');
    expect(formatTime(446)).toBe('7:26');
    expect(formatTime(446, { padMinutes: true })).toBe('07:26');
    expect(formatTime(3665)).toBe('1:01:05');
    expect(formatTime(-12)).toBe('0:00');
    expect(formatTimeRange(7, 446)).toBe('0:07 - 7:26');
    expect(formatMinutesHu(13)).toBe('kb. 13 perc');

    expect(parseTimeInput('446')).toBe(446);
    expect(parseTimeInput('7:26')).toBe(446);
    expect(parseTimeInput('07:26')).toBe(446);
    expect(parseTimeInput('1:01:05')).toBe(3665);
    expect(parseTimeInput('7:65')).toBeNull();
    expect(parseTimeInput('abc')).toBeNull();
  });

  it('extracts and builds validated YouTube video IDs and URLs', () => {
    expect(extractYoutubeVideoId('zzBXZ__LN_M')).toBe('zzBXZ__LN_M');
    expect(
      extractYoutubeVideoId('https://www.youtube.com/watch?v=QYVHvaFI6LM&t=817s'),
    ).toBe('QYVHvaFI6LM');
    expect(extractYoutubeVideoId('https://youtu.be/QElT9KD4uX8?t=426')).toBe(
      'QElT9KD4uX8',
    );
    expect(
      extractYoutubeVideoId('https://www.youtube.com/embed/2EsNGS9vYe8?start=10'),
    ).toBe('2EsNGS9vYe8');
    expect(extractYoutubeVideoId('youtube.com/watch?v=Rd0HnxWm5CY')).toBe(
      'Rd0HnxWm5CY',
    );

    expect(extractYoutubeVideoId('https://evil.example.com/watch?v=zzBXZ__LN_M')).toBeNull();
    expect(extractYoutubeVideoId('too-short')).toBeNull();
    expect(extractYoutubeVideoId('')).toBeNull();

    expect(
      extractYoutubeVideoId(
        'https://www.youtube-nocookie.com/embed/zzBXZ__LN_M?start=10',
      ),
    ).toBe('zzBXZ__LN_M');
    expect(buildYoutubeWatchUrl('zzBXZ__LN_M', 446)).toBe(
      'https://www.youtube.com/watch?v=zzBXZ__LN_M&t=446s',
    );
    expect(
      buildYoutubeEmbedUrl('zzBXZ__LN_M', { startSec: 7, autoplay: true }),
    ).toContain('https://www.youtube.com/embed/zzBXZ__LN_M?');
  });
});
