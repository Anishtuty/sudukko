document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('sudoku-board');
    const solveBtn = document.getElementById('solve-btn');
    const resetBtn = document.getElementById('reset-btn'); // Link to the HTML ID
    
    // Initial Puzzle Template
    const initialGrid = [
        [5, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 9, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 2, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 1, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 7, 9]
    ];

    // Create a working copy of the grid
    let grid = JSON.parse(JSON.stringify(initialGrid));

    function createBoard() {
        boardElement.innerHTML = '';
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'cell';
                
                if (grid[r][c] !== 0) {
                    input.value = grid[r][c];
                    input.readOnly = true;
                    input.classList.add('fixed'); // Add a class for pre-filled numbers
                } else {
                    input.value = '';
                    input.readOnly = false;
                }
                boardElement.appendChild(input);
            }
        }
    }

    // --- Backtracking Solver Logic ---
    function isValid(board, r, c, k) {
        for (let i = 0; i < 9; i++) {
            const m = 3 * Math.floor(r / 3) + Math.floor(i / 3);
            const n = 3 * Math.floor(c / 3) + i % 3;
            if (board[r][i] == k || board[i][c] == k || board[m][n] == k) return false;
        }
        return true;
    }

    function solve(board) {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] == 0) {
                    for (let k = 1; k <= 9; k++) {
                        if (isValid(board, r, c, k)) {
                            board[r][c] = k;
                            if (solve(board)) return true;
                            board[r][c] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    // Solve Button Click
    solveBtn.addEventListener('click', () => {
        if (solve(grid)) {
            createBoard();
        }
    });

    // New Game / Reset Button Click
    resetBtn.addEventListener('click', () => {
        // Reset the grid back to the initial state
        grid = JSON.parse(JSON.stringify(initialGrid));
        createBoard();
        
        // Add a small animation effect for "High Graphics" feel
        boardElement.style.transform = "scale(0.95)";
        setTimeout(() => {
            boardElement.style.transform = "scale(1)";
        }, 150);
    });

    createBoard();
});