/* ════════════════════════════════════════════
   Career Flow — script.js  (Bilingual + Responsive)
   ════════════════════════════════════════════ */

/* ══════════════════════════════════════════
   LANGUAGE SYSTEM
   ══════════════════════════════════════════ */
let currentLang = localStorage.getItem('cf-lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('cf-lang', lang);

  const html = document.getElementById('html-root');
  html.setAttribute('lang',  lang);
  html.setAttribute('dir',   lang === 'ar' ? 'rtl' : 'ltr');

  /* Toggle flag labels in the button */
  document.querySelectorAll('.lang-en').forEach(el => el.style.display = lang === 'en' ? 'inline' : 'none');
  document.querySelectorAll('.lang-ar').forEach(el => el.style.display = lang === 'ar' ? 'inline' : 'none');

  /* Update every element that has data-en / data-ar */
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (!text) return;

    /* Elements whose inner HTML may contain tags (h1 with <em>, etc.) */
    if (el.tagName === 'H1' || el.tagName === 'H2') {
      el.innerHTML = text;
    } else if (el.tagName === 'OPTION') {
      el.textContent = text;
    } else {
      el.textContent = text;
    }
  });

  /* Update placeholders */
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    const ph = el.getAttribute('data-' + lang + '-placeholder');
    if (ph) el.placeholder = ph;
  });

  /* Rebuild slider dots labels */
  document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.setAttribute('aria-label',
      lang === 'ar' ? `شريحة ${i + 1}` : `Slide ${i + 1}`
    );
  });

  /* Update WhatsApp submit alert language */
  window._cfLang = lang;
}

function toggleLang() {
  applyLanguage(currentLang === 'en' ? 'ar' : 'en');
}

/* ══════════════════════════════════════════
   NAVBAR — SCROLL SHADOW
   ══════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* ══════════════════════════════════════════
   MOBILE MENU
   ══════════════════════════════════════════ */
function toggleMenu() {
  const links     = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const isOpen    = links.classList.contains('open');

  if (isOpen) {
    links.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  } else {
    links.classList.add('open');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

/* Close menu on nav-link click */
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('hamburger').classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* Close menu on outside click */
document.addEventListener('click', (e) => {
  const links = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (
    links.classList.contains('open') &&
    !links.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    links.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  }
});

/* Hamburger animated X */
const style = document.createElement('style');
style.textContent = `
  .hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.active span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
`;
document.head.appendChild(style);

/* ══════════════════════════════════════════
   SCROLL REVEAL
   ══════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ══════════════════════════════════════════
   COUNTER ANIMATION
   ══════════════════════════════════════════ */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.done) {
      entry.target.dataset.done = '1';
      const target    = parseInt(entry.target.dataset.target);
      const duration  = 2000;
      const fps       = 60;
      const increment = target / (duration / (1000 / fps));
      let current     = 0;

      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        entry.target.textContent = Math.round(current);
        if (current >= target) clearInterval(timer);
      }, 1000 / fps);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach((c) => counterObserver.observe(c));

/* ══════════════════════════════════════════
   TESTIMONIALS SLIDER
   ══════════════════════════════════════════ */
(function initSlider() {
  const track         = document.getElementById('testimonialsTrack');
  const cards         = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('sliderDots');
  let currentSlide    = 0;
  let autoTimer       = null;

  function getItemsPerSlide() {
    return window.innerWidth < 900 ? 1 : 3;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    const total = Math.ceil(cards.length / getItemsPerSlide());
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === currentSlide ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.onclick = () => goToSlide(i);
      dotsContainer.appendChild(dot);
    }
  }

  function goToSlide(n) {
    const itemsPerSlide = getItemsPerSlide();
    const total         = Math.ceil(cards.length / itemsPerSlide);
    currentSlide = (n + total) % total;

    const gap       = 24; // 1.5rem
    const cardWidth = cards[0].offsetWidth + gap;
    const dir       = document.getElementById('html-root').getAttribute('dir');

    /* RTL: flip direction */
    const offset = currentSlide * cardWidth * itemsPerSlide;
    track.style.transform = dir === 'rtl'
      ? `translateX(${offset}px)`
      : `translateX(-${offset}px)`;

    document.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function startAutoPlay() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      const total = Math.ceil(cards.length / getItemsPerSlide());
      goToSlide((currentSlide + 1) % total);
    }, 5000);
  }

  /* Rebuild on resize */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      currentSlide = 0;
      buildDots();
      goToSlide(0);
      startAutoPlay();
    }, 200);
  });

  buildDots();
  startAutoPlay();

  /* Touch/swipe support */
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    const dir  = document.getElementById('html-root').getAttribute('dir');
    const threshold = 50;
    if (Math.abs(diff) > threshold) {
      const next = diff > 0
        ? (dir === 'rtl' ? currentSlide - 1 : currentSlide + 1)
        : (dir === 'rtl' ? currentSlide + 1 : currentSlide - 1);
      goToSlide(next);
      startAutoPlay();
    }
  }, { passive: true });
})();

/* ══════════════════════════════════════════
   FAQ ACCORDION
   ══════════════════════════════════════════ */
function toggleFaq(btn) {
  const item   = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

/* ══════════════════════════════════════════
   CONTACT FORM → WHATSAPP
   ══════════════════════════════════════════ */
function submitOrder() {
  const name    = document.getElementById('fullName').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();
  const lang    = window._cfLang || 'en';

  if (!name || !phone || !service) {
    alert(lang === 'ar'
      ? 'يرجى ملء جميع الحقول المطلوبة (الاسم، الهاتف، والخدمة).'
      : 'Please fill in all required fields (Name, Phone, and Service).'
    );
    return;
  }

  const text = lang === 'ar'
    ? encodeURIComponent(
        `مرحباً Career Flow! 👋\n\n` +
        `أود طلب خدماتكم.\n\n` +
        `📌 *الاسم:* ${name}\n` +
        `📞 *الهاتف:* ${phone}\n` +
        `🎯 *الخدمة:* ${service}\n` +
        `💬 *الرسالة:* ${message || 'لا توجد رسالة إضافية.'}\n\n` +
        `أتطلع للتواصل معكم!`
      )
    : encodeURIComponent(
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

/* ══════════════════════════════════════════
   INIT — apply saved language on load
   ══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
});