(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- counters (real numbers only, final value is already in the HTML) ----- */
  function fmt(v, el) {
    var dec = +(el.dataset.dec || 0);
    var s = v.toFixed(dec);
    if (el.dataset.sep) s = Number(s).toLocaleString('en-US');
    return s + (el.dataset.suf || '');
  }
  function run(el) {
    var to = parseFloat(el.dataset.to), t0 = null, dur = 1400;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)), el);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var nums = document.querySelectorAll('[data-to]');
  var stamp = document.querySelector('.mini-stamp');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target === stamp) stamp.classList.add('in');
        else if (!calm) run(e.target);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
    if (stamp) io.observe(stamp);
  } else if (stamp) {
    stamp.classList.add('in');
  }

  /* ----- plane that flies down the Chevening route as you scroll ----- */
  var route = document.querySelector('.route.flight');
  if (route && !calm) {
    var plane = document.createElement('span');
    plane.className = 'plane';
    plane.setAttribute('aria-hidden', 'true');
    plane.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 23l-2.200-7.500L2 12.500V10l7.300 1.500V5.500C9.300 3.500 10.500 1 12 1s2.700 2.500 2.700 4.500v6L22 10v2.500l-7.800 3z" fill="currentColor" transform="rotate(180 12 12)"/></svg>';
    route.appendChild(plane);
    var ticking = false;
    var place = function () {
      ticking = false;
      var r = route.getBoundingClientRect();
      var p = (window.innerHeight * 0.55 - r.top) / r.height;
      p = Math.max(0, Math.min(1, p));
      plane.style.transform = 'translateY(' + (p * (r.height - 34)) + 'px)';
      plane.style.opacity = (p <= 0 || p >= 1) ? '0' : '1';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(place); }
    }, { passive: true });
    window.addEventListener('resize', place);
    place();
  }

  /* ----- visa stamp: slam on load, friendly surprise after 5 taps ----- */
  var visa = document.getElementById('visa');
  var hint = document.getElementById('visaHint');
  var toast = document.getElementById('toast');
  var taps = 0, timer;
  if (visa) {
    if (!calm) visa.classList.add('slam');
    visa.addEventListener('animationend', function () { visa.classList.remove('slam', 'poke'); });
    visa.addEventListener('click', function () {
      taps++;
      if (!calm) { visa.classList.remove('poke'); void visa.offsetWidth; visa.classList.add('poke'); }
      if (taps < 5) {
        hint.textContent = 'اختم كمان ' + (5 - taps) + (5 - taps === 1 ? ' مرة' : ' مرات');
        return;
      }
      taps = 0;
      hint.textContent = '';
      toast.textContent = 'تم قبولك في منحة الصحوبية الممولة بالكامل 😄';
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(function () { toast.classList.remove('show'); }, 5000);
      if (!calm) confetti();
    });
  }
  function confetti() {
    var colors = ['#d9dde3', '#e58aa2', '#2a3f8f', '#6a3384', '#ffffff'];
    for (var i = 0; i < 36; i++) {
      var c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
      c.style.animationDelay = Math.random() * 0.4 + 's';
      c.addEventListener('animationend', function () { this.remove(); });
      document.body.appendChild(c);
    }
  }
})();
