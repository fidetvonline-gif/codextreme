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

  // Notification endpoint for emails
  app.post('/api/notify-admin', async (req, res) => {
    const { type, data } = req.body;
    const targetEmail = process.env.SMTP_FROM || 'codextremeng@gmail.com';

    console.log(`[Notification] ${type} received for email sending`);

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.ethereal.email',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER || 'placeholder@example.com',
          pass: process.env.SMTP_PASS || 'placeholder_pass',
        },
      });

      const subject = type === 'admission' ? 'New Admission Application' : 'New Contact Message';
      const htmlContent = `
        <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #000;">${subject}</h2>
          <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <pre>${JSON.stringify(data, null, 2)}</pre>
          </div>
          <p style="font-size: 12px; color: #999;">CodeXtreme ICT Academy System Notification</p>
        </div>
      `;

      if (process.env.SMTP_USER && process.env.SMTP_USER !== 'placeholder@example.com') {
        await transporter.sendMail({
          from: `"CodeXtreme System" <${process.env.SMTP_USER}>`,
          to: targetEmail,
          subject: subject,
          html: htmlContent,
        });
        console.log('✓ Email sent successfully');
      } else {
        console.log('--- EMAIL SIMULATION ---');
        console.log('To:', targetEmail);
        console.log('Subject:', subject);
        console.log('Content:', data);
        console.log('------------------------');
      }

      res.json({ success: true });
    } catch (error: any) {
      console.error('Email sending failed:', error.message);
      res.status(500).json({ error: 'Failed to send email' });
    }
  });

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
