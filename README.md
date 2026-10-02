---
created: 2026-10-02
updated: 2026-10-02
---

# gitara.romanczuk.online

Strona stacjonarnych lekcji gry na gitarze. Projekt graficzny: Claude Design (projekt `fddb1cc3-…`, pliki `Strona glowna`, `Lekcje dla dzieci`, `Artykul - ceny lekcji`, `System`). Plan marketingu: `docs/2026-10-02-plan-strony-i-promocji.md`.

Next.js 16 (App Router, statyczne strony) · Tailwind v4 (tokeny w `app/globals.css`) · Cal.com embed · GA4 z Consent Mode v2 · Vitest.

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

1. **Uzupełnij `lib/site.ts`**: wszystkie pola `[w nawiasach]`, ceny, telefon, linki do wizytówki Google.
2. Uzupełnij treści w `lib/content.ts` (opinie z Google, FAQ, nagrania uczniów) i placeholdery w `app/poradnik/…`, `components/kids/KidsSections.tsx`, `components/home/About.tsx`, `app/polityka-prywatnosci/page.tsx`.
3. Zdjęcia: na razie stockowe (sekcja „Zdjęcia” niżej) — podmień pliki w `public/images/` na własne, zachowując nazwy.
4. **Cal.com**: wydarzenie `romanczukpiotr/gitara-lekcja` ma dziś 60 min, a strona obiecuje 30-minutową lekcję próbną. Utwórz osobne wydarzenie „Lekcja próbna” (30 min) i wpisz jego link w `site.calLink`. Ustaw język polski i zegar 24h w profilu Cal.com.
5. Zmienne środowiskowe (Vercel → Settings → Environment Variables, wzór w `.env.example`).
6. Ustaw `isLaunched: true`. Dopiero wtedy `robots.txt` i meta `robots` wpuszczają Google.

## Zmienne środowiskowe

| Zmienna | Po co |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Identyfikator GA4 (`G-…`). Bez niego analityka jest wyłączona. |
| `WAITLIST_WEBHOOK_URL` | Adres, na który formularz listy oczekujących wysyła JSON (np. endpoint w Strummy). Bez niego formularz pokazuje błąd z numerem telefonu. |

## Zachowanie, które warto znać

- **Zgoda na cookies**: GA4 i mapa Google ładują się dopiero po „Akceptuję”. Wybór siedzi w `localStorage` (`cookie-consent`), a stopka ma „Ustawienia cookies”.
- **Zdarzenia GA4** (oznacz jako kluczowe w GA → Administracja → Zdarzenia): `booking_success` (rezerwacja w Cal.com), `cta_click` (każdy link do `#rezerwacja`), `phone_click`, `waitlist_signup`.
- **Grafik pełny**: `isScheduleFull: true` w `lib/site.ts` zamienia kalendarz na formularz listy oczekujących.
- **JSON-LD**: `LocalBusiness` + `FAQPage` na stronie głównej, `FAQPage` dla dzieci, `Article` w poradniku (`lib/schema.ts`).

## Wdrożenie

Vercel (jak `landing-portfolio`), domena `gitara.romanczuk.online`: CNAME w Cloudflare (DNS only) → Vercel. Szczegóły domeny w vaulcie: `projects/romanczuk-online.md`.

## Zdjęcia (stock, tymczasowe)

Wszystkie z StockSnap.io, licencja **CC0** (bez obowiązku podawania autora), pobrane w rozdzielczości 960 px przez Openverse. Docelowo zamień je na własne zdjęcia — szczególnie w hero i „O mnie”.

| Plik w `public/images/` | Gdzie | Źródło |
| --- | --- | --- |
| `gitara-hero.jpg` | hero strony głównej, obraz Open Graph | https://stocksnap.io/photo/guitar-pick-ON7TBU9AIE |
| `gitara-dlonie-sunburst.jpg` | sekcja „O mnie” | https://stocksnap.io/photo/guitar-pick-HLNPHCQBS3 |
| `gitara-elektryczna-czerwona.jpg` | hero podstrony dla młodzieży | https://stocksnap.io/photo/guitar-pick-AB2IHUB9ZC |
| `wzmacniacz.jpg` | sekcja „Gdzie” | https://stocksnap.io/photo/still-items-F8G06YTTUJ |

Pełne wersje (ok. 5000 px) można pobrać ręcznie z tych stron, jeśli 960 px okaże się za mało na ekranach retina.
