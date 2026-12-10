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
  function finishEntrance() {
    window.clearTimeout(entranceTimeout);
    if (entrance.open) entrance.close();
    document.body.classList.remove('entrance-pending');
    $('#main').focus({preventScroll: true});
  }
  function enterInvitation(immediately = false) {
    if (immediately || reducedMotion.matches) {finishEntrance(); return;}
    if (entranceOpening) return;
    entranceOpening = true;
    const cover = entrance.querySelector('.stationery-cover');
    const rightLeaf = cover.cloneNode(true);
    rightLeaf.inert = true;
    rightLeaf.setAttribute('aria-hidden', 'true');
    rightLeaf.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
    rightLeaf.classList.add('cover-right');
    cover.after(rightLeaf);
    entrance.classList.add('is-opening');
    openDoors.setAttribute('aria-disabled', 'true');
    openDoors.setAttribute('aria-label', 'Opening the invitation');
    entranceTimeout = window.setTimeout(finishEntrance, 1150);
  }
  entrance.querySelector('.door-hit').addEventListener('click', () => enterInvitation());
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
    const cards = Array.from(row.children);
    const markCentered = () => {
      const center = row.getBoundingClientRect().left + row.clientWidth / 2;
      const distance = card => Math.abs(card.getBoundingClientRect().left + card.getBoundingClientRect().width / 2 - center);
      const active = cards.reduce((best, card) => distance(card) < distance(best) ? card : best);
      cards.forEach(card => card.classList.toggle('is-centered', card === active));
    };
    row.addEventListener('scroll', markCentered, {passive: true});
    new ResizeObserver(markCentered).observe(row);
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
      const firstLeft = row.firstElementChild.offsetLeft;
      const next = Array.from(row.children, card => Math.min(card.offsetLeft - firstLeft, maxScroll))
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
  const calendarLink = $('#add-to-calendar');
  const calendarMonth = $('#calendar-month');
  const weddingDay = calendarMonth.querySelector('.calendar-wedding-day');
  const heart = weddingDay.querySelector('svg');
  const candidates = Array.from(calendarMonth.querySelectorAll('tbody td')).filter(cell => {
    const day = Number(cell.textContent.trim());
    return day && ![7, 8, 9, Number(finalDate[0])].includes(day);
  });
  const heartRoute = Array.from({length: 4}, () => {
    const index = Math.floor(Math.random() * candidates.length);
    return candidates.splice(index, 1)[0];
  });
  const sheet = $('#scroll-sheet');
  calendarMonth.classList.add('is-pending');
  sheet.style.height = '0px';
  sheet.inert = true;
  revealButton.hidden = false;
  let pullStart;
  revealButton.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || revealButton.disabled) return;
    pullStart = event.clientY;
    revealButton.setPointerCapture(event.pointerId);
  });
  revealButton.addEventListener('pointermove', event => {
    if (pullStart === undefined || !event.isPrimary) return;
    const distance = Math.max(0, event.clientY - pullStart);
    sheet.style.height = Math.min(distance, 80) + 'px';
    if (distance >= 54) revealButton.click();
  });
  revealButton.addEventListener('lostpointercapture', () => {
    pullStart = undefined;
    if (!revealButton.disabled) sheet.style.height = '0px';
  });
  revealButton.addEventListener('click', () => {
    pullStart = undefined;
    const transferFocus = document.activeElement === revealButton;
    revealButton.disabled = true;
    const opening = reducedMotion.matches ? Promise.resolve() : sheet.animate(
      [{height: sheet.style.height}, {height: sheet.scrollHeight + 'px'}],
      {duration: 1050, easing: 'cubic-bezier(.2,.65,.25,1)', fill: 'backwards'}
    ).finished;
    sheet.style.height = 'auto';
    status.textContent = '';
    async function turnPages(field, index) {
      const turns = 7 + index * 2;
      for (let turn = 0; turn < turns && !reducedMotion.matches; turn++) {
        if (index === 2 && turn % 3 === 0) {
          const target = heartRoute[turn / 3].getBoundingClientRect();
          const home = weddingDay.getBoundingClientRect();
          const x = target.left + target.width / 2 - home.left - home.width / 2;
          const y = target.top + target.height / 2 - home.top - home.height / 2;
          heart.style.translate = x + 'px ' + y + 'px';
          calendarMonth.classList.add('is-roaming');
        }
        field.value = wheels[index][(turn * 5 + index) % wheels[index].length];
        await field.animate([
          {transform: 'translateY(5px)', opacity: .6},
          {transform: 'translateY(0)', opacity: 1, offset: .48},
          {transform: 'translateY(-4px)', opacity: .7}
        ], {duration: 225 + turn * 6, easing: 'ease-in-out'}).finished;
      }
      field.value = finalDate[index];
    }
    Promise.all([opening, ...dateFields.map(turnPages)]).then(async () => {
      if (!reducedMotion.matches) {
        const lastPosition = getComputedStyle(heart).translate;
        await heart.animate([{translate: lastPosition}, {translate: '0px 0px'}],
          {duration: 520, easing: 'ease-in-out'}).finished;
      }
      sheet.inert = false;
      heart.style.removeProperty('translate');
      calendarMonth.classList.remove('is-pending', 'is-roaming');
      calendarMonth.classList.add('is-revealed');
      calendarMonth.removeAttribute('aria-hidden');
      status.textContent = 'Saturday, ' + finalDate.join(' ') + '.';
      revealButton.hidden = true;
      calendarLink.hidden = false;
      if (transferFocus) calendarLink.focus({preventScroll: true});
    });
  }, {once: true});

  const wedding = Date.parse('2027-01-16T18:30:00+05:30');
  function updateCountdown() {
    const total = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
    const values = {days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60};
    Object.entries(values).forEach(([name, value]) => {$('#count-' + name).textContent = String(value).padStart(2, '0');});
    if (!total) $('#countdown-heading').textContent = 'Our forever has begun';
  }
  let countdownTimer;
  function syncCountdown() {
    window.clearInterval(countdownTimer);
    if (document.hidden) return;
    updateCountdown();
    countdownTimer = window.setInterval(updateCountdown, 1000);
  }
  syncCountdown();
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
