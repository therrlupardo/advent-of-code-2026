/**
 * Solutions for Day 4 of Advent of Code 2026
 */


/**
 * Solution for Task 1 of Day 4 of Advent of Code 2026
 *
 * @param input List of string which represents barcodes, which consists of 6 colors (represented by letters) and/or missing ones (represented by ?)
 *
 * It converts each string to map, where each color is a key and indices where given color is in input string as values.
 * If there is no colors (every character is ?) or there is only one color - task is trivial, there is one color needed to solve example.
 * In other cases we search for possible length of solution. We are looking for smallest possible value, so we check it one by one, starting with number of colors (as we cannot have shorter solutions).
 * We do that by checking modulos of division indices of each color by current length that we check.
 * To avoid duplicates with do that by having set of division rests for each color.
 * Then we combine those rests for all colors to one list - and we check if there are duplicates in there (we create other set and compare number of elements between set and list)
 * If they are the same - we have solution. If not - we increase possible length by one. Finally, there has to be solution (entire string can be one big solution)
 */
export function solveTask1(input: string): number {
    let counter = 0;
    input.split('\n').forEach(line => {
        const colorIds = new Map<Color, number[]>();
        line.split('')
            .map(x => x as Color)
            .forEach((color, index) => {
                if (colorIds.has(color)) {
                    colorIds.set(color, [...colorIds.get(color)!, index]);
                } else {
                    colorIds.set(color, [index]);
                }
            })
        const minLength = [...colorIds.keys()].filter(color => color !== '?').length;
        // if only 1 color of only ? - one color can fill all spots
        if (minLength <= 1) {
            counter++;
            return;
        }
        for (let i = minLength; i <= line.length; i++) {
            const modulos = new Map<Color, Set<number>>();
            [...colorIds.keys()].filter(color => color !== '?')
                .forEach(color => {
                    modulos.set(color, new Set());
                    [...colorIds.get(color)!].forEach(index => {
                        const current = modulos.get(color)!;
                        current.add(index % i);
                        modulos.set(color, current);
                    })
                });
            const asList = [...modulos.values()].reduce((result: number[], entry) => {
                return [...result, ...entry.values()];
            }, [] as number[]);
            if (asList.length === new Set(asList).size) {
                counter += i;
                return;
            }
        }
    })

    return counter;
}

/**
 * Solution for Task 2 of Day 4 of Advent of Code 2026
 *
 * We remove new line signs from input and solve as task 1
 */
export function solveTask2(input: string): number {
    return solveTask1(input.split('\n').join(''));
}

type Color = 'r' | 'g' | 'b' | 'o' | 'v' | 'y' | '?';