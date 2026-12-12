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

  /* ---------- Photos ----------
     Every [data-photo="name"] looks for img/name.jpg.
     Missing files never show: optional slots stay hidden, framed slots keep their designed fallback.
     img/photos.js may list the files that exist (window.AMR_PHOTOS) so nothing missing is requested. */
  var known = Array.isArray(window.AMR_PHOTOS) ? window.AMR_PHOTOS : null;
  var slots = [].slice.call(doc.querySelectorAll('[data-photo]'));

  function refreshGallery(g) {
    var on = g.querySelectorAll('.shot.is-on');
    g.classList.toggle('has-photos', on.length > 0);
    g.setAttribute('data-count', on.length);
    [].forEach.call(g.querySelectorAll('.shot'), function (s) { s.classList.remove('is-lead'); });
    if (on.length && on.length % 2 === 1) on[0].classList.add('is-lead');
  }

  slots.forEach(function (el) {
    var name = el.getAttribute('data-photo');
    if (known && known.indexOf(name + '.jpg') === -1) return;
    var img = new Image();
    img.alt = el.getAttribute('data-alt') || '';
    img.decoding = 'async';
    img.onload = function () {
      if (!img.naturalWidth) return;
      el.appendChild(img);
      requestAnimationFrame(function () {
        el.classList.add('is-on');
        if (el.parentNode) el.parentNode.classList.add('has-photo');
        var g = el.closest('[data-gallery]');
        if (g) refreshGallery(g);
      });
    };
    img.onerror = function () { /* stay hidden */ };
    img.src = 'img/' + name + '.jpg';
  });

  /* ---------- Lightbox ---------- */
  var lb = doc.getElementById('lb'), lbimg = doc.getElementById('lbimg');
  var set = [], at = 0, lastFocus = null;
  function show(i) {
    at = (i + set.length) % set.length;
    lbimg.src = set[at].src;
    lbimg.alt = set[at].alt;
  }
  function openLb(shot) {
    var scope = shot.closest('[data-gallery]') || doc;
    set = [].slice.call(scope.querySelectorAll('.shot.is-on img'));
    var i = set.indexOf(shot.querySelector('img'));
    if (i < 0) return;
    lastFocus = doc.activeElement;
    lb.classList.toggle('is-single', set.length < 2);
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
  doc.addEventListener('click', function (e) {
    var shot = e.target.closest('.shot.is-on');
    if (shot) { openLb(shot); return; }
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
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else fallback();
      function fallback() {
        var ta = doc.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        doc.body.appendChild(ta); ta.select();
        try { doc.execCommand('copy'); done(); } catch (err) { /* ignore */ }
        doc.body.removeChild(ta);
      }
    });
  });

  /* ---------- Reveal + scroll spy ---------- */
  var groups = '.head,.nums>li,.plat,.story__media,.story__copy,.hub,.cards>li,.feat,.strip,.edu,.room__feat,.room__pod,.vgridWrap,.room__vids,.tl>li,.chev,.stage>*,.grid,.give__card,.bigq,.places>li,.band__in,.from__media,.from__copy,.kit__card,.socials>li,.heroStats>li,.marks';
  var items = [].slice.call(doc.querySelectorAll(groups));
  if (!reduce && 'IntersectionObserver' in window) {
    items.forEach(function (el) {
      el.classList.add('rv');
      var sibs = el.parentNode.children, idx = [].indexOf.call(sibs, el);
      if (el.matches('li')) el.style.setProperty('--d', Math.min(idx, 7) * 0.06 + 's');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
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
