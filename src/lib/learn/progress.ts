'use client';

import { useSyncExternalStore } from 'react';

import { emptyProgress, normalise, type Progress } from './progress-shape';

export { emptyProgress, normalise, type DailyAttempt, type Progress, type ProjectEntry } from './progress-shape';

const KEY = 'sulezeen-learn-v1';
const listeners = new Set<() => void>();
let cache: Progress | null = null;

export function readProgress(): Progress {
  if (cache) return cache;
  try {
    cache = normalise(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    cache = emptyProgress;
  }
  return cache;
}

export function writeProgress(change: (current: Progress) => Progress) {
  cache = change(readProgress());
  // Storage can be blocked; progress then lasts for this visit only.
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* keep the in-memory copy */ }
  listeners.forEach(listener => listener());
}

export function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export const useProgress = () => useSyncExternalStore(subscribeProgress, readProgress, () => emptyProgress);

/** Combine two records without losing completed work from either. */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const challenges = { ...remote.challenges };
  for (const [id, attempt] of Object.entries(local.challenges)) {
    const previous = challenges[id];
    if (!previous || attempt.answers.length > previous.answers.length) challenges[id] = attempt;
  }
  const quizzes = { ...remote.quizzes };
  for (const [id, score] of Object.entries(local.quizzes)) quizzes[id] = Math.max(score, quizzes[id] ?? 0);
  return {
    challenges,
    labs: [...new Set([...remote.labs, ...local.labs])],
    legacyXp: Math.max(local.legacyXp, remote.legacyXp),
    owner: remote.owner ?? local.owner,
    name: local.name || remote.name,
    done: [...new Set([...remote.done, ...local.done])],
    quizzes,
    projects: { ...remote.projects, ...local.projects },
  };
}
