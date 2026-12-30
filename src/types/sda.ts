export type ChallengeType =
  | 'source-reading'
  | 'case-analysis'
  | 'decision'
  | 'classification'
  | 'editing-lab';

export interface GlossaryItem {
  term: string;
  definition: string;
  example: string;
  supportNote?: string;
}

export interface CompetencyDef {
  id: string;
  title: string;
  officialText: string;
}

export interface CriterionDef {
  id: string;
  competencyId: string;
  oaId: string;
  oaTitle: string;
  saberBasico: string;
  block: string;
  descriptors: string[];
  classroomRisk: string;
  teacherInterventionTip: string;
}

export interface RubricLevel {
  level: 1 | 2 | 3 | 4;
  label: string;
  range: string;
  descriptor: string;
}

export interface RubricDimension {
  id: string;
  criterionId: string;
  dimension: string;
  levels: RubricLevel[];
}

export interface SocraticStepOption {
  id: string;
  text: string;
  isRightDirection: boolean;
  feedback: string;
}

export interface SocraticStep {
  id: string;
  stepTitle: string;
  question: string;
  clue?: string;
  options: SocraticStepOption[];
}

export interface ChallengeOption {
  id: string;
  text: string;
  isCorrect: boolean;
  wrongHintBrief: string;
}

export interface ContextCard {
  badge: string;
  title: string;
  body: string;
  highlight?: string;
}

export interface ReinforcementChallenge {
  id: string;
  type: ChallengeType;
  typeLabel: string;
  prompt: string;
  contextCard?: ContextCard;
  options: ChallengeOption[];
  positiveFeedback: string;
  socraticMiniHint: string;
}

export interface ChallengeItem {
  id: string;
  conceptTag: string;
  conceptLabel: string;
  type: ChallengeType;
  typeLabel: string;
  criterionId: string;
  oaId: string;
  saberBasico: string;
  prompt: string;
  contextCard?: ContextCard;
  options: ChallengeOption[];
  positiveFeedback: string;
  missionConnection: string;
  points: number;
  socraticTree: SocraticStep[];
  reinforcementChallenge: ReinforcementChallenge;
}

export interface HelperPoster {
  title: string;
  subtitle: string;
  items: {
    label: string;
    detail: string;
  }[];
}

export type ClassroomResourceKind =
  | 'dialogue'
  | 'cards'
  | 'worksheet'
  | 'reading'
  | 'protocol';

export interface DialogueTurn {
  speaker: string;
  roleBadge?: string;
  tone?: 'neutral' | 'weak' | 'strong' | 'highlight';
  text: string;
  teacherNote?: string;
}

export interface PrintableCardItem {
  id: string;
  tag?: string;
  category?: string;
  front: string;
  backHint?: string;
}

export interface WorksheetField {
  label: string;
  hint?: string;
  lines?: number;
  checklist?: string[];
}

export interface ClassroomResource {
  id: string;
  sessionBadge: string;
  title: string;
  subtitle: string;
  kind: ClassroomResourceKind;
  durationRef?: string;
  grouping?: string;
  classroomPurpose: string;
  openingQuestions?: string[];
  teacherTip?: string;
  hasTimer?: boolean;
  dialogue?: {
    topic: string;
    setting: string;
    turns: DialogueTurn[];
    closingQuestion?: string;
  };
  readingText?: {
    headline: string;
    body: string[];
    sourceNote?: string;
  };
  cards?: {
    instructions: string;
    items: PrintableCardItem[];
  };
  worksheet?: {
    instructions: string;
    topicsBank?: string[];
    sections: WorksheetField[];
  };
}

export interface SdaExtraPrintable {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  instructions: string;
  sections: WorksheetField[];
}

export interface StationDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  phase: string;
  sessionsRef: string;
  icon: string;
  accentColor: 'amber' | 'teal' | 'indigo' | 'rose' | 'emerald' | 'sky' | 'purple';
  criterionIds: string[];
  oaIds: string[];
  saberBasicoSummary: string;
  introStory: string;
  helperPoster: HelperPoster;
  classroomResources?: ClassroomResource[];
  challenges: ChallengeItem[];
  starReflection?: {
    title: string;
    prompt: string;
  };
}

export interface SimulatorFormatOption {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  strengths: string;
}

export interface SimulatorTopicOption {
  id: string;
  title: string;
  globalHook: string;
  personalHook: string;
  badge: string;
  emoji: string;
}

