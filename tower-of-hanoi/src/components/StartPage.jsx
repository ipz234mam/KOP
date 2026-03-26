import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { TowerControl, Gamepad2, Settings, BarChart3 } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import ConfigForm from './ConfigForm';
import styles from '../styles/StartPage.module.css';

const schema = yup.object().shape({
  diskCount: yup.number().min(3).max(7).required(),
  timed: yup.boolean().default(false),
});

/**
 * Головне меню гравця (StartPage).
 * Надає доступ до налаштувань, початку нової гри та таблиці результатів.
 * Використовує динамічний роутинг на основі `{userId}` з параметрів URL.
 * Отримує налаштування з глобального `useGameStore`.
 *
 * @component
 * @example
 * // Роут: /user/:userId
 * return (
 *   <StartPage />
 * )
 * @returns {JSX.Element} Сторінка меню користувача з основними ігровими опціями.
 */
function StartPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const settings = useGameStore((s) => s.settings);
  const setSettings = useGameStore((s) => s.setSettings);

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      diskCount: settings?.diskCount ?? 3,
      timed: !!settings?.timed,
    },
  });

  const onSubmit = (data) => {
    setSettings({
      diskCount: Number(data.diskCount),
      timed: !!data.timed,
    });
    navigate(`/user/${userId}/game`);
  };

  return (
    <div className={styles.startPage}>
      <div className={styles.card}>
        <h1 className={styles.title}>
          <TowerControl size={32} style={{ marginRight: 10, verticalAlign: 'middle' }} />
          Ханойські башти
        </h1>
        <p className={styles.subtitle}>Налаштуйте гру та починайте!</p>
        <ConfigForm control={control} />
        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={handleSubmit(onSubmit)}>
            <Gamepad2 size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Почати гру
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => navigate(`/user/${userId}/settings`)}
          >
            <Settings size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Налаштування
          </button>
          <button
            className={styles.btnOutline}
            onClick={() => navigate(`/user/${userId}/results`)}
          >
            <BarChart3 size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Результати
          </button>
        </div>
      </div>
    </div>
  );
}

export default StartPage;