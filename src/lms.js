// Theory lessons + in-page tests for every programme (051 foundation, 052 aerodrome, 053 approach procedural,
// 054 surveillance APS/ACS, 055 area procedural) — API under /api/lms/<programme>/
// Answers never leave the server before an attempt is graded.
import { MODULES as M051_BASE, PASS, QUIZ_N, FINAL_N } from './b051-content.js';
import { AR_LESSONS, AR_TITLES, AR_Q } from './b051-ar.js';
import { MODULES as M052_BASE } from './b052-content.js';
import { REST_051 } from './051/rest.js';
import { REST_052 } from './052/rest.js';
import { spread } from './lib/kit.js';
import { MODULES as M055 } from './055/index.js';
import { MODULES as M054 } from './054/index.js';
import { MODULES as M053 } from './053/index.js';
import { MODULES as M325 } from './325/index.js';
// modules written later replace the outlines with the same id
const withRest = (base, rest, seed) => { spread(rest, seed); return base.map((m) => rest.find((r) => r.id === m.id) || m); };
const M051 = withRest(M051_BASE, REST_051, 2);
const M052 = withRest(M052_BASE, REST_052, 3);

// programme → course types whose trainees may open it (path = /<programme>/)
export const PROGRAMS = {
  '051': { title: 'Foundation lessons', ar: 'الدروس التأسيسية', types: ['BASIC'], modules: M051 },
  '052': { title: 'Aerodrome Control (theory)', ar: 'مراقبة المطار — نظري', types: ['TWR'], modules: M052 },
  '053': { title: 'Approach Control Procedural (theory)', ar: 'مراقبة الاقتراب الإجرائية — نظري', types: ['APP'], modules: M053 },
  '054': { title: 'Surveillance Control APS / ACS (theory)', ar: 'المراقبة بالرادار APS / ACS — نظري', types: ['APS', 'ACS'], modules: M054 },
  '055': { title: 'Area Control Procedural (theory)', ar: 'مراقبة المنطقة الإجرائية — نظري', types: ['ACP'], modules: M055 },
  '325': { title: 'OJTI — On-the-Job Training Instructor (theory)', ar: 'مدرب التدريب على رأس العمل OJTI — نظري', types: ['OJTI', 'OJTIR'], tracks: false, modules: M325 },
};
export const THEORY_OF = Object.fromEntries(Object.entries(PROGRAMS).flatMap(([k, v]) => v.types.map((t) => [t, k])));

// Arabic text: 051 keeps it in b051-ar.js; the other programmes keep it inside each lesson (l.ar)
const arOf = (prog, l) => l.ar || (prog === '051' && AR_LESSONS[l.id]) || { title: (prog === '051' && AR_TITLES[l.id]) || l.arTitle || l.title, objectives: [], body: '' };

