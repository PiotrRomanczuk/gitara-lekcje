---
created: 2026-11-16
updated: 2026-11-16
---

# gitarawarszawa.pl — blueprint

## Teza

Strona jednego nauczyciela (Piotr Romańczuk) sprzedająca **stacjonarne lekcje gitary 1:1 dla dorosłych**
przy metrze Szwedzka (Praga-Północ). Cel: rezerwacja pierwszej lekcji w Cal.com. Ruch: Google
(lokalne frazy, poradnik, strony dojazdowe), Google Ads, wizytówka Google, polecenia. Rezerwacje
trafiają do Strummy (webhook Cal.com), więc strona nie ma własnej bazy ani kont.

## Odbiorcy

- **Dorosły początkujący lub wracający do gry** z Warszawy-wschód i okolic (Targówek, Białołęka,
  Praga-Południe, Marki, Ząbki, Zielonka, Wawer) — szuka ceny, dojazdu, terminu.
- **Obcokrajowiec mieszkający w Warszawie** — `/en`.
- **Zapisany uczeń przed pierwszą lekcją** — `/przed-lekcja/<poziom>`.

## Strony

| Trasa | Rola | Indeks | Źródło treści |
|---|---|---|---|
| `/` | oferta, cennik, opinie, dojazd, FAQ, rezerwacja (`#rezerwacja`) | tak (ISR 15 min — licznik terminów) | `lib/site.ts`, `lib/content.ts`, `components/home/*` |
| `/poradnik`, `/poradnik/<slug>` (15) | artykuły pod frazy problemowe | tak | `lib/articles.ts` + `components/article/*` + `components/article/registry.ts` |
| `/lekcje-gitary`, `/lekcje-gitary/<slug>` (9) | strony dojazdowe (dzielnice, okolice, linie metra) | tak | `lib/locations/*` |
| `/en`, `/en/<slug>` (3) | wersja angielska, hreflang do PL | tak | `lib/en.ts`, `lib/en-articles.ts`, `components/en/*` |
| `/regulamin`, `/polityka-prywatnosci` | zasady lekcji, RODO i cookies | tak | `lib/terms/*`, strona polityki |
| `/przed-lekcja`, `/przed-lekcja/<poziom>` (3) | lekcja wstępna dla zapisanych | nie | `lib/pre-lessons/*` |
| `/promo` | podgląd filmu promo 30 s | nie | `components/promo/*` |
| `/lekcje-gitary-dla-mlodziezy` | przekierowanie 308 → `/` (strona usunięta 2026-10-25) | — | `next.config.ts` |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | generowane | — | `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` |
| `/icon.svg`, `/apple-icon.png`, `/_not-found` | ikony i strona 404 | — | `app/icon.svg`, `app/apple-icon.png`, `app/layout.tsx` |

`site.isLaunched` steruje `robots.txt` i meta `robots` całej strony.

## Przepływy

1. **Rezerwacja.** Każdy link `…#rezerwacja` / `…#booking` otwiera okno Cal.com (`BookingPopup`, skrypt
   dociągany przy najechaniu); bez JS albo gdy Cal nie wstanie w 4 s — przewinięcie do kalendarza inline
   (`BookingCalendar`, ładowany 800 px przed ekranem). Rezerwacja niesie źródło wizyty (UTM, gclid,
   pierwsza podstrona z `sessionStorage`) jako metadane. Zdarzenia: `cta_click`, `calendar_view`,
   `calendar_interact`, `calendar_close`, `booking_success` (+ konwersja Ads).
2. **Lista oczekujących** (wariant B, `site.isScheduleFull: true`): formularz → server action
   `joinWaitlist` → JSON na `WAITLIST_WEBHOOK_URL`; zdarzenie `waitlist_signup`.
3. **Licznik wolnych terminów:** publiczne API Cal.com v2 (`/v2/slots`, 21 dni, timeout 4 s) → tekst
   „Zostały N lekcji w tym tygodniu” albo najbliższy termin; błąd = brak licznika.
4. **Zgoda na cookies:** baner → `localStorage` `cookie-consent`; po „granted” GA4 + Ads (Consent Mode v2),
   Clarity i mapa Google; Cloudflare Web Analytics działa bez zgody (bez cookies).
