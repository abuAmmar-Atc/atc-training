// English for the instructor and chief instructor panel. The panel is written in Arabic; while the site is in English,
// every Arabic text it shows (and its confirmation dialogs) is replaced by the English below. Longer phrases are matched
// first; short words are replaced only when they are the whole text, so names and course titles stay as written.
(function () {
  const D = {
    'طلبات التسجيل': 'Registration requests', 'الدورات': 'Courses', 'رفع قائمة متدربين': 'Upload trainee list', 'المتدربون وسجلاتهم': 'Trainees and records',
    'المدربون والصلاحيات': 'Instructors and permissions', 'سجل التدريب': 'Training log', 'صفحات التدريب': 'Training pages', 'الصفحة العامة': 'Public page',
    'رئيس المدربين: كل الدورات والمدربين والصلاحيات.': 'Chief instructor: all courses, instructors and permissions.', 'مدرب: دوراتك فقط': 'Instructor: your courses only',
    'صلاحية نقل المتدربين': 'may transfer trainees', 'صلاحية إنشاء الدورات': 'may create courses',
    'بوت الأخبار': 'News bot', 'بانتظار الاعتماد': 'awaiting approval',
    'يزور المصادر الرسمية كل يوم الساعة 6 صباحاً، ويجهّز لكل خبر جديد عنواناً وملخصاً بالعربية مع رابط المصدر. لا يُنشر شيء قبل اعتمادك، ويمكنك تعديل العنوان والملخص قبل النشر.': 'Visits the official sources every day at 06:00 and drafts, for each new item, a title and a summary with the source link. Nothing is published before you approve it, and you can edit the title and summary first.',
    'تنبيه': 'Note', 'خدمة الذكاء الاصطناعي غير متاحة هنا، فتظهر العناوين الأصلية دون ملخص.': 'The AI service is not available here, so the original titles appear without a summary.',
    'المصدر': 'Source', 'آخر تشغيل': 'Last run', 'الرابط المقروء': 'Address read', 'نجح': 'OK', 'جديد': 'new', 'تعذّر': 'failed', 'لم يعمل بعد': 'not run yet',
    'حفظ الرابط': 'Save address', 'تشغيل الآن': 'Run now', 'تشغيل البوت لكل المصادر الآن': 'Run the bot for all sources now', 'الخبر الأصلي ↗': 'Original item ↗',
    'العنوان': 'Title', 'الملخص': 'Summary', 'إحصاءات وجدها البوت': 'Statistics found by the bot', 'البطاقة 1': 'Card 1', 'البطاقة 2': 'Card 2', 'البطاقة 3': 'Card 3', 'البطاقة 4': 'Card 4',
    'ضعها في البطاقة': 'Put it in the card', 'نشر في الأخبار': 'Publish in news', 'تجاهل': 'Dismiss', 'لا توجد أخبار بانتظار الاعتماد.': 'No items waiting for approval.',
    'بطاقات «الطيران بالأرقام»': '“Aviation in numbers” cards',
    'الأرقام الأربعة في الصفحة العامة. عدّلها يدوياً، أو ضع فيها رقماً وجده البوت بعد التحقق منه في المصدر.': 'The four figures on the public page. Edit them by hand, or use a figure the bot found after checking it at the source.',
    'البطاقة': 'Card', 'الرقم': 'Number', 'ماذا يعدّ': 'What it counts', 'المصدر والسنة': 'Source and year', 'رابط المصدر https://': 'Source link https://', 'حفظ': 'Save', 'الأصلي': 'Original',
    'الأخبار والفعاليات': 'News and events', 'تظهر في الصفحة الرئيسية العامة: آخر 6 أخبار، والفعاليات التي لم يمضِ تاريخها.': 'Shown on the public home page: the latest 6 news items, and events whose date has not passed.',
    'معاينة الصفحة': 'Preview the page', 'خبر': 'News', 'فعالية': 'Event', 'ملخص قصير (اختياري)': 'Short summary (optional)', 'الرابط (اختياري)': 'Link (optional)',
    'المكان (للفعاليات)': 'Place (for events)', 'المصدر (اختياري)': 'Source (optional)', 'مثل: الهيئة العامة للطيران المدني': 'e.g. General Authority of Civil Aviation',
    'نشر': 'Publish', 'النوع': 'Type', 'التاريخ': 'Date', 'حذف': 'Delete', 'لا يوجد شيء منشور.': 'Nothing published.',
    'رسائل «راسلنا»': '“Contact” messages', 'جديدة': 'new', 'تصل نسخة من كل رسالة إلى بريد المنصة أيضاً. للرد اضغط على بريد المرسل.': 'A copy of each message also reaches the platform inbox. To reply, press the sender’s e-mail.',
    'الزيارات': 'Visits', 'تظهر لك فقط': 'visible to you only', 'اليوم': 'Today', 'أمس': 'Yesterday', 'آخر 7 أيام': 'Last 7 days', 'آخر 30 يوماً': 'Last 30 days', 'منذ البداية': 'Since the start',
    'زائر': 'visitors', 'مشاهدة': 'views', 'الزوار': 'Visitors', 'المشاهدات': 'Views', 'آخر 14 يوماً': 'Last 14 days', 'الأقسام (آخر 30 يوماً)': 'Areas (last 30 days)', 'القسم': 'Area', 'لا توجد زيارات بعد.': 'No visits yet.',
    'الصفحة الرئيسية والبوابة': 'Home page and portal', 'الدروس النموذجية': 'Sample lessons', 'الدروس النظرية': 'Theory lessons', 'التدريب العملي': 'Practical training', 'سياسة الخصوصية': 'Privacy policy', 'العدّ بدأ في': 'Counting started on',
    'تُعدّ فتحات الصفحات فقط، ويُحسب الزائر مرة واحدة في اليوم، دون ملفات تعريف (كوكيز) ودون حفظ أي بيانات شخصية. لا تُعدّ زيارات محركات البحث والبرامج الآلية.': 'Only page openings are counted, each visitor once a day, without cookies and without keeping any personal data. Search engines and automated programs are not counted.',
    'اهتمام الزوار ودولهم': 'Visitor interest and countries', 'آخر 30 يوماً · تظهر لك فقط': 'last 30 days · visible to you only',
    'يُحسب كل زائر مرة واحدة في اليوم لكل خبر أو درس أو قناة. الدولة تُعرف من الشبكة كما يبلّغ بها Cloudflare، دون حفظ العنوان.': 'Each visitor counts once a day per news item, lesson or channel. The country comes from the network as reported by Cloudflare, without keeping the address.',
    'الأخبار': 'News', 'الخبر': 'News item', 'ظهر لـ': 'Shown to', 'فتحه': 'Opened by', 'الاهتمام': 'Interest', 'لا توجد بيانات بعد.': 'No data yet.',
    'الدروس النموذجية الأكثر قراءة': 'Most read sample lessons', 'الدرس': 'Lesson', 'القرّاء': 'Readers', 'قنوات المشاركة': 'Share channels', 'القناة': 'Channel', 'مرات المشاركة': 'Shares',
    'دول الزوار': 'Visitor countries', 'الدولة': 'Country', 'غير معروف': 'unknown', 'مشاركة الجوال': 'Phone share sheet', 'تنزيل رمز QR': 'QR code download', 'نسخ الرابط': 'Copy link',
    'مراحل الطوارئ وخدمة الإنذار (051)': 'Emergency phases and the alerting service (051)', 'مسافات الاضطراب الخلفي (054)': 'Wake turbulence spacing (054)', 'تقنية رقم ماخ (055)': 'The Mach number technique (055)',
    'أبحاث وتقارير': 'Research and reports', 'أخبار': 'News', 'نشر في الأبحاث والتقارير': 'Publish in research and reports', 'أبرز النقاط (سطر لكل نقطة) — تظهر في صفحة البحث الداخلية': 'Key points (one per line) — shown on the internal research page', 'أبرز النقاط (للأبحاث والتقارير، سطر لكل نقطة — اختياري)': 'Key points (for research and reports, one per line — optional)', 'الأخبار والأبحاث': 'News and research',
    'المنظمة الأوروبية لسلامة الملاحة الجوية (EUROCONTROL)': 'EUROCONTROL', 'برنامج أبحاث إدارة الحركة الجوية الأوروبي (SESAR)': 'SESAR Joint Undertaking',
    'منظمة خدمات الملاحة الجوية المدنية (CANSO)': 'CANSO', 'موسوعة سلامة الطيران (SKYbrary)': 'SKYbrary Aviation Safety', 'الاتحاد الدولي لجمعيات المراقبين الجويين (IFATCA)': 'IFATCA',
    'سجل التدريب حسب الدورة': 'Training log by course', 'السجل الرئيسي': 'Main log', '🗄 الأرشيف': '🗄 Archive', 'الأرشيف': 'Archive', 'الدورات المؤرشفة:': 'Archived courses:',
    'لا توجد دورات مؤرشفة.': 'No archived courses.', 'فعّالة': 'active', 'مستعادة': 'restored', 'رمز الدورة:': 'Course code:', 'استعادة إلى السجل الرئيسي': 'Restore to the main log', 'أرشفة الدورة': 'Archive the course',
    'تدرّبوا': 'Trained', 'التمارين': 'Exercises', 'آخر نشاط': 'Last activity', 'المتدربون في الدورة': 'Trainees in the course', 'قُيّم منها': 'Assessed', 'اختبارات نظرية ناجحة': 'Theory quizzes passed',
    'آخر تمرين': 'Last exercise', 'لا يوجد متدربون في هذه الدورة.': 'No trainees in this course.', 'تمارين الدورة': 'Course exercises',
    'السجل الرئيسي يضم الدورات الفعّالة. اختر رمز الدورة لترى المتدربين فيها وسجل كل من تدرّب. عند أرشفة الدورة ينتقل سجلها من السجل الرئيسي إلى الأرشيف، ويبقى محفوظاً.': 'The main log holds the active courses. Choose a course code to see its trainees and the record of everyone who trained. When a course is archived, its log moves from the main log to the archive and stays kept.',
    'أرشفة الدورة؟ ينتقل سجلها من السجل الرئيسي إلى الأرشيف، ويُغلق دخول متدربيها إلى صفحاتها. يمكن استعادتها لاحقاً.': 'Archive the course? Its log moves from the main log to the archive, and its trainees lose access to its pages. It can be restored later.',
    'استعادة الدورة إلى السجل الرئيسي؟': 'Restore the course to the main log?',
    'شرط الالتحاق': 'Joining condition', 'اجتاز 051': 'passed 051', 'مراقب ممارس': 'practising controller', 'خبرة': 'experience', 'سنوات': 'years', 'حصل على OJTI في': 'OJTI obtained on',
    'راجع عمود شرط الالتحاق قبل الاعتماد: تقدّم المتقدم في 051 (للاطلاع، فرمز الدورة يكفي)، وما أقرّ به لدورتي OJTI والتنشيطية.': 'Review the joining condition before approving: the applicant’s 051 progress (for information; the course code is enough), and his declaration for OJTI and the refresher.', 'لم يُكمل 051': '051 not complete',
    'الأبحاث والتقارير': 'Research and reports', 'صفحات وصف الدورات': 'Course outline pages', 'لغة الطيران': 'Aviation Language',
    'تعذّر تحميل جزء من الصفحة العامة:': 'Part of the public page could not be loaded:', 'أرسل هذه الرسالة إلى المطوّر ليصلحها. بقية الأجزاء ظاهرة أدناه.': 'Send this message to the developer to fix it. The other parts are shown below.', 'تعذّر عرض الصفحة العامة:': 'The public page could not be displayed:', 'أرسل هذه الرسالة إلى المطوّر ليصلحها.': 'Send this message to the developer to fix it.',
    'شبكة Tor': 'Tor network',
    'تمت القراءة': 'Mark as read', 'ردّ المنصة': 'Platform reply', 'اكتب ردك هنا': 'Write your reply here', 'إرسال الرد': 'Send reply',
    'إرسال الرد إلى المرسل من بريد المنصة؟': 'Send the reply to the sender from the platform address?', 'اكتب الرد': 'Write the reply',
    'تصل نسخة من كل رسالة إلى بريد المنصة أيضاً. اكتب ردك تحت الرسالة، فيصل إلى المرسل من عنوان المنصة': 'A copy of each message also reaches the platform inbox. Write your reply under the message: it reaches the sender from the platform address',
    '، ويعود جوابه إلى البريد نفسه.': ', and the answer comes back to the same inbox.', 'لا توجد رسائل.': 'No messages.', 'التقييمات': 'Ratings', 'المتوسط': 'Average', 'من 5': 'out of 5', 'تقييم': 'ratings',
    'لا توجد تقييمات بعد.': 'No ratings yet.', 'النجوم': 'Stars', 'الملاحظة': 'Comment', 'الحساب': 'Account', 'زائر': 'visitor', 'يعمل… قد يستغرق دقيقة': 'Running… this may take a minute',
    'إرجاع البطاقة إلى رقمها الأصلي؟': 'Return the card to its original figure?', 'حذف من الصفحة العامة؟': 'Delete from the public page?',
    'تقارير تمارين Refresher': 'Refresher exercise reports', 'تقارير النظري': 'Theory reports', 'طلبات الانضمام برمز دورة': 'Requests to join with a course code',
    'الاسم': 'Name', 'الدورة': 'Course', 'متدرب حالي': 'current trainee', 'اعتماد': 'Approve', 'رفض': 'Reject', 'لا توجد طلبات.': 'No requests.',
    'خارج الدورات': 'Outside the courses', 'سجّلوا بدون رمز دورة صحيح. لا يدخلون أي دورة حتى تعتمدهم وتختار دورتهم، أو ترفضهم.': 'They registered without a valid course code. They join no course until you approve them and choose their course, or reject them.',
    'إضافة إلى دورة': 'Add to a course', 'اختر': 'Choose', 'لا يوجد أحد خارج الدورات.': 'No one is outside the courses.', 'اختر الدورة أولاً': 'Choose the course first',
    'رفض هذا الطلب؟': 'Reject this request?', 'رمز التسجيل': 'Registration code', 'المدربون': 'Instructors', 'لم يُعيَّن': 'not assigned', 'متدرب': 'trainee',
    'بانتظار': 'pending', 'التسجيل': 'Registration', 'مفتوح': 'open', 'مغلق': 'closed', 'مؤرشفة': 'archived', 'المتدربون': 'Trainees', 'تعيين المدربين': 'Assign instructors',
    'تقرير التمارين': 'Exercise report', 'تقرير الدروس': 'Lessons report', 'إغلاق التسجيل': 'Close registration', 'فتح التسجيل': 'Open registration',
    'إنشاء رمز جديد؟ الرمز القديم يتوقف.': 'Create a new code? The old code stops working.', 'رمز جديد': 'New code', 'استعادة': 'Restore', 'أرشفة': 'Archive',
    'إتاحة مؤقتة': 'Temporary access', 'حتى': 'until', 'إلغاء إتاحة': 'Cancel access', 'لا يوجد': 'none', 'يوم': 'days', 'إتاحة لمتدربي الدورة': 'Give the course trainees access',
    'دورة جديدة': 'New course', 'اسم الدفعة': 'Group name', 'مثال: ACS — دفعة يناير 2027': 'e.g. ACS — January 2027 group', 'تاريخ البداية': 'Start date', 'تاريخ النهاية': 'End date',
    'إنشاء الدورة ورمز التسجيل': 'Create the course and its code', 'لا توجد دورات.': 'No courses.', 'مسجّل': 'enrolled', 'نُقل': 'transferred', 'أُزيل': 'removed', 'مرفوض': 'rejected',
    'رمز الدورة': 'Course code', 'الملتحقون فعلياً': 'Enrolled', 'طلبات الانضمام': 'Join requests', 'المشاركون': 'Participants',
    'السجلات محفوظة دائماً: المنقول والمُزال يبقى ظاهراً هنا وفي سجله.': 'Records are always kept: transferred and removed trainees stay listed here and in their record.',
    'تنزيل سجل الدورة (Excel)': 'Download course record (Excel)', 'في الدورة': 'In course', 'لم يغيّر المؤقتة': 'temporary password not changed', 'السجل': 'Record',
    'نقل إلى…': 'Transfer to…', 'نقل': 'Transfer', 'كلمة مرور مؤقتة': 'Temporary password', 'إزالة': 'Remove', 'لا يوجد متدربون.': 'No trainees.',
    'رفض طلب الانضمام؟': 'Reject the join request?', 'اختر الدورة المنقول إليها': 'Choose the course to transfer to', 'سبب النقل (اختياري)': 'Reason for the transfer (optional)',
    'مدربو': 'Instructors of', 'المدرب يرى دوراته فقط: طلباتها ومتدربيها وسجلاتهم.': 'An instructor sees only his courses: their requests, trainees and records.',
    'رئيس المدربين': 'Chief instructor', 'مدرب': 'Instructor', 'اعتُمد في الدورة': 'approved in course', 'رُفض طلبه': 'request rejected', 'أُزيل من الدورة': 'removed from course',
    'نُقل من الدورة': 'transferred out of course', 'نُقل إلى الدورة': 'transferred into course', 'أُضيف من قائمة': 'added from a list', 'سجل المتدرب': 'Trainee record',
    'سُجّل': 'registered', 'آخر دخول': 'last sign-in', 'دقة التعرف على الصوت': 'voice recognition accuracy', 'تنزيل السجل (Excel)': 'Download record (Excel)', 'الحالة': 'Status',
    'السجل الإداري': 'Administrative history', 'الإجراء': 'Action', 'بواسطة': 'By', 'ملاحظة': 'Note', 'التمارين والتقييم': 'Exercises and assessment',
    'تمارين OJTI Refresher': 'OJTI Refresher exercises', 'التمرين': 'Exercise', 'صحيح من أول محاولة': 'right first time', 'الدروس والاختبارات': 'Lessons and quizzes',
    'الاختبار': 'Quiz', 'المحاولات': 'Attempts', 'أفضل نتيجة': 'Best score', 'ناجح': 'passed', 'لم يجتز': 'not passed', 'المتدرب': 'Trainee', 'تاريخ التسجيل': 'Registered on',
    'دقة الصوت': 'Voice accuracy', 'من دورة': 'from course', 'البنود': 'Items', 'صحيح نهائياً': 'finally right', 'الاختبارات': 'Quizzes', 'أفضل نتيجة %': 'Best score %',
    'إزالة المتدرب من الدورة؟ سجله يبقى محفوظاً.': 'Remove the trainee from the course? The record is kept.', 'إنشاء كلمة مرور مؤقتة لـ': 'Create a temporary password for',
    'كلمة المرور المؤقتة': 'Temporary password', 'سيُطلب منه تغييرها عند أول دخول.': 'He will be asked to change it at first sign-in.',
    'أنشئ دورة أولاً من تبويب «الدورات».': 'Create a course first in the “Courses” tab.', 'رفع قائمة المتدربين': 'Upload the trainee list',
    'ملف Excel (‎.xlsx أو ‎.csv) فيه عمود للاسم وعمود للرقم، وعمود اختياري لرمز الدورة. ملفات PDF تُقرأ إذا كانت نصية (مُصدَّرة من نظام)، لا صوراً ممسوحة. تُراجع الأسماء قبل الحفظ.': 'An Excel file (.xlsx or .csv) with a column for the name, a column for the number, and an optional column for the course code. PDF files are read if they contain text (exported from a system), not scanned images. Names are reviewed before saving.',
    'تنزيل نموذج Excel': 'Download Excel template', 'الدورة (لكل صف ليس فيه رمز دورة)': 'Course (for rows without a course code)', 'الملف': 'File', 'جارٍ قراءة الملف…': 'Reading the file…',
    'قُرئ': 'Read', 'صفاً. راجع الأسماء وعدّلها قبل الحفظ.': 'rows. Review and correct the names before saving.',
    'لم أجد أسماء وأرقاماً في الملف. تأكد من الأعمدة أو استخدم النموذج.': 'No names and numbers found in the file. Check the columns or use the template.', 'تعذّرت قراءة الملف': 'The file could not be read',
    'رمز الدورة (اختياري)': 'Course code (optional)', 'إضافة صف': 'Add row', 'حفظ وإنشاء الحسابات': 'Save and create accounts', 'جارٍ الحفظ…': 'Saving…', 'تم الحفظ': 'Saved',
    'حسابات جديدة': 'new accounts', 'أُضيفوا إلى الدورة (لديهم حساب مسبقاً)': 'added to the course (already had an account)', 'أخطاء': 'errors',
    'تنزيل الأسماء وكلمات المرور المؤقتة (Excel)': 'Download names and temporary passwords (Excel)', 'النتيجة': 'Result', 'حساب جديد': 'new account', 'أُضيف للدورة': 'added to course', 'أضيف للدورة': 'added to course',
    'طلب انضمام': 'join requests', 'لا طلبات': 'no requests', 'اضغط على الدورة لعرض المشاركين فيها وطلبات الانضمام إليها.': 'Press a course to see its participants and join requests.',
    'لا توجد دورات فعّالة.': 'No active courses.', 'الدورات المؤرشفة': 'Archived courses', 'البحث في كل الحسابات': 'Search all accounts', 'البحث في متدربي دوراتك': 'Search the trainees of your courses',
    'سجل كل متدرب محفوظ دائماً: دوراته، والنقل والإزالة، وتمارينه ونتائجه، حتى بعد أرشفة الدورة.': 'Every trainee’s record is always kept: courses, transfers and removals, exercises and results, even after a course is archived.',
    'ابحث بالاسم أو الرقم أو البريد': 'Search by name, number or e-mail', 'بحث': 'Search', 'البريد': 'E-mail', 'الدور': 'Role', 'مؤقتة': 'temporary', 'غير مؤكد': 'unconfirmed',
    'تفعيل': 'Activate', 'إيقاف': 'Suspend', 'لا توجد نتائج.': 'No results.', 'إيقاف الحساب؟ سجله يبقى محفوظاً.': 'Suspend the account? The record is kept.', 'تفعيل الحساب؟': 'Activate the account?',
    'يرى المدرب الدورات التي تعيّنه فيها فقط (من تبويب «الدورات» ← تعيين المدربين)، ويعتمد طلباتها ويطّلع على سجلات متدربيها. الصلاحيات الإضافية تمنحها أنت هنا.': 'An instructor sees only the courses you assign him to (Courses tab → Assign instructors), approves their requests and reads their trainees’ records. You grant extra permissions here.',
    'دوراته': 'His courses', 'نقل المتدربين': 'Transfer trainees', 'رفع القوائم': 'Upload lists', 'إنشاء الدورات': 'Create courses', 'جعله مدرباً': 'Make instructor', 'جعله رئيساً': 'Make chief',
    'إضافة مدرب': 'Add an instructor', 'الرقم الوظيفي': 'Staff number', 'إضافة': 'Add', 'أُنشئ حساب المدرب': 'Instructor account created',
    'كلمة مرور مؤقتة، يغيّرها عند أول دخول. ثم عيّنه في دوراته من تبويب «الدورات».': 'Temporary password, changed at first sign-in. Then assign him to his courses in the “Courses” tab.',
    'منحه صلاحيات رئيس المدربين كاملة؟': 'Give him full chief instructor rights?', 'إعادته مدرباً؟': 'Make him an instructor again?', 'سجل التدريب والتقييم': 'Training log and assessment',
    'كل تمرين: من تدرّب ومع من، والنتيجة الآلية من المحاكي، وتقييم المدرب حسب الكفاءات (ICAO Doc 10056).': 'Every exercise: who trained and with whom, the simulator’s automatic result, and the instructor’s competency assessment (ICAO Doc 10056).',
    'كل الدورات.': 'All courses.', 'دوراتك فقط.': 'Your courses only.', 'المنتهية التي لم تُقيَّم فقط': 'Only finished ones not yet assessed', 'لا توجد تمارين بعد.': 'No exercises yet.',
    'مع': 'with', 'النتيجة الآلية': 'Automatic result', 'تقييم المدرب': 'Instructor assessment', 'لم يُقيَّم': 'not assessed', 'عرض / تعديل': 'View / edit', 'عرض': 'View',
    'تمارين منجزة': 'exercises completed', 'متوسط النتيجة الآلية (ACS / ACP)': 'average automatic result (ACS / ACP)', 'تقييمات المدرب': 'instructor assessments', 'الكفاءة': 'Competency',
    'تفاصيل الأخطاء': 'Error details', 'مواضع الأخطاء': 'Where the errors happened', 'اضغط «الموضع» لترى صورة الحركة الجوية لحظة الخطأ وتتحقق منه.': 'Press “Position” to see the traffic picture at the moment of the error and check it.',
    'الوقت': 'Time', 'الطائرة': 'Aircraft', 'الخطأ': 'Error', 'المكان': 'Place', 'الموضع': 'Position', 'النتيجة الآلية من المحاكي': 'Automatic result from the simulator',
    'خصومات حسب الكفاءة': 'Deductions by competency', 'التنبيهات أثناء التمرين': 'Alerts during the exercise', 'عدد إرسالات المراقب': 'Controller transmissions',
    'أوامر صوتية مفهومة': 'Voice commands understood', 'تقييم المدرب (الكفاءات)': 'Instructor assessment (competencies)', 'النتيجة العامة للتمرين': 'Overall result of the exercise',
    'نقاط القوة': 'Strengths', 'مجالات التحسين (مع أمثلة: الوقت والنداء)': 'Areas to improve (with examples: time and call sign)', 'خطة المعالجة والمتابعة': 'Remedial and follow-up plan',
    'آخر تقييم': 'Last assessment', 'حفظ التقييم': 'Save assessment', 'الصفحة': 'Page', 'النمط': 'Mode', 'الأخطاء ومواضعها': 'Errors and positions', 'الخصومات/التنبيهات': 'Deductions / alerts',
    'النتيجة العامة': 'Overall result', 'التحسين': 'Improvement', 'خطة المعالجة': 'Remedial plan', 'المقيّم': 'Assessor', 'تقاريري': 'My reports',
    '051 — الدروس التأسيسية (Foundation)': '051 — Foundation lessons', '052 — Aerodrome TWR (مراقبة المطار)': '052 — Aerodrome TWR',
    '053 — APP (مراقبة الاقتراب الإجرائية)': '053 — APP (approach control procedural)', '054 — APS (مراقبة الاقتراب رادار)': '054 — APS (approach surveillance)',
    '054 — ACS (مراقبة المنطقة رادار)': '054 — ACS (area surveillance)', '055 — ACP (مراقبة المنطقة الإجرائية)': '055 — ACP (area control procedural)',
    '325 — OJTI (مدرب التدريب على رأس العمل)': '325 — OJTI (on-the-job training instructor)', 'OJTI Refresher — الدورة التنشيطية': 'OJTI Refresher — refresher course',
    'خدمات الملاحة الجوية السعودية (SANS)': 'Saudi Air Navigation Services (SANS)', 'الهيئة العامة للطيران المدني': 'General Authority of Civil Aviation (GACA)',
    'منظمة الطيران المدني الدولي (ICAO)': 'International Civil Aviation Organization (ICAO)', 'الاتحاد الدولي للنقل الجوي (IATA)': 'International Air Transport Association (IATA)',
    'بانتظار الاعتماد': 'awaiting approval', 'فعّال': 'active', 'موقوف': 'suspended', 'إلى': 'to', 'من': 'from', 'رد': 'Reply', 'رسالتك': 'your message',
  };
  const RULES = [[/(\d+)\s*متدرب/g, '$1 trainees'], [/(\d+)\s*جديدة/g, '$1 new'], [/(\d+)\s*جديد/g, '$1 new'], [/(\d+)\s*تقييم/g, '$1 ratings'], [/(\d+)\s*يوم/g, '$1 days'],
    [/(\d+)\s*بانتظار الاعتماد/g, '$1 awaiting approval'], [/(\d+)\s*طلب انضمام/g, '$1 join requests']];
  const keys = Object.keys(D).sort((a, b) => b.length - a.length);
  const LONG = keys.filter((k) => k.length >= 7);            // replaced wherever they appear
  const isAr = /[\u0600-\u06FF]/;
  const on = () => { try { return localStorage.getItem('b051-lang') === 'en'; } catch { return false; } };
  function tx(s) {
    if (!s || !isAr.test(s)) return s;
    const t = s.trim(); if (D[t]) return s.replace(t, D[t]);
    let out = s; for (const k of LONG) if (out.includes(k)) out = out.split(k).join(D[k]);
    // a word after a number: "3 متدرب", "1 جديدة"
    for (const [re, en] of RULES) out = out.replace(re, en);
    return out;
  }
  function walk(root) {
    if (!on() || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const v = tx(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    if (root.querySelectorAll) for (const el of root.querySelectorAll('[placeholder],[title],option')) {
      for (const a of ['placeholder', 'title']) { const v = el.getAttribute(a); if (v && isAr.test(v)) el.setAttribute(a, tx(v)); }
    }
  }
  window.adminEn = { tx, walk };
  // the panel and its pop-ups are translated as they are drawn
  const watch = (id) => { const el = document.getElementById(id); if (!el) return;
    new MutationObserver((ms) => { if (!on() || !/^#\/admin/.test(location.hash) && id === 'app') return; for (const m of ms) for (const x of m.addedNodes) walk(x.nodeType === 1 ? x : x.parentNode); }).observe(el, { childList: true, subtree: true }); };
  watch('app'); watch('modal');
  const c = window.confirm.bind(window), a = window.alert.bind(window), p = window.prompt.bind(window);
  window.confirm = (m) => c(on() ? tx(String(m)) : m);
  window.alert = (m) => a(on() ? tx(String(m)) : m);
  window.prompt = (m, d) => p(on() ? tx(String(m)) : m, d);
})();
