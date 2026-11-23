import { describe, expect, it } from "vitest";
import { localBusinessSchema } from "../schema";
import { findLocation, locationList, servedAreas } from ".";
import { locationServiceSchema } from "./schema";
import { m1Minutes, m1Stations, m2Minutes, m2Stations } from "./metro";

describe("czasy metra", () => {
  it("M2 zgadza się z sekcją dojazdu na stronie głównej (2 min na stację)", () => {
    expect(m2Minutes("Dworzec Wileński")).toBe(2);
    expect(m2Minutes("Bródno")).toBe(10);
    expect(m2Minutes("Świętokrzyska")).toBe(10);
    expect(m2Minutes("Rondo Daszyńskiego")).toBe(14);
  });

  it("M1 = dojazd do Świętokrzyskiej + przesiadka + 10 min M2", () => {
    expect(m1Minutes("Świętokrzyska")).toBe(15);
    expect(m1Minutes("Centrum")).toBe(17);
    expect(m1Minutes("Kabaty")).toBe(39);
    expect(m1Minutes("Młociny")).toBe(31);
  });

  it("listy mają 18 stacji M2 i 21 stacji M1 bez duplikatów", () => {
    expect(new Set(m2Stations.map((s) => s.name)).size).toBe(18);
    expect(new Set(m1Stations.map((s) => s.name)).size).toBe(21);
  });

  it("nieznana stacja rzuca błąd zamiast liczyć 0 min", () => {
    expect(() => m2Minutes("Wilanów")).toThrow();
  });
});

describe("strony dojazdowe", () => {
  it("tytuł ≤ 60 i description ≤ 160 znaków (bez ucinania w Google)", () => {
    for (const location of locationList) {
      expect(location.title.length, location.slug).toBeLessThanOrEqual(60);
      expect(location.description.length, location.slug).toBeLessThanOrEqual(160);
    }
  });

  it("tytuł i H1 zaczynają się od frazy z popytem w Keyword Plannerze (2026-10-24)", () => {
    for (const location of locationList) {
      expect(location.title, location.slug).toMatch(/^Nauka gry na gitarze /);
      expect(location.h1, location.slug).toMatch(/^Nauka gry na gitarze /);
    }
  });

  it("każda strona ma własną trasę i FAQ, a pytania nie powtarzają się między stronami", () => {
    const questions = locationList.flatMap((location) => location.faq.map((item) => item.q));
    expect(new Set(questions).size).toBe(questions.length);
    for (const location of locationList) {
      expect(location.route.length, location.slug).toBeGreaterThanOrEqual(2);
      expect(location.faq.length, location.slug).toBeGreaterThanOrEqual(1);
    }
  });

  it("Praga-Północ: ≥ 300 słów własnej treści i bez metrów ani minut dojazdu", () => {
    const page = findLocation("praga-polnoc");
    if (!page) throw new Error("brak strony praga-polnoc");
    const text = [page.lead, ...(page.about ?? []), ...page.route.map((s) => s.text), ...page.faq.map((f) => f.a)].join(" ");
    expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(300);
    // Czas lekcji w cenniku („60 min”) to nie czas dojazdu.
    expect(text.replace(/ zł \/ \d+ min/g, "")).not.toMatch(/\d+\s*(m\b|metr|min\b|minut)/i);
  });

  it("Targówek i linia M2: ≥ 300 słów własnej treści (bramka stron lokalnych)", () => {
    for (const slug of ["targowek", "metro-m2"]) {
      const page = findLocation(slug);
      if (!page) throw new Error(`brak strony ${slug}`);
      const text = [page.lead, ...(page.about ?? []), ...page.route.map((s) => s.text), ...page.faq.map((f) => f.a)].join(" ");
      expect(text.split(/\s+/).length, slug).toBeGreaterThanOrEqual(300);
    }
  });

  it("slug zgadza się z kluczem, a nieznany slug nie znajduje strony", () => {
    for (const location of locationList) expect(findLocation(location.slug)).toBe(location);
    expect(findLocation("constructor")).toBeUndefined();
  });

  it("obsługiwane okolice trafiają do areaServed LocalBusiness", () => {
    const areaServed = localBusinessSchema().areaServed;
    for (const area of ["Targówek", "Białołęka", "Marki", "Ząbki", "Zielonka"]) {
      expect(servedAreas).toContain(area);
      expect(areaServed).toContain(area);
    }
  });

  it("usługa na stronie dojazdowej wskazuje firmę ze strony głównej i ma cenę", () => {
    const targowek = findLocation("targowek");
    if (!targowek) throw new Error("brak strony targowek");
    const service = locationServiceSchema(targowek, "/lekcje-gitary/targowek");
    expect(service.provider).toEqual({ "@id": localBusinessSchema()["@id"] });
    expect(service.url).toBe("https://gitarawarszawa.pl/lekcje-gitary/targowek");
    expect(service.areaServed).toContain("Targówek");
    expect(service.offers.priceCurrency).toBe("PLN");
  });

  it("linie metra nie deklarują areaServed (nie obsługują konkretnej dzielnicy)", () => {
    const metro = locationList.find((location) => location.served.length === 0);
    if (!metro) throw new Error("brak strony linii metra");
    expect(locationServiceSchema(metro, "/x")).not.toHaveProperty("areaServed");
  });
});
