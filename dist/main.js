// v3 dist: centrado + scroll-to-top
const app = document.querySelector('#app');
const displayedImage = document.querySelector('.displayed-img');
const fullImgWrapper = document.querySelector('.full-img');
const thumbBar = document.querySelector('.thumb-bar');
const collageGrid = document.querySelector('.collage-grid');
const darkBtn = document.querySelector('button.dark');
const overlay = document.querySelector('.overlay');
const toggleViewBtn = document.querySelector('#toggleView');
const images = [
  { filename: 'pic1.jpg', alt: 'Primer plano de un ojo humano' },
  { filename: 'pic2.jpg', alt: 'Una roca que parece una ola' },
  { filename: 'pic3.jpg', alt: 'Pensamientos morados y blancos' },
  { filename: 'pic4.jpg', alt: 'Fragmento de muro de la tumba de un faraón' },
  { filename: 'pic5.jpg', alt: 'Polilla grande sobre una hoja' },
];
const baseURL = 'https://mdn.github.io/shared-assets/images/examples/learn/gallery/';
function revealTop() {
  fullImgWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function updateDisplayedImage(sourceImg) {
  displayedImage.src = sourceImg.src;
  displayedImage.alt = sourceImg.alt;
  revealTop();
}
for (const item of images) {
  const img = document.createElement('img');
  img.src = baseURL + item.filename;
  img.alt = item.alt;
  img.setAttribute('tabindex', '0');
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', `Mostrar: ${item.alt}`);
  img.addEventListener('click', (ev) => {
    const target = ev.currentTarget;
    if (target) updateDisplayedImage(target);
  });
  img.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      const target = ev.currentTarget;
      if (target) updateDisplayedImage(target);
    }
  });
  thumbBar.appendChild(img);
}
for (const item of images) {
  const img = document.createElement('img');
  img.src = baseURL + item.filename;
  img.alt = item.alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.addEventListener('click', (ev) => {
    const target = ev.currentTarget;
    if (target) {
      setView('single');
      updateDisplayedImage(target);
      app.focus();
    }
  });
  collageGrid.appendChild(img);
}
darkBtn.addEventListener('click', () => {
  const isDark = darkBtn.classList.contains('dark');
  if (isDark) {
    darkBtn.textContent = 'Lighten';
    overlay.style.background = 'rgb(0 0 0 / 0.5)';
    darkBtn.setAttribute('aria-pressed', 'true');
  } else {
    darkBtn.textContent = 'Darken';
    overlay.style.background = 'rgb(0 0 0 / 0)';
    darkBtn.setAttribute('aria-pressed', 'false');
  }
  darkBtn.classList.toggle('dark');
});
toggleViewBtn.addEventListener('click', () => {
  const current = app.getAttribute('data-view');
  const next = current === 'collage' ? 'single' : 'collage';
  setView(next);
  revealTop();
});
function setView(view) {
  app.setAttribute('data-view', view);
  toggleViewBtn.setAttribute('aria-pressed', String(view === 'collage'));
  document.querySelector('.collage-view').hidden = view !== 'collage';
}
