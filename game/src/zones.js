// The REEF TOUR: five zones, each a drawn place on the table with its own
// glow and its own progress insert — not thin edge labels. Completing a zone
// lights its insert; all five lit wakes the pearl locks. Each zone has a
// distinct reward so the tour is a branching path, not a progress bar.
import { ZONE_SPOTS } from './geometry.js';

export const REEF_TOUR = [
  { id: 'shallows', name: 'SHALLOWS', reward: 'ROLLOVER +250', spot: ZONE_SPOTS.shallows },
  { id: 'kelp', name: 'KELP FOREST', reward: 'CHANNEL +3000', spot: ZONE_SPOTS.kelp },
  { id: 'garden', name: 'CORAL GARDEN', reward: 'TIDES +500', spot: ZONE_SPOTS.garden },
  { id: 'anemone', name: 'ANEMONE FIELD', reward: 'CREST +5000', spot: ZONE_SPOTS.anemone },
  { id: 'abyss', name: 'ABYSSAL VENT', reward: 'JELLYFISH +100', spot: ZONE_SPOTS.abyss },
];

export function zonesLit(state) {
  return REEF_TOUR.filter((z) => state.zones[z.id] >= 1).length;
}

export function tourComplete(state) {
  return zonesLit(state) >= 5;
}

export function lightZone(state, id) {
  if (state.zones[id] < 1) {
    state.zones[id] = 1;
    const zone = REEF_TOUR.find((z) => z.id === id);
    state.message = `${zone.name} WAKES`;
    state.messageMs = 1.6;
  }
}
