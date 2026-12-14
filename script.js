(() => {
  const header = document.getElementById('siteHeader');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('mainNav');
  const form = document.getElementById('appointmentForm');
  const feedback = document.getElementById('formFeedback');
  const dateInput = document.getElementById('preferredDate');

  // Set the earliest selectable appointment date to the visitor's local today.
  const localToday = new Date();
  const yyyy = localToday.getFullYear();
  const mm = String(localToday.getMonth() + 1).padStart(2, '0');
  const dd = String(localToday.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;

  document.getElementById('year').textContent = new Date().getFullYear();

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // Progressive section reveal. Content remains visible when reduced motion is requested.
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.about-image,.treatment-row,.value-item,.review-placeholder,.gallery-grid figure,.contact-block').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.textContent = '';

    if (!form.reportValidity()) {
      feedback.textContent = 'Please complete the required fields.';
      return;
    }

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.replace(/[^\d+]/g, '');
    const digits = phone.replace(/\D/g, '');
    const treatment = form.elements.treatment.value;
    const date = form.elements.date.value;
    const time = form.elements.time.value;
    const message = form.elements.message.value.trim();

    if (digits.length < 10 || digits.length > 13) {
      form.elements.phone.setCustomValidity('Enter a valid mobile number (10 to 13 digits).');
      form.elements.phone.reportValidity();
      form.elements.phone.setCustomValidity('');
      feedback.textContent = 'Please enter a valid mobile number.';
      return;
    }
    if (date < dateInput.min) {
      feedback.textContent = 'Please choose today or a future date.';
      dateInput.focus();
      return;
    }

    const whatsappMessage = [
      'Hello Smile Signature Dental Clinic,',
      '',
      'I would like to request a dental appointment.',
      '',
      `Patient Name: ${name}`,
      `Mobile Number: ${phone}`,
      `Treatment: ${treatment}`,
      `Preferred Date: ${date}`,
      `Preferred Time: ${time}`,
      '',
      'Additional Message:',
      message || 'Not provided',
      '',
      'Please let me know if this appointment slot is available.',
      '',
      'Thank you.'
    ].join('\n');

    const whatsappUrl = `https://wa.me/918111046222?text=${encodeURIComponent(whatsappMessage)}`;
    // Open WhatsApp from the submit gesture; keep a visible fallback for popup-blocking browsers.
    window.open(whatsappUrl, '_blank');

    feedback.innerHTML = '';
    const note = document.createElement('span');
    note.textContent = 'If WhatsApp did not open, ';
    const fallback = document.createElement('a');
    fallback.href = whatsappUrl;
    fallback.target = '_blank';
    fallback.rel = 'noopener noreferrer';
    fallback.textContent = 'tap here to send your request.';
    fallback.className = 'text-link';
    feedback.append(note, fallback);
    feedback.setAttribute('role', 'status');
  });
})();
