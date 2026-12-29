'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../../..');
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');

function loadLiveCopy() {
  const document = {
    createElement(tag) {
      return {
        tagName: tag,
        style: {},
        children: [],
        append(...nodes) { this.children.push(...nodes); }
      };
    }
  };
  const context = { window: {}, document };
  vm.createContext(context);
  vm.runInContext(read('docs/units/cd.js'), context);
  vm.runInContext(read('docs/units/cm.js'), context);
  for (let i = 1; i <= 4; i++) {
    vm.runInContext(read('docs/units', `codex-copy-${i}.js`), context);
  }
  vm.runInContext(read('docs/units/inspect-copy.js'), context);
  return context;
}

test('the boot and copy loaders include the live description scripts', () => {
  assert.match(read('docs/game/boot.js'), /units\/copy-files\.js/);
  const loader = read('docs/units/copy-files.js');
  for (let i = 1; i <= 4; i++) assert.match(loader, new RegExp(`codex-copy-${i}`));
  assert.match(loader, /inspect-copy/);
  assert.match(read('docs/units/army-shelf.js'), /unitBlurb\(u\.n\)/);
});

test('copy keys exactly cover the active 32-dot catalogue', () => {
  const context = loadLiveCopy();
  const activeNames = JSON.parse(vm.runInContext('JSON.stringify(DOTS.map(row => row[0]))', context));
  const copyNames = Object.keys(context.window.UNIT_COPY).sort();
  assert.equal(activeNames.length, 32);
  assert.deepEqual(copyNames, [...activeNames].sort());
  for (const name of activeNames) {
    const pair = context.window.UNIT_COPY[name];
    assert.equal(pair.length, 2, name + ' must have a tagline and description');
    assert.ok(pair.every(value => typeof value === 'string' && value.length > 0), name + ' copy must be non-empty');
  }
});

test('inspection copy uses text nodes and unknown names fail closed', () => {
  const context = loadLiveCopy();
  const known = context.unitBlurb('Ink');
  assert.equal(known.children.length, 2);
  assert.equal(known.children[0].tagName, 'i');
  assert.equal(known.children[0].textContent, context.window.UNIT_COPY.Ink[0]);
  assert.equal(known.children[1].textContent, context.window.UNIT_COPY.Ink[1]);

  const unknown = context.unitBlurb('Future Unit');
  assert.equal(unknown.children.length, 0);
});
