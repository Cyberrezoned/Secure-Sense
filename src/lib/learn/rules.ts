/** Shared by the server grader and the browser. */
export const PASS_PERCENT = 70;
export const stepId = (course: string, step: string) => `${course}/${step}`;

/** A course stage is finished when every lesson and quiz step is marked done. */
export const stageComplete = (done: string[], course: string, steps: string[]) =>
  steps.every(step => done.includes(stepId(course, step)));