5. **Publikacja treści:** nowy artykuł = wpis w `lib/articles.ts` + komponent treści + `components/article/registry.ts` (EN: `lib/en-articles.ts` + `components/en/articles/registry.ts`);
   sitemap i lista `/poradnik` biorą się z rejestru; po wdrożeniu produkcji GitHub Action zgłasza
   świeże adresy do IndexNow. Rutyna SEO home-ops raz w tygodniu proponuje zmiany PR-em (`seo/auto-*`).

## Integracje

| Usługa | Po co | Konfiguracja |
|---|---|---|
| Cal.com (`romanczukpiotr/gitara-lekcja`) | kalendarz inline i okno, API terminów, webhook do Strummy | `site.calLink`, `lib/cal*.ts` |
| Google Analytics 4 + Google Ads | pomiar i konwersje, po zgodzie | `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_ADS_ID`, `NEXT_PUBLIC_ADS_CONVERSIONS` |
| Microsoft Clarity | nagrania sesji, po zgodzie | `NEXT_PUBLIC_CLARITY_ID` |
| Cloudflare Web Analytics | ruch i Core Web Vitals bez cookies | `NEXT_PUBLIC_CF_BEACON_TOKEN` |
| Google Maps (embed), YouTube (`youtube-nocookie`) | mapa po zgodzie, film po kliknięciu | `site.mapsEmbedUrl`, `site.introVideoUrl` |
| Search Console, Bing | weryfikacja (DNS albo meta) | `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION` |
| IndexNow | szybkie zgłaszanie zmian | `.github/workflows/indexnow.yml`, klucz w `public/` |
| Vercel | hosting, deploy z `main` | domena `gitarawarszawa.pl` (DNS GoDaddy) |

## Strategia testów

- Komendy: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`; zbudowana strona = 46 stron statycznych.
- **Unit (vitest, `node`)** — czyste funkcje z `lib/` i treść jako dane: długości tytułów/opisów,
  spójność dojazdów, hreflang, sitemap, JSON-LD, atrybucja, lejek Cal.com.
- **Brak testów komponentów i E2E**; zachowanie w przeglądarce (zgody, okno Cal.com, animacje) —
  raporty ręczne w `docs/manual-tests/`.
- Bramki przed commitem: lint, typecheck, test, build (CI na PR-ach — GL-4).

## Luki

Stabilne ID, bez statusów (stan w vaulcie).

- **GL-1** — ochrona listy oczekujących przed nadużyciem (honeypot, limit, podpis webhooka). Źródło: bezpieczeństwo G2.
- **GL-2** — nagłówki bezpieczeństwa i CSP. Źródło: G3, G4.
- **GL-3** — Cal.com ładowany przed zgodą. Źródło: G5.
- **GL-4** — CI z bramkami na PR-ach i komendy w `CLAUDE.md`.
- **GL-5** — testy `robots.ts`, przekierowań i wykluczenia stron noindex z sitemapy (`app/sitemap.test.ts` pokrywa daty i regulamin).
- **GL-6** — testy `faqSchema` / `articleSchema` / `courseSchema`, `datePublished` w artykułach (`lib/schema.test.ts` pokrywa breadcrumb, organizację i lokalny biznes).
- **GL-7** — test `fetchFreeSlots` w `lib/cal-slots.ts` (część czysta jest w `lib/availability.test.ts`).
- **GL-8** — jedno dopasowanie linku rezerwacji dla okna Cal.com i analityki.
- **GL-9** — własny opis polityki prywatności, tytuł strony głównej ≤ 60, canonical na stronach noindex.
- **GL-10** — moduł promo: style inline i mapa kolorów albo zastąpienie filmem z YouTube.
- **GL-11** — statyczne style inline w mapie i kalendarzu.
- **GL-12** — format treści artykułów (JSX w komponentach vs MDX/dane).
- **GL-13** — wspólny układ artykułu PL/EN.
- **GL-14** — zdjęcia stockowe → własne; puste pola wizytówki Google (`googleRating`, `links.*`).

## Otwarte pytania

- Czy film promo trafi na YouTube (wtedy `/promo` i `components/promo/` do usunięcia)?
- Format treści poradnika przy kolejnych artykułach (GL-12).
- Cal.com przed zgodą: usługa niezbędna czy ładowanie po kliknięciu (GL-3)?

## Odnośniki

`README.md` · `docs/2026-10-02-plan-strony-i-promocji.md` · `docs/2026-10-03-monitoring-i-statystyki.md` ·
`docs/gsc/` · `docs/promocja/` · `docs/manual-tests/` · vault: notatka gitara-lekcje, audyty 2026-11-15.
