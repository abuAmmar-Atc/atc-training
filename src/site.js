// Public home page data (no sign-in): programme catalogue, free sample lessons, news and events, rating, and the contact form.
// Only ICAO-generic content is shown here; programmes built on SACA local material (052, 053) are listed without their lessons.
import { PROGRAMS, sampleLesson, courseOutline } from './lms.js';
import { PRACTICAL } from './practical.js';
import { sendMail, contactMail, replyMail, mailReady } from './mail.js';
import { ensureBot, runBot, sourcesOf, SOURCES } from './bot.js';
import { visitStats, countEvent, interestStats } from './visits.js';

// the four statistics cards on the home page; the chief instructor can update them (also from a statistic the bot found)
const DEFAULT_STATS = [
  { slot: 1, value: '140.9 مليون', value_en: '140.9 million', label: 'مسافر عبر مطارات المملكة', label_en: 'passengers through Saudi airports', note: 'نمو 9.6% · الهيئة العامة للطيران المدني', note_en: '+9.6% · GACA', url: '' },
  { slot: 2, value: '979,800', value_en: '979,800', label: 'رحلة وصول ومغادرة في المملكة', label_en: 'arriving and departing flights in Saudi Arabia', note: 'نمو 8.3% · الهيئة العامة للإحصاء', note_en: '+8.3% · GASTAT', url: '' },
  { slot: 3, value: '2,338', value_en: '2,338', label: 'رحلة في يوم واحد، رقم قياسي في موسم حج 1446', label_en: 'flights in one day, a record in the 1446 Hajj season', note: 'خدمات الملاحة الجوية السعودية', note_en: 'Saudi Air Navigation Services (SANS)', url: '' },
  { slot: 4, value: '38.9 مليون', value_en: '38.9 million', label: 'رحلة حول العالم، ونحو 4.97 مليار مسافر', label_en: 'flights worldwide, and about 4.97 billion passengers', note: 'الاتحاد الدولي للنقل الجوي IATA', note_en: 'IATA', url: '' },
];
async function statsOf(DB) {
  const rows = Object.fromEntries((await DB.prepare('SELECT * FROM site_stats').all()).results.map((r) => [r.slot, r]));
  return DEFAULT_STATS.map((d) => rows[d.slot] || d);
}

const PUBLIC_PROGS = ['051', '054', '055', '325'];
// free sample lessons on the home page: [programme, lesson id, minutes, Arabic subtitle]
export const SAMPLES = [
  ['051', 'M9L1', 'متى تُعلن مرحلة الشك أو التنبيه أو الاستغاثة، ومن تُبلغ.', 'When to declare the uncertainty, alert or distress phase, and whom to inform.'],
  ['054', 'M3L2', 'فئات الاضطراب الخلفي والمسافات خلف الطائرات الثقيلة على النهائي.', 'Wake turbulence categories and the spacing behind heavy aircraft on final.'],
  ['055', 'M4L2', 'كيف يُفصل بين الطائرات المتتابعة على الممر نفسه برقم ماخ.', 'How following aircraft on the same route are separated by Mach number.'],
];

