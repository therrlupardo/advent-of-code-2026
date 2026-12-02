/**
 * Solution for tasks from day 2 of Advent of Code 2026
 * @link https://adventofcode.com/2026/day/2
 */

/**
 * Base colors in order they appear in task definition
 */
const BASE_WAYPOINTS = 'roygbv';
/**
 * Base colors in order of max distance, we start with red, than we have violet (as furthest from red), than blue (as furthest from violet) etc
 */
const COLOR_DISTANCE_MAP = 'rvbgyo'


/**
 * Solution for task 1 of day 2 of Advent of Code 2026
 *
 * On each step of program we find position of given color in current waypoint list. If it is 0 - we convert it to 6, as robot has to go around to next occurrence of that color.
 * We add index of that color to our result.
 * Next we rotate waypoints, so starting position is on color that we were looking for.
 * Repeat for each color in program, return total result after all steps as solution.
 *
 * @param input - program for a robot, it is built from up to 6 letters representing colors. Each color means where does robot go next
 */
export function solveTask1(input: string): number {
    let result = 0;
    let waypoints = BASE_WAYPOINTS;
    input.split('').forEach(item => {
        const itemIndex = waypoints.indexOf(item);
        if (itemIndex === 0) {
            result += BASE_WAYPOINTS.length;
        } else {
            result += itemIndex;
        }
        waypoints = rotate(waypoints, itemIndex)
    })
    return result;
}

/**
 * Rearranges input, so all waypoints are sorted as in COLOR_DISTANCE_MAP.
 * Than solves as in task 1
 */
export function solveTask2(input: string): number {
    const rearranged = rearrange(input);

    return solveTask1(rearranged);
}

/**
 * Rotates given text by given amount of characters.
 * In example, if by=1 than result is the same string, but first letter becomes last
 */
export function rotate(text: string, by: number): string {
    const start = text.substring(0, by);
    const end = text.substring(text.length, by);
    return `${end}${start}`;

}

/**
 * Rearranges characters in given string based on order from COLOR_DISTANCE_MAP.
 * It counts number of each letter in given text, then iterates over COLOR_DISTANCE_MAP and adds color n times, based on it's appearances in input
 * @param text
 */
export function rearrange(text: string): string {
    const occurrences = new Map<string, number>();
    text.split('').forEach(item => {
        if(occurrences.has(item)) {
            occurrences.set(item, occurrences.get(item)! + 1)
        } else {
            occurrences.set(item, 1);
        }
    })
    let result = '';
    COLOR_DISTANCE_MAP.split('').forEach(color => {
        if (!occurrences.has(color)) {
            return;
        }
        for (let i = 0; i < occurrences.get(color)!; i++) {
            result += color;
        }
    })
    return result;
}