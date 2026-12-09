// Coral-head pop bumpers: three glowing heads mid-table. A hit flashes the
// head, pops a score popup and feeds the CURRENT meter. Bumpers are the
// cheapest shot on the table — the ramps and the tour pay far more.
import { POP_BUMPER_HITS } from './config.js';

export function onBumperHit(state, bumper) {
  bumper.flash = 1;
  state.popups.push({
    x: bumper.x, y: bumper.y - bumper.r - 8,
    text: `+${POP_BUMPER_HITS * state.current}`, life: 1, vy: -34,
  });
  state.flashes.push({ x: bumper.x, y: bumper.y, r: bumper.r + 18, life: 1 });
  return POP_BUMPER_HITS;
}

export function updateBumpers(state, dt) {
  for (const b of state.bumpers) {
    if (b.flash > 0) b.flash = Math.max(0, b.flash - dt * 2.4);
  }
}
