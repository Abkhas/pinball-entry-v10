// The glowing pearl ball: near-white core, cyan-green halo that falls off
// smoothly, a motion trail whose segment gaps widen with speed, and a subtle
// shadow displaced 3–4 px down-right that never competes with the ball.
// The ball is the brightest object on the table in every shot.
import { PALETTE } from './palette.js';
import { ballSpeed } from './ball.js';

export function drawPearl(ctx, ball, t) {
  // Trail: fading circles along the path, gaps widening with speed.
  const speed = ballSpeed(ball);
  const gap = Math.max(1, Math.min(3, Math.floor(speed / 260)));
  for (let i = ball.trail.length - 1; i >= 0; i -= gap) {
    const p = ball.trail[i];
    const f = 1 - i / ball.trail.length;
    ctx.fillStyle = `rgba(79,227,208,${(0.35 * f).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, ball.r * (0.4 + 0.5 * f), 0, Math.PI * 2);
    ctx.fill();
  }

  // Shadow, 3–4 px down-right, subtle.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(ball.x + 3.5, ball.y + 4, ball.r * 0.9, ball.r * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Halo.
  const halo = ctx.createRadialGradient(ball.x, ball.y, 1, ball.x, ball.y, ball.r * 3.2);
  halo.addColorStop(0, 'rgba(125,243,255,0.85)');
  halo.addColorStop(0.45, 'rgba(79,227,208,0.35)');
  halo.addColorStop(1, 'rgba(79,227,208,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r * 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Core: near-white with a cyan rim.
  const core = ctx.createRadialGradient(
    ball.x - 3, ball.y - 3, 1, ball.x, ball.y, ball.r,
  );
  core.addColorStop(0, PALETTE.pearlCore);
  core.addColorStop(0.7, '#d9fbff');
  core.addColorStop(1, PALETTE.pearlGlow);
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();

  // Highlight.
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.ellipse(ball.x - 3, ball.y - 3.5, 3, 2, -0.5, 0, Math.PI * 2);
  ctx.fill();
}
