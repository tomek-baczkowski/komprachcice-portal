// Budowanie strony: node build.mjs  →  gotowe pliki w folderze dist/
import { writeFileSync, rmSync, cpSync, mkdirSync } from "node:fs";
import { portal, podglad } from "./dane/portal.mjs";
import glowna from "./strony/glowna.mjs";
import podstrona from "./strony/podstrona.mjs";
import { potrzeby } from "./dane/miejsca.mjs";
import prywatnosc from "./strony/prywatnosc.mjs";

const DIST = "dist";
rmSync(DIST, { recursive: true, force: true });
cpSync("src", DIST, { recursive: true });
writeFileSync(`${DIST}/index.html`, glowna());
mkdirSync(`${DIST}/prywatnosc`);
writeFileSync(`${DIST}/prywatnosc/index.html`, prywatnosc());

for (const p of potrzeby) {
  mkdirSync(`${DIST}/${p.id}`);
  writeFileSync(`${DIST}/${p.id}/index.html`, podstrona(p));
}

// 404 działa pod dowolnym adresem, więc nie korzysta z plików o ścieżkach względnych.
writeFileSync(`${DIST}/404.html`, `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Nie ma takiej strony – ${portal.nazwa}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;padding:24px;background:#14213D;color:#fff;font:18px/1.6 "Segoe UI",sans-serif}a{color:#F2B632;font-weight:700}</style></head>
<body><h1>Nie ma takiej strony</h1><p><a href="/">Zobacz, co załatwisz w Komprachcicach</a></p></body></html>
`);

const dzis = new Date().toISOString().slice(0, 10);
writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", ...potrzeby.map((p) => `${p.id}/`), "prywatnosc/"].map((a) => `  <url><loc>${portal.domena}/${a}</loc><lastmod>${dzis}</lastmod></url>`).join("\n")}
</urlset>
`);
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${portal.domena}/sitemap.xml\n`);
if (!podglad && !portal.newsletter) console.log("Uwaga: brak adresu newslettera, strona pokazuje „Zapisy ruszą wkrótce”.");
if (!podglad && !portal.mail) console.log("Uwaga: brak adresu e-mail, na stronie jest tylko telefon.");
console.log(`Zbudowano stronę w ${DIST}/${podglad ? " (podgląd)" : ""}`);
