// The victory ledger: the page shown after a battle that prices what happened. Every row
// is read from the finished battle (rounds, kills, shards, medals) with integer
// arithmetic, and a rank is the total against the map's par, so a fast clean win ranks
// highest. No randomness: the same battle always prices the same.

const RANK_CUTS = [
  { rank: 'S', min: 110 },
  { rank: 'A', min: 85 },
  { rank: 'B', min: 60 },
  { rank: 'C', min: 35 },
  { rank: 'D', min: 0 },
];

/** Price a finished battle into the rows of a ledger page. */
export function priceBattle(battle, map) {
  const par = map?.par ?? 4;
  const rounds = Math.max(1, battle.round - 1);
  const kills = battle.kills;
  const lineAlive = battle.units.filter((u) => u.side === 'line' && u.alive).length;
  const lineAll = battle.units.filter((u) => u.side === 'line').length;
  const speedScore = Math.max(0, (par - rounds) * 10 + 20);
  const killScore = kills * 12;
  const shardScore = battle.shards;
  const survival = lineAll > 0 ? Math.round((lineAlive * 20) / lineAll) : 0;
  const total = speedScore + killScore + shardScore + survival;
  const rank = RANK_CUTS.find((c) => total >= c.min).rank;
  return {
    rows: [
      { label: 'Rounds', value: String(rounds), note: `par ${par}` },
      { label: 'Foes undone', value: String(kills), note: '' },
      { label: 'Shards', value: String(battle.shards), note: '' },
      { label: 'Line standing', value: `${lineAlive}/${lineAll}`, note: '' },
      { label: 'Speed', value: String(speedScore), note: 'par-weighted' },
    ],
    total,
    rank,
    flawless: lineAlive === lineAll,
  };
}

/** The run total so far: every cleared map's shards and rank letters. */
export function campaignTotals(campaign) {
  const cleared = campaign.cleared.length;
  const shards = campaign.shards;
  const medals = campaign.medals.length;
  return { cleared, shards, medals };
}

/** One line of the ledger's running summary, for the campaign screen. */
export function summaryLine(campaign) {
  const t = campaignTotals(campaign);
  return `${t.cleared} pages closed \u00b7 ${t.shards} shards \u00b7 ${t.medals} medals`;
}
