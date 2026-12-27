import { describe, expect, it } from 'vitest';
import { SALON_WORKS } from '../../data/salonCatalog';
import { createEmptyProfile } from '../listenerStorage';
import {
  ERA_CHRONOLOGICAL_ORDER,
  countWorksByEra,
  findLatestResumeSession,
  formatShortPerformerLabel,
  getFeaturedCatalogLineages,
} from '../catalogDiscovery';

describe('Wave 34: catalogDiscovery pure helpers', () => {
  it('countWorksByEra összesíti a 70 művet a 7 korszak között', () => {
    const counts = countWorksByEra(SALON_WORKS);
    const total = ERA_CHRONOLOGICAL_ORDER.reduce(
      (sum, eraId) => sum + counts[eraId],
      0,
    );
    expect(total).toBe(70);
    expect(counts.okor).toBe(2);
    expect(counts.kozepkor).toBe(6);
    expect(counts.reneszansz).toBe(4);
    expect(counts.barokk).toBe(14);
    expect(counts.klasszika).toBe(10);
    expect(counts.romantika).toBe(21);
    expect(counts['huszadik-szazad']).toBe(13);
  });

  it('getFeaturedCatalogLineages 4 létező kurátori hatásláncot ad vissza', () => {
    const lineages = getFeaturedCatalogLineages();
    expect(lineages).toHaveLength(4);
    expect(lineages.map((thread) => thread.id)).toEqual([
      'lineage-macabre-goliard-revival',
      'lineage-organ-cosmos',
      'lineage-notation-polyphony',
      'lineage-master-pupil',
    ]);
  });

  it('findLatestResumeSession csak >10mp és <85% félbehagyott lejátszás közül választja a legfrissebbet', () => {
    const emptyProfile = createEmptyProfile('default', 'Saját', true);
    expect(findLatestResumeSession(emptyProfile, SALON_WORKS)).toBeNull();

    const withPositions = {
      ...emptyProfile,
      playbackPositions: {
        // Too short (<= 10s): ignored
        'bach-bwv582-smits': {
          workId: 'bach-bwv582',
          recordingId: 'bach-bwv582-smits',
          positionSec: 8,
          durationSec: 761,
          updatedAtIso: '2026-12-25T12:50:00.000Z',
        },
        // Already >= 85% listened: ignored
        'mahler-sym5-orozco': {
          workId: 'mahler-sym5',
          recordingId: 'mahler-sym5-orozco',
          positionSec: 4000,
          durationSec: 4200,
          updatedAtIso: '2026-12-25T12:55:00.000Z',
        },
        // Valid older session
        'beethoven-sym7-kleiber': {
          workId: 'beethoven-sym7',
          recordingId: 'beethoven-sym7-kleiber',
          positionSec: 420,
          durationSec: 2340,
          updatedAtIso: '2026-12-24T20:00:00.000Z',
        },
        // Valid freshest session
        'palestrina-marcelli-tallis': {
          workId: 'palestrina-missa-papae-marcelli',
          recordingId: 'palestrina-marcelli-tallis',
          positionSec: 615,
          durationSec: 1874,
          updatedAtIso: '2026-12-25T11:30:00.000Z',
        },
      },
    };

    const result = findLatestResumeSession(withPositions, SALON_WORKS);
    expect(result).not.toBeNull();
    expect(result?.work.id).toBe('palestrina-missa-papae-marcelli');
    expect(result?.recording.id).toBe('palestrina-marcelli-tallis');
    expect(result?.positionSec).toBe(615);
    expect(result?.progressPct).toBe(33);
  });

  it('findLatestResumeSession visszaesik a lastSession-re, ha a playbackPositions üres', () => {
    const profileWithLastSession = {
      ...createEmptyProfile('default', 'Saját', true),
      lastSession: {
        workId: 'beethoven-sym7',
        recordingId: 'beethoven-sym7-kleiber',
        positionSec: 245,
        updatedAtIso: '2026-12-25T10:00:00.000Z',
      },
    };

    const result = findLatestResumeSession(profileWithLastSession, SALON_WORKS);
    expect(result).not.toBeNull();
    expect(result?.work.id).toBe('beethoven-sym7');
    expect(result?.positionSec).toBe(245);
  });

  it('formatShortPerformerLabel tömöríti az előadónevet a gyors A/B gombokhoz', () => {
    expect(
      formatShortPerformerLabel(
        'Carlos Kleiber · Wiener Philharmoniker (1976)',
      ),
    ).toBe('Carlos Kleiber');
    expect(
      formatShortPerformerLabel(
        'Nagyon Hosszú Szimfonikus Zenekar És Kórus Együttes',
        20,
      ),
    ).toBe('Nagyon Hosszú Szimf…');
  });
});
