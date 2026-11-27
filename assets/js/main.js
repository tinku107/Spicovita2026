/**
 * SPICOVITA® Official Script
 */

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function() {
      navLinks.classList.toggle('mobile-open');
      const isOpen = navLinks.classList.contains('mobile-open');
      mobileToggle.innerHTML = isOpen ? '✕' : '☰';
    });
  }

  // Contact Form Handling (For Zepto/Blinkit/Retail inquiry)
  const contactForm = document.getElementById('b2bInquiryForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Sending Inquiry...';
      btn.disabled = true;

      setTimeout(() => {
        alert('Thank you for contacting SPICOVITA! Your inquiry has been received. Our B2B & Retail Partnership team will contact you within 24 hours.');
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 1000);
    });
  }

  // Dynamic Year in Footer
  const yearElem = document.getElementById('currentYear');
  if (yearElem) {
    yearElem.textContent = new Date().getFullYear();
  }
});
