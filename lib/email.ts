import nodemailer from 'nodemailer';

function createTransporter() {
  const host = process.env.EMAIL_HOST || 'smtp-relay.brevo.com';
  const port = parseInt(process.env.EMAIL_PORT || '587', 10);
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  console.log(`[Email] Creating transporter: host=${host}, port=${port}, user=${user ? user.substring(0, 5) + '***' : 'NOT SET'}, pass=${pass ? '***SET***' : 'NOT SET'}`);

  return nodemailer.createTransport({
    host,
    port,
    secure: false,
    auth: {
      user,
      pass,
    },
  });
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://govprep.ai';

export async function sendWelcomeEmail(to: string, name: string): Promise<boolean> {
  try {
    console.log(`[Email] Preparing welcome email for: ${to}`);
    const transporter = createTransporter();
    const fromAddress = process.env.EMAIL_FROM || 'GovPrep AI <hradmin@neuralisitsolutions.com>';

    await transporter.sendMail({
      from: fromAddress,
      to,
      subject: 'Welcome to GovPrep AI - Your UPSC Prep Just Got Smarter!',
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to GovPrep AI</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;">
    <tr>
      <td align="center" style="padding:24px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0A0F2C 0%,#1a237e 100%);padding:40px 32px;text-align:center;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <div style="display:inline-block;background:linear-gradient(135deg,#FF9933,#FFD700);width:56px;height:56px;border-radius:14px;line-height:56px;text-align:center;">
                      <span style="color:#FFFFFF;font-size:28px;font-weight:bold;">G</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:16px;">
                    <h1 style="margin:0;color:#FFFFFF;font-size:26px;font-weight:800;letter-spacing:-0.5px;">GovPrep AI</h1>
                    <p style="margin:6px 0 0;color:rgba(255,255,255,0.7);font-size:14px;">AI-Powered Current Affairs for Government Exams</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Welcome Message -->
          <tr>
            <td style="padding:36px 32px 24px;">
              <h2 style="margin:0 0 8px;color:#0F172A;font-size:24px;font-weight:700;">Welcome aboard, ${name || 'Aspirant'}!</h2>
              <p style="margin:0;color:#64748B;font-size:15px;line-height:1.7;">
                You&rsquo;ve taken a smart step in your preparation journey. GovPrep AI uses artificial intelligence to deliver daily current affairs that are specifically curated and analysed for UPSC and government examinations.
              </p>
            </td>
          </tr>

          <!-- What You'll Receive -->
          <tr>
            <td style="padding:0 32px 32px;">
              <h3 style="margin:0 0 16px;color:#FF9933;font-size:17px;font-weight:700;">Here&rsquo;s what you&rsquo;ll receive every day:</h3>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding:12px 16px;background:#FFF7ED;border-radius:10px;margin-bottom:8px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:top;padding-right:12px;font-size:20px;">&#9728;&#65039;</td>
                        <td>
                          <strong style="color:#0F172A;font-size:14px;">Morning Current Affairs Digest</strong>
                          <p style="margin:4px 0 0;color:#64748B;font-size:13px;">Top 5 articles with UPSC analysis delivered at 7 AM</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                <tr>
                  <td style="padding:12px 16px;background:#F0FDF4;border-radius:10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:top;padding-right:12px;font-size:20px;">&#128196;</td>
                        <td>
                          <strong style="color:#0F172A;font-size:14px;">Daily PDF Compilation</strong>
                          <p style="margin:4px 0 0;color:#64748B;font-size:13px;">Download and read offline &ndash; perfect for revision</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                <tr>
                  <td style="padding:12px 16px;background:#FFF7ED;border-radius:10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:top;padding-right:12px;font-size:20px;">&#127919;</td>
                        <td>
                          <strong style="color:#0F172A;font-size:14px;">UPSC-Focused Analysis</strong>
                          <p style="margin:4px 0 0;color:#64748B;font-size:13px;">GS Paper tagging, Prelims &amp; Mains relevance for every article</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr><td style="height:8px;"></td></tr>
                <tr>
                  <td style="padding:12px 16px;background:#F0FDF4;border-radius:10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:top;padding-right:12px;font-size:20px;">&#128221;</td>
                        <td>
                          <strong style="color:#0F172A;font-size:14px;">Daily Quiz Notification</strong>
                          <p style="margin:4px 0 0;color:#64748B;font-size:13px;">Test your knowledge with 10 MCQs based on today&rsquo;s news</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Pro Tip -->
          <tr>
            <td style="padding:0 32px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background:#FFF7ED;border-left:4px solid #FF9933;padding:16px 20px;border-radius:0 10px 10px 0;">
                    <p style="margin:0;color:#9A3412;font-size:14px;line-height:1.6;">
                      <strong>Pro Tip:</strong> The most successful UPSC aspirants read current affairs every single day without fail. We&rsquo;ll make sure you never miss a day!
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td align="center" style="padding:0 32px 40px;">
              <a href="${siteUrl}" style="display:inline-block;background:linear-gradient(135deg,#FF9933,#E88A2D);color:#FFFFFF;padding:16px 40px;text-decoration:none;border-radius:10px;font-weight:700;font-size:16px;letter-spacing:0.3px;box-shadow:0 4px 14px rgba(255,153,51,0.4);">
                Start Reading Today&rsquo;s Affairs
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8FAFC;padding:24px 32px;border-top:1px solid #E2E8F0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <p style="margin:0;color:#64748B;font-size:13px;font-weight:600;">GovPrep AI</p>
                    <p style="margin:6px 0 0;color:#94A3B8;font-size:12px;">AI-Powered Current Affairs for Government Exams</p>
                    <p style="margin:16px 0 0;color:#94A3B8;font-size:11px;">
                      <a href="${siteUrl}/api/unsubscribe?email=${encodeURIComponent(to)}" style="color:#94A3B8;text-decoration:underline;">Unsubscribe</a>
                      &nbsp;&middot;&nbsp;
                      <a href="${siteUrl}" style="color:#94A3B8;text-decoration:underline;">Visit Website</a>
                    </p>
                    <p style="margin:8px 0 0;color:#CBD5E1;font-size:10px;">&copy; ${new Date().getFullYear()} GovPrep AI. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    });

    console.log(`[Email] Welcome email SENT successfully to: ${to}`);
    return true;
  } catch (error) {
    console.error(`[Email] Welcome email FAILED for ${to}:`, error);
    return false;
  }
}

export async function sendDailyDigest(
  to: string,
  name: string,
  articles: Array<{
    title: string;
    summary: string;
    slug: string;
    category?: string;
    gsPapers?: string[];
    prelimsRelevance?: string;
    mainsRelevance?: string;
  }>,
  pdfDate: string,
  pdfAvailable: boolean
): Promise<boolean> {
  try {
    console.log(`[Email] Preparing daily digest for: ${to}`);
    const transporter = createTransporter();
    const fromAddress = process.env.EMAIL_FROM || 'GovPrep AI <hradmin@neuralisitsolutions.com>';

    const categoryColors: Record<string, string> = {
      polity: '#7C3AED',
      economy: '#2563EB',
      environment: '#138808',
      science: '#0891B2',
      international: '#DC2626',
      defence: '#475569',
      'art-culture': '#DB2777',
    };

    const categoryLabels: Record<string, string> = {
      polity: 'Polity',
      economy: 'Economy',
      environment: 'Environment',
      science: 'Science & Tech',
      international: 'International',
      defence: 'Defence',
      'art-culture': 'Art & Culture',
    };

    const articlesHtml = articles.length > 0
      ? articles.map((a, i) => {
          const catColor = categoryColors[a.category || ''] || '#FF9933';
          const catLabel = categoryLabels[a.category || ''] || 'General';
          const gsTag = a.gsPapers && a.gsPapers.length > 0 ? a.gsPapers[0] : '';
          const relevance = a.prelimsRelevance ? 'Prelims' : a.mainsRelevance ? 'Mains' : '';

          return `
          <tr>
            <td style="padding:16px 20px;background:#F8FAFC;border-radius:12px;margin-bottom:12px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-bottom:10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="background:#0A0F2C;color:#FFFFFF;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:700;">${i + 1}</td>
                        <td style="padding-left:8px;">
                          <span style="display:inline-block;background:${catColor};color:#FFFFFF;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:600;">${catLabel}</span>
                        </td>
                        ${gsTag ? `<td style="padding-left:6px;"><span style="display:inline-block;background:#0A0F2C;color:#FFFFFF;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:600;">${gsTag}</span></td>` : ''}
                        ${relevance ? `<td style="padding-left:6px;"><span style="display:inline-block;background:#138808;color:#FFFFFF;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:600;">${relevance}</span></td>` : ''}
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td>
                    <a href="${siteUrl}/articles/${a.slug}" style="color:#FF9933;font-size:16px;font-weight:700;text-decoration:none;line-height:1.4;">${a.title}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:6px;">
                    <p style="margin:0;color:#64748B;font-size:13px;line-height:1.6;">${a.summary.substring(0, 160)}...</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:12px;">
                    <a href="${siteUrl}/articles/${a.slug}" style="display:inline-block;background:#FF9933;color:#FFFFFF;padding:8px 20px;border-radius:6px;font-size:12px;font-weight:600;text-decoration:none;">Read Full Article</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="height:12px;"></td></tr>`;
        }).join('')
      : `<tr>
          <td style="padding:24px;background:#FFF7ED;border-radius:12px;text-align:center;">
            <p style="margin:0;color:#9A3412;font-size:14px;">Fresh articles are being prepared and will be available shortly. Visit our website for the latest updates!</p>
          </td>
        </tr>`;

    const pdfSection = pdfAvailable
      ? `<tr>
          <td style="padding:20px;background:linear-gradient(135deg,#FFF7ED,#FEF3C7);border-radius:12px;text-align:center;">
            <p style="margin:0 0 4px;font-size:20px;">&#128196;</p>
            <h3 style="margin:0 0 8px;color:#0F172A;font-size:16px;font-weight:700;">Today&rsquo;s PDF Compilation</h3>
            <p style="margin:0 0 14px;color:#64748B;font-size:13px;">${pdfDate} &ndash; All articles in one PDF</p>
            <a href="${siteUrl}/daily-pdf" style="display:inline-block;background:#138808;color:#FFFFFF;padding:10px 28px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;">Download PDF</a>
          </td>
        </tr>
        <tr><td style="height:16px;"></td></tr>`
      : '';

    await transporter.sendMail({
      from: fromAddress,
      to,
      subject: `Good Morning! Today's Current Affairs - ${pdfDate} | GovPrep AI`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daily Current Affairs - ${pdfDate}</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;">
    <tr>
      <td align="center" style="padding:24px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0A0F2C 0%,#1a237e 100%);padding:32px;text-align:center;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <div style="display:inline-block;background:linear-gradient(135deg,#FF9933,#FFD700);width:44px;height:44px;border-radius:11px;line-height:44px;text-align:center;">
                      <span style="color:#FFFFFF;font-size:22px;font-weight:bold;">G</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:12px;">
                    <h1 style="margin:0;color:#FFFFFF;font-size:22px;font-weight:800;">GovPrep AI - Daily Digest</h1>
                    <p style="margin:8px 0 0;color:rgba(255,255,255,0.7);font-size:13px;">${pdfDate}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:32px 32px 16px;">
              <h2 style="margin:0 0 6px;color:#0F172A;font-size:22px;font-weight:700;">Good Morning, ${name || 'Aspirant'}!</h2>
              <p style="margin:0;color:#64748B;font-size:14px;line-height:1.6;">
                Here are today&rsquo;s most important current affairs for your UPSC preparation.
              </p>
            </td>
          </tr>

          <!-- Articles -->
          <tr>
            <td style="padding:8px 32px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                ${articlesHtml}
              </table>
            </td>
          </tr>

          <!-- Quick Fact -->
          <tr>
            <td style="padding:0 32px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background:linear-gradient(135deg,#EEF2FF,#E0E7FF);border-radius:12px;padding:20px;text-align:center;">
                    <p style="margin:0 0 4px;font-size:18px;">&#128161;</p>
                    <h3 style="margin:0 0 8px;color:#3730A3;font-size:14px;font-weight:700;">Today&rsquo;s Quick Fact</h3>
                    <p style="margin:0;color:#4338CA;font-size:13px;line-height:1.5;">India has the largest number of government exam aspirants in the world, with over 3 crore candidates appearing for various competitive exams annually.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="height:4px;"></td></tr>

          <!-- Quiz Reminder -->
          <tr>
            <td style="padding:0 32px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background:linear-gradient(135deg,#FFF7ED,#FEF3C7);border-radius:12px;padding:20px;text-align:center;">
                    <p style="margin:0 0 4px;font-size:18px;">&#128221;</p>
                    <h3 style="margin:0 0 6px;color:#92400E;font-size:14px;font-weight:700;">Have you taken today&rsquo;s quiz?</h3>
                    <p style="margin:0 0 14px;color:#B45309;font-size:13px;">Test your knowledge with 10 MCQs based on today&rsquo;s news!</p>
                    <a href="${siteUrl}/quiz" style="display:inline-block;background:#FF9933;color:#FFFFFF;padding:10px 28px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;">Take Today&rsquo;s Quiz</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="height:4px;"></td></tr>

          <!-- PDF Download -->
          ${pdfSection}

          <!-- Motivation -->
          <tr>
            <td style="padding:8px 32px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background:#F0FDF4;border-left:4px solid #138808;padding:16px 20px;border-radius:0 10px 10px 0;">
                    <p style="margin:0;color:#166534;font-size:14px;font-weight:600;font-style:italic;">
                      &ldquo;Study hard, success is yours! Consistency in reading current affairs is the key to cracking any competitive exam.&rdquo;
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8FAFC;padding:24px 32px;border-top:1px solid #E2E8F0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <p style="margin:0;color:#64748B;font-size:13px;font-weight:600;">GovPrep AI</p>
                    <p style="margin:6px 0 0;color:#94A3B8;font-size:12px;">AI-Powered Current Affairs for Government Exams</p>
                    <p style="margin:16px 0 0;color:#94A3B8;font-size:11px;">
                      <a href="${siteUrl}/api/unsubscribe?email=${encodeURIComponent(to)}" style="color:#94A3B8;text-decoration:underline;">Unsubscribe</a>
                      &nbsp;&middot;&nbsp;
                      <a href="${siteUrl}" style="color:#94A3B8;text-decoration:underline;">Visit Website</a>
                      &nbsp;&middot;&nbsp;
                      <a href="${siteUrl}/quiz" style="color:#94A3B8;text-decoration:underline;">Daily Quiz</a>
                    </p>
                    <p style="margin:8px 0 0;color:#CBD5E1;font-size:10px;">&copy; ${new Date().getFullYear()} GovPrep AI. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    });

    console.log(`[Email] Daily digest SENT successfully to: ${to}`);
    return true;
  } catch (error) {
    console.error(`[Email] Daily digest FAILED for ${to}:`, error);
    return false;
  }
}
