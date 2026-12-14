// The four staged screenshots, each a real in-game state built by the same code the game
// uses, so what the shots show is what the game does. ?shot=cover|fire|campaign|victory.
// Each setup returns { screen, ...state } for main.js to draw once.

import { MAPS } from '../data/maps.js';
import { TERRAIN_BY_ID } from '../data/terrains.js';
import { buildBattle } from '../systems/content.js';
import { newCampaign, finishBattle } from '../systems/campaign.js';
import { preview, advance, performStrike, moveUnit } from '../core/battle.js';
import { SKILL_BY_ID } from '../data/skills.js';
import { ignite } from '../core/fireline.js';
import { key } from '../core/grid.js';

/** A campaign with the first maps closed, for the campaign and victory shots. */
export function sampleCampaign() {
  const campaign = newCampaign('flare');
  for (const id of ['ledger_opens', 'cinder_ford', 'sootrib_row']) {
    campaign.cleared.push(id);
    if (!campaign.open.includes(id)) campaign.open.push(id);
  }
  const next = MAPS[3];
  if (!campaign.open.includes(next.id)) campaign.open.push(next.id);
  campaign.shards = 312;
  campaign.medals.push('first_blood', 'first_page', 'pyre_hand');
  return campaign;
}

/** The cover: the board of the first map, mid-fight, with the HIT/DMG readout up. */
export function coverState() {
  const map = MAPS[6];
  const battle = buildBattle(map, { terrainById: TERRAIN_BY_ID, party: ['emberwright', 'ashwarden', 'talonwright', 'cinderblade'], seed: 7 });
  const active = battle.units.find((u) => u.side === 'line' && u.classId === 'talonwright') ?? battle.units[0];
  // Staged mid-fight: one terrace up, flanking, morale 60, and the target on 7 HP so the
  // readout is the headline 94% HIT with DMG 9 and KILL.
  active.x = 2; active.y = 0; active.ap = 2; active.morale = 60;
  const target = battle.units.find((u) => u.side === 'foe' && u.alive);
  target.x = 1; target.y = 0; target.hp = 7; target.facing = 2;
  ignite(battle, 5, 4, 3);
  ignite(battle, 2, 3, 2);
  const skill = active.skills.find((s) => s.kind === 'strike');
  return { screen: 'battle', battle, active, skill, target, preview: preview(battle, active, target, skill), campaign: sampleCampaign() };
}

/** The fire combo: a kill by shove into the fire line, with the chain events logged. */
export function fireState() {
  const map = MAPS[6];
  const battle = buildBattle(map, { terrainById: TERRAIN_BY_ID, party: ['emberwright', 'ashwarden', 'ridgecaller', 'hollowmarch'], seed: 11 });
  const active = battle.units.find((u) => u.side === 'line' && u.classId === 'ridgecaller') ?? battle.units[0];
  active.x = 3; active.y = 4; active.ap = 2;
  const target = battle.units.find((u) => u.side === 'foe' && u.alive);
  target.x = 4; target.y = 4; target.hp = 9;
  ignite(battle, 5, 4, 3);
  ignite(battle, 4, 5, 2);
  const skill = active.skills.find((s) => s.push > 0) ?? active.skills[0];
  const result = performStrike(battle, active, target, skill);
  return { screen: 'battle', battle, active, skill, target, preview: null, strikeResult: result, campaign: sampleCampaign() };
}

/** The campaign map with a few pages closed. */
export function campaignState() {
  return { screen: 'campaign', campaign: sampleCampaign() };
}

/** The victory ledger for a won battle. */
export function victoryState() {
  const campaign = sampleCampaign();
  const map = MAPS[3];
  const battle = buildBattle(map, { terrainById: TERRAIN_BY_ID, party: ['emberwright', 'ashwarden', 'talonwright'], seed: 5 });
  for (const foe of battle.units.filter((u) => u.side === 'foe')) {
    foe.alive = false;
    battle.kills += 1;
    battle.shards += 6;
  }
  battle.round = 4;
  battle.result = 'win';
  const earned = finishBattle(campaign, map.id, 'win', battle);
  return { screen: 'victory', campaign, battle, map, earned };
}
