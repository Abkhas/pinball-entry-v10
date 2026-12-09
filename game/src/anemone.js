// The GREAT ANEMONE: the dome's anchor — layered fronds, a bright heart,
// drifting polyps on visible stalks. This is what FILLS the dome, and the
// REEF-CREST ramp coils around it like a current's path.
import { PALETTE, ZONE_GLOW } from './palette.js';

export function drawAnemone(ctx, state, t) {
  const cx = 330, cy = 170;
  const lit = state.zones.anemone >= 1;
  const glow = lit ? 0.85 : 0.45;

  // Outer fronds: layered arcs swaying gently.
  for (let ring = 0; ring < 3; ring++) {
    const count = 14 - ring * 3;
    const len = 62 - ring * 12;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.35 + Math.sin(t * 0.8 + i) * 0.05;
      const x1 = cx + Math.cos(a) * (18 + ring * 12);
      const y1 = cy + Math.sin(a) * (14 + ring * 9);
      const x2 = cx + Math.cos(a) * (18 + ring * 12 + len);
      const y2 = cy + Math.sin(a) * (14 + ring * 9 + len * 0.7) - 8;
      ctx.strokeStyle = ring === 0 ? PALETTE.anemone : PALETTE.coralMid;
      ctx.globalAlpha = glow * (1 - ring * 0.22);
      ctx.lineWidth = 5 - ring;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(
        (x1 + x2) / 2 + Math.sin(t + i) * 4, (y1 + y2) / 2,
        x2, y2,
      );
      ctx.stroke();
      // Glowing polyp tip.
      ctx.fillStyle = ZONE_GLOW.anemone;
      ctx.globalAlpha = glow;
      ctx.beginPath();
      ctx.arc(x2, y2, 3.4 - ring * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Bright heart — bright, but never brighter than the pearl ball.
  const heart = ctx.createRadialGradient(cx, cy, 2, cx, cy, 20);
  heart.addColorStop(0, '#d9fbff');
  heart.addColorStop(0.5, PALETTE.anemoneHeart);
  heart.addColorStop(1, 'rgba(45,212,212,0)');
  ctx.fillStyle = heart;
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fill();

  // Halo when the zone is lit.
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = ZONE_GLOW.anemone;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Label, fully legible.
  ctx.fillStyle = lit ? '#ffffff' : PALETTE.textDim;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ANEMONE FIELD', cx, cy + 92);
}
