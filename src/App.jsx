import React, { useState, useEffect } from 'react';

// Components
import GameBoard from './components/GameBoard';
import StartScreen from './components/StartScreen';
import GameStats from './components/GameStats';
import Leaderboard from './components/Leaderboard';

// Hooks
import { usePlayer } from './hooks/usePlayer';
import { useGameStatus } from './hooks/useGameStatus';
import { useInterval } from './hooks/useInterval';
import { useSound } from './hooks/useSound';
import { useKeyboardInput } from './hooks/useKeyboardInput'; // New import

// Utils
import { createStage, STAGE_WIDTH, STAGE_HEIGHT, checkCollision, mergeTetrominoIntoStage, clearLines } from './utils/gameHelpers';

// Styles
import './App.css'; // New checkCollision import

function App() {
  const [gameStarted, setGameStarted] = useState(false); // New state to control game start
  const [dropTime, setDropTime] = useState(null); // Control game speed
  const [gameOver, setGameOver] = useState(false);
  const [gravityInverted, setGravityInverted] = useState(false); // New twist state
  const [showLeaderboard, setShowLeaderboard] = useState(false); // New state for leaderboard visibility

  const [player, updatePlayerPos, resetPlayer, playerRotate] = usePlayer();
  const [stage, setStage] = useState(createStage());
  const [score, setScore, rows, setRows, level, setLevel] = useGameStatus(); // Changed from useGameStatus(rows)
  const { playSound } = useSound(); // Initialize useSound hook

  // Draw the Tetromino
  useEffect(() => {
    setStage(prevStage => {
      // Clear the stage first (remove previous tetromino render)
      const newStage = prevStage.map(row =>
        row.map(cell => (cell[1] === 'clear' ? [0, 'clear'] : cell))
      );

      // Draw the Tetromino
      player.tetromino.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            newStage[y + player.pos.y][x + player.pos.x] = [
              value,
              `${player.collided ? 'merged' : 'clear'}`,
            ];
          }
        });
      });

      return newStage;
    });
  }, [player, rows, gameOver]); // Add gameOver to dependency array

  // Randomly activate gravity inversion
  useEffect(() => {
    if (rows > 0 && rows % 5 === 0) { // Every 5 rows cleared
      const randomTwist = Math.random();
      if (randomTwist < 0.5) { // 50% chance to invert gravity
        setGravityInverted(true);
        playSound('twistActivate'); // Play sound on twist activation
        // Set a timer to revert gravity after some time
        setTimeout(() => {
          setGravityInverted(false);
        }, 5000); // Invert for 5 seconds
      }
    }
  }, [rows, setGravityInverted, playSound]); // Trigger when rows change

  const movePlayer = dir => {
    if (!checkCollision(player, stage, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0 });
    }
  };

  const startGame = () => {
    // Reset everything
    setStage(createStage());
    resetPlayer();
    setGameOver(false);
    setScore(0);
    setRows(0);
    setLevel(0);
    setGravityInverted(false); // Reset gravity
    setGameStarted(true); // Set gameStarted to true
    setDropTime(1000); // Start dropping
  };

  const drop = () => {
    if (!checkCollision(player, stage, { x: 0, y: gravityInverted ? -1 : 1 })) {
      updatePlayerPos({ x: 0, y: gravityInverted ? -1 : 1, collided: false });
      playSound('drop'); // Play drop sound
    } else {
      if (player.pos.y < 1) { // Check if game is over when collided at top
        setGameOver(true);
        setDropTime(null);
        playSound('gameOver'); // Play game over sound
        handleSaveScore(score); // Save score when game is over
        setShowLeaderboard(true); // Show leaderboard after game over
      }
      
      setStage(prev => mergeTetrominoIntoStage(prev, player));
      resetPlayer();
      const newStageAfterClear = clearLines(stage);
      if (newStageAfterClear.length < stage.length) { // Check if lines were actually cleared
        playSound('clear'); // Play clear line sound
      }
      setStage(newStageAfterClear); // Update stage with cleared lines
    }
  };

  const dropPlayer = () => {
    // If not game over, drop the tetromino
    if (!gameOver) drop();
  };

  const move = ({ key }) => {
    if (!gameOver) {
      if (key === 'ArrowLeft') {
        movePlayer(-1);
      } else if (key === 'ArrowRight') {
        movePlayer(1);
      } else if (key === 'ArrowUp') {
        playerRotate(stage, 1); // Rotate clockwise
      } else if (key === 'ArrowDown') {
        setDropTime(null); // Stop auto drop when pressing down
        drop();
      }
    }
  };

  const keyUp = ({ key }) => {
    if (!gameOver) {
      if (key === 'ArrowDown') {
        setDropTime(1000 / (level + 1) + 200); // Resume auto drop
      }
    }
  };

  useKeyboardInput(move); // Integrate keyboard input
  useEffect(() => { // Attach keyup listener
    window.addEventListener('keyup', keyUp);
    return () => {
      window.removeEventListener('keyup', keyUp);
    };
  }, [keyUp]);

  useInterval(() => {
    drop();
  }, dropTime);

  return (
    <div 
      className="App"
      style={{
        '--board-width': STAGE_WIDTH,
        '--board-height': STAGE_HEIGHT,
      }}
    >
      <h1>JumbleStack</h1>
      {!gameStarted ? (
        <StartScreen startGame={startGame} toggleLeaderboard={() => setShowLeaderboard(true)} />
      ) : (
        <div className="game-container">
          <GameBoard stage={stage} />
          {gameOver ? (
            <div>Game Over! Score: {score}</div>
          ) : (
            <div>
              <GameStats score={score} rows={rows} level={level} />
              <button onClick={dropPlayer}>Drop</button>
              <button onClick={() => setShowLeaderboard(true)}>Leaderboard</button>
            </div>
          )}
        </div>
      )}
      {showLeaderboard && <Leaderboard onClose={() => setShowLeaderboard(false)} />}
    </div>
  );
}

export default App;
