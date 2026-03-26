import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { Settings, User, Timer, Gamepad2, Save, ArrowLeft } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import styles from '../styles/SettingsPage.module.css';

const schema = yup.object().shape({
  diskCount: yup.number().min(3, 'Мінімум 3 диски').max(7, 'Максимум 7 дисків').required('Обовʼязкове поле'),
  timed: yup.boolean().default(false),
});

/**
 * Сторінка налаштувань гри (SettingsPage).
 * Дозволяє гравцю:
 * - Обрати кількість дисків (від 3 до 7).
 * - Увімкнути або вимкнути гру на час.
 * 
 * Використовує `react-hook-form` для валідації (схема `yup`).
 * Зберігає нові налаштування у глобальний `useGameStore`.
 * Відображає попередній перегляд дисків залежно від обраної кількості.
 *
 * @component
 * @returns {JSX.Element} Форма налаштувань параметрів гри.
 */
function SettingsPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      diskCount: settings?.diskCount ?? 3,
      timed: !!settings?.timed,
    },
  });

  const watchedDiskCount = watch('diskCount');
  const watchedTimed = watch('timed');

  const timeTargets = { 3: 30, 4: 45, 5: 60, 6: 120, 7: 180 };

  const onSubmit = (data) => {
    setSettings({
      diskCount: Number(data.diskCount),
      timed: !!data.timed,
    });
    navigate(`/user/${userId}/game`);
  };

  const handleSave = (data) => {
    setSettings({
      diskCount: Number(data.diskCount),
      timed: !!data.timed,
    });
  };

  return (
    <div className={styles.settingsPage}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          <Settings size={28} style={{ marginRight: 10, verticalAlign: 'middle' }} />
          Налаштування
        </h1>
        <p className={styles.userBadge}>
          <User size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          Гравець: <strong>{decodeURIComponent(userId)}</strong>
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.fieldGroup}>
            <label htmlFor="diskCount" className={styles.label}>
              Кількість дисків
            </label>
            <select id="diskCount" {...register('diskCount')} className={styles.select}>
              {[3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>
                  {n} дисків
                </option>
              ))}
            </select>
            {errors.diskCount && <span className={styles.error}>{errors.diskCount.message}</span>}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" {...register('timed')} className={styles.checkbox} />
              <span className={styles.checkboxText}>
                <Timer size={18} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Грати на час
              </span>
            </label>
            {watchedTimed && (
              <p className={styles.hint}>
                Ціль: {timeTargets[watchedDiskCount] || 30} секунд для {watchedDiskCount} дисків
              </p>
            )}
          </div>

          <div className={styles.preview}>
            <h3 className={styles.previewTitle}>Попередній перегляд</h3>
            <div className={styles.diskPreview}>
              {Array.from({ length: Number(watchedDiskCount) || 3 }, (_, i) => (
                <div
                  key={i}
                  className={styles.previewDisk}
                  style={{
                    width: `${30 + (i * 60) / Math.max(1, (Number(watchedDiskCount) || 3) - 1)}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.btnPrimary}>
              <Gamepad2 size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Почати гру
            </button>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={handleSubmit(handleSave)}
            >
              <Save size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Зберегти
            </button>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => navigate(`/user/${userId}`)}
            >
              <ArrowLeft size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Назад
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SettingsPage;
