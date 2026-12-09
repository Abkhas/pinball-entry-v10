// UNDERCURRENT nudge and tilt: a managed survival resource. Nudges shift
// the ball a little; three warnings inside the window and the table tilts —
// flippers dead, ball drains, the player pays for shaking the reef.
import { TILT_WARNING_LIMIT, NUDGE_COOLDOWN_MS } from './config.js';

export function createTilt() {
  return { warnings: 0, tilted: false, cooldownMs: 0 };
}

export function nudge(state, dx, dy) {
  if (state.tilt.tilted || state.tilt.cooldownMs > 0) return false;
  for (const b of state.balls) {
    if (!b.ramp) { b.vx += dx * 260; b.vy += dy * 160; }
  }
  state.tilt.cooldownMs = NUDGE_COOLDOWN_MS;
  state.tilt.warnings += 1;
  if (state.tilt.warnings >= TILT_WARNING_LIMIT) {
    state.tilt.tilted = true;
    state.message = 'TILT — UNDERCURRENT TOO STRONG';
    state.messageMs = 2.5;
  }
  return true;
}

export function updateTilt(state, dt) {
  if (state.tilt.cooldownMs > 0) state.tilt.cooldownMs -= dt * 1000;
}

export function clearTilt(state) {
  state.tilt.warnings = 0;
  state.tilt.tilted = false;
}

export function tiltLabel(state) {
  return `UNDERCURRENT ${'●'.repeat(state.tilt.warnings)}${'○'.repeat(TILT_WARNING_LIMIT - state.tilt.warnings)}`;
}
