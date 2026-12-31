
document.getElementById('menu')?.addEventListener('click',e=>{const n=document.getElementById('nav');const o=n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
// Contact-click tracking: one event each for text, call and email links.
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || typeof gtag !== 'function') return;
  var h = a.getAttribute('href'), name = null;
  if (h.indexOf('sms:') === 0) name = 'text_click';
  else if (h.indexOf('tel:') === 0) name = 'call_click';
  else if (h.indexOf('mailto:') === 0) name = 'email_click';
  if (!name) return;
  var where = a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('.sticky-text') ? 'sticky button' : 'page';
  gtag('event', name, { link_location: where, page_path: location.pathname });
});
