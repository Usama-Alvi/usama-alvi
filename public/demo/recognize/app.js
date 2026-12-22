// Testimonial carousel (centred active slide, arrows, optional autoplay).
(() => {
  const track = document.getElementById('track');
  if (!track) return;
  const slides = [...track.children];
  let i = 1; // the design shows the "Nuura" quote in the middle
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    const s = slides[i];
    track.style.transform = `translateX(${-(s.offsetLeft + s.offsetWidth / 2)}px)`;
    slides.forEach((el, k) => el.classList.toggle('is-on', k === i));
  };
  document.getElementById('prev').addEventListener('click', () => { go(i - 1); restart(); });
  document.getElementById('next').addEventListener('click', () => { go(i + 1); restart(); });
  window.addEventListener('resize', () => go(i));
  let timer;
  const restart = () => {
    clearInterval(timer);
    if (new URLSearchParams(location.search).has('still')) return; // ?still stops autoplay (used for screenshots)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => go(i + 1), 5000);
  };
  track.style.transition = 'none';
  go(i);
  requestAnimationFrame(() => requestAnimationFrame(() => { track.style.transition = ''; }));
  restart();
})();
