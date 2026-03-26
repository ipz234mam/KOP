import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CookieConsent from 'react-cookie-consent';
import HomePage from './components/HomePage';
import StartPage from './components/StartPage';
import SettingsPage from './components/SettingsPage';
import GamePage from './components/GamePage';
import ResultsPage from './components/ResultsPage';
import PrivacyPage from './components/PrivacyPage';
import './index.css';

/**
 * Головний компонент додатку (App).
 * Налаштовує роутинг (React Router) для всіх сторінок гри:
 * - `/` - Головна сторінка (HomePage)
 * - `/privacy` - Політика конфіденційності
 * - `/user/:userId` - Меню користувача (StartPage)
 * - `/user/:userId/settings` - Налаштування гри
 * - `/user/:userId/game` - Ігрове поле
 * - `/user/:userId/results` - Таблиця результатів
 * 
 * Також містить глобальний компонент згоди на використання Cookie (GDPR).
 *
 * @component
 * @returns {JSX.Element} Дерево маршрутів додатку з Navbar/Footer/CookieConsent.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/user/:userId" element={<StartPage />} />
        <Route path="/user/:userId/settings" element={<SettingsPage />} />
        <Route path="/user/:userId/game" element={<GamePage />} />
        <Route path="/user/:userId/results" element={<ResultsPage />} />
        <Route path="/user/:userId/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <CookieConsent
        location="bottom"
        buttonText="Прийняти"
        cookieName="hanoi_gdpr_consent"
        style={{ 
          background: "rgba(30, 30, 46, 0.95)", 
          color: "#e0e0e0", 
          borderTop: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          padding: "10px 20px"
        }}
        buttonStyle={{ 
          background: "linear-gradient(135deg, #6c63ff, #4834d4)", 
          color: "#fff", 
          fontSize: "14px", 
          borderRadius: "8px", 
          fontWeight: "bold",
          padding: "10px 20px"
        }}
        expires={150}
      >
        Цей сайт використовує файли cookie для покращення ігрового досвіду. 
        Натискаючи "Прийняти", ви погоджуєтесь з нашою{" "}
        <a href="/privacy" style={{ color: "#6c63ff", textDecoration: "underline" }}>політикою конфіденційності</a>.
      </CookieConsent>
    </BrowserRouter>
  );
}

export default App;