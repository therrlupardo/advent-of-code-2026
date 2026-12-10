/**
 * Solution for Task 1 of Day 10 of Advent of Code 2026
 *
 * Input data is set of N boards, each of which contains M smaller boards - labyrinths on which robots has to navigate.
 *
 * In this task we have to individually solve each of smaller boards, than sum solutions per each board, then multiply results by each other.
 *
 * To find searched value we are using BFS algorithm, which means that we start at robot position and calculate distance from the start position to any other available position
 * (i.e. if robot can move 1 field down from the start, then if (1,1) has 0 distance, then (2,1) has 1. If later robot can go 1 field right and 1 field down - we get (3,1)=2 and (2,2)=2.
 * We iterate over entire board, and finally we extract distance for finish point.
 * In each step we go 1 layer deeper, so distance is increasing after every move.
 */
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

export function findPositionsOf(field: Field, board: Board): Position[] {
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

/**
 * Solution for Task 2 of Day 10 of Advent of Code 2026
 *
 * In this task we complicate things by steering all robots at the same time.
 * We operate in quite similar way as in previous task, but here we are using location of all robots instead of using separate distance maps for all separately.
 * We can use BFS here as well - however some of test cases are so huge, that BFS needs to use too much memory to find solutions.
 *
 * To improve this solution we change algorithm - instead of BFS we will use A*.
 * In this algorithm we operate on few variables:
 * * g - distance we already traveled
 * * h - heuristic, in our case the lowest number of steps we have to take to reach our goal - so length of longest distance between any of robots and it's shelter
 * * f = g + h
 *
 * We are running (kind of) infinite loop here by iterating over buckets.
 * Bucket is representation of map, where key is f (so predicted total path), and value is points that may be using this path.
 * We iterate over buckets, from smallest f to biggest.
 * In each loop we check, if currently checked point gives us better or worse g then one that we already found for this point.
 * If it is worse, we skip it and all paths that would come from this.
 * If it is better, we fill buckets with new values, based on g that we have.
 * We iterate until all robots reach shelters at the same time.
 * As we go layer by layer, then first solution found has to be optimal one, and therefore solution for our task
 *
 * When we have solutions for all boards, we multiply them by each other and that's solution for entire task.Ľ
 */
export function solveTask2(input: string): number {
    const boards: Board[] = inputToBoards(input);
    return boards.map(board => {
        // printBoard(board);
        const result = calculateDistancesInParallelBoards(board);
        console.log(result);
        return result;
    }).reduce((a, b) => a * b, 1);
}

function positionsToParallelPositionString(positions: Position[]): string {
    return positions.map(positionToString).join('|');
}

function parallelPositionStringToPositions(parallelPositionString: string): Position[] {
    return parallelPositionString.split('|').map(entry => {
        const [x, y] = entry.split(';').map(Number);
        return {x, y};
    })
}

function fieldsToCheck(robots: Position[], board: Field[][]) {
    const directions = [{x: -1, y: 0}, {x: 1, y: 0}, {x: 0, y: 1}, {x: 0, y: -1}];
    return directions.map(direction => {
        return robots.map(robot => {
            if (board[robot.x + direction.x][robot.y + direction.y] !== CRYSTAL) {
                return {x: robot.x + direction.x, y: robot.y + direction.y};
            }
            return robot;
        })
    });
}

export function calculateDistancesInParallelBoards(board: Board): number {
    const distancesFromShelters = distanceFromShelter(board);
    const h = (robots: Position[]) =>
        Math.max(...robots.map(r => distancesFromShelters.get(positionToString(r))!));

    const buckets: string[][] = [];
    const bestG = new Map<string, number>();
    const push = (state: string, g: number) => {
        const f = g + h(parallelPositionStringToPositions(state));
        (buckets[f] ??= []).push(state);
    };
    let robots = findPositionsOf(ROBOT, board);
    const shelters = findPositionsOf(SHELTER, board);

    const start = positionsToParallelPositionString(robots);
    bestG.set(start, 0);
    push(start, 0);
    const goal = positionsToParallelPositionString(shelters);

    while(true) {
        for (let f = 0; f < buckets.length; f++) {
            const bucket = buckets[f];
            if (!bucket) continue;
            while (bucket.length > 0) {
                const state = bucket.pop()!;
                const robotPositions = parallelPositionStringToPositions(state);
                const g = f - h(robotPositions);
                if (g > bestG.get(state)!) continue;

                if (state === goal) {
                    // console.log('Found matching state', {state, goal, g, f, h, buckets});
                    return g;
                }

                fieldsToCheck(robotPositions, board).forEach(next => {
                    const key = positionsToParallelPositionString(next);
                    const old = bestG.get(key);
                    if (old === undefined || g + 1 < old) {
                        bestG.set(key, g + 1);
                        push(key, g + 1);
                    }
                });


            }
        }
    }
}

export function distanceFromShelter(board: Board): Map<PositionString, number> {
    const distanceMap = new Map<PositionString, number>();
    const shelters = findPositionsOf(SHELTER, board);
    shelters.forEach(shelter => {
        let distance = 0;
        distanceMap.set(positionToString(shelter), distance);
        let toCheck = getNonCrystalNeighborsOf(shelter, board);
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
    return distanceMap;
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

function stringToPosition(positionString: PositionString): Position {
    const [x, y] = positionString.split(';').map(Number);
    return {x, y}
}