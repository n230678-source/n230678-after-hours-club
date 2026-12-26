/*
  AFTER HOURS CLUB
  JavaScript functionality
*/

'use strict';

(() => {
  // Automatic copyright year
  const yearElement = document.querySelector(
    '[data-current-year]'
  );

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Back to top button
  const backToTopButton = document.querySelector(
    '.back-to-top'
  );

  if (backToTopButton) {
    const updateButton = () => {
      backToTopButton.classList.toggle(
        'is-visible',
        window.scrollY > 450
      );
    };

    window.addEventListener(
      'scroll',
      updateButton,
      { passive: true }
    );

    updateButton();
  }

  // Active navigation highlighting
  const navigationLinks = Array.from(
    document.querySelectorAll(
      '.main-nav a[href^="#"]'
    )
  );

  const observedSections = navigationLinks
    .map((link) => {
      const sectionId =
        link.getAttribute('href').slice(1);

      return document.getElementById(sectionId);
    })
    .filter(Boolean);

  if (
    'IntersectionObserver' in window &&
    observedSections.length > 0
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const activeId = `#${entry.target.id}`;

          navigationLinks.forEach((link) => {
            const isActive =
              link.getAttribute('href') === activeId;

            link.classList.toggle(
              'is-active',
              isActive
            );

            if (isActive) {
              link.setAttribute(
                'aria-current',
                'location'
              );
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0
      }
    );

    observedSections.forEach((section) => {
      observer.observe(section);
    });
  }

  // Lazy loading images
  document.querySelectorAll('img').forEach((image) => {
    image.decoding = 'async';

    if (!image.closest('.hero-visual')) {
      image.loading = 'lazy';
    }
  });

  // Contact form
  const CONTACT_EMAIL =
    'hello@afterhoursclub.example';

  const contactForm =
    document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener(
      'submit',
      (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);

        const name = String(
          formData.get('name') || ''
        ).trim();

        const email = String(
          formData.get('email') || ''
        ).trim();

        const message = String(
          formData.get('message') || ''
        ).trim();

        const subject =
          `After Hours Club enquiry from ${name}`;

        const body = [
          `Name: ${name}`,
          `Email: ${email}`,
          '',
          'Message:',
          message
        ].join('\n');

        const mailtoUrl =
          `mailto:${CONTACT_EMAIL}` +
          `?subject=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(body)}`;

        const formNote =
          contactForm.querySelector('.form-note');

        if (formNote) {
          formNote.textContent =
            'Opening your email app with your message…';
        }

        window.location.href = mailtoUrl;
      }
    );
  }
})();