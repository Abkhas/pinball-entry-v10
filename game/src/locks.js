// Pearl locks and the GRAND SPAWN: when all five reef zones are awake, the
// next REEF-CREST completion seats a pearl. Three pearls open the spawn —
// three balls, jackpot lit on the REEF-CREST ramp at 5x.
import { PEARLS_NEEDED, JACKPOT } from './config.js';
import { tourComplete } from './zones.js';

export const PEARL_JACKPOT = JACKPOT;

export function tryLockPearl(state) {
  if (!tourComplete(state)) return false;
  if (state.pearls >= PEARLS_NEEDED) return false;
  state.pearls += 1;
  for (const key of Object.keys(state.zones)) state.zones[key] = 0;
  state.message = `PEARL ${state.pearls}/${PEARLS_NEEDED} SEATED`;
  state.messageMs = 2;
  if (state.pearls >= PEARLS_NEEDED) {
    state.grandSpawnLit = true;
    state.message = 'GRAND SPAWN READY';
    state.messageMs = 2.5;
  }
  return true;
}

export function pearlsLit(state) {
  return state.pearls;
}

export function spawnReady(state) {
  return state.grandSpawnLit;
}
