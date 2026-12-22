(function () {
  var buttons = document.querySelectorAll("a.btn");
  Array.prototype.forEach.call(buttons, function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (a.hasAttribute("data-estado")) return;

      var href = a.getAttribute("href");
      a.setAttribute("data-estado", "abrindo");
      a.setAttribute("aria-busy", "true");

      if (!a.hasAttribute("data-lead")) {
        a.setAttribute("data-lead", "");
        if (window.fbq) {
          var variant = a.getAttribute("data-variant");
          var params = { variant: variant, content_name: "DeuPromo " + variant };
          var interesse = a.getAttribute("data-interesse");
          if (interesse) params.interesse = interesse;
          window.fbq("track", "Lead", params);
        }
      }

      setTimeout(function () { window.location.href = href; }, 300);
      setTimeout(function () {
        a.removeAttribute("data-estado");
        a.removeAttribute("aria-busy");
      }, 2600);
      setTimeout(function () {
        var hint = document.querySelector("[data-hint]");
        if (hint) hint.hidden = false;
      }, 2200);
    });
  });
})();
