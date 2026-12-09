// Proof screen and game-over screen: big numbers that sum exactly, the
// high-score table with exactly five rows, and the chasing line. The table
// stays visible around the panel so the proof is a state of the same run,
// not a slideshow slide.
import { PALETTE } from './palette.js';
import { formatScore } from './scoring.js';
import {
  PROOF_BASE, PROOF_BONUS, PROOF_MULTIPLIER,
  MULTIBALL_JACKPOT_PART, MULTIBALL_SPAWN_PART,
} from './config.js';
import { chasingLine } from './highscores.js';

export function drawProof(ctx, state) {
  const p = state.proof;
  if (!p) return;
  ctx.fillStyle = 'rgba(3,16,29,0.82)';
  ctx.beginPath();
  ctx.roundRect(60, 200, 540, 480, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(p.title, 330, 236);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 52px system-ui, sans-serif';
  ctx.fillText(formatScore(state.score), 330, 300);

  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  const rows = p.rows;
  let y = 340;
  for (const [label, value] of rows) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.fillText(label, 96, y);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.fillText(formatScore(value), 564, y);
    ctx.textAlign = 'left';
    y += 30;
  }

  ctx.fillStyle = PALETTE.litTeal;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(chasingLine(state, state.score), 330, y + 14);

  ctx.fillStyle = PALETTE.textBright;
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.fillText('HIGH SCORES', 330, y + 52);
  ctx.font = 'bold 15px system-ui, sans-serif';
  let hy = y + 82;
  state.highscores.slice(0, 5).forEach((row, i) => {
    const you = row.name === 'YOU';
    ctx.fillStyle = you ? '#ffffff' : PALETTE.textDim;
    ctx.textAlign = 'left';
    ctx.fillText(`${i + 1}. ${row.name}`, 140, hy);
    ctx.textAlign = 'right';
    ctx.fillText(formatScore(row.score), 520, hy);
    hy += 26;
  });
}

export function proofForShot3() {
  return {
    title: 'TIDE BONUS — BALL 2',
    rows: [
      ['SHOT POINTS', PROOF_BASE],
      ['TIDE BONUS', PROOF_BONUS],
      ['CURRENT BONUS', PROOF_MULTIPLIER],
    ],
  };
}

export function proofForShot4() {
  return {
    title: 'GRAND SPAWN — JACKPOT',
    rows: [
      ['SCORE BEFORE SPAWN', 520600],
      ['JACKPOT', MULTIBALL_JACKPOT_PART],
      ['SPAWN BONUS', MULTIBALL_SPAWN_PART],
    ],
  };
}
