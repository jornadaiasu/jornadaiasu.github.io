/* Aplica el tema guardado antes del primer pintado (evita el parpadeo)
   y marca el documento para activar las animaciones de entrada.
   Se carga de forma sincrónica en el <head> de todas las páginas. */
(function () {
  "use strict";
  try {
    if (localStorage.getItem("jiasu-theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch (e) { /* almacenamiento no disponible: tema claro por defecto */ }
  document.documentElement.classList.add("js");
})();