import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const fallbackHtmlPath = path.join(distDir, '404.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[postbuild] dist/index.html not found.');
  process.exit(1);
}

const html = fs.readFileSync(indexHtmlPath, 'utf8');
const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
const csp = cspMatch ? cspMatch[1] : '';

const fail = (msg) => {
  console.error(`[postbuild] FAIL: ${msg}`);
  process.exit(1);
};

if (!csp || csp.includes('__CSP__')) fail('Missing or unresolved CSP meta tag in dist/index.html.');

const directives = new Map();
for (const part of csp.split(';')) {
  const tokens = part.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) continue;
  const [name, ...values] = tokens;
  if (directives.has(name)) fail(`Duplicate CSP directive: ${name}`);
  directives.set(name, values);
}

for (const [name, values] of directives.entries()) {
  for (const val of values) {
    if (
      val === "'unsafe-inline'" ||
      val === "'unsafe-eval'" ||
      val === '*' ||
      val.startsWith('http:') ||
      val.includes('*')
    ) {
      fail(`Forbidden CSP token "${val}" in directive ${name}`);
    }
  }
}

const exactSet = (name, allowed) => {
  const got = directives.get(name);
  if (!got || got.length !== allowed.length || !allowed.every((t, i) => got[i] === t)) {
    fail(`Directive ${name} mismatch: got "${got?.join(' ') ?? ''}", expected "${allowed.join(' ')}"`);
  }
};

const hasFirebase = Boolean(
  process.env.VITE_FIREBASE_API_KEY?.trim() &&
    process.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() &&
    process.env.VITE_FIREBASE_PROJECT_ID?.trim() &&
    process.env.VITE_FIREBASE_APP_ID?.trim(),
);
const VALID_AUTH_DOMAIN_RE =
  /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const authDomain = (process.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim();
if (authDomain && !VALID_AUTH_DOMAIN_RE.test(authDomain)) {
  fail(`Invalid VITE_FIREBASE_AUTH_DOMAIN in postbuild: "${authDomain}"`);
}

exactSet('default-src', ["'self'"]);
exactSet('style-src', ["'self'"]);
exactSet('img-src', ["'self'", 'data:']);
exactSet('font-src', ["'self'"]);
exactSet('object-src', ["'none'"]);
exactSet('base-uri', ["'self'"]);
exactSet('form-action', ["'self'"]);

if (hasFirebase) {
  exactSet('script-src', ["'self'", 'https://apis.google.com']);
  exactSet('connect-src', [
    "'self'",
    'https://firestore.googleapis.com',
    'https://identitytoolkit.googleapis.com',
    'https://securetoken.googleapis.com',
    'https://apis.google.com',
  ]);
  exactSet('frame-src', ['https://accounts.google.com', `https://${authDomain}`]);
} else {
  exactSet('script-src', ["'self'"]);
  exactSet('connect-src', ["'self'"]);
  exactSet('frame-src', ["'none'"]);
}
if (directives.size !== 10) {
  fail(`Expected exactly 10 CSP directives, found ${directives.size}`);
}

if (/<style[\s>]/i.test(html)) fail('Inline <style> element found in dist/index.html');
if (/\sstyle=/i.test(html)) fail('Inline style= attribute found in dist/index.html');
for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  if (m[2].trim().length > 0) fail('Inline <script> body found in dist/index.html');
  if (/\bsrc\s*=\s*["']?(?:https?:)?\/\//i.test(m[1])) fail('Remote <script> src found in dist/index.html');
}
if (/<link\b[^>]*\bhref\s*=\s*["']?(?:https?:)?\/\//i.test(html)) {
  fail('Remote <link> href (e.g. external font/CSS) found in dist/index.html');
}

fs.copyFileSync(indexHtmlPath, fallbackHtmlPath);
if (!fs.readFileSync(indexHtmlPath).equals(fs.readFileSync(fallbackHtmlPath))) {
  fail('dist/404.html does not match dist/index.html byte-for-byte');
}
console.log(
  `[postbuild] PASS — dist/404.html verified, parsed CSP (${hasFirebase ? 'Firebase' : 'local-only'}) and self-hosted font/script invariants passed.`,
);
