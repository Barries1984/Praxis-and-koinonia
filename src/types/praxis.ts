export type SessionLanguage = 'af' | 'en';

export type AcademicTierId = 'entry' | 'honours' | 'doctoral';

export type CreditMode = 'active' | 'low' | 'offline';

export type TurnStageId = 'context' | 'persona' | 'student' | 'supervisor';

export type PersonaId =
  | 'predikant'
  | 'ouderling'
  | 'lidmaat'
  | 'familielid'
  | 'kerkverlater'
  | 'custom';

export type AvatarStyle = 'illustrated' | 'emblem';

export type OriginBadgeType = 'randomized' | 'preset' | 'custom' | 'live_ai';

export type ResponseStance =
  | 'mutual_care'
  | 'coercive_shortcut'
  | 'spiritual_bypassing'
  | 'custom';

export interface BilingualText {
  af: string;
  en: string;
}

export interface AcademicTierOption {
  id: AcademicTierId;
  code: string;
  nqfLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  theologicalFocus: BilingualText;
  workshopScope: BilingualText;
}

export interface TurnStageDefinition {
  id: TurnStageId;
  order: string;
  speakerRole: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  detail: BilingualText;
  sampleBanner: BilingualText;
  sampleTranscript: BilingualText;
  safeguardNote: BilingualText;
}

export interface CreditStatusDefinition {
  mode: CreditMode;
  label: BilingualText;
  shortTag: BilingualText;
  noticeTitle: BilingualText;
  noticeBody: BilingualText;
  actionLabel: BilingualText;
}

export interface CongregationalProfileDraft {
  congregationName: string;
  activePractices: string;
  missingGaps: string;
  workshopNotes: string;
}

export interface AvatarPreferences {
  visible: boolean;
  style: AvatarStyle;
}

export type VoiceGender = 'male' | 'female';

export interface PersonaProfileMeta {
  id: PersonaId;
  title: BilingualText;
  roleTag: BilingualText;
  shortSummary: BilingualText;
  accentTone: string;
  voiceGender: VoiceGender;
}

export interface ParticipantResponseOption {
  id: string;
  label: BilingualText;
  text: BilingualText;
  stance: ResponseStance;
  sourceBadge: BilingualText;
}

export interface SupervisorCritiqueData {
  sourceBadge: string;
  osmerDescriptive: string;
  osmerInterpretive: string;
  osmerNormative: string;
  osmerPragmatic: string;
  holismSummary: string;
  safeguardAssessment: string;
  referralBoundaryNote: string;
  diyWorkshopTakeaway: string;
}

export interface RoleplayScenarioPoolEntry {
  id: string;
  personaId: Exclude<PersonaId, 'custom'>;
  voiceGender: VoiceGender;
  voiceGenderByLang?: Partial<Record<SessionLanguage, VoiceGender>>;
  localAudioUrl?: string;
  localAudioByLang?: Partial<Record<SessionLanguage, string>>;
  audioBadgeLabel?: BilingualText;
  themeTag: BilingualText;
  settingAndTime: BilingualText;
  activeInCongregation: BilingualText;
  missingGap: BilingualText;
  theoryPracticeBridge: BilingualText;
  contextSourceBadge: BilingualText;
  personaName: BilingualText;
  personaRoleLabel: BilingualText;
  personaStatement: BilingualText;
  personaSourceBadge: BilingualText;
  responseOptions: ParticipantResponseOption[];
  supervisorByStance: {
    mutual_care: {
      sourceBadge: BilingualText;
      osmerDescriptive: BilingualText;
      osmerInterpretive: BilingualText;
      osmerNormative: BilingualText;
      osmerPragmatic: BilingualText;
      holismSummary: BilingualText;
      safeguardAssessment: BilingualText;
      referralBoundaryNote: BilingualText;
      diyWorkshopTakeaway: BilingualText;
    };
    flawed_or_custom: {
      sourceBadge: BilingualText;
      osmerDescriptive: BilingualText;
      osmerInterpretive: BilingualText;
      osmerNormative: BilingualText;
      osmerPragmatic: BilingualText;
      holismSummary: BilingualText;
      safeguardAssessment: BilingualText;
      referralBoundaryNote: BilingualText;
      diyWorkshopTakeaway: BilingualText;
    };
  };
}

export interface ActiveScenarioSnapshot {
  id: string;
  personaId: PersonaId;
  voiceGender: VoiceGender;
  localAudioUrl?: string;
  audioBadgeLabel?: string;
  origin: OriginBadgeType;
  settingAndTime: string;
  activeInCongregation: string;
  missingGap: string;
  theoryPracticeBridge: string;
  contextSourceBadge: string;
  personaName: string;
  personaRoleLabel: string;
  personaStatement: string;
  personaSourceBadge: string;
  responseOptions: Array<{
    id: string;
    label: string;
    text: string;
    stance: ResponseStance;
    sourceBadge: string;
    origin: OriginBadgeType;
  }>;
}

export interface SafeguardAnalysis {
  coerciveMatches: string[];
  bypassingMatches: string[];
  redFlagMatches: string[];
  hasIssues: boolean;
}

export type WorkspaceStage = 'track' | 'topic' | 'simulator';

export interface TrackTopicOption {
  id: string;
  tierId: AcademicTierId;
  title: BilingualText;
  summary: BilingualText;
  focusPrompt: BilingualText;
  suggestedPersona: PersonaId;
  preferredScenarioId?: string;
}

export interface DoctoralRuleItem {
  id: string;
  title: BilingualText;
  ruleSummary: BilingualText;
  boundaryNote: BilingualText;
}

export interface ReferenceLinkItem {
  id: string;
  scholarOrFramework: string;
  workOrFocus: BilingualText;
  urlLabel: BilingualText;
  url: string;
  studyNote: BilingualText;
}

export interface PraxisSetupState {
  language: SessionLanguage;
  academicTier: AcademicTierId;
  creditMode: CreditMode;
  selectedTopicId: string | null;
  hasStartedSession: boolean;
  profile: CongregationalProfileDraft;
  avatarPrefs: AvatarPreferences;
  selectedPersona: PersonaId;
  recentPoolIds: string[];
  lastSavedAt: string | null;
}

export interface LiteratureLensItem {
  scholarOrFramework: string;
  domain: BilingualText;
  coreContribution: BilingualText;
  verifiedStudyKeywords: string;
}
