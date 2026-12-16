// ATC Training Portal — front end (no build step). SACA accounts see the SACA brand; public accounts see a neutral one.
const $app = document.getElementById('app');
const $nav = document.getElementById('nav');
let ME = null, COURSES = [], TYPES = {}, ACCESS = {}, AUD = 'public';
const NEUTRAL = { short: 'ATC', name: 'منصة تدريب المراقبة الجوية', sub: 'ATC Training Portal' };
function applyBrand(b) { b = b || NEUTRAL; const el = document.querySelector('.top .brand');
  if (el) el.innerHTML = `<span class="logo">${esc(b.short)}</span><div><b>${esc(b.name)}</b><small>${esc(b.sub)}</small></div>`;
  document.title = b.short === 'SACA' ? `${b.name} — SACA` : b.name; }
// live traffic: opens Flightradar24 over Saudi airspace in a new tab (an external site; no flight data is copied here)
const FR24 = 'https://www.flightradar24.com/24.20,44.50/6';
const liveCard = () => `<div class="card live"><div><h3>✈ تابع الحركة الجوية اللحظية</h3><p class="small muted" style="margin:0">شاهد الطائرات الآن فوق المملكة على موقع Flightradar24 (موقع خارجي يفتح في نافذة جديدة).</p></div>
  <a class="btn" href="${FR24}" target="_blank" rel="noopener noreferrer">افتح Flightradar24 ↗</a></div>`;
const isStaff = () => ME && (ME.role === 'instructor' || ME.role === 'chief');
const isChief = () => ME && ME.role === 'chief';

