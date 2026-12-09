// Drain: the open gap between the flippers, the outlanes, and the ball
// counter. A drain first asks the SECOND TIDE save; only a truly lost ball
// costs a ball, and the last ball ends the game.
import { DRAIN_Y } from './config.js';
import { drainWithSave } from './ballsave.js';
import { resetCurrentOnDrain } from './multiplier.js';
import { clearTilt } from './nudge.js';
import { createPlungerBall } from './plunger.js';
import { armBallSave } from './ballsave.js';
import { endGame } from './gameover.js';

export function checkDrain(state) {
  const drained = [];
  for (const b of state.balls) {
    if (b.y > DRAIN_Y && !b.ramp) drained.push(b);
  }
  for (const b of drained) {
    state.balls.splice(state.balls.indexOf(b), 1);
    onBallDrained(state, b);
  }
  return drained.length;
}

export function onBallDrained(state, ball) {
  if (state.mode === 'multiball') {
    if (state.balls.length === 0) endBall(state);
    return;
  }
  const outcome = drainWithSave(state);
  if (outcome === 'save') {
    const rescue = createPlungerBall();
    rescue.vy = -700;
    state.balls.push(rescue);
    return;
  }
  resetCurrentOnDrain(state);
  clearTilt(state);
  endBall(state);
}

export function endBall(state) {
  state.ballsLeft -= 1;
  if (state.ballsLeft <= 0) {
    state.mode = 'gameover';
    endGame(state);
    return;
  }
  state.ballNum += 1;
  state.mode = 'serve';
  state.balls = [createPlungerBall()];
  armBallSave(state);
}

export function ballsRemaining(state) {
  return state.ballsLeft;
}
