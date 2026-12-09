// Background layer, clearly BEHIND the playfield: deep-water gradient that
// darkens toward the abyss, god-ray wedges from the surface, distant reef
// silhouettes, rising bubbles and drifting plankton motes. Seeded, so every
// staged screenshot renders the same reef.
import { mulberry32, range } from './random.js';
import { PALETTE } from './palette.js';

const rng = mulberry32(20261209);
const MOTES = [];
for (let i = 0; i < 90; i++) {
  MOTES.push({
    x: range(rng, 30, 630), y: range(rng, 80, 860),
    r: range(rng, 0.8, 2.4), speed: range(rng, 4, 14), phase: range(rng, 0, 6.28),
  });
}
const BUBBLES = [];
for (let i = 0; i < 26; i++) {
  BUBBLES.push({
    x: range(rng, 60, 600), y: range(rng, 120, 860),
    r: range(rng, 2, 6), speed: range(rng, 18, 46), wobble: range(rng, 0, 6.28),
  });
}
const SILHOUETTES = [];
for (let i = 0; i < 7; i++) {
  SILHOUETTES.push({
    x: range(rng, 40, 620), w: range(rng, 60, 150), h: range(rng, 40, 120),
  });
}

export function drawBackground(ctx, state, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 880);
  g.addColorStop(0, PALETTE.deepWaterTop);
  g.addColorStop(0.55, PALETTE.deepWaterMid);
  g.addColorStop(1, PALETTE.deepWaterBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 660, 880);

  // God rays from the surface.
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#9ff5e4';
  for (let i = 0; i < 4; i++) {
    const x0 = 90 + i * 150 + Math.sin(t * 0.2 + i) * 12;
    ctx.beginPath();
    ctx.moveTo(x0, 64);
    ctx.lineTo(x0 + 46, 64);
    ctx.lineTo(x0 + 130, 880);
    ctx.lineTo(x0 + 30, 880);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Distant reef silhouettes, darker than the playfield.
  ctx.fillStyle = '#04202e';
  for (const s of SILHOUETTES) {
    ctx.beginPath();
    ctx.moveTo(s.x - s.w / 2, 880);
    ctx.quadraticCurveTo(s.x - s.w / 4, 880 - s.h, s.x, 880 - s.h * 0.7);
    ctx.quadraticCurveTo(s.x + s.w / 4, 880 - s.h, s.x + s.w / 2, 880);
    ctx.closePath();
    ctx.fill();
  }

  // Rising bubbles.
  ctx.strokeStyle = 'rgba(160,240,225,0.35)';
  ctx.lineWidth = 1;
  for (const b of BUBBLES) {
    const y = ((b.y - t * b.speed) % 820 + 820) % 820 + 70;
    const x = b.x + Math.sin(t * 1.2 + b.wobble) * 6;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Drifting plankton motes — tiny glowing dots in every quadrant.
  for (const m of MOTES) {
    const y = ((m.y - t * m.speed) % 800 + 800) % 800 + 70;
    const a = 0.25 + 0.2 * Math.sin(t * 1.5 + m.phase);
    ctx.fillStyle = `rgba(125,243,255,${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(m.x, y, m.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vignette: darker corners so the lit table reads as one lit space.
  const v = ctx.createRadialGradient(330, 440, 300, 330, 440, 620);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(1,8,14,0.5)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 660, 880);
}
