(() => {
  'use strict';
  const start = Date.parse('2026-12-17T09:00:00+09:00');
  const end = Date.parse('2026-12-24T00:00:00+09:00');
  const now = Date.now();
  if (now < start || now >= end) return;

  const row = document.querySelector('.site-footer-offers');
  if (!row || row.querySelector('.site-christmas-link')) return;

  const style = document.createElement('style');
  style.textContent = `
    .site-footer-offers.is-seasonal {
      position:relative; clear:both; display:flex !important; flex-wrap:wrap;
      align-items:stretch; justify-content:center; gap:12px;
      width:100%; margin:20px auto; padding:0 12px; box-sizing:border-box;
    }
    .site-footer-offers.is-seasonal > .site-a8-footer-ad { margin:0 !important; }
    .site-footer-offers > a.site-christmas-link {
      display:flex; flex-direction:column; justify-content:center; align-items:flex-start;
      gap:4px; width:250px; max-width:100%; box-sizing:border-box;
      padding:12px 18px; border-radius:9px; border:1px solid #22584d;
      background:linear-gradient(115deg,#103c35,#1c5143); color:#fffaf0;
      font:14px/1.45 system-ui,sans-serif; text-align:left;
      text-decoration:none; letter-spacing:normal;
    }
    .site-christmas-link .sale-meta { font-size:12px; color:#ffe1a6; }
    .site-christmas-link .sale-title { font-size:17px; font-weight:700; color:inherit; }
    .site-christmas-link .sale-action { font-size:13px; color:inherit; }
    .site-christmas-link:is(:hover,:focus-visible) .sale-action {
      text-decoration:underline; text-underline-offset:3px;
    }
    .site-christmas-link:focus-visible { outline:3px solid #c88319; outline-offset:3px; }
    @media print { .site-footer-offers.is-seasonal { display:none; } }
  `;
  const link = document.createElement('a');
  link.className = 'site-christmas-link';
  link.href = 'https://link.amazon/B0iQ4tfDk';
  link.rel = 'sponsored nofollow noopener';
  link.target = '_blank';
  link.innerHTML = `
    <span class="sale-meta">PR・Amazon　12/23 23:59まで</span>
    <span class="sale-title">クリスマスセール</span>
    <span class="sale-action">対象商品を見る <span aria-hidden="true">↗</span></span>
  `;
  document.head.append(style);
  row.classList.add('is-seasonal');
  row.append(link);

  // Recheck on history restoration and when a suspended tab becomes visible.
  let timer;
  function checkExpiry() {
    clearTimeout(timer);
    const remaining = end - Date.now();
    if (remaining > 0) {
      timer = setTimeout(checkExpiry, remaining);
      return;
    }
    link.remove();
    row.classList.remove('is-seasonal');
    style.remove();
    window.removeEventListener('pageshow', checkExpiry);
    document.removeEventListener('visibilitychange', checkExpiry);
  }
  window.addEventListener('pageshow', checkExpiry);
  document.addEventListener('visibilitychange', checkExpiry);
  checkExpiry();
})();
