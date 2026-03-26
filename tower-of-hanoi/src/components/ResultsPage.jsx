import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BarChart3, User, Trophy, Gamepad2, Home, Trash2 } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import styles from '../styles/ResultsPage.module.css';

function formatDuration(sec) {
  if (typeof sec !== 'number' || Number.isNaN(sec)) return '—';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleString();
}

/**
 * Сторінка таблиці результатів (ResultsPage).
 * Відображає відсортований список попередніх ігор всіх користувачів, 
 * які збережені у `localStorage` через `useGameStore`.
 * 
 * Дозволяє:
 * - Переглядати топ результатів (за кількістю ходів та часом).
 * - Очищати всю історію результатів.
 *
 * @component
 * @returns {JSX.Element} Таблиця рейтингу гравців.
 */
function ResultsPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const results = useGameStore((s) => s.results);
  const clearResults = useGameStore((s) => s.clearResults);
  const [selectedIdx, setSelectedIdx] = React.useState(null);

  const userResults = results.filter(
    (r) => !r.userId || r.userId === userId
  );

  return (
    <div className={styles.resultsPage}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          <BarChart3 size={28} style={{ marginRight: 10, verticalAlign: 'middle' }} />
          Таблиця результатів
        </h1>
        <p className={styles.userBadge}>
          <User size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          Гравець: <strong>{decodeURIComponent(userId)}</strong>
        </p>

        {userResults.length === 0 ? (
          <div className={styles.emptyState}>
            <Trophy size={48} className={styles.emptyIcon} style={{ margin: '0 auto 1rem auto' }} />
            <p>Немає результатів. Зіграйте гру!</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Диски</th>
                  <th>Ходи</th>
                  <th>Час</th>
                  <th>По часу</th>
                  <th>Дата</th>
                </tr>
              </thead>
              <tbody>
                {userResults.map((r, idx) => (
                  <React.Fragment key={idx}>
                    <tr
                      className={`${styles.row} ${selectedIdx === idx ? styles.rowActive : ''}`}
                      onClick={() => setSelectedIdx(idx === selectedIdx ? null : idx)}
                    >
                      <td>{idx + 1}</td>
                      <td>
                        <span className={styles.badge}>{r.diskCount ?? '—'}</span>
                      </td>
                      <td>{r.moves ?? '—'}</td>
                      <td>{formatDuration(r.duration ?? 0)}</td>
                      <td>
                        {typeof r.passedTime !== 'undefined' ? (
                          <span className={r.passedTime ? styles.statusOk : styles.statusFail}>
                            {r.passedTime ? '✓' : '✗'}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className={styles.dateCell}>{formatDate(r.createdAt)}</td>
                    </tr>
                    {selectedIdx === idx && (
                      <tr className={styles.detailRow}>
                        <td colSpan={6}>
                          <div className={styles.detailContent}>
                            <div>Кількість дисків: <strong>{r.diskCount ?? '—'}</strong></div>
                            <div>Ходи: <strong>{r.moves ?? '—'}</strong></div>
                            <div>Час: <strong>{formatDuration(r.duration ?? 0)}</strong></div>
                            <div>Дата: <strong>{formatDate(r.createdAt)}</strong></div>
                            {typeof r.passedTime !== 'undefined' && (
                              <div>У межах цілі по часу: <strong>{r.passedTime ? 'Так ✓' : 'Ні ✗'}</strong></div>
                            )}
                            {typeof r.winningPeg !== 'undefined' && (
                              <div>Переможна Башта: <strong>{String.fromCharCode(65 + r.winningPeg)}</strong></div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={() => navigate(`/user/${userId}`)}>
            <Home size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            На головну
          </button>
          <button className={styles.btnPrimary} onClick={() => navigate(`/user/${userId}/game`)}>
            <Gamepad2 size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Грати
          </button>
          <button
            className={styles.btnDanger}
            onClick={() => {
              clearResults();
              setSelectedIdx(null);
            }}
          >
            <Trash2 size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Скинути результати
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;