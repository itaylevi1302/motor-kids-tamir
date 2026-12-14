/* =========================================================
   Accessibility menu + cookie notice
   Settings persist in localStorage. Loaded before app.js.
   ========================================================= */
(function () {
  "use strict";

  var KEY = "mk-a11y";
  var FLAGS = ["contrast", "links", "font", "still"];
  var root = document.documentElement;
  var st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { st = {}; }

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2"/><path d="M3.5 8.2 12 9.8l8.5-1.6.4 2-6.4 1.4v3.4l2.3 6.3-2 .7L12 15.8 9.2 22l-2-.7 2.3-6.3v-3.4L3.1 10.2z"/></svg>';
  var ICONS = {
    contrast: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2v16a8 8 0 0 1 0-16z"/></svg>',
    links: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3-3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0zM8 17.7a3.7 3.7 0 0 1-2.6-6.3l2.1-2.1 1.4 1.4-2.1 2.1a1.7 1.7 0 0 0 2.4 2.4l2.1-2.1 1.4 1.4-2.1 2.1A3.7 3.7 0 0 1 8 17.7zm8.5-3-1.4-1.4 2.1-2.1a1.7 1.7 0 0 0-2.4-2.4l-2.1 2.1-1.4-1.4 2.1-2.1a3.7 3.7 0 0 1 5.2 5.2z"/><path d="M4 21h16v2H4z"/></svg>',
    font: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 4h2.4l5.6 15h-2.3l-1.4-4H7.4L6 19H3.7zm-1.2 9h4.8L10.5 6.3zM19 10h2v9h-2z"/></svg>',
    still: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9 8h2v8H9zm4 0h2v8h-2z"/></svg>'
  };
  var LABELS = { contrast: "ניגודיות גבוהה", links: "הדגשת קישורים", font: "גופן קריא", still: "עצירת אנימציות" };

  function applyClasses() {
    root.classList.toggle("a11y-fs1", st.fs == 1);
    root.classList.toggle("a11y-fs2", st.fs == 2);
    FLAGS.forEach(function (f) { root.classList.toggle("a11y-" + f, !!st[f]); });
  }
  // apply immediately so app.js sees "still" before starting animations
  applyClasses();

  function build() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "a11y-btn";
    btn.id = "a11yBtn";
    btn.setAttribute("aria-label", "תפריט נגישות");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "a11yPanel");
    btn.innerHTML = ICON;

    var panel = document.createElement("div");
    panel.className = "a11y-panel";
    panel.id = "a11yPanel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "a11yTitle");
    panel.hidden = true;
    panel.innerHTML =
      '<div class="a11y-head"><h2 id="a11yTitle">' + ICON + 'נגישות</h2>' +
      '<button class="a11y-x" type="button" id="a11yClose" aria-label="סגירת תפריט הנגישות">&times;</button></div>' +
      '<div class="a11y-sec" id="a11yFsLbl">גודל טקסט</div>' +
      '<div class="a11y-seg" role="group" aria-labelledby="a11yFsLbl">' +
      '<button type="button" data-fs="0">רגיל</button><button type="button" data-fs="1">גדול</button><button type="button" data-fs="2">גדול מאוד</button></div>' +
      '<div class="a11y-grid">' + FLAGS.map(function (f) {
        return '<button type="button" data-a11y="' + f + '">' + ICONS[f] + LABELS[f] + "</button>";
      }).join("") + "</div>" +
      '<div class="a11y-foot"><button type="button" class="a11y-reset" id="a11yReset">איפוס הגדרות</button>' +
      '<a href="accessibility.html">הצהרת נגישות</a></div>';

    var cookie = null;
    var seen = false;
    try { seen = !!localStorage.getItem("mk-ck"); } catch (e) {}
    if (!seen) {
      cookie = document.createElement("div");
      cookie.className = "cookie";
      cookie.id = "cookie";
      cookie.setAttribute("role", "region");
      cookie.setAttribute("aria-label", "הודעה על קובצי Cookie");
      cookie.innerHTML = '<p>אנו משתמשים בקובצי Cookie ובאחסון מקומי בדפדפן כדי להבטיח שנספק לך את חוויית הגלישה הטובה ביותר באתר.</p>' +
        '<button type="button" id="cookieOk">מאשר</button>';
    }

    document.body.appendChild(btn);
    document.body.appendChild(panel);
    if (cookie) document.body.appendChild(cookie);

    function sync(save) {
      applyClasses();
      panel.querySelectorAll("[data-a11y]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(!!st[b.getAttribute("data-a11y")]));
      });
      panel.querySelectorAll("[data-fs]").forEach(function (b) {
        b.setAttribute("aria-pressed", String((+st.fs || 0) === +b.getAttribute("data-fs")));
      });
      if (save) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    }
    function place() {
      var b = 16;
      if (cookie && cookie.isConnected) b = Math.max(b, cookie.offsetHeight + 12);
      btn.style.bottom = "calc(" + b + "px + env(safe-area-inset-bottom, 0px))";
      panel.style.bottom = "calc(" + (b + 66) + "px + env(safe-area-inset-bottom, 0px))";
    }
    function open() {
      panel.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      place();
      var f = panel.querySelector('[data-fs][aria-pressed="true"]') || panel.querySelector("button");
      if (f) f.focus();
    }
    function close(focusBtn) {
      panel.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      if (focusBtn) btn.focus();
    }

    btn.addEventListener("click", function () { panel.hidden ? open() : close(false); });
    panel.querySelector("#a11yClose").addEventListener("click", function () { close(true); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(true); });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) close(false);
    });
    panel.querySelectorAll("[data-a11y]").forEach(function (b) {
      b.addEventListener("click", function () { var k = b.getAttribute("data-a11y"); st[k] = !st[k]; sync(true); });
    });
    panel.querySelectorAll("[data-fs]").forEach(function (b) {
      b.addEventListener("click", function () { st.fs = +b.getAttribute("data-fs"); sync(true); });
    });
    panel.querySelector("#a11yReset").addEventListener("click", function () { st = {}; sync(true); });

    if (cookie) {
      cookie.querySelector("#cookieOk").addEventListener("click", function () {
        try { localStorage.setItem("mk-ck", "1"); } catch (e) {}
        cookie.remove();
        place();
      });
    }
    window.addEventListener("resize", place, { passive: true });
    sync(false);
    place();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
