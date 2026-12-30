// Sześć działów portalu. Każdy ma swoją podstronę: komprachcice.com/<id>/. Kolejność tutaj = kolejność na stronie.
// Pola działu: id (adres podstrony), nazwa (na liście), przycisk (na stronie głównej), h1, tytul (dla Google, gdy inny niż h1), wstep, opisSeo, grupy (tytuł + miejsca).
// Pola miejsca: nazwa, opis (jedno zdanie), telefon, adres, wies (gdy nie Komprachcice), strona (bez https://),
//   godziny (lista), wiecej (akapity, tylko na podstronie), lista (punkty, tylko na podstronie),
//   zdjecie + alt (plik z src/img, tylko na podstronie), adresTekst i mapaNazwa (gdy adres to punkt odbioru w innej firmie),
//   linki ([tekst, adres]), glowna: true = pokazuje się też na stronie głównej.
// Dane i źródła: Notion, „Ważne miejsca i firmy w gminie Komprachcice” (odczyt 29.12.2026).
export const potrzeby = [
  { id: "zdrowie", nazwa: "Zadbasz o zdrowie", przycisk: "Godziny i nocna opieka", h1: "Apteka i przychodnie w Komprachcicach",
    wstep: "Apteka i dwie przychodnie są na miejscu. W nocy i w święta najbliższa pomoc jest w Opolu.",
    opisSeo: "Apteka i przychodnie w Komprachcicach: telefony, adresy i godziny. Do tego nocna i świąteczna opieka w Opolu.",
    grupy: [
      { nazwa: "Na miejscu", miejsca: [
        { nazwa: "Apteka Zielona", opis: "Apteka w centrum Komprachcic.", telefon: "77 451 50 41", adres: "Kolejowa 2A", glowna: true,
          godziny: ["poniedziałek–piątek 8:00–18:30", "sobota 8:00–14:00"], linki: [["Sprawdź lek w KtoMaLek", "https://ktomalek.pl/apteki/apteka-zielona/komprachcice/an-878999"]] },
        { nazwa: "Przychodnia MEDICOM", opis: "Przychodnia przy ulicy Bilińskiego.", telefon: "77 464 61 30", adres: "Bilińskiego 2", strona: "medicom.info", glowna: true,
          godziny: ["poradnia dla dorosłych: poniedziałek–piątek 8:00–18:00"] },
        { nazwa: "Przychodnia Gajewski & Jurasz", opis: "W tym samym budynku co MEDICOM.", telefon: "690 951 826", adres: "Bilińskiego 2", strona: "przychodniakomprachcice.pl", glowna: true },
      ] },
      { nazwa: "W nocy i w święta", miejsca: [
        { nazwa: "Nocna i świąteczna opieka", opis: "Gdy przychodnia jest zamknięta, a sprawa nie może czekać. Najbliższe punkty są w Opolu: Katowicka 64 i al. Witosa 26.",
          wiecej: ["Gdy zagrożone jest życie, dzwoń pod 112."], linki: [["Aktualna lista punktów NFZ", "https://www.nfz-opole.pl/dla-pacjenta/nocna-i-swiateczna-pomoc-zdrowotna/"]] },
      ] },
    ] },
  { id: "serwis-i-naprawy", nazwa: "Naprawisz", przycisk: "Zobacz, co naprawisz", h1: "Serwis i naprawy w Komprachcicach", tytul: "Serwis rowerowy i naprawy w Komprachcicach",
    wstep: "Na początek rower. Kolejne warsztaty będziemy dopisywać.",
    opisSeo: "Co naprawisz w Komprachcicach: serwis rowerowy przy Kościelnej 2, przeglądy, naprawy i rowery elektryczne bez umawiania.",
    grupy: [
      { nazwa: "Rowery", miejsca: [
        { nazwa: "Warsztat Komprachcice", opis: "Serwis rowerowy: przeglądy, naprawy, rowery elektryczne. Bez umawiania.", telefon: "780 640 801", adres: "Kościelna 2", strona: "rowerowy.komprachcice.com", glowna: true,
          godziny: ["poniedziałek–piątek 9:00–16:00", "sobota 9:00–13:00"],
          wiecej: ["Przyjeżdżasz z rowerem w godzinach otwarcia. W sezonie naprawa trwa zwykle około tygodnia, poza sezonem około 2 dni. Dętkę często wymienią od ręki, jeśli nie ma kolejki.", "Na każdą naprawę jest 30 dni gwarancji. Przed warsztatem jest darmowy parking."],
          lista: ["przegląd roweru", "opony, dętki i centrowanie kół", "hamulce", "napęd i przerzutki", "rowery elektryczne", "rowery dziecięce", "transport roweru"],
          linki: [["Cennik napraw", "https://rowerowy.komprachcice.com/cennik/"]] },
      ] },
    ] },
  { id: "sklepy", nazwa: "Kupisz", przycisk: "Zobacz, co kupisz", h1: "Sklepy w Komprachcicach", tytul: "Sklepy w Komprachcicach: sklep zoologiczny i kombucha",
    wstep: "Na początek zakupy dla zwierząt i lokalna kombucha. Kolejne sklepy będziemy dopisywać.",
    opisSeo: "Co kupisz w Komprachcicach: sklep zoologiczny przy Kościelnej 2, karmy, smycze, legowiska i żwirek z dowozem do około 15 km. Do tego lokalna kombucha z odbiorem na miejscu.",
    grupy: [
      { nazwa: "Dla zwierząt", miejsca: [
        { nazwa: "Zoologiczny Komprachcice", opis: "Karmy, smycze, legowiska i żwirek. Dowóz do około 15 km.", telefon: "77 464 61 01", adres: "Kościelna 2", strona: "zoologiczny.komprachcice.com", glowna: true,
          godziny: ["poniedziałek–piątek 9:00–16:00", "sobota 8:00–13:00"],
          wiecej: ["Sklep działa od 1989 roku. Znajdziesz tu rzeczy dla psa, kota, gryzoni, ptaków i rybek.", "Zakupy od 200 zł przywiozą za darmo, mniejsze za 50 zł."],
          lista: ["mokra karma i przysmaki", "smycze i obroże", "legowiska i transportery", "sianko, trociny i żwirek", "karmy i klatki dla gryzoni i ptaków", "pokarmy dla rybek", "zabawki, kosmetyki i szczotki"] },
      ] },
      { nazwa: "Do picia", miejsca: [
        { nazwa: "Kombuczka", opis: "Pełnowartościowa domowa kombucha, produkowana lokalnie w małych partiach.", adres: "Kościelna 2", mapaNazwa: "Zoologiczny Komprachcice", adresTekst: "Odbiór: Kościelna 2", strona: "kombuczka.pl", glowna: true, zdjecie: "kombuczka.webp", alt: "Butelki Kombuczki",
          wiecej: ["Jako punkt odbioru możesz wybrać sklep Zoologiczny Komprachcice przy Kościelnej 2.", "To niepasteryzowany napój z fermentowanej herbaty, więc trzymaj go w lodówce. Zawiera do 0,5% alkoholu. Na stronie Kombuczki sprawdzisz, kiedy będzie kolejna partia."] },
      ] },
    ] },
  { id: "urzad-i-sprawy", nazwa: "Załatwisz sprawę", przycisk: "Wszystkie sprawy i godziny", h1: "Urząd, poczta i wywóz śmieci w Komprachcicach",
    wstep: "Urząd, poczta, śmieci, woda i pomoc. Telefony i godziny w jednym miejscu.",
    opisSeo: "Urząd gminy, poczta, PSZOK, wywóz śmieci, zakład komunalny, pomoc społeczna i prawna w Komprachcicach: telefony i godziny.",
    grupy: [
      { nazwa: "Urząd i poczta", miejsca: [
        { nazwa: "Urząd Gminy", opis: "Sprawy urzędowe całej gminy.", telefon: "77 403 17 00", adres: "Kolejowa 3", strona: "komprachcice.pl", glowna: true,
          godziny: ["poniedziałek 8:00–17:00", "wtorek–czwartek 7:30–15:30", "piątek 7:30–14:30"] },
        { nazwa: "Poczta Polska", opis: "Listy, paczki i przekazy.", telefon: "77 464 62 24", adres: "Szkolna 15", glowna: true },
      ] },
      { nazwa: "Śmieci i woda", miejsca: [
        { nazwa: "Wywóz śmieci", opis: "Harmonogramy dla pięciu rejonów gminy. Obecne obowiązują do 31 stycznia 2027 roku.", linki: [["Harmonogramy wywozu", "https://bip.komprachcice.pl/1803/gospodarka-odpadami.html"]] },
        { nazwa: "PSZOK", opis: "Punkt, do którego sam odwozisz posegregowane odpady.", telefon: "507 195 885", adres: "Rolnicza 6", glowna: true,
          godziny: ["poniedziałek 13:00–17:00", "środa 15:00–19:00", "piątek 7:00–13:00", "pierwsza i trzecia sobota miesiąca 11:00–13:00"],
          linki: [["Zasady i komunikaty", "https://komprachcice.pl/3563/punkt-selektywnej-zbiorki-odpadow-komunalnych.html"]] },
        { nazwa: "Zakład komunalny ZGKiM", opis: "Woda i kanalizacja.", telefon: "77 464 62 34", adres: "Rolnicza 6", strona: "zgkimkomprachcice.pl", http: true, godziny: ["poniedziałek–piątek 7:00–15:00"] },
      ] },
      { nazwa: "Pomoc i bezpieczeństwo", miejsca: [
        { nazwa: "Gminny Ośrodek Pomocy Społecznej", opis: "Wsparcie dla mieszkańców gminy.", telefon: "77 464 73 05", adres: "Bilińskiego 2", linki: [["Strona ośrodka", "https://komprachcice.pl/1578/gminny-osrodek-pomocy-spolecznej.html"]] },
        { nazwa: "Darmowa pomoc prawna", opis: "Dyżury przy Kolejowej 5. Pod tym numerem się zapiszesz.", telefon: "77 541 51 69", adres: "Kolejowa 5", linki: [["Dni i godziny", "https://komprachcice.pl/3350/nieodplatna-pomoc-prawna.html"]] },
        { nazwa: "Straż Miejska z Opola", opis: "Ma dyżur w gminie w czwartki od 13:00 do 14:30.", telefon: "77 402 51 00", linki: [["Szczegóły", "https://komprachcice.pl/4229/straz-miejska.html"]] },
        { nazwa: "Policja, komisariat w Niemodlinie", opis: "Obsługuje gminę Komprachcice przez całą dobę. W nagłej sprawie dzwoń pod 112.", telefon: "47 862 82 03", adres: "Bohaterów Powstań Śląskich 43", wies: "Niemodlin", linki: [["Dzielnicowi", "https://komprachcice.pl/2150/dzielnicowi.html"]] },
      ] },
      { nazwa: "Dojazd i parafie", miejsca: [
        { nazwa: "Autobus linii 8", opis: "Linia MZK Opole.", linki: [["Rozkład jazdy", "https://rozklady.mzkopole.pl/linia-8.html"]] },
        { nazwa: "Parafie", opis: "Porządek mszy i ogłoszenia znajdziesz na stronach parafii.", linki: [["Komprachcice", "https://parafiakomprachcice.eu/"], ["Ochodze", "https://parafiaochodze.pl/msze-sw/"], ["Wawelno", "https://mariamagdalena-wawelno.pl"]] },
      ] },
    ] },
  { id: "szkoly-i-przedszkola", nazwa: "Nauczysz się i poczytasz", przycisk: "Wszystkie szkoły i przedszkola", h1: "Szkoły i przedszkola w gminie Komprachcice", tytul: "Szkoły, przedszkola i biblioteka w gminie Komprachcice",
    wstep: "Biblioteka, cztery szkoły podstawowe, trzy przedszkola i żłobek w całej gminie.",
    opisSeo: "Biblioteka, szkoły podstawowe, przedszkola i żłobek w gminie Komprachcice: adresy, telefony i strony.",
    grupy: [
      { nazwa: "Biblioteka", miejsca: [
        { nazwa: "Gminna Biblioteka Publiczna", opis: "Książki dla dzieci i dorosłych.", telefon: "77 464 61 58", adres: "Opolska 3", strona: "gbp-komprachcice.pl", glowna: true,
          wiecej: ["Dzieci i dorośli mają osobne oddziały z innymi godzinami. Filia działa też w Domecku przy Opolskiej 52."],
          linki: [["Godziny otwarcia", "https://gbp-komprachcice.pl/inne/elementor-89708/"]] },
      ] },
      { nazwa: "Szkoły podstawowe", miejsca: [
        { nazwa: "Szkoła Podstawowa w Komprachcicach", opis: "Im. ks. Jana Twardowskiego.", telefon: "77 464 77 37", adres: "Szkolna 18", strona: "www.psp.komprachcice.pl", http: true, glowna: true },
        { nazwa: "Szkoła Podstawowa w Polskiej Nowej Wsi", telefon: "77 464 62 15", adres: "Lipowa 56", wies: "Polska Nowa Wieś", strona: "www.psppnw.pl", http: true },
        { nazwa: "Szkoła Podstawowa w Wawelnie", telefon: "77 464 61 38", adres: "Nowowiejska 14", wies: "Wawelno", strona: "www.pspwawelno.pl", http: true },
        { nazwa: "Szkoła Podstawowa w Domecku", telefon: "77 464 61 76", adres: "Opolska 52", wies: "Domecko", strona: "www.szkola.domecko.pl", http: true },
      ] },
      { nazwa: "Przedszkola i żłobek", miejsca: [
        { nazwa: "Przedszkole w Komprachcicach", telefon: "77 464 61 46", adres: "Opolska 1", strona: "www.ppkom.szkolnastrona.pl", http: true },
        { nazwa: "Przedszkole w Polskiej Nowej Wsi", telefon: "77 464 61 99", adres: "Lipowa 102", wies: "Polska Nowa Wieś", strona: "www.pppnw.komprachcice.pl", http: true },
        { nazwa: "Przedszkole w Ochodzach", telefon: "77 464 62 51", adres: "Ogrodowa 2", wies: "Ochodze", strona: "www.ppocho.szkolnastrona.pl", http: true },
        { nazwa: "Żłobek w Polskiej Nowej Wsi", telefon: "77 413 30 24", adres: "Lipowa 102", wies: "Polska Nowa Wieś", strona: "www.zlobekpnw.szkolnastrona.pl", http: true },
      ] },
    ] },
  { id: "co-robic-w-komprachcicach", nazwa: "Spędzisz czas", przycisk: "Zobacz trasy i zajęcia", h1: "Co robić w Komprachcicach?", tytul: "Co robić w Komprachcicach: trasy rowerowe i zajęcia",
    wstep: "Na zajęciach, na hali albo na rowerze. Mamy trzy trasy z mapkami, od krótkiej pętli po wycieczkę na cały dzień.",
    opisSeo: "Trasy rowerowe z mapkami, zajęcia dla dzieci i dorosłych, dom kultury, hala sportowa i Orlik w gminie Komprachcice.",
    grupy: [
      { nazwa: "Kultura i sport", miejsca: [
        { nazwa: "Samorządowy Ośrodek Kultury", opis: "Muzyka, plastyka, teatr, szachy i koncerty. Trwa remont, więc zajęcia są w innych salach.", telefon: "77 464 62 22", adres: "Niemodlińska 2", strona: "sokkomprachcice.pl", glowna: true },
        { nazwa: "Ośrodek Sportu i Rekreacji", opis: "Hala sportowa, Orlik, boiska i siłownia zewnętrzna.", telefon: "77 464 60 40", adres: "Szkolna 18", strona: "osir.komprachcice.pl", glowna: true },
      ] },
    ] },
];
