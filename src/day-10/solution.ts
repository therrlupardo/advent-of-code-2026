export function solveTask1(input: string): number {
    const boards: Board[] = inputToBoards(input);
    return boards.map((board) => {
        return calculateDistancesInBoard(board);
    }).reduce((a, b) => a * b, 1);
}

export function calculateDistancesInBoard(board: Board): number {
    const distanceMap = new Map<PositionString, number>();
    // printBoard(board);
    const robots = findPositionsOf(ROBOT, board);
    const shelters = findPositionsOf(SHELTER, board);
    robots.forEach(robot => {
        let distance = 0;
        distanceMap.set(positionToString(robot), distance);
        let toCheck = getNonCrystalNeighborsOf(robot, board);
        while (toCheck.length > 0) {
            let newCheck = new Set<PositionString>();
            distance++;
            toCheck.forEach(check => {
                if (!distanceMap.has(positionToString(check))) {
                    distanceMap.set(positionToString(check), distance);
                    getNonCrystalNeighborsOf(check, board).forEach(n => newCheck.add(positionToString(n)));
                }
            })
            toCheck = [...newCheck.values()].map(stringToPosition);
        }
    })
    return shelters.reduce((sum, position) => sum += distanceMap.get(positionToString(position)) ?? 0, 0)
}

function findPositionsOf(field: Field, board: Board): Position[] {
    const positions: Position[] = [];
    for (let x = 0; x < board.length; x++) {
        for (let y = 0; y < board[x].length; y++) {
            if (board[x][y] === field) {
                positions.push({x, y})
            }
        }
    }
    return positions;
}

function getNeighborsOf(field: Position): Position[] {
    return [
        {x: field.x - 1, y: field.y},
        {x: field.x + 1, y: field.y},
        {x: field.x, y: field.y - 1},
        {x: field.x, y: field.y + 1},
    ]
}

function getNonCrystalNeighborsOf(field: Position, board: Board): Position[] {
    return getNeighborsOf(field).filter(position => board[position.x][position.y] !== CRYSTAL);
}

export function solveTask2(input: string): string {
    throw new Error('Not implemented yet')
}

function printBoard(board: Board): void {
    console.log(board.map(line => line.join('')).join('\n'));
}

export function inputToBoards(input: string): Board[] {
    return input.split('\n\n')
        .map(board => board
            .split('\n')
            .map(line => line.split('') as Field[])
        )
}

// region types
export const CRYSTAL = '#';
export type CRYSTAL = typeof CRYSTAL;
export const PATH = '.';
export type PATH = typeof PATH;
export const SHELTER = 'S';
export type SHELTER = typeof SHELTER;
export const ROBOT = '@';
export type ROBOT = typeof ROBOT;
export type Field = CRYSTAL | SHELTER | ROBOT | PATH;
export type Board = Field[][];
export type Position = { x: number, y: number };
export type PositionString = `${number};${number}`;
// endregion types

function positionToString(position: Position): PositionString {
    return `${position.x};${position.y}`;
}

function stringToPosition(positionString: PositionString) : Position {
    const [x,y] = positionString.split(';').map(Number);
    return {x,y}
}