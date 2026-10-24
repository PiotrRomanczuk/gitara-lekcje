"use server";

import { site } from "@/lib/site";
import { parseSource, parseWaitlist, submittedValues, type WaitlistState } from "@/lib/waitlist";

/**
 * Zapis na listę oczekujących. Wpis trafia na adres z WAITLIST_WEBHOOK_URL
 * (np. endpoint w Strummy albo automatyzacja wysyłająca maila); bez niego formularz zgłasza błąd.
 * `attribution` = skąd przyszła wizyta (UTM, gclid, pierwsza podstrona) — do porównania kanałów i dzielnic.
 */
export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const parsed = parseWaitlist(formData);
  const values = submittedValues(formData);
  if (parsed.errors) return { status: "invalid", errors: parsed.errors, values };

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[waitlist] WAITLIST_WEBHOOK_URL is not set — entry not delivered");
    return { status: "failed", values };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: new URL(site.url).hostname, createdAt: new Date().toISOString(), ...parsed.entry, attribution: parseSource(formData) }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    console.error("[waitlist] delivery failed:", error instanceof Error ? error.message : error);
    return { status: "failed", values };
  }

  return { status: "sent", name: parsed.entry.name };
}
