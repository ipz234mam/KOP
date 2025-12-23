import { useEffect, useState } from 'react';

/**
 * 
 * @param {number} initialDiskCount 
 * @returns {Object} 
 */
export default function useGameLogic(initialDiskCount = 3) {
  const [diskCount, setDiskCount] = useState(initialDiskCount);
  const [stacks, setStacks] = useState([[], [], []]);
  const [selected, setSelected] = useState(null); 
  const [moveCount, setMoveCount] = useState(0);

  useEffect(() => {
    initStacks(diskCount);
    
  }, [diskCount]);

  /**
   * 
   * @param {number} count 
   */
  function initStacks(count) {
    const start = Array.from({ length: count }, (_, i) => count - i); 
    setStacks([start, [], []]);
    setSelected(null);
    setMoveCount(0);
  }

  /**
   * 
   * @param {number} count 
   */
  function reset(count = diskCount) {
    setDiskCount(count);
    initStacks(count);
  }

  /**
   * 
   * @param {number} pegIndex 
   * @returns {boolean} 
   */
  function selectTopDisk(pegIndex) {
    const peg = stacks[pegIndex] || [];
    if (peg.length === 0) {
      
      return false;
    }
    const top = peg[peg.length - 1];
    setSelected({ peg: pegIndex, disk: top });
    return true;
  }

  
  function cancelSelection() {
    setSelected(null);
  }

  /**
   * Перевіряє, чи можна перемістити диск на цільову башту.
   * @param {number} targetPeg - Індекс цільової башти.
   * @returns {boolean} Чи можна перемістити.
   */
  function canMoveTo(targetPeg) {
    if (!selected) return false;
    if (selected.peg === targetPeg) return false;
    const target = stacks[targetPeg];
    const targetTop = target[target.length - 1];
    
    return !targetTop || targetTop > selected.disk;
  }

  /**
   * Переміщає вибраний диск на цільову башту.
   * @param {number} targetPeg - Індекс цільової башти.
   * @returns {boolean} Чи вдалося перемістити.
   */
  function moveTo(targetPeg) {
    if (!selected) return false;
    if (!canMoveTo(targetPeg)) {
      
      return false;
    }
    setStacks(prev => {
      const copy = prev.map(s => s.slice());
      copy[selected.peg].pop();
      copy[targetPeg].push(selected.disk);
      return copy;
    });
    setSelected(null);
    setMoveCount(c => c + 1);
    return true;
  }

  return {
    diskCount,
    setDiskCount,
    stacks,
    selected,
    moveCount,
    initStacks,
    reset,
    selectTopDisk,
    cancelSelection,
    canMoveTo,
    moveTo,
  };
}