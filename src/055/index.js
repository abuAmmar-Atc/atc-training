// 055 Area Control Procedural — theory, to ICAO standards (Annex 2, Annex 11, Doc 4444 ch. 4, 5, 10, 11, 15).
// The practical sector (ACS North) is used for examples only; the minima taught are the ICAO PANS-ATM values.
import { fig, figA, key, keyA, en, table, src, flow, svg, spread, NAVY, BLUE, GR, OR, OK, RED } from '../lib/kit.js';

const F_SEMI = svg(680, 200,
  `<circle cx="200" cy="100" r="80" fill="#f3f7fc" stroke="${NAVY}"/><path d="M200,20 A80,80 0 0 1 200,180 Z" fill="#eaf2fb" stroke="${BLUE}"/>` +
  `<text x="290" y="100" font-size="13" font-weight="700" fill="${BLUE}">000°–179°</text><text x="290" y="117" font-size="11" fill="${BLUE}">odd</text>` +
  `<text x="110" y="100" text-anchor="end" font-size="13" font-weight="700" fill="${OR}">180°–359°</text><text x="110" y="117" text-anchor="end" font-size="11" fill="${OR}">even</text>` +
  `<text x="200" y="14" text-anchor="middle" font-size="11" fill="${NAVY}">magnetic track</text>` +
  `<g transform="translate(400 30)"><rect width="260" height="140" rx="6" fill="#fff" stroke="${GR}"/>` +
  `<text x="14" y="22" font-size="12" font-weight="700" fill="${NAVY}">IFR cruising levels (Annex 2, App. 3)</text>` +
  `<text x="14" y="46" font-size="11.5" fill="${NAVY}">East: FL010, 030 … 270, 290 … 410, 450, 490</text>` +
  `<text x="14" y="68" font-size="11.5" fill="${NAVY}">West: FL020, 040 … 280, 300 … 400, 430, 470</text>` +
  `<text x="14" y="94" font-size="11.5" fill="${NAVY}">RVSM FL290–FL410: 1000 ft</text>` +
  `<text x="14" y="116" font-size="11.5" fill="${NAVY}">Above FL410: 2000 ft</text></g>`, 'The semicircular rule');

const F_MNT = svg(680, 150,
  `<line x1="40" y1="70" x2="640" y2="70" stroke="${NAVY}" stroke-width="2"/>` +
  `<circle cx="480" cy="70" r="7" fill="${BLUE}"/><text x="480" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="${BLUE}">leader M0.82</text>` +
  `<circle cx="180" cy="70" r="7" fill="${OR}"/><text x="180" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="${OR}">follower M0.78</text>` +
  `<line x1="180" y1="95" x2="480" y2="95" stroke="${GR}" stroke-dasharray="4 3"/><text x="330" y="112" text-anchor="middle" font-size="12" fill="${NAVY}">leader faster by M0.04 → 7 minutes (instead of 10)</text>` +
  `<text x="10" y="140" font-size="11" fill="${GR}">Mach number technique, same track, same level, both maintaining their assigned Mach.</text>`, 'The Mach number technique');

const F_LAT = svg(680, 210,
  `<circle cx="120" cy="170" r="5" fill="${NAVY}"/><text x="120" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="${NAVY}">VOR</text>` +
  `<line x1="120" y1="170" x2="420" y2="40" stroke="${BLUE}" stroke-width="2"/><line x1="120" y1="170" x2="460" y2="120" stroke="${BLUE}" stroke-width="2"/>` +
  `<path d="M120,170 m${15 * 8 * Math.cos(-23.4 * Math.PI / 180)},${15 * 8 * Math.sin(-23.4 * Math.PI / 180)} A120,120 0 0 1 ${120 + 120 * Math.cos(-8.4 * Math.PI / 180)},${170 + 120 * Math.sin(-8.4 * Math.PI / 180)}" fill="none" stroke="${OR}" stroke-dasharray="4 3"/>` +
  `<text x="270" y="178" font-size="11" fill="${OR}">≥15°, one aircraft ≥15 NM</text>` +
  `<g transform="translate(470 30)"><rect width="200" height="110" rx="6" fill="#fff" stroke="${GR}"/><text x="12" y="22" font-size="12" font-weight="700" fill="${NAVY}">Doc 4444, 5.4.1.2</text>` +
  `<text x="12" y="46" font-size="11.5" fill="${NAVY}">VOR: 15° and 15 NM</text><text x="12" y="68" font-size="11.5" fill="${NAVY}">NDB: 30° and 15 NM</text><text x="12" y="90" font-size="11.5" fill="${NAVY}">Dead reckoning: 45° and 15 NM</text></g>`, 'Lateral separation from the same navigation aid');

