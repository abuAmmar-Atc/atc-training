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
