import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp-relay.brevo.com',
  port: parseInt(process.env.EMAIL_PORT || '587', 10),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendWelcomeEmail(to: string, name: string): Promise<boolean> {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'GovPrep AI <hradmin@neuralisitsolutions.com>',
      to,
      subject: 'Welcome to GovPrep AI - Your UPSC Prep Just Got Smarter!',
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f5f5f5;font-family:Arial,sans-serif;">
<div style="max-width:600px;margin:0 auto;background:white;">
  <div style="background:linear-gradient(135deg,#FF9933,#138808);padding:30px;text-align:center;">
    <h1 style="color:white;margin:0;font-size:28px;">GovPrep AI</h1>
    <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;">AI-Powered Current Affairs</p>
  </div>
  <div style="padding:30px;">
    <h2 style="color:#1e293b;margin-top:0;">Welcome aboard, ${name || 'Aspirant'}! 🎯</h2>
    <p style="color:#475569;line-height:1.7;">You've taken a smart step in your preparation journey. GovPrep AI delivers daily current affairs that are specifically curated for UPSC and government exams.</p>
    <h3 style="color:#FF9933;">Here's what you'll get every morning at 7 AM:</h3>
    <ul style="color:#475569;line-height:2;">
      <li>Top 5 current affairs with UPSC analysis</li>
      <li>GS Paper-wise tagging for each article</li>
      <li>Probable exam questions</li>
      <li>Daily PDF compilation link</li>
      <li>Previous year question connections</li>
    </ul>
    <div style="background:#FFF7ED;border-left:4px solid #FF9933;padding:15px;margin:20px 0;border-radius:0 8px 8px 0;">
      <p style="margin:0;color:#9a3412;"><strong>Pro Tip:</strong> The most successful aspirants read current affairs every single day. We'll make sure you never miss a day!</p>
    </div>
    <div style="text-align:center;margin:30px 0;">
      <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai'}" style="background:#FF9933;color:white;padding:14px 32px;text-decoration:none;border-radius:8px;font-weight:bold;display:inline-block;">Start Reading Today's Affairs</a>
    </div>
  </div>
  <div style="background:#f8fafc;padding:20px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">GovPrep AI | AI-Powered Current Affairs for Government Exams</p>
    <p style="color:#94a3b8;font-size:11px;margin:8px 0 0;">
      <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai'}/api/unsubscribe?email=${encodeURIComponent(to)}" style="color:#94a3b8;">Unsubscribe</a>
    </p>
  </div>
</div>
</body>
</html>`,
    });
    return true;
  } catch (error) {
    console.error('Welcome email error:', error);
    return false;
  }
}

export async function sendDailyDigest(
  to: string,
  articles: Array<{ title: string; summary: string; slug: string }>,
  pdfDate: string
): Promise<boolean> {
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai';
    const articlesHtml = articles
      .map(
        (a) => `
      <div style="border-bottom:1px solid #e2e8f0;padding:15px 0;">
        <h3 style="color:#1e293b;margin:0 0 8px;font-size:16px;">
          <a href="${siteUrl}/articles/${a.slug}" style="color:#1e293b;text-decoration:none;">${a.title}</a>
        </h3>
        <p style="color:#64748b;margin:0;font-size:14px;line-height:1.5;">${a.summary}</p>
      </div>`
      )
      .join('');

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'GovPrep AI <hradmin@neuralisitsolutions.com>',
      to,
      subject: `Today's Current Affairs - GovPrep AI | ${pdfDate}`,
      html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f5f5f5;font-family:Arial,sans-serif;">
<div style="max-width:600px;margin:0 auto;background:white;">
  <div style="background:linear-gradient(135deg,#FF9933,#138808);padding:24px;text-align:center;">
    <h1 style="color:white;margin:0;font-size:24px;">GovPrep AI - Daily Digest</h1>
    <p style="color:rgba(255,255,255,0.9);margin:6px 0 0;font-size:14px;">${pdfDate}</p>
  </div>
  <div style="padding:24px;">
    <h2 style="color:#1e293b;margin-top:0;font-size:20px;">Today's Top Current Affairs</h2>
    ${articlesHtml}
    <div style="text-align:center;margin:24px 0;">
      <a href="${siteUrl}/daily-pdf" style="background:#138808;color:white;padding:12px 28px;text-decoration:none;border-radius:8px;font-weight:bold;display:inline-block;">Download Today's PDF</a>
    </div>
    <div style="text-align:center;">
      <a href="${siteUrl}/quiz" style="background:#FF9933;color:white;padding:12px 28px;text-decoration:none;border-radius:8px;font-weight:bold;display:inline-block;">Take Today's Quiz</a>
    </div>
  </div>
  <div style="background:#f8fafc;padding:16px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:11px;margin:0;">
      <a href="${siteUrl}/api/unsubscribe?email=${encodeURIComponent(to)}" style="color:#94a3b8;">Unsubscribe</a> |
      <a href="${siteUrl}" style="color:#94a3b8;">Visit GovPrep AI</a>
    </p>
  </div>
</div>
</body>
</html>`,
    });
    return true;
  } catch (error) {
    console.error('Daily digest email error:', error);
    return false;
  }
}
