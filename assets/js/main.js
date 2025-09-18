import { initNav } from './nav.js';
import { initFAQ } from './faq.js';

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();

  // Handle registration CSV download
  const downloadBtn = document.querySelector('.download-csv');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      window.location.href = '/downloads/sample-registration.csv';
    });
  }

  // Handle registration mailto links
  const registerLinks = document.querySelectorAll('.register-link');
  registerLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const school = link.dataset.school || 'School';
      const event = link.dataset.event || 'Event';
      const subject = `CUBS Registration — ${school} — ${event}`;
      const email = 'register@cubs.example'; // TODO: Replace with actual email
      
      link.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    });
  });
});