// CURRENT multiplier: climbs on consecutive aimed hits, decays on a whiff
// or a drain. Every shot is worth more than the last while the player stays
// accurate, and a miss costs them — the pressure is real.
import { CURRENT_MAX, CURRENT_DECAY_MS } from './config.js';

export function feedCurrent(state) {
  state.currentTimer = 0;
  if (state.current < CURRENT_MAX) state.current += 1;
}

export function updateCurrent(state, dt, aimedHit) {
  if (aimedHit) {
    feedCurrent(state);
    return;
  }
  state.currentTimer += dt * 1000;
  if (state.currentTimer > CURRENT_DECAY_MS && state.current > 1) {
    state.current -= 1;
    state.currentTimer = 0;
  }
}

export function resetCurrentOnDrain(state) {
  state.current = 1;
  state.currentTimer = 0;
}

export function currentLabel(state) {
  return `CURRENT x${state.current}`;
}
