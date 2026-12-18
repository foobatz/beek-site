(function () {
  "use strict";

  var STORAGE_KEY = "beek-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function isDark() {
    var explicit = root.dataset.theme;
    if (explicit === "dark") return true;
    if (explicit === "light") return false;
    return media ? media.matches : false;
  }

  function updateButton(btn) {
    var dark = isDark();
    var label = dark
      ? btn.getAttribute("data-label-light") || "Switch to light mode"
      : btn.getAttribute("data-label-dark") || "Switch to dark mode";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  }

  function init() {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;

    updateButton(btn);

    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage errors in private/restricted modes.
      }
      updateButton(btn);
    });

    if (media && media.addEventListener) {
      media.addEventListener("change", function () {
        if (!root.dataset.theme) {
          updateButton(btn);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
