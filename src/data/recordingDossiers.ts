import type {
  RecordingDossier,
  RecordingDossierKind,
} from '../types/musicology';
import { RECORDING_DOSSIERS_PART1 } from './recordingDossiersPart1';
import { RECORDING_DOSSIERS_PART2 } from './recordingDossiersPart2';

export const RECORDING_DOSSIER_KIND_LABELS: Readonly<
  Record<RecordingDossierKind, string>
> = {
  'landmark-studio': 'Korszakalkotó lemezfelvétel',
  'historical-archive': 'Történelmi archív felvétel',
  'live-broadcast': 'Élő koncertközvetítés',
};

export const RECORDING_DOSSIERS: Readonly<Record<string, RecordingDossier>> = {
  ...RECORDING_DOSSIERS_PART1,
  ...RECORDING_DOSSIERS_PART2,
};

export function getRecordingDossier(
  recordingId: string,
): RecordingDossier | undefined {
  return RECORDING_DOSSIERS[recordingId];
}
