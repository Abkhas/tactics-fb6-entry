// A battle built from content: takes a map (terrain rows, levels, wind, foes, boss), a
// chosen party and the campaign's unlocks, and lays the whole thing on a board. This is
// the only place the data tables meet the engine, so the tests can build every map and
// check that each one is well formed.

import { createBoard, getTile, key } from '../core/grid.js';
import { createBattle, makeUnit } from '../core/battle.js';
import { TERRAIN_BY_GLYPH } from '../data/terrains.js';
import { FOE_BY_ID } from '../data/foes.js';
import { BOSS_BY_ID } from '../data/bosses.js';
import { CLASS_BY_ID } from '../data/classes.js';
import { SKILL_BY_ID } from '../data/skills.js';
import { RELIC_BY_ID } from '../data/relics.js';
import { RUNE_BY_ID } from '../data/runes.js';
import { EDICT_BY_ID } from '../data/edicts.js';
import { DIFFICULTY_BY_ID } from '../data/acts.js';
import { createRandom } from '../random.js';

/** A board from a map's glyph rows and its optional level rows. */
export function boardFromMap(map, terrainById) {
  const board = createBoard(map.rows);
  for (let y = 0; y < board.height; y += 1) {
    for (let x = 0; x < board.width; x += 1) {
      const glyph = map.rows[y][x] ?? '.';
      const tile = board.tiles[y][x];
      tile.terrain = TERRAIN_BY_GLYPH[glyph] ?? 'flat';
      const levelRow = map.levels?.[y];
      tile.height = levelRow ? Number(levelRow[x] ?? 0) : 0;
    }
  }
  return board;
}

/** Which terrain a glyph names, for the renderer. */
export function terrainAt(board, x, y) {
  const tile = getTile(board, x, y);
  return tile ? tile.terrain : 'flat';
}

/** Apply a rune to a skill: a copy with the rune's numbers folded in. */
export function carvedSkill(skill, runeId) {
  const rune = runeId ? RUNE_BY_ID[runeId] : null;
  if (!rune) return skill;
  const out = { ...skill };
  for (const [field, value] of Object.entries(rune.mod)) {
    if (field === 'ignite') out.ignite = true;
    else if (typeof out[field] === 'number') out[field] = out[field] + value;
    else out[field] = value;
  }
  return out;
}

/** A party member from a class, a level of unlocks and a set of carried relics and runes. */
export function makeLineUnit(classId, placement, loadout = {}) {
  const cls = CLASS_BY_ID[classId];
  const level = loadout.level ?? 1;
  const hp = cls.hp + Math.floor(level / 2) + (loadout.hpBonus ?? 0);
  return makeUnit({
    side: 'line',
    name: cls.name,
    classId,
    x: placement[0],
    y: placement[1],
    facing: 3,
    hp,
    atk: cls.atk + Math.floor(level / 3),
    acc: cls.acc + (loadout.accBonus ?? 0),
    eva: cls.eva,
    armor: cls.armor + (loadout.armorBonus ?? 0),
    morale: cls.morale,
    speed: cls.speed,
    move: cls.move,
    range: cls.range,
    skills: cls.skills.map((id) => carvedSkill(SKILL_BY_ID[id], loadout.runes?.[id])),
    relics: (loadout.relics ?? []).map((id) => RELIC_BY_ID[id]).filter(Boolean),
  });
}

/** A foe unit from a foe or boss entry, scaled by the difficulty. */
export function makeFoeUnit(entry, placement, difficulty) {
  const diff = DIFFICULTY_BY_ID[difficulty] ?? DIFFICULTY_BY_ID.flare;
  return makeUnit({
    side: 'foe',
    name: entry.name,
    x: placement[0],
    y: placement[1],
    facing: 1,
    hp: Math.max(1, Math.round(entry.hp * diff.foeHp)),
    atk: Math.max(1, Math.round(entry.atk * diff.foeAtk)),
    acc: entry.acc,
    eva: entry.eva,
    armor: entry.armor,
    morale: entry.morale,
    speed: entry.speed,
    move: entry.move,
    range: entry.range,
    telegraph: entry.telegraph ?? null,
    skills: entry.skills.map((id) => SKILL_BY_ID[id]).filter(Boolean),
    boss: Boolean(entry.telegraph),
  });
}

