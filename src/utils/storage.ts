import {
  AppSettings,
  CustomCategory,
  CustomQuestion,
  GameSessionRecord,
  PlayersConfig,
} from '../types';

const KEYS = {
  PLAYERS: 'between_us_v1_players',
  FAVORITES: 'between_us_v1_favorites',
  CUSTOM_QUESTIONS: 'between_us_v1_custom_questions',
  CUSTOM_CATEGORIES: 'between_us_v1_custom_categories',
  HISTORY: 'between_us_v1_history',
  SETTINGS: 'between_us_v1_settings',
  DAILY: 'between_us_v1_daily',
  STICKERS: 'between_us_v1_collected_stickers',
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadPlayers(): PlayersConfig {
  return safeParse<PlayersConfig>(localStorage.getItem(KEYS.PLAYERS), {
    player1: '',
    player2: '',
  });
}

export function savePlayers(players: PlayersConfig): void {
  localStorage.setItem(KEYS.PLAYERS, JSON.stringify(players));
}

export function loadFavorites(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.FAVORITES), []);
}

export function saveFavorites(ids: string[]): void {
  localStorage.setItem(KEYS.FAVORITES, JSON.stringify(ids));
}

export function loadCustomQuestions(): CustomQuestion[] {
  return safeParse<CustomQuestion[]>(
    localStorage.getItem(KEYS.CUSTOM_QUESTIONS),
    []
  );
}

export function saveCustomQuestions(items: CustomQuestion[]): void {
  localStorage.setItem(KEYS.CUSTOM_QUESTIONS, JSON.stringify(items));
}

export function loadCustomCategories(): CustomCategory[] {
  return safeParse<CustomCategory[]>(
    localStorage.getItem(KEYS.CUSTOM_CATEGORIES),
    []
  );
}

export function saveCustomCategories(items: CustomCategory[]): void {
  localStorage.setItem(KEYS.CUSTOM_CATEGORIES, JSON.stringify(items));
}

export function loadHistory(): GameSessionRecord[] {
  return safeParse<GameSessionRecord[]>(localStorage.getItem(KEYS.HISTORY), []);
}

export function saveHistory(records: GameSessionRecord[]): void {
  localStorage.setItem(KEYS.HISTORY, JSON.stringify(records));
}

export function appendHistoryRecord(
  record: GameSessionRecord
): GameSessionRecord[] {
  const current = loadHistory();
  const updated = [record, ...current];
  saveHistory(updated);
  return updated;
}

export function loadSettings(): AppSettings {
  return safeParse<AppSettings>(localStorage.getItem(KEYS.SETTINGS), {
    reduceMotion: false,
    soundEnabled: true,
  });
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

export function loadCollectedStickers(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.STICKERS), []);
}

export function saveCollectedStickers(ids: string[]): void {
  localStorage.setItem(KEYS.STICKERS, JSON.stringify(ids));
}

export function clearHistoryStorage(): void {
  localStorage.removeItem(KEYS.HISTORY);
}

export function clearAllLocalData(): void {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDeterministicDailyIndex(totalCount: number): number {
  const dateKey = getTodayDateKey();
  const cached = safeParse<{dateKey: string; index: number} | null>(
    localStorage.getItem(KEYS.DAILY),
    null
  );
  if (cached && cached.dateKey === dateKey && cached.index < totalCount) {
    return cached.index;
  }
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const index = totalCount > 0 ? hash % totalCount : 0;
  localStorage.setItem(KEYS.DAILY, JSON.stringify({dateKey, index}));
  return index;
}
