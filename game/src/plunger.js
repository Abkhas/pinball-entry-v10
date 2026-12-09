// Plunger and skill shot: hold to charge, release to launch. The launch
// power band decides the skill-shot tier — the middle band pays best, so the
// player aims the launch instead of holding it flat out.
import {
  PLUNGER_LANE_X0, PLUNGER_LANE_X1, PLUNGER_REST_Y,
  SKILL_SHOT_LOW, SKILL_SHOT_MID, SKILL_SHOT_HIGH,
} from './config.js';
import { createBall } from './ball.js';

export const SKILL_SHOT_WINDOW = 1.4;

export function createPlungerBall() {
  return createBall((PLUNGER_LANE_X0 + PLUNGER_LANE_X1) / 2, PLUNGER_REST_Y);
}

export function chargePlunger(state, dt) {
  if (!state.plunger.charging) return;
  state.plunger.charge = Math.min(1, state.plunger.charge + dt * 0.9);
}

export function launchBall(state) {
  const power = state.plunger.charge;
  const ball = state.balls[0];
  if (!ball) return null;
  // Every launch clears the lane roof and reaches the deflector: the base
  // speed alone carries the ball to the exit, power only adds pace.
  ball.vy = -(1250 + power * 250);
  ball.vx = 0;
  state.plunger.launched = true;
  state.plunger.charging = false;
  state.skillShot.tier = skillTier(power);
  state.skillShot.shown = true;
  return state.skillShot.tier;
}

export function skillTier(power) {
  if (power >= 0.62 && power <= 0.78) return { name: 'MID', points: SKILL_SHOT_MID };
  if (power > 0.78) return { name: 'HIGH', points: SKILL_SHOT_HIGH };
  return { name: 'LOW', points: SKILL_SHOT_LOW };
}

export function plungerPower(state) {
  return state.plunger.charge;
}
