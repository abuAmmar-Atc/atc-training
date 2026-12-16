// 054 track modules: M5A/M6A for APS (approach surveillance), M5C/M6C for ACS (area surveillance).
// Sources: ICAO Doc 4444 (ch. 6, 8, 15), Doc 9643 (SOIR), Doc 9574 (RVSM), Annex 11.
import { fig, figA, key, keyA, en, table, src, flow, svg, NAVY, BLUE, GR, OR, OK, RED } from '../lib/kit.js';

const F_INTERCEPT = svg(680, 220,
  `<defs><marker id="ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${NAVY}"/></marker></defs>` +
  `<line x1="40" y1="110" x2="620" y2="110" stroke="${OK}" stroke-width="3"/><text x="630" y="114" font-size="12" font-weight="700" fill="${OK}">THR</text>` +
  `<line x1="40" y1="100" x2="40" y2="120" stroke="${OK}"/><text x="40" y="135" text-anchor="middle" font-size="11" fill="${OK}">FAP / GS intercept</text>` +
  `<path d="M60,30 L180,110" stroke="${NAVY}" stroke-width="2" marker-end="url(#ah3)"/><text x="70" y="24" font-size="11" fill="${NAVY}">intercept heading ≤ 45° (30° for parallel approaches)</text>` +
  `<line x1="180" y1="110" x2="180" y2="150" stroke="${OR}" stroke-dasharray="4 3"/><line x1="40" y1="150" x2="180" y2="150" stroke="${OR}"/><text x="110" y="168" text-anchor="middle" font-size="11" fill="${OR}">established level before the glide path</text>` +
  `<text x="10" y="205" font-size="11" fill="${GR}">"Turn left heading 310, cleared ILS approach runway 34C, report established."</text>`, 'Vectoring to final: intercept angle and level segment');

