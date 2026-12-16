import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/game/entities/CubeManager.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
});
const exports = {};
const positions = [
    { x: 100, y: 100, hasProp: true },
    { x: 200, y: 100, hasProp: false },
];
runInNewContext(outputText, {
    exports,
    require: name => {
        if (name === '@/helpers/assets') return { ASSET_KEYS: { cube: 'full', emptyCube: 'empty', emptyCube2: 'plain' } };
        if (name === '@/helpers/objectsPosition') return { GAME_POSITIONS: { mainGame: { cubes: positions } } };
        if (name === '@/helpers/gameConfig') return { GAME_CONFIG: { defaultScale: 1 } };
        throw new Error(`Unexpected dependency: ${name}`);
    },
});

function setup({ adjacent = false, secondHasProp = false } = {}) {
    positions[1] = { x: adjacent ? 170 : 200, y: 100, hasProp: secondHasProp };
    const groups = [];
    let processOverlap;
    const scene = {
        registry: { get: () => 200 },
        add: { zone: (x, y, width, height) => ({ x, y, width, height }) },
        physics: { add: {
            staticGroup() {
                const group = {
                    children: [],
                    add(child) { this.children.push(child); },
                    getChildren() { return this.children; },
                    create(x, y, texture) {
                        const data = {};
                        const cube = {
                            body: { left: x, right: x + 70, top: y - 70, bottom: y, width: 70, height: 70, halfWidth: 35, center: { x: x + 35 } },
                            texture,
                            setOrigin() { return this; },
                            setScale() { return this; },
                            refreshBody() { return this; },
                            setAlpha() { return this; },
                            setData(key, value) { data[key] = value; return this; },
                            getData(key) { return data[key]; },
                            setTexture(value) { this.texture = value; },
                        };
                        this.children.push(cube);
                        return cube;
                    },
                };
                groups.push(group);
                return group;
            },
            overlap(_player, _zones, _callback, process) { processOverlap = process; },
        } },
    };
    const spawned = [];
    const player = { body: {
        left: 120, right: 140, top: 105, bottom: 155, velocity: { y: -100 },
        get center() { return { x: (this.left + this.right) / 2 }; },
    } };
    const manager = new exports.CubeManager(scene, { spawnCollectibleAt: (...args) => spawned.push(args) });
    manager.create(player);
    const [cube] = groups[0].children;
    const [zone] = groups[1].children;
    function check() {
        const body = player.body;
        for (const zone of groups[1].children) {
            if (body.right > zone.x - zone.width / 2 && body.left < zone.x + zone.width / 2 &&
                body.bottom > zone.y - zone.height / 2 && body.top < zone.y + zone.height / 2) {
                assert.equal(processOverlap(player, zone), false);
            }
        }
    }
    return { player, cube, zone, spawned, check, groups };
}

test('a rising player near a cube edge releases its prop only once', () => {
    const { player, cube, spawned, check, groups } = setup();
    assert.equal(groups[1].children.length, 1);
    player.body.left = 171;
    player.body.right = 190;
    check();
    check();
    assert.deepEqual(spawned, [[135, -90]]);
    assert.equal(cube.texture, 'empty');
});

test('the tolerance does not activate a cube when too far away or approached from the side or above', () => {
    const { player, spawned, check } = setup();
    player.body.left = 178;
    player.body.right = 190;
    check();
    player.body.left = 120;
    player.body.right = 140;
    player.body.top = 80;
    check();
    player.body.top = 105;
    player.body.velocity.y = 100;
    check();
    player.body.velocity.y = 0;
    check();
    assert.equal(spawned.length, 0);
});

test('a central upward hit still releases the prop', () => {
    const { spawned, check } = setup();
    check();
    assert.deepEqual(spawned, [[135, -90]]);
});

test('a wide player centered on either of two adjacent cubes opens only that cube', () => {
    for (const center of [135, 205]) {
        const { player, spawned, check } = setup({ adjacent: true, secondHasProp: true });
        player.body.left = center - 50;
        player.body.right = center + 50;
        check();
        assert.deepEqual(spawned, [[center, -90]]);
    }
});

test('a jump at or near the join can open both adjacent cubes', () => {
    for (const center of [162, 170, 178]) {
        const { player, spawned, check } = setup({ adjacent: true, secondHasProp: true });
        player.body.left = center - 50;
        player.body.right = center + 50;
        check();
        assert.deepEqual(spawned, [[135, -90], [205, -90]]);
    }
});

test('a jump outside the join tolerance opens only the cube under the player', () => {
    for (const [center, cubeCenter] of [[161, 135], [179, 205]]) {
        const { player, spawned, check } = setup({ adjacent: true, secondHasProp: true });
        player.body.left = center - 50;
        player.body.right = center + 50;
        check();
        assert.deepEqual(spawned, [[cubeCenter, -90]]);
    }
});

test('a player centered under an empty cube does not open its neighbor', () => {
    const { player, spawned, check } = setup({ adjacent: true });
    player.body.left = 155;
    player.body.right = 255;
    check();
    assert.equal(spawned.length, 0);
});
