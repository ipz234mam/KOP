import React from 'react';
import useAppState from './hooks/useAppState';
import StartPage from './components/StartPage';
import GamePage from './components/GamePage';
import ResultsPage from './components/ResultsPage';
import './styles/App.css';

function App() {
  const { currentPage, setCurrentPage, settings, setSettings, results, setResults } = useAppState();

  const renderPage = () => {
    switch (currentPage) {
      case 'start':
        return <StartPage setCurrentPage={setCurrentPage} settings={settings} setSettings={setSettings} />;
      case 'game':
        return <GamePage setCurrentPage={setCurrentPage} settings={settings} setResults={setResults} />;
      case 'results':
        return <ResultsPage setCurrentPage={setCurrentPage} results={results} />;
      default:
        return <StartPage setCurrentPage={setCurrentPage} settings={settings} setSettings={setSettings} />;
    }
  };

  return <div className="App">{renderPage()}</div>;
}

export default App;