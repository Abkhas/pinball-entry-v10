// Keyboard and mouse input: flippers, plunger, nudge, restart. The table is
// played with keyboard and mouse on a desktop browser, as the bounty asks.
export function createInput() {
  return {
    left: false, right: false, plunger: false,
    nudgeLeft: false, nudgeRight: false, nudgeUp: false,
    restart: false, anyKey: false,
  };
}

export function bindInput(input, canvas) {
  const down = (e) => {
    if (e.repeat) return;
    input.anyKey = true;
    switch (e.code) {
      case 'KeyZ': case 'ArrowLeft': input.left = true; break;
      case 'Slash': case 'KeyM': case 'ArrowRight': input.right = true; break;
      case 'Space': input.plunger = true; e.preventDefault(); break;
      case 'KeyA': input.nudgeLeft = true; break;
      case 'KeyD': input.nudgeRight = true; break;
      case 'KeyW': input.nudgeUp = true; break;
      case 'KeyR': input.restart = true; break;
      default: break;
    }
  };
  const up = (e) => {
    switch (e.code) {
      case 'KeyZ': case 'ArrowLeft': input.left = false; break;
      case 'Slash': case 'KeyM': case 'ArrowRight': input.right = false; break;
      case 'Space': input.plunger = false; break;
      case 'KeyA': input.nudgeLeft = false; break;
      case 'KeyD': input.nudgeRight = false; break;
      case 'KeyW': input.nudgeUp = false; break;
      case 'KeyR': input.restart = false; break;
      default: break;
    }
  };
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x < r.width / 2) input.left = true;
    else input.right = true;
  });
  canvas.addEventListener('pointerup', () => {
    input.left = false;
    input.right = false;
  });
}

export function readNudge(input) {
  const dx = (input.nudgeRight ? 1 : 0) - (input.nudgeLeft ? 1 : 0);
  const dy = input.nudgeUp ? -1 : 0;
  input.nudgeLeft = false;
  input.nudgeRight = false;
  input.nudgeUp = false;
  return { dx, dy };
}
