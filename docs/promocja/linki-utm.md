---
created: 2026-10-03
updated: 2026-10-03
---

# Linki z UTM i kody QR

Każde miejsce, w którym podajesz adres strony, dostaje własny link z parametrami UTM. Dzięki temu GA4 pokazuje, skąd naprawdę przychodzą osoby, które rezerwują lekcję (**Raporty → Pozyskiwanie → Pozyskiwanie ruchu**, wymiar „Źródło/medium sesji”).

Zasady:

- `utm_campaign=lekcje` wszędzie, chyba że robisz osobną akcję (np. `wrzesien-2027` przed rokiem szkolnym).
- Nie używaj linków z UTM wewnątrz strony ani w miejscach, które Google indeksuje jako linki do strony (np. nie w artykułach na innych blogach). Canonical i tak wskazuje czysty adres, więc dla SEO jest to bezpieczne.
- Nowe miejsce = nowy wiersz w tabeli, małe litery, bez polskich znaków.

## Linki

| Gdzie | Link |
| --- | --- |
| OLX (ogłoszenie) | `https://gitarawarszawa.pl/?utm_source=olx&utm_medium=referral&utm_campaign=lekcje` |
| Wizytówka Google: pole „Witryna” | `https://gitarawarszawa.pl/?utm_source=google&utm_medium=organic_local&utm_campaign=wizytowka` |
| Wizytówka Google: link do rezerwacji | `https://gitarawarszawa.pl/?utm_source=google&utm_medium=organic_local&utm_campaign=wizytowka#rezerwacja` |
| BUKI | `https://gitarawarszawa.pl/?utm_source=buki&utm_medium=referral&utm_campaign=lekcje` |
| Superprof | `https://gitarawarszawa.pl/?utm_source=superprof&utm_medium=referral&utm_campaign=lekcje` |
| e-korepetycje | `https://gitarawarszawa.pl/?utm_source=ekorepetycje&utm_medium=referral&utm_campaign=lekcje` |
| Instagram (bio) | `https://gitarawarszawa.pl/?utm_source=instagram&utm_medium=social&utm_campaign=bio` |
| Facebook | `https://gitarawarszawa.pl/?utm_source=facebook&utm_medium=social&utm_campaign=lekcje` |
| romanczuk.online (portfolio) | `https://gitarawarszawa.pl/?utm_source=romanczuk_online&utm_medium=referral&utm_campaign=lekcje` |
| SMS / WhatsApp do znajomych | `https://gitarawarszawa.pl/?utm_source=polecenie&utm_medium=sms&utm_campaign=lekcje` |
| Ulotka (QR) | `docs/promocja/qr/ulotka.png` / `.svg` |
| Plakat (QR) | `docs/promocja/qr/plakat.png` / `.svg` |
| Wizytówka papierowa (QR) | `docs/promocja/qr/wizytowka-papierowa.png` / `.svg` |

Wizytówka Google ma `utm_source=google`. To celowe: GA4 rozróżni wejścia z Map i wizytówki (`organic_local`) od zwykłych wyników wyszukiwania (`organic`).

## Kody QR

Pliki w `docs/promocja/qr/`: SVG do druku (skaluje się bez utraty jakości), PNG do szybkiego podglądu. Wszystkie prowadzą na stronę główną z UTM (`utm_medium=print`, źródło = nazwa pliku).

Do zrobienia po założeniu wizytówki Google: **QR do wystawienia opinii**, który można pokazać na lekcji. Link do opinii znajdziesz w wizytówce w sekcji „Poproś o opinie”. Wpisz go do `site.links.googleReviews` w `lib/site.ts` i wygeneruj kod:

```bash
uv run --with "qrcode[pil]" python -c "import qrcode; qrcode.make('LINK_DO_OPINII', box_size=20, border=2).save('docs/promocja/qr/opinie-google.png')"
```

Nowy kod z UTM generujesz tak samo, podstawiając link z tabeli.
