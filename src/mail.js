// Account e-mails: activation link and password-reset link.
// Sending uses Resend (https://resend.com) when the RESEND_API_KEY secret and MAIL_FROM variable are set.
// On a local test server (localhost) no e-mail is sent: the link is returned to the page instead, for testing.

export const BRAND = {
  // course trainees and public accounts now see the same neutral identity (the platform is not affiliated with any official body)
  saca: { short: 'ATC', name: 'منصة تدريب المراقبة الجوية', sub: 'ATC Training Portal' },
  public: { short: 'ATC', name: 'منصة تدريب المراقبة الجوية', sub: 'ATC Training Portal' },
};

const isLocal = (url) => ['localhost', '127.0.0.1'].includes(url.hostname);

export function mailReady(env, url) {
  return isLocal(url) || !!(env.RESEND_API_KEY && env.MAIL_FROM);
}

function layout(title, lines, button, link, note) {
  const p = lines.map((l) => `<p style="margin:0 0 12px;line-height:1.8">${l}</p>`).join('');
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><body style="margin:0;background:#f1f4f8;font-family:Tahoma,Arial,sans-serif;color:#0b2545">
<div style="max-width:520px;margin:24px auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #dde3ea">
<div style="background:#0b2545;color:#fff;padding:16px 20px;font-weight:bold;font-size:17px">${BRAND.public.name}</div>
<div style="padding:22px 20px"><h2 style="margin:0 0 14px;font-size:19px">${title}</h2>${p}
<p style="margin:20px 0"><a href="${link}" style="background:#e8743b;color:#fff;text-decoration:none;padding:11px 22px;border-radius:8px;font-weight:bold;display:inline-block">${button}</a></p>
<p style="font-size:12px;color:#5b6b7d;line-height:1.7;margin:0 0 6px">إذا لم يعمل الزر فانسخ هذا الرابط إلى المتصفح:</p>
<p style="font-size:12px;direction:ltr;text-align:left;word-break:break-all;margin:0 0 14px"><a href="${link}">${link}</a></p>
<p style="font-size:12px;color:#5b6b7d;line-height:1.7;margin:0">${note}</p></div></div></body></html>`;
}

// each e-mail carries Arabic first, then English
const EN = (t) => `<p dir="ltr" style="text-align:left;margin:0 0 12px;line-height:1.7;color:#33465e;font-family:Arial,sans-serif">${t}</p>`;
export function verifyMail(name, link) {
  return {
    subject: 'فعّل حسابك | Activate your account — ATC Training',
    html: layout('تأكيد البريد الإلكتروني · Confirm your e-mail', [`مرحباً ${esc(name)}،`, 'شكراً لتسجيلك. اضغط الزر لتأكيد بريدك وتفعيل حسابك.',
      EN(`Hello ${esc(name)}, thank you for registering. Press the button to confirm your e-mail and activate your account.`)],
      'تفعيل الحساب · Activate', link, 'الرابط صالح 24 ساعة ولمرة واحدة. إذا لم تسجّل أنت في المنصة فتجاهل هذه الرسالة.<br><span dir="ltr">The link works once, for 24 hours. If you did not register, ignore this e-mail.</span>'),
    text: `مرحباً ${name}،\nلتأكيد بريدك وتفعيل حسابك افتح الرابط التالي (صالح 24 ساعة):\n${link}\nإذا لم تسجّل أنت فتجاهل هذه الرسالة.\n\nHello ${name}, open this link to activate your account (valid 24 hours):\n${link}`,
  };
}

export function resetMail(name, link) {
  return {
    subject: 'إعادة تعيين كلمة المرور | Reset your password — ATC Training',
    html: layout('إعادة تعيين كلمة المرور · Password reset', [`مرحباً ${esc(name)}،`, 'وصلنا طلب لإعادة تعيين كلمة مرور حسابك. اضغط الزر لاختيار كلمة مرور جديدة.',
      EN(`Hello ${esc(name)}, we received a request to reset your password. Press the button to choose a new one.`)],
      'كلمة مرور جديدة · New password', link, 'الرابط صالح ساعة واحدة ولمرة واحدة. إذا لم تطلب ذلك فتجاهل الرسالة، وكلمة مرورك الحالية تبقى كما هي.<br><span dir="ltr">The link works once, for one hour. If you did not ask for this, ignore it: your password stays the same.</span>'),
    text: `مرحباً ${name}،\nلاختيار كلمة مرور جديدة افتح الرابط التالي (صالح ساعة واحدة):\n${link}\nإذا لم تطلب ذلك فتجاهل الرسالة.\n\nHello ${name}, open this link to choose a new password (valid one hour):\n${link}`,
  };
}

// the platform's answer to a «راسلنا» message, sent from the platform address, with the original message quoted
export function replyMail(name, subject, reply, original, at) {
  const q = (t) => esc(t).replace(/\n/g, '<br>');
  return {
    subject: `رد: ${subject || 'رسالتك إلى منصة تدريب المراقبة الجوية'} | Re: your message`,
    html: `<div style="font-family:Tahoma,Arial,sans-serif;line-height:1.8;color:#0b2545;max-width:600px">
<div dir="auto" style="white-space:normal">${q(reply)}</div>
<p style="margin:18px 0 4px;color:#5b6b7d;font-size:13px">— ${esc(BRAND.public.name)} · ATC Training Platform</p>
<div dir="auto" style="margin-top:16px;border-inline-start:3px solid #d9e1ec;padding:6px 12px;color:#5b6b7d;font-size:13px">
<div>${esc(name)} · ${esc(at)}</div><div>${q(original)}</div></div></div>`,
    text: `${reply}\n\n— ${BRAND.public.name} · ATC Training Platform\n\n> ${name} · ${at}\n> ${String(original).split('\n').join('\n> ')}`,
  };
}

export function contactMail(name, email, subject, message) {
  return {
    subject: `رسالة من الموقع: ${subject || name}`,
    html: `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.8"><h3 style="margin:0 0 10px">رسالة جديدة من نموذج «راسلنا»</h3>
<p><b>الاسم:</b> ${esc(name)}<br><b>البريد:</b> <span dir="ltr">${esc(email)}</span><br><b>الموضوع:</b> ${esc(subject || '—')}</p>
<div style="white-space:pre-wrap;background:#f4f7fb;border-radius:8px;padding:12px">${esc(message)}</div>
<p style="font-size:12px;color:#5b6b7d">للرد اضغط «رد» في بريدك، فيصل الرد إلى المرسل مباشرة.</p></div>`,
    text: `من: ${name} <${email}>\nالموضوع: ${subject || '—'}\n\n${message}`,
  };
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// returns { sent: true } or, on a local test server, { dev_link }
export async function sendMail(env, url, to, mail, link, replyTo, from) {
  if (isLocal(url) && !env.RESEND_API_KEY) return { dev_link: link };
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) throw new Error('MAIL_NOT_CONFIGURED');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: from || env.MAIL_FROM, to: [to], subject: mail.subject, html: mail.html, text: mail.text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) throw new Error('MAIL_SEND_FAILED ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return { sent: true };
}

// to the course instructors: someone joined with the course code, or asks to join and needs approval
export function enrollMail(staffName, who, course, kind, link) {
  const wait = kind === 'request';
  const ar = wait ? `طلب انضمام جديد إلى دورة «${esc(course)}» بانتظار اعتمادك.` : kind === 'claimed'
    ? `أكمل تسجيله في دورة «${esc(course)}» بعد أن أضفته إليها.` : `سجّل في دورة «${esc(course)}» برمز الدورة، ودخلها مباشرة.`;
  const en = wait ? `A new request to join “${esc(course)}” is waiting for your approval.` : kind === 'claimed'
    ? `has completed registration in “${esc(course)}”, which you added him to.` : `joined “${esc(course)}” with the course code and is in the course now.`;
  const lines = [`مرحباً ${esc(staffName)}،`, `<b>${esc(who.name)}</b>${who.emp_id ? ` (<span dir="ltr">${esc(who.emp_id)}</span>)` : ''} — ${ar}`,
    EN(wait ? en : `${esc(who.name)} ${en}`)];
  return {
    subject: wait ? `طلب انضمام بانتظار الاعتماد | Join request — ${course}` : `تسجيل جديد | New registration — ${course}`,
    html: layout(wait ? 'طلب انضمام · Join request' : 'تسجيل جديد · New registration', lines, wait ? 'اعتماد الطلب · Review' : 'المتدربون · Trainees', link,
      'وصلتك هذه الرسالة لأنك مدرب في هذه الدورة على المنصة.<br><span dir="ltr">You receive this because you are an instructor on this course.</span>'),
    text: `${staffName}،\n${who.name}${who.emp_id ? ' (' + who.emp_id + ')' : ''} — ${wait ? 'طلب انضمام بانتظار اعتمادك' : kind === 'claimed' ? 'أكمل تسجيله' : 'سجّل برمز الدورة'}: ${course}\n${link}`,
  };
}

// a message, referral or alert sent inside the portal: the e-mail says who sent it and links to it
export function portalMsgMail(name, m, link) {
  const kindAr = m.kind === 'alert' ? 'تنبيه' : m.kind === 'assign' ? 'إحالة لأداء تمرين' : 'رسالة';
  const kindEn = m.kind === 'alert' ? 'Alert' : m.kind === 'assign' ? 'Exercise to do' : 'Message';
  const body = esc(String(m.text || '').slice(0, 1200)).replace(/\n/g, '<br>');
  const lines = [`مرحباً ${esc(name)}،`, `${kindAr} من <b>${esc(m.sender)}</b> في البوابة: <b>${esc(m.subject)}</b>`,
    `<div style="border:1px solid #dbe1ec;border-radius:10px;padding:12px 14px;margin:6px 0" dir="auto">${body}</div>`,
    m.due ? `الموعد: <span dir="ltr">${esc(m.due)}</span>` : '', EN(`${kindEn} from ${esc(m.sender)}: ${esc(m.subject)}`)].filter(Boolean);
  return {
    subject: `${kindAr} | ${kindEn} — ${m.subject}`,
    html: layout(`${kindAr} · ${kindEn}`, lines, 'افتح في البوابة · Open in the portal', link,
      'وصلتك هذه الرسالة لأن لك حساباً في البوابة. للرد افتحها في البوابة.<br><span dir="ltr">Reply inside the portal.</span>'),
    text: `${name}،\n${kindAr} من ${m.sender}: ${m.subject}\n\n${m.text}\n\n${link}`,
  };
}


// an instructor registered someone by name and e-mail: the link opens the page to complete the details and activate
export function inviteMail(name, by, role, courses, link, days) {
  const ar = role === 'instructor' ? 'مدرباً' : 'متدرباً', en = role === 'instructor' ? 'an instructor' : 'a trainee';
  const cs = courses.length ? courses.map((c) => `«${esc(c)}»`).join('، ') : '';
  return {
    subject: 'دعوة لإكمال تسجيلك | Complete your registration — ATC Training',
    html: layout('دعوة للتسجيل · Registration invitation', [`مرحباً ${esc(name)}،`,
      `سجّلك <b>${esc(by)}</b> ${ar} في منصة تدريب المراقبة الجوية${cs ? ` في ${cs}` : ''}. اضغط الزر لإكمال بياناتك واختيار كلمة المرور وتفعيل حسابك.`,
      EN(`Hello ${esc(name)}, <b>${esc(by)}</b> registered you as ${en} on the ATC Training Platform${courses.length ? ` in ${courses.map((c) => '“' + esc(c) + '”').join(', ')}` : ''}. Press the button to complete your details, choose a password and activate your account.`)],
      'إكمال التسجيل · Complete registration', link, `الرابط صالح ${days} أيام ولمرة واحدة. إذا لم تكن تتوقع هذه الدعوة فتجاهل الرسالة.<br><span dir="ltr">The link works once, for ${days} days. If you did not expect this invitation, ignore it.</span>`),
    text: `مرحباً ${name}،\nسجّلك ${by} ${ar} في منصة تدريب المراقبة الجوية${cs ? ' في ' + courses.join('، ') : ''}.\nلإكمال بياناتك وتفعيل حسابك افتح الرابط (صالح ${days} أيام):\n${link}\n\nHello ${name}, ${by} registered you as ${en}. Complete your registration here (valid ${days} days):\n${link}`,
  };
}
