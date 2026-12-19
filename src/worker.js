// SACA ATC Training Portal — Cloudflare Worker (API + protected course pages)
// Storage: Cloudflare D1 (binding DB). Static files: ./public (binding ASSETS).
import { ojtirTests } from './ojtir-tests.js';
import { lms, lmsSummary, lmsGuest, PROGRAMS, THEORY_OF } from './lms.js';
import { BRAND, mailReady, sendMail, verifyMail, resetMail, enrollMail, portalMsgMail, inviteMail } from './mail.js';
import { messages, inboxSummary } from './messages.js';
import { site, siteAdmin, sitemap } from './site.js';
import { runBot } from './bot.js';
import { countVisit } from './visits.js';

// order = order shown in the portal (051 first, then each specialty with its theory and practical pages)
const TYPES = {
  BASIC: { path: '051',            label: '051 — الدروس التأسيسية (Foundation)' },
  TWR:   { path: 'twr',            label: '052 — Aerodrome TWR (مراقبة المطار)' },
  APP:   { path: 'app',            label: '053 — APP (مراقبة الاقتراب الإجرائية)' },
  APS:   { path: 'aps',            label: '054 — APS (مراقبة الاقتراب رادار)' },
  ACS:   { path: 'acs',            label: '054 — ACS (مراقبة المنطقة رادار)' },
  ACP:   { path: 'acp',            label: '055 — ACP (مراقبة المنطقة الإجرائية)' },
  OJTI:  { path: 'ojti',           label: '325 — OJTI (مدرب التدريب على رأس العمل)' },
  OJTIR: { path: 'ojti-refresher', label: 'OJTI Refresher — الدورة التنشيطية' },
};
const SESSION_HOURS = 12;
const PW_ITER = 60000;       // permanent passwords
const TEMP_ITER = 10000;     // temporary passwords (must be changed at first login)
const MAX_FAILS = 8, LOCK_MIN = 15;
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TEMP_ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';

export default {
  async fetch(req, env, ctx) {
    // page openings are counted in the background (chief instructor's panel only)
    if (ctx && req.method === 'GET') ctx.waitUntil(countVisit(req, env, new URL(req.url)));
    try { return await handle(req, env); }
    catch (e) { return json({ error: 'خطأ في الخادم', detail: String(e && e.message || e) }, 500); }
  },
  // daily news bot (cron in wrangler.toml): collects new items for the chief instructor to review
  async scheduled(event, env, ctx) { ctx.waitUntil(runBot(env)); },
};

// ---------- helpers ----------
function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}
const err = (msg, status = 400) => json({ error: msg }, status);
function rand(n, alpha = ALPHA) {
  const b = crypto.getRandomValues(new Uint8Array(n)); let s = '';
  for (const x of b) s += alpha[x % alpha.length]; return s;
}
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const fromHex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
async function hashPw(pw, iter = PW_ITER, saltHex) {
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256);
  return `${iter}:${toHex(salt)}:${toHex(bits)}`;
}
async function checkPw(pw, stored) {
  const [iter, salt, hash] = String(stored).split(':');
  const again = (await hashPw(pw, Number(iter), salt)).split(':')[2];
  if (again.length !== hash.length) return false;
  let d = 0; for (let i = 0; i < hash.length; i++) d |= again.charCodeAt(i) ^ hash.charCodeAt(i);
  return d === 0;
}
function normDigits(s) {
  return String(s ?? '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
}
const cleanId = (s) => normDigits(s).replace(/\s+/g, '').toUpperCase();
const cleanName = (s) => String(s ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim();
const cleanCode = (s) => cleanId(s);
function getCookie(req, name) {
  for (const part of (req.headers.get('cookie') || '').split(';')) {
    const [k, ...v] = part.trim().split('='); if (k === name) return v.join('=');
  }
  return null;
}
async function body(req) { try { return await req.json(); } catch { return {}; } }
function validId(id) { return /^[A-Z0-9-]{3,20}$/.test(id); }
function validateNew(b) {
  if (cleanName(b.name).length < 3) return 'اكتب الاسم كاملاً';
  if (!validId(cleanId(b.emp_id))) return 'الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)';
  if (String(b.password || '').length < 8) return 'كلمة المرور 8 خانات على الأقل';
  return null;
}
const pub = (u) => ({ id: u.id, name: u.name, emp_id: u.emp_id, role: u.role, status: u.status, must_change: !!u.must_change,
  email: u.email || '', email_verified: !!u.email_verified });

// ---------- e-mail accounts ----------
// Every account signs in with its e-mail (or its number), activates it from a link sent by e-mail, and can reset a forgotten password by e-mail.
const VERIFY_HOURS = 24, RESET_MIN = 60, RESEND_GAP_S = 90;
const cleanEmail = (s) => String(s ?? '').normalize('NFKC').trim().toLowerCase();
const validEmail = (e) => e.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
let accountsReady = false;
async function ensureAccounts(DB) {
  if (accountsReady) return;
  const cols = (await DB.prepare('PRAGMA table_info(users)').all()).results.map((c) => c.name);
  if (!cols.includes('email')) await DB.prepare('ALTER TABLE users ADD COLUMN email TEXT').run();
  if (!cols.includes('email_verified')) await DB.prepare('ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0').run();
  await DB.batch([
    DB.prepare('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(email)'),
    DB.prepare(`CREATE TABLE IF NOT EXISTS email_tokens ( hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, kind TEXT NOT NULL,
      email TEXT NOT NULL, expires INTEGER NOT NULL, created INTEGER NOT NULL )`),
    DB.prepare('CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id, kind)'),
  ]);
  accountsReady = true;
}
// creates a one-time link and sends it; only the token's hash is stored
async function mailLink(env, url, u, kind, email) {
  const DB = env.DB;
  const last = await DB.prepare('SELECT MAX(created) t FROM email_tokens WHERE user_id=? AND kind=?').bind(u.id, kind).first();
  if (last && last.t && Date.now() - last.t < RESEND_GAP_S * 1000) return { wait: true };
  const token = toHex(crypto.getRandomValues(new Uint8Array(24)));
  const life = kind === 'reset' ? RESET_MIN * 60e3 : VERIFY_HOURS * 3600e3;
  await DB.batch([
    DB.prepare('DELETE FROM email_tokens WHERE expires<? OR (user_id=? AND kind=?)').bind(Date.now(), u.id, kind),
    DB.prepare('INSERT INTO email_tokens(hash,user_id,kind,email,expires,created) VALUES(?,?,?,?,?,?)')
      .bind(await sha(token), u.id, kind, email, Date.now() + life, Date.now()),
  ]);
  const link = `${url.origin}/#/${kind === 'reset' ? 'reset' : 'verify'}?t=${token}`;
  return sendMail(env, url, email, kind === 'reset' ? resetMail(u.name, link) : verifyMail(u.name, link), link);
}
// e-mail the course's instructors (the chief instructors if it has none) about a registration.
// kind: 'code' joined with the course code, 'request' waits for approval, 'claimed' completed an invitation.
// A failed e-mail never blocks the registration.
async function notifyStaff(env, url, cid, who, kind) {
  try {
    const DB = env.DB;
    const c = await DB.prepare('SELECT id,title FROM courses WHERE id=?').bind(cid).first(); if (!c) return;
    let { results } = await DB.prepare(`SELECT u.name,u.email FROM course_instructors ci JOIN users u ON u.id=ci.user_id
      WHERE ci.course_id=? AND u.status='active' AND u.email IS NOT NULL AND u.email<>'' AND u.email_verified=1`).bind(cid).all();
    if (!results.length) results = (await DB.prepare("SELECT name,email FROM users WHERE role='chief' AND status='active' AND email IS NOT NULL AND email<>'' AND email_verified=1").all()).results;
    const link = `${url.origin}/#/admin?tab=${kind === 'request' ? 'requests' : 'courses'}`;
    const shown = { name: who.name, emp_id: /^U[A-Z0-9]{7}$/.test(String(who.emp_id || '')) ? '' : who.emp_id };
    for (const s of results) { try { await sendMail(env, url, s.email, enrollMail(s.name, shown, c.title, kind, link), link); } catch (e) { /* not delivered: still visible in the portal */ } }
  } catch (e) { /* never block registration */ }
}
async function takeToken(DB, token, kind) {
  const h = await sha(String(token || ''));
  const t = await DB.prepare('SELECT * FROM email_tokens WHERE hash=? AND kind=?').bind(h, kind).first();
  if (!t || t.expires < Date.now()) return null;
  await DB.prepare('DELETE FROM email_tokens WHERE hash=?').bind(h).run();
  return t;
}
// registered by an instructor (name and e-mail): who sent it, and the e-mailed link to complete the account
const INVITE_DAYS = 7;
async function ensureInvites(DB) {
  await DB.prepare('CREATE TABLE IF NOT EXISTS invites ( user_id INTEGER PRIMARY KEY, by_user INTEGER NOT NULL, sent_at INTEGER NOT NULL, sent_count INTEGER NOT NULL DEFAULT 1 )').run();
}
async function sendInvite(env, url, inv, by) {
  const DB = env.DB; await ensureInvites(DB);
  const token = toHex(crypto.getRandomValues(new Uint8Array(24)));
  await DB.batch([
    DB.prepare("DELETE FROM email_tokens WHERE expires<? OR (user_id=? AND kind='invite')").bind(Date.now(), inv.id),
    DB.prepare("INSERT INTO email_tokens(hash,user_id,kind,email,expires,created) VALUES(?,?,'invite',?,?,?)").bind(await sha(token), inv.id, inv.email, Date.now() + INVITE_DAYS * 864e5, Date.now()),
    DB.prepare('INSERT INTO invites(user_id,by_user,sent_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET by_user=excluded.by_user, sent_at=excluded.sent_at, sent_count=sent_count+1').bind(inv.id, by.id, Date.now()),
  ]);
  const cs = (await inviteCourses(DB, inv.id)).map((c) => c.title);
  const link = `${url.origin}/#/invite?t=${token}`;
  return sendMail(env, url, inv.email, inviteMail(inv.name, by.name, inv.role, cs, link, INVITE_DAYS), link);
}
async function peekToken(DB, token, kind) {
  const t = await DB.prepare('SELECT * FROM email_tokens WHERE hash=? AND kind=?').bind(await sha(String(token || '')), kind).first();
  return t && t.expires >= Date.now() ? t : null;
}
const mailErr = (e) => (String(e.message).startsWith('MAIL_NOT_CONFIGURED')
  ? err('خدمة البريد غير مهيأة بعد. راجع المدرب.', 503) : err('تعذّر إرسال البريد الآن. حاول لاحقاً.', 502));
// SACA account: staff, or a trainee who joined a course with its code. Everyone else is a public account.
async function audienceOf(env, u) {
  if (isStaff(u)) return 'saca';
  return (await env.DB.prepare(`SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id
    WHERE e.user_id=? AND e.status IN ('approved','pending') AND c.archived=0`).bind(u.id).first()) ? 'saca' : 'public';
}
// theory open to every verified account without approval: the 051 foundation lessons only.
// Every other theory course, and all practical training, opens after the instructor approves the trainee in a course.
const PUBLIC_THEORY = ['BASIC'];
const publicOk = (u) => u && u.status === 'active' && !u.must_change && !!u.email_verified;

// ---------- conditions for joining a course ----------
// TWR, APP, APS, ACS, ACP: the 051 foundation module tests must be passed first.
// OJTI: an active air traffic controller with more than 3 years' experience. OJTI Refresher: OJTI held for more than 6 months.
// The trainee's declaration is kept with the request; the instructor checks it before approving.
const NEEDS_051 = ['TWR', 'APP', 'APS', 'ACS', 'ACP'];
async function passed051(env, uid) {
  const finals = PROGRAMS['051'].modules.filter((m) => m.ready).map((m) => m.id + 'F');
  try {
    const r = await env.DB.prepare(`SELECT COUNT(DISTINCT quiz) n FROM lms_attempts WHERE user_id=? AND prog='051' AND passed=1 AND quiz IN (${finals.map(() => '?').join(',')})`).bind(uid, ...finals).first();
    return { done: r.n, total: finals.length, ok: r.n >= finals.length };
  } catch { return { done: 0, total: finals.length, ok: false }; }   // no quiz taken yet on this platform
}
let enrInfoReady = false;
async function ensureEnrInfo(DB) {
  if (enrInfoReady) return;
  const cols = (await DB.prepare('PRAGMA table_info(enrollments)').all()).results.map((c) => c.name);
  if (!cols.includes('info')) await DB.prepare('ALTER TABLE enrollments ADD COLUMN info TEXT').run();
  enrInfoReady = true;
}
// returns { error } or { info } for a request to join course c
async function joinCheck(env, uid, c, b) {
  if (NEEDS_051.includes(c.type)) {
    // the instructor's course code is enough to join; 051 progress is recorded for the instructor to see
    const s = uid ? await passed051(env, uid) : { ok: false, done: 0, total: 0 };
    return { info: { '051': s.ok ? 'passed' : `${s.done}/${s.total || 9}` } };
  }
  // OJTI and OJTI Refresher: the rating(s) the controller holds, so the material and scenarios fit the unit
  const RATINGS = ['TWR', 'APP', 'ACC'];
  const rating = (c.type === 'OJTI' || c.type === 'OJTIR')
    ? RATINGS.filter((k) => b['rating_' + k] || (Array.isArray(b.rating) ? b.rating.includes(k) : b.rating === k)) : [];
  if ((c.type === 'OJTI' || c.type === 'OJTIR') && !rating.length)
    return { error: 'حدّد الرخصة المؤهل عليها: برج، اقتراب، أو منطقة.' };
  if (c.type === 'OJTI') {
    const years = Number(b.years);
    if (!b.active) return { error: 'دورة OJTI للمراقبين الجويين الممارسين فقط. أكّد أنك مراقب جوي ممارس حالياً.' };
    if (!(years > 3)) return { error: 'يُشترط أكثر من 3 سنوات خبرة في المراقبة الجوية للالتحاق بدورة OJTI.' };
    return { info: { active: true, years: Math.min(60, years), unit: String(b.unit || '').slice(0, 80), rating } };
  }
  if (c.type === 'OJTIR') {
    const d = String(b.ojti_date || ''); const t = Date.parse(d);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || isNaN(t)) return { error: 'اكتب تاريخ حصولك على OJTI.' };
    const six = new Date(); six.setMonth(six.getMonth() - 6);
    if (t > six.getTime()) return { error: 'الدورة التنشيطية لمن مضى على حصوله على OJTI أكثر من 6 أشهر.' };
    return { info: { ojti_date: d, rating, unit: String(b.unit || '').slice(0, 80) } };
  }
  return { info: null };
}

// a person the instructor added to a course who has not completed registration yet
async function findInvite(DB, email, id) {
  const r = (await DB.prepare("SELECT * FROM users WHERE source='invite' AND email_verified=0 AND ((email=? AND ?<>'') OR (emp_id=? AND ?<>''))")
    .bind(email || '', email || '', id || '', id || '').all()).results;
  if (r.length > 1) return { conflict: true };
  return r[0] || null;
}
async function inviteCourses(DB, uid) {
  return (await DB.prepare(`SELECT c.id,c.title,c.type,c.join_code code,'trainee' as_role FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=? AND e.status='approved' AND c.archived=0
    UNION SELECT c.id,c.title,c.type,c.join_code,'instructor' FROM course_instructors ci JOIN courses c ON c.id=ci.course_id WHERE ci.user_id=? AND c.archived=0`).bind(uid, uid).all()).results;
}
const autoId = (id) => /^U[A-Z0-9]{7}$/.test(String(id || ''));
const maskEmail = (e) => { const [a, d] = String(e || '').split('@'); return a && d ? a.slice(0, 2) + '***@' + d : ''; };

async function currentUser(req, env) {
  const t = getCookie(req, 'sid'); if (!t) return null;
  const u = await env.DB.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires>?')
    .bind(t, Date.now()).first();
  if (!u || u.status === 'rejected' || u.status === 'disabled') return null;
  return u;
}
async function newSession(env, userId, url) {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires<?').bind(Date.now()),
    env.DB.prepare('INSERT INTO sessions(token,user_id,expires) VALUES(?,?,?)').bind(token, userId, Date.now() + SESSION_HOURS * 3600e3),
  ]);
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `sid=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_HOURS * 3600}${secure}`;
}
async function userCourses(env, uid) {
  const { results } = await env.DB.prepare(
    `SELECT c.id,c.type,c.title,c.start_date,c.end_date,e.status FROM enrollments e JOIN courses c ON c.id=e.course_id
     WHERE e.user_id=? AND c.archived=0 AND e.status IN ('pending','approved') ORDER BY c.id DESC`).bind(uid).all();
  const order = Object.keys(TYPES);
  results.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || b.id - a.id);
  return results.map((c) => {
    const th = THEORY_OF[c.type]; const path = '/' + TYPES[c.type].path + '/';
    return { ...c, path, label: TYPES[c.type].label, theory: th && `/${th}/` !== path ? `/${th}/` : '' };
  });
}
async function canAccess(env, u, type) {
  if (isStaff(u)) return true;
  if (u.status !== 'active' || u.must_change) return false;
  return !!(await env.DB.prepare(
    `SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id
     WHERE e.user_id=? AND e.status='approved' AND c.type=? AND c.archived=0`).bind(u.id, type).first());
}
// Page access beyond the trainee's own course:
// - every trainee sees all programme cards on the home page, but enters only the course he is enrolled in
// - OJTI / OJTI Refresher pages: shown to all, entered only by their own enrolled trainees
// - 051 foundation lessons: every registered trainee
// - OJTI delegates (approved in OJTI or OJTI Refresher): also enter every practical simulator page
const SIM_TYPES = ['TWR', 'APP', 'APS', 'ACS', 'ACP'];
async function isOjtiDelegate(env, u) {
  if (!u || u.status !== 'active' || u.must_change) return false;
  return !!(await env.DB.prepare(
    `SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id
     WHERE e.user_id=? AND e.status='approved' AND c.type IN ('OJTI','OJTIR') AND c.archived=0`).bind(u.id).first());
}
// temporary access: a course's trainees may open another programme's simulator page until a date (e.g. ACS for a week)
let grantsReady = false;
async function ensureGrants(DB) {
  if (grantsReady) return;
  await DB.prepare(`CREATE TABLE IF NOT EXISTS course_grants (course_id INTEGER NOT NULL, type TEXT NOT NULL, until TEXT NOT NULL,
    created_by INTEGER, created_at TEXT DEFAULT (datetime('now')), PRIMARY KEY (course_id, type))`).run();
  grantsReady = true;
}
async function hasGrant(env, u, type) {
  if (!u || u.status !== 'active' || u.must_change) return false;
  await ensureGrants(env.DB);
  return !!(await env.DB.prepare(`SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id JOIN course_grants g ON g.course_id=c.id
    WHERE e.user_id=? AND e.status='approved' AND c.archived=0 AND g.type=? AND g.until > datetime('now')`).bind(u.id, type).first());
}
async function isRegistered(env, u) {
  if (!u || u.status !== 'active' || u.must_change) return false;
  return !!(await env.DB.prepare(
    `SELECT 1 FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=? AND e.status='approved' AND c.archived=0`).bind(u.id).first());
}
async function canAccessPage(env, u, type, kind) {
  if (await canAccess(env, u, type)) return true;
  if (kind === 'practical' && SIM_TYPES.includes(type)) return (await hasGrant(env, u, type)) || isOjtiDelegate(env, u);
  // OJTI Refresher participants practise in the OJTI classroom radar (/ojti/)
  if (kind === 'practical' && type === 'OJTI') return canAccess(env, u, 'OJTIR');
  // 051 foundation lessons: open to every registered trainee (approved in any active course)
  if (kind === 'theory' && type === 'BASIC' && (await isRegistered(env, u))) return true;
  if (kind === 'theory' && PUBLIC_THEORY.includes(type)) return publicOk(u);
  return false;
}
// what the home page may open: { TYPE: { theory, practical } }
async function accessMap(env, u) {
  const out = {};
  for (const t of Object.keys(TYPES)) out[t] = { theory: await canAccessPage(env, u, t, 'theory'), practical: await canAccessPage(env, u, t, 'practical') };
  return out;
}
async function uniqueCode(env, type) {
  for (let i = 0; i < 10; i++) {
    const code = `${type}-${rand(4)}`;
    if (!(await env.DB.prepare('SELECT 1 FROM courses WHERE join_code=?').bind(code).first())) return code;
  }
  throw new Error('code generation failed');
}

