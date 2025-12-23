import React from 'react';
import useGameLogic from '../hooks/useGameLogic';
import '../styles/GamePage.css';
import CompletionModal from './CompletionModal';
import LossModal from './LossModal';

const diskColors = [
  'linear-gradient(90deg, #ff9800 0%, #ffc107 100%)',
  'linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)',
  'linear-gradient(90deg, #2196f3 0%, #00bcd4 100%)',
  'linear-gradient(90deg, #e91e63 0%, #f06292 100%)',
  'linear-gradient(90deg, #9c27b0 0%, #ba68c8 100%)',
  'linear-gradient(90deg, #795548 0%, #a1887f 100%)',
  'linear-gradient(90deg, #607d8b 0%, #90a4ae 100%)',
];

function GamePage({ setCurrentPage, settings, addResult, setSettings }) {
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

  
  const [startTime, setStartTime] = React.useState(() => Date.now());
  const [elapsedSec, setElapsedSec] = React.useState(0);

  const targetTimeSec = settings.timed ? {3:30,4:45,5:60,6:120,7:180}[diskCount] : null;
  const [remainingTime, setRemainingTime] = React.useState(targetTimeSec || 0);

  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalResults, setModalResults] = React.useState(null);
  const [lossModalOpen, setLossModalOpen] = React.useState(false);

  React.useEffect(() => {
    setDiskCount(settings.diskCount);
    reset(settings.diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    const newTarget = settings.timed ? {3:30,4:45,5:60,6:120,7:180}[settings.diskCount] : 0;
    setRemainingTime(newTarget);
  }, [settings.diskCount]);

  React.useEffect(() => {
    const id = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
      if (settings.timed && remainingTime > 0) {
        setRemainingTime(prev => prev - 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [startTime, remainingTime, settings.timed]);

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
      const duration = Math.floor((Date.now() - (startTime || Date.now())) / 1000);
      const passedTime = settings.timed ? duration <= (targetTimeSec || 0) : true;
      const res = { moves: moveCount, diskCount, winningPeg: winningPegIndex, duration, passedTime };
      if (typeof addResult === 'function') addResult(res);
      setModalResults(res);
      setModalOpen(true);
    }
  }, [stacks, diskCount, moveCount,  startTime, settings.timed, targetTimeSec]);

  React.useEffect(() => {
    if (settings.timed && remainingTime <= 0 && !lossModalOpen) {
      setLossModalOpen(true);
    }
  }, [remainingTime, settings.timed, lossModalOpen]);

  /**
   * Обробляє натискання на башту для вибору або переміщення диска.
   * @param {number} idx 
   */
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
    const duration = Math.floor((Date.now() - (startTime || Date.now())) / 1000);
    const passedTime = settings.timed ? duration <= (targetTimeSec || 0) : true;
    if (typeof addResult === 'function') addResult({ moves: moveCount, diskCount, duration, passedTime });
    setCurrentPage('results');
  };

  
  const handleReplay = () => {
    reset(diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    setRemainingTime(targetTimeSec || 0);
    setModalOpen(false);
  };

  
  const handleNext = () => {
    const next = Math.min(7, Math.max(3, diskCount + 1));
    if (setSettings) {
      setSettings(prev => ({ ...(prev || {}), diskCount: next }));
    }
    setModalOpen(false);
  };

  
  const handleViewResults = () => {
    setModalOpen(false);
    setCurrentPage('results');
  };

  
  const handleExit = () => {
    setModalOpen(false);
    setCurrentPage('start');
  };

  
  const handleLossReplay = () => {
    reset(diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    setRemainingTime(targetTimeSec || 0);
    setLossModalOpen(false);
  };

  
  const handleLossExit = () => {
    setCurrentPage('start');
    setLossModalOpen(false);
  };

  return (
    <div className="game-page">
      <h1>Ханойські башти</h1>

      <div style={{ marginBottom: 12 }}>
        <strong style={{ color: '#000' }}>Диски:</strong> {diskCount} &nbsp;&nbsp;
        <strong style={{ color: '#000' }}>Рухи:</strong> {moveCount} &nbsp;&nbsp;
        <strong style={{ color: '#000' }}>Час:</strong> {Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}
        {settings.timed && (
          <span style={{ marginLeft: 12, color: remainingTime <= 10 ? '#d9534f' : '#000' }}>
            (Залишилось: {remainingTime} сек)
          </span>
        )}
      </div>

      <div className="towers" role="group" aria-label="towers">
        {stacks.map((peg, pegIdx) => (
          <div
            key={pegIdx}
            className="tower"
            onClick={() => onTowerClick(pegIdx)}
            style={{ '--disk-count': diskCount, cursor: 'pointer' }}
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
                      textAlign: 'center',
                      color: '#000',
                      fontWeight: 'bold',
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

      <CompletionModal
        open={modalOpen}
        results={modalResults}
        onReplay={handleReplay}
        onNext={handleNext}
        onViewResults={handleViewResults}
        onExit={handleExit}
        nextDisabled={diskCount >= 7}
      />
      <LossModal open={lossModalOpen} onReplay={handleLossReplay} onExit={handleLossExit} />
    </div>
  );
}

export default GamePage;