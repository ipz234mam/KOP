import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { PartyPopper, Disc, RotateCcw, Clock, Target, Trophy, ArrowUpCircle, BarChart3, Home } from 'lucide-react';

/**
 * Модальне вікно перемоги (CompletionModal).
 * Відображається, коли гравець успішно перемістив всі диски на іншу башту.
 * Показує статистику гри (кількість ходів, час).
 *
 * @component
 * @param {Object} props - Властивості компонента.
 * @param {boolean} props.open - Чи відкрите модальне вікно.
 * @param {Object} props.results - Об'єкт з фінальними результатами гри.
 * @param {boolean} props.nextDisabled - Чи вимкнена кнопка "Наступний рівень".
 * @param {function} props.onReplay - Функція для перезапуску.
 * @param {function} props.onNext - Функція для переходу на наступний рівень.
 * @param {function} props.onViewResults - Функція для перегляду таблиці результатів.
 * @param {function} props.onExit - Функція для повернення в головне меню.
 * @returns {JSX.Element|null} Вікно привітання гравця (за допомогою React Portal).
 */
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
        background: 'rgba(0,0,0,0.6)', zIndex: 4000, backdropFilter: 'blur(4px)',
      }}
    >
      <div style={{
        width: 420, background: 'linear-gradient(135deg, #1e1e2e 0%, #2a2a4a 100%)',
        color: '#e0e0e0', borderRadius: 16, padding: 28,
        boxShadow: '0 12px 40px rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.1)',
      }}>
        <h2 style={{ marginTop: 0, color: '#4ade80', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
          <PartyPopper size={28} />
          Гра завершена!
        </h2>
        <div style={{ marginTop: 12, lineHeight: 1.7, fontSize: '1.05rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Disc size={18} /> Диски: <strong>{results?.diskCount ?? '—'}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <RotateCcw size={18} /> Рухи: <strong>{results?.moves ?? '—'}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={18} /> Час: <strong>{typeof results?.duration === 'number' ? `${Math.floor(results.duration / 60)}:${String(results.duration % 60).padStart(2, '0')}` : '—'}</strong>
          </div>
          {typeof results?.passedTime !== 'undefined' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Target size={18} /> По часу: <strong style={{ color: results.passedTime ? '#4ade80' : '#f87171' }}>{results.passedTime ? 'Так ✓' : 'Ні ✗'}</strong>
            </div>
          )}
          {typeof results?.winningPeg !== 'undefined' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trophy size={18} /> Переможна Башта: <strong>{String.fromCharCode(65 + results.winningPeg)}</strong>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          <button onClick={onReplay} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', transition: 'transform 0.2s' }}>
            <RotateCcw size={16} /> Почати знову
          </button>
          <button onClick={onNext} disabled={nextDisabled} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: nextDisabled ? '#444' : 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#fff', border: 'none', borderRadius: 10, cursor: nextDisabled ? 'not-allowed' : 'pointer', fontWeight: 600, fontSize: '0.95rem', opacity: nextDisabled ? 0.5 : 1 }}>
            <ArrowUpCircle size={16} /> Наступний рівень
          </button>
          <button onClick={onViewResults} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem' }}>
            <BarChart3 size={16} /> Результати
          </button>
          <button onClick={onExit} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem' }}>
            <Home size={16} /> Головне меню
          </button>
        </div>
      </div>
    </div>,
    containerRef.current
  );
}
