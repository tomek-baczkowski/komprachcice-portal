import { portal } from "../dane/portal.mjs";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
// Twarda spacja po jednoliterowych słowach, żeby nie zostawały na końcu wiersza.
const sieroty = (html) => html.replace(/>[^<]+/g, (t) => t.replace(/(^|[\s>(„])([aiowzAIOWZ]) (?=\S)/g, "$1$2\u00a0").replace(/(\d) (?=[a-zł])/g, "$1\u00a0"));
export const tel = (nr) => `tel:+48${nr.replace(/ /g, "")}`;

const schema = {
  "@context": "https://schema.org", "@type": "WebSite", name: portal.nazwa, url: `${portal.domena}/`, inLanguage: "pl",
  publisher: { "@type": "Organization", name: portal.wlasciciel },
};

// Podstrona w folderze (np. prywatnosc/) podaje sciezka: "prywatnosc/" i korzen: "../".
export function strona({ tytul, opis, tresc, sciezka = "", korzen = "" }) {
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tytul)}</title>
<meta name="description" content="${esc(opis)}">
<link rel="canonical" href="${portal.domena}/${sciezka}">
<meta name="theme-color" content="#14213D">
<meta property="og:type" content="website">
<meta property="og:locale" content="pl_PL">
<meta property="og:site_name" content="${portal.nazwa}">
<meta property="og:title" content="${esc(tytul)}">
<meta property="og:description" content="${esc(opis)}">
<meta property="og:url" content="${portal.domena}/${sciezka}">
<meta property="og:image" content="${portal.domena}/img/udostepnianie.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${korzen}favicon.ico" sizes="32x32">
<link rel="icon" href="${korzen}img/ikona.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${korzen}img/apple-touch-icon.png">
<link rel="preload" href="${korzen}fonts/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${korzen}css/style.css">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
<script src="${korzen}js/strona.js" defer></script>
</head>
<body>
<a class="pomin" href="#tresc">Przejdź do treści</a>
<header class="wrap naglowek">
<a class="logo" href="${korzen || "#"}"><img src="${korzen}img/logo.svg" alt="${portal.nazwa}, strona główna" width="301" height="43"></a>
<nav aria-label="Menu"><a href="${korzen}co-robic-w-komprachcicach/#trasy">Trasy rowerowe</a><a href="${korzen}#zajecia">Zajęcia</a><a href="${korzen}#oferta">Dla firm</a></nav>
</header>
${sieroty(tresc)}
<footer class="stopka"><div class="wrap">
<div><img src="${korzen}img/logo-na-granat.svg" alt="" width="240" height="35">
<p>${sieroty(`<span>Portal prywatny. Oficjalna strona gminy to</span>`)} <a href="https://komprachcice.pl">komprachcice.pl</a>.</p></div>
<p>${portal.wlasciciel}<br><a href="${korzen}prywatnosc/">Polityka prywatności</a><br>Mapy i kształt gminy: <a href="https://www.openstreetmap.org/copyright">© autorzy OpenStreetMap</a></p>
</div></footer>
</body>
</html>
`;
}
