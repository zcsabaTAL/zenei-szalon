import type { SectionTiming } from './musicology';

export const LISTENER_STORAGE_KEY = 'zenei-szalon:v1:state' as const;

export type SalonTheme = 'parchment' | 'dark-salon';

export type ListenedFilterStatus = 'all' | 'unlistened' | 'listened';

export type BuiltInProfileId =
  | 'default'
  | 'kozos'
  | 'edesapa'
  | 'nagybatyam'
  | 'csalad';

export interface ListeningBookmark {
  readonly id: string;
  readonly workId: string;
  readonly recordingId: string;
  readonly sectionId: string | null;
  readonly positionSec: number;
  readonly label: string;
  readonly note: string;
  readonly createdAtIso: string;
}

export interface LastListeningSession {
  readonly workId: string;
  readonly recordingId: string;
  readonly positionSec: number;
  readonly updatedAtIso: string;
}

export interface PlaybackPositionRecord {
  readonly workId: string;
  readonly recordingId: string;
  readonly positionSec: number;
  readonly durationSec: number;
  readonly updatedAtIso: string;
}

export interface ListenerProfile {
  readonly id: string;
  readonly name: string;
  readonly isBuiltIn: boolean;
  readonly favoriteWorkIds: readonly string[];
  readonly favoriteRecordingIds: readonly string[];
  readonly listenedWorkIds: readonly string[];
  readonly listenedRecordingIds: readonly string[];
  readonly playbackPositions: Readonly<Record<string, PlaybackPositionRecord>>;
  readonly bookmarks: readonly ListeningBookmark[];
  readonly workNotes: Readonly<Record<string, string>>;
  readonly lastSession: LastListeningSession | null;
}

export interface ListenerState {
  readonly schemaVersion: 1;
  readonly theme: SalonTheme;
  readonly showLaymanLayer: boolean;
  readonly showGuidanceTips: boolean;
  readonly curatorMode: boolean;
  readonly activeProfileId: string;
  readonly profiles: readonly ListenerProfile[];
  readonly customTimingOverrides: Readonly<Record<string, readonly SectionTiming[]>>;
  readonly customVideoOverrides: Readonly<Record<string, string>>;
}
