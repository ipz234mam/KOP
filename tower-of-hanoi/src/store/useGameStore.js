import { create } from 'zustand';

const STORAGE_SETTINGS_KEY = 'hanoi_settings';
const STORAGE_RESULTS_KEY = 'hanoi_results';

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (!raw) return { diskCount: 3, timed: false };
    const parsed = JSON.parse(raw);
    return {
      diskCount: parsed.diskCount ?? 3,
      timed: parsed.timed ?? false,
    };
  } catch {
    return { diskCount: 3, timed: false };
  }
}

function loadResults() {
  try {
    const raw = localStorage.getItem(STORAGE_RESULTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

/**
 * Глобальний стор гри на основі Zustand.
 * Керує налаштуваннями, результатами та поточним користувачем.
 * 
 * @typedef {Object} GameSettings
 * @property {number} diskCount - Кількість дисків (3-7)
 * @property {boolean} timed - Чи активована гра на час
 * 
 * @typedef {Object} GameResult
 * @property {number} moves - Кількість зроблених ходів
 * @property {number} diskCount - Кількість дисків у грі
 * @property {number} duration - Тривалість у секундах
 * @property {boolean} passedTime - Чи витримано ліміт часу
 * @property {string} userId - Ідентифікатор користувача
 * @property {number} createdAt - Таймштамп створення
 */

const useGameStore = create((set, get) => ({
  /** @type {GameSettings} */
  settings: loadSettings(),

  /**
   * Оновлює налаштування гри та зберігає їх у localStorage.
   * @param {Partial<GameSettings> | function(GameSettings): GameSettings} newSettings 
   */
  setSettings: (newSettings) => {
    const updated =
      typeof newSettings === 'function'
        ? newSettings(get().settings)
        : { ...get().settings, ...newSettings };
    set({ settings: updated });
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(updated));
    } catch {
    }
  },

  results: loadResults(),

  addResult: (result) => {
    const entry = { ...(result || {}), createdAt: Date.now() };
    const updated = [...get().results, entry];
    set({ results: updated });
    try {
      localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(updated));
    } catch {
    }
  },

  clearResults: () => {
    set({ results: [] });
    try {
      localStorage.removeItem(STORAGE_RESULTS_KEY);
    } catch {
    }
  },

  currentUser: null,

  setCurrentUser: (user) => set({ currentUser: user }),
}));

export default useGameStore;
