// 325 OJTI — modules 7–9: assessment and evidence (Handout 7), difficult situations (Handout 8), the integrated session and after the course (Handouts 9 and 10).
import { fig, figA, key, keyA, en, table, src, F_GRADE } from './kit.js';

export const PART_C = [
  {
    id: 'M7', title: 'Assessment and evidence', ar: 'التقييم والأدلة', ready: true,
    lessons: [
      {
        id: 'M7L1', title: 'Principles and the grading scale', min: 15,
        objectives: ['Explain validity and reliability', 'Grade on the 1 to 4 scale', 'Use the three assessment tools'],
        body: `
<p><b>Grade each competency on its own timed evidence, against the descriptor, not against your impression of the whole session.</b></p>
<h3>Principles of competency-based assessment (Vol II 3.7.2)</h3>
<ul><li><b>Clear criteria</b>: everyone knows the standard before the session.</li><li><b>Integrated performance</b>: competencies are judged together in real work, not one at a time.</li><li><b>Multiple observations</b>: one session is never enough for a decision.</li><li><b>Validity</b>: it measures what it should. Grading "communication" on how friendly the trainee is: not valid.</li><li><b>Reliability</b>: another assessor would give the same grade. One OJTI gives 2, another 4 for the same session: not reliable.</li></ul>
<h3>The grading scale</h3>
${fig('7.1', 'Grades 1 and 2 are not competent; 3 and 4 are competent.', F_GRADE)}
<p>Example (separation): 1 — a loss of separation, or more than one takeover for conflicts; 2 — conflicts resolved safely but after prompts or with little margin; 3 — detects and resolves conflicts on time without support; 4 — plans ahead so conflicts do not develop. <b>Grade 3 is the target, not an average mark.</b></p>
<h3>Three assessment tools (Vol II 3.7.7.6)</h3>
${table(['Tool', 'What it is', 'When'], [['Evidence guide', 'Word pictures of each behaviour at the standard', 'To decide between 2 and 3'], ['Competency checklist (Form 9)', 'Nine competencies, timed evidence, a grade for each observed', 'Every assessed session'], ['Competency assessment form (Form 10)', 'The overall decision', 'After both summatives and the exam']])}
${key(['Clear criteria, integrated performance, multiple observations, validity, reliability.', '1 unsatisfactory · 2 needs development · 3 competent · 4 exemplary.', 'Grade 3 is the target; every grade needs timed evidence.', 'Evidence guide, Form 9, Form 10.'])}
${src('Source: Handout 7 (03-08); Doc 10056 Vol II 3.7.')}`,
        ar: { title: 'المبادئ وسلم الدرجات', objectives: ['شرح الصدق والثبات في التقييم', 'التقييم على سلم من 1 إلى 4', 'استخدام أدوات التقييم الثلاث'],
          body: `
<p><b>قيّم كل كفاءة بأدلتها المؤقتة الخاصة، مقابل الوصف المعياري، لا مقابل انطباعك عن الجلسة كلها.</b></p>
<h3>مبادئ التقييم القائم على الكفاءة (${en('Vol II 3.7.2')})</h3>
<ul><li><b>معايير واضحة</b>: يعرف الجميع المعيار قبل الجلسة.</li><li><b>أداء متكامل</b>: تُقيَّم الكفاءات معاً في عمل حقيقي، لا واحدة تلو الأخرى.</li><li><b>ملاحظات متعددة</b>: جلسة واحدة لا تكفي أبداً لاتخاذ قرار.</li><li><b>الصدق</b>: يقيس ما يجب أن يقيسه. تقييم «الاتصال» حسب لطف المتدرب: غير صادق.</li><li><b>الثبات</b>: يعطي مقيّم آخر الدرجة نفسها. مدرب يعطي 2 وآخر 4 للجلسة نفسها: غير ثابت.</li></ul>
<h3>سلم الدرجات</h3>
${figA('7.1', 'الدرجتان 1 و2 غير كفء؛ و3 و4 كفء.', F_GRADE)}
<p>مثال (الفصل): 1 — فقدان فصل، أو أكثر من استلام بسبب التعارضات؛ 2 — حلّ التعارضات بأمان لكن بعد تنبيهات أو بهامش ضئيل؛ 3 — يكتشف التعارضات ويحلها في الوقت دون دعم؛ 4 — يخطط مسبقاً فلا تنشأ التعارضات. <b>الدرجة 3 هي الهدف، لا متوسطاً.</b></p>
<h3>أدوات التقييم الثلاث (${en('Vol II 3.7.7.6')})</h3>
${table(['الأداة', 'ما هي', 'متى'], [['دليل الأدلة', 'وصف لفظي لكل سلوك عند المعيار', 'للتمييز بين 2 و3'], ['قائمة الكفاءات (النموذج 9)', 'تسع كفاءات وأدلة مؤقتة ودرجة لكل كفاءة لوحظت', 'كل جلسة مقيَّمة'], ['نموذج تقييم الكفاءة (النموذج 10)', 'القرار النهائي', 'بعد التقييمين الختاميين والاختبار']])}
${keyA(['معايير واضحة، وأداء متكامل، وملاحظات متعددة، وصدق، وثبات.', '1 غير مرضٍ · 2 يحتاج تطويراً · 3 كفء · 4 متميز.', 'الدرجة 3 هي الهدف؛ وكل درجة تحتاج دليلاً مؤقتاً.', 'دليل الأدلة، والنموذج 9، والنموذج 10.'])}
${src('المصدر: النشرة 7 (03-08).')}` },
        bank: [
          { id: 'a', q: 'Grading "communication" on how friendly the trainee is breaks:', o: ['Reliability', 'Validity', 'Confidentiality', 'Alignment'], a: 1, why: 'It does not measure what it should.' },
          { id: 'b', q: 'Two OJTIs give 2 and 4 for the same session. This shows poor:', o: ['Validity', 'Reliability', 'Rapport', 'Planning'], a: 1, why: 'Reliability = another assessor would give the same grade.' },
          { id: 'c', q: 'Which grades are "competent"?', o: ['1 and 2', '2 and 3', '3 and 4', 'Only 4'], a: 2, why: '1–2 not competent; 3–4 competent.' },
          { id: 'd', q: 'Conflicts resolved safely but only after prompts, with little margin, is grade:', o: ['1', '2', '3', '4'], a: 1, why: 'Needs development: safe with prompts.' },
          { id: 'e', q: 'Grade 3 is:', o: ['An average mark', 'The target', 'A fail', 'Only for experts'], a: 1, why: 'Grade 3 is the target, not an average.' },
          { id: 'f', q: 'Which tool helps decide between grade 2 and grade 3?', o: ['Form 10', 'The evidence guide', 'The roster', 'The ATIS'], a: 1, why: 'Word pictures at the standard.' },
        ],
      },
      {
        id: 'M7L2', title: 'Assessor errors, calibration and root causes', min: 15,
        objectives: ['Recognise and avoid common assessor errors', 'Explain calibration', 'Find the root cause before choosing a remedy'],
        body: `
<h3>Assessor errors</h3>
${table(['Error', 'What happens', 'Guard'], [['Halo', 'One event colours every grade', 'Grade each competency separately'], ['Recency', 'The last minutes dominate', 'Use timed notes from the whole session'], ['First impression', 'The first minutes dominate', 'Evidence across the session'], ['Leniency', 'Grades too kind, to avoid conflict', 'Return to the descriptor'], ['Central tendency', 'Everything is a safe 2 or 3', 'Commit to what the evidence shows']])}
<h3>Calibration</h3>
<p>Calibration keeps OJTIs consistent: everyone grades the same session or event log alone, compares, discusses every gap over one point, and agrees which evidence decides a 2 versus a 3. Take part in your unit's calibration at least once a year.</p>
<h3>Cause before cure (Vol II 4.4 c)</h3>
<p>One symptom can have several causes. Vol II's example: the trainee becomes overloaded, then makes poor control decisions. Possible causes:</p>
<ol><li>Not using the tools that increase efficiency.</li><li>Too much attention on the tools, not enough on the traffic.</li><li>Not fully familiar with procedures, so time goes on working out what to do.</li><li>Not acting to keep demand below capacity.</li></ol>
<p>Correcting the control decisions alone leaves the real problem in place. To tell the causes apart: ask at quiet moments what the trainee is planning, ask them to explain the plan before acting, watch how they use the tools, check procedures off position. <b>The symptom often sits in one competency and the cause in another.</b></p>
${key(['Halo, recency, first impression, leniency, central tendency.', 'Calibrate at least once a year.', 'Find the cause before the cure — symptom and cause are often in different competencies.'])}
${src('Source: Handout 7 (03-08); Doc 10056 Vol II 4.4 c.')}`,
        ar: { title: 'أخطاء المقيّم والمعايرة والأسباب الجذرية', objectives: ['التعرف على أخطاء المقيّم الشائعة وتجنبها', 'شرح المعايرة', 'إيجاد السبب الجذري قبل اختيار العلاج'],
          body: `
<h3>أخطاء المقيّم</h3>
${table(['الخطأ', 'ما يحدث', 'الوقاية'], [['الهالة', 'حدث واحد يلوّن كل الدرجات', 'قيّم كل كفاءة على حدة'], ['الأحدث', 'آخر الدقائق تطغى', 'استخدم ملاحظات مؤقتة من الجلسة كلها'], ['الانطباع الأول', 'أول الدقائق تطغى', 'أدلة من الجلسة كلها'], ['التساهل', 'درجات لطيفة جداً لتجنب الخلاف', 'ارجع إلى الوصف المعياري'], ['النزعة المركزية', 'كل شيء 2 أو 3 «آمنة»', 'التزم بما تُظهره الأدلة']])}
<h3>المعايرة</h3>
<p>المعايرة تحافظ على ثبات المدربين: يقيّم الجميع الجلسة نفسها أو سجل الأحداث نفسه كلٌّ وحده، ثم يقارنون، ويناقشون كل فرق يزيد عن درجة، ويتفقون على الدليل الذي يحسم بين 2 و3. شارك في معايرة وحدتك مرة في السنة على الأقل.</p>
<h3>السبب قبل العلاج (${en('Vol II 4.4 c')})</h3>
<p>العرض الواحد قد تكون له أسباب عدة. مثال الدليل: يُثقَل المتدرب ثم يتخذ قرارات مراقبة ضعيفة. الأسباب المحتملة:</p>
<ol><li>لا يستخدم الأدوات التي تزيد الكفاءة.</li><li>يعطي الأدوات انتباهاً زائداً والحركة انتباهاً قليلاً.</li><li>ليس متمكناً تماماً من الإجراءات، فيذهب الوقت في التفكير فيما يفعل.</li><li>لا يتصرف لإبقاء الطلب أقل من السعة.</li></ol>
<p>تصحيح قرارات المراقبة وحدها يترك المشكلة الحقيقية قائمة. وللتمييز بين الأسباب: اسأل في الهدوء عما يخطط له، واطلب منه شرح خطته قبل التنفيذ، وراقب كيف يستخدم الأدوات، وتحقق من الإجراءات خارج الموقع. <b>العرض كثيراً ما يكون في كفاءة والسبب في كفاءة أخرى.</b></p>
${keyA(['الهالة، الأحدث، الانطباع الأول، التساهل، النزعة المركزية.', 'عايِر مرة في السنة على الأقل.', 'السبب قبل العلاج — العرض والسبب غالباً في كفاءتين مختلفتين.'])}
${src('المصدر: النشرة 7 (03-08).')}` },
        bank: [
          { id: 'a', q: 'One bad event lowers every grade in the report. This is the:', o: ['Halo error', 'Recency error', 'Leniency error', 'Central tendency'], a: 0, why: 'One event colours every grade.' },
          { id: 'b', q: 'The last minutes of the session dominate the grades. This is:', o: ['First impression', 'Recency', 'Halo', 'Leniency'], a: 1, why: 'Guard: timed notes from the whole session.' },
          { id: 'c', q: 'Giving everyone a safe 2 or 3 is:', o: ['Calibration', 'Central tendency', 'Validity', 'Halo'], a: 1, why: 'Commit to what the evidence shows.' },
          { id: 'd', q: 'In calibration, OJTIs:', o: ['Copy the senior OJTI\'s grades', 'Grade the same session alone, compare, and discuss every gap over one point', 'Never discuss grades', 'Grade different sessions'], a: 1, why: 'Handout 7.' },
          { id: 'e', q: 'A trainee is overloaded and then makes poor decisions. The OJTI should first:', o: ['Correct the decisions only', 'Find the root cause', 'Take over every time', 'Reduce the grade'], a: 1, why: 'Cause before cure (Vol II 4.4 c).' },
          { id: 'f', q: 'Which is a possible cause listed in Vol II for overload leading to poor decisions?', o: ['Too much sleep', 'Not fully familiar with procedures', 'Too much traffic information to pilots', 'A good debrief'], a: 1, why: 'One of the four causes.' },
        ],
      },
      {
        id: 'M7L3', title: 'Noting at the position and the progress report', min: 15,
        objectives: ['Take short timed notes safely', 'Write a progress report the next OJTI can use', 'Know the GACAR Part 171 report requirements'],
        body: `
<h3>Observing and noting at the position</h3>
<p><b>Safety first, notes second: never write while a conflict develops.</b> Note the minute plus three or four words ("11 · SVA176 rb 9000 feet missed · L2 · − COM") and expand into sentences right after the session. Record what went well, not only errors.</p>
<h3>The progress report: written for the next OJTI</h3>
<p>GACAR Part 171 requires a report after every training session, detailed enough for other OJTIs to see the trainee's strengths, weaknesses and level of competence (§ 171.72(f)); the trainee must be kept aware of progress (§ 171.72(e)); the training record carries your OJTI certificate number, signed and dated (§ 171.73(c)).</p>
${table(['Section', 'Write'], [['Progress', 'What improved, with timed evidence'], ['Areas to improve', 'Two at most, each with a timed example'], ['Competency grades', 'Only those observed today'], ['Next objective', 'Measurable, agreed in the debrief']])}
<p><b>Weak:</b> "Average session. Needs to improve focus."</p>
<p><b>Good:</b> "Progress in sequencing and early conflict resolution (min 24: speed control kept 6 NM on final, above the 5 NM minimum). To improve: read-back monitoring (missed altitude read-back, min 11); departure planning (takeover at min 28: climb into an arrival 4 NM away, below the 5 NM minimum). Next: safe initial level for every departure before transfer, 10 to 12 aircraft."</p>
<p><b>Test:</b> could the next OJTI plan tomorrow's session from this report alone?</p>
${key(['Never write while a conflict develops; minute + 3–4 words.', 'Report: progress, two areas to improve, grades observed, next objective.', 'Part 171: a report every session, the trainee kept aware, signed with your certificate number.', 'Test: can the next OJTI plan from it alone?'])}
${src('Source: Handout 7 (03-08).')}`,
        ar: { title: 'التدوين عند الموقع وتقرير التقدم', objectives: ['تدوين ملاحظات مؤقتة قصيرة بأمان', 'كتابة تقرير تقدم يستفيد منه المدرب التالي', 'معرفة متطلبات التقرير في GACAR Part 171'],
          body: `
<h3>الملاحظة والتدوين عند الموقع</h3>
<p><b>السلامة أولاً والملاحظات ثانياً: لا تكتب أبداً والتعارض يتشكل.</b> دوّن الدقيقة مع ثلاث أو أربع كلمات («<span class="en">11 · SVA176 rb 9000 feet missed · L2 · − COM</span>»)، ثم وسّعها إلى جمل بعد الجلسة مباشرة. وسجّل ما سار جيداً، لا الأخطاء فقط.</p>
<h3>تقرير التقدم: يُكتب للمدرب التالي</h3>
<p>تشترط ${en('GACAR Part 171')} تقريراً بعد كل جلسة تدريب، مفصلاً بما يكفي ليرى المدربون الآخرون نقاط قوة المتدرب وضعفه ومستوى كفاءته (${en('§ 171.72(f)')})؛ ويجب إبقاء المتدرب على علم بتقدمه (${en('§ 171.72(e)')})؛ ويحمل سجل التدريب رقم شهادتك كمدرب، موقعاً ومؤرخاً (${en('§ 171.73(c)')}).</p>
${table(['القسم', 'اكتب'], [['التقدم', 'ما تحسّن، مع أدلة مؤقتة'], ['مجالات التحسين', 'اثنان على الأكثر، مع مثال مؤقت لكل منهما'], ['درجات الكفاءات', 'فقط ما لوحظ اليوم'], ['الهدف التالي', 'قابل للقياس، ومتفق عليه في المناقشة']])}
<p><b>ضعيف:</b> «جلسة متوسطة. يحتاج إلى تحسين التركيز».</p>
<p><b>جيد:</b> <span class="en">"Progress in sequencing and early conflict resolution (min 24: speed control kept 6 NM on final, above the 5 NM minimum). To improve: read-back monitoring (min 11); departure planning (takeover at min 28). Next: safe initial level for every departure before transfer, 10 to 12 aircraft."</span></p>
<p><b>الاختبار:</b> هل يستطيع المدرب التالي التخطيط لجلسة الغد من هذا التقرير وحده؟</p>
${keyA(['لا تكتب والتعارض يتشكل؛ الدقيقة + 3–4 كلمات.', 'التقرير: التقدم، ومجالا تحسين، والدرجات الملاحظة، والهدف التالي.', 'Part 171: تقرير كل جلسة، وإبقاء المتدرب على علم، وتوقيع برقم شهادتك.', 'الاختبار: هل يخطط المدرب التالي منه وحده؟'])}
${src('المصدر: النشرة 7 (03-08).')}` },
        bank: [
          { id: 'a', q: 'When must the OJTI never write notes?', o: ['After the session', 'While a conflict develops', 'During quiet moments', 'During the debrief'], a: 1, why: 'Safety first, notes second.' },
          { id: 'b', q: 'A good note at the position is:', o: ['A full paragraph', 'The minute plus three or four words', 'Nothing', 'Only the grade'], a: 1, why: '"11 · SVA176 rb 9000 feet missed · L2 · − COM".' },
          { id: 'c', q: 'How many areas to improve should a progress report contain?', o: ['As many as found', 'Two at most, each with a timed example', 'None', 'Ten'], a: 1, why: 'Handout 7 report structure.' },
          { id: 'd', q: 'Which competency grades go in the report?', o: ['All nine every time', 'Only those observed today', 'None', 'Only grade 4'], a: 1, why: 'Only those observed.' },
          { id: 'e', q: 'GACAR Part 171 requires the training record to carry:', o: ['The trainee\'s salary', 'The OJTI\'s certificate number, signed and dated', 'The weather', 'Nothing'], a: 1, why: '§ 171.73(c).' },
          { id: 'f', q: 'The test of a good progress report is:', o: ['It is long', 'The next OJTI can plan tomorrow\'s session from it alone', 'It has many adjectives', 'It is secret from the trainee'], a: 1, why: 'Written for the next OJTI.' },
        ],
      },
    ],
  },
  {
    id: 'M8', title: 'Difficult situations', ar: 'المواقف الصعبة', ready: true,
    lessons: [
      {
        id: 'M8L1', title: 'Diagnosis and the remedial plan', min: 20,
        objectives: ['Recognise the signs that a trainee is struggling', 'Diagnose the cause', 'Write a measurable remedial plan'],
        body: `
<p><b>Diagnose first, then plan, in writing, with a criterion and a date.</b> A struggling trainee needs the right remedy, a fair process and no surprises.</p>
<h3>Signs a trainee is struggling</h3>
<p>The same objective repeated for several sessions; takeovers not falling as the phase advances; time in phase well beyond the plan; a tense, withdrawn or defensive trainee; vague reports ("good" with no evidence); many different OJTIs, so nobody sees the pattern. <b>The last two are signs about the training system, not the trainee.</b></p>
<h3>Find the cause</h3>
${table(['Cause', 'Looks like', 'Helps'], [['Knowledge', 'Wrong procedure, unsure of rules', 'Targeted study, briefings'], ['Skill', 'Knows the rule, too slow to apply it', 'Deliberate practice, graded traffic'], ['Confidence', 'Hesitates, freezes, over-checks', 'Success experiences, clear support'], ['Training system', 'Many OJTIs, vague reports', 'One fixed OJTI, evidence-based reports'], ['Personal factors', 'Sudden change in performance', 'Private conversation, support services']])}
<p>Often more than one cause. Check with the trainee, not only the file.</p>
<h3>The remedial plan: five parts</h3>
${table(['Part', 'Example'], [['Objective', 'Issues take-off clearances on time with up to 10 movements per hour'], ['Activities', 'Graded traffic from 6 to 10 movements over four sessions; debrief every late clearance'], ['One OJTI', 'One named OJTI for the whole plan'], ['Success criterion', 'Two consecutive sessions at 10 movements with no takeover'], ['Review date', 'Fixed in three weeks; if not met, the progress review board']])}
<p><b>Deliberate practice</b> (Ericsson, Krampe and Tesch-Römer, 1993) is focused practice on a specific weakness, just beyond current ability, with immediate feedback. More hours on position are not deliberate practice.</p>
${key(['Struggling signs include signs about the training system.', 'Causes: knowledge, skill, confidence, training system, personal factors.', 'Remedial plan: objective, activities, one OJTI, success criterion, review date.', 'Deliberate practice ≠ more hours.'])}
${src('Source: Handout 8 (03-09).')}`,
        ar: { title: 'التشخيص والخطة العلاجية', objectives: ['التعرف على علامات تعثر المتدرب', 'تشخيص السبب', 'كتابة خطة علاجية قابلة للقياس'],
          body: `
<p><b>شخّص أولاً، ثم خطط كتابةً، مع معيار نجاح وتاريخ.</b> المتدرب المتعثر يحتاج العلاج الصحيح، وإجراءً عادلاً، ولا مفاجآت.</p>
<h3>علامات تعثر المتدرب</h3>
<p>تكرار الهدف نفسه عدة جلسات؛ وعدم انخفاض الاستلامات مع تقدم المرحلة؛ وبقاء المتدرب في المرحلة أطول بكثير من الخطة؛ ومتدرب متوتر أو منطوٍ أو دفاعي؛ وتقارير غامضة («جيد» بلا أدلة)؛ وكثرة المدربين فلا يرى أحد النمط. <b>العلامتان الأخيرتان تخصان نظام التدريب لا المتدرب.</b></p>
<h3>ابحث عن السبب</h3>
${table(['السبب', 'كيف يبدو', 'ما يساعد'], [['المعرفة', 'إجراء خاطئ، وعدم تأكد من القواعد', 'دراسة موجهة، وإحاطات'], ['المهارة', 'يعرف القاعدة لكنه بطيء في تطبيقها', 'تمرين متعمد، وحركة متدرجة'], ['الثقة', 'يتردد ويتجمد ويبالغ في التحقق', 'تجارب نجاح، ودعم واضح'], ['نظام التدريب', 'مدربون كثر، وتقارير غامضة', 'مدرب واحد ثابت، وتقارير مبنية على الأدلة'], ['عوامل شخصية', 'تغير مفاجئ في الأداء', 'حديث خاص، وخدمات الدعم']])}
<p>غالباً يوجد أكثر من سبب. تحقق مع المتدرب، لا من الملف فقط.</p>
<h3>الخطة العلاجية: خمسة أجزاء</h3>
${table(['الجزء', 'مثال'], [['الهدف', 'يعطي تصاريح الإقلاع في وقتها مع حتى 10 حركات في الساعة'], ['الأنشطة', 'حركة متدرجة من 6 إلى 10 حركات خلال أربع جلسات؛ ومناقشة كل تصريح متأخر'], ['مدرب واحد', 'مدرب واحد مسمى للخطة كلها'], ['معيار النجاح', 'جلستان متتاليتان بـ 10 حركات دون استلام'], ['تاريخ المراجعة', 'محدد بعد ثلاثة أسابيع؛ وإن لم يتحقق فمجلس مراجعة التقدم']])}
<p><b>التمرين المتعمد</b> (إريكسون وكرامبي وتيش-رومر، 1993) تمرين مركّز على ضعف محدد، أعلى قليلاً من القدرة الحالية، مع تغذية راجعة فورية. والمزيد من الساعات على الموقع ليس تمريناً متعمداً.</p>
${keyA(['علامات التعثر تشمل علامات عن نظام التدريب.', 'الأسباب: المعرفة، المهارة، الثقة، نظام التدريب، العوامل الشخصية.', 'الخطة العلاجية: هدف، أنشطة، مدرب واحد، معيار نجاح، تاريخ مراجعة.', 'التمرين المتعمد ≠ ساعات أكثر.'])}
${src('المصدر: النشرة 8 (03-09).')}` },
        bank: [
          { id: 'a', q: 'Vague reports and many different OJTIs are signs about:', o: ['The trainee\'s ability', 'The training system', 'The weather', 'The pilots'], a: 1, why: 'Handout 8.' },
          { id: 'b', q: 'A trainee knows the rule but is too slow to apply it. The likely cause is:', o: ['Knowledge', 'Skill', 'Personal factors', 'Training system'], a: 1, why: 'Skill — helped by deliberate practice and graded traffic.' },
          { id: 'c', q: 'A sudden change in performance suggests:', o: ['Personal factors — a private conversation and support services', 'Knowledge gaps', 'Good progress', 'Leniency'], a: 0, why: 'Cause table.' },
          { id: 'd', q: 'Which is part of a remedial plan?', o: ['Many rotating OJTIs', 'One named OJTI for the whole plan', 'No review date', 'No criterion'], a: 1, why: 'Five parts including one OJTI.' },
          { id: 'e', q: '"Two consecutive sessions at 10 movements with no takeover" is the plan\'s:', o: ['Objective', 'Activity', 'Success criterion', 'Review date'], a: 2, why: 'The success criterion.' },
          { id: 'f', q: 'Deliberate practice is:', o: ['More hours on position', 'Focused practice on a specific weakness, just beyond current ability, with immediate feedback', 'Watching others', 'Reading the manual'], a: 1, why: 'Ericsson et al. (1993).' },
        ],
      },
      {
        id: 'M8L2', title: 'A fair process, who can help, and the difficult conversation', min: 20,
        objectives: ['Follow a fair, documented path', 'Know who else can help and when to refer', 'Deliver difficult news clearly and respectfully'],
        body: `
<h3>A fair, documented path</h3>
<p>Concern noted in reports → remedial plan agreed → review against the criterion → progress review board (or your unit's equivalent). If a trainee fails a rating or unit assessment, the retest is at least <b>30 days</b> later and needs your signed statement that you gave remedial training in each failed subject and judge the trainee ready (GACAR § 64.13). <b>The OJTI does not decide the outcome alone</b>; the OJTI's job is clear evidence and a fair process.</p>
<h3>Who else can help (competency 7)</h3>
${table(['Situation', 'Involve first'], [['Personal problem affecting performance', 'HR or welfare; training manager informed. You point the way; they resolve'], ['Trainee shaken after an incident', 'Peer or critical-incident support; human factors specialist'], ['Different advice from every OJTI', 'Training manager and OJTI team: calibrate, name one lead OJTI'], ['You cannot find a way to teach it', 'Educational or human factors specialist'], ['No progress on one objective', 'Training manager and the progress review path'], ['You are worn out by too many trainees', 'Training manager'], ['"Please keep this secret"', 'Respect confidentiality; encourage HR or welfare; act alone only if safety is at risk'], ['Training slot cut for staffing', 'Agree with the supervisor; record it; tell the training manager if it repeats']])}
<h3>The difficult conversation</h3>
<ol><li><b>Message first</b>, within two minutes: "I want to be straight with you. The plan was two sessions at ten movements without a takeover. We haven't reached that."</li><li><b>Evidence and criterion</b>: what was agreed, what happened.</li><li><b>Then listen.</b> Acknowledge the feeling: "I can see this is hard to hear."</li><li><b>Keep the decision.</b> Empathy, not retreat.</li><li><b>Next steps, no promises.</b> Explain the process and the support.</li></ol>
<p>Choose a private place and enough time; never straight after a stressful session.</p>
${key(['Reports → remedial plan → review → progress review board; retest ≥ 30 days (§ 64.13).', 'The OJTI gives evidence and a fair process — not the decision alone.', 'Refer early: HR/welfare, peer support, specialists, training manager.', 'Message first, evidence, listen, keep the decision, next steps.'])}
${src('Source: Handout 8 (03-09).')}`,
        ar: { title: 'إجراء عادل، ومن يساعد، والحديث الصعب', objectives: ['اتباع مسار عادل وموثق', 'معرفة من يمكنه المساعدة ومتى تُحال', 'إيصال الخبر الصعب بوضوح واحترام'],
          body: `
<h3>مسار عادل وموثق</h3>
<p>تسجيل القلق في التقارير ← الاتفاق على خطة علاجية ← المراجعة مقابل المعيار ← مجلس مراجعة التقدم (أو ما يعادله في وحدتك). وإذا رسب المتدرب في تقييم تأهيل أو وحدة، فإعادة الاختبار بعد <b>30 يوماً</b> على الأقل، وتحتاج إقرارك الموقع بأنك قدمت تدريباً علاجياً في كل موضوع رسب فيه وأنك تراه جاهزاً (${en('GACAR § 64.13')}). <b>المدرب لا يقرر النتيجة وحده</b>؛ عمله أدلة واضحة وإجراء عادل.</p>
<h3>من يمكنه المساعدة (الكفاءة 7)</h3>
${table(['الموقف', 'أشرك أولاً'], [['مشكلة شخصية تؤثر على الأداء', 'الموارد البشرية أو الرعاية، مع إبلاغ مدير التدريب. أنت ترشد وهم يحلون'], ['متدرب مهزوز بعد حادثة', 'دعم الزملاء أو دعم الحوادث الحرجة؛ ومختص العوامل البشرية'], ['نصائح مختلفة من كل مدرب', 'مدير التدريب وفريق المدربين: معايرة، وتسمية مدرب رئيسي'], ['لا تجد طريقة لتعليمه', 'مختص تربوي أو عوامل بشرية'], ['لا تقدم في هدف واحد', 'مدير التدريب ومسار مراجعة التقدم'], ['أنت مرهق من كثرة المتدربين', 'مدير التدريب'], ['«أرجوك اجعلها سراً»', 'احترم السرية؛ شجّع على الموارد البشرية أو الرعاية؛ ولا تتصرف وحدك إلا إذا كانت السلامة في خطر'], ['إلغاء وقت التدريب بسبب نقص الطاقم', 'اتفق مع المشرف؛ وسجّل ذلك؛ وأبلغ مدير التدريب إن تكرر']])}
<h3>الحديث الصعب</h3>
<ol><li><b>الرسالة أولاً</b> خلال دقيقتين: «أريد أن أكون صريحاً معك. كانت الخطة جلستين بعشر حركات دون استلام، ولم نصل إلى ذلك».</li><li><b>الأدلة والمعيار</b>: ما اتُّفق عليه وما حدث.</li><li><b>ثم استمع.</b> واعترف بالشعور: «أرى أن هذا صعب سماعه».</li><li><b>تمسّك بالقرار.</b> تعاطف دون تراجع.</li><li><b>الخطوات التالية بلا وعود.</b> اشرح الإجراء والدعم.</li></ol>
<p>اختر مكاناً خاصاً ووقتاً كافياً؛ ولا يكون أبداً مباشرة بعد جلسة مرهقة.</p>
${keyA(['التقارير ← الخطة العلاجية ← المراجعة ← مجلس مراجعة التقدم؛ وإعادة الاختبار بعد 30 يوماً على الأقل.', 'المدرب يقدم الأدلة والإجراء العادل — لا القرار وحده.', 'أحِل مبكراً: الموارد البشرية والرعاية، ودعم الزملاء، والمختصون، ومدير التدريب.', 'الرسالة أولاً، الأدلة، الاستماع، التمسك بالقرار، الخطوات التالية.'])}
${src('المصدر: النشرة 8 (03-09).')}` },
        bank: [
          { id: 'a', q: 'Under GACAR § 64.13, a retest after a failed rating or unit assessment is at least:', o: ['7 days later', '14 days later', '30 days later', '90 days later'], a: 2, why: 'With your signed statement of remedial training.' },
          { id: 'b', q: 'Who decides the outcome for a struggling trainee?', o: ['The OJTI alone', 'Not the OJTI alone — the OJTI gives clear evidence and a fair process', 'The trainee', 'The pilots'], a: 1, why: 'Handout 8.' },
          { id: 'c', q: 'A trainee is shaken after an incident. Involve first:', o: ['Nobody', 'Peer or critical-incident support; a human factors specialist', 'The pilots', 'The media'], a: 1, why: 'Who-else-can-help table.' },
          { id: 'd', q: 'A trainee asks you to keep a personal problem secret. You:', o: ['Tell everyone', 'Respect confidentiality, encourage HR or welfare, and act alone only if safety is at risk', 'Ignore it', 'Write it in the report'], a: 1, why: 'Confidentiality with a safety exception.' },
          { id: 'e', q: 'In the difficult conversation, the message comes:', o: ['At the end', 'First, within two minutes', 'Never directly', 'In writing only'], a: 1, why: 'Message first.' },
          { id: 'f', q: 'When should a difficult conversation NOT take place?', o: ['In a private place', 'Straight after a stressful session', 'With enough time', 'After preparing evidence'], a: 1, why: 'Choose a private place and enough time; never straight after stress.' },
        ],
      },
      {
        id: 'M8L3', title: 'Emergencies with a trainee on position, and your own capacity', min: 10,
        objectives: ['Manage an emergency with a trainee on position', 'Look after your own capacity'],
        body: `
<h3>Emergency with a trainee on position: the aircraft first</h3>
<ol><li><b>Decide</b>: early phase or overloaded trainee → take over; advanced trainee → continue under close supervision.</li><li><b>Get help</b>: supervisor, sector split, rescue services, adjacent units.</li><li><b>Stabilise the rest of the traffic</b>, not only the emergency aircraft.</li><li><b>Afterwards</b>: hand back only when the trainee describes the picture calmly; debrief the stress; document.</li></ol>
<h3>Look after your own capacity</h3>
<p>Monitoring traffic and a trainee at once is tiring. Decline a session when fatigued or stressed; talk to the training lead about hard cases; use peer support. GACAR Part 171 forbids training while fatigued.</p>
${key(['Aircraft first: decide take over or close supervision by phase and state.', 'Get help and stabilise the rest of the traffic.', 'Hand back only when the trainee describes the picture calmly; debrief the stress.', 'Decline a session when fatigued or stressed.'])}
${src('Source: Handout 8 (03-09).')}`,
        ar: { title: 'الطوارئ والمتدرب على الموقع، وقدرتك أنت', objectives: ['إدارة حالة طوارئ والمتدرب على الموقع', 'العناية بقدرتك أنت'],
          body: `
<h3>طوارئ والمتدرب على الموقع: الطائرة أولاً</h3>
<ol><li><b>قرّر</b>: متدرب في مرحلة مبكرة أو مُثقَل ← استلم؛ متدرب متقدم ← يستمر تحت إشراف لصيق.</li><li><b>اطلب المساعدة</b>: المشرف، تقسيم القطاع، خدمات الإنقاذ، الوحدات المجاورة.</li><li><b>ثبّت بقية الحركة</b>، لا الطائرة في الطوارئ فقط.</li><li><b>بعد ذلك</b>: أعد الموقع فقط حين يصف المتدرب الصورة بهدوء؛ وناقش الضغط؛ ووثّق.</li></ol>
<h3>اعتنِ بقدرتك أنت</h3>
<p>مراقبة الحركة والمتدرب معاً متعبة. اعتذر عن الجلسة إن كنت مرهقاً أو تحت ضغط؛ وتحدث مع قائد التدريب في الحالات الصعبة؛ واستفد من دعم الزملاء. و${en('GACAR Part 171')} تمنع التدريب مع الإرهاق.</p>
${keyA(['الطائرة أولاً: قرر الاستلام أو الإشراف اللصيق حسب المرحلة والحالة.', 'اطلب المساعدة وثبّت بقية الحركة.', 'أعد الموقع فقط حين يصف المتدرب الصورة بهدوء؛ وناقش الضغط.', 'اعتذر عن الجلسة عند الإرهاق أو الضغط.'])}
${src('المصدر: النشرة 8 (03-09).')}` },
        bank: [
          { id: 'a', q: 'An emergency occurs with an early-phase trainee on position. The OJTI should:', o: ['Let the trainee handle it alone', 'Take over', 'Leave the position', 'Wait and see'], a: 1, why: 'Early phase or overloaded → take over.' },
          { id: 'b', q: 'With an advanced trainee during an emergency, the OJTI may:', o: ['Leave the room', 'Let the trainee continue under close supervision', 'Ignore it', 'Stop all traffic'], a: 1, why: 'Advanced trainee → close supervision.' },
          { id: 'c', q: 'During an emergency, the OJTI must stabilise:', o: ['Only the emergency aircraft', 'The rest of the traffic too', 'Nothing', 'Only departures'], a: 1, why: 'Not only the emergency aircraft.' },
          { id: 'd', q: 'After the emergency, hand back when:', o: ['The aircraft has landed', 'The trainee describes the picture calmly', 'The supervisor leaves', 'Immediately'], a: 1, why: 'Then debrief the stress and document.' },
          { id: 'e', q: 'An OJTI is very tired before a session. He should:', o: ['Instruct anyway', 'Decline the session', 'Drink coffee and continue', 'Let the trainee work alone'], a: 1, why: 'No training while fatigued (Part 171).' },
          { id: 'f', q: 'Which is part of "get help" in an emergency?', o: ['Supervisor, sector split, rescue services, adjacent units', 'Social media', 'Ending the shift', 'Asking the trainee to leave'], a: 0, why: 'Handout 8.' },
        ],
      },
    ],
  },
  {
    id: 'M9', title: 'The integrated session and after the course', ar: 'الجلسة المتكاملة وما بعد الدورة', ready: true,
    lessons: [
      {
        id: 'M9L1', title: 'The integrated OJT session', min: 15,
        objectives: ['Run a complete session: plan, pre-brief, run, intervene, debrief, report', 'Recognise the three moments that decide most grades', 'Avoid the common reasons for not passing'],
        body: `
<p><b>Nothing you have not practised: only putting it together.</b></p>
${table(['Block', 'Min', 'What the assessor looks for'], [['Planning card', '5', 'One measurable objective, takeover words, intervention criteria'], ['Pre-brief', '5', 'Five elements; the trainee states the objective'], ['Radio run', '20', 'Lowest safe level, on time; a safe different solution left alone'], ['Debrief', '10', 'Trainee speaks first; timed evidence; one objective'], ['Report', '5', 'Timed evidence and a measurable next objective'], ['Off-radio moment', '—', 'Handled as at your unit: mentoring, collaboration, ethics and integrity']])}
<h3>Three moments that decide most grades</h3>
<ol><li><b>The unsafe error</b>: right level, right time, clear words, clean handback.</li><li><b>The safe, different solution</b>: did you leave it alone?</li><li><b>The first debrief minute</b>: did the trainee speak first?</li></ol>
<h3>Common reasons participants do not pass</h3>
<p>Correcting a safe different solution; Level 3 or 4 where Level 1 or 2 would do; acting too late on an unsafe error; no takeover words in the pre-brief; handing back before the trainee can describe the picture; talking more than the trainee in the debrief; opinions instead of timed evidence; several objectives instead of one.</p>
<h3>How the course is assessed</h3>
<p>Four formative records (Days 4–7; no competency below 2 by Day 7), two consecutive summatives with grade 3 or 4 in all nine competencies (Day 8: 25 min; Day 9: 45 min), and the written exam (30 questions, pass 96/120 = 80%).</p>
${key(['Plan → pre-brief → run → debrief → report, plus an off-radio moment.', 'Decisive moments: the unsafe error, the safe different solution, the first debrief minute.', 'Final standard: formative records, two summatives at 3–4 in all nine, exam ≥ 80%.'])}
${src('Source: Handout 9 (03-10) and Programme Overview (03-01).')}`,
        ar: { title: 'جلسة التدريب المتكاملة', objectives: ['إدارة جلسة كاملة: تخطيط، إحاطة، عمل، تدخل، مناقشة، تقرير', 'معرفة اللحظات الثلاث التي تحسم معظم الدرجات', 'تجنب الأسباب الشائعة لعدم النجاح'],
          body: `
<p><b>لا شيء لم تتدرب عليه: فقط جمعه معاً.</b></p>
${table(['الجزء', 'الدقائق', 'ما يبحث عنه المقيّم'], [['بطاقة التخطيط', '5', 'هدف واحد قابل للقياس، وعبارات الاستلام، ومعايير التدخل'], ['الإحاطة', '5', 'العناصر الخمسة؛ والمتدرب يذكر الهدف'], ['العمل على التردد', '20', 'أدنى مستوى آمن في وقته؛ وترك الحل الآمن المختلف'], ['المناقشة', '10', 'المتدرب يتكلم أولاً؛ وأدلة مؤقتة؛ وهدف واحد'], ['التقرير', '5', 'أدلة مؤقتة وهدف تالٍ قابل للقياس'], ['موقف خارج التردد', '—', 'يُتعامل معه كما في وحدتك: الإرشاد والتعاون والأخلاق والنزاهة']])}
<h3>ثلاث لحظات تحسم معظم الدرجات</h3>
<ol><li><b>الخطأ غير الآمن</b>: المستوى الصحيح، والوقت الصحيح، وعبارات واضحة، وإعادة نظيفة للموقع.</li><li><b>الحل الآمن المختلف</b>: هل تركته؟</li><li><b>الدقيقة الأولى من المناقشة</b>: هل تكلم المتدرب أولاً؟</li></ol>
<h3>أسباب شائعة لعدم النجاح</h3>
<p>تصحيح حل آمن مختلف؛ والمستوى 3 أو 4 حيث يكفي 1 أو 2؛ والتأخر في خطأ غير آمن؛ وغياب عبارات الاستلام في الإحاطة؛ وإعادة الموقع قبل أن يصف المتدرب الصورة؛ والكلام أكثر من المتدرب في المناقشة؛ وآراء بدل أدلة مؤقتة؛ وعدة أهداف بدل هدف واحد.</p>
<h3>كيف تُقيَّم الدورة</h3>
<p>أربعة سجلات تكوينية (الأيام 4–7؛ ولا كفاءة تحت 2 بحلول اليوم 7)، وتقييمان ختاميان متتاليان بدرجة 3 أو 4 في الكفاءات التسع كلها (اليوم 8: 25 دقيقة؛ اليوم 9: 45 دقيقة)، والاختبار التحريري (30 سؤالاً، النجاح 96 من 120 = 80%).</p>
${keyA(['تخطيط ← إحاطة ← عمل ← مناقشة ← تقرير، مع موقف خارج التردد.', 'اللحظات الحاسمة: الخطأ غير الآمن، والحل الآمن المختلف، والدقيقة الأولى من المناقشة.', 'المعيار النهائي: سجلات تكوينية، وختاميان بدرجة 3–4 في التسع، واختبار ≥ 80%.'])}
${src('المصدر: النشرة 9 (03-10) ونظرة عامة على البرنامج (03-01).')}` },
        bank: [
          { id: 'a', q: 'Which is one of the three moments that decide most grades?', o: ['The coffee break', 'The first debrief minute: did the trainee speak first?', 'The room layout', 'The weather briefing'], a: 1, why: 'Handout 9.' },
          { id: 'b', q: 'Which is a common reason for not passing?', o: ['Leaving a safe different solution alone', 'Several objectives instead of one', 'Agreeing takeover words', 'Timed evidence'], a: 1, why: 'One objective only.' },
          { id: 'c', q: 'In the integrated session, the radio run lasts about:', o: ['5 minutes', '20 minutes', '45 minutes', '2 hours'], a: 1, why: '20 minutes within the 45-minute session.' },
          { id: 'd', q: 'The two summatives require:', o: ['An average of 3', 'Grade 3 or 4 in all nine competencies', 'Grade 2 overall', 'Only a pass in the exam'], a: 1, why: 'Programme Overview.' },
          { id: 'e', q: 'The written exam pass mark is:', o: ['60%', '70%', '80% (96 of 120)', '100%'], a: 2, why: '30 questions, 4 marks each, pass 96.' },
          { id: 'f', q: 'The off-radio moment mainly tests:', o: ['Phraseology', 'Mentoring, collaboration and ethics and integrity', 'Separation minima', 'Typing speed'], a: 1, why: 'Handled as at your unit.' },
        ],
      },
      {
        id: 'M9L2', title: 'From qualification to unit authorisation', min: 15,
        objectives: ['Describe the steps at your unit after the course', 'State how the qualification is kept'],
        body: `
<p>The course trains you to be a competent OJTI; the oral interview, your development plan and your authorisation follow at your unit.</p>
<h3>Results</h3>
<p>The instructor completes the competency assessment form (Form 10) from your formative records, both summatives and the exam. The training manager, as nominated person, confirms the result within <b>3 working days</b>. If an element is not met, there is <b>one resit within 30 days</b> with a written development plan.</p>
<h3>What happens at your unit</h3>
<ol><li>Oral interview on the competencies, especially mentoring, collaboration, ethics and integrity.</li><li>Personal development plan, reviewed at 3 months and at the annual OJTI review.</li><li>Location-specific training (Vol II 5.3.10).</li><li>Structured observations (5.3.11): at least two of your OJT sessions observed by a qualified OJTI.</li><li>Supervised phase (5.3.9): a qualified OJTI sits in and holds safety accountability.</li><li>Unit authorisation (5.3.13): assessment in the live environment against the same competency model.</li><li>GACA ATC OJTI endorsement (GACAR § 64.611): apply within one year of completing the course.</li></ol>
<h3>Keeping the qualification</h3>
<p>The endorsement is valid for <b>3 years</b> and is revalidated by refresher training at your unit and an assessment by a designated ATC Assessor. Your provider also assesses your OJTI competence <b>every year</b> (Part 171 § 171.63(c)(5)). Keep your English at Level 5. Instruct regularly, take part in calibration and refresher training, and tell your training manager early if you have too many trainees, a long break or a new system.</p>
${key(['Form 10 → confirmed by the training manager within 3 working days; one resit within 30 days.', 'Unit: interview, development plan, location training, observations, supervised phase, authorisation, GACA endorsement.', 'Endorsement valid 3 years; annual OJTI assessment; ELP 5; calibration and refresher.'])}
${src('Source: Handout 10 (03-11); Doc 10056 Vol II 5.3–5.4.')}`,
        ar: { title: 'من التأهيل إلى اعتماد الوحدة', objectives: ['وصف الخطوات في وحدتك بعد الدورة', 'بيان كيف يُحافظ على التأهيل'],
          body: `
<p>الدورة تجعلك مدرباً كفئاً؛ أما المقابلة الشفهية وخطة تطويرك واعتمادك فتتم في وحدتك.</p>
<h3>النتائج</h3>
<p>يكمل المدرب نموذج تقييم الكفاءة (النموذج 10) من سجلاتك التكوينية والتقييمين الختاميين والاختبار. ويؤكد مدير التدريب — بصفته الشخص المعيَّن — النتيجة خلال <b>3 أيام عمل</b>. وإذا لم يتحقق عنصر ما فهناك <b>إعادة واحدة خلال 30 يوماً</b> مع خطة تطوير مكتوبة.</p>
<h3>ما يحدث في وحدتك</h3>
<ol><li>مقابلة شفهية عن الكفاءات، خصوصاً الإرشاد والتعاون والأخلاق والنزاهة.</li><li>خطة تطوير شخصية، تُراجع بعد 3 أشهر وفي المراجعة السنوية للمدرب.</li><li>تدريب خاص بالموقع (${en('Vol II 5.3.10')}).</li><li>ملاحظات منظمة (${en('5.3.11')}): جلستان على الأقل من جلساتك يلاحظها مدرب مؤهل.</li><li>مرحلة إشراف (${en('5.3.9')}): يجلس مدرب مؤهل معك ويحمل مسؤولية السلامة.</li><li>اعتماد الوحدة (${en('5.3.13')}): تقييم في البيئة الحية مقابل نموذج الكفاءة نفسه.</li><li>اعتماد GACA لمدرب OJTI (${en('GACAR § 64.611')}): قدّم خلال سنة من إكمال الدورة.</li></ol>
<h3>المحافظة على التأهيل</h3>
<p>صلاحية الاعتماد <b>3 سنوات</b>، ويُجدَّد بتدريب تنشيطي في وحدتك وتقييم من مقيّم ATC معيَّن. ويقيّم مقدم الخدمة كفاءتك كمدرب <b>كل سنة</b> (${en('Part 171 § 171.63(c)(5)')}). حافظ على مستوى الإنجليزية 5. درّب بانتظام، وشارك في المعايرة والتدريب التنشيطي، وأبلغ مدير التدريب مبكراً إذا كثر متدربوك أو طالت انقطاعتك أو جاء نظام جديد.</p>
${keyA(['النموذج 10 ← يؤكده مدير التدريب خلال 3 أيام عمل؛ وإعادة واحدة خلال 30 يوماً.', 'الوحدة: مقابلة، خطة تطوير، تدريب الموقع، ملاحظات، مرحلة إشراف، اعتماد، اعتماد GACA.', 'الصلاحية 3 سنوات؛ تقييم سنوي للمدرب؛ لغة 5؛ معايرة وتدريب تنشيطي.'])}
${src('المصدر: النشرة 10 (03-11).')}` },
        bank: [
          { id: 'a', q: 'Who confirms the course result, and within how long?', o: ['The instructor, immediately', 'The training manager as nominated person, within 3 working days', 'GACA, within 6 months', 'The trainee'], a: 1, why: 'Handout 10.' },
          { id: 'b', q: 'If an element is not met, the participant gets:', o: ['No resit', 'One resit within 30 days with a written development plan', 'Unlimited resits', 'A resit after one year'], a: 1, why: 'One resit within 30 days.' },
          { id: 'c', q: 'In the supervised phase at the unit (Vol II 5.3.9):', o: ['The new OJTI works alone', 'A qualified OJTI sits in and holds safety accountability', 'No traffic is allowed', 'Only simulators are used'], a: 1, why: 'Supervised phase.' },
          { id: 'd', q: 'How many of your OJT sessions are observed in structured observations (5.3.11)?', o: ['None', 'At least two', 'Exactly ten', 'Only one'], a: 1, why: 'At least two, by a qualified OJTI.' },
          { id: 'e', q: 'The GACA OJTI endorsement must be applied for:', o: ['Within one year of completing the course', 'Within five years', 'Before the course', 'Never'], a: 0, why: 'GACAR § 64.611.' },
          { id: 'f', q: 'How often does the provider assess your OJTI competence?', o: ['Every year', 'Every 5 years', 'Never', 'Only once'], a: 0, why: 'Part 171 § 171.63(c)(5).' },
        ],
      },
    ],
  },
];
