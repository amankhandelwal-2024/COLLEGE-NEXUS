/* ══════════════════════════════════════
   AuraED — Main JS with GSAP
   Stack: HTML · CSS · Vanilla JS · GSAP 3
══════════════════════════════════════ */

/* ── GSAP PLUGINS ── */
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ══════════════════════════════════════
   1. HEADER — scroll glass effect
══════════════════════════════════════ */
const header = document.getElementById('header');
const floatCta = document.getElementById('float-cta');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 60);
  floatCta.classList.toggle('visible', y > window.innerHeight * 0.65);
}, { passive: true });

/* ══════════════════════════════════════
   2. HAMBURGER NAV
══════════════════════════════════════ */
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');

function toggleNav() {
  nav.classList.toggle('open');
  hamburger.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
}

function closeNav() {
  nav.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', toggleNav);

/* Close nav on link click (mobile) */
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

/* Close nav when clicking the backdrop (click on nav but outside its children) */
nav.addEventListener('click', (e) => {
  if (e.target === nav) closeNav();
});

/* ══════════════════════════════════════
   3. SMOOTH ANCHOR SCROLL
══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    gsap.to(window, {
      scrollTo: { y: target, offsetY: 80 },
      duration: 0.15,
      ease: 'power2.out'
    });
  });
});

/* ══════════════════════════════════════
   4. ACTIVE NAV LINK
══════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`nav a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* ══════════════════════════════════════
   5. HERO — CINEMATIC ENTRANCE TIMELINE
══════════════════════════════════════ */
(function initHeroAnimation() {
  const tl = gsap.timeline({ delay: 0.2 });

  /* Badge */
  tl.to('.hero-badge', {
    opacity: 1, y: 0,
    duration: 0.7, ease: 'power3.out'
  });

  /* Headline — split by lines (manual word wrap trick) */
  tl.to('.hero-h1', {
    opacity: 1, y: 0,
    duration: 0.85, ease: 'power4.out',
    clipPath: 'inset(0% 0% 0% 0%)'
  }, '-=0.35');

  /* Subtext */
  tl.to('.hero-sub', {
    opacity: 1, y: 0,
    duration: 0.7, ease: 'power3.out'
  }, '-=0.45');

  /* Tagline */
  tl.to('.hero-tagline', {
    opacity: 1, y: 0,
    duration: 0.6, ease: 'power3.out'
  }, '-=0.4');

  /* CTAs */
  tl.to('.hero-ctas', {
    opacity: 1, y: 0,
    duration: 0.6, ease: 'power3.out'
  }, '-=0.35');

  /* Metrics */
  tl.to('.hero-metrics', {
    opacity: 1, y: 0,
    duration: 0.6, ease: 'power3.out'
  }, '-=0.3');

  /* Scroll hint */
  tl.to('.hero-scroll-hint', {
    opacity: 1,
    duration: 0.8, ease: 'power2.out'
  }, '-=0.1');
})();

/* Set initial states for hero elements */
gsap.set(['.hero-badge', '.hero-h1', '.hero-sub', '.hero-tagline', '.hero-ctas', '.hero-metrics'], {
  opacity: 0, y: 30
});

/* ══════════════════════════════════════
   6. ANIMATED METRIC COUNTERS
══════════════════════════════════════ */
function startCounters() {
  document.querySelectorAll('.metric-value[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count);
    const suffix = el.textContent.trim().replace(/[\d,\.]+/, ''); // grab '+' or '%' from initial text
    const obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: 2.2,
      ease: 'power2.out',
      onUpdate() {
        el.textContent = Math.round(obj.val).toLocaleString() + suffix;
      }
    });
  });
}

/* Trigger counters only when metrics row enters the viewport */
ScrollTrigger.create({
  trigger: '.hero-metrics',
  start: 'top 85%',
  once: true,
  onEnter: startCounters
});

