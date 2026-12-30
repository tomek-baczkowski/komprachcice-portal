import { portal, mail, podglad } from "../dane/portal.mjs";
import { strona } from "../lib/layout.mjs";

const zNewsletterem = portal.newsletter || podglad;
export default () => strona({
  tytul: `Polityka prywatności – ${portal.nazwa}`,
  opis: `Jakie dane zbiera portal ${portal.nazwa} i jak wypisać się z newslettera.`,
  sciezka: "prywatnosc/",
  korzen: "../",
  tresc: `<main class="wrap tekst" id="tresc">
<h1>Polityka prywatności</h1>
<h2>Kto odpowiada za dane</h2>
<p>Administratorem danych jest ${portal.wlasciciel}. Telefon: <a href="tel:${portal.telefonLink}">${portal.telefon}</a>${mail ? `, e-mail: <a href="mailto:${mail}">${mail}</a>` : ""}.</p>
<h2>Co zbiera strona</h2>
<p>Strona nie zapisuje plików cookie i nie prowadzi statystyk odwiedzin. Kroje pisma, zdjęcia i mapki wczytują się z tego samego serwera co strona.</p>
<p>Strona działa na serwerach GitHub Pages (GitHub, Inc., USA). Dostawca może zapisywać w dziennikach serwera dane techniczne odwiedzin, w tym adres IP, w celach bezpieczeństwa.</p>
${zNewsletterem ? `<h2>Newsletter</h2>
<p>Zbieramy tylko Twój adres e-mail. Wysyłamy na niego informacje o wydarzeniach i nowych firmach w gminie Komprachcice, najwyżej raz na 2 miesiące. Zapis działa dopiero wtedy, gdy potwierdzisz go w mailu.</p>
<p>Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO i art. 398 Prawa komunikacji elektronicznej). Możesz ją wycofać w każdej chwili linkiem w każdym mailu. Adres przechowujemy do czasu wypisania się, a informację o zgodzie i jej wycofaniu tak długo, jak wymaga tego wykazanie zgodności z prawem.</p>
<p>Maile wysyłamy przez MailerLite. Przy zapisie narzędzie rejestruje też datę i adres IP, żeby potwierdzić zgodę.</p>
` : ""}<h2>Gdy do nas zadzwonisz lub napiszesz</h2>
<p>Dane, które podasz, wykorzystujemy tylko do obsługi Twojej sprawy, na przykład wpisu firmy (art. 6 ust. 1 lit. b i f RODO).</p>
<h2>Dane firm i miejsc</h2>
<p>Nazwy, adresy i telefony ważnych miejsc pochodzą z ich stron i z Google Maps. Jeśli coś jest nieaktualne albo chcesz usunąć wpis, zadzwoń.</p>
<h2>Twoje prawa</h2>
<p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przeniesienia, prawo sprzeciwu oraz prawo wycofania zgody w każdej chwili. Wycofanie zgody nie wpływa na zgodność z prawem wcześniejszego przetwarzania. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
<p>Ostatnia aktualizacja: 30.12.2026</p>
</main>`,
});
