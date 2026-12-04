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

let score = 0;
let gameOver = false;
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
  createCanvas(cols * tileSize + 300 , rows * tileSize + 60);
  newGame();
}

function draw() {
  background(30);

  if (!gameOver) {
    dropCounter++;

    if (dropCounter >= dropSpeed) {
      movePiece(0, 1);
      dropCounter = 0;
    }
  }

  drawBoard();
  drawPiece();

  fill(255);
  textSize(18);
  text("Score: " + score, 10, height - 20);
  text("Next piece",325,height - 630);
  text("High Score: ", 150, height - 20);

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
  dropCounter = 0;

  spawnPiece();
}

function spawnPiece() {
  let index = floor(random(shapes.length));

  currentPiece = {
    shape: shapes[index],
    color: colors[index],
    x: floor(cols / 2) - 1,
    y: 0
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
  if (gameOver) return;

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

      score += 100;
      y++;
    }
  }
}

function rotatePiece() {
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
  if (key === 'r' || key === 'R') {
    rotatePiece();
    if (gameOver) {
      newGame();
    }
  }

 if (gameOver) return;

  if (key === 'a' || key === 'A') {
    movePiece(-1, 0); // Left
  }

  if (key === 'd' || key === 'D') {
    movePiece(1, 0); // Right
  }

  if (key === 's' || key === 'S') {
    movePiece(0, 1); // Down
  }

  if (key === 'w' || key === 'W') {
    rotatePiece(); // Rotate
  }
}

function NextBock(){

}