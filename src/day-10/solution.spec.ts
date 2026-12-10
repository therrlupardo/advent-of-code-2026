import {describe, expect, it, test} from "vitest";
import {
    calculateDistancesInBoard, calculateDistancesInParallelBoards, distanceFromShelter, findPositionsOf,
    inputToBoards, ROBOT,
    solveTask1, solveTask2
} from "./solution.ts";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";

describe("Day 10", () => {
    const FULL_EXAMPLE = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;
    const EXAMPLE_PART_1 = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################`;
    const EXAMPLE_PART_2 = `#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################`;
    const EXAMPLE_PART_3 = `#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;
    describe('Task 1', () => {
        it('should solve for full example input', () => {
            expect(solveTask1(FULL_EXAMPLE)).toEqual(48384)
        })
        it('should solve for puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toEqual(38849740800)
        })
    })
    describe('Task 2', () => {
        it('should solve for full example input', () => {
            expect(solveTask2(FULL_EXAMPLE)).toEqual(21 * 16 * 34)
        })
        it('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(735112300)
        })
        describe('Should partially solve task 2', () => {
            it ('should solve part 1', () => {
                const input = PUZZLE_INPUT.split('\n\n')[0];
                expect(solveTask2(input)).toEqual(29)
            });
            it ('should solve part 2', () => {
                const input = PUZZLE_INPUT.split('\n\n')[1];
                expect(solveTask2(input)).toEqual(26)
            });
            it ('should solve part 3', () => {
                const input = PUZZLE_INPUT.split('\n\n')[2];
                expect(solveTask2(input)).toEqual(31)
            });
            it('should solve part 4', () => {
                const input = PUZZLE_INPUT.split('\n\n')[3];
                expect(solveTask2(input)).toEqual(74)
            });
            it('should solve part 5', () => {
                const input = PUZZLE_INPUT.split('\n\n')[4];
                expect(solveTask2(input)).toEqual(425)
            });
        })
    })

    describe('Helper functions', () => {
        describe('input to boards', () => {
            it ('should extract 3 boards from FULL_EXAMPLE', () => {
                const boards = inputToBoards(FULL_EXAMPLE);
                expect(boards.length).toBe(3)
            })
        })
        describe('calculateDistancesInBoard', () => {
            test.each([
                [`#######
#@#...#
#.#.#.#
#...#.#
#.#####
#....S#
#######`, 8],
                [EXAMPLE_PART_1, 28]
            ])('should calculate distance between robots and shelters in board %s as %s', (input, output) => {
                const board = inputToBoards(input)[0];
                expect(calculateDistancesInBoard(board)).toBe(output);
            })
        })
        describe('distanceFromShelter', () => {
            test.each([
                [`#######
#@#...#
#.#.#.#
#...#.#
#.#####
#....S#
#######`, 8],
                [EXAMPLE_PART_1, 28]
            ])('should calculate distance between robots and shelters in board %s as %s', (input, output) => {
                const board = inputToBoards(input)[0];
                const distanceMap = distanceFromShelter(board);
                const robots = findPositionsOf(ROBOT, board);

                const result = robots.reduce((sum, position) => sum += (distanceMap.get(`${position.x};${position.y}`)! ?? 0), 0);
                expect(result).toBe(output);
            })
        })
        describe('calculateDistancesInParrallelBoards', () => {
            test.each([
                [EXAMPLE_PART_1, 21],
                [EXAMPLE_PART_2, 16],
                [EXAMPLE_PART_3, 34],
            ])('should calculate parallel distance on board %s as %s', (input, output) => {
                const board = inputToBoards(input)[0];
                expect(calculateDistancesInParallelBoards(board)).toBe(output);
            })
        })
    })
})