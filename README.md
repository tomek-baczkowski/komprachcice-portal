# komprachcice.com – portal gminy Komprachcice

Strona statyczna: HTML, CSS i krótki skrypt, bez bazy danych, plików cookie i statystyk.
Brief i ustalenia: Notion → Komprachcice → Notatki i analizy → „Strona główna komprachcice.com – brief”.

| Plik / folder | Co tam jest |
|---|---|
| `dane/portal.mjs` | telefon, właściciel, adres e-mail, adres formularza newslettera |
| `dane/miejsca.mjs` | firmy i ważne miejsca; tu dopisujesz nowy wpis |
| `dane/trasy.mjs` | trasy rowerowe; mapki w `src/img/mapy/`, pliki GPX w `src/trasy/` |
| `dane/oferta.mjs` | cennik dla firm |
| `strony/glowna.mjs`, `strony/prywatnosc.mjs` | układ i teksty stron |
| `lib/layout.mjs` | nagłówek, stopka, dane dla Google |
| `src/` | wygląd, font Figtree, logo, zdjęcia, skrypt |

Budowanie: `node build.mjs`, wynik w `dist/`. Podgląd z polem newslettera: `npm run podglad`.
Publikacja: GitHub Pages po każdej zmianie w `main` (`.github/workflows/pages.yml`), gdy repozytorium jest publiczne.

## Przed uruchomieniem

- `newsletter` w `dane/portal.mjs`: adres formularza MailerLite. Bez niego strona pisze „Zapisy ruszą wkrótce”.
- `mail` w `dane/portal.mjs`: po założeniu przekierowania w cyber_Folks. Bez niego jest tylko telefon.
- DNS domeny komprachcice.com. Subdomeny rowerowy i zoologiczny oraz rekordy poczty zostają bez zmian.

Podpis „© autorzy OpenStreetMap” w stopce i na mapkach musi zostać.
