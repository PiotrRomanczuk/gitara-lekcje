import { describe, expect, it } from "vitest";
import { nextStep } from "./cal-funnel";

describe("nextStep", () => {
  it("walks the booking funnel in order", () => {
    const events = ["__iframeReady", "linkReady", "bookerViewed", "slotsFetched", "__routeChanged", "bookingSuccessfulV2"];
    const steps = events.reduce<ReturnType<typeof nextStep>[]>((acc, event) => [...acc, nextStep(acc.at(-1) ?? "none", event)], []);
    expect(steps).toEqual(["none", "none", "viewed", "viewed", "interacted", "booked"]);
  });

  it("ignores route changes before the calendar is on screen", () => {
    expect(nextStep("none", "__routeChanged")).toBe("none");
  });

  it("counts a reopened popup as a new view", () => {
    expect(nextStep("none", "bookerReopened")).toBe("viewed");
  });

  it("does not step back once someone picked a day or booked", () => {
    expect(nextStep("interacted", "bookerViewed")).toBe("interacted");
    expect(nextStep("booked", "__routeChanged")).toBe("booked");
  });
});