/* ══════════════════════════════════════
   7. HERO VIDEO PARALLAX
══════════════════════════════════════ */
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  gsap.to(heroVideo, {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
}

/* ══════════════════════════════════════
   8. SCROLL REVEAL — GENERIC
   All elements with class .gsap-hidden get
   animated in when they enter the viewport.
══════════════════════════════════════ */
function revealOnScroll(selector, options = {}) {
  const els = gsap.utils.toArray(selector);
  if (!els.length) return;

  gsap.fromTo(els,
    { opacity: 0, y: options.y ?? 44 },
    {
      opacity: 1, y: 0,
      duration: options.duration ?? 0.7,
      ease: options.ease ?? 'power3.out',
      stagger: options.stagger ?? 0,
      scrollTrigger: {
        trigger: options.trigger ?? els[0].closest('section') ?? els[0],
        start: options.start ?? 'top 82%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger
      }
    }
  );
}

/* Section headers — label + title + sub */
document.querySelectorAll('section:not(#hero)').forEach(section => {
  const label = section.querySelector('.section-label');
  const title = section.querySelector('.section-title');
  const sub = section.querySelector('.section-sub');

  const els = [label, title, sub].filter(Boolean);
  if (!els.length) return;

  gsap.fromTo(els,
    { opacity: 0, y: 36 },
    {
      opacity: 1, y: 0,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.1,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    }
  );
});

/* ── PROBLEM section ── */
revealOnScroll('.problem-list li', {
  trigger: '#problem',
  start: 'top 72%',
  stagger: 0.1,
  y: 24,
  duration: 0.55
});

revealOnScroll('.problem-image-wrapper', {
  trigger: '#problem',
  start: 'top 78%',
  y: 28,
  duration: 0.6
});

/* ── APPROACH section ── */
revealOnScroll('.step, .step-connector', {
  trigger: '#approach',
  start: 'top 78%',
  stagger: 0.08,
  y: 20,
  duration: 0.5
});

revealOnScroll('.feature-card', {
  trigger: '.feature-cards',
  start: 'top 78%',
  stagger: 0.1,
  y: 28,
  duration: 0.6
});

/* ── PATHWAYS ── */
revealOnScroll('.pathway-card', {
  trigger: '#pathways',
  start: 'top 75%',
  stagger: 0.08,
  y: 38,
  duration: 0.65
});

/* ── FINDER ── */
revealOnScroll('.finder-box', {
  trigger: '#finder',
  start: 'top 80%',
  y: 40,
  duration: 0.75
});

/* ── INSTITUTIONS ── */
revealOnScroll('.inst-card', {
  trigger: '#institutions',
  start: 'top 75%',
  stagger: 0.1,
  y: 44,
  duration: 0.7
});

/* ── WHY ── */
revealOnScroll('.why-card', {
  trigger: '#why',
  start: 'top 75%',
  stagger: 0.08,
  y: 38,
  duration: 0.65
});

/* ── TESTIMONIALS ── */
revealOnScroll('.testi-card', {
  trigger: '#testimonials',
  start: 'top 75%',
  stagger: 0.12,
  y: 44,
  duration: 0.7
});

/* ── CTA ── */
revealOnScroll('#cta .section-title, #cta .section-sub, #cta .cta-btn-large', {
  trigger: '#cta',
  start: 'top 78%',
  stagger: 0.12,
  y: 36,
  duration: 0.7
});

/* ── FOOTER ── */
revealOnScroll('.footer-brand, .footer-col', {
  trigger: 'footer',
  start: 'top 88%',
  stagger: 0.1,
  y: 26,
  duration: 0.65
});

/* ══════════════════════════════════════
   9. WHY CARDS — subtle glow pulse on hover
══════════════════════════════════════ */
document.querySelectorAll('.why-card').forEach(card => {
  const icon = card.querySelector('.why-icon');
  if (!icon) return;

  card.addEventListener('mouseenter', () => {
    gsap.to(icon, { scale: 1.12, duration: 0.3, ease: 'back.out(2)' });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(icon, { scale: 1, duration: 0.3, ease: 'power2.out' });
  });
});

/* ══════════════════════════════════════
   10. PATHWAY CARDS — staggered arrow bounce
══════════════════════════════════════ */
document.querySelectorAll('.pathway-card').forEach(card => {
  const arrow = card.querySelector('.pathway-cta');
  if (!arrow) return;

  card.addEventListener('mouseenter', () => {
    gsap.fromTo(arrow, { x: 0 }, { x: 5, duration: 0.25, ease: 'power2.out', repeat: 0 });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(arrow, { x: 0, duration: 0.2, ease: 'power2.in' });
  });
});

/* ══════════════════════════════════════
   12. MODAL
══════════════════════════════════════ */
const modalOverlay = document.getElementById('modal-overlay');
const formContent = document.getElementById('modal-form-content');
const successView = document.getElementById('modal-success');
const consultForm = document.getElementById('consult-form');

window.openModal = function () {
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function () {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    formContent.style.display = '';
    successView.style.display = 'none';
    if (consultForm) consultForm.reset();
  }, 340);
};