// theory lesson programme of each course type (pages /051/ … /055/)
const LMS_OF = { BASIC: '051', TWR: '052', APP: '053', APS: '054', ACS: '054', ACP: '055', OJTI: '325', OJTIR: '325' };
// the portal's programmes in display order: each has a theory page and/or a practical (simulator) page
const PROGS = [
  { n: '051', name: 'Foundation', ar: 'الدروس التأسيسية', type: 'BASIC', theory: '/051/', practical: null },
  { n: '052', name: 'Aerodrome TWR', ar: 'مراقبة المطار', type: 'TWR', theory: '/052/', practical: '/twr/' },
  { n: '053', name: 'APP', ar: 'مراقبة الاقتراب الإجرائية', type: 'APP', theory: '/053/', practical: '/app/' },
  { n: '054', name: 'APS', ar: 'مراقبة الاقتراب رادار', type: 'APS', theory: '/054/', practical: '/aps/' },
  { n: '054', name: 'ACS', ar: 'مراقبة المنطقة رادار', type: 'ACS', theory: '/054/', practical: '/acs/' },
  { n: '055', name: 'ACP', ar: 'مراقبة المنطقة الإجرائية', type: 'ACP', theory: '/055/', practical: '/acp/' },
  { n: '325', name: 'OJTI', ar: 'مدرب التدريب على رأس العمل', type: 'OJTI', theory: '/325/', practical: '/ojti/' },
  { n: '', name: 'OJTI Refresher', ar: 'الدورة التنشيطية', type: 'OJTIR', theory: '/325/', practical: '/ojti-refresher/' },
];
const progOf = (type) => PROGS.find((p) => p.type === type);
// a programme card: number and name on top, then the theory and practical buttons
const LOCK = (t) => `<span class="btn ghost" aria-disabled="true" title="غير متاح لحسابك" style="opacity:.5;cursor:not-allowed">🔒 ${t}</span>`;
function progCard(p, sub, extra = '', acc = null) {
  const th = p.theory ? (acc && !acc.theory ? LOCK('النظري') : `<a class="btn" href="${p.theory}">النظري</a>`) : '';
  const pr = p.practical ? (acc && !acc.practical ? LOCK(p.theory ? 'العملي' : 'فتح الصفحة') : `<a class="btn ${p.theory ? 'ghost' : ''}" href="${p.practical}">${p.theory ? 'العملي' : 'فتح الصفحة'}</a>`)
    : p.practical === '' ? '<span class="btn ghost" aria-disabled="true" style="opacity:.55;cursor:default">العملي — قيد الإعداد</span>' : '';
  return `<div class="course"><span class="type" dir="ltr" style="font-weight:700;font-size:15px;color:var(--navy,#0b2545)">${p.n ? p.n + ' — ' : ''}${esc(p.name)}</span><span class="small muted">${esc(p.ar)}</span>${sub ? `<b>${esc(sub)}</b>` : ''}${th}${pr}${extra}</div>`;
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
async function api(path, opts = {}) {
  const r = await fetch('/api' + path, {
    method: opts.method || (opts.body ? 'POST' : 'GET'),
    headers: opts.body ? { 'content-type': 'application/json' } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: 'same-origin',
  });
  let data = {}; try { data = await r.json(); } catch {}
  if (!r.ok) { const e = new Error(data.error || 'تعذّر الاتصال'); e.status = r.status; e.data = data; throw e; }
  return data;
}
function msg(el, text, kind = 'err') { el.innerHTML = text ? `<div class="msg ${kind}">${esc(text)}</div>` : ''; }
function openModal(html) { document.getElementById('modal-body').innerHTML = html; document.getElementById('modal').classList.remove('hidden'); }
function closeModal() { document.getElementById('modal').classList.add('hidden'); }
window.closeModal = closeModal;
function form(el) { return Object.fromEntries(new FormData(el).entries()); }
function hashParts() { const [path, qs] = location.hash.slice(1).split('?'); return { path: path || '/', q: new URLSearchParams(qs || '') }; }
const go = (h) => { if (location.hash === '#' + h) route(); else location.hash = h; };
const STATUS = { pending: ['بانتظار الاعتماد', 'warn'], active: ['فعّال', 'ok'], rejected: ['مرفوض', 'bad'], disabled: ['موقوف', 'bad'] };
const badge = (s) => { const [t, k] = STATUS[s] || [s, '']; return `<span class="badge ${k}">${t}</span>`; };

async function loadMe() {
  try { const d = await api('/me'); ME = d.user; COURSES = d.courses; ACCESS = d.access || {}; AUD = d.audience || 'public'; applyBrand(d.brand); }
  catch { ME = null; COURSES = []; ACCESS = {}; AUD = 'public'; applyBrand(); }
}
function renderNav() {
  if (!ME) { $nav.innerHTML = ''; return; }
  $nav.innerHTML = `<span class="who">${esc(ME.name)} · <span dir="ltr">${esc(ME.email || ME.emp_id)}</span></span>
    <a href="#/welcome">الصفحة الرئيسية</a>${isStaff() ? `<a href="#/admin">${isChief() ? 'لوحة رئيس المدربين' : 'لوحة المدرب'}</a>` : ''}
    <a href="#/home">صفحاتي</a><a href="#/account">حسابي</a><button id="logout">خروج</button>`;
  document.getElementById('logout').onclick = async () => { await api('/logout', { body: {} }); ME = null; go('/login'); };
}

// the public home page replaces the portal header and main area while it is shown
const $landing = document.getElementById('landing');
function hideLanding() { document.body.classList.remove('landing'); $landing.hidden = true; $landing.innerHTML = ''; }
async function showLanding() {
  document.body.classList.add('landing'); $landing.hidden = false; scrollTo(0, 0);
  await window.renderLanding($landing, ME, api);
}
async function route() {
  const { path, q } = hashParts();
  hideLanding();
  if (!TYPES.APS) { const s = await api('/status'); TYPES = s.types; if (s.needsSetup) return viewSetup(); }
  // links from the e-mails work whether or not someone is signed in
  if (path === '/verify') return viewVerify(q.get('t'));
  if (path === '/reset') return viewReset(q.get('t'));
  await loadMe(); renderNav();
  if (path === '/welcome' || (!ME && path === '/')) return showLanding();
  if (!ME) return path === '/register' ? viewRegister() : path === '/recover' ? viewRecover() : path === '/forgot' ? viewForgot() : viewLogin(q.get('next'));
  if (ME.must_change) return viewPassword(true);
  if (path === '/password' || path === '/account') return viewAccount();
  if (path === '/admin' && isStaff()) return viewAdmin(q.get('tab') || 'requests');
  if (path === '/login' || path === '/register' || path === '/') return afterLogin(q.get('next'));
  return viewHome();
}
function afterLogin(next) {
  if (next && next.startsWith('/')) { location.href = next; return; }
  if (isStaff()) return go('/admin');
  const ok = COURSES.filter((c) => c.status === 'approved');
  if (ME.status === 'active' && ME.email_verified && ok.length === 1) { location.href = ok[0].path; return; }
  go('/home');
}

// ---------- public views ----------
function viewSetup() {
  $app.innerHTML = `<div class="card narrow"><h1>إعداد البوابة لأول مرة</h1>
  <p class="muted small">أنشئ حساب رئيس المدربين. تظهر هذه الصفحة مرة واحدة فقط، وتحتاج مفتاح الإعداد السري الذي وضعته في إعدادات Cloudflare.</p>
  <form id="f"><label>مفتاح الإعداد (SETUP_KEY)</label><input name="setup_key" type="password" dir="ltr" autocomplete="off" required>
  <label>الاسم</label><input name="name" required>
  <label>الرقم الوظيفي</label><input name="emp_id" dir="ltr" required>
  <label>كلمة المرور (12 خانة على الأقل)</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>تأكيد كلمة المرور</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">إنشاء حساب رئيس المدربين</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault();
    const b = form(e.target); if (b.password !== b.confirm) return msg(document.getElementById('m'), 'كلمتا المرور غير متطابقتين');
    try { await api('/setup', { body: b }); TYPES = {}; go('/admin'); }
    catch (x) { msg(document.getElementById('m'), x.message); }
  };
}
function viewRecover() {
  $app.innerHTML = `<div class="card narrow"><h1>استعادة كلمة مرور رئيس المدربين</h1>
  <p class="muted small">للمدرب الرئيس فقط، وتحتاج مفتاح الإعداد السري. المدربون والمتدربون يطلبون كلمة مؤقتة من رئيس المدربين.</p>
  <form id="f"><label>مفتاح الإعداد (SETUP_KEY)</label><input name="setup_key" type="password" dir="ltr" autocomplete="off" required>
  <label>الرقم الوظيفي</label><input name="emp_id" dir="ltr" required>
  <label>كلمة المرور الجديدة (12 خانة على الأقل)</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">حفظ</button></form><p class="center small"><a href="#/login">رجوع</a></p></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault();
    try { await api('/recover', { body: form(e.target) }); msg(document.getElementById('m'), 'تم. ادخل بكلمة المرور الجديدة.', 'ok'); } catch (x) { msg(document.getElementById('m'), x.message); }
  };
}
// a test server returns the e-mail link instead of sending it
const devLink = (d) => (d && d.dev_link ? `<p class="small msg info" dir="ltr" style="word-break:break-all">Test server — e-mail link: <a href="${esc(d.dev_link)}">${esc(d.dev_link)}</a></p>` : '');
function viewLogin(next) {
  $app.innerHTML = `<div class="card narrow"><h1>تسجيل الدخول</h1>
  <form id="f"><label>البريد الإلكتروني أو الرقم الوظيفي</label><input name="login" dir="ltr" autocomplete="username" required>
  <label>كلمة المرور</label><input name="password" type="password" dir="ltr" autocomplete="current-password" required>
  <div id="m"></div><button class="btn full">دخول</button></form>
  <p class="center small"><a href="#/forgot">نسيت كلمة المرور؟</a></p>
  <p class="center small">ليس لديك حساب؟ <a href="#/register">سجّل ببريدك</a></p>
  <p class="center small muted">إذا سجّلك المدرب، ادخل برقمك وكلمة المرور المؤقتة، ثم أضف بريدك.</p>
  <p class="center small"><a href="#/">← الصفحة الرئيسية</a></p></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m');
    try { const d = await api('/login', { body: form(e.target) }); ME = d.user; COURSES = d.courses; ACCESS = d.access || {}; AUD = d.audience || 'public'; applyBrand(d.brand); renderNav();
      if (ME.must_change) return viewPassword(true); afterLogin(next); }
    catch (x) {
      msg(m, x.message);
      if (x.data && x.data.unverified) {
        m.insertAdjacentHTML('beforeend', '<button type="button" class="btn ghost small" id="rs">أرسل رابط التفعيل مرة أخرى</button>');
        document.getElementById('rs').onclick = async () => { try { const d = await api('/resend', { body: { email: x.data.email } }); msg(m, 'إذا كان الحساب بانتظار التفعيل فقد أُرسل رابط جديد إلى بريدك.', 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); } catch (y) { msg(m, y.message); } };
      }
    }
  };
}
function viewRegister() {
  $app.innerHTML = `<div class="card narrow"><h1>إنشاء حساب</h1>
  <p class="muted small">سجّل ببريدك الإلكتروني، وسيصلك رابط لتفعيل الحساب. إن كان لديك رمز دورة من المدرب فاكتبه لتنضم إلى دورتك.</p>
  <form id="f"><label>الاسم الكامل</label><input name="name" autocomplete="name" required>
  <label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr" autocomplete="email" required>
  <label>رمز الدورة <span class="muted small">(اختياري — من المدرب)</span></label><input name="code" id="code" dir="ltr" placeholder="ACS-XXXX">
  <div id="empw" hidden><label>الرقم الوظيفي / رقم المتدرب</label><input name="emp_id" dir="ltr"></div>
  <label>كلمة المرور (8 خانات على الأقل)</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>تأكيد كلمة المرور</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="consent" value="1" style="width:auto;margin-top:4px" required>
  <span>أوافق على حفظ اسمي وبريدي ونتائج تدريبي لغرض التدريب فقط. لا تُشارك بياناتي مع أي طرف، وتُحفظ كلمة المرور مشفّرة، ويمكنني طلب حذف حسابي.</span></label>
  <div id="m"></div><button class="btn full">إنشاء الحساب</button></form>
  <p class="center small"><a href="#/login">لدي حساب</a> · <a href="#/">الصفحة الرئيسية</a></p></div>`;
  const code = document.getElementById('code'), empw = document.getElementById('empw');
  code.oninput = () => { empw.hidden = !code.value.trim(); empw.querySelector('input').required = !empw.hidden; };
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.password !== b.confirm) return msg(m, 'كلمتا المرور غير متطابقتين');
    try { const d = await api('/register', { body: b }); checkMail(d.email, d.course, d); } catch (x) { msg(m, x.message); }
  };
}
function checkMail(email, course, d) {
  $app.innerHTML = `<div class="card narrow center"><h1>تحقق من بريدك</h1>
  <p>أرسلنا رابط التفعيل إلى<br><b dir="ltr">${esc(email)}</b></p>
  <p class="small muted">افتح الرسالة واضغط «تفعيل الحساب». الرابط صالح 24 ساعة. إن لم تجدها فابحث في مجلد الرسائل غير المرغوبة.</p>
  ${course ? `<p class="small msg info">بعد التفعيل يصل طلبك للانضمام إلى <b>${esc(course)}</b> إلى المدرب لاعتماده.</p>` : ''}
  ${devLink(d)}<div id="m"></div><button class="btn ghost" id="rs">لم تصلني الرسالة — أعد الإرسال</button>
  <p class="small"><a href="#/login">إلى تسجيل الدخول</a></p></div>`;
  document.getElementById('rs').onclick = async () => { const m = document.getElementById('m'); try { const r = await api('/resend', { body: { email } }); msg(m, 'أُرسل رابط جديد (إذا مرّت دقيقة ونصف على السابق).', 'ok'); m.insertAdjacentHTML('beforeend', devLink(r)); } catch (x) { msg(m, x.message); } };
}
async function viewVerify(t) {
  $app.innerHTML = '<div class="card narrow center"><p class="muted">جارٍ تفعيل الحساب…</p></div>';
  try {
    const d = await api('/verify', { body: { token: t } }); history.replaceState(null, '', '#/home');
    await loadMe(); renderNav();
    $app.innerHTML = `<div class="card narrow center"><h1>✓ تم تفعيل حسابك</h1><p class="muted">تأكّد بريدك الإلكتروني${d.signed_in ? ' ودخلت إلى حسابك' : ''}.</p>
    <a class="btn" href="#/home">${d.signed_in ? 'ابدأ التعلّم' : 'تسجيل الدخول'}</a></div>`;
  } catch (x) { $app.innerHTML = `<div class="card narrow center"><h1>تعذّر التفعيل</h1><div class="msg err">${esc(x.message)}</div><a class="btn ghost" href="#/login">تسجيل الدخول</a></div>`; }
}
function viewForgot() {
  $app.innerHTML = `<div class="card narrow"><h1>نسيت كلمة المرور</h1>
  <p class="muted small">اكتب بريدك المسجّل، وسنرسل إليه رابطاً لاختيار كلمة مرور جديدة. الرابط صالح ساعة واحدة.</p>
  <form id="f"><label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr" autocomplete="email" required>
  <div id="m"></div><button class="btn full">أرسل الرابط</button></form>
  <p class="center small muted">ليس لحسابك بريد؟ اطلب من المدرب كلمة مرور مؤقتة.</p>
  <p class="center small"><a href="#/login">رجوع</a> · <a href="#/recover">استعادة رئيس المدربين</a></p></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m');
    try { const d = await api('/forgot', { body: form(e.target) }); msg(m, 'إذا كان البريد مسجّلاً لدينا فقد أُرسل إليه رابط إعادة التعيين.', 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); }
    catch (x) { msg(m, x.message); }
  };
}
function viewReset(t) {
  $app.innerHTML = `<div class="card narrow"><h1>كلمة مرور جديدة</h1>
  <form id="f"><label>كلمة المرور الجديدة (8 خانات على الأقل)</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>تأكيد كلمة المرور</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">حفظ</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.password !== b.confirm) return msg(m, 'كلمتا المرور غير متطابقتين');
    try { await api('/reset', { body: { token: t, password: b.password } }); history.replaceState(null, '', '#/login');
      $app.innerHTML = '<div class="card narrow center"><h1>✓ تم تغيير كلمة المرور</h1><p class="muted">خرجت من كل الأجهزة. ادخل بكلمة المرور الجديدة.</p><a class="btn" href="#/login">تسجيل الدخول</a></div>'; }
    catch (x) { msg(m, x.message); }
  };
}
// account page: e-mail (add or change, confirmed by a link) and password
function viewAccount() {
  const st = ME.email ? (ME.email_verified ? '<span class="badge ok">مؤكَّد</span>' : '<span class="badge warn">بانتظار التأكيد</span>') : '<span class="badge warn">لا يوجد</span>';
  $app.innerHTML = `<div class="card narrow"><h1>حسابي</h1><p class="small muted">${esc(ME.name)} · <span dir="ltr">${esc(ME.emp_id)}</span> · ${AUD === 'saca' ? 'حساب متدرب SACA' : 'حساب عام'}</p>
  <h3>البريد الإلكتروني ${st}</h3><p class="small" dir="ltr">${esc(ME.email || '—')}</p>
  <p class="small muted">${ME.email ? 'لتغييره' : 'أضف بريدك لتدخل به ولتستعيد كلمة المرور إذا نسيتها'}: اكتب البريد وكلمة مرورك، وسيصلك رابط تأكيد. لا يتغير البريد قبل فتح الرابط.</p>
  <form id="e"><input name="email" type="email" dir="ltr" placeholder="name@example.com" required><input name="password" type="password" dir="ltr" placeholder="كلمة المرور الحالية" style="margin-top:8px" required>
  <div id="em"></div><button class="btn full">أرسل رابط التأكيد</button></form></div><div id="pw"></div>`;
  document.getElementById('e').onsubmit = async (ev) => {
    ev.preventDefault(); const m = document.getElementById('em');
    try { const d = await api('/email', { body: form(ev.target) }); msg(m, `أُرسل رابط التأكيد إلى ${d.email}. افتحه لإتمام التغيير.`, 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); }
    catch (x) { msg(m, x.message); }
  };
  viewPassword(false, document.getElementById('pw'));
}
function viewPassword(forced, into) {
  (into || $app).innerHTML = `<div class="card narrow"><h1>${forced ? 'غيّر كلمة المرور المؤقتة' : 'تغيير كلمة المرور'}</h1>
  ${forced ? '<p class="msg info">سجّلك المدرب بكلمة مرور مؤقتة. اختر كلمة مرور خاصة بك للمتابعة.</p>' : ''}
  <form id="f"><label>كلمة المرور الحالية${forced ? ' (المؤقتة)' : ''}</label><input name="current" type="password" dir="ltr" required>
  <label>كلمة المرور الجديدة (8 خانات على الأقل)</label><input name="new" type="password" dir="ltr" autocomplete="new-password" required>
  <label>تأكيد كلمة المرور الجديدة</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">حفظ</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.new !== b.confirm) return msg(m, 'كلمتا المرور غير متطابقتين');
    try { await api('/password', { body: b }); await loadMe(); if (forced) afterLogin(); else msg(m, 'تم تغيير كلمة المرور', 'ok'); }
    catch (x) { msg(m, x.message); }
  };
}
function viewHome() {
  if (ME.status === 'pending') {
    const req = COURSES.find((c) => c.status === 'pending');
    $app.innerHTML = `<div class="card narrow center"><h1>حسابك بانتظار اعتماد المدرب</h1>
      <p class="muted">${req ? `طلبك للانضمام إلى <b>${esc(req.title)}</b> وصل إلى المدرب.` : 'سُجّلت بدون رمز دورة صحيح، فحسابك خارج الدورات حتى يعتمدك المدرب ويضيفك إلى دورتك.'}</p>
      <p class="small muted">ارجع إلى هذه الصفحة بعد الاعتماد.</p><button class="btn ghost" onclick="location.reload()">تحديث</button></div>`;
    return;
  }
  const order = PROGS.map((p) => p.type);
  const mailNote = !ME.email_verified ? `<div class="msg info">${ME.email ? 'أكّد بريدك من الرابط المرسل إليك' : 'أضف بريدك الإلكتروني'} لتدخل به ولتستعيد كلمة المرور بنفسك إذا نسيتها، ولتُفتح لك الدروس العامة. <a href="#/account">حسابي</a></div>` : '';
  const pub = AUD === 'public' && !isStaff();
  const mine = COURSES.slice().sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  const cards = mine.map((c) => { const p = progOf(c.type) || { n: '', name: c.type, ar: c.label, theory: null, practical: c.path };
    return c.status === 'approved' ? progCard(p, c.title)
      : `<div class="course"><span class="type" dir="ltr" style="font-weight:700">${p.n ? p.n + ' — ' : ''}${esc(p.name)}</span><b>${esc(c.title)}</b><span class="badge warn">بانتظار اعتماد المدرب</span></div>`; }).join('');
  const instr = isStaff() ? `<div class="card"><h2>صفحات التدريب</h2><div class="grid">${PROGS.map((p) => progCard(p)).join('')}</div></div>` : '';
  // trainees: every programme is shown; only the pages this account may open are links, the rest are locked
  const open = (p) => { const a = ACCESS[p.type] || {}; return a.theory || a.practical; };
  const all = pub ? `<div class="card"><h2>الدروس المتاحة لك</h2><p class="small muted">دروس نظرية مبنية على معايير ICAO، مع اختبار قصير بعد كل درس.</p><div class="grid">${PROGS.filter((p) => open(p) && p.type !== 'OJTIR').map((p) => progCard({ ...p, practical: null }, '', '', ACCESS[p.type])).join('') || '<p class="muted">تُفتح الدروس بعد تأكيد بريدك.</p>'}</div></div>`
    : !isStaff() && ME.status === 'active' ? `<div class="card"><h2>صفحات التدريب</h2><p class="small muted">تظهر لك كل صفحات البوابة للاطلاع. 🔒 = غير متاحة لحسابك.</p><div class="grid">${PROGS.map((p) => progCard(p, '', '', ACCESS[p.type] || { theory: false, practical: false })).join('')}</div></div>` : '';
  $app.innerHTML = `${mailNote}${instr}${pub ? all : `<div class="card"><h2>دوراتي</h2>${cards ? `<div class="grid">${cards}</div>` : '<p class="muted">لا توجد دورات بعد.</p>'}</div>${all}`}${liveCard()}
  <div class="card"><h3>تقاريري</h3><p class="small muted">تمارينك، ونتائجها الآلية، وتقييم المدرب لكل تمرين.</p><button class="btn" onclick="myRecord()">عرض تقاريري</button></div>
  <div class="card"><h3>${pub ? 'لديك رمز دورة من المدرب؟' : 'الانضمام إلى دورة أخرى'}</h3><form id="j" class="row"><input name="code" dir="ltr" placeholder="رمز الدورة" required><button class="btn" style="flex:0">إرسال الطلب</button></form><div id="m"></div></div>`;
  document.getElementById('j').onsubmit = async (e) => {
    e.preventDefault();
    try { const d = await api('/join', { body: form(e.target) }); await loadMe(); viewHome(); msg(document.getElementById('m'), `أُرسل طلب الانضمام إلى ${d.course}`, 'ok'); }
    catch (x) { msg(document.getElementById('m'), x.message); }
  };
}

