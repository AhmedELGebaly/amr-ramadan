(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  var nav = doc.getElementById('nav');
  var toggle = doc.getElementById('navtoggle');
  var links = doc.getElementById('navlinks');
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Lightbox (gallery) ---------- */
  var lb = doc.getElementById('lb'), lbimg = doc.getElementById('lbimg');
  var lbcap = doc.getElementById('lbcap'), lbcount = doc.getElementById('lbcount');
  var shots = [].slice.call(doc.querySelectorAll('#masonry .shot'));
  var at = 0, lastFocus = null;
  function show(i) {
    at = (i + shots.length) % shots.length;
    var im = shots[at].querySelector('img');
    lbimg.src = im.currentSrc || im.src;
    lbimg.alt = im.alt;
    lbcap.textContent = shots[at].querySelector('figcaption').textContent;
    lbcount.textContent = (at + 1) + ' / ' + shots.length;
  }
  function openLb(i) {
    lastFocus = doc.activeElement;
    lb.hidden = false;
    doc.body.style.overflow = 'hidden';
    show(i);
    lb.querySelector('.lb__x').focus();
  }
  function closeLb() {
    lb.hidden = true;
    doc.body.style.overflow = '';
    lbimg.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  shots.forEach(function (s, i) {
    s.querySelector('.shot__btn').addEventListener('click', function () { openLb(i); });
  });
  lb.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]');
    if (b) {
      var a = b.getAttribute('data-lb');
      if (a === 'close') closeLb(); else show(at + (a === 'next' ? 1 : -1));
    } else if (e.target === lb) closeLb();
  });
  doc.addEventListener('keydown', function (e) {
    if (lb.hidden) { if (e.key === 'Escape') setOpen(false); return; }
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') show(at + 1);
    else if (e.key === 'ArrowRight') show(at - 1);
  });
  var sx = null, sy = null;
  lb.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + (dx > 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.4) closeLb();
  }, { passive: true });

  /* ---------- Copy bio ---------- */
  [].forEach.call(doc.querySelectorAll('[data-copy]'), function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var text = doc.getElementById(btn.getAttribute('data-copy')).textContent.trim();
      function done() {
        btn.classList.add('is-done');
        btn.textContent = btn.getAttribute('data-done') || 'اتنسخت';
        setTimeout(function () { btn.classList.remove('is-done'); btn.textContent = label; }, 1800);
      }
      function fallback() {
        var ta = doc.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        doc.body.appendChild(ta); ta.select();
        try { doc.execCommand('copy'); done(); } catch (err) { /* ignore */ }
        doc.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else fallback();
    });
  });

  /* ---------- Reveal + scroll spy ---------- */
  var groups = '.head,.story__photo,.story__copy,.mystory,.impact,.hub,.trio>*,.feat,.duo>li,.edu,.pod__photo,.pod__copy,.watch__feat,.vgrid>li,.vids,.tl>li,.chev,.band__copy,.stage>*,.stage__nums>li,.give__card,.places>li,.shot,.kit__card,.socials>li';
  var items = [].slice.call(doc.querySelectorAll(groups));
  if (!reduce && 'IntersectionObserver' in window) {
    items.forEach(function (el) {
      el.classList.add('rv');
      var idx = [].indexOf.call(el.parentNode.children, el);
      if (el.matches('li,.feat,.trio>*,.shot')) el.style.setProperty('--d', (idx % 4) * 0.07 + 's');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }
  if ('IntersectionObserver' in window) {
    var map = {};
    [].forEach.call(links.querySelectorAll('a'), function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var k in map) map[k].classList.remove('is-here');
        if (map[en.target.id]) map[en.target.id].classList.add('is-here');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    [].forEach.call(doc.querySelectorAll('main section[id]'), function (s) { spy.observe(s); });
  }
})();
