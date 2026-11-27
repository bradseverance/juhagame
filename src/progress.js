import { houseWords } from './houseWords.js';

// Keep the original house prototype’s keys so a rebuild preserves scores on the same origin.
export const progressPrefix = 'juha-treasure-trail.house.v1.';

export function readLearnedWords() {
  try {
    return new Set(houseWords.filter(({ id }) => localStorage.getItem(progressPrefix + id) === '1').map(({ id }) => id));
  } catch {
    return new Set();
  }
}

export function saveLearnedWord(id) {
  try {
    localStorage.setItem(progressPrefix + id, '1');
  } catch {
    // React state preserves progress for the current visit when storage is unavailable.
  }
}

export function clearLearnedWords() {
  try {
    for (const { id } of houseWords) localStorage.removeItem(progressPrefix + id);
  } catch {
    // The room can still reset its in-memory progress.
  }
}