// ---------- instructor ----------
const TABS = { requests: 'طلبات التسجيل', courses: 'الدورات', upload: 'رفع قائمة متدربين', users: 'المتدربون وسجلاتهم', staff: 'المدربون والصلاحيات', log: 'سجل التدريب', pages: 'صفحات التدريب', site: 'الصفحة العامة' };
let OV = null;
async function viewAdmin(tab) {
  OV = await api('/admin/overview');
  const n = OV.requests.length; const P = OV.perms;
  const tabs = Object.entries(TABS).filter(([k]) => ((k !== 'staff' && k !== 'site') || P.chief) && (k !== 'upload' || P.roster));
  if (!tabs.some(([k]) => k === tab)) tab = 'requests';
  $app.innerHTML = `<p class="small muted">${P.chief ? 'رئيس المدربين: كل الدورات والمدربين والصلاحيات.' : `مدرب: دوراتك فقط (${OV.courses.filter((c) => !c.archived).length})${P.transfer ? ' · صلاحية نقل المتدربين' : ''}${P.courses ? ' · صلاحية إنشاء الدورات' : ''}`}</p><div class="tabs">${tabs.map(([k, v]) =>
    `<button class="${k === tab ? 'on' : ''}" onclick="go('/admin?tab=${k}')">${v}${k === 'requests' && n ? ` (${n})` : ''}</button>`).join('')}</div><div id="pane"></div>`;
  ({ requests: tabRequests, courses: tabCourses, upload: tabUpload, users: tabUsers, staff: tabStaff, log: tabLog, pages: () => viewHomePages(), site: tabSite })[tab]();
}
window.go = go;
const pane = () => document.getElementById('pane');
const courseOptions = (sel) => OV.courses.filter((c) => !c.archived)
  .map((c) => `<option value="${c.id}" ${String(sel) === String(c.id) ? 'selected' : ''}>${esc(c.title)} (${c.type})</option>`).join('');
// public home page (chief instructor): news and events, messages from «راسلنا», ratings
async function tabSite() {
  const [n, msgs, r, bot, st] = await Promise.all([api('/admin/site/news'), api('/admin/site/messages'), api('/admin/site/ratings'), api('/admin/site/bot'), api('/admin/site/stats')]);
  window.BOT = bot;
  const runOf = (id) => bot.runs.find((x) => x.source === id);
  const srcName = (id) => (bot.sources.find((x) => x.id === id) || {}).name || id;
  const botCard = `<div class="card"><h2>بوت الأخبار ${bot.items.length ? `<span class="badge warn">${bot.items.length} بانتظار الاعتماد</span>` : ''}</h2>
  <p class="small muted">يزور المصادر الرسمية كل يوم الساعة 6 صباحاً، ويجهّز لكل خبر جديد عنواناً وملخصاً بالعربية مع رابط المصدر. لا يُنشر شيء قبل اعتمادك، ويمكنك تعديل العنوان والملخص قبل النشر.${bot.ai ? '' : ' <b>تنبيه:</b> خدمة الذكاء الاصطناعي غير متاحة هنا، فتظهر العناوين الأصلية دون ملخص.'}</p>
  <div class="scroll"><table class="tbl"><tr><th>المصدر</th><th>آخر تشغيل</th><th>الرابط المقروء</th><th></th></tr>${bot.sources.map((x) => { const rr = runOf(x.id); return `<tr><td>${esc(x.name)}</td>
  <td class="small">${rr ? (rr.ok ? `<span class="badge ok">نجح</span> ${rr.found} جديد` : `<span class="badge bad">تعذّر</span> ${esc(rr.note)}`) + `<div class="muted">${esc(rr.at.slice(0, 16))}</div>` : '<span class="muted">لم يعمل بعد</span>'}</td>
  <td><input dir="ltr" class="small" style="min-width:220px" id="src-${x.id}" value="${esc(x.url)}"></td>
  <td class="actions"><button class="btn small ghost" onclick="saveSrc('${x.id}')">حفظ الرابط</button><button class="btn small" onclick="runBot('${x.id}')">تشغيل الآن</button></td></tr>`; }).join('')}</table></div>
  <div class="actions" style="margin:10px 0"><button class="btn" onclick="runBot('')">تشغيل البوت لكل المصادر الآن</button><span id="botm" class="small"></span></div>
  ${bot.items.map((x) => `<div class="course" style="margin-bottom:10px"><div class="small muted">${esc(srcName(x.source))} · ${esc(x.date || '')} · <a href="${esc(x.url)}" target="_blank" rel="noopener">الخبر الأصلي ↗</a></div>
  <div class="small muted" dir="auto">${esc(x.title_src || '')}</div>
  <label class="small">العنوان</label><input id="bt-${x.id}" value="${esc(x.title_ar || '')}">
  <label class="small">الملخص</label><textarea id="bs-${x.id}" rows="2" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit">${esc(x.summary_ar || '')}</textarea>
  ${x.stats.length ? `<div class="small" style="background:var(--sky);border-radius:8px;padding:8px 10px"><b>إحصاءات وجدها البوت:</b>${x.stats.map((t, i) => `<div style="margin-top:6px"><b dir="ltr">${esc(t.value)}</b> — ${esc(t.label_ar)}
  <div class="muted" dir="auto">«${esc(t.quote)}»</div><select id="sl-${x.id}-${i}" style="width:auto;padding:4px"><option value="1">البطاقة 1</option><option value="2">البطاقة 2</option><option value="3">البطاقة 3</option><option value="4">البطاقة 4</option></select>
  <button class="btn small ghost" onclick="useStat(${x.id},${i})">ضعها في البطاقة</button></div>`).join('')}</div>` : ''}
  <div class="actions" style="margin-top:8px"><button class="btn small ok" onclick="botAct(${x.id},'publish')">نشر في الأخبار</button><button class="btn small ghost" onclick="botAct(${x.id},'dismiss')">تجاهل</button></div></div>`).join('') || '<p class="muted">لا توجد أخبار بانتظار الاعتماد.</p>'}</div>`;
  const statsCard = `<div class="card"><h2>بطاقات «الطيران بالأرقام»</h2><p class="small muted">الأرقام الأربعة في الصفحة العامة. عدّلها يدوياً، أو ضع فيها رقماً وجده البوت بعد التحقق منه في المصدر.</p>
  <div class="grid">${st.items.map((x) => `<form class="course" data-slot="${x.slot}" onsubmit="saveStat(event)"><b>البطاقة ${x.slot}</b>
  <input name="value" value="${esc(x.value)}" placeholder="الرقم" required><input name="label" value="${esc(x.label)}" placeholder="ماذا يعدّ" required>
  <input name="note" value="${esc(x.note || '')}" placeholder="المصدر والسنة"><input name="url" dir="ltr" value="${esc(x.url || '')}" placeholder="رابط المصدر https://">
  <div class="actions"><button class="btn small">حفظ</button><button type="button" class="btn small ghost" onclick="resetStat(${x.slot})">الأصلي</button></div></form>`).join('')}</div></div>`;
  const today = new Date().toISOString().slice(0, 10);
  const unread = msgs.items.filter((x) => !x.seen).length;
  pane().innerHTML = botCard + statsCard + `<div class="card"><h2>الأخبار والفعاليات</h2><p class="small muted">تظهر في الصفحة الرئيسية العامة: آخر 6 أخبار، والفعاليات التي لم يمضِ تاريخها. <a href="#/welcome">معاينة الصفحة</a></p>
  <form id="nf"><div class="row"><select name="kind"><option value="news">خبر</option><option value="event">فعالية</option></select><input name="date" type="date" value="${today}" required></div>
  <label>العنوان</label><input name="title" required maxlength="160"><label>ملخص قصير (اختياري)</label><input name="summary" maxlength="400">
  <div class="row"><div><label>الرابط (اختياري)</label><input name="url" dir="ltr" placeholder="https://"></div><div><label>المكان (للفعاليات)</label><input name="place" maxlength="120"></div></div>
  <label>المصدر (اختياري)</label><input name="source" maxlength="120" placeholder="مثل: الهيئة العامة للطيران المدني">
  <div id="nm"></div><button class="btn" style="margin-top:10px">نشر</button></form>
  <div class="scroll" style="margin-top:14px"><table class="tbl"><tr><th>النوع</th><th>التاريخ</th><th>العنوان</th><th></th></tr>
  ${n.items.map((x) => `<tr><td>${x.kind === 'event' ? '<span class="badge warn">فعالية</span>' : '<span class="badge">خبر</span>'}</td><td class="small" dir="ltr">${esc(x.date)}</td>
  <td>${esc(x.title)}${x.url ? ` <a class="small" href="${esc(x.url)}" target="_blank" rel="noopener">↗</a>` : ''}${x.place ? `<div class="small muted">${esc(x.place)}</div>` : ''}</td>
  <td><button class="btn small bad" onclick="delNews(${x.id})">حذف</button></td></tr>`).join('') || '<tr><td colspan=4 class="muted">لا يوجد شيء منشور.</td></tr>'}</table></div></div>
  <div class="card"><h2>رسائل «راسلنا» ${unread ? `<span class="badge warn">${unread} جديدة</span>` : ''}</h2><p class="small muted">تصل نسخة من كل رسالة إلى بريد المنصة أيضاً. للرد اضغط على بريد المرسل.</p>
  ${msgs.items.map((x) => `<div class="course" style="margin-bottom:8px;${x.seen ? 'opacity:.7' : ''}"><div class="small muted">${esc(x.at.slice(0, 16))} · ${esc(x.name)} · <a dir="ltr" href="mailto:${esc(x.email)}?subject=${encodeURIComponent('رد: ' + (x.subject || 'رسالتك'))}">${esc(x.email)}</a></div>
  ${x.subject ? `<b>${esc(x.subject)}</b>` : ''}<div style="white-space:pre-wrap">${esc(x.message)}</div>${x.seen ? '' : `<button class="btn small ghost" style="align-self:flex-start" onclick="seenMsg(${x.id})">تمت القراءة</button>`}</div>`).join('') || '<p class="muted">لا توجد رسائل.</p>'}</div>
  <div class="card"><h2>التقييمات</h2><p>${r.summary.n ? `المتوسط <b>${r.summary.avg}</b> من 5 · ${r.summary.n} تقييم` : 'لا توجد تقييمات بعد.'}</p>
  <div class="scroll"><table class="tbl"><tr><th>التاريخ</th><th>النجوم</th><th>الملاحظة</th><th>الحساب</th></tr>${r.items.map((x) => `<tr><td class="small">${esc(x.at.slice(0, 16))}</td><td style="color:#d89a18">${'★'.repeat(x.stars)}</td><td>${esc(x.comment || '—')}</td><td class="small">${esc(x.name || 'زائر')}</td></tr>`).join('')}</table></div></div>`;
  document.getElementById('nf').onsubmit = async (e) => { e.preventDefault(); try { await api('/admin/site/news', { body: form(e.target) }); tabSite(); } catch (x) { msg(document.getElementById('nm'), x.message); } };
}
window.runBot = async (src) => { const m = document.getElementById('botm'); m.textContent = 'يعمل… قد يستغرق دقيقة'; try { const d = await api('/admin/site/bot/run', { body: { source: src } });
  m.textContent = d.report.map((x) => (x.ok ? `✓ ${x.source}: ${x.found} جديد` : `✗ ${x.source}: ${x.error}`)).join(' · '); setTimeout(tabSite, 1500); } catch (x) { m.textContent = x.message; } };
