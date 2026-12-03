/**
 * Solution for tasks from day 3 of Advent of Code 2026
 * @link https://adventofcode.com/2026/day/3
 */


/**
 * Solution for task 1 of day 3 of Advent of Code 2026.
 *
 * Algorithm finds all trees in input (by iterating over entire list) - saves all points as list.
 * Then it takes every pair of points and:
 * - checks if they are in the same row
 * - calculates distance between them and checks if in other dimension it will not be out of bounds
 * - checks if 2 other points of square we look for has trees
 * Returns number of matching squares
 *
 * @param input map of forest, string that represent NxN square, where each (x,y) point is either empty (.) or has tree in it (#)
 */
export function solveTask1(input:string): number {
    const {points, mapOfTrees} = extractTrees(input);
    let counter = 0;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const topLeft = points[i];
            const topRight = points[j];
            if (topLeft.y !== topRight.y || topLeft.x >= topRight.x) {
                break;
            }
            const sideSize = topRight.x - topLeft.x;
            if (topLeft.y + sideSize >= mapOfTrees.length) {
                break;
            }
            if (mapOfTrees[topLeft.y + sideSize][topLeft.x] === TREE && mapOfTrees[topRight.y + sideSize][topRight.x] === TREE) {
                counter++;
            }

        }
    }
    return counter;
}

/**
 * Solution for task 2 of day 3 of Advent of Code 2026
 *
 * Algorithm is based on the same idea as for task 1, but we calculate distance in 2 dimensions instead of only 1.
 * We still assume that we find top left and top right corner, but now they are not only separated by horizontal distance (sideSize), but also by vertical one (rotation).
 * So now to find bottom corners we have to subtract calculated rotation from X value of our points - and again check if all 4 points have trees
 */
export function solveTask2(input: string): number {
    const {points, mapOfTrees} = extractTrees(input);
    let counter = 0;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const topLeft = points[i];
            const topRight = points[j];
            const sideSize = topRight.x - topLeft.x;
            const rotation = topRight.y - topLeft.y;
            if (topLeft.y > topRight.y || topLeft.x >= topRight.x) {
                continue;
            }
            if (topLeft.y + sideSize >= mapOfTrees.length || topRight.y + sideSize >= mapOfTrees.length) {
                continue;
            }
            if (topLeft.x - rotation < 0 || topLeft.x - rotation < 0) {
                continue;
            }
            if (mapOfTrees[topLeft.y + sideSize][topLeft.x - rotation] === TREE && mapOfTrees[topRight.y + sideSize][topRight.x - rotation] === TREE) {
                counter++;
            }

        }
    }
    return counter;
}

type Point = { x: number; y: number };
const TREE = '#';

function extractTrees(input: string) {
    const points: Array<Point> = [];
    const mapOfTrees = input.split("\n").map((line) => line.split(''));
    mapOfTrees.forEach((line, y) => {
        line.forEach((character, x) => {
            if (character === TREE) {
                points.push({x, y});
            }
        })
    })
    return {points, mapOfTrees};
}