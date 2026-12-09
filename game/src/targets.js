// T-I-D-E-S drop-target bank: five plates on a coral rack, big high-contrast
// glyphs. Knock one down and it stays down; knock all five and the CORAL
// GARDEN zone wakes. A target mid-fall is a reaction, not a toggle.
import { TIDES_BANK, ZONE_SPOTS } from './geometry.js';
import { DROP_TARGET_HITS } from './config.js';

export const DROP_TARGETS = ['T', 'I', 'D', 'E', 'S'];

export function targetRect(i) {
  return {
    x: TIDES_BANK.x0 + i * (TIDES_BANK.w + TIDES_BANK.gap),
    y: TIDES_BANK.y, w: TIDES_BANK.w, h: TIDES_BANK.h,
  };
}

export function checkDropTargets(ball, state) {
  for (let i = 0; i < 5; i++) {
    if (!state.tides[i]) continue;
    const r = targetRect(i);
    if (ball.x + ball.r > r.x && ball.x - ball.r < r.x + r.w &&
        ball.y + ball.r > r.y && ball.y - ball.r < r.y + r.h) {
      state.tides[i] = false;
      state.popups.push({
        x: r.x + r.w / 2, y: r.y - 10,
        text: `${DROP_TARGETS[i]} +${DROP_TARGET_HITS * state.current}`,
        life: 1, vy: -30,
      });
      ball.vy = Math.abs(ball.vy) * 0.4 + 120;
      if (state.tides.every((t) => !t)) {
        state.zones.garden = 1;
        state.message = 'CORAL GARDEN BLOOMS';
        state.messageMs = 2;
      }
      return DROP_TARGET_HITS;
    }
  }
  return 0;
}

export function tidesDown(state) {
  return state.tides.filter((t) => !t).length;
}

export { ZONE_SPOTS };
