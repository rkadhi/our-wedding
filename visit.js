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

  function source() {
    if (!document.referrer) return 'Direct or unknown';
    let host;
    try { host = new URL(document.referrer).hostname.toLowerCase(); }
    catch { return 'Direct or unknown'; }
    if (host === location.hostname) return 'Direct or unknown';
    const sites = [['instagram.com','Instagram'],['facebook.com','Facebook'],['fb.com','Facebook'],
      ['whatsapp.com','WhatsApp'],['wa.me','WhatsApp'],['youtube.com','YouTube'],['youtu.be','YouTube']];
    for (const [domain, name] of sites) {
      if (host === domain || host.endsWith('.' + domain)) return name;
    }
    if (/^(?:www\.)?google\.(?:com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(host)) return 'Google';
    return 'Other website';
  }

  async function count() {
    let model = '';
    const hints = navigator.userAgentData;
    if (hints?.platform === 'Android' && typeof hints.getHighEntropyValues === 'function') {
      // Only request the model; send one visit even if the browser withholds it or is slow.
      let timeout;
      try {
        const result = await Promise.race([
          hints.getHighEntropyValues(['model']),
          new Promise(resolve => { timeout = setTimeout(resolve, 200); })
        ]);
        if (typeof result?.model === 'string' && result.model.length <= 48) model = result.model;
      } catch {} finally { clearTimeout(timeout); }
    }
    const endpoint = 'https://raahi-invitation-checkin.workspace-451972.chatgpt.site/visit/';
    fetch(endpoint + encodeURIComponent(browser) + '/' + device, {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
      keepalive: true, redirect: 'error', body: JSON.stringify({model, source: source()})
    }).catch(() => {});
  }

  if (document.prerendering) document.addEventListener('prerenderingchange', count, {once: true});
  else count();
})();

