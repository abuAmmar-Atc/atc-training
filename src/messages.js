// Messages inside the portal: between instructors and trainees, and with the portal administration.
// Three kinds:
//   message  — a conversation; everyone in it can reply
//   assign   — an instructor refers trainees to an exercise or page, with a link and an optional due date; each trainee marks it done
//   alert    — an important notice shown as a banner until each recipient confirms they have read it
// Instructors also keep private notes on a trainee (visible to staff only).
// Who can write to whom:
//   staff    — trainees of their own courses (one, or a whole course), other staff, the administration
//   trainee  — the instructors of his approved courses, or the portal administration (chief instructors); never another trainee

let ready = false;
async function ensure(DB) {
  if (ready) return;
  await DB.batch([
    DB.prepare(`CREATE TABLE IF NOT EXISTS msg_threads(id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL DEFAULT 'message',
      subject TEXT NOT NULL, course_id INTEGER, created_by INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')), due_at TEXT, link TEXT, link_label TEXT, target TEXT)`),
    DB.prepare(`CREATE TABLE IF NOT EXISTS msg_members(thread_id INTEGER NOT NULL, user_id INTEGER NOT NULL, role TEXT NOT NULL DEFAULT 'to',
      last_read TEXT, done_at TEXT, ack_at TEXT, PRIMARY KEY(thread_id, user_id))`),
    DB.prepare('CREATE INDEX IF NOT EXISTS msg_members_user ON msg_members(user_id)'),
    DB.prepare(`CREATE TABLE IF NOT EXISTS msg_posts(id INTEGER PRIMARY KEY AUTOINCREMENT, thread_id INTEGER NOT NULL, user_id INTEGER NOT NULL,
      body TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    DB.prepare('CREATE INDEX IF NOT EXISTS msg_posts_thread ON msg_posts(thread_id)'),
    DB.prepare(`CREATE TABLE IF NOT EXISTS staff_notes(id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, course_id INTEGER,
      author_id INTEGER NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')))`),
    DB.prepare('CREATE INDEX IF NOT EXISTS staff_notes_user ON staff_notes(user_id)'),
  ]);
  ready = true;
}

const KINDS = ['message', 'assign', 'alert'];
const str = (v, n) => String(v ?? '').replace(/\r/g, '').trim().slice(0, n);
const now = () => new Date().toISOString().replace('T', ' ').slice(0, 19);
const isStaff = (u) => u && (u.role === 'instructor' || u.role === 'chief');

// links an instructor can refer trainees to, by course type (the portal's own pages only)
function linkChoices(type, path) {
  const base = path ? `/${path}/` : '/#/home';
  const list = [{ link: base, label: 'Course page' }];
  if (type === 'OJTIR') {
    const t = '/ojti-refresher/tests.html#';
    list.push(
      { link: t + 'pre', label: 'Pre-course test' }, { link: t + 'r1', label: 'Form R1' },
      { link: t + 'ex/report1', label: 'Written exercise 1 · Progress report' }, { link: t + 'ex/plan', label: 'Written exercise 2 · Session plan' },
      { link: t + 'ex/remedial', label: 'Written exercise 3 · Remedial plan (R3)' }, { link: t + 'ex/report2', label: 'Written exercise 4 · Report on my own run' },
      { link: t + 'ex/r4', label: 'Written exercise 5 · Development plan (R4)' }, { link: t + 'written', label: 'Written test' },
      { link: '/ojti-refresher/levels.html', label: 'Intervention levels 0–4' }, { link: '/ojti/', label: 'Classroom Radar' });
  }
  return list;
}
const safeLink = (l) => (typeof l === 'string' && /^\/(?!\/)[\w\-./#?=&%]*$/.test(l) ? l.slice(0, 200) : null);

async function scopeCourses(DB, u, scopeOf, env) {
  const scope = await scopeOf(env, u);
  const { results } = await DB.prepare(`SELECT id,title,type,join_code FROM courses WHERE archived=0 ${scope === null ? '' : scope.length ? `AND id IN (${scope.map(Number).join(',')})` : 'AND 0'} ORDER BY id DESC`).all();
  return results;
}

// everyone this user may write to, as targets: course:<id>, user:<id>, staff:<course id> (its instructors), admin
async function recipients(env, u, d) {
  const DB = env.DB;
  if (isStaff(u)) {
    const courses = await scopeCourses(DB, u, d.scopeOf, env);
    const ids = courses.map((c) => c.id);
    const trainees = ids.length ? (await DB.prepare(`SELECT u.id,u.name,u.emp_id,e.course_id FROM enrollments e JOIN users u ON u.id=e.user_id
      WHERE e.status='approved' AND u.status IN ('active','invited') AND e.course_id IN (${ids.join(',')}) ORDER BY u.name`).all()).results : [];
    const staff = (await DB.prepare("SELECT id,name,role FROM users WHERE role IN ('instructor','chief') AND status='active' AND id<>? ORDER BY role DESC, name").bind(u.id).all()).results;
    return {
      courses: courses.map((c) => ({ id: c.id, title: c.title, type: c.type, links: linkChoices(c.type, d.types[c.type] && d.types[c.type].path),
        trainees: trainees.filter((t) => t.course_id === c.id).map((t) => ({ id: t.id, name: t.name })) })),
      staff: staff.map((s) => ({ id: s.id, name: s.name, chief: s.role === 'chief' })),
      kinds: KINDS,
    };
  }
  const { results } = await DB.prepare(`SELECT c.id,c.title,c.type FROM enrollments e JOIN courses c ON c.id=e.course_id
    WHERE e.user_id=? AND e.status='approved' AND c.archived=0 ORDER BY c.id DESC`).bind(u.id).all();
  const out = [];
  for (const c of results) {
    const ins = (await DB.prepare("SELECT x.id,x.name FROM course_instructors ci JOIN users x ON x.id=ci.user_id WHERE ci.course_id=? AND x.status='active'").bind(c.id).all()).results;
    out.push({ id: c.id, title: c.title, instructors: ins });
  }
  return { mycourses: out, kinds: ['message', 'alert'] };
}

// resolve a target to user ids, checking this user may write to it
async function resolve(env, u, target, d) {
  const DB = env.DB; const [t, v] = String(target || '').split(':'); const id = Number(v);
  const chiefs = async () => (await DB.prepare("SELECT id FROM users WHERE role='chief' AND status='active'").all()).results.map((r) => r.id);
  if (t === 'admin') return { ids: await chiefs(), course_id: null, label: 'إدارة البوابة' };
  if (isStaff(u)) {
    const scope = await d.scopeOf(env, u);
    if (t === 'course') {
      if (!d.inScope(scope, id)) return { error: 'Not your course' };
      const ids = (await DB.prepare("SELECT e.user_id id FROM enrollments e JOIN users u ON u.id=e.user_id WHERE e.course_id=? AND e.status='approved' AND u.status IN ('active','invited')").bind(id).all()).results.map((r) => r.id);
      const c = await DB.prepare('SELECT title FROM courses WHERE id=?').bind(id).first();
      return { ids, course_id: id, label: 'كل متدربي الدورة · ' + (c ? c.title : '') };
    }
    if (t === 'user') {
      const x = await DB.prepare('SELECT id,name,role FROM users WHERE id=?').bind(id).first(); if (!x) return { error: 'Unknown recipient' };
      if (x.role === 'trainee') {
        const e = await DB.prepare(`SELECT course_id FROM enrollments WHERE user_id=? AND status='approved' ${scope === null ? '' : scope.length ? `AND course_id IN (${scope.map(Number).join(',')})` : 'AND 0'} ORDER BY course_id DESC`).bind(id).first();
        if (!e) return { error: 'This trainee is not in your courses' };
        return { ids: [id], course_id: e.course_id, label: x.name };
      }
      return { ids: [id], course_id: null, label: x.name };
    }
    return { error: 'Choose a recipient' };
  }
  // a trainee: the instructors of one of his approved courses
  if (t === 'staff') {
    const e = await DB.prepare("SELECT 1 FROM enrollments WHERE user_id=? AND course_id=? AND status='approved'").bind(u.id, id).first();
    if (!e) return { error: 'Not your course' };
    let ids = (await DB.prepare("SELECT ci.user_id id FROM course_instructors ci JOIN users x ON x.id=ci.user_id WHERE ci.course_id=? AND x.status='active'").bind(id).all()).results.map((r) => r.id);
    if (!ids.length) ids = await chiefs();
    const c = await DB.prepare('SELECT title FROM courses WHERE id=?').bind(id).first();
    return { ids, course_id: id, label: 'مدربو الدورة · ' + (c ? c.title : '') };
  }
  return { error: 'Choose a recipient' };
}

async function member(DB, tid, uid) { return DB.prepare('SELECT * FROM msg_members WHERE thread_id=? AND user_id=?').bind(tid, uid).first(); }

// what the portal header shows: unread count and alerts not yet confirmed
export async function inboxSummary(env, u) {
  try {
    const DB = env.DB; await ensure(DB);
    const unread = (await DB.prepare(`SELECT COUNT(*) n FROM msg_members m JOIN msg_threads t ON t.id=m.thread_id
      WHERE m.user_id=? AND (m.last_read IS NULL OR m.last_read < t.updated_at)`).bind(u.id).first()).n;
    const todo = (await DB.prepare(`SELECT COUNT(*) n FROM msg_members m JOIN msg_threads t ON t.id=m.thread_id
      WHERE m.user_id=? AND m.role='to' AND t.kind='assign' AND m.done_at IS NULL`).bind(u.id).first()).n;
    const alerts = (await DB.prepare(`SELECT t.id,t.subject,(SELECT body FROM msg_posts p WHERE p.thread_id=t.id ORDER BY p.id LIMIT 1) body,
        (SELECT name FROM users WHERE id=t.created_by) sender, t.created_at
      FROM msg_members m JOIN msg_threads t ON t.id=m.thread_id WHERE m.user_id=? AND m.role='to' AND t.kind='alert' AND m.ack_at IS NULL
      ORDER BY t.id DESC LIMIT 5`).bind(u.id).all()).results;
    return { unread, todo, alerts };
  } catch (e) { return { unread: 0, todo: 0, alerts: [] }; }
}

export async function messages(req, env, url, p, u, d) {
  const { json, err, body } = d; const DB = env.DB; const m = req.method;
  await ensure(DB);
  const staff = isStaff(u);

  if (m === 'GET' && p === '/summary') return json(await inboxSummary(env, u));
  if (m === 'GET' && p === '/recipients') return json(await recipients(env, u, d));

  // inbox: every conversation this user is in
  if (m === 'GET' && p === '/threads') {
    const { results } = await DB.prepare(`SELECT t.*, m.role my_role, m.last_read, m.done_at, m.ack_at,
        (SELECT name FROM users WHERE id=t.created_by) sender,
        (SELECT title FROM courses WHERE id=t.course_id) course,
        (SELECT body FROM msg_posts p WHERE p.thread_id=t.id ORDER BY p.id DESC LIMIT 1) last_body,
        (SELECT x.name FROM msg_posts p JOIN users x ON x.id=p.user_id WHERE p.thread_id=t.id ORDER BY p.id DESC LIMIT 1) last_by,
        (SELECT COUNT(*) FROM msg_members z WHERE z.thread_id=t.id AND z.role='to') n_to,
        (SELECT COUNT(*) FROM msg_members z WHERE z.thread_id=t.id AND z.role='to' AND z.done_at IS NOT NULL) n_done,
        (SELECT COUNT(*) FROM msg_members z WHERE z.thread_id=t.id AND z.role='to' AND z.ack_at IS NOT NULL) n_ack
      FROM msg_members m JOIN msg_threads t ON t.id=m.thread_id WHERE m.user_id=? ORDER BY t.updated_at DESC LIMIT 300`).bind(u.id).all();
    return json({ threads: results.map((t) => ({ ...t, unread: !t.last_read || t.last_read < t.updated_at, last_body: String(t.last_body || '').slice(0, 160) })) });
  }

  // start a conversation, a referral or an alert
  if (m === 'POST' && p === '/threads') {
    const b = await body(req);
    const kind = KINDS.includes(b.kind) ? b.kind : 'message';
    if (kind === 'assign' && !staff) return err('Only instructors can refer trainees to an exercise.', 403);
    const subject = str(b.subject, 150), text = str(b.body, 5000);
    if (!subject) return err('Write a subject.');
    if (!text) return err('Write the message.');
    const r = await resolve(env, u, b.to, d); if (r.error) return err(r.error, 403);
    const ids = [...new Set(r.ids.filter((x) => x !== u.id))];
    if (!ids.length) return err('No one to send to yet.');
    const link = kind === 'assign' ? safeLink(b.link) : null;
    if (kind === 'assign' && !link) return err('Choose the exercise or page.');
    const due = kind === 'assign' && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(String(b.due || '')) ? String(b.due).replace('T', ' ') : null;
    const t = await DB.prepare('INSERT INTO msg_threads(kind,subject,course_id,created_by,due_at,link,link_label,target) VALUES(?,?,?,?,?,?,?,?)')
      .bind(kind, subject, r.course_id, u.id, due, link, link ? str(b.link_label, 100) : null, r.label.slice(0, 150)).run();
    const tid = t.meta.last_row_id; const ts = now();
    const stmts = [DB.prepare("INSERT INTO msg_members(thread_id,user_id,role,last_read) VALUES(?,?,'from',?)").bind(tid, u.id, ts),
      DB.prepare('INSERT INTO msg_posts(thread_id,user_id,body) VALUES(?,?,?)').bind(tid, u.id, text),
      DB.prepare('UPDATE msg_threads SET updated_at=? WHERE id=?').bind(ts, tid)];
    for (const x of ids) stmts.push(DB.prepare("INSERT OR IGNORE INTO msg_members(thread_id,user_id,role) VALUES(?,?,'to')").bind(tid, x));
    await DB.batch(stmts);
    // e-mail: always for alerts and referrals; for a message only when the sender asks
    let mailed = 0;
    if ((kind !== 'message' || b.email) && d.mailOut) mailed = await d.mailOut(ids, { kind, subject, text, sender: u.name, tid, due, link });
    return json({ ok: true, id: tid, recipients: ids.length, mailed });
  }

  let mm;
  if ((mm = p.match(/^\/threads\/(\d+)$/)) && m === 'GET') {
    const tid = +mm[1]; const me = await member(DB, tid, u.id); if (!me) return err('Not found', 404);
    const t = await DB.prepare(`SELECT t.*, (SELECT name FROM users WHERE id=t.created_by) sender, (SELECT title FROM courses WHERE id=t.course_id) course FROM msg_threads t WHERE id=?`).bind(tid).first();
    const posts = (await DB.prepare('SELECT p.id,p.body,p.created_at,p.user_id,x.name,x.role FROM msg_posts p JOIN users x ON x.id=p.user_id WHERE p.thread_id=? ORDER BY p.id').bind(tid).all()).results;
    // the sender (and staff in it) see who has read, done or confirmed; trainees in a course-wide thread see only the names of staff
    const all = (await DB.prepare('SELECT m.user_id,m.role,m.last_read,m.done_at,m.ack_at,x.name,x.role urole FROM msg_members m JOIN users x ON x.id=m.user_id WHERE m.thread_id=? ORDER BY x.name').bind(tid).all()).results;
    const seeAll = staff || t.created_by === u.id;
    const people = seeAll ? all : all.filter((x) => x.urole !== 'trainee' || x.user_id === u.id);
    await DB.prepare('UPDATE msg_members SET last_read=? WHERE thread_id=? AND user_id=?').bind(now(), tid, u.id).run();
    return json({ thread: t, me, posts, people: people.map((x) => ({ id: x.user_id, name: x.name, role: x.role, staff: x.urole !== 'trainee',
      read: !!x.last_read && x.last_read >= t.updated_at, seen: !!x.last_read, done_at: x.done_at, ack_at: x.ack_at })),
      can_reply: t.kind !== 'alert' || staff || t.created_by === u.id || true });
  }
  if ((mm = p.match(/^\/threads\/(\d+)\/reply$/)) && m === 'POST') {
    const tid = +mm[1]; const me = await member(DB, tid, u.id); if (!me) return err('Not found', 404);
    const b = await body(req); const text = str(b.body, 5000); if (!text) return err('Write the reply.');
    const t = await DB.prepare('SELECT * FROM msg_threads WHERE id=?').bind(tid).first();
    const ts = now();
    // a trainee's reply in a course-wide thread goes to the instructors only: it starts a private conversation with them
    if (!staff && t.created_by !== u.id) {
      const n = (await DB.prepare("SELECT COUNT(*) n FROM msg_members WHERE thread_id=? AND role='to'").bind(tid).first()).n;
      if (n > 1) {
        const staffIds = (await DB.prepare("SELECT m.user_id id FROM msg_members m JOIN users x ON x.id=m.user_id WHERE m.thread_id=? AND x.role IN ('instructor','chief')").bind(tid).all()).results.map((r) => r.id);
        const nt = await DB.prepare("INSERT INTO msg_threads(kind,subject,course_id,created_by,target) VALUES('message',?,?,?,?)").bind(('Re: ' + t.subject).slice(0, 150), t.course_id, u.id, 'مدربو الدورة').run();
        const nid = nt.meta.last_row_id;
        const st = [DB.prepare("INSERT INTO msg_members(thread_id,user_id,role,last_read) VALUES(?,?,'from',?)").bind(nid, u.id, ts),
          DB.prepare('INSERT INTO msg_posts(thread_id,user_id,body) VALUES(?,?,?)').bind(nid, u.id, text),
          DB.prepare('UPDATE msg_threads SET updated_at=? WHERE id=?').bind(ts, nid)];
        for (const x of staffIds) st.push(DB.prepare("INSERT OR IGNORE INTO msg_members(thread_id,user_id,role) VALUES(?,?,'to')").bind(nid, x));
        await DB.batch(st);
        return json({ ok: true, moved_to: nid });
      }
    }
    await DB.batch([DB.prepare('INSERT INTO msg_posts(thread_id,user_id,body) VALUES(?,?,?)').bind(tid, u.id, text),
      DB.prepare('UPDATE msg_threads SET updated_at=? WHERE id=?').bind(ts, tid),
      DB.prepare('UPDATE msg_members SET last_read=? WHERE thread_id=? AND user_id=?').bind(ts, tid, u.id)]);
    return json({ ok: true });
  }
  // a trainee marks a referral done; anyone confirms an alert
  if ((mm = p.match(/^\/threads\/(\d+)\/(done|undone|ack)$/)) && m === 'POST') {
    const tid = +mm[1]; const me = await member(DB, tid, u.id); if (!me || me.role !== 'to') return err('Not found', 404);
    const col = mm[2] === 'ack' ? 'ack_at' : 'done_at';
    await DB.prepare(`UPDATE msg_members SET ${col}=?, last_read=COALESCE(last_read, ?) WHERE thread_id=? AND user_id=?`).bind(mm[2] === 'undone' ? null : now(), now(), tid, u.id).run();
    return json({ ok: true });
  }

  // ----- private notes on a trainee (staff only) -----
  if ((mm = p.match(/^\/notes\/(\d+)$/))) {
    if (!staff) return err('Instructors only', 403);
    const uid = +mm[1];
    if (!(await d.traineeInScope(env, await d.scopeOf(env, u), uid))) return err('This trainee is not in your courses', 403);
    if (m === 'GET') {
      const { results } = await DB.prepare('SELECT n.id,n.body,n.created_at,n.course_id,x.name author,(SELECT title FROM courses WHERE id=n.course_id) course FROM staff_notes n JOIN users x ON x.id=n.author_id WHERE n.user_id=? ORDER BY n.id DESC').bind(uid).all();
      return json({ notes: results });
    }
    if (m === 'POST') {
      const b = await body(req); const text = str(b.body, 3000); if (!text) return err('Write the note.');
      await DB.prepare('INSERT INTO staff_notes(user_id,course_id,author_id,body) VALUES(?,?,?,?)').bind(uid, Number(b.course_id) || null, u.id, text).run();
      return json({ ok: true });
    }
  }
  if ((mm = p.match(/^\/notes\/(\d+)\/(\d+)$/)) && m === 'DELETE') {
    if (!staff) return err('Instructors only', 403);
    const n = await DB.prepare('SELECT * FROM staff_notes WHERE id=? AND user_id=?').bind(+mm[2], +mm[1]).first();
    if (!n) return err('Not found', 404);
    if (n.author_id !== u.id && u.role !== 'chief') return err('Only the author or the chief instructor can delete a note.', 403);
    await DB.prepare('DELETE FROM staff_notes WHERE id=?').bind(n.id).run();
    return json({ ok: true });
  }
  return err('Not found', 404);
}
