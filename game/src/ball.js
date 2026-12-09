// The glowing pearl ball: position, velocity, trail history and ramp riding.
// The ball is the brightest object on the table; its trail bends where its
// velocity changed, so a still frame still shows it moving.
import { BALL_RADIUS, MAX_BALL_SPEED } from './config.js';

export function createBall(x, y, vx = 0, vy = 0) {
  return {
    x, y, vx, vy, r: BALL_RADIUS,
    trail: [],
    ramp: null, // { path, t, speed } while riding a ramp
    saved: false,
    id: Math.random(),
  };
}

export function clampSpeed(ball) {
  const s = Math.hypot(ball.vx, ball.vy);
  if (s > MAX_BALL_SPEED) {
    ball.vx = (ball.vx / s) * MAX_BALL_SPEED;
    ball.vy = (ball.vy / s) * MAX_BALL_SPEED;
  }
}

export function pushTrail(ball) {
  ball.trail.unshift({ x: ball.x, y: ball.y });
  if (ball.trail.length > 14) ball.trail.pop();
}

export function ballSpeed(ball) {
  return Math.hypot(ball.vx, ball.vy);
}
