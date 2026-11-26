import {QuestionItem} from '../types';
import {
  BEYOND_US_RAW,
  buildCategoryQuestions,
  LATE_NIGHT_TALKS_RAW,
  REMEMBER_WHEN_RAW,
  WHAT_IF_RAW,
} from './questionsPart1';
import {
  HOW_WELL_RAW,
  LITTLE_THINGS_RAW,
  NO_CONTEXT_RAW,
  SOMEDAY_RAW,
} from './questionsPart2';

export const BUILT_IN_QUESTIONS: QuestionItem[] = [
  ...buildCategoryQuestions('beyond-us', BEYOND_US_RAW),
  ...buildCategoryQuestions('remember-when', REMEMBER_WHEN_RAW),
  ...buildCategoryQuestions('what-if', WHAT_IF_RAW),
  ...buildCategoryQuestions('late-night-talks', LATE_NIGHT_TALKS_RAW),
  ...buildCategoryQuestions('no-context', NO_CONTEXT_RAW),
  ...buildCategoryQuestions('someday', SOMEDAY_RAW),
  ...buildCategoryQuestions('little-things', LITTLE_THINGS_RAW),
  ...buildCategoryQuestions('how-well', HOW_WELL_RAW),
];
