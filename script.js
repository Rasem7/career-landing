/* ════════════════════════════════════════════
   Career Flow — script.js
   ════════════════════════════════════════════ */

/* ── NAVBAR: تأثير الظل عند التمرير ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* ── MOBILE MENU ── */
function toggleMenu() {
  const links     = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  const isOpen    = links.classList.contains('open');

  if (isOpen) {
    links.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    links.classList.add('open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden'; /* prevent scroll behind menu */
  }
}

/* Close menu when a nav link is clicked */
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    const links     = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    links.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el) => revealObserver.observe(el));

/* ── COUNTER ANIMATION ── */
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.done) {
      entry.target.dataset.done = '1';

      const target   = parseInt(entry.target.dataset.target);
      const duration = 2000; // ms
      const fps      = 60;
      const increment = target / (duration / (1000 / fps));
      let current  = 0;

      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        entry.target.textContent = Math.round(current);
        if (current >= target) clearInterval(timer);
      }, 1000 / fps);
    }
  });
}, { threshold: 0.5 });

counters.forEach((counter) => counterObserver.observe(counter));

/* ── TESTIMONIALS SLIDER ── */
(function initSlider() {
  const track         = document.getElementById('testimonialsTrack');
  const cards         = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('sliderDots');
  let currentSlide    = 0;
  let itemsPerSlide   = window.innerWidth < 900 ? 1 : 3;
  const totalSlides   = Math.ceil(cards.length / itemsPerSlide);

  /* Build dots */
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }

  function goToSlide(n) {
    currentSlide = n;
    const cardWidth = cards[0].offsetWidth + 24; // gap = 1.5rem ≈ 24px
    track.style.transform = `translateX(-${n * cardWidth * itemsPerSlide}px)`;

    document.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === n);
    });
  }

  /* Auto-play every 5 s */
  setInterval(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, 5000);
})();

/* ── FAQ ACCORDION ── */
function toggleFaq(btn) {
  const item   = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  /* Close all */
  document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));

  /* Re-open if it was closed */
  if (!isOpen) item.classList.add('open');
}

/* ── CONTACT FORM → WHATSAPP ── */
function submitOrder() {
  const name    = document.getElementById('fullName').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !phone || !service) {
    alert('Please fill in all required fields (Name, Phone, and Service).');
    return;
  }

  const text = encodeURIComponent(
    `Hello Career Flow! 👋\n\n` +
    `I'd like to request your services.\n\n` +
    `📌 *Name:* ${name}\n` +
    `📞 *Phone:* ${phone}\n` +
    `🎯 *Service:* ${service}\n` +
    `💬 *Message:* ${message || 'No additional message.'}\n\n` +
    `Looking forward to hearing from you!`
  );

  window.open(`https://wa.me/201208959943?text=${text}`, '_blank');
}