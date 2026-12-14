// Twenty medals: the ledger's record of what the line has done, awarded by the campaign
// when a counter passes its mark. Each is a small, checkable condition, so a medal always
// means something that actually happened in a battle.

export const MEDALS = [
  { id: 'first_blood', name: 'First Blood', mark: 1, counter: 'kills', desc: 'Undo your first foe.' },
  { id: 'ten_fallen', name: 'Ten Fallen', mark: 10, counter: 'kills', desc: 'Undo ten foes.' },
  { id: 'fifty_fallen', name: 'Fifty Fallen', mark: 50, counter: 'kills', desc: 'Undo fifty foes.' },
  { id: 'first_page', name: 'First Page', mark: 1, counter: 'wins', desc: 'Win your first battle.' },
  { id: 'five_wins', name: 'Five Wins', mark: 5, counter: 'wins', desc: 'Win five battles.' },
  { id: 'twelve_wins', name: 'Twelve Wins', mark: 12, counter: 'wins', desc: 'Win twelve battles.' },
  { id: 'warden_down', name: 'Warden Down', mark: 1, counter: 'bosses', desc: 'Defeat your first boss.' },
  { id: 'three_crowns', name: 'Three Crowns', mark: 3, counter: 'bosses', desc: 'Defeat three bosses.' },
  { name: 'Pyre Hand', id: 'pyre_hand', mark: 5, counter: 'fireKills', desc: 'Undo five foes with fire.' },
  { id: 'chain_gang', name: 'Chain Gang', mark: 3, counter: 'chainKills', desc: 'Undo three foes with a push chain.' },
  { id: 'perfect_round', name: 'Perfect Round', mark: 1, counter: 'flawless', desc: 'Win a battle with no one fallen.' },
  { id: 'no_miss', name: 'No Miss', mark: 1, counter: 'perfectShots', desc: 'Land every strike in a battle.' },
  { id: 'high_ground', name: 'High Ground', mark: 10, counter: 'heightKills', desc: 'Undo ten foes from higher ground.' },
  { id: 'flank_master', name: 'Flank Master', mark: 10, counter: 'flankKills', desc: 'Undo ten foes from the flank.' },
  { id: 'speed_run', name: 'Speed Run', mark: 5, counter: 'fastWins', desc: 'Win five battles under par.' },
  { id: 'rich_line', name: 'Rich Line', mark: 500, counter: 'shards', desc: 'Bank five hundred shards.' },
  { id: 'collector', name: 'Collector', mark: 10, counter: 'relics', desc: 'Carry ten different relics.' },
  { id: 'runecarver', name: 'Runecarver', mark: 8, counter: 'runes', desc: 'Carve eight different runes.' },
  { id: 'full_roster', name: 'Full Roster', mark: 6, unitCount: 6, desc: 'Field six different classes in one battle.' },
  { id: 'last_page', name: 'Last Page', mark: 24, counter: 'mapsCleared', desc: 'Clear all twenty-four maps.' },
];

export const MEDAL_BY_ID = Object.fromEntries(MEDALS.map((m) => [m.id, m]));
