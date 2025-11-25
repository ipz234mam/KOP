import React from 'react';
import useGameLogic from '../hooks/useGameLogic';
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

function GamePage({ setCurrentPage, settings, setResults }) {
  const {
    diskCount,
    setDiskCount,
    stacks,
    selected,
    moveCount,
    reset,
    selectTopDisk,
    cancelSelection,
    canMoveTo,
    moveTo,
  } = useGameLogic(settings.diskCount);

  
  React.useEffect(() => {
    if (settings.diskCount !== diskCount) {
      setDiskCount(settings.diskCount);
    }
    
  }, [settings.diskCount]);

  
  React.useEffect(() => {
    const isWinningPeg = (peg) => {
      if (peg.length !== diskCount) return false;
      for (let i = 0; i < diskCount; i += 1) {
        if (peg[i] !== diskCount - i) return false;
      }
      return true;
    };

    const startingPegIndex = 0;
    const winningPegIndex = stacks.findIndex((peg, idx) => idx !== startingPegIndex && isWinningPeg(peg));

    if (winningPegIndex !== -1) {
      setResults({ moves: moveCount, diskCount, winningPeg: winningPegIndex });
      setCurrentPage('results');
    }
  }, [stacks, diskCount, moveCount, setResults, setCurrentPage]);

  const onTowerClick = idx => {
    if (selected) {
      
      if (canMoveTo(idx)) {
        moveTo(idx);
      } else {
        
        cancelSelection();
      }
      return;
    }
    
    selectTopDisk(idx);
  };

  const onFinish = () => {
    setResults({ moves: moveCount, diskCount });
    setCurrentPage('results');
  };

  return (
    <div className="game-page">
      <h1>Ханойські башти</h1>

      <div style={{ marginBottom: 12 }}>
        <strong style={{ color: '#000' }}>Диски:</strong> {diskCount} &nbsp;&nbsp;
        <strong style={{ color: '#000' }}>Рухи:</strong> {moveCount}
      </div>

      <div className="towers" role="group" aria-label="towers">
        {stacks.map((peg, pegIdx) => (
          <div
            key={pegIdx}
            className="tower"
            onClick={() => onTowerClick(pegIdx)}
            style={{ cursor: 'pointer' }}
            aria-label={`Башта ${String.fromCharCode(65 + pegIdx)}`}
          >
            <div className="rod" />
            <div className="disks-stack">
              {peg.map((disk) => {
                
                const minPercent = 30; 
                const maxPercent = 90; 
                const scaleDenom = Math.max(1, diskCount - 1);
                const widthPercent = Math.round(
                  minPercent + ((disk - 1) / scaleDenom) * (maxPercent - minPercent)
                );

                return (
                  <div
                    key={`${pegIdx}-${disk}`}
                    className={`disk${selected && selected.peg === pegIdx && selected.disk === disk ? ' selected' : ''}`}
                    style={{
                      width: `${widthPercent}%`,                   
                      maxWidth: '100%',
                      background: diskColors[(disk - 1) % diskColors.length],
                      zIndex: 1000 - disk,
                      margin: '4px auto',
                      boxSizing: 'border-box',
                    }}
                  >
                    Диск {disk}
                  </div>
                );
              })}
            </div>
            <h2 style={{ color: '#000', fontSize: '0.95rem', position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)', margin: 0 }}>
              Башта {String.fromCharCode(65 + pegIdx)}
            </h2>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <button className="button" onClick={() => reset(diskCount)}>
          Скинути
        </button>
        <button className="button" style={{ marginLeft: 12 }} onClick={onFinish}>
          Завершити гру
        </button>
      </div>
      {selected && (
        <div style={{ marginTop: 12, color: '#007bff', fontWeight: 'bold' }}>
          Вибрано: Диск {selected.disk} з Башти {String.fromCharCode(65 + selected.peg)}
        </div>
      )}
    </div>
  );
}

export default GamePage;