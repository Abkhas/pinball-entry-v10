// Staged screenshot states: four frames of ONE run, each a real render of
// the game's own code at a frozen instant. Scores grow in plausible jumps
// with the biggest jump at multiball; ball count goes 1 → 2 → 2 → 3; the
// TIDES bank knocks down progressively; the high-score table keeps the same
// five names with YOU inserted where the run's score lands.
import { createBall } from './ball.js';
import { proofForShot3, proofForShot4 } from './proof.js';
import { LEFT_SNAPPED } from './flippers.js';

function baseTable(state) {
  state.highscores = [
    { name: 'MARLIN', score: 1180000 },
    { name: 'CORAL', score: 940500 },
    { name: 'ANEMONE', score: 720300 },
    { name: 'JELLY', score: 610000 },
    { name: 'PLANKTON', score: 480200 },
  ];
}

export function stageShot1(state, world) {
  state.mode = 'play';
  state.score = 95400;
  state.ballNum = 1;
  state.ballsLeft = 3;
  state.current = 2;
  state.pearls = 0;
  state.zones = { shallows: 1, kelp: 1, garden: 0, anemone: 0, abyss: 0 };
  state.tides = [false, false, true, true, true];
  state.ramps.crest.lit = true;
  state.ramps.kelp.lit = false;
  state.grandSpawnLit = true;
  state.bumpers[0].flash = 1;
  // Cover caught mid-strike: left flipper snapped, pearl just off its tip.
  world.flippers[0].angle = LEFT_SNAPPED;
  world.flippers[0].pressed = true;
  const ball = createBall(249, 756, 260, -520);
  ball.trail = [
    { x: 244, y: 767 }, { x: 246, y: 762 }, { x: 248, y: 759 },
  ];
  state.balls = [ball];
  state.popups = [{ x: 205, y: 262, text: '+250', life: 1, vy: -30 }];
  state.flashes = [{ x: 205, y: 300, r: 44, life: 0.8 }];
  baseTable(state);
}

export function stageShot2(state, world) {
  state.mode = 'play';
  state.score = 310250;
  state.ballNum = 2;
  state.ballsLeft = 2;
  state.current = 3;
  state.pearls = 1;
  state.zones = { shallows: 1, kelp: 1, garden: 1, anemone: 0, abyss: 0 };
  state.tides = [false, false, false, true, true];
  state.ramps.crest.lit = true;
  state.ramps.kelp.lit = true;
  state.save.active = true;
  state.save.msLeft = 7000;
  state.plunger.charge = 0.68;
  state.plunger.charging = true;
  state.skillShot.tier = { name: 'MID', points: 25000 };
  state.skillShot.shown = true;
  // Ball cradled on the right flipper; a faint aim guide to the lit
  // KELP-CHANNEL ramp; plunger compressed at ~68%.
  const ball = createBall(389, 792, 0, 0);
  ball.trail = [{ x: 389, y: 792 }];
  state.balls = [ball];
  state.aimGuide = { from: { x: 389, y: 792 }, to: { x: 300, y: 372 } };
  state.popups = [{ x: 400, y: 335, text: 'SKILL +25,000', life: 1, vy: -20 }];
  baseTable(state);
}

export function stageShot3(state, world) {
  state.mode = 'play';
  state.score = 520600;
  state.ballNum = 2;
  state.ballsLeft = 2;
  state.current = 4;
  state.pearls = 2;
  state.zones = { shallows: 1, kelp: 1, garden: 1, anemone: 1, abyss: 0 };
  state.tides = [false, false, false, false, true];
  state.ramps.crest.lit = true;
  state.ramps.kelp.lit = true;
  state.proof = proofForShot3();
  state.highscores = [
    { name: 'MARLIN', score: 1180000 },
    { name: 'CORAL', score: 940500 },
    { name: 'ANEMONE', score: 720300 },
    { name: 'JELLY', score: 610000 },
    { name: 'YOU', score: 520600 },
  ];
  const ball = createBall(240, 700, 120, -200);
  ball.trail = [
    { x: 228, y: 720 }, { x: 216, y: 740 }, { x: 204, y: 760 }, { x: 192, y: 780 },
  ];
  state.balls = [ball];
  state.popups = [{ x: 330, y: 185, text: 'ANEMONE FIELD WAKES', life: 1, vy: -20 }];
}

export function stageShot4(state, world) {
  state.mode = 'multiball';
  state.score = 980750;
  state.ballNum = 3;
  state.ballsLeft = 1;
  state.current = 5;
  state.pearls = 3;
  state.zones = { shallows: 1, kelp: 1, garden: 1, anemone: 1, abyss: 1 };
  state.tides = [false, false, false, false, false];
  state.ramps.crest.lit = true;
  state.ramps.kelp.lit = true;
  state.grandSpawnLit = false;
  state.jackpotLit = true;
  state.jackpotCollected = 250000;
  state.proof = proofForShot4();
  state.highscores = [
    { name: 'MARLIN', score: 1180000 },
    { name: 'YOU', score: 980750 },
    { name: 'CORAL', score: 940500 },
    { name: 'ANEMONE', score: 720300 },
    { name: 'JELLY', score: 610000 },
  ];
  // Three pearls in three different states, all outside the proof panel so
  // the multiball reads at a glance: one high on the REEF-CREST, one
  // cradled, one low by the coral garden.
  const b1 = createBall(340, 150, 420, -260);
  b1.trail = [
    { x: 520, y: 640 }, { x: 520, y: 520 }, { x: 500, y: 420 },
    { x: 460, y: 320 }, { x: 420, y: 260 }, { x: 380, y: 200 },
  ];
  const b2 = createBall(389, 792, 0, 0);
  b2.trail = [{ x: 389, y: 792 }];
  const b3 = createBall(150, 700, -180, 240);
  b3.trail = [
    { x: 195, y: 655 }, { x: 180, y: 670 }, { x: 165, y: 685 },
  ];
  state.balls = [b1, b2, b3];
  state.popups = [
    { x: 330, y: 170, text: 'JACKPOT +250,000', life: 1.4, vy: -24 },
    { x: 205, y: 262, text: '+750', life: 1, vy: -30 },
  ];
  state.bumpers[2].flash = 1;
  state.flashes = [{ x: 455, y: 300, r: 44, life: 0.8 }];
}

export function stageShot(state, world, n) {
  if (n === 1) stageShot1(state, world);
  else if (n === 2) stageShot2(state, world);
  else if (n === 3) stageShot3(state, world);
  else if (n === 4) stageShot4(state, world);
}
