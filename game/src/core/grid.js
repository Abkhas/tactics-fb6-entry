// The board: a square grid of tiles, each with a height level and a terrain type. Pure
// geometry and pathfinding, no drawing and no browser. Tiles are addressed as {x, y} with
// x growing toward the south-east on screen and y toward the south-west, so the isometric
// projection below is the only place the two spaces meet.

/** Screen centre of a tile's top face, in stage pixels. */
export function isoProject(x, y, level, origin) {
  return {
    sx: origin.x + (x - y) * (origin.tileW / 2),
    sy: origin.y + (x + y) * (origin.tileH / 2) - level * origin.levelH,
  };
}

/** The board's pixel bounds, so the renderer can centre it in its box. */
export function boardBounds(width, height) {
  return { w: (width + height) * 0.5, h: (width + height) * 0.25 };
}

/** Neighbours in the four square directions. */
export const DIRS = [
  { dx: 1, dy: 0 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: 0, dy: -1 },
];

export function key(x, y) {
  return x + ',' + y;
}

export function createBoard(rows) {
  const width = rows.reduce((m, row) => Math.max(m, row.length), 0);
  const tiles = rows.map((row, y) => {
    const line = [];
    for (let x = 0; x < width; x += 1) {
      const c = row[x] ?? '.';
      line.push({ x, y, height: 0, terrain: 'flat' });
    }
    return line;
  });
  return { width, height: rows.length, tiles };
}

/** Height of a tile, or -1 outside the board. */
export function tileHeightAt(board, x, y) {
  if (x < 0 || y < 0 || x >= board.width || y >= board.height) return -1;
  return board.tiles[y][x].height;
}

export function inBounds(board, x, y) {
  return x >= 0 && y >= 0 && x < board.width && y < board.height;
}

export function getTile(board, x, y) {
  return inBounds(board, x, y) ? board.tiles[y][x] : null;
}

/**
 * A tile costs 1 to enter plus 1 per level climbed. `blocked` is a Set of unit-occupied
 * keys (a unit may pass allies if `passAllies` is set, never foes).
 */
export function moveCost(board, from, to, allowClimb = 3) {
  const a = getTile(board, from.x, from.y);
  const b = getTile(board, to.x, to.y);
  if (!a || !b) return Infinity;
  const climb = b.height - a.height;
  if (climb > allowClimb) return Infinity;
  return 1 + Math.max(0, climb);
}

/**
 * Dijkstra over the board for one unit. Returns a Map from tile key to {cost, from} for
 * every tile reachable within `budget`. `occupied` is a Set of keys blocked by units;
 * `blocked` is a Set of keys blocked by terrain rules (walls, water, fire for the unit).
 */
export function reachable(board, start, budget, occupied, blocked, allowClimb = 3) {
  const dist = new Map();
  const startKey = key(start.x, start.y);
  dist.set(startKey, { cost: 0, from: null });
  const frontier = [{ x: start.x, y: start.y, cost: 0 }];
  while (frontier.length > 0) {
    let best = 0;
    for (let i = 1; i < frontier.length; i += 1) if (frontier[i].cost < frontier[best].cost) best = i;
    const current = frontier.splice(best, 1)[0];
    const known = dist.get(key(current.x, current.y));
    if (!known || current.cost > known.cost) continue;
    for (const dir of DIRS) {
      const nx = current.x + dir.dx;
      const ny = current.y + dir.dy;
      if (!inBounds(board, nx, ny)) continue;
      const nk = key(nx, ny);
      if (occupied.has(nk) || blocked.has(nk)) continue;
      const cost = current.cost + moveCost(board, current, { x: nx, y: ny }, allowClimb);
      if (cost > budget) continue;
      const seen = dist.get(nk);
      if (!seen || cost < seen.cost) {
        dist.set(nk, { cost, from: key(current.x, current.y) });
        frontier.push({ x: nx, y: ny, cost });
      }
    }
  }
  dist.delete(startKey);
  return dist;
}

/** The tile path from start to the key `target`, following the Dijkstra parents. */
export function pathTo(reach, start, target) {
  const path = [];
  let cursor = target;
  const startKey = key(start.x, start.y);
  while (cursor && cursor !== startKey) {
    const step = reach.get(cursor);
    if (!step) return [];
    const [x, y] = cursor.split(',').map(Number);
    path.push({ x, y });
    cursor = step.from;
  }
  return path.reverse();
}

/** Chebyshev distance, used for range checks on the square grid. */
export function gridDistance(a, b) {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
}

/** The unit of `units` standing on a tile, or null. */
export function unitAt(units, x, y) {
  for (const u of units) if (u.alive && u.x === x && u.y === y) return u;
  return null;
}

/** Which side of `target` the attacker is on: front, flank or rear, from the target's facing. */
export function attackSide(attacker, target) {
  const dx = attacker.x - target.x;
  const dy = attacker.y - target.y;
  const facing = target.facing ?? 0;
  const dirs = [{ dx: 0, dy: 1 }, { dx: -1, dy: 0 }, { dx: 0, dy: -1 }, { dx: 1, dy: 0 }];
  const f = dirs[((facing % 4) + 4) % 4];
  const dot = dx * f.dx + dy * f.dy;
  const cross = Math.abs(dx * f.dy - dy * f.dx);
  if (dot < 0 && cross === 0) return 'rear';
  if (cross > Math.abs(dot)) return 'flank';
  return 'front';
}

/** The direction from `from` to `to` as one of the four facing indexes (S, W, N, E). */
export function facingToward(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 3 : 1;
  return dy >= 0 ? 0 : 2;
}
