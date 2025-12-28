import React, { useState, useEffect } from 'react';
import './Leaderboard.css';

const Leaderboard = ({ onClose }) => {
  const [highScores, setHighScores] = useState([]);

  useEffect(() => {
    const storedScores = JSON.parse(localStorage.getItem('jumbleStackHighScores')) || [];
    setHighScores(storedScores.sort((a, b) => b.score - a.score).slice(0, 10)); // Top 10 scores
  }, []);

  return (
    <div className="leaderboard-overlay">
      <div className="leaderboard-content">
        <h2>Leaderboard</h2>
        {highScores.length === 0 ? (
          <p>No high scores yet!</p>
        ) : (
          <ol>
            {highScores.map((entry, index) => (
              <li key={index}>
                {entry.name}: {entry.score}
              </li>
            ))}
          </ol>
        )}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Leaderboard;
