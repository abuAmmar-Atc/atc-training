// OJTI Refresher: pre-course test, written test (timed, one attempt, graded on the server), Form R1 and Form R2.
import { OJTIR_PUBLIC as PUB, OJTIR_KEYS as KEYS, WRITTEN_MINUTES, WRITTEN_PASS, GRACE_MINUTES, OJTIR_EXERCISES as EX } from './ojtir-tests-data.js';

let ready = false;
async function ensure(DB) {
  if (ready) return;
  await DB.prepare(`CREATE TABLE IF NOT EXISTS ojtir_records (
    user_id INTEGER NOT NULL, course_id INTEGER NOT NULL, kind TEXT NOT NULL,
    data TEXT, score INTEGER, total INTEGER, started_at TEXT, submitted_at TEXT,
    invigilator TEXT, by_user INTEGER, updated_at TEXT,
    PRIMARY KEY (user_id, course_id, kind))`).run();
  ready = true;
}
const now = () => new Date().toISOString();
const parse = (s, d) => { try { return s ? JSON.parse(s) : d; } catch { return d; } };
const str = (v, n) => String(v ?? '').slice(0, n);
const minutesSince = (iso) => (Date.now() - Date.parse(iso)) / 60000;

async function rec(DB, uid, cid, kind) {
  return DB.prepare('SELECT * FROM ojtir_records WHERE user_id=? AND course_id=? AND kind=?').bind(uid, cid, kind).first();
}
async function put(DB, uid, cid, kind, f) {
  await DB.prepare(`INSERT INTO ojtir_records (user_id,course_id,kind,data,score,total,started_at,submitted_at,invigilator,by_user,updated_at)
    VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)
    ON CONFLICT (user_id,course_id,kind) DO UPDATE SET data=?4, score=?5, total=?6, started_at=?7, submitted_at=?8, invigilator=?9, by_user=?10, updated_at=?11`)
    .bind(uid, cid, kind, f.data == null ? null : JSON.stringify(f.data), f.score ?? null, f.total ?? null, f.started_at ?? null, f.submitted_at ?? null, f.invigilator ?? null, f.by_user ?? null, now()).run();
}

function gradePre(ans) {
  const a = (Array.isArray(ans) ? ans : []).slice(0, 20).map((x) => (x === 'T' || x === 'F' ? x : ''));
  let score = 0; for (let i = 0; i < 20; i++) if (a[i] === KEYS.pre[i]) score++;
  return { a, score };
}
function gradeWritten(ans) {
  const a = (Array.isArray(ans) ? ans : []).slice(0, 40).map((x) => ('ABCD'.includes(x) && x ? x : ''));
  let score = 0; for (let i = 0; i < 40; i++) if (a[i] === KEYS.written[i]) score++;
  return { a, score };
}
// R1 and R2 are kept as the fields the forms define, trimmed
function cleanR1(d) {
  d = d || {};
  return {
    unit: str(d.unit, 80), since: str(d.since, 20), last: str(d.last, 20), wants: str(d.wants, 600), manager: str(d.manager, 80),
    self: (Array.isArray(d.self) ? d.self : []).slice(0, 9).map((x) => ({ g: [1, 2, 3, 4].includes(+x?.g) ? +x.g : null, ex: str(x?.ex, 400) })),
    log: (Array.isArray(d.log) ? d.log : []).slice(0, 10).map((x) => ({ date: str(x?.date, 20), pos: str(x?.pos, 40), phase: str(x?.phase, 20), hours: str(x?.hours, 10), l34: str(x?.l34, 120) })),
  };
}
function cleanR2(d) {
  d = d || {};
  const grades = (Array.isArray(d.grades) ? d.grades : []).slice(0, 9).map((x) => ({ g: [1, 2, 3, 4].includes(+x?.g) ? +x.g : null, ev: str(x?.ev, 600) }));
  const out = {
    scenario: PUB.scenarios.includes(d.scenario) ? d.scenario : '', date: str(d.date, 20), assessor: str(d.assessor, 80),
    brief: (Array.isArray(d.brief) ? d.brief : []).slice(0, 5).map(Boolean), grades,
    events: (Array.isArray(d.events) ? d.events : []).slice(0, 8).map((x) => ({ t: str(x?.t, 8), ev: str(x?.ev, 200), used: str(x?.used, 4), exp: str(x?.exp, 4), ok: str(x?.ok, 8) })),
    safety: !!d.safety, notes: str(d.notes, 1200),
  };
  const complete = grades.length === 9 && grades.every((x) => x.g);
  out.result = !complete ? 'incomplete' : !out.safety && grades.every((x) => x.g >= 3) ? 'competent' : 'not_yet';
  out.below = grades.map((x, i) => (x.g && x.g < 3 ? PUB.comp[i] : null)).filter(Boolean);
  return out;
}
// the order the questions are shown to one participant (fixed for that participant, different between participants)
function order(uid) {
  const o = [...Array(PUB.written.length).keys()]; let x = (Math.imul(Number(uid) ^ 0x5bd1e995, 0x9e3779b1) >>> 0) || 1;
  for (let k = 0; k < 12; k++) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; }
  for (let i = o.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}
