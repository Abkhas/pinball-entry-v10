// GRAND SPAWN multiball: three pearls on the table at once, jackpot lit on
// the REEF-CREST ramp. A jackpot collection re-feeds the CURRENT meter, so
// the spawn is a crescendo, not a payout screen.
import { JACKPOT } from './config.js';
import { createBall } from './ball.js';

export const MULTIBALL_BALLS = 3;
export const SPAWN_JACKPOT = JACKPOT;

export function startGrandSpawn(state) {
  state.mode = 'multiball';
  state.jackpotLit = true;
  state.grandSpawnLit = false;
  state.pearls = 0;
  const spots = [
    { x: 300, y: 420 }, { x: 240, y: 700 }, { x: 380, y: 700 },
  ];
  for (let i = state.balls.length; i < MULTIBALL_BALLS; i++) {
    const s = spots[i % spots.length];
    const b = createBall(s.x, s.y, (i - 1) * 120, -80);
    state.balls.push(b);
  }
  state.message = 'GRAND SPAWN — 3 PEARLS';
  state.messageMs = 2.5;
}

export function collectJackpot(state) {
  if (!state.jackpotLit) return 0;
  state.jackpotLit = false;
  state.jackpotCollected += JACKPOT;
  state.score += JACKPOT;
  state.current = 5;
  state.currentTimer = 0;
  state.popups.push({
    x: 330, y: 200, text: `JACKPOT +${JACKPOT}`, life: 1.6, vy: -26,
  });
  return JACKPOT;
}

export function endMultiballIfDrained(state) {
  if (state.mode === 'multiball' && state.balls.length <= 1) {
    state.mode = 'play';
    state.jackpotLit = false;
  }
}
