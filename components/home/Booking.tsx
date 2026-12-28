import { guarantee } from "@/lib/content";
import { site } from "@/lib/site";
import { label } from "@/lib/ui";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { FreeSlotsNote } from "@/components/booking/FreeSlotsNote";
import { WaitlistForm } from "@/components/booking/WaitlistForm";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Wariant A: kalendarz Cal.com. Wariant B (site.isScheduleFull): lista oczekujących. */
export function Booking() {
  return (
    <section id="rezerwacja" className="mt-[clamp(56px,8vw,112px)] bg-ink text-paper">
      <div className="container-page band-pad flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <SectionLabel num="09">Rezerwacja</SectionLabel>
          <h2 className="m-0 font-display text-display-cta font-black uppercase">Zagrajmy pierwszą piosenkę</h2>
        </div>
        {site.isScheduleFull ? (
          <div className="flex flex-wrap items-start gap-8">
            <div className="flex flex-[1_1_320px] flex-col gap-3.5">
              <p className="m-0 text-[clamp(22px,2.2vw,28px)] leading-[1.3] font-semibold">
                Grafik jest teraz pełny — zapisz się na listę oczekujących
              </p>
              <p className="m-0 text-base leading-relaxed text-ink-soft">
                Gdy zwolni się termin pasujący do Twoich dni, zadzwonię lub napiszę. Decyduje kolejność zapisów.
              </p>
            </div>
            <div className="min-w-0 flex-[1_1_480px] bg-paper-raised p-[clamp(20px,3vw,36px)] text-ink">
              <WaitlistForm />
            </div>
          </div>
        ) : (
          <>
            <p className="m-0 max-w-[620px] text-lg leading-[1.55] text-ink-soft">
              Wybierz termin pierwszej lekcji ({site.prices.lessonMinutes} min, {site.prices.single} zł,{" "}
              {site.address.street}). Nie musisz mieć własnej gitary — na pierwszą lekcję mam ją na miejscu. Potwierdzenie
              przyjdzie mailem.
            </p>
            <p className="m-0 max-w-[620px] border-l-4 border-highlight pl-4 text-base leading-relaxed text-paper">
              <strong className="text-highlight">W pakiecie miesięcznym:</strong> {guarantee.short}
            </p>
            <FreeSlotsNote className="text-paper" />
            <BookingCalendar />
            {site.phoneHref && (
              <p className={`m-0 ${label} text-xs text-ink-soft`}>
                Wolisz zadzwonić?{" "}
                <a href={site.phoneHref} className="text-paper underline">
                  {site.phoneDisplay}
                </a>
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
