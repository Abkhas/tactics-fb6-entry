// The eighteen kinds of ground on the ash terraces. Each names how it reads on the board,
// what it does to a fight (cover, spread, fuel, wetness, solidity) and the colours the
// renderer uses for its top face and its terrace wall.

export const TERRAINS = [
  { id: 'flat', name: 'Ash Flat', glyph: '.', cover: 0, spread: 30, fuel: 1, wet: false, solid: false, top: '#f2e7d3', face: '#c9b394', desc: 'Open ash. Fire crosses it easily.' },
  { id: 'terrace', name: 'Terrace', glyph: 'T', cover: 1, spread: 25, fuel: 1, wet: false, solid: false, top: '#ecdfc6', face: '#bfa887', desc: 'A raised step: cover and height.' },
  { id: 'ember_vent', name: 'Ember Vent', glyph: 'e', cover: 0, spread: 80, fuel: 3, wet: false, solid: false, top: '#f6c9a0', face: '#d08a55', desc: 'Hot ground. Fire jumps from it.' },
  { id: 'obsidian', name: 'Obsidian Shelf', glyph: 'o', cover: 0, spread: 5, fuel: 1, wet: false, solid: false, top: '#d6cddd', face: '#8d7f9b', desc: 'Glass rock. Fire struggles.' },
  { id: 'drift_sand', name: 'Drift Sand', glyph: 's', cover: 0, spread: 15, fuel: 1, wet: false, solid: false, top: '#f4e6c8', face: '#d4bb8c', desc: 'Loose drift. Fire crawls.' },
  { id: 'cistern', name: 'Cistern', glyph: 'c', cover: 0, spread: 0, fuel: 0, wet: true, solid: false, top: '#bcd8d4', face: '#7fa8a2', desc: 'Still water. Fire dies here.' },
  { id: 'bone_field', name: 'Bone Field', glyph: 'b', cover: 1, spread: 40, fuel: 2, wet: false, solid: false, top: '#efe6d2', face: '#c2b397', desc: 'Old bones: cover, and they burn.' },
  { id: 'kiln', name: 'Kiln Mouth', glyph: 'k', cover: 0, spread: 90, fuel: 3, wet: false, solid: false, top: '#f3b98c', face: '#c97a45', desc: 'A kiln mouth. Fire roars from it.' },
  { id: 'glass_flat', name: 'Glass Flat', glyph: 'g', cover: 0, spread: 10, fuel: 1, wet: false, solid: false, top: '#efe9f2', face: '#b9aec6', desc: 'Slick glass. Nothing catches.' },
  { id: 'thorn', name: 'Thorn Brake', glyph: 't', cover: 2, spread: 60, fuel: 2, wet: false, solid: false, top: '#dfe4c2', face: '#a7b07e', desc: 'Thorns: heavy cover, quick fire.' },
  { id: 'smoke', name: 'Smoke Bank', glyph: 'm', cover: 2, spread: 20, fuel: 1, wet: false, solid: false, top: '#e8e2da', face: '#b0a79b', desc: 'Thick smoke: cover, and it hides.' },
  { id: 'bridge', name: 'Ash Bridge', glyph: '=', cover: 0, spread: 20, fuel: 1, wet: false, solid: false, top: '#e9dcc4', face: '#b39a75', desc: 'A narrow span over the drop.' },
  { id: 'ruin', name: 'Ruin', glyph: 'r', cover: 2, spread: 35, fuel: 2, wet: false, solid: false, top: '#e6dcc8', face: '#a99577', desc: 'Broken walls: strong cover.' },
  { id: 'shrine', name: 'Shrine', glyph: 'S', cover: 1, spread: 10, fuel: 1, wet: false, solid: false, top: '#f6ecd8', face: '#cfae74', desc: 'An old shrine. Fire keeps its distance.' },
  { id: 'crater', name: 'Crater', glyph: 'C', cover: 1, spread: 45, fuel: 2, wet: false, solid: false, top: '#ead9c4', face: '#b99c78', desc: 'A burnt hollow: cover below the rim.' },
  { id: 'scree', name: 'Scree', glyph: '^', cover: 0, spread: 20, fuel: 1, wet: false, solid: false, top: '#e5dccd', face: '#ac9d85', desc: 'Loose stone. Slow ground.' },
  { id: 'cliff', name: 'Cliff Wall', glyph: '#', cover: 0, spread: 0, fuel: 0, wet: false, solid: true, top: '#cbb694', face: '#8f7a5c', desc: 'A sheer wall. Nothing passes.' },
  { id: 'salt_pan', name: 'Salt Pan', glyph: 'p', cover: 0, spread: 5, fuel: 1, wet: false, solid: false, top: '#fbf4ea', face: '#d8c8b4', desc: 'White salt. Fire will not take.' },
];

export const TERRAIN_BY_ID = Object.fromEntries(TERRAINS.map((t) => [t.id, t]));

/** Terrain glyphs, as maps write them. */
export const TERRAIN_BY_GLYPH = Object.fromEntries(TERRAINS.map((t) => [t.glyph, t.id]));
