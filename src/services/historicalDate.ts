/**
 * Formats historical years cleanly for Hungarian museum/musicology display,
 * supporting BCE (negative integers), early CE antiquity, and modern years
 * while keeping numeric sorting exact.
 */
export function formatHistoricalYear(year: number): string {
  if (year < 0) {
    return `Kr. e. ${Math.abs(year)} körül`;
  }
  if (year > 0 && year < 500) {
    return `Kr. u. ${year} körül`;
  }
  return String(year);
}

/**
 * Formats composer lifespans or manuscript/tradition anchor dates.
 * - Living composers omit `deathYear` -> `szül. 1957`
 * - Ancient/medieval anonymous traditions set `deathYear === birthYear` -> `Kr. e. 1400 körül` / `1230 körül`
 * - Historical composers with both years -> `1098 - 1179` or `Kr. u. 100 - Kr. u. 160`
 */
export function formatComposerLifespan(
  birthYear: number,
  deathYear?: number,
): string {
  if (deathYear === undefined) {
    if (birthYear < 0 || birthYear < 500) {
      return formatHistoricalYear(birthYear);
    }
    return `szül. ${birthYear}`;
  }
  if (deathYear === birthYear) {
    if (birthYear < 0 || birthYear < 500) {
      return formatHistoricalYear(birthYear);
    }
    return `${birthYear} körül`;
  }
  const startLabel =
    birthYear < 0
      ? `Kr. e. ${Math.abs(birthYear)}`
      : birthYear < 500
        ? `Kr. u. ${birthYear}`
        : String(birthYear);
  const endLabel =
    deathYear < 0
      ? `Kr. e. ${Math.abs(deathYear)}`
      : deathYear < 500
        ? `Kr. u. ${deathYear}`
        : String(deathYear);
  return `${startLabel} - ${endLabel}`;
}
