// The HUD around the board: the line roster and the foe roster on the left and right, the
// active unit's readout and orders panel, the hit preview with its full breakdown, the
// wind reading and the battle log. Every number here is read from the same engine
// functions the actions use, so the HUD cannot show something the battle will not do.

import { BOARD, FONT, FONT_MONO, PALETTE, SIDE_COLOR, WIND_NAMES, RULES } from '../config.js';
import { preview, inRange } from '../core/battle.js';

const PANEL = { x: 16, y: 74, width: 186, height: 560 };
const RIGHT = { x: 1078, y: 74, width: 186, height: 560 };
const BOTTOM = { x: 214, y: 606, width: 842, height: 90 };

function panel(ctx, box, fill = 'rgba(255, 250, 240, 0.82)', edge = PALETTE.paperEdge) {
  ctx.fillStyle = fill;
  roundRect(ctx, box.x, box.y, box.width, box.height, 10);
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/** Draw the whole HUD for a battle. `ui` carries the active unit, selection and preview. */
export function drawHud(ctx, battle, ui) {
  drawTopBar(ctx, battle);
  drawRoster(ctx, battle, ui);
  drawOrders(ctx, battle, ui);
  drawBottom(ctx, battle, ui);
}

function drawTopBar(ctx, battle) {
  ctx.fillStyle = 'rgba(255, 250, 240, 0.92)';
  ctx.fillRect(0, 0, 1280, 60);
  ctx.strokeStyle = PALETTE.paperEdge;
  ctx.beginPath();
  ctx.moveTo(0, 60); ctx.lineTo(1280, 60);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px ' + FONT;
  ctx.textAlign = 'left';
  ctx.fillText('ASHLINE LEDGER', 20, 28);
  ctx.font = '12px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText((battle.content?.map?.name ?? 'Battle').toUpperCase(), 20, 46);
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('ROUND ' + battle.round, 640, 32);
  ctx.font = '12px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  const obj = battle.objective.kind === 'survive' ? 'Hold ' + battle.objective.rounds + ' rounds' : 'Rout the foes';
  ctx.fillText(obj + ' \u00b7 WIND ' + WIND_NAMES[battle.windIndex % 8], 640, 50);
  ctx.textAlign = 'right';
  ctx.font = 'bold 18px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(battle.shards + ' \u2726', 1264, 32);
  ctx.font = '12px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('SHARDS', 1264, 50);
}

function drawRoster(ctx, battle, ui) {
  panel(ctx, PANEL);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.line;
  ctx.font = 'bold 12px ' + FONT_MONO;
  ctx.fillText('THE LINE', PANEL.x + 12, PANEL.y + 22);
  const line = battle.units.filter((u) => u.side === 'line');
  line.forEach((u, i) => {
    const y = PANEL.y + 44 + i * 50;
    const active = ui.active?.id === u.id;
    if (active) {
      ctx.fillStyle = 'rgba(232, 100, 31, 0.12)';
      roundRect(ctx, PANEL.x + 8, y - 16, PANEL.width - 16, 46, 6);
      ctx.fill();
    }
    ctx.fillStyle = u.alive ? PALETTE.ink : 'rgba(43,33,24,0.35)';
    ctx.font = 'bold 13px ' + FONT;
    ctx.fillText(u.name, PANEL.x + 14, y);
    hpBar(ctx, PANEL.x + 14, y + 7, 118, u.hp / u.maxHp, u.side);
    ctx.font = '11px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(u.alive ? u.hp + '/' + u.maxHp : 'fallen', PANEL.x + 136, y + 14);
    moralePips(ctx, PANEL.x + 14, y + 22, u.morale);
  });

  panel(ctx, RIGHT);
  ctx.fillStyle = PALETTE.foe;
  ctx.font = 'bold 12px ' + FONT_MONO;
  ctx.fillText('THE ASH HOLDS', RIGHT.x + 12, RIGHT.y + 22);
  const foes = battle.units.filter((u) => u.side === 'foe');
  foes.forEach((u, i) => {
    if (i > 7) return;
    const y = RIGHT.y + 44 + i * 44;
    ctx.fillStyle = u.alive ? PALETTE.ink : 'rgba(43,33,24,0.35)';
    ctx.font = 'bold 12px ' + FONT;
    ctx.fillText(clip(u.name, 16), RIGHT.x + 14, y);
    hpBar(ctx, RIGHT.x + 14, y + 7, 118, u.alive ? u.hp / u.maxHp : 0, u.side);
    ctx.font = '11px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(u.alive ? u.hp + '/' + u.maxHp : 'undone', RIGHT.x + 136, y + 14);
  });
  if (foes.length > 8) {
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '11px ' + FONT_MONO;
    ctx.fillText('+' + (foes.length - 8) + ' more', RIGHT.x + 14, RIGHT.y + 44 + 8 * 44);
  }
  // Boss footer: its telegraph, in the Ash Warden's own words.
  const boss = foes.find((u) => u.alive && u.boss);
  if (boss && boss.telegraph) {
    ctx.fillStyle = 'rgba(163, 44, 28, 0.1)';
    roundRect(ctx, RIGHT.x + 8, RIGHT.y + RIGHT.height - 92, RIGHT.width - 16, 82, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.kill;
    ctx.stroke();
    ctx.fillStyle = PALETTE.kill;
    ctx.font = 'bold 11px ' + FONT_MONO;
    ctx.fillText('BOSS TELL', RIGHT.x + 16, RIGHT.y + RIGHT.height - 72);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 13px ' + FONT;
    ctx.fillText(boss.telegraph.name, RIGHT.x + 16, RIGHT.y + RIGHT.height - 54);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '11px ' + FONT;
    ctx.fillText('strikes next round', RIGHT.x + 16, RIGHT.y + RIGHT.height - 38);
    ctx.fillText('power ' + (boss.telegraph.power ?? '\u2014') + ' \u00b7 range ' + (boss.telegraph.range ?? '\u2014'), RIGHT.x + 16, RIGHT.y + RIGHT.height - 22);
  }
}

function hpBar(ctx, x, y, w, frac, side) {
  ctx.fillStyle = 'rgba(43, 33, 24, 0.16)';
  roundRect(ctx, x, y, w, 6, 3);
  ctx.fill();
  ctx.fillStyle = side === 'line' ? PALETTE.good : PALETTE.foe;
  if (frac > 0) {
    roundRect(ctx, x, y, Math.max(3, w * Math.max(0, Math.min(1, frac))), 6, 3);
    ctx.fill();
  }
}

function moralePips(ctx, x, y, morale) {
  const full = Math.round(morale / 20);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = i < full ? PALETTE.gold : 'rgba(184, 121, 28, 0.22)';
    ctx.beginPath();
    ctx.arc(x + i * 9 + 3, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOrders(ctx, battle, ui) {
  const unit = ui.active;
  panel(ctx, BOTTOM);
  if (!unit) return;
  const isLine = unit.side === 'line';
  ctx.textAlign = 'left';
  ctx.fillStyle = isLine ? PALETTE.line : PALETTE.foe;
  ctx.font = 'bold 15px ' + FONT;
  ctx.fillText(unit.name.toUpperCase() + (isLine ? '' : ' \u2014 FOE TURN'), BOTTOM.x + 14, BOTTOM.y + 24);
  ctx.font = '11px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('AP ' + unit.ap + '/' + unit.maxAp + '  \u00b7  HP ' + unit.hp + '/' + unit.maxHp + '  \u00b7  MORALE ' + unit.morale, BOTTOM.x + 14, BOTTOM.y + 42);
  // Orders: each skill as a small priced card.
  const skills = unit.skills.slice(0, 4);
  skills.forEach((skill, i) => {
    const x = BOTTOM.x + 14 + i * 150;
    const y = BOTTOM.y + 52;
    const selected = ui.skill?.id === skill.id;
    const affordable = unit.ap >= (skill.ap ?? 1);
    ctx.fillStyle = selected ? 'rgba(232, 100, 31, 0.16)' : 'rgba(255, 250, 240, 0.9)';
    roundRect(ctx, x, y, 140, 30, 6);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.ember : affordable ? PALETTE.paperEdge : 'rgba(43,33,24,0.2)';
    ctx.lineWidth = selected ? 2 : 1;
    ctx.stroke();
    ctx.fillStyle = affordable ? PALETTE.ink : 'rgba(43,33,24,0.4)';
    ctx.font = 'bold 11px ' + FONT;
    ctx.fillText(clip(skill.name, 17), x + 8, y + 13);
    ctx.font = '10px ' + FONT_MONO;
    ctx.fillStyle = affordable ? PALETTE.inkSoft : 'rgba(43,33,24,0.35)';
    ctx.fillText((skill.ap ?? 1) + ' AP \u00b7 ' + skill.kind.toUpperCase(), x + 8, y + 25);
  });
  // Preview of the selected target: the headline HIT, its terms, DMG and KILL.
  if (ui.preview) {
    const p = ui.preview;
    const x = BOTTOM.x + 660;
    const y = BOTTOM.y + 16;
    ctx.fillStyle = 'rgba(43, 33, 24, 0.06)';
    roundRect(ctx, x, y, 168, 62, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 26px ' + FONT_MONO;
    ctx.fillText(p.hit + '%', x + 12, y + 30);
    ctx.font = '11px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText('HIT', x + 12, y + 46);
    ctx.fillStyle = PALETTE.kill;
    ctx.font = 'bold 14px ' + FONT_MONO;
    ctx.fillText(p.kill ? 'DMG ' + p.damage + ' \u00b7 KILL' : 'DMG ' + p.damage, x + 70, y + 30);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '10px ' + FONT_MONO;
    ctx.fillText(p.terms.map((t) => t.label + (t.value > 0 ? '+' : '') + t.value).join(' '), x + 70, y + 46);
    ctx.fillText(sideWord(p.side) + (p.height > 0 ? ' \u00b7 HIGH ' + p.height : p.height < 0 ? ' \u00b7 LOW ' + -p.height : ''), x + 70, y + 58);
  }
}

function sideWord(side) {
  return side === 'rear' ? 'REAR' : side === 'flank' ? 'FLANK' : 'FRONT';
}

function drawBottom(ctx, battle, ui) {
  // The log, last three entries, under the top bar on the board's left.
  ctx.textAlign = 'left';
  const entries = battle.log.slice(-3);
  entries.forEach((entry, i) => {
    ctx.fillStyle = 'rgba(255, 250, 240, ' + (0.5 + i * 0.15) + ')';
    roundRect(ctx, 214, 76 + i * 22, 520, 20, 4);
    ctx.fill();
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '11px ' + FONT;
    ctx.fillText(clip(entry.text, 74), 222, 90 + i * 22);
  });
  // Help line.
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '11px ' + FONT_MONO;
  ctx.textAlign = 'right';
  ctx.fillText('CLICK MOVE \u00b7 1-4 ORDER \u00b7 CLICK TARGET \u00b7 ENTER END TURN', 1264, 712);
}

function clip(text, max) {
  return text.length > max ? text.slice(0, max - 1) + '\u2026' : text;
}

/** Everything the HUD needs to preview a strike: the active unit and the hovered target. */
export function hudState(battle, active, selection) {
  const state = { active, skill: selection.skill, preview: null, targetId: null };
  if (active && selection.skill && selection.target) {
    const target = selection.target;
    if (inRange(active, target, selection.skill)) {
      state.preview = preview(battle, active, target, selection.skill);
      state.targetId = target.id;
    }
  }
  return state;
}

export const HUD_BOXES = { PANEL, RIGHT, BOTTOM, BOARD, RULES };
