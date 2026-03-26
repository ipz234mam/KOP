import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import styles from '../styles/ResultsPage.module.css'; // Reuse card styling

const PrivacyPage = () => {
  const navigate = useNavigate();
  const { userId } = useParams();

  return (
    <div className={styles.resultsPage} style={{ padding: '40px 20px' }}>
      <div className={styles.card} style={{ maxWidth: 800, textAlign: 'left' }}>
        <h1 className={styles.title}>
          <ShieldCheck size={28} style={{ marginRight: 10, verticalAlign: 'middle' }} />
          Політика конфіденційності (GDPR)
        </h1>
        
        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <section>
            <h3>1. Загальні положення</h3>
            <p>Цей проект "Ханойські башти" є навчальним додатком. Ми поважаємо вашу конфіденційність та дотримуємось вимог GDPR.</p>
          </section>

          <section>
            <h3>2. Які дані ми збираємо?</h3>
            <ul>
              <li><strong>Ім'я користувача</strong>: Для ідентифікації в таблиці результатів (зберігається локально).</li>
              <li><strong>Результати гри</strong>: Кількість ходів, час та дата (зберігаються локально).</li>
              <li><strong>Cookies</strong>: Технічні cookies для збереження налаштувань.</li>
            </ul>
          </section>

          <section>
            <h3>3. Використання даних</h3>
            <p>Дані зберігаються виключно у вашому браузері (через <code>localStorage</code>). Ми не передаємо даних на зовнішні сервери.</p>
          </section>

          <section>
            <h3>4. Ваші права</h3>
            <p>Ви можете видалити всі дані, очистивши дані сайту в браузері.</p>
          </section>
        </div>

        <div className={styles.actions} style={{ marginTop: 30 }}>
          <button 
            className={styles.btnPrimary} 
            onClick={() => userId ? navigate(`/user/${userId}`) : navigate('/')}
          >
            <ArrowLeft size={18} style={{ marginRight: 8 }} />
            Назад
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
