/**
 * Iterate over every DAMAGED_TRACE field in board (represented by .)
 * Try to deduce it's new value based on set of rules:
 * - if field is board corner - return matching corner (i.e. in top-left corner we place corner directing left and bottom)
 * - if field is on outer border we check neighbors on border - if any is blocking (obstruction, corner fields facing other way) - we put corresponding corner (i.e. if in first row we have ..#, then in the middle has to be 7)
 * - if 2 neighbors are directed into checked one - checked has to match it (i.e. -.- forces middle one to be -)
 * - if 2 neighbors are directed in other ways then checked - then checked has to be in other directions (i.e. #.# forces middle one to be |)
 *
 * If no changes are detected in entire board scan - we calculate print time based on task conditions
 *
 * @param input NxM board, each character should be one of Field type
 */
export function solveTask1(input: string): number {
    const board = inputToBoard(input);
    const deducedBoard = deduceMainBoardFields(board);
    return calculatePrintTime(deducedBoard);
}

/**
 * Idea is mostly the same as in task 1, but after initial filling we are checking options for each field that was left as DAMAGED_TRACE
 * Firstly we check what options are left for given field.
 * Then for each possible option we try to find values for it DAMAGED neighbors.
 * If there is exactly one option we check if it is creating inner loop.
 * If it is - we throw error, which marks option as impossible.
 * We repeat until board is filled, then we calculate print time based on task conditions
 * @param input
 */
export function solveTask2(input: string): number {
    const board = inputToBoard(input);

    const deducedBoard = deduceMainBoardFields(board);
    const filledBoard = fillBoard(deducedBoard);
    return calculatePrintTime(filledBoard);
}

function deduceMainBoardFields(board: Field[][]): Field[][] {
    let changed = true;
    while (changed) {
        changed = false;
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                const newValue = findNewValueFor(board, i, j);
                if (newValue !== board[i][j]) {
                    board[i][j] = newValue;
                    changed = true;
                }
            }
        }
    }
    return board;
}

export function fillBoard(board: Field[][]) {
    let changed = true;
    while (changed) {
        changed = false;
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                let newValue = findNewValueFor(board, i, j);
                if (newValue !== board[i][j]) {
                    board[i][j] = newValue;
                    changed = true;
                } else {
                    const newValue = findNonLoopedValueFor(board, i, j);

                    if (newValue !== board[i][j]) {
                        board[i][j] = newValue;
                        changed = true;
                    }
                }
            }
        }
    }
    return board;
}

export function calculatePrintTime(board: Field[][]): number {
    let result = 0;
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            result += (1 + i + j * 1000) * getPrintTimeOf(board[i][j]);
        }
    }
    return result;
}

export function inputToBoard(input: string): Field[][] {
    return input.split('\n').map(line => line.split('') as Field[]);
}

export function getPrintTimeOf(field: Field): number {
    switch (field) {
        case '#':
            return 0;
        case '.':
            return 0;
        case '|':
            return 2;
        case '-':
            return 3;
        case 'F':
            return 5;
        case '7':
            return 7;
        case 'L':
            return 11;
        case 'J':
            return 13;
    }
}

