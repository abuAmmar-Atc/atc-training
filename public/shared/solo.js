/* SACA radar simulators — SOLO mode (one trainee, computer pilots).
   Loaded after the simulator's own script. It reuses the simulator's globals
   (view, transmit, sendCmd, tel, lvlTxt, FIX, ...), wraps a few functions, and adds:
   - auto pilots: read back and execute every controller transmission, initial calls, event calls
   - voice: push-to-talk (button or hold SPACE) with browser speech recognition, pilot replies by speech
   - keyboard: one-line commands such as  SVA1021 L270 A40 S210  /  NAS231 DCT DERBI
   - training record in the portal (who, exercise, solo or with whom)                                  */
(function () {
  const CFG = Object.assign({ module: 'APS', station: 'SACA APPROACH', from: 'APP' }, window.SOLO_CFG || {});
  const KEY = 'solo-' + CFG.module;
  const IS_ACS = CFG.module === 'ACS' || CFG.module === 'ACP';
  let SOLO = false; try { SOLO = localStorage.getItem(KEY) === '1'; } catch (e) {}
  let muted = false; try { muted = localStorage.getItem(KEY + '-mute') === '1'; } catch (e) {}
  const PHR = ['TWR', 'ACC', 'FAL', 'RC', 'IDF', 'REP', 'INF'];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (id) => document.getElementById(id);
  const escH = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const padN = (n, w) => String(n).padStart(w, '0');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ---------- speech out ---------- */
  let voices = [];
  // iPhone/iPad and Mac ship novelty voices (bells, organ, whisper, robots...) that sound like interference: never use them
  const NOVELTY = /\b(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Ralph|Fred|Junior|Kathy|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
  const IOS_DEV = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function loadVoices() {
    try {
      const all = speechSynthesis.getVoices().filter((v) => /^en[-_](US|GB|AU|IE|IN|ZA|NZ)/i.test(v.lang) && !NOVELTY.test(v.name));
      const good = all.filter((v) => /enhanced|premium|natural|neural|siri|google|microsoft/i.test(v.name + ' ' + (v.voiceURI || '')));
      voices = (good.length ? good : all).slice(0, 8);
    } catch (e) {}
  }
  let vspeed = 1.15; try { vspeed = +(localStorage.getItem('voice-speed') || 1.15); } catch (e) {}
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  // iPhone/iPad allow speech only after a user tap: speak a silent line on the first tap to unlock it
  const unlock = () => { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} document.removeEventListener('pointerdown', unlock, true); };
  if (window.speechSynthesis) document.addEventListener('pointerdown', unlock, true);
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const DW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner'];
  const NATO = { A: 'alpha', B: 'bravo', C: 'charlie', D: 'delta', E: 'echo', F: 'foxtrot', G: 'golf', H: 'hotel', I: 'india', J: 'juliett', K: 'kilo', L: 'lima', M: 'mike', N: 'november', O: 'oscar', P: 'papa', Q: 'quebec', R: 'romeo', S: 'sierra', T: 'tango', U: 'uniform', V: 'victor', W: 'whiskey', X: 'x-ray', Y: 'yankee', Z: 'zulu' };
  function spoken(text) {
    let s = ' ' + text.toUpperCase() + ' ';
    s = s.replace(/\bHZ-?([A-Z]{3})\b/g, (_, l) => 'HOTEL ZULU ' + [...l].map((c) => NATO[c]).join(' '));
    s = s.replace(/\b(\d{2})([LRC])\b/g, (_, d, l) => [...d].map((c) => DW[c]).join(' ') + ' ' + ({ L: 'left', R: 'right', C: 'center' })[l]);
    s = s.replace(/(ALTITUDE|PASSING)\s+(\d{4,5})(\s+FEET)?/g, (_, w, n, f) => w + ' ' + thousands(+n) + (f || ''));
    s = s.replace(/\b(\d{4,5})\s+FEET/g, (_, n) => thousands(+n) + ' FEET');
    s = icaoSpell(s);
    s = s.replace(/\b\d+\b/g, (n) => [...n].map((c) => DW[c]).join(' '));
    s = s.replace(/\bINFORMATION ([A-Z])\b/g, (_, l) => 'INFORMATION ' + NATO[l]);
    return s.toLowerCase().replace(/\s+/g, ' ').trim();
  }
  // ICAO spelling: airway designators (UL550 = uniform lima five five zero), navaid identifiers
  // (TRF = tango romeo foxtrot) and aerodrome location indicators (OEJN = oscar echo juliett november)
  const spellL = (w) => [...w].map((c) => (/\d/.test(c) ? DW[c] : NATO[c])).join(' ');
  let AWYS = null, NAVS = null;
  function icaoSpell(s) {
    if (!AWYS) {
      try { AWYS = typeof G !== 'undefined' && G.AWY ? Object.keys(G.AWY) : []; } catch (e) { AWYS = []; }
      try { NAVS = typeof FIX !== 'undefined' ? Object.keys(FIX).filter((k) => /^[A-Z]{2,3}$/.test(k)) : []; } catch (e) { NAVS = []; }
    }
    s = s.replace(/\b(U?[ABGLMNRVW]|UP)(\d{1,3})\b/g, (w) => (AWYS.includes(w) ? ' ' + spellL(w) + ' ' : w));
    if (NAVS.length) s = s.replace(new RegExp('\\b(' + NAVS.join('|') + ')\\b', 'g'), (w) => spellL(w));
    s = s.replace(/\b((?:CLEARED|CLEARANCE|DESTINATION|ARRIVING|TO|FROM)\s+)([A-Z]{4})\b/g, (m, a, w) => (/^[OHLE][A-Z]{3}$/.test(w) && !/^(OVER|LEFT|HOLD|HIGH|LIMA|ECHO|HOTEL|LEVEL)$/.test(w) ? a + spellL(w) : m));
    return s;
  }
  function thousands(n) {
    const th = Math.floor(n / 1000), h = Math.round((n % 1000) / 100);
    if (n % 100 !== 0 || n < 1000) return [...String(n)].map((c) => DW[c]).join(' ');
    return (th >= 10 ? [...String(th)].map((c) => DW[c]).join(' ') : DW[th].replace('niner', 'nine')) + ' thousand' + (h ? ' ' + DW[h].replace('niner', 'nine') + ' hundred' : '');
  }
  const SPK = { ok: 0, err: '' };
  function speak(text, who) {
    return new Promise((res) => {
      const done = () => res();
      if (muted || !window.speechSynthesis) { setTimeout(done, 500 + text.length * 30); return; }
      const u = new SpeechSynthesisUtterance(spoken(text));
      const v = voices.length ? voices[hash(who) % voices.length] : null;
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = Math.min(2, vspeed * (IOS_DEV ? 1.08 : 1)); u.pitch = 0.96 + (hash(who) % 3) * 0.04; u.volume = 1;
      u.onstart = () => { SPK.ok++; SPK.err = ''; }; u.onend = done; u.onerror = (e) => { SPK.err = (e && e.error) || 'error'; done(); };
      speechSynthesis.speak(u);
      setTimeout(done, 3000 + text.length * 120 / vspeed);
    });
  }

  /* ---------- radio queue: one pilot at a time, never over the controller ---------- */
  const radioQ = []; let radioBusy = false, ptt = false;
  function radio(fn) { radioQ.push(fn); pump(); }
  async function pump() {
    if (radioBusy) return; radioBusy = true;
    while (radioQ.length) {
      while (ptt) await sleep(250);
      const fn = radioQ.shift();
      try { await fn(); } catch (e) { console.warn(e); }
      await sleep(600);
    }
    radioBusy = false;
  }
  const acNow = (cs) => view && view.ac.find((a) => a.cs === cs);
  async function pilotSay(cs, text) {
    window.__soloPilot = true; try { transmit(cs, CFG.from, text, ''); } finally { window.__soloPilot = false; }
    await speak(text, cs);
  }

  /* ---------- pilot readbacks ---------- */
  let faults = []; // {cs|null, kind:'hdg'|'qnh'}
  function takeFault(cs, kind) { const i = faults.findIndex((f) => f.kind === kind && (!f.cs || f.cs === cs)); if (i < 0) return false; faults.splice(i, 1); (window.__rbFaults = window.__rbFaults || []).push({ cs, kind, t: view.t + 2 }); return true; }
  function pilotReadback(cmd, cs) {
    const ac = acNow(cs); const tk = cmd.split(/\s+/).filter(Boolean); const out = []; const exe = [];
    for (let i = 0; i < tk.length; i++) {
      const t = tk[i]; let m;
      if ((m = /^([LRH])(\d{3})$/.exec(t))) {
        let v = +m[2]; if (takeFault(cs, 'hdg')) v = ((v + (Math.random() < 0.5 ? 20 : -20) + 360) % 360) || 360;
        out.push((m[1] === 'L' ? 'LEFT ' : m[1] === 'R' ? 'RIGHT ' : '') + 'HEADING ' + padN(v, 3)); exe.push(m[1] + padN(v, 3));
      } else if ((m = /^A(\d{2,3})$/.exec(t))) {
        const ft = +m[1] * 100; const cur = ac ? ac.alt : ft;
        const v = ft > cur + 150 ? 'CLIMB ' : ft < cur - 150 ? 'DESCEND ' : 'MAINTAIN ';
        const qnh = cur >= 14500 && ft < 15000 && !takeFault(cs, 'qnh') ? ', QNH ' + view.qnh : '';
        out.push(v + lvlTxt(ft) + qnh); exe.push(t);
      } else if ((m = /^S(\d{2,3})$/.exec(t))) { out.push('SPEED ' + m[1] + ' KNOTS'); exe.push(t); }
      else if (t === 'DCT' && tk[i + 1]) { out.push('DIRECT ' + tk[++i]); exe.push('DCT ' + tk[i]); }
      else if (t === 'HOLD' && tk[i + 1]) { out.push('HOLD AT ' + tk[++i]); exe.push('HOLD ' + tk[i]); }
      else if ((t === 'ILS' || t === 'VOR') && tk[i + 1]) { out.push('CLEARED ' + t + ' APPROACH RUNWAY ' + tk[++i]); exe.push(t + ' ' + tk[i]); }
      else if (t === 'GA') { out.push('GOING AROUND'); exe.push('GA'); }
      else if (t === 'SQ' && tk[i + 1]) { out.push('SQUAWK ' + tk[++i]); exe.push('SQ ' + tk[i]); }
      else if (t === 'ID') { out.push('SQUAWKING IDENT'); exe.push('ID'); }
      else if (t === 'RES') { out.push('RESUMING OWN NAVIGATION'); exe.push('RES'); }
      else if (t === 'INF') out.push('INFORMATION ' + view.atis + ', QNH ' + view.qnh);
      else if (t === 'REP') out.push('WILCO');
      else if (t === 'TWR') out.push('TOWER 118.2, GOOD DAY');
      else if (t === 'ACC') out.push('CONTROL 119.1, GOOD DAY');
      else if (t === 'FAL') out.push('FALCON APPROACH 119.7, GOOD DAY');
    }
    return { text: (out.length ? out.join(', ') : 'ROGER') + ', ' + tel(cs), exe: exe.join(' ') };
  }
  function onControllerTx(cs, cmd, text) {
    if (!cs) {
      radio(async () => { await sleep(900); await pilotSay('UNKNOWN', 'STATION CALLING ' + CFG.station.split(' ').pop() + ', SAY AGAIN'); });
      return;
    }
    const ac = acNow(cs); if (!ac || ac.sq === '7600') return;
    radio(async () => {
      await sleep(450 + Math.random() * 650);
      if (!acNow(cs)) return;
      let rb;
      if (cmd.trim()) rb = pilotReadback(cmd, cs);
      else if (/TRAFFIC/.test(text)) rb = { text: 'LOOKING OUT, ' + tel(cs), exe: '' };
      else if (/HOW (DO|D) YOU READ|HOW DO YOU|RADIO CHECK/.test(text)) rb = { text: 'READ YOU FIVE, ' + tel(cs), exe: '' };
      else if (/SAY AGAIN|SAY ALTITUDE|SAY HEADING|REPORT/.test(text)) rb = { text: sayInfo(acNow(cs)), exe: '' };
      else if (text.replace(tel(cs), '').trim().length < 4 || /GOOD DAY|ROGER/.test(text)) rb = { text: 'ROGER, ' + tel(cs), exe: '' };
      else rb = { text: 'SAY AGAIN, ' + tel(cs), exe: '' };
      if (rb.exe) sendCmd({ k: 'ac', cs, c: rb.exe });
      await pilotSay(cs, rb.text);
    });
  }
  function sayInfo(a) {
    const lv = a.alt >= 14500 ? 'FLIGHT LEVEL ' + Math.round(a.alt / 100) : Math.round(a.alt / 100) * 100 + ' FEET';
    return `${tel(a.cs)}, ${lv}, HEADING ${padN(Math.round(a.hdg) % 360 || 360, 3)}`;
  }
  function initialCall(a) {
    const T = tel(a.cs), alt = Math.round(a.alt / 100) * 100;
    if (a.kind === 'D') return `${CFG.station}, ${T}, PASSING ${alt} FEET, CLIMBING ${lvlTxt(a.tAlt)}`;
    if (a.kind === 'V') return `${CFG.station}, ${T}, ${a.type}, VFR, ${alt} FEET${a.mode === 'DCT' ? ', ROUTING TO ' + a.fix : ''}, REQUEST TRAFFIC INFORMATION`;
    const lv = a.alt >= 14500 ? 'FLIGHT LEVEL ' + Math.round(a.alt / 100) : alt + ' FEET';
    return `${CFG.station}, ${T}, ${lv}${Math.abs(a.tAlt - a.alt) > 200 ? (a.tAlt < a.alt ? ' DESCENDING ' : ' CLIMBING ') + lvlTxt(a.tAlt) : ''}, INFORMATION ${view.atis}`;
  }

  /* ---------- wrap the simulator ---------- */
  const _transmit = window.transmit;
  window.transmit = function (from, to, text, cmd) {
    const r = _transmit.apply(this, arguments);
    if (IS_ACS) { if (SOLO && from !== CFG.from && !window.__soloPilot && text) { const t = String(text).toUpperCase(); radio(() => speak(t, from)); } }
    else if (SOLO && from === CFG.from && !window.__soloPilot) onControllerTx(to || '', cmd || '', String(text || '').toUpperCase());
    return r;
  };
  if (IS_ACS && typeof window.autoSay === 'function') {
    const _autoSay = window.autoSay;
    window.autoSay = function (cs, text) { const r = _autoSay.apply(this, arguments); if (SOLO) { const t = String(text).split(cs).join(tel(cs)).toUpperCase(); radio(() => speak(t, cs)); } return r; };
  }
  const _connectRoom = window.connectRoom;
  if (!IS_ACS) window.connectRoom = async function () {
    if (SOLO) { if (!room && /^https?:$/.test(location.protocol)) room = wsRoom(); amHost = true; renderPeers('Solo: computer pilots'); return; }
    return _connectRoom.apply(this, arguments);
  };
  const _buildSide = window.buildSide;
  window.buildSide = function () { const r = _buildSide.apply(this, arguments); addSoloPanel(); return r; };

  /* ---------- watch the exercise: initial calls, events, training record ---------- */
  let called = new Set(), seenEv = new Set(), lastEx = 0, lastT = 0, logId = null, logEx = 0;
  setInterval(() => {
    if (!view) return;
    if (view.ex !== lastEx || view.t < lastT) { called = new Set(); seenEv = new Set(view.fd.map((j) => view.ex + ':' + j)); faults = []; radioQ.length = 0; lastEx = view.ex; }
    lastT = view.t;
    if (IS_ACS) return;
    trainingRecord();
    if (!SOLO || !view.run) return;
    for (const a of view.ac) {
      if (called.has(a.cs) || a.sq === '7600') continue;
      if (a.kind === 'D' && a.alt < 1500) continue;
      called.add(a.cs);
      radio(async () => { await sleep(500 + Math.random() * 1500); const x = acNow(a.cs); if (x) await pilotSay(a.cs, initialCall(x)); });
    }
    for (const j of view.fd) {
      const k = view.ex + ':' + j; if (seenEv.has(k)) continue; seenEv.add(k); soloEvent(j);
    }
  }, 1000);

  function soloEvent(j) {
    const txt = String(evTxt(view.ex, j) || '');
    const up = txt.toUpperCase();
    const cs = (view.ac.find((a) => up.includes(a.cs)) || {}).cs || null;
    if (/READBACK|READ BACK/.test(up)) { faults.push({ cs, kind: /QNH/.test(up) ? 'qnh' : 'hdg' }); return; }
    if (/MAYDAY/.test(up) && cs) {
      radio(() => pilotSay(cs, `MAYDAY MAYDAY MAYDAY, ${CFG.station}, ${tel(cs)}, ENGINE FAILURE, REQUEST IMMEDIATE RETURN, PERSONS ON BOARD 180, ENDURANCE 2 HOURS`)); return;
    }
    if (/\bPAN\b/.test(up) && cs) {
      const why = /FUEL/.test(up) ? 'MINIMUM FUEL, REQUEST SHORTEST ROUTING' : /SICK|MEDICAL/.test(up) ? 'SICK PASSENGER ON BOARD, REQUEST PRIORITY' : /HYDRAULIC/.test(up) ? 'HYDRAULIC FAILURE, REQUEST LONGER FINAL' : 'REQUEST PRIORITY';
      radio(() => pilotSay(cs, `PAN PAN, PAN PAN, PAN PAN, ${CFG.station}, ${tel(cs)}, ${why}`)); return;
    }
    if (/GOES AROUND|GOING AROUND|PILOT: GA|\(GA\)/.test(up)) {
      const ga = cs ? acNow(cs) : view.ac.filter((a) => a.mode === 'ILS').sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0];
      if (ga) { sendCmd({ k: 'ac', cs: ga.cs, c: 'GA' }); radio(() => pilotSay(ga.cs, `${tel(ga.cs)}, GOING AROUND`)); return; }
    }
    if (cs && /REQUEST/.test(up) && !/^(TWR|ACC|FALCON|SUPERVISOR)/.test(up)) {
      const rest = up.slice(up.indexOf('REQUEST')).replace(/^REQUESTS?/, 'REQUEST');
      radio(() => pilotSay(cs, `${CFG.station}, ${tel(cs)}, ${rest}`)); return;
    }
    if (cs && /CLIMB RATE|UNABLE|CANNOT|NEEDS/.test(up)) { radio(() => pilotSay(cs, `${tel(cs)}, ${up.replace(cs, '').replace(/^[:\s]+/, '')}`)); return; }
    landline(txt);
  }
  function landline(t) { const el = $('soloLand'); if (!el) return; const d = document.createElement('div'); d.textContent = `T+${fmtT(view.t)}  ${t}`; el.prepend(d); el.parentElement.hidden = false; }

  // automatic results for the portal record: alerts during the run, transmissions, voice recognition
  let exV = { n: 0, ok: 0 };
  function apsResult(done) {
    const al = Object.assign({}, typeof alertCount === 'object' ? alertCount : {});
    const total = Object.values(al).reduce((a, b) => a + (+b || 0), 0);
    const tx = (typeof FREQ !== 'undefined' ? FREQ : []).filter((m) => m.f === CFG.from).length;
    const as = typeof window.__apsAssess === 'function' ? window.__apsAssess() : null;
    return { score: as ? as.score : null, pass: as ? as.pass : null, errors: as ? as.errors : total, simTime: fmtT(view.t),
      detail: (as ? as.detail : '') + (done ? '' : (as && as.detail ? ' | ' : '') + 'Stopped before the end of the exercise'),
      metrics: { alerts: al, transmissions: tx, voice: exV.n ? { commands: exV.n, understood: exV.ok } : null, completed: !!done,
        deductions: as ? as.deductions : null, errors: as ? as.list : null } };
  }
  let lastRes = null;
  // leaving the page or switching exercise also closes the record, with the assessment so far
  window.addEventListener('pagehide', () => { if (logId && lastRes) { try { SACA.end(logId, lastRes); } catch (e) {} } });
  function trainingRecord() {
    if (!window.SACA) return;
    if (logId && logEx !== view.ex) { SACA.end(logId, lastRes || apsResult(false)).catch(() => {}); logId = null; }
    if (logId && view.t > 0) lastRes = apsResult(view.t >= 2100);
    if (view.run && logEx !== view.ex) {
      if (logId) SACA.end(logId, apsResult(false)).catch(() => {});
      logEx = view.ex; logId = null; exV = { n: 0, ok: 0 }; lastRes = null;
      const partners = (typeof grp !== 'undefined' && grp ? grp.peers() : []).filter((p) => !p.sameTab)
        .map((p) => (p.presence && (p.presence.nm || '') + (p.presence.role ? ' (' + (ROLE_NAME[p.presence.role] || p.presence.role) + ')' : ''))).filter(Boolean);
      SACA.start({ module: CFG.module, exercise: `EX ${view.ex} · ${exTitle(view.ex)}`.slice(0, 120), partner: SOLO ? 'Solo (computer pilots)' : partners.join('، '), mode: SOLO ? 'solo' : 'group' + (typeof room !== 'undefined' && $('room') ? ' ' + $('room').value : '') })
        .then((id) => { logId = id; }).catch(() => {});
    }
    if (logId && view.t >= 2100) { SACA.end(logId, apsResult(true)).catch(() => {}); logId = null; }
  }

  /* ---------- controller speech → command ---------- */
  const ALIAS = { SVA: ['SAUDIA', 'SAUDI A', 'SAUDI', 'SOUDIA', 'SAUDIAS', 'SORRY A', 'SODIA', 'SO DEAR'], NAS: ['NAS EXPRESS', 'NASS EXPRESS', 'NAS', 'NASS', 'NAZ'], FAD: ['FLYADEAL', 'FLY A DEAL', 'FLY ADEAL', 'FLY DEAL', 'FLY A DEEL', 'FLY IDEAL'],
    UAE: ['EMIRATES', 'EMIRATE', 'AMIRATES', 'EMIGRATES', 'IMMIGRATES', 'COMMITTED', 'EMIRATE S'], QTR: ['QATARI', 'QATAR', 'KATARI'], ETD: ['ETIHAD', 'ITIHAD'], KAC: ['KUWAITI', 'KUWAIT'], GFA: ['GULF AIR', 'GULF'],
    MSR: ['EGYPTAIR', 'EGYPT AIR', 'EGYPT'], RJA: ['JORDANIAN', 'JORDAN'], PIA: ['PAKISTAN'], THY: ['TURKISH'] };
  const WD = { ZERO: '0', OH: '0', ONE: '1', WON: '1', TWO: '2', TOO: '2', THREE: '3', TREE: '3', FOUR: '4', FOWER: '4', FIVE: '5', FIFE: '5', SIX: '6', SEVEN: '7', EIGHT: '8', NINE: '9', NINER: '9' };
  const NATO_L = Object.fromEntries(Object.entries(NATO).map(([k, v]) => [v.toUpperCase().replace('-', ''), k]));
  Object.assign(NATO_L, { ALFA: 'A', JULIET: 'J', XRAY: 'X', WHISKY: 'W', CENTER: 'C', CENTRE: 'C', LEFT: 'L', RIGHT: 'R' });
  function norm(raw) {
    let s = ' ' + String(raw).toUpperCase().replace(/[’']/g, '').replace(/[,.?!;:]/g, ' ').replace(/-/g, ' ') + ' ';
    s = s.replace(/\b[A-Z]+\b/g, (w) => (WD[w] !== undefined ? WD[w] : w));
    s = s.replace(/\b(\d+) THOUSAND(?: (\d) HUNDRED)?\b/g, (_, a, b) => String(+a * 1000 + (b ? +b * 100 : 0)));
    s = s.replace(/\b(\d) HUNDRED\b/g, (_, a) => String(+a * 100));
    for (let i = 0; i < 4; i++) s = s.replace(/\b(\d+) (\d)\b/g, (m, a, b) => (a.length < 5 ? a + b : m));
    s = s.replace(/\s+/g, ' ');
    for (const [h, t] of Object.entries(PROFILE.alias).sort((a, b) => b[0].length - a[0].length))
      s = s.replace(new RegExp('(^|\\s)' + h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=\\s|$)', 'g'), '$1' + t);
    return s;
  }
  function lettersNorm(s) {
    // NATO words → letters, then join runs of single letters (HOTEL ZULU SIERRA → HZS)
    let t = s.replace(/\b[A-Z]+\b/g, (w) => (NATO_L[w] && !['LEFT', 'RIGHT', 'CENTER', 'CENTRE'].includes(w) ? NATO_L[w] : w));
    t = t.replace(/\b([A-Z])((?: [A-Z]\b)+)/g, (m, a, rest) => a + rest.replace(/ /g, ''));
    return t;
  }
  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const fixNames = () => Object.keys(FIX);
  function fuzzyFix(words) {
    const cands = [words.replace(/ /g, ''), words.split(' ')[0]];
    let best = null, bd = 9;
    for (const w of cands) for (const f of fixNames()) {
      const d = lev(w, f); const lim = f.length <= 1 ? 0 : Math.max(1, Math.floor(f.length / 3));
      if (d <= lim && d < bd) { bd = d; best = f; }
    }
    return best;
  }
  function findCallsign(s, list) {
    list = list || view.ac;
    const L = lettersNorm(s);
    let best = null;
    for (const a of list) {
      const pre = a.cs.slice(0, 3), num = a.cs.slice(3);
      if (/^HZ/.test(a.cs)) {
        const tail = a.cs.slice(2);
        const m = new RegExp('\\b(?:HZ ?' + tail + '|' + tail + ')\\b').exec(L);
        if (m) { best = { cs: a.cs, at: m.index, len: m[0].length, str: L }; break; }
        continue;
      }
      const names = (ALIAS[pre] || []).concat(TEL[pre] ? [TEL[pre]] : [], [pre]);
      const re = new RegExp('\\b(?:' + names.map((n) => n.replace(/ /g, '\\s*')).join('|') + ')\\s*((?:\\d\\s*){1,5})');
      const m = re.exec(s);
      if (m && m[1].replace(/\s/g, '') === num) { best = { cs: a.cs, at: m.index, len: m[0].length, str: s }; break; }
    }
    if (!best) { // number only, e.g. "1021 descend ..."
      const nums = [...s.matchAll(/\b(\d{2,5})\b/g)];
      for (const m of nums.slice(0, 2)) {
        const hit = list.filter((a) => !/^HZ/.test(a.cs) && a.cs.slice(3) === m[1]);
        if (hit.length === 1) { best = { cs: hit[0].cs, at: m.index, len: m[0].length, str: s, byNumber: true }; break; }
      }
    }
    return best;
  }
  function parseSpeech(raw, list) {
    const s = norm(raw);
    const c = findCallsign(s, list);
    if (!c) return { cs: null, cmd: '', heard: s.trim() };
    let t = (c.str.slice(0, c.at) + ' ' + c.str.slice(c.at + c.len)).replace(/\s+/g, ' ') + ' ';
    t = t.replace(/\b(ALPHA|ALFA|BRAVO|CHARLIE|DELTA|ECHO|FOXTROT|GOLF|HOTEL|INDIA|JULIET|JULIETT|KILO|LIMA|MIKE|NOVEMBER|OSCAR|PAPA|QUEBEC|ROMEO|SIERRA|TANGO|UNIFORM|VICTOR|WHISKEY|WHISKY|XRAY|YANKEE|ZULU)\b/g, (w) => NATO_L[w] || w);
    const k = []; let m; let fz = false;
    if (/RADAR CONTACT/.test(t)) k.push('RC');
    if (/\bIDENTIFIED\b/.test(t)) k.push('IDF');
    if ((m = /(?:TURN\s+)?(LEFT|RIGHT)?\s*(?:HEADING|HDG)\s+(\d{1,3})\b/.exec(t))) { const v = (+m[2] % 360) || 360; k.push((m[1] ? m[1][0] : 'H') + padN(v, 3)); }
    if ((m = /(?:PROCEED\s+)?DIRECT\s+(?:TO\s+)?([A-Z]+(?: [A-Z]+)?)/.exec(t))) { const f = fuzzyFix(m[1]); if (f) { k.push('DCT ' + f); if (!m[1].replace(/ /g, '').startsWith(f)) fz = true; } }
    if ((m = /\bHOLD(?:\s+(?:AT|OVER))?\s+([A-Z]+(?: [A-Z]+)?)/.exec(t))) { const f = fuzzyFix(m[1]); if (f) { k.push('HOLD ' + f); if (!m[1].replace(/ /g, '').startsWith(f)) fz = true; } }
    if ((m = /(?:FLIGHT\s*LEVEL|\bFL)\s*(\d{2,3})\b/.exec(t))) k.push('A' + +m[1]);
    else if ((m = /\b(?:CLIMB|DESCEND|MAINTAIN)\b(?:\s+AND\s+MAINTAIN)?(?:\s+TO)?\s+(?:ALTITUDE\s+)?(\d{3,5})\b/.exec(t)) && +m[1] >= 1000) k.push('A' + Math.round(+m[1] / 100));
    else if ((m = /\bALTITUDE\s+(\d{4,5})\b/.exec(t))) k.push('A' + Math.round(+m[1] / 100));
    if ((m = /\bSPEED\s+(?:TO\s+)?(\d{2,3})\b/.exec(t)) || (m = /\b(?:REDUCE|INCREASE)\s+(?:TO\s+)?(\d{3})\b/.exec(t)) || (m = /\b(\d{3})\s*(?:KNOTS|KTS)\b/.exec(t))) k.push('S' + m[1]);
    if ((m = /\b(ILS|VOR|LOCALIZER)\b(?:\s*DME)?(?:\s+APPROACH)?(?:\s+RUNWAY)?\s+(\d{2})\s*(L|R|C|LEFT|RIGHT|CENTER|CENTRE)\b/.exec(t)) ||
        (m = /RUNWAY\s+(\d{2})\s*(L|R|C|LEFT|RIGHT|CENTER|CENTRE)\b.*\b(ILS|VOR)\b/.exec(t))) {
      const typ = /ILS|LOCALIZER/.test(m[1]) || m[3] === 'ILS' ? 'ILS' : 'VOR';
      const num = /^\d/.test(m[1]) ? m[1] : m[2]; const side = /^\d/.test(m[1]) ? m[2] : m[3];
      k.push(typ + ' ' + num + side[0]);
    }
    if (/GO AROUND/.test(t)) k.unshift('GA');
    if ((m = /SQUAWK\s+(\d{4})\b/.exec(t))) k.push('SQ ' + m[1]);
    else if (/\bIDENT\b/.test(t)) k.push('ID');
    if (/RESUME OWN NAV/.test(t)) k.push('RES');
    if (/REPORT ESTABLISHED/.test(t)) k.push('REP');
    if (/\bINFORMATION [A-Z] (?:IS )?CURRENT|\bQNH\b/.test(t) && !k.some((x) => /^A/.test(x))) k.push('INF');
    if (IS_ACS) {
      if ((m = /\bMACH\s+(?:NUMBER\s+)?(?:POINT\s+)?(\d{2})\b/.exec(t))) { k.splice(k.findIndex((x) => /^S/.test(x)) >>> 0, k.some((x) => /^S/.test(x)) ? 1 : 0); k.push('M' + m[1]); }
      if (/NO SPEED RESTRICTION|RESUME NORMAL SPEED/.test(t)) k.push('SN');
      if (/STOP SQUAWK(?:ING)? (?:MODE )?C(?:HARLIE)?\b/.test(t)) k.push('STOPC');
      if (/CLEARED TO \w+/.test(t) && !/CLEARED TO LEAVE/.test(t)) k.push('CLR');
      if (/LEAVE CONTROLLED AIRSPACE|\bTIBA\b/.test(t) && !/ENTER CONTROLLED AIRSPACE/.test(t)) k.push('LCA');
      if (/ENTER CONTROLLED AIRSPACE/.test(t)) k.push('ECA');
      if (/\bTRAFFIC\s+\d{1,2}\s*O\W?\s*CLOCK/.test(t)) k.push('TI');
      if (/\bIDENTIFIED\b.*?\b(?:PASSING\s+)?\d{3,5}\s*FEET\b|\bPASSING\s+\d{3,5}\s*FEET\b/.test(t)) k.push('MCV');
      if ((m = /\b(?:CONTACT|MONITOR)\s+(.+)/.exec(t))) {
        const rest = m[1];
        const u = Object.keys(UNITS).find((key) => rest.includes(UNITS[key].n) || rest.includes(UNITS[key].n.split(' ')[0] + ' ') && !/^(EAST|WEST|AL)$/.test(UNITS[key].n.split(' ')[0]));
        if (u && u !== 'TIBA') k.push(u);
      }
    } else if (/CONTACT\s+(?:SACA\s+)?TOWER|\bTOWER\s+118/.test(t)) k.push('TWR');
    else if (/CONTACT\s+(?:SACA\s+)?(?:CONTROL|CENTER|CENTRE)|\b119\s*1\b|\b1191\b/.test(t)) k.push('ACC');
    else if (/FALCON/.test(t)) k.push('FAL');
    return { cs: c.cs, cmd: k.join(' '), heard: s.trim(), byNumber: !!c.byNumber, fuzzy: fz };
  }

  /* ---------- controller keyboard command → phraseology ---------- */
  function phraseFor(cmd, cs) {
    const ac = acNow(cs); const tk = cmd.split(/\s+/).filter(Boolean); const p = []; const bad = [];
    for (let i = 0; i < tk.length; i++) {
      const t = tk[i]; let m;
      if ((m = /^([LRH])(\d{1,3})$/.exec(t))) { const v = padN((+m[2] % 360) || 360, 3); tk[i] = m[1] + v; p.push((m[1] === 'L' ? 'TURN LEFT HEADING ' : m[1] === 'R' ? 'TURN RIGHT HEADING ' : 'FLY HEADING ') + v); }
      else if ((m = /^(?:A|FL|C|D)(\d{2,3})$/.exec(t))) { const ft = +m[1] * 100; tk[i] = 'A' + m[1]; const v = ft > ac.alt + 150 ? 'CLIMB TO ' : ft < ac.alt - 150 ? 'DESCEND TO ' : 'MAINTAIN '; p.push(v + lvlTxt(ft) + (ac.alt >= 14500 && ft < 15000 ? ', QNH ' + view.qnh : '')); }
      else if (IS_ACS && (m = /^M\.?(\d{2})$/.exec(t))) { tk[i] = 'M' + m[1]; p.push('MAINTAIN MACH POINT ' + m[1].split('').join(' ')); }
      else if (IS_ACS && (m = /^S(\d{3})$/.exec(t))) p.push('MAINTAIN ' + m[1] + ' KNOTS');
      else if (IS_ACS && UNITS[t]) p.push((UNITS[t].f ? 'CONTACT ' : 'MONITOR ') + unitTxt(t) + (t === 'TIBA' ? ', GOOD DAY' : ''));
      else if (IS_ACS && t === 'SN') p.push('NO SPEED RESTRICTION');
      else if (IS_ACS && t === 'STOPC') p.push('STOP SQUAWK MODE C, WRONG INDICATION');
      else if (IS_ACS && t === 'LCA') p.push('CLEARED TO LEAVE CONTROLLED AIRSPACE DESCENDING, FOLLOW TIBA PROCEDURES, QNH ' + qnhOf(ac.ad));
      else if (IS_ACS && t === 'CLR') { const r = rowOf(cs); p.push('CLEARED TO ' + (r ? r.od.split('–')[1] : 'DESTINATION') + ' VIA ' + routeText(cs)); }
      else if (IS_ACS && t === 'MCV' && typeof modeCTxt === 'function') p.push(modeCTxt(ac));
      else if (IS_ACS && t === 'ECA') p.push('ENTER CONTROLLED AIRSPACE CLIMBING THROUGH 11500 FEET');
      else if (IS_ACS && t === 'RES') p.push('RESUME OWN NAVIGATION, REJOIN ROUTE');
      else if ((m = /^S(\d{2,3})$/.exec(t))) { const v = +m[1]; p.push((v < (ac.ias || ac.gs) - 5 ? 'REDUCE SPEED TO ' : v > (ac.ias || ac.gs) + 5 ? 'INCREASE SPEED TO ' : 'MAINTAIN ') + v + ' KNOTS'); }
      else if ((t === 'DCT' || t === 'HOLD') && tk[i + 1]) { const f = tk[++i]; if (!fixPos(f)) { bad.push(f); continue; } p.push(t === 'DCT' ? 'PROCEED DIRECT ' + f : 'HOLD AT ' + f + ' AS PUBLISHED'); }
      else if ((t === 'ILS' || t === 'VOR') && tk[i + 1]) p.push('CLEARED ' + t + ' APPROACH RUNWAY ' + tk[++i]);
      else if (t === 'GA') p.push('GO AROUND');
      else if (t === 'SQ' && tk[i + 1]) p.push('SQUAWK ' + tk[++i]);
      else if (t === 'ID') p.push('SQUAWK IDENT');
      else if (t === 'RES') p.push('RESUME OWN NAVIGATION DIRECT ' + (ac.exit || 'SAX'));
      else if (t === 'RC') p.push('RADAR CONTACT');
      else if (t === 'IDF') p.push('IDENTIFIED');
      else if (t === 'REP') p.push('REPORT ESTABLISHED');
      else if (t === 'INF') p.push('INFORMATION ' + view.atis + ' IS CURRENT, QNH ' + view.qnh);
      else if (t === 'TWR') p.push('CONTACT SACA TOWER 118.2');
      else if (t === 'ACC') p.push('CONTACT SACA CONTROL 119.1');
      else if (t === 'FAL') p.push('CONTACT FALCON APPROACH 119.7');
      else bad.push(t);
    }
    return { txt: tel(cs) + ', ' + p.join(', '), cmd: tk.join(' '), bad };
  }
  function annotate(cs, cmd) {
    for (const t of cmd.split(/\s+/)) {
      let m;
      if ((m = /^A(\d{2,3})$/.exec(t))) sendCmd({ k: 'ann', cs, f: 'cfl', v: +m[1] });
      else if ((m = /^[LRH](\d{3})$/.exec(t))) sendCmd({ k: 'ann', cs, f: 'ah', v: +m[1] });
      else if ((m = /^S(\d{2,3})$/.exec(t))) sendCmd({ k: 'ann', cs, f: 'as', v: IS_ACS ? 'S' + m[1] : +m[1] });
      else if (IS_ACS && (m = /^M(\d{2})$/.exec(t))) sendCmd({ k: 'ann', cs, f: 'as', v: 'M' + m[1] });
      else if (!IS_ACS && (t === 'RC' || t === 'IDF')) sendCmd({ k: 'ann', cs, f: 'st', v: 1 });
      else if (!IS_ACS && (t === 'TWR' || t === 'ACC' || t === 'FAL')) sendCmd({ k: 'ann', cs, f: 'st', v: 2 });
    }
    if (IS_ACS) {
      const tk = cmd.split(/\s+/);
      const unit = tk.find((t) => UNITS[t]) || '';
      const ins = tk.some((t) => /^([LRH]\d{3}|A\d+|S\d+|M\d+|DCT|HOLD|RES|ID|LCA|SN)$/.test(t));
      sendCmd({ k: 'clr', cs, ins: ins ? 1 : 0, rc: tk.includes('RC') || tk.includes('IDF') ? 1 : 0, vec: tk.some((t) => /^[LRH]\d{3}$/.test(t)) ? 1 : 0, x: unit });
    }
  }
  function ctlSend(cs, txt, cmd) {
    if (IS_ACS) {
      const mid = transmit(CFG.from, cs || '', txt, cmd);
      if (!cs) { radio(async () => { await sleep(900); await pilotSay('UNKNOWN', 'STATION CALLING SACA CONTROL, SAY AGAIN'); }); return; }
      if (cmd) { if (typeof tibaCheck === 'function') tibaCheck(cs, cmd); autoPilotReply(mid, cs, cmd, txt); annotate(cs, cmd); }
      else radio(async () => { await sleep(1500); await pilotSay(cs, (/TRAFFIC/.test(txt) ? 'LOOKING OUT, ' : /HOW (DO|D) YOU READ|HOW DO YOU|RADIO CHECK/.test(txt) ? 'READ YOU FIVE, ' : 'SAY AGAIN, ') + tel(cs)); });
      return;
    }
    transmit(CFG.from, cs || '', txt, cmd); if (cs && cmd) annotate(cs, cmd);
  }
  function keyboardCommand(line) {
    line = line.trim().toUpperCase(); if (!line) return '';
    let parts = line.split(/\s+/); let cs = null;
    const first = parts[0];
    const hit = view.ac.find((a) => a.cs === first) || view.ac.find((a) => a.cs.slice(3) === first) || view.ac.find((a) => a.cs.endsWith(first) && first.length >= 3);
    if (hit) { cs = hit.cs; parts = parts.slice(1); } else if (sel) cs = sel;
    if (!cs) return 'Start with the callsign (e.g. SVA1021) or select a target';
    if (!acNow(cs)) return 'Aircraft not on the frequency';
    if (!parts.length) return 'Add an instruction, e.g. L270 A40 S210';
    const r = phraseFor(parts.join(' '), cs);
    if (r.bad.length) return 'Not understood: ' + r.bad.join(' ');
    selectAc(cs);
    ctlSend(cs, r.txt, r.cmd);
    return r.txt;
  }
  function voiceCommand(raw) {
    const p = parseSpeech(raw);
    show('heard', raw);
    if (p.cs) { selectAc(p.cs); }
    ctlSend(p.cs || '', String(raw).toUpperCase(), p.cmd);
    show('parsed', p.cs ? `${p.cs}  ${p.cmd || '(no instruction recognised)'}` : 'Callsign not recognised');
  }

  /* ---------- push-to-talk ---------- */
  let rec = null, finalTxt = '', liveTxt = '', ALTS = [];
  function audioMode(m) { try { if (navigator.audioSession) navigator.audioSession.type = m; } catch (e) {} }
  audioMode('playback');
  function pttStart() {
    if (!SOLO || ptt) return;
    if (!SR) { show('parsed', 'Voice is not available in this browser. Use Chrome or Edge on a computer or Android, or Safari on iPhone/iPad. You can type the instruction in the command line.'); return; }
    ptt = true; finalTxt = ''; liveTxt = ''; setPttUi(true);
    audioMode('play-and-record');
    try { if (window.speechSynthesis) { if (!IOS_DEV) speechSynthesis.pause(); } } catch (e) {}
    try {
      // iPhone/iPad (Safari): continuous mode is unreliable, so recognise in short segments and join them
      const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
      let acc = '', seg = '', segLive = ''; let sessAlts = []; ALTS = [];
      rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.continuous = !IOS; rec.maxAlternatives = 3;
      rec.onresult = (e) => { sessAlts = []; for (let i = 0; i < e.results.length; i++) if (e.results[i].isFinal) sessAlts.push([...e.results[i]].map((x) => ({ t: x.transcript, c: x.confidence || 0 }))); let f = '', l = ''; for (let i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) f += e.results[i][0].transcript + ' '; else l += e.results[i][0].transcript + ' '; } seg = f; segLive = f + l; finalTxt = acc + seg; liveTxt = acc + segLive; show('heard', liveTxt + ' …'); };
      rec.onerror = (e) => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') show('parsed', 'Microphone or speech recognition is blocked. On iPhone use Safari, and allow the microphone (Siri & Dictation must be on).'); };
      rec.onend = () => { ALTS = ALTS.concat(sessAlts); sessAlts = []; acc = acc + (seg || segLive); seg = ''; segLive = ''; finalTxt = acc; liveTxt = acc; if (ptt) { try { rec.start(); } catch (x) {} } else finish(); };
      rec.start();
    } catch (e) { ptt = false; setPttUi(false); show('parsed', 'Could not start the microphone.'); }
  }
  function pttStop() { if (!ptt) return; ptt = false; unlockSpeech(); setPttUi(false); try { rec && rec.stop(); } catch (e) { finish(); } try { if (window.speechSynthesis && !IOS_DEV) speechSynthesis.resume(); } catch (e) {} }
  let finishing = false;
  function finish() { if (finishing) return; finishing = true; setTimeout(() => {
      try { rec && rec.abort(); } catch (e) {} audioMode('playback');
      if (IOS_DEV && window.speechSynthesis) { try { speechSynthesis.resume(); } catch (e) {} } finishing = false; const t = (finalTxt || liveTxt).trim();
      // candidate sentences: alternative k of every recognised segment
      const cands = []; let conf = 0;
      if (ALTS.length) { for (let k = 0; k < 3; k++) cands.push(ALTS.map((a) => (a[k] || a[0]).t).join(' ').trim()); conf = Math.min(...ALTS.map((a) => a[0].c || 1)); }
      if (t) heardText(t, [...new Set([t, ...cands].filter(Boolean))], conf); else show('heard', '(nothing heard)'); }, IOS_DEV ? 400 : 50); }
  function setPttUi(on) { const b = $('soloPtt'); if (b) { b.dataset.on = on ? '1' : '0'; b.textContent = on ? '● TRANSMITTING' : '🎙 PTT'; } }
  function show(k, t) { const el = $(k === 'heard' ? 'soloHeard' : 'soloParsed'); if (el) el.textContent = t; }

  /* ---------- personal voice profile: learned corrections, accuracy ---------- */
  let PROFILE = { alias: {}, stats: { n: 0, ok: 0 }, recent: [] };
  // confirm mode: smart = ask only while the browser is still learning this voice, or when it is unsure
  // default: voice commands are sent automatically (no confirmation step)
  let VMODE = 'off'; try { VMODE = localStorage.getItem('voice-mode2') || 'off'; } catch (e) {}
  const trusted = () => { const r = PROFILE.recent || []; return r.length >= 10 && r.filter(Boolean).length / r.length >= 0.85; };
  async function loadProfile() {
    try { const r = await fetch('/api/voice-profile'); if (r.ok) { const d = await r.json(); if (d.data) PROFILE = { alias: d.data.alias || {}, stats: d.data.stats || { n: 0, ok: 0 }, recent: d.data.recent || [] }; } } catch (e) {}
    drawStats();
  }
  let saveT = null;
  function saveProfile() { drawStats(); clearTimeout(saveT); saveT = setTimeout(() => fetch('/api/voice-profile', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data: PROFILE }), keepalive: true }).catch(() => {}), 300); }
  function drawStats() { const el = $('soloStats'); if (!el) return; const { n, ok } = PROFILE.stats; const L = Object.keys(PROFILE.alias).length; const r = PROFILE.recent || []; const tr = trusted();
    el.textContent = (n ? `Recognition ${Math.round(100 * ok / n)}% (${ok}/${n})` : 'No voice data yet') + (L ? ` · ${L} learned` : '') +
      (VMODE === 'smart' ? (tr ? ' · voice trusted: confirms only when unsure' : ` · learning your voice (${Math.min(r.length, 10)}/10)`) : ''); }
  function score(ok) { PROFILE.stats.n++; if (ok) PROFILE.stats.ok++; PROFILE.recent = (PROFILE.recent || []).concat([ok ? 1 : 0]).slice(-20); saveProfile(); }
  // learn from a correction: what the recogniser heard for the callsign or a fix name
  function learn(heard, cs, cmd) {
    const h = norm(heard).trim(); const got = parseSpeech(heard, [{ cs }, { cs: 'ZZZ' + cs.slice(3) }]); const learned = []; // decoy: the airline name itself must be recognised
    if (got.cs !== cs && !/^HZ/.test(cs)) {
      const num = cs.slice(3); const i = h.replace(/ /g, '').length ? h.search(new RegExp('\\b' + num.split('').join('\\s*') + '\\b')) : -1;
      if (i > 0) {
        const words = h.slice(0, i).trim().split(' ').filter((w) => !/^\d+$/.test(w)).slice(-3).join(' ');
        const target = TEL[cs.slice(0, 3)] || cs.slice(0, 3);
        if (words && words !== target && words.length <= 30) { PROFILE.alias[words] = target; learned.push(words + ' → ' + target); }
      }
    }
    for (const want of cmd.match(/\b(?:DCT|HOLD) [A-Z0-9]+/g) || []) {
      if (got.cmd.includes(want)) continue;
      const fix = want.split(' ')[1];
      const m = (want.startsWith('DCT') ? /DIRECT (?:TO )?([A-Z]+(?: [A-Z]+)?)/ : /HOLD (?:AT |OVER )?([A-Z]+(?: [A-Z]+)?)/).exec(h);
      if (m) { const w = m[1].split(' ').slice(0, fix.length > 4 ? 2 : 1).join(' '); if (w !== fix) { PROFILE.alias[w] = fix; learned.push(w + ' → ' + fix); } }
    }
    if (learned.length) saveProfile();
    return learned;
  }

  /* ---------- confirm before transmitting ---------- */
  let pending = null;
  function quality(p) { return (p.cs ? 10 : 0) + (p.cmd ? p.cmd.split(' ').length * 2 : 0) - (p.byNumber ? 3 : 0) - (p.fuzzy ? 2 : 0); }
  function heardText(t, cands, conf) {
    // choose the recogniser alternative that makes the most sense as an ATC instruction
    cands = (cands && cands.length ? cands : [t]);
    const scored = cands.map((c) => ({ t: c, p: parseSpeech(c, PRACTICE ? [{ cs: PRACTICE.cs }, { cs: 'ZZZ' + PRACTICE.cs.slice(3) }] : undefined) })).sort((a, b) => quality(b.p) - quality(a.p));
    t = scored[0].t; const p0 = scored[0].p;
    if (PRACTICE) return practiceCheck(t);
    exV.n++; if (p0.cs && p0.cmd) exV.ok++;
    if (VMODE === 'off') return voiceCommand(t);
    const disagree = scored.length > 1 && scored[1].p.cs && quality(scored[1].p) >= quality(p0) - 1 && (scored[1].p.cs !== p0.cs || scored[1].p.cmd !== p0.cmd);
    const unsure = !p0.cs || !p0.cmd || p0.byNumber || p0.fuzzy || (conf > 0 && conf < 0.55) || disagree;
    if (VMODE === 'smart' && trusted() && !unsure) {
      voiceCommand(t); show('parsed', `${p0.cs}  ${p0.cmd}  ✓ sent (clear)`); return;
    }
    const p = p0; pending = { raw: t, cs: p.cs, cmd: p.cmd, byNumber: p.byNumber, line: p.cs ? (p.cs + ' ' + p.cmd).trim() : '' };
    show('heard', t);
    const box = $('soloConfirm'); if (!box) return voiceCommand(t);
    box.hidden = false;
    $('soloFix').value = pending.line;
    previewFix();
    if (!matchMedia('(pointer:coarse)').matches) $('soloFix').focus();
  }
  function previewFix() {
    const v = $('soloFix').value.trim().toUpperCase(); const el = $('soloFixPrev');
    if (!v) { el.textContent = 'Callsign not recognised. Type it with the instruction, e.g. SVA1021 L270.'; return; }
    const parts = v.split(/\s+/); const ac = view.ac.find((a) => a.cs === parts[0]);
    if (!ac) { el.textContent = parts[0] + ' is not on the frequency'; return; }
    const r = phraseFor(parts.slice(1).join(' '), ac.cs);
    el.textContent = r.bad.length ? 'Not understood: ' + r.bad.join(' ') : (parts.length > 1 ? r.txt : tel(ac.cs) + ' (no instruction: sent as spoken)');
  }
  function confirmSend() {
    if (!pending) return;
    const v = $('soloFix').value.trim().toUpperCase().replace(/\s+/g, ' ');
    const same = v === pending.line;
    if (same && pending.cs) { if (pending.byNumber) { const l = learn(pending.raw, pending.cs, pending.cmd); if (l.length) setTimeout(() => show('parsed', 'Learned: ' + l.join(', ')), 50); } ctlSend(pending.cs, pending.raw.toUpperCase(), pending.cmd); }
    else if (v) {
      const parts = v.split(' '); const cs = (view.ac.find((a) => a.cs === parts[0]) || {}).cs;
      if (!cs) { $('soloFixPrev').textContent = 'Start with a callsign on the frequency'; return; }
      const r = phraseFor(parts.slice(1).join(' '), cs); if (r.bad.length) { $('soloFixPrev').textContent = 'Not understood: ' + r.bad.join(' '); return; }
      const learned = learn(pending.raw, cs, r.cmd);
      selectAc(cs);
      if (parts.length > 1) ctlSend(cs, r.txt, r.cmd); else ctlSend(cs, pending.raw.toUpperCase(), '');
      if (learned.length) show('parsed', 'Learned: ' + learned.join(', '));
    } else return;
    score(same && !!pending.cs);
    if (!(v && !same)) show('parsed', (pending.cs ? pending.cs + '  ' + pending.cmd : ''));
    pending = null; $('soloConfirm').hidden = true; $('soloFix').blur();
  }
  function cancelSend() { pending = null; const b = $('soloConfirm'); if (b) b.hidden = true; show('parsed', 'Cancelled — not transmitted'); }

  /* ---------- voice practice: read a phrase, see what was understood ---------- */
  let PRACTICE = null;
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function practiceItem() {
    const pres = Object.keys(TEL).filter((k) => !/^HZ/.test(k)); const pre = rnd(pres);
    const cs = pre + rint(10, 1999); const T = tel(cs);
    const fixes = fixNames().filter((f) => f.length >= 3); const hdg = padN(rint(1, 36) * 10, 3); const dir = rnd(['L', 'R']);
    const opts = [
      [`${T}, TURN ${dir === 'L' ? 'LEFT' : 'RIGHT'} HEADING ${hdg}`, `${dir}${hdg}`],
      [`${T}, REDUCE SPEED TO ${rint(18, 25) * 10} KNOTS`, null],
      [`${T}, PROCEED DIRECT ${rnd(fixes)}`, null],
      [`${T}, RADAR CONTACT`, 'RC'],
    ];
    if (IS_ACS) {
      const fl = rint(24, 39) * 10; opts.push([`${T}, CLIMB TO FLIGHT LEVEL ${fl}`, 'A' + fl], [`${T}, MAINTAIN MACH POINT ${rint(74, 82).toString().split('').join(' ')}`, null]);
      const u = rnd(Object.keys(UNITS).filter((k) => UNITS[k].f && k !== 'TIBA')); if (u) opts.push([`${T}, CONTACT ${unitTxt(u)}`, u]);
    } else {
      const a = rint(3, 9); opts.push([`${T}, DESCEND TO ALTITUDE ${a}000 FEET`, 'A' + a * 10], [`${T}, FLY HEADING ${hdg}, DESCEND TO ALTITUDE ${rint(3, 6)}000 FEET`, null]);
    }
    const [text] = rnd(opts);
    // expected result = what the parser makes of the written phrase
    const exp = parseSpeech(text, [{ cs }]);
    return { text, cs, cmd: exp.cmd };
  }
  function practiceNext() { PRACTICE = practiceItem(); $('soloPrText').textContent = PRACTICE.text; $('soloPrRes').textContent = 'Hold PTT (or SPACE) and read the phrase.'; $('soloPrTeach').hidden = true; }
  function practiceCheck(t) {
    const p = parseSpeech(t, [{ cs: PRACTICE.cs }, { cs: 'ZZZ' + PRACTICE.cs.slice(3) }]);
    const ok = p.cs === PRACTICE.cs && p.cmd.split(' ').sort().join(' ') === PRACTICE.cmd.split(' ').sort().join(' ');
    score(ok); PRACTICE.heard = t;
    $('soloPrRes').innerHTML = `<b style="color:${ok ? 'var(--ok,#4caf7a)' : 'var(--alarm,#e5534b)'}">${ok ? '✓ Understood' : '✗ Not understood'}</b><br>Heard: ${escH(t)}<br>Understood: ${escH(p.cs ? p.cs + ' ' + p.cmd : 'no callsign')}${ok ? '' : '<br>Expected: ' + escH(PRACTICE.cs + ' ' + PRACTICE.cmd)}`;
    $('soloPrTeach').hidden = ok;
  }
  function practiceTeach() {
    if (!PRACTICE || !PRACTICE.heard) return;
    const l = learn(PRACTICE.heard, PRACTICE.cs, PRACTICE.cmd);
    $('soloPrRes').innerHTML += '<br>' + (l.length ? 'Learned: ' + escH(l.join(', ')) : 'Nothing to learn from this one — try again, speaking a little slower.');
    $('soloPrTeach').hidden = true;
  }

  /* ---------- UI ---------- */
  function setSolo(on, initial) {
    SOLO = on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    if (IS_ACS) { $('soloPtt').hidden = !on; buildSide(); onState(); return; }
    const b = $('btnSolo'); if (b) { b.dataset.on = on ? '1' : '0'; b.textContent = on ? 'SOLO ON' : 'SOLO'; }
    $('roleSel').disabled = on; $('room').disabled = on; $('btnJoin').disabled = on;
    if (on) {
      role = 'ctl'; $('roleSel').value = 'ctl';
      if (grp) { try { grp.leave(); } catch (e) {} grp = null; }
      amHost = true; hostPeer = null; renderPeers('Solo: computer pilots');
    } else if (!initial) { renderPeers(); joinRoom($('room').value.trim().toLowerCase() || 'lab1'); }
    $('soloPtt').hidden = !on;
    buildSide(); onState();
  }
  function addSoloPanel() {
    if (!SOLO || role !== 'ctl') return;
    const side = $('side'); if (!side || $('soloCard')) return;
    const d = document.createElement('div'); d.className = 'card'; d.id = 'soloCard';
    d.innerHTML = `<div class="cardh"><h3 style="margin:0">${IS_ACS ? 'Auto pilot · voice' : 'Solo · computer pilots'}</h3><span style="display:flex;gap:6px;align-items:center"><select id="soloSpeed" title="Pilot voice speed"><option value="1">Speed ×1.0</option><option value="1.15">×1.15</option><option value="1.3">×1.3</option><option value="1.5">×1.5</option></select><button id="soloMute">${muted ? 'Voice OFF' : 'Voice ON'}</button></span></div>
      <div class="note">Hold <b>SPACE</b> or the <b>PTT</b> button and speak standard phraseology, starting with the callsign. Or type: ${IS_ACS ? '<code>SVA123 RC FL350 M78</code> · <code>UAE45 DCT KITOT</code> · <code>NAS11 L270 A240</code> · <code>RJA51 AMM</code>' : '<code>SVA1021 L270 A40 S210</code> · <code>NAS231 DCT DERBI</code> · <code>FAD402 ILS 34C</code> · <code>KAC781 RC TWR</code>'}</div>
      <input id="soloCmd" class="wide" autocomplete="off" spellcheck="false" placeholder="Callsign + instructions, then Enter">
      <div class="prev"><div id="soloHeard" style="color:var(--ink)">—</div><div id="soloParsed" class="fb"></div></div>
      <div id="soloDiag" class="fb" style="margin:4px 0"></div>
      <div id="soloConfirm" class="prev" hidden style="border:1px solid #3d86b8;border-radius:8px;padding:8px;margin-top:6px">
        <div class="note">Check the command, correct it if needed, then transmit. Corrections are learned for your voice.</div>
        <input id="soloFix" class="wide" autocomplete="off" spellcheck="false" style="font-family:var(--mono)">
        <div id="soloFixPrev" class="fb" style="margin:4px 0"></div>
        <div style="display:flex;gap:6px"><button id="soloOk" style="flex:1;font-weight:600">✓ Transmit</button><button id="soloNo">✗ Cancel</button></div>
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px">
        <label style="display:flex;gap:4px;align-items:center">Voice commands <select id="soloMode"><option value="off">Send automatically</option><option value="smart">Confirm only when unsure</option><option value="always">Always confirm</option></select></label>
        <button id="soloPrBtn">Voice practice</button><span id="soloStats" class="fb"></span>
      </div>
      <div id="soloPractice" hidden style="border:1px dashed #3d86b8;border-radius:8px;padding:8px;margin-top:6px">
        <div class="note">Read this phrase:</div>
        <div id="soloPrText" style="font-family:var(--mono);font-size:15px;color:var(--ink);margin:4px 0"></div>
        <div id="soloPrRes" class="fb"></div>
        <div style="display:flex;gap:6px;margin-top:6px"><button id="soloPrNext">Next phrase</button><button id="soloPrTeach" hidden>Learn my pronunciation</button><button id="soloPrClose">Close</button></div>
      </div>
      <div class="sec" hidden><h3>Landline / supervisor</h3><div class="log" id="soloLand"></div></div>`;
    side.prepend(d);
    $('soloCmd').addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; const r = keyboardCommand($('soloCmd').value); show('parsed', r); if (r && !/^(Not|Start|Add)/.test(r)) { show('heard', $('soloCmd').value.toUpperCase()); $('soloCmd').value = ''; } });
    $('soloOk').onclick = confirmSend; $('soloNo').onclick = cancelSend;
    $('soloFix').addEventListener('input', previewFix);
    $('soloFix').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); confirmSend(); } else if (e.key === 'Escape') { e.preventDefault(); cancelSend(); } });
    $('soloMode').value = VMODE;
    $('soloMode').onchange = (e) => { VMODE = e.target.value; try { localStorage.setItem('voice-mode2', VMODE); } catch (x) {} drawStats(); };
    $('soloPrBtn').onclick = () => { $('soloPractice').hidden = false; practiceNext(); };
    $('soloPrNext').onclick = practiceNext; $('soloPrTeach').onclick = practiceTeach;
    $('soloPrClose').onclick = () => { PRACTICE = null; $('soloPractice').hidden = true; };
    drawStats();
    $('soloSpeed').value = String(vspeed); if (!$('soloSpeed').value) $('soloSpeed').value = '1.15';
    $('soloSpeed').onchange = (e) => { vspeed = +e.target.value; try { localStorage.setItem('voice-speed', vspeed); } catch (x) {} speak('SAUDIA 1021, RADAR CONTACT', 'TEST'); };
    $('soloMute').onclick = () => { muted = !muted; try { localStorage.setItem(KEY + '-mute', muted ? '1' : '0'); } catch (e) {} $('soloMute').textContent = muted ? 'Voice OFF' : 'Voice ON'; if (muted && window.speechSynthesis) speechSynthesis.cancel(); };
  }
  // iPhone/iPad only allow speech after it has been started once from a tap: unlock on the first touch or key
  let unlocked = false;
  function unlockSpeech() {
    if (unlocked || !window.speechSynthesis) return;
    try { audioMode('playback'); const u = new SpeechSynthesisUtterance('.'); u.volume = 0.01; u.onstart = () => { unlocked = true; }; speechSynthesis.speak(u); setTimeout(() => { if (speechSynthesis.speaking) unlocked = true; }, 300); } catch (e) {}
    loadVoices(); diag();
  }
  function diag() {
    const el = $('soloDiag'); if (!el) return;
    const out = window.speechSynthesis ? (voices.length ? `pilot voice ✓ (${voices.length})` : 'pilot voice: default') : 'pilot voice ✗ not supported';
    const mic = SR ? 'voice commands ✓' : 'voice commands ✗ (use Chrome/Edge, or Safari on iPhone)';
    el.textContent = `${out} · ${mic} · ${unlocked ? 'audio ready' : 'tap anywhere once to enable audio'} · v1212k`;
  }
  ['click', 'touchend', 'pointerup', 'keyup'].forEach((ev) => document.addEventListener(ev, unlockSpeech, { capture: true, passive: true }));
  setInterval(diag, 2000);

  function setupUi() {
    const st = document.createElement('style');
    st.textContent = `#soloPtt{position:absolute;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:5;font-family:var(--mono);font-size:15px;padding:14px 18px;border-radius:999px;background:#173a52;border:1px solid #3d86b8;color:#e3f3ff;user-select:none;-webkit-user-select:none;touch-action:none}
      #soloPtt[data-on="1"]{background:#5a1c16;border-color:var(--alarm);color:#fff}
      #soloTest{position:absolute;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:5;font-size:20px;padding:8px 12px;border-radius:999px;background:#173a52;border:1px solid #3d86b8;color:#e3f3ff}
      #soloChip{position:absolute;right:12px;bottom:calc(124px + env(safe-area-inset-bottom,0px));z-index:5;font-family:var(--mono);font-size:12px;color:#e3f3ff;background:rgba(10,25,35,.85);border-radius:6px;padding:3px 8px;max-width:70%}
      #soloChip:empty{display:none}
      #btnSolo[data-on="1"]{background:#173a52;border-color:#3d86b8;color:#e3f3ff;font-weight:600}
      #soloCard code{font-family:var(--mono);color:var(--dim)}`;
    document.head.appendChild(st);
    if (!IS_ACS) {
      const b = document.createElement('button'); b.id = 'btnSolo'; b.title = 'One trainee: the computer flies and talks for all pilots';
      $('btnJoin').after(b);
      b.onclick = () => setSolo(!SOLO);
    }
    const p = document.createElement('button'); p.id = 'soloPtt'; p.hidden = true; p.type = 'button';
    $('scopeWrap').appendChild(p);
    // voice test: a tap that speaks also unlocks speech on iPhone/iPad
    const tb = document.createElement('button'); tb.id = 'soloTest'; tb.type = 'button'; tb.textContent = '🔊'; tb.title = 'Test pilot voice';
    $('scopeWrap').appendChild(tb);
    const chip = document.createElement('div'); chip.id = 'soloChip'; $('scopeWrap').appendChild(chip);
    tb.addEventListener('click', () => {
      unlocked = true; muted = false; try { localStorage.setItem(KEY + '-mute', '0'); } catch (e) {}
      if (!window.speechSynthesis) { chip.textContent = 'This browser cannot speak'; return; }
      audioMode('playback');
      try { speechSynthesis.cancel(); speechSynthesis.resume(); } catch (e) {}
      loadVoices();
      const u = new SpeechSynthesisUtterance('saca control, saudia one two three, radio check'); u.lang = 'en-US'; u.rate = vspeed; u.volume = 1;
      const v = voices[0]; if (v) { u.voice = v; u.lang = v.lang; }
      u.onstart = () => { SPK.ok++; SPK.err = ''; chip.textContent = '🔊 speaking…'; };
      u.onend = () => { chip.textContent = '🔊 pilot voice OK'; };
      u.onerror = (e) => { SPK.err = e.error || 'error'; chip.textContent = '🔇 ' + SPK.err; };
      speechSynthesis.speak(u);
      setTimeout(() => { if (!SPK.ok) chip.textContent = '🔇 no sound: check silent switch / volume'; }, 3000);
    });
    setInterval(() => {
      tb.hidden = chip.hidden = !SOLO;
      if (!SOLO || chip.textContent.startsWith('🔊 speaking')) return;
      if (SPK.err) chip.textContent = '🔇 voice error: ' + SPK.err + ' · tap 🔊';
      else if (!SPK.ok) chip.textContent = 'Tap 🔊 once to enable pilot voice';
      else if (!/OK/.test(chip.textContent)) chip.textContent = '';
    }, 1500);
    p.addEventListener('pointerdown', (e) => { e.preventDefault(); pttStart(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => p.addEventListener(ev, pttStop));
    document.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' || e.repeat || !SOLO) return;
      const tg = e.target; if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
      e.preventDefault(); pttStart();
    });
    document.addEventListener('keyup', (e) => { if (e.code === 'Space' && ptt) { e.preventDefault(); pttStop(); } });
    setPttUi(false);
    if (IS_ACS) {
      const chk = $('apChk'); SOLO = !!(chk && chk.checked);
      if (chk) chk.addEventListener('change', () => setSolo(chk.checked));
      // the simulator also switches Auto pilot on by itself (standalone start), without a change event: follow apAuto
      setInterval(() => { try { const on = !!apAuto; if (on !== SOLO) setSolo(on); } catch (e) {} }, 500);
    }
    setSolo(SOLO, true);
    loadProfile();
    if (window.SACA) SACA.me().then((d) => { if (d) { window.SACA_NM = d.user.name; if (typeof pushPresence === 'function') pushPresence(); } }).catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupUi); else setupUi();

  // exposed for testing
  window.__solo = { trusted, setMode: (m) => { VMODE = m; }, heardText, confirmSend, learn, practiceItem, profile: () => PROFILE, parseSpeech, phraseFor, pilotReadback, keyboardCommand, voiceCommand, spoken, norm };
})();

