export type EraId =
  | 'okor'
  | 'kozepkor'
  | 'reneszansz'
  | 'barokk'
  | 'klasszika'
  | 'romantika'
  | 'huszadik-szazad';

export type GenreId =
  | 'okori-himnusz'
  | 'regizene-hangszeres'
  | 'billentyus-variacio'
  | 'szimfonia'
  | 'zongoraszonata'
  | 'zenekari-mu'
  | 'versenymu'
  | 'kamarazene'
  | 'opera'
  | 'oratorium'
  | 'korusmu'
  | 'zongoramu';

export type TimingSource =
  | 'youtube-chapters'
  | 'score-verified'
  | 'curator-calibrated';

export type KnowledgePillarId =
  | 'form-architecture'
  | 'harmony-tonality'
  | 'performance-practice'
  | 'historical-context';

export interface PortraitMedia {
  readonly fileName: string;
  readonly altText: string;
  readonly caption: string;
  readonly creator: string;
  readonly license: string;
  readonly commonsUrl?: string;
  readonly objectPosition?: string;
}

export interface BiographyMilestone {
  readonly period: string;
  readonly place: string;
  readonly title: string;
  readonly detail: string;
  readonly highlightsSalonWorkId?: string;
}

export interface KeyWorkReference {
  readonly title: string;
  readonly catalogOrYear: string;
  readonly significance: string;
}

export interface ComposerProfile {
  readonly id: string;
  readonly fullName: string;
  readonly shortName: string;
  readonly birthYear: number;
  readonly deathYear?: number;
  readonly era: EraId;
  readonly portraitSummary: string;
  readonly laymanSummary: string;
  readonly stylisticHallmarks: readonly string[];
  readonly portrait?: PortraitMedia;
  readonly birthDateAndPlace: string;
  readonly deathDateAndPlace?: string;
  readonly nationalityOrOrigin: string;
  readonly majorCenters: readonly string[];
  readonly biographyNarrative: string;
  readonly biographyTimeline: readonly BiographyMilestone[];
  readonly historicalInfluences: readonly string[];
  readonly historicalLegacy: string;
  readonly keyWorks: readonly KeyWorkReference[];
  readonly wikipediaUrl: string;
  readonly wikipediaHuUrl?: string;
  readonly wikipediaAttribution: string;
}

export type PerformerRole =
  | 'orgonaművész'
  | 'karmester'
  | 'zongoraművész'
  | 'csembalóművész'
  | 'lantművész'
  | 'régizenei előadó'
  | 'tenor'
  | 'szoprán'
  | 'hegedűművész'
  | 'csellóművész'
  | 'együttes';

export interface PerformerProfile {
  readonly id: string;
  readonly name: string;
  readonly role: PerformerRole;
  readonly activeTradition: string;
  readonly artisticProfile: string;
  readonly laymanProfile: string;
  readonly portrait?: PortraitMedia;
  readonly birthYear?: number;
  readonly deathYear?: number;
  readonly foundingYear?: number;
  readonly nationalityOrOrigin: string;
  readonly careerHighlights: readonly string[];
  readonly wikipediaUrl: string;
  readonly wikipediaHuUrl?: string;
}

export interface FormalSection {
  readonly id: string;
  readonly order: number;
  readonly title: string;
  readonly structuralFunction: string;
  readonly keySignature: string;
  readonly measureRange: string;
  readonly musicologicalAnalysis: string;
  readonly laymanGuide: string;
  readonly listeningFocus: readonly string[];
  readonly relatedConceptIds: readonly string[];
}

export interface SectionTiming {
  readonly sectionId: string;
  readonly startSec: number;
  readonly endSec: number;
}

export type RecordingDossierKind =
  | 'landmark-studio'
  | 'historical-archive'
  | 'live-broadcast';

export interface RecordingDossier {
  readonly recordingId: string;
  readonly recordingKind: RecordingDossierKind;
  readonly occasionAndContext: string;
  readonly receptionAndImpact: string;
  readonly listeningSpotlight: string;
  readonly sourceLabel: string;
}

export interface Recording {
  readonly id: string;
  readonly performerIds: readonly string[];
  readonly performerSummary: string;
  readonly ensembleOrInstrument: string;
  readonly recordingYear: number;
  readonly labelOrVenue: string;
  readonly youtubeVideoId: string;
  readonly totalDurationSec: number;
  readonly timingSource: TimingSource;
  readonly sectionTimings: readonly SectionTiming[];
  readonly interpretationCharacter: string;
  readonly recommendedFor: string;
  readonly embedVerified: boolean;
  readonly embedRestricted?: boolean;
}

export interface MusicalWork {
  readonly id: string;
  readonly composerId: string;
  readonly coComposerIds?: readonly string[];
  readonly catalogNumber: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly era: EraId;
  readonly genre: GenreId;
  readonly keySignature: string;
  readonly compositionYear: number;
  readonly compositionPlaceAndContext: string;
  readonly instrumentationSummary: string;
  readonly estimatedDurationMin: number;
  readonly synopsisMusicological: string;
  readonly synopsisLayman: string;
  readonly comparativeListeningGuide: string;
  readonly comparativeListeningGuideLayman: string;
  readonly formalSections: readonly FormalSection[];
  readonly recordings: readonly Recording[];
  readonly knowledgeNodeIds: readonly string[];
  readonly citationIds: readonly string[];
}

export type Work = MusicalWork;

export interface KnowledgePillar {
  readonly id: KnowledgePillarId;
  readonly order: number;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
}

export interface KnowledgeNode {
  readonly id: string;
  readonly pillarId: KnowledgePillarId;
  readonly title: string;
  readonly summary: string;
  readonly deepExplanation: string;
  readonly laymanExplanation: string;
  readonly relatedWorkIds: readonly string[];
  readonly relatedSectionIds: readonly string[];
  readonly citationIds: readonly string[];
}

export type KnowledgeRelationType =
  | 'ostinato-rokonsag'
  | 'kontrapunktikus-rokonsag'
  | 'tonalis-architektura'
  | 'eloadoi-hagyomany'
  | 'zenetorteneti-hatas';

export interface KnowledgeEdge {
  readonly id: string;
  readonly sourceWorkId: string;
  readonly targetWorkId: string;
  readonly relationType: KnowledgeRelationType;
  readonly bridgeNodeId: string;
  readonly label: string;
  readonly explanation: string;
}

export interface LiteratureCitation {
  readonly id: string;
  readonly author: string;
  readonly year: number;
  readonly title: string;
  readonly translatorOrEditionNote?: string;
  readonly publisher: string;
  readonly city: string;
  readonly originalPublicationNote?: string;
  readonly formattedCitation: string;
  readonly relevanceSummary: string;
  readonly laymanSummary: string;
  readonly relatedWorkIds: readonly string[];
  readonly relatedConceptIds: readonly string[];
}
