// v3: centrado + scroll-to-top on click
const app = document.querySelector<HTMLDivElement>('#app')!;
const displayedImage = document.querySelector<HTMLImageElement>('.displayed-img')!;
const fullImgWrapper = document.querySelector<HTMLDivElement>('.full-img')!;
const thumbBar = document.querySelector<HTMLDivElement>('.thumb-bar')!;
const collageGrid = document.querySelector<HTMLDivElement>('.collage-grid')!;

const darkBtn = document.querySelector<HTMLButtonElement>('button.dark')!;
const overlay = document.querySelector<HTMLDivElement>('.overlay')!;
const toggleViewBtn = document.querySelector<HTMLButtonElement>('#toggleView')!;

type ImageItem = { filename: string; alt: string };
const images: ImageItem[] = [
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

function updateDisplayedImage(sourceImg: HTMLImageElement) {
  displayedImage.src = sourceImg.src;
  displayedImage.alt = sourceImg.alt;
  revealTop();
}

// Miniaturas (galería)
for (const item of images) {
  const img = document.createElement('img');
  img.src = baseURL + item.filename;
  img.alt = item.alt;
  img.setAttribute('tabindex', '0');
  img.setAttribute('role', 'button');
  img.setAttribute('aria-label', `Mostrar: ${item.alt}`);
  img.addEventListener('click', (ev) => {
    const target = ev.currentTarget as HTMLImageElement | null;
    if (target) updateDisplayedImage(target);
  });
  img.addEventListener('keydown', (ev: KeyboardEvent) => {
    if (ev.key === 'Enter') {
      const target = ev.currentTarget as HTMLImageElement | null;
      if (target) updateDisplayedImage(target);
    }
  });
  thumbBar.appendChild(img);
}

// Collage
for (const item of images) {
  const img = document.createElement('img');
  img.src = baseURL + item.filename;
  img.alt = item.alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.addEventListener('click', (ev) => {
    const target = ev.currentTarget as HTMLImageElement | null;
    if (target) {
      setView('single');
      updateDisplayedImage(target);
      app.focus();
    }
  });
  collageGrid.appendChild(img);
}

// Oscurecer/Aclarar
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

// Toggle vista
toggleViewBtn.addEventListener('click', () => {
  const current = app.getAttribute('data-view');
  const next = current === 'collage' ? 'single' : 'collage';
  setView(next);
  revealTop();
});

function setView(view: 'single' | 'collage') {
  app.setAttribute('data-view', view);
  toggleViewBtn.setAttribute('aria-pressed', String(view === 'collage'));
  (document.querySelector('.collage-view') as HTMLElement).hidden = view !== 'collage';
}
