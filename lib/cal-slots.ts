import { z } from "zod";
import { dayKey, type SlotsByDay } from "@/lib/availability";
import { site } from "@/lib/site";

const slotsResponse = z.object({
  data: z.record(z.string(), z.array(z.object({ start: z.string() }))),
});

/** Ile dni do przodu pobieramy — dłużej niż okno liczenia, żeby znaleźć termin także przy pełnym tygodniu. */
const LOOKAHEAD_DAYS = 21;
/** Cal.com odpytujemy najwyżej raz na 15 min (ISR) — strona zostaje statyczna. */
const REVALIDATE_SECONDS = 900;

/** Publiczne API Cal.com v2 (bez klucza). Błąd lub timeout → null, a strona renderuje się bez licznika. */
export async function fetchFreeSlots(now: Date): Promise<SlotsByDay | null> {
  const [username, eventTypeSlug] = site.calLink.split("/");
  const params = new URLSearchParams({
    username,
    eventTypeSlug,
    start: dayKey(now),
    end: dayKey(new Date(now.getTime() + LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000)),
    timeZone: "Europe/Warsaw",
  });

  try {
    const response = await fetch(`https://api.cal.com/v2/slots?${params}`, {
      headers: { "cal-api-version": "2024-09-04" },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`Cal.com slots HTTP ${response.status}`);
    const parsed = slotsResponse.safeParse(await response.json());
    if (!parsed.success) throw new Error("Cal.com slots: unexpected response shape");
    return parsed.data.data;
  } catch (error) {
    console.error("[free-slots]", error instanceof Error ? error.message : error);
    return null;
  }
}
