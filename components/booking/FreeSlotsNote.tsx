import { availabilityText, summarize } from "@/lib/availability";
import { fetchFreeSlots } from "@/lib/cal-slots";
import { site } from "@/lib/site";
import { label } from "@/lib/ui";

const WINDOW_DAYS = 7;

/** „Zostały 3 wolne terminy w najbliższym tygodniu” — liczone z wolnych slotów Cal.com. */
export async function FreeSlotsNote({ className = "" }: { className?: string }) {
  if (site.isScheduleFull) return null;
  const now = new Date();
  const slots = await fetchFreeSlots(now);
  if (!slots) return null;

  const minutes = Number(site.prices.lessonMinutes);
  const text = availabilityText(summarize(slots, minutes, WINDOW_DAYS, now), site.scarcityThreshold, now);
  if (!text) return null;

  return (
    <p className={`m-0 flex items-center gap-2.5 ${label} text-xs ${className}`}>
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-accent motion-safe:animate-pulse" />
      {text}
    </p>
  );
}
