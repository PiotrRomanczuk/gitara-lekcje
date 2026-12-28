import { site } from "@/lib/site";
import type { WaitlistValues } from "@/lib/waitlist-types";

/** Treść wiadomości z tym, co osoba wpisała w formularzu — żeby nieudany zapis nie kasował danych. */
export function waitlistMessage(values: Pick<WaitlistValues, "name" | "contact" | "when">): string {
  const lines = ["Dzień dobry, chcę zapisać się na listę oczekujących.", `Imię: ${values.name.trim()}`, `Kontakt: ${values.contact.trim()}`];
  if (values.when.trim()) lines.push(`Preferowane terminy: ${values.when.trim()}`);
  return lines.join("\n");
}

/** `sms:` z gotową treścią; pusty, gdy strona nie podaje telefonu. */
export function waitlistSmsHref(values: Pick<WaitlistValues, "name" | "contact" | "when">): string {
  if (!site.phoneHref) return "";
  return `${site.phoneHref.replace(/^tel:/, "sms:")}?body=${encodeURIComponent(waitlistMessage(values))}`;
}

/** `mailto:` z gotową treścią; pusty, gdy strona nie podaje e-maila. */
export function waitlistMailHref(values: Pick<WaitlistValues, "name" | "contact" | "when">): string {
  if (!site.email) return "";
  const subject = encodeURIComponent("Lista oczekujących na lekcje gitary");
  return `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(waitlistMessage(values))}`;
}
