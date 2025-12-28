export const STAGE_WIDTH = 10;
export const STAGE_HEIGHT = 20;

export const createStage = () =>
  Array.from(Array(STAGE_HEIGHT), () =>
    new Array(STAGE_WIDTH).fill([0, 'clear'])
  );

export const checkCollision = (player, stage, { x: moveX, y: moveY }) => {
  // Defensive check: Ensure player, stage and its first row are defined
  if (!player || !player.tetromino || !player.tetromino.shape || !stage || stage.length === 0 || !stage[0]) {
    console.log("Collision check: player or stage is undefined/empty at start.");
    console.log("Player:", player);
    console.log("Stage:", stage);
    return true; // Prevent further errors, assume collision to stop movement
  }

  for (let y = 0; y < player.tetromino.shape.length; y += 1) {
    for (let x = 0; x < player.tetromino.shape[y].length; x += 1) {
      // 1. Check that we're on an actual Tetromino cell
      if (player.tetromino.shape[y][x] !== 0) {
        const nextY = y + player.pos.y + moveY;
        const nextX = x + player.pos.x + moveX;

        // 2. Check that our move is inside the game areas height (y) & width (x)
        // This should be done first to avoid accessing undefined stage cells
        if (
          nextY < 0 ||
          nextY >= stage.length ||
          nextX < 0 ||
          nextX >= stage[0].length
        ) {
          return true; // Collision with wall/floor
        }

        // 3. Check that the cell we're moving to isn't already occupied
        // Ensure that nextY and nextX are valid before accessing stage
        if (
            stage[nextY] && stage[nextY][nextX] && // Check if stage[nextY][nextX] exists
            stage[nextY][nextX][0] !== 0 && // Not an empty cell
            stage[nextY][nextX][1] !== 'clear' // Not a cleared cell
        ) {
            return true; // Collision with another block
        }
      }
    }
  }
  return false;
};

export const clearLines = (stage) => {
  const newStage = stage.reduce((acc, row) => {
    if (row.findIndex(cell => cell[0] === 0) === -1) {
      // This is a full row, clear it and add a new empty row at the top
      acc.unshift(new Array(stage[0].length).fill([0, 'clear']));
      return acc;
    }
    acc.push(row);
    return acc;
  }, []);
  return newStage;
};

export const mergeTetrominoIntoStage = (stage, player) => {
  const newStage = stage.map(row => row.map(cell => ([...cell]))); // Deep copy
  
  player.tetromino.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        newStage[y + player.pos.y][x + player.pos.x] = [value, 'merged'];
      }
    });
  });
  return newStage;
};