/* ---------- route of the selected target (tap a target to see where it is going) ---------- */
(function () {
  if (typeof window.draw !== 'function' || typeof toScr !== 'function') return;
  const IS_ACS = ['ACS', 'ACP'].includes((window.SOLO_CFG || {}).module);
  // procedural control (ACP): the controller has no radar picture, so no route line or ETAs on the scope
  const PROC_CTL = () => !!window.ACP_PROC && typeof role !== 'undefined' && role === 'ctl';
  const rowOfCs = (cs) => {
    try {
      const e = IS_ACS ? EXN(view.ex) : EX[view.ex - 1];
      return e && e.traffic.find((r) => (IS_ACS ? r.cs : r[1]) === cs);
    } catch (e) { return null; }
  };
  // remaining route: live data on the host, otherwise the planned route from the exercise
  // flight-plan route still ahead of the aircraft (from the exercise traffic list)
  function planOf(a, src) {
    let rt = [];
    if (IS_ACS && src && src.route) rt = src.route.slice();
    else {
      const r = rowOfCs(a.cs);
      if (r) rt = IS_ACS ? r.rt.slice() : (r[3] === 'A' ? ['SAX'] : [r[5]]);
      while (rt.length > 1) { const f0 = fixPos(rt[0]), f1 = fixPos(rt[1]); if (f0 && f1 && dist(a, f1) < dist(f0, f1)) rt.shift(); else break; }
    }
    return rt.filter((f) => f && fixPos(f));
  }
  // estimated time over each fix (ACS clock HHMM), from the present position along the route at present ground speed
  function etas(a, names) {
    const o = {};
    if (typeof fmtClock !== 'function' || typeof view === 'undefined' || !view) return o;
    const gs = a.gs || a.tas || 0; if (gs < 60) return o;
    let d = 0, p = a;
    for (const n of names) { const q = fixPos(n); if (!q) continue; d += dist(p, q); p = q; o[n] = fmtClock(view.t + (d / gs) * 3600); }
    return o;
  }
  const withEta = (names, E) => names.map((f) => (E[f] ? f + ' ' + E[f] : f));
  function routeOf(a) {
    const live = typeof S !== 'undefined' && S && S.ac ? S.ac.find((x) => x.cs === a.cs) : null;
    const src = live && live.route ? live : null;
    let fixes = [], ils = null, plan = [];
    const mode = (src && src.mode) || a.mode || '';
    if (mode === 'ILS' && (src || a).ils) ils = (src || a).ils.rwy;
    else if (mode === 'HOLD' && (src || a).hold) fixes = [(src || a).hold.fix];
    else if (mode === 'DCT') {
      const f = (src || a).fix; const rr = src ? src.route : [];
      // cleared direct to a point: show the direct track, then the rest of the route after that point
      fixes = [f].concat(IS_ACS ? (rr.indexOf(f) >= 0 ? rr.slice(rr.indexOf(f) + 1) : []) : rr);
      if (!IS_ACS && src && src.pre && src.ent && fixes[0] !== src.ent) fixes.unshift(src.ent);
    }
    else if (mode === 'RTE') fixes = (src ? src.route : planOf(a, src)).slice();
    else if (mode === 'HDG' || mode === 'H') plan = planOf(a, src); // on a heading: show the flight-plan route as well
    else fixes = planOf(a, src);
    fixes = fixes.filter((f) => f && fixPos(f));
    const dest = IS_ACS ? (src ? src.ad : (rowOfCs(a.cs) || {}).ad) : '';
    return { fixes, ils, plan, hdg: mode === 'HDG' || mode === 'H', mode, dest, exit: IS_ACS ? (a.xu || '') : (src && src.exit) || a.exit || '' };
  }
  function drawRoute() {
    if (!sel || !view || !ctx || PROC_CTL()) return;
    const a = view.ac.find((x) => x.cs === sel); if (!a) return;
    const R = routeOf(a); const pts = [];
    for (const f of R.fixes) pts.push({ p: fixPos(f), n: f });
    if (R.ils && typeof RWY !== 'undefined' && RWY[R.ils]) pts.push({ p: RWY[R.ils].thr, n: 'RWY ' + R.ils });
    ctx.save();
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(120,220,255,.9)'; ctx.fillStyle = 'rgba(120,220,255,.95)';
    ctx.font = '11px ui-monospace, monospace';
    const E1 = etas(a, R.fixes), E2 = etas(a, R.plan);
    if (pts.length) {
      ctx.setLineDash([7, 5]); ctx.beginPath();
      let s0 = toScr(a); ctx.moveTo(s0.x, s0.y);
      for (const q of pts) { const s = toScr(q.p); ctx.lineTo(s.x, s.y); }
      ctx.stroke(); ctx.setLineDash([]);
      pts.forEach((q, i) => { const s = toScr(q.p); ctx.beginPath(); ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2); ctx.fill(); const up = i % 2 === 0, y0 = up ? s.y - 20 : s.y + 14; ctx.fillText((i + 1) + ' ' + q.n, s.x + 6, y0); if (E1[q.n]) ctx.fillText(E1[q.n], s.x + 6, y0 + 12); });
    }
    if (R.plan.length) {
      // flight-plan route (the aircraft is on a heading): amber, dotted
      ctx.strokeStyle = 'rgba(236,190,90,.85)'; ctx.fillStyle = 'rgba(236,190,90,.95)';
      const fp = R.plan.map((f) => ({ p: fixPos(f), n: f }));
      // faint link from the aircraft to the flight plan (not a clearance), then the plan itself
      const sa = toScr(a), sf = toScr(fp[0].p);
      ctx.globalAlpha = 0.35; ctx.setLineDash([1, 6]); ctx.beginPath(); ctx.moveTo(sa.x, sa.y); ctx.lineTo(sf.x, sf.y); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(sf.x, sf.y);
      for (const q of fp.slice(1)) { const s = toScr(q.p); ctx.lineTo(s.x, s.y); }
      ctx.stroke(); ctx.setLineDash([]);
      fp.forEach((q, i) => { const s = toScr(q.p); ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, Math.PI * 2); ctx.fill(); const up = i % 2 === 1, y0 = up ? s.y - 20 : s.y + 14; ctx.fillText('FPL ' + q.n, s.x + 6, y0); if (E2[q.n]) ctx.fillText(E2[q.n], s.x + 6, y0 + 12); });
      ctx.strokeStyle = 'rgba(120,220,255,.9)'; ctx.fillStyle = 'rgba(120,220,255,.95)';
    }
    if (!pts.length) {
      // on a heading: show where it goes in the next 3 minutes
      const v = P(a.tHdg != null ? a.tHdg : a.hdg, ((a.gs || a.tas || 250) / 60) * 3); const e = { x: a.x + v.x, y: a.y + v.y };
      const s0 = toScr(a), s1 = toScr(e);
      ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(s0.x, s0.y); ctx.lineTo(s1.x, s1.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillText('HDG ' + String(Math.round(a.tHdg != null ? a.tHdg : a.hdg) % 360 || 360).padStart(3, '0') + ' · 3 min', s1.x + 6, s1.y - 6);
    }
    ctx.restore();
  }
  const _draw = window.draw;
  window.draw = function () { const r = _draw.apply(this, arguments); try { drawRoute(); } catch (e) {} return r; };
  // route line in the selected-target card
  if (typeof window.buildSelCard === 'function') {
    const _b = window.buildSelCard;
    window.buildSelCard = function () {
      const r = _b.apply(this, arguments);
      try {
        const c = document.getElementById('selCard'); const a = sel && view.ac.find((x) => x.cs === sel);
        if (c && a) {
          const R = routeOf(a);
          const E1 = PROC_CTL() ? {} : etas(a, R.fixes), E2 = PROC_CTL() ? {} : etas(a, R.plan);
          const txt = (R.fixes.length ? withEta(R.fixes, E1).join(' › ') : (R.ils ? 'ILS RWY ' + R.ils : 'Radar heading ' + String(Math.round(a.tHdg != null ? a.tHdg : a.hdg) % 360 || 360).padStart(3, '0'))) +
            (R.plan.length ? ' · flight plan: ' + withEta(R.plan, E2).join(' › ') : '') +
            (R.ils && R.fixes.length ? ' › ILS ' + R.ils : '') + (R.dest ? ' · dest ' + R.dest : '') + (R.exit ? ' · exit ' + R.exit : '');
          const d = document.createElement('div'); d.className = 'note'; d.id = 'routeLine'; d.style.cssText = 'color:#78dcff;margin:2px 0 6px';
          d.textContent = 'Route: ' + txt;
          const h = c.querySelector('.cardh'); if (h) h.after(d); else c.prepend(d);
        }
      } catch (e) {}
      return r;
    };
  }
})();

