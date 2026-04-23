/* ── Marquee pause on hover ──────────────────── */
const marqueeTrack = document.querySelector('.marquee-track');
const marqueeWrap  = document.querySelector('.marquee-wrap');

if (marqueeTrack && marqueeWrap) {
  marqueeWrap.addEventListener('mouseenter', () => {
    marqueeTrack.classList.add('paused');
  });
  marqueeWrap.addEventListener('mouseleave', () => {
    marqueeTrack.classList.remove('paused');
  });
}


const glow = document.querySelector('.cursor-glow');
if (glow) {
  // Only enable on non-touch devices
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  } else {
    glow.style.display = 'none';
  }
}

/* ── Mobile menu ─────────────────────────────── */
const menuBtn  = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen  = document.getElementById('icon-open');
const menuIconClose = document.getElementById('icon-close');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuIconOpen.style.display  = isOpen ? 'none'  : 'block';
    menuIconClose.style.display = isOpen ? 'block' : 'none';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuIconOpen.style.display  = 'block';
      menuIconClose.style.display = 'none';
    });
  });
}

/* ── Scroll reveal ───────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── FAQ accordion ───────────────────────────── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // close all
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

    if (!isOpen) item.classList.add('open');
  });
});

/* ── Tilt cards ──────────────────────────────── */
const isTouchDevice = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

document.querySelectorAll('.project-card').forEach(card => {
  if (isTouchDevice) return;
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Navbar glass on scroll ──────────────────── */
const navEl = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navEl.classList.add('glass');
  } else {
    navEl.classList.remove('glass');
  }
}, { passive: true });

// init glass state
if (window.scrollY > 20) navEl.classList.add('glass');
else navEl.classList.remove('glass');
