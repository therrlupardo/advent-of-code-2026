/**
 * Solution for task 1 of Day 5 of Advent of Code 2026
 *
 * In this task we calculate every combination of 1,2 or 3 keys and sum results.
 * Number of keys is low (6 in example, 9 in puzzle input), so we do not have to consider memory / time issues.
 * For biggest example we have 3^9 combinations, which is below 1000 - so quite low.
 */
export function solveTask1(input: string): number {
    const availableButtons = input.split(' ').map(clearInstruction);
    console.log(availableButtons);
    let results = new Set<number>([0]);

    availableButtons.forEach(button => {
        results.add(parseInstruction(0, button));
    })

    results = doubleClicksFor(results, availableButtons);
    results = tripleClicksFor(results, availableButtons);

    console.log(results);

    return [...results.values()].reduce((sum, value) => sum + value, 0);
}

/**
 * Solution for task 2 of Day 5 of Advent of Code 2026
 *
 * We search for each value that we can get to, which is lower than 10000.
 * We always start from 0, we have break condition (max value of 9999).
 * So we start from array with single value - 0, calculate every value that we can get from it using any instruction - so in example we get not more than 6 new values.
 * Then we check if any value is higher than 9999 or already was reached.
 * If both conditions are false - we repeat operation, as long as list with values to be check is not empty.
 * If it is empty - that means that every number we could get to from our starting value (0) was already reached and checked.
 */
export function solveTask2(input: string): number {
    const availableButtons = input.split(' ').map(clearInstruction);
    const results = new Set<number>([0]);

    let toCheck = [0];
    while (toCheck.length > 0) {
        const result = toCheck.map(value => availableButtons.map(instruction => parseInstruction(value, instruction)))
            .flat()
            .filter(x => x < 10_000)
            .filter(x => !results.has(x));
        toCheck = [...new Set(result).values()];
        toCheck.forEach(value => results.add(value));
    }


    return [...results.values()].reduce((sum, value) => sum + value, 0);
}

// Below we have set of methods which calculate new value for each instruction

export function doubleClicksFor(results: Set<number>, instructions: string[]): Set<number> {
    for (let i = 0; i < instructions.length; i++) {
        for (let j = 0; j < instructions.length; j++) {
            results.add(parseMultipleKeys([instructions[i], instructions[j]]));
        }
    }
    return results;
}

export function tripleClicksFor(results: Set<number>, instructions: string[]): Set<number> {
    for (let i = 0; i < instructions.length; i++) {
        for (let j = 0; j < instructions.length; j++) {
            for (let k = 0; k < instructions.length; k++) {
                results.add(parseMultipleKeys([instructions[i], instructions[j], instructions[k]]))
            }
        }
    }
    return results;
}

export function parseMultipleKeys(instructions: string[]): number {
    let value = 0;
    instructions.forEach(instruction => {
        value = parseInstruction(value, instruction);
    })
    return value;
}

export function parseInstruction(value: number, instruction: string): number {
    instruction = clearInstruction(instruction);
    if (instruction === 'oct') {
        return parseOct(value);
    }
    if (instruction === 'bksp') {
        return parseBksp(value);
    }
    if (instruction.includes('*')) {
        return parseMultiple(value, instruction);
    }
    if (instruction.includes('/')) {
        return parseDivision(value, instruction);
    }
    if (instruction.includes('->')) {
        return parseReplace(value, instruction);
    }

    return parseSingleDigit(value, instruction);
}

function clearInstruction(instruction: string): string {
    return instruction.replace('[', '').replace(']', '');
}

export function parseSingleDigit(currentValue: number, instruction: string): number {
    return +`${currentValue}${instruction}`;
}

export function parseOct(value: number): number {
    return +(value).toString(8);
}

export function parseBksp(value: number): number {
    if (value <= 9) {
        return 0
    }

    const valueAsString = value.toString();
    return +valueAsString.substring(0, valueAsString.length - 1);
}

export function parseMultiple(value: number, instruction: string): number {
    const multiplier = +instruction.replace('*', '');
    return value * multiplier;
}

export function parseDivision(value: number, instruction: string): number {
    const divider = +instruction.replace('/', '');
    return Math.floor(value / divider);
}

export function parseReplace(value: number, instruction: string): number {
    const [replace, replaceWith] = instruction.split('->');
    return +(value.toString().replaceAll(replace, replaceWith));
}



