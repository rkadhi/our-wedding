(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (selector) => document.querySelector(selector);

  // A single-page invitation with an optional, keyboard-accessible gate entrance.
  // Native dialog supplies focus containment. Without JS, it stays closed.
  const entrance = $('#wedding-entrance');
  const openDoors = $('#open-doors');
  let entranceOpening = false;
  let entranceTimeout;
  let idleTimer;
  function scheduleEntrance() {
    window.clearTimeout(idleTimer);
    if (entrance.open && !entranceOpening && !document.hidden) {
      idleTimer = window.setTimeout(() => enterInvitation(), 3000);
    }
  }
  function finishEntrance() {
    window.clearTimeout(entranceTimeout);
    if (entrance.open) entrance.close();
    document.body.classList.remove('entrance-pending');
    $('#main').focus({preventScroll: true});
  }
  function enterInvitation(immediately = false) {
    window.clearTimeout(idleTimer);
    if (immediately || reducedMotion.matches) {finishEntrance(); return;}
    if (entranceOpening) return;
    entranceOpening = true;
    entrance.classList.add('is-opening');
    openDoors.setAttribute('aria-disabled', 'true');
    openDoors.setAttribute('aria-label', 'Opening the doors');
    entranceTimeout = window.setTimeout(finishEntrance, 2100);
  }
  openDoors.addEventListener('click', () => enterInvitation());
  entrance.addEventListener('cancel', event => {event.preventDefault(); enterInvitation(true);});
  entrance.addEventListener('close', () => document.body.classList.remove('entrance-pending'));
  entrance.addEventListener('transitionend', event => {
    if (event.target === entrance && event.propertyName === 'opacity' && entranceOpening) finishEntrance();
  });
  if (typeof entrance.showModal === 'function' && (!location.hash || location.hash === '#top')) {
    try {
      entrance.showModal();
      document.body.classList.add('entrance-pending');
      for (const event of ['pointerdown', 'keydown']) {
        entrance.addEventListener(event, scheduleEntrance);
      }
      document.addEventListener('visibilitychange', scheduleEntrance);
      scheduleEntrance();
    } catch {document.body.classList.remove('entrance-pending');}
  }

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

  const mobileCards = window.matchMedia('(max-width: 760px)');
  document.querySelectorAll('.function-cards').forEach(row => {
    let resumeAt = 0;
    const delayAutoplay = () => {resumeAt = Date.now() + 10000;};
    for (const event of ['pointerdown', 'pointerup', 'pointercancel', 'wheel', 'keydown']) {
      row.addEventListener(event, delayAutoplay, {passive: true});
    }

    window.setInterval(() => {
      if (!mobileCards.matches || reducedMotion.matches || document.hidden || Date.now() < resumeAt) return;
      const {top, bottom, height} = row.getBoundingClientRect();
      const visibleHeight = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
      if (visibleHeight < Math.min(height, window.innerHeight) / 2) return;

      const maxScroll = row.scrollWidth - row.clientWidth;
      if (maxScroll <= 1) return;
      const firstLeft = row.firstElementChild.getBoundingClientRect().left;
      const next = Array.from(row.children, card => Math.min(card.getBoundingClientRect().left - firstLeft, maxScroll))
        .find(left => left > row.scrollLeft + 2);
      row.scrollTo({left: next ?? 0, behavior: 'smooth'});
    }, 5000);
  });

  const revealButton = $('#reveal-date');
  const dateFields = Array.from(document.querySelectorAll('#calendar-fields input'));
  const finalDate = dateFields.map(field => field.value);
  const monthNames = 'January February March April May June July August September October November December'.split(' ');
  const wheels = [
    Array.from({length: 31}, (_, index) => String(index + 1).padStart(2, '0')),
    monthNames,
    Array.from({length: 8}, (_, index) => String(Number(finalDate[2]) - 4 + index))
  ];
  const status = $('#date-announcement');
  dateFields.forEach(field => {field.value = '—';});
  revealButton.hidden = false;
  revealButton.addEventListener('click', () => {
    if (revealButton.getAttribute('aria-disabled') === 'true') return;
    revealButton.setAttribute('aria-disabled', 'true');
    status.textContent = '';
    let tick = 0;
    function spin() {
      tick++;
      dateFields.forEach((field, index) => {
        const stop = 12 + index * 4;
        field.value = reducedMotion.matches || tick >= stop
          ? finalDate[index]
          : wheels[index][(tick * 5 + index) % wheels[index].length];
      });
      if (!reducedMotion.matches && tick < 20) {
        window.setTimeout(spin, 55 + tick * 4);
        return;
      }
      status.textContent = 'Saturday, ' + finalDate.join(' ') + '.';
      if (ceremonyCountdown.hidden) {
        ceremonyCountdown.hidden = false;
        syncCountdown();
      }
      const transferFocus = document.activeElement === revealButton;
      revealButton.hidden = true;
      if (transferFocus) status.focus({preventScroll: true});
    }
    spin();
  }, {once: true});

  const wedding = Date.parse('2027-01-16T18:30:00+05:30');
  function updateCountdown() {
    const total = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
    const values = {days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60};
    Object.entries(values).forEach(([name, value]) => {$('#count-' + name).textContent = String(value).padStart(2, '0');});
    if (!total) $('#countdown-heading').textContent = 'Our forever has begun';
  }
  const ceremonyCountdown = $('#ceremony-countdown');
  let countdownTimer;
  function syncCountdown() {
    window.clearInterval(countdownTimer);
    if (ceremonyCountdown.hidden || document.hidden) return;
    updateCountdown();
    countdownTimer = window.setInterval(updateCountdown, 1000);
  }
  document.addEventListener('visibilitychange', syncCountdown);

  // Original photographs open at their full uploaded resolution.
  const gallery = Array.from(document.querySelectorAll('.photo-link'));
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
