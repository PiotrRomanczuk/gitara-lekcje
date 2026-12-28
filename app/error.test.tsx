// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { site } from "@/lib/site";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

import ErrorPage from "./error";

afterEach(() => {
  cleanup();
  pathname = "/";
});

describe("app/error.tsx", () => {
  it("shows the phone link and calls reset on retry", () => {
    const reset = vi.fn();
    render(<ErrorPage error={new Error("x")} reset={reset} />);
    const call = screen.getByRole("link", { name: /Zadzwoń/ });
    expect(call.getAttribute("href")).toBe(site.phoneHref);
    fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it("uses English copy under /en", () => {
    pathname = "/en/guitar-lessons";
    render(<ErrorPage error={new Error("x")} reset={() => {}} />);
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
  });
});
