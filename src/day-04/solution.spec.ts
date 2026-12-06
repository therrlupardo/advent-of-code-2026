import {describe, expect, it, test} from "vitest";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";
import {solveTask1, solveTask2} from "./solution.ts";

describe('Day 4', () => {
    describe('Task 1', () => {
        test.each([
            ['rgbrgbrgbr', 3],
            ['?rv', 2],
            ['o??v???y', 5],
            ['o??vo??y', 5],
            ['??brygyr', 6],
            ['??bg?v??', 4],
            ['??b?????', 1],
            ['rrrrrrrb', 8],
            ['???', 1]
        ])('should solve example %s as %s', (input, output) => {
            expect(solveTask1(input)).toEqual(output);
        })

        it('should solve list of examples', () => {
            const input = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;
            expect(solveTask1(input)).toEqual(16);
        })


        it('should solve for puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toEqual(7862)
        })
    })
    describe('Task 2', () => {
        it('should solve example with many lines', () => {
            const input = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;
            expect(solveTask2(input)).toEqual(16)
        })
        it('should solve example from task as one long string', () => {
            expect(solveTask2('rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r')).toEqual(16)
        })
        it('should solve for puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(1749)
        })
    })
})