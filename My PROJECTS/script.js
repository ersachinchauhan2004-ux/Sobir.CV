/* ===================================================
   PORTFOLIO - script.js
   Features: AOS, Typed.js, Skill Bars, Form Validation,
             Navbar Scroll, Back to Top, Smooth Active Nav
=================================================== */

// ── 1. AOS INIT ──────────────────────────────────────
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
});

// ── 2. TYPED.JS (CDN loaded dynamically) ─────────────
function loadTyped() {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/typed.js@2.1.0/dist/typed.umd.js';
  script.onload = () => {
    new Typed('#typed-text', {
      strings: [
        'Beautiful UIs.',
        'Responsive Websites.',
        'Modern Web Apps.',
        'Clean Code.',
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 2000,
      loop: true,
      showCursor: false,
    });
  };
  document.head.appendChild(script);
}
loadTyped();

// ── 3. NAVBAR SCROLL EFFECT ──────────────────────────
const nav = document.getElementById('mainNav');
function handleNavScroll() {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

// ── 4. ACTIVE NAV LINK ON SCROLL ─────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
}

// Inject active-link style
const style = document.createElement('style');
style.textContent = '.nav-link.active-link { color: var(--accent) !important; }';
document.head.appendChild(style);

window.addEventListener('scroll', setActiveNavLink, { passive: true });

// ── 5. SKILL BARS ANIMATION ───────────────────────────
function animateSkillBars() {
  const bars = document.querySelectorAll('.skill-progress .progress-bar');
  bars.forEach(bar => {
    const targetWidth = bar.getAttribute('data-width') + '%';
    bar.style.width = targetWidth;
  });
}

// Use IntersectionObserver for skill bars
const skillsSection = document.getElementById('skills');
if (skillsSection) {
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars();
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  skillObserver.observe(skillsSection);
}

// ── 6. BACK TO TOP BUTTON ─────────────────────────────
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 7. SMOOTH NAVBAR LINK SCROLL ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile navbar if open
      const navCollapse = document.getElementById('navMenu');
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    }
  });
});

// ── 8. CONTACT FORM VALIDATION ────────────────────────
const contactForm = document.getElementById('contactForm');

function showError(fieldId, errorId, show) {
  const field = document.getElementById(fieldId);
  const err = document.getElementById(errorId);
  if (show) {
    field.classList.add('is-invalid');
    err.classList.add('visible');
  } else {
    field.classList.remove('is-invalid');
    err.classList.remove('visible');
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  let valid = true;

  if (!name) { showError('name', 'nameError', true); valid = false; }
  else { showError('name', 'nameError', false); }

  if (!email || !isValidEmail(email)) { showError('email', 'emailError', true); valid = false; }
  else { showError('email', 'emailError', false); }

  if (!subject) { showError('subject', 'subjectError', true); valid = false; }
  else { showError('subject', 'subjectError', false); }

  if (!message) { showError('message', 'messageError', true); valid = false; }
  else { showError('message', 'messageError', false); }

  return valid;
}

// Clear error on input
['name', 'email', 'subject', 'message'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    el.classList.remove('is-invalid');
    document.getElementById(id + 'Error').classList.remove('visible');
  });
});

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateForm()) return;

    const btnText = document.getElementById('btnText');
    const btnLoader = document.getElementById('btnLoader');
    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMsg');

    // Simulate form submission
    btnText.classList.add('d-none');
    btnLoader.classList.remove('d-none');
    submitBtn.disabled = true;

    setTimeout(() => {
      btnText.classList.remove('d-none');
      btnLoader.classList.add('d-none');
      submitBtn.disabled = false;
      successMsg.classList.remove('d-none');
      contactForm.reset();

      setTimeout(() => {
        successMsg.classList.add('d-none');
      }, 5000);
    }, 1800);
  });
}

// ── 9. COUNTER ANIMATION (ABOUT STATS) ───────────────
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + (el.dataset.suffix || '');
    }
  }, 16);
}

// ── 10. HERO PARALLAX (subtle) ────────────────────────
const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (heroBgText) {
    const scrollY = window.scrollY;
    heroBgText.style.transform = `translateY(calc(-50% + ${scrollY * 0.15}px))`;
  }
}, { passive: true });

// ── 11. PROJECT CARD TILT (subtle) ────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * 4;
    const rotY = ((x - cx) / cx) * -4;
    card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.35s cubic-bezier(0.4,0,0.2,1)';
  });
});
