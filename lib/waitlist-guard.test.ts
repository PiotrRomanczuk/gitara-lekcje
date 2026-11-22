import { describe, expect, it } from "vitest";
import { assertWaitlistDeliverable } from "./waitlist-guard";

describe("assertWaitlistDeliverable", () => {
  it("throws when the schedule is full and the webhook is missing or blank", () => {
    expect(() => assertWaitlistDeliverable({ isScheduleFull: true, webhookUrl: undefined })).toThrow(/WAITLIST_WEBHOOK_URL jest pusty/);
    expect(() => assertWaitlistDeliverable({ isScheduleFull: true, webhookUrl: "  " })).toThrow(/pusty/);
  });

  it("throws when the schedule is full and the webhook is not an https URL", () => {
    for (const webhookUrl of ["http://example.com/hook", "śmieci", "ftp://example.com"]) {
      expect(() => assertWaitlistDeliverable({ isScheduleFull: true, webhookUrl })).toThrow(/https:\/\//);
    }
  });

  it("passes when the schedule is full and the webhook is a valid https URL", () => {
    expect(() => assertWaitlistDeliverable({ isScheduleFull: true, webhookUrl: "https://example.com/hook" })).not.toThrow();
  });

  it("passes when the schedule is not full, with or without a webhook", () => {
    expect(() => assertWaitlistDeliverable({ isScheduleFull: false, webhookUrl: undefined })).not.toThrow();
    expect(() => assertWaitlistDeliverable({ isScheduleFull: false, webhookUrl: "http://nope" })).not.toThrow();
  });
});
