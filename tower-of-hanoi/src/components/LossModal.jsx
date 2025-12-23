import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';

export default function LossModal({ open, onReplay, onExit }) {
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
        <h2 style={{ marginTop: 0 }}>Час вийшов!</h2>
        <p>Ви не встигли зібрати башту. Спробуйте ще раз.</p>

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
          <button className="button" onClick={onExit} style={{ background: '#6c757d', color: '#fff' }}>Вийти до головного меню</button>
        </div>
      </div>
    </div>,
    containerRef.current
  );
}
