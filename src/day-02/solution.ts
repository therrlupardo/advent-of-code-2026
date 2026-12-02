/**
 * Solution for tasks from day 2 of Advent of Code 2026
 * @link https://adventofcode.com/2026/day/2
 */

const BASE_WAYPOINTS = 'roygbv';
const COLOR_DISTANCE_MAP = 'rvbgyo'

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

export function solveTask2(input: string): number {
    const rearranged = rearrange(input);

    return solveTask1(rearranged);
}

export function rotate(text: string, by: number): string {
    const start = text.substring(0, by);
    const end = text.substring(text.length, by);
    return `${end}${start}`;

}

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