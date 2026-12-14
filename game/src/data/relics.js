// Thirty-six relics: passives a unit carries into a battle. Each is a flat modifier the
// battle reads where it applies (accuracy, armour, morale, fire, wind, shards), so a relic
// never needs special-case code.

export const RELICS = [
  { id: 'ember_charm', name: 'Ember Charm', tag: 'fire', acc: 2, desc: '+2 ACC; fire you set burns one round longer.' },
  { id: 'ash_ledger', name: 'Ash Ledger', tag: 'ledger', acc: 1, desc: '+1 ACC; +1 shard for each foe undone.' },
  { id: 'wind_vane', name: 'Wind Vane', tag: 'wind', acc: 3, desc: '+3 ACC while the wind is at your back.' },
  { id: 'soot_glass', name: 'Soot Glass', tag: 'ward', acc: 0, desc: 'Once a battle, a hit is read a second time.' },
  { id: 'bone_needle', name: 'Bone Needle', tag: 'strike', acc: 4, desc: '+4 ACC on flank strikes.' },
  { id: 'terrace_ring', name: 'Terrace Ring', tag: 'height', acc: 2, desc: '+2 ACC from high ground.' },
  { id: 'kiln_heart', name: 'Kiln Heart', tag: 'fire', acc: 0, desc: 'Fire damage taken is 1 less.' },
  { id: 'quiet_bell', name: 'Quiet Bell', tag: 'mend', acc: 0, desc: 'Mending is 2 stronger.' },
  { id: 'cinder_quill', name: 'Cinder Quill', tag: 'ledger', acc: 2, desc: '+2 ACC; morale you burn is 2 more.' },
  { id: 'salt_coin', name: 'Salt Coin', tag: 'ledger', acc: 0, desc: 'Start each battle with 10 more shards.' },
  { id: 'smoke_mask', name: 'Smoke Mask', tag: 'guard', acc: 0, desc: 'Cover counts one step more.' },
  { id: 'drift_cloak', name: 'Drift Cloak', tag: 'guard', acc: 0, desc: '+6 EVA while standing in smoke.' },
  { id: 'obsidian_shard', name: 'Obsidian Shard', tag: 'strike', acc: 1, desc: '+1 ACC; your strikes ignore 1 armour.' },
  { id: 'pyre_wick', name: 'Pyre Wick', tag: 'fire', acc: 0, desc: 'Ignites one round earlier.' },
  { id: 'gorge_rope', name: 'Gorge Rope', tag: 'move', acc: 0, desc: 'Fall damage is halved.' },
  { id: 'shrine_plate', name: 'Shrine Plate', tag: 'ward', acc: 0, desc: 'Start each battle with 4 more morale.' },
  { id: 'talon_fletch', name: 'Talon Fletch', tag: 'strike', acc: 5, desc: '+5 ACC at range 3 or more.' },
  { id: 'bell_clapper', name: 'Bell Clapper', tag: 'rally', acc: 0, desc: 'Rallies give 3 more morale.' },
  { id: 'kiln_tongs', name: 'Kiln Tongs', tag: 'fire', acc: 1, desc: '+1 ACC; you may stand in fire one round longer.' },
  { id: 'ridge_compass', name: 'Ridge Compass', tag: 'height', acc: 0, desc: '+1 move on terraces.' },
  { id: 'hollow_coin', name: 'Hollow Coin', tag: 'ledger', acc: 0, desc: 'Foes undone drop 2 more shards.' },
  { id: 'march_boot', name: 'March Boot', tag: 'move', acc: 0, desc: '+1 move.' },
  { id: 'wraith_veil', name: 'Wraith Veil', tag: 'guard', acc: 0, desc: '+4 EVA against fighters.' },
  { id: 'ledger_seal', name: 'Ledger Seal', tag: 'ledger', acc: 1, desc: '+1 ACC; orders cost 1 less once a round.' },
  { id: 'soot_candle', name: 'Soot Candle', tag: 'mend', acc: 0, desc: 'Mending also clears 4 morale loss.' },
  { id: 'vent_iron', name: 'Vent Iron', tag: 'fire', acc: 0, desc: 'Standing in fire costs 1 less HP.' },
  { id: 'glass_tally', name: 'Glass Tally', tag: 'ledger', acc: 2, desc: '+2 ACC; the ledger counts kills twice.' },
  { id: 'thorn_grip', name: 'Thorn Grip', tag: 'strike', acc: 0, desc: 'Shoves push one tile further.' },
  { id: 'cistern_drop', name: 'Cistern Drop', tag: 'ward', acc: 0, desc: 'Fire spreads 10% less near you.' },
  { id: 'bone_lantern', name: 'Bone Lantern', tag: 'scout', acc: 3, desc: '+3 ACC in the dark of a smoke bank.' },
  { id: 'terrace_chalk', name: 'Terrace Chalk', tag: 'height', acc: 0, desc: '+1 height bonus per terrace.' },
  { id: 'ember_bell', name: 'Ember Bell', tag: 'fire', acc: 0, desc: 'Kills in fire rally the line +4 morale.' },
  { id: 'salt_ward', name: 'Salt Ward', tag: 'ward', acc: 0, desc: 'Start each battle with 2 armour.' },
  { id: 'drift_ledger', name: 'Drift Ledger', tag: 'ledger', acc: 1, desc: '+1 ACC; +1 medal progress each victory.' },
  { id: 'kiln_crown', name: 'Kiln Crown', tag: 'boss', acc: 2, desc: '+2 ACC against bosses.' },
  { id: 'last_ember', name: 'Last Ember', tag: 'rally', acc: 0, desc: 'Below half HP: +8 ACC.' },
];

export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));