// ---------- routing ----------
// the platform's own address: visitors who open the default *.workers.dev address are sent there
const CANONICAL = 'atc-training.science';
async function handle(req, env) {
  const url = new URL(req.url);
  const p = url.pathname;
  const home = env.CANONICAL_HOST || CANONICAL;
  if (url.hostname.endsWith('.workers.dev') && home && req.method === 'GET' && !p.startsWith('/api/') && p !== '/ws')
    return Response.redirect(`https://${home}${p}${url.search}`, 301);
  if (p.startsWith('/api/')) return api(req, env, url);
  if (p === '/sitemap.xml') return sitemap(env);

  if (p === '/ws') {
    // live sessions for the simulators (APP, APS, ACS, ACP): one Durable Object per session code
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket upgrade', { status: 426 });
    const u = await currentUser(req, env);
    let wsOk = false; if (u) for (const t of ['APS', 'APP', 'ACS', 'ACP']) if (!wsOk && (await canAccessPage(env, u, t, 'practical'))) wsOk = true;
    if (!wsOk) return new Response('Sign in first', { status: 401 });
    const code = (url.searchParams.get('room') || 'lab1').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 60) || 'lab1';
    return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(req);
  }
  const seg = p.split('/')[1];
  // theory lesson pages /051/ … /055/: one page file serves every programme
  if (PROGRAMS[seg]) {
    const u = await currentUser(req, env);
    const guest051 = !u && seg === '051' && !/admin/.test(p);   // 051 lessons are open to read without an account
    if (!u && !guest051) return Response.redirect(`${url.origin}/#/login?next=${encodeURIComponent(p)}`, 302);
    let ok = guest051; for (const t of PROGRAMS[seg].types) if (!ok && (await canAccessPage(env, u, t, 'theory'))) ok = true;
    if (!ok) return Response.redirect(`${url.origin}/#/home`, 302);
    const rest = p.split('/').slice(2).join('/');
    if (/^admin(\.html)?$/.test(rest) && !isStaff(u)) return Response.redirect(`${url.origin}/${seg}/`, 302);
    if (p === `/${seg}`) return Response.redirect(`${url.origin}/${seg}/`, 302);
    const res = await env.ASSETS.fetch(new Request(new URL(`/lms/${/^admin/.test(rest) ? 'admin' : ''}`, url), req));
    const h = new Headers(res.headers); h.set('cache-control', 'private, no-store');
    const lr = new Response(res.body, { status: res.status, headers: h });
    if (u && (h.get('content-type') || '').includes('text/html'))
      return new HTMLRewriter().on('body', { element(e) { e.append('<script src="/shared/inbox.js" defer></script>', { html: true }); } }).transform(lr);
    return lr;
  }
  const type = Object.keys(TYPES).find((t) => TYPES[t].path === seg);
  if (type) {
    const u = await currentUser(req, env);
    if (!u) return Response.redirect(`${url.origin}/#/login?next=${encodeURIComponent(p)}`, 302);
    if (!(await canAccessPage(env, u, type, 'practical'))) return Response.redirect(`${url.origin}/#/home`, 302);
    if (/\/admin(\.html)?$/.test(p) && !isStaff(u)) return Response.redirect(`${url.origin}/${TYPES[type].path}/`, 302);
    const res = await env.ASSETS.fetch(req);
    const h = new Headers(res.headers); h.set('cache-control', 'private, no-store');
    const out = new Response(res.body, { status: res.status, headers: h });
    // simulator pages on a phone or tablet: a tip recommends a computer for practical training
    if ((h.get('content-type') || '').includes('text/html') && !/\/admin(\.html)?$/.test(p))
      return new HTMLRewriter().on('body', { element(e) { e.append('<script src="/shared/device-tip.js" defer></script><script src="/shared/inbox.js" defer></script>', { html: true }); } }).transform(out);
    return out;
  }
  // portal shell and scripts: always revalidate, so a new deployment shows at once (no stale buttons)
  const res = await env.ASSETS.fetch(req);
  if (p === '/' || /\.(html|js|css)$/.test(p)) { const h = new Headers(res.headers); h.set('cache-control', 'no-cache'); return new Response(res.body, { status: res.status, headers: h }); }
  return res;
}

