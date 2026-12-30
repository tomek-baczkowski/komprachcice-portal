import { portal, mail, podglad } from "../dane/portal.mjs";
import { potrzeby } from "../dane/miejsca.mjs";
import { oferta } from "../dane/oferta.mjs";
import { strona, esc } from "../lib/layout.mjs";
import { PIN, zadzwon, linkiMiejsca, zajecia } from "../lib/czesci.mjs";

const miejsce = (m) => `<li>${PIN}<div><h3>${esc(m.nazwa)}</h3>${m.opis ? `<p>${esc(m.opis)}</p>` : ""}
<p class="linki">${linkiMiejsca(m)}</p></div></li>`;
const naGlownej = (p) => p.grupy.flatMap((g) => g.miejsca).filter((m) => m.glowna);

const newsletter = portal.newsletter || podglad
  ? `<form class="zapis" action="${esc(portal.newsletter)}" method="post" data-zapis>
<label for="email">Twój adres e-mail</label>
<div class="pole"><input id="email" name="fields[email]" type="email" autocomplete="email" required><button class="btn" type="submit">Zapisz mnie</button></div>
<p class="wynik" role="status" data-wynik></p>
<p class="drobne">Zapisując się, zgadzasz się na maile o wydarzeniach i nowych firmach w gminie. Zbieramy tylko adres e-mail, a wypiszesz się jednym kliknięciem. <a href="prywatnosc/">Polityka prywatności</a></p>
</form>`
  : `<p><strong>Zapisy ruszą wkrótce.</strong></p>`;

const pozycja = (o) => `<details><summary><span class="o-nazwa">${esc(o.nazwa)}</span><span class="o-cena"><b>${esc(o.cena)}</b>${o.dopisek ? ` <small>${esc(o.dopisek)}</small>` : ""}</span></summary>
<ul>${o.zawiera.map((z) => `<li>${esc(z)}</li>`).join("")}</ul></details>`;

export default () => strona({
  tytul: "Komprachcice.com: firmy i ważne miejsca w gminie Komprachcice",
  opis: "Co załatwisz w Komprachcicach: apteka, przychodnie, serwis rowerowy, sklepy, urząd, szkoły, zajęcia i trasy rowerowe.",
  tresc: `<main id="tresc">
<section class="start">
<img class="gmina" src="img/gmina.svg" alt="" width="1000" height="984">
<div class="wrap">
<h1>Co załatwisz<br>w Komprachcicach?</h1>
<div class="szukaj" data-szukaj>
<ul class="potrzeby">${potrzeby.map((p) => `<li><a href="${p.id}/" data-dzial="${p.id}">${p.nazwa}</a></li>`).join("")}</ul>
<div class="wyniki">${potrzeby.map((p) => `<section id="${p.id}"><h2>${p.nazwa}</h2><ul class="miejsca">${naGlownej(p).map(miejsce).join("")}</ul><p class="wiecej"><a class="btn" href="${p.id}/">${p.przycisk}</a></p></section>`).join("")}</div>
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

${zajecia}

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
