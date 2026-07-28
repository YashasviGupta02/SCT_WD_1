/* =========================================================
   AURELIS — script.js
   Handles: navbar scroll effect, mobile hamburger menu,
   active nav-link detection, scroll-reveal animations,
   and a simple contact form message.
   ========================================================= */

// ---------------------------------------------------------
// 1. GRAB THE ELEMENTS WE NEED FROM THE PAGE
// ---------------------------------------------------------
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// All the links that should highlight based on the current section
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Every <section> that has an id (home, about, services, gallery, contact)
const sections = document.querySelectorAll('section[id]');


// ---------------------------------------------------------
// 2. NAVBAR SCROLL EFFECT
// When the user scrolls down more than 40px, we add the
// ".scrolled" class to the navbar. The actual visual change
// (background, blur, shadow, height) is all done in CSS —
// JavaScript's only job here is to toggle the class.
// ---------------------------------------------------------
function handleNavbarScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Run once on load (in case the page is refreshed while scrolled down)
handleNavbarScroll();

// Run every time the user scrolls
window.addEventListener('scroll', handleNavbarScroll);


// ---------------------------------------------------------
// 3. MOBILE HAMBURGER MENU
// Clicking the hamburger toggles the mobile menu open/closed,
// and also flips the icon into an "X" shape (handled via CSS
// using the "open" class).
// ---------------------------------------------------------
hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Clicking any link inside the mobile menu should close the menu
mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});


// ---------------------------------------------------------
// 4. ACTIVE NAV LINK ON SCROLL (using IntersectionObserver)
// Instead of manually calculating scroll positions, we let
// the browser tell us which section is currently in view.
// When a section becomes "visible" in the middle of the
// screen, we mark its matching nav link as active.
// ---------------------------------------------------------
const observerOptions = {
  root: null,        // use the browser viewport
  rootMargin: '-45% 0px -45% 0px', // shrink the viewport to a thin band in the middle
  threshold: 0,
};

function setActiveLink(sectionId) {
  // Remove "active" from every link first...
  navLinks.forEach((link) => link.classList.remove('active'));
  mobileLinks.forEach((link) => link.classList.remove('active'));

  // ...then add it back only to the link(s) matching the current section
  document
    .querySelectorAll(`.nav-link[data-section="${sectionId}"], .mobile-link[data-section="${sectionId}"]`)
    .forEach((link) => link.classList.add('active'));
}

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveLink(entry.target.id);
    }
  });
}, observerOptions);

sections.forEach((section) => sectionObserver.observe(section));


// ---------------------------------------------------------
// 5. SCROLL-REVEAL (FADE-IN) ANIMATIONS
// Any element with the ".fade-in" class starts hidden (see CSS).
// Once it scrolls into view, we add ".visible" which triggers
// the CSS transition (opacity + translateY).
// ---------------------------------------------------------
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Once revealed, we don't need to watch this element anymore
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15, // trigger once 15% of the element is visible
});

fadeElements.forEach((el) => fadeObserver.observe(el));


// ---------------------------------------------------------
// 6. SIMPLE CONTACT FORM HANDLING
// This is a beginner-friendly demo: it prevents the real page
// reload, shows a friendly confirmation message, and resets
// the form. In a real project this is where you'd send the
// data to a server or email service.
// ---------------------------------------------------------
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  formNote.textContent = 'Thank you — your message has been sent!';
  contactForm.reset();

  // Clear the confirmation message after a few seconds
  setTimeout(() => {
    formNote.textContent = '';
  }, 4000);
});