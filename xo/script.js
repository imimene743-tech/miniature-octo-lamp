const boardElement = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset-btn');

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
const human = "X";
const machine = "O";

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Lignes
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colonnes
    [0, 4, 8], [2, 4, 6]             // Diagonales
];

// Au clic sur une case
cells.forEach(cell => cell.addEventListener('click', handleHumanTurn));
resetBtn.addEventListener('click', resetGame);

function handleHumanTurn(e) {
    const index = e.target.getAttribute('data-index');

    if (board[index] !== "" || !gameActive) return;

    updateCell(e.target, index, human);

    if (!checkWinner(human)) {
        if (board.includes("")) {
            statusText.innerText = "La machine réfléchit...";
            setTimeout(machineTurn, 500); //temps de reflexion
        } else {
            statusText.innerText = "Match nul !";
        }
    }
}

function machineTurn() {
    if (!gameActive) return;

    //  prendre une case vide au hasard
    let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

    const targetCell = document.querySelector(`[data-index='${randomIndex}']`);
    updateCell(targetCell, randomIndex, machine);

    if (!checkWinner(machine)) {
        statusText.innerText = "À vous (X)";
    }
}

function updateCell(element, index, player) {
    board[index] = player;
    element.innerText = player;
    element.classList.add('taken');
}

function checkWinner(player) {
    let roundWon = false;

    for (let condition of winConditions) {
        if (board[condition[0]] === player && board[condition[1]] === player && board[condition[2]] === player) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerText = player === human ? "Vous avez gagné !" : "La machine a gagné !";
        gameActive = false;
        return true;
    }
    return false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.innerText = "À vous (X)";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('taken');
    });
}