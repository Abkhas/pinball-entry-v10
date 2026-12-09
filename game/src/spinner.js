// The jellyfish spinner: a drifting jellyfish with a bell, tentacles and a
// soft glow, anchored to the table with a visible tether and a shadow that
// grounds it — a physical object, never a floating capsule. Each half-turn
// the ball drives through it pays and wakes the ABYSSAL VENT zone.
import { JELLYFISH_SPINNER } from './geometry.js';
import { SPINNER_HITS } from './config.js';

export const SPINNER = { id: 'jellyfish', name: 'JELLYFISH', points: SPINNER_HITS };

export function checkSpinner(ball, state) {
  const s = JELLYFISH_SPINNER;
  const dx = ball.x - s.x, dy = ball.y - s.y;
  if (Math.abs(dx) < s.len + ball.r && Math.abs(dy) < 10 + ball.r) {
    const dir = ball.vx >= 0 ? 1 : -1;
    state.spinnerSpin += dir * Math.abs(ball.vx) * 0.004;
    state.spinnerAngle += dir * 0.35;
    if (Math.abs(state.spinnerSpin) >= 1) {
      state.spinnerSpin = 0;
      state.popups.push({
        x: s.x, y: s.y - 46,
        text: `JELLYFISH +${SPINNER_HITS * state.current}`, life: 1, vy: -28,
      });
      state.zones.abyss = 1;
      return SPINNER_HITS;
    }
  }
  return 0;
}

export function updateSpinner(state, dt) {
  state.spinnerAngle *= Math.pow(0.4, dt);
}
