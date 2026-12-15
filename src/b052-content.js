// 052 — Aerodrome Control (theory): lessons, figures and English question banks.
// Each lesson carries its Arabic edition in `ar`. Local procedures follow the centre's SACA tower lab (runways 28R/28L).
import { KIT } from './b051-content.js';
const { NAVY, BLUE, SKY, OR, GR, OK, svg, fig, box, arrow, defs, plane, key } = KIT;
const RED = '#c8102e', YEL = '#f2c200';
const figA = (n, caption, s) => `<figure><div class="fig" dir="ltr">${s}</div><figcaption><b>الشكل ${n}.</b> ${caption}</figcaption></figure>`;
const keyA = (items) => `<div class="keys"><b>النقاط الرئيسية</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
const en = (t) => `<span class="en">${t}</span>`;

// ---------------- figures ----------------
// SACA aerodrome (schematic). North up: aprons, taxiway A, taxiway B, RWY 28R, RWY 28L.
const CX = { C: 610, D: 520, E: 430, F: 280, G: 200, H: 120 };
const sacaBase = (extra = '') => svg(720, 330,
  `<rect x="0" y="0" width="720" height="330" fill="#f4f7f2"/>` +
  [['Apron 1', 528, 606], ['Apron 2', 438, 512], ['Apron 3', 288, 422], ['Apron 4 (cargo)', 128, 272]].map(([t, a, b]) => `<rect x="${a}" y="22" width="${b - a}" height="50" fill="#dde3ea" stroke="#9aa6b6"/><text x="${(a + b) / 2}" y="${t === 'Apron 3' ? 64 : 52}" text-anchor="middle" font-size="11" fill="${NAVY}">${t}</text>`).join('') +
  `<rect x="346" y="30" width="18" height="18" fill="${OR}"/><text x="355" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="${OR}">TWR</text>` +
  `<line x1="80" y1="92" x2="660" y2="92" stroke="${YEL}" stroke-width="10"/><text x="70" y="96" text-anchor="end" font-weight="700" fill="${NAVY}">A</text>` +
  `<line x1="80" y1="122" x2="660" y2="122" stroke="${YEL}" stroke-width="10"/><text x="70" y="126" text-anchor="end" font-weight="700" fill="${NAVY}">B</text>` +
  Object.entries(CX).map(([t, x]) => `<line x1="${x}" y1="72" x2="${x}" y2="262" stroke="${YEL}" stroke-width="9"/><text x="${x + 9}" y="${t === 'C' || t === 'H' ? 142 : 142}" font-size="12" font-weight="700" fill="${NAVY}">${t}</text>`).join('') +
  `<rect x="90" y="155" width="560" height="26" fill="#4a4f57"/><line x1="100" y1="168" x2="640" y2="168" stroke="#fff" stroke-dasharray="14 10"/>` +
  `<text x="635" y="173" text-anchor="end" fill="#fff" font-weight="700" font-size="13">28R</text><text x="105" y="173" fill="#fff" font-weight="700" font-size="13">10L</text>` +
  `<rect x="90" y="225" width="560" height="26" fill="#4a4f57"/><line x1="100" y1="238" x2="640" y2="238" stroke="#fff" stroke-dasharray="14 10"/>` +
  `<text x="635" y="243" text-anchor="end" fill="#fff" font-weight="700" font-size="13">28L</text><text x="105" y="243" fill="#fff" font-weight="700" font-size="13">10R</text>` +
  `<g transform="translate(690 40)"><path d="M0,-14 L6,6 L0,2 L-6,6 Z" fill="${NAVY}"/><text x="0" y="20" text-anchor="middle" font-size="11" fill="${NAVY}">N</text></g>` +
  `<text x="10" y="318" font-size="11" fill="${GR}">Schematic, not to scale. Runways 28R/28L, heading about 280° (take-off towards the west).</text>` + extra,
  'SACA aerodrome layout (schematic)');

const F_SACA = sacaBase(
  `<path d="M540,168 L180,168" stroke="${BLUE}" stroke-width="3" marker-end="url(#ah2)"/><defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${BLUE}"/></marker></defs>` +
  `<text x="360" y="200" text-anchor="middle" font-size="12" font-weight="600" fill="${BLUE}">departures 28R · IFR arrivals 28R and 28L · circuits and VFR on 28L only</text>` +
  `<text x="360" y="282" text-anchor="middle" font-size="12" fill="${GR}">Ground 121.6 · Tower 118.2 (tower lab)</text>`);

const F_TAXI = sacaBase(
  `<path d="M400,72 L400,92 L610,92 L610,140" fill="none" stroke="${OR}" stroke-width="5" stroke-linejoin="round"/>` +
  plane(400, 64, 180, OR) + `<rect x="598" y="139" width="24" height="5" fill="${RED}"/>` +
  `<text x="470" y="84" font-size="12" font-weight="700" fill="${OR}">via A</text><text x="628" y="108" font-size="12" font-weight="700" fill="${RED}">HP C ↓</text>` +
  `<text x="360" y="200" text-anchor="middle" font-size="12" font-weight="600" fill="${OR}">"SVA123, taxi to holding point C runway 28R via A"</text>`);

const F_CROSS = svg(700, 250, defs() +
  box(10, 20, 150, 60, '1. Vacates 28L|at a connector', SKY) + arrow(160, 50, 185, 50) +
  box(185, 20, 150, 60, '2. Stops at the|28R holding point', '#fdecea', RED) + arrow(335, 50, 360, 50) +
  box(360, 20, 150, 60, '3. Tower: "cross|runway 28R"', '#fff3e9', OR) + arrow(510, 50, 535, 50) +
  box(535, 20, 155, 60, '4. Stops before B,|then Ground 121.6', SKY) +
  `<rect x="10" y="110" width="680" height="34" rx="6" fill="#fff3e9"/><text x="350" y="132" text-anchor="middle" fill="${OR}" font-weight="600">Between the runways the aircraft stays on TOWER 118.2 — only Tower clears runway crossings</text>` +
  `<text x="350" y="175" text-anchor="middle" fill="${GR}" font-size="12">A runway is vacated only when the WHOLE aircraft has passed the runway-holding position on the far side.</text>` +
  `<text x="350" y="200" text-anchor="middle" fill="${NAVY}" font-size="12" font-family="ui-monospace,Menlo,monospace">TWR: SVA123, cross runway 28R at E, report vacated</text>` +
  `<text x="350" y="220" text-anchor="middle" fill="${NAVY}" font-size="12" font-family="ui-monospace,Menlo,monospace">SVA123: Cross runway 28R at E, wilco, SVA123</text>`,
  'Runway crossing at SACA');

const F_HOLD = svg(680, 300,
  `<rect x="0" y="0" width="680" height="300" fill="#f4f7f2"/>` +
  `<rect x="0" y="30" width="680" height="80" fill="#4a4f57"/><line x1="0" y1="70" x2="680" y2="70" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/><text x="20" y="22" font-size="12" fill="${NAVY}" font-weight="600">Runway (markings are WHITE)</text>` +
  `<rect x="300" y="110" width="80" height="190" fill="#8a9099"/><line x1="340" y1="110" x2="340" y2="300" stroke="${YEL}" stroke-width="3"/>` +
  `<line x1="300" y1="150" x2="380" y2="150" stroke="${YEL}" stroke-width="3" stroke-dasharray="8 6"/><line x1="300" y1="158" x2="380" y2="158" stroke="${YEL}" stroke-width="3" stroke-dasharray="8 6"/>` +
  `<line x1="300" y1="166" x2="380" y2="166" stroke="${YEL}" stroke-width="3"/><line x1="300" y1="174" x2="380" y2="174" stroke="${YEL}" stroke-width="3"/>` +
  [306, 318, 330, 342, 354, 366].map((x) => `<circle cx="${x + 4}" cy="186" r="3.5" fill="${RED}"/>`).join('') +
  `<text x="395" y="158" font-size="12" fill="${NAVY}">dashed side: runway</text><text x="395" y="176" font-size="12" fill="${NAVY}" font-weight="600">solid side: aircraft HOLDS here</text><text x="395" y="192" font-size="12" fill="${RED}">stop bar (red lights)</text>` +
  plane(340, 245, 0, NAVY) +
  `<rect x="180" y="190" width="100" height="34" fill="${RED}"/><text x="230" y="213" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">28R-10L</text>` +
  `<rect x="130" y="190" width="40" height="34" fill="#111"/><rect x="134" y="194" width="32" height="26" fill="none" stroke="${YEL}" stroke-width="2"/><text x="150" y="213" text-anchor="middle" fill="${YEL}" font-weight="700" font-size="15">D</text>` +
  `<rect x="480" y="230" width="90" height="34" fill="${YEL}"/><text x="525" y="253" text-anchor="middle" fill="#111" font-weight="700" font-size="15">← B</text>` +
  `<text x="150" y="245" text-anchor="middle" font-size="11" fill="${GR}">location</text><text x="230" y="245" text-anchor="middle" font-size="11" fill="${GR}">mandatory</text><text x="525" y="282" text-anchor="middle" font-size="11" fill="${GR}">direction</text>`,
  'Runway-holding position: pattern A marking, stop bar and signs');

