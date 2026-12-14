// The board, drawn. Everything is painted on the fixed 1280x720 stage with the 2D canvas
// context: isometric terraces bright as bone in an ash-day light, units as big readable
// silhouettes, the fire line as live flames, and the wind as a broad arrow. The renderer
// reads the battle state and never changes it.

import { BOARD, ISO, PALETTE, SIDE_COLOR, FONT, FONT_MONO, WIND_NAMES } from '../config.js';
import { isoProject, getTile } from '../core/grid.js';

const { tileW, tileH, levelH, unitLift } = ISO;

/** Where a board of this size sits on the stage, and its origin for projection. */
export function boardOrigin(board) {
  // The diamond spans x: origin ± (w-1|h-1)*tileW/2 and y: origin .. origin+(w+h-2)*tileH/2,
  // so the origin that centres it in the board box is computed from those spans.
  const spanX = (board.width + board.height - 2) * (tileW / 2);
  const spanY = (board.width + board.height - 2) * (tileH / 2) + 2 * levelH;
  const origin = {
    x: BOARD.x + BOARD.width / 2 - ((board.width - board.height) * tileW) / 4,
    y: BOARD.y + BOARD.height / 2 - ((board.width + board.height - 2) * tileH) / 4 + levelH,
    tileW,
    tileH,
    levelH,
  };
  return { origin, spanX, spanY };
}

export function tileScreen(origin, x, y, height = 0) {
  return isoProject(x, y, height, origin);
}

function tilePath(ctx, sx, sy, h = tileH) {
  ctx.beginPath();
  ctx.moveTo(sx, sy - h / 2);
  ctx.lineTo(sx + tileW / 2, sy);
  ctx.lineTo(sx, sy + h / 2);
  ctx.lineTo(sx - tileW / 2, sy);
  ctx.closePath();
}

/** Draw the whole board: terrace faces from the back, then tops, then overlays. */
export function drawBoard(ctx, battle, origin, view) {
  const { board, terrain } = battle;
  // Painter's order: back to front.
  for (let sum = 0; sum <= board.width + board.height - 2; sum += 1) {
    for (let x = 0; x < board.width; x += 1) {
      const y = sum - x;
      if (y < 0 || y >= board.height) continue;
      drawTile(ctx, battle, origin, x, y, view);
    }
  }
  drawFire(ctx, battle, origin, view);
  drawUnits(ctx, battle, origin, view);
  if (view?.wind !== false) drawWind(ctx, battle, origin);
}

