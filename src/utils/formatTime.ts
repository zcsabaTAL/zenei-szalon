export interface FormatDurationOptions {
  readonly padMinutes?: boolean;
}

export function clampSeconds(seconds: number): number {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return 0;
  }
  return Math.floor(seconds);
}

export function formatTime(
  seconds: number,
  options?: FormatDurationOptions,
): string {
  const safeSec = clampSeconds(seconds);
  const hours = Math.floor(safeSec / 3600);
  const minutes = Math.floor((safeSec % 3600) / 60);
  const remainingSec = safeSec % 60;
  const paddedSec = String(remainingSec).padStart(2, '0');

  if (hours > 0) {
    const paddedMin = String(minutes).padStart(2, '0');
    return `${hours}:${paddedMin}:${paddedSec}`;
  }

  const minPart = options?.padMinutes
    ? String(minutes).padStart(2, '0')
    : String(minutes);
  return `${minPart}:${paddedSec}`;
}

export function formatTimeRange(
  startSec: number,
  endSec: number,
  options?: FormatDurationOptions,
): string {
  return `${formatTime(startSec, options)} - ${formatTime(endSec, options)}`;
}

export function formatMinutesHu(minutes: number): string {
  const safeMin = Math.max(1, Math.round(Number.isFinite(minutes) ? minutes : 1));
  return `kb. ${safeMin} perc`;
}

export function parseTimeInput(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  if (/^\d+$/.test(trimmed)) {
    const asNumber = Number(trimmed);
    return Number.isSafeInteger(asNumber) && asNumber >= 0 ? asNumber : null;
  }

  const parts = trimmed.split(':');
  if (parts.length !== 2 && parts.length !== 3) {
    return null;
  }

  if (parts.some((part) => !/^\d+$/.test(part))) {
    return null;
  }

  const numericParts = parts.map((part) => Number(part));
  if (parts.length === 2) {
    const [minutes, seconds] = numericParts;
    if (seconds >= 60) {
      return null;
    }
    return minutes * 60 + seconds;
  }

  const [hours, minutes, seconds] = numericParts;
  if (minutes >= 60 || seconds >= 60) {
    return null;
  }
  return hours * 3600 + minutes * 60 + seconds;
}
