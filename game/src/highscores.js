// High-score table helpers: rank lookup and the "chasing" line the proof
// screen prints — the run's score against the entry directly above it.
export function rankOf(state, score) {
  let rank = 1;
  for (const row of state.highscores) {
    if (score < row.score) rank += 1;
    else break;
  }
  return rank;
}

export function chasingLine(state, score) {
  const above = state.highscores.find((row) => row.score > score);
  if (!above) return 'TOP OF THE REEF';
  const gap = above.score - score;
  return `CHASING ${above.name} — ${gap.toLocaleString('en-US')} TO GO`;
}

export function topFive(state) {
  return state.highscores.slice(0, 5);
}