async function api(req, env, url) {
  const p = url.pathname.slice(4);
  const m = req.method;
  const DB = env.DB;
  await ensureAccounts(DB);

  // ----- public home page (no sign-in) -----
  if (p.startsWith('/public/')) return site(req, env, url, p.slice(7), { json, err, body, currentUser });

  // ----- public -----
  if (m === 'GET' && p === '/status') {
    const r = await DB.prepare("SELECT COUNT(*) n FROM users WHERE role IN ('instructor','chief')").first();
    if (r.n > 0 && !(await DB.prepare("SELECT 1 FROM users WHERE role='chief'").first())) // older data: the first instructor becomes chief
      await DB.prepare("UPDATE users SET role='chief' WHERE id=(SELECT id FROM users WHERE role='instructor' ORDER BY CASE source WHEN 'setup' THEN 0 ELSE 1 END, id LIMIT 1)").run();
    return json({ needsSetup: r.n === 0, types: TYPES });
  }
  if (m === 'POST' && p === '/setup') {
    const r = await DB.prepare("SELECT COUNT(*) n FROM users WHERE role IN ('instructor','chief')").first();
    if (r.n > 0) return err('تم إعداد البوابة مسبقاً', 403);
    const b = await body(req);
    if (!env.SETUP_KEY) return err('أضف المفتاح السري SETUP_KEY في إعدادات الـ Worker أولاً (Settings ← Variables and Secrets).', 403);
    if (String(b.setup_key || '') !== env.SETUP_KEY) return err('مفتاح الإعداد غير صحيح', 403);
    if (String(b.password || '').length < 12) return err('كلمة مرور رئيس المدربين 12 خانة على الأقل');
    const v = validateNew(b); if (v) return err(v);
    const res = await DB.prepare("INSERT INTO users(emp_id,name,role,pw,status,source) VALUES(?,?,'chief',?,'active','setup')")
      .bind(cleanId(b.emp_id), cleanName(b.name), await hashPw(b.password)).run();
    return json({ ok: true }, 200, { 'set-cookie': await newSession(env, res.meta.last_row_id, url) });
  }
  // chief instructor password recovery, protected by the SETUP_KEY secret
  if (m === 'POST' && p === '/recover') {
    const b = await body(req);
    if (!env.SETUP_KEY || String(b.setup_key || '') !== env.SETUP_KEY) return err('مفتاح الإعداد غير صحيح', 403);
    if (String(b.password || '').length < 12) return err('كلمة المرور 12 خانة على الأقل');
    const t = await DB.prepare("SELECT id FROM users WHERE emp_id=? AND role='chief'").bind(cleanId(b.emp_id)).first();
    if (!t) return err('لا يوجد رئيس مدربين بهذا الرقم', 404);
    await DB.batch([DB.prepare("UPDATE users SET pw=?, must_change=0, fails=0, locked_until=0, status='active' WHERE id=?").bind(await hashPw(b.password), t.id),
      DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(t.id)]);
    return json({ ok: true });
  }
  if (m === 'POST' && p === '/register') {
    // e-mail registration for everyone. A course code (from the instructor) makes it a SACA account awaiting the instructor's approval.
    const b = await body(req); const email = cleanEmail(b.email);
    if (cleanName(b.name).length < 3) return err('اكتب الاسم كاملاً');
    if (!validEmail(email)) return err('البريد الإلكتروني غير صحيح');
    if (String(b.password || '').length < 8) return err('كلمة المرور 8 خانات على الأقل');
    if (!b.consent) return err('وافق على سياسة حماية البيانات للمتابعة');
    let course = null;
    if (b.saca) {   // a SACA trainee picks his own course (group) from the open list
      course = await DB.prepare('SELECT id,title,type FROM courses WHERE id=? AND reg_open=1 AND archived=0').bind(+b.course_id || 0).first();
      if (!course) return err('اختر دورتك في SACA من القائمة.');
      const chk = await joinCheck(env, 0, course, b); if (chk.error) return err(chk.error);
      course.info = Object.assign({ saca: true }, chk.info);
    } else if (String(b.code || '').trim()) {
      course = await DB.prepare('SELECT id,title,type FROM courses WHERE join_code=? AND reg_open=1 AND archived=0').bind(cleanCode(b.code)).first();
      if (!course) return err('رمز الدورة غير صحيح أو التسجيل فيها مغلق. اتركه فارغاً للتسجيل بحساب عام.');
      const chk = await joinCheck(env, 0, course, b); if (chk.error) return err(chk.error);
      course.info = chk.info;
    }
    let id = cleanId(b.emp_id);
    // added by the instructor beforehand: complete that account instead of creating a new one
    const inv = await findInvite(DB, email, id);
    if (inv && inv.conflict) return err('البريد والرقم يخصّان شخصين مختلفين أضافهما المدرب. راجع المدرب.', 409);
    if (inv) {
      if (inv.email && inv.email !== email) return err(`سجّلك المدرب ببريد آخر (${maskEmail(inv.email)}). اكتب البريد نفسه، أو اطلب من المدرب تعديله.`, 409);
      if (id && !autoId(inv.emp_id) && inv.emp_id !== id) return err('الرقم الوظيفي لا يطابق ما سجّله المدرب. راجع المدرب.', 409);
      if (id && autoId(inv.emp_id) && (await DB.prepare('SELECT 1 FROM users WHERE emp_id=? AND id<>?').bind(id, inv.id).first())) return err('هذا الرقم مسجّل مسبقاً في حساب آخر.', 409);
      if (await DB.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').bind(email, inv.id).first()) return err('هذا البريد مسجّل مسبقاً. ادخل به، أو اختر «نسيت كلمة المرور».', 409);
      if (!mailReady(env, url)) return err('التسجيل بالبريد غير متاح بعد: خدمة البريد غير مهيأة.', 503);
      const mine = await inviteCourses(DB, inv.id); const stmts = [];
      await ensureEnrInfo(DB);
      for (const c of mine.filter((x) => x.as_role === 'trainee' && (x.type === 'OJTI' || x.type === 'OJTIR'))) {
        const chk = await joinCheck(env, 0, c, b); if (chk.error) return err(chk.error);
        stmts.push(DB.prepare('UPDATE enrollments SET info=? WHERE user_id=? AND course_id=?').bind(JSON.stringify(chk.info), inv.id, c.id));
      }
      stmts.push(DB.prepare("UPDATE users SET name=?, email=?, emp_id=?, pw=?, status='pending', source='self', must_change=0 WHERE id=?")
        .bind(cleanName(b.name), email, id && autoId(inv.emp_id) ? id : inv.emp_id, await hashPw(b.password), inv.id));
      stmts.push(event(DB, inv.id, null, 'claimed', inv.id));
      await DB.batch(stmts);
      let sent;
      try { sent = await mailLink(env, url, { id: inv.id, name: cleanName(b.name) }, 'verify', email); } catch (e) { return mailErr(e); }
      return json({ ok: true, email, claimed: true, courses: mine.map((c) => c.title), dev_link: sent.dev_link });
    }
    if (course && !id) return err('اكتب الرقم الوظيفي / رقم المتدرب للتسجيل في الدورة');
    if (id && !validId(id)) return err('الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)');
    if (!mailReady(env, url)) return err('التسجيل بالبريد غير متاح بعد: خدمة البريد غير مهيأة.', 503);
    if (await DB.prepare('SELECT 1 FROM users WHERE email=?').bind(email).first())
      return err('هذا البريد مسجّل مسبقاً. ادخل به، أو اختر «نسيت كلمة المرور».', 409);
    if (id && (await DB.prepare('SELECT 1 FROM users WHERE emp_id=?').bind(id).first()))
      return err('هذا الرقم مسجّل مسبقاً. إذا سجّلك المدرب فادخل برقمك وكلمة المرور المؤقتة، ثم أضف بريدك.', 409);
    if (!id) for (let i = 0; i < 10 && !id; i++) { const c = 'U' + rand(7); if (!(await DB.prepare('SELECT 1 FROM users WHERE emp_id=?').bind(c).first())) id = c; }
    const res = await DB.prepare("INSERT INTO users(emp_id,name,role,pw,status,source,email,email_verified) VALUES(?,?,'trainee',?,'pending','self',?,0)")
      .bind(id, cleanName(b.name), await hashPw(b.password), email).run();
    const uid = res.meta.last_row_id;
    // with the course code: in the course straight away; chosen from the SACA list (no code): waits for the instructor
    const direct = !!(course && !b.saca);
    if (course) { await ensureEnrInfo(DB); await DB.prepare('INSERT INTO enrollments(user_id,course_id,status,info) VALUES(?,?,?,?)').bind(uid, course.id, direct ? 'approved' : 'pending', course.info ? JSON.stringify(course.info) : null).run(); if (direct) await event(DB, uid, course.id, 'joined_code', uid).run(); }
    let sent;
    try { sent = await mailLink(env, url, { id: uid, name: cleanName(b.name) }, 'verify', email); } catch (e) { return mailErr(e); }
    return json({ ok: true, email, course: course && course.title, direct, dev_link: sent.dev_link });
  }
  // invitation link: what the instructor entered, for the page that completes the account
  if (m === 'GET' && p === '/invitation') {
    const t = await peekToken(DB, url.searchParams.get('t'), 'invite');
    const inv = t && (await DB.prepare("SELECT * FROM users WHERE id=? AND source='invite'").bind(t.user_id).first());
    if (!inv) return err('رابط الدعوة غير صالح أو انتهت مدته أو استُخدم من قبل. اطلب من المدرب إرسال دعوة جديدة.', 400);
    await ensureInvites(DB);
    const by = await DB.prepare('SELECT u.name FROM invites i JOIN users u ON u.id=i.by_user WHERE i.user_id=?').bind(inv.id).first();
    const cs = await inviteCourses(DB, inv.id);
    return json({ name: inv.name, email: t.email, role: inv.role, emp_id: autoId(inv.emp_id) ? '' : inv.emp_id, by: by ? by.name : '',
      courses: cs.map((c) => ({ title: c.title, type: c.type, as: c.as_role })) });
  }
  // the invited person completes the details and activates the account (the e-mailed link proves the address)
  if (m === 'POST' && p === '/invitation') {
    const b = await body(req);
    const t = await peekToken(DB, b.token, 'invite');
    const inv = t && (await DB.prepare("SELECT * FROM users WHERE id=? AND source='invite'").bind(t.user_id).first());
    if (!inv) return err('رابط الدعوة غير صالح أو انتهت مدته أو استُخدم من قبل. اطلب من المدرب إرسال دعوة جديدة.', 400);
    const name = cleanName(b.name) || inv.name;
    if (name.length < 3) return err('اكتب الاسم كاملاً');
    if (String(b.password || '').length < 8) return err('كلمة المرور 8 خانات على الأقل');
    if (!b.consent) return err('وافق على سياسة حماية البيانات للمتابعة');
    let id = cleanId(b.emp_id);
    if (id && !validId(id)) return err('الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)');
    if (inv.role !== 'trainee' && !id && autoId(inv.emp_id)) return err('اكتب الرقم الوظيفي');
    if (id && !autoId(inv.emp_id) && id !== inv.emp_id) return err('الرقم الوظيفي لا يطابق ما سجّله المدرب. راجع المدرب.', 409);
    if (id && autoId(inv.emp_id) && (await DB.prepare('SELECT 1 FROM users WHERE emp_id=? AND id<>?').bind(id, inv.id).first())) return err('هذا الرقم مسجّل مسبقاً في حساب آخر.', 409);
    if (await DB.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').bind(t.email, inv.id).first()) return err('هذا البريد صار مستخدماً في حساب آخر. راجع المدرب.', 409);
    const mine = await inviteCourses(DB, inv.id); const stmts = [];
    await ensureEnrInfo(DB);
    for (const c of mine.filter((x) => x.as_role === 'trainee' && (x.type === 'OJTI' || x.type === 'OJTIR'))) {
      const chk = await joinCheck(env, 0, c, b); if (chk.error) return err(chk.error);
      stmts.push(DB.prepare('UPDATE enrollments SET info=? WHERE user_id=? AND course_id=?').bind(JSON.stringify(chk.info), inv.id, c.id));
    }
    stmts.push(DB.prepare("UPDATE users SET name=?, email=?, email_verified=1, emp_id=?, pw=?, status='active', source='admin', must_change=0, fails=0 WHERE id=?")
      .bind(name, t.email, id && autoId(inv.emp_id) ? id : inv.emp_id, await hashPw(b.password), inv.id));
    stmts.push(DB.prepare("DELETE FROM email_tokens WHERE user_id=? AND kind='invite'").bind(inv.id));
    stmts.push(event(DB, inv.id, null, 'claimed', inv.id));
    await DB.batch(stmts);
    if (inv.role === 'trainee') for (const c of mine.filter((x) => x.as_role === 'trainee')) await notifyStaff(env, url, c.id, { name, emp_id: inv.emp_id }, 'claimed');
    return json({ ok: true, role: inv.role, signed_in: true }, 200, { 'set-cookie': await newSession(env, inv.id, url) });
  }
  // activation link from the e-mail: confirms the address, activates the account and signs in
  if (m === 'POST' && p === '/verify') {
    const b = await body(req); const t = await takeToken(DB, b.token, 'verify');
    if (!t) return err('رابط التفعيل غير صالح أو انتهت مدته. ادخل ببريدك واطلب رابطاً جديداً.', 400);
    const u = await DB.prepare('SELECT * FROM users WHERE id=?').bind(t.user_id).first();
    if (!u) return err('الحساب غير موجود', 404);
    const taken = await DB.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').bind(t.email, u.id).first();
    if (taken) return err('هذا البريد صار مستخدماً في حساب آخر.', 409);
    await DB.prepare("UPDATE users SET email=?, email_verified=1, status=CASE WHEN status='pending' THEN 'active' ELSE status END WHERE id=?").bind(t.email, u.id).run();
    if (!u.email_verified && u.role === 'trainee') {
      const claimed = await DB.prepare("SELECT 1 FROM enrollment_events WHERE user_id=? AND action='claimed'").bind(u.id).first();
      const { results } = await DB.prepare("SELECT course_id,status FROM enrollments WHERE user_id=? AND status IN ('approved','pending')").bind(u.id).all();
      for (const e of results) await notifyStaff(env, url, e.course_id, u, e.status === 'pending' ? 'request' : claimed ? 'claimed' : 'code');
    }
    if (u.status === 'rejected' || u.status === 'disabled') return json({ ok: true, signed_in: false });
    return json({ ok: true, signed_in: true }, 200, { 'set-cookie': await newSession(env, u.id, url) });
  }
  // what a course code is for (so the form can ask for the right conditions); open registration only
  // visitor's approximate position (Cloudflare, city level), only to centre the Flightradar24 link; nothing is stored
  // the deployed version: an open page reloads itself when it changes
  if (m === 'GET' && p === '/version') return json({ v: (env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id) || 'dev' });
  if (m === 'GET' && p === '/geo') {
    const cf = req.cf || {}; const lat = Number(cf.latitude), lon = Number(cf.longitude);
    const ok = isFinite(lat) && isFinite(lon) && (lat || lon);
    return json({ country: cf.country || null, lat: ok ? Math.round(lat * 10) / 10 : 24.2, lon: ok ? Math.round(lon * 10) / 10 : 44.5 }, 200, { 'cache-control': 'private, max-age=3600' });
  }
  // courses open for registration, for SACA trainees to pick their own group (titles only; no codes)
  if (m === 'GET' && p === '/saca-courses') {
    const r = await DB.prepare("SELECT id,title,type FROM courses WHERE reg_open=1 AND archived=0 AND type<>'BASIC' ORDER BY type, title").all();
    return json({ courses: r.results });
  }
  // registration form: what the instructor already entered for this e-mail or number (invited people only)
  if (m === 'GET' && p === '/invite') {
    const q = String(url.searchParams.get('q') || '').trim();
    const inv = q.includes('@') ? await findInvite(DB, cleanEmail(q), '') : await findInvite(DB, '', cleanId(q));
    if (!inv || inv.conflict) return err('none', 404);
    const cs = await inviteCourses(DB, inv.id);
    return json({ name: inv.name, role: inv.role, emp_id: autoId(inv.emp_id) ? '' : inv.emp_id, email_hint: maskEmail(inv.email), email_set: !!inv.email,
      courses: cs.map((c) => ({ title: c.title, code: c.code, type: c.type, as: c.as_role })) });
  }
  if (m === 'GET' && p === '/course-code') {
    const c = await DB.prepare('SELECT title,type FROM courses WHERE join_code=? AND reg_open=1 AND archived=0').bind(cleanCode(url.searchParams.get('code'))).first();
    return c ? json({ title: c.title, type: c.type }) : err('رمز الدورة غير صحيح أو التسجيل فيها مغلق', 404);
  }
  // new activation link (the answer is the same whether or not the address exists)
  if (m === 'POST' && p === '/resend') {
    const b = await body(req); const email = cleanEmail(b.email);
    const u = validEmail(email) && (await DB.prepare("SELECT * FROM users WHERE email=? AND email_verified=0 AND source<>'invite'").bind(email).first());
    let dev;
    if (u) { try { dev = (await mailLink(env, url, u, 'verify', email)).dev_link; } catch (e) { return mailErr(e); } }
    return json({ ok: true, dev_link: dev });
  }
  // forgotten password: a one-time link by e-mail (the answer is the same whether or not the address exists)
  if (m === 'POST' && p === '/forgot') {
    const b = await body(req); const email = cleanEmail(b.email);
    if (!validEmail(email)) return err('اكتب بريدك الإلكتروني');
    if (!mailReady(env, url)) return err('خدمة البريد غير مهيأة بعد. اطلب من المدرب كلمة مرور مؤقتة.', 503);
    const u = await DB.prepare("SELECT * FROM users WHERE email=? AND status NOT IN ('rejected','disabled')").bind(email).first();
    let dev;
    if (u) { try { dev = (await mailLink(env, url, u, 'reset', email)).dev_link; } catch (e) { return mailErr(e); } }
    return json({ ok: true, dev_link: dev });
  }
  if (m === 'POST' && p === '/reset') {
    const b = await body(req);
    if (String(b.password || '').length < 8) return err('كلمة المرور 8 خانات على الأقل');
    const t = await takeToken(DB, b.token, 'reset');
    if (!t) return err('رابط إعادة التعيين غير صالح أو انتهت مدته. اطلب رابطاً جديداً.', 400);
    const u = await DB.prepare('SELECT * FROM users WHERE id=? AND email=?').bind(t.user_id, t.email).first();
    if (!u) return err('الحساب غير موجود', 404);
    const role = u.role === 'chief' ? 12 : 8;
    if (String(b.password).length < role) return err(`كلمة المرور ${role} خانة على الأقل لهذا الحساب`);
    await DB.batch([
      DB.prepare("UPDATE users SET pw=?, must_change=0, fails=0, locked_until=0, email_verified=1, status=CASE WHEN status='pending' THEN 'active' ELSE status END WHERE id=?")
        .bind(await hashPw(b.password), u.id),
      DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(u.id),
      DB.prepare("DELETE FROM email_tokens WHERE user_id=? AND kind='reset'").bind(u.id),
    ]);
    return json({ ok: true });
  }
  if (m === 'POST' && p === '/login') {
    const b = await body(req); const who = String(b.login ?? b.emp_id ?? '');
    const u = who.includes('@') ? await DB.prepare('SELECT * FROM users WHERE email=?').bind(cleanEmail(who)).first()
      : await DB.prepare('SELECT * FROM users WHERE emp_id=?').bind(cleanId(who)).first();
    const bad = 'البريد أو الرقم أو كلمة المرور غير صحيحة';
    if (!u) return err(bad, 401);
    if (u.locked_until > Date.now()) return err(`محاولات كثيرة. حاول بعد ${LOCK_MIN} دقيقة أو اطلب من المدرب إعادة تعيين كلمة المرور.`, 429);
    if (!(await checkPw(String(b.password || ''), u.pw))) {
      const fails = (u.fails || 0) + 1;
      await DB.prepare('UPDATE users SET fails=?, locked_until=? WHERE id=?')
        .bind(fails >= MAX_FAILS ? 0 : fails, fails >= MAX_FAILS ? Date.now() + LOCK_MIN * 60e3 : 0, u.id).run();
      return err(bad, 401);
    }
    if (u.status === 'rejected') return err('لم يُعتمد هذا التسجيل. راجع المدرب.', 403);
    if (u.status === 'disabled') return err('الحساب موقوف. راجع المدرب.', 403);
    if (u.email && !u.email_verified && u.source === 'self') return json({ error: 'فعّل حسابك أولاً من الرابط المرسل إلى بريدك.', unverified: true, email: u.email }, 403);
    await DB.prepare('UPDATE users SET fails=0, locked_until=0, last_login=datetime(\'now\') WHERE id=?').bind(u.id).run();
    const aud = await audienceOf(env, u);
    return json({ ok: true, user: pub(u), audience: aud, brand: BRAND[aud], courses: await userCourses(env, u.id), access: await accessMap(env, u) }, 200,
      { 'set-cookie': await newSession(env, u.id, url) });
  }
  if (m === 'POST' && p === '/logout') {
    const t = getCookie(req, 'sid');
    if (t) await DB.prepare('DELETE FROM sessions WHERE token=?').bind(t).run();
    return json({ ok: true }, 200, { 'set-cookie': 'sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' });
  }

  // ----- signed in -----
  const u = await currentUser(req, env);
  // 051 can be read without an account (no quizzes)
  if (!u && m === 'GET' && (p === '/lms/051/course' || p === '/lms/course')) return json(lmsGuest());
  if (!u) return err('يلزم تسجيل الدخول', 401);

  if (m === 'GET' && p === '/me') {
    const aud = await audienceOf(env, u);
    return json({ user: pub(u), audience: aud, brand: BRAND[aud], courses: await userCourses(env, u.id), access: await accessMap(env, u), inbox: await inboxSummary(env, u) });
  }
  // messages, referrals to exercises, alerts and staff notes
  if (p.startsWith('/msg/')) {
    const mailOut = async (ids, msgx) => {
      if (!mailReady(env, url) || !ids.length) return 0;
      const link = `${url.origin}/#/messages/${msgx.tid}`; let n = 0;
      const { results } = await DB.prepare(`SELECT id,name,email FROM users WHERE id IN (${ids.map(Number).join(',')}) AND email IS NOT NULL AND email<>'' AND email_verified=1`).all();
      for (const r of results) { try { await sendMail(env, url, r.email, portalMsgMail(r.name, msgx, link), link); n++; } catch (e) { /* still in the portal */ } }
      return n;
    };
    return messages(req, env, url, p.slice(4), u, { json, err, body, scopeOf, inScope, traineeInScope, types: TYPES, mailOut });
  }
  // add or change the account's e-mail: takes effect only after the link sent to the new address is opened
  if (m === 'POST' && p === '/email') {
    const b = await body(req); const email = cleanEmail(b.email);
    if (!validEmail(email)) return err('البريد الإلكتروني غير صحيح');
    if (!(await checkPw(String(b.password || ''), u.pw))) return err('كلمة المرور غير صحيحة');
    if (email === u.email && u.email_verified) return err('هذا هو بريدك الحالي');
    if (await DB.prepare('SELECT 1 FROM users WHERE email=? AND id<>?').bind(email, u.id).first()) return err('هذا البريد مستخدم في حساب آخر', 409);
    let sent;
    try { sent = await mailLink(env, url, u, 'verify', email); } catch (e) { return mailErr(e); }
    if (sent.wait) return err('أُرسل رابط قبل قليل. انتظر دقيقة ثم أعد المحاولة.', 429);
    return json({ ok: true, email, dev_link: sent.dev_link });
  }

  if (m === 'POST' && p === '/password') {
    const b = await body(req);
    if (!(await checkPw(String(b.current || ''), u.pw))) return err('كلمة المرور الحالية غير صحيحة');
    const nw = String(b.new || '');
    if (nw.length < 8) return err('كلمة المرور الجديدة 8 خانات على الأقل');
    if (nw === b.current) return err('اختر كلمة مرور مختلفة عن الحالية');
    const t = getCookie(req, 'sid');
    await DB.batch([
      DB.prepare('UPDATE users SET pw=?, must_change=0 WHERE id=?').bind(await hashPw(nw), u.id),
      DB.prepare('DELETE FROM sessions WHERE user_id=? AND token<>?').bind(u.id, t),
    ]);
    return json({ ok: true });
  }

  if (m === 'POST' && p === '/join') {
    const b = await body(req);
    const c = b.saca
      ? await DB.prepare('SELECT id,title,type FROM courses WHERE id=? AND reg_open=1 AND archived=0').bind(+b.course_id || 0).first()
      : await DB.prepare('SELECT id,title,type FROM courses WHERE join_code=? AND reg_open=1 AND archived=0').bind(cleanCode(b.code)).first();
    if (!c) return err(b.saca ? 'اختر دورتك في SACA من القائمة.' : 'رمز الدورة غير صحيح أو التسجيل فيها مغلق');
    const chk = await joinCheck(env, u.id, c, b); if (chk.error) return err(chk.error);
    if (b.saca) chk.info = Object.assign({ saca: true }, chk.info);
    await ensureEnrInfo(DB);
    // with the course code: joins at once; chosen from the SACA list: waits for the instructor. Either way the instructors are told.
    const direct = !b.saca; const st = direct ? 'approved' : 'pending';
    const prev = await DB.prepare('SELECT status FROM enrollments WHERE user_id=? AND course_id=?').bind(u.id, c.id).first();
    if (prev && prev.status === 'approved') return json({ ok: true, course: c.title, direct: true, already: true });
    if (prev && prev.status === 'transferred') return err('نُقلت من هذه الدورة. راجع المدرب.', 409);
    await DB.prepare("INSERT INTO enrollments(user_id,course_id,status,info) VALUES(?,?,?,?) ON CONFLICT(user_id,course_id) DO UPDATE SET status=excluded.status, info=excluded.info WHERE status IN ('rejected','removed','pending')")
      .bind(u.id, c.id, st, chk.info ? JSON.stringify(chk.info) : null).run();
    if (direct) await event(DB, u.id, c.id, 'joined_code', u.id).run();
    if (!(prev && prev.status === 'pending' && !direct) && u.email_verified) await notifyStaff(env, url, c.id, u, direct ? 'code' : 'request');
    return json({ ok: true, course: c.title, direct });
  }

  // Personal voice profile for the simulators (learned pronunciations, recognition accuracy)
  if (p === '/voice-profile' && m === 'GET') {
    const r = await DB.prepare('SELECT data FROM voice_profiles WHERE user_id=?').bind(u.id).first();
    return json({ data: r ? JSON.parse(r.data) : null });
  }
  if (p === '/voice-profile' && m === 'PUT') {
    const b = await body(req); const data = JSON.stringify(b.data || {});
    if (data.length > 20000) return err('Profile too large');
    await DB.prepare("INSERT INTO voice_profiles(user_id,data,updated_at) VALUES(?,?,datetime('now')) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at").bind(u.id, data).run();
    return json({ ok: true });
  }

  // Training record, for simulator pages (who trained, exercise, with whom)
  if (m === 'POST' && p === '/log') {
    const b = await body(req);
    const type = String(b.module || '').toUpperCase();
    if (!TYPES[type]) return err('module غير معروف');
    const ex = String(b.exercise || '').slice(0, 120);
    // a result for an exercise already started: attach it to that run instead of a new row
    if (b.result && b.attach) {
      const st = await DB.prepare(`SELECT id FROM training_log WHERE user_id=? AND module=? AND exercise=? AND started_at > datetime('now','-6 hours')
        ORDER BY id DESC LIMIT 1`).bind(u.id, type, ex).first();
      if (st) { await saveResult(DB, st.id, b.result, b); return json({ ok: true, id: st.id }); }
    }
    const c = await DB.prepare(`SELECT c.id FROM enrollments e JOIN courses c ON c.id=e.course_id
      WHERE e.user_id=? AND e.status='approved' AND c.type=? AND c.archived=0 ORDER BY c.id DESC`).bind(u.id, type).first();
    const r = await DB.prepare('INSERT INTO training_log(course_id,user_id,module,exercise,partner,mode,notes) VALUES(?,?,?,?,?,?,?)')
      .bind(c ? c.id : null, u.id, type, ex, String(b.partner || '').slice(0, 120),
        String(b.mode || '').slice(0, 40), String(b.notes || '').slice(0, 500)).run();
    if (b.result) await saveResult(DB, r.meta.last_row_id, b.result, b);
    return json({ ok: true, id: r.meta.last_row_id });
  }
  if (m === 'POST' && p === '/log/end') {
    const b = await body(req);
    const own = await DB.prepare('SELECT id FROM training_log WHERE id=? AND user_id=?').bind(Number(b.id), u.id).first();
    if (!own) return err('غير موجود', 404);
    await DB.prepare("UPDATE training_log SET ended_at=datetime('now') WHERE id=?").bind(own.id).run();
    if (b.result) await saveResult(DB, own.id, b.result, b);
    return json({ ok: true });
  }
  // the trainee's own record: exercises, automatic results and instructor assessments
  if (m === 'GET' && p === '/my-record') {
    const { results } = await DB.prepare(`${LOG_SELECT} WHERE l.user_id=? ORDER BY l.id DESC LIMIT 500`).bind(u.id).all();
    return json({ log: results.map(logRow) });
  }

  // ----- OJTI classroom radar (4 tables x 4 roles) -----
  if (p.startsWith('/ojti/')) return ojtiRadar(req, env, url, p.slice(5), u);

  // ----- OJTI Refresher exercises (answers per trainee and course) -----
  if (p.startsWith('/ojtir/')) return ojtir(req, env, url, p.slice(6), u);

  // ----- theory lessons and in-page tests (051–055) -----
  if (p.startsWith('/lms/')) return lms(req, env, url, p.slice(4), u, { json, err, body, isStaff, scopeOf, inScope, sqlScope, canAccess: (e, x, t) => canAccessPage(e, x, t, 'theory'), brandOf: async (x) => BRAND[await audienceOf(env, x)] });

  // ----- staff (chief instructor + instructors) -----
  if (!p.startsWith('/admin/')) return err('غير موجود', 404);
  if (!isStaff(u)) return err('للمدربين فقط', 403);
  return admin(req, env, url, p.slice(6), u);
}

// ---------- exercise results (automatic) and instructor assessments ----------
const LOG_SELECT = `SELECT l.*, u.name, u.emp_id, c.title course_title, c.join_code course_code, c.archived course_archived, c.type course_type,
    r.score r_score, r.pass r_pass, r.errors r_errors, r.metrics r_metrics, r.detail r_detail, r.sim_time r_time,
    s.overall a_overall, s.comps a_comps, s.strengths a_strengths, s.improve a_improve, s.plan a_plan, s.at a_at, b.name a_by
  FROM training_log l JOIN users u ON u.id=l.user_id LEFT JOIN courses c ON c.id=l.course_id
  LEFT JOIN log_results r ON r.log_id=l.id LEFT JOIN assessments s ON s.log_id=l.id LEFT JOIN users b ON b.id=s.by_user`;
function logRow(x) {
  const pj = (v) => { try { return v ? JSON.parse(v) : null; } catch { return null; } };
  return { ...x, r_metrics: pj(x.r_metrics), a_comps: pj(x.a_comps) };
}
async function saveResult(DB, id, r, b) {
  const num = (v) => (v === null || v === undefined || v === '' || isNaN(+v) ? null : Math.round(+v));
  let metrics = r.metrics && typeof r.metrics === 'object' ? JSON.stringify(r.metrics) : null;
  if (metrics && metrics.length > 200000) { const m2 = { ...r.metrics, errors: (r.metrics.errors || []).slice(-15) }; metrics = JSON.stringify(m2).slice(0, 200000); }
  await DB.batch([
    DB.prepare(`INSERT INTO log_results(log_id,score,pass,errors,metrics,detail,sim_time) VALUES(?,?,?,?,?,?,?)
      ON CONFLICT(log_id) DO UPDATE SET score=excluded.score, pass=excluded.pass, errors=excluded.errors, metrics=excluded.metrics, detail=excluded.detail, sim_time=excluded.sim_time`)
      .bind(id, num(r.score), r.pass === undefined || r.pass === null ? null : (r.pass ? 1 : 0), num(r.errors), metrics, String(r.detail || '').slice(0, 4000), String(r.simTime || '').slice(0, 20)),
    DB.prepare("UPDATE training_log SET ended_at=COALESCE(ended_at, datetime('now')) WHERE id=?").bind(id),
  ]);
}

// ---------- staff roles, course scope and permissions ----------
// chief: everything. instructor: only the courses the chief assigned to him, with the permissions the chief granted.
const isStaff = (u) => u && (u.role === 'instructor' || u.role === 'chief');
const isChief = (u) => u && u.role === 'chief';
async function scopeOf(env, u) {
  if (isChief(u)) return null; // all courses
  const { results } = await env.DB.prepare('SELECT course_id FROM course_instructors WHERE user_id=?').bind(u.id).all();
  return results.map((r) => r.course_id);
}
async function permsOf(env, u) {
  if (isChief(u)) return { transfer: 1, roster: 1, courses: 1, chief: 1 };
  const r = await env.DB.prepare('SELECT * FROM instructor_perms WHERE user_id=?').bind(u.id).first();
  return { transfer: r ? r.can_transfer : 0, roster: r ? r.can_roster : 1, courses: r ? r.can_courses : 0, chief: 0 };
}
const inScope = (scope, cid) => scope === null || scope.includes(Number(cid));
const sqlScope = (scope, col) => (scope === null ? '1=1' : scope.length ? `${col} IN (${scope.map(Number).join(',')})` : '0=1');
function event(DB, uid, cid, action, by, from = null, note = '') {
  return DB.prepare('INSERT INTO enrollment_events(user_id,course_id,action,from_course,by_user,note) VALUES(?,?,?,?,?,?)').bind(uid, cid, action, from, by, String(note).slice(0, 300));
}
async function traineeInScope(env, scope, uid) {
  if (scope === null) return true;
  if (!scope.length) return false;
  return !!(await env.DB.prepare(`SELECT 1 FROM enrollments WHERE user_id=? AND ${sqlScope(scope, 'course_id')}`).bind(uid).first());
}

async function admin(req, env, url, a, u) {
  const DB = env.DB; const m = req.method;
  if (a.startsWith('/site/')) return siteAdmin(req, env, url, a.slice(5), u, { json, err, body, isChief });
  const scope = await scopeOf(env, u); const perms = await permsOf(env, u);
  const body_ = () => body(req);
  let mm;

  if (m === 'GET' && a === '/overview') {
    await ensureGrants(DB);
    const courses = (await DB.prepare(`SELECT c.*,
        (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status='approved') members,
        (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status='pending') pending,
        (SELECT GROUP_CONCAT(x.name, '، ') FROM course_instructors ci JOIN users x ON x.id=ci.user_id WHERE ci.course_id=c.id) instructors,
        (SELECT GROUP_CONCAT(ci.user_id) FROM course_instructors ci WHERE ci.course_id=c.id) instructor_ids,
        (SELECT GROUP_CONCAT(g.type || '|' || g.until) FROM course_grants g WHERE g.course_id=c.id AND g.until > datetime('now')) grants
      FROM courses c WHERE ${sqlScope(scope, 'c.id')} ORDER BY c.archived, c.id DESC`).all()).results;
    await ensureEnrInfo(DB);
    const requests = (await DB.prepare(`SELECT u.id user_id,u.name,u.emp_id,u.status,u.created_at,
        c.id course_id,c.title course_title,c.type course_type,e.info
      FROM users u LEFT JOIN enrollments e ON e.user_id=u.id AND e.status='pending'
      LEFT JOIN courses c ON c.id=e.course_id
      WHERE u.role='trainee' AND NOT (u.source='self' AND u.email IS NOT NULL AND u.email_verified=0) AND (u.status='pending' OR e.course_id IS NOT NULL)
      ORDER BY u.created_at`).all()).results
      .filter((r) => (r.course_id ? inScope(scope, r.course_id) : isChief(u)));
    return json({ courses, requests, types: TYPES, perms, me: pub(u) });
  }
  if (m === 'POST' && a === '/courses') {
    if (!perms.courses) return err('إنشاء الدورات من صلاحية رئيس المدربين', 403);
    const b = await body_();
    if (!TYPES[b.type]) return err('اختر نوع الدورة');
    if (cleanName(b.title).length < 3) return err('اكتب اسم الدورة');
    const code = await uniqueCode(env, b.type);
    const r = await DB.prepare('INSERT INTO courses(type,title,join_code,start_date,end_date,created_by) VALUES(?,?,?,?,?,?)')
      .bind(b.type, cleanName(b.title), code, b.start_date || null, b.end_date || null, u.id).run();
    if (!isChief(u)) await DB.prepare('INSERT OR IGNORE INTO course_instructors(course_id,user_id) VALUES(?,?)').bind(r.meta.last_row_id, u.id).run();
    return json({ ok: true, code });
  }
  if ((mm = a.match(/^\/courses\/(\d+)$/)) && m === 'PATCH') {
    const id = Number(mm[1]); if (!inScope(scope, id)) return err('ليست من دوراتك', 403);
    const b = await body_();
    if ('reg_open' in b) await DB.prepare('UPDATE courses SET reg_open=? WHERE id=?').bind(b.reg_open ? 1 : 0, id).run();
    if ('archived' in b) await DB.prepare('UPDATE courses SET archived=? WHERE id=?').bind(b.archived ? 1 : 0, id).run();
    if (b.title) await DB.prepare('UPDATE courses SET title=? WHERE id=?').bind(cleanName(b.title), id).run();
    if (b.grant && SIM_TYPES.includes(b.grant.type)) {
      const days = Math.max(1, Math.min(90, Number(b.grant.days) || 7));
      await ensureGrants(DB);
      await DB.prepare(`INSERT INTO course_grants(course_id,type,until,created_by) VALUES(?,?,datetime('now', ?),?)
        ON CONFLICT(course_id,type) DO UPDATE SET until=excluded.until, created_by=excluded.created_by, created_at=datetime('now')`).bind(id, b.grant.type, `+${days} days`, u.id).run();
    }
    if (b.revoke) { await ensureGrants(DB); await DB.prepare('DELETE FROM course_grants WHERE course_id=? AND type=?').bind(id, String(b.revoke)).run(); }
    if (b.new_code) {
      const c = await DB.prepare('SELECT type FROM courses WHERE id=?').bind(id).first();
      await DB.prepare('UPDATE courses SET join_code=? WHERE id=?').bind(await uniqueCode(env, c.type), id).run();
    }
    return json({ ok: true });
  }
  if ((mm = a.match(/^\/courses\/(\d+)\/instructors$/)) && m === 'PUT') {
    if (!isChief(u)) return err('تعيين المدربين من صلاحية رئيس المدربين', 403);
    const id = Number(mm[1]); const b = await body_();
    const ids = (Array.isArray(b.user_ids) ? b.user_ids : []).map(Number).filter(Boolean);
    await DB.batch([DB.prepare('DELETE FROM course_instructors WHERE course_id=?').bind(id),
      ...ids.map((x) => DB.prepare("INSERT OR IGNORE INTO course_instructors(course_id,user_id) SELECT ?, id FROM users WHERE id=? AND role IN ('instructor','chief')").bind(id, x))]);
    return json({ ok: true });
  }
  if ((mm = a.match(/^\/courses\/(\d+)\/members$/)) && m === 'GET') {
    const id = Number(mm[1]); if (!inScope(scope, id)) return err('ليست من دوراتك', 403);
    const { results } = await DB.prepare(`SELECT u.id,u.name,u.emp_id,u.email,u.source,u.status,u.must_change,u.last_login,e.status enroll_status,e.created_at enrolled_at
      FROM enrollments e JOIN users u ON u.id=e.user_id WHERE e.course_id=?
      ORDER BY CASE e.status WHEN 'approved' THEN 0 WHEN 'pending' THEN 1 ELSE 2 END, u.name`).bind(id).all();
    return json({ members: results });
  }
  // register someone by name and e-mail; the e-mailed link lets him complete the details and activate.
  // Chief: instructors and trainees. Instructor: trainees, into one of his own courses.
  if (m === 'POST' && a === '/people/invite') {
    const b = await body_(); const role = b.role === 'instructor' ? 'instructor' : 'trainee';
    if (role === 'instructor' && !isChief(u)) return err('تسجيل المدربين من صلاحية رئيس المدربين', 403);
    const name = cleanName(b.name), email = cleanEmail(b.email), id = cleanId(b.emp_id), cid = +b.course_id || 0;
    if (name.length < 3) return err('اكتب الاسم كاملاً');
    if (!validEmail(email)) return err('البريد الإلكتروني غير صحيح');
    if (id && !validId(id)) return err('الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)');
    if (!cid && !isChief(u)) return err('اختر دورة من دوراتك');
    const course = cid ? await DB.prepare('SELECT id,title,archived FROM courses WHERE id=?').bind(cid).first() : null;
    if (cid && (!course || course.archived)) return err('الدورة غير متاحة');
    if (cid && !inScope(scope, cid)) return err('ليست من دوراتك', 403);
    if (!mailReady(env, url)) return err('خدمة البريد غير مهيأة بعد، فلا يمكن إرسال الدعوة.', 503);
    const byMail = await DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first();
    const byId = id ? await DB.prepare('SELECT * FROM users WHERE emp_id=?').bind(id).first() : null;
    if (byMail && byMail.source !== 'invite') return err('لهذا البريد حساب في المنصة. أضفه إلى الدورة من «الدورات ← الأعضاء».', 409);
    if (byId && (!byMail || byId.id !== byMail.id)) return err(byId.source === 'invite' ? 'هذا الرقم لدعوة أخرى ببريد مختلف.' : 'هذا الرقم لحساب آخر في المنصة.', 409);
    let x = byMail;
    if (x) {
      if (x.role !== role && !(role === 'instructor' && isChief(u))) return err(x.role === 'trainee' ? 'هذه الدعوة لمتدرب.' : 'هذه الدعوة لمدرب.', 409);
      await DB.prepare('UPDATE users SET name=?, role=?, emp_id=CASE WHEN ?<>\'\' AND emp_id LIKE \'U%\' AND length(emp_id)=8 THEN ? ELSE emp_id END WHERE id=?').bind(name, role, id, id, x.id).run();
    } else {
      let nid = id;
      if (!nid) for (let i = 0; i < 10 && !nid; i++) { const c = 'U' + rand(7); if (!(await DB.prepare('SELECT 1 FROM users WHERE emp_id=?').bind(c).first())) nid = c; }
      const r = await DB.prepare("INSERT INTO users(emp_id,name,role,pw,status,source,email,email_verified) VALUES(?,?,?,?,'invited','invite',?,0)")
        .bind(nid, name, role, await hashPw(rand(24)), email).run();
      x = { id: r.meta.last_row_id };
    }
    x = await DB.prepare('SELECT * FROM users WHERE id=?').bind(x.id).first();
    if (cid && role === 'trainee') await DB.batch([
      DB.prepare("INSERT INTO enrollments(user_id,course_id,status) VALUES(?,?,'approved') ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'").bind(x.id, cid),
      event(DB, x.id, cid, 'added', u.id)]);
    if (cid && role === 'instructor') await DB.prepare('INSERT OR IGNORE INTO course_instructors(course_id,user_id) VALUES(?,?)').bind(cid, x.id).run();
    let sent; try { sent = await sendInvite(env, url, x, u); } catch (e) { return mailErr(e); }
    return json({ ok: true, name: x.name, email, role, dev_link: sent.dev_link });
  }
  // people registered by name who have not completed their account yet
  if (m === 'GET' && a === '/people/invites') {
    await ensureInvites(DB);
    const mineOnly = isChief(u) ? '' : `AND (i.by_user=${Number(u.id)} OR x.id IN (SELECT user_id FROM enrollments WHERE ${sqlScope(scope, 'course_id')}))`;
    const { results } = await DB.prepare(`SELECT x.id,x.name,x.email,x.role,x.emp_id,x.created_at,i.sent_at,i.sent_count,b.name by_name,
        (SELECT GROUP_CONCAT(c.title, '، ') FROM courses c WHERE c.id IN (SELECT course_id FROM enrollments WHERE user_id=x.id AND status='approved') OR c.id IN (SELECT course_id FROM course_instructors WHERE user_id=x.id)) courses
      FROM users x LEFT JOIN invites i ON i.user_id=x.id LEFT JOIN users b ON b.id=i.by_user
      WHERE x.source='invite' ${mineOnly} ORDER BY COALESCE(i.sent_at,0) DESC, x.id DESC LIMIT 300`).all();
    return json({ invites: results.map((r) => ({ ...r, emp_id: autoId(r.emp_id) ? '' : r.emp_id, expired: r.sent_at ? Date.now() - r.sent_at > INVITE_DAYS * 864e5 : null })) });
  }
  if ((mm = a.match(/^\/people\/invites\/(\d+)\/(resend|cancel)$/)) && m === 'POST') {
    const x = await DB.prepare("SELECT * FROM users WHERE id=? AND source='invite'").bind(+mm[1]).first();
    if (!x) return err('لا توجد دعوة معلّقة لهذا الشخص', 404);
    await ensureInvites(DB);
    const mine = isChief(u) || (await DB.prepare('SELECT 1 FROM invites WHERE user_id=? AND by_user=?').bind(x.id, u.id).first()) || (x.role === 'trainee' && (await traineeInScope(env, scope, x.id)));
    if (!mine) return err('ليست من دعواتك', 403);
    if (mm[2] === 'resend') {
      if (!x.email) return err('لا يوجد بريد لهذا الشخص. أضفه من «الدورات ← الأعضاء» أو سجّله من جديد.');
      const last = await DB.prepare('SELECT sent_at FROM invites WHERE user_id=?').bind(x.id).first();
      if (last && Date.now() - last.sent_at < RESEND_GAP_S * 1000) return err('أُرسلت الدعوة قبل قليل. انتظر دقيقة ونصفاً.', 429);
      if (!mailReady(env, url)) return err('خدمة البريد غير مهيأة بعد.', 503);
      let sent; try { sent = await sendInvite(env, url, x, u); } catch (e) { return mailErr(e); }
      return json({ ok: true, dev_link: sent.dev_link });
    }
    // cancel: the person never signed in, so nothing of his is lost
    await DB.batch([DB.prepare('DELETE FROM enrollments WHERE user_id=?').bind(x.id), DB.prepare('DELETE FROM course_instructors WHERE user_id=?').bind(x.id),
      DB.prepare('DELETE FROM email_tokens WHERE user_id=?').bind(x.id), DB.prepare('DELETE FROM invites WHERE user_id=?').bind(x.id),
      event(DB, x.id, null, 'invite_cancelled', u.id), DB.prepare("DELETE FROM users WHERE id=? AND source='invite'").bind(x.id)]);
    return json({ ok: true });
  }
  // add a trainee or an instructor to a course, whether or not they have an account yet.
  // No account: an invitation is kept; the person completes it on the registration page with the same e-mail or number.
  if ((mm = a.match(/^\/courses\/(\d+)\/people$/)) && m === 'POST') {
    const cid = Number(mm[1]); const b = await body_();
    const role = b.role === 'instructor' ? 'instructor' : 'trainee';
    const course = await DB.prepare('SELECT id,title,join_code,archived FROM courses WHERE id=?').bind(cid).first();
    if (!course || course.archived) return err('الدورة غير متاحة');
    if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    if (role === 'instructor' && !perms.courses) return err('إضافة المدربين إلى الدورة من صلاحية رئيس المدربين', 403);
    const name = cleanName(b.name); const id = cleanId(b.emp_id); const email = cleanEmail(b.email);
    if (id && !validId(id)) return err('الرقم غير صحيح (أرقام أو حروف إنجليزية، من 3 إلى 20 خانة)');
    if (email && !validEmail(email)) return err('البريد الإلكتروني غير صحيح');
    if (!id && !email) return err('اكتب الرقم الوظيفي أو البريد الإلكتروني (أو كليهما)');
    const byId = id ? await DB.prepare('SELECT * FROM users WHERE emp_id=?').bind(id).first() : null;
    const byMail = email ? await DB.prepare('SELECT * FROM users WHERE email=?').bind(email).first() : null;
    if (byId && byMail && byId.id !== byMail.id) return err('الرقم والبريد لحسابين مختلفين في المنصة.');
    let x = byId || byMail; let result = 'existing';
    if (x) {
      if (role === 'trainee' && x.role !== 'trainee') return err('هذا الحساب لمدرب. أضفه بصفة مدرب.');
      if (role === 'instructor' && x.role === 'trainee') {
        if (!isChief(u)) return err('تحويل حساب متدرب إلى مدرب من صلاحية رئيس المدربين', 403);
        await DB.prepare("UPDATE users SET role='instructor' WHERE id=?").bind(x.id).run();
      }
      if (x.source === 'invite') {   // not registered yet: details can still be completed by the instructor
        result = 'invited';
        const sets = []; const vals = [];
        if (name.length >= 3) { sets.push('name=?'); vals.push(name); }
        if (email && !x.email) { sets.push('email=?'); vals.push(email); }
        if (id && autoId(x.emp_id) && !byId) { sets.push('emp_id=?'); vals.push(id); }
        if (sets.length) await DB.prepare(`UPDATE users SET ${sets.join(',')} WHERE id=?`).bind(...vals, x.id).run();
      } else if (role === 'trainee' && x.status === 'rejected') await DB.prepare("UPDATE users SET status='active' WHERE id=?").bind(x.id).run();
    } else {
      if (name.length < 3) return err('اكتب الاسم');
      let nid = id;
      if (!nid) for (let i = 0; i < 10 && !nid; i++) { const c = 'U' + rand(7); if (!(await DB.prepare('SELECT 1 FROM users WHERE emp_id=?').bind(c).first())) nid = c; }
      const r = await DB.prepare("INSERT INTO users(emp_id,name,role,pw,status,source,email,email_verified) VALUES(?,?,?,?,'invited','invite',?,0)")
        .bind(nid, name, role, await hashPw(rand(24)), email || null).run();
      x = { id: r.meta.last_row_id, name }; result = 'invited';
    }
    if (role === 'trainee') await DB.batch([
      DB.prepare("INSERT INTO enrollments(user_id,course_id,status) VALUES(?,?,'approved') ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'").bind(x.id, cid),
      event(DB, x.id, cid, 'added', u.id)]);
    else await DB.prepare('INSERT OR IGNORE INTO course_instructors(course_id,user_id) VALUES(?,?)').bind(cid, x.id).run();
    const q = email || (id && !autoId(id) ? id : '');
    return json({ ok: true, result, name: x.name, role, link: result === 'invited' ? `${url.origin}/#/register${q ? '?i=' + encodeURIComponent(q) : ''}` : null });
  }
  if ((mm = a.match(/^\/courses\/(\d+)\/members\/(\d+)$/)) && m === 'DELETE') {
    const cid = Number(mm[1]), uid = Number(mm[2]); if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    // the record is kept: the enrollment is marked as removed, not deleted
    await DB.batch([DB.prepare("UPDATE enrollments SET status='removed' WHERE course_id=? AND user_id=?").bind(cid, uid), event(DB, uid, cid, 'removed', u.id)]);
    return json({ ok: true });
  }
  if (m === 'POST' && a === '/approve') {
    const b = await body_(); const uid = Number(b.user_id); const cid = Number(b.course_id);
    if (!cid) return err('اختر الدورة');
    if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    await DB.batch([
      DB.prepare("UPDATE users SET status='active' WHERE id=? AND status IN ('pending','rejected')").bind(uid),
      DB.prepare(`INSERT INTO enrollments(user_id,course_id,status) VALUES(?,?,'approved')
        ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'`).bind(uid, cid),
      event(DB, uid, cid, 'approved', u.id),
    ]);
    return json({ ok: true });
  }
  // add one or several trainees to another course; they keep their current course(s)
  if (m === 'POST' && a === '/enroll') {
    const b = await body_(); const cid = Number(b.course_id);
    const ids = [...new Set((Array.isArray(b.user_ids) ? b.user_ids : [b.user_ids]).map(Number).filter(Boolean))].slice(0, 300);
    if (!cid || !ids.length) return err('اختر المتدربين والدورة');
    if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    const c = await DB.prepare('SELECT id,title,archived FROM courses WHERE id=?').bind(cid).first();
    if (!c || c.archived) return err('الدورة غير موجودة أو مؤرشفة');
    let added = 0, already = 0, skipped = 0;
    for (const uid of ids) {
      const t = await DB.prepare("SELECT id,role,status FROM users WHERE id=?").bind(uid).first();
      if (!t || t.role !== 'trainee' || t.status === 'disabled') { skipped++; continue; }
      if (!isChief(u)) {   // an instructor adds only trainees of his own courses
        const mine = await DB.prepare(`SELECT course_id FROM enrollments WHERE user_id=? AND status='approved'`).bind(uid).all();
        if (!mine.results.some((r) => inScope(scope, r.course_id))) { skipped++; continue; }
      }
      const prev = await DB.prepare('SELECT status FROM enrollments WHERE user_id=? AND course_id=?').bind(uid, cid).first();
      if (prev && prev.status === 'approved') { already++; continue; }
      await DB.batch([
        DB.prepare("UPDATE users SET status='active' WHERE id=? AND status IN ('pending','rejected')").bind(uid),
        DB.prepare(`INSERT INTO enrollments(user_id,course_id,status) VALUES(?,?,'approved') ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'`).bind(uid, cid),
        event(DB, uid, cid, 'added', u.id, null, 'additional course'),
      ]);
      added++;
    }
    return json({ ok: true, added, already, skipped, course: c.title });
  }
  if (m === 'POST' && a === '/reject') {
    const b = await body_(); const uid = Number(b.user_id);
    const target = await DB.prepare('SELECT status FROM users WHERE id=?').bind(uid).first();
    if (!target) return err('غير موجود', 404);
    if (b.course_id) {
      if (!inScope(scope, b.course_id)) return err('ليست من دوراتك', 403);
      const stm = [DB.prepare("UPDATE enrollments SET status='rejected' WHERE user_id=? AND course_id=? AND status='pending'").bind(uid, Number(b.course_id)), event(DB, uid, Number(b.course_id), 'rejected', u.id)];
      if (target.status === 'pending') stm.push(DB.prepare("UPDATE users SET status='rejected' WHERE id=?").bind(uid), DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(uid));
      await DB.batch(stm);
    } else {
      if (!isChief(u)) return err('من صلاحية رئيس المدربين', 403);
      await DB.batch([DB.prepare("UPDATE users SET status='rejected' WHERE id=?").bind(uid), DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(uid)]);
    }
    return json({ ok: true });
  }
  if (m === 'POST' && a === '/transfer') {
    if (!perms.transfer) return err('نقل المتدربين يحتاج صلاحية من رئيس المدربين', 403);
    const b = await body_(); const uid = Number(b.user_id), from = Number(b.from_course_id), to = Number(b.to_course_id);
    if (!from || !to || from === to) return err('اختر الدورة المنقول إليها');
    if (!inScope(scope, from) || !inScope(scope, to)) return err('النقل بين دوراتك فقط', 403);
    const cur = await DB.prepare("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=? AND status='approved'").bind(uid, from).first();
    if (!cur) return err('المتدرب غير مسجّل في الدورة الحالية');
    const dest = await DB.prepare('SELECT archived FROM courses WHERE id=?').bind(to).first();
    if (!dest || dest.archived) return err('الدورة المنقول إليها غير متاحة');
    await DB.batch([
      DB.prepare("UPDATE enrollments SET status='transferred' WHERE user_id=? AND course_id=?").bind(uid, from),
      DB.prepare(`INSERT INTO enrollments(user_id,course_id,status) VALUES(?,?,'approved') ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'`).bind(uid, to),
      event(DB, uid, from, 'transferred_out', u.id, null, String(b.note || '')),
      event(DB, uid, to, 'transferred_in', u.id, from, String(b.note || '')),
    ]);
    return json({ ok: true });
  }
  if (m === 'POST' && a === '/roster') {
    if (!perms.roster) return err('رفع القوائم يحتاج صلاحية من رئيس المدربين', 403);
    // rows: [{name, emp_id, code?}] — send in chunks of up to 25 rows
    const b = await body_();
    const rows = Array.isArray(b.rows) ? b.rows.slice(0, 25) : [];
    const defCourse = b.course_id ? await DB.prepare('SELECT id,title,join_code FROM courses WHERE id=?').bind(Number(b.course_id)).first() : null;
    const codes = [...new Set(rows.map((r) => cleanCode(r.code)).filter(Boolean))];
    const byCode = {};
    if (codes.length) {
      const { results } = await DB.prepare(`SELECT id,title,join_code FROM courses WHERE join_code IN (${codes.map(() => '?').join(',')})`).bind(...codes).all();
      for (const c of results) byCode[c.join_code] = c;
    }
    const ids = [...new Set(rows.map((r) => cleanId(r.emp_id)).filter(Boolean))];
    const existing = {};
    if (ids.length) {
      const { results } = await DB.prepare(`SELECT id,emp_id,role FROM users WHERE emp_id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all();
      for (const x of results) existing[x.emp_id] = x;
    }
    const out = []; const stmts = []; const seen = new Set();
    for (const r of rows) {
      const name = cleanName(r.name); const id = cleanId(r.emp_id); const code = cleanCode(r.code);
      const course = code ? byCode[code] : defCourse;
      const rec = { name, emp_id: id, course: course ? course.title : '' };
      if (name.length < 3) { out.push({ ...rec, result: 'error', error: 'الاسم ناقص' }); continue; }
      if (!validId(id)) { out.push({ ...rec, result: 'error', error: 'الرقم غير صحيح' }); continue; }
      if (!course) { out.push({ ...rec, result: 'error', error: code ? `رمز الدورة ${code} غير موجود` : 'لم تُحدَّد الدورة' }); continue; }
      if (!inScope(scope, course.id)) { out.push({ ...rec, result: 'error', error: 'الدورة ليست من دوراتك' }); continue; }
      if (existing[id] && existing[id].role !== 'trainee') { out.push({ ...rec, result: 'error', error: 'الرقم لحساب مدرب' }); continue; }
      if (seen.has(id + '|' + course.id)) { out.push({ ...rec, result: 'error', error: 'مكرر في الملف' }); continue; }
      seen.add(id + '|' + course.id);
      if (existing[id]) {
        stmts.push(DB.prepare("UPDATE users SET status='active' WHERE emp_id=? AND status IN ('pending','rejected')").bind(id));
        out.push({ ...rec, result: 'enrolled' });
      } else if (!seen.has('new|' + id)) {
        seen.add('new|' + id);
        const temp = rand(8, TEMP_ALPHA);
        stmts.push(DB.prepare("INSERT INTO users(emp_id,name,role,pw,must_change,status,source) VALUES(?,?,'trainee',?,1,'active','roster')")
          .bind(id, name, await hashPw(temp, TEMP_ITER)));
        out.push({ ...rec, result: 'created', temp_password: temp });
      } else {
        out.push({ ...rec, result: 'enrolled' });
      }
      stmts.push(DB.prepare(`INSERT INTO enrollments(user_id,course_id,status) SELECT id,?,'approved' FROM users WHERE emp_id=?
        ON CONFLICT(user_id,course_id) DO UPDATE SET status='approved'`).bind(course.id, id));
      stmts.push(DB.prepare(`INSERT INTO enrollment_events(user_id,course_id,action,by_user) SELECT id,?,'rostered',? FROM users WHERE emp_id=?`).bind(course.id, u.id, id));
    }
    if (stmts.length) await DB.batch(stmts);
    return json({ ok: true, results: out });
  }
  if (m === 'POST' && a === '/reset-password') {
    const b = await body_(); const uid = Number(b.user_id);
    const t = await DB.prepare('SELECT role FROM users WHERE id=?').bind(uid).first();
    if (!t) return err('غير موجود', 404);
    if (!isChief(u) && (t.role !== 'trainee' || !(await traineeInScope(env, scope, uid)))) return err('ليس من متدربي دوراتك', 403);
    const temp = rand(8, TEMP_ALPHA);
    await DB.batch([
      DB.prepare('UPDATE users SET pw=?, must_change=1, fails=0, locked_until=0 WHERE id=?').bind(await hashPw(temp, TEMP_ITER), uid),
      DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(uid),
    ]);
    return json({ ok: true, temp_password: temp });
  }
  if (m === 'POST' && a === '/user-status') {
    const b = await body_(); const uid = Number(b.user_id);
    if (uid === u.id) return err('لا يمكنك إيقاف حسابك');
    if (!['active', 'disabled'].includes(b.status)) return err('حالة غير صحيحة');
    const t = await DB.prepare('SELECT role FROM users WHERE id=?').bind(uid).first();
    if (!t) return err('غير موجود', 404);
    if (!isChief(u) && (t.role !== 'trainee' || !(await traineeInScope(env, scope, uid)))) return err('ليس من متدربي دوراتك', 403);
    await DB.prepare('UPDATE users SET status=? WHERE id=?').bind(b.status, uid).run();
    if (b.status === 'disabled') await DB.prepare('DELETE FROM sessions WHERE user_id=?').bind(uid).run();
    return json({ ok: true });
  }
  // ----- instructors (chief only) -----
  if (m === 'GET' && a === '/instructors') {
    if (!isChief(u)) return err('من صلاحية رئيس المدربين', 403);
    const { results } = await DB.prepare(`SELECT x.id,x.name,x.emp_id,x.role,x.status,x.must_change,x.last_login,
        COALESCE(p.can_transfer,0) can_transfer, COALESCE(p.can_roster,1) can_roster, COALESCE(p.can_courses,0) can_courses,
        (SELECT GROUP_CONCAT(c.title, '، ') FROM course_instructors ci JOIN courses c ON c.id=ci.course_id WHERE ci.user_id=x.id AND c.archived=0) courses
      FROM users x LEFT JOIN instructor_perms p ON p.user_id=x.id WHERE x.role IN ('instructor','chief') ORDER BY x.role, x.name`).all();
    return json({ instructors: results });
  }
  if (m === 'POST' && a === '/instructors') {
    if (!isChief(u)) return err('إضافة المدربين من صلاحية رئيس المدربين', 403);
    const b = await body_(); const id = cleanId(b.emp_id); const name = cleanName(b.name);
    if (name.length < 3 || !validId(id)) return err('اكتب الاسم والرقم بشكل صحيح');
    const ex = await DB.prepare('SELECT id,role FROM users WHERE emp_id=?').bind(id).first();
    if (ex) {
      if (ex.role === 'trainee') await DB.prepare("UPDATE users SET role='instructor', status='active' WHERE id=?").bind(ex.id).run();
      return json({ ok: true, promoted: true });
    }
    const temp = rand(8, TEMP_ALPHA);
    await DB.prepare("INSERT INTO users(emp_id,name,role,pw,must_change,status,source) VALUES(?,?,'instructor',?,1,'active','instructor')")
      .bind(id, name, await hashPw(temp, TEMP_ITER)).run();
    return json({ ok: true, temp_password: temp });
  }
  if ((mm = a.match(/^\/instructors\/(\d+)$/)) && m === 'PATCH') {
    if (!isChief(u)) return err('من صلاحية رئيس المدربين', 403);
    const id = Number(mm[1]); const b = await body_();
    if ('role' in b) {
      if (!['instructor', 'chief'].includes(b.role)) return err('دور غير صحيح');
      if (id === u.id && b.role !== 'chief') {
        const n = await DB.prepare("SELECT COUNT(*) n FROM users WHERE role='chief' AND status='active'").first();
        if (n.n <= 1) return err('يجب أن يبقى رئيس مدربين واحد على الأقل');
      }
      await DB.prepare("UPDATE users SET role=? WHERE id=? AND role IN ('instructor','chief')").bind(b.role, id).run();
    }
    if ('can_transfer' in b || 'can_roster' in b || 'can_courses' in b) {
      const cur = (await DB.prepare('SELECT * FROM instructor_perms WHERE user_id=?').bind(id).first()) || { can_transfer: 0, can_roster: 1, can_courses: 0 };
      const v = (k) => (k in b ? (b[k] ? 1 : 0) : cur[k]);
      await DB.prepare(`INSERT INTO instructor_perms(user_id,can_transfer,can_roster,can_courses) VALUES(?,?,?,?)
        ON CONFLICT(user_id) DO UPDATE SET can_transfer=excluded.can_transfer, can_roster=excluded.can_roster, can_courses=excluded.can_courses`)
        .bind(id, v('can_transfer'), v('can_roster'), v('can_courses')).run();
    }
    return json({ ok: true });
  }
  if (m === 'GET' && a === '/users') {
    const q = '%' + cleanName(url.searchParams.get('q') || '') + '%';
    const where = isChief(u) ? '1=1' : `u.role='trainee' AND EXISTS (SELECT 1 FROM enrollments e2 WHERE e2.user_id=u.id AND ${sqlScope(scope, 'e2.course_id')})`;
    const { results } = await DB.prepare(`SELECT u.id,u.name,u.emp_id,u.email,u.email_verified,u.role,u.status,u.must_change,u.source,u.last_login,
        (SELECT GROUP_CONCAT(c.title || CASE e.status WHEN 'pending' THEN ' (بانتظار)' WHEN 'transferred' THEN ' (نُقل)' WHEN 'removed' THEN ' (أُزيل)' WHEN 'rejected' THEN ' (مرفوض)' ELSE '' END, '، ')
           FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=u.id) courses
      FROM users u WHERE (u.name LIKE ? OR u.emp_id LIKE ? OR u.email LIKE ?) AND ${where} ORDER BY u.role DESC, u.name LIMIT 200`).bind(q, q, q.toLowerCase()).all();
    return json({ users: results });
  }
  // full trainee record, kept for future use (all courses, history, training, exercises)
  if ((mm = a.match(/^\/trainee\/(\d+)$/)) && m === 'GET') {
    const uid = Number(mm[1]);
    const t = await DB.prepare('SELECT id,name,emp_id,role,status,source,created_at,last_login FROM users WHERE id=?').bind(uid).first();
    if (!t) return err('غير موجود', 404);
    if (!isChief(u) && (t.role !== 'trainee' || !(await traineeInScope(env, scope, uid)))) return err('ليس من متدربي دوراتك', 403);
    const [enr, ev, log, oj, vp] = await DB.batch([
      DB.prepare('SELECT c.id,c.type,c.title,c.start_date,c.end_date,c.archived,e.status,e.created_at FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=? ORDER BY e.created_at').bind(uid),
      DB.prepare(`SELECT ev.*, c.title course_title, f.title from_title, b.name by_name FROM enrollment_events ev LEFT JOIN courses c ON c.id=ev.course_id
        LEFT JOIN courses f ON f.id=ev.from_course LEFT JOIN users b ON b.id=ev.by_user WHERE ev.user_id=? ORDER BY ev.id`).bind(uid),
      DB.prepare(`${LOG_SELECT} WHERE l.user_id=? ORDER BY l.id DESC`).bind(uid),
      DB.prepare(`SELECT a.course_id, c.title course_title, a.ex, COUNT(*) items, SUM(a.first_correct) first_correct, SUM(a.correct) correct
        FROM ojtir_answers a LEFT JOIN courses c ON c.id=a.course_id WHERE a.user_id=? GROUP BY a.course_id, a.ex ORDER BY a.course_id, a.ex`).bind(uid),
      DB.prepare('SELECT data FROM voice_profiles WHERE user_id=?').bind(uid),
    ]);
    const lmsRes = await lmsSummary(env, uid);
    let voice = null; try { const d = vp.results[0] ? JSON.parse(vp.results[0].data) : null; if (d && d.stats) voice = { n: d.stats.n, ok: d.stats.ok, learned: Object.keys(d.alias || {}).length }; } catch {}
    return json({ trainee: t, enrollments: enr.results, events: ev.results, log: log.results.map(logRow), ojtir: oj.results, lms: lmsRes, voice });
  }
  // training log by course code: the main log holds the active courses; an archived course's log moves to the archive
  if (m === 'GET' && a === '/log') {
    const where = isChief(u) ? '1=1' : sqlScope(scope, 'l.course_id');
    const cid = Number(url.searchParams.get('course')) || 0, arch = url.searchParams.get('archived') === '1';
    const filter = cid ? 'l.course_id=?' : arch ? 'c.archived=1' : '(c.id IS NULL OR c.archived=0)';
    const q = DB.prepare(`${LOG_SELECT} WHERE ${where} AND ${filter} ORDER BY l.id DESC LIMIT 1000`);
    const { results } = await (cid ? q.bind(cid) : q).all();
    const courses = (await DB.prepare(`SELECT c.id,c.title,c.join_code,c.type,c.archived,c.start_date,c.end_date,
        (SELECT COUNT(*) FROM training_log l WHERE l.course_id=c.id) n,
        (SELECT COUNT(DISTINCT l.user_id) FROM training_log l WHERE l.course_id=c.id) trainees,
        (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status IN ('approved','transferred','removed')) members,
        (SELECT MAX(l.started_at) FROM training_log l WHERE l.course_id=c.id) last
      FROM courses c WHERE ${sqlScope(scope, 'c.id')} ORDER BY c.archived, c.id DESC`).all()).results;
    let trainees = null;
    if (cid) {
      if (!isChief(u) && !inScope(scope, cid)) return err('ليست من دوراتك', 403);
      // everyone who belonged to the course, with what they did in it (exercises, assessed, theory quizzes passed)
      trainees = (await DB.prepare(`SELECT u.id,u.name,u.emp_id,e.status,
          (SELECT COUNT(*) FROM training_log l WHERE l.user_id=u.id AND l.course_id=?) n,
          (SELECT COUNT(*) FROM training_log l JOIN assessments s ON s.log_id=l.id WHERE l.user_id=u.id AND l.course_id=?) assessed,
          (SELECT MAX(l.started_at) FROM training_log l WHERE l.user_id=u.id AND l.course_id=?) last
        FROM enrollments e JOIN users u ON u.id=e.user_id WHERE e.course_id=? AND e.status IN ('approved','transferred','removed') ORDER BY u.name`).bind(cid, cid, cid, cid).all()).results;
      try {
        const qz = (await DB.prepare('SELECT user_id, COUNT(DISTINCT prog || quiz) k FROM lms_attempts WHERE course_id=? AND passed=1 GROUP BY user_id').bind(cid).all()).results;
        for (const t of trainees) t.quizzes = (qz.find((x) => x.user_id === t.id) || {}).k || 0;
      } catch { for (const t of trainees) t.quizzes = 0; }
    }
    return json({ log: results.map(logRow), courses, trainees });
  }
  if ((mm = a.match(/^\/assessment\/(\d+)$/)) && m === 'PUT') {
    const id = Number(mm[1]);
    const l = await DB.prepare('SELECT course_id FROM training_log WHERE id=?').bind(id).first();
    if (!l) return err('غير موجود', 404);
    if (!isChief(u) && !inScope(scope, l.course_id)) return err('ليست من دوراتك', 403);
    const b = await body_();
    const comps = {}; for (const [k, v] of Object.entries(b.comps || {})) if (/^C\d{1,2}$/.test(k) && ['S', 'NS'].includes(v)) comps[k] = v;
    const overall = ['S', 'NS'].includes(b.overall) ? b.overall : '';
    const t = (x) => String(x || '').slice(0, 2000);
    await DB.prepare(`INSERT INTO assessments(log_id,by_user,overall,comps,strengths,improve,plan,at) VALUES(?,?,?,?,?,?,?,datetime('now'))
      ON CONFLICT(log_id) DO UPDATE SET by_user=excluded.by_user, overall=excluded.overall, comps=excluded.comps, strengths=excluded.strengths, improve=excluded.improve, plan=excluded.plan, at=excluded.at`)
      .bind(id, u.id, overall, JSON.stringify(comps), t(b.strengths), t(b.improve), t(b.plan)).run();
    return json({ ok: true });
  }
  return err('غير موجود', 404);
}

// ---------- OJTI Refresher (ATC 333) exercises ----------
const OJ_EXS = ['ex1', 'ex2', 'ex3', 'ex6', 'ex9', 'ex11'];
async function ojtirCourse(env, uid) {
  return env.DB.prepare(`SELECT c.* FROM enrollments e JOIN courses c ON c.id=e.course_id
    WHERE e.user_id=? AND e.status='approved' AND c.type='OJTIR' AND c.archived=0 ORDER BY c.id DESC`).bind(uid).first();
}
async function ojtir(req, env, url, p, u) {
  const m = req.method; const DB = env.DB; let r;
  // tests and forms: pre-course test, written test, Form R1 (participant) and Form R2 (assessor)
  if (p.startsWith('/tests/')) return ojtirTests(req, env, url, p.slice(6), u, { json, err, body, isStaff, scopeOf, inScope, sqlScope, ojtirCourse });
  if (p === '/me' && m === 'GET') {
    const c = await ojtirCourse(env, u.id);
    if (!c && !isStaff(u)) return err('You are not registered in an open OJTI Refresher course.', 403);
    const cid = c ? c.id : 0;
    const { results } = await DB.prepare('SELECT ex,item,answer,correct,attempts FROM ojtir_answers WHERE user_id=? AND course_id=?').bind(u.id, cid).all();
    return json({ me: { id: u.id, name: u.name, staff_no: u.emp_id, unit: '', course_id: cid, code: c ? c.title : 'Instructor preview', title: c ? c.title : '', start_date: c ? c.start_date : '' }, answers: results });
  }
  if (p === '/answer' && m === 'POST') {
    const b = await body(req);
    const c = await ojtirCourse(env, u.id);
    if (!c && !isStaff(u)) return err('Please sign in again.', 401);
    const ex = String(b.ex || '').slice(0, 8), item = +b.item, answer = String(b.answer ?? '').slice(0, 40), correct = b.correct ? 1 : 0;
    if (!OJ_EXS.includes(ex) || !(item >= 0 && item < 20)) return err('Unknown exercise item.');
    const now = new Date().toISOString();
    await DB.prepare(`INSERT INTO ojtir_answers (user_id,course_id,ex,item,first_answer,first_correct,answer,correct,attempts,first_at,updated_at)
      VALUES (?1,?2,?3,?4,?5,?6,?5,?6,1,?7,?7)
      ON CONFLICT (user_id,course_id,ex,item) DO UPDATE SET answer=?5, correct=?6, attempts=attempts+1, updated_at=?7`)
      .bind(u.id, c ? c.id : 0, ex, item, answer, correct, now).run();
    return json({ ok: true });
  }
  if (!p.startsWith('/admin/')) return err('Not found', 404);
  if (!isStaff(u)) return err('Instructors only', 403);
  const oscope = await scopeOf(env, u);
  if (p === '/admin/courses' && m === 'GET') {
    const { results } = await DB.prepare(`SELECT c.id, c.title AS code, c.title, c.start_date, c.end_date, (1-c.archived) AS active,
      (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status='approved') AS trainees
      FROM courses c WHERE c.type='OJTIR' AND ${sqlScope(oscope, 'c.id')} ORDER BY c.archived, c.id DESC`).all();
    return json(results);
  }
  if ((r = p.match(/^\/admin\/courses\/(\d+)$/)) && m === 'PATCH') {
    if (!inScope(oscope, +r[1])) return err('Not your course', 403);
    const b = await body(req);
    await DB.prepare("UPDATE courses SET archived=? WHERE id=? AND type='OJTIR'").bind(b.active ? 0 : 1, +r[1]).run();
    return json({ ok: true });
  }
  if ((r = p.match(/^\/admin\/report\/(\d+)$/)) && m === 'GET') {
    const id = +r[1]; if (!inScope(oscope, id)) return err('Not your course', 403);
    const course = await DB.prepare(`SELECT id, title AS code, title, start_date, end_date, (1-archived) AS active FROM courses WHERE id=? AND type='OJTIR'`).bind(id).first();
    if (!course) return err('Course not found', 404);
    const t = await DB.prepare(`SELECT u.id, u.name, u.emp_id AS staff_no, '' AS unit FROM enrollments e JOIN users u ON u.id=e.user_id
      WHERE e.course_id=? AND e.status='approved' ORDER BY u.name`).bind(id).all();
    const a = await DB.prepare(`SELECT user_id AS trainee_id, ex, item, first_answer, first_correct, answer, correct, attempts, updated_at
      FROM ojtir_answers WHERE course_id=?`).bind(id).all();
    return json({ course, trainees: t.results, answers: a.results });
  }
  if ((r = p.match(/^\/admin\/trainee\/(\d+)$/)) && m === 'GET') {
    const id = +r[1]; const cid = +(url.searchParams.get('course') || 0);
    if (!inScope(oscope, cid)) return err('Not your course', 403);
    const tr = await DB.prepare(`SELECT u.id, u.name, u.emp_id AS staff_no, '' AS unit, c.title AS code, c.title, c.start_date, c.end_date
      FROM users u LEFT JOIN courses c ON c.id=? WHERE u.id=?`).bind(cid, id).first();
    if (!tr) return err('Trainee not found', 404);
    const a = await DB.prepare('SELECT * FROM ojtir_answers WHERE user_id=? AND course_id=? ORDER BY ex, item').bind(id, cid).all();
    return json({ trainee: tr, answers: a.results });
  }
  return err('Not found', 404);
}

// ---------- live session relay for the radar simulators ----------
// Forwards each device's latest state to the others in the same session code; nothing is stored.
export class Room {
  constructor(state, env) { this.socks = new Map(); }
  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const id = crypto.randomUUID().slice(0, 8);
    const rec = { ws: server, p: {} };
    server.send(JSON.stringify({ type: 'hello', peer: id, peers: [...this.socks].map(([k, v]) => ({ peer: k, p: v.p })) }));
    this.socks.set(id, rec);
    server.addEventListener('message', (e) => {
      if (typeof e.data !== 'string' || e.data.length > 16000) return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m && m.type === 'presence' && m.p && typeof m.p === 'object') { rec.p = m.p; this.broadcast({ type: 'presence', peer: id, p: m.p }, id); }
    });
    const bye = () => { if (this.socks.delete(id)) this.broadcast({ type: 'left', peer: id }); };
    server.addEventListener('close', bye);
    server.addEventListener('error', bye);
    return new Response(null, { status: 101, webSocket: client });
  }
  broadcast(msg, except) {
    const data = JSON.stringify(msg);
    for (const [k, v] of this.socks) { if (k === except) continue; try { v.ws.send(data); } catch { this.socks.delete(k); } }
  }
}

// ---------- OJTI classroom radar: seats, SSE relay per table ----------
const OJ_ROLES = ['driver', 'trainee', 'ojti', 'observer'];
const OJ_ALLOWED = { driver: ['hello', 'here', 'scn', 'snap', 'note'], trainee: ['hello', 'here'], ojti: ['hello', 'here', 'log', 'logundo'], observer: ['hello', 'here'] };
async function sha(s) { return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
async function ojtiRadar(req, env, url, p, u) {
  const DB = env.DB; const m = req.method;
  // the classroom radar serves the full OJTI course and the OJTI Refresher
  if (!(await canAccess(env, u, 'OJTI')) && !(await canAccess(env, u, 'OJTIR'))) return err('OJTI course only', 403);
  const seat = await DB.prepare('SELECT tbl, role FROM ojti_seats WHERE user_id=?').bind(u.id).first();
  const csrf = (await sha('ojti:' + getCookie(req, 'sid'))).slice(0, 32);
  const table = (n) => env.OJTI.get(env.OJTI.idFromName('table-' + n));
  if (p === '/ping') return json({ ojtiRadarServer: true });
  if (p === '/session' && m === 'GET') {
    if (!seat) return json({ authenticated: false, needSeat: true });
    return json({ authenticated: true, role: seat.role, table: String(seat.tbl), csrf, name: u.name });
  }
  if (p === '/seat' && m === 'POST') {
    const b = await body(req); const t = +b.table;
    if (!(t >= 1 && t <= 4) || !OJ_ROLES.includes(b.role)) return err('Choose a table (1–4) and a role');
    await DB.prepare('INSERT INTO ojti_seats(user_id,tbl,role) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET tbl=excluded.tbl, role=excluded.role').bind(u.id, t, b.role).run();
    return json({ ok: true });
  }
  if (p === '/status' && m === 'GET') {
    const out = [];
    for (let n = 1; n <= 4; n++) { const r = await table(n).fetch('https://do/status'); out.push({ table: n, ...(await r.json()) }); }
    return json({ tables: out, seat });
  }
  const room = url.searchParams.get('room');
  if (!seat || String(seat.tbl) !== room) return new Response('Forbidden', { status: 403 });
  const hdr = { 'x-uid': String(u.id), 'x-role': seat.role, 'x-name': encodeURIComponent(u.name) };
  if (p === '/events' && m === 'GET') {
    return table(room).fetch('https://do/events?id=' + encodeURIComponent((url.searchParams.get('id') || '').slice(0, 64)), { headers: hdr });
  }
  if (p === '/pub' && m === 'POST') {
    if (req.headers.get('X-OJTI-CSRF') !== csrf) return new Response('Invalid CSRF token', { status: 403 });
    const raw = await req.text();
    if (raw.length > 512 * 1024) return new Response('Payload too large', { status: 413 });
    let msg; try { msg = JSON.parse(raw); } catch { return new Response('Invalid JSON', { status: 400 }); }
    if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return new Response('Invalid message', { status: 400 });
    if (!OJ_ALLOWED[seat.role].includes(msg.type)) return new Response('Role cannot publish this message', { status: 403 });
    if (msg.type === 'scn' && typeof msg.text !== 'string') return new Response('Invalid scenario', { status: 400 });
    if (msg.type === 'snap' && !Array.isArray(msg.acs)) return new Response('Invalid snapshot', { status: 400 });
    if ((msg.type === 'log' || msg.type === 'logundo') && (!msg.entry || typeof msg.entry !== 'object' || String(msg.entry.words || '').length > 2000)) return new Response('Invalid log', { status: 400 });
    msg.table = room; msg.role = seat.role; msg.from = String(msg.from || '').slice(0, 64);
    return table(room).fetch('https://do/pub', { method: 'POST', headers: hdr, body: JSON.stringify(msg) });
  }
  return err('Not found', 404);
}

export class OjtiTable {
  constructor() { this.clients = new Map(); this.scn = null; this.snap = null; this.driver = null; this.rate = new Map(); this.hb = null; this.enc = new TextEncoder(); }
  async fetch(req) {
    const u = new URL(req.url);
    const uid = req.headers.get('x-uid'), role = req.headers.get('x-role');
    let name = ''; try { name = decodeURIComponent(req.headers.get('x-name') || ''); } catch {}
    if (u.pathname === '/status') {
      return Response.json({ screens: [...this.clients.values()].map((c) => ({ name: c.name, role: c.role })), pilot_connected: !!this.driver });
    }
    if (u.pathname === '/events') {
      if (role === 'driver' && this.driver && this.driver !== uid) {
        if ([...this.clients.values()].some((c) => c.role === 'driver' && c.uid === this.driver)) return new Response('Pilot station already connected', { status: 409 });
        this.driver = null;
      }
      if (role === 'driver') this.driver = uid;
      const { readable, writable } = new TransformStream();
      const w = writable.getWriter(); const key = crypto.randomUUID();
      this.clients.set(key, { w, id: u.searchParams.get('id') || '', role, uid, name });
      const first = ['retry: 1500\n\n', ...[this.scn, this.snap].filter(Boolean).map((l) => 'data: ' + l + '\n\n')];
      for (const l of first) w.write(this.enc.encode(l)).catch(() => this.drop(key));
      this.ensureHb();
      return new Response(readable, { headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no' } });
    }
    if (u.pathname === '/pub') {
      const now = Date.now(); const st = (this.rate.get(uid) || []).filter((t) => now - t < 1000);
      if (st.length >= 35) return new Response('Too many updates', { status: 429 });
      st.push(now); this.rate.set(uid, st);
      const m = await req.json();
      if ((m.type === 'scn' || m.type === 'snap') && this.driver !== uid) return new Response('Pilot station lease not held', { status: 409 });
      const line = JSON.stringify(m);
      if (m.type === 'scn') this.scn = line;
      if (m.type === 'snap') this.snap = line;
      for (const [k, c] of this.clients) {
        if (c.id === m.from && c.uid === uid) continue;
        if (c.role === 'trainee' && ['log', 'logundo', 'note'].includes(m.type)) continue;
        c.w.write(this.enc.encode('data: ' + line + '\n\n')).catch(() => this.drop(k));
      }
      return new Response(null, { status: 204 });
    }
    return new Response('Not found', { status: 404 });
  }
  drop(key) {
    const c = this.clients.get(key); if (!c) return;
    this.clients.delete(key); try { c.w.close(); } catch {}
    if (c.role === 'driver' && this.driver === c.uid && ![...this.clients.values()].some((x) => x.role === 'driver' && x.uid === c.uid)) this.driver = null;
  }
  ensureHb() {
    if (this.hb) return;
    this.hb = setInterval(() => {
      for (const [k, c] of this.clients) c.w.write(this.enc.encode(': heartbeat\n\n')).catch(() => this.drop(k));
      if (!this.clients.size) { clearInterval(this.hb); this.hb = null; }
    }, 12000);
  }
}
