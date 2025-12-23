import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

export default function CompletionModal({ open, results, onReplay, onNext, onViewResults, onExit, nextDisabled }) {
  const containerRef = useRef(null);
  if (!containerRef.current) containerRef.current = document.createElement('div');

  useEffect(() => {
    const node = containerRef.current;
    document.body.appendChild(node);
    return () => {
      if (node.parentNode) node.parentNode.removeChild(node);
    };
  }, []);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)', zIndex: 4000,
      }}
    >
      <div style={{ width: 380, background: '#fff', color: '#000', borderRadius: 10, padding: 18, boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}>
        <h2 style={{ marginTop: 0 }}>Гра завершена</h2>
        <div style={{ marginTop: 8, lineHeight: 1.4 }}>
          <div>Диски: {results?.diskCount ?? '—'}</div>
          <div>Рухи: {results?.moves ?? '—'}</div>
          <div>Час: {typeof results?.duration === 'number' ? `${Math.floor(results.duration/60)}:${String(results.duration%60).padStart(2,'0')}` : '—'}</div>
          {typeof results?.passedTime !== 'undefined' && (
            <div>По часу: {results.passedTime ? 'Так' : 'Ні'}</div>
          )}
          {typeof results?.winningPeg !== 'undefined' && <div>Переможна Башта: {String.fromCharCode(65 + results.winningPeg)}</div>}
        </div>

        <div
          style={{
            display: 'flex',
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 16,
            flexWrap: 'wrap',
          }}
        >
          <button className="button" onClick={onReplay} style={{ background: '#007bff', color: '#fff' }}>Почати знову</button>
          <button className="button" onClick={onNext} disabled={nextDisabled} style={{ background: nextDisabled ? '#ccc' : '#28a745', color: '#fff' }}>
            Наступний рівень
          </button>
          <button className="button" onClick={onViewResults} style={{ background: '#6c757d', color: '#fff' }}>Результати</button>
          <button className="button" onClick={onExit} style={{ background: '#dc3545', color: '#fff' }}>Повернутися в головне меню</button>
        </div>
      </div>
    </div>,
    containerRef.current
  );
}
