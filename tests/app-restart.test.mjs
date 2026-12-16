import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});

function appHarness() {
    const hooks = [];
    const subscribers = new Set();
    const emitted = [];
    const components = new Map();
    let cursor = 0;
    let dirty = false;
    let layoutEffects = [];
    let effects = [];
    let tree;
    const state = {
        gameStep: 'start', clues: [], clueIndex: 0, showComponents: [], menuOpen: false,
        effectsEnabled: false, setClueIndex() {}, setShowComponents() {}, setGameStep() {},
    };
    const react = {
        useRef(value) {
            const index = cursor++;
            return hooks[index] ??= { current: value };
        },
        useState(value) {
            const index = cursor++;
            if (!hooks[index]) hooks[index] = { value };
            return [hooks[index].value, next => {
                if (!Object.is(hooks[index].value, next)) {
                    hooks[index].value = next;
                    dirty = true;
                }
            }];
        },
        useEffect: (fn, deps) => scheduleEffect(effects, fn, deps),
        useLayoutEffect: (fn, deps) => scheduleEffect(layoutEffects, fn, deps),
    };
    function scheduleEffect(queue, fn, deps) {
        const index = cursor++;
        const previous = hooks[index];
        if (!previous || !deps || deps.some((value, i) => !Object.is(value, previous.deps[i]))) {
            queue.push(() => {
                previous?.cleanup?.();
                hooks[index] = { deps, cleanup: fn() };
            });
        }
    }
    const useStore = selector => selector(state);
    useStore.subscribe = listener => {
        subscribers.add(listener);
        return () => subscribers.delete(listener);
    };
    const jsx = (type, props) => ({ type, props: props ?? {} });
    const component = name => {
        if (!components.has(name)) components.set(name, function Stub() {});
        return components.get(name);
    };
    const exports = {};
    runInNewContext(outputText, {
        exports,
        console: { log() {} },
        require: name => {
            if (name === 'react') return react;
            if (name === 'react/jsx-runtime') return { jsx, jsxs: jsx };
            if (name === './store/useStore') return { useStore };
            if (name === 'zustand/react/shallow') return { useShallow: selector => selector };
            if (name === './game/EventBus') return { EventBus: {
                on() {}, removeListener() {}, emit: event => emitted.push(event),
            } };
            if (name === './helpers/gsap') return { gsap: {} };
            if (name === 'howler') return {};
            if (name === './PhaserGame') return { PhaserGame: component(name) };
            return { default: component(name) };
        },
    });
    function render(orientationBlocked = false) {
        do {
            dirty = false;
            cursor = 0;
            layoutEffects = [];
            effects = [];
            tree = exports.default({ orientationBlocked });
            layoutEffects.forEach(effect => effect());
            effects.forEach(effect => effect());
        } while (dirty);
    }
    function update(values) {
        const previous = { ...state };
        Object.assign(state, values);
        subscribers.forEach(listener => listener(state, previous));
        render();
    }
    function find(name) {
        const type = component(name);
        function visit(node) {
            if (!node || typeof node !== 'object') return undefined;
            if (Array.isArray(node)) return node.map(visit).find(Boolean);
            return node.type === type ? node : visit(node.props?.children);
        }
        return visit(tree);
    }
    render();
    return { update, render, find, emitted };
}

for (const restartFromMenu of [true, false]) {
    test(`a new game unlocks controls after restarting from ${restartFromMenu ? 'the menu' : 'game over'}`, () => {
        const app = appHarness();
        app.find('./PhaserGame').props.onSceneReady(true);
        app.render();
        app.find('./components/keysTutorial').props.onClick();
        app.render();
        assert.equal(app.find('./components/keysTutorial').props.visible, false);

        if (restartFromMenu) app.update({ menuOpen: true });
        app.update({ gameStep: 'welcomePage', menuOpen: false });
        app.update({ gameStep: 'start' });

        assert.equal(app.find('./PhaserGame').props.paused, false);
        assert.equal(app.find('./components/keysTutorial').props.ready, false);
        app.find('./PhaserGame').props.onSceneReady(true);
        app.render();
        assert.equal(app.find('./components/keysTutorial').props.ready, true);
        app.find('./components/keysTutorial').props.onClick();
        app.render();
        assert.equal(app.find('./components/keysTutorial').props.visible, false);
        assert.deepEqual(app.emitted, ['close-keys-tutorial', 'close-keys-tutorial']);
    });
}

test('closing the menu during a game still starts the resume countdown', () => {
    const app = appHarness();
    app.update({ menuOpen: true });
    app.update({ menuOpen: false });
    assert.equal(app.find('./PhaserGame').props.paused, true);
    assert.equal(app.find('./components/countdown').props.count, 3);
});

test('portrait pauses even the reveal scene; rotating back does not dismiss a menu pause', () => {
    const app = appHarness();
    const paused = () => app.find('./PhaserGame').props.paused;
    app.update({ gameStep: 'revealGuilty' });
    app.render(true);
    assert.equal(paused(), true);
    app.render(false);
    assert.equal(paused(), false);
    app.update({ gameStep: 'start', menuOpen: true });
    app.render(true);
    app.render(false);
    assert.equal(paused(), true);
});
