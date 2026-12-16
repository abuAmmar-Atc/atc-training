// Public home page: open to every visitor. Aviation and ATC information, statistics, live traffic, news and events,
// the programmes, free sample lessons, rating and the contact form. Data comes from /api/public/home.
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const FR24 = 'https://www.flightradar24.com/24.20,44.50/6';
  const CONTACT = 'info@atc-training.science';
  const AR_DATE = (d) => { try { return new Date(d + 'T12:00:00').toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return d; } };
  const PROG_AR = { '051': 'الدروس التأسيسية', '052': 'مراقبة المطار TWR', '053': 'الاقتراب الإجرائي APP', '054': 'الرادار APS / ACS', '055': 'المنطقة الإجرائية ACP', '325': 'مدرب التدريب OJTI' };
  const PRACT = { '052': 'محاكي البرج', '053': 'محاكي الاقتراب الإجرائي', '054': 'محاكيا الاقتراب والمنطقة', '055': 'محاكي المنطقة الإجرائية', '325': 'رادار الفصل التدريبي' };
  const SAMPLE_ART = [
    '<div class="lp-art warm" dir="ltr"><span>INCERFA</span><span>ALERFA</span><span>DETRESFA</span></div>',
    '<div class="lp-art cool" dir="ltr"><i style="--s:52px;background:#FDE3E3">J</i><i style="--s:44px;background:#FFE9D6">H</i><i style="--s:36px;background:#fff">M</i><i style="--s:28px;background:#E7F6EE">L</i></div>',
    '<div class="lp-art green" dir="ltr"><b>M 0.82</b><svg viewBox="0 0 160 40" width="150" height="38" aria-hidden="true"><path d="M8 20H152" stroke="#1F7A55" stroke-width="3" stroke-dasharray="6 5"/><path d="M40 20l-12-7v14z M110 20l-12-7v14z" fill="#0B2545"/></svg><b>M 0.80</b></div>',
  ];
  const RADAR = `<svg viewBox="0 0 360 360" width="340" height="340" role="img" aria-label="شاشة رادار توضيحية" class="lp-radar" style="direction:ltr">
<circle cx="180" cy="180" r="170" fill="#0E2E57" stroke="#2C5A8F"/><circle cx="180" cy="180" r="120" fill="none" stroke="#2C5A8F" stroke-dasharray="3 5"/><circle cx="180" cy="180" r="70" fill="none" stroke="#2C5A8F" stroke-dasharray="3 5"/>
<line x1="10" y1="180" x2="350" y2="180" stroke="#1E4677"/><line x1="180" y1="10" x2="180" y2="350" stroke="#1E4677"/>
<g class="lp-sweep"><path d="M180,180 L180,10 A170,170 0 0 1 300,60 Z" fill="rgba(87,214,166,0.18)"/></g>
<g fill="#57D6A6"><circle cx="250" cy="110" r="5"/><circle cx="110" cy="240" r="5"/><circle cx="215" cy="265" r="5"/></g>
<g font-family="Inter,sans-serif" font-size="12" fill="#BFF3DF"><text x="260" y="104">SVA123</text><text x="260" y="119">240↓ 180</text><text x="56" y="234">NAS45</text><text x="56" y="249">110↑ 250</text><text x="225" y="283">FAD9 050</text></g>
<circle cx="180" cy="180" r="4" fill="#F2B33D"/></svg>`;
  const STARS = (n) => '★★★★★'.slice(0, Math.round(n)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(n));

  window.renderLanding = async function (root, me, api) {
    let D = { catalog: [], samples: [], news: [], events: [], rating: { n: 0, avg: 0 } };
    try { D = await api('/public/home'); } catch {}
    const signed = !!me;
    const nav = [['about', 'عن المراقبة الجوية'], ['numbers', 'بالأرقام'], ['news', 'الأخبار والفعاليات'], ['learn', 'تعلّم معنا'], ['samples', 'دروس نموذجية'], ['contact', 'راسلنا']];
    const cat = D.catalog.map((c) => `<div class="lp-prog"><div class="n">${esc(c.id)}</div><div class="t">${esc(PROG_AR[c.id] || c.ar)}</div>
      <div class="m">${c.modules} وحدات · ${c.lessons} درساً${PRACT[c.id] ? ' · ' + PRACT[c.id] : ''}</div>
      <div class="tag ${c.open ? 'open' : ''}">${c.open ? 'متاح لكل حساب مسجّل' : 'لمتدربي الدورات'}</div></div>`).join('');
    const samples = D.samples.map((s, i) => `<article class="lp-sample">${SAMPLE_ART[i] || ''}<div class="b"><div class="k">${esc(s.prog)} · ${esc(PROG_AR[s.prog] || '')} · ${s.min || 15} دقيقة</div>
      <h3>${esc(s.ar)}</h3><div class="en" dir="ltr">${esc(s.title)}</div><p>${esc(s.sub)}</p><a class="go" href="/sample/?p=${esc(s.prog)}&l=${esc(s.id)}">اقرأ الدرس مجاناً ←</a></div></article>`).join('');
    const STATS0 = [['140.9 مليون', 'مسافر عبر مطارات المملكة', 'نمو 9.6% · الهيئة العامة للطيران المدني'], ['979,800', 'رحلة وصول ومغادرة في المملكة', 'نمو 8.3% · الهيئة العامة للإحصاء'],
      ['2,338', 'رحلة في يوم واحد، رقم قياسي في موسم حج 1446', 'خدمات الملاحة الجوية السعودية'], ['38.9 مليون', 'رحلة حول العالم، ونحو 4.97 مليار مسافر', 'الاتحاد الدولي للنقل الجوي IATA']]
      .map(([value, label, note]) => ({ value, label, note }));
    const stats = (D.stats && D.stats.length ? D.stats : STATS0).map((x) => `<div class="lp-stat"><b>${esc(x.value)}</b><span>${esc(x.label)}</span><small>${esc(x.note || '')}${x.url ? ` · <a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">المصدر ↗</a>` : ''}</small></div>`).join('');
    const item = (x, ev) => `<li class="lp-news-it"><div class="d">${esc(AR_DATE(x.date))}${ev && x.place ? ' · ' + esc(x.place) : ''}</div><b>${esc(x.title)}</b>${x.summary ? `<p>${esc(x.summary)}</p>` : ''}${x.source ? `<div class="src">المصدر: ${esc(x.source)}</div>` : ''}${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${ev ? 'التفاصيل' : x.source ? 'اقرأ الخبر في موقع المصدر' : 'اقرأ الخبر'} ↗</a>` : ''}</li>`;
    const news = D.news.length ? `<ul class="lp-news">${D.news.map((x) => item(x, false)).join('')}</ul>` : '<p class="lp-empty">لا توجد أخبار منشورة حالياً.</p>';
    const events = D.events.length ? `<ul class="lp-news">${D.events.map((x) => item(x, true)).join('')}</ul>` : '<p class="lp-empty">لا توجد فعاليات قادمة حالياً.</p>';
    const auth = signed ? `<a class="lp-btn gold" href="#/home">صفحاتي</a>`
      : `<a class="lp-btn line" href="#/login">دخول</a><a class="lp-btn gold" href="#/register">سجّل الآن</a>`;

    root.innerHTML = `<div class="lp">
<header class="lp-head"><div class="lp-in"><div class="lp-brand"><span class="logo">ATC</span><b>منصة تدريب المراقبة الجوية</b></div>
<nav aria-label="الأقسام">${nav.map(([k, v]) => `<button type="button" data-to="${k}">${v}</button>`).join('')}</nav><div class="lp-auth">${auth}</div></div></header>

<section class="lp-hero"><div class="lp-in lp-flex"><div class="lp-hero-t"><div class="lp-pill">تدريب بمعايير ICAO · عربي وإنجليزي</div>
<h1>كل رحلة آمنة تبدأ بمراقبٍ مُدرَّب</h1><p>دروس نظرية لكل تخصص، ومحاكيات للبرج والاقتراب والمنطقة مع طيار آلي وتقييم فوري، في مكان واحد.</p>
<div class="lp-row"><button type="button" class="lp-btn gold big" data-to="learn">تعلّم معنا</button>${signed ? '' : '<a class="lp-btn line big" href="#/register">سجّل هنا</a>'}</div></div>
<div class="lp-hero-art">${RADAR}</div></div></section>

<section id="lp-numbers" class="lp-sec"><div class="lp-in lp-card lp-lift"><h2>الطيران بالأرقام</h2><p class="lp-sub">أرقام رسمية من مصادرها، وخلف كل رقم منها مراقبون جويون.</p>
<div class="lp-grid4">${stats}</div>
<div class="lp-band"><span><b>20</b> برج مراقبة</span><span><b>2</b> مركزان إقليميان بـ <b>15</b> قطاعاً</span><span><b>10</b> مراكز اقتراب</span><span><b>+1,200</b> جهاز ملاحة</span><small>منظومة الملاحة الجوية في المملكة · الهيئة العامة للطيران المدني</small></div>
</div></section>

<section id="lp-about" class="lp-sec"><div class="lp-in"><h2>ماذا يفعل المراقب الجوي؟</h2>
<p class="lp-sub wide">يمنع التصادم بين الطائرات، وينظّم الحركة لتكون سريعة ومنتظمة، ويعطي الطيارين المعلومات التي يحتاجونها، ويطلق الإنذار عند الطوارئ.</p>
<div class="lp-grid3">
<div class="lp-card"><div class="k">TWR · البرج</div><h3>من البوابة حتى الإقلاع</h3><p>يدير التدرج والمدارج والهبوط والإقلاع، ويرى الطائرات بعينه.</p></div>
<div class="lp-card"><div class="k">APP · الاقتراب</div><h3>ترتيب القادمين والمغادرين</h3><p>يرتب الطائرات حول المطار حتى النهائي، بالرادار أو بالإجراءات.</p></div>
<div class="lp-card"><div class="k">ACC · المنطقة</div><h3>على الطريق بين المطارات</h3><p>يفصل الطائرات على الممرات الجوية في المستويات العالية.</p></div></div>
<div class="lp-live"><div><h3>✈ تابع الحركة الجوية اللحظية</h3><p>شاهد الطائرات الآن فوق المملكة على موقع Flightradar24، في نافذة جديدة ودون تحميل أي برنامج.</p></div>
<a class="lp-btn gold" href="${FR24}" target="_blank" rel="noopener noreferrer">افتح Flightradar24 ↗</a></div></div></section>

<section id="lp-news" class="lp-sec white"><div class="lp-in"><div class="lp-kick">آخر المستجدات</div><h2>الأخبار والفعاليات</h2>
<div class="lp-grid2"><div><h3 class="lp-h3">أخبار الطيران</h3>${news}</div><div><h3 class="lp-h3">الفعاليات القادمة</h3>${events}</div></div></div></section>

<section id="lp-learn" class="lp-sec"><div class="lp-in"><div class="lp-split"><div><div class="lp-kick">تعلّم معنا</div><h2>من الأساسيات إلى التأهيل</h2></div>
<p class="lp-sub">كل برنامج: دروس بالعربية والإنجليزية، واختبار بعد كل درس، ومحاكي عملي للتخصص.</p></div><div class="lp-grid3">${cat}</div></div></section>

<section id="lp-samples" class="lp-sec white"><div class="lp-in"><h2>عيّنة من الدروس</h2><p class="lp-sub">اقرأ هذه الدروس مجاناً دون تسجيل. باقي الدروس والاختبارات بعد التسجيل.</p>
<div class="lp-grid3">${samples}</div></div></section>

${signed ? '' : `<section class="lp-sec"><div class="lp-in lp-cta"><div class="lp-cta-t"><h2>سجّل هنا وابدأ التدريب</h2>
<p>التسجيل بالبريد الإلكتروني. تصلك رسالة تأكيد، وبعد تفعيل حسابك تُفتح لك الدروس. ومن لديه رمز دورة من مدربه يكتبه عند التسجيل.</p>
<ol><li><b>1</b>أنشئ حسابك بالبريد</li><li><b>2</b>افتح رسالة التأكيد</li><li><b>3</b>فعّل الحساب</li><li><b>4</b>ابدأ الدروس</li></ol>
<a class="lp-btn gold big" href="#/register">سجّل هنا</a></div>
<div class="lp-privacy" id="lp-privacy"><h3>حماية بياناتك الشخصية</h3><ul><li>نجمع الاسم والبريد فقط</li><li>كلمة المرور مشفّرة ولا يراها أحد</li><li>لا نشارك بياناتك مع أي جهة خارجية</li><li>نتائجك يراها مدربك فقط</li><li>تستطيع طلب حذف حسابك في أي وقت عبر «راسلنا»</li></ul></div></div></section>`}

<section id="lp-contact" class="lp-sec white"><div class="lp-in lp-grid2">
<div class="lp-card"><div class="lp-kick">قيّمنا</div><h2>ما رأيك في المنصة؟</h2>
<div class="lp-rate-sum" id="lp-rsum">${D.rating.n ? `<b>${D.rating.avg}</b> <span class="st" aria-hidden="true">${STARS(D.rating.avg)}</span> <small>من ${D.rating.n} تقييم</small>` : '<small>كن أول من يقيّم المنصة.</small>'}</div>
<form id="lp-rate"><div class="lp-stars" role="radiogroup" aria-label="عدد النجوم">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="stars" value="${n}" required><span aria-hidden="true">★</span><span class="sr">${n} نجوم</span></label>`).join('')}</div>
<textarea name="comment" rows="3" maxlength="500" placeholder="ملاحظتك أو اقتراحك (اختياري)"></textarea><div id="lp-rm"></div><button class="lp-btn blue">أرسل التقييم</button></form></div>
<div class="lp-card"><div class="lp-kick">راسلنا</div><h2>تواصل معنا</h2><p class="lp-sub">لأي سؤال أو اقتراح أو طلب حذف حساب. نرد على بريدك، أو راسلنا مباشرة على <a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a></p>
<form id="lp-contact-f"><input name="name" placeholder="الاسم" required maxlength="80" autocomplete="name"><input name="email" type="email" dir="ltr" placeholder="البريد الإلكتروني" required maxlength="120" autocomplete="email">
<input name="subject" placeholder="الموضوع (اختياري)" maxlength="120"><textarea name="message" rows="5" placeholder="رسالتك" required maxlength="3000"></textarea>
<input name="website" class="lp-hp" tabindex="-1" autocomplete="off" aria-hidden="true"><div id="lp-cm"></div><button class="lp-btn blue">أرسل الرسالة</button></form></div>
</div></section>

<footer class="lp-foot"><div class="lp-in"><span>منصة تدريب المراقبة الجوية · مشروع تعليمي شخصي، غير تابع لأي جهة رسمية. الأرقام منقولة من مصادرها المذكورة.</span>
<span class="lp-links"><a href="mailto:${CONTACT}" dir="ltr">${CONTACT}</a><button type="button" data-to="contact">راسلنا</button></span></div></footer></div>`;

    root.querySelectorAll('[data-to]').forEach((b) => (b.onclick = () => { const t = document.getElementById('lp-' + b.dataset.to); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    const note = (el, t, ok) => { el.innerHTML = `<div class="lp-msg ${ok ? 'ok' : 'err'}">${esc(t)}</div>`; };
    document.getElementById('lp-rate').onsubmit = async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); const m = document.getElementById('lp-rm');
      try { const d = await api('/public/rate', { body: f }); note(m, 'شكراً لك، وصل تقييمك.', true); e.target.reset();
        document.getElementById('lp-rsum').innerHTML = `<b>${d.rating.avg}</b> <span class="st" aria-hidden="true">${STARS(d.rating.avg)}</span> <small>من ${d.rating.n} تقييم</small>`; }
      catch (x) { note(m, x.message); }
    };
    document.getElementById('lp-contact-f').onsubmit = async (e) => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target).entries()); const m = document.getElementById('lp-cm');
      try { await api('/public/contact', { body: f }); note(m, 'وصلت رسالتك، وسنرد على بريدك قريباً.', true); e.target.reset(); } catch (x) { note(m, x.message); }
    };
  };
})();