export type IllustrationSvgId =
  | 'water-cycle'
  | 'urban-bees'
  | 'coastal-care'
  | 'no-credit-photo'
  | 'civic-shade'
  | 'civic-crosswalk'
  | 'civic-reading'
  | 'civic-aggressive-note'
  | 'debate-homework'
  | 'debate-playground'
  | 'debate-club'
  | 'debate-shouting'
  | 'review-book'
  | 'review-cinema'
  | 'review-sports'
  | 'review-cliche'
  | 'poem-wave'
  | 'poem-tree'
  | 'poem-comet'
  | 'poem-mismatch'
  | 'theater-lantern'
  | 'theater-bridge'
  | 'theater-mill'
  | 'theater-no-stage-dir'
  | 'conclave-ball'
  | 'conclave-turns'
  | 'conclave-quiet'
  | 'conclave-no-consensus'
  | 'press-recycling'
  | 'press-paper'
  | 'press-compost'
  | 'press-fake-alert'
  | 'club-iceberg-loyalty'
  | 'club-iceberg-justice'
  | 'club-iceberg-freedom'
  | 'club-literal-only'
  | 'aid-card-rain'
  | 'aid-card-lantern'
  | 'aid-card-leaf'
  | 'aid-noisy-design'
  | 'report-canteen'
  | 'report-patio'
  | 'report-screens'
  | 'report-copyright-alert'
  | 'maze-forest'
  | 'maze-clock'
  | 'maze-lighthouse'
  | 'maze-broken-link'
  | 'interview-janitor'
  | 'interview-librarian'
  | 'interview-elder'
  | 'interview-closed-alert'
  | 'gallery-lighthouse'
  | 'gallery-garden'
  | 'gallery-stage'
  | 'gallery-flat-alert'
  | 'click-recess'
  | 'click-bicycle'
  | 'click-library'
  | 'click-bias-alert'
  | 'rhythm-rain'
  | 'rhythm-playground'
  | 'rhythm-star'
  | 'rhythm-forced-alert'
  | 'bookclub-dragon'
  | 'bookclub-detective'
  | 'bookclub-turtle'
  | 'bookclub-nospoiler'
  | 'diary-pride'
  | 'diary-relief'
  | 'diary-friendship'
  | 'diary-checklist'
  | 'radio-garden'
  | 'radio-library'
  | 'radio-sports'
  | 'radio-alert'
  | 'tale-key'
  | 'tale-feather'
  | 'tale-map'
  | 'tale-alert'
  | 'bio-milestones'
  | 'bio-friends'
  | 'bio-projects'
  | 'bio-alert'
  | 'voices-grandpa'
  | 'voices-neighbor'
  | 'voices-artisan'
  | 'voices-alert'
  | 'verify-infographic'
  | 'verify-podcast'
  | 'verify-report'
  | 'verify-alert'
  | 'transmedia-podcast'
  | 'transmedia-video'
  | 'transmedia-chroma'
  | 'transmedia-alert'
  | 'manual-corridor'
  | 'manual-patio'
  | 'manual-materials'
  | 'manual-alert'
  | 'podcast-ocean'
  | 'podcast-climate'
  | 'podcast-water'
  | 'podcast-alert'
  | 'portrait-family'
  | 'portrait-hero'
  | 'portrait-neighbor'
  | 'portrait-alert'
  | 'healthy-family-plan'
  | 'healthy-design-tricks'
  | 'healthy-resist-shield'
  | 'healthy-alert'
  | 'identity-footprint'
  | 'identity-diverse'
  | 'identity-audience'
  | 'identity-alert'
  | 'stand-campaign'
  | 'stand-help'
  | 'stand-mend'
  | 'stand-alert'
  | 'privacy-shield'
  | 'privacy-radar'
  | 'privacy-bait'
  | 'privacy-alert'
  | 'rel-balance'
  | 'rel-script'
  | 'rel-safe'
  | 'rel-alert'
  | 'media-ads'
  | 'media-remix'
  | 'media-headline'
  | 'media-alert'
  | 'tour-facts'
  | 'tour-blocks'
  | 'tour-3d'
  | 'tour-alert'
  | 'mystery-map'
  | 'mystery-broadcast'
  | 'mystery-3d'
  | 'mystery-alert'
  | 'odds-scale'
  | 'odds-list'
  | 'odds-spinner'
  | 'odds-alert'
  | 'maker-wedo'
  | 'maker-sensors'
  | 'maker-3d'
  | 'maker-alert'
  | 'port-curate'
  | 'port-audit'
  | 'port-stage'
  | 'port-alert'
  | 'g4-pii' | 'g4-emo' | 'g4-com'
  | 'g4-risk' | 'g4-stand' | 'g4-sift'
  | 'g4-inf' | 'g4-phi' | 'g4-grp'
  | 'g4-trap' | 'g4-alt' | 'g4-trk'
  | 'g4-pie' | 'g4-peer' | 'g4-esc'
  | 'g4-mend' | 'g4-rep' | 'g4-hab'
  | 'g4-spr' | 'g4-ani' | 'g4-fbk'
  | 'g4-mov' | 'g4-var' | 'g4-dbg'
  | 'g4-stat' | 'g4-cond' | 'g4-bal'
  | 'g4-cur' | 'g4-aud' | 'g4-pre'
  | 'g4-alert'
  | 'g3-cha' | 'g3-med' | 'g3-att'
  | 'g3-pwd' | 'g3-prv' | 'g3-gam'
  | 'g3-fpt' | 'g3-ice' | 'g3-rng'
  | 'g3-hrt' | 'g3-res' | 'g3-rep'
  | 'g3-src' | 'g3-alt' | 'g3-trn'
  | 'g3-emo' | 'g3-jok' | 'g3-pen'
  | 'g3-dat' | 'g3-cht'
  | 'g3-art' | 'g3-cod'
  | 'g3-pl' | 'g3-an'
  | 'g3-cur' | 'g3-prd' | 'g3-prs'
  | 'g3-alert';

