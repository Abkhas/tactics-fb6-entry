// One battle: the units, whose turn it is, and every action a turn can take. The rules
// here are pure state changes with a log; the renderer draws the state and the HUD reads
// the same preview functions, so what is shown is exactly what will happen.

import { RULES } from '../config.js';
import { attackSide, facingToward, getTile, gridDistance, key, pathTo, reachable, unitAt } from './grid.js';
import { hitChance, hitTerms, hitChanceFrom } from './odds.js';
import { beginTurn, endRound, initiativeOrder, nextUnit, windStep } from './turn.js';
import { ignite, spreadFire } from './fireline.js';
import { resolvePush } from './push.js';

let nextUnitId = 1;

export function makeUnit(spec) {
  const unit = {
    id: spec.id ?? nextUnitId++,
    side: spec.side,
    name: spec.name,
    classId: spec.classId ?? null,
    x: spec.x,
    y: spec.y,
    facing: spec.facing ?? 0,
    maxHp: spec.hp,
    hp: spec.hp,
    atk: spec.atk ?? 4,
    acc: spec.acc ?? 80,
    eva: spec.eva ?? 5,
    armor: spec.armor ?? 0,
    morale: spec.morale ?? 55,
    speed: spec.speed ?? 5,
    move: spec.move ?? 4,
    range: spec.range ?? 1,
    maxAp: spec.maxAp ?? RULES.apPerTurn,
    ap: RULES.apPerTurn,
    skills: spec.skills ?? [],
    alive: true,
    boss: spec.boss ?? false,
    telegraph: null,
    telegraphList: spec.telegraph ?? null,
    movedThisTurn: false,
    actedThisTurn: false,
    relics: spec.relics ?? [],
  };
  return unit;
}

export function createBattle(options) {
  const { board, terrainById, units, content, seed, windIndex = 0, windPinned = false, objective } = options;
  const battle = {
    board,
    terrain: terrainById,
    units,
    content,
    random: options.random,
    seed,
    round: 1,
    windIndex,
    nextWindIndex: windPinned ? windIndex : (windIndex + 1) % 8,
    windStep: windStep(windIndex),
    windPinned,
    fires: new Map(),
    log: [],
    order: [],
    activeIndex: 0,
    result: null,
    objective: objective ?? { kind: 'rout' },
    shards: 0,
    kills: 0,
    fallen: 0,
  };
  battle.order = initiativeOrder(battle.units);
  return battle;
}

export function activeUnit(battle) {
  const id = battle.order[battle.activeIndex - 1];
  return battle.units.find((u) => u.id === id) ?? null;
}

/** Begin the next unit's turn, or run the round's end and start the next round. */
export function advance(battle) {
  let unit = nextUnit(battle);
  while (!unit) {
    endRound(battle, {
      burnTicks: () => {},
      turnWind: (b) => {
        b.windStep = windStep(b.windIndex);
        b.log.push({ text: `Wind turns to ${b.windIndex}.`, kind: 'wind' });
      },
      spreadFire,
    });
    if (checkResult(battle)) return null;
    unit = nextUnit(battle);
  }
  beginTurn(unit);
  if (unit.boss) setTelegraph(battle, unit);
  return unit;
}

export function endTurn(battle) {
  if (checkResult(battle)) return;
  advance(battle);
}

/** The tiles a unit can walk to this turn. */
export function moveTiles(battle, unit) {
  const occupied = new Set();
  for (const u of battle.units) if (u.alive && u.id !== unit.id) occupied.add(key(u.x, u.y));
  const blocked = new Set();
  for (const [k] of battle.fires) blocked.add(k);
  return reachable(battle.board, unit, unit.move, occupied, blocked);
}

export function moveUnit(battle, unit, targetKey) {
  const reach = moveTiles(battle, unit);
  const path = pathTo(reach, unit, targetKey);
  if (path.length === 0) return false;
  const last = path[path.length - 1];
  unit.facing = facingToward(unit, last);
  unit.x = last.x;
  unit.y = last.y;
  unit.movedThisTurn = true;
  unit.ap = Math.max(0, unit.ap - RULES.moveAp);
  battle.log.push({ text: `${unit.name} moves to ${last.x},${last.y}.`, kind: 'move' });
  return true;
}

/** Everything the HUD shows before a strike is confirmed. */
export function preview(battle, attacker, target, skill) {
  const aTile = getTile(battle.board, attacker.x, attacker.y);
  const dTile = getTile(battle.board, target.x, target.y);
  const terrain = battle.terrain[dTile.terrain];
  const side = attackSide(attacker, target);
  const levelDiff = aTile.height - dTile.height;
  const ctx = {
    side,
    height: levelDiff > 0 ? levelDiff * RULES.heightBonusPerLevel : levelDiff < 0 ? levelDiff * RULES.heightPenaltyPerLevel : 0,
    cover: terrain.cover,
    burn: battle.fires.has(key(attacker.x, attacker.y)),
    aura: relicAcc(attacker),
  };
  const terms = hitTerms(attacker, target, ctx);
  const hit = hitChanceFrom(terms);
  const damage = strikeDamage(attacker, target, skill);
  return {
    hit,
    terms,
    damage,
    kill: damage >= target.hp,
    side,
    height: levelDiff,
    moraleDrain: skill.morale ?? 0,
    push: skill.push ?? 0,
  };
}

