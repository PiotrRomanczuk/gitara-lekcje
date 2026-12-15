// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const track = vi.fn();
type Handler = { action: string; callback: () => void };
let handlers: Handler[] = [];
const cal = (_cmd: string, handler: Handler) => handlers.push(handler);

vi.mock("@calcom/embed-react", () => ({ default: () => <div data-testid="cal" /> }));
vi.mock("@/lib/analytics", () => ({ track: (...a: unknown[]) => track(...a) }));
vi.mock("@/lib/cal", () => ({ bookingConfig: () => ({}), CAL_INLINE: "ns", initCal: () => Promise.resolve(cal) }));

import CalEmbed, { CAL_LOAD_TIMEOUT_MS } from "./CalEmbed";

beforeEach(() => {
  vi.useFakeTimers();
  handlers = [];
  track.mockReset();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("CalEmbed fallback", () => {
  it("shows the fallback with cal.com and tel: links and tracks calendar_error when nothing loads", async () => {
    render(<CalEmbed />);
    await act(() => vi.advanceTimersByTimeAsync(CAL_LOAD_TIMEOUT_MS + 100));
    const fallback = screen.getByTestId("cal-fallback");
    expect(fallback.querySelector('a[href^="https://cal.com/"]')).not.toBeNull();
    expect(fallback.querySelector('a[href^="tel:"]')).not.toBeNull();
    expect(track).toHaveBeenCalledWith("calendar_error", { placement: "inline", reason: "timeout" });
  });

  it("does not show the fallback when the calendar signals it loaded", async () => {
    render(<CalEmbed />);
    await act(() => vi.advanceTimersByTimeAsync(100));
    act(() => handlers.forEach((h) => h.callback()));
    await act(() => vi.advanceTimersByTimeAsync(CAL_LOAD_TIMEOUT_MS * 2));
    expect(screen.queryByTestId("cal-fallback")).toBeNull();
    expect(track).not.toHaveBeenCalled();
  });

  it("keeps the calendar mounted (hidden) after the timeout and drops the fallback when it loads late", async () => {
    render(<CalEmbed />);
    await act(() => vi.advanceTimersByTimeAsync(CAL_LOAD_TIMEOUT_MS + 100));
    expect(screen.getByTestId("cal-fallback")).not.toBeNull();
    expect(screen.getByTestId("cal").parentElement?.className).toContain("hidden");
    act(() => handlers.forEach((h) => h.callback()));
    expect(screen.queryByTestId("cal-fallback")).toBeNull();
    expect(screen.getByTestId("cal").parentElement?.className ?? "").not.toContain("hidden");
  });

  it("shows the English fallback for locale en, with the same links", async () => {
    render(<CalEmbed locale="en" />);
    await act(() => vi.advanceTimersByTimeAsync(CAL_LOAD_TIMEOUT_MS + 100));
    const fallback = screen.getByTestId("cal-fallback");
    expect(fallback.textContent).toContain("The calendar did not load");
    expect(fallback.querySelector('a[href^="https://cal.com/"]')).not.toBeNull();
    expect(fallback.querySelector('a[href^="tel:"]')).not.toBeNull();
  });
});
