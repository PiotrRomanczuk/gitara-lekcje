import Link from "next/link";
import { BOOKING_HREF, nav, site } from "@/lib/site";
import { btn } from "@/lib/ui";
import { MobileMenu } from "./MobileMenu";

type Props = { variant?: "full" | "article" };

export function Header({ variant = "full" }: Props) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-[clamp(22px,2.4vw,30px)] font-black tracking-[0.02em] text-ink uppercase no-underline"
        >
          {site.teacherName}
        </Link>
        {variant === "article" ? (
          <Link href={BOOKING_HREF} className={`${btn.ink} text-sm tracking-[0.06em]`}>
            Lekcja próbna
          </Link>
        ) : (
          <>
            <nav
              aria-label="Główna"
              className="hidden items-center gap-8 text-[15px] font-medium tracking-[0.06em] uppercase desk:flex"
            >
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="no-underline">
                  {item.label}
                </Link>
              ))}
              <Link href={BOOKING_HREF} className={`${btn.ink} normal-case tracking-normal`}>
                Umów lekcję próbną
              </Link>
            </nav>
            <MobileMenu />
          </>
        )}
      </div>
    </header>
  );
}