window.saveSrc = async (id) => { try { await api('/admin/site/bot/source', { body: { id, url: document.getElementById('src-' + id).value.trim() } }); tabSite(); } catch (x) { alert(x.message); } };
window.botAct = async (id, act) => { try { await api(`/admin/site/bot/${id}/${act}`, { body: act === 'publish' ? { title: document.getElementById('bt-' + id).value, summary: document.getElementById('bs-' + id).value } : {} }); tabSite(); } catch (x) { alert(x.message); } };
window.useStat = async (id, i) => { const x = BOT.items.find((y) => y.id === id); const t = x.stats[i]; const slot = document.getElementById(`sl-${id}-${i}`).value;
  const src = (BOT.sources.find((y) => y.id === x.source) || {}).name || '';
  if (!confirm(`وضع «${t.value} — ${t.label_ar}» في البطاقة ${slot}؟ تحقّق من الرقم في المصدر أولاً.`)) return;
  try { await api('/admin/site/stats', { body: { slot, value: t.value, label: t.label_ar, note: `${src}${x.date ? ' · ' + x.date.slice(0, 4) : ''}`, url: x.url } }); tabSite(); } catch (y) { alert(y.message); } };
window.saveStat = async (e) => { e.preventDefault(); try { await api('/admin/site/stats', { body: { ...form(e.target), slot: e.target.dataset.slot } }); tabSite(); } catch (x) { alert(x.message); } };
window.resetStat = async (slot) => { if (!confirm('إرجاع البطاقة إلى رقمها الأصلي؟')) return; await api('/admin/site/stats/reset', { body: { slot } }); tabSite(); };
window.delNews = async (id) => { if (!confirm('حذف من الصفحة العامة؟')) return; await api('/admin/site/news/' + id, { method: 'DELETE' }); tabSite(); };
window.seenMsg = async (id) => { await api('/admin/site/messages/' + id + '/seen', { body: {} }); tabSite(); };
function viewHomePages() {
  pane().innerHTML = `<div class="grid">${PROGS.map((p) => progCard(p, '', (p.type === 'OJTIR' ? '<a class="btn ghost" href="/ojti-refresher/admin">تقارير تمارين Refresher</a>' : '')
    + (p.theory ? `<a class="btn ghost" href="${p.theory}admin">تقارير النظري ${p.n}</a>` : ''))).join('')}</div>`;
}

function tabRequests() {
  const withCourse = OV.requests.filter((r) => r.course_id);
  const outside = OV.requests.filter((r) => !r.course_id);
  const opts = courseOptions();
  pane().innerHTML = `<div class="card"><h2>طلبات الانضمام برمز دورة</h2>
  ${withCourse.length ? `<div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>الدورة</th><th>التاريخ</th><th></th></tr>
  ${withCourse.map((r) => `<tr><td>${esc(r.name)} ${r.status === 'active' ? '<span class="badge">متدرب حالي</span>' : ''}</td><td dir="ltr">${esc(r.emp_id)}</td><td>${esc(r.course_title)}</td><td class="small">${esc(r.created_at.slice(0, 16))}</td>
  <td class="actions"><button class="btn small ok" onclick="approve(${r.user_id},${r.course_id})">اعتماد</button><button class="btn small bad" onclick="reject(${r.user_id},${r.course_id})">رفض</button></td></tr>`).join('')}</table></div>` : '<p class="muted">لا توجد طلبات.</p>'}</div>
  ${OV.perms.chief ? '' : '<!--'}<div class="card"><h2>خارج الدورات</h2><p class="muted small">سجّلوا بدون رمز دورة صحيح. لا يدخلون أي دورة حتى تعتمدهم وتختار دورتهم، أو ترفضهم.</p>
  ${outside.length ? `<div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>التاريخ</th><th>إضافة إلى دورة</th><th></th></tr>
  ${outside.map((r) => `<tr><td>${esc(r.name)}</td><td dir="ltr">${esc(r.emp_id)}</td><td class="small">${esc(r.created_at.slice(0, 16))}</td>
  <td><select id="c${r.user_id}"><option value="">— اختر —</option>${opts}</select></td>
  <td class="actions"><button class="btn small ok" onclick="approve(${r.user_id}, document.getElementById('c${r.user_id}').value)">اعتماد</button><button class="btn small bad" onclick="reject(${r.user_id})">رفض</button></td></tr>`).join('')}</table></div>` : '<p class="muted">لا يوجد أحد خارج الدورات.</p>'}</div>${OV.perms.chief ? '' : '-->'}`;
}
window.approve = async (uid, cid) => {
  if (!cid) return alert('اختر الدورة أولاً');
  try { await api('/admin/approve', { body: { user_id: uid, course_id: Number(cid) } }); viewAdmin('requests'); } catch (x) { alert(x.message); }
};
window.reject = async (uid, cid) => {
  if (!confirm('رفض هذا الطلب؟')) return;
  try { await api('/admin/reject', { body: { user_id: uid, course_id: cid || null } }); viewAdmin('requests'); } catch (x) { alert(x.message); }
};

