import { describe, expect, it } from "vitest";
import { breadcrumbSchema, localBusinessSchema, organizationSchema } from "./schema";
import { site } from "./site";

describe("breadcrumbSchema", () => {
  it("numeruje pozycje od 1 i buduje pełne adresy", () => {
    const schema = breadcrumbSchema([
      { name: "Strona główna", path: "/" },
      { name: "Poradnik", path: "/poradnik" },
    ]);
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Strona główna", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Poradnik", item: `${site.url}/poradnik` },
    ]);
  });
});

describe("organizationSchema", () => {
  it("ma logo o rozmiarze wymaganym przez Google (≥112 px) i to samo @id co parentOrganization firmy", () => {
    const org = organizationSchema();
    expect(org.logo.url).toBe(`${site.url}/logo.svg`);
    expect(org.logo.width).toBeGreaterThanOrEqual(112);
    expect(localBusinessSchema().parentOrganization).toEqual({ "@id": org["@id"] });
  });
});

describe("localBusinessSchema", () => {
  it("ma godziny otwarcia, współrzędne i mapę — dane do dopasowania z wizytówką Google", () => {
    const business = localBusinessSchema();
    expect(business.openingHoursSpecification[0]).toMatchObject({ "@type": "OpeningHoursSpecification", opens: "18:30", closes: "21:30" });
    expect(business.geo).toMatchObject({ "@type": "GeoCoordinates" });
    expect(business.hasMap).toMatch(/^https:\/\/www\.google\.com\/maps/);
  });
});
