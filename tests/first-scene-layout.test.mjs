import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

function load(path, require) {
    const source = readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
    });
    const exports = {};
    runInNewContext(outputText, { exports, require });
    return exports;
}
const plain = value => JSON.parse(JSON.stringify(value));
const image = path => {
    const png = readFileSync(new URL(`../public/assets/${path}`, import.meta.url));
    return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
};

const { computeFirstSceneLayout } = load('helpers/firstSceneLayout.ts');
const { GAME_CONFIG } = load('helpers/gameConfig.ts');
const { GAME_DATA } = load('helpers/it/gameData.tsx', () => ({ DEFINITIVE_CLUES: [] }));
const { CharactersPresentation } = load('game/entities/charactersPresentation.ts', name => {
    if (name === '@/helpers/gameConfig') return { GAME_CONFIG };
    if (name === '../EventBus') return { EventBus: {} };
    throw new Error(`Unexpected dependency: ${name}`);
});

// Stesse dimensioni dei frame passate a load.spritesheet in FirstScene.preload.
const frames = GAME_DATA.characters.map(character => ({ width: character.frameWidth || 98, height: character.frameHeight || 190 }));
const characters = new CharactersPresentation({
    textures: { getFrame: key => frames[Number(key.replace('intro-', '')) - 1] },
}).getLayoutCharacters();
const scale = GAME_CONFIG.defaultScale;
const floor = image('platforms/terreno_03.png');
const platform = image('platforms/platform_02.png');
const tree = image('bg-elements/christmas-tree.png');
const sizes = {
    floorTile: floor.width,
    platformWidth: platform.width * scale,
    platformHeight: platform.height * scale,
    cube: image('cubes/cube.png').width * scale,
    cubeStep: 70,
    treeWidth: tree.width * scale,
    treeHeight: tree.height * scale,
};
const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

// Logo, sottotitolo e pulsanti misurati nel browser, in unità di gioco: [left, top, right, bottom].
const VIEWPORTS = {
    '667x375': { width: 1422, height: 800, overlay: [[402, 112, 1020, 472], [507, 504, 916, 555], [558, 611, 864, 696]] },
    '844x390': { width: 1731, height: 800, overlay: [[555, 112, 1175, 472], [668, 503, 1062, 552], [718, 608, 1013, 690]] },
    '844x390 touch': { width: 1731, height: 800, overlay: [[555, 112, 1175, 472], [668, 503, 1062, 552], [457, 608, 1274, 690]] },
    '1024x768': { width: 1066, height: 800, overlay: [[223, 112, 842, 472], [433, 487, 633, 512], [458, 568, 608, 610]] },
    '1280x720': { width: 1422, height: 800, overlay: [[402, 112, 1020, 472], [604, 489, 818, 515], [631, 571, 791, 616]] },
    '1440x900': { width: 1440, height: 900, overlay: [[372, 126, 1068, 531], [624, 546, 816, 570], [648, 633, 792, 673]] },
    '1680x1050': { width: 1680, height: 1050, overlay: [[434, 150, 1246, 623], [684, 638, 996, 662], [768, 772, 912, 822]] },
    '1728x1117': { width: 1728, height: 1117, overlay: [[432, 150, 1296, 653], [708, 668, 1020, 692], [792, 802, 936, 852]] },
    '1920x1080': { width: 1920, height: 1080, overlay: [[543, 150, 1377, 636], [864, 651, 1056, 675], [888, 785, 1032, 835]] },
    '810x444 component': { width: 810 * 800 / 444, height: 800, overlay: [
        [167, 62.15625, 643, 284.8671875], [179, 26, 224, 118],
        [303, 299.8671875, 507, 317.8671875], [333, 348.9453125, 477, 388.9453125],
    ].map(rect => rect.map(value => value * 800 / 444)) },
    '1920x1080 English component': { width: 1920, height: 1080, overlay: [
        [487, 150, 1433, 586.3671875], [509, 91, 587, 254],
        [804, 601.3671875, 1116, 625.3671875], [888, 735.3671875, 1032, 785.3671875],
    ] },
    '2560x1440': { width: 2560, height: 1440, overlay: [[885, 150, 1675, 610], [1184, 625, 1376, 649], [1208, 759, 1352, 809]] },
};

function layoutFor({ width, height, overlay }) {
    const obstacles = overlay.map(([left, top, right, bottom]) => ({ left, top, right, bottom }));
    const floorStart = height - floor.height;
    return { floorStart, obstacles, ...computeFirstSceneLayout({ width, floorStart, obstacles, characters, sizes }) };
}

test('keeps the original choreography when the overlay leaves room', () => {
    const { positions, placements } = layoutFor(VIEWPORTS['1920x1080']);
    // Per chi sta a sinistra sul pavimento conta il lato rivolto verso il centro.
    const innerX = (placement, index) => placement.arriveX + (characters[index].start === 'left' && !characters[index].top ? characters[index].width : 0);
    assert.deepEqual(plain(placements.map((placement, index) => Math.round(innerX(placement, index) * 1000) / 1000)), [100, 760, 1660, 1160, 1560, 200, 660, 1260, 560]);
    assert.deepEqual(plain(positions.platforms), [{ key: 'ground2', x: -300, y: 300 }]);
    assert.deepEqual(plain(positions.cubes), [
        { x: 1670, y: 180, hasProp: false },
        { x: 1600, y: 180, hasProp: true },
        { x: 1530, y: 180, hasProp: false },
    ]);
    assert.ok(placements.filter((_, index) => characters[index].start === 'right' && characters[index].top)
        .every(placement => placement.jumpX === 1920));
});

