// ATC Training Portal — front end (no build step). Every account sees the same neutral identity.
const $app = document.getElementById('app');
const $nav = document.getElementById('nav');
let ME = null, COURSES = [], TYPES = {}, ACCESS = {}, AUD = 'public';
// one language for the whole site (Arabic or English), shared with the lesson pages
let LANG = (() => { try { return localStorage.getItem('b051-lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } })();
const tr = (ar, en) => (LANG === 'en' ? en : ar);
const storedLang = () => { try { return localStorage.getItem('b051-lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } };
function applyLang(l) { LANG = l; document.documentElement.lang = l; document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl'; }
function setLang(l) { try { localStorage.setItem('b051-lang', l); } catch {} applyLang(l); }
window.onLangChange = () => applyLang(storedLang());
// server messages are written in Arabic; the English interface shows their English version
const ERR_EN = {
  'يلزم تسجيل الدخول': 'Please sign in', 'البريد أو الرقم أو كلمة المرور غير صحيحة': 'The e-mail, number or password is not correct',
  'فعّل حسابك أولاً من الرابط المرسل إلى بريدك.': 'Activate your account first from the link sent to your e-mail.',
  'لم يُعتمد هذا التسجيل. راجع المدرب.': 'This registration was not approved. Contact your instructor.', 'الحساب موقوف. راجع المدرب.': 'This account is suspended. Contact your instructor.',
  'اكتب الاسم كاملاً': 'Write your full name', 'البريد الإلكتروني غير صحيح': 'The e-mail address is not valid', 'كلمة المرور 8 خانات على الأقل': 'The password needs at least 8 characters',
  'وافق على سياسة حماية البيانات للمتابعة': 'Accept the data protection policy to continue',
  'رمز الدورة غير صحيح أو التسجيل فيها مغلق. اتركه فارغاً للتسجيل بحساب عام.': 'The course code is wrong or registration is closed. Leave it empty to register a public account.',
  'اكتب الرقم الوظيفي / رقم المتدرب للتسجيل في الدورة': 'Enter your staff / trainee number to join the course',
  'الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)': 'The number is not valid (digits or English letters, 3 to 20 characters)',
  'التسجيل بالبريد غير متاح بعد: خدمة البريد غير مهيأة.': 'E-mail registration is not available yet: the mail service is not set up.',
  'هذا البريد مسجّل مسبقاً. ادخل به، أو اختر «نسيت كلمة المرور».': 'This e-mail is already registered. Sign in with it, or choose “Forgot your password”.',
  'هذا الرقم مسجّل مسبقاً. إذا سجّلك المدرب فادخل برقمك وكلمة المرور المؤقتة، ثم أضف بريدك.': 'This number is already registered. If your instructor registered you, sign in with your number and temporary password, then add your e-mail.',
  'رابط التفعيل غير صالح أو انتهت مدته. ادخل ببريدك واطلب رابطاً جديداً.': 'The activation link is not valid or has expired. Sign in with your e-mail and ask for a new link.',
  'رابط إعادة التعيين غير صالح أو انتهت مدته. اطلب رابطاً جديداً.': 'The reset link is not valid or has expired. Ask for a new link.',
  'اكتب بريدك الإلكتروني': 'Enter your e-mail', 'خدمة البريد غير مهيأة بعد. اطلب من المدرب كلمة مرور مؤقتة.': 'The mail service is not set up yet. Ask your instructor for a temporary password.',
  'خدمة البريد غير مهيأة بعد. راجع المدرب.': 'The mail service is not set up yet. Contact your instructor.', 'تعذّر إرسال البريد الآن. حاول لاحقاً.': 'The e-mail could not be sent now. Please try later.',
  'كلمة المرور غير صحيحة': 'The password is not correct', 'هذا هو بريدك الحالي': 'This is already your e-mail', 'هذا البريد مستخدم في حساب آخر': 'This e-mail is used by another account',
  'أُرسل رابط قبل قليل. انتظر دقيقة ثم أعد المحاولة.': 'A link was sent a moment ago. Wait a minute and try again.',
  'كلمة المرور الحالية غير صحيحة': 'The current password is not correct', 'كلمة المرور الجديدة 8 خانات على الأقل': 'The new password needs at least 8 characters',
  'اختر كلمة مرور مختلفة عن الحالية': 'Choose a password different from the current one', 'رمز الدورة غير صحيح أو التسجيل فيها مغلق': 'The course code is wrong or registration is closed',
  'تعذّر الاتصال': 'Could not connect',
};
const errText = (m) => {
  if (LANG !== 'en') return m;
  if (ERR_EN[m]) return ERR_EN[m];
  if (/^محاولات كثيرة/.test(m)) return 'Too many attempts. Try again in 15 minutes or ask your instructor to reset your password.';
  const k = m.match(/^يُشترط اجتياز اختبارات وحدات الدروس التأسيسية 051.*?\(أنجزت (\d+) من (\d+)\)/);
  if (k) return `Passing the 051 foundation module tests is required before joining this course (${k[1]} of ${k[2]} done). Register a public account, complete 051, then join with the course code.`;
  return m;
};
Object.assign(ERR_EN, { 'دورة OJTI للمراقبين الجويين الممارسين فقط. أكّد أنك مراقب جوي ممارس حالياً.': 'The OJTI course is for practising air traffic controllers only. Confirm that you are one.',
  'حدّد الرخصة المؤهل عليها: برج، اقتراب، أو منطقة.': 'Choose the rating you hold: Tower, Approach or Area.',
  'يُشترط أكثر من 3 سنوات خبرة في المراقبة الجوية للالتحاق بدورة OJTI.': 'More than 3 years of air traffic control experience is required for the OJTI course.',
  'اكتب تاريخ حصولك على OJTI.': 'Enter the date you obtained OJTI.', 'اختر دورتك في SACA من القائمة.': 'Choose your SACA course from the list.', 'الدورة التنشيطية لمن مضى على حصوله على OJTI أكثر من 6 أشهر.': 'The refresher course is for those who obtained OJTI more than 6 months ago.' });
const NEUTRAL = { short: 'ATC', name: 'منصة تدريب المراقبة الجوية', sub: 'ATC Training Portal' };
let BRAND = NEUTRAL;
function applyBrand(b) { BRAND = b || NEUTRAL; b = BRAND; const el = document.querySelector('.top .brand');
  const name = LANG === 'en' ? 'ATC Training Platform' : b.name;
  if (el) el.innerHTML = `<a href="#/welcome" style="display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none"><span class="logo">${esc(b.short)}</span><div><b>${esc(name)}</b><small>${esc(b.sub)}</small></div></a>`;
  document.title = name; }
// live traffic: opens Flightradar24 over Saudi airspace in a new tab (an external site; no flight data is copied here)
const FR24 = 'https://www.flightradar24.com/24.20,44.50/6';
// point every Flightradar24 link at the visitor's own airspace (falls back to the Kingdom)
window.fr24Geo = window.fr24Geo || fetch('/api/geo').then((r) => r.json()).then((g) => `https://www.flightradar24.com/${g.lat.toFixed(2)},${g.lon.toFixed(2)}/6`).catch(() => FR24);
new MutationObserver(() => window.fr24Geo.then((u) => document.querySelectorAll('a[href*="flightradar24.com"]').forEach((a) => { if (a.href !== u) a.href = u; }))).observe(document.documentElement, { childList: true, subtree: true });
const liveCard = () => `<div class="card live"><div><h3>✈ ${tr('تابع الحركة الجوية اللحظية', 'Follow live air traffic')}</h3><p class="small muted" style="margin:0">${tr('شاهد الطائرات الآن في أجواء بلدك على موقع Flightradar24 (موقع خارجي يفتح في نافذة جديدة).', 'See the aircraft over Saudi Arabia now on Flightradar24 (an external site, in a new tab).')}</p></div>
  <a class="btn" href="${FR24}" target="_blank" rel="noopener noreferrer">${tr('افتح Flightradar24 ↗', 'Open Flightradar24 ↗')}</a></div>`;
// phones and tablets: the practical training works best on a computer
const smallDevice = () => matchMedia('(pointer: coarse)').matches || innerWidth < 1024;
const deviceNote = () => (smallDevice() ? `<div class="msg info">💻 ${tr('الدروس النظرية تعمل جيداً على الجوال والآيباد. أما التدريب العملي في المحاكيات فننصح به على الكمبيوتر: شاشة أكبر للرادار، ولوحة مفاتيح وفأرة للأوامر، وميكروفون وسماعة للأوامر الصوتية.', 'Theory lessons work well on a phone or iPad. For practical training in the simulators we recommend a computer: a larger radar screen, keyboard and mouse for commands, and a headset for voice commands.')}</div>` : '');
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
const LOCK = (t) => `<span class="btn ghost" aria-disabled="true" title="${tr('غير متاح لحسابك', 'Not open to your account')}" style="opacity:.5;cursor:not-allowed">🔒 ${t}</span>`;
const PROG_EN = { BASIC: 'Foundation lessons', TWR: 'Aerodrome control', APP: 'Approach control procedural', APS: 'Approach surveillance (radar)', ACS: 'Area surveillance (radar)', ACP: 'Area control procedural', OJTI: 'On-the-job training instructor', OJTIR: 'Refresher course' };
function progCard(p, sub, extra = '', acc = null) {
  const TH = tr('النظري', 'Theory'), PR = p.theory ? tr('العملي', 'Practical') : tr('فتح الصفحة', 'Open the page');
  const th = p.theory ? (acc && !acc.theory ? LOCK(TH) : `<a class="btn" href="${p.theory}">${TH}</a>`) : '';
  const pr = p.practical ? (acc && !acc.practical ? LOCK(PR) : `<a class="btn ${p.theory ? 'ghost' : ''}" href="${p.practical}">${PR}${smallDevice() ? ' 💻' : ''}</a>`)
    : p.practical === '' ? `<span class="btn ghost" aria-disabled="true" style="opacity:.55;cursor:default">${tr('العملي — قيد الإعداد', 'Practical — in preparation')}</span>` : '';
  return `<div class="course"><span class="type" dir="ltr" style="font-weight:700;font-size:15px;color:var(--navy,#0b2545)">${p.n ? p.n + ' — ' : ''}${esc(p.name)}</span><span class="small muted">${esc(LANG === 'en' ? PROG_EN[p.type] || p.ar : p.ar)}</span>${sub ? `<b>${esc(sub)}</b>` : ''}${th}${pr}${extra}</div>`;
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
function msg(el, text, kind = 'err') { el.innerHTML = text ? `<div class="msg ${kind}">${esc(errText(text))}</div>` : ''; }
function openModal(html) { document.getElementById('modal-body').innerHTML = html; const c = document.querySelector('#modal .modal-box > .btn'); if (c) c.textContent = tr('إغلاق', 'Close'); document.getElementById('modal').classList.remove('hidden'); }
function closeModal() { document.getElementById('modal').classList.add('hidden'); }
window.closeModal = closeModal;
function form(el) { return Object.fromEntries(new FormData(el).entries()); }
function hashParts() { const [path, qs] = location.hash.slice(1).split('?'); return { path: path || '/', q: new URLSearchParams(qs || '') }; }
const go = (h) => { if (location.hash === '#' + h) route(); else location.hash = h; };
const STATUS = { invited: ['لم يُكمل التسجيل', 'warn'], pending: ['بانتظار الاعتماد', 'warn'], active: ['فعّال', 'ok'], rejected: ['مرفوض', 'bad'], disabled: ['موقوف', 'bad'] };
const badge = (s) => { const [t, k] = STATUS[s] || [s, '']; return `<span class="badge ${k}">${t}</span>`; };

async function loadMe() {
  try { const d = await api('/me'); ME = d.user; COURSES = d.courses; ACCESS = d.access || {}; AUD = d.audience || 'public'; INBOX = d.inbox || INBOX; applyBrand(d.brand); }
  catch { ME = null; COURSES = []; ACCESS = {}; AUD = 'public'; applyBrand(); }
}
function renderNav() {
  const langBtn = `<button id="langbtn" lang="${LANG === 'en' ? 'ar' : 'en'}">🌐 ${LANG === 'en' ? 'عربي' : 'English'}</button>`;
  if (!ME) { $nav.innerHTML = `<a href="#/">${tr('الصفحة الرئيسية', 'Home page')}</a>${langBtn}`; }
  else {
    $nav.innerHTML = `<span class="who">${esc(ME.name)} · <span dir="ltr">${esc(ME.email || ME.emp_id)}</span></span>
    <a href="#/welcome">${tr('الصفحة الرئيسية', 'Home page')}</a>${isStaff() ? `<a href="#/admin">${isChief() ? tr('لوحة رئيس المدربين', 'Chief instructor panel') : tr('لوحة المدرب', 'Instructor panel')}</a>` : ''}
    <a href="#/home">${tr('صفحاتي', 'My pages')}</a><a href="#/messages">${tr('الرسائل', 'Messages')}${INBOX.unread + INBOX.todo ? ` <span class="count">${INBOX.unread + INBOX.todo}</span>` : ''}</a><a href="#/account">${tr('حسابي', 'My account')}</a>${langBtn}<button id="logout">${tr('خروج', 'Sign out')}</button>`;
    document.getElementById('logout').onclick = async () => { await api('/logout', { body: {} }); ME = null; go('/login'); };
  }
  document.getElementById('langbtn').onclick = () => { setLang(LANG === 'en' ? 'ar' : 'en'); applyBrand(BRAND); route(); };
}

// the public home page replaces the portal header and main area while it is shown
const $landing = document.getElementById('landing');
function hideLanding() { const ab = document.getElementById('alerts'); if (ab && !ME) ab.innerHTML = ''; document.body.classList.remove('landing'); $landing.hidden = true; $landing.innerHTML = ''; }
async function showLanding() {
  document.body.classList.add('landing'); $landing.hidden = false; scrollTo(0, 0);
  await window.renderLanding($landing, ME, api);
}
async function route() {
  const { path, q } = hashParts();
  applyLang(storedLang()); hideLanding();   // the choice may have changed in another tab or page
  if (!TYPES.APS) { const s = await api('/status'); TYPES = s.types; if (s.needsSetup) return viewSetup(); }
  // links from the e-mails work whether or not someone is signed in
  if (path === '/verify') return viewVerify(q.get('t'));
  if (path === '/reset') return viewReset(q.get('t'));
  if (path === '/invite') return viewInvitation(q.get('t'));
  await loadMe(); renderNav();
  if (path === '/welcome' || (!ME && path === '/')) return showLanding();
  if (!ME) return path === '/register' ? viewRegister() : path === '/recover' ? viewRecover() : path === '/forgot' ? viewForgot() : viewLogin(q.get('next'));
  if (ME.must_change) return viewPassword(true);
  renderAlerts();
  if (path === '/messages') return viewInbox(q.get('f'));
  if (path === '/messages/new') return viewCompose(q);
  if (path.startsWith('/messages/')) return viewThread(Number(path.split('/')[2]));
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

// ---------- messages: conversations, referrals to exercises, alerts; staff notes on a trainee ----------
let INBOX = { unread: 0, todo: 0, alerts: [] };
const KIND = { message: ['رسالة', 'Message', ''], assign: ['إحالة لأداء تمرين', 'Exercise to do', 'warn'], alert: ['تنبيه', 'Alert', 'bad'] };
const kindBadge = (k) => `<span class="badge ${KIND[k][2]}">${tr(KIND[k][0], KIND[k][1])}</span>`;
const when = (s) => { if (!s) return ''; const d = new Date(String(s).replace(' ', 'T') + 'Z'); return isNaN(d) ? esc(s) : d.toLocaleString(LANG === 'en' ? 'en-GB' : 'ar-SA-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }); };
const nl = (s) => esc(s).replace(/\n/g, '<br>');
function renderAlerts() {
  let box = document.getElementById('alerts');
  if (!box) { box = document.createElement('div'); box.id = 'alerts'; $app.parentNode.insertBefore(box, $app); }
  const a = ME && INBOX.alerts ? INBOX.alerts : [];
  box.innerHTML = a.map((x) => `<div class="alertbar" role="alert"><div><b>${tr('تنبيه', 'Alert')} · ${esc(x.subject)}</b> <span class="small">${tr('من', 'from')} ${esc(x.sender)}</span>
    <div class="small" dir="auto" style="margin-top:4px">${nl(String(x.body || '').slice(0, 400))}</div></div>
    <div class="actions"><a class="btn small ghost" href="#/messages/${x.id}">${tr('فتح', 'Open')}</a><button class="btn small" onclick="ackAlert(${x.id})">${tr('اطلعت عليه', 'Seen')}</button></div></div>`).join('');
}
window.ackAlert = async (id) => { try { await api(`/msg/threads/${id}/ack`, { body: {} }); INBOX.alerts = INBOX.alerts.filter((x) => x.id !== id); renderAlerts(); } catch (x) { alert(errText(x.message)); } };

async function viewInbox(filter) {
  const d = await api('/msg/threads');
  const F = [['all', 'الكل', 'All'], ['unread', 'غير المقروءة', 'Unread'], ['assign', 'الإحالات', 'Exercises'], ['alert', 'التنبيهات', 'Alerts'], ['sent', 'المرسلة', 'Sent']];
  const f = F.some((x) => x[0] === filter) ? filter : 'all';
  const list = d.threads.filter((t) => f === 'all' || (f === 'unread' && t.unread) || (f === 'sent' && t.my_role === 'from') || (f === t.kind && f !== 'sent'));
  const status = (t) => t.my_role === 'from'
    ? (t.kind === 'assign' ? `${t.n_done}/${t.n_to} ${tr('أنجزوا', 'done')}` : t.kind === 'alert' ? `${t.n_ack}/${t.n_to} ${tr('اطلعوا', 'seen')}` : '')
    : (t.kind === 'assign' ? (t.done_at ? `<span class="badge ok">${tr('أُنجز', 'Done')}</span>` : `<span class="badge warn">${tr('مطلوب', 'To do')}</span>`) : t.kind === 'alert' ? (t.ack_at ? `<span class="badge ok">${tr('اطلعت', 'Seen')}</span>` : '') : '');
  $app.innerHTML = `<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h1 style="margin:0">${tr('الرسائل', 'Messages')}</h1><a class="btn" href="#/messages/new">${tr('رسالة جديدة', 'New message')}</a></div>
  <p class="muted small">${isStaff() ? tr('راسل متدربي دوراتك فرداً أو الدورة كاملة، وأحِلهم إلى تمرين بموعد، وأرسل تنبيهات تظهر لهم أعلى البوابة حتى يطّلعوا عليها.', 'Write to the trainees of your courses, one or a whole course; refer them to an exercise with a due date; send alerts shown at the top of the portal until they are seen.') : tr('راسل مدربي دورتك أو إدارة البوابة، وتابع التمارين المحالة إليك والتنبيهات.', 'Write to your course instructors or the portal administration, and follow the exercises and alerts sent to you.')}</p>
  <div class="tabs">${F.map(([k, a, e]) => `<a href="#/messages?f=${k}" class="${k === f ? 'on' : ''}">${tr(a, e)}${k === 'unread' && INBOX.unread ? ` (${INBOX.unread})` : ''}${k === 'assign' && INBOX.todo ? ` (${INBOX.todo})` : ''}</a>`).join('')}</div>
  <div class="msglist">${list.map((t) => `<a class="msgrow ${t.unread ? 'unread' : ''}" href="#/messages/${t.id}">
    <div class="r1">${t.unread ? '<span class="dot" aria-label="unread"></span>' : ''}${kindBadge(t.kind)} <b dir="auto">${esc(t.subject)}</b> <span class="small muted">${t.my_role === 'from' ? tr('إلى', 'to') + ' <bdi>' + esc(t.target || '') + '</bdi>' : tr('من', 'from') + ' <bdi>' + esc(t.sender) + '</bdi>'}</span></div>
    <div class="small muted" dir="auto">${esc(t.last_by || '')}: ${esc(t.last_body)}</div>
    <div class="r3 small"><span class="muted">${when(t.updated_at)}${t.course ? ' · ' + esc(t.course) : ''}${t.due_at ? ` · ${tr('الموعد', 'due')} <span dir="ltr">${esc(t.due_at)}</span>` : ''}</span> ${status(t)}</div></a>`).join('') || `<p class="muted">${tr('لا توجد رسائل.', 'No messages.')}</p>`}</div></div>`;
}

async function viewThread(id) {
  let d; try { d = await api(`/msg/threads/${id}`); } catch (x) { $app.innerHTML = `<div class="card"><p>${esc(errText(x.message))}</p><a href="#/messages">${tr('← الرسائل', '← Messages')}</a></div>`; return; }
  const t = d.thread, me = d.me, mine = t.created_by === ME.id;
  INBOX = (await api('/msg/summary').catch(() => INBOX)) || INBOX; renderNav(); renderAlerts();
  const ppl = d.people.filter((p) => p.role === 'to');
  $app.innerHTML = `<div class="card"><p><a href="#/messages">${tr('← الرسائل', '← Messages')}</a></p>
  <div>${kindBadge(t.kind)} ${t.course ? `<span class="badge">${esc(t.course)}</span>` : ''}</div>
  <h1 dir="auto" style="margin:8px 0 4px">${esc(t.subject)}</h1>
  <p class="small muted">${tr('من', 'From')} <b><bdi>${esc(t.sender)}</bdi></b> · ${tr('إلى', 'to')} <bdi>${esc(t.target || '')}</bdi> · <bdi>${when(t.created_at)}</bdi></p>
  ${t.kind === 'assign' ? `<div class="msg info"><b>${tr('المطلوب:', 'To do:')}</b> ${esc(t.link_label || '')}${t.due_at ? ` · ${tr('الموعد', 'due')} <span dir="ltr">${esc(t.due_at)}</span>` : ''}
    <div class="actions" style="margin-top:8px"><a class="btn small" href="${esc(t.link)}">${tr('افتح التمرين', 'Open the exercise')}</a>
    ${me.role === 'to' ? (me.done_at ? `<span class="badge ok">${tr('أنجزته', 'Done')} · ${when(me.done_at)}</span><button class="btn small ghost" onclick="markThread(${t.id},'undone')">${tr('لم أنجزه بعد', 'Not done yet')}</button>` : `<button class="btn small ok" onclick="markThread(${t.id},'done')">${tr('أنجزته', 'I have done it')}</button>`) : ''}</div></div>` : ''}
  ${t.kind === 'alert' && me.role === 'to' ? (me.ack_at ? `<p><span class="badge ok">${tr('اطلعت عليه', 'Seen')} · ${when(me.ack_at)}</span></p>` : `<p><button class="btn small" onclick="markThread(${t.id},'ack')">${tr('اطلعت عليه', 'Seen')}</button></p>`) : ''}
  <div class="posts">${d.posts.map((p) => `<div class="post ${p.user_id === ME.id ? 'me' : ''}"><div class="small muted"><b>${esc(p.name)}</b>${p.role !== 'trainee' ? ` · ${p.role === 'chief' ? tr('رئيس المدربين', 'Chief instructor') : tr('مدرب', 'Instructor')}` : ''} · ${when(p.created_at)}</div><div dir="auto" style="margin-top:4px">${nl(p.body)}</div></div>`).join('')}</div>
  <form id="rf" style="margin-top:12px"><label>${tr('ردّك', 'Your reply')}</label><textarea name="body" rows="4" maxlength="5000" required dir="auto" style="width:100%"></textarea>
  ${!isStaff() && !mine && ppl.length > 1 ? `<p class="small muted">${tr('ردّك يصل إلى المدربين فقط، لا إلى بقية المتدربين.', 'Your reply goes to the instructors only, not to the other trainees.')}</p>` : ''}
  <div id="m"></div><button class="btn">${tr('إرسال', 'Send')}</button></form>
  ${(isStaff() || mine) && ppl.length ? `<h3 style="margin-top:18px">${tr('المستلمون', 'Recipients')}</h3><div class="scroll"><table class="tbl"><tr><th>${tr('الاسم', 'Name')}</th><th>${tr('قرأ', 'Read')}</th>${t.kind === 'assign' ? `<th>${tr('أنجز', 'Done')}</th>` : ''}${t.kind === 'alert' ? `<th>${tr('اطلع', 'Seen')}</th>` : ''}</tr>
   ${ppl.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.seen ? '✓' : '—'}</td>${t.kind === 'assign' ? `<td>${p.done_at ? '✓ ' + when(p.done_at) : '—'}</td>` : ''}${t.kind === 'alert' ? `<td>${p.ack_at ? '✓ ' + when(p.ack_at) : '—'}</td>` : ''}</tr>`).join('')}</table></div>` : ''}</div>`;
  document.getElementById('rf').onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m');
    try { const r = await api(`/msg/threads/${t.id}/reply`, { body: form(e.target) }); if (r.moved_to) go(`/messages/${r.moved_to}`); else viewThread(t.id); } catch (x) { msg(m, x.message); }
  };
}
window.markThread = async (id, act) => { try { await api(`/msg/threads/${id}/${act}`, { body: {} }); if (act === 'ack') INBOX.alerts = INBOX.alerts.filter((x) => x.id !== id); viewThread(id); } catch (x) { alert(errText(x.message)); } };

async function viewCompose(q) {
  const R = await api('/msg/recipients');
  const staff = isStaff();
  const pre = q.get('to') || '', preKind = q.get('kind') || 'message';
  const opt = (v, l) => `<option value="${v}" ${v === pre ? 'selected' : ''}>${esc(l)}</option>`;
  const to = staff
    ? R.courses.map((c) => `<optgroup label="${esc(c.title)}">${opt('course:' + c.id, tr('كل متدربي الدورة', 'All trainees of the course') + ' · ' + c.title)}${c.trainees.map((x) => opt('user:' + x.id, x.name)).join('')}</optgroup>`).join('')
      + `<optgroup label="${tr('المدربون والإدارة', 'Instructors and administration')}">${opt('admin', tr('إدارة البوابة', 'Portal administration'))}${R.staff.map((x) => opt('user:' + x.id, x.name + (x.chief ? ' · ' + tr('رئيس المدربين', 'chief') : ''))).join('')}</optgroup>`
    : R.mycourses.map((c) => opt('staff:' + c.id, tr('مدربو دورة', 'Instructors of') + ' ' + c.title + (c.instructors.length ? ` (${c.instructors.map((x) => x.name).join('، ')})` : ''))).join('') + opt('admin', tr('إدارة البوابة', 'Portal administration'));
  $app.innerHTML = `<div class="card narrow" style="max-width:760px"><p><a href="#/messages">${tr('← الرسائل', '← Messages')}</a></p><h1>${tr('رسالة جديدة', 'New message')}</h1>
  <form id="cf"><label>${tr('النوع', 'Type')}</label><div class="row" style="gap:14px;flex-wrap:wrap">${R.kinds.map((k) => `<label class="small" style="display:flex;gap:6px;align-items:center;font-weight:600;margin:0"><input type="radio" name="kind" value="${k}" ${k === (R.kinds.includes(preKind) ? preKind : 'message') ? 'checked' : ''} style="width:auto;margin:0">${tr(KIND[k][0], KIND[k][1])}</label>`).join('')}</div>
  <p class="small muted" id="khint"></p>
  <label>${tr('إلى', 'To')}</label><select name="to" id="to" required><option value="">${tr('اختر', 'Choose')}</option>${to}</select>
  <div id="asg" hidden><label>${tr('التمرين أو الصفحة', 'Exercise or page')}</label><select name="link" id="lnk"></select>
   <label>${tr('الموعد (اختياري)', 'Due (optional)')}</label><input type="datetime-local" name="due" dir="ltr"></div>
  <label>${tr('الموضوع', 'Subject')}</label><input name="subject" maxlength="150" required dir="auto">
  <label>${tr('الرسالة', 'Message')}</label><textarea name="body" rows="7" maxlength="5000" required dir="auto" style="width:100%"></textarea>
  <label class="small" id="emw" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" name="email" value="1" style="width:auto;margin:0">${tr('أرسل نسخة إلى البريد أيضاً', 'Also send a copy by e-mail')}</label>
  <div id="m"></div><button class="btn full">${tr('إرسال', 'Send')}</button></form></div>`;
  const f = document.getElementById('cf'), lnk = document.getElementById('lnk');
  const courseOf = (v) => { if (!staff) return null; const [t, id] = v.split(':'); if (t === 'course') return R.courses.find((c) => c.id === +id); if (t === 'user') return R.courses.find((c) => c.trainees.some((x) => x.id === +id)); return null; };
  const sync = () => {
    const k = f.kind.value, c = courseOf(f.to.value);
    document.getElementById('asg').hidden = k !== 'assign';
    document.getElementById('emw').style.display = k === 'message' ? 'flex' : 'none';
    document.getElementById('khint').textContent = k === 'assign' ? tr('يصل للمتدرب مع رابط التمرين، ويضع عليه «أنجزته»، وتتابع من أنجز. ويُرسل إلى بريده.', 'The trainee gets the link, marks it done, and you see who has done it. Also sent by e-mail.')
      : k === 'alert' ? tr('يظهر أعلى البوابة لكل مستلم حتى يضغط «اطلعت عليه»، ويُرسل إلى البريد.', 'Shown at the top of the portal until each recipient presses Seen. Also sent by e-mail.') : '';
    if (k === 'assign') { const L = c ? c.links : []; lnk.innerHTML = L.length ? L.map((x) => `<option value="${esc(x.link)}">${esc(x.label)}</option>`).join('') : `<option value="">${tr('اختر دورة أو متدرباً أولاً', 'Choose a course or a trainee first')}</option>`; }
  };
  f.addEventListener('change', (e) => { if (e.target.name === 'kind' || e.target.name === 'to') sync(); }); sync();
  f.onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m'); const b = form(f);
    if (b.kind === 'assign') b.link_label = lnk.options[lnk.selectedIndex] ? lnk.options[lnk.selectedIndex].text : '';
    try { const r = await api('/msg/threads', { body: b }); go(`/messages/${r.id}`); } catch (x) { msg(m, x.message); }
  };
}

// private notes on a trainee, for staff
window.notes = async (uid, cid, name) => {
  const show = async () => {
    const d = await api(`/msg/notes/${uid}`);
    openModal(`<h2>ملاحظات المدربين · ${esc(name)}</h2><p class="small muted">ملاحظات خاصة يراها مدربو الدورات وإدارة البوابة فقط، ولا تظهر للمتدرب.</p>
    <form id="nf"><textarea style="width:100%" name="body" rows="3" maxlength="3000" required dir="auto" placeholder="الملاحظة"></textarea><div id="nm"></div><button class="btn small">حفظ الملاحظة</button>
    <a class="btn small ghost" href="#/messages/new?to=user:${uid}" onclick="closeModal()">مراسلته</a></form>
    <div style="margin-top:12px">${d.notes.map((n) => `<div class="post"><div class="small muted"><b>${esc(n.author)}</b> · ${when(n.created_at)}${n.course ? ' · ' + esc(n.course) : ''}
     <button class="btn small ghost" style="float:left" onclick="delNote(${uid},${n.id},${cid},'${esc(name).replace(/'/g, '')}')">حذف</button></div><div dir="auto">${nl(n.body)}</div></div>`).join('') || '<p class="muted">لا توجد ملاحظات.</p>'}</div>`);
    document.getElementById('nf').onsubmit = async (e) => { e.preventDefault(); try { await api(`/msg/notes/${uid}`, { body: { ...form(e.target), course_id: cid } }); show(); } catch (x) { msg(document.getElementById('nm'), x.message); } };
  };
  show();
};
window.delNote = async (uid, id, cid, name) => { if (!confirm('حذف الملاحظة؟')) return; try { await api(`/msg/notes/${uid}/${id}`, { method: 'DELETE' }); notes(uid, cid, name); } catch (x) { alert(errText(x.message)); } };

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
  $app.innerHTML = `<div class="card narrow"><h1>${tr('تسجيل الدخول', 'Sign in')}</h1>
  <form id="f"><label>${tr('البريد الإلكتروني أو الرقم الوظيفي', 'E-mail or staff / trainee number')}</label><input name="login" dir="ltr" autocomplete="username" required>
  <label>${tr('كلمة المرور', 'Password')}</label><input name="password" type="password" dir="ltr" autocomplete="current-password" required>
  <div id="m"></div><button class="btn full">${tr('دخول', 'Sign in')}</button></form>
  <p class="center small"><a href="#/forgot">${tr('نسيت كلمة المرور؟', 'Forgot your password?')}</a></p>
  <p class="center small">${tr('ليس لديك حساب؟', 'No account yet?')} <a href="#/register">${tr('سجّل ببريدك', 'Register with your e-mail')}</a></p>
  <p class="center small muted">${tr('إذا سجّلك المدرب، ادخل برقمك وكلمة المرور المؤقتة، ثم أضف بريدك.', 'If your instructor registered you, sign in with your number and the temporary password, then add your e-mail.')}</p>
  <p class="center small"><a href="#/">${tr('← الصفحة الرئيسية', '← Home page')}</a></p></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m');
    try { const d = await api('/login', { body: form(e.target) }); ME = d.user; COURSES = d.courses; ACCESS = d.access || {}; AUD = d.audience || 'public'; applyBrand(d.brand); renderNav();
      if (ME.must_change) return viewPassword(true); afterLogin(next); }
    catch (x) {
      msg(m, x.message);
      if (x.data && x.data.unverified) {
        m.insertAdjacentHTML('beforeend', `<button type="button" class="btn ghost small" id="rs">${tr('أرسل رابط التفعيل مرة أخرى', 'Send the activation link again')}</button>`);
        document.getElementById('rs').onclick = async () => { try { const d = await api('/resend', { body: { email: x.data.email } }); msg(m, tr('إذا كان الحساب بانتظار التفعيل فقد أُرسل رابط جديد إلى بريدك.', 'If the account is waiting for activation, a new link was sent to your e-mail.'), 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); } catch (y) { msg(m, y.message); } };
      }
    }
  };
}
function viewRegister() {
  $app.innerHTML = `<div class="card narrow"><h1>${tr('إنشاء حساب', 'Create an account')}</h1>
  <p class="muted small">${tr('سجّل ببريدك الإلكتروني، وسيصلك رابط لتفعيل الحساب. إن كنت متدرباً في SACA فاختر دورتك من القائمة، أو اكتب رمز الدورة إن أعطاك إياه المدرب.', 'Register with your e-mail; you will receive a link to activate the account. If you are a SACA trainee, choose your course from the list, or enter the course code if your instructor gave you one.')}</p>
  <form id="f"><label>${tr('البريد الإلكتروني', 'E-mail')}</label><input name="email" id="remail" type="email" dir="ltr" autocomplete="email" required>
  <p class="small muted" style="margin:2px 0 0">${tr('إن أضافك المدرب إلى دورة فاكتب البريد أو الرقم الذي أعطيته له، وتظهر لك بياناتك.', 'If your instructor added you to a course, enter the e-mail or number you gave him and your details appear.')}</p>
  <div id="invBox"></div>
  <label>${tr('الاسم الكامل', 'Full name')}</label><input name="name" autocomplete="name" required>
  <div id="sacaAll"><label class="small" style="display:flex;gap:8px;align-items:center;font-weight:600;margin-top:12px"><input type="checkbox" name="saca" id="saca" value="1" style="width:auto">${tr('أنا متدرب في SACA', 'I am a SACA trainee')}</label>
  <div id="sacaw" hidden><label>${tr('دورتي في SACA', 'My SACA course')}</label><select name="course_id" id="sacasel"></select></div>
  <div id="codew"><label>${tr('رمز الدورة', 'Course code')} <span class="muted small">${tr('(اختياري — من المدرب)', '(optional — from your instructor)')}</span></label><input name="code" id="code" dir="ltr" placeholder="ACS-XXXX"></div></div>
  <div id="condBox"></div>
  <div id="empw"><label>${tr('الرقم الوظيفي / رقم المتدرب', 'Staff / trainee number')} <span class="muted small" id="empOpt">${tr('(اختياري)', '(optional)')}</span></label><input name="emp_id" id="remp" dir="ltr"></div>
  <label>${tr('كلمة المرور (8 خانات على الأقل)', 'Password (at least 8 characters)')}</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>${tr('تأكيد كلمة المرور', 'Confirm password')}</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="consent" value="1" style="width:auto;margin-top:4px" required>
  <span>${tr('أوافق على حفظ اسمي وبريدي ونتائج تدريبي لغرض التدريب فقط. لا تُشارك بياناتي مع أي طرف، وتُحفظ كلمة المرور مشفّرة، ويمكنني طلب حذف حسابي. <a href="/privacy/" target="_blank">سياسة الخصوصية</a>', 'I agree that my name, e-mail and training results are kept for training only. My data is not shared with anyone, my password is stored encrypted, and I can ask for my account to be deleted. <a href="/privacy/" target="_blank">Privacy policy</a>')}</span></label>
  <p class="small muted">ⓘ ${tr('لا نمنح شهادة فنية أو إجازة مهنية، وإنما نساعد في التدريب والتعلّم ونشر المعلومات وزيادة الوعي.', 'We do not grant a technical certificate or professional licence; we help with training and learning, sharing information and raising awareness.')}</p>
  <div id="m"></div><button class="btn full">${tr('إنشاء الحساب', 'Create account')}</button></form>
  <p class="center small"><a href="#/login">${tr('لدي حساب', 'I already have an account')}</a> · <a href="#/">${tr('الصفحة الرئيسية', 'Home page')}</a></p></div>`;
  const code = document.getElementById('code'), empw = document.getElementById('empw');
  const saca = document.getElementById('saca');
  let INV = null;
  const sync = () => { const need = !INV && (saca.checked || !!code.value.trim()); empw.querySelector('input').required = need; document.getElementById('empOpt').hidden = need; };
  code.oninput = sync;
  watchCode(code, document.getElementById('condBox'));
  // invited by the instructor: show what he entered, as soon as the e-mail or the number is typed
  const remail = document.getElementById('remail'), remp = document.getElementById('remp'), invBox = document.getElementById('invBox');
  const f = document.getElementById('f'); let invT = null, lastQ = '';
  const showInv = (d) => {
    INV = d;
    document.getElementById('sacaAll').hidden = !!d;
    if (!d) { invBox.innerHTML = ''; document.getElementById('condBox').innerHTML = ''; sync(); return; }
    if (d.name && !f.name.value.trim()) f.name.value = d.name; else if (d.name) f.name.value = d.name;
    if (d.emp_id && !remp.value.trim()) remp.value = d.emp_id;
    const asT = (c) => c.as === 'instructor' ? tr('مدرب', 'Instructor') : tr('متدرب', 'Trainee');
    invBox.innerHTML = `<div class="msg ok" style="margin-top:8px"><b>${tr('أضافك المدرب إلى:', 'Your instructor added you to:')}</b>
      ${d.courses.map((c) => `<div style="margin-top:4px">${esc(c.title)} · ${tr('رمز الدورة', 'course code')} <span class="code" dir="ltr">${esc(c.code)}</span> · ${asT(c)}</div>`).join('') || `<div>${tr('لا دورة حالياً', 'No course at present')}</div>`}
      <div class="small" style="margin-top:6px">${tr('الاسم المسجّل:', 'Name entered:')} <b>${esc(d.name)}</b>${d.emp_id ? ` · ${tr('الرقم:', 'Number:')} <span dir="ltr">${esc(d.emp_id)}</span>` : ''}${d.email_hint ? ` · ${tr('البريد:', 'E-mail:')} <span dir="ltr">${esc(d.email_hint)}</span>` : ''}</div>
      <div class="small" style="margin-top:4px">${tr('أكمل بقية بياناتك وكلمة المرور، ثم فعّل حسابك من بريدك، وتدخل دورتك مباشرة دون انتظار اعتماد.', 'Complete the rest of your details and a password, then activate the account from your e-mail; you go straight into your course with no approval wait.')}</div></div>`;
    const t = (d.courses.find((c) => c.as === 'trainee' && (c.type === 'OJTI' || c.type === 'OJTIR')) || {}).type;
    document.getElementById('condBox').innerHTML = t ? condFields(t) : '';
    sync();
  };
  const look = () => {
    clearTimeout(invT); invT = setTimeout(async () => {
      const em = /\S+@\S+\.\S+/.test(remail.value) ? remail.value.trim() : '', id = remp.value.trim();
      const key = em + '|' + id; if (key === lastQ) return; lastQ = key;
      let d = null;   // the e-mail first, then the number
      for (const q of [em, id]) if (!d && q.length >= 3) { try { const r = await fetch('/api/invite?q=' + encodeURIComponent(q)); if (r.ok) d = await r.json(); } catch {} }
      showInv(d);
    }, 500);
  };
  remail.addEventListener('input', look); remp.addEventListener('input', look);
  { const pre = hashParts().q.get('i'); if (pre) { if (pre.includes('@')) remail.value = pre; else remp.value = pre; look(); } }
  sacaPicker(saca, document.getElementById('sacaw'), document.getElementById('sacasel'), document.getElementById('codew'), document.getElementById('condBox'), sync);
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.password !== b.confirm) return msg(m, tr('كلمتا المرور غير متطابقتين', 'The two passwords do not match'));
    if (INV) { delete b.saca; delete b.code; delete b.course_id; }
    try { const d = await api('/register', { body: b }); checkMail(d.email, d.course, d); } catch (x) { msg(m, x.message); }
  };
}
function checkMail(email, course, d) {
  $app.innerHTML = `<div class="card narrow center"><h1>${tr('تحقق من بريدك', 'Check your e-mail')}</h1>
  <p>${tr('أرسلنا رابط التفعيل إلى', 'We sent the activation link to')}<br><b dir="ltr">${esc(email)}</b></p>
  <p class="small muted">${tr('افتح الرسالة واضغط «تفعيل الحساب». الرابط صالح 24 ساعة. إن لم تجدها فابحث في مجلد الرسائل غير المرغوبة.', 'Open the message and press “Activate”. The link works for 24 hours. If you cannot find it, look in your spam folder.')}</p>
  ${d && d.claimed ? `<p class="small msg info">${tr('بعد التفعيل تدخل مباشرة إلى:', 'After activation you go straight into:')} <b>${esc((d.courses || []).join('، '))}</b></p>` : ''}
  ${course && d && d.direct ? `<p class="small msg info">${tr('بعد التفعيل تدخل مباشرة إلى', 'After activation you go straight into')} <b>${esc(course)}</b>.</p>` : ''}
  ${course && !(d && d.direct) ? `<p class="small msg info">${tr('بعد التفعيل يصل طلبك للانضمام إلى', 'After activation, your request to join')} <b>${esc(course)}</b> ${tr('إلى المدرب لاعتماده.', 'goes to the instructor for approval.')}</p>` : ''}
  ${devLink(d)}<div id="m"></div><button class="btn ghost" id="rs">${tr('لم تصلني الرسالة — أعد الإرسال', 'No e-mail? Send it again')}</button>
  <p class="small"><a href="#/login">${tr('إلى تسجيل الدخول', 'Go to sign in')}</a></p></div>`;
  document.getElementById('rs').onclick = async () => { const m = document.getElementById('m'); try { const r = await api('/resend', { body: { email } }); msg(m, tr('أُرسل رابط جديد (إذا مرّت دقيقة ونصف على السابق).', 'A new link was sent (if 90 seconds have passed since the last one).'), 'ok'); m.insertAdjacentHTML('beforeend', devLink(r)); } catch (x) { msg(m, x.message); } };
}
async function viewVerify(t) {
  $app.innerHTML = `<div class="card narrow center"><p class="muted">${tr('جارٍ تفعيل الحساب…', 'Activating your account…')}</p></div>`;
  try {
    const d = await api('/verify', { body: { token: t } }); history.replaceState(null, '', '#/home');
    await loadMe(); renderNav();
    $app.innerHTML = `<div class="card narrow center"><h1>✓ ${tr('تم تفعيل حسابك', 'Your account is active')}</h1><p class="muted">${d.signed_in ? tr('تأكّد بريدك الإلكتروني ودخلت إلى حسابك.', 'Your e-mail is confirmed and you are signed in.') : tr('تأكّد بريدك الإلكتروني.', 'Your e-mail is confirmed.')}</p>
    <a class="btn" href="#/home">${d.signed_in ? tr('ابدأ التعلّم', 'Start learning') : tr('تسجيل الدخول', 'Sign in')}</a></div>`;
  } catch (x) { $app.innerHTML = `<div class="card narrow center"><h1>${tr('تعذّر التفعيل', 'Activation failed')}</h1><div class="msg err">${esc(x.message)}</div><a class="btn ghost" href="#/login">${tr('تسجيل الدخول', 'Sign in')}</a></div>`; }
}
// the e-mailed invitation: the person registered by an instructor completes the details and activates the account
async function viewInvitation(t) {
  let d;
  try { d = await api('/invitation?t=' + encodeURIComponent(t || '')); }
  catch (x) { $app.innerHTML = `<div class="card narrow center"><h1>${tr('تعذّر فتح الدعوة', 'The invitation could not be opened')}</h1><div class="msg err">${esc(x.message)}</div><a class="btn ghost" href="#/login">${tr('تسجيل الدخول', 'Sign in')}</a></div>`; return; }
  const asT = (r) => r === 'instructor' ? tr('مدرب', 'Instructor') : r === 'chief' ? tr('رئيس مدربين', 'Chief instructor') : tr('متدرب', 'Trainee');
  const cond = (d.courses.find((c) => c.as === 'trainee' && (c.type === 'OJTI' || c.type === 'OJTIR')) || {}).type;
  $app.innerHTML = `<div class="card narrow"><h1>${tr('أكمل تسجيلك', 'Complete your registration')}</h1>
  <div class="msg ok"><b>${tr('مرحباً', 'Hello')} ${esc(d.name)}</b><div class="small" style="margin-top:4px">${d.by ? `${tr('سجّلك', 'You were registered by')} <b>${esc(d.by)}</b> ` : ''}${tr('بصفة', 'as')} <b>${asT(d.role)}</b>.</div>
    ${d.courses.length ? `<div class="small" style="margin-top:4px">${tr('الدورات:', 'Courses:')} ${d.courses.map((c) => `<b>${esc(c.title)}</b> (${asT(c.as)})`).join('، ')}</div>` : ''}</div>
  <form id="f"><label>${tr('البريد الإلكتروني', 'E-mail')}</label><input value="${esc(d.email)}" dir="ltr" disabled>
  <label>${tr('الاسم الكامل', 'Full name')}</label><input name="name" value="${esc(d.name)}" autocomplete="name" required>
  <label>${tr('الرقم الوظيفي / رقم المتدرب', 'Staff / trainee number')} ${d.role === 'trainee' && !d.emp_id ? `<span class="muted small">${tr('(اختياري)', '(optional)')}</span>` : ''}</label>
  <input name="emp_id" value="${esc(d.emp_id)}" dir="ltr" ${d.emp_id ? 'readonly' : d.role !== 'trainee' ? 'required' : ''}>
  ${cond ? condFields(cond) : ''}
  <label>${tr('كلمة المرور (8 خانات على الأقل)', 'Password (at least 8 characters)')}</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>${tr('تأكيد كلمة المرور', 'Confirm password')}</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="consent" value="1" style="width:auto;margin-top:4px" required>
  <span>${tr('أوافق على حفظ اسمي وبريدي ونتائج تدريبي لغرض التدريب فقط. لا تُشارك بياناتي مع أي طرف، وتُحفظ كلمة المرور مشفّرة، ويمكنني طلب حذف حسابي. <a href="/privacy/" target="_blank">سياسة الخصوصية</a>', 'I agree that my name, e-mail and training results are kept for training only. My data is not shared, the password is stored encrypted, and I can ask for my account to be deleted. <a href="/privacy/" target="_blank">Privacy policy</a>')}</span></label>
  <div id="m"></div><button class="btn full">${tr('تفعيل الحساب', 'Activate my account')}</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.password !== b.confirm) return msg(m, tr('كلمتا المرور غير متطابقتين', 'The two passwords do not match'));
    try {
      await api('/invitation', { body: { ...b, token: t } }); history.replaceState(null, '', '#/');
      await loadMe(); renderNav();
      $app.innerHTML = `<div class="card narrow center"><h1>✓ ${tr('تم تفعيل حسابك', 'Your account is active')}</h1><p class="muted">${tr('اكتملت بياناتك ودخلت إلى حسابك.', 'Your details are complete and you are signed in.')}</p>
        <a class="btn" href="#/${isStaff() ? 'admin' : 'home'}">${isStaff() ? tr('لوحة الإدارة', 'Admin') : tr('ابدأ التعلّم', 'Start learning')}</a></div>`;
    } catch (x) { msg(m, x.message); }
  };
}
function viewForgot() {
  $app.innerHTML = `<div class="card narrow"><h1>${tr('نسيت كلمة المرور', 'Forgot your password')}</h1>
  <p class="muted small">${tr('اكتب بريدك المسجّل، وسنرسل إليه رابطاً لاختيار كلمة مرور جديدة. الرابط صالح ساعة واحدة.', 'Enter your registered e-mail and we will send you a link to choose a new password. The link works for one hour.')}</p>
  <form id="f"><label>${tr('البريد الإلكتروني', 'E-mail')}</label><input name="email" type="email" dir="ltr" autocomplete="email" required>
  <div id="m"></div><button class="btn full">${tr('أرسل الرابط', 'Send the link')}</button></form>
  <p class="center small muted">${tr('ليس لحسابك بريد؟ اطلب من المدرب كلمة مرور مؤقتة.', 'No e-mail on your account? Ask your instructor for a temporary password.')}</p>
  <p class="center small"><a href="#/login">${tr('رجوع', 'Back')}</a> · <a href="#/recover">${tr('استعادة رئيس المدربين', 'Chief instructor recovery')}</a></p></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('m');
    try { const d = await api('/forgot', { body: form(e.target) }); msg(m, tr('إذا كان البريد مسجّلاً لدينا فقد أُرسل إليه رابط إعادة التعيين.', 'If this e-mail is registered, a reset link was sent to it.'), 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); }
    catch (x) { msg(m, x.message); }
  };
}
function viewReset(t) {
  $app.innerHTML = `<div class="card narrow"><h1>${tr('كلمة مرور جديدة', 'New password')}</h1>
  <form id="f"><label>${tr('كلمة المرور الجديدة (8 خانات على الأقل)', 'New password (at least 8 characters)')}</label><input name="password" type="password" dir="ltr" autocomplete="new-password" required>
  <label>${tr('تأكيد كلمة المرور', 'Confirm password')}</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">${tr('حفظ', 'Save')}</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.password !== b.confirm) return msg(m, tr('كلمتا المرور غير متطابقتين', 'The two passwords do not match'));
    try { await api('/reset', { body: { token: t, password: b.password } }); history.replaceState(null, '', '#/login');
      $app.innerHTML = `<div class="card narrow center"><h1>✓ ${tr('تم تغيير كلمة المرور', 'Password changed')}</h1><p class="muted">${tr('خرجت من كل الأجهزة. ادخل بكلمة المرور الجديدة.', 'You were signed out of every device. Sign in with the new password.')}</p><a class="btn" href="#/login">${tr('تسجيل الدخول', 'Sign in')}</a></div>`; }
    catch (x) { msg(m, x.message); }
  };
}
// account page: e-mail (add or change, confirmed by a link) and password
function viewAccount() {
  const st = ME.email ? (ME.email_verified ? `<span class="badge ok">${tr('مؤكَّد', 'confirmed')}</span>` : `<span class="badge warn">${tr('بانتظار التأكيد', 'awaiting confirmation')}</span>`) : `<span class="badge warn">${tr('لا يوجد', 'none')}</span>`;
  $app.innerHTML = `<div class="card narrow"><h1>${tr('حسابي', 'My account')}</h1><p class="small muted">${esc(ME.name)} · <span dir="ltr">${esc(ME.emp_id)}</span> · ${AUD === 'saca' ? tr('حساب متدرب في دورة', 'Course trainee account') : tr('حساب عام', 'Public account')}</p>
  <h3>${tr('البريد الإلكتروني', 'E-mail')} ${st}</h3><p class="small" dir="ltr">${esc(ME.email || '—')}</p>
  <p class="small muted">${ME.email ? tr('لتغييره', 'To change it') : tr('أضف بريدك لتدخل به ولتستعيد كلمة المرور إذا نسيتها', 'Add your e-mail to sign in with it and to recover a forgotten password')}: ${tr('اكتب البريد وكلمة مرورك، وسيصلك رابط تأكيد. لا يتغير البريد قبل فتح الرابط.', 'enter the e-mail and your password, and you will receive a confirmation link. Nothing changes before you open it.')}</p>
  <form id="e"><input name="email" type="email" dir="ltr" placeholder="name@example.com" required><input name="password" type="password" dir="ltr" placeholder="${tr('كلمة المرور الحالية', 'Current password')}" style="margin-top:8px" required>
  <div id="em"></div><button class="btn full">${tr('أرسل رابط التأكيد', 'Send confirmation link')}</button></form></div><div id="pw"></div>`;
  document.getElementById('e').onsubmit = async (ev) => {
    ev.preventDefault(); const m = document.getElementById('em');
    try { const d = await api('/email', { body: form(ev.target) }); msg(m, tr(`أُرسل رابط التأكيد إلى ${d.email}. افتحه لإتمام التغيير.`, `A confirmation link was sent to ${d.email}. Open it to complete the change.`), 'ok'); m.insertAdjacentHTML('beforeend', devLink(d)); }
    catch (x) { msg(m, x.message); }
  };
  viewPassword(false, document.getElementById('pw'));
}
function viewPassword(forced, into) {
  (into || $app).innerHTML = `<div class="card narrow"><h1>${forced ? tr('غيّر كلمة المرور المؤقتة', 'Change your temporary password') : tr('تغيير كلمة المرور', 'Change password')}</h1>
  ${forced ? `<p class="msg info">${tr('سجّلك المدرب بكلمة مرور مؤقتة. اختر كلمة مرور خاصة بك للمتابعة.', 'Your instructor registered you with a temporary password. Choose your own password to continue.')}</p>` : ''}
  <form id="f"><label>${tr('كلمة المرور الحالية', 'Current password')}${forced ? tr(' (المؤقتة)', ' (temporary)') : ''}</label><input name="current" type="password" dir="ltr" required>
  <label>${tr('كلمة المرور الجديدة (8 خانات على الأقل)', 'New password (at least 8 characters)')}</label><input name="new" type="password" dir="ltr" autocomplete="new-password" required>
  <label>${tr('تأكيد كلمة المرور الجديدة', 'Confirm the new password')}</label><input name="confirm" type="password" dir="ltr" autocomplete="new-password" required>
  <div id="m"></div><button class="btn full">${tr('حفظ', 'Save')}</button></form></div>`;
  document.getElementById('f').onsubmit = async (e) => {
    e.preventDefault(); const b = form(e.target); const m = document.getElementById('m');
    if (b.new !== b.confirm) return msg(m, tr('كلمتا المرور غير متطابقتين', 'The two passwords do not match'));
    try { await api('/password', { body: b }); await loadMe(); if (forced) afterLogin(); else msg(m, tr('تم تغيير كلمة المرور', 'Password changed'), 'ok'); }
    catch (x) { msg(m, x.message); }
  };
}
function viewHome() {
  if (ME.status === 'pending') {
    const req = COURSES.find((c) => c.status === 'pending');
    $app.innerHTML = `<div class="card narrow center"><h1>${tr('حسابك بانتظار اعتماد المدرب', 'Your account is waiting for instructor approval')}</h1>
      <p class="muted">${req ? tr(`طلبك للانضمام إلى <b>${esc(req.title)}</b> وصل إلى المدرب.`, `Your request to join <b>${esc(req.title)}</b> has reached the instructor.`) : tr('سُجّلت بدون رمز دورة صحيح، فحسابك خارج الدورات حتى يعتمدك المدرب ويضيفك إلى دورتك.', 'You registered without a valid course code, so your account is outside the courses until the instructor adds you.')}</p>
      <p class="small muted">${tr('ارجع إلى هذه الصفحة بعد الاعتماد.', 'Come back to this page after approval.')}</p><button class="btn ghost" onclick="location.reload()">${tr('تحديث', 'Refresh')}</button></div>`;
    return;
  }
  const order = PROGS.map((p) => p.type);
  const mailNote = !ME.email_verified ? `<div class="msg info">${ME.email ? tr('أكّد بريدك من الرابط المرسل إليك', 'Confirm your e-mail from the link we sent') : tr('أضف بريدك الإلكتروني', 'Add your e-mail')} ${tr('لتدخل به ولتستعيد كلمة المرور بنفسك إذا نسيتها، ولتُفتح لك الدروس العامة.', 'to sign in with it, recover your password yourself, and open the public lessons.')} <a href="#/account">${tr('حسابي', 'My account')}</a></div>` : '';
  const pub = AUD === 'public' && !isStaff();
  const mine = COURSES.slice().sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  const cards = mine.map((c) => { const p = progOf(c.type) || { n: '', name: c.type, ar: c.label, theory: null, practical: c.path };
    return c.status === 'approved' ? progCard(p, c.title)
      : `<div class="course"><span class="type" dir="ltr" style="font-weight:700">${p.n ? p.n + ' — ' : ''}${esc(p.name)}</span><b>${esc(c.title)}</b><span class="badge warn">${tr('بانتظار اعتماد المدرب', 'waiting for instructor approval')}</span></div>`; }).join('');
  const instr = isStaff() ? `<div class="card"><h2>${tr('صفحات التدريب', 'Training pages')}</h2><div class="grid">${PROGS.map((p) => progCard(p)).join('')}</div></div>` : '';
  // trainees: every programme is shown; only the pages this account may open are links, the rest are locked
  const open = (p) => { const a = ACCESS[p.type] || {}; return a.theory || a.practical; };
  const all = pub ? `<div class="card"><h2>${tr('الدروس المتاحة لك', 'Lessons open to you')}</h2><p class="small muted">${tr('الدروس التأسيسية 051 مفتوحة لكل حساب مؤكَّد. أما بقية الدورات النظرية والتدريب العملي فتُفتح بعد التسجيل برمز الدورة من المدرب واعتماده لك.', 'The 051 foundation lessons are open to every confirmed account. The other theory courses and practical training open after you join with your instructor’s course code and he approves you.')}</p><div class="grid">${PROGS.filter((p) => open(p) && p.type !== 'OJTIR').map((p) => progCard({ ...p, practical: null }, '', '', ACCESS[p.type])).join('') || `<p class="muted">${tr('تُفتح الدروس بعد تأكيد بريدك.', 'The lessons open once your e-mail is confirmed.')}</p>`}</div></div>`
    : !isStaff() && ME.status === 'active' ? `<div class="card"><h2>${tr('صفحات التدريب', 'Training pages')}</h2><p class="small muted">${tr('تظهر لك كل صفحات البوابة للاطلاع. 🔒 = غير متاحة لحسابك.', 'Every page of the portal is listed. 🔒 = not open to your account.')}</p><div class="grid">${PROGS.map((p) => progCard(p, '', '', ACCESS[p.type] || { theory: false, practical: false })).join('')}</div></div>` : '';
  const langBox = `<a class="card" href="/language/" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit;border-color:#F2D9A8;background:#FFFBF2">
    <span style="font-size:30px">🎧</span><span style="flex:1"><b style="font-size:18px">${tr('لغة الطيران', 'Aviation Language')}</b><br><span class="small muted">${tr('الأبجدية والأرقام والكلمات القياسية والفريزولوجي لـ ICAO، مع النطق والتمارين. مفتوحة للجميع.', 'ICAO alphabet, numbers, standard words and phraseology, with pronunciation and exercises. Open to everyone.')}</span></span>
    <span class="btn" style="flex:0 0 auto">${tr('افتح ←', 'Open →')}</span></a>`;
  const refBox = `<a class="card" href="/reference/" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit">
    <span style="font-size:30px">📘</span><span style="flex:1"><b style="font-size:18px">${tr('مرجع المراقب الجوي', 'ATC reference')}</b><br><span class="small muted">${tr('آخر تعديلات ICAO للمعايير والإجراءات، الوثائق، لوائح GACAR، المصطلحات، والحوادث ودروسها.', 'Latest ICAO amendments, documents, GACAR, terminology, and accidents with their lessons.')}</span></span>
    <span class="btn" style="flex:0 0 auto">${tr('افتح ←', 'Open →')}</span></a>`;
  $app.innerHTML = `${mailNote}${langBox}${refBox}${instr}${pub ? all : `<div class="card"><h2>${tr('دوراتي', 'My courses')}</h2>${cards ? `<div class="grid">${cards}</div>` : `<p class="muted">${tr('لا توجد دورات بعد.', 'No courses yet.')}</p>`}</div>${all}`}${deviceNote()}${liveCard()}
  <div class="card"><h3>${tr('تقاريري', 'My reports')}</h3><p class="small muted">${tr('تمارينك، ونتائجها الآلية، وتقييم المدرب لكل تمرين.', 'Your exercises, their automatic results, and your instructor’s assessment of each.')}</p><button class="btn" onclick="myRecord()">${tr('عرض تقاريري', 'Open my reports')}</button></div>
  <div class="card"><h3>${pub ? tr('لديك رمز دورة من المدرب؟', 'Have a course code from your instructor?') : tr('الانضمام إلى دورة أخرى', 'Join another course')}</h3><p class="small muted">${tr('اكتب رمز الدورة الذي أعطاك إياه المدرب، فتدخل الدورة مباشرة ويصله إشعار بتسجيلك. دورة OJTI للمراقبين الممارسين بخبرة تزيد على 3 سنوات، والتنشيطية لمن مضى على حصوله على OJTI أكثر من 6 أشهر.', 'Enter the course code your instructor gave you; you join the course at once and he is notified. OJTI is for practising controllers with more than 3 years of experience; the refresher is for OJTI holders of more than 6 months.')}</p>
  <form id="j"><label class="small" style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" name="saca" id="jsaca" value="1" style="width:auto">${tr('أنا متدرب في SACA', 'I am a SACA trainee')}</label>
  <div id="jsacaw" hidden><select name="course_id" id="jsacasel"></select></div>
  <div class="row"><span id="jcodew" style="flex:1"><input name="code" id="jcode" dir="ltr" placeholder="${tr('رمز الدورة', 'Course code')}"></span><button class="btn" style="flex:0">${tr('إرسال الطلب', 'Send request')}</button></div><div id="jcond"></div></form><div id="m"></div></div>`;
  watchCode(document.getElementById('jcode'), document.getElementById('jcond'));
  sacaPicker(document.getElementById('jsaca'), document.getElementById('jsacaw'), document.getElementById('jsacasel'), document.getElementById('jcodew'), document.getElementById('jcond'));
  document.getElementById('j').onsubmit = async (e) => {
    e.preventDefault();
    try { const d = await api('/join', { body: form(e.target) }); await loadMe(); viewHome(); msg(document.getElementById('m'), d.direct ? tr(`سُجّلت في ${d.course}`, `You are now in ${d.course}`) : tr(`أُرسل طلب الانضمام إلى ${d.course}، وينتظر اعتماد المدرب`, `Your request to join ${d.course} was sent and waits for the instructor's approval`), 'ok'); }
    catch (x) { msg(document.getElementById('m'), x.message); }
  };
}

// ---------- instructor ----------
const TABS = { requests: 'طلبات التسجيل', invite: 'تسجيل مدرب أو متدرب', courses: 'الدورات', upload: 'رفع قائمة متدربين', users: 'المتدربون وسجلاتهم', staff: 'المدربون والصلاحيات', log: 'سجل التدريب حسب الدورة', pages: 'صفحات التدريب', site: 'الصفحة العامة', listen: 'استمع للمراقبة' };
let OV = null;
async function viewAdmin(tab) {
  OV = await api('/admin/overview');
  const n = OV.requests.length; const P = OV.perms;
  const tabs = Object.entries(TABS).filter(([k]) => ((k !== 'staff' && k !== 'site' && k !== 'listen') || P.chief) && (k !== 'upload' || P.roster));
  if (!tabs.some(([k]) => k === tab)) tab = 'requests';
  $app.innerHTML = `<p class="small muted">${P.chief ? 'رئيس المدربين: كل الدورات والمدربين والصلاحيات.' : `مدرب: دوراتك فقط (${OV.courses.filter((c) => !c.archived).length})${P.transfer ? ' · صلاحية نقل المتدربين' : ''}${P.courses ? ' · صلاحية إنشاء الدورات' : ''}`}</p><div class="tabs">${tabs.map(([k, v]) =>
    `<button class="${k === tab ? 'on' : ''}" onclick="go('/admin?tab=${k}')">${v}${k === 'requests' && n ? ` (${n})` : ''}</button>`).join('')}</div><div id="pane"></div>`;
  ({ requests: tabRequests, invite: tabInvite, courses: tabCourses, upload: tabUpload, users: tabUsers, staff: tabStaff, log: tabLog, pages: () => viewHomePages(), site: tabSite, listen: tabListen })[tab]();
}
window.go = go;
const pane = () => document.getElementById('pane');
// "Listen to ATC": YouTube videos chosen by the chief instructor, with listening questions
const LCATS = [['twr', 'البرج'], ['app', 'الاقتراب'], ['acc', 'المنطقة'], ['emerg', 'الطوارئ'], ['lessons', 'حوادث ودروس'], ['phrase', 'العبارات المعيارية']];
let LEDIT = null;
async function tabListen() {
  const { videos } = await api('/admin/site/listen');
  const v = LEDIT ? videos.find((x) => x.id === LEDIT) : null;
  const qLines = v ? v.questions.map((q) => q.q + (q.a ? ' | ' + q.a : '')).join('\n') : '';
  pane().innerHTML = `<div class="card"><h2>${v ? 'تعديل تسجيل' : 'إضافة تسجيل من يوتيوب'}</h2>
  <p class="small muted">الصق رابط الفيديو، فتظهر المعاينة والعنوان والقناة. يُعرض بمشغّل يوتيوب ولا يُنزَّل. الفيديو الذي منع صاحبه تشغيله خارج يوتيوب لا يُقبل. لبدء الفيديو من دقيقة معيّنة استخدم رابطاً فيه <span dir="ltr">?t=</span>.</p>
  <form id="fl"><label>رابط يوتيوب</label><input name="url" dir="ltr" required placeholder="https://www.youtube.com/watch?v=…" value="${v ? `https://www.youtube.com/watch?v=${v.yt}${v.start ? '&t=' + v.start + 's' : ''}` : ''}">
   <div id="lprev" class="small muted" style="margin:6px 0"></div>
   <div class="grid2"><div><label>التصنيف</label><select name="cat">${LCATS.map(([k, t]) => `<option value="${k}" ${v && v.cat === k ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
   <div><label>القناة</label><input name="channel" value="${esc(v ? v.channel || '' : '')}"></div></div>
   <div class="grid2"><div><label>العنوان (عربي)</label><input name="title" value="${esc(v ? v.title : '')}"></div><div><label>Title (English) <span class="muted small">(اختياري)</span></label><input name="title_en" dir="ltr" value="${esc(v ? v.title_en || '' : '')}"></div></div>
   <div class="grid2"><div><label>ملاحظة للمتدرب <span class="muted small">(اختياري)</span></label><textarea name="note" rows="2">${esc(v ? v.note || '' : '')}</textarea></div><div><label>Note (English)</label><textarea name="note_en" rows="2" dir="ltr">${esc(v ? v.note_en || '' : '')}</textarea></div></div>
   <label>أسئلة الاستماع <span class="muted small">— سؤال في كل سطر، والإجابة بعد العلامة |</span></label>
   <textarea name="qs" rows="5" placeholder="ما المستوى المصرّح به للطائرة؟ | FL240&#10;هل كان تكرار الطيار صحيحاً؟ | لا، كرر 220 فصحّحه المراقب">${esc(qLines)}</textarea>
   <div id="ml"></div><div class="row" style="gap:8px"><button class="btn">${v ? 'حفظ التعديل' : 'أضف التسجيل'}</button>${v ? '<button type="button" class="btn ghost" id="lcancel">إلغاء التعديل</button>' : ''}</div></form></div>
  <div class="card"><h2>التسجيلات المنشورة (${videos.length})</h2><p class="small"><a href="/listen/" target="_blank">افتح الصفحة العامة ↗</a></p>
  ${videos.length ? `<div class="tw"><table><tr><th></th><th>العنوان</th><th>التصنيف</th><th>الأسئلة</th><th></th></tr>${videos.map((x) => `<tr><td><img src="https://i.ytimg.com/vi/${x.yt}/default.jpg" alt="" width="80" style="border-radius:6px;display:block"></td>
   <td>${esc(x.title)}<div class="small muted">${esc(x.channel || '')}</div></td><td>${(LCATS.find(([k]) => k === x.cat) || ['', x.cat])[1]}</td><td>${x.questions.length}</td>
   <td style="white-space:nowrap"><button class="btn small ghost" onclick="lEdit(${x.id})">تعديل</button> <button class="btn small ghost" onclick="lDel(${x.id})">حذف</button></td></tr>`).join('')}</table></div>` : '<p class="muted">لا توجد تسجيلات بعد.</p>'}</div>`;
  const f = document.getElementById('fl'); const prev = document.getElementById('lprev'); let tm;
  const check = () => { clearTimeout(tm); tm = setTimeout(async () => {
    if (!f.url.value.trim()) { prev.innerHTML = ''; return; }
    try { const d = await api('/admin/site/listen/check', { body: { url: f.url.value } });
      prev.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><img src="https://i.ytimg.com/vi/${d.yt}/mqdefault.jpg" alt="" width="160" style="border-radius:8px"><div>${d.embeddable === false ? '<span class="badge bad">صاحب الفيديو منع تشغيله خارج يوتيوب</span>' : d.embeddable ? '<span class="badge ok">يمكن عرضه في المنصة</span>' : '<span class="badge">تعذّر التحقق الآن</span>'}${d.start ? ` · يبدأ من الثانية ${d.start}` : ''}<div>${esc(d.title || '')}</div><div class="muted">${esc(d.channel || '')}</div></div></div>`;
      if (d.title && !f.title.value.trim()) f.title.value = d.title; if (d.channel && !f.channel.value.trim()) f.channel.value = d.channel;
    } catch (x) { prev.innerHTML = `<span class="badge bad">${esc(x.message)}</span>`; }
  }, 500); };
  f.url.oninput = check; if (v) check();
  if (v) document.getElementById('lcancel').onclick = () => { LEDIT = null; tabListen(); };
  f.onsubmit = async (e) => {
    e.preventDefault(); const b = form(f); const m = document.getElementById('ml');
    b.questions = String(b.qs || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf('|'); return i < 0 ? { q: l, a: '' } : { q: l.slice(0, i).trim(), a: l.slice(i + 1).trim() }; });
    delete b.qs;
    try { await api('/admin/site/listen' + (v ? '/' + v.id : ''), { method: v ? 'PUT' : 'POST', body: b }); LEDIT = null; await tabListen(); msg(document.getElementById('ml'), v ? 'حُفظ التعديل.' : 'أُضيف التسجيل إلى الصفحة.', 'ok'); }
    catch (x) { msg(m, x.message); }
  };
}
window.lEdit = (id) => { LEDIT = id; tabListen(); window.scrollTo(0, 0); };
window.lDel = async (id) => { if (!confirm('حذف هذا التسجيل من الصفحة؟')) return; try { await api('/admin/site/listen/' + id, { method: 'DELETE' }); tabListen(); } catch (x) { alert(errText(x.message)); } };
// register an instructor or a trainee by name and e-mail; he completes the rest from the e-mailed link
async function tabInvite() {
  const P = OV.perms; const chief = !!P.chief;
  const open = OV.courses.filter((c) => !c.archived);
  pane().innerHTML = `<div class="card"><h2>تسجيل مدرب أو متدرب</h2>
  <p class="small muted">لمن لا يستطيع التسجيل بنفسه: اكتب الاسم والبريد، فتصله رسالة فيها رابط يكمل منه بقية بياناته ويختار كلمة المرور ويفعّل حسابه. الرابط صالح 7 أيام.</p>
  <form id="fi">
   ${chief ? `<label>الصفة</label><div class="row" style="gap:16px;margin:4px 0 8px">
     <label class="small" style="display:flex;gap:6px;align-items:center;margin:0;font-weight:600"><input type="radio" name="role" value="trainee" checked style="width:auto">متدرب</label>
     <label class="small" style="display:flex;gap:6px;align-items:center;margin:0;font-weight:600"><input type="radio" name="role" value="instructor" style="width:auto">مدرب</label></div>` : '<input type="hidden" name="role" value="trainee"><p class="small muted">يمكنك تسجيل متدربين في دوراتك. تسجيل المدربين من صلاحية رئيس المدربين.</p>'}
   <div class="grid2"><div><label>الاسم الكامل</label><input name="name" required></div>
   <div><label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr" required></div></div>
   <div class="grid2"><div><label>الرقم الوظيفي / رقم المتدرب <span class="muted small">(اختياري)</span></label><input name="emp_id" dir="ltr"></div>
   <div><label>الدورة <span class="muted small" id="crq">${chief ? '(اختياري)' : ''}</span></label><select name="course_id" ${chief ? '' : 'required'}>${chief ? '<option value="">— بدون دورة —</option>' : ''}${courseOptions('')}</select></div></div>
   <div id="mi"></div><button class="btn">أرسل الدعوة</button></form></div>
  <div class="card"><h2>بانتظار إكمال التسجيل</h2><div id="invl"><p class="muted">…</p></div></div>`;
  if (!open.length && !chief) document.getElementById('fi').innerHTML = '<p class="msg info">لا توجد لديك دورات قائمة.</p>';
  const f = document.getElementById('fi');
  if (f.role && f.role.forEach) f.role.forEach((r) => r.onchange = () => { document.getElementById('crq').textContent = '(اختياري)'; });
  f.onsubmit = async (e) => {
    e.preventDefault(); const b = form(f); const m = document.getElementById('mi');
    try { const d = await api('/admin/people/invite', { body: b }); f.reset(); msg(m, `أُرسلت الدعوة إلى ${d.name} على ${d.email}`, "ok"); m.insertAdjacentHTML('beforeend', devLink(d)); invList(); }
    catch (x) { msg(m, x.message); }
  };
  invList();
}
async function invList() {
  const box = document.getElementById('invl'); if (!box) return;
  const { invites } = await api('/admin/people/invites');
  const when2 = (t) => t ? new Date(t).toLocaleString('ar-SA-u-ca-gregory-nu-latn', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
  box.innerHTML = invites.length ? `<div class="tw"><table><tr><th>الاسم</th><th>البريد</th><th>الصفة</th><th>الدورة</th><th>أُرسلت</th><th></th></tr>
   ${invites.map((x) => `<tr><td>${esc(x.name)}${x.emp_id ? `<div class="small muted" dir="ltr">${esc(x.emp_id)}</div>` : ''}</td><td dir="ltr" class="small">${esc(x.email || '—')}</td>
    <td>${x.role === 'instructor' ? '<span class="badge ok">مدرب</span>' : '<span class="badge">متدرب</span>'}</td><td class="small">${esc(x.courses || '—')}</td>
    <td class="small">${x.sent_at ? `${when2(x.sent_at)}${x.by_name ? `<div class="muted">${esc(x.by_name)}${x.sent_count > 1 ? ` · ${x.sent_count} مرات` : ''}</div>` : ''}${x.expired ? '<div><span class="badge warn">انتهت مدة الرابط</span></div>' : ''}` : '<span class="muted">لم تُرسل رسالة (أُضيف إلى دورة)</span>'}</td>
    <td style="white-space:nowrap">${x.email ? `<button class="btn small ghost" onclick="invAct(${x.id},'resend')">${x.sent_at ? 'أعد الإرسال' : 'أرسل الدعوة'}</button> ` : ''}<button class="btn small ghost" onclick="invAct(${x.id},'cancel')">إلغاء</button></td></tr>`).join('')}</table></div>`
    : '<p class="muted">لا توجد دعوات معلّقة.</p>';
}
window.invAct = async (id, act) => {
  if (act === 'cancel' && !confirm('إلغاء الدعوة وحذف هذا الشخص من الدورات؟ لم يدخل المنصة بعد، فلن يُفقد شيء من بياناته.')) return;
  try { const d = await api(`/admin/people/invites/${id}/${act}`, { body: {} }); if (d.dev_link) prompt('Test server — e-mail link', d.dev_link); invList(); } catch (x) { alert(errText(x.message)); }
};
const courseOptions = (sel) => OV.courses.filter((c) => !c.archived)
  .map((c) => `<option value="${c.id}" ${String(sel) === String(c.id) ? 'selected' : ''}>${esc(c.title)} (${c.type})</option>`).join('');
// visitors' interest (last 30 days): news shown and opened, sample lessons read, share channels, countries
function interestCard(d) {
  const N = (k, r) => (d.ev.find((x) => x.kind === k && x.ref === String(r)) || {}).n || 0;
  const news = d.news.map((x) => ({ ...x, v: N('nv', x.id), c: N('nc', x.id) })).filter((x) => x.v || x.c)
    .sort((a, b) => (b.v ? b.c / b.v : 0) - (a.v ? a.c / a.v : 0) || b.v - a.v);
  const SAMP = { '051-M9L1': 'مراحل الطوارئ وخدمة الإنذار (051)', '054-M3L2': 'مسافات الاضطراب الخلفي (054)', '055-M4L2': 'تقنية رقم ماخ (055)' };
  const lessons = d.ev.filter((x) => x.kind === 'sl').sort((a, b) => b.n - a.n);
  const CH = { wa: 'WhatsApp', x: 'X', in: 'LinkedIn', tg: 'Telegram', fb: 'Facebook', em: 'البريد', copy: 'نسخ الرابط', more: 'مشاركة الجوال', qr: 'تنزيل رمز QR' };
  const shares = d.ev.filter((x) => x.kind === 'sh').sort((a, b) => b.n - a.n);
  let names; try { names = new Intl.DisplayNames([LANG === 'en' ? 'en' : 'ar'], { type: 'region' }); } catch { names = null; }
  const flag = (c) => (/^[A-Z]{2}$/.test(c || '') && !['XX', 'T1', 'A1', 'A2', 'AP', 'EU'].includes(c) ? String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0))) : '🌐');
  // Cloudflare also reports special codes (XX unknown, T1 Tor, A1/A2 proxies…) that some browsers, such as Safari, refuse to name
  const cname = (c) => { if (c === 'T1') return 'شبكة Tor'; if (!/^[A-Z]{2}$/.test(c || '') || ['XX', 'A1', 'A2', 'AP', 'EU'].includes(c)) return 'غير معروف';
    try { return (names && names.of(c)) || c; } catch { return c; } };
  const totalC = d.countries.reduce((s, x) => s + x.visitors, 0) || 1;
  const empty = '<p class="muted">لا توجد بيانات بعد.</p>';
  return `<div class="card"><h2>اهتمام الزوار ودولهم <span class="badge">آخر 30 يوماً · تظهر لك فقط</span></h2>
  <p class="small muted">يُحسب كل زائر مرة واحدة في اليوم لكل خبر أو درس أو قناة. الدولة تُعرف من الشبكة كما يبلّغ بها Cloudflare، دون حفظ العنوان.</p>
  <h3>الأخبار والأبحاث</h3>${news.length ? `<div class="scroll"><table class="tbl"><tr><th>الخبر</th><th>ظهر لـ</th><th>فتحه</th><th>الاهتمام</th></tr>${news.map((x) => `<tr><td>${esc(x.title)}<div class="small muted">${({ research: 'أبحاث وتقارير · ', standards: 'مستجدات المعايير · ', incidents: 'تقارير الحوادث · ' })[x.kind] || ''}${esc(x.date)}${x.source ? ' · ' + esc(x.source) : ''}</div></td><td>${x.v}</td><td>${x.c}</td>
  <td><b>${x.v ? Math.round(100 * x.c / x.v) : 0}%</b></td></tr>`).join('')}</table></div>` : empty}
  <div class="row" style="align-items:flex-start;margin-top:12px">
  <div><h3>الدروس النموذجية الأكثر قراءة</h3>${lessons.length ? `<table class="tbl"><tr><th>الدرس</th><th>القرّاء</th></tr>${lessons.map((x) => `<tr><td>${esc(SAMP[x.ref] || x.ref)}</td><td>${x.n}</td></tr>`).join('')}</table>` : empty}</div>
  <div><h3>قنوات المشاركة</h3>${shares.length ? `<table class="tbl"><tr><th>القناة</th><th>مرات المشاركة</th></tr>${shares.map((x) => `<tr><td>${esc(CH[x.ref] || x.ref)}</td><td>${x.n}</td></tr>`).join('')}</table>` : empty}</div></div>
  <h3 style="margin-top:12px">دول الزوار</h3>${d.countries.length ? `<div class="scroll"><table class="tbl"><tr><th>الدولة</th><th>الزوار</th><th></th></tr>${d.countries.map((x) => `<tr><td>${flag(x.country)} ${esc(cname(x.country))}</td><td>${x.visitors}</td>
  <td style="width:45%"><div style="display:flex;align-items:center;gap:6px"><div style="height:8px;border-radius:6px;background:var(--blue);width:${Math.max(2, Math.round(100 * x.visitors / totalC))}%"></div><span class="small muted">${Math.round(100 * x.visitors / totalC)}%</span></div></td></tr>`).join('')}</table></div>` : empty}</div>`;
}
// public home page (chief instructor): news and events, messages from «راسلنا», ratings
// any display error is shown instead of a blank tab
async function tabSite() {
  try { await tabSiteInner(); }
  catch (e) { pane().innerHTML = `<div class="msg err"><b>تعذّر عرض الصفحة العامة:</b> <span dir="auto">${esc(e.message || e)}</span><div class="small">أرسل هذه الرسالة إلى المطوّر ليصلحها.</div></div>`; console.error(e); }
}
async function tabSiteInner() {
  // each part loads on its own: one failure no longer empties the whole tab, and the reason is shown
  const FAIL = [];
  const part = (path, name, empty) => api(path).catch((e) => { FAIL.push(`${name}: ${e.message}${e.data && e.data.detail ? ' — ' + e.data.detail : ''} (${e.status || '—'})`); return empty; });
  const Z = { visitors: 0, views: 0 };
  const [n, msgs, r, bot, st, vs, ins] = await Promise.all([
    part('/admin/site/news', 'الأخبار والفعاليات', { items: [] }), part('/admin/site/messages', 'رسائل «راسلنا»', { items: [], from: {} }),
    part('/admin/site/ratings', 'التقييمات', { items: [], summary: { n: 0, avg: 0 } }), part('/admin/site/bot', 'بوت الأخبار', { items: [], runs: [], sources: [] }),
    part('/admin/site/stats', 'بطاقات الأرقام', { items: [] }), part('/admin/site/visits', 'الزيارات', { today: Z, yesterday: Z, d7: Z, d30: Z, all: Z, days: [], areas: [] }),
    part('/admin/site/interest', 'الاهتمام والدول', { ev: [], countries: [], news: [] })]);
  const failCard = FAIL.length ? `<div class="msg err"><b>تعذّر تحميل جزء من الصفحة العامة:</b><ul style="margin:6px 0 0;padding-inline-start:20px">${FAIL.map((f) => `<li dir="auto">${esc(f)}</li>`).join('')}</ul><div class="small">أرسل هذه الرسالة إلى المطوّر ليصلحها. بقية الأجزاء ظاهرة أدناه.</div></div>` : '';
  // visitors: visible to the chief instructor only
  const AREA = { home: 'الصفحة الرئيسية والبوابة', sample: 'الدروس النموذجية', lessons: 'الدروس النظرية', practical: 'التدريب العملي', privacy: 'سياسة الخصوصية', research: 'الأبحاث والتقارير', outline: 'صفحات وصف الدورات', language: 'لغة الطيران' };
  const tile = (label, x) => `<div class="course" style="gap:2px"><span class="small muted">${label}</span><b style="font-size:24px">${(x.visitors || 0).toLocaleString('en')}</b><span class="small muted">${tr('زائر', 'visitors')} · ${(x.views || 0).toLocaleString('en')} ${tr('مشاهدة', 'views')}</span></div>`;
  const maxV = Math.max(1, ...vs.days.map((d) => d.visitors));
  const visitsCard = `<div class="card"><h2>الزيارات <span class="badge">تظهر لك فقط</span></h2>
  <p class="small muted">تُعدّ فتحات الصفحات فقط، ويُحسب الزائر مرة واحدة في اليوم، دون ملفات تعريف (كوكيز) ودون حفظ أي بيانات شخصية. لا تُعدّ زيارات محركات البحث والبرامج الآلية.${vs.all.since ? ` العدّ بدأ في <span dir="ltr">${esc(vs.all.since)}</span>.` : ''}</p>
  <div class="grid">${tile('اليوم', vs.today)}${tile('أمس', vs.yesterday)}${tile('آخر 7 أيام', vs.d7)}${tile('آخر 30 يوماً', vs.d30)}${tile('منذ البداية', vs.all)}</div>
  <div class="row" style="margin-top:14px;align-items:flex-start"><div><h3>آخر 14 يوماً</h3>${vs.days.length ? `<table class="tbl"><tr><th>اليوم</th><th>الزوار</th><th>المشاهدات</th><th></th></tr>${vs.days.map((d) => `<tr><td class="small" dir="ltr">${esc(d.day)}</td><td>${d.visitors}</td><td>${d.views}</td><td style="width:40%"><div style="height:8px;border-radius:6px;background:var(--blue);width:${Math.round(100 * d.visitors / maxV)}%"></div></td></tr>`).join('')}</table>` : '<p class="muted">لا توجد زيارات بعد.</p>'}</div>
  <div><h3>الأقسام (آخر 30 يوماً)</h3>${vs.areas.length ? `<table class="tbl"><tr><th>القسم</th><th>الزوار</th><th>المشاهدات</th></tr>${vs.areas.map((x) => `<tr><td>${AREA[x.area] || esc(x.area)}</td><td>${x.visitors}</td><td>${x.views}</td></tr>`).join('')}</table>` : '<p class="muted">لا توجد زيارات بعد.</p>'}</div></div></div>`;
  window.BOT = bot;
  const runOf = (id) => bot.runs.find((x) => x.source === id);
  const srcName = (id) => (bot.sources.find((x) => x.id === id) || {}).name || id;
  const botCard = `<div class="card"><h2>بوت الأخبار ${bot.items.length ? `<span class="badge warn">${bot.items.length} بانتظار الاعتماد</span>` : ''}</h2>
  <p class="small muted">يزور المصادر الرسمية كل يوم الساعة 6 صباحاً، ويجهّز لكل خبر جديد عنواناً وملخصاً بالعربية مع رابط المصدر. لا يُنشر شيء قبل اعتمادك، ويمكنك تعديل العنوان والملخص قبل النشر.${bot.ai ? '' : ' <b>تنبيه:</b> خدمة الذكاء الاصطناعي غير متاحة هنا، فتظهر العناوين الأصلية دون ملخص.'}</p>
  <div class="scroll"><table class="tbl"><tr><th>المصدر</th><th>آخر تشغيل</th><th>الرابط المقروء</th><th></th></tr>${bot.sources.map((x) => { const rr = runOf(x.id); return `<tr><td>${esc(x.name)}</td>
  <td class="small">${rr ? (rr.ok ? `<span class="badge ok">نجح</span> ${rr.found} جديد` : `<span class="badge bad">تعذّر</span> ${esc(rr.note)}`) + `<div class="muted">${esc(rr.at.slice(0, 16))}</div>` : '<span class="muted">لم يعمل بعد</span>'}</td>
  <td><input dir="ltr" class="small" style="min-width:220px" id="src-${x.id}" value="${esc(x.url)}"><div class="small muted">${({ research: 'أبحاث وتقارير', standards: 'مستجدات المعايير', incidents: 'تقارير الحوادث' })[x.cat] || 'أخبار'}</div></td>
  <td class="actions"><button class="btn small ghost" onclick="saveSrc('${x.id}')">حفظ الرابط</button><button class="btn small" onclick="runBot('${x.id}')">تشغيل الآن</button></td></tr>`; }).join('')}</table></div>
  <div class="actions" style="margin:10px 0"><button class="btn" onclick="runBot('')">تشغيل البوت لكل المصادر الآن</button><span id="botm" class="small"></span></div>
  ${bot.items.map((x) => `<div class="course" style="margin-bottom:10px"><div class="small muted">${esc(srcName(x.source))} · ${esc(x.date || '')} · <a href="${esc(x.url)}" target="_blank" rel="noopener">الخبر الأصلي ↗</a></div>
  <div><label class="small">ينشر في</label> <select id="bk-${x.id}" style="width:auto;padding:4px 8px">${BOTKINDS.map(([k, t]) => `<option value="${k}"${(x.cat || 'news') === k ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div class="small muted" dir="auto">${esc(x.title_src || '')}</div>
  <label class="small">العنوان</label><input id="bt-${x.id}" value="${esc(x.title_ar || '')}">
  <label class="small">الملخص</label><textarea id="bs-${x.id}" rows="2" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit">${esc(x.summary_ar || '')}</textarea>
  ${x.cat !== 'news' && x.cat ? `<label class="small">أبرز النقاط (سطر لكل نقطة) — تظهر في صفحة البحث الداخلية</label><textarea id="bp-${x.id}" rows="5" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit">${esc(x.points_ar || '')}</textarea>` : ''}
  ${x.stats.length ? `<div class="small" style="background:var(--sky);border-radius:8px;padding:8px 10px"><b>إحصاءات وجدها البوت:</b>${x.stats.map((t, i) => `<div style="margin-top:6px"><b dir="ltr">${esc(t.value)}</b> — ${esc(t.label_ar)}
  <div class="muted" dir="auto">«${esc(t.quote)}»</div><select id="sl-${x.id}-${i}" style="width:auto;padding:4px"><option value="1">البطاقة 1</option><option value="2">البطاقة 2</option><option value="3">البطاقة 3</option><option value="4">البطاقة 4</option></select>
  <button class="btn small ghost" onclick="useStat(${x.id},${i})">ضعها في البطاقة</button></div>`).join('')}</div>` : ''}
  <div class="actions" style="margin-top:8px"><button class="btn small ok" onclick="botAct(${x.id},'publish')">نشر</button><button class="btn small ghost" onclick="botAct(${x.id},'dismiss')">تجاهل</button></div></div>`).join('') || '<p class="muted">لا توجد أخبار بانتظار الاعتماد.</p>'}</div>`;
  const statsCard = `<div class="card"><h2>بطاقات «الطيران بالأرقام»</h2><p class="small muted">الأرقام الأربعة في الصفحة العامة. عدّلها يدوياً، أو ضع فيها رقماً وجده البوت بعد التحقق منه في المصدر.</p>
  <div class="grid">${st.items.map((x) => `<form class="course" data-slot="${x.slot}" onsubmit="saveStat(event)"><b>البطاقة ${x.slot}</b>
  <input name="value" value="${esc(x.value)}" placeholder="الرقم" required><input name="label" value="${esc(x.label)}" placeholder="ماذا يعدّ" required>
  <input name="note" value="${esc(x.note || '')}" placeholder="المصدر والسنة"><input name="url" dir="ltr" value="${esc(x.url || '')}" placeholder="رابط المصدر https://">
  <div class="actions"><button class="btn small">حفظ</button><button type="button" class="btn small ghost" onclick="resetStat(${x.slot})">الأصلي</button></div></form>`).join('')}</div></div>`;
  const today = new Date().toISOString().slice(0, 10);
  const unread = msgs.items.filter((x) => !x.seen).length;
  pane().innerHTML = failCard + visitsCard + interestCard(ins) + botCard + statsCard + `<div class="card"><h2>الأخبار والفعاليات</h2><p class="small muted">تظهر في الصفحة الرئيسية العامة: آخر 6 أخبار، والفعاليات التي لم يمضِ تاريخها. <a href="#/welcome">معاينة الصفحة</a></p>
  <form id="nf"><div class="row"><select name="kind"><option value="news">خبر</option><option value="research">أبحاث وتقارير</option><option value="event">فعالية</option></select><input name="date" type="date" value="${today}" required></div>
  <label>العنوان</label><input name="title" required maxlength="160"><label>ملخص قصير (اختياري)</label><input name="summary" maxlength="400">
  <div class="row"><div><label>الرابط (اختياري)</label><input name="url" dir="ltr" placeholder="https://"></div><div><label>المكان (للفعاليات)</label><input name="place" maxlength="120"></div></div>
  <label>المصدر (اختياري)</label><input name="source" maxlength="120" placeholder="مثل: الهيئة العامة للطيران المدني">
  <label>أبرز النقاط (للأبحاث والتقارير، سطر لكل نقطة — اختياري)</label><textarea name="points" rows="4" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit"></textarea>
  <div id="nm"></div><button class="btn" style="margin-top:10px">نشر</button></form>
  <div class="scroll" style="margin-top:14px"><table class="tbl"><tr><th>النوع</th><th>التاريخ</th><th>العنوان</th><th></th></tr>
  ${n.items.map((x) => `<tr><td>${x.kind === 'event' ? '<span class="badge warn">فعالية</span>' : x.kind === 'research' ? '<span class="badge ok">أبحاث وتقارير</span>' : x.kind === 'standards' ? '<span class="badge ok">مستجدات المعايير</span>' : x.kind === 'incidents' ? '<span class="badge warn">تقارير الحوادث</span>' : '<span class="badge">خبر</span>'}</td><td class="small" dir="ltr">${esc(x.date)}</td>
  <td>${esc(x.title)}${x.url ? ` <a class="small" href="${esc(x.url)}" target="_blank" rel="noopener">↗</a>` : ''}${x.place ? `<div class="small muted">${esc(x.place)}</div>` : ''}</td>
  <td><button class="btn small bad" onclick="delNews(${x.id})">حذف</button></td></tr>`).join('') || '<tr><td colspan=4 class="muted">لا يوجد شيء منشور.</td></tr>'}</table></div></div>
  <div class="card"><h2>رسائل «راسلنا» ${unread ? `<span class="badge warn">${unread} جديدة</span>` : ''}</h2><p class="small muted">تصل نسخة من كل رسالة إلى بريد المنصة أيضاً. اكتب ردك تحت الرسالة، فيصل إلى المرسل من عنوان المنصة <b dir="ltr">${esc((msgs.from || {}).address || '')}</b>، ويعود جوابه إلى البريد نفسه.</p>
  ${msgs.items.map((x) => `<div class="course" style="margin-bottom:8px;${x.seen ? 'opacity:.7' : ''}"><div class="small muted">${esc(x.at.slice(0, 16))} · ${esc(x.name)} · <a dir="ltr" href="mailto:${esc(x.email)}?subject=${encodeURIComponent('رد: ' + (x.subject || 'رسالتك'))}">${esc(x.email)}</a></div>
  ${x.subject ? `<b>${esc(x.subject)}</b>` : ''}<div style="white-space:pre-wrap">${esc(x.message)}</div>
  ${x.replies.map((r) => `<div class="small" style="border-inline-start:3px solid var(--ok);padding:4px 10px;background:#f3faf6;border-radius:6px"><b>ردّ المنصة</b> · ${esc(r.at.slice(0, 16))}${r.by_name ? ' · ' + esc(r.by_name) : ''}<div style="white-space:pre-wrap">${esc(r.body)}</div></div>`).join('')}
  <textarea id="rp-${x.id}" rows="3" placeholder="اكتب ردك هنا" style="width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;font:inherit"></textarea>
  <div class="actions"><button class="btn small" onclick="replyMsg(${x.id})">إرسال الرد</button>${x.seen ? '' : `<button class="btn small ghost" onclick="seenMsg(${x.id})">تمت القراءة</button>`}<span class="small" id="rpm-${x.id}"></span></div></div>`).join('') || '<p class="muted">لا توجد رسائل.</p>'}</div>
  <div class="card"><h2>التقييمات</h2><p>${r.summary.n ? `المتوسط <b>${r.summary.avg}</b> من 5 · ${r.summary.n} تقييم` : 'لا توجد تقييمات بعد.'}</p>
  <div class="scroll"><table class="tbl"><tr><th>التاريخ</th><th>النجوم</th><th>الملاحظة</th><th>الحساب</th></tr>${r.items.map((x) => `<tr><td class="small">${esc(x.at.slice(0, 16))}</td><td style="color:#d89a18">${'★'.repeat(x.stars)}</td><td>${esc(x.comment || '—')}</td><td class="small">${esc(x.name || 'زائر')}</td></tr>`).join('')}</table></div></div>`;
  document.getElementById('nf').onsubmit = async (e) => { e.preventDefault(); try { await api('/admin/site/news', { body: form(e.target) }); tabSite(); } catch (x) { msg(document.getElementById('nm'), x.message); } };
}
window.runBot = async (src) => { const m = document.getElementById('botm'); m.textContent = 'يعمل… قد يستغرق دقيقة'; try { const d = await api('/admin/site/bot/run', { body: { source: src } });
  m.textContent = d.report.map((x) => (x.ok ? `✓ ${x.source}: ${x.found} جديد` : `✗ ${x.source}: ${x.error}`)).join(' · '); setTimeout(tabSite, 1500); } catch (x) { m.textContent = x.message; } };
window.saveSrc = async (id) => { try { await api('/admin/site/bot/source', { body: { id, url: document.getElementById('src-' + id).value.trim() } }); tabSite(); } catch (x) { alert(x.message); } };
const BOTKINDS = [['news', 'الأخبار'], ['research', 'أبحاث وتقارير'], ['standards', 'مرجع المراقب: مستجدات المعايير'], ['incidents', 'مرجع المراقب: تقارير الحوادث']];
window.botAct = async (id, act) => { try { await api(`/admin/site/bot/${id}/${act}`, { body: act === 'publish' ? { kind: (document.getElementById('bk-' + id) || {}).value, title: document.getElementById('bt-' + id).value, summary: document.getElementById('bs-' + id).value, ...(document.getElementById('bp-' + id) ? { points: document.getElementById('bp-' + id).value } : {}) } : {} }); tabSite(); } catch (x) { alert(x.message); } };
window.useStat = async (id, i) => { const x = BOT.items.find((y) => y.id === id); const t = x.stats[i]; const slot = document.getElementById(`sl-${id}-${i}`).value;
  const src = (BOT.sources.find((y) => y.id === x.source) || {}).name || '';
  if (!confirm(`وضع «${t.value} — ${t.label_ar}» في البطاقة ${slot}؟ تحقّق من الرقم في المصدر أولاً.`)) return;
  try { await api('/admin/site/stats', { body: { slot, value: t.value, label: t.label_ar, note: `${src}${x.date ? ' · ' + x.date.slice(0, 4) : ''}`, url: x.url } }); tabSite(); } catch (y) { alert(y.message); } };
window.saveStat = async (e) => { e.preventDefault(); try { await api('/admin/site/stats', { body: { ...form(e.target), slot: e.target.dataset.slot } }); tabSite(); } catch (x) { alert(x.message); } };
window.resetStat = async (slot) => { if (!confirm('إرجاع البطاقة إلى رقمها الأصلي؟')) return; await api('/admin/site/stats/reset', { body: { slot } }); tabSite(); };
window.delNews = async (id) => { if (!confirm('حذف من الصفحة العامة؟')) return; await api('/admin/site/news/' + id, { method: 'DELETE' }); tabSite(); };
window.replyMsg = async (id) => {
  const t = document.getElementById('rp-' + id).value.trim(); const m = document.getElementById('rpm-' + id);
  if (!t) return; if (!confirm('إرسال الرد إلى المرسل من بريد المنصة؟')) return;
  m.textContent = '…'; try { await api(`/admin/site/messages/${id}/reply`, { body: { text: t } }); tabSite(); } catch (x) { m.textContent = errText(x.message); }
};
window.seenMsg = async (id) => { await api('/admin/site/messages/' + id + '/seen', { body: {} }); tabSite(); };
function viewHomePages() {
  pane().innerHTML = `<div class="grid">${PROGS.map((p) => progCard(p, '', (p.type === 'OJTIR' ? '<a class="btn ghost" href="/ojti-refresher/admin">تقارير تمارين Refresher</a>' : '')
    + (p.theory ? `<a class="btn ghost" href="${p.theory}admin">تقارير النظري ${p.n}</a>` : ''))).join('')}</div>`;
}

// the joining condition kept with a request
function condText(info) {
  let i = null; try { i = info ? JSON.parse(info) : null; } catch {}
  if (!i) return '<span class="muted">—</span>';
  const s = i.saca ? '<span class="badge">SACA</span> ' : '';
  return s + condCore(i);
}
function condCore(i) {
  if (i['051'] === 'passed') return '<span class="badge ok">اجتاز 051</span>';
  if (i['051']) return `<span class="badge">لم يُكمل 051</span> <span dir="ltr">${esc(i['051'])}</span>`;
  if (i.years) return `<span class="badge">مراقب ممارس</span> خبرة ${esc(i.years)} سنوات${i.unit ? ' · ' + esc(i.unit) : ''}` + ratingText(i);
  if (i.ojti_date) return `حصل على OJTI في <span dir="ltr">${esc(i.ojti_date)}</span>${i.unit ? ' · ' + esc(i.unit) : ''}` + ratingText(i);
  return i.saca ? '' : '—';
}
// conditions asked when joining by course code (shown once the code's course type is known)
const RATING_LBL = { TWR: ['برج (مراقبة المطار)', 'Aerodrome (Tower)'], APP: ['اقتراب', 'Approach'], ACC: ['منطقة', 'Area (ACC)'] };
function ratingField() {
  return `<label>${tr('الرخصة المؤهل عليها (اختر واحدة أو أكثر)', 'Rating you hold (choose one or more)')}</label>
    <div class="row" style="gap:14px;flex-wrap:wrap;margin:4px 0 8px">${Object.keys(RATING_LBL).map((k) => `<label class="small" style="display:flex;gap:6px;align-items:center;font-weight:400;margin:0"><input type="checkbox" name="rating_${k}" value="1" style="width:auto;margin:0"> ${tr(RATING_LBL[k][0], RATING_LBL[k][1])}</label>`).join('')}</div>`;
}
function ratingText(i) {
  return i && Array.isArray(i.rating) && i.rating.length ? ' · <span class="badge">' + i.rating.map((k) => (RATING_LBL[k] || [k])[0]).join(' + ') + '</span>' : '';
}
function condFields(type) {
  if (type === 'OJTI') return ratingField() + `<label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="active" value="1" style="width:auto;margin-top:4px" required>
    <span>${tr('أُقرّ بأنني مراقب جوي ممارس حالياً.', 'I confirm that I am a practising air traffic controller.')}</span></label>
    <label>${tr('سنوات الخبرة في المراقبة الجوية', 'Years of air traffic control experience')}</label><input name="years" type="number" min="0" max="60" step="0.5" dir="ltr" required>
    <label>${tr('الوحدة أو جهة العمل (اختياري)', 'Unit or employer (optional)')}</label><input name="unit" maxlength="80">
    <p class="small muted">${tr('دورة OJTI للمراقبين الممارسين بخبرة تزيد على 3 سنوات. يتحقق المدرب من ذلك.', 'The OJTI course is for practising controllers with more than 3 years of experience. The instructor checks this.')}</p>`;
  if (type === 'OJTIR') return ratingField() + `<label>${tr('تاريخ حصولك على OJTI', 'Date you obtained OJTI')}</label><input name="ojti_date" type="date" dir="ltr" required>
    <label>${tr('الوحدة أو جهة العمل (اختياري)', 'Unit or employer (optional)')}</label><input name="unit" maxlength="80">
    <p class="small muted">${tr('الدورة التنشيطية لمن مضى على حصوله على OJTI أكثر من 6 أشهر. يتحقق المدرب من ذلك.', 'The refresher is for holders of OJTI for more than 6 months. The instructor checks this.')}</p>`;
  return '';
}
// looks the code up and fills `box` with its conditions; returns the course info or null
let codeTimer = null;
function watchCode(input, box, after) {
  const run = async () => {
    const v = input.value.trim(); box.innerHTML = ''; if (v.length < 4) { if (after) after(null); return; }
    try { const r = await fetch('/api/course-code?code=' + encodeURIComponent(v)); const d = await r.json(); if (!r.ok) throw 0;
      box.innerHTML = `<p class="small" style="margin:4px 0">${tr('الدورة:', 'Course:')} <b>${esc(d.title)}</b> <span class="small muted">${tr('— تدخلها مباشرة برمزها', '— you join at once with its code')}</span></p>` + condFields(d.type);
      if (after) after(d);
    } catch { if (after) after(null); }
  };
  input.addEventListener('input', () => { clearTimeout(codeTimer); codeTimer = setTimeout(run, 450); });
}
// SACA trainees pick their own course (group) from the open courses instead of typing a code
const TYPE_LBL = { TWR: '052 TWR', APP: '053 APP', APS: '054 APS', ACS: '054 ACS', ACP: '055 ACP', OJTI: '325 OJTI', OJTIR: 'OJTI Refresher' };
function sacaPicker(chk, wrap, sel, codew, box, after) {
  let list = null;
  const fill = async () => {
    if (!list) { try { list = (await api('/saca-courses')).courses; } catch { list = []; } }
    const groups = {}; list.forEach((c) => (groups[c.type] = groups[c.type] || []).push(c));
    sel.innerHTML = `<option value="">${tr('— اختر دورتك —', '— choose your course —')}</option>` + Object.keys(groups).map((t) =>
      `<optgroup label="${esc(TYPE_LBL[t] || t)}">${groups[t].map((c) => `<option value="${c.id}" data-type="${esc(c.type)}">${esc(c.title)}</option>`).join('')}</optgroup>`).join('')
      + (list.length ? '' : `<option value="" disabled>${tr('لا توجد دورات مفتوحة للتسجيل الآن', 'No courses are open for registration now')}</option>`);
  };
  chk.onchange = async () => {
    wrap.hidden = !chk.checked; sel.required = chk.checked; if (codew) { codew.hidden = chk.checked; const ci = codew.querySelector('input'); if (chk.checked) ci.value = ''; }
    box.innerHTML = ''; if (chk.checked) await fill(); if (after) after();
  };
  sel.onchange = () => {
    const o = sel.selectedOptions[0]; const t = o && o.dataset.type;
    box.innerHTML = t ? condFields(t) + `<p class="small muted">${tr('بدون رمز الدورة يصل طلبك إلى المدرب لاعتماده. إن كان معك الرمز فاكتبه بدلاً من الاختيار، فتدخل الدورة مباشرة.', 'Without the course code, your request goes to the instructor for approval. If you have the code, enter it instead and you join at once.')}</p>` : '';
  };
}
function tabRequests() {
  const withCourse = OV.requests.filter((r) => r.course_id);
  const outside = OV.requests.filter((r) => !r.course_id);
  const opts = courseOptions();
  pane().innerHTML = `<div class="card"><h2>طلبات الانضمام برمز دورة</h2>
  ${withCourse.length ? `<p class="small muted">راجع عمود شرط الالتحاق قبل الاعتماد: تقدّم المتقدم في 051 (للاطلاع، فرمز الدورة يكفي)، وما أقرّ به لدورتي OJTI والتنشيطية.</p><div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>الدورة</th><th>شرط الالتحاق</th><th>التاريخ</th><th></th></tr>
  ${withCourse.map((r) => `<tr><td>${esc(r.name)} ${r.status === 'active' ? '<span class="badge">متدرب حالي</span>' : ''}</td><td dir="ltr">${esc(r.emp_id)}</td><td>${esc(r.course_title)}</td><td class="small">${condText(r.info)}</td><td class="small">${esc(r.created_at.slice(0, 16))}</td>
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
  ${c.archived ? '' : `<details class="card" style="margin-top:12px;padding:10px 12px"><summary><b>إضافة متدرب أو مدرب إلى الدورة</b></summary>
  <p class="small muted">سجّل له أو لم يسجّل: اكتب رقمه الوظيفي أو بريده (أو كليهما). إن لم يكن له حساب، تُحفظ بياناته، وعندما يفتح صفحة التسجيل ويكتب البريد أو الرقم نفسه تظهر له الدورة ورمزها والاسم، فيكمل بقية بياناته ويفعّل حسابه.</p>
  <form id="addP"><div class="row"><div><label>الصفة</label><select name="role"><option value="trainee">متدرب</option>${OV.perms.courses ? '<option value="instructor">مدرب</option>' : ''}</select></div>
  <div><label>الاسم</label><input name="name" placeholder="مطلوب لمن ليس له حساب"></div></div>
  <div class="row"><div><label>الرقم الوظيفي</label><input name="emp_id" dir="ltr"></div><div><label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr"></div></div>
  <div id="addPm"></div><button class="btn">إضافة</button></form></details>`}
  <h3 style="margin-top:12px">المشاركون</h3><p class="small muted">السجلات محفوظة دائماً: المنقول والمُزال يبقى ظاهراً هنا وفي سجله.</p>
  <div class="actions" style="margin-bottom:8px"><button class="btn small ghost" onclick="exportCourse(${cid})">تنزيل سجل الدورة (Excel)</button>
  <a class="btn small" href="#/messages/new?to=course:${cid}" onclick="closeModal()">رسالة للدورة</a><a class="btn small ghost" href="#/messages/new?to=course:${cid}&kind=assign" onclick="closeModal()">إحالة تمرين</a><a class="btn small ghost" href="#/messages/new?to=course:${cid}&kind=alert" onclick="closeModal()">تنبيه</a></div>
  ${bulkBar('m', cid)}
  <div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>في الدورة</th><th></th></tr>
  ${rest.map((u) => { const [t, k] = ES[u.enroll_status] || [u.enroll_status, '']; const nm = esc(u.name).replace(/'/g, ''); return `<tr><td>${u.enroll_status === 'approved' ? `<input type="checkbox" class="pick-m" value="${u.id}" style="width:auto;margin-inline-end:6px">` : ''}${esc(u.name)}${u.must_change ? ' <span class="badge warn">لم يغيّر المؤقتة</span>' : ''}${u.status !== 'active' ? ' ' + badge(u.status) : ''}</td><td dir="ltr">${/^U[A-Z0-9]{7}$/.test(u.emp_id) && u.source === 'invite' ? '' : esc(u.emp_id)}${u.source === 'invite' && u.email ? `<div class="small muted">${esc(u.email)}</div>` : ''}</td>
  <td><span class="badge ${k}">${t}</span></td>
  <td class="actions"><button class="btn small" onclick="record(${u.id})">السجل</button>
  ${u.enroll_status === 'approved' ? `<a class="btn small ghost" href="#/messages/new?to=user:${u.id}" onclick="closeModal()">مراسلة</a><button class="btn small ghost" onclick="notes(${u.id},${cid},'${nm}')">ملاحظات</button>${OV.perms.transfer && others.length ? `<select id="tr${u.id}" style="width:auto"><option value="">نقل إلى…</option>${others.map((o) => `<option value="${o.id}">${esc(o.title)}</option>`).join('')}</select><button class="btn small ghost" onclick="transfer(${u.id},${cid},'${nm}')">نقل</button>` : ''}
  ${u.source === 'invite' ? '' : `<button class="btn small ghost" onclick="resetPw(${u.id},'${nm}')">كلمة مرور مؤقتة</button>`}
  <button class="btn small bad" onclick="removeMember(${cid},${u.id})">إزالة</button>` : ''}</td></tr>`; }).join('') || '<tr><td colspan=4 class="muted">لا يوجد متدربون.</td></tr>'}</table></div>`);
  bindAddPerson(cid);
};
function bindAddPerson(cid) {
  const f = document.getElementById('addP'); if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault(); const m = document.getElementById('addPm');
    try {
      const d = await api(`/admin/courses/${cid}/people`, { body: form(f) });
      const who = d.role === 'instructor' ? 'مدرباً' : 'متدرباً';
      OV = await api('/admin/overview'); await members(cid);
      const m2 = document.getElementById('addPm'); document.querySelector('#addP')?.closest('details')?.setAttribute('open', '');
      if (d.result === 'invited') {
        msg(m2, `أُضيف ${d.name} ${who}. لم يُكمل تسجيله بعد: أرسل له رابط التسجيل، وعندما يكتب بريده أو رقمه تظهر له الدورة.`, 'ok');
        m2.insertAdjacentHTML('beforeend', `<p class="small"><span dir="ltr" style="user-select:all;font-family:monospace;font-size:13px;word-break:break-all">${esc(d.link)}</span> <button type="button" class="btn small ghost" onclick="navigator.clipboard.writeText('${esc(d.link)}');this.textContent='نُسخ'">نسخ الرابط</button></p>`);
      } else msg(m2, `${d.name} له حساب مسبق، وأُضيف إلى الدورة ${who}.`, 'ok');
    } catch (x) { msg(m, x.message); }
  };
}
// add the ticked trainees to another course (they stay in their current courses)
const bulkBar = (key, exclude) => { const cs = OV.courses.filter((x) => !x.archived && x.id !== exclude); return cs.length ? `<div class="row" style="align-items:center;gap:8px;margin:8px 0">
  <label class="small" style="flex:0;white-space:nowrap"><input type="checkbox" style="width:auto" onchange="document.querySelectorAll('.pick-${key}').forEach((x) => { x.checked = this.checked; })"> الكل</label>
  <select id="bulkTo-${key}" style="flex:1"><option value="">إضافة المحددين إلى دورة أخرى (مع بقائهم في دوراتهم)…</option>${cs.map((o) => `<option value="${o.id}">${esc(o.title)} (${o.type})</option>`).join('')}</select>
  <button type="button" class="btn small" style="flex:0" onclick="bulkEnroll('${key}')">إضافة</button></div><div id="bulkMsg-${key}"></div>` : ''; };
window.bulkEnroll = async (key) => {
  const ids = [...document.querySelectorAll('.pick-' + key + ':checked')].map((x) => Number(x.value));
  const to = Number(document.getElementById('bulkTo-' + key).value); const m = document.getElementById('bulkMsg-' + key);
  if (!ids.length) return msg(m, 'حدّد متدرباً واحداً على الأقل.'); if (!to) return msg(m, 'اختر الدورة.');
  const dest = OV.courses.find((x) => x.id === to);
  if (!confirm(`إضافة ${ids.length} متدرب إلى «${dest.title}»؟ يبقون في دوراتهم الحالية.`)) return;
  try {
    const d = await api('/admin/enroll', { body: { user_ids: ids, course_id: to } });
    OV = await api('/admin/overview');
    msg(document.getElementById('bulkMsg-' + key), `أُضيف ${d.added} إلى «${d.course}»${d.already ? ` · ${d.already} مسجّل فيها مسبقاً` : ''}${d.skipped ? ` · ${d.skipped} لم يُضف` : ''}.`, 'ok');
  } catch (x) { msg(m, x.message); }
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
const EVT = { approved: 'اعتُمد في الدورة', rejected: 'رُفض طلبه', removed: 'أُزيل من الدورة', transferred_out: 'نُقل من الدورة', transferred_in: 'نُقل إلى الدورة', rostered: 'أُضيف من قائمة', added: 'أضافه المدرب', claimed: 'أكمل تسجيله', joined_code: 'سجّل برمز الدورة' };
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
    document.getElementById('list').innerHTML = `${bulkBar('u', 0)}<div class="scroll"><table class="tbl"><tr><th>الاسم</th><th>الرقم</th><th>البريد</th><th>الدور</th><th>الحالة</th><th>الدورات</th><th></th></tr>
    ${users.map((u) => `<tr><td>${u.role === 'trainee' && u.status !== 'disabled' ? `<input type="checkbox" class="pick-u" value="${u.id}" style="width:auto;margin-inline-end:6px">` : ''}${esc(u.name)}${u.must_change ? ' <span class="badge warn">مؤقتة</span>' : ''}</td><td dir="ltr">${esc(u.emp_id)}</td><td dir="ltr" class="small">${esc(u.email || '—')}${u.email && !u.email_verified ? ' <span class="badge warn">غير مؤكد</span>' : ''}</td>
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
// training log by course code: the main log (active courses), one course at a time, and the archive of finished courses
window.LOGV = window.LOGV || { course: 0, archived: false };
async function tabLog() {
  const V = window.LOGV;
  const d = await api(`/admin/log?${V.course ? 'course=' + V.course : V.archived ? 'archived=1' : ''}`);
  const log = d.log; window.LAST_LOG = log;
  const shown = window.ONLY_NA ? log.filter((l) => !l.a_overall && l.ended_at) : log;
  const active = d.courses.filter((c) => !c.archived), archived = d.courses.filter((c) => c.archived);
  const chip = (c) => `<button class="btn small ${V.course === c.id ? '' : 'ghost'}" onclick="logView(${c.id},${c.archived ? 1 : 0})"><b dir="ltr">${esc(c.join_code || '—')}</b>&nbsp;· ${esc(c.title)} <span class="badge">${c.n}</span></button>`;
  const cur = V.course ? d.courses.find((c) => c.id === V.course) : null;
  const head = cur ? `<div class="course" style="margin:10px 0">
      <div class="row" style="align-items:center"><div><span class="small muted">${esc(cur.type)} · ${cur.archived ? '<span class="badge warn">مؤرشفة</span>' : '<span class="badge ok">فعّالة</span>'}</span>
      <h3 style="margin:4px 0">${esc(cur.title)}</h3><span class="small">رمز الدورة: <b dir="ltr">${esc(cur.join_code || '—')}</b>${cur.start_date ? ` · <span dir="ltr">${esc(cur.start_date)}${cur.end_date ? ' → ' + esc(cur.end_date) : ''}</span>` : ''}</span></div>
      ${OV.perms.chief || OV.perms.courses ? `<button class="btn small ghost" style="flex:0" onclick="archiveCourse(${cur.id},${cur.archived ? 0 : 1})">${cur.archived ? 'استعادة إلى السجل الرئيسي' : 'أرشفة الدورة'}</button>` : ''}</div>
      <div class="grid" style="margin-top:8px"><div class="course" style="gap:0"><span class="small muted">المشاركون</span><b style="font-size:22px">${cur.members}</b></div>
      <div class="course" style="gap:0"><span class="small muted">تدرّبوا</span><b style="font-size:22px">${cur.trainees}</b></div>
      <div class="course" style="gap:0"><span class="small muted">التمارين</span><b style="font-size:22px">${cur.n}</b></div>
      <div class="course" style="gap:0"><span class="small muted">آخر نشاط</span><b class="small" dir="ltr">${esc((cur.last || '—').slice(0, 16))}</b></div></div></div>
    <h3>المتدربون في الدورة</h3>${d.trainees && d.trainees.length ? `<div class="scroll"><table class="tbl"><tr><th>المتدرب</th><th>الحالة</th><th>التمارين</th><th>قُيّم منها</th><th>اختبارات نظرية ناجحة</th><th>آخر تمرين</th><th></th></tr>
    ${d.trainees.map((t) => `<tr><td>${esc(t.name)} <span class="small muted" dir="ltr">${esc(t.emp_id)}</span></td><td>${t.status === 'approved' ? '<span class="badge ok">في الدورة</span>' : t.status === 'transferred' ? '<span class="badge">نُقل</span>' : '<span class="badge warn">أُزيل</span>'}</td>
    <td>${t.n}</td><td>${t.assessed}</td><td>${t.quizzes}</td><td class="small" dir="ltr">${esc((t.last || '—').slice(0, 16))}</td><td><button class="btn small" onclick="record(${t.id})">السجل</button></td></tr>`).join('')}</table></div>` : '<p class="muted">لا يوجد متدربون في هذه الدورة.</p>'}
    <h3 style="margin-top:14px">تمارين الدورة</h3>` : '';
  pane().innerHTML = `<div class="card"><h2>سجل التدريب حسب الدورة</h2>
  <p class="muted small">السجل الرئيسي يضم الدورات الفعّالة. اختر رمز الدورة لترى المتدربين فيها وسجل كل من تدرّب. عند أرشفة الدورة ينتقل سجلها من السجل الرئيسي إلى الأرشيف، ويبقى محفوظاً. ${OV.perms.chief ? 'كل الدورات.' : 'دوراتك فقط.'}</p>
  <div class="actions" style="flex-wrap:wrap;gap:6px"><button class="btn small ${!V.course && !V.archived ? '' : 'ghost'}" onclick="logView(0,0)">السجل الرئيسي</button>${active.map(chip).join('')}
  <button class="btn small ${V.archived && !V.course ? '' : 'ghost'}" onclick="logView(0,1)">🗄 الأرشيف <span class="badge">${archived.length}</span></button></div>
  ${V.archived ? `<div class="actions" style="flex-wrap:wrap;gap:6px;margin-top:8px;padding:8px;background:var(--sky,#eef4fb);border-radius:10px"><span class="small muted">الدورات المؤرشفة:</span>${archived.map(chip).join('') || '<span class="small muted">لا توجد دورات مؤرشفة.</span>'}</div>` : ''}
  ${head}
  <div class="actions" style="margin:10px 0 8px;align-items:center"><button class="btn small ghost" onclick="exportLog()">تنزيل السجل (Excel)</button>
  <label class="small" style="display:flex;gap:6px;align-items:center;margin:0;font-weight:400"><input type="checkbox" style="width:auto" id="onlyNA" ${window.ONLY_NA ? 'checked' : ''}> المنتهية التي لم تُقيَّم فقط</label></div>
  ${logTable(shown, true)}</div>`;
  document.getElementById('onlyNA').onchange = (e) => { window.ONLY_NA = e.target.checked; tabLog(); };
}
window.logView = (course, archived) => { window.LOGV = { course, archived: !!archived }; tabLog(); };
window.archiveCourse = async (id, archived) => {
  if (!confirm(archived ? 'أرشفة الدورة؟ ينتقل سجلها من السجل الرئيسي إلى الأرشيف، ويُغلق دخول متدربيها إلى صفحاتها. يمكن استعادتها لاحقاً.' : 'استعادة الدورة إلى السجل الرئيسي؟')) return;
  await api('/admin/courses/' + id, { method: 'PATCH', body: { archived } }); OV = await api('/admin/overview'); window.LOGV = { course: id, archived: !!archived }; tabLog();
};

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
  const l0 = (window.LAST_LOG || [])[0], V = window.LOGV || {};
  const tag = V.course && l0 && l0.course_code ? l0.course_code : V.archived ? 'archive' : 'main';
  XLSX.writeFile(wb, `training-log-${tag}-${new Date().toISOString().slice(0, 10)}.xlsx`);
};
window.myRecord = async () => {
  const { log } = await api('/my-record');
  openModal(`<h2>${tr('تقاريري', 'My reports')}</h2>${perfSummary(log)}${logTable(log, false)}`);
};

window.addEventListener('hashchange', route);
// a page left open across a deployment would keep running the old code: check the version when the user
// comes back to the page or moves between screens (at most once a minute), and reload when it has changed
const APP_V = { v: null, at: 0 };
async function checkVersion() {
  if (Date.now() - APP_V.at < 60e3) return; APP_V.at = Date.now();
  try { const { v } = await (await fetch('/api/version', { cache: 'no-store' })).json();
    if (APP_V.v === null) APP_V.v = v; else if (v && v !== APP_V.v && !document.querySelector('form :focus')) location.reload(); } catch {}
}
checkVersion();
window.addEventListener('hashchange', checkVersion);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkVersion(); });
route().catch((e) => { $app.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; });
