// Shared helpers and figures for the 325 OJTI theory lessons (built from the course handouts 03-01 … 03-11, ICAO Doc 10056 Vol II).
import { KIT } from '../b051-content.js';
export const { NAVY, BLUE, SKY, OR, GR, OK, svg, fig, box, arrow, defs, key } = KIT;
export const figA = (n, caption, s) => `<figure><div class="fig" dir="ltr">${s}</div><figcaption><b>الشكل ${n}.</b> ${caption}</figcaption></figure>`;
export const keyA = (items) => `<div class="keys"><b>النقاط الرئيسية</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
export const en = (t) => `<span class="en">${t}</span>`;
export const table = (head, rows) => `<table class="t"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
export const src = (t) => `<p class="small" style="color:#5b6b80">${t}</p>`;

// ---------------- figures ----------------
export const F_ROLE = svg(680, 250, defs() +
  box(40, 30, 250, 70, 'Trainee|transmits and works the traffic', SKY) +
  box(390, 30, 250, 70, 'OJTI|keeps the service and its safety', '#fff3e9', OR) +
  arrow(290, 55, 390, 55, BLUE) + `<text x="340" y="48" text-anchor="middle" font-size="11" fill="${BLUE}">verbalises, asks</text>` +
  arrow(390, 80, 290, 80, OR) + `<text x="340" y="96" text-anchor="middle" font-size="11" fill="${OR}">monitors, intervenes</text>` +
  box(190, 150, 300, 60, 'Traffic and pilots|safe service from first call to last', '#e7f6ee', OK) +
  arrow(165, 100, 260, 150, GR) + arrow(515, 100, 420, 150, GR) +
  `<text x="340" y="238" text-anchor="middle" font-size="12" fill="${GR}">You never hand over responsibility (GACAR § 64.613).</text>`,
  'The OJTI and the trainee at a live position');

export const F_CBTA = svg(680, 250, defs() +
  ['1 Training|specification', '2 Adapted|competency model', '3 Assessment|plan', '4 Training|plan', '5 Training|materials']
    .map((t, i) => box(10 + i * 134, 40, 120, 64, t, i === 1 ? '#fff3e9' : SKY, i === 1 ? OR : NAVY) + (i < 4 ? arrow(130 + i * 134, 72, 144 + i * 134, 72) : '')).join('') +
  `<text x="340" y="24" text-anchor="middle" font-weight="600" fill="${NAVY}">The five CBTA components (Vol II 3.2) — each built from the one before</text>` +
  `<text x="340" y="150" text-anchor="middle" font-weight="600" fill="${NAVY}">competency → observable behaviour → timed evidence → grade</text>` +
  `<text x="340" y="180" text-anchor="middle" font-size="12" fill="${GR}">"10:15 SVA315 read back 9000 ft instead of 10000 ft; not corrected; OJTI Level 2 prompt. Communication, negative."</text>`,
  'CBTA components and the evidence chain');

export const F_FITTS = svg(680, 200, defs() +
  box(20, 30, 200, 80, 'Cognitive|thinks through every step;|slow, many errors', SKY) + arrow(220, 70, 240, 70) +
  box(240, 30, 200, 80, 'Associative|steps join up; fewer|errors; breaks under load', '#dfe9f8') + arrow(440, 70, 460, 70) +
  box(460, 30, 200, 80, 'Autonomous|routine automatic;|attention free to plan', '#e7f6ee', OK) +
  `<text x="120" y="140" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">demonstrate · low traffic</text>` +
  `<text x="340" y="140" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">practice · feedback · more traffic</text>` +
  `<text x="560" y="140" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">non-routine · self-assessment</text>` +
  `<text x="340" y="180" text-anchor="middle" font-size="12" fill="${GR}">Fitts and Posner (1967): three stages of skill</text>`,
  'Stages of skill and what helps at each');

export const F_SITLEAD = svg(680, 250,
  [['Telling (teach)', 'new to the task, unsure', 'demonstrate, clear instructions'], ['Selling (coach)', 'some skill, keen', 'explain why, ask, let them try'], ['Participating (support)', 'able, lacks confidence', 'encourage, share decisions'], ['Delegating (monitor)', 'able and confident', 'stay quiet, watch, debrief']]
    .map(([s, t, d], i) => `<rect x="${20 + i * 163}" y="${150 - i * 35}" width="150" height="${70 + i * 35}" rx="6" fill="${[SKY, '#dfe9f8', '#cfe0f6', '#e7f6ee'][i]}" stroke="${NAVY}"/><text x="${95 + i * 163}" y="${172 - i * 35}" text-anchor="middle" font-weight="700" fill="${NAVY}" font-size="12">${s}</text><text x="${95 + i * 163}" y="${190 - i * 35}" text-anchor="middle" font-size="11" fill="${GR}">${t}</text><text x="${95 + i * 163}" y="${206 - i * 35}" text-anchor="middle" font-size="11" fill="${OR}">${d}</text>`).join('') +
  `<text x="340" y="25" text-anchor="middle" font-weight="600" fill="${NAVY}">Scaffold, then fade (Hersey and Blanchard; Vygotsky)</text>` +
  `<text x="340" y="45" text-anchor="middle" font-size="12" fill="${GR}">go back a style whenever something is new: procedure, sector, system</text>`,
  'Matching your style to the trainee\'s readiness');

