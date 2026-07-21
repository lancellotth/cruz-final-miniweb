(function () {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const statusBox = document.querySelector('[data-form-status]');
  const sendLink = document.querySelector('[data-mail-link]');

  const fields = {
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    subject: form.querySelector('#subject'),
    message: form.querySelector('#message'),
    consent: form.querySelector('#consent')
  };

  function setError(field, message) {
    const error = form.querySelector(`[data-error-for="${field.id}"]`);
    field.classList.toggle('input-error', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    setError(fields.name, '');
    setError(fields.email, '');
    setError(fields.subject, '');
    setError(fields.message, '');
    setError(fields.consent, '');

    if (name.length < 2) {
      setError(fields.name, 'Please enter your full name.');
      isValid = false;
    }

    if (!validEmail(email)) {
      setError(fields.email, 'Please enter a valid email address.');
      isValid = false;
    }

    if (!subject) {
      setError(fields.subject, 'Please select a subject.');
      isValid = false;
    }

    if (message.length < 15) {
      setError(fields.message, 'Please write at least 15 characters.');
      isValid = false;
    }

    if (!fields.consent.checked) {
      setError(fields.consent, 'Please confirm that we may contact you.');
      isValid = false;
    }

    if (!isValid) {
      statusBox.classList.add('is-visible');
      statusBox.textContent = 'Please correct the highlighted fields before continuing.';
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const churchEmail = (window.SITE_CONFIG && window.SITE_CONFIG.email) || 'church@example.com';
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${form.querySelector('#phone').value.trim() || 'Not provided'}`,
      '',
      message
    ].join('\n');

    sendLink.href = `mailto:${encodeURIComponent(churchEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    sendLink.hidden = false;
    statusBox.classList.add('is-visible');
    statusBox.innerHTML = '<strong>Your message is ready.</strong> Use the button below to open your email app and send it.';
    sendLink.focus();
  });
})();
