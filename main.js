/* ════════════════════════════════════════════════════════════
   main.js — Navigation, scroll spy, progress bar, animations
   ════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── DOM refs ─────────────────────────────────────────────────
  const sidebar     = document.getElementById('sidebar');
  const hamburger   = document.getElementById('hamburger');
  const progressBar = document.getElementById('progressBar');
  const navLinks    = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('.section');

  // ── Mobile menu toggle ────────────────────────────────────────
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (
        sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        sidebar.classList.remove('open');
      }
    });

    // Close on nav link click (mobile)
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 900) {
          sidebar.classList.remove('open');
        }
      });
    });
  }

  // ── Progress bar ──────────────────────────────────────────────
  function updateProgress() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  }

  // ── Scroll spy — active nav link ─────────────────────────────
  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    let currentId = null;
    sections.forEach((section) => {
      const top = section.offsetTop;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-section');
      if (target === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ── Scroll-in animation using IntersectionObserver ───────────
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  } else {
    // Fallback: just make them all visible
    sections.forEach((s) => s.classList.add('visible'));
  }

  // ── Smooth scroll for nav links (ensure offset for mobile bar) ─
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = window.innerWidth < 900 ? 64 : 0;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // ── Scroll event listeners ────────────────────────────────────
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ── Keyboard navigation hint ──────────────────────────────────
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      // natural scroll — no override needed
    }
    // Press '/' to jump to sidebar (accessibility)
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      sidebar.querySelector('.nav-link')?.focus();
    }
  });

  // ── Initial call ──────────────────────────────────────────────
  updateProgress();
  updateActiveNav();

  // ── Copy formula blocks on click ─────────────────────────────
  document.querySelectorAll('.formula-body, .kr-eq, .lp-formula, .be-formula, .cc-formula, .key-formula').forEach((el) => {
    el.style.cursor = 'pointer';
    el.title = 'Click to copy';
    el.addEventListener('click', () => {
      const text = el.textContent.trim();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          const orig = el.style.outline;
          el.style.outline = '1px solid #c8a84b';
          setTimeout(() => { el.style.outline = orig; }, 600);
        });
      }
    });
  });

})();
