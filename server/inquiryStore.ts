import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export type InquiryStatus = 'new' | 'reviewing' | 'responded' | 'archived';

export interface EmailDeliveryInfo {
  status: 'sent' | 'not_configured' | 'failed';
  detail: string;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  status: InquiryStatus;
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  country: string;
  serviceCategory: string;
  projectType: string;
  description: string;
  videoFormat: string;
  budget: string;
  additionalRequirements: string;
  emailDelivery: EmailDeliveryInfo;
}

interface AdminCredentialFile {
  salt: string;
  hash: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  ensureDataDir();
  const tempPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), {encoding: 'utf8', mode: 0o600});
  fs.renameSync(tempPath, filePath);
}

function readInquiriesFile(): InquiryRecord[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InquiryRecord[]) : [];
  } catch {
    return [];
  }
}

export function listInquiries(): InquiryRecord[] {
  const items = readInquiriesFile();
  return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function saveInquiry(
  payload: Omit<InquiryRecord, 'id' | 'createdAt' | 'status'>,
): InquiryRecord {
  const existing = readInquiriesFile();
  const record: InquiryRecord = {
    id: `inq_${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
    status: 'new',
    ...payload,
  };
  existing.unshift(record);
  writeJsonAtomic(INQUIRIES_FILE, existing);
  return record;
}

export function updateInquiryStatus(id: string, status: InquiryStatus): InquiryRecord | null {
  const existing = readInquiriesFile();
  const index = existing.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }
  existing[index] = {...existing[index], status};
  writeJsonAtomic(INQUIRIES_FILE, existing);
  return existing[index];
}

export function deleteInquiry(id: string): boolean {
  const existing = readInquiriesFile();
  const filtered = existing.filter((item) => item.id !== id);
  if (filtered.length === existing.length) {
    return false;
  }
  writeJsonAtomic(INQUIRIES_FILE, filtered);
  return true;
}

export function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
}

function readAdminAuthFile(): AdminCredentialFile | null {
  try {
    if (!fs.existsSync(ADMIN_AUTH_FILE)) {
      return null;
    }
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as AdminCredentialFile;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function isAdminClaimed(): boolean {
  return Boolean(readAdminAuthFile());
}

export function isAdminReady(): boolean {
  return isEnvAdminConfigured() || isAdminClaimed();
}

export function bootstrapAdminPasscode(passcode: string): boolean {
  if (isEnvAdminConfigured() || isAdminClaimed()) {
    return false;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  writeJsonAtomic(ADMIN_AUTH_FILE, {
    salt,
    hash,
    createdAt: new Date().toISOString(),
  } satisfies AdminCredentialFile);
  return true;
}

export function verifyAdminPasscode(passcode: string): boolean {
  const envPasscode = process.env.ADMIN_PASSCODE?.trim();
  if (envPasscode) {
    const inputDigest = crypto.createHash('sha256').update(passcode).digest();
    const expectedDigest = crypto.createHash('sha256').update(envPasscode).digest();
    return crypto.timingSafeEqual(inputDigest, expectedDigest);
  }

  const stored = readAdminAuthFile();
  if (!stored) {
    return false;
  }
  const derived = crypto.scryptSync(passcode, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, expected);
}

export function createSessionToken(secret: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 8 * 60 * 60 * 1000,
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string, secret: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}
