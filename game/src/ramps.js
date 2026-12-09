// The two named ramps, drawn as paths the ball rides. REEF-CREST coils around
// the great anemone and feeds the GRAND SPAWN jackpot; KELP-CHANNEL dives
// across the mid-table and builds the CURRENT multiplier. A ramp is only
// entered with speed and the right direction — a slow ball bounces off.
import {
  REEF_CREST_PATH, REEF_CREST_ENTRY, KELP_CHANNEL_PATH, KELP_CHANNEL_ENTRY,
} from './geometry.js';
import { RAMP_CREST_HITS, RAMP_KELP_HITS } from './config.js';
import { pathLength } from './physics.js';

export const REEF_CREST = { id: 'crest', name: 'REEF-CREST', points: RAMP_CREST_HITS };
export const KELP_CHANNEL = { id: 'kelp', name: 'KELP-CHANNEL', points: RAMP_KELP_HITS };

export function tryEnterRamp(ball, state) {
  if (ball.ramp) return false;
  const speed = Math.hypot(ball.vx, ball.vy);
  if (speed < 260) return false;
  const dc = Math.hypot(ball.x - REEF_CREST_ENTRY.x, ball.y - REEF_CREST_ENTRY.y);
  if (dc < REEF_CREST_ENTRY.r && ball.vy < 0) {
    startRamp(ball, REEF_CREST_PATH, 'crest', state);
    return true;
  }
  const dk = Math.hypot(ball.x - KELP_CHANNEL_ENTRY.x, ball.y - KELP_CHANNEL_ENTRY.y);
  if (dk < KELP_CHANNEL_ENTRY.r && ball.vy < 0) {
    startRamp(ball, KELP_CHANNEL_PATH, 'kelp', state);
    return true;
  }
  return false;
}

function startRamp(ball, path, id, state) {
  ball.ramp = {
    path, t: 0, length: pathLength(path), speed: 620,
    onDone: () => onRampComplete(state, id),
  };
}

export function onRampComplete(state, id) {
  const ramp = state.ramps[id];
  ramp.completions += 1;
  ramp.lit = true;
  return id === 'crest' ? RAMP_CREST_HITS : RAMP_KELP_HITS;
}
