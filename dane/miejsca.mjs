// Miejsca i firmy, podzielone według potrzeby. Kolejność tutaj = kolejność na stronie.
// Pola: nazwa, opis (jedno zdanie), telefon, adres, strona (bez https://, może być puste).
export const potrzeby = [
  { id: "zdrowie", nazwa: "Zadbać o zdrowie", miejsca: [
    { nazwa: "Apteka Zielona", opis: "Apteka w centrum Komprachcic.", telefon: "77 451 50 41", adres: "Kolejowa 2A" },
    { nazwa: "Przychodnia MEDICOM", opis: "Przychodnia przy ulicy Bilińskiego.", telefon: "77 464 61 30", adres: "Bilińskiego 2", strona: "medicom.info" },
    { nazwa: "Przychodnia Gajewski & Jurasz", opis: "W tym samym budynku co MEDICOM.", telefon: "690 951 826", adres: "Bilińskiego 2", strona: "przychodniakomprachcice.pl" },
  ] },
  { id: "naprawic", nazwa: "Naprawić", miejsca: [
    { nazwa: "Warsztat Komprachcice", opis: "Serwis rowerowy: przeglądy, naprawy, rowery elektryczne. Bez umawiania.", telefon: "780 640 801", adres: "Kościelna 2", strona: "rowerowy.komprachcice.com" },
  ] },
  { id: "kupic", nazwa: "Kupić", miejsca: [
    { nazwa: "Zoologiczny Komprachcice", opis: "Karmy, smycze, legowiska i żwirek. Dowóz do około 15 km.", telefon: "77 464 61 01", adres: "Kościelna 2", strona: "zoologiczny.komprachcice.com" },
  ] },
  { id: "sprawy", nazwa: "Załatwić sprawę", miejsca: [
    { nazwa: "Urząd Gminy", opis: "Sprawy urzędowe całej gminy.", telefon: "77 403 17 00", adres: "Kolejowa 3", strona: "komprachcice.pl" },
    { nazwa: "Poczta Polska", opis: "Listy, paczki i przekazy.", telefon: "77 464 62 24", adres: "Szkolna 15" },
  ] },
  { id: "nauka", nazwa: "Uczyć się i czytać", miejsca: [
    { nazwa: "Szkoła podstawowa", opis: "Publiczna Szkoła Podstawowa im. ks. Jana Twardowskiego.", telefon: "573 946 175", adres: "Szkolna" },
    { nazwa: "Gminna Biblioteka Publiczna", opis: "Książki dla dzieci i dorosłych.", telefon: "77 464 61 58", adres: "Opolska 3", strona: "gbp-komprachcice.pl" },
  ] },
  { id: "czas", nazwa: "Spędzić czas", miejsca: [
    { nazwa: "Samorządowy Ośrodek Kultury", opis: "Muzyka, plastyka, teatr, szachy i koncerty.", telefon: "77 464 62 22", adres: "Niemodlińska 2", strona: "sokkomprachcice.pl" },
    { nazwa: "Ośrodek Sportu i Rekreacji", opis: "Hala sportowa, Orlik, boiska i siłownia zewnętrzna.", telefon: "77 464 60 40", adres: "Sportowa 18", strona: "osir.komprachcice.pl" },
  ] },
];
