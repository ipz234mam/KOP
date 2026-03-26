import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './components/HomePage';
import StartPage from './components/StartPage';
import SettingsPage from './components/SettingsPage';
import GamePage from './components/GamePage';
import ResultsPage from './components/ResultsPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/user/:userId" element={<StartPage />} />
        <Route path="/user/:userId/settings" element={<SettingsPage />} />
        <Route path="/user/:userId/game" element={<GamePage />} />
        <Route path="/user/:userId/results" element={<ResultsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;