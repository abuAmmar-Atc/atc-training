// Account e-mails: activation link and password-reset link.
// Sending uses Resend (https://resend.com) when the RESEND_API_KEY secret and MAIL_FROM variable are set.
// On a local test server (localhost) no e-mail is sent: the link is returned to the page instead, for testing.

export const BRAND = {
  saca: { short: 'SACA', name: 'بوابة تدريب المراقبة الجوية', sub: 'ATC-UAS Training Center' },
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

export function verifyMail(name, link) {
  return {
    subject: 'فعّل حسابك في منصة تدريب المراقبة الجوية',
    html: layout('تأكيد البريد الإلكتروني', [`مرحباً ${esc(name)}،`, 'شكراً لتسجيلك. اضغط الزر لتأكيد بريدك وتفعيل حسابك.'],
      'تفعيل الحساب', link, 'الرابط صالح 24 ساعة ولمرة واحدة. إذا لم تسجّل أنت في المنصة فتجاهل هذه الرسالة.'),
    text: `مرحباً ${name}،\nلتأكيد بريدك وتفعيل حسابك افتح الرابط التالي (صالح 24 ساعة):\n${link}\nإذا لم تسجّل أنت فتجاهل هذه الرسالة.`,
  };
}

export function resetMail(name, link) {
  return {
    subject: 'إعادة تعيين كلمة المرور',
    html: layout('إعادة تعيين كلمة المرور', [`مرحباً ${esc(name)}،`, 'وصلنا طلب لإعادة تعيين كلمة مرور حسابك. اضغط الزر لاختيار كلمة مرور جديدة.'],
      'اختيار كلمة مرور جديدة', link, 'الرابط صالح ساعة واحدة ولمرة واحدة. إذا لم تطلب ذلك فتجاهل الرسالة، وكلمة مرورك الحالية تبقى كما هي.'),
    text: `مرحباً ${name}،\nلاختيار كلمة مرور جديدة افتح الرابط التالي (صالح ساعة واحدة):\n${link}\nإذا لم تطلب ذلك فتجاهل الرسالة.`,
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
export async function sendMail(env, url, to, mail, link, replyTo) {
  if (isLocal(url) && !env.RESEND_API_KEY) return { dev_link: link };
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) throw new Error('MAIL_NOT_CONFIGURED');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject: mail.subject, html: mail.html, text: mail.text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) throw new Error('MAIL_SEND_FAILED ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return { sent: true };
}
