// Three acts and six difficulties. An act groups maps and sets the line's tone; a
// difficulty sets how hard the foes hit, how much shards a victory pays and how many
// revival marks the line carries.

export const ACTS = [
  {
    id: 1, name: 'The First Terrace', tagline: 'Where the ledger opens.',
    maps: 8, tone: 'Pale ash, low wind, a warden who is still polite.',
    color: '#e8d9bf',
  },
  {
    id: 2, name: 'Drift', tagline: 'Where the wind learns your name.',
    maps: 8, tone: 'Sand, glass, thorn and smoke: the board stops being simple.',
    color: '#cbb6d8',
  },
  {
    id: 3, name: 'The Last Account', tagline: 'Where the line balances.',
    maps: 8, tone: 'The line\u2019s own shadows, and every kiln lit.',
    color: '#d8a77a',
  },
];

export const DIFFICULTIES = [
  { id: 'kindling', name: 'Kindling', foeAtk: 0.8, foeHp: 0.85, shardPct: 80, revives: 3, desc: 'Foes hit softer. A first read.' },
  { id: 'ember', name: 'Ember', foeAtk: 0.9, foeHp: 0.95, shardPct: 90, revives: 3, desc: 'The intended pace.' },
  { id: 'flare', name: 'Flare', foeAtk: 1.0, foeHp: 1.0, shardPct: 100, revives: 2, desc: 'The line as written.' },
  { id: 'pyre', name: 'Pyre', foeAtk: 1.1, foeHp: 1.1, shardPct: 110, revives: 2, desc: 'Foes hit harder; two marks.' },
  { id: 'conflagration', name: 'Conflagration', foeAtk: 1.25, foeHp: 1.2, shardPct: 120, revives: 1, desc: 'One mark, and fire everywhere.' },
  { id: 'ashfall', name: 'Ashfall', foeAtk: 1.4, foeHp: 1.3, shardPct: 140, revives: 0, desc: 'No marks. The ledger closes hard.' },
];

export const ACT_BY_ID = Object.fromEntries(ACTS.map((a) => [a.id, a]));
export const DIFFICULTY_BY_ID = Object.fromEntries(DIFFICULTIES.map((d) => [d.id, d]));