let ready = false;
async function ensure(DB) {
  if (ready) return;
  await DB.batch([
    DB.prepare(`CREATE TABLE IF NOT EXISTS site_news ( id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL DEFAULT 'news',
      title TEXT NOT NULL, summary TEXT, url TEXT, date TEXT NOT NULL, place TEXT, created_by INTEGER, created_at TEXT NOT NULL DEFAULT (datetime('now')) )`),
    DB.prepare(`CREATE TABLE IF NOT EXISTS site_messages ( id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
      subject TEXT, message TEXT NOT NULL, ip TEXT, seen INTEGER NOT NULL DEFAULT 0, at TEXT NOT NULL DEFAULT (datetime('now')) )`),
    DB.prepare(`CREATE TABLE IF NOT EXISTS site_ratings ( id INTEGER PRIMARY KEY AUTOINCREMENT, stars INTEGER NOT NULL, comment TEXT,
      user_id INTEGER, ip TEXT, at TEXT NOT NULL DEFAULT (datetime('now')) )`),
    DB.prepare(`CREATE TABLE IF NOT EXISTS site_replies ( id INTEGER PRIMARY KEY AUTOINCREMENT, message_id INTEGER NOT NULL, body TEXT NOT NULL,
      by_user INTEGER, sent INTEGER NOT NULL DEFAULT 0, at TEXT NOT NULL DEFAULT (datetime('now')) )`),
    DB.prepare(`CREATE TABLE IF NOT EXISTS site_stats ( slot INTEGER PRIMARY KEY, value TEXT NOT NULL, label TEXT NOT NULL, note TEXT, url TEXT,
      updated TEXT NOT NULL DEFAULT (datetime('now')) )`),
  ]);
  // columns added after the first release
  const add = async (t, cols) => { const have = (await DB.prepare(`PRAGMA table_info(${t})`).all()).results.map((c) => c.name);
    for (const c of cols) if (!have.includes(c)) await DB.prepare(`ALTER TABLE ${t} ADD COLUMN ${c} TEXT`).run(); };
  await add('site_news', ['source', 'source_en', 'title_en', 'summary_en', 'place_en', 'points', 'points_en']);
  await add('site_stats', ['value_en', 'label_en', 'note_en']);
  ready = true;
}
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
// visitors are counted by a one-way hash of their address, never the address itself
const ipKey = async (req) => toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('atc-site:' + (req.headers.get('cf-connecting-ip') || 'local')))).slice(0, 32);
const clip = (s, n) => String(s ?? '').normalize('NFKC').trim().slice(0, n);
const okUrl = (s) => { try { const x = new URL(String(s)); return ['http:', 'https:'].includes(x.protocol) ? x.href : ''; } catch { return ''; } };
const okDate = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s)) ? String(s) : '');

async function rating(DB) {
  const r = await DB.prepare('SELECT COUNT(*) n, AVG(stars) avg FROM site_ratings').first();
  return { n: r.n, avg: r.n ? Math.round(r.avg * 10) / 10 : 0 };
}

