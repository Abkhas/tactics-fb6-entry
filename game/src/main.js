// The game loop and screen flow. One canvas, a state machine over the screens, and the
// input intents from input.js applied to whichever screen is showing. The battle screen
// drives the turn engine: the player's units take orders from the mouse and keys, the foes
// play their own turns, and the round ends when everyone has acted.

import { STAGE, PALETTE, SCREENS, FONT, FONT_MONO } from './config.js';
import { TERRAIN_BY_ID } from './data/terrains.js';
import { MAP_BY_ID, MAPS } from './data/maps.js';
import { CLASS_BY_ID } from './data/classes.js';
import { buildBattle } from './systems/content.js';
import { newCampaign, loadCampaign, saveCampaign, finishBattle, campaignLoadout, currentAct } from './systems/campaign.js';
import { priceBattle } from './systems/ledger.js';
import { drawBoard, boardOrigin } from './ui/render.js';
import { drawHud, hudState } from './ui/hud.js';
import { drawTitle, drawCampaign, drawCamp, drawVictory, drawDefeat } from './ui/screens.js';
import { stagePoint, pickTile, hitButton, shotFromQuery, keyName } from './ui/input.js';
import { coverState, fireState, campaignState, victoryState } from './ui/shots.js';
import { activeUnit, advance, moveTiles, moveUnit, performStrike, performSkill, inRange, checkResult, setTelegraph } from './core/battle.js';
import { takeFoeTurn } from './core/ai.js';
import { key, unitAt } from './core/grid.js';

