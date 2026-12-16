import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/helpers/objectsPosition.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
});
const exports = {};
runInNewContext(outputText, {exports});
const map = exports.GAME_POSITIONS.mainGame;
const imageWidth = path => readFileSync(new URL(`../public/assets/${path}`, import.meta.url)).readUInt32BE(16);
const imageHeight = path => readFileSync(new URL(`../public/assets/${path}`, import.meta.url)).readUInt32BE(20);
const configSource = readFileSync(new URL('../src/helpers/gameConfig.ts', import.meta.url), 'utf8');
const configModule = ts.transpileModule(configSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
});
const configExports = {};
runInNewContext(configModule.outputText, { exports: configExports });
const config = configExports.GAME_CONFIG;
const scale = config.defaultScale;
const characterSource = readFileSync(new URL('../src/helpers/gameData.tsx', import.meta.url), 'utf8');
const characterModule = ts.transpileModule(characterSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
});
const characterExports = {};
runInNewContext(characterModule.outputText, {
    exports: characterExports,
    require: () => ({ DEFINITIVE_CLUES: [] }),
});
const characterHeight = Math.max(...characterExports.GAME_DATA.characters.map(character => character.frameHeight ?? 190)) * scale;
const shortestCharacterHeight = Math.min(...characterExports.GAME_DATA.characters.map(character => character.frameHeight ?? 190)) * scale;
const characterWidth = Math.max(...characterExports.GAME_DATA.characters.map(character => character.frameWidth ?? 98)) * scale;
const worldWidth = map.floorTiles * imageWidth('platforms/terreno_03.png');
const platformWidths = {
    ground: imageWidth('platforms/platform_01.png'),
    ground2: imageWidth('platforms/platform_02.png'),
};
const cubeWidth = imageWidth('cubes/cube.png');
const mainSource = readFileSync(new URL('../src/game/main.ts', import.meta.url), 'utf8');
const worldGravityMatch = mainSource.match(/gravity:\s*\{\s*y:\s*(\d+)/);
assert.ok(worldGravityMatch, 'Could not read the Arcade world gravity');
const gravity = Number(worldGravityMatch[1]) + config.playerGravityY;
const jumpHeight = config.jumpVelocity ** 2 / (2 * gravity);

test('terrain contains every platform and cube', () => {
    for (const platform of map.platforms) {
        assert.ok(platform.x >= 0 && platform.x + platformWidths[platform.key] * scale <= worldWidth,
            `Platform at ${platform.x} exceeds the world bounds`);
    }
    for (const cube of map.cubes) {
        assert.ok(cube.x >= 0 && cube.x + cubeWidth * scale <= worldWidth,
            `Cube at ${cube.x} exceeds the world bounds`);
    }
});

test('cubes do not overlap platforms', () => {
    const cubeSize = cubeWidth * scale;
    const platformHeight = imageHeight('platforms/platform_01.png') * scale;
    for (const platform of map.platforms) {
        for (const cube of map.cubes) {
            const overlapX = cube.x < platform.x + platformWidths[platform.key] * scale &&
                cube.x + cubeSize > platform.x;
            const overlapY = cube.y < platform.y + platformHeight && cube.y + cubeSize > platform.y;
            assert.ok(!overlapX || !overlapY,
                `Cube at ${cube.x}, ${cube.y} overlaps platform at ${platform.x}, ${platform.y}`);
        }
    }
});

test('platforms allow the widest character to descend to the floor between them', () => {
    const platforms = [...map.platforms].sort((first, second) => first.x - second.x);
    for (let index = 1; index < platforms.length; index++) {
        const previous = platforms[index - 1];
        const current = platforms[index];
        const left = previous.x + platformWidths[previous.key] * scale;
        const right = current.x;
        const obstacles = map.cubes
            .filter(cube => cube.x < right && cube.x + cubeWidth * scale > left)
            .map(cube => [Math.max(left, cube.x), Math.min(right, cube.x + cubeWidth * scale)])
            .sort((a, b) => a[0] - b[0]);
        let freeStart = left;
        let widestGap = 0;
        for (const [start, end] of obstacles) {
            widestGap = Math.max(widestGap, start - freeStart);
            freeStart = Math.max(freeStart, end);
        }
        widestGap = Math.max(widestGap, right - freeStart);
        assert.ok(widestGap >= characterWidth + 30,
            `No floor access between platforms at ${previous.x} and ${current.x}: ${widestGap}px`);
    }
});

test('the tallest character can walk under every platform', () => {
    for (const platform of map.platforms) {
        assert.ok(platform.y > characterHeight,
            `Platform at ${platform.x} leaves only ${platform.y}px above the floor`);
    }
});

test('platforms are reachable with the configured jump', () => {
    const platforms = [...map.platforms].sort((first, second) => first.x - second.x);
    for (let index = 0; index < platforms.length; index++) {
        const platform = platforms[index];
        const top = platform.y + imageHeight(`platforms/${platform.key === 'ground' ? 'platform_01.png' : 'platform_02.png'}`) * scale;
        if (top <= jumpHeight) continue;

        assert.ok(index > 0, `Platform at ${platform.x} is unreachable from the floor`);
        const previous = platforms[index - 1];
        const previousTop = previous.y + imageHeight(`platforms/${previous.key === 'ground' ? 'platform_01.png' : 'platform_02.png'}`) * scale;
        const rise = top - previousTop;
        assert.ok(rise <= jumpHeight, `Platform at ${platform.x} is too high to reach`);
        const flightTime = (-config.jumpVelocity + Math.sqrt(config.jumpVelocity ** 2 - 2 * gravity * rise)) / gravity;
        const gap = platform.x - (previous.x + platformWidths[previous.key] * scale);
        assert.ok(gap <= config.playerSpeed * flightTime,
            `Platform at ${platform.x} is too far to reach from the previous platform`);
    }
});

test('collectible cubes leave room for the tallest scaled character', () => {
    const cubeSize = cubeWidth * scale;
    const platformHeight = imageHeight('platforms/platform_01.png') * scale;
    const overlaps = (left, width, otherLeft, otherWidth) =>
        Math.min(left + width, otherLeft + otherWidth) - Math.max(left, otherLeft) > 1e-9;

    for (const cube of map.cubes.filter(cube => cube.hasProp)) {
        const supports = [0];
        for (const platform of map.platforms) {
            const top = platform.y + platformHeight;
            if (top <= cube.y && overlaps(cube.x, cubeSize, platform.x, platformWidths[platform.key] * scale)) {
                supports.push(top);
            }
        }
        for (const other of map.cubes) {
            const top = other.y + cubeSize;
            if (other !== cube && top <= cube.y && overlaps(cube.x, cubeSize, other.x, cubeSize)) {
                supports.push(top);
            }
        }
        assert.ok(cube.y - Math.max(...supports) > characterHeight,
            `Not enough room under collectible cube at ${cube.x}, ${cube.y}`);
        assert.ok(cube.y - Math.max(...supports) <= shortestCharacterHeight + jumpHeight,
            `Collectible cube at ${cube.x}, ${cube.y} is too high to hit`);
    }
});

test('new map sections contain platforms and collectible cubes without duplicate positions', () => {
    const positions = map.cubes.map(cube => `${cube.x},${cube.y}`);
    assert.equal(new Set(positions).size, positions.length);
    for (const [left, right] of [[0, worldWidth / 3], [worldWidth / 3, worldWidth * 2 / 3], [worldWidth * 2 / 3, worldWidth]]) {
        assert.ok(map.platforms.some(platform => platform.x >= left && platform.x < right));
        assert.ok(map.cubes.some(cube => cube.hasProp && cube.x >= left && cube.x < right));
    }
    assert.ok(map.cubes.filter(cube => cube.hasProp).length >= 24,
        'The map should provide enough props for eight groups of three');
});

test('adjacent cubes and stacks match the scaled cube dimensions', () => {
    const size = cubeWidth * scale;
    const groups = [
        [150, 200, 3], [1200, 430, 2], [1650, 430, 2], [2200, 200, 3],
        [3500, 430, 3], [4050, 200, 3], [5130, 490, 3], [5980, 430, 3],
        [7250, size, 2], [8500, 530, 3], [9250, 650, 2], [9720, size, 2],
        [10050, 490, 3], [10850, 430, 2], [11170, 430, 3],
    ];
    for (const [x, y, count] of groups) {
        for (let index = 0; index < count; index++) {
            assert.ok(map.cubes.some(cube => Math.abs(cube.x - (x + index * size)) < 1e-9 && cube.y === y),
                `Missing adjacent cube in group at ${x}, ${y}`);
        }
    }
    for (const x of [7250, 9720]) {
        assert.ok(map.cubes.some(cube => Math.abs(cube.x - (x + size)) < 1e-9 && cube.y === size * 2),
            `Missing stacked cube at ${x}`);
    }
});
