(function () {
  var root = document.documentElement;

  // language: saved choice, else browser language, else Turkish
  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("plw-lang"); } catch (e) {}
    if (saved === "tr" || saved === "en") return saved;
    var nav = (navigator.language || "tr").toLowerCase();
    return nav.indexOf("tr") === 0 ? "tr" : "en";
  }
  function setLang(lang, remember) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    if (remember) { try { localStorage.setItem("plw-lang", lang); } catch (e) {} }
    // keep the reader on the same section when switching
    var h = location.hash.replace("#", "");
    if (h) {
      var want = lang === "en" ? (h.indexOf("en-") === 0 ? h : "en-" + h) : h.replace(/^en-/, "");
      var el = document.getElementById(want);
      if (el && want !== h) { location.hash = want; }
    }
  }
  setLang(pickLang(), false);
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set-lang"), true); });
  });

  // pixel sprites: integer upscale
  function fit(img) {
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return;
    var mw = +img.dataset.mw || 96, mh = +img.dataset.mh || 48;
    var s = Math.max(1, Math.min(4, Math.floor(Math.min(mw / w, mh / h))));
    img.style.width = (w * s) + "px";
    img.style.height = "auto";
    img.style.maxWidth = "100%";
  }
  document.querySelectorAll("img.spr").forEach(function (img) {
    if (img.complete) fit(img); else img.addEventListener("load", function () { fit(img); });
  });

  // coin / gem icons in price cells (both languages)
  document.querySelectorAll("td.num").forEach(function (td) {
    td.innerHTML = td.innerHTML
      .replace(/(\d+)\s*(mücevher|gems?)\b/g, '$1<span class="ic gem"></span><span class="sr"> $2</span>')
      .replace(/(\d+)\s*(altın|coins?)\b/g, '$1<span class="ic coin"></span><span class="sr"> $2</span>');
  });

  // no local game art (public copy): drawn icons + screenshots from the Steam store
  var probe = new Image();
  probe.onerror = function () {
    root.classList.add("no-art");
    var box = document.getElementById("shots");
    if (!box) return;
    var imgs = box.querySelectorAll("img[data-src]"), left = imgs.length;
    imgs.forEach(function (im) {
      im.addEventListener("load", function () { box.hidden = false; });
      im.addEventListener("error", function () {
        var a = im.closest("a"); if (a) a.remove();
        if (--left === 0) box.hidden = true;
      });
      im.src = im.getAttribute("data-src");
    });
  };
  probe.src = "img/coin.png";
})();
