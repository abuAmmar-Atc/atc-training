// 325 — OJTI (on-the-job training instructor) theory: lessons, figures and English question banks.
// Aligned in spirit with ICAO Doc 10056 Vol II (competency-based training and assessment). Each lesson carries its Arabic edition in `ar`.
import { KIT } from './b051-content.js';
const { NAVY, BLUE, SKY, OR, GR, OK, svg, fig, box, arrow, defs, key } = KIT;
const figA = (n, caption, s) => `<figure><div class="fig" dir="ltr">${s}</div><figcaption><b>الشكل ${n}.</b> ${caption}</figcaption></figure>`;
const keyA = (items) => `<div class="keys"><b>النقاط الرئيسية</b><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
const en = (t) => `<span class="en">${t}</span>`;

// ---------------- figures ----------------
const F_ROLE = svg(680, 250, defs() +
  box(40, 30, 250, 70, 'Trainee|works the position: R/T, strips, plan', SKY) +
  box(390, 30, 250, 70, 'OJTI|monitors and stays responsible', '#fff3e9', OR) +
  arrow(290, 55, 390, 55, BLUE) + `<text x="340" y="48" text-anchor="middle" font-size="11" fill="${BLUE}">reports, asks</text>` +
  arrow(390, 80, 290, 80, OR) + `<text x="340" y="96" text-anchor="middle" font-size="11" fill="${OR}">intervenes</text>` +
  box(190, 150, 300, 60, 'Traffic and pilots|safe service at all times', '#e7f6ee', OK) +
  arrow(165, 100, 260, 150, GR) + arrow(515, 100, 420, 150, GR) +
  `<text x="340" y="238" text-anchor="middle" font-size="12" fill="${GR}">The OJTI holds the licence and remains responsible for the position while the trainee works it.</text>`,
  'The OJTI and the trainee at a live position');

const F_CBTA = svg(680, 260,
  `<polygon points="340,20 520,110 160,110" fill="${NAVY}"/><text x="340" y="85" text-anchor="middle" fill="#fff" font-weight="700">Competency</text>` +
  `<rect x="120" y="120" width="440" height="50" fill="${BLUE}"/><text x="340" y="150" text-anchor="middle" fill="#fff" font-weight="600">Observable behaviours (what you can see and hear)</text>` +
  `<rect x="80" y="180" width="520" height="50" fill="${SKY}" stroke="${BLUE}"/><text x="340" y="210" text-anchor="middle" fill="${NAVY}" font-weight="600">Performance criteria and conditions (how well, in what situation)</text>` +
  `<text x="340" y="252" text-anchor="middle" font-size="12" fill="${GR}">Assessment = collecting evidence of observable behaviours against the standard</text>`,
  'Competency, observable behaviours and performance criteria');

const F_FITTS = svg(680, 220, defs() +
  box(20, 40, 200, 80, 'Cognitive|learning the rules;|slow, many errors', SKY) + arrow(220, 80, 240, 80) +
  box(240, 40, 200, 80, 'Associative|linking rules to traffic;|fewer errors', '#dfe9f8') + arrow(440, 80, 460, 80) +
  box(460, 40, 200, 80, 'Autonomous|fluent and automatic;|spare capacity', '#e7f6ee', OK) +
  `<text x="120" y="150" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">OJTI: explain, demonstrate</text>` +
  `<text x="340" y="150" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">OJTI: practise, coach, feedback</text>` +
  `<text x="560" y="150" text-anchor="middle" font-size="12" fill="${OR}" font-weight="600">OJTI: stretch, monitor, assess</text>` +
  `<text x="340" y="195" text-anchor="middle" font-size="12" fill="${GR}">Stages of skill acquisition (Fitts and Posner)</text>`,
  'Stages of skill acquisition and the OJTI role in each');

const F_KOLB = svg(640, 280, defs(OR) +
  box(245, 10, 150, 54, 'Concrete experience|do it', SKY) + box(460, 113, 175, 54, 'Reflective observation|review', SKY) +
  box(225, 216, 190, 54, 'Abstract conceptualisation|conclude', SKY) + box(5, 113, 175, 54, 'Active experimentation|plan', SKY) +
  `<path d="M400,40 Q540,50 550,110" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/><path d="M550,170 Q540,230 400,240" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/>` +
  `<path d="M240,240 Q100,230 90,170" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/><path d="M90,110 Q100,50 240,40" fill="none" stroke="${OR}" stroke-width="2.5" marker-end="url(#ah)"/>` +
  `<text x="320" y="145" text-anchor="middle" font-size="12" fill="${GR}">the debrief turns</text><text x="320" y="161" text-anchor="middle" font-size="12" fill="${GR}">experience into learning</text>`,
  'The experiential learning cycle (Kolb)');

const F_INTERV = svg(680, 260,
  [['1 Observe', 'say nothing, let the trainee work', '#e7f6ee', OK], ['2 Prompt', '"Check the level of SVA12"', SKY, BLUE], ['3 Suggest', '"Consider turning SVA12 left"', '#fff8e6', '#b26a00'], ['4 Direct', '"Turn SVA12 left heading 270 now"', '#fff3e9', OR], ['5 Take over', 'OJTI transmits on the frequency', '#fdecea', '#b42318']]
    .map(([t, d, f, c], i) => `<rect x="${40 + i * 20}" y="${200 - i * 42}" width="${600 - i * 40}" height="36" rx="6" fill="${f}" stroke="${c}"/><text x="${55 + i * 20}" y="${223 - i * 42}" font-weight="700" fill="${c}">${t}</text><text x="${170 + i * 20}" y="${223 - i * 42}" font-size="12" fill="${NAVY}">${d}</text>`).join('') +
  `<text x="660" y="250" text-anchor="end" font-size="12" fill="${GR}">use the lowest level that keeps the traffic safe →</text>`,
  'Levels of intervention');

const F_DEBRIEF = svg(680, 230, defs() +
  box(10, 60, 120, 70, '1 Open|purpose, tone', SKY) + arrow(130, 95, 145, 95) +
  box(145, 60, 120, 70, '2 Trainee|self-assessment', SKY) + arrow(265, 95, 280, 95) +
  box(280, 60, 120, 70, '3 Discuss|events + evidence', SKY) + arrow(400, 95, 415, 95) +
  box(415, 60, 120, 70, '4 Agree|strengths and|improvements', SKY) + arrow(535, 95, 550, 95) +
  box(550, 60, 120, 70, '5 Plan|next objectives;|record', '#fff3e9', OR) +
  `<text x="340" y="30" text-anchor="middle" font-weight="600" fill="${NAVY}">A structured debrief — the trainee talks first</text>` +
  `<text x="340" y="175" text-anchor="middle" font-size="12" fill="${GR}">Facts and observable behaviours, not personality · specific · balanced · ends with a clear plan</text>`,
  'A structured debrief');

