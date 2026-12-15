// HOUZY site: the video player - Plyr 3.7.8 (MIT, /vendor/plyr). Its icons and blank video default to cdn.plyr.io, which the
// site's CSP does not allow: both point to our own files. The video plays at its own resolution (no quality switching).
// 15.12.2026 (mobile LCP): Plyr's CSS (32 KB, render-blocking) and JS (113 KB) are no longer in the page head. They are fetched
// when the video block is about to scroll into view; until then (or without JS) the browser's own <video controls> works.
// The CSS goes in BEFORE site.css so the site's overrides still win.
(function () {
  var v = document.getElementById('houzy-video');
  if (!v) return;
  var started = false;
  function start() {
    if (started) return; started = true;
    if (v.dataset.poster) v.poster = v.dataset.poster;   // the poster (76 KB) is fetched now, not with the first paint
    v.preload = 'metadata';
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/vendor/plyr/plyr.css';
    var site = document.querySelector('link[href*="site.css"]'); site.parentNode.insertBefore(css, site);
    var js = document.createElement('script'); js.src = '/vendor/plyr/plyr.min.js'; js.onload = build; document.head.appendChild(js);
  }
  function build() {
    if (!window.Plyr) return;
    new window.Plyr(v, {
      iconUrl: '/vendor/plyr/plyr.svg',
      blankVideo: '',
      muted: false,
      volume: 0.5,   // 50 % by default (owner)
      storage: { enabled: false },   // sound on every time: no remembered mute / volume
      ratio: v.dataset.ratio || '16:9',
      fullscreen: { enabled: !v.dataset.ratio },
      controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume'].concat(v.dataset.ratio ? [] : ['fullscreen']),
      tooltips: { controls: false, seek: true }
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); start(); } }, { rootMargin: '800px 0px' }).observe(v);
  } else start();
})();
