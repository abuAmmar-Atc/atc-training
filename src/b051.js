// 051 foundation (basic training lessons + in-page tests) — API under /api/lms/
// Lessons and questions come from b051-content.js; answers never leave the server before an attempt is graded.
import { MODULES, PASS, QUIZ_N, FINAL_N } from './b051-content.js';
import { AR_LESSONS, AR_TITLES, AR_Q } from './b051-ar.js';

export const LMS_TYPE = 'BASIC';
const ALL_LESSONS = MODULES.flatMap((m) => m.lessons.map((l, i) => ({ ...l, module: m.id, idx: i })));
const lessonById = Object.fromEntries(ALL_LESSONS.map((l) => [l.id, l]));
const modById = Object.fromEntries(MODULES.map((m) => [m.id, m]));

// quiz ids: a lesson id (M1L2) or a module test (M1F)
function quizPool(quiz) {
  if (lessonById[quiz]) { const l = lessonById[quiz]; return l.bank ? { n: Math.min(QUIZ_N, l.bank.length), qs: l.bank.map((q) => ({ ...q, key: `${l.id}.${q.id}` })), module: l.module } : null; }
  const m = /^(M\d+)F$/.exec(quiz); const mod = m && modById[m[1]];
  if (!mod || !mod.ready) return null;
  const qs = mod.lessons.flatMap((l) => (l.bank || []).map((q) => ({ ...q, key: `${l.id}.${q.id}` })));
  return { n: Math.min(FINAL_N, qs.length), qs, module: mod.id };
}
// what must be passed before this quiz can be taken
function prerequisite(quiz) {
  const l = lessonById[quiz];
  if (l) {
    if (l.idx > 0) return MODULES.find((m) => m.id === l.module).lessons[l.idx - 1].id;
    const mi = MODULES.findIndex((m) => m.id === l.module);
    return mi > 0 ? MODULES[mi - 1].id + 'F' : null;
  }
  const mod = modById[quiz.slice(0, -1)];
  return mod.lessons[mod.lessons.length - 1].id;
}

const publicContent = () => MODULES.map((m) => ({
  id: m.id, title: m.title, ar: m.ar, ready: !!m.ready, finalN: m.ready ? quizPool(m.id + 'F').n : 0,
  lessons: m.lessons.map((l) => ({
    id: l.id, title: l.title, min: l.min || 0, objectives: l.objectives || [], body: l.body || '',
    ar: AR_LESSONS[l.id] || { title: AR_TITLES[l.id] || l.title, objectives: [], body: '' },
    quizN: l.bank ? Math.min(QUIZ_N, l.bank.length) : 0,
    bank: (l.bank || []).map((q) => { const k = `${l.id}.${q.id}`, a = AR_Q[k]; return { key: k, q: q.q, o: q.o, qa: a ? a[0] : '', oa: a ? a[1] : [] }; }),
  })),
}));

async function lmsCourse(env, uid) {
  return env.DB.prepare(`SELECT c.* FROM enrollments e JOIN courses c ON c.id=e.course_id
    WHERE e.user_id=? AND e.status='approved' AND c.type=? AND c.archived=0 ORDER BY c.id DESC`).bind(uid, LMS_TYPE).first();
}
async function progressOf(env, uid, cid) {
  const { results } = await env.DB.prepare(`SELECT quiz, COUNT(*) attempts, MAX(score*1.0/total) best, MAX(passed) passed,
      MIN(CASE WHEN passed=1 THEN at END) passed_at FROM lms_attempts WHERE user_id=? AND course_id=? GROUP BY quiz`).bind(uid, cid).all();
  return Object.fromEntries(results.map((r) => [r.quiz, { attempts: r.attempts, best: Math.round(100 * r.best), passed: !!r.passed, passed_at: r.passed_at }]));
}

// creates the results table on first use, so the page works even before schema.sql is re-run
let READY = false;
async function ensureTables(DB) {
  if (READY) return;
  await DB.batch([
    DB.prepare("CREATE TABLE IF NOT EXISTS lms_attempts ( id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, module TEXT NOT NULL, quiz TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, passed INTEGER NOT NULL DEFAULT 0, answers TEXT, at TEXT NOT NULL DEFAULT (datetime('now')) )"),
    DB.prepare('CREATE INDEX IF NOT EXISTS idx_lms_user ON lms_attempts(user_id, course_id, quiz)'),
    DB.prepare('CREATE INDEX IF NOT EXISTS idx_lms_course ON lms_attempts(course_id)'),
  ]);
  READY = true;
}

