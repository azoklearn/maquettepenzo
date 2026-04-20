// ============================================
// MAISON PENZO AUTOMOBILES - Interactions
// ============================================

(() => {
  // ---- Loader ----
  document.body.classList.add('is-loading');
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderPct = document.getElementById('loaderPct');
  let pct = 0;
  const loadTick = setInterval(() => {
    const increment = pct < 60 ? Math.random() * 8 + 4 : Math.random() * 3 + 1;
    pct = Math.min(100, pct + increment);
    loaderBar.style.width = pct + '%';
    loaderPct.textContent = String(Math.floor(pct)).padStart(2, '0');
    if (pct >= 100) {
      clearInterval(loadTick);
      setTimeout(() => {
        loader.classList.add('is-done');
        document.body.classList.remove('is-loading');
      }, 400);
    }
  }, 80);

  // ---- Scroll progress bar ----
  const progress = document.getElementById('scrollProgress');

  // ---- Scroll car animation ----
  const scrollCar = document.getElementById('scrollCar');
  let lastScrollY = 0;
  let carIdleTimer;

  const updateScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = Math.max(0, Math.min(1, y / h));

    // Progress bar
    progress.style.width = (ratio * 100) + '%';

    // Car position — moves across screen as user scrolls
    const maxX = window.innerWidth - 160;
    const x = ratio * maxX;
    scrollCar.style.transform = `translateX(${x}px)`;

    // Show car only after hero, hide near footer
    if (y > window.innerHeight * 0.6 && ratio < 0.95) {
      scrollCar.classList.add('is-visible');
    } else {
      scrollCar.classList.remove('is-visible');
    }

    // Flip direction based on scroll direction
    const goingDown = y > lastScrollY;
    scrollCar.style.setProperty('--dir', goingDown ? '1' : '-1');
    lastScrollY = y;

    // Bump on scroll (micro motion)
    scrollCar.classList.add('is-moving');
    clearTimeout(carIdleTimer);
    carIdleTimer = setTimeout(() => scrollCar.classList.remove('is-moving'), 200);
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll);
  updateScroll();

  // ---- Nav scroll state ----
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Burger menu ----
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('navMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    menu.classList.toggle('is-open');
  });
  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      burger.classList.remove('is-open');
      menu.classList.remove('is-open');
    })
  );

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // ---- Vehicle filter ----
  const filters = document.getElementById('filters');
  const cards = document.querySelectorAll('#bento .card');

  filters.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;

    filters.querySelectorAll('.chip').forEach((c) => c.classList.remove('chip--active'));
    btn.classList.add('chip--active');

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.brand === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });

  // ---- Subtle parallax on hero ----
  const heroBg = document.querySelector('.hero__bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = `scale(1.05) translateY(${y * 0.25}px)`;
      }
    }, { passive: true });
  }

  // ---- Smooth anchor offset for fixed nav ----
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
