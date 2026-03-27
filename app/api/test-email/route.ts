import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Add ?secret=YOUR_CRON_SECRET to test' }, { status: 401 });
  }

  const testEmail = request.nextUrl.searchParams.get('email');
  if (!testEmail) {
    return NextResponse.json({ error: 'Add &email=your@email.com to test' }, { status: 400 });
  }

  const config = {
    host: process.env.EMAIL_HOST || 'NOT SET',
    port: process.env.EMAIL_PORT || 'NOT SET',
    user: process.env.EMAIL_USER || 'NOT SET',
    pass: process.env.EMAIL_PASS ? `SET (${process.env.EMAIL_PASS.length} chars)` : 'NOT SET',
    from: process.env.EMAIL_FROM || 'NOT SET',
  };

  console.log('[Test Email] Config:', JSON.stringify(config, null, 2));

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp-relay.brevo.com',
      port: parseInt(process.env.EMAIL_PORT || '587', 10),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Verify connection first
    console.log('[Test Email] Verifying SMTP connection...');
    await transporter.verify();
    console.log('[Test Email] SMTP connection verified successfully!');

    // Send test email
    console.log(`[Test Email] Sending test email to: ${testEmail}`);
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'GovPrep AI <hradmin@neuralisitsolutions.com>',
      to: testEmail,
      subject: 'GovPrep AI - Email Test Successful!',
      html: `
        <div style="font-family:Arial;max-width:500px;margin:0 auto;padding:20px;">
          <h2 style="color:#FF9933;">GovPrep AI - Email Working!</h2>
          <p>If you see this email, your Brevo SMTP configuration is correct.</p>
          <p style="color:#138808;font-weight:bold;">Configuration:</p>
          <ul>
            <li>Host: ${config.host}</li>
            <li>Port: ${config.port}</li>
            <li>User: ${config.user}</li>
            <li>Pass: ${config.pass}</li>
          </ul>
          <p style="color:#64748B;font-size:12px;">Sent at: ${new Date().toISOString()}</p>
        </div>
      `,
    });

    console.log('[Test Email] Email sent! Message ID:', info.messageId);

    return NextResponse.json({
      success: true,
      message: `Test email sent to ${testEmail}`,
      messageId: info.messageId,
      config,
    });
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    const errStack = error instanceof Error ? error.stack : '';
    console.error('[Test Email] FAILED:', errMsg);
    console.error('[Test Email] Stack:', errStack);

    return NextResponse.json({
      success: false,
      error: errMsg,
      config,
      hint: errMsg.includes('auth')
        ? 'Authentication failed. Check EMAIL_USER and EMAIL_PASS in .env.local. For Brevo, EMAIL_USER should be your login email and EMAIL_PASS should be your SMTP key (not account password).'
        : errMsg.includes('connect')
        ? 'Cannot connect to SMTP server. Check EMAIL_HOST and EMAIL_PORT.'
        : 'Unknown error. Check the full error message above.',
    }, { status: 500 });
  }
}