function drawTile(ctx, battle, origin, x, y, view) {
  const tile = getTile(battle.board, x, y);
  const t = battle.terrain[tile.terrain];
  const { sx, sy } = tileScreen(origin, x, y, tile.height);
  // Terrace face: a wall under a raised top, from this tile's level down to the lower of
  // the neighbours toward the camera (so a terrace reads as a solid step, not a floating
  // slab).
  for (const [dx, dy] of [[0, 1], [1, 0]]) {
    const n = getTile(battle.board, x + dx, y + dy);
    const floorLevel = n ? Math.min(tile.height, n.height) : 0;
    const below = Math.max(0, tile.height - floorLevel);
    for (let level = 0; level < below; level += 1) {
      const fy = sy + level * levelH;
      const shade = 1 - Math.min(0.35, level * 0.08);
      ctx.fillStyle = tint(t.face, shade);
      ctx.beginPath();
      ctx.moveTo(sx - tileW / 2, fy);
      ctx.lineTo(sx, fy + tileH / 2);
      ctx.lineTo(sx + tileW / 2, fy);
      ctx.lineTo(sx + tileW / 2, fy + levelH);
      ctx.lineTo(sx, fy + tileH / 2 + levelH);
      ctx.lineTo(sx - tileW / 2, fy + levelH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(120, 92, 60, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  tilePath(ctx, sx, sy);
  const lift = 1 - Math.min(0.22, tile.height * 0.05);
  ctx.fillStyle = tint(t.top, lift);
  ctx.fill();
  ctx.strokeStyle = 'rgba(150, 120, 86, 0.28)';
  ctx.lineWidth = 1;
  ctx.stroke();
  // Terrain marks: a few glyph-like dots so cover and vents read at a glance.
  if (t.cover > 0) {
    ctx.fillStyle = 'rgba(107, 90, 69, 0.45)';
    for (let i = 0; i < t.cover; i += 1) {
      ctx.beginPath();
      ctx.ellipse(sx - 8 + i * 8, sy - 2, 5, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (t.spread >= 60) {
    ctx.fillStyle = 'rgba(232, 100, 31, 0.5)';
    ctx.beginPath();
    ctx.arc(sx, sy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (t.wet) {
    ctx.fillStyle = 'rgba(63, 143, 181, 0.28)';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 16, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (view?.hover === x + ',' + y && !t.solid) {
    tilePath(ctx, sx, sy);
    ctx.fillStyle = 'rgba(255, 250, 240, 0.45)';
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawFire(ctx, battle, origin, view) {
  const pulse = view?.pulse ?? 0;
  for (const [, fire] of battle.fires) {
    const tile = getTile(battle.board, fire.x, fire.y);
    const { sx, sy } = tileScreen(origin, fire.x, fire.y, tile.height);
    const h = (tileH * 0.9) + fire.fuel * tileH * 0.22 + Math.sin(pulse + fire.x) * 3;
    // The hot ground under the fire: a wide pool of light on the tile.
    const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, tileW * 0.42);
    glow.addColorStop(0, 'rgba(255, 176, 58, 0.55)');
    glow.addColorStop(1, 'rgba(255, 122, 36, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(sx, sy, tileW * 0.42, tileH * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    // Three tongues of flame, the middle one tallest.
    const tongues = [
      [-tileW * 0.16, 0.62, 0.9],
      [0, 1, 1],
      [tileW * 0.15, 0.55, 0.8],
    ];
    for (const [ox, hf, wf] of tongues) {
      const fh = h * hf;
      const fw = tileW * 0.13 * wf;
      const sway = Math.sin(pulse * 1.3 + fire.y + ox) * fw * 0.3;
      const grad = ctx.createLinearGradient(sx + ox, sy - fh, sx + ox, sy);
      grad.addColorStop(0, PALETTE.fireHot);
      grad.addColorStop(1, PALETTE.fire);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sx + ox - fw, sy);
      ctx.quadraticCurveTo(sx + ox - fw * 0.7, sy - fh * 0.55, sx + ox + sway, sy - fh);
      ctx.quadraticCurveTo(sx + ox + fw * 0.8, sy - fh * 0.45, sx + ox + fw, sy);
      ctx.closePath();
      ctx.fill();
    }
    // The hot core and a few sparks rising.
    ctx.fillStyle = 'rgba(255, 236, 160, 0.95)';
    ctx.beginPath();
    ctx.ellipse(sx, sy - 3, tileW * 0.07, tileH * 0.05, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 4; i += 1) {
      const rise = ((pulse * 8 + i * 13) % 22);
      const drift = Math.sin(pulse * 0.7 + i * 2.1) * 6;
      ctx.fillStyle = 'rgba(255, 176, 58, ' + (0.75 - rise / 30) + ')';
      ctx.beginPath();
      ctx.arc(sx + drift + (i - 1.5) * 6, sy - h * 0.55 - rise, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Units in depth order, each with a shadow, a body and its silhouette. */
function drawUnits(ctx, battle, origin, view) {
  const alive = battle.units.filter((u) => u.alive);
  alive.sort((a, b) => a.x + a.y - (b.x + b.y) || a.y - b.y);
  for (const unit of alive) {
    const tile = getTile(battle.board, unit.x, unit.y);
    const { sx, sy } = tileScreen(origin, unit.x, unit.y, tile.height);
    drawUnit(ctx, unit, sx, sy, view, battle);
  }
}

function drawUnit(ctx, unit, sx, sy, view, battle) {
  const color = SIDE_COLOR[unit.side];
  const isActive = view?.activeId === unit.id;
  // Shadow.
  ctx.fillStyle = PALETTE.shadow;
  ctx.beginPath();
  ctx.ellipse(sx, sy + 2, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Active ring.
  if (isActive) {
    ctx.strokeStyle = unit.side === 'line' ? PALETTE.ember : PALETTE.foe;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sx, sy + 2, 20, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Body: a bright standing figure with a cloak, sized against the tile.
  const h = unit.boss ? Math.round(tileW * 0.82) : Math.round(tileW * 0.66);
  const w = unit.boss ? Math.round(tileW * 0.36) : Math.round(tileW * 0.30);
  const bodyGrad = ctx.createLinearGradient(sx, sy - h, sx, sy);
  bodyGrad.addColorStop(0, tint(color, 1.35));
  bodyGrad.addColorStop(1, tint(color, 0.75));
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(sx - w / 2, sy);
  ctx.lineTo(sx - w / 2 + 3, sy - h * 0.62);
  ctx.lineTo(sx, sy - h * 0.75);
  ctx.lineTo(sx + w / 2 - 3, sy - h * 0.62);
  ctx.lineTo(sx + w / 2, sy);
  ctx.closePath();
  ctx.fill();
  // Head.
  ctx.fillStyle = '#fffaf0';
  ctx.beginPath();
  ctx.arc(sx, sy - h * 0.86, unit.boss ? Math.round(tileW * 0.13) : Math.round(tileW * 0.10), 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Silhouette mark: one shape per archetype, readable at small size.
  ctx.fillStyle = color;
  drawMark(ctx, unit, sx, sy, h);
  // HP flag.
  const barW = unit.boss ? Math.round(tileW * 0.66) : Math.round(tileW * 0.52);
  const frac = Math.max(0, unit.hp / unit.maxHp);
  ctx.fillStyle = 'rgba(43, 33, 24, 0.28)';
  ctx.fillRect(sx - barW / 2, sy - h - 14, barW, 5);
  ctx.fillStyle = unit.side === 'line' ? PALETTE.good : PALETTE.foe;
  ctx.fillRect(sx - barW / 2, sy - h - 14, Math.max(2, Math.round(barW * frac)), 5);
  // Telegraph mark on a boss: a warning ring and the named tell above it.
  if (unit.telegraph) {
    ctx.strokeStyle = 'rgba(163, 44, 28, 0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.ellipse(sx, sy + 2, tileW * 0.34, tileH * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    const label = '! ' + unit.telegraph.name;
    ctx.font = 'bold 14px ' + FONT;
    ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width + 16;
    ctx.fillStyle = 'rgba(163, 44, 28, 0.92)';
    ctx.beginPath();
    ctx.roundRect(sx - tw / 2, sy - h - 40, tw, 22, 11);
    ctx.fill();
    ctx.fillStyle = '#fffaf0';
    ctx.fillText(label, sx, sy - h - 25);
  }
  if (view?.targetId === unit.id) {
    ctx.strokeStyle = PALETTE.kill;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, sy - h * 0.5, 26, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawMark(ctx, unit, sx, sy, h) {
  const cy = sy - h * 0.4;
  switch (unit.silhouette ?? (unit.side === 'foe' ? 'thrall' : 'blade')) {
    case 'shield': case 'tower': ctx.fillRect(sx - 6, cy - 6, 12, 14); break;
    case 'bow': case 'kite': ctx.beginPath(); ctx.moveTo(sx, cy - 4); ctx.lineTo(sx + 8, cy + 4); ctx.lineTo(sx, cy + 10); ctx.lineTo(sx - 8, cy + 4); ctx.closePath(); ctx.fill(); break;
    case 'lantern': case 'bell': ctx.beginPath(); ctx.arc(sx, cy + 3, 6, 0, Math.PI * 2); ctx.fill(); break;
    case 'blade': case 'thorn': ctx.fillRect(sx - 2, cy - 8, 4, 16); break;
    case 'mask': case 'cloak': ctx.beginPath(); ctx.moveTo(sx, cy - 6); ctx.lineTo(sx + 7, cy + 8); ctx.lineTo(sx - 7, cy + 8); ctx.closePath(); ctx.fill(); break;
    case 'hound': case 'rat': ctx.beginPath(); ctx.ellipse(sx, cy + 4, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); break;
    case 'brute': ctx.fillRect(sx - 7, cy - 4, 14, 12); break;
    case 'warden': case 'sovereign': ctx.beginPath(); ctx.moveTo(sx - 8, cy + 6); ctx.lineTo(sx, cy - 8); ctx.lineTo(sx + 8, cy + 6); ctx.closePath(); ctx.fill(); break;
    case 'ledger': ctx.fillRect(sx - 6, cy - 4, 12, 12); ctx.fillStyle = '#fffaf0'; ctx.fillRect(sx - 3, cy - 1, 6, 2); break;
    default: ctx.beginPath(); ctx.arc(sx, cy + 3, 5, 0, Math.PI * 2); ctx.fill(); break;
  }
}

function drawWind(ctx, battle, origin) {
  const step = battle.windStep;
  const cx = BOARD.x + BOARD.width - 86;
  const cy = BOARD.y + 54;
  ctx.save();
  ctx.translate(cx, cy);
  const angle = Math.atan2(step[1], step[0]);
  ctx.rotate(angle + Math.PI / 2);
  ctx.fillStyle = 'rgba(63, 143, 181, 0.85)';
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.lineTo(12, 6);
  ctx.lineTo(4, 2);
  ctx.lineTo(4, 26);
  ctx.lineTo(-4, 26);
  ctx.lineTo(-4, 2);
  ctx.lineTo(-12, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '12px ' + FONT_MONO;
  ctx.textAlign = 'center';
  ctx.fillText('WIND ' + WIND_NAMES[battle.windIndex % 8].toUpperCase(), cx, cy + 44);
  ctx.fillStyle = PALETTE.wind;
  for (let i = 0; i < 3; i += 1) {
    const off = ((battle.round * 8 + i * 26) % 90);
    ctx.beginPath();
    ctx.moveTo(BOARD.x + 30 + off, BOARD.y + 40 + i * 12);
    ctx.lineTo(BOARD.x + 54 + off, BOARD.y + 40 + i * 12);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(63, 143, 181, ' + (0.5 - i * 0.12) + ')';
    ctx.stroke();
  }
}

/** Lighten (factor > 1) or darken (factor < 1) a hex colour. */
export function tint(hex, factor) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * factor));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * factor));
  const b = Math.min(255, Math.round((n & 255) * factor));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