function tabCourses() {
  const ord = Object.keys(TYPES);
  const list = OV.courses.slice().sort((x, y) => x.archived - y.archived || ord.indexOf(x.type) - ord.indexOf(y.type) || y.id - x.id).map((c) => `<div class="course" style="${c.archived ? 'opacity:.55' : ''}">
    <span class="type">${esc(TYPES[c.type].label)}</span><b>${esc(c.title)}</b>
    <span class="small muted">${esc(c.start_date || '')}${c.end_date ? ' — ' + esc(c.end_date) : ''}</span>
    <div>رمز التسجيل: <span class="code">${esc(c.join_code)}</span></div>
    <div class="small">المدربون: ${c.instructors ? esc(c.instructors) : '<span class="badge warn">لم يُعيَّن</span>'}</div>
    <div class="small">${c.members} متدرب ${c.pending ? `· <span class="badge warn">${c.pending} بانتظار</span>` : ''}
      · التسجيل ${c.reg_open ? '<span class="badge ok">مفتوح</span>' : '<span class="badge bad">مغلق</span>'} ${c.archived ? '<span class="badge">مؤرشفة</span>' : ''}</div>
    <div class="actions"><button class="btn small" onclick="members(${c.id})">المتدربون</button>${OV.perms.chief ? `<button class="btn small ghost" onclick="assignInstr(${c.id})">تعيين المدربين</button>` : ''}${c.type === 'OJTIR' ? '<a class="btn small ghost" href="/ojti-refresher/admin">تقرير التمارين</a>' : ''}${LMS_OF[c.type] ? `<a class="btn small ghost" href="/${LMS_OF[c.type]}/admin?course=${c.id}">تقرير الدروس ${LMS_OF[c.type]}</a>` : ''}
    <button class="btn small ghost" onclick="patchCourse(${c.id},{reg_open:${c.reg_open ? 0 : 1}})">${c.reg_open ? 'إغلاق التسجيل' : 'فتح التسجيل'}</button>
    <button class="btn small ghost" onclick="if(confirm('إنشاء رمز جديد؟ الرمز القديم يتوقف.'))patchCourse(${c.id},{new_code:1})">رمز جديد</button>
    <button class="btn small ghost" onclick="patchCourse(${c.id},{archived:${c.archived ? 0 : 1}})">${c.archived ? 'استعادة' : 'أرشفة'}</button></div>
    ${c.archived ? '' : `<div class="small" style="margin-top:6px">إتاحة مؤقتة: ${(c.grants ? c.grants.split(',') : []).map((g) => { const [t, until] = g.split('|'); return `<span class="badge ok" title="حتى ${esc(until)} UTC">${esc(t)} حتى ${esc(until.slice(0, 10))} <a href="#" onclick="event.preventDefault();if(confirm('إلغاء إتاحة ${esc(t)}؟'))patchCourse(${c.id},{revoke:'${esc(t)}'})">✕</a></span>`; }).join(' ') || '<span class="muted">لا يوجد</span>'}
      <select id="gt${c.id}">${['TWR', 'APP', 'APS', 'ACS', 'ACP'].filter((t) => t !== c.type).map((t) => `<option value="${t}">${t}</option>`).join('')}</select>
      <input id="gd${c.id}" type="number" min="1" max="90" value="7" style="width:60px"> يوم
      <button class="btn small ghost" onclick="patchCourse(${c.id},{grant:{type:document.getElementById('gt${c.id}').value,days:+document.getElementById('gd${c.id}').value}})">إتاحة لمتدربي الدورة</button></div>`}</div>`).join('');
  pane().innerHTML = `${OV.perms.courses ? '' : '<!--'}<div class="card"><h2>دورة جديدة</h2><form id="f"><div class="row">
    <div><label>النوع</label><select name="type">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}">${esc(t.label)}</option>`).join('')}</select></div>
    <div><label>اسم الدفعة</label><input name="title" placeholder="مثال: ACS — دفعة يناير 2027" required></div></div>
    <div class="row"><div><label>تاريخ البداية</label><input name="start_date" type="date"></div><div><label>تاريخ النهاية</label><input name="end_date" type="date"></div></div>
    <div id="m"></div><button class="btn full">إنشاء الدورة ورمز التسجيل</button></form></div>${OV.perms.courses ? '' : '-->'}
    <div class="grid">${list || '<p class="muted">لا توجد دورات.</p>'}</div>`;
  const cf = document.getElementById('f'); if (cf) cf.onsubmit = async (e) => {
    e.preventDefault();
    try { await api('/admin/courses', { body: form(e.target) }); viewAdmin('courses'); } catch (x) { msg(document.getElementById('m'), x.message); }
  };
}
window.patchCourse = async (id, b) => { await api('/admin/courses/' + id, { method: 'PATCH', body: b }); viewAdmin('courses'); };
window.members = async (cid) => {
  const c = OV.courses.find((x) => x.id === cid);
  const { members } = await api(`/admin/courses/${cid}/members`);
  const others = OV.courses.filter((x) => !x.archived && x.id !== cid);
  const ES = { approved: ['مسجّل', 'ok'], pending: ['بانتظار', 'warn'], transferred: ['نُقل', ''], removed: ['أُزيل', 'bad'], rejected: ['مرفوض', 'bad'] };
  const nAp = members.filter((u) => u.enroll_status === 'approved').length; const pend = members.filter((u) => u.enroll_status === 'pending');
  const rest = members.filter((u) => u.enroll_status !== 'pending');
  openModal(`<h2>${esc(c.title)}</h2><div>رمز الدورة: <span class="code">${esc(c.join_code)}</span> · الملتحقون فعلياً: <b>${nAp}</b> · طلبات الانضمام: <b>${pend.length}</b></div>
  ${pend.length ? `<h3 style="margin-top:12px">طلبات الانضمام</h3><div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>التاريخ</th><th></th></tr>
  ${pend.map((u) => `<tr><td>${esc(u.name)}</td><td dir="ltr">${esc(u.emp_id)}</td><td class="small">${esc((u.enrolled_at || '').slice(0, 16))}</td>
  <td class="actions"><button class="btn small ok" onclick="approveIn(${u.id},${cid})">اعتماد</button><button class="btn small bad" onclick="rejectIn(${u.id},${cid})">رفض</button></td></tr>`).join('')}</table></div>` : ''}
  <h3 style="margin-top:12px">المشاركون</h3><p class="small muted">السجلات محفوظة دائماً: المنقول والمُزال يبقى ظاهراً هنا وفي سجله.</p>
  <div class="actions" style="margin-bottom:8px"><button class="btn small ghost" onclick="exportCourse(${cid})">تنزيل سجل الدورة (Excel)</button></div>
  <div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>في الدورة</th><th></th></tr>
  ${rest.map((u) => { const [t, k] = ES[u.enroll_status] || [u.enroll_status, '']; const nm = esc(u.name).replace(/'/g, ''); return `<tr><td>${esc(u.name)}${u.must_change ? ' <span class="badge warn">لم يغيّر المؤقتة</span>' : ''}${u.status !== 'active' ? ' ' + badge(u.status) : ''}</td><td dir="ltr">${esc(u.emp_id)}</td>
  <td><span class="badge ${k}">${t}</span></td>
  <td class="actions"><button class="btn small" onclick="record(${u.id})">السجل</button>
  ${u.enroll_status === 'approved' ? `${OV.perms.transfer && others.length ? `<select id="tr${u.id}" style="width:auto"><option value="">نقل إلى…</option>${others.map((o) => `<option value="${o.id}">${esc(o.title)}</option>`).join('')}</select><button class="btn small ghost" onclick="transfer(${u.id},${cid},'${nm}')">نقل</button>` : ''}
  <button class="btn small ghost" onclick="resetPw(${u.id},'${nm}')">كلمة مرور مؤقتة</button>
  <button class="btn small bad" onclick="removeMember(${cid},${u.id})">إزالة</button>` : ''}</td></tr>`; }).join('') || '<tr><td colspan=4 class="muted">لا يوجد متدربون.</td></tr>'}</table></div>`);
};
window.approveIn = async (uid, cid) => { try { await api('/admin/approve', { body: { user_id: uid, course_id: cid } }); OV = await api('/admin/overview'); if (/tab=users/.test(location.hash)) tabUsers(); members(cid); } catch (x) { alert(x.message); } };
window.rejectIn = async (uid, cid) => { if (!confirm('رفض طلب الانضمام؟')) return; try { await api('/admin/reject', { body: { user_id: uid, course_id: cid } }); OV = await api('/admin/overview'); if (/tab=users/.test(location.hash)) tabUsers(); members(cid); } catch (x) { alert(x.message); } };
window.transfer = async (uid, from, name) => {
  const to = Number(document.getElementById('tr' + uid).value); if (!to) return alert('اختر الدورة المنقول إليها');
  const dest = OV.courses.find((x) => x.id === to);
  const note = prompt(`نقل ${name} إلى «${dest.title}». سبب النقل (اختياري):`, ''); if (note === null) return;
  try { await api('/admin/transfer', { body: { user_id: uid, from_course_id: from, to_course_id: to, note } }); OV = await api('/admin/overview'); members(from); } catch (x) { alert(x.message); }
};
window.assignInstr = async (cid) => {
  const c = OV.courses.find((x) => x.id === cid); const { instructors } = await api('/admin/instructors');
  const cur = String(c.instructor_ids || '').split(',').map(Number);
  openModal(`<h2>مدربو: ${esc(c.title)}</h2><p class="small muted">المدرب يرى دوراته فقط: طلباتها ومتدربيها وسجلاتهم.</p>
  ${instructors.filter((i) => i.status === 'active').map((i) => `<label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" style="width:auto" class="ai" value="${i.id}" ${cur.includes(i.id) ? 'checked' : ''}> ${esc(i.name)} <span class="small muted">${i.role === 'chief' ? 'رئيس المدربين' : 'مدرب'}</span></label>`).join('')}
  <button class="btn full" id="saveAI">حفظ</button>`);
  document.getElementById('saveAI').onclick = async () => {
    const ids = [...document.querySelectorAll('.ai:checked')].map((x) => Number(x.value));
    await api(`/admin/courses/${cid}/instructors`, { method: 'PUT', body: { user_ids: ids } }); closeModal(); viewAdmin('courses');
  };
};
const EVT = { approved: 'اعتُمد في الدورة', rejected: 'رُفض طلبه', removed: 'أُزيل من الدورة', transferred_out: 'نُقل من الدورة', transferred_in: 'نُقل إلى الدورة', rostered: 'أُضيف من قائمة' };
window.record = async (uid) => {
  let d; try { d = await api('/admin/trainee/' + uid); } catch (x) { return alert(x.message); }
  window.LAST_RECORD = d; const t = d.trainee;
  openModal(`<h2>سجل المتدرب: ${esc(t.name)}</h2><p class="small muted" dir="ltr">${esc(t.emp_id)}</p>
  <p class="small">${badge(t.status)} · سُجّل ${esc((t.created_at || '').slice(0, 10))} · آخر دخول ${esc((t.last_login || '—').slice(0, 16))}${d.voice ? ` · دقة التعرف على الصوت ${d.voice.n ? Math.round(100 * d.voice.ok / d.voice.n) : 0}% (${d.voice.ok}/${d.voice.n})` : ''}</p>
  <div class="actions"><button class="btn small" onclick="exportRecord()">تنزيل السجل (Excel)</button></div>
  <h3 style="margin-top:12px">الدورات</h3><div class="scroll"><table class="tbl"><tr><th>الدورة</th><th>النوع</th><th>الحالة</th><th>التاريخ</th></tr>
  ${d.enrollments.map((e) => `<tr><td>${esc(e.title)}${e.archived ? ' <span class="badge">مؤرشفة</span>' : ''}</td><td>${e.type}</td><td>${esc(({ approved: 'مسجّل', pending: 'بانتظار', transferred: 'نُقل', removed: 'أُزيل', rejected: 'مرفوض' })[e.status] || e.status)}</td><td class="small">${esc((e.created_at || '').slice(0, 10))}</td></tr>`).join('') || '<tr><td colspan=4>—</td></tr>'}</table></div>
  <h3 style="margin-top:12px">السجل الإداري</h3><div class="scroll"><table class="tbl"><tr><th>التاريخ</th><th>الإجراء</th><th>الدورة</th><th>بواسطة</th><th>ملاحظة</th></tr>
  ${d.events.map((e) => `<tr><td class="small">${esc(e.at.slice(0, 16))}</td><td>${esc(EVT[e.action] || e.action)}</td><td>${esc(e.course_title || '')}${e.from_title ? ' ← من ' + esc(e.from_title) : ''}</td><td>${esc(e.by_name || '')}</td><td class="small">${esc(e.note || '')}</td></tr>`).join('') || '<tr><td colspan=5>—</td></tr>'}</table></div>
  <h3 style="margin-top:12px">التمارين والتقييم (${d.log.length})</h3>${perfSummary(d.log)}${logTable(d.log, false)}

  ${d.ojtir.length ? `<h3 style="margin-top:12px">تمارين OJTI Refresher</h3><table class="tbl"><tr><th>الدورة</th><th>التمرين</th><th>صحيح من أول محاولة</th></tr>${d.ojtir.map((o) => `<tr><td>${esc(o.course_title || '')}</td><td>${esc(o.ex)}</td><td>${o.first_correct}/${o.items}</td></tr>`).join('')}</table>` : ''}
  ${d.lms && d.lms.length ? `<h3 style="margin-top:12px">051 — الدروس والاختبارات</h3><table class="tbl"><tr><th>الدورة</th><th>الاختبار</th><th>المحاولات</th><th>أفضل نتيجة</th><th>الحالة</th></tr>${d.lms.map((o) => `<tr><td>${esc(o.course_title || '')}</td><td dir="ltr">${esc(o.quiz)}</td><td>${o.attempts}</td><td>${o.best}%</td><td>${o.passed ? '<span class="badge ok">ناجح</span>' : '<span class="badge warn">لم يجتز</span>'}</td></tr>`).join('')}</table>` : ''}`);
};
window.exportRecord = () => {
  const d = window.LAST_RECORD; if (!d) return; const t = d.trainee; const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  const add = (name, rows) => XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows.length ? rows : [{ '—': '' }]), name);
  add('المتدرب', [{ 'الاسم': t.name, 'الرقم': t.emp_id, 'الحالة': t.status, 'تاريخ التسجيل': t.created_at, 'آخر دخول': t.last_login || '', 'دقة الصوت': d.voice && d.voice.n ? Math.round(100 * d.voice.ok / d.voice.n) + '%' : '' }]);
  add('الدورات', d.enrollments.map((e) => ({ 'الدورة': e.title, 'النوع': e.type, 'الحالة': e.status, 'من': e.start_date || '', 'إلى': e.end_date || '', 'التاريخ': e.created_at })));
  add('السجل الإداري', d.events.map((e) => ({ 'التاريخ': e.at, 'الإجراء': EVT[e.action] || e.action, 'الدورة': e.course_title || '', 'من دورة': e.from_title || '', 'بواسطة': e.by_name || '', 'ملاحظة': e.note || '' })));
  add('التمارين والتقييم', d.log.map(exportRow));
  if (d.ojtir.length) add('OJTI Refresher', d.ojtir.map((o) => ({ 'الدورة': o.course_title || '', 'التمرين': o.ex, 'البنود': o.items, 'صحيح من أول محاولة': o.first_correct, 'صحيح نهائياً': o.correct })));
  if (d.lms && d.lms.length) add('051 الاختبارات', d.lms.map((o) => ({ 'الدورة': o.course_title || '', 'الاختبار': o.quiz, 'المحاولات': o.attempts, 'أفضل نتيجة %': o.best, 'الحالة': o.passed ? 'ناجح' : 'لم يجتز' })));
  XLSX.writeFile(wb, `record-${t.emp_id}.xlsx`);
};
window.exportCourse = async (cid) => {
  const c = OV.courses.find((x) => x.id === cid); const { members } = await api(`/admin/courses/${cid}/members`); const { log } = await api('/admin/log');
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(members.map((u) => ({ 'الاسم': u.name, 'الرقم': u.emp_id, 'في الدورة': u.enroll_status, 'الحساب': u.status, 'آخر دخول': u.last_login || '' }))), 'المتدربون');
  const L = log.filter((l) => l.course_id === cid);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(L.length ? L.map(exportRow) : [{ '—': '' }]), 'التمارين والتقييم');
  XLSX.writeFile(wb, `course-${c.join_code}.xlsx`);
};
window.removeMember = async (cid, uid) => { if (!confirm('إزالة المتدرب من الدورة؟ سجله يبقى محفوظاً.')) return; await api(`/admin/courses/${cid}/members/${uid}`, { method: 'DELETE' }); members(cid); };
window.resetPw = async (uid, name) => {
  if (!confirm(`إنشاء كلمة مرور مؤقتة لـ ${name}؟`)) return;
  const d = await api('/admin/reset-password', { body: { user_id: uid } });
  openModal(`<h2>كلمة المرور المؤقتة</h2><p>${esc(name)}</p><p class="temp">${esc(d.temp_password)}</p><p class="small muted">سيُطلب منه تغييرها عند أول دخول.</p>`);
};

// ----- roster upload -----
let ROWS = [];
function tabUpload() {
  const active = OV.courses.filter((c) => !c.archived);
  if (!active.length) { pane().innerHTML = '<div class="card"><p>أنشئ دورة أولاً من تبويب «الدورات».</p></div>'; return; }
  pane().innerHTML = `<div class="card"><h2>رفع قائمة المتدربين</h2>
  <p class="muted small">ملف Excel (‎.xlsx أو ‎.csv) فيه عمود للاسم وعمود للرقم، وعمود اختياري لرمز الدورة. ملفات PDF تُقرأ إذا كانت نصية (مُصدَّرة من نظام)، لا صوراً ممسوحة. تُراجع الأسماء قبل الحفظ.</p>
  <p><a class="btn small ghost" href="/assets/roster-template.xlsx" download>تنزيل نموذج Excel</a></p>
  <div class="row"><div><label>الدورة (لكل صف ليس فيه رمز دورة)</label><select id="cid">${courseOptions()}</select></div>
  <div><label>الملف</label><input type="file" id="file" accept=".xlsx,.xls,.csv,.pdf"></div></div><div id="m"></div><div id="preview"></div></div>`;
  document.getElementById('file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; const m = document.getElementById('m'); msg(m, 'جارٍ قراءة الملف…', 'info');
    try {
      const cells = /\.pdf$/i.test(f.name) ? await readPdf(f) : await readSheet(f);
      ROWS = toRecords(cells);
      msg(m, ROWS.length ? `قُرئ ${ROWS.length} صفاً. راجع الأسماء وعدّلها قبل الحفظ.` : 'لم أجد أسماء وأرقاماً في الملف. تأكد من الأعمدة أو استخدم النموذج.', ROWS.length ? 'ok' : 'err');
      drawPreview();
    } catch (x) { msg(m, 'تعذّرت قراءة الملف: ' + x.message); }
  };
}
function drawPreview() {
  const el = document.getElementById('preview');
  if (!ROWS.length) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="scroll"><table class="tbl"><tr><th>#</th><th>الاسم</th><th>الرقم</th><th>رمز الدورة (اختياري)</th><th></th></tr>
  ${ROWS.map((r, i) => `<tr><td>${i + 1}</td><td><input value="${esc(r.name)}" oninput="ROWS[${i}].name=this.value"></td>
  <td><input dir="ltr" value="${esc(r.emp_id)}" oninput="ROWS[${i}].emp_id=this.value"></td>
  <td><input dir="ltr" value="${esc(r.code)}" oninput="ROWS[${i}].code=this.value"></td>
  <td><button class="btn small ghost" onclick="ROWS.splice(${i},1);drawPreview()">حذف</button></td></tr>`).join('')}</table></div>
  <div class="actions" style="margin-top:10px"><button class="btn ghost" onclick="ROWS.push({name:'',emp_id:'',code:''});drawPreview()">إضافة صف</button>
  <button class="btn ok" id="save">حفظ وإنشاء الحسابات (${ROWS.length})</button></div><div id="res"></div>`;
  document.getElementById('save').onclick = saveRoster;
}
window.drawPreview = drawPreview;
async function saveRoster() {
  const btn = document.getElementById('save'); btn.disabled = true;
  const cid = Number(document.getElementById('cid').value); const all = [];
  try {
    for (let i = 0; i < ROWS.length; i += 25) {
      btn.textContent = `جارٍ الحفظ… ${Math.min(i + 25, ROWS.length)}/${ROWS.length}`;
      const d = await api('/admin/roster', { body: { course_id: cid, rows: ROWS.slice(i, i + 25) } });
      all.push(...d.results);
    }
  } catch (x) { alert(x.message); }
  btn.textContent = 'تم الحفظ';
  const made = all.filter((r) => r.result === 'created').length, enr = all.filter((r) => r.result === 'enrolled').length, bad = all.filter((r) => r.result === 'error').length;
  window.LAST_RESULTS = all;
  document.getElementById('res').innerHTML = `<div class="msg ok">حسابات جديدة: ${made} · أُضيفوا إلى الدورة (لديهم حساب مسبقاً): ${enr} ${bad ? `· <b style="color:var(--bad)">أخطاء: ${bad}</b>` : ''}</div>
  <button class="btn" onclick="downloadResults()">تنزيل الأسماء وكلمات المرور المؤقتة (Excel)</button>
  <div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>الدورة</th><th>النتيجة</th><th>كلمة المرور المؤقتة</th></tr>
  ${all.map((r) => `<tr><td>${esc(r.name)}</td><td dir="ltr">${esc(r.emp_id)}</td><td>${esc(r.course)}</td>
  <td>${r.result === 'created' ? '<span class="badge ok">حساب جديد</span>' : r.result === 'enrolled' ? '<span class="badge">أُضيف للدورة</span>' : `<span class="badge bad">${esc(r.error)}</span>`}</td>
  <td dir="ltr"><b>${esc(r.temp_password || '')}</b></td></tr>`).join('')}</table></div>`;
}
window.downloadResults = () => {
  const rows = (window.LAST_RESULTS || []).map((r) => ({ 'الاسم': r.name, 'الرقم': r.emp_id, 'الدورة': r.course,
    'النتيجة': r.result === 'created' ? 'حساب جديد' : r.result === 'enrolled' ? 'أضيف للدورة' : r.error, 'كلمة المرور المؤقتة': r.temp_password || '' }));
  const ws = XLSX.utils.json_to_sheet(rows); ws['!cols'] = [{ wch: 32 }, { wch: 14 }, { wch: 28 }, { wch: 18 }, { wch: 20 }];
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] }; XLSX.utils.book_append_sheet(wb, ws, 'كلمات المرور');
  XLSX.writeFile(wb, `passwords-${new Date().toISOString().slice(0, 10)}.xlsx`);
};

// file readers → array of rows (array of cell strings)
async function readSheet(f) {
  const wb = XLSX.read(await f.arrayBuffer(), { type: 'array' });
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' }).map((r) => r.map((c) => String(c).normalize('NFKC').trim()));
}
async function readPdf(f) {
  const lib = window['pdfjs-dist/build/pdf'];
  lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  const doc = await lib.getDocument({ data: await f.arrayBuffer() }).promise; const rows = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const tc = await (await doc.getPage(i)).getTextContent(); const lines = {};
    for (const it of tc.items) { if (!it.str.trim()) continue; const y = Math.round(it.transform[5] / 4); (lines[y] ||= []).push({ x: it.transform[4], w: it.width || 0, s: it.str }); }
    for (const y of Object.keys(lines).map(Number).sort((a, b) => b - a)) {
      const items = lines[y]; const ar = items.some((t) => /[؀-ۿﭐ-﻿]/.test(t.s));
      items.sort((a, b) => (ar ? b.x - a.x : a.x - b.x));
      // merge adjacent text pieces into cells: split on wide gaps
      const cells = []; let cur = ''; let prev = null;
      for (const t of items) {
        const gap = prev ? (ar ? prev.x - (t.x + t.w) : t.x - (prev.x + prev.w)) : 0;
        if (prev && gap > 14 && cur) { cells.push(cur.trim()); cur = ''; }
        cur += (cur && gap > 1 ? ' ' : '') + t.s; prev = t;
      }
      if (cur.trim()) cells.push(cur.trim());
      rows.push(cells.map((c) => c.normalize('NFKC')));
    }
  }
  return rows;
}
const digits = (s) => String(s).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const isId = (s) => /^[A-Z]{0,3}\d{4,15}$/i.test(digits(s).replace(/\s/g, ''));
const isCode = (s) => /^(APS|ACS|ACP|TWR|OJTI|OJTIR|BASIC|APP)-[A-Z0-9]{4}$/i.test(String(s).trim());
const isName = (s) => /[A-Za-z؀-ۿ]{2,}/.test(s) && String(s).trim().length >= 5 && !isCode(s);
function toRecords(rows) {
  // 1) header row?
  let hi = -1, cn = -1, ci = -1, cc = -1;
  for (let i = 0; i < Math.min(rows.length, 15); i++) {
    const r = rows[i]; const n = r.findIndex((c) => /(الاسم|اسم المتدرب|^اسم|name)/i.test(c));
    const d = r.findIndex((c, k) => k !== n && /(الرقم|رقم|\bid\b|number|staff|employee)/i.test(c) && !/(تسلسل|^م$|^no\.?$|^#$)/i.test(c));
    if (n >= 0 && d >= 0) { hi = i; cn = n; ci = d; cc = r.findIndex((c) => /(الدورة|رمز|course|code)/i.test(c)); break; }
  }
  const out = []; const seen = new Set();
  const push = (name, id, code) => {
    id = digits(id).replace(/\s/g, '').toUpperCase(); name = String(name).replace(/\s+/g, ' ').trim().replace(/^\d{1,3}[\s.\-)]+/, '').trim();
    if (!name || !id || seen.has(id)) return; seen.add(id); out.push({ name, emp_id: id, code: isCode(code || '') ? String(code).trim().toUpperCase() : '' });
  };
  if (hi >= 0) {
    for (const r of rows.slice(hi + 1)) if (r[cn] && r[ci] && isId(r[ci])) push(r[cn], r[ci], cc >= 0 ? r[cc] : '');
    if (out.length) return out;
  }
  // 2) no header: guess per row
  for (const r of rows) {
    const id = r.find(isId);
    const name = r.filter((c) => isName(c) && !isId(c)).sort((a, b) => b.length - a.length)[0];
    if (id && name) push(name, id, r.find(isCode));
    else if (!id && r.length === 1) { // PDF line merged into one cell: "name 12345"
      const mt = digits(r[0]).match(/([A-Z]{0,3}\d{4,15})/i);
      if (mt) { const nm = digits(r[0]).replace(mt[1], '').replace(/^\s*\d{1,3}[\s.\-)]+/, '').replace(/[|]/g, ' '); if (isName(nm)) push(nm, mt[1], ''); }
    }
  }
  return out;
}

