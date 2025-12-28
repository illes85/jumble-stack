import React from 'react';
import './GameBoard.css';

// Cell component to render each cell
const Cell = ({ type }) => (
  <div className={`grid-cell cell-${type}`}></div>
);

const GameBoard = ({ stage }) => {
  return (
    <div 
      className="game-board" 
      style={{ 
        gridTemplateColumns: `repeat(${stage[0].length}, 1fr)`,
        gridTemplateRows: `repeat(${stage.length}, 1fr)`
      }}
    >
      {stage.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <Cell key={`${rowIndex}-${colIndex}`} type={cell[0]} />
        ))
      )}
    </div>
  );
};

export default GameBoard;

