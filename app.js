/* ============================================================
   Moonlit Screenprint — Interactions v3
   Single-document curtain navigation, dropdown, lightbox, tabs
   No dependencies. Reduced-motion safe. Browser back/forward safe.
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const veil = document.getElementById('page-veil');
  const CLOSE_MS = 420;
  const OPEN_MS = 380;
  let curtainTimer = 0;
  let closeTimer = 0;
  let navigating = false;

  if (!reduceMotion.matches) {
    document.documentElement.classList.add('js-ready');
  }

  function hideCurtain() {
    if (!veil) return;
    window.clearTimeout(curtainTimer);
    window.clearTimeout(closeTimer);
    veil.classList.remove('is-active', 'is-closing', 'is-opening');
  }

  /* Panels are closed at the centre when the new content is in place,
     then slide apart to the left and right before the veil is hidden. */
  function openCurtain(done) {
    if (!veil || reduceMotion.matches) {
      if (done) done();
      return;
    }
    window.clearTimeout(curtainTimer);
    window.clearTimeout(closeTimer);
    veil.style.transition = 'none';
    veil.classList.remove('is-opening');
    veil.classList.add('is-active', 'is-closing');
    void veil.offsetWidth;
    veil.style.transition = '';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        veil.classList.remove('is-closing');
        veil.classList.add('is-opening');
        curtainTimer = window.setTimeout(function () {
          hideCurtain();
          if (done) done();
        }, OPEN_MS);
      });
    });
  }

  /* Panels close over the current content and stay shut until swapPage(). */
  function closeCurtain(done) {
    if (!veil || reduceMotion.matches) {
      if (done) done();
      return;
    }
    window.clearTimeout(curtainTimer);
    window.clearTimeout(closeTimer);
    veil.classList.remove('is-opening');
    veil.classList.add('is-active', 'is-closing');
    closeTimer = window.setTimeout(function () {
      if (done) done();
    }, CLOSE_MS);
  }

  /* ---------- Single-document page swap ---------- */
  function isInternalPage(url) {
    if (url.origin !== window.location.origin) return false;
    if (url.pathname.endsWith('.pdf') || url.pathname.endsWith('.docx')) return false;
    return true;
  }

  function swapPage(url, push) {
    if (navigating) return;
    navigating = true;
    closeCurtain(function () {
      fetch(url.pathname + url.search, { credentials: 'same-origin' })
        .then(function (response) {
          if (!response.ok) throw new Error('HTTP ' + response.status);
          return response.text();
        })
        .then(function (html) {
          const doc = new DOMParser().parseFromString(html, 'text/html');
          const nextBody = doc.body;
          const nextVeil = nextBody && nextBody.querySelector('#page-veil');
          if (!nextBody || !nextVeil) throw new Error('Missing page shell');

          // Keep the current #page-veil element so the closing curtain stays
          // closed across the swap, then open that same curtain on the new page.
          nextVeil.remove();
          document.title = doc.title;
          const headNodes = Array.from(doc.head.children).filter(function (node) {
            return node.tagName === 'STYLE' || node.tagName === 'LINK' || node.tagName === 'META';
          });
          const currentHeadNodes = Array.from(document.head.children).filter(function (node) {
            return node.tagName === 'STYLE' || node.tagName === 'LINK' || node.tagName === 'META';
          });
          currentHeadNodes.forEach(function (node) { node.remove(); });
          headNodes.forEach(function (node) { document.head.appendChild(node); });

          // Replace everything except the live veil.
          Array.from(document.body.children).forEach(function (node) {
            if (node !== veil) node.remove();
          });
          Array.from(nextBody.childNodes).forEach(function (node) {
            if (node.nodeType === 1 && node === nextVeil) return;
            document.body.appendChild(document.importNode(node, true));
          });

          if (push) {
            history.pushState({ fromPortfolio: true }, '', url.href);
          }
          window.scrollTo(0, 0);
          initPage();
          openCurtain(function () { navigating = false; });
        })
        .catch(function () {
          hideCurtain();
          navigating = false;
          window.location.href = url.href;
        });
    });
  }

  /* On first load, open the curtain to reveal the page. */
  openCurtain();

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (!isInternalPage(url)) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    if (url.pathname === window.location.pathname && !url.search) return;

    event.preventDefault();
    swapPage(url, true);
  });

  window.addEventListener('popstate', function () {
    swapPage(new URL(window.location.href), false);
  });

  /* ---------- Scroll reveal (chỉ phần tử có .reveal) ---------- */
  function initReveal() {
    const revealItems = document.querySelectorAll('.reveal');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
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
  function initBackButton() {
    const backBtn = document.querySelector('.nav-back');
    if (!backBtn) return;
    const enableBack = () => backBtn.classList.add('is-enabled');
    const disableBack = () => backBtn.classList.remove('is-enabled');
    if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
      enableBack();
    } else {
      disableBack();
    }
    window.addEventListener('pageshow', function () {
      const state = history.state;
      if (state && state.fromPortfolio) enableBack();
    });
    backBtn.addEventListener('click', function (event) {
      event.preventDefault();
      if (history.length > 1) {
        history.back();
      } else {
        swapPage(new URL(backBtn.getAttribute('href'), window.location.href), true);
      }
    });
  }

  /* ---------- Hover/focus dropdown + mobile navigation ---------- */
  function initNav() {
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
  }

  /* ---------- Image lightbox dialog ---------- */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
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
  function initTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;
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

  function initPage() {
      initReveal();
    initBackButton();
    initNav();
    initLightbox();
    initTabs();
  }

  initPage();
})();
