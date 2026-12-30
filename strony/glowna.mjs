import { portal, mail, podglad } from "../dane/portal.mjs";
import { potrzeby } from "../dane/miejsca.mjs";
import { trasy } from "../dane/trasy.mjs";
import { oferta } from "../dane/oferta.mjs";
import { strona, esc, tel } from "../lib/layout.mjs";

const PIN = `<svg class="pin" aria-hidden="true" viewBox="0 0 24 32"><path fill-rule="evenodd" d="M12 0a12 12 0 0 1 12 12c0 7.5-7.6 14.6-12 20C7.6 26.6 0 19.5 0 12A12 12 0 0 1 12 0zm0 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>`;
const mapa = (m) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${m.nazwa} ${m.adres} Komprachcice`)}`;
const zadzwon = (klasa = "btn") => `<a class="${klasa}" href="tel:${portal.telefonLink}">Zadzwoń: ${portal.telefon}</a>`;

const miejsce = (m) => `<li>${PIN}<div><h3>${esc(m.nazwa)}</h3><p>${esc(m.opis)}</p>
<p class="linki"><a href="${tel(m.telefon)}">${m.telefon}</a><a href="${esc(mapa(m))}">${esc(m.adres)}</a>${m.strona ? `<a href="https://${m.strona}">${m.strona}</a>` : ""}</p></div></li>`;

const newsletter = portal.newsletter || podglad
  ? `<form class="zapis" action="${esc(portal.newsletter)}" method="post" data-zapis>
<label for="email">Twój adres e-mail</label>
<div class="pole"><input id="email" name="fields[email]" type="email" autocomplete="email" required><button class="btn" type="submit">Zapisz mnie</button></div>
<p class="wynik" role="status" data-wynik></p>
<p class="drobne">Zapisując się, zgadzasz się na maile o wydarzeniach i nowych firmach w gminie. Zbieramy tylko adres e-mail, a wypiszesz się jednym kliknięciem. <a href="prywatnosc/">Polityka prywatności</a></p>
</form>`
  : `<p><strong>Zapisy ruszą wkrótce.</strong></p>`;

const trasa = (t) => `<article class="trasa ${t.w / t.h > 1.4 ? "trasa-szeroka" : ""}" style="--p:${t.w / t.h}">
<a class="mapka" href="img/mapy/${t.mapa}.svg"><img src="img/mapy/${t.mapa}.svg" alt="Mapa trasy: ${esc(t.nazwa)}. Otwórz większą." width="${t.w}" height="${t.h}" loading="lazy"></a>
<div><p class="km">${t.km} km</p><h3>${esc(t.nazwa)}</h3><p>${esc(t.opis)}</p>
<p class="linki">${t.gpx ? `<a href="trasy/${t.gpx}" download>Pobierz plik GPX</a>` : `<a href="${t.link}">${t.linkTekst}</a>`}</p></div></article>`;

const pozycja = (o) => `<details><summary><span class="o-nazwa">${esc(o.nazwa)}</span><span class="o-cena"><b>${esc(o.cena)}</b>${o.dopisek ? ` <small>${esc(o.dopisek)}</small>` : ""}</span></summary>
<ul>${o.zawiera.map((z) => `<li>${esc(z)}</li>`).join("")}</ul></details>`;

