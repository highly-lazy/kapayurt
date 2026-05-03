/* =========== PRELOADER WITH REAL PROGRESS =========== */
(function preloader() {
  document.body.classList.add('preloading');
  const fillEl = document.getElementById('preloader-fill');
  const pctEl  = document.getElementById('preloader-pct');
  const preEl  = document.getElementById('preloader');

  // Collect all images on the page (already in DOM)
  const imgs = Array.from(document.images).filter(i => !i.complete || i.naturalWidth === 0);
  const total = imgs.length + 1; // +1 for window.load (fonts/css/etc)
  let loaded = 0;
  let displayed = 0;       // currently shown %
  let target   = 0;        // % we are easing toward

  function update() {
    target = Math.round((loaded / total) * 100);
  }

  // Smoothly animate the bar/percent toward target so it feels live
  function tick() {
    if (displayed < target) {
      displayed = Math.min(target, displayed + Math.max(1, Math.ceil((target - displayed) / 6)));
    }
    if (fillEl) fillEl.style.width = displayed + '%';
    if (pctEl)  pctEl.textContent  = displayed + '%';
    if (displayed < 100) requestAnimationFrame(tick);
    else finish();
  }

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    setTimeout(() => {
      preEl?.classList.add('done');
      document.body.classList.remove('preloading');
    }, 350);
  }

  // Hook each image
  imgs.forEach(img => {
    const onDone = () => { loaded++; update(); };
    img.addEventListener('load', onDone, { once: true });
    img.addEventListener('error', onDone, { once: true });
  });

  // Hook window.load (fires after all resources)
  window.addEventListener('load', () => { loaded++; update(); });

  // Safety net: never hang the preloader
  setTimeout(() => { loaded = total; update(); }, 6000);

  // If page has 0 images, jump straight to 100%
  if (imgs.length === 0) {
    setTimeout(() => { loaded = total; update(); }, 200);
  }

  requestAnimationFrame(tick);
})();

/* =========== LANGUAGE =========== */
const langBtns = document.querySelectorAll('.lang-btn');
const translatables = document.querySelectorAll('[data-uz], [data-ru], [data-en]');

function setLang(lang) {
  document.body.setAttribute('data-lang', lang);
  document.documentElement.lang = lang;
  langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  translatables.forEach(el => {
    const t = el.dataset[lang];
    if (t) el.textContent = t;
  });
  try { localStorage.setItem('bz-lang', lang); } catch(e) {}
}

langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
try {
  const saved = localStorage.getItem('bz-lang');
  if (saved && ['uz','ru','en'].includes(saved)) setLang(saved);
} catch(e) {}

/* =========== SIDENAV ACTIVE =========== */
const sections = document.querySelectorAll('section[id]');
const dots = document.querySelectorAll('.dot');

function updateDot() {
  const mid = window.scrollY + window.innerHeight * 0.4;
  let active = null;
  sections.forEach(s => {
    if (s.offsetTop <= mid) active = s.id;
  });
  dots.forEach(d => {
    const matches = d.getAttribute('href') === '#' + active;
    d.classList.toggle('active', matches);
  });
}
window.addEventListener('scroll', updateDot, { passive: true });
updateDot();

/* =========== SCROLL REVEAL =========== */
const revealEls = document.querySelectorAll(
  '.section-intro, .kpi-row, .phases, .features-grid, .products-grid, .video-section, .flags-grid, .bizayla-card, .carousel-section, .prod-feature, .cat-tabs'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.08 });

revealEls.forEach(el => revealObs.observe(el));

/* =========== CATEGORY TABS (UzSalt) =========== */
const catTabs = document.querySelectorAll('.cat-tab');
const catPanels = document.querySelectorAll('.cat-panel');
catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const cat = tab.dataset.cat;
    catTabs.forEach(t => t.classList.toggle('active', t === tab));
    catPanels.forEach(p => p.classList.toggle('active', p.dataset.catPanel === cat));
  });
});

/* =========== CAROUSEL =========== */
function initCarousel(carId) {
  const carousel = document.getElementById(carId);
  if (!carousel) return;
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  if (!track || slides.length === 0) return;

  const dotsContainer = document.getElementById(carId + '-dots');
  let index = 0;

  // Visible slides per "page" — based on CSS flex-basis
  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 768) return 1;
    if (w <= 1024) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, slides.length - visibleCount());
  }

  function go(to) {
    const max = maxIndex();
    index = Math.max(0, Math.min(to, max));
    const slide = slides[0];
    const slideW = slide.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const offset = index * (slideW + gap);
    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const pages = maxIndex() + 1;
    for (let i = 0; i < pages; i++) {
      const d = document.createElement('button');
      d.className = 'car-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', () => go(i));
      dotsContainer.appendChild(d);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.car-dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }

  // Buttons
  document.querySelectorAll(`.car-btn[data-car="${carId}"]`).forEach(btn => {
    btn.addEventListener('click', () => {
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      go(index + dir);
    });
  });

  // Touch / swipe
  let startX = 0, isDown = false, moved = 0;
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; isDown = true; moved = 0; }, { passive: true });
  carousel.addEventListener('touchmove',  e => { if (isDown) moved = e.touches[0].clientX - startX; }, { passive: true });
  carousel.addEventListener('touchend',   () => {
    if (!isDown) return;
    if (moved < -40) go(index + 1);
    else if (moved > 40) go(index - 1);
    isDown = false;
  });

  // Lightbox on click
  const srcs = slides.map(s => s.querySelector('img')?.src).filter(Boolean);
  slides.forEach((s, i) => {
    s.addEventListener('click', () => {
      const img = s.querySelector('img');
      if (img && img.src && !s.classList.contains('img-err')) {
        openLightbox(srcs, srcs.indexOf(img.src));
      }
    });
  });

  buildDots();
  go(0);

  let resizeT;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { buildDots(); go(Math.min(index, maxIndex())); }, 150);
  });
}

['kp-car', 'us-car', 'bh-car', 'em-car'].forEach(initCarousel);

/* =========== LIGHTBOX =========== */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');
const lbPrev = document.getElementById('lb-prev');
const lbNext = document.getElementById('lb-next');

let currentImgs = [];
let currentIdx = 0;

function openLightbox(imgs, idx) {
  if (!imgs || imgs.length === 0) return;
  currentImgs = imgs;
  currentIdx = Math.max(0, idx);
  lbImg.src = imgs[currentIdx];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.src = '';
}
function showLbImg(idx) {
  currentIdx = (idx + currentImgs.length) % currentImgs.length;
  lbImg.src = currentImgs[currentIdx];
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => showLbImg(currentIdx - 1));
lbNext.addEventListener('click', () => showLbImg(currentIdx + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showLbImg(currentIdx - 1);
  if (e.key === 'ArrowRight') showLbImg(currentIdx + 1);
});

/* =========== SMOOTH SCROLL =========== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
  });
});
