/* ── Particles ── */
const pc = document.getElementById('particles');
for (let i = 0; i < 45; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const sz = Math.random() * 5 + 2;
  const c = Math.random() > .5 ? '#FF4500' : '#FF8C00';
  p.style.cssText = `left:${Math.random()*100}%;width:${sz}px;height:${sz}px;animation-duration:${Math.random()*4+3}s;animation-delay:${Math.random()*6}s;background:${c};box-shadow:0 0 6px ${c};`;
  pc.appendChild(p);
}

/* ── Hero fade ── */
const hero = document.getElementById('hero');
const carouselOuter = document.getElementById('carouselOuter');
const servicesGrid  = document.getElementById('servicesGrid');
const svcCards      = document.querySelectorAll('.svc-card');
const transformCarousel = document.getElementById('transformCarousel');
const reviewsCarousel = document.getElementById('reviewsCarousel');
const trainerContainer = document.getElementById('trainerContainer');
const locationContainer = document.getElementById('locationContainer');
const quoteContent  = document.getElementById('quoteContent');

window.addEventListener('scroll', () => {
  const y = window.scrollY, vh = window.innerHeight;
  const prog = Math.min(y / (vh * 0.6), 1);
  hero.style.opacity = 1 - prog;
  hero.style.transform = `translateY(${-prog * 40}px)`;
  hero.style.pointerEvents = prog > 0.95 ? 'none' : '';

  if (carouselOuter.getBoundingClientRect().top < vh * 0.85) carouselOuter.classList.add('visible');
  if (servicesGrid.getBoundingClientRect().top < vh * 0.85) servicesGrid.classList.add('visible');
  if (transformCarousel.getBoundingClientRect().top < vh * 0.85) transformCarousel.classList.add('visible');
  if (reviewsCarousel.getBoundingClientRect().top < vh * 0.85) reviewsCarousel.classList.add('visible');
  if (trainerContainer.getBoundingClientRect().top < vh * 0.85) trainerContainer.classList.add('visible');
  if (locationContainer.getBoundingClientRect().top < vh * 0.85) locationContainer.classList.add('visible');
  if (quoteContent.getBoundingClientRect().top < vh * 0.85) quoteContent.classList.add('visible');

  // stagger service cards
  svcCards.forEach((c, i) => {
    if (c.getBoundingClientRect().top < vh * 0.92) {
      setTimeout(() => c.classList.add('visible'), i * 80);
    }
  });
});

/* ── Photos Carousel ── */
const track = document.getElementById('track');
const dots  = document.querySelectorAll('.dot');
const slides = document.querySelectorAll('.carousel-slide');
let current = 0, total = 8;
let autoTimer;

function goTo(idx) {
  current = (idx + total) % total;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d,i) => d.classList.toggle('active', i === current));

  // Handle video play/pause
  slides.forEach((slide, i) => {
    const video = slide.querySelector('video');
    if (video) {
      if (i === current) {
        video.play();
      } else {
        video.pause();
        video.currentTime = 0;
      }
    }
  });
}
document.getElementById('prevBtn').onclick = () => { goTo(current-1); reset(); };
document.getElementById('nextBtn').onclick = () => { goTo(current+1); reset(); };
dots.forEach(d => d.onclick = () => { goTo(+d.dataset.i); reset(); });
function reset() { clearInterval(autoTimer); autoTimer = setInterval(() => goTo(current+1), 8000); }
reset();

/* ── Transformations Carousel ── */
const transformTrack = document.getElementById('transformTrack');
const transformDots  = document.querySelectorAll('.transform-dot');
let transformCurrent = 0, transformTotal = 2;
let transformTimer;

function transformGoTo(idx) {
  transformCurrent = (idx + transformTotal) % transformTotal;
  transformTrack.style.transform = `translateX(-${transformCurrent * 100}%)`;
  transformDots.forEach((d,i) => d.classList.toggle('active', i === transformCurrent));
}
document.getElementById('transformPrev').onclick = () => { transformGoTo(transformCurrent-1); transformReset(); };
document.getElementById('transformNext').onclick = () => { transformGoTo(transformCurrent+1); transformReset(); };
transformDots.forEach(d => d.onclick = () => { transformGoTo(+d.dataset.i); transformReset(); });
function transformReset() { clearInterval(transformTimer); transformTimer = setInterval(() => transformGoTo(transformCurrent+1), 10000); }
transformReset();

/* ── Reviews Carousel ── */
const reviewsTrack = document.getElementById('reviewsTrack');
const reviewsDots  = document.querySelectorAll('.reviews-dot');
let reviewsCurrent = 0, reviewsTotal = 3;
let reviewsTimer;

function reviewsGoTo(idx) {
  reviewsCurrent = (idx + reviewsTotal) % reviewsTotal;
  reviewsTrack.style.transform = `translateX(-${reviewsCurrent * 100}%)`;
  reviewsDots.forEach((d,i) => d.classList.toggle('active', i === reviewsCurrent));
}
document.getElementById('reviewsPrev').onclick = () => { reviewsGoTo(reviewsCurrent-1); reviewsReset(); };
document.getElementById('reviewsNext').onclick = () => { reviewsGoTo(reviewsCurrent+1); reviewsReset(); };
reviewsDots.forEach(d => d.onclick = () => { reviewsGoTo(+d.dataset.i); reviewsReset(); });
function reviewsReset() { clearInterval(reviewsTimer); reviewsTimer = setInterval(() => reviewsGoTo(reviewsCurrent+1), 10000); }
reviewsReset();

/* ── Lightbox for Transformations ── */
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBefore = document.getElementById('lightboxBefore');
const lightboxAfter = document.getElementById('lightboxAfter');
const lightboxName = document.getElementById('lightboxName');
const lightboxBeforeKg = document.getElementById('lightboxBeforeKg');
const lightboxAfterKg = document.getElementById('lightboxAfterKg');
const lightboxResult = document.getElementById('lightboxResult');

const transformCards = document.querySelectorAll('.transform-card');

transformCards.forEach(card => {
  card.addEventListener('click', () => {
    const photos = card.querySelectorAll('.transform-photos img');
    const name = card.querySelector('.transform-name').textContent;
    const stats = card.querySelectorAll('.stat-value');
    const kgBadge = card.querySelector('.transform-kg');

    lightboxBefore.src = photos[0].src;
    lightboxAfter.src = photos[1].src;
    lightboxName.textContent = name;
    lightboxBeforeKg.textContent = stats[0].textContent + ' kg';
    lightboxAfterKg.textContent = stats[1].textContent + ' kg';
    lightboxResult.textContent = kgBadge.textContent;

    if (kgBadge.classList.contains('gain')) {
      lightboxResult.classList.add('gain');
    } else {
      lightboxResult.classList.remove('gain');
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
