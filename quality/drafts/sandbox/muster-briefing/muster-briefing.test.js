'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../../..');
const helperPath = path.join(__dirname, 'muster-briefing.js');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(helperPath, 'utf8'), context);
const briefing = context.window.InkMusterBriefing.briefing;

const roster = [
  { players: [{ name: 'You' }, { bot: true }, { bot: true }] },
  { players: [{ name: 'Rival' }, { bot: true }, { bot: true }, { bot: true }] }
];

test('counts both teams without exposing additional roster fields', () => {
  const result = briefing(roster, 0, 'Ranked match. Scout: “Looks thin at the Bridge. Not certain.”');
  assert.equal(result.you.humans, 1);
  assert.equal(result.you.bots, 2);
  assert.equal(result.you.total, 3);
  assert.equal(result.rival.humans, 1);
  assert.equal(result.rival.bots, 3);
  assert.equal(result.rival.total, 4);
});

test('recognizes the exact Generalist hint from server/bots.js', () => {
  const result = briefing(roster, 0, 'Ranked match. Scout: “Looks thin at the Ridge. Not certain. They spread their squads about.”');
  assert.match(result.counter, /Distributed AI tendency/);
});

test('recognizes the exact Aggressor hint from server/bots.js', () => {
  const result = briefing(roster, 0, 'Unranked. Scout: “Looks thin at the Bridge. Not certain. They like to go all out on attack.”');
  assert.match(result.counter, /Aggressive AI tendency/);
});

test('recognizes the exact Sentinel hint from server/bots.js', () => {
  const result = briefing(roster, 0, 'Ranked match. Scout: “Looks thin at the Village. Not certain. They dig in and guard.”');
  assert.match(result.counter, /Defensive AI tendency/);
});

test('preserves the scout uncertainty and strips only the match-status prefix', () => {
  const result = briefing(roster, 0, 'Ranked match. Scout: “Looks thin at the Bridge. Not certain.”');
  assert.equal(result.scout, 'Scout: “Looks thin at the Bridge. Not certain.”');
  assert.match(result.scout, /Not certain/);
});

test('does not invent an opponent tendency when the hint has none', () => {
  const result = briefing(roster, 0, 'Unranked. Scout: “Looks thin at the Ridge. Not certain.”');
  assert.match(result.counter, /No reliable opponent tendency/);
});

test('handles absent roster and hint with neutral fallbacks', () => {
  const result = briefing(null, 1, null);
  assert.equal(result.you.total, 0);
  assert.equal(result.rival.total, 0);
  assert.match(result.scout, /No scout report/);
});

test('keeps markup-looking scout content as literal data', () => {
  const hostile = '<img src=x onerror=alert(1)> Not certain.';
  const result = briefing(roster, 0, hostile);
  assert.equal(result.scout, hostile);
  // The live integration must place this in a textContent node, never innerHTML.
});
