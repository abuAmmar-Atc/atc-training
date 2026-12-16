// 053 Approach Control Procedural — modules 1–3: the TMA and the unit, flight paths, methods.
// Source: SACA Approach Control Procedural Operating Manual v2.0, chapters 1–4.
import { fig, figA, key, keyA, en, table, src, F_TMA, F_APPR, F_HOLD, F_SID } from './kit.js';

export const PART_A = [
  {
    id: 'M1', title: 'SACA TMA and the approach unit', ar: 'منطقة SACA الطرفية ووحدة الاقتراب', ready: true,
    lessons: [
      {
        id: 'M1L1', title: 'The airspace', min: 15,
        objectives: ['Describe the lateral and vertical limits of SACA TMA, CTR and ACC airspace', 'Locate the prohibited, restricted and danger areas', 'Describe Falcon TMA and the Oil Field ATZ'],
        body: `
<p><b>SACA Approach provides ATC, flight information and alerting service within 60 NM of SAX, excluding the CTR.</b></p>
${fig('1.1', 'SACA TMA: entry and exit points on SAX radials.', F_TMA)}
${table(['Airspace', 'Limits', 'Class / unit'], [['SACA TMA', 'Circle 60 NM from SAX VORTAC, excluding the CTR and Falcon TMA. Within 40 NM: 1000 ft MSL–FL150; 40–60 NM: 3500 ft MSL–FL150', 'C · SACA APP 124.0'], ['SACA CTR', 'Circle 10 NM from SAX, surface–2000 ft', 'D · SACA TWR 118.2'], ['SACA ACC', 'FL150–FL460 off airways; 11500 ft–FL460 on airways (excluding CTAs, TMAs, CTRs)', 'ACC 119.1'], ['Falcon TMA', 'South-east of SACA TMA, 5000 ft MSL–FL150', 'Falcon APP 119.7'], ['Oil Field ATZ (OEOF)', 'Circle 5 NM centred SAX R-270/50 DME, surface–2500 ft', 'G']])}
<h3>Special areas</h3>
<ul><li><b>OEP601</b> (prohibited): SAX R-060 to R-070, 35–50 DME, MSL–UNL. Permanently prohibited.</li>
<li><b>OER600</b> (restricted): SAX R-320 to R-360, 20–40 DME, MSL–5000 ft. Permanently active.</li>
<li><b>OED602</b> (danger): MSL–7000 ft, active by NOTAM, and <b>not active when SACA radar is out of service</b>.</li></ul>
<p>Transition altitude 13000 ft, transition level FL150. Airport OEEE has runways 16R/34L (3800 m) and 16C/34C (3300 m); 16L/34R is permanently closed.</p>
${key(['TMA: 60 NM from SAX, up to FL150 (lower limit 1000 ft inside 40 NM, 3500 ft beyond).', 'CTR: 10 NM, surface–2000 ft, class D.', 'OER600 permanently active up to 5000 ft; OEP601 permanently prohibited.', 'OED602 is not active when the radar is out of service.'])}
${src('Source: APP Procedural Operating Manual v2.0, chapter 1.')}`,
        ar: { title: 'المجال الجوي', objectives: ['وصف الحدود الأفقية والرأسية لـ SACA TMA والـ CTR ومجال ACC', 'تحديد المناطق المحظورة والمقيدة والخطرة', 'وصف Falcon TMA ومنطقة حقل النفط ATZ'],
          body: `
<p><b>تقدّم SACA Approach خدمة المراقبة الجوية والمعلومات والتنبيه ضمن 60 ميلاً من SAX، باستثناء الـ CTR.</b></p>
${figA('1.1', 'SACA TMA: نقاط الدخول والخروج على أشعة SAX.', F_TMA)}
${table(['المجال', 'الحدود', 'الفئة / الوحدة'], [['SACA TMA', 'دائرة 60 ميلاً من SAX، باستثناء CTR و Falcon TMA. ضمن 40 ميلاً: 1000 قدم – FL150؛ ومن 40 إلى 60 ميلاً: 3500 قدم – FL150', 'C · SACA APP 124.0'], ['SACA CTR', 'دائرة 10 أميال من SAX، من السطح إلى 2000 قدم', 'D · SACA TWR 118.2'], ['SACA ACC', 'FL150–FL460 خارج الممرات؛ و11500 قدم–FL460 على الممرات', 'ACC 119.1'], ['Falcon TMA', 'جنوب شرق SACA TMA، من 5000 قدم إلى FL150', 'Falcon APP 119.7'], ['حقل النفط OEOF ATZ', 'دائرة 5 أميال مركزها SAX R-270/50 DME، من السطح إلى 2500 قدم', 'G']])}
<h3>المناطق الخاصة</h3>
<ul><li><b>OEP601</b> (محظورة): بين R-060 و R-070 من 35 إلى 50 DME، من سطح البحر بلا حد أعلى. محظورة دائماً.</li>
<li><b>OER600</b> (مقيدة): بين R-320 و R-360 من 20 إلى 40 DME، حتى 5000 قدم. نشطة دائماً.</li>
<li><b>OED602</b> (خطرة): حتى 7000 قدم، تُفعّل بـ NOTAM، و<b>لا تُفعّل عندما يكون رادار SACA خارج الخدمة</b>.</li></ul>
<p>ارتفاع الانتقال 13000 قدم ومستوى الانتقال FL150. ومطار OEEE له المدرجان 16R/34L (3800 م) و16C/34C (3300 م)، أما 16L/34R فمغلق دائماً.</p>
${keyA(['TMA: ‏60 ميلاً من SAX حتى FL150 (الحد الأدنى 1000 قدم داخل 40 ميلاً و3500 قدم خارجها).', 'CTR: ‏10 أميال من السطح إلى 2000 قدم، فئة D.', 'OER600 نشطة دائماً حتى 5000 قدم؛ و OEP601 محظورة دائماً.', 'OED602 لا تُفعّل عندما يكون الرادار خارج الخدمة.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، الفصل 1.')}` },
        bank: [
          { id: 'a', q: 'What is the lateral limit of SACA TMA?', o: ['A 40 NM circle from SAX', 'A 60 NM circle from SAX, excluding the CTR and Falcon TMA', 'A 10 NM circle from SAX', 'The whole SACA FIR'], a: 1, why: 'Manual 1.1.3.' },
          { id: 'b', q: 'What is the lower limit of SACA TMA between 40 and 60 NM from SAX?', o: ['1000 ft MSL', '2000 ft MSL', '3500 ft MSL', 'FL150'], a: 2, why: 'Within 40 NM it is 1000 ft; from 40 to 60 NM, 3500 ft.' },
          { id: 'c', q: 'OED602 is:', o: ['Permanently active', 'Active by NOTAM, and not active when SACA radar is out of service', 'A prohibited area', 'Active above FL150'], a: 1, why: 'Manual 1.1.5.2.' },
          { id: 'd', q: 'An arrival on the KUVUL airway descends to 4000 ft at 30 DME. Which area does it enter?', o: ['OEP601', 'OER600 (R-320 to R-360, 20–40 DME, up to 5000 ft)', 'OED602', 'None'], a: 1, why: 'R-356 at 30 DME and below 5000 ft is inside OER600.' },
          { id: 'e', q: 'SACA CTR is:', o: ['Class C, 10 NM, surface to 2000 ft', 'Class D, 10 NM, surface to 2000 ft', 'Class D, 5 NM, surface to 2500 ft', 'Class G'], a: 1, why: 'Manual 1.3.' },
          { id: 'f', q: 'What are the vertical limits of Falcon TMA?', o: ['Surface to FL150', '5000 ft MSL to FL150', '3500 ft to FL245', '1000 ft to 13000 ft'], a: 1, why: 'Manual 1.6.' },
        ],
      },
      {
        id: 'M1L2', title: 'The unit, its equipment and its people', min: 15,
        objectives: ['List the ATC units at OEEE and the frequencies', 'Describe the direct lines of the approach position', 'Separate the roles of the approach controller and the assistant'],
        body: `
<h3>Units and frequencies</h3>
<p>OEEE has an aerodrome control tower (Ground and Local) and an approach control unit with one position (the APP controller) and the APP supervisor.</p>
${table(['Unit', 'Frequency'], [['SACA Approach', '124.0'], ['SACA Tower', '118.2'], ['SACA ACC', '119.1'], ['Falcon APP', '119.7'], ['Emergency', 'VHF 121.5 · UHF 243.0']])}
<p>The information display shows the runway in use, QNH, ATIS letter, METAR and flight plan data. Telephone lines connect the position with SACA ACC, SACA Local and Ground controllers, Falcon Approach and the APP supervisor; direct lines ring at both ends, hot lines are for urgent calls.</p>
<h3>Roles</h3>
${table(['Approach controller', 'Assistant controller'], [['Provides ATC, alerting and flight information service in SACA TMA', 'Carries out coordination with other units'], ['Ensures the separation minima are maintained between traffic in the TMA', 'Relays information to and from those units'], ['Is responsible for the active strip board', 'Assists and observes; updates strips where practicable, never the active board without instruction']])}
<p>When there is no assistant, the approach controller carries out the assistant's duties as well — as in the simulator.</p>
${key(['APP 124.0 · TWR 118.2 · ACC 119.1 · Falcon 119.7 · 121.5 / 243.0.', 'The APP controller keeps separation; the assistant coordinates and relays.', 'No assistant → the APP controller coordinates too.'])}
${src('Source: APP Procedural Operating Manual v2.0, 2.1–2.2 and 4.1–4.2.')}`,
        ar: { title: 'الوحدة ومعداتها والعاملون فيها', objectives: ['ذكر وحدات المراقبة في OEEE وتردداتها', 'وصف الخطوط المباشرة لموقع الاقتراب', 'التمييز بين دور مراقب الاقتراب والمراقب المساعد'],
          body: `
<h3>الوحدات والترددات</h3>
<p>في OEEE برج مراقبة المطار (أرضي ومحلي)، ووحدة مراقبة اقتراب بموقع واحد (مراقب الاقتراب) ومشرف الاقتراب.</p>
${table(['الوحدة', 'التردد'], [['SACA Approach', '124.0'], ['SACA Tower', '118.2'], ['SACA ACC', '119.1'], ['Falcon APP', '119.7'], ['الطوارئ', 'VHF 121.5 · UHF 243.0']])}
<p>تعرض شاشة المعلومات المدرج المستخدم وQNH وحرف ATIS وMETAR وبيانات خطط الطيران. وتربط الخطوط الهاتفية الموقع بـ SACA ACC ومراقبي البرج المحلي والأرضي وFalcon Approach ومشرف الاقتراب؛ والخط المباشر يرن في الطرفين، والخط الساخن للنداءات العاجلة.</p>
<h3>الأدوار</h3>
${table(['مراقب الاقتراب', 'المراقب المساعد'], [['يقدّم خدمة المراقبة والتنبيه والمعلومات في SACA TMA', 'يجري التنسيق مع الوحدات الأخرى'], ['يضمن المحافظة على حدود الفصل بين الطائرات في TMA', 'ينقل المعلومات من تلك الوحدات وإليها'], ['مسؤول عن لوحة الشرائط النشطة', 'يساعد ويراقب؛ ويحدّث الشرائط عند الإمكان، ولا يلمس اللوحة النشطة دون تعليمات']])}
<p>إذا لم يوجد مساعد، يقوم مراقب الاقتراب بمهام المساعد أيضاً — كما في المحاكي.</p>
${keyA(['APP 124.0 · TWR 118.2 · ACC 119.1 · Falcon 119.7 · 121.5 / 243.0.', 'مراقب الاقتراب يحافظ على الفصل؛ والمساعد ينسّق وينقل المعلومات.', 'بلا مساعد ← مراقب الاقتراب ينسّق أيضاً.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏2.1–2.2 و4.1–4.2.')}` },
        bank: [
          { id: 'a', q: 'What is the SACA Approach frequency?', o: ['118.2', '119.1', '124.0', '119.7'], a: 2, why: 'Manual 2.2.2.2.' },
          { id: 'b', q: 'Who is responsible for the active strip board?', o: ['The assistant controller', 'The approach controller', 'The supervisor', 'The tower'], a: 1, why: 'Manual 5.7.3.6.' },
          { id: 'c', q: 'When no assistant is available, the assistant duties are carried out by:', o: ['The tower', 'The supervisor', 'The approach controller', 'Nobody'], a: 2, why: 'Manual 4.2.5.' },
          { id: 'd', q: 'Which of these is the assistant controller\'s duty?', o: ['Issue approach clearances', 'Carry out coordination with other ATC units', 'Ensure separation minima', 'Remove strips from the active board on his own'], a: 1, why: 'Manual 4.2.1.' },
          { id: 'e', q: 'Falcon Approach frequency is:', o: ['119.7', '124.0', '118.2', '121.5'], a: 0, why: 'Manual 2.2.2.2.' },
          { id: 'f', q: 'Which line type is generally used for urgent calls?', o: ['Direct line', 'Hot line', 'Radio frequency', 'Intercom'], a: 1, why: 'Hot lines generally indicate urgent calls.' },
        ],
      },
    ],
  },
  {
    id: 'M2', title: 'Flight paths', ar: 'مسارات الطيران', ready: true,
    lessons: [
      {
        id: 'M2L1', title: 'Runway configuration and SIDs', min: 15,
        objectives: ['State the runways used in northerly and southerly operations', 'Describe SID Charlie and SID Delta', 'Describe the VFR routes to and from the Oil Field'],
        body: `
<h3>Configuration</h3>
${table(['Operation', 'Landing', 'Departure', 'SID'], [['Northerly', '34C', '34L', 'Charlie (34L/34C)'], ['Southerly', '16R', '16C', 'Delta (16R/16C)']])}
<p>Approach aids: ILS/DME CAT II on all runways, VOR/DME on 34C. Simultaneous IFR departures and simultaneous IFR arrivals are not authorized.</p>
${fig('2.1', 'SID Charlie: R-306 to 4000 ft, then the 15 DME arc.', F_SID)}
${table(['SID', 'Charlie (34L/34C)', 'Delta (16R/16C)'], [['Initial climb', 'On R-306 to 4000 ft', 'On R-157 to 4000 ft'], ['DUNGU', 'Left via 15 DME arc to R-227', 'Right via 15 DME arc to R-227'], ['DERBI', 'Right via 15 DME arc to R-038', 'Left via 15 DME arc to R-038'], ['ISLAM', 'Right via 15 DME arc to R-080', 'Left via 15 DME arc to R-080'], ['IKRAM', 'Right via 15 DME arc to R-321', 'Right via 15 DME arc to R-290, then right via 25 DME arc to R-321'], ['GINDI', 'Left via 15 DME arc to R-227, out to 25 DME, left via 25 DME arc to R-140', 'Left via 15 DME arc to R-140'], ['KASER', 'Left via 15 DME arc to R-227, out to 25 DME, left via 25 DME arc to R-181', 'Right via 15 DME arc to R-181']])}
<h3>VFR to and from the Oil Field</h3>
<p>Departure: to point G (SAX R-270/45) via point F (Football Stadium, R-270/10), 2500 ft. Arrival: to F via G, 2500 ft. The CTR VFR entry/exit points are F (Football Stadium) and C (TV Antenna, R-080/10).</p>
${key(['North: land 34C, depart 34L, SID Charlie on R-306.', 'South: land 16R, depart 16C, SID Delta on R-157.', 'Every SID climbs to 4000 ft, then joins the 15 DME arc.'])}
${src('Source: APP Procedural Operating Manual v2.0, 3.1–3.5.')}`,
        ar: { title: 'تشكيل المدارج وإجراءات SID', objectives: ['ذكر المدارج المستخدمة في التشغيل الشمالي والجنوبي', 'وصف SID Charlie و SID Delta', 'وصف مسارات VFR من حقل النفط وإليه'],
          body: `
<h3>التشكيل</h3>
${table(['التشغيل', 'الهبوط', 'الإقلاع', 'SID'], [['شمالي', '34C', '34L', 'Charlie (34L/34C)'], ['جنوبي', '16R', '16C', 'Delta (16R/16C)']])}
<p>مساعدات الاقتراب: ILS/DME فئة II لكل المدارج، وVOR/DME للمدرج 34C. ولا يُسمح بمغادرتين IFR متزامنتين ولا بقدومين IFR متزامنين.</p>
${figA('2.1', 'SID Charlie: على R-306 إلى 4000 قدم ثم قوس 15 DME.', F_SID)}
${table(['SID', 'Charlie (34L/34C)', 'Delta (16R/16C)'], [['الصعود الأولي', 'على R-306 إلى 4000 قدم', 'على R-157 إلى 4000 قدم'], ['DUNGU', 'يساراً عبر قوس 15 إلى R-227', 'يميناً عبر قوس 15 إلى R-227'], ['DERBI', 'يميناً عبر قوس 15 إلى R-038', 'يساراً عبر قوس 15 إلى R-038'], ['ISLAM', 'يميناً عبر قوس 15 إلى R-080', 'يساراً عبر قوس 15 إلى R-080'], ['IKRAM', 'يميناً عبر قوس 15 إلى R-321', 'يميناً عبر قوس 15 إلى R-290 ثم يميناً عبر قوس 25 إلى R-321'], ['GINDI', 'يساراً عبر قوس 15 إلى R-227، خارجاً إلى 25 DME، ثم يساراً عبر قوس 25 إلى R-140', 'يساراً عبر قوس 15 إلى R-140'], ['KASER', 'يساراً عبر قوس 15 إلى R-227، خارجاً إلى 25 DME، ثم يساراً عبر قوس 25 إلى R-181', 'يميناً عبر قوس 15 إلى R-181']])}
<h3>VFR من حقل النفط وإليه</h3>
<p>المغادرة: إلى النقطة G (‏R-270/45) عبر النقطة F (الملعب، R-270/10) على 2500 قدم. والقدوم: إلى F عبر G على 2500 قدم. ونقاط دخول/خروج VFR للـ CTR هي F (الملعب) و C (هوائي التلفزيون، R-080/10).</p>
${keyA(['شمالي: هبوط 34C، إقلاع 34L، SID Charlie على R-306.', 'جنوبي: هبوط 16R، إقلاع 16C، SID Delta على R-157.', 'كل SID يصعد إلى 4000 قدم ثم يلتقط قوس 15 DME.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏3.1–3.5.')}` },
        bank: [
          { id: 'a', q: 'In northerly operations, which runways are the primary landing and departure runways?', o: ['Land 34L, depart 34C', 'Land 34C, depart 34L', 'Land 16R, depart 16C', 'Land 34R, depart 34L'], a: 1, why: 'Manual 3.3.' },
          { id: 'b', q: 'SID Charlie climbs initially on:', o: ['R-157 to 4000 ft', 'R-306 to 4000 ft', 'R-338 to 3000 ft', 'Runway heading to 5000 ft'], a: 1, why: 'Manual 3.5.2.2.' },
          { id: 'c', q: 'DERBI 1D (SID Delta) turns:', o: ['Right via the 15 DME arc to R-038', 'Left via the 15 DME arc to R-038', 'Left via the 25 DME arc', 'Direct DERBI'], a: 1, why: 'From R-157 to R-038 is a left turn onto the arc.' },
          { id: 'd', q: 'KASER 1C uses which arcs?', o: ['The 15 DME arc only', 'The 15 DME arc to R-227, then the 25 DME arc to R-181', 'The 25 DME arc only', 'No arc'], a: 1, why: 'Manual 3.5.2.2.' },
          { id: 'e', q: 'Which approach aid is available only on runway 34C?', o: ['ILS/DME CAT II', 'VOR/DME', 'NDB', 'PAR'], a: 1, why: 'Manual 3.4.' },
          { id: 'f', q: 'The standard VFR departure to the Oil Field is:', o: ['To G via F at 2500 ft', 'To C via F at 1500 ft', 'Direct OEOF at 4000 ft', 'To F via G at 3500 ft'], a: 0, why: 'Manual 3.5.1.' },
        ],
      },
      {
        id: 'M2L2', title: 'Arrivals, the SAX hold and the instrument approach', min: 20,
        objectives: ['Describe the generic IFR arrival', 'Describe the SAX hold', 'Describe the instrument approach from SAX and the missed approach'],
        body: `
<h3>Generic IFR arrival (3.6.2)</h3>
<p>Every IFR arrival flies the SAX radial that forms the airway centreline inbound to SAX, then either commences the published approach for the runway in use or enters the SAX hold until cleared for the approach.</p>
${fig('2.2', 'The SAX hold.', F_HOLD)}
<p><b>SAX hold:</b> holding area 15 DME; inbound on SAX R-360, right-hand turns, 1-minute legs, 220 kt or less, 5000 ft to 13000 ft inclusive.</p>
${fig('2.3', 'The approach from SAX for 34C/34L.', F_APPR)}
${table(['Element', 'Northerly (34C / 34L)', 'Southerly (16R / 16C)'], [['IAF', 'SAX, leaving 5000 ft', 'SAX, leaving 5000 ft'], ['Outbound', 'R-160; maintain 5000 until established, then 3000 until the procedure turn', 'R-340; same altitudes'], ['Procedure turn at 10 DME', 'Left 115°, then right to 295°', 'Right 025°, then left to 205°'], ['Final', 'Localizer 338°', 'Localizer 158°'], ['Missed approach', '34C: R-338 to SENAN (12 DME), 3000, hold · 34L: left via R-306 to LORAM (15 DME), 3000, hold', 'R-160 to TAVNI (15 DME), 3000, hold']])}
<p>An approach takes about 8 minutes from overhead SAX: outbound leg, procedure turn and final. This is the landing rate.</p>
${key(['Arrivals fly the airway radial to SAX, then approach or hold.', 'SAX hold: inbound R-360, right turns, 1 min, ≤220 kt, 5000–13000 ft.', 'Approach from SAX leaving 5000: outbound R-160/R-340, procedure turn at 10 DME, localizer.', 'Missed approach: SENAN / LORAM / TAVNI at 3000 ft.'])}
${src('Source: APP Procedural Operating Manual v2.0, 3.6 and the instrument approach charts.')}`,
        ar: { title: 'القدوم وانتظار SAX والاقتراب الآلي', objectives: ['وصف إجراء القدوم العام IFR', 'وصف انتظار SAX', 'وصف الاقتراب الآلي من SAX والاقتراب الفاشل'],
          body: `
<h3>القدوم العام IFR (‏3.6.2)</h3>
<p>كل قدوم IFR يطير على شعاع SAX الذي يمثل محور الممر الجوي متجهاً إلى SAX، ثم إما يبدأ الاقتراب المنشور للمدرج المستخدم، أو يدخل انتظار SAX حتى يُصرّح له بالاقتراب.</p>
${figA('2.2', 'انتظار SAX.', F_HOLD)}
<p><b>انتظار SAX:</b> منطقة الانتظار 15 DME؛ الضلع الداخل على R-360، دورات يمين، أضلاع دقيقة واحدة، 220 عقدة أو أقل، من 5000 إلى 13000 قدم شاملة.</p>
${figA('2.3', 'الاقتراب من SAX للمدرجين 34C/34L.', F_APPR)}
${table(['العنصر', 'شمالي (34C / 34L)', 'جنوبي (16R / 16C)'], [['نقطة الاقتراب الأولى IAF', 'SAX مغادراً 5000 قدم', 'SAX مغادراً 5000 قدم'], ['الخروج', 'R-160؛ 5000 حتى الاستقرار ثم 3000 حتى الدوران الإجرائي', 'R-340؛ بنفس الارتفاعات'], ['الدوران الإجرائي عند 10 DME', 'يساراً 115° ثم يميناً إلى 295°', 'يميناً 025° ثم يساراً إلى 205°'], ['النهائي', 'الموجّه 338°', 'الموجّه 158°'], ['الاقتراب الفاشل', '34C: R-338 إلى SENAN (‏12 DME) على 3000 وانتظار · 34L: يساراً عبر R-306 إلى LORAM (‏15 DME) على 3000 وانتظار', 'R-160 إلى TAVNI (‏15 DME) على 3000 وانتظار']])}
<p>يستغرق الاقتراب نحو 8 دقائق من فوق SAX: ضلع الخروج والدوران الإجرائي والنهائي. وهذا هو معدل الهبوط.</p>
${keyA(['القدوم على شعاع الممر إلى SAX ثم الاقتراب أو الانتظار.', 'انتظار SAX: الداخل R-360، دورات يمين، دقيقة، ≤220 عقدة، 5000–13000 قدم.', 'الاقتراب من SAX مغادراً 5000: خروج R-160/R-340، دوران إجرائي عند 10 DME، الموجّه.', 'الاقتراب الفاشل: SENAN / LORAM / TAVNI على 3000 قدم.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏3.6 وخرائط الاقتراب الآلي.')}` },
        bank: [
          { id: 'a', q: 'The SAX hold is flown:', o: ['Inbound R-180, left turns', 'Inbound R-360, right turns, 1-minute legs', 'Inbound R-160, right turns', 'Inbound R-338, left turns'], a: 1, why: 'Manual 3.6.3.' },
          { id: 'b', q: 'What are the holding levels over SAX?', o: ['3000–9000 ft', '5000–13000 ft inclusive', 'FL150–FL200', '4000–FL150'], a: 1, why: 'Manual 3.6.3.' },
          { id: 'c', q: 'What is the maximum holding speed over SAX?', o: ['180 kt', '200 kt', '220 kt', '250 kt'], a: 2, why: 'IAS 220 kt or less.' },
          { id: 'd', q: 'For runway 34C, the approach from SAX goes outbound on:', o: ['R-340', 'R-160', 'R-306', 'R-338'], a: 1, why: 'Outbound R-160, procedure turn, localizer 338°.' },
          { id: 'e', q: 'The missed approach for runway 34C is:', o: ['Climb to 3000 ft via R-338 to SENAN and hold', 'Left turn via R-306 to LORAM', 'R-160 to TAVNI', 'Runway heading to 5000 ft'], a: 0, why: 'ILS/DME 34C chart.' },
          { id: 'f', q: 'About how long does an approach take from overhead SAX?', o: ['4 minutes', '8 minutes', '12 minutes', '15 minutes'], a: 1, why: 'Landing rate 8 minutes (manual 4.4.3).' },
        ],
      },
    ],
  },
  {
    id: 'M3', title: 'Methods', ar: 'أساليب العمل', ready: true,
    lessons: [
      {
        id: 'M3L1', title: 'Departure procedures', min: 15,
        objectives: ['Apply the departure procedures of the manual', 'Explain the release from APP to TWR', 'State the conditions before transfer to ACC'],
        body: `
<h3>Departure procedures (4.3)</h3>
<ol><li>Simultaneous IFR departures are not authorized.</li><li>TWR issues the ATC clearance for all departures according to the LOA, and advises APP of the departure sequence with the clearance request.</li><li>Every departure is subject to <b>release from APP</b>. APP separates successive departures, taking aircraft performance into account.</li><li><b>Vertical separation shall be maintained between successive departures unless horizontal separation is proved.</b></li><li>TWR ensures wake turbulence separation before take-off.</li><li>APP passes any change to the CPL (requested level, aircraft type) to ACC as early as possible.</li><li>Transfer of control to ACC only when the aircraft is clear of conflicting traffic; transfer of communication only after transfer of control is completed.</li></ol>
<h3>In practice</h3>
<p>When TWR asks for a release, look at the strip board: who is ahead on the same SID, which arrivals are inbound on the radials the SID will cross, and which level is free. Release with a level that keeps vertical separation from the preceding departure, for example: "SVA1503, released, IKRAM 1C, climb 6000 ft". TWR passes the airborne time; APP passes it to ACC.</p>
${key(['No simultaneous IFR departures; every departure needs an APP release.', 'Vertical separation between successive departures unless horizontal separation is proved.', 'Transfer to ACC only clear of conflicts, after coordination (airborne time).'])}
${src('Source: APP Procedural Operating Manual v2.0, 4.3 and 6.1.2.')}`,
        ar: { title: 'إجراءات المغادرة', objectives: ['تطبيق إجراءات المغادرة في الدليل', 'شرح الإطلاق من APP إلى TWR', 'ذكر الشروط قبل التحويل إلى ACC'],
          body: `
<h3>إجراءات المغادرة (‏4.3)</h3>
<ol><li>لا يُسمح بمغادرتين IFR متزامنتين.</li><li>يصدر TWR تصريح المراقبة لكل المغادرات وفق اتفاقية LOA، ويُبلغ APP بتسلسل المغادرة مع طلب التصريح.</li><li>كل مغادرة تخضع <b>لإطلاق من APP</b>. ويفصل APP بين المغادرات المتتالية مع مراعاة أداء الطائرات.</li><li><b>يُحافظ على الفصل الرأسي بين المغادرات المتتالية ما لم يثبت الفصل الأفقي.</b></li><li>يتأكد TWR من فصل الاضطراب الخلفي قبل الإقلاع.</li><li>يُبلغ APP مركز ACC بأي تغيير في خطة الطيران الحالية (المستوى المطلوب، نوع الطائرة) في أقرب وقت.</li><li>نقل المسؤولية إلى ACC فقط عندما تكون الطائرة خالية من الحركة المتعارضة؛ ونقل الاتصال فقط بعد اكتمال نقل المسؤولية.</li></ol>
<h3>في التطبيق</h3>
<p>عندما يطلب TWR الإطلاق، انظر إلى لوحة الشرائط: من أمام الطائرة على نفس SID، وأي قادمين على الأشعة التي سيعبرها SID، وأي مستوى متاح. أطلق الطائرة بمستوى يحفظ الفصل الرأسي عن المغادرة السابقة، مثلاً: «<span class="en">SVA1503, released, IKRAM 1C, climb 6000 ft</span>». ويُبلغ TWR وقت الإقلاع، ويمرره APP إلى ACC.</p>
${keyA(['لا مغادرتين IFR متزامنتين؛ وكل مغادرة تحتاج إطلاقاً من APP.', 'فصل رأسي بين المغادرات المتتالية ما لم يثبت الفصل الأفقي.', 'التحويل إلى ACC فقط بلا تعارض وبعد التنسيق (وقت الإقلاع).'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏4.3 و6.1.2.')}` },
        bank: [
          { id: 'a', q: 'Between successive departures, the manual requires:', o: ['2 minutes always', 'Vertical separation unless horizontal separation is proved', 'Wake turbulence separation by APP', 'No separation inside the CTR'], a: 1, why: 'Manual 4.3.5.' },
          { id: 'b', q: 'Who ensures wake turbulence separation between departures before take-off?', o: ['APP', 'TWR', 'ACC', 'The pilot'], a: 1, why: 'Manual 4.3.6.' },
          { id: 'c', q: 'Who issues the ATC clearance to departures?', o: ['APP on 124.0', 'TWR, according to the LOA', 'ACC', 'Falcon APP'], a: 1, why: 'Manual 4.3.2.' },
          { id: 'd', q: 'Transfer of communication to ACC may be done:', o: ['Before transfer of control', 'Only after transfer of control is completed', 'At 4000 ft', 'Before take-off'], a: 1, why: 'Manual 4.3.8.' },
          { id: 'e', q: 'A departure requests a different final level after take-off. APP should:', o: ['Ignore it', 'Pass the CPL change to ACC as early as possible', 'Tell the pilot to ask ACC', 'Refuse'], a: 1, why: 'Manual 4.3.7.' },
          { id: 'f', q: 'Are simultaneous IFR departures from 34L and 34C allowed?', o: ['Yes', 'No', 'Only with radar', 'Only at night'], a: 1, why: 'Manual 4.3.1 and LOA 6.3.1.1.' },
        ],
      },
      {
        id: 'M3L2', title: 'Arrival procedures, sequencing and EAT', min: 15,
        objectives: ['Sequence arrivals by the ETA over SAX', 'Apply the landing rate and the expected approach time', 'Report FL160 vacated to ACC'],
        body: `
<h3>Arrival procedures (4.4)</h3>
<ol><li>Simultaneous IFR arrivals are not authorized.</li><li>The arrival sequence is determined by the <b>ETA over SAX</b>: normally the earliest ETA is first, the others follow in time order.</li><li>The <b>landing rate is 8 minutes</b>, the time to complete an approach from overhead SAX (outbound leg, procedure turn, final).</li><li>When an arrival released by ACC has vacated FL160, APP reports it to ACC so the next arrival can be cleared to FL160. With several arrivals released (separated vertically), APP reports when the highest one passes FL160 descending.</li></ol>
<h3>Expected approach time</h3>
<p>With a landing rate of 8 minutes, the n-th aircraft in the sequence can expect its approach 8 minutes after the one before. Example: SVA1033 starts the approach at 14; UAE815 expects 22; NAS112 expects 30. Pass the EAT as soon as delay is known ("expect approach clearance at 22"), or "no delay expected" (Ʌ on the strip). Revise the EATs when the sequence changes (missed approach, runway closure, emergency).</p>
<h3>The stack</h3>
<p>Aircraft wait in the SAX hold one above the other (1000 ft apart). When the lowest leaves SAX for the approach, descend the next one into the level just vacated — only after the previous one has reported leaving it.</p>
${key(['Sequence by ETA over SAX; landing rate 8 minutes.', 'Give an EAT (or "no delay") to every arrival; revise it when the sequence changes.', 'Report FL160 vacated to ACC; with several, when the highest passes FL160.'])}
${src('Source: APP Procedural Operating Manual v2.0, 4.4; ICAO Doc 4444.')}`,
        ar: { title: 'إجراءات القدوم والتسلسل وEAT', objectives: ['ترتيب القادمين حسب الوقت المقدّر فوق SAX', 'تطبيق معدل الهبوط والوقت المتوقع للاقتراب', 'إبلاغ ACC بإخلاء FL160'],
          body: `
<h3>إجراءات القدوم (‏4.4)</h3>
<ol><li>لا يُسمح بقدومين IFR متزامنين.</li><li>يتحدد تسلسل القدوم حسب <b>الوقت المقدّر فوق SAX</b>: عادةً الأبكر أولاً ثم البقية حسب الوقت.</li><li><b>معدل الهبوط 8 دقائق</b>، وهو زمن إكمال الاقتراب من فوق SAX (ضلع الخروج، الدوران الإجرائي، النهائي).</li><li>عندما تُخلي طائرة قادمة أطلقها ACC المستوى FL160، يُبلغ APP مركز ACC ليصرّح للقادمة التالية إلى FL160. وإذا أُطلقت عدة طائرات (مفصولة رأسياً) يُبلغ APP عندما تعبر أعلاها FL160 نازلة.</li></ol>
<h3>الوقت المتوقع للاقتراب EAT</h3>
<p>بمعدل هبوط 8 دقائق، تتوقع كل طائرة في التسلسل اقترابها بعد 8 دقائق من التي قبلها. مثال: SVA1033 يبدأ الاقتراب عند 14؛ وUAE815 يتوقع 22؛ وNAS112 يتوقع 30. أعطِ EAT بمجرد معرفة التأخير («<span class="en">expect approach clearance at 22</span>») أو «لا تأخير متوقع» (Ʌ على الشريط). وعدّل الأوقات عند تغير التسلسل (اقتراب فاشل، إغلاق مدرج، طوارئ).</p>
<h3>المكدّس</h3>
<p>تنتظر الطائرات في انتظار SAX واحدة فوق الأخرى (بفارق 1000 قدم). عندما تغادر السفلى SAX للاقتراب، أنزِل التالية إلى المستوى الذي أُخلي — فقط بعد أن تبلّغ السابقة بمغادرته.</p>
${keyA(['التسلسل حسب الوقت المقدّر فوق SAX؛ ومعدل الهبوط 8 دقائق.', 'أعطِ كل قادم EAT (أو «لا تأخير») وعدّله عند تغير التسلسل.', 'أبلغ ACC بإخلاء FL160؛ ومع عدة طائرات عندما تعبر أعلاها FL160.'])}
${src('المصدر: دليل تشغيل الاقتراب الإجرائي v2.0، ‏4.4؛ ووثيقة ICAO 4444.')}` },
        bank: [
          { id: 'a', q: 'The arrival sequence is determined by:', o: ['The order of the initial calls', 'The ETA over SAX', 'Aircraft type', 'The entry point'], a: 1, why: 'Manual 4.4.2.' },
          { id: 'b', q: 'What is the landing rate at OEEE in procedural approach?', o: ['4 minutes', '6 minutes', '8 minutes', '10 minutes'], a: 2, why: 'Manual 4.4.3.' },
          { id: 'c', q: 'SVA1033 starts the approach at 14. Two aircraft are holding behind it. What EAT do they get?', o: ['18 and 22', '22 and 30', '16 and 18', '30 and 38'], a: 1, why: 'Landing rate 8 minutes.' },
          { id: 'd', q: 'When does APP report to ACC that FL160 is vacated, with two arrivals released at FL160 and FL170?', o: ['When the lower one leaves FL160', 'When the highest one is passing FL160 descending', 'When both are in the hold', 'Never'], a: 1, why: 'Manual 4.4.5.' },
          { id: 'e', q: 'An aircraft in the stack may be descended into the level just vacated:', o: ['As soon as the approach clearance is issued', 'After the aircraft below has reported leaving that level', 'Only at its EAT', 'Never'], a: 1, why: 'Procedural control: the level must be vacated before it is reassigned.' },
          { id: 'f', q: 'On the strip, "Ʌ" in box H means:', o: ['Delay not determined', 'No delay expected', 'Climb', 'Cleared on course'], a: 1, why: 'Manual 5.3 shorthand.' },
        ],
      },
    ],
  },
];
