// Coral-head slingshots above each flipper: shaped housings with lit edges
// and a visible kick face, not plain triangles. A hit kicks the ball back
// across the table and pays a little.
import { SLINGSHOT_HITS } from './config.js';

export function onSlingshotHit(state, sling) {
  sling.flash = 1;
  state.popups.push({
    x: (sling.points[0].x + sling.points[1].x) / 2,
    y: sling.points[0].y - 12,
    text: `+${SLINGSHOT_HITS * state.current}`, life: 0.8, vy: -30,
  });
  return SLINGSHOT_HITS;
}

export function updateSlingshots(slingshots, dt) {
  for (const s of slingshots) {
    if (s.flash > 0) s.flash = Math.max(0, s.flash - dt * 3);
  }
}
