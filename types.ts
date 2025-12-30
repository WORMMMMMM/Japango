export interface WordItem {
  id: string; // Unique ID for tracking
  japanese: string; // The word (Kanji or Kana)
  reading: string;  // Kana reading
  chinese: string;  // Chinese meaning
}

export enum QuizMode {
  JP_KANJI_TO_CN = 'JP_KANJI_TO_CN', // Show Kanji, guess Chinese
  JP_KANA_TO_CN = 'JP_KANA_TO_CN',   // Show Kana, guess Chinese
  CN_TO_JP = 'CN_TO_JP',             // Show Chinese, guess Japanese
}

export enum AppState {
  DASHBOARD = 'DASHBOARD',
  UPLOAD = 'UPLOAD',
  PROCESSING = 'PROCESSING',
  QUIZ_SETUP = 'QUIZ_SETUP',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
  MISTAKES_LIST = 'MISTAKES_LIST',
  ERROR = 'ERROR'
}

export interface Question {
  id: number;
  word: WordItem;
  options: WordItem[];
  correctOptionIndex: number;
}

export interface WordProgress {
  correctCount: number;
  wrongCount: number;
  lastReviewed: number; // Timestamp
  isMistake: boolean;
}

export interface UserProgress {
  [wordId: string]: WordProgress;
}