export async function lms(req, env, url, p, u, h) {
  const { json, err, body, isStaff, scopeOf, inScope, sqlScope } = h; const DB = env.DB; const m = req.method; let r;
  await ensureTables(DB);
  const staff = isStaff(u);

  if (p === '/course' && m === 'GET') {
    const c = await lmsCourse(env, u.id);
    if (!c && !staff) return err('لست مسجلاً في دورة 051 مفتوحة.', 403);
    const cid = c ? c.id : 0;
    return json({ me: { name: u.name, emp_id: u.emp_id, staff }, course: c ? { id: c.id, title: c.title } : { id: 0, title: 'معاينة المدرب' },
      pass: Math.round(PASS * 100), modules: publicContent(), progress: await progressOf(env, u.id, cid) });
  }

  if (p === '/attempt' && m === 'POST') {
    const b = await body(req); const quiz = String(b.quiz || '');
    const pool = quizPool(quiz); if (!pool) return err('اختبار غير معروف');
    const c = await lmsCourse(env, u.id);
    if (!c && !staff) return err('لست مسجلاً في دورة 051 مفتوحة.', 403);
    const cid = c ? c.id : 0;
    if (!staff) {
      const pre = prerequisite(quiz);
      if (pre && !(await DB.prepare('SELECT 1 FROM lms_attempts WHERE user_id=? AND course_id=? AND quiz=? AND passed=1').bind(u.id, cid, pre).first()))
        return err('اجتز الاختبار السابق أولاً.', 403);
    }
    const ans = b.answers && typeof b.answers === 'object' ? b.answers : {};
    const keys = Object.keys(ans); const byKey = Object.fromEntries(pool.qs.map((q) => [q.key, q]));
    if (keys.length !== pool.n || new Set(keys).size !== keys.length || keys.some((k) => !byKey[k])) return err('أجب عن كل الأسئلة.');
    const review = keys.map((k) => { const q = byKey[k]; const pick = Number(ans[k]); return { key: k, pick, a: q.a, ok: pick === q.a, why: q.why, whyAr: AR_Q[k] ? AR_Q[k][2] : '' }; });
    const score = review.filter((x) => x.ok).length, total = pool.n, passed = score / total >= PASS - 1e-9 ? 1 : 0;
    await DB.prepare('INSERT INTO lms_attempts(user_id,course_id,module,quiz,score,total,passed,answers) VALUES(?,?,?,?,?,?,?,?)')
      .bind(u.id, cid, pool.module, quiz, score, total, passed, JSON.stringify(review.map((x) => [x.key, x.pick, x.ok ? 1 : 0]))).run();
    return json({ score, total, passed: !!passed, pct: Math.round(100 * score / total), review, progress: await progressOf(env, u.id, cid) });
  }

  // ----- instructors -----
  if (!p.startsWith('/admin/')) return err('غير موجود', 404);
  if (!staff) return err('للمدربين فقط', 403);
  const scope = await scopeOf(env, u);
  if (p === '/admin/courses' && m === 'GET') {
    const { results } = await DB.prepare(`SELECT c.id,c.title,c.start_date,c.end_date,c.archived,
      (SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id AND e.status='approved') trainees
      FROM courses c WHERE c.type=? AND ${sqlScope(scope, 'c.id')} ORDER BY c.archived, c.id DESC`).bind(LMS_TYPE).all();
    return json({ courses: results, modules: MODULES.map((mm) => ({ id: mm.id, title: mm.title, ar: mm.ar, ready: !!mm.ready, lessons: mm.lessons.map((l) => ({ id: l.id, title: l.title })) })) });
  }
  if ((r = p.match(/^\/admin\/report\/(\d+)$/)) && m === 'GET') {
    const cid = +r[1]; if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    const t = await DB.prepare(`SELECT u.id,u.name,u.emp_id FROM enrollments e JOIN users u ON u.id=e.user_id
      WHERE e.course_id=? AND e.status='approved' ORDER BY u.name`).bind(cid).all();
    const a = await DB.prepare(`SELECT user_id, quiz, COUNT(*) attempts, MAX(score*1.0/total) best, MAX(passed) passed,
        (SELECT a2.score*100/a2.total FROM lms_attempts a2 WHERE a2.user_id=a.user_id AND a2.course_id=a.course_id AND a2.quiz=a.quiz ORDER BY a2.id LIMIT 1) first
      FROM lms_attempts a WHERE course_id=? GROUP BY user_id, quiz`).bind(cid).all();
    return json({ trainees: t.results, results: a.results.map((x) => ({ ...x, best: Math.round(100 * x.best) })) });
  }
  if ((r = p.match(/^\/admin\/attempts\/(\d+)$/)) && m === 'GET') {
    const uid = +r[1]; const cid = +(url.searchParams.get('course') || 0);
    if (!inScope(scope, cid)) return err('ليست من دوراتك', 403);
    const { results } = await DB.prepare('SELECT quiz,score,total,passed,answers,at FROM lms_attempts WHERE user_id=? AND course_id=? ORDER BY id').bind(uid, cid).all();
    return json({ attempts: results });
  }
  return err('غير موجود', 404);
}

// summary for the trainee record in the instructor dashboard
export async function lmsSummary(env, uid) {
  try {
  const { results } = await env.DB.prepare(`SELECT a.course_id, c.title course_title, a.quiz, COUNT(*) attempts, MAX(a.score*1.0/a.total) best, MAX(a.passed) passed
    FROM lms_attempts a LEFT JOIN courses c ON c.id=a.course_id WHERE a.user_id=? GROUP BY a.course_id, a.quiz ORDER BY a.course_id, a.quiz`).bind(uid).all();
  return results.map((x) => ({ ...x, best: Math.round(100 * x.best) }));
  } catch { return []; } // table not created yet (schema.sql not re-run)
}