export async function site(req, env, url, p, h) {
  const { json, err, body, currentUser } = h; const DB = env.DB; const m = req.method;
  await ensure(DB);

  if (m === 'GET' && p === '/home') {
    const catalog = Object.entries(PROGRAMS).map(([id, P]) => ({ id, title: P.title, ar: P.ar, modules: P.modules.length,
      lessons: P.modules.reduce((n, mm) => n + mm.lessons.length, 0), open: PUBLIC_PROGS.includes(id) })).sort((x, y) => x.id.localeCompare(y.id));
    const samples = SAMPLES.map(([prog, id, sub, sub_en]) => { const l = sampleLesson(prog, id); return l && { prog, id, sub, sub_en, title: l.title, ar: l.ar.title, min: l.min, module: l.module }; }).filter(Boolean);
    const news = (await DB.prepare("SELECT id,title,summary,url,date,source,source_en,title_en,summary_en FROM site_news WHERE kind='news' ORDER BY date DESC, id DESC LIMIT 6").all()).results;
    const research = (await DB.prepare("SELECT id,title,summary,url,date,source,source_en,title_en,summary_en FROM site_news WHERE kind='research' ORDER BY date DESC, id DESC LIMIT 6").all()).results;
    const events = (await DB.prepare("SELECT id,title,summary,url,date,place,place_en,source,source_en,title_en,summary_en FROM site_news WHERE kind='event' AND date >= date('now','-1 day') ORDER BY date LIMIT 6").all()).results;
    return json({ catalog, samples, news, research, events, stats: await statsOf(DB), rating: await rating(DB) });
  }
  // a real, freely licensed photo of an aircraft type (Wikimedia Commons), with its author and licence; cached 30 days
  let pm;
  if (m === 'GET' && (pm = p.match(/^\/aircraft-photo\/([A-Za-z0-9_.()\-]{2,80})$/))) return json(await aircraftPhoto(DB, pm[1]));
  // "Listen to ATC": videos chosen by the chief instructor (YouTube player; nothing is downloaded)
  if (m === 'GET' && p === '/listen') {
    await ensureListen(DB);
    const { results } = await DB.prepare('SELECT id,yt,start,cat,title,title_en,channel,channel_url,note,note_en,questions FROM listen_videos ORDER BY sort, id DESC').all();
    return json({ videos: results.map((v) => ({ ...v, questions: JSON.parse(v.questions || '[]') })) }, 200, { 'cache-control': 'public, max-age=300' });
  }
  // the ATC reference page (/reference/): published standards updates and investigation reports
  if (m === 'GET' && p === '/reference') {
    const q = (k) => DB.prepare("SELECT id,title,title_en,date,source,source_en FROM site_news WHERE kind=? ORDER BY date DESC, id DESC LIMIT 8").bind(k).all();
    return json({ standards: (await q('standards')).results, incidents: (await q('incidents')).results });
  }
  // one published research item or report, for its own page (/research/?id=…)
  if (m === 'GET' && p === '/item') {
    const x = await DB.prepare("SELECT id,kind,title,summary,points,title_en,summary_en,points_en,url,date,source,source_en FROM site_news WHERE id=? AND kind IN ('research','news','standards','incidents')").bind(+url.searchParams.get('id') || 0).first();
    if (!x) return err('غير موجود', 404);
    const more = (await DB.prepare("SELECT id,title,title_en,date,source,source_en FROM site_news WHERE kind=? AND id<>? ORDER BY date DESC, id DESC LIMIT 4").bind(x.kind, x.id).all()).results;
    return json({ item: x, more });
  }
  // course outline for visitors: module and lesson names only (no content), and what completing the course requires
  if (m === 'GET' && p === '/outline') {
    const prog = url.searchParams.get('p');
    const o = courseOutline(prog); if (!o) return err('غير موجود', 404);
    return json({ ...o, practical: PRACTICAL[prog] || [], open: prog === '051' });
  }
  if (m === 'GET' && p === '/sample') {
    const prog = url.searchParams.get('p'), id = url.searchParams.get('l');
    if (!SAMPLES.some(([a, b]) => a === prog && b === id)) return err('هذا الدرس ليس من الدروس النموذجية المفتوحة', 404);
    const l = sampleLesson(prog, id);
    return json({ prog, program: { title: PROGRAMS[prog].title, ar: PROGRAMS[prog].ar }, lesson: l });
  }
  // interest counters from the public pages (no personal data; once a day per visitor)
  if (m === 'POST' && p === '/event') { try { await countEvent(req, env, await body(req)); } catch {} return new Response(null, { status: 204 }); }
  if (m === 'POST' && p === '/rate') {
    const b = await body(req); const stars = Math.round(Number(b.stars));
    if (!(stars >= 1 && stars <= 5)) return err('اختر من 1 إلى 5 نجوم');
    const ip = await ipKey(req); const u = await currentUser(req, env);
    const dup = await DB.prepare("SELECT 1 FROM site_ratings WHERE (ip=? OR (user_id IS NOT NULL AND user_id=?)) AND at > datetime('now','-1 day')").bind(ip, u ? u.id : -1).first();
    if (dup) return err('شكراً لك، سجّلنا تقييمك اليوم. يمكنك التقييم مرة أخرى غداً.', 429);
    await DB.prepare('INSERT INTO site_ratings(stars,comment,user_id,ip) VALUES(?,?,?,?)').bind(stars, clip(b.comment, 500) || null, u ? u.id : null, ip).run();
    return json({ ok: true, rating: await rating(DB) });
  }
  if (m === 'POST' && p === '/contact') {
    const b = await body(req);
    if (b.website) return json({ ok: true }); // hidden field filled = automated spam: accept silently, keep nothing
    const name = clip(b.name, 80), email = clip(b.email, 120).toLowerCase(), subject = clip(b.subject, 120), message = clip(b.message, 3000);
    if (name.length < 2) return err('اكتب اسمك');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return err('البريد الإلكتروني غير صحيح');
    if (message.length < 10) return err('اكتب رسالتك (10 أحرف على الأقل)');
    const ip = await ipKey(req);
    const n = await DB.prepare("SELECT COUNT(*) n FROM site_messages WHERE ip=? AND at > datetime('now','-1 hour')").bind(ip).first();
    if (n.n >= 3) return err('أرسلت عدة رسائل خلال ساعة. حاول لاحقاً.', 429);
    await DB.prepare('INSERT INTO site_messages(name,email,subject,message,ip) VALUES(?,?,?,?,?)').bind(name, email, subject, message, ip).run();
    // a copy goes to the platform's inbox; replying answers the sender directly
    const to = env.CONTACT_TO || (env.MAIL_FROM && (String(env.MAIL_FROM).match(/@([^>\s]+)/) || [])[1] ? 'info@' + String(env.MAIL_FROM).match(/@([^>\s]+)/)[1] : '');
    if (to) { try { await sendMail(env, url, to, contactMail(name, email, subject, message), '', email); } catch { /* the message is kept in the dashboard */ } }
    return json({ ok: true });
  }
  return err('غير موجود', 404);
}