export function findNewValueFor(board: Field[][], i: number, j: number): Field {
    const currentValue = board[i][j];
    if (currentValue !== DAMAGED_TRACE) {
        return currentValue;
    }

    // region border
    if (i === 0) {
        if (j === 0) {
            return DOWN_RIGHT_CORNER;
        }
        if (j === board[i].length - 1) {
            return DOWN_LEFT_CORNER;
        }
        const leftNeighbor = board[i][j - 1];
        const rightNeighbor = board[i][j + 1];
        const downNeighbor = board[i + 1][j];
        if ([OBSTRUCTION, DOWN_LEFT_CORNER].includes(leftNeighbor)) {
            return DOWN_RIGHT_CORNER;
        }
        if ([OBSTRUCTION, DOWN_RIGHT_CORNER].includes(rightNeighbor)) {
            return DOWN_LEFT_CORNER;
        }
        if ([DOWN_RIGHT_CORNER, HORIZONTAL_TRACE].includes(leftNeighbor) && [DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(rightNeighbor)) {
            return HORIZONTAL_TRACE;
        }
        if ([OBSTRUCTION, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(downNeighbor)) {
            return HORIZONTAL_TRACE;
        }
        if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
            return DOWN_LEFT_CORNER;
        }
        if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
            return DOWN_RIGHT_CORNER;
        }

        return currentValue;
    }
    if (i === board.length - 1) {
        if (j === 0) {
            return UP_RIGHT_CORNER;
        }
        if (j === board[i].length - 1) {
            return UP_LEFT_CORNER;
        }
        const leftNeighbor = board[i][j - 1];
        const rightNeighbor = board[i][j + 1];
        const upNeighbor = board[i - 1][j];
        if ([OBSTRUCTION, UP_LEFT_CORNER].includes(leftNeighbor)) {
            return UP_RIGHT_CORNER;
        }
        if ([OBSTRUCTION, UP_RIGHT_CORNER].includes(rightNeighbor)) {
            return UP_LEFT_CORNER;
        }
        if ([UP_RIGHT_CORNER, HORIZONTAL_TRACE].includes(leftNeighbor) && [UP_LEFT_CORNER, HORIZONTAL_TRACE].includes(rightNeighbor)) {
            return HORIZONTAL_TRACE;
        }
        if ([OBSTRUCTION, UP_RIGHT_CORNER, UP_LEFT_CORNER, HORIZONTAL_TRACE].includes(upNeighbor)) {
            return HORIZONTAL_TRACE;
        }
        if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
            return UP_RIGHT_CORNER;
        }
        if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
            return UP_LEFT_CORNER;
        }

        return currentValue;
    }
    if (j === 0) {
        const upNeighbor = board[i - 1][j];
        const downNeighbor = board[i + 1][j];
        const rightNeighbor = board[i][j + 1];
        if ([OBSTRUCTION, UP_RIGHT_CORNER].includes(upNeighbor)) {
            return DOWN_RIGHT_CORNER;
        }
        if ([OBSTRUCTION, DOWN_RIGHT_CORNER].includes(downNeighbor)) {
            return UP_RIGHT_CORNER;
        }
        if ([DOWN_RIGHT_CORNER, VERTICAL_TRACE].includes(upNeighbor) && [UP_RIGHT_CORNER, VERTICAL_TRACE].includes(downNeighbor)) {
            return VERTICAL_TRACE;
        }
        if ([OBSTRUCTION, VERTICAL_TRACE, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER].includes(rightNeighbor)) {
            return VERTICAL_TRACE;
        }
        if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
            return UP_RIGHT_CORNER;
        }
        if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
            return DOWN_RIGHT_CORNER;
        }

        return currentValue;
    }
    if (j === board[i].length - 1) {
        const upNeighbor = board[i - 1][j];
        const downNeighbor = board[i + 1][j];
        const leftNeighbor = board[i][j - 1];
        if ([OBSTRUCTION, UP_LEFT_CORNER].includes(upNeighbor)) {
            return DOWN_LEFT_CORNER;
        }
        if ([OBSTRUCTION, DOWN_LEFT_CORNER].includes(downNeighbor)) {
            return UP_LEFT_CORNER;
        }
        if ([DOWN_LEFT_CORNER, VERTICAL_TRACE].includes(upNeighbor) && [UP_LEFT_CORNER, VERTICAL_TRACE].includes(downNeighbor)) {
            return VERTICAL_TRACE;
        }
        if ([OBSTRUCTION, VERTICAL_TRACE, UP_LEFT_CORNER, DOWN_LEFT_CORNER].includes(leftNeighbor)) {
            return VERTICAL_TRACE;
        }
        if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
            return UP_LEFT_CORNER;
        }
        if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
            return DOWN_LEFT_CORNER;
        }
        return currentValue;
    }
    // endregion border

    const upNeighbor = board[i - 1][j];
    const downNeighbor = board[i + 1][j];
    const leftNeighbor = board[i][j - 1];
    const rightNeighbor = board[i][j + 1];

    if ([DOWN_LEFT_CORNER, DOWN_RIGHT_CORNER, VERTICAL_TRACE].includes(upNeighbor) && [UP_RIGHT_CORNER, UP_LEFT_CORNER, VERTICAL_TRACE].includes(downNeighbor)) {
        return VERTICAL_TRACE;
    }

    if ([UP_RIGHT_CORNER, DOWN_RIGHT_CORNER, HORIZONTAL_TRACE].includes(leftNeighbor) && [UP_LEFT_CORNER, DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(rightNeighbor)) {
        return HORIZONTAL_TRACE;
    }

    if ([OBSTRUCTION, UP_LEFT_CORNER, DOWN_LEFT_CORNER, VERTICAL_TRACE].includes(leftNeighbor) && [OBSTRUCTION, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER, VERTICAL_TRACE].includes(rightNeighbor)) {
        return VERTICAL_TRACE;
    }
    if ([OBSTRUCTION, HORIZONTAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(upNeighbor) && [OBSTRUCTION, HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(downNeighbor)) {
        return HORIZONTAL_TRACE;
    }
    if ([OBSTRUCTION, UP_RIGHT_CORNER, UP_LEFT_CORNER, HORIZONTAL_TRACE].includes(upNeighbor) && [OBSTRUCTION, VERTICAL_TRACE, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER].includes(rightNeighbor)) {
        return DOWN_LEFT_CORNER;
    }
    if ([OBSTRUCTION, UP_RIGHT_CORNER, UP_LEFT_CORNER, HORIZONTAL_TRACE].includes(upNeighbor) && [OBSTRUCTION, VERTICAL_TRACE, UP_LEFT_CORNER, DOWN_LEFT_CORNER].includes(leftNeighbor)) {
        return DOWN_RIGHT_CORNER
    }
    if ([OBSTRUCTION, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(downNeighbor) && [OBSTRUCTION, VERTICAL_TRACE, UP_LEFT_CORNER, DOWN_LEFT_CORNER].includes(leftNeighbor)) {
        return UP_RIGHT_CORNER;
    }
    if ([OBSTRUCTION, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(downNeighbor) && [OBSTRUCTION, VERTICAL_TRACE, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER].includes(rightNeighbor)) {
        return UP_LEFT_CORNER
    }
    if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
        return UP_RIGHT_CORNER;
    }
    if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
        return UP_LEFT_CORNER;
    }
    if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(leftNeighbor)) {
        return DOWN_LEFT_CORNER;
    }
    if ([VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(downNeighbor) && [HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(rightNeighbor)) {
        return DOWN_RIGHT_CORNER;
    }

    return DAMAGED_TRACE;
}

export function findNonLoopedValueFor(board: Field[][], i: number, j: number): Field {
    if (board[i][j] !== DAMAGED_TRACE) {
        return board[i][j];
    }

    const options: Field[] = getAvailableOptionsFor(board, i, j);

    if (options.length === 0) {
        throw new Error(`No options found for (${i}, ${j})`);
    }
    if (options.length === 1) {
        board[i][j] = options[0];
    } else {
        const optionsThatDoNotCreateLoop = options.filter(option => {
                board[i][j] = option;

                const anyNeighborCreatesLoop = [
                    i > 0 ? {i: i - 1, j} : undefined,
                    j > 0 ? {i, j: j - 1} : undefined,
                    i < board.length - 1 ? {i: i + 1, j} : undefined,
                    j < board[i].length - 1 ? {i, j: j + 1} : undefined
                ]
                    .filter(entry => entry !== undefined)
                    .filter(entry => {
                        return board[entry.i][entry.j] === DAMAGED_TRACE
                    })
                    .filter(entry => {
                        const entryOptions = getAvailableOptionsFor(board, entry.i, entry.j);
                        if (entryOptions.length !== 1) {
                            return false;
                        }
                        board[entry.i][entry.j] = entryOptions[0];
                        const createsLoop = hasLoopStartingWith(board, entry.i, entry.j);
                        board[entry.i][entry.j] = DAMAGED_TRACE;
                        return createsLoop;
                    });
                board[i][j] = DAMAGED_TRACE;
                return anyNeighborCreatesLoop.length === 0;
            })

        if (optionsThatDoNotCreateLoop.length === 1) {
            board[i][j] = optionsThatDoNotCreateLoop[0];
        }
    }

    return board[i][j];
}

function getFieldNeighbors(field: string, i: number, j: number): { i: number, j: number }[] {
    const next = [];
    switch (field) {
        case HORIZONTAL_TRACE:
            next.push({i, j: j - 1});
            next.push({i, j: j + 1});
            break;
        case VERTICAL_TRACE:
            next.push({i: i - 1, j});
            next.push({i: i + 1, j});
            break;
        case DOWN_RIGHT_CORNER:
            next.push({i: i + 1, j});
            next.push({i, j: j + 1});
            break;
        case DOWN_LEFT_CORNER:
            next.push({i: i + 1, j});
            next.push({i, j: j - 1});
            break;
        case UP_RIGHT_CORNER:
            next.push({i: i - 1, j});
            next.push({i, j: j + 1});
            break;
        case UP_LEFT_CORNER:
            next.push({i: i - 1, j});
            next.push({i, j: j - 1});
            break;
    }
    return next;
}

export function hasLoopStartingWith(board: Field[][], i: number, j: number): boolean {
    if (board[i][j] === DAMAGED_TRACE) {
        return false;
    }
    const visited = new Set<string>();

    function markAsVisited(i: number, j: number) {
        visited.add(`${i};${j}`);
    }

    markAsVisited(i, j);

    let toCheck = getFieldNeighbors(board[i][j], i, j);
    try {
        while (toCheck.length > 0) {
            let newToCheck: { i: number, j: number }[] = [];
            toCheck.forEach(entry => {
                if (i < 0 || j < 0 || j > board[0].length - 1 || i > board.length - 1) {
                    throw new Error('Found index out of bounds');
                }
                const field = board[entry.i][entry.j];
                if ([OBSTRUCTION, DAMAGED_TRACE].includes(field)) {
                    throw new Error(`Found invalid field: ${field}`)
                }
                markAsVisited(entry.i, entry.j);
                const fieldNeighbors = getFieldNeighbors(field, entry.i, entry.j);
                newToCheck = [...newToCheck, ...fieldNeighbors].filter(entry => !visited.has(`${entry.i};${entry.j}`));
            })
            toCheck = newToCheck;
        }
    } catch (e) {
        return false;
    }
    return true;
}

export function getAvailableOptionsFor(board: Field[][], i: number, j: number): Field[] {
    if (board[i][j] !== DAMAGED_TRACE) {
        return [board[i][j]];
    }
    return ([HORIZONTAL_TRACE, VERTICAL_TRACE, DOWN_LEFT_CORNER, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER, UP_LEFT_CORNER] as Field[])
        .filter(option => i === 0 ? ![VERTICAL_TRACE, UP_LEFT_CORNER, UP_RIGHT_CORNER].includes(option) : true)
        .filter(option => i === board.length - 1 ? ![VERTICAL_TRACE, DOWN_LEFT_CORNER, DOWN_RIGHT_CORNER].includes(option) : true)
        .filter(option => j === 0 ? ![HORIZONTAL_TRACE, DOWN_LEFT_CORNER, UP_LEFT_CORNER].includes(option) : true)
        .filter(option => j === board[i].length - 1 ? ![HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, UP_RIGHT_CORNER].includes(option) : true)
        .filter(option => {
            if (i > 0) {
                const upNeighbor = board[i - 1][j];
                if ([OBSTRUCTION, UP_LEFT_CORNER, UP_RIGHT_CORNER, HORIZONTAL_TRACE].includes(upNeighbor)) {
                    return [HORIZONTAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(option);
                }
                if ([VERTICAL_TRACE, DOWN_RIGHT_CORNER, DOWN_LEFT_CORNER].includes(upNeighbor)) {
                    return [VERTICAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(option);
                }
            }
            return true;
        })
        .filter(option => {
            if (i < board.length - 1) {
                const downNeighbor = board[i + 1][j];
                if ([OBSTRUCTION, DOWN_LEFT_CORNER, DOWN_RIGHT_CORNER, HORIZONTAL_TRACE].includes(downNeighbor)) {
                    return [HORIZONTAL_TRACE, UP_RIGHT_CORNER, UP_LEFT_CORNER].includes(option);
                }
                if ([VERTICAL_TRACE, UP_LEFT_CORNER, UP_RIGHT_CORNER].includes(downNeighbor)) {
                    return [VERTICAL_TRACE, DOWN_LEFT_CORNER, DOWN_RIGHT_CORNER].includes(option);
                }
            }
            return true;
        })
        .filter(option => {
            if (j > 0) {
                const leftNeighbor = board[i][j - 1];
                if ([OBSTRUCTION, UP_LEFT_CORNER, DOWN_LEFT_CORNER, VERTICAL_TRACE].includes(leftNeighbor)) {
                    return [VERTICAL_TRACE, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER].includes(option);
                }
                if ([UP_RIGHT_CORNER, DOWN_RIGHT_CORNER, HORIZONTAL_TRACE].includes(leftNeighbor)) {
                    return [HORIZONTAL_TRACE, UP_LEFT_CORNER, DOWN_LEFT_CORNER].includes(option);
                }
            }
            return true;
        })
        .filter(option => {
            if (j < board[i].length - 1) {
                const rightNeighbor = board[i][j + 1];
                if ([OBSTRUCTION, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER, VERTICAL_TRACE].includes(rightNeighbor)) {
                    return [VERTICAL_TRACE, UP_LEFT_CORNER, DOWN_LEFT_CORNER].includes(option);
                }
                if ([UP_LEFT_CORNER, DOWN_LEFT_CORNER, HORIZONTAL_TRACE].includes(rightNeighbor)) {
                    return [HORIZONTAL_TRACE, UP_RIGHT_CORNER, DOWN_RIGHT_CORNER].includes(option);
                }
            }
            return true;
        })
        ;
}

// region field types
export const OBSTRUCTION = '#';
export type OBSTRUCTION = typeof OBSTRUCTION;
export const DAMAGED_TRACE = '.';
export type DAMAGED_TRACE = typeof DAMAGED_TRACE;
export const VERTICAL_TRACE = '|';
export type VERTICAL_TRACE = typeof VERTICAL_TRACE;
export const HORIZONTAL_TRACE = '-';
export type HORIZONTAL_TRACE = typeof HORIZONTAL_TRACE;
export const DOWN_RIGHT_CORNER = 'F';
export type DOWN_RIGHT_CORNER = typeof DOWN_RIGHT_CORNER;
export const DOWN_LEFT_CORNER = '7';
export type DOWN_LEFT_CORNER = typeof DOWN_LEFT_CORNER;
export const UP_RIGHT_CORNER = 'L';
export type UP_RIGHT_CORNER = typeof UP_RIGHT_CORNER;
export const UP_LEFT_CORNER = 'J';
export type UP_LEFT_CORNER = typeof UP_LEFT_CORNER;
export type Field =
    OBSTRUCTION
    | DAMAGED_TRACE
    | VERTICAL_TRACE
    | HORIZONTAL_TRACE
    | DOWN_LEFT_CORNER
    | DOWN_RIGHT_CORNER
    | UP_LEFT_CORNER
    | UP_RIGHT_CORNER;
// endregion field types