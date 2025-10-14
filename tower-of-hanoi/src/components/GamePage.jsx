import React, { useState } from 'react';
import '../styles/GamePage.css';

const diskColors = [
  'linear-gradient(90deg, #ff9800 0%, #ffc107 100%)',
  'linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)',
  'linear-gradient(90deg, #2196f3 0%, #00bcd4 100%)',
  'linear-gradient(90deg, #e91e63 0%, #f06292 100%)',
  'linear-gradient(90deg, #9c27b0 0%, #ba68c8 100%)',
  'linear-gradient(90deg, #795548 0%, #a1887f 100%)',
  'linear-gradient(90deg, #607d8b 0%, #90a4ae 100%)',
];

function GamePage({ setCurrentPage }) {
  const [diskCount, setDiskCount] = useState(3);
  const [selectedDisk, setSelectedDisk] = useState(null);

  const disks = Array.from({ length: diskCount }, (_, i) => diskCount - i);

  const handleSelect = (disk) => {
    setSelectedDisk(disk);
  };

  return (
    <div className="game-page">
      <h1>Ханойські башти</h1>
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="diskCount" style={{ fontWeight: 'bold', marginRight: '10px' }}>
          Кількість дисків:
        </label>
        <select
          id="diskCount"
          value={diskCount}
          onChange={e => {
            setDiskCount(Number(e.target.value));
            setSelectedDisk(null);
          }}
          style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '16px' }}
        >
          {[3,4,5,6,7].map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="towers">
        <div className="tower" id="towerA">
          <h2>Башта A</h2>
          <div className="rod"></div>
          <div className="disks-stack">
            {disks.map((disk, idx) => (
              <div
                key={disk}
                className={`disk${selectedDisk === disk ? ' selected' : ''}`}
                style={{
                  width: `${60 + disk * 20}px`,
                  background: diskColors[disk - 1],
                  zIndex: diskCount - disk,
                  left: `calc(50% - ${(60 + disk * 20)/2}px)`,
                }}
                onClick={() => handleSelect(disk)}
              >
                Диск {disk}
              </div>
            ))}
          </div>
        </div>
        <div className="tower" id="towerB">
          <h2>Башта B</h2>
          <div className="rod"></div>
        </div>
        <div className="tower" id="towerC">
          <h2>Башта C</h2>
          <div className="rod"></div>
        </div>
      </div>
      {selectedDisk && (
        <div style={{ margin: '20px', fontWeight: 'bold', color: '#007bff' }}>
          Вибрано: Диск {selectedDisk}
        </div>
      )}
      <button className="button" onClick={() => setCurrentPage('results')}>
        Завершити гру
      </button>
    </div>
  );
}

export default GamePage;