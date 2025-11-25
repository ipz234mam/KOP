import React from 'react';
import '../styles/ResultsPage.css';

function ResultsPage({ setCurrentPage, results }) {
  return (
    <div className="results-container">
      <h1>Результати</h1>
      {results ? (
        <>
          <p>Диски: {results.diskCount ?? '—'}</p>
          <p>Рухи: {results.moves}</p>
        </>
      ) : (
        <p>Немає результатів</p>
      )}
      <div style={{ marginTop: 16 }}>
        <button className="button" onClick={() => setCurrentPage('start')}>
          На головну
        </button>
      </div>
    </div>
  );
}

export default ResultsPage;