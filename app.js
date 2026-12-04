(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (selector) => document.querySelector(selector);

  // Progressive enhancement: every photograph and invitation detail is usable without JS.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    document.body.classList.add('motion-ready');
    const reveals = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.07, rootMargin: '0px 0px -15px 0px'});
    document.querySelectorAll('.reveal').forEach(el => reveals.observe(el));
  }

  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  function closeMenu() {
    menu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
  }
  menuButton.addEventListener('click', () => {
    const opening = menu.hidden;
    menu.hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {closeMenu(); menuButton.focus();}
  });
  document.addEventListener('click', event => {
    if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  const revealButton = $('#reveal-date');
  revealButton.hidden = false;
  $('#date-announcement').textContent = 'A small surprise, just for you.';
  revealButton.addEventListener('click', () => {
    $('#date-paper').classList.add('is-revealed');
    revealButton.setAttribute('aria-expanded', 'true');
    revealButton.tabIndex = -1;
    $('#date-announcement').textContent = 'Saturday, 16 January 2027. Our forever begins.';
    window.setTimeout(() => {revealButton.hidden = true;}, reducedMotion.matches ? 0 : 1400);
  }, {once: true});

  const wedding = Date.parse('2027-01-16T18:30:00+05:30');
  function updateCountdown() {
    const total = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
    const values = {days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60};
    Object.entries(values).forEach(([name, value]) => {$('#count-' + name).textContent = String(value).padStart(2, '0');});
    if (!total) $('#countdown-heading').textContent = 'Our forever has begun';
  }
  updateCountdown();
  let countdownTimer = window.setInterval(updateCountdown, 1000);
  document.addEventListener('visibilitychange', () => {
    window.clearInterval(countdownTimer);
    if (!document.hidden) {updateCountdown(); countdownTimer = window.setInterval(updateCountdown, 1000);}
  });

  // Original photographs open at their full uploaded resolution.
  const gallery = Array.from(document.querySelectorAll('.gallery-photo'));
  const lightbox = $('#lightbox');
  const image = $('#lightbox-image');
  let photoIndex = 0;
  let previousFocus = null;
  function showPhoto(index) {
    photoIndex = (index + gallery.length) % gallery.length;
    const selected = gallery[photoIndex];
    image.src = selected.getAttribute('href');
    image.alt = selected.querySelector('img').alt;
    $('#photo-position').textContent = `${photoIndex + 1} of ${gallery.length}`;
    $('#photo-caption').textContent = selected.dataset.caption;
    image.classList.remove('photo-is-changing');
    window.requestAnimationFrame(() => image.classList.add('photo-is-changing'));
  }
  function closeLightbox() {lightbox.close();}
  if (typeof lightbox.showModal === 'function') {
    gallery.forEach((link, index) => link.addEventListener('click', event => {
      event.preventDefault();
      previousFocus = link;
      showPhoto(index);
      lightbox.showModal();
      document.body.classList.add('modal-open');
      $('#close-lightbox').focus();
    }));
    $('#close-lightbox').addEventListener('click', closeLightbox);
    $('#previous-photo').addEventListener('click', () => showPhoto(photoIndex - 1));
    $('#next-photo').addEventListener('click', () => showPhoto(photoIndex + 1));
    lightbox.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') {event.preventDefault(); showPhoto(photoIndex + 1);}
      if (event.key === 'ArrowLeft') {event.preventDefault(); showPhoto(photoIndex - 1);}
    });
    lightbox.addEventListener('close', () => {document.body.classList.remove('modal-open'); previousFocus?.focus({preventScroll: true});});
    lightbox.addEventListener('click', event => {if (event.target === $('.lightbox-image-wrap')) closeLightbox();});
    let touchStart = null;
    image.addEventListener('touchstart', event => {touchStart = event.touches[0].clientX;}, {passive: true});
    image.addEventListener('touchend', event => {
      if (touchStart === null) return;
      const change = event.changedTouches[0].clientX - touchStart;
      if (Math.abs(change) > 50) showPhoto(photoIndex + (change > 0 ? -1 : 1));
      touchStart = null;
    }, {passive: true});
  }

  // A film changes only after an explicit selection. Playback is always guest-controlled.
  const filmPlayer = $('#invitation-video');
  if (filmPlayer) {
    const filmChoices = {
      royal: {file: 'royal-romance.mp4', title: 'The full invitation', description: 'A little journey into the days we can’t wait to share with you.', download: 'Raj-Juhi-Full-Invitation.mp4'},
      short: {file: 'save-the-date.mp4', title: 'The short invitation', description: 'A small keepsake of our biggest day.', download: 'Raj-Juhi-Short-Invitation.mp4'},
      golden: {file: 'golden-evening.mp4', title: 'The golden-hour edit', description: 'Our invitation, wrapped in the warmth of evening light.', download: 'Raj-Juhi-Golden-Hour-Invitation.mp4'}
    };
    let selectedFilm = 'royal';
    const filmButtons = Array.from(document.querySelectorAll('[data-film]'));
    filmButtons.forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.film;
      const film = filmChoices[key];
      if (!film || key === selectedFilm) return;
      filmPlayer.pause();
      selectedFilm = key;
      const source = 'assets/film/' + film.file;
      filmPlayer.src = source;
      filmPlayer.load();
      filmPlayer.setAttribute('aria-label', film.title + ' — Raj and Juhi wedding film');
      $('#film-current-title').textContent = film.title;
      $('#film-description').textContent = film.description;
      $('#download-film').href = source;
      $('#download-film').download = film.download;
      $('#film-fallback').href = source;
      filmButtons.forEach(option => {
        const active = option.dataset.film === key;
        option.setAttribute('aria-pressed', String(active));
        option.querySelector('.film-selected').hidden = !active;
      });
      $('#film-selection-status').textContent = film.title + ' is selected. Press play when you’re ready.';
    }));
  }

  const venueAddress = 'King Water Park & Resort, Virpur–Junagadh Highway, Taluka Jetpur, Rajkot district, Gujarat, India';
  async function copyText(text, statusElement, successText) {
    try {
      await navigator.clipboard.writeText(text);
      statusElement.textContent = successText;
    } catch {
      statusElement.textContent = text;
    }
  }
  $('#copy-address').addEventListener('click', () => copyText(venueAddress, $('#copy-status'), 'Address copied.'));
  $('#share-invitation').addEventListener('click', async () => {
    const details = {title: 'Raj & Juhi · Our wedding', text: 'Join us on 15–16 January 2027 for our wedding celebrations.', url: 'https://rkadhi.github.io/our-wedding/'};
    if (navigator.share) {
      try {await navigator.share(details);} catch (error) {
        if (error.name !== 'AbortError') await copyText(details.url, $('#share-status'), 'Invitation link copied.');
      }
    } else await copyText(details.url, $('#share-status'), 'Invitation link copied.');
  });
})();
