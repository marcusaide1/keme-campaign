import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnvFile, getConfig } from './lib/env.js';
import { generateCampaignReply } from './lib/campaign-ai.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

loadEnvFile(path.join(__dirname, '.env'));
const config = getConfig();

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

// Simple in-memory sliding-window rate limiter per IP for /api/chat
const chatRateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowStart = now - config.rateLimitWindowMs;
  const timestamps = (chatRateBuckets.get(ip) || []).filter((t) => t > windowStart);
  if (timestamps.length >= config.rateLimitMaxRequests) {
    chatRateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  chatRateBuckets.set(ip, timestamps);
  return false;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];

    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

function appendRecord(filename, record) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const filePath = path.join(DATA_DIR, filename);
  let records = [];
  if (fs.existsSync(filePath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      if (Array.isArray(existing)) records = existing;
    } catch {
      records = [];
    }
  }
  records.push(record);
  fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf8');
  return records.length;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function isValidPostalCode(code) {
  return /^\d{5,6}(-\d{4})?$/.test(String(code || '').trim());
}

function serveStaticFile(req, res, pathname) {
  let relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  try {
    relativePath = decodeURIComponent(relativePath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const resolvedPath = path.resolve(PUBLIC_DIR, relativePath);
  if (!resolvedPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      if (!path.extname(relativePath)) {
        const indexPath = path.join(PUBLIC_DIR, 'index.html');
        fs.readFile(indexPath, (indexErr, html) => {
          if (indexErr) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not Found');
            return;
          }
          res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Content-Type-Options': 'nosniff',
          });
          res.end(html);
        });
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    fs.createReadStream(resolvedPath).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  // Health & AI provider status
  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      campaignName: config.campaignName,
      location: config.campaignLocation,
      aiMode: config.activeAiMode,
      aiLabel:
        config.activeAiMode === 'gemini'
          ? `Live Gemini AI (${config.geminiModel})`
          : config.activeAiMode === 'openai'
            ? `Live OpenAI (${config.openaiModel})`
            : 'Campaign Knowledge Engine',
      links: {
        officialSite: config.campaignSiteUrl,
        voterPortalUrl: config.voterPortalUrl,
      },
    });
  }

  // AI Assistant Chatbot endpoint
  if (req.method === 'POST' && pathname === '/api/chat') {
    const clientIp = req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      return sendJson(res, 429, {
        error: 'Too many messages in a short time. Please wait a moment and try again.',
      });
    }

    try {
      const body = await readJsonBody(req);
      const message = String(body.message || '').trim();
      const history = Array.isArray(body.history) ? body.history : [];

      if (!message) {
        return sendJson(res, 400, { error: 'Message cannot be empty.' });
      }

      const result = await generateCampaignReply({ message, history, config });
      return sendJson(res, 200, {
        reply: result.reply,
        suggestions: result.suggestions || [],
        provider: result.provider,
        model: result.model || null,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      if (err.message === 'PAYLOAD_TOO_LARGE') {
        return sendJson(res, 413, { error: 'Request payload is too large.' });
      }
      if (err.message === 'INVALID_JSON') {
        return sendJson(res, 400, { error: 'Invalid JSON request body.' });
      }
      console.error('[POST /api/chat] Error:', err);
      return sendJson(res, 500, { error: 'Unable to process your question right now.' });
    }
  }

  // Join the Team (Email + Postal/ZIP Code)
  if (req.method === 'POST' && pathname === '/api/join') {
    try {
      const body = await readJsonBody(req);
      const email = String(body.email || '').trim();
      const zip = String(body.zip || '').trim();
      const phone = String(body.phone || '').trim().slice(0, 30);

      if (!isValidEmail(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' });
      }
      if (!isValidPostalCode(zip)) {
        return sendJson(res, 400, { error: 'Please enter a valid 5 or 6-digit postal code (e.g., 333101).' });
      }

      const count = appendRecord('signups.json', {
        email,
        zip,
        phone,
        location: config.campaignLocation,
        createdAt: new Date().toISOString(),
      });

      return sendJson(res, 201, {
        ok: true,
        message: `Welcome to Team Hon. Apara Keme! Delta State — Patani updates will be sent to ${email} (Code: ${zip}).`,
        totalLocalSignups: count,
      });
    } catch (err) {
      if (err.message === 'INVALID_JSON') {
        return sendJson(res, 400, { error: 'Invalid request format.' });
      }
      console.error('[POST /api/join] Error:', err);
      return sendJson(res, 500, { error: 'Could not save signup. Please try again.' });
    }
  }

  // Volunteer Signup
  if (req.method === 'POST' && pathname === '/api/volunteer') {
    try {
      const body = await readJsonBody(req);
      const firstName = String(body.firstName || '').trim().slice(0, 80);
      const lastName = String(body.lastName || '').trim().slice(0, 80);
      const email = String(body.email || '').trim();
      const zip = String(body.zip || '').trim();
      const ward = String(body.county || body.ward || '').trim().slice(0, 80);
      const interests = Array.isArray(body.interests)
        ? body.interests.map((item) => String(item).trim().slice(0, 60)).filter(Boolean)
        : [];

      if (!firstName || !lastName) {
        return sendJson(res, 400, { error: 'Please enter your first and last name.' });
      }
      if (!isValidEmail(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' });
      }
      if (!isValidPostalCode(zip)) {
        return sendJson(res, 400, { error: 'Please enter a valid 5 or 6-digit postal code (e.g., 333101).' });
      }

      const count = appendRecord('volunteers.json', {
        firstName,
        lastName,
        email,
        zip,
        ward: ward || 'Delta State — Patani',
        interests,
        createdAt: new Date().toISOString(),
      });

      return sendJson(res, 201, {
        ok: true,
        message: `Thank you, ${firstName}! You're signed up to volunteer with Team Hon. Apara Keme in ${ward || 'Delta State — Patani'}.`,
        totalLocalVolunteers: count,
      });
    } catch (err) {
      if (err.message === 'INVALID_JSON') {
        return sendJson(res, 400, { error: 'Invalid request format.' });
      }
      console.error('[POST /api/volunteer] Error:', err);
      return sendJson(res, 500, { error: 'Could not submit volunteer form.' });
    }
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    return serveStaticFile(req, res, pathname);
  }

  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Method Not Allowed');
});

server.listen(config.port, config.host, () => {
  console.log(`\n  Hon. Apara Keme Campaign Website & AI Assistant (Delta State — Patani)`);
  console.log(`  URL:        http://${config.host}:${config.port}`);
  console.log(`  AI Engine:  ${config.activeAiMode}`);
  console.log(`  Env Mode:   ${config.nodeEnv}\n`);
});
