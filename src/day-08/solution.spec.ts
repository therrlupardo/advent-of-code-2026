import {describe, expect, it, test} from "vitest";
import {
    findLetterAt,
    findStepWhichGeneratedIndex,
    generateStep, parseInput,
    solveTask1, solveTask2
} from "./solution.ts";
import {PUZZLE_INPUT} from "./data/puzzle-input.ts";

describe('Day 8', () => {
    describe('Task 1', () => {
        it('should solve example', () => {
            const input = `Seed: abcde
Password start: 60
Password length: 8`;
            expect(solveTask1(input)).toEqual('dceacbed')
        })
        it('should solve puzzle input', () => {
            expect(solveTask1(PUZZLE_INPUT)).toBe('sgpnwrsgjdgpdrsg');
        })
    })
    describe('Task 2', () => {
        it('should solve example', () => {
            const input = `Seed: abcde
Password start: 60
Password length: 8`;
            expect(solveTask2(input)).toEqual('edebcaac')
        })
        it('should solve puzzle input', () => {
            expect(solveTask2(PUZZLE_INPUT)).toBe('wrrdpgjdnwgsgjdn');
        })
    })
    describe('Helper functions', () => {
        describe('generateStep', () => {
            test.each([
                ['abcde', 1, 'abcdea'],
                ['abcdea', 2, 'abcdeacb'],
                ['abcdeacb', 3, 'abcdeacbedc'],
                ['abcdeacbedc', 4, 'abcdeacbedccaed'],
                ['abcdeacbedccaed', 5, 'abcdeacbedccaedebcae'],
                ['abcdeacbedccaedebcae', 6, 'abcdeacbedccaedebcaecdebca'],
                ['abcdeacbedccaedebcaecdebca', 7, 'abcdeacbedccaedebcaecdebcaaccdebc'],
                ['abcdeacbedccaedebcaecdebcaaccdebc', 8, 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb'],
                ['abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb', 9, 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde'],
                ['abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde', 10, 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd'],
                ['abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd', 11, 'abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc'],
            ])('should generate new text from %s %s', (input, step, output)=> {
                expect(generateStep(input, step)).toEqual(output);
            })
        })
        describe('parseInput', () => {
            test.each([
                [`Seed: njdpgsrw
Password start: 1342
Password length: 16`, 'njdpgsrw', 1342, 16],
                [`Seed: abcde
Password start: 60
Password length: 8`, 'abcde', 60, 8]
            ])('should parse input %s to %s, %s, %s', (input, seed, start, length) => {
                const parsed = parseInput(input);
                expect(parsed.seed).toEqual(seed);
                expect(parsed.start).toEqual(start);
                expect(parsed.length).toEqual(length);

            })
        })
        describe('findStepWhichGeneratedIndex', () => {
            test.each([
                ['abcde', 4, 0],
                ['abcde', 5, 1],
                ['abcde', 6, 2],
                ['abcde', 10, 3],
                ['abcde', 11, 4],
            ])('should find step which generated index %s %s', (seed, index, output) => {
                expect(findStepWhichGeneratedIndex(index, seed.length)).toBe(output);
            })
            describe('findLetterAt', () => {
                test.each([
                    ['abcde', 0, 'a'],
                    ['abcde', 5, 'a'],
                    ['abcde', 19, 'e'],
                    ['abcde', 59, 'd'],
                ])('should find letter based on seed %s on index %s as %s', (seed, index, output) => {
                    expect(findLetterAt(index, seed)).toBe(output);
                })
            })
        })
    })
})