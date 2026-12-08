/**
 * Solution for task 1 of Day 8 of Advent of Code 2026
 *
 * Task 1 is straightforward, generated value is so small that we can just iterate in a loop until we have string with enough length.
 * Then we just return substring matching criteria from input
 * @param input
 */
export function solveTask1(input: string): string {
    const {seed, start, length} = parseInput(input);

    let passwordString = seed;
    let step = 1;
    while (passwordString.length < length + start) {
        passwordString = generateStep(passwordString, step);
        step++;
    }

    return passwordString.substring(start - 1, start + length - 1);
}
/**
 * Solution for task 2 of Day 8 of Advent of Code 2026
 *
 * In task 2 we have much longer input, so we cannot use solution from task 1.
 *
 * However, we can reverse function that generates this huge string and basically check which character is on given index.
 * We can do this by noticing, that if step N generates N new characters, then we can calculate length of entire string as arithmetic sequence:
 * (1 + n) * n / 2 + length(seed)
 * Using formula above we can find in which step given index was generated
 * (i.e. by looping over n and looking for first value, where n-1 was too low and for n is not too low).
 *
 * When we have step, we can find how far is current index from last generated character.
 * As it is generated as reverse of substring, then last character (let's call it f(last)) is the same as f(n).
 * Therefore, f(last-diff) must be the same as f(n+diff).
 * We can repeat this approach until we get to index that is smaller than length of seed. Then we just return seed[index].
 *
 * We repeat process for each letter of password, join them and return as solution
 * @param input
 */
export function solveTask2(input: string): string {
    let {seed, start, length} = parseInput(input);
    start += 100000000000000;

    let result = '';
    for (let i = start - 1; i < start + length - 1; i++) {
        result += findLetterAt(i, seed);
    }

    return result;
}

export function parseInput(input: string): { seed: string, start: number, length: number } {
    const seed = input.split('\n')[0].split(': ')[1];
    const start = +input.split('\n')[1].split(': ')[1];
    const length = +input.split('\n')[2].split(': ')[1];
    return {seed, start, length};
}

export function generateStep(previous: string, step: number): string {
    const start = step - 1;
    const end = start + step;
    const substring = previous.substring(start, end);
    return `${previous}${reverseString(substring)}`
}

function reverseString(input: string): string {
    let result = '';
    for (let i = input.length - 1; i >= 0; i--) {
        result += input[i];
    }
    return result;
}

export function findLetterAt(index: number, seed: string): string {
    if (index < seed.length) {
        return seed[index];
    }
    const n = findStepWhichGeneratedIndex(index, seed.length);
    const lastInStep = n * (n+1) / 2 + seed.length - 1;
    const diff = lastInStep - index;
    return findLetterAt(n+diff-1, seed);
}

export function findStepWhichGeneratedIndex(index: number, seedLength: number): number {
    let n = 0;
    if (index < seedLength) {
        return 0;
    }

    while(true) {
        const left = seedLength + n * (n-1) / 2;
        const right = seedLength +n * (n+1) / 2;

        if (left <= index + 1 && index + 1 <= right) {
            return n;
        }
        n++;
    }
}

