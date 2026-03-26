import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { Clock, RotateCcw, Home } from 'lucide-react';

/**
 * Модальне вікно поразки (LossModal).
 * Відображається, коли гравець не встиг завершити гру за відведений час у режимі Timed Mode.
 *
 * @component
 * @param {Object} props - Властивості компонента.
 * @param {boolean} props.open - Чи відкрите модальне вікно.
 * @param {function} props.onRestart - Функція для спроби зіграти ще раз (скидає таймер).
 * @param {function} props.onHome - Функція для повернення до головного меню.
 * @returns {JSX.Element|null} Вікно повідомлення про поразку (за допомогою React Portal).
 */
export default function LossModal({ open, onRestart, onHome }) {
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
        background: 'rgba(0,0,0,0.6)', zIndex: 4000, backdropFilter: 'blur(4px)',
      }}
    >
      <div style={{
        width: 400, background: 'linear-gradient(135deg, #2e1e1e 0%, #4a2a2a 100%)',
        color: '#e0e0e0', borderRadius: 16, padding: 28,
        boxShadow: '0 12px 40px rgba(0,0,0,0.4)', border: '1px solid rgba(255,100,100,0.2)',
      }}>
        <h2 style={{ marginTop: 0, color: '#f87171', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Clock size={28} />
          Час вийшов!
        </h2>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>Ви не встигли завершити гру вчасно. Спробуйте ще раз!</p>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          <button onClick={onReplay} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem' }}>
            <RotateCcw size={16} /> Почати знову
          </button>
          <button onClick={onExit} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', background: 'linear-gradient(135deg, #6b7280, #4b5563)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem' }}>
            <Home size={16} /> Головне меню
          </button>
        </div>
      </div>
    </div>,
    containerRef.current
  );
}
