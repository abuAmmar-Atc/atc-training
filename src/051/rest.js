// 051 Foundation — modules 7–9: equipment and systems, professional environment, abnormal and emergency situations.
// Sources: ICAO Annex 2, Annex 10 Vol II, Annex 11, Annex 19, Doc 4444 (PANS-ATM), Doc 9432, Doc 9859.
import { fig, figA, key, keyA, en, table, src, flow, SKY, OK, OR } from '../lib/kit.js';
import { FIG } from '../b051-content.js';

const F_EMERG = flow(['INCERFA|uncertainty', 'ALERFA|alert', 'DETRESFA|distress'], 680, 110, ['#fff7e0', '#ffe9d6', '#fde3e3']);
const F_SURV = flow(['PSR|reflected echo|position only', 'SSR Mode A/C|reply 1090 MHz|code + level', 'Mode S|24-bit address|selective', 'ADS-B|broadcast GNSS|position'], 680, 130);

export const REST_051 = [
  {
    id: 'M7', title: 'Equipment and Systems', ar: 'المعدات والأنظمة', ready: true,
    lessons: [
      {
        id: 'M7L1', title: 'Voice communication systems', min: 15,
        objectives: ['Describe the air–ground and ground–ground voice systems', 'State the aeronautical VHF band and the emergency frequencies', 'Explain why communications are recorded'],
        body: `
<p><b>Without communication there is no control.</b> The voice communication system (VCS) connects the controller to pilots (air–ground) and to other units (ground–ground).</p>
${table(['System', 'What it is'], [['VHF air–ground', '118.000–136.975 MHz; 25 kHz channels, and 8.33 kHz spacing in congested airspace'], ['UHF', '225–400 MHz, mainly military aircraft'], ['HF', 'Long range, oceanic and remote areas (with SELCAL)'], ['CPDLC', 'Controller–pilot data link: text messages for routine clearances'], ['Emergency', 'VHF 121.5 MHz · UHF 243.0 MHz (guard)'], ['Ground–ground', 'Direct lines (ring at both ends), hot lines (urgent), telephone, AFTN/AMHS for messages']])}
<h3>Reliability</h3>
<p>Each frequency normally has a main and a standby transmitter and receiver, and back-up radios at the position. Several frequencies can be coupled so one controller transmits on all of them.</p>
<h3>Recording</h3>
<p>Annex 11 requires air–ground and ground–ground communications to be recorded automatically and kept for at least 30 days, for incident investigation and search and rescue.</p>
${key(['VHF 118.000–136.975 MHz; 8.33 kHz spacing where congested.', 'Emergency: 121.5 MHz and 243.0 MHz.', 'Direct lines and hot lines connect units; AFTN/AMHS carries messages.', 'Communications are recorded and kept at least 30 days.'])}
${src('Sources: ICAO Annex 10 Vol II and Vol III; Annex 11, 3.3 and 6.')}`,
        ar: { title: 'أنظمة الاتصال الصوتي', objectives: ['وصف أنظمة الاتصال جو–أرض وأرض–أرض', 'ذكر نطاق VHF الجوي وترددات الطوارئ', 'شرح سبب تسجيل الاتصالات'],
          body: `
<p><b>بلا اتصال لا توجد مراقبة.</b> يربط نظام الاتصال الصوتي (${en('VCS')}) المراقب بالطيارين (جو–أرض) وبالوحدات الأخرى (أرض–أرض).</p>
${table(['النظام', 'ما هو'], [['VHF جو–أرض', '118.000–136.975 ميغاهرتز؛ قنوات 25 كيلوهرتز، وتباعد 8.33 كيلوهرتز في الأجواء المزدحمة'], ['UHF', '225–400 ميغاهرتز، للطائرات العسكرية أساساً'], ['HF', 'مدى بعيد للمحيطات والمناطق النائية (مع SELCAL)'], ['CPDLC', 'وصلة بيانات بين المراقب والطيار: رسائل نصية للتصاريح الروتينية'], ['الطوارئ', 'VHF 121.5 · UHF 243.0 (المراقبة الدائمة)'], ['أرض–أرض', 'خطوط مباشرة (ترن في الطرفين)، وخطوط ساخنة (عاجلة)، وهاتف، و AFTN/AMHS للرسائل']])}
<h3>الاعتمادية</h3>
<p>لكل تردد عادةً جهاز إرسال واستقبال رئيسي واحتياطي، وأجهزة احتياطية عند الموقع. ويمكن ربط عدة ترددات ليرسل المراقب عليها كلها معاً.</p>
<h3>التسجيل</h3>
<p>يشترط الملحق 11 تسجيل الاتصالات جو–أرض وأرض–أرض آلياً والاحتفاظ بها 30 يوماً على الأقل، لأغراض التحقيق في الحوادث والبحث والإنقاذ.</p>
${keyA(['VHF ‏118.000–136.975 ميغاهرتز؛ وتباعد 8.33 كيلوهرتز في الازدحام.', 'الطوارئ: 121.5 و243.0 ميغاهرتز.', 'الخطوط المباشرة والساخنة تربط الوحدات؛ و AFTN/AMHS للرسائل.', 'تُسجّل الاتصالات وتُحفظ 30 يوماً على الأقل.'])}
${src('المصادر: الملحق 10 المجلد الثاني والثالث؛ الملحق 11.')}` },
        bank: [
          { id: 'a', q: 'What is the VHF emergency frequency?', o: ['118.0 MHz', '121.5 MHz', '123.45 MHz', '243.0 MHz'], a: 1, why: '121.5 MHz is the VHF emergency frequency; 243.0 MHz is UHF.' },
          { id: 'b', q: 'Which band is used for aeronautical VHF voice communication?', o: ['108.000–117.975 MHz', '118.000–136.975 MHz', '225–400 MHz', '2–30 MHz'], a: 1, why: '108–117.975 MHz is for navigation aids (VOR/ILS).' },
          { id: 'c', q: 'Why is 8.33 kHz channel spacing used?', o: ['Longer range', 'More channels in congested airspace', 'Better voice quality', 'For data link only'], a: 1, why: 'Narrower channels give three times as many frequencies.' },
          { id: 'd', q: 'For how long must ATC communications recordings be kept, as a minimum?', o: ['24 hours', '7 days', '30 days', '1 year'], a: 2, why: 'Annex 11: at least 30 days.' },
          { id: 'e', q: 'A hot line between units is generally used for:', o: ['Routine coordination only', 'Urgent calls', 'Pilot communication', 'Recording'], a: 1, why: 'Hot lines connect at once for urgent calls.' },
          { id: 'f', q: 'CPDLC is:', o: ['A radar system', 'A controller–pilot data link for text messages', 'An emergency frequency', 'A navigation aid'], a: 1, why: 'Controller–Pilot Data Link Communications.' },
        ],
      },
      {
        id: 'M7L2', title: 'Surveillance: PSR, SSR, Mode S, ADS-B', min: 20,
        objectives: ['Compare primary and secondary radar', 'Explain Mode A, Mode C and Mode S', 'Describe ADS-B and the special SSR codes'],
        body: `
${fig('7.1', 'Surveillance systems from the simplest to the most capable.', F_SURV)}
${table(['System', 'How it works', 'Gives', 'Limits'], [['PSR (primary)', 'Transmits a pulse and receives the echo reflected by the aircraft', 'Position of any reflecting object, no cooperation needed', 'No identity, no level; clutter and weather echoes'], ['SSR Mode A/C', 'Ground interrogates on 1030 MHz; the transponder replies on 1090 MHz', 'Mode A: 4-digit code (4096 codes); Mode C: pressure altitude in 100 ft', 'Needs a working transponder; garbling and false replies'], ['SSR Mode S', 'Selective interrogation using the aircraft\'s unique 24-bit address', 'Identity, level, aircraft ID, selected level, heading, speed', 'Needs Mode S equipment'], ['ADS-B', 'The aircraft broadcasts its GNSS position about once a second', 'Accurate position, identity, level, velocity', 'Depends on the aircraft\'s GNSS and equipment'], ['MLAT', 'Ground stations time the arrival of transponder replies', 'Position without a rotating antenna', 'Needs several stations']])}
<h3>Special SSR codes</h3>
${table(['Code', 'Meaning'], [['7500', 'Unlawful interference'], ['7600', 'Radio communication failure'], ['7700', 'Emergency'], ['2000', 'Entering SSR airspace without an assigned code (many states)'], ['7000', 'VFR conspicuity code (many states)']])}
${key(['PSR: position only, no cooperation needed.', 'SSR: 1030 MHz interrogation, 1090 MHz reply; Mode A = code, Mode C = level.', 'Mode S: selective, 24-bit address, more data. ADS-B: broadcast GNSS position.', '7500 unlawful interference · 7600 radio failure · 7700 emergency.'])}
${src('Sources: ICAO Annex 10 Vol IV; Doc 4444, 8.5; Doc 9924.')}`,
        ar: { title: 'المراقبة: PSR و SSR و Mode S و ADS-B', objectives: ['المقارنة بين الرادار الأولي والثانوي', 'شرح Mode A و Mode C و Mode S', 'وصف ADS-B ورموز SSR الخاصة'],
          body: `
${figA('7.1', 'أنظمة المراقبة من الأبسط إلى الأقدر.', F_SURV)}
${table(['النظام', 'كيف يعمل', 'يعطي', 'حدوده'], [['PSR (أولي)', 'يرسل نبضة ويستقبل الصدى المنعكس عن الطائرة', 'موقع أي جسم عاكس دون تعاون منه', 'لا هوية ولا مستوى؛ وتشويش وصدى الطقس'], ['SSR Mode A/C', 'الاستجواب من الأرض على 1030 ميغاهرتز ورد المستجيب على 1090', 'Mode A: رمز من 4 أرقام (4096 رمزاً)؛ Mode C: الارتفاع الضغطي بمئات الأقدام', 'يحتاج مستجيباً يعمل؛ وتداخل الردود والردود الكاذبة'], ['SSR Mode S', 'استجواب انتقائي بالعنوان الفريد للطائرة (24 بت)', 'الهوية والمستوى ونداء الطائرة والمستوى المختار والاتجاه والسرعة', 'يحتاج معدات Mode S'], ['ADS-B', 'تبث الطائرة موقعها من GNSS نحو مرة كل ثانية', 'موقع دقيق وهوية ومستوى وسرعة', 'يعتمد على GNSS ومعدات الطائرة'], ['MLAT', 'محطات أرضية تقيس توقيت وصول ردود المستجيب', 'موقع دون هوائي دوّار', 'يحتاج عدة محطات']])}
<h3>رموز SSR الخاصة</h3>
${table(['الرمز', 'المعنى'], [['7500', 'تدخل غير مشروع'], ['7600', 'فقدان الاتصال اللاسلكي'], ['7700', 'طوارئ'], ['2000', 'الدخول إلى مجال SSR دون رمز مخصص (في دول كثيرة)'], ['7000', 'رمز VFR للتمييز (في دول كثيرة)']])}
${keyA(['PSR: موقع فقط، دون تعاون من الطائرة.', 'SSR: استجواب 1030 ورد 1090؛ Mode A = الرمز، Mode C = المستوى.', 'Mode S: انتقائي بعنوان 24 بت وبيانات أكثر. ADS-B: بث موقع GNSS.', '7500 تدخل غير مشروع · 7600 فقدان اتصال · 7700 طوارئ.'])}
${src('المصادر: الملحق 10 المجلد الرابع؛ Doc 4444 ‏8.5.')}` },
        bank: [
          { id: 'a', q: 'Which system needs no equipment on board the aircraft?', o: ['SSR Mode C', 'Mode S', 'PSR', 'ADS-B'], a: 2, why: 'PSR receives the reflected echo.' },
          { id: 'b', q: 'Mode C gives:', o: ['The aircraft identification', 'Pressure altitude in 100 ft increments', 'GNSS position', 'Heading'], a: 1, why: 'Mode A is the code; Mode C is pressure altitude.' },
          { id: 'c', q: 'SSR interrogates on ___ and the transponder replies on ___.', o: ['1090 / 1030 MHz', '1030 / 1090 MHz', '121.5 / 243 MHz', '978 / 1090 MHz'], a: 1, why: 'Interrogation 1030 MHz, reply 1090 MHz.' },
          { id: 'd', q: 'What does squawk 7600 indicate?', o: ['Emergency', 'Unlawful interference', 'Radio communication failure', 'VFR flight'], a: 2, why: '7500 / 7600 / 7700.' },
          { id: 'e', q: 'How many Mode A codes are available?', o: ['1000', '4096', '7777', '10000'], a: 1, why: 'Four octal digits: 8⁴ = 4096.' },
          { id: 'f', q: 'ADS-B position comes from:', o: ['The ground radar', 'The aircraft\'s own navigation (GNSS)', 'Pilot reports', 'Multilateration'], a: 1, why: 'Automatic Dependent Surveillance – Broadcast.' },
        ],
      },
      {
        id: 'M7L3', title: 'ATC systems and safety nets', min: 15,
        objectives: ['Describe flight data and surveillance data processing', 'Name the ground safety nets and what each warns of', 'Explain ACAS and how ATC reacts to an RA'],
        body: `
<h3>Processing systems</h3>
<p><b>FDPS</b> (flight data processing) receives flight plans, calculates the trajectory, prints or displays strips and exchanges coordination messages (OLDI). <b>SDPS</b> (surveillance data processing) fuses radar, ADS-B and MLAT into tracks and correlates them with flight plans, so labels show the callsign.</p>
<h3>Ground-based safety nets</h3>
${table(['Safety net', 'Warns of'], [['STCA', 'Short-term conflict: two aircraft about to infringe the separation minima'], ['MSAW', 'Minimum safe altitude warning: an aircraft too low near terrain or obstacles'], ['APW / DAIW', 'Area proximity warning: an aircraft entering a restricted, danger or prohibited area'], ['APM', 'Approach path monitor: deviation below the glide path on final'], ['MTCD', 'Medium-term conflict detection: a planning tool, up to about 20 minutes ahead']])}
<p>Safety nets are the last ground barrier; they do not replace the controller's planning.</p>
<h3>ACAS II (TCAS)</h3>
<p>ACAS works on board, independently of ATC, using transponder replies. It gives a <b>traffic advisory (TA)</b>, then a <b>resolution advisory (RA)</b> with a vertical manoeuvre. Pilots follow the RA even against an ATC instruction. When a pilot reports "TCAS RA", the controller <b>does not attempt to modify the flight path</b>, provides traffic information if appropriate, and is no longer responsible for separation for that aircraft until the pilot reports "clear of conflict".</p>
${key(['FDPS handles flight plans; SDPS builds tracks and correlates them.', 'STCA conflicts · MSAW terrain · APW areas · APM glide path · MTCD planning.', 'Pilots follow an RA; ATC does not issue instructions that change the path until "clear of conflict".'])}
${src('Sources: ICAO Doc 4444, 15.7 and 15.7.3; Annex 10 Vol IV; EUROCONTROL safety-net specifications.')}`,
        ar: { title: 'أنظمة المراقبة الجوية وشبكات الأمان', objectives: ['وصف معالجة بيانات الرحلات وبيانات المراقبة', 'تسمية شبكات الأمان الأرضية وما تحذّر منه كل منها', 'شرح ACAS وكيف يتصرف المراقب عند RA'],
          body: `
<h3>أنظمة المعالجة</h3>
<p><b>FDPS</b> (معالجة بيانات الرحلات) يستقبل خطط الطيران ويحسب المسار ويطبع أو يعرض الأشرطة ويتبادل رسائل التنسيق (${en('OLDI')}). و<b>SDPS</b> (معالجة بيانات المراقبة) يدمج الرادار و ADS-B و MLAT في مسارات ويربطها بخطط الطيران، فيظهر النداء على البطاقة.</p>
<h3>شبكات الأمان الأرضية</h3>
${table(['الشبكة', 'تحذّر من'], [['STCA', 'تعارض قصير المدى: طائرتان على وشك خرق حد الفصل'], ['MSAW', 'تحذير الحد الأدنى الآمن للارتفاع: طائرة منخفضة قرب التضاريس أو العوائق'], ['APW / DAIW', 'تحذير الاقتراب من منطقة: طائرة تدخل منطقة مقيدة أو خطرة أو محظورة'], ['APM', 'مراقبة مسار الاقتراب: انحراف تحت مسار الانزلاق على النهائي'], ['MTCD', 'اكتشاف التعارض متوسط المدى: أداة تخطيط حتى نحو 20 دقيقة']])}
<p>شبكات الأمان هي آخر حاجز أرضي، ولا تحل محل تخطيط المراقب.</p>
<h3>ACAS II (‏TCAS)</h3>
<p>يعمل ACAS على متن الطائرة مستقلاً عن المراقبة باستخدام ردود المستجيبات. يعطي <b>تنبيه حركة (TA)</b> ثم <b>تنبيه حل (RA)</b> بمناورة رأسية. ويتبع الطيار الـ RA حتى لو خالف تعليمات المراقبة. وعندما يبلّغ الطيار «${en('TCAS RA')}» <b>لا يحاول المراقب تعديل مسار الطائرة</b>، ويعطي معلومات الحركة عند الحاجة، ولا يكون مسؤولاً عن فصل تلك الطائرة حتى يبلّغ الطيار «${en('clear of conflict')}».</p>
${keyA(['FDPS لخطط الطيران؛ و SDPS لبناء المسارات وربطها.', 'STCA التعارض · MSAW التضاريس · APW المناطق · APM مسار الانزلاق · MTCD التخطيط.', 'الطيار يتبع RA؛ والمراقب لا يغيّر المسار حتى «clear of conflict».'])}
${src('المصادر: Doc 4444 ‏15.7؛ الملحق 10 المجلد الرابع.')}` },
        bank: [
          { id: 'a', q: 'Which safety net warns that an aircraft is too low near terrain?', o: ['STCA', 'MSAW', 'APW', 'MTCD'], a: 1, why: 'Minimum Safe Altitude Warning.' },
          { id: 'b', q: 'STCA alerts the controller to:', o: ['A short-term conflict between aircraft', 'A restricted area infringement', 'A glide path deviation', 'A flight plan error'], a: 0, why: 'Short Term Conflict Alert.' },
          { id: 'c', q: 'A pilot reports "TCAS RA". The controller:', o: ['Issues an avoiding heading', 'Does not attempt to modify the flight path until the pilot reports clear of conflict', 'Asks the pilot to ignore the RA', 'Cancels the clearance'], a: 1, why: 'Doc 4444 15.7.3.' },
          { id: 'd', q: 'ACAS works:', o: ['From the ground radar', 'On board, independently of ATC, using transponder replies', 'Only with ADS-B', 'Only in class A airspace'], a: 1, why: 'Airborne Collision Avoidance System.' },
          { id: 'e', q: 'What correlates a radar track with its flight plan so the label shows the callsign?', o: ['FDPS alone', 'SDPS with flight plan data', 'The VCS', 'ACAS'], a: 1, why: 'Surveillance data processing correlates tracks.' },
          { id: 'f', q: 'APW warns of:', o: ['An aircraft entering a restricted, danger or prohibited area', 'Wake turbulence', 'Runway incursion', 'Low fuel'], a: 0, why: 'Area Proximity Warning.' },
        ],
      },
    ],
  },
  {
    id: 'M8', title: 'Professional Environment', ar: 'بيئة العمل المهنية', ready: true,
    lessons: [
      {
        id: 'M8L1', title: 'Radiotelephony and standard phraseology', min: 20,
        objectives: ['Apply the read-back requirements', 'Use the ICAO alphabet and number pronunciation', 'Apply good transmitting technique and callsign rules'],
        body: `
<p><b>Standard phraseology removes ambiguity; every non-standard word is a risk.</b></p>
<h3>What must be read back (Doc 4444, 4.5.7.5)</h3>
<ul><li>ATC route clearances.</li><li>Clearances and instructions to enter, land on, take off from, hold short of, cross, taxi and backtrack on any runway.</li><li>Runway in use, altimeter settings, SSR codes, newly assigned frequencies, level instructions, heading and speed instructions, and transition levels.</li></ul>
<p>The controller listens to the read-back and corrects any error ("negative, I say again…"). A read-back is not proof of understanding — <b>hearback</b> is the controller's job.</p>
<h3>Numbers and words</h3>
${table(['Item', 'Example'], [['Levels', 'FL100 "flight level one hundred"; FL270 "flight level two seven zero"'], ['Altitudes', '2500 ft "two thousand five hundred feet"'], ['Headings', '005 "heading zero zero five"'], ['Frequencies', '124.0 "one two four decimal zero"'], ['Time', '0920 "two zero" or "zero nine two zero"'], ['Numbers', '3 "tree" · 5 "fife" · 9 "niner" · 1000 "tousand"']])}
<h3>Technique</h3>
<p>Listen before transmitting; think before speaking; speak at a steady rate below about 100 words per minute; key the microphone before speaking. A callsign may be abbreviated only after the pilot has been addressed with it and no confusion is likely; similar callsigns are warned ("caution similar callsign").</p>
${key(['Read back: clearances, runway instructions, altimeter, SSR code, frequency, level, heading, speed, transition level.', 'Hearback: the controller checks every read-back.', 'Tree, fife, niner, tousand; FL in digits, altitudes in thousands and hundreds.'])}
${src('Sources: ICAO Annex 10 Vol II, ch. 5; Doc 4444, ch. 12; Doc 9432 (Manual of Radiotelephony).')}`,
        ar: { title: 'الاتصال اللاسلكي والعبارات القياسية', objectives: ['تطبيق متطلبات إعادة القراءة', 'استخدام الأبجدية الصوتية ونطق الأرقام', 'تطبيق أسلوب إرسال جيد وقواعد النداء'],
          body: `
<p><b>العبارات القياسية تزيل الغموض؛ وكل كلمة غير قياسية خطر.</b></p>
<h3>ما يجب إعادة قراءته (${en('Doc 4444 4.5.7.5')})</h3>
<ul><li>تصاريح المسار.</li><li>تصاريح وتعليمات الدخول إلى المدرج والهبوط والإقلاع والتوقف قبله والعبور والتدرج والرجوع عليه.</li><li>المدرج المستخدم، وضبط مقياس الارتفاع، ورموز SSR، والترددات الجديدة، وتعليمات المستوى والاتجاه والسرعة، ومستويات الانتقال.</li></ul>
<p>يستمع المراقب لإعادة القراءة ويصحح أي خطأ («${en('negative, I say again…')}»). وإعادة القراءة ليست دليلاً على الفهم — <b>الاستماع للإعادة</b> مسؤولية المراقب.</p>
<h3>الأرقام والكلمات</h3>
${table(['البند', 'مثال'], [['المستويات', en('FL100 "flight level one hundred"; FL270 "flight level two seven zero"')], ['الارتفاعات', en('2500 ft "two thousand five hundred feet"')], ['الاتجاهات', en('005 "heading zero zero five"')], ['الترددات', en('124.0 "one two four decimal zero"')], ['الوقت', en('0920 "two zero" or "zero nine two zero"')], ['الأرقام', en('3 "tree" · 5 "fife" · 9 "niner" · 1000 "tousand"')]])}
<h3>الأسلوب</h3>
<p>استمع قبل الإرسال، وفكّر قبل الكلام، وتكلم بمعدل ثابت أقل من نحو 100 كلمة في الدقيقة، واضغط زر الإرسال قبل أن تبدأ الكلام. ولا يُختصر النداء إلا بعد مخاطبة الطيار به وعدم وجود احتمال للالتباس؛ وتُنبَّه النداءات المتشابهة («${en('caution similar callsign')}»).</p>
${keyA(['يُعاد: التصاريح، وتعليمات المدرج، وضبط الارتفاع، ورمز SSR، والتردد، والمستوى، والاتجاه، والسرعة، ومستوى الانتقال.', 'المراقب يتحقق من كل إعادة قراءة.', 'tree و fife و niner و tousand؛ والمستويات بالأرقام والارتفاعات بالآلاف والمئات.'])}
${src('المصادر: الملحق 10 المجلد الثاني؛ Doc 4444 الفصل 12؛ Doc 9432.')}` },
        bank: [
          { id: 'a', q: 'Which of these must be read back?', o: ['Wind information', 'Traffic information', 'An SSR code', 'Weather at destination'], a: 2, why: 'Doc 4444 4.5.7.5.' },
          { id: 'b', q: 'How is the number 9 pronounced in radiotelephony?', o: ['Nine', 'Niner', 'Nein', 'Nina'], a: 1, why: 'Niner avoids confusion with German "nein".' },
          { id: 'c', q: 'FL100 is transmitted as:', o: ['Flight level one zero zero', 'Flight level one hundred', 'One hundred', 'Ten thousand'], a: 1, why: 'Doc 9432: flight level one hundred (also FL200…FL500 as hundreds).' },
          { id: 'd', q: 'The pilot reads back a wrong level. The controller:', o: ['Ignores it if traffic is light', 'Corrects it immediately', 'Waits for the next unit', 'Asks the pilot to check the strip'], a: 1, why: 'Hearback: correct every read-back error.' },
          { id: 'e', q: 'When may a callsign be abbreviated?', o: ['Always', 'After the pilot has been addressed with it and no confusion is likely', 'Only on the ground', 'Never'], a: 1, why: 'Annex 10 Vol II 5.2.1.7.' },
          { id: 'f', q: 'Which must be read back?', o: ['"Report established"', 'A transition level', '"Traffic 2 o\'clock"', 'The aerodrome weather'], a: 1, why: 'Transition levels are on the read-back list.' },
        ],
      },
      {
        id: 'M8L2', title: 'Coordination and transfer of control', min: 15,
        objectives: ['Distinguish transfer of control from transfer of communication', 'Explain coordination before transfer', 'Describe letters of agreement'],
        body: `
<p><b>One aircraft, one controller at a time.</b> Responsibility passes from one unit to the next at an agreed point or time, after coordination.</p>
${flow(['Coordination|estimate, level, conditions', 'Transfer of control|at agreed point / time', 'Transfer of communication|"contact …"'], 680, 120, [SKY, '#e7f6ee', '#fff3e9'])}
<h3>The rules (Doc 4444, ch. 10)</h3>
<ul><li>Responsibility for control rests with only one unit at a time.</li><li>The transferring unit passes the flight plan and control information to the accepting unit in time (the estimate) and the accepting unit agrees any conditions.</li><li>Transfer of control takes place at the transfer of control point or time in the letter of agreement, or as coordinated.</li><li>Transfer of communication should not be made before the accepting unit can control the aircraft, and normally at or before the transfer point.</li><li>A change to the coordinated data (level, time revision of 3 minutes or more, route) must be coordinated again.</li></ul>
<h3>Letters of agreement</h3>
<p>An LOA between two units sets the transfer points, levels, times for estimates, release procedures, and the actions when communications fail. Controllers apply it without further coordination unless something differs.</p>
${key(['Only one unit is responsible at a time.', 'Coordinate → transfer of control → transfer of communication.', 'LOAs set points, levels, times and procedures between units.'])}
${src('Sources: ICAO Annex 11, 3.5–3.6; Doc 4444, ch. 10 and 11.')}`,
        ar: { title: 'التنسيق ونقل المسؤولية', objectives: ['التمييز بين نقل المسؤولية ونقل الاتصال', 'شرح التنسيق قبل النقل', 'وصف اتفاقيات التنسيق'],
          body: `
<p><b>طائرة واحدة ومراقب واحد في كل وقت.</b> تنتقل المسؤولية من وحدة إلى التالية عند نقطة أو وقت متفق عليه، بعد التنسيق.</p>
${flow(['Coordination|estimate, level, conditions', 'Transfer of control|at agreed point / time', 'Transfer of communication|"contact …"'], 680, 120, [SKY, '#e7f6ee', '#fff3e9'])}
<h3>القواعد (${en('Doc 4444')} الفصل 10)</h3>
<ul><li>المسؤولية عن المراقبة لدى وحدة واحدة فقط في كل وقت.</li><li>تُرسل الوحدة المحوِّلة خطة الطيران ومعلومات المراقبة إلى الوحدة المستلمة في الوقت المناسب (التقدير)، وتوافق المستلمة على أي شروط.</li><li>يتم نقل المسؤولية عند نقطة أو وقت النقل في اتفاقية التنسيق أو كما نُسّق.</li><li>لا يُنقل الاتصال قبل أن تستطيع الوحدة المستلمة مراقبة الطائرة، وعادة عند نقطة النقل أو قبلها.</li><li>أي تغيير في البيانات المنسّقة (المستوى، أو تعديل الوقت بـ 3 دقائق أو أكثر، أو المسار) يجب إعادة تنسيقه.</li></ul>
<h3>اتفاقيات التنسيق (LOA)</h3>
<p>تحدد الاتفاقية بين وحدتين نقاط النقل والمستويات وأوقات التقديرات وإجراءات الإطلاق والإجراءات عند فقدان الاتصال. ويطبقها المراقبون دون تنسيق إضافي ما لم يختلف شيء.</p>
${keyA(['وحدة واحدة مسؤولة في كل وقت.', 'تنسيق ← نقل المسؤولية ← نقل الاتصال.', 'الاتفاقيات تحدد النقاط والمستويات والأوقات والإجراءات بين الوحدات.'])}
${src('المصادر: الملحق 11؛ Doc 4444 الفصلان 10 و11.')}` },
        bank: [
          { id: 'a', q: 'How many units are responsible for an aircraft at one time?', o: ['One', 'Two near the boundary', 'All units on the route', 'None during transfer'], a: 0, why: 'Annex 11 3.5.1.' },
          { id: 'b', q: 'The correct order is:', o: ['Transfer of communication, coordination, transfer of control', 'Coordination, transfer of control, transfer of communication', 'Transfer of control, coordination, communication', 'Communication only'], a: 1, why: 'Coordinate first; communication follows control.' },
          { id: 'c', q: 'What sets the transfer points and procedures between two units?', o: ['The AIP chart only', 'A letter of agreement', 'The pilot', 'The flight plan'], a: 1, why: 'LOAs.' },
          { id: 'd', q: 'An estimate already passed changes by 5 minutes. You:', o: ['Do nothing', 'Coordinate a revision', 'Tell the pilot only', 'Wait for the next unit to call'], a: 1, why: 'Revisions of 3 minutes or more are coordinated.' },
          { id: 'e', q: 'Transfer of communication should be made:', o: ['Before coordination', 'When the accepting unit can control the aircraft, normally at or before the transfer point', 'Only after landing', 'Whenever the pilot asks'], a: 1, why: 'Doc 4444 ch. 10.' },
          { id: 'f', q: 'Which is NOT normally in a letter of agreement?', o: ['Transfer of control points', 'Levels for transfer', 'The trainee roster', 'Radio failure procedures'], a: 2, why: 'LOAs cover operational procedures between units.' },
        ],
      },
      {
        id: 'M8L3', title: 'Safety management, reporting and just culture', min: 15,
        objectives: ['Describe the four components of an SMS', 'Explain hazard, risk and the risk matrix', 'Explain reporting and just culture'],
        body: `
${fig('8.1', 'Reason\'s model: accidents happen when holes in several defences line up.', FIG.F_CHEESE)}
<h3>Safety management system (Annex 19)</h3>
${table(['Component', 'Contents'], [['1 Safety policy and objectives', 'Management commitment, accountabilities, key safety personnel'], ['2 Safety risk management', 'Hazard identification, risk assessment and mitigation'], ['3 Safety assurance', 'Performance monitoring, management of change, continuous improvement'], ['4 Safety promotion', 'Training and communication']])}
<p>A <b>hazard</b> is a condition that could cause harm (e.g. similar callsigns on one frequency). The <b>risk</b> is the likelihood and severity of its consequence, assessed in a risk matrix (likelihood 1–5 × severity A–E) and reduced to an acceptable level.</p>
<h3>Reporting and just culture</h3>
<p>Occurrences (loss of separation, runway incursion, level bust, ACAS RA) are reported so the system can learn. <b>Just culture</b>: front-line staff are not punished for actions, omissions or decisions that match their experience and training, but gross negligence, wilful violations and destructive acts are not tolerated.</p>
${key(['SMS: policy, risk management, assurance, promotion.', 'Hazard = condition; risk = likelihood × severity.', 'Report to learn; just culture protects honest mistakes, not gross negligence.'])}
${src('Sources: ICAO Annex 19; Doc 9859 (Safety Management Manual); Reason (1990).')}`,
        ar: { title: 'إدارة السلامة والإبلاغ وثقافة العدالة', objectives: ['وصف المكونات الأربعة لنظام إدارة السلامة', 'شرح الخطر والمخاطرة ومصفوفة المخاطر', 'شرح الإبلاغ وثقافة العدالة'],
          body: `
${figA('8.1', 'نموذج ريزن: تقع الحوادث عندما تصطف الثغرات في عدة دفاعات.', FIG.F_CHEESE)}
<h3>نظام إدارة السلامة (الملحق 19)</h3>
${table(['المكوّن', 'المحتوى'], [['1 سياسة السلامة وأهدافها', 'التزام الإدارة والمسؤوليات وموظفو السلامة الرئيسيون'], ['2 إدارة مخاطر السلامة', 'تحديد الأخطار وتقييم المخاطر والحد منها'], ['3 ضمان السلامة', 'مراقبة الأداء وإدارة التغيير والتحسين المستمر'], ['4 تعزيز السلامة', 'التدريب والتواصل']])}
<p><b>الخطر</b> حالة قد تسبب ضرراً (مثل نداءات متشابهة على تردد واحد). و<b>المخاطرة</b> هي احتمال وشدة نتيجته، وتُقيَّم في مصفوفة (الاحتمال 1–5 × الشدة A–E) وتُخفض إلى مستوى مقبول.</p>
<h3>الإبلاغ وثقافة العدالة</h3>
<p>يُبلَّغ عن الوقائع (فقدان الفصل، اقتحام المدرج، تجاوز المستوى، RA) ليتعلم النظام. و<b>ثقافة العدالة</b>: لا يُعاقب العاملون على أفعال أو إغفالات أو قرارات تتناسب مع خبرتهم وتدريبهم، لكن الإهمال الجسيم والمخالفات المتعمدة والأفعال المدمّرة غير مقبولة.</p>
${keyA(['نظام إدارة السلامة: السياسة، إدارة المخاطر، الضمان، التعزيز.', 'الخطر = حالة؛ المخاطرة = الاحتمال × الشدة.', 'أبلغ لنتعلم؛ وثقافة العدالة تحمي الخطأ الصادق لا الإهمال الجسيم.'])}
${src('المصادر: الملحق 19؛ Doc 9859؛ ريزن (1990).')}` },
        bank: [
          { id: 'a', q: 'Which ICAO Annex covers safety management?', o: ['Annex 11', 'Annex 14', 'Annex 19', 'Annex 6'], a: 2, why: 'Annex 19.' },
          { id: 'b', q: 'Hazard identification belongs to which SMS component?', o: ['Safety policy', 'Safety risk management', 'Safety assurance', 'Safety promotion'], a: 1, why: 'Component 2.' },
          { id: 'c', q: 'Risk is assessed in terms of:', o: ['Cost and time', 'Likelihood and severity', 'Traffic and weather', 'Rank and experience'], a: 1, why: 'Risk matrix.' },
          { id: 'd', q: 'Under just culture, which is NOT tolerated?', o: ['An honest error matching training and experience', 'Gross negligence', 'Reporting your own mistake', 'Asking for help'], a: 1, why: 'Just culture definition.' },
          { id: 'e', q: 'Reason\'s "Swiss cheese" model shows that accidents:', o: ['Have a single cause', 'Happen when weaknesses in several defences line up', 'Are always pilot error', 'Cannot be prevented'], a: 1, why: 'Reason (1990).' },
          { id: 'f', q: 'Why are occurrences such as level busts reported?', o: ['To punish the controller', 'So the system can learn and reduce risk', 'For statistics only', 'Only when there is an accident'], a: 1, why: 'Reporting feeds safety assurance.' },
        ],
      },
    ],
  },
  {
    id: 'M9', title: 'Abnormal and Emergency Situations', ar: 'الحالات غير الاعتيادية والطوارئ', ready: true,
    lessons: [
      {
        id: 'M9L1', title: 'Emergency phases and the alerting service', min: 15,
        objectives: ['Define the three emergency phases', 'State the triggers of each phase', 'Describe the alerting service and the RCC'],
        body: `
<p><b>The alerting service notifies the right organisations when an aircraft needs search and rescue, and keeps them informed.</b></p>
${fig('9.1', 'The three emergency phases.', F_EMERG)}
${table(['Phase', 'Declared when'], [['INCERFA (uncertainty)', 'No communication received within 30 minutes after it should have been, or the aircraft fails to arrive within 30 minutes of the last ETA — whichever is earlier'], ['ALERFA (alert)', 'Attempts to contact the aircraft after INCERFA fail; or an aircraft cleared to land fails to land within 5 minutes of the estimated landing time and contact is not re-established; or its operating efficiency is impaired (but a forced landing is not likely); or it is known or believed to be subject to unlawful interference'], ['DETRESFA (distress)', 'Further attempts after ALERFA fail; or fuel is considered exhausted; or information shows the operating efficiency is so impaired that a forced landing is likely; or the aircraft is about to make or has made a forced landing']])}
<h3>Who does what</h3>
<p>The ATS unit declares the phase and notifies the <b>rescue coordination centre (RCC)</b>, the operator and adjacent units, with all known information (callsign, type, last position, POB, endurance, intentions). An emergency (MAYDAY / PAN or 7700) may lead straight to ALERFA or DETRESFA without INCERFA.</p>
${key(['INCERFA 30 min · ALERFA after failed attempts / 5 min after expected landing / impaired · DETRESFA fuel exhausted / forced landing.', 'The ATS unit notifies the RCC and keeps it informed.', 'Phases can be skipped when the situation is clear.'])}
${src('Sources: ICAO Annex 11, ch. 5; Doc 4444, 9.2.')}`,
        ar: { title: 'مراحل الطوارئ وخدمة الإنذار', objectives: ['تعريف مراحل الطوارئ الثلاث', 'ذكر مسببات كل مرحلة', 'وصف خدمة الإنذار ومركز تنسيق الإنقاذ'],
          body: `
<p><b>خدمة الإنذار تُبلغ الجهات المختصة عندما تحتاج طائرة إلى البحث والإنقاذ، وتبقيها على اطلاع.</b></p>
${figA('9.1', 'مراحل الطوارئ الثلاث.', F_EMERG)}
${table(['المرحلة', 'تُعلن عندما'], [['INCERFA (الشك)', 'لم يُستلم اتصال خلال 30 دقيقة من الوقت الذي كان يجب استلامه فيه، أو لم تصل الطائرة خلال 30 دقيقة من آخر وقت وصول مقدّر — أيهما أسبق'], ['ALERFA (التنبيه)', 'فشلت محاولات الاتصال بعد مرحلة الشك؛ أو طائرة مصرّح لها بالهبوط لم تهبط خلال 5 دقائق من الوقت المقدّر ولم يُستعد الاتصال؛ أو تأثرت كفاءة تشغيلها (دون احتمال هبوط اضطراري)؛ أو يُعرف أو يُعتقد أنها تتعرض لتدخل غير مشروع'], ['DETRESFA (الاستغاثة)', 'فشلت المحاولات بعد مرحلة التنبيه؛ أو يُعتبر وقودها قد نفد؛ أو تدل المعلومات على أن كفاءة التشغيل تأثرت لدرجة احتمال الهبوط الاضطراري؛ أو الطائرة على وشك الهبوط الاضطراري أو هبطت']])}
<h3>من يفعل ماذا</h3>
<p>تعلن وحدة الحركة الجوية المرحلة وتُبلغ <b>مركز تنسيق الإنقاذ (RCC)</b> والمشغل والوحدات المجاورة بكل المعلومات المعروفة (النداء والنوع وآخر موقع وعدد الأشخاص والتحمل والنوايا). وقد تؤدي حالة الطوارئ (MAYDAY / PAN أو 7700) مباشرة إلى ALERFA أو DETRESFA دون المرور بـ INCERFA.</p>
${keyA(['INCERFA ‏30 دقيقة · ALERFA بعد فشل المحاولات / 5 دقائق بعد الهبوط المتوقع / تأثر الكفاءة · DETRESFA نفاد الوقود / الهبوط الاضطراري.', 'الوحدة تُبلغ RCC وتبقيه على اطلاع.', 'يمكن تخطي المراحل عندما يكون الموقف واضحاً.'])}
${src('المصادر: الملحق 11 الفصل 5؛ Doc 4444 ‏9.2.')}` },
        bank: [
          { id: 'a', q: 'No communication has been received 30 minutes after it was due. Which phase?', o: ['INCERFA', 'ALERFA', 'DETRESFA', 'None'], a: 0, why: 'Uncertainty phase.' },
          { id: 'b', q: 'An aircraft cleared to land has not landed 5 minutes after its estimated landing time and contact is lost. Which phase?', o: ['INCERFA', 'ALERFA', 'DETRESFA', 'No phase'], a: 1, why: 'Annex 11 5.2.1 b.' },
          { id: 'c', q: 'The aircraft\'s fuel is considered exhausted. Which phase?', o: ['INCERFA', 'ALERFA', 'DETRESFA', 'Normal'], a: 2, why: 'Distress phase.' },
          { id: 'd', q: 'Who does the ATS unit notify for search and rescue?', o: ['The airport police', 'The rescue coordination centre', 'ICAO', 'The next pilot'], a: 1, why: 'Alerting service → RCC.' },
          { id: 'e', q: 'An aircraft known to be subject to unlawful interference: which phase at least?', o: ['INCERFA', 'ALERFA', 'DETRESFA', 'None'], a: 1, why: 'Annex 11 5.2.1 b.' },
          { id: 'f', q: 'Must INCERFA always be declared before ALERFA?', o: ['Yes, always', 'No, phases may be skipped when the situation requires', 'Only at night', 'Only in class A'], a: 1, why: 'An emergency can go straight to ALERFA or DETRESFA.' },
        ],
      },
      {
        id: 'M9L2', title: 'Radio failure and unlawful interference', min: 20,
        objectives: ['Describe what a pilot does after radio failure', 'Describe the controller\'s actions', 'Describe ATC handling of unlawful interference'],
        body: `
<h3>The pilot, after radio failure (Annex 2, 3.6.5.2)</h3>
<ul><li>Squawk <b>7600</b>; keep listening and transmit "blind".</li><li><b>In VMC</b>: continue in VMC, land at the nearest suitable aerodrome and report arrival.</li><li><b>In IMC</b> or when VMC is not possible: maintain the last assigned speed and level (or minimum flight altitude if higher) for <b>20 minutes</b> after failing to report over a compulsory reporting point (<b>7 minutes</b> in airspace where surveillance is used, from the time the level was reached, 7600 was set or the report was missed — whichever is later); then adjust level and speed to the filed flight plan.</li><li>Proceed to the navigation aid serving the destination, hold until starting descent at the expected approach time (or as close as possible to the ETA), complete the instrument approach, and land within 30 minutes of the ETA or EAT if possible.</li></ul>
<h3>The controller</h3>
<p>Try other means (other frequencies, relays through other aircraft, ask for a squawk or ident, a turn as acknowledgement), assume the aircraft follows the procedure, keep its expected path and levels clear, and inform the next units and the aerodrome.</p>
<h3>Unlawful interference</h3>
<p>The pilot may squawk <b>7500</b>. The controller acknowledges and attends promptly to requests, does not mention the situation on the frequency unless the pilot does first, gives priority and separation, and informs the supervisor and the appropriate authorities as in local instructions.</p>
${key(['7600: VMC → land at nearest suitable; IMC → keep level and speed 20 min (7 min with surveillance), then the flight plan.', 'Descend at the EAT, land within 30 minutes of ETA/EAT.', 'Controller: try other means, keep the expected path clear, inform others.', '7500: do not refer to it unless the pilot does; inform the authorities.'])}
${src('Sources: ICAO Annex 2, 3.6.5; Doc 4444, 15.1.3 and 15.3.')}`,
        ar: { title: 'فقدان الاتصال والتدخل غير المشروع', objectives: ['وصف ما يفعله الطيار بعد فقدان الاتصال', 'وصف إجراءات المراقب', 'وصف تعامل المراقبة مع التدخل غير المشروع'],
          body: `
<h3>الطيار بعد فقدان الاتصال (الملحق 2، 3.6.5.2)</h3>
<ul><li>يضبط المستجيب على <b>7600</b>؛ ويستمر في الاستماع ويرسل «بشكل أعمى».</li><li><b>في الأحوال الجوية المرئية VMC</b>: يستمر في VMC ويهبط في أقرب مطار مناسب ويبلّغ بوصوله.</li><li><b>في IMC</b> أو إذا تعذر VMC: يحافظ على آخر سرعة ومستوى مخصصين (أو الحد الأدنى للارتفاع إن كان أعلى) لمدة <b>20 دقيقة</b> بعد إخفاقه في الإبلاغ فوق نقطة إبلاغ إلزامية (<b>7 دقائق</b> في الأجواء التي تُستخدم فيها المراقبة الرادارية، من وقت بلوغ المستوى أو ضبط 7600 أو فوات الإبلاغ — أيها أحدث)؛ ثم يعدّل المستوى والسرعة حسب خطة الطيران.</li><li>يتجه إلى مساعد الملاحة الخادم لمطار الوجهة، وينتظر حتى يبدأ النزول عند الوقت المتوقع للاقتراب (أو أقرب ما يمكن إلى وقت الوصول المقدّر)، ويكمل الاقتراب الآلي، ويهبط خلال 30 دقيقة من ETA أو EAT إن أمكن.</li></ul>
<h3>المراقب</h3>
<p>يحاول بوسائل أخرى (ترددات أخرى، أو الترحيل عبر طائرات أخرى، أو طلب squawk أو ident، أو دوران للإقرار)، ويفترض أن الطائرة تتبع الإجراء، ويُبقي مسارها ومستوياتها المتوقعة خالية، ويُبلغ الوحدات التالية والمطار.</p>
<h3>التدخل غير المشروع</h3>
<p>قد يضبط الطيار المستجيب على <b>7500</b>. فيُقرّ المراقب ويستجيب لطلباته بسرعة، ولا يذكر الحالة على التردد إلا إذا ذكرها الطيار أولاً، ويعطي الأولوية والفصل، ويُبلغ المشرف والجهات المختصة حسب التعليمات المحلية.</p>
${keyA(['7600: ‏VMC ← أقرب مطار مناسب؛ IMC ← المستوى والسرعة 20 دقيقة (7 مع المراقبة) ثم الخطة.', 'النزول عند EAT والهبوط خلال 30 دقيقة من ETA/EAT.', 'المراقب: وسائل أخرى، وإخلاء المسار المتوقع، وإبلاغ الآخرين.', '7500: لا تذكره إلا إذا ذكره الطيار؛ وأبلغ الجهات المختصة.'])}
${src('المصادر: الملحق 2 ‏3.6.5؛ Doc 4444 ‏15.1.3 و15.3.')}` },
        bank: [
          { id: 'a', q: 'A pilot loses radio in VMC. He should:', o: ['Hold at the last fix', 'Continue in VMC, land at the nearest suitable aerodrome and report arrival', 'Climb to the flight plan level', 'Return to departure'], a: 1, why: 'Annex 2 3.6.5.2.1.' },
          { id: 'b', q: 'In IMC, without surveillance, the pilot keeps the last assigned level and speed for:', o: ['7 minutes', '10 minutes', '20 minutes', '30 minutes'], a: 2, why: '20 minutes after failing to report over a compulsory reporting point.' },
          { id: 'c', q: 'Where surveillance is used, that period is:', o: ['3 minutes', '7 minutes', '15 minutes', '20 minutes'], a: 1, why: 'Annex 2 3.6.5.2.2 a.' },
          { id: 'd', q: 'An aircraft squawks 7500. The controller:', o: ['Asks on frequency if it is being hijacked', 'Does not refer to the code unless the pilot does, and informs the appropriate authorities', 'Ignores it', 'Orders it to land immediately'], a: 1, why: 'Doc 4444 15.1.3.' },
          { id: 'e', q: 'After radio failure, the pilot aims to land within ___ of the ETA or EAT.', o: ['5 minutes', '15 minutes', '30 minutes', '60 minutes'], a: 2, why: 'Annex 2 3.6.5.2.2 f.' },
          { id: 'f', q: 'Which is a useful controller action with a radio-failed aircraft?', o: ['Clear its expected path and levels and inform adjacent units', 'Reassign its level to other traffic', 'Close the aerodrome', 'Ignore it until it lands'], a: 0, why: 'Assume it follows the procedure.' },
        ],
      },
      {
        id: 'M9L3', title: 'Aircraft emergencies: the controller\'s actions', min: 15,
        objectives: ['Recognise distress and urgency messages', 'Apply ASSIST', 'Handle fuel emergencies and emergency descents'],
        body: `
<h3>Distress and urgency</h3>
<p><b>MAYDAY</b> (distress): grave and imminent danger, immediate assistance needed. <b>PAN PAN</b> (urgency): a condition concerning the safety of the aircraft or someone on board, without immediate assistance needed. Squawk 7700 may be used. The pilot's declaration is accepted; do not question it.</p>
<h3>ASSIST</h3>
${table(['Letter', 'Action'], [['A — Acknowledge', 'Acknowledge the call; make sure you understand the nature of the emergency'], ['S — Separate', 'Establish and keep separation; do not let other traffic get in the way'], ['S — Silence', 'Impose silence on the frequency if needed, or move other traffic to another frequency'], ['I — Inform', 'Inform the supervisor, other units, the aerodrome and rescue services'], ['S — Support', 'Give the pilot what he needs: aerodromes, weather, headings, levels'], ['T — Time', 'Give the pilot time; avoid unnecessary questions and instructions']])}
<p>Get: callsign, nature of the emergency, intentions, fuel endurance (time), persons on board, dangerous goods.</p>
<h3>Fuel and descent</h3>
<p>"<b>MINIMUM FUEL</b>" means any change to the clearance may lead to landing with less than the planned final reserve: no priority, but expect delay to be minimised. "<b>MAYDAY FUEL</b>" is a distress: priority. In an <b>emergency descent</b> the controller broadcasts a warning to other aircraft ("emergency descent at … all aircraft below FL… within … NM of … leave immediately"), then provides separation and information.</p>
${key(['MAYDAY = distress; PAN PAN = urgency; 7700.', 'ASSIST: Acknowledge, Separate, Silence, Inform, Support, Time.', 'Ask: nature, intentions, endurance, POB, dangerous goods.', 'MINIMUM FUEL is not an emergency; MAYDAY FUEL is.'])}
${src('Sources: ICAO Annex 10 Vol II, 5.3; Doc 4444, 15.1 and 15.2; EUROCONTROL ASSIST guidance.')}`,
        ar: { title: 'طوارئ الطائرات: إجراءات المراقب', objectives: ['التعرف على رسائل الاستغاثة والاستعجال', 'تطبيق ASSIST', 'التعامل مع طوارئ الوقود والهبوط الاضطراري للمستوى'],
          body: `
<h3>الاستغاثة والاستعجال</h3>
<p><b>MAYDAY</b> (استغاثة): خطر جسيم وشيك يحتاج مساعدة فورية. و<b>PAN PAN</b> (استعجال): حالة تخص سلامة الطائرة أو شخص على متنها دون حاجة إلى مساعدة فورية. وقد يُستخدم الرمز 7700. ويُقبل إعلان الطيار ولا يُشكك فيه.</p>
<h3>ASSIST</h3>
${table(['الحرف', 'الإجراء'], [['A — الإقرار', 'أقرّ بالنداء وتأكد من فهم طبيعة الطوارئ'], ['S — الفصل', 'أوجد الفصل وحافظ عليه؛ ولا تدع حركة أخرى تعترض'], ['S — الصمت', 'افرض الصمت على التردد عند الحاجة أو انقل الحركة الأخرى إلى تردد آخر'], ['I — الإبلاغ', 'أبلغ المشرف والوحدات الأخرى والمطار وخدمات الإنقاذ'], ['S — الدعم', 'أعطِ الطيار ما يحتاجه: المطارات والطقس والاتجاهات والمستويات'], ['T — الوقت', 'امنح الطيار الوقت؛ وتجنب الأسئلة والتعليمات غير الضرورية']])}
<p>احصل على: النداء، وطبيعة الطوارئ، والنوايا، وتحمل الوقود (بالوقت)، وعدد الأشخاص، والبضائع الخطرة.</p>
<h3>الوقود والنزول الاضطراري</h3>
<p>«<b>${en('MINIMUM FUEL')}</b>» يعني أن أي تغيير في التصريح قد يؤدي إلى الهبوط بأقل من الاحتياطي النهائي المخطط: لا أولوية، لكن يُتوقع تقليل التأخير. و«<b>${en('MAYDAY FUEL')}</b>» استغاثة: أولوية. وفي <b>النزول الاضطراري</b> يبث المراقب تحذيراً للطائرات الأخرى، ثم يوفر الفصل والمعلومات.</p>
${keyA(['MAYDAY = استغاثة؛ PAN PAN = استعجال؛ 7700.', 'ASSIST: الإقرار، الفصل، الصمت، الإبلاغ، الدعم، الوقت.', 'اسأل: الطبيعة، النوايا، التحمل، عدد الأشخاص، البضائع الخطرة.', 'MINIMUM FUEL ليس طوارئ؛ و MAYDAY FUEL طوارئ.'])}
${src('المصادر: الملحق 10 المجلد الثاني؛ Doc 4444 ‏15.1 و15.2.')}` },
        bank: [
          { id: 'a', q: 'PAN PAN indicates:', o: ['Distress', 'Urgency', 'Radio failure', 'Unlawful interference'], a: 1, why: 'MAYDAY = distress; PAN PAN = urgency.' },
          { id: 'b', q: 'In ASSIST, the first S stands for:', o: ['Silence', 'Separate', 'Support', 'Squawk'], a: 1, why: 'Acknowledge, Separate, Silence, Inform, Support, Time.' },
          { id: 'c', q: '"MINIMUM FUEL" means:', o: ['A fuel emergency with priority', 'No emergency yet, but any further delay may lead to landing below final reserve', 'The aircraft will divert', 'Fuel exhausted'], a: 1, why: 'Doc 4444 15.5.' },
          { id: 'd', q: 'Which information is NOT normally requested from an aircraft in emergency?', o: ['Fuel endurance', 'Persons on board', 'The pilot\'s licence number', 'Dangerous goods'], a: 2, why: 'Ask only what helps the response.' },
          { id: 'e', q: 'In an emergency descent, the controller first:', o: ['Asks why', 'Broadcasts a warning to other aircraft', 'Transfers the aircraft', 'Closes the frequency'], a: 1, why: 'Doc 4444 15.1.4.' },
          { id: 'f', q: 'The T in ASSIST reminds the controller to:', o: ['Note the time only', 'Give the pilot time and avoid unnecessary instructions', 'Transfer the aircraft', 'Turn the aircraft'], a: 1, why: 'Time.' },
        ],
      },
    ],
  },
];
