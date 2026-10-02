# Prompt dla Claude Design: strona lekcji gitary

_2026-10-02_

Wklej wszystko poniżej linii do nowego projektu w Claude Design. Przed wklejeniem uzupełnij pola `[W NAWIASACH]`. Jeśli czegoś nie wiesz, zostaw nawias, a projekt pokaże tam miejsce na treść.

---

Zaprojektuj stronę internetową (landing + 2 podstrony) dla prywatnego nauczyciela gry na gitarze, który uczy **stacjonarnie** w [MIASTO, DZIELNICA]. Strona będzie pod adresem `gitara.romanczuk.online`. Potem zbuduję ją w Next.js i Tailwind CSS, więc projektuj w komponentach, które łatwo przenieść do kodu.

## Cel strony

Strona ma zamieniać odwiedzających na **rezerwację darmowej lekcji próbnej** (osadzony kalendarz Cal.com). Gdy nie ma wolnych terminów, ma zbierać zapisy na **listę oczekujących**. Większość ruchu przyjdzie z telefonu: z mapy Google i z wyszukiwania „lekcje gitary [dzielnica]”. Dlatego **projektuj najpierw na telefon** (szerokość 390 px), a potem na desktop (1440 px).

## Odbiorcy

1. **Rodzice dzieci w wieku 7–15 lat.** Liczy się bezpieczeństwo, zaufanie, cena, dojazd i to, czy dziecko nie straci zapału.
2. **Dorośli od zera**, także 30+ („czy nie jest za późno?”). Boją się, że nie dadzą rady, mają mało czasu.
3. **Osoby, które utknęły na nauce z YouTube.** Chcą planu i poprawienia błędów technicznych.

## Na tle konkurencji (wnioski z researchu)

Lokalne szkoły gitary w Polsce mają przestarzałe strony: ukryty cennik, zapis tylko przez telefon, brak zdjęcia nauczyciela i mało opinii. Katalogi (Superprof, BUKI) są bezosobowe. Ta strona ma być ich przeciwieństwem:
- **cena widoczna od razu**,
- **zapis w 2 kliknięciach**,
- **prawdziwa osoba z twarzą**,
- **dowody**: opinie, nagrania uczniów.

## Kierunek wizualny

- **Ciepło i charakter, a nie szablon szkoły muzycznej ani korporacyjny SaaS.** Skojarzenia: drewno pudła gitary, struny, ciepłe światło sali prób, okładki płyt, plakaty koncertowe, notatnik z tabulaturą.
- Paleta oparta na ciepłych, ziemistych barwach (np. bursztyn, kolor drewna, kremowe tło, głęboka zieleń lub atrament) z jednym mocnym kolorem akcentu dla przycisków.
- **Bez** fioletowo-niebieskich gradientów, glassmorphismu, ikon 3D, zdjęć ze stocków z uśmiechniętymi ludźmi i „gitar z clipartu”.
- Typografia: wyrazisty krój do nagłówków (np. szeryfowy albo w stylu plakatu) i czytelny bezszeryfowy do tekstu. **Fonty muszą mieć pełne polskie znaki (ą, ę, ł, ś, ż, ź, ć, ń, ó)** i być dostępne w Google Fonts.
- Drobne motywy graficzne, które pasują do tematu i nie są kiczowate: linie strun jako separatory, diagram chwytu albo fragment tabulatury jako ozdobnik, numeracja sekcji jak progi gryfu.
- Miejsca na **prawdziwe zdjęcia** (nauczyciel z gitarą, sala, dłonie na gryfie). Wstaw wyraźne placeholdery z opisem, jakie zdjęcie ma tam być.
- Animacje oszczędnie: delikatne wejście sekcji, „drganie struny” przy najechaniu na przycisk. Respektuj ustawienie `prefers-reduced-motion`.
- Jasny motyw jako podstawowy; ciemny opcjonalnie.

## Struktura strony głównej (w tej kolejności)

1. **Pasek nawigacji (przyklejony):** logo lub imię i nazwisko, kotwice (Lekcje, Cennik, O mnie, Opinie, FAQ), przycisk „Umów lekcję próbną”. Na telefonie przycisk rezerwacji przyklejony do dołu ekranu.
2. **Hero:**
   - H1: „Lekcje gry na gitarze — [dzielnica], [miasto]”,
   - podtytuł: „Indywidualne lekcje dla dzieci i dorosłych. Od pierwszego akordu do ulubionych piosenek — z planem, nie chaosem z YouTube.”,
   - główny przycisk: „Umów darmową lekcję próbną”, drugi: „Zobacz cennik”,
   - pod przyciskami trzy fakty: ★ [ocena] z Google ([liczba] opinii) · [X] lat uczenia · [liczba] uczniów,
   - po prawej (na telefonie pod spodem) duże zdjęcie nauczyciela z gitarą.
