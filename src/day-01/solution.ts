/**
 * Solution for tasks from day 1 of Advent of Code 2026
 * @link https://adventofcode.com/2026/day/1
 */

/**
 * Solution for task 1 of day 1 of Advent of Code 2026.
 *
 * Firstly we convert input to map, where key is item ID and value is number of it's occurrences.
 * Secondly we find 3rd highest number by converting map to list and sorting it descendant and taking 3rd item from that list
 * Thirdly we find 3 highest numbers by filtering map only leaving entries with values higher or equal to value found in last step
 * Lastly we multiply keys of found values and return it
 *
 * @param input string with numbers in each line. Each entry represents container, each ID represents item inside of it
 */
export function solveTask1(input: string): number {
    const numberOfContainers = extractNumberOfContainers(input);
    const thirdHighestCount = [...numberOfContainers.values()]
        .sort((a, b) => b - a)[2]
    return [...numberOfContainers]
        .filter(entry => entry[1] >= thirdHighestCount)
        .reduce((total, entry) => total * entry[0], 1);
}


/**
 * The same solution as above, but we reverse sorting (so it's ascendant) and we flip comparison (so we find 3 lowest values instead of 3 highest)
 */
export function solveTask2(input: string): number {
    const numberOfContainers = extractNumberOfContainers(input);
    const thirdLowestCount = [...numberOfContainers.values()]
        .sort((a, b) => a - b)[2]
    return [...numberOfContainers]
        .filter(entry => entry[1] <= thirdLowestCount)
        .reduce((total, entry) => total * entry[0], 1);
}


/**
 * Convert list of numbers (input) to map, where key is ID of item and value is number of it's occurrences
 */
function extractNumberOfContainers(input: string) {
    const containerIds = input.split('\n')
        .filter(line => line !== '')
        .map(Number);
    const numberOfIdOccurrences = new Map<number, number>();
    containerIds.forEach(id => {
        if (numberOfIdOccurrences.has(id)) {
            numberOfIdOccurrences.set(id, numberOfIdOccurrences.get(id)! + 1);
        } else {
            numberOfIdOccurrences.set(id, 1);
        }
    })
    return numberOfIdOccurrences;
}