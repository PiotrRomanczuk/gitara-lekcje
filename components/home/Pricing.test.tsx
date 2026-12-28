// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { site } from "@/lib/site";
import { Pricing } from "./Pricing";

afterEach(cleanup);

describe("Pricing contact", () => {
  it("offers SMS and phone next to the prices", () => {
    render(<Pricing />);
    expect(screen.getByRole("link", { name: "Napisz SMS" }).getAttribute("href")).toMatch(/^sms:\+48\d{9}$/);
    expect(screen.getByRole("link", { name: site.phoneDisplay }).getAttribute("href")).toBe(site.phoneHref);
  });
});
