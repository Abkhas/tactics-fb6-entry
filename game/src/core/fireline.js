// The fire line: patches of fire that run downwind a step each round, feed on the
// terrain's fuel, and burn whatever stands in them. Fire is what makes the board change
// under the plan: a kill that pushes a foe into a burning tile both finishes it and feeds
// the next spread. All spreads are percent rolls on the battle's seeded random, so a
// battle replays exactly.

import { RULES } from '../config.js';
import { getTile, inBounds, key } from './grid.js';
import { randInt } from '../random.js';

/** Start a fire on a tile, or feed one already burning there. */
export function ignite(battle, x, y, fuel = 2) {
  if (!inBounds(battle.board, x, y)) return false;
  const tile = getTile(battle.board, x, y);
  if (!tile || battle.terrain[tile.terrain].wet) return false;
  const k = key(x, y);
  const fire = battle.fires.get(k);
  if (fire) {
    fire.fuel = Math.min(RULES.fuelMax, fire.fuel + fuel);
    return true;
  }
  battle.fires.set(k, { x, y, fuel, age: 0 });
  battle.log.push({ text: `Embers catch at ${x},${y}.`, kind: 'fire' });
  return true;
}

/** Whether a unit is standing in fire. */
export function inFire(battle, unit) {
  return battle.fires.has(key(unit.x, unit.y));
}

/**
 * One round of fire: every burning unit takes fire damage and loses morale; every fire
 * spreads one step downwind when the target terrain lets it, then loses a point of fuel.
 */
export function spreadFire(battle) {
  const step = battle.windStep;
  const next = new Map();
  for (const [k, fire] of battle.fires) {
    next.set(k, { ...fire });
    const tx = fire.x + step[0];
    const ty = fire.y + step[1];
    if (!inBounds(battle.board, tx, ty)) continue;
    const tile = getTile(battle.board, tx, ty);
    const terrain = battle.terrain[tile.terrain];
    if (terrain.wet) continue;
    const chance = terrain.spread;
    if (chance > 0 && randInt(battle.random, 100) < chance && !next.has(key(tx, ty))) {
      next.set(key(tx, ty), { x: tx, y: ty, fuel: terrain.fuel, age: 0 });
      battle.log.push({ text: `The wind carries fire to ${tx},${ty}.`, kind: 'fire' });
    }
  }
  for (const [k, fire] of next) {
    fire.fuel -= 1;
    fire.age += 1;
    if (fire.fuel <= 0) next.delete(k);
  }
  battle.fires = next;

  for (const unit of battle.units) {
    if (!unit.alive) continue;
    if (battle.fires.has(key(unit.x, unit.y))) {
      unit.hp -= RULES.fireDamage;
      unit.morale = Math.max(0, unit.morale - 8);
      battle.log.push({ text: `${unit.name} burns for ${RULES.fireDamage}.`, kind: 'burn' });
      if (unit.hp <= 0) {
        unit.hp = 0;
        unit.alive = false;
        battle.log.push({ text: `${unit.name} falls to the fire.`, kind: 'kill' });
      }
    }
  }
}

/** Whether a tile is on fire, for the renderer and the AI. */
export function isBurning(battle, x, y) {
  return battle.fires.has(key(x, y));
}
