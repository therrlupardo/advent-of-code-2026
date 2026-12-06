import {describe, expect, it, test} from "vitest";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";
import {
    solveTask1,
    solveTask2
} from "./solution.ts";


describe('Day 6', () => {
    describe('Task 1', () => {
        it ('should solve for example data', () => {
            const input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
            expect(solveTask1(input)).toBe(6);
        })
        it ('should solve for puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toBe(535);
        })
    })
    describe('Task 2', () => {
        it ('should solve for example data', () => {
            const input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
            const knownLocations: Map<1 | 2 | 3, [number,number]> = new Map();
            knownLocations.set(1, [11,20]);
            knownLocations.set(2, [10, 22]);
            knownLocations.set(3, [12, 20]);
            expect(solveTask2(input, 7, knownLocations)).toBe('12,22');
        })
        it ('should solve for puzzle input', () => {
            const knownLocations: Map<1 | 2 | 3, [number,number]> = new Map();
            knownLocations.set(1, [47, 30]);
            knownLocations.set(2, [29, 59]);
            knownLocations.set(3, [56, 35]);
            expect(solveTask2(PUZZLE_INPUT, 2026, knownLocations)).toBe('41,37');
        })
    })
})