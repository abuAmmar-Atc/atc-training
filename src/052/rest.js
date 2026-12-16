// 052 Aerodrome Control — modules 4–6: information to aircraft; VFR, class D and coordination; abnormal and emergency situations.
// Sources: ICAO Annex 2, Annex 11, Annex 14, Doc 4444 (ch. 6, 7, 11, 15), Doc 9137 Part 7, Doc 9981 (GRF). Local examples use the SACA tower lab (28R/28L).
import { fig, figA, key, keyA, en, table, src, flow, svg, NAVY, GR, OK, OR, RED } from '../lib/kit.js';

const F_LIGHTS = svg(680, 150,
  [['#1f9d55', 'steady green'], [RED, 'steady red'], ['#1f9d55', 'green flashes'], [RED, 'red flashes'], ['#f2f2f2', 'white flashes']].map(([c, t], i) => {
    const x = 70 + i * 130, flash = /flashes/.test(t);
    return (flash ? [0, 1, 2].map((k) => `<circle cx="${x - 18 + k * 18}" cy="55" r="7" fill="${c}" stroke="${NAVY}"/>`).join('') : `<circle cx="${x}" cy="55" r="16" fill="${c}" stroke="${NAVY}"/>`) +
      `<text x="${x}" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="${NAVY}">${t}</text>`;
  }).join('') + `<text x="10" y="138" font-size="11" fill="${GR}">The meaning depends on whether the aircraft is in flight or on the ground — see the table.</text>`, 'Light signals from the tower');

