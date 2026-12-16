// 054 Surveillance Control APS / ACS — common modules 1–4.
// Sources: ICAO Doc 4444 (ch. 4, 8, 15), Annex 10 Vol IV, Annex 11; Doc 9426; local examples on the SACA training sectors.
import { fig, figA, key, keyA, en, table, src, flow, svg, NAVY, BLUE, GR, OR, OK, RED } from '../lib/kit.js';

const F_WAKE = svg(680, 170,
  [['J', 'A380', 60], ['H', '≥136 t', 200], ['M', '7–136 t', 340], ['L', '≤7 t', 480]].map(([c, t, x]) =>
    `<circle cx="${x + 40}" cy="55" r="${c === 'J' ? 30 : c === 'H' ? 26 : c === 'M' ? 20 : 14}" fill="${c === 'J' ? '#fde3e3' : c === 'H' ? '#ffe9d6' : c === 'M' ? '#eaf2fb' : '#e7f6ee'}" stroke="${NAVY}"/><text x="${x + 40}" y="61" text-anchor="middle" font-weight="700" font-size="16" fill="${NAVY}">${c}</text><text x="${x + 40}" y="105" text-anchor="middle" font-size="11" fill="${GR}">${t}</text>`).join('') +
  `<text x="10" y="140" font-size="11.5" fill="${NAVY}">On approach: J→H 6 · J→M 7 · J→L 8 · H→H 4 · H→M 5 · H→L 6 · M→L 5 NM</text>` +
  `<text x="10" y="160" font-size="11" fill="${GR}">ICAO wake turbulence categories (MTOM). The leader is written first.</text>`, 'ICAO wake turbulence categories and approach minima');

const F_LEVEL = svg(680, 170,
  `<rect x="60" y="70" width="560" height="30" fill="#eaf2fb" stroke="${BLUE}" stroke-dasharray="4 3"/><text x="340" y="90" text-anchor="middle" font-size="12" fill="${BLUE}">assigned level ±300 ft = maintaining / reached</text>` +
  `<line x1="60" y1="40" x2="620" y2="40" stroke="${RED}" stroke-dasharray="6 4"/><text x="70" y="34" font-size="11" fill="${RED}">more than 300 ft away in the expected direction = level vacated / passed</text>` +
  `<text x="10" y="150" font-size="11" fill="${GR}">Mode C is verified when it reads within ±300 ft of the reported or assigned level (Doc 4444, 8.5.5).</text>`, 'Mode C tolerances');

