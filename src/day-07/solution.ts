export function solveTask1(input: string, searchedItemName: string = 'SHOVEL'): string {
    const positionMap = new Map<string, Position | PositionBetween | PositionVectorFrom>

    input.split('\n').forEach(instruction => {
        if (instruction.includes('between')) {
            const key = instruction.split(' ')[0];
            const a = instruction.split(' ')[3];
            const b = instruction.split(' ')[5];
            if (positionMap.has(key)) {
                console.log(`Key ${key} already exists in map`, {existing: positionMap.get(key), newOne: {a, b}});
            }
            positionMap.set(key, {a, b})
            return;
        }
        if (instruction.includes('at')) {
            const key = instruction.split(' ')[0];
            const position = convertCoordinatesToPosition(instruction.split(' ')[3]);
            if (positionMap.has(key)) {
                console.log(`Key ${key} already exists in map`, {existing: positionMap.get(key), newOne: position});
            }
            positionMap.set(key, position);
            return;
        }
        if (instruction.includes('from')) {
            const key = instruction.split(' ')[0];
            const from = instruction.split(' ')[4];
            const vector = convertCoordinatesToPosition(instruction.split(' ')[2]);
            if (positionMap.has(key)) {
                console.log(`Key ${key} already exists in map`, {
                    existing: positionMap.get(key),
                    newOne: {...vector, from}
                });
            }
            positionMap.set(key, {...vector, from});
            return;
        }
    })

    const searchedItemPosition = findPositionOf(searchedItemName);

    function findPositionOf(entry: string | Position): Position {
        if (typeof entry !== 'string') {
            return entry;
        }
        const positionHint = positionMap.get(entry)!;
        if ('from' in positionHint) {
            const from = findPositionOf(positionHint.from);
            const to: Position = {
                x: from.x + positionHint.x,
                y: from.y + positionHint.y
            }
            positionMap.set(entry as string, to);
            return to;
        }
        if ('a' in positionHint) {
            const a = findPositionOf(positionHint.a);
            const b = findPositionOf(positionHint.b);
            const result = {
                x: (a.x + b.x) / 2,
                y: (a.y + b.y) / 2,
            }
            positionMap.set(entry as string, result);
            return result;
        }

        return positionMap.get(entry)! as Position;
    }

    return `${searchedItemPosition.x},${searchedItemPosition.y}`;
}

function convertCoordinatesToPosition(coordinates: string): Position {
    const x = +coordinates.split(',')[0].replace('+', '');
    const y = +coordinates.split(',')[1].replace('+', '');

    return {x, y};
}

export function convertInputToListOfEquations(input: string): Equation[] {
    const equations: Equation[] = [];
    input.split('\n').forEach(instruction => {
        if (instruction.includes('between')) {
            const coeffs = new Map<string, number>();
            coeffs.set(instruction.split(' ')[0], 2);
            coeffs.set(instruction.split(' ')[3], -1);
            coeffs.set(instruction.split(' ')[5], -1);

            equations.push({
                coeffs,
                bx: 0,
                by: 0,
            });
            return;
        }
        if (instruction.includes('at')) {
            const coeffs = new Map<string, number>();
            coeffs.set(instruction.split(' ')[0], 1);
            const position = instruction.split(' ')[3].split(',');
            equations.push({
                coeffs,
                bx: +(position[0].replace('+', '')),
                by: +(position[1].replace('+', '')),
            })
        }
        if (instruction.includes('from')) {
            const coeffs = new Map<string, number>();
            coeffs.set(instruction.split(' ')[0], 1);
            coeffs.set(instruction.split(' ')[4], -1);
            const position = instruction.split(' ')[2].split(',');
            equations.push({
                coeffs,
                bx: +(position[0].replace('+', '')),
                by: +(position[1].replace('+', '')),
            })

        }
    })
    return equations;
}