// ----- users -----
function tabUsers() {
  const ord = Object.keys(TYPES);
  const act = OV.courses.filter((c) => !c.archived).sort((x, y) => ord.indexOf(x.type) - ord.indexOf(y.type) || y.id - x.id);
  const old = OV.courses.filter((c) => c.archived);
  const chip = (c) => `<button class="course" style="text-align:start;cursor:pointer;width:100%;${c.archived ? 'opacity:.6' : ''}" onclick="members(${c.id})">
    <span class="type">${esc(TYPES[c.type] ? TYPES[c.type].label : c.type)}</span><b>${esc(c.title)}</b>
    <div>رمز الدورة: <span class="code">${esc(c.join_code)}</span></div>
    <div class="small">الملتحقون فعلياً: <b>${c.members}</b>${c.pending ? ` · <span class="badge warn">${c.pending} طلب انضمام</span>` : ' · لا طلبات'}${c.archived ? ' · <span class="badge">مؤرشفة</span>' : ''}</div></button>`;
  pane().innerHTML = `<div class="card"><h2>الدورات</h2><p class="small muted">اضغط على الدورة لعرض المشاركين فيها وطلبات الانضمام إليها.</p>
  <div class="grid">${act.map(chip).join('') || '<p class="muted">لا توجد دورات فعّالة.</p>'}</div>
  ${old.length ? `<details style="margin-top:10px"><summary class="small">الدورات المؤرشفة (${old.length})</summary><div class="grid" style="margin-top:8px">${old.map(chip).join('')}</div></details>` : ''}</div>
  <details class="card"><summary><b>${OV.perms.chief ? 'البحث في كل الحسابات' : 'البحث في متدربي دوراتك'}</b></summary><div style="margin-top:10px">
  <p class="small muted">سجل كل متدرب محفوظ دائماً: دوراته، والنقل والإزالة، وتمارينه ونتائجه، حتى بعد أرشفة الدورة.</p>
  <form id="s" class="row"><input name="q" placeholder="ابحث بالاسم أو الرقم أو البريد"><button class="btn" style="flex:0">بحث</button></form><div id="list"></div></div></details>`;
  const ROLE = { chief: 'رئيس المدربين', instructor: 'مدرب', trainee: 'متدرب' };
  const load = async (q = '') => {
    const { users } = await api('/admin/users?q=' + encodeURIComponent(q));
    document.getElementById('list').innerHTML = `<div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>البريد</th><th>الدور</th><th>الحالة</th><th>الدورات</th><th></th></tr>
    ${users.map((u) => `<tr><td>${esc(u.name)}${u.must_change ? ' <span class="badge warn">مؤقتة</span>' : ''}</td><td dir="ltr">${esc(u.emp_id)}</td><td dir="ltr" class="small">${esc(u.email || '—')}${u.email && !u.email_verified ? ' <span class="badge warn">غير مؤكد</span>' : ''}</td>
    <td>${ROLE[u.role] || u.role}</td><td>${badge(u.status)}</td><td class="small">${esc(u.courses || '—')}</td>
    <td class="actions">${u.role === 'trainee' ? `<button class="btn small" onclick="record(${u.id})">السجل</button>` : ''}
    <button class="btn small ghost" onclick="resetPw(${u.id},'${esc(u.name).replace(/'/g, '')}')">كلمة مرور مؤقتة</button>
    ${u.id !== ME.id ? (u.status === 'disabled' ? `<button class="btn small" onclick="setStatus(${u.id},'active')">تفعيل</button>` : `<button class="btn small bad" onclick="setStatus(${u.id},'disabled')">إيقاف</button>`) : ''}</td></tr>`).join('') || '<tr><td colspan=7 class="muted">لا توجد نتائج.</td></tr>'}</table></div>`;
  };
  window.setStatus = async (id, st) => { if (!confirm(st === 'disabled' ? 'إيقاف الحساب؟ سجله يبقى محفوظاً.' : 'تفعيل الحساب؟')) return; try { await api('/admin/user-status', { body: { user_id: id, status: st } }); load(); } catch (x) { alert(x.message); } };
  document.getElementById('s').onsubmit = (e) => { e.preventDefault(); load(form(e.target).q); };
  load();
}
async function tabStaff() {
  const { instructors } = await api('/admin/instructors');
  const chk = (i, k) => `<input type="checkbox" style="width:auto" ${i[k] ? 'checked' : ''} ${i.role === 'chief' ? 'disabled checked' : ''} onchange="setPerm(${i.id},'${k}',this.checked)">`;
  pane().innerHTML = `<div class="card"><h2>المدربون والصلاحيات</h2>
  <p class="small muted">يرى المدرب الدورات التي تعيّنه فيها فقط (من تبويب «الدورات» ← تعيين المدربين)، ويعتمد طلباتها ويطّلع على سجلات متدربيها. الصلاحيات الإضافية تمنحها أنت هنا.</p>
  <div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>الدور</th><th>دوراته</th><th>نقل المتدربين</th><th>رفع القوائم</th><th>إنشاء الدورات</th><th></th></tr>
  ${instructors.map((i) => `<tr><td>${esc(i.name)}${i.must_change ? ' <span class="badge warn">مؤقتة</span>' : ''} ${i.status !== 'active' ? badge(i.status) : ''}</td><td dir="ltr">${esc(i.emp_id)}</td>
  <td>${i.role === 'chief' ? '<b>رئيس المدربين</b>' : 'مدرب'}</td><td class="small">${esc(i.courses || '—')}</td>
  <td class="center">${chk(i, 'can_transfer')}</td><td class="center">${chk(i, 'can_roster')}</td><td class="center">${chk(i, 'can_courses')}</td>
  <td class="actions">${i.id !== ME.id ? `<button class="btn small ghost" onclick="setRole(${i.id},'${i.role === 'chief' ? 'instructor' : 'chief'}')">${i.role === 'chief' ? 'جعله مدرباً' : 'جعله رئيساً'}</button>
  <button class="btn small ghost" onclick="resetPw(${i.id},'${esc(i.name).replace(/'/g, '')}')">كلمة مرور مؤقتة</button>` : ''}</td></tr>`).join('')}</table></div></div>
  <div class="card"><h3>إضافة مدرب</h3><form id="i" class="row"><input name="name" placeholder="الاسم" required><input name="emp_id" dir="ltr" placeholder="الرقم الوظيفي" required><button class="btn" style="flex:0">إضافة</button></form><div id="im"></div></div>`;
  document.getElementById('i').onsubmit = async (e) => {
    e.preventDefault();
    try { const d = await api('/admin/instructors', { body: form(e.target) });
      if (d.promoted) { tabStaff(); return; }
      openModal(`<h2>أُنشئ حساب المدرب</h2><p class="temp">${esc(d.temp_password)}</p><p class="small muted">كلمة مرور مؤقتة، يغيّرها عند أول دخول. ثم عيّنه في دوراته من تبويب «الدورات».</p>`); tabStaff(); }
    catch (x) { msg(document.getElementById('im'), x.message); }
  };
}
window.setPerm = async (id, k, v) => { try { await api('/admin/instructors/' + id, { method: 'PATCH', body: { [k]: v } }); } catch (x) { alert(x.message); tabStaff(); } };
window.setRole = async (id, role) => { if (!confirm(role === 'chief' ? 'منحه صلاحيات رئيس المدربين كاملة؟' : 'إعادته مدرباً؟')) return; try { await api('/admin/instructors/' + id, { method: 'PATCH', body: { role } }); tabStaff(); } catch (x) { alert(x.message); } };
async function tabLog() {
  const { log } = await api('/admin/log'); window.LAST_LOG = log;
  const shown = window.ONLY_NA ? log.filter((l) => !l.a_overall && l.ended_at) : log;
  pane().innerHTML = `<div class="card"><h2>سجل التدريب والتقييم</h2><p class="muted small">كل تمرين: من تدرّب ومع من، والنتيجة الآلية من المحاكي، وتقييم المدرب حسب الكفاءات (ICAO Doc 10056). ${OV.perms.chief ? 'كل الدورات.' : 'دوراتك فقط.'}</p>
  <div class="actions" style="margin-bottom:8px;align-items:center"><button class="btn small ghost" onclick="exportLog()">تنزيل السجل (Excel)</button>
  <label class="small" style="display:flex;gap:6px;align-items:center;margin:0;font-weight:400"><input type="checkbox" style="width:auto" id="onlyNA" ${window.ONLY_NA ? 'checked' : ''}> المنتهية التي لم تُقيَّم فقط</label></div>
  ${logTable(shown, true)}</div>`;
  document.getElementById('onlyNA').onchange = (e) => { window.ONLY_NA = e.target.checked; tabLog(); };
}

