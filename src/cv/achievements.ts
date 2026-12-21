import type { Experience } from "../content/profile";

/**
 * A figure in a text: "581 PRs", "3.000 apps", "6 %". Versions don't count,
 * whether glued to letters ("11g") or after a product name ("Angular 2").
 */
const FIGURE =
  /(?<![\p{L}\d.,])(?<!\S\s+\p{Lu}\p{L}*\s)\d[\d.,]*(?![\p{L}\d])/u;

export const hasFigure = (text: string) => FIGURE.test(text);

/** The jobs with no achievement that has a figure in both languages. */
export const jobsWithoutFigure = <T extends Pick<Experience, "achievements">>(
  experience: T[],
): T[] =>
  experience.filter(
    (job) =>
      !job.achievements.some(({ es, en }) => hasFigure(es) && hasFigure(en)),
  );
