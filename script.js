// Nav border on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10));

// Lightbox for images and videos
const box = document.getElementById('lightbox');
const content = box.querySelector('.lightbox-content');

function openLightbox(el) {
  content.innerHTML = '';
  content.appendChild(el);
  box.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  box.hidden = true;
  content.innerHTML = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('img[data-zoom]').forEach(img => {
  img.addEventListener('click', () => {
    const big = document.createElement('img');
    big.src = img.src;
    big.alt = img.alt;
    openLightbox(big);
  });
});

document.querySelectorAll('[data-video]').forEach(btn => {
  btn.addEventListener('click', () => {
    const video = document.createElement('video');
    video.src = btn.dataset.video;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    openLightbox(video);
  });
});

box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('close')) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) closeLightbox(); });

// Reveal sections on scroll
const items = document.querySelectorAll('.project, .mini, .steps li, .contact-card, .stat');
items.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
items.forEach(el => io.observe(el));