function writtenView(r) {
  if (!r) return { status: 'not_started', minutes: WRITTEN_MINUTES, pass: WRITTEN_PASS };
  const d = parse(r.data, {});
  if (!r.submitted_at) {
    const left = Math.max(0, WRITTEN_MINUTES * 60 - (Date.now() - Date.parse(r.started_at)) / 1000);
    return { status: 'started', started_at: r.started_at, seconds_left: Math.round(left), invigilator: r.invigilator, answers: d.answers || [], questions: PUB.written, order: order(r.user_id), minutes: WRITTEN_MINUTES, pass: WRITTEN_PASS };
  }
  return { status: 'submitted', started_at: r.started_at, submitted_at: r.submitted_at, score: r.score, total: r.total, passed: r.score >= WRITTEN_PASS, late: !!d.late, pass: WRITTEN_PASS };
}

// written exercises: kept as record kind 'ex:<id>', data = { fields, status: draft|submitted|revise|accepted, comment, history }
const exDef = (id) => EX.find((e) => e.id === id);
function cleanEx(def, f) {
  f = f || {}; const out = {};
  for (const x of def.fields) {
    const v = f[x.k];
    if (x.t === 'grades') out[x.k] = (Array.isArray(v) ? v : []).slice(0, 9).map((g) => ([1, 2, 3, 4].includes(+g) ? +g : null));
    else if (x.t === 'select') out[x.k] = x.opts.includes(v) ? v : '';
    else if (x.t === 'comp') out[x.k] = PUB.comp.includes(v) ? v : '';
    else out[x.k] = str(v, x.t === 'area' ? 2000 : 200);
  }
  return out;
}
const missing = (def, f) => def.fields.filter((x) => x.req && !String(f[x.k] ?? '').trim()).map((x) => x.label);
function exView(recs) {
  return EX.map((e) => { const r = recs.find((q) => q.kind === 'ex:' + e.id); const d = r ? parse(r.data, {}) : null;
    return { id: e.id, status: d ? d.status : 'new', fields: d ? d.fields : {}, comment: d ? d.comment || '' : '', submitted_at: d ? d.submitted_at || null : null, reviewed_at: d ? d.reviewed_at || null : null, updated_at: r ? r.updated_at : null }; });
}
async function exRecs(DB, uid, cid) {
  return (await DB.prepare("SELECT * FROM ojtir_records WHERE user_id=? AND course_id=? AND kind LIKE 'ex:%'").bind(uid, cid).all()).results;
}

