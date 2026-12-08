import {describe, expect, it, test} from "vitest";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";
import {
    convertEquationsToMatrix,
    convertEquationsToVariableIndices, convertInputToListOfEquations,
    eliminate, findPivotIndex, solveTask1, solveTask2, swapRows
} from "./solution.ts";

describe('Day 7', () => {
    describe('Task 1', () => {
        it('should solve example data', () => {
            const input = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;
            expect(solveTask1(input)).toBe('10185,13797');
        })
        it('should solve puzzle data', () => {
            expect(solveTask1(PUZZLE_INPUT)).toBe('14260,19169');
        })
    })
    describe('Task 2', () => {
        it ('should solve example data', () => {
            expect(solveTask2(`B is +6,+2 from M
M is between A and B
A is at 10,4`, 'A')).toBe('10,4');
        })

        it('should solve example from task 1', () => {
            const input = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;
            expect(solveTask2(input, 'SHOVEL')).toBe('10185,13797');
        })
        it('should solve puzzle data', () => {
            expect(solveTask2(PUZZLE_INPUT, 'X')).toBe('14150,13947');
        })

        it('układ z jednym rozwiązaniem nie może dać NaN', () => {
            expect(solveTask2(`D is between B and E
A is at 56,95
A is between B and D
B is between A and C
B is -7,-15 from A`, 'C')).toBe('42,65');
        })

        describe('zmienne wolne', () => {
            it('kolumna bez pivota na końcu', () => {
                expect(solveTask2(`A is at 10,4
G is +0,-0 from H`, 'A')).toBe('10,4');
            })
            it('kolumna bez pivota przed szukaną zmienną', () => {
                expect(solveTask2(`G is +0,-0 from H
A is at 10,4`, 'A')).toBe('10,4');
            })
            it('dwa równania mówiące to samo (B−C i C−B)', () => {
                expect(solveTask2(`A is at 10,4
B is +1,+1 from C
C is -1,-1 from B`, 'A')).toBe('10,4');
            })
        })

        describe('wynik całkowity', () => {
            it('bez śmieci zmiennoprzecinkowych (1)', () => {
                expect(solveTask2(`B is between A and C
A is at 82,75
B is at 25,96
A is between C and D
D is between C and E`, 'C')).toBe('-32,117');
            })
            it('bez śmieci zmiennoprzecinkowych (2)', () => {
                expect(solveTask2(`A is at 2,15
A is between B and C
B is +1,+18 from A
C is between B and D`, 'C')).toBe('1,-3');
            })
        })
    })
    describe('Helper functions', () => {
        const example = `A is at 10,0
M is between A and B
B is +6,+0 from M`;
        describe('convertInputToListOfEquations', () => {
            it('should properly convert IS AT equation', () => {
                const equations = convertInputToListOfEquations(example)[0];
                expect(equations.bx).toEqual(10);
                expect(equations.by).toEqual(0);
                expect(equations.coeffs.get('A')).toEqual(1);
                expect(equations.coeffs.get('B')).not.toBeDefined();
                expect(equations.coeffs.get('M')).not.toBeDefined();
            })
            it('should properly convert IS BETWEEN equation', () => {
                const equation = convertInputToListOfEquations(example)[1];
                expect(equation.bx).toEqual(0);
                expect(equation.by).toEqual(0);
                expect(equation.coeffs.get('A')).toEqual(-1);
                expect(equation.coeffs.get('B')).toEqual(-1);
                expect(equation.coeffs.get('M')).toEqual(2);
            })
            it('should properly convert IS FROM equation', () => {
                const equation = convertInputToListOfEquations(example)[2];
                expect(equation.bx).toEqual(6);
                expect(equation.by).toEqual(0);
                expect(equation.coeffs.get('A')).not.toBeDefined();
                expect(equation.coeffs.get('B')).toEqual(1);
                expect(equation.coeffs.get('M')).toEqual(-1);
            })
        })
        describe('convertEquationsToVariableIndices', () => {
            it('should convert example to map of variables', () => {
                const equations = convertInputToListOfEquations(example);
                const variableIndices = convertEquationsToVariableIndices(equations);
                expect(variableIndices.size).toEqual(3);
                expect(variableIndices.get('A')).toEqual(0);
                expect(variableIndices.get('B')).toEqual(2);
                expect(variableIndices.get('M')).toEqual(1);
            })
        })
        describe('convertEquationsToMatrix', () => {
            it('should convert example to matrix', () => {
                const equations = convertInputToListOfEquations(example);
                const variableIndices = convertEquationsToVariableIndices(equations);
                const matrix = convertEquationsToMatrix(equations, variableIndices);

                expect(matrix.length).toEqual(3)

                expect(matrix[0][0]).toEqual(1);
                expect(matrix[0][1]).toEqual(0);
                expect(matrix[0][2]).toEqual(0);
                expect(matrix[0][3]).toEqual(10);
                expect(matrix[0][4]).toEqual(0);

                expect(matrix[1][0]).toEqual(-1);
                expect(matrix[1][1]).toEqual(2);
                expect(matrix[1][2]).toEqual(-1);
                expect(matrix[1][3]).toEqual(0);
                expect(matrix[1][4]).toEqual(0);

                expect(matrix[2][0]).toEqual(0);
                expect(matrix[2][1]).toEqual(-1);
                expect(matrix[2][2]).toEqual(1);
                expect(matrix[2][3]).toEqual(6);
                expect(matrix[2][4]).toEqual(0);
            })
        })
        describe('findPivotIndex', () => {
            test.each([
                [[[0, -1, 1, 6, 2], [-1, 2, -1, 0, 0], [1, 0, 0, 10, 4]], 0, 0, 1],
                [[[-1, 2, 1, 0, 0], [0, -1, 1, 6, 2], [0, 2, -1, 10, 4]], 1, 1, 2]
            ])('should find correct pivot for %s', (matrix, column, startingRow, output) => {
                expect(findPivotIndex(matrix, column, startingRow)).toEqual(output);
            })
            it('wybiera -5, a nie 3', () => {
                expect(findPivotIndex([[-5, 0, 0], [3, 0, 0]], 0, 0)).toEqual(0);
            })
            it('nie wybiera zera po liczbie ujemnej', () => {
                expect(findPivotIndex([[-2, 0, 0], [0, 0, 0]], 0, 0)).toEqual(0);
            })
        })
        it('should swap matrix rows', () => {
            const matrix = [[0, -1, 1, 6, 2], [-1, 2, -1, 0, 0], [1, 0, 0, 10, 4]];
            const afterSwap = swapRows(matrix, 0, 1);
            expect(afterSwap.length).toEqual(3);
            expect(afterSwap[0]).toStrictEqual([-1, 2, -1, 0, 0]);
            expect(afterSwap[1]).toStrictEqual([0, -1, 1, 6, 2]);
            expect(afterSwap[2]).toStrictEqual([1, 0, 0, 10, 4]);
        })
        describe('eliminate', () => {
            it('should eliminate values in first column', () => {
                const matrix = [[1, 0, 0, 10, 4], [0, -1, 1, 6, 2], [-1, 2, -1, 0, 0]];
                const afterEliminate = eliminate(matrix, 0, 0);
                expect(afterEliminate.length).toEqual(3);
                expect(afterEliminate[0]).toStrictEqual([1, 0, 0, 10, 4]);
                expect(afterEliminate[1]).toStrictEqual([0, -1, 1, 6, 2]);
                expect(afterEliminate[2]).toStrictEqual([0, 2, -1, 10, 4]);
            })
        });

        it('should perform solveTask2 on example', () => {

        })
    })
})