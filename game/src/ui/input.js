// Mouse and key input, turned into game intents. The input layer only maps events to
// actions: which tile was clicked, which order key was pressed, which button target was
// hit. main.js decides what each intent means for the current screen.

import { BOARD, ISO, STAGE, SHOT_NAMES } from '../config.js';
import { boardOrigin, tileScreen } from './render.js';

/** Canvas-space mouse coordinates from a DOM event, scaled to the logical stage. */
export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE.width,
    y: ((event.clientY - rect.top) / rect.height) * STAGE.height,
  };
}

/**
 * The board tile under a stage point, or null. Inverse of the isometric projection: the
 * screen point is un-rotated into grid space, then the tile is the floor of that, and the
 * height is read back to check the click really landed on the top face.
 */
export function pickTile(board, origin, point) {
  const dx = (point.x - origin.x) / (ISO.tileW / 2);
  const dy = (point.y - origin.y) / (ISO.tileH / 2);
  const gx = (dx + dy) / 2;
  const gy = (dy - dx) / 2;
  const x = Math.floor(gx + 0.5);
  const y = Math.floor(gy + 0.5);
  if (x < 0 || y < 0 || x >= board.width || y >= board.height) return null;
  const tile = board.tiles[y][x];
  const projected = tileScreen(origin, x, y, tile.height);
  const halfW = ISO.tileW / 2;
  const halfH = ISO.tileH / 2;
  const px = Math.abs(point.x - projected.sx) / halfW;
  const py = Math.abs(point.y - projected.sy) / halfH;
  if (px + py > 1.15) return null;
  return { x, y };
}

/** Whether a point hits a drawn button target. */
export function hitButton(buttons, point) {
  for (const b of buttons) {
    if (point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h) return b;
  }
  return null;
}

/** The shot requested by the page's query string, e.g. ?shot=cover, or null. */
export function shotFromQuery(search) {
  const params = new URLSearchParams(search);
  const shot = params.get('shot');
  return SHOT_NAMES.includes(shot) ? shot : null;
}

/** A readable key name for the order keys and the turn keys. */
export function keyName(event) {
  if (event.key === 'Enter') return 'enter';
  if (event.key === ' ') return 'space';
  if (event.key === 'Escape') return 'escape';
  if (/^[1-4]$/.test(event.key)) return 'order' + event.key;
  return event.key.toLowerCase();
}

export const BOARD_BOX = BOARD;
