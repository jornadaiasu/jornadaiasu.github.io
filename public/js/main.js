/* Lógica de interfaz de JIASU: conmutador de tema, cuenta atrás
   y aparición de elementos al hacer scroll. Se carga con `defer`. */
(function () {
  "use strict";

  /* ---- Conmutador de tema claro/oscuro ---- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    var sync = function () {
      var dark = root.dataset.theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro");
    };
    toggle.addEventListener("click", function () {
      var dark = root.dataset.theme === "dark";
      if (dark) {
        delete root.dataset.theme;
      } else {
        root.dataset.theme = "dark";
      }
      try { localStorage.setItem("jiasu-theme", dark ? "light" : "dark"); } catch (e) {}
      sync();
    });
    sync();
  }

  /* ---- Cuenta atrás hasta el inicio de la Jornada ---- */
  var countdown = document.getElementById("cdDays");
  if (countdown) {
    var target = new Date("2027-02-12T09:00:00+01:00").getTime();
    var tick = function () {
      var days = Math.ceil((target - Date.now()) / 86400000);
      countdown.textContent = days > 0 ? String(days) : "0";
    };
    tick();
    setInterval(tick, 60000);
  }

  /* ---- Aparición suave al hacer scroll ---- */
  var revealables = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealables.forEach(function (el) { observer.observe(el); });
})();