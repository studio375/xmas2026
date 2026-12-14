import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const { outputText } = ts.transpileModule(readFileSync(new URL('../src/game/main.ts', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
});

function harness() {
    const parent = { clientWidth: 667, clientHeight: 375 };
    const calls = [];
    let resize, disconnected = false;
    class Game {
        isBooted = false;
        isPaused = true;
        events = new EventEmitter();
        scene = { add() {} };
        scale = {
            getParentBounds: () => calls.push(['bounds', parent.clientWidth, parent.clientHeight]),
            refresh: () => calls.push(['refresh']),
        };
    }
    const exports = {};
    runInNewContext(outputText, {
        exports,
        ResizeObserver: class {
            constructor(callback) { resize = callback; }
            observe(target) { assert.equal(target, parent); }
            disconnect() { disconnected = true; }
        },
        require(name) {
            if (name === 'phaser') return { Game, Scale: { EXPAND: 6 }, AUTO: 0 };
            if (name === './scenes/Game') return { Game: class {} };
            throw Error(`Unexpected dependency: ${name}`);
        },
    });
    const game = exports.default(parent, {});
    return { game, parent, calls, resize, disconnected: () => disconnected };
}

test('rotation refreshes current parent bounds even while the game is paused', () => {
    const h = harness();
    h.game.isBooted = true;
    h.parent.clientWidth = 375;
    h.parent.clientHeight = 667;
    h.resize();
    h.parent.clientWidth = 667;
    h.parent.clientHeight = 375;
    h.resize();
    assert.deepEqual(h.calls, [
        ['bounds', 375, 667], ['refresh'],
        ['bounds', 667, 375], ['refresh'],
    ]);
    assert.equal(h.game.isPaused, true);
});

test('resize waits for boot and a nonempty viewport, and disconnects on destruction', () => {
    const h = harness();
    h.resize();
    h.game.isBooted = true;
    h.parent.clientHeight = 0;
    h.resize();
    assert.deepEqual(h.calls, []);
    h.parent.clientHeight = 375;
    h.resize();
    assert.deepEqual(h.calls, [['bounds', 667, 375], ['refresh']]);
    h.game.events.emit('destroy');
    assert.equal(h.disconnected(), true);
});
