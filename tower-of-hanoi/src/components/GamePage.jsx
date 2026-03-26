import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  TowerControl, User, Disc, RotateCcw, Clock, Hourglass, Settings, Home 
} from 'lucide-react';
import useGameLogic from '../hooks/useGameLogic';
import useGameStore from '../store/useGameStore';
import CompletionModal from './CompletionModal';
import LossModal from './LossModal';
import styles from '../styles/GamePage.module.css';

const diskColors = [
  'linear-gradient(135deg, #ff9800, #ffc107)',
  'linear-gradient(135deg, #4caf50, #8bc34a)',
  'linear-gradient(135deg, #2196f3, #00bcd4)',
  'linear-gradient(135deg, #e91e63, #f06292)',
  'linear-gradient(135deg, #9c27b0, #ba68c8)',
  'linear-gradient(135deg, #795548, #a1887f)',
  'linear-gradient(135deg, #607d8b, #90a4ae)',
];

/**
 * Основний ігровий компонент (GamePage).
 * Відображає 3 башти (кілочки) та диски. 
 * Керує логікою перетягування дисків (Drag and Drop).
 * Містить таймер (якщо увімкнено в налаштуваннях), лічильник ходів та вікно перемоги/поразки.
 * 
 * Використовує кастомний хук `useGameLogic` для перевірки легальності ходів
 * та відстеження стану гри.
 *
 * @component
 * @returns {JSX.Element} Ігрове поле Ханойських башт.
 */
function GamePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);
  const addResult = useGameStore((s) => s.addResult);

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

  const targetTimeSec = settings.timed ? { 3: 30, 4: 45, 5: 60, 6: 120, 7: 180 }[diskCount] : null;
  const [remainingTime, setRemainingTime] = React.useState(targetTimeSec || 0);

  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalResults, setModalResults] = React.useState(null);
  const [lossModalOpen, setLossModalOpen] = React.useState(false);

  React.useEffect(() => {
    setDiskCount(settings.diskCount);
    reset(settings.diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    const newTarget = settings.timed ? { 3: 30, 4: 45, 5: 60, 6: 120, 7: 180 }[settings.diskCount] : 0;
    setRemainingTime(newTarget);
  }, [settings.diskCount]);

  React.useEffect(() => {
    const id = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
      if (settings.timed && remainingTime > 0) {
        setRemainingTime((prev) => prev - 1);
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
      const res = { moves: moveCount, diskCount, winningPeg: winningPegIndex, duration, passedTime, userId };
      addResult(res);
      setModalResults(res);
      setModalOpen(true);
    }
  }, [stacks, diskCount, moveCount, startTime, settings.timed, targetTimeSec]);

  React.useEffect(() => {
    if (settings.timed && remainingTime <= 0 && !lossModalOpen) {
      setLossModalOpen(true);
    }
  }, [remainingTime, settings.timed, lossModalOpen]);

  const onTowerClick = (idx) => {
    if (modalOpen || lossModalOpen) return;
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

  const handleReplay = () => {
    reset(diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    setRemainingTime(targetTimeSec || 0);
    setModalOpen(false);
  };

  const handleNext = () => {
    const next = Math.min(7, Math.max(3, diskCount + 1));
    setSettings({ diskCount: next });
    setModalOpen(false);
  };

  const handleViewResults = () => {
    setModalOpen(false);
    navigate(`/user/${userId}/results`);
  };

  const handleExit = () => {
    setModalOpen(false);
    navigate(`/user/${userId}`);
  };

  const handleLossReplay = () => {
    reset(diskCount);
    setStartTime(Date.now());
    setElapsedSec(0);
    setRemainingTime(targetTimeSec || 0);
    setLossModalOpen(false);
  };

  const handleLossExit = () => {
    navigate(`/user/${userId}`);
    setLossModalOpen(false);
  };

  return (
    <div className={styles.gamePage}>
      <h1 className={styles.title}>
        <TowerControl size={32} style={{ marginRight: 10, verticalAlign: 'middle' }} />
        Ханойські башти
      </h1>

      <div className={styles.infoBar}>
        <div className={styles.infoBadge}>
          <User size={16} className={styles.infoLabel} />
          <span>{decodeURIComponent(userId)}</span>
        </div>
        <div className={styles.infoBadge}>
          <Disc size={16} className={styles.infoLabel} />
          <span>{diskCount}</span>
        </div>
        <div className={styles.infoBadge}>
          <RotateCcw size={16} className={styles.infoLabel} />
          <span>{moveCount}</span>
        </div>
        <div className={styles.infoBadge}>
          <Clock size={16} className={styles.infoLabel} />
          <span>{Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}</span>
        </div>
        {settings.timed && (
          <div className={`${styles.infoBadge} ${remainingTime <= 10 ? styles.danger : ''}`}>
            <Hourglass size={16} className={styles.infoLabel} />
            <span>{remainingTime} сек</span>
          </div>
        )}
      </div>

      <div className={styles.towers} role="group" aria-label="towers">
        {stacks.map((peg, pegIdx) => (
          <div
            key={pegIdx}
            className={styles.tower}
            onClick={() => onTowerClick(pegIdx)}
            style={{ '--disk-count': diskCount }}
            aria-label={`Башта ${String.fromCharCode(65 + pegIdx)}`}
          >
            <div className={styles.rod} />
            <div className={styles.disksStack}>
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
                    className={`${styles.disk} ${selected && selected.peg === pegIdx && selected.disk === disk ? styles.selected : ''}`}
                    style={{
                      width: `${widthPercent}%`,
                      background: diskColors[(disk - 1) % diskColors.length],
                    }}
                  >
                    {disk}
                  </div>
                );
              })}
            </div>
            <h2 className={styles.towerLabel}>
              Башта {String.fromCharCode(65 + pegIdx)}
            </h2>
          </div>
        ))}
      </div>

      <div className={styles.gameActions}>
        <button className={styles.btnAction} onClick={() => reset(diskCount)}>
          <RotateCcw size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Скинути
        </button>
        <button className={styles.btnAction} onClick={() => navigate(`/user/${userId}/settings`)}>
          <Settings size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Налаштування
        </button>
        <button className={styles.btnDanger} onClick={handleExit}>
          <Home size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          Меню
        </button>
      </div>

      {selected && (
        <div className={styles.selectionInfo}>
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