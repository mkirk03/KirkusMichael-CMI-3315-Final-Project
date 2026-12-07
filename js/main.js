/* ==========================================================
   main.js — mobile menu, header, scroll reveal, gallery filter,
   and the full-screen photo viewer (lightbox).
   No libraries needed.
   ========================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Mobile menu ---------- */
  const toggle = $('.nav__toggle');
  const menu = $('#nav-menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- Header gets a border once you scroll ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Gallery filter ---------- */
  const chips = $$('.chip');
  const tiles = $$('.tile');
  const count = $('#gallery-count');
  const labels = { all: 'all', automotive: 'automotive', sports: 'sports' };

  const applyFilter = (filter) => {
    let shown = 0;
    tiles.forEach((tile) => {
      const match = filter === 'all' || tile.dataset.category === filter;
      tile.hidden = !match;
      tile.classList.remove('is-entering');
      if (match) {
        tile.style.setProperty('--d', `${Math.min(shown, 12) * 35}ms`);
        void tile.offsetWidth;                // restart the animation
        tile.classList.add('is-entering');
        shown++;
      }
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === filter)));
    count.textContent = filter === 'all' ? `Showing all ${shown} photos` : `Showing ${shown} ${labels[filter]} photos`;
  };
  chips.forEach((chip) => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));

  // Lane cards jump to the gallery with that filter already on
  $$('[data-set-filter]').forEach((link) =>
    link.addEventListener('click', () => applyFilter(link.dataset.setFilter)));

  /* ---------- Lightbox ---------- */
  const box = $('#lightbox');
  const boxImg = $('#lightbox-img');
  const boxCap = $('#lightbox-cap');
  const visibleTiles = () => tiles.filter((t) => !t.hidden);
  let current = 0;
  let list = [];
  let opener = null;

  const show = (i) => {
    current = (i + list.length) % list.length;
    const tile = list[current];
    const img = $('img', tile);
    boxImg.classList.add('is-loading');
    boxImg.srcset = tile.dataset.srcset;
    boxImg.sizes = '100vw';
    boxImg.src = tile.dataset.full;
    boxImg.alt = img.alt;
    boxCap.innerHTML = `<b>${tile.dataset.label}</b> · ${current + 1} / ${list.length}<br>${img.alt}`;
    // warm the cache for the neighbours
    [1, -1].forEach((d) => {
      const n = list[(current + d + list.length) % list.length];
      if (n) new Image().src = n.dataset.full;
    });
  };
  boxImg.addEventListener('load', () => boxImg.classList.remove('is-loading'));

  const open = (tile) => {
    list = visibleTiles();
    opener = tile;
    show(list.indexOf(tile));
    box.showModal();
    document.body.classList.add('is-locked');
  };
  const close = () => box.close();
  box.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (opener) opener.focus();
  });

  tiles.forEach((tile) => tile.addEventListener('click', () => open(tile)));
  $('.lightbox__close').addEventListener('click', close);
  $('.lightbox__prev').addEventListener('click', () => show(current - 1));
  $('.lightbox__next').addEventListener('click', () => show(current + 1));
  // click on the dark area closes
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lightbox__figure')) close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
  // swipe on touch screens
  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
})();
