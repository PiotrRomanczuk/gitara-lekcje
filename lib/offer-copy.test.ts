import { describe, expect, it } from "vitest";
import { homeFaq, lessonNotes } from "./content";
import { enFaq } from "./en";

const answer = (items: { q: string; a: string }[], q: string) => items.find((item) => item.q === q)?.a ?? "";

describe("offer copy", () => {
  it("says a guitar is available for the first lesson, in both languages", () => {
    expect(answer(homeFaq, "Czy muszę mieć własną gitarę?")).toMatch(/pierwszą lekcję nie — gitarę mam na miejscu/);
    expect(answer(enFaq, "Do I need my own guitar?")).toMatch(/^Not for the first lesson/);
  });

  it("describes recording as consent-based, like the lesson terms", () => {
    expect(answer(homeFaq, "Nagrywasz lekcje?")).toMatch(/^Tylko za Twoją zgodą/);
    expect(lessonNotes).toMatch(/tylko za Twoją zgodą/);
  });

  it("promises free lessons only to students who meet the conditions", () => {
    const guarantee = answer(enFaq, "How does the guarantee work?");
    expect(guarantee).not.toMatch(/Otherwise/);
    expect(guarantee).toMatch(/If you meet the conditions/);
  });
});
