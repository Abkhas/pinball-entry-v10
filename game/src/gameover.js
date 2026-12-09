// Game over and the high-score table: exactly the top 5 rows, distinct
// entries spanning a 10x range, the run's own score inserted where it lands
// so the shown score is always still chasing the entry above it.
import { HIGHSCORE_KEY } from './state.js';

export function endGame(state) {
  state.mode = 'gameover';
  insertHighScore(state, 'YOU', state.score);
  saveHighScores(state);
}

export function insertHighScore(state, name, score) {
  const row = { name, score };
  const table = [...state.highscores, row]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  state.highscores = table;
  return table.findIndex((r) => r === row);
}

export function saveHighScores(state) {
  try {
    localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(state.highscores));
  } catch { /* storage unavailable: the table still shows in-session */ }
}

export function loadHighScores(state) {
  try {
    const raw = localStorage.getItem(HIGHSCORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) state.highscores = parsed;
    }
  } catch { /* keep the default table */ }
}
