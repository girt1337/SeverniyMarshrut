(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');
  const navLinks = document.querySelectorAll('.primary-nav a');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Keep the header readable after the transparent hero area.
  const updateHeader = () => {
    if (window.scrollY > 28) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile navigation.
  const closeMenu = () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Открыть меню');
    primaryNav?.classList.remove('is-open');
  };
  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
    primaryNav.classList.toggle('is-open', !isOpen);
  });
  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (primaryNav?.classList.contains('is-open') && !primaryNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  // Reveal elements when they enter the viewport. Keep content visible if unsupported.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // FAQ accordion: one expanded answer at a time.
  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const currentItem = button.closest('.faq-item');
      const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
      document.querySelectorAll('.faq-item').forEach((item) => {
        item.classList.remove('is-open');
        item.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (shouldOpen) {
        currentItem.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Route selection shortcuts pre-fill the form and move focus to it.
  const routeSelect = document.getElementById('route-select');
  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', () => {
      if (routeSelect) routeSelect.value = link.dataset.route;
    });
  });

  // The project is a demo: validate locally and clearly state that nothing is sent.
  const form = document.getElementById('application-form');
  const contactInput = document.getElementById('contact-value');
  const successMessage = document.getElementById('form-success');

  const validateContact = () => {
    if (!contactInput) return true;
    const value = contactInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[\d\s().-]{7,20}$/;
    const valid = emailPattern.test(value) || phonePattern.test(value);
    contactInput.setCustomValidity(value && !valid ? 'Укажи корректный e-mail или номер телефона.' : '');
    contactInput.setAttribute('aria-invalid', String(Boolean(value) && !valid));
    return valid;
  };

  contactInput?.addEventListener('input', () => {
    validateContact();
    if (successMessage) successMessage.hidden = true;
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!validateContact()) {
      contactInput.reportValidity();
      return;
    }
    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    form.reset();
    contactInput?.setAttribute('aria-invalid', 'false');
  });

  // Keep all external-looking demo social controls within the page.
  document.querySelectorAll('.footer-social a').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const toast = document.getElementById('toast');
      toast.textContent = 'Социальные ссылки демонстрационные и пока не подключены.';
      toast.classList.add('is-visible');
      window.clearTimeout(toast._hideTimer);
      toast._hideTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
    });
  });
})();
