/* Centre Veterinari de Cornellà — muestra privada. JS ligero, sin dependencias. */
(function () {
  "use strict";

  /* ===== CONFIGURACIÓN =====
     [POR VERIFICAR: número de WhatsApp] — cuando el cliente lo confirme,
     pon aquí el número con prefijo de país y sin espacios (ej. "34600000000").
     Mientras esté vacío, los botones de WhatsApp llevan a la sección de contacto. */
  var WHATSAPP = "";
  var WA_TEXT = "Hola, quería pedir cita en el Centre Veterinari de Cornellà.";

  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var conn = navigator.connection || {};
  var lite = !!conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
  if (lite) doc.classList.add("lite");
  var motion = !reduce && !lite && "IntersectionObserver" in window;
  if (motion) doc.classList.add("js-motion");

  /* WhatsApp */
  if (WHATSAPP) {
    document.querySelectorAll(".js-wa").forEach(function (a) {
      a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(WA_TEXT);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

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

  /* Cabecera y barra fija móvil según scroll */
  var header = document.querySelector(".site-header");
  var dock = document.querySelector(".dock");
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("contacto");
  var timeline = document.querySelector(".timeline");
  var stages = document.querySelectorAll(".stage");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 8);
    var heroEnd = hero.offsetTop + hero.offsetHeight * 0.6;
    var c = contact.getBoundingClientRect();
    var inContact = c.top < window.innerHeight && c.bottom > 0;
    dock.classList.toggle("show", y > heroEnd && !inContact);
    /* Línea de vida: avanza con el scroll */
    var r = timeline.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
    if (!motion) p = 1;
    timeline.style.setProperty("--prog", p.toFixed(3));
    stages.forEach(function (s, i) { s.classList.toggle("lit", p >= (i / stages.length) + 0.02 || p === 1); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* Entradas al hacer scroll */
  document.querySelectorAll(".team-dots li").forEach(function (li, i) { li.style.setProperty("--i", i); });
  var revealables = document.querySelectorAll(".reveal, .hero-title, .hero-art, .f-team");
  if (motion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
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
  /* Enlaces de "Etapas de vida" que abren la pestaña correspondiente */
  document.querySelectorAll("[data-tab]").forEach(function (a) {
    a.addEventListener("click", function () { var t = document.getElementById(a.dataset.tab); if (t) select(t); });
  });

  /* Tarjetas Club Salud / Pack Cachorro: brillo e inclinación sutil con el ratón */
  if (motion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100) + "%");
        card.style.setProperty("--my", (y * 100) + "%");
        card.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 5).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* Mapa: se carga Google Maps solo si el usuario lo pide (rendimiento y privacidad) */
  var mapBtn = document.querySelector(".map-load");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.title = "Mapa: Centre Veterinari de Cornellà, Carrer de Marcelino Menéndez Pelayo 37";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://www.google.com/maps?q=" + encodeURIComponent("Centre Veterinari de Cornellà, Carrer de Marcelino Menéndez Pelayo 37, Cornellà de Llobregat") + "&output=embed";
      var box = document.getElementById("map");
      box.querySelector(".map-facade").remove();
      box.appendChild(f);
      f.focus();
    });
  }
})();
