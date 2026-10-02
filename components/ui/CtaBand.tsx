import Link from "next/link";
import { BOOKING_HREF } from "@/lib/site";
import { btn } from "@/lib/ui";

/** Ciemny pas zamykający podstronę: hasło + przycisk do rezerwacji na stronie głównej. */
export function CtaBand() {
  return (
    <section className="bg-ink text-paper">
      <div className="container-page band-pad flex flex-wrap items-end justify-between gap-6">
        <h2 className="m-0 max-w-[800px] font-display text-display-cta font-black uppercase">Zagrajmy pierwszą piosenkę</h2>
        <Link href={BOOKING_HREF} className={btn.primary}>
          Umów darmową lekcję próbną
        </Link>
      </div>
    </section>
  );
}
