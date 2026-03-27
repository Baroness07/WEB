$(function() {
    const SIZE = 4;
    const EMPTY_VALUE = 16;

    let board = [];
    let finish = false;

    const goalBoard = [
        [1,2,3,4],
        [5,6,7,8],
        [9,10,11,12],
        [13,14,15,16]
    ];


    function getEmptyPos() {
        for (let i = 0; i < SIZE; i++) {
            for (let j = 0; j < SIZE; j++) {
                if (board[i][j] == EMPTY_VALUE) {
                    return {row : i, col : j};
                }
            }
        }
        return { row: -1, col: -1 };
    }

    $('#board').on('click', '.tile', function() {
        if (finish) {
            return;
        }
        const $tile = $(this);
        const row = parseInt($tile.data('row'), 10);
        const col = parseInt($tile.data('col'), 10);
        move(row, col);
    });

    function move(row, col) {
        if (finish) {
            return false;
        }

        const tileValue = board[row][col];
        if (tileValue === EMPTY_VALUE) {
            return false;
        }

        const emptyPos = getEmptyPos();
        const isAdjacent = (Math.abs(emptyPos.row - row) + Math.abs(emptyPos.col - col)) === 1;

        if (isAdjacent) {
            board[emptyPos.row][emptyPos.col] = tileValue;
            board[row][col] = EMPTY_VALUE;
            save();
            checkWin();
            return true;
        }
        return false;
    }

    function save() {
        for (let i = 0; i < SIZE; i++) {
            for (let j = 0; j < SIZE; j++) {
                const value = board[i][j];
                const $tile = $(`.tile[data-row='${i}'][data-col='${j}']`);
                if (value === EMPTY_VALUE) {
                    $tile.text('').addClass('empty');
                } else {
                    $tile.text(value).removeClass('empty');
                }
            }
        }
    }

    function shuffle() {
        for (let i=0; i < SIZE; i++) {
            for (let j=0; j < SIZE; j++) {
                board[i][j] = goalBoard[i][j];
            }
        }

        for (let step = 0; step < 450; step++) {
            moveRandom();
        }
        finish = false;
        save();
    }

    function moveRandom() {
        const empty = getEmptyPos();
        const possibleMoves = [];
        const neighbors = [
            { row: empty.row - 1, col: empty.col },
            { row: empty.row + 1, col: empty.col },
            { row: empty.row, col: empty.col - 1 },
            { row: empty.row, col: empty.col + 1 }
        ];
        for (let n of neighbors) {
            if (n.row >= 0 && n.row < SIZE && n.col >= 0 && n.col < SIZE) {
                possibleMoves.push(n);
            }
        }
        if (possibleMoves.length === 0) return false;
        const randomIndex = Math.floor(Math.random() * possibleMoves.length);
        const target = possibleMoves[randomIndex];
        const val = board[target.row][target.col];
        board[empty.row][empty.col] = val;
        board[target.row][target.col] = EMPTY_VALUE;
        return true;
    }

    $('#btn').on('click', function() {
        shuffle();
        document.getElementById('win-message').style.display = 'none';
    });

    function checkWin() {
        if (finish) return true;
        for (let i = 0; i < SIZE; i++) {
            for (let j = 0; j < SIZE; j++) {
                if (board[i][j] !== goalBoard[i][j]) return false;
            }
        }
        finish = true;
        $('#win-message').fadeIn(300);
        return true;
    }

    function moveArray(dx, dy) {
        if (finish) return;
        const empty = getEmptyPos();
        const tileRow = empty.row + dx;
        const tileCol = empty.col + dy;
        if (tileRow >= 0 && tileRow < SIZE && tileCol >= 0 && tileCol < SIZE) {
            move(tileRow, tileCol);
        }
    }

    $(window).on('keydown', function(e) {
        if (finish) return;
        switch (e.key) {
            case 'ArrowUp': e.preventDefault(); moveArray(1, 0); break;
            case 'ArrowDown': e.preventDefault(); moveArray(-1, 0); break;
            case 'ArrowLeft': e.preventDefault(); moveArray(0, 1); break;
            case 'ArrowRight': e.preventDefault(); moveArray(0, -1); break;
        }
    });

    function init() {
        board = Array(SIZE).fill().map(() => Array(SIZE));
        shuffle();
    }

    init();

});