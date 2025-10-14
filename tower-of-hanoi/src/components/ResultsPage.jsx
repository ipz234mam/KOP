import React from 'react';
import '../styles/ResultsPage.css';

function ResultsPage({ setCurrentPage }) {
  return (
    <div className="results-container">
      <h1>Результати</h1>
      <p>Гру завершено!</p>
      <button className="button" onClick={() => setCurrentPage('start')}>
        На головну
      </button>
    </div>
  );
}

export default ResultsPage;