// Podstrona jednego działu z dane/miejsca.mjs. „Spędzisz czas” ma dodatkowo zajęcia i trasy rowerowe.
import { portal } from "../dane/portal.mjs";
import { potrzeby } from "../dane/miejsca.mjs";
import { trasy } from "../dane/trasy.mjs";
import { strona, esc } from "../lib/layout.mjs";
import { zadzwon, linkiMiejsca, trasa, zajecia } from "../lib/czesci.mjs";

// Rysunki z prostych kształtów zamiast zdjęć. Z = żółty, B = biały, N = niebieski.
const Z = "#F2B632", B = "#fff", N = "#8DB8EA";
const rysunki = {
  zdrowie: `<rect x="150" y="40" width="100" height="320" rx="18" fill="${Z}"/><rect x="40" y="150" width="320" height="100" rx="18" fill="${Z}"/><circle cx="200" cy="200" r="32" fill="${B}"/>`,
  "serwis-i-naprawy": `<g fill="none" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"><circle cx="95" cy="255" r="75" stroke="${B}"/><circle cx="305" cy="255" r="75" stroke="${B}"/><path stroke="${Z}" d="M95 255 145 145H265L190 255H95M190 255 135 120M305 255 255 105H290M108 120H162"/></g>`,
  sklepy: `<path fill="none" stroke="${N}" stroke-width="20" stroke-linecap="round" d="M145 135V95a55 55 0 0 1 110 0v40"/><path fill="${Z}" d="M62 125H338L362 370H38Z"/><g fill="#14213D"><ellipse cx="200" cy="285" rx="46" ry="38"/><ellipse cx="140" cy="235" rx="17" ry="23"/><ellipse cx="180" cy="208" rx="17" ry="23"/><ellipse cx="220" cy="208" rx="17" ry="23"/><ellipse cx="260" cy="235" rx="17" ry="23"/></g>`,
  "urzad-i-sprawy": `<rect x="80" y="30" width="240" height="240" rx="12" fill="${B}"/><path stroke="${N}" stroke-width="16" stroke-linecap="round" d="M120 80H280M120 120H240"/><path fill="${Z}" d="M30 165 200 275 370 165V350a16 16 0 0 1-16 16H46a16 16 0 0 1-16-16Z"/>`,
  "szkoly-i-przedszkola": `<path fill="${B}" d="M190 105C140 65 80 62 25 78V318c55-16 115-13 165 27Z"/><path fill="${Z}" d="M210 105c50-40 110-43 165-27V318c-55-16-115-13-165 27Z"/><path fill="${N}" d="M285 66h44v110l-22-20-22 20Z"/>`,
  "co-robic-w-komprachcicach": `<circle cx="275" cy="115" r="75" fill="${Z}"/><path fill="${N}" d="M20 350 150 130 280 350Z"/><path fill="${B}" d="M170 350 275 210 380 350Z"/>`,
};

const miejsce = (m) => `<li class="wpis"><div class="wpis-opis"><h3>${esc(m.nazwa)}</h3>${m.opis ? `<p class="duzy">${esc(m.opis)}</p>` : ""}
${(m.wiecej || []).map((a) => `<p>${esc(a)}</p>`).join("")}${m.lista ? `<ul class="punkty">${m.lista.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
<div class="wpis-dane">${m.zdjecie ? `<img src="../img/${m.zdjecie}" alt="${esc(m.alt)}" width="480" height="600" loading="lazy">` : ""}<p class="linki">${linkiMiejsca(m)}${(m.linki || []).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join("")}</p>${m.godziny ? `<ul class="godziny">${m.godziny.map((g) => `<li>${esc(g).replace(/\d+:\d\d–\d+:\d\d/g, (x) => `<span>${x}</span>`)}</li>`).join("")}</ul>` : ""}</div></li>`;

const grupa = (g) => `<section><h2>${esc(g.nazwa)}</h2><ul>${g.miejsca.map(miejsce).join("")}</ul></section>`;

const czas = () => `${zajecia}
<section class="wrap blok" id="trasy">
<h2>Trzy trasy na rower</h2>
<div class="trasy">${trasy.map((t) => trasa(t, "../")).join("")}</div>
<p class="uwaga">Tras jeszcze nie sprawdziliśmy w terenie. Jeśli coś się nie zgadza, zadzwoń.</p>
</section>`;

export default (p) => strona({
  tytul: `${p.tytul || p.h1} | ${portal.nazwa}`,
  opis: p.opisSeo, sciezka: `${p.id}/`, korzen: "../",
  tresc: `<main id="tresc">
<section class="dzial"><img class="dzial-gmina" src="../img/gmina-jasna.svg" alt="" width="1000" height="984"><div class="wrap">
<div><h1>${esc(p.h1)}</h1><p class="duzy">${esc(p.wstep)}</p>${p.id === "co-robic-w-komprachcicach" ? `<p class="przyciski"><a class="btn btn-zolty" href="#trasy">Trasy rowerowe</a><a class="btn btn-obrys" href="#zajecia">Zajęcia</a></p>` : ""}</div>
<svg class="rysunek" viewBox="0 0 400 400" aria-hidden="true">${rysunki[p.id]}</svg>
</div></section>
<div class="wrap blok wpisy">${p.grupy.map(grupa).join("")}</div>
${p.id === "co-robic-w-komprachcicach" ? czas() : ""}
<section class="jasne"><div class="wrap blok inne"><h2>Co jeszcze załatwisz w okolicy?</h2>
<ul class="potrzeby">${potrzeby.filter((x) => x !== p).map((x) => `<li><a href="../${x.id}/">${x.nazwa}</a></li>`).join("")}</ul></div></section>
<section class="dla-ciebie zapros"><div class="wrap"><h2>Prowadzisz firmę w gminie Komprachcice?</h2>
<div><p class="duzy">Zrób u nas wpis, żeby znaleźli Cię klienci z okolicy. Kosztuje 99 zł za rok.</p>
<p class="przyciski">${zadzwon()}<a class="btn btn-obrys" href="../#oferta">Zobacz ofertę</a></p></div></div></section>
</main>`,
});
