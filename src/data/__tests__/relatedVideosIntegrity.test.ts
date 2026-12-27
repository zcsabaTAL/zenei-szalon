import { describe, expect, it } from 'vitest';
import { VIDEO_LIBRARY_ITEMS } from '../librarySources';
import {
  RELATED_VIDEOS,
  getRelatedVideoById,
  getRelatedVideosForComposer,
  getRelatedVideosForWork,
} from '../relatedVideos';
import {
  COMPOSERS,
  SALON_WORKS,
  getComposerById,
  getWorkById,
} from '../salonCatalog';
import { KNOWLEDGE_NODES } from '../salonKnowledgeGraph';
import {
  buildYoutubeWatchUrl,
  isValidYoutubeVideoId,
} from '../../utils/youtubeLinks';

const FORBIDDEN_DASH_PATTERN = /[\u2013\u2014]/;

describe('Wave 22 / Wave 36 / Wave 42 / Wave 43 / Wave 44: RELATED_VIDEOS integrity (30 live-verified YouTube videos)', () => {
  it('contains the exact 30 verified YouTube video IDs, channels, and durations', () => {
    const expected: Record<
      string,
      {
        readonly youtubeVideoId: string;
        readonly channel: string;
        readonly durationLabel: string;
        readonly categoryBadge: string;
      }
    > = {
      'vid-liszt-eszmelet': {
        youtubeVideoId: 'L224-qCnjH0',
        channel: 'zeneonpalyazat',
        durationLabel: '02:46',
        categoryBadge: 'Kortárs Liszt-feldolgozás',
      },
      'vid-kodaly-opera-cafe': {
        youtubeVideoId: '62b16452CjA',
        channel: 'Opera Café archív',
        durationLabel: '25:56',
        categoryBadge: 'Archív portréműsor',
      },
      'vid-kodaly-about-bartok': {
        youtubeVideoId: 'PbJj7jRLUjk',
        channel: 'Zoltán Kodály - Topic',
        durationLabel: '08:39',
        categoryBadge: 'Archív hangfelvétel',
      },
      'vid-kodaly-interview-en': {
        youtubeVideoId: 'dow-m3BuuNk',
        channel: 'mrfrederickmusic',
        durationLabel: '30:05',
        categoryBadge: 'Archív interjú (EN)',
      },
      'vid-kodaly-mindenkie': {
        youtubeVideoId: '9VuZl8hW0I8',
        channel: 'Liszt Academy Budapest',
        durationLabel: '1:24:52',
        categoryBadge: 'Dokumentumfilm',
      },
      'vid-remenyhez-verbunkos': {
        youtubeVideoId: 'Fu1Qko4tl7c',
        channel: 'Zixus',
        durationLabel: '04:06',
        categoryBadge: 'Kortárs verbunkos',
      },
      'vid-bartok-opera-cafe': {
        youtubeVideoId: 'H_dyUwHTfog',
        channel: 'Opera Café archív',
        durationLabel: '05:49',
        categoryBadge: 'Portréfilm',
      },
      'vid-bartok-elete': {
        youtubeVideoId: 'JLNSEckOFFE',
        channel: 'Opera Café archív',
        durationLabel: '04:03',
        categoryBadge: 'Életrajzi kisfilm',
      },
      'vid-balett-tortenete-hu': {
        youtubeVideoId: 'pOzAqzrJF5c',
        channel: 'Opera Café archív',
        durationLabel: '02:57',
        categoryBadge: 'Magyar balett-történet',
      },
      'vid-hattyuk-tava': {
        youtubeVideoId: 'FB1v00hMgYs',
        channel: 'Opera Café archív',
        durationLabel: '01:31',
        categoryBadge: 'Balett-történet',
      },
      'vid-becsi-klasszika': {
        youtubeVideoId: 'Bk6qthLVs5k',
        channel: 'Opera Café archív',
        durationLabel: '05:10',
        categoryBadge: 'Koncertmagazin',
      },
      'vid-black-sabbath-war-pigs': {
        youtubeVideoId: 'K3b6SGoN6dA',
        channel: 'Black Sabbath',
        durationLabel: '07:31',
        categoryBadge: 'Élő koncert (1970)',
      },
      'vid-king-crimson-larks-tongues': {
        youtubeVideoId: 'pIDrvoI_hJ0',
        channel: 'The Midnight Special',
        durationLabel: '04:27',
        categoryBadge: 'Élő TV-felvétel (1973)',
      },
      'vid-metallica-master-of-puppets-analysis': {
        youtubeVideoId: 'E9OIvOFlKJ8',
        channel: 'Ben Eller',
        durationLabel: '18:16',
        categoryBadge: 'Ritmuselemzés (EN)',
      },
      'vid-hendrix-woodstock-anthem': {
        youtubeVideoId: '_319kQ_GKgc',
        channel: 'Jimi Hendrix',
        durationLabel: '04:26',
        categoryBadge: 'Élő koncert (1969)',
      },
      'vid-santana-live-black-magic': {
        youtubeVideoId: 'vDZ_tej4eJ0',
        channel: 'Carlos Santana',
        durationLabel: '23:25',
        categoryBadge: 'Élő koncert (1970)',
      },
      'vid-prince-purple-rain-london': {
        youtubeVideoId: 'VgGaAX3m438',
        channel: 'Prince',
        durationLabel: '08:02',
        categoryBadge: 'Élő koncert (1992)',
      },
      'vid-manuel-gardner-fernandes-age': {
        youtubeVideoId: 'IOT7n-vnvyY',
        channel: 'Manuel Gardner Fernandes',
        durationLabel: '02:07',
        categoryBadge: '21. századi gitárvirtuozitás',
      },
      'vid-mezerg-welcome-theremin': {
        youtubeVideoId: 'l-rlFaSBLg8',
        channel: 'MEZERG',
        durationLabel: '01:58',
        categoryBadge: 'Egyszemélyes elektronikus szett',
      },
      'vid-morricone-once-upon-west': {
        youtubeVideoId: 'efdswXXjnBA',
        channel: 'DR Koncerthuset',
        durationLabel: '08:49',
        categoryBadge: 'Élő filmzenei koncert',
      },
      'vid-shore-lotr-suite': {
        youtubeVideoId: 'ZT-wmtmeuQI',
        channel: 'DR Koncerthuset',
        durationLabel: '25:35',
        categoryBadge: 'Élő filmzenei koncert',
      },
      'vid-wintory-journey-live': {
        youtubeVideoId: 'lZkfHZAhOY4',
        channel: 'ARD Klassik',
        durationLabel: '09:05',
        categoryBadge: 'Élő játékzenei koncert',
      },
      'vid-zelda-orchestra-live': {
        youtubeVideoId: 'xuXHrHRZzLk',
        channel: 'Nintendo of America',
        durationLabel: '29:14',
        categoryBadge: 'Élő játékzenei koncert',
      },
      'vid-uematsu-ffvii-live': {
        youtubeVideoId: 'yAV1Lfkzrn8',
        channel: 'DR Koncerthuset',
        durationLabel: '05:06',
        categoryBadge: 'Élő játékzenei koncert',
      },
      'vid-eno-ambient-interview': {
        youtubeVideoId: 'ykJg-vE3k-E',
        channel: 'nathanidiothend',
        durationLabel: '03:09',
        categoryBadge: 'Archív interjú (EN)',
      },
      'vid-richter-tiny-desk': {
        youtubeVideoId: 'oNLDJp83YAQ',
        channel: 'NPR Music',
        durationLabel: '17:29',
        categoryBadge: 'Élő kamarafelvétel',
      },
      'vid-hisaishi-mononoke-vienna': {
        youtubeVideoId: 'KEZmnPQions',
        channel: 'Deutsche Grammophon - DG',
        durationLabel: '05:18',
        categoryBadge: 'Élő szimfonikus koncert',
      },
      'vid-c418-minecraft-sweden-live': {
        youtubeVideoId: 'ybHv6PEvVl0',
        channel: 'Game Music Collective',
        durationLabel: '03:29',
        categoryBadge: 'Élő játékzenei koncert',
      },
      'vid-schafer-listen-soundscape': {
        youtubeVideoId: 'rOlxuXHWfHw',
        channel: 'NFB',
        durationLabel: '06:23',
        categoryBadge: 'Dokumentumfilm (EN)',
      },
      'vid-messiaen-catalogue-oiseaux': {
        youtubeVideoId: 'n7yRQbTZ7MM',
        channel: 'ADGO',
        durationLabel: '2:29:13',
        categoryBadge: 'Élő koncert (1994)',
      },
    };

    expect(RELATED_VIDEOS).toHaveLength(30);

    const seenIds = new Set<string>();
    const seenYoutubeIds = new Set<string>();

    for (const video of RELATED_VIDEOS) {
      expect(seenIds.has(video.id)).toBe(false);
      seenIds.add(video.id);

      expect(seenYoutubeIds.has(video.youtubeVideoId)).toBe(false);
      seenYoutubeIds.add(video.youtubeVideoId);

      const spec = expected[video.id];
      expect(spec).toBeDefined();
      expect(video.youtubeVideoId).toBe(spec?.youtubeVideoId);
      expect(video.channel).toBe(spec?.channel);
      expect(video.durationLabel).toBe(spec?.durationLabel);
      expect(video.categoryBadge).toBe(spec?.categoryBadge);
      expect(isValidYoutubeVideoId(video.youtubeVideoId)).toBe(true);
      expect(video.description.length).toBeGreaterThan(30);
      expect(video.laymanHint.length).toBeGreaterThan(25);
      expect(getRelatedVideoById(video.id)).toBe(video);
    }
  });

  it('maintains 100% referential integrity against COMPOSERS, SALON_WORKS, KNOWLEDGE_NODES, and VIDEO_LIBRARY_ITEMS', () => {
    const composerIds = new Set(COMPOSERS.map((c) => c.id));
    const workIds = new Set(SALON_WORKS.map((w) => w.id));
    const conceptIds = new Set(KNOWLEDGE_NODES.map((n) => n.id));

    for (const video of RELATED_VIDEOS) {
      expect(video.relatedComposerIds.length).toBeGreaterThanOrEqual(1);
      expect(video.relatedWorkIds.length).toBeGreaterThanOrEqual(1);
      expect(video.relatedConceptIds.length).toBeGreaterThanOrEqual(1);

      for (const composerId of video.relatedComposerIds) {
        expect(composerIds.has(composerId)).toBe(true);
        expect(getComposerById(composerId)).toBeDefined();
      }
      for (const workId of video.relatedWorkIds) {
        expect(workIds.has(workId)).toBe(true);
        expect(getWorkById(workId)).toBeDefined();
      }
      for (const conceptId of video.relatedConceptIds) {
        expect(conceptIds.has(conceptId)).toBe(true);
      }
    }

    expect(VIDEO_LIBRARY_ITEMS).toHaveLength(30);
    for (const video of RELATED_VIDEOS) {
      const libItem = VIDEO_LIBRARY_ITEMS.find((item) => item.id === video.id);
      expect(libItem).toBeDefined();
      expect(libItem?.shelf).toBe('videos');
      expect(libItem?.youtubeVideoId).toBe(video.youtubeVideoId);
      expect(libItem?.externalLinks[0]?.url).toBe(
        buildYoutubeWatchUrl(video.youtubeVideoId),
      );
    }
  });

  it('resolves work and composer lookup helpers accurately', () => {
    expect(
      getRelatedVideosForWork('kodaly-galanta').map((v) => v.id),
    ).toEqual([
      'vid-kodaly-opera-cafe',
      'vid-kodaly-about-bartok',
      'vid-kodaly-interview-en',
      'vid-kodaly-mindenkie',
      'vid-remenyhez-verbunkos',
    ]);
    expect(
      getRelatedVideosForWork('bartok-sz106').map((v) => v.id),
    ).toEqual([
      'vid-kodaly-about-bartok',
      'vid-bartok-opera-cafe',
      'vid-bartok-elete',
      'vid-king-crimson-larks-tongues',
      'vid-schafer-listen-soundscape',
      'vid-messiaen-catalogue-oiseaux',
    ]);
    expect(
      getRelatedVideosForWork('stravinsky-sacre').map((v) => v.id),
    ).toEqual([
      'vid-black-sabbath-war-pigs',
      'vid-king-crimson-larks-tongues',
      'vid-metallica-master-of-puppets-analysis',
    ]);
    expect(
      getRelatedVideosForComposer('tchaikovsky').map((v) => v.id),
    ).toEqual(['vid-balett-tortenete-hu', 'vid-hattyuk-tava']);
    expect(getRelatedVideosForComposer('haydn').map((v) => v.id)).toEqual([
      'vid-becsi-klasszika',
    ]);
    expect(getRelatedVideosForComposer('mozart').map((v) => v.id)).toEqual([
      'vid-becsi-klasszika',
    ]);
    expect(getRelatedVideosForComposer('beethoven').map((v) => v.id)).toEqual([
      'vid-becsi-klasszika',
    ]);
    expect(getRelatedVideosForComposer('liszt').map((v) => v.id)).toEqual([
      'vid-liszt-eszmelet',
      'vid-mezerg-welcome-theremin',
    ]);
    expect(getRelatedVideosForWork('non-existent-work')).toEqual([]);
  });

  it('contains zero em-dashes or en-dashes across all related video records', () => {
    expect(FORBIDDEN_DASH_PATTERN.test(JSON.stringify(RELATED_VIDEOS))).toBe(
      false,
    );
  });
});
