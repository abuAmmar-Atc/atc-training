// Include in any simulator page:  <script src="/shared/portal.js"></script>
// SACA.me()                         -> {user, courses}
// SACA.start({module:'ACS', exercise:'EX-05', partner:'اسم الزميل', mode:'solo'|'pair'}) -> log id
// SACA.end(id)                      -> marks the exercise as finished
window.SACA = {
  async me() { const r = await fetch('/api/me', { credentials: 'same-origin' }); if (!r.ok) { location.href = '/#/login?next=' + encodeURIComponent(location.pathname); return null; } return r.json(); },
  async start(d) { const r = await fetch('/api/log', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }); return (await r.json()).id; },
  async end(id, result) { await fetch('/api/log/end', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, result }), keepalive: true }); },
  async logout() { await fetch('/api/logout', { method: 'POST' }); location.href = '/'; },
};

// Back link on every simulator page: to the module's lobby from a sim page, otherwise to the portal home.
(function () {
  function addBack() {
    const h = document.querySelector('header'); if (!h) return;
    if ([...h.querySelectorAll('a')].some((a) => /^\s*←/.test(a.textContent))) return;
    const inSim = /\/sim(\.html)?$/.test(location.pathname);
    const a = document.createElement('a');
    a.href = inSim ? './' : '/#/home';
    a.textContent = inSim ? '← Exercises' : '← البوابة / Portal';
    a.title = inSim ? 'Back to the exercise list' : 'Back to the training portal';
    a.setAttribute('data-saca-back', '');
    a.style.cssText = 'color:inherit;opacity:.8;font-size:13px;text-decoration:none;border:1px solid currentColor;border-radius:5px;padding:3px 9px;white-space:nowrap;margin-inline:8px';
    h.insertBefore(a, h.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBack); else addBack();
})();
