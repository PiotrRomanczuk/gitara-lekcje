import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OG_CARDS } from "@/lib/og";

const APP = join(process.cwd(), ".next/server/app");
const isBuilt = existsSync(join(APP, "index.html"));

const ROUTES = [
  { name: "/", html: "index.html", image: "opengraph-image.body", path: "/opengraph-image" },
  { name: "/en", html: "en.html", image: "en/opengraph-image.body", path: "/en/opengraph-image" },
];

describe("karty OG", () => {
  it("teksty nie zawierają cen ani godzin", () => {
    for (const card of Object.values(OG_CARDS)) {
      expect(JSON.stringify(card)).not.toMatch(/\d+\s*(zł|PLN)|\d{1,2}:\d{2}/);
    }
  });
});

// Wymaga wcześniejszego `npm run build` (lokalnie bez builda testy są pomijane, w CI brak builda to błąd).
describe.skipIf(!isBuilt && !process.env.CI)("OG po buildzie", () => {
  for (const route of ROUTES) {
    it(`${route.name}: meta og:image 1200×630 wskazuje wygenerowany obraz`, () => {
      const html = readFileSync(join(APP, route.html), "utf8");
      const meta = (property: string) => html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`))?.[1];
      expect(meta("og:image")).toMatch(new RegExp(`${route.path}(\\?[0-9a-f]+)?$`));
      expect(meta("og:image:width")).toBe("1200");
      expect(meta("og:image:height")).toBe("630");
    });

    it(`${route.name}: obraz to PNG 1200×630`, () => {
      const png = readFileSync(join(APP, route.image));
      expect(png.subarray(1, 4).toString()).toBe("PNG");
      expect(png.readUInt32BE(16)).toBe(1200);
      expect(png.readUInt32BE(20)).toBe(630);
      const meta = JSON.parse(readFileSync(join(APP, `${route.image.replace(".body", "")}.meta`), "utf8"));
      expect(meta.headers["content-type"]).toBe("image/png");
    });
  }
});
