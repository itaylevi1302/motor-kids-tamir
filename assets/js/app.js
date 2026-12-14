/* =========================================================
   Tamir Naim | Motor Kids - Digital Business Card
   Vanilla JS, no build step. Reads window.CARD_CONFIG.
   ========================================================= */
(function () {
  "use strict";

  var C = window.CARD_CONFIG || {};
  var P = C.person || {};
  var CO = C.company || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("a11y-still");
  function isStill() { return document.documentElement.classList.contains("a11y-still"); }
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function has(v) { return typeof v === "string" && v.trim() !== ""; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function digits(s) { return String(s || "").replace(/[^\d]/g, ""); }
  function icon(name) { return '<svg class="i" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function hexToRgb(hex) {
    var m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || "");
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)].join(", ") : null;
  }
  function pageUrl() {
    if (has(C.shareUrl)) return C.shareUrl;
    // canonical address: no query string or hash (keeps the QR clean)
    return location.origin + location.pathname;
  }
  // Israeli local display: 9725XXXXXXXX -> 05X-XXX-XXXX
  function displayPhone(intl) {
    var d = digits(intl);
    if (d.indexOf("972") === 0) d = "0" + d.slice(3);
    if (d.length === 10) return d.slice(0, 3) + "-" + d.slice(3, 6) + "-" + d.slice(6);
    return d;
  }

  /* ---------- icon sprite ---------- */
  (function buildSprite() {
    var sprite = $("sprite");
    var icons = window.ICONS || {};
    var html = "";
    Object.keys(icons).forEach(function (k) {
      html += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + icons[k] + "</symbol>";
    });
    sprite.innerHTML = html;
  })();

  /* ---------- brand colors ---------- */
  (function applyColors() {
    var col = C.colors || {};
    var root = document.documentElement.style;
    if (has(col.accent)) {
      root.setProperty("--accent", col.accent);
      var rgb = hexToRgb(col.accent);
      if (rgb) root.setProperty("--accent-rgb", rgb);
    }
    if (has(col.accentDeep)) root.setProperty("--accent-deep", col.accentDeep);
    if (has(col.base)) root.setProperty("--base", col.base);
  })();

  /* ---------- resolved contact ---------- */
  // Call, WhatsApp and "Save contact" all use the store line.
  var callNum = has(CO.phone) ? digits(CO.phone) : "";
  var waNum = callNum;
  var usingCompanyLine = callNum !== "";

  /* ---------- images with graceful fallback ---------- */
  function setImg(img, src, onFail) {
    if (!img) return;
    if (!has(src)) { img.classList.add("is-missing"); if (onFail) onFail(); return; }
    img.addEventListener("error", function () { img.classList.add("is-missing"); if (onFail) onFail(); }, { once: true });
    img.src = src;
  }

  /* ---------- hero ---------- */
  var heroImg = $("heroImg");
  if (has(C.heroImage)) {
    heroImg.addEventListener("load", function () { heroImg.classList.add("is-loaded"); }, { once: true });
    heroImg.addEventListener("error", function () { heroImg.remove(); }, { once: true });
    heroImg.src = C.heroImage;
  } else {
    heroImg.remove();
  }

  setImg($("brandLogo"), CO.logo);
  setImg($("footLogo"), CO.logo);
  $("brandWord").textContent = (CO.name || "").toUpperCase();
  $("subline").textContent = CO.subline || "";

  // Split Hebrew name into masked characters for the reveal
  (function splitName() {
    var el = $("nameHe");
    var name = P.nameHe || "";
    var i = 0;
    el.setAttribute("aria-label", name);
    el.innerHTML = name.split(" ").map(function (word) {
      return '<span class="w" aria-hidden="true">' + Array.from(word).map(function (ch) {
        return '<span class="ch"><span style="--i:' + (i++) + '">' + esc(ch) + "</span></span>";
      }).join("") + "</span>";
    }).join(" ");
  })();
  $("nameEn").textContent = P.nameEn || "";

  var roleParts = [];
  if (has(P.title)) roleParts.push("<b>" + esc(P.title) + "</b>");
  if (has(P.tagline)) roleParts.push(esc(P.tagline));
  $("role").innerHTML = roleParts.join(" · ");
  $("slogan").textContent = C.slogan || "";

  /* ---------- card ---------- */
  var avatar = $("avatar");
  var initials = (P.nameEn || "").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2);
  if (has(P.photo)) {
    var pimg = new Image();
    pimg.alt = "";
    pimg.decoding = "async";
    pimg.onerror = function () { avatar.textContent = initials; };
    pimg.src = P.photo;
    avatar.appendChild(pimg);
  } else {
    avatar.textContent = initials;
  }
  $("cardName").textContent = P.nameHe || "";
  $("cardRole").textContent = has(P.title) ? P.title + (has(CO.name) ? " · " + CO.name : "") : (CO.name || P.tagline || "");

  var meta = [];
  if (callNum) {
    meta.push('<div>' + icon("phone") + '<a href="tel:+' + callNum + '" dir="ltr">' + esc(usingCompanyLine && has(CO.phoneDisplay) ? CO.phoneDisplay : displayPhone(callNum)) + "</a>" +
      (usingCompanyLine ? '<span class="en" style="color:var(--dim);font-size:12px">· ' + esc(CO.name || "") + "</span>" : "") + "</div>");
  }
  if (has(P.email)) meta.push("<div>" + icon("mail") + '<a href="mailto:' + esc(P.email) + '" dir="ltr">' + esc(P.email) + "</a></div>");
  if (has(CO.address)) meta.push("<div>" + icon("map-pin") + "<span>" + esc(CO.address) + "</span></div>");
  if (has(CO.hours)) meta.push("<div>" + icon("clock") + "<span>" + esc(CO.hours) + "</span></div>");
  var metaEl = $("cardMeta");
  if (meta.length) metaEl.innerHTML = meta.join(""); else metaEl.remove();

  /* ---------- quick actions ---------- */
  var actions = [];
  if (callNum) actions.push({ id: "call", cls: "action--primary", icon: "phone", label: "התקשרו עכשיו", code: "CALL", href: "tel:+" + callNum, go: true });
  if (waNum) actions.push({ id: "wa", cls: "action--wa", icon: "message-circle", label: "WhatsApp", code: "MESSAGE", href: "https://wa.me/" + waNum + (has(CO.whatsappMessage) ? "?text=" + encodeURIComponent(CO.whatsappMessage) : ""), ext: true });
  if (has(P.email)) actions.push({ id: "mail", icon: "mail", label: "שליחת מייל", code: "EMAIL", href: "mailto:" + P.email });
  if (has(P.nameHe) || has(P.nameEn)) actions.push({ id: "vcf", icon: "user-plus", label: "שמירת איש קשר", code: "SAVE CONTACT", btn: true });
  if (has(CO.website)) actions.push({ id: "site", icon: "globe", label: "אתר החברה", code: "WEBSITE", href: CO.website, ext: true });
  if (has(CO.catalog)) actions.push({ id: "catalog", icon: "layout-grid", label: "קטלוג מוצרים", code: "CATALOG", href: CO.catalog, ext: true });
  actions.push({ id: "share", icon: "share-2", label: "שיתוף הכרטיס", code: "SHARE", btn: true });
  actions.push({ id: "qr", icon: "qr-code", label: "QR לסריקה", code: "SCAN", btn: true });

  // keep the grid even: on mobile (2 cols) stretch a lone last tile
  var secondary = actions.filter(function (a) { return a.id !== "call"; }).length;
  var lastA = actions[actions.length - 1];
  if (secondary % 2 === 1) lastA.cls = (lastA.cls || "") + " action--wide-m";
  // desktop (3 cols, call spans 2): fill a gap of one cell
  var slots = (callNum ? 2 : 0) + secondary;
  if (slots % 3 === 2) lastA.cls = (lastA.cls || "") + " action--span2-d";

  $("actions").innerHTML = actions.map(function (a, idx) {
    var inner = '<span class="action__ic">' + icon(a.icon) + "</span>" +
      '<span class="action__txt"><span class="action__label">' + esc(a.label) + '</span><span class="action__code">' + a.code + "</span></span>" +
      (a.go ? '<span class="action__go">' + icon("arrow-up-left") + "</span>" : "");
    var cls = "action sheen " + (a.cls || "");
    var style = ' style="--i:' + idx + '"';
    if (a.btn) return '<button type="button" class="' + cls + '" data-action="' + a.id + '"' + style + ">" + inner + "</button>";
    return '<a class="' + cls + '" data-action="' + a.id + '" href="' + esc(a.href) + '"' + style +
      (a.ext ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>";
  }).join("");

  /* ---------- categories ---------- */
  var cats = (C.categories || []).filter(function (c) { return has(c.title); });
  var rangeEl = $("rangeList");
  if (!cats.length) {
    $("range").remove();
  } else {
    rangeEl.innerHTML = cats.map(function (c, i) {
      var n = (i + 1 < 10 ? "0" : "") + (i + 1);
      var tag = has(c.url) ? "a" : "div";
      var attrs = has(c.url) ? ' href="' + esc(c.url) + '" target="_blank" rel="noopener"' : "";
      return "<" + tag + ' class="range__item reveal sheen"' + attrs + ' style="--d:' + (i * 0.07).toFixed(2) + 's">' +
        '<div class="range__media' + (has(c.image) ? "" : " is-missing") + '">' +
        (has(c.image) ? '<img src="' + esc(c.image) + '" alt="' + esc(c.title) + '" loading="lazy" decoding="async" width="768" height="576">' : "") +
        "</div>" +
        '<div class="range__top"><span class="range__idx">' + n + "</span>" +
        (has(c.code) ? '<span class="range__code">' + esc(c.code) + "</span>" : "") + "</div>" +
        '<div class="range__body"><h3 class="range__title">' + esc(c.title) + "</h3>" +
        (has(c.url) ? '<span class="range__go">' + icon("arrow-up-left") + "</span>" : "") + "</div>" +
        '<span class="range__line"></span>' +
        "</" + tag + ">";
    }).join("");
    rangeEl.querySelectorAll(".range__media img").forEach(function (img) {
      img.addEventListener("error", function () { img.parentNode.classList.add("is-missing"); }, { once: true });
    });
  }

  /* ---------- about ---------- */
  var about = C.about || {};
  if (has(about.text)) {
    $("aboutHead").textContent = about.title || "";
    $("aboutText").textContent = about.text;
  } else {
    $("about").remove();
  }

  /* ---------- footer ---------- */
  if (has(CO.website)) {
    var fs = $("footSite");
    fs.href = CO.website;
    fs.target = "_blank";
    fs.rel = "noopener";
    fs.textContent = CO.website.replace(/^https?:\/\//, "").replace(/\/$/, "").toUpperCase();
  }
  var fc = [];
  if (callNum) fc.push('<a href="tel:+' + callNum + '" dir="ltr">' + esc(usingCompanyLine && has(CO.phoneDisplay) ? CO.phoneDisplay : displayPhone(callNum)) + "</a>");
  if (has(P.email)) fc.push('<a href="mailto:' + esc(P.email) + '" dir="ltr">' + esc(P.email) + "</a>");
  if (has(CO.address)) fc.push("<span>" + esc(CO.address) + "</span>");
  $("footContact").innerHTML = fc.join("");
  $("footCopy").textContent = "© " + new Date().getFullYear() + " " + (P.nameHe || "") + " | " + (CO.name || "") + ". כל הזכויות שמורות.";

  /* ---------- toast ---------- */
  var toastEl = $("toast"), toastT;
  function toast(msg) {
    toastEl.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2400);
  }

  /* ---------- clipboard ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  function copyLink() {
    copyText(pageUrl()).then(function () { toast("הקישור הועתק"); }, function () { toast(pageUrl()); });
  }

  /* ---------- vCard ---------- */
  function vEsc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1"); }
  function saveContact() {
    var en = (P.nameEn || "").trim().split(/\s+/);
    var first = en.length > 1 ? en.slice(0, -1).join(" ") : (en[0] || "");
    var last = en.length > 1 ? en[en.length - 1] : "";
    var lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N;CHARSET=UTF-8:" + vEsc(last) + ";" + vEsc(first) + ";;;",
      "FN;CHARSET=UTF-8:" + vEsc(P.nameHe || P.nameEn || ""),
    ];
    if (has(P.nameHe) && has(P.nameEn)) lines.push("NICKNAME;CHARSET=UTF-8:" + vEsc(P.nameEn));
    if (has(CO.name)) lines.push("ORG;CHARSET=UTF-8:" + vEsc(CO.name));
    if (has(P.title)) lines.push("TITLE;CHARSET=UTF-8:" + vEsc(P.title));
    if (callNum) lines.push("TEL;TYPE=WORK,VOICE:+" + callNum);
    if (has(P.email)) lines.push("EMAIL;TYPE=INTERNET,WORK:" + P.email);
    if (has(CO.website)) lines.push("URL:" + CO.website);
    if (has(CO.address)) lines.push("ADR;TYPE=WORK;CHARSET=UTF-8:;;" + vEsc(CO.address) + ";;;;");
    lines.push("NOTE;CHARSET=UTF-8:" + vEsc((P.tagline || "") + " | " + pageUrl()));
    lines.push("END:VCARD");

    var blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/vcard;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = (P.nameEn || "contact").replace(/\s+/g, "-") + ".vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast("איש הקשר מוכן לשמירה");
  }

  /* ---------- share ---------- */
  function share() {
    var data = { title: document.title, text: C.shareText || document.title, url: pageUrl() };
    if (navigator.share) {
      navigator.share(data).catch(function (err) {
        if (err && err.name !== "AbortError") copyLink();
      });
    } else {
      copyLink();
    }
  }

  /* ---------- QR ---------- */
  var sheet = $("qrSheet");
  var qrBuilt = false;
  function openQR() {
    if (!qrBuilt && typeof window.qrcode === "function") {
      // "H" error correction keeps the code scannable with an image in the middle
      var qr = window.qrcode(0, has(C.qrImage) ? "H" : "M");
      qr.addData(pageUrl());
      qr.make();
      $("qrBox").innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true }) +
        (has(C.qrImage) ? '<img class="qr__logo" src="' + esc(C.qrImage) + '" alt="" width="240" height="240">' : "");
      $("qrUrl").textContent = pageUrl().replace(/^https?:\/\//, "");
      qrBuilt = true;
    }
    if (typeof sheet.showModal === "function") sheet.showModal();
    else sheet.setAttribute("open", "");
  }
  function closeQR() {
    if (typeof sheet.close === "function") sheet.close();
    else sheet.removeAttribute("open");
  }
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet || e.target.closest("[data-close]")) closeQR();
  });
  $("qrCopy").addEventListener("click", copyLink);

  /* ---------- action dispatch + ripple ---------- */
  var handlers = { vcf: saveContact, share: share, qr: openQR };
  $("actions").addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var fn = handlers[el.getAttribute("data-action")];
    if (fn) { e.preventDefault(); fn(); }
  });
  if (!reduceMotion) {
    document.addEventListener("pointerdown", function (e) {
      var el = e.target.closest(".action");
      if (!el) return;
      var r = el.getBoundingClientRect();
      var dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.left = (e.clientX - r.left) + "px";
      dot.style.top = (e.clientY - r.top) + "px";
      el.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 650);
    });
  }

  /* ---------- 3D tilt (desktop pointer only) ---------- */
  var card = $("tiltCard");
  if (finePointer && !reduceMotion) {
    var raf = 0;
    card.addEventListener("pointermove", function (e) {
      if (isStill()) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        card.classList.add("is-tilting");
        card.style.setProperty("--ry", ((x - 0.5) * 7).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - y) * 6).toFixed(2) + "deg");
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
    });
    card.addEventListener("pointerleave", function () {
      cancelAnimationFrame(raf);
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  /* ---------- parallax ---------- */
  var media = document.querySelector("[data-parallax]");
  if (media && !reduceMotion) {
    var ticking = false;
    var heroH = 0;
    function measure() { heroH = media.parentNode.offsetHeight; }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = isStill() ? 0 : window.scrollY;
        if (y < heroH) media.style.transform = "translate3d(0," + (y * 0.28).toFixed(1) + "px,0)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- ignition intro ---------- */
  var ignite = $("ignite");
  var seen = false;
  try { seen = sessionStorage.getItem("mk-ignite") === "1"; } catch (e) {}
  function start() {
    document.body.classList.remove("is-loading");
    document.body.classList.add("is-ready");
  }
  if (reduceMotion || seen) {
    ignite.classList.add("is-skip");
    start();
  } else {
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      ignite.classList.add("is-done");
      try { sessionStorage.setItem("mk-ignite", "1"); } catch (e) {}
      start();
    };
    setTimeout(finish, 1100);
    ignite.addEventListener("click", finish);
    window.addEventListener("keydown", finish, { once: true });
  }
})();
