import crypto from 'node:crypto';
import path from 'node:path';
import dotenv from 'dotenv';
import express, {type NextFunction, type Request, type Response} from 'express';
import nodemailer from 'nodemailer';
import {
  bootstrapAdminPasscode,
  createSessionToken,
  deleteInquiry,
  isAdminClaimed,
  isAdminReady,
  isEnvAdminConfigured,
  listInquiries,
  saveInquiry,
  updateInquiryStatus,
  verifyAdminPasscode,
  verifySessionToken,
  type EmailDeliveryInfo,
  type InquiryStatus,
} from './server/inquiryStore.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const app = express();
app.set('trust proxy', true);
app.use(express.json({limit: '64kb'}));

app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple sliding-window in-memory rate limiter for abuse protection
interface RateEntry {
  count: number;
  resetAt: number;
}
const rateBuckets = new Map<string, RateEntry>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(key, {count: 1, resetAt: now + windowMs});
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSmtpConfigStatus() {
  const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'AGENCY_INQUIRY_EMAIL'] as const;
  const missing = required.filter((key) => !process.env[key]?.trim());
  return {
    smtpConfigured: missing.length === 0,
    agencyEmailConfigured: Boolean(process.env.AGENCY_INQUIRY_EMAIL?.trim()),
    missingEmailEnvVars: missing,
  };
}

function cleanField(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({error: 'Authentication required.'});
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifySessionToken(token, SESSION_SECRET)) {
    res.status(401).json({error: 'Session expired or invalid.'});
    return;
  }
  next();
}

// Public non-secret configuration status
app.get('/api/system/status', (_req: Request, res: Response) => {
  const emailStatus = getSmtpConfigStatus();
  res.json({
    ...emailStatus,
    storageMode: 'server-json',
    adminEnvConfigured: isEnvAdminConfigured(),
    adminClaimed: isAdminClaimed(),
  });
});

