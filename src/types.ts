export type BuiltInCategoryId =
  | 'beyond-us'
  | 'remember-when'
  | 'what-if'
  | 'late-night-talks'
  | 'no-context'
  | 'someday'
  | 'little-things'
  | 'how-well';

export type CategoryId = BuiltInCategoryId | string;

export type GameModeId =
  | 'take-turns'
  | 'both-answer'
  | 'random-mix'
  | 'deep-talk'
  | 'quick-talk';

export type VibeLevel = 'santai' | 'seru' | 'mendalam' | 'semua';

export type QuestionDepth = 'LIGHT' | 'THOUGHTFUL' | 'DEEP';

export type DepthFilter = QuestionDepth | 'ALL';

export type RoundOption = 5 | 10 | 15 | 'endless';

export type SpecialQuestionType =
  | 'SOLO_TURN'
  | 'BOTH_ANSWER'
  | 'GUESS_PARTNER'
  | 'DOUBLE_TROUBLE'
  | 'FOLLOW_UP';

export interface QuestionItem {
  id: string;
  categoryId: CategoryId;
  text: string;
  vibe: 'santai' | 'seru' | 'mendalam';
  depth: QuestionDepth;
  quick: boolean;
  deep: boolean;
  specialType: SpecialQuestionType;
  followUps: string[];
  isCustom?: boolean;
  includeInRandomMix?: boolean;
}

export interface CustomQuestion {
  id: string;
  categoryId: CategoryId;
  text: string;
  vibe: 'santai' | 'seru' | 'mendalam';
  depth?: QuestionDepth;
  includeInRandomMix: boolean;
  createdAt: string;
}

export interface CustomCategory {
  id: string;
  name: string;
  description: string;
  accentColor: string;
  secondaryColor: string;
  createdAt: string;
}

export interface CategoryMeta {
  id: BuiltInCategoryId;
  name: string;
  indonesianSubtitle: string;
  description: string;
  primaryBg: string;
  secondaryBg: string;
  textColor: string;
  badgeColor: string;
  motif:
    | 'editorial'
    | 'polaroid'
    | 'whimsy'
    | 'night'
    | 'loud'
    | 'travel'
    | 'daily'
    | 'quiz';
  stampLabel: string;
}

export interface GameModeMeta {
  id: GameModeId;
  name: string;
  tagline: string;
  description: string;
  bgColor: string;
  textColor: string;
  accentColor: string;
}

export interface PlayersConfig {
  player1: string;
  player2: string;
}

export interface SessionQuestionEntry {
  questionId: string;
  text: string;
  categoryId: string;
  categoryName: string;
  depth: QuestionDepth;
  playerName: string;
  status: 'answered' | 'skipped';
  shownAt: string;
}

export interface UsedQuestionRecord {
  questionId: string;
  questionText: string;
  categoryId: string;
  categoryName: string;
  depth: QuestionDepth;
  firstShownAt: string;
  playerName: string;
  sessionId: string;
  wasSkipped?: boolean;
}

export interface GameSessionRecord {
  id: string;
  dateISO: string;
  totalRounds?: number;
  totalPlayed: number;
  totalAnswered: number;
  totalSkipped?: number;
  categories: string[];
  mode: GameModeId;
  vibe: VibeLevel;
  roundSetting: RoundOption;
  player1Name: string;
  player2Name: string;
  player1Turns: number;
  player2Turns: number;
  questionsLog?: SessionQuestionEntry[];
}

export interface AppSettings {
  reduceMotion: boolean;
  soundEnabled: boolean;
}

export type PageRoute =
  | 'home'
  | 'player-setup'
  | 'flip-and-talk'
  | 'categories'
  | 'category-detail'
  | 'favorites'
  | 'custom-questions'
  | 'history'
  | 'settings';
