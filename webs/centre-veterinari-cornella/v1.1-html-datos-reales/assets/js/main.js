/* Centre Veterinari de Cornellà — muestra privada. JS ligero, sin dependencias. */
(function () {
  "use strict";

  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var conn = navigator.connection || {};
  var lite = !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
  if (lite) doc.classList.add("lite");
  var motion = !reduce && !lite && "IntersectionObserver" in window;
  if (motion) doc.classList.add("js-motion");
  var desktop = window.matchMedia("(min-width: 1024px)");

  /* ===== Horario (verificado en veterinario.es/contacto-y-horarios, 24-11-2026) =====
     0=domingo … 6=sábado. Tramos en minutos. En agosto (L–V) abren a las 10:00.
     Sábados de agosto y festivos: no publicados → no se afirma nada. */
  function schedule(month, dow) {
    if (dow >= 1 && dow <= 5) return month === 8 ? [[600, 840], [1020, 1260]] : [[540, 840], [1020, 1260]];
    if (dow === 6) return month === 8 ? null : [[600, 840]];
    return [];
  }
  var DAYS = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];
  function hhmm(m) { return Math.floor(m / 60) + ":" + ("0" + (m % 60)).slice(-2); }
  function madridNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", weekday: "short", hour: "2-digit", minute: "2-digit", month: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
      return { dow: dow, min: (+o.hour) * 60 + (+o.minute), month: +o.month };
    } catch (e) { var d = new Date(); return { dow: d.getDay(), min: d.getHours() * 60 + d.getMinutes(), month: d.getMonth() + 1 }; }
  }
  function updateStatus() {
    var el = document.querySelector(".js-status");
    if (!el) return;
    var chip = el.parentNode, n = madridNow(), today = schedule(n.month, n.dow);
    if (today === null) { el.textContent = "Agosto: consulta el horario del sábado"; chip.classList.remove("open"); return; }
    for (var i = 0; i < today.length; i++) {
      if (n.min >= today[i][0] && n.min < today[i][1]) { el.textContent = "Abierto ahora · hasta las " + hhmm(today[i][1]); chip.classList.add("open"); return; }
    }
    chip.classList.remove("open");
    for (var j = 0; j < today.length; j++) {
      if (n.min < today[j][0]) { el.textContent = "Cerrado · abre hoy a las " + hhmm(today[j][0]); return; }
    }
    for (var k = 1; k <= 7; k++) {
      var d = (n.dow + k) % 7, s = schedule(n.month, d);
      if (s && s.length) { el.textContent = "Cerrado · abre " + (k === 1 ? "mañana" : DAYS[d]) + " a las " + hhmm(s[0][0]); return; }
    }
  }
  updateStatus();
  setInterval(updateStatus, 60000);
  /* Marca la fila de hoy en la tabla de horario */
  (function () {
    var n = madridNow();
    document.querySelectorAll(".hours-table tr[data-days]").forEach(function (tr) {
      if (tr.dataset.days.split(",").indexOf(String(n.dow)) > -1) tr.classList.add("today");
    });
  })();

  /* Menú móvil */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  function closeMenu() { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuBtn.focus(); } });

  /* Scroll: cabecera, barra móvil, línea de vida y galería horizontal */
  var header = document.querySelector(".site-header");
  var dock = document.querySelector(".dock");
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("contacto");
  var timeline = document.querySelector(".timeline");
  var stages = document.querySelectorAll(".stage");
  var tour = document.querySelector(".tour");
  var track = document.querySelector(".tour-track");
  var tourDist = 0;
  function measureTour() {
    if (motion && desktop.matches) {
      track.style.setProperty("--tx", "0px");
      var last = track.lastElementChild, pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      tourDist = Math.max(0, last.offsetLeft + last.offsetWidth + pad - window.innerWidth);
      tour.style.setProperty("--tour-dist", tourDist + "px");
    } else {
      tourDist = 0; tour.style.removeProperty("--tour-dist"); track.style.removeProperty("--tx");
    }
  }
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    header.classList.toggle("scrolled", y > 8);
    var c = contact.getBoundingClientRect();
    dock.classList.toggle("show", y > hero.offsetTop + hero.offsetHeight * 0.6 && !(c.top < vh && c.bottom > 0));
    var r = timeline.getBoundingClientRect();
    var p = motion ? Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25))) : 1;
    timeline.style.setProperty("--prog", p.toFixed(3));
    stages.forEach(function (s, i) { s.classList.toggle("lit", p === 1 || p >= i / stages.length + 0.02); });
    if (tourDist) {
      var tr = tour.getBoundingClientRect();
      var tp = Math.min(1, Math.max(0, -tr.top / (tr.height - vh)));
      track.style.setProperty("--tx", (-tp * tourDist).toFixed(1) + "px");
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", function () { measureTour(); onScroll(); });
  window.addEventListener("load", function () { measureTour(); onScroll(); });
  measureTour(); onScroll();

  /* Entradas al hacer scroll */
  document.querySelectorAll(".team-dots li").forEach(function (li, i) { li.style.setProperty("--i", i); });
  var revealables = document.querySelectorAll(".reveal, .hero-title, .hero-art, .f-team");
  if (motion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Contadores (49 h, 4,5) */
  function count(el) {
    var to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), t0 = null, dur = 1400;
    function fmt(v) { return v.toFixed(dec).replace(".", ","); }
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(to * e);
      if (k < 1) requestAnimationFrame(step); else el.textContent = fmt(to);
    }
    requestAnimationFrame(step);
  }
  if (motion) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { count(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll(".js-count").forEach(function (el) { co.observe(el); });
  }

  /* Pestañas de servicios (patrón ARIA tabs, flechas de teclado) */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
      p.classList.toggle("in", on && motion);
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowRight" || k === "ArrowDown") n = tabs[(i + 1) % tabs.length];
      if (k === "ArrowLeft" || k === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === "Home") n = tabs[0];
      if (k === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  document.querySelectorAll("[data-tab]").forEach(function (a) {
    a.addEventListener("click", function () { var t = document.getElementById(a.dataset.tab); if (t) select(t); });
  });

  /* Club Salud perros: interruptor Basic / Plus (radiogroup con flechas) */
  var dogCard = document.querySelector(".p-dog");
  var radios = Array.prototype.slice.call(document.querySelectorAll(".seg [role=radio]"));
  function setPlan(btn, focus) {
    radios.forEach(function (b) { var on = b === btn; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    dogCard.classList.toggle("plus", btn.dataset.plan === "plus");
    if (focus) btn.focus();
  }
  radios.forEach(function (b, i) {
    b.addEventListener("click", function () { setPlan(b); });
    b.addEventListener("keydown", function (e) {
      if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].indexOf(e.key) > -1) { e.preventDefault(); setPlan(radios[(i + 1) % 2], true); }
    });
  });
  if (radios.length) setPlan(radios[0]);

  /* Tarjetas del Club: brillo e inclinación sutil con el ratón (solo escritorio) */
  if (motion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100) + "%");
        card.style.setProperty("--my", (y * 100) + "%");
        card.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 4).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 5).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* Mapa: se carga Google Maps solo si el usuario lo pide (rendimiento y privacidad) */
  var mapBtn = document.querySelector(".map-load");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.title = "Mapa: Centre Veterinari de Cornellà, C/ Marcelino Menéndez y Pelayo 37, Cornellà de Llobregat";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://www.google.com/maps?q=" + encodeURIComponent("Centre Veterinari de Cornellà, Carrer de Marcelino Menéndez y Pelayo 37, 08940 Cornellà de Llobregat") + "&output=embed";
      var box = document.getElementById("map");
      box.querySelector(".map-facade").remove();
      box.appendChild(f);
      f.focus();
    });
  }
})();
