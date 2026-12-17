/* ============================================
   Ajat888 Portfolio — Interaksi
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. AOS (Animate On Scroll) ---------- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60,
      easing: 'ease-out-cubic',
    });
  }

  /* ---------- 2. Lucide Icons ---------- */
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  /* ---------- 3. Mobile Menu Toggle ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const isOpen = !mobileMenu.classList.contains('hidden');
      menuBtn.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}" class="w-5 h-5"></i>`;
      lucide.createIcons();
    });

    // Tutup menu saat link diklik
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.innerHTML = `<i data-lucide="menu" class="w-5 h-5"></i>`;
        lucide.createIcons();
      });
    });
  }

  /* ---------- 4. Scroll Spy (active nav link) ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('[data-nav-link]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) => {
              l.classList.remove('text-white');
              l.classList.add('text-white/70');
            });
            const active = document.querySelector(
              `[data-nav-link][href="#${entry.target.id}"]`
            );
            if (active) {
              active.classList.add('text-white');
              active.classList.remove('text-white/70');
            }
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- 5. Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});