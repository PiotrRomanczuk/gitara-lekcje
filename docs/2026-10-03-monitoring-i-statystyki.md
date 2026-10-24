# Monitoring i statystyki: gitarawarszawa.pl

**Date**: 2026-10-03
**Updated**: 2026-10-24 (Clarity, lejek kalendarza)
**Author**: Piotr Romanczuk + Claude
**Scope**: gdzie sprawdzać ruch, pozycje, konwersje i dostępność strony; comiesięczny przegląd

## Narzędzia

| Narzędzie | Co pokazuje | Cookies / zgoda | Gdzie |
| --- | --- | --- | --- |
| **Google Search Console** | wyświetlenia i kliknięcia w Google, frazy, pozycje, błędy indeksowania, Core Web Vitals z Chrome | nie dotyczy | search.google.com/search-console → `gitarawarszawa.pl` |
| **Bing Webmaster Tools** | to samo dla Binga, DuckDuckGo i wyszukiwarki ChatGPT | nie dotyczy | bing.com/webmasters |
| **GA4** | źródła wejść (UTM), ścieżki, zdarzenia: `booking_success`, `waitlist_signup`, `phone_click`, `cta_click` | tylko po „Akceptuję” | analytics.google.com |
| **Microsoft Clarity** | nagrania sesji, mapy kliknięć i przewijania, „rage clicks” | tylko po „Akceptuję” | clarity.microsoft.com → `gitarawarszawa.pl` |
| **Cloudflare Web Analytics** | wszystkie odwiedziny (także bez zgody), strony, odsyłacze, kraje, urządzenia, Core Web Vitals | bez cookies | dash.cloudflare.com → Analytics & Logs → Web Analytics |
| **Uptime Kuma (Pi)** | czy strona i sitemap działają, ważność certyfikatu | nie dotyczy | https://pi.tail266853.ts.net (monitory `gitarawarszawa.pl*`) |
| **Vercel** | wdrożenia, logi funkcji (formularz listy oczekujących) | nie dotyczy | vercel.com → `gitara-lekcje` → Logs |
| **Wizytówka Google** | wyświetlenia w Mapach, telefony, prośby o trasę, kliknięcia w stronę | nie dotyczy | business.google.com (po założeniu) |

GA4 i Cloudflare pokażą różne liczby wizyt. To normalne. Cloudflare liczy wszystkich, a GA4 tylko osoby, które zgodziły się na cookies. Do liczenia ruchu używaj Cloudflare, do źródeł i konwersji GA4.

## Konfiguracja w kodzie

Zmienne środowiskowe w Vercel (Settings → Environment Variables), wzór w `.env.example`:

| Zmienna | Skąd |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | GA4 → Administracja → Strumienie danych → identyfikator `G-…` |
| `NEXT_PUBLIC_CLARITY_ID` | Clarity → Settings → Overview → Project ID |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | Cloudflare → Web Analytics → strona → „Manage site” → token z fragmentu JS |
| `NEXT_PUBLIC_GSC_VERIFICATION` | tylko gdy Search Console weryfikujesz meta tagiem, a nie rekordem DNS |
| `NEXT_PUBLIC_BING_VERIFICATION` | tylko gdy Bing weryfikujesz meta tagiem (`msvalidate.01`) |
| `WAITLIST_WEBHOOK_URL` | endpoint listy oczekujących (np. Strummy) |

Zmienne `NEXT_PUBLIC_*` są wbudowywane w czasie budowania. Po zmianie trzeba wdrożyć stronę ponownie.

Monitory Kuma są zdefiniowane w `~/Desktop/MainCV/infrastructure/monitoring/kuma-setup.py` na Macu. Po zmianie uruchom: `uv run ~/Desktop/MainCV/infrastructure/monitoring/kuma-setup.py <użytkownik>`.

## Przegląd co miesiąc (pierwszy poniedziałek)

1. **Search Console → Skuteczność**, ostatnie 28 dni porównane z poprzednimi:
   - wyświetlenia i kliknięcia,
   - frazy z „gitar” + „warszawa / praga / szwedzka” i ich pozycja,
   - które podstrony zbierają wyświetlenia (poradnik czy strona główna).
2. **Search Console → Strony**: czy wszystkie adresy z sitemapy są zindeksowane i czy pojawiły się nowe błędy.
3. **Search Console / Cloudflare → Core Web Vitals**: LCP < 2,5 s, INP < 200 ms, CLS < 0,1.
4. **GA4 → Eksploracje → Lejek** `calendar_view → calendar_interact → booking_success` (podział `placement`) + liczba `calendar_close` wg `step`: gdzie ludzie odpadają w kalendarzu. Clarity: 5 nagrań z tego miesiąca, mapa przewijania strony głównej.
5. **GA4 → Pozyskiwanie ruchu**: źródło/medium sesji × zdarzenia kluczowe. Który kanał daje rezerwacje (OLX, wizytówka, katalogi, ulotki)?
6. **Cloudflare**: łączne wizyty i trend, najczęstsze odsyłacze.
7. **Wizytówka Google**: liczba opinii i ocena, telefony i trasy.
8. **Strummy / Cal.com**: odpowiedzi na „Skąd o mnie wiesz?” u nowych uczniów. To jest ostateczny miernik celu „nie tylko OLX”.
9. Zapisz 3–4 liczby (wizyty, kliknięcia z Google, rezerwacje, opinie) w `projects/gitara-lekcje.md` w vaulcie, żeby było widać trend.

## Gdy coś przestaje działać

- **Kuma alarmuje (`gitarawarszawa.pl` czerwony)**: sprawdź vercel.com → Deployments (ostatnie wdrożenie z błędem → „Instant Rollback”) i DNS w GoDaddy.
- **Spadek wyświetleń w GSC**: Strony → „Niezindeksowane”. Najczęstsza przyczyna to przypadkowe `isLaunched: false` w `lib/site.ts` albo zmiana adresów podstron bez przekierowania.
- **GA4 nie liczy rezerwacji**: zdarzenie `booking_success` pochodzi z osadzonego Cal.com (`components/booking/BookingCalendar.tsx`). Zrób próbną rezerwację z zaakceptowanymi cookies i obserwuj GA4 → Raporty → Czas rzeczywisty.
