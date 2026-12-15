// 325 OJTI — modules 4–6: planning (Handout 4), instructing and intervening (Handout 5), briefing, debriefing and feedback (Handout 6).
import { fig, figA, key, keyA, en, table, src, F_LADDER, F_KOLB, F_DEBRIEF } from './kit.js';

export const PART_B = [
  {
    id: 'M4', title: 'Planning an OJT session', ar: 'التخطيط لجلسة التدريب', ready: true,
    lessons: [
      {
        id: 'M4L1', title: 'Phases and measurable objectives', min: 15,
        objectives: ['Place a session within the trainee\'s phase of OJT', 'Write a measurable objective: behaviour, condition, standard', 'Check constructive alignment'],
        body: `
<p><b>Every session needs one measurable objective, decided before you plug in.</b> Without it, the trainee cannot aim, you cannot assess, and the next OJTI cannot continue.</p>
<h3>Phases of OJT</h3>
<p>Your unit training plan divides OJT into phases, each with entry and exit criteria: from low, simple traffic with heavy support, through rising traffic and complexity, to peak traffic with the OJTI mostly silent before validation. Every session objective sits inside the current phase and moves the trainee towards its exit criteria.</p>
<h3>Mager's three-part objective</h3>
${table(['Part', 'Question', 'Example'], [['Behaviour', 'What will the trainee do?', 'Gives every departure a safe initial level before transfer'], ['Condition', 'Under what conditions?', 'With up to 12 aircraft, mixed arrivals and departures'], ['Standard', 'How well?', 'With no OJTI prompt and no takeover']])}
<p>Vague: "Improve departures." Measurable: "Gives every departure a safe initial level before transfer, up to 12 aircraft, with no prompt."</p>
<h3>Constructive alignment (Biggs)</h3>
<p>The objective, the traffic you choose and the way you assess must point the same way. Planning to practise departures but assessing phraseology is out of alignment.</p>
${key(['One measurable objective, before you plug in.', 'The objective sits inside the current OJT phase.', 'Behaviour + condition + standard.', 'Objective, traffic and assessment must align.'])}
${src('Source: Handout 4 (03-05).')}`,
        ar: { title: 'المراحل والأهداف القابلة للقياس', objectives: ['وضع الجلسة ضمن مرحلة المتدرب في التدريب', 'كتابة هدف قابل للقياس: سلوك، ظرف، معيار', 'التحقق من الاتساق البنائي'],
          body: `
<p><b>كل جلسة تحتاج هدفاً واحداً قابلاً للقياس يُحدَّد قبل أن تبدأ.</b> وبدونه لا يعرف المتدرب إلى أين يصوّب، ولا تستطيع أنت التقييم، ولا يستطيع المدرب التالي الإكمال.</p>
<h3>مراحل التدريب على رأس العمل</h3>
<p>تقسم خطة تدريب الوحدة التدريب إلى مراحل، لكل منها معايير دخول وخروج: من حركة قليلة وبسيطة مع دعم كبير، مروراً بزيادة الحركة والتعقيد، إلى حركة الذروة مع صمت المدرب غالباً قبل الاعتماد. وكل هدف جلسة يقع داخل المرحلة الحالية ويقرّب المتدرب من معايير خروجها.</p>
<h3>هدف ماجر ذو الأجزاء الثلاثة</h3>
${table(['الجزء', 'السؤال', 'مثال'], [['السلوك', 'ماذا سيفعل المتدرب؟', 'يعطي كل طائرة مغادرة مستوى ابتدائياً آمناً قبل التحويل'], ['الظرف', 'في أي ظروف؟', 'مع ما يصل إلى 12 طائرة، قادمة ومغادرة'], ['المعيار', 'إلى أي درجة؟', 'دون تنبيه من المدرب ودون استلام']])}
<p>غامض: «تحسين المغادرات». قابل للقياس: «يعطي كل مغادرة مستوى ابتدائياً آمناً قبل التحويل، حتى 12 طائرة، دون تنبيه».</p>
<h3>الاتساق البنائي (بيغز)</h3>
<p>يجب أن يتجه الهدف والحركة التي تختارها وطريقة التقييم في الاتجاه نفسه. فالتخطيط للتدرب على المغادرات ثم تقييم العبارات خروج عن الاتساق.</p>
${keyA(['هدف واحد قابل للقياس قبل البدء.', 'الهدف داخل مرحلة التدريب الحالية.', 'سلوك + ظرف + معيار.', 'الهدف والحركة والتقييم يجب أن تتسق.'])}
${src('المصدر: النشرة 4 (03-05).')}` },
        bank: [
          { id: 'a', q: 'How many measurable objectives should a session normally have?', o: ['None', 'One, decided before you plug in', 'As many as possible', 'One per aircraft'], a: 1, why: 'One measurable objective (Handout 4).' },
          { id: 'b', q: 'Mager\'s three parts of an objective are:', o: ['Who, where, when', 'Behaviour, condition, standard', 'Brief, run, debrief', 'Plan, do, check'], a: 1, why: 'Behaviour, condition, standard.' },
          { id: 'c', q: '"With up to 12 aircraft, mixed arrivals and departures" is which part?', o: ['Behaviour', 'Condition', 'Standard', 'Competency'], a: 1, why: 'The condition.' },
          { id: 'd', q: '"With no OJTI prompt and no takeover" is which part?', o: ['Behaviour', 'Condition', 'Standard', 'Phase'], a: 2, why: 'The standard: how well.' },
          { id: 'e', q: 'Planning to practise departures but assessing phraseology breaks:', o: ['Constructive alignment', 'The ladder', 'Kolb\'s cycle', 'Confidentiality'], a: 0, why: 'Objective, traffic and assessment must point the same way.' },
          { id: 'f', q: 'Near the end of OJT, before validation, the OJTI is typically:', o: ['Giving heavy support', 'Mostly silent with peak traffic', 'Absent', 'Taking over often'], a: 1, why: 'The last phase: peak traffic, OJTI mostly silent.' },
        ],
      },
      {
        id: 'M4L2', title: 'Preparing the session', min: 15,
        objectives: ['Map Gagné\'s nine events to an OJT session', 'Make the planning decisions before you plug in', 'Prepare with the training team'],
        body: `
<h3>Gagné's nine events in OJT</h3>
${table(['Event', 'In OJT'], [['1 Gain attention', 'Start the pre-brief away from distractions'], ['2 State the objective', 'The trainee states today\'s objective in their own words'], ['3 Recall prior learning', '"What went well last time? What did the report say?"'], ['4 Present the content', 'Demonstrate or explain the technique if new'], ['5 Provide guidance', 'Agreed cues, prompts at the lowest level'], ['6 Elicit performance', 'The trainee works the traffic'], ['7 Give feedback', 'Short, timely prompts; full feedback in the debrief'], ['8 Assess performance', 'Timed evidence against the objective and competencies'], ['9 Enhance retention and transfer', 'Set the next objective; link to the next phase']])}
<h3>Decisions before you plug in</h3>
<ol><li>The objective, agreed with the trainee.</li><li>Traffic: is the expected traffic right for the objective and the phase? If not, ask the supervisor for a split or a later slot.</li><li>Intervention criteria: when you will prompt, when you will take over.</li><li>Takeover words: "<b>I have it</b>" / "<b>Your position</b>", agreed in the pre-brief.</li><li>Split criteria: the traffic level at which you will ask for a split.</li><li>What evidence you will look for.</li></ol>
<h3>Prepare with others (competency 7)</h3>
<p>Read the trainee's last reports, talk to the previous OJTI and check the plan with the supervisor (slot, traffic, staffing). Vol II expects the OJTI to work with the training team, not alone.</p>
<h3>The session plan</h3>
<p>Trainee, phase and session number · last report (strengths and agreed next objective) · today's objective · expected traffic and split criterion · intervention criteria and takeover words · evidence to look for · notes from the previous OJTI or supervisor.</p>
${key(['Gagné\'s nine events map onto pre-brief, run, feedback and debrief.', 'Decide: objective, traffic, intervention criteria, takeover words, split criteria, evidence.', 'Takeover words: "I have it" / "Your position".', 'Prepare with the previous OJTI and the supervisor.'])}
${src('Source: Handout 4 (03-05).')}`,
        ar: { title: 'التحضير للجلسة', objectives: ['ربط أحداث جانييه التسعة بجلسة التدريب', 'اتخاذ قرارات التخطيط قبل البدء', 'التحضير مع فريق التدريب'],
          body: `
<h3>أحداث جانييه التسعة في التدريب على رأس العمل</h3>
${table(['الحدث', 'في التدريب'], [['1 جذب الانتباه', 'ابدأ الإحاطة بعيداً عن المشتتات'], ['2 بيان الهدف', 'يذكر المتدرب هدف اليوم بكلماته'], ['3 استدعاء التعلم السابق', '«ما الذي سار جيداً المرة الماضية؟ ماذا قال التقرير؟»'], ['4 عرض المحتوى', 'وضّح أو اشرح التقنية إن كانت جديدة'], ['5 تقديم التوجيه', 'إشارات متفق عليها وتنبيهات بأدنى مستوى'], ['6 استخراج الأداء', 'يعمل المتدرب على الحركة'], ['7 التغذية الراجعة', 'تنبيهات قصيرة في وقتها؛ والتغذية الكاملة في المناقشة'], ['8 تقييم الأداء', 'أدلة مؤقتة مقابل الهدف والكفاءات'], ['9 تعزيز الاحتفاظ والنقل', 'حدد الهدف التالي واربطه بالمرحلة التالية']])}
<h3>قرارات قبل البدء</h3>
<ol><li>الهدف، متفق عليه مع المتدرب.</li><li>الحركة: هل الحركة المتوقعة مناسبة للهدف والمرحلة؟ وإلا فاطلب من المشرف تقسيماً أو وقتاً لاحقاً.</li><li>معايير التدخل: متى تنبّه ومتى تستلم.</li><li>عبارات الاستلام: «<b>${en('I have it')}</b>» / «<b>${en('Your position')}</b>»، متفق عليها في الإحاطة.</li><li>معايير التقسيم: حجم الحركة الذي ستطلب عنده تقسيم القطاع.</li><li>الأدلة التي ستبحث عنها.</li></ol>
<h3>التحضير مع الآخرين (الكفاءة 7)</h3>
<p>اقرأ آخر تقارير المتدرب، وتحدث مع المدرب السابق، وراجع الخطة مع المشرف (الوقت، الحركة، الطاقم). فالدليل يتوقع أن يعمل المدرب مع فريق التدريب لا وحده.</p>
<h3>خطة الجلسة</h3>
<p>المتدرب والمرحلة ورقم الجلسة · آخر تقرير (نقاط القوة والهدف التالي المتفق عليه) · هدف اليوم · الحركة المتوقعة ومعيار التقسيم · معايير التدخل وعبارات الاستلام · الأدلة المطلوبة · ملاحظات المدرب السابق أو المشرف.</p>
${keyA(['أحداث جانييه التسعة تتوزع على الإحاطة والعمل والتغذية والمناقشة.', 'قرر: الهدف، الحركة، معايير التدخل، عبارات الاستلام، معايير التقسيم، الأدلة.', 'عبارات الاستلام: «I have it» / «Your position».', 'حضّر مع المدرب السابق والمشرف.'])}
${src('المصدر: النشرة 4 (03-05).')}` },
        bank: [
          { id: 'a', q: 'In Gagné\'s events applied to OJT, who states today\'s objective?', o: ['The supervisor', 'The trainee, in their own words', 'The pilot', 'Nobody'], a: 1, why: 'Event 2: the trainee states the objective.' },
          { id: 'b', q: 'The takeover words agreed in the pre-brief are:', o: ['"Stop" / "Go"', '"I have it" / "Your position"', '"Help" / "Thanks"', '"Mine" / "Yours"'], a: 1, why: 'Handout 4 and 5 standard words.' },
          { id: 'c', q: 'The expected traffic is too heavy for today\'s objective and phase. You should:', o: ['Continue anyway', 'Ask the supervisor for a split or a later slot', 'Cancel training permanently', 'Let the trainee decide'], a: 1, why: 'Planning decision 2.' },
          { id: 'd', q: 'Which is part of preparing with others (competency 7)?', o: ['Talking to the previous OJTI', 'Skipping the report', 'Working alone', 'Asking the pilots'], a: 0, why: 'Read reports, talk to the previous OJTI, check with the supervisor.' },
          { id: 'e', q: 'Gagné\'s event "enhance retention and transfer" in OJT means:', o: ['Repeat the same session', 'Set the next objective and link it to the next phase', 'Give a test', 'End the session early'], a: 1, why: 'Event 9.' },
          { id: 'f', q: 'Which belongs in the session plan?', o: ['The trainee\'s salary', 'Intervention criteria and takeover words', 'The weather for next week', 'Other trainees\' grades'], a: 1, why: 'Session plan sections, Handout 4.' },
        ],
      },
    ],
  },
  {
    id: 'M5', title: 'Instructing and intervening on position', ar: 'التدريب والتدخل عند الموقع', ready: true,
    lessons: [
      {
        id: 'M5L1', title: 'The intervention ladder', min: 15,
        objectives: ['Name the five levels of the ladder', 'Choose the lowest level that keeps the operation safe', 'Explain why time available decides'],
        body: `
<p><b>Use the lowest level that keeps the operation safe, and the time left decides how low you can go.</b> Every step up the ladder takes learning away from the trainee; every step too late takes safety away from the traffic.</p>
${fig('5.1', 'The intervention ladder.', F_LADDER)}
${table(['Level', 'What you do', 'Example words'], [['0 Silent', 'Watch; let the trainee work', '(nothing)'], ['1 Indirect prompt', 'A question or hint; the trainee finds the problem', '"How\'s your picture?" "Which conflicts are you watching?"'], ['2 Direct prompt', 'Name the problem; the trainee finds the action', '"Check SVA315\'s read-back."'], ['3 Direction', 'Give the action; the trainee transmits it', '"Stop SVA640 at FL350 now."'], ['4 Take over', 'You transmit; the trainee stops', '"I have it." … "Your position."']])}
<h3>What decides the level</h3>
<p>Time available before the situation becomes unsafe; the safety margin; the trainee's phase and state; the learning value. Of these, <b>time decides</b>: if there is no time for the trainee to find the answer, a lower level is not an option.</p>
<h3>Common OJTI mistakes</h3>
<p>Intervening too early on a safe solution; going straight to Level 4 when Level 2 would do; acting too late on an unsafe error; talking during busy moments; handing back before the trainee is ready; not agreeing takeover words.</p>
${key(['0 silent · 1 indirect prompt · 2 direct prompt · 3 direction · 4 take over.', 'Lowest level that keeps the operation safe.', 'Time available decides how low you can go.'])}
${src('Source: Handout 5 (03-06).')}`,
        ar: { title: 'سلّم التدخل', objectives: ['تسمية مستويات السلّم الخمسة', 'اختيار أدنى مستوى يحفظ سلامة التشغيل', 'شرح لماذا يحسم الوقت المتاح'],
          body: `
<p><b>استخدم أدنى مستوى يحفظ سلامة التشغيل، والوقت المتبقي يحدد كم يمكنك أن تنزل.</b> كل خطوة صعوداً في السلّم تسلب المتدرب فرصة تعلم، وكل خطوة متأخرة تسلب الحركة شيئاً من السلامة.</p>
${figA('5.1', 'سلّم التدخل.', F_LADDER)}
${table(['المستوى', 'ما تفعله', 'أمثلة'], [['0 صمت', 'راقب ودع المتدرب يعمل', '(لا شيء)'], ['1 تنبيه غير مباشر', 'سؤال أو تلميح؛ ويكتشف المتدرب المشكلة', en('"How\'s your picture?"')], ['2 تنبيه مباشر', 'سمِّ المشكلة؛ ويجد المتدرب الإجراء', en('"Check SVA315\'s read-back."')], ['3 توجيه', 'أعطِ الإجراء؛ ويرسله المتدرب', en('"Stop SVA640 at FL350 now."')], ['4 استلام', 'ترسل أنت؛ ويتوقف المتدرب', en('"I have it." … "Your position."')]])}
<h3>ما الذي يحدد المستوى</h3>
<p>الوقت المتاح قبل أن يصبح الموقف غير آمن؛ وهامش السلامة؛ ومرحلة المتدرب وحالته؛ وقيمة التعلم. ومن بينها <b>الوقت هو الحاسم</b>: إن لم يكن هناك وقت ليجد المتدرب الإجابة فالمستوى الأدنى ليس خياراً.</p>
<h3>أخطاء شائعة للمدرب</h3>
<p>التدخل مبكراً في حل آمن؛ والقفز مباشرة إلى المستوى 4 حين يكفي المستوى 2؛ والتأخر في خطأ غير آمن؛ والكلام في لحظات الازدحام؛ وإعادة الموقع قبل جاهزية المتدرب؛ وعدم الاتفاق على عبارات الاستلام.</p>
${keyA(['0 صمت · 1 تنبيه غير مباشر · 2 تنبيه مباشر · 3 توجيه · 4 استلام.', 'أدنى مستوى يحفظ السلامة.', 'الوقت المتاح يحدد كم تنزل.'])}
${src('المصدر: النشرة 5 (03-06).')}` },
        bank: [
          { id: 'a', q: '"How\'s your picture?" is which ladder level?', o: ['0 Silent', '1 Indirect prompt', '2 Direct prompt', '3 Direction'], a: 1, why: 'A question or hint; the trainee finds the problem.' },
          { id: 'b', q: '"Check SVA315\'s read-back." is:', o: ['Level 1', 'Level 2 direct prompt', 'Level 3', 'Level 4'], a: 1, why: 'Names the problem; the trainee finds the action.' },
          { id: 'c', q: '"Stop SVA640 at FL350 now." is:', o: ['Level 1', 'Level 2', 'Level 3 direction', 'Level 4'], a: 2, why: 'Gives the action; the trainee transmits it.' },
          { id: 'd', q: 'Which factor finally decides how low a level you can use?', o: ['The trainee\'s mood', 'The time available before the situation becomes unsafe', 'The weather', 'Who is watching'], a: 1, why: 'Time decides.' },
          { id: 'e', q: 'Going straight to Level 4 when a Level 2 would do is:', o: ['Best practice', 'A common OJTI mistake', 'Required', 'Level 0'], a: 1, why: 'Each step up takes learning away.' },
          { id: 'f', q: 'At Level 4 the OJTI says:', o: ['"Your position."', '"I have it."', '"Report established."', 'Nothing'], a: 1, why: '"I have it" to take over; "Your position" to hand back.' },
        ],
      },
      {
        id: 'M5L2', title: 'Letting it run, and the safe different solution', min: 15,
        objectives: ['Sort errors into the four Vol II categories', 'Check learning value, recovery margin and efficiency', 'Leave a safe different solution alone'],
        body: `
<h3>Letting it run (Vol II 2.4.4)</h3>
<p>Mistakes teach, but only if the operation stays safe.</p>
${table(['Category', 'What you do'], [['Preventable', 'Step in before it happens: the risk is too high'], ['Immediate correction', 'Correct at once: it cannot be left'], ['Delayed correction', 'Let it run while recovery is assured; correct before it matters'], ['No correction', 'Let it run; discuss it in the debrief']])}
<p>Before you let something run, check three things: the <b>learning value</b>, the <b>recovery margin</b> (you can still fix it in time) and <b>efficiency</b> (the cost to traffic stays within the unit's goals). A revision is not a mistake: a trainee who changes a plan in time is doing the job.</p>
<h3>The safe but different solution</h3>
<p>A solution that works but is not what you would have done. <b>Leave it alone (Level 0)</b> and, if useful, discuss it afterwards. Correcting it teaches the trainee to copy you rather than think.</p>
<h3>Inputs you cannot see (Vol II 2.4.5, 4.4 d)</h3>
<p>Electronic strips, CPDLC and automation aids hide the trainee's thinking. Agree in the pre-brief that the trainee will verbalise key actions ("Tell me what you're sending"), ask for the plan at quiet moments, and never ask at a moment when the question itself distracts.</p>
${key(['Preventable · immediate · delayed · no correction.', 'Let it run only with learning value, recovery margin and acceptable efficiency.', 'Safe different solution → Level 0.', 'Hidden inputs: agree verbalising; ask at quiet moments.'])}
${src('Source: Handout 5 (03-06); Doc 10056 Vol II 2.4.4–2.4.5.')}`,
        ar: { title: 'ترك الخطأ يستمر، والحل المختلف الآمن', objectives: ['تصنيف الأخطاء في فئات الدليل الأربع', 'التحقق من قيمة التعلم وهامش التصحيح والكفاءة', 'ترك الحل المختلف الآمن دون تدخل'],
          body: `
<h3>ترك الخطأ يستمر (${en('Vol II 2.4.4')})</h3>
<p>الأخطاء تعلّم، لكن فقط ما دام التشغيل آمناً.</p>
${table(['الفئة', 'ما تفعله'], [['يجب منعه', 'تدخّل قبل حدوثه: المخاطرة عالية جداً'], ['تصحيح فوري', 'صحّحه في الحال: لا يمكن تركه'], ['تصحيح مؤجل', 'اتركه يستمر ما دام التصحيح مضموناً، وصحّحه قبل أن يؤثر'], ['بلا تصحيح', 'اتركه يستمر، وناقشه بعد الجلسة']])}
<p>قبل أن تترك شيئاً يستمر تحقق من ثلاثة أمور: <b>قيمة التعلم</b>، و<b>هامش التصحيح</b> (ما زلت تستطيع إصلاحه في الوقت)، و<b>الكفاءة</b> (تبقى تكلفته على الحركة ضمن أهداف الوحدة). والتعديل ليس خطأً: المتدرب الذي يغير خطته في الوقت المناسب يؤدي عمله.</p>
<h3>الحل الآمن المختلف</h3>
<p>حل ينجح لكنه ليس ما كنت ستفعله. <b>اتركه (المستوى 0)</b> وناقشه بعد ذلك إن كان مفيداً. فتصحيحه يعلّم المتدرب تقليدك بدلاً من التفكير.</p>
<h3>المدخلات التي لا تراها (${en('Vol II 2.4.5, 4.4 d')})</h3>
<p>الأشرطة الإلكترونية و${en('CPDLC')} ووسائل الأتمتة تخفي تفكير المتدرب. اتفقا في الإحاطة على أن يتحدث المتدرب عن أفعاله الرئيسية («${en('Tell me what you\'re sending')}»)، واسأل عن الخطة في لحظات الهدوء، ولا تسأل أبداً في لحظة يشتت فيها السؤال نفسه.</p>
${keyA(['يُمنع · تصحيح فوري · تصحيح مؤجل · بلا تصحيح.', 'اتركه يستمر فقط مع قيمة تعلم وهامش تصحيح وكفاءة مقبولة.', 'الحل الآمن المختلف ← المستوى 0.', 'المدخلات المخفية: اتفقا على التحدث بصوت؛ واسأل في الهدوء.'])}
${src('المصدر: النشرة 5 (03-06).')}` },
        bank: [
          { id: 'a', q: 'An error the OJTI lets run while recovery is assured, correcting it before it matters, is:', o: ['Preventable', 'Immediate correction', 'Delayed correction', 'No correction'], a: 2, why: 'Vol II 2.4.4 categories.' },
          { id: 'b', q: 'Before letting a mistake run, the OJTI checks:', o: ['Learning value, recovery margin and efficiency', 'Only the trainee\'s feelings', 'The roster', 'Nothing'], a: 0, why: 'The three checks in Handout 5.' },
          { id: 'c', q: 'The trainee solves a conflict safely, but not the way you would. You should:', o: ['Correct it at once', 'Leave it alone (Level 0) and discuss it if useful', 'Take over', 'Mark it as an error'], a: 1, why: 'Correcting a safe different solution teaches copying, not thinking.' },
          { id: 'd', q: 'A trainee changes his plan in time. This is:', o: ['A mistake', 'Doing the job — a revision is not a mistake', 'A reason for takeover', 'Regression'], a: 1, why: 'A revision in time is good control.' },
          { id: 'e', q: 'With electronic strips hiding the trainee\'s inputs, the OJTI should:', o: ['Guess', 'Agree that the trainee verbalises key actions', 'Ask during the busiest moment', 'Ignore them'], a: 1, why: 'Vol II 2.4.5 and 4.4 d.' },
          { id: 'f', q: 'A risk is too high to allow at all. The category is:', o: ['Preventable — step in before it happens', 'No correction', 'Delayed correction', 'Safe different solution'], a: 0, why: 'Preventable errors are stopped before they happen.' },
        ],
      },
      {
        id: 'M5L3', title: 'Taking over, handing back and micro-teaching', min: 15,
        objectives: ['Take over and hand back the position safely', 'Log interventions with their level', 'Explain a situation in 10 minutes'],
        body: `
<h3>Taking over and handing back</h3>
<ol><li>Say "<b>I have it</b>" (or the words agreed in the pre-brief).</li><li>Resolve the situation; keep the trainee beside you watching.</li><li>When traffic allows, ask the trainee to describe the traffic picture.</li><li>Hand back only when the trainee is calm and describes it correctly: "SVA318 descending 11000 feet, TRN228 waiting for direct KIRAN. <b>Your position.</b>"</li><li>Note the time and the reason for the debrief and the report. Remain calm throughout (OB 4.7).</li></ol>
<h3>Log every intervention</h3>
<p>Log every intervention with its level and time as it happens. In the debrief you can then say "at 10:15 I used a Level 2" and compare it with the evidence.</p>
<h3>Micro-teaching: explaining in 10 minutes</h3>
<ol><li><b>Hook</b>: why this matters at the position (Knowles' need to know).</li><li><b>Objective</b> in one sentence.</li><li><b>Explain</b> with a real traffic example, a sketch or the radar.</li><li><b>Check understanding</b> with an open question.</li><li><b>Summarise</b> in one sentence and link to the next session.</li></ol>
${key(['"I have it" → resolve → trainee describes the picture → "Your position".', 'Hand back only when the trainee is calm and the picture is correct.', 'Log every intervention with time and level.', 'Micro-teaching: hook, objective, explain, check, summarise.'])}
${src('Source: Handout 5 (03-06).')}`,
        ar: { title: 'الاستلام وإعادة الموقع والتعليم المصغّر', objectives: ['استلام الموقع وإعادته بأمان', 'تسجيل التدخلات بمستواها', 'شرح موقف في 10 دقائق'],
          body: `
<h3>الاستلام وإعادة الموقع</h3>
<ol><li>قل «<b>${en('I have it')}</b>» (أو العبارة المتفق عليها في الإحاطة).</li><li>عالج الموقف، وأبقِ المتدرب بجانبك يراقب.</li><li>عندما تسمح الحركة، اطلب من المتدرب وصف صورة الحركة.</li><li>أعد الموقع فقط حين يكون المتدرب هادئاً ويصفها بشكل صحيح: «<span class="en">SVA318 descending 11000 feet, TRN228 waiting for direct KIRAN. <b>Your position.</b></span>»</li><li>سجّل الوقت والسبب للمناقشة والتقرير. وحافظ على هدوئك طوال الوقت (${en('OB 4.7')}).</li></ol>
<h3>سجّل كل تدخل</h3>
<p>سجّل كل تدخل بمستواه ووقته لحظة حدوثه. فتستطيع في المناقشة أن تقول «عند 10:15 استخدمت المستوى 2» وتقارنه بالأدلة.</p>
<h3>التعليم المصغّر: الشرح في 10 دقائق</h3>
<ol><li><b>المدخل</b>: لماذا يهم هذا عند الموقع (الحاجة إلى المعرفة عند نولز).</li><li><b>الهدف</b> في جملة واحدة.</li><li><b>الشرح</b> بمثال حركة حقيقي أو رسم أو الرادار.</li><li><b>التحقق من الفهم</b> بسؤال مفتوح.</li><li><b>التلخيص</b> في جملة واحدة وربطه بالجلسة التالية.</li></ol>
${keyA(['«I have it» ← المعالجة ← يصف المتدرب الصورة ← «Your position».', 'أعد الموقع فقط حين يكون المتدرب هادئاً والصورة صحيحة.', 'سجّل كل تدخل بوقته ومستواه.', 'التعليم المصغّر: مدخل، هدف، شرح، تحقق، تلخيص.'])}
${src('المصدر: النشرة 5 (03-06).')}` },
        bank: [
          { id: 'a', q: 'After taking over, when should you hand back the position?', o: ['Immediately', 'When the trainee is calm and describes the traffic picture correctly', 'At the end of the shift', 'Never in the same session'], a: 1, why: 'Hand back only when the trainee is ready.' },
          { id: 'b', q: 'While you resolve the situation after taking over, the trainee should:', o: ['Leave the room', 'Stay beside you watching', 'Talk to the pilots', 'Write the report'], a: 1, why: 'Keep the trainee beside you watching.' },
          { id: 'c', q: 'The words to hand back are:', o: ['"I have it."', '"Your position."', '"Go ahead."', '"Finished."'], a: 1, why: '"Your position".' },
          { id: 'd', q: 'Why log interventions with time and level?', o: ['For pay', 'So the debrief and report can use timed evidence', 'It is not needed', 'For the pilots'], a: 1, why: '"At 10:15 I used a Level 2."' },
          { id: 'e', q: 'The first step of micro-teaching is:', o: ['A test', 'A hook: why this matters at the position', 'The summary', 'A takeover'], a: 1, why: 'Hook, objective, explain, check, summarise.' },
          { id: 'f', q: 'Throughout a takeover the OJTI must:', o: ['Show frustration', 'Remain calm (OB 4.7)', 'Blame the trainee on frequency', 'Stop logging'], a: 1, why: 'Calm, clear and safe.' },
        ],
      },
    ],
  },
  {
    id: 'M6', title: 'Briefing, debriefing and feedback', ar: 'الإحاطة والمناقشة والتغذية الراجعة', ready: true,
    lessons: [
      {
        id: 'M6L1', title: 'Kolb\'s cycle and the pre-brief', min: 15,
        objectives: ['Explain Kolb\'s learning cycle', 'Deliver a pre-brief in 3 to 5 minutes with five elements'],
        body: `
<p><b>The session gives the experience; the debrief turns it into learning.</b></p>
${fig('6.1', 'Kolb\'s four steps.', F_KOLB)}
<p>Adults learn from experience in four steps (Kolb, 1984): <b>experience</b> (the session) → <b>reflect</b> (what happened?) → <b>conceptualise</b> (why? what principle?) → <b>experiment</b> (what will I do next time?).</p>
<h3>The pre-brief: 3 to 5 minutes, five elements</h3>
<ol><li><b>Objective</b>: the trainee states today's objective in their own words.</li><li><b>Traffic and conditions</b>: what is expected, what is unusual (runway, weather, NOTAMs).</li><li><b>Standard</b>: what good looks like today and what you will look for.</li><li><b>How you will work together</b>: support cue, verbalising, takeover words.</li><li><b>Check</b>: the trainee's questions and how they feel today.</li></ol>
${key(['Experience → reflect → conceptualise → experiment.', 'Pre-brief: objective, traffic and conditions, standard, how we work together, check.', '3 to 5 minutes; the trainee states the objective.'])}
${src('Source: Handout 6 (03-07).')}`,
        ar: { title: 'دورة كولب والإحاطة', objectives: ['شرح دورة التعلم عند كولب', 'تقديم إحاطة في 3 إلى 5 دقائق بعناصرها الخمسة'],
          body: `
<p><b>الجلسة تعطي التجربة، والمناقشة تحولها إلى تعلم.</b></p>
${figA('6.1', 'خطوات كولب الأربع.', F_KOLB)}
<p>يتعلم الكبار من التجربة في أربع خطوات (كولب، 1984): <b>التجربة</b> (الجلسة) ← <b>التأمل</b> (ماذا حدث؟) ← <b>المفهوم</b> (لماذا؟ أي مبدأ؟) ← <b>التجريب</b> (ماذا سأفعل المرة القادمة؟). والمناقشة التي تتوقف عند «ماذا حدث» تتجاوز الخطوتين اللتين تغيّران السلوك.</p>
<h3>الإحاطة: 3 إلى 5 دقائق، خمسة عناصر</h3>
<ol><li><b>الهدف</b>: يذكر المتدرب هدف اليوم بكلماته.</li><li><b>الحركة والظروف</b>: المتوقع وغير المعتاد (المدرج، الطقس، NOTAM).</li><li><b>المعيار</b>: كيف يبدو الأداء الجيد اليوم، وما الذي ستبحث عنه.</li><li><b>طريقة العمل معاً</b>: إشارة الدعم، والتحدث بصوت، وعبارات الاستلام.</li><li><b>التحقق</b>: أسئلة المتدرب وكيف يشعر اليوم.</li></ol>
${keyA(['تجربة ← تأمل ← مفهوم ← تجريب.', 'الإحاطة: الهدف، الحركة والظروف، المعيار، طريقة العمل، التحقق.', '3 إلى 5 دقائق، والمتدرب يذكر الهدف.'])}
${src('المصدر: النشرة 6 (03-07).')}` },
        bank: [
          { id: 'a', q: 'Kolb\'s four steps are:', o: ['Plan, do, check, act', 'Experience, reflect, conceptualise, experiment', 'Brief, run, debrief, report', 'See, hear, think, act'], a: 1, why: 'Kolb (1984).' },
          { id: 'b', q: 'A debrief that stops at "what happened?" skips:', o: ['Nothing', 'Conceptualising and experimenting — the steps that change behaviour', 'The experience', 'The pre-brief'], a: 1, why: 'Handout 6.' },
          { id: 'c', q: 'How long should a pre-brief normally take?', o: ['30 seconds', '3 to 5 minutes', '30 minutes', 'One hour'], a: 1, why: '3 to 5 minutes.' },
          { id: 'd', q: 'In the pre-brief, who states the objective?', o: ['The OJTI', 'The trainee, in their own words', 'The supervisor', 'Nobody'], a: 1, why: 'First element.' },
          { id: 'e', q: 'Agreeing the support cue, verbalising and takeover words is which pre-brief element?', o: ['Objective', 'Standard', 'How you will work together', 'Check'], a: 2, why: 'Element 4.' },
          { id: 'f', q: 'Asking how the trainee feels today belongs to which element?', o: ['Check', 'Traffic and conditions', 'Standard', 'Objective'], a: 0, why: 'Element 5: questions and how they feel.' },
        ],
      },
      {
        id: 'M6L2', title: 'The facilitated debrief', min: 15,
        objectives: ['Run a five-step debrief led by the trainee', 'Facilitate rather than tell', 'Give the trainee time to recover'],
        body: `
<p><b>In the debrief, the trainee speaks first and finishes with one objective.</b></p>
${fig('6.2', 'The five-step debrief.', F_DEBRIEF)}
<ol><li><b>Trainee's view first.</b> "How did that go for you?" Then listen.</li><li><b>Key events with times.</b> Agree two or three moments, using your timed notes or the OJTI log.</li><li><b>Why.</b> Analyse each moment against the competencies; ask before you tell.</li><li><b>Keep and change.</b> What to repeat; what to do differently.</li><li><b>One objective</b> for the next session, in the trainee's words, written in the report.</li></ol>
<p>Give the trainee a few minutes to recover after a hard session, especially after a takeover, before the debrief starts.</p>
<h3>Telling versus facilitating</h3>
<p>In a told debrief the instructor talks and the trainee listens. In a facilitated debrief the instructor asks, and the trainee analyses their own performance. Studies of aviation debriefing (Dismukes and Smith, 2000) found that facilitation leads to deeper self-analysis and better retention. <b>Tell only what the trainee cannot find</b>, such as a safety point they missed.</p>
${key(['Trainee first → timed events → why → keep and change → one objective.', 'Let the trainee recover first, especially after a takeover.', 'Facilitate; tell only what the trainee cannot find.'])}
${src('Source: Handout 6 (03-07).')}`,
        ar: { title: 'المناقشة الميسَّرة', objectives: ['إدارة مناقشة من خمس خطوات يقودها المتدرب', 'التيسير بدل الإخبار', 'إعطاء المتدرب وقتاً ليستعيد هدوءه'],
          body: `
<p><b>في المناقشة يتكلم المتدرب أولاً، وتنتهي بهدف واحد.</b></p>
${figA('6.2', 'المناقشة في خمس خطوات.', F_DEBRIEF)}
<ol><li><b>رأي المتدرب أولاً.</b> «كيف كانت بالنسبة لك؟» ثم استمع.</li><li><b>الأحداث الرئيسية بأوقاتها.</b> اتفقا على لحظتين أو ثلاث، باستخدام ملاحظاتك المؤقتة أو سجل المدرب.</li><li><b>لماذا.</b> حلل كل لحظة مقابل الكفاءات؛ واسأل قبل أن تخبر.</li><li><b>ما نبقيه وما نغيره.</b> ما يُكرر، وما يُفعل بشكل مختلف.</li><li><b>هدف واحد</b> للجلسة التالية، بكلمات المتدرب، ويُكتب في التقرير.</li></ol>
<p>أعطِ المتدرب بضع دقائق ليستعيد هدوءه بعد جلسة صعبة — خصوصاً بعد الاستلام — قبل أن تبدأ المناقشة.</p>
<h3>الإخبار والتيسير</h3>
<p>في المناقشة الإخبارية يتكلم المدرب ويستمع المتدرب. وفي المناقشة الميسَّرة يسأل المدرب ويحلل المتدرب أداءه. ووجدت دراسات مناقشات الطيران (ديسموكس وسميث، 2000) أن التيسير يؤدي إلى تحليل ذاتي أعمق واحتفاظ أفضل. <b>أخبر فقط بما لا يستطيع المتدرب اكتشافه</b>، مثل نقطة سلامة فاتته.</p>
${keyA(['المتدرب أولاً ← أحداث بأوقاتها ← لماذا ← نبقي ونغير ← هدف واحد.', 'دع المتدرب يستعيد هدوءه أولاً، خصوصاً بعد الاستلام.', 'يسّر؛ وأخبر فقط بما لا يستطيع اكتشافه.'])}
${src('المصدر: النشرة 6 (03-07).')}` },
        bank: [
          { id: 'a', q: 'Who speaks first in the debrief?', o: ['The OJTI', 'The trainee', 'The supervisor', 'The observer'], a: 1, why: '"How did that go for you?"' },
          { id: 'b', q: 'How many key events should normally be agreed?', o: ['All of them', 'Two or three, with times', 'None', 'Ten'], a: 1, why: 'Step 2.' },
          { id: 'c', q: 'The debrief ends with:', o: ['A list of all errors', 'One objective for the next session, in the trainee\'s words', 'A grade only', 'Silence'], a: 1, why: 'Step 5.' },
          { id: 'd', q: 'In a facilitated debrief:', o: ['The instructor talks and the trainee listens', 'The instructor asks and the trainee analyses their own performance', 'Nobody talks', 'Only the observer speaks'], a: 1, why: 'Dismukes and Smith (2000).' },
          { id: 'e', q: 'When should the OJTI tell rather than ask?', o: ['Always', 'Only for what the trainee cannot find, such as a missed safety point', 'Never', 'Only at the start'], a: 1, why: 'Tell only what the trainee cannot find.' },
          { id: 'f', q: 'After a takeover, before the debrief, the OJTI should:', o: ['Start immediately', 'Give the trainee a few minutes to recover', 'Cancel the debrief', 'Write the report first and skip the debrief'], a: 1, why: 'Recovery first.' },
        ],
      },
      {
        id: 'M6L3', title: 'Feedback, questions and coping', min: 20,
        objectives: ['Give feedback that is specific, balanced and forward-looking', 'Choose the right type of question', 'Handle defensive, silent and self-critical trainees'],
        body: `
<h3>Feedback that works</h3>
<p>Hattie and Timperley (2007): useful feedback answers three questions — <b>Where am I going?</b> (the objective) <b>How am I going?</b> (evidence against it) <b>Where to next?</b> (the next step). Feedback on the task, the process and self-monitoring helps; praise of the person ("you're a natural") does little. Good feedback is specific (a time and an action), behavioural (not personal), balanced and forward-looking.</p>
<h3>Types of questions</h3>
${table(['Type', 'Its job', 'Example'], [['Closed', 'Check a fact quickly', '"Did you coordinate TRN502 with East?"'], ['Open', 'Develop thinking', '"Talk me through minute 12."'], ['Specific', 'Focus on one event', '"Where was TRN244 when you cleared SVA810?"'], ['Motivation', 'Build confidence', '"What went well that you want to repeat?"'], ['Unconventional', 'Test understanding', '"What if the pilot hadn\'t read back?"']])}
<p>On position: short closed and specific questions at quiet moments. In the debrief: open, motivation and unconventional questions. Active listening: let silences run, paraphrase, ask a follow-up before moving on.</p>
<h3>Coping with feedback</h3>
${table(['Coping', 'Looks like', 'What you do'], [['Direct', 'Faces the feedback, asks what to change', 'Support and set the next step'], ['Defensive', 'Blames others, denies, or goes quiet', 'Let them recover; stay calm; timed evidence; ask "what if?"; do not argue']])}
${table(['Persona', 'What to try'], [['Defensive', 'Evidence, not opinion; questions that let them find the error; stay with one point'], ['Silent', 'Specific and closed questions first, then open ones; allow silence; describe what you saw and ask for their view'], ['Self-critical', 'Ask what went well first; balance with specific successes; turn criticism into one concrete next step']])}
${key(['Where am I going? How am I going? Where to next?', 'Specific, behavioural, balanced, forward-looking — not praise of the person.', 'Closed · open · specific · motivation · unconventional.', 'Defensive → evidence; silent → closed then open; self-critical → what went well first.'])}
${src('Source: Handout 6 (03-07).')}`,
        ar: { title: 'التغذية الراجعة والأسئلة وأساليب التعامل', objectives: ['إعطاء تغذية راجعة محددة ومتوازنة ومستقبلية', 'اختيار نوع السؤال المناسب', 'التعامل مع المتدرب الدفاعي والصامت وكثير النقد لنفسه'],
          body: `
<h3>التغذية الراجعة الفعّالة</h3>
<p>هاتي وتيمبرلي (2007): التغذية المفيدة تجيب عن ثلاثة أسئلة — <b>إلى أين أتجه؟</b> (الهدف) <b>كيف أتقدم؟</b> (الأدلة مقابله) <b>ما التالي؟</b> (الخطوة القادمة). التغذية على المهمة والطريقة والمراقبة الذاتية تفيد؛ أما مدح الشخص («أنت موهوب») فقليل الفائدة. والتغذية الجيدة محددة (وقت وفعل)، وسلوكية (لا شخصية)، ومتوازنة، ومتجهة للمستقبل.</p>
<h3>أنواع الأسئلة</h3>
${table(['النوع', 'وظيفته', 'مثال'], [['مغلق', 'التحقق من حقيقة بسرعة', en('"Did you coordinate TRN502 with East?"')], ['مفتوح', 'تطوير التفكير', en('"Talk me through minute 12."')], ['محدد', 'التركيز على حدث واحد', en('"Where was TRN244 when you cleared SVA810?"')], ['تحفيزي', 'بناء الثقة', en('"What went well that you want to repeat?"')], ['غير تقليدي', 'اختبار الفهم', en('"What if the pilot hadn\'t read back?"')]])}
<p>عند الموقع: أسئلة مغلقة ومحددة قصيرة في لحظات الهدوء. وفي المناقشة: المفتوحة والتحفيزية وغير التقليدية. والاستماع الفعّال: دع الصمت يعمل، وأعد الصياغة، واسأل سؤال متابعة قبل الانتقال.</p>
<h3>التعامل مع التغذية الراجعة</h3>
${table(['الأسلوب', 'كيف يبدو', 'ما تفعله'], [['مباشر', 'يواجه الملاحظة ويسأل ماذا يغير', 'ادعمه وحدد الخطوة التالية'], ['دفاعي', 'يلوم الآخرين أو ينكر أو يصمت', 'دعه يستعيد هدوءه؛ والزم الهدوء؛ واستخدم الأدلة المؤقتة؛ واسأل «ماذا لو؟»؛ ولا تجادل']])}
${table(['النمط', 'ما تجربه'], [['الدفاعي', 'أدلة لا آراء؛ وأسئلة تجعله يكتشف الخطأ؛ والبقاء على نقطة واحدة'], ['الصامت', 'أسئلة محددة ومغلقة أولاً ثم مفتوحة؛ واسمح بالصمت؛ وصف ما رأيته واسأل عن رأيه'], ['كثير النقد لنفسه', 'اسأل عما سار جيداً أولاً؛ ووازن بنجاحات محددة؛ وحوّل النقد إلى خطوة تالية واحدة ملموسة']])}
${keyA(['إلى أين أتجه؟ كيف أتقدم؟ ما التالي؟', 'محددة، سلوكية، متوازنة، مستقبلية — لا مدح للشخص.', 'مغلق · مفتوح · محدد · تحفيزي · غير تقليدي.', 'الدفاعي ← الأدلة؛ الصامت ← مغلق ثم مفتوح؛ كثير النقد ← ما سار جيداً أولاً.'])}
${src('المصدر: النشرة 6 (03-07).')}` },
        bank: [
          { id: 'a', q: 'According to Hattie and Timperley, useful feedback answers:', o: ['Who, what, when', 'Where am I going? How am I going? Where to next?', 'Why me? Why now? Why here?', 'Pass or fail?'], a: 1, why: 'The three feedback questions.' },
          { id: 'b', q: 'Which feedback does little to help?', o: ['"At 10:15 you missed the read-back; next time…"', '"You\'re a natural."', '"What went well that you want to repeat?"', '"Talk me through minute 12."'], a: 1, why: 'Praise of the person does little.' },
          { id: 'c', q: '"What if the pilot hadn\'t read back?" is which type of question?', o: ['Closed', 'Open', 'Motivation', 'Unconventional'], a: 3, why: 'It tests understanding.' },
          { id: 'd', q: 'On position, the best questions are:', o: ['Long open questions during busy moments', 'Short closed and specific questions at quiet moments', 'No questions ever', 'Unconventional questions during conflicts'], a: 1, why: 'Handout 6.' },
          { id: 'e', q: 'A defensive trainee blames the pilot. The OJTI should:', o: ['Argue firmly', 'Stay calm, use timed evidence and ask "what if?", without arguing', 'End the debrief', 'Agree to avoid conflict'], a: 1, why: 'Coping table.' },
          { id: 'f', q: 'With a self-critical trainee, start by:', o: ['Listing all errors', 'Asking what went well', 'Giving a grade', 'Taking over'], a: 1, why: 'Balance with specific successes, then one next step.' },
        ],
      },
    ],
  },
];
