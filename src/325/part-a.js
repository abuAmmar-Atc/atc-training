// 325 OJTI — modules 1–3: role and regulation (Handout 1), competency-based training (Handout 2), how adults learn (Handouts 1 and 3).
import { fig, figA, key, keyA, en, table, src, F_ROLE, F_CBTA, F_FITTS, F_SITLEAD } from './kit.js';

export const PART_A = [
  {
    id: 'M1', title: 'Role, responsibility and regulation', ar: 'الدور والمسؤولية والأنظمة', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'Two jobs at once', min: 15,
        objectives: ['Explain the legal and operational responsibility of an OJTI', 'Describe what the OJTI does before, during and after a session', 'Recognise early warning signs in an OJT session'],
        body: `
<p><b>The one rule: you never hand over responsibility.</b> The trainee transmits, but the service and its safety remain yours from the first call to the last.</p>
${fig('1.1', 'Two people, one position.', F_ROLE)}
<h3>Two jobs at once</h3>
<p>At the position you are a <b>controller</b> and a <b>teacher</b>. When the two conflict, the controller wins: you may split the sector, reduce traffic or stop the training session altogether to keep the operation safe (Vol II 2.4.3).</p>
<h3>Before, during and after</h3>
${table(['When', 'What the OJTI does'], [['Before', 'Read the trainee\'s record, check your own fitness, agree the objective and the takeover words'], ['During', 'Monitor everything the trainee does, intervene in time, note evidence'], ['After', 'Let the trainee recover, debrief, write the report, reflect on your own instructing']])}
<h3>Live versus simulated training</h3>
<p>In live traffic you cannot pause, repeat or choose the events, and safety limits how far a mistake can run. In a simulator or classroom you can. That is why behaviours live traffic cannot safely produce, such as a takeover, are practised and assessed in the course role plays (Vol II 2.4.2).</p>
<h3>Early warning signs</h3>
<p>Traffic above the plan; the trainee falls silent, answers late or stops updating strips; read-back errors go uncorrected; you are distracted (paperwork, phone, a colleague); you are tired. <b>Each is a reason to act, not to wait.</b></p>
${key(['You never hand over responsibility.', 'Controller first, teacher second: split, reduce traffic or stop the session if needed.', 'Before: record, fitness, objective, takeover words. During: monitor, intervene, note. After: recover, debrief, report, reflect.', 'Warning signs are a reason to act, not to wait.'])}
${src('Source: Handout 1 (03-02); Doc 10056 Vol II 2.4.2–2.4.3.')}`,
        ar: { title: 'مهمتان في وقت واحد', objectives: ['شرح المسؤولية القانونية والتشغيلية لمدرب OJTI', 'وصف ما يفعله المدرب قبل الجلسة وأثناءها وبعدها', 'التعرف على علامات الإنذار المبكر في جلسة التدريب'],
          body: `
<p><b>القاعدة الواحدة: لا تسلّم المسؤولية أبداً.</b> المتدرب يُرسل، لكن الخدمة وسلامتها تبقيان مسؤوليتك من أول نداء إلى آخره.</p>
${figA('1.1', 'شخصان وموقع واحد.', F_ROLE)}
<h3>مهمتان في وقت واحد</h3>
<p>عند الموقع أنت <b>مراقب جوي</b> و<b>معلم</b>. وإذا تعارضتا فالمراقب هو الذي يفوز: يجوز لك تقسيم القطاع، أو تقليل الحركة، أو إيقاف جلسة التدريب كلها للحفاظ على سلامة التشغيل (${en('Vol II 2.4.3')}).</p>
<h3>قبل الجلسة وأثناءها وبعدها</h3>
${table(['المرحلة', 'ما يفعله المدرب'], [['قبل', 'قراءة سجل المتدرب، والتحقق من لياقتك، والاتفاق على الهدف وعبارات الاستلام'], ['أثناء', 'مراقبة كل ما يفعله المتدرب، والتدخل في الوقت المناسب، وتدوين الأدلة'], ['بعد', 'إعطاء المتدرب وقتاً ليستعيد هدوءه، ثم المناقشة، وكتابة التقرير، والتأمل في أدائك كمدرب']])}
<h3>التدريب الحي والتدريب بالمحاكاة</h3>
<p>في الحركة الحية لا يمكنك الإيقاف أو الإعادة أو اختيار الأحداث، والسلامة تحدّ من المدى الذي يُترك فيه الخطأ. أما في المحاكي أو القاعة فيمكنك ذلك. ولهذا تُتدرَّب السلوكيات التي لا تُنتج بأمان في الحركة الحية — مثل الاستلام — وتُقيَّم في تمثيل الأدوار في الدورة (${en('Vol II 2.4.2')}).</p>
<h3>علامات الإنذار المبكر</h3>
<p>حركة أكثر من المخطط؛ صمت المتدرب أو تأخره في الرد أو توقفه عن تحديث الأشرطة؛ أخطاء إعادة لا تُصحَّح؛ انشغالك أنت (أوراق، هاتف، زميل)؛ تعبك. <b>كل علامة منها سبب للتصرف لا للانتظار.</b></p>
${keyA(['لا تسلّم المسؤولية أبداً.', 'المراقب أولاً والمعلم ثانياً: قسّم القطاع أو قلّل الحركة أو أوقف الجلسة عند الحاجة.', 'قبل: السجل واللياقة والهدف وعبارات الاستلام. أثناء: مراقبة وتدخل وتدوين. بعد: استعادة الهدوء ومناقشة وتقرير وتأمل.', 'علامات الإنذار سبب للتصرف لا للانتظار.'])}
${src('المصدر: النشرة 1 (03-02)؛ Doc 10056 Vol II 2.4.2–2.4.3.')}` },
        bank: [
          { id: 'a', q: 'During OJT, the service and its safety are the responsibility of:', o: ['The trainee, while transmitting', 'The OJTI, from the first call to the last', 'The supervisor only', 'Shared equally by OJTI and trainee'], a: 1, why: 'The OJTI never hands over responsibility.' },
          { id: 'b', q: 'When the controller job and the teacher job conflict, the OJTI:', o: ['Keeps teaching', 'Lets the controller win: split, reduce traffic or stop the session', 'Asks the trainee to decide', 'Waits for the debrief'], a: 1, why: 'Vol II 2.4.3: safety of the operation comes first.' },
          { id: 'c', q: 'Which belongs BEFORE the session?', o: ['Writing the report', 'Agreeing the objective and the takeover words', 'The debrief', 'Letting the trainee recover'], a: 1, why: 'Before: record, own fitness, objective, takeover words.' },
          { id: 'd', q: 'Why are takeovers practised in simulated role plays?', o: ['They are not important', 'Live traffic cannot safely produce them on demand', 'Simulators are cheaper', 'Trainees prefer it'], a: 1, why: 'In live traffic you cannot choose the events (Vol II 2.4.2).' },
          { id: 'e', q: 'The trainee stops updating strips and answers late. This is:', o: ['Normal; wait', 'An early warning sign and a reason to act', 'A sign of good concentration', 'Only relevant for the report'], a: 1, why: 'Each warning sign is a reason to act, not to wait.' },
          { id: 'f', q: 'Which is an early warning sign about the OJTI himself?', o: ['He is distracted by a phone or paperwork, or tired', 'He has a written objective', 'He agreed takeover words', 'He reads the trainee record'], a: 0, why: 'OJTI distraction and fatigue are warning signs too.' },
        ],
      },
      {
        id: 'M1L2', title: 'The regulatory chain', min: 15,
        objectives: ['Identify what Annex 1, PANS-TRG, Doc 10056 and GACAR give the OJTI', 'State who may be an OJTI under GACAR § 64.611', 'State what an OJTI may do under GACAR § 64.613'],
        body: `
<h3>From ICAO to your unit</h3>
${table(['Document', 'What it gives the OJTI'], [
  ['ICAO Annex 1, Personnel Licensing', 'An OJTI holds an appropriate rating and is qualified to instruct'],
  ['ICAO Doc 9868, PANS-Training', 'Competency-based training; Part IV holds the ICAO competency framework for ATC OJTIs'],
  ['ICAO Doc 10056 Vol I', 'The 10 ATCO competencies you observe and grade in your trainee'],
  ['ICAO Doc 10056 Vol II', 'How OJTIs are selected, trained, assessed, maintained and developed'],
  ['ICAO Doc 4444, PANS-ATM', 'The procedures and phraseology the trainee must use'],
  ['GACAR Part 64, § 64.611', 'Who may be an OJTI (see below). Valid 3 years'],
  ['GACAR Part 64, § 64.613', 'An OJTI may train, supervise and assess students and trainees, and is responsible for the safety of air traffic during training'],
  ['GACAR Part 171 (§§ 171.63, 171.72, 171.77, 171.95)', 'You work under the unit training officer; the unit training plan sets the OJTI competency model; a report after every session; an annual OJTI assessment; no training while fatigued'],
  ['GACAR Part 64 (§§ 64.205, 64.207, 64.313, 64.315)', 'Students and trainees control only under an OJTI; you record and sign their training hours; practical experience for each rating'],
  ['Unit training plan and MATS', 'OJT phases, progression criteria, local procedures']])}
<h3>Who may be an OJTI (GACAR § 64.611)</h3>
<ul><li>This approved course from a Part 144 training organisation, within the year before you apply;</li><li>English Level 5 and a Class 3 medical;</li><li>3 years with your rating and unit endorsement;</li><li>a competency check in the last 12 months;</li><li>your provider's nomination.</li></ul>
<p>The OJTI endorsement is valid for <b>3 years</b>.</p>
${key(['Annex 1 and PANS-TRG set the frame; Doc 10056 Vol I = trainee competencies; Vol II = how OJTIs are trained and assessed.', '§ 64.611: approved course within a year, ELP 5, Class 3, 3 years rated, check in 12 months, nomination; valid 3 years.', '§ 64.613: the OJTI is responsible for traffic safety during training.', 'Part 171: a report after every session; annual OJTI assessment; no training while fatigued.'])}
${src('Source: Handout 1 (03-02).')}`,
        ar: { title: 'سلسلة الأنظمة', objectives: ['تحديد ما تعطيه وثائق Annex 1 وPANS-TRG وDoc 10056 وأنظمة GACAR للمدرب', 'بيان من يجوز أن يكون مدرباً وفق GACAR § 64.611', 'بيان ما يجوز للمدرب فعله وفق GACAR § 64.613'],
          body: `
<h3>من ICAO إلى وحدتك</h3>
${table(['الوثيقة', 'ما تعطيه للمدرب'], [
  [en('ICAO Annex 1'), 'يحمل المدرب تأهيلاً مناسباً ومؤهلاً للتدريب'],
  [en('ICAO Doc 9868, PANS-Training'), 'التدريب القائم على الكفاءة؛ والجزء الرابع فيه إطار ICAO لكفاءات مدربي OJTI'],
  [en('ICAO Doc 10056 Vol I'), 'كفاءات المراقب العشر التي تلاحظها وتقيّمها في المتدرب'],
  [en('ICAO Doc 10056 Vol II'), 'كيف يُختار المدربون ويُدرَّبون ويُقيَّمون ويحافظون على تأهيلهم ويتطورون'],
  [en('ICAO Doc 4444, PANS-ATM'), 'الإجراءات والعبارات التي يجب أن يستخدمها المتدرب'],
  [en('GACAR Part 64, § 64.611'), 'من يجوز أن يكون مدرباً (انظر أدناه). الصلاحية 3 سنوات'],
  [en('GACAR Part 64, § 64.613'), 'يجوز للمدرب تدريب الطلاب والمتدربين والإشراف عليهم وتقييمهم، وهو مسؤول عن سلامة الحركة الجوية أثناء التدريب'],
  [en('GACAR Part 171'), 'تعمل تحت ضابط التدريب في الوحدة؛ وخطة تدريب الوحدة تحدد نموذج كفاءة المدرب؛ تقرير بعد كل جلسة؛ تقييم سنوي للمدرب؛ لا تدريب مع الإرهاق'],
  [en('GACAR Part 64 (§§ 64.205, 64.207, 64.313, 64.315)'), 'الطلاب والمتدربون لا يراقبون إلا تحت مدرب؛ تسجّل ساعات تدريبهم وتوقّعها؛ الخبرة العملية لكل تأهيل'],
  ['خطة تدريب الوحدة و' + en('MATS'), 'مراحل التدريب، ومعايير التقدم، والإجراءات المحلية']])}
<h3>من يجوز أن يكون مدرباً (${en('GACAR § 64.611')})</h3>
<ul><li>اجتياز هذه الدورة المعتمدة من منظمة تدريب ${en('Part 144')} خلال السنة السابقة للتقديم؛</li><li>مستوى اللغة الإنجليزية 5، وشهادة طبية من الفئة 3؛</li><li>3 سنوات بالتأهيل واعتماد الوحدة؛</li><li>فحص كفاءة خلال آخر 12 شهراً؛</li><li>ترشيح مقدم الخدمة.</li></ul>
<p>صلاحية اعتماد المدرب <b>3 سنوات</b>.</p>
${keyA(['Annex 1 وPANS-TRG يضعان الإطار؛ Doc 10056 Vol I = كفاءات المتدرب؛ Vol II = كيف يُدرَّب المدربون ويُقيَّمون.', '§ 64.611: دورة معتمدة خلال سنة، لغة 5، طبية 3، 3 سنوات بالتأهيل، فحص خلال 12 شهراً، ترشيح؛ والصلاحية 3 سنوات.', '§ 64.613: المدرب مسؤول عن سلامة الحركة أثناء التدريب.', 'Part 171: تقرير بعد كل جلسة؛ تقييم سنوي للمدرب؛ لا تدريب مع الإرهاق.'])}
${src('المصدر: النشرة 1 (03-02).')}` },
        bank: [
          { id: 'a', q: 'Which document holds the 10 ATCO competencies you grade in your trainee?', o: ['Doc 4444', 'Doc 10056 Vol I', 'Annex 14', 'GACAR Part 171'], a: 1, why: 'Doc 10056 Vol I describes the ATCO competencies.' },
          { id: 'b', q: 'Doc 10056 Vol II describes:', o: ['Aerodrome design', 'How OJTIs are selected, trained, assessed, maintained and developed', 'Radio phraseology', 'Airspace classes'], a: 1, why: 'Vol II is the manual for OJTI training.' },
          { id: 'c', q: 'Under GACAR § 64.613, during training the OJTI is:', o: ['An observer only', 'Responsible for the safety of air traffic', 'Responsible only for the report', 'Not allowed to assess'], a: 1, why: 'The OJTI is responsible for traffic safety during training.' },
          { id: 'd', q: 'The OJTI endorsement under GACAR § 64.611 is valid for:', o: ['1 year', '2 years', '3 years', '5 years'], a: 2, why: 'Valid 3 years.' },
          { id: 'e', q: 'Which is a requirement to become an OJTI under § 64.611?', o: ['5 years in any job', '3 years with your rating and unit endorsement', 'English Level 3', 'No medical'], a: 1, why: 'Also ELP 5, Class 3 medical, a recent competency check and nomination.' },
          { id: 'f', q: 'GACAR Part 171 requires the OJTI to:', o: ['Write a report only at the end of OJT', 'Write a report after every training session', 'Never assess', 'Train even when fatigued'], a: 1, why: 'A report after every session; no training while fatigued.' },
        ],
      },
      {
        id: 'M1L3', title: 'The four roles and the nine OJTI competencies', min: 20,
        objectives: ['Describe the four OJTI roles', 'Name the nine OJTI competencies', 'Apply the ethics and integrity rules'],
        body: `
<h3>The four OJTI roles (Vol II 2.5)</h3>
${table(['Role', 'What you do'], [['Teacher / instructor', 'Explain, demonstrate, set the standard'], ['Coach', 'Ask questions, let the trainee find the answer, fade your support'], ['Mentor', 'Support the person: confidence, integration into the team, attitude to learning'], ['Assessor', 'Gather evidence, judge it against the competencies, report']])}
<p>ANSPs organise these roles differently: one OJTI may carry all four, or they may be shared between OJTIs, mentors and separate assessors. Find out which model your unit uses.</p>
<h3>The nine OJTI competencies (PANS-TRG Part IV; Vol II 2.6)</h3>
${table(['#', 'Competency', 'At the position'], [
  ['1', 'Situational awareness', 'Keep your own picture while instructing; watch the trainee\'s actions, hard-to-see inputs and signs of overload'],
  ['2', 'Safety and efficiency management', 'Safety before teaching; intervene in time at the lowest effective level; let a situation run only while recovery is assured'],
  ['3', 'Mentoring', 'Rapport, encouragement, empathy; help the trainee learn from bad sessions and reflect'],
  ['4', 'Teaching, instructing and coaching', 'Prepare and brief; set goals and standards; adapt technique to the trainee\'s stage; debrief'],
  ['5', 'Communication', 'Listen actively; speak clearly and calmly; explain complex situations; deliver difficult messages with tact'],
  ['6', 'Assessment', 'Timed, factual evidence; consistent grades; root causes; remedial actions; clear reports'],
  ['7', 'Collaboration', 'Work with other OJTIs, the training manager and the supervisor; refer when the trainee needs more help'],
  ['8', 'Self-assessment', 'Stay open to feedback; reflect after every session; keep self-control; follow a development plan'],
  ['9', 'Ethics and integrity', 'Respect and fairness; truthful answers; honest records; confidentiality; declare when not fit to instruct']])}
<h3>Ethics and integrity (competency 9)</h3>
<p>Treat every trainee fairly under the ANSP code of conduct. Keep trainee information confidential. Record only training actually given and report performance honestly. Answer truthfully, even "I don't know, I'll check". Declare when you are not fit to instruct.</p>
${key(['Four roles: teacher, coach, mentor, assessor.', 'Nine OJTI competencies — every exercise and assessment refers to them.', 'Ethics: fairness, confidentiality, honest records, truthful answers, declare unfitness.'])}
${src('Source: Handout 1 (03-02) and Programme Overview (03-01).')}`,
        ar: { title: 'الأدوار الأربعة وكفاءات المدرب التسع', objectives: ['وصف أدوار المدرب الأربعة', 'تسمية كفاءات مدرب OJTI التسع', 'تطبيق قواعد الأخلاق والنزاهة'],
          body: `
<h3>أدوار المدرب الأربعة (${en('Vol II 2.5')})</h3>
${table(['الدور', 'ما تفعله'], [['المعلم / المدرب', 'يشرح ويوضح عملياً ويحدد المعيار'], ['الموجّه (' + en('Coach') + ')', 'يسأل، ويترك المتدرب يجد الإجابة، ويقلل دعمه تدريجياً'], ['المرشد (' + en('Mentor') + ')', 'يدعم الشخص: الثقة، والاندماج في الفريق، والاتجاه نحو التعلم'], ['المقيّم', 'يجمع الأدلة، ويحكم عليها مقابل الكفاءات، ويكتب التقرير']])}
<p>تنظم جهات تقديم الخدمة هذه الأدوار بطرق مختلفة: قد يحملها مدرب واحد كلها، وقد تتوزع بين المدربين والمرشدين ومقيّمين مستقلين. اعرف النموذج الذي تتبعه وحدتك.</p>
<h3>كفاءات مدرب OJTI التسع (${en('PANS-TRG Part IV; Vol II 2.6')})</h3>
${table(['#', 'الكفاءة', 'عند الموقع'], [
  ['1', 'الوعي بالموقف', 'احتفظ بصورتك وأنت تدرّب؛ وراقب أفعال المتدرب والمدخلات التي يصعب رؤيتها وعلامات الإثقال'],
  ['2', 'إدارة السلامة والكفاءة', 'السلامة قبل التعليم؛ تدخّل في الوقت المناسب بأدنى مستوى فعّال؛ ولا تترك الموقف يستمر إلا ما دام التصحيح مضموناً'],
  ['3', 'الإرشاد', 'العلاقة الطيبة، والتشجيع، والتعاطف؛ ومساعدة المتدرب على التعلم من الجلسات السيئة والتأمل'],
  ['4', 'التعليم والتدريب والتوجيه', 'التحضير والإحاطة؛ وتحديد الأهداف والمعايير؛ وتكييف الأسلوب مع مرحلة المتدرب؛ والمناقشة'],
  ['5', 'الاتصال', 'الاستماع الفعّال؛ والحديث بوضوح وهدوء؛ وشرح المواقف المعقدة؛ وإيصال الرسائل الصعبة بلباقة'],
  ['6', 'التقييم', 'أدلة واقعية مؤقتة؛ ودرجات ثابتة؛ وأسباب جذرية؛ وإجراءات علاجية؛ وتقارير واضحة'],
  ['7', 'التعاون', 'العمل مع المدربين الآخرين ومدير التدريب والمشرف؛ والإحالة عندما يحتاج المتدرب مساعدة أكبر'],
  ['8', 'التقييم الذاتي', 'الانفتاح على الملاحظات؛ والتأمل بعد كل جلسة؛ وضبط النفس؛ واتباع خطة تطوير'],
  ['9', 'الأخلاق والنزاهة', 'الاحترام والعدل؛ والإجابات الصادقة؛ والسجلات الأمينة؛ والسرية؛ والإفصاح عند عدم اللياقة للتدريب']])}
<h3>الأخلاق والنزاهة (الكفاءة 9)</h3>
<p>عامل كل متدرب بعدل وفق مدونة سلوك مقدم الخدمة. حافظ على سرية معلومات المتدرب. سجّل فقط التدريب الذي قُدِّم فعلاً، وأبلغ عن الأداء بأمانة. أجب بصدق، حتى لو كانت الإجابة «لا أعرف، سأتحقق». وأفصح عندما لا تكون لائقاً للتدريب.</p>
${keyA(['أربعة أدوار: معلم، موجّه، مرشد، مقيّم.', 'تسع كفاءات للمدرب — كل تمرين وتقييم يرجع إليها.', 'الأخلاق: العدل، والسرية، والسجلات الأمينة، والصدق، والإفصاح عن عدم اللياقة.'])}
${src('المصدر: النشرة 1 (03-02) ونظرة عامة على البرنامج (03-01).')}` },
        bank: [
          { id: 'a', q: 'Which OJTI role asks questions, lets the trainee find the answer and fades support?', o: ['Assessor', 'Coach', 'Mentor', 'Teacher'], a: 1, why: 'The coach role.' },
          { id: 'b', q: 'Which role supports the person — confidence, integration into the team, attitude to learning?', o: ['Mentor', 'Assessor', 'Teacher', 'Supervisor'], a: 0, why: 'The mentor role.' },
          { id: 'c', q: 'How many OJTI competencies does the ICAO framework (PANS-TRG Part IV) contain?', o: ['Five', 'Seven', 'Nine', 'Ten'], a: 2, why: 'Nine OJTI competencies; the ATCO framework has ten.' },
          { id: 'd', q: '"Intervene in time at the lowest effective level" belongs to which OJTI competency?', o: ['Mentoring', 'Safety and efficiency management', 'Collaboration', 'Self-assessment'], a: 1, why: 'Competency 2, safety and efficiency management.' },
          { id: 'e', q: '"Work with other OJTIs, the training manager and the supervisor; refer when needed" is competency:', o: ['4 Teaching', '6 Assessment', '7 Collaboration', '9 Ethics'], a: 2, why: 'Competency 7, collaboration.' },
          { id: 'f', q: 'A trainee asks a question you cannot answer. Ethics and integrity require you to:', o: ['Guess confidently', 'Say "I don\'t know, I\'ll check"', 'Change the subject', 'Tell the trainee to look it up alone'], a: 1, why: 'Answer truthfully — competency 9.' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'Competency-based training', ar: 'التدريب القائم على الكفاءة', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'From hours to evidence', min: 20,
        objectives: ['Distinguish task-based from competency-based training', 'Name the five CBTA components', 'Link observed behaviours to the 10 ATCO competencies'],
        body: `
<p><b>A trainee is ready when the evidence shows the standard, not when the hours run out.</b></p>
${table(['', 'Task-based', 'Competency-based'], [['Progress measured by', 'Hours, sessions, tasks completed', 'Evidence of behaviours against a standard'], ['Assessment', 'Often at the end, by impression', 'Continuous, against observable behaviours'], ['The trainee knows', 'What to do', 'What good looks like and how far they are from it']])}
${fig('2.1', 'The five CBTA components and the evidence chain.', F_CBTA)}
<p>Each component is built from the one before it, so assessment always points back to the competency model (Vol II 3.2).</p>
<h3>The 10 ATCO competencies (Doc 10056 Vol I)</h3>
${table(['Competency', 'You see it when the trainee…'], [
  ['Situational awareness', 'Knows where every aircraft is and will be; anticipates'], ['Traffic and capacity management', 'Sequences and plans the flow; keeps it efficient'],
  ['Separation and conflict resolution', 'Detects and resolves conflicts in time, with margin'], ['Communication', 'Uses correct phraseology; checks read-backs; is understood'],
  ['Coordination', 'Agrees with adjacent units and positions in time'], ['Management of non-routine situations', 'Handles emergencies and unusual events correctly'],
  ['Problem solving and decision making', 'Chooses a workable plan and commits to it'], ['Self-management and continuous development', 'Manages own performance; seeks and uses feedback'],
  ['Workload management', 'Prioritises; asks for help or a split before overload'], ['Teamwork', 'Works with the supervisor, colleagues and other units']])}
${key(['Progress = evidence against a standard, not hours.', 'Five components: specification → adapted competency model → assessment plan → training plan → materials.', 'You observe the 10 ATCO competencies in the trainee; you are assessed on the 9 OJTI competencies.'])}
${src('Source: Handout 2 (03-03); Doc 10056 Vol I and Vol II 3.2.')}`,
        ar: { title: 'من الساعات إلى الأدلة', objectives: ['التمييز بين التدريب القائم على المهام والقائم على الكفاءة', 'تسمية مكونات CBTA الخمسة', 'ربط السلوكيات الملاحظة بكفاءات المراقب العشر'],
          body: `
<p><b>المتدرب جاهز حين تُظهر الأدلة بلوغه المعيار، لا حين تنتهي الساعات.</b></p>
${table(['', 'القائم على المهام', 'القائم على الكفاءة'], [['يُقاس التقدم بـ', 'الساعات وعدد الجلسات والمهام المنجزة', 'أدلة على السلوكيات مقابل معيار'], ['التقييم', 'غالباً في النهاية، بالانطباع', 'مستمر، مقابل سلوكيات ملاحظة'], ['يعرف المتدرب', 'ماذا يفعل', 'كيف يبدو الأداء الجيد، وكم يبعد عنه']])}
${figA('2.1', 'مكونات CBTA الخمسة وسلسلة الأدلة.', F_CBTA)}
<p>كل مكوّن يُبنى من الذي قبله، لذلك يرجع التقييم دائماً إلى نموذج الكفاءة (${en('Vol II 3.2')}): مواصفات التدريب ← نموذج الكفاءة المعدَّل ← خطة التقييم ← خطة التدريب ← المواد التدريبية.</p>
<h3>كفاءات المراقب العشر (${en('Doc 10056 Vol I')})</h3>
${table(['الكفاءة', 'تراها عندما المتدرب…'], [
  ['الوعي بالموقف', 'يعرف أين كل طائرة وأين ستكون؛ ويتوقع'], ['إدارة الحركة والسعة', 'يرتب الحركة ويخطط تدفقها؛ ويحافظ على كفاءتها'],
  ['الفصل وحل التعارض', 'يكتشف التعارض ويحله في الوقت المناسب ومع هامش'], ['الاتصال', 'يستخدم العبارات الصحيحة؛ ويتحقق من الإعادة؛ ويُفهم كلامه'],
  ['التنسيق', 'يتفق مع الوحدات والمواقع المجاورة في الوقت المناسب'], ['إدارة المواقف غير الاعتيادية', 'يتعامل مع الطوارئ والأحداث غير المعتادة بشكل صحيح'],
  ['حل المشكلات واتخاذ القرار', 'يختار خطة عملية ويلتزم بها'], ['إدارة الذات والتطوير المستمر', 'يدير أداءه؛ ويطلب الملاحظات ويستفيد منها'],
  ['إدارة عبء العمل', 'يرتب الأولويات؛ ويطلب المساعدة أو التقسيم قبل الإثقال'], ['العمل الجماعي', 'يعمل مع المشرف والزملاء والوحدات الأخرى']])}
${keyA(['التقدم = أدلة مقابل معيار، لا ساعات.', 'خمسة مكونات: المواصفات ← نموذج الكفاءة المعدَّل ← خطة التقييم ← خطة التدريب ← المواد.', 'تلاحظ كفاءات المراقب العشر في المتدرب؛ وتُقيَّم أنت على كفاءات المدرب التسع.'])}
${src('المصدر: النشرة 2 (03-03).')}` },
        bank: [
          { id: 'a', q: 'In competency-based training, progress is measured by:', o: ['Hours on position', 'Number of sessions', 'Evidence of behaviours against a standard', 'The trainee\'s opinion'], a: 2, why: 'Evidence, not hours.' },
          { id: 'b', q: 'Which is the second CBTA component, from which assessment and training are built?', o: ['Training materials', 'Adapted competency model', 'Training plan', 'Course certificate'], a: 1, why: 'Specification → adapted competency model → assessment plan → training plan → materials.' },
          { id: 'c', q: '"Prioritises; asks for help or a split before overload" is the ATCO competency:', o: ['Teamwork', 'Workload management', 'Coordination', 'Communication'], a: 1, why: 'Workload management.' },
          { id: 'd', q: '"Agrees with adjacent units and positions in time" is:', o: ['Coordination', 'Situational awareness', 'Problem solving', 'Self-management'], a: 0, why: 'Coordination.' },
          { id: 'e', q: 'In task-based training, assessment is often:', o: ['Continuous against observable behaviours', 'At the end, by impression', 'Done by the trainee', 'Not done'], a: 1, why: 'That is the weakness CBTA corrects.' },
          { id: 'f', q: 'How many ATCO competencies are in Doc 10056 Vol I?', o: ['Seven', 'Nine', 'Ten', 'Twelve'], a: 2, why: 'Ten ATCO competencies (and nine OJTI competencies).' },
        ],
      },
      {
        id: 'M2L2', title: 'Evidence, objectives and formative assessment', min: 20,
        objectives: ['Write timed evidence in four parts', 'Write objectives at the apply level or above (Bloom)', 'Tell formative from summative assessment'],
        body: `
<h3>Writing evidence: four parts</h3>
<p><b>Time + what happened (words or actions, not opinion) + effect + competency.</b></p>
<ul><li>Weak: "Poor communication."</li><li>Strong: "10:15 SVA315 read back 9000 feet instead of 10000 feet; trainee did not correct it; OJTI Level 2 prompt. Communication, negative."</li></ul>
<p>A grade is only as good as the timed evidence beneath it.</p>
<h3>Objectives at the right level: Bloom</h3>
<p>Remember → understand → apply → analyse → evaluate → create. An OJT objective is almost always at the <b>apply level or above</b>: the trainee does something at the position, under stated conditions, to a stated standard.</p>
<h3>Formative versus summative</h3>
${table(['', 'Formative', 'Summative'], [['Purpose', 'For learning: where you are, what next', 'Of learning: is the standard met?'], ['Result', 'No pass or fail', 'A decision'], ['In this course', 'Days 4–7', 'Days 8–9']])}
<p>Black and Wiliam's review (1998) found that good formative assessment raises achievement more than most other teaching changes.</p>
<h3>Your tools</h3>
<ul><li><b>OJTI competency model</b> — 9 competencies, 44 observable behaviours; you are assessed against it.</li><li><b>Evidence guide</b> — a word picture of each behaviour at the standard; use it to decide 2 versus 3.</li><li><b>Competency checklist (Form 9)</b> — timed evidence and a grade for each competency observed.</li></ul>
${key(['Evidence = time + what happened + effect + competency.', 'OJT objectives sit at "apply" or above.', 'Formative = for learning, no pass/fail; summative = decision.', 'Model (9 competencies, 44 OBs), evidence guide, Form 9.'])}
${src('Source: Handout 2 (03-03).')}`,
        ar: { title: 'الأدلة والأهداف والتقييم التكويني', objectives: ['كتابة دليل مؤقت من أربعة أجزاء', 'كتابة أهداف في مستوى التطبيق أو أعلى (بلوم)', 'التمييز بين التقييم التكويني والختامي'],
          body: `
<h3>كتابة الدليل: أربعة أجزاء</h3>
<p><b>الوقت + ما حدث (كلمات أو أفعال لا رأي) + الأثر + الكفاءة.</b></p>
<ul><li>ضعيف: «اتصال ضعيف».</li><li>قوي: <span class="en">"10:15 SVA315 read back 9000 feet instead of 10000 feet; trainee did not correct it; OJTI Level 2 prompt. Communication, negative."</span></li></ul>
<p>الدرجة لا تكون أفضل من الدليل المؤقت الذي تقوم عليه.</p>
<h3>الأهداف في المستوى الصحيح: تصنيف بلوم</h3>
<p>التذكر ← الفهم ← التطبيق ← التحليل ← التقويم ← الإبداع. وهدف التدريب على رأس العمل يكون غالباً في <b>مستوى التطبيق أو أعلى</b>: يفعل المتدرب شيئاً عند الموقع، في ظروف محددة، وفق معيار محدد.</p>
<h3>التكويني والختامي</h3>
${table(['', 'التكويني', 'الختامي'], [['الغرض', 'للتعلم: أين أنت وما التالي', 'عن التعلم: هل بلغ المعيار؟'], ['النتيجة', 'لا نجاح ولا رسوب', 'قرار'], ['في هذه الدورة', 'الأيام 4–7', 'اليومان 8–9']])}
<p>وجدت مراجعة بلاك وويليام (1998) أن التقييم التكويني الجيد يرفع التحصيل أكثر من معظم التغييرات التعليمية الأخرى.</p>
<h3>أدواتك</h3>
<ul><li><b>نموذج كفاءة المدرب</b>: 9 كفاءات و44 سلوكاً ملاحظاً؛ وتُقيَّم أنت عليه.</li><li><b>دليل الأدلة</b>: وصف لفظي لكل سلوك عند المعيار؛ استخدمه للتمييز بين 2 و3.</li><li><b>قائمة الكفاءات (النموذج 9)</b>: أدلة مؤقتة ودرجة لكل كفاءة لوحظت.</li></ul>
${keyA(['الدليل = الوقت + ما حدث + الأثر + الكفاءة.', 'أهداف التدريب في مستوى «التطبيق» أو أعلى.', 'التكويني = للتعلم بلا نجاح أو رسوب؛ الختامي = قرار.', 'النموذج (9 كفاءات، 44 سلوكاً)، ودليل الأدلة، والنموذج 9.'])}
${src('المصدر: النشرة 2 (03-03).')}` },
        bank: [
          { id: 'a', q: 'Good written evidence has four parts. Which list is correct?', o: ['Name, rank, date, grade', 'Time, what happened, effect, competency', 'Opinion, feeling, advice, grade', 'Traffic, weather, runway, wind'], a: 1, why: 'Time + what happened + effect + competency.' },
          { id: 'b', q: 'Which is strong evidence?', o: ['"Poor communication."', '"Lazy today."', '"10:15 SVA315 read back 9000 ft instead of 10000 ft; not corrected; Level 2 prompt. Communication, negative."', '"Needs to focus."'], a: 2, why: 'Timed, factual, with effect and competency.' },
          { id: 'c', q: 'An OJT session objective is almost always at which Bloom level?', o: ['Remember', 'Understand', 'Apply or above', 'None'], a: 2, why: 'The trainee does something at the position.' },
          { id: 'd', q: 'Formative assessment:', o: ['Decides pass or fail', 'Is for learning and carries no pass or fail', 'Is done only at the end', 'Is not used in CBTA'], a: 1, why: 'Formative is for learning; summative decides.' },
          { id: 'e', q: 'Which tool helps you decide between a grade 2 and a grade 3?', o: ['The evidence guide', 'The roster', 'The ATIS', 'The flight plan'], a: 0, why: 'The evidence guide gives a word picture at the standard.' },
          { id: 'f', q: 'The OJTI competency model contains:', o: ['10 competencies, 30 OBs', '9 competencies, 44 observable behaviours', '5 competencies', '12 competencies'], a: 1, why: '9 competencies and 44 observable behaviours.' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'How adults learn, and what gets in the way', ar: 'كيف يتعلم الكبار وما يعيق ذلك', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Adult learning and the stages of skill', min: 20,
        objectives: ['Apply Knowles\' six principles at the position', 'Describe the Fitts and Posner and Dreyfus stages', 'Explain why experts find it hard to explain what they do'],
        body: `
<h3>Knowles' six principles (andragogy)</h3>
${table(['Principle', 'What it means', 'At the position'], [
  ['Need to know', 'Adults want to know why before they learn', 'Explain why a technique matters, not only how'],
  ['Self-concept', 'Adults want to direct their own learning', 'Let the trainee set part of the objective and lead the debrief'],
  ['Experience', 'Prior experience is a resource and a filter', 'Build on what the trainee does well; uncover old habits'],
  ['Readiness', 'Adults learn what helps them now', 'Link each point to the next session or phase'],
  ['Problem-centred', 'Adults learn through real problems', 'Teach through traffic situations, not lectures'],
  ['Internal motivation', 'Pride, competence and growth drive adults', 'Recognise progress specifically; protect self-esteem']])}
<h3>Stages of skill</h3>
${fig('3.1', 'Fitts and Posner: three stages.', F_FITTS)}
<p><b>Dreyfus (1980)</b>: novice (follows rules) → advanced beginner (recognises situations) → competent (plans, feels responsible) → proficient (sees the whole picture) → expert (intuitive). Most trainees reach <b>competent</b> at validation. You are probably proficient or expert — which is why you may find it hard to explain what you do "without thinking".</p>
<h3>A myth to drop: learning styles</h3>
<p>There is no good evidence that teaching to a "visual" or "auditory" learning style improves learning (Pashler and colleagues, 2008). Match the method to the content and the stage, not to a style label.</p>
${key(['Knowles: need to know, self-concept, experience, readiness, problem-centred, internal motivation.', 'Cognitive → associative → autonomous.', 'Dreyfus: trainees reach "competent" at validation; experts work intuitively.', 'Learning styles are a myth: match method to content and stage.'])}
${src('Source: Handouts 1 and 3 (03-02, 03-04).')}`,
        ar: { title: 'تعلّم الكبار ومراحل اكتساب المهارة', objectives: ['تطبيق مبادئ نولز الستة عند الموقع', 'وصف مراحل فيتس وبوزنر ودريفوس', 'شرح لماذا يصعب على الخبير شرح ما يفعله'],
          body: `
<h3>مبادئ نولز الستة (تعليم الكبار)</h3>
${table(['المبدأ', 'معناه', 'عند الموقع'], [
  ['الحاجة إلى المعرفة', 'الكبار يريدون معرفة السبب قبل التعلم', 'اشرح لماذا تهم التقنية، لا كيف فقط'],
  ['مفهوم الذات', 'الكبار يريدون توجيه تعلمهم', 'دع المتدرب يحدد جزءاً من الهدف ويقود المناقشة'],
  ['الخبرة', 'الخبرة السابقة مورد ومصفاة', 'ابنِ على ما يجيده المتدرب؛ واكشف العادات القديمة'],
  ['الاستعداد', 'الكبار يتعلمون ما يفيدهم الآن', 'اربط كل نقطة بالجلسة أو المرحلة التالية'],
  ['التمركز حول المشكلة', 'الكبار يتعلمون من مشكلات حقيقية', 'علّم من خلال مواقف الحركة لا المحاضرات'],
  ['الدافع الداخلي', 'الاعتزاز والكفاءة والنمو تحرك الكبار', 'اعترف بالتقدم بشكل محدد؛ واحمِ تقدير الذات']])}
<h3>مراحل المهارة</h3>
${figA('3.1', 'فيتس وبوزنر: ثلاث مراحل.', F_FITTS)}
<p><b>دريفوس (1980)</b>: مبتدئ (يتبع القواعد) ← مبتدئ متقدم (يتعرف على المواقف) ← كفء (يخطط ويشعر بالمسؤولية) ← بارع (يرى الصورة كاملة) ← خبير (حدسي). يصل معظم المتدربين إلى مستوى <b>الكفء</b> عند الاعتماد. وأنت غالباً بارع أو خبير — ولهذا قد يصعب عليك شرح ما تفعله «دون تفكير».</p>
<h3>خرافة يجب تركها: أنماط التعلم</h3>
<p>لا يوجد دليل جيد على أن التدريس وفق نمط «بصري» أو «سمعي» يحسّن التعلم (باشلر وزملاؤه، 2008). طابق الطريقة مع المحتوى والمرحلة، لا مع تسمية نمط.</p>
${keyA(['نولز: الحاجة إلى المعرفة، مفهوم الذات، الخبرة، الاستعداد، التمركز حول المشكلة، الدافع الداخلي.', 'معرفية ← ترابطية ← تلقائية.', 'دريفوس: يصل المتدرب إلى «الكفء» عند الاعتماد؛ والخبير يعمل بالحدس.', 'أنماط التعلم خرافة: طابق الطريقة مع المحتوى والمرحلة.'])}
${src('المصدر: النشرتان 1 و3 (03-02، 03-04).')}` },
        bank: [
          { id: 'a', q: 'Which Knowles principle says adults want to know why before they learn?', o: ['Readiness', 'Need to know', 'Experience', 'Self-concept'], a: 1, why: 'Need to know: explain why, not only how.' },
          { id: 'b', q: 'Letting the trainee set part of the objective and lead the debrief applies which principle?', o: ['Self-concept', 'Readiness', 'Problem-centred', 'Need to know'], a: 0, why: 'Adults want to direct their own learning.' },
          { id: 'c', q: 'A trainee whose routine work is automatic, leaving attention free for planning, is at which stage?', o: ['Cognitive', 'Associative', 'Autonomous', 'Novice'], a: 2, why: 'Autonomous stage.' },
          { id: 'd', q: 'At validation, most trainees reach which Dreyfus level?', o: ['Novice', 'Competent', 'Proficient', 'Expert'], a: 1, why: 'Competent: plans and feels responsible.' },
          { id: 'e', q: 'Why may an expert OJTI find it hard to explain a technique?', o: ['Experts do not plan', 'Experts work intuitively, "without thinking"', 'Experts never instruct', 'Experts dislike trainees'], a: 1, why: 'Expert performance is intuitive.' },
          { id: 'f', q: 'What does the evidence say about teaching to "visual" or "auditory" learning styles?', o: ['It greatly improves learning', 'There is no good evidence it improves learning', 'It is required by ICAO', 'It works only for adults'], a: 1, why: 'Pashler et al. (2008): match method to content and stage.' },
        ],
      },
      {
        id: 'M3L2', title: 'Scaffold, then fade', min: 15,
        objectives: ['Explain the zone of proximal development and scaffolding', 'Match your style to the trainee\'s readiness', 'Know when to go back a style'],
        body: `
<p><b>Give as much support as the trainee needs today, and a little less tomorrow.</b></p>
<h3>Zone of proximal development</h3>
<p>Vygotsky's zone of proximal development is the gap between what the trainee can do alone and what they can do with help. Teaching works best inside that zone. <b>Scaffolding</b> (Wood, Bruner and Ross, 1976) is the temporary support you give there: hints, questions, a reduced traffic load, a non-verbal cue. As the trainee grows, remove it.</p>
<h3>Situational leadership</h3>
${fig('3.2', 'Hersey and Blanchard: four styles matched to readiness.', F_SITLEAD)}
${table(['Trainee', 'Your style', 'At the position'], [['New to the task, unsure', 'Telling (teach)', 'Demonstrate, give clear instructions'], ['Some skill, keen', 'Selling (coach)', 'Explain why, ask questions, let them try'], ['Able, but lacks confidence', 'Participating (support)', 'Encourage, share decisions'], ['Able and confident', 'Delegating (monitor)', 'Stay quiet, watch, debrief']])}
<p><b>Go back a style whenever something is new</b>: a new procedure, sector or system (OB 4.4).</p>
<h3>Motivation (Deci and Ryan)</h3>
<p>Adults are most motivated when they feel <b>competent</b>, have some <b>autonomy</b> and feel they <b>belong</b>. Over-control at the position removes the first two.</p>
${key(['Teach inside the zone of proximal development.', 'Scaffold (hints, questions, less traffic, cues), then fade.', 'Telling → selling → participating → delegating; go back a style when something is new.', 'Competence, autonomy, belonging — over-control kills motivation.'])}
${src('Source: Handout 3 (03-04).')}`,
        ar: { title: 'ادعم ثم اسحب الدعم تدريجياً', objectives: ['شرح منطقة النمو القريبة والدعامات', 'مطابقة أسلوبك مع جاهزية المتدرب', 'معرفة متى تعود إلى أسلوب سابق'],
          body: `
<p><b>أعطِ المتدرب اليوم الدعم الذي يحتاجه، وأقل منه قليلاً غداً.</b></p>
<h3>منطقة النمو القريبة</h3>
<p>منطقة النمو القريبة عند فيغوتسكي هي الفجوة بين ما يستطيع المتدرب فعله وحده وما يستطيعه بالمساعدة. والتعليم ينجح أكثر داخل هذه المنطقة. و<b>الدعامات (${en('scaffolding')})</b> (وود وبرونر وروس، 1976) هي الدعم المؤقت الذي تقدمه فيها: تلميحات، وأسئلة، وتخفيف الحركة، وإشارة غير لفظية. ومع نمو المتدرب تُزال.</p>
<h3>القيادة الموقفية</h3>
${figA('3.2', 'هيرسي وبلانشارد: أربعة أساليب حسب الجاهزية.', F_SITLEAD)}
${table(['المتدرب', 'أسلوبك', 'عند الموقع'], [['جديد على المهمة وغير واثق', 'الإخبار (تعليم)', 'وضّح عملياً وأعطِ تعليمات واضحة'], ['لديه بعض المهارة ومتحمس', 'الإقناع (توجيه)', 'اشرح السبب واسأل ودعه يحاول'], ['قادر لكن تنقصه الثقة', 'المشاركة (دعم)', 'شجّع وشارك القرارات'], ['قادر وواثق', 'التفويض (مراقبة)', 'اصمت وراقب وناقش بعد الجلسة']])}
<p><b>ارجع إلى أسلوب سابق كلما كان هناك شيء جديد</b>: إجراء أو قطاع أو نظام جديد (${en('OB 4.4')}).</p>
<h3>الدافعية (ديسي وراين)</h3>
<p>يكون الكبار أكثر دافعية حين يشعرون <b>بالكفاءة</b>، ولديهم بعض <b>الاستقلالية</b>، ويشعرون <b>بالانتماء</b>. والإفراط في السيطرة عند الموقع يسلب الأوليين.</p>
${keyA(['علّم داخل منطقة النمو القريبة.', 'قدّم الدعامات (تلميحات، أسئلة، حركة أقل، إشارات) ثم اسحبها.', 'إخبار ← إقناع ← مشاركة ← تفويض؛ وارجع خطوة عند الجديد.', 'الكفاءة والاستقلالية والانتماء — والسيطرة الزائدة تقتل الدافعية.'])}
${src('المصدر: النشرة 3 (03-04).')}` },
        bank: [
          { id: 'a', q: 'The zone of proximal development is:', o: ['The airspace near the aerodrome', 'The gap between what the trainee can do alone and with help', 'The OJTI\'s comfort zone', 'The debrief room'], a: 1, why: 'Vygotsky: teaching works best inside that gap.' },
          { id: 'b', q: 'Scaffolding means:', o: ['Permanent support', 'Temporary support you remove as the trainee grows', 'Taking over the position', 'Giving no help'], a: 1, why: 'Hints, questions, reduced traffic, cues — then fade.' },
          { id: 'c', q: 'A trainee is able but lacks confidence. The matching style is:', o: ['Telling', 'Selling', 'Participating (support)', 'Delegating'], a: 2, why: 'Encourage and share decisions.' },
          { id: 'd', q: 'A trainee is able and confident. The matching style is:', o: ['Telling', 'Delegating (monitor)', 'Selling', 'Participating'], a: 1, why: 'Stay quiet, watch, debrief.' },
          { id: 'e', q: 'A competent trainee meets a new procedure for the first time. You should:', o: ['Keep delegating', 'Go back a style', 'Take over', 'Ignore it'], a: 1, why: 'Go back a style whenever something is new (OB 4.4).' },
          { id: 'f', q: 'According to Deci and Ryan, over-control at the position removes:', o: ['Belonging only', 'The feeling of competence and autonomy', 'Nothing', 'The need for a debrief'], a: 1, why: 'Motivation needs competence, autonomy and belonging.' },
        ],
      },
      {
        id: 'M3L3', title: 'Cognitive load, stress and trainee profiles', min: 20,
        objectives: ['Recognise cognitive overload and stress', 'Tell a slowdown, a plateau and regression apart', 'Adapt your approach to four trainee profiles'],
        body: `
<h3>Cognitive load</h3>
<p>Working memory is small: about seven items (Miller, 1956), or about four chunks (Cowan, 2001). Sweller's cognitive load theory separates three loads:</p>
<ul><li><b>Intrinsic</b> — the difficulty of the traffic itself.</li><li><b>Extraneous</b> — load you add: talking while the trainee is busy, unclear explanations.</li><li><b>Germane</b> — the useful effort of building understanding.</li></ul>
<p><b>At a busy moment, every word from you is extraneous load.</b> Talk at quiet moments; at busy ones use a short prompt or an agreed cue.</p>
<h3>Stress and self-efficacy</h3>
<p>Yerkes–Dodson: some arousal sharpens performance, too much destroys it, and the more complex the task, the earlier it tips. Signs of overload: speech speeds up or stops, the trainee transmits over pilots, stops updating strips, fixates on one aircraft, misses read-backs (OB 1.4).</p>
<p>Self-efficacy (Bandura) grows from mastery experiences (the strongest), seeing others succeed, credible encouragement and a calm physical state. Plan sessions where the trainee can succeed at something specific.</p>
<h3>Slowdown, plateau, regression (Vol II 2.4.6)</h3>
<ul><li><b>Slowdown</b> — normal when traffic or complexity rises.</li><li><b>Plateau</b> — a longer stall, often before a jump.</li><li><b>Regression</b> — a drop below an earlier level, often after leave, illness, a bad event or a change of OJTI.</li></ul>
<p>What helps: a period of leave, a quieter sector for a time, a confidence-building OJTI. Keep supporting, record the facts, look for causes.</p>
<h3>Four trainee profiles</h3>
${table(['Profile', 'Pattern', 'What helps'], [['Noura, anxious', 'Hesitates, apologises, freezes under load', 'Agreed non-verbal cue, calm voice, praise for specific successes'], ['Sultan, over-confident', 'Tight margins, shortcuts, "I know"', 'Firm safety limits, evidence not opinion, questions that let him find the error'], ['Abdullah, slow', 'Correct but late; falls behind as traffic grows', 'Match traffic to the phase; teach the planning step, not the answer'], ['Reem, silent', 'Plans in her head; says "OK"', 'Open questions at quiet moments; ask her to describe the plan']])}
${key(['At busy moments your words are extraneous load — use a short prompt or cue.', 'Overload signs: speech speeds up or stops, transmits over pilots, stops strips, fixates, misses read-backs.', 'Slowdown is normal, plateau precedes a jump, regression has a cause — keep supporting.', 'Adapt to the anxious, over-confident, slow and silent trainee.'])}
${src('Source: Handout 3 (03-04); Doc 10056 Vol II 2.4.6.')}`,
        ar: { title: 'العبء الذهني والضغط وأنماط المتدربين', objectives: ['التعرف على الإثقال الذهني والضغط', 'التمييز بين التباطؤ والثبات والتراجع', 'تكييف أسلوبك مع أربعة أنماط من المتدربين'],
          body: `
<h3>العبء الذهني</h3>
<p>الذاكرة العاملة صغيرة: نحو سبعة عناصر (ميلر، 1956)، أو نحو أربع وحدات (كوان، 2001). وتفرّق نظرية العبء الذهني لسويلر بين ثلاثة أعباء:</p>
<ul><li><b>الجوهري</b>: صعوبة الحركة نفسها.</li><li><b>الدخيل</b>: عبء تضيفه أنت — الكلام والمتدرب مشغول، أو الشرح غير الواضح.</li><li><b>المفيد</b>: الجهد النافع لبناء الفهم.</li></ul>
<p><b>في اللحظة المزدحمة كل كلمة منك عبء دخيل.</b> تكلم في لحظات الهدوء، واستخدم في الازدحام تنبيهاً قصيراً أو إشارة متفقاً عليها.</p>
<h3>الضغط والكفاءة الذاتية</h3>
<p>منحنى يركس–دودسون: قليل من الاستثارة يحسّن الأداء، وكثيرها يدمره، وكلما زاد تعقيد المهمة انقلب مبكراً. علامات الإثقال: يتسارع الكلام أو يتوقف، ويُرسل المتدرب فوق الطيارين، ويتوقف عن تحديث الأشرطة، ويتركز على طائرة واحدة، وتفوته الإعادة (${en('OB 1.4')}).</p>
<p>الكفاءة الذاتية (باندورا) تنمو من تجارب الإتقان (أقواها)، ورؤية الآخرين ينجحون، والتشجيع الصادق، والهدوء الجسدي. خطط لجلسات ينجح فيها المتدرب في شيء محدد.</p>
<h3>التباطؤ والثبات والتراجع (${en('Vol II 2.4.6')})</h3>
<ul><li><b>التباطؤ</b>: طبيعي عند زيادة الحركة أو التعقيد.</li><li><b>الثبات</b>: توقف أطول، يسبق غالباً قفزة.</li><li><b>التراجع</b>: هبوط تحت مستوى سابق، غالباً بعد إجازة أو مرض أو حدث سيئ أو تغيير المدرب.</li></ul>
<p>ما يساعد: فترة إجازة، أو قطاع أهدأ لفترة، أو مدرب يبني الثقة. استمر في الدعم، وسجّل الحقائق، وابحث عن الأسباب.</p>
<h3>أربعة أنماط من المتدربين</h3>
${table(['النمط', 'السلوك', 'ما يساعد'], [['نورة، قلقة', 'تتردد وتعتذر وتتجمد تحت الضغط', 'إشارة غير لفظية متفق عليها، وصوت هادئ، ومدح لنجاحات محددة'], ['سلطان، مفرط الثقة', 'هوامش ضيقة، واختصارات، و«أعرف»', 'حدود سلامة حازمة، وأدلة لا آراء، وأسئلة تجعله يكتشف الخطأ'], ['عبدالله، بطيء', 'صحيح لكن متأخر؛ يتخلف مع زيادة الحركة', 'طابق الحركة مع المرحلة؛ وعلّم خطوة التخطيط لا الإجابة'], ['ريم، صامتة', 'تخطط في ذهنها؛ وتقول «OK»', 'أسئلة مفتوحة في الهدوء؛ واطلب منها وصف خطتها']])}
${keyA(['في الازدحام كلامك عبء دخيل — استخدم تنبيهاً قصيراً أو إشارة.', 'علامات الإثقال: تسارع الكلام أو توقفه، والإرسال فوق الطيارين، وترك الأشرطة، والتركيز على طائرة، وتفويت الإعادة.', 'التباطؤ طبيعي، والثبات يسبق قفزة، والتراجع له سبب — استمر في الدعم.', 'تكيّف مع القلق ومفرط الثقة والبطيء والصامت.'])}
${src('المصدر: النشرة 3 (03-04).')}` },
        bank: [
          { id: 'a', q: 'Talking to the trainee during a busy moment adds which kind of load?', o: ['Intrinsic', 'Extraneous', 'Germane', 'No load'], a: 1, why: 'At busy moments every word from you is extraneous load.' },
          { id: 'b', q: 'Which is a sign of overload?', o: ['Calm, planned speech', 'The trainee transmits over pilots and stops updating strips', 'Asking for a split early', 'Correcting every read-back'], a: 1, why: 'OB 1.4 signs of overload.' },
          { id: 'c', q: 'The strongest source of self-efficacy (Bandura) is:', o: ['Being told you are good', 'Mastery experiences', 'Watching television', 'Long lectures'], a: 1, why: 'Succeeding at something specific.' },
          { id: 'd', q: 'A trainee drops below an earlier level after sick leave. This is:', o: ['A slowdown', 'A plateau', 'Regression', 'Normal autonomy'], a: 2, why: 'Regression, often after leave, illness, a bad event or a change of OJTI.' },
          { id: 'e', q: 'For an over-confident trainee with tight margins ("Sultan"), what helps?', o: ['More praise', 'Firm safety limits, evidence not opinion, questions that let him find the error', 'Leaving him alone', 'Taking over every time'], a: 1, why: 'Profile table, Handout 3.' },
          { id: 'f', q: 'For a silent trainee who plans in her head ("Reem"), what helps?', o: ['Talking during busy moments', 'Open questions at quiet moments; ask her to describe the plan', 'Ignoring it', 'Only closed questions'], a: 1, why: 'Make the plan visible at quiet moments.' },
        ],
      },
    ],
  },
];
