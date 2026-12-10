import {describe, expect, it, test} from "vitest";
import {
    calculateDistancesInBoard,
    inputToBoards,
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
        it('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(123)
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
    })
})