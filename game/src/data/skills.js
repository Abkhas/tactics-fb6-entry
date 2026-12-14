// Every skill in the game: four per class, fourteen classes, fifty-six in all. A skill is
// data the battle rules interpret by `kind`: a strike rolls to hit and deals damage; the
// others shove, ignite, turn the wind, mend, ward, rally, snare or blink. AP is the price
// the orders panel shows.

export const SKILLS = [
  // Emberwright
  { id: 'cinder_lash', classId: 'emberwright', name: 'Cinder Lash', kind: 'strike', ap: 1, power: 6, range: 2, morale: 4, desc: 'A whip of embers: 6 power at range 2.' },
  { id: 'kiln_burst', classId: 'emberwright', name: 'Kiln Burst', kind: 'strike', ap: 2, power: 10, range: 2, morale: 8, ignite: true, desc: 'A heavy burst that sets the target tile alight.' },
  { id: 'ignite_line', classId: 'emberwright', name: 'Ignite Line', kind: 'ignite', ap: 1, range: 3, desc: 'Set a tile in the fire line burning.' },
  { id: 'pyre_mark', classId: 'emberwright', name: 'Pyre Mark', kind: 'strike', ap: 1, power: 5, range: 3, morale: 10, desc: 'A marked shot that burns morale more than flesh.' },
  // Ashwarden
  { id: 'shield_of_soot', classId: 'ashwarden', name: 'Shield of Soot', kind: 'ward', ap: 1, range: 2, armor: 3, eva: 5, desc: 'Coat an ally in soot: +3 armour, +5 evasion.' },
  { id: 'wardens_wall', classId: 'ashwarden', name: "Warden's Wall", kind: 'strike', ap: 1, power: 5, range: 1, push: 1, morale: 3, desc: 'A shield bash that shoves.' },
  { id: 'smother', classId: 'ashwarden', name: 'Smother', kind: 'mend', ap: 1, range: 2, heal: 5, desc: 'Beat out the flames on an ally for 5 HP.' },
  { id: 'bulwark_oath', classId: 'ashwarden', name: 'Bulwark Oath', kind: 'rally', ap: 2, range: 2, morale: 14, desc: 'Swear the line holds: +14 morale and +1 AP.' },
  // Ridgecaller
  { id: 'terrace_step', classId: 'ridgecaller', name: 'Terrace Step', kind: 'blink', ap: 1, range: 3, desc: 'Step to any tile within 3, ignoring height.' },
  { id: 'stonefall', classId: 'ridgecaller', name: 'Stonefall', kind: 'strike', ap: 1, power: 7, range: 1, push: 1, morale: 5, desc: 'Drop a terrace stone: 7 power and a shove.' },
  { id: 'high_ground', classId: 'ridgecaller', name: 'High Ground', kind: 'ward', ap: 1, range: 2, armor: 1, eva: 9, desc: 'Read the terraces: +9 evasion for one ally.' },
  { id: 'fault_line', classId: 'ridgecaller', name: 'Fault Line', kind: 'shove', ap: 2, range: 2, push: 2, desc: 'Crack the ridge and shove a unit two tiles.' },
  // Cinderblade
  { id: 'quick_cut', classId: 'cinderblade', name: 'Quick Cut', kind: 'strike', ap: 1, power: 6, range: 1, morale: 2, desc: 'A fast cut that costs one AP.' },
  { id: 'riposte', classId: 'cinderblade', name: 'Riposte', kind: 'strike', ap: 1, power: 8, range: 1, morale: 4, desc: 'Answer a foe who came too close.' },
  { id: 'flank_turn', classId: 'cinderblade', name: 'Flank Turn', kind: 'strike', ap: 1, power: 5, range: 1, push: 1, morale: 6, desc: 'Cut from the side and turn the foe around.' },
  { id: 'ember_parry', classId: 'cinderblade', name: 'Ember Parry', kind: 'ward', ap: 1, range: 1, armor: 2, eva: 11, desc: 'Parry with a burning blade: +11 evasion.' },
  // Sootpriest
  { id: 'soot_mend', classId: 'sootpriest', name: 'Soot Mend', kind: 'mend', ap: 1, range: 2, heal: 7, desc: 'Mend an ally for 7 HP.' },
  { id: 'quiet_prayer', classId: 'sootpriest', name: 'Quiet Prayer', kind: 'rally', ap: 1, range: 2, morale: 10, desc: 'A prayer: +10 morale.' },
  { id: 'ash_veil', classId: 'sootpriest', name: 'Ash Veil', kind: 'ward', ap: 1, range: 3, armor: 1, eva: 7, desc: 'Hide an ally in drifting ash: +7 evasion.' },
  { id: 'last_rites', classId: 'sootpriest', name: 'Last Rites', kind: 'mend', ap: 2, range: 1, heal: 12, desc: 'The long prayer: mend 12 HP.' },
  // Talonwright
  { id: 'long_shot', classId: 'talonwright', name: 'Long Shot', kind: 'strike', ap: 1, power: 6, range: 4, morale: 2, desc: 'A careful shot at range 4.' },
  { id: 'pinning_volley', classId: 'talonwright', name: 'Pinning Volley', kind: 'strike', ap: 2, power: 4, range: 4, morale: 6, desc: 'Two arrows that pin a foe in place.' },
  { id: 'wind_read', classId: 'talonwright', name: 'Wind Read', kind: 'ward', ap: 1, range: 2, armor: 0, eva: 8, desc: 'Read the wind: +8 evasion for an ally.' },
  { id: 'talon_mark', classId: 'talonwright', name: 'Talon Mark', kind: 'strike', ap: 1, power: 5, range: 3, morale: 0, push: 1, desc: 'Mark a foe and drive it back one tile.' },
  // Ledgerwright
  { id: 'price_order', classId: 'ledgerwright', name: 'Price Order', kind: 'strike', ap: 1, power: 5, range: 2, morale: 8, desc: 'Read a foe its price: 5 power, heavy morale drain.' },
  { id: 'cut_spend', classId: 'ledgerwright', name: 'Cut Spend', kind: 'rally', ap: 1, range: 2, morale: 4, desc: 'Trim the spend: an ally gains +1 AP.' },
  { id: 'morale_ledger', classId: 'ledgerwright', name: 'Morale Ledger', kind: 'rally', ap: 1, range: 3, morale: 12, desc: 'Balance the books: +12 morale.' },
  { id: 'balance_due', classId: 'ledgerwright', name: 'Balance Due', kind: 'strike', ap: 2, power: 9, range: 2, morale: 10, desc: 'Collect the debt: 9 power and morale burn.' },
  // Driftmender
  { id: 'drift_mend', classId: 'driftmender', name: 'Drift Mend', kind: 'mend', ap: 1, range: 2, heal: 6, desc: 'Bind a wound in drifting ash.' },
  { id: 'sand_stitch', classId: 'driftmender', name: 'Sand Stitch', kind: 'ward', ap: 1, range: 2, armor: 2, eva: 4, desc: 'Stitch a guard: +2 armour, +4 evasion.' },
  { id: 'calm_air', classId: 'driftmender', name: 'Calm Air', kind: 'gust', ap: 1, range: 3, spin: 0, desc: 'Hold the wind still for a round.' },
  { id: 'slow_ember', classId: 'driftmender', name: 'Slow Ember', kind: 'snare', ap: 1, range: 3, desc: 'Cool a foe: -2 move, -1 speed.' },
  // Pyrewall
  { id: 'fire_wall', classId: 'pyrewall', name: 'Fire Wall', kind: 'ignite', ap: 1, range: 2, desc: 'Raise a burning wall on a tile.' },
  { id: 'bank_the_coals', classId: 'pyrewall', name: 'Bank the Coals', kind: 'mend', ap: 1, range: 1, heal: 6, desc: 'Bank the coals over a wound.' },
  { id: 'wall_push', classId: 'pyrewall', name: 'Wall Push', kind: 'shove', ap: 1, range: 1, push: 1, desc: 'Shove a foe back with the wall.' },
  { id: 'furnace_stance', classId: 'pyrewall', name: 'Furnace Stance', kind: 'ward', ap: 2, range: 1, armor: 4, eva: 2, desc: 'Brace like a furnace door: +4 armour.' },
  // Hollowmarch
  { id: 'ghost_step', classId: 'hollowmarch', name: 'Ghost Step', kind: 'blink', ap: 1, range: 4, desc: 'Slip to a tile within 4.' },
  { id: 'hollow_cut', classId: 'hollowmarch', name: 'Hollow Cut', kind: 'strike', ap: 1, power: 7, range: 1, morale: 4, desc: 'A cut from the hollow.' },
  { id: 'march_on', classId: 'hollowmarch', name: 'March On', kind: 'rally', ap: 1, range: 1, morale: 8, desc: 'March on: +8 morale to a neighbour.' },
  { id: 'vanishing_act', classId: 'hollowmarch', name: 'Vanishing Act', kind: 'ward', ap: 1, range: 1, armor: 0, eva: 12, desc: 'Half a step out of the world: +12 evasion.' },
  // Kilnrunner
  { id: 'kiln_dash', classId: 'kilnrunner', name: 'Kiln Dash', kind: 'blink', ap: 1, range: 5, desc: 'Dash to a tile within 5.' },
  { id: 'spark_trail', classId: 'kilnrunner', name: 'Spark Trail', kind: 'ignite', ap: 1, range: 1, desc: 'Set the tile at your heels alight.' },
  { id: 'run_the_line', classId: 'kilnrunner', name: 'Run the Line', kind: 'rally', ap: 1, range: 1, morale: 6, desc: 'Run the line: +6 morale.' },
  { id: 'fan_the_flame', classId: 'kilnrunner', name: 'Fan the Flame', kind: 'gust', ap: 1, range: 2, spin: 2, desc: 'Turn the wind two steps.' },
  // Wraithburn
  { id: 'wraith_touch', classId: 'wraithburn', name: 'Wraith Touch', kind: 'strike', ap: 1, power: 6, range: 2, morale: 8, desc: 'A cold touch that burns morale.' },
  { id: 'burn_morale', classId: 'wraithburn', name: 'Burn Morale', kind: 'strike', ap: 1, power: 3, range: 3, morale: 12, desc: 'Feed on doubt: little damage, much morale.' },
  { id: 'haunt', classId: 'wraithburn', name: 'Haunt', kind: 'snare', ap: 1, range: 3, desc: 'Haunt a foe: -2 move, -1 speed.' },
  { id: 'ember_hex', classId: 'wraithburn', name: 'Ember Hex', kind: 'ignite', ap: 1, range: 3, desc: 'Hex a tile into flame.' },
  // Terraceguard
  { id: 'hold_the_step', classId: 'terraceguard', name: 'Hold the Step', kind: 'ward', ap: 1, range: 1, armor: 3, eva: 6, desc: 'Hold the terrace step: +3 armour, +6 evasion.' },
  { id: 'terrace_shield', classId: 'terraceguard', name: 'Terrace Shield', kind: 'strike', ap: 1, power: 6, range: 1, push: 1, desc: 'A shield from the high terrace: 6 power, shove.' },
  { id: 'counterweight', classId: 'terraceguard', name: 'Counterweight', kind: 'shove', ap: 1, range: 1, push: 2, desc: 'Shove a foe two tiles with a stone weight.' },
  { id: 'stand_fast', classId: 'terraceguard', name: 'Stand Fast', kind: 'rally', ap: 1, range: 2, morale: 9, desc: 'The line stands: +9 morale.' },
  // Windlacer
  { id: 'gale_cut', classId: 'windlacer', name: 'Gale Cut', kind: 'strike', ap: 1, power: 5, range: 3, morale: 2, desc: 'A blade of wind at range 3.' },
  { id: 'turn_the_wind', classId: 'windlacer', name: 'Turn the Wind', kind: 'gust', ap: 1, range: 2, spin: 2, desc: 'Turn the wind two steps.' },
  { id: 'lash_of_air', classId: 'windlacer', name: 'Lash of Air', kind: 'strike', ap: 1, power: 7, range: 2, morale: 4, push: 1, desc: 'Lash a foe back a tile.' },
  { id: 'eye_of_the_gale', classId: 'windlacer', name: 'Eye of the Gale', kind: 'ward', ap: 1, range: 2, armor: 1, eva: 10, desc: 'The eye of the gale: +10 evasion.' },
];

export const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
