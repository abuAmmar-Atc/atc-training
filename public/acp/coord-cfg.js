/* SACA ACP — coordination panel configuration (adjacent sectors and units of SACA CONTROL). */
(function () {
  const L = window.COORD_LIB;
  if (!L) return;   // coordination library not loaded
  const t = () => (typeof view !== 'undefined' && view ? view.t || 0 : 0);
  const clock = (s) => (typeof fmtClock === 'function' ? fmtClock(s) : '');
  const list = () => (typeof view !== 'undefined' && view && view.ac ? view.ac.filter((a) => !a.done) : []);
  const units = () => { try { return Object.entries(UNITS).filter(([k]) => k !== 'TIBA').map(([k, u]) => ({ id: k, name: u.n, line: (/SECTOR/.test(u.n) ? 'Intercom' : 'Hotline') + (u.f ? ' · ' + u.f : '') })).concat([{ id: 'ADREL', name: 'DEPARTURE AERODROME (clearance relay)', line: 'Telephone · Guriat / Turaif / Arar / Rafha' }]); } catch (e) { return []; } };
  const ids = () => units().map((u) => u.id);
  const ACCS = ['EAST', 'WEST', 'AMM', 'BGD', 'CAI'], APPS = ['TBK', 'HLT', 'AJT'];
  function eta(a, fix) { try { const f = fixPos(fix); if (!f || !a.gs) return clock(t() + 600); return clock(t() + Math.hypot(f.x - a.x, f.y - a.y) / a.gs * 3600); } catch (e) { return clock(t() + 600); } }
  function near(a) { try { let b = null, bd = 1e9; for (const k in FIX) { const f = FIX[k]; const d = Math.hypot(f.x - a.x, f.y - a.y); if (d < bd) { bd = d; b = k; } } return b ? (bd < 2 ? 'OVER ' + b : Math.round(bd) + ' MILES FROM ' + b) : ''; } catch (e) { return ''; } }
  const lvl = (a) => 'FL' + String(Math.round((a.alt || 0) / 100)).padStart(3, '0');
  window.COORD_CFG = {
    me: 'SACA CONTROL',
    get units() { return units(); },
    templates: [
      L.estimate(ACCS.concat(APPS)), L.revision(ACCS.concat(APPS)), L.handover(ACCS.concat(APPS)), L.levelReq(ACCS.concat(APPS)),
      L.pointOut(ACCS.concat(APPS)), L.expedite(ACCS), L.approval(APPS.concat(ACCS)), L.reqRelease(APPS), L.inbound(APPS), L.emergency(ACCS.concat(APPS)),
      { id: 'tibarel', to: ['ADREL', 'HLT', 'AJT'], label: 'Departure clearance (relay to the aerodrome)', ref: 'ACOM — TIBA departures · Class G below 11 500 ft',
        text: '{cs} ON GROUND {adn}: CLEARED TO {dest} VIA {route}, CLIMB TO {lvl}, SQUAWK {sq}, RELEASED', fields: ['dest', 'route', 'lvl', 'sq'],
        reply: (v) => `${v.cs} CLEARANCE RELAYED, READBACK CORRECT, EXPECT AIRBORNE IN ABOUT ONE MINUTE` },
      { id: 'nonrvsm', to: ACCS, label: 'Non-RVSM / level coordination', ref: 'Manual 1.1.7 c', text: '{cs} NON-RVSM, REQUEST {request} AT {fix}', fields: ['request', 'fix'], reply: (v, r) => (r < 0.8 ? `${v.cs} ${v.request} APPROVED` : `${v.cs} UNABLE, FL280 OR BELOW`) },
    ],
    muted: () => false,
    // a clearance relayed through the aerodrome: the aircraft gets it, then departs
    onSend: (T, v, text) => {
      if (T.id !== 'tibarel' || !v.cs) return null;
      const ac = view.ac.find((a) => a.cs === v.cs);
      if (!ac || ac.mode !== 'GND') return { reply: `${v.cs} IS NOT ON THE GROUND HERE` };
      const m = /CLIMB TO (?:FL\s*(\d{2,3})|A?(\d{2,3})\b|(\d{4,5}) FEET)/.exec(text);
      const lvl = m ? +(m[1] || m[2] || Math.round(m[3] / 100)) : 0;
      const cmd = 'CLR' + (/ENTER CONTROLLED AIRSPACE/.test(text) ? ' ECA' : '') + (lvl ? ' A' + lvl : '');
      try { tibaCheck(v.cs, cmd); } catch (e) {}
      if (lvl) { sendCmd({ k: 'ac', cs: v.cs, c: 'A' + lvl }); sendCmd({ k: 'ann', cs: v.cs, f: 'cfl', v: lvl }); }
      setTimeout(() => { const a2 = view.ac.find((a) => a.cs === v.cs); if (a2 && a2.mode === 'GND') sendCmd({ k: 'ac', cs: v.cs, c: 'DEP' }); }, 45000 / Math.max(1, view.spd || 1));
      return null;
    },
    defaults: () => ({ time: clock(t()), time2: clock(t() + 300), request: '', intent: 'CONTINUING ON ROUTE', nature: 'ENGINE FAILURE', dep: '', limit: '', details: '' }),
    aircraft: () => list().map((a) => {
      let fix = ''; try { const rf = routeFixes(a.cs); fix = rf[rf.length - 1] || ''; } catch (e) {} fix = fix || a.xf || a.fix || ''; let route = ''; try { route = routeText(a.cs); } catch (e) {}
      let dep = ''; try { const r = rowOf(a.cs); dep = r ? String(r.od || '').split(/[-–]/)[0] : ''; } catch (e) {}
      let r = null; try { r = rowOf(a.cs); } catch (e) {}
      const gnd = a.mode === 'GND';
      const AD = { OEGT: 'GURIAT', OETR: 'TURAIF', OERR: 'ARAR', OERF: 'RAFHA', OEHL: 'HAIL', OESK: 'AL JOUF', OETB: 'TABUK' };
      return { cs: a.cs, type: a.type || '', sq: a.sq || '', lvl: gnd ? '10000 FEET' : lvl(a), adn: AD[a.ad] || a.ad || '', dest: r ? String(r.od).split(/[-–]/)[1] || '' : '', fix, time: eta(a, fix), route, pos: near(a), dep, limit: fix, request: 'CLIMB ' + lvl(a).replace(/\d+/, (n) => String(+n + 20).padStart(3, '0')) };
    }),
  };
})();
