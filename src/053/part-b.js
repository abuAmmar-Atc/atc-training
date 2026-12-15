// 053 Approach Control Procedural — modules 4–6: separation, flight progress strips, letters of agreement.
// Source: SACA Approach Control Procedural Operating Manual v2.0, chapters 4–6; ICAO Doc 4444 chapter 5.
import { fig, figA, key, keyA, en, table, src, F_HOLD, F_GEO, F_BOARD } from './kit.js';

export const PART_B = [
  {
    id: 'M4', title: 'Procedural separation in the TMA', ar: 'الفصل الإجرائي في TMA', ready: true,
    lessons: [
      {
        id: 'M4L1', title: 'Vertical, longitudinal and holding separation', min: 20,
        objectives: ['State which document governs separation minima', 'Apply vertical and time/DME longitudinal separation', 'Apply holding separation over SAX'],
        body: `
<p><b>Separation minima follow Saudi ATSP 7300-1-1, section 1300, except for the holding, DME arc and SID geographical separations of the manual.</b> The values below are the ICAO Doc 4444 minima on which the national standard is based; the national document governs.</p>
<h3>Vertical</h3>
<p>1000 ft in the TMA. A level may be assigned to another aircraft only after the first has reported leaving it (or reaching another level 1000 ft away). Transition altitude 13000 ft, transition level FL150.</p>
<h3>Longitudinal (Doc 4444 5.4.2)</h3>
${table(['Situation', 'Minimum'], [['Same track, same level', '15 min; 10 min when navigation aids permit frequent position fixes'], ['Leading aircraft 20 kt or more faster', '5 min'], ['Leading aircraft 40 kt or more faster', '3 min'], ['DME, same track, both reporting from the same DME', '20 NM; 10 NM when the leader is 20 kt or more faster'], ['Departures, tracks diverging by 45° or more immediately after take-off', '1 min'], ['Departures, preceding 40 kt or more faster on the same track', '2 min'], ['Departure climbing through the level of a preceding departure', '5 min while vertical separation does not exist']])}
<h3>Holding separation (manual 4.5.2)</h3>
${fig('4.1', 'Holding separation over SAX.', F_HOLD)}
<p>An aircraft holding over SAX is separated from an aircraft established on track by <b>20 DME when that aircraft is flying towards the holding area</b>, or <b>10 DME when it is flying away</b> from it.</p>
${key(['Minima: ATSP 7300-1-1 section 1300, plus the manual\'s holding, arc and SID separations.', 'Vertical 1000 ft; reassign a level only after it is reported vacated.', 'Holding over SAX vs traffic on track: 20 DME towards, 10 DME away.'])}
${src('Source: APP Procedural Operating Manual v2.0, 4.5.1–4.5.2; ICAO Doc 4444, 5.3–5.4 and 5.6.')}`,
        ar: { title: 'الفصل الرأسي والطولي وفصل الانتظار', objectives: ['ذكر الوثيقة التي تحكم حدود الفصل', 'تطبيق الفصل الرأسي والفصل الطولي بالزمن وDME', 'تطبيق فصل الانتظار فوق SAX'],
          body: `
<p><b>حدود الفصل تتبع ${en('Saudi ATSP 7300-1-1')} القسم 1300، باستثناء فصل الانتظار وفصل أقواس DME والفصل الجغرافي للـ SID الواردة في الدليل.</b> والقيم أدناه هي حدود ${en('ICAO Doc 4444')} التي يستند إليها المعيار الوطني؛ والوثيقة الوطنية هي المرجع.</p>
<h3>الرأسي</h3>
<p>1000 قدم في TMA. ولا يُخصَّص مستوى لطائرة أخرى إلا بعد أن تبلّغ الأولى بمغادرته (أو بوصولها إلى مستوى آخر يبعد 1000 قدم). ارتفاع الانتقال 13000 قدم ومستوى الانتقال FL150.</p>
<h3>الطولي (${en('Doc 4444 5.4.2')})</h3>
${table(['الحالة', 'الحد الأدنى'], [['نفس المسار ونفس المستوى', '15 دقيقة؛ و10 دقائق عندما تسمح مساعدات الملاحة بتحديد الموقع بكثرة'], ['الطائرة الأمامية أسرع بـ 20 عقدة أو أكثر', '5 دقائق'], ['الطائرة الأمامية أسرع بـ 40 عقدة أو أكثر', '3 دقائق'], ['DME على نفس المسار ومن نفس المحطة', '20 ميلاً؛ و10 أميال إذا كانت الأمامية أسرع بـ 20 عقدة أو أكثر'], ['مغادرات تتباعد مساراتها 45° أو أكثر بعد الإقلاع مباشرة', 'دقيقة واحدة'], ['مغادرات على نفس المسار والسابقة أسرع بـ 40 عقدة أو أكثر', 'دقيقتان'], ['مغادرة تصعد عبر مستوى مغادرة سابقة', '5 دقائق ما دام الفصل الرأسي غير موجود']])}
<h3>فصل الانتظار (الدليل 4.5.2)</h3>
${figA('4.1', 'فصل الانتظار فوق SAX.', F_HOLD)}
<p>الطائرة المنتظرة فوق SAX مفصولة عن طائرة مستقرة على مسار بمسافة <b>20 DME إذا كانت تلك الطائرة متجهة نحو منطقة الانتظار</b>، أو <b>10 DME إذا كانت مبتعدة</b> عنها.</p>
${keyA(['الحدود: ATSP 7300-1-1 القسم 1300، إضافة إلى فصل الانتظار والأقواس والـ SID في الدليل.', 'الرأسي 1000 قدم؛ ولا يُعاد تخصيص مستوى إلا بعد الإبلاغ بإخلائه.', 'الانتظار فوق SAX مقابل حركة على مسار: 20 DME نحوه و10 DME مبتعدة.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏4.5.1–4.5.2؛ ووثيقة ICAO 4444.')}` },
        bank: [
          { id: 'a', q: 'Which document governs the separation minima, apart from the manual\'s holding, arc and SID separations?', o: ['ICAO Annex 2', 'Saudi ATSP 7300-1-1, section 1300', 'The LOA with ACC', 'The aerodrome manual'], a: 1, why: 'Manual 4.5.1.' },
          { id: 'b', q: 'An aircraft holds over SAX at 7000 ft. Another at 7000 ft flies inbound on the KASER radial. From what distance is it no longer separated by holding separation?', o: ['Inside 30 DME', 'Inside 20 DME', 'Inside 10 DME', 'Inside 15 DME'], a: 1, why: 'Towards the holding area: 20 DME.' },
          { id: 'c', q: 'A departure flying away from SAX at the level of an aircraft holding over SAX is separated by holding separation at:', o: ['5 DME', '10 DME', '20 DME', '25 DME'], a: 1, why: 'Away from the holding area: 10 DME.' },
          { id: 'd', q: 'Two departures on tracks diverging by 45° immediately after take-off need:', o: ['1 minute', '2 minutes', '5 minutes', '10 minutes'], a: 0, why: 'Doc 4444 5.6.' },
          { id: 'e', q: 'DME longitudinal separation on the same track, same DME, leader not faster:', o: ['10 NM', '15 NM', '20 NM', '5 NM'], a: 2, why: 'Doc 4444: 20 NM (10 NM with leader 20 kt faster).' },
          { id: 'f', q: 'May you clear an aircraft to 6000 ft when the aircraft below has been cleared down from 6000 ft but has not reported leaving it?', o: ['Yes, the clearance is enough', 'No, only after it reports leaving 6000 ft', 'Yes, if both are in the hold', 'Yes, with a speed restriction'], a: 1, why: 'Procedural control: the level must be reported vacated.' },
        ],
      },
      {
        id: 'M4L2', title: 'DME arc and geographical separation', min: 20,
        objectives: ['Apply DME arc separation', 'Apply the geographical track separation table', 'Apply the SID geographical separations'],
        body: `
<h3>DME arc separation (4.5.3)</h3>
<p>Lateral separation using DME arcs applies between aircraft on arcs, tracks and holding patterns based on the same facility (SAX). <b>The aircraft must have reported on its arc, track or holding pattern before the separation is applied.</b></p>
${table(['Between', 'Minimum'], [['Two DME arcs', '10 DME or more apart'], ['A DME arc and the holding area', '10 DME or more from the holding area boundary'], ['A DME arc and a track', '25 DME from the arc when flying towards it; 10 DME when flying away']])}
<h3>Geographical track separation (4.5.4.1)</h3>
${fig('4.2', 'Angle between SAX radials and the minimum DME.', F_GEO)}
<p>Two aircraft on SAX radials are separated when both are at or beyond the DME for the angle between their tracks: 15° → 40 DME · 20° → 30 · 25° → 25 · 30° → 21 · 35° → 18 · 40° → 16 · 45°–135° → 15.</p>
<h3>SID geographical separation (4.5.4.2–4.5.4.3)</h3>
<ul><li>Not applied between arrivals and departures once the arrival has entered the SAX hold.</li>
<li><b>SID Charlie is separated from an arrival on SAX R-160 making the instrument approach</b>; SID Delta from an arrival on R-340 making the approach.</li>
<li>Charlie: DERBI1C/ISLAM1C are separated from GINDI1C, KASER1C, DUNGU1C and from arrivals via R775 after crossing SAX R-331; GINDI1C/KASER1C/DUNGU1C from IKRAM1C, DERBI1C, ISLAM1C and R775 arrivals after crossing R-281; IKRAM1C/DERBI1C/ISLAM1C from arrivals via V31 and G650 once on the 15 DME arc.</li>
<li>Delta: separated from arrivals via B544 once on the 15 DME arc; DERBI1D/ISLAM1D from KASER1D, DUNGU1D, IKRAM1D and G650 arrivals after crossing R-132, and from V31 arrivals after R-115; all except IKRAM1D from R775 arrivals once on the 15 DME arc.</li></ul>
${key(['Arc separation needs the aircraft to have reported on its arc, track or hold.', 'Arcs 10 DME apart; arc to holding area 10 DME; arc to track 25 towards / 10 away.', 'Geographical: the bigger the angle, the closer to SAX — 45° and more: 15 DME.', 'SIDs are separated from arrivals making the approach on R-160 (Charlie) / R-340 (Delta).'])}
${src('Source: APP Procedural Operating Manual v2.0, 4.5.3–4.5.4.')}`,
        ar: { title: 'فصل أقواس DME والفصل الجغرافي', objectives: ['تطبيق فصل أقواس DME', 'تطبيق جدول الفصل الجغرافي للمسارات', 'تطبيق الفصل الجغرافي للـ SID'],
          body: `
<h3>فصل أقواس DME (‏4.5.3)</h3>
<p>يُطبَّق الفصل الجانبي بأقواس DME بين الطائرات على أقواس ومسارات وأنماط انتظار مبنية على نفس المحطة (SAX). <b>ويجب أن تكون الطائرة قد أبلغت أنها على قوسها أو مسارها أو انتظارها قبل تطبيق الفصل.</b></p>
${table(['بين', 'الحد الأدنى'], [['قوسا DME', '10 DME أو أكثر بينهما'], ['قوس DME ومنطقة الانتظار', '10 DME أو أكثر من حد منطقة الانتظار'], ['قوس DME ومسار', '25 DME من القوس عند الاتجاه نحوه؛ و10 DME عند الابتعاد عنه']])}
<h3>الفصل الجغرافي للمسارات (‏4.5.4.1)</h3>
${figA('4.2', 'الزاوية بين أشعة SAX والحد الأدنى من DME.', F_GEO)}
<p>تكون طائرتان على أشعة SAX مفصولتين إذا كانت كلتاهما عند أو أبعد من مسافة DME المقابلة للزاوية بين مساريهما: ‏15° ← 40 DME · ‏20° ← 30 · ‏25° ← 25 · ‏30° ← 21 · ‏35° ← 18 · ‏40° ← 16 · ‏45°–135° ← 15.</p>
<h3>الفصل الجغرافي للـ SID (‏4.5.4.2–4.5.4.3)</h3>
<ul><li>لا يُطبق بين القادمين والمغادرين بعد دخول القادم انتظار SAX.</li>
<li><b>SID Charlie مفصول عن القادم على R-160 الذي ينفّذ الاقتراب الآلي</b>؛ وSID Delta عن القادم على R-340 الذي ينفّذ الاقتراب.</li>
<li>Charlie: ‏DERBI1C و ISLAM1C مفصولان عن GINDI1C و KASER1C و DUNGU1C وعن القادمين عبر R775 بعد عبور R-331؛ و GINDI1C و KASER1C و DUNGU1C عن IKRAM1C و DERBI1C و ISLAM1C وقادمي R775 بعد عبور R-281؛ و IKRAM1C و DERBI1C و ISLAM1C عن القادمين عبر V31 و G650 بعد الاستقرار على قوس 15 DME.</li>
<li>Delta: مفصول عن القادمين عبر B544 بعد الاستقرار على قوس 15؛ و DERBI1D و ISLAM1D عن KASER1D و DUNGU1D و IKRAM1D وقادمي G650 بعد عبور R-132، وعن قادمي V31 بعد R-115؛ والجميع عدا IKRAM1D عن قادمي R775 بعد الاستقرار على قوس 15.</li></ul>
${keyA(['فصل الأقواس يحتاج إبلاغ الطائرة بأنها على قوسها أو مسارها أو انتظارها.', 'قوسان بينهما 10 DME؛ قوس ومنطقة انتظار 10 DME؛ قوس ومسار 25 نحوه / 10 مبتعدة.', 'الجغرافي: كلما كبرت الزاوية قربت المسافة من SAX — 45° فأكثر: 15 DME.', 'الـ SID مفصول عن القادم المنفّذ للاقتراب على R-160 (‏Charlie) / R-340 (‏Delta).'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏4.5.3–4.5.4.')}` },
        bank: [
          { id: 'a', q: 'Two aircraft on SAX radials 30° apart, same level. From what distance are they separated geographically?', o: ['Both at or beyond 15 DME', 'Both at or beyond 21 DME', 'Both at or beyond 30 DME', 'Both at or beyond 40 DME'], a: 1, why: 'Table 4.5.4.1: 30° → 21 DME.' },
          { id: 'b', q: 'Tracks 90° apart need both aircraft at or beyond:', o: ['10 DME', '15 DME', '21 DME', '25 DME'], a: 1, why: '45°–135° → 15 DME.' },
          { id: 'c', q: 'Before DME arc separation can be applied, the aircraft must:', o: ['Be identified by radar', 'Have reported on their respective arc, track or holding pattern', 'Be at the same speed', 'Be above FL150'], a: 1, why: 'Manual 4.5.3.1.' },
          { id: 'd', q: 'Two departures on the 15 DME and the 25 DME arcs at the same level are:', o: ['Not separated', 'Separated (10 DME or more between arcs)', 'Separated only above 5000 ft', 'Separated only on SID Delta'], a: 1, why: 'Arc from arc: 10 DME or more.' },
          { id: 'e', q: 'A departure on SID Charlie and an arrival outbound on R-160 making the instrument approach are:', o: ['Separated by the SID geographical separation', 'Never separated', 'Separated only by 5 minutes', 'Separated only above 4000 ft'], a: 0, why: 'Manual 4.5.4.2 b.' },
          { id: 'f', q: 'An aircraft on a track flying towards the 15 DME arc must be how far from the arc?', o: ['10 DME', '15 DME', '20 DME', '25 DME'], a: 3, why: 'Arc from track: 25 DME towards, 10 DME away.' },
        ],
      },
    ],
  },
  {
    id: 'M5', title: 'Flight progress strips', ar: 'أشرطة تقدم الرحلات', ready: true,
    lessons: [
      {
        id: 'M5L1', title: 'Holders, editing and shorthand', min: 15,
        objectives: ['Use the strip holder colours', 'Edit strips according to the manual', 'Use the standard shorthand'],
        body: `
<p><b>In procedural control the strip board is your traffic picture.</b> What is not on the strip should not be used until verified.</p>
<h3>Holders</h3>
<p>Red for arrivals, blue for departures, black for other traffic.</p>
<h3>Editing (5.2)</h3>
<ul><li>No erasures: strike the old entry with a single line and write the new one.</li><li>Record events as they happen, while the pilot is speaking.</li><li>Record all data on the relevant strip, especially any deviation from the flight plan route or level.</li><li>Do not assume the strip is always correct; check for errors.</li></ul>
<h3>Shorthand (5.3)</h3>
${table(['Symbol', 'Meaning', 'Symbol', 'Meaning'], [['C', 'Coordination completed', 'COC', 'Cleared on course'], ['D', 'DME distance (D50 SAX)', 'H', 'Instructed to hold'], ['I / V / VA', 'ILS / VOR / visual approach', 'Q', 'QNH given'], ['X', 'Cross (with data)', 'Z', 'Delay not determined'], ['Ʌ', 'No delay expected', '↑ / ↓', 'Climb / descent (line across when maintaining)'], ['+ / −', 'At or above, after / at or below, before', '/', 'After passing (/150 COC)'], ['√', 'Information passed and acknowledged', 'C↑ / C↓', 'Coordination for climb / descent completed'], ['LC', 'Request level change en route', 'T0922+', 'Restriction below a line: release at 22 or after']])}
${key(['Red = arrivals, blue = departures, black = others.', 'No erasures: single strike-through, then the new entry.', 'Write it while the pilot speaks; verify before using.'])}
${src('Source: APP Procedural Operating Manual v2.0, 5.1–5.3.')}`,
        ar: { title: 'الحوامل والتعديل والاختصارات', objectives: ['استخدام ألوان حوامل الأشرطة', 'تعديل الأشرطة حسب الدليل', 'استخدام الاختصارات القياسية'],
          body: `
<p><b>في المراقبة الإجرائية لوحة الشرائط هي صورة الحركة لديك.</b> وما ليس على الشريط لا يُستخدم حتى يُتحقق منه.</p>
<h3>الحوامل</h3>
<p>أحمر للقادمين، وأزرق للمغادرين، وأسود لبقية الحركة.</p>
<h3>التعديل (‏5.2)</h3>
<ul><li>لا مسح: اشطب المدخل القديم بخط واحد واكتب الجديد.</li><li>سجّل الأحداث لحظة وقوعها، أثناء كلام الطيار.</li><li>سجّل كل البيانات على الشريط المعني، خصوصاً أي انحراف عن مسار أو مستوى خطة الطيران.</li><li>لا تفترض أن الشريط صحيح دائماً؛ وتحقق من الأخطاء.</li></ul>
<h3>الاختصارات (‏5.3)</h3>
${table(['الرمز', 'المعنى', 'الرمز', 'المعنى'], [['C', 'اكتمل التنسيق', 'COC', 'مصرّح على المسار'], ['D', 'مسافة DME (‏D50 SAX)', 'H', 'طُلب منه الانتظار'], ['I / V / VA', 'اقتراب ILS / VOR / بصري', 'Q', 'أُعطي QNH'], ['X', 'عبور (مع البيانات)', 'Z', 'التأخير غير محدد'], ['Ʌ', 'لا تأخير متوقع', '↑ / ↓', 'صعود / هبوط (خط عرضي عند المحافظة على المستوى)'], ['+ / −', 'عند أو أعلى، بعد / عند أو أدنى، قبل', '/', 'بعد عبور (‏/150 COC)'], ['√', 'نُقلت المعلومة وأُقرّت', 'C↑ / C↓', 'اكتمل تنسيق الصعود / الهبوط'], ['LC', 'طلب تغيير المستوى على الطريق', 'T0922+', 'قيد تحت خط: الإطلاق عند 22 أو بعدها']])}
${keyA(['أحمر = قادمون، أزرق = مغادرون، أسود = غيرهم.', 'لا مسح: شطب بخط واحد ثم المدخل الجديد.', 'اكتب أثناء كلام الطيار؛ وتحقق قبل الاستخدام.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏5.1–5.3.')}` },
        bank: [
          { id: 'a', q: 'What colour is the strip holder for arrivals?', o: ['Blue', 'Red', 'Black', 'Yellow'], a: 1, why: 'Manual 5.1.' },
          { id: 'b', q: 'How do you change an entry on a strip?', o: ['Erase it', 'Strike it with a single line and write the new entry', 'Write over it', 'Use a new strip only'], a: 1, why: 'Manual 5.2.2.' },
          { id: 'c', q: 'The symbol "Z" means:', o: ['No delay expected', 'Delay not determined', 'Cleared on course', 'Cross'], a: 1, why: 'Manual 5.3.' },
          { id: 'd', q: '"/150 COC" means:', o: ['Climb to FL150', 'After passing FL150, cleared on course', 'Cross FL150 at 50', 'Hold at FL150'], a: 1, why: 'Manual 5.3.' },
          { id: 'e', q: 'When should you write a pilot\'s report on the strip?', o: ['At the end of the shift', 'While the pilot is speaking', 'Only when asked', 'After transfer'], a: 1, why: 'Manual 5.2.4.' },
          { id: 'f', q: '"T0922+" written below a line means:', o: ['Take-off at 0922 exactly', 'Release time 22 or after', 'Transfer at 22', 'Turn at 22 DME'], a: 1, why: 'Manual 5.3.' },
        ],
      },
      {
        id: 'M5L2', title: 'The strips and the boards', min: 15,
        objectives: ['Identify the main boxes of the departure, arrival and overflight strips', 'Manage the pending and active boards', 'Place a departure that conflicts with arrivals'],
        body: `
<h3>The strips (5.4–5.6)</h3>
${table(['Strip', 'Key boxes'], [['Departure', 'A1 ACID · B4 SSR · F airborne time · G1 flight plan level · G3 cleared level · K4 route · L clearances · M1 TMA exit point and estimate · M2 reports'], ['Arrival', 'D1 TMA entry point · E3 ATC estimate for SAX · F time over SAX (or hold entry above, exit below) · G3 cleared level(s) · H expected approach time, or Ʌ · I transfer of control point or time · M1 QNH'], ['Overflight', 'C pilot estimate over SAX · E1/E3 present point and ATC estimate · F actual time over SAX · H estimate over the exit point · I release point or time (from ACC) · M1 exit point']])}
<p>A diagonal line across boxes A1/A2 and B2–B4 shows that radio contact has been transferred.</p>
<h3>The boards (5.7)</h3>
${fig('5.1', 'The active board.', F_BOARD)}
<ul><li><b>Pending board:</b> expected traffic not yet under APP control — departures bay and arrivals bay, each in time order, earliest on top; overflights and local traffic at the bottom of the departures bay.</li>
<li><b>Active board:</b> traffic under APP control or shortly to be. Arrivals above the runway spacer in landing order (first to land nearest the spacer); departures below in time order (first to depart nearest).</li>
<li>A strip moves from pending to active when the handover is received from ACC or when TWR requests a release. When a release is passed, write the standard clearance on the strip. When TWR asks for two releases, move both and write <b>CFR</b> on the second; cross it out when released.</li>
<li>A departure that conflicts with arrivals is placed below the first conflicting arrival until clear of it, then above it, until it no longer conflicts with any arrival.</li>
<li>Cock a strip to the left when a control action is required, to the right when coordination is required. Remove a strip only when the aircraft has left APP airspace or landed.</li></ul>
${key(['Arrival strip: E3 estimate for SAX, H expected approach time, I transfer point.', 'Pending board → active board on handover from ACC or release request from TWR.', 'Arrivals above the spacer, departures below; a conflicting departure sits below the first conflicting arrival.', 'Cock left = control action, cock right = coordination.'])}
${src('Source: APP Procedural Operating Manual v2.0, 5.4–5.7.')}`,
        ar: { title: 'الأشرطة واللوحات', objectives: ['تحديد الخانات الرئيسية في أشرطة المغادرة والقدوم والعبور', 'إدارة لوحة الانتظار واللوحة النشطة', 'وضع شريط مغادرة يتعارض مع قادمين'],
          body: `
<h3>الأشرطة (‏5.4–5.6)</h3>
${table(['الشريط', 'الخانات الرئيسية'], [['المغادرة', 'A1 النداء · B4 رمز SSR · F وقت الإقلاع · G1 مستوى الخطة · G3 المستوى المصرّح · K4 المسار · L التصاريح · M1 نقطة الخروج وتقديرها · M2 التقارير'], ['القدوم', 'D1 نقطة الدخول · E3 تقدير المراقبة فوق SAX · F الوقت فوق SAX (أو دخول الانتظار أعلى والخروج أسفل) · G3 المستويات المصرّحة · H الوقت المتوقع للاقتراب أو Ʌ · I نقطة أو وقت نقل المسؤولية · M1 QNH'], ['العبور', 'C تقدير الطيار فوق SAX · E1/E3 النقطة الحالية وتقدير المراقبة · F الوقت الفعلي فوق SAX · H التقدير فوق نقطة الخروج · I نقطة أو وقت الإطلاق من ACC · M1 نقطة الخروج']])}
<p>الخط القطري عبر الخانات A1/A2 و B2–B4 يعني أن الاتصال اللاسلكي قد حُوّل.</p>
<h3>اللوحات (‏5.7)</h3>
${figA('5.1', 'اللوحة النشطة.', F_BOARD)}
<ul><li><b>لوحة الانتظار (Pending):</b> الحركة المتوقعة التي لم تصبح تحت مسؤولية APP — خانة مغادرين وخانة قادمين، كل منها حسب الوقت والأبكر في الأعلى؛ والعبور والحركة المحلية في أسفل خانة المغادرين.</li>
<li><b>اللوحة النشطة:</b> الحركة تحت مسؤولية APP أو التي ستصبح كذلك قريباً. القادمون فوق فاصل المدرج بترتيب الهبوط (الأول أقربهم إلى الفاصل)؛ والمغادرون تحته بترتيب الوقت (الأول أقربهم).</li>
<li>ينتقل الشريط من لوحة الانتظار إلى النشطة عند استلام التسليم من ACC أو عند طلب TWR للإطلاق. وعند الإطلاق يُكتب التصريح القياسي على الشريط. وإذا طلب TWR إطلاق طائرتين تُنقلان معاً ويُكتب <b>CFR</b> على الثانية ويُشطب عند إطلاقها.</li>
<li>المغادرة المتعارضة مع قادمين توضع تحت أول قادم متعارض حتى تبتعد عنه، ثم فوقه، حتى لا تتعارض مع أي قادم.</li>
<li>يُمال الشريط إلى اليسار عندما يلزم إجراء مراقبة، وإلى اليمين عندما يلزم تنسيق. ولا يُزال الشريط إلا عندما تغادر الطائرة مجال APP أو تهبط.</li></ul>
${keyA(['شريط القدوم: E3 تقدير SAX، و H الوقت المتوقع للاقتراب، و I نقطة النقل.', 'من لوحة الانتظار إلى النشطة عند التسليم من ACC أو طلب الإطلاق من TWR.', 'القادمون فوق الفاصل والمغادرون تحته؛ والمغادرة المتعارضة تحت أول قادم متعارض.', 'الإمالة يساراً = إجراء مراقبة، ويميناً = تنسيق.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏5.4–5.7.')}` },
        bank: [
          { id: 'a', q: 'On the arrival strip, box H holds:', o: ['The SSR code', 'The expected approach time, or Ʌ if no delay is expected', 'The QNH', 'The departure aerodrome'], a: 1, why: 'Manual 5.5.' },
          { id: 'b', q: 'On the active board, arrivals are placed:', o: ['Below the runway spacer', 'Above the runway spacer, first to land nearest the spacer', 'In alphabetical order', 'On the pending board'], a: 1, why: 'Manual 5.7.5.5.' },
          { id: 'c', q: 'TWR requests releases for two departures. You:', o: ['Move only the first strip', 'Move both strips to the active board and write CFR on the second', 'Leave both on the pending board', 'Release both together'], a: 1, why: 'Manual 5.7.5.3.' },
          { id: 'd', q: 'A strip cocked to the right means:', o: ['A control action is required', 'Coordination is required', 'The aircraft has landed', 'The strip is pending'], a: 1, why: 'Manual 5.7.4.1.' },
          { id: 'e', q: 'A departure conflicts with two arrivals. Where is its strip placed at first?', o: ['On top of all arrivals', 'Below the first conflicting arrival', 'On the pending board', 'Below all departures'], a: 1, why: 'Manual 5.7.5.6.' },
          { id: 'f', q: 'When is an arrival strip moved from the pending to the active board?', o: ['When the ACC estimate is received', 'When the handover is received from ACC', 'When the aircraft lands', 'When the pilot reports at SAX'], a: 1, why: 'Manual 5.7.5.1.' },
        ],
      },
    ],
  },
  {
    id: 'M6', title: 'Letters of agreement', ar: 'اتفاقيات التنسيق LOA', ready: true,
    lessons: [
      {
        id: 'M6L1', title: 'SACA ACC and Falcon Approach', min: 15,
        objectives: ['Apply the LOA with SACA ACC for inbound and outbound traffic', 'Apply the LOA with Falcon Approach'],
        body: `
<h3>Inbound from SACA ACC (6.1.1)</h3>
<ul><li>ACC passes an estimate for each arrival <b>at least 15 minutes</b> before the TMA entry point; APP reports the lowest vacant level to ACC.</li>
<li>ACC transfers traffic on the inbound airway <b>descending to FL160</b>; it may release higher than FL160 to keep vertical separation between arrivals from the same entry point. Traffic cruising below FL160 is released at its cruise level as coordinated.</li>
<li>The inbound release is given before the entry point, only when the aircraft is clear of conflicts and needs no more ACC clearances; communication is transferred no later than the TMA boundary.</li>
<li>APP shall not take an arrival off the airway or change its speed or heading unless it is at FL150 or below and within 60 DME.</li></ul>
<h3>Outbound to SACA ACC (6.1.2)</h3>
<ul><li>No pre-flight coordination and no estimate for departures; pass the <b>airborne time</b> as soon as possible after departure. Estimates are required for overflights coming from Falcon TMA or uncontrolled airspace, or after a CPL change.</li>
<li>Transfer of control at the TMA exit point (or earlier when useful), with the aircraft on the airway and maintaining its requested level if FL150 or below, climbing to FL150 if higher, or passing FL150 if a higher level was coordinated.</li>
<li>Do not transfer a departure to ACC before the airborne time has been passed; transfer communication no later than the TMA boundary.</li></ul>
<h3>Falcon Approach (6.2)</h3>
<ul><li>Outbound to Falcon: estimate at least <b>5 minutes</b> before the TMA boundary; transfer of control at <b>ISLAM</b>, maintaining level; inbound release at least 5 minutes before entering Falcon TMA (estimate and release may be one message).</li>
<li>Inbound from Falcon: Falcon passes the estimate and release at least 5 minutes before the entry point.</li></ul>
${key(['ACC: estimates 15 min before entry; arrivals descending to FL160 (higher only for vertical separation).', 'Departures: no estimate, pass the airborne time; transfer only after that.', 'Falcon: estimate and release 5 min before the boundary; transfer at ISLAM, maintaining level.'])}
${src('Source: APP Procedural Operating Manual v2.0, 6.1–6.2.')}`,
        ar: { title: 'SACA ACC و Falcon Approach', objectives: ['تطبيق اتفاقية التنسيق مع SACA ACC للحركة الداخلة والخارجة', 'تطبيق اتفاقية التنسيق مع Falcon Approach'],
          body: `
<h3>الداخل من SACA ACC (‏6.1.1)</h3>
<ul><li>يُرسل ACC تقديراً لكل قادم <b>قبل 15 دقيقة على الأقل</b> من نقطة الدخول؛ ويُبلغ APP مركز ACC بأدنى مستوى شاغر.</li>
<li>يسلّم ACC الحركة على الممر الداخل <b>نازلة إلى FL160</b>؛ وقد يطلقها أعلى من FL160 للمحافظة على الفصل الرأسي بين القادمين من نفس نقطة الدخول. والحركة التي تطير تحت FL160 تُطلق على مستوى طيرانها كما نُسّق.</li>
<li>يُعطى الإطلاق الداخل قبل نقطة الدخول، فقط عندما تكون الطائرة خالية من التعارض ولا تحتاج تصاريح أخرى من ACC؛ ويُحوّل الاتصال في موعد أقصاه حد TMA.</li>
<li>لا يُخرج APP القادم عن الممر ولا يغيّر سرعته أو اتجاهه إلا إذا كان على FL150 أو أدنى وضمن 60 DME.</li></ul>
<h3>الخارج إلى SACA ACC (‏6.1.2)</h3>
<ul><li>لا تنسيق قبل الإقلاع ولا تقدير للمغادرات؛ يُرسل <b>وقت الإقلاع</b> في أقرب وقت. ويلزم التقدير للعبور القادم من Falcon TMA أو من مجال غير مراقب، أو بعد تغيير خطة الطيران.</li>
<li>نقل المسؤولية عند نقطة الخروج (أو قبلها عند الفائدة)، والطائرة على الممر محافظة على مستواها المطلوب إن كان FL150 أو أدنى، أو صاعدة إلى FL150 إن كان أعلى، أو عابرة FL150 إن نُسّق مستوى أعلى.</li>
<li>لا تُحوّل المغادرة إلى ACC قبل إرسال وقت الإقلاع؛ ويُحوّل الاتصال في موعد أقصاه حد TMA.</li></ul>
<h3>Falcon Approach (‏6.2)</h3>
<ul><li>الخارج إلى Falcon: تقدير قبل <b>5 دقائق</b> على الأقل من حد TMA؛ ونقل المسؤولية عند <b>ISLAM</b> والطائرة محافظة على مستواها؛ والإطلاق قبل 5 دقائق على الأقل من دخول Falcon TMA (يمكن جمع التقدير والإطلاق في رسالة واحدة).</li>
<li>الداخل من Falcon: يُرسل Falcon التقدير والإطلاق قبل 5 دقائق على الأقل من نقطة الدخول.</li></ul>
${keyA(['ACC: التقديرات قبل 15 دقيقة من الدخول؛ والقادمون نازلون إلى FL160 (أعلى فقط للفصل الرأسي).', 'المغادرات: لا تقدير، أرسل وقت الإقلاع؛ والتحويل بعده فقط.', 'Falcon: التقدير والإطلاق قبل 5 دقائق من الحد؛ والنقل عند ISLAM محافظة على المستوى.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏6.1–6.2.')}` },
        bank: [
          { id: 'a', q: 'ACC passes the estimate for each arrival at least:', o: ['5 minutes before the entry point', '10 minutes before the entry point', '15 minutes before the entry point', '30 minutes before the entry point'], a: 2, why: 'LOA 6.1.1.2 a.' },
          { id: 'b', q: 'ACC normally transfers arrivals:', o: ['Level at FL200', 'On the inbound airway, descending to FL160', 'Over SAX at 5000 ft', 'At 13000 ft'], a: 1, why: 'LOA 6.1.1.3 a.' },
          { id: 'c', q: 'What coordination does APP pass to ACC for a departure?', o: ['An estimate 15 minutes before', 'The airborne time as soon as possible', 'Nothing at all', 'The EAT'], a: 1, why: 'LOA 6.1.2.2.' },
          { id: 'd', q: 'A departure requests FL290. At transfer of control to ACC it should be:', o: ['Maintaining FL290', 'Climbing to FL150 (or passing FL150 if a higher level was coordinated)', 'Level at 13000 ft', 'Descending'], a: 1, why: 'LOA 6.1.2.3 b.' },
          { id: 'e', q: 'Where is the transfer of control point to Falcon Approach?', o: ['GINDI', 'ISLAM', 'SAX', 'KASER'], a: 1, why: 'LOA 6.2.1.3 a.' },
          { id: 'f', q: 'APP must pass the estimate to Falcon at least:', o: ['2 minutes before the TMA boundary', '5 minutes before the TMA boundary', '15 minutes before take-off', '10 minutes after take-off'], a: 1, why: 'LOA 6.2.1.2.' },
        ],
      },
      {
        id: 'M6L2', title: 'SACA Tower and missed approaches', min: 15,
        objectives: ['Apply the LOA with SACA Tower for departures and arrivals', 'Handle a missed approach with departures'],
        body: `
<h3>Departures (6.3.1)</h3>
<ul><li>Parallel departures are not authorized; every departure is subject to ATC clearance and <b>release from APP</b>. TWR ensures wake turbulence separation and separation of VFR departures before transfer.</li>
<li>TWR passes airborne times on all IFR departures and advises APP of aerodrome traffic in the CTR.</li>
<li>Transfer of control at the CTR boundary; TWR transfers communication as soon as the departure is clear of traffic, or before it leaves the CTR, whichever is earlier. VFR departures are transferred over the Football Stadium, not above 2500 ft.</li></ul>
<h3>Arrivals (6.3.2)</h3>
<ul><li>APP releases <b>only one IFR arrival at a time</b> to TWR.</li>
<li>APP passes the estimate for every arrival at least 15 minutes before SAX (before the exercise starts).</li>
<li>APP passes the <b>inbound release</b> when the aircraft starts the procedure turn, and transfers control on the localizer <b>not less than 10 NM</b> final.</li>
<li>The arrival is told to contact TWR when established on final 10 NM or more from touchdown, and <b>only after TWR has acknowledged the inbound release</b>.</li></ul>
<h3>Missed approaches (6.3.2.5)</h3>
<p>TWR advises APP of the missed approach. TWR separates it from local traffic; <b>APP separates it from departing aircraft</b>. Example: NAS136 misses runway 34C and climbs on R-338 to SENAN at 3000 ft while NAS755 climbs on SID Charlie (R-306): the tracks are 32° apart, so they are not geographically separated until both are 21 DME or more — stop the departure below 3000 ft or hold it on the ground, then re-sequence the missed approach and revise the EATs.</p>
${key(['Every departure needs an APP release; TWR passes airborne times.', 'One IFR arrival at a time to TWR; inbound release at the procedure turn.', 'Contact TWR on final, 10 NM or more, only after the inbound release is acknowledged.', 'Missed approach: APP separates it from departures.'])}
${src('Source: APP Procedural Operating Manual v2.0, 6.3.')}`,
        ar: { title: 'برج SACA والاقتراب الفاشل', objectives: ['تطبيق اتفاقية التنسيق مع برج SACA للمغادرة والقدوم', 'التعامل مع اقتراب فاشل بوجود مغادرات'],
          body: `
<h3>المغادرة (‏6.3.1)</h3>
<ul><li>لا يُسمح بالإقلاع المتوازي؛ وكل مغادرة تخضع لتصريح المراقبة و<b>إطلاق من APP</b>. ويتأكد TWR من فصل الاضطراب الخلفي وفصل مغادرات VFR قبل التحويل.</li>
<li>يُرسل TWR أوقات الإقلاع لكل المغادرات IFR ويُبلغ APP بحركة المطار داخل CTR.</li>
<li>نقل المسؤولية عند حد CTR؛ ويحوّل TWR الاتصال بمجرد أن تخلو المغادرة من الحركة أو قبل مغادرتها CTR، أيهما أسبق. ومغادرات VFR تُحوّل فوق الملعب على ارتفاع لا يزيد عن 2500 قدم.</li></ul>
<h3>القدوم (‏6.3.2)</h3>
<ul><li>يطلق APP إلى TWR <b>قادماً IFR واحداً فقط في كل مرة</b>.</li>
<li>يُرسل APP تقدير كل قادم قبل 15 دقيقة على الأقل من SAX (قبل بدء التمرين).</li>
<li>يُرسل APP <b>الإطلاق الداخل</b> عندما تبدأ الطائرة الدوران الإجرائي، وينقل المسؤولية على الموجّه على مسافة <b>لا تقل عن 10 أميال</b> من النهائي.</li>
<li>يُطلب من القادم الاتصال بـ TWR عندما يستقر على النهائي على 10 أميال أو أكثر من نقطة الملامسة، و<b>فقط بعد أن يُقرّ TWR بالإطلاق الداخل</b>.</li></ul>
<h3>الاقتراب الفاشل (‏6.3.2.5)</h3>
<p>يُبلغ TWR مراقب APP بالاقتراب الفاشل. ويفصله TWR عن الحركة المحلية، و<b>يفصله APP عن الطائرات المغادرة</b>. مثال: NAS136 يقوم باقتراب فاشل من 34C ويصعد على R-338 إلى SENAN على 3000 قدم، بينما NAS755 يصعد على SID Charlie (‏R-306): الفرق بين المسارين 32°، فلا فصل جغرافي حتى تكونا على 21 DME أو أكثر — أوقف صعود المغادرة تحت 3000 قدم أو أبقها على الأرض، ثم أعد ترتيب الاقتراب الفاشل وعدّل أوقات EAT.</p>
${keyA(['كل مغادرة تحتاج إطلاقاً من APP؛ و TWR يرسل أوقات الإقلاع.', 'قادم IFR واحد في كل مرة إلى TWR؛ والإطلاق الداخل عند الدوران الإجرائي.', 'الاتصال بـ TWR على النهائي على 10 أميال أو أكثر، فقط بعد إقرار الإطلاق الداخل.', 'الاقتراب الفاشل: APP يفصله عن المغادرات.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏6.3.')}` },
        bank: [
          { id: 'a', q: 'When does APP pass the inbound release to TWR?', o: ['When the aircraft enters the TMA', 'When the aircraft starts the procedure turn for the runway in use', 'At 4 NM final', 'After landing'], a: 1, why: 'LOA 6.3.2.3 b.' },
          { id: 'b', q: 'An arrival is told to contact TWR:', o: ['Over SAX', 'On final, 10 NM or more from touchdown, after TWR acknowledged the inbound release', 'At 2 NM final', 'Before the procedure turn'], a: 1, why: 'LOA 6.3.2.4.' },
          { id: 'c', q: 'How many IFR arrivals may APP release to TWR at the same time?', o: ['One', 'Two', 'Three', 'As many as the stack'], a: 0, why: 'LOA 6.3.2.1 a.' },
          { id: 'd', q: 'Who separates a missed approach aircraft from departing aircraft?', o: ['TWR', 'APP', 'ACC', 'The pilot'], a: 1, why: 'LOA 6.3.2.5 c.' },
          { id: 'e', q: 'Where is the transfer of control point from TWR to APP for departures?', o: ['The runway threshold', 'The CTR boundary', 'SAX', '4000 ft'], a: 1, why: 'LOA 6.3.1.3 a.' },
          { id: 'f', q: 'A missed approach from 34C (R-338, 3000 ft) and a SID Charlie departure (R-306) climbing through 3000 ft near the airport are:', o: ['Geographically separated', 'Not separated until both are 21 DME or more — APP must act', 'Separated by the SID rule', 'TWR\'s problem only'], a: 1, why: '32° between tracks → 21 DME (table 4.5.4.1); APP separates missed approaches from departures.' },
        ],
      },
    ],
  },
];
