/* ============================================================
   ZENBOOK — Main JS
   Public site interactions + shared portal utilities
   ============================================================ */
'use strict';

// ---- Sticky / transparent header ----
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;

  // If no hero on page, make header solid immediately
  const hasHero = document.getElementById('hero');
  if (!hasHero) {
    header.classList.add('solid');
    return;
  }

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ---- Mobile nav (public site hamburger) ----
(function () {
  const burger  = document.getElementById('hamburger');
  const nav     = document.getElementById('main-nav');
  const overlay = document.getElementById('nav-overlay');
  if (!burger || !nav) return;

  const open  = () => {
    burger.classList.add('open');
    nav.classList.add('open');
    overlay.classList.add('visible');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
    overlay.classList.remove('visible');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', () => burger.classList.contains('open') ? close() : open());
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
})();

// ---- Portal sidebar (client / staff / admin) ----
(function () {
  const menu    = document.getElementById('topbar-menu');
  const sidebar = document.getElementById('portal-sidebar');
  const overlay = document.getElementById('portal-overlay');
  const closeBtn = document.getElementById('sidebar-close');
  if (!menu || !sidebar) return;

  const open  = () => { sidebar.classList.add('open'); overlay.classList.add('visible'); document.body.style.overflow = 'hidden'; };
  const close = () => { sidebar.classList.remove('open'); overlay.classList.remove('visible'); document.body.style.overflow = ''; };

  menu.addEventListener('click', open);
  overlay?.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
})();

// ---- Flash message dismiss ----
document.querySelectorAll('.flash-close').forEach(btn => {
  btn.addEventListener('click', () => btn.closest('.flash')?.remove());
});

// ---- Show/hide password toggle ----
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    btn.querySelector('i').className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
  });
});

// ---- Testimonial slider with dot navigation ----
(function () {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots  = document.querySelectorAll('#testimonial-dots button');
  if (cards.length === 0) return;

  let current = 0;
  let timer;

  const show = idx => {
    current = (idx + cards.length) % cards.length;
    cards.forEach((c, i) => c.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  const startAuto = () => {
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), 6000);
  };

  show(0);
  startAuto();

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { show(i); startAuto(); });
  });

  // Pause on hover
  const section = document.querySelector('.section-testimonials');
  section?.addEventListener('mouseenter', () => clearInterval(timer));
  section?.addEventListener('mouseleave', startAuto);
})();

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
