import React from 'react';
import '../styles/StartPage.css';

function StartPage({ setCurrentPage, settings, setSettings }) {
  return (
    <div className="start-page">
      <h1>Ханойські башти</h1>

      <div style={{ marginTop: 16 }}>
        <label htmlFor="diskCount" style={{ fontWeight: 'bold', marginRight: 8, color: '#000' }}>
          Кількість дисків:
        </label>
        <select
          id="diskCount"
          value={settings.diskCount}
          onChange={e => setSettings(prev => ({ ...prev, diskCount: Number(e.target.value) }))}
          style={{ padding: '6px 10px', borderRadius: 6, fontSize: 16 }}
        >
          {[3, 4, 5, 6, 7].map(n => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 20 }}>
        <button className="button" onClick={() => setCurrentPage('game')}>
          Почати гру
        </button>
      </div>
    </div>
  );
}

export default StartPage;