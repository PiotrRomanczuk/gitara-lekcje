import { describe, expect, it } from "vitest";
import { parseSource, parseWaitlist, submittedValues } from "./waitlist";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

const valid = { name: "Ania", contact: "600 100 200", who: "Dziecko", when: "wtorki po 17", rodo: "on" };

describe("parseWaitlist", () => {
  it("accepts a phone number with spaces", () => {
    const result = parseWaitlist(form(valid));
    expect(result.entry).toMatchObject({ name: "Ania", contact: "600 100 200", who: "Dziecko" });
  });

  it("accepts an e-mail and treats an empty 'who' as not chosen", () => {
    const result = parseWaitlist(form({ ...valid, contact: "ania@example.com", who: "" }));
    expect(result.entry?.who).toBeUndefined();
  });

  it("reports every missing required field with the copy from the design", () => {
    const result = parseWaitlist(form({ name: "  ", contact: "ania@", rodo: "" }));
    expect(result.errors).toEqual({
      name: "Podaj imię.",
      contact: "Podaj numer telefonu (9 cyfr) lub poprawny e-mail.",
      rodo: "Zaznacz zgodę, żebym mógł się z Tobą skontaktować.",
    });
  });

  it("rejects a phone number shorter than 9 digits", () => {
    expect(parseWaitlist(form({ ...valid, contact: "600 100" })).errors?.contact).toBeDefined();
  });

  it("rejects a 'who' value outside the offered options", () => {
    expect(parseWaitlist(form({ ...valid, who: "Kot" })).entry).toBeUndefined();
  });
});

describe("submittedValues", () => {
  it("returns what the user typed so the form can be refilled after an error", () => {
    expect(submittedValues(form({ name: "", contact: "ania@", when: "sobota", rodo: "on" }))).toEqual({
      name: "",
      contact: "ania@",
      when: "sobota",
      rodo: true,
    });
  });

  it("treats a missing checkbox as unchecked", () => {
    expect(submittedValues(form({ name: "Ania" })).rodo).toBe(false);
  });
});

describe("parseSource", () => {
  const withSource = (source: string) => form({ ...valid, source });

  it("keeps only known attribution keys from the hidden field", () => {
    expect(parseSource(withSource('{"gclid":"abc","landing":"/lekcje-gitary/zabki","x":"y"}'))).toEqual({
      gclid: "abc",
      landing: "/lekcje-gitary/zabki",
    });
  });

  it("returns an empty source for missing or broken JSON", () => {
    expect(parseSource(form(valid))).toEqual({});
    expect(parseSource(withSource("{nope"))).toEqual({});
    expect(parseSource(withSource("null"))).toEqual({});
  });
});
