import Link from "next/link";
import { EN_BOOKING_HREF, EN_PATH } from "@/lib/en";
import { BOOKING_HREF, nav, site } from "@/lib/site";
import { btn } from "@/lib/ui";
import { MobileMenu } from "./MobileMenu";

/** plHref: dokąd prowadzi „Polski” w wariancie en (polski odpowiednik strony). */
type Props = { variant?: "full" | "article" | "en"; plHref?: string; bookingHref?: string };

export function Header({ variant = "full", plHref = "/", bookingHref = EN_BOOKING_HREF }: Props) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link
          href={variant === "en" ? EN_PATH : "/"}
          className="font-display text-[clamp(22px,2.4vw,30px)] font-black tracking-[0.02em] whitespace-nowrap text-ink uppercase no-underline"
        >
          {site.teacherName}
        </Link>
        {variant === "en" ? (
          <div className="flex items-center gap-[clamp(16px,3vw,32px)]">
            <Link href={plHref} hrefLang="pl" lang="pl" className="text-[15px] font-medium tracking-[0.06em] uppercase no-underline">
              Polski
            </Link>
            <Link href={bookingHref} className={`${btn.ink} text-sm tracking-[0.06em]`}>
              Book a lesson
            </Link>
          </div>
        ) : variant === "article" ? (
          <div className="flex items-center gap-[clamp(16px,3vw,32px)]">
            {/* Na telefonie link do poradnika jest w ścieżce pod nagłówkiem — w pasku brak na niego miejsca. */}
            <Link href="/poradnik" className="hidden text-[15px] font-medium tracking-[0.06em] uppercase no-underline sm:inline">
              Poradnik
            </Link>
            <Link href={BOOKING_HREF} className={`${btn.ink} text-sm tracking-[0.06em]`}>
              Umów lekcję
            </Link>
          </div>
        ) : (
          <>
            <nav
              aria-label="Główna"
              className="hidden items-center gap-[clamp(14px,1.8vw,32px)] text-[15px] font-medium tracking-[0.06em] whitespace-nowrap uppercase desk:flex"
            >
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="no-underline">
                  {item.label}
                </Link>
              ))}
              {/* Pełna etykieta dopiero od 1280 px — węższe ekrany desktopowe nie mieszczą jej obok 6 linków. */}
              <Link href={BOOKING_HREF} className={`${btn.ink} normal-case tracking-normal`}>
                Umów&nbsp;<span className="hidden xl:inline">pierwszą&nbsp;</span>lekcję
              </Link>
            </nav>
            <MobileMenu />
          </>
        )}
      </div>
    </header>
  );
}
