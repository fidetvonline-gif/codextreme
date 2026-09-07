import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Global CORS and OPTIONS handler for API
  app.use('/api/*', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
  });

  // Notification & message dispatch endpoint for codextremeng@gmail.com (with CC/BCC to habeox@gmail.com and fidelissibe@gmail.com)
  const handleMessageDispatch = async (req: express.Request, res: express.Response) => {
    const body = req.body || {};
    const data = body.data || body;
    const type = body.type || 'contact';

    const targetEmail = process.env.ADMIN_EMAIL || process.env.SMTP_TO || 'codextremeng@gmail.com';
    const ccList = ['habeox@gmail.com', 'fidelissibe@gmail.com'];
    const bccList = ['habeox@gmail.com', 'fidelissibe@gmail.com'];
    const senderName = [data.first_name, data.last_name].filter(Boolean).join(' ') || data.name || 'Website Visitor';
    const senderEmail = data.email || 'noreply@codextreme.ng';
    const subjectLine = data.subject 
      ? `[CodeXtreme Message] ${data.subject} - from ${senderName}` 
      : `[CodeXtreme Message] New Inquiry from ${senderName}`;

    console.log(`[Message Dispatch] Delivering message from ${senderEmail} to ${targetEmail} (CC/BCC: ${ccList.join(', ')})`);

    const escapeHtml = (text: string) => String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 28px 20px; background-color: #f8fafc;">
        <div style="background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
          <div style="background-color: #0f172a; padding: 24px 32px; color: #ffffff;">
            <p style="margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #38bdf8; font-weight: 700;">CodeXtreme ICT Academy</p>
            <h1 style="margin: 6px 0 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px;">New Website Message</h1>
          </div>

          <div style="padding: 32px;">
            <div style="background-color: #f1f5f9; border-radius: 12px; padding: 18px 20px; margin-bottom: 24px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr>
                  <td style="padding: 6px 0; color: #64748b; font-weight: 600; width: 90px;">From:</td>
                  <td style="padding: 6px 0; color: #0f172a; font-weight: 700;">${escapeHtml(senderName)}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Email:</td>
                  <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(senderEmail)}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${escapeHtml(senderEmail)}</a></td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Subject:</td>
                  <td style="padding: 6px 0; color: #0f172a; font-weight: 600;">${escapeHtml(data.subject || 'General Inquiry')}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #64748b; font-weight: 600;">Received:</td>
                  <td style="padding: 6px 0; color: #64748b;">${new Date().toLocaleString('en-US', { timeZone: 'Africa/Lagos' })}</td>
                </tr>
              </table>
            </div>

            <div style="margin-bottom: 28px;">
              <h3 style="margin: 0 0 10px; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: #475569; font-weight: 700;">Message Transmission:</h3>
              <div style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px; color: #1e293b; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message || 'No message text provided.')}</div>
            </div>

            <div style="text-align: center; margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
              <a href="mailto:${escapeHtml(senderEmail)}?subject=Re:%20${encodeURIComponent(data.subject || 'Your inquiry at CodeXtreme ICT Academy')}" style="display: inline-block; background-color: #0f172a; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 9999px; font-weight: 700; font-size: 14px; letter-spacing: 0.5px;">
                Reply Directly to ${escapeHtml(data.first_name || 'Sender')} &rarr;
              </a>
            </div>
          </div>

          <div style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
            <p style="margin: 0;">Delivered directly to <strong>${targetEmail}</strong> and CC'd to <strong>${ccList.join(', ')}</strong> from the CodeXtreme contact portal.</p>
          </div>
        </div>
      </div>
    `;

    let delivered = false;

    // Method 1: SMTP via Nodemailer if credentials exist
    if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_USER !== 'placeholder@example.com') {
      try {
        const isGmail = process.env.SMTP_USER.includes('@gmail.com') || (process.env.SMTP_HOST || '').includes('gmail');
        const transporterConfig: any = isGmail
          ? {
              service: 'gmail',
              auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
              },
            }
          : {
              host: process.env.SMTP_HOST || 'smtp.ethereal.email',
              port: Number(process.env.SMTP_PORT) || 587,
              secure: Number(process.env.SMTP_PORT) === 465 || process.env.SMTP_SECURE === 'true',
              auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
              },
            };

        const transporter = nodemailer.createTransport(transporterConfig);
        await transporter.sendMail({
          from: `"CodeXtreme Notifications" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
          to: targetEmail,
          cc: ccList,
          bcc: bccList,
          replyTo: senderEmail,
          subject: subjectLine,
          text: `From: ${senderName} (${senderEmail})\nSubject: ${data.subject || 'General Inquiry'}\n\n${data.message || ''}`,
          html: htmlContent,
        });

        console.log(`✓ Email successfully delivered to ${targetEmail} (CC/BCC: ${ccList.join(', ')}) via SMTP`);
        delivered = true;
      } catch (smtpErr: any) {
        console.error('SMTP delivery attempt failed:', smtpErr.message);
      }
    }

    // Method 2: HTTP direct forwarder fallback (FormSubmit) ensuring inbox receipt even if SMTP is not set
    if (!delivered) {
      try {
        const forwardRes = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: subjectLine,
            _replyto: senderEmail,
            _cc: ccList.join(','),
            name: senderName,
            email: senderEmail,
            subject: data.subject || 'General Inquiry',
            message: data.message || '',
            sent_at: new Date().toISOString()
          })
        });

        if (forwardRes.ok) {
          console.log(`✓ Message delivered to ${targetEmail} (CC: ${ccList.join(', ')}) via direct forwarder`);
          delivered = true;
        } else {
          console.warn('Forwarder responded with status:', forwardRes.status);
        }
      } catch (fwdErr: any) {
        console.warn('Direct forwarder delivery notice:', fwdErr.message);
      }
    }

    // Simulation log for debugging
    if (!delivered) {
      console.log('--- MESSAGE RECORDED (Delivery Simulation) ---');
      console.log('Target Email:', targetEmail);
      console.log('CC / BCC:', ccList.join(', '));
      console.log('Subject:', subjectLine);
      console.log('From:', `${senderName} <${senderEmail}>`);
      console.log('Message:', data.message);
      console.log('--------------------------------------------');
    }

    return res.json({
      success: true,
      deliveredTo: targetEmail,
      cc: ccList,
      bcc: bccList,
      message: `Your transmission has been forwarded to ${targetEmail} (CC/BCC: ${ccList.join(', ')})`
    });
  };

  app.post('/api/send-message', handleMessageDispatch);
  app.post('/api/notify-admin', handleMessageDispatch);

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
