/* SACA TWR — aerodrome control simulator for Falcon Intl (OEGP).
   Built on the Aerodrome Control Operating Manual v2.0: runways 28R/10L and 28L/10R, taxiways A–H,
   aprons 1–4, CTR 10 NM, VFR points REEMA/AMMAR, radar SIDs A1/B1, LOA TWR–GND–APP, strip boards.
   Computer pilots read back and act on voice or typed instructions; the position the trainee does
   not work is run by a computer controller. Results go to the portal training record. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n, w) => String(n).padStart(w, '0');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const NM = 1852, ELEV = 2125, KT = 0.5144;
  const FREQ = { GND: { n: 'FALCON GROUND', f: '121.9' }, TWR: { n: 'FALCON TOWER', f: '118.0' }, APP: { n: 'FALCON APPROACH', f: '124.0' } };
  const TEL = { SVA: 'SAUDIA', NAS: 'NAS EXPRESS', FAD: 'FLYADEAL', UAE: 'EMIRATES', QTR: 'QATARI', ETD: 'ETIHAD', KAC: 'KUWAITI', GFA: 'GULF AIR', MSR: 'EGYPTAIR', RJA: 'JORDANIAN', PIA: 'PAKISTAN', THY: 'TURKISH', RSI: 'AIR SPHINX', RSF: 'RSAF' };
  const tel = (cs) => (/^HZ/.test(cs) ? 'HZ-' + cs.slice(2) : (TEL[cs.slice(0, 3)] ? TEL[cs.slice(0, 3)] + ' ' + cs.slice(3) : cs));
  const SPAN = { C172: 11, P28A: 11, DA42: 13.5, A320: 36, A321: 36, A20N: 36, B738: 36, A333: 60, B77W: 65, B788: 60, A388: 80, B744: 64, B747: 64, A343: 60, A340: 60, C130: 40 };

  /* ================= aerodrome geometry (metres; x along the runways towards 102°, y towards 012°) ================= */
  const vec = (h) => { const r = (h - 102) * Math.PI / 180; return { x: Math.cos(r), y: -Math.sin(r) }; };
  const hdgOf = (dx, dy) => (((102 + Math.atan2(-dy, dx) * 180 / Math.PI) % 360) + 360) % 360;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const HALF = 1800, RY = { N: 495, S: -495 }, A_Y = 865, B_Y = 695, ST_Y = 1010;
  const XW = { C: 1760, D: 1240, E: 975, F: -950, G: -1420, H: -1760 };
  const RWY = {
    '28R': { s: 'N', th: { x: HALF, y: RY.N }, d: -1, hdg: 282, end: 'C' }, '10L': { s: 'N', th: { x: -HALF, y: RY.N }, d: 1, hdg: 102, end: 'H' },
    '28L': { s: 'S', th: { x: HALF, y: RY.S }, d: -1, hdg: 282, end: 'C' }, '10R': { s: 'S', th: { x: -HALF, y: RY.S }, d: 1, hdg: 102, end: 'H' },
  };
  const STRIP_NAME = { N: '28R/10L', S: '28L/10R' };
  const GPE = { x: -190, y: -730 };
  const fromGPE = (rad, nm) => { const v = vec(rad); return { x: GPE.x + v.x * nm * NM, y: GPE.y + v.y * nm * NM }; };
  const PTS = { REEMA: fromGPE(350, 10), AMMAR: fromGPE(170, 10), FACTORY: fromGPE(350, 5.4), STADIUM: fromGPE(170, 4.5), ASKOT: fromGPE(360, 5) };
  const STANDS = {};
  const addSt = (id, x) => { STANDS[id] = { id, x, y: ST_Y }; };
  addSt('1-1', 2160); addSt('1-2', 2080);
  for (let i = 1; i <= 10; i++) addSt('2-' + i, 1875 - (i - 1) * 64);
  for (let i = 1; i <= 20; i++) addSt('3-' + i, 1110 - (i - 1) * 92);
  for (let i = 21; i <= 27; i++) addSt('3-' + i, -760 - (i - 21) * 80);
  for (let i = 1; i <= 5; i++) addSt('4-' + i, -1530 - (i - 1) * 115);

  // taxi graph
  const N = {}, ADJ = {};
  const node = (id, x, y, k, lab) => { N[id] = { id, x, y, k, lab }; ADJ[id] = ADJ[id] || []; return id; };
  const edge = (a, b, tw) => { const d = dist(N[a], N[b]); ADJ[a].push({ to: b, tw, d }); ADJ[b].push({ to: a, tw, d }); };
  for (const k in XW) {
    const x = XW[k];
    node(k + '_A', x, A_Y, 'A', 'A/' + k); node(k + '_B', x, B_Y, 'B', 'B/' + k);
    node(k + '_HN', x, RY.N + 110, 'hold', 'holding point ' + k + ' RWY 28R/10L'); node(k + '_RN', x, RY.N, 'rwy', 'RWY 28R/10L at ' + k);
    node(k + '_HM', x, RY.N - 110, 'hold', 'holding point ' + k + ' south of 28R/10L'); node(k + '_HS', x, RY.S + 110, 'hold', 'holding point ' + k + ' RWY 28L/10R');
    node(k + '_RS', x, RY.S, 'rwy', 'RWY 28L/10R at ' + k);
    edge(k + '_A', k + '_B', k); edge(k + '_B', k + '_HN', k); edge(k + '_HN', k + '_RN', k); edge(k + '_RN', k + '_HM', k); edge(k + '_HM', k + '_HS', k); edge(k + '_HS', k + '_RS', k);
  }
  N.F_A.x = XW.F - 120; // taxiway F joins A at an angle
  const spine = (ids, tw) => { ids.sort((a, b) => N[a].x - N[b].x); for (let i = 1; i < ids.length; i++) edge(ids[i - 1], ids[i], tw); };
  const aIds = Object.keys(XW).map((k) => k + '_A');
  for (const s of Object.values(STANDS)) { node('SA_' + s.id, s.x, A_Y, 'A', 'A abeam stand ' + s.id); node('S_' + s.id, s.x, ST_Y, 'stand', 'stand ' + s.id); edge('SA_' + s.id, 'S_' + s.id, 'stand'); aIds.push('SA_' + s.id); }
  node('A_W', -2050, A_Y, 'A', 'A west'); node('A_E', 2250, A_Y, 'A', 'A east'); aIds.push('A_W', 'A_E');
  spine(aIds, 'A'); spine(Object.keys(XW).map((k) => k + '_B'), 'B');
  spine(Object.keys(XW).map((k) => k + '_RN'), 'RWYN'); spine(Object.keys(XW).map((k) => k + '_RS'), 'RWYS');
  const rwyNodeStrip = (id) => (N[id] && N[id].k === 'rwy' ? (id.endsWith('_RN') ? 'N' : 'S') : null);

  function route(from, to, via, avoid, pref) {
    via = (via || []).map((v) => v.toUpperCase()); avoid = avoid || null;
    const D = { [from]: 0 }, P = {}, Q = new Set([from]), done = new Set();
    while (Q.size) {
      let u = null; for (const q of Q) if (u === null || D[q] < D[u]) u = q;
      Q.delete(u); if (u === to) break; done.add(u);
      for (const e of ADJ[u]) {
        if (done.has(e.to) || (avoid && avoid.has(e.to) && e.to !== to) || (avoid && /^RWY/.test(e.tw))) continue;
        let w = e.d;
        if (!via.length && pref && (e.tw === 'A' || e.tw === 'B') && e.tw !== pref) w *= 1.5;
        if (e.tw === 'RWYN' || e.tw === 'RWYS') w *= 60;
        else if (e.tw === 'stand') w *= (e.to === to || u === from ? 1 : 40);
        else if (via.length && !via.includes(e.tw)) w *= e.tw.length === 1 && 'CDEFGH'.includes(e.tw) && !['A', 'B'].includes(e.tw) ? 1.6 : 4;
        if (D[u] + w < (D[e.to] ?? Infinity)) { D[e.to] = D[u] + w; P[e.to] = u; Q.add(e.to); }
      }
    }
    if (from !== to && !P[to]) return null;
    const path = [to]; while (path[0] !== from) path.unshift(P[path[0]]);
    return path;
  }
  function viaOf(path) { const out = []; for (let i = 1; i < path.length; i++) { const tw = (ADJ[path[i - 1]].find((e) => e.to === path[i]) || {}).tw; if (tw && tw !== 'stand' && !/^RWY/.test(tw) && out[out.length - 1] !== tw) out.push(tw); } return out; }
  const nearestNode = (p, kinds) => { let b = null, bd = 1e9; for (const id in N) { if (kinds && !kinds.includes(N[id].k)) continue; const d = dist(N[id], p); if (d < bd) { bd = d; b = id; } } return b; };

  /* ================= state ================= */
  const EX = window.TWR_EX || [];
  let ex = EX[0], sim = null, run = false, speed = 1, pos = 'BOTH', me = null;
  let selCs = null, showLbl = true;
  try { pos = localStorage.getItem('twr-pos') || 'BOTH'; } catch (e) {}
  const trainee = (f) => (pos === 'DEMO' ? false : pos === 'BOTH' ? f === 'GND' || f === 'TWR' : pos === f);
  let BOT_AS_TRAINEE = false;
  const botFreq = (f) => (f === 'GND' || f === 'TWR') && (!trainee(f) || BOT_AS_TRAINEE);
  const opsDep = () => (ex.ops === '10' ? '10L' : '28R');
  const opsVfr = () => (ex.ops === '10' ? '10R' : '28L');
  const windTxt = () => { const [d, s] = String(ex.wind || '280/10').split('/'); return `WIND ${pad(+d, 3)} DEGREES ${+s} KNOTS`; };

  function newSim() {
    const s = { t: 0, gaT: {}, coord: [], ghost: {}, closed: {}, evDone: {}, alerted: {}, later: [], ac: [], freq: [], err: [], open: {}, lastDep: { N: null, S: null }, seq: 0, logId: null, ended: false, rng: 7 };
    s.faultPlan = new Set();
    const n = +ex.faults || 0;
    const rows = ex.traffic.filter((r) => /^(DEP|ARR)$/.test(r.kind));
    for (let i = 0; i < n && rows.length; i++) s.faultPlan.add(rows[(i * 3 + 1) % rows.length].cs);
    for (const r of ex.traffic) {
      const a = { row: r, cs: r.cs, type: r.type || 'A320', wake: r.wake || 'M', kind: r.kind, st: 'wait', freq: null, x: 0, y: 0, alt: ELEV, hdg: 282, spd: 0,
        stand: r.stand, sq: r.sq || '', rwy: r.rwy || (/^(VFR|CCT)/.test(r.kind) ? opsVfr() : opsDep()), xr: {}, req: null, path: null, pi: 0, flags: {}, legs: null, times: {} };
      if (a.kind === 'VFRDEP' || a.kind === 'CCT') a.rwy = r.rwy || opsVfr();
      if (a.kind === 'VFRARR' || a.kind === 'CCT') a.rwy = opsVfr();   // VFR arrivals and circuits: 28L only (10R easterly)
      a.circuits = +r.circuits || 0;
      s.ac.push(a);
    }
    return s;
  }
  const acOf = (cs) => sim && sim.ac.find((a) => a.cs === cs);
  const live = () => sim.ac.filter((a) => a.st !== 'wait' && a.st !== 'gone');
  const fmtT = (s) => pad(Math.floor(s / 60), 2) + ':' + pad(Math.floor(s % 60), 2);
  const clockHHMM = (s) => { const base = 9 * 3600; const v = Math.floor(base + s); return pad(Math.floor(v / 3600) % 24, 2) + pad(Math.floor(v / 60) % 60, 2); };

  /* ================= speech out ================= */
  let voices = [], muted = false, vspeed = 1.15;
  try { muted = localStorage.getItem('twr-mute') === '1'; vspeed = +(localStorage.getItem('voice-speed') || 1.15); } catch (e) {}
  const NOVELTY = /\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Junior|Kathy|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function loadVoices() { try { const all = speechSynthesis.getVoices().filter((v) => /^en[-_](US|GB|AU|IE|IN|ZA|NZ)/i.test(v.lang) && !NOVELTY.test(v.name)); const good = all.filter((v) => /enhanced|premium|natural|neural|siri|google|microsoft/i.test(v.name + ' ' + (v.voiceURI || ''))); voices = (good.length ? good : all).slice(0, 8); } catch (e) {} }
  let atcVoice = null;
  function loadAtcVoice() {
    try {
      const en = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name));
      const local = en.filter((v) => v.localService);
      atcVoice = local.find((v) => /david|mark|guy|ryan|daniel|alex|george|james|male/i.test(v.name)) || local[0] || en.find((v) => /male/i.test(v.name)) || en[0] || null;
    } catch (e) { atcVoice = null; }
  }
  if (window.speechSynthesis) { loadVoices(); loadAtcVoice(); speechSynthesis.onvoiceschanged = () => { loadVoices(); loadAtcVoice(); }; }
  let unlocked = false;
  const unlock = () => { if (unlocked || !window.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); unlocked = true; } catch (e) {} };
  ['click', 'touchend', 'pointerup', 'keydown'].forEach((ev) => document.addEventListener(ev, unlock, true));
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const DW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner'];
  const NATO = { A: 'alfa', B: 'bravo', C: 'charlie', D: 'delta', E: 'echo', F: 'foxtrot', G: 'golf', H: 'hotel', I: 'india', J: 'juliett', K: 'kilo', L: 'lima', M: 'mike', N: 'november', O: 'oscar', P: 'papa', Q: 'quebec', R: 'romeo', S: 'sierra', T: 'tango', U: 'uniform', V: 'victor', W: 'whiskey', X: 'x-ray', Y: 'yankee', Z: 'zulu' };
  const spell = (w) => [...w].map((c) => (/\d/.test(c) ? DW[c] : NATO[c] || c)).join(' ');
  function thousands(n) { const th = Math.floor(n / 1000), h = Math.round((n % 1000) / 100); if (n % 100 !== 0 || n < 1000) return spell(String(n)); return DW[th].replace('niner', 'nine') + ' thousand' + (h ? ' ' + DW[h].replace('niner', 'nine') + ' hundred' : ''); }
  function spoken(text) {
    let s = ' ' + text.toUpperCase() + ' ';
    s = s.replace(/\bHZ-?([A-Z]{3})\b/g, (_, l) => 'HOTEL ZULU ' + spell(l));
    s = s.replace(/\b(\d{2})([LRC])\b/g, (_, d, l) => spell(d) + ' ' + ({ L: 'left', R: 'right', C: 'center' })[l]);
    s = s.replace(/\bSTAND (\d)-(\d{1,2})\b/g, (_, a, b) => 'STAND ' + spell(a) + ' ' + spell(b));
    s = s.replace(/\b(\d{4,5}) FEET/g, (_, n) => thousands(+n) + ' FEET');
    s = s.replace(/\b(\d{3})\.(\d)\b/g, (_, a, b) => spell(a) + ' decimal ' + spell(b));
    s = s.replace(/\b((?:CLEARED|CLEARANCE|DESTINATION|TO|FROM)\s+)([A-Z]{4})\b/g, (m, a, w) => (/^O[A-Z]{3}$/.test(w) && !/^(OVER)$/.test(w) ? a + spell(w) : m));
    s = s.replace(/\b(HOLDING POINT|VIA|VACATE VIA|TAXIWAY|INFORMATION)\s+([A-H])((?:\s+[A-H])*)\b/g, (m, w, a, rest) => w + ' ' + [a, ...rest.trim().split(/\s+/).filter(Boolean)].map((c) => NATO[c]).join(' '));
    s = s.replace(/\b(ALFA|BRAVO) (ONE) (DEPARTURE)/g, '$1 $2 $3');
    s = s.replace(/\b(U?[ABGLMNRVW])(\d{1,3})\b/g, (w) => spell(w));
    s = s.replace(/\b\d+\b/g, (n) => spell(n));
    return s.toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function speak(text, who) {
    return new Promise((res) => {
      if (muted || !window.speechSynthesis) { setTimeout(res, 600 + text.length * 35 / speed); return; }
      const u = new SpeechSynthesisUtterance(spoken(text));
      const isAtc = /^ATC-/.test(who);
      if (isAtc && !atcVoice) loadAtcVoice();
      const v = isAtc ? atcVoice : voices.length ? voices[hash(who) % voices.length] : null;
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = Math.min(2, vspeed * (IOS ? 1.08 : 1)); u.pitch = isAtc ? 1 : 0.95 + (hash(who) % 3) * 0.05;
      let fin = false, started = false; const done = () => { if (!fin) { fin = true; res(); } };
      // a voice that fails (or never starts) is retried once with the browser's default voice
      const retry = () => { if (fin || started || u.__retry) return; const r = new SpeechSynthesisUtterance(u.text); r.__retry = true; r.lang = 'en-US'; r.rate = u.rate; r.onend = done; r.onerror = done; try { speechSynthesis.cancel(); speechSynthesis.speak(r); } catch (e) { done(); } };
      u.onstart = () => { started = true; }; u.onend = done; u.onerror = (e) => { if (!started && e && e.error !== 'interrupted' && e.error !== 'canceled') retry(); else done(); };
      speechSynthesis.speak(u);
      setTimeout(() => { if (!started && !fin && speechSynthesis.speaking === false) retry(); }, 1500);
      setTimeout(done, 3000 + text.length * 110 / vspeed);
    });
  }
  const radioQ = []; let radioBusy = false, ptt = false;
  function radio(fn) { radioQ.push(fn); pump(); }
  async function pump() { if (radioBusy) return; radioBusy = true; while (radioQ.length) { while (ptt) await sleep(250); const fn = radioQ.shift(); try { await fn(); } catch (e) { console.warn(e); } await sleep(500); } radioBusy = false; }
  function logTx(f, who, text, ctl) { sim.freq.push({ t: sim.t, f, who, text, ctl }); if (sim.freq.length > 200) sim.freq.shift(); drawFreq(); }
  function pilotSay(a, text, f) {
    const fr = f || a.freq;
    if (a && a.rcf) return;
    radio(async () => { if (!a || a.st === 'gone') return; logTx(fr, a.cs, text, false); if (hearFreq(fr)) await speak(text, a.cs); else await sleep(400); });
  }
  let autoVoice = true; try { autoVoice = localStorage.getItem('twr-autovoice') !== '0'; } catch (e) {}
  const hearFreq = (f) => trainee(f) || pos === 'DEMO' || (autoVoice && (f === 'GND' || f === 'TWR'));
  function ctlSay(f, cs, text, byBot) {
    if (!byBot) { logTx(f, f === 'GND' ? 'GND' : 'TWR', text, true); return; }
    radio(async () => { logTx(f, 'AUTO ' + f, text, true); if (autoVoice || pos === 'DEMO') await speak(text, 'ATC-' + f); else await sleep(300); });
  }

  /* ================= pilot requests and calls ================= */
  const call = (a, f) => FREQ[f].n + ', ' + tel(a.cs);
  function request(a, k, text) { if (a.rcf) return; a.req = { k, t: sim.t, text, f: a.freq, n: 0 }; pilotSay(a, text); }
  function clearReq(a, ...ks) { if (a.req && (!ks.length || ks.includes(a.req.k))) a.req = null; }

  function activate(a) {
    const r = a.row;
    if (/DEP|CCT|REPO/.test(a.kind)) {
      const s = STANDS[a.stand] || STANDS['3-1']; a.x = s.x; a.y = s.y; a.hdg = 12; a.node = 'S_' + s.id; a.st = 'stand'; a.freq = 'GND'; a.alt = ELEV;
      a.times.H = sim.t;
      const info = r.wx ? 'REQUEST DEPARTURE INFORMATION' : `INFORMATION ${ex.atis}`;
      if (a.kind === 'DEP') request(a, 'SU', `${call(a, 'GND')}, STAND ${a.stand}, ${info}, REQUEST START UP AND ATC CLEARANCE TO ${r.dest || 'OEJN'}`);
      else if (a.kind === 'REPO') request(a, 'SU', `${call(a, 'GND')}, STAND ${a.stand}, REQUEST START UP AND PUSH BACK FOR REPOSITION TO STAND ${r.to}`);
      else if (a.kind === 'VFRDEP') request(a, 'TAXI', `${call(a, 'GND')}, ${a.type}, STAND ${a.stand}, ${info}, VFR TO ${r.dest || 'OETB'} VIA ${r.exit || 'REEMA'}, REQUEST TAXI AND ATC CLEARANCE`);
      else request(a, 'TAXI', `${call(a, 'GND')}, ${a.type}, STAND ${a.stand}, ${info}, REQUEST TAXI FOR ${a.circuits || 1} CIRCUIT${(a.circuits || 1) > 1 ? 'S' : ''}`);
    } else if (a.kind === 'ARR') {
      const R = RWY[a.rwy]; const d = 12 * NM;
      a.x = R.th.x - R.d * d; a.y = R.th.y; a.hdg = R.hdg; a.alt = ELEV + 12 * 318 + 50; a.spd = 160; a.st = 'app'; a.freq = 'APP'; a.flags.dist = d;
    } else if (a.kind === 'VFRARR') {
      const radl = r.entry === 'AMMAR' ? 170 : 350; const ent = PTS[r.entry || 'REEMA']; const out = fromGPE(radl, 14.5);
      // VFR traffic waits outside the CTR until cleared to enter, then reports over the entry point
      a.x = out.x; a.y = out.y; a.alt = 4500; a.spd = 100; a.st = 'air'; a.freq = 'APP';
      a.legs = [{ p: fromGPE(radl, 11), alt: 4500, name: 'gate', gate: true }, { p: ent, alt: 4500, name: r.entry || 'REEMA', over: true }];
      a.hdg = hdgOf(ent.x - out.x, ent.y - out.y);
    }
  }
  // the time of each row is the first call: arrivals appear earlier on the approach frequency
  function spawnTime(a) { const t = +a.row.t || 0; if (a.kind === 'ARR') return Math.max(0, t - 45); if (a.kind === 'VFRARR') return Math.max(0, t - 40); return t; }

  /* ================= controller instructions ================= */
  const CODES = 'SU CLR PB TX HP CONT XR HS CT CG CA LU CTO CNL CLL CAP GA VAC JDW JBS JST TGO AJC REP SQ TFC SEQ SB ORB EXT WX ENT RQC RMD ALERT LSG LSR LFG LFR LFW'.split(' ');
  function parseTyped(line) {
    const s = line.toUpperCase().replace(/,/g, ' ').trim(); const tk = s.split(/\s+/); if (!tk[0]) return null;
    const cs = tk[0]; const rest = tk.slice(1); const cmds = []; let cur = null;
    for (const t of rest) {
      if (CODES.includes(t) || t === 'CTOI') { cur = { c: t === 'CTOI' ? 'CTO' : t, a: [] }; if (t === 'CTOI') cur.imm = true; cmds.push(cur); }
      else if (cur) cur.a.push(t);
    }
    return { cs, cmds };
  }
  // a command for an aircraft from the trainee or the computer controller
  const AWY_RE = /^U?[ABGLMNRVW]\d{1,3}$/;
  function routeTxt(a) {
    const tk = String(a.row.route || '').toUpperCase().split(/\s+/).filter(Boolean);
    const awy = tk.filter((t) => AWY_RE.test(t)), pts = tk.filter((t) => !AWY_RE.test(t));
    return awy.length ? awy.map((w, i) => w + (pts[i] ? ' ' + pts[i] : '')).join(' ') : pts.join(' ');
  }
  function clrTxt(a) { const sid = a.rwy.startsWith('28') ? 'ALFA ONE' : 'BRAVO ONE'; const r = routeTxt(a); return `CLEARED TO ${a.row.dest || 'OEJN'} VIA ${sid} DEPARTURE${r ? ', ' + r : ''}, CLIMB 6000 FEET, SQUAWK ${a.sq}`; }
  function landline(a, by) {
    if (a.flags.rqc) return;
    a.flags.rqc = sim.t; logTx('TEL', by === 'bot' ? 'AUTO GND' : 'GND → APP', `REQUEST CLEARANCE FOR ${a.cs} TO ${a.row.dest || ''}`, true);
    later(12 + Math.random() * 8, () => { a.flags.appClr = true; logTx('TEL', 'APP', `${a.cs} ${clrTxt(a)}`, false); });
  }
  function issue(cs, cmds, by) {
    const a = acOf(cs);
    if (a && cmds.length && cmds.every((c) => c.c === 'RQC')) { if (a.kind === 'DEP' && !a.flags.airborne) { landline(a, by); return true; } return false; }
    if (a && cmds.some((c) => c.c === 'ALERT')) { if (a.emer) alertArff(a, by); cmds = cmds.filter((c) => c.c !== 'ALERT'); if (!cmds.length) return true; }
    if (a && cmds.some((c) => LIGHTS[c.c])) { if (by === 'bot' || trainee('TWR') || trainee('GND')) { cmds.filter((c) => LIGHTS[c.c]).forEach((c) => lightGun(a, c.c, by)); } return true; }
    cmds = cmds.filter((c) => c.c !== 'RQC');
    const bot = by === 'bot';
    if (!a || a.st === 'wait' || a.st === 'gone') { if (!bot) showParsed(`${cs}: no such aircraft on frequency`); return false; }
    const f = a.freq;
    if (!bot && !trainee(f)) { showParsed(`${cs} is on ${f === 'APP' ? 'APPROACH' : f === 'GND' ? 'GROUND' : 'TOWER'} frequency, not yours`); return false; }
    const parts = [], rb = [], fx = [];
    a.suInMsg = cmds.some((c) => c.c === 'SU');   // "push back and start up approved" in one message
    for (const c of cmds) { const r = build(a, c, by); if (!r) continue; if (r.say) parts.push(r.say); if (r.rb) rb.push(r.rb); if (r.fx) fx.push(r.fx); if (r.bad) { rb.length = 0; rb.push(r.bad); fx.length = 0; break; } }
    if (!parts.length) { if (!bot) showParsed(`${cs}: instruction not understood`); return false; }
    const ctlText = tel(cs) + ', ' + parts.join(', ');
    ctlSay(f, cs, ctlText, bot);
    if (!bot) { a.lastCtl = sim.t; checkCorrection(a, cmds); }
    // read-back fault: wrong runway/holding point/squawk, once per planned aircraft
    let rbText = rb.join(', ');
    if (!bot && sim.faultPlan.has(a.cs) && !a.flags.faultDone) {
      const fz = faultText(a, rbText, cmds); if (fz) { rbText = fz.text; a.flags.faultDone = true; a.fault = { t: sim.t, code: fz.code, text: fz.what }; }
    }
    if (a.rcf) { logTx(f, a.cs, '— no reply (radio failure, squawk 7600) —', false); return true; }
    radio(async () => { await sleep(700 / Math.max(1, speed / 2)); if (a.st === 'gone') return; logTx(f, a.cs, (rbText || 'ROGER') + ', ' + tel(a.cs), false); if (hearFreq(f)) await speak((rbText || 'ROGER') + ', ' + tel(a.cs), a.cs); });
    for (const fn of fx) fn();
    return true;
  }
  function faultText(a, text, cmds) {
    const c = cmds[0] && cmds[0].c;
    if (c === 'CLR' && /SQUAWK (\d{4})/.test(text)) { const sq = text.match(/SQUAWK (\d{4})/)[1]; const bad = sq.slice(0, 2) + sq[3] + sq[2]; return { text: text.replace('SQUAWK ' + sq, 'SQUAWK ' + bad), code: 'CLR', what: 'squawk ' + bad + ' instead of ' + sq }; }
    if (c === 'TX' && /HOLDING POINT ([A-H]) RUNWAY (\d\d[LR])/.test(text)) { const m = text.match(/RUNWAY (\d\d)([LR])/); const other = m[1] + (m[2] === 'L' ? 'R' : 'L'); return { text: text.replace(/RUNWAY \d\d[LR]/, 'RUNWAY ' + other), code: 'TX', what: 'runway ' + other + ' instead of ' + m[1] + m[2] }; }
    if ((c === 'CLL' || c === 'CTO') && /RUNWAY (\d\d)([LR])/.test(text)) { const m = text.match(/RUNWAY (\d\d)([LR])/); const other = m[1] + (m[2] === 'L' ? 'R' : 'L'); return { text: text.replace(/RUNWAY \d\d[LR]/, 'RUNWAY ' + other), code: c, what: 'runway ' + other + ' instead of ' + m[1] + m[2] }; }
    return null;
  }
  function checkCorrection(a, cmds) { if (a.fault && cmds.some((c) => c.c === a.fault.code) && sim.t - a.fault.t > 0.5) { a.fault = null; } }

  const rwyArg = (args, dflt) => { const r = (args || []).find((x) => /^\d\d[LR]$/.test(x)); return r || dflt; };
  function build(a, c, by) {
    const A = c.a || [];
    switch (c.c) {
      case 'SU':
        if (!/^(DEP|REPO)$/.test(a.kind) || a.st !== 'stand') return { bad: 'SAY AGAIN' , say: 'START UP APPROVED' };
        if (a.kind === 'REPO') return { say: 'START UP APPROVED', rb: 'START UP APPROVED', fx: () => { a.flags.su = true; clearReq(a, 'SU'); a.flags.wantPush = sim.t + 30; } };
        return { say: 'START UP APPROVED', rb: 'START UP APPROVED', fx: () => { a.flags.su = true; a.times.H = a.times.H || sim.t; afterClr(a); } };
      case 'CLR': {
        if (!/DEP/.test(a.kind) || a.flags.airborne) return { say: 'CLEARED', bad: 'SAY AGAIN' };
        if (a.kind === 'VFRDEP') { const t = `CLEARED TO LEAVE CONTROL ZONE VIA ${a.row.exit || 'REEMA'}, 4500 FEET OR BELOW, SQUAWK ${a.sq}`; return { say: t, rb: t, fx: () => { a.flags.clr = true; a.times.I = sim.t; } }; }
        const sid = a.rwy.startsWith('28') ? 'ALFA ONE' : 'BRAVO ONE';
        if (a.row.appClr && !a.flags.appClr && by !== 'bot' && trainee(a.freq)) err('CLRAPP', [a.cs], 'clearance not yet obtained from APPROACH');
        const t = clrTxt(a);
        return { say: t, rb: t, fx: () => { a.flags.clr = true; a.times.I = sim.t; afterClr(a); } };
      }
      case 'PB': {
        if (a.st !== 'stand') return { say: 'PUSH BACK APPROVED', bad: 'SAY AGAIN, WE ARE NOT ON STAND' };
        if (!a.flags.su && !a.suInMsg && /^(DEP|REPO)$/.test(a.kind)) return { say: 'PUSH BACK APPROVED', bad: 'NEGATIVE, START UP NOT YET APPROVED, REQUEST START UP' };
        const face = (A.find((x) => /EAST|WEST/.test(x)) || (a.rwy.startsWith('28') ? 'EAST' : 'WEST'));
        const tfc = pushTraffic(a);
        return { say: `PUSH BACK APPROVED, FACING ${face}`, rb: `PUSH BACK APPROVED, FACING ${face}`, fx: () => {
          clearReq(a, 'PB');
          if (tfc) { if (by !== 'bot' && trainee(a.freq)) err('GNDCONF', [a.cs, tfc.cs], `push-back approved with ${tfc.cs} taxiing behind the stand`); a.flags.pushWait = { face, t: sim.t }; later(3, () => pilotSay(a, `${tel(a.cs)}, NEGATIVE, TRAFFIC BEHIND, HOLDING ON STAND, WILL CALL AFTER ${tfc.cs} HAS PASSED`)); }
          else startPush(a, face);
        } };
      }
      case 'TX': return buildTaxi(a, A, by);
      case 'HP': return { say: 'HOLD POSITION', rb: 'HOLDING POSITION', fx: () => { a.flags.hold = true; } };
      case 'CONT':
        if (a.st === 'app' || a.st === 'air' && a.legs) return { say: 'CONTINUE APPROACH', rb: 'CONTINUE APPROACH', fx: () => { a.flags.cap = true; a.flags.capT = sim.t; clearReq(a, 'LAND', 'CCTDOWNWIND', 'CCTBASE'); } };
        return { say: 'CONTINUE TAXI', rb: 'CONTINUE TAXI', fx: () => { a.flags.hold = false; } };
      case 'XR': {
        const r = rwyArg(A, crossNeed(a)); if (!r) return { say: 'CROSS RUNWAY', bad: 'SAY AGAIN RUNWAY' };
        return { say: `CROSS RUNWAY ${r}`, rb: `CROSSING RUNWAY ${r}`, fx: () => {
          if (a.freq === 'GND' && by !== 'bot' && trainee('GND')) err('XRGND', [a.cs], `runway ${r} crossing cleared by GROUND`);
          a.xr[RWY[r].s] = true; a.flags.hold = false; clearReq(a, 'XR');
          // vacated between the runways: cross and stop after the runway, before entering taxiway B, then contact GROUND
          if (a.st === 'vac' && !a.path && /_HM$/.test(a.node || '')) { const k = a.node[0]; a.path = [k + '_RN', k + '_HN']; a.pi = 0; a.target = k + '_HN'; a.flags.xrStop = true; }
        } };
      }
      case 'HS': { const r = rwyArg(A, a.rwy); return { say: `HOLD SHORT RUNWAY ${r}`, rb: `HOLDING SHORT RUNWAY ${r}`, fx: () => { a.xr[RWY[r].s] = false; } }; }
      case 'CT': return { say: 'CONTACT TOWER 118.0', rb: 'TOWER 118.0', fx: () => xfer(a, 'TWR') };
      case 'CG': return { say: 'CONTACT GROUND 121.9', rb: 'GROUND 121.9', fx: () => xfer(a, 'GND') };
      case 'CA': return { say: 'CONTACT APPROACH 124.0', rb: 'APPROACH 124.0, GOOD DAY', fx: () => xfer(a, 'APP') };
      case 'LU': {
        const r = rwyArg(A, a.rwy);
        if (!['hp', 'taxi'].includes(a.st) || !a.hpNode) return { say: `RUNWAY ${r} LINE UP AND WAIT`, bad: 'SAY AGAIN, WE ARE NOT AT THE HOLDING POINT' };
        return { say: `RUNWAY ${r} LINE UP AND WAIT`, rb: `LINING UP AND WAIT RUNWAY ${r}`, fx: () => { clearReq(a, 'DEP'); checkLU(a); a.flags.lu = true; a.flags.hold = false; } };
      }
      case 'CTO': {
        const r = rwyArg(A, a.rwy);
        if (!['hp', 'lu', 'taxi'].includes(a.st) || !a.hpNode && a.st !== 'lu') return { say: `RUNWAY ${r} CLEARED FOR TAKE OFF`, bad: 'SAY AGAIN, WE ARE NOT READY' };
        const t = `${windTxt()}, RUNWAY ${r} CLEARED FOR ${c.imm ? 'IMMEDIATE ' : ''}TAKE OFF`;
        return { say: t, rb: `CLEARED FOR TAKE OFF RUNWAY ${r}`, fx: () => { clearReq(a, 'DEP'); checkCTO(a); a.flags.cto = true; a.flags.lu = true; a.flags.hold = false; } };
      }
      case 'CNL': return { say: 'HOLD POSITION, CANCEL TAKE OFF, I SAY AGAIN CANCEL TAKE OFF', rb: 'HOLDING POSITION', fx: () => { if (a.st === 'roll' && a.spd < 80) { a.st = 'lu'; a.spd = 0; } a.flags.cto = false; } };
      case 'CLL': case 'TGO': {
        if (!['app', 'air'].includes(a.st)) return { say: 'CLEARED TO LAND', bad: 'SAY AGAIN' };
        const r = rwyArg(A, a.rwy); const tgo = c.c === 'TGO';
        if (tgo && RWY[r] && RWY[r].s === 'N' && !(a.flags.cctOk && !a.flags.cctDone)) return { say: `RUNWAY ${r} CLEARED TOUCH AND GO`, bad: `NEGATIVE, NO CIRCUIT RUNWAY ${r}, FULL STOP LANDING` };
        const t = `${windTxt()}, RUNWAY ${r} CLEARED ${tgo ? 'TOUCH AND GO' : 'TO LAND'}`;
        return { say: t, rb: `CLEARED ${tgo ? 'TOUCH AND GO' : 'TO LAND'} RUNWAY ${r}`, fx: () => { clearReq(a, 'LAND', 'CCTDOWNWIND', 'CCTBASE'); if (r !== a.rwy && RWY[r]) { a.rwy = r; } if (by !== 'bot' && trainee('TWR')) checkRwy(a, 'landing clearance'); a.flags.cll = true; a.flags.tgo = tgo; } };
      }
      case 'GA': return { say: 'GO AROUND', rb: 'GOING AROUND', fx: () => goAround(a, false) };
      case 'VAC': { const k = (A.find((x) => /^[C-H]$/.test(x)) || '').toUpperCase(); if (!k) return { say: 'VACATE', bad: 'SAY AGAIN TAXIWAY' }; return { say: `VACATE VIA ${k}`, rb: `VACATE VIA ${k}`, fx: () => { a.flags.vac = k; } }; }
      case 'AJC': {
        if (a.kind !== 'ARR' || !['app', 'air'].includes(a.st) || a.flags.cctDone) return { say: 'JOIN CIRCUIT APPROVED', bad: 'SAY AGAIN' };
        const cr = opsVfr();
        return { say: `APPROVED, TOUCH AND GO RUNWAY ${a.rwy}, THEN JOIN CIRCUIT RUNWAY ${cr}, CONTINUE APPROACH`, rb: `TOUCH AND GO RUNWAY ${a.rwy}, THEN JOIN CIRCUIT RUNWAY ${cr}`,
          fx: () => { a.flags.cctOk = true; a.circuits = Math.max(1, +a.row.circuits || 2); } };
      }
      case 'JDW': case 'JBS': case 'JST': {
        if (!['air', 'app'].includes(a.st) || !/VFR|CCT/.test(a.kind) && !a.flags.awaitJDW) return { say: 'JOIN', bad: 'SAY AGAIN' };
        const r = rwyArg(A, a.rwy); const side = cctSide(r);
        if (RWY[r] && RWY[r].s === 'N') return { say: `JOIN RUNWAY ${r}`, bad: `SAY AGAIN, VFR ARRIVALS RUNWAY ${opsVfr()} ONLY` };
        const leg = c.c === 'JDW' ? (a.flags.awaitJDW ? `${side} DOWNWIND` : `${side} HAND CIRCUIT`) : c.c === 'JBS' ? `${side} BASE` : 'STRAIGHT IN';
        const rep = c.c === 'JDW' ? 'REPORT DOWNWIND' : 'REPORT FINAL';
        const cl = a.flags.awaitJDW ? ', CLIMB 3000 FEET, REMAIN WITHIN 5 NM' : '';
        if (cl) return { say: `JOIN ${leg} RUNWAY ${r}${cl}`, rb: `JOIN ${leg} RUNWAY ${r}, CLIMB 3000 FEET, REMAIN WITHIN 5 MILES`, fx: () => { clearReq(a, 'CCTJOIN'); a.rwy = r; joinCircuit(a, c.c); a.flags.joinT = sim.t; a.flags.awaitJDW = false; } };
        return { say: `JOIN ${leg} RUNWAY ${r}, ${windTxt()}, ${rep}`, rb: `JOIN ${leg} RUNWAY ${r}`, fx: () => { clearReq(a, 'VFRIN', 'VFRJOIN', 'CCTJOIN'); a.rwy = r; joinCircuit(a, c.c); a.flags.joinT = sim.t; a.flags.awaitJDW = false; } };
      }
      case 'REP': return { say: 'REPORT ' + (A[0] || 'FINAL'), rb: 'WILCO', fx: () => { if ((A[0] || '') === 'BASE') a.flags.repBase = true; } };
      case 'EXT': return { say: 'EXTEND DOWNWIND', rb: 'EXTENDING DOWNWIND', fx: () => { a.flags.ext = (a.flags.ext || 0) + 1; reshape(a); clearReq(a, 'CCTDOWNWIND', 'CCTBASE'); } };
      case 'ORB': { const dir = (A[0] || 'LEFT').startsWith('R') ? 'RIGHT' : 'LEFT'; if (a.st !== 'air') return { say: 'ORBIT ' + dir, bad: 'UNABLE' };
        return { say: `MAKE ONE ORBIT ${dir}${' FOR SPACING'}`, rb: `ORBIT ${dir}`, fx: () => { a.flags.orbitDeg = 360; a.flags.orbitDir = dir === 'RIGHT' ? 1 : -1; } }; }
      case 'SB': {
        const L0 = a.legs && a.legs[0];
        if (a.st !== 'air' || !L0 || !['upwind', 'crosswind', 'downwind'].includes(L0.name)) return { say: 'MAKE SHORT BASE', bad: 'UNABLE SHORT BASE' };
        const f = live().find((x) => x !== a && x.st === 'app' && RWY[x.rwy].s === RWY[a.rwy].s);
        return { say: `MAKE SHORT BASE RUNWAY ${a.rwy}${f ? ', NUMBER 1, TRAFFIC ' + posTxt(f, a) : ''}`, rb: `SHORT BASE RUNWAY ${a.rwy}`,
          fx: () => { clearReq(a, 'CCTDOWNWIND', 'CCTBASE'); shortBase(a); a.flags.seqN = 1; a.flags.follow = null; a.flags.sb = sim.t; if (f) tfcMark(a, f); if (by !== 'bot' && trainee('TWR')) checkPrio(a, 1, null); } };
      }
      case 'SEQ': {
        const n = +(A.find((x) => /^\d$/.test(x)) || 0); const b = findAc(A.find((x) => !/^\d$/.test(x)), a);
        if (!n) return { say: 'NUMBER', bad: 'SAY AGAIN SEQUENCE NUMBER' };
        if (n > 1 && !b) return { say: 'NUMBER ' + n, bad: 'SAY AGAIN, WHO DO WE FOLLOW' };
        const t = n > 1 ? `NUMBER ${n}, FOLLOW ${posTxt(b, a)}${isVfr(a) ? ', REPORT TRAFFIC IN SIGHT' : ''}` : `NUMBER ${n}`;
        return { say: t, rb: n > 1 ? `NUMBER ${n}, TRAFFIC IN SIGHT` : `NUMBER ${n}`, fx: () => { clearReq(a, 'CCTDOWNWIND', 'CCTBASE'); a.flags.seqN = n; a.flags.follow = n > 1 ? b.cs : null; if (b) tfcMark(a, b); if (by !== 'bot' && trainee('TWR')) checkPrio(a, n, b); } };
      }
      case 'SQ': { const s = A.find((x) => /^\d{4}$/.test(x)); if (!s) return null; return { say: 'SQUAWK ' + s, rb: 'SQUAWK ' + s, fx: () => { a.sq = s; } }; }
      case 'RMD': { if (!a.emer) return { say: 'ROGER', rb: 'ROGER' }; const t = `ROGER ${a.emer === 'MAYDAY' ? 'MAYDAY' : 'PAN PAN'}`; return { say: t, rb: 'ROGER', fx: () => { clearReq(a, 'EMER'); } }; }
      case 'TFC': {
        const b = A.length <= 1 ? findAc(A[0], a) : null;
        if (b) return { say: 'TRAFFIC ' + posTxt(b, a), rb: dist(a, b) < 3 * NM ? 'TRAFFIC IN SIGHT' : 'LOOKING OUT', fx: () => { a.flags.tfc = sim.t; tfcMark(a, b); clearReq(a, 'CCTDOWNWIND', 'CCTBASE'); } };
        return { say: 'TRAFFIC ' + A.join(' '), rb: 'TRAFFIC IN SIGHT', fx: () => { a.flags.tfc = sim.t; } };
      }
      case 'WX': {
        const t = `RUNWAY ${a.rwy}, ${windTxt()}, QNH ${ex.qnh}${ex.temp !== undefined ? ', TEMPERATURE ' + ex.temp : ''}`;
        return { say: t, rb: `RUNWAY ${a.rwy}, QNH ${ex.qnh}`, fx: () => { a.flags.wx = true; } };
      }
      case 'ENT': {
        if (a.kind !== 'VFRARR' || a.flags.overEntry) return { say: 'ENTER CONTROL ZONE', bad: 'SAY AGAIN' };
        const e = a.row.entry || 'REEMA'; const t = `ENTER CONTROL ZONE VIA ${e}, AT 4500 FEET, QNH ${ex.qnh}, REPORT OVER ${e}`;
        return { say: t, rb: `ENTER CONTROL ZONE VIA ${e}, 4500 FEET, QNH ${ex.qnh}, WILCO`, fx: () => { clearReq(a, 'VFRIN'); a.flags.entCleared = true; } };
      }
    }
    return null;
  }
  function afterClr(a) {
    if (a.flags.su && a.flags.clr && a.req && a.req.k === 'SU') { clearReq(a); a.flags.wantPush = sim.t + 35; }
  }
  function crossNeed(a) {
    if (!a.path) return null;
    for (let i = a.pi; i < a.path.length; i++) { const s = rwyNodeStrip(a.path[i]); if (s && i < a.path.length - 1) return s === 'N' ? (ex.ops === '10' ? '10L' : '28R') : (ex.ops === '10' ? '10R' : '28L'); }
    const here = a.node; if (here && /_HM$/.test(here)) return ex.ops === '10' ? '10L' : '28R';
    return null;
  }
  function buildTaxi(a, A, by) {
    if (a.st === 'stand' && a.kind === 'DEP' && !a.flags.pushed) return { say: 'TAXI', bad: 'NEGATIVE, WE ARE ON STAND, REQUEST PUSH BACK' };
    if (!['stand', 'ready', 'taxi', 'hp', 'vac', 'parked'].includes(a.st)) return { say: 'TAXI', bad: 'SAY AGAIN' };
    let target = null, say = '', isDep = !a.flags.landed;
    const viaI = A.indexOf('VIA'); const via = viaI >= 0 ? A.slice(viaI + 1).filter((x) => /^[A-H]$/.test(x)) : [];
    const head = viaI >= 0 ? A.slice(0, viaI) : A;
    const st = head.find((x) => /^\d-\d{1,2}$/.test(x)) || (head.includes('STAND') ? a.stand : null) || (a.kind === 'REPO' && !head.some((x) => /^\d\d[LR]$|^[C-H]$/.test(x)) ? a.row.to : null);
    const hp = head.find((x) => /^[C-H]$/.test(x)); let r = rwyArg(head, null);
    if (st || (!isDep && !r && !hp)) {
      if (a.kind === 'REPO') a.flags.landed = true;
      const sid = st || a.stand; if (!STANDS[sid]) return { say: 'TAXI', bad: 'SAY AGAIN STAND' };
      target = 'S_' + sid; a.stand = sid; say = `TAXI TO STAND ${sid}`;
    } else {
      r = r || a.rwy; if (!RWY[r]) return { say: 'TAXI', bad: 'SAY AGAIN RUNWAY' };
      const k = hp || (a.wake === 'L' ? (r.startsWith('28') ? 'F' : 'E') : RWY[r].end);
      target = k + (RWY[r].s === 'N' ? '_HN' : '_HS'); a.rwy = r; a.hpNode = target;
      say = `TAXI TO HOLDING POINT ${k} RUNWAY ${r}`;
    }
    const blk = a.flags.blockedBy && acOf(a.flags.blockedBy);
    const start = blk ? a.node : a.path && a.pi < a.path.length ? a.path[a.pi] : a.node;
    const avoid = blk ? new Set(Object.keys(N).filter((id) => id !== start && dist(N[id], blk) < 130)) : null;
    const p = route(start, target, via, avoid, a.flags.landed ? 'A' : 'B');
    if (!p) return { say, bad: 'UNABLE, SAY AGAIN ROUTE' };
    const v = via.length ? via : viaOf([a.node].concat(p).filter(Boolean));
    if (v.length) say += ' VIA ' + v.join(' ');
    if (target.startsWith('S_')) { a.hpNode = null; }
    const rbSay = say.replace('TAXI TO', 'TAXIING TO').replace('TAXIING TO HOLDING POINT', 'TAXI TO HOLDING POINT');
    if (a.row.wx && !a.flags.wx && !a.flags.landed && a.kind !== 'REPO' && !a.flags.wxErr && trainee(a.freq) && by !== 'bot') { a.flags.wxErr = true; err('NOWX', [a.cs], 'runway, wind and QNH not passed before taxi'); }
    return { say, rb: rbSay, fx: () => { clearReq(a, 'TAXI', 'TAXIIN'); a.path = p; a.pi = (p[0] === a.node) ? 1 : 0; a.flags.hold = false; a.target = target; a.flags.blockedBy = null; if (a.st === 'stand' || a.st === 'ready' || a.st === 'parked' || a.st === 'vac' || a.st === 'hp') a.st = 'taxi'; a.times.taxi = sim.t; } };
  }
  /* ----- non-routine events (exercise.events) ----- */
  const POB = (a) => (a.wake === 'L' ? 2 : a.wake === 'H' ? 280 : 150);
  function tailwind(r) { const [d, sp] = String(ex.wind || '0/0').split('/').map(Number); return -sp * Math.cos((d - RWY[r].hdg) * Math.PI / 180); }
  function events() {
    for (const [i, e] of (ex.events || []).entries()) {
      if (sim.evDone[i] || sim.t < e.t) continue;
      let a = e.cs && e.cs !== '*' ? acOf(e.cs) : null;
      if (e.type === 'INC' && (!a || a.st !== 'hp')) a = live().find((b) => b.st === 'hp' && !b.flags.lu && !b.flags.cto && (finals(RWY[b.rwy].s)[0] || { d: 99 }).d < (e.nm || 2.5)) || a;
      if (e.cs && (!a || a.st === 'wait' || a.st === 'gone')) continue;
      if (e.air && !(a.st === 'air' && a.flags.airborne)) continue;
      if (e.type === 'MAYDAY' || e.type === 'PAN') {
        if (!['app', 'air', 'hp', 'taxi'].includes(a.st)) continue;
        sim.evDone[i] = true; a.emer = e.type; a.emWhat = e.what || 'ENGINE FAILURE'; a.flags.emT = sim.t; a.emerDisabled = !!e.disabled; a.freq = 'TWR'; a.flags.called = true;
        const w = e.type === 'MAYDAY' ? 'MAYDAY MAYDAY MAYDAY' : 'PAN PAN, PAN PAN, PAN PAN';
        let intent;
        if (a.st === 'app') intent = `CONTINUING ILS RUNWAY ${a.rwy}, REQUEST PRIORITY LANDING`;
        else if (a.st === 'air' && a.flags.airborne) { intent = `REQUEST IMMEDIATE RETURN FOR LANDING RUNWAY ${a.rwy}`; a.flags.emerReturn = true; a.flags.ga = false; circuitLegs(a, 'DW'); }
        else intent = 'REQUEST RETURN TO STAND';
        request(a, 'EMER', `${w}, ${call(a, 'TWR')}, ${e.what || 'ENGINE FAILURE'}, ${intent}, ${POB(a)} PERSONS ON BOARD`);
      } else if (e.type === 'RCF') {
        if (!['app', 'air'].includes(a.st)) continue;
        sim.evDone[i] = true; a.rcf = true; a.sq = '7600'; if (a.kind === 'VFRARR' && !a.flags.joined) joinCircuit(a, 'JDW'); a.freq = 'TWR'; a.flags.called = true; a.req = null;
        logTx('TEL', 'APP', `${a.cs} RADIO COMMUNICATION FAILURE, SQUAWKING 7600, ${a.st === 'app' ? 'CONTINUING ILS RUNWAY ' + a.rwy : 'IN THE CIRCUIT RUNWAY ' + a.rwy} — USE LIGHT SIGNALS`, false);
      } else if (e.type === 'OBST') {
        sim.evDone[i] = true; const st = RWY[e.rwy].s; sim.closed[st] = { what: e.what || 'FOD', t: sim.t };
        logTx('TEL', 'AIRPORT OPS', `${e.what || 'FOD'} REPORTED ON RUNWAY ${STRIP_NAME[st]}${e.near ? ' NEAR TAXIWAY ' + e.near : ''} — RUNWAY UNSAFE UNTIL INSPECTED`, false); drawWx();
      } else if (e.type === 'INC') {
        // a departure at the holding point lines up without a clearance while an arrival is on short final
        const fin = finals(RWY[a.rwy].s);
        if (a.st !== 'hp' || !fin.length || fin[0].d > (e.nm || 2.5)) continue;
        sim.evDone[i] = true; a.flags.lu = true; a.flags.incursion = sim.t; a.flags.hold = false;
      } else if (e.type === 'RWYCHG') {
        sim.evDone[i] = true; ex.wind = e.wind || ex.wind; if (e.atis) ex.atis = e.atis; if (e.qnh) ex.qnh = e.qnh;
        if (e.ops && e.ops !== ex.ops) { sim.rwyChgT = sim.t; sim.relAfterChg = false; sim.rwyCoord = false; }
        const was = ex.ops; ex.ops = e.ops || ex.ops;
        if (was !== ex.ops) for (const b of sim.ac) { if (['wait', 'stand', 'push', 'ready', 'taxi'].includes(b.st) && !b.hpNode && !b.flags.landed && b.rwy) { const m = { '28R': '10L', '28L': '10R', '10L': '28R', '10R': '28L' }; if ((ex.ops === '10') !== b.rwy.startsWith('10')) b.rwy = m[b.rwy]; } }
        logTx('TEL', 'SUPERVISOR', `WIND ${ex.wind}${was !== ex.ops ? `, RUNWAY CHANGE: ${ex.ops === '10' ? 'DEPARTURES 10L, ARRIVALS 10L/10R' : 'DEPARTURES 28R, ARRIVALS 28R/28L'}` : ''}, NEW ATIS ${ex.atis}`, false); drawWx();
      } else if (e.type === 'WIND') { sim.evDone[i] = true; ex.wind = e.wind; logTx('TEL', 'MET', `WIND ${ex.wind}`, false); drawWx(); }
    }
  }
  function alertArff(a, by) {
    if (sim.alerted[a.cs]) return; sim.alerted[a.cs] = sim.t;
    logTx('TEL', by === 'bot' ? 'AUTO TWR → ARFF' : 'TWR → ARFF', `${a.emer === 'MAYDAY' ? 'FULL EMERGENCY' : 'LOCAL STANDBY'}, ${a.cs}, ${a.type}, ${a.emWhat ? a.emWhat + ', ' : ''}RUNWAY ${a.rwy}, ${POB(a)} PERSONS ON BOARD`, true);
    later(5, () => logTx('TEL', 'ARFF', 'ROGER, VEHICLES PROCEEDING TO THE STANDBY POSITIONS', false));
  }
  function inspect(strip, by) {
    const c = sim.closed[strip]; if (!c || c.insp) return; c.insp = sim.t;
    logTx('TEL', by === 'bot' ? 'AUTO TWR → OPS' : 'TWR → OPS', `RUNWAY ${STRIP_NAME[strip]} CLOSED, REQUEST RUNWAY INSPECTION`, true);
    later(100, () => { delete sim.closed[strip]; logTx('TEL', 'AIRPORT OPS', `RUNWAY ${STRIP_NAME[strip]} INSPECTED, ${c.what} REMOVED, VEHICLES VACATED, RUNWAY AVAILABLE`, false); drawWx(); });
    drawWx();
  }
  const LIGHTS = { LSG: 'STEADY GREEN', LSR: 'STEADY RED', LFG: 'FLASHING GREEN', LFR: 'FLASHING RED', LFW: 'FLASHING WHITE' };
  function lightGun(a, code, by) {
    const air = ['app', 'air'].includes(a.st);
    logTx('TWR', by === 'bot' ? 'AUTO TWR' : 'TWR', `💡 ${LIGHTS[code]} → ${a.cs}`, true);
    if (by !== 'bot') a.lastCtl = sim.t;
    later(2, () => logTx('TWR', a.cs, air ? '(acknowledges: rocks wings)' : '(acknowledges: moves ailerons / flashes landing lights)', false));
    if (air) {
      if (code === 'LSG') { a.flags.cll = true; clearReq(a, 'LAND'); if (trainee('TWR') && by !== 'bot') { const occ = rwyOccupant(RWY[a.rwy].s, a); if (occ && occ.closed) err('RWYCLOSED', [a.cs], `runway closed (${occ.cs})`); } }
      if (code === 'LSR' || code === 'LFR') { a.flags.cll = false; if (a.st === 'app' && a.flags.dist < 2 * NM) goAround(a, false); }
    } else {
      if (code === 'LSG' && ['hp', 'lu'].includes(a.st)) { a.flags.cto = true; a.flags.lu = true; a.flags.hold = false; }
      if (code === 'LSR') a.flags.hold = true;
      if (code === 'LFG') { a.flags.hold = false; if (a.flags.landed) { a.xr.N = true; a.xr.S = true; } if (!a.path) { const tgt = a.flags.landed ? 'S_' + a.stand : (a.rwy && RWY[a.rwy] ? RWY[a.rwy].end + (RWY[a.rwy].s === 'N' ? '_HN' : '_HS') : null); const p = tgt && route(a.node, tgt, []); if (p) { a.path = p; a.pi = 1; a.target = tgt; if (!a.flags.landed) a.hpNode = tgt; a.st = 'taxi'; } } }
    }
  }
  function later(sec, fn) { sim.later.push({ t: sim.t + sec, fn }); }
  function xfer(a, f) {
    const from = a.freq; a.freq = f; a.flags['xfr' + from] = sim.t; clearReq(a);
    a.flags.xferred = true; a.flags.hpWait = null;
    if (f === 'TWR' && from === 'GND') {
      a.flags.onTwr = sim.t;
      later(3, () => { if (a.st === 'gone') return; if (a.flags.landed) { return; }
        if (a.flags.hsCalled && a.flags.crossR && !a.xr[RWY[a.flags.crossR].s]) { request(a, 'XR', `${call(a, 'TWR')}, HOLDING SHORT RUNWAY ${a.flags.crossR} AT ${a.flags.hsCalled[0]}, REQUEST CROSSING`); return; }
        const where = a.hpNode ? `HOLDING POINT ${a.hpNode[0]} RUNWAY ${a.rwy}` : 'TAXIING'; if (a.st === 'hp' || a.st === 'taxi') request(a, 'DEP', `${call(a, 'TWR')}, ${where}, ${a.st === 'hp' ? 'READY FOR DEPARTURE' : 'READY ON REACHING'}`); });
    } else if (f === 'GND' && from === 'TWR') {
      later(3, () => { if (a.st === 'gone') return; request(a, 'TAXIIN', `${call(a, 'GND')}, RUNWAY ${a.rwy} VACATED VIA ${a.flags.exitK || ''}, REQUEST TAXI TO STAND`.replace(' VIA ,', ',')); }, 2500 / speed);
    } else if (f === 'APP') { a.flags.toApp = sim.t; }
  }

  /* ================= movement ================= */
  // traffic on the taxiway behind the stand: close to the push-back point, or taxiing towards it
  function pushTraffic(a) {
    const sa = N['SA_' + a.stand]; if (!sa) return null;
    for (const b of live()) {
      if (b === a || !onGround(b) || ['stand', 'parked', 'disabled', 'roll', 'land', 'lu'].includes(b.st)) continue;
      if (dist(b, sa) < 80) return b;
      if (b.path && b.st !== 'push') { const rest = b.path.slice(b.pi, b.pi + 8); if (rest.includes(sa.id) && dist(b, sa) < 450) return b; }
    }
    return null;
  }
  function startPush(a, face) {
    const s = STANDS[a.stand]; a.st = 'push'; a.flags.pushed = true; a.node = 'S_' + s.id;
    a.path = ['SA_' + s.id]; a.pi = 0; a.pushFace = face === 'WEST' ? 282 : 102; a.flags.hold = false;
  }
  function groundBlocked(a) {
    const v = vec(a.hdg);
    for (const b of live()) {
      if (b === a || !onGround(b) || b.st === 'parked') continue;
      if ((sim.ghost[[a.cs, b.cs].sort().join()] || 0) > sim.t) continue;
      const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy); if (d > 75 || d < 1) continue;
      if ((dx * v.x + dy * v.y) / d > 0.75) return b;
    }
    return null;
  }
  const onGround = (a) => ['stand', 'push', 'ready', 'taxi', 'hp', 'lu', 'roll', 'land', 'vac', 'parked', 'disabled'].includes(a.st);
  function moveGround(a, dt) {
    if (!a.path || a.pi >= a.path.length) return;
    if (a.flags.hold) { a.spd = 0; return; }
    const tgtId = a.path[a.pi]; const n = N[tgtId];
    // runway crossings need a clearance: stop at the node before the runway
    const strip = rwyNodeStrip(tgtId);
    const crossing = strip && a.pi < a.path.length - 1;
    if (crossing && !a.xr[strip]) {
      a.spd = 0;
      if (!a.flags.hsCalled || a.flags.hsCalled !== tgtId) {
        a.flags.hsCalled = tgtId; const r = strip === 'N' ? (ex.ops === '10' ? '10L' : '28R') : (ex.ops === '10' ? '10R' : '28L');
        a.flags.crossR = r;
        if (a.freq === 'GND' || a.freq === 'TWR') request(a, 'XR', `${call(a, a.freq)}, HOLDING SHORT RUNWAY ${r} AT ${tgtId[0]}, REQUEST CROSSING`);
      }
      return;
    }
    const pushing = a.st === 'push';
    let sp = pushing ? 1.5 : (a.st === 'vac' || a.flags.landed && a.st !== 'taxi' ? 8 : 9);
    if (!pushing && dist(a, n) > 0.5) a.hdg = hdgOf(n.x - a.x, n.y - a.y); // face the next node before looking for traffic ahead
    if (!pushing) { const b = groundBlocked(a); if (b) { a.spd = 0; a.flags.blockedBy = b.cs; a.flags.blockedT = a.flags.blockedT || sim.t; conflictCheck(a, b); return; } a.flags.blockedBy = null; a.flags.blockedT = 0; a.flags.botReroute = false; }
    const d = dist(a, n); const step = sp * dt;
    if (!pushing && d > 0.5) a.hdg = hdgOf(n.x - a.x, n.y - a.y);
    if (d <= step) {
      a.x = n.x; a.y = n.y; a.node = tgtId; a.pi++;
      if (strip && crossing) { a.xr[strip] = false; a.flags.crossedAt = sim.t; a.flags.hsCalled = null; clearReq(a, 'XR'); }
      if (a.pi >= a.path.length) arrived(a);
    } else { a.x += (n.x - a.x) / d * step; a.y += (n.y - a.y) / d * step; }
    a.spd = sp / KT;
  }
  function arrived(a) {
    a.path = null; a.spd = 0;
    if (a.st === 'push') { a.st = 'ready'; a.hdg = a.pushFace; a.flags.readyAt = sim.t; return; }
    if (a.target && a.target.startsWith('S_')) { a.st = 'parked'; a.hdg = 12; a.flags.parkedAt = sim.t; const s = STANDS[a.target.slice(2)]; a.x = s.x; a.y = s.y; return; }
    if (a.hpNode && a.node === a.hpNode) { a.st = 'hp'; a.flags.hpAt = sim.t; return; }
    if (a.st === 'vac') {
      if (/_HM$/.test(a.node || '')) { const r = ex.ops === '10' ? '10L' : '28R'; a.flags.crossR = r; request(a, 'XR', `${tel(a.cs)}, RUNWAY ${a.rwy} VACATED VIA ${a.node[0]}, HOLDING SHORT RUNWAY ${r}, REQUEST CROSSING`); }
      else { a.flags.vacAt = sim.t; if (a.flags.xrStop && /_HN$/.test(a.node || '')) { a.flags.xrStop = false; request(a, 'XRDONE', `${tel(a.cs)}, RUNWAY ${a.flags.crossR || ''} CROSSED, HOLDING SHORT OF BRAVO`.replace('RUNWAY  ', 'RUNWAY ')); } }
      return;
    }
    a.st = a.flags.landed ? 'vac' : 'taxi';
  }
  function lineUp(a, dt) {
    const R = RWY[a.rwy]; const k = a.hpNode[0]; const rn = k + (R.s === 'N' ? '_RN' : '_RS'); const n = N[rn];
    const d = dist(a, n); const step = 7 * dt;
    if (d > step) { a.hdg = hdgOf(n.x - a.x, n.y - a.y); a.x += (n.x - a.x) / d * step; a.y += (n.y - a.y) / d * step; a.st = 'lu'; a.flags.luMoving = true; return false; }
    a.x = n.x; a.y = n.y; a.hdg = R.hdg; a.node = rn; a.st = 'lu'; a.flags.luMoving = false; return true;
  }
  const perf = (a) => (a.wake === 'L' ? { vr: 60, acc: 1.6, climb: 700, v2: 80, cruise: 100, app: 75 } : a.wake === 'H' || a.wake === 'J' ? { vr: 155, acc: 1.7, climb: 1800, v2: 170, cruise: 230, app: 145 } : { vr: 140, acc: 2.0, climb: 2200, v2: 160, cruise: 220, app: 140 });
  function tick(dt) {
    sim.t += dt;
    if (sim.later.length) { const due = sim.later.filter((l) => l.t <= sim.t); sim.later = sim.later.filter((l) => l.t > sim.t); due.forEach((l) => l.fn()); }
    for (const a of sim.ac) if (a.st === 'wait' && sim.t >= spawnTime(a)) activate(a);
    for (const a of sim.ac) {
      if (a.st === 'wait' || a.st === 'gone') continue;
      const P = perf(a);
      switch (a.st) {
        case 'stand': if (a.flags.pushWait && !pushTraffic(a)) { a.flags.pushWait = null; a.flags.pushed = false; request(a, 'PB', `${tel(a.cs)}, TRAFFIC HAS PASSED, STAND ${a.stand}, REQUEST PUSH BACK`); } break;   // never pushes on its own: asks again
        case 'ready': case 'parked': break;
        case 'push': case 'taxi': case 'vac': moveGround(a, dt); break;
        case 'hp':
          if (a.flags.lu || a.flags.cto) { if (!a.flags.hold) lineUp(a, dt); }
          break;
        case 'lu':
          if (a.flags.luMoving || !a.node || N[a.node].k !== 'rwy') { lineUp(a, dt); break; }
          if (a.flags.cto) { a.st = 'roll'; a.spd = 0; a.times.roll = sim.t; }
          break;
        case 'roll': {
          const R = RWY[a.rwy]; a.hdg = R.hdg; a.spd += P.acc * dt / KT; const v = vec(R.hdg); a.x += v.x * a.spd * KT * dt; a.y += v.y * a.spd * KT * dt;
          if (a.spd >= P.vr) { a.st = 'air'; a.flags.airborne = true; a.times.F = sim.t; sim.lastDep[R.s] = { cs: a.cs, t: sim.t, wake: a.wake }; a.alt = ELEV + 20; departLegs(a); }
          break;
        }
        case 'air': flyAir(a, dt, P); break;
        case 'app': flyApp(a, dt, P); break;
        case 'land': landRoll(a, dt); break;
      }
    }
    events(); pilotLogic(); botLogic(); assessTick();
    for (const a of live()) if (a.st === 'disabled' && sim.alerted[a.cs] && sim.t - Math.max(a.flags.stopT, sim.alerted[a.cs]) > 240) { a.st = 'gone'; logTx('TEL', 'ARFF', `${a.cs} REMOVED, RUNWAY ${STRIP_NAME[RWY[a.rwy].s]} CLEAR OF VEHICLES`, false); }
    if (!sim.ended && (sim.t >= (ex.dur || 1500) || (sim.t > 60 && sim.ac.every((a) => a.st === 'gone' || a.st === 'parked' && sim.t - a.flags.parkedAt > 20 || a.st === 'wait' && false)))) endExercise(true);
  }
  function departLegs(a) {
    const R = RWY[a.rwy]; const up = vec(R.hdg);
    if (a.kind === 'DEP') { a.legs = [{ hdg: R.hdg, alt: 6000, out: true }]; return; }
    if (a.kind === 'VFRDEP') {
      const exit = a.row.exit || 'REEMA';
      const via = exit === 'REEMA' ? 'FACTORY' : 'STADIUM';
      const pre = exit === 'AMMAR' ? [{ hdg: R.hdg, alt: 4500, untilAlt: 4400 }] : [{ hdg: R.hdg, alt: 5500, untilAlt: ELEV + 500 }];
      a.legs = pre.concat([{ p: PTS[via], alt: 5500, name: via, report: true }, { p: PTS[exit], alt: 5500, name: exit, exit: true }, { hdg: exit === 'REEMA' ? 350 : 170, alt: 5500, out: true }]);
      return;
    }
    // circuits: upwind, crosswind, downwind ...
    circuitLegs(a, 'UP');
  }
  /* ---- circuit traffic: traffic information, sequence and priority ---- */
  const TYPE_SAY = { C172: 'CESSNA 172', P28A: 'PIPER CHEROKEE', DA42: 'DIAMOND TWIN', DA40: 'DIAMOND STAR', C130: 'C130', B77W: 'BOEING 777', B744: 'BOEING 747', A343: 'AIRBUS 340', A320: 'AIRBUS 320', A321: 'AIRBUS 321', A333: 'AIRBUS 330', B738: 'BOEING 737' };
  const typeSay = (b) => TYPE_SAY[b.type] || b.type;
  function findAc(tok, self) {
    if (!tok) return null; tok = String(tok).toUpperCase();
    return live().find((b) => b !== self && b.cs === tok) || live().find((b) => b !== self && tok.length >= 3 && b.cs.endsWith(tok)) || null;
  }
  function compass(p) { const h = hdgOf(p.x - GPE.x, p.y - GPE.y); return ['NORTH', 'NORTH EAST', 'EAST', 'SOUTH EAST', 'SOUTH', 'SOUTH WEST', 'WEST', 'NORTH WEST'][Math.round(h / 45) % 8]; }
  // aerodrome traffic information: type + position (+ level when useful)
  function posTxt(b, to) {
    const T = typeSay(b);
    if (b.st === 'app') { const d = b.flags.dist / NM; return `${T} ON ${d < 1.5 ? 'SHORT FINAL' : Math.round(d) + ' MILE FINAL'} RUNWAY ${b.rwy}`; }
    if (['roll', 'lu'].includes(b.st)) return `${T} ${b.st === 'roll' ? 'DEPARTING' : 'LINED UP'} RUNWAY ${b.rwy}`;
    if (b.st === 'air') {
      const L = b.legs && b.legs[0]; const n = L && L.name; const side = cctSide(b.rwy);
      if (b.flags.orbitDeg > 0) return `${T} ORBITING ON ${side} DOWNWIND RUNWAY ${b.rwy}`;
      if (n === 'downwind') return `${T} ON ${side} DOWNWIND RUNWAY ${b.rwy}`;
      if (n === 'base') return `${T} ON ${side} BASE RUNWAY ${b.rwy}`;
      if (n === 'final' || n === 'long final') return `${T} ON FINAL RUNWAY ${b.rwy}`;
      if (n === 'upwind' || n === 'crosswind') return `${T} ON ${n.toUpperCase()} RUNWAY ${b.rwy}`;
      const d = Math.max(1, Math.round(dist(b, GPE) / NM));
      return `${T} ${d} MILES ${compass(b)} OF THE FIELD, ${Math.round(b.alt / 100) * 100} FEET${b.flags.airborne ? ', DEPARTING' : ''}`;
    }
    return `${T} ON THE GROUND`;
  }
  const isVfr = (b) => /VFR|CCT/.test(b.kind) || !!(b.flags && b.flags.cct);   // an IFR arrival flying circuits is visual traffic
  // short base: turn base now, close to the field (about 1 NM final)
  function shortBase(a) {
    const R = RWY[a.rwy]; const n = { x: 0, y: R.s === 'N' ? 1 : -1 }; const along = Math.min(-0.9 * NM, (a.x - R.th.x) / R.d);
    const P = (al, sd) => ({ x: R.th.x + R.d * al + n.x * sd, y: R.th.y + n.y * sd });
    const side = Math.min(1.3 * NM, Math.abs(a.y - R.th.y));
    a.legs = [{ p: P(along, side), alt: CCT_ALT - 300, name: 'base', rep: 'FINAL' }, { p: P(-0.9 * NM, 0), alt: CCT_ALT - 600, name: 'final' }, { final: true }];
  }
  function tfcMark(a, b) { (a.flags.tfcOn = a.flags.tfcOn || {})[b.cs] = sim.t; }
  const informed = (a, b) => !!(a.flags.tfcOn && a.flags.tfcOn[b.cs]) || a.flags.follow === b.cs || (b.flags.tfcOn && b.flags.tfcOn[a.cs] && a.flags.tfc);
  // time (s) to the threshold, for sequencing
  function timeToThr(b) {
    const spd = Math.max(60, b.spd || 90) * KT;
    if (b.st === 'app') return b.flags.dist / spd;
    if (b.st === 'air' && b.legs) { let d = 0, p = b; for (const L of b.legs) { if (L.final) break; if (L.p) { d += dist(p, L.p); p = L.p; } } return (d + Math.abs(p.x - RWY[b.rwy].th.x)) / spd; }
    return 9e9;
  }
  // the aircraft ahead in the landing sequence for the same runway
  function aheadOf(a) {
    const s = RWY[a.rwy] && RWY[a.rwy].s; const me = timeToThr(a);
    // ahead = lands before me, or is already on final and close enough that I must not cut in front of it
    return live().filter((b) => b !== a && RWY[b.rwy] && RWY[b.rwy].s === s && (b.st === 'app' || b.st === 'air' && b.legs && b.legs.some((L) => L.final)) && (timeToThr(b) < me || b.st === 'app' && timeToThr(b) < me + 90))
      .sort((p, q) => timeToThr(q) - timeToThr(p))[0] || null;
  }
  // Annex 2 3.2.2.5: an aircraft on final has priority; a later aircraft shall not cut in front of it (emergencies first)
  // VFR / circuit traffic the aircraft has not been told about (class D: VFR gets traffic information on VFR)
  function cctTfc(a) {
    if (!['air', 'app'].includes(a.st) || !(a.flags.cct || a.flags.joined)) return null;
    return live().find((b) => b !== a && ['air', 'app'].includes(b.st) && (b.flags.cct || b.flags.joined) && !b.flags.airborne && RWY[b.rwy].s === RWY[a.rwy].s && dist(a, b) < 5 * NM
      && (a.kind === 'VFRARR' || b.kind === 'VFRARR') && !informed(a, b)) || null;
  }
  // landing / touch and go clearance can be given from the downwind onwards when nobody is ahead and the runway is free
  function cctClearable(a) {
    if (a.flags.cll || !(a.flags.cct || a.flags.joined) || !['air', 'app'].includes(a.st)) return false;
    const n = a.legs && a.legs[0] && a.legs[0].name;
    const phase = a.st === 'app' || n === 'base' || n === 'final' || n === 'downwind' && a.flags.repDW && a.legs[1] && a.legs[1].name === 'base';
    return phase && !aheadOf(a) && !rwyOccupant(RWY[a.rwy].s, a) && !live().some((b) => b !== a && b.flags.cll && ['app', 'air', 'land'].includes(b.st) && RWY[b.rwy].s === RWY[a.rwy].s);
  }
  function checkPrio(a, n, b) {
    const s = RWY[a.rwy].s;
    if (n === 1) {
      const f = live().find((x) => x !== a && x.st === 'app' && RWY[x.rwy].s === s && (x.emer || x.flags.dist < 2.5 * NM) && (a.st !== 'app' || x.flags.dist < a.flags.dist));
      if (f && !a.emer) err('PRIO', [a.cs, f.cs], `${f.cs} on ${(f.flags.dist / NM).toFixed(1)} NM final${f.emer ? ' (' + f.emer + ')' : ''} has priority over ${a.cs}`);
    } else if (b && (a.emer && !b.emer || a.st === 'app' && b.st !== 'app' && a.flags.dist < 4 * NM && !b.emer)) err('PRIO', [a.cs, b.cs], a.emer ? `${a.cs} in emergency put behind ${b.cs}` : `${a.cs} on final put behind ${b.cs}, which is not yet on final`);
  }
  // keep a circuit aircraft's downwind / base / final points in step with its extension
  function reshape(a) {
    if (!a.legs) return; const C = circuitPts(a);
    a.legs.forEach((L, i) => { const nx = a.legs[i + 1];
      if (L.name === 'downwind' && nx && nx.name === 'base') L.p = C.DWT; else if (L.name === 'base') L.p = C.BASE; else if (L.name === 'final' && L.p) L.p = C.FIN; });
  }
  // a circuit aircraft told to follow another: extend downwind until the leader is far enough ahead
  function mustWait(a) {
    const b = acOf(a.flags.follow); if (!b || !['air', 'app'].includes(b.st)) return false;
    if (b.st === 'air' && !(b.legs && b.legs.some((L) => L.final))) return false;
    const gap = b.wake === 'H' || b.wake === 'J' ? 150 : b.wake === 'M' && a.wake === 'L' ? 125 : 75;
    const mine = (1.3 * NM + (1.6 * NM + (a.flags.ext || 0) * 0.8 * NM)) / (Math.max(70, a.spd) * KT);
    return timeToThr(b) + gap > mine;
  }
  // circuits and VFR arrivals only on the south runway: 28L left-hand / 10R right-hand. No circuit / VFR arrival on 28R/10L.
  function cctSide(r) { return RWY[r] && (r.startsWith('28') === (RWY[r].s === 'S')) ? 'LEFT' : 'RIGHT'; }
  function circuitPts(a) {
    const R = RWY[a.rwy]; const d = { x: R.d, y: 0 }; const n = { x: 0, y: R.s === 'N' ? 1 : -1 }; const off = 1.3 * NM; const T = R.th;
    const P = (along, side) => ({ x: T.x + d.x * along + n.x * side, y: T.y + d.y * along + n.y * side });
    const ext = (a.flags.ext || 0) * 0.8 * NM;
    return { UP: P(3600 + 0.8 * NM, 0), CW: P(3600 + 0.8 * NM, off), DWM: P(1800, off), DWT: P(-0.3 * NM - ext, off), BASE: P(-1.6 * NM - ext, off), FIN: P(-1.6 * NM - ext, 0), T };
  }
  const CCT_ALT = 3000;   // circuit altitude 3000 ft (aerodrome elevation 2125 ft)
  function circuitLegs(a, from) {
    const C = circuitPts(a);
    // a leg's rep is spoken when its end point is reached, i.e. when the next leg starts
    const seq = { UP: [{ p: C.UP, alt: CCT_ALT, name: 'upwind' }, { p: C.CW, alt: CCT_ALT, name: 'crosswind', rep: 'DOWNWIND' }, { p: C.DWT, alt: CCT_ALT, name: 'downwind', rep: 'BASE' }, { p: C.BASE, alt: CCT_ALT - 300, name: 'base', rep: 'FINAL' }, { p: C.FIN, alt: CCT_ALT - 500, name: 'final' }, { final: true }],
      DW: [{ p: C.DWM, alt: CCT_ALT, name: 'downwind', rep: 'DOWNWIND' }, { p: C.DWT, alt: CCT_ALT, name: 'downwind', rep: 'BASE' }, { p: C.BASE, alt: CCT_ALT - 300, name: 'base', rep: 'FINAL' }, { p: C.FIN, alt: CCT_ALT - 500, name: 'final' }, { final: true }],
      BS: [{ p: C.BASE, alt: CCT_ALT - 200, name: 'base', rep: 'FINAL' }, { p: C.FIN, alt: CCT_ALT - 500, name: 'final' }, { final: true }],
      ST: [{ p: { x: C.FIN.x + RWY[a.rwy].d * -1.5 * NM, y: C.FIN.y }, alt: CCT_ALT, name: 'long final' }, { p: C.FIN, alt: CCT_ALT - 500, name: 'final', rep: 'FINAL' }, { final: true }] };
    a.legs = seq[from].map((l) => Object.assign({}, l)); a.st = 'air'; a.flags.cct = true;
    if (from === 'UP') { a.flags.cap = false; a.flags.repDW = 0; a.flags.botSeq = 0; a.flags.follow = null; a.flags.seqN = 0; a.flags.ext = 0; a.flags.tfcOn = {}; a.flags.cctN = (a.flags.cctN || 0) + 1; }
  }
  function joinCircuit(a, c) {
    a.flags.joined = true; a.flags.entCleared = true;
    const pre = a.kind === 'VFRARR' && !a.flags.overEntry ? [{ p: PTS[a.row.entry || 'REEMA'], alt: 4500, name: a.row.entry || 'REEMA', over: true, done: false }] : [];
    circuitLegs(a, c === 'JDW' ? 'DW' : c === 'JBS' ? 'BS' : 'ST'); a.legs = pre.concat(a.legs);
  }
  function turnTo(a, h, dt, rate) { let d = ((h - a.hdg + 540) % 360) - 180; const m = (rate || 3) * dt; if (Math.abs(d) <= m) a.hdg = h; else a.hdg = (a.hdg + Math.sign(d) * m + 360) % 360; }
  function flyAir(a, dt, P) {
    const L = a.legs && a.legs[0];
    let tgtAlt = L ? L.alt : a.alt; let spdT = a.kind === 'DEP' ? Math.min(P.cruise, P.v2 + (a.alt - ELEV) / 40) : P.cruise;
    if (a.flags.cct || a.kind === 'VFRARR') spdT = a.wake === 'L' ? 90 : 160;
    if (a.flags.ga) spdT = a.wake === 'L' ? 80 : 170;
    a.spd += Math.sign(spdT - a.spd) * Math.min(Math.abs(spdT - a.spd), 3 * dt);
    if (a.flags.orbitDeg > 0) {
      const m = 3 * dt; a.hdg = (a.hdg + a.flags.orbitDir * m + 360) % 360; a.flags.orbitDeg -= m;
      const v0 = vec(a.hdg); a.x += v0.x * a.spd * KT * dt; a.y += v0.y * a.spd * KT * dt;
      if (a.flags.orbitDeg <= 0) { a.flags.orbitDeg = 0; pilotSay(a, `${tel(a.cs)}, ORBIT COMPLETED`); }
      return;
    }
    if (L && L.name === 'downwind' && a.legs[1] && a.legs[1].name === 'base' && a.flags.follow && dist(a, L.p) < 0.5 * NM && mustWait(a) && (a.flags.ext || 0) < 10) {
      a.flags.ext = (a.flags.ext || 0) + 0.25; reshape(a);
    }
    if (L) {
      if (L.final) { startFinal(a); return; }
      if (L.p) {
        const rate = a.wake === 'L' ? 4 : 3; const d = dist(a, L.p); turnTo(a, hdgOf(L.p.x - a.x, L.p.y - a.y), dt, rate);
        if (d < Math.max(300, a.spd * KT * 6, (a.spd * KT) / (rate * Math.PI / 180) * 1.15)) {
          // the base report is always made (circuit traffic reports downwind, base and final)
          if (L.rep) { const side = cctSide(a.rwy); pilotSay(a, `${tel(a.cs)}, ${L.rep === 'DOWNWIND' ? side + ' DOWNWIND RUNWAY ' + a.rwy : L.rep === 'BASE' ? side + ' BASE RUNWAY ' + a.rwy : L.rep}${L.rep === 'DOWNWIND' ? (a.flags.cct && a.circuits > 1 ? ', TOUCH AND GO' : ', FULL STOP') : ''}`); if (L.rep === 'DOWNWIND') a.flags.repDW = sim.t; if (!a.flags.cll) a.req = { k: L.rep === 'FINAL' ? 'LAND' : 'CCT' + L.rep, t: sim.t, f: a.freq, n: 0, text: L.rep }; }
          if (L.report) pilotSay(a, `${call(a, a.freq === 'TWR' ? 'TWR' : a.freq)}, OVER ${L.name}, ${Math.round(a.alt / 100) * 100} FEET`.replace('FALCON APPROACH, ', ''));
          if (L.exit) { a.flags.exited = true; }
          if (L.hold) { a.flags.holding = true; L.hold = false; L.orbit = true; }
          if (L.gate && !a.flags.entCleared) L.orbit = true;
          if (L.gate && a.flags.entCleared) L.orbit = false;
          if (L.over && !L.done) { L.done = true; a.flags.overEntry = true; pilotSay(a, `${tel(a.cs)}, OVER ${L.name}`); if (!a.flags.joined) { a.req = { k: 'VFRJOIN', t: sim.t, f: a.freq, n: 0, text: 'OVER ' + L.name }; L.orbit = true; } }
          if (L.over && a.flags.joined) L.orbit = false;
          if (!L.orbit) a.legs.shift(); else { a.hdg = (a.hdg + 90 * dt / 8) % 360; }
        }
      } else if (L.hdg !== undefined) {
        turnTo(a, L.hdg, dt); if (L.untilAlt && a.alt >= L.untilAlt) a.legs.shift();
      }
    }
    const climb = a.flags.airborne || a.flags.ga ? P.climb : 700;
    if (a.alt < tgtAlt - 10) a.alt = Math.min(tgtAlt, a.alt + climb / 60 * dt); else if (a.alt > tgtAlt + 10) a.alt = Math.max(tgtAlt, a.alt - 600 / 60 * dt);
    const v = vec(a.hdg); a.x += v.x * a.spd * KT * dt; a.y += v.y * a.spd * KT * dt;
    const dg = dist(a, GPE) / NM;
    if (dg > (a.kind === 'VFRDEP' ? 11 : 13) && (a.flags.airborne || a.flags.ga)) { a.st = 'gone'; a.times.gone = sim.t; }
  }
  function startFinal(a) {
    const R = RWY[a.rwy]; a.legs = null; a.st = 'app'; a.flags.dist = Math.max(0.3 * NM, (a.x - R.th.x) * -R.d);
    a.flags.light = a.wake === 'L';
  }
  function flyApp(a, dt, P) {
    const R = RWY[a.rwy];
    if (a.flags.light) {
      // visual final: steer onto the centreline
      const tgtSp = P.app; a.spd += Math.sign(tgtSp - a.spd) * Math.min(Math.abs(tgtSp - a.spd), 2 * dt);
      a.flags.dist -= a.spd * KT * dt; const along = R.th.x - R.d * a.flags.dist; a.x += (along - a.x) * Math.min(1, dt * 0.8); a.y += (R.th.y - a.y) * Math.min(1, dt * 0.5); a.hdg = R.hdg;
      a.alt = ELEV + 50 + Math.max(0, a.flags.dist) / NM * 318;
    } else {
      const dnm = a.flags.dist / NM; const tgtSp = dnm > 4 ? 160 : P.app; a.spd += Math.sign(tgtSp - a.spd) * Math.min(Math.abs(tgtSp - a.spd), 1.5 * dt);
      a.flags.dist -= a.spd * KT * dt; a.x = R.th.x - R.d * a.flags.dist; a.y += (R.th.y - a.y) * Math.min(1, dt * 0.25); a.hdg = R.hdg; a.alt = ELEV + 50 + Math.max(0, a.flags.dist) / NM * 318;
    }
    const dnm = a.flags.dist / NM;
    if (a.kind === 'ARR' && a.freq === 'APP' && dnm <= 10.3 && !a.flags.called) { a.flags.called = true; a.freq = 'TWR'; request(a, 'LAND', `${call(a, 'TWR')}, ESTABLISHED ILS RUNWAY ${a.rwy}, ${Math.round(dnm)} MILES${a.row.cctReq ? `, REQUEST TOUCH AND GO AND JOIN THE CIRCUIT RUNWAY ${opsVfr()}` : ''}`); }
    if (a.flags.dist <= 0) {
      if (!a.flags.cll) {
        if (a.rcf) { if (trainee('TWR')) once('RCF' + a.cs + Math.floor(sim.t / 120), () => err('RCFLIGHT', [a.cs], 'no steady green light before the threshold')); goAround(a, false); return; }
        if (a.emer === 'MAYDAY' && !rwyOccupant(R.s, a)) { if (trainee('TWR')) err('NOCLL', [a.cs], 'emergency aircraft landed without landing clearance'); }
        else { if (a.freq === 'TWR' && (trainee('TWR'))) err('NOCLL', [a.cs], 'no landing clearance at the threshold'); goAround(a, true, 'NO LANDING CLEARANCE'); return; }
      }
      const occ = rwyOccupant(R.s, a);
      if (occ) { if (trainee('TWR')) err('RWYOCC', [a.cs].concat(occ.closed ? [] : [occ.cs]), `runway ${a.rwy} ${occ.closed ? 'closed (' + occ.cs + ')' : 'occupied by ' + occ.cs} with ${a.cs} cleared to land`); goAround(a, !a.rcf, 'RUNWAY OCCUPIED'); return; }
      if (a.emer) a.flags.landedEm = true;
      a.st = 'land'; a.flags.touch = sim.t; a.alt = ELEV; a.times.ATA = sim.t; a.flags.landed = !a.flags.tgo;
    }
  }
  function goAround(a, own, why) {
    if (!['app', 'air'].includes(a.st)) return;
    const R = RWY[a.rwy]; a.st = 'air'; a.flags.ga = true; a.flags.cll = false; a.flags.cap = false; clearReq(a, 'LAND');
    if (!a.flags.cct && a.kind !== 'VFRARR' && a.wake !== 'L' && trainee('TWR')) sim.gaT[a.cs] = sim.t;   // TWR shall advise APP (LOA 6.2.3.5 a)
    if (a.flags.cct || a.kind === 'VFRARR' || a.wake === 'L') { a.flags.ga = false; if (RWY[a.rwy].s === 'N') a.rwy = a.rwy.startsWith('28') ? '28L' : '10R'; circuitLegs(a, 'UP'); }   // no circuit on 28R: go-around joins the 28L circuit
    else a.legs = [{ hdg: R.hdg, alt: 4500 }];
    if (own) pilotSay(a, `${tel(a.cs)}, GOING AROUND${why ? ', ' + why : ''}`);
  }
  function landRoll(a, dt) {
    const R = RWY[a.rwy]; const v = vec(R.hdg);
    if (a.flags.tgo) {
      // touch and go: keep rolling, then take off again into the circuit
      a.spd = Math.max(a.spd, perf(a).app - 5); a.x += v.x * a.spd * KT * dt; a.y += v.y * a.spd * KT * dt;
      if (!a.flags.tgoT) a.flags.tgoT = sim.t;
      if (sim.t - a.flags.tgoT > 9) {
        a.flags.tgo = false; a.flags.tgoT = 0; a.flags.cll = false; a.alt = ELEV + 20;
        if (a.flags.cctOk && !a.flags.cctDone && R.s === 'N') {
          // touch and go on 28R before joining the 28L circuit: upwind on 28R until told to join downwind 28L
          a.flags.cctDone = true; a.flags.awaitJDW = true; a.st = 'air'; a.legs = [{ hdg: R.hdg, alt: CCT_ALT, name: 'upwind' }];
          later(12, () => { if (a.flags.awaitJDW) request(a, 'CCTJOIN', `${tel(a.cs)}, AIRBORNE RUNWAY ${a.rwy}, REQUEST JOIN ${cctSide(opsVfr())} DOWNWIND RUNWAY ${opsVfr()}`); });
        } else { a.circuits = Math.max(1, a.circuits - 1); circuitLegs(a, 'UP'); }
      }
      return;
    }
    if (a.emerDisabled) {
      a.spd = Math.max(0, a.spd - 2.5 * dt / KT); a.x += v.x * a.spd * KT * dt; a.y += v.y * a.spd * KT * dt;
      if (a.spd <= 0) { a.st = 'disabled'; a.flags.stopT = sim.t; pilotSay(a, `${tel(a.cs)}, STOPPED ON RUNWAY ${a.rwy}, UNABLE TO VACATE${sim.alerted[a.cs] ? '' : ', REQUEST FIRE SERVICES'}`); }
      return;
    }
    const exitSpeed = a.wake === 'L' ? 25 : 35;
    if (a.spd > exitSpeed) a.spd = Math.max(exitSpeed, a.spd - 2.5 * dt / KT);
    a.x += v.x * a.spd * KT * dt; a.y += v.y * a.spd * KT * dt;
    if (a.spd <= exitSpeed + 0.1) {
      // first exit ahead (or the one the controller gave)
      const ks = Object.keys(XW).filter((k) => k !== 'F' || true).sort((p, q) => (XW[p] - XW[q]) * R.d);
      const ahead = ks.filter((k) => (XW[k] - a.x) * R.d > -25);
      // pilots do not vacate into an exit where another aircraft is holding
      const busy = (kk) => live().some((b) => b !== a && onGround(b) && (R.s === 'N' ? [kk + '_HN', kk + '_B'] : [kk + '_HS', kk + '_HM']).some((id) => dist(b, N[id]) < 60));
      let k = a.flags.vac && ahead.includes(a.flags.vac) ? a.flags.vac : null;
      if (!k) k = ahead.find((kk) => !busy(kk)) || ahead[0] || ks[ks.length - 1];
      if (Math.abs(XW[k] - a.x) < Math.max(30, a.spd * KT * dt * 1.2)) {
        a.flags.exitK = k; const rn = k + (R.s === 'N' ? '_RN' : '_RS'); a.node = rn;
        const stop = R.s === 'N' ? k + '_B' : k + '_HM';
        a.path = R.s === 'N' ? [k + '_HN', k + '_B'] : [k + '_HS', k + '_HM']; a.pi = 0; a.target = stop; a.st = 'vac'; a.flags.vacAt = sim.t; a.flags.hold = false;
        a.spd = 8 / KT;
      }
      if (ahead.length === 0 && (a.x - (R.th.x + R.d * 3600)) * R.d > 0) { a.spd = 0; }
    }
  }
  function rwyOccupant(strip, except) {
    if (sim.closed[strip]) return { cs: sim.closed[strip].what, closed: true };
    for (const b of live()) {
      if (b === except) continue;
      const onStrip = Math.abs(b.y - RY[strip]) < 70 && Math.abs(b.x) < HALF + 60;
      if (!onStrip) continue;
      if (onGround(b) || b.alt < ELEV + 200) return b;
    }
    return null;
  }
  // arrivals on final for a runway strip, distance in NM
  function finals(strip) { return live().filter((b) => b.st === 'app' && RWY[b.rwy].s === strip).map((b) => ({ b, d: b.flags.dist / NM })).sort((p, q) => p.d - q.d); }

  /* ================= pilot behaviour: requests, re-calls ================= */
  function pilotLogic() {
    for (const a of live()) {
      if (a.flags.wantPush && sim.t >= a.flags.wantPush && a.st === 'stand') { a.flags.wantPush = null; request(a, 'PB', `${tel(a.cs)}, STAND ${a.stand}, REQUEST PUSH BACK`); }
      if (a.st === 'ready' && a.flags.readyAt && sim.t - a.flags.readyAt > 15 && !a.flags.taxiAsked) { a.flags.taxiAsked = true; request(a, 'TAXI', `${tel(a.cs)}, REQUEST TAXI${a.kind === 'REPO' ? ' TO STAND ' + a.row.to : ''}`); }
      if (a.st === 'hp' && a.freq === 'TWR' && !a.flags.readyCalled && !a.flags.lu && !a.flags.cto) { a.flags.readyCalled = true; if (!a.req) request(a, 'DEP', `${tel(a.cs)}, HOLDING POINT ${a.hpNode[0]} RUNWAY ${a.rwy}, READY FOR DEPARTURE`); }
      if (a.kind === 'VFRARR' && a.freq === 'APP' && !a.flags.called && dist(a, PTS[a.row.entry || 'REEMA']) < 3.1 * NM) {
        a.flags.called = true; a.freq = 'TWR'; const dir = a.row.entry === 'AMMAR' ? 'SOUTH' : 'NORTH';
        request(a, 'VFRIN', `${call(a, 'TWR')}, ${a.type}, 3 MILES ${dir} OF ${a.row.entry || 'REEMA'}, MAINTAINING 4500 FEET, REQUEST JOIN CLEARANCE`);
      }
      if (a.st === 'parked' && a.flags.parkedAt && sim.t - a.flags.parkedAt > 25) { a.st = 'gone'; a.times.gone = sim.t; }
      // unanswered call: say it again after 30 s
      if (a.req && sim.t - a.req.t > 30 && a.req.n < 2 && (a.freq === 'GND' || a.freq === 'TWR') && !(a.lastCtl >= (a.req.t0 || a.req.t)) && !(a.botT >= (a.req.t0 || a.req.t))) { a.req.n++; a.req.t = sim.t; pilotSay(a, `${call(a, a.freq)}, ${a.req.k === 'LAND' ? 'FINAL RUNWAY ' + a.rwy : /^CCT(DOWNWIND|BASE)$/.test(a.req.k) ? cctSide(a.rwy) + ' ' + a.req.k.slice(3) + ' RUNWAY ' + a.rwy : !({ SU: 1, PB: 1, TAXI: 1, TAXIIN: 1, DEP: 1, XR: 1, VFRIN: 1, VFRJOIN: 1 })[a.req.k] ? String(a.req.text || '').replace(/^.*?, [^,]*?, /, '') : 'REQUEST ' + ({ SU: 'START UP', PB: 'PUSH BACK', TAXI: 'TAXI', TAXIIN: 'TAXI TO STAND', DEP: 'DEPARTURE', XR: 'CROSSING RUNWAY ' + (a.flags.crossR || ''), VFRIN: 'JOIN CLEARANCE', VFRJOIN: 'JOINING INSTRUCTIONS' })[a.req.k]}`); }
    }
  }

  /* ================= computer controller for the position the trainee does not work ================= */
  let BOT_CCT = true;   // computer controller sequences circuit traffic and passes traffic information
  function botLogic() {
    if (botFreq('TWR')) for (const st of ['N', 'S']) if (sim.closed[st] && !sim.closed[st].insp && sim.t - sim.closed[st].t > 8) inspect(st, 'bot');
    for (const a of live()) {
      if (!botFreq('TWR')) break;
      if (a.emer && a.flags.emT && sim.t - a.flags.emT > 4 && !a.flags.botEm) { a.flags.botEm = true; a.botT = sim.t; issue(a.cs, [{ c: 'RMD' }, { c: 'ALERT' }], 'bot'); alertArff(a, 'bot'); }
      if (a.rcf && !a.flags.cll && (a.st === 'app' && a.flags.dist < 4 * NM || a.st === 'air' && a.legs && a.legs[0] && a.legs[0].name === 'final') && !rwyOccupant(RWY[a.rwy].s, a) && (!a.botL || sim.t - a.botL > 15)) { a.botL = sim.t; lightGun(a, 'LSG', 'bot'); }
      if (a.rcf && a.st === 'vac' && !a.path && !a.flags.botFG && (/_B$/.test(a.node || '') || /_HM$/.test(a.node || '') && !rwyOccupant('N', a) && !finals('N').some((x) => x.d < 4))) { a.flags.botFG = true; lightGun(a, 'LFG', 'bot'); }
      if (a.flags.incursion && a.st === 'lu') { const f = finals(RWY[a.rwy].s)[0]; if (f && f.b.flags.cll && f.d < 1.5 && !f.b.flags.botGA) { f.b.flags.botGA = true; issue(f.b.cs, [{ c: 'GA' }], 'bot'); } }
    }
    for (const a of live()) {
      const f = a.freq; if (!botFreq(f)) continue;
      if (a.botT && sim.t - a.botT < 6) continue;
      const go = (cmds) => { a.botT = sim.t; issue(a.cs, cmds, BOT_AS_TRAINEE && trainee(f) ? 'trainee' : 'bot'); };
      const R = RWY[a.rwy];
      if (f === 'GND') {
        if (a.req && a.req.k === 'SU' && a.kind === 'REPO' && sim.t - a.req.t > 4) go([{ c: 'SU' }]);
        else if (a.req && a.req.k === 'SU' && a.row.appClr && !a.flags.appClr) { if (!a.flags.rqc && sim.t - a.req.t > 3) { a.botT = sim.t; landline(a, 'bot'); go([{ c: 'SU' }].concat(a.row.wx ? [{ c: 'WX' }] : [])); } }
        else if (a.req && a.req.k === 'SU' && sim.t - a.req.t > 4) go([{ c: 'SU' }, { c: 'CLR' }].concat(a.row.wx && !a.flags.wx ? [{ c: 'WX' }] : []));
        else if (a.row.appClr && a.flags.appClr && !a.flags.clr && a.st === 'stand') go([{ c: 'CLR' }]);
        else if (a.req && a.req.k === 'PB' && sim.t - a.req.t > 4) { if (!pushTraffic(a)) go([{ c: 'PB' }]); else if (!a.flags.botPbHold) { a.flags.botPbHold = true; go([{ c: 'HP' }]); a.flags.hold = false; } }
        else if (a.flags.blockedBy && sim.open['GC' + [a.cs, a.flags.blockedBy].sort().join()] && sim.t - a.flags.blockedT > 6 && a.target && !a.flags.botReroute) { a.flags.botReroute = true; const t = a.target.startsWith('S_') ? [a.target.slice(2)] : [a.target[0], a.rwy]; go([{ c: 'TX', a: t }]); }
        else if (a.req && a.req.k === 'TAXI' && sim.t - a.req.t > 4) go((a.row.wx && !a.flags.wx ? [{ c: 'WX' }] : []).concat(a.kind === 'VFRDEP' && !a.flags.clr ? [{ c: 'CLR' }] : [], [{ c: 'TX', a: a.kind === 'REPO' ? [a.row.to] : [a.rwy] }]));
        else if (a.req && a.req.k === 'TAXIIN' && sim.t - a.req.t > 4) go([{ c: 'TX', a: [a.stand] }]);
        else if (a.req && a.req.k === 'XR' && sim.t - a.req.t > 4) go([{ c: 'HS', a: [a.flags.crossR] }, { c: 'CT' }]);
        else if ((a.st === 'hp' || a.st === 'lu') && !a.flags.landed && sim.t - (a.flags.hpAt || a.flags.incursion || 0) > 5) go([{ c: 'CT' }]);
      } else if (f === 'TWR') {
        const lg0 = a.legs && a.legs[0]; const ah = a.st === 'air' && lg0 && lg0.name === 'downwind' && (a.flags.cct || a.flags.joined) && !a.flags.follow ? aheadOf(a) : null;
        const ifr = (a.flags.cct || a.flags.joined) && a.st === 'air' ? live().find((b) => b.kind === 'ARR' && b.st === 'app' && b.flags.dist < 4 * NM && dist(a, b) < 5 * NM && !informed(a, b)) : null;
        if (ah && !a.flags.botSeq && BOT_CCT) { a.flags.botSeq = sim.t; go([{ c: 'SEQ', a: ['2', ah.cs] }]); }
        else if (ifr && BOT_CCT) go([{ c: 'TFC', a: [ifr.cs] }]);
        else if (BOT_CCT && cctTfc(a)) go([{ c: 'TFC', a: [cctTfc(a).cs] }]);
        else if (BOT_CCT && cctClearable(a)) go([{ c: a.flags.cct && a.circuits > 1 && a.kind !== 'VFRARR' ? 'TGO' : 'CLL' }]);
        else if (BOT_CCT && a.req && (/^CCT(DOWNWIND|BASE)$/.test(a.req.k) || a.req.k === 'LAND' && (a.flags.cct || a.flags.joined) && (a.flags.capT || 0) < a.req.t) && sim.t - a.req.t > 4) go([{ c: 'CONT' }]);
        else if (BOT_CCT && a.kind === 'ARR' && a.st === 'app' && a.flags.dist < 4 * NM && (() => { const v = live().find((b) => isVfr(b) && b.legs && b.legs[0] && ['base', 'final'].includes(b.legs[0].name) && dist(a, b) < 3 * NM && !informed(a, b)); if (v) { go([{ c: 'TFC', a: [v.cs] }]); return true; } return false; })()) {}
        else if (a.row.cctReq && a.st === 'app' && !a.flags.cctOk && a.req && a.req.k === 'LAND' && sim.t - a.req.t > 4) go([{ c: 'AJC' }]);
        else if (a.flags.awaitJDW && a.req && a.req.k === 'CCTJOIN' && sim.t - a.req.t > 4) go([{ c: 'JDW', a: [opsVfr()] }]);
        else if (a.st === 'app' && !a.flags.cll && a.flags.dist / NM < 6 && a.flags.cctOk && !a.flags.cctDone) { if (!rwyOccupant(R.s, a)) go([{ c: 'TGO' }]); }
        else if (a.st === 'app' && !a.flags.cll && a.flags.dist / NM < 6) { const occ = rwyOccupant(R.s, a); if (!occ) go([{ c: a.flags.cct && a.circuits > 1 ? 'TGO' : 'CLL' }]); else if (a.flags.dist / NM < 1.2) go([{ c: 'GA' }]); }
        else if (a.st === 'app' && a.flags.cll && a.flags.dist / NM < 1.0 && rwyOccupant(R.s, a) && !a.flags.botGA) { a.flags.botGA = true; go([{ c: 'GA' }]); }
        else if (a.req && a.req.k === 'VFRIN' && sim.t - a.req.t > 4) go([{ c: 'ENT' }]);
        else if (a.req && a.req.k === 'VFRJOIN' && sim.t - a.req.t > 3) go([{ c: 'JDW', a: [a.rwy] }]);
        else if (a.req && a.req.k === 'XR' && sim.t - a.req.t > 4 && !rwyOccupant(RWY[a.flags.crossR].s, a) && !finals(RWY[a.flags.crossR].s).some((x) => x.d < 4)) go([{ c: 'XR', a: [a.flags.crossR] }]);
        else if ((a.st === 'hp' || a.st === 'lu') && !a.flags.cto && !a.flags.landed) {
          const fin = finals(R.s); const near = fin.length ? fin[0].d : 99; const occ = rwyOccupant(R.s, a) || live().find((b) => b !== a && b.rwy && RWY[b.rwy] && RWY[b.rwy].s === R.s && (b.flags.lu || b.flags.cto) && ['hp', 'lu', 'roll'].includes(b.st));
          const last = sim.lastDep[R.s]; const inter = a.hpNode && a.hpNode[0] !== R.end; const wakeWait = last && (last.wake === 'H' || last.wake === 'J') && a.wake !== 'H' ? (inter ? 185 : 125) : last && last.wake === 'M' && a.wake === 'L' ? 125 : last ? 65 : 0;
          const sepOk = !last || sim.t - last.t > wakeWait;
          if (!occ && near > 5.5 && sepOk) go([{ c: 'CTO' }]);
          else if (a.st === 'hp' && !a.flags.lu && !occ && near > 8) go([{ c: 'LU' }]);
        }
        else if (a.flags.blockedBy && sim.open['GC' + [a.cs, a.flags.blockedBy].sort().join()] && sim.t - a.flags.blockedT > 6 && a.target && !a.flags.botReroute) { a.flags.botReroute = true; const t = a.target.startsWith('S_') ? [a.target.slice(2)] : [a.target[0], a.rwy]; go([{ c: 'TX', a: t }]); }
        else if (a.st === 'air' && a.flags.airborne && !a.flags.cct && dist(a, GPE) > 2.5 * NM) go([{ c: 'CA' }]);
        else if (a.st === 'air' && a.flags.ga && !a.flags.cct && dist(a, GPE) > 3 * NM) go([{ c: 'CA' }]);
        else if (a.st === 'vac' && !a.path && /_B$|_HN$/.test(a.node || '')) go([{ c: 'CG' }]);
      }
    }
  }

  /* ================= automatic assessment ================= */
  const ERR = {
    RWYOCC: { c: 'C3', pts: 15, t: 'Landing aircraft reached an occupied runway' },
    RWYINC: { c: 'C3', pts: 15, t: 'Take-off clearance with the runway occupied' },
    DEPFAF: { c: 'C3', pts: 10, t: 'Take-off clearance with an arrival inside the FAF (5 NM)' },
    LUFAF: { c: 'C3', pts: 8, t: 'Line-up with an arrival inside 5 NM' },
    WAKE: { c: 'C3', pts: 8, t: 'Wake turbulence separation not applied (2 min, 3 min from an intermediate departure)' },
    EMACK: { c: 'C6', pts: 5, t: 'Emergency call not acknowledged within 20 s' },
    EMALERT: { c: 'C6', pts: 8, t: 'Rescue and fire services not alerted within 60 s' },
    EMPRIO: { c: 'C6', pts: 8, t: 'Priority not given to the aircraft in emergency' },
    RCFLIGHT: { c: 'C6', pts: 5, t: 'Radio failure: no light signal given in time' },
    RWYCLOSED: { c: 'C6', pts: 10, t: 'Clearance to use a closed / unsafe runway' },
    TAILWIND: { c: 'C1', pts: 5, t: 'Runway in use with tailwind above 5 kt' },
    NOMISAPP: { c: 'C5', pts: 4, t: 'Missed approach not advised to APPROACH (LOA 6.2.3.5 a)' },
    NORWYCOORD: { c: 'C5', pts: 4, t: 'Runway change not coordinated with APPROACH (Manual 4.4.1)' },
    NOREL: { c: 'C5', pts: 4, t: 'No release from APPROACH for the first departure on the new runway (Manual 4.4.4)' },
    CLRAPP: { c: 'C5', pts: 4, t: 'IFR clearance issued before it was obtained from APPROACH' },
    NOWX: { c: 'C4', pts: 3, t: 'Departure information not passed' },
    NOCLL: { c: 'C3', pts: 8, t: 'No landing clearance at the threshold' },
    GNDCONF: { c: 'C3', pts: 15, t: 'Separation error on the ground: conflicting taxi / push-back instructions' },
    NOXFR: { c: 'C5', pts: 4, t: 'Transfer of communication late or missing' },
    NORESP: { c: 'C4', pts: 3, t: 'Pilot call not answered within 30 s' },
    RBERR: { c: 'C4', pts: 5, t: 'Incorrect read-back not corrected' },
    XRGND: { c: 'C5', pts: 5, t: 'Runway crossing cleared on GROUND frequency: the aircraft must be transferred to TOWER for the crossing' },
    NOTFC: { c: 'C4', pts: 4, t: 'Traffic information not given (circuit / VFR / IFR on final)' },
    NOSEQ: { c: 'C2', pts: 5, t: 'VFR turned base with traffic on final: no traffic information, FOLLOW or SHORT BASE' },
    FINSPC: { c: 'C3', pts: 8, t: 'Insufficient spacing between two IFR aircraft on final' },
    PRIO: { c: 'C2', pts: 5, t: 'Wrong priority in the landing sequence (aircraft on final / emergency first)' },
  };
  const COMP = { C1: 'Situation awareness', C2: 'Traffic and capacity management', C3: 'Separation and conflict resolution', C4: 'Communication', C5: 'Coordination', C6: 'Management of non-routine situations', C7: 'Problem solving and decision making', C9: 'Workload management' };
  function whereTxt(a) {
    if (!a) return '';
    if (onGround(a) || a.alt < ELEV + 100) { const n = nearestNode(a); return N[n] ? N[n].lab : ''; }
    const d = dist(a, GPE) / NM; const b = Math.round(hdgOf(a.x - GPE.x, a.y - GPE.y) / 10) * 10;
    if (a.st === 'app') return `${(a.flags.dist / NM).toFixed(1)} NM final RWY ${a.rwy}, ${Math.round(a.alt / 100) * 100} ft`;
    return `${d.toFixed(1)} NM GPE R${pad(b % 360, 3)}, ${Math.round(a.alt / 100) * 100} ft`;
  }
  function snap(inv) {
    const fh = (h) => { const v = vec(h); return Math.round((Math.atan2(v.x, v.y) * 180 / Math.PI + 360) % 360); };
    const geo = [[-HALF, RY.N, HALF, RY.N, 45], [-HALF, RY.S, HALF, RY.S, 45], [-2050, A_Y, 2250, A_Y, 20], [-HALF, B_Y, HALF, B_Y, 20]].concat(Object.values(XW).map((x) => [x, RY.S, x, A_Y, 20]));
    return { u: 'm', t: Math.round(sim.t), inv, geo, fx: [{ n: '28R', x: HALF, y: RY.N }, { n: '28L', x: HALF, y: RY.S }, { n: '10L', x: -HALF, y: RY.N }, { n: '10R', x: -HALF, y: RY.S }].concat(Object.keys(XW).map((k) => ({ n: k, x: XW[k], y: B_Y + 40 }))),
      ac: live().map((b) => ({ cs: b.cs, x: Math.round(b.x), y: Math.round(b.y), alt: Math.round(b.alt - ELEV), hdg: fh(b.hdg), st: b.st })) };
  }
  function err(code, inv, extra) {
    const e = ERR[code]; const a = inv.length ? acOf(inv[0]) : null;
    sim.err.push({ t: Math.round(sim.t), code, cs: inv.join('/') || 'TWR', c: e.c, pts: e.pts, text: e.t + (extra ? ' · ' + extra : ''), where: whereTxt(a), snap: snap(inv) });
    if (sim.err.length > 40) sim.err.shift();
    drawAssess();
  }
  function once(key, fire) { if (sim.open[key]) return; sim.open[key] = true; fire(); }
  function checkRwy(a, what) {
    const R = RWY[a.rwy]; const c = sim.closed[R.s];
    if (c) err('RWYCLOSED', [a.cs], `${what} on runway ${a.rwy} while closed (${c.what})`);
    const tw = tailwind(a.rwy); if (tw > 5) err('TAILWIND', [a.cs], `${what} runway ${a.rwy} with ${Math.round(tw)} kt tailwind (wind ${ex.wind})`);
    const em = live().find((b) => b !== a && b.emer && !b.flags.landedEm && ['app', 'air'].includes(b.st) && RWY[b.rwy].s === R.s && (b.st === 'app' ? b.flags.dist < 6 * NM : dist(b, GPE) < 6 * NM));
    if (em && (what === 'take-off clearance' || em.st === 'app' && (a.st !== 'app' || a.flags.dist > em.flags.dist))) err('EMPRIO', [a.cs, em.cs], `${what} while ${em.cs} (${em.emer}) is ${em.st === 'app' ? (em.flags.dist / NM).toFixed(1) + ' NM final' : 'returning to land'}`);
  }
  function checkCTO(a) {
    if (!trainee('TWR')) return;
    if (sim.rwyChgT && !sim.relAfterChg && !sim.relChecked) { sim.relChecked = true; err('NOREL', [a.cs], 'first departure on runway ' + a.rwy); }
    checkRwy(a, 'take-off clearance');
    const R = RWY[a.rwy];
    const occ = rwyOccupant(R.s, a); if (occ) err('RWYINC', [a.cs, occ.cs], `${occ.cs} on runway ${a.rwy}`);
    const fin = finals(R.s); if (fin.length && fin[0].d < 5) err('DEPFAF', [a.cs, fin[0].b.cs], `${fin[0].b.cs} at ${fin[0].d.toFixed(1)} NM`);
    const last = sim.lastDep[R.s];
    const inter = a.hpNode && a.hpNode[0] !== RWY[a.rwy].end;
    const need = last ? ((last.wake === 'H' || last.wake === 'J') && /[ML]/.test(a.wake) ? (inter ? 180 : 120) : last.wake === 'M' && a.wake === 'L' ? 120 : 0) : 0;
    if (need && sim.t - last.t < need) err('WAKE', [a.cs, last.cs], `${Math.round(sim.t - last.t)} s behind ${last.cs} (${last.wake})${inter ? ', intermediate departure: 3 min' : ''}`);
  }
  function checkLU(a) {
    if (!trainee('TWR')) return;
    const fin = finals(RWY[a.rwy].s); if (fin.length && fin[0].d < 5) err('LUFAF', [a.cs, fin[0].b.cs], `${fin[0].b.cs} at ${fin[0].d.toFixed(1)} NM`);
  }
  function conflictCheck(a, b) {
    // following traffic in the same direction is a normal queue; facing traffic is a conflict
    const v1 = vec(a.hdg), v2 = vec(b.hdg); const headOn = v1.x * v2.x + v1.y * v2.y < -0.3;
    if (!headOn || b.st === 'stand' || b.st === 'parked') return;
    const key = 'GC' + [a.cs, b.cs].sort().join();
    if (sim.open[key]) return;
    sim.open[key] = true;
    if (trainee(a.freq === 'APP' ? 'TWR' : a.freq) || trainee(b.freq === 'APP' ? 'TWR' : b.freq)) err('GNDCONF', [a.cs, b.cs], `nose to nose at ${whereTxt(a)} — neither can pass`);
    pilotSay(a, `${tel(a.cs)}, STOPPED, TRAFFIC AHEAD NOSE TO NOSE, REQUEST INSTRUCTIONS`);
  }
  function assessTick() {
    for (const cs in sim.gaT) if (sim.t - sim.gaT[cs] > 60) { delete sim.gaT[cs]; err('NOMISAPP', [cs], 'no coordination with APPROACH within 60 s'); }
    if (sim.rwyChgT && !sim.rwyCoord && trainee('TWR') && sim.t - sim.rwyChgT > 120) { sim.rwyCoord = true; err('NORWYCOORD', [], 'runway change to ' + (ex.ops === '10' ? '10L/10R' : '28R/28L')); }
    for (const a of live()) {
      if (a.emer && trainee('TWR') && a.flags.emT) {
        if (sim.t - a.flags.emT > 20 && !(a.lastCtl >= a.flags.emT)) once('EA' + a.cs, () => err('EMACK', [a.cs], a.emer));
        if (sim.t - a.flags.emT > 60 && !sim.alerted[a.cs]) once('EL' + a.cs, () => err('EMALERT', [a.cs], a.emer + ' · ' + (a.emWhat || '')));
      }
      if (a.req && a.req.k === 'EMER' || a.rcf) continue;
      if (a.req && (a.freq === 'GND' || a.freq === 'TWR') && trainee(a.freq) && sim.t - (a.req.t0 || (a.req.t0 = a.req.t)) > 30 && !a.req.flagged && !(a.lastCtl >= a.req.t0)) { a.req.flagged = true; err('NORESP', [a.cs], a.req.text ? a.req.text.split(', ').slice(2).join(', ').slice(0, 60) : ''); }
      if (a.fault && sim.t - a.fault.t > 25) { err('RBERR', [a.cs], a.fault.text); a.fault = null; }
      if (a.st === 'hp' && a.freq === 'GND' && trainee('GND') && sim.t - a.flags.hpAt > 90) once('XH' + a.cs, () => err('NOXFR', [a.cs], 'not transferred to TOWER at the holding point'));
      if (a.st === 'vac' && a.freq === 'TWR' && trainee('TWR') && !a.path && /_B$|_HN$/.test(a.node || '') && sim.t - a.flags.vacAt > 90) once('XV' + a.cs, () => err('NOXFR', [a.cs], 'not transferred to GROUND after vacating'));
      if (a.st === 'air' && a.freq === 'TWR' && trainee('TWR') && (a.flags.airborne || a.flags.ga) && !a.flags.cct) {
        const lim = a.kind === 'VFRDEP' ? dist(a, PTS[a.row.exit || 'REEMA']) < 0.4 * NM || dist(a, GPE) > 10 * NM : dist(a, GPE) > 10 * NM;
        if (lim) once('XA' + a.cs, () => err('NOXFR', [a.cs], 'not transferred to APPROACH before the CTR boundary'));
      }
    }
    if (trainee('TWR')) circuitAssess();
    if (Math.floor(sim.t) % 2 === 0) drawAssess();
  }
  function circuitAssess() {
    const L = live().filter((b) => b.freq === 'TWR');
    const inCct = (b) => b.st === 'air' && (b.flags.cct || b.kind === 'VFRARR' && b.flags.joined) && !b.flags.airborne || b.st === 'app' && (b.flags.cct || b.kind === 'VFRARR');
    for (const v of L.filter(inCct)) {
      const k = v.flags.cctN || 0;
      // IFR on final: the circuit / VFR traffic must be told about it
      for (const i of L.filter((b) => b.st === 'app' && b.kind === 'ARR' && b.flags.dist < 2.5 * NM)) {
        if (dist(v, i) < 5 * NM && !informed(v, i) && !(v.flags.tfc && sim.t - v.flags.tfc < 150)) once(`TF${v.cs}${i.cs}${k}`, () => err('NOTFC', [v.cs, i.cs], `${v.cs} not informed of IFR ${i.cs} on final`));
      }
      // VFR arrival joining the circuit and the circuit traffic: tell them about each other
      if (v.kind === 'VFRARR' && v.flags.joinT && sim.t - v.flags.joinT > 90) for (const c of L.filter((b) => b !== v && b.flags.cct && b.kind === 'CCT' && b.st === 'air' && RWY[b.rwy].s === RWY[v.rwy].s)) {
        if (!informed(v, c) && !informed(c, v)) once(`TJ${v.cs}${c.cs}`, () => err('NOTFC', [v.cs, c.cs], `VFR arrival ${v.cs} and circuit traffic ${c.cs} not informed of each other`));
      }
      // turned base with traffic on final and no sequence
      const lg = v.legs && v.legs[0];
      if (v.st === 'air' && lg && lg.name === 'base') {
        const f = L.find((b) => b !== v && b.st === 'app' && RWY[b.rwy].s === RWY[v.rwy].s && b.flags.dist < (3.5 + (v.flags.ext || 0) * 0.8) * NM);
        if (f && v.flags.follow !== f.cs && !informed(v, f)) once(`SQ${v.cs}${k}`, () => err('NOSEQ', [v.cs, f.cs], `${v.cs} turned base with ${f.cs} on ${(f.flags.dist / NM).toFixed(1)} NM final`));
      }
    }
    // IFR on final is told about VFR traffic on base / final ahead or close to it (class D)
    for (const i of L.filter((b) => b.st === 'app' && b.kind === 'ARR' && b.flags.dist < 4 * NM)) {
      for (const v of L.filter((b) => isVfr(b) && (b.st === 'app' || b.legs && b.legs[0] && ['base', 'final'].includes(b.legs[0].name)) && dist(b, i) < 3 * NM)) {
        if (!informed(i, v) && !(i.flags.tfc && sim.t - i.flags.tfc < 150)) once(`TI${i.cs}${v.cs}${v.flags.cctN || 0}`, () => err('NOTFC', [i.cs, v.cs], `IFR ${i.cs} not informed of VFR ${v.cs}`));
      }
    }
    // spacing on final (same runway)
    for (const s of ['N', 'S']) {
      const f = finals(s);
      for (let i = 1; i < f.length; i++) {
        const lead = f[i - 1].b, tr = f[i].b; if (isVfr(lead) || isVfr(tr)) continue;   // class D: VFR gets traffic information, not separation
        const need = lead.wake === 'L' && tr.wake === 'L' ? 1.0 : tr.wake === 'L' || lead.wake === 'L' ? 1.5 : 2.5;
        if (f[i].d - f[i - 1].d < need && f[i - 1].d > 0.2) once(`FS${lead.cs}${tr.cs}${tr.flags.cctN || 0}`, () => err('FINSPC', [tr.cs, lead.cs], `${(f[i].d - f[i - 1].d).toFixed(1)} NM behind ${lead.cs} (minimum ${need} NM)`));
      }
    }
  }
  function result(done) {
    const byC = {}; let ded = 0; for (const e of sim.err) { byC[e.c] = (byC[e.c] || 0) + e.pts; ded += e.pts; }
    const sc = Math.max(0, 100 - ded);
    const tx = sim.freq.filter((m) => m.ctl && !/^AUTO/.test(m.who)).length;
    return { score: sc, pass: sc >= 80, errors: sim.err.length, simTime: fmtT(sim.t),
      detail: sim.err.map((e) => `${fmtT(e.t)} ${e.cs} ${e.text} (${e.c} -${e.pts}) ${e.where}`).join(' | ') + (done ? '' : (sim.err.length ? ' | ' : '') + 'Stopped before the end of the exercise'),
      metrics: { position: pos, transmissions: tx, completed: !!done, deductions: byC, errors: sim.err, movements: sim.ac.filter((a) => a.times.F || a.times.ATA).length } };
  }

  /* ================= training record ================= */
  async function startRecord() {
    if (!window.SACA || sim.logId || pos === 'DEMO') return;
    try { sim.logId = await SACA.start({ module: 'TWR', exercise: `${ex.id} · ${ex.title}`.slice(0, 120), partner: pos === 'BOTH' ? 'Solo · GND + LCL' : pos === 'GND' ? 'Solo · GND (LCL computer)' : 'Solo · LCL (GND computer)', mode: 'solo' }); } catch (e) {}
  }
  function endRecord(done) { if (sim && sim.logId) { const id = sim.logId; sim.logId = null; SACA.end(id, result(done)).catch(() => {}); } }
  function endExercise(done) {
    if (sim.ended) return; sim.ended = true; run = false; $('run').textContent = 'Start'; $('run').dataset.on = '0';
    endRecord(done); drawAssess(true);
    showOvl(`<h2>Exercise ${done ? 'complete' : 'stopped'}</h2>${assessHtml(true)}<p><button onclick="document.getElementById('ovl').hidden=true">Close</button></p>`);
  }
  window.addEventListener('pagehide', () => { if (sim && sim.logId && sim.t > 0) { try { SACA.end(sim.logId, result(false)); } catch (e) {} } });

  /* ================= voice in ================= */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const WD = { ZERO: '0', OH: '0', ONE: '1', WON: '1', TWO: '2', TOO: '2', THREE: '3', TREE: '3', FOUR: '4', FOR: '4', FOWER: '4', FIVE: '5', FIFE: '5', SIX: '6', SEVEN: '7', EIGHT: '8', NINE: '9', NINER: '9' };
  const NATO_L = Object.fromEntries(Object.entries(NATO).map(([k, v]) => [v.toUpperCase().replace('-', ''), k])); Object.assign(NATO_L, { ALPHA: 'A', JULIET: 'J', XRAY: 'X', WHISKY: 'W', CHARLY: 'C' });
  const ALIAS = { SVA: ['SAUDIA', 'SAUDI A', 'SAUDI', 'SOUDIA', 'SORRY A', 'SODIA'], NAS: ['NAS EXPRESS', 'NASS EXPRESS', 'NAS', 'NASS'], FAD: ['FLYADEAL', 'FLY A DEAL', 'FLY ADEAL', 'FLY DEAL', 'FLY IDEAL'], UAE: ['EMIRATES', 'EMIRATE'], QTR: ['QATARI', 'QATAR'], KAC: ['KUWAITI', 'KUWAIT'], RJA: ['JORDANIAN', 'JORDAN'], RSF: ['RSAF', 'R S A F', 'ROYAL SAUDI'] };
  function norm(raw) {
    let s = ' ' + String(raw).toUpperCase().replace(/[’']/g, '').replace(/[,.?!;:]/g, ' ').replace(/-/g, ' ') + ' ';
    s = s.replace(/\bTAKE OFF\b|\bTAKEOFF\b/g, 'TAKEOFF').replace(/\bPUSHBACK\b/g, 'PUSH BACK').replace(/\bSTARTUP\b/g, 'START UP');
    s = s.replace(/\b[A-Z]+\b/g, (w) => (WD[w] !== undefined ? (w === 'FOR' ? w : WD[w]) : w));
    s = s.replace(/\b(\d) THOUSAND(?: (\d) HUNDRED)?\b/g, (_, a, b) => String(+a * 1000 + (b ? +b * 100 : 0)));
    for (let i = 0; i < 4; i++) s = s.replace(/\b(\d+) (\d)\b/g, (m, a, b) => (a.length < 5 ? a + b : m));
    s = s.replace(/\b(\d\d) (LEFT|RIGHT)\b/g, (_, d, w) => d + w[0]);
    s = s.replace(/\b(\d\d)(LEFT|RIGHT)\b/g, (_, d, w) => d + w[0]);
    return s.replace(/\s+/g, ' ');
  }
  const letters = (s) => s.replace(/\b[A-Z]+\b/g, (w) => (NATO_L[w] ? NATO_L[w] : w));
  function findCs(s) {
    const L = letters(s).replace(/\b([A-Z])((?: [A-Z]\b)+)/g, (m, a, rest) => a + rest.replace(/ /g, ''));
    for (const a of live()) {
      if (/^HZ/.test(a.cs)) { const tail = a.cs.slice(2); const m = new RegExp('\\b(?:HZ ?' + tail + '|' + tail + '|H ?' + tail.slice(1) + ')\\b').exec(L); if (m) return { a, rest: L.slice(0, m.index) + ' ' + L.slice(m.index + m[0].length) }; continue; }
      const pre = a.cs.slice(0, 3), num = a.cs.slice(3); const names = (ALIAS[pre] || []).concat(TEL[pre] ? [TEL[pre]] : [], [pre]);
      const m = new RegExp('\\b(?:' + names.map((n) => n.replace(/ /g, '\\s*')).join('|') + ')\\s*((?:\\d\\s*){1,5})').exec(s);
      if (m && m[1].replace(/\s/g, '') === num) return { a, rest: s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length) };
    }
    const m0 = /^\s*(?:[A-Z]+\s+){0,2}(\d{2,5})\b/.exec(s);   // e.g. "SAUDI A 1021 …": only a number at the start of the call
    if (m0 && !/\b(QNH|SQUAWK|WIND|GROUND|TOWER|STAND|RUNWAY|FEET|KNOTS|HEADING|CONTACT)\s*$/.test(s.slice(0, m0.index + m0[0].length - m0[1].length))) {
      const hit = live().filter((a) => !/^HZ/.test(a.cs) && a.cs.slice(3) === m0[1]); if (hit.length === 1) return { a: hit[0], rest: s.replace(m0[1], ' ') };
    }
    return null;
  }
  function parseSpeech(raw) {
    const s = norm(raw); const c = findCs(s); if (!c) return { cs: null };
    let t = ' ' + letters(c.rest.replace(/\b(LEFT|RIGHT)\b/g, '§$1')).replace(/§([A-Z])\b/g, (_, l) => (l === 'L' ? 'LEFT' : 'RIGHT')) + ' ';
    t = t.replace(/§(LEFT|RIGHT)/g, '$1');
    const K = []; let m; const R = (x) => (/^\d\d[LR]$/.test(x) ? x : null);
    const rw = (m = /RUNWAY (\d\d[LR])/.exec(t)) ? m[1] : null;
    if (/START UP (AND PUSH BACK )?APPROVED|START UP APPROVED/.test(t)) K.push({ c: 'SU' });
    if (/CLEARED TO O[A-Z]{3}|FLIGHT PLANNED ROUTE| VIA (ALFA|ALPHA|BRAVO|A|B) ?(ONE|1)\b|(ALFA|ALPHA|BRAVO|A|B) ?(ONE|1) DEPARTURE|CLEARED TO LEAVE CONTROL ZONE/.test(t) && !/CLEARED TO LAND/.test(t)) K.push({ c: 'CLR' });
    if (/PUSH BACK (AND START UP )?APPROVED|PUSH AND START APPROVED/.test(t)) { K.push({ c: 'PB', a: (m = /FACING (EAST|WEST)/.exec(t)) ? [m[1]] : [] }); if (/START/.test(t) && !K.some((k) => k.c === 'SU')) K.unshift({ c: 'SU' }); }
    if ((m = /\bTAXI(?: TO)? (?:HOLDING (?:POINT|POSITION) )?([C-H])?\s*(?:RUNWAY )?(\d\d[LR])?(?: VIA ((?:[A-H] ?)+))?/.exec(t)) && !/CONTINUE TAXI/.test(t)) {
      const st = /STAND (\d)(\d{1,2})\b/.exec(t); const via = (m[3] || ((/VIA ((?:[A-H] ?)+)/.exec(t) || [])[1]) || '').trim().split(/\s+/).filter(Boolean).flatMap((x) => (/^[A-H]+$/.test(x) ? x.split('') : []));
      const a = []; if (st) a.push(st[1] + '-' + +st[2]); else { if (m[1]) a.push(m[1]); if (m[2] || rw) a.push(m[2] || rw); }
      if (via.length) a.push('VIA', ...via); K.push({ c: 'TX', a });
    }
    if (/HOLD POSITION/.test(t)) K.push({ c: 'HP' });
    if (/CONTINUE TAXI/.test(t)) K.push({ c: 'CONT' });
    if ((m = /CROSS RUNWAY (\d\d[LR])/.exec(t))) K.push({ c: 'XR', a: [m[1]] });
    if ((m = /HOLD SHORT (?:OF )?RUNWAY (\d\d[LR])/.exec(t))) K.push({ c: 'HS', a: [m[1]] });
    if (/ROGER (MAYDAY|PAN)/.test(t)) K.push({ c: 'RMD' });
    if (/ENTER (?:THE )?CONTROL ZONE/.test(t)) K.push({ c: 'ENT' });
    if (/\bQNH \d{4}/.test(t) && !/ENTER (?:THE )?CONTROL ZONE/.test(t)) K.push({ c: 'WX' });
    if (/LINE UP/.test(t)) K.push({ c: 'LU', a: rw ? [rw] : [] });
    if (/CLEARED FOR (IMMEDIATE )?TAKEOFF/.test(t)) K.push({ c: 'CTO', a: rw ? [rw] : [], imm: /IMMEDIATE/.test(t) });
    if (/CANCEL TAKEOFF|STOP IMMEDIATELY/.test(t)) K.push({ c: 'CNL' });
    if (/CLEARED TO LAND/.test(t)) K.push({ c: 'CLL', a: rw ? [rw] : [] });
    if (/CLEARED TOUCH AND GO/.test(t)) K.push({ c: 'TGO', a: rw ? [rw] : [] });
    if (/CONTINUE APPROACH/.test(t)) K.push({ c: 'CONT' });
    if (/GO AROUND/.test(t)) K.push({ c: 'GA' });
    if ((m = /VACATE (?:VIA |AT )?(?:TAXIWAY )?([C-H])\b/.exec(t))) K.push({ c: 'VAC', a: [m[1]] });
    if (/APPROVED.*JOIN|THEN JOIN|EXPECT (?:TO )?JOIN/.test(t)) K.push({ c: 'AJC' });
    else if (/JOIN (?:LEFT |RIGHT )?(?:DOWNWIND|HAND CIRCUIT|CIRCUIT)/.test(t)) K.push({ c: 'JDW', a: rw ? [rw] : [] });
    else if (/JOIN (?:LEFT |RIGHT )?BASE/.test(t)) K.push({ c: 'JBS', a: rw ? [rw] : [] });
    else if (/STRAIGHT IN|JOIN FINAL/.test(t)) K.push({ c: 'JST', a: rw ? [rw] : [] });
    if (/EXTEND DOWNWIND/.test(t)) K.push({ c: 'EXT' });
    if ((m = /SQUAWK (\d{4})/.exec(t)) && !K.some((k) => k.c === 'CLR')) K.push({ c: 'SQ', a: [m[1]] });
    if (/CONTACT (?:FALCON )?TOWER|TOWER 118/.test(t)) K.push({ c: 'CT' });
    if (/CONTACT (?:FALCON )?GROUND|GROUND 121/.test(t)) K.push({ c: 'CG' });
    if (/CONTACT (?:FALCON )?APPROACH|APPROACH 124/.test(t)) K.push({ c: 'CA' });
    if ((m = /\bNUMBER (\d)\b/.exec(t))) { const me = c.a; const b = +m[1] > 1 ? aheadOf(me) : null; K.push({ c: 'SEQ', a: [m[1]].concat(b ? [b.cs] : []) }); }
    if (/SHORT (?:BASE|APPROACH)/.test(t)) K.push({ c: 'SB' });
    if ((m = /\bORBIT (LEFT|RIGHT)/.exec(t)) || (m = /\b(?:MAKE )?(?:ONE )?ORBIT\b/.exec(t))) K.push({ c: 'ORB', a: [m[1] || 'LEFT'] });
    if ((m = /\bTRAFFIC (.*)/.exec(t)) && !K.some((k) => k.c === 'SEQ')) { const b = guessTfc(c.a, m[1]); K.push(b ? { c: 'TFC', a: [b.cs] } : { c: 'TFC', a: m[1].trim().split(' ').slice(0, 8) }); }
    if (/\bREPORT (FINAL|DOWNWIND|BASE)/.test(t) && !K.some((k) => /^J/.test(k.c))) K.push({ c: 'REP', a: [/\bREPORT (FINAL|DOWNWIND|BASE)/.exec(t)[1]] });
    return { cs: c.a.cs, cmds: K, heard: s.trim() };
  }
  // which aircraft a spoken traffic information refers to: by type word or position, otherwise the nearest relevant one
  function guessTfc(me, words) {
    const w = String(words || ''); const cand = live().filter((b) => b !== me && ['air', 'app', 'roll', 'lu'].includes(b.st));
    const byType = cand.filter((b) => w.includes(typeSay(b).split(' ')[0]) || w.includes(b.type));
    const pool = byType.length ? byType : cand;
    const want = /FINAL/.test(w) ? (b) => b.st === 'app' : /DOWNWIND/.test(w) ? (b) => b.legs && b.legs[0] && b.legs[0].name === 'downwind' : /BASE/.test(w) ? (b) => b.legs && b.legs[0] && b.legs[0].name === 'base' : () => true;
    return pool.filter(want).sort((p, q) => dist(me, p) - dist(me, q))[0] || null;
  }
  let rec = null, finalTxt = '', liveTxt = '';
  function audioMode(m) { try { if (navigator.audioSession) navigator.audioSession.type = m; } catch (e) {} }
  function pttStart() {
    if (ptt) return;
    if (!SR) { showParsed('Voice is not available in this browser. Use Chrome or Edge on a computer or Android, or Safari on iPhone/iPad. Type instead.'); return; }
    ptt = true; finalTxt = ''; liveTxt = ''; $('ptt').dataset.on = '1'; $('ptt').textContent = '● TRANSMITTING'; audioMode('play-and-record');
    try {
      let acc = '', seg = '', segLive = '';
      rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = !IOS; rec.maxAlternatives = 1;
      rec.onresult = (e) => { let f = '', l = ''; for (let i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) f += e.results[i][0].transcript + ' '; else l += e.results[i][0].transcript + ' '; } seg = f; segLive = f + l; finalTxt = acc + seg; liveTxt = acc + segLive; $('heard').textContent = liveTxt + ' …'; };
      rec.onerror = (e) => { if (/not-allowed/.test(e.error)) showParsed('Microphone or speech recognition is blocked. Allow the microphone for this site.'); };
      rec.onend = () => { acc = acc + (seg || segLive); seg = ''; segLive = ''; finalTxt = acc; liveTxt = acc; if (ptt) { try { rec.start(); } catch (x) {} } else finish(); };
      rec.start();
    } catch (e) { ptt = false; showParsed('Could not start the microphone.'); }
  }
  function pttStop() { if (!ptt) return; ptt = false; $('ptt').dataset.on = '0'; $('ptt').textContent = '🎙 PTT'; unlock(); try { rec && rec.stop(); } catch (e) { finish(); } }
  let finishing = false;
  function finish() {
    if (finishing) return; finishing = true;
    setTimeout(() => { finishing = false; try { rec && rec.abort(); } catch (e) {} audioMode('playback'); const t = (finalTxt || liveTxt).trim(); if (!t) { $('heard').textContent = '(nothing heard)'; return; } heard(t); }, IOS ? 400 : 60);
  }
  function heard(t) {
    $('heard').textContent = '“' + t + '”';
    if (!sim) return;
    const p = parseSpeech(t);
    if (!p.cs) { showParsed('Callsign not recognised'); radio(async () => { await sleep(600); logTx(pos === 'GND' ? 'GND' : 'TWR', 'UNKNOWN', 'STATION CALLING FALCON, SAY AGAIN'); await speak('station calling falcon, say again', 'X'); }); return; }
    if (!p.cmds.length) { showParsed(`${p.cs}  (no instruction recognised)`); const a = acOf(p.cs); if (a && trainee(a.freq)) pilotSay(a, `${tel(a.cs)}, SAY AGAIN`); return; }
    showParsed(`${p.cs}  ${p.cmds.map((k) => k.c + (k.a && k.a.length ? ' ' + k.a.join(' ') : '')).join('  ')}`);
    issue(p.cs, p.cmds, 'trainee');
  }
  window.__twrHeard = heard;
  function showParsed(t) { $('parsed').textContent = t; }

  /* ================= drawing: aerodrome ================= */
  const cv = $('ad'), ctx = cv.getContext('2d'), tv = $('tsd'), tctx = tv.getContext('2d');
  const V = { cx: 100, cy: 250, k: 0.2 };
  let W = 0, H = 0, DPR = 1;
  function fit() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR;
    const r2 = tv.getBoundingClientRect(); tv.width = r2.width * DPR; tv.height = r2.height * DPR;
  }
  function homeView() { fit(); V.k = Math.min(W / 4800, (H * 0.74) / 1950); V.cx = 60; V.cy = 1300 - (H / 2 - 24) / V.k; }
  const S = (p) => ({ x: W / 2 + (p.x - V.cx) * V.k, y: H / 2 - (p.y - V.cy) * V.k });
  const Wd = (sx, sy) => ({ x: V.cx + (sx - W / 2) / V.k, y: V.cy - (sy - H / 2) / V.k });
  function poly(pts, fill) { ctx.beginPath(); pts.forEach((p, i) => { const s = S(p); i ? ctx.lineTo(s.x, s.y) : ctx.moveTo(s.x, s.y); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
  function seg(a, b, w, col) { const s1 = S(a), s2 = S(b); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, w * V.k); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s1.x, s1.y); ctx.lineTo(s2.x, s2.y); ctx.stroke(); }
  function txt(p, t, col, size, align) { const s = S(p); ctx.fillStyle = col; ctx.font = `${size || 11}px ui-monospace,Menlo,Consolas,monospace`; ctx.textAlign = align || 'left'; ctx.fillText(t, s.x, s.y); ctx.textAlign = 'left'; }
  function drawAD() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.fillStyle = '#0b1716'; ctx.fillRect(0, 0, W, H);
    // aprons
    poly([{ x: 1950, y: 940 }, { x: 2300, y: 940 }, { x: 2300, y: 1250 }, { x: 1950, y: 1250 }], '#26302f');
    poly([{ x: 1240, y: 940 }, { x: 1920, y: 940 }, { x: 1920, y: 1250 }, { x: 1240, y: 1250 }], '#26302f');
    poly([{ x: -1300, y: 940 }, { x: 1160, y: 940 }, { x: 1160, y: 1230 }, { x: -1300, y: 1230 }], '#26302f');
    poly([{ x: -2080, y: 940 }, { x: -1450, y: 940 }, { x: -1450, y: 1230 }, { x: -2080, y: 1230 }], '#26302f');
    [['APRON 1', 2120], ['APRON 2', 1580], ['APRON 3', 0], ['APRON 4', -1760]].forEach(([n, x]) => txt({ x, y: 1190 }, n, '#6c8582', 11, 'center'));
    // taxiways
    const tw = '#3b4a4a';
    seg({ x: -2050, y: A_Y }, { x: 2250, y: A_Y }, 23, tw); seg({ x: -HALF, y: B_Y }, { x: HALF, y: B_Y }, 23, tw);
    for (const k in XW) { seg({ x: N[k + '_A'].x, y: A_Y }, { x: XW[k], y: B_Y }, 23, tw); seg({ x: XW[k], y: B_Y }, { x: XW[k], y: RY.S }, 23, tw); }
    for (const s of Object.values(STANDS)) seg({ x: s.x, y: A_Y }, s, 10, '#323f3e');
    // runways
    for (const sN of ['N', 'S']) {
      seg({ x: -HALF, y: RY[sN] }, { x: HALF, y: RY[sN] }, 45, '#1a1f22');
      ctx.setLineDash([10, 9]); seg({ x: -HALF + 120, y: RY[sN] }, { x: HALF - 120, y: RY[sN] }, 1, '#cfd8d6'); ctx.setLineDash([]);
      if (sim && sim.closed[sN]) { for (let x = -HALF + 150; x < HALF; x += 300) { seg({ x: x - 60, y: RY[sN] - 40 }, { x: x + 60, y: RY[sN] + 40 }, 8, '#ff5d4f'); seg({ x: x - 60, y: RY[sN] + 40 }, { x: x + 60, y: RY[sN] - 40 }, 8, '#ff5d4f'); } txt({ x: 0, y: RY[sN] + 60 }, 'CLOSED · ' + sim.closed[sN].what + (sim.closed[sN].insp ? ' · INSPECTION IN PROGRESS' : ''), '#ff8a7f', 12, 'center'); }
      const occ = sim && rwyOccupant(sN);
      if (occ) seg({ x: -HALF, y: RY[sN] + 30 }, { x: HALF, y: RY[sN] + 30 }, 4, '#ff5d4f88');
    }
    txt({ x: HALF + 30, y: RY.N - 10 }, '28R', '#e7efe9', 13); txt({ x: -HALF - 30, y: RY.N - 10 }, '10L', '#e7efe9', 13, 'right');
    txt({ x: HALF + 30, y: RY.S - 10 }, '28L', '#e7efe9', 13); txt({ x: -HALF - 30, y: RY.S - 10 }, '10R', '#e7efe9', 13, 'right');
    // holding points
    for (const k in XW) for (const h of ['_HN', '_HM', '_HS']) { const n = N[k + h]; seg({ x: n.x - 16, y: n.y }, { x: n.x + 16, y: n.y }, 4, '#e6c045'); }
    for (const k in XW) { txt({ x: XW[k] + 22, y: B_Y + 60 }, k, '#9fe0b8', 12); txt({ x: XW[k] + 22, y: 0 }, k, '#9fe0b8', 11); }
    txt({ x: 2120, y: A_Y + 12 }, 'A', '#9fe0b8', 12); txt({ x: 1650, y: B_Y - 30 }, 'B', '#9fe0b8', 12);
    if (V.k > 0.34) for (const s of Object.values(STANDS)) txt({ x: s.x, y: s.y + 55 }, s.id, '#6f8a87', 9, 'center');
    // tower, VOR
    txt({ x: -70, y: 1262 }, '✪ TWR', '#c9d6d3', 11, 'center'); txt(GPE, '⊡ GPE', '#8fb0aa', 11);
    // north arrow (runway 282°/102° magnetic: north is 12° left of up)
    const na = { x: W - 30, y: 34 }; const v = vec(0); ctx.strokeStyle = '#8fb0aa'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(na.x - v.x * 14, na.y + v.y * 14); ctx.lineTo(na.x + v.x * 14, na.y - v.y * 14); ctx.stroke(); ctx.fillStyle = '#8fb0aa'; ctx.font = '11px monospace'; ctx.fillText('N', na.x + v.x * 18 - 4, na.y - v.y * 18 - 2);
    if (!sim) return;
    // aircraft
    for (const a of live()) {
      const p = S(a); if (p.x < -60 || p.x > W + 60 || p.y < -60 || p.y > H + 60) continue;
      const col = a.cs === selCs ? '#ffd24a' : a.emer || a.rcf ? '#ff5d4f' : a.freq === 'GND' ? '#5be37d' : a.freq === 'TWR' ? '#4fc3ff' : '#93a3b6';
      const span = SPAN[a.type] || 36; const px = Math.max(11, span * V.k);
      ctx.save(); ctx.translate(p.x, p.y); const v2 = vec(a.hdg); ctx.rotate(Math.atan2(-v2.y, v2.x));
      ctx.fillStyle = col; ctx.beginPath();
      const L = px, Wg = px; // fuselage along +x
      ctx.moveTo(L * 0.5, 0); ctx.lineTo(L * 0.1, -L * 0.06); ctx.lineTo(0, -Wg * 0.5); ctx.lineTo(-L * 0.08, -Wg * 0.5); ctx.lineTo(-L * 0.05, -L * 0.06); ctx.lineTo(-L * 0.38, -L * 0.05); ctx.lineTo(-L * 0.45, -Wg * 0.2); ctx.lineTo(-L * 0.5, -Wg * 0.2); ctx.lineTo(-L * 0.48, 0);
      ctx.lineTo(-L * 0.5, Wg * 0.2); ctx.lineTo(-L * 0.45, Wg * 0.2); ctx.lineTo(-L * 0.38, L * 0.05); ctx.lineTo(-L * 0.05, L * 0.06); ctx.lineTo(-L * 0.08, Wg * 0.5); ctx.lineTo(0, Wg * 0.5); ctx.lineTo(L * 0.1, L * 0.06); ctx.closePath(); ctx.fill();
      ctx.restore();
      if (showLbl || a.cs === selCs) {
        ctx.font = '11px ui-monospace,Menlo,Consolas,monospace'; ctx.fillStyle = col;
        ctx.fillText(a.cs, p.x + 9, p.y - 7);
        ctx.fillStyle = '#9db4b0'; ctx.fillText(lab2(a), p.x + 9, p.y + 6);
      }
      if (a.req && trainee(a.freq)) { ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, 13 + (sim.t * 4 % 4), 0, Math.PI * 2); ctx.stroke(); }
      if (a.cs === selCs && a.path) { ctx.strokeStyle = '#ffd24a88'; ctx.setLineDash([5, 5]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x, p.y); for (let i = a.pi; i < a.path.length; i++) { const s = S(N[a.path[i]]); ctx.lineTo(s.x, s.y); } ctx.stroke(); ctx.setLineDash([]); }
    }
  }
  function lab2(a) {
    const stx = { stand: 'STAND ' + (a.stand || ''), push: 'PUSH', ready: 'READY', taxi: a.flags.hold ? 'HOLD' : a.spd > 0 ? 'TAXI' : 'STOP', hp: 'HP ' + (a.hpNode ? a.hpNode[0] : '') + ' ' + a.rwy, lu: 'LU ' + a.rwy, roll: 'T/O ' + a.rwy, land: 'LDG ' + a.rwy, vac: 'VACATED', parked: 'ON STAND', app: (a.flags.dist / NM).toFixed(1) + 'NM ' + a.rwy + (a.flags.cll ? ' CL' : ''), air: '' }[a.st] || a.st;
    const tag = a.emer ? a.emer + ' ' : a.rcf ? '7600 ' : '';
    if (a.st === 'air' || a.st === 'app') return `${tag}${pad(Math.round(a.alt / 100), 3)} ${Math.round(a.spd)}kt ${a.st === 'app' ? stx : ''}`;
    if (a.st === 'disabled') return `${tag}DISABLED ON RWY ${a.rwy}`;
    return `${a.type} ${stx}`;
  }
  function drawTSD() {
    const w = tv.width / DPR, h = tv.height / DPR; tctx.setTransform(DPR, 0, 0, DPR, 0, 0); tctx.fillStyle = '#071010'; tctx.fillRect(0, 0, w, h);
    const k = (w / 2 - 8) / (12.5 * NM); const c = { x: w / 2, y: h / 2 };
    const T = (p) => ({ x: c.x + (p.x - GPE.x) * k, y: c.y - (p.y - GPE.y) * k });
    tctx.strokeStyle = '#2b5552'; tctx.lineWidth = 1; tctx.beginPath(); tctx.arc(c.x, c.y, 10 * NM * k, 0, Math.PI * 2); tctx.stroke();
    tctx.strokeStyle = '#1d3a38'; tctx.beginPath(); tctx.arc(c.x, c.y, 5 * NM * k, 0, Math.PI * 2); tctx.stroke();
    for (const r of ['28R', '28L', '10L', '10R']) { const R = RWY[r]; if (!R.th) continue; const a = T(R.th), b = T({ x: R.th.x - R.d * 10 * NM, y: R.th.y }); if ((ex.ops === '10') !== r.startsWith('10')) continue; tctx.strokeStyle = '#23423f'; tctx.setLineDash([3, 4]); tctx.beginPath(); tctx.moveTo(a.x, a.y); tctx.lineTo(b.x, b.y); tctx.stroke(); tctx.setLineDash([]); }
    for (const sN of ['N', 'S']) { const a = T({ x: -HALF, y: RY[sN] }), b = T({ x: HALF, y: RY[sN] }); tctx.strokeStyle = '#c9d6d3'; tctx.lineWidth = 2; tctx.beginPath(); tctx.moveTo(a.x, a.y); tctx.lineTo(b.x, b.y); tctx.stroke(); }
    tctx.font = '9px monospace';
    for (const [n, p] of Object.entries(PTS)) { const s = T(p); tctx.fillStyle = '#8fb0aa'; tctx.beginPath(); tctx.moveTo(s.x, s.y - 4); tctx.lineTo(s.x + 3.5, s.y + 3); tctx.lineTo(s.x - 3.5, s.y + 3); tctx.fill(); tctx.fillText(n, s.x + 5, s.y + 3); }
    if (!sim) return;
    for (const a of live()) {
      if (onGround(a) && a.st !== 'roll' && a.st !== 'land') continue;
      const s = T(a); const col = a.cs === selCs ? '#ffd24a' : a.emer || a.rcf ? '#ff5d4f' : a.freq === 'TWR' ? '#4fc3ff' : '#93a3b6';
      tctx.fillStyle = col; tctx.fillRect(s.x - 2.5, s.y - 2.5, 5, 5);
      const v = vec(a.hdg); tctx.strokeStyle = col; tctx.beginPath(); tctx.moveTo(s.x, s.y); tctx.lineTo(s.x + v.x * 12, s.y - v.y * 12); tctx.stroke();
      tctx.fillText(a.cs, s.x + 5, s.y - 4); tctx.fillStyle = '#9db4b0'; tctx.fillText(pad(Math.round(a.alt / 100), 3) + ' ' + Math.round(a.spd), s.x + 5, s.y + 6);
    }
  }

  /* ================= panels ================= */
  function drawFreq() {
    const el = $('freq'); if (!el || !sim) return;
    el.innerHTML = sim.freq.slice(-80).reverse().map((m) => `<div class="${m.f}"><span class="f">${m.f}</span> <span class="dim">${fmtT(m.t)}</span> <b class="${m.ctl ? 'ctl' : ''}">${esc(m.who)}</b> ${esc(m.text)}</div>`).join('');
  }
  function stripHtml(a) {
    const cls = /ARR/.test(a.kind) ? 'arr' : a.kind === 'CCT' || a.kind === 'REPO' ? 'loc' : 'dep';
    const xf = a.freq === 'APP' && a.flags.toApp ? ' xfr' : '';
    const route = a.kind === 'REPO' ? 'REPOSITION → ' + (a.row.to || '') : a.kind === 'DEP' ? (a.rwy.startsWith('28') ? 'A1 ' : 'B1 ') + (a.row.route || '') : a.kind === 'VFRDEP' ? 'VFR ' + (a.row.exit || '') : a.kind === 'VFRARR' ? 'VFR ' + (a.row.entry || '') : a.kind === 'CCT' ? 'CCT ×' + (a.circuits || 1) : 'ILS ' + a.rwy;
    const adep = a.kind === 'REPO' ? 'OEGP' : /ARR/.test(a.kind) ? (a.row.from || '') + '→OEGP' : 'OEGP→' + (a.row.dest || (a.kind === 'CCT' ? 'OEGP' : ''));
    const t1 = a.times.F ? 'ATD ' + clockHHMM(a.times.F) : a.times.ATA ? 'ATA ' + clockHHMM(a.times.ATA) : /ARR/.test(a.kind) ? 'ETA ' + clockHHMM(+a.row.t + 150) : 'ETD ' + clockHHMM(+a.row.t + 600);
    const ctl = [a.flags.su ? 'SU' : '', a.flags.clr ? 'CLR' : '', a.flags.pushed ? 'PB' : '', a.times.taxi ? 'TX' : '', a.flags.lu ? 'LU' : '', a.flags.cto ? 'T/O' : '', a.flags.cll ? 'CL' : '', a.flags.ga ? 'GA' : ''].filter(Boolean).join(' ');
    return `<div class="strip ${cls}${xf}${a.cs === selCs ? ' sel' : ''}${a.req && trainee(a.freq) ? ' cock' : ''}" data-cs="${a.cs}">
      <div><b>${a.cs}</b>${a.emer || a.rcf ? ` <b style="color:#c00">${a.emer || 'RCF'}</b>` : ''}<br>${a.type}/${a.wake}</div><div>${adep}<br>${esc(route)}</div><div class="r">${a.sq || ''}<br>${t1}</div>
      <div class="dim" style="grid-column:1/4;color:#555">${a.stand ? 'STD ' + a.stand + ' · ' : ''}${a.rwy} · ${a.row.rfl || (a.kind.startsWith('VFR') || a.kind === 'CCT' ? '4500' : '')} ${ctl ? '· ' + ctl : ''}</div></div>`;
  }
  function drawBoards() {
    if (!sim) return;
    const L = sim.ac;
    const gPend = L.filter((a) => a.st === 'wait' && !/ARR/.test(a.kind)).sort((p, q) => p.row.t - q.row.t);
    const gArr = L.filter((a) => a.st !== 'gone' && a.st !== 'wait' && a.freq === 'GND' && a.flags.landed);
    const gDep = L.filter((a) => a.st !== 'gone' && a.st !== 'wait' && a.freq === 'GND' && !a.flags.landed);
    $('bGnd').innerHTML = `<div class="lbl">ACTIVE · ARRIVALS</div>${gArr.map(stripHtml).join('')}<div class="sep">RWY ${opsDep()}</div><div class="lbl">ACTIVE · DEPARTURES</div>${gDep.map(stripHtml).join('')}<div class="lbl" style="margin-top:8px">PENDING (ETD)</div>${gPend.slice(0, 5).map(stripHtml).join('')}`;
    const tw = L.filter((a) => a.st !== 'gone' && a.st !== 'wait' && a.freq === 'TWR');
    const est = L.filter((a) => /ARR/.test(a.kind) && (a.st === 'wait' || a.freq === 'APP' && !a.flags.airborne && a.st !== 'gone'));
    const bay = (sN) => {
      const mine = tw.filter((a) => RWY[a.rwy] && RWY[a.rwy].s === sN);
      const air = mine.filter((a) => a.st === 'air' && (a.flags.airborne || a.flags.ga) && !a.flags.cct);
      const arr = mine.filter((a) => (a.st === 'app' || a.st === 'air' && !air.includes(a)) && !(a.flags.cll && a.st === 'app' && a.flags.dist < 2 * NM)).sort((p, q) => (q.flags.dist || 9e9) - (p.flags.dist || 9e9));
      const using = mine.filter((a) => ['lu', 'roll', 'land'].includes(a.st) || a.st === 'app' && a.flags.cll && a.flags.dist < 2 * NM || a.st === 'vac');
      const dep = mine.filter((a) => ['hp', 'taxi'].includes(a.st));
      const name = sN === 'N' ? (ex.ops === '10' ? '10L' : '28R') : (ex.ops === '10' ? '10R' : '28L');
      return `<div class="lbl">RWY ${name}</div>${air.map(stripHtml).join('')}${arr.map(stripHtml).join('')}<div class="sep">${name}</div>${using.map(stripHtml).join('')}<div class="sep">${name}</div>${dep.map(stripHtml).join('')}`;
    };
    $('bLcl').innerHTML = bay('N') + '<div style="height:8px"></div>' + bay('S') + `<div class="lbl" style="margin-top:8px">ESTIMATES</div>${est.slice(0, 4).map(stripHtml).join('')}`;
  }
  function drawCard() {
    const a = selCs && acOf(selCs); const el = $('card');
    if (!a || a.st === 'wait' || a.st === 'gone') { el.hidden = true; return; }
    el.hidden = false;
    const btn = (lbl, cmd) => `<button data-q="${esc(cmd)}">${lbl}</button>`;
    const B = [];
    if (a.freq === 'GND') {
      if (a.row.wx && !a.flags.wx && !a.flags.landed) B.push(btn('DEPARTURE INFO (RWY, WIND, QNH)', 'WX'));
      if (a.st === 'stand' && a.kind === 'DEP' && a.row.appClr && !a.flags.rqc) B.push(btn('☎ REQUEST CLEARANCE FROM APP', 'RQC'));
      if (a.st === 'stand' && a.kind === 'DEP') { if (!a.flags.su) B.push(btn(a.row.appClr ? 'START UP' : 'START UP + CLEARANCE', a.row.appClr ? 'SU' : 'SU CLR')); if (a.row.appClr && a.flags.appClr && !a.flags.clr) B.push(btn('ATC CLEARANCE', 'CLR')); if (a.flags.su) B.push(btn('PUSH BACK', 'PB')); }
      if (a.st === 'stand' && a.kind === 'REPO') { if (!a.flags.su) B.push(btn('START UP', 'SU')); if (a.flags.su) B.push(btn('PUSH BACK', 'PB')); }
      if (a.kind === 'VFRDEP' && !a.flags.clr) B.push(btn('VFR CLEARANCE', 'CLR'));
      if (a.kind === 'REPO' && a.st === 'ready') B.push(btn('TAXI STAND ' + a.row.to, 'TX ' + a.row.to));
      else if (a.st === 'stand' && !/DEP|REPO/.test(a.kind) || a.st === 'ready') B.push(btn('TAXI ' + a.rwy, 'TX ' + a.rwy));
      if (a.flags.landed) B.push(btn('TAXI STAND ' + a.stand, 'TX ' + a.stand));
      if (a.st === 'hp') B.push(btn('CONTACT TOWER', 'CT'));
    }
    if (a.freq === 'TWR') {
      if (a.st === 'hp') { B.push(btn('LINE UP', 'LU')); B.push(btn('TAKE OFF', 'CTO')); }
      if (a.st === 'lu') B.push(btn('TAKE OFF', 'CTO'));
      if (a.st === 'app' || a.st === 'air' && a.flags.cct) { B.push(btn('CLEARED TO LAND', 'CLL')); if (/VFR|CCT/.test(a.kind) && RWY[a.rwy].s !== 'N' || a.flags.cctOk && !a.flags.cctDone) B.push(btn('TOUCH AND GO', 'TGO')); B.push(btn('GO AROUND', 'GA')); }
      if (a.req && a.req.k === 'VFRIN') B.push(btn('ENTER CTR VIA ' + (a.row.entry || ''), 'ENT'));
      if (a.row.cctReq && a.st === 'app' && !a.flags.cctOk) B.push(btn('APPROVE T&G ' + a.rwy + ' → CIRCUIT ' + opsVfr(), 'AJC'));
      if (a.flags.awaitJDW) B.push(btn('JOIN ' + cctSide(opsVfr()) + ' DOWNWIND ' + opsVfr(), 'JDW ' + opsVfr()));
      if (a.kind === 'VFRARR' && !a.flags.joined && a.st === 'air') { B.push(btn('JOIN CIRCUIT', 'JDW ' + a.rwy)); B.push(btn('JOIN BASE', 'JBS ' + a.rwy)); }
      if (/VFR|CCT/.test(a.kind) && a.st === 'air' && a.flags.joined || a.kind === 'CCT' && a.st === 'air') B.push(btn('REPORT BASE', 'REP BASE'));
      if (['air', 'app'].includes(a.st) && (a.flags.cct || a.kind === 'VFRARR' || a.kind === 'ARR')) {
        const ah = aheadOf(a);
        if (ah) B.push(btn('NUMBER 2, FOLLOW ' + ah.cs, 'SEQ 2 ' + ah.cs)); else B.push(btn('NUMBER 1', 'SEQ 1'));
        const near = live().filter((b) => b !== a && ['air', 'app', 'roll'].includes(b.st) && dist(a, b) < 6 * NM).sort((p, q) => dist(a, p) - dist(a, q)).slice(0, 2);
        near.forEach((b) => B.push(btn('TRAFFIC ' + b.cs, 'TFC ' + b.cs)));
        if (a.st === 'air' && a.flags.cct) { B.push(btn('SHORT BASE', 'SB')); B.push(btn('EXTEND DOWNWIND', 'EXT')); B.push(btn('ORBIT LEFT', 'ORB LEFT')); }
      }
      if (a.st === 'air' && a.flags.airborne && !a.flags.cct || a.flags.ga) B.push(btn('CONTACT APPROACH', 'CA'));
      if (a.st === 'vac') B.push(btn('CONTACT GROUND', 'CG'));
    }
    if (a.req && a.req.k === 'XR') B.push(a.freq === 'GND' ? btn('HOLD SHORT ' + (a.flags.crossR || '') + ', CONTACT TOWER', 'HS ' + (a.flags.crossR || '') + ' CT') : btn('CROSS ' + (a.flags.crossR || ''), 'XR ' + (a.flags.crossR || '')));
    if (a.emer) { B.unshift(btn('ROGER ' + a.emer, 'RMD')); if (!sim.alerted[a.cs]) B.unshift(btn('☎ ALERT RESCUE & FIRE', 'ALERT')); }
    const LB = (['app', 'air'].includes(a.st) ? ['LSG', 'LSR', 'LFG', 'LFR'] : ['LSG', 'LFG', 'LSR', 'LFR', 'LFW']).map((k) => btn('💡 ' + LIGHTS[k], k));
    if (['taxi', 'vac'].includes(a.st)) B.push(btn(a.flags.hold ? 'CONTINUE TAXI' : 'HOLD POSITION', a.flags.hold ? 'CONT' : 'HP'));
    el.innerHTML = `<h3>${a.cs} <span>${esc(tel(a.cs))} · ${a.type}/${a.wake} · ${a.kind}</span></h3>
      <div class="small mono">${a.freq === 'APP' ? 'On APPROACH 124.0' : a.freq === 'GND' ? 'On GROUND 121.9' : 'On TOWER 118.0'} · ${esc(lab2(a))} · ${esc(whereTxt(a))}</div>
      ${a.req ? `<div class="small" style="color:#ffd24a;margin-top:4px">Waiting: ${esc(a.req.text || a.req.k)}</div>` : ''}
      <div class="row">${trainee(a.freq) ? B.join('') : '<span class="small dim">Not on your frequency</span>'}</div>
      ${a.rcf ? `<div class="small" style="color:#ff8a7f;margin-top:6px">Radio failure (7600) — light signals:</div><div class="row">${LB.join('')}</div>` : ''}`;
    el.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => { const p = parseTyped(a.cs + ' ' + b.dataset.q); if (p) issue(p.cs, p.cmds, 'trainee'); });
  }
  function assessHtml(full) {
    if (!sim) return '';
    const r = result(false);
    const list = sim.err.slice().reverse().map((e) => `<div class="err"><b>${fmtT(e.t)} ${esc(e.cs)}</b> −${e.pts} ${e.c} · ${esc(e.text)}<br><span class="dim">${esc(e.where)}</span></div>`).join('');
    return `<div><span class="sc" style="color:${r.pass ? 'var(--ok)' : 'var(--alarm)'}">${r.score}</span> <span class="dim">/ 100 · ${r.pass ? 'PASS' : 'BELOW PASS MARK'} · ${sim.err.length} error(s)</span></div>
      ${Object.keys(r.metrics.deductions).length ? `<div class="small dim">${Object.entries(r.metrics.deductions).map(([k, v]) => `${k} ${COMP[k] || ''} −${v}`).join(' · ')}</div>` : ''}
      <div style="margin-top:6px;${full ? '' : 'max-height:160px;overflow:auto'}">${list || '<span class="dim small">No errors so far.</span>'}</div>`;
  }
  let lastAs = 0;
  function drawAssess(force) { if (!force && Date.now() - lastAs < 800) return; lastAs = Date.now(); $('asBody').innerHTML = assessHtml(false); }
  function drawWx() {
    const cl = sim ? Object.entries(sim.closed).map(([st, c]) => `<span style="color:#ff8a7f">RWY ${STRIP_NAME[st]} CLOSED (${esc(c.what)}) ${c.insp ? '· inspection in progress' : `<button data-insp="${st}" style="padding:1px 8px;font-size:11px">☎ Request inspection</button>`}</span>`).join('') : '';
    $('wx').innerHTML = cl + `<span>OPS <b>${ex.ops === '10' ? 'EASTERLY · DEP 10L · ARR 10L/10R' : 'WESTERLY · DEP 28R · ARR 28R/28L'}</b></span><span>WIND <b>${esc(ex.wind || '')}</b></span><span>QNH <b>${ex.qnh || ''}</b></span><span>ATIS <b>${esc(ex.atis || '')}</b></span><span>${esc(ex.metar || '')}</span><span>GND <b style="color:var(--gnd)">121.9</b> · TWR <b style="color:var(--twr)">118.0</b> · APP 124.0</span>`;
  }
  function drawClock() { $('clk').innerHTML = `T+${fmtT(sim ? sim.t : 0)} <small>/ ${fmtT(ex.dur || 1500)} · ${clockHHMM(sim ? sim.t : 0)}Z</small>`; }

  /* ================= overlays ================= */
  function showOvl(html) { $('ovlIn').innerHTML = html; $('ovl').hidden = false; }
  $('ovl').addEventListener('click', (e) => { if (e.target.id === 'ovl') $('ovl').hidden = true; });
  function briefHtml() {
    const rows = ex.traffic.map((r) => `<tr><td>${fmtT(+r.t)}</td><td>${esc(r.cs)} ${esc(r.type || '')}/${esc(r.wake || '')}</td><td>${esc(r.kind)}</td><td>${esc(r.kind.includes('ARR') ? (r.from || '') + ' → stand ' + (r.stand || '') + (r.entry ? ' via ' + r.entry : '') : 'stand ' + (r.stand || '') + ' → ' + (r.kind === 'REPO' ? 'stand ' + r.to : r.dest || r.exit || 'circuits'))}</td></tr>`).join('');
    const ol = (h, l) => (l && l.length ? `<h3 style="margin:10px 0 4px;font-size:13px;color:#ffe2a6">${h}</h3><ol style="margin:0 0 6px 18px;padding:0">${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : '');
    return `<h2>${esc(ex.title)}</h2><p>${esc(ex.brief || '')}</p>${ex.comp ? `<p class="small" style="color:#9fe0b8">ICAO Doc 10056 competencies: ${esc(ex.comp.join(' · '))}</p>` : ''}${ol('GROUND objectives', ex.gnd)}${ol('LOCAL objectives', ex.lcl)}${ex.events && ex.events.length ? '<p class="small dim">This exercise contains non-routine events that are not shown in advance.</p>' : ''}<p class="small dim">${esc(ex.metar || '')} · ATIS ${esc(ex.atis || '')} · QNH ${ex.qnh || ''}</p>
      <table>${rows}</table><p class="small dim">Positions: GND 121.9 (start-up, clearance, push-back, taxi, crossings) and LCL 118.0 (line-up, take-off, landing, circuits, transfer to APP 124.0). Choose a single position to train GND or LCL alone; the other position is run by the computer.</p>
      <p><button onclick="document.getElementById('ovl').hidden=true">Close</button></p>`;
  }
  function helpHtml() {
    const r = [
      ['SU CLR', 'START UP APPROVED, CLEARED TO OEJN VIA ALFA ONE DEPARTURE, A144 NOVEM, CLIMB 6000 FEET, SQUAWK 5401'],
      ['PB [EAST|WEST]', 'PUSH BACK APPROVED, FACING EAST'],
      ['TX C 28R VIA A B', 'TAXI TO HOLDING POINT C RUNWAY 28R VIA A B (TX 28R = default holding point)'],
      ['TX 3-12 VIA B A', 'TAXI TO STAND 3-12 VIA B A'],
      ['HP / CONT', 'HOLD POSITION / CONTINUE TAXI'],
      ['XR 28R · HS 28R', 'CROSS RUNWAY 28R (TOWER only) · HOLD SHORT RUNWAY 28R'],
      ['HS 28R CT', 'GROUND: HOLD SHORT RUNWAY 28R, CONTACT TOWER 118.0 (the crossing is given by TOWER; after crossing between B and the runway, TOWER: CONTACT GROUND)'],
      ['CT · CG · CA', 'CONTACT TOWER 118.0 · CONTACT GROUND 121.9 · CONTACT APPROACH 124.0'],
      ['LU', 'RUNWAY 28R LINE UP AND WAIT'],
      ['CTO · CTOI · CNL', 'WIND …, RUNWAY 28R CLEARED FOR (IMMEDIATE) TAKE OFF · CANCEL TAKE OFF'],
      ['CLL · TGO · CONT', 'WIND …, RUNWAY 28R CLEARED TO LAND · CLEARED TOUCH AND GO · CONTINUE APPROACH'],
      ['GA', 'GO AROUND'],
      ['VAC E', 'VACATE VIA E'],
      ['JBS 28L · JST 28L', 'JOIN LEFT BASE / STRAIGHT IN RUNWAY 28L'],
      ['EXT · REP FINAL · TFC …', 'EXTEND DOWNWIND · REPORT FINAL · TRAFFIC … (free text)'],
      ['TFC SVA455', 'TRAFFIC BOEING 777 ON 4 MILE FINAL RUNWAY 28R (type and position filled in)'],
      ['SEQ 2 SVA455 · SEQ 1', 'NUMBER 2, FOLLOW BOEING 777 ON 4 MILE FINAL RUNWAY 28L, REPORT TRAFFIC IN SIGHT · NUMBER 1'],
      ['ORB LEFT · ORB RIGHT', 'MAKE ONE ORBIT LEFT FOR SPACING'],
      ['SB', 'MAKE SHORT BASE RUNWAY 28L, NUMBER 1, TRAFFIC … (class D: VFR gets traffic information, FOLLOW or SHORT BASE)'],
      ['SQ 4521', 'SQUAWK 4521'],
      ['WX', 'RUNWAY 28R, WIND 280 DEGREES 10 KNOTS, QNH 1010 (departure information)'],
      ['RQC', '☎ landline to APPROACH: request the IFR clearance (exercises AD 04, 05, 09, 10)'],
      ['ENT', 'ENTER CONTROL ZONE VIA AMMAR, AT 4500 FEET, QNH 1010, REPORT OVER AMMAR'],
      ['JDW 28L', 'JOIN LEFT HAND CIRCUIT RUNWAY 28L, WIND …, REPORT DOWNWIND'],
      ['AJC', 'APPROVED, TOUCH AND GO RUNWAY 28R, THEN JOIN CIRCUIT RUNWAY 28L, CONTINUE APPROACH (arrival on 28R asking for the circuit) → TGO 28R → after airborne JDW 28L: JOIN LEFT DOWNWIND RUNWAY 28L, CLIMB 3000 FEET, REMAIN WITHIN 5 NM'],
      ['REP BASE', 'REPORT BASE'],
      ['RMD · ALERT', 'ROGER MAYDAY / ROGER PAN PAN · ☎ alert rescue and fire services (full emergency / local standby)'],
      ['LSG LSR LFG LFR LFW', '💡 light signals to a radio-failure aircraft: steady green, steady red, flashing green, flashing red, flashing white'],
      ['INSP 28R', '☎ request a runway inspection after FOD / birds are reported (runway closed until inspected)'],
    ];
    return `<h2>Phraseology and keyboard codes</h2><p class="small dim">Type the callsign, then one or more codes, e.g. <span class="mono">SVA1021 SU CLR</span>. Or hold PTT and speak the full phraseology. Correct a wrong read-back by repeating the instruction.</p>
      <table>${r.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
      <p class="small dim">Assessment: runway occupied on landing −15 · take-off with runway occupied −15 · take-off with arrival inside 5 NM −10 · line-up with arrival inside 5 NM −8 · wake (2 min, 3 min from intersection) −8 · IFR clearance before APP released it −4 · departure information not passed −3 · emergency not acknowledged −5 · rescue services not alerted −8 · no priority to the emergency −8 · no light signal to a radio failure −5 · clearance on a closed runway −10 · tailwind above 5 kt −5 · go-around for no landing clearance −8 · conflict on the taxiway / push-back into traffic −15 · uncorrected read-back −5 · late transfer −4 · unanswered call −3. Pass mark 80.</p>
      <p><button onclick="document.getElementById('ovl').hidden=true">Close</button></p>`;
  }

  /* ================= controls ================= */
  function loadEx(id) { ex = JSON.parse(JSON.stringify(EX.find((e) => e.id === id) || EX[0])); sim = newSim(); run = false; $('run').textContent = 'Start'; $('run').dataset.on = '0'; selCs = null; drawWx(); drawClock(); drawFreq(); drawBoards(); drawCard(); $('asBody').textContent = 'Starts with the exercise.'; }
  $('ex').innerHTML = EX.map((e) => `<option value="${esc(e.id)}">${esc(e.title.startsWith(e.id) ? e.title : e.id + " · " + e.title)}</option>`).join('');
  $('ex').onchange = () => { if (sim && sim.logId) endRecord(false); loadEx($('ex').value); };
  $('reset').onclick = () => { if (sim && sim.logId) endRecord(false); loadEx(ex.id); };
  $('run').onclick = () => { if (sim.ended) loadEx(ex.id); run = !run; $('run').textContent = run ? 'Pause' : 'Start'; $('run').dataset.on = run ? '1' : '0'; if (run) startRecord(); unlock(); };
  $('spd').onchange = () => { speed = +$('spd').value; };
  $('pos').value = pos; $('pos').onchange = () => { pos = $('pos').value; try { localStorage.setItem('twr-pos', pos); } catch (e) {} drawCard(); };
  $('brief').onclick = () => showOvl(briefHtml()); $('help').onclick = () => showOvl(helpHtml());
  $('out').onclick = () => window.SACA && SACA.logout();
  $('mute').textContent = muted ? 'Voice OFF' : 'Voice ON';
  $('avoice').textContent = autoVoice ? 'Auto ATC voice ON' : 'Auto ATC voice OFF';
  $('avoice').onclick = () => { autoVoice = !autoVoice; try { localStorage.setItem('twr-autovoice', autoVoice ? '1' : '0'); } catch (e) {} $('avoice').textContent = autoVoice ? 'Auto ATC voice ON' : 'Auto ATC voice OFF'; };
  $('mute').onclick = () => { muted = !muted; try { localStorage.setItem('twr-mute', muted ? '1' : '0'); } catch (e) {} $('mute').textContent = muted ? 'Voice OFF' : 'Voice ON'; };
  $('vspeed').value = String(vspeed); $('vspeed').onchange = () => { vspeed = +$('vspeed').value; try { localStorage.setItem('voice-speed', vspeed); } catch (e) {} };
  $('vtest').onclick = async () => { unlock(); await speak('Falcon Tower, Saudia 1021, holding point C runway 28R, ready for departure', 'TEST'); await speak('Saudia 1021, wind 280 degrees 10 knots, runway 28R cleared for take off', 'ATC-TWR'); };
  $('wx').addEventListener('click', (e) => { const b = e.target.closest('[data-insp]'); if (b && sim) inspect(b.dataset.insp, 'trainee'); });
  $('cmd').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return; const v = $('cmd').value.trim(); if (!v || !sim) return;
    const ins = /^INSP\s+(\d\d[LR])$/i.exec(v); if (ins && RWY[ins[1].toUpperCase()]) { inspect(RWY[ins[1].toUpperCase()].s, 'trainee'); $('cmd').value = ''; return; }
    const p = parseTyped(v);
    if (p && p.cmds.length) { showParsed(`${p.cs}  ${p.cmds.map((k) => k.c + (k.a.length ? ' ' + k.a.join(' ') : '')).join('  ')}`); if (issue(p.cs, p.cmds, 'trainee')) $('cmd').value = ''; }
    else { heard(v); $('cmd').value = ''; }
  });
  const pttB = $('ptt');
  pttB.addEventListener('pointerdown', (e) => { e.preventDefault(); pttStart(); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => pttB.addEventListener(ev, () => pttStop()));
  document.addEventListener('keydown', (e) => { if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && !e.repeat) { e.preventDefault(); pttStart(); } });
  document.addEventListener('keyup', (e) => { if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); pttStop(); } });
  // map: tap to select, drag to pan, wheel/pinch to zoom
  const ptrs = new Map(); let drag = null, pinch = null, moved = false;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY }); moved = false; if (ptrs.size === 1) drag = { x: e.offsetX, y: e.offsetY, cx: V.cx, cy: V.cy }; else if (ptrs.size === 2) { const [p, q] = [...ptrs.values()]; pinch = { d: Math.hypot(p.x - q.x, p.y - q.y), k: V.k }; drag = null; } });
  cv.addEventListener('pointermove', (e) => { if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (pinch && ptrs.size === 2) { const [p, q] = [...ptrs.values()]; V.k = Math.max(0.03, Math.min(2, pinch.k * Math.hypot(p.x - q.x, p.y - q.y) / pinch.d)); moved = true; }
    else if (drag) { const dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true; V.cx = drag.cx - dx / V.k; V.cy = drag.cy + dy / V.k; } });
  cv.addEventListener('pointerup', (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!moved && sim) { const w = Wd(e.offsetX, e.offsetY); let best = null, bd = 30 / V.k; for (const a of live()) { const d = dist(a, w); if (d < bd) { bd = d; best = a; } } selCs = best ? best.cs : null; drawCard(); drawBoards(); } drag = null; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); const w = Wd(e.offsetX, e.offsetY); V.k = Math.max(0.03, Math.min(2, V.k * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); const w2 = Wd(e.offsetX, e.offsetY); V.cx += w.x - w2.x; V.cy += w.y - w2.y; }, { passive: false });
  tv.addEventListener('click', (e) => { if (!sim) return; const r = tv.getBoundingClientRect(); const w = r.width, h = r.height; const k = (w / 2 - 8) / (12.5 * NM); const p = { x: GPE.x + (e.clientX - r.left - w / 2) / k, y: GPE.y - (e.clientY - r.top - h / 2) / k }; let best = null, bd = 0.8 * NM; for (const a of live()) { const d = dist(a, p); if (d < bd) { bd = d; best = a; } } if (best) { selCs = best.cs; drawCard(); drawBoards(); } });
  $('zin').onclick = () => { V.k *= 1.3; }; $('zout').onclick = () => { V.k /= 1.3; }; $('home').onclick = homeView; $('lbl').onclick = () => { showLbl = !showLbl; };
  document.addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.strip'); if (s) { selCs = s.dataset.cs; drawCard(); drawBoards(); } });
  window.addEventListener('resize', () => { fit(); });

  /* ================= main loop ================= */
  let last = performance.now(), acc = 0, slow = 0, view3d = false;
  // read-only view of the simulation for the 3D tower view (tower3d.js)
  window.TWRAPI = {
    geo: { HALF, RY, A_Y, B_Y, ST_Y, XW, STANDS, GPE, PTS, ELEV, NM, nodes: N, rwy: RWY },
    vec, get ex() { return ex; },
    aircraft: () => (sim ? live().map((a) => ({ cs: a.cs, type: a.type, wake: a.wake, x: a.x, y: a.y, alt: a.alt, hdg: a.hdg, st: a.st, freq: a.freq, emer: a.emer, rcf: a.rcf, sq: a.sq, req: !!(a.req && trainee(a.freq)), sel: a.cs === selCs, ground: onGround(a), spd: a.spd })) : []),
    closed: () => (sim ? Object.assign({}, sim.closed) : {}),
    select: (cs) => { selCs = cs; drawCard(); drawBoards(); },
    labels: () => showLbl,
  };
  /* ----- coordination panel (shared/coord.js) ----- */
  const L = window.COORD_LIB || {};
  const opp = { '28R': '10L', '28L': '10R', '10L': '28R', '10R': '28L' };
  const unitsTwr = () => [{ id: 'APP', name: 'FALCON APPROACH', line: 'Hotline · 124.0' }]
    .concat(pos !== 'TWR' ? [{ id: 'LCL', name: 'FALCON TOWER (LCL)', line: 'Intercom · 118.0' }] : [])
    .concat(pos !== 'GND' ? [{ id: 'GND', name: 'FALCON GROUND', line: 'Intercom · 121.9' }] : [])
    .concat([{ id: 'ARFF', name: 'RESCUE & FIRE (ARFF)', line: 'Crash line' }, { id: 'OPS', name: 'AIRPORT OPERATIONS', line: 'Landline' }]);
  const R = (r, yes, no) => (r < 0.85 ? yes : no);
  const COORD_TPL = [
    { id: 'missed', to: ['APP'], label: 'Missed approach', ref: 'LOA 6.2.3.5 a', text: 'MISSED APPROACH {cs}, RUNWAY {rwy}, CLIMBING 4500 FEET RUNWAY HEADING', fields: ['rwy'], reply: (v) => `ROGER ${v.cs}, EXPECT HIM ON 124.0, MISSED APPROACH PROCEDURE` },
    { id: 'release', to: ['APP'], label: 'Request release (departure)', ref: 'Manual 4.4.4 · LOA 6.2.4', text: 'REQUEST RELEASE {cs}, RUNWAY {rwy}, {sid} DEPARTURE', fields: ['rwy', 'sid'], reply: (v, r) => (r < 0.75 ? `${v.cs} RELEASED` : r < 0.92 ? `${v.cs} RELEASED AT ${v.time2}` : `${v.cs} NOT RELEASED UNTIL ${v.time2}, TRAFFIC`) },
    { id: 'clr', to: ['APP'], label: 'Request IFR clearance', ref: 'LOA 6.2.4.2 b', text: 'REQUEST CLEARANCE FOR {cs} TO {dest}', fields: ['dest'] },
    { id: 'rwychg', to: ['APP'], label: 'Runway change', ref: 'Manual 4.4.1 · LOA 6.2.1 b', text: 'PROPOSE RUNWAY CHANGE TO {newrwy} AT {time2}, LAST ARRIVAL ON {rwy} {cs}', fields: ['newrwy', 'time2', 'rwy'], reply: (v, r) => R(r, `AGREED, RUNWAY ${v.newrwy} AT ${v.time2}`, `NEGATIVE, REQUEST RUNWAY CHANGE AFTER ${v.time2}, ARRIVALS ALREADY SEQUENCED`) },
    { id: 'cpl', to: ['APP'], label: 'Flight plan change (CPL)', ref: 'LOA 6.2.2.2 c · 6.1 a', text: '{cs} FLIGHT PLAN CHANGE: {details}', fields: ['details'], reply: (v) => `ROGER ${v.cs}, CHANGE NOTED` },
    { id: 'vfr7', to: ['APP'], label: 'Aerodrome traffic outside 7 NM', ref: 'LOA 6.2.2.2 b', text: '{cs} {type} VFR OPERATING {area} OUTSIDE 7 NM, {alt} FEET OR BELOW', fields: ['area', 'alt'], reply: (v) => `ROGER, ${v.cs} TRAFFIC NOTED` },
    { id: 'spacing', to: ['APP'], label: 'Request increased spacing', ref: 'LOA 6.2.3.1', text: 'REQUEST {nm} MILES SPACING ON ARRIVALS RUNWAY {rwy} DUE {reason}', fields: ['nm', 'rwy', 'reason'], reply: (v, r) => R(r, `ROGER, ${v.nm} MILES SPACING`, 'UNABLE AT THE MOMENT, NEXT TWO ARRIVALS ALREADY SEQUENCED') },
    Object.assign(L.emergency ? L.emergency(['APP']) : { id: 'emer', to: ['APP'], label: 'Emergency', text: '{cs} {nature}' }, { ref: 'Doc 4444 Ch. 15 · Manual 3' }),
    { id: 'closure', to: ['APP'], label: 'Runway closure / reopening', ref: 'LOA 6.2.1 a', text: 'RUNWAY {rwy} {status} DUE {reason}', fields: ['rwy', 'status', 'reason'], reply: (v) => `ROGER, RUNWAY ${v.rwy} ${v.status}` },
    { id: 'xing', to: ['LCL'], label: 'Request runway crossing', ref: 'LOA 6.1 g', text: 'REQUEST CROSSING {cs} RUNWAY {rwy} AT {twy}', fields: ['rwy', 'twy'], reply: (v, r) => R(r, `${v.cs} CROSS RUNWAY ${v.rwy} AT ${v.twy} APPROVED, TRANSFER HIM`, `${v.cs} HOLD SHORT, TRAFFIC ON FINAL`) },
    { id: 'seq', to: ['LCL'], label: 'Departure sequence', ref: 'LOA 6.1 b, f', text: '{cs} NEXT FOR DEPARTURE, HOLDING POINT {hp} RUNWAY {rwy}', fields: ['hp', 'rwy'], reply: (v) => `ROGER, TRANSFER ${v.cs} WHEN AT HOLDING POINT` },
    { id: 'vac', to: ['GND'], label: 'Runway vacated / transfer', ref: 'LOA 6.1 c, g', text: '{cs} VACATED RUNWAY {rwy} AT {twy}, TRANSFERRING TO YOU', fields: ['rwy', 'twy'], reply: (v) => `ROGER ${v.cs}` },
    { id: 'hazard', to: ['GND'], label: 'Traffic between the runways', ref: 'LOA 6.1 e, f', text: 'TRAFFIC {cs} BETWEEN THE RUNWAYS AT {twy}, HOLD CONFLICTING TRAFFIC', fields: ['twy'], reply: (v) => 'ROGER, HOLDING CONFLICTING TRAFFIC' },
    { id: 'full', to: ['ARFF'], label: 'Full emergency', ref: 'Manual 3 · Doc 9137', text: 'FULL EMERGENCY, {cs}, {type}, {nature}, RUNWAY {rwy}, ETA {time2}, {pob} PERSONS ON BOARD', fields: ['nature', 'rwy', 'time2', 'pob'], reply: () => 'ROGER, VEHICLES PROCEEDING TO THE STANDBY POSITIONS' },
    { id: 'local', to: ['ARFF'], label: 'Local standby', ref: 'Manual 3 · Doc 9137', text: 'LOCAL STANDBY, {cs}, {type}, {nature}, RUNWAY {rwy}, ETA {time2}', fields: ['nature', 'rwy', 'time2'], reply: () => 'ROGER, LOCAL STANDBY' },
    { id: 'accident', to: ['ARFF'], label: 'Aircraft accident', ref: 'Manual 3 · Doc 9137', text: 'AIRCRAFT ACCIDENT, {cs}, {type}, POSITION {pos}', fields: ['pos'], reply: () => 'ROGER, ALL VEHICLES RESPONDING' },
    { id: 'standdown', to: ['ARFF'], label: 'Stand down', text: 'STAND DOWN, {cs} LANDED SAFELY', fields: [], reply: () => 'ROGER, STANDING DOWN' },
    { id: 'insp', to: ['OPS'], label: 'Runway inspection', ref: 'Manual 2 · runway safety', text: 'REQUEST RUNWAY INSPECTION RUNWAY {rwy}, REASON {reason}', fields: ['rwy', 'reason'], reply: (v) => `ROGER, VEHICLE PROCEEDING TO RUNWAY ${v.rwy}, WILL CALL` },
    { id: 'bird', to: ['OPS'], label: 'Bird control', text: 'BIRD ACTIVITY RUNWAY {rwy} NEAR {twy}, REQUEST BIRD CONTROL', fields: ['rwy', 'twy'], reply: () => 'ROGER, BIRD CONTROL UNIT DISPATCHED' },
    { id: 'follow', to: ['OPS'], label: 'Follow-me request', text: 'REQUEST FOLLOW-ME FOR {cs} FROM {from2} TO STAND {stand}', fields: ['from2', 'stand'], reply: (v) => `ROGER, FOLLOW-ME TO ${v.from2}` },
    { id: 'tow', to: ['OPS'], label: 'Towing / disabled aircraft', text: 'REQUEST TOWING FOR {cs} AT {pos}', fields: ['pos'], reply: () => 'ROGER, TUG ON THE WAY' },
  ];
  window.COORD_CFG = {
    me: 'FALCON TOWER / GROUND', host: '.mapbtn',
    get units() { return unitsTwr(); },
    templates: COORD_TPL,
    muted: () => muted,
    selected: () => selCs,
    defaults: () => { const r = sim ? (ex.ops === '10' ? '10L' : '28R') : '28R'; return { time: sim ? clockHHMM(sim.t) : '', time2: sim ? clockHHMM(sim.t + 300) : '', rwy: r, newrwy: opp[r], status: 'CLOSED', reason: 'FOD', nm: '10', twy: 'E', area: 'NORTH OF THE FIELD', alt: '4500', nature: 'ENGINE FAILURE', pob: '150', intent: 'LANDING RUNWAY ' + r }; },
    aircraft: () => (sim ? live().map((a) => ({ cs: a.cs, type: a.type, sq: a.sq, rwy: a.rwy, dest: a.row.dest || '', dep: 'OEGP', stand: a.stand || '', hp: a.hpNode ? a.hpNode[0] : RWY[a.rwy] ? RWY[a.rwy].end : '', twy: a.flags.exitK || (a.node ? a.node[0] : ''), pos: whereTxt(a), lvl: a.alt > ELEV + 200 ? Math.round(a.alt / 100) * 100 + ' FEET' : 'ON GROUND', alt: '4500', sid: a.rwy && a.rwy.startsWith('10') ? 'BRAVO ONE' : 'ALFA ONE', nature: a.emer ? a.emWhat || a.emer : a.rcf ? 'RADIO FAILURE' : 'ENGINE FAILURE', pob: String(POB(a)), from2: a.node ? (N[a.node] || {}).lab || '' : '' })) : []),
    onSend: (T, v) => {
      if (!sim) return null;
      sim.coord.push({ t: sim.t, id: T.id, cs: v.cs || '' });
      const a = v.cs ? acOf(v.cs) : null;
      if (T.id === 'missed' && v.cs) delete sim.gaT[v.cs];
      if (T.id === 'rwychg') sim.rwyCoord = true;
      if (T.id === 'release' && sim.rwyChgT) sim.relAfterChg = true;
      if (T.id === 'clr' && a && a.kind === 'DEP') { landline(a, 'trainee'); return { reply: null }; }
      if ((T.id === 'full' || T.id === 'local') && a && a.emer) { alertArff(a, 'trainee'); return { reply: null }; }
      if (T.id === 'insp' && RWY[v.rwy]) { if (sim.closed[RWY[v.rwy].s]) { inspect(RWY[v.rwy].s, 'trainee'); return { reply: null }; } }
      return null;
    },
  };
  function set3d(on) {
    view3d = on; $('ad').style.visibility = on ? 'hidden' : 'visible'; $('v3d').hidden = !on;
    $('b3d').textContent = on ? '2D' : '3D TOWER'; ['zin', 'zout', 'home'].forEach((id) => { $(id).hidden = on; });
    try { localStorage.setItem('twr-3d', on ? '1' : '0'); } catch (e) {}
    if (on) {
      if (window.TWR3D) window.TWR3D.show($('v3d'));
      else { $('v3d').innerHTML = '<div style="padding:20px;color:#9db4b0">Loading 3D view…</div>'; import('/twr/tower3d.js').then(() => window.TWR3D && window.TWR3D.show($('v3d'))).catch((e) => { $('v3d').innerHTML = '<div style="padding:20px;color:#ff8a7f">3D view is not available on this device: ' + esc(e.message) + '</div>'; }); }
    } else if (window.TWR3D) window.TWR3D.hide();
  }
  $('b3d').onclick = () => set3d(!view3d);
  try { if (localStorage.getItem('twr-3d') === '1') setTimeout(() => set3d(true), 300); } catch (e) {}
  function frame(now) {
    const dt = Math.min(0.25, (now - last) / 1000); last = now;
    if (run && sim && !sim.ended) { acc += dt * speed; while (acc >= 0.1) { tick(0.1); acc -= 0.1; } }
    if (!view3d) drawAD(); else if (window.TWR3D) window.TWR3D.frame(); drawTSD();
    if (now - slow > 500) { slow = now; drawClock(); drawBoards(); drawCard(); $('vstat').textContent = (SR ? 'mic ✓' : 'no mic') + ' · ' + (window.speechSynthesis ? (unlocked ? 'audio ✓' : 'tap once to enable audio') : 'no speech'); }
    requestAnimationFrame(frame);
  }
  // test hooks
  window.__twr = { get sim() { return sim; }, issue: (cs, line) => { const p = parseTyped(cs + ' ' + line); return issue(p.cs, p.cmds, 'trainee'); }, tick: (n) => { for (let i = 0; i < n; i++) tick(0.1); }, setPos: (p) => { pos = p; $('pos').value = p; }, botAsTrainee: (v) => { BOT_AS_TRAINEE = v; }, botCct: (v) => { BOT_CCT = v; }, result, parseSpeech };

  (async function init() {
    homeView(); loadEx((EX[0] || {}).id);
    if (window.SACA) { try { const m = await SACA.me(); if (m && m.user) { me = m.user; $('who').textContent = `${me.name} (${me.emp_id})`; } } catch (e) {} }
    requestAnimationFrame(frame);
  })();
})();
