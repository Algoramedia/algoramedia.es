/* Marca de qué red viene la visita (sin cookies) y la pasa a los enlaces de la web. */
(function () {
  var q = new URLSearchParams(location.search), r = (q.get('r') || q.get('utm_source') || '').toLowerCase(), ref = document.referrer || '';
  var red = /^(tt|tiktok)$/.test(r) || /tiktok\./.test(ref) ? 'tiktok' : /^(ig|instagram)$/.test(r) || /instagram\./.test(ref) ? 'instagram' : 'redes';
  document.querySelectorAll('a[data-utm]').forEach(function (a) {
    try { var u = new URL(a.href); u.searchParams.set('utm_source', red); u.searchParams.set('utm_medium', 'social'); u.searchParams.set('utm_campaign', 'bio'); a.href = u.toString(); } catch (e) {}
  });
})();
