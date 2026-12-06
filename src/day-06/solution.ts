function extractNeighbours(input: string) {
    const neighboursMap = new Map<number, number[]>;
    input.split('\n').forEach(line => {
        const vertex = +line.split('-')[0];
        const neighbours = line.split('-')[1].split(',').map(Number);
        const current = neighboursMap.get(vertex) ?? [];
        neighboursMap.set(vertex, [...current, ...neighbours]);
        neighbours.forEach(neighbour => {
            const current = neighboursMap.get(neighbour) ?? [];
            neighboursMap.set(neighbour, [...current, vertex]);
        })
        // console.log({vertex, neighbours});
        // console.log(neighboursMap);
    });
    console.log({neighboursMap})
    return neighboursMap;
}

/**
 * Solution for task 1 for Day 6 of Advent of Code 2026
 *
 * To find center of the grid we have to identify layer after layer, until we have only 1 vertex left - which will be center of the grid.
 * Outer layer have vertices, which have only 2 (corners) of 3 (other border elements) neighbors.
 * We eliminate them from list (and other neighbor list), so every time we search for center of smaller and smaller grid - until there is only 1x1 grid left - so we have our center
 */
export function solveTask1(input: string): number {
    const neighboursMap = extractNeighbours(input);

    let toCheck = [...neighboursMap.keys()];
    while (toCheck.length > 1) {
        const hasNotEnoughNeighbours = toCheck.filter(vertex => neighboursMap.get(vertex)!.length < 4);
        hasNotEnoughNeighbours.forEach(vertex => {
            const existingNeighbours = neighboursMap.get(vertex) ?? [];
            existingNeighbours.forEach(existingNeighbour => {
                const current = neighboursMap.get(existingNeighbour) ?? [];
                neighboursMap.set(existingNeighbour, current.filter(x => x !== vertex));
            })
            neighboursMap.delete(vertex);
        });
        toCheck = [...neighboursMap.keys()];
    }
    return toCheck[0];
}

function findLocationsOfSearchedFields(input: string, searchedValue: number) {

    const neighboursMap = extractNeighbours(input);

    const sideSize = Math.sqrt([...neighboursMap.keys()].length);
    const grid: number[][] = buildEmptyGrid(sideSize);
    const corners = [...neighboursMap.keys()].filter(vertex => neighboursMap.get(vertex)!.length === 2);
    let searchedFields = new Map<number, number[]>();
    grid[0][0] = corners[0];
    if (hasKnownLocation(grid[0][0])) {
        searchedFields.set(grid[0][0], [0, 0]);
    }
    const cornerNeighbours = neighboursMap.get(corners[0])!.filter(x => x !== corners[0]);
    grid[0][1] = cornerNeighbours[0];
    if (hasKnownLocation(grid[0][1])) {
        searchedFields.set(grid[0][1], [0, 1]);
    }


    const alreadyPlacedInGrid = new Set<number>([grid[0][0], grid[0][1]]);

    for (let x = 0; x < sideSize; x++) {
        for (let y = 0; y < sideSize; y++) {
            // console.log(`parsing x=${x}, y=${y}`)
            if (grid[x][y] !== 0) {
                continue;
            }
            if (x === 0) {
                const value = neighboursMap.get(grid[x][y - 1])!
                    .filter(x => !alreadyPlacedInGrid.has(x))
                    .sort((a, b) => neighboursMap.get(a)!.length - neighboursMap.get(b)!.length)[0];
                grid[x][y] = value;
                alreadyPlacedInGrid.add(value);
                if (hasKnownLocation(value)) {
                    searchedFields.set(value, [x, y]);
                }
                // console.log(`placing ${value} at x=${x}, y=${y}}`, grid);
                continue;
            }
            if (y === 0) {
                const value = neighboursMap.get(grid[x - 1][y])!
                    .filter(x => !alreadyPlacedInGrid.has(x))
                    .sort((a, b) => neighboursMap.get(a)!.length - neighboursMap.get(b)!.length)[0];
                grid[x][y] = value;
                alreadyPlacedInGrid.add(value);
                if (hasKnownLocation(value)) {
                    searchedFields.set(value, [x, y]);
                }
                // console.log(`placing ${value} at x=${x}, y=${y}}`, grid);
                continue;
            }

            const upNeighbours = neighboursMap.get(grid[x][y - 1]) ?? [];
            const leftNeighbours = neighboursMap.get(grid[x - 1][y]) ?? [];
            const value = upNeighbours.filter(x => leftNeighbours.includes(x)).filter(x => !alreadyPlacedInGrid.has(x))[0];
            grid[x][y] = value;
            alreadyPlacedInGrid.add(value);
            if (hasKnownLocation(value)) {
                searchedFields.set(value, [x, y]);
            }
            // console.log({upNeighbours, leftNeighbours, value, alreadyPlacedInGrid});
            // console.log(`placing ${value} at x=${x}, y=${y}`, grid);
        }
    }
    return searchedFields;
    function hasKnownLocation(value: number): boolean {
        return [1, 2, 3, searchedValue].includes(value)
    }
}

