/* Digital Panda Labs — theme effects (background shapes, particle hero, glow, counters).
   Pure vanilla JS. Everything is decorative; the site works fine if this file fails. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ── scroll progress bar + sticky nav state ── */
  var bar = document.createElement('div');
  bar.id = 'u-progress';
  document.body.appendChild(bar);
  var nav = document.getElementById('navbar') || document.querySelector('nav');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('u-stuck', h.scrollTop > 30);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── floating blobs + shapes behind every section ── */
  var shapeSets = [
    ['ring p1', 'plus p2', 'sq p3', 'dot p4'],
    ['sq p1', 'dot p2', 'ring p3', 'plus p4', 'tri p5'],
    ['plus p1', 'ring p2', 'dot p3', 'sq p4', 'dot p6'],
    ['tri p1', 'ring p2', 'plus p3', 'sq p4']
  ];
  var targets = document.querySelectorAll('section:not(.svc-section):not(.product-panel), footer, .product-page');
  Array.prototype.forEach.call(targets, function (el, idx) {
    var bg = document.createElement('div');
    bg.className = 'fx-bg';
    bg.setAttribute('aria-hidden', 'true');
    var html = '<i class="o o1"></i><i class="o o2"></i>' + (idx % 2 ? '<i class="o o3"></i>' : '');
    shapeSets[idx % shapeSets.length].forEach(function (c) {
      var parts = c.split(' ');
      html += '<i class="s ' + parts[0] + ' ' + parts[1] + '"></i>';
    });
    bg.innerHTML = html;
    el.insertBefore(bg, el.firstChild);
  });

  /* ── particle network in hero areas ── */
  function particles(host) {
    if (reduce) return;
    var cv = document.createElement('canvas');
    cv.className = 'fx-canvas';
    cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext('2d');
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [], running = false;
    var mouse = { x: -999, y: -999 };
    function size() {
      var r = host.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(24, Math.min(70, Math.round(w * h / 16000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45,
          r: Math.random() * 1.8 + .8, c: Math.random() > .75 ? '251,191,36' : (Math.random() > .5 ? '110,231,183' : '125,211,252')
        });
      }
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        dx = a.x - mouse.x; dy = a.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) { a.x += dx / d * 1.2; a.y += dy / d * 1.2; }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + a.c + ',.85)';
        ctx.arc(a.x, a.y, a.r, 0, 6.283);
        ctx.fill();
        for (j = i + 1; j < pts.length; j++) {
          b = pts[j];
          dx = a.x - b.x; dy = a.y - b.y; d = dx * dx + dy * dy;
          if (d < 15000) {
            ctx.strokeStyle = 'rgba(160,230,240,' + (.28 * (1 - d / 15000)).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    size();
    window.addEventListener('resize', size);
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    host.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var on = en[0].isIntersecting;
        if (on && !running) { running = true; frame(); }
        if (!on) running = false;
      }).observe(host);
    } else { running = true; frame(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.hero, .page-hero, .career-hero, .svc-hero, .product-page, .about-cta, .process-cta, .career-cta'), particles);

  /* ── soft cursor glow + card spotlight (desktop only) ── */
  if (fine && !reduce) {
    var glow = document.createElement('div');
    glow.id = 'u-glow';
    document.body.appendChild(glow);
    var gx = 0, gy = 0, raf = 0;
    window.addEventListener('pointermove', function (e) {
      gx = e.clientX; gy = e.clientY;
      if (!raf) raf = requestAnimationFrame(function () {
        glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
        glow.classList.add('on'); raf = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });

    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest(
        '.srv-card,.prod-card,.tc,.c-it,.cf-wrap,.ac2,.val-card,.why-card,.g-card,.tool-card,.step-card,.qc-card,' +
        '.career-value-card,.career-step,.svc-feat-card,.svc-benefit,.svc-related-card,.info-item,.feat-img');
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ── count-up numbers (about page stats etc.) ── */
  var nums = document.querySelectorAll('.stat-num span, .stat-num');
  var seen = new WeakSet();
  function parse(el) {
    if (el.children.length && el.tagName === 'SPAN' && el.parentNode.classList.contains('stat-num')) return null;
    var m = /^(\D*)(\d+(?:\.\d+)?)(\D*)$/.exec(el.textContent.trim());
    return m ? { pre: m[1], num: parseFloat(m[2]), suf: m[3], dec: (m[2].split('.')[1] || '').length } : null;
  }
  function count(el, p) {
    if (reduce) return;
    var t0 = null, dur = 1600;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = p.pre + (p.num * e).toFixed(p.dec) + p.suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = p.pre + p.num.toFixed(p.dec) + p.suf;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || seen.has(en.target)) return;
        seen.add(en.target);
        var p = parse(en.target);
        if (p) count(en.target, p);
      });
    }, { threshold: .6 });
    Array.prototype.forEach.call(nums, function (n) {
      // only animate the innermost element that holds just the number
      if (n.querySelector('span')) return;
      io.observe(n);
    });
  }
})();
