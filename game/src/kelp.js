// Kelp fronds: tall swaying blades on the right mid-table (the KELP FOREST
// zone) and smaller blades along the left wall. The KELP-CHANNEL ramp dives
// through them, so the ramp reads as a current between the fronds.
import { mulberry32, range } from './random.js';
import { PALETTE, ZONE_GLOW } from './palette.js';

const rng = mulberry32(4242);
const FRONDS = [];
for (let i = 0; i < 12; i++) {
  FRONDS.push({
    x: range(rng, 500, 580), y: range(rng, 380, 560),
    h: range(rng, 60, 130), phase: range(rng, 0, 6.28),
  });
}
for (let i = 0; i < 6; i++) {
  FRONDS.push({
    x: range(rng, 80, 130), y: range(rng, 540, 660),
    h: range(rng, 40, 80), phase: range(rng, 0, 6.28),
  });
}

export function drawKelp(ctx, state, t) {
  const lit = state.zones.kelp >= 1;
  for (const f of FRONDS) {
    const sway = Math.sin(t * 0.9 + f.phase) * 14;
    const grad = ctx.createLinearGradient(f.x, f.y, f.x + sway, f.y - f.h);
    grad.addColorStop(0, PALETTE.kelp);
    grad.addColorStop(1, lit ? ZONE_GLOW.kelp : '#1d6b4a');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.quadraticCurveTo(f.x + sway * 0.4, f.y - f.h * 0.55, f.x + sway, f.y - f.h);
    ctx.stroke();
    if (lit) {
      ctx.fillStyle = ZONE_GLOW.kelp;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(f.x + sway, f.y - f.h, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  ctx.fillStyle = lit ? '#ffffff' : PALETTE.textDim;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KELP FOREST', 540, 600);
}