export const TRACK_054 = [
  {
    id: 'M5A', title: 'Approach sequencing (APS)', ar: 'ترتيب الاقتراب (APS)', track: 'APS', ready: true,
    lessons: [
      {
        id: 'M5AL1', title: 'Sequencing arrivals', min: 15,
        objectives: ['Build a landing sequence from estimates and speeds', 'Choose between holding, speed and vectoring', 'Use standard sequencing techniques'],
        body: `
<p><b>Decide the order early, then make the spacing with the least intervention.</b></p>
<h3>Building the sequence</h3>
<ul><li>Start from the times at the entry fixes and the track miles to the runway; the aircraft that will reach the final first is normally first, unless priority or wake category suggests otherwise.</li><li>Tell pilots their number and the type of delay: "number 3, expect vectors for spacing", "expect 10 minutes holding".</li><li>Check wake turbulence pairs: a Light behind a Heavy needs 6 NM, wasting runway capacity — reorder where you can.</li></ul>
<h3>Tools, from least to most workload</h3>
${table(['Tool', 'Use'], [['Speed control', 'Small adjustments far out, whole stream'], ['Path stretching (vectors, "trombone")', 'Extend or shorten downwind; doglegs'], ['Direct routing', 'Shorten the path of the leader'], ['Holding', 'When the delay is more than path stretching can absorb (roughly over 5 minutes)'], ['Point merge (where designed)', 'Aircraft fly an arc at the same distance from a merge point and are turned to it in sequence']])}
${key(['Set the order early, by time at the final and wake pairs.', 'Speed first, then path stretching, then holding.', 'Tell each pilot the number and the expected delay.'])}
${src('Sources: ICAO Doc 4444, 6.5 and 8.9; Doc 9971 (ATFM); EUROCONTROL point merge concept.')}`,
        ar: { title: 'ترتيب الطائرات القادمة', objectives: ['بناء تسلسل الهبوط من التقديرات والسرعات', 'الاختيار بين الانتظار والسرعة والتوجيه', 'استخدام أساليب الترتيب القياسية'],
          body: `
<p><b>قرر الترتيب مبكراً، ثم اصنع المسافة بأقل تدخل.</b></p>
<h3>بناء التسلسل</h3>
<ul><li>ابدأ من الأوقات عند نقاط الدخول والأميال المتبقية إلى المدرج؛ والطائرة التي ستصل إلى النهائي أولاً تكون أولاً عادةً، ما لم تقتضِ الأولوية أو فئة الاضطراب غير ذلك.</li><li>أخبر الطيارين برقمهم ونوع التأخير: «${en('number 3, expect vectors for spacing')}»، «${en('expect 10 minutes holding')}».</li><li>راجع أزواج الاضطراب الخلفي: طائرة L خلف H تحتاج 6 أميال وتهدر سعة المدرج — أعد الترتيب حيث أمكن.</li></ul>
<h3>الأدوات من الأقل عبئاً إلى الأكثر</h3>
${table(['الأداة', 'الاستخدام'], [['التحكم في السرعة', 'تعديلات صغيرة بعيداً، للتدفق كله'], ['إطالة المسار (توجيه، «ترومبون»)', 'تمديد أو تقصير المحاذي؛ وانعطافات'], ['المسار المباشر', 'تقصير مسار الطائرة الأمامية'], ['الانتظار', 'عندما يزيد التأخير عما تستوعبه إطالة المسار (نحو أكثر من 5 دقائق)'], ['الدمج عند نقطة (حيث صُمم)', 'تطير الطائرات قوساً على مسافة ثابتة من نقطة الدمج وتُوجّه إليها بالتتابع']])}
${keyA(['حدد الترتيب مبكراً حسب الوقت عند النهائي وأزواج الاضطراب.', 'السرعة أولاً، ثم إطالة المسار، ثم الانتظار.', 'أخبر كل طيار برقمه والتأخير المتوقع.'])}
${src('المصادر: Doc 4444 ‏6.5 و8.9؛ Doc 9971.')}` },
        bank: [
          { id: 'a', q: 'Which sequencing tool usually needs the least intervention?', o: ['Holding', 'Speed control', 'Vectoring around', 'Diversion'], a: 1, why: 'Speed first.' },
          { id: 'b', q: 'Holding is normally used when:', o: ['The delay is small', 'The delay is more than path stretching can absorb', 'Always for heavy aircraft', 'Never'], a: 1, why: 'Holding absorbs larger delays.' },
          { id: 'c', q: 'Why might you put a Light ahead of a Heavy in the sequence when possible?', o: ['Lights are faster', 'Light behind Heavy needs 6 NM, wasting capacity', 'Heavies need priority', 'No reason'], a: 1, why: 'Wake pairs drive capacity.' },
          { id: 'd', q: '"Expect vectors for spacing" tells the pilot:', o: ['To hold', 'The type of delay to expect', 'To land now', 'To divert'], a: 1, why: 'Keep the pilot informed.' },
          { id: 'e', q: 'In point merge, aircraft:', o: ['Hold at the merge point', 'Fly an arc at the same distance from the merge point and are turned to it in sequence', 'Fly direct to the runway', 'Use no ATC'], a: 1, why: 'Point merge concept.' },
          { id: 'f', q: 'The landing order is normally based on:', o: ['Alphabetical callsigns', 'The time each aircraft will reach the final, with wake and priorities', 'Aircraft size only', 'Pilot requests'], a: 1, why: 'First come, first served, adjusted.' },
        ],
      },
      {
        id: 'M5AL2', title: 'Vectoring to final approach', min: 15,
        objectives: ['Vector to intercept the final approach track correctly', 'Clear an aircraft for the approach', 'Monitor the approach and transfer to the tower'],
        body: `
${fig('5.1', 'Vectoring to final.', F_INTERCEPT)}
<h3>Rules (Doc 4444, 8.9.3)</h3>
<ul><li>Give a heading that intercepts the final approach track at an angle of <b>45° or less</b> (30° for independent parallel approaches).</li><li>The aircraft should be established on the final approach track, in level flight, before intercepting the glide path, at a level that gives terrain clearance.</li><li>Tell the pilot his position on the final vector ("6 miles from FIXX") if not obvious.</li><li>Phrase: "SVA123, turn left heading 310, cleared ILS approach runway 34C, report established". If the aircraft will pass through the localizer, say so ("you will pass through the localizer for spacing").</li></ul>
<h3>Monitoring and transfer</h3>
<p>Watch the aircraft establish; if it overshoots, give a correcting heading. Check the spacing on final against the surveillance and wake minima, and transfer to the tower at the point in the LOA, normally before the outer marker / final approach fix.</p>
${key(['Intercept at 45° or less (30° for parallel approaches).', 'Established, level, before the glide path; terrain-safe level.', '"Turn … heading …, cleared ILS approach runway …, report established."'])}
${src('Sources: ICAO Doc 4444, 6.7 and 8.9.3–8.9.4; Doc 8168.')}`,
        ar: { title: 'التوجيه إلى الاقتراب النهائي', objectives: ['التوجيه لالتقاط مسار الاقتراب النهائي بشكل صحيح', 'إعطاء تصريح الاقتراب', 'مراقبة الاقتراب والتحويل إلى البرج'],
          body: `
${figA('5.1', 'التوجيه إلى النهائي.', F_INTERCEPT)}
<h3>القواعد (${en('Doc 4444 8.9.3')})</h3>
<ul><li>أعطِ اتجاهاً يلتقط مسار الاقتراب النهائي بزاوية <b>45° أو أقل</b> (30° للاقترابات المتوازية المستقلة).</li><li>يجب أن تستقر الطائرة على مسار الاقتراب النهائي، في طيران مستوٍ، قبل التقاط مسار الانزلاق، وعلى مستوى يحقق الارتفاع الآمن عن التضاريس.</li><li>أخبر الطيار بموقعه على التوجيه الأخير («${en('6 miles from FIXX')}») إن لم يكن واضحاً.</li><li>العبارة: «${en('SVA123, turn left heading 310, cleared ILS approach runway 34C, report established')}». وإذا كانت الطائرة ستعبر الموجّه فقل ذلك («${en('you will pass through the localizer for spacing')}»).</li></ul>
<h3>المراقبة والتحويل</h3>
<p>راقب استقرار الطائرة؛ وإذا تجاوزت المسار أعطِ اتجاهاً تصحيحياً. وتحقق من المسافات على النهائي مقابل حدود المراقبة والاضطراب، وحوّل الطائرة إلى البرج عند النقطة في الاتفاقية، عادة قبل نقطة الاقتراب النهائي.</p>
${keyA(['الالتقاط بزاوية 45° أو أقل (30° للاقترابات المتوازية).', 'مستقرة ومستوية قبل مسار الانزلاق، على مستوى آمن عن التضاريس.', '«Turn … heading …, cleared ILS approach runway …, report established».'])}
${src('المصادر: Doc 4444 ‏6.7 و8.9.3–8.9.4؛ Doc 8168.')}` },
        bank: [
          { id: 'a', q: 'The maximum intercept angle to the final approach track (single runway) is:', o: ['20°', '30°', '45°', '90°'], a: 2, why: 'Doc 4444 8.9.3.' },
          { id: 'b', q: 'For independent parallel approaches the intercept angle is:', o: ['30° or less', '45°', '60°', 'Any'], a: 0, why: 'Doc 4444 6.7.' },
          { id: 'c', q: 'Before intercepting the glide path, the aircraft should be:', o: ['Descending fast', 'Established on the final approach track in level flight', 'At FL100', 'On a base leg'], a: 1, why: 'Level segment before the GS.' },
          { id: 'd', q: 'Which approach clearance is correct?', o: ['"Turn left heading 310, cleared ILS approach runway 34C, report established"', '"Go ILS"', '"Land 34C"', '"Approach approved"'], a: 0, why: 'Standard phraseology.' },
          { id: 'e', q: 'If your vector will take the aircraft through the localizer, you:', o: ['Say nothing', 'Tell the pilot he will pass through the localizer', 'Cancel the approach', 'Use a heading of 90°'], a: 1, why: 'Avoid an unexpected capture.' },
          { id: 'f', q: 'An aircraft overshoots the localizer. You:', o: ['Wait for the tower', 'Give a correcting heading', 'Cancel its flight plan', 'Ask it to hold'], a: 1, why: 'Monitor and correct.' },
        ],
      },
      {
        id: 'M5AL3', title: 'Departures in the surveillance TMA', min: 15,
        objectives: ['Identify and climb departures', 'Separate departures from each other and from arrivals', 'Use SIDs, vectors and level restrictions'],
        body: `
<h3>First contact</h3>
<p>Identify the departure (code or Mode S ID, or PSR within 1 NM of the runway end), verify Mode C, and confirm the SID and cleared level. "SVA456, identified, climb FL240".</p>
<h3>Separation</h3>
<ul><li>Between departures: surveillance minima once both are identified, or the release conditions agreed with the tower (time, heading, level).</li><li>With arrivals: most TMAs design SIDs and STARs to cross with built-in vertical separation; when you vector or climb early, check the levels of the arrivals below.</li><li>Use "climb unrestricted", "climb FL150, expect higher in 10 miles", and turns off the SID to keep traffic apart. Wake minima apply to departures behind heavier traffic.</li></ul>
<h3>Leaving the TMA</h3>
<p>Coordinate any difference from the LOA with the area controller and transfer before the boundary, clear of conflicts.</p>
${key(['Identify and verify Mode C on first contact.', 'Use the release conditions until both aircraft are identified and separated by surveillance.', 'Watch where SIDs cross STARs; climb through arrivals only with separation.'])}
${src('Sources: ICAO Doc 4444, 6.3 and 8.6–8.7.')}`,
        ar: { title: 'المغادرة في TMA بالرادار', objectives: ['تحديد هوية المغادرين وإصعادهم', 'فصل المغادرين عن بعضهم وعن القادمين', 'استخدام SID والتوجيه وقيود المستوى'],
          body: `
<h3>الاتصال الأول</h3>
<p>حدد هوية المغادرة (الرمز أو نداء Mode S، أو PSR ضمن ميل من نهاية المدرج)، وتحقق من Mode C، وأكّد SID والمستوى المصرّح. «${en('SVA456, identified, climb FL240')}».</p>
<h3>الفصل</h3>
<ul><li>بين المغادرات: حدود المراقبة بعد تحديد هويتهما، أو شروط الإطلاق المتفق عليها مع البرج (وقت، اتجاه، مستوى).</li><li>مع القادمين: معظم TMA تصمم SID و STAR لتتقاطع بفصل رأسي مدمج؛ وعندما توجّه أو تُصعد مبكراً فتحقق من مستويات القادمين تحتها.</li><li>استخدم «${en('climb unrestricted')}»، «${en('climb FL150, expect higher in 10 miles')}»، والانعطاف عن SID لإبعاد الحركة. وحدود الاضطراب الخلفي تُطبق على المغادرة خلف الأثقل.</li></ul>
<h3>مغادرة TMA</h3>
<p>نسّق أي اختلاف عن الاتفاقية مع مراقب المنطقة، وحوّل الطائرة قبل الحد وهي خالية من التعارض.</p>
${keyA(['حدد الهوية وتحقق من Mode C في الاتصال الأول.', 'استخدم شروط الإطلاق حتى تُحدد هوية الطائرتين وتُفصلا بالرادار.', 'راقب تقاطع SID مع STAR؛ ولا تُصعد عبر القادمين إلا مع الفصل.'])}
${src('المصادر: Doc 4444 ‏6.3 و8.6–8.7.')}` },
        bank: [
          { id: 'a', q: 'On first contact with a departure you:', o: ['Vector it at once', 'Identify it and verify Mode C', 'Transfer it', 'Give EAT'], a: 1, why: 'Identification first.' },
          { id: 'b', q: 'Until two departures are identified, separation relies on:', o: ['Nothing', 'The release conditions agreed with the tower', 'TCAS', 'Pilot visual'], a: 1, why: 'Release conditions.' },
          { id: 'c', q: 'Before climbing a departure early through STAR levels, check:', o: ['The ATIS', 'The levels and positions of the arrivals', 'The weather only', 'The fuel'], a: 1, why: 'SID/STAR crossings.' },
          { id: 'd', q: '"Climb FL150, expect higher in 10 miles" helps the pilot:', o: ['Plan the climb', 'Hold', 'Descend', 'Change frequency'], a: 0, why: 'Expectation.' },
          { id: 'e', q: 'A Medium departs 2 minutes behind a Heavy on the same runway. Is wake separation met?', o: ['Yes', 'No, 3 minutes are needed', 'No, 5 NM are needed', 'Wake does not apply to departures'], a: 0, why: '2 minutes M behind H.' },
          { id: 'f', q: 'A departure will leave the TMA on a vector instead of its SID. You:', o: ['Transfer silently', 'Coordinate with the area controller', 'Ask the pilot to explain', 'Keep it'], a: 1, why: 'Differs from the LOA.' },
        ],
      },
    ],
  },
  {
    id: 'M6A', title: 'Surveillance approach operations (APS)', ar: 'عمليات الاقتراب بالرادار (APS)', track: 'APS', ready: true,
    lessons: [
      {
        id: 'M6AL1', title: 'Parallel runway operations', min: 20,
        objectives: ['Distinguish the parallel runway modes', 'State the runway spacing and separation requirements', 'Explain NTZ monitoring'],
        body: `
${table(['Mode', 'Runway centreline spacing', 'Key requirements'], [['1 Independent parallel approaches', '≥1035 m', 'Final tracks monitored; NTZ at least 610 m wide; separate monitor controllers; intercept ≤30°; 1000 ft vertical (or 3 NM) until established'], ['2 Dependent parallel approaches', '≥915 m', '3 NM (or wake) on the same final; 2 NM diagonal between aircraft on adjacent finals'], ['3 Independent parallel departures', '≥760 m', 'Tracks diverging by at least 15° immediately after take-off'], ['4 Segregated parallel operations', '≥760 m', 'One runway for approaches, the other for departures']])}
<h3>No transgression zone (NTZ)</h3>
<p>Between two final approach tracks in independent mode lies the NTZ. When an aircraft is seen to enter it, the monitor controller gives the aircraft on the adjacent final an immediate turn and climb: "SVA123, turn right immediately heading 040, climb to altitude 3000 ft". Aircraft are told they are making independent approaches.</p>
<h3>Practical points</h3>
<p>Tell pilots which runway they are vectored to early, put arrivals on the outer runway with higher altitudes before turn-in, and check that two turn-ins are never towards each other.</p>
${key(['Independent ≥1035 m with NTZ monitoring; dependent ≥915 m with 2 NM diagonal.', 'Independent departures ≥760 m with 15° divergence; segregated ≥760 m.', 'NTZ penetration → immediate turn and climb for the threatened aircraft.'])}
${src('Sources: ICAO Doc 4444, 6.7; Doc 9643 (Manual on Simultaneous Operations on Parallel or Near-Parallel Instrument Runways).')}`,
        ar: { title: 'تشغيل المدارج المتوازية', objectives: ['التمييز بين أنماط المدارج المتوازية', 'ذكر متطلبات المسافة بين المدارج والفصل', 'شرح مراقبة منطقة NTZ'],
          body: `
${table(['النمط', 'المسافة بين محوري المدرجين', 'المتطلبات الرئيسية'], [['1 اقترابات متوازية مستقلة', '≥1035 م', 'مراقبة المسارات النهائية؛ NTZ بعرض 610 م على الأقل؛ مراقبون مختصون؛ التقاط ≤30°؛ 1000 قدم رأسي (أو 3 أميال) حتى الاستقرار'], ['2 اقترابات متوازية معتمدة', '≥915 م', '3 أميال (أو الاضطراب) على نفس النهائي؛ و2 ميل قطرياً بين الطائرات على النهائيين المتجاورين'], ['3 مغادرات متوازية مستقلة', '≥760 م', 'مسارات تتباعد 15° على الأقل بعد الإقلاع مباشرة'], ['4 عمليات متوازية منفصلة', '≥760 م', 'مدرج للاقتراب وآخر للمغادرة']])}
<h3>منطقة عدم التجاوز (NTZ)</h3>
<p>بين مساري الاقتراب النهائي في النمط المستقل توجد NTZ. وعندما تُرى طائرة تدخلها، يعطي مراقب الرصد الطائرة على النهائي المجاور دوراناً وصعوداً فوريين: «${en('SVA123, turn right immediately heading 040, climb to altitude 3000 ft')}». ويُبلَّغ الطيارون بأنهم ينفذون اقترابات مستقلة.</p>
<h3>نقاط عملية</h3>
<p>أخبر الطيارين مبكراً بالمدرج الذي يُوجَّهون إليه، وضع القادمين على المدرج الخارجي على ارتفاعات أعلى قبل الانعطاف، وتأكد من ألا يكون انعطافان نحو بعضهما أبداً.</p>
${keyA(['المستقل ≥1035 م مع مراقبة NTZ؛ والمعتمد ≥915 م مع 2 ميل قطرياً.', 'المغادرات المستقلة ≥760 م مع تباعد 15°؛ والمنفصل ≥760 م.', 'دخول NTZ ← دوران وصعود فوري للطائرة المهددة.'])}
${src('المصادر: Doc 4444 ‏6.7؛ Doc 9643.')}` },
        bank: [
          { id: 'a', q: 'Minimum runway centreline spacing for independent parallel approaches:', o: ['760 m', '915 m', '1035 m', '1525 m'], a: 2, why: 'Doc 4444 6.7.' },
          { id: 'b', q: 'Dependent parallel approaches need a diagonal separation of:', o: ['1 NM', '2 NM', '3 NM', '5 NM'], a: 1, why: 'Doc 4444 6.7.' },
          { id: 'c', q: 'An aircraft enters the NTZ. The monitor controller:', o: ['Waits', 'Gives the aircraft on the adjacent final an immediate turn and climb', 'Clears both to land', 'Closes the airport'], a: 1, why: 'Break-out instruction.' },
          { id: 'd', q: 'Independent parallel departures require tracks diverging by at least:', o: ['5°', '15°', '30°', '45°'], a: 1, why: 'Doc 4444 6.7.' },
          { id: 'e', q: 'Segregated parallel operations use:', o: ['Both runways for arrivals', 'One runway for approaches, the other for departures', 'No ATC', 'Only VFR'], a: 1, why: 'Mode 4.' },
          { id: 'f', q: 'The minimum width of the NTZ is:', o: ['300 m', '610 m', '1035 m', '1 NM'], a: 1, why: 'Doc 4444 6.7.' },
        ],
      },
      {
        id: 'M6AL2', title: 'Missed approaches and go-arounds', min: 15,
        objectives: ['Handle a missed approach on the surveillance display', 'Separate it from departures and following arrivals', 'Re-sequence the aircraft'],
        body: `
<h3>What happens</h3>
<p>The aircraft follows the published missed approach unless ATC instructs otherwise. TWR tells APP at once; the aircraft calls APP.</p>
<h3>Controller actions</h3>
<ol><li>Look at the conflict first: departures climbing on a SID that crosses the missed approach, the next arrival on final, traffic in the missed approach holding fix.</li><li>Give a clear instruction: "SVA123, climb altitude 4000 ft, turn right heading 090" if the published procedure is not safe or not efficient.</li><li>Ask the reason if it helps planning (weather, unstable approach, runway occupied) — not during the busy first minute.</li><li>Fit the aircraft back into the sequence; tell it its number and expected track miles; inform the following aircraft if the reason affects them (wind shear, runway blocked).</li></ol>
<h3>Several go-arounds</h3>
<p>If the cause persists (runway blocked, weather below minima), stop the approaches, start holding, and consider diversions with the supervisor.</p>
${key(['Published missed approach unless instructed; TWR tells APP immediately.', 'Separate it from departures and the next arrival first.', 'Re-sequence and pass on the reason when it affects others.'])}
${src('Sources: ICAO Doc 4444, 6.5.6 and 8.9; Doc 8168.')}`,
        ar: { title: 'الاقتراب الفاشل وإعادة المحاولة', objectives: ['التعامل مع اقتراب فاشل على شاشة المراقبة', 'فصله عن المغادرات والقادمين التاليين', 'إعادة ترتيب الطائرة'],
          body: `
<h3>ما يحدث</h3>
<p>تتبع الطائرة الاقتراب الفاشل المنشور ما لم تعطِ المراقبة تعليمات أخرى. ويُبلغ البرج الاقتراب فوراً؛ وتتصل الطائرة بالاقتراب.</p>
<h3>إجراءات المراقب</h3>
<ol><li>انظر إلى التعارض أولاً: مغادرات تصعد على SID يتقاطع مع الاقتراب الفاشل، والقادم التالي على النهائي، والحركة في نقطة انتظار الاقتراب الفاشل.</li><li>أعطِ تعليمات واضحة: «${en('SVA123, climb altitude 4000 ft, turn right heading 090')}» إذا لم يكن الإجراء المنشور آمناً أو كفؤاً.</li><li>اسأل عن السبب إن أفاد في التخطيط (طقس، اقتراب غير مستقر، مدرج مشغول) — ليس في الدقيقة الأولى المزدحمة.</li><li>أعد الطائرة إلى التسلسل؛ وأخبرها برقمها والأميال المتوقعة؛ وأبلغ الطائرات التالية إذا كان السبب يؤثر عليها (قص ريح، مدرج مسدود).</li></ol>
<h3>عدة اقترابات فاشلة</h3>
<p>إذا استمر السبب (مدرج مسدود، طقس تحت الحدود)، أوقف الاقترابات وابدأ الانتظار، وادرس التحويل مع المشرف.</p>
${keyA(['الاقتراب الفاشل المنشور ما لم تُعطَ تعليمات؛ والبرج يُبلغ الاقتراب فوراً.', 'افصله عن المغادرات والقادم التالي أولاً.', 'أعد الترتيب وأبلغ السبب إذا أثّر على الآخرين.'])}
${src('المصادر: Doc 4444 ‏6.5.6 و8.9؛ Doc 8168.')}` },
        bank: [
          { id: 'a', q: 'Unless instructed otherwise, an aircraft going around follows:', o: ['Runway heading forever', 'The published missed approach procedure', 'The SID', 'The STAR'], a: 1, why: 'Doc 8168.' },
          { id: 'b', q: 'Your first concern with a go-around is:', o: ['The reason for it', 'Conflicts with departures and following arrivals', 'The paperwork', 'The ATIS'], a: 1, why: 'Separation first.' },
          { id: 'c', q: 'When should you ask the reason for the go-around?', o: ['Immediately on first contact', 'When it helps planning, not during the busy first minute', 'Never', 'After landing'], a: 1, why: 'Avoid distraction.' },
          { id: 'd', q: 'The runway is blocked and two aircraft have gone around. You:', o: ['Keep clearing approaches', 'Stop approaches, start holding, consider diversions', 'Clear them to land anyway', 'Ask TWR to hurry'], a: 1, why: 'Manage the cause.' },
          { id: 'e', q: 'A go-around was due to wind shear. You:', o: ['Keep it to yourself', 'Inform the following aircraft', 'Close the airport', 'Change the frequency'], a: 1, why: 'Pass information that affects others.' },
          { id: 'f', q: 'Who informs APP that an aircraft has gone around?', o: ['The pilot only', 'TWR, immediately', 'ACC', 'Nobody'], a: 1, why: 'TWR–APP coordination.' },
        ],
      },
      {
        id: 'M6AL3', title: 'Emergencies in surveillance approach', min: 15,
        objectives: ['Use the surveillance display to help an aircraft in emergency', 'Handle radio failure with surveillance', 'Handle an emergency descent in the TMA'],
        body: `
<h3>Helping with the display</h3>
<ul><li>Give the nearest suitable aerodromes with track and distance; offer vectors to final; give a shortened approach if the pilot needs it.</li><li>Keep the frequency quiet; move other traffic away and give them traffic information.</li><li>Inform TWR early: type, nature, POB, fuel, runway, ETA — so the rescue services can position.</li></ul>
<h3>Radio failure (7600) with surveillance</h3>
<p>Follow the aircraft on the display; keep its expected path and levels clear (it follows the last clearance and the radio failure procedure, 7 minutes then flight plan). Try other means: "if you read, squawk ident", "turn left heading 090". Tell TWR it may arrive without a call.</p>
<h3>Emergency descent</h3>
<p>Broadcast the warning, clear the airspace below, give traffic information and a safe level and heading; the aircraft may squawk 7700.</p>
${key(['Nearest aerodromes, vectors, short approach; quiet frequency; tell TWR early.', '7600: watch it, clear its path, try "squawk ident".', 'Emergency descent: broadcast, clear below, safe level and heading.'])}
${src('Sources: ICAO Doc 4444, 8.8 and 15.1–15.3; Annex 2, 3.6.5.')}`,
        ar: { title: 'الطوارئ في الاقتراب بالرادار', objectives: ['استخدام شاشة المراقبة لمساعدة طائرة في طوارئ', 'التعامل مع فقدان الاتصال بوجود المراقبة', 'التعامل مع النزول الاضطراري في TMA'],
          body: `
<h3>المساعدة بالشاشة</h3>
<ul><li>أعطِ أقرب المطارات المناسبة مع المسار والمسافة؛ واعرض التوجيه إلى النهائي؛ واعرض اقتراباً مختصراً إن احتاج الطيار.</li><li>حافظ على هدوء التردد؛ وأبعد الحركة الأخرى وأعطها معلومات الحركة.</li><li>أبلغ البرج مبكراً: النوع والطبيعة والأشخاص والوقود والمدرج ووقت الوصول — لتتمركز خدمات الإنقاذ.</li></ul>
<h3>فقدان الاتصال (7600) بوجود المراقبة</h3>
<p>تابع الطائرة على الشاشة؛ وأبقِ مسارها ومستوياتها المتوقعة خالية (فهي تتبع آخر تصريح وإجراء فقدان الاتصال: 7 دقائق ثم خطة الطيران). جرّب وسائل أخرى: «${en('if you read, squawk ident')}»، «${en('turn left heading 090')}». وأبلغ البرج أنها قد تصل دون نداء.</p>
<h3>النزول الاضطراري</h3>
<p>أذع التحذير، وأخلِ المجال الجوي تحتها، وأعطِ معلومات الحركة ومستوى واتجاهاً آمنين؛ وقد تضبط الطائرة 7700.</p>
${keyA(['أقرب المطارات، التوجيه، اقتراب مختصر؛ تردد هادئ؛ أبلغ البرج مبكراً.', '7600: تابعها، وأخلِ مسارها، وجرّب «squawk ident».', 'النزول الاضطراري: أذع، وأخلِ ما تحتها، ومستوى واتجاه آمنان.'])}
${src('المصادر: Doc 4444 ‏8.8 و15.1–15.3؛ الملحق 2 ‏3.6.5.')}` },
        bank: [
          { id: 'a', q: 'Which helps a pilot in emergency most on the surveillance display?', o: ['Long questions', 'Nearest suitable aerodromes, vectors and a short approach', 'A new SID', 'Speed control'], a: 1, why: 'Support.' },
          { id: 'b', q: 'With a 7600 aircraft on radar, a way to check whether it receives you:', o: ['"If you read, squawk ident"', '"Report your fuel"', 'Nothing', '"Climb FL410"'], a: 0, why: 'Other means of communication.' },
          { id: 'c', q: 'A radio-failed aircraft in surveillance airspace keeps its last level for:', o: ['3 minutes', '7 minutes', '20 minutes', '30 minutes'], a: 1, why: 'Annex 2 3.6.5.2.2.' },
          { id: 'd', q: 'Why inform TWR early about an emergency arrival?', o: ['For statistics', 'So rescue services can position', 'To close the airport', 'To change ATIS'], a: 1, why: 'RFFS positioning.' },
          { id: 'e', q: 'In an emergency descent, the first ATC action is to:', o: ['Ask why', 'Broadcast a warning and clear the airspace below', 'Transfer the aircraft', 'Stop all departures only'], a: 1, why: 'Doc 4444 15.1.4.' },
          { id: 'f', q: 'Other traffic on the frequency during an emergency should be:', o: ['Kept talking as normal', 'Moved away and given traffic information; frequency kept quiet', 'Told about the emergency in detail', 'Ignored'], a: 1, why: 'ASSIST.' },
        ],
      },
    ],
  },
  {
    id: 'M5C', title: 'En-route sector management (ACS)', ar: 'إدارة القطاع على الطريق (ACS)', track: 'ACS', ready: true,
    lessons: [
      {
        id: 'M5CL1', title: 'Sector planning and flow', min: 15,
        objectives: ['Explain sector capacity and traffic load', 'Describe the planner and executive roles', 'Use ATFM measures'],
        body: `
<h3>Capacity</h3>
<p>A sector can handle only a certain number of aircraft per hour safely (its declared capacity). Workload depends not only on numbers but on complexity: crossing flows, climbing and descending traffic, weather, military areas.</p>
<h3>Two controllers</h3>
${table(['Planner (PC)', 'Executive (EC)'], [['Looks 10–20 minutes ahead; checks entry conditions and coordinates', 'Talks to the aircraft; keeps separation now'], ['Detects conflicts with MTCD and strips/lists; plans levels', 'Carries out the plan; resolves tactical conflicts'], ['Coordinates with adjacent sectors and units', 'Tells the planner what changed']])}
<h3>Flow measures</h3>
<p>When demand exceeds capacity: open more sectors (split), reroute flows, level-cap traffic, apply miles-in-trail at the boundary, or ask the flow management unit for slots (calculated take-off times). Tell the supervisor early — measures take time to work.</p>
${key(['Capacity is about complexity, not only numbers.', 'Planner looks ahead and coordinates; executive controls now.', 'Split sectors, reroute, level caps, miles-in-trail, slots.'])}
${src('Sources: ICAO Doc 9971 (Manual on Collaborative ATFM); Doc 4444, ch. 3.')}`,
        ar: { title: 'تخطيط القطاع والتدفق', objectives: ['شرح سعة القطاع وحمل الحركة', 'وصف دور المخطط والمنفّذ', 'استخدام إجراءات إدارة التدفق'],
          body: `
<h3>السعة</h3>
<p>يستطيع القطاع التعامل بأمان مع عدد محدد فقط من الطائرات في الساعة (سعته المعلنة). والعبء لا يعتمد على العدد فقط بل على التعقيد: التدفقات المتقاطعة، والحركة الصاعدة والهابطة، والطقس، والمناطق العسكرية.</p>
<h3>مراقبان</h3>
${table(['المخطط (PC)', 'المنفّذ (EC)'], [['ينظر 10–20 دقيقة للأمام؛ ويراجع شروط الدخول وينسّق', 'يتحدث مع الطائرات؛ ويحافظ على الفصل الآن'], ['يكتشف التعارضات بـ MTCD والقوائم؛ ويخطط المستويات', 'ينفّذ الخطة؛ ويحل التعارضات التكتيكية'], ['ينسّق مع القطاعات والوحدات المجاورة', 'يخبر المخطط بما تغيّر']])}
<h3>إجراءات التدفق</h3>
<p>عندما يزيد الطلب على السعة: افتح قطاعات أكثر (تقسيم)، أو أعد توجيه التدفقات، أو حدد سقفاً للمستويات، أو طبق مسافات ثابتة عند الحد، أو اطلب من وحدة إدارة التدفق فترات إقلاع محددة. وأبلغ المشرف مبكراً — فالإجراءات تحتاج وقتاً لتؤثر.</p>
${keyA(['السعة تتعلق بالتعقيد لا بالعدد فقط.', 'المخطط ينظر للأمام وينسّق؛ والمنفّذ يراقب الآن.', 'تقسيم القطاعات، وإعادة التوجيه، وسقف المستوى، والمسافات الثابتة، وفترات الإقلاع.'])}
${src('المصادر: Doc 9971؛ Doc 4444 الفصل 3.')}` },
        bank: [
          { id: 'a', q: 'Sector workload depends on:', o: ['Only the number of aircraft', 'Numbers and complexity (crossings, level changes, weather)', 'The time of day only', 'The controller\'s age'], a: 1, why: 'Complexity matters.' },
          { id: 'b', q: 'Who normally talks to the aircraft?', o: ['The planner controller', 'The executive controller', 'The supervisor', 'Flow management'], a: 1, why: 'EC.' },
          { id: 'c', q: 'MTCD is mostly a tool for:', o: ['The executive, for immediate conflicts', 'The planner, to detect conflicts ahead', 'Pilots', 'The tower'], a: 1, why: 'Medium-term conflict detection.' },
          { id: 'd', q: 'Demand is above capacity for the next hour. A suitable measure is:', o: ['Do nothing', 'Split the sector or request ATFM measures', 'Reduce separation', 'Stop talking to aircraft'], a: 1, why: 'Flow measures.' },
          { id: 'e', q: '"Miles-in-trail" means:', o: ['A holding pattern', 'A fixed spacing between aircraft crossing a boundary', 'A level cap', 'A route change'], a: 1, why: 'Spacing at a point.' },
          { id: 'f', q: 'Why tell the supervisor early about overload?', o: ['Measures take time to work', 'He will control the traffic', 'For the report only', 'Not needed'], a: 0, why: 'Lead time.' },
        ],
      },
      {
        id: 'M5CL2', title: 'Climbing and descending traffic', min: 15,
        objectives: ['Resolve conflicts between climbing, descending and level traffic', 'Use rates and level-by restrictions', 'Plan top-of-descent with the next unit'],
        body: `
<p><b>Most en-route conflicts involve a level change.</b> Plan who goes through whom, and where.</p>
<h3>Techniques</h3>
<ul><li><b>Stop the climb/descent</b> below or above the conflicting traffic, then continue when clear ("climb FL300, expect FL360 after the crossing traffic").</li><li><b>Rate restrictions</b>: "descend FL250, rate 2000 ft per minute or greater" to be through a level before the crossing point.</li><li><b>Level-by restrictions</b>: "climb to reach FL330 by RASAN".</li><li><b>Lateral</b>: a heading or offset for a short time; direct routing to separate tracks.</li><li><b>Speed</b>: Mach numbers on same-direction tracks.</li></ul>
<h3>Check before you clear</h3>
<p>Before clearing a level change through another aircraft's level: is the traffic below/above identified and its Mode C verified? Will separation exist throughout the change, including at the crossing point? Consider performance: heavy aircraft climb slowly at high levels.</p>
<h3>Descent planning</h3>
<p>Descend early enough to meet the level agreed with the next unit (approach usually wants arrivals at a fixed level at the TMA entry point).</p>
${key(['Stop climb/descent, rates, level-by restrictions, headings, speed.', 'Check separation throughout the level change.', 'Plan descent to meet the LOA level at the boundary.'])}
${src('Sources: ICAO Doc 4444, 5.3 and 12.3.1.')}`,
        ar: { title: 'الحركة الصاعدة والهابطة', objectives: ['حل التعارضات بين الحركة الصاعدة والهابطة والمستوية', 'استخدام قيود المعدل والمستوى عند نقطة', 'تخطيط بداية النزول مع الوحدة التالية'],
          body: `
<p><b>معظم التعارضات على الطريق تتضمن تغيير مستوى.</b> خطط من يعبر عبر من، وأين.</p>
<h3>الأساليب</h3>
<ul><li><b>أوقف الصعود/النزول</b> تحت الحركة المتعارضة أو فوقها، ثم أكمل عند الخلو («${en('climb FL300, expect FL360 after the crossing traffic')}»).</li><li><b>قيود المعدل</b>: «${en('descend FL250, rate 2000 ft per minute or greater')}» لعبور المستوى قبل نقطة التقاطع.</li><li><b>قيود المستوى عند نقطة</b>: «${en('climb to reach FL330 by RASAN')}».</li><li><b>جانبياً</b>: اتجاه أو إزاحة لفترة قصيرة؛ ومسار مباشر لفصل المسارات.</li><li><b>السرعة</b>: أرقام ماخ على المسارات المتماثلة الاتجاه.</li></ul>
<h3>تحقق قبل التصريح</h3>
<p>قبل تصريح تغيير مستوى عبر مستوى طائرة أخرى: هل الحركة تحت/فوق محددة الهوية و Mode C متحقق منه؟ هل سيوجد الفصل طوال التغيير بما في ذلك عند نقطة التقاطع؟ وراعِ الأداء: الطائرات الثقيلة تصعد ببطء في المستويات العالية.</p>
<h3>تخطيط النزول</h3>
<p>أنزِل الطائرة مبكراً بما يكفي لتبلغ المستوى المتفق عليه مع الوحدة التالية (عادة يريد الاقتراب القادمين على مستوى ثابت عند نقطة دخول TMA).</p>
${keyA(['إيقاف الصعود/النزول، والمعدلات، والمستوى عند نقطة، والاتجاهات، والسرعة.', 'تحقق من الفصل طوال تغيير المستوى.', 'خطط النزول لتحقيق مستوى الاتفاقية عند الحد.'])}
${src('المصادر: Doc 4444 ‏5.3 و12.3.1.')}` },
        bank: [
          { id: 'a', q: 'Most en-route conflicts involve:', o: ['Level changes', 'Ground movements', 'VFR traffic only', 'Holding'], a: 0, why: 'Climb and descent.' },
          { id: 'b', q: '"Climb to reach FL330 by RASAN" is a:', o: ['Rate restriction', 'Level-by-a-point restriction', 'Heading', 'Speed'], a: 1, why: 'Restriction on where the level is reached.' },
          { id: 'c', q: 'Before clearing a climb through another aircraft\'s level you check:', o: ['Only the weather', 'That separation exists throughout the change, including at the crossing point', 'The pilot\'s preference', 'The sector boundary only'], a: 1, why: 'Throughout the manoeuvre.' },
          { id: 'd', q: 'Heavy aircraft at high levels often:', o: ['Climb slowly', 'Climb faster than light aircraft', 'Cannot descend', 'Need no separation'], a: 0, why: 'Performance.' },
          { id: 'e', q: 'Why plan the top of descent with the next unit\'s needs?', o: ['To meet the LOA level at the boundary', 'To save the pilot fuel only', 'It is not needed', 'To avoid ATIS'], a: 0, why: 'LOA levels.' },
          { id: 'f', q: '"Climb FL300, expect FL360 after the crossing traffic" is an example of:', o: ['Stopping the climb below the conflict', 'A rate restriction', 'An emergency instruction', 'Holding'], a: 0, why: 'Step climb.' },
        ],
      },
      {
        id: 'M5CL3', title: 'Transfer to adjacent units', min: 15,
        objectives: ['Apply the LOA conditions at sector and unit boundaries', 'Coordinate exceptions', 'Transfer communication correctly'],
        body: `
<h3>The standard</h3>
<p>Aircraft leave the sector at the levels, routes and points in the LOA (for example eastbound at odd levels, arrivals for an airport descending to FL240 by a boundary point). When the conditions are met, transfer is silent, supported by electronic messages (ABI / ACT / REV).</p>
<h3>Exceptions</h3>
<ul><li>Coordinate any difference: a different level or route, a direct routing, an aircraft still climbing or descending, a speed restriction, an emergency.</li><li>Pass revisions of estimates of 3 minutes or more, and any change in flight plan data.</li><li>"Request" and "approve": "SVA123, request FL330 instead of FL350 at the boundary" — "approved".</li></ul>
<h3>Communication</h3>
<p>Transfer communication before the boundary, clear of conflicts and in time for the next controller to act: "SVA123, contact SACA Control 132.4". If the next unit cannot accept, keep the aircraft and hold or vector it within your airspace.</p>
${key(['LOA conditions met → silent transfer.', 'Coordinate every difference; revise estimates of 3 minutes or more.', 'Transfer communication before the boundary, clear of conflicts.'])}
${src('Sources: ICAO Doc 4444, ch. 10 and 11; local LOAs.')}`,
        ar: { title: 'التحويل إلى الوحدات المجاورة', objectives: ['تطبيق شروط الاتفاقية عند حدود القطاعات والوحدات', 'تنسيق الاستثناءات', 'نقل الاتصال بشكل صحيح'],
          body: `
<h3>المعيار</h3>
<p>تغادر الطائرات القطاع على المستويات والمسارات والنقاط المحددة في الاتفاقية (مثلاً الشرقية على المستويات الفردية، والقادمة لمطار نازلة إلى FL240 عند نقطة الحد). وعند تحقق الشروط يكون النقل صامتاً، مدعوماً برسائل إلكترونية (${en('ABI / ACT / REV')}).</p>
<h3>الاستثناءات</h3>
<ul><li>نسّق أي اختلاف: مستوى أو مسار مختلف، أو مسار مباشر، أو طائرة ما زالت تصعد أو تنزل، أو قيد سرعة، أو طوارئ.</li><li>أرسل تعديلات التقديرات بـ 3 دقائق أو أكثر، وأي تغيير في بيانات خطة الطيران.</li><li>«الطلب» و«الموافقة»: «${en('SVA123, request FL330 instead of FL350 at the boundary')}» — «${en('approved')}».</li></ul>
<h3>الاتصال</h3>
<p>انقل الاتصال قبل الحد، خالياً من التعارض، وفي الوقت المناسب ليتصرف المراقب التالي: «${en('SVA123, contact SACA Control 132.4')}». وإذا لم تستطع الوحدة التالية القبول، فأبقِ الطائرة وانتظر بها أو وجّهها داخل مجالك.</p>
${keyA(['تحقق شروط الاتفاقية ← نقل صامت.', 'نسّق كل اختلاف؛ وعدّل التقديرات بـ 3 دقائق أو أكثر.', 'انقل الاتصال قبل الحد وخالياً من التعارض.'])}
${src('المصادر: Doc 4444 الفصلان 10 و11؛ الاتفاقيات المحلية.')}` },
        bank: [
          { id: 'a', q: 'An aircraft leaves your sector exactly as in the LOA. Transfer is:', o: ['Silent (with electronic coordination)', 'Always by telephone', 'Not allowed', 'Done by the pilot'], a: 0, why: 'LOA conditions met.' },
          { id: 'b', q: 'An estimate changes by 4 minutes. You:', o: ['Do nothing', 'Pass a revision', 'Tell the pilot only', 'Wait for the next unit'], a: 1, why: '3 minutes or more.' },
          { id: 'c', q: 'An aircraft will cross the boundary still climbing, not at the LOA level. You:', o: ['Transfer silently', 'Coordinate', 'Stop it at the boundary without telling', 'Change its route'], a: 1, why: 'Difference from the LOA.' },
          { id: 'd', q: 'The next unit cannot accept an aircraft. You:', o: ['Transfer anyway', 'Keep it and hold or vector it within your airspace', 'Tell the pilot to call them', 'Descend it'], a: 1, why: 'Responsibility stays with you.' },
          { id: 'e', q: 'Communication should be transferred:', o: ['After the boundary', 'Before the boundary, clear of conflicts', 'Only when the pilot asks', 'At the destination'], a: 1, why: 'In time for the next controller.' },
          { id: 'f', q: 'ABI/ACT/REV messages are used for:', o: ['Electronic coordination between units', 'Pilot weather', 'NOTAMs', 'ATIS'], a: 0, why: 'OLDI messages.' },
        ],
      },
    ],
  },
  {
    id: 'M6C', title: 'Area surveillance operations (ACS)', ar: 'عمليات مراقبة المنطقة بالرادار (ACS)', track: 'ACS', ready: true,
    lessons: [
      {
        id: 'M6CL1', title: 'RVSM operations', min: 15,
        objectives: ['State the RVSM band and minimum', 'Handle non-RVSM aircraft', 'Handle RVSM contingencies'],
        body: `
<h3>The basics</h3>
<p>Reduced vertical separation minimum (RVSM): <b>1000 ft between FL290 and FL410 inclusive</b> between RVSM-approved aircraft. Approval is shown by "W" in item 10 of the flight plan. Above FL410, and for non-approved aircraft, the minimum is <b>2000 ft</b>.</p>
<h3>Non-RVSM aircraft</h3>
<p>Non-approved civil aircraft are normally not allowed in RVSM airspace (except State aircraft or as published). If one is accepted, apply 2000 ft from all other traffic. Phraseology: the pilot includes "negative RVSM" on first contact and in level requests; the controller says "unable issue clearance into RVSM airspace, maintain FL280" when needed, and tells the next unit "negative RVSM" in coordination.</p>
<h3>Contingencies</h3>
<p>Severe turbulence or loss of equipment: the pilot reports "unable RVSM due turbulence" or "due equipment". Establish 2000 ft or horizontal separation from that aircraft, consider a level below FL290, and inform the next unit.</p>
${key(['RVSM: 1000 ft from FL290 to FL410 for approved aircraft ("W").', '2000 ft for non-RVSM aircraft and above FL410.', '"Negative RVSM", "unable RVSM due turbulence/equipment" → 2000 ft and inform the next unit.'])}
${src('Sources: ICAO Doc 4444, 5.3.2 and 12.3.1.10; Doc 9574 (Manual on RVSM).')}`,
        ar: { title: 'عمليات RVSM', objectives: ['ذكر نطاق RVSM وحده الأدنى', 'التعامل مع الطائرات غير المعتمدة لـ RVSM', 'التعامل مع حالات الطوارئ في RVSM'],
          body: `
<h3>الأساسيات</h3>
<p>الحد الأدنى المخفض للفصل الرأسي (RVSM): <b>1000 قدم بين FL290 و FL410 شاملة</b> بين الطائرات المعتمدة. ويظهر الاعتماد بالحرف «W» في البند 10 من خطة الطيران. وفوق FL410 وللطائرات غير المعتمدة الحد <b>2000 قدم</b>.</p>
<h3>الطائرات غير المعتمدة</h3>
<p>لا يُسمح عادةً للطائرات المدنية غير المعتمدة بالعمل في مجال RVSM (عدا طائرات الدولة أو كما يُنشر). وإذا قُبلت إحداها فطبق 2000 قدم عن كل الحركة الأخرى. العبارات: يضيف الطيار «${en('negative RVSM')}» في الاتصال الأول وطلبات المستوى؛ ويقول المراقب «${en('unable issue clearance into RVSM airspace, maintain FL280')}» عند الحاجة، ويُبلغ الوحدة التالية «${en('negative RVSM')}» في التنسيق.</p>
<h3>حالات الطوارئ</h3>
<p>الاضطراب الشديد أو فقد المعدات: يبلّغ الطيار «${en('unable RVSM due turbulence')}» أو «${en('due equipment')}». أوجد 2000 قدم أو فصلاً أفقياً عن تلك الطائرة، وادرس مستوى تحت FL290، وأبلغ الوحدة التالية.</p>
${keyA(['RVSM: ‏1000 قدم من FL290 إلى FL410 للطائرات المعتمدة («W»).', '2000 قدم لغير المعتمدة وفوق FL410.', '«negative RVSM» و «unable RVSM due turbulence/equipment» ← 2000 قدم وإبلاغ الوحدة التالية.'])}
${src('المصادر: Doc 4444 ‏5.3.2 و12.3.1.10؛ Doc 9574.')}` },
        bank: [
          { id: 'a', q: 'The RVSM band is:', o: ['FL250–FL410', 'FL290–FL410 inclusive', 'FL290–FL450', 'FL310–FL390'], a: 1, why: 'Doc 4444 5.3.2.' },
          { id: 'b', q: 'RVSM approval is shown in the flight plan by:', o: ['"R" in item 10', '"W" in item 10', '"S" in item 18', '"RVSM" in item 15'], a: 1, why: 'Item 10 W.' },
          { id: 'c', q: 'Vertical separation for a non-RVSM aircraft at FL330:', o: ['1000 ft', '2000 ft', '3000 ft', '500 ft'], a: 1, why: '2000 ft.' },
          { id: 'd', q: 'A pilot reports "unable RVSM due turbulence". You:', o: ['Ignore it', 'Establish 2000 ft or horizontal separation and inform the next unit', 'Climb it to FL430', 'Squawk 7700'], a: 1, why: 'RVSM contingency.' },
          { id: 'e', q: 'Above FL410, the vertical minimum is:', o: ['1000 ft', '2000 ft', '4000 ft', 'None'], a: 1, why: 'Doc 4444 5.3.2.' },
          { id: 'f', q: 'A non-RVSM aircraft pilot says on first contact:', o: ['"Negative RVSM"', '"RVSM approved"', '"Mayday"', 'Nothing'], a: 0, why: 'Doc 4444 12.3.1.10.' },
        ],
      },
      {
        id: 'M6CL2', title: 'Weather avoidance and deviations', min: 15,
        objectives: ['Handle deviation requests', 'Keep separation around weather', 'Inform the next sector'],
        body: `
<h3>Deviation requests</h3>
<p>Pilots see the weather on their radar better than you do. When a pilot asks "request deviation 20 miles left of track due weather", approve it if separation allows: "deviation approved, report clear of weather". If not, give an alternative (different level, other side, heading) and the reason, or tell the pilot when you can approve.</p>
<h3>Planning</h3>
<ul><li>Expect everyone on the same flow to deviate the same way: capacity falls, and gaps you planned close.</li><li>Use levels to separate deviating traffic; don't vector one aircraft into the weather to separate it.</li><li>Tell the next sector that aircraft are deviating and may enter at a different point; check that deviations do not take aircraft into restricted areas.</li></ul>
<h3>If the pilot cannot contact you</h3>
<p>Doc 4444 gives a contingency: the pilot may deviate, broadcast on 121.5 MHz, turn on lights, offset and change level by 300 ft (500 ft above FL410 in some contingencies) depending on direction.</p>
${key(['Approve if separation allows; otherwise give an alternative and the reason.', 'Expect the whole flow to deviate; use levels.', 'Tell the next sector; avoid restricted areas.'])}
${src('Sources: ICAO Doc 4444, 15.2.3 and 12.4.1.')}`,
        ar: { title: 'تجنب الطقس والانحراف', objectives: ['التعامل مع طلبات الانحراف', 'المحافظة على الفصل حول الطقس', 'إبلاغ القطاع التالي'],
          body: `
<h3>طلبات الانحراف</h3>
<p>يرى الطيارون الطقس على رادارهم أفضل منك. عندما يطلب الطيار «${en('request deviation 20 miles left of track due weather')}»، وافق إذا سمح الفصل: «${en('deviation approved, report clear of weather')}». وإلا فأعطِ بديلاً (مستوى مختلف، أو الجهة الأخرى، أو اتجاه) مع السبب، أو أخبر الطيار متى تستطيع الموافقة.</p>
<h3>التخطيط</h3>
<ul><li>توقع أن ينحرف الجميع على التدفق نفسه بالطريقة نفسها: تنخفض السعة وتُغلق الفجوات التي خططتها.</li><li>استخدم المستويات لفصل الحركة المنحرفة؛ ولا توجّه طائرة إلى الطقس لفصلها.</li><li>أبلغ القطاع التالي بأن الطائرات تنحرف وقد تدخل عند نقطة مختلفة؛ وتأكد من أن الانحرافات لا تدخل مناطق مقيدة.</li></ul>
<h3>إذا لم يستطع الطيار الاتصال بك</h3>
<p>تعطي ${en('Doc 4444')} إجراء طوارئ: قد ينحرف الطيار ويذيع على 121.5 ويشغّل الأضواء ويزيح ويغيّر المستوى بـ 300 قدم حسب الاتجاه.</p>
${keyA(['وافق إذا سمح الفصل؛ وإلا فبديل مع السبب.', 'توقع انحراف التدفق كله؛ واستخدم المستويات.', 'أبلغ القطاع التالي؛ وتجنب المناطق المقيدة.'])}
${src('المصادر: Doc 4444 ‏15.2.3 و12.4.1.')}` },
        bank: [
          { id: 'a', q: 'A pilot requests a weather deviation and separation allows. You say:', o: ['"Unable"', '"Deviation approved, report clear of weather"', '"Maintain track"', '"Squawk ident"'], a: 1, why: 'Standard phraseology.' },
          { id: 'b', q: 'If you cannot approve a deviation, you:', o: ['Say nothing', 'Give an alternative and the reason', 'Tell the pilot to divert', 'Ignore him'], a: 1, why: 'Help the pilot.' },
          { id: 'c', q: 'When weather sits across a flow, expect:', o: ['Only one aircraft to deviate', 'Most aircraft to deviate the same way, reducing capacity', 'No change', 'Faster traffic'], a: 1, why: 'Plan for it.' },
          { id: 'd', q: 'A good way to separate deviating traffic is:', o: ['Vector one into the weather', 'Use different levels', 'Stop all traffic', 'Increase speed'], a: 1, why: 'Levels.' },
          { id: 'e', q: 'Why inform the next sector?', o: ['Aircraft may enter at a different point', 'For statistics', 'They decide deviations', 'Not needed'], a: 0, why: 'Their picture changes.' },
          { id: 'f', q: 'Without ATC contact, a pilot deviating for weather may change level by:', o: ['1000 ft', '300 ft', '2000 ft', 'Nothing'], a: 1, why: 'Doc 4444 15.2.3.' },
        ],
      },
      {
        id: 'M6CL3', title: 'Emergencies en route', min: 15,
        objectives: ['Handle a depressurisation and emergency descent', 'Handle a diversion', 'Handle fuel and medical emergencies at high level'],
        body: `
<h3>Emergency descent</h3>
<p>A cabin depressurisation leads to an immediate descent to about 10000 ft. The crew may turn off the airway and squawk 7700. The controller broadcasts: "emergency descent at RASAN, all aircraft below FL350 within 20 miles of RASAN leave immediately", gives traffic information, clears the levels below and assigns a safe level (minimum sector altitude) and a route.</p>
<h3>Diversion</h3>
<p>Give the nearest suitable aerodromes with distance and weather, clear a direct route, descend early, coordinate with the next units and the destination approach, and pass information about the emergency.</p>
<h3>Fuel and medical</h3>
<p>"Minimum fuel": no priority, but avoid delay and tell the next unit. "MAYDAY fuel": priority. A medical emergency (PAN PAN) usually means a diversion or priority: ask for the requirement (ambulance at arrival), inform the destination.</p>
<h3>Always</h3>
<p>ASSIST; inform the supervisor; record the times; tell adjacent units — the aircraft may enter their airspace unexpectedly.</p>
${key(['Emergency descent: broadcast, clear below, safe level and route.', 'Diversion: nearest aerodromes, direct route, early descent, coordination.', 'MINIMUM FUEL ≠ emergency; MAYDAY FUEL = priority. Tell adjacent units.'])}
${src('Sources: ICAO Doc 4444, 15.1–15.2 and 15.5.')}`,
        ar: { title: 'الطوارئ على الطريق', objectives: ['التعامل مع فقدان الضغط والنزول الاضطراري', 'التعامل مع التحويل', 'التعامل مع طوارئ الوقود والحالات الطبية في المستويات العالية'],
          body: `
<h3>النزول الاضطراري</h3>
<p>يؤدي فقدان ضغط المقصورة إلى نزول فوري إلى نحو 10000 قدم. وقد يخرج الطاقم عن الممر ويضبط 7700. ويذيع المراقب: «${en('emergency descent at RASAN, all aircraft below FL350 within 20 miles of RASAN leave immediately')}»، ويعطي معلومات الحركة، ويخلي المستويات تحتها، ويخصص مستوى آمناً (الحد الأدنى للقطاع) ومساراً.</p>
<h3>التحويل</h3>
<p>أعطِ أقرب المطارات المناسبة مع المسافة والطقس، وأخلِ مساراً مباشراً، وأنزِل الطائرة مبكراً، ونسّق مع الوحدات التالية واقتراب الوجهة، وأرسل معلومات الطوارئ.</p>
<h3>الوقود والحالات الطبية</h3>
<p>«${en('Minimum fuel')}»: لا أولوية لكن تجنب التأخير وأبلغ الوحدة التالية. و«${en('MAYDAY fuel')}»: أولوية. والحالة الطبية (PAN PAN) تعني عادة تحويلاً أو أولوية: اسأل عن المتطلبات (إسعاف عند الوصول) وأبلغ الوجهة.</p>
<h3>دائماً</h3>
<p>ASSIST؛ وأبلغ المشرف؛ وسجّل الأوقات؛ وأبلغ الوحدات المجاورة — فقد تدخل الطائرة مجالها فجأة.</p>
${keyA(['النزول الاضطراري: أذع، وأخلِ ما تحتها، ومستوى ومسار آمنان.', 'التحويل: أقرب المطارات، ومسار مباشر، ونزول مبكر، وتنسيق.', 'MINIMUM FUEL ليس طوارئ؛ و MAYDAY FUEL أولوية. أبلغ الوحدات المجاورة.'])}
${src('المصادر: Doc 4444 ‏15.1–15.2 و15.5.')}` },
        bank: [
          { id: 'a', q: 'After a depressurisation, the aircraft typically descends to about:', o: ['FL250', '10000 ft', '3000 ft', 'Ground level'], a: 1, why: 'Breathable altitude.' },
          { id: 'b', q: 'The controller\'s broadcast warns aircraft:', o: ['Above the descending aircraft', 'Below the descending aircraft, within a distance of a point', 'On the ground', 'Only at the destination'], a: 1, why: 'Doc 4444 15.1.4.' },
          { id: 'c', q: 'In a diversion you give:', o: ['Nearest suitable aerodromes with distance and weather', 'Only a new squawk', 'Speed control', 'Nothing until asked'], a: 0, why: 'Support.' },
          { id: 'd', q: 'A pilot declares "minimum fuel". This is:', o: ['A distress', 'Not an emergency, but delays should be avoided; tell the next unit', 'An urgency', 'A radio failure'], a: 1, why: 'Doc 4444 15.5.' },
          { id: 'e', q: 'Why tell adjacent units about an emergency descent?', o: ['The aircraft may enter their airspace unexpectedly', 'For statistics', 'They will land it', 'Not needed'], a: 0, why: 'Coordination.' },
          { id: 'f', q: 'A medical emergency (PAN PAN): you should ask for:', o: ['The patient\'s name', 'The requirement at arrival (e.g. ambulance) and intentions', 'The ticket number', 'Nothing'], a: 1, why: 'Support.' },
        ],
      },
    ],
  },
];
