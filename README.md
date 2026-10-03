---
created: 2026-10-02
updated: 2026-10-03
---

# gitarawarszawa.pl

Strona stacjonarnych lekcji gry na gitarze. Projekt graficzny: Claude Design (projekt `fddb1cc3-…`, pliki `Strona glowna`, `Lekcje dla dzieci`, `Artykul - ceny lekcji`, `System`). Plan marketingu: `docs/2026-10-02-plan-strony-i-promocji.md`.

Next.js 16 (App Router, statyczne strony) · Tailwind v4 (tokeny w `app/globals.css`) · Cal.com embed · GA4 z Consent Mode v2 · Cloudflare Web Analytics (bez cookies) · Vitest.

Statystyki, monitoring i comiesięczny przegląd: `docs/2026-10-03-monitoring-i-statystyki.md`. Linki UTM i kody QR: `docs/promocja/`.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # next typegen + tsc
npm run lint
npm test
npm run build
```

## Przed startem (checklista)

1. **`lib/site.ts`**: dane z ogłoszenia OLX są już wpisane. Puste pola (`""`) ukrywają elementy strony: telefon, kod pocztowy, parking, ocena Google, linki do social mediów i wizytówki, wideo „Poznaj mnie”.
2. Brakuje źródła opinii z 2024 w `lib/content.ts` (pole `source`).
3. Zdjęcia: na razie stockowe (sekcja „Zdjęcia” niżej) — podmień pliki w `public/images/` na własne, zachowując nazwy.
4. **Cal.com** (`romanczukpiotr/gitara-lekcja`, 60 min) zgadza się z ofertą „pierwsza lekcja 90 zł / 60 min”. Warto ustawić w profilu Cal.com język polski i zegar 24h.
5. Zmienne środowiskowe (Vercel → Settings → Environment Variables, wzór w `.env.example`).
6. `isLaunched: true` (od 2026-10-03): `robots.txt` i meta `robots` wpuszczają Google. Ustawienie `false` z powrotem ukrywa stronę przed wyszukiwarkami.

## Zmienne środowiskowe

| Zmienna | Po co |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Identyfikator GA4 (`G-…`). Bez niego analityka jest wyłączona. |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Token Cloudflare Web Analytics. Statystyki bez cookies, działają bez zgody. |
| `NEXT_PUBLIC_GSC_VERIFICATION` / `NEXT_PUBLIC_BING_VERIFICATION` | Opcjonalne meta tagi weryfikacyjne Search Console / Bing (gdy nie przez DNS). |
| `WAITLIST_WEBHOOK_URL` | Adres, na który formularz listy oczekujących wysyła JSON (np. endpoint w Strummy). Bez niego formularz pokazuje błąd z numerem telefonu. |

## Zachowanie, które warto znać

- **Zgoda na cookies**: GA4 i mapa Google ładują się dopiero po „Akceptuję”. Wybór siedzi w `localStorage` (`cookie-consent`), a stopka ma „Ustawienia cookies”.
- **Zdarzenia GA4** (oznacz jako kluczowe w GA → Administracja → Zdarzenia): `booking_success` (rezerwacja w Cal.com), `cta_click` (każdy link do `#rezerwacja`), `phone_click`, `waitlist_signup`.
- **Grafik pełny**: `isScheduleFull: true` w `lib/site.ts` zamienia kalendarz na formularz listy oczekujących.
- **JSON-LD**: `LocalBusiness` + `FAQPage` na stronie głównej, `FAQPage` na podstronie dla młodzieży, `Article` w poradniku (`lib/schema.ts`).

## Wdrożenie

Vercel, projekt `gitara-lekcje`. Push na `main` w repo GitHub `PiotrRomanczuk/gitara-lekcje` = wdrożenie produkcyjne.

Domena główna **`gitarawarszawa.pl`** (DNS w GoDaddy). `www.gitarawarszawa.pl` i `gitara.romanczuk.online` przekierowują na nią (308).

## Zdjęcia (stock, tymczasowe)

Wszystkie z StockSnap.io, licencja **CC0** (bez obowiązku podawania autora), pobrane w rozdzielczości 960 px przez Openverse. Docelowo zamień je na własne zdjęcia — szczególnie w hero i „O mnie”.

| Plik w `public/images/` | Gdzie | Źródło |
| --- | --- | --- |
| `gitara-hero.jpg` | hero strony głównej, obraz Open Graph | https://stocksnap.io/photo/guitar-pick-ON7TBU9AIE |
| `gitara-dlonie-sunburst.jpg` | sekcja „O mnie” | https://stocksnap.io/photo/guitar-pick-HLNPHCQBS3 |
| `gitara-elektryczna-czerwona.jpg` | hero podstrony dla młodzieży | https://stocksnap.io/photo/guitar-pick-AB2IHUB9ZC |
| `wzmacniacz.jpg` | sekcja „Gdzie” | https://stocksnap.io/photo/still-items-F8G06YTTUJ |

Pełne wersje (ok. 5000 px) można pobrać ręcznie z tych stron, jeśli 960 px okaże się za mało na ekranach retina.
