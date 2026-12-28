import { expect, test } from "@playwright/test";

test("nieistniejąca strona: 404, jeden title, jeden robots noindex, bez canonicala i og:image", async ({ request }) => {
  const response = await request.get("/nie-ma-takiej-strony");
  expect(response.status()).toBe(404);
  const html = await response.text();
  expect(html.match(/<title>/g)).toHaveLength(1);
  const robots = html.match(/<meta name="robots"[^>]*>/g) ?? [];
  expect(robots).toHaveLength(1);
  expect(robots[0]).toContain("noindex");
  expect(html).not.toContain('rel="canonical"');
  expect(html).not.toContain("og:image");
  for (const href of ["/", "/poradnik", "/lekcje-gitary"]) expect(html).toContain(`href="${href}"`);
});
