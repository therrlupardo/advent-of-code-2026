import {describe, expect, it, test} from "vitest";
import {
    calculatePrintTime,
    DAMAGED_TRACE,
    DOWN_LEFT_CORNER,
    DOWN_RIGHT_CORNER,
    findNewValueFor,
    findNonLoopedValueFor,
    getAvailableOptionsFor,
    hasLoopStartingWith,
    HORIZONTAL_TRACE,
    inputToBoard,
    OBSTRUCTION,
    solveTask1,
    solveTask2,
    UP_LEFT_CORNER,
    UP_RIGHT_CORNER,
    VERTICAL_TRACE
} from "./solution.ts";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";

describe("Day 9", () => {
    const EXAMPLE = `...#..
......
F...F.
L..7..
......
...#..`;
    const LARGER_MAINBOARD =`F7F-.....7
|||F..|L..
..||FJL-..
...LJF-..J
L..7#L..-7
F..JF-.F7|
|F7#L..|||
|||F...JLJ
||||..---7
LJLJL----J`;
    const MINIBOARD = `F-7
|#|
L-J`
    describe('Task 1', () => {
        it ('should solve for example input', () => {
            expect(solveTask1(EXAMPLE)).toEqual(290521);
        })
        it('should solve for puzzle input', () => {
            const result = solveTask1(PUZZLE_INPUT);
            expect(result).not.toEqual(5951803225);
            expect(result).not.toEqual(6189543748);
            expect(result).not.toEqual(7571138944);
            expect(result).not.toEqual(7574182957);
            expect(result).toBeGreaterThan(7574182957);
            expect(result).toEqual(7966856582);
        })
    })
    describe('Task 2', () => {
        it('should solve for example input', () => {
            expect(solveTask2(EXAMPLE)).toEqual(662985)
        })
        it('should solve for larger mainboard', () => {
            expect(solveTask2(LARGER_MAINBOARD)).toEqual(2663193)
        })
        it('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(8632973240)
        })
    })

    describe('Helper functions', () => {
        describe('inputToBoard', () => {
            it('should convert miniboard to board', () => {
                const converted = inputToBoard(MINIBOARD);
                expect(converted.length).toEqual(3);
                expect(converted[0].length).toEqual(3);
                expect(converted[0][0]).toEqual('F');
                expect(converted[0][1]).toEqual('-');
                expect(converted[0][2]).toEqual('7');
                expect(converted[1][0]).toEqual('|');
                expect(converted[1][1]).toEqual('#');
                expect(converted[1][2]).toEqual('|');
                expect(converted[2][0]).toEqual('L');
                expect(converted[2][1]).toEqual('-');
                expect(converted[2][2]).toEqual('J');
            })
        })
        describe('calculatePrintTime', () => {
            it ('should calculate for tiny mainboard from task', () => {
                const board = inputToBoard(MINIBOARD);
                expect(calculatePrintTime(board)).toEqual(50104);
            })
            it ('should calculate print time for larger mainboard', () => {
                const board = inputToBoard(LARGER_MAINBOARD);
                expect(calculatePrintTime(board)).toEqual(1853455);
            })
        })

        describe('findNewValueFor', () => {
            describe('corners', () => {
                test.each([
                    ['..\n..', 0, 0, DOWN_RIGHT_CORNER],
                    ['..\n..', 0, 1, DOWN_LEFT_CORNER],
                    ['..\n..', 1, 0, UP_RIGHT_CORNER],
                    ['..\n..', 1, 1, UP_LEFT_CORNER],
                ])('should find correct new value for board %s (%s, %s) as %s', (board, x, y, output)=> {
                    expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
                })
            })
            describe('top row', () => {
                test.each([
                    ['..#\n...', 0, 1, DOWN_LEFT_CORNER],
                    ['#..\n...', 0, 1, DOWN_RIGHT_CORNER],
                    ['F.-\n...', 0, 1, HORIZONTAL_TRACE],
                    ['F.7\n...', 0, 1, HORIZONTAL_TRACE],
                    ['-.7\n...', 0, 1, HORIZONTAL_TRACE],
                    ['-.-\n...', 0, 1, HORIZONTAL_TRACE],
                    ['-..\n...', 0, 1, DAMAGED_TRACE],
                    ['-#.\n...', 0, 1, OBSTRUCTION],
                    ['--.\n...', 0, 1, HORIZONTAL_TRACE],
                    ['-..\n.#.', 0, 1, HORIZONTAL_TRACE],
                    ['..7\n.L.\n...', 0, 1, DOWN_RIGHT_CORNER]
                ])('should find correct new value for board %s in (%s, %s) as %s', (board, x, y, output)=> {
                    expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
                })
            })
            describe('bottom row', () => {
                test.each([
                    ['...\n..#', 1, 1, UP_LEFT_CORNER],
                    ['...\n#..', 1, 1, UP_RIGHT_CORNER],
                    ['...\nL.-', 1, 1, HORIZONTAL_TRACE],
                    ['...\nL.J', 1, 1, HORIZONTAL_TRACE],
                    ['...\n-.J', 1, 1, HORIZONTAL_TRACE],
                    ['...\n-.-', 1, 1, HORIZONTAL_TRACE],
                    ['...\n-..', 1, 1, DAMAGED_TRACE],
                    ['...\n-#.', 1, 1, OBSTRUCTION],
                    ['...\n--.', 1, 1, HORIZONTAL_TRACE],
                    // bottom row
                ])('should find correct new value for board %s in (%s, %s) as %s', (board, x, y, output)=> {
                    expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
                })
            });
            describe('left column', () => {
                test.each([
                    ['#\n.\n.', 1, 0, DOWN_RIGHT_CORNER],
                    ['.\n.\n#', 1, 0, UP_RIGHT_CORNER],
                    ['F\n.\nL', 1, 0, VERTICAL_TRACE],
                    ['F\n.\n|', 1, 0, VERTICAL_TRACE],
                    ['|\n.\n|', 1, 0, VERTICAL_TRACE],
                    ['|\n.\nL', 1, 0, VERTICAL_TRACE],
                ])('should find correct new value for board %s in (%s, %s) as %s', (board, x, y, output)=> {
                    expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
                })
            })
            describe('right column', () => {
                test.each([
                    ['.#\n..\n..', 1, 1, DOWN_LEFT_CORNER],
                    ['..\n..\n.#', 1, 1, UP_LEFT_CORNER],
                    ['.7\n..\n.J', 1, 1, VERTICAL_TRACE],
                    ['.7\n..\n.|', 1, 1, VERTICAL_TRACE],
                    ['.|\n..\n.|', 1, 1, VERTICAL_TRACE],
                    ['.|\n..\n.J', 1, 1, VERTICAL_TRACE],
                ])('should find correct new value for board %s in (%s, %s) as %s', (board, x, y, output)=> {
                    expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
                })
            })
            describe('center', () => {
                test.each([
                    ['...\n|.|\n...', 1, 1, VERTICAL_TRACE],
                    ['...\n#.#\n...', 1, 1, VERTICAL_TRACE],
                    ['.7.\n..7\n...', 1, 1, UP_RIGHT_CORNER],
                    ['.7.\nL..\n...', 1, 1, UP_LEFT_CORNER],
                    ['...\nL..\n.|.', 1, 1, DOWN_LEFT_CORNER],
                    ['...\n..7\n.|.', 1, 1, DOWN_RIGHT_CORNER],
                    ['...\nF.J\n...', 1, 1, HORIZONTAL_TRACE],
                ])('should find correct new value for board %s in (%s, %s) as %s', (board, x, y, output)=> {
                expect(findNewValueFor(inputToBoard(board), x, y)).toEqual(output);
            })
            })
        })

        describe('findNonLoopedValueFor', () => {
            test.each([
                ['#F7\n...\nJF.', 1,1, UP_LEFT_CORNER],
                ['F-7\nL..\nF..', 1,1, DOWN_LEFT_CORNER],
            ])('should find correct new value for board %s in top row (%s, %s) as %s', (board, x, y, output)=> {
                expect(findNonLoopedValueFor(inputToBoard(board), x, y)).toEqual(output);
            })
        })

        describe('getAvailableOptionsFor', () => {
            test.each([
                ['#F7\n...\nJF.', 1,1, [UP_LEFT_CORNER, UP_RIGHT_CORNER]],
            ])('should find correct new value for board %s in top row (%s, %s) as %s', (board, x, y, output)=> {
                expect(getAvailableOptionsFor(inputToBoard(board), x, y).sort()).toEqual(output.sort());
            })
        })

        describe('hasLoopStartingWith', () => {
            test.each([
                ['#F7\n.LJ\n...', 1,1, true],
                ['#F7\n.L.\n...', 1,1, false],
                ['#F7\n.J|\n...', 1,1, false],
                ['F-7\nL..\nF..', 1,1, false],
                ['F-7\nL7|\nF..', 1,2, false],
                ['#F7\nFJ.\nJF.', 1,0, false],
            ])('should identify loop in %s, starting from (%s, %s): %s', (board, x, y, output)=> {
                expect(hasLoopStartingWith(inputToBoard(board), x, y)).toBe(output);
            })
        })
    })
})