import React from 'react';
import '../styles/StartPage.css';

function StartPage({ setCurrentPage }) {
  return (
    <div className="start-page">
      <h1>Ханойські башти</h1>
      <button className="button" onClick={() => setCurrentPage('game')}>
        Почати гру
      </button>
    </div>
  );
}

export default StartPage;