// Client Project Inquiry submission endpoint
app.post('/api/inquiries', async (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`inquiry:${ip}`, 6, 15 * 60 * 1000)) {
    res.status(429).json({
      error: 'Too many inquiry submissions from this connection. Please wait 15 minutes and try again.',
    });
    return;
  }

  const body = req.body as Record<string, unknown>;

  // Honeypot anti-spam trap
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
    res.status(400).json({error: 'Invalid submission detected.'});
    return;
  }

  const fullName = cleanField(body.fullName, 120);
  const businessName = cleanField(body.businessName, 140);
  const email = cleanField(body.email, 160);
  const whatsapp = cleanField(body.whatsapp, 40);
  const country = cleanField(body.country, 80);
  const serviceCategory = cleanField(body.serviceCategory, 140);
  const projectType = cleanField(body.projectType, 140);
  const description = cleanField(body.description, 3000);
  const videoFormat = cleanField(body.videoFormat, 120);
  const budget = cleanField(body.budget, 120);
  const additionalRequirements = cleanField(body.additionalRequirements, 1500);

  const errors: Record<string, string> = {};
  if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (businessName.length < 1) errors.businessName = 'Please enter your business or brand name.';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (whatsapp.replace(/[^\d+]/g, '').length < 6) {
    errors.whatsapp = 'Please enter a valid WhatsApp number with country code.';
  }
  if (country.length < 2) errors.country = 'Please enter your country.';
  if (!serviceCategory) errors.serviceCategory = 'Please select a required advertising service.';
  if (!projectType) errors.projectType = 'Please select or specify the project type.';
  if (description.length < 15) {
    errors.description = 'Please describe your project in at least 15 characters.';
  }
  if (!videoFormat) errors.videoFormat = 'Please select a preferred video format.';

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: errors,
    });
    return;
  }

  const smtpStatus = getSmtpConfigStatus();
  let emailDelivery: EmailDeliveryInfo = {
    status: 'not_configured',
    detail: `Email forwarding is not configured on the server yet (missing: ${smtpStatus.missingEmailEnvVars.join(', ')}).`,
  };

  if (smtpStatus.smtpConfigured) {
    try {
      const port = Number(process.env.SMTP_PORT) || 587;
      const secure = process.env.SMTP_SECURE === 'true' || port === 465;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const fromAddress = process.env.SMTP_FROM_EMAIL?.trim() || process.env.SMTP_USER!;
      const toAddress = process.env.AGENCY_INQUIRY_EMAIL!.trim();

      await transporter.sendMail({
        from: `"SAAD ADWORKS Portal" <${fromAddress}>`,
        to: toAddress,
        replyTo: email,
        subject: `New Project Inquiry: ${businessName} — ${serviceCategory}`,
        text: [
          `SAAD ADWORKS — New Client Project Inquiry`,
          `----------------------------------------`,
          `Full Name: ${fullName}`,
          `Business / Brand: ${businessName}`,
          `Email: ${email}`,
          `WhatsApp: ${whatsapp}`,
          `Country: ${country}`,
          `Required Service: ${serviceCategory}`,
          `Project Type: ${projectType}`,
          `Preferred Video Format: ${videoFormat}`,
          `Estimated Budget: ${budget || 'Not specified'}`,
          ``,
          `Project Description:`,
          description,
          ``,
          `Additional Requirements:`,
          additionalRequirements || 'None specified',
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto;">
            <h2 style="color: #087BFF; margin-bottom: 12px;">SAAD ADWORKS — New Project Inquiry</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Full Name</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(fullName)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Business / Brand</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(businessName)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(email)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">WhatsApp</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(whatsapp)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Country</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(country)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Required Service</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(serviceCategory)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Project Type</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(projectType)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Preferred Format</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(videoFormat)}</td></tr>
              <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Estimated Budget</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(budget || 'Not specified')}</td></tr>
            </table>
            <p style="font-weight: bold; margin-bottom: 4px;">Project Description</p>
            <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 6px;">${escapeHtml(description)}</p>
            <p style="font-weight: bold; margin-bottom: 4px; margin-top: 12px;">Additional Requirements</p>
            <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 6px;">${escapeHtml(additionalRequirements || 'None specified')}</p>
          </div>
        `,
      });

      emailDelivery = {
        status: 'sent',
        detail: 'Delivered to the configured agency email address.',
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP transport error';
      emailDelivery = {
        status: 'failed',
        detail: `Inquiry saved, but email delivery failed: ${msg}`,
      };
    }
  }

  try {
    const saved = saveInquiry({
      fullName,
      businessName,
      email,
      whatsapp,
      country,
      serviceCategory,
      projectType,
      description,
      videoFormat,
      budget,
      additionalRequirements,
      emailDelivery,
    });

    res.status(201).json({
      success: true,
      inquiryId: saved.id,
      createdAt: saved.createdAt,
      saved: true,
      emailSent: emailDelivery.status === 'sent',
      emailDelivery,
    });
  } catch {
    res.status(500).json({
      error: 'Unable to save your inquiry on the server right now. Please try again or contact us via WhatsApp.',
    });
  }
});

// Admin Portal Authentication & Management Routes
app.get('/api/admin/status', (_req: Request, res: Response) => {
  res.json({
    configured: isAdminReady(),
    envOverride: isEnvAdminConfigured(),
  });
});

app.post('/api/admin/bootstrap', (req: Request, res: Response) => {
  if (isAdminReady()) {
    res.status(409).json({error: 'Admin passcode is already configured.'});
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (passcode.length < 8) {
    res.status(400).json({error: 'Passcode must be at least 8 characters long.'});
    return;
  }
  const created = bootstrapAdminPasscode(passcode);
  if (!created) {
    res.status(409).json({error: 'Admin passcode is already configured.'});
    return;
  }
  res.status(201).json({token: createSessionToken(SESSION_SECRET)});
});

app.post('/api/admin/login', (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000)) {
    res.status(429).json({error: 'Too many login attempts. Please wait 15 minutes.'});
    return;
  }
  if (!isAdminReady()) {
    res.status(400).json({error: 'Admin passcode has not been set up yet.'});
    return;
  }
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!passcode || !verifyAdminPasscode(passcode)) {
    res.status(401).json({error: 'Incorrect admin passcode.'});
    return;
  }
  res.json({token: createSessionToken(SESSION_SECRET)});
});

app.get('/api/admin/inquiries', requireAdminAuth, (_req: Request, res: Response) => {
  res.json({
    inquiries: listInquiries(),
    system: getSmtpConfigStatus(),
  });
});

app.patch('/api/admin/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
  const id = req.params.id;
  const status = req.body?.status as InquiryStatus;
  const allowed: InquiryStatus[] = ['new', 'reviewing', 'responded', 'archived'];
  if (!allowed.includes(status)) {
    res.status(400).json({error: 'Invalid inquiry status.'});
    return;
  }
  const updated = updateInquiryStatus(id, status);
  if (!updated) {
    res.status(404).json({error: 'Inquiry not found.'});
    return;
  }
  res.json({inquiry: updated});
});

app.delete('/api/admin/inquiries/:id', requireAdminAuth, (req: Request, res: Response) => {
  const deleted = deleteInquiry(req.params.id);
  if (!deleted) {
    res.status(404).json({error: 'Inquiry not found.'});
    return;
  }
  res.json({deleted: true});
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SAAD ADWORKS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
