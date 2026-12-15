// 053 Approach Control Procedural theory — built from the SACA APP Procedural Operating Manual v2.0.
import { PART_A } from './part-a.js';
import { PART_B } from './part-b.js';

// Spread the correct answer across positions: a fixed, deterministic rotation per question.
function spread(mods) {
  let k = 0;
  for (const m of mods) for (const l of m.lessons) for (const q of l.bank) {
    const n = q.o.length, target = (k++ * 7 + 1) % n, shift = (target - q.a + n) % n;
    const o = new Array(n);
    q.o.forEach((t, i) => { o[(i + shift) % n] = t; });
    q.o = o; q.a = target;
  }
  return mods;
}
export const MODULES = spread([...PART_A, ...PART_B]);
