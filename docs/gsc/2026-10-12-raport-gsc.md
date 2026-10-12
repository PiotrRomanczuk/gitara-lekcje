# GSC — gitarawarszawa.pl — raport z 2026-10-12

**Date**: 2026-10-12
**Author**: Claude in Chrome (odczyt GSC) + weryfikacja w repo
**Scope**: pełny odczyt Google Search Console (usługa domenowa, dodana 2026-10-03), dane do 2026-10-09/10
**Zrzuty**: `docs/gsc/2026-10-12/01-przeglad.jpg` … `06-inspekcja-home.jpg`

## Weryfikacja ustaleń względem repo (2026-10-12, gałąź `feat/wolne-terminy`)

| Ustalenie z GSC | Stan w repo | Wniosek |
| --- | --- | --- |
| `/promo` i `/regulamin` → 404 live | **Wdrożone 2026-10-12** (`81cc883`, `b8c85a5`): oba zwracają 200; `/regulamin` w sitemapie i stopce, `/promo` noindex poza sitemapą | — |
| Stara domena bez śladu migracji | `gitara.romanczuk.online` robi 308 URL→URL na nowe adresy (sprawdzone curl: `/`, `/poradnik`, artykuł) | Przekierowania OK. Zostaje: zweryfikować starą usługę w GSC i użyć „Zmiana adresu” |
| Sitemap bez `<lastmod>` | **Zrobione 2026-10-12**: prawdziwe daty (artykuły z rejestru, strony statyczne z `PAGE_UPDATED`), usunięte `priority`/`changefreq` | — |
| Brak BreadcrumbList / Organization z logo | **Zrobione 2026-10-12**: `breadcrumbSchema` na /poradnik i w artykułach, `organizationSchema` z `public/logo.svg` na home, LocalBusiness z `logo`/`parentOrganization`. Test: `docs/manual-tests/2026-10-12-sitemap-lastmod-breadcrumbs-organization.html` | Po deployu sprawdzić w Rich Results Test |
| LocalBusiness: brak geo, openingHours, GBP w sameAs | Wizytówka założona 2026-10-12, czeka na weryfikację; `site.links.googleProfile` dalej puste | Po weryfikacji wpisać adres profilu → sameAs |
| Frazy lokalne / CTR artykułów (sekcja „Szanse w treści”) | **Wdrożone 2026-10-12** (`328addd`): title z „Praga-Północ” i „lekcje gitary”, dojazd M2 w sekcji „Gdzie”, nowe title/description 3 artykułów, linki do cennika | Sprawdzić w GSC ~2026-10-26 |

---

## Raport źródłowy (Claude in Chrome, 2026-10-12)

Usługa: sc-domain:gitarawarszawa.pl (domenowa, dodana 3.10.2026). Dane w GSC: Skuteczność do 9.10, Indeksowanie zaktualizowane 9.10, CWV 10.10. Nic nie zostało zmienione w konsoli (tylko odczyt). Dodatkowo sprawdzono publicznie sitemap.xml, robots.txt, kody HTTP i tagi `<head>` (curl).

### 🔴 Problemy wymagające działania

1. **/promo i /regulamin zwracają 404 i są dla Google nieznane** — GSC: „Adres URL jest Google nieznany”, brak w sitemap, brak linków. Live: 404 (12.10). _(Weryfikacja repo: strony istnieją na niewdrożonej gałęzi — patrz tabela wyżej.)_
2. **Stara domena — brak śladu migracji w tej usłudze** — w Ustawieniach „Zmiana adresu” nieużyta (uruchamia się z usługi starej domeny). Do zrobienia: zweryfikować starą domenę w GSC, użyć Zmiana adresu, przesłać w starej usłudze sitemapę starych URL-i. _(Weryfikacja repo: 308 URL→URL działa.)_
3. **Brak danych strukturalnych dających raporty/rich results** — Ulepszenia: „Nie zastosowano jeszcze ulepszeń”. Live: LocalBusiness + FAQPage (7) + Person na home; Article + Person na artykułach. Brak BreadcrumbList, brak Organization z logo. Uwaga: LocalBusiness i Article nie mają raportów w GSC; FAQ rich results Google od 2023 pokazuje praktycznie tylko witrynom rządowym/medycznym. Do zrobienia: BreadcrumbList (Strona główna → Poradnik → Artykuł), Organization z logo i url, uzupełnić LocalBusiness (geo, openingHoursSpecification, sameAs z Google Business Profile), sprawdzić w Rich Results Test.

