// On course and simulator pages: a small link to the portal messages with the unread count, and any alert not yet seen.
(function () {
  if (window.__inbox) return; window.__inbox = 1;
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ar = (() => { try { return localStorage.getItem('b051-lang') !== 'en'; } catch { return true; } })();
  const T = (a, e) => (ar ? a : e);
  async function load() {
    let d; try { const r = await fetch('/api/msg/summary', { credentials: 'same-origin' }); if (!r.ok) return; d = await r.json(); } catch { return; }
    const n = (d.unread || 0) + (d.todo || 0);
    let pill = document.getElementById('inbox-pill');
    if (n) {
      if (!pill) { pill = document.createElement('a'); pill.id = 'inbox-pill'; pill.href = '/#/messages'; document.body.appendChild(pill); }
      pill.setAttribute('style', 'position:fixed;left:14px;bottom:14px;z-index:9998;background:#334f8f;color:#fff;border-radius:999px;padding:8px 14px;font:600 14px system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25)');
      pill.textContent = `✉ ${T('الرسائل', 'Messages')} ${n}`;
    } else if (pill) pill.remove();
    let bar = document.getElementById('inbox-alerts');
    if (!bar) { bar = document.createElement('div'); bar.id = 'inbox-alerts'; bar.setAttribute('style', 'position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:9999;display:grid;gap:8px;width:min(720px,94vw)'); document.body.appendChild(bar); }
    bar.innerHTML = (d.alerts || []).map((a) => `<div role="alert" dir="auto" style="background:#fff3e0;border:1.5px solid #ff6a13;border-radius:12px;padding:10px 14px;color:#4a2a10;font:14px/1.5 system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.2)">
      <b>${T('تنبيه', 'Alert')} · ${esc(a.subject)}</b> <span style="opacity:.8">${T('من', 'from')} ${esc(a.sender)}</span><div style="margin-top:4px">${esc(String(a.body || '').slice(0, 300))}</div>
      <div style="margin-top:8px;display:flex;gap:8px"><a href="/#/messages/${a.id}" style="color:#334f8f;font-weight:600">${T('فتح', 'Open')}</a>
      <button data-ack="${a.id}" style="border:0;background:#334f8f;color:#fff;border-radius:8px;padding:4px 12px;font:600 13px system-ui;cursor:pointer">${T('اطلعت عليه', 'Seen')}</button></div></div>`).join('');
    bar.querySelectorAll('[data-ack]').forEach((b) => (b.onclick = async () => { try { await fetch(`/api/msg/threads/${b.dataset.ack}/ack`, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: '{}' }); } catch {} load(); }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
  setInterval(load, 120000);
})();