/* ---------- APS automatic assessment (ACS has its own) ----------
   Deductions per error, by ICAO Doc 10056 competency; every error keeps a snapshot of the traffic
   at that moment and where it happened, so the instructor can check it later in the portal. */
(function () {
  const CFG = window.SOLO_CFG || {};
  if (CFG.module !== 'APS' || typeof computeAlerts !== 'function') return;
  const PASS = 80;
  const ERR = {
    LOS:    { c: 'C3', pts: 15, t: 'Loss of separation (less than 3 NM and 1000 ft)' },
    FIN5:   { c: 'C3', pts: 8,  t: 'Less than 5 NM between aircraft on the same final' },
    MSAW:   { c: 'C1', pts: 10, t: 'Aircraft below the minimum vectoring altitude' },
    APW:    { c: 'C1', pts: 8,  t: 'Aircraft entered an active restricted / danger area' },
    NORESP: { c: 'C4', pts: 3,  t: 'Pilot call not answered within 60 s' },
    NOTID:  { c: 'C1', pts: 3,  t: 'Not identified (RADAR CONTACT) within 2 min of the first call' },
    NOXFR:  { c: 'C5', pts: 4,  t: 'Not transferred to Tower before 4 NM final' },
    RBERR:  { c: 'C4', pts: 5,  t: 'Incorrect readback not corrected within 30 s' }
  };
  let A = null;
  const reset = () => { A = { ex: view ? view.ex : 0, err: [], open: {}, firstCall: {}, done: new Set(), seen: new Set(), lastT: 0 }; };
  const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  function where(p) {
    let best = null, bd = 1e9;
    for (const k in FIX) { const d = dist(p, FIX[k]); if (d < bd) { bd = d; best = k; } }
    if (!best) return '';
    if (bd < 1) return 'over ' + best;
    return `${Math.round(bd)} NM ${COMPASS[Math.round(brg(FIX[best], p) / 45) % 8]} of ${best}`;
  }
  function snap(inv) {
    const f0 = view.ac.find((a) => a.cs === inv[0]) || { x: 0, y: 0 };
    const fx = Object.keys(FIX).filter((k) => dist(FIX[k], f0) < 30).map((k) => ({ n: k, x: Math.round(FIX[k].x * 10) / 10, y: Math.round(FIX[k].y * 10) / 10 }));
    return { t: view.t, inv, fx, ac: view.ac.map((a) => ({ cs: a.cs, x: Math.round(a.x * 10) / 10, y: Math.round(a.y * 10) / 10, alt: Math.round(a.alt), hdg: Math.round(a.hdg), st: a.st })) };
  }
  function add(code, inv, extra) {
    const e = ERR[code]; const a = view.ac.find((x) => x.cs === inv[0]);
    A.err.push({ t: view.t, code, cs: inv.join('/'), c: e.c, pts: e.pts, text: e.t + (extra ? ' · ' + extra : ''), where: a ? where(a) : '', snap: snap(inv) });
    if (A.err.length > 40) A.err.shift();
  }
  // an error counts once per episode; a new episode needs 15 s without the condition
  function episode(key, active, fire) {
    const o = A.open[key];
    if (active) { if (!o || view.t - o.last > 15) fire(); A.open[key] = { last: view.t }; }
  }
  function tick() {
    if (!view || role !== 'ctl') return;
    if (!A || A.ex !== view.ex || view.t < A.lastT) reset();
    if (!view.run || view.t === A.lastT) return; A.lastT = view.t;
    const air = view.ac.filter((a) => a.alt > 700 && a.kind !== 'V');
    for (let i = 0; i < air.length; i++) for (let j = i + 1; j < air.length; j++) {
      const a = air[i], b = air[j], d = dist(a, b), dv = Math.abs(a.alt - b.alt);
      const fa = a.ils && a.ils.loc, fb = b.ils && b.ils.loc;
      const key = [a.cs, b.cs].sort().join('/');
      if (fa && fb && a.ils.rwy === b.ils.rwy) { episode('F' + key, d < 5, () => add('FIN5', [a.cs, b.cs], d.toFixed(1) + ' NM')); continue; }
      if (fa && fb) continue;
      episode('L' + key, d < SEPMIN && dv < 950, () => add('LOS', [a.cs, b.cs], `${d.toFixed(1)} NM / ${Math.round(dv / 100) * 100} ft`));
    }
    for (const a of view.ac) {
      const al = (alerts && alerts[a.cs]) || new Set();
      episode('M' + a.cs, al.has('MSAW'), () => add('MSAW', [a.cs], 'FL' + String(Math.round(a.alt / 100)).padStart(3, '0')));
      episode('A' + a.cs, al.has('APW'), () => add('APW', [a.cs]));
      if (a.ils && a.ils.loc && a.st !== 2 && typeof RWY !== 'undefined' && RWY[a.ils.rwy] && dist(a, RWY[a.ils.rwy].thr) < 4 && !A.done.has('X' + a.cs)) { A.done.add('X' + a.cs); add('NOXFR', [a.cs]); }
      const fc = A.firstCall[a.cs];
      if (fc != null && a.st === 0 && view.t - fc > 120 && !A.done.has('I' + a.cs)) { A.done.add('I' + a.cs); add('NOTID', [a.cs]); }
    }
    // radio: pilot calls answered? readback errors corrected?
    const F = typeof FREQ !== 'undefined' ? FREQ : [];
    for (const m of F) {
      if (A.seen.has(m.i)) continue; A.seen.add(m.i);
      if (m.f !== 'APP' && view.ac.find((a) => a.cs === m.f)) {
        const prev = F.filter((x) => x.f === 'APP' && x.to === m.f && x.t <= m.t && m.t - x.t < 20);
        if (!prev.length) { (A.pend = A.pend || []).push({ cs: m.f, t: m.t }); if (A.firstCall[m.f] == null) A.firstCall[m.f] = m.t; }
      }
    }
    A.pend = (A.pend || []).filter((p) => {
      if (F.some((x) => x.f === 'APP' && x.to === p.cs && x.t >= p.t)) return false;
      if (!view.ac.find((a) => a.cs === p.cs)) return false;
      if (view.t - p.t > 60) { add('NORESP', [p.cs]); return false; }
      return true;
    });
    window.__rbFaults = (window.__rbFaults || []).filter((f) => {
      const fixd = F.some((x) => x.f === 'APP' && x.to === f.cs && x.t >= f.t && (f.kind === 'qnh' ? /QNH/.test(x.x) : /HEADING|\b[LRH]\d{3}\b/.test(x.x + ' ' + x.c)));
      if (fixd) return false;
      if (view.t - f.t > 30) { add('RBERR', [f.cs], f.kind === 'qnh' ? 'QNH omitted' : 'wrong heading'); return false; }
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
  function draw_() {
    const side = document.getElementById('side'); if (!side || role !== 'ctl') return;
    let c = document.getElementById('apsAssess');
    if (!c) { c = document.createElement('div'); c.className = 'card'; c.id = 'apsAssess'; const solo = document.getElementById('soloCard'); (solo ? solo.after(c) : side.prepend(c)); }
    const sc = Math.max(0, 100 - ded());
    c.innerHTML = `<div class="cardh"><h3 style="margin:0">Automatic assessment</h3><b style="color:${sc >= PASS ? 'var(--ok,#58d19a)' : 'var(--alarm,#ff5d4f)'}">${sc} / 100</b></div>
      <div class="note">Pass mark ${PASS}. Each error is saved with the traffic picture so your instructor can check it.</div>
      <div class="log" style="max-height:140px;overflow:auto">${A.err.slice().reverse().map((e) => `<div>${fmtT(e.t)} <b>${e.cs}</b> ${e.text} <span style="color:var(--alarm,#ff5d4f)">${e.c} −${e.pts}</span> <span class="fb">${e.where}</span></div>`).join('') || '<div class="fb">No errors so far</div>'}</div>`;
  }
  setInterval(() => { try { tick(); } catch (e) { console.warn(e); } }, 1000);
  const _bs = window.buildSide;
  window.buildSide = function () { const r = _bs.apply(this, arguments); try { if (A) draw_(); } catch (e) {} return r; };
})();
