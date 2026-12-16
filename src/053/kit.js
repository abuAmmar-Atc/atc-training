// Shared helpers and figures for the 053 Approach Control Procedural theory (SACA APP Procedural Operating Manual v2.0).
import { KIT } from '../b051-content.js';
export const { NAVY, BLUE, SKY, OR, GR, OK, svg, fig, box, arrow, defs, key } = KIT;
export const RED = '#c8102e';
export const figA = (n, caption, s) => `<figure><div class="fig" dir="ltr">${s}</div><figcaption><b>الشكل ${n}.</b> ${caption}</figcaption></figure>`;
export const keyA = (items) => `<div class="keys"><b>النقاط الرئيسية</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
export const en = (t) => `<span class="en">${t}</span>`;
export const table = (head, rows) => `<table class="t"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
export const src = (t) => `<p class="small" style="color:#5b6b80">${t}</p>`;

// polar helper around SAX: bearing (deg), distance (NM), scale (px/NM)
const pol = (cx, cy, k) => (b, d) => [cx + d * k * Math.sin((b * Math.PI) / 180), cy - d * k * Math.cos((b * Math.PI) / 180)];
const r1 = (v) => Math.round(v * 10) / 10;
const sector = (P, b1, b2, d1, d2) => {
  const pts = []; for (let b = b1; b <= b2; b += 2) pts.push(P(b, d2)); for (let b = b2; b >= b1; b -= 2) pts.push(P(b, d1));
  return pts.map((p, i) => `${i ? 'L' : 'M'}${r1(p[0])},${r1(p[1])}`).join('') + 'Z';
};

// ---------- SACA TMA (schematic) ----------
const PT = pol(340, 240, 2.9);
const ENTRY = [['KUVUL', 356, 'B544', 'in'], ['DERBI', 38, '', 'out'], ['EGMAN', 58, 'G782', 'in'], ['ISLAM', 80, 'V40', 'both'], ['GINDI', 140, 'V31', 'both'],
  ['KASER', 181, 'G650', 'both'], ['DUNGU', 227, '', 'out'], ['OSAMA', 306, 'R775', 'in'], ['IKRAM', 321, '', 'out']];
