/* =============================================
   VINAYAKES — Shared JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ── Hamburger ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('active');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('active');
      });
    });
  }

  /* ── Mark current page active ── */
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Scroll Reveal (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('active');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));

  /* ── Counter animation ── */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const update = () => {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      }
    };
    update();
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

  /* ── Image slider (index page) ── */
  const slidesEl = document.getElementById('slides');
  const dotsContainer = document.getElementById('dots');
  if (slidesEl && dotsContainer) {
    let idx = 0, startX = 0, autoInterval;
    const total = slidesEl.children.length;

    for (let i = 0; i < total; i++) {
      let dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.onclick = () => { idx = i; update(); restart(); };
      dotsContainer.appendChild(dot);
    }

    function update() {
      slidesEl.style.transform = `translateX(-${idx * 100}%)`;
      Array.from(dotsContainer.children).forEach((d, i) => {
        d.classList.toggle('active', i === idx);
      });
    }
    function start() {
      autoInterval = setInterval(() => { idx = (idx + 1) % total; update(); }, 4500);
    }
    function restart() { clearInterval(autoInterval); start(); }

    slidesEl.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
    slidesEl.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) { idx = dx < 0 ? (idx+1)%total : (idx-1+total)%total; update(); restart(); }
    });

    start();
  }

  /* ── Typed text effect (hero) ── */
  const typedEl = document.querySelector('.typed-text');
  if (typedEl) {
    const phrases = typedEl.getAttribute('data-phrases').split('|');
    let pi = 0, ci = 0, deleting = false;
    function type() {
      const phrase = phrases[pi];
      typedEl.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);
      if (!deleting && ci > phrase.length) { deleting = true; setTimeout(type, 1800); return; }
      if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; }
      setTimeout(type, deleting ? 60 : 100);
    }
    type();
  }

  /* ── Flame sparks decoration ── */
  const heroSection = document.querySelector('.hero-main');
  if (heroSection) {
    for (let i = 0; i < 12; i++) {
      const spark = document.createElement('div');
      spark.className = 'spark';
      spark.style.left = Math.random() * 100 + '%';
      spark.style.bottom = '0';
      spark.style.animationDelay = Math.random() * 3 + 's';
      spark.style.animationDuration = (2 + Math.random() * 2) + 's';
      heroSection.appendChild(spark);
    }
  }

});
