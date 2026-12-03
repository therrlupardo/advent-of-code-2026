import {describe, expect, it, test} from "vitest";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";
import {solveTask1, solveTask2} from "./solution.ts";

describe('Day 3', () => {
    describe('Task 1', () => {
        test.each([
            [`#...#
.....
.....
.....
#...#`, 1],
            [`.#..#
.....
.....
.#..#
.....`, 1],
            [`.....
.....
.##..
.##..
.....`, 1],
            [`#.###
.##.#
##.##
.#.#.
.##.#`, 1],
            [`#..#
.##.
.##.
#..#`, 2],
            [`#...#
.....
..#.#
.....
#.#.#`, 2],
            [`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`, 2],
            [`.##..
.##.#
.....
#.##.
..##.`, 2],
            [`#.#.#
.....
#.#.#
.....
#.#.#`, 5],
            [`#####
#####
#####
#####
#####`, 30]
        ])('should solve board %s as %d', (input, output) => {
            expect(solveTask1(input)).toEqual(output);
        })

        it('should solve puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toEqual(357);
        })
    })

    describe('Task 2', () => {
        test.each([
            [`#...#
.....
.....
.....
#...#`, 1],
            [`.#...
....#
.....
#....
...#.`, 1],
            [`..#..
.....
#...#
.....
..#..`, 1],
            [`....#..
.......
#......
.......
......#
.......
..#....`, 1],
            [`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`, 6],
            [`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`, 6],
            [`#.###
.##.#
##.##
.#.#.
.##.#`, 5],
            [`#######
#######
#######
#######
#######
#######
#######`, 196],
        ])('should solve board %s as %s', (input, output) => {
            expect(solveTask2(input)).toEqual(output);
        })

        it('should solve puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(1588);
        })
    })
})