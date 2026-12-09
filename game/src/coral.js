// Coral, shell beds and rock shelves: the dense living texture that fills
// every quadrant. Branches grow from seeded anchors along the walls and the
// lower playfield; shell beds line the apron; nothing here is decoration
// added at the end — the reef IS the table.
import { mulberry32, range } from './random.js';
import { PALETTE } from './palette.js';

const rng = mulberry32(777);
const BRANCHES = [];
for (let i = 0; i < 26; i++) {
  const side = i % 2 === 0 ? 'left' : 'right';
  BRANCHES.push({
    x: side === 'left' ? range(rng, 34, 96) : range(rng, 564, 626),
    y: range(rng, 360, 780),
    len: range(rng, 22, 52),
    arms: 3 + Math.floor(rng() * 3),
    hue: rng(),
  });
}
const SHELLS = [];
for (let i = 0; i < 14; i++) {
  SHELLS.push({
    x: range(rng, 90, 570), y: range(rng, 700, 850),
    r: range(rng, 5, 11), open: rng() > 0.5,
  });
}
// A dense coral cluster in the mid-lower centre, so the middle of the table
// is living reef and never a dark empty stretch.
const CENTRE_CLUSTER = [];
for (let i = 0; i < 9; i++) {
  CENTRE_CLUSTER.push({
    x: range(rng, 270, 430), y: range(rng, 520, 650),
    len: range(rng, 18, 40), arms: 3 + Math.floor(rng() * 3),
  });
}
const CENTRE_SHELLS = [];
for (let i = 0; i < 8; i++) {
  CENTRE_SHELLS.push({
    x: range(rng, 260, 440), y: range(rng, 560, 680),
    r: range(rng, 4, 9),
  });
}

export function drawCoral(ctx, state, t) {
  // Coral branches along both walls.
  for (const b of BRANCHES) {
    const glow = 0.5 + 0.3 * Math.sin(t * 1.1 + b.x);
    ctx.strokeStyle = b.hue > 0.5 ? PALETTE.coralMid : PALETTE.coralGlow;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let a = 0; a < b.arms; a++) {
      const ang = (a / b.arms) * Math.PI - Math.PI / 2 + (b.x < 330 ? 0.5 : -0.5);
      const x2 = b.x + Math.cos(ang) * b.len;
      const y2 = b.y + Math.sin(ang) * b.len * 0.8;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.quadraticCurveTo(
        b.x + Math.cos(ang) * b.len * 0.5, b.y + Math.sin(ang) * b.len * 0.4,
        x2, y2,
      );
      ctx.stroke();
      ctx.fillStyle = PALETTE.coralGlow;
      ctx.globalAlpha = glow;
      ctx.beginPath();
      ctx.arc(x2, y2, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.75;
    }
  }
  ctx.globalAlpha = 1;

  // Centre cluster: branches with glowing tips in the mid-lower middle.
  for (const b of CENTRE_CLUSTER) {
    ctx.strokeStyle = PALETTE.coralMid;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (let a = 0; a < b.arms; a++) {
      const ang = (a / b.arms) * Math.PI * 2 + 0.4;
      const x2 = b.x + Math.cos(ang) * b.len;
      const y2 = b.y + Math.sin(ang) * b.len * 0.7;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.fillStyle = PALETTE.coralGlow;
      ctx.globalAlpha = 0.6 + 0.3 * Math.sin(t * 1.1 + b.x);
      ctx.beginPath();
      ctx.arc(x2, y2, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.7;
    }
  }
  ctx.globalAlpha = 1;
  for (const s of CENTRE_SHELLS) {
    ctx.fillStyle = '#3d7f88';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  }

  // Shell beds on the lower playfield.
  for (const s of SHELLS) {
    ctx.fillStyle = '#3d7f88';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    if (s.open) {
      ctx.fillStyle = PALETTE.pearlGlow;
      ctx.beginPath();
      ctx.arc(s.x, s.y - 2, s.r * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Rock shelves framing the lower playfield.
  ctx.fillStyle = PALETTE.reefRock;
  ctx.beginPath();
  ctx.moveTo(24, 700);
  ctx.lineTo(70, 668);
  ctx.lineTo(70, 700);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(636, 700);
  ctx.lineTo(590, 668);
  ctx.lineTo(590, 700);
  ctx.closePath();
  ctx.fill();
}
