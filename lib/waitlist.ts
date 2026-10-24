import { z } from "zod";

import { sanitizeAttribution, type Attribution } from "./attribution";
import { WHO_OPTIONS, type WaitlistField, type WaitlistValues } from "./waitlist-types";

export { WHO_OPTIONS } from "./waitlist-types";
export type { WaitlistField, WaitlistState, WaitlistValues } from "./waitlist-types";

const isContact = (value: string) =>
  /^\S+@\S+\.\S+$/.test(value) || value.replace(/\D/g, "").length >= 9;

export const waitlistSchema = z.object({
  name: z.string().trim().min(1, "Podaj imię.").max(80),
  contact: z
    .string()
    .trim()
    .max(120)
    .refine(isContact, "Podaj numer telefonu (9 cyfr) lub poprawny e-mail."),
  who: z.enum(WHO_OPTIONS).optional(),
  when: z.string().trim().max(200).optional(),
  rodo: z.literal("on", { error: "Zaznacz zgodę, żebym mógł się z Tobą skontaktować." }),
});

export type WaitlistEntry = z.infer<typeof waitlistSchema>;

/** Ukryte pole `source` (JSON z lib/attribution) — błędne albo podrobione daje po prostu puste źródło. */
export function parseSource(formData: FormData): Attribution {
  try {
    const parsed: unknown = JSON.parse(String(formData.get("source") ?? "{}"));
    return parsed && typeof parsed === "object" ? sanitizeAttribution(parsed as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
export function submittedValues(formData: FormData): WaitlistValues {
  const text = (key: string) => String(formData.get(key) ?? "");
  return { name: text("name"), contact: text("contact"), when: text("when"), rodo: formData.get("rodo") === "on" };
}

/** FormData → wpis albo błędy per pole (tylko pola, które pokazujemy w formularzu). */
export function parseWaitlist(formData: FormData) {
  const raw = Object.fromEntries(
    ["name", "contact", "who", "when", "rodo"].map((key) => [key, formData.get(key) ?? undefined]),
  );
  if (raw.who === "") raw.who = undefined;
  const result = waitlistSchema.safeParse(raw);
  if (result.success) return { entry: result.data } as const;

  const errors: Partial<Record<WaitlistField, string>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (field === "name" || field === "contact" || field === "rodo") errors[field] ??= issue.message;
  }
  return { errors } as const;
}
