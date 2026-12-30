# komprachcice.com – portal gminy Komprachcice

Strona statyczna: HTML, CSS i krótki skrypt, bez bazy danych, plików cookie i statystyk.
Brief i ustalenia: Notion → Komprachcice → Notatki i analizy → „Strona główna komprachcice.com – brief”.

| Plik / folder | Co tam jest |
|---|---|
| `dane/portal.mjs` | telefon, właściciel, adres e-mail, adres formularza newslettera |
| `dane/miejsca.mjs` | sześć działów z podstronami oraz firmy i ważne miejsca; tu dopisujesz nowy wpis |
| `dane/trasy.mjs` | trasy rowerowe; mapki w `src/img/mapy/`, pliki GPX w `src/trasy/` |
| `dane/oferta.mjs` | cennik dla firm |
| `strony/glowna.mjs`, `strony/podstrona.mjs`, `strony/prywatnosc.mjs` | układ i teksty stron |
| `lib/czesci.mjs` | zajęcia, karta trasy i linki miejsca, wspólne dla strony głównej i podstron |
| `lib/layout.mjs` | nagłówek, stopka, dane dla Google |
| `src/` | wygląd, font Figtree, logo, zdjęcia, skrypt |

## Podstrony

| Adres | Przycisk | Co jest |
|---|---|---|
| `/zdrowie/` | Zadbasz o zdrowie | apteka, przychodnie, nocna opieka |
| `/serwis-i-naprawy/` | Naprawisz | serwis rowerowy |
| `/sklepy/` | Kupisz | sklep zoologiczny, Kombuczka z odbiorem w sklepie |
| `/urzad-i-sprawy/` | Załatwisz sprawę | urząd, poczta, śmieci, woda, pomoc, policja, autobus, parafie |
| `/szkoly-i-przedszkola/` | Nauczysz się i poczytasz | biblioteka, szkoły, przedszkola, żłobek |
| `/co-robic-w-komprachcicach/` | Spędzisz czas | ośrodek kultury, OSiR, zajęcia, trasy rowerowe |

Podstrona powstaje sama z jednego działu w `dane/miejsca.mjs` (`id` to adres).

- **Nowy wpis:** dopisz obiekt w `grupy → miejsca` właściwego działu. Opis pól jest na górze pliku. `glowna: true` pokazuje wpis także na stronie głównej.
- **Nowy dział:** dodaj obiekt na liście `potrzeby` i rysunek o tym samym `id` w `strony/podstrona.mjs`.
- **Zajęcia:** `lib/czesci.mjs`. **Trasy:** `dane/trasy.mjs`.
- Mapa strony (`sitemap.xml`) uzupełnia się sama.

## Budowanie i publikacja

Budowanie: `node build.mjs`, wynik w `dist/`. Podgląd z polem newslettera: `npm run podglad`.
Publikacja: GitHub Pages po każdej zmianie w `main` (`.github/workflows/pages.yml`), gdy repozytorium jest publiczne.

## Przed uruchomieniem

- `newsletter` w `dane/portal.mjs`: adres formularza „Newsletter komprachcice.com” w MailerLite (grupa „Portal Komprachcice.com”, potwierdzenie mailem włączone). Pusta wartość = napis „Zapisy ruszą wkrótce”.
- Przekierowanie kontakt@komprachcice.com w cyber_Folks. Adres jest już na stronie.
- DNS domeny komprachcice.com. Subdomeny rowerowy i zoologiczny oraz rekordy poczty zostają bez zmian.

Podpis „© autorzy OpenStreetMap” w stopce i na mapkach musi zostać.
