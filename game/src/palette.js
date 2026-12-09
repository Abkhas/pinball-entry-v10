// One palette: luminous cyan, teal and green glow on deep blue water. Every
// competing hue is pushed toward this cool-glow-on-dark family so the table reads
// as one place with one light. The pearl ball is the brightest object on it.
export const PALETTE = {
  deepWaterTop: '#0a2e44',
  deepWaterMid: '#072233',
  deepWaterBottom: '#03101d',
  abyss: '#020a13',
  reefRock: '#0d2f3a',
  rockEdge: '#123a44',
  coralDim: '#274b57',
  coralMid: '#2f7d7a',
  coralGlow: '#39e6c3',
  kelp: '#2fae7d',
  kelpGlow: '#5cf2a4',
  anemone: '#2dd4d4',
  anemoneHeart: '#b8fff1',
  pearlCore: '#ffffff',
  pearlGlow: '#7df3ff',
  pearlTrail: '#4fe3d0',
  litTeal: '#35f0d0',
  armedTeal: '#1f9d8d',
  unlitSlate: '#33505e',
  unlitSlateDim: '#1d323d',
  goldAccent: '#d8fff4',
  textBright: '#eafcff',
  textDim: '#8fc4c9',
  textDark: '#0a2531',
  hudPanel: '#06222f',
  hudBorder: '#1e6f74',
  danger: '#ff7a6e',
  saveGlow: '#7df3ff',
};

// Light levels: off / armed-ready / locked-complete, plus jackpot in a class
// of its own. Lit and unlit differ in BOTH colour and brightness.
export const LIGHT = {
  off: { fill: '#1d323d', glow: 'rgba(0,0,0,0)', text: '#5d7d84' },
  armed: { fill: '#1f9d8d', glow: 'rgba(53,240,208,0.35)', text: '#b8fff1' },
  locked: { fill: '#35f0d0', glow: 'rgba(53,240,208,0.8)', text: '#ffffff' },
  jackpot: { fill: '#ffffff', glow: 'rgba(125,243,255,1)', text: '#ffffff' },
};

// One glow colour per reef zone, all inside the cool family so the zones read
// as places in one reef, not five different games.
export const ZONE_GLOW = {
  shallows: '#7df3ff',
  kelp: '#5cf2a4',
  garden: '#39e6c3',
  anemone: '#2dd4d4',
  abyss: '#4fe3d0',
};