const M = [
  {
    id: 'M1', title: 'The area control centre', ar: 'مركز مراقبة المنطقة', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'Area control service and the FIR', min: 15,
        objectives: ['Describe the area control service and its airspace', 'Distinguish FIR, UIR, CTA and airways', 'State what procedural control relies on'],
        body: `
<p><b>Area control service</b> is the air traffic control service for controlled flights in control areas (Annex 11). An area control centre (ACC) provides it, together with flight information and alerting services, in its flight information region (FIR).</p>
${table(['Term', 'Meaning'], [['FIR', 'Airspace of defined dimensions where flight information service and alerting service are provided'], ['UIR', 'Upper flight information region, where a State divides its FIR vertically'], ['CTA', 'Control area: controlled airspace extending upwards from a specified limit above the earth'], ['Airway', 'A control area or part of one in the form of a corridor'], ['ATS route', 'A specified route designed for channelling traffic (airways, advisory routes, RNAV routes)']])}
<h3>Procedural control</h3>
<p>Without surveillance, the controller knows where an aircraft is from its <b>flight plan, estimates and position reports</b>, recorded on flight progress strips. Separation is <b>vertical, longitudinal (time or distance) or lateral</b>, established by clearances that will keep the aircraft apart even if the controller does not hear from them for a while. Planning ahead is everything: conflicts are found on the strips, minutes before the aircraft meet.</p>
${key(['ACC: area control, flight information and alerting in the FIR.', 'FIR, UIR, CTA, airways and ATS routes.', 'Procedural control: flight plan + estimates + reports on strips; vertical, longitudinal or lateral separation.'])}
${src('Sources: ICAO Annex 11, ch. 1–3; Doc 4444, ch. 4–5.')}`,
        ar: { title: 'خدمة مراقبة المنطقة و FIR', objectives: ['وصف خدمة مراقبة المنطقة ومجالها الجوي', 'التمييز بين FIR و UIR و CTA والممرات الجوية', 'ذكر ما تعتمد عليه المراقبة الإجرائية'],
          body: `
<p><b>خدمة مراقبة المنطقة</b> هي خدمة المراقبة الجوية للرحلات المراقبة في مناطق المراقبة (الملحق 11). ويقدمها مركز مراقبة المنطقة (ACC) مع خدمة المعلومات والإنذار في منطقة معلومات الطيران (FIR) الخاصة به.</p>
${table(['المصطلح', 'المعنى'], [['FIR', 'مجال جوي محدد الأبعاد تُقدم فيه خدمة معلومات الطيران وخدمة الإنذار'], ['UIR', 'منطقة معلومات الطيران العليا، حيث تقسم الدولة FIR رأسياً'], ['CTA', 'منطقة مراقبة: مجال مراقب يمتد إلى الأعلى من حد محدد فوق الأرض'], ['الممر الجوي', 'منطقة مراقبة أو جزء منها على شكل ممر'], ['طريق ATS', 'طريق محدد لتوجيه الحركة (ممرات، وطرق استشارية، وطرق RNAV)']])}
<h3>المراقبة الإجرائية</h3>
<p>بلا مراقبة رادارية يعرف المراقب موقع الطائرة من <b>خطة الطيران والتقديرات وتقارير الموقع</b> المسجلة على أشرطة تقدم الرحلات. والفصل <b>رأسي أو طولي (بالزمن أو المسافة) أو جانبي</b>، يُوجد بتصاريح تُبقي الطائرات متباعدة حتى لو لم يسمع المراقب منها لفترة. والتخطيط المسبق هو كل شيء: تُكتشف التعارضات على الأشرطة قبل دقائق من التقاء الطائرات.</p>
${keyA(['ACC: مراقبة المنطقة والمعلومات والإنذار في FIR.', 'FIR و UIR و CTA والممرات وطرق ATS.', 'المراقبة الإجرائية: خطة الطيران + التقديرات + التقارير على الأشرطة؛ وفصل رأسي أو طولي أو جانبي.'])}
${src('المصادر: الملحق 11 الفصول 1–3؛ Doc 4444 الفصلان 4–5.')}` },
        bank: [
          { id: 'a', q: 'Which unit provides area control service?', o: ['Aerodrome control tower', 'Area control centre', 'Approach control unit', 'Flight information centre only'], a: 1, why: 'Annex 11.' },
          { id: 'b', q: 'A FIR is airspace where:', o: ['Only VFR is allowed', 'Flight information service and alerting service are provided', 'Radar is always available', 'Military flights only'], a: 1, why: 'Annex 11 definition.' },
          { id: 'c', q: 'An airway is:', o: ['A control area in the form of a corridor', 'A runway', 'A VFR route only', 'A danger area'], a: 0, why: 'Annex 11.' },
          { id: 'd', q: 'In procedural control, the aircraft\'s position is known from:', o: ['The radar display', 'Flight plan, estimates and position reports', 'ADS-B', 'Pilot\'s guess'], a: 1, why: 'Procedural basics.' },
          { id: 'e', q: 'Which is NOT a form of procedural separation?', o: ['Vertical', 'Longitudinal', 'Lateral', 'Surveillance 5 NM'], a: 3, why: 'Surveillance separation needs a surveillance system.' },
          { id: 'f', q: 'A UIR is:', o: ['An upper flight information region', 'A runway in use', 'A military zone', 'A holding area'], a: 0, why: 'Vertical division of a FIR.' },
        ],
      },
      {
        id: 'M1L2', title: 'ATS routes and letters of agreement', min: 15,
        objectives: ['Read ATS route designators', 'Use significant points and reporting points', 'Apply LOA conditions at the FIR boundary'],
        body: `
<h3>Routes and points</h3>
<p>ATS routes have designators such as <b>A</b>, <b>B</b>, <b>G</b>, <b>R</b> (regional networks), <b>L, M, N, P</b> (regional RNAV routes), <b>U</b> prefix for upper routes. Significant points are navigation aids or five-letter name-codes (e.g. RASAN); <b>compulsory reporting points</b> (solid triangle on charts) require a report; on-request points (open triangle) only when asked.</p>
<h3>Letters of agreement</h3>
<p>An LOA between two ACCs sets: the transfer of control points, the levels to use on each route (often by direction), the time for estimates (e.g. at least 20 minutes before the boundary), the longitudinal spacing at the boundary (e.g. 10 minutes same level), release and coordination procedures, and radio failure procedures.</p>
<h3>Applying it</h3>
<p>Aircraft that meet the LOA are accepted without further discussion. Anything else — a different level, a reduced spacing, a late estimate — must be coordinated and accepted by the next unit before the aircraft is transferred.</p>
${key(['Route designators and significant points; compulsory vs on-request reporting points.', 'LOA: transfer points, levels, estimate times, boundary spacing, procedures.', 'Coordinate anything that differs from the LOA.'])}
${src('Sources: ICAO Annex 11, Appendix 1–2; Doc 4444, ch. 10; Doc 8126 (AIS Manual).')}`,
        ar: { title: 'الطرق الجوية واتفاقيات التنسيق', objectives: ['قراءة رموز طرق ATS', 'استخدام النقاط المهمة ونقاط الإبلاغ', 'تطبيق شروط الاتفاقية عند حد FIR'],
          body: `
<h3>الطرق والنقاط</h3>
<p>لطرق ATS رموز مثل <b>A</b> و<b>B</b> و<b>G</b> و<b>R</b> (الشبكات الإقليمية)، و<b>L و M و N و P</b> (طرق RNAV الإقليمية)، والبادئة <b>U</b> للطرق العليا. والنقاط المهمة مساعدات ملاحة أو أسماء من خمسة أحرف (مثل RASAN)؛ و<b>نقاط الإبلاغ الإلزامية</b> (مثلث مصمت على الخرائط) تتطلب إبلاغاً؛ ونقاط الإبلاغ عند الطلب (مثلث مفرغ) فقط عند الطلب.</p>
<h3>اتفاقيات التنسيق</h3>
<p>تحدد الاتفاقية بين مركزين: نقاط نقل المسؤولية، والمستويات على كل طريق (غالباً حسب الاتجاه)، ووقت إرسال التقديرات (مثلاً قبل 20 دقيقة على الأقل من الحد)، والمسافة الطولية عند الحد (مثلاً 10 دقائق على نفس المستوى)، وإجراءات الإطلاق والتنسيق، وإجراءات فقدان الاتصال.</p>
<h3>التطبيق</h3>
<p>الطائرات المطابقة للاتفاقية تُقبل دون نقاش. وأي شيء آخر — مستوى مختلف، أو مسافة مخفضة، أو تقدير متأخر — يجب تنسيقه وقبوله من الوحدة التالية قبل التحويل.</p>
${keyA(['رموز الطرق والنقاط المهمة؛ ونقاط الإبلاغ الإلزامية مقابل عند الطلب.', 'الاتفاقية: نقاط النقل، والمستويات، وأوقات التقديرات، ومسافة الحد، والإجراءات.', 'نسّق أي شيء يختلف عن الاتفاقية.'])}
${src('المصادر: الملحق 11 الملحقان التذييليان 1–2؛ Doc 4444 الفصل 10؛ Doc 8126.')}` },
        bank: [
          { id: 'a', q: 'A solid triangle on an en-route chart marks:', o: ['An on-request reporting point', 'A compulsory reporting point', 'A VOR', 'A danger area'], a: 1, why: 'Chart symbology.' },
          { id: 'b', q: 'The prefix U on a route designator means:', o: ['Uncontrolled', 'Upper route', 'Unusable', 'Urgent'], a: 1, why: 'Annex 11 Appendix 1.' },
          { id: 'c', q: 'Which is normally in an LOA between two ACCs?', o: ['Transfer points, levels and estimate times', 'Controller rosters', 'Aircraft maintenance', 'Pilot licences'], a: 0, why: 'Coordination content.' },
          { id: 'd', q: 'An aircraft will cross the boundary 5 minutes behind another at the same level, but the LOA requires 10. You:', o: ['Transfer it anyway', 'Coordinate and get acceptance, or fix the spacing first', 'Tell the pilot to slow down without telling anyone', 'Ignore it'], a: 1, why: 'Coordinate differences.' },
          { id: 'e', q: 'An on-request reporting point requires a report:', o: ['Always', 'Only when ATC asks', 'Never', 'Only at night'], a: 1, why: 'Open triangle.' },
          { id: 'f', q: 'Significant points with five-letter name-codes are:', o: ['Navigation aids', 'Points not marked by a navigation aid', 'Airports', 'Frequencies'], a: 1, why: 'Name-codes.' },
        ],
      },
      {
        id: 'M1L3', title: 'Flight progress strips', min: 15,
        objectives: ['Prepare and display strips for a procedural sector', 'Record clearances and reports', 'Use the strips to find conflicts'],
        body: `
<p><b>In procedural control the strip board is the traffic picture.</b></p>
<h3>The strips</h3>
<p>One strip per aircraft per reporting point (or per sector) shows: callsign, type and wake category, SSR code, true airspeed, route, flight plan level, cleared level, estimate and actual time over the point, and the next point. Strips for the same point are held in a bay for that point, ordered by time.</p>
<h3>Recording</h3>
<ul><li>Write clearances and reports as they happen; strike out the old value with one line.</li><li>Mark coordination (estimate received, level agreed, transfer done) with the unit's symbols.</li><li>Use colours or holders for direction or flight type as the unit prescribes.</li></ul>
<h3>Finding conflicts</h3>
<p>For each point, compare aircraft at the same or crossing levels: if their times over the point are closer than the longitudinal minimum, there is a conflict. Check aircraft changing level against every level they cross, and opposite-direction aircraft against the estimated passing time.</p>
${key(['One strip per aircraft per point; bays ordered by time.', 'Record everything as it happens; single strike-through.', 'Conflicts: same or crossing levels, times over the point closer than the minimum.'])}
${src('Sources: ICAO Doc 4444, 4.13 and Appendix 2; Doc 9426 (ATS Planning Manual).')}`,
        ar: { title: 'أشرطة تقدم الرحلات', objectives: ['إعداد الأشرطة وعرضها لقطاع إجرائي', 'تسجيل التصاريح والتقارير', 'استخدام الأشرطة لاكتشاف التعارضات'],
          body: `
<p><b>في المراقبة الإجرائية لوحة الأشرطة هي صورة الحركة.</b></p>
<h3>الأشرطة</h3>
<p>شريط لكل طائرة عند كل نقطة إبلاغ (أو لكل قطاع) يبين: النداء، والنوع وفئة الاضطراب، ورمز SSR، والسرعة الحقيقية، والمسار، ومستوى الخطة، والمستوى المصرّح، والوقت المقدّر والفعلي فوق النقطة، والنقطة التالية. وتُحفظ أشرطة النقطة الواحدة في خانة تلك النقطة مرتبة حسب الوقت.</p>
<h3>التسجيل</h3>
<ul><li>اكتب التصاريح والتقارير لحظة حدوثها؛ واشطب القيمة القديمة بخط واحد.</li><li>علّم التنسيق (استلام التقدير، الاتفاق على المستوى، إتمام النقل) برموز الوحدة.</li><li>استخدم الألوان أو الحوامل للاتجاه أو نوع الرحلة كما تحدد الوحدة.</li></ul>
<h3>اكتشاف التعارضات</h3>
<p>عند كل نقطة قارن الطائرات على نفس المستويات أو المستويات المتقاطعة: إذا كانت أوقاتها فوق النقطة أقرب من الحد الطولي فهناك تعارض. وراجع الطائرات المغيّرة للمستوى مقابل كل مستوى تعبره، والطائرات المتعاكسة مقابل وقت التقاطع المقدّر.</p>
${keyA(['شريط لكل طائرة عند كل نقطة؛ والخانات مرتبة حسب الوقت.', 'سجّل كل شيء لحظة حدوثه؛ والشطب بخط واحد.', 'التعارض: مستويات متساوية أو متقاطعة وأوقات فوق النقطة أقرب من الحد.'])}
${src('المصادر: Doc 4444 ‏4.13 والملحق التذييلي 2؛ Doc 9426.')}` },
        bank: [
          { id: 'a', q: 'In a procedural sector, strips for one reporting point are ordered by:', o: ['Callsign', 'Time over the point', 'Aircraft type', 'Level only'], a: 1, why: 'Time order.' },
          { id: 'b', q: 'Two aircraft at the same level will pass RASAN 4 minutes apart on the same track. With a 10-minute minimum this is:', o: ['Separated', 'A conflict', 'Not your problem', 'Fine if both report'], a: 1, why: 'Closer than the minimum.' },
          { id: 'c', q: 'How do you change a level written on a strip?', o: ['Erase it', 'Strike it out with one line and write the new one', 'Use a new strip', 'Write it on paper'], a: 1, why: 'Single strike-through.' },
          { id: 'd', q: 'An aircraft descending from FL350 to FL250 must be checked against:', o: ['Only FL250', 'Every level it will cross', 'Only FL350', 'Nothing'], a: 1, why: 'Level changes cross levels.' },
          { id: 'e', q: 'Which is NOT normally on a strip?', o: ['Callsign', 'Cleared level', 'Passenger names', 'Estimate over the point'], a: 2, why: 'Strip content.' },
          { id: 'f', q: 'Opposite-direction aircraft at the same level are checked against:', o: ['Their estimated passing time', 'Their departure time', 'Their speed only', 'Nothing'], a: 0, why: 'Opposite direction rule.' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'Position reports and flight progress', ar: 'تقارير الموقع وتقدم الرحلة', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'Position reports and estimates', min: 15,
        objectives: ['State the contents of a position report', 'Calculate estimates from ground speed', 'Check reports for consistency'],
        body: `
<h3>Position report (Doc 4444, 4.11)</h3>
${table(['Section', 'Contents', 'Example'], [['1', 'Aircraft identification', 'SVA123'], ['2', 'Position', 'RASAN'], ['3', 'Time', '45'], ['4', 'Level', 'FL350'], ['5', 'Next position and time over', 'KITAP 07'], ['6', 'Ensuing significant point', 'OBNIK']])}
<p>"SVA123, RASAN 45, FL350, estimating KITAP 07, next OBNIK."</p>
<h3>Estimates</h3>
<p>Time = distance ÷ ground speed. Example: 120 NM at 480 kt ground speed = 15 minutes. With a headwind of 40 kt on a TAS of 460 kt, ground speed is 420 kt and 105 NM take 15 minutes. Compare the pilot's estimate with your own: a difference of several minutes suggests a wrong point, a wrong time or a wrong speed — check.</p>
<h3>Reporting</h3>
<p>Reports are made over compulsory reporting points and when asked. Controllers may ask aircraft not to report ("omit position reports") when surveillance or ADS-C is available. The first report after transfer confirms that the aircraft is where you expected.</p>
${key(['Report: ID, position, time, level, next position and time, ensuing point.', 'Estimate = distance ÷ ground speed; compare with the pilot\'s.', 'A suspicious estimate is checked at once.'])}
${src('Sources: ICAO Doc 4444, 4.11; Annex 2, 3.6.3.')}`,
        ar: { title: 'تقارير الموقع والتقديرات', objectives: ['ذكر محتويات تقرير الموقع', 'حساب التقديرات من السرعة الأرضية', 'التحقق من اتساق التقارير'],
          body: `
<h3>تقرير الموقع (${en('Doc 4444 4.11')})</h3>
${table(['القسم', 'المحتوى', 'مثال'], [['1', 'نداء الطائرة', 'SVA123'], ['2', 'الموقع', 'RASAN'], ['3', 'الوقت', '45'], ['4', 'المستوى', 'FL350'], ['5', 'الموقع التالي ووقت المرور', 'KITAP 07'], ['6', 'النقطة المهمة اللاحقة', 'OBNIK']])}
<p>«${en('SVA123, RASAN 45, FL350, estimating KITAP 07, next OBNIK')}».</p>
<h3>التقديرات</h3>
<p>الوقت = المسافة ÷ السرعة الأرضية. مثال: 120 ميلاً بسرعة أرضية 480 عقدة = 15 دقيقة. ومع ريح أمامية 40 عقدة على سرعة حقيقية 460 عقدة تكون السرعة الأرضية 420 عقدة، و105 أميال تستغرق 15 دقيقة. وقارن تقدير الطيار بتقديرك: فرق بعدة دقائق يدل على نقطة أو وقت أو سرعة خاطئة — تحقق.</p>
<h3>الإبلاغ</h3>
<p>تُعطى التقارير فوق نقاط الإبلاغ الإلزامية وعند الطلب. وقد يطلب المراقب عدم الإبلاغ («${en('omit position reports')}») عند توفر المراقبة أو ADS-C. وأول تقرير بعد التحويل يؤكد أن الطائرة حيث توقعت.</p>
${keyA(['التقرير: النداء، الموقع، الوقت، المستوى، الموقع التالي ووقته، النقطة اللاحقة.', 'التقدير = المسافة ÷ السرعة الأرضية؛ وقارنه بتقدير الطيار.', 'التقدير المريب يُتحقق منه فوراً.'])}
${src('المصادر: Doc 4444 ‏4.11؛ الملحق 2 ‏3.6.3.')}` },
        bank: [
          { id: 'a', q: 'Which is part of a position report?', o: ['Fuel on board', 'Next position and estimated time over it', 'Passenger number', 'Destination weather'], a: 1, why: 'Doc 4444 4.11.2.' },
          { id: 'b', q: '120 NM at a ground speed of 480 kt takes:', o: ['10 minutes', '15 minutes', '20 minutes', '25 minutes'], a: 1, why: '120/480 h = 15 min.' },
          { id: 'c', q: 'TAS 460 kt, headwind 40 kt. Ground speed:', o: ['500 kt', '420 kt', '460 kt', '400 kt'], a: 1, why: '460 − 40.' },
          { id: 'd', q: 'The pilot\'s estimate differs from yours by 6 minutes. You:', o: ['Use the pilot\'s without question', 'Check it with the pilot', 'Use yours without question', 'Ignore both'], a: 1, why: 'Inconsistent data is checked.' },
          { id: 'e', q: 'Reports are required over:', o: ['Every navigation aid', 'Compulsory reporting points, and when asked', 'Only the FIR boundary', 'Nothing'], a: 1, why: 'Annex 2 3.6.3.' },
          { id: 'f', q: 'The last section of the position report is:', o: ['Level', 'The ensuing significant point', 'Time', 'Fuel'], a: 1, why: 'Doc 4444 4.11.2.' },
        ],
      },
      {
        id: 'M2L2', title: 'Revisions and updating strips', min: 15,
        objectives: ['Know when pilots must revise estimates', 'Update strips after a report', 'Pass revisions to other units'],
        body: `
<h3>Pilot revisions</h3>
<p>Annex 2 (3.6.2.2): if the estimate for the next reporting point, FIR boundary or destination is found to be in error by <b>more than 2 minutes</b> (or the value prescribed regionally), the pilot notifies a revised estimate. Pilots must also report a change of more than 5% in true airspeed (or as prescribed).</p>
<h3>Updating the board</h3>
<p>After each report: write the actual time over the point, the next estimate, and update the estimates on all following strips for that aircraft. Then re-check the bays: a new time may create a conflict with an aircraft that was clear before.</p>
<h3>Revisions to other units</h3>
<p>Changes to coordinated data — estimates (usually 3 minutes or more), levels, routes — are passed to the next unit before transfer. A late revision may mean the next unit cannot accept the spacing: hold or level-change the aircraft in your airspace.</p>
${key(['Pilot revises estimates that are wrong by more than 2 minutes.', 'After every report, update all following strips and re-check the bays.', 'Pass revisions to the next unit before transfer.'])}
${src('Sources: ICAO Annex 2, 3.6.2.2; Doc 4444, 4.11 and ch. 10.')}`,
        ar: { title: 'التعديلات وتحديث الأشرطة', objectives: ['معرفة متى يجب على الطيار تعديل التقديرات', 'تحديث الأشرطة بعد التقرير', 'إرسال التعديلات إلى الوحدات الأخرى'],
          body: `
<h3>تعديلات الطيار</h3>
<p>الملحق 2 (3.6.2.2): إذا تبين أن التقدير للنقطة التالية أو حد FIR أو الوجهة خاطئ بـ <b>أكثر من دقيقتين</b> (أو القيمة المحددة إقليمياً)، يُبلغ الطيار بتقدير معدّل. ويجب أيضاً الإبلاغ عن تغير أكثر من 5% في السرعة الحقيقية (أو كما يُحدد).</p>
<h3>تحديث اللوحة</h3>
<p>بعد كل تقرير: اكتب الوقت الفعلي فوق النقطة والتقدير التالي، وحدّث التقديرات على كل الأشرطة اللاحقة لتلك الطائرة. ثم أعد فحص الخانات: فقد يُحدث الوقت الجديد تعارضاً مع طائرة كانت خالية من قبل.</p>
<h3>التعديلات إلى الوحدات الأخرى</h3>
<p>التغييرات في البيانات المنسّقة — التقديرات (عادة 3 دقائق أو أكثر) والمستويات والمسارات — تُرسل إلى الوحدة التالية قبل التحويل. وقد يعني التعديل المتأخر أن الوحدة التالية لا تقبل المسافة: فأبقِ الطائرة في الانتظار أو غيّر مستواها في مجالك.</p>
${keyA(['يعدّل الطيار التقدير الخاطئ بأكثر من دقيقتين.', 'بعد كل تقرير حدّث كل الأشرطة اللاحقة وأعد فحص الخانات.', 'أرسل التعديلات إلى الوحدة التالية قبل التحويل.'])}
${src('المصادر: الملحق 2 ‏3.6.2.2؛ Doc 4444 ‏4.11 والفصل 10.')}` },
        bank: [
          { id: 'a', q: 'A pilot must revise an estimate when it is in error by more than (ICAO default):', o: ['1 minute', '2 minutes', '5 minutes', '10 minutes'], a: 1, why: 'Annex 2 3.6.2.2.' },
          { id: 'b', q: 'After a position report you:', o: ['Only write the time', 'Update all following strips and re-check the bays', 'Remove the strip', 'Do nothing'], a: 1, why: 'Keep the picture current.' },
          { id: 'c', q: 'Why re-check the bays after a revision?', o: ['A new time may create a conflict', 'To tidy the board', 'For the supervisor', 'No reason'], a: 0, why: 'New conflicts.' },
          { id: 'd', q: 'A revised estimate affects an aircraft already coordinated with the next ACC. You:', o: ['Keep it to yourself', 'Pass the revision before transfer', 'Tell the pilot to tell them', 'Wait until the boundary'], a: 1, why: 'Coordination.' },
          { id: 'e', q: 'Pilots must also report a change in TAS of more than:', o: ['1%', '5%', '10%', '20%'], a: 1, why: 'Annex 2 3.6.2.2 a.' },
          { id: 'f', q: 'The next unit cannot accept the new spacing. You:', o: ['Transfer anyway', 'Adjust in your airspace (hold or change level)', 'Cancel the flight plan', 'Ask the pilot to speed up without coordination'], a: 1, why: 'Fix it before transfer.' },
        ],
      },
      {
        id: 'M2L3', title: 'Conflict detection without surveillance', min: 20,
        objectives: ['Search the board systematically for conflicts', 'Classify conflicts by geometry', 'Choose the resolution and the time to act'],
        body: `
${flow(['Same point|compare times', 'Same level?|or crossing levels', 'Geometry|same / cross / opposite', 'Resolve|level, time, route'], 680, 120)}
<h3>A systematic search</h3>
<ol><li>For each reporting point, list the aircraft and their times and levels.</li><li>Same level (or levels crossed during a climb/descent) and times closer than the longitudinal minimum → conflict.</li><li>Opposite direction at the same level → conflict for the whole time they approach each other (vertical separation required from 10 minutes before to 10 minutes after the estimated passing, unless they have positively passed).</li><li>Crossing routes → treat as same track if the angle is less than 45°; check the time each will pass the crossing point.</li></ol>
<h3>Choosing a solution</h3>
<p>Vertical is the simplest (a different level, or a level change completed before the conflict). Time: speed, a hold, a delayed departure. Lateral: a different route. Act early enough that the clearance is complete before the minimum would be infringed, and allow for the time to reach the pilot.</p>
${key(['Search point by point: same or crossing levels, times closer than the minimum.', 'Opposite direction: vertical separation 10 minutes before and after passing.', 'Prefer vertical; act early enough to complete the change.'])}
${src('Source: ICAO Doc 4444, 5.4.2.')}`,
        ar: { title: 'اكتشاف التعارض بدون رادار', objectives: ['البحث المنهجي عن التعارضات في اللوحة', 'تصنيف التعارضات حسب الشكل الهندسي', 'اختيار الحل ووقت التصرف'],
          body: `
${figA('2.1', 'خطوات اكتشاف التعارض.', flow(['Same point|compare times', 'Same level?|or crossing levels', 'Geometry|same / cross / opposite', 'Resolve|level, time, route'], 680, 120))}
<h3>بحث منهجي</h3>
<ol><li>عند كل نقطة إبلاغ، اذكر الطائرات وأوقاتها ومستوياتها.</li><li>نفس المستوى (أو مستويات تُعبر أثناء الصعود/النزول) وأوقات أقرب من الحد الطولي ← تعارض.</li><li>الاتجاه المعاكس على نفس المستوى ← تعارض طوال اقترابهما (الفصل الرأسي مطلوب من 10 دقائق قبل إلى 10 دقائق بعد التقاطع المقدّر، ما لم يثبت أنهما تجاوزتا بعضهما).</li><li>المسارات المتقاطعة ← تُعامل كنفس المسار إذا كانت الزاوية أقل من 45°؛ وتحقق من وقت مرور كل منهما بنقطة التقاطع.</li></ol>
<h3>اختيار الحل</h3>
<p>الرأسي أبسط (مستوى مختلف، أو تغيير مستوى يكتمل قبل التعارض). والزمن: السرعة، أو الانتظار، أو تأخير الإقلاع. والجانبي: مسار مختلف. وتصرف مبكراً بما يكفي ليكتمل التصريح قبل خرق الحد، واحسب وقت الوصول إلى الطيار.</p>
${keyA(['ابحث نقطة بنقطة: مستويات متساوية أو متقاطعة وأوقات أقرب من الحد.', 'الاتجاه المعاكس: فصل رأسي 10 دقائق قبل التقاطع وبعده.', 'فضّل الرأسي؛ وتصرف مبكراً ليكتمل التغيير.'])}
${src('المصدر: Doc 4444 ‏5.4.2.')}` },
        bank: [
          { id: 'a', q: 'Opposite-direction aircraft at the same level need vertical separation from:', o: ['5 minutes before to 5 after passing', '10 minutes before to 10 minutes after the estimated passing', 'Only at the passing time', 'Never'], a: 1, why: 'Doc 4444 5.4.2.2.4.' },
          { id: 'b', q: 'Crossing tracks with an angle of less than 45° are treated as:', o: ['Same track', 'Opposite tracks', 'Separated', 'Lateral'], a: 0, why: 'Doc 4444 5.4.2.1.' },
          { id: 'c', q: 'The simplest procedural resolution is usually:', o: ['Vertical separation', 'A new route', 'A hold', 'Speed'], a: 0, why: 'Levels.' },
          { id: 'd', q: 'When should a resolution be issued?', o: ['When the aircraft meet', 'Early enough to be complete before the minimum would be infringed', 'After the next report', 'At the boundary'], a: 1, why: 'Plan ahead.' },
          { id: 'e', q: 'An aircraft descending through the level of another is checked:', o: ['Only at its cleared level', 'At every level it crosses, at the times it crosses them', 'Never', 'Only on the ground'], a: 1, why: 'Level changes.' },
          { id: 'f', q: 'The first step of a systematic search is:', o: ['Call the pilots', 'List aircraft, times and levels at each point', 'Change frequencies', 'Increase all speeds'], a: 1, why: 'Point by point.' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'Vertical separation', ar: 'الفصل الرأسي', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Level allocation and RVSM', min: 15,
        objectives: ['Apply the semicircular cruising levels', 'Apply the vertical separation minima', 'Allocate levels by direction'],
        body: `
${fig('3.1', 'The semicircular rule.', F_SEMI)}
<h3>Vertical separation minimum (Doc 4444, 5.3.2)</h3>
<ul><li><b>1000 ft</b> below FL290, and between FL290 and FL410 inclusive for RVSM-approved aircraft.</li><li><b>2000 ft</b> at or above FL290 when either aircraft is not RVSM-approved, and above FL410.</li></ul>
<h3>Cruising levels</h3>
<p>IFR flights in level cruising flight use the levels for their magnetic track: <b>000°–179° odd</b> (FL290, 310 … 410), <b>180°–359° even</b> (FL300, 320 … 400), unless otherwise indicated by ATC or the AIP (some States use a different direction rule on specific routes). Level allocation by direction makes opposite-direction traffic separated by default.</p>
${key(['1000 ft below FL290 and in RVSM airspace (approved aircraft); 2000 ft otherwise above FL290.', 'East (000–179): odd; west (180–359): even.', 'Direction-based levels separate opposite traffic by default.'])}
${src('Sources: ICAO Annex 2, Appendix 3; Doc 4444, 5.3.')}`,
        ar: { title: 'توزيع المستويات و RVSM', objectives: ['تطبيق مستويات الطيران نصف الدائرية', 'تطبيق حدود الفصل الرأسي', 'توزيع المستويات حسب الاتجاه'],
          body: `
${figA('3.1', 'قاعدة نصف الدائرة.', F_SEMI)}
<h3>حد الفصل الرأسي (${en('Doc 4444 5.3.2')})</h3>
<ul><li><b>1000 قدم</b> تحت FL290، وبين FL290 و FL410 شاملة للطائرات المعتمدة لـ RVSM.</li><li><b>2000 قدم</b> عند FL290 أو فوقه إذا كانت أي من الطائرتين غير معتمدة، وفوق FL410.</li></ul>
<h3>مستويات الطيران</h3>
<p>تستخدم رحلات IFR في الطيران المستوي المستويات حسب مسارها المغناطيسي: <b>000°–179° فردية</b> (FL290، 310 … 410)، و<b>180°–359° زوجية</b> (FL300، 320 … 400)، ما لم تحدد المراقبة أو AIP غير ذلك (بعض الدول تستخدم قاعدة اتجاه مختلفة على طرق محددة). وتوزيع المستويات حسب الاتجاه يجعل الحركة المتعاكسة مفصولة تلقائياً.</p>
${keyA(['1000 قدم تحت FL290 وفي مجال RVSM (للمعتمدة)؛ و2000 قدم غير ذلك فوق FL290.', 'شرقاً (000–179): فردي؛ وغرباً (180–359): زوجي.', 'المستويات حسب الاتجاه تفصل الحركة المتعاكسة تلقائياً.'])}
${src('المصادر: الملحق 2 الملحق التذييلي 3؛ Doc 4444 ‏5.3.')}` },
        bank: [
          { id: 'a', q: 'An IFR flight on magnetic track 090° in RVSM airspace may cruise at:', o: ['FL300', 'FL330', 'FL340', 'FL360'], a: 1, why: 'East: odd levels.' },
          { id: 'b', q: 'An IFR flight on magnetic track 250° may cruise at:', o: ['FL310', 'FL350', 'FL360', 'FL390'], a: 2, why: 'West: even levels.' },
          { id: 'c', q: 'Vertical separation between an RVSM and a non-RVSM aircraft at FL330 is:', o: ['1000 ft', '2000 ft', '500 ft', '4000 ft'], a: 1, why: 'Doc 4444 5.3.2.' },
          { id: 'd', q: 'Above FL410 the minimum is:', o: ['1000 ft', '2000 ft', '3000 ft', '4000 ft'], a: 1, why: 'Doc 4444 5.3.2.' },
          { id: 'e', q: 'Below FL290 the minimum is:', o: ['500 ft', '1000 ft', '2000 ft', '1500 ft'], a: 1, why: 'Doc 4444 5.3.2.' },
          { id: 'f', q: 'Why allocate levels by direction?', o: ['For fuel', 'Opposite-direction traffic is separated by default', 'For noise', 'For radar'], a: 1, why: 'Built-in separation.' },
        ],
      },
      {
        id: 'M3L2', title: 'Climb and descent through levels', min: 15,
        objectives: ['Apply the rules for assigning a vacated level', 'Know when to withhold the clearance', 'Use reports to confirm level changes'],
        body: `
<h3>Assigning a vacated level (Doc 4444, 5.3.4)</h3>
<p>An aircraft may be cleared to a level previously occupied by another aircraft <b>after the latter has reported vacating it</b>, except when:</p>
<ul><li>severe turbulence is known to exist;</li><li>the higher aircraft is cruise-climbing; or</li><li>the difference in aircraft performance could lead to a loss of separation.</li></ul>
<p>In these cases, withhold the clearance until the aircraft vacating the level has reported at or passing another level separated by the required minimum.</p>
<h3>Using reports</h3>
<p>Ask for the reports you need: "report leaving FL350", "report passing FL300", "report reaching FL250". Record each one on the strip. Do not assume a level change has happened because it was cleared — in procedural control the report is your evidence.</p>
<h3>Same-direction climb through</h3>
<p>When one aircraft climbs through the level of another on the same track, longitudinal separation must exist during the climb (see module 4), or the climb is delayed until it does.</p>
${key(['Reassign a level only after it is reported vacated.', 'Withhold in severe turbulence, cruise climb or big performance differences.', 'Ask for and record "leaving / passing / reaching" reports.'])}
${src('Source: ICAO Doc 4444, 5.3.4 and 5.4.2.2.3.')}`,
        ar: { title: 'الصعود والنزول عبر المستويات', objectives: ['تطبيق قواعد تخصيص مستوى مُخلى', 'معرفة متى يُحجب التصريح', 'استخدام التقارير لتأكيد تغيير المستوى'],
          body: `
<h3>تخصيص مستوى مُخلى (${en('Doc 4444 5.3.4')})</h3>
<p>يجوز تصريح طائرة إلى مستوى كانت تشغله طائرة أخرى <b>بعد أن تبلّغ الأخرى بإخلائه</b>، إلا عندما:</p>
<ul><li>يُعرف بوجود اضطراب شديد؛</li><li>أو تكون الطائرة الأعلى في صعود أثناء الطيران المستوي (cruise climb)؛</li><li>أو قد يؤدي فرق أداء الطائرتين إلى فقدان الفصل.</li></ul>
<p>وفي هذه الحالات يُحجب التصريح حتى تبلّغ الطائرة المُخلية بأنها عند أو تعبر مستوى آخر يفصله الحد المطلوب.</p>
<h3>استخدام التقارير</h3>
<p>اطلب التقارير التي تحتاجها: «${en('report leaving FL350')}»، «${en('report passing FL300')}»، «${en('report reaching FL250')}». وسجّل كل تقرير على الشريط. ولا تفترض حدوث تغيير المستوى لأنه صُرّح به — ففي المراقبة الإجرائية التقرير هو دليلك.</p>
<h3>الصعود عبر طائرة على نفس الاتجاه</h3>
<p>عندما تصعد طائرة عبر مستوى أخرى على نفس المسار، يجب أن يوجد فصل طولي أثناء الصعود (انظر الوحدة 4)، وإلا يؤجل الصعود حتى يوجد.</p>
${keyA(['لا يُعاد تخصيص المستوى إلا بعد الإبلاغ بإخلائه.', 'احجب التصريح في الاضطراب الشديد أو cruise climb أو فرق الأداء الكبير.', 'اطلب وسجّل تقارير «leaving / passing / reaching».'])}
${src('المصدر: Doc 4444 ‏5.3.4 و5.4.2.2.3.')}` },
        bank: [
          { id: 'a', q: 'When may FL330 be assigned to another aircraft after SVA123 was cleared down from it?', o: ['At once', 'After SVA123 reports leaving FL330', 'After 5 minutes', 'When SVA123 lands'], a: 1, why: 'Doc 4444 5.3.4.1.' },
          { id: 'b', q: 'In severe turbulence, the clearance to the vacated level is withheld until:', o: ['The turbulence stops', 'The vacating aircraft reports at or passing a level separated by the minimum', 'The next shift', 'The pilot asks'], a: 1, why: 'Doc 4444 5.3.4.1.' },
          { id: 'c', q: 'In procedural control, the evidence that a level has been reached is:', o: ['The clearance', 'The pilot\'s report', 'The flight plan', 'The time'], a: 1, why: 'Reports.' },
          { id: 'd', q: 'Which situation is an exception to the vacated-level rule?', o: ['Light winds', 'The higher aircraft is cruise-climbing', 'Daylight', 'Both aircraft are jets'], a: 1, why: 'Doc 4444 5.3.4.1.' },
          { id: 'e', q: '"Report passing FL300" is used to:', o: ['Confirm progress through a level', 'Change frequency', 'Request fuel', 'Stop the descent'], a: 0, why: 'Level reports.' },
          { id: 'f', q: 'A climb through another aircraft\'s level on the same track needs:', o: ['Nothing', 'Longitudinal separation during the climb', 'A different frequency', 'An emergency'], a: 1, why: 'Doc 4444 5.4.2.2.3.' },
        ],
      },
      {
        id: 'M3L3', title: 'Level restrictions and reports', min: 15,
        objectives: ['Issue level restrictions by time and position', 'Use conditional clearances safely', 'Build a vertical plan for crossing traffic'],
        body: `
<h3>Restrictions</h3>
<ul><li>By position: "climb to reach FL330 by RASAN", "cross KITAP at or above FL310".</li><li>By time: "descend to reach FL250 at or before 43", "climb FL350 after 12".</li><li>By another level: "when passing FL280, climb FL350" (in RVSM, use carefully).</li></ul>
<p>The pilot reads back the restriction; record it on the strip; ask for a report at the critical point ("report reaching FL330").</p>
<h3>Planning crossings</h3>
<p>For a climb that must cross a level occupied by an aircraft coming the other way: work out the estimated passing time, then require the climb to be completed 10 minutes before it (or start 10 minutes after it), with a report to confirm. Allow for the aircraft's performance: a heavy aircraft at FL330 may climb only 500 ft per minute.</p>
<h3>Time checks</h3>
<p>Time restrictions depend on the same clock: give a time check when needed ("time 43 and a half").</p>
${key(['Restrictions by position, time or another level; read back and recorded.', 'Opposite traffic: complete the level change 10 minutes before passing, or start 10 minutes after.', 'Allow for performance; confirm with reports.'])}
${src('Sources: ICAO Doc 4444, 5.3 and 12.3.1; Doc 9432.')}`,
        ar: { title: 'قيود المستوى والتقارير', objectives: ['إصدار قيود المستوى بالوقت والموقع', 'استخدام التصاريح المشروطة بأمان', 'بناء خطة رأسية للحركة المتقاطعة'],
          body: `
<h3>القيود</h3>
<ul><li>بالموقع: «${en('climb to reach FL330 by RASAN')}»، «${en('cross KITAP at or above FL310')}».</li><li>بالوقت: «${en('descend to reach FL250 at or before 43')}»، «${en('climb FL350 after 12')}».</li><li>بمستوى آخر: «${en('when passing FL280, climb FL350')}» (استخدمه بحذر في RVSM).</li></ul>
<p>يعيد الطيار قراءة القيد؛ وسجّله على الشريط؛ واطلب تقريراً عند النقطة الحرجة («${en('report reaching FL330')}»).</p>
<h3>تخطيط العبور</h3>
<p>لصعود يجب أن يعبر مستوى تشغله طائرة قادمة من الاتجاه المعاكس: احسب وقت التقاطع المقدّر، ثم اشترط اكتمال الصعود قبله بـ 10 دقائق (أو بدءه بعده بـ 10 دقائق)، مع تقرير للتأكيد. وراعِ أداء الطائرة: فالطائرة الثقيلة عند FL330 قد لا تصعد إلا 500 قدم في الدقيقة.</p>
<h3>فحص الوقت</h3>
<p>قيود الوقت تعتمد على ساعة واحدة: أعطِ فحص الوقت عند الحاجة («${en('time 43 and a half')}»).</p>
${keyA(['قيود بالموقع أو الوقت أو مستوى آخر؛ تُعاد قراءتها وتُسجّل.', 'الحركة المعاكسة: يكتمل التغيير قبل التقاطع بـ 10 دقائق أو يبدأ بعده بـ 10.', 'راعِ الأداء؛ وأكّد بالتقارير.'])}
${src('المصادر: Doc 4444 ‏5.3 و12.3.1؛ Doc 9432.')}` },
        bank: [
          { id: 'a', q: '"Cross KITAP at or above FL310" is a restriction by:', o: ['Time', 'Position', 'Another level', 'Speed'], a: 1, why: 'Level at a point.' },
          { id: 'b', q: 'Opposite-direction traffic passes at 30. A climb through its level must be completed by:', o: ['30', '20', '25', '35'], a: 1, why: '10 minutes before passing.' },
          { id: 'c', q: 'Why ask for a report at the critical point?', o: ['To confirm the restriction was met', 'For the pilot\'s log', 'To test the radio', 'Not needed'], a: 0, why: 'Reports are the evidence.' },
          { id: 'd', q: 'A heavy aircraft at FL330 may climb at only:', o: ['500 ft per minute', '5000 ft per minute', '3000 ft per minute', 'It cannot climb'], a: 0, why: 'Performance limits at high levels.' },
          { id: 'e', q: 'Why give a time check with time restrictions?', o: ['Everyone uses the same clock', 'For politeness', 'It is not needed', 'For the ATIS'], a: 0, why: 'Common time.' },
          { id: 'f', q: '"Climb FL350 after 12" means:', o: ['Climb at once', 'Do not start the climb before minute 12', 'Reach FL350 by 12', 'Climb 12 minutes'], a: 1, why: 'Time restriction.' },
        ],
      },
    ],
  },
  {
    id: 'M4', title: 'Longitudinal separation', ar: 'الفصل الطولي', ready: true,
    lessons: [
      {
        id: 'M4L1', title: 'Time-based separation', min: 20,
        objectives: ['Apply the time-based minima for same, crossing and opposite tracks', 'Apply speed-based reductions', 'Apply departure minima'],
        body: `
<h3>Same level, same track (Doc 4444, 5.4.2.2)</h3>
${table(['Condition', 'Minimum'], [['Basic', '15 minutes'], ['Navigation aids permit frequent determination of position and speed', '10 minutes'], ['Leading aircraft 20 kt or more faster (with conditions)', '5 minutes'], ['Leading aircraft 40 kt or more faster (with conditions)', '3 minutes']])}
<h3>Crossing tracks, same level</h3>
<p>15 minutes; 10 minutes when navigation aids permit frequent determination of position and speed.</p>
<h3>Climbing or descending, same track</h3>
<p>15 minutes while vertical separation does not exist (10 minutes with frequent position fixes; 5 minutes in specific conditions, e.g. the level change starts within 10 minutes of the second aircraft passing the same point).</p>
<h3>Opposite direction</h3>
<p>Vertical separation is required for at least 10 minutes before and after the estimated passing time, unless it is established that the aircraft have passed each other.</p>
<h3>Departures</h3>
<p>1 minute when tracks diverge by 45° or more immediately after take-off; 2 minutes when the preceding aircraft is 40 kt or more faster on the same track; 5 minutes while vertical separation does not exist if the following aircraft climbs through the level of the preceding one.</p>
${key(['Same track: 15 / 10 / 5 (20 kt faster) / 3 (40 kt faster) minutes.', 'Crossing: 15 / 10 minutes.', 'Opposite: vertical separation 10 minutes before and after passing.', 'Departures: 1 min (45° divergence), 2 min (40 kt faster), 5 min (climb through).'])}
${src('Source: ICAO Doc 4444, 5.4.2.2 and 5.6.')}`,
        ar: { title: 'الفصل بالزمن', objectives: ['تطبيق الحدود الزمنية للمسارات المتماثلة والمتقاطعة والمتعاكسة', 'تطبيق التخفيضات حسب السرعة', 'تطبيق حدود المغادرة'],
          body: `
<h3>نفس المستوى ونفس المسار (${en('Doc 4444 5.4.2.2')})</h3>
${table(['الشرط', 'الحد'], [['أساسي', '15 دقيقة'], ['مساعدات الملاحة تسمح بتحديد الموقع والسرعة بكثرة', '10 دقائق'], ['الأمامية أسرع بـ 20 عقدة أو أكثر (بشروط)', '5 دقائق'], ['الأمامية أسرع بـ 40 عقدة أو أكثر (بشروط)', '3 دقائق']])}
<h3>المسارات المتقاطعة على نفس المستوى</h3>
<p>15 دقيقة؛ و10 دقائق عندما تسمح مساعدات الملاحة بتحديد الموقع والسرعة بكثرة.</p>
<h3>الصعود أو النزول على نفس المسار</h3>
<p>15 دقيقة ما دام الفصل الرأسي غير موجود (10 دقائق مع تحديد الموقع بكثرة؛ و5 دقائق في شروط محددة، مثل أن يبدأ تغيير المستوى خلال 10 دقائق من مرور الطائرة الثانية بنفس النقطة).</p>
<h3>الاتجاه المعاكس</h3>
<p>يلزم فصل رأسي لمدة 10 دقائق على الأقل قبل وقت التقاطع المقدّر وبعده، ما لم يثبت أن الطائرتين تجاوزتا بعضهما.</p>
<h3>المغادرة</h3>
<p>دقيقة واحدة عندما تتباعد المسارات بـ 45° أو أكثر بعد الإقلاع مباشرة؛ ودقيقتان عندما تكون السابقة أسرع بـ 40 عقدة أو أكثر على نفس المسار؛ و5 دقائق ما دام الفصل الرأسي غير موجود إذا صعدت التالية عبر مستوى السابقة.</p>
${keyA(['نفس المسار: 15 / 10 / 5 (أسرع بـ 20) / 3 (أسرع بـ 40) دقائق.', 'المتقاطع: 15 / 10 دقائق.', 'المعاكس: فصل رأسي 10 دقائق قبل التقاطع وبعده.', 'المغادرة: دقيقة (تباعد 45°)، دقيقتان (أسرع بـ 40)، 5 دقائق (صعود عبر).'])}
${src('المصدر: Doc 4444 ‏5.4.2.2 و5.6.')}` },
        bank: [
          { id: 'a', q: 'Basic time separation, same track, same level:', o: ['5 minutes', '10 minutes', '15 minutes', '20 minutes'], a: 2, why: 'Doc 4444 5.4.2.2.1.' },
          { id: 'b', q: 'With navigation aids allowing frequent position fixes, same track:', o: ['5 minutes', '10 minutes', '15 minutes', '3 minutes'], a: 1, why: 'Doc 4444 5.4.2.2.1 b.' },
          { id: 'c', q: 'Leading aircraft 40 kt or more faster, same track (conditions met):', o: ['3 minutes', '5 minutes', '10 minutes', '15 minutes'], a: 0, why: 'Doc 4444 5.4.2.2.1 d.' },
          { id: 'd', q: 'Opposite-direction aircraft: vertical separation is required for at least:', o: ['5 minutes before and after passing', '10 minutes before and after passing', '15 minutes before only', 'Not required'], a: 1, why: 'Doc 4444 5.4.2.2.4.' },
          { id: 'e', q: 'Two departures, tracks diverging by 45° immediately after take-off:', o: ['1 minute', '2 minutes', '5 minutes', '10 minutes'], a: 0, why: 'Doc 4444 5.6.' },
          { id: 'f', q: 'Crossing tracks, same level, basic minimum:', o: ['10 minutes', '15 minutes', '5 minutes', '20 minutes'], a: 1, why: 'Doc 4444 5.4.2.2.2.' },
        ],
      },
      {
        id: 'M4L2', title: 'The Mach number technique', min: 15,
        objectives: ['Explain the Mach number technique', 'Apply the reduced minima for a faster leader', 'Assign and monitor Mach numbers'],
        body: `
${fig('4.1', 'The Mach number technique.', F_MNT)}
<h3>The idea</h3>
<p>Turbojet aircraft on the same route, each <b>maintaining an assigned Mach number</b>, keep a predictable spacing because they are affected in the same way by the wind. ATC assigns the Mach ("maintain M0.82") and the pilot must ask before changing it.</p>
<h3>Minima (Doc 4444, 5.4.2.4)</h3>
<p>Same track, same level or level changes, both on the Mach number technique: <b>10 minutes</b>; reduced when the preceding aircraft is faster:</p>
${table(['Leader faster by', 'Minimum'], [['M0.02', '9 minutes'], ['M0.03', '8 minutes'], ['M0.04', '7 minutes'], ['M0.05', '6 minutes'], ['M0.06', '5 minutes']])}
<p>The required spacing must exist at the common point where the aircraft join the same track.</p>
${key(['Assigned Mach numbers make spacing predictable; pilots ask before changing.', '10 minutes; 9/8/7/6/5 minutes when the leader is M0.02–M0.06 faster.', 'Check the spacing where the tracks join.'])}
${src('Source: ICAO Doc 4444, 5.4.2.4.')}`,
        ar: { title: 'تقنية رقم ماخ', objectives: ['شرح تقنية رقم ماخ', 'تطبيق الحدود المخفضة عندما تكون الأمامية أسرع', 'تخصيص أرقام ماخ ومتابعتها'],
          body: `
${figA('4.1', 'تقنية رقم ماخ.', F_MNT)}
<h3>الفكرة</h3>
<p>الطائرات النفاثة على نفس الطريق، وكل منها <b>تحافظ على رقم ماخ مخصص</b>، تحافظ على مسافة متوقعة لأنها تتأثر بالريح بالطريقة نفسها. تخصص المراقبة رقم ماخ («${en('maintain M0.82')}»)، وعلى الطيار أن يطلب قبل تغييره.</p>
<h3>الحدود (${en('Doc 4444 5.4.2.4')})</h3>
<p>نفس المسار ونفس المستوى أو تغيير المستوى، وكلتاهما على تقنية رقم ماخ: <b>10 دقائق</b>؛ وتنخفض عندما تكون السابقة أسرع:</p>
${table(['الأمامية أسرع بـ', 'الحد'], [['M0.02', '9 دقائق'], ['M0.03', '8 دقائق'], ['M0.04', '7 دقائق'], ['M0.05', '6 دقائق'], ['M0.06', '5 دقائق']])}
<p>يجب أن توجد المسافة المطلوبة عند النقطة المشتركة التي تلتحق فيها الطائرتان بنفس المسار.</p>
${keyA(['أرقام ماخ المخصصة تجعل المسافة متوقعة؛ والطيار يطلب قبل التغيير.', '10 دقائق؛ و9/8/7/6/5 دقائق عندما تكون الأمامية أسرع بـ M0.02–M0.06.', 'تحقق من المسافة حيث تلتقي المسارات.'])}
${src('المصدر: Doc 4444 ‏5.4.2.4.')}` },
        bank: [
          { id: 'a', q: 'Basic minimum with the Mach number technique, same track:', o: ['5 minutes', '10 minutes', '15 minutes', '20 minutes'], a: 1, why: 'Doc 4444 5.4.2.4.' },
          { id: 'b', q: 'The leader is M0.04 faster. Minimum:', o: ['9 minutes', '8 minutes', '7 minutes', '5 minutes'], a: 2, why: 'Table.' },
          { id: 'c', q: 'The leader is M0.06 faster. Minimum:', o: ['5 minutes', '6 minutes', '7 minutes', '10 minutes'], a: 0, why: 'Table.' },
          { id: 'd', q: 'Why does the technique work?', o: ['Aircraft at the same Mach are affected the same way by the wind', 'Radar shows them', 'They fly at different levels', 'They use TCAS'], a: 0, why: 'Predictable spacing.' },
          { id: 'e', q: 'Under the technique, a pilot who wants to change Mach:', o: ['Changes it freely', 'Asks ATC first', 'Reports after', 'Never may'], a: 1, why: 'Assigned Mach.' },
          { id: 'f', q: 'Where must the spacing exist when aircraft join the same track?', o: ['At the destination', 'At the common point where they join', 'At the FIR boundary only', 'Anywhere'], a: 1, why: 'Doc 4444 5.4.2.4.' },
        ],
      },
      {
        id: 'M4L3', title: 'DME and RNAV distance-based separation', min: 15,
        objectives: ['Apply DME-based longitudinal separation', 'Apply RNAV distance-based separation', 'Know the conditions that must exist'],
        body: `
<h3>DME (Doc 4444, 5.4.2.3)</h3>
<p>Aircraft on the same track, each reporting its distance from the <b>same on-track DME</b> and the reports taken at the same time: <b>20 NM</b> at the same level; <b>10 NM</b> when the leading aircraft is 20 kt or more faster. For climbing or descending on the same track: 10 NM while vertical separation does not exist, with the conditions in the document. For opposite direction: aircraft may climb or descend through each other's levels once it is established that they have passed each other by at least 10 NM.</p>
<h3>RNAV distance (Doc 4444, 5.4.2.6)</h3>
<p>In designated airspace, RNAV distance-based separation uses the distances reported by the aircraft's RNAV systems from a common point: <b>80 NM</b> with the Mach number technique (or as specified), and smaller values (<b>50 NM</b> with RNP 10, <b>30 NM</b> with RNP 4 and ADS-C) where the State has approved them with the required communication and monitoring.</p>
<h3>Phraseology</h3>
<p>"SVA123, report distance from SAX DME" — "SVA123, 46 miles from SAX". Ask both aircraft at the same time and compare.</p>
${key(['DME: 20 NM same track; 10 NM with the leader 20 kt faster; same on-track DME, simultaneous reports.', 'Opposite: level change after passing by at least 10 NM.', 'RNAV: 80 NM (MNT); 50 NM RNP 10; 30 NM RNP 4 with ADS-C, where approved.'])}
${src('Source: ICAO Doc 4444, 5.4.2.3 and 5.4.2.6–5.4.2.9.')}`,
        ar: { title: 'الفصل بالمسافة DME و RNAV', objectives: ['تطبيق الفصل الطولي بـ DME', 'تطبيق الفصل بمسافة RNAV', 'معرفة الشروط الواجب توفرها'],
          body: `
<h3>DME (${en('Doc 4444 5.4.2.3')})</h3>
<p>طائرات على نفس المسار، كل منها يبلّغ مسافته من <b>نفس محطة DME على المسار</b> والتقارير مأخوذة في الوقت نفسه: <b>20 ميلاً</b> على نفس المستوى؛ و<b>10 أميال</b> عندما تكون الأمامية أسرع بـ 20 عقدة أو أكثر. وللصعود أو النزول على نفس المسار: 10 أميال ما دام الفصل الرأسي غير موجود، بالشروط الواردة في الوثيقة. وللاتجاه المعاكس: يجوز الصعود أو النزول عبر مستويات بعضهما بعد ثبوت تجاوزهما بعضهما بـ 10 أميال على الأقل.</p>
<h3>مسافة RNAV (${en('Doc 4444 5.4.2.6')})</h3>
<p>في المجال المحدد، يستخدم الفصل بمسافة RNAV المسافات التي تبلّغها أنظمة RNAV في الطائرات من نقطة مشتركة: <b>80 ميلاً</b> مع تقنية رقم ماخ (أو كما يُحدد)، وقيماً أصغر (<b>50 ميلاً</b> مع RNP 10، و<b>30 ميلاً</b> مع RNP 4 و ADS-C) حيث تعتمدها الدولة مع متطلبات الاتصال والمراقبة.</p>
<h3>العبارات</h3>
<p>«${en('SVA123, report distance from SAX DME')}» — «${en('SVA123, 46 miles from SAX')}». اسأل الطائرتين في الوقت نفسه وقارن.</p>
${keyA(['DME: ‏20 ميلاً على نفس المسار؛ و10 مع الأمامية أسرع بـ 20 عقدة؛ نفس المحطة وتقارير متزامنة.', 'المعاكس: تغيير المستوى بعد التجاوز بـ 10 أميال على الأقل.', 'RNAV: ‏80 ميلاً (MNT)؛ و50 مع RNP 10؛ و30 مع RNP 4 و ADS-C حيث يُعتمد.'])}
${src('المصدر: Doc 4444 ‏5.4.2.3 و5.4.2.6–5.4.2.9.')}` },
        bank: [
          { id: 'a', q: 'DME separation, same track, same level, leader not faster:', o: ['10 NM', '15 NM', '20 NM', '30 NM'], a: 2, why: 'Doc 4444 5.4.2.3.' },
          { id: 'b', q: 'DME separation with the leader 20 kt or more faster:', o: ['5 NM', '10 NM', '15 NM', '20 NM'], a: 1, why: 'Doc 4444 5.4.2.3.' },
          { id: 'c', q: 'For DME separation, both aircraft report distances from:', o: ['Different DMEs', 'The same on-track DME, at the same time', 'GPS waypoints only', 'The radar'], a: 1, why: 'Conditions.' },
          { id: 'd', q: 'Opposite-direction aircraft may change level through each other once they have passed by at least:', o: ['5 NM', '10 NM', '20 NM', '50 NM'], a: 1, why: 'Doc 4444 5.4.2.3.' },
          { id: 'e', q: 'RNAV distance-based separation with the Mach number technique (basic):', o: ['30 NM', '50 NM', '80 NM', '100 NM'], a: 2, why: 'Doc 4444 5.4.2.6.' },
          { id: 'f', q: '30 NM longitudinal separation is possible with:', o: ['VOR only', 'RNP 4 and ADS-C, where approved', 'Any aircraft', 'NDB'], a: 1, why: 'Doc 4444 5.4.2.9.' },
        ],
      },
    ],
  },
  {
    id: 'M5', title: 'Lateral separation', ar: 'الفصل الجانبي', ready: true,
    lessons: [
      {
        id: 'M5L1', title: 'Lateral separation methods', min: 15,
        objectives: ['Apply lateral separation from the same navigation aid', 'Apply geographical lateral separation', 'Know when lateral separation exists'],
        body: `
${fig('5.1', 'Lateral separation from the same navigation aid.', F_LAT)}
<h3>Methods (Doc 4444, 5.4.1.2)</h3>
<ul><li><b>Geographical</b>: reference to different geographical locations, from visual observations or navigation aids, positively indicating that the aircraft are over different locations.</li><li><b>VOR</b>: both aircraft established on radials diverging by at least <b>15°</b>, and at least one aircraft at <b>15 NM</b> or more from the VOR.</li><li><b>NDB</b>: tracks diverging by at least <b>30°</b>, and at least one aircraft at 15 NM or more from the NDB.</li><li><b>Dead reckoning</b>: tracks diverging by at least <b>45°</b>, at least one aircraft at 15 NM or more from the point of intersection.</li><li><b>RNAV / RNP</b>: different tracks separated by the distance specified for the navigation specification.</li></ul>
<h3>Using it</h3>
<p>Lateral separation lets aircraft at the same level fly simultaneously; it must be confirmed by reports ("report established on R-090"). Protected airspace of airways may also give lateral separation when the routes are far enough apart.</p>
${key(['VOR: 15° and 15 NM; NDB: 30° and 15 NM; dead reckoning: 45° and 15 NM.', 'Geographical separation needs a positive indication of position.', 'Confirm with reports before relying on it.'])}
${src('Source: ICAO Doc 4444, 5.4.1.')}`,
        ar: { title: 'طرق الفصل الجانبي', objectives: ['تطبيق الفصل الجانبي من نفس مساعد الملاحة', 'تطبيق الفصل الجانبي الجغرافي', 'معرفة متى يوجد الفصل الجانبي'],
          body: `
${figA('5.1', 'الفصل الجانبي من نفس مساعد الملاحة.', F_LAT)}
<h3>الطرق (${en('Doc 4444 5.4.1.2')})</h3>
<ul><li><b>جغرافي</b>: بالإشارة إلى مواقع جغرافية مختلفة، من المشاهدة البصرية أو مساعدات الملاحة، تدل بوضوح على أن الطائرتين فوق مواقع مختلفة.</li><li><b>VOR</b>: الطائرتان على شعاعين يتباعدان <b>15°</b> على الأقل، وإحداهما على الأقل على <b>15 ميلاً</b> أو أكثر من VOR.</li><li><b>NDB</b>: مساران يتباعدان <b>30°</b> على الأقل، وإحداهما على 15 ميلاً أو أكثر من NDB.</li><li><b>الحساب الميت</b>: مساران يتباعدان <b>45°</b> على الأقل، وإحداهما على 15 ميلاً أو أكثر من نقطة التقاطع.</li><li><b>RNAV / RNP</b>: مسارات مختلفة تفصلها المسافة المحددة لمواصفة الملاحة.</li></ul>
<h3>التطبيق</h3>
<p>الفصل الجانبي يسمح بطيران طائرتين على نفس المستوى في الوقت نفسه؛ ويجب تأكيده بالتقارير («${en('report established on R-090')}»). وقد يوفر المجال المحمي للممرات أيضاً فصلاً جانبياً عندما تكون الطرق متباعدة بما يكفي.</p>
${keyA(['VOR: ‏15° و15 ميلاً؛ NDB: ‏30° و15 ميلاً؛ الحساب الميت: 45° و15 ميلاً.', 'الفصل الجغرافي يحتاج دلالة واضحة على الموقع.', 'أكّده بالتقارير قبل الاعتماد عليه.'])}
${src('المصدر: Doc 4444 ‏5.4.1.')}` },
        bank: [
          { id: 'a', q: 'Lateral separation using the same VOR: radials diverging by at least ___ and one aircraft at ___ or more.', o: ['10°, 10 NM', '15°, 15 NM', '30°, 15 NM', '45°, 20 NM'], a: 1, why: 'Doc 4444 5.4.1.2.1.2.' },
          { id: 'b', q: 'Using the same NDB, tracks must diverge by at least:', o: ['15°', '30°', '45°', '60°'], a: 1, why: 'Doc 4444 5.4.1.2.1.2.' },
          { id: 'c', q: 'Dead reckoning lateral separation needs tracks diverging by at least:', o: ['15°', '30°', '45°', '90°'], a: 2, why: 'Doc 4444 5.4.1.2.1.3.' },
          { id: 'd', q: 'Two aircraft on VOR radials 20° apart, one at 18 NM, the other at 8 NM. Are they laterally separated?', o: ['Yes', 'No', 'Only if one is climbing', 'Only at night'], a: 0, why: '≥15° and at least one ≥15 NM.' },
          { id: 'e', q: 'Before relying on lateral separation you:', o: ['Confirm with reports that the aircraft are established', 'Assume it', 'Ask the supervisor', 'Use speed'], a: 0, why: 'Reports.' },
          { id: 'f', q: 'Geographical lateral separation requires:', o: ['A positive indication that the aircraft are over different locations', 'Radar', 'Same level', 'ADS-C'], a: 0, why: 'Doc 4444 5.4.1.2.1.1.' },
        ],
      },
      {
        id: 'M5L2', title: 'Crossing and diverging routes', min: 15,
        objectives: ['Separate aircraft on crossing routes', 'Use diverging routes to release a level', 'Combine lateral and longitudinal methods'],
        body: `
<h3>Crossing routes</h3>
<p>Two aircraft at the same level on crossing routes need, before the crossing point: vertical separation, or time separation at the crossing point (15 / 10 minutes), or lateral separation (one aircraft has not yet reached, or has already left, the area where the routes are less than the lateral minimum apart). Find each aircraft's time over the crossing point and compare.</p>
<h3>Diverging routes</h3>
<p>After two aircraft leave a common point on routes diverging enough for lateral separation (e.g. VOR radials 15° apart, one beyond 15 NM), a level can be shared: "SVA123, report 15 miles from SAX, then climb FL350". Until then they need vertical or longitudinal separation.</p>
<h3>Combining methods</h3>
<p>A typical plan: keep vertical separation until the aircraft are laterally separated, then allow the level change. Write the condition on both strips and ask for the report that proves it.</p>
${key(['Crossing: vertical, or time at the crossing point, or lateral before/after the conflict area.', 'Diverging: share the level once lateral separation is established and reported.', 'Change from one method to another only with the proving report.'])}
${src('Source: ICAO Doc 4444, 5.4.1 and 5.4.2.')}`,
        ar: { title: 'الطرق المتقاطعة والمتباعدة', objectives: ['فصل الطائرات على طرق متقاطعة', 'استخدام الطرق المتباعدة لإتاحة مستوى', 'الجمع بين الطرق الجانبية والطولية'],
          body: `
<h3>الطرق المتقاطعة</h3>
<p>طائرتان على نفس المستوى وعلى طرق متقاطعة تحتاجان قبل نقطة التقاطع: فصلاً رأسياً، أو فصلاً زمنياً عند نقطة التقاطع (15 / 10 دقائق)، أو فصلاً جانبياً (إحداهما لم تصل بعد أو غادرت المنطقة التي تكون فيها الطرق أقرب من الحد الجانبي). احسب وقت كل منهما فوق نقطة التقاطع وقارن.</p>
<h3>الطرق المتباعدة</h3>
<p>بعد مغادرة طائرتين نقطة مشتركة على طرق متباعدة بما يكفي للفصل الجانبي (مثل شعاعي VOR بفرق 15° وإحداهما بعد 15 ميلاً)، يمكن مشاركة المستوى: «${en('SVA123, report 15 miles from SAX, then climb FL350')}». وقبل ذلك تحتاجان فصلاً رأسياً أو طولياً.</p>
<h3>الجمع بين الطرق</h3>
<p>خطة نموذجية: حافظ على الفصل الرأسي حتى تنفصل الطائرتان جانبياً، ثم اسمح بتغيير المستوى. اكتب الشرط على الشريطين واطلب التقرير الذي يثبته.</p>
${keyA(['المتقاطعة: رأسي، أو زمن عند نقطة التقاطع، أو جانبي قبل منطقة التعارض أو بعدها.', 'المتباعدة: شارك المستوى بعد ثبوت الفصل الجانبي والإبلاغ به.', 'لا تنتقل من طريقة إلى أخرى إلا بالتقرير المثبت.'])}
${src('المصدر: Doc 4444 ‏5.4.1 و5.4.2.')}` },
        bank: [
          { id: 'a', q: 'Two aircraft at FL330 on crossing routes will pass the crossing point 6 minutes apart. With a 10-minute minimum:', o: ['Separated', 'Not separated — act', 'Separated if both report', 'Not relevant'], a: 1, why: 'Closer than the minimum.' },
          { id: 'b', q: 'After two aircraft diverge on VOR radials 20° apart, one at 16 NM, you may:', o: ['Share a level, after confirming by report', 'Never share a level', 'Only use time', 'Reduce to 5 NM'], a: 0, why: 'Lateral separation exists.' },
          { id: 'c', q: 'A safe plan when switching from vertical to lateral separation:', o: ['Change level first, then check', 'Keep vertical until the lateral condition is reported, then allow the change', 'Use speed only', 'Ask the pilots to watch'], a: 1, why: 'Proving report first.' },
          { id: 'd', q: 'For crossing traffic, the key data is:', o: ['Each aircraft\'s time over the crossing point', 'The departure airports', 'The aircraft types', 'The fuel'], a: 0, why: 'Compare times.' },
          { id: 'e', q: '"Report 15 miles from SAX, then climb FL350" is:', o: ['A conditional clearance tied to lateral separation', 'An emergency instruction', 'A hold', 'A speed control'], a: 0, why: 'Combining methods.' },
          { id: 'f', q: 'Where should the separation condition be written?', o: ['Nowhere', 'On both strips', 'Only in the log', 'On ATIS'], a: 1, why: 'Strip discipline.' },
        ],
      },
      {
        id: 'M5L3', title: 'Using PBN for lateral separation', min: 15,
        objectives: ['Explain RNAV and RNP specifications', 'State the PBN lateral separation values', 'Describe strategic lateral offsets'],
        body: `
<h3>PBN in brief</h3>
<p>Performance-based navigation defines what the aircraft's navigation system must achieve. <b>RNAV x</b>: lateral accuracy of x NM 95% of the time. <b>RNP x</b>: the same, plus on-board performance monitoring and alerting. Examples: RNAV 5 and RNAV 1 on continental routes, RNP 10 and RNP 4 in oceanic and remote airspace. The flight plan shows the approval (item 10 "R" and item 18 "PBN/").</p>
<h3>Lateral separation with PBN (Doc 4444, 5.4.1.2)</h3>
<p>Parallel or non-intersecting tracks may be separated by a distance that depends on the navigation specification and the communication and surveillance available, for example <b>50 NM with RNP 10</b>, <b>30 NM with RNP 4</b> (with CPDLC and ADS-C), and smaller values on continental route systems designed for RNAV 1 or RNP 1, as the State publishes.</p>
<h3>Strategic lateral offset (SLOP)</h3>
<p>Where authorised, pilots may fly an offset of up to 2 NM <b>right</b> of the centreline (in 0.1 NM steps) to reduce the collision risk from very accurate navigation and to avoid wake turbulence. It does not need a clearance and does not affect separation.</p>
${key(['RNAV x = accuracy x NM 95% of the time; RNP adds monitoring and alerting.', 'PBN lateral: e.g. 50 NM RNP 10, 30 NM RNP 4 with CPDLC and ADS-C.', 'SLOP: up to 2 NM right of track, without clearance where authorised.'])}
${src('Sources: ICAO Doc 9613 (PBN Manual); Doc 4444, 5.4.1 and 16.5.')}`,
        ar: { title: 'استخدام PBN للفصل الجانبي', objectives: ['شرح مواصفات RNAV و RNP', 'ذكر قيم الفصل الجانبي بـ PBN', 'وصف الإزاحة الجانبية الاستراتيجية'],
          body: `
<h3>PBN باختصار</h3>
<p>الملاحة المبنية على الأداء تحدد ما يجب أن يحققه نظام الملاحة في الطائرة. <b>RNAV x</b>: دقة جانبية x ميل في 95% من الوقت. و<b>RNP x</b>: الشيء نفسه مع مراقبة الأداء والتنبيه على متن الطائرة. أمثلة: RNAV 5 و RNAV 1 على الطرق القارية، و RNP 10 و RNP 4 في المجالات المحيطية والنائية. وتُظهر خطة الطيران الاعتماد (البند 10 «R» والبند 18 «PBN/»).</p>
<h3>الفصل الجانبي بـ PBN (${en('Doc 4444 5.4.1.2')})</h3>
<p>يمكن فصل المسارات المتوازية أو غير المتقاطعة بمسافة تعتمد على مواصفة الملاحة والاتصال والمراقبة المتاحة، مثل <b>50 ميلاً مع RNP 10</b>، و<b>30 ميلاً مع RNP 4</b> (مع CPDLC و ADS-C)، وقيم أصغر في شبكات الطرق القارية المصممة لـ RNAV 1 أو RNP 1، حسب ما تنشره الدولة.</p>
<h3>الإزاحة الجانبية الاستراتيجية (SLOP)</h3>
<p>حيث يُصرّح بها، يجوز للطيارين الطيران بإزاحة حتى ميلين <b>يمين</b> المحور (بخطوات 0.1 ميل) لتقليل خطر التصادم الناتج عن الملاحة الدقيقة جداً ولتجنب الاضطراب الخلفي. ولا تحتاج تصريحاً ولا تؤثر على الفصل.</p>
${keyA(['RNAV x = دقة x ميل في 95% من الوقت؛ و RNP تضيف المراقبة والتنبيه.', 'الفصل الجانبي بـ PBN: مثل 50 ميلاً RNP 10، و30 ميلاً RNP 4 مع CPDLC و ADS-C.', 'SLOP: حتى ميلين يمين المسار دون تصريح حيث يُسمح.'])}
${src('المصادر: Doc 9613؛ Doc 4444 ‏5.4.1 و16.5.')}` },
        bank: [
          { id: 'a', q: 'What does RNP add to RNAV?', o: ['Higher speed', 'On-board performance monitoring and alerting', 'Radar coverage', 'Nothing'], a: 1, why: 'Doc 9613.' },
          { id: 'b', q: 'RNAV 5 means a lateral accuracy of:', o: ['0.5 NM', '5 NM 95% of the time', '5 km', '50 NM'], a: 1, why: 'Navigation specification.' },
          { id: 'c', q: 'Lateral separation with RNP 4 (with CPDLC and ADS-C) can be:', o: ['10 NM', '30 NM', '50 NM', '100 NM'], a: 1, why: 'Doc 4444.' },
          { id: 'd', q: 'SLOP offsets are flown:', o: ['Left of track, up to 5 NM', 'Right of track, up to 2 NM', 'Either side, any distance', 'Only with a clearance'], a: 1, why: 'Doc 4444 16.5.' },
          { id: 'e', q: 'Where is PBN approval shown in the flight plan?', o: ['Item 7', 'Item 10 "R" and item 18 "PBN/"', 'Item 15 only', 'Item 19'], a: 1, why: 'Flight plan.' },
          { id: 'f', q: 'Why does SLOP exist?', o: ['To save fuel', 'To reduce collision risk from very accurate navigation and avoid wake', 'To shorten routes', 'For radar'], a: 1, why: 'Doc 4444 16.5.' },
        ],
      },
    ],
  },
  {
    id: 'M6', title: 'Coordination and emergencies', ar: 'التنسيق والطوارئ', ready: true,
    lessons: [
      {
        id: 'M6L1', title: 'Coordination and transfer of control', min: 15,
        objectives: ['Send and receive estimates', 'Coordinate releases and conditions', 'Transfer control and communication procedurally'],
        body: `
<h3>Estimates</h3>
<p>The transferring unit sends the estimate in time (as the LOA states, e.g. 20 minutes before the boundary): callsign, type, SSR code, boundary point and time, level, TAS and route, and any conditions. The accepting unit checks it against its own traffic and accepts or proposes changes ("request FL340").</p>
<h3>Releases and conditions</h3>
<p>Departures from aerodromes close to a boundary may need a release from the next unit. Conditions agreed in coordination — "climbing to FL350 by the boundary", "10 minutes behind SVA123" — bind both sides and are written on the strips.</p>
<h3>Transfer</h3>
<p>Control transfers at the agreed point or time. Communication is transferred normally at or before that point: "SVA123, contact Bahrain Control 127.85". In procedural control, the accepting unit's first report from the pilot confirms the transfer.</p>
${key(['Estimate in time: ID, type, code, point, time, level, TAS, route, conditions.', 'Agreed conditions bind both sides; write them down.', 'Transfer control at the agreed point; communication at or before it.'])}
${src('Sources: ICAO Doc 4444, ch. 10 and 11; Annex 11, 3.6.')}`,
        ar: { title: 'التنسيق ونقل المسؤولية', objectives: ['إرسال التقديرات واستقبالها', 'تنسيق الإطلاقات والشروط', 'نقل المسؤولية والاتصال إجرائياً'],
          body: `
<h3>التقديرات</h3>
<p>ترسل الوحدة المحوِّلة التقدير في الوقت المناسب (كما تنص الاتفاقية، مثلاً قبل 20 دقيقة من الحد): النداء، والنوع، ورمز SSR، ونقطة الحد ووقتها، والمستوى، والسرعة الحقيقية، والمسار، وأي شروط. وتراجعه الوحدة المستلمة مقابل حركتها وتقبله أو تقترح تغييرات («${en('request FL340')}»).</p>
<h3>الإطلاقات والشروط</h3>
<p>المغادرات من مطارات قريبة من الحد قد تحتاج إطلاقاً من الوحدة التالية. والشروط المتفق عليها في التنسيق — «${en('climbing to FL350 by the boundary')}»، «${en('10 minutes behind SVA123')}» — تُلزم الطرفين وتُكتب على الأشرطة.</p>
<h3>النقل</h3>
<p>تنتقل المسؤولية عند النقطة أو الوقت المتفق عليه. ويُنقل الاتصال عادة عند تلك النقطة أو قبلها: «${en('SVA123, contact Bahrain Control 127.85')}». وفي المراقبة الإجرائية يؤكد أول تقرير من الطيار للوحدة المستلمة إتمام النقل.</p>
${keyA(['التقدير في الوقت: النداء، النوع، الرمز، النقطة، الوقت، المستوى، السرعة، المسار، الشروط.', 'الشروط المتفق عليها تُلزم الطرفين؛ اكتبها.', 'نقل المسؤولية عند النقطة المتفق عليها؛ والاتصال عندها أو قبلها.'])}
${src('المصادر: Doc 4444 الفصلان 10 و11؛ الملحق 11 ‏3.6.')}` },
        bank: [
          { id: 'a', q: 'An estimate to the next ACC normally includes:', o: ['Callsign, type, code, boundary point and time, level, TAS, route', 'Passenger list', 'Fuel', 'Crew names'], a: 0, why: 'Doc 4444 ch. 11.' },
          { id: 'b', q: 'The accepting unit cannot accept the level offered. It:', o: ['Refuses silently', 'Proposes a change ("request FL340")', 'Calls the pilot', 'Ignores it'], a: 1, why: 'Coordination dialogue.' },
          { id: 'c', q: 'A condition agreed in coordination:', o: ['Binds both sides and is written on the strips', 'Is optional', 'Applies only to the pilot', 'Is cancelled at transfer'], a: 0, why: 'Doc 4444 10.1.' },
          { id: 'd', q: 'Communication is normally transferred:', o: ['After the boundary', 'At or before the transfer point', 'Only at destination', 'When the pilot asks'], a: 1, why: 'Doc 4444 10.1.' },
          { id: 'e', q: 'When is the estimate sent?', o: ['After the aircraft crosses the boundary', 'In time, as the LOA states', 'Only on request', 'At departure only'], a: 1, why: 'LOA timing.' },
          { id: 'f', q: 'In procedural control, the transfer is confirmed by:', o: ['The radar label', 'The pilot\'s first report to the accepting unit', 'The supervisor', 'Nothing'], a: 1, why: 'Reports.' },
        ],
      },
      {
        id: 'M6L2', title: 'Radio failure en route', min: 15,
        objectives: ['Predict what a radio-failed aircraft will do', 'Protect its expected path', 'Coordinate with the next units'],
        body: `
<h3>What the aircraft does (Annex 2, 3.6.5.2.2)</h3>
<p>Squawk 7600; in VMC, land at the nearest suitable aerodrome. In IMC: maintain the last assigned speed and level (or minimum flight altitude if higher) for <b>20 minutes</b> after failing to report over a compulsory reporting point (7 minutes where surveillance is used), then adjust level and speed to the filed flight plan; follow the current flight plan route to the navigation aid serving the destination; hold until starting the descent at the last received EAT, or as close as possible to the ETA; land within 30 minutes if possible.</p>
<h3>What the controller does (Doc 4444, 15.3)</h3>
<ul><li>Try other frequencies, ask other aircraft to relay, use CPDLC or SELCAL.</li><li>Assume the aircraft follows the procedure: work out where and at what level it will be, minute by minute, and keep that airspace clear (including the level change after 20 minutes to the flight plan level).</li><li>Pass all information to the next units and the destination: last clearance, level, times, the time it will change level.</li></ul>
${key(['7600: 20 minutes at the last level (7 with surveillance), then flight plan level and route.', 'Hold at the destination aid; descend at the EAT or ETA; land within 30 minutes.', 'Controller: keep the predicted path clear and inform the next units.'])}
${src('Sources: ICAO Annex 2, 3.6.5; Doc 4444, 15.3.')}`,
        ar: { title: 'فقدان الاتصال على الطريق', objectives: ['توقع ما تفعله طائرة فاقدة الاتصال', 'حماية مسارها المتوقع', 'التنسيق مع الوحدات التالية'],
          body: `
<h3>ما تفعله الطائرة (الملحق 2، 3.6.5.2.2)</h3>
<p>تضبط 7600؛ وفي VMC تهبط في أقرب مطار مناسب. وفي IMC: تحافظ على آخر سرعة ومستوى مخصصين (أو الحد الأدنى للارتفاع إن كان أعلى) لمدة <b>20 دقيقة</b> بعد إخفاقها في الإبلاغ فوق نقطة إبلاغ إلزامية (7 دقائق حيث تُستخدم المراقبة)، ثم تعدّل المستوى والسرعة حسب خطة الطيران؛ وتتبع مسار الخطة إلى مساعد الملاحة الخادم للوجهة؛ وتنتظر حتى تبدأ النزول عند آخر EAT مستلم أو أقرب ما يمكن إلى ETA؛ وتهبط خلال 30 دقيقة إن أمكن.</p>
<h3>ما يفعله المراقب (${en('Doc 4444 15.3')})</h3>
<ul><li>يجرب ترددات أخرى، ويطلب من طائرات أخرى الترحيل، ويستخدم CPDLC أو SELCAL.</li><li>يفترض أن الطائرة تتبع الإجراء: يحسب أين ستكون وعلى أي مستوى دقيقة بدقيقة، ويُبقي ذلك المجال خالياً (بما في ذلك تغيير المستوى بعد 20 دقيقة إلى مستوى الخطة).</li><li>يرسل كل المعلومات إلى الوحدات التالية والوجهة: آخر تصريح، والمستوى، والأوقات، ووقت تغيير المستوى.</li></ul>
${keyA(['7600: ‏20 دقيقة على آخر مستوى (7 مع المراقبة)، ثم مستوى الخطة ومسارها.', 'الانتظار فوق مساعد الوجهة؛ والنزول عند EAT أو ETA؛ والهبوط خلال 30 دقيقة.', 'المراقب: يُبقي المسار المتوقع خالياً ويُبلغ الوحدات التالية.'])}
${src('المصادر: الملحق 2 ‏3.6.5؛ Doc 4444 ‏15.3.')}` },
        bank: [
          { id: 'a', q: 'Without surveillance, a radio-failed aircraft in IMC keeps its last level for:', o: ['7 minutes', '10 minutes', '20 minutes', '30 minutes'], a: 2, why: 'Annex 2 3.6.5.2.2.' },
          { id: 'b', q: 'After that period, the aircraft:', o: ['Descends to land at once', 'Adjusts level and speed to the filed flight plan', 'Climbs to FL410', 'Holds forever'], a: 1, why: 'Annex 2.' },
          { id: 'c', q: 'At the destination, it starts the descent:', o: ['Immediately', 'At the last received EAT, or as close as possible to the ETA', 'After 1 hour', 'When it sees the runway'], a: 1, why: 'Annex 2.' },
          { id: 'd', q: 'The controller\'s main task is to:', o: ['Wait', 'Keep the predicted path and levels clear and inform other units', 'Cancel the flight plan', 'Close the airport'], a: 1, why: 'Doc 4444 15.3.' },
          { id: 'e', q: 'Which is a way to reach a radio-failed aircraft?', o: ['Relay through another aircraft', 'Change its squawk', 'Use the ATIS', 'Nothing works'], a: 0, why: 'Other means.' },
          { id: 'f', q: 'The aircraft in VMC should:', o: ['Continue to destination in IMC', 'Continue in VMC and land at the nearest suitable aerodrome', 'Hold', 'Return to departure'], a: 1, why: 'Annex 2 3.6.5.2.1.' },
        ],
      },
      {
        id: 'M6L3', title: 'Emergency descent and other emergencies', min: 15,
        objectives: ['Handle an emergency descent in procedural airspace', 'Handle diversions and fuel emergencies', 'Apply the alerting service'],
        body: `
<h3>Emergency descent</h3>
<p>The pilot turns off the route (usually 90°), descends and squawks 7700. Without surveillance, the controller does not see the aircraft: broadcast at once on the frequency (and 121.5 if needed) "emergency descent at [position], all aircraft below FL[level] within [distance] of [position] leave immediately", then use reports to rebuild separation — ask the aircraft its intended level and position, and other aircraft their positions and levels.</p>
<h3>Diversion and fuel</h3>
<p>Give the nearest suitable aerodromes and weather, clear a route and descent, coordinate with the units on the way and the aerodrome. "MINIMUM FUEL": avoid delay; "MAYDAY FUEL": priority.</p>
<h3>Alerting</h3>
<p>Declare the emergency phase as needed (INCERFA, ALERFA, DETRESFA), inform the RCC, the operator and adjacent units, and record times and actions. When an aircraft does not report as expected, start the communication search early — in procedural airspace, a missed report may be the only sign.</p>
${key(['Emergency descent: broadcast at once, then rebuild separation from reports.', 'Diversions: nearest aerodromes, route, coordination.', 'A missed report may be the only warning — start the search early.'])}
${src('Sources: ICAO Doc 4444, 15.1–15.2 and 9.2; Annex 11, ch. 5.')}`,
        ar: { title: 'الهبوط الاضطراري وطوارئ أخرى', objectives: ['التعامل مع النزول الاضطراري في مجال إجرائي', 'التعامل مع التحويل وطوارئ الوقود', 'تطبيق خدمة الإنذار'],
          body: `
<h3>النزول الاضطراري</h3>
<p>ينعطف الطيار عن الطريق (عادة 90°) وينزل ويضبط 7700. وبلا مراقبة رادارية لا يرى المراقب الطائرة: أذع فوراً على التردد (و121.5 عند الحاجة) «${en('emergency descent at [position], all aircraft below FL[level] within [distance] of [position] leave immediately')}»، ثم استخدم التقارير لإعادة بناء الفصل — اسأل الطائرة عن مستواها المقصود وموقعها، والطائرات الأخرى عن مواقعها ومستوياتها.</p>
<h3>التحويل والوقود</h3>
<p>أعطِ أقرب المطارات المناسبة والطقس، وأخلِ مساراً ونزولاً، ونسّق مع الوحدات على الطريق والمطار. «${en('MINIMUM FUEL')}»: تجنب التأخير؛ و«${en('MAYDAY FUEL')}»: أولوية.</p>
<h3>الإنذار</h3>
<p>أعلن مرحلة الطوارئ عند الحاجة (INCERFA و ALERFA و DETRESFA)، وأبلغ RCC والمشغل والوحدات المجاورة، وسجّل الأوقات والإجراءات. وعندما لا تبلّغ طائرة كما هو متوقع، ابدأ البحث بالاتصال مبكراً — ففي المجال الإجرائي قد يكون التقرير الفائت هو العلامة الوحيدة.</p>
${keyA(['النزول الاضطراري: أذع فوراً ثم أعد بناء الفصل من التقارير.', 'التحويل: أقرب المطارات، والمسار، والتنسيق.', 'التقرير الفائت قد يكون التحذير الوحيد — ابدأ البحث مبكراً.'])}
${src('المصادر: Doc 4444 ‏15.1–15.2 و9.2؛ الملحق 11 الفصل 5.')}` },
        bank: [
          { id: 'a', q: 'In an emergency descent in procedural airspace, the controller first:', o: ['Asks the reason', 'Broadcasts a warning to other aircraft', 'Waits for a position report', 'Transfers the aircraft'], a: 1, why: 'Doc 4444 15.1.4.' },
          { id: 'b', q: 'After the broadcast, separation is rebuilt using:', o: ['Radar', 'Position and level reports', 'TCAS', 'Guessing'], a: 1, why: 'Procedural control.' },
          { id: 'c', q: 'An aircraft on emergency descent usually turns off the route by about:', o: ['10°', '45°', '90°', '180°'], a: 2, why: 'Typical contingency.' },
          { id: 'd', q: 'An expected position report is not received. You:', o: ['Wait an hour', 'Start the communication search early', 'Remove the strip', 'Assume it landed'], a: 1, why: 'Alerting service.' },
          { id: 'e', q: '"MAYDAY FUEL" means:', o: ['No priority', 'A distress — give priority', 'Minimum fuel', 'Diversion only'], a: 1, why: 'Doc 4444 15.5.' },
          { id: 'f', q: 'Whom do you inform when declaring DETRESFA?', o: ['Only the supervisor', 'The RCC, the operator and adjacent units', 'Nobody', 'The press'], a: 1, why: 'Annex 11 ch. 5.' },
        ],
      },
    ],
  },
];

export const MODULES = spread(M, 5);
