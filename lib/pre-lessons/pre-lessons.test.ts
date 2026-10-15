import { describe, expect, it } from "vitest";
import { findPreLesson, preLessonForLevel, preLessons } from ".";

const CAL_LEVELS = ["Zaczynam od zera", "Podstawowy", "Średniozaawansowany", "Zaawansowany"];

describe("lekcje wstępne", () => {
  it("każda odpowiedź o poziom z Cal.com ma swoją lekcję, a brak odpowiedzi daje „od zera”", () => {
    expect(CAL_LEVELS.map((level) => preLessonForLevel(level).slug)).toEqual(["od-zera", "podstawy", "dalej", "dalej"]);
    expect(preLessonForLevel(null).slug).toBe("od-zera");
    expect(preLessonForLevel("coś innego").slug).toBe("od-zera");
  });

  it("chwyty mają 6 pozycji (E A D G H e) zapisanych jako x lub próg", () => {
    for (const lesson of preLessons) {
      for (const chord of lesson.sections.flatMap((section) => section.chords ?? [])) {
        expect(chord.frets, chord.name).toMatch(/^[x0-9]{6}$/);
      }
    }
  });

  it("plan ćwiczeń to 15 minut dziennie — tyle, ile obiecuje oferta", () => {
    for (const lesson of preLessons) {
      expect(lesson.practice.reduce((sum, step) => sum + step.minutes, 0), lesson.slug).toBe(15);
    }
  });

  it("tabulatura ma 6 strun tej samej długości", () => {
    const tab = findPreLesson("dalej")?.sections.find((section) => section.tab)?.tab ?? [];
    expect(tab).toHaveLength(6);
    expect(new Set(tab.map((row) => row.length)).size).toBe(1);
  });
});
