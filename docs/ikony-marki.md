---
created: 2026-10-12
updated: 2026-10-12
---

# Ikony marki — monogram G

Źródło projektu: Claude Design, projekt `fddb1cc3-…`, plik „Ikony marki.dc.html” (3 kierunki, rekomendacja 1a).

## Znak

Kondensowane „G” w duchu Big Shoulders Black na pełnym tle ink. Siatka 16 (jednostka = 1/16 boku): kreska 2, światło w literze 4, margines 3 z boków i 2 góra/dół. Jeden kolor znaku (paper `#efe9dc`) na ink `#17322a`, bez ramki, bez akcentu.

Ścieżka (viewBox 512, jednostka = 32 px): `M96 64H416V128H160V384H352V320H256V256H416V448H96Z`.

## Pliki

| Plik | Rozmiar | Rola |
| --- | --- | --- |
| `app/icon.svg` | viewBox 512 | favicon SVG (Next.js dodaje `<link rel="icon">`) |
| `app/favicon.ico` | 16 + 32 + 48 | fallback; krawędzie na pełnych pikselach, bez antyaliasingu |
| `app/apple-icon.png` | 180×180 | iOS (system sam zaokrągla) |
| `public/icon-192.png`, `public/icon-512.png` | maskable | manifest (`app/manifest.ts`); litera 75%, mieści się w kole 80% |
| `public/logo.svg` | viewBox 512 | `Organization.logo` w schema.org — ten sam znak |

Rastry generuje skrypt oparty na tych samych prostokątach siatki (Pillow); SVG jest źródłem prawdy. Po zmianie znaku regeneruj wszystkie pliki razem.

## Zasady użycia

- **Minimum**: 16 px na ekranie (tylko z favicon.ico), 24 px dla SVG, 6 mm w druku.
- **Odstęp ochronny**: wokół kwadratu ink połowa jego boku z każdej strony. Wewnątrz nic nie dodawać.
- **Wolno**: skalować proporcjonalnie; stawiać na dowolnym tle (kwadrat ink jest częścią znaku); w druku jednokolorowym ink na paper lub paper na ink; obok znaku nazwa „Gitara Warszawa” w Big Shoulders Display 900, wersaliki.
- **Nie wolno**: zmieniać kolorów (żadnej czerwieni ani ochry w znaku), dodawać ramki, cienia, gradientu, zaokrąglać kwadratu, obracać, rozciągać, używać litery bez tła ink, robić osobnego logo do schema.org.