// the platform address replies are sent from: CONTACT_TO, or info@ the domain of MAIL_FROM
function platformAddress(env) {
  const dom = (String(env.MAIL_FROM || '').match(/@([^>\s]+)/) || [])[1];
  const address = env.CONTACT_TO || (dom ? 'info@' + dom : '');
  return address ? { address, header: `ATC Training <${address}>` } : null;
}

// site map for search engines: the public pages and every published research item
const UA = { 'user-agent': 'ATC-Training-Platform/1.0 (https://atc-training.science; info@atc-training.science)' };
const plain = (h) => String(h || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'").replace(/\s+/g, ' ').trim().slice(0, 160);
export async function aircraftPhoto(DB, title) {
  await DB.prepare('CREATE TABLE IF NOT EXISTS aircraft_photos ( title TEXT PRIMARY KEY, data TEXT NOT NULL, at TEXT NOT NULL DEFAULT (datetime(\'now\')) )').run();
  const c = await DB.prepare("SELECT data FROM aircraft_photos WHERE title=? AND at > datetime('now','-30 days')").bind(title).first();
  if (c) return JSON.parse(c.data);
  let out = { ok: false };
  try {
    // the lead image of the English Wikipedia article for the type
    const w = await (await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(title)}`, { headers: UA })).json();
    const pg = Object.values((w.query && w.query.pages) || {})[0] || {};
    if (pg.pageimage) {
      const r = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&titles=${encodeURIComponent('File:' + pg.pageimage)}`, { headers: UA })).json();
      const f = Object.values((r.query && r.query.pages) || {})[0] || {}; const ii = (f.imageinfo || [])[0];
      const md = (ii && ii.extmetadata) || {};
      const lic = plain(md.LicenseShortName && md.LicenseShortName.value);
      // only files that are really on Commons with a free licence (no fair-use images)
      if (ii && ii.thumburl && /^(CC|Public domain|PD|GFDL|Attribution)/i.test(lic))
        out = { ok: true, src: ii.thumburl, page: ii.descriptionurl, author: plain(md.Artist && md.Artist.value) || 'Wikimedia Commons', license: lic,
          license_url: (md.LicenseUrl && md.LicenseUrl.value) || '', source: 'Wikimedia Commons' };
    }
  } catch { return out; }   // network error: don't cache, try again next time
  await DB.prepare('INSERT OR REPLACE INTO aircraft_photos(title,data,at) VALUES(?,?,datetime(\'now\'))').bind(title, JSON.stringify(out)).run();
  return out;
}
const LISTEN_CATS = ['twr', 'app', 'acc', 'emerg', 'lessons', 'phrase'];
async function ensureListen(DB) {
  await DB.prepare("CREATE TABLE IF NOT EXISTS listen_videos ( id INTEGER PRIMARY KEY AUTOINCREMENT, yt TEXT NOT NULL, start INTEGER NOT NULL DEFAULT 0, cat TEXT NOT NULL, title TEXT NOT NULL, title_en TEXT, channel TEXT, channel_url TEXT, note TEXT, note_en TEXT, questions TEXT, sort INTEGER NOT NULL DEFAULT 0, added_by INTEGER, created_at TEXT NOT NULL DEFAULT (datetime('now')) )").run();
}
// YouTube link → video id and start second
export function ytParse(u) {
  let x; try { x = new URL(String(u || '').trim()); } catch { return null; }
  const h = x.hostname.replace(/^www\.|^m\./, ''); let id = '';
  if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
  else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
    id = x.searchParams.get('v') || ((x.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/) || [])[1] || '');
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  const t = x.searchParams.get('t') || x.searchParams.get('start') || '';
  let start = 0; const mt = String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (mt) start = (+mt[1] || 0) * 3600 + (+mt[2] || 0) * 60 + (+mt[3] || 0);
  return { yt: id, start: Math.min(start, 86400) };
}
// title and channel from YouTube's oEmbed; 401/403 there means the owner does not allow playing it on other sites
async function ytInfo(id) {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`);
    if (r.status === 401 || r.status === 403) return { embeddable: false };
    if (!r.ok) return {};
    const d = await r.json();
    return { embeddable: true, title: clip(d.title, 160), channel: clip(d.author_name, 120), channel_url: okUrl(d.author_url) || null };
  } catch { return {}; }
}
const KINDS = ['news', 'research', 'standards', 'incidents'];
export async function sitemap(env) {
  const S = 'https://atc-training.science';
  const urls = [[`${S}/`, 'weekly', '1.0'], ...Object.keys(PROGRAMS).sort().map((p) => [`${S}/course/?p=${p}`, 'monthly', '0.8']), ...SAMPLES.map(([p, l]) => [`${S}/sample/?p=${p}&amp;l=${l}`, 'monthly', '0.8']), [`${S}/language/`, 'monthly', '0.9'], [`${S}/reference/`, 'weekly', '0.9'], [`${S}/aircraft/`, 'monthly', '0.9'], [`${S}/listen/`, 'weekly', '0.8'], [`${S}/privacy/`, 'yearly', '0.3']];
  try { await ensure(env.DB);
    for (const r of (await env.DB.prepare("SELECT id,date FROM site_news WHERE kind IN ('research','standards','incidents') ORDER BY date DESC LIMIT 500").all()).results) urls.push([`${S}/research/?id=${r.id}`, 'monthly', '0.7', r.date]);
  } catch {}
  const body = urls.map(([u, f, pr, d]) => `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}<changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}

