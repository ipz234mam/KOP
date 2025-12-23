import { useState, useEffect } from 'react';

const STORAGE_KEY = 'hanoi_settings';

/**
 * Завантажує налаштування з localStorage.
 * @returns {Object} Об'єкт з diskCount та timed.
 */
function loadSettings() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return { diskCount: 3, timed: false };
		const parsed = JSON.parse(raw);
		return {
			diskCount: parsed.diskCount ?? 3,
			timed: parsed.timed ?? false,
		};
	} catch (e) {
		return { diskCount: 3, timed: false };
	}
}

/**
 * 
 * @returns {Object} 
 */
export default function useAppState() {
  const [currentPage, setCurrentPage] = useState('start');
  const [settings, setSettings] = useState(() => loadSettings());
  const [results, setResults] = useState([]); 

  useEffect(() => {
    try {
      const toSave = {
        diskCount: Number(settings.diskCount ?? 3),
        timed: !!settings.timed,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      // ignore
    }
  }, [settings]);

  /**
   * 
   * @param {Object} res 
   */
  const addResult = (res) => {
    setResults(prev => {
      const entry = { ...(res || {}), createdAt: Date.now() };
      return [...(prev || []), entry];
    });
  };

  
  const clearResults = () => setResults([]);
  
  return {
    currentPage,
    setCurrentPage,
    settings,
    setSettings,
    results,
    addResult,
    clearResults,
  };
}