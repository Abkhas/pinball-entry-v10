// LUMENREEF table dimensions and tuning constants. Logical units: the table is
// 660 wide, 880 tall; the canvas scales it to fit the window.
export const TABLE_WIDTH = 660;
export const TABLE_HEIGHT = 880;
export const SCORE_STRIP_HEIGHT = 64;
export const PLAYFIELD_TOP = 64;

// Physics tuning.
export const GRAVITY = 1500;
export const BALL_RADIUS = 9;
export const RESTITUTION = 0.42;
export const WALL_FRICTION = 0.995;
export const MAX_BALL_SPEED = 1500;
export const SUBSTEPS = 4;
export const FIXED_DT = 1 / 240;

// Flippers.
export const FLIPPER_LENGTH = 64;
export const FLIPPER_REST_ANGLE = 0.52;
export const FLIPPER_SNAP_ANGLE = -0.5;
export const FLIPPER_SNAP_TIME = 0.06;
export const FLIPPER_ANGULAR_SPEED = 22;
export const LEFT_FLIPPER_PIVOT = { x: 300, y: 798 };
export const RIGHT_FLIPPER_PIVOT = { x: 360, y: 798 };

// Drain and lanes.
export const DRAIN_Y = 852;
export const PLUNGER_LANE_X0 = 604;
export const PLUNGER_LANE_X1 = 648;
export const PLUNGER_REST_Y = 800;

// Scoring values.
export const POP_BUMPER_HITS = 150;
export const SLINGSHOT_HITS = 100;
export const ROLLOVER_HITS = 250;
export const DROP_TARGET_HITS = 500;
export const SPINNER_HITS = 100;
export const RAMP_CREST_HITS = 5000;
export const RAMP_KELP_HITS = 3000;
export const SKILL_SHOT_LOW = 5000;
export const SKILL_SHOT_MID = 25000;
export const SKILL_SHOT_HIGH = 10000;
export const JACKPOT = 250000;
export const PEARLS_NEEDED = 3;
export const ZONES_NEEDED = 5;

// Ball save and tilt.
export const BALL_SAVE_MS = 12000;
export const BALL_SAVE_COUNTDOWN_MS = 12000;
export const TILT_WARNING_LIMIT = 3;
export const NUDGE_COOLDOWN_MS = 350;

// Multiplier ladder.
export const CURRENT_MAX = 5;
export const CURRENT_DECAY_MS = 6000;

// Proof-screen score story: one run, four shots, every number sums exactly.
export const SHOT_SCORES = [95400, 310250, 520600, 980750];
export const PROOF_BASE = 296400;
export const PROOF_BONUS = 142200;
export const PROOF_MULTIPLIER = 82000;
export const MULTIBALL_JACKPOT_PART = 250000;
export const MULTIBALL_SPAWN_PART = 210150;
