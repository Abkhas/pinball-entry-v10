// The jellyfish spinner: a drifting jellyfish with a bell, tentacles and a
// soft glow, anchored to the table with a visible tether and a shadow that
// grounds it. The bell rotates as the ball drives through it.
import { JELLYFISH_SPINNER } from './geometry.js';
import { PALETTE } from './palette.js';

export function drawJellyfish(ctx, state, t) {
  const s = JELLYFISH_SPINNER;
  const bob = Math.sin(t * 1.4) * 3;
  const cx = s.x, cy = s.y + bob;

  // Tether to the table and the shadow that grounds it.
  ctx.strokeStyle = 'rgba(143,196,201,0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 34);
  ctx.lineTo(cx + 6, cy + 52);
  ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx + 6, cy + 54, 14, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tentacles, swaying with the spinner angle.
  ctx.strokeStyle = PALETTE.anemone;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    const sway = Math.sin(t * 2 + i) * 5 + state.spinnerAngle * 6;
    ctx.beginPath();
    ctx.moveTo(cx + i * 6, cy + 8);
    ctx.quadraticCurveTo(cx + i * 6 + sway, cy + 26, cx + i * 6 + sway * 1.4, cy + 40);
    ctx.stroke();
  }

  // Bell, rotated by the spinner angle so the spin reads in a still.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(state.spinnerAngle * 0.6);
  const glow = ctx.createRadialGradient(0, -4, 2, 0, 0, 30);
  glow.addColorStop(0, 'rgba(184,255,241,0.95)');
  glow.addColorStop(0.6, 'rgba(45,212,212,0.55)');
  glow.addColorStop(1, 'rgba(45,212,212,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b8fff1';
  ctx.beginPath();
  ctx.arc(0, -2, 16, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  // Spinner bar through the bell.
  ctx.strokeStyle = '#eafcff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-s.len, 0);
  ctx.lineTo(s.len, 0);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('JELLYFISH', cx, cy + 72);
}