### 🟡 Do obserwacji

- 2 strony „Strona wykryta – obecnie niezindeksowana” (od 5.10): `/polityka-prywatnosci`, `/poradnik/ile-trwa-nauka-gry-na-gitarze`. Technicznie OK (200, canonical self, index/follow, w sitemap, linkowane z /poradnik). Normalne na świeżej domenie; jeśli za 2–3 tyg. bez zmian → linki wewnętrzne z mocniejszych artykułów (np. nauka-gry-na-gitarze-dla-doroslych).
- `http://gitarawarszawa.pl/` miało 8 wyświetleń (poz. 14,9); teraz „Strona zawiera przekierowanie” (308 → https). Wygaśnie samo.
- Łańcuch http://www → https://www → https:// (2 skoki). Drobne.
- „Mapy witryn: Tymczasowy błąd podczas przetwarzania” w inspekcji URL-i mimo „Sukces” w raporcie Map witryn — przejściowy glitch GSC. Przy okazji: dodać prawdziwy `lastmod`, usunąć `priority` (Google ignoruje).
- Crawl: 56% żądań to „Inny typ pliku” = payloady RSC (`?_rsc=`) z prefetchu `<Link>`. Nie blokować w robots.
- Jedyne kliknięcie z Kazachstanu (1/1, poz. 5). Realnie 0 kliknięć z Polski.
- Strona odsyłająca do home: indexaward.com (serwis „przyspieszania indeksacji”). Nie inwestować.
- Raport HTTPS pokazuje 6 URL-i vs 14 zindeksowanych — opóźnienie raportu.
- Linki — „Przetwarzamy dane – sprawdź ponownie jutro”.
- Core Web Vitals — „Za mało danych” (mobile i desktop). Do czasu CrUX: PageSpeed Insights ręcznie.

### 🟢 OK

- 14 z 17 znanych stron zindeksowanych w ~7 dni od dodania usługi.
- sitemap.xml przesłana 3.10, odczyt 9.10, Sukces, 16 wykrytych stron.
- robots.txt prawidłowy (Allow: / + Sitemap).
- Canonicale: zadeklarowany = wybrany przez Google na wszystkich sprawdzonych URL-ach.
- www i http → 308 na https://gitarawarszawa.pl; `/poradnik/` → `/poradnik` (308).
- Stan hosta: brak problemów (90 dni), śr. czas odpowiedzi 83 ms, 99% odpowiedzi 200.
- Bezpieczeństwo / Ręczne działania: brak problemów. Usunięcia: brak.
- Indeksowanie mobile-first, pobieranie i indeksowanie dozwolone.

### Szanse w treści (dane Skuteczności; 171 wyświetleń łącznie — kierunki, nie statystyka)

**Pozycja < 10, 0 kliknięć (poprawić title/description):**

| URL / zapytanie | Wyśw. | Poz. |
| --- | --- | --- |
| /poradnik/gitara-czy-pianino | 29 | 7,1 |
| /poradnik/jak-grac-i-spiewac-jednoczesnie | 11 | 7,5 |
| /poradnik/samemu-czy-z-nauczycielem | 6 | 7,3 |
| „lekcje gitary praga północ” | 6 | 7,8 |
| „ile kosztuje godzina nauki gry na gitarze” | 1 | 9,0 |

**Pozycja 11–30 z wyświetleniami (łatwe do podciągnięcia):**

| Zapytanie | Wyśw. | Poz. |
| --- | --- | --- |
| nauka gry na gitarze praga północ | 8 | 12,6 |
| nauka gry na gitarze praga-północ | 4 | 13,0 |
| lekcje gitary praga | 3 | 13,7 |
| ile kosztuje nauka gry na gitarze | 3 | 15,3 |
| nauka gry na gitarze praga | 3 | 15,7 |
| nauka gitary praga północ | 3 | 16,0 |
| chwyt f | 2 | 12,5 |
| ile kosztuje lekcja gry na gitarze | 2 | 18,5 |
| ile kosztują lekcje gry na gitarze | 2 | 28,0 |
| lekcja gitary cena | 1 | 12,0 |

