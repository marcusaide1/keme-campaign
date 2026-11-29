import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads variables from a .env file into process.env without overriding
 * variables already set in the environment.
 */
export function loadEnvFile(envPath = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(envPath)) {
    return;
  }

  const raw = fs.readFileSync(envPath, 'utf8');
  const lines = raw.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

export function isConfiguredKey(value) {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  if (
    normalized.startsWith('your_') ||
    normalized.includes('replace_me') ||
    normalized.includes('example') ||
    normalized === 'changeme'
  ) {
    return false;
  }
  return true;
}

export function getConfig() {
  const aiProvider = (process.env.AI_PROVIDER || 'auto').trim().toLowerCase();
  const geminiKey = isConfiguredKey(process.env.GEMINI_API_KEY)
    ? process.env.GEMINI_API_KEY.trim()
    : '';
  const openaiKey = isConfiguredKey(process.env.OPENAI_API_KEY)
    ? process.env.OPENAI_API_KEY.trim()
    : '';

  let activeAiMode = 'knowledge-engine';
  if (aiProvider === 'gemini' && geminiKey) {
    activeAiMode = 'gemini';
  } else if (aiProvider === 'openai' && openaiKey) {
    activeAiMode = 'openai';
  } else if (aiProvider === 'auto') {
    if (geminiKey) activeAiMode = 'gemini';
    else if (openaiKey) activeAiMode = 'openai';
  }

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    host: process.env.HOST || '127.0.0.1',
    port: Number(process.env.PORT) || 3000,
    aiProvider,
    activeAiMode,
    geminiApiKey: geminiKey,
    geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    openaiApiKey: openaiKey,
    openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    aiMaxTokens: Math.min(Math.max(Number(process.env.AI_MAX_TOKENS) || 600, 100), 2048),
    aiTemperature: Number.isFinite(Number(process.env.AI_TEMPERATURE))
      ? Number(process.env.AI_TEMPERATURE)
      : 0.4,
    campaignName: process.env.CAMPAIGN_NAME || 'Hon. Apara Keme Campaign — Delta State — Patani',
    campaignLocation: process.env.CAMPAIGN_LOCATION || 'Delta State — Patani',
    campaignSiteUrl: process.env.CAMPAIGN_SITE_URL || 'https://aparakeme.org',
    voterPortalUrl: process.env.VOTER_PORTAL_URL || 'https://cvr.inecnigeria.org/',
    rateLimitWindowMs: Number(process.env.CHAT_RATE_LIMIT_WINDOW_MS) || 60_000,
    rateLimitMaxRequests: Number(process.env.CHAT_RATE_LIMIT_MAX_REQUESTS) || 40,
  };
}
