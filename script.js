/* ════════════════════════════════════════════════
   PORTFOLIO – MAI ĐỨC CƯỜNG – script.js
   ════════════════════════════════════════════════ */
'use strict';

/* ── Selectors ── */
const navbar    = document.getElementById('navbar');
const navLinks  = document.querySelectorAll('.nav-link');
const pages     = document.querySelectorAll('.page');
const hamburger = document.getElementById('hamburger');
const navLinksEl= document.getElementById('nav-links');

/* ══════════════════════════════════════
   SPA PAGE NAVIGATION
══════════════════════════════════════ */
function showPage(pageId) {
  // Hide all pages
  pages.forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById(pageId);
  if (target) target.classList.add('active');

  // Update nav active state
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close hamburger menu on mobile
  navLinksEl.classList.remove('open');

  // Trigger skill bar animations if on summary page
  if (pageId === 'summary') {
    setTimeout(animateSkillBars, 400);
  }
}

// Wire up nav links
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.dataset.page;
    if (page) showPage(page);
  });
});

// Wire up anchor links (buttons that navigate via href="#pageid")
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = anchor.getAttribute('href').replace('#', '');
    const page = document.getElementById(target);
    if (page && page.classList.contains('page')) {
      e.preventDefault();
      showPage(target);
    }
  });
});

/* ══════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════ */
hamburger.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});

/* ══════════════════════════════════════
   NAVBAR SCROLL EFFECT
══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ══════════════════════════════════════
   SKILL BAR ANIMATION
══════════════════════════════════════ */
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    // Reset and re-trigger animation
    bar.style.animation = 'none';
    bar.offsetHeight; // reflow
    bar.style.animation = '';
  });
}

/* ══════════════════════════════════════
   INTERSECTION OBSERVER – CARD REVEAL
══════════════════════════════════════ */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

function initRevealObserver() {
  const revealTargets = document.querySelectorAll(
    '.info-card, .goal-block, .purpose-card, ' +
    '.project-card, .exp-card, .eval-card, ' +
    '.takeaway, .stat'
  );
  revealTargets.forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(24px)';
    el.style.transition = `opacity .5s ease ${i * 0.07}s, transform .5s ease ${i * 0.07}s`;
    revealObserver.observe(el);
  });
}

/* ══════════════════════════════════════
   TYPEWRITER EFFECT ON HERO NAME
══════════════════════════════════════ */
function initTypewriter() {
  const heroName = document.querySelector('.hero-name');
  if (!heroName) return;

  const text = heroName.textContent;
  heroName.textContent = '';
  heroName.style.minHeight = '1em';

  let i = 0;
  const interval = setInterval(() => {
    heroName.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 60);
}

/* ══════════════════════════════════════
   PARTICLE EFFECT (subtle)
══════════════════════════════════════ */
function initParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    dot.className = 'hero-particle';
    Object.assign(dot.style, {
      position:     'absolute',
      width:        Math.random() * 4 + 1 + 'px',
      height:       Math.random() * 4 + 1 + 'px',
      borderRadius: '50%',
      background:   `hsl(${Math.random() * 60 + 220}, 80%, 70%)`,
      left:         Math.random() * 100 + '%',
      top:          Math.random() * 100 + '%',
      opacity:      Math.random() * 0.4 + 0.1,
      animation:    `particleFloat ${Math.random() * 8 + 6}s ease-in-out infinite`,
      animationDelay: Math.random() * -8 + 's',
      pointerEvents: 'none',
      zIndex:       0
    });
    hero.querySelector('.hero-bg-shapes').appendChild(dot);
  }

  // Add particle animation to CSS dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0%, 100% { transform: translate(0,0) scale(1); opacity: .15; }
      25%  { transform: translate(${randomPx()},${randomPx()}) scale(1.2); }
      50%  { transform: translate(${randomPx()},${randomPx()}) scale(.8); opacity: .35; }
      75%  { transform: translate(${randomPx()},${randomPx()}) scale(1.1); }
    }
  `;
  document.head.appendChild(style);
}
function randomPx() { return (Math.random() * 40 - 20) + 'px'; }

/* ══════════════════════════════════════
   ACTIVE NAV HIGHLIGHT ON SCROLL
══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const activePage = document.querySelector('.page.active');
  if (!activePage) return;

  const sections = activePage.querySelectorAll('.section-container, .page-hero');
}, { passive: true });

/* ══════════════════════════════════════
   PROJECT CARD TILT EFFECT
══════════════════════════════════════ */
function initCardTilt() {
  document.querySelectorAll('.project-card, .info-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = (e.clientX - rect.left) / rect.width  - 0.5;
      const y      = (e.clientY - rect.top)  / rect.height - 0.5;
      const rotX   = y * -6;
      const rotY   = x *  6;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  showPage('intro');
  initRevealObserver();
  initTypewriter();
  initParticles();

  // Delay tilt init until page is rendered
  setTimeout(initCardTilt, 300);

  console.log('%c Portfolio – Mai Đức Cường 🎓', 'color:#6366f1;font-size:14px;font-weight:bold;');
  console.log('%c Ngành: Công nghệ thông tin | Sở thích: Cầu lông 🏸', 'color:#94a3b8;font-size:12px;');
});