export function createGame(canvas, options = {}) {
  const ctx = canvas.getContext('2d');
  const game = {
    screen: SCREENS.title,
    campaign: loadCampaign(options.storage),
    battle: null,
    active: null,
    skill: null,
    target: null,
    buttons: drawButtons({ screen: SCREENS.title }),
    hover: null,
    pulse: 0,
    map: null,
    earned: [],
    finished: false,
  };
  fit(canvas);
  window.addEventListener('resize', () => fit(canvas));
  canvas.addEventListener('mousemove', (event) => onMove(game, canvas, event));
  canvas.addEventListener('click', (event) => onClick(game, canvas, event));
  window.addEventListener('keydown', (event) => onKey(game, event));

  const shot = shotFromQuery(window.location.search);
  if (shot) {
    applyShot(game, shot);
    draw(game, ctx);
    return game;
  }
  let last = performance.now();
  let foeTimer = null;
  const frame = (now) => {
    game.pulse = now / 260;
    // Foes think on a short timer so their turns are readable.
    if (game.screen === SCREENS.battle && game.active && game.active.side === 'foe' && !game.finished) {
      if (foeTimer === null) foeTimer = now + 360;
      else if (now >= foeTimer) {
        foeTimer = null;
        takeFoeTurn(game.battle, game.active);
        if (checkResult(game.battle)) finishBattleScreen(game);
        else nextTurn(game);
      }
    }
    draw(game, ctx);
    last = now;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return game;
}

function fit(canvas) {
  const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
  canvas.style.width = Math.round(STAGE.width * scale) + 'px';
  canvas.style.height = Math.round(STAGE.height * scale) + 'px';
}

/** Draw the current screen. */
export function draw(game, ctx) {
  ctx.clearRect(0, 0, STAGE.width, STAGE.height);
  switch (game.screen) {
    case SCREENS.title:
      game.buttons = drawTitle(ctx);
      break;
    case SCREENS.campaign:
      game.buttons = drawCampaign(ctx, game.campaign);
      break;
    case SCREENS.camp:
      game.buttons = drawCamp(ctx, game.campaign);
      break;
    case SCREENS.victory:
      game.buttons = drawVictory(ctx, game.campaign, game.battle, game.map, game.earned);
      break;
    case SCREENS.defeat:
      game.buttons = drawDefeat(ctx, game.campaign);
      break;
    case SCREENS.battle: {
      drawBattleScreen(ctx, game);
      game.buttons = [];
      break;
    }
    default:
      break;
  }
}

function drawBattleScreen(ctx, game) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  grad.addColorStop(0, PALETTE.skyTop);
  grad.addColorStop(1, PALETTE.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  const { origin } = boardOrigin(game.battle.board);
  drawBoard(ctx, game.battle, origin, {
    hover: game.hover,
    activeId: game.active?.id,
    targetId: game.target?.id,
    pulse: game.pulse,
  });
  drawHud(ctx, game.battle, hudState(game.battle, game.active, { skill: game.skill, target: game.target }));
  if (game.finished) {
    ctx.fillStyle = 'rgba(255, 250, 240, 0.86)';
    ctx.fillRect(380, 280, 520, 150);
    ctx.strokeStyle = game.battle.result === 'win' ? PALETTE.good : PALETTE.kill;
    ctx.lineWidth = 3;
    ctx.strokeRect(380, 280, 520, 150);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 30px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText(game.battle.result === 'win' ? 'THE PAGE CLOSES' : 'THE LINE BREAKS', 640, 340);
    ctx.font = '13px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('CLICK TO CONTINUE', 640, 380);
  }
  ctx.textAlign = 'left';
}

function drawButtons(state) {
  return [];
}

/** Start a battle on a map. */
export function startBattle(game, mapId) {
  const map = MAP_BY_ID[mapId];
  if (!map) return;
  game.map = map;
  game.battle = buildBattle(map, {
    terrainById: TERRAIN_BY_ID,
    party: game.campaign.party,
    loadout: campaignLoadout(game.campaign),
    difficulty: game.campaign.difficulty,
    seed: 1 + mapId.length * 17,
  });
  game.screen = SCREENS.battle;
  game.finished = false;
  game.skill = null;
  game.target = null;
  advance(game.battle);
  game.active = activeUnit(game.battle);
  autoFoe(game);
}

/** If the first turn is a foe's, the frame loop plays it; this only clears stale state. */
function autoFoe(game) {
  game.foeTimer = null;
}

function nextTurn(game) {
  if (checkResult(game.battle)) {
    finishBattleScreen(game);
    return;
  }
  advance(game.battle);
  game.active = activeUnit(game.battle);
  game.skill = null;
  game.target = null;
  if (checkResult(game.battle)) finishBattleScreen(game);
}

function finishBattleScreen(game) {
  if (game.finished) return;
  game.finished = true;
  const won = game.battle.result === 'win';
  if (won) {
    game.earned = finishBattle(game.campaign, game.map.id, 'win', game.battle);
    saveCampaign(game.campaign);
  }
}

function onClick(game, canvas, event) {
  const point = stagePoint(canvas, event);
  if (game.screen === SCREENS.battle) {
    if (game.finished) {
      game.screen = game.battle.result === 'win' ? SCREENS.victory : SCREENS.defeat;
      if (game.battle.result !== 'win') saveCampaign(game.campaign);
      return;
    }
    const { origin } = boardOrigin(game.battle.board);
    const tile = pickTile(game.battle.board, origin, point);
    if (!tile) return;
    const clicked = unitAt(game.battle.units, tile.x, tile.y);
    const active = game.active;
    if (!active || active.side !== 'line') return;
    if (game.skill && clicked && clicked.side === 'foe' && inRange(active, clicked, game.skill)) {
      game.target = clicked;
      resolveOrder(game);
      return;
    }
    const reach = moveTiles(game.battle, active);
    if (reach.has(key(tile.x, tile.y))) {
      moveUnit(game.battle, active, key(tile.x, tile.y));
      return;
    }
    if (clicked && clicked.side === 'foe') {
      const strike = active.skills.find((s) => s.kind === 'strike' && inRange(active, clicked, s));
      if (strike && active.ap >= (strike.ap ?? 1)) {
        game.skill = strike;
        game.target = clicked;
        resolveOrder(game);
      }
    }
    return;
  }
  const button = hitButton(game.buttons, point);
  if (!button) return;
  switch (button.action) {
    case 'campaign':
      game.screen = SCREENS.campaign;
      break;
    case 'battle':
      startBattle(game, button.mapId);
      break;
    case 'camp':
      game.screen = SCREENS.camp;
      break;
    case 'toggle': {
      const party = game.campaign.party;
      const at = party.indexOf(button.classId);
      if (at >= 0) {
        if (party.length > 1) party.splice(at, 1);
      } else if (party.length < 6) party.push(button.classId);
      break;
    }
    case 'retry':
      startBattle(game, game.map.id);
      break;
    default:
      break;
  }
}

function onMove(game, canvas, event) {
  const point = stagePoint(canvas, event);
  if (game.screen === SCREENS.battle && game.battle) {
    const { origin } = boardOrigin(game.battle.board);
    const tile = pickTile(game.battle.board, origin, point);
    game.hover = tile ? key(tile.x, tile.y) : null;
  }
}

function onKey(game, event) {
  const name = keyName(event);
  if (game.screen !== SCREENS.battle || !game.active || game.active.side !== 'line' || game.finished) return;
  const active = game.active;
  if (name.startsWith('order')) {
    const index = Number(name.slice(5)) - 1;
    const skill = active.skills[index];
    if (skill && active.ap >= (skill.ap ?? 1)) {
      game.skill = skill;
      game.target = null;
    }
    return;
  }
  if (name === 'enter' || name === 'space') {
    nextTurn(game);
  } else if (name === 'escape') {
    game.skill = null;
    game.target = null;
  }
}

/** Resolve the chosen order on the chosen target, then end the turn if AP runs out. */
function resolveOrder(game) {
  const active = game.active;
  const skill = game.skill;
  const target = game.target;
  if (!active || !skill || !target) return;
  if (skill.kind === 'strike') performStrike(game.battle, active, target, skill);
  else performSkill(game.battle, active, skill, target);
  game.skill = null;
  game.target = null;
  if (checkResult(game.battle)) {
    finishBattleScreen(game);
    return;
  }
  if (active.ap <= 0) nextTurn(game);
}

/** Jump straight to a staged shot, for the screenshots. */
function applyShot(game, shot) {
  if (shot === 'cover') {
    const s = coverState();
    Object.assign(game, s, { screen: SCREENS.battle, finished: false });
  } else if (shot === 'fire') {
    const s = fireState();
    Object.assign(game, s, { screen: SCREENS.battle, finished: false });
  } else if (shot === 'campaign') {
    Object.assign(game, campaignState(), { screen: SCREENS.campaign });
  } else if (shot === 'victory') {
    Object.assign(game, victoryState(), { screen: SCREENS.victory });
  }
}