export const COMMON_054 = [
  {
    id: 'M1', title: 'Surveillance systems and identification', ar: 'أنظمة المراقبة وتحديد الهوية', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'PSR, SSR, Mode S and ADS-B', min: 15,
        objectives: ['Explain what each surveillance source shows the controller', 'Verify Mode C and apply the level tolerances', 'Recognise the limits of each source'],
        body: `
<p><b>The picture on the display is processed data from several sensors — know what you are looking at.</b></p>
${table(['Source', 'On the display', 'Watch for'], [['PSR', 'Primary plot, no label unless correlated', 'Weather and ground clutter; no level'], ['SSR Mode A/C', 'Code and pressure altitude', 'False targets (reflections), garbling when aircraft are close, unverified Mode C'], ['Mode S', 'Aircraft identification from the transponder; selected level (SFL)', 'SFL is what the crew set, not necessarily the clearance'], ['ADS-B / MLAT', 'GNSS-based position updated about every second', 'Position depends on the aircraft\'s navigation integrity']])}
<h3>Verifying Mode C (Doc 4444, 8.5.5)</h3>
${fig('1.1', 'Mode C tolerances.', F_LEVEL)}
<ul><li>Verify the level on first contact: it is valid if it reads within <b>±300 ft</b> of the level the pilot reports.</li><li>If not, tell the pilot and ask him to check the altimeter setting; if the error persists, ask him to stop Mode C and tell the next unit.</li><li>An aircraft is <b>maintaining</b> a level while Mode C reads within ±300 ft; it has <b>vacated</b> a level when Mode C has changed by more than 300 ft in the expected direction.</li></ul>
${key(['Know the source of each symbol: PSR, SSR, Mode S, ADS-B.', 'Verify Mode C on first contact: ±300 ft.', 'Vacated = more than 300 ft away in the expected direction.', 'Mode S selected level is the crew\'s setting, not the clearance.'])}
${src('Sources: ICAO Doc 4444, 8.3–8.5; Annex 10 Vol IV.')}`,
        ar: { title: 'PSR و SSR و Mode S و ADS-B', objectives: ['شرح ما يعرضه كل مصدر مراقبة للمراقب', 'التحقق من Mode C وتطبيق حدود المستوى', 'التعرف على حدود كل مصدر'],
          body: `
<p><b>الصورة على الشاشة بيانات معالجة من عدة حساسات — اعرف ما تنظر إليه.</b></p>
${table(['المصدر', 'على الشاشة', 'انتبه إلى'], [['PSR', 'نقطة أولية بلا بطاقة ما لم تُربط', 'صدى الطقس والأرض؛ ولا مستوى'], ['SSR Mode A/C', 'الرمز والارتفاع الضغطي', 'أهداف كاذبة (انعكاسات)، وتداخل الردود عند تقارب الطائرات، و Mode C غير متحقق منه'], ['Mode S', 'نداء الطائرة من المستجيب؛ والمستوى المختار (SFL)', 'SFL هو ما ضبطه الطاقم وليس بالضرورة التصريح'], ['ADS-B / MLAT', 'موقع مبني على GNSS يُحدّث نحو كل ثانية', 'الموقع يعتمد على سلامة ملاحة الطائرة']])}
<h3>التحقق من Mode C (${en('Doc 4444 8.5.5')})</h3>
${figA('1.1', 'حدود Mode C.', F_LEVEL)}
<ul><li>تحقق من المستوى في الاتصال الأول: يكون صحيحاً إذا كان ضمن <b>±300 قدم</b> من المستوى الذي يبلّغه الطيار.</li><li>وإلا فأبلغ الطيار واطلب منه التحقق من ضبط مقياس الارتفاع؛ وإذا استمر الخطأ اطلب إيقاف Mode C وأبلغ الوحدة التالية.</li><li>تكون الطائرة <b>محافظة</b> على المستوى ما دام Mode C ضمن ±300 قدم؛ وتكون قد <b>أخلت</b> المستوى عندما يتغير Mode C بأكثر من 300 قدم في الاتجاه المتوقع.</li></ul>
${keyA(['اعرف مصدر كل رمز: PSR و SSR و Mode S و ADS-B.', 'تحقق من Mode C في الاتصال الأول: ±300 قدم.', 'الإخلاء = أكثر من 300 قدم في الاتجاه المتوقع.', 'المستوى المختار في Mode S هو ضبط الطاقم لا التصريح.'])}
${src('المصادر: Doc 4444 ‏8.3–8.5؛ الملحق 10 المجلد الرابع.')}` },
        bank: [
          { id: 'a', q: 'Mode C is verified when it is within ___ of the reported level.', o: ['±100 ft', '±200 ft', '±300 ft', '±500 ft'], a: 2, why: 'Doc 4444 8.5.5.1.' },
          { id: 'b', q: 'Mode C shows FL172 while the pilot reports FL180 after checking the altimeter. You:', o: ['Use Mode C', 'Ask the pilot to stop Mode C (if the error persists) and inform the next unit', 'Ignore it', 'Change his level'], a: 1, why: 'Doc 4444 8.5.5.1.' },
          { id: 'c', q: 'An aircraft cleared to descend from FL200 has vacated FL200 when Mode C shows:', o: ['FL199', 'FL198', 'FL196 or lower', 'Any change'], a: 2, why: 'More than 300 ft in the expected direction.' },
          { id: 'd', q: 'The Mode S selected level shows FL240 but the clearance was FL260. This means:', o: ['The clearance is FL240', 'The crew may have set the wrong level — check', 'Mode S is faulty', 'Nothing'], a: 1, why: 'SFL is the crew setting.' },
          { id: 'e', q: 'Which source gives position but no level?', o: ['PSR', 'Mode C', 'Mode S', 'ADS-B'], a: 0, why: 'Primary radar.' },
          { id: 'f', q: 'False SSR targets are often caused by:', o: ['Reflections from buildings or terrain', 'ADS-B', 'Mode C errors', 'Wind'], a: 0, why: 'Reflections produce false replies.' },
        ],
      },
      {
        id: 'M1L2', title: 'Identification methods', min: 15,
        objectives: ['Apply the PSR and SSR identification methods', 'Inform the pilot of identification', 'Explain transfer of identification'],
        body: `
<p><b>No surveillance service before the aircraft is identified.</b></p>
<h3>SSR / Mode S / ADS-B methods (Doc 4444, 8.6.2.4)</h3>
<ul><li>Recognising the aircraft identification in the label (Mode S or ADS-B aircraft ID, correlated with the flight plan).</li><li>Observing compliance with an instruction to set a specific discrete code.</li><li>Observing an IDENT feature when requested ("squawk ident").</li><li>Transfer of identification from another controller.</li></ul>
<h3>PSR methods (8.6.3)</h3>
<ul><li>Correlating a position with a position report over a point shown on the display, when the track is consistent with the aircraft's path.</li><li>Observing a departing aircraft's position within 1 NM of the end of the runway, and its track consistent with the departure.</li><li>Observing an identifying turn of 30° or more, when only one position responds.</li><li>Transfer of identification.</li></ul>
<h3>Telling the pilot</h3>
<p>"SVA123, identified, 25 miles north of SAX." Pass position information on identification when it is not otherwise obvious, and when the pilot asks. Keep identification by watching the track continuously; re-identify if in doubt.</p>
${key(['SSR: aircraft ID, discrete code, IDENT, transfer.', 'PSR: position report, departure within 1 NM of runway end, turn of 30° or more, transfer.', 'Inform the pilot "identified" with the position.'])}
${src('Source: ICAO Doc 4444, 8.6.')}`,
        ar: { title: 'طرق تحديد الهوية', objectives: ['تطبيق طرق تحديد الهوية بـ PSR و SSR', 'إبلاغ الطيار بتحديد الهوية', 'شرح نقل تحديد الهوية'],
          body: `
<p><b>لا خدمة مراقبة قبل تحديد هوية الطائرة.</b></p>
<h3>طرق SSR و Mode S و ADS-B (${en('Doc 4444 8.6.2.4')})</h3>
<ul><li>التعرف على نداء الطائرة في البطاقة (نداء Mode S أو ADS-B مربوطاً بخطة الطيران).</li><li>ملاحظة امتثال الطائرة لتعليمات ضبط رمز محدد.</li><li>ملاحظة ميزة IDENT عند طلبها («${en('squawk ident')}»).</li><li>نقل الهوية من مراقب آخر.</li></ul>
<h3>طرق PSR (‏8.6.3)</h3>
<ul><li>مطابقة الموقع مع تقرير موقع فوق نقطة ظاهرة على الشاشة، عندما يتسق المسار مع مسار الطائرة.</li><li>ملاحظة موقع طائرة مغادرة ضمن ميل واحد من نهاية المدرج ومسارها متسق مع المغادرة.</li><li>ملاحظة دوران تعريفي بـ 30° أو أكثر عندما يستجيب هدف واحد فقط.</li><li>نقل الهوية.</li></ul>
<h3>إبلاغ الطيار</h3>
<p>«${en('SVA123, identified, 25 miles north of SAX')}». أعطِ معلومات الموقع عند تحديد الهوية إذا لم تكن واضحة بطريقة أخرى، وعندما يطلبها الطيار. وحافظ على الهوية بمتابعة المسار باستمرار، وأعد تحديدها عند الشك.</p>
${keyA(['SSR: نداء الطائرة، رمز محدد، IDENT، النقل.', 'PSR: تقرير موقع، مغادرة ضمن ميل من نهاية المدرج، دوران 30° أو أكثر، النقل.', 'أبلغ الطيار «identified» مع الموقع.'])}
${src('المصدر: Doc 4444 ‏8.6.')}` },
        bank: [
          { id: 'a', q: 'Which is an SSR identification method?', o: ['A turn of 30°', 'Observing compliance with an instruction to set a discrete code', 'A departure within 1 NM of the runway end', 'A position report'], a: 1, why: 'Doc 4444 8.6.2.4.' },
          { id: 'b', q: 'A PSR identifying turn must be at least:', o: ['10°', '20°', '30°', '90°'], a: 2, why: 'Doc 4444 8.6.3.1 c.' },
          { id: 'c', q: 'A departing aircraft can be identified by PSR when observed within ___ of the end of the runway.', o: ['1 NM', '3 NM', '5 NM', '10 NM'], a: 0, why: 'Doc 4444 8.6.3.1 b.' },
          { id: 'd', q: 'May a surveillance service be given before identification?', o: ['Yes', 'No', 'Only vectors', 'Only speed control'], a: 1, why: 'Identification comes first.' },
          { id: 'e', q: 'The phrase used after identification is:', o: ['"Radar contact" only', '"Identified" with the position', '"Roger"', '"Squawk ident"'], a: 1, why: 'Doc 4444 12.4.' },
          { id: 'f', q: 'You lose sight of the track briefly and two tracks merge. You should:', o: ['Assume it is the same aircraft', 'Re-identify the aircraft', 'Terminate the service', 'Ask the next sector'], a: 1, why: 'Re-identify if in doubt.' },
        ],
      },
      {
        id: 'M1L3', title: 'Position information and termination of service', min: 10,
        objectives: ['Give position information', 'Terminate identification and the surveillance service', 'Explain the controller\'s duties when an aircraft leaves coverage'],
        body: `
<h3>Position information</h3>
<p>Give the position as: a bearing and distance from a significant point or navigation aid ("12 miles north-east of SAX"), a position relative to a known geographical feature, or the distance to touchdown on final. Tell the pilot when he is identified, when he is vectored off a route, and when he asks.</p>
<h3>Termination</h3>
<p>Tell the pilot when the surveillance service is terminated, and give any instruction he needs to continue (e.g. resume position reports): "SVA123, identification terminated due radar failure, resume position reports", or "radar service terminated, contact SACA Tower 118.2". Termination is also implied when the aircraft is transferred to a unit that does not provide a surveillance service, after a clear instruction.</p>
<p>When an aircraft is about to leave coverage, warn the pilot and make sure procedural separation exists before the service ends.</p>
${key(['Position: bearing and distance from a point, or distance from touchdown.', 'Tell the pilot when the service ends and what to do next.', 'Procedural separation before an aircraft leaves coverage.'])}
${src('Sources: ICAO Doc 4444, 8.6.4–8.6.5 and 12.4.')}`,
        ar: { title: 'معلومات الموقع وإنهاء الخدمة', objectives: ['إعطاء معلومات الموقع', 'إنهاء الهوية وخدمة المراقبة', 'شرح واجبات المراقب عندما تخرج طائرة من التغطية'],
          body: `
<h3>معلومات الموقع</h3>
<p>أعطِ الموقع: اتجاهاً ومسافة من نقطة مهمة أو مساعد ملاحة («${en('12 miles north-east of SAX')}»)، أو موقعاً بالنسبة إلى معلم جغرافي معروف، أو المسافة إلى نقطة الملامسة على النهائي. وأبلغ الطيار عند تحديد هويته، وعند توجيهه بعيداً عن المسار، وعندما يطلب.</p>
<h3>الإنهاء</h3>
<p>أبلغ الطيار عند إنهاء خدمة المراقبة وأعطه أي تعليمات يحتاجها للاستمرار (مثل استئناف تقارير الموقع): «${en('SVA123, identification terminated due radar failure, resume position reports')}»، أو «${en('radar service terminated, contact SACA Tower 118.2')}». ويُعدّ الإنهاء ضمنياً أيضاً عند تحويل الطائرة بتعليمات واضحة إلى وحدة لا تقدم خدمة مراقبة.</p>
<p>عندما توشك طائرة على الخروج من التغطية، حذّر الطيار وتأكد من وجود فصل إجرائي قبل انتهاء الخدمة.</p>
${keyA(['الموقع: اتجاه ومسافة من نقطة، أو مسافة من الملامسة.', 'أبلغ الطيار عند انتهاء الخدمة وما يفعله بعدها.', 'فصل إجرائي قبل خروج الطائرة من التغطية.'])}
${src('المصادر: Doc 4444 ‏8.6.4–8.6.5 و12.4.')}` },
        bank: [
          { id: 'a', q: 'Which is a correct form of position information?', o: ['"You are somewhere north"', '"12 miles north-east of SAX"', '"Near the city"', '"On my screen"'], a: 1, why: 'Bearing and distance from a significant point.' },
          { id: 'b', q: 'When the surveillance service ends, the controller:', o: ['Says nothing', 'Informs the pilot and gives any instruction needed to continue', 'Changes the squawk only', 'Transfers without telling'], a: 1, why: 'Doc 4444 8.6.5.' },
          { id: 'c', q: 'After a radar failure, the typical instruction is:', o: ['"Squawk 7700"', '"Identification terminated, resume position reports"', '"Report clear of conflict"', '"Climb FL410"'], a: 1, why: 'Return to procedural reporting.' },
          { id: 'd', q: 'Before an aircraft leaves surveillance coverage, ensure:', o: ['It has a new squawk', 'Procedural separation exists', 'It is level', 'Nothing'], a: 1, why: 'Separation must not depend on the lost service.' },
          { id: 'e', q: 'When must the pilot be told his position?', o: ['Never', 'On identification (when not obvious), when vectored off a route, and on request', 'Every minute', 'Only on final'], a: 1, why: 'Doc 4444 8.6.4.' },
          { id: 'f', q: 'On final approach, position is often given as:', o: ['Distance from touchdown', 'Bearing from the tower', 'Latitude and longitude', 'Squawk'], a: 0, why: '"6 miles from touchdown".' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'Vectoring and speed control', ar: 'التوجيه والتحكم في السرعة', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'Radar vectoring', min: 15,
        objectives: ['State the purposes of vectoring', 'Use vectoring phraseology and give the reason', 'Keep terrain clearance and end vectoring correctly'],
        body: `
<p><b>When you vector, you navigate — and you own the terrain clearance.</b></p>
<h3>Purposes</h3>
<p>Separation, sequencing, expediting, avoiding weather on request, leading an aircraft to final, helping a pilot who is lost or in difficulty.</p>
<h3>Phraseology</h3>
<ul><li>"Turn left heading 270", "fly heading 090", "continue present heading", "turn right 20 degrees" (for a quick resolution).</li><li>Give the reason: "for spacing", "for sequencing", "vectoring for ILS approach runway 34C".</li><li>End: "resume own navigation, direct KUVUL, track 356, distance 40 miles" — with the position if needed.</li></ul>
<h3>Rules</h3>
<ul><li>Assign levels at or above the minimum vectoring/surveillance altitude while vectoring below the minimum en-route altitude — the controller is responsible for terrain clearance.</li><li>Do not vector an aircraft into airspace where it cannot be controlled, or into restricted areas.</li><li>Tell the pilot what to expect ("expect vectors across the localizer for spacing").</li></ul>
${key(['Vector for separation, sequencing, expedition or on request.', 'Say heading in three digits and give the reason.', 'While vectoring, you are responsible for terrain clearance: use the minimum vectoring altitude.', 'End with "resume own navigation" and a route.'])}
${src('Sources: ICAO Doc 4444, 8.6.5 and 12.4; local minimum surveillance altitude chart.')}`,
        ar: { title: 'التوجيه الراداري', objectives: ['ذكر أغراض التوجيه', 'استخدام عبارات التوجيه مع ذكر السبب', 'المحافظة على الارتفاع عن التضاريس وإنهاء التوجيه بشكل صحيح'],
          body: `
<p><b>عندما توجّه فأنت تتولى الملاحة — وأنت مسؤول عن الارتفاع الآمن عن التضاريس.</b></p>
<h3>الأغراض</h3>
<p>الفصل، والترتيب، والتعجيل، وتجنب الطقس بطلب الطيار، والقيادة إلى النهائي، ومساعدة الطيار التائه أو الذي في صعوبة.</p>
<h3>العبارات</h3>
<ul><li>«${en('Turn left heading 270')}»، «${en('fly heading 090')}»، «${en('continue present heading')}»، «${en('turn right 20 degrees')}» (للحل السريع).</li><li>اذكر السبب: «${en('for spacing')}»، «${en('for sequencing')}»، «${en('vectoring for ILS approach runway 34C')}».</li><li>الإنهاء: «${en('resume own navigation, direct KUVUL, track 356, distance 40 miles')}» — مع الموقع عند الحاجة.</li></ul>
<h3>القواعد</h3>
<ul><li>خصّص مستويات عند أو فوق الحد الأدنى لارتفاع التوجيه عند التوجيه تحت الحد الأدنى للطريق — فالمراقب مسؤول عن الارتفاع عن التضاريس.</li><li>لا توجّه الطائرة إلى مجال لا يمكن مراقبتها فيه أو إلى مناطق مقيدة.</li><li>أخبر الطيار بما يتوقعه («${en('expect vectors across the localizer for spacing')}»).</li></ul>
${keyA(['التوجيه للفصل أو الترتيب أو التعجيل أو بالطلب.', 'الاتجاه بثلاثة أرقام مع ذكر السبب.', 'أثناء التوجيه أنت مسؤول عن الارتفاع عن التضاريس: استخدم الحد الأدنى لارتفاع التوجيه.', 'الإنهاء بـ «resume own navigation» مع مسار.'])}
${src('المصادر: Doc 4444 ‏8.6.5 و12.4؛ خريطة الحد الأدنى لارتفاع المراقبة المحلية.')}` },
        bank: [
          { id: 'a', q: 'While vectoring an aircraft below the minimum en-route altitude, who is responsible for terrain clearance?', o: ['The pilot', 'The controller', 'The airline', 'Nobody'], a: 1, why: 'Assign levels at or above the minimum vectoring altitude.' },
          { id: 'b', q: 'Which is the correct phrase to end vectoring?', o: ['"Vectors complete"', '"Resume own navigation, direct KUVUL"', '"Proceed as you like"', '"Radar service terminated" only'], a: 1, why: 'Doc 4444 12.4.' },
          { id: 'c', q: 'A heading is given as:', o: ['"Heading two seven"', '"Heading two seven zero"', '"West"', '"270 magnetic please"'], a: 1, why: 'Three digits.' },
          { id: 'd', q: 'Why give the reason for a vector?', o: ['It is not needed', 'So the pilot understands and can plan', 'To fill the frequency', 'For recording'], a: 1, why: '"For spacing", "for sequencing".' },
          { id: 'e', q: '"Turn right 20 degrees" is used to:', o: ['Give a quick resolution without calculating a heading', 'Start a hold', 'Identify a PSR target only', 'End vectoring'], a: 0, why: 'A turn by a number of degrees.' },
          { id: 'f', q: 'May you vector an aircraft into an active restricted area?', o: ['Yes', 'No', 'Only at night', 'Only above FL100'], a: 1, why: 'Keep it clear of restricted airspace.' },
        ],
      },
      {
        id: 'M2L2', title: 'Speed control', min: 15,
        objectives: ['Apply the speed control rules of Doc 4444', 'Use speed control to keep spacing', 'Know when not to use speed control'],
        body: `
<p><b>Speed control is the gentlest way to keep spacing — use it early and in small steps.</b></p>
<h3>Rules (Doc 4444, 4.6)</h3>
<ul><li>Speed in multiples of 10 kt IAS, or 0.01 Mach at higher levels; tell the pilot when the restriction is no longer needed ("no speed restriction", "resume normal speed").</li><li>Avoid alternating increases and decreases; avoid combining a speed reduction with a high rate of descent.</li><li>On intermediate and final approach use only minor adjustments, <b>not more than 20 kt</b>; apply <b>no speed control after 4 NM</b> from the threshold. Local manuals set the usual values (for example not below 210 kt on initial approach and 160 kt to 4 NM).</li><li>Ask if the pilot cannot comply; he must tell you if he is unable.</li></ul>
<h3>Technique</h3>
<p>Fix the speed of a whole stream ("all aircraft 250 kt"), then reduce the leader first and the follower later to keep the gap. A speed difference of 20 kt closes or opens about 1 NM every 3 minutes.</p>
${key(['Steps of 10 kt or 0.01 Mach; cancel when no longer needed.', 'No alternating speeds; not with a high descent rate.', 'Intermediate and final: minor adjustments (≤20 kt); none after 4 NM.', 'Reduce the leader first.'])}
${src('Source: ICAO Doc 4444, 4.6.')}`,
        ar: { title: 'التحكم في السرعة', objectives: ['تطبيق قواعد التحكم في السرعة في Doc 4444', 'استخدام السرعة للمحافظة على المسافة', 'معرفة متى لا يُستخدم التحكم في السرعة'],
          body: `
<p><b>التحكم في السرعة ألطف طريقة للمحافظة على المسافة — استخدمه مبكراً وبخطوات صغيرة.</b></p>
<h3>القواعد (${en('Doc 4444 4.6')})</h3>
<ul><li>السرعة بمضاعفات 10 عقد IAS، أو 0.01 ماخ في المستويات العليا؛ وأبلغ الطيار عند انتهاء الحاجة إلى القيد («${en('no speed restriction')}»، «${en('resume normal speed')}»).</li><li>تجنب تبديل الزيادة والإنقاص؛ وتجنب الجمع بين تخفيض السرعة ومعدل نزول عالٍ.</li><li>في الاقتراب المتوسط والنهائي استخدم تعديلات طفيفة فقط <b>لا تتجاوز 20 عقدة</b>؛ و<b>لا تحكم في السرعة بعد 4 أميال</b> من العتبة. وتحدد الأدلة المحلية القيم المعتادة (مثل عدم النزول عن 210 عقدة في الاقتراب الأولي و160 عقدة حتى 4 أميال).</li><li>إذا لم يستطع الطيار الالتزام فعليه أن يبلغك.</li></ul>
<h3>الأسلوب</h3>
<p>ثبّت سرعة التدفق كله («${en('all aircraft 250 kt')}»)، ثم خفّض سرعة الأمامية أولاً والتالية لاحقاً للمحافظة على الفاصل. وفرق 20 عقدة يغلق أو يفتح نحو ميل كل 3 دقائق.</p>
${keyA(['خطوات 10 عقد أو 0.01 ماخ؛ وألغِ القيد عند انتهاء الحاجة.', 'لا تبديل للسرعات؛ ولا مع معدل نزول عالٍ.', 'المتوسط والنهائي: تعديلات طفيفة (≤20 عقدة)؛ ولا شيء بعد 4 أميال.', 'خفّض سرعة الأمامية أولاً.'])}
${src('المصدر: Doc 4444 ‏4.6.')}` },
        bank: [
          { id: 'a', q: 'Speed adjustments are given in multiples of:', o: ['5 kt', '10 kt IAS (or 0.01 Mach)', '20 kt', '50 kt'], a: 1, why: 'Doc 4444 4.6.' },
          { id: 'b', q: 'Within how many NM of the threshold should speed control not be applied?', o: ['2 NM', '4 NM', '8 NM', '10 NM'], a: 1, why: 'Doc 4444 4.6.3.' },
          { id: 'c', q: 'On intermediate and final approach, speed adjustments should be:', o: ['Large, to save time', 'Minor, not more than 20 kt', 'At least 50 kt', 'Given only in Mach'], a: 1, why: 'Doc 4444 4.6.3.' },
          { id: 'd', q: 'Which should be avoided?', o: ['Speed control in small steps', 'Combining a speed reduction with a high rate of descent', 'Cancelling a speed restriction', 'Giving speed early'], a: 1, why: 'Doc 4444 4.6.1.' },
          { id: 'e', q: 'To open the gap between two arrivals, you normally:', o: ['Reduce the follower first', 'Reduce the leader and keep the follower faster', 'Reduce the leader first, then the follower later so the gap stays', 'Increase both'], a: 2, why: 'Reduce the leader first, then the follower.' },
          { id: 'f', q: 'A 20 kt speed difference changes the spacing by about:', o: ['1 NM every 3 minutes', '1 NM every 10 minutes', '5 NM per minute', 'Nothing'], a: 0, why: '20 kt = 1 NM in 3 minutes.' },
        ],
      },
      {
        id: 'M2L3', title: 'Level assignment with surveillance', min: 15,
        objectives: ['Use verified Mode C to assign levels', 'Apply level occupancy rules', 'Use vertical speed instructions'],
        body: `
<h3>Using Mode C</h3>
<p>With verified Mode C you can see a level being vacated or reached and reassign it without waiting for a pilot report. A level is <b>vacated</b> when Mode C shows a change of more than 300 ft in the expected direction; it is <b>reached</b> when Mode C reads within ±300 ft of the assigned level (some units require three consecutive updates).</p>
<h3>Level and vertical speed instructions</h3>
<ul><li>"Climb FL240", "descend to altitude 5000 ft, QNH 1012".</li><li>"Climb FL240, rate 2000 ft per minute or greater", "expedite descent to FL120".</li><li>"Stop climb at FL180" — read back and check Mode C.</li><li>Conditional or time constraints: "descend to reach FL150 by KUVUL", "when passing FL200 turn right…".</li></ul>
<h3>Crossing</h3>
<p>Before clearing an aircraft through the level of another, check that the other has vacated it and watch both labels; vertical speed restrictions keep separation while the horizontal distance is small.</p>
${key(['Vacated: more than 300 ft away; reached: within ±300 ft.', 'Vertical speed and level-by restrictions control the rate and point of level change.', 'Watch both labels when one aircraft crosses the level of another.'])}
${src('Sources: ICAO Doc 4444, 8.5.5 and 12.3.1.')}`,
        ar: { title: 'توزيع المستويات بالرادار', objectives: ['استخدام Mode C المتحقق منه لتخصيص المستويات', 'تطبيق قواعد شغل المستوى', 'استخدام تعليمات السرعة الرأسية'],
          body: `
<h3>استخدام Mode C</h3>
<p>مع Mode C متحقق منه ترى إخلاء المستوى أو بلوغه وتعيد تخصيصه دون انتظار تقرير الطيار. يكون المستوى <b>مُخلى</b> عندما يتغير Mode C بأكثر من 300 قدم في الاتجاه المتوقع؛ ويكون <b>مبلوغاً</b> عندما يقرأ Mode C ضمن ±300 قدم من المستوى المخصص (بعض الوحدات تشترط ثلاثة تحديثات متتالية).</p>
<h3>تعليمات المستوى والسرعة الرأسية</h3>
<ul><li>«${en('Climb FL240')}»، «${en('descend to altitude 5000 ft, QNH 1012')}».</li><li>«${en('Climb FL240, rate 2000 ft per minute or greater')}»، «${en('expedite descent to FL120')}».</li><li>«${en('Stop climb at FL180')}» — مع إعادة القراءة والتحقق من Mode C.</li><li>قيود مشروطة أو زمنية: «${en('descend to reach FL150 by KUVUL')}»، «${en('when passing FL200 turn right…')}».</li></ul>
<h3>العبور</h3>
<p>قبل تصريح طائرة عبر مستوى طائرة أخرى، تحقق من أن الأخرى أخلته وراقب البطاقتين؛ وقيود السرعة الرأسية تحافظ على الفصل عندما تكون المسافة الأفقية صغيرة.</p>
${keyA(['الإخلاء: أكثر من 300 قدم؛ والبلوغ: ضمن ±300 قدم.', 'قيود السرعة الرأسية والمستوى عند نقطة تتحكم في معدل ونقطة تغيير المستوى.', 'راقب البطاقتين عندما تعبر طائرة مستوى أخرى.'])}
${src('المصادر: Doc 4444 ‏8.5.5 و12.3.1.')}` },
        bank: [
          { id: 'a', q: 'With verified Mode C, can a vacated level be reassigned without a pilot report?', o: ['No, never', 'Yes, when Mode C shows it has been vacated', 'Only above FL290', 'Only for VFR'], a: 1, why: 'Doc 4444 8.5.5.' },
          { id: 'b', q: 'An aircraft cleared to FL240 shows FL238 on Mode C. It has:', o: ['Not reached FL240', 'Reached FL240 (within ±300 ft)', 'Vacated FL240', 'A faulty transponder'], a: 1, why: 'Within ±300 ft.' },
          { id: 'c', q: '"Descend to reach FL150 by KUVUL" is:', o: ['A vertical speed instruction', 'A level-by-a-point restriction', 'A heading', 'A hold'], a: 1, why: 'Restriction on where the level is reached.' },
          { id: 'd', q: '"Expedite descent" asks the pilot to:', o: ['Use the best practicable rate', 'Descend at 500 ft/min', 'Stop descent', 'Report reaching'], a: 0, why: 'Doc 4444 12.3.1.' },
          { id: 'e', q: 'Before clearing an aircraft through another\'s level, you check that:', o: ['The other has vacated it, and watch both labels', 'The pilot agrees', 'It is daytime', 'Mode S is fitted'], a: 0, why: 'Level occupancy.' },
          { id: 'f', q: 'Which phrase gives a rate restriction?', o: ['"Climb FL240, rate 2000 ft per minute or greater"', '"Climb when ready"', '"Report reaching"', '"Maintain FL240"'], a: 0, why: 'Vertical speed instruction.' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'Surveillance separation', ar: 'الفصل بالرادار', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Horizontal surveillance separation', min: 15,
        objectives: ['State the surveillance separation minima', 'Measure separation correctly', 'Apply the reduced minima on final'],
        body: `
<h3>Minima (Doc 4444, 8.7.3)</h3>
${table(['Minimum', 'Conditions'], [['5 NM', 'Basic horizontal surveillance separation'], ['3 NM', 'Where the surveillance system capabilities at a location permit (typically in approach control)'], ['2.5 NM', 'Between aircraft on the same final approach track within 10 NM of the threshold, when runway occupancy is proven ≤50 s, braking action is good, wake turbulence minima do not apply, and the system can display it']])}
<p>The minimum is measured between the <b>centres of the position symbols</b>, and the symbols shall never touch or overlap unless vertical separation exists. Wake turbulence minima apply when they are greater.</p>
<h3>Applying it</h3>
<p>Separation is planned, not discovered: look ahead with the velocity vector or range-and-bearing line, act before the gap is used up, and allow for turn radius and slow responses. Vertical and horizontal separation can be combined in time — one must exist at all times.</p>
<p>Reduced minima are used only where the State and the local manual allow them — check the manual of your unit before applying 3 NM or 2.5 NM.</p>
${key(['5 NM basic; 3 NM where the system permits; 2.5 NM on the same final within 10 NM, with conditions.', 'Measure centre to centre; symbols never touch without vertical separation.', 'Wake turbulence minima apply if larger.'])}
${src('Sources: ICAO Doc 4444, 8.7.3; local operations manual.')}`,
        ar: { title: 'الفصل الأفقي بالرادار', objectives: ['ذكر حدود الفصل بالمراقبة', 'قياس الفصل بشكل صحيح', 'تطبيق الحدود المخفضة على النهائي'],
          body: `
<h3>الحدود الدنيا (${en('Doc 4444 8.7.3')})</h3>
${table(['الحد', 'الشروط'], [['5 أميال', 'الفصل الأفقي الأساسي بالمراقبة'], ['3 أميال', 'حيث تسمح قدرات نظام المراقبة في الموقع (عادة في مراقبة الاقتراب)'], ['2.5 ميل', 'بين طائرات على نفس مسار الاقتراب النهائي ضمن 10 أميال من العتبة، إذا ثبت أن زمن إشغال المدرج ≤50 ثانية، وفعالية الكبح جيدة، ولا تنطبق حدود الاضطراب الخلفي، والنظام يستطيع عرضه']])}
<p>يُقاس الحد بين <b>مركزي رمزي الموقع</b>، ولا يجوز أن يتلامس الرمزان أو يتداخلا إلا مع وجود فصل رأسي. وتُطبق حدود الاضطراب الخلفي إذا كانت أكبر.</p>
<h3>التطبيق</h3>
<p>الفصل يُخطط له ولا يُكتشف: انظر إلى الأمام بمتجه السرعة أو خط المسافة والاتجاه، وتصرف قبل أن تُستهلك المسافة، واحسب نصف قطر الدوران وبطء الاستجابة. ويمكن الجمع بين الفصل الرأسي والأفقي في الوقت — ويجب أن يوجد أحدهما في كل لحظة.</p>
<p>لا تُستخدم الحدود المخفضة إلا حيث تسمح بها الدولة والدليل المحلي — راجع دليل وحدتك قبل تطبيق 3 أميال أو 2.5 ميل.</p>
${keyA(['5 أميال أساسي؛ 3 حيث يسمح النظام؛ 2.5 على نفس النهائي ضمن 10 أميال بشروط.', 'القياس من المركز إلى المركز؛ ولا تلامس للرموز دون فصل رأسي.', 'تُطبق حدود الاضطراب الخلفي إذا كانت أكبر.'])}
${src('المصادر: Doc 4444 ‏8.7.3؛ دليل التشغيل المحلي.')}` },
        bank: [
          { id: 'a', q: 'The basic horizontal surveillance separation minimum is:', o: ['3 NM', '5 NM', '10 NM', '2.5 NM'], a: 1, why: 'Doc 4444 8.7.3.1.' },
          { id: 'b', q: 'The 2.5 NM minimum applies:', o: ['Anywhere in the TMA', 'Between aircraft on the same final approach track within 10 NM of the threshold, with conditions', 'En route', 'Between departures'], a: 1, why: 'Doc 4444 8.7.3.2.' },
          { id: 'c', q: 'Surveillance separation is measured:', o: ['Edge to edge of the labels', 'Between the centres of the position symbols', 'From the tail of the leader', 'By the pilots'], a: 1, why: 'Doc 4444 8.7.3.' },
          { id: 'd', q: 'Two position symbols touch, but the aircraft are 2000 ft apart vertically. This is:', o: ['A loss of separation', 'Acceptable, vertical separation exists', 'Always forbidden', 'A wake turbulence issue only'], a: 1, why: 'Symbols may touch only with vertical separation.' },
          { id: 'e', q: 'Wake turbulence minimum is 5 NM and surveillance minimum 3 NM. You apply:', o: ['3 NM', '5 NM', '4 NM', '2.5 NM'], a: 1, why: 'The larger applies.' },
          { id: 'f', q: 'Which is NOT a condition for 2.5 NM on final?', o: ['Runway occupancy time ≤50 s', 'Good braking action', 'Wake turbulence minima do not apply', 'Aircraft above FL100'], a: 3, why: 'It is within 10 NM of the threshold.' },
        ],
      },
      {
        id: 'M3L2', title: 'Wake turbulence spacing', min: 15,
        objectives: ['State the ICAO wake turbulence categories', 'Apply the distance-based minima on approach', 'Apply the time-based departure minima'],
        body: `
${fig('3.1', 'ICAO wake turbulence categories and approach minima.', F_WAKE)}
<h3>Categories (by maximum certificated take-off mass)</h3>
<p><b>J</b> Super (A380-800), <b>H</b> Heavy (136 000 kg or more), <b>M</b> Medium (more than 7 000 kg and less than 136 000 kg), <b>L</b> Light (7 000 kg or less). The category is in item 9 of the flight plan.</p>
<h3>Distance-based minima (surveillance, Doc 4444 8.7.3.4)</h3>
${table(['Leader', 'Follower', 'Minimum'], [['J', 'H / M / L', '6 / 7 / 8 NM'], ['H', 'H / M / L', '4 / 5 / 6 NM'], ['M', 'L', '5 NM']])}
<p>These apply when an aircraft is directly behind another at the same level or less than 1000 ft below, on the same or parallel runways less than 760 m apart, or crossing behind.</p>
<h3>Departures (time-based, Doc 4444 5.8)</h3>
<p>2 minutes for an M or L aircraft taking off behind an H aircraft (3 minutes behind a J for M and L; 2 minutes for H behind J), from the same runway or parallel runways less than 760 m apart; 3 minutes from an intermediate part of the same runway.</p>
${key(['J, H, M, L by maximum take-off mass.', 'Approach: H→H 4, H→M 5, H→L 6, M→L 5, J→H 6, J→M 7, J→L 8 NM.', 'Departure: 2 min behind H (3 min behind J for M/L).'])}
${src('Sources: ICAO Doc 4444, 4.9, 5.8 and 8.7.3.4.')}`,
        ar: { title: 'مسافات الاضطراب الخلفي', objectives: ['ذكر فئات الاضطراب الخلفي في ICAO', 'تطبيق الحدود المبنية على المسافة في الاقتراب', 'تطبيق الحدود الزمنية للمغادرة'],
          body: `
${figA('3.1', 'فئات الاضطراب الخلفي وحدود الاقتراب.', F_WAKE)}
<h3>الفئات (حسب أقصى كتلة إقلاع معتمدة)</h3>
<p><b>J</b> فائقة (A380-800)، و<b>H</b> ثقيلة (136000 كغ أو أكثر)، و<b>M</b> متوسطة (أكثر من 7000 وأقل من 136000 كغ)، و<b>L</b> خفيفة (7000 كغ أو أقل). والفئة في البند 9 من خطة الطيران.</p>
<h3>الحدود بالمسافة (بالمراقبة، ${en('Doc 4444 8.7.3.4')})</h3>
${table(['الأمامية', 'التالية', 'الحد'], [['J', 'H / M / L', '6 / 7 / 8 أميال'], ['H', 'H / M / L', '4 / 5 / 6 أميال'], ['M', 'L', '5 أميال']])}
<p>تُطبق عندما تكون طائرة خلف أخرى مباشرة على نفس المستوى أو أقل منها بأقل من 1000 قدم، على نفس المدرج أو مدارج متوازية تفصلها أقل من 760 م، أو عند العبور خلفها.</p>
<h3>المغادرة (زمنية، ${en('Doc 4444 5.8')})</h3>
<p>دقيقتان لطائرة M أو L تقلع خلف طائرة H (3 دقائق خلف J لفئتي M و L؛ ودقيقتان لـ H خلف J)، من نفس المدرج أو مدارج متوازية تفصلها أقل من 760 م؛ و3 دقائق إذا أقلعت من جزء وسيط من نفس المدرج.</p>
${keyA(['J و H و M و L حسب أقصى كتلة إقلاع.', 'الاقتراب: H←H 4، M←H 5، L←H 6، L←M 5، H←J 6، M←J 7، L←J 8 أميال.', 'المغادرة: دقيقتان خلف H (3 خلف J لفئتي M و L).'])}
${src('المصادر: Doc 4444 ‏4.9 و5.8 و8.7.3.4.')}` },
        bank: [
          { id: 'a', q: 'A Medium aircraft follows a Heavy on final. The wake minimum is:', o: ['3 NM', '4 NM', '5 NM', '6 NM'], a: 2, why: 'H→M 5 NM.' },
          { id: 'b', q: 'A Light follows a Heavy on final:', o: ['4 NM', '5 NM', '6 NM', '8 NM'], a: 2, why: 'H→L 6 NM.' },
          { id: 'c', q: 'A Heavy follows an A380 (J) on final:', o: ['4 NM', '6 NM', '7 NM', '8 NM'], a: 1, why: 'J→H 6 NM.' },
          { id: 'd', q: 'The Heavy category starts at a maximum take-off mass of:', o: ['7 000 kg', '50 000 kg', '136 000 kg', '300 000 kg'], a: 2, why: 'Doc 4444 4.9.1.' },
          { id: 'e', q: 'A Medium departs behind a Heavy from the same runway (full length). Minimum:', o: ['1 minute', '2 minutes', '3 minutes', '5 minutes'], a: 1, why: 'Doc 4444 5.8.3.' },
          { id: 'f', q: 'A Medium follows a Medium on final. A wake minimum:', o: ['Does not apply (use the surveillance minimum)', 'Is 4 NM', 'Is 5 NM', 'Is 6 NM'], a: 0, why: 'No M→M wake minimum in the ICAO table.' },
        ],
      },
      {
        id: 'M3L3', title: 'Transfer of control and coordination', min: 15,
        objectives: ['Transfer identification between surveillance controllers', 'Apply silent transfers under an LOA', 'Coordinate when conditions differ'],
        body: `
<h3>Transfer of identification (Doc 4444, 8.6.2.3)</h3>
<p>Identification can be transferred by: designating the position directly on both displays, notifying the code (discrete) and position, or giving the position by bearing and distance from a common point, and — where both use the same system — by an automated handover that shows the label moving to the next sector.</p>
<h3>Transfer of control</h3>
<ul><li><b>Silent transfer</b>: when the LOA sets the transfer point, level and conditions, and the aircraft is within them, control passes without a call, often with electronic coordination (OLDI / ABI–ACT).</li><li>When anything differs from the LOA — a different level, a vector, a speed — coordinate first, by telephone or electronically ("SVA123 on heading 090 for spacing, descending FL150").</li><li>The accepting controller must be able to see and identify the aircraft before it accepts control.</li></ul>
<h3>Transfer of communication</h3>
<p>Transfer communication at the point agreed, early enough for the next controller to act: "SVA123, contact SACA Control 119.1". Restrictions passed in coordination are honoured by both sides.</p>
${key(['Transfer identification by designation, code + position, or automated handover.', 'Silent transfer when the LOA is met; coordinate whenever something differs.', 'The accepting controller identifies before accepting.'])}
${src('Sources: ICAO Doc 4444, 8.6.2 and 10.1; local LOAs.')}`,
        ar: { title: 'نقل المسؤولية والتنسيق', objectives: ['نقل الهوية بين مراقبي المراقبة', 'تطبيق النقل الصامت حسب الاتفاقية', 'التنسيق عند اختلاف الشروط'],
          body: `
<h3>نقل الهوية (${en('Doc 4444 8.6.2.3')})</h3>
<p>يمكن نقل الهوية: بتحديد الموقع مباشرة على الشاشتين، أو بإبلاغ الرمز (المحدد) والموقع، أو بإعطاء الموقع باتجاه ومسافة من نقطة مشتركة، و — عندما يستخدمان النظام نفسه — بالتسليم الآلي الذي يُظهر انتقال البطاقة إلى القطاع التالي.</p>
<h3>نقل المسؤولية</h3>
<ul><li><b>النقل الصامت</b>: عندما تحدد الاتفاقية نقطة النقل والمستوى والشروط وتكون الطائرة ضمنها، تنتقل المسؤولية دون اتصال، وغالباً مع تنسيق إلكتروني (${en('OLDI / ABI–ACT')}).</li><li>عندما يختلف شيء عن الاتفاقية — مستوى مختلف، أو توجيه، أو سرعة — نسّق أولاً هاتفياً أو إلكترونياً («${en('SVA123 on heading 090 for spacing, descending FL150')}»).</li><li>يجب أن يرى المراقب المستلم الطائرة ويحدد هويتها قبل قبول المسؤولية.</li></ul>
<h3>نقل الاتصال</h3>
<p>انقل الاتصال عند النقطة المتفق عليها، مبكراً بما يكفي ليتصرف المراقب التالي: «${en('SVA123, contact SACA Control 119.1')}». والقيود المتفق عليها في التنسيق يلتزم بها الطرفان.</p>
${keyA(['نقل الهوية بالتحديد، أو الرمز والموقع، أو التسليم الآلي.', 'نقل صامت عند تحقق الاتفاقية؛ ونسّق كلما اختلف شيء.', 'المستلم يحدد الهوية قبل القبول.'])}
${src('المصادر: Doc 4444 ‏8.6.2 و10.1؛ الاتفاقيات المحلية.')}` },
        bank: [
          { id: 'a', q: 'A silent transfer is possible when:', o: ['The aircraft is within the LOA conditions', 'The next sector is busy', 'Radar fails', 'Always'], a: 0, why: 'LOA conditions met.' },
          { id: 'b', q: 'You transfer an aircraft on a vector, not on its route. You must:', o: ['Do a silent transfer', 'Coordinate first', 'Not transfer it', 'Change its code'], a: 1, why: 'Anything different from the LOA is coordinated.' },
          { id: 'c', q: 'Which is a method of transferring identification?', o: ['Notifying the discrete code and the position', 'Asking the pilot', 'A turn of 30°', 'Changing frequency'], a: 0, why: 'Doc 4444 8.6.2.3.' },
          { id: 'd', q: 'Before accepting control, the accepting controller must:', o: ['Identify the aircraft', 'Change its level', 'Talk to the pilot', 'Wait 5 minutes'], a: 0, why: 'Identification first.' },
          { id: 'e', q: 'OLDI is used for:', o: ['Voice communication', 'Electronic coordination between units', 'Navigation', 'ATIS'], a: 1, why: 'On-Line Data Interchange.' },
          { id: 'f', q: 'A restriction agreed in coordination (e.g. "level FL150 at the boundary") must be:', o: ['Respected by both controllers', 'Ignored after transfer', 'Given only to the pilot', 'Written on ATIS'], a: 0, why: 'Coordinated conditions bind both sides.' },
        ],
      },
    ],
  },
  {
    id: 'M4', title: 'Safety nets and ACAS', ar: 'شبكات الأمان و ACAS', ready: true,
    lessons: [
      {
        id: 'M4L1', title: 'STCA, MSAW and APW', min: 15,
        objectives: ['React correctly to STCA, MSAW and APW alerts', 'Use the safety alert phraseology', 'Explain nuisance and missed alerts'],
        body: `
<p><b>A safety-net alert is a call to act now, not a prompt to analyse.</b></p>
${table(['Alert', 'Immediate action'], [['STCA', 'Assess at once; if a conflict exists, give avoiding action (turn and/or level) and traffic information: "SVA123, turn right immediately heading 090 to avoid traffic, traffic 12 o\'clock 5 miles opposite direction FL180"'], ['MSAW', 'Safety alert to the pilot: "SVA123, low altitude warning, check your altitude immediately, QNH is 1012, the minimum altitude is 4000 ft"; climb instruction if vectoring'], ['APW', 'Turn the aircraft away from the area, inform the pilot, inform the area\'s controlling authority if it is infringed']])}
<h3>Using alerts well</h3>
<ul><li>Alerts come late by design: plan so they never fire.</li><li><b>Nuisance alerts</b> (when there is no real conflict) still need a quick check — do not get used to ignoring them.</li><li>A missing alert does not mean safety; safety nets have limits (e.g. no Mode C, inhibited areas).</li><li>Report safety-net events according to local procedures.</li></ul>
${key(['STCA → avoiding action + traffic information.', 'MSAW → "low altitude warning, check your altitude immediately" + QNH + minimum altitude.', 'APW → turn away, inform pilot and the area authority.', 'Plan so alerts never fire; never ignore a nuisance alert without checking.'])}
${src('Sources: ICAO Doc 4444, 15.7 and 12.4.1; EUROCONTROL safety-net guidance.')}`,
        ar: { title: 'STCA و MSAW و APW', objectives: ['التصرف الصحيح عند تنبيهات STCA و MSAW و APW', 'استخدام عبارات تنبيه السلامة', 'شرح التنبيهات المزعجة والمفقودة'],
          body: `
<p><b>تنبيه شبكة الأمان دعوة للتصرف الآن، لا للتحليل.</b></p>
${table(['التنبيه', 'الإجراء الفوري'], [['STCA', 'قيّم فوراً؛ وإذا وُجد تعارض فأعطِ إجراء تفادٍ (دوران و/أو مستوى) ومعلومات حركة: «<span class="en">SVA123, turn right immediately heading 090 to avoid traffic, traffic 12 o\'clock 5 miles opposite direction FL180</span>»'], ['MSAW', 'تنبيه سلامة للطيار: «<span class="en">SVA123, low altitude warning, check your altitude immediately, QNH is 1012, the minimum altitude is 4000 ft</span>»؛ وتعليمات صعود إذا كنت توجّهه'], ['APW', 'أبعد الطائرة عن المنطقة، وأبلغ الطيار، وأبلغ الجهة المسؤولة عن المنطقة إذا اختُرقت']])}
<h3>الاستخدام الجيد للتنبيهات</h3>
<ul><li>التنبيهات متأخرة بطبيعتها: خطط حتى لا تنطلق أبداً.</li><li><b>التنبيهات المزعجة</b> (دون تعارض حقيقي) تحتاج فحصاً سريعاً أيضاً — لا تعتد تجاهلها.</li><li>غياب التنبيه لا يعني السلامة؛ فلشبكات الأمان حدود (مثل غياب Mode C أو المناطق المستثناة).</li><li>أبلغ عن أحداث شبكات الأمان حسب الإجراءات المحلية.</li></ul>
${keyA(['STCA ← إجراء تفادٍ + معلومات حركة.', 'MSAW ← «low altitude warning, check your altitude immediately» + QNH + الحد الأدنى.', 'APW ← أبعد الطائرة، وأبلغ الطيار وجهة المنطقة.', 'خطط حتى لا تنطلق التنبيهات؛ ولا تتجاهل تنبيهاً مزعجاً دون فحص.'])}
${src('المصادر: Doc 4444 ‏15.7 و12.4.1.')}` },
        bank: [
          { id: 'a', q: 'An MSAW alert fires on an aircraft you are vectoring. The phrase begins:', o: ['"Traffic alert"', '"Low altitude warning, check your altitude immediately"', '"Stop descent"', '"Report level"'], a: 1, why: 'Doc 4444 safety alert phraseology.' },
          { id: 'b', q: 'STCA fires and a real conflict exists. You:', o: ['Wait for TCAS', 'Give avoiding action and traffic information', 'Ask the pilots what they see', 'Change frequency'], a: 1, why: 'Avoiding action.' },
          { id: 'c', q: 'A nuisance alert is:', o: ['An alert with no real conflict — still check it', 'Always safe to ignore', 'A TCAS RA', 'An MSAW only'], a: 0, why: 'Do not get used to ignoring alerts.' },
          { id: 'd', q: 'An aircraft heads into an active restricted area (APW). You:', o: ['Do nothing', 'Turn it away, inform the pilot and the area authority if infringed', 'Descend it', 'Squawk 7700'], a: 1, why: 'Area proximity warning.' },
          { id: 'e', q: 'Why should the controller plan so that alerts do not fire?', o: ['Alerts are late by design — they are the last barrier', 'Alerts are illegal', 'They block the display', 'They cost money'], a: 0, why: 'Safety nets are a last line of defence.' },
          { id: 'f', q: 'With "avoiding action", the word used with the turn is:', o: ['"Immediately"', '"When ready"', '"At pilot\'s discretion"', '"Expect"'], a: 0, why: '"Turn right immediately…".' },
        ],
      },
      {
        id: 'M4L2', title: 'ACAS resolution advisories', min: 15,
        objectives: ['Recognise the RA reports from pilots', 'Apply the controller\'s actions during and after an RA', 'Avoid instructions that conflict with an RA'],
        body: `
<h3>The sequence</h3>
${flow(['TA|"traffic, traffic"', 'RA|climb / descend / adjust', 'Pilot report|"TCAS RA"', 'Clear of conflict|"returning to …"'], 680, 120)}
<h3>Controller actions (Doc 4444, 15.7.3)</h3>
<ul><li>When a pilot reports "TCAS RA", <b>do not attempt to modify the aircraft's flight path</b> until the pilot reports "clear of conflict".</li><li>Acknowledge: "SVA123, roger". Give traffic information if appropriate.</li><li>While the RA is in progress the controller is not responsible for separation between that aircraft and others affected by the RA.</li><li>When the pilot reports "clear of conflict, returning to FL220" or "clear of conflict, FL220 resumed", resume responsibility, and issue new clearances as needed.</li></ul>
<h3>Why</h3>
<p>Coordinated RAs give opposite manoeuvres to the two aircraft. An ATC instruction against the RA (Überlingen, 2002) can turn a resolved conflict into a collision. Pilots follow the RA even against an ATC instruction.</p>
${key(['"TCAS RA": do not modify the flight path; acknowledge; traffic information if useful.', 'Responsibility resumes at "clear of conflict".', 'Never issue instructions against an RA.'])}
${src('Sources: ICAO Doc 4444, 15.7.3; Doc 8168 Vol I; BFU report on Überlingen (2004).')}`,
        ar: { title: 'تنبيهات الحل في ACAS', objectives: ['التعرف على بلاغات RA من الطيارين', 'تطبيق إجراءات المراقب أثناء RA وبعده', 'تجنب التعليمات المتعارضة مع RA'],
          body: `
<h3>التسلسل</h3>
${figA('4.1', 'من TA إلى clear of conflict.', flow(['TA|"traffic, traffic"', 'RA|climb / descend / adjust', 'Pilot report|"TCAS RA"', 'Clear of conflict|"returning to …"'], 680, 120))}
<h3>إجراءات المراقب (${en('Doc 4444 15.7.3')})</h3>
<ul><li>عندما يبلّغ الطيار «${en('TCAS RA')}» <b>لا تحاول تعديل مسار الطائرة</b> حتى يبلّغ «${en('clear of conflict')}».</li><li>أقرّ: «${en('SVA123, roger')}». وأعطِ معلومات الحركة إن كان مناسباً.</li><li>أثناء RA لا يكون المراقب مسؤولاً عن الفصل بين تلك الطائرة والطائرات الأخرى المتأثرة بالـ RA.</li><li>عندما يبلّغ الطيار «${en('clear of conflict, returning to FL220')}» أو «${en('clear of conflict, FL220 resumed')}» تعود المسؤولية، وأصدر تصاريح جديدة عند الحاجة.</li></ul>
<h3>لماذا</h3>
<p>تعطي RA المنسقة مناورتين متعاكستين للطائرتين. وتعليمات مراقبة مخالفة للـ RA (أوبرلينغن 2002) قد تحوّل تعارضاً محلولاً إلى تصادم. ويتبع الطيارون RA حتى لو خالفت تعليمات المراقبة.</p>
${keyA(['«TCAS RA»: لا تعدّل المسار؛ أقرّ؛ ومعلومات حركة إن أفادت.', 'تعود المسؤولية عند «clear of conflict».', 'لا تعطِ تعليمات مخالفة لـ RA أبداً.'])}
${src('المصادر: Doc 4444 ‏15.7.3؛ Doc 8168؛ تقرير أوبرلينغن (2004).')}` },
        bank: [
          { id: 'a', q: 'A pilot reports "TCAS RA". You:', o: ['Issue an opposite manoeuvre', 'Do not attempt to modify the flight path; acknowledge', 'Ask him to ignore it', 'Transfer him'], a: 1, why: 'Doc 4444 15.7.3.' },
          { id: 'b', q: 'Responsibility for separation of that aircraft resumes when:', o: ['The RA starts', 'The pilot reports "clear of conflict"', 'Five minutes later', 'The aircraft lands'], a: 1, why: 'Doc 4444 15.7.3.' },
          { id: 'c', q: 'Which accident showed the danger of an ATC instruction against an RA?', o: ['Tenerife 1977', 'Überlingen 2002', 'Linate 2001', 'Gol 1907 2006'], a: 1, why: 'Überlingen.' },
          { id: 'd', q: 'An RA is generated by:', o: ['The ground STCA', 'The ACAS on board', 'The controller', 'The supervisor'], a: 1, why: 'Airborne system.' },
          { id: 'e', q: 'A traffic advisory (TA) is:', o: ['An instruction to climb', 'A warning of nearby traffic, without a manoeuvre', 'An ATC clearance', 'An MSAW'], a: 1, why: 'TA precedes RA.' },
          { id: 'f', q: 'If ATC instructions and an RA conflict, the pilot follows:', o: ['ATC', 'The RA', 'Whichever is faster', 'The company'], a: 1, why: 'Pilots follow the RA.' },
        ],
      },
      {
        id: 'M4L3', title: 'Degraded surveillance', min: 15,
        objectives: ['Act when the surveillance system fails completely', 'Act when only SSR or only PSR fails', 'Plan the return to procedural separation'],
        body: `
<h3>Complete failure (Doc 4444, 8.8.3)</h3>
<ol><li>Tell all aircraft: "radar service terminated due equipment failure" (or "identification terminated").</li><li>Establish <b>vertical separation</b> at once where horizontal separation can no longer be guaranteed; use the last known positions.</li><li>Ask for position reports, revert to procedural separation and flow restrictions; tell the adjacent units so they hold or space traffic before transfer.</li><li>Stop vectoring: give each vectored aircraft a route or a heading to a fix, with a safe level.</li></ol>
<h3>Partial failures</h3>
${table(['Failure', 'Consequence'], [['SSR only (PSR remains)', 'No codes or Mode C: identify by PSR methods; no level information — use pilot reports; larger minima may apply'], ['PSR only (SSR remains)', 'Aircraft without a working transponder are not seen; weather on PSR is lost'], ['A transponder in one aircraft', 'Identify by PSR or reports; ask other units; keep extra separation']])}
<p>A good controller always knows the vertical picture: in a failure, vertical separation is the quickest safe barrier.</p>
${key(['Tell everyone, establish vertical separation, ask for position reports, tell adjacent units.', 'SSR failure: no Mode C — rely on reports.', 'Know your procedural fall-back before you need it.'])}
${src('Sources: ICAO Doc 4444, 8.8.3 and 15.7; local contingency plan.')}`,
        ar: { title: 'تدهور أنظمة المراقبة', objectives: ['التصرف عند الفشل الكامل لنظام المراقبة', 'التصرف عند فشل SSR وحده أو PSR وحده', 'التخطيط للعودة إلى الفصل الإجرائي'],
          body: `
<h3>الفشل الكامل (${en('Doc 4444 8.8.3')})</h3>
<ol><li>أبلغ كل الطائرات: «${en('radar service terminated due equipment failure')}» (أو «${en('identification terminated')}»).</li><li>أوجد <b>فصلاً رأسياً</b> فوراً حيث لم يعد الفصل الأفقي مضموناً؛ واستخدم آخر المواقع المعروفة.</li><li>اطلب تقارير الموقع، وعُد إلى الفصل الإجرائي وقيود التدفق؛ وأبلغ الوحدات المجاورة لتُبقي الحركة في الانتظار أو تباعدها قبل التحويل.</li><li>أوقف التوجيه: أعطِ كل طائرة موجّهة مساراً أو اتجاهاً إلى نقطة، بمستوى آمن.</li></ol>
<h3>الأعطال الجزئية</h3>
${table(['العطل', 'النتيجة'], [['SSR فقط (PSR باقٍ)', 'لا رموز ولا Mode C: حدد الهوية بطرق PSR؛ ولا معلومات مستوى — استخدم تقارير الطيارين؛ وقد تُطبق حدود أكبر'], ['PSR فقط (SSR باقٍ)', 'الطائرات بلا مستجيب عامل لا تُرى؛ ويُفقد عرض الطقس'], ['مستجيب طائرة واحدة', 'حدد الهوية بـ PSR أو التقارير؛ واسأل الوحدات الأخرى؛ واحتفظ بفصل إضافي']])}
<p>المراقب الجيد يعرف الصورة الرأسية دائماً: في العطل، الفصل الرأسي أسرع حاجز آمن.</p>
${keyA(['أبلغ الجميع، وأوجد فصلاً رأسياً، واطلب تقارير الموقع، وأبلغ الوحدات المجاورة.', 'فشل SSR: لا Mode C — اعتمد على التقارير.', 'اعرف بديلك الإجرائي قبل أن تحتاجه.'])}
${src('المصادر: Doc 4444 ‏8.8.3 و15.7؛ خطة الطوارئ المحلية.')}` },
        bank: [
          { id: 'a', q: 'The surveillance display fails completely. Your first separation action is to:', o: ['Increase speeds', 'Establish vertical separation where horizontal cannot be guaranteed', 'Vector everyone north', 'Wait for repair'], a: 1, why: 'Doc 4444 8.8.3.' },
          { id: 'b', q: 'After a complete failure you ask pilots for:', o: ['Position reports', 'Their fuel', 'Squawk 7700', 'Nothing'], a: 0, why: 'Revert to procedural control.' },
          { id: 'c', q: 'If SSR fails but PSR works, you lose:', o: ['All positions', 'Codes and Mode C level information', 'Weather', 'Radio'], a: 1, why: 'PSR gives position only.' },
          { id: 'd', q: 'Why tell adjacent units about the failure?', o: ['For statistics', 'So they hold or space traffic before transfer', 'They will fix it', 'It is not needed'], a: 1, why: 'Reduce inflow.' },
          { id: 'e', q: 'Aircraft being vectored when the system fails should get:', o: ['The same heading forever', 'A route or heading to a fix, with a safe level', 'No instruction', 'A frequency change'], a: 1, why: 'End vectoring safely.' },
          { id: 'f', q: 'The phrase for ending the service due to failure is:', o: ['"Radar service terminated due equipment failure"', '"Radar contact"', '"Squawk standby"', '"Report clear of conflict"'], a: 0, why: 'Doc 4444 12.4.' },
        ],
      },
    ],
  },
];
