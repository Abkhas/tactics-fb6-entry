// The screens that are not the battle: the title page, the campaign map, the camp, the
// victory ledger and the defeat page. Each draws on the same stage and returns the click
// targets it drew, so input.js can hit-test them without duplicating any layout.

import { FONT, FONT_MONO, PALETTE, STAGE } from '../config.js';
import { ACTS, DIFFICULTIES } from '../data/acts.js';
import { MAPS } from '../data/maps.js';
import { MEDALS } from '../data/medals.js';
import { RELICS } from '../data/relics.js';
import { CLASSES } from '../data/classes.js';
import { priceBattle, summaryLine } from '../systems/ledger.js';
import { roundRect } from './hud.js';
import { drawBoard, boardOrigin } from './render.js';

function backdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  grad.addColorStop(0, PALETTE.skyTop);
  grad.addColorStop(1, PALETTE.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  // A few ash flakes and terrace bands.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 197) % STAGE.width;
    const y = (i * 83) % STAGE.height;
    ctx.beginPath();
    ctx.arc(x, y, 1 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(217, 198, 168, 0.35)';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(260, 500);
  ctx.lineTo(520, 560);
  ctx.lineTo(820, 490);
  ctx.lineTo(1120, 555);
  ctx.lineTo(1280, 520);
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
}

function button(ctx, x, y, w, h, label, opts = {}) {
  ctx.fillStyle = opts.primary ? PALETTE.ember : 'rgba(255, 250, 240, 0.9)';
  roundRect(ctx, x, y, w, h, 8);
  ctx.fill();
  ctx.strokeStyle = opts.primary ? PALETTE.ember : PALETTE.paperEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = opts.primary ? '#fffaf0' : PALETTE.ink;
  ctx.font = 'bold 15px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + 5);
  return { x, y, w, h, action: opts.action };
}

/** The title page. */
export function drawTitle(ctx) {
  backdrop(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 64px ' + FONT;
  ctx.fillText('ASHLINE LEDGER', 640, 220);
  ctx.font = 'bold 18px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.ember;
  ctx.fillText('A TURN-BASED TACTICS GAME OF ASH, WIND AND HEIGHT', 640, 258);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '15px ' + FONT;
  ctx.fillText('Cut the fire line. Burn the morale. Shove them off the terrace.', 640, 300);
  ctx.fillText('Fourteen classes, twenty-four maps, ten bosses, one ledger.', 640, 324);
  // A small terrace motif.
  for (let i = 0; i < 4; i += 1) {
    const w = 300 - i * 60;
    const y = 380 + i * 26;
    ctx.fillStyle = i % 2 ? PALETTE.terraceFace : PALETTE.terraceTop;
    ctx.beginPath();
    ctx.moveTo(640 - w / 2, y);
    ctx.lineTo(640, y - 38);
    ctx.lineTo(640 + w / 2, y);
    ctx.lineTo(640, y + 38);
    ctx.closePath();
    ctx.fill();
  }
  const buttons = [button(ctx, 520, 540, 200, 46, 'BEGIN THE LEDGER', { primary: true, action: 'campaign' })];
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '12px ' + FONT_MONO;
  ctx.textAlign = 'center';
  ctx.fillText('MOVE WITH THE MOUSE \u00b7 ORDERS WITH 1\u20134 \u00b7 END TURN WITH ENTER', 640, 632);
  return buttons;
}

/** The campaign map: acts down the page, open maps as cards. */
export function drawCampaign(ctx, campaign) {
  backdrop(ctx);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 30px ' + FONT;
  ctx.fillText('THE CAMPAIGN', 48, 64);
  ctx.font = '13px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText(summaryLine(campaign).toUpperCase() + ' \u00b7 ' + DIFFICULTIES.find((d) => d.id === campaign.difficulty)?.name.toUpperCase(), 48, 88);
  const buttons = [];
  ACTS.forEach((act, ai) => {
    const y = 120 + ai * 178;
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 17px ' + FONT;
    ctx.fillText('ACT ' + act.id + ' \u2014 ' + act.name.toUpperCase(), 48, y + 18);
    ctx.font = '12px ' + FONT;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(act.tagline, 48, y + 36);
    const maps = MAPS.filter((m) => m.act === act.id);
    maps.forEach((map, mi) => {
      const x = 48 + mi * 148;
      const cy = y + 50;
      const open = campaign.open.includes(map.id);
      const cleared = campaign.cleared.includes(map.id);
      ctx.fillStyle = open ? 'rgba(255, 250, 240, 0.95)' : 'rgba(255, 250, 240, 0.4)';
      roundRect(ctx, x, cy, 136, 92, 8);
      ctx.fill();
      ctx.strokeStyle = cleared ? PALETTE.good : open ? (map.boss ? PALETTE.kill : PALETTE.ember) : PALETTE.paperEdge;
      ctx.lineWidth = open ? 2 : 1;
      ctx.stroke();
      ctx.fillStyle = open ? PALETTE.ink : 'rgba(43,33,24,0.35)';
      ctx.font = 'bold 11px ' + FONT;
      ctx.font = map.name.length > 16 ? 'bold 10px ' + FONT : 'bold 11px ' + FONT;
      ctx.fillText(clip(map.name, 20), x + 8, cy + 20);
      ctx.font = '10px ' + FONT_MONO;
      ctx.fillStyle = open ? PALETTE.inkSoft : 'rgba(43,33,24,0.3)';
      ctx.fillText('par ' + map.par + ' \u00b7 wind ' + map.wind, x + 8, cy + 36);
      if (map.boss) {
        ctx.fillStyle = open ? PALETTE.kill : 'rgba(163,44,28,0.3)';
        ctx.fillText('BOSS', x + 8, cy + 52);
      }
      if (cleared) {
        ctx.fillStyle = PALETTE.good;
        ctx.font = 'bold 11px ' + FONT_MONO;
        ctx.fillText('CLOSED', x + 8, cy + 70);
      } else if (open) {
        ctx.fillStyle = PALETTE.ember;
        ctx.font = 'bold 11px ' + FONT_MONO;
        ctx.fillText('OPEN \u00bb', x + 8, cy + 70);
        buttons.push({ x, y: cy, w: 136, h: 92, action: 'battle', mapId: map.id });
      }
    });
  });
  // Party strip and camp button.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 14px ' + FONT;
  ctx.fillText('YOUR LINE', 48, 680);
  campaign.party.forEach((id, i) => {
    const cls = CLASSES.find((c) => c.id === id);
    if (!cls) return;
    ctx.fillStyle = 'rgba(255, 250, 240, 0.9)';
    roundRect(ctx, 140 + i * 130, 660, 118, 36, 6);
    ctx.fill();
    ctx.strokeStyle = PALETTE.paperEdge;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '11px ' + FONT;
    ctx.fillText(cls.name, 150 + i * 130, 676);
    ctx.font = '9px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(cls.role, 150 + i * 130, 689);
  });
  buttons.push(button(ctx, 1040, 660, 192, 40, 'CAMP', { action: 'camp' }));
  buttons.push(button(ctx, 1040, 704, 192, 0, '', { action: 'none' }));
  buttons.pop();
  return buttons;
}

/** The camp: the roster, relics and runes the line has gathered. */
export function drawCamp(ctx, campaign) {
  backdrop(ctx);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 30px ' + FONT;
  ctx.fillText('CAMP', 48, 64);
  ctx.font = '13px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText('REST HERE. THE LEDGER WAITS.', 48, 88);
  const buttons = [];
  // Roster.
  ctx.fillStyle = PALETTE.line;
  ctx.font = 'bold 13px ' + FONT_MONO;
  ctx.fillText('ROSTER \u2014 ' + campaign.roster.length + '/' + CLASSES.length, 48, 126);
  campaign.roster.forEach((id, i) => {
    const cls = CLASSES.find((c) => c.id === id);
    const x = 48 + (i % 7) * 172;
    const y = 144 + Math.floor(i / 7) * 96;
    const inParty = campaign.party.includes(id);
    ctx.fillStyle = 'rgba(255, 250, 240, ' + (inParty ? 0.95 : 0.5) + ')';
    roundRect(ctx, x, y, 158, 82, 8);
    ctx.fill();
    ctx.strokeStyle = inParty ? PALETTE.ember : PALETTE.paperEdge;
    ctx.lineWidth = inParty ? 2 : 1;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 12px ' + FONT;
    ctx.fillText(cls.name, x + 10, y + 20);
    ctx.font = '10px ' + FONT_MONO;
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.fillText(cls.role + ' \u00b7 hp ' + cls.hp, x + 10, y + 36);
    ctx.fillText('atk ' + cls.atk + ' \u00b7 acc ' + cls.acc, x + 10, y + 50);
    ctx.fillText(inParty ? 'IN THE LINE' : 'RESERVE', x + 10, y + 68);
    buttons.push({ x, y, w: 158, h: 82, action: 'toggle', classId: id });
  });
  // Relics and runes.
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 13px ' + FONT_MONO;
  ctx.fillText('RELICS \u2014 ' + campaign.relics.length + '/' + RELICS.length, 48, 400);
  ctx.font = '11px ' + FONT;
  ctx.fillStyle = PALETTE.inkSoft;
  campaign.relics.slice(-12).forEach((id, i) => {
    const relic = RELICS.find((r) => r.id === id);
    if (!relic) return;
    ctx.fillText(relic.name, 48 + (i % 4) * 240, 422 + Math.floor(i / 4) * 18);
  });
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 13px ' + FONT_MONO;
  ctx.fillText('RUNES \u2014 ' + campaign.runes.length, 48, 500);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '11px ' + FONT;
  campaign.runes.slice(-8).forEach((id, i) => {
    ctx.fillText(id.replace('rune_', ''), 48 + (i % 8) * 120, 522);
  });
  // Medals.
  ctx.fillStyle = PALETTE.line;
  ctx.font = 'bold 13px ' + FONT_MONO;
  ctx.fillText('MEDALS \u2014 ' + campaign.medals.length + '/' + MEDALS.length, 48, 570);
  MEDALS.forEach((medal, i) => {
    const have = campaign.medals.includes(medal.id);
    ctx.fillStyle = have ? PALETTE.gold : 'rgba(107, 90, 69, 0.3)';
    ctx.beginPath();
    ctx.arc(64 + (i % 10) * 120, 594 + Math.floor(i / 10) * 34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = have ? PALETTE.ink : 'rgba(107, 90, 69, 0.4)';
    ctx.font = '10px ' + FONT;
    ctx.fillText(clip(medal.name, 14), 76 + (i % 10) * 120, 598 + Math.floor(i / 10) * 34);
  });
  buttons.push(button(ctx, 1040, 660, 192, 40, 'BACK TO MAP', { action: 'campaign' }));
  return buttons;
}

/** The victory ledger: the priced page after a win. */
export function drawVictory(ctx, campaign, battle, map, earned) {
  backdrop(ctx);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 34px ' + FONT;
  ctx.fillText('THE PAGE CLOSES', 64, 78);
  ctx.font = '13px ' + FONT_MONO;
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.fillText((map?.name ?? 'BATTLE').toUpperCase() + ' \u00b7 CLOSED IN THE LEDGER', 64, 102);
  const priced = priceBattle(battle, map);
  // Ledger sheet.
  ctx.fillStyle = 'rgba(255, 250, 240, 0.95)';
  roundRect(ctx, 64, 130, 560, 420, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.paperEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 16px ' + FONT_MONO;
  ctx.fillText('ENTRY', 96, 168);
  ctx.textAlign = 'right';
  ctx.fillText('VALUE', 592, 168);
  ctx.textAlign = 'left';
  ctx.strokeStyle = PALETTE.paperEdge;
  ctx.beginPath();
  ctx.moveTo(96, 180);
  ctx.lineTo(592, 180);
  ctx.stroke();
  priced.rows.forEach((row, i) => {
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '13px ' + FONT;
    ctx.fillText(row.label, 96, 210 + i * 30);
    ctx.fillStyle = PALETTE.inkSoft;
    ctx.font = '11px ' + FONT_MONO;
    ctx.fillText(row.note, 280, 210 + i * 30);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 14px ' + FONT_MONO;
    ctx.fillText(row.value, 592, 210 + i * 30);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = PALETTE.paperEdge;
  ctx.beginPath();
  ctx.moveTo(96, 372);
  ctx.lineTo(592, 372);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 14px ' + FONT_MONO;
  ctx.fillText('TOTAL', 96, 398);
  ctx.textAlign = 'right';
  ctx.fillText(String(priced.total), 592, 398);
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.ember;
  ctx.font = 'bold 28px ' + FONT_MONO;
  ctx.fillText('RANK ' + priced.rank, 96, 448);
  if (priced.flawless) {
    ctx.fillStyle = PALETTE.good;
    ctx.font = 'bold 14px ' + FONT_MONO;
    ctx.fillText('FLAWLESS \u2014 THE LINE STOOD', 96, 478);
  }
  if (earned && earned.length > 0) {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 13px ' + FONT;
    ctx.fillText('NEW MEDALS', 96, 510);
    ctx.font = '12px ' + FONT;
    ctx.fillStyle = PALETTE.inkSoft;
    earned.slice(0, 3).forEach((id, i) => {
      const medal = MEDALS.find((m) => m.id === id);
      if (medal) ctx.fillText(medal.name, 96, 528 + i * 16);
    });
  }
  // The board on the right: what the page was written on.
  if (battle) {
    ctx.save();
    ctx.translate(704, 176);
    ctx.scale(0.66, 0.66);
    drawBoard(ctx, battle, boardOrigin(battle.board).origin, { pulse: 0, wind: false });
    ctx.restore();
  }
  return [button(ctx, 900, 640, 220, 46, 'BACK TO THE MAP', { primary: true, action: 'campaign' })];
}

/** The defeat page. */
export function drawDefeat(ctx, campaign) {
  backdrop(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.kill;
  ctx.font = 'bold 48px ' + FONT;
  ctx.fillText('THE LINE BREAKS', 640, 260);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '16px ' + FONT;
  ctx.fillText('The ledger keeps the page open. Try it again.', 640, 300);
  return [button(ctx, 520, 380, 200, 46, 'TRY AGAIN', { primary: true, action: 'retry' }), button(ctx, 740, 380, 200, 46, 'THE MAP', { action: 'campaign' })];
}

function clip(text, max) {
  return text.length > max ? text.slice(0, max - 1) + '\u2026' : text;
}