// ---------------- modules ----------------
export const MODULES = [
  {
    id: 'M1', title: 'The OJTI role', ar: 'دور مدرب التدريب على رأس العمل', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'Role and responsibilities of the OJTI', min: 20,
        objectives: ['Describe what an OJTI does at a live position', 'Explain why the OJTI remains responsible for the traffic', 'Balance safety, service and training'],
        body: `
<h3>What is OJT?</h3>
<p><b>On-the-job training (OJT)</b> is the phase in which a trainee controller works a real position, with real traffic, under the supervision of a qualified <b>OJTI</b>. It turns what was learnt in the classroom and the simulator into operational competence.</p>
${fig('1.1', 'Two people, one position: the trainee works it, the OJTI is responsible for it.', F_ROLE)}
<h3>The OJTI's two jobs</h3>
<ul><li><b>Controller</b> — the OJTI holds the licence and rating for the position and <b>remains responsible</b> for the safety of the traffic. He or she keeps the full traffic picture, as if working the position alone.</li><li><b>Instructor</b> — the OJTI plans the session, lets the trainee work, gives feedback and records progress.</li></ul>
<p>When the two conflict, <b>safety always comes first</b>: the OJTI intervenes before a situation becomes unsafe, even if this interrupts the learning.</p>
<h3>Responsibilities</h3>
<ul><li>Brief the trainee before the session and debrief after it.</li><li>Monitor continuously: R/T, read-backs, strips or labels, coordination, the plan.</li><li>Intervene at the right time and at the right level.</li><li>Keep fair, factual training records and report progress honestly.</li><li>Protect service to pilots: the trainee's learning must not reduce safety or cause unnecessary delay.</li><li>Keep his or her own controlling skills current — an OJTI who has not worked the position recently cannot monitor it well.</li></ul>
<h3>Qualities of a good OJTI</h3>
<p>Patient, approachable, a good listener, consistent and honest; able to let the trainee make small, safe mistakes and learn from them; never sarcastic or humiliating — especially on an open frequency or in front of colleagues.</p>
${key(['OJT = real position, real traffic, qualified OJTI.', 'The OJTI remains responsible for the traffic.', 'Safety first, then service, then training.', 'Brief, monitor, intervene, debrief, record.'])}`,
        ar: { title: 'دور مدرب OJTI ومسؤولياته', objectives: ['وصف ما يفعله مدرب OJTI في موقع عمل حي', 'شرح لماذا يبقى المدرب مسؤولاً عن الحركة', 'الموازنة بين السلامة والخدمة والتدريب'],
          body: `
<h3>ما هو التدريب على رأس العمل؟</h3>
<p><b>التدريب على رأس العمل (${en('OJT')})</b> هو المرحلة التي يعمل فيها المراقب المتدرب على موقع حقيقي بحركة حقيقية، تحت إشراف <b>مدرب OJTI</b> مؤهل. وهو الذي يحوّل ما تعلمه في القاعة والمحاكي إلى كفاءة تشغيلية.</p>
${figA('1.1', 'شخصان وموقع واحد: المتدرب يعمل عليه، والمدرب مسؤول عنه.', F_ROLE)}
<h3>مهمتا المدرب</h3>
<ul><li><b>مراقب جوي</b>: يحمل المدرب الإجازة والتأهيل للموقع، <b>ويبقى مسؤولاً</b> عن سلامة الحركة. ويحتفظ بالصورة الكاملة للحركة كأنه يعمل على الموقع وحده.</li><li><b>مدرب</b>: يخطط للجلسة، ويترك المتدرب يعمل، ويعطي التغذية الراجعة، ويسجل التقدم.</li></ul>
<p>إذا تعارضت المهمتان <b>فالسلامة أولاً دائماً</b>: يتدخل المدرب قبل أن يصبح الموقف غير آمن، حتى لو قطع ذلك عملية التعلم.</p>
<h3>المسؤوليات</h3>
<ul><li>إحاطة المتدرب قبل الجلسة ومناقشته بعدها.</li><li>المراقبة المستمرة: الاتصال اللاسلكي، والإعادة، والأشرطة أو البطاقات، والتنسيق، والخطة.</li><li>التدخل في الوقت المناسب وبالمستوى المناسب.</li><li>الاحتفاظ بسجلات تدريب عادلة وواقعية، والإبلاغ عن التقدم بصدق.</li><li>حماية الخدمة للطيارين: لا يجوز أن يقلل تعلم المتدرب السلامة أو يسبب تأخيراً غير ضروري.</li><li>المحافظة على مهاراته في المراقبة — فالمدرب الذي لم يعمل على الموقع مؤخراً لا يستطيع مراقبته جيداً.</li></ul>
<h3>صفات المدرب الجيد</h3>
<p>صبور، وسهل التعامل، ومستمع جيد، وثابت وصادق؛ يترك المتدرب يرتكب أخطاء صغيرة آمنة ويتعلم منها؛ ولا يسخر منه أو يحرجه أبداً — خصوصاً على تردد مفتوح أو أمام الزملاء.</p>
${keyA(['OJT = موقع حقيقي، حركة حقيقية، مدرب مؤهل.', 'المدرب يبقى مسؤولاً عن الحركة.', 'السلامة أولاً، ثم الخدمة، ثم التدريب.', 'إحاطة، مراقبة، تدخل، مناقشة، تسجيل.'])}` },
        bank: [
          { id: 'a', q: 'During on-the-job training, who is responsible for the safety of the traffic?', o: ['The trainee', 'The OJTI', 'The supervisor only', 'The pilots'], a: 1, why: 'The OJTI holds the licence and remains responsible for the position.' },
          { id: 'b', q: 'When safety and the trainee\'s learning conflict, the OJTI should:', o: ['Let the trainee continue to learn', 'Put safety first and intervene', 'Ask the pilot what to do', 'Wait until the debrief'], a: 1, why: 'Safety always comes first.' },
          { id: 'c', q: 'While the trainee works the position, the OJTI should:', o: ['Do paperwork', 'Keep the full traffic picture as if working alone', 'Leave the room', 'Only listen to the R/T'], a: 1, why: 'Continuous monitoring requires the OJTI to keep the whole picture.' },
          { id: 'd', q: 'Which is NOT an OJTI responsibility?', o: ['Briefing and debriefing', 'Keeping fair training records', 'Approving the trainee\'s licence alone', 'Intervening when needed'], a: 2, why: 'Licensing is done by the authority, not by the OJTI alone.' },
          { id: 'e', q: 'OJT takes place:', o: ['Only in the classroom', 'At a real position with real traffic under supervision', 'Only in the simulator', 'At home'], a: 1, why: 'OJT is training at a live operational position.' },
          { id: 'f', q: 'An OJTI criticises a trainee sarcastically on the frequency. This is:', o: ['Good motivation', 'Poor instructional practice that damages learning', 'Required by procedures', 'Normal debriefing'], a: 1, why: 'Sarcasm and humiliation harm learning and trust.' },
          { id: 'g', q: 'Why must an OJTI keep his or her own controlling skills current?', o: ['To earn more pay', 'To be able to monitor and take over the position effectively', 'Because trainees prefer it', 'It is not necessary'], a: 1, why: 'Effective monitoring and intervention need current skills.' },
          { id: 'h', q: 'Allowing a trainee to make a small, safe mistake can be useful because:', o: ['It saves time', 'The trainee can learn from it in the debrief', 'It tests the pilot', 'It is never useful'], a: 1, why: 'Small safe errors are valuable learning opportunities.' },
        ],
      },
      {
        id: 'M1L2', title: 'Competency-based training and assessment (CBTA)', min: 20,
        objectives: ['Define competency, observable behaviour and performance criteria', 'Name the ICAO ATCO competencies', 'Explain how an OJTI collects evidence of competence'],
        body: `
<h3>From "hours" to "competence"</h3>
<p>Competency-based training and assessment (CBTA), described by ICAO in <b>Doc 10056</b>, trains and assesses what a controller can actually <b>do</b>, to a defined standard, rather than counting hours. A trainee is ready when the evidence shows competence — not when a number of sessions is reached.</p>
${fig('1.2', 'The building blocks of CBTA.', F_CBTA)}
<ul><li><b>Competency</b> — a combination of knowledge, skills and attitudes needed to perform a task to the prescribed standard.</li><li><b>Observable behaviour (OB)</b> — a single, observable action that shows a competency, e.g. "issues clear and concise instructions".</li><li><b>Performance criteria</b> — how well the behaviour must be performed, and under which <b>conditions</b> (traffic level, complexity, equipment).</li></ul>
<h3>The ICAO ATCO competencies</h3>
<table class="t"><tr><td>Situational awareness</td><td>Traffic and capacity management</td></tr><tr><td>Separation and conflict resolution</td><td>Communication</td></tr><tr><td>Coordination</td><td>Management of non-routine situations</td></tr><tr><td>Problem solving and decision making</td><td>Self-management and continuous development</td></tr><tr><td>Workload management</td><td>Teamwork</td></tr></table>
<p>Your unit uses an <b>adapted competency model</b>: the ICAO framework with local observable behaviours and performance criteria for each position.</p>
<h3>Evidence</h3>
<p>The OJTI's notes are the evidence. Write what you <b>saw and heard</b> — times, call signs, the instruction given, the result — and link it to the competency and observable behaviour. "SVA12 and RJA34 converged to 6 NM before the trainee acted (separation and conflict resolution)" is evidence; "not good at radar" is not.</p>
${key(['CBTA trains and assesses what the trainee can do, to a standard.', 'Competency → observable behaviours → performance criteria and conditions.', 'Ten ICAO ATCO competencies, adapted to the unit.', 'Record facts linked to observable behaviours.'])}`,
        ar: { title: 'التدريب والتقييم القائم على الكفاءة (CBTA)', objectives: ['تعريف الكفاءة والسلوك الملاحظ ومعايير الأداء', 'تسمية كفاءات المراقب الجوي في ICAO', 'شرح كيف يجمع المدرب أدلة الكفاءة'],
          body: `
<h3>من «الساعات» إلى «الكفاءة»</h3>
<p>التدريب والتقييم القائم على الكفاءة (${en('CBTA')})، الذي تصفه ICAO في <b>${en('Doc 10056')}</b>، يدرّب ويقيّم ما يستطيع المراقب <b>فعله</b> فعلاً وفق معيار محدد، بدلاً من عدّ الساعات. فالمتدرب يكون جاهزاً حين تُظهر الأدلة كفاءته — لا حين يبلغ عدداً من الجلسات.</p>
${figA('1.2', 'مكونات CBTA.', F_CBTA)}
<ul><li><b>الكفاءة (${en('Competency')})</b>: مزيج من المعرفة والمهارات والاتجاهات اللازمة لأداء مهمة وفق المعيار المحدد.</li><li><b>السلوك الملاحظ (${en('Observable behaviour')})</b>: فعل واحد يمكن ملاحظته ويدل على الكفاءة، مثل «يعطي تعليمات واضحة وموجزة».</li><li><b>معايير الأداء</b>: مدى جودة أداء السلوك، وفي أي <b>ظروف</b> (حجم الحركة، التعقيد، المعدات).</li></ul>
<h3>كفاءات المراقب الجوي في ICAO</h3>
<table class="t"><tr><td>الوعي بالموقف</td><td>إدارة الحركة والسعة</td></tr><tr><td>الفصل وحل التعارض</td><td>الاتصال</td></tr><tr><td>التنسيق</td><td>إدارة المواقف غير الاعتيادية</td></tr><tr><td>حل المشكلات واتخاذ القرار</td><td>إدارة الذات والتطوير المستمر</td></tr><tr><td>إدارة عبء العمل</td><td>العمل الجماعي</td></tr></table>
<p>تستخدم وحدتك <b>نموذج كفاءة معدَّلاً</b>: إطار ICAO مع سلوكيات ملاحظة ومعايير أداء محلية لكل موقع.</p>
<h3>الأدلة</h3>
<p>ملاحظات المدرب هي الدليل. اكتب ما <b>رأيته وسمعته</b> — الأوقات، والنداءات، والتعليمة، والنتيجة — واربطه بالكفاءة والسلوك الملاحظ. عبارة «تقاربت SVA12 وRJA34 إلى 6 أميال قبل أن يتصرف المتدرب (الفصل وحل التعارض)» دليل؛ أما «ليس جيداً في الرادار» فليست دليلاً.</p>
${keyA(['CBTA يدرّب ويقيّم ما يستطيع المتدرب فعله وفق معيار.', 'الكفاءة ← السلوكيات الملاحظة ← معايير الأداء والظروف.', 'عشر كفاءات للمراقب في ICAO، معدَّلة للوحدة.', 'سجّل حقائق مرتبطة بالسلوكيات الملاحظة.'])}` },
        bank: [
          { id: 'a', q: 'In CBTA, a trainee is ready for assessment when:', o: ['A fixed number of hours is completed', 'The evidence shows competence to the required standard', 'The trainee asks', 'The course ends'], a: 1, why: 'CBTA is based on demonstrated competence, not hours alone.' },
          { id: 'b', q: 'An observable behaviour is:', o: ['A personality trait', 'A single observable action that shows a competency', 'A test score', 'A course objective'], a: 1, why: 'Observable behaviours are what an assessor can see or hear.' },
          { id: 'c', q: 'Performance criteria describe:', o: ['The trainee\'s salary', 'How well a behaviour must be performed and under which conditions', 'The OJTI\'s experience', 'The number of aircraft'], a: 1, why: 'They set the standard and the conditions.' },
          { id: 'd', q: 'Which of these is an ICAO ATCO competency?', o: ['Typing speed', 'Separation and conflict resolution', 'Physical fitness', 'Foreign languages'], a: 1, why: 'It is one of the ten ICAO ATCO competencies.' },
          { id: 'e', q: 'Which ICAO document describes competency-based training and assessment for controllers?', o: ['Doc 4444', 'Doc 10056', 'Doc 8643', 'Annex 14'], a: 1, why: 'Doc 10056 is the manual on ATCO competency-based training and assessment.' },
          { id: 'f', q: 'Which note is useful evidence?', o: ['"Not good at radar"', '"Lazy today"', '"SVA12 and RJA34 converged to 6 NM before the trainee acted"', '"Needs to try harder"'], a: 2, why: 'Evidence is factual and linked to observable behaviour.' },
          { id: 'g', q: 'An "adapted competency model" is:', o: ['A different framework for each trainee', 'The ICAO framework with local observable behaviours and criteria', 'A test format', 'A simulator setting'], a: 1, why: 'The unit adapts the ICAO model to its positions.' },
          { id: 'h', q: 'A competency is best described as:', o: ['Knowledge only', 'A combination of knowledge, skills and attitudes to perform a task to standard', 'A licence', 'Years of experience'], a: 1, why: 'Competency = knowledge + skills + attitudes, to a standard.' },
        ],
      },
      {
        id: 'M1L3', title: 'Training records and progress', min: 15,
        objectives: ['State the purpose of OJT records', 'Write a clear, factual session report', 'Recognise when to report concerns about progress'],
        body: `
<h3>Why records matter</h3>
<ul><li>They show the trainee's <b>progress</b> against the training plan and the competencies.</li><li>They let the <b>next OJTI</b> continue where you stopped — trainees usually work with several OJTIs.</li><li>They are the evidence for <b>assessment decisions</b> and, if needed, for extra training or ending training.</li></ul>
<h3>A good session report</h3>
<ul><li>Date, position, duration, traffic level and complexity (the <b>conditions</b>).</li><li>The session <b>objectives</b> and whether they were met.</li><li>Specific <b>strengths</b> and <b>areas to improve</b>, each with an example.</li><li>Any <b>interventions</b> and why.</li><li>The <b>agreed plan</b> for the next session.</li><li>Signed by the OJTI and seen by the trainee.</li></ul>
<h3>Write so another OJTI can act on it</h3>
<p>Avoid vague words ("good", "weak", "OK"). Use observable facts and the competency names. Keep personal opinions out; keep the tone professional — the trainee will read it.</p>
<h3>Progress concerns</h3>
<p>If a trainee is not progressing as planned, raise it early with the training manager or unit training coordinator, with evidence. Early action (a change of OJTI, extra simulator time, a review of the plan) helps the trainee more than a late surprise.</p>
${key(['Records show progress, guide the next OJTI and support decisions.', 'Conditions, objectives, strengths, improvements, interventions, plan.', 'Facts and competency names, not vague words.', 'Report progress concerns early, with evidence.'])}`,
        ar: { title: 'سجلات التدريب والتقدم', objectives: ['بيان الغرض من سجلات التدريب على رأس العمل', 'كتابة تقرير جلسة واضح وواقعي', 'معرفة متى يُبلَّغ عن القلق بشأن التقدم'],
          body: `
<h3>لماذا السجلات مهمة</h3>
<ul><li>تبين <b>تقدم</b> المتدرب مقابل خطة التدريب والكفاءات.</li><li>تتيح <b>للمدرب التالي</b> أن يكمل من حيث توقفت — فالمتدرب يعمل عادة مع عدة مدربين.</li><li>هي الدليل في <b>قرارات التقييم</b>، وعند الحاجة في التدريب الإضافي أو إنهاء التدريب.</li></ul>
<h3>تقرير الجلسة الجيد</h3>
<ul><li>التاريخ، والموقع، والمدة، وحجم الحركة وتعقيدها (<b>الظروف</b>).</li><li><b>أهداف</b> الجلسة وهل تحققت.</li><li><b>نقاط القوة</b> و<b>مجالات التحسين</b>، ومع كل منها مثال.</li><li>أي <b>تدخلات</b> وسببها.</li><li><b>الخطة المتفق عليها</b> للجلسة التالية.</li><li>توقيع المدرب، واطلاع المتدرب عليه.</li></ul>
<h3>اكتب بحيث يستطيع مدرب آخر العمل به</h3>
<p>تجنب الكلمات الغامضة («جيد»، «ضعيف»، «مقبول»). استخدم حقائق ملاحظة وأسماء الكفاءات. ابتعد عن الآراء الشخصية، وحافظ على أسلوب مهني — فالمتدرب سيقرؤه.</p>
<h3>القلق بشأن التقدم</h3>
<p>إذا لم يتقدم المتدرب كما هو مخطط فأبلغ مدير التدريب أو منسق التدريب في الوحدة مبكراً ومعك الأدلة. التصرف المبكر (تغيير المدرب، وقت إضافي في المحاكي، مراجعة الخطة) يفيد المتدرب أكثر من مفاجأة متأخرة.</p>
${keyA(['السجلات تبين التقدم، وتوجه المدرب التالي، وتدعم القرارات.', 'الظروف، الأهداف، القوة، التحسين، التدخلات، الخطة.', 'حقائق وأسماء كفاءات، لا كلمات غامضة.', 'أبلغ عن القلق بشأن التقدم مبكراً ومعك الأدلة.'])}` },
        bank: [
          { id: 'a', q: 'A main purpose of OJT records is to:', o: ['Fill time', 'Show progress and let the next OJTI continue', 'Punish the trainee', 'Replace the debrief'], a: 1, why: 'Records document progress and support continuity between OJTIs.' },
          { id: 'b', q: 'Which belongs in a session report?', o: ['The trainee\'s family situation', 'The traffic level and complexity during the session', 'The OJTI\'s opinion of other trainees', 'Nothing — reports are optional'], a: 1, why: 'Conditions are part of the evidence.' },
          { id: 'c', q: 'Which phrase is best in a report?', o: ['"Good session"', '"Weak"', '"Issued clear read-back corrections to 3 of 3 errors (communication)"', '"OK"'], a: 2, why: 'Specific, factual and linked to a competency.' },
          { id: 'd', q: 'A trainee is clearly not progressing as planned. The OJTI should:', o: ['Wait until the final assessment', 'Raise it early with the training manager, with evidence', 'Hide it to protect the trainee', 'Stop writing reports'], a: 1, why: 'Early action helps the trainee most.' },
          { id: 'e', q: 'Interventions during the session should be:', o: ['Left out of the report', 'Recorded with the reason', 'Recorded only if serious', 'Recorded by the trainee'], a: 1, why: 'Interventions and their reasons are important evidence.' },
          { id: 'f', q: 'The report should end with:', o: ['A grade only', 'The agreed plan for the next session', 'A complaint', 'The OJTI\'s roster'], a: 1, why: 'The plan links sessions together.' },
          { id: 'g', q: 'The tone of a training report should be:', o: ['Personal and emotional', 'Professional and factual', 'Humorous', 'Secret from the trainee'], a: 1, why: 'The trainee reads it; keep it professional.' },
          { id: 'h', q: 'Why do trainees benefit when several OJTIs write good records?', o: ['They do not', 'Each OJTI can continue the training plan without repeating or missing steps', 'It makes training longer', 'It reduces traffic'], a: 1, why: 'Good records give continuity.' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'How trainees learn', ar: 'كيف يتعلم المتدربون', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'Adult learning', min: 15,
        objectives: ['State the principles of adult learning', 'Describe the experiential learning cycle', 'Apply them to OJT sessions'],
        body: `
<h3>Adults learn differently</h3>
<p>Trainee controllers are adults. The principles of adult learning (often linked to Malcolm Knowles) say that adults:</p>
<ul><li>need to know <b>why</b> they are learning something;</li><li>want to be treated as <b>responsible</b> for their own learning;</li><li>bring <b>experience</b> that can be used;</li><li>learn best when the learning solves <b>real problems</b> they face now;</li><li>are motivated more by <b>internal</b> factors (competence, pride) than by external ones.</li></ul>
<h3>Learning from experience</h3>
${fig('2.1', 'Each session is a turn of the cycle: do, review, conclude, plan.', F_KOLB)}
<p>OJT is learning by doing. The trainee <b>experiences</b> the traffic, <b>reflects</b> on it in the debrief, <b>draws conclusions</b> ("I should have started the descent earlier"), and <b>plans</b> what to try next time. The OJTI's job is to keep the cycle turning — especially the reflection, which is easily skipped when everyone is tired.</p>
<h3>In practice</h3>
<ul><li>Explain the purpose of each objective and how it links to real operations.</li><li>Ask before telling: "What did you notice about the two arrivals?"</li><li>Use the trainee's previous experience (simulator, other units).</li><li>Agree the next objectives together.</li></ul>
${key(['Adults need the why, responsibility, relevance and respect for their experience.', 'Learning cycle: experience → reflection → conclusion → plan.', 'Ask before telling; agree objectives together.'])}`,
        ar: { title: 'تعلّم الكبار', objectives: ['بيان مبادئ تعلّم الكبار', 'وصف دورة التعلم بالتجربة', 'تطبيقها في جلسات التدريب على رأس العمل'],
          body: `
<h3>الكبار يتعلمون بطريقة مختلفة</h3>
<p>المراقبون المتدربون كبار. ومبادئ تعلم الكبار (المرتبطة غالباً بمالكوم نولز) تقول إن الكبار:</p>
<ul><li>يحتاجون إلى معرفة <b>لماذا</b> يتعلمون الشيء؛</li><li>يريدون أن يُعامَلوا <b>كمسؤولين</b> عن تعلمهم؛</li><li>يأتون <b>بخبرات</b> يمكن الاستفادة منها؛</li><li>يتعلمون أفضل حين يحل التعلم <b>مشكلات حقيقية</b> يواجهونها الآن؛</li><li>يحفّزهم الدافع <b>الداخلي</b> (الكفاءة، الاعتزاز) أكثر من الخارجي.</li></ul>
<h3>التعلم من التجربة</h3>
${figA('2.1', 'كل جلسة دورة كاملة: افعل، راجع، استنتج، خطط.', F_KOLB)}
<p>التدريب على رأس العمل تعلم بالممارسة. يعيش المتدرب <b>التجربة</b> مع الحركة، ثم <b>يتأمل</b> فيها أثناء المناقشة، ثم <b>يستنتج</b> («كان يجب أن أبدأ الهبوط مبكراً»)، ثم <b>يخطط</b> لما يجربه في المرة القادمة. ومهمة المدرب أن تستمر الدورة — خصوصاً مرحلة التأمل التي تُهمل بسهولة عند التعب.</p>
<h3>في التطبيق</h3>
<ul><li>اشرح الغرض من كل هدف وارتباطه بالعمل الحقيقي.</li><li>اسأل قبل أن تخبر: «ماذا لاحظت عن الطائرتين القادمتين؟»</li><li>استفد من خبرة المتدرب السابقة (المحاكي، وحدات أخرى).</li><li>اتفقا معاً على الأهداف التالية.</li></ul>
${keyA(['الكبار يحتاجون إلى السبب، والمسؤولية، والصلة بالواقع، واحترام خبرتهم.', 'دورة التعلم: تجربة ← تأمل ← استنتاج ← تخطيط.', 'اسأل قبل أن تخبر، واتفقا على الأهداف معاً.'])}` },
        bank: [
          { id: 'a', q: 'According to adult learning principles, adults need to know:', o: ['Nothing before learning', 'Why they are learning something', 'Only the exam questions', 'The instructor\'s age'], a: 1, why: 'Adults learn better when they understand the purpose.' },
          { id: 'b', q: 'Adults are mostly motivated by:', o: ['External rewards only', 'Internal factors such as competence and pride', 'Fear of the instructor', 'Long lectures'], a: 1, why: 'Internal motivation is stronger for adults.' },
          { id: 'c', q: 'The experiential learning cycle is:', o: ['Plan, teach, test, forget', 'Experience, reflection, conclusion, planning/experimentation', 'Read, write, listen, speak', 'Brief, work, leave'], a: 1, why: 'Kolb\'s cycle: concrete experience, reflective observation, abstract conceptualisation, active experimentation.' },
          { id: 'd', q: 'Which stage of the learning cycle is most often skipped after a busy session?', o: ['Experience', 'Reflection in the debrief', 'Traffic', 'Briefing the pilots'], a: 1, why: 'Reflection is easily skipped when people are tired, yet it turns experience into learning.' },
          { id: 'e', q: 'A good OJTI question in the debrief is:', o: ['"Why are you so slow?"', '"What did you notice about the two arrivals?"', '"Did you even read the manual?"', '"Any questions? No? Good."'], a: 1, why: 'Open questions encourage reflection.' },
          { id: 'f', q: 'Adults learn best when learning:', o: ['Is abstract and unrelated to work', 'Solves real problems they face now', 'Is only theory', 'Happens without feedback'], a: 1, why: 'Problem-centred learning suits adults.' },
          { id: 'g', q: 'Using the trainee\'s previous experience is:', o: ['A waste of time', 'A principle of adult learning', 'Not allowed', 'Only for experienced OJTIs'], a: 1, why: 'Adults bring experience that can be used in learning.' },
          { id: 'h', q: 'Agreeing the next session\'s objectives together with the trainee:', o: ['Reduces the OJTI\'s authority', 'Supports responsibility and motivation', 'Is forbidden', 'Is only for assessments'], a: 1, why: 'Adults want responsibility for their learning.' },
        ],
      },
      {
        id: 'M2L2', title: 'Stages of skill acquisition', min: 15,
        objectives: ['Describe the cognitive, associative and autonomous stages', 'Adapt the OJTI\'s approach to each stage', 'Recognise plateaus in progress'],
        body: `
<h3>Three stages</h3>
${fig('2.2', 'How a skill develops, and what the OJTI does at each stage.', F_FITTS)}
<ul><li><b>Cognitive</b> — the trainee is learning the rules and procedures and has to think about every action. Performance is slow, inconsistent and full of small errors. Workload is very high even with little traffic.</li>
<li><b>Associative</b> — the trainee links the rules to real situations. Errors become fewer, actions faster, and the trainee starts to plan ahead.</li>
<li><b>Autonomous</b> — routine actions become automatic, leaving <b>spare mental capacity</b> for planning, unusual events and more traffic.</li></ul>
<h3>Adapting your instruction</h3>
<ul><li><b>Early</b>: start with lighter traffic, explain and demonstrate, give more guidance, intervene earlier.</li><li><b>Middle</b>: increase traffic and complexity step by step, prompt rather than direct, let the trainee solve problems.</li><li><b>Late</b>: give realistic traffic and unusual situations, intervene only when necessary, and assess against the standard.</li></ul>
<h3>Plateaus</h3>
<p>Progress is not a straight line. Many trainees reach a <b>plateau</b> — a period with little visible progress — before the next improvement. Recognise it, keep the trainee motivated, and check whether a different approach (other traffic, other OJTI, simulator practice) is needed.</p>
${key(['Cognitive → associative → autonomous.', 'Guide more early; prompt in the middle; stretch and assess late.', 'Automatic skills free capacity for planning.', 'Plateaus are normal — keep motivation, review the approach.'])}`,
        ar: { title: 'مراحل اكتساب المهارة', objectives: ['وصف المراحل المعرفية والترابطية والتلقائية', 'تكييف أسلوب المدرب مع كل مرحلة', 'التعرف على فترات ثبات التقدم'],
          body: `
<h3>ثلاث مراحل</h3>
${figA('2.2', 'كيف تتطور المهارة، وما يفعله المدرب في كل مرحلة.', F_FITTS)}
<ul><li><b>المرحلة المعرفية (${en('Cognitive')})</b>: يتعلم المتدرب القواعد والإجراءات ويفكر في كل فعل. أداؤه بطيء وغير ثابت وكثير الأخطاء الصغيرة، وعبء عمله عالٍ جداً حتى مع حركة قليلة.</li>
<li><b>المرحلة الترابطية (${en('Associative')})</b>: يربط المتدرب القواعد بالمواقف الحقيقية. تقل الأخطاء وتسرع الأفعال ويبدأ التخطيط المسبق.</li>
<li><b>المرحلة التلقائية (${en('Autonomous')})</b>: تصبح الأفعال الروتينية تلقائية، فتتوفر <b>سعة ذهنية</b> للتخطيط والأحداث غير المعتادة والمزيد من الحركة.</li></ul>
<h3>تكييف التدريب</h3>
<ul><li><b>في البداية</b>: ابدأ بحركة أخف، واشرح ووضّح عملياً، وأعطِ توجيهاً أكثر، وتدخّل مبكراً.</li><li><b>في الوسط</b>: زد الحركة والتعقيد تدريجياً، ونبّه بدل أن تأمر، ودع المتدرب يحل المشكلات.</li><li><b>في النهاية</b>: أعطِ حركة واقعية ومواقف غير معتادة، وتدخّل عند الضرورة فقط، وقيّم وفق المعيار.</li></ul>
<h3>فترات الثبات</h3>
<p>التقدم ليس خطاً مستقيماً. كثير من المتدربين يصلون إلى <b>فترة ثبات</b> — مدة بلا تقدم ظاهر — قبل التحسن التالي. تعرّف عليها، وحافظ على دافعية المتدرب، وتحقق هل يلزم أسلوب مختلف (حركة أخرى، مدرب آخر، تمرين في المحاكي).</p>
${keyA(['معرفية ← ترابطية ← تلقائية.', 'توجيه أكثر في البداية؛ تنبيه في الوسط؛ تحدٍّ وتقييم في النهاية.', 'المهارات التلقائية توفر سعة للتخطيط.', 'فترات الثبات طبيعية — حافظ على الدافعية وراجع الأسلوب.'])}` },
        bank: [
          { id: 'a', q: 'The three stages of skill acquisition are:', o: ['Beginner, expert, master', 'Cognitive, associative, autonomous', 'Brief, work, debrief', 'Theory, simulator, OJT'], a: 1, why: 'Fitts and Posner: cognitive, associative, autonomous.' },
          { id: 'b', q: 'In the cognitive stage, the trainee:', o: ['Works automatically', 'Thinks about every action and makes many small errors', 'Needs no guidance', 'Is ready for assessment'], a: 1, why: 'Early learners must think through each step.' },
          { id: 'c', q: 'The main benefit of reaching the autonomous stage is:', o: ['No need to listen to pilots', 'Spare mental capacity for planning and unusual events', 'Shorter shifts', 'No more training records'], a: 1, why: 'Automatic routine actions free capacity.' },
          { id: 'd', q: 'In the early stage the OJTI should usually:', o: ['Give maximum traffic immediately', 'Use lighter traffic, explain and intervene earlier', 'Stay silent', 'Assess for the licence'], a: 1, why: 'Early learners need more support and lower workload.' },
          { id: 'e', q: 'In the associative stage, a good OJTI technique is to:', o: ['Take over often', 'Prompt rather than direct, and let the trainee solve problems', 'Stop debriefing', 'Reduce traffic to zero'], a: 1, why: 'Prompts build independent problem solving.' },
          { id: 'f', q: 'A plateau in training is:', o: ['A sign the trainee must be removed', 'A normal period with little visible progress', 'A type of airspace', 'A final assessment'], a: 1, why: 'Plateaus are normal; manage motivation and review the approach.' },
          { id: 'g', q: 'A trainee at the cognitive stage has high workload even with little traffic because:', o: ['The traffic is dangerous', 'Every action needs conscious thought', 'The OJTI talks too much', 'The equipment is old'], a: 1, why: 'Without automatic routines, everything takes attention.' },
          { id: 'h', q: 'Late in training the OJTI should:', o: ['Give only easy traffic', 'Provide realistic and unusual situations and assess against the standard', 'Intervene at every call', 'Stop recording'], a: 1, why: 'Late-stage trainees need realistic challenge and assessment.' },
        ],
      },
      {
        id: 'M2L3', title: 'Communication and feedback', min: 15,
        objectives: ['Use active listening and questioning', 'Give constructive, specific feedback', 'Manage the trainee\'s motivation and stress'],
        body: `
<h3>Communication at the position</h3>
<p>During live traffic, OJTI-trainee communication must be <b>brief and clear</b> and never interfere with the frequency. Agree in the briefing how you will communicate (a touch, a note, a short word) and what "I have control" means.</p>
<h3>Active listening and questions</h3>
<ul><li>Listen fully before answering; check understanding ("So you planned to…").</li><li>Use <b>open questions</b> to make the trainee think: "What were your options?", "What would you do differently?"</li><li>Use closed questions to check facts: "Which level did you give SVA12?"</li></ul>
<h3>Constructive feedback</h3>
<ul><li><b>Specific</b> — about an event and a behaviour, not about the person.</li><li><b>Timely</b> — short points during quiet moments; full discussion in the debrief.</li><li><b>Balanced</b> — real strengths as well as improvements; praise must be earned to be believed.</li><li><b>Actionable</b> — ends with what to do next time.</li></ul>
<p class="small" style="font-family:ui-monospace,Menlo,monospace">Not: "Your sequencing was bad."<br>Better: "SVA12 and RJA34 both reached 10 NM final together. Next time, decide the order by 30 NM and use speed early."</p>
<h3>Motivation and stress</h3>
<p>Live traffic, assessment and being watched are stressful. Too much stress blocks learning. Build trust, keep a calm voice, acknowledge progress, and adjust traffic or objectives when the trainee is overloaded.</p>
${key(['At the position: brief, clear, agreed signals; never disturb the frequency.', 'Listen actively; open questions make the trainee think.', 'Feedback: specific, timely, balanced, actionable.', 'Manage stress — calm voice, trust, adjusted objectives.'])}`,
        ar: { title: 'التواصل والتغذية الراجعة', objectives: ['استخدام الاستماع الفعّال والأسئلة', 'إعطاء تغذية راجعة بنّاءة ومحددة', 'إدارة دافعية المتدرب وضغطه'],
          body: `
<h3>التواصل عند الموقع</h3>
<p>أثناء الحركة الحية يجب أن يكون التواصل بين المدرب والمتدرب <b>موجزاً وواضحاً</b> ولا يتداخل أبداً مع التردد. اتفقا في الإحاطة على طريقة التواصل (لمسة، ملاحظة، كلمة قصيرة) وعلى معنى «${en('I have control')}».</p>
<h3>الاستماع الفعّال والأسئلة</h3>
<ul><li>استمع كاملاً قبل أن تجيب، وتحقق من الفهم («إذن كنت تخطط لـ…»).</li><li>استخدم <b>الأسئلة المفتوحة</b> ليفكر المتدرب: «ما الخيارات التي كانت لديك؟»، «ماذا ستفعل بشكل مختلف؟»</li><li>واستخدم الأسئلة المغلقة للتحقق من الحقائق: «أي مستوى أعطيت SVA12؟»</li></ul>
<h3>التغذية الراجعة البنّاءة</h3>
<ul><li><b>محددة</b>: عن حدث وسلوك، لا عن الشخص.</li><li><b>في وقتها</b>: نقاط قصيرة في لحظات الهدوء، والنقاش الكامل في المناقشة.</li><li><b>متوازنة</b>: نقاط قوة حقيقية مع نقاط التحسين؛ والمدح يجب أن يكون مستحقاً ليُصدَّق.</li><li><b>قابلة للتطبيق</b>: تنتهي بما يفعله في المرة القادمة.</li></ul>
<p class="small" dir="ltr" style="font-family:ui-monospace,Menlo,monospace;text-align:left">Not: "Your sequencing was bad."<br>Better: "SVA12 and RJA34 both reached 10 NM final together. Next time, decide the order by 30 NM and use speed early."</p>
<h3>الدافعية والضغط</h3>
<p>الحركة الحية والتقييم والمراقبة كلها مصادر ضغط، والضغط الزائد يعيق التعلم. ابنِ الثقة، وحافظ على صوت هادئ، واعترف بالتقدم، وعدّل الحركة أو الأهداف عندما يكون المتدرب مثقلاً.</p>
${keyA(['عند الموقع: موجز، واضح، إشارات متفق عليها؛ ولا تشويش على التردد.', 'استمع بفاعلية؛ والأسئلة المفتوحة تجعل المتدرب يفكر.', 'التغذية الراجعة: محددة، في وقتها، متوازنة، قابلة للتطبيق.', 'أدِر الضغط — صوت هادئ، ثقة، أهداف معدَّلة.'])}` },
        bank: [
          { id: 'a', q: 'During live traffic, OJTI-trainee communication should be:', o: ['Long explanations', 'Brief, clear and never interfere with the frequency', 'Only after the shift', 'Through the pilot'], a: 1, why: 'Safety and the frequency come first.' },
          { id: 'b', q: 'Which is an open question?', o: ['"Did you give FL240?"', '"What were your options for the two arrivals?"', '"Is that right?"', '"Yes or no?"'], a: 1, why: 'Open questions invite thinking and reflection.' },
          { id: 'c', q: 'Constructive feedback should be:', o: ['General and about the person', 'Specific, timely, balanced and actionable', 'Only negative', 'Only positive'], a: 1, why: 'These are the qualities of useful feedback.' },
          { id: 'd', q: 'Which feedback is most useful?', o: ['"Your sequencing was bad."', '"Bad day."', '"Both reached 10 NM final together; next time decide the order by 30 NM and use speed early."', '"Try harder."'], a: 2, why: 'It is specific and tells the trainee what to do next time.' },
          { id: 'e', q: 'Why must praise be earned?', o: ['It is not important', 'Unearned praise is not believed and loses its value', 'Praise is forbidden', 'To save time'], a: 1, why: 'Credible praise motivates; empty praise does not.' },
          { id: 'f', q: 'Too much stress during training:', o: ['Always improves learning', 'Blocks learning', 'Has no effect', 'Is required for assessment'], a: 1, why: 'High stress narrows attention and blocks learning.' },
          { id: 'g', q: 'What should be agreed in the briefing about communication?', o: ['Nothing', 'How OJTI and trainee will communicate and what "I have control" means', 'The trainee\'s salary', 'The weather'], a: 1, why: 'Agreed signals avoid confusion at the position.' },
          { id: 'h', q: 'Active listening includes:', o: ['Interrupting quickly', 'Checking understanding by summarising what the trainee said', 'Looking at the radar only', 'Giving the answer immediately'], a: 1, why: 'Summarising confirms understanding.' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'The training session', ar: 'جلسة التدريب', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Planning and briefing', min: 15,
        objectives: ['Plan a session from the training plan and records', 'Write clear session objectives', 'Give an effective pre-session briefing'],
        body: `
<h3>Plan before you plug in</h3>
<ul><li>Read the trainee's <b>training plan</b> and the <b>last reports</b>.</li><li>Check the expected traffic, weather, equipment status and any special events.</li><li>Choose <b>one to three objectives</b> that fit the trainee's stage and the expected conditions.</li></ul>
<h3>Good objectives</h3>
<p>Objectives should be <b>specific, measurable and achievable</b> in this session, and linked to a competency. "Today: plan the arrival sequence by 40 NM and use speed control before vectors (traffic and capacity management)" is better than "work on radar".</p>
<h3>The briefing</h3>
<ul><li>Objectives for the session and why they matter.</li><li>Expected traffic and conditions.</li><li>What the trainee should focus on; what you will look for.</li><li>How you will communicate and when you will intervene; the words for taking control ("I have control" / "You have control").</li><li>Questions from the trainee.</li></ul>
<p>Keep it short — five minutes is often enough — and do it away from the position, before the trainee plugs in.</p>
${key(['Read the plan and last reports; check traffic and equipment.', '1–3 specific, measurable objectives linked to competencies.', 'Brief objectives, conditions, focus, communication and intervention.', 'Short and away from the position.'])}`,
        ar: { title: 'التخطيط والإحاطة', objectives: ['التخطيط للجلسة من خطة التدريب والسجلات', 'كتابة أهداف واضحة للجلسة', 'تقديم إحاطة فعّالة قبل الجلسة'],
          body: `
<h3>خطط قبل أن تبدأ</h3>
<ul><li>اقرأ <b>خطة التدريب</b> للمتدرب و<b>آخر التقارير</b>.</li><li>تحقق من الحركة المتوقعة، والطقس، وحالة المعدات، وأي أحداث خاصة.</li><li>اختر <b>من هدف إلى ثلاثة أهداف</b> تناسب مرحلة المتدرب والظروف المتوقعة.</li></ul>
<h3>الأهداف الجيدة</h3>
<p>يجب أن تكون الأهداف <b>محددة وقابلة للقياس وممكنة التحقيق</b> في هذه الجلسة، ومرتبطة بكفاءة. فهدف «اليوم: خطط لترتيب القادمين عند 40 ميلاً واستخدم التحكم في السرعة قبل التوجيه (إدارة الحركة والسعة)» أفضل من «اشتغل على الرادار».</p>
<h3>الإحاطة</h3>
<ul><li>أهداف الجلسة وسبب أهميتها.</li><li>الحركة والظروف المتوقعة.</li><li>ما يركز عليه المتدرب، وما ستبحث عنه أنت.</li><li>طريقة التواصل ومتى ستتدخل؛ وعبارات استلام المسؤولية (${en('"I have control" / "You have control"')}).</li><li>أسئلة المتدرب.</li></ul>
<p>اجعلها قصيرة — خمس دقائق تكفي غالباً — وبعيداً عن الموقع، قبل أن يبدأ المتدرب.</p>
${keyA(['اقرأ الخطة وآخر التقارير؛ وتحقق من الحركة والمعدات.', '1–3 أهداف محددة قابلة للقياس مرتبطة بالكفاءات.', 'الإحاطة: الأهداف، الظروف، التركيز، التواصل، التدخل.', 'قصيرة وبعيداً عن الموقع.'])}` },
        bank: [
          { id: 'a', q: 'Before a session, the OJTI should first:', o: ['Plug in immediately', 'Read the training plan and the last reports', 'Ask the pilots', 'Check the canteen menu'], a: 1, why: 'Planning starts from the plan and previous records.' },
          { id: 'b', q: 'How many objectives are usually suitable for one session?', o: ['None', 'One to three', 'Ten or more', 'As many as possible'], a: 1, why: 'A few clear objectives keep the session focused.' },
          { id: 'c', q: 'Which is the best session objective?', o: ['"Work on radar"', '"Plan the arrival sequence by 40 NM and use speed control before vectors"', '"Be better"', '"No mistakes"'], a: 1, why: 'It is specific, measurable and linked to a competency.' },
          { id: 'd', q: 'The briefing should include:', o: ['The objectives, expected conditions and how intervention will work', 'Only the weather', 'The trainee\'s previous failures in detail', 'Nothing — just start'], a: 0, why: 'These are the key elements of a briefing.' },
          { id: 'e', q: 'Where should the briefing normally take place?', o: ['On the frequency', 'Away from the position, before the trainee plugs in', 'During the busiest traffic', 'After the debrief'], a: 1, why: 'A brief away from the position avoids distraction.' },
          { id: 'f', q: 'Why agree the words "I have control / You have control"?', o: ['For fun', 'So that the change of responsibility is clear to both', 'Pilots require it', 'It is not needed'], a: 1, why: 'Clear handover of control prevents confusion.' },
          { id: 'g', q: 'Session objectives should fit:', o: ['The OJTI\'s preferences only', 'The trainee\'s stage and the expected conditions', 'The weekend', 'The previous trainee'], a: 1, why: 'Objectives must be achievable with the expected traffic.' },
          { id: 'h', q: 'A typical briefing length is:', o: ['About five minutes', 'Two hours', 'No briefing', 'The whole shift'], a: 0, why: 'Short and focused is usually best.' },
        ],
      },
      {
        id: 'M3L2', title: 'Monitoring and intervention', min: 20,
        objectives: ['Monitor the trainee and the traffic at the same time', 'Choose the right level of intervention', 'Take over control safely'],
        body: `
<h3>Monitoring</h3>
<p>The OJTI monitors <b>two things at once</b>: the traffic (is it safe and efficient?) and the trainee (what is he or she doing, and why?). Watch the screen or the runway, listen to every transmission and read-back, follow strips or labels, and note events with times for the debrief.</p>
<h3>When to intervene</h3>
<p>Intervene <b>before</b> safety is affected, early enough that the situation can still be solved with normal instructions. Also intervene when service would be seriously degraded (large delay, wrong level for a long time). Do not intervene for small matters of style that do not affect safety or service.</p>
<h3>Levels of intervention</h3>
${fig('3.1', 'Use the lowest level that keeps the traffic safe.', F_INTERV)}
<ul><li><b>Observe</b> — let the trainee work and find the problem.</li><li><b>Prompt</b> — draw attention: "Check SVA12's level."</li><li><b>Suggest</b> — offer a solution: "Consider a left turn for SVA12."</li><li><b>Direct</b> — tell the trainee exactly what to say.</li><li><b>Take over</b> — "I have control"; the OJTI transmits. Hand back clearly: "You have control."</li></ul>
<h3>After an intervention</h3>
<p>Make the traffic safe first, then hand back control when the trainee is ready. Note what happened and discuss it in the debrief — the reason for the intervention is a key learning point.</p>
${key(['Monitor the traffic and the trainee together.', 'Intervene before safety is affected — not for style.', 'Observe → prompt → suggest → direct → take over.', '"I have control" / "You have control"; debrief every intervention.'])}`,
        ar: { title: 'المراقبة والتدخل', objectives: ['مراقبة المتدرب والحركة في الوقت نفسه', 'اختيار مستوى التدخل المناسب', 'استلام المسؤولية بأمان'],
          body: `
<h3>المراقبة</h3>
<p>يراقب المدرب <b>أمرين في وقت واحد</b>: الحركة (هل هي آمنة وفعّالة؟) والمتدرب (ماذا يفعل ولماذا؟). راقب الشاشة أو المدرج، واستمع إلى كل إرسال وكل إعادة، وتابع الأشرطة أو البطاقات، وسجّل الأحداث مع أوقاتها للمناقشة.</p>
<h3>متى تتدخل</h3>
<p>تدخّل <b>قبل</b> أن تتأثر السلامة، مبكراً بما يكفي لحل الموقف بتعليمات عادية. وتدخّل أيضاً إذا كانت الخدمة ستتأثر بشدة (تأخير كبير، مستوى خاطئ لمدة طويلة). ولا تتدخل في أمور الأسلوب الصغيرة التي لا تؤثر في السلامة أو الخدمة.</p>
<h3>مستويات التدخل</h3>
${figA('3.1', 'استخدم أدنى مستوى يحفظ سلامة الحركة.', F_INTERV)}
<ul><li><b>الملاحظة</b>: دع المتدرب يعمل ويكتشف المشكلة.</li><li><b>التنبيه</b>: لفت الانتباه: «تحقق من مستوى SVA12».</li><li><b>الاقتراح</b>: تقديم حل: «فكّر في انعطاف يسار لـ SVA12».</li><li><b>التوجيه</b>: إخبار المتدرب بما يقوله بالضبط.</li><li><b>الاستلام</b>: «${en('I have control')}»؛ ويرسل المدرب بنفسه. ثم يعيد المسؤولية بوضوح: «${en('You have control')}».</li></ul>
<h3>بعد التدخل</h3>
<p>اجعل الحركة آمنة أولاً، ثم أعد المسؤولية حين يكون المتدرب جاهزاً. سجّل ما حدث وناقشه في المناقشة — فسبب التدخل نقطة تعلم أساسية.</p>
${keyA(['راقب الحركة والمتدرب معاً.', 'تدخّل قبل أن تتأثر السلامة — لا من أجل الأسلوب.', 'ملاحظة ← تنبيه ← اقتراح ← توجيه ← استلام.', '«I have control» / «You have control»؛ وناقش كل تدخل.'])}` },
        bank: [
          { id: 'a', q: 'While the trainee works, the OJTI monitors:', o: ['Only the trainee\'s body language', 'Both the traffic and the trainee', 'Only the clock', 'Only the strips'], a: 1, why: 'The OJTI must watch the traffic and the trainee.' },
          { id: 'b', q: 'The OJTI should intervene:', o: ['After a loss of separation', 'Before safety is affected, while normal instructions can still solve it', 'Never', 'For any difference in style'], a: 1, why: 'Early enough to keep the traffic safe.' },
          { id: 'c', q: '"Check SVA12\'s level" is which level of intervention?', o: ['Observe', 'Prompt', 'Direct', 'Take over'], a: 1, why: 'It draws attention without giving the solution.' },
          { id: 'd', q: '"Consider a left turn for SVA12" is:', o: ['A prompt', 'A suggestion', 'A take-over', 'Observation'], a: 1, why: 'It offers a solution for the trainee to use.' },
          { id: 'e', q: 'The general rule for choosing the level of intervention is:', o: ['Always take over', 'Use the lowest level that keeps the traffic safe', 'Always stay silent', 'Use the highest level'], a: 1, why: 'Lower levels keep learning going; safety sets the limit.' },
          { id: 'f', q: 'When taking over, the OJTI says:', o: ['"Move over"', '"I have control"', '"Wait"', 'Nothing'], a: 1, why: 'Use the agreed words so responsibility is clear.' },
          { id: 'g', q: 'A trainee uses a different but safe and efficient technique. The OJTI should:', o: ['Take over immediately', 'Not intervene; discuss it in the debrief if useful', 'Report the trainee', 'Stop the session'], a: 1, why: 'Do not intervene for style if safety and service are fine.' },
          { id: 'h', q: 'After an intervention, the OJTI should:', o: ['Never mention it', 'Make the traffic safe, hand back when ready, and discuss it in the debrief', 'End the training', 'Keep control for the rest of the shift'], a: 1, why: 'The intervention is a key learning point.' },
        ],
      },
      {
        id: 'M3L3', title: 'Debriefing', min: 15,
        objectives: ['Run a structured debrief', 'Encourage the trainee\'s self-assessment', 'End with clear actions and a record'],
        body: `
<h3>Why debrief?</h3>
<p>The debrief is where experience becomes learning. Without it the trainee repeats the same errors. Hold it <b>soon</b> after the session, in a <b>quiet place</b>, with enough time.</p>
${fig('3.2', 'A structured debrief.', F_DEBRIEF)}
<h3>Structure</h3>
<ol><li><b>Open</b> — remind the objectives and set a positive, professional tone.</li><li><b>Trainee self-assessment first</b> — "How did it go? What went well? What would you change?" Trainees who analyse their own performance learn more, and you learn how they think.</li><li><b>Discuss key events</b> — use your notes with times and call signs; link them to competencies.</li><li><b>Agree</b> strengths and areas to improve — two or three of each is enough.</li><li><b>Plan</b> — objectives for the next session; then <b>record</b> it.</li></ol>
<h3>Good practice</h3>
<ul><li>Talk about <b>behaviour and facts</b>, not personality.</li><li>Ask more than you tell; let silences work.</li><li>Do not overload: focus on the most important points.</li><li>Explain every intervention.</li><li>End positively, with a clear plan.</li></ul>
${key(['Debrief soon, in a quiet place, with time.', 'Open → trainee self-assessment → events → agree → plan and record.', 'Facts and behaviours; a few key points.', 'Explain interventions; end with a clear plan.'])}`,
        ar: { title: 'المناقشة بعد الجلسة', objectives: ['إدارة مناقشة منظمة', 'تشجيع التقييم الذاتي للمتدرب', 'الختام بإجراءات واضحة وتسجيلها'],
          body: `
<h3>لماذا المناقشة؟</h3>
<p>المناقشة (${en('debrief')}) هي المكان الذي تتحول فيه التجربة إلى تعلم. وبدونها يكرر المتدرب الأخطاء نفسها. اعقدها <b>بعد الجلسة بقليل</b>، في <b>مكان هادئ</b>، ومع وقت كافٍ.</p>
${figA('3.2', 'مناقشة منظمة.', F_DEBRIEF)}
<h3>الخطوات</h3>
<ol><li><b>الافتتاح</b>: التذكير بالأهداف وإيجاد جو إيجابي ومهني.</li><li><b>التقييم الذاتي للمتدرب أولاً</b>: «كيف كانت؟ ما الذي سار جيداً؟ ماذا ستغير؟» المتدرب الذي يحلل أداءه يتعلم أكثر، وتعرف أنت كيف يفكر.</li><li><b>مناقشة الأحداث الرئيسية</b>: استخدم ملاحظاتك بالأوقات والنداءات، واربطها بالكفاءات.</li><li><b>الاتفاق</b> على نقاط القوة ومجالات التحسين — اثنتان أو ثلاث من كل منها تكفي.</li><li><b>الخطة</b>: أهداف الجلسة التالية، ثم <b>تسجيلها</b>.</li></ol>
<h3>ممارسات جيدة</h3>
<ul><li>تحدث عن <b>السلوك والحقائق</b> لا عن الشخصية.</li><li>اسأل أكثر مما تخبر، ودع لحظات الصمت تعمل.</li><li>لا تُثقل المتدرب: ركّز على أهم النقاط.</li><li>اشرح كل تدخل.</li><li>اختم بإيجابية وبخطة واضحة.</li></ul>
${keyA(['ناقش قريباً، في مكان هادئ، ومع وقت كافٍ.', 'افتتاح ← تقييم ذاتي ← أحداث ← اتفاق ← خطة وتسجيل.', 'حقائق وسلوكيات؛ وبضع نقاط رئيسية.', 'اشرح التدخلات؛ واختم بخطة واضحة.'])}` },
        bank: [
          { id: 'a', q: 'The debrief should normally take place:', o: ['Weeks later', 'Soon after the session, in a quiet place', 'On the frequency', 'Only after failures'], a: 1, why: 'Memories are fresh and the setting allows reflection.' },
          { id: 'b', q: 'In a structured debrief, who speaks first about the performance?', o: ['The OJTI', 'The trainee, with a self-assessment', 'The supervisor', 'The pilots'], a: 1, why: 'Self-assessment first encourages reflection.' },
          { id: 'c', q: 'How many improvement points should usually be agreed?', o: ['As many as possible', 'Two or three key points', 'None', 'Twenty'], a: 1, why: 'Too many points overload the trainee.' },
          { id: 'd', q: 'Debrief discussion should focus on:', o: ['The trainee\'s personality', 'Behaviour and facts linked to competencies', 'Other trainees', 'The OJTI\'s own career'], a: 1, why: 'Facts and behaviours are fair and actionable.' },
          { id: 'e', q: 'The debrief should end with:', o: ['A list of all errors', 'A clear plan for the next session, recorded', 'Silence', 'A grade only'], a: 1, why: 'The plan links this session to the next.' },
          { id: 'f', q: 'Interventions made during the session should be:', o: ['Ignored', 'Explained in the debrief', 'Hidden from the record', 'Discussed only with the supervisor'], a: 1, why: 'The reason for an intervention is a key learning point.' },
          { id: 'g', q: 'Why let the trainee assess himself or herself first?', o: ['To save the OJTI\'s energy', 'Trainees learn more by analysing their own performance', 'It is required by pilots', 'It avoids writing a report'], a: 1, why: 'Self-analysis deepens learning and shows how the trainee thinks.' },
          { id: 'h', q: 'The debrief is the stage of the learning cycle where:', o: ['Experience becomes learning through reflection', 'The traffic is controlled', 'The licence is issued', 'Nothing happens'], a: 0, why: 'Reflection and conclusions happen in the debrief.' },
        ],
      },
    ],
  },
  // ---- modules 4–6: outline, content in preparation ----
  { id: 'M4', title: 'Assessment', ar: 'التقييم', ready: false, lessons: [
    { id: 'M4L1', title: 'Principles of assessment', arTitle: 'مبادئ التقييم' }, { id: 'M4L2', title: 'Observing and recording evidence', arTitle: 'الملاحظة وتسجيل الأدلة' }, { id: 'M4L3', title: 'Progress decisions and reports', arTitle: 'قرارات التقدم والتقارير' }] },
  { id: 'M5', title: 'Human factors in OJT', ar: 'العوامل البشرية في التدريب على رأس العمل', ready: false, lessons: [
    { id: 'M5L1', title: 'Workload of the OJTI', arTitle: 'عبء عمل المدرب' }, { id: 'M5L2', title: 'Trainee stress and confidence', arTitle: 'ضغط المتدرب وثقته' }, { id: 'M5L3', title: 'Teamwork at the position', arTitle: 'العمل الجماعي عند الموقع' }] },
  { id: 'M6', title: 'Difficult training situations', ar: 'مواقف التدريب الصعبة', ready: false, lessons: [
    { id: 'M6L1', title: 'Slow progress', arTitle: 'التقدم البطيء' }, { id: 'M6L2', title: 'Unsafe performance', arTitle: 'الأداء غير الآمن' }, { id: 'M6L3', title: 'Conflicts and communication problems', arTitle: 'الخلافات ومشكلات التواصل' }] },
];
