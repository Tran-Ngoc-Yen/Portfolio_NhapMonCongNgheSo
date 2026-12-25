/* ============================================================
   Moonlit Screenprint — Interactions v2
   Curtain page transition, dropdown, navigation, lightbox, tabs
   No dependencies. Reduced-motion safe. Browser back/forward safe.
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const veil = document.getElementById('page-veil');
  const CLOSE_MS = 420;
  const OPEN_MS = 380;
  const directions = new Map();

  if (!reduceMotion.matches) {
    document.documentElement.classList.add('js-ready');
  }

  /* ---------- Curtain helper ---------- */
  function openCurtain() {
    if (!veil || reduceMotion.matches) return;
    veil.style.transition = 'none';
    veil.classList.remove('is-closing', 'is-opening');
    veil.classList.add('is-active', 'is-closing');
    // Force style flush so the panels start at the closed centre position
    void veil.offsetWidth;
    veil.style.transition = '';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        veil.classList.remove('is-closing');
        veil.classList.add('is-opening');
        window.setTimeout(function () {
          veil.classList.remove('is-active', 'is-opening');
        }, OPEN_MS);
      });
    });
  }

  /* Record outgoing direction for forward navigation; on browser back/forward
     (popstate / pageshow bfcache) open the curtain instead of leaving it shut. */
  if (veil && !reduceMotion.matches) {
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (e) {}
    }
    const currentKey = window.location.href;
    directions.set(currentKey, 'open');

    window.addEventListener('pageshow', function (event) {
      event.target === window && (event.persisted || directions.get(window.location.href) === 'back') && openCurtain();
    });
    window.addEventListener('popstate', function () {
      directions.set(window.location.href, 'back');
      openCurtain();
    });

    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      if (url.pathname === window.location.pathname && !url.search) return;
      if (url.pathname.endsWith('.pdf') || url.pathname.endsWith('.docx')) return;

      event.preventDefault();
      directions.set(url.href, 'forward');
      try { history.replaceState({ fromPortfolio: true }, '', window.location.href); } catch (e) {}
      veil.classList.remove('is-opening');
      veil.classList.add('is-active', 'is-closing');
      window.setTimeout(function () {
        window.location.href = url.href;
      }, CLOSE_MS);
    });

    openCurtain();
  }

  /* ---------- Scroll reveal (chỉ phần tử có .reveal) ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Back arrow visibility (no brand shift) ---------- */
  const backBtn = document.querySelector('.nav-back');
  if (backBtn) {
    const enableBack = () => backBtn.classList.add('is-enabled');
    const disableBack = () => backBtn.classList.remove('is-enabled');
    // Enabled when there is history to go back to within this site
    if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
      enableBack();
    } else {
      disableBack();
    }
    // Also enable when arriving via our curtain navigation
    window.addEventListener('pageshow', function () {
      const state = history.state;
      if (state && state.fromPortfolio) enableBack();
    });
    backBtn.addEventListener('click', function (event) {
      event.preventDefault();
      if (history.length > 1 && document.referrer && new URL(document.referrer).origin === window.location.origin) {
        history.back();
      } else {
        window.location.href = backBtn.getAttribute('href');
      }
    });
  }

  /* ---------- Hover/focus dropdown + mobile navigation ---------- */
  const dropdown = document.querySelector('.nav-dropdown');
  if (dropdown) {
    const trigger = dropdown.querySelector('.nav-dropdown__trigger');
    trigger.addEventListener('click', function () {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') trigger.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', function (event) {
      if (!dropdown.contains(event.target)) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  const toggle = document.getElementById('nav-toggle');
  const panel = document.getElementById('nav-panel');
  if (toggle && panel) {
    function closeNav() {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      panel.hidden = open;
      toggle.setAttribute('aria-expanded', String(!open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        closeNav();
        toggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) {
        closeNav();
      }
    });
  }

  /* ---------- Image lightbox dialog ---------- */
  const lightbox = document.getElementById('lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const lbImg = document.getElementById('lb-img');
    const lbCaption = document.getElementById('lb-caption');
    const lbCount = document.getElementById('lb-count');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const images = [];
    let current = 0;

    document.querySelectorAll('img[data-full]').forEach(function (img) {
      const index = images.length;
      images.push({ src: img.dataset.full, caption: img.dataset.caption || img.alt || '', alt: img.alt || '' });
      img.addEventListener('click', function () { open(index); });
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(index); }
      });
    });

    function render() {
      const item = images[current];
      if (!item) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.caption;
      lbCount.textContent = (current + 1) + ' / ' + images.length;
    }
    function open(index) {
      current = index;
      render();
      lightbox.showModal();
      lbClose.focus();
    }
    function step(delta) {
      current = (current + delta + images.length) % images.length;
      render();
    }
    if (lbClose) lbClose.addEventListener('click', function () { lightbox.close(); });
    if (lbPrev) lbPrev.addEventListener('click', function () { step(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { step(1); });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
    });
  }

  /* ---------- ARIA tabs (Bài 3) ---------- */
  const tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    function activate(tab, focus) {
      tabs.forEach(function (t) {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab, false); });
      tab.addEventListener('keydown', function (event) {
        let next = null;
        if (event.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); activate(next, true); }
      });
    });
  }
})();
