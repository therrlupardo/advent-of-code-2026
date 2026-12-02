import {describe, expect, it, test} from "vitest";
import {rotate, solveTask1, rearrange, solveTask2} from "./solution.ts";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";

describe('Day 02', () => {
    describe('Task 1', () => {
        test.each([
            ['obbvb', 16],
            ['obbvb', 16],
            ['obbvb', 16],
            ['obbvb', 16],
        ])('should solve for example %s', (input, output) => {
            expect(solveTask1(input)).toBe(output);
        });

        it('should solve for puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toBe(3769);
        })
    });

    describe('Task 2', () => {
        test.each([
            ['rybryb', 32],
            ['vrvbvg', 33],
            ['groovyyoyo', 55],
            ['roygbvroygbvroygbv', 103],
        ])('should solve for example %s', (input, output) => {
            expect(solveTask2(input)).toBe(output);
        })

        it('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toBe(6175);
        })
    });

    describe('Helper functions', () => {
        describe('rotate', () => {
            test.each([
                ['roygbv', 1, 'oygbvr'],
                ['roygbv', 2, 'ygbvro'],
                ['roygbv', 3, 'gbvroy'],
                ['roygbv', 4, 'bvroyg'],
                ['roygbv', 5, 'vroygb'],
                ['roygbv', 6, 'roygbv'],
            ])('should rotate %s by %d to get %s', (input, by, output) => {
                expect(rotate(input, by)).toEqual(output);
            });
        });

        describe('sort', () => {
            test.each([
                ['rybryb', 'rrbbyy'],
                ['vrvbvg', 'rvvvbg'],

            ])('should sort %s to %s', (input, output) => {
                expect(rearrange(input)).toEqual(output);
            })
        })
    })
});