export const REST_052 = [
  {
    id: 'M4', title: 'Information to aircraft', ar: 'المعلومات للطائرات', ready: true,
    lessons: [
      {
        id: 'M4L1', title: 'ATIS and essential aerodrome information', min: 15,
        objectives: ['List the contents of an arrival/departure ATIS', 'State when ATIS is updated and acknowledged', 'Give essential aerodrome information'],
        body: `
<p><b>ATIS takes routine information off the frequency.</b> Pilots listen before the first call and confirm the letter.</p>
${table(['ATIS contents (Annex 11, 4.3.6)', ''], [['Aerodrome name and designator letter', 'Time of observation'], ['Type of approach expected; runway(s) in use', 'Significant runway surface conditions; braking action or RWYCC'], ['Holding delay, if any', 'Transition level'], ['Other essential operational information', 'Surface wind (direction and speed, variations)'], ['Visibility and RVR', 'Present weather; cloud'], ['Temperature and dew point', 'QNH (and QFE if used)'], ['Supplementary information (recent weather, wind shear)', 'Trend forecast, if available'], ['Instruction to acknowledge the ATIS on first contact', '']])}
<p>A new letter is issued whenever a significant change occurs (runway change, QNH change, weather below or above minima). Changes not yet on ATIS are passed to the aircraft directly. If the pilot does not confirm the current letter, pass the information.</p>
<h3>Essential aerodrome information</h3>
<p>Information on the manoeuvring area and its facilities needed for safety: construction or maintenance work, rough or broken surfaces, snow, slush, ice or water, unserviceable lights or aids, aircraft parked close to runways or taxiways, birds or animals. Example: "work in progress on taxiway D, use C".</p>
${key(['ATIS: letter, time, approach, runway, surface, TL, wind, visibility, weather, cloud, temperature, QNH.', 'New letter on every significant change; check the letter on first contact.', 'Essential aerodrome information covers hazards on the manoeuvring area.'])}
${src('Sources: ICAO Annex 11, 4.3; Doc 4444, 6.6 and 7.5.')}`,
        ar: { title: 'ATIS ومعلومات المطار الأساسية', objectives: ['ذكر محتويات ATIS للقدوم والمغادرة', 'ذكر متى يُحدّث ATIS ومتى يُقرّ به', 'إعطاء معلومات المطار الأساسية'],
          body: `
<p><b>ATIS يزيل المعلومات الروتينية عن التردد.</b> يستمع الطيارون قبل النداء الأول ويؤكدون الحرف.</p>
${table(['محتويات ATIS (الملحق 11، 4.3.6)', ''], [['اسم المطار وحرف النشرة', 'وقت الرصد'], ['نوع الاقتراب المتوقع والمدرج المستخدم', 'حالة سطح المدرج المهمة؛ وفعالية الكبح أو RWYCC'], ['تأخير الانتظار إن وُجد', 'مستوى الانتقال'], ['معلومات تشغيلية أساسية أخرى', 'الريح السطحية (الاتجاه والسرعة والتغيرات)'], ['الرؤية و RVR', 'الطقس الحالي؛ والسحب'], ['الحرارة ونقطة الندى', 'QNH (و QFE إن استُخدم)'], ['معلومات إضافية (طقس حديث، قص الريح)', 'التنبؤ الاتجاهي إن وُجد'], ['تعليمات الإقرار بالنشرة في الاتصال الأول', '']])}
<p>تُصدر نشرة بحرف جديد عند كل تغيير مهم (تغيير المدرج أو QNH، أو تغيّر الطقس عن الحدود الدنيا). والتغييرات التي لم تُضف إلى ATIS تُعطى للطائرة مباشرة. وإذا لم يؤكد الطيار الحرف الحالي فأعطه المعلومات.</p>
<h3>معلومات المطار الأساسية</h3>
<p>معلومات عن منطقة المناورة ومرافقها لازمة للسلامة: أعمال إنشاء أو صيانة، أو أسطح متضررة، أو ماء أو جليد، أو أضواء أو مساعدات معطلة، أو طائرات متوقفة قرب المدارج والممرات، أو طيور أو حيوانات. مثال: «${en('work in progress on taxiway D, use C')}».</p>
${keyA(['ATIS: الحرف، الوقت، الاقتراب، المدرج، السطح، TL، الريح، الرؤية، الطقس، السحب، الحرارة، QNH.', 'حرف جديد عند كل تغيير مهم؛ وتحقق من الحرف في الاتصال الأول.', 'معلومات المطار الأساسية تغطي الأخطار في منطقة المناورة.'])}
${src('المصادر: الملحق 11 ‏4.3؛ Doc 4444 ‏6.6 و7.5.')}` },
        bank: [
          { id: 'a', q: 'Why is ATIS provided?', o: ['To replace ATC clearances', 'To reduce frequency load by broadcasting routine information', 'For VFR only', 'To give traffic information'], a: 1, why: 'Annex 11 4.3.' },
          { id: 'b', q: 'When is a new ATIS letter issued?', o: ['Every 6 hours only', 'Whenever a significant change occurs', 'When a pilot asks', 'Only at night'], a: 1, why: 'Doc 4444 6.6.' },
          { id: 'c', q: 'A pilot calls with an old ATIS letter. You:', o: ['Ignore it', 'Pass the current information or the new letter', 'Refuse the clearance', 'Ask him to read the ATIS back'], a: 1, why: 'Ensure the pilot has current information.' },
          { id: 'd', q: 'Which is part of ATIS?', o: ['Traffic information', 'Transition level', 'SSR code', 'Taxi clearance'], a: 1, why: 'Annex 11 4.3.6.' },
          { id: 'e', q: 'Work in progress next to a taxiway is passed as:', o: ['Essential local traffic', 'Essential aerodrome information', 'A NOTAM only', 'Nothing'], a: 1, why: 'Doc 4444 7.5.' },
          { id: 'f', q: 'Which does an ATIS NOT contain?', o: ['QNH', 'Runway in use', 'The landing clearance', 'Surface wind'], a: 2, why: 'Clearances are given individually.' },
        ],
      },
      {
        id: 'M4L2', title: 'Wind, visibility and runway condition', min: 15,
        objectives: ['Give surface wind correctly', 'Explain visibility and RVR', 'Use the Global Reporting Format runway condition codes'],
        body: `
<h3>Surface wind</h3>
<p>For take-off and landing the tower gives the wind in degrees <b>magnetic</b> and knots, from the anemometer serving the runway, with gusts and significant variations: "wind 290 degrees 15 knots gusting 25". METAR wind is in degrees true. Tailwind and crosswind decide runway choice (a tailwind of 5 kt or less is normally acceptable for runway selection).</p>
<h3>Visibility and RVR</h3>
<p><b>Visibility</b> is the greatest distance an object can be seen and recognised. <b>Runway visual range (RVR)</b> is the distance a pilot on the centreline can see the runway markings or lights. RVR is reported when the visibility or the RVR is less than 1500 m, for the touchdown, mid-point and stop-end positions: "RVR runway 28R 600 metres, 550, 500".</p>
<h3>Runway condition (Global Reporting Format)</h3>
${table(['RWYCC', 'Surface (examples)', 'Braking action'], [['6', 'Dry', '—'], ['5', 'Wet (≤3 mm water), frost', 'Good'], ['4', 'Compacted snow (−15 °C or colder)', 'Good to medium'], ['3', 'Wet "slippery", dry or wet snow on compacted snow', 'Medium'], ['2', 'More than 3 mm water or slush', 'Medium to poor'], ['1', 'Ice', 'Poor'], ['0', 'Wet ice, water on compacted snow', 'Less than poor']])}
<p>The runway condition report gives a code for each third of the runway (e.g. "5/5/2"), with the contaminant, depth and coverage. Pass runway condition and braking action to arriving and departing aircraft.</p>
${key(['Tower wind: degrees magnetic and knots, with gusts.', 'RVR reported below 1500 m: touchdown, mid-point, stop end.', 'RWYCC 6 (dry) to 0, one code per runway third.'])}
${src('Sources: ICAO Doc 4444, 7.4 and 6.6; Annex 3; Doc 9981 and Annex 14 (Global Reporting Format).')}`,
        ar: { title: 'الريح والرؤية وحالة المدرج', objectives: ['إعطاء الريح السطحية بشكل صحيح', 'شرح الرؤية و RVR', 'استخدام رموز حالة المدرج في النموذج العالمي للإبلاغ'],
          body: `
<h3>الريح السطحية</h3>
<p>للإقلاع والهبوط يعطي البرج الريح بالدرجات <b>المغناطيسية</b> والعقد من مقياس الريح الخادم للمدرج، مع الهبات والتغيرات المهمة: «${en('wind 290 degrees 15 knots gusting 25')}». أما ريح METAR فبالدرجات الحقيقية. والريح الخلفية والجانبية تحددان اختيار المدرج (الريح الخلفية 5 عقد أو أقل مقبولة عادة عند اختيار المدرج).</p>
<h3>الرؤية و RVR</h3>
<p><b>الرؤية</b> أكبر مسافة يمكن رؤية جسم والتعرف عليه منها. و<b>مدى الرؤية على المدرج (RVR)</b> المسافة التي يرى منها الطيار على محور المدرج علاماته أو أضواءه. ويُبلّغ RVR عندما تقل الرؤية أو RVR عن 1500 م، لمواقع نقطة الملامسة والمنتصف والنهاية: «${en('RVR runway 28R 600 metres, 550, 500')}».</p>
<h3>حالة المدرج (النموذج العالمي للإبلاغ GRF)</h3>
${table(['RWYCC', 'السطح (أمثلة)', 'فعالية الكبح'], [['6', 'جاف', '—'], ['5', 'رطب (≤3 مم ماء)، صقيع', 'جيدة'], ['4', 'ثلج مضغوط (−15 °م أو أبرد)', 'جيدة إلى متوسطة'], ['3', 'رطب «زلق»، ثلج جاف أو رطب على ثلج مضغوط', 'متوسطة'], ['2', 'ماء أو ثلج ذائب أكثر من 3 مم', 'متوسطة إلى ضعيفة'], ['1', 'جليد', 'ضعيفة'], ['0', 'جليد رطب، ماء على ثلج مضغوط', 'أقل من ضعيفة']])}
<p>يعطي تقرير حالة المدرج رمزاً لكل ثلث من المدرج (مثل «5/5/2»)، مع نوع الملوث وعمقه ونسبة تغطيته. وتُعطى حالة المدرج وفعالية الكبح للطائرات القادمة والمغادرة.</p>
${keyA(['ريح البرج: درجات مغناطيسية وعقد مع الهبات.', 'يُبلّغ RVR تحت 1500 م: الملامسة والمنتصف والنهاية.', 'RWYCC من 6 (جاف) إلى 0، رمز لكل ثلث.'])}
${src('المصادر: Doc 4444 ‏7.4 و6.6؛ الملحق 3؛ Doc 9981 والملحق 14.')}` },
        bank: [
          { id: 'a', q: 'Surface wind given by the tower for landing is in:', o: ['Degrees true', 'Degrees magnetic', 'Compass points', 'Metres per second only'], a: 1, why: 'Doc 4444: tower wind in degrees magnetic.' },
          { id: 'b', q: 'RVR is reported when visibility or RVR is less than:', o: ['800 m', '1500 m', '5000 m', '10 km'], a: 1, why: 'Annex 3 / Doc 4444.' },
          { id: 'c', q: 'RWYCC 6 means:', o: ['Ice', 'Dry runway', 'Standing water', 'Snow'], a: 1, why: 'GRF matrix.' },
          { id: 'd', q: 'Braking action "poor" corresponds to RWYCC:', o: ['5', '3', '1', '6'], a: 2, why: 'RWYCC 1 = poor.' },
          { id: 'e', q: 'A runway condition report "5/5/2" gives a code for:', o: ['Three different runways', 'Each third of the runway', 'Three times of day', 'Three aircraft types'], a: 1, why: 'One code per runway third.' },
          { id: 'f', q: 'RVR is reported at which positions?', o: ['Threshold only', 'Touchdown, mid-point and stop end', 'Taxiway and apron', 'Tower and runway'], a: 1, why: 'Three positions along the runway.' },
        ],
      },
      {
        id: 'M4L3', title: 'Essential local traffic', min: 10,
        objectives: ['Define essential local traffic', 'Give traffic information in the correct format', 'Distinguish information from instructions'],
        body: `
<p><b>Essential local traffic</b> is any aircraft, vehicle or person on or near the manoeuvring area, or traffic in the take-off and climb-out area or the final approach area, that may be a collision hazard to the aircraft concerned (Doc 4444, 7.5).</p>
<h3>How to pass it</h3>
<p>Give it in time for the pilot to act, in a way that identifies it: position, type, direction of movement, and intentions if relevant.</p>
<ul><li>"SVA123, traffic a vehicle crossing runway 28L at taxiway F."</li><li>"NAS45, traffic a Cessna 172 on right base runway 28L, number two to land on the parallel."</li><li>"FAD9, caution helicopter crossing the final of 28R from south to north, one mile."</li></ul>
<p>Information is not an instruction: if separation or a hold is required, give the instruction as well ("hold position"). On parallel runways, tell aircraft about traffic on the other runway when the paths may come close.</p>
${key(['Essential local traffic: aircraft, vehicles, persons on or near the manoeuvring area, or in the take-off or final areas.', 'Position, type, direction — in time to act.', 'If action is needed, add the instruction.'])}
${src('Sources: ICAO Doc 4444, 7.5 and 7.6; Doc 9432.')}`,
        ar: { title: 'الحركة المحلية الأساسية', objectives: ['تعريف الحركة المحلية الأساسية', 'إعطاء معلومات الحركة بالصيغة الصحيحة', 'التمييز بين المعلومات والتعليمات'],
          body: `
<p><b>الحركة المحلية الأساسية</b> هي أي طائرة أو مركبة أو شخص على منطقة المناورة أو قربها، أو حركة في منطقة الإقلاع والصعود أو منطقة الاقتراب النهائي، قد تشكل خطر تصادم على الطائرة المعنية (${en('Doc 4444 7.5')}).</p>
<h3>كيف تُعطى</h3>
<p>تُعطى في الوقت المناسب ليتصرف الطيار، وبطريقة تعرّفها: الموقع والنوع واتجاه الحركة والنوايا إن لزم.</p>
<ul><li>«<span class="en">SVA123, traffic a vehicle crossing runway 28L at taxiway F.</span>»</li><li>«<span class="en">NAS45, traffic a Cessna 172 on right base runway 28L, number two to land on the parallel.</span>»</li><li>«<span class="en">FAD9, caution helicopter crossing the final of 28R from south to north, one mile.</span>»</li></ul>
<p>المعلومات ليست تعليمات: إذا لزم فصل أو توقف فأعطِ التعليمات أيضاً («${en('hold position')}»). وفي المدارج المتوازية، أبلغ الطائرات بالحركة على المدرج الآخر عندما قد تتقارب مساراتها.</p>
${keyA(['الحركة المحلية الأساسية: طائرات ومركبات وأشخاص على منطقة المناورة أو قربها، أو في منطقتي الإقلاع والنهائي.', 'الموقع، النوع، الاتجاه — في الوقت المناسب للتصرف.', 'إذا لزم إجراء فأضف التعليمات.'])}
${src('المصادر: Doc 4444 ‏7.5 و7.6؛ Doc 9432.')}` },
        bank: [
          { id: 'a', q: 'Which is essential local traffic for an aircraft about to land on 28R?', o: ['An aircraft cruising at FL350', 'A vehicle near the runway 28R edge', 'Traffic at another airport', 'A parked aircraft on a remote stand'], a: 1, why: 'On or near the manoeuvring area, a possible hazard.' },
          { id: 'b', q: 'Traffic information should be given:', o: ['After the event', 'In time for the pilot to act', 'Only if asked', 'Only on ATIS'], a: 1, why: 'Doc 4444 7.5.' },
          { id: 'c', q: 'Traffic information contains:', o: ['Position, type and direction of movement', 'Only the callsign', 'The pilot\'s name', 'The SSR code'], a: 0, why: 'Identify the traffic clearly.' },
          { id: 'd', q: 'Traffic information is:', o: ['An instruction the pilot must obey', 'Information; add an instruction if action is needed', 'A clearance', 'Optional on parallel runways'], a: 1, why: 'Information ≠ instruction.' },
          { id: 'e', q: 'An aircraft on final 28L while a helicopter crosses that final. You give:', o: ['Nothing', 'Traffic information on the helicopter, with instructions if needed', 'Only a landing clearance', 'ATIS'], a: 1, why: 'Traffic in the final approach area is essential.' },
          { id: 'f', q: 'Which area is NOT part of the essential local traffic definition?', o: ['Manoeuvring area', 'Take-off and climb-out area', 'Final approach area', 'En-route airways at FL300'], a: 3, why: 'It is local aerodrome traffic.' },
        ],
      },
    ],
  },
  {
    id: 'M5', title: 'VFR, class D and coordination', ar: 'VFR والفئة D والتنسيق', ready: true,
    lessons: [
      {
        id: 'M5L1', title: 'VFR operations in the control zone', min: 15,
        objectives: ['State the services in class D', 'Apply the VMC limits for VFR at a controlled aerodrome', 'Sequence VFR traffic in the circuit'],
        body: `
<h3>Class D</h3>
<p>IFR and VFR flights are allowed; all need an ATC clearance and two-way communication. <b>IFR is separated from IFR</b>; IFR receives traffic information on VFR; <b>VFR receives traffic information on IFR and VFR</b>. Speed limit 250 kt IAS below 10000 ft AMSL.</p>
<h3>VMC at a controlled aerodrome (Annex 2, 4.2)</h3>
<p>Unless authorised by ATC (special VFR), a VFR flight shall not take off, land, enter the aerodrome traffic zone or the circuit when the <b>ceiling is less than 1500 ft or the ground visibility is less than 5 km</b>.</p>
<h3>The circuit</h3>
<p>Positions: crosswind, downwind, base, final. Give the circuit direction, entry point, runway and QNH; sequence with "number two, follow the Cessna on base"; extend downwind or orbit to make space; give traffic information on IFR arrivals to the parallel runway. At SACA, VFR and circuits use 28L, IFR departures 28R.</p>
${key(['Class D: clearance and radio for all; IFR–IFR separated; VFR gets traffic information.', 'No VFR take-off, landing or circuit below 1500 ft ceiling or 5 km visibility without SVFR.', 'Sequence with "number …, follow …"; extend downwind or orbit to space.'])}
${src('Sources: ICAO Annex 11, 2.6 and Appendix 4; Annex 2, 4.2; Doc 4444, 7.9.')}`,
        ar: { title: 'عمليات VFR في نطاق المراقبة', objectives: ['ذكر الخدمات في الفئة D', 'تطبيق حدود VMC للرحلات VFR في مطار مراقب', 'ترتيب حركة VFR في الدائرة'],
          body: `
<h3>الفئة D</h3>
<p>يُسمح برحلات IFR و VFR، وكلها تحتاج تصريح مراقبة واتصالاً ثنائياً. و<b>تُفصل IFR عن IFR</b>؛ وتتلقى IFR معلومات حركة عن VFR؛ و<b>تتلقى VFR معلومات حركة عن IFR و VFR</b>. وحد السرعة 250 عقدة تحت 10000 قدم.</p>
<h3>VMC في المطار المراقب (الملحق 2، 4.2)</h3>
<p>ما لم تصرّح المراقبة (VFR خاص)، لا تقلع رحلة VFR ولا تهبط ولا تدخل منطقة حركة المطار أو الدائرة عندما يكون <b>السقف أقل من 1500 قدم أو الرؤية الأرضية أقل من 5 كم</b>.</p>
<h3>الدائرة</h3>
<p>المواقع: العرضي، والمحاذي (downwind)، والقاعدي (base)، والنهائي. أعطِ اتجاه الدائرة ونقطة الدخول والمدرج و QNH؛ ورتّب بعبارة «${en('number two, follow the Cessna on base')}»؛ ومدّد المحاذي أو اطلب الدوران لإيجاد مسافة؛ وأعطِ معلومات حركة عن قادمي IFR على المدرج الموازي. وفي SACA تستخدم VFR والدائرة المدرج 28L، ومغادرات IFR المدرج 28R.</p>
${keyA(['الفئة D: تصريح واتصال للجميع؛ IFR–IFR مفصولة؛ و VFR تتلقى معلومات حركة.', 'لا إقلاع أو هبوط أو دائرة VFR تحت سقف 1500 قدم أو رؤية 5 كم دون VFR خاص.', 'رتّب بـ «number …, follow …»؛ ومدّد المحاذي أو اطلب الدوران.'])}
${src('المصادر: الملحق 11؛ الملحق 2 ‏4.2؛ Doc 4444 ‏7.9.')}` },
        bank: [
          { id: 'a', q: 'In class D airspace, VFR flights are:', o: ['Separated from IFR', 'Given traffic information on IFR and VFR', 'Not allowed', 'Separated from all traffic'], a: 1, why: 'Annex 11 Appendix 4.' },
          { id: 'b', q: 'Without special VFR, a VFR flight may not land when the ceiling is below:', o: ['1000 ft', '1500 ft', '3000 ft', '500 ft'], a: 1, why: 'Annex 2 4.2.' },
          { id: 'c', q: 'The ground visibility limit for VFR at a controlled aerodrome is:', o: ['1500 m', '3 km', '5 km', '8 km'], a: 2, why: 'Annex 2 4.2.' },
          { id: 'd', q: 'The speed limit below 10000 ft in class D is:', o: ['200 kt', '250 kt IAS', '180 kt', 'None'], a: 1, why: 'Annex 11 Appendix 4.' },
          { id: 'e', q: 'To make space for a VFR aircraft in the circuit you could:', o: ['Ask it to extend downwind or orbit', 'Cancel its flight plan', 'Give it IFR separation', 'Change the runway'], a: 0, why: 'Standard sequencing.' },
          { id: 'f', q: 'In class D, is an ATC clearance required for VFR?', o: ['No', 'Yes, with two-way communication', 'Only at night', 'Only for helicopters'], a: 1, why: 'Annex 11 Appendix 4.' },
        ],
      },
      {
        id: 'M5L2', title: 'Special VFR and low visibility', min: 15,
        objectives: ['Apply special VFR', 'Describe low visibility procedures', 'Protect the ILS sensitive areas'],
        body: `
<h3>Special VFR (SVFR)</h3>
<p>A VFR flight authorised by ATC to operate in a control zone in meteorological conditions below VMC. Conditions (Annex 2 and Doc 4444, 7.14): requested by the pilot; clear of cloud and in sight of the surface; ground visibility not less than <b>1500 m</b> (800 m for helicopters); speed 140 kt IAS or less. SVFR flights are separated from IFR flights and, as prescribed by the State, from other SVFR flights. Traffic permitting; they may be delayed for IFR.</p>
<h3>Low visibility procedures (LVP)</h3>
<p>Started when the RVR or ceiling falls below locally set values (for example RVR below 550 m or ceiling below 200 ft) to support CAT II/III operations:</p>
<ul><li>CAT II/III holding points are used so the ILS critical and sensitive areas stay clear.</li><li>Arrivals are spaced further apart; vehicles on the manoeuvring area are limited.</li><li>Surface movement is controlled with stop bars and position reports, since the tower may not see the aircraft.</li><li>Pilots are informed that LVP are in force (ATIS).</li></ul>
<h3>ILS sensitive area</h3>
<p>An aircraft or vehicle near the localizer or glide path antennas can disturb the signal. When an aircraft is on final in low visibility, nothing may be in the critical/sensitive area.</p>
${key(['SVFR: pilot request, clear of cloud, sight of surface, visibility ≥1500 m (helicopters 800 m), separated from IFR.', 'LVP: CAT II/III holding points, larger spacing, fewer vehicles, stop bars.', 'Keep the ILS critical and sensitive areas clear.'])}
${src('Sources: ICAO Annex 2, 4.2; Doc 4444, 7.12 and 7.14; Doc 9365 (All Weather Operations).')}`,
        ar: { title: 'VFR الخاص والرؤية المنخفضة', objectives: ['تطبيق VFR الخاص', 'وصف إجراءات الرؤية المنخفضة', 'حماية المناطق الحساسة لـ ILS'],
          body: `
<h3>VFR الخاص (SVFR)</h3>
<p>رحلة VFR تصرّح لها المراقبة بالعمل في نطاق المراقبة في ظروف أقل من VMC. والشروط (الملحق 2 و ${en('Doc 4444 7.14')}): بطلب من الطيار؛ وبعيداً عن السحب مع رؤية السطح؛ ورؤية أرضية لا تقل عن <b>1500 م</b> (800 م للمروحيات)؛ وسرعة 140 عقدة أو أقل. وتُفصل رحلات SVFR عن IFR، وعن SVFR الأخرى حسب ما تحدده الدولة. وحسب سماح الحركة؛ وقد تتأخر لصالح IFR.</p>
<h3>إجراءات الرؤية المنخفضة (LVP)</h3>
<p>تبدأ عندما ينخفض RVR أو السقف عن قيم محلية (مثلاً RVR أقل من 550 م أو سقف أقل من 200 قدم) لدعم عمليات الفئة II/III:</p>
<ul><li>تُستخدم نقاط التوقف للفئة II/III لتبقى المناطق الحرجة والحساسة لـ ILS خالية.</li><li>تُباعد القادمات أكثر، وتُقلل المركبات في منطقة المناورة.</li><li>يُراقب التحرك الأرضي بأضواء التوقف وتقارير الموقع، لأن البرج قد لا يرى الطائرات.</li><li>يُبلَّغ الطيارون بأن LVP مطبقة (ATIS).</li></ul>
<h3>المنطقة الحساسة لـ ILS</h3>
<p>الطائرة أو المركبة قرب هوائيات الموجّه أو مسار الانزلاق قد تشوّش الإشارة. وعندما تكون طائرة على النهائي في رؤية منخفضة لا يُسمح بوجود شيء في المنطقة الحرجة أو الحساسة.</p>
${keyA(['SVFR: طلب الطيار، بعيداً عن السحب، رؤية السطح، رؤية ≥1500 م (800 م للمروحيات)، مفصول عن IFR.', 'LVP: نقاط توقف الفئة II/III، تباعد أكبر، مركبات أقل، أضواء توقف.', 'أبقِ المناطق الحرجة والحساسة لـ ILS خالية.'])}
${src('المصادر: الملحق 2 ‏4.2؛ Doc 4444 ‏7.12 و7.14؛ Doc 9365.')}` },
        bank: [
          { id: 'a', q: 'Minimum ground visibility for special VFR (aeroplanes) is:', o: ['800 m', '1500 m', '3 km', '5 km'], a: 1, why: 'Doc 4444 7.14 (helicopters 800 m).' },
          { id: 'b', q: 'SVFR flights are separated from:', o: ['Nothing', 'IFR flights (and other SVFR as prescribed by the State)', 'VFR only', 'Military traffic only'], a: 1, why: 'Doc 4444 7.14.' },
          { id: 'c', q: 'Who initiates a special VFR flight?', o: ['The controller', 'The pilot, by request', 'The supervisor', 'The met office'], a: 1, why: 'SVFR is requested by the pilot.' },
          { id: 'd', q: 'During LVP, departing aircraft hold at:', o: ['The normal holding points only', 'CAT II/III holding points', 'The runway', 'Any taxiway'], a: 1, why: 'To protect the ILS sensitive area.' },
          { id: 'e', q: 'Why keep the ILS sensitive area clear?', o: ['For noise', 'Aircraft or vehicles there can disturb the ILS signal', 'For wake turbulence', 'For birds'], a: 1, why: 'Signal interference.' },
          { id: 'f', q: 'Maximum speed for SVFR in a control zone:', o: ['140 kt IAS', '180 kt', '250 kt', 'No limit'], a: 0, why: 'Doc 4444 7.14.' },
        ],
      },
      {
        id: 'M5L3', title: 'Coordination between TWR and APP', min: 15,
        objectives: ['List what TWR and APP exchange', 'Apply departure releases and arrival information', 'Coordinate missed approaches and runway changes'],
        body: `
${flow(['APP → TWR|landing sequence, estimates|inbound release', 'TWR → APP|departure requests, airborne times|aerodrome traffic', 'Both|missed approach, runway change|weather, outages'], 680, 130)}
<h3>Departures</h3>
<p>TWR requests a release from APP when the departure is ready (or as the LOA states); APP releases with any restriction (level, heading, time: "release subject to…", "released not before 25"). TWR passes the airborne time. TWR does not let an IFR departure take off without the release.</p>
<h3>Arrivals</h3>
<p>APP gives the landing sequence and estimates; aircraft are transferred to TWR on final at the point in the LOA. TWR tells APP about anything affecting arrivals: runway blocked, vehicles, VFR traffic in the area.</p>
<h3>Missed approach and runway change</h3>
<p>TWR informs APP immediately of a missed approach and stops conflicting departures. A runway change is planned together: a time, the last arrival and first departure on the old runway, and the first arrival on the new one. Outages (lights, ILS) are coordinated at once.</p>
${key(['IFR departures need an APP release; TWR passes airborne times.', 'APP passes the sequence; TWR reports anything affecting arrivals.', 'Missed approaches: tell APP at once; runway changes are planned together.'])}
${src('Sources: ICAO Doc 4444, 7.8 and 10.1; local TWR–APP letter of agreement.')}`,
        ar: { title: 'التنسيق بين البرج والاقتراب', objectives: ['ذكر ما يتبادله البرج والاقتراب', 'تطبيق إطلاق المغادرات ومعلومات القدوم', 'تنسيق الاقتراب الفاشل وتغيير المدرج'],
          body: `
${figA('5.1', 'ما يتبادله البرج والاقتراب.', flow(['APP → TWR|landing sequence, estimates|inbound release', 'TWR → APP|departure requests, airborne times|aerodrome traffic', 'Both|missed approach, runway change|weather, outages'], 680, 130))}
<h3>المغادرة</h3>
<p>يطلب البرج الإطلاق من الاقتراب عندما تكون المغادرة جاهزة (أو حسب الاتفاقية)؛ ويطلقها الاقتراب مع أي قيد (مستوى أو اتجاه أو وقت: «${en('release subject to…')}»، «${en('released not before 25')}»). ويُرسل البرج وقت الإقلاع. ولا يسمح البرج بإقلاع مغادرة IFR دون إطلاق.</p>
<h3>القدوم</h3>
<p>يعطي الاقتراب تسلسل الهبوط والتقديرات؛ وتُحوّل الطائرات إلى البرج على النهائي عند النقطة المحددة في الاتفاقية. ويُبلغ البرج الاقتراب بأي أمر يؤثر على القادمين: مدرج مسدود، مركبات، حركة VFR في المنطقة.</p>
<h3>الاقتراب الفاشل وتغيير المدرج</h3>
<p>يُبلغ البرج الاقتراب فوراً بالاقتراب الفاشل ويوقف المغادرات المتعارضة. وتغيير المدرج يُخطط معاً: وقت التغيير، وآخر قادم وأول مغادر على المدرج القديم، وأول قادم على الجديد. وتُنسّق الأعطال (الأضواء، ILS) فوراً.</p>
${keyA(['مغادرات IFR تحتاج إطلاقاً من الاقتراب؛ والبرج يرسل أوقات الإقلاع.', 'الاقتراب يعطي التسلسل؛ والبرج يُبلغ بما يؤثر على القادمين.', 'الاقتراب الفاشل: أبلغ الاقتراب فوراً؛ وتغيير المدرج يُخطط معاً.'])}
${src('المصادر: Doc 4444 ‏7.8 و10.1؛ اتفاقية التنسيق المحلية بين البرج والاقتراب.')}` },
        bank: [
          { id: 'a', q: 'May TWR let an IFR departure take off without a release from APP?', o: ['Yes, always', 'No', 'Only at night', 'Only VFR'], a: 1, why: 'Departures are subject to release.' },
          { id: 'b', q: 'After a departure takes off, TWR passes to APP:', o: ['The ATIS', 'The airborne time', 'The landing sequence', 'Nothing'], a: 1, why: 'Airborne times are passed.' },
          { id: 'c', q: '"Released not before 25" means:', o: ['Take off at 25 exactly', 'Do not take off before minute 25', 'Release cancelled', 'Climb to 2500 ft'], a: 1, why: 'A time restriction on the release.' },
          { id: 'd', q: 'An arrival goes around. TWR first:', o: ['Waits for the pilot to call APP', 'Informs APP immediately and stops conflicting departures', 'Closes the runway', 'Changes the runway'], a: 1, why: 'Doc 4444 and LOA.' },
          { id: 'e', q: 'A runway change is coordinated by agreeing:', o: ['Nothing; TWR decides alone', 'The time, last movements on the old runway and first on the new one', 'Only the new ATIS letter', 'Only with ACC'], a: 1, why: 'Plan the change together.' },
          { id: 'f', q: 'Who normally gives the landing sequence for IFR arrivals?', o: ['TWR', 'APP', 'Ground', 'The pilot'], a: 1, why: 'APP sequences arrivals.' },
        ],
      },
    ],
  },
  {
    id: 'M6', title: 'Abnormal and emergency situations at the aerodrome', ar: 'الحالات غير الاعتيادية والطوارئ في المطار', ready: true,
    lessons: [
      {
        id: 'M6L1', title: 'Aerodrome emergency services', min: 15,
        objectives: ['Describe the rescue and firefighting service and its categories', 'Use the alert categories', 'Give the rescue services the right information'],
        body: `
<h3>Rescue and firefighting (RFFS)</h3>
<p>The aerodrome RFFS category (1 to 10) depends on the length and fuselage width of the largest aircraft normally using the aerodrome. The operational objective is a response time of <b>not more than 2 minutes</b>, and in any case not more than 3 minutes, to any point of each operational runway in optimum conditions (Annex 14, 9.2).</p>
<h3>Alert categories (Doc 9137 Part 7)</h3>
${table(['Category', 'Situation', 'Response'], [['Local standby', 'An aircraft has, or is suspected to have, a defect, but it would not normally cause serious difficulty in landing', 'RFFS to standby positions'], ['Full emergency', 'An aircraft has, or is suspected to have, a defect that may lead to an accident', 'RFFS and outside agencies to positions'], ['Aircraft accident', 'An accident has occurred on or near the aerodrome', 'Full response, crash grid reference']])}
<h3>Tower actions</h3>
<p>Activate the alarm, give: category, aircraft type, nature of the emergency, runway, ETA or position, persons on board, fuel, dangerous goods. Stop other movements that conflict, clear the runway, keep the frequency quiet, consider closing the runway after landing. Inform APP and the supervisor.</p>
${key(['RFFS category by aircraft size; response ≤2 min (max 3) to each runway.', 'Local standby · Full emergency · Aircraft accident.', 'Tell RFFS: type, nature, runway, ETA, POB, fuel, dangerous goods.'])}
${src('Sources: ICAO Annex 14, 9.2; Doc 9137 Part 1 and Part 7; Doc 4444, 7.1.')}`,
        ar: { title: 'خدمات الطوارئ في المطار', objectives: ['وصف خدمة الإنقاذ ومكافحة الحريق وفئاتها', 'استخدام فئات التنبيه', 'إعطاء خدمات الإنقاذ المعلومات الصحيحة'],
          body: `
<h3>الإنقاذ ومكافحة الحريق (RFFS)</h3>
<p>تتحدد فئة الإنقاذ في المطار (من 1 إلى 10) حسب طول وعرض جسم أكبر طائرة تستخدم المطار عادة. والهدف التشغيلي زمن استجابة <b>لا يتجاوز دقيقتين</b>، وفي كل الأحوال لا يتجاوز 3 دقائق، إلى أي نقطة في كل مدرج تشغيلي في الظروف المثلى (الملحق 14، 9.2).</p>
<h3>فئات التنبيه (${en('Doc 9137 Part 7')})</h3>
${table(['الفئة', 'الحالة', 'الاستجابة'], [['استعداد محلي', 'طائرة بها عطل أو يُشتبه بذلك، لكنه لا يسبب عادة صعوبة كبيرة في الهبوط', 'فرق الإنقاذ إلى مواقع الاستعداد'], ['طوارئ كاملة', 'طائرة بها عطل أو يُشتبه بعطل قد يؤدي إلى حادث', 'فرق الإنقاذ والجهات الخارجية إلى مواقعها'], ['حادث طائرة', 'وقع حادث في المطار أو قربه', 'استجابة كاملة مع مرجع شبكة الحوادث']])}
<h3>إجراءات البرج</h3>
<p>شغّل الإنذار وأعطِ: الفئة، ونوع الطائرة، وطبيعة الطوارئ، والمدرج، ووقت الوصول أو الموقع، وعدد الأشخاص، والوقود، والبضائع الخطرة. أوقف الحركات المتعارضة، وأخلِ المدرج، وحافظ على هدوء التردد، وفكّر في إغلاق المدرج بعد الهبوط. وأبلغ الاقتراب والمشرف.</p>
${keyA(['فئة الإنقاذ حسب حجم الطائرة؛ والاستجابة ≤ دقيقتين (حد أقصى 3) لكل مدرج.', 'استعداد محلي · طوارئ كاملة · حادث طائرة.', 'أبلغ الإنقاذ: النوع، الطبيعة، المدرج، الوصول، الأشخاص، الوقود، البضائع الخطرة.'])}
${src('المصادر: الملحق 14 ‏9.2؛ Doc 9137؛ Doc 4444 ‏7.1.')}` },
        bank: [
          { id: 'a', q: 'The RFFS category depends on:', o: ['The number of runways', 'The length and fuselage width of the largest aircraft normally using the aerodrome', 'The number of passengers per day', 'The weather'], a: 1, why: 'Annex 14 9.2.' },
          { id: 'b', q: 'The RFFS response time objective to any point of each runway is:', o: ['1 minute', 'Not more than 2 minutes (and not more than 3)', '5 minutes', '10 minutes'], a: 1, why: 'Annex 14 9.2.23.' },
          { id: 'c', q: 'An aircraft reports a defect that may lead to an accident. Alert category?', o: ['Local standby', 'Full emergency', 'Aircraft accident', 'None'], a: 1, why: 'Doc 9137 Part 7.' },
          { id: 'd', q: 'An aircraft has a minor defect that would not normally cause difficulty landing. Category?', o: ['Local standby', 'Full emergency', 'Aircraft accident', 'Bomb warning'], a: 0, why: 'Local standby.' },
          { id: 'e', q: 'Which information does the tower pass to RFFS?', o: ['The pilot\'s licence', 'Type, nature, runway, ETA, persons on board, fuel, dangerous goods', 'The flight plan route', 'The passenger list'], a: 1, why: 'What the responders need.' },
          { id: 'f', q: 'After an emergency landing, the tower should consider:', o: ['Departing aircraft immediately on that runway', 'Closing the runway until it is inspected and clear', 'Changing ATIS only', 'Nothing'], a: 1, why: 'The runway may be contaminated or blocked.' },
        ],
      },
      {
        id: 'M6L2', title: 'Light signals and radio failure', min: 15,
        objectives: ['Use the ICAO light signals', 'Recognise the aircraft acknowledgements', 'Handle a radio-failed aircraft at the aerodrome'],
        body: `
${fig('6.1', 'Light signals from the tower.', F_LIGHTS)}
${table(['Signal', 'Aircraft in flight', 'Aircraft on the ground'], [['Steady green', 'Cleared to land', 'Cleared for take-off'], ['Steady red', 'Give way to other aircraft and continue circling', 'Stop'], ['Series of green flashes', 'Return for landing (then a steady green)', 'Cleared to taxi'], ['Series of red flashes', 'Aerodrome unsafe, do not land', 'Taxi clear of the landing area in use'], ['Series of white flashes', 'Land at this aerodrome and proceed to the apron', 'Return to starting point on the aerodrome'], ['Red pyrotechnic', 'Notwithstanding any previous instructions, do not land for the time being', '—']])}
<h3>Acknowledgement by the aircraft</h3>
<p>In flight: by day, rocking the wings (not on base or final); by night, flashing the landing lights twice or switching navigation lights on and off twice. On the ground: by day, moving the ailerons or rudder; by night, flashing landing lights or navigation lights twice.</p>
<h3>Radio failure at the aerodrome</h3>
<p>A radio-failed arrival squawks 7600, joins the circuit and watches the tower for light signals. Keep the circuit and runway clear, warn other traffic, use the signal lamp, and inform APP. Vehicles on the manoeuvring area are controlled the same way: a red flash means move clear of the landing area.</p>
${key(['Green: land / take off · green flashes: return / taxi · red: give way / stop.', 'Red flashes: do not land / taxi clear · white flashes: land and go to apron / return to start.', 'Acknowledge: rock wings or flash lights; on the ground move ailerons or rudder.'])}
${src('Sources: ICAO Annex 2, Appendix 1; Doc 4444, 7.6.3.')}`,
        ar: { title: 'الإشارات الضوئية وفقدان الاتصال', objectives: ['استخدام إشارات ICAO الضوئية', 'التعرف على إقرار الطائرة', 'التعامل مع طائرة فاقدة الاتصال في المطار'],
          body: `
${figA('6.1', 'الإشارات الضوئية من البرج.', F_LIGHTS)}
${table(['الإشارة', 'للطائرة في الجو', 'للطائرة على الأرض'], [['أخضر ثابت', 'مصرّح بالهبوط', 'مصرّح بالإقلاع'], ['أحمر ثابت', 'أفسح المجال لطائرات أخرى واستمر في الدوران', 'توقف'], ['ومضات خضراء', 'عُد للهبوط (ثم أخضر ثابت)', 'مصرّح بالتدرج'], ['ومضات حمراء', 'المطار غير آمن، لا تهبط', 'تدرّج بعيداً عن منطقة الهبوط المستخدمة'], ['ومضات بيضاء', 'اهبط في هذا المطار واتجه إلى ساحة الوقوف', 'عُد إلى نقطة البداية في المطار'], ['شعلة حمراء', 'رغم أي تعليمات سابقة، لا تهبط حالياً', '—']])}
<h3>إقرار الطائرة</h3>
<p>في الجو: نهاراً بهز الجناحين (ليس على القاعدي أو النهائي)؛ وليلاً بوميض أضواء الهبوط مرتين أو إطفاء وتشغيل أضواء الملاحة مرتين. وعلى الأرض: نهاراً بتحريك الجنيحات أو الدفة؛ وليلاً بوميض أضواء الهبوط أو الملاحة مرتين.</p>
<h3>فقدان الاتصال في المطار</h3>
<p>القادم الفاقد للاتصال يضبط 7600 وينضم إلى الدائرة ويراقب البرج لإشارات الضوء. أبقِ الدائرة والمدرج خاليين، وحذّر الحركة الأخرى، واستخدم مصباح الإشارات، وأبلغ الاقتراب. وتُراقب المركبات في منطقة المناورة بنفس الطريقة: الومضات الحمراء تعني الابتعاد عن منطقة الهبوط.</p>
${keyA(['أخضر: اهبط / أقلع · ومضات خضراء: عُد / تدرّج · أحمر: أفسح / توقف.', 'ومضات حمراء: لا تهبط / ابتعد · ومضات بيضاء: اهبط واذهب للساحة / عُد للبداية.', 'الإقرار: هز الجناحين أو وميض الأضواء؛ وعلى الأرض تحريك الجنيحات أو الدفة.'])}
${src('المصادر: الملحق 2 الملحق التذييلي 1؛ Doc 4444 ‏7.6.3.')}` },
        bank: [
          { id: 'a', q: 'A steady green light to an aircraft in flight means:', o: ['Return for landing', 'Cleared to land', 'Give way', 'Land and go to the apron'], a: 1, why: 'Annex 2 Appendix 1.' },
          { id: 'b', q: 'A steady red light to an aircraft on the ground means:', o: ['Stop', 'Taxi clear of the landing area', 'Return to start', 'Cleared to taxi'], a: 0, why: 'Steady red on the ground: stop.' },
          { id: 'c', q: 'A series of green flashes to an aircraft on the ground means:', o: ['Cleared for take-off', 'Cleared to taxi', 'Stop', 'Return to start'], a: 1, why: 'Annex 2 Appendix 1.' },
          { id: 'd', q: 'A series of red flashes to an aircraft in flight means:', o: ['Cleared to land', 'Aerodrome unsafe, do not land', 'Continue circling', 'Land at once'], a: 1, why: 'Annex 2 Appendix 1.' },
          { id: 'e', q: 'By day, an aircraft in flight acknowledges a light signal by:', o: ['Flashing its nav lights', 'Rocking its wings', 'Moving its rudder', 'Lowering the gear'], a: 1, why: 'Not on base or final.' },
          { id: 'f', q: 'A red pyrotechnic means:', o: ['Cleared to land', 'Notwithstanding previous instructions, do not land for the time being', 'Emergency on the ground', 'Return to start'], a: 1, why: 'Annex 2 Appendix 1.' },
        ],
      },
      {
        id: 'M6L3', title: 'Runway and equipment failures', min: 15,
        objectives: ['Handle a blocked runway and a runway incursion', 'Handle the failure of aerodrome lighting or the ILS', 'Handle wind shear and bird reports'],
        body: `
<h3>Blocked runway and runway incursion</h3>
<p>A disabled aircraft or debris closes the runway: stop departures, send arrivals around ("go around, I say again go around"), inform APP of the expected duration so it can hold or divert traffic, and use the other runway if possible. A <b>runway incursion</b> — any unauthorised aircraft, vehicle or person on the protected area of a runway — needs an immediate instruction to the threatened aircraft (cancel take-off clearance or go around) and a report.</p>
<h3>Lighting and navigation aid failures</h3>
<p>Inform the affected aircraft and APP at once; update ATIS. An ILS failure means a different approach (VOR or RNP) with higher minima; a lighting failure at night may close the runway or raise the minima. Use standby systems where available.</p>
<h3>Wind shear and birds</h3>
<p>Pass wind shear reports and alerts to following aircraft ("wind shear reported on final runway 28R, loss of 20 knots at 500 feet, by an A320"). Pass bird activity as essential aerodrome information and ask the wildlife unit to disperse them; record bird strikes.</p>
<h3>Tower contingency</h3>
<p>If the tower must be evacuated, follow the contingency plan: stop movements, broadcast a contingency message, and continue from the alternate position.</p>
${key(['Blocked runway: stop departures, go-arounds, inform APP with the expected time.', 'Runway incursion: protect the threatened aircraft first, then report.', 'ILS or lighting failure: inform aircraft and APP, update ATIS.', 'Pass wind shear and bird information to following aircraft.'])}
${src('Sources: ICAO Doc 4444, 7.10, 7.12 and 15; Doc 9870 (Prevention of Runway Incursions).')}`,
        ar: { title: 'أعطال المدرج والمعدات', objectives: ['التعامل مع مدرج مسدود واقتحام المدرج', 'التعامل مع عطل إنارة المطار أو ILS', 'التعامل مع تقارير قص الريح والطيور'],
          body: `
<h3>المدرج المسدود واقتحام المدرج</h3>
<p>طائرة معطلة أو حطام يغلق المدرج: أوقف المغادرات، وأرسل القادمين في اقتراب فاشل («${en('go around, I say again go around')}»)، وأبلغ الاقتراب بالمدة المتوقعة ليُبقي الحركة في الانتظار أو يحوّلها، واستخدم المدرج الآخر إن أمكن. و<b>اقتحام المدرج</b> — أي طائرة أو مركبة أو شخص غير مصرّح له في المنطقة المحمية للمدرج — يحتاج تعليمات فورية للطائرة المهددة (إلغاء تصريح الإقلاع أو اقتراب فاشل) ثم بلاغاً.</p>
<h3>أعطال الإنارة ومساعدات الملاحة</h3>
<p>أبلغ الطائرات المتأثرة والاقتراب فوراً وحدّث ATIS. عطل ILS يعني اقتراباً آخر (VOR أو RNP) بحدود دنيا أعلى؛ وعطل الإنارة ليلاً قد يغلق المدرج أو يرفع الحدود الدنيا. واستخدم الأنظمة الاحتياطية إن وُجدت.</p>
<h3>قص الريح والطيور</h3>
<p>أعطِ تقارير وتنبيهات قص الريح للطائرات التالية («${en('wind shear reported on final runway 28R, loss of 20 knots at 500 feet, by an A320')}»). وأعطِ نشاط الطيور كمعلومات مطار أساسية واطلب من وحدة الحياة الفطرية تفريقها؛ وسجّل اصطدامات الطيور.</p>
<h3>طوارئ البرج</h3>
<p>إذا لزم إخلاء البرج، اتبع خطة الطوارئ: أوقف الحركة، وأذع رسالة الطوارئ، واستمر من الموقع البديل.</p>
${keyA(['المدرج المسدود: أوقف المغادرات، واقتراب فاشل، وأبلغ الاقتراب بالمدة.', 'اقتحام المدرج: احمِ الطائرة المهددة أولاً ثم أبلغ.', 'عطل ILS أو الإنارة: أبلغ الطائرات والاقتراب وحدّث ATIS.', 'أعطِ معلومات قص الريح والطيور للطائرات التالية.'])}
${src('المصادر: Doc 4444 ‏7.10 و7.12 و15؛ Doc 9870.')}` },
        bank: [
          { id: 'a', q: 'A vehicle enters runway 28R without clearance while an aircraft is on short final. You first:', o: ['Report the incursion', 'Instruct the aircraft to go around', 'Call the vehicle\'s supervisor', 'Change ATIS'], a: 1, why: 'Protect the threatened aircraft first.' },
          { id: 'b', q: 'A runway incursion is:', o: ['Any aircraft on a taxiway', 'Any unauthorised presence of an aircraft, vehicle or person on the protected area of a runway', 'A late landing clearance', 'A go-around'], a: 1, why: 'Doc 9870 definition.' },
          { id: 'c', q: 'The runway is blocked for 20 minutes. Whom do you inform so arrivals can hold or divert?', o: ['ACC only', 'APP, with the expected duration', 'Nobody', 'The airline'], a: 1, why: 'APP manages the arrivals.' },
          { id: 'd', q: 'The ILS fails. Which is correct?', o: ['Continue ILS approaches', 'Inform aircraft and APP, update ATIS; another approach with higher minima', 'Close the airport', 'Wait for maintenance before telling anyone'], a: 1, why: 'Doc 4444 7.12.' },
          { id: 'e', q: 'A pilot reports wind shear on final. You:', o: ['Keep it to yourself', 'Pass it to following aircraft', 'Close the runway', 'Report it next day'], a: 1, why: 'Wind shear information to following aircraft.' },
          { id: 'f', q: 'Bird activity near the runway is passed as:', o: ['Essential aerodrome information', 'A clearance', 'ATIS only, never directly', 'A NOTAM next day'], a: 0, why: 'Doc 4444 7.5.' },
        ],
      },
    ],
  },
];
