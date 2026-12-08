import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Send student registration details to the official admissions inbox
 * (admissions@vedancoschool.com) using configured SMTP credentials.
 */
export async function sendAdmissionEmail(enquiry) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT) || 587;
  const toEmail = (process.env.ADMISSIONS_EMAIL || 'admissions@vedancoschool.com').trim();

  if (!user || !pass) {
    return { sent: false, reason: 'SMTP_USER / SMTP_PASS not configured' };
  }

  try {
    const transportConfig = host
      ? {
          host,
          port,
          secure: port === 465,
          auth: { user, pass },
        }
      : {
          service: process.env.SMTP_SERVICE || 'gmail',
          auth: { user, pass },
        };

    const transporter = nodemailer.createTransport(transportConfig);

    const subject = `New Registration — ${enquiry.course} (${enquiry.applicationId}) — ${enquiry.fullName}`;
    const textBody = [
      `New Registration — VEDANCO SCHOOL OF STUDIES`,
      `==========================================`,
      `Application ID: ${enquiry.applicationId}`,
      `Course: ${enquiry.course} (${enquiry.fee} · ${enquiry.duration} · ${enquiry.mode})`,
      `Full Name: ${enquiry.fullName}`,
      `Email: ${enquiry.email}`,
      `Mobile / WhatsApp: ${enquiry.phone}`,
      `City: ${enquiry.city}`,
      `Background: ${enquiry.background}`,
      `Learning Goal / Notes: ${enquiry.notes || 'N/A'}`,
      `Submitted At: ${new Date().toISOString()}`,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d9ceb2; border-radius: 12px; overflow: hidden; background: #fffbf2; color: #193c24;">
        <div style="background: #193c24; color: #fefaee; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px;">VEDANCO SCHOOL OF STUDIES</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #c7e8c2;">New Admission Registration Received</p>
        </div>
        <div style="padding: 24px;">
          <p style="margin: 0 0 16px; font-size: 14px;">
            <strong>Application ID:</strong>
            <span style="background: #264a24; color: #fefaee; padding: 4px 10px; border-radius: 6px; font-family: monospace;">${escapeHtml(enquiry.applicationId)}</span>
          </p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>Course</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.course)} (${escapeHtml(enquiry.fee)} · ${escapeHtml(enquiry.duration)} · ${escapeHtml(enquiry.mode)})</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>Full Name</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.fullName)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>Email</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.email)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>Mobile / WhatsApp</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.phone)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>City</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.city)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;"><strong>Background</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #e6dec3;">${escapeHtml(enquiry.background)}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Notes</strong></td><td style="padding: 8px 0;">${escapeHtml(enquiry.notes || 'N/A')}</td></tr>
          </table>
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || `"VEDANCO SCHOOL OF STUDIES" <${user}>`,
      to: toEmail,
      replyTo: enquiry.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return { sent: true, messageId: info.messageId };
  } catch (err) {
    console.warn('Admission email warning:', err.message);
    return { sent: false, reason: err.message };
  }
}
