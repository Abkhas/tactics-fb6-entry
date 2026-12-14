// The content counts the competition brief asks for, asserted against the real data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES } from '../game/src/data/classes.js';
import { SKILLS } from '../game/src/data/skills.js';
import { RELICS } from '../game/src/data/relics.js';
import { RUNES } from '../game/src/data/runes.js';
import { FOES } from '../game/src/data/foes.js';
import { BOSSES } from '../game/src/data/bosses.js';
import { BOSS_MAPS, MAPS } from '../game/src/data/maps.js';
import { TERRAINS } from '../game/src/data/terrains.js';
import { EDICTS } from '../game/src/data/edicts.js';
import { MEDALS } from '../game/src/data/medals.js';
import { ACTS, DIFFICULTIES } from '../game/src/data/acts.js';

test('content meets the target minimums', () => {
  assert.ok(CLASSES.length >= 12, `classes ${CLASSES.length}`);
  assert.ok(SKILLS.length >= 48, `skills ${SKILLS.length}`);
  assert.ok(RELICS.length >= 32, `relics ${RELICS.length}`);
  assert.ok(RUNES.length >= 24, `runes ${RUNES.length}`);
  assert.ok(FOES.length >= 24, `foes ${FOES.length}`);
  assert.ok(BOSSES.length >= 8, `bosses ${BOSSES.length}`);
  assert.ok(MAPS.length >= 18, `maps ${MAPS.length}`);
});

test('the shipped counts are the real data', () => {
  assert.equal(CLASSES.length, 14);
  assert.equal(SKILLS.length, 56);
  assert.equal(RELICS.length, 36);
  assert.equal(RUNES.length, 28);
  assert.equal(FOES.length, 28);
  assert.equal(BOSSES.length, 10);
  assert.equal(MAPS.length, 24);
  assert.equal(BOSS_MAPS.length, 3);
  assert.equal(TERRAINS.length, 18);
  assert.equal(EDICTS.length, 24);
  assert.equal(MEDALS.length, 20);
  assert.equal(ACTS.length, 3);
  assert.equal(DIFFICULTIES.length, 6);
});

test('every skill belongs to a class and every map to an act', () => {
  const classIds = new Set(CLASSES.map((c) => c.id));
  for (const skill of SKILLS) {
    if (skill.classId) assert.ok(classIds.has(skill.classId), `${skill.id} -> ${skill.classId}`);
  }
  const actIds = new Set(ACTS.map((a) => a.id));
  for (const map of MAPS) assert.ok(actIds.has(map.act), `${map.id} -> ${map.act}`);
});

test('ids are unique across every collection', () => {
  for (const [name, list] of [
    ['classes', CLASSES],
    ['skills', SKILLS],
    ['relics', RELICS],
    ['runes', RUNES],
    ['foes', FOES],
    ['bosses', BOSSES],
    ['maps', MAPS],
  ]) {
    const ids = new Set(list.map((x) => x.id));
    assert.equal(ids.size, list.length, name);
  }
});
