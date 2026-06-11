const body = document.body;
const themeToggle = document.getElementById('theme-toggle');
const mobileToggle = document.getElementById('mobile-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileOverlay = document.getElementById('mobile-overlay');
const scrollTopButton = document.getElementById('scroll-top');
const scrollProgress = document.getElementById('scroll-progress');
const socialLinksContainers = document.querySelectorAll('#social-links');
const copyrightText = document.getElementById('copyright');
const revealElements = document.querySelectorAll('.reveal');
const skillFills = document.querySelectorAll('.skill-fill');
const testimonialCards = document.querySelectorAll('.testimonial-card');

function setThemeIcon() {
  if (!themeToggle) return;
  if (body.classList.contains('light-mode')) {
    themeToggle.textContent = '🌙';
    themeToggle.title = 'Switch to dark mode';
  } else {
    themeToggle.textContent = '☀️';
    themeToggle.title = 'Switch to light mode';
  }
}

function toggleDarkMode() {
  body.classList.toggle('light-mode');
  const activeTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
  localStorage.setItem('theme', activeTheme);
  setThemeIcon();
}

function loadTheme() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'light') {
    body.classList.add('light-mode');
  } else {
    body.classList.remove('light-mode');
  }
  setThemeIcon();
}

function openMenu() {
  if (!mobileNav || !mobileOverlay) return;
  mobileNav.classList.add('open');
  mobileOverlay.classList.add('active');
  body.classList.add('no-scroll');
}

function closeMenu() {
  if (!mobileNav || !mobileOverlay) return;
  mobileNav.classList.remove('open');
  mobileOverlay.classList.remove('active');
  body.classList.remove('no-scroll');
}

function toggleMenu() {
  if (!mobileNav) return;
  return mobileNav.classList.contains('open') ? closeMenu() : openMenu();
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
  const formControl = input.parentElement;
  const errorMessage = formControl.querySelector('.error-message');
  formControl.classList.add('error');
  if (errorMessage) {
    errorMessage.textContent = message;
  }
}

function clearError(input) {
  const formControl = input.parentElement;
  const errorMessage = formControl.querySelector('.error-message');
  formControl.classList.remove('error');
  if (errorMessage) {
    errorMessage.textContent = '';
  }
}

function validateField(input) {
  const value = input.value.trim();
  if (!value) {
    showError(input, 'This field is required.');
    return false;
  }
  if (input.type === 'email' && !validateEmail(value)) {
    showError(input, 'Please enter a valid email address.');
    return false;
  }
  if (input.name === 'message' && value.length < 20) {
    showError(input, 'Message must be at least 20 characters.');
    return false;
  }
  clearError(input);
  return true;
}

function updateFieldState(input) {
  const formControl = input.parentElement;
  if (!formControl) return;
  if (input.value.trim() !== '' || document.activeElement === input) {
    formControl.classList.add('filled');
  } else {
    formControl.classList.remove('filled');
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const inputs = form.querySelectorAll('input, textarea');
  const allValid = Array.from(inputs).every((input) => validateField(input));
  if (!allValid) {
    return;
  }
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="spinner"></span>Sending...';
  }
  setTimeout(() => {
    form.innerHTML = `
      <div class="success-card">
        <div class="success-icon">✔</div>
        <h3>Message delivered</h3>
        <p>Thank you for contacting Querycubix. We will reply within 24 hours.</p>
        <a href="index.html" class="btn btn-secondary">Return to Home</a>
      </div>
    `;
  }, 1200);
}

function attachFormValidation() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  const formInputs = contactForm.querySelectorAll('input, textarea');
  contactForm.addEventListener('submit', handleFormSubmit);
  formInputs.forEach((input) => {
    updateFieldState(input);
    input.addEventListener('input', () => {
      validateField(input);
      updateFieldState(input);
    });
    input.addEventListener('focus', () => updateFieldState(input));
    input.addEventListener('blur', () => updateFieldState(input));
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setHeaderState() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 20);
}

function setScrollProgress() {
  if (!scrollProgress) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

function setScrollButtonVisibility() {
  if (!scrollTopButton) return;
  scrollTopButton.classList.toggle('visible', window.scrollY > 320);
}

function handleScroll() {
  setHeaderState();
  setScrollProgress();
  setScrollButtonVisibility();
}

function createSocialLinks() {
  if (!socialLinksContainers) return;
  socialLinksContainers.forEach((container) => {
    container.innerHTML = `
      <a href="https://twitter.com" class="social-link" target="_blank" rel="noreferrer noopener" aria-label="Twitter">T</a>
      <a href="https://linkedin.com" class="social-link" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">L</a>
      <a href="https://facebook.com" class="social-link" target="_blank" rel="noreferrer noopener" aria-label="Facebook">F</a>
    `;
  });
}

function setFooterYear() {
  if (!copyrightText) return;
  const year = new Date().getFullYear();
  copyrightText.innerHTML = `&copy; ${year} Querycubix Softworks. All rights reserved.`;
}

function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  const rect = button.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - radius}px`;
  circle.style.top = `${event.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');
  button.appendChild(circle);
  setTimeout(() => {
    circle.remove();
  }, 600);
}

function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach((button) => {
    button.addEventListener('click', createRipple);
  });
}

function handleAccordion() {
  const toggles = document.querySelectorAll('.accordion-toggle');
  toggles.forEach((toggle) => {
    const panel = toggle.nextElementSibling;
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      if (!panel) return;
      if (isOpen) {
        panel.style.maxHeight = '0';
        toggle.parentElement.classList.remove('open');
      } else {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        toggle.parentElement.classList.add('open');
      }
    });
  });
}

function initTestimonialsTilt() {
  testimonialCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${y * 6}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(700px) rotateX(0) rotateY(0)';
    });
  });
}

function initObserver() {
  const options = { threshold: 0.18 };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      if (entry.target.classList.contains('skill-fill')) {
        entry.target.style.width = `${entry.target.dataset.fill}%`;
      }
      obs.unobserve(entry.target);
    });
  }, options);

  revealElements.forEach((element) => observer.observe(element));
  skillFills.forEach((fill) => observer.observe(fill));
}

function initNavigation() {
  if (themeToggle) themeToggle.addEventListener('click', toggleDarkMode);
  if (mobileToggle) mobileToggle.addEventListener('click', toggleMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
  if (mobileNav) {
    const links = mobileNav.querySelectorAll('a');
    links.forEach((link) => link.addEventListener('click', closeMenu));
  }
}

function init() {
  loadTheme();
  initNavigation();
  attachFormValidation();
  createSocialLinks();
  setFooterYear();
  initButtonRipples();
  handleAccordion();
  initTestimonialsTilt();
  initObserver();
  handleScroll();
  if (scrollTopButton) scrollTopButton.addEventListener('click', scrollToTop);
  window.addEventListener('scroll', handleScroll);
}

document.addEventListener('DOMContentLoaded', init);
