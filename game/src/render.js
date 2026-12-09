// Render orchestrator: background, mid-ground reef, table, jellyfish, pearls,
// feedback, HUD, proof. The layers read as depth in a still screenshot —
// water behind, reef in the middle, rock edge and glow spill in front.
import { drawBackground } from './background.js';
import { drawCoral } from './coral.js';
import { drawKelp } from './kelp.js';
import { drawAnemone } from './anemone.js';
import { drawTable } from './tableart.js';
import { drawJellyfish } from './jellyfish.js';
import { drawPearl } from './pearl.js';
import { drawPopups } from './popups.js';
import { drawHud } from './hud.js';
import { drawProof } from './proof.js';

export function draw(ctx, state, world, t) {
  ctx.save();
  if (state.shake > 0) {
    ctx.translate(
      (Math.random() - 0.5) * state.shake * 4,
      (Math.random() - 0.5) * state.shake * 4,
    );
  }
  drawBackground(ctx, state, t);
  drawCoral(ctx, state, t);
  drawKelp(ctx, state, t);
  drawAnemone(ctx, state, t);
  drawTable(ctx, state, world, t);
  drawJellyfish(ctx, state, t);

  // Faint aim guide from the cradled ball to the lit target (shot 2).
  if (state.aimGuide) {
    ctx.save();
    ctx.strokeStyle = 'rgba(184,255,241,0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(state.aimGuide.from.x, state.aimGuide.from.y);
    ctx.lineTo(state.aimGuide.to.x, state.aimGuide.to.y);
    ctx.stroke();
    ctx.restore();
  }

  drawPopups(ctx, state);
  if (state.proof) drawProof(ctx, state);
  // Pearls render after the proof panel, so a multiball frame never hides a
  // ball behind glass — the balls are the brightest objects on the table.
  for (const ball of state.balls) drawPearl(ctx, ball, t);
  drawHud(ctx, state);
  ctx.restore();

  // Attract-mode title over the table.
  if (state.mode === 'attract') {
    ctx.fillStyle = 'rgba(3,16,29,0.55)';
    ctx.fillRect(0, 380, 660, 130);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LUMENREEF', 330, 432);
    ctx.fillStyle = '#7df3ff';
    ctx.font = 'bold 17px system-ui, sans-serif';
    ctx.fillText('A BIOLUMINESCENT REEF PINBALL', 330, 462);
    ctx.fillStyle = '#eafcff';
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillText('Z / ← left flipper · / / → right flipper · SPACE plunger · A D W nudge', 330, 492);
  }
}