export const F_LADDER = svg(680, 260,
  [['0 Silent', 'watch; let the trainee work', '#e7f6ee', OK], ['1 Indirect prompt', '"How\'s your picture?"', SKY, BLUE], ['2 Direct prompt', '"Check SVA315\'s read-back."', '#fff8e6', '#b26a00'], ['3 Direction', '"Stop SVA640 at FL350 now."', '#fff3e9', OR], ['4 Take over', '"I have it." … "Your position."', '#fdecea', '#b42318']]
    .map(([t, d, f, c], i) => `<rect x="${40 + i * 20}" y="${200 - i * 42}" width="${600 - i * 40}" height="36" rx="6" fill="${f}" stroke="${c}"/><text x="${55 + i * 20}" y="${223 - i * 42}" font-weight="700" fill="${c}">${t}</text><text x="${210 + i * 20}" y="${223 - i * 42}" font-size="12" fill="${NAVY}">${d}</text>`).join('') +
  `<text x="660" y="252" text-anchor="end" font-size="12" fill="${GR}">use the lowest level that keeps the operation safe — time available decides →</text>`,
  'The intervention ladder, levels 0 to 4');

export const F_KOLB = svg(640, 280, defs(OR) +
  box(245, 10, 150, 54, 'Experience|the session', SKY) + box(460, 113, 175, 54, 'Reflect|what happened?', SKY) +
  box(225, 216, 190, 54, 'Conceptualise|why? which principle?', SKY) + box(5, 113, 175, 54, 'Experiment|next time I will…', SKY) +
  `<path d="M400,40 Q540,50 550,110" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/><path d="M550,170 Q540,230 420,240" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/>` +
  `<path d="M220,240 Q100,230 90,170" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/><path d="M90,110 Q100,50 240,40" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/>` +
  `<text x="320" y="145" text-anchor="middle" font-size="12" fill="${GR}">a debrief that stops at "what happened"</text><text x="320" y="161" text-anchor="middle" font-size="12" fill="${GR}">skips the two steps that change behaviour</text>`,
  'Kolb\'s learning cycle');

export const F_DEBRIEF = svg(680, 210, defs() +
  box(10, 50, 120, 72, '1 Trainee\'s|view first', SKY) + arrow(130, 86, 145, 86) +
  box(145, 50, 120, 72, '2 Key events|with times', SKY) + arrow(265, 86, 280, 86) +
  box(280, 50, 120, 72, '3 Why? ask|before you tell', SKY) + arrow(400, 86, 415, 86) +
  box(415, 50, 120, 72, '4 Keep and|change', SKY) + arrow(535, 86, 550, 86) +
  box(550, 50, 120, 72, '5 One|objective for|next session', '#fff3e9', OR) +
  `<text x="340" y="30" text-anchor="middle" font-weight="600" fill="${NAVY}">The debrief in five steps — the trainee speaks first and finishes with one objective</text>` +
  `<text x="340" y="165" text-anchor="middle" font-size="12" fill="${GR}">let the trainee recover first, especially after a takeover</text>`,
  'The five-step debrief');

export const F_GRADE = svg(680, 200,
  [['1', 'Unsatisfactory', 'safety compromised or repeated takeover', '#fdecea', '#b42318'], ['2', 'Needs development', 'safe with prompts; standard not yet met', '#fff8e6', '#b26a00'], ['3', 'Competent', 'meets the standard with little or no support', '#e7f6ee', OK], ['4', 'Exemplary', 'exceeds the standard; plans ahead', '#dfe9f8', BLUE]]
    .map(([n, l, d, f, c], i) => `<rect x="${10 + i * 167}" y="40" width="157" height="110" rx="8" fill="${f}" stroke="${c}"/><text x="${88 + i * 167}" y="75" text-anchor="middle" font-size="26" font-weight="700" fill="${c}">${n}</text><text x="${88 + i * 167}" y="98" text-anchor="middle" font-weight="600" fill="${NAVY}" font-size="13">${l}</text>${d.split('; ').map((s, j) => `<text x="${88 + i * 167}" y="${118 + j * 14}" text-anchor="middle" font-size="10.5" fill="${GR}">${s}</text>`).join('')}</g>`.replace('</g>', '')).join('') +
  `<text x="176" y="25" text-anchor="middle" font-weight="600" fill="#b42318">not competent</text><text x="510" y="25" text-anchor="middle" font-weight="600" fill="${OK}">competent — grade 3 is the target</text>` +
  `<text x="340" y="180" text-anchor="middle" font-size="12" fill="${GR}">every grade needs at least one piece of written, timed evidence</text>`,
  'The 1 to 4 grading scale');
