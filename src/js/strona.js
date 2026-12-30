// 1. Wybór potrzeby: bez skryptu widać wszystkie grupy miejsc, ze skryptem jedną wybraną.
(function () {
  var blok = document.querySelector("[data-szukaj]");
  if (!blok) return;
  var linki = [].slice.call(blok.querySelectorAll(".potrzeby a"));
  var grupy = [].slice.call(blok.querySelectorAll(".wyniki > section"));
  function wybierz(id) {
    linki.forEach(function (a) {
      if (a.hash === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    grupy.forEach(function (g) { g.hidden = g.id !== id; });
  }
  linki.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      wybierz(a.hash.slice(1));
      try { history.replaceState(null, "", a.hash); } catch (err) {}
    });
  });
  var zAdresu = location.hash.slice(1);
  blok.classList.add("gotowe");
  wybierz(grupy.some(function (g) { return g.id === zAdresu; }) ? zAdresu : grupy[0].id);
})();

// 2. Zapis na newsletter (MailerLite).
(function () {
  var f = document.querySelector("[data-zapis]");
  if (!f) return;
  var wynik = f.querySelector("[data-wynik]");
  var guzik = f.querySelector("button");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!f.getAttribute("action")) { wynik.textContent = "To podgląd strony. Zapisy jeszcze nie działają."; return; }
    var dane = new FormData(f);
    dane.append("ml-submit", "1");
    dane.append("anticsrf", "true");
    guzik.disabled = true;
    wynik.textContent = "Zapisuję…";
    fetch(f.action, { method: "POST", body: dane })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.success) throw new Error("odmowa");
        f.reset();
        wynik.textContent = "Wysłaliśmy Ci mail. Kliknij w nim link, żeby potwierdzić zapis.";
      })
      .catch(function () { wynik.textContent = "Nie udało się zapisać. Sprawdź adres i spróbuj jeszcze raz."; })
      .then(function () { guzik.disabled = false; });
  });
})();
