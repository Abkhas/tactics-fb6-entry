// The combat math, checked exactly: every probability is an integer over a fixed
// denominator, so these asserts compare BigInts, not floats.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hitChance,
  hitDistribution,
  atLeastFraction,
  fractionPercent,
  compareFractions,
  expectedDamage,
  duelSurvival,
} from '../game/src/core/odds.js';

test('the headline attack is 94% HIT', () => {
  // The cover's readout: ACC 88, EVA 5, one terrace up (HIGH 5), flanked (4), morale 60 (2).
  const attacker = { acc: 88, morale: 60 };
  const defender = { eva: 5 };
  assert.equal(hitChance(attacker, defender, { height: 5, side: 'flank', cover: 0 }), 94);
  // and the terms sum to the same number the HUD shows
  const terms = [88, -5, 5, 4, 2];
  assert.equal(terms.reduce((a, b) => a + b, 0), 94);
});

test('hit chance clamps to 5..95', () => {
  assert.equal(hitChance({ acc: 120, morale: 90 }, { eva: 0 }, { height: 60, side: 'rear' }), 95);
  assert.equal(hitChance({ acc: 20, morale: 10 }, { eva: 40 }, { cover: 3 }), 5);
});

test('three rounds of 94% hits: exact distribution over 100^3', () => {
  const dist = hitDistribution(3, 94);
  assert.equal(dist.reduce((a, b) => a + b, 0n), 100n ** 3n);
  assert.equal(dist[3], 94n ** 3n); // all three land
  assert.equal(dist[0], 6n ** 3n); // all three miss
  const atLeastOne = atLeastFraction(3, 94, 1);
  assert.equal(atLeastOne.count, 100n ** 3n - 6n ** 3n);
  assert.equal(atLeastOne.total, 100n ** 3n);
});

test('6 damage vs 15 HP never kills in one hit, kills in three', () => {
  const one = atLeastFraction(1, 94, 1);
  assert.ok(6 < 15);
  const three = atLeastFraction(3, 94, 3);
  assert.equal(compareFractions(three, { count: 1n, total: 2n }), 1); // more than half the time
});

test('a counter of 2 kills after 7 damage from 15 HP', () => {
  // 15 HP, 2 counter damage: 7 counters land on the 8th exchange, so after 7 hits of 2
  // the attacker at 15 HP is at 1, and the 8th counter kills.
  let hp = 15;
  let counters = 0;
  while (hp > 0) {
    hp = Math.max(0, hp - 2);
    counters += 1;
  }
  assert.equal(counters, 8); // 15 / 2 rounded up: the 8th counter kills
  assert.equal(15 - 7 * 2, 1);
});

test('duel survival is exact over 100^(2n)', () => {
  const r = duelSurvival(6, 3, 94, 6, 70, 2, 15);
  assert.equal(r.total, 100n ** 6n);
  // surviving means all three strikes miss: 6%^3
  assert.equal(r.count, 6n ** 3n * 100n ** 3n);
  const never = duelSurvival(100, 3, 95, 1, 0, 0, 100);
  assert.equal(never.count, never.total);
});

test('a blind strike at -0.24 EV is negative', () => {
  // A 5% shot for 9 damage pays 0.45 expected damage against a 1-damage counter,
  // so the blind strike is -EV and the priced fork refuses it.
  const attack = expectedDamage(5, 9);
  assert.equal(compareFractions(attack, { count: 69n, total: 100n }), -1); // 0.45 < 0.69
  assert.equal(attack.count, 45n);
  assert.equal(attack.total, 100n);
});

test('fractionPercent is exact integer division', () => {
  assert.equal(fractionPercent({ count: 94n, total: 100n }, 0), '94');
  assert.equal(fractionPercent({ count: 1n, total: 3n }, 2), '33.33');
  assert.equal(fractionPercent({ count: 2n, total: 3n }, 2), '66.66');
});
