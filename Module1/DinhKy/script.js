// Phạm Trường Sơn - phamtruongsoncva@gmail.com - 0941240336

const tileStyles = {
  1: "bg-green-100 text-green-500",
  2: "bg-red-100 text-red-500",
  3: "bg-blue-100 text-blue-500",
  4: "bg-purple-100 text-purple-500",
  5: "bg-yellow-100 text-yellow-500",
  6: "bg-pink-100 text-pink-500",
  7: "bg-indigo-100 text-indigo-500",
  8: "bg-gray-100 text-gray-500",
  9: "bg-emerald-100 text-emerald-500",
  10: "bg-amber-100 text-amber-500",
  11: "bg-lime-100 text-lime-500",
  0: "bg-black text-white" // Empty tile / ô đen
};

const SOLVED_STATE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0];

let boardState = [...SOLVED_STATE];
let isPlaying = false;
let timerInterval = null;
let secondsElapsed = 0;
let moveCount = 0;
let historyCount = 0;

const boardEl = document.getElementById("board");
const startBtn = document.getElementById("startBtn");
const timerEl = document.getElementById("timer");
const winMsgEl = document.getElementById("winMsg");
const historyListEl = document.getElementById("historyList");

renderBoard();

function renderBoard() {
  boardEl.innerHTML = "";
  boardState.forEach((val) => {
    const tileDiv = document.createElement("div");
    const styleClass = tileStyles[val] || "bg-gray-100 text-gray-700";

    tileDiv.className = `${styleClass} rounded-xl font-bold text-2xl flex items-center justify-center shadow-sm select-none transition-all duration-100`;

    if (val !== 0) {
      tileDiv.innerText = val;
    } else {
      tileDiv.innerText = "";
    }

    boardEl.appendChild(tileDiv);
  });
}

function toggleGame() {
  if (!isPlaying) {
    startGame();
  } else {
    stopGame();
  }
}

function startGame() {
  isPlaying = true;
  winMsgEl.classList.add("hidden");
  startBtn.innerText = "Kết thúc";
  startBtn.className = "bg-red-500 hover:bg-red-600 text-white font-bold px-8 py-2.5 rounded-lg text-lg transition duration-200 shadow";

  moveCount = 0;
  resetTimer();
  startTimer();

  shuffleBoard(100);
  renderBoard();
}

function stopGame() {
  isPlaying = false;
  clearInterval(timerInterval);
  timerInterval = null;

  startBtn.innerText = "Bắt đầu";
  startBtn.className = "bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-2.5 rounded-lg text-lg transition duration-200 shadow";

  boardState = [...SOLVED_STATE];
  renderBoard();
  secondsElapsed = 0;
  updateTimerDisplay();
}

function resetTimer() {
  clearInterval(timerInterval);
  secondsElapsed = 0;
  updateTimerDisplay();
}

function startTimer() {
  timerInterval = setInterval(() => {
    secondsElapsed++;
    updateTimerDisplay();
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
  const secs = (secondsElapsed % 60).toString().padStart(2, '0');
  timerEl.innerText = `${mins}:${secs}`;
}

function getValidNeighbors(blackIndex) {
  const row = Math.floor(blackIndex / 4);
  const col = blackIndex % 4;
  const neighbors = [];

  if (row > 0) neighbors.push({ index: blackIndex - 4, direction: 'UP' });
  if (row < 2) neighbors.push({ index: blackIndex + 4, direction: 'DOWN' });
  if (col > 0) neighbors.push({ index: blackIndex - 1, direction: 'LEFT' });
  if (col < 3) neighbors.push({ index: blackIndex + 1, direction: 'RIGHT' });

  return neighbors;
}

function shuffleBoard(times = 100) {
  boardState = [...SOLVED_STATE];
  let lastBlackIndex = -1;

  for (let i = 0; i < times; i++) {
    const blackIndex = boardState.indexOf(0);
    const validNeighbors = getValidNeighbors(blackIndex).map(n => n.index);

    const filteredNeighbors = validNeighbors.filter(idx => idx !== lastBlackIndex);
    const choices = filteredNeighbors.length > 0 ? filteredNeighbors : validNeighbors;

    const randomTargetIndex = choices[Math.floor(Math.random() * choices.length)];

    [boardState[blackIndex], boardState[randomTargetIndex]] = [boardState[randomTargetIndex], boardState[blackIndex]];
    lastBlackIndex = blackIndex;
  }
}

function moveBlackTile(direction) {
  if (!isPlaying) return;

  const blackIndex = boardState.indexOf(0);
  const row = Math.floor(blackIndex / 4);
  const col = blackIndex % 4;

  let targetIndex = -1;

  if ((direction === 'UP' || direction === 'w' || direction === 'W') && row > 0) {
    targetIndex = blackIndex - 4;
  } else if ((direction === 'DOWN' || direction === 's' || direction === 'S') && row < 2) {
    targetIndex = blackIndex + 4;
  } else if ((direction === 'LEFT' || direction === 'a' || direction === 'A') && col > 0) {
    targetIndex = blackIndex - 1;
  } else if ((direction === 'RIGHT' || direction === 'd' || direction === 'D') && col < 3) {
    targetIndex = blackIndex + 1;
  }

  // If move is valid within boundaries
  if (targetIndex !== -1) {
    [boardState[blackIndex], boardState[targetIndex]] = [boardState[targetIndex], boardState[blackIndex]];
    moveCount++;
    renderBoard();
    checkWinCondition();
  }
}

window.addEventListener("keydown", (e) => {
  if (!isPlaying) return;

  const key = e.key;
  if (key === "ArrowUp" || key === "w" || key === "W") {
    e.preventDefault();
    moveBlackTile("UP");
  } else if (key === "ArrowDown" || key === "s" || key === "S") {
    e.preventDefault();
    moveBlackTile("DOWN");
  } else if (key === "ArrowLeft" || key === "a" || key === "A") {
    e.preventDefault();
    moveBlackTile("LEFT");
  } else if (key === "ArrowRight" || key === "d" || key === "D") {
    e.preventDefault();
    moveBlackTile("RIGHT");
  }
});

function checkWinCondition() {
  const isWon = boardState.every((val, idx) => val === SOLVED_STATE[idx]);

  if (isWon) {
    isPlaying = false;
    clearInterval(timerInterval);
    timerInterval = null;

    winMsgEl.classList.remove("hidden");

    startBtn.innerText = "Chơi lại";
    startBtn.className = "bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-2.5 rounded-lg text-lg transition duration-200 shadow";

    addHistoryRecord();
  }
}

function addHistoryRecord() {
  historyCount++;
  const mins = Math.floor(secondsElapsed / 60).toString().padStart(2, '0');
  const secs = (secondsElapsed % 60).toString().padStart(2, '0');
  const timeStr = `${mins}:${secs}`;

  const row = document.createElement("tr");
  row.className = "hover:bg-gray-50 transition";
  row.innerHTML = `
    <td class="py-2 px-4 font-semibold">${historyCount}</td>
    <td class="py-2 px-4">${moveCount}</td>
    <td class="py-2 px-4 font-mono">${timeStr}</td>
  `;

  historyListEl.prepend(row);
}
