import { describe, expect, it } from "vitest";
import { hasFigure, jobsWithoutFigure } from "./achievements";

describe("hasFigure", () => {
  it.each([
    "Hice merge de 581 PRs",
    "Más de 3.000 apps",
    "More than 3,000 apps",
    "Cerca del 6 % perdido",
    "About 6% lost",
    "Evalué 4 servidores",
  ])("finds the figure in %j", (text) => {
    expect(hasFigure(text)).toBe(true);
  });

  it.each([
    "Fixed bugs in production",
    "Built the app with Angular 2, Ionic 2 and TypeScript",
    "Deployed on Oracle WebLogic 11g",
    "Stored the files in S3",
  ])("finds none in %j", (text) => {
    expect(hasFigure(text)).toBe(false);
  });
});

describe("jobsWithoutFigure", () => {
  it("returns the jobs whose achievements lack a figure in either language", () => {
    const withFigure = {
      achievements: [
        { es: "Sin cifra", en: "No figure" },
        { es: "Corregí 3 sources", en: "Fixed 3 sources" },
      ],
    };
    const onlySpanish = {
      achievements: [{ es: "Corregí 3 sources", en: "Fixed the sources" }],
    };
    expect(jobsWithoutFigure([withFigure, onlySpanish])).toEqual([onlySpanish]);
  });
});
