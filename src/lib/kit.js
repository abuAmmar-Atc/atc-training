// Shared helpers for theory content (051–055): Arabic figure/key boxes, tables, sources, and an answer-position spreader.
import { KIT } from '../b051-content.js';
export const { NAVY, BLUE, SKY, OR, GR, OK, svg, fig, box, arrow, defs, key } = KIT;
export const RED = '#c8102e';
export const figA = (n, caption, s) => `<figure><div class="fig" dir="ltr">${s}</div><figcaption><b>الشكل ${n}.</b> ${caption}</figcaption></figure>`;
export const keyA = (items) => `<div class="keys"><b>النقاط الرئيسية</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
export const en = (t) => `<span class="en">${t}</span>`;
export const table = (head, rows) => `<table class="t"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
export const src = (t) => `<p class="small" style="color:#5b6b80">${t}</p>`;
// a simple flow: labelled boxes left→right with arrows
export const flow = (items, w = 680, h = 120, cols = [SKY]) => {
  const n = items.length, bw = Math.min(200, (w - 20 - (n - 1) * 30) / n);
  let s = defs();
  items.forEach((t, i) => { const x = 10 + i * (bw + 30); s += box(x, 25, bw, h - 50, t, cols[i % cols.length]); if (i < n - 1) s += arrow(x + bw, h / 2, x + bw + 30, h / 2, NAVY); });
  return svg(w, h, s, items.map((t) => t.split('|')[0]).join(' → '));
};
// Spread the correct answer across positions: a fixed, deterministic rotation per question.
export function spread(mods, seed = 1) {
  let k = 0;
  for (const m of mods) for (const l of m.lessons) for (const q of l.bank || []) {
    const n = q.o.length, target = (k++ * 7 + seed) % n, shift = (target - q.a + n) % n;
    const o = new Array(n); q.o.forEach((t, i) => { o[(i + shift) % n] = t; }); q.o = o; q.a = target;
  }
  return mods;
}
