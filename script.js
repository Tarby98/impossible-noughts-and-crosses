// JAVASCRIPT FOR NOUGHTS AND CROSSES //

// GAME CONTROLS //

const cells = document.querySelectorAll('[data-cell]');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');

let currentPlayer = 'X';
let gameActive = true;

// HOW TO WIN //

const WINNING_COMBOS = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// STARTING THE GAME //

function startGame() {
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('taken');
    cell.addEventListener('click', handlePlayerClick, { once: true });
  });
  currentPlayer = 'X';
  gameActive = true;
  messageEl.textContent = "Your turn (X)";
}

// PLAYER CONTROLS //

function handlePlayerClick(e) {
  const cell = e.target;
  if (!gameActive || cell.textContent !== '') return;

  cell.textContent = 'X';
  cell.classList.add('taken');

  if (checkWin('X')) {
    messageEl.textContent = "🎉 You win!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    messageEl.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  messageEl.textContent = "Computer's turn (O)";
  setTimeout(() => computerMove(), 400);
}

// COMPUTER CONTROLS //

function computerMove() {
  if (!gameActive) return;

  const bestMove = getBestMove();
  if (bestMove !== null) {
    cells[bestMove].textContent = 'O';
    cells[bestMove].classList.add('taken');
  }

  if (checkWin('O')) {
    messageEl.textContent = "💻 Computer wins!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    messageEl.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  messageEl.textContent = "Your turn (X)";
}

// MAKING THE COMPUTER IMPOSSIBLE // 

function getBestMove() {
  let bestScore = -Infinity;
  let move = null;

  cells.forEach((cell, index) => {
    if (cell.textContent === '') {
      cell.textContent = 'O';
      let score = minimax(0, false);
      cell.textContent = '';
      if (score > bestScore) {
        bestScore = score;
        move = index;
      }
    }
  });

  return move;
}

// MINIMAX ALGORITHM //

function minimax(depth, isMaximizing) {
  if (checkWin('O')) return 1;
  if (checkWin('X')) return -1;
  if (isDraw()) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    cells.forEach((cell, index) => {
      if (cell.textContent === '') {
        cell.textContent = 'O';
        let score = minimax(depth + 1, false);
        cell.textContent = '';
        bestScore = Math.max(score, bestScore);
      }
    });
    return bestScore;
  } else {
    let bestScore = Infinity;
    cells.forEach((cell, index) => {
      if (cell.textContent === '') {
        cell.textContent = 'X';
        let score = minimax(depth + 1, true);
        cell.textContent = '';
        bestScore = Math.min(score, bestScore);
      }
    });
    return bestScore;
  }
}

// CHECKS FOR WINS AND DRAWS //

function checkWin(player) {
  return WINNING_COMBOS.some(combo => {
    return combo.every(index => cells[index].textContent === player);
  });
}

function isDraw() {
  return [...cells].every(cell => cell.textContent !== '');
}

// RESTART BUTTON //

restartBtn.addEventListener('click', startGame);

// STARTS THE GAME WHEN WEBSITE IS OPENED //

startGame();