// Practical training pages: on a phone or tablet, recommend a computer (once per session; the trainee can continue anyway).
(function () {
  try { if (sessionStorage.getItem('device-tip-seen')) return; } catch {}
  const coarse = matchMedia('(pointer: coarse)').matches, small = innerWidth < 1024;
  if (!coarse && !small) return;
  let lang = 'ar'; try { lang = localStorage.getItem('b051-lang') === 'en' ? 'en' : 'ar'; } catch {}
  const T = lang === 'en'
    ? { t: 'Best on a computer', p: 'You can open the simulator here, but practical training works best on a computer:', li: ['a larger radar and strip display', 'keyboard and mouse for fast commands', 'a headset and microphone for voice commands'], go: 'Continue on this device', back: 'Back to my pages' }
    : { t: 'الأفضل على الكمبيوتر', p: 'يمكنك فتح المحاكي هنا، لكن التدريب العملي أفضل على الكمبيوتر:', li: ['شاشة أكبر للرادار والبطاقات', 'لوحة مفاتيح وفأرة للأوامر السريعة', 'سماعة وميكروفون للأوامر الصوتية'], go: 'المتابعة على هذا الجهاز', back: 'رجوع إلى صفحاتي' };
  const show = () => {
    const d = document.createElement('div');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'dt-t');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(11,37,69,.6);display:flex;align-items:center;justify-content:center;padding:16px';
    d.innerHTML = `<div dir="${lang === 'en' ? 'ltr' : 'rtl'}" style="background:#fff;color:#0b2545;max-width:420px;width:100%;border-radius:16px;padding:22px;font:16px/1.7 'IBM Plex Sans Arabic',system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.3)">
      <div style="font-size:34px;line-height:1">💻</div><h2 id="dt-t" style="margin:8px 0 6px;font-size:20px">${T.t}</h2><p style="margin:0 0 8px;color:#33465e">${T.p}</p>
      <ul style="margin:0 0 16px;padding-inline-start:20px;color:#33465e">${T.li.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="dt-go" style="flex:1;min-height:44px;border:0;border-radius:10px;background:#1d4e89;color:#fff;font:inherit;font-weight:600;cursor:pointer">${T.go}</button>
      <a href="/#/home" style="flex:1;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid #d9e1ec;border-radius:10px;color:#1d4e89;text-decoration:none;font-weight:600">${T.back}</a></div></div>`;
    document.body.appendChild(d);
    const go = d.querySelector('#dt-go'); go.focus();
    go.onclick = () => { try { sessionStorage.setItem('device-tip-seen', '1'); } catch {} d.remove(); };
  };
  if (document.body) show(); else addEventListener('DOMContentLoaded', show);
})();