export const F_TMA = svg(680, 470,
  `<circle cx="340" cy="240" r="${60 * 2.9}" fill="#f3f7fc" stroke="${BLUE}" stroke-width="2"/>` +
  `<circle cx="340" cy="240" r="${40 * 2.9}" fill="none" stroke="${BLUE}" stroke-dasharray="6 5"/>` +
  `<circle cx="340" cy="240" r="${10 * 2.9}" fill="#fff" stroke="${NAVY}" stroke-dasharray="3 3"/>` +
  `<path d="${sector(PT, 320, 360, 20, 40)}" fill="rgba(200,16,46,.12)" stroke="${RED}"/>` +
  `<path d="${sector(PT, 60, 70, 35, 50)}" fill="rgba(200,16,46,.22)" stroke="${RED}"/>` +
  ENTRY.map(([n, b, a, k]) => { const [x, y] = PT(b, 60), [x2, y2] = PT(b, 68), [ax, ay] = PT(b, 46);
    return `<line x1="340" y1="240" x2="${r1(x)}" y2="${r1(y)}" stroke="${GR}" stroke-dasharray="7 5"/><path d="M${r1(x)},${r1(y) - 6} l6,10 h-12 Z" fill="${k === 'out' ? OR : k === 'in' ? OK : BLUE}"/>` +
      `<text x="${r1(x2)}" y="${r1(y2) + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${n}</text>${a ? `<text x="${r1(ax)}" y="${r1(ay)}" font-size="9.5" fill="${GR}" text-anchor="middle">${a}</text>` : ''}`; }).join('') +
  (() => { const [x, y] = PT(338, 31); return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-size="10" fill="${RED}">OER600</text><text x="${r1(x)}" y="${r1(y) + 12}" text-anchor="middle" font-size="9.5" fill="${RED}">MSL–5000</text>`; })() +
  (() => { const [x, y] = PT(72, 47); return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-size="10" fill="${RED}">OEP601</text>`; })() +
  (() => { const [x, y] = PT(270, 50); return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${5 * 2.9}" fill="none" stroke="${GR}" stroke-dasharray="3 3"/><text x="${r1(x)}" y="${r1(y) + 26}" text-anchor="middle" font-size="10" fill="${GR}">OEOF ATZ</text>`; })() +
  `<rect x="560" y="325" width="110" height="46" rx="6" fill="#eef3fb" stroke="${BLUE}"/><text x="615" y="343" text-anchor="middle" font-size="11" font-weight="700" fill="${BLUE}">FALCON TMA</text><text x="615" y="359" text-anchor="middle" font-size="10" fill="${BLUE}">5000 ft – FL150</text>` +
  `<circle cx="340" cy="240" r="4" fill="${NAVY}"/><text x="348" y="255" font-size="11" font-weight="700" fill="${NAVY}">SAX</text>` +
  `<text x="10" y="14" font-size="11" fill="${NAVY}">TMA: 60 NM from SAX · 1000 ft–FL150 within 40 NM · 3500 ft–FL150 from 40 to 60 NM · CTR 10 NM, SFC–2000 ft</text>` +
  `<text x="10" y="464" font-size="10.5" fill="${GR}">Green: arrival entry points · orange: exit points · blue: both. Schematic, not to scale.</text>`,
  'SACA TMA: entry and exit points on SAX radials');

// ---------- approach from SAX (34C/34L) ----------
const PA = pol(250, 70, 17);
export const F_APPR = svg(680, 340, defs() +
  (() => { const out10 = PA(160, 10); const pt1 = [out10[0] + 55 * Math.sin(115 * Math.PI / 180), out10[1] - 55 * Math.cos(115 * Math.PI / 180)];
    return `<path d="M250,70 L${r1(out10[0])},${r1(out10[1])}" stroke="${NAVY}" stroke-width="2.5" marker-end="url(#ah)"/>` +
      `<path d="M${r1(out10[0])},${r1(out10[1])} L${r1(pt1[0])},${r1(pt1[1])} q40,20 -10,46" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/>` +
      `<path d="M${r1(pt1[0]) - 10},${r1(pt1[1]) + 46} L${r1(out10[0]) - 40},${r1(out10[1]) + 20} L236,80" fill="none" stroke="${OK}" stroke-width="2.5" marker-end="url(#ah)"/>` +
      `<text x="${r1(out10[0]) + 10}" y="${r1(out10[1]) - 8}" font-size="11" fill="${NAVY}">10 DME: procedure turn 115° → 295°</text>` +
      `<text x="${r1(out10[0]) - 120}" y="${r1(out10[1]) + 50}" font-size="11" fill="${OK}">inbound 338° on the localizer</text>`; })() +
  `<line x1="236" y1="80" x2="226" y2="20" stroke="${GR}" stroke-dasharray="4 4"/><text x="150" y="16" font-size="11" fill="${GR}">missed approach 34C: R-338 to SENAN (12 DME), 3000 ft</text>` +
  `<circle cx="250" cy="70" r="5" fill="${NAVY}"/><text x="262" y="66" font-size="12" font-weight="700" fill="${NAVY}">SAX (IAF) — leaving 5000 ft</text>` +
  `<text x="300" y="130" font-size="11" fill="${NAVY}">outbound R-160: maintain 5000 until established,</text><text x="300" y="145" font-size="11" fill="${NAVY}">then 3000 until the procedure turn</text>` +
  `<text x="10" y="314" font-size="11" fill="${GR}">About 8 minutes from overhead SAX to landing — the landing rate.</text><text x="10" y="330" font-size="11" fill="${GR}">Southerly: outbound R-340, turn 025° → 205°, inbound 158°, missed approach to TAVNI.</text>`,
  'Instrument approach from SAX for runways 34C/34L');

// ---------- SAX hold and holding separation ----------
export const F_HOLD = svg(680, 300, defs() +
  `<circle cx="340" cy="150" r="${15 * 7}" fill="rgba(29,78,137,.06)" stroke="${BLUE}" stroke-dasharray="5 4"/>` +
  `<text x="340" y="${150 + 15 * 7 + 14}" text-anchor="middle" font-size="11" fill="${BLUE}">holding area 15 DME</text>` +
  `<path d="M340,150 L340,110 a10,10 0 0 0 -20,0 L320,150 a10,10 0 0 0 20,0" fill="none" stroke="${OR}" stroke-width="2.5"/>` +
  `<text x="350" y="100" font-size="11" fill="${OR}">inbound R-360 (track 180°), right turns, 1 min</text><text x="350" y="115" font-size="11" fill="${OR}">≤220 kt · 5000–13000 ft</text>` +
  `<circle cx="340" cy="150" r="4" fill="${NAVY}"/><text x="348" y="164" font-size="11" font-weight="700" fill="${NAVY}">SAX</text>` +
  `<line x1="40" y1="150" x2="180" y2="150" stroke="${NAVY}" stroke-width="2" marker-end="url(#ah)"/><text x="40" y="140" font-size="11" fill="${NAVY}">towards the hold: 20 DME or more</text>` +
  `<line x1="530" y1="230" x2="640" y2="260" stroke="${NAVY}" stroke-width="2" marker-end="url(#ah)"/><text x="470" y="282" font-size="11" fill="${NAVY}">away from the hold: 10 DME or more</text>` +
  `<text x="10" y="20" font-size="12" font-weight="600" fill="${NAVY}">Holding separation (manual 4.5.2): aircraft holding over SAX vs aircraft established on track</text>`,
  'The SAX hold and holding separation');

// ---------- geographical separation ----------
const PG = pol(120, 250, 5);
export const F_GEO = svg(680, 280, defs() +
  (() => { const a = PG(20, 45), b = PG(50, 45), a1 = PG(20, 21), b1 = PG(50, 21);
    return `<line x1="120" y1="250" x2="${r1(a[0])}" y2="${r1(a[1])}" stroke="${NAVY}" stroke-width="2"/><line x1="120" y1="250" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${NAVY}" stroke-width="2"/>` +
      `<circle cx="${r1(a1[0])}" cy="${r1(a1[1])}" r="5" fill="${OR}"/><circle cx="${r1(b1[0])}" cy="${r1(b1[1])}" r="5" fill="${OR}"/>` +
      `<path d="M120,250 m0,-${21 * 5} a${21 * 5},${21 * 5} 0 0 1 ${r1(b1[0] - 120)},${r1(b1[1] - 250 + 21 * 5)}" fill="none" stroke="${OR}" stroke-dasharray="4 4"/>` +
      `<text x="140" y="200" font-size="11" fill="${OR}">30° → both 21 DME or more</text>`; })() +
  `<circle cx="120" cy="250" r="4" fill="${NAVY}"/><text x="128" y="268" font-size="11" font-weight="700" fill="${NAVY}">SAX</text>` +
  `<g transform="translate(380 30)">${table2()}</g>`,
  'Geographical track separation on SAX radials');
function table2() {
  const rows = [['15°', '40'], ['20°', '30'], ['25°', '25'], ['30°', '21'], ['35°', '18'], ['40°', '16'], ['45°–135°', '15']];
  return `<rect x="0" y="0" width="260" height="${26 + rows.length * 26}" rx="6" fill="#fff" stroke="${GR}"/>` +
    `<text x="20" y="18" font-weight="700" font-size="12" fill="${NAVY}">Angle between tracks</text><text x="180" y="18" font-weight="700" font-size="12" fill="${NAVY}">DME</text>` +
    rows.map(([a, d], i) => `<text x="20" y="${44 + i * 26}" font-size="12" fill="${NAVY}">${a}</text><text x="180" y="${44 + i * 26}" font-size="12" font-weight="700" fill="${OR}">${d}</text>`).join('');
}

// ---------- SID Charlie ----------
const PS = pol(340, 200, 5);
export const F_SID = svg(680, 390, defs() +
  `<circle cx="340" cy="200" r="${15 * 5}" fill="none" stroke="${BLUE}" stroke-dasharray="5 4"/><circle cx="340" cy="200" r="${25 * 5}" fill="none" stroke="${BLUE}" stroke-dasharray="2 6"/>` +
  (() => { const p = PS(306, 15); return `<line x1="340" y1="200" x2="${r1(p[0])}" y2="${r1(p[1])}" stroke="${OR}" stroke-width="3"/><text x="${r1(p[0]) - 130}" y="${r1(p[1]) + 34}" font-size="11" fill="${OR}">climb on R-306 to 4000</text>`; })() +
  [['DUNGU', 227], ['DERBI', 38], ['ISLAM', 80], ['IKRAM', 321], ['GINDI', 140], ['KASER', 181]].map(([n, b]) => {
    const r = n === 'GINDI' || n === 'KASER' ? 25 : 15, p = PS(b, r), q = PS(b, 32);
    return `<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" stroke="${NAVY}" stroke-width="2" marker-end="url(#ah)"/><text x="${r1(q[0])}" y="${r1(q[1]) + (b > 90 && b < 270 ? 14 : -6)}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${n} 1C</text>`; }).join('') +
  `<circle cx="340" cy="200" r="4" fill="${NAVY}"/><text x="348" y="215" font-size="11" font-weight="700" fill="${NAVY}">SAX</text>` +
  `<text x="10" y="20" font-size="11" fill="${NAVY}">SID Charlie (34L/34C): R-306 to 4000 ft, then the 15 DME arc to the outbound radial.</text>` +
  `<text x="10" y="36" font-size="11" fill="${NAVY}">GINDI 1C and KASER 1C: arc to R-227, out to 25 DME, then the 25 DME arc. SID Delta (16R/16C) starts on R-157.</text>`,
  'SID Charlie from runways 34L and 34C');

// ---------- active board ----------
export const F_BOARD = svg(680, 260,
  [['FAD218', 'ARR · next to land', '#fdecea', RED, 30], ['SVA1033', 'ARR · 1st to land', '#fdecea', RED, 70]].map(([c, t, f, s, y]) => `<rect x="160" y="${y}" width="360" height="32" rx="4" fill="${f}" stroke="${s}"/><rect x="160" y="${y}" width="10" height="32" fill="${s}"/><text x="182" y="${y + 21}" font-weight="700" fill="${NAVY}">${c}</text><text x="300" y="${y + 21}" font-size="12" fill="${NAVY}">${t}</text>`).join('') +
  `<rect x="140" y="112" width="400" height="16" fill="#3a3f46"/><text x="340" y="124" text-anchor="middle" font-size="11" fill="#fff">RUNWAY SPACER</text>` +
  [['NAS231', 'DEP · first to depart', 138], ['SVA1503', 'DEP · CFR (second release request)', 178]].map(([c, t, y]) => `<rect x="160" y="${y}" width="360" height="32" rx="4" fill="#e8f0fa" stroke="${BLUE}"/><rect x="160" y="${y}" width="10" height="32" fill="${BLUE}"/><text x="182" y="${y + 21}" font-weight="700" fill="${NAVY}">${c}</text><text x="300" y="${y + 21}" font-size="12" fill="${NAVY}">${t}</text>`).join('') +
  `<text x="10" y="248" font-size="11" fill="${GR}">Red holders: arrivals (above the spacer, first to land nearest). Blue: departures (below, first to go nearest). Black: other traffic.</text>`,
  'The active flight progress board');
