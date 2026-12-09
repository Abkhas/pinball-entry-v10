// HUD: the score strip across the top of the table — score, ball count,
// CURRENT multiplier, pearl locks, REEF TOUR progress, SECOND TIDE countdown,
// UNDERCURRENT meter and the GRAND SPAWN jackpot lamp. Big, uncluttered, and
// placed where it never covers the TIDES bank or the table.
import { PALETTE, LIGHT } from './palette.js';
import { formatScore } from './scoring.js';
import { REEF_TOUR, zonesLit } from './zones.js';
import { saveSecondsLeft } from './ballsave.js';
import { tiltLabel } from './nudge.js';

export function drawHud(ctx, state) {
  ctx.fillStyle = PALETTE.hudPanel;
  ctx.fillRect(0, 0, 660, 64);
  ctx.fillStyle = PALETTE.hudBorder;
  ctx.fillRect(0, 62, 660, 2);

  // Score, top-left, large enough to survive the thumbnail.
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE', 16, 18);
  ctx.fillStyle = PALETTE.textBright;
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(formatScore(state.score), 16, 50);

  // Ball count.
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('BALL', 218, 18);
  ctx.fillStyle = PALETTE.textBright;
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`${state.ballNum}/3`, 218, 48);

  // CURRENT multiplier.
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('CURRENT', 288, 18);
  ctx.fillStyle = state.current >= 4 ? '#ffffff' : PALETTE.litTeal;
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.fillText(`x${state.current}`, 288, 48);

  // Pearl locks.
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.fillText('PEARLS', 368, 18);
  for (let i = 0; i < 3; i++) {
    const lit = i < state.pearls;
    ctx.fillStyle = lit ? '#ffffff' : LIGHT.off.fill;
    ctx.beginPath();
    ctx.arc(378 + i * 20, 40, 7, 0, Math.PI * 2);
    ctx.fill();
    if (lit) {
      ctx.strokeStyle = PALETTE.pearlGlow;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  ctx.fillStyle = PALETTE.textBright;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(`${state.pearls}/3`, 432, 45);

  // GRAND SPAWN jackpot lamp, top-right — never over the TIDES bank.
  const jackpot = state.jackpotLit || state.grandSpawnLit;
  ctx.fillStyle = jackpot ? '#ffffff' : '#123038';
  ctx.strokeStyle = jackpot ? PALETTE.pearlGlow : PALETTE.hudBorder;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(486, 10, 158, 44, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = jackpot ? '#0a2531' : PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GRAND SPAWN', 565, 28);
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(jackpot ? 'JACKPOT 250,000' : 'LOCK 3 PEARLS', 565, 46);

  // REEF TOUR strip: five lamps with names, under the score strip.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 10px system-ui, sans-serif';
  ctx.fillText(`REEF TOUR ${zonesLit(state)}/5`, 16, 78);
  let x = 108;
  for (const z of REEF_TOUR) {
    const lit = state.zones[z.id] >= 1;
    ctx.fillStyle = lit ? '#ffffff' : '#1d323d';
    ctx.beginPath();
    ctx.arc(x, 74, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lit ? '#b8fff1' : '#5d7d84';
    ctx.font = 'bold 9px system-ui, sans-serif';
    ctx.fillText(z.name.split(' ')[0], x + 9, 78);
    x += 108;
  }

  // SECOND TIDE countdown and UNDERCURRENT meter, bottom corners.
  if (state.save.active) {
    ctx.fillStyle = PALETTE.saveGlow;
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`SECOND TIDE — SAVE ${saveSecondsLeft(state)}s`, 16, 846);
  }
  ctx.fillStyle = state.tilt.tilted ? PALETTE.danger : PALETTE.textDim;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(tiltLabel(state), 644, 846);

  // Centre message banner.
  if (state.message) {
    ctx.fillStyle = 'rgba(6,34,47,0.9)';
    const w = ctx.measureText(state.message).width + 36;
    ctx.beginPath();
    ctx.roundRect(330 - w / 2, 420, w, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.message, 330, 440);
  }
}
