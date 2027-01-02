import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const VALID_AUTH_DOMAIN_RE =
  /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

function buildCsp(isServe: boolean, rawAuthDomain: string, firebaseFullyConfigured: boolean): string {
  const trimmed = rawAuthDomain.trim();
  if (trimmed && !VALID_AUTH_DOMAIN_RE.test(trimmed)) {
    throw new Error(`Invalid VITE_FIREBASE_AUTH_DOMAIN for CSP frame-src: "${trimmed}"`);
  }
  const hasFirebase = firebaseFullyConfigured && Boolean(trimmed);
  const firebaseFrameOrigin = hasFirebase ? `https://${trimmed}` : '';
  const scriptSrcProd = hasFirebase ? "script-src 'self' https://apis.google.com" : "script-src 'self'";
  const connectSrcProd = hasFirebase
    ? "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com"
    : "connect-src 'self'";
  const frameSrcProd = hasFirebase
    ? `frame-src https://accounts.google.com ${firebaseFrameOrigin}`
    : "frame-src 'none'";

  if (isServe) {
    return [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://apis.google.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self' ws: wss: https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com",
      hasFirebase ? `frame-src https://accounts.google.com ${firebaseFrameOrigin}` : "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');
  }

  return [
    "default-src 'self'",
    scriptSrcProd,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    connectSrcProd,
    frameSrcProd,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

function cspPlugin(): Plugin {
  let activeCsp = buildCsp(false, '', false);
  return {
    name: 'vagrant-story-strict-csp',
    configResolved(config) {
      const readEnv = (key: string): string =>
        ((config.env?.[key] as string | undefined) ?? process.env[key] ?? '').trim();
      const apiKey = readEnv('VITE_FIREBASE_API_KEY');
      const authDomain = readEnv('VITE_FIREBASE_AUTH_DOMAIN');
      const projectId = readEnv('VITE_FIREBASE_PROJECT_ID');
      const appId = readEnv('VITE_FIREBASE_APP_ID');
      const firebaseConfigured = Boolean(apiKey && authDomain && projectId && appId);
      activeCsp = buildCsp(config.command === 'serve', authDomain, firebaseConfigured);
    },
    transformIndexHtml(html) {
      return html.replace('__CSP__', activeCsp);
    },
  };
}

export default defineConfig({
  base: '/Vagrant-Story-Guide/',
  plugins: [react(), cspPlugin()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('firebase') &&
            !dep.includes('workshops-gear-data') &&
            !dep.includes('combat-grimoires-data') &&
            !dep.includes('titles-ra-data') &&
            !dep.includes('encyclopedia-reference') &&
            !dep.includes('forge-combination-deep'),
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, '/');
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) return 'firebase';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'vendor';
          if (id.endsWith('/src/data/workshopsGearData.ts')) return 'workshops-gear-data';
          if (id.endsWith('/src/data/combatGrimoiresData.ts')) return 'combat-grimoires-data';
          if (id.endsWith('/src/data/titlesRaData.ts')) return 'titles-ra-data';
          if (id.endsWith('/src/data/encyclopediaData.ts')) return 'encyclopedia-reference';
          if (id.endsWith('/src/data/forgeCombinationDeep.ts')) return 'forge-combination-deep';
          return undefined;
        },
      },
    },
  },
});