export default () => strona({
  tytul: "Komprachcice.com: firmy, miejsca i trasy w gminie Komprachcice",
  opis: "Co załatwisz w Komprachcicach: apteka, przychodnie, serwis rowerowy, sklepy, urząd, zajęcia i trzy trasy rowerowe z mapkami.",
  tresc: `<main id="tresc">
<section class="start">
<img class="gmina" src="img/gmina.svg" alt="" width="1000" height="984">
<div class="wrap">
<h1>Co załatwisz<br>w Komprachcicach?</h1>
<div class="szukaj" data-szukaj>
<ul class="potrzeby">${potrzeby.map((p) => `<li><a href="#${p.id}">${p.nazwa}</a></li>`).join("")}</ul>
<div class="wyniki">${potrzeby.map((p) => `<section id="${p.id}"><h2>${p.nazwa}</h2><ul class="miejsca">${p.miejsca.map(miejsce).join("")}</ul></section>`).join("")}</div>
</div>
</div>
</section>

<div class="dwa">
<section class="dla-ciebie" id="newsletter"><div>
<h2>Mieszkasz w gminie Komprachcice?</h2>
<p class="duzy">Zapisz się na newsletter. Napiszemy o nowych wydarzeniach i nowych firmach w okolicy, najwyżej raz na 2 miesiące.</p>
${newsletter}
</div></section>
<section class="dla-firmy"><div>
<h2>Masz firmę w gminie Komprachcice?</h2>
<p class="duzy">Zrób u nas wpis, żeby znaleźli Cię klienci z okolicy. Kosztuje 99 zł za rok. Możemy też zrobić Ci stronę, reklamę albo poprowadzić profil.</p>
<p class="przyciski">${zadzwon("btn btn-zolty")}<a class="btn btn-obrys" href="#oferta">Zobacz ofertę</a></p>
</div></section>
</div>

<section class="wrap blok" id="trasy">
<h2>Trzy trasy na rower</h2>
<div class="trasy">${trasy.map(trasa).join("")}</div>
<p class="uwaga">Tras jeszcze nie sprawdziliśmy w terenie. Jeśli coś się nie zgadza, zadzwoń.</p>
</section>

<section class="jasne" id="zajecia"><div class="wrap blok">
<h2>Zajęcia po szkole i po pracy</h2>
<div class="kolumny">
<div><h3>Dom kultury</h3>
<p>Gitara, pianino, ukulele, perkusja, śpiew, plastyka, teatr, szachy i foto-wideo. Dla najmłodszych zajęcia sensoryczne i dogoterapia, a dla dorosłych „Architektura spokoju”: oddech i uważność.</p>
<p>Trwa remont, więc zajęcia są w innych salach. Miejsce sprawdź w planie.</p>
<p class="linki"><a href="https://sokkomprachcice.pl/279/harmonogram-zajec-w-roku-kulturalnym-20262027.html">Plan zajęć</a><a href="tel:+48515105505">Zapisy: 515 105 505</a></p></div>
<div><h3>Hala sportowa i Orlik</h3>
<p>Siatkówka dziewcząt, piłka ręczna, badminton, piłka nożna i lekkoatletyka dla dzieci i młodzieży. Zapisy prowadzą trenerzy, ich telefony są w planie.</p>
<p class="linki"><a href="https://osir.komprachcice.pl/1366/zajecia-sportowe.html">Plan zajęć</a><a href="tel:+48774646040">OSiR: 77 464 60 40</a></p></div>
</div>
</div></section>

<section class="wrap blok oferta" id="oferta">
<div class="oferta-wstep"><h2>Oferta dla firm</h2>
<p class="duzy">Zacznij od wpisu albo od razu od własnej strony pod adresem nazwafirmy.komprachcice.com. Ceny są takie same dla wszystkich.</p>
<p class="przyciski">${zadzwon()}${mail ? `<a class="btn btn-obrys" href="mailto:${mail}">${mail}</a>` : ""}</p></div>
<div><div class="cennik">${oferta.map(pozycja).join("")}</div>
<p class="uwaga">Ceny są końcowe i na wszystko dostajesz fakturę. Teksty i zdjęcia są Twoje, a stronę możesz zabrać na własną domenę. Z usług miesięcznych rezygnujesz z miesięcznym wyprzedzeniem. Jeśli zapłacisz za rok i zrezygnujesz wcześniej, wykorzystane miesiące liczymy bez rabatu, a resztę zwracamy.</p></div>
</section>

<section class="jasne"><div class="wrap blok kolumny">
<div class="osoba"><img src="img/tomek.webp" alt="Tomek" width="640" height="800" loading="lazy"><div><h2>Portal prowadzi Tomek</h2><p>Robi strony internetowe, reklamy i automatyzacje dla firm. Zadzwoń, jeśli chcesz coś dopisać albo poprawić.</p><p class="linki"><a href="https://tomekbaczkowski.pl">tomekbaczkowski.pl</a></p></div></div>
<div class="osoba"><img src="img/kombuczka.webp" alt="Butelki Kombuczki" width="480" height="600" loading="lazy"><div><h2>Do picia polecamy Kombuczkę</h2><p>To nasza domowa kombucha. Co jest teraz dostępne i jak zamówić, sprawdzisz na jej stronie.</p><p class="linki"><a href="https://kombuczka.pl">kombuczka.pl</a></p></div></div>
</div></section>
</main>`,
});
