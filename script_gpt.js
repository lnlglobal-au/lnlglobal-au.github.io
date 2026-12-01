(() => {
  'use strict';

  function initLLGlobal() {
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const backTop = document.querySelector('.back-top');
    const year = document.querySelector('#year');

    if (year) year.textContent = new Date().getFullYear();

    const closeMenu = () => {
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open menu');
      mobileNav?.classList.remove('open');
      document.body.classList.remove('menu-open');
    };

    menuToggle?.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      menuToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      mobileNav?.classList.toggle('open', !open);
      document.body.classList.toggle('menu-open', !open);
    });

    mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

    const onScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      header?.classList.toggle('scrolled', scrollY > 35);
      backTop?.classList.toggle('visible', scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const revealEls = document.querySelectorAll('.reveal');    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('in-view'));
    }

    const hero = document.querySelector('.hero');
    const glow = document.querySelector('.hero-glow');
    if (hero && glow && window.matchMedia('(pointer:fine)').matches) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
        glow.style.translate = `${x}px ${y}px`;
      });
      hero.addEventListener('pointerleave', () => { glow.style.translate = '0 0'; });
    }
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLLGlobal, { once: true });
  } else {
    initLLGlobal();
  }
})();
