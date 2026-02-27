/* ===========================
   DIMITRA HAIR DESIGN — JS
   =========================== */

const header = document.getElementById('header');

// ── Smooth scroll with header offset (rAF-based, works on file://)
function smoothScrollTo(targetY, duration) {
  duration = duration || 700;
  const startY = window.scrollY;
  const diff = targetY - startY;
  var startTime = null;

  function ease(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var elapsed = timestamp - startTime;
    var progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    var href = link.getAttribute('href');
    if (href === '#') return;
    var target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    var headerH = header ? header.offsetHeight : 70;
    var top = target.getBoundingClientRect().top + window.scrollY - headerH;
    smoothScrollTo(top);
  });
});

// ── Header scroll effect
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile nav toggle
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');

burger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
  burger.classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.mnav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    burger.classList.remove('open');
  });
});

// ── Scroll reveal
const revealEls = document.querySelectorAll(
  '.about-grid, .service-card, .review-card, .contact-grid, .info-item, h2, .rating-summary'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Staggered delay for grid children
      const delay = entry.target.closest('.services-grid, .reviews-grid')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100
        : 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ── Booking form — set min date to today
var dateInput = document.getElementById('f-date');
if (dateInput) {
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = yyyy + '-' + mm + '-' + dd;
}

// ── Booking form submission
var bookingForm = document.getElementById('bookingForm');
var formSuccess = document.getElementById('formSuccess');

if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Basic validation
    var required = bookingForm.querySelectorAll('[required]');
    var valid = true;
    required.forEach(function(field) {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });

    if (!valid) return;

    // Show success overlay
    formSuccess.classList.add('show');
    bookingForm.style.minHeight = bookingForm.offsetHeight + 'px';
  });

  // Remove error state on input
  bookingForm.querySelectorAll('input, select').forEach(function(field) {
    field.addEventListener('input', function() {
      field.classList.remove('error');
    });
  });
}

// ── Smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--gold)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));
