// The campaign: which maps the line has cleared, what it carries, and what the ledger
// remembers across battles. Pure data with save/load through the browser's storage, so a
// whole run is one small JSON object and the tests can drive it without a browser.

import { MAPS, MAP_BY_ID } from '../data/maps.js';
import { MEDALS } from '../data/medals.js';
import { RELICS, RELIC_BY_ID } from '../data/relics.js';
import { RUNES } from '../data/runes.js';
import { CLASSES, CLASS_BY_ID } from '../data/classes.js';

const SAVE_KEY = 'ashline_ledger_save_v1';

/** A fresh run: the first map open, the first three classes, nothing won yet. */
export function newCampaign(difficulty = 'flare') {
  return {
    version: 1,
    difficulty,
    cleared: [],
    open: [MAPS[0].id],
    party: CLASSES.slice(0, 3).map((c) => c.id),
    roster: CLASSES.slice(0, 3).map((c) => c.id),
    relics: [],
    runes: [],
    shards: 0,
    medals: [],
    counters: { kills: 0, wins: 0, bosses: 0, fireKills: 0, chainKills: 0, flawless: 0, perfectShots: 0, heightKills: 0, flankKills: 0, fastWins: 0, shardsBanked: 0, relics: 0, runes: 0, mapsCleared: 0 },
    record: {},
  };
}

/** The maps of the current act that are open, in order. */
export function openMaps(campaign) {
  return MAPS.filter((m) => campaign.open.includes(m.id));
}

/** Which act the campaign is in: the act of the first open, uncleared map. */
export function currentAct(campaign) {
  const next = MAPS.find((m) => campaign.open.includes(m.id) && !campaign.cleared.includes(m.id));
  return next ? next.act : 3;
}

/**
 * Record a finished battle. Returns the list of newly earned medal ids. Winning a map
 * opens the next one and pays shards; a first clear pays a class (the roster grows) on
 * every fourth map, a relic on every third, a rune on every second.
 */
export function finishBattle(campaign, mapId, outcome, battle) {
  const earned = [];
  campaign.record[mapId] = { won: outcome === 'win', round: battle?.round ?? 0, kills: battle?.kills ?? 0 };
  if (outcome !== 'win') return earned;
  const first = !campaign.cleared.includes(mapId);
  if (first) {
    campaign.cleared.push(mapId);
    const index = MAPS.findIndex((m) => m.id === mapId);
    const next = MAPS[index + 1];
    if (next && !campaign.open.includes(next.id)) campaign.open.push(next.id);
    campaign.shards += 20 + mapId.length;
    campaign.counters.mapsCleared = campaign.cleared.length;
    if (campaign.cleared.length % 4 === 0) unlockClass(campaign);
    if (campaign.cleared.length % 3 === 0) unlockRelic(campaign);
    if (campaign.cleared.length % 2 === 0) unlockRune(campaign);
  }
  campaign.counters.wins += 1;
  campaign.counters.kills += battle?.kills ?? 0;
  if (MAP_BY_ID[mapId]?.boss) campaign.counters.bosses += 1;
  campaign.relics.forEach((id) => { if (RELIC_BY_ID[id]) campaign.counters.relics = Math.max(campaign.counters.relics, campaign.relics.length); });
  campaign.counters.runes = Math.max(campaign.counters.runes, campaign.runes.length);
  campaign.counters.shardsBanked = campaign.shards;
  for (const medal of MEDALS) {
    if (campaign.medals.includes(medal.id)) continue;
    const have = medal.unitCount ? campaign.roster.length : (campaign.counters[medal.counter] ?? 0);
    if (have >= medal.mark) {
      campaign.medals.push(medal.id);
      earned.push(medal.id);
    }
  }
  return earned;
}

function unlockClass(campaign) {
  const next = CLASSES.find((c) => !campaign.roster.includes(c.id));
  if (next) {
    campaign.roster.push(next.id);
    if (campaign.party.length < 6) campaign.party.push(next.id);
  }
}

function unlockRelic(campaign) {
  const next = RELICS.find((r) => !campaign.relics.includes(r.id));
  if (next) campaign.relics.push(next.id);
}

function unlockRune(campaign) {
  const next = RUNES.find((r) => !campaign.runes.includes(r.id));
  if (next) campaign.runes.push(next.id);
}

/** The loadout a battle is built with, from the campaign's unlocks. */
export function campaignLoadout(campaign) {
  return {
    level: 1 + campaign.cleared.length,
    relics: campaign.relics.slice(-2),
    runes: campaign.runes.length > 0 ? { [CLASSES[0].skills[0]]: campaign.runes[campaign.runes.length - 1] } : {},
  };
}

/** Save the campaign to browser storage, when there is one. */
export function saveCampaign(campaign, storage = globalThis.localStorage) {
  if (!storage) return false;
  storage.setItem(SAVE_KEY, JSON.stringify(campaign));
  return true;
}

/** Load a saved campaign, or a fresh one. */
export function loadCampaign(storage = globalThis.localStorage, difficulty = 'flare') {
  if (!storage) return newCampaign(difficulty);
  const raw = storage.getItem(SAVE_KEY);
  if (!raw) return newCampaign(difficulty);
  try {
    return { ...newCampaign(difficulty), ...JSON.parse(raw) };
  } catch {
    return newCampaign(difficulty);
  }
}
