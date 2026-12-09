// Flippers: a rotating capsule that snaps up in 0.06 s and falls back. The
// snap is angular velocity, not a lerp — the flipper pushes the ball.
// Angles are screen angles (y down): the left flipper rests pointing
// down-left (PI - 0.52) and snaps up-left (PI + 0.50); the right mirrors it.
import {
  FLIPPER_LENGTH, FLIPPER_SNAP_TIME, FLIPPER_ANGULAR_SPEED,
  LEFT_FLIPPER_PIVOT, RIGHT_FLIPPER_PIVOT,
} from './config.js';

export const LEFT_REST = Math.PI - 0.52;
export const LEFT_SNAPPED = Math.PI + 0.5;
export const RIGHT_REST = 0.52;
export const RIGHT_SNAPPED = -0.5;

export function createFlippers() {
  return [
    {
      side: 'left', pivot: LEFT_FLIPPER_PIVOT, length: FLIPPER_LENGTH,
      angle: LEFT_REST, rest: LEFT_REST, snapped: LEFT_SNAPPED,
      pressed: false, angularVel: 0,
    },
    {
      side: 'right', pivot: RIGHT_FLIPPER_PIVOT, length: FLIPPER_LENGTH,
      angle: RIGHT_REST, rest: RIGHT_REST, snapped: RIGHT_SNAPPED,
      pressed: false, angularVel: 0,
    },
  ];
}

export function updateFlippers(flippers, dt) {
  for (const f of flippers) {
    const target = f.pressed ? f.snapped : f.rest;
    const prev = f.angle;
    const step = FLIPPER_ANGULAR_SPEED * dt;
    if (Math.abs(target - f.angle) <= step) f.angle = target;
    else f.angle += Math.sign(target - f.angle) * step;
    f.angularVel = (f.angle - prev) / Math.max(dt, 0.0001);
    if (!f.pressed && f.angle === f.rest) f.angularVel = 0;
  }
}

export function snap(flipper) {
  flipper.pressed = true;
}

export function release(flipper) {
  flipper.pressed = false;
}

export { FLIPPER_SNAP_TIME };
