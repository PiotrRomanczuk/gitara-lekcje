import { describe, expect, it } from "vitest";
import { calAttributionParams, nextAttribution, parseAttribution, sanitizeAttribution } from "./attribution";

const site = "https://gitarawarszawa.pl";

describe("parseAttribution", () => {
  it("reads UTM and the Google Ads click id from an ad click", () => {
    const url = new URL(`${site}/lekcje-gitary/targowek?utm_source=google&utm_medium=cpc&utm_campaign=dzielnice&gclid=Cj0abc`);
    const result = parseAttribution(url, "https://www.google.com/");
    expect(result.isCampaign).toBe(true);
    expect(result.attribution).toEqual({
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "dzielnice",
      gclid: "Cj0abc",
      landing: "/lekcje-gitary/targowek",
      referrer: "google.com",
    });
  });

  it("treats an organic visit as non-campaign and ignores internal referrers", () => {
    const result = parseAttribution(new URL(`${site}/poradnik`), `${site}/`);
    expect(result).toEqual({ attribution: { landing: "/poradnik" }, isCampaign: false });
  });

  it("caps very long values", () => {
    const result = parseAttribution(new URL(`${site}/?utm_term=${"a".repeat(500)}`), "");
    expect(result.attribution.utm_term).toHaveLength(120);
  });
});

describe("nextAttribution", () => {
  const stored = { utm_source: "google", gclid: "first", landing: "/" };

  it("keeps the stored campaign when the visitor moves on without parameters", () => {
    expect(nextAttribution(stored, parseAttribution(new URL(`${site}/cennik`), ""))).toBe(stored);
  });

  it("replaces the source on a new ad click", () => {
    const next = nextAttribution(stored, parseAttribution(new URL(`${site}/?gclid=second`), ""));
    expect(next).toEqual({ gclid: "second", landing: "/" });
  });

  it("stores the first organic entry when nothing is saved yet", () => {
    expect(nextAttribution(null, parseAttribution(new URL(`${site}/en`), "https://bing.com/"))).toEqual({
      landing: "/en",
      referrer: "bing.com",
    });
  });
});

describe("sanitizeAttribution", () => {
  it("drops unknown keys and non-string values", () => {
    expect(sanitizeAttribution({ gclid: "x", evil: "y", utm_source: 5, landing: " " })).toEqual({ gclid: "x" });
  });
});

describe("calAttributionParams", () => {
  it("sends everything as booking metadata and UTM also as native Cal.com params", () => {
    expect(calAttributionParams({ utm_source: "google", gclid: "abc", landing: "/" })).toEqual({
      "metadata[utm_source]": "google",
      utm_source: "google",
      "metadata[gclid]": "abc",
      "metadata[landing]": "/",
    });
  });
});
