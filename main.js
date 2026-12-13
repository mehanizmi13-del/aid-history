const viewer = document.querySelector('.media-viewer');
const viewerTitle = document.querySelector('#media-title');
const viewerBody = document.querySelector('.viewer-content');
const viewerClose = document.querySelector('.viewer-close');
let opener = null;

document.querySelectorAll('button[data-kind][data-key]').forEach((button) => {
  button.addEventListener('click', () => {
    const { kind, key, title } = button.dataset;
    const source = 'assets/' + key;
    const map = button.querySelector('.map-surface')?.cloneNode(true);
    const media = map?.querySelector('img') ?? document.createElement(kind === 'video' ? 'video' : 'img');
    if (!map) media.src = kind === 'video' ? source + '.mp4' : button.querySelector('img').src;
    media.loading = 'eager';
    if (kind === 'video') {
      media.controls = true;
      media.playsInline = true;
      media.preload = 'metadata';
      media.poster = source + '.webp';
      media.setAttribute('aria-label', title);
    } else {
      media.alt = title;
      if (key === 'wagons-map') media.classList.add('small-map');
    }
    viewerBody.replaceChildren(map ?? media);
    viewerTitle.textContent = title;
    opener = button;
    viewer.showModal();
    viewerClose.focus({ preventScroll: true });
    if (kind === 'video') media.play().catch(() => {});
  });
});

viewerClose.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target !== viewer) return;
  const box = viewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) viewer.close();
});
viewer.addEventListener('close', () => {
  const video = viewerBody.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  viewerBody.replaceChildren();
  opener?.focus({ preventScroll: true });
});

document.querySelectorAll('.chapter-menu a').forEach((anchor) => {
  anchor.addEventListener('click', () => { anchor.closest('details').open = false; });
});

const progress = document.querySelector('.progress-bar');
const header = document.querySelector('.site-header');
const archive = document.querySelector('#archiv');
const reading = document.querySelector('#rasskaz');
const roster = document.querySelector('#igroki');
const nav = [...document.querySelectorAll('.site-nav a')];
const partLinks = [...document.querySelectorAll('.parts a')];
const partSections = partLinks.map((link) => document.querySelector(link.hash));
let requested = false;

function setCurrent(links, hash) {
  links.forEach((link) => {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function updateNavigation() {
  requested = false;
  const limit = header.offsetHeight + 44;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const proportion = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progress.style.transform = 'scaleX(' + proportion + ')';
  const current = [reading, roster, archive].findLast((section) => section.getBoundingClientRect().top <= limit);
  setCurrent(nav, current ? '#' + current.id : '');
  const part = partSections.findLast((section) => section.getBoundingClientRect().top <= limit);
  setCurrent(partLinks, part ? '#' + part.id : '');
}

function queueUpdate() {
  if (requested) return;
  requested = true;
  requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', queueUpdate, { passive: true });
window.addEventListener('resize', queueUpdate);
document.querySelectorAll('details').forEach((details) => details.addEventListener('toggle', queueUpdate));
document.fonts.ready.then(queueUpdate);
updateNavigation();


