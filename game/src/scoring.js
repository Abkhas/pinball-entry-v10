// Scoring: every award is multiplied by the CURRENT, so the number on the
// table always says what the last aimed shot was worth. Popups and the
// bonus countdown are the feedback language of the score.
import { ROLLOVER_HITS } from './config.js';

export function addScore(state, points, x, y, label) {
  const earned = points * state.current;
  state.score += earned;
  if (x !== undefined) {
    state.popups.push({ x, y: y ?? 200, text: `+${earned}`, life: 1, vy: -32 });
  }
  if (label) {
    state.message = label;
    state.messageMs = 1.4;
  }
  return earned;
}

export function rolloverHit(state, x, y) {
  state.popups.push({
    x, y, text: `+${ROLLOVER_HITS * state.current}`, life: 1, vy: -30,
  });
  return ROLLOVER_HITS;
}

export function updatePopups(state, dt) {
  for (const p of state.popups) {
    p.life -= dt;
    p.y += p.vy * dt;
  }
  state.popups = state.popups.filter((p) => p.life > 0);
  for (const f of state.flashes) f.life -= dt * 2;
  state.flashes = state.flashes.filter((f) => f.life > 0);
  if (state.messageMs > 0) {
    state.messageMs -= dt;
    if (state.messageMs <= 0) state.message = '';
  }
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 6);
}

export function formatScore(n) {
  return n.toLocaleString('en-US');
}
