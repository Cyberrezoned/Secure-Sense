/** The saved progress record, shared by the browser store and server-side follow-up emails. */
export type ProjectEntry = { link: string; notes: string; submittedAt: string };
export type DailyAttempt = { answers: number[]; xp: number };
export type Progress = {
  labs: string[];
  challenges: Record<string, DailyAttempt>;
  legacyXp: number;
  /** Account the saved record belongs to; null before anyone signs in. */
  owner: string | null;
  name: string;
  done: string[];
  quizzes: Record<string, number>;
  projects: Record<string, ProjectEntry>;
};

export const emptyProgress: Progress = { owner: null, name: '', done: [], quizzes: {}, projects: {}, labs: [], challenges: {}, legacyXp: 0 };

/** Accept only the expected shape; stored or remote data may be old or edited. */
export function normalise(value: unknown): Progress {
  const data = (value && typeof value === 'object' ? value : {}) as Partial<Progress>;
  return {
    labs: Array.isArray(data.labs) ? data.labs.filter((slug): slug is string => typeof slug === 'string') : [],
    challenges: Object.fromEntries(Object.entries(data.challenges ?? {}).filter(([, item]) =>
      item && Array.isArray(item.answers) && item.answers.every(n => Number.isInteger(n) && n >= 0) &&
      Number.isSafeInteger(item.xp) && item.xp >= 0)),
    legacyXp: Number.isSafeInteger(data.legacyXp) && (data.legacyXp ?? 0) > 0 ? data.legacyXp! : 0,
    owner: typeof data.owner === 'string' ? data.owner : null,
    name: typeof data.name === 'string' ? data.name.slice(0, 80) : '',
    done: Array.isArray(data.done) ? data.done.filter((item): item is string => typeof item === 'string') : [],
    quizzes: data.quizzes && typeof data.quizzes === 'object' ? data.quizzes : {},
    projects: data.projects && typeof data.projects === 'object' ? data.projects : {},
  };
}
