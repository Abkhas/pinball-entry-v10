// SECOND TIDE ball save: for 12 seconds after a launch, a drain re-serves
// the ball instead of losing it. The countdown is visible on the table, so
// the grace window is a decision, not a hidden mercy.
import { BALL_SAVE_MS } from './config.js';

export const SECOND_TIDE_MS = BALL_SAVE_MS;

export function armBallSave(state) {
  state.save.active = true;
  state.save.msLeft = BALL_SAVE_MS;
}

export function updateBallSave(state, dt) {
  if (!state.save.active) return;
  state.save.msLeft -= dt * 1000;
  if (state.save.msLeft <= 0) {
    state.save.active = false;
    state.save.msLeft = 0;
  }
}

export function saveSecondsLeft(state) {
  return Math.max(0, Math.ceil(state.save.msLeft / 1000));
}

export function drainWithSave(state) {
  if (state.save.active) {
    state.save.active = false;
    state.save.msLeft = 0;
    state.message = 'SECOND TIDE — BALL SAVED';
    state.messageMs = 2;
    return 'save';
  }
  return 'lost';
}
