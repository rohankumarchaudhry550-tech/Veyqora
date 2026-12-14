// server/auth.js - Production Session Tokens, Password Hashing & Request Identity Isolation
import crypto from 'crypto';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SECRET_FILE = path.join(__dirname, 'data', '.session_secret');

function loadSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  try {
    fs.ensureDirSync(path.dirname(SECRET_FILE));
    if (fs.existsSync(SECRET_FILE)) {
      const saved = fs.readFileSync(SECRET_FILE, 'utf8').trim();
      if (saved.length >= 32) return saved;
    }
    const generated = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(SECRET_FILE, generated, 'utf8');
    return generated;
  } catch {
    return crypto.randomBytes(48).toString('hex');
  }
}

const SESSION_SECRET = loadSessionSecret();
const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function b64urlEncode(input) {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function b64urlDecode(input) {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export function signSessionToken(user) {
  const header = b64urlEncode(JSON.stringify({ alg: 'HS256', typ: 'VQT' }));
  const payload = b64urlEncode(JSON.stringify({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role || 'creator',
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  }));
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${header}.${payload}`)
    .digest('base64url');
  return `${header}.${payload}.${signature}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, signature] = parts;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${header}.${payload}`)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(b64urlDecode(payload));
    if (!decoded.sub || (decoded.exp && Date.now() > decoded.exp)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function extractRequestIdentity(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const rawToken = authHeader.slice(7).trim();
    const verified = verifySessionToken(rawToken);
    if (verified) {
      return {
        userId: verified.sub,
        authenticated: true,
        session: verified,
      };
    }
  }

  const rawGuest = req.headers['x-guest-id'] || req.headers['x-user-id'] || req.query.userId || '';
  const cleanGuest = String(rawGuest).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return {
    userId: cleanGuest || 'default',
    authenticated: false,
    session: null,
  };
}
