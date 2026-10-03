import { describe, expect, it } from "vitest";
import { availabilityText, countLessons, formatSlot, remainingLessons, summarize } from "./availability";

// Środa 4.11.2026, 12:00 w Warszawie (CET, UTC+1).
const now = new Date("2026-11-04T12:00:00+01:00");
const at = (iso: string) => new Date(iso);
const slots = (...isos: string[]) => isos.map((start) => ({ start }));

describe("countLessons", () => {
  it("does not count overlapping 30-minute starts as separate lessons", () => {
    const evening = ["18:30", "19:00", "19:30", "20:00", "20:30"].map((t) => at(`2026-11-04T${t}:00+01:00`));
    expect(countLessons(evening, 60)).toBe(3); // 18:30, 19:30, 20:30
  });

  it("counts a gap between busy blocks as one lesson", () => {
    expect(countLessons([at("2026-11-04T19:30:00+01:00")], 60)).toBe(1);
  });
});

describe("summarize", () => {
  it("counts only the 7-day window, but finds the next slot in the whole range", () => {
    const result = summarize(
      {
        "2026-11-04": slots("2026-11-04T10:00:00+01:00", "2026-11-04T19:00:00+01:00", "2026-11-04T19:30:00+01:00"),
        "2026-11-05": slots("2026-11-05T18:30:00+01:00"),
        "2026-11-20": slots("2026-11-20T18:30:00+01:00"),
      },
      60,
      7,
      now,
    );
    // 10:00 już minęła; 19:00 i 19:30 to jedna lekcja; 20.11 jest poza oknem.
    expect(result).toEqual({ lessonCount: 2, nextSlot: at("2026-11-04T19:00:00+01:00") });
  });

  it("returns no next slot when the calendar is empty", () => {
    expect(summarize({}, 60, 7, now)).toEqual({ lessonCount: 0, nextSlot: null });
  });
});

describe("availabilityText", () => {
  const next = at("2026-11-04T19:00:00+01:00");

  it("shows the count when few lessons are left", () => {
    expect(availabilityText({ lessonCount: 3, nextSlot: next }, 10, now)).toBe(
      "Zostały 3 wolne terminy w najbliższym tygodniu",
    );
  });

  it("shows the nearest slot when there are many free lessons", () => {
    expect(availabilityText({ lessonCount: 25, nextSlot: next }, 10, now)).toBe("Najbliższy wolny termin: dziś, 19:00");
  });

  it("points to the first free date when the week is full", () => {
    const later = at("2026-11-20T18:30:00+01:00");
    expect(availabilityText({ lessonCount: 0, nextSlot: later }, 10, now)).toBe(
      "Na najbliższy tydzień brak miejsc — pierwszy wolny termin: piątek, 20.11, 18:30",
    );
  });

  it("renders nothing without any free slot", () => {
    expect(availabilityText({ lessonCount: 0, nextSlot: null }, 10, now)).toBeNull();
  });
});

describe("remainingLessons", () => {
  it.each([
    [1, "Został 1 wolny termin"],
    [3, "Zostały 3 wolne terminy"],
    [5, "Zostało 5 wolnych terminów"],
    [12, "Zostało 12 wolnych terminów"],
    [22, "Zostały 22 wolne terminy"],
  ])("uses the Polish plural for %i", (n, text) => {
    expect(remainingLessons(n)).toBe(text);
  });
});

describe("formatSlot", () => {
  it("says 'jutro' for tomorrow in Warsaw time", () => {
    expect(formatSlot(at("2026-11-05T18:30:00+01:00"), now)).toBe("jutro, 18:30");
  });
});
