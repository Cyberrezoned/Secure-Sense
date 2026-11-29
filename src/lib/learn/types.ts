/**
 * Course content types.
 *
 * Lesson bodies use a small markup read by `components/learn/lesson-body.tsx`:
 * `## ` heading, `- ` bullet, `1. ` numbered step, `> ` note, `~~~` code fence,
 * blank line between paragraphs.
 */
export type Question = { q: string; options: string[]; answer: number; why: string };

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  body: string;
  activity: string;
  takeaways: string[];
};

export type Module = { slug: string; title: string; summary: string; lessons: Lesson[]; quiz: Question[] };

export type Course = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  level: string;
  audience: string;
  prerequisites: string[];
  outcomes: string[];
  /** Slug of the course a learner must finish first. Advanced courses unlock this way. */
  requires?: string;
  modules: Module[];
  project: { title: string; brief: string; deliverables: string[]; checks: string[] };
};
