import { useState, useEffect, useCallback } from 'react';

export const useGameStatus = (clearedRows) => {
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);

  const linePoints = [40, 100, 300, 1200]; // Points for 1, 2, 3, or 4 lines cleared

  const calcScore = useCallback(() => {
    if (clearedRows > 0) {
      setScore(prev => prev + linePoints[clearedRows - 1] * (level + 1));
      setRows(prev => prev + clearedRows);
    }
  }, [level, linePoints, clearedRows]);

  useEffect(() => {
    calcScore();
  }, [calcScore, clearedRows]); // Recalculate score when clearedRows changes

  return [score, setScore, rows, setRows, level, setLevel];
};
