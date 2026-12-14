// The fourteen classes of the Ash Line: stats, the silhouette the renderer draws, and the
// four skills each one brings to the board. A class is a template; a unit is one copy of it
// with its own gear, relics and wounds.

export const CLASSES = [
  { id: 'emberwright', name: 'Emberwright', role: 'Firecaster', hp: 22, atk: 8, acc: 82, eva: 6, armor: 1, morale: 55, speed: 5, move: 3, range: 2, silhouette: 'lantern', accent: '#e8641f', skills: ['cinder_lash', 'kiln_burst', 'ignite_line', 'pyre_mark'] },
  { id: 'ashwarden', name: 'Ashwarden', role: 'Warden', hp: 34, atk: 7, acc: 80, eva: 3, armor: 4, morale: 60, speed: 4, move: 3, range: 1, silhouette: 'shield', accent: '#6f6a5e', skills: ['shield_of_soot', 'wardens_wall', 'smother', 'bulwark_oath'] },
  { id: 'ridgecaller', name: 'Ridgecaller', role: 'Terrace Adept', hp: 26, atk: 7, acc: 84, eva: 7, armor: 2, morale: 55, speed: 6, move: 4, range: 1, silhouette: 'spire', accent: '#8a6b3f', skills: ['terrace_step', 'stonefall', 'high_ground', 'fault_line'] },
  { id: 'cinderblade', name: 'Cinderblade', role: 'Duelist', hp: 24, atk: 9, acc: 86, eva: 10, armor: 1, morale: 55, speed: 7, move: 4, range: 1, silhouette: 'blade', accent: '#b3452a', skills: ['quick_cut', 'riposte', 'flank_turn', 'ember_parry'] },
  { id: 'sootpriest', name: 'Sootpriest', role: 'Mender', hp: 20, atk: 5, acc: 78, eva: 6, armor: 1, morale: 65, speed: 5, move: 3, range: 2, silhouette: 'bell', accent: '#7d6fa8', skills: ['soot_mend', 'quiet_prayer', 'ash_veil', 'last_rites'] },
  { id: 'talonwright', name: 'Talonwright', role: 'Archer', hp: 20, atk: 8, acc: 88, eva: 8, armor: 0, morale: 50, speed: 6, move: 3, range: 4, silhouette: 'bow', accent: '#3f7a5a', skills: ['long_shot', 'pinning_volley', 'wind_read', 'talon_mark'] },
  { id: 'ledgerwright', name: 'Ledgerwright', role: 'Quartermaster', hp: 22, atk: 6, acc: 80, eva: 6, armor: 2, morale: 60, speed: 5, move: 3, range: 2, silhouette: 'ledger', accent: '#b8791c', skills: ['price_order', 'cut_spend', 'morale_ledger', 'balance_due'] },
  { id: 'driftmender', name: 'Driftmender', role: 'Mender', hp: 21, atk: 6, acc: 80, eva: 7, armor: 1, morale: 60, speed: 5, move: 3, range: 2, silhouette: 'flask', accent: '#4f8f8a', skills: ['drift_mend', 'sand_stitch', 'calm_air', 'slow_ember'] },
  { id: 'pyrewall', name: 'Pyrewall', role: 'Defender', hp: 32, atk: 7, acc: 78, eva: 4, armor: 3, morale: 55, speed: 4, move: 3, range: 1, silhouette: 'kiln', accent: '#d3541e', skills: ['fire_wall', 'bank_the_coals', 'wall_push', 'furnace_stance'] },
  { id: 'hollowmarch', name: 'Hollowmarch', role: 'Skirmisher', hp: 23, atk: 8, acc: 84, eva: 9, armor: 1, morale: 50, speed: 7, move: 4, range: 1, silhouette: 'cloak', accent: '#5b5f7a', skills: ['ghost_step', 'hollow_cut', 'march_on', 'vanishing_act'] },
  { id: 'kilnrunner', name: 'Kilnrunner', role: 'Runner', hp: 22, atk: 7, acc: 85, eva: 8, armor: 1, morale: 55, speed: 8, move: 5, range: 1, silhouette: 'boot', accent: '#c96a1c', skills: ['kiln_dash', 'spark_trail', 'run_the_line', 'fan_the_flame'] },
  { id: 'wraithburn', name: 'Wraithburn', role: 'Hexer', hp: 20, atk: 7, acc: 84, eva: 7, armor: 1, morale: 50, speed: 6, move: 3, range: 2, silhouette: 'mask', accent: '#70506e', skills: ['wraith_touch', 'burn_morale', 'haunt', 'ember_hex'] },
  { id: 'terraceguard', name: 'Terraceguard', role: 'Anchor', hp: 30, atk: 7, acc: 80, eva: 5, armor: 3, morale: 60, speed: 4, move: 2, range: 1, silhouette: 'tower', accent: '#7a6242', skills: ['hold_the_step', 'terrace_shield', 'counterweight', 'stand_fast'] },
  { id: 'windlacer', name: 'Windlacer', role: 'Windcaller', hp: 21, atk: 7, acc: 86, eva: 9, armor: 0, morale: 55, speed: 7, move: 4, range: 3, silhouette: 'kite', accent: '#3f8fb5', skills: ['gale_cut', 'turn_the_wind', 'lash_of_air', 'eye_of_the_gale'] },
];

export const CLASS_BY_ID = Object.fromEntries(CLASSES.map((c) => [c.id, c]));