test('characters end on their support, inside the screen and outside logo, subtitle and buttons', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
        const { floorStart, obstacles, positions, placements } = layoutFor(viewport);
        const [platformPosition] = positions.platforms;
        const cubeXs = positions.cubes.map(cube => cube.x);
        const supports = {
            platform: { left: platformPosition.x, right: platformPosition.x + sizes.platformWidth, top: floorStart - platformPosition.y - sizes.platformHeight },
            cubes: { left: Math.min(...cubeXs), right: Math.max(...cubeXs) + sizes.cube, top: floorStart - positions.cubes[0].y - sizes.cube },
            floor: { left: 0, right: viewport.width, top: floorStart },
        };
        placements.forEach((placement, index) => {
            const character = characters[index];
            const label = `${name}: ${GAME_DATA.characters[index].name}`;
            const support = !character.top ? supports.floor : character.start === 'left' ? supports.platform : supports.cubes;
            const body = { left: placement.arriveX, right: placement.arriveX + character.width, top: placement.standY - character.height, bottom: placement.standY };
            assert.equal(placement.standY, support.top, `${label} does not stand on its support`);
            assert.ok(body.left >= Math.max(0, support.left) && body.right <= Math.min(viewport.width, support.right),
                `${label} at ${body.left}-${body.right} is outside its support ${support.left}-${support.right} or the screen`);
            for (const rect of obstacles) {
                assert.ok(!(body.left < rect.right && body.right > rect.left && body.top < rect.bottom && body.bottom > rect.top),
                    `${label} overlaps the overlay element at ${rect.left},${rect.top}`);
            }
            assert.ok(placement.spawnX + character.width <= 0 || placement.spawnX >= viewport.width, `${label} enters on screen`);
        });
    }
});

test('the floor groups are at the same distance from the centre on both sides', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
        const { placements } = layoutFor(viewport);
        const middle = viewport.width / 2;
        const distances = start => characters
            .flatMap((character, index) => character.start !== start || character.top ? []
                : [start === 'left' ? middle - placements[index].arriveX - character.width : placements[index].arriveX - middle])
            .sort((a, b) => a - b);
        const left = distances('left');
        distances('right').forEach((distance, i) => assert.ok(Math.abs(distance - left[i]) < 1e-6,
            `${name}: floor character ${i + 1} is ${left[i]} from the centre on the left and ${distance} on the right`));
    }
});

test('characters of the same group never overtake each other while walking in', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
        const { placements } = layoutFor(viewport);
        characters.forEach((a, i) => characters.forEach((b, j) => {
            if (j <= i || a.start !== b.start || a.top !== b.top) return;
            const arriveOrder = Math.sign(placements[i].arriveX - placements[j].arriveX);
            assert.ok(arriveOrder === 0 || Math.sign(placements[i].spawnX - placements[j].spawnX) === arriveOrder,
                `${name}: ${GAME_DATA.characters[i].name} and ${GAME_DATA.characters[j].name} swap places while walking in`);
        }));
    }
});

test('the Christmas tree stands on the left of wide screens without touching characters or overlay', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
        const { floorStart, obstacles, positions, placements } = layoutFor(viewport);
        if (viewport.width <= 1680) assert.deepEqual(plain(positions.untouchableElements), [], `${name}: tree on a narrow screen`);
        for (const element of positions.untouchableElements) {
            const box = { left: element.x, right: element.x + sizes.treeWidth, top: floorStart - element.y - sizes.treeHeight, bottom: floorStart - element.y };
            placements.forEach((placement, index) => assert.ok(!overlaps(box, {
                left: placement.arriveX, right: placement.arriveX + characters[index].width,
                top: placement.standY - characters[index].height, bottom: placement.standY,
            }), `${name}: the tree overlaps ${GAME_DATA.characters[index].name}`));
            obstacles.forEach(rect => assert.ok(!overlaps(box, rect), `${name}: the tree overlaps the overlay element at ${rect.left},${rect.top}`));
        }
    }
    for (const name of ['1728x1117', '1920x1080', '2560x1440']) {
        assert.deepEqual(plain(layoutFor(VIEWPORTS[name]).positions.untouchableElements), [{ key: 'christmas_tree', x: 100, y: 0 }], name);
    }
});

test('the floor covers the screen and every spawn point', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
        const { positions, placements } = layoutFor(viewport);
        const floorEnd = positions.floorX + positions.floorTiles * floor.width;
        const spawns = placements.map((placement, index) => [placement.spawnX, placement.spawnX + characters[index].width]);
        assert.ok(positions.floorX <= Math.min(0, ...spawns.map(([left]) => left)), `${name}: floor starts at ${positions.floorX}`);
        assert.ok(floorEnd >= Math.max(viewport.width, ...spawns.map(([, right]) => right)), `${name}: floor ends at ${floorEnd}`);
    }
});
