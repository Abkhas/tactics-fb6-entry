// Turn order and round flow. Every living unit acts once a round, fastest first; ties go
// to the line over the foe, then to the lower unit id, so the same battle always plays the
// same way. A round ends when every unit has acted, which is when the wind turns and the
// fire line runs.

import { WIND_STEPS } from '../config.js';

/** The acting order for this round: living units, fastest first. */
export function initiativeOrder(units) {
  return units
    .filter((u) => u.alive)
    .sort((a, b) => b.speed - a.speed || (a.side === b.side ? a.id - b.id : a.side === 'line' ? -1 : 1))
    .map((u) => u.id);
}

/** Reset one unit's action points for its turn. */
export function beginTurn(unit) {
  unit.ap = unit.maxAp;
  unit.movedThisTurn = false;
  unit.actedThisTurn = false;
}

/** The next living unit in the order, or null when the round is done. */
export function nextUnit(battle) {
  while (battle.activeIndex < battle.order.length) {
    const id = battle.order[battle.activeIndex];
    battle.activeIndex += 1;
    const unit = battle.units.find((u) => u.id === id);
    if (unit && unit.alive) return unit;
  }
  return null;
}

/** End of round: burn ticks, wind turn, fire spread. */
export function endRound(battle, hooks) {
  hooks.burnTicks?.(battle);
  hooks.turnWind?.(battle);
  hooks.spreadFire?.(battle);
  battle.round += 1;
  battle.windIndex = battle.nextWindIndex;
  battle.nextWindIndex = pickNextWind(battle);
  battle.order = initiativeOrder(battle.units);
  battle.activeIndex = 0;
}

/** The wind turns one step clockwise each round, or stays if the map's wind is pinned. */
export function pickNextWind(battle) {
  if (battle.windPinned) return battle.windIndex;
  return (battle.windIndex + 1) % 8;
}

/** The wind step for an index, in grid steps. */
export function windStep(index) {
  return WIND_STEPS[index % 8];
}

/** A wind arrow, drawn with box characters so it reads in text too. */
export const WIND_ARROWS = ['↓', '↙', '←', '↖', '↑', '↗', '→', '↘'];