export function convertEquationsToVariableIndices(equations: Equation[]): Map<string, number> {
    const variableIndices = new Map<string, number>();
    equations.forEach(equation => {
        [...equation.coeffs.keys()].forEach(key => {
            if (!variableIndices.has(key)) {
                variableIndices.set(key, variableIndices.size);
            }
        })
    })
    return variableIndices;
}

export function convertEquationsToMatrix(equations: Equation[], variableIndices: Map<string, number>): number[][] {
    const matrix: number[][] = [];
    equations.forEach(equation => {
        const row = new Array(variableIndices.size + 2).fill(0);
        [...equation.coeffs.keys()].forEach(coeff => {
            row[variableIndices.get(coeff)!] = equation.coeffs.get(coeff);
        })
        row[row.length - 2] = equation.bx;
        row[row.length - 1] = equation.by;
        matrix.push(row);
    })
    return matrix;
}

export function findPivotIndex(matrix: number[][], column: number, startingRow = 0): number {
    let max = -Number.MAX_SAFE_INTEGER;
    let maxIndex = startingRow;
    for (let row = startingRow; row < matrix.length; row++) {
        if (Math.abs(matrix[row][column]) > max) {
            max = Math.abs(matrix[row][column]);
            maxIndex = row;
        }
    }
    return maxIndex;
}

export function swapRows(matrix: number[][], from: number, to: number): number[][] {
    if (from === to) {
        return matrix;
    }
    const tmp = matrix[from];
    matrix[from] = matrix[to];
    matrix[to] = tmp;
    return matrix;
}

export function eliminate(matrix: number[][], pivotIndex: number, column: number): number[][] {
    for (let row = pivotIndex + 1; row < matrix.length; row++) {
        if (Math.abs(matrix[row][column]) < Number.EPSILON) {
            continue;
        }
        const a = matrix[row][column] / matrix[pivotIndex][column] ;
        for (let i = 0; i < matrix[row].length; i++) {
            matrix[row][i] = matrix[row][i] - a * matrix[pivotIndex][i];
        }
    }
    return matrix;
}

export function findValueOf(n: string, matrix: number[][], variableIndices: Map<string, number>, pivotCols: number[]): string {
    const index = variableIndices.get(n)!;
    const r = pivotCols.indexOf(index);
    if (r === -1) {
        throw new Error(`Unable to find value of ${n}`);
    }
    const row = matrix[r];
    return `${Math.round(row[variableIndices.size])},${Math.round(row[variableIndices.size + 1])}`
}

export function solveTask2(input: string, searchedValue: string): string {
    const equations: Equation[] = convertInputToListOfEquations(input);
    const variableIndices = convertEquationsToVariableIndices(equations);
    let matrix = convertEquationsToMatrix(equations, variableIndices);

    const pivotCols: number[] = [];
    let row = 0;

    for (let column = 0; column < variableIndices.size && row < matrix.length; column++) {
        const pivotIndex = findPivotIndex(matrix, column, row);
        if (Math.abs(matrix[pivotIndex][column]) < Number.EPSILON) continue;
        matrix = swapRows(matrix, pivotIndex, row);
        matrix = eliminate(matrix, row, column);
        pivotCols.push(column);
        row++;
    }

    for (let r = pivotCols.length -1; r >= 0; r--) {
        const column = pivotCols[r];
        const a = 1 / matrix[r][column];
        for (let i = 0; i < variableIndices.size+2; i++) {
            matrix[r][i] = matrix[r][i] * a;
        }

        for (let i = 0; i < r; i++) {
            const multiplier = matrix[i][column] / matrix[r][column];

            for (let j = 0; j < variableIndices.size + 2; j++) {
                matrix[i][j] = matrix[i][j] - matrix[r][j] * multiplier;
            }
        }
    }

    return findValueOf(searchedValue, matrix, variableIndices, pivotCols);
}

export type Position = { x: number; y: number }
export type PositionBetween = { a: string | Position, b: string | Position }
export type PositionVectorFrom = { x: number; y: number, from: string | Position }

interface Equation {
    coeffs: Map<string, number>;
    bx: number;
    by: number;
}
