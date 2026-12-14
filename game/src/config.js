// Every tuning number, layout box and colour in one place. The game draws on a fixed
// 1280x720 logical stage; the renderer scales that stage to the window, so no rule depends
// on the screen size. All colours are chosen for a bright ash-day palette: pale bone
// terraces, warm ember accents, dark ink for text.

export const STAGE = { width: 1280, height: 720 };

/** Isometric tile geometry, in stage pixels. */
export const ISO = { tileW: 112, tileH: 56, levelH: 28, unitLift: 12 };

/** The board is drawn inside this box; the HUD surrounds it. */
export const BOARD = { x: 206, y: 70, width: 858, height: 534 };

export const RULES = {
  apPerTurn: 2,
  baseStrikeAp: 1,
  moveAp: 1,
  maxHit: 95,
  minHit: 5,
  flankBonus: 4,
  rearBonus: 8,
  heightBonusPerLevel: 5,
  heightPenaltyPerLevel: 4,
  coverPerPoint: 3,
  moraleHitPerTen: 2,
  routMorale: 0,
  fireDamage: 3,
  fuelMax: 3,
  burnDamage: 2,
  pushImpact: 2,
  fallPerLevel: 4,
  chainDamage: 2,
  maxRound: 99,
};

export const PALETTE = {
  skyTop: '#fdf7ec',
  skyBottom: '#f6dcbc',
  haze: '#f2c9a0',
  terraceTop: '#f2e7d3',
  terraceEdge: '#d9c6a8',
  terraceFace: '#c9b394',
  terraceDeep: '#a8947a',
  ink: '#2b2118',
  inkSoft: '#6b5a45',
  paper: '#fffaf0',
  paperEdge: '#e4d6bd',
  ember: '#e8641f',
  emberHot: '#ffb03a',
  fire: '#ff7a24',
  fireHot: '#ffd23f',
  wind: '#3f8fb5',
  line: '#2f6f6a',
  lineSoft: '#9dc9c1',
  foe: '#8d3b3b',
  foeSoft: '#e2b3a8',
  gold: '#b8791c',
  kill: '#a32c1c',
  good: '#3f7a3a',
  shadow: 'rgba(90, 62, 38, 0.22)',
};

export const FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';
export const FONT_MONO = '"Cascadia Mono", "Consolas", monospace';

/** Hex colours for each side and each class silhouette accent. */
export const SIDE_COLOR = { line: '#2f6f6a', foe: '#8d3b3b' };

export const WIND_NAMES = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];

/** Eight wind directions, in grid steps: index 0 is North, clockwise. */
export const WIND_STEPS = [
  [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1],
];

export const SCREENS = {
  title: 'title',
  campaign: 'campaign',
  battle: 'battle',
  camp: 'camp',
  victory: 'victory',
  defeat: 'defeat',
  ledger: 'ledger',
};

export const SHOT_NAMES = ['cover', 'fire', 'campaign', 'victory'];