3. **Dla kogo:** 3 karty: Dzieci (od [X] lat), Dorośli od zera („nigdy nie jest za późno”), Gitara elektryczna / akustyczna / klasyczna.
4. **Jak wyglądają lekcje:** 3–4 kroki:
   1. lekcja próbna i rozmowa o celu,
   2. plan nauki dopasowany do ulubionych piosenek,
   3. po każdej lekcji notatki i materiały w aplikacji (wyróżnik: nauczyciel prowadzi uczniów w swojej aplikacji Strummy; pokaż mały mockup telefonu z listą piosenek i notatką z lekcji),
   4. widoczne postępy.
5. **Cennik:** 2–3 opcje:
   - pojedyncza lekcja [CENA] zł / [45/60] min,
   - pakiet miesięczny 4 lekcje [CENA] zł,
   - lekcja próbna 0 zł / 30 min.
   Jedną opcję wyróżnij jako najczęściej wybieraną. Pod spodem krótkie zasady: odwoływanie do [X] h przed lekcją, płatność.
6. **O mnie:** zdjęcie, krótkie bio w pierwszej osobie, 3–4 punkty doświadczenia, miejsce na krótkie wideo („Poznaj mnie w 60 sekund”).
7. **Opinie:** karty z opiniami z Google (imię, gwiazdki, treść, „rodzic ucznia / uczeń dorosły”), link „Zobacz wszystkie opinie w Google”, miejsce na 2–3 krótkie nagrania uczniów grających utwór.
8. **Gdzie:** mapa (placeholder), adres lub obszar, dojazd, parking, zdjęcie sali.
9. **FAQ (rozwijane):**
   - Ile kosztuje lekcja?
   - Od ilu lat dziecko może zacząć?
   - Czy muszę mieć własną gitarę?
   - Ile trwa nauka pierwszej piosenki?
   - Co jeśli muszę odwołać lekcję?
   - Czy dorosły zaczynający od zera da radę?
10. **Rezerwacja (sekcja końcowa):** nagłówek „Zagrajmy pierwszą piosenkę”, miejsce na osadzony kalendarz Cal.com (placeholder o szerokości kontenera, ok. 600 px wysokości).
    - **Wariant B tej sekcji, gdy brak miejsc:** komunikat „Grafik jest teraz pełny — zapisz się na listę oczekujących” i formularz (imię, telefon/e-mail, dla kogo lekcje, preferowane dni i godziny, zgoda RODO).
11. **Stopka:** dane kontaktowe (telefon klikalny), link do wizytówki Google, Instagram/YouTube, link „romanczuk.online”, polityka prywatności, ustawienia cookies.

## Dodatkowo zaprojektuj

- **Podstronę „Lekcje gitary dla dzieci”** (ten sam system, treść dla rodziców: bezpieczeństwo, motywacja, jak wygląda pierwsza lekcja, cennik, FAQ dla rodziców).
- **Podstronę artykułu** (np. „Ile kosztują lekcje gitary w [mieście]?”): wygodny do czytania układ tekstu, spis treści, wyróżniony przycisk rezerwacji w treści i na końcu.
- **Baner zgody na cookies** (zgodny z RODO, przyciski „Akceptuję” i „Odrzucam” równorzędne wizualnie, link „Ustawienia”). Nie może zasłaniać przycisku rezerwacji na telefonie.
- **Stany komponentów:** przycisk (zwykły, najechany, aktywny, focus), rozwinięte i zwinięte FAQ, formularz z błędem walidacji i po wysłaniu.

## Wymagania

- Wszystkie teksty po polsku. Użyj powyższych treści, a nie lorem ipsum.
- Dostępność na poziomie WCAG AA: kontrast, widoczny focus, cele dotykowe min. 44 px, sensowna hierarchia nagłówków (jeden H1 na stronę).
- Tylko lekkie elementy, bo strona ma się szybko ładować (Core Web Vitals): bez ciężkich wideo w tle i bez karuzeli w hero.
- Na końcu zbierz system: kolory (tokeny), skalę typografii, odstępy, promienie, cienie oraz komponenty (przycisk, karta, karta cennika, karta opinii, element FAQ, pole formularza), żebym mógł przenieść go do Tailwinda.

Najpierw pokaż mi **2–3 różne kierunki wizualne** samego hero (na telefonie i desktopie), a dopiero po moim wyborze zaprojektuj resztę.
