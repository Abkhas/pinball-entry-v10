// Skill-shot tiers: the launch power band decides the award, and the middle
// band pays best. A launch is a shot worth aiming, not a button hold.
import { SKILL_SHOT_LOW, SKILL_SHOT_MID, SKILL_SHOT_HIGH } from './config.js';

export const SKILL_TIERS = [
  { name: 'LOW', min: 0, max: 0.62, points: SKILL_SHOT_LOW },
  { name: 'MID', min: 0.62, max: 0.78, points: SKILL_SHOT_MID },
  { name: 'HIGH', min: 0.78, max: 1.01, points: SKILL_SHOT_HIGH },
];

export function awardSkillShot(state) {
  const tier = state.skillShot.tier;
  if (!tier) return 0;
  state.ramps.kelp.lit = true;
  state.zones.kelp = 1;
  return tier.points;
}

export function skillShotLit(state) {
  return state.skillShot.shown;
}
