# Plan: strona i promocja lekcji gitary

**Date**: 2026-10-02
**Author**: Piotr Romanczuk + Claude
**Scope**: strona `gitara.romanczuk.online`, lokalne SEO, analityka, płatna promocja

## Założenia (decyzje z 2026-10-02)

| | |
| --- | --- |
| Forma lekcji | **tylko stacjonarnie**, czyli liczy się wyłącznie lokalne SEO |
| Miasto / dzielnica | **[DO UZUPEŁNIENIA]** |
| Adres strony | `gitara.romanczuk.online` (subdomena, Cloudflare DNS), spójnie z `lekcje.romanczuk.online` |
| Budżet reklamowy | 200–400 zł/mies. |
| Sytuacja | grafik **prawie pełny** |
| Już działa | rezerwacja przez Cal.com `cal.com/romanczukpiotr/gitara-lekcja`; webhook sam zakłada ucznia w Strummy |

## Cel

Grafik jest prawie pełny, więc celem **nie jest liczba zapytań**, tylko:

1. **Niezależność od OLX.** Uczniowie trafiają do Ciebie przez Google, a nie przez ogłoszenia.
2. **Lepsi uczniowie i wyższa stawka.** Widoczna cena i silny profil pozwalają podnieść stawkę nowym uczniom i dobierać uczniów pod wolne godziny.
3. **Lista oczekujących** zamiast odrzucania zapytań, gdy nie ma miejsc.
4. Przy okazji: projekt do nauki (SEO, analityka, reklamy) i pozycja w portfolio.

## Najważniejsze wnioski z researchu

- Na frazę „lekcje gitary [miasto]” w zwykłych wynikach wygrywają katalogi (Superprof, BUKI, e-korepetycje). Ich nie przeskoczysz szybko.
- **Przy lekcjach stacjonarnych najważniejsza jest mapa Google** (3 wizytówki nad wynikami). Tam lokalni nauczyciele wygrywają z katalogami, a decydują odległość, liczba opinii i kompletność wizytówki.
- Lokalne szkoły powtarzają te same błędy: cena ukryta, zapis tylko przez telefon, mało opinii, brak zdjęcia i bio nauczyciela.
- Rynkowe stawki (Warszawa): średnio 90–97 zł za 60 minut. Darmowa pierwsza lekcja to standard (oferuje ją 95% nauczycieli).

**Wniosek:** najszybszy zwrot daje wizytówka Google z opiniami. Strona ma przede wszystkim **zamieniać odwiedziny na rezerwacje** i wzmacniać wizytówkę, a dopiero w drugiej kolejności zdobywać ruch sama.

## Faza 0: fundamenty bez kodu (tydzień 1)

- [ ] **Wizytówka Google (Google Business Profile).**
  - Kategoria „Nauczyciel gry na gitarze” lub „Szkoła muzyczna”.
  - Godziny, zdjęcia sali i gitar, link do strony i do Cal.com.
  - Jeśli uczysz w domu, ukryj adres i ustaw obszar obsługi.
- [ ] **Opinie od obecnych uczniów i rodziców.** Cel: 10–15 w pierwszym miesiącu. Najlepiej wysłać krótki link do opinii (QR na lekcji, SMS).
- [ ] **Google Search Console** dla `romanczuk.online` (weryfikacja przez DNS w Cloudflare, obejmuje wszystkie subdomeny).
- [ ] **Profile w katalogach:** BUKI, Superprof, e-korepetycje.
  - Wszędzie identyczna nazwa, telefon i okolica, tak jak w wizytówce Google. Ta spójność wzmacnia lokalne SEO.
  - Wszędzie link do strony.
- [ ] **Pytanie w Cal.com: „Skąd o mnie wiesz?”** (Google, mapa, OLX, polecenie, katalog). Dodać je do mapowania odpowiedzi w webhooku Strummy. **To główny wskaźnik celu „nie tylko OLX”.**
- [ ] **Decyzja o cenie dla nowych uczniów.** Przy pełnym grafiku można celować w górną część rynku.

## Faza 1: strona (tygodnie 2–3)

**Technologia:** Next.js jako statyczna strona na Vercel, ten sam układ co `landing-portfolio`, CNAME w Cloudflare (DNS only). Statyczna strona jest szybka, a szybkość wpływa na pozycję w Google.

**Struktura (jedna długa strona plus kilka podstron):**

1. **Hero:**
   - nagłówek H1 z frazą „Lekcje gry na gitarze [dzielnica/miasto]”,
   - Twoje zdjęcie z gitarą,
   - przycisk „Umów darmową lekcję próbną” (Cal.com).
2. **Dla kogo:** dzieci (od ilu lat), dorośli od zera, osoby powracające do gry, gitara elektryczna, akustyczna i klasyczna.
3. **Jak wyglądają lekcje:**
   - plan nauki zamiast chaosu z YouTube,
   - nagrania i notatki po lekcji (Strummy jako przewaga, której konkurencja nie ma).
4. **Cennik widoczny od razu**, pakiety miesięczne, lekcja próbna.
5. **O mnie:** doświadczenie, zdjęcia, krótkie wideo.
6. **Opinie:** te same, co w wizytówce Google, plus nagrania uczniów (przy niepełnoletnich tylko za zgodą rodziców).
7. **Lokalizacja:** mapa, dojazd, parking.
8. **FAQ:** cena, wiek, własna gitara, odwoływanie lekcji, kiedy pierwsza piosenka.
9. **Rezerwacja** (osadzone Cal.com) i **lista oczekujących**, gdy brak miejsc.

