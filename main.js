/* =============================================================
   BRISA — main.js
   Punt d'entrada. Patró IIFE clàssic (sense import/export).
   Cada init() va protegit amb safe() perquè un error no bloquegi
   la resta de la pàgina.
   ============================================================= */
(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function escHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "] failed:", e); }
  }

  /* ---------- WhatsApp helper ---------- */
  function buildWhatsappUrl() {
    var c = data.contact || {};
    var phone = c.whatsapp || "";
    var msg = c.whatsappMessage || "Hola! Voldria fer un encàrrec a Brisa.";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
  }

  function initContactLinks() {
    var c = data.contact || {};
    var url = buildWhatsappUrl();
    var cta = $("#whatsappCta");
    if (cta) cta.setAttribute("href", url);
    var footerLink = $("#whatsappFooter");
    if (footerLink) footerLink.setAttribute("href", url);

    if (c.phoneDisplay) {
      $$("[data-tel-link]").forEach(function (a) { a.textContent = c.phoneDisplay; });
    }
    var yearEl = $("#footerYear");
    if (yearEl && data.footer && data.footer.year) yearEl.textContent = data.footer.year;
  }

  /* ---------- Mount: carta de productes (idempotent) ---------- */
  function mountCarta() {
    var target = $("[data-carta]");
    if (!target || !data.carta || !data.carta.items || !data.carta.items.length) return;
    if (target.dataset.mounted === "1") return; // idempotent
    target.dataset.mounted = "1";
    target.innerHTML = data.carta.items.map(function (item) {
      return (
        '<article class="carta-card reveal">' +
        '<span class="carta-tag">' + escHTML(item.tag || "") + "</span>" +
        '<p class="carta-cat">' + escHTML(item.category || "") + "</p>" +
        "<h3>" + escHTML(item.name || "") + "</h3>" +
        "<p>" + escHTML(item.desc || "") + "</p>" +
        "</article>"
      );
    }).join("");
    // Re-observe the freshly mounted cards
    observeReveals($$(".carta-card", target));
  }

  /* ---------- Splash (double safety net) ---------- */
  function initSplash() {
    var splash = $("#splash");
    if (!splash) return;
    var hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      splash.classList.add("is-hidden");
    }
    // Keep the overlay visible until the full splash animation completes.
    // Avoid hiding on the browser load event, which can happen before the CSS bar reaches 100%.
    setTimeout(hide, 4500);
  }

  /* ---------- Nav: solidify on scroll + mobile menu ---------- */
  function initNav() {
    var nav = $("#nav");
    if (nav) {
      function onScroll() {
        if (window.scrollY > 40) nav.classList.add("is-solid");
        else nav.classList.remove("is-solid");
      }
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var burger = $("#navBurger");
    var mobile = $("#navMobile");
    if (burger && mobile) {
      burger.addEventListener("click", function () {
        var open = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", String(!open));
        mobile.classList.toggle("is-open", !open);
      });
      $$("a", mobile).forEach(function (a) {
        a.addEventListener("click", function () {
          burger.setAttribute("aria-expanded", "false");
          mobile.classList.remove("is-open");
        });
      });
    }
  }

  /* ---------- Smooth anchor scroll ---------- */
  function initAnchorScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var offset = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: offset, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------- Reveal on scroll (IntersectionObserver + 6s safety) ---------- */
  var revealObserver = null;
  function observeReveals(list) {
    if (!("IntersectionObserver" in window)) {
      list.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: "0px 0px -8% 0px" });
    }
    list.forEach(function (el) { revealObserver.observe(el); });
  }

  function initReveals() {
    var els = $$(".reveal");
    observeReveals(els);
    // Safety net: force-reveal anything still hidden after 6s
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); });
    }, 6000);
  }

  /* ---------- Custom cursor (desktop only) ---------- */
  function initCursor() {
    if (!fineHover) return;
    var cursor = $("#cursor");
    var ring = $("#cursorRing");
    var label = $("#cursorLabel");
    var dot = $("#cursorDot");
    if (!cursor || !ring) return;

    var firstMove = false;
    var mx = 0, my = 0;
    var dotX = 0, dotY = 0;
    var smoothing = 0.2; // Factor de suavizado (0-1, menor = más suave)

    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      ring.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      label.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      if (!firstMove) {
        firstMove = true;
        cursor.classList.add("is-ready");
        dotX = mx;
        dotY = my;
      }
    });

    if (dot) {
      function animateDot() {
        dotX += (mx - dotX) * smoothing;
        dotY += (my - dotY) * smoothing;
        dot.style.transform = "translate(calc(-50% + " + (dotX - mx) + "px), calc(-50% + " + (dotY - my) + "px))";
        requestAnimationFrame(animateDot);
      }
      animateDot();
    }

    $$("[data-cursor], a, button").forEach(function (el) {
      var text = el.getAttribute("data-cursor");
      el.addEventListener("mouseover", function (e) {
        if (el.contains(e.relatedTarget)) return;
        ring.classList.add("is-active");
        if (text) { label.textContent = text; label.classList.add("is-active"); }
      });
      el.addEventListener("mouseout", function (e) {
        if (el.contains(e.relatedTarget)) return;
        ring.classList.remove("is-active");
        label.classList.remove("is-active");
      });
    });
  }

  /* ---------- GSAP-enhanced parallax (progressive enhancement) ---------- */
  function initHeroParallax() {
    if (!window.gsap || reduced) return;
    gsap.to(".hero-illustration", {
      y: 40,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 }
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    safe(mountCarta, "mountCarta");
    safe(initContactLinks, "initContactLinks");
    safe(initSplash, "initSplash");
    safe(initNav, "initNav");
    safe(initAnchorScroll, "initAnchorScroll");
    safe(initReveals, "initReveals");
    safe(initCursor, "initCursor");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_e) {}
      safe(initHeroParallax, "initHeroParallax");
    }

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
