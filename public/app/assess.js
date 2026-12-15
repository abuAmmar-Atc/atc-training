/* SACA APP procedural — automatic assessment (053).
   Separation follows the APP Procedural Operating Manual v2.0, 4.5: holding separation over SAX (20 DME
   towards / 10 DME away), DME arc separation (10 DME between arcs, 25 DME towards / 10 DME away from an arc),
   geographical track separation on SAX radials (15° → 40 DME … 45°–135° → 15 DME), SID separation from
   arrivals making the instrument approach; otherwise DME/time longitudinal separation on the same track.
   Coordination follows the LOAs in chapter 6. Every error keeps a snapshot for the instructor. */
(function () {
  if (typeof computeAlerts !== 'function') return;
  const PASS = 80;
  const ERR = {
    PLOS:   { c: 'C3', pts: 15, t: 'Procedural separation not maintained (no vertical, geographical, DME or time separation)' },
    HOLD2:  { c: 'C3', pts: 15, t: 'Two aircraft in the SAX hold without vertical separation' },
    SIMAPP: { c: 'C3', pts: 8,  t: 'Approach started from SAX less than 6 min after the previous one (landing rate 8 min)' },
    MSA:    { c: 'C1', pts: 10, t: 'Below the minimum altitude (MSA 25 NM / holding 5000 ft)' },
    APW:    { c: 'C1', pts: 8,  t: 'Aircraft inside an active prohibited / restricted area' },
    NORESP: { c: 'C4', pts: 3,  t: 'Pilot call not answered within 60 s' },
    RBERR:  { c: 'C4', pts: 5,  t: 'Incorrect readback not corrected within 30 s' },
    RELLATE:{ c: 'C5', pts: 3,  t: 'TWR release request not answered within 3 min' },
    NOIBR:  { c: 'C5', pts: 4,  t: 'Transferred to TWR before the inbound release was passed (LOA 6.3.2.4)' },
    NOXFR:  { c: 'C5', pts: 4,  t: 'Not transferred to TWR on final (LOA: 10 NM or more)' },
    NOATD:  { c: 'C5', pts: 3,  t: 'Transferred to ACC before the airborne time was passed (LOA 6.1.2.4)' },
    NOVAC:  { c: 'C5', pts: 3,  t: 'FL160 vacated not reported to ACC within 2 min (manual 4.4.4)' },
    NOFAL:  { c: 'C5', pts: 4,  t: 'No estimate and release to Falcon 5 min before ISLAM (LOA 6.2.1)' },
    NOEAT:  { c: 'C5', pts: 3,  t: 'Holding more than 4 min without an expected approach time' }
  };
  const GEO = [[15, 40], [20, 30], [25, 25], [30, 21], [35, 18], [40, 16], [45, 15]];
  const geoMin = (th) => { if (th >= 45) return 15; let m = 40; for (const [a, d] of GEO) if (th >= a) m = d; return m; };
  let A = null;
  const reset = () => { A = { ex: view ? view.ex : 0, err: [], open: {}, done: new Set(), seen: new Set(), lastT: 0, pend: [], apStarts: [] }; };
  const O = { x: 0, y: 0 };
  const dme = (a) => Math.hypot(a.x, a.y);
  // what the aircraft is doing, in the terms the manual uses
  function nav(a) {
    const d = dme(a), rad = brg(O, a);
    if (a.mode === 'HOLD' && a.hold) return { k: a.hold.fix === 'SAX' ? 'hold' : 'holdx', fix: a.hold.fix, d };
    if (a.mode === 'PROC' || a.mode === 'ILS') return { k: 'app', d };
    const m = a.mode === 'DCT' && /^R(\d+)\/(\d+)$/.exec(a.fix || '');
    if (m) {
      const r0 = view.ops === 'N' ? 306 : 157;
      if (+m[1] === r0 && d < 14.5) return { k: 'sid', rad: r0, away: true, d };
      return { k: 'arc', R: +m[2], d, sid: true };
    }
    if (a.mode === 'DCT' && a.fix === 'SAX') return { k: 'trk', rad, away: false, d };
    if (Math.abs(angDiff(a.hdg, rad)) < 12) return { k: 'trk', rad, away: true, d };
    if (Math.abs(angDiff(a.hdg, (rad + 180) % 360)) < 12) return { k: 'trk', rad, away: false, d };
    return { k: 'free', d };
  }
  const onRadial = (n) => n.k === 'trk' || n.k === 'sid';
  function arcVsTrack(arc, t) {
    // 4.5.3.2 c: 25 DME from the arc when flying towards it, 10 DME when flying away
    const towards = (t.d > arc.R && !t.away) || (t.d < arc.R && t.away);
    return Math.abs(t.d - arc.R) >= (towards ? 25 : 10);
  }
  function separated(a, b) {
    const na = nav(a), nb = nav(b);
    if (na.k === 'hold' && nb.k === 'hold') return 'HOLD2';
    for (const [h, o] of [[na, nb], [nb, na]]) {
      if (h.k !== 'hold') continue;
      // 4.5.2: holding over SAX vs traffic established on track; 4.5.3.2 b: arc 10 DME from the holding area (15 DME)
      if (o.k === 'trk' || o.k === 'sid') return o.d >= (o.away ? 10 : 20);
      if (o.k === 'arc') return o.R - 15 >= 10;
      return false;
    }
    // 4.5.4.2 b / 4.5.4.3 b: SIDs are separated from arrivals making the instrument approach
    if ((na.k === 'app' && (nb.k === 'sid' || nb.k === 'arc')) || (nb.k === 'app' && (na.k === 'sid' || na.k === 'arc'))) return true;
    if (na.k === 'app' && nb.k === 'app') return a.ils && b.ils && a.ils.rwy !== b.ils.rwy;
    if (na.k === 'arc' && nb.k === 'arc') { if (Math.abs(na.R - nb.R) >= 10) return true; return longi(a, b); }
    if (na.k === 'arc' && onRadial(nb)) return arcVsTrack(na, nb);
    if (nb.k === 'arc' && onRadial(na)) return arcVsTrack(nb, na);
    if (onRadial(na) && onRadial(nb)) {
      let th = Math.abs(angDiff(na.rad, nb.rad));
      if (th >= 15) return na.d >= geoMin(th) && nb.d >= geoMin(th);
      // same radial: DME longitudinal — 20 NM, or 10 NM when the leader is 20 kt faster; opposite: until passed
      if (na.away !== nb.away) { const closing = na.away ? na.d < nb.d : nb.d < na.d; return !closing; }
      const lead = na.away ? (na.d > nb.d ? a : b) : (na.d < nb.d ? a : b), trail = lead === a ? b : a;
      const need = (lead.gs || 0) - (trail.gs || 0) >= 20 ? 10 : 20;
      return Math.abs(na.d - nb.d) >= need;
    }
    return longi(a, b);
  }
  // fallback: tracks that are not SAX radials — no closer than 10 NM within the next 10 minutes
  function longi(a, b) {
    const d = dist(a, b); if (d < 5) return false;
    const va = P(a.hdg, (a.gs || 200) / 60), vb = P(b.hdg, (b.gs || 200) / 60);
    for (let m = 1; m <= 10; m++) if (dist(add(a, va, m), add(b, vb, m)) < 10) return false;
    return true;
  }
  const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const where = (p) => `SAX R-${pad(Math.round(brg(O, p)) % 360, 3)} / ${Math.round(dme(p))} DME`;
  function snap(inv) {
    const f0 = view.ac.find((a) => a.cs === inv[0]) || O;
    const fx = Object.keys(FIX).filter((k) => dist(FIX[k], f0) < 30).map((k) => ({ n: k, x: Math.round(FIX[k].x * 10) / 10, y: Math.round(FIX[k].y * 10) / 10 }));
    return { t: view.t, inv, fx, ac: view.ac.filter((a) => !a.gnd).map((a) => ({ cs: a.cs, x: Math.round(a.x * 10) / 10, y: Math.round(a.y * 10) / 10, alt: Math.round(a.alt), hdg: Math.round(a.hdg), st: a.st })) };
  }
  function addE(code, inv, extra) {
    const e = ERR[code]; const a = view.ac.find((x) => x.cs === inv[0]);
    A.err.push({ t: view.t, code, cs: inv.join('/'), c: e.c, pts: e.pts, text: e.t + (extra ? ' · ' + extra : ''), where: a && !a.gnd ? where(a) : '', snap: snap(inv) });
    if (A.err.length > 40) A.err.shift();
  }
  function episode(key, active, fire) { const o = A.open[key]; if (active) { if (!o || view.t - o.last > 15) fire(); A.open[key] = { last: view.t }; } }
  const once = (key, fire) => { if (!A.done.has(key)) { A.done.add(key); fire(); } };
  const lv = (ft) => (ft >= 14500 ? 'FL' + Math.round(ft / 100) : Math.round(ft / 100) * 100 + ' ft');
  function tick() {
    if (!view || role !== 'ctl') return;
    if (!A || A.ex !== view.ex || view.t < A.lastT) reset();
    if (!view.run || view.t === A.lastT) return; A.lastT = view.t;
    const air = view.ac.filter((a) => !a.gnd && a.alt > 700 && a.kind !== 'V');
    for (let i = 0; i < air.length; i++) for (let j = i + 1; j < air.length; j++) {
      const a = air[i], b = air[j], dv = Math.abs(a.alt - b.alt);
      const key = [a.cs, b.cs].sort().join('/');
      const r = dv < 950 ? separated(a, b) : true;
      episode('L' + key, r !== true, () => addE(r === 'HOLD2' ? 'HOLD2' : 'PLOS', [a.cs, b.cs], `${dist(a, b).toFixed(1)} NM / ${Math.round(dv / 100) * 100} ft`));
    }
    for (const a of view.ac) {
      if (a.gnd) {
        if (a.rq && !a.relT && view.t - a.rq > 180) once('R' + a.cs, () => addE('RELLATE', [a.cs]));
        continue;
      }
      const n = nav(a), d = dme(a);
      const climbingOut = a.kind === 'D' && d < 15 && a.tAlt > a.alt;
      const minAlt = n.k === 'hold' ? 5000 : (d <= 25 ? 3000 : 4000);
      if (a.alt > 300 && n.k !== 'app' && !climbingOut && !(a.mode === 'DCT' && a.tAlt === 3000 && ['SENAN', 'LORAM', 'TAVNI'].includes(a.fix)))
        episode('M' + a.cs, a.alt < minAlt - 60, () => addE('MSA', [a.cs], lv(a.alt)));
      for (const ar of AREAS) if (ar.id !== 'OED602') episode('A' + ar.id + a.cs, inArea(ar, a) && a.alt < ar.top, () => addE('APW', [a.cs], ar.id));
      // approach starts from SAX: landing rate 8 min
      if (a.apT && !A.apStarts.find((x) => x.cs === a.cs && x.t === a.apT)) {
        const prev = A.apStarts.filter((x) => x.cs !== a.cs).sort((x, y) => y.t - x.t)[0];
        A.apStarts.push({ cs: a.cs, t: a.apT });
        if (prev && a.apT - prev.t < 360) addE('SIMAPP', [a.cs, prev.cs], `${Math.round((a.apT - prev.t) / 60)} min`);
      }
      // transfer to TWR: on the localizer, 10 NM or more; only after the inbound release
      if (a.kind === 'A' && a.st === 2 && !a.ibr) once('I' + a.cs, () => addE('NOIBR', [a.cs]));
      if (a.ils && a.ils.loc && a.st !== 2 && RWY[a.ils.rwy] && dist(a, RWY[a.ils.rwy].thr) < 7) once('X' + a.cs, () => addE('NOXFR', [a.cs]));
      if (a.kind === 'D' && a.st === 2 && !a.atd) once('T' + a.cs, () => addE('NOATD', [a.cs]));
      // 4.4.4: report FL160 vacated
      if (a.kind === 'A') {
        A.v160 = A.v160 || {}; A.hi = A.hi || {};
        if (a.alt >= 15900) A.hi[a.cs] = 1;
        else if (A.hi[a.cs] && A.v160[a.cs] == null) A.v160[a.cs] = view.t;
        if (A.v160[a.cs] != null && !a.vac && view.t - A.v160[a.cs] > 120) once('V' + a.cs, () => addE('NOVAC', [a.cs]));
      }
      if (a.exit === 'ISLAM' && !a.fal && FIX.ISLAM && dist(a, FIX.ISLAM) < Math.max(10, ((a.gs || 250) / 60) * 5)) once('F' + a.cs, () => addE('NOFAL', [a.cs]));
      if (n.k === 'hold' && a.kind === 'A' && !a.eat && !a.app && a.sq !== '7600') {
        A.hold = A.hold || {}; if (A.hold[a.cs] == null) A.hold[a.cs] = view.t;
        if (view.t - A.hold[a.cs] > 240) once('E' + a.cs, () => addE('NOEAT', [a.cs]));
      }
    }
    // radio
    const F = typeof FREQ !== 'undefined' ? FREQ : [];
    for (const m of F) {
      if (A.seen.has(m.i)) continue; A.seen.add(m.i);
      if (m.f !== 'APP' && view.ac.find((a) => a.cs === m.f) && !/, (\w+ AT \d\d,|BEGINNING PROCEDURE TURN|ESTABLISHED |MAINTAINING |SAX, LEAVING)/.test(m.x)) {
        const prev = F.filter((x) => x.f === 'APP' && x.to === m.f && x.t <= m.t && m.t - x.t < 20);
        if (!prev.length) A.pend.push({ cs: m.f, t: m.t });
      }
    }
    A.pend = A.pend.filter((p) => {
      if (F.some((x) => x.f === 'APP' && x.to === p.cs && x.t >= p.t)) return false;
      if (!view.ac.find((a) => a.cs === p.cs)) return false;
      if (view.t - p.t > 60) { addE('NORESP', [p.cs]); return false; }
      return true;
    });
    window.__rbFaults = (window.__rbFaults || []).filter((f) => {
      const fixd = F.some((x) => x.f === 'APP' && x.to === f.cs && x.t >= f.t && (f.kind === 'qnh' ? /QNH/.test(x.x) : /HEADING|\b[LRH]\d{3}\b/.test(x.x + ' ' + x.c)));
      if (fixd) return false;
      if (view.t - f.t > 30) { addE('RBERR', [f.cs], f.kind === 'qnh' ? 'QNH omitted' : 'wrong heading'); return false; }
      return true;
    });
    draw_();
  }
  const ded = () => A.err.reduce((s, e) => s + e.pts, 0);
  window.__apsAssess = function () {
    if (!A || role !== 'ctl') return null;
    const byC = {}; for (const e of A.err) byC[e.c] = (byC[e.c] || 0) + e.pts;
    const sc = Math.max(0, 100 - ded());
    return { score: sc, pass: sc >= PASS, errors: A.err.length, deductions: byC, list: A.err,
      detail: A.err.map((e) => `${fmtT(e.t)} ${e.cs} ${e.text} (${e.c} -${e.pts}) ${e.where}`).join(' | ') };
  };
  window.__appSeparated = (a, b) => separated(a, b);
  window.__appNav = (a) => nav(a);
  function draw_() {
    const side = document.getElementById('side'); if (!side || role !== 'ctl') return;
    let c = document.getElementById('apsAssess');
    if (!c) { c = document.createElement('div'); c.className = 'card'; c.id = 'apsAssess'; const solo = document.getElementById('soloCard'); (solo ? solo.after(c) : side.prepend(c)); }
    const sc = Math.max(0, 100 - ded());
    c.innerHTML = `<div class="cardh"><h3 style="margin:0">Automatic assessment</h3><b style="color:${sc >= PASS ? 'var(--ok,#58d19a)' : 'var(--alarm,#ff5d4f)'}">${sc} / 100</b></div>
      <div class="note">Pass mark ${PASS}. Separation per the APP Procedural Manual 4.5; coordination per the LOAs. Each error is saved with the traffic picture so your instructor can check it.</div>
      <div class="log" style="max-height:140px;overflow:auto">${A.err.slice().reverse().map((e) => `<div>${fmtT(e.t)} <b>${e.cs}</b> ${e.text} <span style="color:var(--alarm,#ff5d4f)">${e.c} −${e.pts}</span> <span class="fb">${e.where}</span></div>`).join('') || '<div class="fb">No errors so far</div>'}</div>`;
  }
  setInterval(() => { try { tick(); } catch (e) { console.warn(e); } }, 1000);
  const _bs = window.buildSide;
  window.buildSide = function () { const r = _bs.apply(this, arguments); try { if (A) draw_(); } catch (e) {} return r; };
})();
