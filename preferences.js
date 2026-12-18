// Keep this preview's preferences separate from other sites on the same host.
(() => {
  const base = new URL('.', document.currentScript.src);
  const key = 'orangeKitchenCookies';
  const channelKey = 'orangeKitchen.contactMethod';
  const preference = () => document.cookie.split('; ').find(pair => pair.startsWith(key + '='))?.split('=')[1];
  const notice = document.createElement('aside');
  notice.className = 'cookie-notice';
  notice.setAttribute('aria-label', 'Настройки cookie');
  notice.innerHTML = `
    <p>Используем cookie для настроек и храним срок предложения в браузере. С вашего разрешения запомним способ связи. <a href="${base.href}privacy.html">Подробнее о данных</a></p>
    <div><button data-choice="all">Принять все</button><button data-choice="essential">Только обязательные</button></div>`;
  document.body.append(notice);
  const buttons = notice.querySelectorAll('button');
  const settings = document.querySelector('[data-cookies]');
  function showNotice() {
    const current = preference();
    for (const button of buttons) button.setAttribute('aria-pressed', button.dataset.choice === current);
    notice.hidden = false;
  }
  notice.hidden = true;
  if (!preference() && !document.body.classList.contains('privacy')) showNotice();
  settings.onclick = () => { showNotice(); buttons[0].focus(); };
  for (const button of buttons) {
    button.onclick = () => {
      const choice = button.dataset.choice;
      document.cookie = key + '=' + choice + '; Path=' + base.pathname + '; Max-Age=15552000; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '');
      if (choice === 'essential') {
        try { localStorage.setItem(channelKey, ''); } catch {}
      }
      notice.hidden = true;
    };
  }
  const channels = document.querySelector('.channels');
  if (!channels) return;
  channels.addEventListener('change', event => {
    if (preference() === 'all') {
      try { localStorage.setItem(channelKey, event.target.value); } catch {}
    }
  });
  document.querySelector('#lead').addEventListener('restore-channel', () => {
    if (preference() !== 'all') return;
    try {
      const saved = localStorage.getItem(channelKey);
      for (const radio of channels.querySelectorAll('input:enabled')) {
        if (radio.value === saved) radio.checked = true;
      }
    } catch {}
  });
})();
