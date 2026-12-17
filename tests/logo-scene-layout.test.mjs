import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

test('logo reserves its unanimated bounds and scales the police with the game canvas', () => {
    const source = readFileSync(new URL('../src/components/intro/logo/logoComponent.tsx', import.meta.url), 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    });
    const rect = (left, top, width, height) => ({ left, top, width, height });
    const wrapper = { getBoundingClientRect: () => rect(100, 100, 800, 400), offsetParent: { getBoundingClientRect: () => rect(0, 0, 1000, 800) } };
    const animated = { getBoundingClientRect: () => rect(300, 200, 400, 200) };
    const svg = { querySelectorAll: () => [] };
    const santaAnchor = { getBoundingClientRect: () => rect(550, 260, 20, 30) };
    const policeAnchor = { getBoundingClientRect: () => rect(320, 235, 150, 40) };
    const santa = {}, police = {}, obstacle = {};
    let canvasHeight = 400;
    const canvas = { height: 800, getBoundingClientRect: () => rect(0, 0, 1000, canvasHeight) };
    const refs = [wrapper, animated, svg, svg, santaAnchor, santa, {}, police, policeAnchor, obstacle];
    const effects = [], events = [], observers = [];
    let index = 0;
    const jsx = (type, props) => ({ type, props });
    const exports = {};
    runInNewContext(outputText, {
        exports,
        document: { querySelector: () => canvas },
        window: { addEventListener() {}, removeEventListener() {} },
        ResizeObserver: class {
            constructor(callback) { observers.push(callback); }
            observe() {}
            disconnect() {}
        },
        require(name) {
            if (name === 'react') return { useRef: value => ({ current: index < refs.length ? refs[index++] : value }), useEffect: fn => effects.push(fn) };
            if (name === 'react/jsx-runtime') return { jsx, jsxs: jsx, Fragment: 'fragment' };
            if (name === '@/helpers/gsap') return { gsap: { set: (element, values) => Object.assign(element, values) } };
            if (name === '@/store/useStore') return { useStore: () => ({ language: 'it', isSceneReady: true }) };
            if (name === '@/game/EventBus') return { EventBus: { emit: event => events.push(event) } };
            if (name === '@/game/sceneObstacles') return { sceneObstacleProps: { 'data-scene-obstacle': '' }, SCENE_OBSTACLES_CHANGED: 'changed' };
            if (name === '@/helpers/gameConfig') return { GAME_CONFIG: { defaultScale: 0.8 } };
            if (name === '@/helpers/it/gameData') return { GAME_DATA: { characters: [{ frameHeight: 199 }] } };
            if (name.startsWith('./logo')) return { default: () => null };
            throw new Error(`Unexpected dependency: ${name}`);
        },
    });
    const tree = exports.default({ active: false });
    effects.forEach(effect => effect());
    const children = tree.props.children;
    assert.ok(Object.hasOwn(children[0].props, 'data-scene-obstacle'));
    assert.ok(Object.hasOwn(children[1].props, 'data-scene-obstacle'));
    assert.equal(police.left, 140);
    assert.ok(Math.abs(police.height - 79.6) < 1e-9);
    assert.ok(Math.abs(obstacle.top - 88.4) < 1e-9);
    assert.equal(obstacle.left, 138);

    canvasHeight = 800;
    observers[0]();
    assert.ok(Math.abs(police.height - 159.2) < 1e-9);
    assert.ok(Math.abs(obstacle.top - 8.8) < 1e-9);
    assert.equal(events.length, 2);
});
