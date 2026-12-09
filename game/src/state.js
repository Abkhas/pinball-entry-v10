// The whole run in one object. Every module reads or writes this state; no
// module keeps its own copy of the score, the balls, or the lights.
import { SHOT_SCORES } from './config.js';

export const SAVE_KEY = 'lumenreef.save.v1';
export const HIGHSCORE_KEY = 'lumenreef.highscores.v1';

export function createState() {
  return {
    time: 0,
    mode: 'attract', // attract | serve | play | multiball | gameover
    score: 0,
    ballNum: 1,
    ballsLeft: 3,
    balls: [],
    current: 1,
    currentTimer: 0,
    pearls: 0,
    grandSpawnLit: false,
    jackpotLit: false,
    jackpotCollected: 0,
    zones: {
      shallows: 0, kelp: 0, garden: 0, anemone: 0, abyss: 0,
    },
    tides: [true, true, true, true, true], // true = target still standing
    spinnerAngle: 0,
    spinnerSpin: 0,
    bumpers: [
      { x: 205, y: 300, r: 26, flash: 0 },
      { x: 330, y: 300, r: 26, flash: 0 },
      { x: 455, y: 300, r: 26, flash: 0 },
    ],
    ramps: {
      crest: { lit: false, completions: 0 },
      kelp: { lit: false, completions: 0 },
    },
    plunger: { charge: 0, charging: false, launched: false },
    skillShot: { tier: null, shown: false },
    save: { active: false, msLeft: 0 },
    tilt: { warnings: 0, tilted: false, cooldownMs: 0 },
    popups: [],
    flashes: [],
    shake: 0,
    message: '',
    messageMs: 0,
    highscores: [
      { name: 'MARLIN', score: 1180000 },
      { name: 'CORAL', score: 940500 },
      { name: 'ANEMONE', score: 720300 },
      { name: 'JELLY', score: 610000 },
      { name: 'PLANKTON', score: 480200 },
    ],
    shot: 0,
    seed: 1,
    proof: null,
  };
}

export function shotScore(n) {
  return SHOT_SCORES[n - 1] || 0;
}
