// Public home page: open to every visitor, in Arabic and English (one button switches; the choice is kept for the whole site).
// Aviation and ATC information, statistics, live traffic, news and events, the programmes, free sample lessons, rating and contact.
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FR24 = 'https://www.flightradar24.com/24.20,44.50/6';
  window.fr24Geo = window.fr24Geo || fetch('/api/geo').then((r) => r.json()).then((g) => `https://www.flightradar24.com/${g.lat.toFixed(2)},${g.lon.toFixed(2)}/6`).catch(() => FR24);
  new MutationObserver(() => window.fr24Geo.then((u) => document.querySelectorAll('a[href*="flightradar24.com"]').forEach((a) => { if (a.href !== u) a.href = u; }))).observe(document.documentElement, { childList: true, subtree: true });
  const CONTACT = 'info@atc-training.science';
  const getLang = () => { try { return localStorage.getItem('b051-lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } };
  const setLang = (l) => { try { localStorage.setItem('b051-lang', l); } catch {} };

  const T = {
    ar: {
      dir: 'rtl', other: 'English', brand: 'منصة تدريب المراقبة الجوية',
      nav: [['about', 'عن المراقبة الجوية'], ['numbers', 'بالأرقام'], ['news', 'الأخبار والفعاليات'], ['research', 'أبحاث وتقارير'], ['learn', 'تعلّم معنا'], ['samples', 'دروس نموذجية'], ['contact', 'راسلنا'], ['share', 'شارك']],
      login: 'دخول', register: 'سجّل الآن', mine: 'صفحاتي',
      pill: 'تدريب بمعايير ICAO · عربي وإنجليزي', h1: 'كل رحلة آمنة تبدأ بمراقبٍ مُدرَّب',
      lead: 'دروس نظرية لكل تخصص، ومحاكيات للبرج والاقتراب والمنطقة مع طيار آلي وتقييم فوري، في مكان واحد.', learnBtn: 'تعلّم معنا', regBtn: 'سجّل هنا',
      numT: 'الطيران بالأرقام', numS: 'أرقام رسمية من مصادرها، وخلف كل رقم منها مراقبون جويون.', srcLink: 'المصدر',
      band: '<span><b>20</b> برج مراقبة</span><span><b>2</b> مركزان إقليميان بـ <b>15</b> قطاعاً</span><span><b>10</b> مراكز اقتراب</span><span><b>+1,200</b> جهاز ملاحة</span><small>منظومة الملاحة الجوية في المملكة · الهيئة العامة للطيران المدني</small>',
      aboutT: 'ماذا يفعل المراقب الجوي؟', aboutS: 'يمنع التصادم بين الطائرات، وينظّم الحركة لتكون سريعة ومنتظمة، ويعطي الطيارين المعلومات التي يحتاجونها، ويطلق الإنذار عند الطوارئ.',
      units: [['TWR · البرج', 'من البوابة حتى الإقلاع', 'يدير التدرج والمدارج والهبوط والإقلاع، ويرى الطائرات بعينه.'], ['APP · الاقتراب', 'ترتيب القادمين والمغادرين', 'يرتب الطائرات حول المطار حتى النهائي، بالرادار أو بالإجراءات.'], ['ACC · المنطقة', 'على الطريق بين المطارات', 'يفصل الطائرات على الممرات الجوية في المستويات العالية.']],
      liveT: '✈ تابع الحركة الجوية اللحظية', liveS: 'شاهد الطائرات الآن في أجواء بلدك على موقع Flightradar24، في نافذة جديدة ودون تحميل أي برنامج.', liveBtn: 'افتح Flightradar24 ↗',
      newsK: 'آخر المستجدات', newsT: 'الأخبار والفعاليات', newsH: 'أخبار الطيران', evH: 'الفعاليات القادمة', noNews: 'لا توجد أخبار منشورة حالياً.', noEv: 'لا توجد فعاليات قادمة حالياً.',
      source: 'المصدر', readSrc: 'اقرأ الخبر في موقع المصدر', read: 'اقرأ الخبر', details: 'التفاصيل',
      learnK: 'تعلّم معنا', learnT: 'من الأساسيات إلى التأهيل', learnS: 'كل برنامج: دروس بالعربية والإنجليزية، واختبار بعد كل درس، ومحاكي عملي للتخصص.',
      mods: (m, l) => `${m} وحدات · ${l} درساً`,
      prog: { '051': 'الدروس التأسيسية', '052': 'مراقبة المطار TWR', '053': 'الاقتراب الإجرائي APP', '054': 'الرادار APS / ACS', '055': 'المنطقة الإجرائية ACP', '325': 'مدرب التدريب OJTI' },
      pract: { '052': 'محاكي البرج', '053': 'محاكي الاقتراب الإجرائي', '054': 'محاكيا الاقتراب والمنطقة', '055': 'محاكي المنطقة الإجرائية', '325': 'رادار الفصل التدريبي' },
      samT: 'عيّنة من الدروس', samS: 'اقرأ هذه الدروس مجاناً دون تسجيل. باقي الدروس والاختبارات بعد التسجيل.', min: 'دقيقة', readFree: 'اقرأ الدرس مجاناً ←',
      ctaT: 'سجّل هنا وابدأ التدريب', ctaS: 'التسجيل بالبريد الإلكتروني. تصلك رسالة تأكيد، وبعد تفعيل حسابك تُفتح لك الدروس. ومن لديه رمز دورة من مدربه يكتبه عند التسجيل.',
      steps: ['أنشئ حسابك بالبريد', 'افتح رسالة التأكيد', 'فعّل الحساب', 'ابدأ الدروس'],
      privT: 'حماية بياناتك الشخصية', priv: ['نجمع الاسم والبريد فقط', 'كلمة المرور مشفّرة ولا يراها أحد', 'لا نشارك بياناتك مع أي جهة خارجية', 'نتائجك يراها مدربك فقط', 'تستطيع طلب حذف حسابك في أي وقت عبر «راسلنا»'],
      rateK: 'قيّمنا', rateT: 'ما رأيك في المنصة؟', rateOf: (n) => `من ${n} تقييم`, rateFirst: 'كن أول من يقيّم المنصة.', stars: 'عدد النجوم', starN: (n) => `${n} نجوم`,
      rateNote: 'ملاحظتك أو اقتراحك (اختياري)', rateBtn: 'أرسل التقييم', rateOk: 'شكراً لك، وصل تقييمك.',
      conK: 'راسلنا', conT: 'تواصل معنا', conS: 'لأي سؤال أو اقتراح أو طلب حذف حساب. نرد على بريدك، أو راسلنا مباشرة على',
      fName: 'الاسم', fEmail: 'البريد الإلكتروني', fSubj: 'الموضوع (اختياري)', fMsg: 'رسالتك', conBtn: 'أرسل الرسالة', conOk: 'وصلت رسالتك، وسنرد على بريدك قريباً.',
      notice: 'لا نمنح شهادة فنية أو إجازة مهنية، وإنما نساعد في التدريب والتعلّم ونشر المعلومات وزيادة الوعي.',
      outline: 'الوحدات ومتطلبات الإنهاء ←', resK: 'للمراقبين الجويين', resT: 'أبحاث وتقارير', resS: 'دراسات وتقارير في إدارة الحركة الجوية وسلامتها، محلياً وعالمياً: ملخص وأبرز النقاط بالعربية، مع رابط المصدر الأصلي.', noRes: 'لا توجد مواد منشورة حالياً.', readRes: 'اقرأ الملخص والنقاط ←',
      privacy: 'سياسة الخصوصية', prevN: 'الخبر السابق', nextN: 'الخبر التالي', newsN: (i) => `الخبر ${i}`, pause: '❚❚ إيقاف', play: '▶ تشغيل', shareK: 'انشر الفائدة', shareT: 'شارك المنصة', shareS: 'أرسل رابط المنصة لزملائك ومن يهتم بالطيران والمراقبة الجوية.', shareMore: 'مشاركة…', qrT: 'رمز QR للمنصة', qrS: 'امسحه بكاميرا الجوال لفتح المنصة، أو نزّله لطباعته في عرض أو منشور.', qrDl: 'تنزيل رمز QR', copy: 'نسخ الرابط', copied: 'نُسخ الرابط ✓', mail: 'البريد',
      shareText: 'منصة تدريب المراقبة الجوية: دروس بمعايير ICAO بالعربية والإنجليزية، ودروس نموذجية مجانية.',
      foot: 'منصة تدريب المراقبة الجوية · مشروع تعليمي شخصي، غير تابع لأي جهة رسمية. الأرقام منقولة من مصادرها المذكورة.', sections: 'الأقسام', radar: 'شاشة رادار توضيحية',
      date: 'ar-SA-u-ca-gregory-nu-latn',
    },
    en: {
      dir: 'ltr', other: 'عربي', brand: 'ATC Training Platform',
      nav: [['about', 'About ATC'], ['numbers', 'In numbers'], ['news', 'News & events'], ['research', 'Research & reports'], ['learn', 'Learn with us'], ['samples', 'Sample lessons'], ['contact', 'Contact'], ['share', 'Share']],
      login: 'Sign in', register: 'Register', mine: 'My pages',
      pill: 'ICAO-based training · Arabic and English', h1: 'Every safe flight starts with a trained controller',
      lead: 'Theory lessons for every specialisation, and tower, approach and area simulators with an automatic pilot and instant assessment, in one place.', learnBtn: 'Learn with us', regBtn: 'Register here',
      numT: 'Aviation in numbers', numS: 'Official figures from their sources, and behind each of them are air traffic controllers.', srcLink: 'Source',
      band: '<span><b>20</b> control towers</span><span><b>2</b> area control centres with <b>15</b> sectors</span><span><b>10</b> approach units</span><span><b>1,200+</b> navigation aids</span><small>Air navigation system of Saudi Arabia · GACA</small>',
      aboutT: 'What does an air traffic controller do?', aboutS: 'Prevents collisions between aircraft, keeps traffic moving quickly and in order, gives pilots the information they need, and raises the alarm in an emergency.',
      units: [['TWR · Tower', 'From the gate to take-off', 'Runs taxiing, the runways, landings and take-offs, seeing the aircraft directly.'], ['APP · Approach', 'Sequencing arrivals and departures', 'Orders the aircraft around the airport down to final, by surveillance or by procedures.'], ['ACC · Area', 'En route between airports', 'Separates aircraft on the airways at the higher levels.']],
      liveT: '✈ Follow live air traffic', liveS: 'See the aircraft over your country right now on Flightradar24, in a new tab, with nothing to install.', liveBtn: 'Open Flightradar24 ↗',
      newsK: 'Latest', newsT: 'News & events', newsH: 'Aviation news', evH: 'Upcoming events', noNews: 'No news published at the moment.', noEv: 'No upcoming events at the moment.',
      source: 'Source', readSrc: 'Read on the source website', read: 'Read the news', details: 'Details',
      learnK: 'Learn with us', learnT: 'From the basics to qualification', learnS: 'Every programme: lessons in Arabic and English, a quiz after each lesson, and a practical simulator.',
      mods: (m, l) => `${m} modules · ${l} lessons`,
      prog: { '051': 'Foundation lessons', '052': 'Aerodrome Control TWR', '053': 'Approach Procedural APP', '054': 'Surveillance APS / ACS', '055': 'Area Procedural ACP', '325': 'On-the-Job Training Instructor OJTI' },
      pract: { '052': 'tower simulator', '053': 'procedural approach simulator', '054': 'approach and area simulators', '055': 'procedural area simulator', '325': 'classroom radar' },
      samT: 'Sample lessons', samS: 'Read these lessons free, without registering. The other lessons and the quizzes open after registration.', min: 'min', readFree: 'Read the lesson free →',
      ctaT: 'Register and start training', ctaS: 'Register with your e-mail. You receive a confirmation message, and the lessons open once your account is activated. If your instructor gave you a course code, enter it when registering.',
      steps: ['Create your account', 'Open the confirmation e-mail', 'Activate the account', 'Start the lessons'],
      privT: 'Protecting your personal data', priv: ['We keep only your name and e-mail', 'Your password is encrypted and seen by no one', 'Your data is never shared with anyone', 'Only your instructor sees your results', 'You can ask for your account to be deleted at any time through “Contact”'],
      rateK: 'Rate us', rateT: 'What do you think of the platform?', rateOf: (n) => `from ${n} rating${n === 1 ? '' : 's'}`, rateFirst: 'Be the first to rate the platform.', stars: 'Number of stars', starN: (n) => `${n} stars`,
      rateNote: 'Your comment or suggestion (optional)', rateBtn: 'Send rating', rateOk: 'Thank you, your rating was received.',
      conK: 'Contact', conT: 'Get in touch', conS: 'For any question, suggestion or account deletion. We reply to your e-mail, or write to us directly at',
      fName: 'Name', fEmail: 'E-mail', fSubj: 'Subject (optional)', fMsg: 'Your message', conBtn: 'Send message', conOk: 'Your message was received; we will reply to your e-mail soon.',
      notice: 'We do not grant a technical certificate or professional licence; we help with training and learning, sharing information and raising awareness.',
      outline: 'Modules and completion requirements →', resK: 'For air traffic controllers', resT: 'Research and reports', resS: 'Studies and reports on air traffic management and safety, local and global: a summary and key points, with a link to the original source.', noRes: 'Nothing published at the moment.', readRes: 'Read the summary and key points →',
      privacy: 'Privacy policy', prevN: 'Previous item', nextN: 'Next item', newsN: (i) => `News item ${i}`, pause: '❚❚ Pause', play: '▶ Play', shareK: 'Spread the word', shareT: 'Share the platform', shareS: 'Send the platform link to colleagues and anyone interested in aviation and air traffic control.', shareMore: 'Share…', qrT: 'Platform QR code', qrS: 'Scan it with a phone camera to open the platform, or download it to print in a presentation or poster.', qrDl: 'Download QR code', copy: 'Copy link', copied: 'Link copied ✓', mail: 'E-mail',
      shareText: 'ATC Training Platform: ICAO-based lessons in Arabic and English, with free sample lessons.',
      foot: 'ATC Training Platform · a personal educational project, not affiliated with any official body. Figures are quoted from the sources named.', sections: 'Sections', radar: 'Illustrative radar screen',
      date: 'en-GB',
    },
  };
  // server messages arrive in Arabic; the English page shows their English version
  const ERR_EN = {
    'اختر من 1 إلى 5 نجوم': 'Choose 1 to 5 stars', 'شكراً لك، سجّلنا تقييمك اليوم. يمكنك التقييم مرة أخرى غداً.': 'Thank you, your rating for today is recorded. You can rate again tomorrow.',
    'اكتب اسمك': 'Write your name', 'البريد الإلكتروني غير صحيح': 'The e-mail address is not valid', 'اكتب رسالتك (10 أحرف على الأقل)': 'Write your message (at least 10 characters)',
    'أرسلت عدة رسائل خلال ساعة. حاول لاحقاً.': 'You sent several messages within an hour. Please try later.',
  };
  const fmtDate = (d, loc) => { try { return new Date(d + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return d; } };
  const STARS = (n) => '★★★★★'.slice(0, Math.round(n)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(n));
  const SAMPLE_ART = [
    '<div class="lp-art warm" dir="ltr"><span>INCERFA</span><span>ALERFA</span><span>DETRESFA</span></div>',
    '<div class="lp-art cool" dir="ltr"><i style="--s:52px;background:#FDE3E3">J</i><i style="--s:44px;background:#FFE9D6">H</i><i style="--s:36px;background:#fff">M</i><i style="--s:28px;background:#E7F6EE">L</i></div>',
    '<div class="lp-art green" dir="ltr"><b>M 0.82</b><svg viewBox="0 0 160 40" width="150" height="38" aria-hidden="true"><path d="M8 20H152" stroke="#1F7A55" stroke-width="3" stroke-dasharray="6 5"/><path d="M40 20l-12-7v14z M110 20l-12-7v14z" fill="#0B2545"/></svg><b>M 0.80</b></div>',
  ];
  const RADAR = (label) => `<svg viewBox="0 0 360 360" width="340" height="340" role="img" aria-label="${label}" class="lp-radar" style="direction:ltr">
<circle cx="180" cy="180" r="170" fill="#0E2E57" stroke="#2C5A8F"/><circle cx="180" cy="180" r="120" fill="none" stroke="#2C5A8F" stroke-dasharray="3 5"/><circle cx="180" cy="180" r="70" fill="none" stroke="#2C5A8F" stroke-dasharray="3 5"/>
<line x1="10" y1="180" x2="350" y2="180" stroke="#1E4677"/><line x1="180" y1="10" x2="180" y2="350" stroke="#1E4677"/>
<g class="lp-sweep"><path d="M180,180 L180,10 A170,170 0 0 1 300,60 Z" fill="rgba(87,214,166,0.18)"/></g>
<g fill="#57D6A6"><circle cx="250" cy="110" r="5"/><circle cx="110" cy="240" r="5"/><circle cx="215" cy="265" r="5"/></g>
<g font-family="Inter,sans-serif" font-size="12" fill="#BFF3DF"><text x="260" y="104">SVA123</text><text x="260" y="119">240↓ 180</text><text x="56" y="234">NAS45</text><text x="56" y="249">110↑ 250</text><text x="225" y="283">FAD9 050</text></g>
<circle cx="180" cy="180" r="4" fill="#F2B33D"/></svg>`;
  const STATS0 = [
    { value: '140.9 مليون', value_en: '140.9 million', label: 'مسافر عبر مطارات المملكة', label_en: 'passengers through Saudi airports', note: 'نمو 9.6% · الهيئة العامة للطيران المدني', note_en: '+9.6% · GACA' },
    { value: '979,800', value_en: '979,800', label: 'رحلة وصول ومغادرة في المملكة', label_en: 'arriving and departing flights in Saudi Arabia', note: 'نمو 8.3% · الهيئة العامة للإحصاء', note_en: '+8.3% · GASTAT' },
    { value: '2,338', value_en: '2,338', label: 'رحلة في يوم واحد، رقم قياسي في موسم حج 1446', label_en: 'flights in one day, a record in the 1446 Hajj season', note: 'خدمات الملاحة الجوية السعودية', note_en: 'Saudi Air Navigation Services (SANS)' },
    { value: '38.9 مليون', value_en: '38.9 million', label: 'رحلة حول العالم، ونحو 4.97 مليار مسافر', label_en: 'flights worldwide, and about 4.97 billion passengers', note: 'الاتحاد الدولي للنقل الجوي IATA', note_en: 'IATA' },
  ];

  // share links: the platform's address with a short text, in the page language
  const SITE = 'https://atc-training.science';   // the platform's own address, whatever address the page was opened on
  const shareUrl = () => SITE + '/';
  const shareLinks = (t) => { const u = encodeURIComponent(shareUrl()), x = encodeURIComponent(t.shareText), xu = encodeURIComponent(t.shareText + ' ' + shareUrl());
    return [['wa', 'WhatsApp', `https://wa.me/?text=${xu}`], ['x', 'X', `https://x.com/intent/post?text=${x}&url=${u}`], ['in', 'LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
      ['tg', 'Telegram', `https://t.me/share/url?url=${u}&text=${x}`], ['fb', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['em', t.mail, `mailto:?subject=${encodeURIComponent(t.brand)}&body=${xu}`]]; };

  // interest counters (once a day per visitor on the server; nothing personal is sent)
  const ping = (kind, ref) => { try { const b = new Blob([JSON.stringify({ kind, ref: String(ref) })], { type: 'application/json' });
    if (!(navigator.sendBeacon && navigator.sendBeacon('/api/public/event', b))) fetch('/api/public/event', { method: 'POST', body: b, keepalive: true }); } catch {} };
  const seenNews = new Set();
  const newsShown = (id) => { if (id && !seenNews.has(id)) { seenNews.add(id); ping('nv', id); } };

  let DATA = null;
  window.renderLanding = async function (root, me, api) {
    if (!DATA) { try { DATA = await api('/public/home'); } catch { DATA = { catalog: [], samples: [], news: [], events: [], rating: { n: 0, avg: 0 } }; } }
    const D = DATA; const lang = getLang(); const t = T[lang]; const en = lang === 'en';
    const pick = (x, k) => (en && x[k + '_en']) || x[k] || '';
    document.documentElement.lang = lang; document.documentElement.dir = t.dir;
    document.title = en ? 'ATC Training Platform | Air traffic control lessons and simulators (ICAO)' : 'منصة تدريب المراقبة الجوية | دروس ومحاكيات المراقبة الجوية بمعايير ICAO';
    const signed = !!me;
    const stats = (D.stats && D.stats.length ? D.stats : STATS0).map((x) => `<div class="lp-stat"><b>${esc(pick(x, 'value'))}</b><span>${esc(pick(x, 'label'))}</span><small>${esc(pick(x, 'note'))}${x.url ? ` · <a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${t.srcLink} ↗</a>` : ''}</small></div>`).join('');
    const langCard = `<a class="lp-prog" href="/language/"><div class="n">ABC</div><div class="t">${en ? 'Aviation Language' : 'لغة الطيران'}</div>
      <div class="m">${en ? 'ICAO alphabet, numbers and standard words with pronunciation · phraseology and readback · exercises' : 'الأبجدية والأرقام والكلمات القياسية مع النطق · الفريزولوجي وإعادة القراءة · تمارين'}</div><div class="tag open">${en ? 'Open · start here' : 'مفتوحة · ابدأ من هنا'}</div><div class="go">${en ? 'Open the page →' : 'افتح الصفحة ←'}</div></a>`;
    const cat = langCard + D.catalog.map((c) => `<a class="lp-prog" href="/course/?p=${esc(c.id)}"><div class="n">${esc(c.id)}</div><div class="t">${esc(t.prog[c.id] || (en ? c.title : c.ar))}</div>
      <div class="m">${t.mods(c.modules, c.lessons)}${t.pract[c.id] ? ' · ' + t.pract[c.id] : ''}</div><div class="go">${t.outline}</div></a>`).join('');
    const samples = D.samples.map((s, i) => `<article class="lp-sample">${SAMPLE_ART[i] || ''}<div class="b"><div class="k">${esc(s.prog)} · ${esc(t.prog[s.prog] || '')} · ${s.min || 15} ${t.min}</div>
      <h3>${esc(en ? s.title : s.ar)}</h3>${en ? '' : `<div class="en" dir="ltr">${esc(s.title)}</div>`}<p>${esc(en ? s.sub_en || s.sub : s.sub)}</p><a class="go" href="/sample/?p=${esc(s.prog)}&l=${esc(s.id)}">${t.readFree}</a></div></article>`).join('');
    const item = (x, ev) => `<li class="lp-news-it"${ev ? '' : ` data-nid="${x.id}"`}><div class="d">${esc(fmtDate(x.date, t.date))}${ev && pick(x, 'place') ? ' · ' + esc(pick(x, 'place')) : ''}</div><b>${esc(pick(x, 'title'))}</b>${pick(x, 'summary') ? `<p>${esc(pick(x, 'summary'))}</p>` : ''}
      ${pick(x, 'source') ? `<div class="src">${t.source}: ${esc(pick(x, 'source'))}</div>` : ''}${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"${ev ? '' : ` data-nc="${x.id}"`}>${ev ? t.details : x.source ? t.readSrc : t.read} ↗</a>` : ''}</li>`;
    // news: one item at a time, the next one every 5 seconds (pause button, arrows and dots; stops while pointed at or focused)
    const news = !D.news.length ? `<p class="lp-empty">${t.noNews}</p>` : D.news.length === 1 ? `<ul class="lp-news">${item(D.news[0], false)}</ul>`
      : `<div class="lp-slider" id="lp-slider" role="region" aria-roledescription="carousel" aria-label="${t.newsH}">
        <ul class="lp-news lp-slides" aria-live="off">${D.news.map((x, i) => item(x, false).replace('<li class="lp-news-it"', `<li class="lp-news-it lp-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${D.news.length}"${i ? ' hidden' : ''}`)).join('')}</ul>
        <div class="lp-ctl"><button type="button" class="lp-arw" data-go="-1" aria-label="${t.prevN}">${en ? '‹' : '›'}</button>
        <span class="lp-dots">${D.news.map((_, i) => `<button type="button" class="lp-dot${i ? '' : ' on'}" data-i="${i}" aria-label="${t.newsN(i + 1)}"></button>`).join('')}</span>
        <button type="button" class="lp-arw" data-go="1" aria-label="${t.nextN}">${en ? '›' : '‹'}</button>
        <button type="button" class="lp-pause" id="lp-pause">${t.pause}</button></div></div>`;
    const research = (D.research || []).length ? `<div class="lp-grid3">${D.research.map((x) => `<article class="lp-res" data-nid="${x.id}"><div class="d">${esc(fmtDate(x.date, t.date))}${pick(x, 'source') ? ' · ' + esc(pick(x, 'source')) : ''}</div>
      <h3>${esc(pick(x, 'title'))}</h3>${pick(x, 'summary') ? `<p>${esc(pick(x, 'summary'))}</p>` : ''}<a href="/research/?id=${x.id}">${t.readRes}</a></article>`).join('')}</div>` : `<p class="lp-empty">${t.noRes}</p>`;
    const events = D.events.length ? `<ul class="lp-news">${D.events.map((x) => item(x, true)).join('')}</ul>` : `<p class="lp-empty">${t.noEv}</p>`;
    const auth = signed ? `<a class="lp-btn gold" href="#/home">${t.mine}</a>` : `<a class="lp-btn line" href="#/login">${t.login}</a><a class="lp-btn gold" href="#/register">${t.register}</a>`;
    const rsum = D.rating.n ? `<b>${D.rating.avg}</b> <span class="st" aria-hidden="true">${STARS(D.rating.avg)}</span> <small>${t.rateOf(D.rating.n)}</small>` : `<small>${t.rateFirst}</small>`;

    // the three open resources in the hero, each with its own line
    const OPEN = [
      ['/language/', '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>', ['لغة الطيران', 'Aviation Language'], ['الأبجدية والأرقام والفريزولوجي لـ ICAO، مع النطق والتمارين.', 'ICAO alphabet, numbers and phraseology, with pronunciation and exercises.']],
      ['/reference/', '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 7h6M9 11h6"/></svg>', ['مرجع المراقب', 'ATC reference'], ['آخر تعديلات ICAO، الوثائق، لوائح GACAR، المصطلحات، والحوادث ودروسها.', 'Latest ICAO amendments, documents, GACAR, terminology, accidents and lessons.']],
      ['/aircraft/', '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 3.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V9l7 4v2l-7-2v4.5l2 1.5v1.5L12 20l-3.5 1.5V20l2-1.5V13l-7 2v-2l7-4z"/></svg>', ['الطائرات', 'Aircraft'], ['تعرّف على الطائرات بالصور، وأداؤها، وقواعد التحكم بالسرعة.', 'Recognise aircraft from photos; performance and speed control rules.']],
      ['/listen/', '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M8 7v10"/><path d="M16 7v10"/><path d="M4 10v4"/><path d="M20 10v4"/></svg>', ['استمع للمراقبة', 'Listen to ATC'], ['اتصالات حقيقية بين المراقبين والطيارين، مع أسئلة استماع وروابط البث الحي.', 'Real controller–pilot exchanges, with listening questions and live feeds.']],
    ];
    // "Today": an aircraft, a term and a short lesson, the same for everyone on the same day
    const todaySec = () => {
      if (!window.ATC_AIRCRAFT) return '';
      const a = window.ATC_PICK(window.ATC_AIRCRAFT), tm = window.ATC_PICK(window.ATC_TERMS, 7), tp = window.ATC_PICK(window.ATC_TIPS, 3);
      const d = new Date(); const day = d.toLocaleDateString(en ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
      return `<section id="lp-today" class="lp-sec white"><div class="lp-in"><div class="lp-kick">${esc(day)}</div><h2>${en ? 'Today for the controller' : 'اليوم للمراقب'}</h2>
<p class="lp-sub">${en ? 'A new aircraft, term and short lesson every day.' : 'طائرة ومصطلح ودرس قصير جديد كل يوم.'}</p><div class="lp-tgrid">
<a class="lp-card lp-today lp-tac" href="/aircraft/#ac-${a.id}"><div class="lp-tph" id="lp-tph"></div><div class="lp-tbody"><div class="lp-kick">${en ? 'Aircraft of the day' : 'طائرة اليوم'}</div><h3 dir="ltr" style="text-align:start;margin:0">${esc(a.name)}</h3>
<p class="lp-tsm">${esc(a.icao)} · ${en ? 'Wake' : 'الاضطراب'} ${esc(a.wake)} · FL${Math.floor(a.ceil / 100)}</p><ul class="lp-tcues">${(en ? a.cues.en : a.cues.ar).map((c) => `<li>${esc(c)}</li>`).join('')}</ul><p class="lp-tsm">${en ? 'All aircraft and the recognition quiz →' : 'كل الطائرات واختبار التعرف ←'}</p></div></a>
<div class="lp-tcol"><a class="lp-card lp-today" href="/reference/#terms"><div class="lp-kick">${en ? 'Term of the day' : 'مصطلح اليوم'}</div><h3 style="margin:0">${esc(en ? tm[0] : tm[1])}</h3><p class="lp-tsm" dir="${en ? 'rtl' : 'ltr'}">${esc(en ? tm[1] : tm[0])}</p>
<p>${esc(en ? tm[3] : tm[2])}</p><p class="lp-tsm">${esc(tm[4])}</p></a>
<a class="lp-card lp-today" href="${esc(tp.link)}"><div class="lp-kick">${en ? 'Lesson of the day' : 'درس اليوم'}</div><h3 style="margin:0">${esc(en ? tp.en : tp.ar)}</h3><p>${esc(en ? tp.ben : tp.bar)}</p>
<p class="lp-tsm">${en ? 'Read more →' : 'اقرأ المزيد ←'}</p></a></div></div>
</div></section>`;
    };
    root.innerHTML = `<div class="lp" dir="${t.dir}">
<header class="lp-head"><div class="lp-in"><div class="lp-brand"><span class="logo">ATC</span><b>${t.brand}</b></div>
<nav aria-label="${t.sections}">${t.nav.map(([k, v]) => `<button type="button" data-to="${k}">${v}</button>`).join('')}</nav>
<div class="lp-auth"><button type="button" class="lp-btn lang" id="lp-lang" lang="${en ? 'ar' : 'en'}">🌐 ${t.other}</button>${auth}</div></div></header>

<section class="lp-hero"><div class="lp-in lp-flex"><div class="lp-hero-t"><div class="lp-pill">${t.pill}</div><h1>${t.h1}</h1><p>${t.lead}</p>
<div class="lp-row"><button type="button" class="lp-btn gold big" data-to="learn">${t.learnBtn}</button>${signed ? '' : `<a class="lp-btn line big" href="#/register">${t.regBtn}</a>`}</div></div>
<div class="lp-hero-art">${RADAR(t.radar)}</div></div>
<div class="lp-in"><div class="lp-open-h"><span>${en ? 'Open to everyone, no account needed' : 'مفتوحة للجميع دون تسجيل'}</span></div>
<div class="lp-open">${OPEN.map(([href, ic, ti, ds]) => `<a class="lp-tile" href="${href}"><span class="lp-ic" aria-hidden="true">${ic}</span><span class="lp-tt"><b>${en ? ti[1] : ti[0]}</b><small>${en ? ds[1] : ds[0]}</small></span><span class="lp-go" aria-hidden="true">${en ? '→' : '←'}</span></a>`).join('')}</div></div></section>

<section id="lp-numbers" class="lp-sec"><div class="lp-in lp-card lp-lift"><h2>${t.numT}</h2><p class="lp-sub">${t.numS}</p>
<div class="lp-grid4">${stats}</div><div class="lp-band">${t.band}</div></div></section>
${todaySec()}

<section id="lp-about" class="lp-sec"><div class="lp-in"><h2>${t.aboutT}</h2><p class="lp-sub wide">${t.aboutS}</p>
<div class="lp-grid3">${t.units.map(([k, h, p]) => `<div class="lp-card"><div class="k">${k}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
<div class="lp-live"><div><h3>${t.liveT}</h3><p>${t.liveS}</p></div><a class="lp-btn gold" href="${FR24}" target="_blank" rel="noopener noreferrer">${t.liveBtn}</a></div></div></section>

<section id="lp-news" class="lp-sec white"><div class="lp-in"><div class="lp-kick">${t.newsK}</div><h2>${t.newsT}</h2>
<div class="lp-grid2"><div><h3 class="lp-h3">${t.newsH}</h3>${news}</div><div><h3 class="lp-h3">${t.evH}</h3>${events}</div></div></div></section>

<section id="lp-research" class="lp-sec"><div class="lp-in"><div class="lp-kick">${t.resK}</div><h2>${t.resT}</h2><p class="lp-sub wide">${t.resS}</p>${research}</div></section>

<section id="lp-learn" class="lp-sec"><div class="lp-in"><div class="lp-split"><div><div class="lp-kick">${t.learnK}</div><h2>${t.learnT}</h2><p class="lp-notice">ⓘ ${t.notice}</p></div><p class="lp-sub">${t.learnS}</p></div><div class="lp-grid3">${cat}</div></div></section>

<section id="lp-samples" class="lp-sec white"><div class="lp-in"><h2>${t.samT}</h2><p class="lp-sub">${t.samS}</p><div class="lp-grid3">${samples}</div></div></section>

${signed ? '' : `<section class="lp-sec"><div class="lp-in lp-cta"><div class="lp-cta-t"><h2>${t.ctaT}</h2><p>${t.ctaS}</p>
<ol>${t.steps.map((x, i) => `<li><b>${i + 1}</b>${x}</li>`).join('')}</ol><a class="lp-btn gold big" href="#/register">${t.regBtn}</a></div>
<div class="lp-privacy" id="lp-privacy"><h3>${t.privT}</h3><ul>${t.priv.map((x) => `<li>${x}</li>`).join('')}</ul><a href="/privacy/" style="color:#F2B33D">${t.privacy} ←</a></div></div></section>`}

<section id="lp-contact" class="lp-sec white"><div class="lp-in lp-grid2">
<div class="lp-card"><div class="lp-kick">${t.rateK}</div><h2>${t.rateT}</h2><div class="lp-rate-sum" id="lp-rsum">${rsum}</div>
<form id="lp-rate"><div class="lp-stars" role="radiogroup" aria-label="${t.stars}">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="stars" value="${n}" required><span aria-hidden="true">★</span><span class="sr">${t.starN(n)}</span></label>`).join('')}</div>
<textarea name="comment" rows="3" maxlength="500" placeholder="${t.rateNote}"></textarea><div id="lp-rm"></div><button class="lp-btn blue">${t.rateBtn}</button></form></div>
<div class="lp-card"><div class="lp-kick">${t.conK}</div><h2>${t.conT}</h2><p class="lp-sub">${t.conS} <a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a></p>
<form id="lp-contact-f"><input name="name" placeholder="${t.fName}" required maxlength="80" autocomplete="name"><input name="email" type="email" dir="ltr" placeholder="${t.fEmail}" required maxlength="120" autocomplete="email">
<input name="subject" placeholder="${t.fSubj}" maxlength="120"><textarea name="message" rows="5" placeholder="${t.fMsg}" required maxlength="3000"></textarea>
<input name="website" class="lp-hp" tabindex="-1" autocomplete="off" aria-hidden="true"><div id="lp-cm"></div><button class="lp-btn blue">${t.conBtn}</button></form></div>
</div></section>

<section id="lp-share" class="lp-sec"><div class="lp-in lp-share"><div><div class="lp-kick">${t.shareK}</div><h2>${t.shareT}</h2><p class="lp-sub">${t.shareS}</p></div>
<div class="lp-share-btns">${shareLinks(t).map(([k, label, href]) => `<a class="lp-sh ${k}" data-sh="${k}" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}
<button type="button" class="lp-sh copy" id="lp-copy">${t.copy}</button>${navigator.share ? `<button type="button" class="lp-sh more" id="lp-more">${t.shareMore}</button>` : ''}
<div class="lp-link" dir="ltr">atc-training.science</div></div>
<div class="lp-qr"><img src="/qr.svg" width="150" height="150" alt="${t.qrT}: atc-training.science"><div><b>${t.qrT}</b><p>${t.qrS}</p>
<a class="lp-sh copy" href="/qr-atc-training.png" download="atc-training-qr.png">⬇ ${t.qrDl}</a></div></div></div></section>

<footer class="lp-foot"><div class="lp-in"><span>${t.foot} ${t.notice}</span><span class="lp-links"><a href="/language/">${en ? 'Aviation Language' : 'لغة الطيران'}</a><a href="/reference/">${en ? 'ATC reference' : 'مرجع المراقب'}</a><a href="/aircraft/">${en ? 'Aircraft' : 'الطائرات'}</a><a href="/listen/">${en ? 'Listen to ATC' : 'استمع للمراقبة'}</a><a href="/privacy/">${t.privacy}</a><button type="button" data-to="share">${t.shareT}</button><a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a><button type="button" data-to="contact">${t.conK}</button></span></div></footer></div>`;

    // coming back from a research page: go to the research section
    try { const to = sessionStorage.getItem('lp-to'); if (to) { sessionStorage.removeItem('lp-to'); setTimeout(() => { const x = document.getElementById('lp-' + to); if (x) x.scrollIntoView(); }, 50); } } catch {}
    const tph = document.getElementById('lp-tph');
    if (tph) { const a = window.ATC_PICK(window.ATC_AIRCRAFT); fetch('/api/public/aircraft-photo/' + a.wiki).then((r) => r.json()).then((p) => { if (p.ok) tph.innerHTML = `<img src="${esc(p.src)}" alt="${esc(a.name)}" loading="lazy"><small><bdi>${esc(p.author)}</bdi> · ${esc(p.license)} · ${esc(p.source)}</small>`; else tph.remove(); }).catch(() => tph.remove()); }
    root.querySelectorAll('[data-to]').forEach((b) => (b.onclick = () => { const x = document.getElementById('lp-' + b.dataset.to); if (x) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    document.getElementById('lp-lang').onclick = () => { setLang(en ? 'ar' : 'en'); const y = scrollY; window.renderLanding(root, me, api).then(() => scrollTo(0, y)); if (window.onLangChange) window.onLangChange(); };
    // stars light up to the one under the pointer, then stay on the chosen one
    const stars = [...root.querySelectorAll('.lp-stars label')];
    const paint = (n) => stars.forEach((l, i) => l.classList.toggle('on', i < n));
    const chosen = () => +((root.querySelector('.lp-stars input:checked') || {}).value || 0);
    stars.forEach((l, i) => { l.onmouseenter = () => paint(i + 1); l.querySelector('input').onchange = () => paint(i + 1); });
    root.querySelector('.lp-stars').onmouseleave = () => paint(chosen());
    const sl = document.getElementById('lp-slider');
    if (sl) {
      const slides = [...sl.querySelectorAll('.lp-slide')], dots = [...sl.querySelectorAll('.lp-dot')], pb = sl.querySelector('#lp-pause');
      let cur = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, hold = false;
      const show = (i) => { cur = (i + slides.length) % slides.length; slides.forEach((s, k) => (s.hidden = k !== cur)); newsShown(slides[cur].dataset.nid); dots.forEach((d, k) => { d.classList.toggle('on', k === cur); d.setAttribute('aria-current', k === cur ? 'true' : 'false'); }); };
      const label = () => (pb.textContent = paused ? t.play : t.pause);
      clearInterval(window.__lpNewsTimer);
      window.__lpNewsTimer = setInterval(() => { if (!paused && !hold && document.body.contains(sl)) show(cur + 1); }, 5000);
      sl.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => show(cur + +b.dataset.go)));
      dots.forEach((d) => (d.onclick = () => show(+d.dataset.i)));
      pb.onclick = () => { paused = !paused; label(); };
      sl.onmouseenter = () => (hold = true); sl.onmouseleave = () => (hold = false);
      sl.addEventListener('focusin', () => (hold = true)); sl.addEventListener('focusout', () => (hold = false));
      label(); show(0);
    }
    // a single news item is visible at once; clicks on news and share channels
    if (!sl) root.querySelectorAll('#lp-news [data-nid]').forEach((li) => newsShown(li.dataset.nid));
    root.querySelectorAll('#lp-research [data-nid]').forEach((x) => newsShown(x.dataset.nid));
    root.querySelectorAll('[data-nc]').forEach((a) => a.addEventListener('click', () => ping('nc', a.dataset.nc)));
    root.querySelectorAll('[data-sh]').forEach((a) => a.addEventListener('click', () => ping('sh', a.dataset.sh)));
    root.querySelector('a[download]') && root.querySelector('a[download]').addEventListener('click', () => ping('sh', 'qr'));
    const cp = document.getElementById('lp-copy');
    cp.addEventListener('click', () => ping('sh', 'copy'));
    cp.onclick = async () => { try { await navigator.clipboard.writeText(shareUrl()); } catch { const i = document.createElement('input'); i.value = shareUrl(); document.body.appendChild(i); i.select(); document.execCommand('copy'); i.remove(); }
      cp.textContent = t.copied; setTimeout(() => (cp.textContent = t.copy), 2000); };
    const more = document.getElementById('lp-more');
    if (more) more.onclick = () => ping('sh', 'more') || navigator.share({ title: t.brand, text: t.shareText, url: shareUrl() }).catch(() => {});
    const note = (el, msg, ok) => { el.innerHTML = `<div class="lp-msg ${ok ? 'ok' : 'err'}">${esc(en ? ERR_EN[msg] || msg : msg)}</div>`; };
    document.getElementById('lp-rate').onsubmit = async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); const m = document.getElementById('lp-rm');
      try { const d = await api('/public/rate', { body: f }); DATA.rating = d.rating; note(m, t.rateOk, true); e.target.reset(); paint(0);
        document.getElementById('lp-rsum').innerHTML = `<b>${d.rating.avg}</b> <span class="st" aria-hidden="true">${STARS(d.rating.avg)}</span> <small>${t.rateOf(d.rating.n)}</small>`; }
      catch (x) { note(m, x.message); }
    };
    document.getElementById('lp-contact-f').onsubmit = async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); const m = document.getElementById('lp-cm');
      try { await api('/public/contact', { body: f }); note(m, t.conOk, true); e.target.reset(); } catch (x) { note(m, x.message); }
    };
  };
})();
