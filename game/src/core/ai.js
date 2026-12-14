// The foe's mind: for one unit on its turn, score every action it can take and play the
// best. Scores are in expected points of damage (integer percent times damage), plus a
// large bonus for a kill, so the AI never cheats: it sees only what the player sees and
// rolls on the same seeded random. Bosses follow their telegraph instead of scoring.

import { gridDistance, key, pathTo, unitAt } from './grid.js';
import { hitChance, hitTerms, hitChanceFrom } from './odds.js';
import { inRange, moveTiles, moveUnit, performSkill, performStrike, preview } from './battle.js';

/** Expected value of one strike, in hundredths of a damage point. */
export function strikeScore(battle, attacker, target, skill) {
  const p = preview(battle, attacker, target, skill);
  let score = p.hit * p.damage;
  if (p.kill) score += 1000;
  if (p.push > 0 && p.height > 0) score += 100;
  return score;
}

/** The best target and skill for a unit from where it stands, or null. */
export function bestAction(battle, unit) {
  let best = null;
  for (const skill of unit.skills) {
    if ((skill.ap ?? 1) > unit.ap) continue;
    if (skill.kind === 'strike') {
      for (const target of battle.units) {
        if (!target.alive || target.side === unit.side) continue;
        if (!inRange(unit, target, skill)) continue;
        const score = strikeScore(battle, unit, target, skill);
        if (!best || score > best.score) best = { kind: 'strike', skill, target, score };
      }
    } else if (skill.kind === 'mend' || skill.kind === 'ward' || skill.kind === 'rally') {
      for (const target of battle.units) {
        if (!target.alive || target.side !== unit.side) continue;
        if (gridDistance(unit, target) > (skill.range ?? 2)) continue;
        const hurt = target.maxHp - target.hp;
        const score = hurt * 40 + (skill.kind === 'rally' ? 20 : 0);
        if (score > 0 && (!best || score > best.score)) best = { kind: 'skill', skill, target, score };
      }
    } else if (skill.kind === 'ignite' || skill.kind === 'shove') {
      for (const target of battle.units) {
        if (!target.alive || target.side === unit.side) continue;
        if (gridDistance(unit, target) > (skill.range ?? 2)) continue;
        const near = battle.fires.has(key(target.x, target.y)) ? 400 : 120;
        const score = near + (skill.kind === 'shove' ? 80 : 0);
        if (!best || score > best.score) best = { kind: 'skill', skill, target, score };
      }
    }
  }
  return best;
}

/** The best tile to walk to for a shot next turn: closest to the nearest line unit. */
export function bestStep(battle, unit) {
  const reach = moveTiles(battle, unit);
  let bestKey = null;
  let bestScore = -Infinity;
  for (const [k, step] of reach) {
    const [x, y] = k.split(',').map(Number);
    let nearest = Infinity;
    for (const target of battle.units) {
      if (!target.alive || target.side === unit.side) continue;
      nearest = Math.min(nearest, gridDistance({ x, y }, target));
    }
    const score = -nearest * 10 - step.cost;
    if (score > bestScore) {
      bestScore = score;
      bestKey = k;
    }
  }
  return bestKey;
}

/** Play one foe's turn. Returns a summary for the log. */
export function takeFoeTurn(battle, unit) {
  if (!unit.alive) return null;
  if (unit.boss && unit.telegraph) {
    const plan = unit.telegraph;
    const action = bestAction(battle, unit);
    if (action && action.kind === 'strike') {
      performStrike(battle, unit, action.target, action.skill);
      unit.telegraph = null;
      return { boss: plan.name };
    }
    const step = bestStep(battle, unit);
    if (step) moveUnit(battle, unit, step);
    return { boss: plan.name, moved: true };
  }
  let guard = 0;
  while (unit.ap > 0 && unit.alive && guard < 4) {
    guard += 1;
    const action = bestAction(battle, unit);
    if (!action) {
      if (unit.ap >= 1 && !unit.movedThisTurn) {
        const step = bestStep(battle, unit);
        if (step && moveUnit(battle, unit, step)) continue;
      }
      break;
    }
    if (action.kind === 'strike') performStrike(battle, unit, action.target, action.skill);
    else performSkill(battle, unit, action.skill, action.target);
  }
  return null;
}
