// Simple Maze layout
// 0 = empty, 1 = wall
let mazeLayout = [
  [0,1,0,0,0,0,1,0,0,0],
  [0,1,0,1,1,0,1,0,1,0],
  [0,0,0,1,0,0,0,0,1,0],
  [1,1,0,1,0,1,1,0,1,0],
  [0,0,0,0,0,1,0,0,0,0],
  [0,1,1,1,0,1,0,1,1,0],
  [0,0,0,1,0,0,0,1,0,0],
  [0,1,0,0,0,1,0,0,0,1],
  [0,1,0,1,0,0,0,1,0,0],
  [0,0,0,1,0,1,0,0,0,0],
];

// Player starting position
let player = { x: 0, y: 0 };
// Goal location
let goal = { x: 9, y: 9 };

const mazeDiv = document.getElementById("maze");
const msgDiv = document.getElementById("message");

// Render Maze
function drawMaze() {
  mazeDiv.innerHTML = "";
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      let cell = document.createElement("div");
      cell.classList.add("cell");

      if (mazeLayout[y][x] === 1) cell.classList.add("wall");
      if (player.x === x && player.y === y) cell.classList.add("player");
      if (goal.x === x && goal.y === y) cell.classList.add("goal");

      mazeDiv.appendChild(cell);
    }
  }
}

// Move Player
function move(dx, dy) {
  let newX = player.x + dx;
  let newY = player.y + dy;

  // Check boundaries + walls
  if (
    newX >= 0 && newX < 10 &&
    newY >= 0 && newY < 10 &&
    mazeLayout[newY][newX] === 0
  ) {
    player.x = newX;
    player.y = newY;
  }

  // Check win
  if (player.x === goal.x && player.y === goal.y) {
    msgDiv.textContent = "🎉 You Win!";
  }

  drawMaze();
}

// Listen for arrow keys
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") move(0, -1);
  if (e.key === "ArrowDown") move(0, 1);
  if (e.key === "ArrowLeft") move(-1, 0);
  if (e.key === "ArrowRight") move(1, 0);
});

drawMaze();