const F_LIGHTS = svg(680, 280,
  `<rect x="0" y="0" width="680" height="190" fill="#0f1b2d"/>` +
  `<rect x="90" y="60" width="520" height="60" fill="#2a3340"/>` +
  Array.from({ length: 12 }, (_, i) => 100 + i * 45).map((x) => `<circle cx="${x}" cy="56" r="3.5" fill="${x > 480 ? '#ffd84d' : '#fff'}"/><circle cx="${x}" cy="124" r="3.5" fill="${x > 480 ? '#ffd84d' : '#fff'}"/>`).join('') +
  Array.from({ length: 6 }, (_, i) => 66 + i * 10).map((y) => `<circle cx="86" cy="${y}" r="3.5" fill="#2bd36b"/><circle cx="614" cy="${y}" r="3.5" fill="#ff3b3b"/>`).join('') +
  `<text x="86" y="40" text-anchor="middle" fill="#2bd36b" font-size="12" font-weight="600">threshold: green</text><text x="614" y="40" text-anchor="middle" fill="#ff6b6b" font-size="12" font-weight="600">end: red</text>` +
  `<text x="300" y="94" text-anchor="middle" fill="#fff" font-size="12">edge lights: white (yellow on the last 600 m)</text>` +
  `<path d="M300,124 L300,185" stroke="#556" stroke-width="14"/>` + [140, 158, 176].map((y) => `<circle cx="292" cy="${y}" r="3" fill="#4da3ff"/><circle cx="308" cy="${y}" r="3" fill="#4da3ff"/><circle cx="300" cy="${y + 6}" r="2.5" fill="#2bd36b"/>`).join('') +
  `<text x="330" y="160" fill="#4da3ff" font-size="12">taxiway edge: blue</text><text x="330" y="176" fill="#2bd36b" font-size="12">taxiway centreline: green</text>` +
  `<text x="20" y="215" fill="${NAVY}" font-weight="600">PAPI (four lights beside the touchdown zone)</text>` +
  [['too high', ['#fff', '#fff', '#fff', '#fff']], ['on slope', ['#fff', '#fff', RED, RED]], ['too low', [RED, RED, RED, RED]]].map(([t, c], i) => `<g transform="translate(${40 + i * 220} 228)"><rect x="0" y="0" width="120" height="26" rx="4" fill="#0f1b2d"/>${c.map((col, j) => `<circle cx="${18 + j * 28}" cy="13" r="8" fill="${col}"/>`).join('')}<text x="60" y="44" text-anchor="middle" font-size="12" fill="${NAVY}">${t}</text></g>`).join(''),
  'Runway and taxiway lighting colours, and the PAPI');

const F_RWYSEP = svg(700, 240, defs() +
  `<text x="20" y="20" fill="${NAVY}" font-weight="600">Take-off: the next departure may roll when the previous one…</text>` +
  `<rect x="60" y="40" width="520" height="30" fill="#4a4f57"/>` + plane(560, 55, 90, OK) + `<path d="M600,50 q30,-20 60,-30" fill="none" stroke="${OK}" stroke-width="2" stroke-dasharray="5 4"/>` + plane(80, 55, 90, BLUE) +
  `<text x="640" y="80" text-anchor="middle" font-size="11" fill="${OK}">has crossed the end</text><text x="640" y="94" text-anchor="middle" font-size="11" fill="${OK}">or started a turn</text>` +
  `<text x="80" y="92" text-anchor="middle" font-size="11" fill="${BLUE}">next departure</text>` +
  `<text x="20" y="135" fill="${NAVY}" font-weight="600">Landing: the arrival may cross the threshold when…</text>` +
  `<rect x="140" y="155" width="520" height="30" fill="#4a4f57"/><line x1="140" y1="150" x2="140" y2="190" stroke="#2bd36b" stroke-width="4"/>` +
  plane(60, 170, 90, BLUE) + `<text x="60" y="205" text-anchor="middle" font-size="11" fill="${BLUE}">arrival on final</text>` +
  `<path d="M420,185 L420,225" stroke="${YEL}" stroke-width="8"/>` + plane(420, 214, 180, OK) +
  `<text x="440" y="218" font-size="11" fill="${OK}">preceding landing aircraft has vacated</text>` +
  `<text x="300" y="148" font-size="11" fill="${GR}">(or the preceding departure has crossed the end or turned)</text>`,
  'Runway separation for departures and arrivals');

const F_CIRCUIT = svg(700, 290, defs() +
  `<rect x="150" y="40" width="400" height="22" fill="#4a4f57"/><text x="520" y="56" fill="#fff" font-weight="700" font-size="12">28L</text><text x="160" y="56" fill="#fff" font-weight="700" font-size="12">10R</text>` +
  `<text x="350" y="16" text-anchor="middle" font-size="11" fill="${GR}">north: runway 28R and the aprons (no circuit on this side)</text>` +
  `<path d="M150,51 L80,51 Q50,51 50,81 L50,200 Q50,230 80,230 L620,230 Q650,230 650,200 L650,81 Q650,51 620,51 L550,51" fill="none" stroke="${OR}" stroke-width="3" stroke-dasharray="8 5"/>` +
  arrow(110, 51, 80, 51, OR) + arrow(50, 150, 50, 190, OR) + arrow(350, 230, 400, 230, OR) + arrow(650, 160, 650, 110, OR) + arrow(600, 51, 570, 51, OR) +
  `<text x="40" y="38" font-size="12" font-weight="600" fill="${NAVY}">upwind / take-off</text><text x="58" y="140" font-size="12" font-weight="600" fill="${NAVY}">crosswind</text>` +
  `<text x="350" y="252" text-anchor="middle" font-size="12" font-weight="600" fill="${NAVY}">downwind — report "downwind"</text>` +
  `<text x="642" y="140" text-anchor="end" font-size="12" font-weight="600" fill="${NAVY}">base — report "base"</text><text x="600" y="80" text-anchor="middle" font-size="12" font-weight="600" fill="${NAVY}">final</text>` +
  plane(250, 230, 90, BLUE) +
  `<text x="350" y="280" text-anchor="middle" font-size="12" fill="${GR}">Left-hand circuit for runway 28L: all turns to the left, circuit on the south side</text>`,
  'Aerodrome traffic circuit, runway 28L');

