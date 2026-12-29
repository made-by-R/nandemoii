(() => {
  const offer = document.querySelector('[data-placement="smile-sale"]');
  if (!offer) return;
  const start = Date.parse('2027-01-03T09:00:00+09:00');
  const end = Date.parse('2027-01-08T00:00:00+09:00');
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    offer.hidden = now < start || now >= end;
    if (now < end) {
      const next = now < start ? start : end;
      timer = setTimeout(refresh, Math.min(2147483647, next - now));
    }
  }
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  refresh();
})();
