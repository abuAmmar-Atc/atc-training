// Shared reference data: aircraft for recognition, terms, and short daily lessons.
// Used by /aircraft/, /reference/ and the home page ("Today").
// Performance figures are approximate manufacturer values for teaching; they change with mass, temperature and variant.
(function () {
const A = (id, name, icao, wiki, wake, kind, ceil, lim, cruise, cues) => ({ id, name, icao, wiki, wake, kind, ceil, lim, cruise, cues });
window.ATC_AIRCRAFT = [
  A('a20n', 'Airbus A320neo', 'A20N', 'Airbus_A320neo_family', 'M', { ar: 'نفاثة ضيقة البدن، محركان تحت الجناحين', en: 'Narrow-body jet, two engines under the wings' }, 39800, 'MMO 0.82 · VMO 350 kt', 'M0.78',
    { ar: ['أطراف أجنحة عمودية كبيرة (sharklets)', 'محركات كبيرة القطر قريبة من الأرض', 'أنف مستدير ونافذة جانبية للقمرة بزاوية مقطوعة'], en: ['Large upright wingtips (sharklets)', 'Large-diameter engines close to the ground', 'Rounded nose; cockpit side window with a cut corner'] }),
  A('b738', 'Boeing 737-800', 'B738', 'Boeing_737_Next_Generation', 'M', { ar: 'نفاثة ضيقة البدن، محركان تحت الجناحين', en: 'Narrow-body jet, two engines under the wings' }, 41000, 'MMO 0.82 · VMO 340 kt', 'M0.78',
    { ar: ['أنف مدبب أكثر من A320', 'قاع المحرك مسطّح', 'أطراف أجنحة منحنية (blended winglets)'], en: ['More pointed nose than the A320', 'Flattened bottom of the engine nacelle', 'Curved blended winglets'] }),
  A('b38m', 'Boeing 737 MAX 8', 'B38M', 'Boeing_737_MAX', 'M', { ar: 'نفاثة ضيقة البدن، محركان تحت الجناحين', en: 'Narrow-body jet, two engines under the wings' }, 41000, 'MMO 0.82', 'M0.79',
    { ar: ['طرف جناح مشقوق إلى أعلى وأسفل', 'حافة خلفية مسننة لغطاء المحرك (chevrons)', 'مخروط ذيل أطول وأنحف من 737-800'], en: ['Split wingtip pointing up and down', 'Serrated (chevron) rear edge of the engine nacelle', 'Longer, slimmer tail cone than the 737-800'] }),
  A('a333', 'Airbus A330-300', 'A333', 'Airbus_A330', 'H', { ar: 'نفاثة عريضة البدن، محركان', en: 'Wide-body jet, two engines' }, 41100, 'MMO 0.86 · VMO 330 kt', 'M0.82',
    { ar: ['عريضة البدن بمحركين فقط', 'أطراف أجنحة صغيرة مائلة', 'شكل قمرة Airbus المعتاد'], en: ['Wide body with only two engines', 'Small angled winglets', 'Typical Airbus cockpit shape'] }),
  A('a359', 'Airbus A350-900', 'A359', 'Airbus_A350', 'H', { ar: 'نفاثة عريضة البدن، محركان', en: 'Wide-body jet, two engines' }, 43100, 'MMO 0.89', 'M0.85',
    { ar: ['إطار أسود حول نوافذ القمرة ("قناع")', 'أطراف أجنحة منحنية إلى أعلى بانسيابية', 'محركات ضخمة'], en: ['Black frame around the cockpit windows ("mask")', 'Wingtips curving smoothly upwards', 'Very large engines'] }),
  A('a388', 'Airbus A380-800', 'A388', 'Airbus_A380', 'J', { ar: 'نفاثة بطابقين، أربعة محركات', en: 'Double-deck jet, four engines' }, 43000, 'MMO 0.89', 'M0.85',
    { ar: ['طابقان من النوافذ على طول الجسم', 'أربعة محركات', 'فئة الاضطراب الخاصة J (Super)'], en: ['Two full rows of windows along the fuselage', 'Four engines', 'Its own wake category J (Super)'] }),
  A('b77w', 'Boeing 777-300ER', 'B77W', 'Boeing_777', 'H', { ar: 'نفاثة عريضة البدن، محركان', en: 'Wide-body jet, two engines' }, 43100, 'MMO 0.89', 'M0.84',
    { ar: ['ست عجلات في كل عجلة رئيسية', 'ذيل ينتهي بشكل نصل مسطّح', 'محركات ضخمة جداً وأطراف أجنحة مائلة للخلف'], en: ['Six wheels on each main landing gear', 'Tail ending in a flat blade shape', 'Huge engines and raked wingtips'] }),
  A('b789', 'Boeing 787-9', 'B789', 'Boeing_787_Dreamliner', 'H', { ar: 'نفاثة عريضة البدن، محركان', en: 'Wide-body jet, two engines' }, 43000, 'MMO 0.90', 'M0.85',
    { ar: ['أجنحة طويلة تنثني إلى أعلى في الطيران', 'حافة مسننة لأغطية المحركات', 'أنف أملس بأربع نوافذ للقمرة'], en: ['Long wings that flex upwards in flight', 'Serrated edges on the engine nacelles', 'Smooth nose with four cockpit windows'] }),
  A('b748', 'Boeing 747-8', 'B748', 'Boeing_747-8', 'H', { ar: 'نفاثة عريضة البدن، أربعة محركات', en: 'Wide-body jet, four engines' }, 43100, 'MMO 0.90', 'M0.85',
    { ar: ['حدبة الطابق العلوي في المقدمة', 'أربعة محركات', 'كثيرة الاستخدام في الشحن'], en: ['Upper-deck hump at the front', 'Four engines', 'Common as a freighter'] }),
  A('e190', 'Embraer E190', 'E190', 'Embraer_E-Jet_family', 'M', { ar: 'نفاثة إقليمية، محركان تحت الجناحين', en: 'Regional jet, two engines under the wings' }, 41000, 'MMO 0.82', 'M0.78',
    { ar: ['أصغر من A320 وB737', 'أنف قصير ومستدير', 'باب أمامي ونوافذ قريبة من القمرة'], en: ['Smaller than the A320 and B737', 'Short, rounded nose', 'Front door and windows close to the cockpit'] }),
  A('at76', 'ATR 72-600', 'AT76', 'ATR_72', 'M', { ar: 'مروحية توربينية، جناح علوي', en: 'Turboprop, high wing' }, 25000, 'VMO 250 kt', '≈ 275 kt TAS',
    { ar: ['جناح فوق الجسم ومروحتان', 'ذيل على شكل T', 'عجلات رئيسية في حجرات على جانبي الجسم'], en: ['Wing above the fuselage, two propellers', 'T-tail', 'Main wheels in fairings on the sides of the fuselage'] }),
  A('glf6', 'Gulfstream G650', 'GLF6', 'Gulfstream_G650', 'M', { ar: 'نفاثة رجال أعمال، محركان في الخلف', en: 'Business jet, two rear-mounted engines' }, 51000, 'MMO 0.925', 'M0.85–0.90',
    { ar: ['محركان على جانبي الذيل', 'ذيل على شكل T', 'نوافذ بيضاوية كبيرة'], en: ['Two engines on the sides of the rear fuselage', 'T-tail', 'Large oval windows'] }),
  A('c30j', 'Lockheed Martin C-130J', 'C30J', 'Lockheed_Martin_C-130J_Super_Hercules', 'M', { ar: 'نقل عسكري، أربع مراوح، جناح علوي', en: 'Military transport, four propellers, high wing' }, 28000, '', '≈ 320 kt TAS',
    { ar: ['جناح علوي بأربعة محركات مروحية', 'ذيل مرتفع مع باب شحن خلفي', 'مراوح بست شفرات'], en: ['High wing with four turboprops', 'Upswept tail with rear cargo ramp', 'Six-blade propellers'] }),
  A('a139', 'Leonardo AW139', 'A139', 'AgustaWestland_AW139', 'L', { ar: 'مروحية (هليكوبتر) بمحركين', en: 'Twin-engine helicopter' }, 20000, '', '≈ 165 kt',
    { ar: ['خمس شفرات للمروحة الرئيسية', 'عجلات قابلة للطي', 'تُستخدم في الإسعاف الجوي والبحث والإنقاذ'], en: ['Five-blade main rotor', 'Retractable wheels', 'Used for air ambulance and search and rescue'] }),
];

window.ATC_TERMS = [
  ['Air traffic control clearance', 'تصريح المراقبة الجوية', 'إذن من وحدة المراقبة للطائرة بأن تتصرف وفق شروط تحددها الوحدة.', 'Permission from an ATC unit for an aircraft to proceed under the conditions the unit states.', 'Doc 4444'],
  ['Separation minimum', 'الحد الأدنى للفصل', 'أقل مسافة أو ارتفاع أو زمن مسموح بين طائرتين وفق الطريقة المستخدمة.', 'The least distance, height or time allowed between two aircraft for the method in use.', 'Doc 4444'],
  ['Loss of separation', 'فقدان الفصل', 'وقوع المسافة بين طائرتين تحت الحد الأدنى المطبّق.', 'Two aircraft come closer than the applicable minimum.', 'Doc 4444'],
  ['AIRPROX', 'اقتراب خطِر', 'الرمز المستخدم في بلاغ واقعة حركة جوية حين يرى الطيار أو المراقب أن سلامة الطائرات تعرّضت للخطر بسبب تقاربها.', 'The code word in an air traffic incident report when a pilot or controller considers aircraft safety was compromised by proximity.', 'Doc 4444'],
  ['Runway incursion', 'التوغّل في المدرج', 'وجود غير صحيح لطائرة أو مركبة أو شخص في المنطقة المحمية المخصصة للهبوط والإقلاع.', 'The incorrect presence of an aircraft, vehicle or person on the protected area for landing and take-off.', 'Doc 4444, Doc 9870'],
  ['Read-back', 'تكرار التعليمات', 'إعادة الطيار عناصر التصريح أو التعليمات للتأكد من فهمها، ومسؤولية المراقب الاستماع وتصحيح الخطأ.', 'The pilot repeats the elements of a clearance or instruction; the controller listens and corrects any error.', 'Annex 11, Doc 4444'],
  ['Runway-holding position', 'موقع الانتظار قبل المدرج', 'موقع محدد لحماية المدرج تتوقف عنده الطائرات والمركبات ما لم يُصرَّح لها.', 'A designated position protecting the runway where aircraft and vehicles stop unless cleared.', 'Annex 14, Doc 4444'],
  ['Controlled airspace', 'المجال الجوي المراقب', 'مجال جوي محدد تُقدَّم فيه خدمة المراقبة الجوية وفق تصنيفه.', 'Defined airspace where air traffic control service is provided according to its classification.', 'Annex 11'],
  ['Airspace classes A–G', 'فئات المجال الجوي A إلى G', 'تحدد نوع الرحلات المسموح بها والخدمة المقدمة ومتطلبات الفصل في كل فئة.', 'Each class sets the flights allowed, the service provided and the separation applied.', 'Annex 11'],
  ['Flight information region (FIR)', 'إقليم معلومات الطيران', 'مجال جوي محدد تُقدَّم فيه خدمة معلومات الطيران وخدمة التنبيه.', 'Defined airspace where flight information and alerting services are provided.', 'Annex 11'],
  ['Control zone (CTR)', 'منطقة المراقبة', 'مجال جوي مراقب يمتد من سطح الأرض إلى حد علوي محدد حول المطار.', 'Controlled airspace from the surface to a specified upper limit around an aerodrome.', 'Annex 11'],
  ['Terminal control area (TMA)', 'منطقة المراقبة الطرفية', 'منطقة مراقبة عند ملتقى مسارات خدمات الحركة الجوية قرب مطار أو أكثر.', 'A control area where ATS routes meet near one or more major aerodromes.', 'Annex 11'],
  ['Transition altitude / level', 'ارتفاع / مستوى الانتقال', 'الحد الذي تتغير عنده طريقة ضبط مقياس الارتفاع بين QNH والضغط المعياري.', 'Where altimeter setting changes between QNH and standard pressure.', 'Doc 8168, Doc 4444'],
  ['Expected approach time (EAT)', 'الوقت المتوقع للاقتراب', 'الوقت الذي يتوقع فيه المراقب أن تغادر الطائرة المتأخرة نقطة الانتظار لتبدأ الاقتراب.', 'When ATC expects a delayed aircraft to leave the holding fix to start its approach.', 'Doc 4444'],
  ['Vectoring', 'التوجيه بالمسار', 'إعطاء الطائرة اتجاهات محددة بناءً على نظام المراقبة.', 'Providing an aircraft with specific headings based on the ATS surveillance system.', 'Doc 4444'],
  ['Traffic information', 'معلومات الحركة', 'معلومات من المراقب لتنبيه الطيار إلى حركة قريبة قد تكون في مساره.', 'Information from ATC alerting a pilot to nearby traffic that may be in conflict.', 'Doc 4444'],
  ['Essential traffic', 'الحركة الأساسية', 'حركة مراقبة لا يتوفر بينها وبين الطائرة الفصل المطلوب، فتُبلَّغ بها.', 'Controlled traffic not separated from the aircraft by the required minimum, so it is passed on.', 'Doc 4444'],
  ['Wake turbulence category', 'فئة الاضطراب الناتج عن الأعقاب', 'تصنيف الطائرات حسب ما تولده من اضطراب، لتطبيق حدود الفصل المناسبة.', 'Aircraft grouped by the wake they generate, to apply the right separation.', 'Doc 4444'],
  ['ACAS resolution advisory (RA)', 'إرشاد الحل من نظام تجنب التصادم', 'أمر رأسي من نظام تجنب التصادم المحمول يتبعه الطيار، ويُبلغ المراقب به.', 'A vertical manoeuvre advice from the airborne collision avoidance system that the pilot follows and reports to ATC.', 'Doc 4444, Doc 8168'],
  ['STCA / MSAW / APW', 'إنذارات السلامة الأرضية', 'تنبيهات النظام للمراقب: تعارض قصير المدى، وارتفاع أدنى من الآمن، واقتراب من منطقة محظورة.', 'System alerts to the controller: short-term conflict, minimum safe altitude, area proximity.', 'Doc 4444'],
  ['RVSM', 'تقليل الفصل الرأسي الأدنى', 'تطبيق فصل رأسي 1,000 قدم بين FL290 وFL410 للطائرات المعتمدة.', '1,000 ft vertical separation between FL290 and FL410 for approved aircraft.', 'Annex 2, Doc 4444'],
  ['Performance-based navigation (PBN)', 'الملاحة المبنية على الأداء', 'ملاحة تحددها متطلبات الأداء (RNAV وRNP) بدل الاعتماد على محطات أرضية بعينها.', 'Navigation set by performance requirements (RNAV, RNP) rather than specific ground aids.', 'Doc 9613'],
  ['Air traffic flow management (ATFM)', 'إدارة تدفق الحركة الجوية', 'موازنة الطلب مع سعة المجال الجوي والمطارات لتجنب الازدحام.', 'Balancing demand with airspace and aerodrome capacity to avoid congestion.', 'Annex 11, Doc 9971'],
  ['Alerting service', 'خدمة التنبيه', 'إبلاغ الجهات المختصة بالطائرات المحتاجة للبحث والإنقاذ ومساندتها، بمراحلها الثلاث.', 'Notifying and assisting the organisations concerned with aircraft needing search and rescue, in three phases.', 'Annex 11, Annex 12'],
  ['Hand-off / transfer of control', 'نقل المراقبة', 'نقل مسؤولية المراقبة على الطائرة من وحدة أو قطاع إلى آخر بعد التنسيق.', 'Passing control responsibility for an aircraft from one unit or sector to another after coordination.', 'Doc 4444'],
];

// short daily lessons: one a day on the home page
const T = (ar, en, bar, ben, link) => ({ ar, en, bar, ben, link });
window.ATC_TIPS = [
  T('0.01 ماخ ≈ 6 عقد', '0.01 Mach ≈ 6 kt', 'في المستويات العليا يُعطى تعديل السرعة بخطوات 0.01 ماخ، وكل خطوة تساوي تقريباً 6 عقد.', 'At high levels speed is adjusted in steps of 0.01 Mach; each step is about 6 kt.', '/aircraft/#speed'),
  T('60 عقدة = ميل بحري كل دقيقة', '60 kt = 1 NM a minute', 'فرق سرعة 60 عقدة يفتح أو يغلق ميلاً بحرياً كل دقيقة، و30 عقدة ميلاً كل دقيقتين، و6 عقد ميلاً كل 10 دقائق.', 'A 60 kt difference opens or closes 1 NM a minute; 30 kt gives 1 NM in 2 minutes; 6 kt gives 1 NM in 10 minutes.', '/aircraft/#speed'),
  T('لا تحكم بالسرعة في الانتظار', 'No speed control in the hold', 'لا يُطبَّق التحكم بالسرعة على طائرة في نمط الانتظار (holding).', 'Speed control is not applied to aircraft in a holding pattern.', '/aircraft/#speed'),
  T('آخر 4 أميال بحرية للطيار', 'The last 4 NM belong to the pilot', 'لا يُطبَّق التحكم بالسرعة بعد أن تتجاوز الطائرة 4 أميال بحرية من بداية المدرج على الاقتراب النهائي.', 'No speed control after the aircraft passes 4 NM from the threshold on final approach.', '/aircraft/#speed'),
  T('تعديلات صغيرة على الاقتراب', 'Small changes on approach', 'على الاقتراب الوسيط والنهائي تُستخدم تعديلات صغيرة فقط لا تزيد على 20 عقدة.', 'On intermediate and final approach use only small adjustments of not more than 20 kt.', '/aircraft/#speed'),
  T('أقل من 250 عقدة؟ نسّق مع الطيار', 'Below 250 kt? Ask the crew', 'تخفيض سرعة الطائرة النفاثة إلى أقل من 250 عقدة IAS يكون بالتنسيق مع الطاقم.', 'Reducing a turbojet below 250 kt IAS is done in coordination with the crew.', '/aircraft/#speed'),
  T('ماخ فوق FL250، عقد تحته', 'Mach above FL250, knots below', 'عند FL250 وما فوق يُعطى التعديل بمضاعفات 0.01 ماخ، وتحته بمضاعفات 10 عقد IAS.', 'At and above FL250 adjust in multiples of 0.01 Mach; below it in multiples of 10 kt IAS.', '/aircraft/#speed'),
  T('نفس IAS، سرعة أرضية مختلفة', 'Same IAS, different ground speed', 'طائرتان بنفس السرعة المؤشرة على مستويين مختلفين: الأعلى أسرع حقيقياً (نحو 2% لكل 1000 قدم). جرّب الحاسبة.', 'Two aircraft at the same IAS on different levels: the higher one is faster in true airspeed (about 2% per 1,000 ft). Try the calculator.', '/aircraft/#calc'),
  T('ألغِ القيد عندما لا تحتاجه', 'Cancel the restriction when done', 'أبلغ الطائرة عندما لا يعود قيد السرعة ضرورياً، وتجنّب تغيير السرعة مرات متكررة.', 'Tell the aircraft when the speed restriction is no longer needed, and avoid frequent changes.', '/aircraft/#speed'),
  T('لا تطلب الأمرين معاً', 'Not both at once', 'تجنّب طلب تخفيض السرعة مع معدل هبوط عالٍ معاً، إلا إذا أكّد الطاقم أن ذلك ممكن.', 'Avoid asking for a speed reduction together with a high rate of descent unless the crew confirms it is possible.', '/aircraft/#speed'),
  T('السرعة تحتاج دقائق', 'Speed takes minutes', 'لا يظهر أثر تعديل السرعة فوراً؛ الطائرة تحتاج دقائق بسبب القصور الذاتي. خطّط مبكراً.', 'A speed change does not work at once; the aircraft needs minutes because of inertia. Plan early.', '/aircraft/#speed'),
  T('فئات الاضطراب الناتج عن الأعقاب', 'Wake turbulence categories', 'L حتى 7,000 كغ، وM بين 7,000 و136,000 كغ، وH من 136,000 كغ فأكثر، وJ لطائرة A380.', 'L up to 7,000 kg, M between 7,000 and 136,000 kg, H 136,000 kg or more, and J for the A380.', '/aircraft/'),
  T('عدّ المحركات أولاً', 'Count the engines first', 'للتعرف على الطائرة: عدد المحركات ومكانها، ثم الجناح علوي أم منخفض، ثم شكل الذيل وأطراف الأجنحة.', 'To recognise an aircraft: number and position of engines, then high or low wing, then the tail and the wingtips.', '/aircraft/#quiz'),
  T('Airbus أم Boeing؟', 'Airbus or Boeing?', 'نافذة القمرة الجانبية في Airbus بزاوية مقطوعة، وأنف A320 أكثر استدارة من أنف 737.', 'Airbus cockpit side windows have a cut corner, and the A320 nose is rounder than the 737 nose.', '/aircraft/#quiz'),
  T('«hold short» صريحة', 'Make "hold short" explicit', 'معلومة الترتيب مثل «number one» قد تُفهم إذناً بدخول المدرج. اجعل تعليمة الانتظار صريحة وتحقّق من التكرار.', 'Sequence information such as "number one" can be heard as permission to enter the runway. Make the hold instruction explicit and check the read-back.', '/reference/#incidents'),
  T('الطيار يتبع RA', 'The pilot follows the RA', 'عند إرشاد الحل من نظام تجنب التصادم يتبعه الطيار حتى لو خالف المراقب، ولا تُعطى تعليمات مخالفة بعد العلم به.', 'Pilots follow an ACAS RA even against ATC, and controllers do not give contrary instructions once informed.', '/reference/#incidents'),
  T('فقدان Mode C إنذار', 'Lost Mode C is a warning', 'اختفاء بيانات الارتفاع من الرادار أو انقطاع الاتصال يستوجب إجراءً فورياً، لا انتظاراً.', 'Losing altitude data or radio contact needs action at once, not waiting.', '/reference/#incidents'),
  T('250 عقدة تحت 10,000 قدم', '250 kt below 10,000 ft', 'في فئات المجال الجوي D وE وF وG تُحدَّد السرعة للرحلات IFR بـ 250 عقدة IAS تحت 10,000 قدم (Annex 11).', 'In airspace classes D, E, F and G, IFR flights are limited to 250 kt IAS below 10,000 ft (Annex 11).', '/reference/#core'),
  T('فئات الاقتراب A إلى E', 'Approach categories A to E', 'تحدد فئة الاقتراب سرعات الاقتراب والمناطق المحمية والحدود الدنيا، وتُبنى على Vat.', 'The approach category sets approach speeds, protected areas and minima, based on Vat.', '/aircraft/'),
  T('السرعة في الاضطراب', 'Speed in turbulence', 'زيادة سرعة طائرة في منطقة اضطراب تكون بالتنسيق مع الطاقم.', 'Increasing the speed of an aircraft in turbulence is coordinated with the crew.', '/aircraft/#speed'),
  T('«UNABLE» جواب مقبول', '"UNABLE" is a valid answer', 'على الطاقم إبلاغ المراقب إذا لم يستطع تنفيذ تعليمة السرعة؛ جهّز البديل.', 'The crew tells ATC when it cannot comply with a speed instruction; have a plan B ready.', '/aircraft/#speed'),
];
// the same item for everyone on the same day (Riyadh date)
window.ATC_DAY = () => { const d = new Date(Date.now() + 3 * 3600e3); return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 864e5); };
window.ATC_PICK = (arr, salt) => arr[(window.ATC_DAY() + (salt || 0)) % arr.length];
})();
