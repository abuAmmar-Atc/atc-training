// Visitor counter, shown only in the chief instructor's panel.
// No cookies and no personal data: a visitor is counted once a day by a one-way hash of (address + browser + day),
// and those hashes are deleted after two days. Only page openings are counted (not files or API calls), and bots are skipped.

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|curl|wget|python|headless|monitor|lighthouse/i;
let ready = false;
async function ensure(DB) {
  if (ready) return;
  await DB.batch([
    DB.prepare('CREATE TABLE IF NOT EXISTS site_visits ( day TEXT NOT NULL, area TEXT NOT NULL, visitors INTEGER NOT NULL DEFAULT 0, views INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, area) )'),
    DB.prepare('CREATE TABLE IF NOT EXISTS site_seen ( day TEXT NOT NULL, h TEXT NOT NULL, area TEXT NOT NULL, PRIMARY KEY (day, h, area) )'),
  ]);
  ready = true;
}
// which part of the site a page belongs to
export function areaOf(p) {
  if (p === '/' || p === '/index.html') return 'home';
  if (p.startsWith('/sample')) return 'sample';
  if (/^\/(051|052|053|054|055|325)(\/|$)/.test(p)) return 'lessons';
  if (/^\/(twr|app|aps|acs|acp|ojti|ojti-refresher)(\/|$)/.test(p)) return 'practical';
  if (p.startsWith('/privacy')) return 'privacy';
  return '';
}
export async function countVisit(req, env, url) {
  try {
    if (req.method !== 'GET' || !(req.headers.get('accept') || '').includes('text/html')) return;
    const ua = req.headers.get('user-agent') || ''; if (!ua || BOT.test(ua)) return;
    if (url.hostname.endsWith('.workers.dev')) return;   // those requests are redirected to the domain and counted there
    const area = areaOf(url.pathname); if (!area) return;
    const DB = env.DB; await ensure(DB);
    const day = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);   // Riyadh day
    const raw = `${day}|${req.headers.get('cf-connecting-ip') || 'local'}|${ua}|${env.SETUP_KEY || 'salt'}`;
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw)))].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
    // each area, and '*' for the whole site (one visitor counted once a day however many areas he opens)
    for (const a of [area, '*']) {
      const ins = await DB.prepare('INSERT OR IGNORE INTO site_seen(day,h,area) VALUES(?,?,?)').bind(day, h, a).run();
      const fresh = ins.meta && ins.meta.changes ? 1 : 0;
      await DB.prepare(`INSERT INTO site_visits(day,area,visitors,views) VALUES(?,?,?,1)
        ON CONFLICT(day,area) DO UPDATE SET visitors=visitors+excluded.visitors, views=views+1`).bind(day, a, fresh).run();
    }
    if (Math.random() < 0.02) await DB.prepare("DELETE FROM site_seen WHERE day < date('now','-2 days')").run();
  } catch { /* counting must never break a page */ }
}
// panel summary: today, yesterday, 7 and 30 days, the last 14 days, and the split by area
export async function visitStats(env) {
  const DB = env.DB; await ensure(DB);
  const today = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  const sum = async (from) => DB.prepare("SELECT COALESCE(SUM(visitors),0) visitors, COALESCE(SUM(views),0) views FROM site_visits WHERE area='*' AND day >= ?").bind(from).first();
  const back = (n) => new Date(Date.parse(today) - n * 86400e3).toISOString().slice(0, 10);
  const days = (await DB.prepare("SELECT day, visitors, views FROM site_visits WHERE area='*' AND day >= ? ORDER BY day DESC").bind(back(13)).all()).results;
  const areas = (await DB.prepare("SELECT area, SUM(visitors) visitors, SUM(views) views FROM site_visits WHERE area<>'*' AND day >= ? GROUP BY area ORDER BY views DESC").bind(back(29)).all()).results;
  const y = await DB.prepare("SELECT COALESCE(SUM(visitors),0) visitors, COALESCE(SUM(views),0) views FROM site_visits WHERE area='*' AND day = ?").bind(back(1)).first();
  const all = await DB.prepare("SELECT COALESCE(SUM(visitors),0) visitors, COALESCE(SUM(views),0) views, MIN(day) since FROM site_visits WHERE area='*'").first();
  return { today: await sum(today), yesterday: y, d7: await sum(back(6)), d30: await sum(back(29)), all, days, areas };
}
