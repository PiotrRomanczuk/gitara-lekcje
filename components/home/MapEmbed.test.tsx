import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MapEmbed } from "./MapEmbed";

describe("MapEmbed bez zgody", () => {
  const html = renderToStaticMarkup(<MapEmbed />);

  it("nie zagnieżdża przycisku w elemencie role=img", () => {
    const img = html.match(/<div[^>]*role="img"[^>]*>([\s\S]*?)<\/div>/);
    expect(img).not.toBeNull();
    expect(img?.[1]).not.toContain("<button");
  });

  it("przycisk ma nazwę i wysokość min. 44 px", () => {
    const button = html.match(/<button[^>]*>([\s\S]*?)<\/button>/);
    expect(button?.[0]).toContain("min-h-11");
    expect(button?.[1]).toBe("Pokaż mapę");
  });
});