/* Overlay background click */
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

/* Keyboard close */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
});

/* Form submit */
if (consultForm) {
  consultForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!consultForm.checkValidity()) {
      consultForm.reportValidity();
      return;
    }

    const submitBtn = consultForm.querySelector('.modal-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const formData = new FormData(consultForm);

    fetch(consultForm.action, {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => response.json())
      .then(data => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        if (data && data.success === "false" || data.success === false) {
          alert("Notice from formsubmit: " + (data.message || "Please check your email to activate the form before emails can be received."));
          return;
        }

        formContent.style.display = 'none';
        successView.style.display = 'block';

        /* Animate the success icon */
        gsap.fromTo('.success-icon',
          { scale: 0, rotate: -20 },
          { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)', delay: 0.1 }
        );
        gsap.fromTo(['.modal-success h3', '.modal-success p'],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out', delay: 0.3 }
        );
      })
      .catch(error => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        alert("Oops! There was a problem submitting your form. Please check your internet connection and try again.");
      });
  });
}

/* ══════════════════════════════════════
   14. STEP FLOW LOOP ANIMATION
══════════════════════════════════════ */
const flowSteps = gsap.utils.toArray('.step');
const flowConnectors = gsap.utils.toArray('.step-connector-fill');

if (flowSteps.length && flowConnectors.length) {
  const stepTl = gsap.timeline({ repeat: -1 });

  // Total span of 6s for the animation. We have 3 connectors to animate.
  // We'll do 1.5s per segment and a 1.5s pause at the end.
  const segmentDuration = 1.5;

  function resetFlow() {
    flowSteps.forEach(s => {
      s.classList.remove('active');
      s.querySelector('.step-icon').textContent = '';
    });
    flowConnectors.forEach(c => c.style.width = '0%');
    flowSteps[0].classList.add('active');
    flowSteps[0].querySelector('.step-icon').textContent = '✓';
  }

  // Segment 1
  stepTl.call(resetFlow);
  stepTl.to(flowConnectors[0], { width: '100%', duration: segmentDuration, ease: 'none' });
  stepTl.call(() => {
    flowSteps[1].classList.add('active');
    flowSteps[1].querySelector('.step-icon').textContent = '✓';
  });

  // Segment 2
  stepTl.to(flowConnectors[1], { width: '100%', duration: segmentDuration, ease: 'none' });
  stepTl.call(() => {
    flowSteps[2].classList.add('active');
    flowSteps[2].querySelector('.step-icon').textContent = '✓';
  });

  // Segment 3
  stepTl.to(flowConnectors[2], { width: '100%', duration: segmentDuration, ease: 'none' });
  stepTl.call(() => {
    flowSteps[3].classList.add('active');
    flowSteps[3].querySelector('.step-icon').textContent = '✓';
  });

  // Pause at the end for 1.5 seconds before looping
  stepTl.to({}, { duration: 1.5 });
}


/* ══════════════════════════════════════
   13. VIDEO FALLBACK
   If mixkit blocks the request, the
   CSS gradient background is already
   visible and handles the fallback.
══════════════════════════════════════ */
const vid = document.querySelector('.hero-video');
if (vid) {
  vid.addEventListener('error', () => {
    vid.style.display = 'none';
  }, true);

  /* If video stalls for 3s, hide it (fallback gradient shows) */
  let stallTimer;
  vid.addEventListener('stalled', () => {
    stallTimer = setTimeout(() => { vid.style.display = 'none'; }, 3000);
  });
  vid.addEventListener('playing', () => clearTimeout(stallTimer));
}