Wniosek: lokalne zapytania „Praga Północ” to główny potencjał konwersji — strona główna na 13,8. Warto: H1/title z „Praga-Północ”, sekcja dojazdu/lokalizacji, Google Business Profile w sameAs. Zapytania cenowe → wzmocnić /poradnik/ile-kosztuja-lekcje-gitary (24 wyśw., poz. 14,2) i linkować z niego do cennika.

---

## Surowe dane (do porównania za tydzień)

### 1. Przegląd
Brak alertów. Skuteczność: 1 kliknięcie (6.10.2026). Indeksowanie: 14 zindeksowanych / 3 niezindeksowane. CWV: brak danych. HTTPS: 6 / 0. Ulepszenia: „Nie zastosowano jeszcze ulepszeń”.

### 2. Skuteczność (dane 30.09–9.10.2026, typ: Sieć)

| Kliknięcia | Wyświetlenia | CTR | Śr. pozycja |
| --- | --- | --- | --- |
| 1 | 171 | 0,6% | 17,2 |

**Zapytania (32):**

| Zapytanie | Klik. | Wyśw. | Poz. |
| --- | --- | --- | --- |
| nauka gry na gitarze praga północ | 0 | 8 | 12,6 |
| lekcje gitary praga północ | 0 | 6 | 7,8 |
| nauka gry na gitarze praga-północ | 0 | 4 | 13,0 |
| lekcje gitary praga | 0 | 3 | 13,7 |
| ile kosztuje nauka gry na gitarze | 0 | 3 | 15,3 |
| nauka gry na gitarze praga | 0 | 3 | 15,7 |
| nauka gitary praga północ | 0 | 3 | 16,0 |
| gitara | 0 | 3 | 82,3 |
| chwyt f | 0 | 2 | 12,5 |
| ile kosztuje lekcja gry na gitarze | 0 | 2 | 18,5 |
| ile kosztują lekcje gry na gitarze | 0 | 2 | 28,0 |
| nauka gitary praga | 0 | 2 | 32,5 |
| gitarą | 0 | 2 | 34,5 |
| nauka gry na gitarze cena | 0 | 2 | 36,0 |
| jaka gitara na początek | 0 | 2 | 52,0 |
| gitara klasyczna a akustyczna | 0 | 2 | 87,0 |
| wlazł kotek na płotek gitara chwyty | 0 | 1 | 4,0 |
| ile kosztuje godzina nauki gry na gitarze | 0 | 1 | 9,0 |
| lekcja gitary cena | 0 | 1 | 12,0 |
| gitara dla dorosłych | 0 | 1 | 36,0 |
| gitara na początek | 0 | 1 | 45,0 |
| od kiedy nauka gry na gitarze | 0 | 1 | 48,0 |
| gra na gitarze elektrycznej | 0 | 1 | 50,0 |
| gitara dla początkujących | 0 | 1 | 57,0 |
| najłatwiejsza piosenka na gitare | 0 | 1 | 62,0 |
| gitara akustyczna dla początkujących | 0 | 1 | 64,0 |
| prosta piosenka na gitare | 0 | 1 | 65,0 |
| najprostsza piosenka na gitare | 0 | 1 | 77,0 |
| gitary dla początkujących | 0 | 1 | 79,0 |
| gitara akustyczna a klasyczna | 0 | 1 | 82,0 |
| jakie są rodzaje gitar | 0 | 1 | 82,0 |
| kurs gry na gitarze elektrycznej | 0 | 1 | 83,0 |

(Suma < 171 — reszta to zapytania anonimizowane.)

**Strony (13):**

| URL | Klik. | Wyśw. | Poz. |
| --- | --- | --- | --- |
| /poradnik/nauka-gry-na-gitarze-dla-doroslych | 1 | 35 | 8,2 |
| /poradnik/gitara-czy-pianino | 0 | 29 | 7,1 |
| /poradnik/ile-kosztuja-lekcje-gitary | 0 | 24 | 14,2 |
| /poradnik/jaka-gitara-na-poczatek | 0 | 21 | 54,6 |
| / | 0 | 14 | 13,8 |
| /poradnik/jak-grac-i-spiewac-jednoczesnie | 0 | 11 | 7,5 |
| /lekcje-gitary-dla-mlodziezy | 0 | 10 | 13,7 |
| http://gitarawarszawa.pl/ | 0 | 8 | 14,9 |
| /poradnik/nauka-gry-na-gitarze-samemu-czy-z-nauczycielem | 0 | 6 | 7,3 |
| /poradnik/latwe-piosenki-na-gitare | 0 | 5 | 43,0 |
| /poradnik/ile-cwiczyc-na-gitarze | 0 | 4 | 12,8 |
| /poradnik/nauka-gry-na-gitarze-elektrycznej | 0 | 4 | 38,0 |
| /poradnik/chwyt-f-na-gitarze | 0 | 3 | 10,0 |

