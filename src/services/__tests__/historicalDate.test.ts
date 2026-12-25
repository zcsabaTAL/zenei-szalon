import { describe, expect, it } from 'vitest';
import {
  formatComposerLifespan,
  formatHistoricalYear,
} from '../historicalDate';

const FORBIDDEN_DASH_REGEX = /[\u2013\u2014]/;

describe('historicalDate formatting service', () => {
  it('formats BCE, early CE antiquity, medieval, and modern years cleanly', () => {
    expect(formatHistoricalYear(-1400)).toBe('Kr. e. 1400 körül');
    expect(formatHistoricalYear(130)).toBe('Kr. u. 130 körül');
    expect(formatHistoricalYear(1230)).toBe('1230');
    expect(formatHistoricalYear(1399)).toBe('1399');
    expect(formatHistoricalYear(1957)).toBe('1957');
  });

  it('formats ancient anchor dates, medieval codices, historical lifespans, and living composers without forbidden dashes', () => {
    expect(formatComposerLifespan(-1400, -1400)).toBe('Kr. e. 1400 körül');
    expect(formatComposerLifespan(-1400)).toBe('Kr. e. 1400 körül');
    expect(formatComposerLifespan(130, 130)).toBe('Kr. u. 130 körül');
    expect(formatComposerLifespan(130)).toBe('Kr. u. 130 körül');
    expect(formatComposerLifespan(1230, 1230)).toBe('1230 körül');
    expect(formatComposerLifespan(1399, 1399)).toBe('1399 körül');
    expect(formatComposerLifespan(1098, 1179)).toBe('1098 - 1179');
    expect(formatComposerLifespan(100, 160)).toBe('Kr. u. 100 - Kr. u. 160');
    expect(formatComposerLifespan(-50, 20)).toBe('Kr. e. 50 - Kr. u. 20');
    expect(formatComposerLifespan(1957)).toBe('szül. 1957');

    const samples = [
      formatHistoricalYear(-1400),
      formatHistoricalYear(130),
      formatHistoricalYear(1230),
      formatHistoricalYear(1399),
      formatComposerLifespan(-1400, -1400),
      formatComposerLifespan(130, 130),
      formatComposerLifespan(1230, 1230),
      formatComposerLifespan(1399, 1399),
      formatComposerLifespan(1098, 1179),
      formatComposerLifespan(1957),
    ];

    for (const sample of samples) {
      expect(sample).not.toMatch(FORBIDDEN_DASH_REGEX);
    }
  });
});
