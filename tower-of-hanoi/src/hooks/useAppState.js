import { useState } from 'react';

export default function useAppState() {
  const [currentPage, setCurrentPage] = useState('start');
  const [settings, setSettings] = useState({ diskCount: 3 });
  const [results, setResults] = useState(null);

  return {
    currentPage,
    setCurrentPage,
    settings,
    setSettings,
    results,
    setResults,
  };
}