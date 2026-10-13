import { describe, expect, it } from "vitest";
import { eastStops, transitFaq, westStops } from "./transit";

describe("dane dojazdu M2", () => {
  it("czasy to wielokrotność ok. 2 min, rosnące, a listy zaczynają się od sąsiadów Szwedzkiej", () => {
    for (const stops of [eastStops, westStops]) {
      stops.forEach((stop, i) => {
        expect(stop.minutes % 2).toBe(0);
        if (i > 0) expect(stop.minutes).toBeGreaterThan(stops[i - 1].minutes);
      });
    }
    expect(eastStops[0].station).toBe("Targówek Mieszkaniowy");
    expect(westStops[0].station).toBe("Dworzec Wileński");
  });

  it("FAQ nie używa słowa „dokładnie” i ma odpowiedzi dla Targówka, Bródna i Pragi-Południe", () => {
    const text = transitFaq.map((item) => `${item.q} ${item.a}`).join(" ");
    expect(text).not.toMatch(/dokładnie/i);
    expect(text).toMatch(/Targówk/);
    expect(text).toMatch(/Bródn/);
    expect(text).toMatch(/Praga-Południe|Pragi-Południe/);
  });
});
