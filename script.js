/* ═══════════════════════════════════════
   MEVLÜT FATİH MUTLU — Portfolio JS
═══════════════════════════════════════ */

/* ── MATRIX CANVAS ── */
(function () {
  const canvas = document.getElementById('matrix-canvas');
  const ctx    = canvas.getContext('2d');

  const POOL = '0123456789アイウエオカキクケコサシスセソタチツテトナニ§¶©∑∆∫√∞≈≠≤≥αβγδεπ{}[]<>|#@!?$%&+-_ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  let W, H, cols, drops = [], speeds = [], opacity = [];

  function init() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / 18);
    drops  = Array.from({ length: cols }, () => Math.random() * -50);
    speeds = Array.from({ length: cols }, () => 0.3 + Math.random() * 0.7);
    opacity = Array.from({ length: cols }, () => 0.05 + Math.random() * 0.2);
  }

  window.addEventListener('resize', init);
  init();

  ctx.font = '13px Consolas, monospace';

  let lastTime = 0;
  function draw(ts) {
    const dt = ts - lastTime;
    lastTime = ts;

    ctx.fillStyle = 'rgba(2,2,10,0.04)';
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < cols; i++) {
      const ch = POOL[Math.floor(Math.random() * POOL.length)];
      const x  = i * 18;
      const y  = drops[i] * 18;

      if (Math.random() > 0.985) {          // bright head
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#00ffa3';
        ctx.shadowBlur  = 10;
      } else if (Math.random() > 0.95) {    // mid green
        ctx.fillStyle = `rgba(0,255,163,${opacity[i] + 0.15})`;
        ctx.shadowBlur = 0;
      } else {                               // dim green
        ctx.fillStyle = `rgba(0,255,163,${opacity[i]})`;
        ctx.shadowBlur = 0;
      }

      ctx.fillText(ch, x, y);
      ctx.shadowBlur = 0;

      drops[i] += speeds[i];
      if (drops[i] * 18 > H && Math.random() > 0.972) drops[i] = -5;
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();


/* ── CUSTOM CURSOR ── */
(function () {
  const dot  = document.querySelector('.cur-dot');
  const ring = document.querySelector('.cur-ring');
  if (!dot) return;

  let rx = 0, ry = 0, mx = 0, my = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function loop() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  }
  loop();

  const hoverEls = 'a, button, .tag, .st, .card, .cert-card, .vol-card, .act-card, .skill-cat, .lang-card, .btn-g, .btn-o, .cl';
  document.querySelectorAll(hoverEls).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ── SCROLL PROGRESS ── */
const progressBar = document.querySelector('.nav-progress-bar');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = Math.min(pct, 100) + '%';
}, { passive: true });


/* ── ACTIVE NAV LINK ── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[data-nav]');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.remove('active'));
        const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });

  sections.forEach(s => obs.observe(s));
})();


/* ── SCROLL REVEAL ── */
(function () {
  const els = document.querySelectorAll('.rv');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
})();


/* ── TYPING ANIMATION ── */
(function () {
  const el = document.getElementById('typed');
  if (!el) return;

  const phrases = [
    'Hukuk & İşletme Çift Anadal Öğrencisi',
    'Tahkim & Arabuluculuk',
    'İHÜ Genç-Aile Komisyonu Başkanı',
    'Sosyal Politika Araştırmacısı',
    'Liderlik & Akademik Etkinlik'
  ];

  let pi = 0, ci = 0, del = false;

  function tick() {
    const phrase = phrases[pi];
    el.textContent = del ? phrase.slice(0, --ci) : phrase.slice(0, ++ci);

    let wait = del ? 38 : 78;

    if (!del && ci === phrase.length) { wait = 2200; del = true; }
    else if (del && ci === 0)         { del = false; pi = (pi + 1) % phrases.length; wait = 350; }

    setTimeout(tick, wait);
  }
  tick();
})();


/* ── COUNTER ANIMATION ── */
(function () {
  function animate(el) {
    const target = parseInt(el.dataset.target, 10);
    const plus   = el.dataset.plus !== undefined;
    const start  = performance.now();
    const dur    = 2200;

    function step(now) {
      const p   = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.floor(ease * target) + (plus ? '+' : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
})();


/* ── LANGUAGE BARS ── */
(function () {
  const section = document.getElementById('languages');
  if (!section) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.lang-fill').forEach(f => {
          setTimeout(() => { f.style.width = f.dataset.w; }, 250);
        });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  obs.observe(section);
})();


/* ── ACTIVITY CARD MOUSE GLOW ── */
document.querySelectorAll('.act-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width  * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
  });
});


/* ── CERT CARD CONIC ROTATION ── */
(function () {
  const cards = document.querySelectorAll('.cert-card:not(.cert-more)');
  cards.forEach(card => {
    let raf, rot = 0, spinning = false;

    card.addEventListener('mouseenter', () => {
      spinning = true;
      function spin() {
        if (!spinning) return;
        rot = (rot + 1.2) % 360;
        card.style.setProperty('--rot', rot);
        raf = requestAnimationFrame(spin);
      }
      spin();
    });
    card.addEventListener('mouseleave', () => { spinning = false; cancelAnimationFrame(raf); });
  });
})();


/* ── HERO PARALLAX ORB ── */
(function () {
  const orbs = document.querySelectorAll('.orb');
  document.addEventListener('mousemove', e => {
    const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((o, i) => {
      const s = (i + 1) * 12;
      o.style.transform = `translate(${cx * s}px, ${cy * s}px)`;
    });
  });
})();


/* ── NAVBAR SCROLL GLASS ── */
window.addEventListener('scroll', () => {
  document.getElementById('nav').style.setProperty(
    '--nav-bg',
    window.scrollY > 60 ? 'rgba(2,2,10,0.9)' : 'rgba(2,2,10,0.65)'
  );
}, { passive: true });
