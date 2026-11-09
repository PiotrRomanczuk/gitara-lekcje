import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LOCATIONS_PATH } from "@/lib/locations";
import { BOOKING_HREF, site } from "@/lib/site";
import { btn, h2 } from "@/lib/ui";

const p = "m-0 text-base leading-[1.7] text-ink-muted";
const h3 = "m-0 text-xl font-semibold";

/** Treść opisowa strony /lekcje-gitary: przebieg lekcji, dla kogo, dojazd metrem M2. */
export function LessonsOverview() {
  return (
    <section className="flex max-w-[760px] flex-col gap-5">
      <SectionLabel num="01">Lekcje</SectionLabel>
      <h2 className={h2}>Lekcje gitary dla dorosłych w Warszawie</h2>
      <p className={p}>
        Uczę dorosłych grać na gitarze stacjonarnie, jeden na jednego, w jednym miejscu: {site.address.street},{" "}
        {site.district}. Lekcja trwa {site.prices.lessonMinutes} minut i jest dopasowana do osoby, która przychodzi:
        na pierwszym spotkaniu sprawdzam, co już umiesz, czego chcesz się nauczyć i ile czasu możesz ćwiczyć w
        tygodniu. Na tej podstawie ustalamy kolejność materiału, zamiast realizować jeden sztywny program.
      </p>
      <h3 className={h3}>Przebieg lekcji</h3>
      <p className={p}>
        Zaczynamy od krótkiej rozgrzewki dłoni i powtórki tego, co ćwiczyłeś w domu. Potem przechodzimy do nowego
        materiału: chwytów, rytmu prawej ręki albo fragmentu utworu, który chcesz zagrać. Na końcu dostajesz
        konkretne zadania na kolejny tydzień, żeby wiedzieć, nad czym pracować między spotkaniami.
      </p>
      <h3 className={h3}>Dla kogo</h3>
      <p className={p}>
        Dla dorosłych, którzy zaczynają od zera, wracają do gitary po latach przerwy albo chcą uporządkować to, czego
        nauczyli się samodzielnie z internetu. Nie musisz znać nut. Jeśli jeszcze nie masz gitary, zapytaj przed
        zakupem.
      </p>
      <h3 className={h3}>Dojazd metrem M2 do Szwedzkiej</h3>
      <p className={p}>
        Szwedzka to stacja drugiej linii metra, tuż przy miejscu zajęć. Z Dworca Wileńskiego jedziesz jedną stację na
        wschód, z Targówka Mieszkaniowego jedną stację na zachód. Jadąc z centrum, przesiadasz się na Świętokrzyskiej
        z M1 na M2 w kierunku Bródna. Z Pragi-Południe najpierw dojedziesz tramwajem lub autobusem do Dworca
        Wileńskiego. Trasy z poszczególnych dzielnic znajdziesz poniżej.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href={BOOKING_HREF} className={btn.primary}>Umów pierwszą lekcję</Link>
        <Link href="/#cennik" className={btn.secondary}>Zobacz cennik</Link>
        <Link href={LOCATIONS_PATH} className={btn.secondary}>Wszystkie trasy dojazdu</Link>
      </div>
    </section>
  );
}
