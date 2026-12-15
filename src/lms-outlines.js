// Outlines of programmes still in preparation (shown as "قيد الإعداد" until their lessons are written).
const mod = (id, title, ar, lessons, track) => ({
  id, title, ar, ready: false, ...(track ? { track } : {}),
  lessons: lessons.map(([t, a], i) => ({ id: `${id}L${i + 1}`, title: t, arTitle: a })),
});

export const OUTLINE_053 = [
  mod('M1', 'The approach control unit', 'وحدة مراقبة الاقتراب', [['Approach control service and the TMA', 'خدمة مراقبة الاقتراب ومنطقة المراقبة الطرفية'], ['Coordination with TWR and ACC', 'التنسيق مع البرج ومركز المراقبة'], ['Flight progress strips in approach', 'أشرطة تقدم الرحلات في الاقتراب']]),
  mod('M2', 'Departures', 'المغادرة', [['Departure clearances and SIDs', 'تصاريح المغادرة وإجراءات SID'], ['Separation between departures', 'الفصل بين الطائرات المغادرة'], ['Departure and arrival conflicts', 'تعارض المغادرة مع القدوم']]),
  mod('M3', 'Arrivals and holding', 'القدوم والانتظار', [['STARs and arrival clearances', 'إجراءات STAR وتصاريح القدوم'], ['Holding procedures', 'إجراءات الانتظار'], ['Expected approach time and sequencing', 'الوقت المتوقع للاقتراب وترتيب الطائرات']]),
  mod('M4', 'Instrument approach procedures', 'إجراءات الاقتراب الآلي', [['Approach segments', 'مقاطع الاقتراب'], ['ILS, VOR and RNP approaches', 'اقترابات ILS وVOR وRNP'], ['Missed approach', 'الاقتراب الفاشل']]),
  mod('M5', 'Procedural separation in the TMA', 'الفصل الإجرائي في TMA', [['Vertical separation and level allocation', 'الفصل الرأسي وتوزيع المستويات'], ['Longitudinal separation by time and DME', 'الفصل الطولي بالزمن وDME'], ['Lateral separation', 'الفصل الجانبي']]),
  mod('M6', 'Abnormal and emergency situations in approach', 'الحالات غير الاعتيادية والطوارئ في الاقتراب', [['Radio failure in approach', 'فقدان الاتصال في الاقتراب'], ['Aircraft emergencies', 'طوارئ الطائرات'], ['Weather and navaid failures', 'الطقس وتعطل مساعدات الملاحة']]),
];

export const OUTLINE_054 = [
  mod('M1', 'Surveillance systems and identification', 'أنظمة المراقبة وتحديد الهوية', [['PSR, SSR, Mode S and ADS-B', 'PSR وSSR وMode S وADS-B'], ['Identification methods', 'طرق تحديد الهوية'], ['Position information and termination of service', 'معلومات الموقع وإنهاء الخدمة']]),
  mod('M2', 'Vectoring and speed control', 'التوجيه والتحكم في السرعة', [['Radar vectoring', 'التوجيه الراداري'], ['Speed control', 'التحكم في السرعة'], ['Level assignment with surveillance', 'توزيع المستويات بالرادار']]),
  mod('M3', 'Surveillance separation', 'الفصل بالرادار', [['Horizontal surveillance separation', 'الفصل الأفقي بالرادار'], ['Wake turbulence spacing', 'مسافات الاضطراب الخلفي'], ['Transfer of control and coordination', 'نقل المسؤولية والتنسيق']]),
  mod('M4', 'Safety nets and ACAS', 'شبكات الأمان وACAS', [['STCA, MSAW and APW', 'STCA وMSAW وAPW'], ['ACAS resolution advisories', 'تنبيهات الحل في ACAS'], ['Degraded surveillance', 'تدهور أنظمة المراقبة']]),
  mod('M5A', 'Approach sequencing (APS)', 'ترتيب الاقتراب (APS)', [['Sequencing arrivals', 'ترتيب الطائرات القادمة'], ['Vectoring to final approach', 'التوجيه إلى الاقتراب النهائي'], ['Departures in the surveillance TMA', 'المغادرة في TMA بالرادار']], 'APS'),
  mod('M6A', 'Surveillance approach operations (APS)', 'عمليات الاقتراب بالرادار (APS)', [['Parallel runway operations', 'تشغيل المدارج المتوازية'], ['Missed approaches and go-arounds', 'الاقتراب الفاشل وإعادة المحاولة'], ['Emergencies in surveillance approach', 'الطوارئ في الاقتراب بالرادار']], 'APS'),
  mod('M5C', 'En-route sector management (ACS)', 'إدارة القطاع على الطريق (ACS)', [['Sector planning and flow', 'تخطيط القطاع والتدفق'], ['Climbing and descending traffic', 'الحركة الصاعدة والهابطة'], ['Transfer to adjacent units', 'التحويل إلى الوحدات المجاورة']], 'ACS'),
  mod('M6C', 'Area surveillance operations (ACS)', 'عمليات مراقبة المنطقة بالرادار (ACS)', [['RVSM operations', 'عمليات RVSM'], ['Weather avoidance and deviations', 'تجنب الطقس والانحراف'], ['Emergencies en route', 'الطوارئ على الطريق']], 'ACS'),
];

export const OUTLINE_055 = [
  mod('M1', 'The area control centre', 'مركز مراقبة المنطقة', [['Area control service and the FIR', 'خدمة مراقبة المنطقة وFIR'], ['ATS routes and letters of agreement', 'الطرق الجوية واتفاقيات التنسيق'], ['Flight progress strips', 'أشرطة تقدم الرحلات']]),
  mod('M2', 'Position reports and flight progress', 'تقارير الموقع وتقدم الرحلة', [['Position reports and estimates', 'تقارير الموقع والتقديرات'], ['Revisions and updating strips', 'التعديلات وتحديث الأشرطة'], ['Conflict detection without surveillance', 'اكتشاف التعارض بدون رادار']]),
  mod('M3', 'Vertical separation', 'الفصل الرأسي', [['Level allocation and RVSM', 'توزيع المستويات وRVSM'], ['Climb and descent through levels', 'الصعود والهبوط عبر المستويات'], ['Level restrictions and reports', 'قيود المستوى والتقارير']]),
  mod('M4', 'Longitudinal separation', 'الفصل الطولي', [['Time-based separation', 'الفصل بالزمن'], ['The Mach number technique', 'تقنية رقم ماخ'], ['DME and RNAV distance-based separation', 'الفصل بالمسافة DME وRNAV']]),
  mod('M5', 'Lateral separation', 'الفصل الجانبي', [['Lateral separation methods', 'طرق الفصل الجانبي'], ['Crossing and diverging routes', 'الطرق المتقاطعة والمتباعدة'], ['Using PBN for lateral separation', 'استخدام PBN للفصل الجانبي']]),
  mod('M6', 'Coordination and emergencies', 'التنسيق والطوارئ', [['Coordination and transfer of control', 'التنسيق ونقل المسؤولية'], ['Radio failure en route', 'فقدان الاتصال على الطريق'], ['Emergency descent and other emergencies', 'الهبوط الاضطراري وطوارئ أخرى']]),
];
