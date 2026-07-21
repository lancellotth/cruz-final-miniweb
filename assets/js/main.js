(function () {
  'use strict';

  const config = window.SITE_CONFIG || {};

  function applySiteConfig() {
    document.querySelectorAll('[data-church-name]').forEach((element) => {
      element.textContent = config.churchName || 'Local Apostolic Church';
    });

    document.querySelectorAll('[data-short-name]').forEach((element) => {
      element.textContent = config.shortName || 'Local Church';
    });

    document.querySelectorAll('[data-church-email]').forEach((element) => {
      const email = config.email || 'church@example.com';
      element.textContent = email;
      if (element.tagName === 'A') {
        element.href = `mailto:${email}`;
      }
    });

    document.querySelectorAll('[data-church-phone]').forEach((element) => {
      const phone = config.phone || '+63 900 000 0000';
      element.textContent = phone;
      if (element.tagName === 'A') {
        element.href = `tel:${phone.replace(/[^+\d]/g, '')}`;
      }
    });

    document.querySelectorAll('[data-church-address]').forEach((element) => {
      element.textContent = config.address || 'Your Church Address, Philippines';
    });

    document.querySelectorAll('[data-service-sunday]').forEach((element) => {
      element.textContent = config.serviceSunday || 'Sunday Worship - 9:00 AM';
    });

    document.querySelectorAll('[data-service-midweek]').forEach((element) => {
      element.textContent = config.serviceMidweek || 'Midweek Prayer - 6:30 PM';
    });
  }

  function setupMobileNavigation() {
    const toggle = document.querySelector('[data-nav-toggle]');
    const nav = document.querySelector('[data-site-nav]');

    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  function setupGreeting() {
    const greeting = document.querySelector('[data-greeting]');
    if (!greeting) return;

    const now = new Date();
    const hour = now.getHours();
    let salutation = 'Welcome';

    if (hour < 12) salutation = 'Good morning';
    else if (hour < 18) salutation = 'Good afternoon';
    else salutation = 'Good evening';

    const formattedDate = new Intl.DateTimeFormat('en-PH', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(now);

    greeting.textContent = `${salutation}. Today is ${formattedDate}.`;
  }

  function setCurrentYear() {
    document.querySelectorAll('[data-current-year]').forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  applySiteConfig();
  setupMobileNavigation();
  setupGreeting();
  setCurrentYear();
})();
