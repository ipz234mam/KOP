import { useEffect, useState } from 'react';

/**
 * Кастомний хук для керування логікою гри "Ханойські башти".
 * 
 * @param {number} initialDiskCount - Початкова кількість дисків.
 * @returns {Object} Об'єкт зі станом та методами гри.
 */
export default function useGameLogic(initialDiskCount = 3) {
  const [diskCount, setDiskCount] = useState(initialDiskCount);
  const [stacks, setStacks] = useState([[], [], []]);
  const [selected, setSelected] = useState(null); 
  const [moveCount, setMoveCount] = useState(0);

  useEffect(() => {
    initStacks(diskCount);
  }, [diskCount]);

  function initStacks(count) {
    const start = Array.from({ length: count }, (_, i) => count - i); 
    setStacks([start, [], []]);
    setSelected(null);
    setMoveCount(0);
  }

  function reset(count = diskCount) {
    setDiskCount(count);
    initStacks(count);
  }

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

  function canMoveTo(targetPeg) {
    if (!selected) return false;
    if (selected.peg === targetPeg) return false;
    const target = stacks[targetPeg];
    const targetTop = target[target.length - 1];
    return !targetTop || targetTop > selected.disk;
  }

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