// public outline of a programme: names of modules and lessons, no content
export function courseOutline(prog) {
  const P = PROGRAMS[prog]; if (!P) return null;
  const modules = P.modules.map((m) => ({ id: m.id, title: m.title, ar: m.ar, track: m.track || '',
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title, ar: arOf(prog, l).title || l.title, min: l.min || 0 })) }));
  return { prog, title: P.title, ar: P.ar, modules, rules: { pass: Math.round(PASS * 100), quizN: QUIZ_N, finalN: FINAL_N },
    lessons: modules.reduce((n, m) => n + m.lessons.length, 0), minutes: modules.reduce((n, m) => n + m.lessons.reduce((k, l) => k + l.min, 0), 0) };
}
// one lesson for the public home page samples (no quiz)
export function sampleLesson(prog, id) {
  const P = PROGRAMS[prog]; if (!P) return null;
  for (const m of P.modules) for (const l of m.lessons) if (l.id === id) {
    const ar = arOf(prog, l);
    return { id: l.id, module: m.id, moduleTitle: m.title, moduleAr: m.ar, title: l.title, min: l.min || 0, objectives: l.objectives || [], body: l.body || '',
      ar: { title: ar.title, objectives: ar.objectives || [], body: ar.body || '' } };
  }
  return null;
}
// the modules a viewer sees: 054 has common modules plus APS-only and ACS-only modules
function viewOf(prog, track) {
  return PROGRAMS[prog].modules.filter((m) => !m.track || !track || m.track === track);
}
function indexOf(mods) {
  const lessons = mods.flatMap((m) => m.lessons.map((l, i) => ({ ...l, module: m.id, idx: i })));
  return { mods, lesson: Object.fromEntries(lessons.map((l) => [l.id, l])), mod: Object.fromEntries(mods.map((m) => [m.id, m])) };
}
function quizPool(ix, quiz) {
  const l = ix.lesson[quiz];
  if (l) return l.bank && ix.mod[l.module].ready ? { n: Math.min(QUIZ_N, l.bank.length), qs: l.bank.map((q) => ({ ...q, key: `${l.id}.${q.id}`, l })), module: l.module } : null;
  const m = /^(.+)F$/.exec(quiz); const mod = m && ix.mod[m[1]];
  if (!mod || !mod.ready) return null;
  const qs = mod.lessons.flatMap((ll) => (ll.bank || []).map((q) => ({ ...q, key: `${ll.id}.${q.id}`, l: ll })));
  return { n: Math.min(FINAL_N, qs.length), qs, module: mod.id };
}
function prerequisite(ix, quiz) {
  const l = ix.lesson[quiz];
  if (l) {
    if (l.idx > 0) return ix.mod[l.module].lessons[l.idx - 1].id;
    const mi = ix.mods.findIndex((m) => m.id === l.module);
    return mi > 0 ? ix.mods[mi - 1].id + 'F' : null;
  }
  const mod = ix.mod[quiz.slice(0, -1)];
  return mod.lessons[mod.lessons.length - 1].id;
}
const publicContent = (prog, ix) => ix.mods.map((m) => ({
  id: m.id, title: m.title, ar: m.ar, track: m.track || '', ready: !!m.ready, finalN: m.ready ? quizPool(ix, m.id + 'F').n : 0,
  lessons: m.lessons.map((l) => ({
    id: l.id, title: l.title, min: l.min || 0, objectives: l.objectives || [], body: l.body || '', ar: arOf(prog, l),
    quizN: l.bank ? Math.min(QUIZ_N, l.bank.length) : 0,
    bank: (l.bank || []).map((q) => ({ key: `${l.id}.${q.id}`, q: q.q, o: q.o })),
  })),
}));

async function lmsCourse(env, uid, types) {
  return env.DB.prepare(`SELECT c.* FROM enrollments e JOIN courses c ON c.id=e.course_id
    WHERE e.user_id=? AND e.status='approved' AND c.type IN (${types.map(() => '?').join(',')}) AND c.archived=0 ORDER BY c.id DESC`).bind(uid, ...types).first();
}
async function progressOf(env, uid, cid, prog) {
  const { results } = await env.DB.prepare(`SELECT quiz, COUNT(*) attempts, MAX(score*1.0/total) best, MAX(passed) passed,
      MIN(CASE WHEN passed=1 THEN at END) passed_at FROM lms_attempts WHERE user_id=? AND course_id=? AND prog=? GROUP BY quiz`).bind(uid, cid, prog).all();
  return Object.fromEntries(results.map((r) => [r.quiz, { attempts: r.attempts, best: Math.round(100 * r.best), passed: !!r.passed, passed_at: r.passed_at }]));
}

