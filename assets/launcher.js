'use strict';

const helpModes = Array.from(document.querySelectorAll('[data-input]'));
const otherMode = document.querySelector('.other-mode');
const launch = document.querySelector('.launch');
const preferred = window.tr2Touch ? 'touch' : 'keyboard';
document.querySelector('[data-dialog="controls"] use').setAttribute('href', '#' + preferred);
if (new URLSearchParams(location.search).has('touch')) launch.href = 'play/?touch=' + Number(window.tr2Touch);
function showControls(mode) {
  for (const button of helpModes) {
    const active = button.dataset.input === mode;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
  otherMode.hidden = mode === preferred;
  otherMode.href = 'play/?touch=' + Number(mode === 'touch');
  otherMode.textContent = mode === 'touch' ? 'Hrať s dotykovým ovládaním' : 'Hrať s klávesnicou a myšou';
}
helpModes.forEach(button => button.addEventListener('click', () => showControls(button.dataset.input)));
showControls(preferred);

const gallery = document.querySelector('#gallery');
const slides = Array.from(document.querySelectorAll('[data-shot]'));
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const slide = slides[current];
  const img = document.querySelector('#shot');
  img.src = 'assets/' + slide.dataset.shot + '.webp';
  img.alt = slide.querySelector('img').alt;
  document.querySelector('#caption').textContent = img.alt;
  document.querySelector('#counter').textContent = (current + 1) + ' / ' + slides.length;
}

for (const opener of document.querySelectorAll('[data-dialog]')) {
  opener.addEventListener('click', () => document.getElementById(opener.dataset.dialog).showModal());
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

slides.forEach((opener, index) => {
  opener.addEventListener('click', () => {
    showSlide(index);
    gallery.showModal();
  });
});
document.querySelector('#prev').addEventListener('click', () => showSlide(current - 1));
document.querySelector('#forward').addEventListener('click', () => showSlide(current + 1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
});

let swipe;
gallery.addEventListener('touchstart', event => {
  swipe = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
gallery.addEventListener('touchend', event => {
  if (!swipe) return;
  const dx = event.changedTouches[0].clientX - swipe.clientX;
  const dy = event.changedTouches[0].clientY - swipe.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) showSlide(current - Math.sign(dx));
  swipe = null;
}, {passive:true});
