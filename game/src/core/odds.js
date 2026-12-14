// Exact combat odds. Every chance is an integer percent, every roll is one integer in
// [1, 100], and every probability question is answered with integer arithmetic over a
// fixed denominator, so the numbers the HUD shows and the numbers the tests check are the
// same numbers, with no floating-point drift.

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/** The terms of a hit chance, each labelled, so the HUD can show the whole breakdown. */
export function hitTerms(attacker, defender, ctx) {
  const terms = [];
  terms.push({ label: 'ACC', value: attacker.acc ?? 80 });
  terms.push({ label: 'EVA', value: -(defender.eva ?? 0) });
  if (ctx.height) terms.push({ label: 'HIGH', value: ctx.height });
  if (ctx.side === 'flank') terms.push({ label: 'FLANK', value: 4 });
  if (ctx.side === 'rear') terms.push({ label: 'REAR', value: 8 });
  if (ctx.cover) terms.push({ label: 'COVER', value: -ctx.cover * 3 });
  const morale = Math.floor((attacker.morale ?? 50) / 10) - 5;
  if (morale !== 0) terms.push({ label: 'MORALE', value: morale * 2 });
  if (ctx.burn) terms.push({ label: 'BURN', value: 5 });
  if (ctx.aura) terms.push({ label: 'LEDGER', value: ctx.aura });
  return terms;
}

/** Sum a breakdown into one hit chance, clamped to the game's floor and ceiling. */
export function hitChanceFrom(terms) {
  let sum = 0;
  for (const t of terms) sum += t.value;
  return clamp(sum, 5, 95);
}

export function hitChance(attacker, defender, ctx = {}) {
  return hitChanceFrom(hitTerms(attacker, defender, ctx));
}

/**
 * The exact outcome distribution of `n` independent rolls at `hit` percent: an array
 * where index k is the number of ways to land exactly k hits, over the denominator
 * 100^n. Integer only: no rounding anywhere.
 */
export function hitDistribution(n, hit) {
  const miss = 100 - hit;
  let row = [1n];
  for (let i = 0; i < n; i += 1) {
    const next = new Array(row.length + 1).fill(0n);
    for (let k = 0; k < row.length; k += 1) {
      next[k] += row[k] * BigInt(miss);
      next[k + 1] += row[k] * BigInt(hit);
    }
    row = next;
  }
  return row;
}

/** P(at least `need` hits in `n` rolls at `hit`%), as a fraction over 100^n. */
export function atLeastFraction(n, hit, need) {
  const dist = hitDistribution(n, hit);
  let count = 0n;
  for (let k = need; k < dist.length; k += 1) count += dist[k];
  return { count, total: 100n ** BigInt(n) };
}

/** A fraction as an exact percent string with `digits` decimals, by integer division. */
export function fractionPercent(fraction, digits = 2) {
  const scale = 10n ** BigInt(digits);
  const scaled = (fraction.count * 100n * scale) / fraction.total;
  const whole = scaled / scale;
  const part = (scaled % scale).toString().padStart(digits, '0');
  return digits === 0 ? whole.toString() : whole.toString() + '.' + part;
}

/** Compare two fractions as BigInt cross products: negative when a < b. */
export function compareFractions(a, b) {
  const left = a.count * b.total;
  const right = b.count * a.total;
  return left === right ? 0 : left < right ? -1 : 1;
}

/** Expected damage of one attack: hit% times damage, as an exact fraction of 100. */
export function expectedDamage(hit, damage) {
  return { count: BigInt(hit) * BigInt(damage), total: 100n };
}

/**
 * The chance a target of `hp` survives `n` attacks, each at `hit`% for `damage` on a hit,
 * with a counterattack at `counterHit`% for `counterDamage` against the attacker's `myHp`
 * whenever a hit lands and the target is still standing. Exact, by enumerating the
 * integer outcomes.
 */
export function duelSurvival(hp, n, hit, damage, counterHit, counterDamage, myHp) {
  // States: [targetHp, myHp] -> ways, over 100^(2n) (two rolls a round at most).
  let states = new Map();
  states.set(hp + ':' + myHp, 1n);
  let denominator = 1n;
  for (let round = 0; round < n; round += 1) {
    const next = new Map();
    for (const [stateKey, ways] of states) {
      const [tHp, mHp] = stateKey.split(':').map(Number);
      const add = (k, w) => next.set(k, (next.get(k) ?? 0n) + w);
      // Every branch pads to the round's full 100x100 roll space with \u00d7100 for the roll it
      // does not make, so the total stays exactly 100^(2n) and every state is a probability.
      add(Math.max(0, tHp) + ':' + mHp, ways * BigInt(100 - hit) * 100n);
      if (tHp > 0) {
        const after = Math.max(0, tHp - damage);
        if (after === 0) {
          add('0:' + mHp, ways * BigInt(hit) * 100n);
        } else {
          add(after + ':' + mHp, ways * BigInt(hit) * BigInt(100 - counterHit));
          add(after + ':' + Math.max(0, mHp - counterDamage), ways * BigInt(hit) * BigInt(counterHit));
        }
      } else {
        add('0:' + mHp, ways * BigInt(hit) * 100n);
      }
    }
    states = next;
    denominator *= 100n * 100n;
  }
  let alive = 0n;
  for (const [stateKey, ways] of states) {
    const [tHp, mHp] = stateKey.split(':').map(Number);
    if (tHp > 0 && mHp > 0) alive += ways;
  }
  return { count: alive, total: denominator };
}
