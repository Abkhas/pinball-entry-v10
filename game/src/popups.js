// Feedback layer: score popups floating off the thing that paid them, flash
// rings still expanding on a coral head that was just hit, and the screen
// shake that sells a hard bumper strike.
export function drawPopups(ctx, state) {
  ctx.textAlign = 'center';
  for (const p of state.popups) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.font = 'bold 17px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.text, p.x, p.y);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life)) * 0.5;
    ctx.font = 'bold 17px system-ui, sans-serif';
    ctx.fillStyle = '#35f0d0';
    ctx.fillText(p.text, p.x, p.y + 1);
  }
  ctx.globalAlpha = 1;
  for (const f of state.flashes) {
    ctx.globalAlpha = Math.max(0, f.life) * 0.8;
    ctx.strokeStyle = '#7df3ff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r + (1 - f.life) * 26, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
