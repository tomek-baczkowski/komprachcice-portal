// 1. Wybór działu na stronie głównej: ze skryptem widać jeden wybrany, bez skryptu wszystkie, a przyciski prowadzą na podstrony.
(function () {
  var blok = document.querySelector("[data-szukaj]");
  if (!blok) return;
  var linki = [].slice.call(blok.querySelectorAll(".potrzeby a"));
  var grupy = [].slice.call(blok.querySelectorAll(".wyniki > section"));
  function wybierz(id) {
    linki.forEach(function (a) {
      if (a.getAttribute("data-dzial") === id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    grupy.forEach(function (g) { g.hidden = g.id !== id; });
  }
  linki.forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var id = a.getAttribute("data-dzial");
      wybierz(id);
      try { history.replaceState(null, "", "#" + id); } catch (err) {}
    });
  });
  var zAdresu = location.hash.slice(1);
  blok.classList.add("gotowe");
  wybierz(grupy.some(function (g) { return g.id === zAdresu; }) ? zAdresu : grupy[0].id);
})();

// 2. Zapis na newsletter (MailerLite). Wysyłka tak jak w ich własnym skrypcie (JSONP), bez wczytywania go na stronę.
(function () {
  var f = document.querySelector("[data-zapis]");
  if (!f) return;
  var wynik = f.querySelector("[data-wynik]");
  var guzik = f.querySelector("button");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!f.getAttribute("action")) { wynik.textContent = "To podgląd strony. Zapisy jeszcze nie działają."; return; }
    var skrypt = document.createElement("script");
    var gotowe = false;
    function koniec(d) {
      if (gotowe) return;
      gotowe = true;
      clearTimeout(zegar);
      skrypt.remove();
      guzik.disabled = false;
      if (d && d.success) {
        f.reset();
        wynik.textContent = "Wysłaliśmy Ci mail. Kliknij w nim link, żeby potwierdzić zapis.";
      } else {
        wynik.textContent = "Nie udało się zapisać. Sprawdź adres i spróbuj jeszcze raz.";
      }
    }
    var zegar = setTimeout(koniec, 15000);
    window.mlWebformSubmitted = koniec;
    guzik.disabled = true;
    wynik.textContent = "Zapisuję…";
    skrypt.onerror = function () { koniec(); };
    skrypt.onload = function () { koniec(); };
    skrypt.src = f.action + "?callback=mlWebformSubmitted&ml-submit=1&anticsrf=true&ajax=1&" +
      new URLSearchParams(new FormData(f)) + "&_=" + Date.now();
    document.head.appendChild(skrypt);
  });
})();
