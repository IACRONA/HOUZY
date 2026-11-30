// PRICES (21.11.2026, user): every Buy key opens this window over the page instead of Gumroad - three Liquid Glass
// cards: ACR LIMITER, the bundle (in the middle, the best value), HOUZY. Each card's key goes to its own Gumroad page.
// Regular prices only (Black Friday 2026 ended 27 Nov and was removed 28 Nov, user): ACR LIMITER $35, bundle $79 (anchor $104 = $35 + $69), HOUZY $69 - the same as on Gumroad.
(function () {
  // only the plugins' own Buy keys: not Become a partner (/affiliates) nor the 4 -> 5 upgrade (/houzy/HOUZY4FRIENDS)
  var keys = [].slice.call(document.querySelectorAll('.cta.buy[href$="/l/houzy"], .cta.buy[href$="/l/acr-limiter"]'));
  if (!keys.length) return;
  var ru = (document.documentElement.lang || '').slice(0, 2) === 'ru';
  var T = ru ? {
    title: 'Выберите плагин', buy: 'Купить', best: 'Выгоднее всего',
    acr: ['ACR LIMITER', 'Лимитер для каждой дорожки и шины: громкость без смены тона.', ['Клиппер ACR — импульс вместо среза', 'Лимитер T8 / T9 — бас и бочка без хруста', 'TRUE PEAK по умолчанию', 'Лёгкий: на любое число дорожек']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY на мастер, ACR LIMITER на каждую дорожку и шину.', ['Ровная компрессия мастера', 'Громко — и без потери панча и тона', 'Громкость и потолок на любой дорожке', 'Дешевле, чем по отдельности']],
    hz: ['HOUZY', 'Мастеринг-компрессор: плотный звук без смены тона микса.', ['Каждая частота сжимается отдельно — без пампинга', 'Панч и атака каждого удара остаются', 'Клиппер ACR и лимитеры T8 / T9 внутри', 'VST3, AU — Windows и macOS']],
    fresh: 'Новый плагин · версия 1.0',
    sub: 'Подписка', life: 'Навсегда', mo: '/мес', subNote: 'Отмена в любой момент',
    subTrust: 'Все обновления · отмена в любой момент · 14 дней бесплатно · оплата через Gumroad',
    trust: 'Лицензия навсегда на 2 компьютера · 14 дней бесплатно · возврат 14 дней · оплата через Gumroad', close: 'Закрыть'
  } : {
    title: 'Choose your plugin', buy: 'Buy', best: 'Best value',
    acr: ['ACR LIMITER', 'A limiter for every track and bus: loudness that keeps the tone.', ['ACR clipper: a pulse instead of a slice', 'T8 / T9 limiter: bass and kick without grit', 'TRUE PEAK on by default', 'Light on CPU: use it on any number of tracks']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY for the master, ACR LIMITER for every track and bus.', ['Even compression on the master', 'Loud, without losing punch or tone', 'Loudness and ceiling on any track', 'Costs less than buying them separately']],
    hz: ['HOUZY', 'Mastering compressor: a dense sound that keeps the tone of your mix.', ['Every frequency compressed on its own, no pumping', 'Every hit keeps its punch and attack', 'ACR clipper and T8 / T9 limiters inside', 'VST3, AU — Windows and macOS']],
    fresh: 'New plugin · version 1.0',
    sub: 'Subscription', life: 'Lifetime', mo: '/mo', subNote: 'Cancel any time',
    subTrust: 'Every update included · cancel any time · 14 days free · secure payment on Gumroad',
    trust: 'Lifetime licence for 2 computers · 14 days free · 14-day refund · secure payment on Gumroad', close: 'Close'
  };
  var G = 'https://acronawar.gumroad.com/l/';
  // SUBSCRIPTION (user 28.11.2026): a "Subscription | Lifetime" switch over the same 3 cards, Subscription first.
  // s = monthly plan (Gumroad Membership products, see HouseComp claude/x-subscription.md), l = lifetime licence.
  var cards = [
    { t: T.acr, s: { price: '$10', href: G + 'acr-limiter-subscription' },
      l: { price: '$35', note: T.fresh, href: G + 'acr-limiter' } },   // user 28.11.2026: $35 (Gumroad's price)
    { t: T.both, best: true, s: { price: '$15', was: '$22', tag: '−32%', href: G + 'houzy-acrlimiter-subscription' },   // $22 = $10 + $12
      l: { price: '$79', was: '$104', tag: '−24%', href: G + 'houzy-acrlimiter' } },   // $104 = $35 + $69
    { t: T.hz, s: { price: '$12', href: G + 'houzy-subscription' },
      l: { price: '$69', href: G + 'houzy' } }
  ];
  function side(m, c) {   // the parts of a card that change with the switch
    var p = c[m], mo = m === 's' ? '<small>' + esc(T.mo) + '</small>' : '';
    return '<p class="pm-price m-' + m + '">' + (p.was ? '<s>' + p.was + '</s>' : '') + '<b>' + p.price + mo + '</b>' + (p.tag ? '<span class="pm-off">' + p.tag + '</span>' : '') + '</p>';
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var box = document.createElement('div');
  box.className = 'pm'; box.hidden = true; box.dataset.m = 's'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T.title);
  box.innerHTML = '<div class="pm-back"></div><div class="pm-wrap"><button class="pm-x" type="button" aria-label="' + esc(T.close) + '">×</button>' +
    '<p class="pm-title">' + esc(T.title) + '</p>' +
    '<div class="pm-mode" role="group"><button type="button" data-m="s" aria-pressed="true">' + esc(T.sub) + '</button><button type="button" data-m="l" aria-pressed="false">' + esc(T.life) + '</button></div>' +
    '<div class="pm-grid">' + cards.map(function (c) {
      return '<article class="glass pm-card' + (c.best ? ' pm-best' : '') + '">' + (c.best ? '<span class="pm-badge">' + esc(T.best) + '</span>' : '') +
        '<h3>' + esc(c.t[0]) + '</h3><p class="pm-lead">' + esc(c.t[1]) + '</p>' +
        '<div class="pm-pr">' + side('s', c) + side('l', c) + '</div>' +
        '<p class="pm-note"><span class="m-s">' + esc(T.subNote) + '</span><span class="m-l">' + esc(c.l.note || '') + '</span></p>' +   // always there: the cards' rows line up (CSS subgrid)
        '<ul>' + c.t[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="cta pm-buy m-s" href="' + c.s.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a>' +
        '<a class="cta pm-buy m-l" href="' + c.l.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a></article>';
    }).join('') + '</div><p class="pm-trust"><span class="m-s">' + esc(T.subTrust) + '</span><span class="m-l">' + esc(T.trust) + '</span></p></div>';
  [].forEach.call(box.querySelectorAll('.pm-mode button'), function (b) {
    b.addEventListener('click', function () {
      box.dataset.m = b.dataset.m;
      [].forEach.call(box.querySelectorAll('.pm-mode button'), function (x) { x.setAttribute('aria-pressed', x === b); });
    });
  });
  document.body.appendChild(box);
  var last = null;
  function open(e) { e.preventDefault(); e.stopPropagation(); last = document.activeElement; box.hidden = false; requestAnimationFrame(function () { box.classList.add('on'); }); box.querySelector('.pm-x').focus(); document.documentElement.classList.add('pm-lock'); }
  function close() { box.classList.remove('on'); document.documentElement.classList.remove('pm-lock'); setTimeout(function () { if (!box.classList.contains('on')) box.hidden = true; }, 420); if (last && last.focus) last.focus(); }
  keys.forEach(function (k) { k.addEventListener('click', open, true); });
  box.querySelector('.pm-back').addEventListener('click', close);
  box.querySelector('.pm-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