// creates/upgrades the results table on first use (no need to re-run schema.sql)
let READY = false;
async function ensureTables(DB) {
  if (READY) return;
  await DB.batch([
    DB.prepare("CREATE TABLE IF NOT EXISTS lms_attempts ( id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, module TEXT NOT NULL, quiz TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, passed INTEGER NOT NULL DEFAULT 0, answers TEXT, at TEXT NOT NULL DEFAULT (datetime('now')) )"),
    DB.prepare('CREATE INDEX IF NOT EXISTS idx_lms_course ON lms_attempts(course_id)'),
  ]);
  const cols = await DB.prepare('PRAGMA table_info(lms_attempts)').all();
  if (!cols.results.some((c) => c.name === 'prog')) await DB.prepare("ALTER TABLE lms_attempts ADD COLUMN prog TEXT NOT NULL DEFAULT '051'").run();
  await DB.prepare('CREATE INDEX IF NOT EXISTS idx_lms_user2 ON lms_attempts(user_id, course_id, prog, quiz)').run();
  READY = true;
}

// 051 for visitors without an account: the lessons to read, without the quizzes (they open after registration)
export function lmsGuest() {
  const ix = indexOf(viewOf('051', ''));
  return { me: { name: '', emp_id: '', staff: false, guest: true }, program: { id: '051', title: PROGRAMS['051'].title, ar: PROGRAMS['051'].ar, track: '' }, brand: null,
    course: { id: 0, title: 'اطلاع' }, pass: Math.round(PASS * 100), progress: {},
    modules: publicContent('051', ix).map((m) => ({ ...m, finalN: 0, lessons: m.lessons.map((l) => ({ ...l, bank: [], quizN: 0 })) })) };
}
export async function lms(req, env, url, path, u, h) {
  const { json, err, body, isStaff, scopeOf, inScope, sqlScope, canAccess } = h; const DB = env.DB; const m = req.method; let r;
  let prog = '051', p = path;
  if ((r = path.match(/^\/(\d{3})(\/.*)$/)) && PROGRAMS[r[1]]) { prog = r[1]; p = r[2]; }
  const P = PROGRAMS[prog]; const staff = isStaff(u);
  let ok = staff; for (const t of P.types) if (!ok && (await canAccess(env, u, t))) ok = true;
  if (!ok) return err(`لست مسجلاً في دورة مفتوحة لهذه الدروس (${prog}).`, 403);
  await ensureTables(DB);

  if (p === '/course' && m === 'GET') {
    const c = await lmsCourse(env, u.id, P.types); const cid = c ? c.id : 0;
    const track = c && P.tracks !== false && P.types.length > 1 ? c.type : '';
    const ix = indexOf(viewOf(prog, track));
    return json({ me: { name: u.name, emp_id: u.emp_id, staff }, program: { id: prog, title: P.title, ar: P.ar, track },
      brand: h.brandOf ? await h.brandOf(u) : null,
      course: c ? { id: c.id, title: c.title } : { id: 0, title: staff ? 'معاينة المدرب' : 'تعلّم ذاتي' },
      pass: Math.round(PASS * 100), modules: publicContent(prog, ix), progress: await progressOf(env, u.id, cid, prog) });
  }

  if (p === '/attempt' && m === 'POST') {
    const b = await body(req); const quiz = String(b.quiz || '');
    const c = await lmsCourse(env, u.id, P.types); const cid = c ? c.id : 0;
    const ix = indexOf(viewOf(prog, c && P.tracks !== false && P.types.length > 1 ? c.type : ''));
    const pool = quizPool(ix, quiz); if (!pool) return err('اختبار غير معروف');
    if (!staff) {
      const pre = prerequisite(ix, quiz);
      if (pre && !(await DB.prepare('SELECT 1 FROM lms_attempts WHERE user_id=? AND course_id=? AND prog=? AND quiz=? AND passed=1').bind(u.id, cid, prog, pre).first()))
        return err('اجتز الاختبار السابق أولاً.', 403);
    }
    const ans = b.answers && typeof b.answers === 'object' ? b.answers : {};
    const keys = Object.keys(ans); const byKey = Object.fromEntries(pool.qs.map((q) => [q.key, q]));
    if (keys.length !== pool.n || new Set(keys).size !== keys.length || keys.some((k) => !byKey[k])) return err('أجب عن كل الأسئلة.');
    const review = keys.map((k) => { const q = byKey[k]; const pick = Number(ans[k]); const a = prog === '051' ? AR_Q[k] : q.ar; return { key: k, pick, a: q.a, ok: pick === q.a, why: q.why, whyAr: a ? a[2] : '' }; });
    const score = review.filter((x) => x.ok).length, total = pool.n, passed = score / total >= PASS - 1e-9 ? 1 : 0;
    await DB.prepare('INSERT INTO lms_attempts(user_id,course_id,prog,module,quiz,score,total,passed,answers) VALUES(?,?,?,?,?,?,?,?,?)')
      .bind(u.id, cid, prog, pool.module, quiz, score, total, passed, JSON.stringify(review.map((x) => [x.key, x.pick, x.ok ? 1 : 0]))).run();
    return json({ score, total, passed: !!passed, pct: Math.round(100 * score / total), review, progress: await progressOf(env, u.id, cid, prog) });
  }

  // ----- instructors -----
  if (!p.startsWith('/admin/')) return err('غير موجود', 404);
  if (!staff) return err('للمدربين فقط', 403);
  const scope = await scopeOf(env, u);
  if (p === '/admin/courses' && m === 'GET') {
    const { results } = await DB.prepare(`SELECT c.id,c.type,c.title,c.start_date,c.end_date,c.archived,
      (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status='approved') trainees
      FROM courses c WHERE c.type IN (${P.types.map(() => '?').join(',')}) AND ${sqlScope(scope, 'c.id')} ORDER BY c.archived, c.id DESC`).bind(...P.types).all();
    const modsFor = (track) => viewOf(prog, track).map((mm) => ({ id: mm.id, title: mm.title, ar: mm.ar, ready: !!mm.ready, lessons: mm.lessons.map((l) => ({ id: l.id, title: l.title })) }));
    return json({ program: { id: prog, title: P.title, ar: P.ar }, courses: results.map((c) => ({ ...c, modules: modsFor(P.tracks !== false && P.types.length > 1 ? c.type : '') })) });
  }
  if ((r = p.match(/^\/admin\/report\/(\d+)$/)) && m === 'GET') {
    const cid = +r[1]; if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    const t = await DB.prepare(`SELECT u.id,u.name,u.emp_id FROM enrollments e JOIN users u ON u.id=e.user_id
      WHERE e.course_id=? AND e.status='approved' ORDER BY u.name`).bind(cid).all();
    const a = await DB.prepare(`SELECT user_id, quiz, COUNT(*) attempts, MAX(score*1.0/total) best, MAX(passed) passed,
        (SELECT a2.score*100/a2.total FROM lms_attempts a2 WHERE a2.user_id=a.user_id AND a2.course_id=a.course_id AND a2.prog=a.prog AND a2.quiz=a.quiz ORDER BY a2.id LIMIT 1) first
      FROM lms_attempts a WHERE course_id=? AND prog=? GROUP BY user_id, quiz`).bind(cid, prog).all();
    return json({ trainees: t.results, results: a.results.map((x) => ({ ...x, best: Math.round(100 * x.best) })) });
  }
  return err('غير موجود', 404);
}

// summary for the trainee record in the instructor dashboard
export async function lmsSummary(env, uid) {
  try {
    await ensureTables(env.DB);
    const { results } = await env.DB.prepare(`SELECT a.course_id, c.title course_title, a.prog, a.quiz, COUNT(*) attempts, MAX(a.score*1.0/a.total) best, MAX(a.passed) passed
      FROM lms_attempts a LEFT JOIN courses c ON c.id=a.course_id WHERE a.user_id=? GROUP BY a.course_id, a.prog, a.quiz ORDER BY a.course_id, a.prog, a.quiz`).bind(uid).all();
    return results.map((x) => ({ ...x, quiz: `${x.prog} ${x.quiz}`, best: Math.round(100 * x.best) }));
  } catch { return []; }
}
