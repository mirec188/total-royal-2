'use strict';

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
