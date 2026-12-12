/* SACA ACS – training log: kept on this device and sent to the Google Sheet when one is configured (config.js). */
const ACSLog = {
  KEY: "acs-log", QKEY: "acs-queue",
  read(k) { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch (e) { return []; } },
  write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  all() { return this.read(this.KEY); },
  configured() { const u = (window.ACS_CONFIG || {}).sheetUrl || ""; return /^https:\/\/script\.google(usercontent)?\.com\//.test(u) ? u : ""; },
  add(rec) {
    const slim = Object.assign({}, rec); delete slim.errList; // traffic snapshots go to the portal only, not to local storage
    const log = this.all(); log.push(Object.assign({ synced: false }, slim)); if (log.length > 500) log.shift(); this.write(this.KEY, log);
    const q = this.read(this.QKEY); q.push(slim); this.write(this.QKEY, q);
    // training portal record (who trained, exercise, with whom) and, at the end, the automatic assessment
    try {
      const ex = (rec.ex || "") + " · " + (rec.title || "");
      const body = rec.type === "result"
        ? { module: "ACS", exercise: ex, attach: true, partner: rec.pltName ? rec.pltName + (rec.pltId ? " (" + rec.pltId + ")" : "") : "Auto pilot", mode: "result",
            result: { score: rec.score, pass: rec.result === "PASS", errors: rec.errors, simTime: rec.simTime, detail: rec.detail || "",
              metrics: { deductions: { C1: rec.c1, C2: rec.c2, C3: rec.c3, C4: rec.c4, C5: rec.c5 }, result: rec.result, errors: rec.errList || null } } }
        : { module: "ACS", exercise: ex,
            partner: rec.as === "Pseudo-pilot" ? "Controller: " + (rec.ctlName || "") + (rec.ctlId ? " (" + rec.ctlId + ")" : "") : (rec.pltName ? rec.pltName + (rec.pltId ? " (" + rec.pltId + ")" : "") : ""),
            mode: rec.pltName === "Auto pilot" ? "solo (auto pilot)" : rec.as === "Pseudo-pilot" ? "pseudo-pilot" : "controller (pair)", notes: rec.instructor ? "Instructor: " + rec.instructor : "" };
      const js = JSON.stringify(body); fetch("/api/log", { method: "POST", headers: { "content-type": "application/json" }, body: js, keepalive: js.length < 60000 }).catch(() => {});
    } catch (e) {}
    this.flush();
  },
  async flush() {
    const url = this.configured(); if (!url || this._busy) return;
    this._busy = true;
    try {
      let q = this.read(this.QKEY);
      while (q.length) {
        const rec = q[0];
        try {
          await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(rec) });
        } catch (e) { break; }               // offline: try again later
        q.shift(); this.write(this.QKEY, q);
        const log = this.all(); const it = log.find(x => x.rid === rec.rid && x.type === rec.type); if (it) { it.synced = true; this.write(this.KEY, log); }
      }
    } finally { this._busy = false; }
  },
  pending() { return this.read(this.QKEY).length; }
};
window.addEventListener("online", () => ACSLog.flush());
