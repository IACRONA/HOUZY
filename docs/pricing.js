// PRICES (21.11.2026, user): every Buy key opens this window over the page instead of Gumroad - three Liquid Glass
// cards: ACR LIMITER, the bundle (in the middle, the best value), HOUZY. Each card's key goes to its own Gumroad page.
// Regular prices only (Black Friday 2026 ended 27 Nov and was removed 28 Nov, user): ACR LIMITER $35, bundle $79 (anchor $104 = $35 + $69), HOUZY $69 - the same as on Gumroad.
(function () {
  // only the plugins' own Buy keys: not Become a partner (/affiliates) nor the 4 -> 5 upgrade (/houzy/HOUZY4FRIENDS)
  // NEW YEAR 2027 (user 14.12.2026): HOUZY $69 -> $45 with code NEWYEAR45 (Gumroad: -$24, ends 31 Dec 23:59 GMT-8 = 07:59 UTC 1 Jan).
  var NY = Date.now() < Date.UTC(2027, 0, 1, 7, 59);
  if (!NY) [].forEach.call(document.querySelectorAll('p.promo, p.sale-promo'), function (e) { e.style.display = 'none'; });
  if (!NY) [].forEach.call(document.querySelectorAll('.m-price'), function (e) { e.removeChild(e.querySelector('s')); e.querySelector('b').textContent = '$69'; });   // phone first screen: the offer is over
  var keys = [].slice.call(document.querySelectorAll('.cta.buy[href$="/l/houzy"], .cta.buy[href$="/l/acr-limiter"]'));
  if (!keys.length) return;
  var ru = (document.documentElement.lang || '').slice(0, 2) === 'ru';
  var T = ru ? {
    title: 'Выберите плагин', buy: 'Купить', best: 'Выгоднее всего',
    acr: ['ACR LIMITER', 'Лимитер для каждой дорожки и шины: громкость без смены тона.', ['Клиппер ACR — импульс вместо среза', 'Лимитер T10 — бас и бочка без хруста', 'TRUE PEAK по умолчанию', 'Лёгкий: на любое число дорожек']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY на мастер, ACR LIMITER на каждую дорожку и шину.', ['Ровная компрессия мастера', 'Громко — и без потери панча и тона', 'Превосходное качество звука', 'Дешевле, чем по отдельности']],
    hz: ['HOUZY', 'Мастеринг-компрессор: плотный звук без смены тона микса.', ['Новая технология компрессии', 'Тон каждого удара не изменяется', 'Встроенный ACR клиппер и лимитер T10', 'Каждая частота сжимается отдельно']],
    fresh: 'Новый плагин · версия 1.0', ny: 'Новый год · до 31 декабря',
    sub: 'Подписка', life: 'Навсегда', mo: '/мес', subNote: 'Отмена в любой момент',
    subTrust: 'Все обновления · отмена в любой момент · 14 дней бесплатно · оплата через Gumroad',
    agree: 'Покупая, вы принимаете <a href="/terms.html" target="_blank" rel="noopener">Условия использования и продажи</a> и <a href="/eula.html" target="_blank" rel="noopener">Лицензионное соглашение (EULA)</a>.',
    trust: 'Лицензия навсегда на 2 компьютера · 14 дней бесплатно · возврат 14 дней · оплата через Gumroad', close: 'Закрыть'
  } : {
    title: 'Choose your plugin', buy: 'Buy', best: 'Best value',
    acr: ['ACR LIMITER', 'A limiter for every track and bus: loudness that keeps the tone.', ['ACR clipper: a pulse instead of a slice', 'T10 limiter: bass and kick without grit', 'TRUE PEAK on by default', 'Light on CPU: use it on any number of tracks']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY for the master, ACR LIMITER for every track and bus.', ['Even compression on the master', 'Loud, without losing punch or tone', 'Loudness and ceiling on any track', 'Costs less than buying them separately']],
    hz: ['HOUZY', 'Mastering compressor: a dense sound that keeps the tone of your mix.', ['Every frequency compressed on its own, no pumping', 'Every hit keeps its punch and attack', 'ACR clipper and T10 limiter inside', 'VST3, AU — Windows and macOS']],
    fresh: 'New plugin · version 1.0', ny: 'New Year offer · until 31 Dec',
    sub: 'Subscription', life: 'Lifetime', mo: '/mo', subNote: 'Cancel any time',
    subTrust: 'Every update included · cancel any time · 14 days free · secure payment on Gumroad',
    agree: 'By buying you agree to the <a href="/terms.html" target="_blank" rel="noopener">Terms of Use &amp; Sale</a> and the <a href="/eula.html" target="_blank" rel="noopener">Licence Agreement (EULA)</a>.',
    trust: 'Lifetime licence for 2 computers · 14 days free · 14-day refund · secure payment on Gumroad', close: 'Close'
  };
  var G = 'https://acronawar.gumroad.com/l/';
  // SUBSCRIPTION (user 28.11.2026): a "Subscription | Lifetime" switch over the same 3 cards, Lifetime opens first (user 15.12.2026: the page shows the $45 lifetime price).
  // s = monthly plan (Gumroad Membership products, see HouseComp claude/x-subscription.md), l = lifetime licence.
  var cards = [
    { t: T.acr, s: { price: '$10', href: G + 'acr-limiter-subscription' },
      l: NY ? { price: '$20', was: '$35', tag: '−43%', note: T.ny, href: G + 'acr-limiter/NEWYEAR20' } : { price: '$35', note: T.fresh, href: G + 'acr-limiter' } },   // user 28.11.2026: $35 (Gumroad's price); NY: user 14.12.2026 $20 (code NEWYEAR20, -$15)
    { t: T.both, best: true, s: { price: '$15', was: '$22', tag: '−32%', href: G + 'houzy-acrlimiter-subscription' },   // $22 = $10 + $12
      l: NY ? { price: '$55', was: '$104', tag: '−47%', note: T.ny, href: G + 'houzy-acrlimiter/NEWYEAR55' } : { price: '$79', was: '$104', tag: '−24%', href: G + 'houzy-acrlimiter' } },   // $104 = $35 + $69; NY: user 14.12.2026 $55 (code NEWYEAR55, -$24)
    { t: T.hz, s: { price: '$12', href: G + 'houzy-subscription' },
      l: NY ? { price: '$45', was: '$69', tag: '−35%', note: T.ny, href: G + 'houzy/NEWYEAR45' } : { price: '$69', href: G + 'houzy' } }
  ];
  function side(m, c) {   // the parts of a card that change with the switch
    var p = c[m], mo = m === 's' ? '<small>' + esc(T.mo) + '</small>' : '';
    return '<p class="pm-price m-' + m + '">' + (p.was ? '<s>' + p.was + '</s>' : '') + '<b>' + p.price + mo + '</b>' + (p.tag ? '<span class="pm-off">' + p.tag + '</span>' : '') + '</p>';
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var box = document.createElement('div');
  box.className = 'pm'; box.hidden = true; box.dataset.m = 'l'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T.title);
  box.innerHTML = '<div class="pm-back"></div><div class="pm-wrap"><button class="pm-x" type="button" aria-label="' + esc(T.close) + '">×</button>' +
    '<p class="pm-title">' + esc(T.title) + '</p>' +
    '<div class="pm-mode" role="group"><i class="pm-drop" aria-hidden="true"></i><button type="button" data-m="s" aria-pressed="false">' + esc(T.sub) + '</button><button type="button" data-m="l" aria-pressed="true">' + esc(T.life) + '</button></div>' +
    '<div class="pm-grid">' + cards.map(function (c) {
      return '<article class="glass pm-card' + (c.best ? ' pm-best' : '') + '">' + (c.best ? '<span class="pm-badge">' + esc(T.best) + '</span>' : '') +
        '<h3>' + esc(c.t[0]) + '</h3><p class="pm-lead">' + esc(c.t[1]) + '</p>' +
        '<div class="pm-pr">' + side('s', c) + side('l', c) + '</div>' +
        '<p class="pm-note"><span class="m-s">' + esc(T.subNote) + '</span><span class="m-l">' + esc(c.l.note || '') + '</span></p>' +   // always there: the cards' rows line up (CSS subgrid)
        '<ul>' + c.t[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="cta pm-buy m-s" href="' + c.s.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a>' +
        '<a class="cta pm-buy m-l" href="' + c.l.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a></article>';
    }).join('') + '</div><p class="pm-trust"><span class="m-s">' + esc(T.subTrust) + '</span><span class="m-l">' + esc(T.trust) + '</span></p><p class="pm-agree">' + T.agree + '</p></div>';
  // SWITCH = A COPY OF THE PLUGIN'S HOUZY | HOUZY II (user 01.12.2026; SegmentedSwitch in HouseComp Source/PluginEditor.h):
  // two equal segments, the lit key is a drop of liquid glass drawn between two edges. On a change the edge on the side of
  // travel eases fast (plugin: 0.30 per 60 Hz tick = tau 47 ms), the trailing one slowly (0.13 = tau 120 ms), so the key
  // stretches like a drop pulled along glass and gathers on the new segment, no overshoot; stretched, it gets thinner
  // across (height x (1 - 0.28 x stretch), stretch = width in segments - 1). Time based, so any frame rate moves the same.
  var mode = box.querySelector('.pm-mode'), drop = mode.querySelector('.pm-drop');
  var L = 0, R = 0, tL = 0, tR = 0, tTop = 0, tH = 0, run = false, tick = 0;
  function place() { var b = mode.querySelector('[aria-pressed=true]'); tL = b.offsetLeft; tR = tL + b.offsetWidth; tTop = b.offsetTop; tH = b.offsetHeight; }
  function draw() {
    var w = R - L, seg = Math.max(1, tR - tL), st = Math.min(1, Math.max(0, w / seg - 1)), h = tH * (1 - 0.28 * st);
    drop.style.width = w.toFixed(1) + 'px'; drop.style.height = h.toFixed(1) + 'px';
    drop.style.transform = 'translate(' + L.toFixed(1) + 'px,' + (tTop + (tH - h) / 2).toFixed(1) + 'px)';
  }
  function frame(now) {
    var dt = tick ? Math.min(0.25, (now - tick) / 1000) : 1 / 60; tick = now;   // a slow / background frame still moves its share
    var kLead = 1 - Math.exp(-dt / 0.047), kTrail = 1 - Math.exp(-dt / 0.12);
    L += (tL - L) * (tL < L ? kLead : kTrail);   // moving left: the left edge leads
    R += (tR - R) * (tR > R ? kLead : kTrail);   // moving right: the right edge leads
    draw();
    if (Math.abs(R - tR) < 0.2 && Math.abs(L - tL) < 0.2) { R = tR; L = tL; draw(); run = false; tick = 0; return; }
    requestAnimationFrame(frame);
  }
  function go(instant) {
    place();
    if (instant) { L = tL; R = tR; draw(); drop.classList.add('on'); }
    else if (!run) { run = true; tick = 0; requestAnimationFrame(frame); }
  }
  [].forEach.call(box.querySelectorAll('.pm-mode button'), function (b) {
    b.addEventListener('click', function () {
      if (box.dataset.m === b.dataset.m) return;
      box.dataset.m = b.dataset.m;
      [].forEach.call(box.querySelectorAll('.pm-mode button'), function (x) { x.setAttribute('aria-pressed', x === b); });
      go(false);
    });
  });
  window.addEventListener('resize', function () { if (!box.hidden) go(true); });
  // HOVER (user 01.12.2026): the card comes a little forward, smoothly, and settles back on leave - the site's own
  // spring (site.js `spring`, the keys' hover). Motion's hover ignores touch, so phones never get a stuck zoom.
  var Mo = window.Motion && window.Motion.animate && window.Motion.hover ? window.Motion : null;
  var spring = { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 };
  if (Mo) Mo.hover(box.querySelectorAll('.pm-card'), function (el) {
    Mo.animate(el, { scale: 1.035, y: -4 }, spring);
    return function () { Mo.animate(el, { scale: 1, y: 0 }, spring); };
  });
  else box.classList.add('pm-css-hover');
  document.body.appendChild(box);
  var last = null;
  function open(e) { e.preventDefault(); e.stopPropagation(); last = document.activeElement; box.hidden = false; go(true); requestAnimationFrame(function () { box.classList.add('on'); }); box.querySelector('.pm-x').focus(); document.documentElement.classList.add('pm-lock'); }
  function close() { box.classList.remove('on'); document.documentElement.classList.remove('pm-lock'); setTimeout(function () { if (!box.classList.contains('on')) box.hidden = true; }, 420); if (last && last.focus) last.focus(); }
  keys.forEach(function (k) { k.addEventListener('click', open, true); });
  box.querySelector('.pm-back').addEventListener('click', close);
  box.querySelector('.pm-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
