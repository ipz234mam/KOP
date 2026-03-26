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

const useGameStore = create((set, get) => ({
  settings: loadSettings(),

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