function relicAcc(unit) {
  let bonus = 0;
  for (const relic of unit.relics) bonus += relic.acc ?? 0;
  return bonus;
}

export function strikeDamage(attacker, target, skill) {
  const power = skill.power ?? Math.floor(attacker.atk / 2) + 3;
  return Math.max(1, power + Math.floor(attacker.atk / 2) - target.armor);
}

export function inRange(attacker, target, skill) {
  const range = skill.range ?? attacker.range;
  return gridDistance(attacker, target) <= range && attacker !== target;
}

/**
 * Resolve one strike. Returns {hit, roll, damage, killed, events} for the log and the
 * floating numbers; a miss still costs AP, which is the risk that makes the plan matter.
 */
export function performStrike(battle, attacker, target, skill) {
  const chance = preview(battle, attacker, target, skill);
  const roll = 1 + Math.floor(battle.random() * 100);
  const hit = roll <= chance.hit;
  const events = [];
  let damage = 0;
  let killed = false;
  if (hit) {
    damage = chance.damage;
    target.hp = Math.max(0, target.hp - damage);
    target.morale = Math.max(0, target.morale - (skill.morale ?? 2));
    attacker.facing = facingToward(attacker, target);
    if (target.hp === 0) {
      target.alive = false;
      killed = true;
      battle.kills += 1;
      battle.shards += target.boss ? 30 : 6;
      battle.log.push({ text: `${target.name} falls.`, kind: 'kill' });
    }
    if (skill.ignite) ignite(battle, target.x, target.y, 2);
    if (skill.kind === 'strike' && (chance.height > 0 || chance.side !== 'front') && skill.push !== 0) {
      const pushed = resolvePush(battle, attacker, target, 1);
      for (const event of pushed) battle.log.push({ text: event.text, kind: 'push' });
      events.push(...pushed);
    }
  }
  const ap = skill.ap ?? RULES.baseStrikeAp;
  attacker.ap = Math.max(0, attacker.ap - ap);
  attacker.actedThisTurn = true;
  battle.log.push({ text: `${attacker.name} uses ${skill.name} on ${target.name}: ${hit ? damage : 'miss'}${killed ? ' (kill)' : ''}.`, kind: 'strike' });
  return { hit, roll, damage, killed, events, chance };
}

/** Skills that are not strikes: shoves, fire, wind, mending, wards, rallies, snares. */
export function performSkill(battle, unit, skill, target) {
  const events = [];
  switch (skill.kind) {
    case 'ignite': {
      ignite(battle, target.x, target.y, 2);
      break;
    }
    case 'shove': {
      const targetUnit = unitAt(battle.units, target.x, target.y);
      if (targetUnit) events.push(...resolvePush(battle, unit, targetUnit, skill.push ?? 1));
      break;
    }
    case 'gust': {
      battle.windIndex = (battle.windIndex + (skill.spin ?? 2)) % 8;
      battle.windStep = windStep(battle.windIndex);
      battle.nextWindIndex = (battle.windIndex + 1) % 8;
      battle.log.push({ text: `${unit.name} calls the wind.`, kind: 'wind' });
      break;
    }
    case 'mend': {
      const ally = unitAt(battle.units, target.x, target.y);
      if (ally) ally.hp = Math.min(ally.maxHp, ally.hp + (skill.heal ?? 6));
      break;
    }
    case 'ward': {
      const ally = unitAt(battle.units, target.x, target.y);
      if (ally) {
        ally.armor += skill.armor ?? 2;
        ally.eva += skill.eva ?? 4;
      }
      break;
    }
    case 'rally': {
      const ally = unitAt(battle.units, target.x, target.y);
      if (ally) {
        ally.morale = Math.min(80, ally.morale + (skill.morale ?? 10));
        ally.ap = Math.min(ally.maxAp + 1, ally.ap + 1);
      }
      break;
    }
    case 'snare': {
      const foe = unitAt(battle.units, target.x, target.y);
      if (foe) {
        foe.move = Math.max(1, foe.move - 2);
        foe.speed = Math.max(1, foe.speed - 1);
      }
      break;
    }
    case 'blink': {
      unit.x = target.x;
      unit.y = target.y;
      break;
    }
    default:
      break;
  }
  unit.ap = Math.max(0, unit.ap - (skill.ap ?? 1));
  unit.actedThisTurn = true;
  battle.log.push({ text: `${unit.name} uses ${skill.name}.`, kind: 'skill' });
  return { events };
}

/** Win, loss, or the objective's own timer. */
export function checkResult(battle) {
  if (battle.result) return true;
  const foes = battle.units.filter((u) => u.alive && u.side === 'foe');
  const line = battle.units.filter((u) => u.alive && u.side === 'line');
  if (foes.length === 0) battle.result = 'win';
  else if (line.length === 0) battle.result = 'lose';
  else if (battle.objective.kind === 'survive' && battle.round > battle.objective.rounds) battle.result = 'win';
  return battle.result !== null;
}

/** The Ash Warden's tell: the next attack, announced a round early and marked on the board. */
export function setTelegraph(battle, boss) {
  const entries = boss.telegraphList ?? [];
  if (entries.length === 0) return;
  const entry = entries[(battle.round - 1) % entries.length];
  boss.telegraph = { ...entry, round: battle.round + 1 };
  battle.log.push({ text: `${boss.name} coils for ${entry.name}.`, kind: 'boss' });
}
