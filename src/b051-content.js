// 051 — Basic (foundation) ATC training: lessons, figures and question banks.
// This file stays on the server: the worker sends lessons and questions WITHOUT the answers,
// grades every attempt itself, and only then returns the correct answers and explanations.
// Question format: { id, q, o: [options], a: index of the correct option, why: explanation }

const NAVY = '#0b2545', BLUE = '#1d4e89', SKY = '#e8f0fa', OR = '#ff6a13', GR = '#5b6b80', OK = '#1f7a4d';
const svg = (w, h, inner, label) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial,sans-serif" font-size="13">${inner}</svg>`;
const fig = (n, caption, s) => `<figure><div class="fig">${s}</div><figcaption><b>Figure ${n}.</b> ${caption}</figcaption></figure>`;
const box = (x, y, w, h, t, fill = SKY, col = NAVY, fs = 13) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${col}" stroke-width="1.5"/>` +
  t.split('|').map((line, i, a) => `<text x="${x + w / 2}" y="${y + h / 2 + (i - (a.length - 1) / 2) * (fs + 3) + fs / 3}" text-anchor="middle" fill="${col}" font-size="${fs}"${i === 0 ? ' font-weight="600"' : ''}>${line}</text>`).join('');
const arrow = (x1, y1, x2, y2, col = GR) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2" marker-end="url(#ah)"/>`;
const defs = (col = GR) => `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker></defs>`;
const plane = (x, y, rot, col = BLUE) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0,-14 L3,-4 L14,2 L14,5 L3,2 L2,10 L6,13 L6,15 L0,13 L-6,15 L-6,13 L-2,10 L-3,2 L-14,5 L-14,2 L-3,-4 Z" fill="${col}"/></g>`;
const key = (items) => `<div class="keys"><b>Key points</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;

// ---------------- figures ----------------
const F_ICAO = svg(640, 300, defs() +
  box(220, 10, 200, 46, 'Chicago Convention|1944 · 96 Articles', '#fff') + arrow(320, 56, 320, 80) +
  box(170, 82, 300, 50, 'ICAO (Montréal)|Assembly · Council · Air Navigation Commission') +
  arrow(260, 132, 150, 168) + arrow(380, 132, 490, 168) +
  box(20, 170, 260, 56, 'SARPs = Annexes 1–19|Standards + Recommended Practices') +
  box(360, 170, 260, 56, 'PANS (Procedures)|e.g. Doc 4444 PANS-ATM') +
  arrow(150, 226, 290, 252) + arrow(490, 226, 350, 252) +
  box(170, 252, 300, 42, 'Each State (KSA: GACA)|national regulations + published differences', '#fff3e9', OR),
  'Chicago Convention to ICAO to SARPs and PANS to national regulations');

const F_AIRSPACE = svg(660, 330,
  `<rect x="0" y="0" width="660" height="330" fill="#f7faff"/>` +
  `<rect x="20" y="20" width="620" height="270" fill="none" stroke="${GR}" stroke-dasharray="6 5"/>` +
  `<text x="30" y="38" fill="${GR}" font-weight="600">FIR — Flight Information Region (FIS + alerting everywhere inside)</text>` +
  `<rect x="60" y="62" width="540" height="58" fill="#dfe9f8" stroke="${BLUE}"/><text x="330" y="96" text-anchor="middle" fill="${NAVY}" font-weight="600">CTA / Airways — controlled airspace (e.g. Class A above a set level)</text>` +
  `<path d="M150,250 L150,170 L230,170 L230,140 L430,140 L430,170 L510,170 L510,250" fill="#cfe0f6" stroke="${BLUE}"/>` +
  `<text x="330" y="162" text-anchor="middle" fill="${NAVY}" font-weight="600">TMA</text><text x="205" y="195" text-anchor="middle" fill="${NAVY}" font-size="11">stepped base</text>` +
  `<rect x="260" y="185" width="140" height="105" fill="#b9d2f2" stroke="${NAVY}"/><text x="330" y="208" text-anchor="middle" fill="${NAVY}" font-weight="600">CTR</text><text x="330" y="224" text-anchor="middle" fill="${NAVY}" font-size="11">surface → upper limit</text>` +
  `<rect x="300" y="250" width="60" height="40" fill="#fff3e9" stroke="${OR}"/><text x="330" y="274" text-anchor="middle" fill="${OR}" font-size="11" font-weight="600">ATZ</text>` +
  `<text x="32" y="210" fill="${GR}" font-size="12">Uncontrolled</text><text x="32" y="226" fill="${GR}" font-size="12">(e.g. Class G)</text>` +
  `<text x="522" y="210" fill="${GR}" font-size="12">Uncontrolled</text>` +
  `<line x1="20" y1="290" x2="640" y2="290" stroke="${NAVY}" stroke-width="3"/><text x="330" y="312" text-anchor="middle" fill="${NAVY}">Ground (aerodrome in the middle)</text>`,
  'Cross-section of airspace: FIR, CTA, TMA, CTR and ATZ');

const F_ROW = svg(660, 230, defs(OR) +
  `<text x="110" y="22" text-anchor="middle" font-weight="600" fill="${NAVY}">Head-on</text>` +
  plane(70, 120, 90) + plane(150, 120, -90, NAVY) +
  `<path d="M85,128 q20,35 40,50" fill="none" stroke="${OR}" stroke-width="2" marker-end="url(#ah)"/><path d="M135,112 q-20,-35 -40,-50" fill="none" stroke="${OR}" stroke-width="2" marker-end="url(#ah)"/>` +
  `<text x="110" y="215" text-anchor="middle" font-size="12" fill="${GR}">Both turn RIGHT</text>` +
  `<text x="330" y="22" text-anchor="middle" font-weight="600" fill="${NAVY}">Converging</text>` +
  plane(290, 120, 90) + plane(360, 180, 0, NAVY) +
  `<text x="290" y="150" text-anchor="middle" font-size="11" fill="${BLUE}">A</text><text x="380" y="190" font-size="11" fill="${NAVY}">B</text>` +
  `<path d="M302,130 q25,40 10,75" fill="none" stroke="${OR}" stroke-width="2" marker-end="url(#ah)"/>` +
  `<text x="330" y="215" text-anchor="middle" font-size="12" fill="${GR}">B is on A’s right: A gives way</text>` +
  `<text x="550" y="22" text-anchor="middle" font-weight="600" fill="${NAVY}">Overtaking</text>` +
  plane(550, 170, 0, NAVY) + plane(550, 90, 0) +
  `<text x="566" y="96" font-size="11" fill="${BLUE}">slower</text><text x="566" y="180" font-size="11" fill="${NAVY}">faster</text>` +
  `<path d="M560,160 q30,-20 30,-55" fill="none" stroke="${OR}" stroke-width="2" marker-end="url(#ah)"/>` +
  `<text x="550" y="215" text-anchor="middle" font-size="12" fill="${GR}">Overtaker turns RIGHT</text>`,
  'Right-of-way rules: head-on, converging and overtaking');

const F_SEMI = svg(640, 280,
  `<circle cx="160" cy="140" r="110" fill="${SKY}" stroke="${NAVY}" stroke-width="2"/>` +
  `<path d="M160,30 A110,110 0 0 1 160,250 Z" fill="#dfe9f8"/><path d="M160,30 A110,110 0 0 0 160,250 Z" fill="#fff3e9"/>` +
  `<line x1="160" y1="22" x2="160" y2="258" stroke="${NAVY}" stroke-width="2"/>` +
  `<text x="160" y="16" text-anchor="middle" font-weight="600" fill="${NAVY}">000°</text><text x="160" y="276" text-anchor="middle" font-weight="600" fill="${NAVY}">180°</text>` +
  `<text x="215" y="135" text-anchor="middle" font-weight="700" fill="${BLUE}">000–179°</text><text x="215" y="155" text-anchor="middle" fill="${BLUE}">ODD</text>` +
  `<text x="105" y="135" text-anchor="middle" font-weight="700" fill="${OR}">180–359°</text><text x="105" y="155" text-anchor="middle" fill="${OR}">EVEN</text>` +
  `<text x="300" y="50" font-weight="600" fill="${NAVY}">Magnetic track 000°–179° (eastbound)</text>` +
  `<text x="300" y="72" fill="${BLUE}">IFR: FL 10, 30, 50 … 270, 290, 310 … 410</text>` +
  `<text x="300" y="92" fill="${BLUE}">VFR: FL 35, 55, 75 … (odd + 500 ft)</text>` +
  `<text x="300" y="150" font-weight="600" fill="${NAVY}">Magnetic track 180°–359° (westbound)</text>` +
  `<text x="300" y="172" fill="${OR}">IFR: FL 20, 40, 60 … 280, 300, 320 … 400</text>` +
  `<text x="300" y="192" fill="${OR}">VFR: FL 45, 65, 85 … (even + 500 ft)</text>` +
  `<text x="300" y="240" fill="${GR}" font-size="12">Between FL290 and FL410 (RVSM) levels are 1 000 ft apart.</text>`,
  'Semicircular cruising levels by magnetic track');

const F_PHASES = svg(680, 250, defs() +
  `<path d="M40,200 C90,200 120,80 200,70 L480,70 C560,80 590,200 640,200" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="2 0"/>` +
  plane(340, 70, 90) +
  `<line x1="20" y1="200" x2="660" y2="200" stroke="${NAVY}" stroke-width="3"/>` +
  `<rect x="20" y="205" width="80" height="34" rx="6" fill="#fff3e9" stroke="${OR}"/><text x="60" y="227" text-anchor="middle" fill="${OR}" font-weight="600">TWR</text>` +
  `<rect x="580" y="205" width="80" height="34" rx="6" fill="#fff3e9" stroke="${OR}"/><text x="620" y="227" text-anchor="middle" fill="${OR}" font-weight="600">TWR</text>` +
  `<rect x="105" y="110" width="80" height="34" rx="6" fill="${SKY}" stroke="${BLUE}"/><text x="145" y="132" text-anchor="middle" fill="${BLUE}" font-weight="600">APP</text>` +
  `<rect x="495" y="110" width="80" height="34" rx="6" fill="${SKY}" stroke="${BLUE}"/><text x="535" y="132" text-anchor="middle" fill="${BLUE}" font-weight="600">APP</text>` +
  `<rect x="270" y="20" width="140" height="34" rx="6" fill="#dfe9f8" stroke="${NAVY}"/><text x="340" y="42" text-anchor="middle" fill="${NAVY}" font-weight="600">ACC (area)</text>` +
  `<text x="200" y="100" font-size="11" fill="${GR}">climb</text><text x="440" y="100" font-size="11" fill="${GR}">descent</text><text x="300" y="95" font-size="11" fill="${GR}">cruise</text>`,
  'Which ATC unit controls each phase of flight');

const F_STRIP = svg(660, 150,
  `<rect x="10" y="20" width="640" height="90" fill="#fffbe6" stroke="${NAVY}" stroke-width="1.5"/>` +
  `<line x1="190" y1="20" x2="190" y2="110" stroke="${NAVY}"/><line x1="300" y1="20" x2="300" y2="110" stroke="${NAVY}"/><line x1="420" y1="20" x2="420" y2="110" stroke="${NAVY}"/>` +
  `<text x="24" y="52" font-size="20" font-weight="700" fill="${NAVY}">SVA1021</text><text x="24" y="76" fill="${NAVY}">A320 / M</text><text x="24" y="98" fill="${GR}" font-size="12">SSR 4521</text>` +
  `<text x="204" y="52" font-size="18" font-weight="700" fill="${BLUE}">FL350</text><text x="204" y="76" fill="${GR}" font-size="12">RFL 350</text><text x="204" y="98" fill="${GR}" font-size="12">TAS 450</text>` +
  `<text x="314" y="52" font-weight="600" fill="${NAVY}">OERK</text><text x="314" y="76" fill="${NAVY}">→ OEJN</text><text x="314" y="98" fill="${GR}" font-size="12">EOBT 1200</text>` +
  `<text x="434" y="52" fill="${NAVY}">Route: as filed (Item 15)</text><text x="434" y="76" fill="${GR}" font-size="12">Est. next fix: 1236</text><text x="434" y="98" fill="${GR}" font-size="12">Item 18: PBN/A1B1</text>` +
  `<text x="24" y="138" fill="${GR}" font-size="12">Item 7 · Item 9 · code</text><text x="204" y="138" fill="${GR}" font-size="12">level (Item 15)</text><text x="314" y="138" fill="${GR}" font-size="12">Items 13 / 16</text><text x="434" y="138" fill="${GR}" font-size="12">Items 15 / 18</text>`,
  'A simplified flight progress strip built from the flight plan (example data)');

const F_VERT = svg(640, 260,
  `<line x1="140" y1="20" x2="140" y2="245" stroke="${NAVY}" stroke-width="2"/>` +
  [['FL430', 25], ['FL410', 55], ['FL390', 85], ['FL300', 130], ['FL290', 155], ['FL280', 190], ['FL270', 215], ['FL260', 240]]
    .map(([t, y]) => `<line x1="132" y1="${y}" x2="148" y2="${y}" stroke="${NAVY}"/><text x="124" y="${y + 4}" text-anchor="end" fill="${NAVY}">${t}</text>`).join('') +
  `<rect x="160" y="10" width="460" height="55" rx="6" fill="#fff3e9"/><text x="175" y="35" font-weight="600" fill="${OR}">Above FL410: 2 000 ft</text><text x="175" y="54" font-size="12" fill="${GR}">(also 2 000 ft for non-RVSM aircraft inside FL290–FL410)</text>` +
  `<rect x="160" y="75" width="460" height="90" rx="6" fill="#dfe9f8"/><text x="175" y="105" font-weight="600" fill="${BLUE}">FL290 – FL410 (RVSM): 1 000 ft</text><text x="175" y="125" font-size="12" fill="${GR}">only between RVSM-approved aircraft</text>` +
  `<rect x="160" y="175" width="460" height="75" rx="6" fill="${SKY}"/><text x="175" y="205" font-weight="600" fill="${NAVY}">Below FL290: 1 000 ft</text>`,
  'Vertical separation minima');

const F_WAKE = svg(660, 170, defs() +
  `<line x1="20" y1="90" x2="640" y2="90" stroke="${GR}" stroke-dasharray="4 6"/>` +
  plane(520, 90, -90, NAVY) + `<text x="520" y="125" text-anchor="middle" font-weight="600" fill="${NAVY}">HEAVY (leader)</text>` +
  `<path d="M505,80 q-60,-30 -120,-5 M505,100 q-60,30 -120,5" fill="none" stroke="${OR}" stroke-width="2" stroke-dasharray="5 4"/>` +
  plane(150, 90, -90) + `<text x="150" y="125" text-anchor="middle" font-weight="600" fill="${BLUE}">LIGHT (follower)</text>` +
  `<line x1="170" y1="55" x2="500" y2="55" stroke="${BLUE}" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="335" y="47" text-anchor="middle" font-weight="700" fill="${BLUE}">6 NM</text>` +
  `<text x="330" y="160" text-anchor="middle" font-size="12" fill="${GR}">Wake vortices sink and drift behind the leader; the lighter the follower, the more distance it needs.</text>`,
  'Wake turbulence radar spacing example: LIGHT behind HEAVY');

const F_ISA = svg(640, 300,
  `<line x1="80" y1="260" x2="600" y2="260" stroke="${NAVY}" stroke-width="2"/><line x1="80" y1="20" x2="80" y2="260" stroke="${NAVY}" stroke-width="2"/>` +
  `<text x="340" y="292" text-anchor="middle" fill="${GR}">Temperature °C</text><text x="20" y="140" fill="${GR}" transform="rotate(-90 20 140)" text-anchor="middle">Altitude (ft)</text>` +
  [[-60, 120], [-40, 225], [-20, 330], [0, 435], [20, 540]].map(([t, x]) => `<line x1="${x}" y1="260" x2="${x}" y2="266" stroke="${NAVY}"/><text x="${x}" y="280" text-anchor="middle" font-size="11" fill="${GR}">${t}</text>`).join('') +
  [[0, 260], [10000, 200], [20000, 140], [30000, 80], [40000, 20]].map(([a, y]) => `<text x="74" y="${y + 4}" text-anchor="end" font-size="11" fill="${GR}">${a.toLocaleString('en')}</text>`).join('') +
  `<polyline points="514,260 146,43 146,20" fill="none" stroke="${OR}" stroke-width="3"/>` +
  `<line x1="80" y1="43" x2="600" y2="43" stroke="${GR}" stroke-dasharray="5 5"/><text x="300" y="38" fill="${NAVY}" font-weight="600">Tropopause ≈ 36 090 ft (11 km), −56.5 °C</text>` +
  `<circle cx="514" cy="260" r="5" fill="${OR}"/><text x="505" y="248" text-anchor="end" fill="${NAVY}" font-weight="600">MSL: 15 °C, 1013.25 hPa</text>` +
  `<text x="350" y="150" fill="${BLUE}" font-weight="600">−1.98 °C per 1 000 ft</text>`,
  'The ICAO Standard Atmosphere (ISA) temperature profile');

const F_ALT = svg(660, 280,
  `<rect x="0" y="200" width="660" height="80" fill="#cfe0f6"/><text x="20" y="194" fill="${BLUE}" font-weight="600">Mean sea level (MSL)</text>` +
  `<path d="M380,200 L420,150 L660,150 L660,200 Z" fill="#c9b79c"/><text x="585" y="172" text-anchor="middle" font-size="12">Aerodrome</text><text x="585" y="188" text-anchor="middle" font-size="11">elev. 2 000 ft</text>` +
  `<line x1="0" y1="240" x2="660" y2="240" stroke="${OR}" stroke-width="2" stroke-dasharray="7 5"/><text x="20" y="262" fill="${OR}" font-weight="600">1013.25 hPa level — the datum for flight levels (here below MSL because QNH is above 1013)</text>` +
  plane(470, 50, 90, NAVY) +
  `<line x1="440" y1="62" x2="440" y2="150" stroke="${OK}" stroke-width="2.5"/><text x="432" y="110" text-anchor="end" fill="${OK}" font-weight="600">QFE → height above aerodrome</text>` +
  `<line x1="470" y1="64" x2="470" y2="200" stroke="${BLUE}" stroke-width="2.5"/><text x="300" y="140" text-anchor="end" fill="${BLUE}" font-weight="600">QNH → altitude above MSL</text><line x1="305" y1="136" x2="466" y2="136" stroke="${BLUE}" stroke-dasharray="2 3"/>` +
  `<line x1="500" y1="62" x2="500" y2="240" stroke="${OR}" stroke-width="2.5"/><text x="508" y="100" fill="${OR}" font-weight="600">1013.25 → flight level</text>`,
  'QNH, QFE and the standard setting');

const F_CB = svg(660, 250, defs('#7a8aa0') +
  [['Cumulus', 110, 'updrafts only'], ['Mature', 330, 'up + downdrafts, heavy rain,|hail, lightning, gust front'], ['Dissipating', 550, 'downdrafts dominate']]
    .map(([t, x, s]) => `<text x="${x}" y="22" text-anchor="middle" font-weight="600" fill="${NAVY}">${t}</text>` +
      s.split('|').map((l, i) => `<text x="${x}" y="${232 + i * 14}" text-anchor="middle" font-size="11" fill="${GR}">${l}</text>`).join('')).join('') +
  `<path d="M60,190 q-10,-40 20,-50 q0,-40 35,-35 q20,-25 40,5 q30,0 25,40 q15,15 -5,40 Z" fill="#e6ebf3" stroke="#7a8aa0"/>` +
  arrow(110, 185, 110, 120, BLUE) +
  `<path d="M250,190 q-15,-50 20,-60 q-5,-60 40,-70 q30,-15 60,10 q40,0 40,50 q30,20 5,70 Z" fill="#cfd7e3" stroke="#7a8aa0"/><path d="M240,45 L420,45 L400,60 L260,60 Z" fill="#cfd7e3" stroke="#7a8aa0"/>` +
  arrow(300, 185, 300, 80, BLUE) + arrow(360, 90, 360, 205, OR) +
  `<path d="M360,205 q30,5 60,5 M360,205 q-30,5 -60,5" stroke="${OR}" stroke-width="2" fill="none" marker-end="url(#ah)"/>` +
  `<path d="M500,190 q-10,-30 20,-35 q0,-30 30,-28 q30,-10 40,15 q25,10 10,48 Z" fill="#eef1f6" stroke="#7a8aa0" stroke-dasharray="4 3"/>` +
  arrow(550, 140, 550, 205, OR) +
  `<line x1="20" y1="210" x2="640" y2="210" stroke="${NAVY}" stroke-width="2"/>`,
  'Life cycle of a thunderstorm cell (cumulonimbus)');

const F_MICRO = svg(660, 220, defs(OR) +
  `<line x1="20" y1="190" x2="640" y2="190" stroke="${NAVY}" stroke-width="3"/><rect x="520" y="186" width="120" height="8" fill="${NAVY}"/><text x="580" y="210" text-anchor="middle" fill="${NAVY}" font-size="12">runway</text>` +
  `<path d="M60,40 L600,175" stroke="${GR}" stroke-dasharray="6 5"/><text x="40" y="66" fill="${GR}" font-size="12">intended glide path</text>` +
  `<path d="M60,40 C180,25 260,70 330,120 C400,170 470,175 600,186" stroke="${BLUE}" stroke-width="3" fill="none"/>` +
  arrow(330, 20, 330, 170) + arrow(320, 180, 200, 180) + arrow(340, 180, 460, 180) +
  `<text x="230" y="22" fill="${OK}" font-weight="600" font-size="12">1 headwind: aircraft floats above path</text>` +
  `<text x="345" y="80" fill="${OR}" font-weight="600" font-size="12">2 downdraft</text>` +
  `<text x="440" y="105" fill="#b42318" font-weight="600" font-size="12">3 tailwind: speed and height lost</text>`,
  'Microburst on final approach');

const F_METAR = svg(680, 200,
  `<rect x="10" y="60" width="660" height="44" rx="8" fill="${NAVY}"/>` +
  `<text x="340" y="89" text-anchor="middle" fill="#fff" font-family="ui-monospace,Menlo,monospace" font-size="17" xml:space="preserve">METAR OERK 151200Z 33012KT 9999 FEW040 24/05 Q1018 NOSIG</text>` +
  [['station', 105, 'top'], ['day+time UTC', 185, 'bottom'], ['wind (true) / kt', 272, 'top'], ['visibility', 345, 'bottom'], ['cloud', 412, 'top'], ['temp/dew pt', 480, 'bottom'], ['QNH hPa', 545, 'top'], ['trend', 618, 'bottom']]
    .map(([t, x, pos]) => pos === 'top'
      ? `<line x1="${x}" y1="58" x2="${x}" y2="36" stroke="${OR}" stroke-width="2"/><text x="${x}" y="28" text-anchor="middle" fill="${OR}" font-size="12" font-weight="600">${t}</text>`
      : `<line x1="${x}" y1="106" x2="${x}" y2="130" stroke="${OR}" stroke-width="2"/><text x="${x}" y="146" text-anchor="middle" fill="${OR}" font-size="12" font-weight="600">${t}</text>`).join('') +
  `<text x="340" y="185" text-anchor="middle" fill="${GR}" font-size="12">Example: wind 330° true 12 kt · 10 km or more · 1–2 oktas at 4 000 ft · 24 °C / 5 °C · QNH 1018 · no significant change</text>`,
  'A METAR decoded');

// ---------------- modules ----------------
export const PASS = 0.8;      // pass mark for every quiz and module test
export const QUIZ_N = 5;      // questions drawn per lesson quiz
export const FINAL_N = 10;    // questions drawn per module test

export const MODULES = [
  // ======================= MODULE 1 =======================
  {
    id: 'M1', title: 'Aviation Law', ar: 'قانون الطيران', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'ICAO and the Chicago Convention', min: 15,
        objectives: ['Describe the purpose of the Chicago Convention and ICAO', 'Distinguish a Standard, a Recommended Practice and PANS', 'Name the Annexes most used by an air traffic controller'],
        body: `
<h3>Why international air law?</h3>
<p>An aircraft can cross several countries in one flight. If each State used different rules, signals and phraseology, flying would be unsafe. In <b>1944</b> States met in Chicago and signed the <b>Convention on International Civil Aviation</b> (the <b>Chicago Convention</b>, 96 Articles). It created the <b>International Civil Aviation Organization (ICAO)</b>, a UN specialised agency based in <b>Montréal</b>.</p>
<p>The Convention states that every State has complete and exclusive sovereignty over the airspace above its territory. ICAO's task is to make rules that every Member State applies in the same way.</p>
${fig('1.1', 'From the Convention to the rules you apply at your position.', F_ICAO)}
<h3>SARPs and PANS</h3>
<ul>
<li><b>Standard</b> — a rule whose uniform application is <i>necessary</i> for safety or regularity. States <b>shall</b> comply. If a State cannot, it must <b>notify ICAO of the difference</b> (Article 38).</li>
<li><b>Recommended Practice</b> — application is <i>desirable</i>. States <b>should</b> comply.</li>
<li><b>PANS</b> (Procedures for Air Navigation Services) — detailed procedures, published as ICAO Documents. For ATC the key one is <b>Doc 4444 PANS-ATM</b>. Aircraft operations procedures are in Doc 8168 PANS-OPS.</li>
</ul>
<p>Standards and Recommended Practices together are called <b>SARPs</b> and are published in the <b>19 Annexes</b> to the Convention.</p>
<h3>Annexes you will meet most</h3>
<table class="t"><tr><th>Annex</th><th>Subject</th><th>Why it matters to ATC</th></tr>
<tr><td>1</td><td>Personnel Licensing</td><td>Your ATC licence and ratings</td></tr>
<tr><td>2</td><td>Rules of the Air</td><td>VFR, IFR, right of way</td></tr>
<tr><td>3</td><td>Meteorological Service</td><td>METAR, TAF, SIGMET</td></tr>
<tr><td>10</td><td>Aeronautical Telecommunications</td><td>Radio procedures, SSR, navaids</td></tr>
<tr><td>11</td><td>Air Traffic Services</td><td>Airspace classes, ATS objectives</td></tr>
<tr><td>14</td><td>Aerodromes</td><td>Runways, markings, lights</td></tr>
<tr><td>15</td><td>Aeronautical Information Services</td><td>AIP, NOTAM</td></tr>
<tr><td>19</td><td>Safety Management</td><td>SMS and safety reporting</td></tr></table>
<h3>In the Kingdom</h3>
<p>The <b>General Authority of Civil Aviation (GACA)</b> turns ICAO SARPs into national regulations and publishes any differences in the Saudi AIP. Your unit procedures (operating manuals, letters of agreement) must agree with both.</p>
${key(['Chicago Convention 1944 → ICAO (Montréal).', 'Standard = shall; Recommended Practice = should; differences to Standards are notified to ICAO.', 'SARPs are in 19 Annexes; ATC procedures are in Doc 4444 PANS-ATM.', 'GACA is the national authority in Saudi Arabia.'])}`,
        bank: [
          { id: 'a', q: 'In which year was the Chicago Convention signed?', o: ['1919', '1944', '1947', '1956'], a: 1, why: 'The Convention on International Civil Aviation was signed in Chicago on 7 December 1944.' },
          { id: 'b', q: 'Where is ICAO headquarters?', o: ['Geneva', 'Paris', 'Montréal', 'New York'], a: 2, why: 'ICAO is a UN specialised agency with its headquarters in Montréal, Canada.' },
          { id: 'c', q: 'How many Annexes to the Chicago Convention are there?', o: ['12', '15', '18', '19'], a: 3, why: 'There are 19 Annexes; Annex 19 (Safety Management) is the most recent.' },
          { id: 'd', q: 'Annex 11 deals with:', o: ['Rules of the Air', 'Air Traffic Services', 'Aerodromes', 'Meteorological Service'], a: 1, why: 'Annex 11 covers Air Traffic Services, including airspace classes and the objectives of ATS.' },
          { id: 'e', q: 'Annex 2 deals with:', o: ['Rules of the Air', 'Personnel Licensing', 'Aeronautical Telecommunications', 'Safety Management'], a: 0, why: 'Annex 2 contains the Rules of the Air: general rules, VFR and IFR.' },
          { id: 'f', q: 'A State that cannot comply with an ICAO Standard must:', o: ['Ignore it', 'Leave ICAO', 'Notify ICAO of the difference', 'Ask the airlines for approval'], a: 2, why: 'Article 38 requires States to notify ICAO of any difference between their regulations and a Standard.' },
          { id: 'g', q: 'Doc 4444 is known as:', o: ['PANS-OPS', 'PANS-ATM', 'The Air Navigation Plan', 'The AIP'], a: 1, why: 'Doc 4444 is PANS-ATM, the Procedures for Air Navigation Services — Air Traffic Management.' },
          { id: 'h', q: 'A Recommended Practice is a specification whose application is:', o: ['Necessary — States shall comply', 'Desirable — States should comply', 'Optional for ICAO only', 'Only for military aircraft'], a: 1, why: 'Standards are necessary ("shall"); Recommended Practices are desirable ("should").' },
        ],
      },
      {
        id: 'M1L2', title: 'Airspace: FIR, controlled airspace and classes', min: 20,
        objectives: ['Describe FIR, CTA, TMA, CTR and ATZ', 'State which services each airspace class A–G provides', 'Recognise prohibited, restricted and danger areas'],
        body: `
<h3>Flight Information Region</h3>
<p>All airspace in the world is divided into <b>Flight Information Regions (FIRs)</b>. Inside a FIR, at least <b>flight information service</b> and <b>alerting service</b> are provided. Some States divide upper airspace into an <b>Upper Information Region (UIR)</b>.</p>
<h3>Controlled airspace</h3>
<ul>
<li><b>Control Area (CTA)</b> — controlled airspace extending upwards from a specified limit above the earth. Airways and upper areas are CTAs.</li>
<li><b>Terminal Control Area (TMA)</b> — a CTA normally at the junction of ATS routes in the vicinity of one or more major aerodromes.</li>
<li><b>Control Zone (CTR)</b> — controlled airspace extending upwards <b>from the surface of the earth</b> to a specified upper limit, around an aerodrome.</li>
<li><b>Aerodrome Traffic Zone (ATZ)</b> — airspace around an aerodrome for the protection of aerodrome traffic.</li>
</ul>
${fig('1.2', 'Typical arrangement of airspace around a major aerodrome (not to scale).', F_AIRSPACE)}
<h3>Airspace classes (Annex 11)</h3>
<table class="t"><tr><th>Class</th><th>Flights allowed</th><th>Who is separated from whom</th></tr>
<tr><td><b>A</b></td><td>IFR only</td><td>All flights separated</td></tr>
<tr><td><b>B</b></td><td>IFR and VFR</td><td>All flights separated from each other</td></tr>
<tr><td><b>C</b></td><td>IFR and VFR</td><td>IFR from IFR and VFR; VFR from IFR; VFR get traffic information on other VFR</td></tr>
<tr><td><b>D</b></td><td>IFR and VFR</td><td>IFR from IFR; everyone else gets traffic information</td></tr>
<tr><td><b>E</b></td><td>IFR and VFR</td><td>IFR from IFR only; VFR do <b>not</b> need a clearance</td></tr>
<tr><td><b>F</b></td><td>IFR and VFR</td><td>Not controlled — air traffic advisory service for IFR where possible</td></tr>
<tr><td><b>G</b></td><td>IFR and VFR</td><td>Not controlled — flight information service only</td></tr></table>
<p>Classes A–E are <b>controlled airspace</b>; F and G are uncontrolled. In classes C (VFR), D, E, F and G a speed limit of <b>250 kt IAS below 10 000 ft AMSL</b> normally applies (not to IFR in class C), unless the authority approves otherwise.</p>
<h3>Special areas</h3>
<ul><li><b>P – Prohibited area</b>: flight is prohibited.</li><li><b>R – Restricted area</b>: flight is restricted in accordance with specified conditions.</li><li><b>D – Danger area</b>: activities dangerous to flight may exist at specified times.</li></ul>
${key(['FIR: FIS + alerting everywhere.', 'CTR starts at the surface; CTA/TMA start at a specified level above the surface.', 'A = IFR only; B = everyone separated; E = VFR need no clearance; F/G uncontrolled.', 'P, R and D areas are published in the AIP.'])}`,
        bank: [
          { id: 'a', q: 'In which airspace class are only IFR flights permitted?', o: ['A', 'B', 'C', 'D'], a: 0, why: 'Class A is IFR only; all flights are separated.' },
          { id: 'b', q: 'In which class are ALL flights, IFR and VFR, separated from each other?', o: ['A', 'B', 'C', 'E'], a: 1, why: 'In class B, IFR and VFR are permitted and all flights are separated from each other.' },
          { id: 'c', q: 'In class C, a VFR flight is separated from:', o: ['All other flights', 'IFR flights only', 'Nothing — it receives traffic information only', 'VFR flights only'], a: 1, why: 'In class C, VFR is separated from IFR and receives traffic information about other VFR flights.' },
          { id: 'd', q: 'In class E, VFR flights:', o: ['Are not permitted', 'Need an ATC clearance', 'Do not need an ATC clearance', 'Are separated from all traffic'], a: 2, why: 'Class E is controlled airspace for IFR, but VFR flights are not subject to ATC clearance.' },
          { id: 'e', q: 'A control zone (CTR) extends upwards from:', o: ['The surface of the earth', '1 000 ft above ground', 'FL100', 'The base of the TMA'], a: 0, why: 'A CTR extends from the surface to a specified upper limit, to protect departing and arriving IFR traffic.' },
          { id: 'f', q: 'Which services are provided in every part of a FIR?', o: ['ATC and FIS', 'FIS and alerting service', 'Advisory service only', 'ATC only'], a: 1, why: 'A FIR is airspace within which flight information service and alerting service are provided.' },
          { id: 'g', q: 'An area marked "R" on a chart is a:', o: ['Radar area', 'Restricted area', 'Reporting area', 'Runway area'], a: 1, why: 'R = Restricted area, where flight is restricted in accordance with specified conditions.' },
          { id: 'h', q: 'Which airspace classes are uncontrolled?', o: ['A and B', 'D and E', 'E and F', 'F and G'], a: 3, why: 'Classes A–E are controlled; F (advisory) and G (information) are uncontrolled.' },
        ],
      },
      {
        id: 'M1L3', title: 'Rules of the Air (Annex 2)', min: 20,
        objectives: ['Apply the right-of-way rules', 'State the VMC minima above FL100', 'Select a correct cruising level for a given track', 'Recognise the emergency SSR codes'],
        body: `
<h3>Avoiding collisions — right of way</h3>
<p>Whatever the clearance, the pilot-in-command keeps a lookout. When two aircraft meet, Annex 2 says who gives way. The aircraft that has right of way keeps its heading and speed.</p>
${fig('1.3', 'The three basic right-of-way situations.', F_ROW)}
<ul>
<li><b>Head-on:</b> both aircraft alter heading to the <b>right</b>.</li>
<li><b>Converging</b> at about the same level: the aircraft that has the other <b>on its right</b> gives way.</li>
<li><b>Overtaking:</b> the overtaking aircraft keeps out of the way by altering heading to the <b>right</b>.</li>
<li><b>Landing:</b> an aircraft landing or on final approach has right of way over aircraft in flight or on the ground.</li>
<li>Power-driven heavier-than-air aircraft give way to <b>airships, gliders and balloons</b>; airships give way to gliders and balloons; gliders give way to balloons.</li>
</ul>
<h3>VFR — visual meteorological conditions</h3>
<p>At and above <b>FL100</b> (10 000 ft): flight visibility <b>8 km</b>, distance from cloud <b>1 500 m horizontally</b> and <b>300 m (1 000 ft) vertically</b>. Below FL100 the visibility minimum is 5 km. Close to the ground in classes F and G (at or below 3 000 ft AMSL or 1 000 ft above terrain, whichever is higher) a VFR flight needs 5 km and must be clear of cloud and in sight of the surface.</p>
<h3>IFR and cruising levels</h3>
<p>Cruising levels follow the <b>semicircular rule</b>, based on <b>magnetic track</b>:</p>
${fig('1.4', 'Semicircular cruising levels (with RVSM).', F_SEMI)}
<h3>SSR codes you must recognise</h3>
<table class="t"><tr><th>Code</th><th>Meaning</th></tr><tr><td><b>7500</b></td><td>Unlawful interference (hijack)</td></tr><tr><td><b>7600</b></td><td>Radio communication failure</td></tr><tr><td><b>7700</b></td><td>Emergency</td></tr></table>
${key(['Head-on and overtaking: turn right. Converging: give way to the aircraft on your right.', 'VMC at/above FL100: 8 km, 1 500 m horizontally, 1 000 ft vertically from cloud.', 'Track 000–179 → odd levels; 180–359 → even levels; VFR add 500 ft.', '7500 hijack · 7600 radio failure · 7700 emergency.'])}`,
        bank: [
          { id: 'a', q: 'Two aircraft are converging at about the same level. Which one gives way?', o: ['The faster one', 'The one that has the other on its right', 'The one that has the other on its left', 'The higher one'], a: 1, why: 'Annex 2: when converging, the aircraft that has the other on its right shall give way.' },
          { id: 'b', q: 'Two aircraft approach head-on. What should they do?', o: ['Both turn left', 'Both turn right', 'The lighter one climbs', 'Both descend'], a: 1, why: 'When approaching head-on, each aircraft alters its heading to the right.' },
          { id: 'c', q: 'An aircraft is overtaking another. The overtaking aircraft:', o: ['Has right of way', 'Climbs above the other', 'Alters heading to the right', 'Alters heading to the left'], a: 2, why: 'The overtaking aircraft keeps out of the way by altering its heading to the right.' },
          { id: 'd', q: 'A power-driven aeroplane must give way to:', o: ['Helicopters', 'Gliders and balloons', 'Faster aeroplanes', 'Military aircraft only'], a: 1, why: 'Power-driven heavier-than-air aircraft give way to airships, gliders and balloons.' },
          { id: 'e', q: 'The VMC flight visibility minimum at and above FL100 is:', o: ['1.5 km', '5 km', '8 km', '10 km'], a: 2, why: 'At and above 10 000 ft (FL100) VMC requires 8 km flight visibility.' },
          { id: 'f', q: 'VMC distance from cloud (above 3 000 ft) is:', o: ['Clear of cloud', '1 500 m horizontal, 1 000 ft vertical', '600 m horizontal, 500 ft vertical', '5 km horizontal, 2 000 ft vertical'], a: 1, why: 'Annex 2: 1 500 m horizontally and 300 m (1 000 ft) vertically from cloud.' },
          { id: 'g', q: 'An IFR flight on magnetic track 090°. Which is a correct cruising level?', o: ['FL260', 'FL270', 'FL280', 'FL300'], a: 1, why: 'Tracks 000–179° use odd levels: FL270 is correct; FL260, FL280 and FL300 are even.' },
          { id: 'h', q: 'An aircraft squawks 7600. This means:', o: ['Unlawful interference', 'Radio communication failure', 'Emergency', 'VFR flight'], a: 1, why: '7600 indicates radio communication failure; 7500 unlawful interference; 7700 emergency.' },
        ],
      },
    ],
  },
  // ======================= MODULE 2 =======================
  {
    id: 'M2', title: 'Air Traffic Management', ar: 'إدارة الحركة الجوية', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'ATM and the air traffic services', min: 15,
        objectives: ['List the parts of ATM and of ATS', 'State the objectives of ATS', 'Match each ATC unit to the phase of flight it controls'],
        body: `
<h3>Air Traffic Management (ATM)</h3>
<p>ATM is the dynamic, integrated management of air traffic and airspace — safely, economically and efficiently. It has three parts:</p>
<ul><li><b>ATS</b> — Air Traffic Services (what the controller provides to each flight)</li><li><b>ASM</b> — Airspace Management (how airspace is designed and shared, e.g. with military users)</li><li><b>ATFM</b> — Air Traffic Flow Management (balancing demand with capacity, e.g. slots)</li></ul>
<h3>Air Traffic Services</h3>
<p>ATS is a generic term for three services:</p>
<ul><li><b>Air traffic control service</b> — area, approach and aerodrome control</li><li><b>Flight information service (FIS)</b> — advice and information useful for the safe and efficient conduct of flights</li><li><b>Alerting service</b> — notifying organisations about aircraft in need of search and rescue aid</li></ul>
<h3>Objectives of ATS (Annex 11)</h3>
<ol><li>Prevent collisions between aircraft.</li><li>Prevent collisions between aircraft on the manoeuvring area and obstructions on that area.</li><li>Expedite and maintain an orderly flow of air traffic.</li><li>Provide advice and information useful for the safe and efficient conduct of flights.</li><li>Notify appropriate organisations regarding aircraft in need of search and rescue aid, and assist them as required.</li></ol>
<p>The first three are delivered by <b>ATC service</b>, the fourth by <b>FIS</b> and the fifth by the <b>alerting service</b>.</p>
${fig('2.1', 'Each phase of flight is controlled by a different ATC unit.', F_PHASES)}
<table class="t"><tr><th>Service</th><th>Unit</th><th>Traffic</th></tr>
<tr><td>Aerodrome control</td><td>Aerodrome control tower (TWR)</td><td>Aerodrome traffic: manoeuvring area and vicinity</td></tr>
<tr><td>Approach control</td><td>Approach control unit (APP)</td><td>Controlled flights arriving or departing</td></tr>
<tr><td>Area control</td><td>Area control centre (ACC)</td><td>Controlled flights en route</td></tr></table>
<h3>Alerting phases</h3>
<p>When there is concern for an aircraft, the alerting service declares a phase: <b>INCERFA</b> (uncertainty) → <b>ALERFA</b> (alert) → <b>DETRESFA</b> (distress).</p>
${key(['ATM = ATS + ASM + ATFM.', 'ATS = ATC + FIS + alerting.', 'TWR → aerodrome; APP → arrivals and departures; ACC → en route.', 'Alerting phases: INCERFA, ALERFA, DETRESFA.'])}`,
        bank: [
          { id: 'a', q: 'Air Traffic Services (ATS) consist of:', o: ['ATC, FIS and alerting service', 'ATC, ASM and ATFM', 'FIS, AIS and MET', 'Radar, procedural and advisory'], a: 0, why: 'ATS is a generic term for air traffic control service, flight information service and alerting service.' },
          { id: 'b', q: 'ATM consists of:', o: ['ATC, FIS and alerting', 'ATS, ASM and ATFM', 'TWR, APP and ACC', 'AIS, CNS and MET'], a: 1, why: 'ATM comprises Air Traffic Services, Airspace Management and Air Traffic Flow Management.' },
          { id: 'c', q: 'Area control service is provided by:', o: ['The TWR', 'The APP unit', 'The ACC', 'The AIS office'], a: 2, why: 'An Area Control Centre (ACC) provides area control service to controlled flights en route.' },
          { id: 'd', q: 'Which is an objective of ATC service?', o: ['Issue pilot licences', 'Expedite and maintain an orderly flow of air traffic', 'Prepare weather forecasts', 'Plan airline schedules'], a: 1, why: 'ATC prevents collisions and expedites and maintains an orderly flow of air traffic.' },
          { id: 'e', q: 'The alerting service:', o: ['Gives weather warnings to pilots', 'Notifies organisations about aircraft in need of search and rescue aid', 'Separates IFR flights', 'Issues NOTAMs'], a: 1, why: 'Alerting service notifies the appropriate organisations about aircraft needing SAR aid and assists them.' },
          { id: 'f', q: 'Approach control service is provided to:', o: ['All aircraft on the apron', 'Controlled flights arriving or departing', 'VFR flights in class G', 'Flights above FL410 only'], a: 1, why: 'Approach control serves controlled flights associated with arrival or departure.' },
          { id: 'g', q: 'The correct order of the alerting phases is:', o: ['ALERFA, INCERFA, DETRESFA', 'DETRESFA, ALERFA, INCERFA', 'INCERFA, ALERFA, DETRESFA', 'INCERFA, DETRESFA, ALERFA'], a: 2, why: 'Uncertainty (INCERFA), then alert (ALERFA), then distress (DETRESFA).' },
          { id: 'h', q: 'Preventing collisions between aircraft and obstructions on the manoeuvring area is mainly the task of:', o: ['The ACC', 'The aerodrome control tower', 'The flow management unit', 'The AIS office'], a: 1, why: 'Aerodrome control (TWR) is responsible for traffic on the manoeuvring area.' },
        ],
      },
      {
        id: 'M2L2', title: 'Flight plans and ATC clearances', min: 20,
        objectives: ['Read the main items of an ICAO flight plan', 'State the contents of an ATC clearance', 'List the items that must be read back'],
        body: `
<h3>The flight plan</h3>
<p>A flight plan tells ATS units what a flight intends to do. It is normally submitted <b>at least 60 minutes before departure</b>. Its key items are:</p>
<table class="t"><tr><th>Item</th><th>Content</th><th>Example</th></tr>
<tr><td>7</td><td>Aircraft identification</td><td>SVA1021</td></tr>
<tr><td>8</td><td>Flight rules / type of flight</td><td>I = IFR, V = VFR, Y = IFR then VFR, Z = VFR then IFR</td></tr>
<tr><td>9</td><td>Number, aircraft type, wake turbulence category</td><td>A320/M</td></tr>
<tr><td>10</td><td>Equipment and capabilities</td><td>SDFGRWY/S</td></tr>
<tr><td>13</td><td>Departure aerodrome and time (EOBT)</td><td>OERK1200</td></tr>
<tr><td>15</td><td>Cruising speed, level and route</td><td>N0450F350 …</td></tr>
<tr><td>16</td><td>Destination, total EET, alternates</td><td>OEJN0130 OEMA</td></tr>
<tr><td>18</td><td>Other information</td><td>PBN/A1B1</td></tr></table>
<p><b>Wake turbulence category</b> (Item 9) is based on maximum take-off mass: <b>L</b> ≤ 7 000 kg, <b>M</b> between 7 000 and 136 000 kg, <b>H</b> ≥ 136 000 kg, and <b>J</b> (Super) for the A380.</p>
${fig('2.2', 'The controller sees the flight plan as a flight progress strip or electronic label.', F_STRIP)}
<h3>The ATC clearance</h3>
<p>A clearance is an authorisation for an aircraft to proceed under conditions specified by ATC. It normally contains:</p>
<ol><li><b>Aircraft identification</b></li><li><b>Clearance limit</b> — the point to which the clearance is granted</li><li><b>Route</b></li><li><b>Level(s)</b> for all or part of the route</li><li>Any other instructions — SSR code, departure or approach procedure, communications, time limits</li></ol>
<h3>Read-back</h3>
<p>The pilot must read back the safety-related parts of clearances and instructions (Doc 4444), including:</p>
<ul><li>ATC route clearances</li><li>Clearances and instructions to <b>enter, land on, take off from, hold short of, cross, taxi and backtrack on any runway</b></li><li>Runway in use, <b>altimeter settings</b>, <b>SSR codes</b>, <b>level instructions</b>, <b>heading and speed instructions</b>, transition levels</li></ul>
<p>The controller must <b>listen to the read-back</b> and correct any error. "Hear-back" mistakes are a common cause of level busts.</p>
${key(['File at least 60 minutes before departure.', 'Item 7 call sign · Item 8 rules · Item 9 type/wake · Item 15 route · Item 16 destination.', 'Clearance = identification, limit, route, level, other instructions.', 'Levels, headings, speeds, codes, altimeter settings and runway instructions must be read back.'])}`,
        bank: [
          { id: 'a', q: 'In Item 8 of a flight plan, "Y" means:', o: ['VFR only', 'IFR only', 'IFR first, then VFR', 'VFR first, then IFR'], a: 2, why: 'Y = IFR first followed by one or more changes; Z = VFR first.' },
          { id: 'b', q: 'An aircraft with a maximum take-off mass of 78 000 kg is wake category:', o: ['L', 'M', 'H', 'J'], a: 1, why: 'Medium is more than 7 000 kg and less than 136 000 kg.' },
          { id: 'c', q: 'Wake turbulence category H applies to aircraft with a maximum take-off mass of:', o: ['7 000 kg or more', '50 000 kg or more', '136 000 kg or more', '560 000 kg or more'], a: 2, why: 'HEAVY = 136 000 kg or more (except the A380, category J/Super).' },
          { id: 'd', q: 'Which element is part of every ATC clearance?', o: ['Clearance limit', 'Weather at destination', 'Fuel on board', 'Name of the captain'], a: 0, why: 'A clearance contains identification, clearance limit, route, level(s) and other instructions.' },
          { id: 'e', q: 'Which of these must the pilot read back?', o: ['Traffic information', 'A level instruction', 'Surface wind', 'Runway condition remarks'], a: 1, why: 'Level instructions are on the Doc 4444 list of items that must be read back.' },
          { id: 'f', q: 'The "clearance limit" is:', o: ['The maximum level allowed', 'The point to which an aircraft is granted an ATC clearance', 'The time the clearance expires', 'The FIR boundary'], a: 1, why: 'A clearance limit is the point to which an aircraft is granted an ATC clearance.' },
          { id: 'g', q: 'A flight plan should normally be submitted at least:', o: ['10 minutes before departure', '30 minutes before departure', '60 minutes before departure', '24 hours before departure'], a: 2, why: 'Doc 4444: at least sixty minutes before departure.' },
          { id: 'h', q: 'Item 7 of the flight plan contains the:', o: ['Aircraft identification', 'Aircraft type', 'Route', 'Destination'], a: 0, why: 'Item 7 is the aircraft identification (call sign or registration).' },
        ],
      },
      {
        id: 'M2L3', title: 'Separation and wake turbulence', min: 20,
        objectives: ['State the vertical separation minima', 'Describe longitudinal, lateral and radar separation', 'Apply basic wake turbulence radar spacing'],
        body: `
<h3>What separation means</h3>
<p>Separation is the spacing between aircraft that ATC must keep to prevent collisions. It can be <b>vertical</b> or <b>horizontal</b>. Horizontal separation is <b>longitudinal</b> (along the same track, in time or distance), <b>lateral</b> (different tracks or areas), or <b>surveillance (radar)</b> separation measured on the display.</p>
<h3>Vertical separation</h3>
${fig('2.3', 'Vertical separation minima.', F_VERT)}
<ul><li><b>1 000 ft</b> below FL290.</li><li><b>1 000 ft</b> between FL290 and FL410 inclusive, only between <b>RVSM-approved</b> aircraft.</li><li><b>2 000 ft</b> above FL410, and between a non-RVSM aircraft and any other aircraft inside FL290–FL410.</li></ul>
<h3>Horizontal separation</h3>
<p>Procedural (non-radar) longitudinal separation is usually in <b>time</b> — for example 15 minutes, or 10 minutes when navigation aids allow frequent position checks — or in <b>DME distance</b>. With an ATS surveillance system the basic ICAO minimum is <b>5 NM</b>, reducible to 3 NM where approved.</p>
<p><b>In this centre's training</b> the local horizontal surveillance minimum is <b>10 NM in the area (ACC)</b> and <b>5 NM in approach (APP)</b>.</p>
<h3>Wake turbulence</h3>
<p>Every wing produces two counter-rotating vortices. They sink slowly and drift with the wind, and are strongest behind <b>heavy, clean and slow</b> aircraft. A lighter aircraft that flies into them can roll violently. ATC adds wake spacing behind heavier aircraft:</p>
${fig('2.4', 'Radar wake spacing example.', F_WAKE)}
<table class="t"><tr><th>Leader</th><th>Follower</th><th>Minimum radar spacing</th></tr>
<tr><td>HEAVY</td><td>HEAVY</td><td>4 NM</td></tr><tr><td>HEAVY</td><td>MEDIUM</td><td>5 NM</td></tr><tr><td>HEAVY</td><td>LIGHT</td><td>6 NM</td></tr><tr><td>MEDIUM</td><td>LIGHT</td><td>5 NM</td></tr></table>
<p class="small">Spacing behind the A380 (category J/Super) is larger and is covered in your rating course.</p>
${key(['1 000 ft up to FL410 for RVSM aircraft; 2 000 ft above FL410 or for non-RVSM.', 'Longitudinal = time or distance along track.', 'Local training minimum: 10 NM ACC, 5 NM APP.', 'Wake: H→H 4 NM, H→M 5 NM, H→L 6 NM, M→L 5 NM.'])}`,
        bank: [
          { id: 'a', q: 'The vertical separation minimum below FL290 is:', o: ['500 ft', '1 000 ft', '2 000 ft', '3 000 ft'], a: 1, why: 'Below FL290 the minimum is 1 000 ft.' },
          { id: 'b', q: 'Between two RVSM-approved aircraft at FL330 and FL340, the vertical minimum is:', o: ['500 ft', '1 000 ft', '2 000 ft', '4 000 ft'], a: 1, why: 'Inside RVSM airspace (FL290–FL410) RVSM-approved aircraft may be separated by 1 000 ft.' },
          { id: 'c', q: 'The vertical separation minimum above FL410 is:', o: ['1 000 ft', '1 500 ft', '2 000 ft', '4 000 ft'], a: 2, why: 'Above FL410, 2 000 ft is applied.' },
          { id: 'd', q: 'A non-RVSM aircraft at FL310 must be separated vertically from other traffic by:', o: ['500 ft', '1 000 ft', '2 000 ft', 'No vertical separation is required'], a: 2, why: 'A non-RVSM aircraft inside RVSM airspace needs 2 000 ft from any other aircraft.' },
          { id: 'e', q: 'In this centre\'s training, the local horizontal surveillance minimum in the area (ACC) is:', o: ['3 NM', '5 NM', '10 NM', '15 NM'], a: 2, why: 'The local minimum taught at the centre is 10 NM in ACC and 5 NM in APP.' },
          { id: 'f', q: 'Radar wake spacing for a LIGHT aircraft behind a HEAVY aircraft is:', o: ['4 NM', '5 NM', '6 NM', '8 NM'], a: 2, why: 'LIGHT behind HEAVY = 6 NM.' },
          { id: 'g', q: 'Radar wake spacing for a MEDIUM aircraft behind a HEAVY aircraft is:', o: ['3 NM', '4 NM', '5 NM', '6 NM'], a: 2, why: 'MEDIUM behind HEAVY = 5 NM.' },
          { id: 'h', q: 'Longitudinal separation is expressed in:', o: ['Feet only', 'Time or distance along track', 'Degrees between tracks', 'Flight levels'], a: 1, why: 'Longitudinal separation is the spacing along the same or converging track, in time or distance.' },
        ],
      },
    ],
  },
  // ======================= MODULE 3 =======================
  {
    id: 'M3', title: 'Meteorology', ar: 'الأرصاد الجوية', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'The atmosphere, pressure and altimetry', min: 20,
        objectives: ['State the ISA values at mean sea level and the tropopause', 'Explain QNH, QFE and the standard setting', 'Explain transition altitude and transition level'],
        body: `
<h3>The International Standard Atmosphere (ISA)</h3>
<p>Real weather changes every day, so aviation uses an agreed model atmosphere to calibrate instruments and compare performance:</p>
<ul><li>At mean sea level: <b>15 °C</b>, <b>1013.25 hPa</b>.</li><li>Temperature falls <b>1.98 °C per 1 000 ft</b> (6.5 °C per km) up to the <b>tropopause at 11 km (36 090 ft)</b>.</li><li>Above the tropopause the temperature stays at <b>−56.5 °C</b>.</li><li>Near the ground pressure falls about <b>1 hPa per 27–30 ft</b> of height.</li></ul>
${fig('3.1', 'ISA temperature against altitude.', F_ISA)}
<h3>Altimeter settings</h3>
<p>An altimeter is a barometer. What it shows depends on the reference pressure set in the sub-scale:</p>
<ul><li><b>QNH</b> — the altimeter shows <b>altitude above mean sea level</b>. On the ground it reads the aerodrome elevation.</li><li><b>QFE</b> — the altimeter shows <b>height above the aerodrome</b>. On the ground it reads zero.</li><li><b>Standard 1013.25 hPa</b> (QNE) — the altimeter shows <b>flight levels</b>. FL350 = 35 000 ft on the standard setting.</li></ul>
${fig('3.2', 'The same aircraft read against three references.', F_ALT)}
<h3>Transition</h3>
<ul><li><b>Transition altitude</b> — at or below it, vertical position is given as <b>altitude</b> (QNH). Climbing through it, pilots set 1013.25.</li><li><b>Transition level</b> — the lowest flight level available above the transition altitude. Descending through it, pilots set QNH.</li><li>The <b>transition layer</b> is the airspace between the two. Aircraft should not cruise in it.</li></ul>
<p>Why it matters to ATC: two aircraft on different settings can be closer than they appear. Always give the QNH with the first descent below the transition level and check the read-back.</p>
${key(['ISA: 15 °C, 1013.25 hPa at MSL; −1.98 °C/1 000 ft; tropopause 36 090 ft, −56.5 °C.', 'QNH → altitude; QFE → height; 1013.25 → flight level.', 'Climb: change to standard at the transition altitude. Descent: change to QNH at the transition level.'])}`,
        bank: [
          { id: 'a', q: 'The ISA temperature at mean sea level is:', o: ['0 °C', '10 °C', '15 °C', '20 °C'], a: 2, why: 'ISA at MSL: +15 °C.' },
          { id: 'b', q: 'The ISA pressure at mean sea level is:', o: ['1000 hPa', '1013.25 hPa', '1020 hPa', '29.29 inHg'], a: 1, why: 'ISA MSL pressure is 1013.25 hPa (29.92 inHg).' },
          { id: 'c', q: 'The ISA temperature lapse rate in the troposphere is:', o: ['1 °C per 1 000 ft', '1.98 °C per 1 000 ft', '3 °C per 1 000 ft', '6.5 °C per 1 000 ft'], a: 1, why: '6.5 °C per km = about 1.98 °C per 1 000 ft.' },
          { id: 'd', q: 'In ISA, the temperature above the tropopause is:', o: ['−40 °C', '−50 °C', '−56.5 °C', '−70 °C'], a: 2, why: 'ISA keeps a constant −56.5 °C above 11 km (36 090 ft).' },
          { id: 'e', q: 'With QNH set, an aircraft on the ground shows:', o: ['Zero', 'The aerodrome elevation', 'Its flight level', 'The transition altitude'], a: 1, why: 'QNH gives altitude above MSL, so on the ground the altimeter reads aerodrome elevation.' },
          { id: 'f', q: 'With QFE set, the altimeter shows:', o: ['Altitude above MSL', 'Height above the aerodrome', 'Flight level', 'Pressure altitude'], a: 1, why: 'QFE reads height above the aerodrome (zero on the ground).' },
          { id: 'g', q: 'Flight levels are based on the altimeter setting:', o: ['QNH', 'QFE', '1013.25 hPa', 'Regional QNH'], a: 2, why: 'Flight levels are surfaces of constant pressure related to the standard 1013.25 hPa datum.' },
          { id: 'h', q: 'A climbing aircraft changes from QNH to the standard setting at the:', o: ['Transition level', 'Transition altitude', 'Tropopause', 'Top of climb'], a: 1, why: 'On climb, pilots set 1013.25 when passing the transition altitude; on descent, QNH at the transition level.' },
        ],
      },
      {
        id: 'M3L2', title: 'Weather hazards to aviation', min: 20,
        objectives: ['Describe the life cycle of a thunderstorm', 'Explain why a microburst is dangerous on approach', 'Recognise icing, turbulence, fog and sand/dust hazards'],
        body: `
<h3>Thunderstorms (CB)</h3>
<p>A thunderstorm cell grows from a cumulus cloud into a <b>cumulonimbus (CB)</b> and passes through three stages:</p>
${fig('3.3', 'Thunderstorm life cycle.', F_CB)}
<ul><li><b>Cumulus stage</b> — strong updrafts only; the cloud grows.</li><li><b>Mature stage</b> — updrafts and downdrafts together, heavy rain, hail, lightning, severe turbulence and icing, and a <b>gust front</b> at the surface. The most dangerous stage.</li><li><b>Dissipating stage</b> — downdrafts dominate and the cell rains itself out.</li></ul>
<p>Pilots avoid CBs, often by 20 NM or more. Expect requests for <b>deviations</b> and plan traffic around the cells.</p>
<h3>Windshear and microbursts</h3>
<p><b>Windshear</b> is a change of wind speed and/or direction over a short distance. A <b>microburst</b> is an intense, small downdraft that spreads out at the surface.</p>
${fig('3.4', 'Flying through a microburst on final approach.', F_MICRO)}
<p>An aircraft on approach first meets an increasing <b>headwind</b> (it floats above the path), then the <b>downdraft</b>, then a <b>tailwind</b> — airspeed and height are lost close to the ground. Pass windshear reports to following aircraft without delay.</p>
<h3>Other hazards</h3>
<ul><li><b>Icing</b> — needs visible moisture (cloud or rain) and a temperature at or below 0 °C. Freezing rain is especially dangerous.</li><li><b>Turbulence</b> — convective, mechanical (near terrain and buildings), mountain waves, and <b>clear air turbulence (CAT)</b> near jet streams.</li><li><b>Fog</b> — radiation fog forms on <b>clear, calm nights</b> with moist air; it reduces visibility and runway capacity.</li><li><b>Sandstorms and duststorms</b> — common in the region; visibility can drop very quickly. Expect low-visibility procedures and larger spacing.</li></ul>
${key(['CB stages: cumulus → mature → dissipating; mature is the most dangerous.', 'Microburst on approach: headwind, then downdraft, then tailwind.', 'Icing needs visible moisture and temperature at or below 0 °C.', 'Report windshear and pass weather information quickly.'])}`,
        bank: [
          { id: 'a', q: 'The three stages of a thunderstorm are:', o: ['Cumulus, mature, dissipating', 'Stratus, cumulus, nimbus', 'Growing, raining, clearing', 'Warm, cold, occluded'], a: 0, why: 'A thunderstorm cell develops through the cumulus, mature and dissipating stages.' },
          { id: 'b', q: 'Which stage of a thunderstorm has both updrafts and downdrafts, heavy rain and hail?', o: ['Cumulus', 'Mature', 'Dissipating', 'Stratiform'], a: 1, why: 'The mature stage has updrafts and downdrafts together and is the most dangerous.' },
          { id: 'c', q: 'An aircraft on final approach enters a microburst. It first experiences:', o: ['A tailwind', 'An increasing headwind', 'A crosswind only', 'Icing'], a: 1, why: 'First an increasing headwind, then the downdraft, then a tailwind with loss of speed and height.' },
          { id: 'd', q: 'Windshear is:', o: ['Rain falling from a cloud', 'A change in wind speed and/or direction over a short distance', 'Wind blowing across the runway', 'Turbulence behind an aircraft'], a: 1, why: 'Windshear is a change in wind speed and/or direction over a short distance.' },
          { id: 'e', q: 'Airframe icing requires:', o: ['Clear skies and low temperature', 'Visible moisture and a temperature at or below 0 °C', 'High temperature and humidity', 'Strong wind only'], a: 1, why: 'Structural icing needs liquid water (cloud or precipitation) and airframe temperature at or below 0 °C.' },
          { id: 'f', q: 'Radiation fog is most likely:', o: ['On cloudy, windy days', 'On clear, calm nights with moist air', 'In strong sandstorms', 'Above the tropopause'], a: 1, why: 'The ground cools fastest under clear skies with light wind, cooling moist air to its dew point.' },
          { id: 'g', q: 'Clear air turbulence (CAT) is most often found:', o: ['In fog', 'Near jet streams at high levels', 'Only inside cumulonimbus', 'On the apron'], a: 1, why: 'CAT is turbulence in clear air, typically near jet streams.' },
          { id: 'h', q: 'The main ATC effect of a sandstorm at an aerodrome is:', o: ['Increased runway capacity', 'Rapidly reduced visibility', 'Higher QNH', 'Stronger radio signals'], a: 1, why: 'Sand and dust reduce visibility quickly, often requiring low-visibility procedures and larger spacing.' },
        ],
      },
      {
        id: 'M3L3', title: 'Meteorological reports: METAR, TAF and SIGMET', min: 20,
        objectives: ['Decode a routine METAR', 'State the meaning of cloud amounts and CAVOK', 'Distinguish METAR, TAF and SIGMET'],
        body: `
<h3>METAR — the routine aerodrome report</h3>
<p>A METAR is an observation of the weather at an aerodrome, normally every 30 or 60 minutes. Times are in UTC.</p>
${fig('3.5', 'Each group of a METAR in order.', F_METAR)}
<table class="t"><tr><th>Group</th><th>Meaning</th></tr>
<tr><td>33012KT</td><td>Wind from 330° <b>true</b>, 12 kt. (G25 would be gusts to 25 kt; VRB = variable.) Wind given by the tower and ATIS is <b>magnetic</b>.</td></tr>
<tr><td>9999</td><td>Visibility <b>10 km or more</b>. 0800 = 800 m.</td></tr>
<tr><td>FEW040</td><td>Cloud: FEW 1–2 oktas, SCT 3–4, BKN 5–7, OVC 8; height in hundreds of feet (040 = 4 000 ft).</td></tr>
<tr><td>24/05</td><td>Temperature 24 °C, dew point 5 °C (M = minus).</td></tr>
<tr><td>Q1018</td><td>QNH 1018 hPa.</td></tr>
<tr><td>NOSIG</td><td>Trend: no significant change expected in the next 2 hours.</td></tr></table>
<h3>CAVOK</h3>
<p>"Ceiling and visibility OK" replaces visibility, weather and cloud groups when <b>all</b> are true: visibility <b>10 km or more</b>; <b>no cloud below 5 000 ft</b> or below the highest minimum sector altitude, whichever is greater; <b>no CB or TCU</b>; and <b>no significant weather</b>.</p>
<h3>Common weather codes</h3>
<p>RA rain · TS thunderstorm · SA sand · DU dust · SS sandstorm · DS duststorm · FG fog · BR mist · HZ haze. A minus sign means light, a plus sign heavy (e.g. +TSRA).</p>
<h3>Other reports</h3>
<ul><li><b>TAF</b> — aerodrome forecast for a period (often 24 or 30 hours), using change groups such as BECMG, TEMPO and PROB.</li><li><b>SIGMET</b> — information about en-route weather that can affect the safety of aircraft: thunderstorms, severe turbulence, severe icing, mountain waves, sand/duststorms, volcanic ash and tropical cyclones.</li><li><b>SPECI</b> — a special report issued when conditions change significantly between METARs.</li></ul>
${key(['METAR wind is true; tower/ATIS wind is magnetic.', '9999 = 10 km or more; FEW 1–2, SCT 3–4, BKN 5–7, OVC 8 oktas.', 'CAVOK: ≥10 km, no cloud below 5 000 ft (or MSA), no CB/TCU, no significant weather.', 'TAF = forecast; SIGMET = en-route hazards.'])}`,
        bank: [
          { id: 'a', q: 'The wind direction in a METAR is given relative to:', o: ['Magnetic north', 'True north', 'The runway heading', 'Grid north'], a: 1, why: 'METAR wind is in degrees true; tower and ATIS winds are magnetic.' },
          { id: 'b', q: 'In a METAR, "9999" means:', o: ['Visibility 9 999 m exactly', 'Visibility 10 km or more', 'Visibility not reported', 'RVR 9 999 m'], a: 1, why: '9999 indicates visibility of 10 km or more.' },
          { id: 'c', q: '"FEW040" means:', o: ['1–2 oktas at 4 000 ft', '3–4 oktas at 400 ft', '5–7 oktas at 4 000 ft', '1–2 oktas at 40 000 ft'], a: 0, why: 'FEW = 1–2 oktas; 040 = 4 000 ft above aerodrome level.' },
          { id: 'd', q: '"BKN" cloud means:', o: ['1–2 oktas', '3–4 oktas', '5–7 oktas', '8 oktas'], a: 2, why: 'BKN (broken) = 5–7 oktas; OVC = 8 oktas.' },
          { id: 'e', q: '"Q1018" in a METAR is:', o: ['QFE 1018 hPa', 'QNH 1018 hPa', 'Visibility 1 018 m', 'Cloud base 1 018 ft'], a: 1, why: 'The Q group gives QNH in hectopascals.' },
          { id: 'f', q: '"24/05" in a METAR means:', o: ['Wind 240° at 5 kt', 'Temperature 24 °C, dew point 5 °C', 'Runway 24, 5 km visibility', 'Day 24, 05:00 UTC'], a: 1, why: 'The group gives air temperature / dew point in °C.' },
          { id: 'g', q: 'Which condition is part of CAVOK?', o: ['Visibility 5 km or more', 'No cloud below 5 000 ft or the highest MSA, whichever is greater', 'Wind less than 10 kt', 'Temperature above 0 °C'], a: 1, why: 'CAVOK: 10 km+, no cloud below 5 000 ft or highest MSA, no CB/TCU, no significant weather.' },
          { id: 'h', q: 'A SIGMET gives information about:', o: ['Routine aerodrome weather', 'The aerodrome forecast', 'En-route weather hazards such as severe turbulence or thunderstorms', 'Runway braking action'], a: 2, why: 'SIGMET warns of en-route phenomena that may affect the safety of aircraft.' },
        ],
      },
    ],
  },
  // ======================= MODULES 4–9 (outline, content in preparation) =======================
  { id: 'M4', title: 'Navigation', ar: 'الملاحة', ready: false, lessons: [
    { id: 'M4L1', title: 'The Earth, coordinates and charts' }, { id: 'M4L2', title: 'Radio navigation aids: VOR, DME, NDB, ILS' }, { id: 'M4L3', title: 'GNSS and performance-based navigation (PBN)' }] },
  { id: 'M5', title: 'Aircraft', ar: 'الطائرات', ready: false, lessons: [
    { id: 'M5L1', title: 'Principles of flight' }, { id: 'M5L2', title: 'Aircraft types and performance' }, { id: 'M5L3', title: 'Engines, instruments and systems' }] },
  { id: 'M6', title: 'Human Factors', ar: 'العوامل البشرية', ready: false, lessons: [
    { id: 'M6L1', title: 'Human performance and limitations' }, { id: 'M6L2', title: 'Stress, fatigue and workload' }, { id: 'M6L3', title: 'Teamwork, error and threat management' }] },
  { id: 'M7', title: 'Equipment and Systems', ar: 'المعدات والأنظمة', ready: false, lessons: [
    { id: 'M7L1', title: 'Voice communication systems' }, { id: 'M7L2', title: 'Surveillance: PSR, SSR, Mode S, ADS-B' }, { id: 'M7L3', title: 'ATC systems and safety nets' }] },
  { id: 'M8', title: 'Professional Environment', ar: 'بيئة العمل المهنية', ready: false, lessons: [
    { id: 'M8L1', title: 'Radiotelephony and standard phraseology' }, { id: 'M8L2', title: 'Coordination and transfer of control' }, { id: 'M8L3', title: 'Safety management, reporting and just culture' }] },
  { id: 'M9', title: 'Abnormal and Emergency Situations', ar: 'الحالات غير الاعتيادية والطوارئ', ready: false, lessons: [
    { id: 'M9L1', title: 'Emergency phases and the alerting service' }, { id: 'M9L2', title: 'Radio failure and unlawful interference' }, { id: 'M9L3', title: 'Aircraft emergencies: the controller\'s actions' }] },
];

// shared with the Arabic edition (b051-ar.js)
export const FIG = { F_ICAO, F_AIRSPACE, F_ROW, F_SEMI, F_PHASES, F_STRIP, F_VERT, F_WAKE, F_ISA, F_ALT, F_CB, F_MICRO, F_METAR };
export { fig as figure, key as keyBox };
