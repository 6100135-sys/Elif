// Project Title
// Your Name
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let cols = 10;
let rows = 20;
let tileSize = 30;

let board = [];
let currentPiece;
let nextPiece;

let score = 0;
let highScore = 0;
let gameOver = false;
let paused = false;

let dropCounter = 0;
let dropSpeed = 30;

// Seven Tetris shapes
let shapes = [
  [[1, 1, 1, 1]],

  [[1, 1],
   [1, 1]],

  [[0, 1, 0],
   [1, 1, 1]],

  [[1, 0, 0],
   [1, 1, 1]],

  [[0, 0, 1],
   [1, 1, 1]],

  [[1, 1, 0],
   [0, 1, 1]],

  [[0, 1, 1],
   [1, 1, 0]]
];

let colors = [
  "cyan",
  "yellow",
  "purple",
  "blue",
  "orange",
  "green",
  "red"
];

function setup() {
  createCanvas(cols * tileSize + 300, rows * tileSize + 60);

  highScore = Number(localStorage.getItem("tetrisHighScore")) || 0;

  newGame();
}

function draw() {
  background(30);

  // Move piece automatically
  if (!gameOver && !paused) {
    dropCounter++;

    if (dropCounter >= dropSpeed) {
      movePiece(0, 1);
      dropCounter = 0;
    }
  }

  drawBoard();
  drawPiece();
  NextBock();

  fill(255);
  textSize(18);
  text("Next piece", 355, height - 600);
  text("W - Rotate", 355, height - 250);
  text("A - Move left", 355, height - 225);
  text("S - Move down", 355, height - 200);
  text("D - Move right", 355, height - 175);
  text("R - Restart", 355, height - 150);
  text("P - Pause", 355, height - 125);

  // Score
  fill(255);
  textSize(18);
  text("Score: " + score, 10, height - 20);
  text("High Score: " + highScore, 150, height - 20);

  // Pause button
  fill(paused ? "green" : "orange");
  rect(350, 300, 120, 40);

  fill(0);
  textSize(18);
  textAlign(CENTER, CENTER);
  text(paused ? "Resume" : "Pause", 410, 320);
  textAlign(LEFT, BASELINE);

  // Paused message
  if (paused && !gameOver) {
    fill(255, 200, 0);
    textSize(35);
    textAlign(CENTER);
    text("PAUSED", width / 2, height / 2);
    textAlign(LEFT);
  }

  // Game over message
  if (gameOver) {
    fill(255, 0, 0);
    textSize(35);
    textAlign(CENTER);
    text("GAME OVER", width / 2, height / 2);
    textSize(16);
    text("Press R to restart", width / 2, height / 2 + 30);
    textAlign(LEFT);
  }
}

function newGame() {
  board = [];

  for (let y = 0; y < rows; y++) {
    board[y] = [];

    for (let x = 0; x < cols; x++) {
      board[y][x] = 0;
    }
  }

  score = 0;
  gameOver = false;
  paused = false;
  dropCounter = 0;
  dropSpeed = 30;

  spawnPiece();
}

function spawnPiece() {

  if (nextPiece === undefined) {
    let index = floor(random(shapes.length));

    nextPiece = {
      shape: shapes[index],
      color: colors[index]
    };
  }

  currentPiece = {
    shape: nextPiece.shape,
    color: nextPiece.color,
    x: floor(cols / 2) - 1,
    y: 0
  };

  let index = floor(random(shapes.length));

  nextPiece = {
    shape: shapes[index],
    color: colors[index]
  };

  if (collision(currentPiece.x, currentPiece.y, currentPiece.shape)) {
    gameOver = true;
  }
}

function drawBoard() {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (board[y][x] !== 0) {
        fill(board[y][x]);
      } else {
        fill(45);
      }

      stroke(70);
      rect(x * tileSize, y * tileSize, tileSize, tileSize);
    }
  }
}