// chief instructor: news and events, messages, ratings
export async function siteAdmin(req, env, url, a, u, h) {
  const { json, err, body, isChief } = h; const DB = env.DB; const m = req.method; let mm;
  if (!isChief(u)) return err('من صلاحية رئيس المدربين', 403);
  await ensure(DB);
  // listening videos
  if (a === '/listen' || a.startsWith('/listen/')) {
    await ensureListen(DB);
    if (m === 'GET' && a === '/listen') return json({ videos: (await DB.prepare('SELECT * FROM listen_videos ORDER BY sort, id DESC').all()).results.map((v) => ({ ...v, questions: JSON.parse(v.questions || '[]') })) });
    if (m === 'POST' && a === '/listen/check') {   // title, channel and whether it may be played outside YouTube
      const b = await body(req); const y = ytParse(b.url); if (!y) return err('رابط يوتيوب غير صحيح');
      return json({ ...y, ...(await ytInfo(y.yt)) });
    }
    if ((m === 'POST' && a === '/listen') || (m === 'PUT' && (mm = a.match(/^\/listen\/(\d+)$/)))) {
      const b = await body(req); const y = ytParse(b.url); if (!y) return err('رابط يوتيوب غير صحيح');
      const cat = LISTEN_CATS.includes(b.cat) ? b.cat : 'twr';
      const info = await ytInfo(y.yt);
      if (info.embeddable === false) return err('صاحب هذا الفيديو منع تشغيله خارج يوتيوب. اختر فيديو آخر.');
      const title = clip(b.title, 160) || info.title || '';
      if (title.length < 3) return err('اكتب عنوان الفيديو');
      const qs = (Array.isArray(b.questions) ? b.questions : []).map((q) => ({ q: clip(q.q, 300), a: clip(q.a, 500) })).filter((q) => q.q).slice(0, 12);
      const vals = [y.yt, y.start, cat, title, clip(b.title_en, 160) || null, clip(b.channel, 120) || info.channel || null, okUrl(b.channel_url) || info.channel_url || null,
        clip(b.note, 400) || null, clip(b.note_en, 400) || null, JSON.stringify(qs)];
      if (m === 'POST') await DB.prepare('INSERT INTO listen_videos(yt,start,cat,title,title_en,channel,channel_url,note,note_en,questions,added_by) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(...vals, u.id).run();
      else await DB.prepare('UPDATE listen_videos SET yt=?,start=?,cat=?,title=?,title_en=?,channel=?,channel_url=?,note=?,note_en=?,questions=? WHERE id=?').bind(...vals, +mm[1]).run();
      return json({ ok: true });
    }
    if (m === 'DELETE' && (mm = a.match(/^\/listen\/(\d+)$/))) { await DB.prepare('DELETE FROM listen_videos WHERE id=?').bind(+mm[1]).run(); return json({ ok: true }); }
    return err('Not found', 404);
  }
  if (m === 'GET' && a === '/news') return json({ items: (await DB.prepare('SELECT * FROM site_news ORDER BY date DESC, id DESC LIMIT 200').all()).results });
  if (m === 'POST' && a === '/news') {
    const b = await body(req); const kind = ['event', 'research'].includes(b.kind) ? b.kind : 'news';
    const title = clip(b.title, 160), date = okDate(b.date);
    if (title.length < 3) return err('اكتب العنوان');
    if (!date) return err('اختر التاريخ');
    await DB.prepare('INSERT INTO site_news(kind,title,summary,url,date,place,source,title_en,summary_en,place_en,source_en,points,points_en,created_by) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(kind, title, clip(b.summary, 400) || null, okUrl(b.url) || null, date, clip(b.place, 120) || null, clip(b.source, 120) || null,
        clip(b.title_en, 160) || null, clip(b.summary_en, 400) || null, clip(b.place_en, 120) || null, clip(b.source_en, 120) || null,
        clip(b.points, 2000) || null, clip(b.points_en, 2000) || null, u.id).run();
    return json({ ok: true });
  }
  if ((mm = a.match(/^\/news\/(\d+)$/)) && m === 'DELETE') { await DB.prepare('DELETE FROM site_news WHERE id=?').bind(+mm[1]).run(); return json({ ok: true }); }
  if (m === 'GET' && a === '/messages') {
    const items = (await DB.prepare('SELECT id,name,email,subject,message,seen,at FROM site_messages ORDER BY id DESC LIMIT 300').all()).results;
    const reps = (await DB.prepare('SELECT r.message_id,r.body,r.at,x.name by_name FROM site_replies r LEFT JOIN users x ON x.id=r.by_user WHERE r.sent=1 ORDER BY r.id').all()).results;
    return json({ items: items.map((x) => ({ ...x, replies: reps.filter((r) => r.message_id === x.id) })), from: platformAddress(env) });
  }
  // reply from the platform address (info@ the platform domain); the sender's answer comes back to that inbox
  if ((mm = a.match(/^\/messages\/(\d+)\/reply$/)) && m === 'POST') {
    const msg = await DB.prepare('SELECT * FROM site_messages WHERE id=?').bind(+mm[1]).first();
    if (!msg) return err('غير موجود', 404);
    const text = String((await body(req)).text || '').trim().slice(0, 5000);
    if (text.length < 2) return err('اكتب الرد');
    const from = platformAddress(env);
    if (!from || !mailReady(env, url)) return err('خدمة البريد غير مهيأة بعد. راجع المدرب.', 503);
    try { await sendMail(env, url, msg.email, replyMail(msg.name, msg.subject, text, msg.message, msg.at.slice(0, 16)), '', from.address, from.header); }
    catch { return err('تعذّر إرسال البريد الآن. حاول لاحقاً.', 502); }
    await DB.batch([DB.prepare('INSERT INTO site_replies(message_id,body,by_user,sent) VALUES(?,?,?,1)').bind(msg.id, text, u.id),
      DB.prepare('UPDATE site_messages SET seen=1 WHERE id=?').bind(msg.id)]);
    return json({ ok: true });
  }
  if ((mm = a.match(/^\/messages\/(\d+)\/seen$/)) && m === 'POST') { await DB.prepare('UPDATE site_messages SET seen=1 WHERE id=?').bind(+mm[1]).run(); return json({ ok: true }); }
  if (m === 'GET' && a === '/visits') return json(await visitStats(env));
  if (m === 'GET' && a === '/interest') {
    const r = await interestStats(env);
    const news = (await DB.prepare("SELECT id,kind,title,date,source FROM site_news WHERE kind IN ('news','research','standards','incidents') ORDER BY date DESC, id DESC LIMIT 80").all()).results;
    return json({ ...r, news });
  }
  // ----- statistics cards -----
  if (m === 'GET' && a === '/stats') return json({ items: await statsOf(DB) });
  if (m === 'POST' && a === '/stats') {
    const b = await body(req); const slot = +b.slot;
    if (![1, 2, 3, 4].includes(slot)) return err('اختر البطاقة');
    const value = clip(b.value, 40), label = clip(b.label, 120);
    if (!value || !label) return err('اكتب الرقم ووصفه');
    await DB.prepare(`INSERT INTO site_stats(slot,value,label,note,url,value_en,label_en,note_en,updated) VALUES(?,?,?,?,?,?,?,?,datetime('now'))
      ON CONFLICT(slot) DO UPDATE SET value=excluded.value,label=excluded.label,note=excluded.note,url=excluded.url,
        value_en=excluded.value_en,label_en=excluded.label_en,note_en=excluded.note_en,updated=excluded.updated`)
      .bind(slot, value, label, clip(b.note, 160) || null, okUrl(b.url) || null, clip(b.value_en, 40) || null, clip(b.label_en, 120) || null, clip(b.note_en, 160) || null).run();
    return json({ ok: true });
  }
  if (m === 'POST' && a === '/stats/reset') { await DB.prepare('DELETE FROM site_stats WHERE slot=?').bind(+((await body(req)).slot)).run(); return json({ ok: true }); }

  // ----- news bot: review queue -----
  if (m === 'GET' && a === '/bot') {
    await ensureBot(DB);
    const items = (await DB.prepare("SELECT * FROM bot_items WHERE status='pending' ORDER BY date DESC, id DESC LIMIT 100").all()).results
      .map((x) => ({ ...x, stats: JSON.parse(x.stats || '[]') }));
    const runs = (await DB.prepare('SELECT r.* FROM bot_runs r JOIN (SELECT source, MAX(id) id FROM bot_runs GROUP BY source) l ON l.id=r.id').all()).results;
    return json({ items, runs, sources: (await sourcesOf(DB)).map(({ id, name, url, custom, type, cat }) => ({ id, name, url, custom, type, cat: cat || 'news' })), ai: !!env.AI });
  }
  if (m === 'POST' && a === '/bot/run') { const b = await body(req); return json({ ok: true, report: await runBot(env, b.source || '') }); }
  if (m === 'POST' && a === '/bot/source') {
    const b = await body(req); await ensureBot(DB);
    if (!SOURCES.some((x) => x.id === b.id)) return err('مصدر غير معروف');
    if (!b.url) { await DB.prepare('DELETE FROM bot_sources WHERE id=?').bind(b.id).run(); return json({ ok: true }); }
    const url2 = okUrl(b.url); if (!url2) return err('الرابط غير صحيح');
    await DB.prepare('INSERT INTO bot_sources(id,url) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET url=excluded.url').bind(b.id, url2).run();
    return json({ ok: true });
  }
  if ((mm = a.match(/^\/bot\/(\d+)\/(publish|dismiss)$/)) && m === 'POST') {
    await ensureBot(DB);
    const it = await DB.prepare("SELECT * FROM bot_items WHERE id=? AND status='pending'").bind(+mm[1]).first();
    if (!it) return err('غير موجود', 404);
    if (mm[2] === 'publish') {
      const b = await body(req); const src = SOURCES.find((x) => x.id === it.source);
      const title = clip(b.title || it.title_ar, 160); if (title.length < 3) return err('اكتب العنوان');
      await DB.prepare("INSERT INTO site_news(kind,title,summary,url,date,source,title_en,summary_en,source_en,points,points_en,created_by) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(KINDS.includes(b.kind) ? b.kind : KINDS.includes(it.cat) ? it.cat : 'news', title, clip(b.summary ?? it.summary_ar, 400) || null, it.url, okDate(it.date) || new Date().toISOString().slice(0, 10), src ? src.name : it.source,
          clip(b.title_en ?? it.title_en, 160) || null, clip(b.summary_en ?? it.summary_en, 400) || null, src ? src.name_en : it.source,
          clip(b.points ?? it.points_ar, 2000) || null, clip(b.points_en ?? it.points_en, 2000) || null, u.id).run();
    }
    await DB.prepare('UPDATE bot_items SET status=? WHERE id=?').bind(mm[2] === 'publish' ? 'published' : 'dismissed', it.id).run();
    return json({ ok: true });
  }
  if (m === 'GET' && a === '/ratings') {
    const items = (await DB.prepare('SELECT r.stars,r.comment,r.at,x.name FROM site_ratings r LEFT JOIN users x ON x.id=r.user_id ORDER BY r.id DESC LIMIT 300').all()).results;
    return json({ items, summary: await rating(DB) });
  }
  return err('غير موجود', 404);
}
