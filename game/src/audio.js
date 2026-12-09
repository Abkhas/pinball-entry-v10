// Tiny WebAudio bleeps: flipper snap, bumper pop, ramp chime, jackpot swell.
// No files, no network — a few oscillators, created lazily on first input.
let audioCtx = null;

export function ensureAudio() {
  if (audioCtx) return audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AC();
  } catch { audioCtx = null; }
  return audioCtx;
}

export function beep(freq, dur, type = 'sine', gain = 0.08) {
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch { /* audio is garnish, never a crash */ }
}

export function flipperSound() { beep(220, 0.07, 'square', 0.05); }
export function bumperSound() { beep(660, 0.09, 'sine', 0.1); }
export function rampSound() { beep(880, 0.18, 'triangle', 0.09); }
export function jackpotSound() {
  beep(523, 0.3, 'triangle', 0.1);
  setTimeout(() => beep(784, 0.35, 'triangle', 0.1), 120);
  setTimeout(() => beep(1046, 0.5, 'triangle', 0.1), 260);
}