/**
 * Solution for task 2 of Day 6 of Advent of Code 2026
 *
 * To find location of our search value we have to build full grid in some way and then calculate how it is rotated / flipped to "real" one.
 * If we do that, we can use basic math to find real location of element, that we have located in our temporary grid.
 *
 * To build temporary grid, we have to:
 * 1. Find 1 of the corners (it will have exactly 2 neighbors). It does not matter which one we find, any we will work, place it at (0,0)
 * 2. Find some neighbor of corner, place it at (0,1)
 * 3. Then we go field after field and locate which value should be on this field based on it's existing neighbors.
 * We can see, that if we build top row, it has only 1 neighbor (A). So we look what neighbors can A have - one of them has to be our current value.
 * One of values had to be already used (as neighbor from the other side) - so we have 2 left - our searched value and one below A.
 * Vertices in middle have 4 neighbors, ones on border 2 or 3 (2 if corner) - so we take 1 with less neighbors
 * The same goes for left column - it does not have neighbors on the left, so we take only from top and find value the same way as for top row.
 * If our field has 2 neighbors - we take common neighbor of both of them (which was not already used).
 * We repeat until we fill entire grid. While doing so - we take a note where located are 1, 2, 3 and our searched value
 * 4. When we have all locations, we can use basic math to find what is proportion between real grid and our one.
 * If we take (xA, yA) as coordinates of real A field and (xAp, yAp) as coordinates of the same field in our grid, we can build set of equations:
 * a(x3-x1)+b = x3p-x1p and a(x2-x1)+b=x2p-x1p
 * We can quickly see, that b=0 and a=(x2p-x3p)/(x2-x3)
 * We have all values already - so we can calculate value of a.
 * Now, we have to find location of our searched field, let's call it N.
 * We know that a(xN - x1)+b=xNp - x1p, so xN = (xNp - x1p + a*x1)/a. We have all values on the right side - so we can find value of xN.
 * In the same way we find value of yN (it is the same a in both cases)
 * When we have both xN and yN - we return it as solution
 *
 * @param input - list of edges
 * @param searchedValue - value that we are searching for in grid
 * @param knownLocations - locations of 1,2,3 in real grid
 *
 */
export function solveTask2(input: string, searchedValue: number, knownLocations: Map<1 | 2 | 3, [number,number]>): string {

    const searchedFields = findLocationsOfSearchedFields(input, searchedValue);

    const x2 = knownLocations.get(2)![0];
    const x3 = knownLocations.get(3)![0];
    const x2p = searchedFields.get(2)![0];
    const x3p = searchedFields.get(3)![0];
    const a = (x2p-x3p)/(x2-x3);

    const y2 = knownLocations.get(2)![1];
    const y2p = searchedFields.get(2)![1];
    const searchedX = (searchedFields.get(searchedValue)![0] - x2p + a*x2) / a;
    const searchedY = (searchedFields.get(searchedValue)![1] - y2p + a*y2) / a;

    return `${searchedX},${searchedY}`;

}


function buildEmptyGrid(size: number): number[][] {
    const grid: number[][] = [];
    for (let i = 0; i < size; i++) {
        grid[i] = []
        for (let j = 0; j < size; j++) {
            grid[i][j] = 0;
        }
    }
    return grid;
}