// ---------------- modules ----------------
export const MODULES = [
  {
    id: 'M1', title: 'The aerodrome and the control tower', ar: 'المطار وبرج المراقبة', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'Aerodrome control service', min: 20,
        objectives: ['Define the manoeuvring area, movement area and aerodrome traffic', 'State the objectives of aerodrome control', 'Describe the tower positions and the SACA runway use'],
        body: `
<h3>Areas of an aerodrome</h3>
<ul><li><b>Manoeuvring area</b> — runways and taxiways used for take-off, landing and taxiing, <b>excluding aprons</b>.</li>
<li><b>Movement area</b> — the manoeuvring area <b>plus the aprons</b>.</li>
<li><b>Aerodrome traffic</b> — all traffic on the manoeuvring area and all aircraft flying in the vicinity of the aerodrome, including the circuit.</li></ul>
<h3>Objectives of aerodrome control</h3>
<p>The aerodrome control tower issues information and clearances to achieve a safe, orderly and expeditious flow of traffic on and around the aerodrome, to prevent collisions between:</p>
<ol><li>aircraft flying in the tower's area of responsibility, including the circuit;</li><li>aircraft on the manoeuvring area;</li><li>aircraft landing and taking off;</li><li>aircraft and vehicles on the manoeuvring area;</li><li>aircraft on the manoeuvring area and obstructions on that area.</li></ol>
<h3>Tower positions</h3>
<ul><li><b>Aerodrome (runway) controller</b> — the runways and the air around the aerodrome.</li><li><b>Ground movement controller</b> — aircraft and vehicles on the manoeuvring area, <b>except the runways</b>.</li><li><b>Clearance delivery</b> — ATC route clearances before start-up (at busy aerodromes).</li></ul>
<h3>Runway designators</h3>
<p>A runway is numbered by its magnetic direction to the nearest 10°, divided by 10: a runway on 280° is <b>28</b>; the opposite end is <b>10</b>. Parallel runways add <b>L</b>, <b>C</b> or <b>R</b> as seen by a pilot on approach — so at SACA, <b>28R</b> is the northern runway and <b>28L</b> the southern.</p>
${fig('1.1', 'The SACA aerodrome used in the tower lab.', F_SACA)}
<h3>SACA local rules (tower lab)</h3>
<ul><li>All departures use <b>28R</b>. IFR arrivals use both runways.</li><li>Circuits and VFR arrivals use <b>28L only</b> — there is no circuit on 28R.</li><li>Frequencies: <b>Ground 121.6</b>, <b>Tower 118.2</b>.</li><li>The aerodrome is in <b>class D</b> airspace: VFR traffic receives traffic information, not separation.</li></ul>
${key(['Manoeuvring area = runways + taxiways; movement area adds the aprons.', 'Aerodrome control prevents collisions in the air nearby and on the manoeuvring area.', 'Ground = taxiways; Tower = runways and the air.', 'SACA: departures 28R; circuits and VFR on 28L.'])}`,
        ar: { title: 'خدمة مراقبة المطار', objectives: ['تعريف منطقة المناورة ومنطقة الحركة وحركة المطار', 'بيان أهداف مراقبة المطار', 'وصف مواقع العمل في البرج واستخدام المدارج في مطار SACA'],
          body: `
<h3>مناطق المطار</h3>
<ul><li><b>منطقة المناورة (${en('Manoeuvring area')})</b>: المدارج والممرات المستخدمة للإقلاع والهبوط والسير، <b>دون ساحات الوقوف</b>.</li>
<li><b>منطقة الحركة (${en('Movement area')})</b>: منطقة المناورة <b>مع ساحات الوقوف</b>.</li>
<li><b>حركة المطار (${en('Aerodrome traffic')})</b>: كل الحركة في منطقة المناورة، وكل الطائرات التي تطير قرب المطار، ومنها الدائرة المرورية.</li></ul>
<h3>أهداف مراقبة المطار</h3>
<p>يصدر برج المراقبة المعلومات والتصاريح لتحقيق تدفق آمن ومنتظم وسريع للحركة على المطار وحوله، ولمنع التصادم بين:</p>
<ol><li>الطائرات التي تطير في منطقة مسؤولية البرج، ومنها الدائرة المرورية؛</li><li>الطائرات في منطقة المناورة؛</li><li>الطائرات الهابطة والمقلعة؛</li><li>الطائرات والمركبات في منطقة المناورة؛</li><li>الطائرات في منطقة المناورة والعوائق الموجودة فيها.</li></ol>
<h3>مواقع العمل في البرج</h3>
<ul><li><b>مراقب المطار (المدرج)</b>: المدارج والأجواء حول المطار.</li><li><b>مراقب الحركة الأرضية (Ground)</b>: الطائرات والمركبات في منطقة المناورة <b>عدا المدارج</b>.</li><li><b>إصدار التصاريح (${en('Clearance delivery')})</b>: تصاريح المسار قبل تشغيل المحركات (في المطارات المزدحمة).</li></ul>
<h3>أرقام المدارج</h3>
<p>يُرقَّم المدرج باتجاهه المغناطيسي مقرباً لأقرب 10° ومقسوماً على 10: المدرج على 280° هو <b>28</b>، وطرفه المقابل <b>10</b>. وتضاف للمدارج المتوازية <b>L</b> أو <b>C</b> أو <b>R</b> كما يراها الطيار في الاقتراب — ففي مطار SACA يكون <b>28R</b> هو المدرج الشمالي و<b>28L</b> الجنوبي.</p>
${figA('1.1', 'مطار SACA المستخدم في معمل البرج.', F_SACA)}
<h3>قواعد SACA المحلية (معمل البرج)</h3>
<ul><li>كل الإقلاعات من <b>28R</b>، وقدوم IFR على المدرجين.</li><li>الدائرة المرورية وقدوم VFR على <b>28L فقط</b>، ولا دائرة على 28R.</li><li>الترددات: <b>Ground 121.6</b> و<b>Tower 118.2</b>.</li><li>المطار في أجواء <b>الفئة D</b>: تتلقى حركة VFR معلومات حركة لا فصلاً.</li></ul>
${keyA(['منطقة المناورة = المدارج + الممرات؛ ومنطقة الحركة تضيف ساحات الوقوف.', 'مراقبة المطار تمنع التصادم في الأجواء القريبة وفي منطقة المناورة.', 'Ground = الممرات؛ Tower = المدارج والأجواء.', 'SACA: الإقلاع من 28R؛ الدائرة وVFR على 28L.'])}` },
        bank: [
          { id: 'a', q: 'The manoeuvring area consists of:', o: ['Runways, taxiways and aprons', 'Runways and taxiways, excluding aprons', 'Aprons only', 'The control zone'], a: 1, why: 'The manoeuvring area is runways and taxiways, excluding aprons.' },
          { id: 'b', q: 'The movement area is:', o: ['The manoeuvring area plus the aprons', 'The runways only', 'The taxiways only', 'The airspace around the aerodrome'], a: 0, why: 'Movement area = manoeuvring area + aprons.' },
          { id: 'c', q: 'Which is an objective of aerodrome control?', o: ['Separating en-route traffic at FL350', 'Preventing collisions between aircraft and vehicles on the manoeuvring area', 'Issuing pilot licences', 'Planning airline schedules'], a: 1, why: 'Aerodrome control prevents collisions between aircraft and vehicles on the manoeuvring area, among others.' },
          { id: 'd', q: 'Aircraft taxiing on taxiways (not on a runway) are normally controlled by:', o: ['The aerodrome (runway) controller', 'The ground movement controller', 'The approach controller', 'The apron fire service'], a: 1, why: 'Ground controls the manoeuvring area except the runways.' },
          { id: 'e', q: 'A runway with a magnetic direction of 093° is numbered:', o: ['93', '09', '10', '27'], a: 1, why: '093° rounds to 090°, divided by 10 = 09.' },
          { id: 'f', q: 'At SACA, which runway is used for all departures?', o: ['28L', '28R', '10L', '10R'], a: 1, why: 'Local rule: all departures from 28R.' },
          { id: 'g', q: 'At SACA, circuit traffic uses:', o: ['28R only', '28L only', 'Both runways', 'Runway 10'], a: 1, why: 'Circuits and VFR arrivals use 28L only; there is no circuit on 28R.' },
          { id: 'h', q: 'The SACA tower lab ground frequency is:', o: ['118.2', '121.6', '121.5', '119.1'], a: 1, why: 'Ground 121.6; Tower 118.2.' },
        ],
      },
      {
        id: 'M1L2', title: 'Aerodrome markings and signs', min: 20,
        objectives: ['Recognise runway and taxiway markings', 'Explain the runway-holding position marking', 'Read mandatory, location and direction signs'],
        body: `
<h3>Colours</h3>
<p><b>Runway markings are white</b>; <b>taxiway markings are yellow</b>. Pilots and drivers use them, but the controller must know them to give clear instructions and to understand reports.</p>
<h3>Runway markings</h3>
<ul><li><b>Designation</b> — the runway number (and L/C/R).</li><li><b>Threshold</b> — longitudinal stripes ("piano keys") showing the start of the runway available for landing.</li><li><b>Centreline</b>, <b>aiming point</b> (two large blocks) and <b>touchdown zone</b> markings.</li><li><b>Runway side stripes</b> mark the edges.</li></ul>
<h3>Runway-holding position</h3>
${fig('1.2', 'Pattern A holding position, stop bar and the three kinds of sign.', F_HOLD)}
<ul><li><b>Pattern A</b> — two solid and two dashed yellow lines across the taxiway. The aircraft holds on the <b>solid</b> side; the dashed side faces the runway.</li><li><b>Pattern B</b> — a "ladder" (two solid lines joined by short bars), used at a holding position protecting an ILS critical or sensitive area.</li><li>An <b>intermediate holding position</b> on a taxiway is a single dashed yellow line.</li></ul>
<h3>Signs</h3>
<table class="t"><tr><th>Sign</th><th>Colours</th><th>Meaning</th></tr>
<tr><td><b>Mandatory instruction</b></td><td>White text on <b>red</b></td><td>Runway designation, holding position, NO ENTRY — do not pass without ATC clearance</td></tr>
<tr><td><b>Location</b></td><td><b>Yellow</b> text on black</td><td>"You are on taxiway D"</td></tr>
<tr><td><b>Direction / destination</b></td><td>Black text on <b>yellow</b></td><td>Which way to taxiway B or to a runway</td></tr></table>
<p>A <b>stop bar</b> — a row of red lights across the taxiway — must never be crossed while lit. The controller switches it off only when the aircraft is cleared to enter or cross.</p>
${key(['Runway markings white; taxiway markings yellow.', 'Pattern A: hold on the solid-line side.', 'Red sign = mandatory; yellow on black = where you are; black on yellow = where to go.', 'Never cross a lit stop bar.'])}`,
        ar: { title: 'علامات المطار ولوحاته', objectives: ['التعرف على علامات المدارج والممرات', 'شرح علامة موقع الانتظار قبل المدرج', 'قراءة اللوحات الإلزامية ولوحات الموقع والاتجاه'],
          body: `
<h3>الألوان</h3>
<p><b>علامات المدرج بيضاء</b>، و<b>علامات الممرات صفراء</b>. يستخدمها الطيارون والسائقون، لكن على المراقب أن يعرفها ليعطي تعليمات واضحة ويفهم البلاغات.</p>
<h3>علامات المدرج</h3>
<ul><li><b>رقم المدرج</b> (ومعه L/C/R).</li><li><b>عتبة المدرج (${en('threshold')})</b>: خطوط طولية («مفاتيح البيانو») تبين بداية الجزء المتاح للهبوط.</li><li>علامات <b>خط المنتصف</b> و<b>نقطة التصويب</b> (كتلتان كبيرتان) و<b>منطقة الملامسة</b>.</li><li>خطوط <b>جانبية</b> تحدد حافتي المدرج.</li></ul>
<h3>موقع الانتظار قبل المدرج</h3>
${figA('1.2', 'موقع انتظار من النمط A، وقضيب التوقف، وأنواع اللوحات الثلاثة.', F_HOLD)}
<ul><li><b>النمط A</b>: خطان متصلان وخطان متقطعان باللون الأصفر عبر الممر. تنتظر الطائرة على جهة الخطين <b>المتصلين</b>، والجهة المتقطعة نحو المدرج.</li><li><b>النمط B</b>: «سلّم» (خطان متصلان بينهما قضبان قصيرة)، عند موقع انتظار يحمي المنطقة الحرجة أو الحساسة لـ ILS.</li><li><b>موقع الانتظار الوسيط</b> على الممر خط أصفر متقطع واحد.</li></ul>
<h3>اللوحات</h3>
<table class="t"><tr><th>اللوحة</th><th>الألوان</th><th>المعنى</th></tr>
<tr><td><b>إلزامية</b></td><td>كتابة بيضاء على <b>أحمر</b></td><td>رقم المدرج، موقع الانتظار، ممنوع الدخول — لا تتجاوزها دون تصريح</td></tr>
<tr><td><b>موقع</b></td><td>كتابة <b>صفراء</b> على أسود</td><td>«أنت على الممر D»</td></tr>
<tr><td><b>اتجاه / وجهة</b></td><td>كتابة سوداء على <b>أصفر</b></td><td>الطريق إلى الممر B أو إلى مدرج</td></tr></table>
<p><b>قضيب التوقف (${en('stop bar')})</b> صف من الأضواء الحمراء عبر الممر، ولا يُعبر أبداً وهو مضاء. ويطفئه المراقب فقط عند التصريح للطائرة بالدخول أو العبور.</p>
${keyA(['علامات المدرج بيضاء؛ وعلامات الممرات صفراء.', 'النمط A: الانتظار على جهة الخطين المتصلين.', 'اللوحة الحمراء = إلزامية؛ أصفر على أسود = أين أنت؛ أسود على أصفر = إلى أين.', 'لا يُعبر قضيب توقف مضاء أبداً.'])}` },
        bank: [
          { id: 'a', q: 'Runway markings are:', o: ['Yellow', 'White', 'Blue', 'Red'], a: 1, why: 'Runway markings are white; taxiway markings are yellow.' },
          { id: 'b', q: 'Taxiway markings are:', o: ['White', 'Yellow', 'Green', 'Red'], a: 1, why: 'Taxiway markings, including holding positions, are yellow.' },
          { id: 'c', q: 'At a pattern A runway-holding position, the aircraft holds on the side of the:', o: ['Dashed lines', 'Solid lines', 'Runway centreline', 'Stop bar only'], a: 1, why: 'The solid lines face the aircraft; it must not cross to the dashed side without clearance.' },
          { id: 'd', q: 'A mandatory instruction sign has:', o: ['Black text on yellow', 'Yellow text on black', 'White text on red', 'Red text on white'], a: 2, why: 'Mandatory signs are white on red.' },
          { id: 'e', q: 'A location sign (telling you which taxiway you are on) has:', o: ['Yellow text on black', 'Black text on yellow', 'White text on red', 'White text on blue'], a: 0, why: 'Location signs are yellow on black.' },
          { id: 'f', q: 'A direction sign has:', o: ['Yellow text on black', 'Black text on yellow', 'White text on red', 'Green text on white'], a: 1, why: 'Direction and destination signs are black on yellow.' },
          { id: 'g', q: 'The "piano key" stripes at the start of a runway mark the:', o: ['Taxiway entrance', 'Threshold', 'Aiming point', 'Holding position'], a: 1, why: 'Threshold markings are longitudinal stripes.' },
          { id: 'h', q: 'A lit stop bar across a taxiway means:', o: ['Proceed with caution', 'Stop — do not cross until the stop bar is switched off with a clearance', 'Speed up', 'The runway is closed permanently'], a: 1, why: 'A lit stop bar must never be crossed.' },
        ],
      },
      {
        id: 'M1L3', title: 'Aerodrome lighting and visual aids', min: 15,
        objectives: ['State the colours of runway and taxiway lights', 'Interpret a PAPI', 'Describe stop bars and runway guard lights'],
        body: `
<h3>Runway lights</h3>
<ul><li><b>Edge lights</b> — white; on an instrument runway the last 600 m are <b>yellow</b> (caution zone).</li><li><b>Threshold lights</b> — <b>green</b>, seen by the landing aircraft.</li><li><b>Runway end lights</b> — <b>red</b>.</li><li><b>Centreline lights</b> — white, then alternate red and white from 900 m to 300 m before the end, then red for the last 300 m.</li><li><b>Approach lighting</b> leads the pilot to the threshold in low visibility.</li></ul>
<h3>Taxiway lights</h3>
<ul><li><b>Edge lights</b> — <b>blue</b>.</li><li><b>Centreline lights</b> — <b>green</b> (alternating green and yellow where they cross a runway or an ILS area).</li><li><b>Stop bars</b> — red lights across the taxiway at a holding position.</li><li><b>Runway guard lights</b> — pairs of <b>flashing yellow</b> lights warning that the runway is ahead.</li></ul>
${fig('1.3', 'Lighting colours and the PAPI.', F_LIGHTS)}
<h3>PAPI — precision approach path indicator</h3>
<p>Four lights beside the touchdown zone show the pilot whether the aircraft is on the approach slope (about 3°):</p>
<ul><li><b>2 white + 2 red</b> — on slope.</li><li><b>3 white + 1 red</b> — slightly high; <b>4 white</b> — too high.</li><li><b>1 white + 3 red</b> — slightly low; <b>4 red</b> — too low.</li></ul>
<h3>Why the controller cares</h3>
<p>The tower switches and checks the aerodrome lighting, sets the intensity for the conditions, and must tell pilots about any light failure (for example, "PAPI runway 28L unserviceable").</p>
${key(['Threshold green, end red, edges white.', 'Taxiway edge blue, centreline green.', 'PAPI: two white, two red = on slope; all red = too low.', 'Report lighting failures to pilots.'])}`,
        ar: { title: 'إنارة المطار والمساعدات البصرية', objectives: ['بيان ألوان إنارة المدارج والممرات', 'قراءة مؤشر PAPI', 'وصف قضبان التوقف وأضواء حماية المدرج'],
          body: `
<h3>إنارة المدرج</h3>
<ul><li><b>أضواء الحافة</b>: بيضاء، وفي المدرج الآلي تكون آخر 600 م <b>صفراء</b> (منطقة تحذير).</li><li><b>أضواء العتبة</b>: <b>خضراء</b> يراها الطيار الهابط.</li><li><b>أضواء نهاية المدرج</b>: <b>حمراء</b>.</li><li><b>أضواء خط المنتصف</b>: بيضاء، ثم حمراء وبيضاء بالتناوب من 900 م إلى 300 م قبل النهاية، ثم حمراء في آخر 300 م.</li><li><b>إنارة الاقتراب</b> تقود الطيار إلى العتبة في الرؤية المنخفضة.</li></ul>
<h3>إنارة الممرات</h3>
<ul><li><b>أضواء الحافة</b>: <b>زرقاء</b>.</li><li><b>أضواء خط المنتصف</b>: <b>خضراء</b> (خضراء وصفراء بالتناوب عند عبور مدرج أو منطقة ILS).</li><li><b>قضبان التوقف</b>: أضواء حمراء عبر الممر عند موقع الانتظار.</li><li><b>أضواء حماية المدرج</b>: أزواج من الأضواء <b>الصفراء الوامضة</b> تحذر من المدرج أمامك.</li></ul>
${figA('1.3', 'ألوان الإنارة ومؤشر PAPI.', F_LIGHTS)}
<h3>مؤشر PAPI</h3>
<p>أربعة أضواء بجانب منطقة الملامسة تبين للطيار هل الطائرة على مسار الاقتراب (نحو 3°):</p>
<ul><li><b>2 أبيض + 2 أحمر</b>: على المسار.</li><li><b>3 أبيض + 1 أحمر</b>: أعلى قليلاً؛ <b>4 أبيض</b>: أعلى كثيراً.</li><li><b>1 أبيض + 3 أحمر</b>: أدنى قليلاً؛ <b>4 أحمر</b>: أدنى كثيراً.</li></ul>
<h3>أهميتها للمراقب</h3>
<p>يشغّل البرج إنارة المطار ويتحقق منها، ويضبط شدتها حسب الظروف، وعليه إبلاغ الطيارين بأي عطل في الإنارة (مثل ${en('"PAPI runway 28L unserviceable"')}).</p>
${keyA(['العتبة خضراء، والنهاية حمراء، والحواف بيضاء.', 'حافة الممر زرقاء، وخط منتصفه أخضر.', 'PAPI: أبيضان وأحمران = على المسار؛ كلها حمراء = منخفض جداً.', 'أبلغ الطيارين بأعطال الإنارة.'])}` },
        bank: [
          { id: 'a', q: 'Runway threshold lights are:', o: ['Red', 'Green', 'Blue', 'Yellow'], a: 1, why: 'Threshold lights are green.' },
          { id: 'b', q: 'Runway end lights are:', o: ['Red', 'Green', 'White', 'Blue'], a: 0, why: 'Runway end lights are red.' },
          { id: 'c', q: 'Taxiway edge lights are:', o: ['White', 'Green', 'Blue', 'Red'], a: 2, why: 'Taxiway edge lights are blue.' },
          { id: 'd', q: 'Taxiway centreline lights are normally:', o: ['Blue', 'Green', 'White', 'Red'], a: 1, why: 'Taxiway centreline lights are green.' },
          { id: 'e', q: 'A pilot sees two white and two red PAPI lights. The aircraft is:', o: ['Too high', 'On the approach slope', 'Too low', 'Off the centreline'], a: 1, why: 'Two white and two red = on slope.' },
          { id: 'f', q: 'A pilot sees four red PAPI lights. The aircraft is:', o: ['Too high', 'Slightly high', 'On slope', 'Too low'], a: 3, why: 'All red = too low.' },
          { id: 'g', q: 'Pairs of flashing yellow lights at a taxiway holding position are:', o: ['Stop bars', 'Runway guard lights', 'Approach lights', 'Taxiway edge lights'], a: 1, why: 'Runway guard lights warn that a runway is ahead.' },
          { id: 'h', q: 'On an instrument runway, the last 600 m of the edge lights are:', o: ['Blue', 'Green', 'Yellow', 'Off'], a: 2, why: 'The last 600 m are yellow as a caution zone.' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'Ground movement', ar: 'الحركة الأرضية', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'Taxi clearances', min: 20,
        objectives: ['State the contents of a taxi clearance', 'Apply the rule for taxi routes that cross a runway', 'List the taxi instructions that must be read back'],
        body: `
<h3>Before taxi</h3>
<p>The ground controller approves <b>start-up</b> and <b>push-back</b>, normally after the ATC route clearance has been delivered. Push-back is approved only when it will not conflict with other aircraft or vehicles behind the stand.</p>
<h3>Contents of a taxi clearance</h3>
<ul><li><b>Taxi limit</b> — where the aircraft must stop (e.g. a holding point).</li><li><b>Route</b> — the taxiways to follow.</li><li><b>Hold-short instructions</b> where needed.</li><li>Runway in use and other information (QNH, wind) when not received from ATIS.</li></ul>
${fig('2.1', 'A taxi clearance at SACA.', F_TAXI)}
<h3>Routes that cross a runway</h3>
<p>When a taxi clearance contains a taxi limit <b>beyond a runway</b>, it must contain either an <b>explicit clearance to cross</b> that runway or an <b>instruction to hold short</b> of it. "Taxi to the apron" never includes permission to cross a runway on the way.</p>
<h3>Read-back</h3>
<p>Pilots must read back instructions to <b>hold short</b> of, <b>cross</b>, <b>enter</b> or <b>taxi on</b> any runway, and the runway in use. The ground controller listens to the read-back and corrects any error at once.</p>
<h3>Phraseology</h3>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">SVA123, push-back approved, facing west<br>SVA123, taxi to holding point C runway 28R via A<br>SVA123, hold short of runway 28R<br>SVA123, give way to the A320 passing left to right on A<br>SVA123, at holding point C contact Tower 118.2</p>
${key(['Taxi clearance = limit + route + hold-short instructions.', 'A taxi limit beyond a runway needs "cross" or "hold short".', 'Hold short, cross, enter and taxi-on-runway instructions must be read back.', 'Ground hands the aircraft to Tower at the runway holding point.'])}`,
        ar: { title: 'تصاريح السير', objectives: ['بيان محتويات تصريح السير', 'تطبيق قاعدة مسارات السير التي تعبر مدرجاً', 'تعداد تعليمات السير التي يجب إعادتها'],
          body: `
<h3>قبل السير</h3>
<p>يوافق مراقب الحركة الأرضية على <b>تشغيل المحركات</b> و<b>الدفع للخلف (${en('push-back')})</b>، عادة بعد تسليم تصريح المسار. ولا يوافق على الدفع للخلف إلا إذا لم يتعارض مع طائرات أو مركبات خلف موقف الطائرة.</p>
<h3>محتويات تصريح السير</h3>
<ul><li><b>حد السير</b>: أين يجب أن تتوقف الطائرة (مثل نقطة انتظار).</li><li><b>المسار</b>: الممرات التي تسلكها.</li><li><b>تعليمات الانتظار قبل</b> ما يلزم (${en('hold short')}).</li><li>المدرج المستخدم ومعلومات أخرى (QNH، الريح) إذا لم يتلقها الطيار من ATIS.</li></ul>
${figA('2.1', 'تصريح سير في مطار SACA.', F_TAXI)}
<h3>المسارات التي تعبر مدرجاً</h3>
<p>إذا كان حد السير <b>بعد مدرج</b> فيجب أن يتضمن التصريح إما <b>تصريحاً صريحاً بعبور</b> المدرج أو <b>تعليمة بالانتظار قبله</b>. فعبارة «سِر إلى ساحة الوقوف» لا تعني أبداً الإذن بعبور مدرج في الطريق.</p>
<h3>الإعادة</h3>
<p>يجب على الطيار إعادة تعليمات <b>الانتظار قبل</b> أي مدرج أو <b>عبوره</b> أو <b>دخوله</b> أو <b>السير عليه</b>، والمدرج المستخدم. ويستمع مراقب الحركة الأرضية إلى الإعادة ويصحح أي خطأ فوراً.</p>
<h3>العبارات</h3>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">SVA123, push-back approved, facing west<br>SVA123, taxi to holding point C runway 28R via A<br>SVA123, hold short of runway 28R<br>SVA123, give way to the A320 passing left to right on A<br>SVA123, at holding point C contact Tower 118.2</p>
${keyA(['تصريح السير = الحد + المسار + تعليمات الانتظار قبل.', 'حد سير بعد مدرج يحتاج «اعبر» أو «انتظر قبل».', 'تعليمات الانتظار قبل المدرج وعبوره ودخوله والسير عليه يجب إعادتها.', 'يحوّل Ground الطائرة إلى Tower عند نقطة الانتظار.'])}` },
        bank: [
          { id: 'a', q: 'A taxi clearance must contain:', o: ['The flight level', 'A taxi limit and the route', 'The destination weather', 'The SSR code only'], a: 1, why: 'A taxi clearance contains the taxi limit and the route, with hold-short instructions where needed.' },
          { id: 'b', q: 'A taxi clearance whose limit is beyond a runway must include:', o: ['Nothing extra', 'An explicit clearance to cross or an instruction to hold short of that runway', 'The take-off clearance', 'A conditional clearance'], a: 1, why: 'A runway may never be crossed without an explicit clearance.' },
          { id: 'c', q: 'Which taxi instruction must be read back?', o: ['Give way to the vehicle', 'Hold short of runway 28R', 'Good morning', 'Expect delay'], a: 1, why: 'Hold-short, cross, enter and taxi-on-runway instructions must be read back.' },
          { id: 'd', q: 'Push-back is approved by:', o: ['The approach controller', 'The ground (or apron) controller', 'The pilot alone', 'The fire service'], a: 1, why: 'Ground or apron control approves push-back when it is safe.' },
          { id: 'e', q: '"Taxi to the apron" for an arriving aircraft that must cross 28R means:', o: ['It may cross 28R', 'It may not cross 28R without a separate clearance', 'It must use runway 28L', 'It must stop on 28R'], a: 1, why: 'Permission to cross a runway is never implied.' },
          { id: 'f', q: 'At SACA, a departing aircraft at holding point C is normally told to:', o: ['Contact Tower 118.2', 'Contact Approach', 'Stay with Ground for take-off', 'Switch off the transponder'], a: 0, why: 'Ground hands the departure to Tower 118.2 at the runway holding point.' },
          { id: 'g', q: 'A pilot reads back "cross runway 28R" when the instruction was "hold short of runway 28R". The controller must:', o: ['Ignore it', 'Correct the read-back immediately', 'Wait for the next call', 'Clear the aircraft to cross'], a: 1, why: 'Every read-back error must be corrected at once.' },
          { id: 'h', q: 'The taxi limit is:', o: ['The maximum taxi speed', 'The point where the aircraft must stop', 'The runway length', 'The time allowed for taxi'], a: 1, why: 'The taxi limit is the point to which the aircraft is cleared to taxi.' },
        ],
      },
      {
        id: 'M2L2', title: 'Runway crossings and holding points', min: 15,
        objectives: ['Describe the SACA runway-crossing procedure', 'State when a runway is vacated', 'Use the correct crossing phraseology'],
        body: `
<h3>Why crossings matter</h3>
<p>Every runway crossing puts an aircraft on an active runway. Crossings must be cleared by the controller who is responsible for that runway — the <b>Tower</b> — so that the same person knows about every take-off, landing and crossing.</p>
<h3>The SACA procedure</h3>
<p>Arrivals on 28L must cross 28R to reach the aprons.</p>
${fig('2.2', 'Runway crossing at SACA.', F_CROSS)}
<ol><li>The aircraft vacates 28L and stops at the 28R holding point.</li><li>It stays with (or changes to) <b>Tower 118.2</b> and requests to cross.</li><li>Tower clears it to cross. Between the runways it remains on <b>Tower</b>.</li><li>After crossing it stops <b>before taxiway B</b> and changes to <b>Ground 121.6</b> for taxi to the stand.</li></ol>
<h3>When is a runway vacated?</h3>
<p>Only when the <b>whole aircraft</b> is beyond the runway-holding position on the far side. A tail still over the holding line means the runway is still occupied.</p>
<h3>Rules for the controller</h3>
<ul><li>Never clear a crossing in front of an aircraft cleared to land or take off unless the crossing will be complete in good time.</li><li>Use the runway number in every crossing instruction and require a read-back.</li><li>Ask the aircraft to <b>report vacated</b> when you cannot see it.</li><li>Switch off the stop bar only for the aircraft you have cleared.</li></ul>
${key(['Only Tower clears runway crossings.', 'At SACA: cross 28R on Tower, stop before B, then Ground 121.6.', 'Vacated = whole aircraft past the far holding position.', 'Crossing instructions are read back.'])}`,
        ar: { title: 'عبور المدارج ونقاط الانتظار', objectives: ['وصف إجراء عبور المدرج في مطار SACA', 'بيان متى يُعتبر المدرج قد أُخلي', 'استخدام العبارات الصحيحة للعبور'],
          body: `
<h3>لماذا العبور مهم</h3>
<p>كل عبور لمدرج يضع طائرة على مدرج نشط. لذلك يجب أن يصرّح بالعبور المراقب المسؤول عن ذلك المدرج — أي <b>البرج</b> — ليعرف الشخص نفسه بكل إقلاع وهبوط وعبور.</p>
<h3>إجراء SACA</h3>
<p>الطائرات الهابطة على 28L يجب أن تعبر 28R للوصول إلى ساحات الوقوف.</p>
${figA('2.2', 'عبور المدرج في مطار SACA.', F_CROSS)}
<ol><li>تخلي الطائرة 28L وتتوقف عند نقطة الانتظار قبل 28R.</li><li>تبقى على <b>Tower 118.2</b> (أو تنتقل إليه) وتطلب العبور.</li><li>يصرّح لها البرج بالعبور، وتبقى بين المدرجين على <b>Tower</b>.</li><li>بعد العبور تتوقف <b>قبل الممر B</b> وتنتقل إلى <b>Ground 121.6</b> للسير إلى الموقف.</li></ol>
<h3>متى يُعتبر المدرج قد أُخلي؟</h3>
<p>فقط عندما تتجاوز <b>الطائرة كلها</b> موقع الانتظار على الجهة الأخرى. فإن بقي الذيل فوق خط الانتظار فالمدرج ما زال مشغولاً.</p>
<h3>قواعد للمراقب</h3>
<ul><li>لا تصرّح بعبور أمام طائرة مصرّح لها بالهبوط أو الإقلاع إلا إذا كان العبور سينتهي في وقت كافٍ.</li><li>اذكر رقم المدرج في كل تعليمة عبور واطلب إعادتها.</li><li>اطلب من الطائرة <b>الإبلاغ عن الإخلاء</b> إذا لم تكن تراها.</li><li>أطفئ قضيب التوقف للطائرة التي صرّحت لها فقط.</li></ul>
${keyA(['البرج وحده يصرّح بعبور المدارج.', 'في SACA: عبور 28R على Tower، والتوقف قبل B، ثم Ground 121.6.', 'الإخلاء = تجاوز الطائرة كلها لموقع الانتظار المقابل.', 'تعليمات العبور تُعاد.'])}` },
        bank: [
          { id: 'a', q: 'At SACA, runway crossings are cleared by:', o: ['Ground', 'Tower', 'Approach', 'The pilot'], a: 1, why: 'Only Tower clears runway crossings.' },
          { id: 'b', q: 'At SACA, an aircraft crossing 28R stays on which frequency between the runways?', o: ['Ground 121.6', 'Tower 118.2', 'Approach', 'Emergency 121.5'], a: 1, why: 'Between the runways the aircraft remains on Tower.' },
          { id: 'c', q: 'After crossing 28R at SACA, the aircraft stops:', o: ['On runway 28R', 'Before taxiway B, then contacts Ground', 'On taxiway A', 'At the threshold of 28L'], a: 1, why: 'It stops before B and changes to Ground 121.6.' },
          { id: 'd', q: 'A runway is vacated when:', o: ['The nose wheel leaves the runway', 'The whole aircraft is beyond the runway-holding position', 'The pilot says "turning off"', 'The aircraft is on any taxiway'], a: 1, why: 'The entire aircraft must be past the holding position.' },
          { id: 'e', q: 'Which is the correct crossing instruction?', o: ['SVA123, go across', 'SVA123, cross runway 28R at E, report vacated', 'SVA123, runway is yours', 'SVA123, continue'], a: 1, why: 'Use "cross runway (number)" with the runway designator.' },
          { id: 'f', q: 'A runway crossing instruction:', o: ['Need not be read back', 'Must be read back', 'Is given by Ground only', 'Is given by Approach'], a: 1, why: 'Crossing instructions are on the read-back list.' },
          { id: 'g', q: 'Why are arrivals on 28L at SACA required to cross 28R?', o: ['Because 28R is closed', 'Because 28R lies between 28L and the aprons', 'Because of the wind', 'Because of noise'], a: 1, why: 'The aprons are on the north side; 28R is between 28L and them.' },
          { id: 'h', q: 'The stop bar at the 28R holding point should be switched off:', o: ['Permanently in daylight', 'Only for the aircraft that has been cleared to cross', 'Whenever the pilot asks', 'Never'], a: 1, why: 'The stop bar protects the runway until the specific clearance is given.' },
        ],
      },
      {
        id: 'M2L3', title: 'Runway incursions and conditional clearances', min: 20,
        objectives: ['Define a runway incursion and its common causes', 'Apply the rules for conditional clearances', 'Use "line up and wait" and the word "take-off" correctly'],
        body: `
<h3>Runway incursion</h3>
<p>A runway incursion is <b>any occurrence at an aerodrome involving the incorrect presence of an aircraft, vehicle or person on the protected area of a surface designated for landing and take-off</b>. It is one of the most serious risks at any aerodrome.</p>
<p>Common causes: pilots or drivers misunderstanding a clearance, read-back errors not corrected, controllers forgetting an aircraft on the runway, similar call signs, and poor visibility.</p>
<h3>Prevention</h3>
<ul><li>Use standard phraseology, full call signs and the runway number.</li><li>Insist on read-backs — and <b>listen</b> to them.</li><li>Use memory aids: a strip in the "runway occupied" bay, a blocking strip for a closed runway.</li><li>Scan the runway before every clearance to land, take off, enter or cross.</li></ul>
<h3>The word "take-off"</h3>
<p>Use the word <b>TAKE-OFF</b> only when clearing an aircraft for take-off or cancelling a take-off clearance. At all other times say <b>DEPARTURE</b> ("expect departure in two minutes").</p>
<h3>Line up and wait</h3>
<p>"<b>Line up and wait</b>" puts the aircraft on the runway without permission to take off. Do not leave it there long, and never forget it while clearing another aircraft to land on the same runway.</p>
<h3>Conditional clearances</h3>
<p>A conditional clearance depends on another movement. It is given only when <b>both the controller and the pilot can see</b> the aircraft or vehicle concerned, and it is given in this order:</p>
<ol><li>call sign;</li><li>the condition;</li><li>the clearance;</li><li>a brief reiteration of the condition.</li></ol>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">SVA123, behind landing A320 on short final, line up runway 28R behind</p>
${key(['Runway incursion = incorrect presence on the runway protected area.', 'Scan, read back, memory aids, full call signs.', '"Take-off" only in a take-off clearance or its cancellation.', 'Conditional clearance: call sign, condition, clearance, condition again — only if both can see the traffic.'])}`,
        ar: { title: 'التوغل على المدارج والتصاريح المشروطة', objectives: ['تعريف التوغل على المدرج وأسبابه الشائعة', 'تطبيق قواعد التصاريح المشروطة', 'استخدام «Line up and wait» وكلمة «take-off» بشكل صحيح'],
          body: `
<h3>التوغل على المدرج (${en('Runway incursion')})</h3>
<p>التوغل على المدرج هو <b>أي حدث في المطار فيه وجود غير صحيح لطائرة أو مركبة أو شخص على المنطقة المحمية لسطح مخصص للهبوط والإقلاع</b>. وهو من أخطر المخاطر في أي مطار.</p>
<p>أسبابه الشائعة: سوء فهم الطيار أو السائق للتصريح، وأخطاء إعادة لم تُصحَّح، ونسيان المراقب لطائرة على المدرج، وتشابه النداءات، وضعف الرؤية.</p>
<h3>الوقاية</h3>
<ul><li>استخدم العبارات القياسية والنداء الكامل ورقم المدرج.</li><li>اطلب الإعادة — و<b>استمع</b> إليها.</li><li>استخدم وسائل التذكير: شريط في خانة «المدرج مشغول»، وشريط حجب للمدرج المغلق.</li><li>امسح المدرج بنظرك قبل كل تصريح بالهبوط أو الإقلاع أو الدخول أو العبور.</li></ul>
<h3>كلمة «take-off»</h3>
<p>استخدم كلمة <b>TAKE-OFF</b> فقط عند التصريح بالإقلاع أو إلغاء تصريح الإقلاع. وفي غير ذلك قل <b>DEPARTURE</b> (${en('"expect departure in two minutes"')}).</p>
<h3>Line up and wait</h3>
<p>عبارة <b>«${en('Line up and wait')}»</b> تضع الطائرة على المدرج دون إذن بالإقلاع. لا تتركها طويلاً، ولا تنسها أبداً وأنت تصرّح لطائرة أخرى بالهبوط على المدرج نفسه.</p>
<h3>التصاريح المشروطة</h3>
<p>التصريح المشروط يعتمد على حركة أخرى. ولا يُعطى إلا إذا كان <b>المراقب والطيار كلاهما يريان</b> الطائرة أو المركبة المعنية، ويُعطى بهذا الترتيب:</p>
<ol><li>النداء؛</li><li>الشرط؛</li><li>التصريح؛</li><li>تكرار مختصر للشرط.</li></ol>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">SVA123, behind landing A320 on short final, line up runway 28R behind</p>
${keyA(['التوغل = وجود غير صحيح على المنطقة المحمية للمدرج.', 'المسح، والإعادة، ووسائل التذكير، والنداء الكامل.', '«take-off» فقط في تصريح الإقلاع أو إلغائه.', 'التصريح المشروط: النداء، الشرط، التصريح، الشرط مرة أخرى — فقط إذا رأى الاثنان الحركة.'])}` },
        bank: [
          { id: 'a', q: 'A runway incursion is:', o: ['Any landing in strong wind', 'The incorrect presence of an aircraft, vehicle or person on the protected area of a runway', 'A late take-off', 'A go-around'], a: 1, why: 'This is the ICAO definition of a runway incursion.' },
          { id: 'b', q: 'The word "TAKE-OFF" should be used only when:', o: ['Giving any departure information', 'Clearing an aircraft for take-off or cancelling a take-off clearance', 'Talking to vehicles', 'Giving the expected departure time'], a: 1, why: 'At other times use "departure".' },
          { id: 'c', q: 'The correct order of a conditional clearance is:', o: ['Clearance, call sign, condition', 'Call sign, condition, clearance, reiteration of the condition', 'Condition, clearance, call sign', 'Call sign, clearance, condition'], a: 1, why: 'Call sign — condition — clearance — brief reiteration of the condition.' },
          { id: 'd', q: 'A conditional clearance may be given only when:', o: ['It is daytime', 'Both the controller and the pilot can see the traffic concerned', 'The runway is closed', 'The pilot asks for it'], a: 1, why: 'Both must be able to see the aircraft or vehicle in the condition.' },
          { id: 'e', q: '"Line up and wait" means:', o: ['Cleared for take-off', 'Enter the runway and line up, but do not take off', 'Hold short of the runway', 'Vacate the runway'], a: 1, why: 'The aircraft lines up but has no take-off clearance.' },
          { id: 'f', q: 'Which practice best prevents a controller forgetting an aircraft lined up on the runway?', o: ['Relying on memory', 'Using a memory aid such as a strip in the runway bay', 'Speaking faster', 'Switching off the runway lights'], a: 1, why: 'Physical memory aids protect against forgetting.' },
          { id: 'g', q: 'Before clearing an aircraft to land, the tower controller should:', o: ['Scan the runway to check it is clear', 'Ask Approach', 'Change frequency', 'Switch on the stop bars'], a: 0, why: 'Always scan the runway before a runway clearance.' },
          { id: 'h', q: 'Which phrase is correct when the controller only wants to give a departure estimate?', o: ['Expect take-off in two minutes', 'Expect departure in two minutes', 'Take-off soon', 'Cleared take-off in two minutes'], a: 1, why: 'Use "departure", not "take-off", outside take-off clearances.' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'Runway operations', ar: 'عمليات المدرج', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Take-off clearance and runway separation', min: 20,
        objectives: ['State when a departure may start its take-off roll', 'Give a take-off clearance and cancel it correctly', 'Apply wake turbulence time separation for departures'],
        body: `
<h3>Runway separation for departures</h3>
<p>A departing aircraft is not normally permitted to start its take-off until:</p>
<ul><li>the <b>preceding departing aircraft</b> has crossed the end of the runway in use <b>or has started a turn</b>; or</li><li>all <b>preceding landing aircraft</b> are <b>clear of the runway</b>.</li></ul>
${fig('3.1', 'Runway separation for departures and arrivals.', F_RWYSEP)}
<h3>The take-off clearance</h3>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">SVA123, wind 300 degrees 12 knots, runway 28R, cleared for take-off</p>
<p>It contains the call sign, the <b>surface wind</b>, the <b>runway</b> and the words <b>"cleared for take-off"</b>. Where traffic requires it, use "<b>cleared for immediate take-off</b>": the aircraft must take off without delay.</p>
<h3>Cancelling and stopping</h3>
<ul><li>Aircraft not yet rolling: "<b>hold position, cancel take-off, I say again, cancel take-off</b>".</li><li>Aircraft already rolling: "<b>stop immediately</b>" (repeated). Use this only when continuing would be more dangerous — a high-speed stop has its own risks.</li></ul>
<h3>Wake turbulence for departures</h3>
<p>A minimum of <b>2 minutes</b> is applied between a LIGHT or MEDIUM aircraft taking off behind a HEAVY aircraft, and a LIGHT aircraft behind a MEDIUM aircraft, when they use the same runway. It becomes <b>3 minutes</b> when the following aircraft takes off from an intermediate part of the runway.</p>
<h3>Before every take-off clearance</h3>
<p>Check the runway is clear, the previous departure is far enough, no aircraft is on short final that would be affected, and the departure is coordinated with Approach as your procedures require.</p>
${key(['Next departure rolls when the previous one has crossed the end or turned, or landing traffic has vacated.', 'Take-off clearance: call sign, wind, runway, "cleared for take-off".', 'Cancel before the roll; "stop immediately" only when really necessary.', 'Wake: 2 min behind a heavier aircraft; 3 min from an intermediate part.'])}`,
        ar: { title: 'تصريح الإقلاع وفصل المدرج', objectives: ['بيان متى يجوز للطائرة المغادرة بدء الإقلاع', 'إعطاء تصريح الإقلاع وإلغاؤه بشكل صحيح', 'تطبيق الفصل الزمني للاضطراب الخلفي في الإقلاع'],
          body: `
<h3>فصل المدرج للطائرات المغادرة</h3>
<p>لا يُسمح للطائرة المغادرة عادة ببدء الإقلاع حتى:</p>
<ul><li>تعبر <b>الطائرة المغادرة السابقة</b> نهاية المدرج المستخدم <b>أو تبدأ انعطافاً</b>؛ أو</li><li>تكون كل <b>الطائرات الهابطة السابقة</b> قد <b>أخلت المدرج</b>.</li></ul>
${figA('3.1', 'فصل المدرج للطائرات المغادرة والقادمة.', F_RWYSEP)}
<h3>تصريح الإقلاع</h3>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">SVA123, wind 300 degrees 12 knots, runway 28R, cleared for take-off</p>
<p>يتضمن النداء، و<b>الريح السطحية</b>، و<b>المدرج</b>، وعبارة <b>«${en('cleared for take-off')}»</b>. وعند الحاجة استخدم <b>«${en('cleared for immediate take-off')}»</b>: يجب على الطائرة أن تقلع دون تأخير.</p>
<h3>الإلغاء والإيقاف</h3>
<ul><li>طائرة لم تبدأ الجري: <b>«${en('hold position, cancel take-off, I say again, cancel take-off')}»</b>.</li><li>طائرة بدأت الجري: <b>«${en('stop immediately')}»</b> (مع التكرار). لا تستخدمها إلا إذا كان الاستمرار أخطر — فالتوقف بسرعة عالية له مخاطره.</li></ul>
<h3>الاضطراب الخلفي في الإقلاع</h3>
<p>يُطبَّق حد أدنى <b>دقيقتان</b> بين طائرة LIGHT أو MEDIUM تقلع خلف طائرة HEAVY، وبين طائرة LIGHT خلف MEDIUM، إذا استخدمتا المدرج نفسه. ويصبح <b>3 دقائق</b> إذا أقلعت الطائرة التالية من جزء وسيط من المدرج.</p>
<h3>قبل كل تصريح إقلاع</h3>
<p>تحقق أن المدرج خالٍ، وأن المغادرة السابقة بعيدة بما يكفي، وأنه لا توجد طائرة في الاقتراب النهائي القصير ستتأثر، وأن المغادرة منسقة مع الاقتراب حسب إجراءاتكم.</p>
${keyA(['المغادرة التالية تبدأ عندما تعبر السابقة النهاية أو تنعطف، أو تخلي الهابطة المدرج.', 'تصريح الإقلاع: النداء، الريح، المدرج، «cleared for take-off».', 'الإلغاء قبل الجري؛ و«stop immediately» عند الضرورة فقط.', 'الاضطراب الخلفي: دقيقتان خلف الأثقل؛ و3 دقائق من جزء وسيط.'])}` },
        bank: [
          { id: 'a', q: 'A departure may normally start its take-off roll when the preceding departure:', o: ['Has started its take-off roll', 'Has crossed the end of the runway or started a turn', 'Is at 50 ft', 'Has contacted Approach'], a: 1, why: 'Doc 4444 runway separation for successive departures.' },
          { id: 'b', q: 'A departure may also start its take-off when the preceding landing aircraft:', o: ['Has touched down', 'Is clear of the runway', 'Is on short final', 'Has reported the runway in sight'], a: 1, why: 'All preceding landing aircraft must be clear of the runway.' },
          { id: 'c', q: 'A take-off clearance contains:', o: ['Call sign, surface wind, runway, "cleared for take-off"', 'Call sign, QNH, squawk', 'Call sign and route only', 'Wind and visibility only'], a: 0, why: 'These are the elements of a take-off clearance.' },
          { id: 'd', q: 'To cancel a take-off clearance before the aircraft starts rolling, say:', o: ['Stop immediately', 'Hold position, cancel take-off, I say again, cancel take-off', 'Abort', 'Go around'], a: 1, why: 'This is the standard phrase before the roll.' },
          { id: 'e', q: 'The wake turbulence time separation for a MEDIUM aircraft taking off behind a HEAVY aircraft on the same runway is:', o: ['1 minute', '2 minutes', '3 minutes', '5 minutes'], a: 1, why: '2 minutes; 3 minutes from an intermediate part.' },
          { id: 'f', q: 'A LIGHT aircraft taking off from an intermediate part of the runway behind a HEAVY needs:', o: ['1 minute', '2 minutes', '3 minutes', 'No separation'], a: 2, why: 'From an intermediate part the time becomes 3 minutes.' },
          { id: 'g', q: '"Cleared for immediate take-off" means:', o: ['Take off when ready', 'Take off without delay', 'Line up and wait', 'Expect take-off in two minutes'], a: 1, why: 'The aircraft must take off without delay.' },
          { id: 'h', q: '"Stop immediately" is used when:', o: ['The aircraft has not yet lined up', 'The aircraft is already rolling and must stop', 'The aircraft is taxiing', 'The aircraft is on final'], a: 1, why: 'It is the instruction to an aircraft already on its take-off roll.' },
        ],
      },
      {
        id: 'M3L2', title: 'Landing clearance and go-around', min: 20,
        objectives: ['State when an arrival may cross the threshold', 'Give landing, touch-and-go and go-around instructions', 'Apply wake turbulence time separation for arrivals'],
        body: `
<h3>Runway separation for arrivals</h3>
<p>A landing aircraft is not normally permitted to <b>cross the runway threshold</b> on its final approach until:</p>
<ul><li>the <b>preceding departing aircraft</b> has crossed the end of the runway or has started a turn; or</li><li>all <b>preceding landing aircraft</b> are <b>clear of the runway</b>.</li></ul>
<h3>The landing clearance</h3>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">SVA123, runway 28L, wind 290 degrees 8 knots, cleared to land</p>
<p>At SACA the landing (or touch-and-go) clearance may be given on downwind or later. If the runway will not be clear in time, give <b>traffic information</b> and tell the aircraft to <b>continue approach</b>; clear it to land as soon as the runway is clear.</p>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">SVA123, continue approach, one departing A320<br>SVA123, runway 28L, cleared touch and go</p>
<h3>Go-around</h3>
<p>If the runway will not be clear, or the approach is unsafe, instruct: "<b>SVA123, go around, I say again, go around</b>", followed by the missed-approach instructions and the reason when there is time. Pilots may also go around on their own decision. Pass the information to Approach immediately.</p>
<h3>Wake turbulence for arrivals</h3>
<p>When timed approaches are used: <b>MEDIUM behind HEAVY — 2 minutes</b>; <b>LIGHT behind HEAVY or MEDIUM — 3 minutes</b>. With radar spacing, the distances from Foundation lesson 2.3 apply.</p>
<h3>After landing</h3>
<p>Tell the aircraft where to vacate and whom to contact: at SACA an arrival on 28L is given a crossing of 28R by Tower before going to Ground.</p>
${key(['Arrival crosses the threshold only when the runway is clear (or the departure has crossed the end or turned).', 'Landing clearance: call sign, runway, wind, "cleared to land".', 'Runway not clear yet → traffic information + "continue approach"; otherwise "go around".', 'Timed wake: M behind H 2 min; L behind H or M 3 min.'])}`,
        ar: { title: 'تصريح الهبوط وإعادة المحاولة', objectives: ['بيان متى يجوز للطائرة القادمة عبور العتبة', 'إعطاء تعليمات الهبوط واللمس والإقلاع وإعادة المحاولة', 'تطبيق الفصل الزمني للاضطراب الخلفي في الهبوط'],
          body: `
<h3>فصل المدرج للطائرات القادمة</h3>
<p>لا يُسمح للطائرة الهابطة عادة <b>بعبور عتبة المدرج</b> في الاقتراب النهائي حتى:</p>
<ul><li>تعبر <b>الطائرة المغادرة السابقة</b> نهاية المدرج أو تبدأ انعطافاً؛ أو</li><li>تكون كل <b>الطائرات الهابطة السابقة</b> قد <b>أخلت المدرج</b>.</li></ul>
<h3>تصريح الهبوط</h3>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">SVA123, runway 28L, wind 290 degrees 8 knots, cleared to land</p>
<p>في SACA يجوز إعطاء تصريح الهبوط (أو اللمس والإقلاع) في المسار الموازي (${en('downwind')}) أو بعده. فإن لم يكن المدرج سيخلو في الوقت المناسب فأعطِ <b>معلومات الحركة</b> واطلب من الطائرة <b>متابعة الاقتراب</b> (${en('continue approach')})، ثم صرّح لها بالهبوط حالما يخلو المدرج.</p>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">SVA123, continue approach, one departing A320<br>SVA123, runway 28L, cleared touch and go</p>
<h3>إعادة المحاولة (${en('Go-around')})</h3>
<p>إذا لم يكن المدرج سيخلو أو كان الاقتراب غير آمن فقل: «<b>${en('SVA123, go around, I say again, go around')}</b>»، ثم تعليمات الاقتراب الفاشل والسبب إن سمح الوقت. وقد يعيد الطيار المحاولة بقراره أيضاً. أبلغ الاقتراب فوراً.</p>
<h3>الاضطراب الخلفي في الهبوط</h3>
<p>عند استخدام الاقتراب الموقوت: <b>MEDIUM خلف HEAVY — دقيقتان</b>؛ و<b>LIGHT خلف HEAVY أو MEDIUM — 3 دقائق</b>. ومع الفصل بالرادار تُطبَّق المسافات في الدرس 2.3 من الدروس التأسيسية.</p>
<h3>بعد الهبوط</h3>
<p>أخبر الطائرة أين تخلي المدرج ومع من تتصل: في SACA تحصل الطائرة الهابطة على 28L على تصريح عبور 28R من البرج قبل الانتقال إلى Ground.</p>
${keyA(['الطائرة القادمة تعبر العتبة فقط إذا كان المدرج خالياً (أو عبرت المغادرة النهاية أو انعطفت).', 'تصريح الهبوط: النداء، المدرج، الريح، «cleared to land».', 'المدرج لم يخلُ بعد ← معلومات حركة + «continue approach»؛ وإلا «go around».', 'الاضطراب الموقوت: M خلف H دقيقتان؛ L خلف H أو M ثلاث دقائق.'])}` },
        bank: [
          { id: 'a', q: 'An arriving aircraft may normally cross the threshold when the preceding landing aircraft:', o: ['Has touched down', 'Is clear of the runway', 'Has slowed to taxi speed on the runway', 'Has reported on final'], a: 1, why: 'All preceding landing aircraft must be clear of the runway.' },
          { id: 'b', q: 'An arriving aircraft may cross the threshold when the preceding departure:', o: ['Has started its roll', 'Has crossed the end of the runway or started a turn', 'Has lined up', 'Is at the holding point'], a: 1, why: 'Doc 4444 runway separation for an arrival behind a departure.' },
          { id: 'c', q: 'At SACA, a circuit aircraft is on downwind and a departure is still on the runway. The controller should:', o: ['Clear it to land anyway', 'Give traffic information and tell it to continue approach', 'Close the runway', 'Send it to Approach'], a: 1, why: 'Local practice: traffic information and "continue approach" until it can be cleared.' },
          { id: 'd', q: 'The correct go-around instruction is:', o: ['Abort landing', 'Go around, I say again, go around', 'Pull up now', 'Missed approach approved'], a: 1, why: 'Standard phraseology: "go around, I say again, go around".' },
          { id: 'e', q: 'Timed wake separation for a MEDIUM aircraft landing behind a HEAVY aircraft is:', o: ['1 minute', '2 minutes', '3 minutes', '4 minutes'], a: 1, why: 'MEDIUM behind HEAVY = 2 minutes.' },
          { id: 'f', q: 'Timed wake separation for a LIGHT aircraft landing behind a MEDIUM aircraft is:', o: ['1 minute', '2 minutes', '3 minutes', 'None'], a: 2, why: 'LIGHT behind HEAVY or MEDIUM = 3 minutes.' },
          { id: 'g', q: 'A landing clearance contains:', o: ['Call sign, runway, surface wind and "cleared to land"', 'Call sign and QNH only', 'Runway and visibility only', 'Call sign and taxi route'], a: 0, why: 'These are the elements of a landing clearance.' },
          { id: 'h', q: 'After a go-around, the tower controller should:', o: ['Do nothing', 'Inform Approach immediately', 'Close the aerodrome', 'Clear the aircraft to land again at once'], a: 1, why: 'Approach must know about the missed approach without delay.' },
        ],
      },
      {
        id: 'M3L3', title: 'The aerodrome traffic circuit', min: 20,
        objectives: ['Name the legs of the circuit', 'Give joining and sequencing instructions', 'Apply the SACA circuit rules for runway 28L'],
        body: `
<h3>The circuit</h3>
<p>The aerodrome traffic circuit is the pattern flown by aircraft around the aerodrome. The standard circuit is <b>left-hand</b> — all turns to the left. Its legs are:</p>
${fig('3.2', 'The circuit for runway 28L at SACA.', F_CIRCUIT)}
<ul><li><b>Upwind / take-off</b> — after take-off, along the runway direction.</li><li><b>Crosswind</b> — at right angles to the runway.</li><li><b>Downwind</b> — parallel to the runway, opposite to the landing direction. Pilots report <b>"downwind"</b>.</li><li><b>Base</b> — at right angles, towards the final approach. Pilots report <b>"base"</b>.</li><li><b>Final</b> — in line with the runway.</li></ul>
<h3>Joining the circuit</h3>
<p>Arriving VFR traffic is told how to join, for example downwind, base or straight-in. At SACA the local joining instruction is:</p>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">JOIN LEFT DOWNWIND RUNWAY 28L, CLIMB 3000 FT, REMAIN WITHIN 5 NM</p>
<p>An IFR arrival on 28R may make a first touch-and-go on 28R before joining the 28L circuit. There is <b>no circuit on 28R</b>.</p>
<h3>Sequencing</h3>
<ul><li>Give the aircraft its <b>number</b> and the traffic to follow: "<b>number two, follow the Cessna on base</b>".</li><li>To make space: "<b>extend downwind</b>", "<b>make a short approach</b>", or an <b>orbit</b> where allowed.</li><li>SACA is <b>class D</b>: VFR aircraft receive <b>traffic information</b>, not separation — tell them to sight the traffic and follow it, or to make a short base.</li></ul>
<h3>Watch the circuit</h3>
<p>Circuit traffic changes quickly. Keep the order of the circuit on your strips, give landing clearances in time, and watch for aircraft extending too far or too close to the departure path from 28R.</p>
${key(['Legs: upwind, crosswind, downwind, base, final; standard circuit left-hand.', 'Reports: downwind and base.', 'SACA: circuits on 28L only, left-hand, "remain within 5 NM".', 'Class D: VFR get traffic information — sight and follow, or short base.'])}`,
        ar: { title: 'الدائرة المرورية للمطار', objectives: ['تسمية أضلاع الدائرة المرورية', 'إعطاء تعليمات الانضمام والترتيب', 'تطبيق قواعد دائرة SACA للمدرج 28L'],
          body: `
<h3>الدائرة المرورية</h3>
<p>الدائرة المرورية للمطار هي النمط الذي تطيره الطائرات حول المطار. والدائرة القياسية <b>يسارية</b> — كل الانعطافات إلى اليسار. وأضلاعها:</p>
${figA('3.2', 'الدائرة المرورية للمدرج 28L في SACA.', F_CIRCUIT)}
<ul><li><b>الضلع الصاعد (${en('upwind')})</b>: بعد الإقلاع في اتجاه المدرج.</li><li><b>الضلع العرضي (${en('crosswind')})</b>: عمودي على المدرج.</li><li><b>الضلع الموازي (${en('downwind')})</b>: موازٍ للمدرج بعكس اتجاه الهبوط. ويبلغ الطيارون <b>«downwind»</b>.</li><li><b>الضلع القاعدي (${en('base')})</b>: عمودي نحو الاقتراب النهائي. ويبلغ الطيارون <b>«base»</b>.</li><li><b>النهائي (${en('final')})</b>: على امتداد المدرج.</li></ul>
<h3>الانضمام إلى الدائرة</h3>
<p>تُبلَّغ حركة VFR القادمة بكيفية الانضمام: من الضلع الموازي أو القاعدي أو مباشرة إلى النهائي. وفي SACA تعليمة الانضمام المحلية:</p>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">JOIN LEFT DOWNWIND RUNWAY 28L, CLIMB 3000 FT, REMAIN WITHIN 5 NM</p>
<p>ويجوز للطائرة القادمة IFR على 28R أن تنفذ لمساً وإقلاعاً أولاً على 28R قبل الانضمام إلى دائرة 28L. ولا توجد <b>دائرة على 28R</b>.</p>
<h3>الترتيب</h3>
<ul><li>أعطِ الطائرة <b>رقمها</b> والحركة التي تتبعها: <b>«${en('number two, follow the Cessna on base')}»</b>.</li><li>لإيجاد مسافة: <b>«${en('extend downwind')}»</b> أو <b>«${en('make a short approach')}»</b> أو <b>دوران كامل (${en('orbit')})</b> حيث يُسمح.</li><li>SACA في <b>الفئة D</b>: طائرات VFR تتلقى <b>معلومات حركة</b> لا فصلاً — اطلب منها رؤية الحركة واتباعها، أو تقصير الضلع القاعدي.</li></ul>
<h3>راقب الدائرة</h3>
<p>حركة الدائرة تتغير بسرعة. احتفظ بترتيب الدائرة على أشرطتك، وأعطِ تصاريح الهبوط في وقتها، وانتبه للطائرات التي تبتعد كثيراً أو تقترب من مسار الإقلاع من 28R.</p>
${keyA(['الأضلاع: الصاعد، العرضي، الموازي، القاعدي، النهائي؛ والدائرة القياسية يسارية.', 'البلاغات: downwind وbase.', 'SACA: الدائرة على 28L فقط، يسارية، «remain within 5 NM».', 'الفئة D: معلومات حركة لـ VFR — رؤية واتباع، أو ضلع قاعدي قصير.'])}` },
        bank: [
          { id: 'a', q: 'A standard aerodrome traffic circuit is:', o: ['Right-hand', 'Left-hand', 'Straight-in only', 'Flown above 5 000 ft'], a: 1, why: 'The standard circuit is left-hand.' },
          { id: 'b', q: 'The circuit leg flown parallel to the runway, opposite to the landing direction, is:', o: ['Base', 'Final', 'Downwind', 'Crosswind'], a: 2, why: 'Downwind is parallel to the runway, opposite to the landing direction.' },
          { id: 'c', q: 'The leg flown at right angles to the runway towards final is:', o: ['Crosswind', 'Base', 'Upwind', 'Downwind'], a: 1, why: 'Base turns towards final.' },
          { id: 'd', q: 'At SACA, circuits are flown on:', o: ['28R, right-hand', '28L, left-hand', 'Both runways', '28R, left-hand'], a: 1, why: 'Circuits on 28L only, left-hand; no circuit on 28R.' },
          { id: 'e', q: 'Which instruction makes space in the circuit sequence?', o: ['Cleared to land', 'Extend downwind', 'Line up and wait', 'Contact Ground'], a: 1, why: 'Extending downwind delays the turn to base.' },
          { id: 'f', q: 'In class D, two VFR aircraft in the circuit receive:', o: ['Separation from each other', 'Traffic information about each other', 'No service', 'Radar vectors'], a: 1, why: 'In class D, VFR flights receive traffic information about other VFR flights.' },
          { id: 'g', q: '"Number two, follow the Cessna on base" tells the pilot:', o: ['To land first', 'Its position in the landing sequence and the traffic to follow', 'To leave the circuit', 'To go around'], a: 1, why: 'Sequence number and the preceding traffic.' },
          { id: 'h', q: 'Circuit traffic at SACA reports:', o: ['Upwind and crosswind', 'Downwind and base', 'Only final', 'Nothing'], a: 1, why: 'Local practice: report downwind and base.' },
        ],
      },
    ],
  },
  // ---- modules 4–6: outline, content in preparation ----
  { id: 'M4', title: 'Information to aircraft', ar: 'المعلومات للطائرات', ready: false, lessons: [
    { id: 'M4L1', title: 'ATIS and essential aerodrome information', arTitle: 'ATIS ومعلومات المطار الأساسية' }, { id: 'M4L2', title: 'Wind, visibility and runway condition', arTitle: 'الريح والرؤية وحالة المدرج' }, { id: 'M4L3', title: 'Essential local traffic', arTitle: 'الحركة المحلية الأساسية' }] },
  { id: 'M5', title: 'VFR, class D and coordination', ar: 'VFR والفئة D والتنسيق', ready: false, lessons: [
    { id: 'M5L1', title: 'VFR operations in the control zone', arTitle: 'عمليات VFR في نطاق المراقبة' }, { id: 'M5L2', title: 'Special VFR and low visibility', arTitle: 'VFR الخاص والرؤية المنخفضة' }, { id: 'M5L3', title: 'Coordination between TWR and APP', arTitle: 'التنسيق بين البرج والاقتراب' }] },
  { id: 'M6', title: 'Abnormal and emergency situations at the aerodrome', ar: 'الحالات غير الاعتيادية والطوارئ في المطار', ready: false, lessons: [
    { id: 'M6L1', title: 'Aerodrome emergency services', arTitle: 'خدمات الطوارئ في المطار' }, { id: 'M6L2', title: 'Light signals and radio failure', arTitle: 'الإشارات الضوئية وفقدان الاتصال' }, { id: 'M6L3', title: 'Runway and equipment failures', arTitle: 'أعطال المدرج والمعدات' }] },
];
