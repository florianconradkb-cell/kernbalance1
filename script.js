/* ==========================================================================
   Kernbalance — script.js
   Smooth scroll nav, mobile hamburger toggle, language switcher,
   IntersectionObserver reveal animation.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. Smooth scroll navigation (nav links + hero CTA)
     ------------------------------------------------------------------ */
  function initSmoothScroll() {
    var header = document.getElementById('site-header');
    var links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = link.getAttribute('href');
        if (!targetId || targetId.length < 2) return;
        var target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        var headerHeight = header ? header.offsetHeight : 0;
        var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight + 1;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile nav after clicking a link
        var nav = document.getElementById('primary-nav');
        var hamburger = document.getElementById('hamburger');
        if (nav && nav.classList.contains('open')) {
          nav.classList.remove('open');
          if (hamburger) {
            hamburger.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Mobile hamburger menu toggle
     ------------------------------------------------------------------ */
  function initHamburger() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('primary-nav');
    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      hamburger.setAttribute('aria-label', isOpen ? 'Menü schliessen' : 'Menü öffnen');
    });

    // Close menu on outside click (mobile)
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      var clickedInsideNav = nav.contains(e.target);
      var clickedHamburger = hamburger.contains(e.target);
      if (!clickedInsideNav && !clickedHamburger) {
        nav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------
     3. Language switcher (nav labels + section headings only)
     ------------------------------------------------------------------ */
  var translations = {
    de: {
      'nav-home': 'Home',
      'nav-boden': 'Bodennahrungsnetz',
      'nav-angebot': 'Angebot',
      'nav-projekte': 'Projekte',
      'nav-ueberuns': 'Über uns'
    },
    fr: {
      'nav-home': 'Accueil',
      'nav-boden': 'Réseau trophique du sol',
      'nav-angebot': 'Offre',
      'nav-projekte': 'Projets',
      'nav-ueberuns': 'À propos'
    },
    en: {
      'nav-home': 'Home',
      'nav-boden': 'Soil Food Web',
      'nav-angebot': 'Services',
      'nav-projekte': 'Projects',
      'nav-ueberuns': 'About Us'
    }
  };

  // Note: body/paragraph content intentionally stays in German for all
  // languages at this stage. Only navigation labels and the hero
  // headline/CTA (also nav-linked section headings) are translated here.
  // Vollständige FR/EN Übersetzungen folgen.

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.de;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.body.setAttribute('data-lang', lang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
    });
  }

  function initLanguageSwitcher() {
    var buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        applyLanguage(lang);
      });
    });
  }

  /* ------------------------------------------------------------------
     4. IntersectionObserver reveal animation for cards
     ------------------------------------------------------------------ */
  function initRevealObserver() {
    var revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealEls.forEach(function (el, index) {
      // Small staggered delay for a nicer cascade effect
      el.style.transitionDelay = (index % 3) * 0.08 + 's';
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     5. Hero hotspots (tap-to-toggle for touch, hover works via CSS)
     ------------------------------------------------------------------ */
  function initHeroHotspots() {
    var hotspots = document.querySelectorAll('.hero-hotspot');
    if (!hotspots.length) return;

    hotspots.forEach(function (hotspot) {
      hotspot.addEventListener('click', function (e) {
        e.preventDefault();
        var wasOpen = hotspot.classList.contains('is-open');
        hotspots.forEach(function (h) { h.classList.remove('is-open'); });
        if (!wasOpen) hotspot.classList.add('is-open');
      });
    });

    document.addEventListener('click', function (e) {
      if (e.target.closest('.hero-hotspot')) return;
      hotspots.forEach(function (h) { h.classList.remove('is-open'); });
    });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initSmoothScroll();
    initHamburger();
    initLanguageSwitcher();
    initRevealObserver();
    initHeroHotspots();
  });
})();