// ---------- exercise results and competency assessment ----------
const COMPS = { C1: 'Situation awareness', C2: 'Traffic & capacity management', C3: 'Separation & conflict resolution', C4: 'Communication', C5: 'Coordination',
  C6: 'Non-routine situations', C7: 'Problem solving & decision making', C8: 'Self-management & development', C9: 'Workload management', C10: 'Teamwork' };
const LOGS = {};
function autoText(l) {
  const m = l.r_metrics || {};
  if (l.r_score !== null && l.r_score !== undefined) return `${l.r_score}/100 · ${l.r_pass ? 'PASS' : 'NOT YET'}${l.r_errors ? ` · ${l.r_errors} errors` : ''}`;
  if (m.alerts) { const n = Object.values(m.alerts).reduce((a, b) => a + (+b || 0), 0); return `${n ? n + ' alerts' : 'no alerts'}${m.voice ? ` · voice ${Math.round(100 * m.voice.understood / Math.max(1, m.voice.commands))}%` : ''}${m.completed === false ? ' · stopped early' : ''}`; }
  return l.ended_at ? '—' : 'in progress';
}
function autoBadge(l) {
  const t = autoText(l); const k = l.r_pass === 1 ? 'ok' : l.r_pass === 0 ? 'bad' : (l.r_metrics && l.r_metrics.alerts && Object.keys(l.r_metrics.alerts).length ? 'warn' : '');
  return `<span class="badge ${k}">${esc(t)}</span>`;
}
function assessBadge(l) {
  if (!l.a_overall && !(l.a_comps && Object.keys(l.a_comps).length)) return '';
  const ns = Object.entries(l.a_comps || {}).filter(([, v]) => v === 'NS').map(([k]) => k);
  return `<span class="badge ${l.a_overall === 'S' ? 'ok' : l.a_overall === 'NS' ? 'bad' : ''}">${l.a_overall === 'S' ? 'Satisfactory' : l.a_overall === 'NS' ? 'Not yet satisfactory' : 'Assessed'}</span>${ns.length ? ` <span class="small muted">NS: ${ns.join(' ')}</span>` : ''}`;
}
function logTable(log, withTrainee) {
  log.forEach((l) => { LOGS[l.id] = l; });
  if (!log.length) return '<p class="muted">لا توجد تمارين بعد.</p>';
  const staff = isStaff();
  return `<div class="scroll"><table class="tbl"><tr><th>التاريخ</th>${withTrainee ? '<th>المتدرب</th>' : ''}<th>الدورة</th><th>التمرين</th><th>مع</th><th>النتيجة الآلية</th><th>تقييم المدرب</th><th></th></tr>
  ${log.map((l) => `<tr data-ok="${l.a_overall ? 1 : 0}"><td class="small">${esc(l.started_at.slice(0, 16))}</td>${withTrainee ? `<td>${esc(l.name)} <span class="small muted">${esc(l.emp_id)}</span></td>` : ''}
  <td class="small">${esc(l.course_title || '')}<br><span class="muted">${esc(l.module)}</span></td><td>${esc(l.exercise)}</td><td class="small">${esc(l.partner)}<br><span class="muted">${esc(l.mode)}</span></td>
  <td>${autoBadge(l)}</td><td>${assessBadge(l) || (staff ? '<span class="muted small">لم يُقيَّم</span>' : '—')}</td>
  <td><button class="btn small ${l.a_overall || !staff ? 'ghost' : ''}" onclick="assess(${l.id})">${staff ? (l.a_overall ? 'عرض / تعديل' : 'تقييم') : 'عرض'}</button></td></tr>`).join('')}</table></div>`;
}
function perfSummary(log) {
  const done = log.filter((l) => l.ended_at || l.r_score !== null);
  if (!done.length) return '';
  const sc = log.filter((l) => l.r_score !== null && l.r_score !== undefined);
  const as = log.filter((l) => l.a_overall);
  const tally = {}; for (const l of log) for (const [k, v] of Object.entries(l.a_comps || {})) { tally[k] = tally[k] || { S: 0, NS: 0 }; tally[k][v]++; }
  const avg = sc.length ? Math.round(sc.reduce((a, l) => a + l.r_score, 0) / sc.length) : null;
  return `<div class="grid" style="margin:8px 0">
    <div class="course"><span class="type">تمارين منجزة</span><b style="font-size:22px">${done.length}</b></div>
    ${avg !== null ? `<div class="course"><span class="type">متوسط النتيجة الآلية (ACS / ACP)</span><b style="font-size:22px">${avg}/100</b><span class="small muted">PASS ${sc.filter((l) => l.r_pass).length} من ${sc.length}</span></div>` : ''}
    <div class="course"><span class="type">تقييمات المدرب</span><b style="font-size:22px">${as.length}</b><span class="small muted">Satisfactory ${as.filter((l) => l.a_overall === 'S').length} · Not yet ${as.filter((l) => l.a_overall === 'NS').length}</span></div>
  </div>${Object.keys(tally).length ? `<div class="scroll"><table class="tbl"><tr><th>الكفاءة</th><th>S</th><th>NS</th></tr>${Object.keys(COMPS).filter((k) => tally[k]).map((k) => `<tr><td>${k} · ${COMPS[k]}</td><td>${tally[k].S}</td><td>${tally[k].NS ? `<b style="color:var(--bad)">${tally[k].NS}</b>` : 0}</td></tr>`).join('')}</table></div>` : ''}`;
}
// errors recorded by the simulator, each with the traffic picture at that moment
const fmtTm = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
function errBlock(l) {
  const m = l.r_metrics || {}; const list = Array.isArray(m.errors) ? m.errors : [];
  if (!list.length) return l.r_detail ? `<details><summary class="small">تفاصيل الأخطاء</summary><div class="small" style="white-space:pre-wrap">${esc(l.r_detail.split(' | ').join('\n'))}</div></details>` : '';
  window.ERRS = list;
  return `<h3 style="margin-top:10px">مواضع الأخطاء (${list.length})</h3><p class="small muted">اضغط «الموضع» لترى صورة الحركة الجوية لحظة الخطأ وتتحقق منه.</p>
  <div class="scroll"><table class="tbl"><tr><th>الوقت</th><th>الطائرة</th><th>الخطأ</th><th>الكفاءة</th><th>المكان</th><th></th></tr>
  ${list.map((e, i) => `<tr><td class="small">T+${fmtTm(e.t)}</td><td dir="ltr">${esc(e.cs)}</td><td class="small" dir="ltr" style="text-align:left">${esc(e.text)}</td><td><span class="badge bad">${esc(e.c)} −${e.pts}</span></td><td class="small" dir="ltr">${esc(e.where || '')}</td>
  <td>${e.snap ? `<button class="btn small ghost" onclick="showSnap(${i})">الموضع</button>` : ''}</td></tr><tr id="snapRow${i}" hidden><td colspan="6" id="snap${i}"></td></tr>`).join('')}</table></div>`;
}
window.showSnap = (i) => {
  const row = document.getElementById('snapRow' + i); if (!row) return;
  row.hidden = !row.hidden; if (row.hidden) return;
  const e = window.ERRS[i]; document.getElementById('snap' + i).innerHTML = snapSvg(e) + (e.why ? `<p class="small" dir="ltr" style="text-align:left">${esc(e.why)}${e.fix ? '<br><b>How to avoid:</b> ' + esc(e.fix) : ''}</p>` : '');
};
function snapSvgM(e) {
  // tower exercises: positions in metres on the aerodrome (x along the runways), altitude above the aerodrome
  const sn = e.snap; const inv = sn.ac.filter((a) => sn.inv.includes(a.cs)); let focus = inv.length ? inv : sn.ac.slice(0, 1);
  const air = focus.some((a) => a.alt > 300); if (air) focus = focus.concat([{ x: 0, y: 200 }]); // keep the runways in the picture
  const cx = focus.reduce((s, a) => s + a.x, 0) / focus.length, cy = focus.reduce((s, a) => s + a.y, 0) / focus.length;
  let span = 0; for (const a of focus) for (const b of focus) span = Math.max(span, Math.hypot(a.x - b.x, a.y - b.y));
  const R = air ? Math.max(2600, span * 0.78) : Math.max(700, span * 0.9); const W = 340, k = (W / 2 - 20) / R;
  const X = (x) => W / 2 + (x - cx) * k, Y = (y) => W / 2 - (y - cy) * k;
  let g = `<rect width="${W}" height="${W}" fill="#0b1a24"/>`;
  for (const [x1, y1, x2, y2, w] of sn.geo || []) g += `<line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${w > 30 ? '#4b5a60' : '#2b3c44'}" stroke-width="${Math.max(1.5, w * k)}" stroke-linecap="round"/>`;
  for (const f of sn.fx || []) { const x = X(f.x), y = Y(f.y); if (x < 0 || x > W || y < 0 || y > W) continue; g += `<text x="${x + 4}" y="${y - 4}" fill="#8fb0aa" font-size="9">${esc(f.n)}</text>`; }
  if (inv.length === 2) { const [a, b] = inv; const d = Math.hypot(a.x - b.x, a.y - b.y); g += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="#ff5d4f" stroke-dasharray="4 3"/><text x="${(X(a.x) + X(b.x)) / 2 + 4}" y="${(Y(a.y) + Y(b.y)) / 2 - 4}" fill="#ffb3aa" font-size="11">${d >= 1852 ? (d / 1852).toFixed(1) + ' NM' : Math.round(d) + ' m'}</text>`; }
  for (const a of sn.ac) {
    const x = X(a.x), y = Y(a.y); if (x < -40 || x > W + 40 || y < -40 || y > W + 40) continue;
    const hot = sn.inv.includes(a.cs); const col = hot ? '#ff5d4f' : '#7cc6ff'; const L = (air ? 900 : 120) * k;
    g += `<line x1="${x}" y1="${y}" x2="${x + Math.sin(a.hdg * Math.PI / 180) * L}" y2="${y - Math.cos(a.hdg * Math.PI / 180) * L}" stroke="${col}"/><circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${col}" stroke-width="1.5"/>
      <text x="${x + 7}" y="${y - 4}" fill="${col}" font-size="11" font-weight="${hot ? 700 : 400}">${esc(a.cs)}</text><text x="${x + 7}" y="${y + 9}" fill="${col}" font-size="10">${a.alt > 50 ? a.alt + ' ft AGL' : 'GND'} · ${esc(a.st || '')}</text>`;
  }
  return `<div style="direction:ltr"><svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:${W}px;border-radius:8px;font-family:ui-monospace,monospace">${g}</svg>
    <div class="small muted">T+${fmtTm(sn.t)} · ${esc(e.where || '')} · aerodrome view (runways 28R/28L) · red = aircraft in the error</div></div>`;
}
function snapSvg(e) {
  if (e.snap && e.snap.u === 'm') return snapSvgM(e);
  const sn = e.snap; const inv = sn.ac.filter((a) => sn.inv.includes(a.cs)); const focus = inv.length ? inv : sn.ac.slice(0, 1);
  const cx = focus.reduce((s, a) => s + a.x, 0) / focus.length, cy = focus.reduce((s, a) => s + a.y, 0) / focus.length;
  let span = 0; for (const a of focus) for (const b of focus) span = Math.max(span, Math.hypot(a.x - b.x, a.y - b.y));
  const R = Math.max(12, Math.ceil(span * 1.8 / 5) * 5); const W = 340, k = (W / 2 - 20) / R;
  const X = (x) => W / 2 + (x - cx) * k, Y = (y) => W / 2 - (y - cy) * k;
  let g = `<rect width="${W}" height="${W}" fill="#0b1a24"/>`;
  for (let r = 5; r <= R; r += 5) g += `<circle cx="${W / 2}" cy="${W / 2}" r="${r * k}" fill="none" stroke="#1e3a4a" stroke-dasharray="3 4"/><text x="${W / 2 + 3}" y="${W / 2 - r * k + 11}" fill="#4d7286" font-size="9">${r} NM</text>`;
  g += `<text x="${W - 16}" y="16" fill="#4d7286" font-size="11">N↑</text>`;
  for (const f of sn.fx || []) { const x = X(f.x), y = Y(f.y); if (x < 0 || x > W || y < 0 || y > W) continue; g += `<path d="M${x} ${y - 5} L${x + 4.5} ${y + 3} L${x - 4.5} ${y + 3} Z" fill="none" stroke="#6f8f8a"/><text x="${x + 6}" y="${y + 4}" fill="#8fb0aa" font-size="9">${esc(f.n)}</text>`; }
  if (inv.length === 2) {
    const [a, b] = inv; const d = Math.hypot(a.x - b.x, a.y - b.y), dv = Math.abs(a.alt - b.alt);
    g += `<line x1="${X(a.x)}" y1="${Y(a.y)}" x2="${X(b.x)}" y2="${Y(b.y)}" stroke="#ff5d4f" stroke-dasharray="4 3"/><text x="${(X(a.x) + X(b.x)) / 2 + 4}" y="${(Y(a.y) + Y(b.y)) / 2 - 4}" fill="#ffb3aa" font-size="11">${d.toFixed(1)} NM · ${Math.round(dv / 100) * 100} ft</text>`;
  }
  for (const a of sn.ac) {
    const x = X(a.x), y = Y(a.y); if (x < -40 || x > W + 40 || y < -40 || y > W + 40) continue;
    const hot = sn.inv.includes(a.cs); const col = hot ? '#ff5d4f' : '#7cc6ff';
    const v = { x: Math.sin(a.hdg * Math.PI / 180) * 4, y: Math.cos(a.hdg * Math.PI / 180) * 4 };
    g += `<line x1="${x}" y1="${y}" x2="${X(a.x + v.x)}" y2="${Y(a.y + v.y)}" stroke="${col}"/><rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" fill="none" stroke="${col}" stroke-width="1.5"/>
      <text x="${x + 7}" y="${y - 4}" fill="${col}" font-size="11" font-weight="${hot ? 700 : 400}">${esc(a.cs)}</text><text x="${x + 7}" y="${y + 9}" fill="${col}" font-size="10">${a.alt >= 14500 ? 'FL' + String(Math.round(a.alt / 100)).padStart(3, '0') : Math.round(a.alt / 100) * 100 + ' ft'} · ${String(a.hdg % 360 || 360).padStart(3, '0')}°</text>`;
  }
  return `<div style="direction:ltr"><svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:${W}px;border-radius:8px;font-family:ui-monospace,monospace">${g}</svg>
    <div class="small muted">T+${fmtTm(sn.t)} · ${esc(e.where || '')} · lines show heading (4 NM) · red = aircraft in the error</div></div>`;
}
window.assess = (id) => {
  const l = LOGS[id]; if (!l) return; const m = l.r_metrics || {}; const staff = isStaff(); const c = l.a_comps || {};
  const ded = m.deductions ? Object.entries(m.deductions).filter(([, v]) => +v > 0).map(([k, v]) => `${k} ${COMPS[k] || ''}: −${v}`).join(' · ') : '';
  const alerts = m.alerts ? Object.entries(m.alerts).map(([k, v]) => `${k}: ${v}`).join(' · ') : '';
  const sel = (k) => `<select data-c="${k}" ${staff ? '' : 'disabled'} style="width:auto"><option value="">—</option><option value="S" ${c[k] === 'S' ? 'selected' : ''}>S</option><option value="NS" ${c[k] === 'NS' ? 'selected' : ''}>NS</option></select>`;
  const ta = (n, v, ph) => `<textarea id="${n}" rows="2" ${staff ? '' : 'readonly'} placeholder="${ph}" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit">${esc(v || '')}</textarea>`;
  openModal(`<h2>${esc(l.exercise)}</h2><p class="small muted">${esc(l.name || '')} ${esc(l.emp_id || '')} · ${esc(l.started_at.slice(0, 16))} · ${esc(l.course_title || '')} · مع: ${esc(l.partner || '—')}</p>
  <h3>النتيجة الآلية من المحاكي</h3><p>${autoBadge(l)}</p>
  ${ded ? `<p class="small">خصومات حسب الكفاءة: ${esc(ded)}</p>` : ''}${alerts ? `<p class="small">التنبيهات أثناء التمرين: ${esc(alerts)}</p>` : ''}
  ${m.transmissions ? `<p class="small">عدد إرسالات المراقب: ${m.transmissions}${m.voice ? ` · أوامر صوتية مفهومة ${m.voice.understood}/${m.voice.commands}` : ''}</p>` : ''}
  ${errBlock(l)}
  <h3 style="margin-top:12px">تقييم المدرب (الكفاءات)</h3>
  <div class="scroll"><table class="tbl"><tr><th>الكفاءة</th><th>S / NS</th></tr>${Object.entries(COMPS).map(([k, n]) => `<tr><td>${k} · ${n}</td><td>${sel(k)}</td></tr>`).join('')}</table></div>
  <label>النتيجة العامة للتمرين</label><select id="aOverall" ${staff ? '' : 'disabled'}><option value="">—</option><option value="S" ${l.a_overall === 'S' ? 'selected' : ''}>Satisfactory</option><option value="NS" ${l.a_overall === 'NS' ? 'selected' : ''}>Not yet satisfactory</option></select>
  <label>نقاط القوة</label>${ta('aStr', l.a_strengths, 'Strengths, by competency')}
  <label>مجالات التحسين (مع أمثلة: الوقت والنداء)</label>${ta('aImp', l.a_improve, 'Areas for improvement with specific examples')}
  <label>خطة المعالجة والمتابعة</label>${ta('aPlan', l.a_plan, 'Remedial plan and follow-up')}
  ${l.a_at ? `<p class="small muted">آخر تقييم: ${esc(l.a_by || '')} · ${esc(l.a_at.slice(0, 16))}</p>` : ''}
  ${staff ? '<div id="am"></div><button class="btn full" id="aSave">حفظ التقييم</button>' : ''}`);
  if (!staff) return;
  document.getElementById('aSave').onclick = async () => {
    const comps = {}; document.querySelectorAll('[data-c]').forEach((x) => { if (x.value) comps[x.dataset.c] = x.value; });
    try {
      await api('/admin/assessment/' + id, { method: 'PUT', body: { comps, overall: document.getElementById('aOverall').value, strengths: document.getElementById('aStr').value, improve: document.getElementById('aImp').value, plan: document.getElementById('aPlan').value } });
      closeModal();
      if (document.getElementById('onlyNA')) tabLog(); else if (window.LAST_RECORD && document.querySelector('#modal')) record(window.LAST_RECORD.trainee.id);
    } catch (x) { msg(document.getElementById('am'), x.message); }
  };
};
function exportRow(l) {
  const m = l.r_metrics || {};
  return { 'التاريخ': l.started_at, 'المتدرب': l.name || '', 'الرقم': l.emp_id || '', 'الدورة': l.course_title || '', 'الصفحة': l.module, 'التمرين': l.exercise, 'مع': l.partner, 'النمط': l.mode,
    'النتيجة الآلية': autoText(l), 'الأخطاء ومواضعها': Array.isArray(m.errors) ? m.errors.map((e) => `T+${fmtTm(e.t)} ${e.cs} ${e.text} (${e.c} -${e.pts}) ${e.where || ''}`).join(' | ') : (l.r_detail || ''), 'الخصومات/التنبيهات': m.deductions ? Object.entries(m.deductions).map(([k, v]) => `${k}:${v}`).join(' ') : m.alerts ? Object.entries(m.alerts).map(([k, v]) => `${k}:${v}`).join(' ') : '',
    ...Object.fromEntries(Object.keys(COMPS).map((k) => [k, (l.a_comps || {})[k] || ''])),
    'النتيجة العامة': l.a_overall === 'S' ? 'Satisfactory' : l.a_overall === 'NS' ? 'Not yet satisfactory' : '', 'نقاط القوة': l.a_strengths || '', 'التحسين': l.a_improve || '', 'خطة المعالجة': l.a_plan || '', 'المقيّم': l.a_by || '' };
}
window.exportLog = () => {
  const wb = XLSX.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet((window.LAST_LOG || []).map(exportRow)), 'التمارين والتقييم');
  XLSX.writeFile(wb, `training-log-${new Date().toISOString().slice(0, 10)}.xlsx`);
};
window.myRecord = async () => {
  const { log } = await api('/my-record');
  openModal(`<h2>تقاريري</h2>${perfSummary(log)}${logTable(log, false)}`);
};

window.addEventListener('hashchange', route);
route().catch((e) => { $app.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; });
