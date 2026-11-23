import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ArticleTable } from "@/components/article/ArticleTable";

describe("przewijana tabela", () => {
  it("jest regionem dostępnym z klawiatury z nazwą z podpisu", () => {
    const html = renderToStaticMarkup(<ArticleTable head={["A", "B"]} rows={[["1", "2"]]} caption="Ceny" />);
    expect(html).toContain('role="region"');
    expect(html).toContain('aria-label="Ceny"');
    expect(html).toContain('tabindex="0"');
  });

  it("bez podpisu nazwa pochodzi z nagłówków", () => {
    const html = renderToStaticMarkup(<ArticleTable head={["Kiedy", "Ile"]} rows={[["x", "y"]]} />);
    expect(html).toContain('aria-label="Kiedy, Ile"');
  });
});