Bez wyświetleń: /poradnik, /poradnik/gitara-jako-hobby, /poradnik/ile-trwa-nauka-gry-na-gitarze, /polityka-prywatnosci.

**Kraje:** Kazachstan 1/1 (poz. 5,0) · Polska 0/152 (17,9) · Czechy 0/5 · Wielka Brytania 0/4 · Holandia 0/3 · Niemcy 0/2 · Rumunia/Dania/Szwecja/Norwegia po 1.

**Urządzenia:** Mobile 1/101 (13,5) · Desktop 0/69 (20,9) · Tablet 0/1.

### 3. Indeksowanie → Strony (aktualizacja 9.10.2026)

Zindeksowane 14 · Niezindeksowane 3.

| Przyczyna | Stron | URL-e |
| --- | --- | --- |
| Strona zawiera przekierowanie | 1 | http://gitarawarszawa.pl/ (crawl 3.10) |
| Strona wykryta – obecnie niezindeksowana | 2 | /polityka-prywatnosci, /poradnik/ile-trwa-nauka-gry-na-gitarze (wykryte 5.10) |

Brak grup: 404, robots.txt, duplikaty, alternatywny canonical, noindex.

Zindeksowane (ostatni crawl): / (10.10) · /poradnik/gitara-jako-hobby (5.10) · /poradnik, /lekcje-gitary-dla-mlodziezy i 9 artykułów (4.10) · /poradnik/ile-kosztuja-lekcje-gitary (3.10).

### 4. Mapy witryn
https://gitarawarszawa.pl/sitemap.xml — przesłano 3.10, odczyt 9.10, Sukces, 16 stron. Live: brak `<lastmod>`, jest `<priority>`, brak /promo i /regulamin.

### 5. Usunięcia — brak żądań.
### 6. Core Web Vitals (10.10, CrUX) — mobile i desktop: za mało danych.
### 7. HTTPS — 6 HTTPS / 0 innych, brak problemów.
### 8. Ulepszenia — brak raportów, 0/0/0.
### 9. Bezpieczeństwo i ręczne działania — brak problemów.
### 10. Linki — „Przetwarzamy dane”.

### 11. Ustawienia / Statystyki indeksowania (90 dni)
Weryfikacja DNS, usługa domenowa, dodana 3.10. AI controls: „Uwzględnij”. Crawl: 354 żądania · 4,78 MB · 83 ms · stan hosta OK. Odpowiedzi: 200 – 99%, 301 – <1%. Cel: Odświeżenie 95% / Wykrywanie 5%. Typ pliku: Inny 56% (RSC, woff2) · JS 24% · HTML 12% · Grafika 5% · CSS 3%. Googlebot: Desktop 66% · Zasoby 16% · Smartfon 8% · Inny 5% · Grafika 5%.

### 12. Sprawdzenie URL

| URL | Status | Canonical Google | Ostatni crawl | Uwagi |
| --- | --- | --- | --- | --- |
| / | W indeksie | = zadeklarowany | 10.10 04:43 | sitemap „Tymczasowy błąd”; odsyłające: http://…, /poradnik/jaka-gitara-na-poczatek, indexaward.com |
| /poradnik | W indeksie | = zadeklarowany | 4.10 17:14 | sitemap „Tymczasowy błąd” |
| /promo | Nieznany Google | — | — | live 404 (gałąź niewdrożona) |
| /regulamin | Nieznany Google | — | — | live 404 (gałąź niewdrożona) |
| /poradnik/nauka-gry-na-gitarze-dla-doroslych | W indeksie | = zadeklarowany | 4.10 06:42 | odsyłająca: / |
| /poradnik/ile-trwa-nauka-gry-na-gitarze | Nieznany Google | — | — | live 200, index/follow |

Google wycofał test użyteczności mobilnej (XII 2023) — inspekcja go nie pokazuje.
