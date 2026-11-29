import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();

const jsFiles = [
  'server.js',
  'lib/env.js',
  'lib/campaign-ai.js',
  'public/app.js',
  'scripts/check.js',
  'tests/app.test.js',
];

const requiredFiles = [
  '.env.example',
  '.gitignore',
  'public/index.html',
  'public/styles.css',
  'public/app.js',
  'public/assets/delta-patani-hero.jpg',
  'public/assets/delta-patani-clean-energy.jpg',
];

console.log('1. Checking required files and assets...');
for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required file: ${rel}`);
  }
}

console.log('2. Checking JavaScript syntax...');
for (const rel of jsFiles) {
  execFileSync(process.execPath, ['--check', path.join(root, rel)], { stdio: 'inherit' });
}

console.log('3. Checking CSS brace balance...');
const css = fs.readFileSync(path.join(root, 'public/styles.css'), 'utf8');
const openBraces = (css.match(/\{/g) || []).length;
const closeBraces = (css.match(/\}/g) || []).length;
if (openBraces !== closeBraces) {
  throw new Error(`Unbalanced braces in public/styles.css: ${openBraces} '{' vs ${closeBraces} '}'`);
}

console.log('4. Checking that .env is never tracked in Git...');
try {
  const tracked = execFileSync('git', ['ls-files', '.env'], { encoding: 'utf8' }).trim();
  if (tracked) {
    throw new Error('.env is tracked in Git! Remove it with: git rm --cached .env');
  }
} catch (err) {
  if (err.message.includes('.env is tracked')) throw err;
  // Ignore if git is unavailable in minimal build environments
}

console.log('All lint and integrity checks passed.');
