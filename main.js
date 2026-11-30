// ---------- Dark mode ----------
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = stored || (prefersDark ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  function syncIcon() {
    var icon = document.querySelector("#theme-toggle i");
    if (!icon) return;
    var dark = root.getAttribute("data-theme") === "dark";
    icon.className = dark ? "fa fa-sun-o" : "fa fa-moon-o";
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncIcon();
    var toggle = document.querySelector("#theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
        syncIcon();
      });
    }
  });
})();

document.addEventListener("DOMContentLoaded", function () {
  // ---------- Mobile menu ----------
  var mobileMenuBtn = document.querySelector("#mobile-menu-btn");
  var mobileMenu = document.querySelector(".mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    function setMenuOpen(open) {
      mobileMenu.classList.toggle("is-open", open);
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      mobileMenuBtn.textContent = open ? "Close" : "Menu";
    }

    mobileMenuBtn.addEventListener("click", function () {
      setMenuOpen(mobileMenuBtn.getAttribute("aria-expanded") === "false");
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenuOpen(false); });
    });

    mobileMenu.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });
  }
});
