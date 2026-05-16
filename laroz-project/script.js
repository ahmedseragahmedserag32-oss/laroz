/* ============================================================
   LAROZ — JavaScript
   Lenis Smooth Scroll · GSAP ScrollTrigger · Preloader · Parallax
   ============================================================ */

// ===== 0. PRELOADER =====
(function preloader() {
  const preloaderEl = document.getElementById('preloader');
  const bar = document.getElementById('preloaderBar');
  const percent = document.getElementById('preloaderPercent');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      bar.style.width = '100%';
      percent.textContent = '100%';
      gsap.to(preloaderEl, {
        duration: 0.6,
        opacity: 0,
        delay: 0.3,
        ease: 'power2.out',
        onComplete: () => preloaderEl.classList.add('hidden'),
      });
      gsap.from('.hero-badge', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
      });
      gsap.from('.hero-title .title-line', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.4,
        ease: 'power4.out',
      });
      gsap.from('.hero-sub', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.9,
        ease: 'power3.out',
      });
      gsap.from('.hero-btns .btn', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        delay: 1.1,
        ease: 'power3.out',
      });
      gsap.from('.hero-scroll', {
        opacity: 0,
        duration: 0.8,
        delay: 1.6,
        ease: 'power2.out',
      });
      return;
    }
    bar.style.width = progress + '%';
    percent.textContent = progress + '%';
  }, 120);
})();

// ===== 1. LENIS — Smooth Scrolling =====
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ===== 2. NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

lenis.on('scroll', ({ scroll }) => {
  if (scroll > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== 3. PARALLAX CUPS WITH GSAP SCROLLTRIGGER =====
const cups = document.querySelectorAll('.cup');

cups.forEach((cup) => {
  const speed = parseFloat(cup.dataset.speed) || 0.15;
  const rotate = parseFloat(cup.dataset.rotate) || 0;

  gsap.to(cup, {
    y: () => window.innerHeight * speed * 0.5,
    rotation: rotate * 2,
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2,
    },
  });
});

// ===== 4. HERO PARALLAX ON SCROLL =====
gsap.to('.hero-title', {
  y: 80,
  opacity: 0.8,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5,
  },
});

gsap.to('.hero-sub', {
  y: 50,
  opacity: 0.4,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5,
  },
});

gsap.to('.hero-badge', {
  y: -40,
  opacity: 0,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: '40% top',
    scrub: 1,
  },
});

// ===== 5. LARGE BG TEXT — Z-INDEX LAYERING BEHIND CUPS =====
document.querySelectorAll('.section-bg-text, .story-bg-text').forEach((el) => {
  gsap.fromTo(
    el,
    { x: '5%', opacity: 0 },
    {
      x: '0%',
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('.section'),
        start: 'top 85%',
        end: 'top 20%',
        scrub: 1.5,
      },
    }
  );

  gsap.to(el, {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: el.closest('.section'),
      start: 'bottom 20%',
      end: 'bottom top',
      scrub: 1.5,
    },
  });
});

// ===== 6. CATEGORY REVEAL — Staggered Slide & Fade =====
gsap.utils.toArray('.menu-section').forEach((section) => {
  const header = section.querySelector('.menu-header');
  const items = section.querySelectorAll('.menu-item');

  if (header) {
    gsap.from(header, {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  }

  if (items.length) {
    gsap.from(items, {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    });
  }
});

// ===== 7. STORY SECTION REVEAL =====
gsap.from('.story-visual', {
  scale: 0.85,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.story-section',
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
});

gsap.from('.story-text', {
  y: 60,
  opacity: 0,
  duration: 1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.story-section',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
});

// ===== 8. STAT COUNTER ANIMATION =====
const statNumbers = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach((el) => counterObserver.observe(el));

function animateCounter(el, target) {
  let current = 0;
  const increment = Math.ceil(target / 40);
  const duration = 1500;
  const stepTime = Math.floor(duration / 40);

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, stepTime);
}

// ===== 9. NAV LINK SMOOTH SCROLL =====
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      lenis.scrollTo(target, { offset: -80, duration: 1.5 });
    }
    // Close mobile menu
    document.querySelector('.nav-links').classList.remove('open');
    document.getElementById('menuToggle').classList.remove('active');
  });
});

// ===== 11. HERO BUTTON SMOOTH SCROLL =====
document.querySelector('.btn-primary')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.querySelector('#menu');
  if (target) {
    lenis.scrollTo(target, { offset: -80, duration: 1.8 });
  }
});

document.querySelector('.btn-outline')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.querySelector('#story');
  if (target) {
    lenis.scrollTo(target, { offset: -80, duration: 1.8 });
  }
});

// ===== 12. MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// ===== 13. MENU INTRO REVEAL =====
gsap.from('.menu-intro .section-label', {
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.menu-intro',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
});

gsap.from('.menu-intro .section-title', {
  y: 40,
  opacity: 0,
  duration: 0.8,
  delay: 0.15,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.menu-intro',
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
});

gsap.from('.menu-intro-text', {
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.3,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.menu-intro',
    start: 'top 72%',
    toggleActions: 'play none none reverse',
  },
});

// ===== 14. FOOTER REVEAL =====
gsap.from('.footer-grid > *', {
  y: 40,
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%',
    toggleActions: 'play none none reverse',
  },
});

// ===== 15. REFRESH SCROLLTRIGGER AFTER LENIS RESIZE =====
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

console.log('%c✦ LAROZ ✦', 'color: #F5A623; font-size: 24px; font-weight: bold;');
console.log('%cPremium Coffee Experience', 'color: #A8E6CF; font-size: 14px;');
