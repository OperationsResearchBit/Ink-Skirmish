/* Mission 3 regression probe. Run from repository root:
   node quality/drafts/sandbox/war-council-validation.test.js
   Reads live server modules; changes no game files. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SYNERGIES, FIGHT } = require('../../../server/lib/strategy/data');
const { choose, active } = require('../../../server/lib/strategy/synergies');
const { boost } = require('../../../server/lib/strategy/effects');

const known = Object.keys(SYNERGIES).sort();
assert.deepEqual(known, ['anvil','breakthrough','flank','flexible','loose','rally','timing','warning']);
assert.deepEqual([...FIGHT].sort(), ['anvil','breakthrough','rally']);
const personality = known.filter(id => !FIGHT.includes(id));
assert.deepEqual(personality, ['flank','flexible','loose','timing','warning']);

function sample(id, n = 1) {
  const wallet = { dots: { synergies: { [id]: { n } } } };
  assert.equal(choose(wallet, id), true, id + ' should be selectable once discovered');
  assert.equal(active(wallet.dots), id, id + ' should occupy the active slot');
  const player = { token: 'p', orders: { atk: { i: 1, link: 0, hurt: true }, def: { i: 1 } } };
  boost([player], { p: wallet }, () => 0);
  return player.orders;
}

// Each personality path can be selected, but none triggers a direct FIGHT bonus.
for (const id of personality) {
  const orders = sample(id);
  assert.equal(orders.atk.haste, undefined, id + ' must not add direct synergy haste');
  assert.equal(orders.atk.vet, undefined, id + ' must not directly rally the attacker');
  assert.equal(orders.atk.rallied, undefined, id + ' must not directly rally the attacker');
  assert.equal(orders.def.extra, undefined, id + ' must not add an extra guard stop');
}

// Each selected battle synergy reaches its own authoritative server-side effect.
assert.equal(sample('anvil').def.extra, true, 'Anvil can add one guard stop');
assert.equal(sample('breakthrough').atk.haste, 0.01, 'Breakthrough level one adds 1% haste');
assert.equal(sample('rally').atk.rallied, true, 'Rally can mark an eligible wounded linked attacker');

// Explicit personality selection replaces the default most-practised battle synergy.
const mixed = { dots: { synergies: { breakthrough: { n: 6 }, timing: { n: 1 } } } };
assert.equal(active(mixed.dots), 'breakthrough');
assert.equal(choose(mixed, 'timing'), true);
assert.equal(active(mixed.dots), 'timing');

// Unknown and undiscovered choices remain rejected.
assert.equal(choose({ dots: { synergies: {} } }, 'anvil'), false);
assert.equal(choose({ dots: { synergies: { anvil: { n: 0 } } } }, 'anvil'), false);
assert.equal(choose({ dots: { synergies: { anvil: { n: 1 } } } }, 'unknown'), false);

// The disconnected preview exposes all eight choices and clear touch semantics.
const html = fs.readFileSync(path.join(__dirname, 'war-council-preview.html'), 'utf8');
for (const title of ['Anvil &amp; Hammer','Breakthrough','Rallying Bond','Perfect Timing','Flexible Formation','Early Warning','Loose Command','Open Flank']) {
  assert(html.includes(title), 'preview must include ' + title);
}
assert(html.includes('min-height:44px'));
assert(html.includes('aria-pressed'));
assert(html.toLowerCase().includes('personality path replaces the selected battle synergy'));

console.log('War Council validation passed: 8 classifications, one-slot semantics, 3 battle effects, and 44px preview controls.');
