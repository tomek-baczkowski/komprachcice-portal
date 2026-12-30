// Kawałki używane na stronie głównej i na podstronach.
import { portal } from "../dane/portal.mjs";
import { esc, tel } from "./layout.mjs";

export const PIN = `<svg class="pin" aria-hidden="true" viewBox="0 0 24 32"><path fill-rule="evenodd" d="M12 0a12 12 0 0 1 12 12c0 7.5-7.6 14.6-12 20C7.6 26.6 0 19.5 0 12A12 12 0 0 1 12 0zm0 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>`;
const mapa = (m) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${m.mapaNazwa || m.nazwa} ${m.adres} ${m.wies || "Komprachcice"}`)}`;
export const zadzwon = (klasa = "btn") => `<a class="${klasa}" href="tel:${portal.telefonLink}">Zadzwoń: ${portal.telefon}</a>`;
export const linkiMiejsca = (m) => [
  m.telefon && `<a href="${tel(m.telefon)}">${m.telefon}</a>`,
  m.adres && `<a href="${esc(mapa(m))}">${esc(m.adresTekst || m.adres)}${m.wies ? `, ${esc(m.wies)}` : ""}</a>`,
  m.strona && `<a href="${m.http ? "http" : "https"}://${m.strona}">${m.strona.replace(/^www\./, "")}</a>`,
].filter(Boolean).join("");

export const trasa = (t, korzen) => `<article class="trasa ${t.w / t.h > 1.4 ? "trasa-szeroka" : ""}" style="--p:${t.w / t.h}">
<a class="mapka" href="${korzen}img/mapy/${t.mapa}.svg"><img src="${korzen}img/mapy/${t.mapa}.svg" alt="Mapa trasy: ${esc(t.nazwa)}. Otwórz większą." width="${t.w}" height="${t.h}" loading="lazy"></a>
<div><p class="km">${t.km} km</p><h3>${esc(t.nazwa)}</h3><p>${esc(t.opis)}</p>
<p class="linki">${t.gpx ? `<a href="${korzen}trasy/${t.gpx}" download>Pobierz plik GPX</a>` : `<a href="${t.link}">${t.linkTekst}</a>`}</p></div></article>`;

export const zajecia = `<section class="jasne" id="zajecia"><div class="wrap blok">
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
</div></section>`;
