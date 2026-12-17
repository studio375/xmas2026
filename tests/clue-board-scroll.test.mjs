import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import ts from 'typescript';

const { outputText } = ts.transpileModule(readFileSync(new URL('../src/components/clue board/board.tsx', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});

function reveal({ top = 650, height = 180, newClue = true } = {}) {
    const viewport = {
        scrollTop: 100, scrollHeight: 1400, clientHeight: 300, clientTop: 10,
        getBoundingClientRect: () => ({ top: 20 }),
    };
    const pin = {};
    const note = {
        style: {},
        querySelector: () => pin,
        getBoundingClientRect: () => ({ top, bottom: top + height, height }),
    };
    const rope = { dataset: { length: '250' } };
    const container = { closest: () => viewport, querySelector: () => rope };
    const refs = [container, [null, null, note]];
    const tweens = [];
    let effect, completion, killed = false;
    const timeline = {
        to(target, vars, position) { tweens.push({ target, vars, position }); return this; },
        kill() { killed = true; },
    };
    const exports = {};
    runInNewContext(outputText, {
        exports,
        require(name) {
            if (name === 'react') return {
                useRef: () => ({ current: refs.shift() }),
                useState: () => [[{}, {}], () => {}],
                useLayoutEffect() {},
                useEffect: fn => { effect = fn; },
            };
            if (name === '@/store/useStore') return { useStore: () => ({ clueIndex: 2 }) };
            if (name === '@/helpers/it/gameData') return { GAME_DATA: { ui: { labels: { pin: 'Pin' } } } };
            if (name === '@/helpers/en/gameData_en') return { GAME_DATA: { ui: { labels: { pin: 'Pin' } } } };
            if (name === '@/helpers/gsap') return { gsap: { timeline: options => {
                completion = options.onComplete;
                return timeline;
            } } };
            if (name === 'react/jsx-runtime') return { jsx() {}, jsxs() {} };
            if (name === '../arcadeText' || name === 'next/image') return { default() {} };
            throw Error(`Unexpected dependency: ${name}`);
        },
    });
    exports.default({ clues: [], visibleCount: newClue ? 3 : 2, onSelect() {} });
    const cleanup = effect();
    return { viewport, note, tweens, cleanup, complete: () => completion(), killed: () => killed };
}

test('scrolls the board to the new note before fading it in, and cancels on unmount', () => {
    const h = reveal();
    const scroll = h.tweens.find(t => t.target === h.viewport);
    const fade = h.tweens.find(t => Array.isArray(t.target) && t.target.includes(h.note));
    assert.equal(scroll.vars.scrollTop, 660);
    assert.equal(scroll.position + scroll.vars.duration, fade.position);
    h.complete();
    assert.equal(h.note.style.pointerEvents, 'auto');
    h.cleanup();
    assert.equal(h.killed(), true);
});

test('does not scroll a note already fully visible or animate when reopening the board', () => {
    const visible = reveal({ top: 90 });
    assert.equal(visible.tweens.some(t => t.target === visible.viewport), false);
    assert.equal(reveal({ newClue: false }).tweens.length, 0);
});

test('keeps the pin visible on oversized notes and clamps scrolling at the bottom', () => {
    const tall = reveal({ height: 400 });
    assert.equal(tall.tweens.find(t => t.target === tall.viewport).vars.scrollTop, 708);
    const last = reveal({ top: 1250 });
    assert.equal(last.tweens.find(t => t.target === last.viewport).vars.scrollTop, 1100);
});
