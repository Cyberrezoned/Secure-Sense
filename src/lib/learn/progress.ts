'use client';

import { useSyncExternalStore } from 'react';

export type ProjectEntry = { link: string; notes: string; submittedAt: string };
export type Progress = {
  /** Account the saved record belongs to; null before anyone signs in. */
  owner: string | null;
  name: string;
  done: string[];
  quizzes: Record<string, number>;
  projects: Record<string, ProjectEntry>;
};

const KEY = 'sulezeen-learn-v1';
export const emptyProgress: Progress = { owner: null, name: '', done: [], quizzes: {}, projects: {} };

const listeners = new Set<() => void>();
let cache: Progress | null = null;

/** Accept only the expected shape; stored or remote data may be old or edited. */
export function normalise(value: unknown): Progress {
  const data = (value && typeof value === 'object' ? value : {}) as Partial<Progress>;
  return {
    owner: typeof data.owner === 'string' ? data.owner : null,
    name: typeof data.name === 'string' ? data.name.slice(0, 80) : '',
    done: Array.isArray(data.done) ? data.done.filter((item): item is string => typeof item === 'string') : [],
    quizzes: data.quizzes && typeof data.quizzes === 'object' ? data.quizzes : {},
    projects: data.projects && typeof data.projects === 'object' ? data.projects : {},
  };
}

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
  const quizzes = { ...remote.quizzes };
  for (const [id, score] of Object.entries(local.quizzes)) quizzes[id] = Math.max(score, quizzes[id] ?? 0);
  return {
    owner: remote.owner ?? local.owner,
    name: local.name || remote.name,
    done: [...new Set([...remote.done, ...local.done])],
    quizzes,
    projects: { ...remote.projects, ...local.projects },
  };
}
