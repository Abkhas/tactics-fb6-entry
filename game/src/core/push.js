// Shoves: a hit from higher ground or into a flank pushes the target one tile away. What
// the target lands on decides what happens: another unit takes a chain hit, fire ignites,
// a terrace edge deals fall damage, a wall deals impact damage. A chained kill is the
// game's best play, so every outcome is reported for the log and the HUD.

import { RULES } from '../config.js';
import { getTile, inBounds, key, unitAt } from './grid.js';
import { ignite } from './fireline.js';

/**
 * Push `target` one tile away from `attacker`. Returns what happened, as a list of
 * {text, damage, killed} steps, so the caller can animate and log each one.
 */
export function resolvePush(battle, attacker, target, strength = 1) {
  const events = [];
  let dx = target.x - attacker.x;
  let dy = target.y - attacker.y;
  dx = Math.sign(dx);
  dy = Math.sign(dy);
  if (Math.abs(dx) + Math.abs(dy) !== 1) {
    // Diagonal attacker: shove along the dominant axis.
    if (Math.abs(target.x - attacker.x) >= Math.abs(target.y - attacker.y)) dy = 0;
    else dx = 0;
  }
  let fromX = target.x;
  let fromY = target.y;
  for (let i = 0; i < strength; i += 1) {
    const nx = fromX + dx;
    const ny = fromY + dy;
    if (!inBounds(battle.board, nx, ny)) {
      events.push({ text: `${target.name} is pinned against the edge.`, damage: RULES.pushImpact, killed: false });
      damageUnit(battle, target, RULES.pushImpact, events);
      break;
    }
    const tile = getTile(battle.board, nx, ny);
    if (battle.terrain[tile.terrain].solid) {
      events.push({ text: `${target.name} slams into ${battle.terrain[tile.terrain].name}.`, damage: RULES.pushImpact, killed: false });
      damageUnit(battle, target, RULES.pushImpact, events);
      break;
    }
    const other = unitAt(battle.units, nx, ny);
    if (other) {
      events.push({ text: `${target.name} crashes into ${other.name}.`, damage: RULES.chainDamage, killed: false });
      damageUnit(battle, target, RULES.chainDamage, events);
      damageUnit(battle, other, RULES.chainDamage, events);
      break;
    }
    const drop = tile.height - getTile(battle.board, fromX, fromY).height;
    target.x = nx;
    target.y = ny;
    if (drop < 0) {
      const fall = RULES.fallPerLevel * -drop;
      events.push({ text: `${target.name} falls ${-drop} terrace${drop === -1 ? '' : 's'} for ${fall}.`, damage: fall, killed: false });
      damageUnit(battle, target, fall, events);
    }
    if (battle.fires.has(key(nx, ny))) {
      events.push({ text: `${target.name} is shoved into the fire line.`, damage: RULES.fireDamage, killed: false });
      damageUnit(battle, target, RULES.fireDamage, events);
      ignite(battle, nx, ny, 1);
    }
    if (!target.alive) break;
    fromX = nx;
    fromY = ny;
  }
  return events;
}

function damageUnit(battle, unit, amount, events) {
  unit.hp -= amount;
  if (unit.hp <= 0) {
    unit.hp = 0;
    unit.alive = false;
    events.push({ text: `${unit.name} is undone.`, damage: 0, killed: true });
    battle.log.push({ text: `${unit.name} is undone.`, kind: 'kill' });
  }
}
