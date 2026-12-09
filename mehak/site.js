(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* ---------- progress + nav state + parallax on scroll ---------- */
  var prog = $('#prog');
  var nav = $('#nav');
  var pars = $$('[data-par]');

  function parallax() {
    if (RM || !pars.length) return;
    var vh = window.innerHeight;
    for (var i = 0; i < pars.length; i++) {
      var el = pars[i];
      var r = el.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) continue;
      var sp = parseFloat(el.getAttribute('data-par')) || 0.1;
      var mid = (r.top + r.height / 2) - vh / 2;
      el.style.transform = 'translate3d(0,' + (-mid * sp).toFixed(2) + 'px,0)';
    }
  }

  function onScroll() {
    if (prog) {
      var h = root.scrollHeight - window.innerHeight;
      prog.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0) + ')';
    }
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 18);
    parallax();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- reveal ---------- */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window && !RM) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (t) { io.observe(t); });
  } else {
    rvs.forEach(function (t) { t.classList.add('in'); });
  }

  /* ---------- split letters (hero name) ---------- */
  $$('[data-split]').forEach(function (el) {
    var txt = el.textContent.trim();
    el.textContent = '';
    txt.split('').forEach(function (ch, i) {
      var s = d.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      s.style.setProperty('--d', (i * 0.06).toFixed(3) + 's');
      el.appendChild(s);
    });
    setTimeout(function () { el.classList.add('in'); }, 160);
  });

  /* ---------- hero card tilt ---------- */
  var card = $('[data-tilt]');
  if (card && fine && !RM) {
    var host = card.parentElement;
    host.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(1100px) rotateY(' + (x * 8).toFixed(2) + 'deg) rotateX(' + (-y * 8).toFixed(2) + 'deg) scale(1.012)';
    });
    host.addEventListener('pointerleave', function () { card.style.transform = ''; });
  }

  /* ---------- magnetic controls ---------- */
  if (fine && !RM) {
    $$('[data-mag]').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.16).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- particle field ---------- */
  var cv = $('#fx');
  if (cv && !RM) {
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, pts = [], raf = 0;
    function size() {
      W = cv.width = Math.floor(window.innerWidth * dpr);
      H = cv.height = Math.floor(window.innerHeight * dpr);
      cv.style.width = window.innerWidth + 'px';
      cv.style.height = window.innerHeight + 'px';
    }
    function seed() {
      pts = [];
      var n = Math.round(Math.min(64, Math.max(18, window.innerWidth / 18)));
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          r: (Math.random() * 1.5 + 0.45) * dpr,
          vx: (Math.random() - 0.5) * 0.12 * dpr,
          vy: (-Math.random() * 0.2 - 0.04) * dpr,
          a: Math.random() * 0.45 + 0.14,
          warm: Math.random() < 0.35
        });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -12) p.y = H + 12;
        if (p.x < -12) p.x = W + 12;
        if (p.x > W + 12) p.x = -12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = p.warm ? 'rgba(242,167,200,' + p.a + ')' : 'rgba(199,166,255,' + p.a + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    size(); seed(); draw();
    window.addEventListener('resize', function () { size(); seed(); }, { passive: true });
    d.addEventListener('visibilitychange', function () {
      if (d.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    });
  }

  /* ---------- music ---------- */
  var au = $('#bgm');
  var abtn = $('#audio');
  if (au && abtn) {
    var lbl = $('.audio-label', abtn);
    function paint(on) {
      abtn.classList.toggle('playing', !!on);
      abtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (lbl) lbl.textContent = on ? 'pause' : 'music';
    }
    abtn.addEventListener('click', function () {
      if (au.paused) {
        au.volume = 0.5;
        var pr = au.play();
        if (pr && pr.then) {
          pr.then(function () { paint(true); }).catch(function () { paint(false); });
        } else { paint(true); }
      } else {
        au.pause();
        paint(false);
      }
    });
    au.addEventListener('play', function () { paint(true); });
    au.addEventListener('pause', function () { paint(false); });
    au.addEventListener('ended', function () { paint(false); });
  }

  onScroll();
})();
