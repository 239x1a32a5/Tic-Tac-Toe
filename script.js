const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status-text");
const restartButton = document.getElementById("restart-button");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameIsRunning = true;
let scores = {
    X: 0,
    O: 0,
    draw: 0
};

cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = Number(clickedCell.dataset.index);

    if (board[clickedCellIndex] !== "" || !gameIsRunning) {
        return;
    }

    updateCell(clickedCell, clickedCellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
    let roundWon = false;
    let winningCells = [];

    for (let i = 0; i < winningCombinations.length; i++) {
        const combination = winningCombinations[i];
        const firstCell = board[combination[0]];
        const secondCell = board[combination[1]];
        const thirdCell = board[combination[2]];

        if (firstCell === "" || secondCell === "" || thirdCell === "") {
            continue;
        }

        if (firstCell === secondCell && secondCell === thirdCell) {
            roundWon = true;
            winningCells = combination;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        scores[currentPlayer]++;
        updateScoreboard();
        highlightWinningCells(winningCells);
        endGame();
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a draw!";
        scores.draw++;
        updateScoreboard();
        endGame();
        return;
    }

    changePlayer();
}

function highlightWinningCells(winningCells) {
    winningCells.forEach((index) => {
        cells[index].classList.add("winning-cell");
    });
}

function endGame() {
    gameIsRunning = false;
    cells.forEach((cell) => {
        cell.disabled = true;
    });
}

function updateScoreboard() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameIsRunning = true;
    statusText.textContent = "Player X's turn";

    cells.forEach((cell) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winning-cell");
    });
}
