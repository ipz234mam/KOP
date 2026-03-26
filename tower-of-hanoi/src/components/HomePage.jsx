import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TowerControl, Rocket } from 'lucide-react';
import styles from '../styles/HomePage.module.css';

/**
 * Компонент домашньої сторінки (HomePage).
 * Відображає привітальний екран та форму введення імені користувача.
 * Після вводу імені формує унікальний ідентифікатор гравця та перенаправляє на сторінку налаштувань.
 *
 * @component
 * @example
 * return (
 *   <HomePage />
 * )
 * @returns {JSX.Element} Інтерфейс головної сторінки з формою для імені.
 */
function HomePage() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    const trimmed = userName.trim();
    if (!trimmed) return;
    const userId = trimmed.toLowerCase().replace(/\s+/g, '-').replace(/[^a-zа-яіїєґ0-9-]/gi, '');
    navigate(`/user/${userId}/settings`);
  };

  return (
    <div className={styles.homePage}>
      <div className={styles.heroCard}>
        <div className={styles.iconWrapper}>
          <TowerControl className={styles.heroIcon} size={64} />
        </div>
        <h1 className={styles.title}>Ханойські башти</h1>
        <p className={styles.subtitle}>Класична логічна гра-головоломка</p>

        <form onSubmit={handleStart} className={styles.form}>
          <label htmlFor="userName" className={styles.label}>
            Введіть ваше ім'я
          </label>
          <input
            id="userName"
            type="text"
            className={styles.input}
            placeholder="Наприклад: Олексій"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            autoFocus
          />
          <button type="submit" className={styles.btnStart} disabled={!userName.trim()}>
            <Rocket size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Розпочати
          </button>
        </form>
      </div>
    </div>
  );
}

export default HomePage;
