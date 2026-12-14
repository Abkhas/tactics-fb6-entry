// The ten bosses of the ash line, one guarding each act's key maps. A boss is a foe with a
// name, a bigger stat line, a silhouette and a telegraph list: each round it announces its
// next move, so the player can plan around it. The Ash Warden is the first.

export const BOSSES = [
  {
    id: 'ash_warden', name: 'Ash Warden', title: 'Keeper of the First Terrace', hp: 46, atk: 9, acc: 84, eva: 6, armor: 3, morale: 70, speed: 5, move: 3, range: 1, silhouette: 'warden', accent: '#8d3b3b',
    skills: ['wardens_wall', 'fire_wall', 'stand_fast'],
    telegraph: [
      { name: 'Cinder Sweep', kind: 'strike', power: 9, range: 2, morale: 6 },
      { name: 'Ember Seal', kind: 'ignite', range: 3 },
      { name: 'Warden\u2019s Toll', kind: 'strike', power: 12, range: 1, push: 1 },
    ],
  },
  {
    id: 'kiln_matriarch', name: 'Kiln Matriarch', title: 'Mother of the Long Oven', hp: 52, atk: 10, acc: 82, eva: 5, armor: 4, morale: 70, speed: 4, move: 3, range: 2, silhouette: 'kiln', accent: '#d3541e',
    skills: ['kiln_burst', 'fire_wall', 'bank_the_coals'],
    telegraph: [
      { name: 'Oven Breath', kind: 'strike', power: 11, range: 2, ignite: true },
      { name: 'Coal Bank', kind: 'mend', heal: 10 },
      { name: 'Kiln Collapse', kind: 'strike', power: 14, range: 1, push: 2 },
    ],
  },
  {
    id: 'thorn_regent', name: 'Thorn Regent', title: 'Crown of the Brake', hp: 44, atk: 9, acc: 86, eva: 10, armor: 2, morale: 65, speed: 7, move: 4, range: 3, silhouette: 'thorn', accent: '#3f7a5a',
    skills: ['pinning_volley', 'talon_mark', 'wind_read'],
    telegraph: [
      { name: 'Briar Volley', kind: 'strike', power: 10, range: 4, morale: 4 },
      { name: 'Root Snare', kind: 'snare', range: 3 },
      { name: 'Regent\u2019s Aim', kind: 'strike', power: 13, range: 3 },
    ],
  },
  {
    id: 'obsidian_prior', name: 'Obsidian Prior', title: 'The Glass Confessor', hp: 50, atk: 10, acc: 84, eva: 7, armor: 5, morale: 70, speed: 5, move: 3, range: 1, silhouette: 'knight', accent: '#8d7f9b',
    skills: ['riposte', 'ember_parry', 'hold_the_step'],
    telegraph: [
      { name: 'Glass Verdict', kind: 'strike', power: 12, range: 1 },
      { name: 'Prior\u2019s Guard', kind: 'ward', armor: 3 },
      { name: 'Shard Storm', kind: 'strike', power: 9, range: 2, push: 1 },
    ],
  },
  {
    id: 'smoke_oracle', name: 'Smoke Oracle', title: 'Voice in the Bank', hp: 42, atk: 9, acc: 88, eva: 11, armor: 2, morale: 65, speed: 7, move: 4, range: 3, silhouette: 'mask', accent: '#70506e',
    skills: ['burn_morale', 'haunt', 'ash_veil'],
    telegraph: [
      { name: 'Choking Word', kind: 'strike', power: 8, range: 3, morale: 10 },
      { name: 'Haunt the Line', kind: 'snare', range: 3 },
      { name: 'Oracle\u2019s Gaze', kind: 'strike', power: 12, range: 2 },
    ],
  },
  {
    id: 'salt_abbot', name: 'Salt Abbot', title: 'The White Vow', hp: 54, atk: 9, acc: 82, eva: 4, armor: 4, morale: 75, speed: 4, move: 3, range: 2, silhouette: 'husk', accent: '#d8c8b4',
    skills: ['drift_mend', 'quiet_prayer', 'smother'],
    telegraph: [
      { name: 'Salt Vow', kind: 'mend', heal: 12 },
      { name: 'Abbot\u2019s Hammer', kind: 'strike', power: 13, range: 1, push: 1 },
      { name: 'White Silence', kind: 'strike', power: 7, range: 3, morale: 12 },
    ],
  },
  {
    id: 'vent_sovereign', name: 'Vent Sovereign', title: 'The Boiling Throne', hp: 58, atk: 11, acc: 84, eva: 8, armor: 3, morale: 70, speed: 6, move: 4, range: 2, silhouette: 'fiend', accent: '#e8641f',
    skills: ['kiln_burst', 'fan_the_flame', 'furnace_stance'],
    telegraph: [
      { name: 'Vent Eruption', kind: 'strike', power: 12, range: 2, ignite: true },
      { name: 'Sovereign Wind', kind: 'gust', spin: 2 },
      { name: 'Boiling Charge', kind: 'strike', power: 15, range: 1, push: 2 },
    ],
  },
  {
    id: 'drift_queen', name: 'Drift Queen', title: 'She Who Waits Downwind', hp: 48, atk: 10, acc: 86, eva: 12, armor: 2, morale: 65, speed: 8, move: 5, range: 2, silhouette: 'cloak', accent: '#4f8f8a',
    skills: ['ghost_step', 'hollow_cut', 'calm_air'],
    telegraph: [
      { name: 'Downwind Cut', kind: 'strike', power: 11, range: 1 },
      { name: 'Queen\u2019s Calm', kind: 'gust', spin: 0 },
      { name: 'Drift Step', kind: 'blink', range: 4 },
    ],
  },
  {
    id: 'ledger_keeper', name: 'Ledger Keeper', title: 'The Last Account', hp: 56, atk: 10, acc: 86, eva: 6, armor: 4, morale: 75, speed: 5, move: 3, range: 2, silhouette: 'ledger', accent: '#b8791c',
    skills: ['balance_due', 'morale_ledger', 'price_order'],
    telegraph: [
      { name: 'Call the Debt', kind: 'strike', power: 12, range: 2, morale: 8 },
      { name: 'Audit', kind: 'rally', morale: 12 },
      { name: 'Final Balance', kind: 'strike', power: 16, range: 1, push: 1 },
    ],
  },
  {
    id: 'ash_sovereign', name: 'Ash Sovereign', title: 'The Line\u2019s Own Shadow', hp: 64, atk: 12, acc: 88, eva: 9, armor: 5, morale: 80, speed: 7, move: 4, range: 2, silhouette: 'sovereign', accent: '#2b2118',
    skills: ['cinder_lash', 'kiln_burst', 'furnace_stance', 'rally'],
    telegraph: [
      { name: 'Sovereign Lash', kind: 'strike', power: 13, range: 2, ignite: true },
      { name: 'Ash Edict', kind: 'ward', armor: 3, eva: 8 },
      { name: 'The Last Terrace', kind: 'strike', power: 18, range: 1, push: 2 },
    ],
  },
];

export const BOSS_BY_ID = Object.fromEntries(BOSSES.map((b) => [b.id, b]));
