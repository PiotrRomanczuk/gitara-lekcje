/** Wolne sloty z Cal.com (klucz = dzień, YYYY-MM-DD) → liczba lekcji i tekst „haczyka” nad kalendarzem. */
export type SlotsByDay = Record<string, { start: string }[]>;
export type Availability = { lessonCount: number; nextSlot: Date | null };

const TIME_ZONE = "Europe/Warsaw";
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Cal.com podaje godziny startu co 30 min, więc 19:00 i 19:30 to nie dwie lekcje.
 * Zachłannie bierzemy najwcześniejszy start, który nie nachodzi na poprzednio wybrany.
 */
export function countLessons(starts: Date[], lessonMinutes: number): number {
  const sorted = [...starts].sort((a, b) => a.getTime() - b.getTime());
  let count = 0;
  let busyUntil = -Infinity;
  for (const start of sorted) {
    if (start.getTime() < busyUntil) continue;
    count++;
    busyUntil = start.getTime() + lessonMinutes * 60_000;
  }
  return count;
}

/** Lekcje do zmieszczenia w najbliższych `windowDays` dniach + najbliższy wolny termin (z całego zakresu). */
export function summarize(slots: SlotsByDay, lessonMinutes: number, windowDays: number, now: Date): Availability {
  const windowEnd = now.getTime() + windowDays * DAY_MS;
  const starts = Object.values(slots)
    .flat()
    .map((slot) => new Date(slot.start))
    .filter((start) => !Number.isNaN(start.getTime()) && start.getTime() > now.getTime());

  const byDay = new Map<string, Date[]>();
  for (const start of starts.filter((s) => s.getTime() < windowEnd)) {
    const day = dayKey(start);
    byDay.set(day, [...(byDay.get(day) ?? []), start]);
  }

  const lessonCount = [...byDay.values()].reduce((sum, day) => sum + countLessons(day, lessonMinutes), 0);
  const nextSlot = starts.reduce<Date | null>((min, s) => (!min || s < min ? s : min), null);
  return { lessonCount, nextSlot };
}

/**
 * Mało miejsc → liczba („Zostały 3 wolne terminy…”); dużo → najbliższy termin (duża liczba nie zachęca).
 * Brak danych → null, sekcja po prostu się nie pokazuje.
 */
export function availabilityText(availability: Availability, threshold: number, now: Date): string | null {
  const { lessonCount, nextSlot } = availability;
  if (!nextSlot) return null;
  if (lessonCount === 0) return `Na najbliższy tydzień brak miejsc — pierwszy wolny termin: ${formatSlot(nextSlot, now)}`;
  if (lessonCount <= threshold) return `${remainingLessons(lessonCount)} w najbliższym tygodniu`;
  return `Najbliższy wolny termin: ${formatSlot(nextSlot, now)}`;
}

export function remainingLessons(n: number): string {
  if (n === 1) return "Został 1 wolny termin";
  const isFew = [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100);
  return isFew ? `Zostały ${n} wolne terminy` : `Zostało ${n} wolnych terminów`;
}

export function formatSlot(slot: Date, now: Date): string {
  const time = new Intl.DateTimeFormat("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE }).format(slot);
  if (dayKey(slot) === dayKey(now)) return `dziś, ${time}`;
  if (dayKey(slot) === dayKey(new Date(now.getTime() + DAY_MS))) return `jutro, ${time}`;
  const day = new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    timeZone: TIME_ZONE,
  }).format(slot);
  return `${day}, ${time}`;
}

/** YYYY-MM-DD w strefie Warszawy (en-CA formatuje datę dokładnie tak). */
export function dayKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(date);
}
