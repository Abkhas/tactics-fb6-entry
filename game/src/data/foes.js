// Twenty-eight kinds of foe that hold the ash terraces, from the Soot Hound to the
// Glass Herald. Each entry is a stat line, a silhouette and the skill ids it can bring;
// a map names which foe kinds it fields and at what strength.

export const FOES = [
  { id: 'soot_hound', name: 'Soot Hound', hp: 14, atk: 5, acc: 78, eva: 8, armor: 0, morale: 45, speed: 7, move: 4, range: 1, silhouette: 'hound', accent: '#8d3b3b', skills: ['quick_cut'] },
  { id: 'cinder_rat', name: 'Cinder Rat', hp: 10, atk: 4, acc: 80, eva: 10, armor: 0, morale: 35, speed: 8, move: 4, range: 1, silhouette: 'rat', accent: '#a34a35', skills: ['quick_cut'] },
  { id: 'ash_thrall', name: 'Ash Thrall', hp: 18, atk: 5, acc: 76, eva: 5, armor: 1, morale: 40, speed: 5, move: 3, range: 1, silhouette: 'thrall', accent: '#6f6a5e', skills: ['wardens_wall'] },
  { id: 'ember_acolyte', name: 'Ember Acolyte', hp: 16, atk: 6, acc: 80, eva: 6, armor: 0, morale: 50, speed: 6, move: 3, range: 2, silhouette: 'lantern', accent: '#e8641f', skills: ['ignite_line'] },
  { id: 'kiln_priest', name: 'Kiln Priest', hp: 20, atk: 6, acc: 82, eva: 5, armor: 1, morale: 55, speed: 5, move: 3, range: 2, silhouette: 'bell', accent: '#b8791c', skills: ['fire_wall', 'soot_mend'] },
  { id: 'drift_wraith', name: 'Drift Wraith', hp: 15, atk: 6, acc: 84, eva: 12, armor: 0, morale: 45, speed: 7, move: 4, range: 1, silhouette: 'cloak', accent: '#5b5f7a', skills: ['wraith_touch'] },
  { id: 'ridge_brute', name: 'Ridge Brute', hp: 26, atk: 7, acc: 74, eva: 3, armor: 3, morale: 50, speed: 4, move: 3, range: 1, silhouette: 'brute', accent: '#7a6242', skills: ['stonefall'] },
  { id: 'vent_lasher', name: 'Vent Lasher', hp: 17, atk: 6, acc: 82, eva: 7, armor: 1, morale: 40, speed: 6, move: 3, range: 2, silhouette: 'whip', accent: '#d3541e', skills: ['cinder_lash'] },
  { id: 'glass_skitter', name: 'Glass Skitter', hp: 12, atk: 5, acc: 86, eva: 14, armor: 0, morale: 30, speed: 9, move: 5, range: 1, silhouette: 'skitter', accent: '#7d6fa8', skills: ['quick_cut'] },
  { id: 'thorn_maid', name: 'Thorn Maid', hp: 19, atk: 6, acc: 80, eva: 8, armor: 1, morale: 50, speed: 6, move: 3, range: 2, silhouette: 'thorn', accent: '#3f7a5a', skills: ['pinning_volley'] },
  { id: 'smoke_seer', name: 'Smoke Seer', hp: 16, atk: 5, acc: 84, eva: 9, armor: 0, morale: 55, speed: 6, move: 3, range: 3, silhouette: 'mask', accent: '#70506e', skills: ['haunt'] },
  { id: 'bone_choir', name: 'Bone Choir', hp: 22, atk: 6, acc: 78, eva: 4, armor: 1, morale: 60, speed: 4, move: 2, range: 2, silhouette: 'choir', accent: '#9a8a6a', skills: ['quiet_prayer'] },
  { id: 'salt_husk', name: 'Salt Husk', hp: 24, atk: 6, acc: 76, eva: 3, armor: 2, morale: 40, speed: 4, move: 3, range: 1, silhouette: 'husk', accent: '#d8c8b4', skills: ['hold_the_step'] },
  { id: 'obsidian_knight', name: 'Obsidian Knight', hp: 28, atk: 8, acc: 82, eva: 5, armor: 4, morale: 60, speed: 5, move: 3, range: 1, silhouette: 'knight', accent: '#8d7f9b', skills: ['riposte'] },
  { id: 'crater_fiend', name: 'Crater Fiend', hp: 25, atk: 8, acc: 80, eva: 6, armor: 2, morale: 45, speed: 6, move: 4, range: 1, silhouette: 'fiend', accent: '#a34a35', skills: ['hollow_cut'] },
  { id: 'shrine_tender', name: 'Shrine Tender', hp: 20, atk: 5, acc: 80, eva: 6, armor: 1, morale: 65, speed: 5, move: 3, range: 2, silhouette: 'bell', accent: '#cfae74', skills: ['drift_mend', 'quiet_prayer'] },
  { id: 'wind_herald', name: 'Wind Herald', hp: 18, atk: 6, acc: 84, eva: 10, armor: 0, morale: 50, speed: 7, move: 4, range: 3, silhouette: 'kite', accent: '#3f8fb5', skills: ['turn_the_wind', 'gale_cut'] },
  { id: 'cinch_warden', name: 'Cinch Warden', hp: 26, atk: 7, acc: 78, eva: 4, armor: 3, morale: 55, speed: 4, move: 3, range: 1, silhouette: 'shield', accent: '#6f6a5e', skills: ['wardens_wall', 'stand_fast'] },
  { id: 'terrace_rogue', name: 'Terrace Rogue', hp: 16, atk: 7, acc: 86, eva: 11, armor: 0, morale: 45, speed: 8, move: 5, range: 1, silhouette: 'blade', accent: '#b3452a', skills: ['flank_turn'] },
  { id: 'kiln_hound', name: 'Kiln Hound', hp: 15, atk: 6, acc: 82, eva: 9, armor: 0, morale: 40, speed: 8, move: 4, range: 1, silhouette: 'hound', accent: '#e8641f', skills: ['spark_trail'] },
  { id: 'pyre_ghast', name: 'Pyre Ghast', hp: 21, atk: 7, acc: 82, eva: 8, armor: 1, morale: 40, speed: 6, move: 4, range: 2, silhouette: 'ghast', accent: '#d3541e', skills: ['pyre_mark'] },
  { id: 'soot_scribe', name: 'Soot Scribe', hp: 17, atk: 5, acc: 82, eva: 7, armor: 0, morale: 55, speed: 6, move: 3, range: 3, silhouette: 'ledger', accent: '#b8791c', skills: ['burn_morale'] },
  { id: 'ember_chorus', name: 'Ember Chorus', hp: 20, atk: 6, acc: 80, eva: 5, armor: 1, morale: 60, speed: 5, move: 2, range: 2, silhouette: 'choir', accent: '#e8641f', skills: ['fan_the_flame', 'quiet_prayer'] },
  { id: 'ridge_hawk', name: 'Ridge Hawk', hp: 13, atk: 6, acc: 88, eva: 13, armor: 0, morale: 35, speed: 9, move: 5, range: 2, silhouette: 'hawk', accent: '#8a6b3f', skills: ['long_shot'] },
  { id: 'drift_leech', name: 'Drift Leech', hp: 22, atk: 6, acc: 78, eva: 4, armor: 1, morale: 35, speed: 5, move: 3, range: 1, silhouette: 'leech', accent: '#4f8f8a', skills: ['slow_ember'] },
  { id: 'glass_herald', name: 'Glass Herald', hp: 19, atk: 7, acc: 86, eva: 9, armor: 1, morale: 55, speed: 7, move: 4, range: 2, silhouette: 'herald', accent: '#7d6fa8', skills: ['eye_of_the_gale', 'gale_cut'] },
  { id: 'ash_cantor', name: 'Ash Cantor', hp: 21, atk: 6, acc: 82, eva: 6, armor: 1, morale: 60, speed: 5, move: 3, range: 2, silhouette: 'cantor', accent: '#cfae74', skills: ['last_rites', 'ash_veil'] },
  { id: 'line_deserter', name: 'Line Deserter', hp: 18, atk: 7, acc: 84, eva: 8, armor: 1, morale: 30, speed: 7, move: 4, range: 1, silhouette: 'deserter', accent: '#6b5a45', skills: ['ghost_step'] },
];

export const FOE_BY_ID = Object.fromEntries(FOES.map((f) => [f.id, f]));
