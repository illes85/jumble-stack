import React from 'react';
import './GameStats.css';

const GameStats = ({ score, rows, level }) => {
  return (
    <div className="game-stats">
      <p>Score: {score}</p>
      <p>Rows: {rows}</p>
      <p>Level: {level}</p>
    </div>
  );
};

export default GameStats;
