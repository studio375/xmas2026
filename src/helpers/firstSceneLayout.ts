import type { AssetKey } from './assets';
import type { ScenePositions } from './objectsPosition';

// Tutte le misure sono in unità di gioco: x come il canvas, y verso il basso.
export interface Rect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

export interface LayoutCharacter {
    start: 'left' | 'right';
    top: boolean;
    groupIndex: number;
    width: number;
    height: number;
}

// x è il bordo sinistro e y la base del personaggio (origine 0,1).
export interface CharacterPlacement {
    spawnX: number;
    spawnY: number;
    arriveX: number;
    standY: number;
    jumpX?: number;
}

export interface FirstSceneLayoutInput {
    width: number;
    floorStart: number;
    obstacles: Rect[];
    characters: LayoutCharacter[];
    sizes: {
        floorTile: number;
        platformWidth: number;
        platformHeight: number;
        cube: number;
        cubeStep: number;
        treeWidth: number;
        treeHeight: number;
    };
}

export interface FirstSceneLayout {
    positions: ScenePositions;
    placements: CharacterPlacement[];
}

// Coreografia originale, usata così com'è quando gli elementi HTML lasciano spazio.
const STEP = 100;
const PLATFORM: { key: AssetKey; x: number; y: number } = { key: 'ground2', x: -300, y: 300 };
const CUBES_Y = 180;
const CUBES_FROM_RIGHT = 250;
const CUBE_COUNT = 3;
const PROP_CUBE = 1;
const JUMP_FROM_LAST_CUBE = 250;
const FLOOR_X = -500;
const FLOOR_GAP = 2 * STEP;
const TREE_X = STEP;
const TREE_MIN_WIDTH = 1680;

const EDGE_MARGIN = 10;
const OBSTACLE_MARGIN = 24;
const VERTICAL_MARGIN = 4;
const FLOOR_PADDING = 200;