function drawPiece() {
  if (!currentPiece) return;

  for (let y = 0; y < currentPiece.shape.length; y++) {
    for (let x = 0; x < currentPiece.shape[y].length; x++) {
      if (currentPiece.shape[y][x] === 1) {
        fill(currentPiece.color);
        stroke(255);

        rect(
          (currentPiece.x + x) * tileSize,
          (currentPiece.y + y) * tileSize,
          tileSize,
          tileSize
        );
      }
    }
  }
}

function collision(px, py, shape) {
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x] === 1) {
        let newX = px + x;
        let newY = py + y;

        if (newX < 0 || newX >= cols || newY >= rows) {
          return true;
        }

        if (newY >= 0 && board[newY][newX] !== 0) {
          return true;
        }
      }
    }
  }

  return false;
}

function movePiece(dx, dy) {
  if (gameOver || paused) return;

  if (!collision(
    currentPiece.x + dx,
    currentPiece.y + dy,
    currentPiece.shape
  )) {
    currentPiece.x += dx;
    currentPiece.y += dy;
  } else if (dy === 1) {
    lockPiece();
  }
}

function lockPiece() {
  for (let y = 0; y < currentPiece.shape.length; y++) {
    for (let x = 0; x < currentPiece.shape[y].length; x++) {
      if (currentPiece.shape[y][x] === 1) {
        let boardY = currentPiece.y + y;
        let boardX = currentPiece.x + x;

        if (boardY >= 0) {
          board[boardY][boardX] = currentPiece.color;
        }
      }
    }
  }

  clearRows();
  spawnPiece();
}

function clearRows() {
  for (let y = rows - 1; y >= 0; y--) {
    let full = true;

    for (let x = 0; x < cols; x++) {
      if (board[y][x] === 0) {
        full = false;
        break;
      }
    }

    if (full) {
      board.splice(y, 1);

      let newRow = [];

      for (let x = 0; x < cols; x++) {
        newRow.push(0);
      }

      board.unshift(newRow);

      // Increase score
      score += 100;

      // Update high score
      if (score > highScore) {
        highScore = score;
        localStorage.setItem("tetrisHighScore", highScore);
      }

      // Increase difficulty
      dropSpeed = 30 - floor(score / 200) * 3;

      if (dropSpeed < 5) {
        dropSpeed = 5;
      }

      y++;
    }
  }
}

function rotatePiece() {
  if (paused || gameOver) return;

  let oldShape = currentPiece.shape;

  let newShape = [];

  for (let x = 0; x < oldShape[0].length; x++) {
    newShape[x] = [];

    for (let y = oldShape.length - 1; y >= 0; y--) {
      newShape[x].push(oldShape[y][x]);
    }
  }

  if (!collision(currentPiece.x, currentPiece.y, newShape)) {
    currentPiece.shape = newShape;
  }
}

function keyPressed() {

  // Pause with P
  if (key === 'p' || key === 'P') {
    if (!gameOver) {
      paused = !paused;
    }
    return;
  }

  // Restart with R
  if (key === 'r' || key === 'R') {
    if (gameOver) {
      newGame();
    }
    return;
  }

  if (gameOver || paused) return;

  // Move left
  if (key === 'a' || key === 'A') {
    movePiece(-1, 0);
  }

  // Move right
  if (key === 'd' || key === 'D') {
    movePiece(1, 0);
  }

  // Move down
  if (key === 's' || key === 'S') {
    movePiece(0, 1);
  }

  // Rotate
  if (key === 'w' || key === 'W') {
    rotatePiece();
  }
}

function mousePressed() {
  // Check if pause button was clicked
  if (mouseX > 350 && mouseX < 470 &&
      mouseY > 300 && mouseY < 340) {

    if (!gameOver) {
      paused = !paused;
    }
  }
}

function NextBock() {
  let shape = nextPiece.shape;

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {

      if (shape[y][x] === 1) {

        fill(nextPiece.color);
        stroke(255);

        rect(
          350 + x * tileSize,
          120 + y * tileSize,
          tileSize,
          tileSize
        );
      }
    }
  }
}