/** Free tiles near a corner of the board, for placing foes without an explicit layout. */
function scatterFoes(board, count, occupied) {
  const spots = [];
  const xs = board.width - 1;
  for (let ring = 0; ring < 6 && spots.length < count; ring += 1) {
    for (let x = xs - ring; x >= 0 && spots.length < count; x -= 1) {
      for (let y = ring; y < board.height - ring && spots.length < count; y += 1) {
        const k = key(x, y);
        if (occupied.has(k)) continue;
        occupied.add(k);
        spots.push([x, y]);
      }
    }
  }
  return spots;
}

/**
 * Build a full battle for a map. `party` is a list of class ids, `loadout` carries the
 * campaign's relics and runes, `edictId` is an optional charter rule.
 */
export function buildBattle(map, options = {}) {
  const { terrainById, party = ['emberwright', 'ashwarden', 'talonwright'], loadout = {}, difficulty = 'flare', edictId = null, seed = 1 } = options;
  const board = boardFromMap(map, terrainById);
  const units = [];
  const occupied = new Set();
  map.deploy.forEach(([x, y], i) => {
    if (i >= party.length) return;
    const [px, py] = freeSpot(board, x, y, occupied);
    occupied.add(key(px, py));
    units.push(makeLineUnit(party[i], [px, py], loadout));
  });
  const foeEntries = map.foes.map((id) => FOE_BY_ID[id]).filter(Boolean);
  const spots = scatterFoes(board, foeEntries.length + (map.boss ? 1 : 0), occupied);
  foeEntries.forEach((entry, i) => {
    if (spots[i]) units.push(makeFoeUnit(entry, spots[i], difficulty));
  });
  if (map.boss) {
    const boss = BOSS_BY_ID[map.boss];
    const spot = spots[foeEntries.length] ?? [board.width - 2, Math.floor(board.height / 2)];
    units.push(makeFoeUnit(boss, spot, difficulty));
  }
  const edict = edictId ? EDICT_BY_ID[edictId] : null;
  const random = createRandom(seed);
  const battle = createBattle({
    board,
    terrainById,
    units,
    content: { map, edict },
    seed,
    random,
    windIndex: map.wind ?? 0,
    windPinned: edict?.effect === 'wind' && edict.value === 0,
    objective: map.objective,
  });
  if (edict) applyEdict(battle, edict);
  return battle;
}

/** The nearest free tile to a spot, so two units never share one. */
function freeSpot(board, x, y, occupied) {
  if (!occupied.has(key(x, y))) return [x, y];
  for (let ring = 1; ring < 6; ring += 1) {
    for (let dx = -ring; dx <= ring; dx += 1) {
      for (let dy = -ring; dy <= ring; dy += 1) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= board.width || ny >= board.height) continue;
        if (!occupied.has(key(nx, ny))) return [nx, ny];
      }
    }
  }
  return [x, y];
}

/** Fold the charter edict into the battle's units. */
export function applyEdict(battle, edict) {
  battle.edict = edict;
  for (const unit of battle.units) {
    switch (edict.effect) {
      case 'ap': unit.maxAp = Math.max(1, unit.maxAp + edict.value); break;
      case 'acc': unit.acc = Math.max(1, unit.acc + edict.value); break;
      case 'eva': unit.eva = Math.max(0, unit.eva + edict.value); break;
      case 'move': unit.move = Math.max(1, unit.move + edict.value); break;
      case 'armor': unit.armor = Math.max(0, unit.armor + edict.value); break;
      case 'speed': unit.speed = Math.max(1, unit.speed + edict.value); break;
      case 'morale': unit.morale = Math.min(80, Math.max(0, unit.morale + edict.value)); break;
      case 'shards': battle.shards += edict.value; break;
      case 'rounds': battle.objective = { ...battle.objective, rounds: (battle.objective.rounds ?? 0) + edict.value }; break;
      default: break;
    }
  }
}