**Techniczne SEO:**

- [ ] Dane strukturalne JSON-LD: `LocalBusiness` / `MusicSchool` z adresem i godzinami, `Person` dla Ciebie, `FAQPage`.
  - Uwaga: Google nie pokaże gwiazdek z opinii, które dodajesz sam na swojej stronie. Gwiazdki pochodzą z wizytówki Google.
- [ ] Unikalny tytuł i opis każdej podstrony, `sitemap.xml`, `robots.txt`, dobry obraz do udostępniania linku.
- [ ] Core Web Vitals na zielono: obrazy przez `next/image`, ładowanie fontów bez blokowania strony.
- [ ] Link z wizytówki `romanczuk.online` i z wizytówki Google do `gitara.`.

**Analityka:**

- [ ] **GA4 z Consent Mode v2 i banerem zgód.** W UE baner jest wymagany, a bez GA4 nie da się sensownie mierzyć Google Ads.
- [ ] **Konwersje w GA4:** kliknięcie „Umów lekcję”, ukończona rezerwacja w Cal.com (zdarzenie z osadzonego kalendarza), kliknięcie telefonu, zapis na listę oczekujących.
- [ ] Opcjonalnie Cloudflare Web Analytics, który działa bez cookies i liczy też osoby, które odrzuciły zgodę.
- [ ] Linki z parametrami UTM w OLX, katalogach i wizytówce Google, żeby było widać źródło każdego wejścia.

**Design:** zrobić na koniec Fazy 1, gdy treść jest gotowa (skill `frontend-design` lub Claude Design). Klimat „lokalny nauczyciel z charakterem”, a nie szablon szkoły. Prawdziwe zdjęcia mają większe znaczenie niż ilustracje.

## Faza 2: treści pod lokalne wyszukiwania (miesiąc 2)

Lekcje są tylko stacjonarne, więc ogólnopolski blog („jak zagrać X”) przyniesie ruch, ale nie uczniów. Zamiast tego warto pisać:

- [ ] podstrony dla grup docelowych: „lekcje gitary dla dzieci [dzielnica]”, „gitara dla dorosłych od zera”, „gitara elektryczna”,
- [ ] 3–5 artykułów, których szukają rodzice i dorośli z okolicy:
  - „ile kosztują lekcje gitary w [mieście]”,
  - „od ilu lat dziecko może uczyć się gitary”,
  - „jaka pierwsza gitara dla dziecka”,
- [ ] **bez kopiowanych stron „lekcje gitary [każda dzielnica]”.** Google traktuje je jako spam (tzw. doorway pages). Można opisać tylko te 2–3 okolice, z których naprawdę przyjeżdżają uczniowie, z unikalną treścią.
- [ ] Regularne posty i zdjęcia w wizytówce Google (np. raz w tygodniu, nagranie ucznia).

## Faza 3: płatna promocja (dopiero gdy działa pomiar, miesiąc 2–3)

Grafik jest prawie pełny, więc reklamy nie są pilne. Warto je potraktować jako **eksperyment do nauki** i narzędzie do zapełniania konkretnych godzin.

- **Google Ads, kampania w wyszukiwarce**, ok. 10 zł/dzień:
  - tylko frazy z dzielnicą i miastem, obszar kilku kilometrów,
  - wykluczenia: „darmowe”, „online”, „kurs”, „akordy”, „chwyty”,
  - mierzone konwersją „ukończona rezerwacja”.
- **Meta Ads (Facebook/Instagram)** ok. 100–150 zł: rodzice w promieniu kilku km, przed wrześniem i styczniem (wtedy rodzice zapisują dzieci na zajęcia).
- **Zasada stopu:** po 4 tygodniach liczymy koszt pozyskania ucznia. Jeśli jest wyższy niż ok. 1–2 lekcje, wyłączamy reklamy.
- **Tańsze od reklam:** program poleceń (np. lekcja gratis dla polecającego).

## Mierniki (sprawdzane co miesiąc)

| Miernik | Skąd |
| --- | --- |
| Udział źródeł nowych uczniów (Google, mapa, OLX, polecenia) | pytanie „skąd” w Cal.com i Strummy |
| Telefony, prośby o trasę i kliknięcia w stronę z wizytówki Google | statystyki wizytówki Google |
| Wyświetlenia i pozycje fraz lokalnych | Search Console |
| Wejścia, odsetek rezerwacji, koszt pozyskania ucznia | GA4, Google Ads |
| Liczba opinii i średnia ocena | wizytówka Google |

## Realne oczekiwania

- Mapa Google na frazy z dzielnicą: **realne w 1–3 miesiące** przy 15+ opiniach i pełnej wizytówce.
- Zwykłe wyniki na „lekcje gitary [miasto]” (konkurencja z Superprof i BUKI): **trudne**, raczej 6+ miesięcy, ale wtedy nie są już potrzebne do celu.
- Frazy z dzielnicą i tematem (np. „gitara dla dzieci [dzielnica]”): realne w 2–4 miesiące.

## Otwarte pytania

- Miasto, dzielnica i czy adres może być publiczny (dom czy sala)?
- Stawka dla nowych uczniów, pakiety, zasady odwoływania lekcji?
- Czy lista oczekujących ma być w Cal.com, czy jako osobny formularz zapisujący się w Strummy?
- Kiedy zrobić zdjęcia i wideo (sesja z gitarą, nagrania uczniów za zgodą)?
