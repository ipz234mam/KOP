import React from 'react';
import '../styles/ResultsPage.css';

function formatDuration(sec) {
  if (typeof sec !== 'number' || Number.isNaN(sec)) return '—';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleString();
}

function ResultsPage({ setCurrentPage, results, clearResults }) {
  const [selectedIdx, setSelectedIdx] = React.useState(null);

  if (!results || results.length === 0) {
    return (
      <div className="results-container">
        <h1>Результати</h1>
        <p>Немає результатів</p>
        <div style={{ marginTop: 16 }}>
          <button className="button" onClick={() => setCurrentPage('start')}>
            На головну
          </button>
          <button
            className="button"
            style={{ marginLeft: 8, background: '#dc3545' }}
            onClick={() => {
              if (typeof clearResults === 'function') clearResults();
              setSelectedIdx(null);
            }}
          >
            Скинути результати
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <h1>Результати</h1>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {results.map((r, idx) => (
          <li
            key={idx}
            style={{ padding: '8px 12px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
            onClick={() => setSelectedIdx(idx === selectedIdx ? null : idx)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>
                Рівень {idx + 1} пройдено за {r.moves ?? '—'} ходів у {formatDuration(r.duration ?? 0)}
              </span>
              <span style={{ color: '#666' }}>
                {r.diskCount ?? '—'} дисків
              </span>
            </div>

            {selectedIdx === idx && (
              <div style={{ marginTop: 8, color: '#333' }}>
                <div>Кількість дисків: <strong>{r.diskCount ?? '—'}</strong></div>
                <div>Ходи: <strong>{r.moves ?? '—'}</strong></div>
                <div>Час: <strong>{formatDuration(r.duration ?? 0)}</strong></div>
                <div>Дата: <strong>{formatDate(r.createdAt)}</strong></div>
                {typeof r.passedTime !== 'undefined' && <div>У межах цілі по часу: <strong>{r.passedTime ? 'Так' : 'Ні'}</strong></div>}
                {typeof r.winningPeg !== 'undefined' && <div>Переможна Башта: <strong>{String.fromCharCode(65 + r.winningPeg)}</strong></div>}
              </div>
            )}
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 16 }}>
        <button className="button" onClick={() => setCurrentPage('start')}>
          На головну
        </button>
        <button
          className="button"
          style={{ marginLeft: 8, background: '#dc3545' }}
          onClick={() => {
            if (typeof clearResults === 'function') clearResults();
            setSelectedIdx(null);
          }}
        >
          Скинути результати
        </button>
      </div>
    </div>
  );
}

export default ResultsPage;