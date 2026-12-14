(() => {
  'use strict';
  if (location.origin !== 'https://rkadhi.github.io' ||
      !['/our-wedding/', '/our-wedding/index.html'].includes(location.pathname) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const agent = navigator.userAgent || '';
  const browserRules = [
    [/SamsungBrowser\//, 'Samsung Internet'],
    [/Edg(?:e|A|iOS)?\//, 'Edge'],
    [/OPR\/|OPiOS\//, 'Opera'],
    [/Firefox\/|FxiOS\//, 'Firefox'],
    [/Chrome\/|CriOS\//, 'Chrome'],
    [/Version\/.+Safari\//, 'Safari']
  ];
  const browser = browserRules.find(([pattern]) => pattern.test(agent))?.[1] || 'Other';
  let device = 'Unknown';
  if (/iPad|Tablet/i.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1) ||
      (/Android/.test(agent) && !/Mobile/.test(agent))) device = 'Tablet';
  else if (/Mobile|iPhone|iPod/i.test(agent)) device = 'Phone';
  else if (/Windows|Macintosh|X11|CrOS|Linux/i.test(agent)) device = 'Desktop';

  function count() {
    const endpoint = 'https://raahi-invitation-checkin.workspace-451972.chatgpt.site/visit/';
    fetch(endpoint + encodeURIComponent(browser) + '/' + device, {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
      keepalive: true, redirect: 'error'
    }).catch(() => {});
  }

  if (document.prerendering) document.addEventListener('prerenderingchange', count, {once: true});
  else count();
})();
