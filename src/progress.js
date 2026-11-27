import { stops } from './stops.js';

const journeyKey = 'juha-treasure-trail.village.v1';

// This preserves existing house scores and gives each new stop its own keys.
function progressPrefix(stop) {
  return `juha-treasure-trail.${stop.id}.v1.`;
}

export function isProgressKey(key) {
  return key === null || Object.values(stops).some(stop => key.startsWith(progressPrefix(stop)));
}

export function readLearnedWords(stop) {
  try {
    return new Set(stop.words.filter(({ id }) => localStorage.getItem(progressPrefix(stop) + id) === '1').map(({ id }) => id));
  } catch {
    return new Set();
  }
}

export function readAllProgress() {
  return Object.fromEntries(Object.values(stops).map(stop => [stop.id, readLearnedWords(stop)]));
}

export function saveLearnedWord(stop, id) {
  try {
    localStorage.setItem(progressPrefix(stop) + id, '1');
  } catch {
    // React state preserves progress for the current visit when storage is unavailable.
  }
}

export function clearLearnedWords(stop) {
  try {
    for (const { id } of stop.words) localStorage.removeItem(progressPrefix(stop) + id);
  } catch {
    // The stop can still reset its in-memory progress.
  }
}

export function readJourney(houseComplete) {
  try {
    const saved = JSON.parse(localStorage.getItem(journeyKey));
    if (saved?.mapUnlocked === true) {
      const view = ['house', 'story', 'map', 'outside'].includes(saved.view) ? saved.view : 'map';
      return { view, mapUnlocked: true };
    }
  } catch {
    // Start from the learner’s house progress if storage is unavailable.
  }
  return { view: houseComplete ? 'story' : 'house', mapUnlocked: false };
}

export function saveJourney(journey) {
  try {
    localStorage.setItem(journeyKey, JSON.stringify(journey));
  } catch {
    // The current view still works without storage.
  }
}
