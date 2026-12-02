import { describe, expect, it } from "vitest";
import {EXAMPLE_INPUT} from "./data/example-input.ts";
import {solveTask1, solveTask2} from "./solution.ts";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";

describe('Day 1', () => {
    describe('Task 1', () => {
        it ('should solve for example data', () => {
            expect(solveTask1(EXAMPLE_INPUT)).toEqual(186276);
        });
        it ('should solve for puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toEqual(108962172);
        })
    })
    describe('Task 2', () => {

        it ('should solve for example data', () => {
            expect(solveTask2(EXAMPLE_INPUT)).toEqual(193050);
        });
        it ('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(108962172);
        })
    })
})