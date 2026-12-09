// Fixed-timestep, sub-stepped physics: circle-vs-segment walls, circle
// bumpers, a rotating-capsule flipper that pushes the ball instead of
// teleporting it. One accumulator step is 1/240 s; the ball never tunnels.
import {
  GRAVITY, RESTITUTION, WALL_FRICTION, SUBSTEPS, FIXED_DT, BALL_RADIUS,
} from './config.js';
import { clampSpeed } from './ball.js';

export function stepBall(ball, dt, world) {
  const sub = dt / SUBSTEPS;
  for (let i = 0; i < SUBSTEPS; i++) {
    if (ball.ramp) { stepRamp(ball, sub); continue; }
    ball.vy += GRAVITY * sub;
    ball.x += ball.vx * sub;
    ball.y += ball.vy * sub;
    collideWalls(ball, world.walls);
    collideBumpers(ball, world);
    collideFlippers(ball, world);
    collideSlingshots(ball, world);
    clampSpeed(ball);
  }
}

function stepRamp(ball, dt) {
  const ramp = ball.ramp;
  ramp.t += (ramp.speed * dt) / ramp.length;
  if (ramp.t >= 1) {
    const end = ramp.path[ramp.path.length - 1];
    const prev = ramp.path[ramp.path.length - 2];
    const dx = end.x - prev.x, dy = end.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    ball.x = end.x; ball.y = end.y;
    ball.vx = (dx / len) * 520; ball.vy = (dy / len) * 520;
    ball.ramp = null;
    ramp.onDone(ball);
    return;
  }
  const pos = pointOnPath(ramp.path, ramp.t);
  ball.x = pos.x; ball.y = pos.y;
  ball.vx = pos.tx * ramp.speed; ball.vy = pos.ty * ramp.speed;
}

export function pointOnPath(path, t) {
  const total = pathLength(path);
  let d = t * total;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i], b = path[i + 1];
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (d <= seg) {
      const f = seg === 0 ? 0 : d / seg;
      return {
        x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f,
        tx: (b.x - a.x) / (seg || 1), ty: (b.y - a.y) / (seg || 1),
      };
    }
    d -= seg;
  }
  const last = path[path.length - 1];
  const prev = path[path.length - 2];
  const seg = Math.hypot(last.x - prev.x, last.y - prev.y) || 1;
  return { x: last.x, y: last.y, tx: (last.x - prev.x) / seg, ty: (last.y - prev.y) / seg };
}

export function pathLength(path) {
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    total += Math.hypot(path[i + 1].x - path[i].x, path[i + 1].y - path[i].y);
  }
  return total;
}

function collideWalls(ball, walls) {
  for (const w of walls) {
    const dx = w.x2 - w.x1, dy = w.y2 - w.y1;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((ball.x - w.x1) * dx + (ball.y - w.y1) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const cx = w.x1 + dx * t, cy = w.y1 + dy * t;
    const ox = ball.x - cx, oy = ball.y - cy;
    const d = Math.hypot(ox, oy);
    if (d < ball.r && d > 0.0001) {
      const nx = ox / d, ny = oy / d;
      ball.x = cx + nx * ball.r;
      ball.y = cy + ny * ball.r;
      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) {
        ball.vx -= (1 + RESTITUTION) * vn * nx;
        ball.vy -= (1 + RESTITUTION) * vn * ny;
        ball.vx *= WALL_FRICTION;
        ball.vy *= WALL_FRICTION;
      }
    }
  }
}

function collideBumpers(ball, world) {
  for (const b of world.state.bumpers) {
    const dx = ball.x - b.x, dy = ball.y - b.y;
    const d = Math.hypot(dx, dy);
    const min = b.r + ball.r;
    if (d < min && d > 0.0001) {
      const nx = dx / d, ny = dy / d;
      ball.x = b.x + nx * min;
      ball.y = b.y + ny * min;
      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) {
        ball.vx -= 2 * vn * nx;
        ball.vy -= 2 * vn * ny;
      }
      const kick = 430;
      ball.vx += nx * kick;
      ball.vy += ny * kick;
      if (world.onBumper) world.onBumper(b);
    }
  }
}

function collideFlippers(ball, world) {
  for (const f of world.flippers) {
    const tip = flipperTip(f);
    const dx = tip.x - f.pivot.x, dy = tip.y - f.pivot.y;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((ball.x - f.pivot.x) * dx + (ball.y - f.pivot.y) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const cx = f.pivot.x + dx * t, cy = f.pivot.y + dy * t;
    const ox = ball.x - cx, oy = ball.y - cy;
    const d = Math.hypot(ox, oy);
    const min = ball.r + 11;
    if (d < min && d > 0.0001) {
      const nx = ox / d, ny = oy / d;
      ball.x = cx + nx * min;
      ball.y = cy + ny * min;
      // Surface velocity of the rotating capsule at the contact point.
      const rx = cx - f.pivot.x, ry = cy - f.pivot.y;
      const svx = -f.angularVel * ry, svy = f.angularVel * rx;
      const rvx = ball.vx - svx, rvy = ball.vy - svy;
      const vn = rvx * nx + rvy * ny;
      if (vn < 0) {
        ball.vx -= (1 + 0.35) * vn * nx;
        ball.vy -= (1 + 0.35) * vn * ny;
      }
      ball.vx += svx * 0.55;
      ball.vy += svy * 0.55;
    }
  }
}

function collideSlingshots(ball, world) {
  for (const s of world.slingshots) {
    for (let i = 0; i < s.points.length; i++) {
      const a = s.points[i], b = s.points[(i + 1) % s.points.length];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len2 = dx * dx + dy * dy || 1;
      let t = ((ball.x - a.x) * dx + (ball.y - a.y) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const cx = a.x + dx * t, cy = a.y + dy * t;
      const ox = ball.x - cx, oy = ball.y - cy;
      const d = Math.hypot(ox, oy);
      if (d < ball.r + 4 && d > 0.0001) {
        const nx = ox / d, ny = oy / d;
        ball.x = cx + nx * (ball.r + 4);
        ball.y = cy + ny * (ball.r + 4);
        const vn = ball.vx * nx + ball.vy * ny;
        if (vn < 0) {
          ball.vx -= 1.6 * vn * nx;
          ball.vy -= 1.6 * vn * ny;
        }
        ball.vx += s.kick.x * 260;
        ball.vy += s.kick.y * 260;
        if (world.onSlingshot) world.onSlingshot(s);
      }
    }
  }
}

export function flipperTip(f) {
  return {
    x: f.pivot.x + Math.cos(f.angle) * f.length,
    y: f.pivot.y + Math.sin(f.angle) * f.length,
  };
}

export { FIXED_DT };
