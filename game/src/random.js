// A small seeded random number generator (mulberry32) and a string hash. The same seed
// always gives the same battle, map and screenshot scene, which is what makes both the
// tests and the screenshot staging repeatable.

export function hashString(text) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRandom(seed) {
  let a = seed | 0;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [0, n) from a random function. */
export function randInt(random, n) {
  return Math.min(n - 1, Math.floor(random() * n));
}

/** Pick one element of a list. */
export function pick(random, list) {
  return list[randInt(random, list.length)];
}

/** Shuffle a copy of a list. */
export function shuffle(random, list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = randInt(random, i + 1);
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}
