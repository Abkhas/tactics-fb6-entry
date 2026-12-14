// Twenty-four edicts: rules the Ash Charter sets on a battle or on a whole act. Each is a
// named modifier the campaign applies when its map is chosen, and the battle reads it
// where it matters. Edicts are how a map plays differently on a second visit.

export const EDICTS = [
  { id: 'dry_season', name: 'Dry Season', tag: 'fire', effect: 'spread', value: 15, desc: 'Fire spreads 15% more easily.' },
  { id: 'tight_ledger', name: 'Tight Ledger', tag: 'orders', effect: 'ap', value: -1, desc: 'Every unit starts its turn with 1 less AP.' },
  { id: 'open_purse', name: 'Open Purse', tag: 'orders', effect: 'ap', value: 1, desc: 'Every unit starts its turn with 1 more AP.' },
  { id: 'high_water', name: 'High Water', tag: 'fire', effect: 'spread', value: -20, desc: 'Fire spreads 20% less easily.' },
  { id: 'thin_air', name: 'Thin Air', tag: 'strike', effect: 'acc', value: -6, desc: 'Every strike is 6% less likely to hit.' },
  { id: 'clear_noon', name: 'Clear Noon', tag: 'strike', effect: 'acc', value: 6, desc: 'Every strike is 6% more likely to hit.' },
  { id: 'long_shadows', name: 'Long Shadows', tag: 'guard', effect: 'eva', value: 6, desc: 'Every unit gains 6 evasion.' },
  { id: 'short_reins', name: 'Short Reins', tag: 'move', effect: 'move', value: -1, desc: 'Every unit moves 1 less.' },
  { id: 'forced_march', name: 'Forced March', tag: 'move', effect: 'move', value: 1, desc: 'Every unit moves 1 more.' },
  { id: 'embers_only', name: 'Embers Only', tag: 'fire', effect: 'fireDamage', value: -1, desc: 'Fire deals 1 less damage.' },
  { id: 'white_hot', name: 'White Hot', tag: 'fire', effect: 'fireDamage', value: 2, desc: 'Fire deals 2 more damage.' },
  { id: 'brittle_bone', name: 'Brittle Bone', tag: 'strike', effect: 'armor', value: -2, desc: 'Every unit has 2 less armour.' },
  { id: 'iron_oath', name: 'Iron Oath', tag: 'guard', effect: 'armor', value: 2, desc: 'Every unit has 2 more armour.' },
  { id: 'quick_blood', name: 'Quick Blood', tag: 'turn', effect: 'speed', value: 2, desc: 'Every unit acts 2 faster.' },
  { id: 'slow_ash', name: 'Slow Ash', tag: 'turn', effect: 'speed', value: -1, desc: 'Every unit acts 1 slower.' },
  { id: 'heavy_purse', name: 'Heavy Purse', tag: 'ledger', effect: 'shards', value: 10, desc: 'Start the battle with 10 more shards.' },
  { id: 'lean_purse', name: 'Lean Purse', tag: 'ledger', effect: 'shards', value: -10, desc: 'Start the battle with 10 fewer shards.' },
  { id: 'steady_wind', name: 'Steady Wind', tag: 'wind', effect: 'wind', value: 0, desc: 'The wind does not turn this battle.' },
  { id: 'wild_wind', name: 'Wild Wind', tag: 'wind', effect: 'wind', value: 2, desc: 'The wind turns two steps each round.' },
  { id: 'lone_standard', name: 'Lone Standard', tag: 'guard', effect: 'morale', value: -10, desc: 'Every unit starts with 10 less morale.' },
  { id: 'sung_mass', name: 'Sung Mass', tag: 'rally', effect: 'morale', value: 10, desc: 'Every unit starts with 10 more morale.' },
  { id: 'no_second_chances', name: 'No Second Chances', tag: 'risk', effect: 'noRevive', value: 1, desc: 'Fallen units do not return.' },
  { id: 'price_of_mercy', name: 'Price of Mercy', tag: 'risk', effect: 'foeHeal', value: 6, desc: 'Foes mend 6 at the end of each round.' },
  { id: 'last_light', name: 'Last Light', tag: 'turn', effect: 'rounds', value: 2, desc: 'Survive objectives need 2 more rounds.' },
];

export const EDICT_BY_ID = Object.fromEntries(EDICTS.map((e) => [e.id, e]));
