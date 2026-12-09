// Table art: walls, lanes, apron, slingshot housings, ramp paths with their
// names, the TIDES bank, coral-head bumpers, flippers and the plunger lane.
// Every scored element is a drawn object with a label — a label with no
// drawn path scores nothing.
import {
  REEF_CREST_PATH, KELP_CHANNEL_PATH, TIDES_BANK, ZONE_SPOTS,
} from './geometry.js';
import { PALETTE, LIGHT, ZONE_GLOW } from './palette.js';
import { flipperTip } from './physics.js';
import { DROP_TARGETS, targetRect } from './targets.js';

function drawPath(ctx, path, lit, label, labelAt) {
  ctx.save();
  ctx.strokeStyle = lit ? PALETTE.litTeal : '#1d6b62';
  ctx.globalAlpha = lit ? 0.95 : 0.6;
  ctx.lineWidth = lit ? 7 : 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(path[0].x, path[0].y);
  for (let i = 1; i < path.length; i++) ctx.lineTo(path[i].x, path[i].y);
  ctx.stroke();
  // Chevrons showing the entry direction.
  ctx.fillStyle = lit ? '#ffffff' : '#2f8d80';
  for (let i = 2; i < path.length; i += 3) {
    const a = path[i - 1], b = path[i];
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.save();
    ctx.translate((a.x + b.x) / 2, (a.y + b.y) / 2);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(6, 0); ctx.lineTo(-4, -5); ctx.lineTo(-4, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = lit ? '#ffffff' : PALETTE.textDim;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, labelAt.x, labelAt.y);
}

export function drawTable(ctx, state, world, t) {
  // Playfield walls: rock edge with a lit rim.
  ctx.strokeStyle = PALETTE.rockEdge;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const w of world.walls) {
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(w.x2, w.y2);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(57,230,195,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const w of world.walls) {
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(w.x2, w.y2);
  }
  ctx.stroke();

  // Ramps, drawn AND named.
  drawPath(ctx, REEF_CREST_PATH, state.ramps.crest.lit, 'REEF-CREST', { x: 150, y: 140 });
  drawPath(ctx, KELP_CHANNEL_PATH, state.ramps.kelp.lit, 'KELP-CHANNEL', { x: 300, y: 352 });

  // Coral-head bumpers with lit rims and flash rings. A flash lights the
  // rim and ring — the core stays teal, so a flashing bumper never outshines
  // the pearl ball.
  for (const b of state.bumpers) {
    const flash = b.flash;
    ctx.fillStyle = flash > 0 ? '#2f9d8a' : '#155e52';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = flash > 0 ? '#b8fff1' : PALETTE.coralGlow;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = flash > 0 ? '#b8fff1' : PALETTE.coralGlow;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('150', b.x, b.y + 22);
  }
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CORAL HEADS', 330, 425);

  // TIDES bank on its coral rack.
  ctx.fillStyle = '#0d2f3a';
  ctx.fillRect(TIDES_BANK.x0 - 8, TIDES_BANK.y - 10, 5 * (TIDES_BANK.w + TIDES_BANK.gap) + 10, TIDES_BANK.h + 20);
  for (let i = 0; i < 5; i++) {
    const r = targetRect(i);
    const standing = state.tides[i];
    ctx.fillStyle = standing ? '#2f7d7a' : '#123038';
    ctx.strokeStyle = standing ? PALETTE.litTeal : '#1d323d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y + (standing ? 0 : 14), r.w, r.h - (standing ? 0 : 14), 4);
    ctx.fill();
    ctx.stroke();
    if (standing) {
      ctx.fillStyle = '#eafcff';
      ctx.font = 'bold 22px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(DROP_TARGETS[i], r.x + r.w / 2, r.y + 32);
    }
  }
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText('TIDES', TIDES_BANK.x0 + 82, TIDES_BANK.y + 66);

  // Zone inserts: one lamp per drawn place.
  for (const [id, spot] of Object.entries(ZONE_SPOTS)) {
    const lit = state.zones[id] >= 1;
    const lamp = lit ? LIGHT.locked : LIGHT.off;
    ctx.save();
    ctx.shadowColor = lamp.glow;
    ctx.shadowBlur = lit ? 14 : 0;
    ctx.fillStyle = lamp.fill;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y + spot.r + 12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Zone labels.
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  const labels = [
    ['SHALLOWS', 160, 175], ['CORAL GARDEN', 152, 632],
    ['ABYSSAL VENT', 548, 792],
  ];
  for (const [text, x, y] of labels) {
    ctx.fillStyle = state.zones[text === 'SHALLOWS' ? 'shallows' : text === 'CORAL GARDEN' ? 'garden' : 'abyss'] >= 1 ? '#ffffff' : PALETTE.textDim;
    ctx.fillText(text, x, y);
  }

  // Slingshot housings: coral-head shapes with lit edges and a kick face.
  for (const s of world.slingshots) {
    const flash = s.flash || 0;
    ctx.fillStyle = flash > 0 ? '#1f8a76' : '#0d2f3a';
    ctx.strokeStyle = flash > 0 ? '#ffffff' : PALETTE.coralGlow;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length; i++) ctx.lineTo(s.points[i].x, s.points[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash > 0 ? '#ffffff' : PALETTE.coralMid;
    ctx.beginPath();
    ctx.arc((s.points[0].x + s.points[1].x) / 2, (s.points[0].y + s.points[1].y) / 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flippers: glowing capsules with a darker under-edge.
  for (const f of world.flippers) {
    const tip = flipperTip(f);
    ctx.strokeStyle = '#0a2531';
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(f.pivot.x, f.pivot.y + 3);
    ctx.lineTo(tip.x, tip.y + 3);
    ctx.stroke();
    ctx.strokeStyle = '#d9fbff';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(f.pivot.x, f.pivot.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.fillStyle = PALETTE.litTeal;
    ctx.beginPath();
    ctx.arc(f.pivot.x, f.pivot.y, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Plunger lane: spring, power meter and skill-shot band.
  const laneX = 626;
  ctx.fillStyle = '#0d2f3a';
  ctx.fillRect(laneX - 12, 700, 24, 120);
  ctx.strokeStyle = PALETTE.textDim;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let y = 800; y > 720; y -= 12) {
    ctx.moveTo(laneX - 8, y);
    ctx.lineTo(laneX + 8, y - 6);
  }
  ctx.stroke();
  const charge = state.plunger.charge;
  ctx.fillStyle = '#123038';
  ctx.fillRect(laneX - 16, 690, 8, 110);
  ctx.fillStyle = charge >= 0.62 && charge <= 0.78 ? '#ffffff' : PALETTE.litTeal;
  ctx.fillRect(laneX - 16, 800 - charge * 110, 8, charge * 110);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SKILL', laneX, 684);
  ctx.fillText('SHOT', laneX, 696);

  // Apron: rock table edge with glow spill, clearly in front.
  ctx.fillStyle = '#06222f';
  ctx.fillRect(0, 852, 660, 28);
  ctx.fillStyle = 'rgba(57,230,195,0.25)';
  ctx.fillRect(0, 852, 660, 3);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LUMENREEF', 330, 872);
}
