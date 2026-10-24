import { describe, expect, it } from "vitest";
import { parseConversions } from "./ads";

describe("parseConversions", () => {
  it("maps tracked events to Google Ads send_to targets", () => {
    expect(parseConversions("AW-123456789", "booking_success:AbC-1, waitlist_signup:XyZ_2")).toEqual({
      booking_success: "AW-123456789/AbC-1",
      waitlist_signup: "AW-123456789/XyZ_2",
    });
  });

  it("ignores unknown events, empty labels and labels with odd characters", () => {
    expect(parseConversions("AW-1", "cta_click:A,booking_success:,phone_click:a'b,foo:B")).toEqual({});
  });

  it("returns nothing without a valid Ads account id", () => {
    expect(parseConversions(undefined, "booking_success:A")).toEqual({});
    expect(parseConversions("G-CEES6S3DVQ", "booking_success:A")).toEqual({});
  });
});
