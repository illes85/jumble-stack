import React from 'react';
import './StartScreen.css';

const StartScreen = ({ startGame, toggleLeaderboard }) => {
  return (
    <div className="start-screen">
      <h1>JumbleStack</h1>
      <p>A funny and unexpected Tetris experience!</p>
      <button onClick={startGame}>Start Game</button>
      <button onClick={toggleLeaderboard}>Leaderboard</button>
    </div>
  );
};

export default StartScreen;
