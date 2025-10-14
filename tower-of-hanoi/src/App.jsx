import { useState } from 'react';
import StartPage from './components/StartPage';
import GamePage from './components/GamePage';
import ResultsPage from './components/ResultsPage';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('start');

  const renderPage = () => {
    switch (currentPage) {
      case 'start':
        return <StartPage setCurrentPage={setCurrentPage} />;
      case 'game':
        return <GamePage setCurrentPage={setCurrentPage} />;
      case 'results':
        return <ResultsPage setCurrentPage={setCurrentPage} />;
      default:
        return <StartPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;