export interface SimulatorDecisionOption {
  id: string;
  label: string;
  previewText: string;
  score: 1 | 2 | 3 | 4;
  feedback: string;
  imageSvgId?: IllustrationSvgId;
  attribution?: string;
}

export interface SimulatorDecisionStep {
  id: string;
  order: number;
  title: string;
  instruction: string;
  rubricDimensionId: string;
  criterionId: string;
  tip: string;
  options: SimulatorDecisionOption[];
}

export interface FinalSimulatorDefinition {
  title: string;
  subtitle: string;
  intro: string;
  formats: SimulatorFormatOption[];
  topics: SimulatorTopicOption[];
  steps: SimulatorDecisionStep[];
  metacognition: {
    title: string;
    dianaPrompt: string;
    dianaAxes: { id: string; label: string }[];
    exitTicketPrompt: string;
    exitTicketChoices: string[];
  };
}

export interface SdaMission {
  badge: string;
  headline: string;
  contextStory: string;
  challengeQuestion: string;
  finalProductTitle: string;
  finalProductDescription: string;
  emotionalPause: string;
  campBaseNote: string;
}

export interface SdaDefinition {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subject: string;
  stage: string;
  grade: string;
  trimester: string;
  sessionsCount: number;
  thread: string;
  mission: SdaMission;
  glossary: GlossaryItem[];
  competencies: CompetencyDef[];
  criteria: CriterionDef[];
  rubric: RubricDimension[];
  stations: StationDefinition[];
  finalSimulator: FinalSimulatorDefinition;
  extraPrintables?: SdaExtraPrintable[];
}

// --- Progress & Evaluation Models (localStorage now, Firebase-ready) ---

export type AttemptOutcome = 'first_try' | 'with_scaffolding' | 'needs_support';

export interface ChallengeAttemptRecord {
  challengeId: string;
  stationId: string;
  criterionId: string;
  oaId: string;
  conceptTag: string;
  conceptLabel: string;
  firstTryCorrect: boolean;
  socraticDialogTriggered: boolean;
  socraticStepsCompleted: number;
  reinforcementRequired: boolean;
  reinforcementPassed: boolean;
  reinforcementFirstTry?: boolean;
  outcome: AttemptOutcome;
  pointsEarned: number;
  maxPoints: number;
  timestamp: string;
}

export interface SimulatorResultRecord {
  completed: boolean;
  formatId: string;
  topicId: string;
  selections: Record<string, string>; // stepId -> optionId
  dimensionScores: Record<string, number>; // rubricDimensionId -> 1..4
  averageScore: number;
  dianaRatings: Record<string, number>; // axisId -> 1..4
  exitTicketChoice: string;
  completedAt?: string;
}

export interface StudentSdaProgress {
  sdaId: string;
  studentAlias: string;
  startedAt: string;
  updatedAt: string;
  unlockedStationIndex: number;
  completedStationIds: string[];
  attempts: Record<string, ChallengeAttemptRecord>;
  simulatorResult: SimulatorResultRecord | null;
}

export interface SdaCatalogEntry {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subject: string;
  grade: string;
  trimester: string;
  thread: string;
  sessionsCount: number;
  icon: string;
  accentColor: 'amber' | 'teal' | 'indigo' | 'rose' | 'emerald' | 'sky' | 'purple';
  status: 'available' | 'coming_soon';
  expectedFile: string;
  sda?: SdaDefinition;
}
