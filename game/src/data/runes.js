// Twenty-eight runes: modifiers carved onto a skill for a battle. A rune is applied to one
// skill the unit carries, changing one number (power, range, AP, morale, push) so the same
// class plays differently from one battle to the next.

export const RUNES = [
  { id: 'rune_sharp', name: 'Sharp Rune', tag: 'strike', mod: { power: 2 }, desc: '+2 power on the carved skill.' },
  { id: 'rune_far', name: 'Far Rune', tag: 'strike', mod: { range: 1 }, desc: '+1 range on the carved skill.' },
  { id: 'rune_cheap', name: 'Cheap Rune', tag: 'order', mod: { ap: -1 }, desc: 'The carved skill costs 1 less AP.' },
  { id: 'rune_heavy', name: 'Heavy Rune', tag: 'order', mod: { ap: 1, power: 4 }, desc: '+4 power, +1 AP on the carved skill.' },
  { id: 'rune_kindling', name: 'Kindling Rune', tag: 'fire', mod: { ignite: true }, desc: 'The carved skill sets fire.' },
  { id: 'rune_push', name: 'Push Rune', tag: 'strike', mod: { push: 1 }, desc: 'The carved skill shoves one more tile.' },
  { id: 'rune_dread', name: 'Dread Rune', tag: 'hex', mod: { morale: 4 }, desc: '+4 morale burn on the carved skill.' },
  { id: 'rune_mend', name: 'Mend Rune', tag: 'mend', mod: { heal: 3 }, desc: '+3 healing on the carved skill.' },
  { id: 'rune_ward', name: 'Ward Rune', tag: 'ward', mod: { armor: 2 }, desc: '+2 armour on the carved skill.' },
  { id: 'rune_gale', name: 'Gale Rune', tag: 'wind', mod: { spin: 1 }, desc: 'The carved gust turns one more step.' },
  { id: 'rune_spark', name: 'Spark Rune', tag: 'fire', mod: { power: 1, ignite: true }, desc: '+1 power and fire on the carved skill.' },
  { id: 'rune_anchor', name: 'Anchor Rune', tag: 'guard', mod: { eva: 4 }, desc: '+4 evasion on the carved ward.' },
  { id: 'rune_tally', name: 'Tally Rune', tag: 'ledger', mod: { morale: 2 }, desc: '+2 morale on the carved rally.' },
  { id: 'rune_swift', name: 'Swift Rune', tag: 'order', mod: { ap: -1, power: -2 }, desc: '1 less AP, 2 less power.' },
  { id: 'rune_deep', name: 'Deep Rune', tag: 'strike', mod: { power: 3, range: -1 }, desc: '+3 power, 1 less range.' },
  { id: 'rune_echo', name: 'Echo Rune', tag: 'strike', mod: { power: 1, morale: 1 }, desc: '+1 power, +1 morale burn.' },
  { id: 'rune_snare', name: 'Snare Rune', tag: 'hex', mod: { slow: 1 }, desc: 'The carved skill also slows.' },
  { id: 'rune_blink', name: 'Blink Rune', tag: 'move', mod: { range: 1 }, desc: '+1 range on the carved step.' },
  { id: 'rune_glass', name: 'Glass Rune', tag: 'risk', mod: { power: 5, ap: 1 }, desc: '+5 power, +1 AP: strong and costly.' },
  { id: 'rune_ash', name: 'Ash Rune', tag: 'fire', mod: { morale: 2, ignite: true }, desc: 'Fire and morale on the carved skill.' },
  { id: 'rune_bell', name: 'Bell Rune', tag: 'mend', mod: { heal: 2, morale: 2 }, desc: '+2 healing and +2 morale.' },
  { id: 'rune_ridge', name: 'Ridge Rune', tag: 'move', mod: { power: 1, push: 1 }, desc: '+1 power and +1 push on the carved skill.' },
  { id: 'rune_coal', name: 'Coal Rune', tag: 'fire', mod: { power: 2, ap: 1 }, desc: '+2 power, +1 AP.' },
  { id: 'rune_quiet', name: 'Quiet Rune', tag: 'guard', mod: { eva: 2, armor: 1 }, desc: '+2 evasion, +1 armour on the carved ward.' },
  { id: 'rune_loud', name: 'Loud Rune', tag: 'rally', mod: { morale: 3, range: 1 }, desc: '+3 morale, +1 range on the carved rally.' },
  { id: 'rune_thin', name: 'Thin Rune', tag: 'risk', mod: { power: -1, ap: -1 }, desc: '1 less AP, 1 less power: a cheap order.' },
  { id: 'rune_wild', name: 'Wild Rune', tag: 'risk', mod: { power: 2, range: 2, ap: 1 }, desc: '+2 power, +2 range, +1 AP.' },
  { id: 'rune_last', name: 'Last Rune', tag: 'rally', mod: { heal: 2, morale: 2, eva: 2 }, desc: 'A little of everything on the carved skill.' },
];

export const RUNE_BY_ID = Object.fromEntries(RUNES.map((r) => [r.id, r]));
