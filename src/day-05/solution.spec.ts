import {describe, expect, it, test} from "vitest";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";
import {
    parseBksp,
    parseDivision,
    parseMultiple, parseMultipleKeys,
    parseOct, parseReplace,
    parseSingleDigit,
    solveTask1,
    solveTask2
} from "./solution.ts";

describe("Day 5", () => {
    describe("Task 1", () => {
        test.each([
            [['[9]','[oct]','[bksp]'], 1],
            [['[9]','[/2]','[/2]'], 2],
            [['[9]','[/2]'], 4],
            [['[9]','[oct]','[/2]'], 5],
            [['[9]','[*9]','[bksp]'], 8],
            [['[9]'], 9],
        ])('should parse example %s as %s', (test, result) => {
            expect(parseMultipleKeys(test)).toBe(result);
        })
        it('should solve for example data', () => {
            expect(solveTask1('[9] [*9] [/2] [1->9] [oct] [bksp]')).toEqual(4268)
        })
        it('should solve for puzzle data', () => {
            expect(solveTask1(PUZZLE_INPUT)).toEqual(25131);
        })
    })
    describe('Parsers', () => {
        describe('oct', () => {
            test.each([
                [123, 173],
                [173, 255]
            ])('should parse %s to %s using OCT key', (input, output) => {
                expect(parseOct(input)).toEqual(output)
            });
        });
        describe('single digit', () => {
            test.each([
                [0, '9', 9],
                [9, '9', 99],
                ])('should parse %s to %s using single digit instruction', (value, instruction, output) => {
                    expect(parseSingleDigit(value, instruction)).toEqual(output)
            })
        });
        describe('bksp', () => {
            test.each([
                [0, 0],
                [9, 0],
                [99, 9]
            ])('should parse %s to %s using BKSP key', (input, output) => {
                expect(parseBksp(input)).toEqual(output)
            })
        });
        describe('multiplier', () => {
            test.each([
                [0, '*11', 0],
                [123, '*11', 1353]
            ])('should parse %s to %s using multiplier key', (value, instruction, output) => {
                expect(parseMultiple(value, instruction)).toEqual(output);
            })
        })
        describe('division', () => {
            test.each([
                [118, '/7', 16],
                [16, '/7', 2],
            ])('should parse %s to %s using division key', (value, instruction, output) => {
                expect(parseDivision(value, instruction)).toEqual(output);
            })
        })
        describe('replace', () => {
            test.each([
                [101, '1->8', 808],
                [0, '0->8', 8]
            ])('should parse %s to %s using replace key', (value, instruction, output) => {
                expect(parseReplace(value, instruction)).toEqual(output)
            })
        })
    })
    describe("Task 2", () => {
        it ('should solve example', () => {
            expect(solveTask2('[9] [*9] [/2] [1->9] [oct] [bksp]')).toEqual(35332647)
        })
        it ('should solve puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toEqual(40235559)
        })
    })
})