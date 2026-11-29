import '@fontsource-variable/lora';
import '@fontsource-variable/figtree';
import './styles/base.css';
import './styles/deck.css';
import './styles/slides.css';
import './styles/illustrations.css';

import { slides, sections } from './slides.js';

const deck = document.querySelector('#deck');
const dock = document.querySelector('.dock');
const bar = dock.querySelector('.dock__bar');
const nowEl = dock.querySelector('.dock__now');
const totalEl = dock.querySelector('.dock__total');
const sectionEl = dock.querySelector('.dock__section');
const overview = document.querySelector('.overview');
const overviewList = overview.querySelector('.overview__list');
const hint = document.querySelector('.hint');

const total = slides.length;
const pad = (n) => String(n).padStart(2, '0');

/* ---------- render ---------- */

deck.innerHTML = slides
  .map(
    (s, i) => `
  <section class="slide slide--${s.id}" data-index="${i}" data-section="${s.section}"
    aria-roledescription="diapositiva" aria-label="${i + 1} de ${total}: ${s.title}" aria-hidden="true" inert>
    <div class="slide__scroll">${s.html}</div>
  </section>`
  )
  .join('');

overviewList.innerHTML = slides
  .map(
    (s, i) => `
  <li><button class="ov" style="--i:${i * 18}" data-goto="${i + 1}" data-section="${s.section}">
    <span class="ov__n">${pad(i + 1)}</span>
    <span class="ov__t">${s.title}</span>
    <span class="ov__s">${sections[s.section]}</span>
  </button></li>`
  )
  .join('');

totalEl.textContent = pad(total);
const slideEls = [...deck.querySelectorAll('.slide')];
const video = deck.querySelector('.player__video');
const videoStart = deck.querySelector('.player__start');

/* ---------- navigation ---------- */

let current = -1;

function readHash() {
  const n = parseInt((location.hash.match(/\d+/) || [])[0], 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, 1), total) - 1 : 0;
}

function go(index, { fromHash = false } = {}) {
  index = Math.min(Math.max(index, 0), total - 1);
  if (index === current) return;
  const dir = index > current ? 'fwd' : 'back';
  deck.dataset.dir = dir;

  slideEls.forEach((el, i) => {
    const active = i === index;
    el.classList.toggle('is-active', active);
    el.classList.toggle('is-before', i < index);
    el.classList.toggle('is-after', i > index);
    el.classList.toggle('was-active', i === current);
    el.setAttribute('aria-hidden', String(!active));
    el.toggleAttribute('inert', !active);
  });

  const leaving = slideEls[current];
  if (leaving) setTimeout(() => leaving.classList.remove('was-active'), 900);

  current = index;
  const s = slides[index];
  slideEls[index].querySelector('.slide__scroll').scrollTop = 0;
  nowEl.textContent = pad(index + 1);
  sectionEl.textContent = sections[s.section];
  dock.dataset.section = s.section;
  bar.style.transform = `scaleX(${(index + 1) / total})`;
  dock.querySelector('[data-action="prev"]').disabled = index === 0;
  dock.querySelector('[data-action="next"]').disabled = index === total - 1;
  document.title = `${s.title} · Caixa Popular en el Cabañal`;

  if (video && !slideEls[index].contains(video) && !video.paused) video.pause();
  if (!fromHash) history.replaceState(null, '', `#${index + 1}`);
  if (index > 0) hint.classList.add('is-gone');
}

const next = () => go(current + 1);
const prev = () => go(current - 1);

/* ---------- overview ---------- */

let lastFocus = null;
function openOverview() {
  lastFocus = document.activeElement;
  overview.hidden = false;
  overviewList.querySelectorAll('.ov').forEach((b, i) => b.classList.toggle('is-current', i === current));
  requestAnimationFrame(() => {
    overview.classList.add('is-open');
    overviewList.querySelector('.is-current')?.focus({ preventScroll: false });
  });
}
function closeOverview() {
  overview.classList.remove('is-open');
  setTimeout(() => (overview.hidden = true), 280);
  lastFocus?.focus?.();
}

/* ---------- events ---------- */

document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-goto], [data-action]');
  if (!target) return;
  if (target.dataset.goto) {
    if (!overview.hidden) closeOverview();
    go(parseInt(target.dataset.goto, 10) - 1);
    return;
  }
  switch (target.dataset.action) {
    case 'prev': prev(); break;
    case 'next': next(); break;
    case 'overview': openOverview(); break;
    case 'overview-close': closeOverview(); break;
    case 'fullscreen': toggleFullscreen(); break;
  }
});

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
  else document.exitFullscreen?.();
}

document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (!overview.hidden) {
    if (e.key === 'Escape' || e.key.toLowerCase() === 'o') { e.preventDefault(); closeOverview(); }
    return;
  }
  const onVideo = e.target === video;
  switch (e.key) {
    case 'ArrowRight': case 'PageDown':
      if (onVideo) return; e.preventDefault(); next(); break;
    case 'ArrowLeft': case 'PageUp':
      if (onVideo) return; e.preventDefault(); prev(); break;
    case ' ':
      if (onVideo || e.target.closest('button')) return; e.preventDefault(); e.shiftKey ? prev() : next(); break;
    case 'Home': e.preventDefault(); go(0); break;
    case 'End': e.preventDefault(); go(total - 1); break;
    case 'o': case 'O': case 'Escape': if (e.key !== 'Escape') { e.preventDefault(); openOverview(); } break;
    case 'f': case 'F': toggleFullscreen(); break;
  }
});

// Swipe left/right on touch screens; vertical drags still scroll a tall slide.
let touch = null;
deck.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1 || e.target.closest('video')) { touch = null; return; }
  touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
}, { passive: true });
deck.addEventListener('touchend', (e) => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.x;
  const dy = e.changedTouches[0].clientY - touch.y;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - touch.t < 700) {
    dx < 0 ? next() : prev();
  }
  touch = null;
}, { passive: true });

window.addEventListener('hashchange', () => go(readHash(), { fromHash: true }));

/* ---------- video ---------- */

if (video && videoStart) {
  const frame = video.closest('.player__frame');
  videoStart.addEventListener('click', () => {
    video.controls = true;
    video.play().catch(() => {});
    video.focus({ preventScroll: true });
  });
  video.addEventListener('play', () => frame.classList.add('is-playing', 'has-started'));
  video.addEventListener('pause', () => frame.classList.remove('is-playing'));
  video.addEventListener('ended', () => frame.classList.remove('is-playing'));
}

/* ---------- start ---------- */

go(readHash(), { fromHash: true });
requestAnimationFrame(() => document.body.classList.add('is-ready'));