export function computeFirstSceneLayout({ width, floorStart, obstacles, characters, sizes }: FirstSceneLayoutInput): FirstSceneLayout
{
    const placements: CharacterPlacement[] = characters.map(() => ({ spawnX: 0, spawnY: floorStart, arriveX: 0, standY: floorStart }));
    const group = (start: LayoutCharacter['start'], top: boolean) =>
        characters.flatMap((character, index) => character.start === start && character.top === top ? [index] : []);
    const tallest = (indexes: number[]) => Math.max(0, ...indexes.map(index => characters[index].height));
    // Ingombro orizzontale degli elementi HTML che toccano la fascia verticale [top, bottom].
    const column = (top: number, bottom: number) => {
        const hits = obstacles.filter(rect => rect.top < bottom && rect.bottom > top);
        if (!hits.length) return { left: width / 2, right: width / 2 };
        return { left: Math.min(...hits.map(rect => rect.left)), right: Math.max(...hits.map(rect => rect.right)) };
    };
    const arrive = (indexes: number[], preferred: (character: LayoutCharacter) => number, lo: number, hi: number, anchor: 'lo' | 'hi') => {
        const xs = fit(indexes.map(index => preferred(characters[index])), indexes.map(index => characters[index].width), lo, hi, anchor);
        indexes.forEach((index, i) => { placements[index].arriveX = xs[i]; });
    };
    // Distanze di partenza del gruppo: chi deve arrivare più lontano parte davanti, così nessuno sorpassa chi lo precede.
    const queue = (indexes: number[]) => {
        const offsets = indexes.map(index => STEP * characters[index].groupIndex).sort((a, b) => a - b);
        const reach = (index: number) => characters[index].start === 'left' ? placements[index].arriveX : -placements[index].arriveX;
        return [...indexes].sort((a, b) => reach(b) - reach(a)).map((index, i) => ({ index, offset: offsets[i] }));
    };

    // Piattaforma in alto a sinistra: finisce prima degli elementi HTML.
    const onPlatform = group('left', true);
    const platformBottom = floorStart - PLATFORM.y;
    const platformTop = platformBottom - sizes.platformHeight;
    const platformColumn = column(platformTop - tallest(onPlatform) - VERTICAL_MARGIN, platformBottom + VERTICAL_MARGIN);
    const platformRight = Math.min(PLATFORM.x + sizes.platformWidth, platformColumn.left - OBSTACLE_MARGIN);
    arrive(onPlatform, character => STEP * character.groupIndex, EDGE_MARGIN, platformRight, 'lo');
    for (const { index, offset } of queue(onPlatform)) {
        Object.assign(placements[index], { spawnX: -offset, spawnY: platformTop, standY: platformTop });
    }

    // Cubi in alto a destra: si spostano verso destra se gli elementi HTML li coprirebbero.
    const onCubes = group('right', true);
    const cubesBottom = floorStart - CUBES_Y;
    const cubesTop = cubesBottom - sizes.cube;
    const cubesColumn = column(cubesTop - tallest(onCubes) - VERTICAL_MARGIN, cubesBottom + VERTICAL_MARGIN);
    const firstCube = Math.max(width - CUBES_FROM_RIGHT - sizes.cubeStep * (CUBE_COUNT - 1), cubesColumn.right + OBSTACLE_MARGIN);
    const lastCube = firstCube + sizes.cubeStep * (CUBE_COUNT - 1);
    const jumpX = lastCube + JUMP_FROM_LAST_CUBE;
    arrive(onCubes, character => (jumpX - 160) - (STEP * (character.groupIndex - 2)),
        firstCube, Math.min(lastCube + sizes.cube, width - EDGE_MARGIN), 'hi');
    for (const { index, offset } of queue(onCubes)) {
        Object.assign(placements[index], { spawnX: jumpX + offset, standY: cubesTop, jumpX });
    }

    // Pavimento: i due gruppi sono speculari ai lati di sottotitolo e pulsanti.
    // Le distanze vanno dal centro al lato del personaggio rivolto verso il centro.
    const floorLeft = group('left', false);
    const floorRight = group('right', false);
    const onFloor = [...floorLeft, ...floorRight];
    const floorColumn = column(floorStart - tallest(onFloor) - VERTICAL_MARGIN, floorStart);
    const middle = width / 2;
    const room = middle - EDGE_MARGIN;
    const fromFirst = (index: number) => STEP * (characters[index].groupIndex - 1);
    const clearance = Math.max(middle - floorColumn.left, floorColumn.right - middle) + OBSTACLE_MARGIN;
    const extent = Math.max(0, ...onFloor.map(index => fromFirst(index) + characters[index].width));
    const gap = Math.max(clearance, Math.min(FLOOR_GAP, room - extent));
    const distances = fit(onFloor.map(index => gap + fromFirst(index)), onFloor.map(index => characters[index].width), gap, room, 'lo');
    onFloor.forEach((index, i) => {
        const character = characters[index];
        placements[index].arriveX = character.start === 'left' ? middle - distances[i] - character.width : middle + distances[i];
    });
    for (const { index, offset } of queue(floorLeft)) placements[index].spawnX = -offset;
    for (const { index, offset } of queue(floorRight)) placements[index].spawnX = width + offset;

    // Albero di Natale sul pavimento a sinistra: solo su schermi larghi e se non tocca personaggi fermi o elementi HTML.
    const treeBox = {
        left: TREE_X - OBSTACLE_MARGIN,
        top: floorStart - sizes.treeHeight - VERTICAL_MARGIN,
        right: TREE_X + sizes.treeWidth + OBSTACLE_MARGIN,
        bottom: floorStart,
    };
    const bodies = placements.map((placement, index) => ({
        left: placement.arriveX,
        top: placement.standY - characters[index].height,
        right: placement.arriveX + characters[index].width,
        bottom: placement.standY,
    }));
    const showTree = width > TREE_MIN_WIDTH && ![...obstacles, ...bodies].some(rect => overlaps(rect, treeBox));

    // Il pavimento copre lo schermo e tutti i punti di partenza fuori schermo.
    const floorX = Math.min(FLOOR_X, ...placements.map(placement => placement.spawnX - FLOOR_PADDING));
    const floorEnd = Math.max(width, ...placements.map((placement, index) => placement.spawnX + characters[index].width)) + FLOOR_PADDING;

    return {
        positions: {
            floorX,
            floorTiles: Math.ceil((floorEnd - floorX) / sizes.floorTile),
            platforms: [{ key: PLATFORM.key, x: platformRight - sizes.platformWidth, y: PLATFORM.y }],
            cubes: Array.from({ length: CUBE_COUNT }, (_, i) => ({ x: lastCube - sizes.cubeStep * i, y: CUBES_Y, hasProp: i === PROP_CUBE })),
            untouchableElements: showTree ? [{ key: 'christmas_tree', x: TREE_X, y: 0 }] : [],
        },
        placements,
    };
}

export function sameFirstSceneLayout(first: FirstSceneLayout, second: FirstSceneLayout)
{
    const values = ({ positions, placements }: FirstSceneLayout) => [
        positions.floorX ?? 0, positions.floorTiles,
        ...positions.platforms.map(platform => platform.x),
        ...positions.cubes.map(cube => cube.x),
        ...positions.untouchableElements.map(element => element.x),
        ...placements.flatMap(placement => [placement.spawnX, placement.spawnY, placement.arriveX, placement.standY, placement.jumpX ?? 0]),
    ];
    const a = values(first);
    const b = values(second);
    return a.length === b.length && a.every((value, i) => Math.abs(value - b[i]) < 0.5);
}

function overlaps(a: Rect, b: Rect)
{
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

// Sposta il gruppo dentro [lo, hi] mantenendo le distanze; se non entra lo comprime mantenendo l'ordine.
function fit(xs: number[], widths: number[], lo: number, hi: number, anchor: 'lo' | 'hi'): number[]
{
    if (!xs.length) return xs;
    const left = Math.min(...xs);
    const right = Math.max(...xs.map((x, i) => x + widths[i]));
    if (right - left <= hi - lo) {
        const shift = Math.max(lo - left, Math.min(0, hi - right));
        return xs.map(x => x + shift);
    }
    const widest = Math.max(...widths);
    const last = Math.max(...xs);
    if (hi - lo <= widest || last === left) return widths.map(w => anchor === 'lo' ? lo : hi - w);
    return xs.map(x => lo + (x - left) * (hi - lo - widest) / (last - left));
}