export async function ojtirTests(req, env, url, p, u, h) {
  const { json, err, body, isStaff, scopeOf, inScope, sqlScope, ojtirCourse } = h;
  const DB = env.DB; const m = req.method; await ensure(DB);

  // ---------- participant ----------
  if (!p.startsWith('/admin/')) {
    const c = await ojtirCourse(env, u.id);
    // instructors see the page as a participant does, with the correct answers, and nothing is saved
    if (!c && isStaff(u)) {
      if (p !== '/state' || m !== 'GET') return err('Instructor preview: nothing is saved.');
      return json({ preview: true, me: { name: u.name, staff_no: u.emp_id, course: 'Instructor preview' }, comp: PUB.comp, look: PUB.look, grades: PUB.grades,
        pre: { statements: PUB.pre, key: KEYS.pre },
        written: { status: 'preview', questions: PUB.written, key: KEYS.written, minutes: WRITTEN_MINUTES, pass: WRITTEN_PASS },
        r1: null, r2: null, exdefs: EX, ex: exView([]) });
    }
    if (!c) return err('You are not registered in an open OJTI Refresher course.', 403);
    const cid = c.id;
    if (p === '/state' && m === 'GET') {
      const [pre, wr, r1, r2] = await Promise.all(['pre', 'written', 'r1', 'r2'].map((k) => rec(DB, u.id, cid, k)));
      const pd = pre ? parse(pre.data, {}) : null;
      const r2d = r2 ? parse(r2.data, {}) : null;
      return json({
        me: { name: u.name, staff_no: u.emp_id, course: c.title }, comp: PUB.comp, look: PUB.look, grades: PUB.grades,
        pre: pre ? { submitted_at: pre.submitted_at, score: pre.score, total: 20, answers: pd.answers, key: KEYS.pre, statements: PUB.pre } : { statements: PUB.pre },
        written: writtenView(wr),
        r1: r1 ? { data: parse(r1.data, {}), updated_at: r1.updated_at } : null,
        r2: r2d && r2d.result !== 'incomplete' ? { data: r2d, updated_at: r2.updated_at, seen: !!r2d.seen } : null,
        exdefs: EX, ex: exView(await exRecs(DB, u.id, cid)),
      });
    }
    if (p === '/pre' && m === 'POST') {
      if (await rec(DB, u.id, cid, 'pre')) return err('The pre-course test has already been sent.');
      const b = await body(req); const { a, score } = gradePre(b.answers);
      if (a.filter(Boolean).length < 20) return err('Answer all 20 statements first.');
      await put(DB, u.id, cid, 'pre', { data: { answers: a }, score, total: 20, submitted_at: now() });
      return json({ ok: true, score, total: 20 });
    }
    if (p === '/written/start' && m === 'POST') {
      const r = await rec(DB, u.id, cid, 'written');
      if (r) return json({ ok: true, written: writtenView(r) });
      // sat online from the participant's own place, without an invigilator: the participant confirms the pledge instead
      const b = await body(req);
      if (!b.pledge) return err('Tick the pledge to start.');
      const inv = str(b.invigilator, 80).trim() || null;
      await put(DB, u.id, cid, 'written', { data: { answers: [], pledge: now() }, started_at: now(), invigilator: inv });
      return json({ ok: true, written: writtenView(await rec(DB, u.id, cid, 'written')) });
    }
    if ((p === '/written/save' || p === '/written/submit') && m === 'POST') {
      const r = await rec(DB, u.id, cid, 'written');
      if (!r) return err('Start the test first.');
      if (r.submitted_at) return err('The written test has already been sent.');
      const b = await body(req); const { a, score } = gradeWritten(b.answers);
      const over = minutesSince(r.started_at) > WRITTEN_MINUTES + GRACE_MINUTES;
      if (p === '/written/save' && !over) {
        await put(DB, u.id, cid, 'written', { data: { answers: a }, started_at: r.started_at, invigilator: r.invigilator });
        return json({ ok: true });
      }
      // submitted, or time is over: the saved answers are graded as they stand
      const late = over && p === '/written/submit';
      const use = over ? gradeWritten(parse(r.data, {}).answers) : { a, score };
      await put(DB, u.id, cid, 'written', { data: { answers: use.a, late }, score: use.score, total: 40, started_at: r.started_at, submitted_at: now(), invigilator: r.invigilator });
      return json({ ok: true, written: writtenView(await rec(DB, u.id, cid, 'written')) });
    }
    if (p === '/r1' && m === 'POST') {
      const b = await body(req);
      await put(DB, u.id, cid, 'r1', { data: cleanR1(b.data), submitted_at: now() });
      return json({ ok: true });
    }
    // written exercises: save a draft as you type; send when done; after "revise" the participant edits and sends again
    if ((p === '/ex/save' || p === '/ex/submit') && m === 'POST') {
      const b = await body(req); const def = exDef(String(b.id || '')); if (!def) return err('Unknown exercise.');
      const r = await rec(DB, u.id, cid, 'ex:' + def.id); const d = r ? parse(r.data, {}) : { status: 'draft' };
      if (d.status === 'accepted') return err('This exercise has been accepted by your instructor.');
      if (d.status === 'submitted' && p === '/ex/save') return err('Sent: waiting for your instructor.');
      const fields = cleanEx(def, b.fields);
      if (p === '/ex/submit') {
        const miss = missing(def, fields); if (miss.length) return err('Fill in: ' + miss.join(', ') + '.');
        const hist = (d.history || []).slice(-9); if (d.status === 'revise') hist.push({ at: d.reviewed_at, comment: d.comment, fields: d.fields });
        await put(DB, u.id, cid, 'ex:' + def.id, { data: { fields, status: 'submitted', comment: d.comment || '', submitted_at: now(), history: hist }, submitted_at: now() });
      } else {
        await put(DB, u.id, cid, 'ex:' + def.id, { data: { ...d, fields, status: d.status === 'revise' ? 'revise' : 'draft' } });
      }
      return json({ ok: true, ex: exView(await exRecs(DB, u.id, cid)) });
    }
    if (p === '/r2/seen' && m === 'POST') {
      const r = await rec(DB, u.id, cid, 'r2'); if (!r) return err('No assessment yet.');
      const d = parse(r.data, {}); d.seen = now();
      await put(DB, u.id, cid, 'r2', { data: d, by_user: r.by_user, submitted_at: r.submitted_at });
      return json({ ok: true });
    }
    return err('Not found', 404);
  }

  // ---------- instructors ----------
  if (!isStaff(u)) return err('Instructors only', 403);
  const scope = await scopeOf(env, u); let r;
  if (p === '/admin/meta' && m === 'GET') {
    const { results } = await DB.prepare(`SELECT id, title, archived FROM courses WHERE type='OJTIR' AND ${sqlScope(scope, 'id')} ORDER BY archived, id DESC`).all();
    return json({ courses: results, comp: PUB.comp, look: PUB.look, grades: PUB.grades, scenarios: PUB.scenarios, written: PUB.written, key: KEYS.written, pass: WRITTEN_PASS, exdefs: EX });
  }
  if ((r = p.match(/^\/admin\/course\/(\d+)$/)) && m === 'GET') {
    const cid = +r[1]; if (!inScope(scope, cid)) return err('Not your course', 403);
    const t = await DB.prepare(`SELECT u.id, u.name, u.emp_id AS staff_no, e.info FROM enrollments e JOIN users u ON u.id=e.user_id
      WHERE e.course_id=? AND e.status='approved' ORDER BY u.name`).bind(cid).all();
    const recs = (await DB.prepare('SELECT * FROM ojtir_records WHERE course_id=?').bind(cid).all()).results;
    const rows = t.results.map((x) => {
      const mine = (k) => recs.find((q) => q.user_id === x.id && q.kind === k);
      const pre = mine('pre'), wr = mine('written'), r1 = mine('r1'), r2 = mine('r2');
      const wd = wr ? parse(wr.data, {}) : {};
      const r2d = r2 ? parse(r2.data, {}) : null;
      const inf = parse(x.info, {}) || {}; delete x.info;
      return { ...x, rating: Array.isArray(inf.rating) ? inf.rating : [],
        pre: pre ? pre.score : null,
        written: wr ? { status: wr.submitted_at ? 'submitted' : 'started', score: wr.score, passed: wr.score >= WRITTEN_PASS, late: !!wd.late, invigilator: wr.invigilator, started_at: wr.started_at, submitted_at: wr.submitted_at,
          minutes: wr.submitted_at ? Math.round(minutesSince(wr.started_at) - minutesSince(wr.submitted_at)) : null } : null,
        r1: !!r1, r2: r2d ? { result: r2d.result, scenario: r2d.scenario, seen: !!r2d.seen } : null,
        ex: exView(recs.filter((q) => q.user_id === x.id)).map((e) => ({ id: e.id, status: e.status })),
        final: wr && wr.submitted_at && r2d && r2d.result !== 'incomplete' ? (wr.score >= WRITTEN_PASS && r2d.result === 'competent' ? 'pass' : 'not_yet') : null };
    });
    return json({ rows });
  }
  if ((r = p.match(/^\/admin\/person\/(\d+)\/(\d+)$/)) && m === 'GET') {
    const cid = +r[1], uid = +r[2]; if (!inScope(scope, cid)) return err('Not your course', 403);
    const [pre, wr, r1, r2] = await Promise.all(['pre', 'written', 'r1', 'r2'].map((k) => rec(DB, uid, cid, k)));
    const who = await DB.prepare('SELECT id, name, emp_id AS staff_no FROM users WHERE id=?').bind(uid).first();
    return json({ who, pre: pre ? { score: pre.score, answers: parse(pre.data, {}).answers } : null,
      written: wr ? { ...writtenView(wr), answers: parse(wr.data, {}).answers, questions: undefined } : null,
      r1: r1 ? parse(r1.data, {}) : null, r2: r2 ? parse(r2.data, {}) : null, ex: exView(await exRecs(DB, uid, cid)) });
  }
  if (p === '/admin/r2' && m === 'POST') {
    const b = await body(req); const cid = +b.course_id, uid = +b.user_id;
    if (!inScope(scope, cid)) return err('Not your course', 403);
    const en = await DB.prepare("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=? AND status='approved'").bind(uid, cid).first();
    if (!en) return err('This participant is not in the course.');
    const d = cleanR2(b.data); if (!d.assessor) d.assessor = u.name;
    await put(DB, uid, cid, 'r2', { data: d, by_user: u.id, submitted_at: now() });
    return json({ ok: true, result: d.result, below: d.below });
  }
  // the instructor accepts a written exercise or returns it for revision, with a comment
  if (p === '/admin/ex' && m === 'POST') {
    const b = await body(req); const cid = +b.course_id, uid = +b.user_id; const def = exDef(String(b.id || ''));
    if (!inScope(scope, cid)) return err('Not your course', 403);
    if (!def) return err('Unknown exercise.');
    if (!['accepted', 'revise'].includes(b.status)) return err('Choose accept or revise.');
    const r0 = await rec(DB, uid, cid, 'ex:' + def.id); if (!r0) return err('Nothing sent yet.');
    const d = parse(r0.data, {});
    if (b.status === 'revise' && !str(b.comment, 1500).trim()) return err('Write what to revise.');
    d.status = b.status; d.comment = str(b.comment, 1500); d.reviewed_at = now(); d.reviewed_by = u.name;
    await put(DB, uid, cid, 'ex:' + def.id, { data: d, by_user: u.id, submitted_at: r0.submitted_at });
    return json({ ok: true });
  }
  if (p === '/admin/reset' && m === 'POST') {
    const b = await body(req); const cid = +b.course_id, uid = +b.user_id, kind = String(b.kind || '');
    if (!inScope(scope, cid)) return err('Not your course', 403);
    if (!['pre', 'written'].includes(kind)) return err('Only a test can be reopened.');
    await DB.prepare('DELETE FROM ojtir_records WHERE user_id=? AND course_id=? AND kind=?').bind(uid, cid, kind).run();
    return json({ ok: true });
  }
  return err('Not found', 404);
}
