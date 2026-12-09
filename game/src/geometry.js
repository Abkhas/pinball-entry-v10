// Table geometry: every wall, lane and named shot as segments and circles.
// The dome is approximated with short segments so collision is circle-vs-
// segment everywhere; the reef-crest and kelp-channel ramps are drawn paths
// with entry triggers and waypoint lists the ball follows when riding them.

export const REEF_CREST_PATH = [
  { x: 520, y: 640 }, { x: 545, y: 520 }, { x: 530, y: 400 },
  { x: 470, y: 290 }, { x: 380, y: 200 }, { x: 300, y: 160 },
  { x: 220, y: 190 }, { x: 160, y: 250 }, { x: 130, y: 330 },
  { x: 118, y: 420 },
];
export const REEF_CREST_ENTRY = { x: 520, y: 640, r: 26 };
export const REEF_CREST_EXIT = { x: 118, y: 420 };

export const KELP_CHANNEL_PATH = [
  { x: 150, y: 650 }, { x: 120, y: 540 }, { x: 118, y: 430 },
  { x: 170, y: 380 }, { x: 300, y: 372 }, { x: 430, y: 400 },
  { x: 500, y: 450 }, { x: 512, y: 540 },
];
export const KELP_CHANNEL_ENTRY = { x: 150, y: 650, r: 26 };
export const KELP_CHANNEL_EXIT = { x: 512, y: 540 };

export const JELLYFISH_SPINNER = { x: 468, y: 482, len: 34 };

export const TIDES_BANK = {
  x0: 108, y: 452, w: 30, h: 46, gap: 6,
  letters: ['T', 'I', 'D', 'E', 'S'],
};

export const ZONE_SPOTS = {
  shallows: { x: 148, y: 190, r: 42 },
  kelp: { x: 528, y: 470, r: 44 },
  garden: { x: 152, y: 566, r: 40 },
  anemone: { x: 330, y: 176, r: 58 },
  abyss: { x: 528, y: 668, r: 40 },
};

export function buildWalls() {
  const segs = [];
  const add = (x1, y1, x2, y2) => segs.push({ x1, y1, x2, y2 });
  // Dome arc, an ellipse spanning the whole table width (centre 361,330,
  // radii 291 x 260) so the plunger lane is part of the orbit: a launched
  // ball follows the dome over the top and drops into play.
  let px = 70, py = 330;
  for (let a = Math.PI + Math.PI / 16; a <= Math.PI * 2 + 0.001; a += Math.PI / 16) {
    const x = 361 + 291 * Math.cos(a);
    const y = 330 + 260 * Math.sin(a);
    add(px, py, x, y);
    px = x; py = y;
  }
  // Left wall down to the outlane shelf.
  add(70, 330, 70, 668);
  add(70, 668, 118, 700);
  add(118, 700, 118, 748);
  // Left outlane divider and inlane.
  add(128, 748, 168, 772);
  add(168, 772, 168, 800);
  // Left slingshot base wall.
  add(168, 800, 300, 798);
  // Right side: outer wall from the dome end all the way down (the lane's
  // right boundary — no wall may cross the lane), then the right wall.
  add(652, 330, 652, 800);
  add(590, 470, 590, 668);
  add(590, 668, 542, 700);
  add(542, 700, 542, 748);
  // Right outlane divider and inlane.
  add(532, 748, 492, 772);
  add(492, 772, 492, 800);
  add(492, 800, 360, 798);
  // Plunger lane divider (one-way: ball leaves at the top gap only).
  add(596, 360, 596, 800);
  add(596, 800, 652, 800);
  return segs;
}

export function buildSlingshots() {
  return [
    { // left coral-head slingshot housing
      points: [{ x: 150, y: 690 }, { x: 286, y: 742 }, { x: 286, y: 776 }, { x: 150, y: 736 }],
      kick: { x: 1, y: -0.6 },
    },
    { // right coral-head slingshot housing
      points: [{ x: 510, y: 690 }, { x: 374, y: 742 }, { x: 374, y: 776 }, { x: 510, y: 736 }],
      kick: { x: -1, y: -0.6 },
    },
  ];
}
