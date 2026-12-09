// LUMENREEF boot: canvas setup, fixed-timestep loop, wiring of every system.
// The game runs from its own files in a desktop browser; ?shot=N&seed=1
// renders one frozen frame of the run for the screenshots.
import { TABLE_WIDTH, TABLE_HEIGHT, FIXED_DT } from './config.js';
import { createState } from './state.js';
import { buildWalls, buildSlingshots } from './geometry.js';
import { createFlippers, updateFlippers } from './flippers.js';
import { createInput, bindInput, readNudge } from './input.js';
import { stepBall } from './physics.js';
import { pushTrail } from './ball.js';
import { createPlungerBall, chargePlunger, launchBall } from './plunger.js';
import { onBumperHit, updateBumpers } from './bumpers.js';
import { tryEnterRamp } from './ramps.js';
import { checkDropTargets } from './targets.js';
import { checkSpinner, updateSpinner } from './spinner.js';
import { onSlingshotHit, updateSlingshots } from './slingshots.js';
import { tryLockPearl } from './locks.js';
import { startGrandSpawn, collectJackpot, endMultiballIfDrained } from './multiball.js';
import { updateCurrent, feedCurrent } from './multiplier.js';
import { armBallSave, updateBallSave } from './ballsave.js';
import { nudge, updateTilt } from './nudge.js';
import { addScore, updatePopups } from './scoring.js';
import { checkDrain } from './drain.js';
import { loadHighScores } from './gameover.js';
import { awardSkillShot } from './skillshot.js';
import { draw } from './render.js';
import { stageShot } from './shots.js';
import { bumperSound, rampSound, jackpotSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shotNum = Number(params.get('shot') || 0);
const seed = Number(params.get('seed') || 1);

const state = createState();
state.shot = shotNum;
state.seed = seed;
const world = {
  walls: buildWalls(),
  slingshots: buildSlingshots(),
  flippers: createFlippers(),
  state,
  onBumper: (b) => {
    const pts = onBumperHit(state, b);
    addScore(state, pts, b.x, b.y - 40);
    feedCurrent(state);
    bumperSound();
    state.shake = 0.6;
  },
  onSlingshot: (s) => {
    const pts = onSlingshotHit(state, s);
    addScore(state, pts);
    feedCurrent(state);
  },
};
for (const s of world.slingshots) s.flash = 0;

const input = createInput();
bindInput(input, canvas);
loadHighScores(state);

if (shotNum >= 1 && shotNum <= 4) {
  state.time = 12 + shotNum;
  stageShot(state, world, shotNum);
} else {
  state.mode = 'attract';
  state.balls = [createPlungerBall()];
  armBallSave(state);
  requestAnimationFrame(frame);
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  canvas.width = w;
  canvas.height = h;
  const scale = Math.min(w / TABLE_WIDTH, h / TABLE_HEIGHT);
  ctx.setTransform(scale, 0, 0, scale, (w - TABLE_WIDTH * scale) / 2, (h - TABLE_HEIGHT * scale) / 2);
}

window.addEventListener('resize', resize);
resize();

// A resize assigns canvas.width, which wipes the bitmap — so the staged
// shot is drawn only after the final resize, never before it.
if (shotNum >= 1 && shotNum <= 4) {
  draw(ctx, state, world, state.time);
}

let last = performance.now();
let acc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  acc += dt;
  while (acc >= FIXED_DT) {
    tick(FIXED_DT);
    acc -= FIXED_DT;
  }
  draw(ctx, state, world, state.time);
  requestAnimationFrame(frame);
}

function tick(dt) {
  world.flippers[0].pressed = input.left && !state.tilt.tilted;
  world.flippers[1].pressed = input.right && !state.tilt.tilted;
  updateFlippers(world.flippers, dt);
  updateBumpers(state, dt);
  updateSlingshots(world.slingshots, dt);
  updateSpinner(state, dt);
  updateBallSave(state, dt);
  updateTilt(state, dt);
  updatePopups(state, dt);

  if (state.mode === 'attract') {
    if (input.anyKey) {
      state.mode = 'serve';
      state.score = 0;
      state.ballNum = 1;
      state.ballsLeft = 3;
      state.balls = [createPlungerBall()];
      input.anyKey = false;
      // The key that started the game must not also fire the plunger.
      input.plunger = false;
      state.plunger.charging = false;
      state.plunger.charge = 0;
    }
    return;
  }

  if (state.mode === 'serve') {
    if (input.plunger) {
      state.plunger.charging = true;
      chargePlunger(state, dt);
    } else if (state.plunger.charging) {
      const tier = launchBall(state);
      state.mode = 'play';
      state.plunger.charge = 0;
      if (tier) {
        const pts = awardSkillShot(state);
        addScore(state, pts, 330, 300, `SKILL SHOT ${tier.name}`);
      }
      armBallSave(state);
    }
    return;
  }

  if (state.mode === 'gameover') {
    if (input.restart) {
      state.mode = 'serve';
      state.score = 0;
      state.ballNum = 1;
      state.ballsLeft = 3;
      state.balls = [createPlungerBall()];
      input.restart = false;
    }
    return;
  }

  // Play / multiball.
  const nd = readNudge(input);
  if (nd.dx !== 0 || nd.dy !== 0) nudge(state, nd.dx, nd.dy);

  let aimedHit = false;
  for (const ball of [...state.balls]) {
    const prevRamp = ball.ramp;
    stepBall(ball, dt, world);
    pushTrail(ball);
    if (!prevRamp && ball.ramp) rampSound();
    if (ball.ramp) continue;
    if (tryEnterRamp(ball, state)) continue;
    const drop = checkDropTargets(ball, state);
    if (drop > 0) {
      addScore(state, drop);
      aimedHit = true;
    }
    const spin = checkSpinner(ball, state);
    if (spin > 0) {
      addScore(state, spin);
      aimedHit = true;
    }
    // Ramp completion awards through the ramp callback.
    if (state.ramps.crest.completions > (state._crestSeen || 0)) {
      state._crestSeen = state.ramps.crest.completions;
      addScore(state, 5000, 330, 210, 'REEF-CREST');
      aimedHit = true;
      if (state.jackpotLit) {
        collectJackpot(state);
        jackpotSound();
      } else if (tryLockPearl(state) && state.grandSpawnLit) {
        startGrandSpawn(state);
      }
    }
    if (state.ramps.kelp.completions > (state._kelpSeen || 0)) {
      state._kelpSeen = state.ramps.kelp.completions;
      addScore(state, 3000, 300, 400, 'KELP-CHANNEL');
      aimedHit = true;
    }
  }
  updateCurrent(state, dt, aimedHit);
  checkDrain(state);
  endMultiballIfDrained(state);
  rescueLaneBall(state, dt);
}

// A ball that comes to rest in the plunger lane is re-served instead of
// sitting there: a weak launch never strands the player.
function rescueLaneBall(state, dt) {
  if (state.mode !== 'play' || state.balls.length === 0) return;
  const ball = state.balls[0];
  const speed = Math.hypot(ball.vx, ball.vy);
  if (ball.x > 600 && ball.y > 650 && speed < 40) {
    state.laneStuckMs = (state.laneStuckMs || 0) + dt * 1000;
    if (state.laneStuckMs > 1500) {
      state.laneStuckMs = 0;
      state.mode = 'serve';
      state.balls = [createPlungerBall()];
      state.plunger.charge = 0;
      state.plunger.charging = false;
      state.message = 'LANE RETURN — RE-SERVE';
      state.messageMs = 2;
    }
  } else {
    state.laneStuckMs = 0;
  }
}

export { state, world };
window.__lumenreef = { state, world };
